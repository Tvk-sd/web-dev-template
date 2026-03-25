# Web Dev Template

A personal baseline for web projects — prototypes, MVPs, landing pages, and full web apps. Built on Astro for file-based routing and component layouts, with Alpine.js for interactivity and Tailwind CSS for styling.

## Stack

| Layer | Tool | Notes |
|---|---|---|
| Framework | Astro | File-based routing, component layouts, static output |
| Styling | Tailwind CSS v4 | Utility-first, no custom CSS files |
| Interactivity | Alpine.js | JS behaviour in HTML attributes |
| Icons | Lucide | Named imports — add as needed |
| Fonts | Google Fonts (Inter) | Swap per project in `src/layouts/Base.astro` |
| Data & Auth | Supabase | PostgreSQL + Auth + Storage via API |
| Build | Astro (Vite) | Live reload, fast static production builds |
| Deploy | Vercel | Git push → live, auto-detects Astro |

### Opt-ins (pre-wired, uncomment when needed)

**Analytics** — pick one or combine:
- **Vercel Analytics** — default choice, no cookies, no consent banner required
- **GA4** — when you need event tracking and funnels (requires cookie consent in EU)
- **PostHog** — when session recording and heatmaps matter

**Animation:**
- **GSAP** — scroll triggers, timelines, complex sequenced motion
- **Motion** — lightweight transitions and element entrances

**Layout:**
- **Masonry.js** — variable-height grids (portfolios, image-heavy projects)

**When a project grows:**
- **Sanity** — headless CMS for content that editors need to manage
- **Railway** — when you need a persistent server or background jobs

---

## Getting started

### Use as a template

1. Click **Use this template** on GitHub → create a new repo
2. Clone it locally
3. Install dependencies:
   ```bash
   npm install
   ```
4. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Fill in your Supabase credentials (get them from your project at supabase.com → Settings → API).

5. Start the dev server:
   ```bash
   npm run dev
   ```
   Open `localhost:4321`.

### Deploy to Vercel

Connect the repo to Vercel. Vercel auto-detects Astro and runs `astro build` — no config needed. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables in the Vercel project settings. Every push to `main` deploys automatically.

---

## Project structure

```
├── astro.config.mjs          # Astro config — Tailwind plugin, static output
├── tsconfig.json             # Astro base TypeScript config
├── src/
│   ├── layouts/
│   │   └── Base.astro        # HTML shell — head, meta, fonts, Alpine init
│   ├── pages/
│   │   └── index.astro       # Entry page — add more pages here
│   ├── components/
│   │   └── Nav.astro         # Navigation — update per project
│   ├── scripts/
│   │   └── main.js           # Supabase, Lucide icons, analytics opt-ins
│   ├── lib/
│   │   └── supabase.js       # Supabase client (reads from .env)
│   └── styles/
│       └── global.css        # Tailwind entry + base font
├── CLAUDE.md                 # AI context — fill in per project
├── HANDOFF.md                # Handoff state — current status, next steps
└── .env.example              # Environment variable template
```

### Per-project setup checklist

When you clone this template for a new project:

- [ ] Update `title` and `description` props in `src/pages/index.astro`
- [ ] Update nav links and brand name in `src/components/Nav.astro`
- [ ] Set the Google Font (default: Inter) in `src/layouts/Base.astro`
- [ ] Fill in `CLAUDE.md` — project name, goal, key decisions
- [ ] Fill in `.env` — Supabase credentials
- [ ] Activate analytics opt-in in `src/scripts/main.js` or `src/layouts/Base.astro`
- [ ] Add Lucide icons to the import list in `src/scripts/main.js` as you use them
- [ ] Connect repo to Vercel, set env vars

---

## Adding pages

Create a new `.astro` file in `src/pages/` — it becomes a route automatically:

```
src/pages/about.astro   →   /about
src/pages/work.astro    →   /work
```

Each page imports the `Base` layout:

```astro
---
import Base from '../layouts/Base.astro'
---

<Base title="About" description="About this project.">
  <!-- page content -->
</Base>
```

---

## Icons

Icons use [Lucide](https://lucide.dev/icons). Add them to any HTML element:

```html
<i data-lucide="arrow-right"></i>
<i data-lucide="user" class="w-5 h-5 text-gray-500"></i>
```

Add new icons to the import in `src/scripts/main.js`:

```js
import { createIcons, ArrowRight, User, Plus } from 'lucide'
createIcons({ icons: { ArrowRight, User, Plus } })
```

---

## When to switch to Next.js / React

This stack is intentional — not a stepping stone. Astro + Alpine is readable, fast, and handles most project types well. But there are clear signals when a project outgrows it:

### Switch when...

**The team is React-native**
If you're handing off to developers who work in React day-to-day, match their stack. Fighting conventions costs more than the framework overhead.

**The UI has complex shared state**
Alpine handles isolated component state well. When state needs to flow across many parts of the page — a shopping cart, a multi-step form with live validation, a real-time dashboard — React's component model earns its complexity.

**You need dynamic SSR**
Astro handles SSG natively (and SSR with an adapter). If pages need server-side rendering on every request with complex auth or personalisation, Next.js gives you more control.

**The component library matters**
Most UI component libraries (shadcn/ui, Radix, Chakra) are React-only. If a project depends on one of these, this stack isn't the right fit.

**AI tools are generating the frontend**
Tools like v0.dev, Cursor, and Copilot output React by default. If AI-generated components are a core part of the workflow on a project, React is the path of least resistance.

**The project will be maintained by a team long-term**
React's explicit component structure scales better across large teams and long timelines. For projects you alone maintain, the simpler stack wins.

### Don't switch just because...

- The project is "real" or production — this stack ships production projects fine
- You think you'll need React later — cross that bridge when you reach it
- A developer on the team prefers React — that's a conversation, not a requirement
- The project is getting large — size alone isn't the trigger; complexity of state is

---

## Why not WordPress or Kirby?

Both are PHP-based and own their own templating system. For projects that need a CMS (editorial content, pages a client edits), [Sanity](https://sanity.io) is the right add-on — it's headless, delivers content via API, and integrates natively with Vercel.
