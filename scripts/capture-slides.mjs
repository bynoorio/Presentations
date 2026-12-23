// Takes a picture of every slide, for the homepage.
//
//   node scripts/capture-slides.mjs                 every talk
//   node scripts/capture-slides.mjs learn-right     only this talk (the folder name in content/)
//
// Needs Hugo, Node 22 or newer, and Google Chrome. Set CHROME to use another Chrome path.
// Pictures go to assets/slides/<folder>/001.webp and so on. index.json next to them holds each
// slide's address inside the talk and its title.
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "assets/slides");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const WINDOWS = 5; // Each one is its own Chrome. Tabs in one Chrome wait for each other.
const SCALE = 2 / 3; // 1920x1080 slides, saved at 1280x720.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "slides-"));
const site = path.join(tmp, "site");

const only = process.argv.slice(2);
const talks = fs.readdirSync(path.join(ROOT, "content"), { withFileTypes: true })
  .filter((d) => d.isDirectory() && (!only.length || only.includes(d.name)))
  .map((d) => {
    const front = fs.readFileSync(path.join(ROOT, "content", d.name, "_index.md"), "utf8");
    return { name: d.name, url: front.match(/^url\s*=\s*"(.+?)"/m)?.[1] ?? `/${d.name}/`, draft: /^draft\s*=\s*true/m.test(front) };
  })
  .filter((t) => !t.draft);

const types = { html: "text/html", css: "text/css", js: "text/javascript", svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg", webp: "image/webp", woff: "font/woff", woff2: "font/woff2" };
const server = http.createServer((req, res) => {
  let file = path.join(site, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": types[path.extname(file).slice(1)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const base = `http://127.0.0.1:${server.address().port}`;
execFileSync("hugo", ["-d", site, "--baseURL", base + "/"], { cwd: ROOT, stdio: "ignore" });

const chromes = [];
async function startChrome(n) {
  const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${path.join(tmp, "profile" + n)}`, "--no-first-run", "--hide-scrollbars", "--window-size=1920,1080", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  chromes.push(chrome);
  return new Promise((ok, no) => {
    let log = "";
    chrome.stderr.on("data", (d) => { const m = (log += d).match(/ws:\/\/[^:]+:(\d+)/); if (m) ok(m[1]); });
    setTimeout(() => no(new Error("Chrome did not start")), 20000);
  });
}

async function openWindow(_, n) {
  const port = await startChrome(n);
  const target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((ok) => ws.addEventListener("open", ok));
  const waiting = new Map();
  let id = 0;
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (!waiting.has(m.id)) return;
    const [ok, no] = waiting.get(m.id);
    waiting.delete(m.id);
    if (m.error) no(new Error(m.error.message)); else ok(m.result);
  });
  const send = (method, params = {}) => new Promise((ok, no) => { waiting.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params })); });
  const run = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  // Reduced motion makes every self-playing slide jump to its finished state.
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  return { send, run };
}

const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function load(tab, talk) {
  await tab.send("Page.navigate", { url: base + talk.url });
  for (let i = 0; ; i++) {
    await sleep(200);
    if (await tab.run(`location.pathname === ${JSON.stringify(talk.url)} && !!window.Reveal && Reveal.isReady() && document.readyState === "complete"`).catch(() => false)) break;
    if (i > 100) throw new Error(`${talk.name} did not load`);
  }
  await tab.run(`(async () => {
    const s = document.createElement("style");
    s.textContent = ".rm-mark,.slide-meta,.reveal .controls,.reveal .progress{display:none!important}";
    document.head.append(s);
    await document.fonts.ready;
  })()`);
  return tab.run(`Reveal.getSlides().map((s) => { const i = Reveal.getIndices(s); return [i.h, i.v || 0]; })`);
}

// Returns the slide's title: its heading, or its first line of text.
async function shoot(tab, [h, v], file) {
  await tab.run(`(async () => {
    Reveal.slide(${h}, ${v}, 999);
    await Promise.all([...Reveal.getCurrentSlide().querySelectorAll("img")].map((i) => i.decode().catch(() => {})));
    for (let i = 0; i < 3; i++) {
      await new Promise((ok) => setTimeout(ok, 90));
      document.getAnimations().forEach((a) => { try { a.finish(); } catch {} });
    }
  })()`);
  const title = await tab.run(`(() => {
    const s = Reveal.getCurrentSlide();
    const text = [...s.querySelectorAll("h1,h2,h3,h4")].map((e) => e.innerText).find((t) => t.trim()) || s.innerText;
    const clean = text.replace(/\\s+/g, " ").trim();
    return clean.length > 90 ? clean.slice(0, 87) + "..." : clean;
  })()`);
  const { data } = await tab.send("Page.captureScreenshot", { format: "webp", quality: 80, clip: { x: 0, y: 0, width: 1920, height: 1080, scale: SCALE } });
  fs.writeFileSync(file, Buffer.from(data, "base64"));
  return title;
}

try {
  const tabs = await Promise.all(Array.from({ length: WINDOWS }, openWindow));
  for (const talk of talks) {
    const lists = await Promise.all(tabs.map((t) => load(t, talk))).catch((e) => { console.log(`${talk.name}: skipped (${e.message})`); });
    if (!lists) continue;
    const slides = lists[0];
    const dir = path.join(OUT, talk.name);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    const index = [];
    await Promise.all(tabs.map(async (tab, t) => {
      for (let i = t; i < slides.length; i += WINDOWS) {
        const [h, v] = slides[i];
        const file = `${String(i + 1).padStart(3, "0")}.webp`;
        const title = await shoot(tab, slides[i], path.join(dir, file));
        index[i] = { file, hash: v ? `#/${h}/${v}` : `#/${h}`, title };
      }
    }));
    fs.writeFileSync(path.join(dir, "index.json"), JSON.stringify(index, null, 1) + "\n");
    console.log(`${talk.name}: ${slides.length} slides`);
  }
} finally {
  chromes.forEach((c) => c.kill());
  server.close();
  await sleep(300);
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5 });
}
