"use client";

import { motion } from "framer-motion";
import { about } from "@/data/content";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[980px] scroll-mt-16 px-4 py-24 sm:px-8 lg:py-32">
      <div className="mb-10 flex items-center gap-4">
        <span className="shrink-0 text-[10.5px] font-semibold tracking-[0.2em] text-accent">01 — ABOUT</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="h-px flex-1 bg-ink/25"
        />
      </div>
      <motion.p
        initial={{ clipPath: "inset(0 0 0 0)" }}
        className="relative max-w-[32ch] font-display text-2xl font-semibold leading-[1.3] tracking-[-0.015em] sm:text-3xl lg:text-4xl"
      >
        <span className="relative inline">
          {about.statement}
          <motion.span
            initial={{ scaleX: 1 }}
            whileInView={{ scaleX: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.95, ease: [0.7, 0, 0.2, 1], delay: 0.15 }}
            style={{ transformOrigin: "right" }}
            className="absolute inset-0 bg-ink"
          />
        </span>
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.16 }}
        className="mt-8 flex flex-wrap gap-x-12 gap-y-3 text-[11.5px] leading-[2] text-ink-dim"
      >
        {about.facts.map((f) => (
          <div key={f.k}>
            {f.k.toUpperCase()}
            <br />
            <span className={f.accent ? "font-semibold text-accent" : "text-ink"}>{f.v}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
