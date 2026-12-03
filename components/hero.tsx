"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, Github } from "lucide-react"

export default function Hero() {
  const [text, setText] = useState("")
  const [showCursor, setShowCursor] = useState(true)

  const fullText = `I craft smart solutions where design meets data, low-code meets logic, and AI sparks innovation.\nDEVELOPER || DATA ANALYST || AI TECHNOLOGIST || UI&UX DESIGNER`

  useEffect(() => {
    let currentIndex = 0
    const interval = setInterval(() => {
      setText(fullText.substring(0, currentIndex + 1))
      currentIndex++
      if (currentIndex >= fullText.length) {
        clearInterval(interval)
      }
    }, 35)

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500)

    return () => {
      clearInterval(interval)
      clearInterval(cursorInterval)
    }
  }, [])

  return (
    <section className="relative flex flex-col justify-start px-6 md:px-14 pt-8 pb-0 bg-[#F7F7F7] text-[#111111] overflow-hidden">
      {/* Top Navigation Bar */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-7xl mx-auto flex items-center justify-between gap-4"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 shadow-sm text-xs font-medium text-[#111111]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Available for New Project</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-[#555555] font-medium">
          <a href="#projects" className="hover:text-[#111111] transition-colors">
            Work
          </a>
          <a href="#experience" className="hover:text-[#111111] transition-colors">
            Experience
          </a>
          <a href="#skills" className="hover:text-[#111111] transition-colors">
            Skills
          </a>
          <a href="#contact" className="hover:text-[#111111] transition-colors">
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#111111] text-white text-xs sm:text-sm font-medium hover:bg-[#2a2a2a] transition-all group"
        >
          <span>Let&apos;s Talk</span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </motion.header>

      {/* Center Display Hero */}
      <div className="w-full max-w-7xl mx-auto mt-auto md:mt-6 lg:mt-auto pt-8 md:pt-2 lg:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-xs uppercase tracking-[0.25em] text-[#666666] mb-4 font-medium"
        >
          Welcome guys!
        </motion.div>

        <div className="overflow-hidden mb-3">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight font-heading leading-[0.95] uppercase flex flex-wrap">
            <span className="text-outline inline-flex sm:mr-5">
              {"KANIKASHREE".split("").map((char, i) => (
                <motion.span
                  key={`first-${i}`}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.03, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6, transition: { duration: 0.15 } }}
                  className="inline-block cursor-default hover:text-[#111111] transition-colors"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="text-[#111111] inline-flex">
              {"SIVAKUMAR".split("").map((char, i) => (
                <motion.span
                  key={`last-${i}`}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.45 + i * 0.03, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6, transition: { duration: 0.15 } }}
                  className="inline-block cursor-default"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pt-3 border-t border-black/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="md:col-span-6 space-y-5 pb-2 md:pb-24 self-start pt-2"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-[#111111]">
              Here Kani
            </h3>

            <div className="min-h-[4.5rem]">
              <p className="text-sm sm:text-base text-[#444444] whitespace-pre-line leading-relaxed max-w-2xl">
                {text}
                <span
                  className={`inline-block w-1.5 h-4 ml-1 bg-[#111111] align-middle ${showCursor ? "opacity-100" : "opacity-0"
                    }`}
                />
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://github.com/Kanikashreesivakumar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] text-white text-sm font-medium hover:bg-[#2a2a2a] transition-all group"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-black/15 text-[#111111] text-sm font-medium hover:border-black/40 transition-all group"
              >
                <span>Selected Work</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4 flex justify-center items-end self-end"
          >
            <img
              src="/photo.png"
              alt="Kanikashree Sivakumar"
              className="w-full max-w-[320px] sm:max-w-[440px] md:w-[500px] lg:w-[560px] h-auto object-contain select-none pointer-events-none block md:scale-125 origin-bottom"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="md:col-span-2 flex md:flex-col items-start md:items-end gap-3 text-sm text-[#555555] pt-10 pb-20 self-start"
          >
            <a
              href="https://github.com/Kanikashreesivakumar"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 md:px-2.5 md:py-1.5 md:text-xs md:whitespace-nowrap lg:px-4 lg:py-2 lg:text-sm rounded-lg bg-white border border-black/10 hover:border-black/30 text-[#111111] transition-all"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/kanikashree-sivakumar"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 md:px-2.5 md:py-1.5 md:text-xs md:whitespace-nowrap lg:px-4 lg:py-2 lg:text-sm rounded-lg bg-white border border-black/10 hover:border-black/30 text-[#111111] transition-all"
            >
              LinkedIn ↗
            </a>
          </motion.div>
        </div>
      </div>

      <div className="h-4" />
    </section>
  )
}
