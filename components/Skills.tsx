"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skills } from "@/lib/data";

export default function Skills() {
  const categories = Object.entries(skills);

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <SectionHeading
        eyebrow="// Skills"
        title="Tools I reach for"
        description="Grouped by where they show up in a project, not by how long I've used them."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {categories.map(([category, items], index) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-panel rounded-2xl p-6 shadow-card"
          >
            <h3 className="font-mono text-sm uppercase tracking-wide text-accent-cyan">
              {category}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-border-glass bg-white/[0.03] px-3 py-1.5
                             text-sm text-ink-secondary transition-colors duration-300
                             hover:border-accent-cyan/40 hover:text-ink-primary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
