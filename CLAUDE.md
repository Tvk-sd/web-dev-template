# [Project Name] — Claude Code Context

## Project
**Goal:** [One sentence: what does this project do and for whom?]
**Status:** [Active / Paused / Shipped]

## Stack
- Astro (static output) + Tailwind CSS v4 + Alpine.js
- Supabase (URL: `VITE_SUPABASE_URL` in `.env`)
- Deployed to Vercel

### Opt-ins active in this project

**Analytics** (pick one or combine):
- [ ] Vercel Analytics — default, no cookies, no consent banner → uncomment in `src/scripts/main.js`
- [ ] GA4 — bigger projects needing event tracking/funnels → uncomment in `src/layouts/Base.astro`, add Measurement ID
- [ ] PostHog — session recording, heatmaps, UX depth → uncomment in `src/scripts/main.js`, add project key

**Animation / layout:**
- [ ] GSAP — uncomment in `src/scripts/main.js`
- [ ] Motion — uncomment in `src/scripts/main.js`
- [ ] Masonry — uncomment in `src/scripts/main.js`

**Content / backend:**
- [ ] Sanity CMS — add if content management is needed

## Key files
- `src/layouts/Base.astro` — HTML shell (head, meta, fonts, Alpine init)
- `src/pages/index.astro` — entry page (add more pages here for multi-page projects)
- `src/components/Nav.astro` — navigation
- `src/scripts/main.js` — Supabase init, Lucide icons, opt-in imports
- `src/lib/supabase.js` — Supabase client (reads from `.env`)
- `src/styles/global.css` — Tailwind entry point

## Run
```bash
npm install
cp .env.example .env   # fill in Supabase credentials
npm run dev            # localhost:4321
```

## Deploy
Push to GitHub → Vercel picks it up automatically.
Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel environment variables.

## Notes
[Any project-specific context, decisions, or known issues]
