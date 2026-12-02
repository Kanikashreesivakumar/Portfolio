"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Code, Palette, Globe, Layers, X } from "lucide-react"

const services = [
  {
    title: "Web Development",
    description: "Creating responsive, modern websites with cutting-edge technologies",
    icon: Code,
  },
  {
    title: "AI & Machine Learning",
    description: "Building intelligent applications using AI and machine learning algorithms",
    icon: Layers,
  },
  {
    title: "AI inspiring technologist",
    description: "Leveraging AI to enhance user experiences and drive innovation",
    icon: Layers,
  },
  {
    title: "UI/UX Design",
    description: "Designing intuitive and visually appealing user interfaces",
    icon: Palette,
  },
  {
    title: "Full-Stack Solutions",
    description: "End-to-end development from frontend to backend",
    icon: Globe,
  },
]

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0)

  return (
    <section className="flex items-center justify-center px-6 md:px-14 py-20 bg-[#F7F7F7] text-[#111111]">
      <div className="max-w-5xl mx-auto w-full">
        <div className="relative mb-14">
          <span className="block text-6xl sm:text-8xl md:text-9xl font-bold font-heading text-black/[0.04] select-none leading-none tracking-tight">
            SERVICE
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-bold font-heading text-[#111111] -mt-8 sm:-mt-12 relative z-10"
          >
            /SERVICE
          </motion.h2>
        </div>

        <div className="divide-y divide-black/10 border-t border-b border-black/10">
          {services.map((service, index) => {
            const isOpen = activeIndex === index
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                viewport={{ once: true }}
                className="py-2"
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="open"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      onClick={() => setActiveIndex(null)}
                      className="bg-[#1A1A1A] text-white rounded-2xl p-6 sm:p-8 cursor-pointer flex items-start justify-between gap-6 my-2 shadow-lg"
                    >
                      <div className="space-y-2 max-w-xl">
                        <h3 className="text-xl sm:text-2xl font-bold font-heading uppercase tracking-wide">
                          {service.title}
                        </h3>
                        <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="Close service details"
                        className="p-2 rounded-full hover:bg-white/10 transition-colors shrink-0"
                      >
                        <X className="w-5 h-5 text-white/80" />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.button
                      key="closed"
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="w-full py-6 px-2 flex items-center justify-between text-left group hover:px-4 transition-all"
                    >
                      <span className="text-xl sm:text-3xl font-bold font-heading uppercase tracking-wide text-[#111111] group-hover:text-black/70 transition-colors">
                        {service.title}
                      </span>
                      <ArrowUpRight className="w-6 h-6 text-[#111111] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
