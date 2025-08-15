"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Sun, Moon, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useTheme } from "next-themes"
import Image from "next/image"

export const Navbar = () => {
  const [menuState, setMenuState] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { theme, setTheme } = useTheme()
  const [servicesOpen, setServicesOpen] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  const closeMenu = () => {
    setMenuState(false)
    setServicesOpen(false)
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }

  const menuItems = [
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" }, // Add this line
    { name: "Contact", href: "/contact" },
  ]

  const serviceItems = [
    { name: "All Services", href: "/services" },
    { name: "Web Development", href: "/services/web-development" },
    { name: "Cybersecurity", href: "/services/cybersecurity" },
    { name: "Automation", href: "/services/automation" },
    { name: "Managed IT", href: "/services/managed-it" },
  ]

  return (
    <header>
      <nav data-state={menuState && "active"} className="fixed z-20 w-full px-2 group">
        <div
          className={cn(
            "mx-auto mt-2 max-w-6xl px-6 transition-all duration-300 lg:px-12",
            isScrolled && "bg-background/50 max-w-4xl rounded-2xl border backdrop-blur-lg lg:px-5",
          )}
        >
          <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
            <div className="flex w-full justify-between lg:w-auto">
              <Link href="/" className="flex items-center space-x-3" onClick={closeMenu}>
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
              </Link>

              <div className="flex items-center gap-2 lg:hidden">
                <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full">
                  {theme === "light" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>
                <button
                  onClick={() => setMenuState(!menuState)}
                  className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5"
                >
                  <Menu className="group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                  <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                </button>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="absolute inset-0 m-auto hidden size-fit lg:flex lg:items-center lg:justify-center">
              <ul className="flex items-center gap-8 text-sm">
                <li className="relative flex items-center">
                  <div
                    className="group"
                    onMouseEnter={() => {
                      if (timeoutRef.current) {
                        clearTimeout(timeoutRef.current)
                        timeoutRef.current = null
                      }
                      setServicesOpen(true)
                    }}
                    onMouseLeave={() => {
                      timeoutRef.current = setTimeout(() => {
                        setServicesOpen(false)
                      }, 200) // 200ms delay
                    }}
                  >
                    <button className="text-muted-foreground hover:text-foreground flex items-center gap-1 duration-150 py-2 px-1">
                      <span>Services</span>
                      <ChevronDown className={cn("w-4 h-4 transition-transform", servicesOpen && "rotate-180")} />
                    </button>
                    {servicesOpen && (
                      <div
                        className="absolute top-full left-0 mt-1 w-56 bg-background border rounded-lg shadow-lg py-2 z-30"
                        onMouseEnter={() => {
                          if (timeoutRef.current) {
                            clearTimeout(timeoutRef.current)
                            timeoutRef.current = null
                          }
                        }}
                        onMouseLeave={() => {
                          timeoutRef.current = setTimeout(() => {
                            setServicesOpen(false)
                          }, 200) // 200ms delay
                        }}
                      >
                        {serviceItems.map((item, index) => (
                          <Link
                            key={index}
                            href={item.href}
                            className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                            onClick={() => setServicesOpen(false)}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
                {menuItems.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <Link
                      href={item.href}
                      className="text-muted-foreground hover:text-foreground block duration-150 py-2 px-1"
                    >
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile Navigation */}
            <div className="bg-background group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
              <div className="lg:hidden">
                <ul className="space-y-6 text-base">
                  <li>
                    <div className="text-muted-foreground font-medium mb-3">Services</div>
                    <ul className="space-y-3 ml-4">
                      {serviceItems.map((item, index) => (
                        <li key={index}>
                          <Link
                            href={item.href}
                            className="text-muted-foreground hover:text-foreground block duration-150 text-sm"
                            onClick={closeMenu}
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.href}
                        className="text-muted-foreground hover:text-foreground block duration-150"
                        onClick={closeMenu}
                      >
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full hidden lg:flex">
                  {theme === "light" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>
                <Button asChild variant="outline" size="sm" className={cn(isScrolled && "lg:hidden")}>
                  <Link
                  href="https://cal.com/rahul-codesa-7fxfrz/30min"
                  onClick={closeMenu}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="text-nowrap">Book a Call</span>
                </Link>
                </Button>
                
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay for dropdown */}
      {servicesOpen && <div className="fixed inset-0 z-10 lg:block hidden" onClick={() => setServicesOpen(false)} />}
    </header>
  )
}
