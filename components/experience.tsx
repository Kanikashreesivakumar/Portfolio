"use client"

import { motion } from "framer-motion"
import { Calendar, Building } from "lucide-react"
import { useRef } from "react"

const experiences = [
  {
    title:"Website Developer",
    company: "Ts-Techy Private Limited",
    duration: "Aug 2025 to Current",
    responsibilities: [
  "Developed and maintained enterprise-level websites with responsive UI and structured layouts.",
  "Built eCommerce features for multiple product categories including farm products, property listings, and mart items.",
  "Integrated secure authentication and user role management for admin and customer access.",
  "Implemented payment gateway integration and ensured smooth checkout and transaction flow."
]

  },
  {
    title:"AIoT(AI+IoT) innovation intern",
    company: "Renault Nissan automotive india pvt ltd",
    duration: "june 2025 to july 2025",
    responsibilities: [
          "Developed and implemented AIoT-based solutions to enhance automation and quality assurance in automotive manufacturing.",
    "Integrated ArUco marker-based computer vision systems to automate component alignment and precision tracking within production lines.",
    "Designed and deployed 'KitKart' – a smart logistics and kit management system to optimize real-time inventory flow and part handling.",
    "Contributed to 'CanCap' – an AI-powered defect detection and cap misalignment recognition system using edge computing and image processing.",
    ]
  },
  {
    title: " Python developer intern",
    company: "NLC India Limited",
    duration: "January 2024 ",
    responsibilities: [
      "Developed and maintained Python applications for data analysis and automation",
      "Collaborated with cross-functional teams to gather requirements and deliver solutions",
      "Implemented RESTful APIs and integrated with third-party services",
    ],
  },
  {
    title: "Cloud computing intern",
    company: "Tech Forge Solutions",
    duration: "july-2024",
    responsibilities: [
      "Assisted in deploying and managing cloud infrastructure on AWS",
      "Worked on serverless architecture using AWS Lambda and API Gateway",
      "Participated in cloud security assessments and best practices implementation",
    ],
  },
  {
    title: "Full Stack Developer intern",
    company: "Auttonotech Solutions",
    duration: "March 2025 - May 2025",
    responsibilities: [
      "Built and maintained client websites and web applications",
      "Implemented responsive designs and cross-browser compatibility",
      "Collaborated with designers and backend developers to deliver high-quality products",
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="flex items-center justify-center px-6 md:px-14 py-20 bg-[#1A1A1A] text-white">
      <div className="max-w-6xl mx-auto w-full">
        <div className="relative mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="relative">
            <span className="block text-6xl sm:text-8xl md:text-9xl font-bold font-heading text-white/[0.04] select-none leading-none tracking-tight">
              EXPERIENCE
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl font-bold font-heading text-white -mt-8 sm:-mt-12 relative z-10"
            >
              /EXPERIENCE
            </motion.h2>
          </div>
          <span className="text-sm text-white/50 font-medium">Work &amp; Internships</span>
        </div>

        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {experiences.map((exp, index) => (
            <ExperienceItem key={index} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

interface Experience {
  title: string
  company: string
  duration: string
  responsibilities: string[]
}

function ExperienceItem({ experience, index }: { experience: Experience; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className="group py-8 px-4 -mx-4 rounded-xl hover:bg-white/[0.04] transition-colors"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:translate-x-1 transition-transform">
            {experience.company}
          </h3>
          <p className="text-sm sm:text-base text-white/60 mt-0.5">{experience.title}</p>
        </div>
        <div className="text-sm text-white/50 font-medium md:text-right">
          {experience.duration}
        </div>
      </div>

      <ul className="space-y-1.5 pl-0 md:pl-2">
        {experience.responsibilities.map((resp, i) => (
          <li key={i} className="text-sm text-white/50 group-hover:text-white/75 transition-colors flex items-start gap-2.5">
            <span className="text-white/40 mt-1">•</span>
            <span>{resp}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
