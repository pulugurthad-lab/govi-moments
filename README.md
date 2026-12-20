# Govi Moments starter package

Drop-in files for your existing Next.js + OpenNext (Cloudflare) project.
This is not a full site. It adds the design system, 3D hero, logo files and template database.

## What is inside

| Path | Purpose |
|---|---|
| `styles/govi.css` | Colours, fonts, buttons, cards, 3D hero styles |
| `components/TiltCard.tsx` | Pointer-driven 3D tilt (respects reduced motion) |
| `components/Hero.tsx` | Homepage hero with 3D card stack and AI chip |
| `public/brand/` | Logo PNG and animated 3D GIF |
| `db/schema.sql` | D1 tables (templates, categories, tags, languages, favourites) |
| `db/seed.sql` | 25 categories, 3 languages, 10 starter templates (as drafts) |
| `types/template.ts` | TypeScript types for template fields and AI presets |
| `examples/page.tsx` | Example homepage that reads the real template count |

## Steps

1. **Copy files.** Merge this folder into your project root. Move `examples/page.tsx` to `app/page.tsx`
   (or merge it into your homepage). The `@/` import assumes your tsconfig maps `@/*` to the project root;
   change the paths if yours maps to `src/`.

2. **Load the styles.** In `app/layout.tsx` add:
   ```ts
   import "../styles/govi.css";
   ```

3. **Create the database.**
   ```bash
   npx wrangler d1 create govi-moments
   ```
   Copy the `database_id` it prints into `wrangler.jsonc`:
   ```jsonc
   "d1_databases": [
     { "binding": "DB", "database_name": "govi-moments", "database_id": "PASTE_ID_HERE" }
   ]
   ```
   Then regenerate types: `npm run cf-typegen`

4. **Create tables and seed data.**
   ```bash
   npx wrangler d1 execute govi-moments --remote --file=db/schema.sql
   npx wrangler d1 execute govi-moments --remote --file=db/seed.sql
   ```
   For local testing use `--local` instead of `--remote`.

5. **Deploy.** In the Cloudflare build settings use
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`

## Good to know

- The seeded templates are `draft`, so the homepage count shows 0 until you publish real ones:
  `UPDATE templates SET status='published', published_at=datetime('now') WHERE slug='amma-day';`
- Hero uses plain `<img>`, so `next build` may print a lint warning. It does not fail the build.
- Use the GIF for WhatsApp, email and social posts. On the site, the CSS 3D effect is lighter.
