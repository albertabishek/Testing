import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TermsOfServicePage() {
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

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Terms and Conditions</h1>
          <div className="text-muted-foreground text-sm mb-8">Last updated: July 1, 2025</div>

          <div className="prose prose-lg dark:prose-invert max-w-none text-foreground">
            <p className="mb-4">
              Please read these Terms and Conditions ("Terms", "Terms and Conditions") carefully before using the{" "}
              <Link href="https://codesatechnologies.com.au" className="text-primary hover:underline">
                https://codesatechnologies.com.au
              </Link>{" "}
              website (the "Service") operated by CodeSA ("us", "we", or "our").
            </p>
            <p className="mb-4">
              Your access to and use of the Service is conditioned on your acceptance of and compliance with these
              Terms. These Terms apply to all visitors, users and others who access or use the Service.
            </p>
            <p className="mb-4">
              By accessing or using the Service you agree to be bound by these Terms. If you disagree with any part of
              the terms then you may not access the Service.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mb-4">Accounts</h2>
            <p className="mb-4">
              When you create an account with us, you must provide us information that is accurate, complete, and
              current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate
              termination of your account on our Service.
            </p>
            <p className="mb-4">
              You are responsible for safeguarding the password that you use to access the Service and for any
              activities or actions under your password, whether your password is with our Service or a third-party
              service.
            </p>
            <p className="mb-4">
              You agree not to disclose your password to any third party. You must notify us immediately upon becoming
              aware of any breach of security or unauthorized use of your account.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mb-4">Intellectual Property</h2>
            <p className="mb-4">
              The Service and its original content, features and functionality are and will remain the exclusive
              property of CodeSA and its licensors. The Service is protected by copyright, trademark, and other laws of
              both the Australia and foreign countries. Our trademarks and trade dress may not be used in connection
              with any product or service without the prior written consent of CodeSA.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mb-4">Links To Other Web Sites</h2>
            <p className="mb-4">
              Our Service may contain links to third-party web sites or services that are not owned or controlled by
              CodeSA.
            </p>
            <p className="mb-4">
              CodeSA has no control over, and assumes no responsibility for, the content, privacy policies, or practices
              of any third party web sites or services. You further acknowledge and agree that CodeSA shall not be
              responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or
              in connection with use of or reliance on any such content, goods or services available on or through any
              such web sites or services.
            </p>
            <p className="mb-4">
              We strongly advise you to read the terms and conditions and privacy policies of any third-party web sites
              or services that you visit.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mb-4">Termination</h2>
            <p className="mb-4">
              We may terminate or suspend your account immediately, without prior notice or liability, for any reason
              whatsoever, including without limitation if you breach the Terms.
            </p>
            <p className="mb-4">
              Upon termination, your right to use the Service will immediately cease. If you wish to terminate your
              account, you may simply discontinue using the Service.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mb-4">Governing Law</h2>
            <p className="mb-4">
              These Terms shall be governed and construed in accordance with the laws of South Australia, Australia,
              without regard to its conflict of law provisions.
            </p>
            <p className="mb-4">
              Our failure to enforce any right or provision of these Terms will not be considered a waiver of those
              rights. If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining
              provisions of these Terms will remain in effect. These Terms constitute the entire agreement between us
              regarding our Service, and supersede and replace any prior agreements we might have between us regarding
              the Service.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mb-4">Changes</h2>
            <p className="mb-4">
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision
              is material we will try to provide at least 30 days notice prior to any new terms taking effect. What
              constitutes a material change will be determined at our sole discretion.
            </p>
            <p className="mb-4">
              By continuing to access or use our Service after those revisions become effective, you agree to be bound
              by the revised terms. If you do not agree to the new terms, please stop using the Service.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mb-4">Contact Us</h2>
            <p className="mb-4">If you have any questions about these Terms, please contact us:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>
                By email:{" "}
                <a href="mailto:hello@codesa.com.au" className="text-primary hover:underline">
                  hello@codesa.com.au
                </a>
              </li>
              <li>
                By visiting this page on our website:{" "}
                <Link href="/contact" className="text-primary hover:underline">
                  https://codesatechnologies.com.au/contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </main>

    </div>
  )
}
