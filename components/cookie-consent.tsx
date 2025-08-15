"use client"

import { useState, useEffect } from "react"
import Cookies from "js-cookie"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const consent = Cookies.get("cookie_consent")
    if (consent === undefined) {
      setShowBanner(true)
    }
  }, [])

  const acceptCookies = () => {
    Cookies.set("cookie_consent", "accepted", { expires: 365 }) // Expires in 1 year
    setShowBanner(false)
  }

  const declineCookies = () => {
    Cookies.set("cookie_consent", "declined", { expires: 365 }) // Expires in 1 year
    setShowBanner(false)
    // Optionally, you might want to clear any existing non-essential cookies here
    // For example: Cookies.remove('google_analytics_cookie');
  }

  if (!showBanner) {
    return null
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <Card className="mx-auto max-w-3xl bg-background/95 backdrop-blur-lg border border-border shadow-lg">
        <CardContent className="flex flex-col md:flex-row items-center justify-between gap-4 p-4">
          <div className="flex-1 text-center md:text-left">
            <p className="text-sm text-foreground mb-2 md:mb-0">
              We use cookies to ensure you get the best experience on our website. For more details, please read our{" "}
              <Link href="/privacy-policy" className="text-primary hover:underline font-medium">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Button onClick={acceptCookies} className="px-4 py-2 text-sm">
              Accept
            </Button>
            <Button onClick={declineCookies} variant="outline" className="px-4 py-2 text-sm bg-transparent">
              Decline
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
