import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { skills, education } from "@/data/content";

export function Stack() {
  return (
    <section id="stack" className="relative px-5 py-32 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel number="05" label="STACK" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-6 display-tight text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05]">
            Tools that make it{" "}
            <span className="display text-gradient">into production.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={0.05 + i * 0.04}>
              <div>
                <div className="flex items-baseline gap-3 border-b border-white/8 pb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-mute">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-mono text-[13px] uppercase tracking-[0.14em] text-paper">
                    {group.group}
                  </h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-white/8 bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-paper-dim transition-colors hover:border-white/15 hover:bg-white/[0.05] hover:text-paper"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* education card */}
        <Reveal delay={0.3}>
          <div className="mt-20 grid grid-cols-1 items-end gap-6 border-t border-white/8 pt-10 md:grid-cols-2">
            <div>
              <span className="tag">EDUCATION</span>
              <h3 className="display-tight mt-3 text-[clamp(1.5rem,3vw,2rem)] leading-tight">
                {education.school}
              </h3>
              <p className="mt-2 text-paper-dim">{education.degree}</p>
            </div>
            <div className="flex justify-start gap-6 md:justify-end">
              <Stat label="PERIOD" value={education.period} />
              <Stat label="FOCUS" value="Agentic AI · Cloud" accent />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-mute">
        {label}
      </div>
      <div
        className={`mt-1 font-mono text-[14px] ${
          accent ? "text-gradient" : "text-paper"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
