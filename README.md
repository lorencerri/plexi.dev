<div align="center">
  <img src="public/logo.webp" width="88" alt="Plexi Development logo" />

  # Plexi Development

  ### A community of developers and students building open-source tools, one late-night commit at a time.

  [![Website](https://img.shields.io/website?url=https%3A%2F%2Fplexi.dev&label=plexi.dev&up_color=3b5bdb&up_message=online&down_color=red&down_message=offline)](https://plexi.dev)
  ![Remix](https://img.shields.io/badge/Remix-000000?style=flat&logo=remix&logoColor=white)
  ![Mantine](https://img.shields.io/badge/Mantine-339AF0?style=flat&logo=mantine&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
  ![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat&logo=vercel&logoColor=white)

  [plexi.dev](https://plexi.dev) &nbsp;•&nbsp;
  [Discord](https://discord.gg/plexidev) &nbsp;•&nbsp;
  [Twitter](https://twitter.com/plexidev) &nbsp;•&nbsp;
  [YouTube](https://youtube.com/c/truexpixels) &nbsp;•&nbsp;
  [Open Collective](https://opencollective.com/plexidev)
</div>

---

This repo is the source for **[plexi.dev](https://plexi.dev)** — the front door to Plexi Development, a small community of developers and students who build and maintain open-source tools together. If you've ever used `quick.db` in a Discord bot tutorial, you've met us.

The site itself is a single, mostly-static page: a hero, a scrollable list of the community's projects and socials, a team grid, and a project showcase — animated with scroll-driven reveals and a bit of parallax, because a dark theme with zero motion felt like a waste of a good accent color.

## What we build

| Project | What it does |
| --- | --- |
| [Quick.db](https://github.com/plexidev/quick.db) | A dead-simple key-value database wrapper over `better-sqlite3` / `promise-mysql`. Most people's first taste of a "real" database. |
| [QuickMongo](https://github.com/plexidev/quickmongo) | The same Quick.db syntax, backed by MongoDB instead. |
| [Guardian](https://github.com/lorencerri/discord-guardian) | A Discord bot that watches for moderation abuse and auto-revokes roles when limits are hit. |
| [Nora](https://github.com/Zelak312/nora_rename) | A CLI for batch-renaming files with regex, for when `mv` isn't enough. |
| [adaptive-ui](https://github.com/lorencerri/adaptive-ui) | The opinionated Mantine scaffolding kit that this very site is built on top of — see below. |

The full, up-to-date list (with who maintains what) lives on the site itself, in the scrollable list right under the hero.

## Built with

- **[Remix](https://remix.run)** (classic compiler, not Vite) for routing and SSR
- **[Mantine v7](https://mantine.dev)** for components, theming, and CSS variables
- **TypeScript** everywhere
- **[adaptive-ui](https://github.com/lorencerri/adaptive-ui)** — a personal Mantine scaffolding library, pulled in as a git submodule, that provides the header, footer, section headings, and the decorative dot-grid background
- Deployed on **Vercel**

> [!TIP]
> There's an easter egg hiding in the footer. Click the button. It regrets to inform you that yes, this is in fact an easter egg.

## Getting started

This repo depends on a **git submodule** ([adaptive-ui](https://github.com/lorencerri/adaptive-ui)), so clone it with `--recurse-submodules` or the header/footer/dots background won't exist:

```bash
git clone --recurse-submodules https://github.com/lorencerri/plexi.dev.git
cd plexi.dev
npm install
npm run dev
```

Already cloned without it? Pull the submodule in after the fact:

```bash
git submodule update --init --recursive
```

Requires **Node 18+**.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Remix dev server |
| `npm run build` | Production build |
| `npm start` | Serves the production build |
| `npm run typecheck` | Runs `tsc` with no emit |

## Project structure

```
app/
├── assets/avatars/       team headshots
├── components/
│   ├── adaptive-ui/      git submodule — Header, Footer, Heading, dots background, and (yes) a DOOM easter egg
│   ├── Hero.tsx          the "Welcome To Plexi Development" section
│   ├── List.tsx          the accordion of community links & projects
│   ├── UserGrid.tsx      the team grid
│   └── CardGrid.tsx      the project showcase cards
├── hooks/
│   ├── useRevealOnScroll.ts   fade/slide sections in as they enter the viewport
│   └── useScrollParallax.ts   exposes scroll position as a CSS variable for parallax
├── routes/_index/        the one and only route — this is a single-page site
├── global.css            theme-level overrides, scrollbar styling, skip link
└── root.tsx              app shell, pinned Mantine theme, meta tags
```

## Contributing

Bug reports, PRs, and "hey this component is a little bland" feedback are all welcome. The easiest way to get involved (or just say hi) is the [Discord server](https://discord.gg/plexidev) — that's where most of the actual project discussion happens before it ever hits a PR.

---

<div align="center">
  Made by the people in the team grid on <a href="https://plexi.dev">plexi.dev</a>, mostly at hours a sleep schedule would not approve of.
</div>
