"use client"

import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Twitter, Facebook, Linkedin, LinkIcon, Check, ChevronUp } from "lucide-react"
import React, { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RelatedPosts } from "../components/related-posts"
import { PortableTextRenderer } from "@/src/sanity/lib/portable-text"
import { client, urlFor } from "@/src/sanity/lib/sanity"
import { Clock, Calendar, Eye, Share2, Bookmark } from "lucide-react"

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const [post, setPost] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showScrollToTop, setShowScrollToTop] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [copied, setCopied] = useState(false)
  // Use params directly
  const id = params.id

  useEffect(() => {
    async function fetchPost() {
      const data = await client.fetch(
        `*[_type == "post" && slug.current == $slug][0]{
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
          body,
          relatedPosts[]->{_id, title, slug, mainImage, excerpt, summary, publishedAt}
        }`,
        { slug: id }
      )
      setPost(data)
      setLoading(false)
    }
    fetchPost()
  }, [id])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollToTop(true)
      } else {
        setShowScrollToTop(false)
      }
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = window.scrollY
      if (totalHeight > 0) {
        setScrollProgress((scrolled / totalHeight) * 100)
      } else {
        setScrollProgress(0)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Generate table of contents from body content
  const generateTOC = (body: any[]) => {
    if (!body) return []
    return body
      .filter((block) => block._type === "block" && ["h2", "h3"].includes(block.style))
      .map((heading, index) => ({
        id: `heading-${index}`,
        title: heading.children?.[0]?.text || "",
        level: heading.style === "h2" ? 2 : 3,
      }))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span>Loading post...</span>
      </div>
    )
  }

  if (!post) {
    notFound()
  }

  const tocItems = generateTOC(post.body)
  const postUrl = typeof window !== "undefined" ? window.location.href : ""
  const shareText = post?.title ? encodeURIComponent(post.title) : ""
  const shareSummary =
    post?.summary
      ? encodeURIComponent(post.summary)
      : post?.excerpt
      ? encodeURIComponent(post.excerpt)
      : ""

  function handleCopyLink(event: React.MouseEvent<HTMLButtonElement, MouseEvent>): void {
    if (navigator.clipboard && postUrl) {
      navigator.clipboard.writeText(postUrl).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      })
    }
  }

  function cn(...classes: (string | false | null | undefined)[]): string {
    return classes.filter(Boolean).join(" ")
  }

  return (
    <div className="min-h-screen bg-background">
     
      <main className="pt-24 pb-16 md:pb-24">
        
        {/* Progress Bar */}
        <div
          className="fixed top-0 left-0 h-1 bg-primary z-50 transition-all duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="mb-8">
            <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80" asChild>
              <Link href="/blog">
                ← Back to Blog
              </Link>
            </Button>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
          <div className="text-muted-foreground text-sm mb-8 flex items-center gap-4">
            <span>By {post.author?.name || "Unknown"}</span>
            <span>•</span>
            <span>
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          {post.mainImage?.asset ? (
            <Image
              src={urlFor(post.mainImage).width(1000).height(600).url() || "/placeholder.svg"}
              alt={post.title}
              width={1000}
              height={600}
              className="w-full h-auto rounded-lg object-cover mb-8"
              priority
            />
          ) : (
            <div className="mb-8 aspect-[16/9] bg-gray-100 rounded-xl flex items-center justify-center">
              <p className="text-gray-400">No cover image available</p>
            </div>
          )}
          <div className="prose prose-lg dark:prose-invert max-w-none text-foreground">
            {post.body && <PortableTextRenderer content={post.body} />}
          </div>
          {/* Share, Save, etc. */}
          {/* Share Options Section */}
          <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-lg font-semibold text-foreground">Share this post:</span>
            <div className="flex gap-3">
              <Button asChild variant="outline" size="icon" className="rounded-full bg-transparent">
                <a
                  href={`https://twitter.com/intent/tweet?url=${postUrl}&text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Twitter"
                >
                  <Twitter className="h-5 w-5 text-[#1DA1F2]" />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon" className="rounded-full bg-transparent">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${postUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                >
                  <Facebook className="h-5 w-5 text-[#1877F2]" />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon" className="rounded-full bg-transparent">
                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${postUrl}&title=${shareText}&summary=${shareSummary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin className="h-5 w-5 text-[#0A66C2]" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopyLink}
                className={cn("rounded-full", copied && "bg-primary text-primary-foreground")}
                aria-label="Copy link to clipboard"
              >
                {copied ? <Check className="h-5 w-5" /> : <LinkIcon className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
        {/* You Might Also Like Section */}
        {post.relatedPosts && post.relatedPosts.length > 0 && <RelatedPosts posts={post.relatedPosts} />}
        {/* Scroll to Top Button */}
        {showScrollToTop && (
          <Button
            variant="default"
            size="icon"
            className="fixed bottom-6 right-6 rounded-full shadow-lg z-50"
            onClick={scrollToTop}
            aria-label="Scroll to top"
          >
            <ChevronUp className="h-5 w-5" />
          </Button>
        )}
        
      </main>
     
    </div>
  )
}