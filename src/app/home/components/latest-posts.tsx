"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { getLatestBlogPosts } from "@/src/sanity/lib/sanity"
import type { BlogPost } from "@/src/sanity/lib/sanity"

export const LatestPosts = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPosts() {
      try {
        const posts = await getLatestBlogPosts()
        setBlogPosts(posts)
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [])

  // Get the three latest posts
  const latestThreePosts = blogPosts.slice(0, 3)

  return (
    <section className="py-16 md:py-32 bg-muted/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Latest{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Insights</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay informed with our latest articles, industry trends, and expert advice on technology and business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-3 text-center text-muted-foreground">Loading...</div>
          ) : (
            latestThreePosts.map((post) => (
              <Card key={post._id} className="overflow-hidden hover:shadow-lg transition-all duration-300">
                <Link href={`/blog/${post.slug.current}`} className="block">
                  <img
                    src={post.mainImage?.asset?.url || "/placeholder.svg"}
                    alt={post.mainImage?.alt || post.title}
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
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {post.summary || post.excerpt}
                    </p>
                    <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80">
                      Read More <ArrowRight className="ml-1 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Link>
              </Card>
            ))
          )}
        </div>

        <div className="text-center mt-8">
          <Button size="lg" asChild>
            <Link href="/blog">
              View All Blog Posts
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}