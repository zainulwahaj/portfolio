"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/content";

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 900;
    function tick(now: number) {
      const p = Math.min(1, (now - start) / dur);
      setVal(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, target]);

  return (
    <span ref={ref} className="text-[10px] font-semibold tracking-[0.14em] text-accent">
      {val.toFixed(1)}
      {suffix}
    </span>
  );
}

function Row({ p }: { p: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7 }}
      className="-mx-2 border-b border-ink/20 px-2 py-7 transition-colors hover:bg-ink/[0.045] sm:py-9"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-display text-3xl font-bold leading-none tracking-[-0.02em] sm:text-5xl">
          {p.name}
        </span>
        {p.metric ? <Counter target={p.metric} suffix={p.suffix ?? ""} /> : (
          <span className="text-[10px] font-semibold tracking-[0.14em] text-accent">{p.tag}</span>
        )}
      </div>
      <p className="mt-3 max-w-[64ch] text-xs leading-[1.8] text-ink-dim">{p.desc}</p>
      <div className="mt-2 text-[11px]">
        {p.stack}
        {p.links?.map((l) => (
          <span key={l.href}>
            {" · "}
            <a href={l.href} target="_blank" rel="noopener" className="border-b border-ink hover:text-accent">
              {l.label}
            </a>
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="work" className="mx-auto max-w-[980px] scroll-mt-16 px-4 py-24 sm:px-8 lg:py-32">
      <div className="mb-3 flex items-center gap-4">
        <span className="shrink-0 text-[10.5px] font-semibold tracking-[0.2em] text-accent">03 — SELECTED WORK</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="h-px flex-1 bg-ink/25"
        />
      </div>
      <div className="border-t border-ink/20">
        {projects.map((p) => (
          <Row key={p.name} p={p} />
        ))}
      </div>
    </section>
  );
}
