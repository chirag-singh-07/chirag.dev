"use client";

import { motion } from "framer-motion";

const skills = [
  "JavaScript (ES6+)",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "Framer Motion",
  "Three.js",
  "PostgreSQL",
  "MongoDB",
  "GraphQL",
  "Prisma",
  "Docker",
  "AWS",
  "Figma",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 md:py-40 bg-zinc-900 text-white overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight leading-tight">
              My Tech <br /> Arsenal
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl max-w-md leading-relaxed">
              I choose the right tools for the job. My stack is focused on
              performance, scalability, and developer experience.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 border border-zinc-700 rounded-full text-zinc-300 hover:border-white hover:text-white hover:bg-white/5 transition-all cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
