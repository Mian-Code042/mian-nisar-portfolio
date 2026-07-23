# Mian Nisar — Portfolio

Premium, dark-themed portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Replace placeholders before deploying

1. **Profile photo** — swap `public/images/profile.jpg` with your real photo (square, at least 800×800px works best with the circular crop).
2. **Resume** — add your PDF at `public/resume.pdf` (referenced by the "Download Resume" button in `lib/data.ts`).
3. **Content** — everything text-based (name, roles, bio, skills, projects, experience, social links) lives in `lib/data.ts`. Edit that one file and every section updates.
4. **Social links** — update the URLs in `lib/data.ts` under `socialLinks`.
5. **Contact email** — update the `mailto:` address in `components/Contact.tsx`.

## Optional: custom Google Fonts

This build ships with a safe, dependency-free system font stack (no network calls at build time) so it runs anywhere out of the box. If you have internet access when you build, you can upgrade the type system to the intended pairing:

```tsx
// app/layout.tsx
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
```

Then wire `--font-display`, `--font-body`, and `--font-mono` into `tailwind.config.ts`'s `fontFamily` block in place of the current stacks.

## Project structure

```
app/
  layout.tsx        Root layout + metadata
  page.tsx           Composes all sections
  globals.css        Base styles, glass/eyebrow/grid utility classes
components/
  Navbar.tsx          Sticky nav, scroll-spy active link, mobile menu
  Hero.tsx            Hero section, typewriter, floating profile image
  Typewriter.tsx      Rotating role text helper
  SocialLinks.tsx      Icon row (LinkedIn, GitHub, X, LeetCode, Instagram)
  SectionHeading.tsx   Shared eyebrow + title + description block
  About.tsx / Services.tsx / Skills.tsx / Projects.tsx / Experience.tsx / Contact.tsx
  Footer.tsx
lib/
  data.ts             All editable content lives here
public/images/
  profile.jpg          Placeholder — replace with your photo
```

## Design notes

- Dark palette: void `#09090B` background, glass panels at low opacity, cyan → blue → indigo gradient as the single recurring accent.
- Monospace "// Section" eyebrows and a blinking-cursor typewriter nod to the AI/engineering focus of the content without leaning on clichés like numbered steps.
- Motion is deliberately restrained: staggered reveals on load, `whileInView` reveals on scroll, and hover micro-interactions — no scroll-jacking or parallax.
- `prefers-reduced-motion` is respected globally, and all interactive elements have a visible focus ring for keyboard navigation.
