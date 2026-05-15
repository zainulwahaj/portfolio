# zain-portfolio

Personal portfolio site for Syed Zain-ul-Wahaj — AI Engineer.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lenis** smooth scroll. Coded animated demos in place of screen-captured videos.

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Build

```bash
pnpm build
pnpm start
```

## Deploy (Vercel)

```bash
npx vercel
```

Or connect the repo at <https://vercel.com/new> — zero config required.

## Structure

```
src/
├── app/
│   ├── layout.tsx              # fonts, smooth scroll, cursor glow
│   ├── page.tsx                # single-page composition
│   ├── globals.css             # design tokens
│   └── opengraph-image.tsx     # auto-generated OG card
├── components/
│   ├── layout/                 # Nav, Background, SmoothScroll, CursorGlow
│   ├── sections/               # Hero, About, Experience, Projects, Lab, Stack, Contact
│   ├── demos/                  # 8 coded animated demos + DemoFrame + registry
│   └── ui/                     # Reveal, SectionLabel
└── data/content.ts             # all site copy
```

## Editing content

All copy lives in `src/data/content.ts` — projects, skills, experience, education,
contact info. Update there and everything propagates.

## Adding a new project

1. Add an entry to `projects` in `src/data/content.ts`.
2. Create a new demo component in `src/components/demos/`.
3. Register it in `src/components/demos/registry.tsx` under the `demo` key you used.
