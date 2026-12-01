import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const fallback = JSON.parse(
  readFileSync(new URL("../data/sitemap-lastmod.json", import.meta.url), "utf8"),
);

/** Page-owned sources. The shared document shell is intentionally not included. */
const STATIC_SOURCES = {
  "/": ["src/pages/index.astro"],
  "/about/": ["src/pages/about.astro"],
  "/contact/": ["src/pages/contact.astro"],
  "/pricing/": ["src/pages/pricing.astro"],
  "/services/": ["src/pages/services/index.astro"],
  "/services/branding/": ["src/pages/services/branding.astro"],
  "/services/web-design/": ["src/pages/services/web-design.astro"],
  "/services/ai-and-search-visibility/": ["src/pages/services/ai-and-search-visibility.astro"],
  "/services/website-design-for-remodelers/": ["src/pages/services/website-design-for-remodelers.astro"],
  "/studios/church-studio/": ["src/pages/studios/church-studio.astro"],
  "/work/": ["src/pages/work/index.astro"],
};

function withTrailingSlash(pathname) {
  if (pathname !== "/" && !pathname.endsWith("/")) return `${pathname}/`;
  return pathname;
}

function sourcesFor(pathname) {
  const path = withTrailingSlash(pathname);
  if (STATIC_SOURCES[path]) return STATIC_SOURCES[path];
  const caseStudy = path.match(/^\/work\/([^/]+)\/$/);
  if (!caseStudy) return [];
  return [
    `src/content/case-studies/${caseStudy[1]}/index.md`,
    "src/pages/work/[slug].astro",
    "src/components/CaseStudy.astro",
  ];
}

function gitLastmod(file) {
  if (!existsSync(path.join(root, file))) return null;
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", file], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return out || null;
  } catch {
    return null;
  }
}

function later(a, b) {
  if (!a) return b ?? null;
  if (!b) return a;
  return Date.parse(a) >= Date.parse(b) ? a : b;
}

export function lastmodForPath(pathname) {
  const path = withTrailingSlash(pathname);
  const fromGit = sourcesFor(path).map(gitLastmod).reduce((newest, date) => later(newest, date), null);
  return later(fromGit, fallback[path] ?? null);
}
