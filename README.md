# GOOVI – Every Moment Deserves a Greeting.
Next.js 14 · TypeScript · Tailwind · Supabase

## Run
    npm install
    cp .env.example .env.local
    npm run dev

## Built (Phase 1 + editor preview)
Homepage with animated CSS 3D hero (reduced-motion safe), category pages, working card editor (photo, text, 5 sizes, PNG/JPG export), pricing page, Supabase schema.

## Added in v0.2
11 SEO landing pages (`/wishes/[slug]`), sitemap, robots, JSON-LD, OG image, Plausible analytics, free share links (`/api/share`, `/c/[id]`). Run `supabase/schema.sql` (creates the `cards` bucket) and set `SUPABASE_SERVICE_ROLE_KEY`.

## Added in v0.3
`/templates` (100 generated templates, 10 styles, filters; artwork is CSS placeholder), `/calendar` (Calendarific + `festivals` table; no hardcoded lunar dates). Env: `CALENDARIFIC_API_KEY`.

## Next
2 calendar + 100 templates · 3 editor (stickers, PDF, Telugu/Hindi fonts) · 4 free share links (`shared_cards`) · 5 Razorpay/Stripe · 6 AI · 7 admin, SEO, analytics.
Festival dates must come from a verified calendar source, not hardcoded.

## Cloudflare deployment (OpenNext)
Next 15.5.31 + React 19 + @opennextjs/cloudflare 1.21.2 + wrangler 4.176.0.
- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx wrangler deploy`
- Local preview: `npm run preview`
- Use one lockfile only (`package-lock.json`). Delete any `bun.lock` / `bun.lockb`.
- Set `NEXT_PUBLIC_*` variables under Build variables AND runtime variables; set secrets (`SUPABASE_SERVICE_ROLE_KEY`, `CALENDARIFIC_API_KEY`) as runtime secrets.
