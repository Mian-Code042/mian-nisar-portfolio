"use client";

import { motion } from "framer-motion";
import {
  FaLinkedinIn,
  FaGithub,
  FaXTwitter,
  FaInstagram,
} from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { socialLinks } from "@/lib/data";

// Maps the icon key stored in data.ts to an actual icon component.
const iconMap: Record<string, React.ReactNode> = {
  linkedin: <FaLinkedinIn />,
  github: <FaGithub />,
  twitter: <FaXTwitter />,
  leetcode: <SiLeetcode />,
  instagram: <FaInstagram />,
};

interface SocialLinksProps {
  className?: string;
}

export default function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socialLinks.map((link, index) => (
        <motion.a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.name}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.05 * index }}
          whileHover={{ scale: 1.12, y: -3 }}
          whileTap={{ scale: 0.95 }}
          className="group relative flex h-11 w-11 items-center justify-center rounded-full
                     glass-panel text-ink-secondary transition-colors duration-300
                     hover:text-accent-cyan hover:border-accent-cyan/50 hover:shadow-glow-cyan"
        >
          <span className="text-lg">{iconMap[link.icon]}</span>
        </motion.a>
      ))}
    </div>
  );
}
