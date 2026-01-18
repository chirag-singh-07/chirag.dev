"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Tilt from "@/components/ui/Tilt";
import { ExternalLink, Github } from "lucide-react";
import Link from "next/link";

const allProjects = [
  {
    title: "E-Commerce Platform",
    category: "Full Stack",
    description:
      "HEADLESS Shopify solution. Features include real-time inventory, seamless checkout, and a custom design system.",
    image: "https://placehold.co/600x400/111/FFF?text=E-Commerce",
    tech: ["Next.js", "Shopify API", "Tailwind"],
    github: "#",
    link: "#",
  },
  {
    title: "SaaS Dashboard",
    category: "Frontend",
    description:
      "Analytics dashboard for a SaaS product. Visualizing complex data with Recharts.",
    image: "https://placehold.co/600x400/111/FFF?text=SaaS+Dashboard",
    tech: ["React", "D3.js", "Firebase"],
    github: "#",
    link: "#",
  },
  {
    title: "AI Content Generator",
    category: "AI / ML",
    description:
      "Generator for blog posts and social media content using OpenAI API.",
    image: "https://placehold.co/600x400/111/FFF?text=AI+Generator",
    tech: ["Next.js", "OpenAI", "PostgreSQL"],
    github: "#",
    link: "#",
  },
  {
    title: "Financial App",
    category: "Mobile",
    description:
      "React Native application for tracking expenses and investments.",
    image: "https://placehold.co/600x400/111/FFF?text=Finance+App",
    tech: ["React Native", "Expo", "Supabase"],
    github: "#",
    link: "#",
  },
  {
    title: "Portfolio v1",
    category: "Frontend",
    description: "My first portfolio website built with simple HTML/CSS.",
    image: "https://placehold.co/600x400/111/FFF?text=Portfolio+v1",
    tech: ["HTML", "CSS", "JS"],
    github: "#",
    link: "#",
  },
];

const categories = ["All", "Full Stack", "Frontend", "Mobile", "AI / ML"];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  return (
    <main className="min-h-screen bg-zinc-50">
      <Navbar />

      <section className="pt-32 pb-20 md:pt-48 md:pb-32">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">
              Selected Work
            </h1>
            <p className="text-lg text-zinc-500 max-w-xl mx-auto mb-12">
              A comprehensive catalog of my open source contributions, client
              projects, and experiments.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    filter === cat
                      ? "bg-black text-white"
                      : "bg-white text-zinc-600 hover:bg-zinc-100 border border-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.title}
                className="group bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-xl transition-all"
              >
                <Tilt className="aspect-video bg-zinc-100 relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </Tilt>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1 block">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-bold font-heading">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        href={project.github}
                        className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500 hover:text-black"
                      >
                        <Github size={18} />
                      </Link>
                      <Link
                        href={project.link}
                        className="p-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500 hover:text-black"
                      >
                        <ExternalLink size={18} />
                      </Link>
                    </div>
                  </div>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 bg-zinc-50 text-zinc-600 text-xs rounded-md border border-zinc-100"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* <Footer /> */}
    </main>
  );
}
