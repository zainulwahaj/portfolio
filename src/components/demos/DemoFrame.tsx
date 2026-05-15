"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function DemoFrame({
  title,
  variant = "browser",
  children,
  className,
  accent = "violet",
}: {
  title: string;
  variant?: "browser" | "app" | "terminal";
  children: ReactNode;
  className?: string;
  accent?: "violet" | "cyan" | "rose" | "amber" | "emerald";
}) {
  const accentMap = {
    violet: "from-violet-500/30 via-fuchsia-500/10",
    cyan: "from-cyan-400/30 via-sky-500/10",
    rose: "from-rose-400/30 via-pink-500/10",
    amber: "from-amber-400/30 via-orange-500/10",
    emerald: "from-emerald-400/30 via-teal-500/10",
  };

  return (
    <div className={cn("relative", className)}>
      {/* glow */}
      <div
        aria-hidden
        className={cn(
          "absolute -inset-x-8 -inset-y-4 -z-10 rounded-[28px] bg-gradient-to-br to-transparent opacity-60 blur-2xl",
          accentMap[accent]
        )}
      />
      <div className="overflow-hidden rounded-2xl border border-white/12 bg-ink-50/80 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md">
        <div className="flex items-center gap-3 border-b border-white/8 bg-ink-100/70 px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          {variant === "browser" && (
            <div className="ml-2 flex-1">
              <div className="mx-auto max-w-md truncate rounded-md border border-white/6 bg-ink/50 px-3 py-1 text-center font-mono text-[10.5px] text-paper-mute">
                {title}
              </div>
            </div>
          )}
          {variant === "terminal" && (
            <div className="ml-2 font-mono text-[10.5px] text-paper-mute">{title}</div>
          )}
          {variant === "app" && (
            <div className="ml-2 font-mono text-[10.5px] text-paper-mute">{title}</div>
          )}
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-mute">
            LIVE
          </div>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
