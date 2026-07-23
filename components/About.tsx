"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "@/lib/data";

const facts = [
  {
    icon: GraduationCap,
    label: "Education",
    value: "Computer Science Student",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: profile.location,
  },
  {
    icon: Sparkles,
    label: "Status",
    value: profile.availability,
  },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <SectionHeading
       eyebrow="// About"

title="From Vision to Reality"

description="I design and develop AI-powered applications, autonomous agents, and scalable full-stack solutions with a focus on clean architecture, performance, maintainability, and production-ready engineering."
      />

<div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.3fr_0.9fr]">
  {/* Left Content */}
  <div className="space-y-6">
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      className="text-base leading-8 text-ink-secondary lg:text-lg"
    >
      I build <span className="font-semibold text-ink-primary">AI-powered applications</span>,
      <span className="font-semibold text-ink-primary"> autonomous agents</span>, and
      <span className="font-semibold text-ink-primary"> modern full-stack web applications</span>
      that solve real-world problems. My work spans the complete development lifecycle—from
      designing intuitive user interfaces and scalable backend systems to integrating
      <span className="font-semibold text-accent-cyan"> Large Language Models (LLMs)</span>,
      building REST APIs, and deploying production-ready applications.
    </motion.p>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      className="text-base leading-8 text-ink-secondary lg:text-lg"
    >
      I develop AI chatbots, Retrieval-Augmented Generation (RAG) systems,
      intelligent automation workflows, and custom AI solutions that improve
      productivity and deliver meaningful user experiences. Every project is
      designed with performance, scalability, usability, and long-term
      maintainability in mind.
    </motion.p>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7 }}
      className="text-base leading-8 text-ink-secondary lg:text-lg"
    >
      Beyond building new products, I debug, optimize, and improve existing
      software to make it faster, more reliable, and easier to maintain. I
      follow modern software engineering practices and focus on writing clean,
      scalable, and secure code that is ready for real-world use.
    </motion.p>

    {/* Technology Chips */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="flex flex-wrap gap-3 pt-2"
    >
      {[
        "AI Chatbots",
        "LLMs",
        "RAG",
        "AI Agents",
        "Next.js",
        "React",
        "FastAPI",
        "Python",
        "TypeScript",
      ].map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-ink-primary transition hover:border-accent-cyan hover:text-accent-cyan"
        >
          {tech}
        </span>
      ))}
    </motion.div>
  </div>

  {/* Right Card */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.5, delay: 0.2 }}
    className="glass-panel rounded-2xl p-6 shadow-card"
  >
    <div className="space-y-5">
      {facts.map((fact) => (
        <div key={fact.label} className="flex items-start gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-accent-cyan">
            <fact.icon size={18} />
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              {fact.label}
            </p>

            <p className="mt-1 text-sm leading-6 text-ink-primary">
              {fact.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
</div>
    </section>
  );
}
