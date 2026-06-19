"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"
import { Mail, Github, Linkedin, Download } from "lucide-react"

const links = [
  {
    label: "Email",
    href: "mailto:mphumzimbula@gmail.com",
    icon: Mail,
    value: "mphumzimbula@gmail.com",
  },
  {
    label: "GitHub",
    href: "https://github.com/20Mphumzi16",
    icon: Github,
    value: "github.com/20Mphumzi16",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/mpumzi-mbula-888516210",
    icon: Linkedin,
    value: "linkedin.com/in/mpumzi-mbula-888516210",
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          label="Contact"
          title="Let's build something together"
          description="Open to collaboration on backend systems, AI projects, and automation infrastructure."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          {/* Links */}
          <div className="flex flex-col gap-4 w-full max-w-sm">
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass group flex items-center gap-4 rounded-xl px-5 py-4 transition-all hover:glow-sm"
              >
                <link.icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {link.label}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {link.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Resume button */}
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-4 flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-all hover:glow-sm"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
