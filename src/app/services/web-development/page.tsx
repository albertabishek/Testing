"use client"

import {
  Code,
  Globe,
  Smartphone,
  Search,
  ShoppingCart,
  Zap,
  Shield,
  CheckCircle,
  ArrowRight,
  Users,
  TrendingUp,
  Clock,
  Award,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const WebDevelopmentPage = () => {
  const keyFeatures = [
    {
      icon: Globe,
      title: "Modern Web Technologies",
      description: "Built with React, Next.js, and cutting-edge frameworks for optimal performance and scalability.",
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Responsive layouts that provide perfect user experience across all devices and screen sizes.",
    },
    {
      icon: Search,
      title: "SEO Optimized",
      description: "Built-in SEO best practices to improve search engine rankings and online visibility.",
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Ready",
      description: "Full e-commerce functionality with secure payment processing and inventory management.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized for speed with advanced caching, compression, and performance techniques.",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security measures and reliable hosting infrastructure.",
    },
  ]

  const services = [
    {
      title: "Custom Website Development",
      description: "Tailored websites built from scratch to meet your specific business requirements and goals.",
      features: ["Custom Design", "Responsive Layout", "CMS Integration", "Performance Optimization"],
    },
    {
      title: "E-commerce Solutions",
      description: "Complete online stores with shopping carts, payment processing, and inventory management.",
      features: ["Shopping Cart", "Payment Gateway", "Inventory System", "Order Management"],
    },
    {
      title: "Web Application Development",
      description: "Complex web applications with advanced functionality and user management systems.",
      features: ["User Authentication", "Database Integration", "API Development", "Real-time Features"],
    },
    {
      title: "Website Redesign & Modernization",
      description: "Transform your existing website with modern design and improved functionality.",
      features: ["Modern Design", "Performance Boost", "Mobile Optimization", "SEO Enhancement"],
    },
  ]

  const technologies = [
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Framework" },
    { name: "TypeScript", category: "Language" },
    { name: "Node.js", category: "Backend" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MongoDB", category: "Database" },
    { name: "AWS", category: "Cloud" },
    { name: "Vercel", category: "Hosting" },
  ]

  const benefits = [
    {
      icon: Users,
      title: "Enhanced User Experience",
      description: "Intuitive interfaces that engage visitors and convert them into customers.",
    },
    {
      icon: TrendingUp,
      title: "Improved Online Presence",
      description: "Professional websites that establish credibility and attract more business.",
    },
    {
      icon: Clock,
      title: "Faster Time to Market",
      description: "Efficient development process that gets your website live quickly.",
    },
    {
      icon: Award,
      title: "Competitive Advantage",
      description: "Stand out from competitors with unique, modern web solutions.",
    },
  ]

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Web Development",
    name: "Custom Web Development That Drives Results - CodeSA",
    description:
      "Transform your digital presence with modern, responsive websites and web applications built using cutting-edge technologies. We create digital experiences that engage users and drive business growth.",
    url: "https://codesatechnologies.com.au/services/web-development",
    provider: {
      "@type": "Organization",
      name: "CodeSA",
      url: "https://codesatechnologies.com.au/",
    },
    areaServed: {
      "@type": "State",
      name: "South Australia",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web Development Services",
      itemListElement: services.map((service, index) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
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
                <Code className="w-4 h-4 text-primary" />
                Web Development Services
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Custom Web Development
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  That Drives Results
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Transform your digital presence with modern, responsive websites and web applications built using
                cutting-edge technologies. We create digital experiences that engage users and drive business growth.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8" asChild>
                  <Link href="/contact">
                    Start Your Project
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#features">Explore Features</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section id="features" className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Key Features & Capabilities</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our web development services combine modern technologies with proven methodologies to deliver
                exceptional digital experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {keyFeatures.map((feature, index) => (
                <Card
                  key={index}
                  className="p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Services Breakdown */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Web Development Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive web development solutions tailored to meet your specific business needs and objectives.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="p-8 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-0">
                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Mid-page CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Build Your Next Digital Masterpiece?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Let's discuss your vision and create a powerful web presence that drives real business results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link href="/contact">Request a Web Dev Quote</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 text-white border-white hover:bg-white hover:text-primary bg-transparent"
                asChild
              >
                <Link href="https://cal.com/rahul-codesa-7fxfrz/30min" target="_blank" rel="noopener noreferrer">
                  Book a Free Consultation
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Technologies Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Technologies We Use</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We leverage the latest technologies and frameworks to build robust, scalable, and maintainable web
                solutions.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {technologies.map((tech, index) => (
                <Card
                  key={index}
                  className="p-4 text-center hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                      <Code className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold mb-1">{tech.name}</h3>
                    <p className="text-xs text-muted-foreground">{tech.category}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Benefits for Your Business</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Professional web development delivers measurable benefits that help your business grow and succeed
                online.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <Card
                  key={index}
                  className="p-6 text-center hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <benefit.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Development Process</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A structured approach that ensures your project is delivered on time, within budget, and exceeds
                expectations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Discovery & Planning",
                  description:
                    "Understanding your requirements, goals, and target audience to create a comprehensive project plan.",
                },
                {
                  step: "02",
                  title: "Design & Prototyping",
                  description:
                    "Creating wireframes, mockups, and prototypes to visualize the final product before development.",
                },
                {
                  step: "03",
                  title: "Development & Testing",
                  description:
                    "Building your website with clean code, rigorous testing, and quality assurance throughout.",
                },
                {
                  step: "04",
                  title: "Launch & Support",
                  description:
                    "Deploying your website and providing ongoing maintenance, updates, and technical support.",
                },
              ].map((process, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-6">
                    {process.step}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{process.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{process.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Build Your Website?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Let's create a powerful web presence that drives results for your business. Contact us today to discuss
              your project requirements and get started.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link href="/contact">Get Free Consultation</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 text-white border-white hover:bg-white hover:text-primary bg-transparent"
                asChild
              >
                <Link href="tel:+61433953728">Call Us Now</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      
    </div>
  )
}

export default WebDevelopmentPage
