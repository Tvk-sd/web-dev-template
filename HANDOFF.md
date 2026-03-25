# Handoff — Restaurant Website

## Current state
Template has been configured as a restaurant website starter with:
- **Homepage** (`/`) — hero, menu highlights (3 dishes), about section, hours/location, reservation form, footer
- **Menu page** (`/menu`) — full menu with 4 sections (Starters, Mains, Desserts, Drinks), dietary notes, CTA
- **Nav** — sticky header with Home, Menu, About, Contact, Reserve links
- **Fonts** — Playfair Display (headings) + Inter (body)
- **Lucide icons** — MapPin, Clock, Phone wired up for hours/location section

## Next steps
- [ ] Replace "The Restaurant" with your actual restaurant name everywhere
- [ ] Update address, phone, email, hours with real details
- [ ] Replace placeholder menu items with the actual menu
- [ ] Add hero background image to `/public/hero.jpg` and uncomment the `<img>` tag in `index.astro`
- [ ] Wire up the reservation form (Supabase insert, Formspree, or embed OpenTable/Tock)
- [ ] Update OG image path and domain in `src/layouts/Base.astro`
- [ ] Connect to Vercel and set env vars

## Known issues
- Reservation form is UI-only (no backend yet)
- Hero section uses a gradient placeholder — add a real food photo

## Environment
- Dev: `npm run dev` → localhost:4321
- Production: [Vercel URL — connect repo to Vercel]
- Supabase project: [Optional — only needed for reservation form]
