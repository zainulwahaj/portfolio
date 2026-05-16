"use client";

import { useEffect, useRef } from "react";

const CHARS =
  " .'`^\":;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

export function Hero() {
  const sphereRef = useRef<HTMLPreElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const latRef = useRef<HTMLSpanElement | null>(null);
  const tokRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = sphereRef.current;
    const section = sectionRef.current;
    if (!el || !section) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    let cols = isMobile ? 44 : 60;
    let rows = isMobile ? 22 : 30;

    const fit = () => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const fs = parseFloat(cs.fontSize) || 13;
      const cellW = fs * 0.62;
      const cellH = fs * 0.95;
      const maxCols = isMobile ? 50 : 70;
      const maxRows = isMobile ? 26 : 36;
      cols = Math.min(
        maxCols,
        Math.max(isMobile ? 32 : 40, Math.floor(r.width / cellW)),
      );
      rows = Math.min(
        maxRows,
        Math.max(isMobile ? 18 : 22, Math.floor(r.height / cellH)),
      );
    };
    fit();

    let resizeRaf = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(fit);
    };
    window.addEventListener("resize", onResize);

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
    if (!isMobile) {
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
    }

    // Pause when off-screen
    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" },
    );
    io.observe(section);

    // Pause when tab hidden
    const onVisibility = () => {
      // no-op; rAF naturally throttles when hidden
    };
    document.addEventListener("visibilitychange", onVisibility);

    let raf = 0;
    let last = 0;
    // Lower target framerate on mobile / overall — ASCII doesn't need 60fps
    const frameInterval = isMobile ? 1000 / 22 : 1000 / 30;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      if (now - last < frameInterval) return;
      last = now;

      speed += (targetSpeed - speed) * 0.05;
      const tiltTarget = -0.35 + (my - 0.5) * 0.7;
      tiltX += (tiltTarget - tiltX) * 0.05;
      t += 0.03 * speed; // step bumped a touch to keep motion smooth at lower fps

      const aspect = 0.5;
      const cx = cols / 2;
      const cy = rows / 2;
      const R = Math.min(cols, rows / aspect) * 0.46;
      const Rsq = R * R;
      const invR = 1 / R;
      const edgeBand = R * 0.12;

      const cosY = Math.cos(t);
      const sinY = Math.sin(t);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cosZ = Math.cos(t * 0.08);
      const sinZ = Math.sin(t * 0.08);

      // light vector (normalized once)
      const lx = 0.55,
        ly = -0.5,
        lz = 0.72;
      const invLL = 1 / Math.sqrt(lx * lx + ly * ly + lz * lz);
      const lxN = lx * invLL;
      const lyN = ly * invLL;
      const lzN = lz * invLL;

      const charsLast = CHARS.length - 1;

      let out = "";
      for (let y = 0; y < rows; y++) {
        const dy = (y - cy) / aspect;
        const dySq = dy * dy;
        for (let x = 0; x < cols; x++) {
          const dx = x - cx;
          const distSq = dx * dx + dySq;
          if (distSq > Rsq) {
            out += " ";
            continue;
          }
          const dist = Math.sqrt(distSq);
          const nx = dx * invR;
          const ny = dy * invR;
          const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));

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

          const dot = wx * lxN + wy * lyN + wz * lzN;
          const shade = dot < 0 ? 0 : dot > 0.999 ? 0.999 : dot * 0.92 + 0.08;
          const edge = (R - dist) / edgeBand;
          const final = shade * (0.35 + 0.65 * (edge > 1 ? 1 : edge));
          out += CHARS[(final * charsLast) | 0];
        }
        out += "\n";
      }
      el.textContent = out;
    };

    if (reduceMotion) {
      // render a single static frame and stop
      frame(performance.now());
    } else {
      raf = requestAnimationFrame(frame);
    }

    // Readouts: direct DOM updates (no React re-renders)
    let latBase = 142;
    let tokBase = 1.2;
    const readoutInt = window.setInterval(() => {
      if (!visible) return;
      const v = latBase + Math.round((Math.random() - 0.5) * 18);
      if (latRef.current) latRef.current.textContent = v + "ms";
      tokBase += Math.random() * 0.003;
      if (tokRef.current) tokRef.current.textContent = tokBase.toFixed(2) + "M";
    }, 1800);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener("resize", onResize);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
      window.clearInterval(readoutInt);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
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
      <div className="mx-auto grid min-h-[100svh] max-w-[1480px] items-center gap-10 px-5 pb-16 pt-[112px] sm:px-7 md:grid-cols-[1.05fr_0.95fr] md:gap-[60px] md:px-16 md:pt-[132px]">
        {/* LEFT */}
        <div className="relative">
          {/* eyebrow */}
          <div className="mb-7 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-[#6b6a66] md:mb-9">
            <span className="relative inline-block h-[7px] w-[7px]">
              <span className="absolute inset-0 rounded-full bg-[#8ee7a8]" />
              <span className="absolute inset-0 animate-[heroPulse_1.8s_ease-out_infinite] rounded-full bg-[#8ee7a8] opacity-60" />
            </span>
            <span>Available — AI / Full-stack</span>
            <span className="hidden h-px w-[18px] bg-[#34343a] sm:inline-block" />
            <span className="hidden sm:inline">Q3 &rsquo;26</span>
          </div>

          {/* title */}
          <h1 className="font-serif text-[clamp(44px,7.2vw,112px)] font-normal leading-[0.98] tracking-[-0.025em] text-[#f2f0ea] md:leading-[0.96]">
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
          <p className="mt-7 max-w-[520px] text-[14px] font-normal leading-[1.65] text-[#b9b7b0] md:mt-9 md:text-[15px]">
            I&rsquo;m <span className="text-[#f2f0ea]">Zain</span> — a Junior AI
            Engineer at <span className="text-[#f2f0ea]">GenMediTech</span>{" "}
            shipping LLM applications, full-stack products, and AWS model
            workflows. From prompt to production, with an eye for craft.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-11">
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
          <div className="mt-10 flex max-w-[580px] flex-wrap gap-x-7 gap-y-4 border-t border-white/[0.07] pt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b6a66] md:mt-14 md:gap-x-9">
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
          className="relative mx-auto aspect-square w-full max-w-[360px] sm:max-w-[440px] md:max-w-[560px] md:justify-self-end"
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
            className="absolute inset-0 m-0 flex select-none items-center justify-center whitespace-pre p-0 font-mono text-[11px] leading-[0.95] text-[#f2f0ea] md:text-[13px]"
            style={{
              letterSpacing: "0.5px",
              textShadow: "0 0 14px rgba(201,160,255,0.18)",
              contain: "strict",
            }}
          />

          {/* brackets */}
          <span className="absolute left-0 top-[22px] h-3.5 w-3.5 border-l border-t border-[#34343a]" />
          <span className="absolute right-0 top-[22px] h-3.5 w-3.5 border-r border-t border-[#34343a]" />
          <span className="absolute bottom-[22px] left-0 h-3.5 w-3.5 border-b border-l border-[#34343a]" />
          <span className="absolute bottom-[22px] right-0 h-3.5 w-3.5 border-b border-r border-[#34343a]" />

          {/* HUD */}
          <div className="pointer-events-none absolute inset-0 font-mono text-[9px] uppercase tracking-[0.22em] text-[#6b6a66] md:text-[10px]">
            <div className="absolute left-0 top-1.5 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 animate-[heroBlink_1.6s_ease-in-out_infinite] rounded-full bg-[#8ee7a8] shadow-[0_0_8px_#8ee7a8]" />
              <span>
                SYS · <b className="font-normal text-[#f2f0ea]">NEURAL CORE</b>
              </span>
            </div>
            <div className="absolute right-0 top-1.5 hidden items-center gap-2.5 sm:flex">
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
            <div className="absolute bottom-1.5 right-0 hidden items-center gap-2.5 sm:flex">
              <span>GMT +5</span>
            </div>
          </div>

          {/* readout */}
          <div className="absolute -bottom-11 left-0 right-0 flex items-center justify-between gap-3 px-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#6b6a66] md:text-[10px]">
            <span className="hidden sm:inline">
              MODEL
              <b className="ml-1.5 font-normal text-[#f2f0ea]">GPT-5 / CLAUDE</b>
            </span>
            <span>
              LATENCY
              <b
                ref={latRef}
                className="ml-1.5 font-normal text-[#f2f0ea]"
              >
                142ms
              </b>
            </span>
            <span>
              TOKENS
              <b
                ref={tokRef}
                className="ml-1.5 font-normal text-[#f2f0ea]"
              >
                1.20M
              </b>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
