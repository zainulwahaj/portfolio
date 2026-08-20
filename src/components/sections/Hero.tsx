"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { site } from "@/data/content";

const CRTMonitor = dynamic(() => import("@/components/three/CRTMonitor").then((m) => m.CRTMonitor), {
  ssr: false,
});

export function Hero() {
  const [phosphor] = useState<"green" | "amber">("green");

  return (
    <>
      <header
        id="top"
        className="mx-auto flex min-h-[100svh] max-w-[1340px] items-center px-4 pb-8 pt-28 sm:px-8 lg:pt-32"
      >
        <div className="flex w-full flex-wrap items-center gap-8 lg:gap-14">
          <div className="min-w-0 flex-[1.5] basis-[340px]">
            <div className="text-[11px] tracking-[0.22em] text-ink-dim">
              {site.name.toUpperCase()} — PORTFOLIO 2026
            </div>
            <h1 className="mt-4 font-display text-[15vw] font-extrabold uppercase leading-[0.92] tracking-[-0.03em] sm:text-7xl lg:text-8xl xl:text-[8.5rem]">
              <span className="block overflow-hidden pb-1">
                <span className="block animate-riseIn [animation-delay:.25s]">Zain-ul</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="block animate-riseIn [animation-delay:.4s]">
                  Wahaj<span className="text-accent">.</span>
                </span>
              </span>
            </h1>
            <div className="mt-4 text-[11px] font-semibold tracking-[0.18em] text-accent">
              AI ENGINEER — LLM SYSTEMS · AGENTIC PIPELINES · AWS
            </div>
            <p className="mt-4 max-w-[46ch] text-sm leading-[1.8] text-ink-dim">
              Jr. AI Engineer at GenMediTech, where I build LLM agents and the AWS infrastructure
              that runs them. BS in Artificial Intelligence at COMSATS University, Islamabad.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#work"
                className="bg-ink px-5 py-3 text-[11px] font-semibold tracking-[0.16em] text-paper transition-colors hover:bg-accent"
              >
                VIEW WORK ↓
              </a>
              <a
                href={`mailto:${site.email}`}
                className="border border-ink px-5 py-3 text-[11px] font-semibold tracking-[0.16em] transition-colors hover:bg-ink hover:text-paper"
              >
                GET IN TOUCH
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-[10px] tracking-[0.16em] text-ink-dim">
              <span><span className="text-accent">●</span> OPEN TO OPPORTUNITIES</span>
              <a href={site.github} target="_blank" rel="noopener" className="hover:text-accent">GITHUB ↗</a>
              <a href={site.linkedin} target="_blank" rel="noopener" className="hover:text-accent">LINKEDIN ↗</a>
            </div>
          </div>
          <div className="min-w-0 flex-1 basis-[300px]">
            <div className="h-[360px] sm:h-[54vh] sm:max-h-[560px]">
              <CRTMonitor phosphor={phosphor} />
            </div>
            <div className="mt-2 flex justify-between text-[9px] tracking-[0.24em] text-ink-dim">
              <span>ZW/TERM — MODEL 001</span>
              <span>DRAG TO ROTATE</span>
            </div>
          </div>
        </div>
      </header>

      <div className="overflow-hidden bg-ink text-paper">
        <div className="flex whitespace-nowrap py-2.5 text-[11px] tracking-[0.26em]">
          <div className="marquee-track flex shrink-0">
            <span className="pr-12">
              SYED ZAIN-UL-WAHAJ — AI ENGINEER — LLM SYSTEMS — AGENTIC PIPELINES — AWS INFRASTRUCTURE — OPEN TO OPPORTUNITIES —&nbsp;
            </span>
            <span className="pr-12">
              SYED ZAIN-UL-WAHAJ — AI ENGINEER — LLM SYSTEMS — AGENTIC PIPELINES — AWS INFRASTRUCTURE — OPEN TO OPPORTUNITIES —&nbsp;
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
