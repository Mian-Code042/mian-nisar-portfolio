"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Typewriter from "./Typewriter";
import SocialLinks from "./SocialLinks";
import { profile } from "@/lib/data";

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 lg:pt-32"
    >
      {/* Ambient background: faint grid + soft radial glow, purely decorative */}
      <div className="pointer-events-none absolute inset-0 grid-backdrop" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial-glow blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-8">
        {/* Left column — headline, role, copy, CTAs, socials */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left"
        >
          <motion.p variants={itemVariants} className="eyebrow mb-5">
            // Hi, I&apos;m
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink-primary sm:text-5xl lg:text-6xl"
          >
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="mt-4 h-9 font-mono text-lg text-ink-secondary sm:text-xl"
          >
            <Typewriter words={profile.roles} />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-tertiary lg:mx-0"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-2 rounded-xl bg-accent-gradient px-6 py-3 text-sm
                         font-semibold text-void shadow-glow transition-shadow duration-300 hover:shadow-glow-cyan"
            >
              View Projects
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              href={profile.resumeUrl}
              Download
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 rounded-xl border border-border-glass bg-white/[0.03] px-6 py-3
                         text-sm font-semibold text-ink-primary backdrop-blur-xl transition-colors duration-300
                         hover:border-accent-cyan/40 hover:text-accent-cyan"
            >
              <download size={16} />
              Download Resume
            </motion.a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-10 flex justify-center lg:justify-start">
            <SocialLinks />
          </motion.div>
        </motion.div>

        {/* Right column — profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto flex justify-center lg:justify-end"
        >
          <div className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
            {/* Rotating gradient ring behind the photo */}
            <div className="absolute -inset-3 rounded-full bg-accent-gradient opacity-70 blur-md animate-spin-slow" />
            <div className="absolute -inset-3 rounded-full bg-accent-gradient opacity-90" />

            <div className="absolute inset-1 animate-float rounded-full">
              <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-void shadow-glow">
                <Image
                  src="/images/profile.jpg"
                  alt={`Portrait of ${profile.name}`}
                  fill
                  sizes="(max-width: 1024px) 320px, 384px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
