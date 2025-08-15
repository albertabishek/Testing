
import { CookieConsent } from "@/components/cookie-consent"
import type React from "react"
import type { Metadata } from "next"
import "../styles/globals.css"
import { ThemeProvider } from "next-themes"
import WebVitals from "./_components/web-vitals"
import { ToastProvider } from "@/components/toast-provider" // Import ToastProvider
import ClientLayout from "./ClientLayout"


import { Inter } from "next/font/google"
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })



export const metadata: Metadata = {
  title: "CodeSA - Empowering Australian Businesses with Smart IT Solutions",
  description:
    "From automation and cybersecurity to web development and managed IT services, we help small businesses and startups across Australia grow through innovative technology solutions.",
  keywords: "IT services, web development, cybersecurity, automation, managed IT, Australia, South Australia",
  authors: [{ name: "CodeSA" }],
  creator: "CodeSA",
  publisher: "CodeSA",
  openGraph: {
    title: "CodeSA - Smart IT Solutions for Australian Businesses",
    description:
      "Empowering Australian businesses with innovative IT solutions including automation, cybersecurity, web development, and managed IT services.",
    url: "https://codesatechnologies.com.au",
    siteName: "CodeSA",
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeSA - Smart IT Solutions",
    description: "Empowering Australian businesses with innovative IT solutions",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://codesatechnologies.com.au/#organization",
        name: "CodeSA",
        url: "https://codesatechnologies.com.au/",
        logo: {
          "@type": "ImageObject",
          url: "https://codesatechnologies.com.au/codesa-logo.svg",
          width: 40,
          height: 40,
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+610433953728",
          contactType: "customer service",
          email: "hello@codesa.com.au",
        },
        sameAs: [
          "https://instagram.com/yourcodesapage",
          "https://facebook.com/yourcodesapage",
          "https://linkedin.com/company/yourcodesapage",
          "https://twitter.com/yourcodesapage",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://codesatechnologies.com.au/#website",
        url: "https://codesatechnologies.com.au/",
        name: "CodeSA - Empowering Australian Businesses with Smart IT Solutions",
        description:
          "From automation and cybersecurity to web development and managed IT services, we help small businesses and startups across Australia grow through innovative technology solutions.",
        publisher: { "@id": "https://codesatechnologies.com.au/#organization" },
        inLanguage: "en-AU",
      },
    ],
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="antialiased">
        <WebVitals />
       <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
  <ToastProvider>
    <ClientLayout>
      {children}
      <CookieConsent />
    </ClientLayout>
  </ToastProvider>
</ThemeProvider>
      </body>
    </html>
  )
}
