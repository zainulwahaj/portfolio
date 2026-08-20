"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/data/content";

const LETTERS = ["L", "E", "T", "'", "S", " ", "T", "A", "L", "K", " ", "→"];

function AssembleLetters() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.35"] });

  return (
    <div ref={ref} className="overflow-hidden pb-2">
      <a
        href={`mailto:${site.email}`}
        className="block font-display text-[13vw] font-extrabold uppercase leading-[0.92] tracking-[-0.03em] transition-colors hover:text-accent sm:text-7xl lg:text-8xl xl:text-[10.5rem]"
      >
        {LETTERS.map((ch, i) => (
          <Letter key={i} ch={ch} i={i} progress={scrollYProgress} />
        ))}
      </a>
    </div>
  );
}

function Letter({ ch, i, progress }: { ch: string; i: number; progress: any }) {
  const y = useTransform(progress, (p: number) => {
    const pe = Math.min(1, Math.max(0, p * 1.55 - i * 0.05));
    const e = 1 - Math.pow(1 - pe, 3);
    return `${(1 - e) * 115}%`;
  });
  const opacity = useTransform(progress, (p: number) => {
    const pe = Math.min(1, Math.max(0, p * 1.55 - i * 0.05));
    const e = 1 - Math.pow(1 - pe, 3);
    return 0.05 + 0.95 * e;
  });
  if (ch === " ") return <span className="inline-block w-[0.3em]" />;
  return (
    <motion.span style={{ y, opacity }} className={`inline-block ${ch === "→" ? "text-accent" : ""}`}>
      {ch}
    </motion.span>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto flex min-h-[72vh] max-w-[980px] scroll-mt-16 flex-col justify-center px-4 py-24 sm:px-8 lg:py-32"
    >
      <div className="mb-10 flex items-center gap-4">
        <span className="shrink-0 text-[10.5px] font-semibold tracking-[0.2em] text-accent">06 — CONTACT</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="h-px flex-1 bg-ink/25"
        />
      </div>

      <AssembleLetters />

      <div className="mt-10 flex flex-wrap items-start justify-between gap-6 lg:mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.06 }}
          className="min-w-[min(100%,320px)] text-[12.5px] leading-[2.3]"
        >
          <div>
            $ <span className="font-semibold text-accent">mail</span>{" "}
            <a href={`mailto:${site.email}`} className="border-b border-ink font-semibold">{site.email}</a>
          </div>
          <div>
            $ <span className="font-semibold text-accent">open</span>{" "}
            <a href={site.github} target="_blank" rel="noopener" className="border-b border-ink">
              {site.github.replace("https://", "")}
            </a>
          </div>
          <div>
            $ <span className="font-semibold text-accent">open</span>{" "}
            <a href={site.linkedin} target="_blank" rel="noopener" className="border-b border-ink">
              {site.linkedin.replace("https://", "")}
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, rotate: -15, scale: 1.9 }}
          whileInView={{ opacity: 1, rotate: -6, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: [0.2, 1.4, 0.3, 1] }}
          className="border-2 border-double border-accent px-5 py-3.5 text-center text-xs font-semibold tracking-[0.24em] text-accent"
        >
          OPEN TO WORK
          <div className="mt-1.5 text-[9px] font-normal tracking-[0.3em]">CLEARED · 2026</div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.14 }}
        className="mt-14 flex flex-wrap items-end justify-between gap-5"
      >
        <div>
          <div
            className="h-7 w-[150px]"
            style={{
              background:
                "repeating-linear-gradient(90deg, #15160F 0 2px, transparent 2px 4px, #15160F 4px 7px, transparent 7px 9px, #15160F 9px 10px, transparent 10px 13px)",
            }}
          />
          <div className="mt-1.5 text-[9px] tracking-[0.3em] text-ink-dim">SZW-001-2026 · {site.location}</div>
        </div>
        <span className="text-[10px] tracking-[0.2em] text-ink-dim">
          © 2026 {site.name.toUpperCase()} — <a href="#top" className="border-b border-dotted border-ink-dim">BACK TO TOP ↑</a>
        </span>
      </motion.div>
    </section>
  );
}
