import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#09090B",
        surface: "#111827",
        "surface-raised": "#161f30",
        border: {
          glass: "rgba(255,255,255,0.08)",
          glasshover: "rgba(255,255,255,0.16)",
        },
        accent: {
          cyan: "#22D3EE",
          blue: "#3B82F6",
          indigo: "#6366F1",
        },
        ink: {
          primary: "#F8FAFC",
          secondary: "#D1D5DB",
          tertiary: "#8B93A1",
          muted: "#6B7280",
        },
      },
      fontFamily: {
        display: [
          "Space Grotesk",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        body: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        "accent-gradient": "linear-gradient(135deg, #22D3EE 0%, #3B82F6 50%, #6366F1 100%)",
        "radial-glow":
          "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(99,102,241,0) 70%)",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(59,130,246,0.45)",
        "glow-cyan": "0 0 30px -6px rgba(34,211,238,0.5)",
        card: "0 8px 30px rgba(0,0,0,0.35)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
