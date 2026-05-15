"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/data/content";
import { ArrowUpRight, Download, Mail, Github, Linkedin, type LucideIcon } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative px-5 py-32 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionLabel number="06" label="CONTACT" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-8 display-tight text-[clamp(2.5rem,8vw,6rem)] leading-[0.95]">
            Have something{" "}
            <span className="display text-gradient">worth building</span>?
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper-dim">
            I&apos;m open to AI, full-stack and cloud roles — full-time or
            contract. If you&apos;re building something interesting, I&apos;d like
            to hear about it.
          </p>
        </Reveal>

        {/* primary email link */}
        <Reveal delay={0.2}>
          <a
            href={`mailto:${site.email}`}
            className="group mt-10 inline-flex items-center gap-3 border-b border-white/15 pb-1 font-serif text-[clamp(1.5rem,3.5vw,2.5rem)] italic text-paper transition-colors hover:border-paper hover:text-gradient"
          >
            {site.email}
            <ArrowUpRight
              size={28}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </Reveal>

        {/* links grid */}
        <Reveal delay={0.25}>
          <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
            <ContactLink
              href={`mailto:${site.email}`}
              label="Email"
              value="zainulwhaj4@…"
              Icon={Mail}
            />
            <ContactLink
              href={site.github}
              label="GitHub"
              value="zainulwahaj"
              Icon={Github}
              external
            />
            <ContactLink
              href={site.linkedin}
              label="LinkedIn"
              value="zain-ul-wahaj"
              Icon={Linkedin}
              external
            />
            <ContactLink
              href={site.cv}
              label="Resume"
              value="PDF · 2 pages"
              Icon={Download}
              download
            />
          </div>
        </Reveal>

        {/* footer */}
        <Reveal delay={0.4}>
          <div className="mt-24 flex flex-col items-start justify-between gap-3 border-t border-white/8 pt-8 font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-mute md:flex-row md:items-center">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <span>Built with Next.js · Framer Motion · ☕</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactLink({
  href,
  label,
  value,
  Icon,
  external,
  download,
}: {
  href: string;
  label: string;
  value: string;
  Icon: LucideIcon;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download ? true : undefined}
      className="group flex flex-col gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-4 transition-all hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.05]"
    >
      <div className="flex items-center justify-between">
        <Icon size={16} className="text-paper-dim group-hover:text-paper" />
        <ArrowUpRight
          size={14}
          className="text-paper-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper"
        />
      </div>
      <div>
        <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-paper-mute">
          {label}
        </div>
        <div className="mt-1 font-mono text-[12.5px] text-paper">{value}</div>
      </div>
    </a>
  );
}
