## Now

**Current Priority:** Pass 2B (`f445670`) is live and verified on production (2026-12-12): Guides #3 to #6, the 6-guide cluster linked both ways, one contextual guide link each from `/services/complex-websites/`, `/services/web-partner/`, and `/work/smith-cash-family-law/`. Production sitemap has 20 URLs and the four new guides return 200. Pass 1 and Pass 2A are also live. Vital Watch and Jubala case studies stay parked.

**Next Action:** Phase 1 off-site local SEO sprint in `seo.md` using `Off-Site Local SEO Copy Kit.md`: verify `sc-domain:proudlysites.com` in Search Console, submit `sitemap-index.xml`, and request indexing on the four new guides; update Google Business Profile; fix Clutch and The Manifest; start the Google review motion.

**SEO:** Strategy, dropped-query log, roadmap, and monitoring log are in `seo.md`.

## Next Session Punch List

Visual polish batch from 2026-08-08 evening chat review (screenshots against live site). Ordered as raised, not by priority. Distinct from the Follow-up Backlog below.

1. **Case-study close band:** ~~drop the centered "Next project" line under the CTA.~~ **Partially done (2026-08-11, `polish/fraunces-and-case-study-fixes`)** — moved off the centered CTA stack to a bottom-right foot row near the footer's top hairline, reusing the existing `next` prop. **Still open:** the fuller two-up prev/next band (previous case study left, next case study right) described here was not built — that still needs `prev` added alongside `next` in `[slug].astro`'s `getStaticPaths`, a data/layout change beyond tonight's scope.
2. **Heading font:** ~~Playfair Display is hard to read at large display sizes when blown up. Revisit for headings.~~ **Done (2026-08-11, `polish/fraunces-and-case-study-fixes`)** — swapped to Fraunces sitewide (Google Fonts link, DESIGN.md tokens, every literal reference), pulling its ital/opsz/wght variable axes so 56px+ display sizes read sturdy. Verified via Playwright screenshots at 1440px; not yet reviewed by Alex/Fable in the browser.
3. **Case-study hero "See Live Site" button:** ~~change from grey/muted to solid black.~~ Reposition lower, sitting right above the hero image instead of top-right of the header row. **Reposition done** (`CaseStudy.astro`). **Further changed (2026-08-11):** the H1 and button now sit in one row (H1 left, button right, centered vertically on desktop; button stacks below H1 on mobile) instead of stacked, on the same branch above. **Color still open:** the live-URL state already renders `--espresso` (near-black); the grey/muted look is the intentional `.is-pending` disabled state on the three cases without a live URL yet. Needs a decision, not a mechanical fix, since solidifying it would make a non-working button look clickable.
4. **`/about` quote band** ("A referral is a moment of trust..."): ~~left-aligned in the tan section, should be centered.~~ **Done** — `.thesis-line` now centers itself and its text in `about.astro`.
5. **Homepage case-study preview cards:** replace the browser-chrome mockup style (full window frame + shadow) with the same no-background/slight-shadow/tilt product-image treatment used on the case study pages. Reuse the existing per-case images already used on the case pages — no new captures. Still open, a visual redesign, not a quick edit.
6. **Text link hover consistency:** ~~homepage "View Project →" has no hover effect.~~ **Done** — `.text-link` uses the site's translateX(4px) hover/focus pattern in `index.astro`; the broader arrow-link audit found every eligible plain text link already using the established reduced-motion-safe treatment.
7. **Homepage "How It Works" eyebrow:** ~~"PROCESS" eyebrow is inconsistent with every other section (none of them have one). Remove it~~ **Done** — removed from `index.astro` along with its dead CSS. **Sweep not done:** the other "eyebrow"-styled elements site-wide (nav dropdown category tags, case-study niche label, hero location) are functional identifiers, not the AI-generic per-section scaffolding DESIGN.md's No-Scaffolding Rule targets, so they were left as-is pending a decision to remove them too.
8. **"How It Works" step numbers (1-4):** ~~too small.~~ **Done** — resized from 14px sans to 32px Playfair Display in `index.astro`; no other numbered element existed on the site to size-match against.
9. **Case-study live URLs:** still need real URLs for Smith Cash, Strictly Clean, After Hours — blocked on Alex.
10. **Non-case-study live sites:** need a lighter listing treatment for live sites that don't get the full case-study treatment. Open question — where it lives (own `/work` section below case studies? separate page?) and what data it needs (name + URL + maybe screenshot, no full narrative). Scope before building.
11. **Nav dropdown carets** ("Work ⌄", "Services ⌄"): ~~sit visually low, not aligned to the same baseline as the label text.~~ **Done** — `.nav-trigger::after` nudged `translateY(-2px)` in `global.css`.

## Follow-up Backlog

Ordered by production impact. Each item should be handled as its own focused task or a tightly related pass.

### 1. Restore form submissions
- **Done (2026-08-17, uncommitted)** — real Web3Forms access key wired into `/contact`, `/pricing`, and `/studios/church-studio` via a shared `InquiryForm.astro` component. Honeypot, inline success/error states, and no-JS POST fallback preserved from the original per-page implementations.
- **Done (2026-12-09):** real submission from live `/contact` accepted by Web3Forms. Spam hardening added the same day: Cloudflare Turnstile (managed) on the shared form, Turnstile secret set in Web3Forms, and Web3Forms restricted to `proudlysites.com, www.proudlysites.com`. A direct no-token API post is now rejected.

### 2. Correct Legacy Renovations proof imagery
- Replace the tile-repair/lead-capture screenshot used across the case, homepage, and service proof surfaces with imagery that matches the kitchen-and-bath narrative, or revise the narrative only if that screenshot is the actual product truth.
- Check every consumer of the canonical Legacy image and prevent headline cropping.

### 3. Replace remaining case-study product placeholders
- Supply and install three real product-image compositions for Strictly Clean, matching its three canonical feature records. Smith Cash, Legacy Renovations, and After Hours are complete on `codex/after-hours-video-review`.
- Preserve the shared alternating structure, stable ratios, descriptive alt text, and browser-only pointer response.
- Track exact required captures in `assets.md` until all twelve slots are real.

### 4. Complete missing case-study material
- Confirm live URLs for Smith Cash, Strictly Clean, and After Hours.
- Supply the real Kevin W. quote for Strictly Clean.
- Supply real hero imagery for Strictly Clean and After Hours, then replace their `/work` card and service-proof placeholders.

### 5. Refresh the Impeccable design-system sidecar
- **Done** — refreshed `.impeccable/design.json` from the current `DESIGN.md`, preserving the Grounded Workshop system and current named rules without changing production UI.

### 6. Resolve the live-button hover palette exception
- Decide whether the pre-existing `#33241b` live-site button hover belongs in the documented tonal ramp or should be replaced by an existing Espresso value.
- Update `DESIGN.md` only if the value is intentionally retained; do not suppress the detector without that decision.

### 7. Finish the remaining service-page design debt
- Differentiate Branding and Web Design beyond the shared template and repeated screenshots.
- Add the missing Scan-Then-Prove opening structure to both pages and remove repeated proof copy.
- Resolve cropped client-site headlines and the visually light Search & AI Visibility desktop composition in the same service-cluster review.
- When the real secondary service-page image is supplied, add its dedicated slot and port the retired restrained scroll-parallax behavior there; do not ship empty markup or dormant motion code first.

## Morning Queue

### 2026-08-08 (session 2) — `overnight/system-fixes-2` run (branch off `overnight/system-fixes`, committed not merged)

**1. Nothing was skipped as ambiguous.** All seven phases plus the same-pass `height:auto` fix completed cleanly; Phase 5 required no changes (confirmed already clean, nothing to commit).

**2. Critique snapshot (full detail in `.impeccable/critique/2026-08-08T02-29-37Z__src-pages.md`).** 28/40, 1 P0, 2 P1, 1 P2, down from last night's 30/40 baseline even though last night's P0 is resolved, because this pass scored two pre-existing issues more prominently than last night did. **P0:** both `/contact` and Church Studio's inquiry forms ship `value="YOUR_WEB3FORMS_ACCESS_KEY"`, so every submission fails. Not introduced tonight, already tracked as an open item, now the site's clearest single blocker. **P1s:** the dead `/#pricing`/`/#blog` nav anchors carried unchanged from last night; a structurally broken mobile nav accordion (`global.css`, `.mobile-submenu` has no `:not([hidden])` guard, so both submenus render fully expanded on open regardless of state), newly surfaced tonight, pre-existing, not touched by any of the six phases. **P2:** Branding and Web Design detail pages are near-indistinguishable (same template, same two screenshots, no brand-specific proof material), carried from the 2026-08-07 `/services` critique below.

**3. Still deferred, confirmed not touched this run.** The "See Live Site" button and `/work`'s conditional link text. The iframe modal still needs Alex live.

**4. Two prior open questions from last night are now resolved, not carried forward.** CaseStudy.astro's narrative eyebrow headings (item 2 below) were restyled tonight per Phase 2. `/about`'s capability chips and "honest advice" line (item 3 below) were confirmed fully gone with no salvage, per Phase 5.

### 2026-08-08 — Overnight system-fixes run (branch `overnight/system-fixes`, committed not merged)

**1. Critique findings (full detail in `.impeccable/critique/2026-08-08T00-29-37Z__src-pages.md`, superseded by the 2026-08-08 session 2 snapshot above).** P0 (image aspect ratio) resolved in session 2, see above. P1s: "Pricing"/"Blog" nav items point at homepage anchors that don't exist (silent dead-end click, still open); terracotta still used on non-button card-icon accents (`.bridge-arrow` on all three service-detail pages, homepage `.service-icon` glyphs) which a strict reading of the freshly-tightened One Voice Rule also catches, left untouched since Phase 2 scoped explicitly to text links, not icon accents, still open. P2s: the homepage's "PROCESS" kicker (`index.astro:142`, color `#d1b791`, untokenized) still reads as an eyebrow without the literal dot Phase 3 was scoped to; the brand-new Whole-Or-Center Rule isn't yet true of `/about`'s thesis band or Church Studio's two consecutive left-set text bands, both of which predate the rule and would need a real layout decision, not a mechanical edit, to fix.

**2. RESOLVED in session 2.** CaseStudy.astro's three narrative `h2.eyebrow` headings ("The Moment," "What We Built," "What Changed") were restyled to real Playfair Display section headings per Phase 2 above.

**3. RESOLVED in session 2.** `/about`'s unplaced salvage content (the three capability chips and the "honest advice" line) was confirmed fully gone with no dead markup or CSS surviving, per Phase 5 above. Confirmed drop, not salvaged.

**4. `about.astro`'s "Alex, at work" photo placeholder was deliberately NOT resized to 16:10.** Phase 2's placeholder-resize instruction was scoped to placeholders standing in for site/browser screenshots; this one is a portrait environmental photo of Alex, so it was left at its existing 4:5 crop rather than forced into a landscape ratio that wouldn't suit a person photo.

### 2026-08-07 — `/services` critique (still open, untouched by tonight's run)

Handoff from the 2026-08-07 `/services` Layout Discipline session (uncommitted on `redesign/about-layout` at the time; snapshot `.impeccable/critique/2026-08-07T20-59-15Z__src-pages-services.md`, 30/40, 1 P0, 2 P1). P0: Legacy Renovations proof captions on `branding`/`web-design` describe "finished kitchens" but the screenshot shows tile-repair copy. P1s: Scan-Then-Prove only implemented on `ai-and-search-visibility` (branding/web-design open straight into proof rows); `object-fit:cover` crops client-site headlines in claim/proof images (this is the same family of bug as tonight's P0 image-aspect-ratio finding — worth fixing together). P2s: repeated sentence 3x per service; branding/web-design read as near-clone pages.

### 2026-08-06 — overnight Services + Work run (still open)

Handoff from the 2026-08-06 overnight Services + Work run (branch `overnight/services-and-work`, committed not merged). Nothing here broke the build; these are review-and-decide items.

**1. Drafted copy to approve (every new page — expected per the run's no-placeholder-copy rule).** All 4 Services pages, all 4 case studies, and both index pages ship with real, judgment-drafted copy from positioning.md §10, services-copy.md proof captions, and the homepage cards (the Framer Works CMS was UNREACHABLE this session — plugin not connected — so its fields could not be used). Sign off especially on: the Search & AI Visibility page (new service, capability-framed, softened away from any "you will show up" guarantee); each case narrative; and the After Hours title "goes beyond generic" (lands a touch weak).

**2. Placeholder imagery (on-palette "capture pending" panels, not fake photos — logged in assets.md).** `/work/strictly-clean-detailing` + `/work/after-hours-ministry` heroes and their `/work` index cards; `/services/branding` + `/services/web-design` proof-3 (After Hours). Replace with real photos/screenshots when available.

**3. Missing live-site captures (queued, NOT placeholder-substituted, per runbook Section C).** Smith Cash, After Hours, Strictly Clean have no live URL on hand — supply URLs so screenshots can be captured. (Legacy's URL is on hand and already has a real screenshot.)

**4. Real assets/quote owed from the Framer Works CMS (unreachable this session).** Strictly Clean "Kevin W." quote (the quote band is omitted rather than fabricated — add it once you have the real quote); Legacy / Strictly Clean / After Hours craft imagery (runbook C4).

**5. Material finish-review findings queued (auto-fixes were already applied; these need your judgment).**
- **Section left-spine (desktop):** heroes sit in a narrower centered band than the sections below, so left edges wander. The two reviewers disagreed (Services: material "unify the spine"; Work: low "defensible editorial narrowing"). Decide: unify to one spine, or keep the centered narrowing. Cross-cutting CSS.
- **Search & AI Visibility reads text-light on desktop** (no proof imagery by design) — a large right-side void. Options: two-column intro, center the measure, or add a supporting visual.
- **Hollow narrative bands:** the case "What We Built"/"What Changed" bands inherit generous Unhurried padding around short paragraphs with no supporting image. Real fix is supplying `builtShot` imagery per case; trimming padding would touch the named Unhurried Rule, so left for you.
- **Hero screenshots carry a baked drop shadow + non-cream backdrop** (`smith-cash.jpeg`, `legacy-renovations.jpeg`) — reads against the Single Tool Rule on the two flagship case pages. Re-export flat, or accept the mockup style. NOTE: the homepage uses the same two assets (with an intentional CSS shadow there), so it is a broader asset-style call.

**6. Naming + nav flags.** The runbook prose calls the new service "AI and Search Visibility"; the build unifies on "Search & AI Visibility" (matching the shipped homepage card 3 + footer). Slug is `/services/ai-and-search-visibility` regardless — confirm the display string. Nav + footer "Pricing"/"Blog" point at homepage anchors (`/#pricing`, `/#blog`) since those pages are not built (runbook D2). Homepage "View Project" for Vital Watch points at the `/work` index (no case page, per C1), and Vital Watch was dropped from the footer Case Studies column (had no page to link). Homepage card 3 still reads "so you show up in the answer" (approved, out of scope) — consider matching the new pages' softened "so you can show up."

**7. Low / no-standard notes (FYI, no action unless you set a bar).** PRODUCT.md sets no a11y standard: the 12px placeholder caption on Oat (~4.3:1) and small terracotta links on espresso/cream (~3.9-4.25:1) sit just under 4.5:1; the terracotta links are the established action color (One Voice Rule). `.impeccable/design.json` is older than DESIGN.md (pre-existing, from the /about session) — run `/impeccable document` to refresh when convenient. `overnight-runbook.md` is left untracked (your session spec, not committed).

**Build-gate failures / reverted pages:** none. Every page passed `npm run build`; nothing was reverted.

## Recent

### [Thursday Dec 31, 2026] · Code · WORK (SEO titles, trailing slashes, GA4 leads)
- **Did:** Homepage title is now "Raleigh Web Designer for Established Businesses | Proudly Sites". Pricing title is now "Website Design Pricing in Raleigh, NC | Proudly Sites". `vercel.json` sets `trailingSlash: true` and Astro sets `trailingSlash: 'always'` so non-slash URLs 308 to the canonical slash form. GA4 now records `generate_lead` on successful inquiry forms (`contact`, `pricing`, `free_first_look`) and `click_phone` / `click_email` on marketing `tel:` and `mailto:` clicks. `/clients/` outreach links are excluded.
- **Verified:** `npm run build` clean; seo-recovery, work-index, and clients tests pass; built titles, canonicals, sitemap slashes, and internal links checked. Vercel preview redirect checks follow the PR deploy.
- **Decided:** Keep the existing GA4 tag `G-X26L92QQ80`. Mark `generate_lead`, `click_phone`, and `click_email` as key events in GA4 after this ships.

### [Saturday Dec 12, 2026] · Code · WORK (favicon swap, uncommitted)
- **Did:** Replaced the generic favicon with the script "P" from `public/images/proudly-logo.png` (black on a white rounded tile so it reads in dark-mode tabs). New `favicon.ico` (16/32/48), `favicon-32.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` in `public/`; deleted old `favicon.svg`; `BaseLayout.astro` now links ico, 32px png, 192px png, and apple-touch-icon.
- **Verified:** `npm run build` clean; icon links present in built `dist/index.html`. Not yet checked on production or committed.
- **Decided:** Used the "P" alone, not the full wordmark, which is illegible at 16px.

### [Saturday Dec 12, 2026] · Code · WORK (Pass 2B, shipped `f445670`)
- **Did:** Added Guides #3 to #6 from the vault drafts (H1 stripped since the template renders it; `summary` written; `status: published`). New optional `order` field in the guides schema so `/guides/` lists all six in reading order instead of by date. Lateral links wired into Guides #1 and #2 (body and frontmatter). Optional `guide` link on `ServiceHub` claims and on case-study features, used by complex-websites, web-partner, and Smith Cash. `llms.txt`, `seo.md`, `structure.md`, `AGENTS.md`, `CLAUDE.md` synced.
- **Verified:** `npm run build` clean, 20 sitemap URLs; all three tests pass; at 1440 and 390 px there is 0 horizontal overflow on `/guides/`, the four new guides, both hubs, and Smith Cash; all six guides have Article, BreadcrumbList, ProfessionalService JSON-LD, no FAQPage or AggregateRating, 0 em dashes, 0 non-trailing-slash or broken internal links.
- **Shipped:** Committed and pushed to main; production verified: 20 sitemap URLs, four new guides 200.
- **Decided:** Hub and case-study links are a separate guide line under the existing copy (schema and component change) because those bodies are plain text, not HTML.

### [Friday Dec 11, 2026 · late] · Code · PLAN (docs-only sync, no code)
- **Did:** Synced PRODUCT.md, structure.md, DESIGN.md (stale facts only), seo.md active section, CLAUDE.md, AGENTS.md, and this `## Now` to Audit 1, the SEO Strategy Plan, and live production (`d0e677ac`). Added SUPERSEDED banners to `framer/proudly/positioning.md` and `industries.md`. Updated three dated notes in `_system/geo-core.md` (explicitly authorized).
- **Reminder:** Re-upload `geo-core.md` to the claude.ai project mirror.

### [Friday Dec 11, 2026 · 11:50 PM ET] · Code
- **Did:** Pass 2A (uncommitted): `/guides/` index and two guide articles from the approved vault drafts (new `guides` content collection, Article JSON-LD, scrollable tables), footer Guides link and two contextual links, `/blog` redirects to `/guides/`, `llms.txt` guides section, success heading changed from a hidden h2 to a paragraph, new `public/images/og-proudly.png` wired into BaseLayout.
- **Decided:** No live `<img src="">` was found in the build or on production, so nothing needed removing there. Tables are wrapped at render time (Astro 7 has no rehype plugin without a new dependency).

### [Friday Dec 11, 2026 · 11:15 PM ET] · Code
- **Did:** Pass 1 rebuild (uncommitted): Build/Scale/Partner hubs, pricing ($6k to $10k / $12k+ / $250 / $750), Church Studio, remodeler, Branding, Web Design and AI Visibility pages retired with 301s, Raleigh titles/H1s, new JSON-LD, trailing-slash links, CLF Church and "Coming soon" removed from the logo strip, `positioning.md`/`seo.md`/`llms.txt` rewritten.
- **Decided:** Homepage features Smith Cash and Vital Watch only; Legacy dropped from the featured rows. Clutch is the only `sameAs` URL until other profiles are verified.

### [Thursday Dec 10, 2026 · 01:22 PM ET] · Code
- **Did:** Recorded the December 3 live audit, keyword research, and 90-day content plan in `seo.md`.
- **Decided:** Test kitchen and bath remodeling first, using Legacy Renovations for firsthand examples.

- 2026-12-11 — Alex approved publishing the reviewed homepage, including the Q1 booking tag, ten-client grid, comparison, and first-look inbox form. Release build and all nine repository tests passed.

- 2026-12-11 — Connected the first-look form to the existing Web3Forms inbox route and Turnstile. Website URLs are sent in full, the owner’s email sets Reply-To, and confirmation follows provider acceptance. Verified desktop and phone payloads, rejection/retry, success, and contact defaults with an intercepted provider. Production-domain submission and inbox receipt await release approval.

- 2026-12-11 — Added the approved free first look after How I compare. The local form previews the confirmation with website and email only. Verified placement, validation, back navigation, and no outbound submission at desktop and phone widths. Email delivery is not connected.

- 2026-12-11 — Added the approved How I compare section between featured projects and the founder introduction. Verified copy against the mockup, desktop layout, and pinned questions with horizontal scrolling at 390px and 320px. Local homepage preview.

- 2026-12-11 — Jubala, Timberlake, Bar Marigold, CLF Church, and First Flight Archery now show static Coming soon labels. Verified all five draft URLs are absent from the rendered homepage, static tiles do not open dialogs, and published case links still work. Local preview.

- 2026-12-11 — Refined the client grid hover and focus to a sand surface, clay hairline, and 16px corners. Verified desktop hover, keyboard activation and mobile tap in the local preview.

- 2026-12-11 — Reduced the homepage grid to ten clients at Alex’s request. Bar Marigold now pairs its original menu flower and outlined lettering in a black horizontal lockup. Verified the roster and popup on desktop and phone. Local preview only.

- 2026-12-11 — Added the interactive 13-client homepage section to the booking-tag preview. Verified each linked project inside the dialog, keyboard dismissal and focus return, desktop hover, and mobile tap. Eight links are project previews. Guy Mackey / YWBD, Glenn Middleton, and David Ventures have no confirmed showcase destination. Local only pending release approval.

- 2026-12-11 — Q1 2027 booking tag replaces the homepage location eyebrow and “Start a project” CTAs added. Local build and 1440px/390px browser checks passed. Awaiting release decision.

### [Wednesday Dec 9, 2026 · 11:10 AM] - Code
- **Did:** Stopped form spam: Turnstile added to the shared inquiry form, Web3Forms locked to proudlysites.com with Turnstile on, and the colored focus glow swapped for a darker border ([PR #78](https://github.com/alxwhitley/proudly-sites/pull/78), live). A live test send was accepted and a direct bot-style post was rejected.
- **Decided:** Use Web3Forms Pro Turnstile plus domain restriction instead of a custom server endpoint; Spam Protection Level stays Basic for now.

### Thursday Dec 3, 2026 · 10:57 AM · Code
- **Did:** Updated the opening and eight supporting pages for the growth-focused web partnership. The build, all nine tests, and desktop and mobile preview checks passed.
- **Decided:** Keep prices and monthly support terms intact. [PR #77](https://github.com/alxwhitley/proudly-sites/pull/77) is ready for review before release.

### Tuesday Dec 1, 2026 · Care and production copy

- Prepared Home, Pricing, and Search for review on `codex/care-and-production`. Pricing now shows ongoing plans outside the FAQ. Phone and desktop checks, build, and nine tests passed.

### Tuesday Dec 1, 2026 · Portfolio and pricing review

- Prepared portfolio imagery, pricing and client responsibilities, and search-service copy on `codex/proof-and-pricing` for review. The build, nine existing tests, and desktop and mobile checks passed.

### [Tuesday Dec 1, 2026 · Site readiness PR] — Code

- **Did:** Prepared site-readiness copy and social metadata on `codex/site-readiness`, then incorporated the landed SEO recovery work.
- **Next:** Review PR #74 before release. The remodeler redirect already points to the service page.
