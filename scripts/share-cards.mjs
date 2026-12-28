// Makes the picture people see when a talk is shared (WhatsApp, LinkedIn, X).
// One 1200x630 card for the homepage and one for every talk, in static/og/.
// Run it after adding a talk or changing a title:  node scripts/share-cards.mjs
// Needs Google Chrome and internet (for the Archivo font).

import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const root = join(import.meta.dirname, "..");
const out = join(root, "static/og");
const bot = readFileSync(join(root, "layouts/partials/home-bot.html"), "utf8").replace(/\{\{-.*?-\}\}/gs, "");

const cards = [{ slug: "home", title: "Talks on AI, code, and tech careers", foot: "present.bynoor.io" }];
for (const dir of readdirSync(join(root, "content"))) {
  const file = join(root, "content", dir, "_index.md");
  if (!existsSync(file)) continue;
  const front = readFileSync(file, "utf8").split("+++")[1] || "";
  const get = (key) => front.match(new RegExp(`^${key} = "(.*)"$`, "m"))?.[1];
  const slug = get("url")?.replaceAll("/", "");
  // Same short title as the homepage.
  if (slug) cards.push({ slug, title: get("title").split(": ")[0], foot: `present.bynoor.io/${slug}` });
}

const page = ({ title, foot }) => `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;800&display=block" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { position: relative; width: 1200px; height: 630px; overflow: hidden; background: #141d38; color: #fff; font: 500 32px/1.3 Archivo, Arial, sans-serif; }
  h1 { position: absolute; left: 70px; right: 60px; top: 0; height: 430px; display: flex; align-items: center; font-size: ${title.length > 34 ? 92 : 104}px; font-weight: 800; letter-spacing: -0.035em; line-height: 1.16; }
  h1 span { padding: 0 0.14em; margin-left: -0.14em; box-decoration-break: clone; -webkit-box-decoration-break: clone; background: #f7941d; color: #141d38; }
  .line { position: absolute; left: 70px; right: 70px; top: 478px; height: 3px; background: #35405f; }
  .who { position: absolute; left: 70px; top: 510px; }
  .who b { display: block; font-weight: 600; font-size: 36px; }
  .who i { font-style: normal; color: #b9c0d4; }
  .bot { position: absolute; right: 78px; bottom: 148px; width: 170px; overflow: visible; }
  .limb { fill: none; stroke: #fff; stroke-width: 9; stroke-linecap: round; }
  .shell { fill: #fff; stroke: #141d38; stroke-width: 5; }
  .face { fill: #141d38; } .amber { fill: #f7941d; }
  .smile { fill: none; stroke: #f7941d; stroke-width: 4; stroke-linecap: round; }
  .bot-look { transform: translate(-7px, 0); }
</style>
<h1><div><span>${title}</span></div></h1><div class="line"></div>${bot}
<div class="who"><b>Mohammad Noor Abu Khlaif</b><i>${foot}</i></div>`;

mkdirSync(out, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "share-cards-"));
for (const card of cards) {
  const html = join(tmp, `${card.slug}.html`);
  writeFileSync(html, page(card));
  execFileSync(CHROME, [
    "--headless=new", "--hide-scrollbars", "--window-size=1200,630", "--virtual-time-budget=5000",
    `--user-data-dir=${join(tmp, "chrome")}`, `--screenshot=${join(out, `${card.slug}.png`)}`, `file://${html}`,
  ], { stdio: "ignore", timeout: 60000 });
  console.log(`static/og/${card.slug}.png  ${card.title}`);
}
rmSync(tmp, { recursive: true, force: true });
