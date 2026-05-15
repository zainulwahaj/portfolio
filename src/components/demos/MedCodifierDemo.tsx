"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const codes = [
  { code: "R51.9", desc: "Headache, unspecified", conf: 0.94, kind: "ICD-10" },
  { code: "R11.0", desc: "Nausea without vomiting", conf: 0.89, kind: "ICD-10" },
  { code: "99213", desc: "Office visit, established · Level 3", conf: 0.92, kind: "CPT" },
];

export function MedCodifierDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });

  return (
    <div ref={ref} className="grid h-full w-full grid-cols-[1fr_auto_1fr] gap-0 bg-[#0a0e10]">
      {/* left: note */}
      <div className="relative border-r border-white/8 p-5">
        <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-mute">
          Patient note
        </div>
        <p className="mt-3 text-[11.5px] leading-relaxed text-paper-dim">
          <span className="bg-violet-500/15 px-0.5 text-paper">Headache</span> ×3
          days,{" "}
          <span className="bg-violet-500/15 px-0.5 text-paper">mild nausea</span>.
          BP 128/82. Established patient,{" "}
          <span className="bg-cyan-400/15 px-0.5 text-paper">
            level-3 office visit
          </span>
          .
        </p>
      </div>

      {/* middle: agent graph */}
      <div className="relative grid h-full w-[120px] place-items-center px-2">
        <svg viewBox="0 0 100 220" className="h-full w-full">
          <defs>
            <linearGradient id="link" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {[40, 90, 140, 180].map((y, i) => (
            <g key={i}>
              <motion.line
                x1="10"
                y1={y}
                x2="90"
                y2={y}
                stroke="url(#link)"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.4 }}
              />
              <motion.circle
                cx="10"
                cy={y}
                r="3"
                fill="#8b5cf6"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.4, type: "spring" }}
              />
              <motion.circle
                cx="90"
                cy={y}
                r="3"
                fill="#22d3ee"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: 0.55 + i * 0.4, type: "spring" }}
              />
            </g>
          ))}
        </svg>
        <div className="absolute -bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.18em] text-paper-mute">
          LangGraph
        </div>
      </div>

      {/* right: codes + reimbursement */}
      <div className="relative p-5">
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-mute">
          <span className="text-paper">Extracted codes</span>
          <span className="text-cyan-300">Pinecone ▸</span>
        </div>

        <div className="mt-3 space-y-2">
          {codes.map((c, i) => (
            <motion.div
              key={c.code}
              initial={{ opacity: 0, x: 10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 1.8 + i * 0.45, duration: 0.45 }}
              className="rounded-md border border-white/8 bg-white/[0.02] p-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[10.5px]">
                  <span className="rounded bg-cyan-400/15 px-1 py-[1px] text-[9px] text-cyan-300">
                    {c.kind}
                  </span>
                  <span className="text-paper">{c.code}</span>
                </div>
                <span className="font-mono text-[10px] text-emerald-300">
                  {(c.conf * 100).toFixed(0)}%
                </span>
              </div>
              <p className="mt-1 text-[10.5px] text-paper-dim">{c.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 3.4, duration: 0.5 }}
          className="mt-3 flex items-center justify-between rounded-md border border-emerald-400/20 bg-emerald-500/5 px-3 py-2"
        >
          <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-dim">
            Est. reimbursement
          </span>
          <Counter target={184.50} inView={inView} delay={3.4} />
        </motion.div>
      </div>
    </div>
  );
}

function Counter({
  target,
  inView,
  delay,
}: {
  target: number;
  inView: boolean;
  delay: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 4 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6 }}
      className="font-mono text-[13px] text-emerald-300"
    >
      ${target.toFixed(2)}
    </motion.span>
  );
}
