import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
     

      <main className="pt-24 pb-16 md:pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="mb-8">
            <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80" asChild>
              <Link href="/">
                <ArrowLeft className="mr-1 w-4 h-4" />
                Back to Home
              </Link>
            </Button>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Privacy Policy</h1>
          <div className="prose prose-lg dark:prose-invert max-w-none text-foreground">
            <p className="mb-4">
              This Privacy Policy describes how CodeSA collects, uses, and discloses your personal information when you
              visit or make a purchase from our website.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mb-4">Information We Collect</h2>
            <p className="mb-4">
              When you visit the Site, we collect certain information about your device, your interaction with the Site,
              and information necessary to process your purchases. We may also collect additional information if you
              contact us for customer support. In this Privacy Policy, we refer to any information that can uniquely
              identify an individual (including the information below) as “Personal Information”.
            </p>
            <h3 className="text-xl font-bold mb-3">Device information</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>
                **Examples of Personal Information collected:** version of web browser, IP address, time zone, cookie
                information, what sites or products you view, search terms, and how you interact with the Site.
              </li>
              <li>
                **Purpose of collection:** to load the Site accurately for you, and to perform analytics on Site usage
                to optimize our Site.
              </li>
              <li>
                **Source of collection:** Collected automatically when you access our Site using cookies, log files, web
                beacons, tags, or pixels.
              </li>
            </ul>

            <h2 className="text-2xl md:text-3xl font-bold mb-4">Sharing Your Personal Information</h2>
            <p className="mb-4">
              We share your Personal Information with service providers to help us provide our services and fulfill our
              contracts with you, as described above. For example:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>
                We may share your Personal Information to comply with applicable laws and regulations, to respond to a
                subpoena, search warrant or other lawful request for information we receive, or to otherwise protect our
                rights.
              </li>
            </ul>

            <h2 className="text-2xl md:text-3xl font-bold mb-4">Your Rights</h2>
            <p className="mb-4">
              If you are a resident of certain regions (like the EU or California), you have the right to access the
              personal information we hold about you, to port it to a new service, and to ask that your personal
              information be corrected, updated, or erased. If you would like to exercise this right, please contact us
              through the contact information below.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mb-4">Contact</h2>
            <p className="mb-4">
              For more information about our privacy practices, if you have questions, or if you would like to make a
              complaint, please contact us by e-mail at{" "}
              <a href="mailto:hello@codesa.com.au" className="text-primary hover:underline">
                hello@codesa.com.au
              </a>
              .
            </p>
          </div>
        </div>
      </main>

      
    </div>
  )
}
