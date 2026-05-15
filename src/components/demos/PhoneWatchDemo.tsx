"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function PhoneWatchDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });

  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden bg-[#070b09]">
      {/* "camera" scene — abstract person silhouette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1815] via-[#091210] to-[#070b09]" />
      <div className="absolute inset-0 bg-grid-fine opacity-30" />

      {/* person silhouette */}
      <svg
        viewBox="0 0 400 250"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="p" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(167,243,208,0.18)" />
            <stop offset="100%" stopColor="rgba(167,243,208,0)" />
          </radialGradient>
        </defs>
        {/* shoulder + head */}
        <ellipse cx="200" cy="240" rx="120" ry="55" fill="rgba(255,255,255,0.06)" />
        <circle cx="200" cy="135" r="42" fill="rgba(255,255,255,0.08)" />
        {/* arm holding phone */}
        <path
          d="M 158 200 Q 130 170 138 130 L 168 140 Q 178 175 198 210 Z"
          fill="rgba(255,255,255,0.07)"
        />
        <circle cx="200" cy="135" r="60" fill="url(#p)" />
      </svg>

      {/* phone rect */}
      <div className="absolute left-[32%] top-[40%] h-[42px] w-[24px] rounded-[4px] border border-white/20 bg-white/10" />

      {/* bounding boxes */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.6, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-[28%] top-[36%] h-[58px] w-[42px] border-2 border-emerald-400"
      >
        <div className="absolute -top-5 left-0 whitespace-nowrap rounded-sm bg-emerald-400 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#06120f]">
          phone · 0.94
        </div>
        <Corner pos="tl" />
        <Corner pos="tr" />
        <Corner pos="bl" />
        <Corner pos="br" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.45 }}
        className="absolute left-[26%] top-[20%] h-[64%] w-[48%] border-2 border-cyan-300/80"
      >
        <div className="absolute -top-5 left-0 whitespace-nowrap rounded-sm bg-cyan-300 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#06121a]">
          person · 0.97
        </div>
      </motion.div>

      {/* alert pill */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.1 }}
        className="absolute right-4 top-4 flex items-center gap-2 rounded-md border border-rose-400/30 bg-rose-500/15 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.12em] text-rose-200 backdrop-blur"
      >
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="h-1.5 w-1.5 rounded-full bg-rose-400"
        />
        PHONE USAGE DETECTED
      </motion.div>

      {/* stats strip */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/8 bg-ink/60 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-mute backdrop-blur">
        <span>YOLOv8n · fine-tuned</span>
        <span>
          <span className="text-emerald-300">●</span> 28 fps
        </span>
        <span>mAP@50 · 72.4%</span>
      </div>
    </div>
  );
}

function Corner({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const map: Record<typeof pos, string> = {
    tl: "-left-[3px] -top-[3px] border-l-2 border-t-2",
    tr: "-right-[3px] -top-[3px] border-r-2 border-t-2",
    bl: "-left-[3px] -bottom-[3px] border-l-2 border-b-2",
    br: "-right-[3px] -bottom-[3px] border-r-2 border-b-2",
  };
  return <span className={`absolute h-2 w-2 border-emerald-400 ${map[pos]}`} />;
}
