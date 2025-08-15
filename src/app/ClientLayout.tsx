"use client"

import { usePathname } from "next/navigation"
import { Navbar } from "@/src/app/home/components/navbar"
import { Footer } from "@/src/app/home/components/footer"

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isStudio = pathname.startsWith("/studio")
  return (
    <>
      {!isStudio && <Navbar />}
      {children}
      {!isStudio && <Footer />}
    </>
  )
}