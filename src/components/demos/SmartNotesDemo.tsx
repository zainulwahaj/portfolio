"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mic } from "lucide-react";

const transcript = [
  "Patient reports persistent headache for three days,",
  "worse in the morning, accompanied by mild nausea.",
  "BP 128/82, no fever. No prior history of migraine.",
];

const soap = {
  S: "Persistent headache × 3 days, morning predominance, mild nausea.",
  O: "BP 128/82 · HR 76 · T 98.4 °F · neuro exam non-focal.",
  A: "Likely tension-type headache; rule out 2° causes.",
  P: "Ibuprofen 400 mg q6h, hydration, return in 1 wk.",
};

export function SmartNotesDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });

  return (
    <div ref={ref} className="grid h-full w-full grid-cols-2 bg-[#0a0d12]">
      {/* left: mic + transcript */}
      <div className="relative border-r border-white/8 p-5">
        <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-mute">
          <motion.div
            animate={inView ? { scale: [1, 1.15, 1] } : {}}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="grid h-7 w-7 place-items-center rounded-full bg-rose-500/15 text-rose-300"
          >
            <Mic size={13} />
          </motion.div>
          <span className="text-paper">Live transcription</span>
        </div>

        {/* waveform */}
        <div className="mt-3 flex h-6 items-center gap-[2px]">
          {Array.from({ length: 32 }).map((_, i) => (
            <motion.span
              key={i}
              className="w-[3px] rounded-full bg-gradient-to-t from-violet-500/60 to-cyan-300/80"
              animate={
                inView
                  ? {
                      height: [
                        "20%",
                        `${30 + Math.sin(i) * 30 + 30}%`,
                        "20%",
                      ],
                    }
                  : {}
              }
              transition={{
                duration: 0.9 + (i % 5) * 0.1,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.04,
              }}
            />
          ))}
        </div>

        <div className="mt-5 space-y-1.5 text-[12px] leading-relaxed text-paper-dim">
          {transcript.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 + i * 0.9, duration: 0.4 }}
            >
              {line}
            </motion.p>
          ))}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block h-3 w-[6px] bg-paper align-middle"
          />
        </div>
      </div>

      {/* right: SOAP note */}
      <div className="relative p-5">
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-mute">
          <span className="text-paper">SOAP note · GPT-4o</span>
          <motion.span
            animate={inView ? { opacity: [0.5, 1, 0.5] } : {}}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="text-violet-300"
          >
            ● generating
          </motion.span>
        </div>

        <div className="mt-3 space-y-2.5">
          {(["S", "O", "A", "P"] as const).map((k, i) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 3 + i * 0.5, duration: 0.5 }}
              className="grid grid-cols-[18px_1fr] gap-2.5 rounded-md border border-white/8 bg-white/[0.02] p-2.5"
            >
              <span className="grid h-[18px] w-[18px] place-items-center rounded bg-violet-500/15 font-mono text-[10px] font-bold text-violet-300">
                {k}
              </span>
              <p className="text-[11.5px] leading-snug text-paper-dim">{soap[k]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
