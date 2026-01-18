"use client";

import { motion } from "framer-motion";
import { Code, Layout, Database, Smartphone, Globe, Zap } from "lucide-react";

const services = [
  {
    icon: Layout,
    title: "Web Development",
    description:
      "High-performance websites built with Next.js and Tailwind. SEO-optimized and pixel-perfect.",
  },
  {
    icon: Database,
    title: "Backend Systems",
    description:
      "Scalable APIs and database architectures using Node.js, PostgreSQL, and serverless technologies.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Native-feeling mobile applications for iOS and Android using React Native.",
  },
  {
    icon: Globe,
    title: "SaaS Products",
    description:
      "Full-cycle development from MVP to scalable product, including auth, payments, and dashboard.",
  },
  {
    icon: Code,
    title: "Custom Solutions",
    description:
      "Tailored software solutions to automate business processes and improve efficiency.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Auditing and improving website speed, accessibility, and Core Web Vitals.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-40 bg-zinc-50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="text-sm font-mono uppercase tracking-widest text-zinc-500 mb-2 block">
            What I Do
          </span>
          <h2 className="text-4xl md:text-6xl font-bold font-heading tracking-tight leading-tight">
            Building digital products
            <br />
            <span className="text-zinc-400">that deliver value.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 bg-white rounded-3xl border border-zinc-100 hover:border-zinc-300 hover:shadow-xl transition-all group cursor-default"
            >
              <div className="w-14 h-14 bg-zinc-50 rounded-2xl flex items-center justify-center mb-8 text-black group-hover:bg-black group-hover:text-white transition-colors duration-300">
                <service.icon size={26} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold font-heading mb-4 group-hover:translate-x-1 transition-transform">
                {service.title}
              </h3>
              <p className="text-zinc-500 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
