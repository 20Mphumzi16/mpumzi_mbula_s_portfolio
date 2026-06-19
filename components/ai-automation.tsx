"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "./section-heading"
import {
  Bot,
  Database,
  Cpu,
  MessageSquare,
  ArrowRight,
  Webhook,
  BarChart3,
  Zap,
  Link2,
} from "lucide-react"

const ragSteps = [
  { label: "User Query", icon: MessageSquare },
  { label: "Spring Boot API", icon: Cpu },
  { label: "Vector DB", icon: Database },
  { label: "LLM Provider", icon: Bot },
  { label: "AI Response", icon: MessageSquare },
]

const automationFeatures = [
  {
    icon: BarChart3,
    title: "Automated Reporting",
    description:
      "Scheduled data aggregation pipelines that generate and distribute reports without human intervention.",
  },
  {
    icon: Link2,
    title: "API Orchestration",
    description:
      "Coordinate multi-step API calls across microservices with retry logic and error handling.",
  },
  {
    icon: Zap,
    title: "AI-Triggered Workflows",
    description:
      "ML model outputs trigger downstream workflows for automated decision-making and data routing.",
  },
  {
    icon: Webhook,
    title: "Webhook Integrations",
    description:
      "Real-time event processing from external services with custom payload transformation.",
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" } as const,
}

export function AiAutomation() {
  return (
    <section id="ai-automation" className="relative px-6 py-32">
      {/* Subtle background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-primary/3 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          label="AI & Automation"
          title="Intelligent pipelines and workflow engines"
          description="From RAG-powered chatbots to n8n automation workflows, I build systems that think and act autonomously."
        />

        {/* RAG Section */}
        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-20"
        >
          <div className="glass rounded-2xl p-8 md:p-10">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Bot className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  RAG & Chatbot Architecture
                </h3>
                <p className="text-sm text-muted-foreground">
                  Retrieval-Augmented Generation for contextual AI responses
                </p>
              </div>
            </div>

            <p className="mb-8 max-w-3xl leading-relaxed text-muted-foreground">
              My RAG implementation uses a Python microservice to chunk, embed,
              and index documents into Supabase with pgvector. At query time,
              the system performs hybrid search combining semantic similarity
              with keyword matching, then feeds the most relevant context to the
              LLM for grounded, accurate responses.
            </p>

            {/* Architecture flow */}
            <div className="mb-8 flex flex-wrap items-center justify-center gap-2 md:gap-3">
              {ragSteps.map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-center gap-2 md:gap-3"
                >
                  <div className="flex flex-col items-center gap-2 rounded-xl bg-secondary/60 px-4 py-3 md:px-6 md:py-4">
                    <step.icon className="h-5 w-5 text-primary" />
                    <span className="text-center font-mono text-xs text-secondary-foreground">
                      {step.label}
                    </span>
                  </div>
                  {i < ragSteps.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 text-primary/50 sm:block" />
                  )}
                </motion.div>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:glow-sm"
            >
              <Bot className="h-4 w-4" />
              Launch AI Demo
            </a>
          </div>
        </motion.div>

        {/* n8n Automation Section */}
        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">
                n8n Workflow Automation
              </h3>
              <p className="text-sm text-muted-foreground">
                Visual workflow orchestration with intelligent triggers
              </p>
            </div>
          </div>

          {/* Workflow mockup + features */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Workflow visualization */}
            <div className="glass flex flex-col items-center justify-center rounded-2xl p-8">
              <p className="mb-6 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                Workflow Pipeline
              </p>
              <div className="flex flex-col gap-3 w-full max-w-xs">
                {[
                  { label: "Webhook Trigger", color: "bg-primary/20 text-primary" },
                  { label: "Data Transform", color: "bg-chart-2/20 text-chart-2" },
                  { label: "AI Processing", color: "bg-primary/20 text-primary" },
                  { label: "API Call", color: "bg-chart-2/20 text-chart-2" },
                  { label: "Notify & Store", color: "bg-primary/20 text-primary" },
                ].map((step, i) => (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs ${step.color}`}>
                      {i + 1}
                    </div>
                    <div className="flex-1 rounded-lg bg-secondary/40 px-4 py-2.5">
                      <span className="font-mono text-sm text-secondary-foreground">
                        {step.label}
                      </span>
                    </div>
                    {i < 4 && (
                      <div className="absolute left-4 mt-16 h-3 w-px bg-primary/30" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Features list */}
            <div className="grid gap-4 sm:grid-cols-2">
              {automationFeatures.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="glass group rounded-xl p-5 transition-all hover:glow-sm"
                >
                  <feature.icon className="mb-3 h-5 w-5 text-primary" />
                  <h4 className="mb-1.5 text-sm font-semibold text-foreground">
                    {feature.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
