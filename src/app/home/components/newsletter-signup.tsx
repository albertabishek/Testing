"use client"
import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import toast from "react-hot-toast"

// Declare MailerLite global function
declare global {
  interface Window {
    ml: any;
  }
}

export const NewsletterSignup = () => {
  const formRef = useRef<HTMLFormElement>(null)
  const [isPending, setIsPending] = useState(false)

  // Load MailerLite Universal script
  useEffect(() => {
    // MailerLite Universal script
    const script1 = document.createElement('script')
    script1.innerHTML = `
      (function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[])
      .push(arguments);},l=d.createElement(e),l.async=1,l.src=u,
      n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})
      (window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');
      ml('account', '1645218');
    `
    document.head.appendChild(script1)

    // MailerLite webforms script
    const script2 = document.createElement('script')
    script2.src = 'https://groot.mailerlite.com/js/w/webforms.min.js?v176e10baa5e7ed80d35ae235be3d5024'
    script2.type = 'text/javascript'
    document.head.appendChild(script2)

    // Cleanup function
    return () => {
      document.head.removeChild(script1)
      document.head.removeChild(script2)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsPending(true)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || !emailRegex.test(email)) {
      toast.error('Invalid email address. Please try again.')
      setIsPending(false)
      return
    }

    try {
      // Submit to MailerLite
      const response = await fetch('https://assets.mailerlite.com/jsonp/1645218/forms/159184637790258768/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          'fields[email]': email,
          'ml-submit': '1',
          'anticsrf': 'true'
        }),
        mode: 'no-cors' // Required for MailerLite JSONP endpoint
      })

      // Since we're using no-cors mode, we can't read the response
      // We'll assume success and show success message
      toast.success('Thank you for subscribing!')
      formRef.current?.reset()
      
    } catch (error) {
      console.error('Newsletter subscription error:', error)
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsPending(false)
    }
  }

  return (
    <section className="py-8 md:py-16 bg-muted">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Stay Updated with Our{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Newsletter</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Subscribe to our newsletter to receive the latest insights, industry trends, and exclusive offers directly
            in your inbox.
          </p>
        </div>
        <div className="max-w-lg mx-auto">
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <div className="grid flex-1 items-center gap-1.5">
              <Label htmlFor="email-newsletter" className="sr-only">
                Email Address
              </Label>
              <Input
                type="email"
                id="email-newsletter"
                name="email"
                placeholder="Enter your email address"
                className="h-12 text-base"
                required
                autoComplete="email"
              />
            </div>
            <Button type="submit" size="lg" className="h-12 px-6" disabled={isPending}>
              {isPending ? "Subscribing..." : "Subscribe"}
              <Mail className="ml-2 h-5 w-5" />
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-4 text-center sm:text-left">
            We care about your data. Read our{" "}
            <Link href="/privacy-policy" className="underline hover:text-primary transition-colors">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  )
}