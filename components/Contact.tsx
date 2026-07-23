"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <SectionHeading
        eyebrow="// Contact"
        title="Let's build something"
        align="center"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="glass-panel mx-auto flex max-w-xl flex-col items-center gap-6 rounded-2xl p-10 text-center shadow-card"
      >
        <p className="text-sm leading-relaxed text-ink-tertiary">
          Have a project, an internship, or a question? My inbox is open.
        </p>

        <motion.a
          href="mailto:miannisarulhassan042@gmail.com"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 rounded-xl bg-accent-gradient px-6 py-3 text-sm
                     font-semibold text-void shadow-glow transition-shadow duration-300 hover:shadow-glow-cyan"
        >
          <Mail size={16} />
          miannisarulhassan042@gmail.com
        </motion.a>

        <SocialLinks />
      </motion.div>
    </section>
  );
}
