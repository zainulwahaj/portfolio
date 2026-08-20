"use client";

import { motion } from "framer-motion";
import { lab } from "@/data/content";

export function Lab() {
  return (
    <section id="lab" className="mx-auto max-w-[980px] scroll-mt-16 px-4 py-24 sm:px-8 lg:py-32">
      <div className="mb-8 flex items-center gap-4">
        <span className="shrink-0 text-[10.5px] font-semibold tracking-[0.2em] text-accent">04 — LAB · SIDE EXPERIMENTS</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="h-px flex-1 bg-ink/25"
        />
      </div>
      {lab.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: i * 0.06 }}
          className="-mx-2 flex flex-wrap items-baseline gap-x-3.5 gap-y-2 border-b border-dotted border-ink/35 px-2 py-4 text-[12.5px] transition-colors hover:bg-ink/[0.045]"
        >
          <span className="text-[9px] tracking-[0.2em] text-ink-mute">{item.id}</span>
          {item.href ? (
            <a href={item.href} target="_blank" rel="noopener" className="border-b border-ink font-semibold hover:text-accent">
              {item.name} ↗
            </a>
          ) : (
            <span className="font-semibold">{item.name}</span>
          )}
          <span className="leading-[1.7] text-ink-dim">{item.desc}</span>
          <span className="ml-auto text-[10.5px] font-semibold text-accent">{item.tag}</span>
        </motion.div>
      ))}
    </section>
  );
}
