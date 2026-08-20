"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { experience } from "@/data/content";

function Bullet({ text, index }: { text: string; index: number }) {
  const [done, setDone] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      onViewportEnter={() => setDone(true)}
      transition={{ duration: 0.6, delay: index * 0.03 }}
      className="flex gap-3"
    >
      <span className={`shrink-0 transition-colors ${done ? "font-semibold text-accent" : "text-ink-mute"}`}>
        {done ? "[x]" : "[ ]"}
      </span>
      <span>{text}</span>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[980px] scroll-mt-16 px-4 py-24 sm:px-8 lg:py-32">
      <div className="mb-10 flex items-center gap-4">
        <span className="shrink-0 text-[10.5px] font-semibold tracking-[0.2em] text-accent">02 — EXPERIENCE</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="h-px flex-1 bg-ink/25"
        />
      </div>
      <div className="flex flex-wrap items-start gap-6 lg:gap-12">
        <div className="sticky top-[70px] z-[2] flex-1 basis-[250px]">
          <div className="font-display text-2xl font-bold tracking-[-0.02em] lg:text-3xl">{experience.company}</div>
          <div className="mt-2.5 text-[11px] leading-[1.9] text-ink-dim">
            {experience.role}
            <br />
            {experience.period}
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5 text-[10px]">
            {experience.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener"
                className="border border-ink/50 px-3 py-1.5 font-semibold transition-colors hover:bg-ink hover:text-paper"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex-[2] basis-[320px] text-[12.5px] leading-[1.9] text-ink/90">
          <p className="mb-4 text-ink-dim">{experience.intro}</p>
          <div className="flex flex-col gap-4">
            {experience.bullets.map((b, i) => (
              <Bullet key={b} text={b} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
