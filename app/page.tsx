import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Projects } from "@/components/projects"
import { AiAutomation } from "@/components/ai-automation"
import { MusicJourney } from "@/components/music-journey"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { AIAssistant } from "@/components/ai-assistant"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <AiAutomation />
      <MusicJourney />
      <Contact />
      <Footer />
      <AIAssistant />
    </main>
  )
}
