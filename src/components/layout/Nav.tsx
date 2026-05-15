"use client";

import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/cn";

const items = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 32);
  });

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        scrolled ? "pt-3" : "pt-6"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <Link
          href="#top"
          className="group inline-flex items-center gap-2 font-mono text-[13px] tracking-wider text-paper"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-accent-violet shadow-[0_0_12px_rgba(139,92,246,0.7)]" />
          <span>ZAIN_</span>
        </Link>

        <nav
          className={cn(
            "hidden items-center gap-1 rounded-full border border-white/8 px-1.5 py-1.5 transition-all md:flex",
            scrolled ? "bg-ink/70 backdrop-blur-md" : "bg-ink/30 backdrop-blur-sm"
          )}
        >
          {items.map((i) => (
            <a
              key={i.href}
              href={i.href}
              className="rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-dim transition-colors hover:bg-white/5 hover:text-paper"
            >
              {i.label}
            </a>
          ))}
        </nav>

        <a
          href="/Zain_ul_Wahaj_Resume.pdf"
          download
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/12 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper transition-colors hover:bg-white/10"
        >
          <span className="relative z-10">CV</span>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="relative z-10">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        </a>
      </div>
    </motion.header>
  );
}
