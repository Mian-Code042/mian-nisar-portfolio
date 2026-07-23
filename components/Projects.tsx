"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <SectionHeading
        eyebrow="// Projects"
        title="Selected work"
        description="A few projects that show how I think, not just what I used."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.a
            key={project.title}
            href={project.href}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass-panel group flex flex-col rounded-2xl p-6 shadow-card transition-colors duration-300 hover:border-accent-cyan/30"
          >
            <div className="flex items-start justify-between">
              <h3 className="font-display text-lg font-semibold text-ink-primary">
                {project.title}
              </h3>
              <ArrowUpRight
                size={18}
                className="shrink-0 text-ink-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-cyan"
              />
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-tertiary">
              {project.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-ink-tertiary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
