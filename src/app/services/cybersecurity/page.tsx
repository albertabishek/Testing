"use client"

import {
  Shield,
  Lock,
  Eye,
  FileCheck,
  Users,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Server,
  Database,
  Network,
  Smartphone,
  Cloud,
  Settings,
  Award,
  TrendingUp,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const CybersecurityPage = () => {
  const keyFeatures = [
    {
      icon: Shield,
      title: "Security Audits & Assessments",
      description: "Comprehensive evaluation of your security posture with detailed reports and recommendations.",
    },
    {
      icon: Eye,
      title: "24/7 Security Monitoring",
      description: "Round-the-clock threat detection and response to protect your business from cyber attacks.",
    },
    {
      icon: Lock,
      title: "Data Protection & Encryption",
      description: "Enterprise-grade encryption and access controls to safeguard your sensitive information.",
    },
    {
      icon: FileCheck,
      title: "Compliance Management",
      description: "Ensure your business meets industry standards and regulatory requirements.",
    },
    {
      icon: Users,
      title: "Employee Security Training",
      description: "Comprehensive training programs to educate your team about cybersecurity best practices.",
    },
    {
      icon: AlertTriangle,
      title: "Incident Response",
      description: "Rapid response and recovery services to minimize the impact of security incidents.",
    },
  ]

  const services = [
    {
      title: "Security Assessment & Auditing",
      description:
        "Comprehensive evaluation of your current security infrastructure and identification of vulnerabilities.",
      features: ["Vulnerability Scanning", "Penetration Testing", "Risk Assessment", "Compliance Review"],
    },
    {
      title: "Managed Security Services",
      description: "24/7 monitoring and management of your security infrastructure by certified professionals.",
      features: ["SIEM Monitoring", "Threat Detection", "Incident Response", "Security Analytics"],
    },
    {
      title: "Data Protection Solutions",
      description: "Advanced encryption and data loss prevention to protect your sensitive business information.",
      features: ["Data Encryption", "Access Controls", "Backup Security", "Data Classification"],
    },
    {
      title: "Compliance & Governance",
      description: "Ensure your business meets regulatory requirements and industry security standards.",
      features: ["GDPR Compliance", "ISO 27001", "SOC 2", "Industry Standards"],
    },
  ]

  const threats = [
    {
      icon: Server,
      title: "Malware Protection",
      description: "Advanced threat detection and removal of viruses, ransomware, and malicious software.",
    },
    {
      icon: Network,
      title: "Network Security",
      description: "Firewall management, intrusion detection, and network monitoring services.",
    },
    {
      icon: Database,
      title: "Data Breach Prevention",
      description: "Proactive measures to prevent unauthorized access to sensitive business data.",
    },
    {
      icon: Smartphone,
      title: "Mobile Device Security",
      description: "Secure mobile device management and protection for remote work environments.",
    },
    {
      icon: Cloud,
      title: "Cloud Security",
      description: "Comprehensive security solutions for cloud-based infrastructure and applications.",
    },
    {
      icon: Settings,
      title: "Security Configuration",
      description: "Proper configuration and hardening of systems and applications for maximum security.",
    },
  ]

  const benefits = [
    {
      icon: Shield,
      title: "Enhanced Protection",
      description: "Comprehensive security measures that protect against evolving cyber threats.",
    },
    {
      icon: TrendingUp,
      title: "Business Continuity",
      description: "Minimize downtime and ensure your business operations continue uninterrupted.",
    },
    {
      icon: Award,
      title: "Regulatory Compliance",
      description: "Meet industry standards and avoid costly compliance violations.",
    },
    {
      icon: Clock,
      title: "Rapid Response",
      description: "Quick incident response to minimize the impact of security breaches.",
    },
  ]

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Cybersecurity",
    name: "Comprehensive Cybersecurity Protection & Solutions - CodeSA",
    description:
      "Protect your business from cyber threats with our comprehensive security solutions. We provide enterprise-grade protection, monitoring, and compliance services to keep your data and operations secure.",
    url: "https://codesatechnologies.com.au/services/cybersecurity",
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
      name: "Cybersecurity Services",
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
                <Shield className="w-4 h-4 text-primary" />
                Cybersecurity Services
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Comprehensive Cybersecurity
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  Protection & Solutions
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Protect your business from cyber threats with our comprehensive security solutions. We provide
                enterprise-grade protection, monitoring, and compliance services to keep your data and operations
                secure.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8" asChild>
                  <Link href="/contact">
                    Secure Your Business
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#features">Security Assessment</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section id="features" className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Security Services & Features</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive cybersecurity solutions designed to protect your business from evolving threats and ensure
                regulatory compliance.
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
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Cybersecurity Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Tailored security solutions that address your specific business needs and industry requirements.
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
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Protect Your Business from Evolving Threats</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Don't leave your security to chance. Get a comprehensive assessment and robust protection today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link href="/contact">Request a Security Assessment</Link>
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

        {/* Threat Protection Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Comprehensive Threat Protection</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Multi-layered security approach that protects against various types of cyber threats and attack vectors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {threats.map((threat, index) => (
                <Card
                  key={index}
                  className="p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <threat.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{threat.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{threat.description}</p>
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
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Security Benefits</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Professional cybersecurity services provide essential protection and peace of mind for your business
                operations.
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

        {/* Security Process Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Security Implementation Process</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A systematic approach to implementing and maintaining robust cybersecurity measures for your business.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Security Assessment",
                  description:
                    "Comprehensive evaluation of your current security posture and identification of vulnerabilities.",
                },
                {
                  step: "02",
                  title: "Strategy Development",
                  description: "Creating a customized security strategy based on your business needs and risk profile.",
                },
                {
                  step: "03",
                  title: "Implementation",
                  description: "Deploying security solutions and configuring systems for optimal protection.",
                },
                {
                  step: "04",
                  title: "Monitoring & Support",
                  description:
                    "Ongoing monitoring, maintenance, and support to ensure continuous security effectiveness.",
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
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Secure Your Business Today</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Don't wait for a security breach to happen. Protect your business with our comprehensive cybersecurity
              solutions. Contact us for a free security assessment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link href="/contact">Free Security Assessment</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="tel:+61433953728">Emergency Support</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      
    </div>
  )
}

export default CybersecurityPage
