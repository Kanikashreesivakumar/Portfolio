"use client"

import { motion } from "framer-motion"

export default function About() {
  return (
    <section className="flex items-center justify-center px-6 md:px-14 pt-0 pb-14 relative bg-[#F7F7F7] text-[#111111]">
      <div className="max-w-5xl mx-auto w-full">
        {/* Editorial Section Header with Ghost Watermark */}
        <div className="relative mb-8">
          <span className="block text-6xl sm:text-8xl md:text-9xl font-bold font-heading text-black/[0.04] select-none leading-none tracking-tight">
            ABOUT
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-bold font-heading text-[#111111] -mt-8 sm:-mt-12 relative z-10"
          >
            /The Person Behind the Pixels
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          whileHover={{ y: -4 }}
          className="bg-white p-8 sm:p-12 rounded-2xl border border-black/10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
        >
          <div className="space-y-6">
            <p className="text-base sm:text-lg text-[#333333] leading-relaxed">
              I&apos;m a creative Aspiring AI Developer, passionate about transforming bold ideas into intelligent,
              elegant digital experiences. As an Artificial Intelligence and Data Science (AIDS) student, I specialize
              in blending low-code development, human-centered UI/UX design, and data-driven storytelling with the
              evolving power of AI. From crafting seamless interfaces to decoding complex data patterns and building
              adaptive, smart applications — I thrive at the crossroads of creativity, technology, and machine
              intelligence. My approach is driven by curiosity and purpose: to design experiences that not only
              function but truly connect and inspire. Always learning, always innovating — I’m here to shape the
              future, one intelligent interaction at a time.
            </p>

            <p className="text-base sm:text-lg text-[#555555] leading-relaxed">
              When I&apos;m not coding, you can find me exploring new technologies, contributing to open-source
              projects, or refining my skills through continuous learning. I believe in the power of technology to
              transform ideas into impactful experiences that resonate with users.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
