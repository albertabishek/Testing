"use client"

import {
  Server,
  Monitor,
  Cloud,
  Headphones,
  Database,
  Shield,
  CheckCircle,
  ArrowRight,
  Network,
  HardDrive,
  Wifi,
  Settings,
  Clock,
  Users,
  TrendingUp,
  Award,
  FileText,
  Smartphone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const ManagedITPage = () => {
  const keyFeatures = [
    {
      icon: Monitor,
      title: "Network Management",
      description: "Complete network infrastructure management, monitoring, and optimization for peak performance.",
    },
    {
      icon: Cloud,
      title: "Cloud Services",
      description: "Cloud migration, management, and optimization to modernize your IT infrastructure.",
    },
    {
      icon: Headphones,
      title: "24/7 Help Desk Support",
      description: "Round-the-clock IT support to keep your team productive and systems running smoothly.",
    },
    {
      icon: Database,
      title: "Data Management",
      description: "Secure backup, recovery, and data management solutions to protect your critical information.",
    },
    {
      icon: Shield,
      title: "Cybersecurity Integration",
      description: "Integrated security measures to protect your IT infrastructure from threats and vulnerabilities.",
    },
    {
      icon: Server,
      title: "Server Management",
      description: "Comprehensive server administration, maintenance, and performance optimization.",
    },
  ]

  const services = [
    {
      title: "IT Infrastructure Management",
      description: "Complete management of your IT infrastructure including servers, networks, and hardware systems.",
      features: ["Server Administration", "Network Monitoring", "Hardware Management", "Performance Optimization"],
    },
    {
      title: "Cloud Solutions & Migration",
      description: "Comprehensive cloud services from migration planning to ongoing management and optimization.",
      features: ["Cloud Migration", "Multi-Cloud Management", "Cost Optimization", "Performance Monitoring"],
    },
    {
      title: "IT Support & Help Desk",
      description:
        "Professional IT support services to keep your team productive and resolve technical issues quickly.",
      features: ["24/7 Support", "Remote Assistance", "On-site Support", "Issue Resolution"],
    },
    {
      title: "Data Backup & Recovery",
      description: "Reliable backup solutions and disaster recovery planning to protect your business-critical data.",
      features: ["Automated Backups", "Disaster Recovery", "Data Restoration", "Business Continuity"],
    },
  ]

  const managedServices = [
    {
      icon: Network,
      title: "Network Infrastructure",
      description: "Design, implement, and manage robust network infrastructure for optimal connectivity.",
    },
    {
      icon: HardDrive,
      title: "Storage Solutions",
      description: "Scalable storage solutions with backup and recovery capabilities for data protection.",
    },
    {
      icon: Wifi,
      title: "Wireless Networks",
      description: "Secure and reliable wireless network setup and management for mobile connectivity.",
    },
    {
      icon: Settings,
      title: "System Administration",
      description: "Complete system administration including updates, patches, and configuration management.",
    },
    {
      icon: FileText,
      title: "Documentation & Reporting",
      description: "Comprehensive documentation and regular reporting on system performance and health.",
    },
    {
      icon: Smartphone,
      title: "Mobile Device Management",
      description: "Secure management of mobile devices and applications for remote work environments.",
    },
  ]

  const benefits = [
    {
      icon: Clock,
      title: "Reduced Downtime",
      description: "Proactive monitoring and maintenance to minimize system downtime and disruptions.",
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Access to certified IT professionals with extensive experience and expertise.",
    },
    {
      icon: TrendingUp,
      title: "Improved Productivity",
      description: "Reliable IT systems that keep your team productive and focused on business goals.",
    },
    {
      icon: Award,
      title: "Cost Predictability",
      description: "Fixed monthly costs that help you budget effectively and avoid unexpected IT expenses.",
    },
  ]

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Managed IT Services",
    name: "Complete IT Infrastructure Management & Support - CodeSA",
    description:
      "Focus on your business while we handle your IT. Our comprehensive managed IT services provide round-the-clock monitoring, support, and management of your entire IT infrastructure.",
    url: "https://codesatechnologies.com.au/services/managed-it",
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
      name: "Managed IT Services",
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
                <Server className="w-4 h-4 text-primary" />
                Managed IT Services
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Complete IT Infrastructure
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  Management & Support
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Focus on your business while we handle your IT. Our comprehensive managed IT services provide
                round-the-clock monitoring, support, and management of your entire IT infrastructure.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8" asChild>
                  <Link href="/contact">
                    Get IT Support
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#features">Explore Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section id="features" className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Managed IT Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive IT management solutions that keep your business running smoothly and efficiently.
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
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Managed IT Solutions</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                End-to-end IT management services designed to support your business operations and growth objectives.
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
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Seeking Reliable IT Management?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Let us handle your IT infrastructure so you can focus on what matters most: your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link href="/contact">Request a Managed IT Quote</Link>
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

        {/* Managed Services Areas */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">What We Manage</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive management of all aspects of your IT infrastructure and systems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {managedServices.map((service, index) => (
                <Card
                  key={index}
                  className="p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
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
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Managed IT Benefits</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Professional IT management delivers significant advantages for your business operations and growth.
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

        {/* Service Levels Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Service Level Commitments</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We guarantee high-quality service delivery with measurable commitments to your business success.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  metric: "99.9%",
                  title: "Uptime SLA",
                  description: "Guaranteed system availability with proactive monitoring and maintenance.",
                },
                {
                  metric: "< 15min",
                  title: "Response Time",
                  description: "Rapid response to critical issues and support requests.",
                },
                {
                  metric: "24/7",
                  title: "Monitoring",
                  description: "Continuous monitoring of your IT infrastructure and systems.",
                },
                {
                  metric: "100%",
                  title: "Satisfaction",
                  description: "Commitment to delivering exceptional service and support quality.",
                },
              ].map((sla, index) => (
                <Card
                  key={index}
                  className="p-6 text-center hover:-translate-y-1 hover:shadow-xl transition-transform duration-300"
                >
                  <CardContent className="p-0">
                    <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                      {sla.metric}
                    </div>
                    <h3 className="text-lg font-bold mb-3">{sla.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{sla.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready for Reliable IT Management?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Let us handle your IT infrastructure so you can focus on growing your business. Contact us today to learn
              more about our managed IT services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link href="/contact">Get IT Assessment</Link>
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

export default ManagedITPage
