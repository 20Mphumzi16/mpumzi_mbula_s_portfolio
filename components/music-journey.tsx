"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"
import { Music, Play, Pause } from "lucide-react"
import { useState } from "react"

const timeline = [
  {
    era: "Beginning",
    period: "Early Days",
    description:
      "Started exploring sound design and music production as a creative outlet. The parallels between composing a song and architecting a system became clear early on - both require structure, rhythm, and attention to detail.",
  },
  {
    era: "Evolution",
    period: "Growth Phase",
    description:
      "Dove deeper into digital audio workstations and synthesis. Learned that the best compositions, like the best codebases, emerge from layering simple, well-designed components into something greater than the sum of their parts.",
  },
  {
    era: "Current Work",
    period: "Present",
    description:
      "Currently producing electronic and ambient music that draws on generative techniques and algorithmic thinking. Exploring the intersection where code meets creativity - building tools that generate musical patterns and soundscapes.",
  },
]

function WaveformDivider() {
  return (
    <div className="flex items-center justify-center gap-0.5 py-8">
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ height: 4 }}
          whileInView={{
            height: Math.random() * 24 + 4,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.02 }}
          className="w-1 rounded-full bg-primary/20"
        />
      ))}
    </div>
  )
}

export function MusicJourney() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section id="music" className="relative px-6 py-32">
      {/* Softer glow for music section */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/3 top-1/2 h-80 w-80 rounded-full bg-primary/3 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <SectionHeading
          label="Music"
          title="The rhythm behind the code"
          description="Music and software share the same DNA - patterns, structure, and the art of building something meaningful from simple primitives."
        />

        <WaveformDivider />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-px" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <motion.div
                key={item.era}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col gap-4 md:flex-row md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 top-2 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-primary glow-sm md:left-1/2" />

                {/* Content */}
                <div
                  className={`ml-10 md:ml-0 md:w-1/2 ${
                    i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                  }`}
                >
                  <span className="font-mono text-xs tracking-widest text-primary uppercase">
                    {item.period}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-foreground">
                    {item.era}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>

        <WaveformDivider />

        {/* Audio player placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass mx-auto max-w-md rounded-2xl p-6"
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all hover:glow-sm"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="ml-0.5 h-5 w-5" />
              )}
            </button>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">
                Latest Track
              </p>
              <p className="text-xs text-muted-foreground">
                Ambient / Electronic
              </p>
              {/* Progress bar */}
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-secondary">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={{ width: "0%" }}
                  animate={{ width: isPlaying ? "65%" : "0%" }}
                  transition={{ duration: isPlaying ? 8 : 0.3 }}
                />
              </div>
            </div>
            <Music className="h-4 w-4 text-muted-foreground" />
          </div>
        </motion.div>

        {/* Connection paragraph */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-10 max-w-lg text-center text-sm leading-relaxed text-muted-foreground"
        >
          Both music and engineering demand the same core discipline: understand
          the fundamentals, iterate relentlessly, and never ship something you
          would not listen to twice.
        </motion.p>
      </div>
    </section>
  )
}
