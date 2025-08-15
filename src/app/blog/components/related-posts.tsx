"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { urlFor } from "@/src/sanity/lib/sanity"

interface RelatedPost {
  _id: string
  title: string
  excerpt?: string
  summary?: string
  slug: { current: string }
  mainImage?: any
  publishedAt?: string
}

interface RelatedPostsProps {
  posts: RelatedPost[]
}

export const RelatedPosts = ({ posts }: RelatedPostsProps) => {
  if (!posts || posts.length === 0) {
    return null // Don't render the section if no related posts are found
  }

  return (
    <section className="py-16 md:py-24 bg-muted/50 mt-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            You Might Also{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Like</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore more articles from our blog that might be of interest to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Card key={post._id} className="overflow-hidden hover:shadow-lg transition-all duration-300">
              <Link href={`/blog/${post.slug.current}`} className="block">
                <img
                  src={
                    post.mainImage && post.mainImage.asset
                      ? urlFor(post.mainImage).width(500).height(300).url()
                      : "/placeholder.svg?height=300&width=500"
                  }
                  alt={post.title}
                  width={500}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-2">
                    {post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })
                      : ""}
                  </p>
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
          ))}
        </div>
      </div>
    </section>
  )
}