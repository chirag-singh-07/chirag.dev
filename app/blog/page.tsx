"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { posts } from "@/lib/blog-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Blog() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-32 pb-20 md:pt-48 md:pb-32">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 max-w-2xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 tracking-tight">
              Wraps & <br /> <span className="text-zinc-400">Thoughts.</span>
            </h1>
            <p className="text-lg text-zinc-500">
              Insights on engineering, design, and the journey of building
              digital products.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-12 max-w-4xl">
            {posts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group border-b border-zinc-100 pb-12 last:border-0"
              >
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 mb-4 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {post.readTime}
                    </span>
                    <div className="flex gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h2 className="text-2xl md:text-4xl font-bold font-heading mb-4 group-hover:underline decoration-zinc-300 underline-offset-4 decoration-2 transition-all">
                    {post.title}
                  </h2>
                  <p className="text-lg text-zinc-500 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-2 text-black font-medium group-hover:translate-x-2 transition-transform">
                    Read Article <ArrowUpRight size={18} />
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* <Footer /> */}
    </main>
  );
}
