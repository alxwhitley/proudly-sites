import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function readDist(pathname) {
  const file = pathname === "/" ? "index.html" : `${pathname.replace(/^\//, "").replace(/\/$/, "")}/index.html`;
  return readFile(new URL(`dist/${file}`, root), "utf8");
}

test("indexable pages emit one self-referencing www canonical with a trailing slash", async () => {
  const pages = {
    "/": "https://www.proudlysites.com/",
    "/about/": "https://www.proudlysites.com/about/",
    "/services/custom-websites/": "https://www.proudlysites.com/services/custom-websites/",
    "/services/complex-websites/": "https://www.proudlysites.com/services/complex-websites/",
    "/services/web-partner/": "https://www.proudlysites.com/services/web-partner/",
    "/pricing/": "https://www.proudlysites.com/pricing/",
    "/work/legacy-renovations/": "https://www.proudlysites.com/work/legacy-renovations/",
  };

  for (const [pathname, canonical] of Object.entries(pages)) {
    const html = await readDist(pathname);
    const tags = html.match(/<link rel="canonical" href="[^"]+">/g) ?? [];
    assert.deepEqual(tags, [`<link rel="canonical" href="${canonical}">`], pathname);
    assert.doesNotMatch(html, /name="robots" content="noindex/);
  }
});

test("the unlisted clients page stays noindex and has no canonical", async () => {
  const html = await readDist("/clients/");
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  assert.doesNotMatch(html, /rel="canonical"/);
});

test("every sitemap url has a lastmod", async () => {
  const xml = await readFile(new URL("dist/sitemap-0.xml", root), "utf8");
  const blocks = xml.match(/<url>[\s\S]*?<\/url>/g) ?? [];
  assert.ok(blocks.length >= 12, `expected the Build, Scale, and Partner pages in the sitemap, found ${blocks.length}`);
  for (const block of blocks) {
    assert.match(block, /<loc>https:\/\/www\.proudlysites\.com\/[^<]*<\/loc>/);
    assert.match(block, /<lastmod>\d{4}-\d{2}-\d{2}T[^<]+<\/lastmod>/);
  }
  for (const path of ["services/custom-websites", "services/complex-websites", "services/web-partner"]) {
    assert.match(xml, new RegExp(`<loc>https://www\\.proudlysites\\.com/${path}/</loc>`));
  }
  for (const gone of ["studios/church-studio", "services/website-design-for-remodelers", "services/web-design", "services/branding", "services/ai-and-search-visibility"]) {
    assert.doesNotMatch(xml, new RegExp(`/${gone}/`));
  }
  assert.doesNotMatch(xml, /<loc>https:\/\/www\.proudlysites\.com\/clients\/<\/loc>/);
});

test("old urls 301 in vercel.json and specific blog posts beat the catch-all", async () => {
  const config = JSON.parse(await readFile(new URL("vercel.json", root), "utf8"));
  assert.equal(config.trailingSlash, true);
  const rules = config.redirects;
  const pair = (source) => rules.find((rule) => rule.source === source);

  const expected = [
    ["/blog/what-the-best-custom-remodeler-websites-do-differently-\\(and-what-yours-can-learn\\)", "/services/custom-websites/"],
    ["/blog/framer-vs-wordpress-which-platform-builds-the-better-interior-design-website", "/services/custom-websites/"],
    ["/blog/your-beautiful-website-is-driving-customers-away", "/services/custom-websites/"],
    ["/blog/how-i-build-websites-that-earn-trust-for-high-end-craft-businesses", "/about/"],
    ["/blog", "/guides/"],
    ["/works", "/work/"],
    ["/works/legacy-renovations", "/work/legacy-renovations/"],
    ["/works/smith-cash-family-law", "/work/smith-cash-family-law/"],
    ["/works/after-hours-ministry", "/work/after-hours-ministry/"],
    ["/works/strictly-clean-detailing", "/work/strictly-clean-detailing/"],
    ["/faq", "/pricing/"],
    ["/dental-clinics", "/services/custom-websites/"],
    ["/services/web-design", "/services/custom-websites/"],
    ["/services/branding", "/services/custom-websites/"],
    ["/services/website-design-for-remodelers", "/services/custom-websites/"],
    ["/services/ai-and-search-visibility", "/services/web-partner/"],
    ["/studios/church-studio", "/services/"],
  ];

  for (const [source, destination] of expected) {
    const rule = pair(source);
    assert.ok(rule, source);
    assert.equal(rule.destination, destination);
    assert.equal(rule.statusCode, 301);
    assert.equal(rule.permanent, undefined);
    assert.ok(pair(`${source}/`), `${source} trailing slash`);
  }

  const remodeler = rules.findIndex((rule) => rule.source.startsWith("/blog/what-the-best-custom-remodeler"));
  const blogCatchAll = rules.findIndex((rule) => rule.source === "/blog/:path*");
  const legacyWorks = rules.findIndex((rule) => rule.source === "/works/legacy-renovations");
  const worksCatchAll = rules.findIndex((rule) => rule.source === "/works/:path*");
  assert.ok(remodeler >= 0 && remodeler < blogCatchAll);
  assert.ok(legacyWorks >= 0 && legacyWorks < worksCatchAll);
  assert.equal(pair("/blog/:path*").destination, "/");
  assert.equal(pair("/works/:path*").destination, "/work/");
});

test("retired routes are gone and the three hubs link to each other and to pricing", async () => {
  const services = await readDist("/services/");
  for (const href of ["/services/custom-websites/", "/services/complex-websites/", "/services/web-partner/", "/pricing/"]) {
    assert.match(services, new RegExp(`href="${href}"`), href);
  }
  for (const gone of ["dist/studios", "dist/services/web-design", "dist/services/branding", "dist/services/website-design-for-remodelers", "dist/services/ai-and-search-visibility"]) {
    await assert.rejects(readFile(new URL(`${gone}/index.html`, root)), gone);
  }
});

test("public pages carry no retired offers, prices, or labels", async () => {
  const pages = ["/", "/services/", "/services/custom-websites/", "/services/complex-websites/", "/services/web-partner/", "/pricing/", "/about/", "/work/", "/contact/"];
  for (const pathname of pages) {
    const html = await readDist(pathname);
    for (const banned of [/Church Studio/i, /CLF Church/, /Coming soon/i, /\$4,000/, /\$8,000/, /\$120/, /\$350/, /unlimited/i, /StoryBrand/i, /FAQPage/]) {
      assert.doesNotMatch(html, banned, `${pathname} ${banned}`);
    }
    assert.doesNotMatch(html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, ""), /\u2014/, `${pathname} em dash`);
  }
});

test("sitewide JSON-LD: ProfessionalService on every page, Service on hubs, Person on about", async () => {
  const types = (html) => (html.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) ?? []).map((tag) => JSON.parse(tag.replace(/<script[^>]*>|<\/script>/g, "").replace(/\\u003c/g, "<"))["@type"]);
  assert.ok(types(await readDist("/")).includes("ProfessionalService"));
  for (const hub of ["/services/custom-websites/", "/services/complex-websites/", "/services/web-partner/"]) {
    const t = types(await readDist(hub));
    assert.ok(t.includes("ProfessionalService") && t.includes("Service") && t.includes("BreadcrumbList"), hub);
  }
  assert.ok(types(await readDist("/about/")).includes("Person"));
});

test("guides index and both articles are published with Article, breadcrumb, and no FAQPage schema", async () => {
  const types = (html) => (html.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) ?? []).map((tag) => JSON.parse(tag.replace(/<script[^>]*>|<\/script>/g, "").replace(/\\u003c/g, "<")));
  const index = await readDist("/guides/");
  assert.match(index, /Practical Website Guides for Established Businesses/);
  assert.match(index, /<title>Website Strategy Guides for Business Owners \| Proudly<\/title>/);
  for (const slug of ["custom-website-cost-raleigh", "outgrowing-wordpress-squarespace"]) {
    assert.match(index, new RegExp(`href="/guides/${slug}/"`));
    const html = await readDist(`/guides/${slug}/`);
    const blocks = types(html);
    const article = blocks.find((b) => b["@type"] === "Article");
    assert.ok(article, slug);
    assert.equal(article.mainEntityOfPage["@id"], `https://www.proudlysites.com/guides/${slug}/`);
    assert.equal(article.author.url, "https://www.proudlysites.com/about/");
    assert.ok(blocks.some((b) => b["@type"] === "ProfessionalService"));
    const crumbs = blocks.find((b) => b["@type"] === "BreadcrumbList").itemListElement.map((i) => i.name);
    assert.deepEqual(crumbs.slice(0, 2), ["Home", "Guides"]);
    assert.ok(!blocks.some((b) => b["@type"] === "FAQPage"));
    assert.match(html, /Last updated/);
    assert.match(html, /class="table-scroll"/);
  }
});

test("homepage and pricing titles match the approved search titles", async () => {
  assert.match(await readDist("/"), /<title>Raleigh Web Designer for Established Businesses \| Proudly Sites<\/title>/);
  assert.match(await readDist("/pricing/"), /<title>Website Design Pricing in Raleigh, NC \| Proudly Sites<\/title>/);
});

test("lead forms expose a form id and the layout keeps the GA4 tag", async () => {
  const home = await readDist("/");
  assert.match(home, /G-X26L92QQ80/);
  assert.match(home, /data-form-id="free_first_look"/);
  assert.match(home, /click_phone/);
  assert.match(home, /click_email/);
  assert.match(await readDist("/contact/"), /data-form-id="contact"/);
  assert.match(await readDist("/pricing/"), /data-form-id="pricing"/);
  assert.match(await readDist("/contact/"), /generate_lead/);
});

test("form success heading is not rendered as an empty or hidden h2 on pricing and contact", async () => {
  for (const pathname of ["/pricing/", "/contact/"]) {
    const html = await readDist(pathname);
    assert.doesNotMatch(html, /<h2[^>]*>\s*<\/h2>/);
    assert.doesNotMatch(html, /<h2[^>]*>Message sent<\/h2>/);
  }
  for (const pathname of ["/", "/services/"]) assert.doesNotMatch(await readDist(pathname), /src=""/);
});
