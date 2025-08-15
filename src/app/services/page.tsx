"use client"

import {
  Code,
  Shield,
  Zap,
  Server,
  CheckCircle,
  ArrowRight,
  Globe,
  Users,
  TrendingUp,
  BarChart3,
  Hospital,
  Scale,
  Banknote,
  Factory,
  Briefcase,
  ShoppingBag,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Custom websites and web applications built with modern technologies to drive your business forward.",
    link: "/services/web-development",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your business from cyber threats and data breaches.",
    link: "/services/cybersecurity",
  },
  {
    icon: Zap,
    title: "Automation",
    description: "Streamline your operations with intelligent automation solutions that save time and reduce costs.",
    link: "/services/automation",
  },
  {
    icon: Server,
    title: "Managed IT",
    description: "Complete IT infrastructure management and support to keep your business running smoothly.",
    link: "/services/managed-it",
  },
]

const additionalServices = [
  {
    icon: TrendingUp,
    title: "Digital Transformation",
    description: "Guide your business through comprehensive digital transformation initiatives.",
    features: ["Strategy Development", "Technology Assessment", "Implementation Planning", "Change Management"],
  },
  {
    icon: BarChart3,
    title: "Business Intelligence",
    description: "Transform your data into actionable insights with advanced analytics solutions.",
    features: ["Data Analytics", "Custom Dashboards", "Performance Metrics", "Predictive Analytics"],
  },
  {
    icon: Users,
    title: "IT Consulting",
    description: "Expert guidance on technology strategy and implementation for your business.",
    features: ["Technology Strategy", "System Architecture", "Vendor Selection", "Project Management"],
  },
  {
    icon: Globe,
    title: "Cloud Solutions",
    description: "Comprehensive cloud services to modernize your infrastructure and operations.",
    features: ["Cloud Migration", "Multi-Cloud Management", "Cost Optimization", "Security Implementation"],
  },
]

const industries = [
  {
    title: "Healthcare",
    description: "HIPAA-compliant solutions for medical practices and healthcare facilities",
    icon: Hospital,
  },
  {
    title: "Legal",
    description: "Secure IT infrastructure for law firms and legal professionals",
    icon: Scale,
  },
  {
    title: "Finance",
    description: "Regulatory-compliant IT services for financial institutions",
    icon: Banknote,
  },
  {
    title: "Manufacturing",
    description: "Industrial IT solutions for manufacturing and production facilities",
    icon: Factory,
  },
  {
    title: "Professional Services",
    description: "Scalable IT solutions for consulting and professional service firms",
    icon: Briefcase,
  },
  {
    title: "Retail",
    description: "Point-of-sale and inventory management systems for retail businesses",
    icon: ShoppingBag,
  },
]

const ServicesPage = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Our Services - CodeSA",
    description:
      "At CodeSA, we offer a full spectrum of IT services designed to empower Australian businesses. From building robust web applications to ensuring top-tier cybersecurity, we're your trusted technology partner.",
    url: "https://codesatechnologies.com.au/services",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: services.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          url: `https://codesatechnologies.com.au${service.link}`,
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
                Our Expertise
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Comprehensive IT Solutions
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  for Your Business Growth
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                At CodeSA, we offer a full spectrum of IT services designed to empower Australian businesses. From
                building robust web applications to ensuring top-tier cybersecurity, we're your trusted technology
                partner.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8" asChild>
                  <Link href="/contact">
                    Get a Free Consultation
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#explore-services">Explore All Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid Section */}
        <section id="explore-services" className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Core Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We provide specialized IT solutions to meet the diverse needs of modern businesses.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card
                  key={index}
                  className="p-8 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardContent className="p-0">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <service.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold">{service.title}</h3>
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                    <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80" asChild>
                      <Link href={service.link}>
                        Learn More <ArrowRight className="ml-1 w-4 h-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Services Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Additional Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Specialized services to complement our core offerings and provide comprehensive technology solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {additionalServices.map((service, index) => (
                <Card
                  key={index}
                  className="p-8 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardContent className="p-0">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <service.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold">{service.title}</h3>
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                    <div className="grid grid-cols-2 gap-3">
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

        {/* Industries Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Industries We Serve</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We understand the unique challenges and requirements of different industries, providing tailored
                solutions that meet specific regulatory and operational needs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industries.map((industry, index) => (
                <Card
                  key={index}
                  className="p-6 text-center hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardContent className="p-0">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white mx-auto mb-4">
                      <industry.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {industry.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{industry.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Elevate Your Business?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Whether you need a new website, enhanced security, or streamlined operations, CodeSA has the expertise to
              help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link href="/contact">Get a Custom Quote</Link>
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

export default ServicesPage
