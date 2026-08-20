"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data/content";

const items = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#lab", label: "Lab" },
  { href: "#certs", label: "Certs" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const { scrollYProgress } = useScroll();
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-ink/[0.18] bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex items-center justify-between gap-4 px-4 py-3 text-[10.5px] tracking-[0.14em] sm:px-8">
        <a href="#top" className="font-semibold">
          {site.name.toUpperCase()}
        </a>
        <nav className="hidden items-center gap-4 md:flex lg:gap-6">
          {items.map((i) => (
            <a key={i.href} href={i.href} className="text-ink-dim transition-colors hover:text-accent">
              {i.label.toUpperCase()}
            </a>
          ))}
        </nav>
        <span className="text-ink-dim">{site.location.split(",")[1]?.trim() ?? "PK"} · {clock}</span>
      </div>
      <div className="h-[2px] bg-ink/10">
        <motion.div className="h-full bg-accent" style={{ scaleX: scrollYProgress, transformOrigin: "left" }} />
      </div>
    </header>
  );
}
