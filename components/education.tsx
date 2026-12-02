"use client"

import { motion } from "framer-motion"

const educationData = [
  {
    degree: "B.Tech.Honors (Artificial Intelligence and Data Science)",
    institution: "Excel engineering college || Affiliated to Anna University",
    batch: "2022-2026",
    description:
      " Currently pursuing an honors degree with a CGPA of 86%, specializing in Machine Learning, Data Analytics, and AI-driven technologies — maintaining a clean academic record with no arrears",
  },
  {
    degree: "Higher Secondary Education (HSC)",
    institution: "Reliance Matric Higher Secondary School, Namakkal",
    batch: "2020–2022",
    description: "Graduated with 86% marks, with a focus on Computer Science and Biology",
  },
]

export default function Education() {
  return (
    <section className="flex items-center justify-center px-6 md:px-14 py-10 bg-[#F7F7F7] text-[#111111]">
      <div className="max-w-5xl mx-auto w-full">
        <div className="relative mb-10">
          <span className="block text-6xl sm:text-8xl md:text-9xl font-bold font-heading text-black/[0.04] select-none leading-none tracking-tight">
            EDUCATION
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-bold font-heading text-[#111111] -mt-8 sm:-mt-12 relative z-10"
          >
            /Academic Journey
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 border border-black/10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition-all flex flex-col justify-between"
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#F2F2F2] text-xs font-medium text-[#555555] mb-4">
                  {item.batch}
                </span>
                <h3 className="text-xl font-bold text-[#111111] mb-2">{item.degree}</h3>
                <p className="text-sm font-medium text-[#555555] mb-4">{item.institution}</p>
              </div>
              <p className="text-sm text-[#444444] leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
