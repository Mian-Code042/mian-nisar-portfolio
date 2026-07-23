"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8"
    >
      <SectionHeading
        eyebrow="// Experience"
        title="My Journey"
        description="A timeline of my learning, projects, and hands-on experience building modern software."
      />

      <div className="relative mt-16">

        {/* Timeline Line */}
        <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-accent-cyan via-accent-blue to-transparent" />

        <div className="space-y-10">
          {experience.map((item, index) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              className="relative pl-16"
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-accent-cyan/40 bg-zinc-900 shadow-[0_0_25px_rgba(34,211,238,0.35)]">
                <div className="h-3 w-3 rounded-full bg-accent-cyan" />
              </div>

              {/* Card */}
              <motion.div
                whileHover={{
                  y: -6,
                  transition: { duration: 0.25 },
                }}
                className="glass-panel rounded-3xl border border-white/10 p-7 shadow-card transition-all duration-300 hover:border-accent-cyan/30 hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]"
              >
                {/* Period */}
                <span className="inline-flex rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-accent-cyan">
                  {item.period}
                </span>

                {/* Role */}
                <h3 className="mt-5 font-display text-2xl font-bold text-ink-primary">
                  {item.role}
                </h3>

                {/* Organization */}
                <p className="mt-2 text-sm font-medium text-ink-secondary">
                  {item.org}
                </p>

                {/* Divider */}
                <div className="my-5 h-px bg-white/10" />

                {/* Points */}
                <ul className="space-y-3">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-7 text-ink-tertiary"
                    >
                      <span className="mt-2 h-2 w-2 rounded-full bg-accent-cyan" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}