"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SectionHeading } from "./section-heading"
import { ExternalLink, Github, X, ChevronRight } from "lucide-react"

interface Project {
  title: string
  description: string
  tags: string[]
  features: string[]
  architecture: string
  github: string
  demo: string
  flagship?: boolean
}

const projects: Project[] = [
  {
    title: "AI Knowledge System",
    description:
      "Full-stack intelligent knowledge management system with a React frontend, Spring Boot API layer, and a Python-powered RAG microservice for contextual document retrieval and AI-assisted answers.",
    tags: [
      "React",
      "Spring Boot",
      "Python",
      "Supabase",
      "RAG",
      "JWT",
      "JUnit",
    ],
    features: [
      "Document ingestion with automatic chunking and vector embedding",
      "Hybrid search combining keyword and semantic retrieval",
      "JWT-based authentication with role-based access",
      "Real-time streaming responses from LLM",
      "Comprehensive JUnit and integration test coverage",
      "Supabase for Postgres storage and pgvector extension",
    ],
    architecture:
      "React Frontend -> Spring Boot REST API -> Python RAG Microservice -> Supabase (Postgres + pgvector) -> LLM Provider",
    github: "#",
    demo: "#",
    flagship: true,
  },
  {
    title: "API Gateway & Auth Service",
    description:
      "Centralized API gateway with JWT authentication, rate limiting, and request routing. Built with Spring Boot and backed by MySQL for service management.",
    tags: ["Java", "Spring Boot", "MySQL", "JWT", "Docker"],
    features: [
      "Token-based authentication with refresh rotation",
      "Rate limiting per service and per user",
      "Request routing with load balancing",
      "Health monitoring and circuit breaking",
      "Dockerized deployment pipeline",
    ],
    architecture:
      "Client -> API Gateway (Spring Boot) -> Auth Service -> MySQL -> Downstream Microservices",
    github: "#",
    demo: "#",
  },
  {
    title: "Workflow Automation Engine",
    description:
      "Custom automation engine orchestrating business workflows via n8n, integrating AI triggers, webhook listeners, and scheduled reporting pipelines.",
    tags: ["n8n", "Python", "REST API", "Webhooks", "AI"],
    features: [
      "Visual workflow builder with n8n integration",
      "AI-triggered workflow execution based on data patterns",
      "Webhook listeners for external service events",
      "Scheduled report generation with email delivery",
      "Custom Python scripts for data transformation",
    ],
    architecture:
      "Webhook/Schedule Trigger -> n8n Orchestrator -> Python Scripts -> REST APIs -> Data Stores",
    github: "#",
    demo: "#",
  },
]

function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-strong relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-8"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6">
          {project.flagship && (
            <span className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
              Flagship Project
            </span>
          )}
          <h3 className="text-2xl font-bold text-foreground">
            {project.title}
          </h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>

        {/* Architecture diagram placeholder */}
        <div className="mb-6 rounded-xl bg-secondary/50 p-6">
          <p className="mb-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Architecture
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {project.architecture.split(" -> ").map((step, i, arr) => (
              <span key={i} className="flex items-center gap-2">
                <span className="rounded-lg bg-primary/10 px-3 py-1.5 font-mono text-xs text-primary">
                  {step}
                </span>
                {i < arr.length - 1 && (
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mb-6">
          <p className="mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Key Features
          </p>
          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm text-secondary-foreground"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Tags */}
        <div className="mb-8 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <a
            href={project.github}
            className="flex items-center gap-2 rounded-lg bg-secondary px-5 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={project.demo}
            className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ExternalLink className="h-4 w-4" />
            Live Demo
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section id="projects" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Projects"
          title="Systems I have built"
          description="Production-grade backend systems, AI integrations, and automation infrastructure."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`glass group flex cursor-pointer flex-col rounded-2xl p-6 transition-all hover:glow-sm ${
                project.flagship ? "glow-sm md:col-span-2 lg:col-span-1" : ""
              }`}
              onClick={() => setSelectedProject(project)}
            >
              {project.flagship && (
                <span className="mb-3 w-fit rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                  Flagship
                </span>
              )}
              <h3 className="mb-2 text-xl font-bold text-foreground">
                {project.title}
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="mb-4 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button className="flex items-center gap-1 text-sm font-medium text-primary transition-all group-hover:gap-2">
                View Details
                <ChevronRight className="h-4 w-4" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
