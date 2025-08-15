import Link from "next/link"
import { Frown, Home, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      
      <main className="flex-1 flex flex-col items-center justify-center text-center py-16 md:py-24 px-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border backdrop-blur-sm text-sm font-medium mb-6">
          <Frown className="w-4 h-4 text-primary" />
          Page Not Found
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          404
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            Oops! Lost Your Way?
          </span>
        </h1>

        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          The page you're looking for doesn't exist or has been moved. Don't worry, you can find plenty of useful
          information on our other pages.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="px-8" asChild>
            <Link href="/">
              <Home className="mr-2 w-4 h-4" />
              Go to Homepage
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/services">
              Explore Our Services
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </main>
   
    </div>
  )
}
