# Product

<!-- impeccable:product-schema 1 -->

> Synced 2026-12-11 to locked Audit 1 (`positioning.md`), `seo.md`, and live production (Pass 1 `01fd3279`, Pass 2A `d0e677ac`). Framer is archived; this Astro + Vercel site is the only live build.

## Platform

web (Astro static site on Vercel, `https://www.proudlysites.com/`)

## Users

**Primary buyer.** Established, founder-operated Triangle business (Raleigh, Cary, Durham, Chapel Hill, Wake Forest) with a complex, high-trust customer journey. Roughly 45 to 60, not design-literate. Reads a website in a 90-second gut check and trusts familiar, credible signals over novel or slick ones. Already does great work; the website is the weak link, not the business. Has usually outgrown a template or DIY site, or been burned by a designer who made it pretty but not functional. Wants one reliable local web partner who will not disappear.

**Ceiling buyer.** Same founder psychology, higher complexity: multi-location, commerce or ordering, custom integrations. Reached through proof (Vital Watch and Jubala case studies, when published), never led with in headline messaging.

**Triggering moment:** a referral is coming and the current site would undercut it; the business has outgrown its site; or a previous attempt failed.

## Product Purpose

Proudly Sites is a dedicated Raleigh web partner for established Triangle businesses with complex, high-trust sites. The marketing site's job is to pass the 90-second gut check and convert the visitor into an inquiry. Success is inquiries and local citations, not raw traffic.

## Positioning

**Build · Scale · Partner**, with a Narrow Front Door and a Deep Back Room.

- **Front door (public, three hubs):** Build (custom websites and redesigns), Scale (multi-location, commerce, complex builds), Partner (ongoing care, local SEO). One commercial query maps to one page.
- **Back room (partner-only add-ons, never a headline):** Local Google Search Ads and Monthly Local Visibility Capture. Never target "Google Ads agency Raleigh" or "social media agency Raleigh".
- One person, founder to founder, no handoffs. The person on the discovery call writes the copy, designs the pages, builds the site, and answers the emails.
- Craft-led, not funnel-led. The site is a reputation asset, not a lead machine.

The full locked positioning is `positioning.md` (from Audit 1). Copy that cannot trace to it is drift.

## Operating Context

- **Stack:** Astro + Vercel, content in code, no CMS. Framer (the prior build) is archived at `~/websites/framer/proudly/`, historical reference only.
- **Live routes (16 sitemap URLs):** `/`, `/about/`, `/contact/`, `/pricing/`, `/services/`, `/services/custom-websites/`, `/services/complex-websites/`, `/services/web-partner/`, `/work/` plus four case studies, `/guides/` plus two guides. `/clients/` is unlisted and `noindex`. See `structure.md`.
- **Guides:** `/guides/` is live with Guides #1 and #2 (`custom-website-cost-raleigh`, `outgrowing-wordpress-squarespace`), from `src/content/guides/`. Guides #3 to #6 are scheduled in `seo.md`.
- **SEO and GEO:** the strategy is active. See `seo.md` (target map, redirects, dropped queries, 90-day roadmap, monitoring log) and the vault `SEO Strategy Plan.md`.
- **Inquiry flow:** one contact form (Web3Forms + Cloudflare Turnstile) on `/contact/`, `/pricing/`, and the first-look block. No booking or scheduling flow exists yet.
- **Proof:** Smith Cash Family Law (flagship), Legacy Renovations, Strictly Clean Detailing, After Hours Ministry. Vital Watch and Jubala Coffee case studies are parked until cleared.

## Pricing (locked, public)

| Offer | Price |
|---|---|
| Build | $6,000 to $10,000 |
| Scale | $12,000 and up |
| Care | $250/month: hosting, updates, support, up to 2 hours of routine updates a month. Never "unlimited". |
| Growth | $750/month: Care plus search reporting, local SEO work, Google Business Profile management |
| Add-on (Partner clients only) | Local Google Search Ads, $500 to $750/month flat, plus ad spend |
| Add-on (Partner clients only) | Monthly Local Visibility Capture, $1,000 to $1,500/month |

Church Studio is retired and removed completely (301 to `/services/`). The old $4,000 to $8,000 band, $120 and $350 plans, and any "unlimited updates" wording are retired.

## Capabilities and Constraints

- Solo-operator delivery model: no team, no account managers, no handoffs. A literal operating fact.
- Custom builds only. No productized or templated tier ships under the Proudly Sites brand.
- No industry-vertical targeting (no remodeler, church, trades, dental, or med-spa pages). Industry specificity lives in case studies only.
- No city-swap doorway pages (`/web-design-cary/` and similar). Name Triangle towns naturally on core hubs and Google Business Profile.
- Evidence base is small. Do not fabricate testimonials, review counts, metrics, or client logos. Google reviews are being built (see `seo.md` Phase 1).

## Brand Commitments

- Name: **Proudly Sites**. Keep it fully separate from church brands (CLF Church, After Hours, The Way).
- Voice: warm, calm, confident, plain. A founder talking to another founder. No hype, no guru voice, no fake urgency.
- Banned or constrained: never say "StoryBrand"; no em dashes in public copy; no `FAQPage` schema; no unverified `AggregateRating`; no saturated wallpaper claims ("results-driven", "full-service", "we listen", "no BS"); never disparage other designers; "fast" is supporting language only; no funnel or lead-gen framing.
- AI stance: hold a defined point of view on AI in web design in guides and social; never lead a conversion surface with the AI comparison.

## Evidence on Hand

- Four published case studies (see Operating Context); asset paths in `assets.md`; language bank in `positioning.md`.
- Real photography is required (no gradient or CSS placeholders); tracked in `assets.md`.
- Case-study records carry no metrics field. Do not imply quantified results that are not in the data.

## Product Principles

1. Prove competence, do not claim it.
2. Lead with the established, referral-and-reputation buyer; complexity proof supports but never leads.
3. Trust over slickness: legible and credible beats impressive.
4. One accountable person, always visible.
5. Do not overstate the evidence base.
6. Narrow front door: three hubs, one query per page; everything else is a back-room add-on.

## Accessibility & Inclusion

No formal standard has been established. [UNDECIDED] Do not invent one. Practical baseline in place: visible focus states, `prefers-reduced-motion` respected, zero horizontal overflow at 390px.
