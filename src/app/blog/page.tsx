"use client"

import { useState, useMemo, useEffect, useCallback } from "react"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import type { BlogPost } from "@/src/sanity/lib/sanity"
import { urlFor, client } from "@/src/sanity/lib/sanity"
import { NewsletterSignup } from "../home/components/newsletter-signup"

const POSTS_PER_PAGE = 6

async function fetchPosts(): Promise<BlogPost[]> {
  return await client.fetch(
    `*[_type == "post" && !(_id in path("drafts.**"))] | order(publishedAt desc){
      _id,
      title,
      slug,
      excerpt,
      summary,
      publishedAt,
      readTime,
      views,
      "category": categories[0]->{title, slug},
      "author": author->{name, slug, image, bio, social},
      mainImage,
      body
    }`
  )
}

function getCategoryName(post: BlogPost): string {
  if (!post.category) return "Uncategorized"
  if (typeof post.category === "string") return post.category
  if (typeof post.category === "object" && post.category.title) return post.category.title
  return "Uncategorized"
}

export default function BlogPageWrapper() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPosts().then((data) => {
      setPosts(data)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <span>Loading blog posts...</span>
      </div>
    )
  }

  return <BlogPage posts={posts} />
}

function BlogPage({ posts = [] }: { posts?: BlogPost[] }) {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  // Category list and counts
  const { categories, categoryCounts } = useMemo(() => {
    const counts: Record<string, number> = { All: posts.length }
    posts.forEach((post) => {
      const cat = getCategoryName(post)
      counts[cat] = (counts[cat] || 0) + 1
    })
    const cats = [
      "All",
      ...Array.from(new Set(posts.map((post) => getCategoryName(post))))
    ]
    return { categories: cats, categoryCounts: counts }
  }, [posts])

  // Filtered posts
  const filteredPosts = useMemo(() => {
    let filtered = selectedCategory === "All"
      ? posts
      : posts.filter((post) => getCategoryName(post) === selectedCategory)
    if (searchQuery.trim()) {
      const lowerCaseQuery = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(lowerCaseQuery) ||
          post.excerpt?.toLowerCase().includes(lowerCaseQuery) ||
          post.summary?.toLowerCase().includes(lowerCaseQuery) ||
          post.author?.name?.toLowerCase().includes(lowerCaseQuery) ||
          getCategoryName(post).toLowerCase().includes(lowerCaseQuery)
      )
    }
    return filtered
  }, [posts, searchQuery, selectedCategory])

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)

  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE
    const endIndex = startIndex + POSTS_PER_PAGE
    return filteredPosts.slice(startIndex, endIndex)
  }, [currentPage, filteredPosts])

  // Reset to page 1 if filter/search changes and currentPage is out of range
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(1)
  }, [totalPages, currentPage])

  function handlePageChange(page: number) {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    setCurrentPage(1)
  }

  // Pagination helper for ellipsis
  function getPaginationPages(current: number, total: number) {
    const delta = 2
    const range: (number | string)[] = []
    for (let i = Math.max(2, current - delta); i <= Math.min(total - 1, current + delta); i++) {
      range.push(i)
    }
    if (current - delta > 2) range.unshift("...")
    if (current + delta < total - 1) range.push("...")
    range.unshift(1)
    if (total > 1) range.push(total)
    return Array.from(new Set(range))
  }

  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-AU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }, [])

  const BlogCard = ({ post }: { post: BlogPost }) => (
    <Card key={post._id} className="overflow-hidden hover:shadow-lg transition-all duration-300">
      <Link href={`/blog/${post.slug.current}`} className="block">
        <img
          src={
            post.mainImage && post.mainImage.asset && post.mainImage.asset._ref
              ? urlFor(post.mainImage).width(500).height(300).url()
              : "/placeholder.svg?height=300&width=500"
          }
          alt={post.title}
          width={500}
          height={300}
          className="w-full h-48 object-cover"
        />
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
            <span>
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          <h3 className="text-xl font-bold mb-3 leading-tight">{post.title}</h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{post.summary || post.excerpt}</p>
          <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80">
            Read More <ArrowRight className="ml-1 w-4 h-4" />
          </Button>
        </CardContent>
      </Link>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border backdrop-blur-sm text-sm font-medium mb-6">
                Latest Insights
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Our Blog
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  Stay Updated with CodeSA
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Dive into our articles on web development, cybersecurity, automation, and managed IT. Get expert
                insights, industry trends, and practical tips to empower your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8" asChild>
                  <Link href="#blog-posts">
                    Read Our Latest Posts
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Search Bar Section */}
        <section className="py-8 bg-background">
          <div className="container mx-auto px-6">
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search blog posts..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-2 rounded-md border border-input bg-input text-foreground focus:ring-primary focus:border-primary"
              />
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => {
                setSelectedCategory(category)
                setCurrentPage(1)
              }}
              className="rounded-full"
            >
              {category} <span className="ml-1 text-xs text-muted-foreground">({category === "All" ? posts.length : categoryCounts[category] || 0})</span>
            </Button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <section id="blog-posts" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-6">
            {paginatedPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginatedPosts.map((post) => (
                  <BlogCard key={post._id} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center text-muted-foreground text-lg py-10">
                No blog posts found matching your search.
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-16">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                {getPaginationPages(currentPage, totalPages).map((page, idx) =>
                  page === "..." ? (
                    <span key={idx} className="px-2 text-muted-foreground select-none">…</span>
                  ) : (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="icon"
                      onClick={() => handlePageChange(Number(page))}
                      className={cn(
                        currentPage === page ? "bg-primary text-primary-foreground" : "bg-background text-foreground",
                        "hover:bg-muted/50",
                      )}
                      aria-current={currentPage === page ? "page" : undefined}
                    >
                      {page}
                    </Button>
                  )
                )}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </section>
        <NewsletterSignup />
      </main>
    </div>
  )
}