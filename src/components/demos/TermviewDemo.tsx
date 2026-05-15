"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// Build an ASCII-art-ish character grid that animates a "loading image"
const COLS = 36;
const ROWS = 14;
const palette = ["▁", "▂", "▃", "▅", "▆", "█"];

function gen(seed: number) {
  return Array.from({ length: ROWS }).map((_, y) =>
    Array.from({ length: COLS }).map((_, x) => {
      const dx = x - COLS / 2;
      const dy = y - ROWS / 2;
      const r = Math.sqrt(dx * dx + dy * dy) / 8;
      const v = (Math.sin(r * 3 - seed) + 1) / 2;
      return palette[Math.floor(v * (palette.length - 1))];
    })
  );
}

export function TermviewDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });
  const frame = gen(2.5);

  return (
    <div ref={ref} className="relative h-full w-full bg-[#06060a] p-4 font-mono">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-paper-mute">
        <span className="text-emerald-300">$</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
        >
          tv photo.jpg --renderer block
        </motion.span>
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          className="inline-block h-2.5 w-[6px] bg-paper align-middle"
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="mt-3 select-none whitespace-pre text-center text-[10px] leading-[10px] tracking-[1px]"
        style={{
          fontFamily: "var(--font-mono)",
          background:
            "linear-gradient(135deg, #8b5cf6, #22d3ee 40%, #fb7185 80%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {frame.map((row, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.7 + i * 0.04 }}
          >
            {row.join("")}
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.6 }}
        className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-paper-mute"
      >
        <span>renderer: block · 256-color</span>
        <span>↑↓ seek · q quit</span>
      </motion.div>
    </div>
  );
}
