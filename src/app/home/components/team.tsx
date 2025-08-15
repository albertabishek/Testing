"use client"
import { AnimatedTooltip } from "../../../components/ui/animated-tooltip"
import { Users, Sparkles } from "lucide-react"
import rahulImage from "@/public/rahul.png"

const teamMembers = [
  {
    id: 1,
    name: "Rahul Rataria",
    designation: "CEO & Founder",
    image: rahulImage,
  },
  {
    id: 2,
    name: "David Chen",
    designation: "CTO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  },
  {
    id: 3,
    name: "Emma Wilson",
    designation: "Lead Developer",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
  },
  {
    id: 4,
    name: "Marcus Johnson",
    designation: "Security Specialist",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  },
  {
    id: 5,
    name: "Lisa Rodriguez",
    designation: "UX Designer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
  },
  {
    id: 6,
    name: "James Thompson",
    designation: "DevOps Engineer",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=face",
  },
]

export const Team = () => {
  return (
    <section className="py-16 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-muted/50 border border-border backdrop-blur-sm mb-6">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">✨ Meet Our Team</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            The{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Experts</span>{" "}
            Behind CodeSA
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            Our passionate team of technology professionals is dedicated to delivering exceptional IT solutions that
            drive your business forward. Get to know the people who make it all possible.
          </p>
        </div>

        <div className="flex flex-col items-center gap-12">
          <div className="w-full max-w-4xl">
            <AnimatedTooltip items={teamMembers} className="flex-wrap justify-center gap-4" />
          </div>

          <div className="text-center">
            <p className="text-muted-foreground mb-4">Hover over each team member to learn more about their role</p>
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4" />
              <span>Interactive team showcase</span>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 rounded-2xl bg-muted/30 border border-border backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl transition-transform duration-300">
            <div className="text-3xl font-bold text-primary mb-2">15+</div>
            <div className="text-muted-foreground">Years Combined Experience</div>
          </div>
          <div className="p-6 rounded-2xl bg-muted/30 border border-border backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl transition-transform duration-300">
            <div className="text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">Certifications</div>
          </div>
          <div className="p-6 rounded-2xl bg-muted/30 border border-border backdrop-blur-sm hover:-translate-y-1 hover:shadow-xl transition-transform duration-300">
            <div className="text-3xl font-bold text-primary mb-2">24/7</div>
            <div className="text-muted-foreground">Support Coverage</div>
          </div>
        </div>
      </div>
    </section>
  )
}
