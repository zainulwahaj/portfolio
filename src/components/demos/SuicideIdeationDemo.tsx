"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const tokens = [
  { t: "I", w: 0.05 },
  { t: "can&apos;t", w: 0.42 },
  { t: "keep", w: 0.51 },
  { t: "doing", w: 0.30 },
  { t: "this", w: 0.18 },
  { t: "anymore", w: 0.78 },
  { t: ".", w: 0.05 },
  { t: "Nothing", w: 0.62 },
  { t: "feels", w: 0.71 },
  { t: "real", w: 0.55 },
  { t: ".", w: 0.05 },
];

export function SuicideIdeationDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });

  return (
    <div ref={ref} className="grid h-full w-full grid-rows-[auto_1fr_auto] bg-[#070d11] p-5">
      <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-mute">
        <span className="text-paper">DistilBERT · 67M params</span>
        <span>r/SuicideWatch · 232K posts</span>
      </div>

      {/* tokenised text */}
      <div className="mt-5 flex flex-wrap items-baseline gap-y-2 font-mono text-[13px]">
        {tokens.map((tok, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 + i * 0.08 }}
            className="relative mx-[2px] inline-block px-1.5 py-0.5 text-paper-dim"
            style={{
              background: inView
                ? `rgba(34, 211, 238, ${tok.w * 0.35})`
                : "transparent",
            }}
            dangerouslySetInnerHTML={{ __html: tok.t }}
          />
        ))}
      </div>

      {/* attention bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.6 }}
        className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/5"
      >
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: "96.9%" } : {}}
          transition={{ delay: 1.9, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-gradient-to-r from-cyan-400 via-violet-500 to-rose-400"
        />
      </motion.div>

      {/* readout */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        <Stat label="Confidence" value="96.9%" inView={inView} delay={2.4} accent="cyan" />
        <Stat label="ROC-AUC" value="99.5%" inView={inView} delay={2.7} accent="violet" />
        <Stat label="Class" value="AT-RISK" inView={inView} delay={3.0} accent="rose" />
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  inView,
  delay,
  accent,
}: {
  label: string;
  value: string;
  inView: boolean;
  delay: number;
  accent: "cyan" | "violet" | "rose";
}) {
  const colors = {
    cyan: "text-cyan-300 border-cyan-400/20",
    violet: "text-violet-300 border-violet-400/20",
    rose: "text-rose-300 border-rose-400/20",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay }}
      className={`rounded-md border bg-white/[0.02] px-3 py-2 ${colors[accent]}`}
    >
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-mute">
        {label}
      </div>
      <div className={`mt-1 font-mono text-[15px] ${colors[accent].split(" ")[0]}`}>
        {value}
      </div>
    </motion.div>
  );
}
