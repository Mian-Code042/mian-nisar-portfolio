import type { Metadata } from "next";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Mian Nisar — AI Engineer & Full Stack Developer",
  description:
    "Portfolio of Mian Nisar — Computer Science student, AI engineer, and full stack developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-void font-body text-ink-primary antialiased">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}