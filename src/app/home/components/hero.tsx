"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"

export const Hero = () => {
  const [titleNumber, setTitleNumber] = useState(0)
  const titles = useMemo(
    () => [
      "Smart IT Solutions",
      "Web Development",
      "Cybersecurity Services",
      "Automation Solutions",
      "Managed IT Services",
    ],
    [],
  )

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0)
      } else {
        setTitleNumber(titleNumber + 1)
      }
    }, 3000)
    return () => clearTimeout(timeoutId)
  }, [titleNumber, titles])

  return (
    <section className="relative pt-20 sm:pt-28 md:pt-36">
      <div className="relative">
        {/* Background gradients */}
        <div className="absolute inset-0 -z-20">
          <div className="absolute h-full w-full inset-0 flex items-center justify-center opacity-30">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 animate-pulse" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center sm:mx-auto lg:mr-auto lg:mt-0">
            {/* Animated badge */}
            <div className="animate-fade-in">
              <Link
                href="#services"
                className="hover:bg-background bg-muted group mx-auto flex w-fit items-center gap-4 rounded-full border p-1 pl-4 shadow-md transition-all duration-300"
              >
                <span className="text-foreground text-sm">Introducing AI-Powered IT Solutions</span>
                <span className="block h-4 w-0.5 border-l bg-border"></span>
                <div className="bg-background group-hover:bg-muted size-6 overflow-hidden rounded-full duration-500">
                  <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                    <span className="flex size-6">
                      <ArrowRight className="m-auto size-3" />
                    </span>
                    <span className="flex size-6">
                      <ArrowRight className="m-auto size-3" />
                    </span>
                  </div>
                </div>
              </Link>

              {/* Responsive headline */}
              <h1 className="mt-8 max-w-4xl mx-auto text-balance text-3xl sm:text-5xl md:text-6xl xl:text-[5.25rem] font-bold">
                Empowering Australian Businesses with
                <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                    &nbsp;
                  </span>
                  {titles.map((title, index) => (
                    <motion.span
                      key={index}
                      className="absolute bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary font-bold"
                      initial={{ opacity: 0, y: 50 }}
                      transition={{
                        type: "spring",
                        stiffness: 100,
                        damping: 20,
                        duration: 0.6,
                      }}
                      animate={
                        titleNumber === index
                          ? {
                              y: 0,
                              opacity: 1,
                            }
                          : {
                              y: titleNumber > index ? -50 : 50,
                              opacity: 0,
                            }
                      }
                    >
                      {title}
                    </motion.span>
                  ))}
                </span>
              </h1>

              {/* Responsive subtitle */}
              <p className="mx-auto mt-6 sm:mt-8 max-w-2xl text-balance text-base sm:text-lg text-muted-foreground">
                From automation and cybersecurity to web development and managed IT services, we help small businesses
                and startups across Australia grow through innovative technology solutions.
              </p>
            </div>

            {/* Responsive buttons */}
            <div className="mt-8 sm:mt-12 flex flex-col items-center justify-center gap-2 md:flex-row animate-fade-in-up">
              <div className="bg-foreground/10 rounded-[14px] border p-0.5">
                <Button asChild size="lg" className="rounded-xl px-5 text-base">
                  <Link href="https://cal.com/rahul-codesa-7fxfrz/30min" target="_blank" rel="noopener noreferrer">
                    <span className="text-nowrap">{"Book a Meeting"}</span>
                  </Link>
                </Button>
              </div>
              <Button asChild size="lg" variant="outline" className="rounded-xl px-5 bg-transparent">
                <Link href="#services" target="_blank" rel="noopener noreferrer">
                  <span className="text-nowrap">Explore Services</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Responsive hero image */}
        <div className="animate-fade-in-up">
          <div className="relative mt-8 sm:mt-12 md:mt-20 px-2 sm:px-0">
            <div className="bg-gradient-to-b to-background absolute inset-0 z-10 from-transparent from-35% sm:from-45% md:from-55%" />
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border p-0 shadow-lg ring-1 ring-border bg-card aspect-[15/8] w-full h-[180px] xs:h-[220px] sm:h-[320px] md:h-[400px] lg:h-[480px]">
              <Image
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=640&fit=crop"
                alt="CodeSA Dashboard"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
                className="object-cover rounded-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}