"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="px-4 py-2 rounded-full border border-zinc-200 bg-zinc-50 text-sm md:text-base text-zinc-600 font-medium">
              Available for Freelance & Full-time Roles
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading tracking-tight mb-6 text-balance"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Building <span className="text-zinc-400">Scalable</span> Products &{" "}
            <span className="text-zinc-400">Beautiful</span> Interfaces.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-10 text-xl md:text-2xl text-zinc-500 max-w-2xl font-medium leading-relaxed"
          >
            <p>
              I build accessible, inclusive products and digital experiences for
              the web. Specialized in React, Next.js, and Design Systems.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link
              href="#projects"
              className="px-8 py-4 bg-black text-white rounded-full font-medium text-lg hover:bg-zinc-800 transition-all flex items-center gap-2 group"
            >
              View My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/resume.pdf"
              target="_blank"
              className="px-8 py-4 bg-white border border-zinc-200 text-zinc-800 rounded-full font-medium text-lg hover:bg-zinc-50 transition-all flex items-center gap-2 group"
            >
              Download Resume
              <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-zinc-100 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-zinc-50 rounded-full blur-3xl opacity-50" />
      </div>
    </section>
  );
}
