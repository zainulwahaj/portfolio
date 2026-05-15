"use client";

import { useEffect, useRef, useState } from "react";

const CHARS =
  " .'`^\":;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

export function Hero() {
  const sphereRef = useRef<HTMLPreElement | null>(null);
  const [lat, setLat] = useState("142ms");
  const [tok, setTok] = useState("1.20M");

  useEffect(() => {
    const el = sphereRef.current;
    if (!el) return;

    let cols = 60;
    let rows = 30;

    const fit = () => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const fs = parseFloat(cs.fontSize) || 13;
      const cellW = fs * 0.62;
      const cellH = fs * 0.95;
      cols = Math.max(40, Math.floor(r.width / cellW));
      rows = Math.max(22, Math.floor(r.height / cellH));
    };
    fit();
    window.addEventListener("resize", fit);

    let t = 0;
    let mx = 0.5;
    let my = 0.5;
    let targetSpeed = 1;
    let speed = 1;
    let tiltX = -0.35;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width;
      my = (e.clientY - r.top) / r.height;
      targetSpeed = 1.8;
    };
    const onLeave = () => {
      targetSpeed = 1;
      mx = 0.5;
      my = 0.5;
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    let raf = 0;
    const frame = () => {
      speed += (targetSpeed - speed) * 0.05;
      const tiltTarget = -0.35 + (my - 0.5) * 0.7;
      tiltX += (tiltTarget - tiltX) * 0.05;
      t += 0.018 * speed;

      const aspect = 0.5;
      const cx = cols / 2;
      const cy = rows / 2;
      const R = Math.min(cols, rows / aspect) * 0.46;

      const cosY = Math.cos(t);
      const sinY = Math.sin(t);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cosZ = Math.cos(t * 0.08);
      const sinZ = Math.sin(t * 0.08);

      let out = "";
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const dx = x - cx;
          const dy = (y - cy) / aspect;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > R) {
            out += " ";
            continue;
          }
          let nx = dx / R;
          let ny = dy / R;
          let nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));

          let wx = nx * cosY + nz * sinY;
          let wz = -nx * sinY + nz * cosY;
          let wy = ny;

          const ty = wy * cosX - wz * sinX;
          const tz = wy * sinX + wz * cosX;
          wy = ty;
          wz = tz;

          const rx = wx * cosZ - wy * sinZ;
          const ry = wx * sinZ + wy * cosZ;
          wx = rx;
          wy = ry;

          const lx = 0.55,
            ly = -0.5,
            lz = 0.72;
          const ll = Math.sqrt(lx * lx + ly * ly + lz * lz);
          const dot = (wx * lx + wy * ly + wz * lz) / ll;
          const shade = Math.max(0, Math.min(0.999, dot * 0.92 + 0.08));
          const edge = Math.min(1, (R - dist) / (R * 0.12));
          const final = shade * (0.35 + 0.65 * edge);
          const idx = Math.floor(final * (CHARS.length - 1));
          out += CHARS[idx];
        }
        out += "\n";
      }
      el.textContent = out;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    let latBase = 142;
    let tokBase = 1.2;
    const readoutInt = window.setInterval(() => {
      const v = latBase + Math.round((Math.random() - 0.5) * 18);
      setLat(v + "ms");
      tokBase += Math.random() * 0.003;
      setTok(tokBase.toFixed(2) + "M");
    }, 1400);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      window.clearInterval(readoutInt);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh]"
    >
      {/* local backdrop to match the calm hero look */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(900px 600px at 78% 50%, rgba(201,160,255,0.06), transparent 60%), #0a0a0c",
        }}
      />
      <div className="mx-auto grid min-h-[100svh] max-w-[1480px] items-center gap-10 px-7 pb-16 pt-[132px] md:grid-cols-[1.05fr_0.95fr] md:gap-[60px] md:px-16">
      {/* LEFT */}
      <div className="relative">
        {/* eyebrow */}
        <div className="mb-9 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-[#6b6a66]">
          <span className="relative inline-block h-[7px] w-[7px]">
            <span className="absolute inset-0 rounded-full bg-[#8ee7a8]" />
            <span className="absolute inset-0 animate-[heroPulse_1.8s_ease-out_infinite] rounded-full bg-[#8ee7a8] opacity-60" />
          </span>
          <span>Available — AI / Full-stack</span>
          <span className="h-px w-[18px] bg-[#34343a]" />
          <span>Q3 &rsquo;26</span>
        </div>

        {/* title */}
        <h1 className="font-serif text-[clamp(56px,7.2vw,112px)] font-normal leading-[0.96] tracking-[-0.025em] text-[#f2f0ea]">
          <span className="block overflow-hidden">
            <span className="inline-block animate-[heroRise_1.1s_cubic-bezier(.2,.7,.1,1)_both]">
              Building
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="inline-block animate-[heroRise_1.1s_cubic-bezier(.2,.7,.1,1)_both] [animation-delay:.12s]">
              <em className="italic text-[#c9a0ff]">intelligent</em> systems
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="inline-block animate-[heroRise_1.1s_cubic-bezier(.2,.7,.1,1)_both] [animation-delay:.24s]">
              for the web.
            </span>
          </span>
        </h1>

        {/* lede */}
        <p className="mt-9 max-w-[520px] text-[15px] font-normal leading-[1.65] text-[#b9b7b0]">
          I&rsquo;m <span className="text-[#f2f0ea]">Zain</span> — a Junior AI
          Engineer at <span className="text-[#f2f0ea]">GenMediTech</span>{" "}
          shipping LLM applications, full-stack products, and AWS model
          workflows. From prompt to production, with an eye for craft.
        </p>

        {/* CTAs */}
        <div className="mt-11 flex items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-3.5 rounded-full bg-[#f2f0ea] px-[22px] py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#0a0a0c] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(201,160,255,0.18)]"
          >
            View Projects
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-3 w-3"
            >
              <path d="M5 12h14m0 0l-5-5m5 5l-5 5" />
            </svg>
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 px-3.5 py-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#b9b7b0] transition-colors hover:text-[#f2f0ea]"
          >
            Get in touch
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* meta */}
        <div className="mt-14 flex max-w-[580px] flex-wrap gap-x-9 gap-y-4 border-t border-white/[0.07] pt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b6a66]">
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] text-[#34343a]">Based</span>
            <span className="text-[#b9b7b0]">Islamabad, PK</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] text-[#34343a]">Education</span>
            <span className="text-[#b9b7b0]">BS AI · COMSATS</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] text-[#34343a]">Working</span>
            <span className="text-[#b9b7b0]">Remote / Hybrid</span>
          </div>
        </div>
      </div>

      {/* RIGHT — ASCII sphere */}
      <div
        aria-hidden
        className="relative aspect-square w-full max-w-[560px] justify-self-end"
      >
        {/* glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(201,160,255,0.16), rgba(201,160,255,0.04) 32%, transparent 60%)",
          }}
        />
        {/* rings */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 animate-[heroRing_32s_linear_infinite] rounded-full border border-dashed border-white/[0.05]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 animate-[heroRing_48s_linear_infinite_reverse] rounded-full border border-solid border-white/[0.04]" />

        {/* sphere */}
        <pre
          ref={sphereRef}
          className="absolute inset-0 m-0 flex select-none items-center justify-center whitespace-pre p-0 font-mono text-[13px] leading-[0.95] text-[#f2f0ea]"
          style={{
            letterSpacing: "0.5px",
            textShadow: "0 0 14px rgba(201,160,255,0.18)",
          }}
        />

        {/* brackets */}
        <span className="absolute left-0 top-[22px] h-3.5 w-3.5 border-l border-t border-[#34343a]" />
        <span className="absolute right-0 top-[22px] h-3.5 w-3.5 border-r border-t border-[#34343a]" />
        <span className="absolute bottom-[22px] left-0 h-3.5 w-3.5 border-b border-l border-[#34343a]" />
        <span className="absolute bottom-[22px] right-0 h-3.5 w-3.5 border-b border-r border-[#34343a]" />

        {/* HUD */}
        <div className="pointer-events-none absolute inset-0 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b6a66]">
          <div className="absolute left-0 top-1.5 flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 animate-[heroBlink_1.6s_ease-in-out_infinite] rounded-full bg-[#8ee7a8] shadow-[0_0_8px_#8ee7a8]" />
            <span>
              SYS · <b className="font-normal text-[#f2f0ea]">NEURAL CORE</b>
            </span>
          </div>
          <div className="absolute right-0 top-1.5 flex items-center gap-2.5">
            <span>v 2.1.0</span>
            <span className="h-px w-2 bg-[#34343a]" />
            <span>ONLINE</span>
          </div>
          <div className="absolute bottom-1.5 left-0 flex items-center gap-2.5">
            <span>
              LAT <b className="font-normal text-[#f2f0ea]">33.68</b>
            </span>
            <span>·</span>
            <span>
              LON <b className="font-normal text-[#f2f0ea]">73.04</b>
            </span>
          </div>
          <div className="absolute bottom-1.5 right-0 flex items-center gap-2.5">
            <span>GMT +5</span>
          </div>
        </div>

        {/* readout */}
        <div className="absolute -bottom-11 left-0 right-0 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b6a66]">
          <span>
            MODEL
            <b className="ml-1.5 font-normal text-[#f2f0ea]">GPT-5 / CLAUDE</b>
          </span>
          <span>
            LATENCY
            <b className="ml-1.5 font-normal text-[#f2f0ea]">{lat}</b>
          </span>
          <span>
            TOKENS
            <b className="ml-1.5 font-normal text-[#f2f0ea]">{tok}</b>
          </span>
        </div>
      </div>
      </div>
    </section>
  );
}
