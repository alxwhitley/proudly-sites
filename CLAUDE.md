# Proudly Sites (Astro)

**Required first read:** `~/websites/astro/CLAUDE.md`  
That file is the Astro lane workflow (Impeccable command spine). This folder is its own git repo and does not inherit parent project rules automatically.

## This project

- Mode: rebuild of agency marketing site (Framer → Astro); **no Decap/CMS** — content in code
- Stack: Astro + Vercel; Impeccable craft/extract/polish already in use
- Framer was prior source; reconciliation: `content-reconciliation.md`
- Overnight scope notes may live in `overnight-runbook.md` (session-local; not the lane spine)

## Canonical docs here

- `plan.md` — `## Now` + `## Recent` (+ morning queue when present)
- `PRODUCT.md` / `DESIGN.md` — Impeccable
- `assets.md` + `assets/` — media index
- Prefer `structure.md` + `pages/*-copy.md` for any new IA/copy work (Gate S); some copy still lives in routes from the Framer port — write back to `pages/*-copy.md` when edited
- `src/content/case-studies/<slug>/index.md` — canonical case-study content and metadata
- `src/content/blog/<slug>/index.md` — canonical blog content and metadata
- `src/assets/<content-type>/<slug>/` — route-owned shippable media
- `content-inbox/` — unprocessed material; read its README before promoting anything
- **SEO:** read `./seo.md` (this site's strategy, targets and log), then `~/websites/_system/seo/README.md` for the shared SEO system. Never write to `_system/` from this folder.

## Open / blocked

- See `plan.md` `## Now` / morning queue (merge branch, Web3Forms key, placeholder imagery, finish-review decisions)
