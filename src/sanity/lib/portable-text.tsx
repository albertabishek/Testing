"use client"

import { PortableText, type PortableTextComponents } from "@portabletext/react"
import Image from "next/image"
import { urlFor } from "./sanity"
import { Button } from "@/components/ui/button"
import { Copy } from "lucide-react"

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) {
        return null
      }
      return (
        <div className="my-8">
          <Image
            src={urlFor(value).width(800).height(400).url() || "/placeholder.svg"}
            alt={value.alt || "Blog image"}
            width={800}
            height={400}
            className="rounded-lg w-full h-auto"
          />
          {value.caption && <p className="text-sm text-gray-500 text-center mt-2 italic">{value.caption}</p>}
        </div>
      )
    },
    code: ({ value }) => (
      <div className="relative my-6">
        <pre className="bg-gray-900 text-white p-4 rounded-lg overflow-x-auto">
          <code className={`language-${value.language || "text"}`}>{value.code}</code>
        </pre>
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-2 right-2 text-white hover:bg-white/20"
          onClick={() => navigator.clipboard.writeText(value.code)}
        >
          <Copy className="h-4 w-4" />
        </Button>
      </div>
    ),
  },
  block: {
    h1: ({ children }) => <h1 className="text-4xl font-bold text-gray-900 mt-8 mb-4 font-playfair">{children}</h1>,
    h2: ({ children }) => <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4 font-playfair">{children}</h2>,
    h3: ({ children }) => <h3 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">{children}</h3>,
    h4: ({ children }) => <h4 className="text-xl font-semibold text-gray-900 mt-4 mb-2">{children}</h4>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-blue-500 pl-6 my-6 italic text-gray-700 bg-blue-50 py-4 rounded-r-lg">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => <p className="mb-4 leading-relaxed text-gray-700">{children}</p>,
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value.href}
        className="text-blue-600 hover:text-blue-800 underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
    strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-gray-800">{children}</code>
    ),
  },
}

interface PortableTextRendererProps {
  content: any[]
}

export function PortableTextRenderer({ content }: PortableTextRendererProps) {
  return <PortableText value={content} components={components} />
}
