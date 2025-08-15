import { Hero } from "./home/components/hero"
import { Services } from "./home/components/services"
import { About } from "./home/components/about"
import { Team } from "./home/components/team"
import { LatestPosts } from "./home/components/latest-posts"
import { Navbar } from "./home/components/navbar"
import { Footer } from "./home/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      
      <main>
        <Hero />
        <Services />
        <About />
        {/* <Team /> */}
        <LatestPosts /> {/* Added LatestPosts component here */}
      </main>
     
    </div>
  )
}
