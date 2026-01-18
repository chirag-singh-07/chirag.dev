"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Years of Experience", value: "5+" },
  { label: "Projects Completed", value: "50+" },
  { label: "Clients Served", value: "30+" },
  { label: "Open Source Commits", value: "500+" },
];

export default function Achievements() {
  return (
    <section className="py-20 bg-black text-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6"
            >
              <h3 className="text-4xl md:text-6xl font-bold font-heading mb-2">
                {stat.value}
              </h3>
              <p className="text-zinc-400 uppercase tracking-wider text-sm font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
