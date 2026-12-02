"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "POULTRA 7 - B2B/B2C Poultry Commerce Platform",
    description:
      "Developed a full-stack poultry marketplace with multi-role commerce, NECC market-rate automation, order/delivery tracking, referral rewards, analytics, and mobile support.",
    image: "/poultra.png?height=400&width=600",
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "REST APIs"],
    live: "https://poultra7.com/",
  },
  {
    title: "BDEL - Enterprise Multi-Tenant Supply Chain & Field Operations SaaS",
    description:
      "Built a full-stack SaaS platform using React, TypeScript, Node.js, MongoDB, and Redis for order management, administrative workflows, offline PWA operations, and real-time delivery geo-tracking with MapLibre.",
    image: "/bdel.png?height=400&width=600",
    tech: ["React", "TypeScript", "Node.js", "MongoDB", "Redis", "MapLibre"],
    live: "https://bdel.tstechy.com/",
  },
  {
    title: "FLOW (CLIQ) - Enterprise Collaboration & Work OS",
    description:
      "Developed a multi-tenant collaboration platform using Next.js, TypeScript, MongoDB, and Prisma with real-time messaging, WebRTC meetings, Kanban workflows, knowledge management, automation, RBAC, and whiteboarding.",
    image: "/flow.png?height=400&width=600",
    tech: ["Next.js", "TypeScript", "MongoDB", "Prisma", "WebRTC", "WebSockets"],
  },
  {
    title: "ASKSCHEMA - Intelligent Benefit Recommendation System",
    description:
      "Built AskScheme, an AI-powered advisory platform using ChromaDB vector storage, LangChain, and RAG to deliver personalized government scheme recommendations.",
    image: "/askschema.jpeg?height=400&width=600",
    tech: ["ChromaDB", "LangChain", "RAG", "Vector Search", "AI"],
    github: "https://nxt-wave-buildathon.vercel.app/login",
    live: "https://nxt-wave-buildathon.vercel.app/login",
  },
  {
    title: "KITKART -TROLLEY MAINTENANCE SYSTEM",
    description: "AIOT integrated trolley maintenance system in car manufacturing plants",
    image: "/rna.png?height=400&width=600",
    tech: ["HTML,CSS,JS", "IOT","AI"],
    github: "https://github.com/Kanikashreesivakumar/design",
   
  },
  {
    title: "MINDSCRIBE -AI driven Thoughts to Text System",
    description: "A futuristic EEG prototype converting human Thoughts into Text",
    image: "/mind.png?height=400&width=600",
    tech: ["Next.js", "TailwindCSS", "NLP","Deepseek API","Supabase","vercel"],
    github: "https://github.com/Kanikashreesivakumar/mindscribe",
    live: "https://mindscribe-orpin.vercel.app/",
  },
  {
    title: "RECAUVA - physiotherapy platform",
    description: "Developed a webiste for localized physio appointment system with live seesion bookings and patient-therapist interaction",
    image: "/recauva.png?height=400&width=600",
    tech: ["Typescript", "mongodb", "Tailwind CSS","React","Vercel"],
    github: "https://github.com/Kanikashreesivakumar/Recauva",
    live: "https://www.recauva.com/",
  },
  
  {
    title: "HOPIN - AI Driven Real time campus event ride sharing",
    description: "AI-based ride matching system with seat booking, cost splitting and real time location tracking for campus events",
    image: "/hop.png?height=400&width=600",
    tech: ["Next.js", "TailwindCSS", "Mongodb","Google map API","Vercel","three.js"],
    github: "https://github.com/Kanikashreesivakumar/HOPIN",
    live: "https://stalwart-smakager-005aaf.netlify.app/",
    
  },
]

export default function Projects() {
  return (
    <section id="projects" className="flex items-center justify-center px-6 md:px-14 py-20 bg-[#F7F7F7] text-[#111111]">
      <div className="max-w-6xl mx-auto w-full">
        <div className="relative mb-14">
          <span className="block text-6xl sm:text-8xl md:text-9xl font-bold font-heading text-black/[0.04] select-none leading-none tracking-tight">
            PORTFOLIO
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-bold font-heading text-[#111111] -mt-8 sm:-mt-12 relative z-10"
          >
            /SELECTED WORK
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

interface Project {
  title: string;
  description: string;
  image?: string;
  tech: string[];
  github?: string;
  live?: string;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement | null>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!cardRef.current) return

    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 30
    const rotateY = (centerX - x) / 30

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const resetRotation = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        className="h-full rounded-2xl bg-white border border-black/10 overflow-hidden transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.09)] flex flex-col"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetRotation}
      >
        <div className="relative h-56 overflow-hidden bg-[#EFEFEF]">
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
          <div>
            <h3 className="text-xl font-bold mb-2 text-[#111111]">
              {project.title}
            </h3>

            <p className="text-sm text-[#555555] mb-5 leading-relaxed">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs rounded-full bg-[#F2F2F2] border border-black/5 text-[#333333] font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.github && (
              <Button
                variant="outline"
                size="sm"
                className="rounded-full border-black/15 text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                asChild
              >
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <span className="flex items-center">
                    GitHub
                    <Github className="ml-2 h-4 w-4" />
                  </span>
                </a>
              </Button>
            )}

            {project.live && (
              <Button
                size="sm"
                className="rounded-full bg-[#111111] text-white hover:bg-[#2a2a2a] transition-colors"
                asChild
              >
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  <span className="flex items-center">
                    Live Demo
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </span>
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
