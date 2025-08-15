"use client"

import {
  Zap,
  Bot,
  Workflow,
  Database,
  Mail,
  Clock,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Settings,
  BarChart3,
  Users,
  FileText,
  Calendar,
  MessageSquare,
  Award,
  DollarSign,
  Target,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const AutomationPage = () => {
  const keyFeatures = [
    {
      icon: Workflow,
      title: "Business Process Automation",
      description: "Streamline core business processes with intelligent workflows that reduce manual work and errors.",
    },
    {
      icon: Bot,
      title: "AI-Powered Chatbots",
      description: "Deploy intelligent chatbots for customer support, lead generation, and internal assistance.",
    },
    {
      icon: Mail,
      title: "Email Marketing Automation",
      description: "Sophisticated email campaigns that nurture leads and engage customers automatically.",
    },
    {
      icon: Database,
      title: "Data Integration & Sync",
      description: "Automatically sync data between different systems and maintain data consistency.",
    },
    {
      icon: BarChart3,
      title: "Reporting & Analytics",
      description: "Automated report generation and data analysis to provide actionable business insights.",
    },
    {
      icon: Calendar,
      title: "Scheduling & Task Management",
      description: "Automate appointment scheduling, task assignments, and workflow management.",
    },
  ]

  const services = [
    {
      title: "Workflow Automation",
      description:
        "Design and implement automated workflows that streamline your business operations and reduce manual tasks.",
      features: ["Process Mapping", "Workflow Design", "Task Automation", "Approval Workflows"],
    },
    {
      title: "Customer Service Automation",
      description: "Enhance customer experience with automated support systems and intelligent response mechanisms.",
      features: ["Chatbot Development", "Ticket Routing", "Response Templates", "Escalation Rules"],
    },
    {
      title: "Marketing Automation",
      description: "Automate marketing campaigns, lead nurturing, and customer engagement across multiple channels.",
      features: ["Email Campaigns", "Lead Scoring", "Social Media", "Campaign Analytics"],
    },
    {
      title: "Data Processing Automation",
      description: "Automate data collection, processing, and analysis to improve accuracy and save time.",
      features: ["Data Collection", "Processing Rules", "Quality Checks", "Report Generation"],
    },
  ]

  const automationAreas = [
    {
      icon: Users,
      title: "HR & Recruitment",
      description: "Automate candidate screening, onboarding processes, and employee management tasks.",
    },
    {
      icon: DollarSign,
      title: "Finance & Accounting",
      description: "Streamline invoicing, expense processing, and financial reporting workflows.",
    },
    {
      icon: FileText,
      title: "Document Management",
      description: "Automate document creation, approval processes, and file organization systems.",
    },
    {
      icon: MessageSquare,
      title: "Customer Communications",
      description: "Automate customer notifications, follow-ups, and communication workflows.",
    },
    {
      icon: Settings,
      title: "IT Operations",
      description: "Automate system monitoring, maintenance tasks, and IT service management.",
    },
    {
      icon: Target,
      title: "Sales Processes",
      description: "Streamline lead qualification, follow-up sequences, and sales pipeline management.",
    },
  ]

  const benefits = [
    {
      icon: Clock,
      title: "Time Savings",
      description: "Reduce manual work and free up your team to focus on high-value activities.",
    },
    {
      icon: TrendingUp,
      title: "Increased Efficiency",
      description: "Streamlined processes that operate faster and more consistently than manual methods.",
    },
    {
      icon: Award,
      title: "Improved Accuracy",
      description: "Eliminate human errors and ensure consistent, reliable process execution.",
    },
    {
      icon: DollarSign,
      title: "Cost Reduction",
      description: "Lower operational costs through reduced manual labor and improved efficiency.",
    },
  ]

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Automation",
    name: "Intelligent Business Automation That Drives Growth - CodeSA",
    description:
      "Transform your business operations with intelligent automation solutions. Reduce manual work, eliminate errors, and free your team to focus on strategic initiatives that drive growth and innovation.",
    url: "https://codesatechnologies.com.au/services/automation",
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
      name: "Automation Services",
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
                <Zap className="w-4 h-4 text-primary" />
                Automation Services
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Intelligent Business Automation
                <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  That Drives Growth
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Transform your business operations with intelligent automation solutions. Reduce manual work, eliminate
                errors, and free your team to focus on strategic initiatives that drive growth and innovation.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8" asChild>
                  <Link href="/contact">
                    Automate Your Business
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#features">Explore Solutions</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section id="features" className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Automation Capabilities</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive automation solutions designed to streamline your business processes and boost
                productivity.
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
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Automation Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Tailored automation solutions that address your specific business processes and operational challenges.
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
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Streamline Your Operations?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Discover how intelligent automation can save you time, reduce costs, and boost productivity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link href="/contact">Get an Automation Consultation</Link>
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

        {/* Automation Areas Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Areas We Automate</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                From HR and finance to customer service and IT operations, we automate processes across all business
                functions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {automationAreas.map((area, index) => (
                <Card
                  key={index}
                  className="p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <area.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{area.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{area.description}</p>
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
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Automation Benefits</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Business automation delivers measurable improvements in efficiency, accuracy, and cost-effectiveness.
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

        {/* Implementation Process Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Automation Implementation Process</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A systematic approach to identifying, designing, and implementing automation solutions that deliver real
                business value.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Process Analysis",
                  description:
                    "Analyze your current processes to identify automation opportunities and potential improvements.",
                },
                {
                  step: "02",
                  title: "Solution Design",
                  description: "Design custom automation workflows tailored to your specific business requirements.",
                },
                {
                  step: "03",
                  title: "Development & Testing",
                  description:
                    "Build and thoroughly test automation solutions before deployment to ensure reliability.",
                },
                {
                  step: "04",
                  title: "Deployment & Training",
                  description:
                    "Deploy automation solutions and train your team to maximize adoption and effectiveness.",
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
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Automate Your Business?</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Transform your operations with intelligent automation. Contact us today to discover how automation can
              streamline your processes and boost productivity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link href="/contact">Start Automation Journey</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 text-white border-white hover:bg-white hover:text-primary bg-transparent"
                asChild
              >
                <Link href="tel:+61433953728">Discuss Your Needs</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      
    </div>
  )
}

export default AutomationPage
