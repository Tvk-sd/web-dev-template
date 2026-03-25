# Web Dev Template

A personal baseline for web projects — prototypes, MVPs, landing pages, and full web apps. Deliberately lightweight: no framework, no component model, no build complexity beyond what's necessary.

## Stack

| Layer | Tool | Notes |
|---|---|---|
| Structure | HTML | Semantic, readable, no JSX |
| Styling | Tailwind CSS v4 | Utility-first, no custom CSS files |
| Interactivity | Alpine.js | JS behaviour in HTML attributes |
| Icons | Lucide | Named imports — add as needed |
| Fonts | Google Fonts (Inter) | Swap per project in `index.html` |
| Data & Auth | Supabase | PostgreSQL + Auth + Storage via API |
| Build | Vite | Live reload, fast production builds |
| Deploy | Vercel | Git push → live |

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
   Open `localhost:5173`.

### Deploy to Vercel

Connect the repo to Vercel. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables in the Vercel project settings. Every push to `main` deploys automatically.

---

## Project structure

```
├── index.html          # Entry point — SEO meta, fonts, GA4 opt-in
├── src/
│   ├── main.js         # Alpine init, Supabase, icons, analytics opt-ins
│   ├── supabase.js     # Supabase client (reads from .env)
│   └── style.css       # Tailwind entry + base font
├── CLAUDE.md           # AI context — fill in per project
├── HANDOFF.md          # Handoff state — current status, next steps
├── .env.example        # Environment variable template
└── vercel.json         # SPA routing for Vercel
```

### Per-project setup checklist

When you clone this template for a new project:

- [ ] Update `<title>` and SEO meta block in `index.html`
- [ ] Set the Google Font (default: Inter)
- [ ] Fill in `CLAUDE.md` — project name, goal, key decisions
- [ ] Fill in `.env` — Supabase credentials
- [ ] Activate analytics opt-in in `src/main.js` or `index.html`
- [ ] Add Lucide icons to the import list in `src/main.js` as you use them
- [ ] Connect repo to Vercel, set env vars

---

## Icons

Icons use [Lucide](https://lucide.dev/icons). Add them to any HTML element:

```html
<i data-lucide="arrow-right"></i>
<i data-lucide="user" class="w-5 h-5 text-gray-500"></i>
```

Add new icons to the import in `src/main.js`:

```js
import { createIcons, ArrowRight, User, Plus } from 'lucide'
createIcons({ icons: { ArrowRight, User, Plus } })
```

---

## When to switch to Next.js / React

This stack is intentional — not a stepping stone. Vanilla HTML + Alpine is readable, debuggable, and fast to build with. But there are clear signals when a project outgrows it:

### Switch when...

**The team is React-native**
If you're handing off to developers who work in React day-to-day, match their stack. Fighting conventions costs more than the framework overhead.

**The UI has complex shared state**
Alpine handles isolated component state well. When state needs to flow across many parts of the page — a shopping cart, a multi-step form with live validation, a real-time dashboard — React's component model earns its complexity.

**You need SSR or SSG for SEO on dynamic content**
Static pages (landing pages, portfolio) are fine here. If pages are generated from data and need to rank in search, Next.js server-side rendering gives you control that Vite + Supabase can't easily match.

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

Both are PHP-based and own their own templating system, which conflicts with this Vite frontend. For projects that need a CMS (editorial content, pages a client edits), [Sanity](https://sanity.io) is the right add-on — it's headless, delivers content via API, and integrates natively with Vercel.
