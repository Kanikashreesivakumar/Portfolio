"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Award, X } from "lucide-react"

const certifications = [
  
  {
    title: "Generative AI: introduction and applications",
    issuer: "IBM via Coursera",
    date: "April 2025",
    image: "/ai.jpg?height=400&width=600",
  },
  {
    title: "Prepare data for exploration",
    issuer: "Google via Coursera",
    date: "February 2025",
    image: "/prepare.png?height=400&width=600",
  },
  {
    title: "Developing AI applications with python and flask",
    issuer: "IBM via Coursera",
    date: "November 2024",
    image: "/flask.png?height=400&width=600",
  },
  {
    title: "Google cloud foundamentals:Core infrastructure",
    issuer: "Google via Coursera",
    date: "November 2024",
    image: "/cloud.png?height=400&width=600",
  },
  {
    title: "Ask questions to make Data-Driven decisions",
    issuer: "Google via Coursera",
    date: "january 2025",
    image: "/ask.png?height=400&width=600",
  },
  {
    title: "Foundations: Data, Data, Everywhere",
    issuer: "Google via Coursera",
    date: "april 2025",
    image: "/data.png?height=400&width=600",
  },
  {
    title: "JAVA Programing",
    issuer: "Great Learning Academy",
    date: "OCtober 2024",
    image: "/java.jpg?height=400&width=600",
  },
  {
    title: "Getting started with Microsoft excel",
    issuer: "Coursera project network",
    date: "april 2025",
    image: "/excel.png?height=400&width=600",
  },
]

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null)

  return (
    <section className="flex items-center justify-center px-6 md:px-14 py-20 bg-[#1A1A1A] text-white">
      <div className="max-w-6xl mx-auto w-full">
        <div className="relative mb-14">
          <span className="block text-6xl sm:text-8xl md:text-9xl font-bold font-heading text-white/[0.04] select-none leading-none tracking-tight">
            CERTIFICATES
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-bold font-heading text-white -mt-8 sm:-mt-12 relative z-10"
          >
            /Certifications
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {certifications.map((cert, index) => (
            <CertificationCard key={index} certification={cert} index={index} onClick={() => setSelectedCert(cert)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && <CertificationModal certification={selectedCert} onClose={() => setSelectedCert(null)} />}
      </AnimatePresence>
    </section>
  )
}

type Certification = {
  title: string
  issuer: string
  date: string
  image: string
}

function CertificationCard({
  certification,
  index,
  onClick,
}: {
  certification: Certification
  index: number
  onClick: () => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!cardRef.current) return

    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const resetRotation = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="relative cursor-pointer perspective group h-full"
      onClick={onClick}
    >
      <div className="absolute -inset-0.5 bg-gradient-to-br from-white/25 to-white/5 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div
        ref={cardRef}
        className="relative bg-white border border-black/10 rounded-2xl p-6 flex flex-col items-center justify-between shadow-lg transition-all duration-300 h-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetRotation}
      >
        <div className="w-14 h-14 rounded-full bg-[#F2F2F2] border border-black/10 group-hover:bg-[#111111] flex items-center justify-center mb-5 transition-colors duration-300">
          <Award className="h-7 w-7 text-[#111111] group-hover:text-white group-hover:scale-110 transition-all duration-300" />
        </div>

        <h3 className="text-lg font-bold mb-2 text-center text-[#111111]">
          {certification.title}
        </h3>

        <p className="text-sm text-[#555555] text-center mb-1">{certification.issuer}</p>
        <p className="text-xs font-medium text-[#777777]">{certification.date}</p>

        <div className="mt-4 text-sm text-gray-400">Click to view</div>

        {/* Glowing corners */}
        <div className="absolute top-0 left-0 w-3 h-3 bg-white rounded-tl-xl blur-sm"></div>
        <div className="absolute top-0 right-0 w-3 h-3 bg-white rounded-tr-xl blur-sm"></div>
        <div className="absolute bottom-0 left-0 w-3 h-3 bg-white rounded-bl-xl blur-sm"></div>
        <div className="absolute bottom-0 right-0 w-3 h-3 bg-white rounded-br-xl blur-sm"></div>
      </div>
    </motion.div>
  )
}

function CertificationModal({ certification, onClose }: { certification: Certification; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25 }}
        className="relative max-w-3xl w-full bg-black rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -inset-0.5 bg-white rounded-xl blur-sm opacity-20"></div>
        <div className="relative p-1">
          <div className="bg-black rounded-xl overflow-hidden">
            <div className="relative aspect-video w-full">
              <img
                src={certification.image || "/placeholder.svg"}
                alt={certification.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-white">
                {certification.title}
              </h3>
              <p className="text-gray-300 mb-1">{certification.issuer}</p>
              <p className="text-white">{certification.date}</p>

              <div className="mt-4 p-4 bg-black/50 rounded-lg border border-white/20">
                <h4 className="text-lg font-semibold mb-2 text-gray-300">Certificate Details</h4>
                <p className="text-gray-400 mb-2">
                  This certificate validates expertise in {certification.title.toLowerCase()} and related technologies.
                </p>
                <p className="text-gray-400">Credential ID: CERT-{Math.floor(Math.random() * 10000)}</p>
              </div>
            </div>
          </div>

          <button
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/20 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>

          {/* Glowing corners */}
          <div className="absolute top-0 left-0 w-4 h-4 bg-white rounded-tl-xl blur-sm"></div>
          <div className="absolute top-0 right-0 w-4 h-4 bg-white rounded-tr-xl blur-sm"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 bg-white rounded-bl-xl blur-sm"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-white rounded-br-xl blur-sm"></div>
        </div>
      </motion.div>
    </motion.div>
  )
}
