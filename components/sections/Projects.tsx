"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import Tilt from "@/components/ui/Tilt";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A headless e-commerce solution built with Next.js, Shopify Storefront API, and Tailwind CSS. Features include real-time inventory, seamless checkout, and a custom design system.",
    tech: ["Next.js", "TypeScript", "Shopify API", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
    image: "https://placehold.co/600x400/111/FFF?text=E-Commerce+Project", // Placeholder
  },
  {
    title: "SaaS Dashboard",
    description:
      "Analytics dashboard for a SaaS product. visualizing complex data with Recharts and offering a highly interactive user experience. Fully responsive and dark mode enabled.",
    tech: ["React", "D3.js", "Firebase", "Framer Motion"],
    liveUrl: "#",
    githubUrl: "#",
    image: "https://placehold.co/600x400/111/FFF?text=SaaS+Dashboard", // Placeholder
  },
  {
    title: "AI Content Generator",
    description:
      "An AI-powered application that helps creators generate blog posts and social media content. Integrated with OpenAI API and offering distinct writing styles.",
    tech: ["Next.js", "OpenAI API", "PostgreSQL", "Prisma"],
    liveUrl: "#",
    githubUrl: "#",
    image: "https://placehold.co/600x400/111/FFF?text=AI+App", // Placeholder
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 tracking-tight">
            Featured Work
          </h2>
          <p className="text-xl text-zinc-500 max-w-2xl">
            A selection of projects that showcase my passion for building
            scalable and beautiful products.
          </p>
        </motion.div>

        <div className="flex flex-col gap-20">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center"
            >
              {/* Image Side */}
              <div className={index % 2 === 1 ? "md:order-last" : ""}>
                <Tilt className="relative overflow-hidden rounded-2xl border border-zinc-100 shadow-lg cursor-pointer">
                  <div className="aspect-video bg-zinc-100 relative">
                    {/* In a real app, use Next.js Image component with a real path */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                </Tilt>
              </div>

              {/* Content Side */}
              <div className="flex flex-col justify-center">
                <h3 className="text-3xl font-bold font-heading mb-4 group-hover:text-zinc-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-lg text-zinc-600 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-zinc-100 text-zinc-600 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6">
                  <Link
                    href={project.liveUrl}
                    className="flex items-center gap-2 text-lg font-medium hover:text-zinc-600 transition-colors border-b border-black pb-0.5 hover:border-zinc-600"
                  >
                    View Project <ArrowUpRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href={project.githubUrl}
                    className="flex items-center gap-2 text-lg font-medium hover:text-zinc-600 transition-colors"
                  >
                    GitHub <Github className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link
            href="https://github.com"
            target="_blank"
            className="inline-flex items-center justify-center px-8 py-4 bg-zinc-100 text-zinc-900 rounded-full font-medium hover:bg-zinc-200 transition-all"
          >
            View More on GitHub
          </Link>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16 text-center"
        >
          <Link
            href="/projects"
            className="px-8 py-3 bg-white border border-black text-black rounded-full font-medium hover:bg-black hover:text-white transition-all inline-flex items-center gap-2"
          >
            View All Projects <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
