"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "I specialize in Full-Stack Web Development, UI/UX Design, and Mobile App Development. I can build everything from landing pages to complex SaaS applications.",
  },
  {
    question: "What is your typical process?",
    answer:
      "My process involves Discovery, Design, Development, and Launch. I focus on clear communication and iterative feedback to ensure the final product meets your exact needs.",
  },
  {
    question: "Do you work with startups?",
    answer:
      "Absolutely! I love working with improved startups to help them build their MVPs and scale their technical infrastructure.",
  },
  {
    question: "What are your rates?",
    answer:
      "My rates vary depending on the project scope and complexity. Feel free to contact me for a custom quote based on your specific requirements.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Timelines depend on the project size. A simple website might take 2-3 weeks, while a full application could take 2-3 months. I provide detailed timelines during the proposal phase.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-32 bg-zinc-50">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 tracking-tight">
            Common Questions
          </h2>
          <p className="text-lg text-zinc-500">
            Everything you need to know about working with me.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-zinc-200 overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left hover:bg-zinc-50 transition-colors"
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
              >
                <span className="text-lg font-medium font-heading">
                  {faq.question}
                </span>
                {activeIndex === index ? (
                  <Minus className="text-zinc-500" size={20} />
                ) : (
                  <Plus className="text-zinc-500" size={20} />
                )}
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-zinc-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
