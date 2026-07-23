// Central place for portfolio content.
// Replace these values with your real information — components read from here only.

export const profile = {
  name: "Mian Nisar",
  roles: [
    "Computer Science Student",
    "AI Engineer",
    "Full Stack Developer",
    "Problem Solver",
  ],
  tagline:
    "I build AI-powered applications, autonomous agents, and full-stack web platforms that transform ideas into production-ready software",
  resumeUrl: "/resume.pdf",
  location: "Lahore, Pakistan",
  availability: "Open to internships & freelance work",
};

export const socialLinks = [
  { name: "LinkedIn", href: "www.linkedin.com/in/mian-nisar-ul-hassan-84ba57327", icon: "linkedin" },
  { name: "GitHub", href: "https://github.com/Mian-Code042", icon: "github" },
  { name: "Twitter", href: "https://x.com/MianNisarDev", icon: "twitter" },
  { name: "LeetCode", href: "https://leetcode.com/u/mian_nisar/", icon: "leetcode" },
  { name: "Instagram", href: "https://www.instagram.com/mian_nisar.ul.hassan_84?igsh=MWM1bzk2dHE4OTZ3MQ==", icon: "instagram" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    title: "AI/ML Application Engineering",
    description:
      "Designing and shipping LLM-backed features — RAG pipelines, agent tool-use, and API integrations that hold up in production.",
  },
  {
    title: "Full Stack Web Development",
    description:
      "End-to-end web apps with Next.js and TypeScript — from database schema to polished, accessible UI.",
  },
  {
    title: "Technical Consulting",
    description:
      "Scoping and architecture guidance for small teams adding AI features to an existing product.",
  },
];

export const skills = {
  Languages: ["TypeScript", "Python", "C++", "SQL"],
  "Frameworks & Libraries": ["Next.js", "React", "FastAPI", "Tailwind CSS", "Framer Motion"],
  "AI / ML": ["LLM APIs", "RAG Systems", "Agent / Tool-use", "pgvector"],
  "Tools & Platforms": ["Git", "Docker", "Vercel", "Supabase", "Railway"],
};

export const projects = [
  {
    title: "RAG Chatbot Platform",
    description:
      "A deployable retrieval-augmented chatbot — FastAPI backend, Postgres + pgvector store, and an embeddable widget clients can drop into any site.",
    tags: ["Next.js", "FastAPI", "pgvector", "LLM APIs"],
    href: "#",
  },
  {
    title: "Full-Stack Food Delivery App",
    description:
      "A complete ordering flow — menus, cart, checkout, and order tracking — built on a zero-cost deployment stack.",
    tags: ["Next.js", "Supabase", "Stripe", "TypeScript"],
    href: "#",
  },
  {
   title: "Personal Portfolio",

description:
  "A modern, responsive portfolio built with Next.js, TypeScript, and Framer Motion, showcasing AI projects, full-stack applications, and a clean component-driven architecture.",

tags: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
href: "#",
  },
];

export const experience = [
  {
    role: "AI Engineer & Full-Stack Developer",
    org: "Independent Projects & Self-Directed Learning",
    period: "2024 — Present",
    points: [
      "Built AI-powered applications, autonomous agents, and full-stack web solutions using modern development practices.",
      "Developed and deployed LLM-powered chatbots, Retrieval-Augmented Generation (RAG) systems, REST APIs, and scalable backend services.",
      "Continuously improving software engineering skills through real-world projects, debugging, deployment, and production-oriented development.",
    ],
  },
  {
    role: "Bachelor of Science in Computer Science",
    org: "Superior University, Lahore",
    period: "2024 — 2028",
    points: [
      "Maintaining a strong academic record while building production-ready software outside the classroom.",
      "Actively applying concepts from software engineering, AI, databases, operating systems, and full-stack development in real-world projects.",
      "Dedicated to continuous learning by exploring modern AI frameworks, cloud technologies, and scalable software architecture.",
    ],
  },
];
