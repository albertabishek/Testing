import { createClient } from "@sanity/client"
import imageUrlBuilder from "@sanity/image-url"

// Sanity client configuration
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  useCdn: true,
  apiVersion: "2024-01-01",
})

const builder = imageUrlBuilder(client)

export interface BlogPost {
  _id: string
  title: string
  slug: { current: string }
  excerpt?: string
  summary?: string // <-- Added summary field
  publishedAt: string
  readTime?: string
  views?: number
  category?: { title: string; slug: { current: string } }
  author?: {
    name: string
    slug: { current: string }
    image?: any
    bio?: any
    social?: any
  }
  mainImage?: any
  body?: any
  relatedPosts?: BlogPost[]
}

// All queries in one object
export const queries = {
  blogPost: `*[_type == "post" && slug.current == $slug][0] {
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
    "relatedPosts": *[_type == "post" && category._ref == ^.category._ref && _id != ^._id][0...3] {
      _id,
      title,
      slug,
      excerpt,
      summary,
      "category": category->title,
      mainImage,
      readTime
    }
  }`,
  allPosts: `*[_type == "post" && !(_id in path("drafts.**"))] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    summary,
    publishedAt,
    readTime,
   "category": categories[0]->title,
    "author": author->{name, slug, image, bio},
    mainImage,
    body
  }`,
  featuredPosts: `*[_type == "post" && featured == true && !(_id in path("drafts.**"))] | order(publishedAt desc)[0...3] {
    _id,
    title,
    slug,
    excerpt,
    summary,
    publishedAt,
    readTime,
    "category": categories[0]->title,
    "categorySlug": category->slug,
    "author": author->{name, slug, image, bio},
    mainImage,
    body
  }`,
  postBySlug: `*[_type == "post" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
    _id,
    title,
    slug,
    excerpt,
    summary,
    publishedAt,
    readTime,
    views,
    "category": categories[0]->title,
    "author": author->{name, slug, image, bio, social},
    mainImage,
    body,
    "relatedPosts": *[_type == "post" && category._ref == ^.category._ref && _id != ^._id && !(_id in path("drafts.**"))][0...3] {
      _id,
      title,
      slug,
      excerpt,
      summary,
      "category": categories[0]->title,
      mainImage,
      readTime
    }
  }`,
  authorBySlug: `*[_type == "author" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    image,
    bio,
    social,
    "posts": *[_type == "post" && author._ref == ^._id && !(_id in path("drafts.**"))] | order(publishedAt desc) {
      _id,
      title,
      slug,
      excerpt,
      summary,
      publishedAt,
      readTime,
      "category": categories[0]->title,
      mainImage
    }
  }`,
  allCategories: `*[_type == "category"] | order(title asc) {
    _id,
    title,
    slug,
    description,
    "postCount": count(*[_type == "post" && category._ref == ^._id && !(_id in path("drafts.**"))])
  }`,
  postsByCategory: `*[_type == "post" && category->slug.current == $slug && !(_id in path("drafts.**"))] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    summary,
    publishedAt,
    readTime,
    "category": categories[0]->title,
    "author": author->{name, slug, image},
    mainImage
  }`,
}

// Helper to get Sanity image URLs
export function urlFor(source: any) {
  if (!source) {
    return {
      url: () => "/placeholder.svg?height=400&width=600",
      width: () => ({ height: () => ({ url: () => "/placeholder.svg?height=400&width=600" }) }),
    }
  }
  return builder.image(source)
}

// Fetch all blog posts
export async function getAllBlogPosts() {
  const query = queries.allPosts
  return client.fetch(query)
}

// Fetch a single blog post by slug
export async function getBlogPostBySlug(slug: string) {
  const query = queries.postBySlug
  return client.fetch(query, { slug })
}

// Fetch a single blog post using the blogPost query (optional, for clarity)
export async function fetchBlogPost(slug: string): Promise<BlogPost | null> {
  const query = queries.blogPost
  return client.fetch(query, { slug })
}


export async function getLatestBlogPosts(): Promise<BlogPost[]> {
  const query = `*[_type == "post"] | order(publishedAt desc)[0...3] {
    _id,
    title,
    "slug": { "current": slug.current },
    excerpt,
    publishedAt,
    summary,
    "category": categories[0]->title,
    "mainImage": {
      "asset": {
        "url": mainImage.asset->url
      },
      alt
    },
    "author": author->{
      name,
      "image": image.asset->url,
      bio
    },
    readingTime,
    tags,
    body
  }`
  return client.fetch(query)
}