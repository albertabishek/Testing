"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Lightbulb, Handshake, Target, Users, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Continuously exploring new technologies to deliver cutting-edge solutions.",
    },
    {
      icon: Handshake,
      title: "Collaboration",
      description: "Working closely with clients to build strong partnerships and achieve shared goals.",
    },
    {
      icon: Target,
      title: "Excellence",
      description: "Committed to delivering high-quality services and exceeding expectations.",
    },
    {
      icon: Users,
      title: "Integrity",
      description: "Operating with transparency, honesty, and ethical practices in all our dealings.",
    },
  ]

  const milestones = [
    { year: "2025", description: "CodeSA Founded: Began operations as a small web development agency." },
    { year: "2026", description: "Expanded Services: Introduced cybersecurity and automation solutions." },
    { year: "2027", description: "Client Growth: Surpassed 100 happy clients across Australia." },
    { year: "2028", description: "Managed IT Launch: Launched comprehensive managed IT services." },
    { year: "2029", description: "AI Integration: Started integrating AI-powered solutions into our offerings." },
  ]

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About CodeSA",
    description:
      "We are a passionate team of IT professionals dedicated to empowering Australian businesses with smart, innovative, and reliable technology solutions.",
    url: "https://codesatechnologies.com.au/about",
    mainEntity: {
      "@type": "Organization",
      name: "CodeSA",
      url: "https://codesatechnologies.com.au/",
      foundingDate: "2020",
      description:
        "CodeSA was founded in 2020 with a clear vision: to bridge the technology gap for small businesses and startups across Australia. Our mission is to provide accessible, effective, and tailored technology services that drive growth, enhance efficiency, and secure the digital future of our clients.",
      logo: {
        "@type": "ImageObject",
        url: "https://codesatechnologies.com.au/codesa-logo.svg",
      },
      areaServed: {
        "@type": "State",
        name: "South Australia",
      },
    },
  }

  return (
    <div className="min-h-screen bg-background">
      

      <main className="pt-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border backdrop-blur-sm text-sm font-medium mb-6">
                <Star className="w-4 h-4 text-yellow-500" />
                Our Story
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                About{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">CodeSA</span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                We are a passionate team of IT professionals dedicated to empowering Australian businesses with smart,
                innovative, and reliable technology solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8" asChild>
                  <Link href="/contact">
                    Get in Touch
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

        {/* Who We Are / Our Mission Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Who We Are & Our{" "}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                    Mission
                  </span>
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  CodeSA was founded in 2020 with a clear vision: to bridge the technology gap for small businesses and
                  startups across Australia. We believe that access to cutting-edge IT solutions shouldn't be limited to
                  large corporations. Our mission is to provide accessible, effective, and tailored technology services
                  that drive growth, enhance efficiency, and secure the digital future of our clients.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Our team comprises experienced developers, cybersecurity experts, automation specialists, and IT
                  support professionals, all united by a passion for technology and a commitment to client success. We
                  pride ourselves on understanding the unique challenges faced by Australian businesses and delivering
                  solutions that truly make a difference.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">5+</div>
                    <div className="text-muted-foreground">Years in Business</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">200+</div>
                    <div className="text-muted-foreground">Successful Projects</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="CodeSA Team Collaboration"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-2xl font-bold">AU</div>
                    <div className="text-sm">Focused</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Our Core{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Values</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                These principles guide everything we do, from client interactions to project delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card
                  key={index}
                  className="p-6 text-center hover:-translate-y-1 transition-all duration-300 group hover:shadow-xl"
                >
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Partner with CodeSA?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Let's discuss how our expertise can help your business achieve its digital goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link href="/contact">Schedule a Consultation</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 text-white border-white hover:bg-white hover:text-primary bg-transparent"
                asChild
              >
                <Link href="/services">View All Services</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

    
    </div>
  )
}
