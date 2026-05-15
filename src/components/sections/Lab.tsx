import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DemoFrame } from "@/components/demos/DemoFrame";
import { demos } from "@/components/demos/registry";
import { lab } from "@/data/content";
import { ArrowUpRight } from "lucide-react";

export function Lab() {
  return (
    <section id="lab" className="relative px-5 py-32 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel number="04" label="LAB / OTHER" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-6 display-tight text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
            <span className="text-paper-dim">Smaller experiments,</span>{" "}
            <span className="display text-gradient">CLIs &amp; agents.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* termview as featured lab demo */}
          <Reveal className="md:col-span-7">
            <DemoFrame title="termview · pip install termview" variant="terminal" accent="cyan">
              {(() => {
                const D = demos["termview"];
                return D ? <D /> : null;
              })()}
            </DemoFrame>
          </Reveal>

          <div className="md:col-span-5">
            <div className="grid gap-3">
              {lab.map((l, i) => (
                <Reveal key={l.slug} delay={0.1 + i * 0.08}>
                  <a
                    href={l.href ?? "#"}
                    target={l.href ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group block rounded-xl border border-white/8 bg-white/[0.02] p-5 transition-colors hover:border-white/15 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-mono text-[14px] text-paper">{l.title}</h3>
                      {l.href ? (
                        <ArrowUpRight
                          size={14}
                          className="text-paper-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper"
                        />
                      ) : (
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-mute">
                          WIP
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-paper-dim">
                      {l.blurb}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {l.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded border border-white/8 px-1.5 py-0.5 font-mono text-[10px] text-paper-mute"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
