"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowDown, MessageSquare } from "lucide-react"
import Image from "next/image"

const roles = [
  "RESTful APIs",
  "AI Systems",
  "Automation Workflows",
  "RAG Architectures",
]

export function Hero() {
  const [currentRole, setCurrentRole] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const role = roles[currentRole]
    let timeout: NodeJS.Timeout

    if (!isDeleting && displayText === role) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false)
      setCurrentRole((prev) => (prev + 1) % roles.length)
    } else if (isDeleting) {
      timeout = setTimeout(
        () => setDisplayText((prev) => prev.slice(0, -1)),
        30
      )
    } else {
      timeout = setTimeout(
        () => setDisplayText(role.slice(0, displayText.length + 1)),
        60
      )
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentRole])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/3 blur-3xl" />
      </div>

      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.72 0.15 200 / 0.5) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.15 200 / 0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <p className="mb-6 font-mono text-sm tracking-widest text-primary uppercase">
                FullStack Software Engineer
              </p>
            </motion.div>

        <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="mb-6 text-4xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-5xl lg:text-6xl"
            >
          Building{" "}
              <span className="text-glow text-primary">intelligent</span>{" "}
              systems.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="mb-10 flex h-8 items-center justify-center gap-2 lg:justify-start"
            >
              <span className="font-mono text-lg text-muted-foreground md:text-xl">
                {">"}{" "}
              </span>
              <span className="font-mono text-lg text-primary md:text-xl">
                {displayText}
              </span>
              <span className="inline-block h-5 w-0.5 animate-pulse bg-primary" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <a
                href="#projects"
                className="group flex items-center gap-2 rounded-lg bg-primary px-8 py-3 font-medium text-primary-foreground transition-all hover:glow-sm"
              >
                View Projects
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href="#ai-automation"
                className="glass group flex items-center gap-2 rounded-lg px-8 py-3 font-medium text-foreground transition-all hover:glow-sm"
              >
                <MessageSquare className="h-4 w-4" />
                Talk to My AI
              </a>
            </motion.div>
          </div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative flex-shrink-0"
          >
            <div className="relative">
              {/* Glow effect behind image */}
              <div className="absolute -inset-4 rounded-full bg-primary/20 blur-2xl" />
              
              {/* Image container with border */}
              <div className="glass relative h-64 w-64 overflow-hidden rounded-full border-2 border-primary/30 md:h-80 md:w-80">
                <Image
                  src="/images/profile.jpg"
                  alt="Profile photo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              {/* Decorative ring */}
              <div className="absolute -inset-2 rounded-full border border-primary/20" />
              <div className="absolute -inset-4 rounded-full border border-primary/10" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-5 w-5 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  )
}
