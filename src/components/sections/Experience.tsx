import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DemoFrame } from "@/components/demos/DemoFrame";
import { demos } from "@/components/demos/registry";
import { experience } from "@/data/content";
import { ArrowUpRight } from "lucide-react";

const frameTitles: Record<string, { title: string; accent: "violet" | "cyan" }> = {
  smartnotes: { title: "smartnotes.genmeditech.com", accent: "violet" },
  medcodifier: { title: "medcodifier.genmeditech.com", accent: "cyan" },
};

export function Experience() {
  return (
    <section id="work" className="relative px-5 py-32 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel number="02" label="EXPERIENCE" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-12">
          <Reveal delay={0.05} className="md:col-span-7">
            <h2 className="display-tight text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05]">
              {experience.role} <span className="text-paper-dim">at</span>{" "}
              <span className="text-gradient">{experience.company}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute md:justify-end">
              <span className="text-paper">{experience.period}</span>
              <span className="text-paper-mute">·</span>
              <span>{experience.location}</span>
            </div>
            <p className="mt-4 text-paper-dim leading-relaxed md:text-right">
              {experience.summary}
            </p>
          </Reveal>
        </div>

        {/* highlights strip */}
        <Reveal delay={0.2}>
          <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3">
            {experience.highlights.map((h, i) => (
              <li
                key={i}
                className="glass rounded-lg p-4 text-[13px] leading-relaxed text-paper-dim"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-mute">
                  {String(i + 1).padStart(2, "0")} /
                </span>
                <p className="mt-1.5">{h}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* product showcases */}
        <div className="mt-16 space-y-20">
          {experience.products.map((p, idx) => {
            const Demo = demos[p.demo];
            const reverse = idx % 2 === 1;
            const meta = frameTitles[p.demo];
            return (
              <div
                key={p.slug}
                className={`grid grid-cols-1 items-center gap-10 md:gap-16 lg:grid-cols-12 ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal className="lg:col-span-5">
                  <div className="tag tag-accent">{p.kicker}</div>
                  <h3 className="display-tight mt-3 text-[clamp(1.75rem,3.5vw,2.5rem)]">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-paper-dim leading-relaxed">{p.blurb}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/8 bg-white/[0.02] px-2 py-1 font-mono text-[10.5px] text-paper-dim"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  {p.links && p.links.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-4">
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-dim hover:text-paper"
                        >
                          {l.label} · {new URL(l.href).host.replace(/^www\./, "")}
                          <ArrowUpRight
                            size={11}
                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </a>
                      ))}
                    </div>
                  )}
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-7">
                  <DemoFrame title={meta.title} accent={meta.accent}>
                    {Demo ? <Demo /> : null}
                  </DemoFrame>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
