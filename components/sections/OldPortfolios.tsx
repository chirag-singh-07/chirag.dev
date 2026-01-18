"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, History } from "lucide-react";
import Link from "next/link";
import Tilt from "@/components/ui/Tilt";

const portfolios = [
  {
    version: "v1.0",
    year: "2022",
    description:
      "My first step into the digital world. Built with HTML, CSS, and simple JS.",
    image: "https://placehold.co/600x400/111/FFF?text=Portfolio+v1",
    link: "https://v1.chirag.dev", // Placeholder
  },
  {
    version: "v2.0",
    year: "2023",
    description: "A shift towards React and more dynamic interactions.",
    image: "https://placehold.co/600x400/111/FFF?text=Portfolio+v2",
    link: "https://chirag-singh.vercel.app/", // The reference provided
  },
];

export default function OldPortfolios() {
  return (
    <section className="py-24 md:py-40 bg-white border-t border-zinc-100">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:flex justify-between items-end"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4 text-zinc-500">
              <History size={20} />
              <span className="text-sm font-mono uppercase tracking-widest">
                Evolution
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 tracking-tight">
              Previous Versions
            </h2>
            <p className="text-lg text-zinc-500">
              A look back at how my design and coding style has evolved over the
              years.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {portfolios.map((portfolio, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Tilt className="mb-6 rounded-2xl overflow-hidden border border-zinc-100 shadow-sm cursor-pointer group">
                <div className="aspect-video bg-zinc-50 relative">
                  {/* Placeholder Image */}
                  <img
                    src={portfolio.image}
                    alt={`Portfolio ${portfolio.version}`}
                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  />
                </div>
              </Tilt>

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold font-heading mb-1">
                    {portfolio.version}
                  </h3>
                  <span className="text-sm font-mono text-zinc-400 mb-2 block">
                    {portfolio.year}
                  </span>
                  <p className="text-zinc-600 leading-relaxed max-w-sm">
                    {portfolio.description}
                  </p>
                </div>
                <Link
                  href={portfolio.link}
                  target="_blank"
                  className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all"
                >
                  <ArrowUpRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
