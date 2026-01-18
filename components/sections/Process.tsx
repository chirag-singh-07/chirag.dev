"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code2, Rocket } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Discovery",
    description:
      "Understanding your vision, target audience, and business goals to lay a solid foundation.",
    icon: Search,
  },
  {
    id: "02",
    title: "Design",
    description:
      "Crafting intuitive and aesthetically pleasing designs that align with your brand identity.",
    icon: PenTool,
  },
  {
    id: "03",
    title: "Development",
    description:
      "Writing clean, scalable code using the latest tech stack to bring the designs to life.",
    icon: Code2,
  },
  {
    id: "04",
    title: "Launch",
    description:
      "Testing, optimizing, and deploying your product to ensure a smooth and impactful launch.",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section className="py-20 md:py-32 bg-zinc-50 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 tracking-tight">
            My Process
          </h2>
          <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
            A structured approach to turning your ideas into deployed,
            high-performance applications.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-zinc-200 -z-10 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white md:bg-transparent p-6 md:p-0 rounded-2xl shadow-sm md:shadow-none border md:border-none border-zinc-100 relative group"
              >
                {/* Number Bubble */}
                <div className="w-12 h-12 md:w-16 md:h-16 bg-black text-white rounded-full flex items-center justify-center font-bold text-lg md:text-xl border-4 border-white md:border-zinc-50 mx-auto md:mb-6 z-10 relative group-hover:scale-110 transition-transform duration-300 shadow-xl shadow-black/10">
                  {step.id}
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-bold font-heading mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-500 leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
