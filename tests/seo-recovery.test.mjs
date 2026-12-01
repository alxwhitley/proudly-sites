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
    "/services/web-design/": "https://www.proudlysites.com/services/web-design/",
    "/services/website-design-for-remodelers/": "https://www.proudlysites.com/services/website-design-for-remodelers/",
    "/work/legacy-renovations/": "https://www.proudlysites.com/work/legacy-renovations/",
    "/studios/church-studio/": "https://www.proudlysites.com/studios/church-studio/",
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
  assert.ok(blocks.length >= 15, `expected the remodeler page in the sitemap, found ${blocks.length}`);
  for (const block of blocks) {
    assert.match(block, /<loc>https:\/\/www\.proudlysites\.com\/[^<]*<\/loc>/);
    assert.match(block, /<lastmod>\d{4}-\d{2}-\d{2}T[^<]+<\/lastmod>/);
  }
  assert.match(xml, /<loc>https:\/\/www\.proudlysites\.com\/services\/website-design-for-remodelers\/<\/loc>/);
  assert.doesNotMatch(xml, /<loc>https:\/\/www\.proudlysites\.com\/clients\/<\/loc>/);
});

test("old urls 301 in vercel.json and specific blog posts beat the catch-all", async () => {
  const config = JSON.parse(await readFile(new URL("vercel.json", root), "utf8"));
  const rules = config.redirects;
  const pair = (source) => rules.find((rule) => rule.source === source);

  const expected = [
    ["/blog/what-the-best-custom-remodeler-websites-do-differently-\\(and-what-yours-can-learn\\)", "/services/website-design-for-remodelers/"],
    ["/blog/framer-vs-wordpress-which-platform-builds-the-better-interior-design-website", "/services/web-design/"],
    ["/blog/your-beautiful-website-is-driving-customers-away", "/services/web-design/"],
    ["/blog/how-i-build-websites-that-earn-trust-for-high-end-craft-businesses", "/about/"],
    ["/blog", "/"],
    ["/works", "/work/"],
    ["/works/legacy-renovations", "/work/legacy-renovations/"],
    ["/works/smith-cash-family-law", "/work/smith-cash-family-law/"],
    ["/works/after-hours-ministry", "/work/after-hours-ministry/"],
    ["/works/strictly-clean-detailing", "/work/strictly-clean-detailing/"],
    ["/faq", "/pricing/"],
    ["/dental-clinics", "/services/web-design/"],
  ];

  for (const [source, destination] of expected) {
    const rule = pair(source);
    assert.ok(rule, source);
    assert.equal(rule.destination, destination);
    assert.equal(rule.statusCode, 301);
    assert.equal(rule.permanent, undefined);
    assert.ok(pair(`${source}/`), `${source} trailing slash`);
  }

  const remodeler = rules.findIndex((rule) => rule.destination === "/services/website-design-for-remodelers/");
  const blogCatchAll = rules.findIndex((rule) => rule.source === "/blog/:path*");
  const legacyWorks = rules.findIndex((rule) => rule.source === "/works/legacy-renovations");
  const worksCatchAll = rules.findIndex((rule) => rule.source === "/works/:path*");
  assert.ok(remodeler >= 0 && remodeler < blogCatchAll);
  assert.ok(legacyWorks >= 0 && legacyWorks < worksCatchAll);
  assert.equal(pair("/blog/:path*").destination, "/");
  assert.equal(pair("/works/:path*").destination, "/work/");
});

test("the remodeler page uses published Legacy proof and is linked from services and the case study", async () => {
  const page = await readDist("/services/website-design-for-remodelers/");
  const services = await readDist("/services/");
  const legacy = await readDist("/work/legacy-renovations/");
  const smith = await readDist("/work/smith-cash-family-law/");

  assert.match(page, /Craftsmanship homeowners can see before they call/);
  assert.match(page, /A Brand Built to Look Established/);
  assert.match(page, /Tony R\., Legacy Renovations/);
  assert.match(page, /href="\/work\/legacy-renovations"/);
  assert.doesNotMatch(page, /affordable/i);
  assert.match(services, /href="\/services\/website-design-for-remodelers"/);
  assert.match(legacy, /href="\/services\/website-design-for-remodelers"/);
  assert.doesNotMatch(smith, /website-design-for-remodelers/);
});
