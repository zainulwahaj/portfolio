"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { site } from "@/data/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-center px-5 pb-24 pt-32 md:pb-32 md:pt-40"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* status pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] tracking-[0.18em]"
        >
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="text-paper-dim">AVAILABLE FOR</span>
          <span className="text-paper">AI / FULL-STACK ROLES</span>
        </motion.div>

        {/* headline */}
        <h1 className="mt-8 max-w-5xl text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.95] tracking-tight">
          <span className="block overflow-hidden pb-[0.05em]">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="display-tight inline-block"
            >
              I build
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.05em]">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="display inline-block text-gradient"
            >
              production AI
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.05em]">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="display-tight inline-block"
            >
              & the cloud it runs on.
            </motion.span>
          </span>
        </h1>

        {/* sub */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-2xl text-base leading-relaxed text-paper-dim md:text-lg"
        >
          I&apos;m Zain — an{" "}
          <span className="text-paper">{site.role}</span> at GenMediTech. I build
          LLM-driven agents, train models for real-world data, and own the AWS
          they run on.
        </motion.p>

        {/* meta row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute"
        >
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-paper-mute" />
            {site.location}
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-paper-mute" />
            BS Artificial Intelligence · COMSATS
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-paper-mute" />
            Open to remote
          </span>
        </motion.div>
      </div>

      {/* scroll cue — pinned to right edge so it never overlaps the meta row */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="pointer-events-auto absolute bottom-8 right-5 hidden flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-paper-mute hover:text-paper md:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  );
}
