"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import TextReveal from "@/components/ui/TextReveal";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-40 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 items-start">
          {/* Sticky Title */}
          <div className="md:col-span-4 md:sticky md:top-32">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold font-heading tracking-tight leading-tight mb-6"
            >
              Beyond the <span className="text-zinc-300">Code</span>.
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: "100px" }}
              viewport={{ once: true }}
              className="h-1 bg-black mb-6"
            />
          </div>

          {/* Content */}
          <div className="md:col-span-8 flex flex-col gap-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-2xl font-medium font-heading mb-4">
                Who I Am
              </h3>
              <TextReveal className="text-xl md:text-2xl text-zinc-600 leading-relaxed text-balance font-medium">
                I'm Chirag, a design-driven Full Stack Developer focused on
                building brands and digital products. I don't just write code; I
                solve problems with digital solutions that look good and work
                even better.
              </TextReveal>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-2xl font-medium font-heading mb-4">
                My Philosophy
              </h3>
              <p className="text-lg text-zinc-500 leading-relaxed mb-6">
                I believe that the best products are born at the intersection of
                robust engineering and thoughtful design. In my freelance
                journey, I've learned that communication is just as important as
                the tech stack. I partner with my clients to truly understand
                their needs.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex gap-6"
            >
              <Link
                href="#contact"
                className="group flex items-center gap-2 text-lg font-medium border-b border-black pb-1 hover:text-zinc-600 hover:border-zinc-600 transition-all"
              >
                Get in Touch{" "}
                <ArrowUpRight
                  size={18}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
