"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Layers, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { services } from "@/lib/data";

const icons = [BrainCircuit, Layers, Users];

export default function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <SectionHeading
        eyebrow="// Services"
        title="What I can help you build"
        description="A short list of what I'm confident handing off end to end today."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = icons[index % icons.length];
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-panel group rounded-2xl p-6 shadow-card transition-colors duration-300 hover:border-accent-cyan/30"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-gradient text-void">
                <Icon size={20} />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink-primary">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-tertiary">
                {service.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
