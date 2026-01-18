"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechFlow",
    content:
      "Chirag is one of the most talented developers I've worked with. He understood our vision perfectly and delivered a flawless product.",
    image: "https://placehold.co/100x100/111/FFF?text=SJ",
  },
  {
    name: "Mark Davis",
    role: "Product Manager, InnovateX",
    content:
      "The attention to detail in the UI is unmatched. Our user engagement has doubled since the launch of the new platform.",
    image: "https://placehold.co/100x100/111/FFF?text=MD",
  },
  {
    name: "Emma Wilson",
    role: "Founder, Artistry",
    content:
      "Responsive, professional, and incredibly skilled. Chirag didn't just build a website; he built an experience.",
    image: "https://placehold.co/100x100/111/FFF?text=EW",
  },
  {
    name: "James Carter",
    role: "CTO, NextGen Sol",
    content:
      "His code quality is top-notch. Scalable, clean, and perfectly documented. A true engineering professional.",
    image: "https://placehold.co/100x100/111/FFF?text=JC",
  },
  {
    name: "Olivia Brown",
    role: "Marketing Director, GrowthHub",
    content:
      "He exceeded our expectations in every way. The animations are smooth and the site is incredibly fast.",
    image: "https://placehold.co/100x100/111/FFF?text=OB",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 tracking-tight">
          Client Feedback
        </h2>
        <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
          Don't just take my word for it. Here's what clients have to say about
          working with me.
        </p>
      </div>

      <div className="relative w-full">
        {/* Gradients for smooth fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-linear-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-linear-to-l from-white to-transparent z-10" />

        <div className="flex overflow-hidden">
          <motion.div
            className="flex gap-8 px-8"
            animate={{ x: "-50%" }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 20,
            }}
            style={{ width: "max-content" }}
          >
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div
                key={index}
                className="w-[350px] md:w-[450px] p-8 rounded-2xl bg-zinc-50 border border-zinc-100 shrink-0"
              >
                <div className="flex gap-1 mb-6 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-lg text-zinc-700 leading-relaxed mb-8 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-zinc-200">
                    {/* Placeholder for user image */}
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold font-heading text-zinc-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-zinc-500 bg-transparent">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
