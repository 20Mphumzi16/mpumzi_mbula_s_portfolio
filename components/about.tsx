"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"
import {
  Code2,
  Database,
  Bot,
  GitBranch,
  Layers,
  Server,
  FlaskConical,
  Cpu,
  Globe,
} from "lucide-react"

const techStack = [
  { name: "Java", icon: Code2 },
  { name: "Spring Boot", icon: Layers },
  { name: "Python", icon: Cpu },
  { name: "React", icon: Globe },
  { name: "Vue", icon: Globe },
  { name: "MySQL", icon: Database },
  { name: "Supabase", icon: Server },
  { name: "Git", icon: GitBranch },
  { name: "JUnit", icon: FlaskConical },
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" } as const,
}

export function About() {
  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="About"
          title="Engineering at the intersection of backend and AI"
        />

        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* Bio */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-foreground">
              I am a backend-focused full-stack engineer with a deep passion for
              building robust, scalable systems. My core stack revolves around{" "}
              <span className="font-semibold text-primary">Java</span>,{" "}
              <span className="font-semibold text-primary">Spring Boot</span>,
              and{" "}
              <span className="font-semibold text-primary">Python</span> -
              the backbone of my API and AI work.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              I design and implement RESTful APIs, manage complex database
              architectures, and integrate AI capabilities into production
              systems. From building RAG pipelines and chatbot interfaces to
              orchestrating n8n automation workflows, I focus on creating
              intelligent systems that solve real problems.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Every system I build follows the same philosophy: clean
              architecture, thorough testing, and a relentless focus on
              automation. If something can be automated, it should be.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <Bot className="h-5 w-5 text-primary" />
              <span className="font-mono text-sm text-muted-foreground">
                Automate everything. Test everything. Ship fast.
              </span>
            </div>
          </motion.div>

          {/* Tech stack grid */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <p className="mb-6 font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Tech Stack
            </p>
            <div className="grid grid-cols-3 gap-3">
              {techStack.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="glass group flex flex-col items-center gap-3 rounded-xl px-4 py-5 transition-all hover:glow-sm"
                >
                  <tech.icon className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-primary" />
                  <span className="text-sm font-medium text-foreground">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
