// Notifies IndexNow (Bing and partner search engines) after a deploy.
// Usage: node scripts/ping-indexnow.mjs [buildDir] [--dry-run]

import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const buildDir = resolve(args.find((a) => !a.startsWith("--")) || "public");
const repoRoot = resolve(import.meta.dirname, "..");
const staticDir = join(repoRoot, "static");

// Find the 32-hex-char IndexNow key file under static/.
const keyFile = readdirSync(staticDir).find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) {
  console.error("No 32-character hex IndexNow key file found in static/.");
  process.exit(1);
}

const key = readFileSync(join(staticDir, keyFile), "utf8").trim();
const expectedKey = keyFile.slice(0, -4);
if (key !== expectedKey) {
  console.error(`IndexNow key file mismatch: ${keyFile} contains a different key.`);
  process.exit(1);
}

const sitemapPath = join(buildDir, "sitemap.xml");
if (!existsSync(sitemapPath)) {
  console.error(`Missing sitemap: ${sitemapPath}`);
  process.exit(1);
}

const sitemap = readFileSync(sitemapPath, "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (urlList.length === 0) {
  console.error("No URLs found in sitemap.xml.");
  process.exit(1);
}

const keyLocation = `https://present.bynoor.io/${key}.txt`;
const payload = {
  host: "present.bynoor.io",
  key,
  keyLocation,
  urlList,
};

if (dryRun) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

// Wait for GitHub Pages to publish the key file before pinging IndexNow.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let verified = false;
for (let attempt = 1; attempt <= 6; attempt++) {
  try {
    const res = await fetch(keyLocation, { headers: { "User-Agent": "present-indexnow/1.0" } });
    if (res.ok && (await res.text()).trim() === key) {
      verified = true;
      break;
    }
    console.log(`Waiting for ${keyLocation} (attempt ${attempt}/6: HTTP ${res.status})`);
  } catch (err) {
    console.log(`Waiting for ${keyLocation} (attempt ${attempt}/6: ${err.message})`);
  }
  if (attempt < 6) await sleep(15000);
}

if (!verified) {
  console.error(`Could not verify ${keyLocation} after 6 attempts.`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "User-Agent": "present-indexnow/1.0",
  },
  body: JSON.stringify(payload),
});

if (res.status === 200 || res.status === 202) {
  console.log(`IndexNow accepted ${urlList.length} URLs (HTTP ${res.status}).`);
  process.exit(0);
}

const body = await res.text();
console.error(`IndexNow rejected request (HTTP ${res.status}): ${body}`);
process.exit(1);
