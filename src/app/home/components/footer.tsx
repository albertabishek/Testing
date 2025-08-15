import Link from "next/link"
import { Instagram, Facebook, Linkedin, Twitter } from "lucide-react" // Import social media icons
import Image from "next/image"

export const Footer = () => {
  return (
    <footer className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image
                  src="/codesa-logo.svg"
                  alt="CodeSA Connect - Empowering Australian Businesses with Smart IT Solutions"
                  className="w-full h-full object-contain"
                  width={40}
                  height={40}
                />
              </div>
              <span className="text-xl font-bold">CodeSA</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Empowering Australian businesses with innovative IT solutions. From automation to cybersecurity, we're
              your trusted technology partner.
            </p>
            <div className="text-sm text-muted-foreground">© 2025 CodeSA. All rights reserved.</div>
            {/* Social Media Icons */}
            <div className="flex space-x-4 mt-6">
              <Link
                href="https://www.instagram.com/codesa_technologies/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link
                href="https://www.facebook.com/profile.php?id=61579124794260"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/codesa-technologies/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link
                href="https://x.com/codesa_AU"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/services/web-development" className="hover:text-foreground transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/services/cybersecurity" className="hover:text-foreground transition-colors">
                  Cybersecurity
                </Link>
              </li>
              <li>
                <Link href="/services/automation" className="hover:text-foreground transition-colors">
                  Automation
                </Link>
              </li>
              <li>
                <Link href="/services/managed-it" className="hover:text-foreground transition-colors">
                  Managed IT
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-foreground transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-foreground transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-foreground transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
