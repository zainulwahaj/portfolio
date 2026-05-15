import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DemoFrame } from "@/components/demos/DemoFrame";
import { demos } from "@/components/demos/registry";
import { projects, type Project } from "@/data/content";
import { ArrowUpRight, Github } from "lucide-react";

const titleMap: Record<string, string> = {
  securevault: "vault.zain.dev",
  recipehub: "recipehub.zain.dev",
  suicide: "ideation-classifier · jupyter",
  phonewatch: "phonewatch · live camera",
  taskmgr: "TaskMGR · macOS",
};

const accentText: Record<Project["accent"], string> = {
  violet: "text-violet-300",
  cyan: "text-cyan-300",
  rose: "text-rose-300",
  amber: "text-amber-300",
  emerald: "text-emerald-300",
};

const accentBorder: Record<Project["accent"], string> = {
  violet: "border-violet-400/30",
  cyan: "border-cyan-400/30",
  rose: "border-rose-400/30",
  amber: "border-amber-400/30",
  emerald: "border-emerald-400/30",
};

const accentBg: Record<Project["accent"], string> = {
  violet: "bg-violet-400/10",
  cyan: "bg-cyan-400/10",
  rose: "bg-rose-400/10",
  amber: "bg-amber-400/10",
  emerald: "bg-emerald-400/10",
};

const accentDot: Record<Project["accent"], string> = {
  violet: "bg-violet-400",
  cyan: "bg-cyan-400",
  rose: "bg-rose-400",
  amber: "bg-amber-400",
  emerald: "bg-emerald-400",
};

export function Projects() {
  return (
    <section id="projects" className="relative px-5 py-32 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel number="03" label="SELECTED WORK" />
        </Reveal>

        <div className="mt-6 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <Reveal delay={0.05} className="md:col-span-8">
            <h2 className="display-tight text-[clamp(2.25rem,5.5vw,4rem)] leading-[1.02]">
              Side projects I&apos;ve actually{" "}
              <span className="display text-gradient">shipped</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper-mute md:text-right">
              {String(projects.length).padStart(2, "0")} projects · cryptography, ML, full-stack, native desktop
            </p>
          </Reveal>
        </div>

        <div className="mt-20 space-y-24 md:space-y-32">
          {projects.map((p, idx) => {
            const Demo = demos[p.demo];
            const reverse = idx % 2 === 1;
            const primary = p.links?.[0];
            const rest = p.links?.slice(1) ?? [];
            return (
              <article
                key={p.slug}
                className={`group/project grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* copy */}
                <Reveal className="lg:col-span-5">
                  {/* number + kicker */}
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-[40px] leading-none tracking-tight ${accentText[p.accent]}`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 max-w-[2.5rem] bg-white/10" />
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] ${accentBorder[p.accent]} ${accentBg[p.accent]} ${accentText[p.accent]}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${accentDot[p.accent]}`} />
                      {p.kicker}
                    </span>
                  </div>

                  <h3 className="display-tight mt-5 text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-paper-dim leading-relaxed">{p.blurb}</p>
                  <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-paper-mute">
                    {p.long}
                  </p>

                  {/* metrics — clean tiles */}
                  {p.metrics && (
                    <dl className="mt-6 grid grid-cols-3 overflow-hidden rounded-xl border border-white/8 bg-white/[0.015]">
                      {p.metrics.map((m, i) => (
                        <div
                          key={m.label}
                          className={`px-3 py-3.5 ${i > 0 ? "border-l border-white/8" : ""}`}
                        >
                          <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-paper-mute">
                            {m.label}
                          </dt>
                          <dd
                            className={`mt-1.5 font-mono text-[12.5px] leading-tight ${accentText[p.accent]}`}
                          >
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {/* stack chips */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/8 bg-white/[0.02] px-2 py-1 font-mono text-[10.5px] text-paper-dim transition-colors hover:border-white/20 hover:text-paper"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* CTA row */}
                  {(primary || rest.length > 0) && (
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      {primary && (
                        <a
                          href={primary.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`group/cta inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper transition-all hover:-translate-y-0.5 ${accentBorder[p.accent]} ${accentBg[p.accent]} hover:bg-white/[0.08]`}
                        >
                          {isGithub(primary.href) ? (
                            <Github size={13} />
                          ) : (
                            <span className={`h-1.5 w-1.5 rounded-full ${accentDot[p.accent]}`} />
                          )}
                          {primary.label}
                          <ArrowUpRight
                            size={12}
                            className="transition-transform group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                          />
                        </a>
                      )}
                      {rest.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/cta inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper-dim hover:text-paper"
                        >
                          {isGithub(l.href) ? <Github size={12} /> : null}
                          {l.label}
                          <ArrowUpRight
                            size={11}
                            className="transition-transform group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                          />
                        </a>
                      ))}
                    </div>
                  )}
                </Reveal>

                {/* demo */}
                <Reveal delay={0.1} className="lg:col-span-7">
                  <div className="transition-transform duration-500 ease-out group-hover/project:-translate-y-1">
                    <DemoFrame
                      title={titleMap[p.demo] ?? p.title}
                      accent={p.accent}
                      variant={
                        p.demo === "taskmgr" || p.demo === "phonewatch" ? "app" : "browser"
                      }
                    >
                      {Demo ? <Demo /> : null}
                    </DemoFrame>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function isGithub(href: string) {
  return /github\.com/i.test(href);
}
