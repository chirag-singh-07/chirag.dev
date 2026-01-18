"use client";

import { motion } from "framer-motion";

const experience = [
  {
    role: "Independent Solution Architect",
    company: "Freelance",
    period: "2024 - Present",
    description:
      "Partnering with diverse startups and businesses to architect and build scalable web solutions. Specializing in MVP development and technical consultation.",
  },
  {
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    period: "2022 - 2024",
    description:
      "Delivered over 20+ successful projects for clients across E-commerce, SaaS, and EdTech sectors. Managed end-to-end development lifecycles.",
  },
  {
    role: "Frontend Specialist",
    company: "Contract / Upwork",
    period: "2021 - 2022",
    description:
      "Focused on crafting high-performance user interfaces and converting complex Figma designs into pixel-perfect React components.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-40 bg-zinc-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-4"
          >
            <span className="text-sm font-mono uppercase tracking-widest text-zinc-500 mb-2 block">
              My Path
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 tracking-tight">
              Freelance Journey
            </h2>
            <p className="text-zinc-500 text-lg leading-relaxed">
              A timeline of my professional growth and the value I've delivered
              to clients worldwide.
            </p>
          </motion.div>

          <div className="md:col-span-8 space-y-12 border-l border-zinc-200 ml-3 md:ml-0 pl-8 md:pl-12 py-2">
            {experience.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <span className="absolute -left-[41px] md:-left-[57px] top-1.5 w-4 h-4 rounded-full border-4 border-white bg-black shadow-sm" />

                <div className="mb-2 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <h3 className="text-2xl font-bold font-heading">
                    {job.role}
                  </h3>
                  <span className="text-sm font-medium px-3 py-1 bg-zinc-100 rounded-full w-fit">
                    {job.period}
                  </span>
                </div>
                <h4 className="text-lg font-medium text-zinc-500 mb-4">
                  {job.company}
                </h4>
                <p className="text-zinc-600 leading-relaxed text-lg">
                  {job.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
