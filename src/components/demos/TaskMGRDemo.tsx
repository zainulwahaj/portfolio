"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const procs = [
  { pid: 1284, name: "node", cpu: 14.2, mem: 320 },
  { pid: 2199, name: "Code Helper", cpu: 8.6, mem: 512 },
  { pid: 411, name: "kernel_task", cpu: 5.4, mem: 88 },
  { pid: 7128, name: "Chrome", cpu: 3.2, mem: 1200 },
  { pid: 9023, name: "Spotify", cpu: 1.8, mem: 280 },
];

export function TaskMGRDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });

  return (
    <div ref={ref} className="grid h-full w-full grid-rows-[auto_1fr] bg-[#0a0a0f]">
      {/* top metrics */}
      <div className="grid grid-cols-3 border-b border-white/8">
        <Metric label="CPU" value="32%" pct={32} inView={inView} delay={0.2} />
        <Metric label="MEM" value="9.2 / 16 GB" pct={58} inView={inView} delay={0.35} />
        <Metric label="PROCS" value="284" pct={null} inView={inView} delay={0.5} />
      </div>

      {/* process table */}
      <div className="overflow-hidden">
        <div className="grid grid-cols-[60px_1fr_70px_70px] border-b border-white/8 px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-paper-mute">
          <span>PID</span>
          <span>Process</span>
          <span className="text-right">CPU%</span>
          <span className="text-right">MEM</span>
        </div>
        <div>
          {procs.map((p, i) => (
            <motion.div
              key={p.pid}
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.12 }}
              className="grid grid-cols-[60px_1fr_70px_70px] items-center border-b border-white/4 px-4 py-2 font-mono text-[11px] text-paper-dim hover:bg-white/[0.03]"
            >
              <span className="text-paper-mute">{p.pid}</span>
              <span className="text-paper">{p.name}</span>
              <div className="flex items-center justify-end gap-1.5">
                <motion.span
                  animate={inView ? { opacity: [0.6, 1, 0.6] } : {}}
                  transition={{ duration: 1.4 + i * 0.2, repeat: Infinity }}
                  className="h-1 w-6 rounded-full bg-violet-500/30"
                  style={{
                    width: `${Math.min(p.cpu * 3, 36)}px`,
                    background: `linear-gradient(90deg, #8b5cf6, #22d3ee)`,
                  }}
                />
                <span className="text-paper">{p.cpu.toFixed(1)}</span>
              </div>
              <span className="text-right text-paper-dim">{p.mem} MB</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.4 }}
        className="absolute bottom-4 right-4 flex gap-2"
      >
        <button className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-dim">
          Refresh
        </button>
        <button className="rounded-md border border-rose-400/30 bg-rose-500/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-rose-200 shadow-[0_0_18px_rgba(251,113,133,0.25)]">
          End Task
        </button>
      </motion.div>
    </div>
  );
}

function Metric({
  label,
  value,
  pct,
  inView,
  delay,
}: {
  label: string;
  value: string;
  pct: number | null;
  inView: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ delay }}
      className="border-r border-white/8 px-4 py-3 last:border-r-0"
    >
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-mute">
        {label}
      </div>
      <div className="mt-1 font-mono text-[15px] text-paper">{value}</div>
      {pct !== null && (
        <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/5">
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: `${pct}%` } : {}}
            transition={{ delay: delay + 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full bg-gradient-to-r from-amber-400 to-rose-400"
          />
        </div>
      )}
    </motion.div>
  );
}
