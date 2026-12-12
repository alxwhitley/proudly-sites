# Proudly Sites (Astro)

**Required first read:** `~/websites/astro/CLAUDE.md`  
That file is the Astro lane workflow (Impeccable command spine). This folder is its own git repo and does not inherit parent project rules automatically.

## This project

- Mode: live production site (`https://www.proudlysites.com/`, Astro + Vercel); Framer → Astro rebuild is complete; **no Decap/CMS** — content in code
- Stack: Astro + Vercel; Impeccable craft/extract/polish already in use
- Framer was prior source; reconciliation: `content-reconciliation.md`
- Overnight scope notes may live in `overnight-runbook.md` (session-local; not the lane spine)

## Canonical docs here

- `plan.md` — `## Now` + `## Recent` (+ morning queue when present)
- `positioning.md` — locked positioning (Audit 1): Build · Scale · Partner; the upstream gate for all copy
- `PRODUCT.md` / `DESIGN.md` — Impeccable
- `assets.md` + `assets/` — media index
- Prefer `structure.md` + `pages/*-copy.md` for any new IA/copy work (Gate S); some copy still lives in routes from the Framer port — write back to `pages/*-copy.md` when edited
- `src/content/case-studies/<slug>/index.md` — canonical case-study content and metadata
- `src/content/guides/<slug>/index.md` — canonical guide content (live at `/guides/[slug]/`; collection `guides` in `src/content.config.ts`). `src/content/blog/` is unused.
- `src/assets/<content-type>/<slug>/` — route-owned shippable media
- `content-inbox/` — unprocessed material; read its README before promoting anything
- **SEO:** read `./seo.md` (this site's strategy, targets and log), then `~/websites/_system/seo/README.md` for the shared SEO system. Never write to `_system/` from this folder.

## Open / blocked

- See `plan.md` `## Now` for current priority and `seo.md` for the active SEO/GEO roadmap (Search Console, GBP, Clutch, reviews; Guides #3 to #6 built locally in Pass 2B; Vital Watch and Jubala case studies parked).
