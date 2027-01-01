# Proudly Sites: SEO Strategy (`seo.md`)

## Current strategy: Raleigh/Triangle local commercial + Build · Scale · Partner (adopted 2026-12-11)

Canonical plan: `Second Brain/Brands/Proudly/Notes/SEO Strategy Plan.md` (adopted 2026-12-11). Baseline audit: `Audit 2 - SEO and AI-Search Audit.md`. Positioning: `positioning.md` (locked Audit 1). Off-site execution copy: `Off-Site Local SEO Copy Kit.md`. This replaces the December 3 kitchen and bath remodeler plan below, which is **RETIRED**.

**Decision:** Win Raleigh/Triangle commercial intent for established businesses with three hubs, one per offer. One commercial query maps to one page. No city-swap doorway pages. Triangle towns are named naturally on the hubs and in Google Business Profile. Two tracks, never averaged: commercial and local (Google top 10, local pack, GBP) and informational and AI citation (ChatGPT Search, Perplexity, Google AI Overviews via guides plus third-party co-citations).

**Status (verified live 2026-12-11):** Pass 1 (`01fd3279`) and Pass 2A (`d0e677ac`) are live on `https://www.proudlysites.com/`. Pass 2B (`f445670`, Guides #3 to #6) is live and verified (2026-12-12): 20 sitemap URLs, all four new guides 200. Previously (2026-12-11): 16 sitemap URLs, all 200; `/clients/` is `noindex` and excluded; branded 1200x630 OG card; `llms.txt` lists Guides.

### Guardrails

- Narrow Front Door, Deep Back Room: never target Google Ads agency or social media agency Raleigh. Ads and Visibility Capture stay partner-only.
- No vertical-agency battles (remodelers, trades, med-spas, dental, PI law, church templates).
- No city-swap doorway pages.
- Publish a guide only when it clears the firsthand information-gain bar; refresh top guides quarterly with a visible `Last updated` date.
- No em dashes in public copy, never "StoryBrand", no `FAQPage` schema, no unverified `AggregateRating`, no fabricated metrics. Keep Proudly separate from church brands.

### Target map (20 live URLs)

| URL | Target phrases | Title | H1 | Role |
|---|---|---|---|---|
| `/` | Raleigh web partner, web designer Raleigh NC | Raleigh Web Designer for Established Businesses \| Proudly Sites | Custom websites for established Raleigh businesses. | Brand hub |
| `/services/` | web design services Raleigh NC | Build, Scale & Partner Web Services \| Proudly Sites | One Raleigh Web Partner: Build, Scale, and Maintain | Hub overview |
| `/services/custom-websites/` | custom website design Raleigh NC, website redesign Raleigh NC | Custom Website Design in Raleigh, NC \| Proudly Sites | Custom Websites & Redesigns for Raleigh Businesses | Build ($6k to $10k) |
| `/services/complex-websites/` | multi-location website design Raleigh, custom Shopify developer Raleigh NC | Multi-Location & Custom Web Builds in Raleigh \| Proudly | Websites Built for Multi-Location, Commerce & Complexity | Scale ($12k+) |
| `/services/web-partner/` | website maintenance and local SEO Raleigh NC | Ongoing Website Care & Local SEO in Raleigh \| Proudly | Your Dedicated Raleigh Web Partner After Launch | Partner ($250 Care / $750 Growth) |
| `/pricing/` | custom website cost Raleigh NC | Website Design Pricing in Raleigh, NC \| Proudly Sites | Clear, Flat Pricing for Custom Raleigh Websites | Pricing hub, Service schema |
| `/work/` | Raleigh web design portfolio | Raleigh Web Design Portfolio & Case Studies \| Proudly | Selected Work for Established Triangle Businesses | Proof index |
| `/work/smith-cash-family-law/` | brand and legal proof | case-study title | case-study H1 | Flagship case study |
| `/about/` | Alex Whitley Raleigh web designer | About Alex Whitley, Raleigh Web Partner \| Proudly Sites | Meet Alex Whitley, Your Direct Raleigh Web Partner | E-E-A-T, Person schema |
| `/contact/` | inquiry | Start a Website Project in Raleigh \| Proudly Sites | Let's talk about your website. | Conversion |
| `/guides/` | decision-stage discovery | Website Strategy Guides for Business Owners \| Proudly | Practical Website Guides for Established Businesses | Editorial hub |
| `/guides/custom-website-cost-raleigh/` | how much does a custom business website cost in Raleigh | Custom Website Cost in Raleigh, NC (2026-2027) \| Proudly | What Does a Custom Business Website Really Cost in Raleigh? | Spoke #1, links up to `/pricing/` and Build |
| `/guides/outgrowing-wordpress-squarespace/` | when has a business outgrown WordPress or Squarespace | Outgrown WordPress or Squarespace? What Replaces It \| Proudly | When an Established Business Has Outgrown WordPress or Squarespace (And What Replaces It) | Spoke #2, links up to Build, Scale, Partner |
| `/work/legacy-renovations/`, `/work/strictly-clean-detailing/`, `/work/after-hours-ministry/` | secondary portfolio proof | n/a | n/a | Kept secondary off the homepage lead |

### Redirects (vercel.json, 301, verified live)

`/services/web-design/`, `/services/branding/`, `/services/website-design-for-remodelers/`, and old remodeler blog URLs to `/services/custom-websites/`; `/services/ai-and-search-visibility/` to `/services/web-partner/`; `/studios/church-studio/` to `/services/`; **`/blog` and `/blog/` to `/guides/`** (changed from `/` on 2026-12-11 when `/guides/` launched). Non-slash page URLs 308 to the trailing-slash canonical (`trailingSlash: true` in `vercel.json`; Astro `trailingSlash: 'always'`).

### Dropped-query log (geo-core.md section 2b)

| Query family | Why dropped |
|---|---|
| affordable / cheap web designer Raleigh | Conflicts with $6k to $10k and $12k+ positioning |
| website design for remodelers, remodeler websites | Rejected vertical-agency niche (Audit 1); remodeler page retired |
| church website design | Church Studio removed from proudlysites.com |
| lead generation website, Google Ads agency, social media agency Raleigh | Violates Narrow Front Door; Ads and Visibility Capture are partner-only add-ons |
| web designer Cary / Apex / Durham as separate pages | Doorway matrix prohibited (geo-core.md section 12) |
| kitchen and bath remodeler website queries (Dec 3 plan) | 90-day remodeler test retired |

### 90-day roadmap (December 2026 to March 2027)

**Phase 1: Measurement and off-site local authority (weeks 1 to 2, highest ROI; owner Alex; copy in `Off-Site Local SEO Copy Kit.md`)**
1. Verify `sc-domain:proudlysites.com` in Search Console (DNS TXT in Cloudflare), submit `sitemap-index.xml`, request indexing on `/`, the three hubs, `/pricing/`, `/guides/`, and Guides #1 and #2.
2. Update Google Business Profile: primary category Website Designer, service-area business (Raleigh, Cary, Durham, Chapel Hill, Wake Forest, Wake County), Build/Scale/Partner service listings, real photos.
3. Fix conflicting directories: Clutch (remove "budget-friendly", minimum project $5,000+, new bio) and The Manifest (remove "trades / low-code"); resolve stale residential address listings.
4. Review motion: ask 5 to 8 happy clients for detailed Google reviews; target 10 to 15. Link the homepage trust badge to GBP once the real count exists.

**Phase 2: Complete the 6-guide hub-and-spoke cluster (weeks 3 to 10)**
Each guide: 40 to 60 word direct lead answer, 130 to 160 word self-contained buyer-question H2s, 900 to 1,400 words, Alex Whitley byline and dates, 4 to 6 visible FAQ Q&As (no FAQPage schema), upward hub links, lateral links to earlier guides.

| # | Slug | Target hub(s) | Status |
|---|---|---|---|
| 1 | `/guides/custom-website-cost-raleigh/` | `/pricing/`, Build, Scale | LIVE (`d0e677ac`) |
| 2 | `/guides/outgrowing-wordpress-squarespace/` | Build, Scale, Partner | LIVE (`d0e677ac`) |
| 3 | `/guides/organizing-multi-service-website/` (15+ page service site; Smith Cash lessons) | Build, `/work/smith-cash-family-law/` | LIVE (`f445670`) |
| 4 | `/guides/website-retainer-vs-agency-vs-diy/` (what happens after launch; $250 Care vs $750 Growth) | Partner, `/pricing/` | LIVE (`f445670`) |
| 5 | `/guides/redesign-without-losing-google-rankings/` (URL export, 1-to-1 301 map, schema continuity) | Build, Partner | LIVE (`f445670`) |
| 6 | `/guides/multi-location-website-structure/` (location pickers, localized hours and GBP, mobile ordering) | Scale | LIVE (`f445670`) |
| 7 | `/guides/how-long-does-a-custom-website-take/` (stages, where the weeks go, what delays launch) | Build, `/pricing/` | LIVE (auto-publisher, 2026-12-12) |
| 8 | `/guides/how-to-choose-web-designer-raleigh/` (7 questions before signing: who does the work, copy, ownership, rankings, cost, after launch, similar work) | Build, Partner, `/about/` | LIVE (auto-publisher, 2026-12-15) |
| 9 | `/guides/who-writes-website-copy-redesign/` (why redesigns stall at content; owner vs freelancer vs interview-led writer; copywriting scope checklist) | Build, `/pricing/` | LIVE (auto-publisher, 2026-12-20) |
| 10 | `/guides/website-domain-hosting-ownership-checklist/` (who controls the domain, DNS, hosting, and files; contract terms; getting a domain back) | Partner, Build, `/pricing/` | LIVE (auto-publisher, 2027-01-01) |

**Phase 3: Local co-citations and brand mentions (ongoing, 1 to 2 actions a month; zero paid links, geo-core.md section 11)**
Greater Raleigh Chamber (or Cary/Wake Forest) listing; 3 to 5 verified Clutch reviews; 1 to 2 local press or podcast pitches a quarter (Triangle Business Journal, WRAL TechWire, Raleigh business podcasts); 1 to 2 Featured.com (HARO) or Qwoted expert-quote answers a quarter.

**Phase 4: Parked flagship proof (resume when cleared)**
`/work/vital-watch/` (20-page dual-audience site, HIPAA-aware intake; links up to Build and Scale) and `/work/jubala-coffee/` (4 cafes, Toast ordering, Shopify retail and wholesale; primary Scale proof, publish on client clearance).

### Measurement and cadence

**Biweekly Search Console pass (15 minutes; needs 28+ days of data on the domain property).** Export query plus landing page, last 28 days vs prior 28. Track position, clicks, and impressions for `web design raleigh nc`, `custom website design raleigh nc`, `website redesign raleigh nc`, `custom website cost raleigh nc`, `website maintenance raleigh nc`. Flag near-wins (positions 4 to 20) and high-impression, low-CTR pages; check mobile Core Web Vitals (CrUX p75). Log one line in the Monitoring Log (section 13).

**Quarterly AI citation and freshness pass (45 minutes; next March 2027).** Run in ChatGPT Search, Perplexity, and Google AI Overviews; log cited, mentioned, or absent, separately from organic rank. Baseline on 2026-12-11 is ABSENT.

| # | Prompt |
|---|---|
| 1 | Who is a good local web designer in Raleigh NC for an established law firm or healthcare clinic? |
| 2 | How much does a custom multi-page business website cost in Raleigh North Carolina? |
| 3 | Who builds multi-location websites with online ordering and Shopify in Raleigh NC? |
| 4 | Should an established local service business stay on WordPress or rebuild on a custom site? |
| 5 | Who offers ongoing website maintenance and local SEO for established businesses in Raleigh NC without an agency retainer? |

Refresh the top 2 to 3 guides or hubs each quarter with new examples, real Search Console questions, and a fresh visible `Last updated` date.

### Implementation record

- **Pass 1 (`01fd3279`, verified live 2026-12-11):** retired Church Studio and the remodeler, Branding, Web Design, and AI and Search Visibility pages; built the three hubs; rebuilt pricing; new titles and H1s; ProfessionalService, BreadcrumbList, Service, and Person JSON-LD; rewrote `llms.txt`.
- **Pass 2B (`f445670`, live 2026-12-12):** Guides #3 to #6 added from the vault drafts (Article + BreadcrumbList + ProfessionalService JSON-LD, no FAQPage); guides index now in reading order via frontmatter `order`; bidirectional lateral links wired into Guides #1 and #2; one contextual guide link each from `/services/complex-websites/`, `/services/web-partner/`, and `/work/smith-cash-family-law/`; `llms.txt` lists all six guides. Build: 20 sitemap URLs.
- **Pass 2A (`d0e677ac`, verified live 2026-12-11):** `/guides/` with Guides #1 and #2 (Article JSON-LD, no FAQPage); footer and contextual links; `/blog` 301 to `/guides/`; branded `og-proudly.png` with `summary_large_image`; hidden empty `<h2>` removed from the form success state.

---

## RETIRED: December 3, 2026 audit and 90-day editorial plan (kitchen and bath remodeler test)

Kept for the record only. Do not follow. Superseded by the strategy above.


**Decision:** Keep Raleigh as the local hiring market and serve specialist buyers nationally. Start with kitchen and bath remodelers. They are the one audience for which Proudly has both recorded query impressions and a live project that can show a reader exactly how Alex approached the work. Treat this as a 90-day test. Keep the homepage broad.

### Positioning for this quarter

Proudly is Alex Whitley's Raleigh studio for owners of established service businesses whose best work comes through referrals. The moment to write about is familiar: a past client recommends the business, the prospective client opens the website on their phone, and the owner wonders what they'll find. The offer is direct access to Alex for strategy, writing, design and the working site. Use concrete project decisions to show what that buys the owner.

The [original positioning](../../framer/proudly/positioning.md) is the source of record. Smith Cash supplies firsthand buyer language about finding the right service. Jubala informs the more complex buyer hypothesis. Legacy supplies evidence about design decisions. Its relationship to the founder makes it a weak basis for generalizing buyer psychology. Keep pricing on the current pricing page and use the current project stack when discussing implementation. The [industry reference](../../framer/proudly/industries.md) flags its own tiers for review.

### Audit findings and priorities

| Priority | Dec 3 evidence | Recommended action |
|---|---|---|
| 1. Separate buying from evaluating | The remodeler service page and Legacy case study share an H1 and three sections covering identity, inquiry and navigation. The two pages already link to each other. | Keep the project story and detailed design decisions on Legacy. Give the service page a buyer-specific H1, explain what a remodeler receives, what materials the owner supplies, how existing work can be reused, and where to see scope and pricing. Add a descriptive link from the general web-design page near its existing Legacy example. |
| 2. Give educational content a permanent address | The live sitemap has 15 URLs and no articles. Opening /blog/ lands on the homepage. The old remodeler article lands on the remodeler service page. The local Astro blog collection contains only authoring instructions. | Before releasing an article, establish one index and permanent article URLs, link the index from a discoverable page, and include articles in the sitemap. Preserve the working legacy redirect while evaluating its query mix. If real impressions skew toward examples once an equivalent guide exists, reassess its destination. |
| 3. Establish the measurement baseline | The November record covers only the non-www URL-prefix property. Aug 21 to Nov 18 showed 662 impressions and 0 clicks across that property. The old remodeler post received 50 impressions for “remodeler websites,” averaging position 18.7. | Verify the domain-wide or www property and export query + landing page for the last 28 days and preceding 28. These historical numbers cannot establish the current site's traffic or rank. Verify the inquiry form delivers before relying on inquiry totals. |
| 4. Align outside descriptions | The branded search surfaced Proudly’s About page and a Clutch listing describing the studio as “budget-friendly.” Pricing and the studio's positioning emphasize a scoped, founder-led project. | Review that directory description and the public Google Business Profile for a consistent name, site, service category and contact information. Offer completed clients an optional, neutral review request. Consider a credited project feature through an existing client relationship if the client wants to participate. |
| 5. Preserve working search foundations | Chrome rendered all 15 sitemap URLs at 390px. Each returned 200, had one H1, a description, a matching canonical, an Open Graph title, parseable Organization structured data and no measured horizontal overflow. Pricing also has Service structured data. Public robots.txt allows OAI-SearchBot and PerplexityBot. | Retire November’s missing-canonical, missing-social-tags, missing-remodeler-page and broken-old-URL tasks. Recheck these basics when the article template ships. Crawl accessibility alone does not demonstrate indexing or citations. |

Public checks covered the homepage, about, contact, pricing, services index, four individual service pages, the church studio, work index and four case studies. Field Core Web Vitals, Google-selected canonicals, verified profile ownership, current review count, social indexing settings, Google Maps positions and current domain-wide Search Console data remain unmeasured. Search snippets can lag a release: a cached homepage result showed the older Raleigh title while live Chrome showed “Websites for Reputation-Led Businesses | Proudly Sites.”

### Keyword research and page assignments

Priority reflects buyer fit, observed result types and available proof. The one historical impression count is page exposure for Proudly, not monthly market volume. Current volumes, difficulty scores and ranks are unmeasured.

| Priority / searches | What the evidence suggests | One destination and purpose |
|---|---|---|
| First: website design for remodelers; web design for remodeling contractors | Specialist service pages appear for this search. Fairhewn targets kitchen and bath firms directly. Proudly has a corresponding offer and a real build. | Existing remodeler service page. Help an owner decide whether to hire Alex. |
| First: remodeler websites; remodeling website examples; kitchen and bath contractor website examples | Historical Proudly impressions on the first phrase. Current example searches surfaced agency portfolios. A reader needs to see work and understand what to borrow. | New illustrated Legacy walkthrough. Narrow the promise to one real example. Link to case study for the project record and service page for hiring. |
| Next: contractor website project gallery; what should a remodeling contractor put in a project portfolio? | Published contractor gallery guides compete on photo selection and context. Alex can contribute a worked example using one permitted project. | New practical portfolio article if it adds a shot list and caption example beyond the walkthrough. Otherwise expand the walkthrough. |
| Next: what should a remodeling website ask before giving an estimate? | A buyer question derived from the verified Legacy quote flow. Search sampling surfaced broader contractor checklists. Standalone demand is uncertain. | Test as a service-page FAQ first. Promote to an article only with original material and evidence of interest. |
| Maintain: Raleigh web designer; web design for service businesses in Raleigh | The Raleigh sample surfaced providers with service pages, project examples and pricing. Competitive local hiring intent. | General web-design page. Identify Raleigh naturally, show relevant projects, and connect the reader to current pricing. Track the local pack separately. |
| Maintain: custom website redesign cost; how much does Proudly charge? | Proudly already has a live pricing page explaining scope, inclusions and cost drivers. Local studios answer cost questions on their service pages. | Existing pricing page. Link to it from articles wherever a scope decision changes cost. |
| Later: boutique law firm website design; how should a small firm organize several practice areas? | Smith Cash supports a second cluster. No comparable first-party query signal was available. | Retain the existing case study. Revisit expansion after the quarter if enquiries or Search Console favor legal. |

Search samples: [specialist hiring result](https://fairhewn.com/for/remodelers/), [examples portfolio](https://www.contractorgrowthnetwork.com/our-work/), [gallery guide](https://ohspublishing.com/remodeling-contractor-website-gallery/), [Raleigh service and pricing result](https://studio117creative.com/website-design/), [Proudly directory listing](https://clutch.co/profile/proudly-sites). Broad DIY builder, bargain-price and homeowner searches for a remodeling contractor serve different buyers and are excluded.

### 90-day content plan · December 3, 2026 through March 2, 2027

| Work window | Deliverable and reader question | Evidence, next step and release condition |
|---|---|---|
| Dec 3–16 | Baseline and revise the remodeler service page. “Can you build a site that helps homeowners see the kind of work we do?” | Use verified scope, Alex’s process, one short Legacy example, plus pricing and contact links. Put the detailed project narrative on Legacy. Establish article routing and confirm inquiry measurement. |
| Dec 17–30 | First article: **A remodeling website example: how a homeowner gets from a bathroom photo to a quote request.** | Annotate three actual mobile views: entry, relevant service and inquiry. Explain one decision per image and where the owner can apply it. Use approved images and show the actual route. Link to Legacy and the remodeler offer. Draw on the existing Q4 social theme “A referral still checks the website” for a short companion excerpt. |
| Dec 31–Jan 13 | Second article: **What to put in a kitchen or bath remodel portfolio when the photos all look good.** | Work through one project: select a lead photo, show a detail, and write a caption explaining the scope. Include a reusable photo-and-caption checklist. Confirm project facts and usage rights. Link back to the walkthrough. If those materials are thin, improve the first guide. |
| Jan 14–27 | Test the quote-request question on the service page. Prepare **What should a remodeler ask on a website quote form?** | Compare the actual Legacy first step with a longer intake Alex could reasonably defer until a call. Label proposed fields as recommendations. Link to the worked example. Release a separate guide only if a real prospect question or search data warrants the depth. |
| Jan 28–Feb 10 | Answer **Does my remodeling business need a full website redesign or a better portfolio?** | Draft a decision table covering missing photos, hard-to-find services and a difficult mobile inquiry path. For each, show the smallest sensible fix, including what the owner can do alone. Link scope questions to existing pricing. Publish when Alex can support the distinction with observed examples. |
| Feb 11–24 | Improve the page buyers are actually finding. | Compare consecutive 28-day windows by query and URL. If example searches reach the service page, make the guide easier to find there. If commercial impressions lead to the guide, strengthen its contextual link to the offer. If signals remain thin, inspect index status and gather prospect questions before expanding. |
| Feb 25–Mar 2 | Review the quarter and select the next investment. | Repeat citation and local checks, tally qualified inquiries, record which guide buyers used, refresh the strongest page and decide whether to deepen remodeling or test Smith Cash as the next cluster. |

**Repeatable routine.** Every other week, review search queries and recent sales questions, choose one question, and gather one piece of firsthand evidence. Draft from the example. Review factual claims, image rights, links, and mobile rendering in one batch. Alex approves the reader-facing piece before it goes live. Use the next cycle to improve an existing page whenever the evidence supports that choice. Publishing windows are editorial targets.

**Measurement.** Record the page, query, impressions, clicks, and average position for each mapped commercial term. Record qualified inquiries separately with discovery source and any article the owner recalls. For AEO, use the same questions and location context each quarter on ChatGPT Search, Perplexity and Google AI Overviews. Record date, engine, exact prompt, cited URL, and whether Proudly was linked, named, absent from an observed answer, or no answer was available. Start with the portfolio question, the quote-form question, and “Who designs websites for referral-based remodeling companies in Raleigh?” On Dec 3 the public engine interfaces did not return inspectable answers to the probe. All three baselines are unmeasured. A standard web result is not an AI citation. Use the Search Console generative AI report for Google exposure when property access is available.

**Method update.** Google documents generative AI performance reporting and describes its normal search quality systems as the foundation of AI visibility. Treat fixed section lengths and numerical citation multipliers in the shared playbook as unverified heuristics. For these guides, lead with a direct answer and give readers an original, identifiable example that supports it. [Google AI guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Google reporting update](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation) · [OpenAI publisher guidance](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq) · [Google local guidance](https://support.google.com/business/answer/7091)

## Earlier setup record · November 21, 2026

The dated findings below are retained for comparison. Use the December audit above for current page status.

**Status:** draft (2026-11-21), not approved by Alex
**Lane:** Proudly (agency's own site)
**Last full pass:** none (setup draft 2026-11-21)
**Method:** `~/websites/_system/geo-core.md`. Build spec: `~/websites/_system/on-page-spec.md`. Operations: `~/websites/_system/seo/` (start at `README.md`; first-time steps in `setup.md`).

## Site card

| Field | Value |
|---|---|
| Lane | Proudly |
| Production URL | https://www.proudlysites.com/ (non-www 308 redirects to www) |
| Platform / deploy | Astro 7, deployed per `AGENTS.md` (Vercel per `CLAUDE.md`; served through Cloudflare). Push or deploy only when Alex asks. |
| Search Console property | `https://proudlysites.com/` (URL-prefix, non-www) with service account access. **Gap:** live site is on www. Add `sc-domain:proudlysites.com`. |
| Business and location | Custom websites for reputation-led service businesses; Alex Whitley, Raleigh NC; works nationwide |
| Main CTA | Contact / book a call (`/contact/`); pricing on `/pricing/` |
| Status | live (Astro build replaced Framer) |
| Pass cadence | biweekly |

### Technical status (from code and live checks, 2026-11-21)

| Check | Status | Evidence |
|---|---|---|
| `site` / sitemap | ok | `site: https://www.proudlysites.com`, `@astrojs/sitemap`; `robots.txt` lists `sitemap-index.xml`; Search Console last read it 2026-11-18 |
| Canonical | missing | no `rel="canonical"` in `src/layouts/BaseLayout.astro`; none on live home |
| Robots / indexing | ok | `noindex` prop used on `/clients` |
| Titles and meta | partial | home: "Proudly Sites \| Custom Websites in Raleigh, NC" (good); services: "Web Design · Proudly Sites" (brand pattern, not phrase-first) |
| Open Graph | missing | no `og:` tags in layout |
| Schema | partial | `Service` JSON-LD on `/pricing` only; no Organization / LocalBusiness sitewide |
| Hub pages | ok | `/services/` with web-design, branding, ai-and-search-visibility; `/studios/church-studio/` |
| Old URLs | broken | `/blog/what-the-best-custom-remodeler-websites-do-differently-(and-what-yours-can-learn)` had impressions for "remodeler websites" (pos 18.7) and now 404s on www; blog removed 2026-08-11 |

---

## Strategy sections 0-10

Positioning doc: `~/websites/framer/proudly/positioning.md` (agency positioning; banned language in section 9, pricing $4,000-8,000). Fill sections 0-10 from `~/websites/_system/seo-template.md` during setup (`setup.md` section 4). Until then this file carries only the site card, targets marked `to verify`, and the log.

The earlier `framer/proudly/seo.md` is VOID (test run against the old Framer site). Three findings from it survive and carry here: Phase 0 drift corrections, the `alexwhitley.org` / "Proudly Web Services" duplicate identity, and the indexation check.


---

## 11. Search Console

Property: `https://proudlysites.com/` (non-www URL-prefix). Sitemap `https://proudlysites.com/sitemap-index.xml` last downloaded 2026-11-18, 0 errors.

Baseline 2026-08-21 to 2026-11-18 (non-www only, so mostly pre-rebuild URLs): 0 clicks, 662 impressions, average position 37.5. Only 2 URLs appear: `/about` and the removed remodeler blog post.

Local place list: raleigh, triangle, north carolina.

## 12. Targeted keywords

Candidates only. Nothing here is verified unless the Evidence column cites Search Console or a SERP read. Method: `~/websites/_system/seo/compact-keywords.md`.

| Phrase | Intent | Target page | Status | Evidence | Position (date) |
|---|---|---|---|---|---|
| web designer raleigh nc | buying, local | /services/web-design/ (retitle) or new compact page | to verify | carried from VOID seo.md; no current GSC data (property gap) |  |
| website design for remodelers | buying | new `/services/website-design-for-remodelers/` linked from `/work/legacy-renovations/` | to verify | old blog URL got 50 impressions for "remodeler websites", pos 18.7 (GSC 2026-08-21 to 11-18) |  |
| church website design | buying | /studios/church-studio/ (retitle phrase-first) | to verify | page exists; no data |  |
| law firm website design | buying | new compact page from the Smith Cash case study | to verify | none; check page one first |  |
| affordable website design | buying | none | rejected for now | conflicts with $4,000-8,000 pricing and positioning section 9; revisit only if positioning adds a budget offer |  |

## Gaps to fix (ranked)

1. Add `sc-domain:proudlysites.com` in Search Console and grant the service account (Alex). Without it the pass sees almost nothing.
2. 301 the old remodeler blog URL to the closest live page, or rebuild it as the remodeler compact page and 301 to that.
3. Add canonical and Open Graph tags to `BaseLayout.astro`.
4. Service page titles phrase-first ("Web Design for Service Businesses in Raleigh | Proudly Sites").
5. Organization / ProfessionalService schema sitewide from one data file.
6. Resolve the `alexwhitley.org` duplicate identity (carried from the VOID audit).

## Open decisions

| Decision | Blocks | Owner |
|---|---|---|
| Add the domain property and grant the service account | all monitoring | Alex |
| Keep a blog or not (removed Aug 11); where informational spokes live | spokes, citation track | Alex |
| Any budget offer that would make "affordable" honest | budget-modifier keywords | Alex |

## 13. Monitoring log

Appended by the recurring pass (`~/websites/_system/seo/monitoring.md`), one line each, newest at the bottom.

- 2026-11-21 · pass: setup draft · GSC non-www property: 0 clicks / 662 impr / pos 37.5 (90d). Needs domain property. No changes made.
