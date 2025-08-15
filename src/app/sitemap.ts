import type { MetadataRoute } from "next"

// Define your base URL for the sitemap entries
const BASE_URL = "https://codesatechnologies.com.au" // Replace with your actual domain

// Dummy blog posts data (should be fetched from your CMS/database in a real application)
// This is a simplified version, ensure it matches your actual blog post structure
const blogPosts = [
  { id: 1, date: "2025-06-25" },
  { id: 2, date: "2025-06-20" },
  { id: 3, date: "2025-06-15" },
  { id: 4, date: "2025-06-10" },
  { id: 5, date: "2025-06-05" },
  { id: 6, date: "2025-05-30" },
  { id: 7, date: "2025-05-25" },
  { id: 8, date: "2025-05-20" },
  { id: 9, date: "2025-05-15" },
]

// Define your service pages (ensure these match your actual service routes)
const servicePages = [
  "/services/web-development",
  "/services/cybersecurity",
  "/services/automation",
  "/services/managed-it",
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const currentDate = new Date().toISOString().split("T")[0] // Get current date in YYYY-MM-DD format

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/careers`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/terms-of-service`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ]

  // Dynamic blog post pages
  const blogPostEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.id}`,
    lastModified: post.date, // Use the post's last modified date if available
    changeFrequency: "weekly",
    priority: 0.7,
  }))

  // Dynamic service sub-pages
  const servicePageEntries: MetadataRoute.Sitemap = servicePages.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  return [...staticPages, ...blogPostEntries, ...servicePageEntries]
}
