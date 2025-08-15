"use client"

import { Phone, Mail, MapPin, Globe, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import { useState, useRef } from "react"
import toast from "react-hot-toast"

export default function ContactPage() {
  const [result, setResult] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult("Sending....")

    const formData = new FormData(event.currentTarget)
    formData.append("access_key", "10a6cfc4-87dc-4bb1-8511-0c603c56849d") // Replace with your actual Web3Forms access key
    
    // Get the subject value and create a custom subject line
    const subjectValue = formData.get("subject") as string
    const firstName = formData.get("firstname") as string
    const lastName = formData.get("lastname") as string
    const company = formData.get("company") as string
    
    // Create a more descriptive subject line
    const customSubject = `Contact Form: ${subjectValue}${company ? ` - ${company}` : ''} (${firstName} ${lastName})`
    
    // Set the subject field that Web3Forms will use
    formData.set("subject", customSubject)
    
    // Also add it as a custom field to ensure it appears in the email body
    formData.append("custom_subject", subjectValue)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      if (data.success) {
        setResult("Form Submitted Successfully")
        toast.success("Your message has been sent successfully!")
        formRef.current?.reset()
      } else {
        console.log("Error", data)
        setResult(data.message)
        toast.error("Failed to send message. Please try again.")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      setResult("An error occurred. Please try again.")
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact CodeSA",
    description:
      "Ready to transform your business with cutting-edge IT solutions? Get in touch with our experts today. We're here to answer your questions and discuss your project.",
    url: "https://codesatechnologies.com.au/contact",
    mainEntity: {
      "@type": "LocalBusiness",
      name: "CodeSA",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Adelaide",
        addressRegion: "SA",
        addressCountry: "AU",
      },
      telephone: "+610433953728",
      email: "hello@codesa.com.au",
      url: "https://codesatechnologies.com.au",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+610433953728",
        contactType: "customer service",
      },
    },
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Hero Section for Contact */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border backdrop-blur-sm text-sm font-medium mb-6">
                Get in Touch
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Contact{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">CodeSA</span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                Ready to transform your business with cutting-edge IT solutions? Get in touch with our experts today.
                We're here to answer your questions and discuss your project.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8" asChild>
                  <Link href="mailto:hello@codesatechnologies.com.au">
                    Email Now
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="tel:+610433953728">Call Us Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Details and Form Section */}
        <section id="contact-form" className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="mx-auto flex max-w-screen-xl flex-col justify-between gap-10 lg:flex-row lg:gap-20">
              <div className="mx-auto flex max-w-sm flex-col justify-between gap-10">
                <div className="text-center lg:text-left">
                  <h2 className="mb-2 text-4xl font-semibold lg:mb-1 lg:text-5xl">
                    Reach Out to{" "}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                      CodeSA
                    </span>
                  </h2>
                  <p className="text-muted-foreground">
                    We're eager to hear from you and discuss how we can help your business thrive.
                  </p>
                </div>
                <div className="mx-auto w-fit lg:mx-0">
                  <h3 className="mb-6 text-center text-2xl font-semibold lg:text-left">Contact Details</h3>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-primary" />
                      <span>+61 0433953728</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-primary" />
                      <a href="mailto:hello@codesa.com.au" className="hover:text-primary transition-colors">
                        hello@codesa.com.au
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span>Adelaide, South Australia</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-primary" />
                      <a
                        href="https://codesatechnologies.com.au"
                        target="_blank"
                        className="hover:text-primary transition-colors"
                        rel="noreferrer"
                      >
                        codesatechnologies.com.au
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <form
                ref={formRef}
                onSubmit={onSubmit}
                className="mx-auto flex max-w-screen-md flex-col gap-6 rounded-lg border p-10"
              >
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="firstname">First Name</Label>
                    <Input type="text" id="firstname" name="firstname" placeholder="First Name" required />
                  </div>
                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="lastname">Last Name</Label>
                    <Input type="text" id="lastname" name="lastname" placeholder="Last Name" required />
                  </div>
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input type="email" id="email" name="email" placeholder="Email" required />
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="company">Company</Label>
                  <Input type="text" id="company" name="company" placeholder="Company Name" />
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="subject">Subject</Label>
                  <Input type="text" id="subject" name="subject" placeholder="How can we help?" required />
                </div>
                <div className="grid w-full gap-1.5">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    placeholder="Tell us about your project or requirements..."
                    id="message"
                    name="message"
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
                {result && (
                  <p className={`text-sm text-center ${result.includes("Successfully") ? "text-green-600" : "text-red-600"}`}>
                    {result}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* Optional: Map Section (Placeholder) */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Find Us on the Map</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
              As a remote-first startup in Adelaide, we don't have a traditional office—but we'd love to catch up in
              person by appointment whenever needed.
            </p>

            {/* Map placeholder card */}
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-lg shadow-lg border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d418198.00000000005!2d138.28000000000003!3d-34.92849899999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ab0c5c339c02111%3A0x26164f49483412e!2sAdelaide%20SA%2C%20Australia!5e0!3m2!1sen!2sus!4v1719705600000!5m2!1sen!2sus"
                width="100%"
                height="500"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Adelaide, South Australia Map"
              ></iframe>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}