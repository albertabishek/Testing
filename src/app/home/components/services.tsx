import { Code, Shield, Zap, Server, CheckCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Custom websites and web applications built with modern technologies to drive your business forward.",
    features: ["React & Next.js", "E-commerce Solutions", "Mobile Responsive", "SEO Optimized"],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your business from cyber threats and data breaches.",
    features: ["Security Audits", "Threat Monitoring", "Compliance", "Incident Response"],
  },
  {
    icon: Zap,
    title: "Automation",
    description: "Streamline your operations with intelligent automation solutions that save time and reduce costs.",
    features: ["Process Automation", "Workflow Optimization", "AI Integration", "Custom Scripts"],
  },
  {
    icon: Server,
    title: "Managed IT",
    description: "Complete IT infrastructure management and support to keep your business running smoothly.",
    features: ["24/7 Support", "Cloud Migration", "Network Management", "Data Backup"],
  },
]

export const Services = () => {
  return (
    <section id="services" className="py-16 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Our{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive IT solutions designed to help Australian businesses thrive in the digital age.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="p-8 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">{service.title}</h3>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
