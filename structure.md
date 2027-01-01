# Proudly Sites structure

> Synced 2026-12-11 to live production (Pass 1 `01fd3279`, Pass 2A `d0e677ac`); Pass 2B `f445670` (Guides #3 to #6) live 2026-12-12. 20 sitemap URLs. Trailing slashes everywhere.

## Sitemap

- `/`: Home. Raleigh web partner positioning, Build · Scale · Partner, featured work, process, contact.
- `/services/`: Services overview. Frames Build, Scale, and Partner.
- `/services/custom-websites/`: Build hub. Custom websites and redesigns, $6,000 to $10,000.
- `/services/complex-websites/`: Scale hub. Multi-location, commerce, and custom builds, from $12,000.
- `/services/web-partner/`: Partner hub. Care ($250/month) and Growth ($750/month); Ads and Visibility Capture as partner-only add-ons.
- `/pricing/`: Pricing hub with Service schema and inquiry form.
- `/work/`: Case-study index from `src/content/case-studies/`.
- `/work/[slug]/`: Case detail. Live: `smith-cash-family-law`, `legacy-renovations`, `strictly-clean-detailing`, `after-hours-ministry`.
- `/guides/`: Guides index from `src/content/guides/`.
- `/guides/[slug]/`: Guide article. Ten guides, listed in reading order (frontmatter `order`): `custom-website-cost-raleigh`, `outgrowing-wordpress-squarespace`, `organizing-multi-service-website`, `website-retainer-vs-agency-vs-diy`, `redesign-without-losing-google-rankings`, `multi-location-website-structure` (#3 to #6 live since Pass 2B), `how-long-does-a-custom-website-take` (#7), `how-to-choose-web-designer-raleigh` (#8), `who-writes-website-copy-redesign` (#9), `website-domain-hosting-ownership-checklist` (#10).
- `/about/`: About Alex Whitley (Person schema).
- `/contact/`: Contact and project inquiry.
- `/clients/`: Unlisted client page. `noindex`, excluded from the sitemap, not in nav or footer.

### Removed (all 301, see `vercel.json`)

`/services/branding`, `/services/web-design`, `/services/website-design-for-remodelers` go to `/services/custom-websites/`. `/services/ai-and-search-visibility` goes to `/services/web-partner/`. `/studios/church-studio` goes to `/services/`. `/blog` and `/blog/` go to `/guides/`; old blog post URLs go to the closest current page.

### Planned, not built

`/work/vital-watch/` (parked), `/work/jubala-coffee/` (on client clearance).

## Navigation

- Header: Work (dropdown of case studies plus "See all case studies"), Services (dropdown: Build, Scale, Partner), Pricing, About.
- Primary CTA: `Start a project`, linking to `/contact/`. Same label on desktop and mobile.
- `Guides` stays out of the header to keep it uncluttered; it lives in the footer and in contextual links.

## Footer

Three link columns plus brand and contact block:
- **Site:** Home, About, Pricing, Guides, Contact.
- **Services:** Build, Scale, Partner hubs.
- **Case Studies:** the live case studies.
- No Studio column (Church Studio retired).

## Content ownership

- Fixed-page editorial contracts: `pages/*-copy.md`.
- Case-study facts and narratives: `src/content/case-studies/<slug>/index.md`.
- Guides: `src/content/guides/<slug>/index.md` (collection `guides` in `src/content.config.ts`; `status: published` required). The empty `src/content/blog/` collection is unused.
- Route-owned images: `src/assets/case-studies/<slug>/`.
- Shared brand and people assets: `public/images/` (including `og-proudly.png`, the 1200x630 social card).
- SEO source of truth: `seo.md`. Positioning: `positioning.md`.
- Unprocessed material: `content-inbox/`.

## Naming

- Use lowercase kebab-case for folders and files.
- The content folder slug must match the route slug declared in frontmatter.
- Use role-based asset names such as `hero.webp` and `founder-portrait.webp`.
- Use frontmatter status fields instead of filename suffixes such as `final-v3`.
