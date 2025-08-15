"use client"

import Link from "next/link"
import { ArrowRight, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What services does CodeSA offer?",
    answer:
      "CodeSA offers a comprehensive range of IT services including Web Development (custom websites, e-commerce), Cybersecurity (audits, monitoring, data protection), Automation (workflow, marketing, data processing), and Managed IT Services (network, cloud, help desk, data backup).",
  },
  {
    question: "Where is CodeSA located?",
    answer:
      "CodeSA is based in Adelaide, South Australia. While we operate remotely, we are dedicated to serving small businesses and startups across Australia.",
  },
  {
    question: "How can I get a quote for a project?",
    answer:
      "You can request a free consultation or custom quote by visiting our Contact page and filling out the inquiry form, or by booking a meeting directly through the link on our homepage.",
  },
  {
    question: "Do you offer ongoing support after project completion?",
    answer:
      "Yes, we provide comprehensive ongoing support and maintenance for all our services, including managed IT services, to ensure your systems run smoothly and securely.",
  },
  {
    question: "What makes CodeSA different from other IT service providers?",
    answer:
      "CodeSA stands out due to our tailored approach, deep understanding of Australian business needs, commitment to modern technologies, and a passionate team focused on delivering measurable results and exceptional client satisfaction.",
  },
  {
    question: "Can you help with cybersecurity for my small business?",
    answer:
      "Absolutely. We offer a range of cybersecurity services specifically designed for small businesses, including security audits, 24/7 monitoring, data protection, and employee security training to safeguard your assets.",
  },
  {
    question: "What kind of web development technologies do you use?",
    answer:
      "We primarily use modern web technologies such as React, Next.js, TypeScript, Node.js, and various database solutions (PostgreSQL, MongoDB) to build high-performance, scalable, and secure web applications.",
  },
  {
    question: "How can automation benefit my business?",
    answer:
      "Automation can significantly benefit your business by streamlining repetitive tasks, reducing manual errors, increasing operational efficiency, saving time, and allowing your team to focus on more strategic initiatives.",
  },
]

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }

  return (
    <div className="min-h-screen bg-background">
      

      <main className="pt-24 pb-16 md:pb-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        {/* Hero Section for FAQ */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border backdrop-blur-sm text-sm font-medium mb-6">
                <HelpCircle className="w-4 h-4 text-primary" />
                Frequently Asked Questions
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Your Questions,{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  Answered
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Find quick answers to the most common questions about CodeSA, our services, and how we can help your
                business thrive.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8" asChild>
                  <Link href="/contact">
                    Still Have Questions?
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/services">Explore Our Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6 max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Common Questions</h2>
              <p className="text-xl text-muted-foreground">
                We've compiled a list of frequently asked questions to provide you with quick and helpful information.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Can't Find Your Answer?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Our team is ready to assist you with any specific inquiries. Reach out to us directly!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link href="/contact">Contact Our Team</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 text-white border-white hover:bg-white hover:text-primary bg-transparent"
                asChild
              >
                <Link href="tel:+61433953728">Call Us Today</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

    
    </div>
  )
}
