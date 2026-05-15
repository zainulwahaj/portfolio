import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function About() {
  return (
    <section id="about" className="relative px-5 py-32 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel number="01" label="ABOUT" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal delay={0.05}>
              <p className="display-tight text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.15] text-paper">
                I&apos;m a third-year AI student at COMSATS, and most of my time
                goes into shipping{" "}
                <span className="text-gradient">real AI products</span> at a
                healthcare SaaS — not just coursework.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-paper-dim leading-relaxed">
                I&apos;m comfortable across the stack — building the agent, training
                the model, writing the API, and standing up the AWS that runs
                them. I like taking a rough idea and turning it into something
                people can actually use.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={0.2}>
              <dl className="grid grid-cols-2 gap-y-6 border-l border-white/10 pl-8 font-mono text-[12px]">
                <div>
                  <dt className="text-paper-mute uppercase tracking-[0.18em] text-[10px]">Role</dt>
                  <dd className="mt-1 text-paper">Jr. AI Engineer</dd>
                </div>
                <div>
                  <dt className="text-paper-mute uppercase tracking-[0.18em] text-[10px]">Focus</dt>
                  <dd className="mt-1 text-paper">Agentic AI · Cloud</dd>
                </div>
                <div>
                  <dt className="text-paper-mute uppercase tracking-[0.18em] text-[10px]">Stack</dt>
                  <dd className="mt-1 text-paper">Python · TS · AWS</dd>
                </div>
                <div>
                  <dt className="text-paper-mute uppercase tracking-[0.18em] text-[10px]">Based</dt>
                  <dd className="mt-1 text-paper">Islamabad, PK</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
