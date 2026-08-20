"use client";

import { motion } from "framer-motion";
import { certs } from "@/data/content";

export function Certifications() {
  return (
    <section id="certs" className="mx-auto max-w-[980px] scroll-mt-16 px-4 py-24 sm:px-8 lg:py-32">
      <div className="mb-8 flex items-center gap-4">
        <span className="shrink-0 text-[10.5px] font-semibold tracking-[0.2em] text-accent">05 — CERTIFICATIONS</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="h-px flex-1 bg-ink/25"
        />
      </div>
      {certs.map((c, i) => (
        <div key={c.name} className="flex flex-wrap items-center gap-4 border-b border-dotted border-ink/35 py-4.5">
          <motion.span
            initial={{ opacity: 0, rotate: -22, scale: 1.9 }}
            whileInView={{ opacity: 1, rotate: -10, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: [0.2, 1.4, 0.3, 1], delay: i * 0.08 }}
            className="flex h-[54px] w-[54px] shrink-0 flex-col items-center justify-center rounded-full border-2 border-double border-accent text-center text-[7.5px] tracking-[0.18em] text-accent"
          >
            VERIFIED
            <span className="mt-0.5 text-[9.5px] font-semibold">{c.seal}</span>
          </motion.span>
          <span className="flex-1 basis-[260px] text-[13px] font-semibold leading-[1.6]">{c.name}</span>
          <span className="text-[11.5px] text-ink-dim">{c.issuer}</span>
        </div>
      ))}
    </section>
  );
}
