import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border-glass px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-ink-muted sm:flex-row">
        <p className="font-mono">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono text-xs">Designed &amp; developed from scratch.</p>
      </div>
    </footer>
  );
}
