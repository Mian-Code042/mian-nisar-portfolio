"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa6";

// Update these two values with your real number and message
const WHATSAPP_NUMBER = "923078476542"; // country code + number, no + or spaces
const DEFAULT_MESSAGE = "Hi Mian, I checked out your portfolio and wanted to connect!";

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    DEFAULT_MESSAGE
  )}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 1, ease: "easeOut" }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center
                 rounded-full bg-[#25D366] text-white shadow-lg
                 shadow-[#25D366]/40 transition-shadow duration-300
                 hover:shadow-[#25D366]/70 sm:bottom-8 sm:right-8"
    >
      {/* Pulsing ring behind the icon to draw attention without being annoying */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" />
      <FaWhatsapp size={28} className="relative" />
    </motion.a>
  );
}