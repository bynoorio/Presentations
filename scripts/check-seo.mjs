// Validates SEO metadata, Schema.org JSON-LD, AI search files, legacy redirects,
// OG share cards, and the no-em-dash writing rule against a built Hugo directory.
// Usage: node scripts/check-seo.mjs [buildDir]

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";

const buildDir = resolve(process.argv[2] || "public");
const repoRoot = resolve(import.meta.dirname, "..");
const errors = [];

const check = (cond, msg) => {
  if (!cond) errors.push(msg);
};

const readText = (path) => readFileSync(path, "utf8");

// 1. Core AI search and discovery files
for (const file of ["sitemap.xml", "llms.txt", "llms-full.txt", "robots.txt"]) {
  const full = join(buildDir, file);
  check(existsSync(full), `Missing ${file} in ${buildDir}`);
  if (existsSync(full)) {
    const content = readText(full);
    check(content.trim().length > 0, `${file} is empty`);
    if (file === "llms.txt" || file === "llms-full.txt") {
      const ents = content.match(/&#\d+;|&(?:amp|lt|gt|quot|apos);/g) || [];
      check(ents.length === 0, `${file} contains escaped HTML entities: ${ents.slice(0, 5).join(", ")}`);
    }
  }
}

// 2. Extract published talk slugs from sitemap.xml
const sitemapPath = join(buildDir, "sitemap.xml");
const slugs = [];
if (existsSync(sitemapPath)) {
  const xml = readText(sitemapPath);
  for (const match of xml.matchAll(/<loc>https:\/\/present\.bynoor\.io\/([^/<]+)\/<\/loc>/g)) {
    slugs.push(match[1]);
  }
}
check(slugs.length > 0, "No talk URLs found in sitemap.xml");

// Helper to parse JSON-LD from HTML (handles minified and unminified attributes)
const parseJsonLd = (html, label) => {
  const match = html.match(/<script[^>]*type=["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/i);
  check(Boolean(match), `${label}: missing JSON-LD script`);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch (err) {
    errors.push(`${label}: invalid JSON-LD (${err.message})`);
    return null;
  }
};

// 3. Validate homepage and every talk page
for (const slug of ["", ...slugs]) {
  const label = slug || "home";
  const htmlPath = slug ? join(buildDir, slug, "index.html") : join(buildDir, "index.html");
  check(existsSync(htmlPath), `${label}: missing ${htmlPath}`);
  if (!existsSync(htmlPath)) continue;

  const html = readText(htmlPath);
  check(html.includes("llms.txt"), `${label}: missing llms.txt reference`);
  check(html.includes("llms-full.txt"), `${label}: missing llms-full.txt reference`);
  check(/property=["']?og:see_also["']?/i.test(html), `${label}: missing og:see_also meta tag`);

  const ld = parseJsonLd(html, label);
  if (ld) {
    const graph = Array.isArray(ld["@graph"]) ? ld["@graph"] : [];
    const person = graph.find((node) => node["@type"] === "Person");
    check(
      person && person["@id"] === "https://bynoor.io/#person" && person.address?.addressLocality === "Amman",
      `${label}: Person node missing canonical @id or Amman address`
    );
    const crumbs = graph.find((node) => node["@type"] === "BreadcrumbList");
    check(
      crumbs && crumbs.itemListElement?.[0]?.item === "https://bynoor.io/",
      `${label}: BreadcrumbList does not start at https://bynoor.io/`
    );

    if (slug) {
      check(
        /property=["']?article:modified_time["']?/i.test(html),
        `${label}: missing article:modified_time meta tag`
      );
      check(
        /<a[^>]*class=["']?slide-speaking["']?[^>]*href=["']?https:\/\/bynoor\.io\/speaking\//i.test(html),
        `${label}: missing visible speaking link in slide chrome`
      );

      const talk = graph.find(
        (node) => Array.isArray(node["@type"]) && node["@type"].includes("PresentationDigitalDocument")
      );
      check(Boolean(talk), `${label}: missing PresentationDigitalDocument in JSON-LD`);
      if (talk) {
        check(
          talk.image && talk.image["@type"] === "ImageObject",
          `${label}: talk image should be an ImageObject`
        );
        check(Boolean(talk.abstract), `${label}: talk missing abstract`);
        check(Boolean(talk.keywords), `${label}: talk missing keywords`);
        check(Boolean(talk.datePublished), `${label}: talk missing datePublished`);
        check(Boolean(talk.dateModified), `${label}: talk missing dateModified`);
      }

      // OG card
      const ogPath = join(repoRoot, "static", "og", `${slug}.png`);
      check(existsSync(ogPath), `${label}: missing OG share card static/og/${slug}.png`);

      // Plain-text Markdown deck
      const mdPath = join(buildDir, slug, "index.md");
      check(existsSync(mdPath), `${label}: missing ${slug}/index.md`);
      if (existsSync(mdPath)) {
        const md = readText(mdPath);
        check(md.includes("## Slides"), `${label}/index.md: missing ## Slides section`);
        check(md.includes("llms-full.txt"), `${label}/index.md: missing llms-full.txt link`);
        check(!md.includes('<aside class="notes">'), `${label}/index.md: leaked speaker notes`);
        const fences = (md.match(/^```$/gm) || []).length;
        check(fences % 2 === 0, `${label}/index.md: unbalanced code fences (${fences})`);
        const ents = md.match(/&#\d+;|&(?:amp|lt|gt|quot|apos);/g) || [];
        check(ents.length === 0, `${label}/index.md: escaped HTML entities: ${ents.slice(0, 5).join(", ")}`);
      }
    }
  }
}

// 4. Validate static legacy redirect pages include noindex, follow
const staticDir = join(repoRoot, "static");
for (const entry of readdirSync(staticDir)) {
  const full = join(staticDir, entry);
  if (!statSync(full).isDirectory() || entry === "og") continue;
  const idx = join(full, "index.html");
  if (!existsSync(idx)) continue;
  const html = readText(idx);
  if (/http-equiv=["']?refresh["']?/i.test(html)) {
    check(
      /<meta[^>]*name=["']?robots["']?[^>]*content=["']?noindex,\s*follow["']?/i.test(html),
      `static/${entry}/index.html: missing noindex, follow meta tag`
    );
  }
}

// 5. Enforce the no-em-dash writing rule across repo text files
const textExts = new Set([".md", ".html", ".txt", ".toml", ".yml", ".yaml", ".js", ".mjs", ".css", ".json"]);
const walk = (dir) => {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      walk(full);
    } else if (textExts.has(extname(name))) {
      const content = readText(full);
      if (content.includes("\u2014")) {
        errors.push(`Em dash (U+2014) found in ${full.slice(repoRoot.length + 1)}`);
      }
    }
  }
};

for (const target of ["content", "layouts", "data", "docs", "scripts"]) {
  walk(join(repoRoot, target));
}
if (existsSync(join(repoRoot, "AGENTS.md")) && readText(join(repoRoot, "AGENTS.md")).includes("\u2014")) {
  errors.push("Em dash (U+2014) found in AGENTS.md");
}

if (errors.length > 0) {
  console.error("SEO and AI search checks failed:");
  for (const err of errors) console.error(` - ${err}`);
  process.exit(1);
}

console.log(`SEO and AI search checks passed (${slugs.length} talks: ${slugs.join(", ")}).`);
