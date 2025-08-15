"use client"

import Link from "next/link"
import { ArrowRight, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-background">
      

      <main className="pt-24">
        {/* Hero Section for Careers */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border backdrop-blur-sm text-sm font-medium mb-6">
                <Briefcase className="w-4 h-4 text-primary" />
                Join Our Team
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Careers at{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">CodeSA</span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                We appreciate your interest in working with us! While we’re not hiring right now, we encourage you to
                check back regularly for future opportunities.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8" asChild>
                  <Link href="/contact">
                    Contact Us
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

        {/* Optional: Section for what it's like to work at CodeSA (can be expanded later) */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Work With Us?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
              At CodeSA, we foster a culture of innovation, collaboration, and continuous learning. We believe in
              empowering our team to solve complex challenges and make a real impact for our clients.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 rounded-lg border bg-card shadow-sm">
                <h3 className="text-xl font-bold mb-3">Innovative Projects</h3>
                <p className="text-muted-foreground text-sm">
                  Work on cutting-edge IT solutions that transform businesses.
                </p>
              </div>
              <div className="p-6 rounded-lg border bg-card shadow-sm">
                <h3 className="text-xl font-bold mb-3">Growth Opportunities</h3>
                <p className="text-muted-foreground text-sm">Continuous learning and career development support.</p>
              </div>
              <div className="p-6 rounded-lg border bg-card shadow-sm">
                <h3 className="text-xl font-bold mb-3">Collaborative Environment</h3>
                <p className="text-muted-foreground text-sm">
                  Join a supportive team that values teamwork and shared success.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      
    </div>
  )
}
