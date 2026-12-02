"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Heart, PhoneCallIcon } from "lucide-react"

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-black/10 bg-[#F7F7F7] text-[#111111]">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex items-center mb-5 text-sm text-[#555555]"
        >
          <span>Built with</span>
          <Heart className="h-4 w-4 text-[#111111] mx-2 animate-pulse" />
          <span className="font-semibold text-[#111111]">by K4ni&apos;z</span>
        </motion.div>

        <div className="flex space-x-3 mb-6">
          <motion.a
            href="https://github.com/Kanikashreesivakumar"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3 }}
            className="w-10 h-10 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            <Github className="h-4 w-4" />
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/kanikashree-sivakumar/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3 }}
            className="w-10 h-10 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            <Linkedin className="h-4 w-4" />
          </motion.a>

          <motion.a
            href="mailto:kanikashreesivakumar16@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3 }}
            className="w-10 h-10 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            <Mail className="h-4 w-4" />
          </motion.a>

          <motion.a
            href="tel:+917418761589"
            whileHover={{ y: -3 }}
            className="w-10 h-10 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
          >
            <PhoneCallIcon className="h-4 w-4" />
          </motion.a>
        </div>

        <p className="text-xs text-[#777777] mb-3">
          © {new Date().getFullYear()} Kanikashree Sivakumar. All rights reserved.
        </p>

        <p className="text-xs font-medium text-[#111111] bg-white border border-black/10 px-4 py-1.5 rounded-full">
          &quot;Turning imagination into immersive digital experiences&quot;
        </p>
      </div>
    </footer>
  )
}
