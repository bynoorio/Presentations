import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const pubDir = path.resolve("public");
const outDir = path.resolve(".taste-skill/ai-swe-2026/slides");
fs.mkdirSync(outDir, { recursive: true });

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  let filePath = path.join(pubDir, urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", [
  "--headless=new",
  "--remote-debugging-port=0",
  "--no-sandbox",
  "--disable-gpu",
  "--window-size=1440,810",
  "--hide-scrollbars",
  "about:blank",
], { stdio: ["ignore", "pipe", "pipe"] });

const wsUrl = await new Promise((resolve, reject) => {
  let buf = "";
  chrome.stderr.on("data", (d) => {
    buf += d.toString();
    const m = buf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
    if (m) resolve(m[1]);
  });
  setTimeout(() => reject(new Error("Chrome timeout")), 15000);
});

const debugPort = wsUrl.match(/:(\d+)\//)[1];
const targets = await fetch(`http://127.0.0.1:${debugPort}/json`).then((r) => r.json());
const pageTarget = targets.find((t) => t.type === "page");

const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let nextId = 1;
const pending = new Map();
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  }
});
function send(method, params = {}) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 1440, height: 810, deviceScaleFactor: 1, mobile: false,
});

await send("Page.navigate", { url: `http://127.0.0.1:${port}/ai-swe-2026/` });
await new Promise((r) => setTimeout(r, 2500));

const info = await send("Runtime.evaluate", {
  awaitPromise: true,
  returnByValue: true,
  expression: `(async () => {
    await document.fonts.ready;
    const loadedFonts = [...document.fonts].filter(f => f.status === "loaded").map(f => f.family + ":" + f.weight);
    const slides = [];
    const hSections = [...document.querySelectorAll(".reveal .slides > section")];
    hSections.forEach((sec, h) => {
      const vSecs = [...sec.querySelectorAll(":scope > section")];
      if (vSecs.length > 0) {
        vSecs.forEach((_, v) => slides.push({ h, v }));
      } else {
        slides.push({ h, v: 0 });
      }
    });
    return { loadedFonts: [...new Set(loadedFonts)], slides };
  })()`
});

console.log("Loaded fonts:", info.result.value.loadedFonts);
const slides = info.result.value.slides;
console.log("Total slides:", slides.length);

const issues = [];
for (let i = 0; i < slides.length; i++) {
  const { h, v } = slides[i];
  const metrics = await send("Runtime.evaluate", {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      Reveal.slide(${h}, ${v}, 99);
      await new Promise(r => setTimeout(r, 2200));
      const cur = Reveal.getCurrentSlide();
      cur.querySelectorAll(".fragment").forEach(f => f.classList.add("visible"));
      const ladderBtn = cur.querySelector('.rung[data-step="2"]');
      if (ladderBtn) ladderBtn.click();
      const pr1 = cur.querySelector('[data-toggle="trap1"]');
      const pr2 = cur.querySelector('[data-toggle="trap2"]');
      const prFix = cur.querySelector('[data-toggle="fix"]');
      if (pr1 && !pr1.classList.contains("is-on-red")) pr1.click();
      if (pr2 && !pr2.classList.contains("is-on-amber")) pr2.click();
      if (prFix && !prFix.classList.contains("is-on-green")) prFix.click();
      const checkFirst = cur.querySelector('.check');
      if (checkFirst && !checkFirst.classList.contains("is-checked")) checkFirst.click();
      await new Promise(r => setTimeout(r, 900));
      const wrapped = [...cur.querySelectorAll(".line > span, .t-mega, .t-huge, .t-big")]
        .filter(el => !el.classList.contains("line") && !el.querySelector(".line"))
        .filter(el => {
          const lh = parseFloat(getComputedStyle(el).lineHeight) || 1;
          const tooTall = el.closest(".line") && el.getBoundingClientRect().height / Reveal.getScale() > lh * 1.5;
          const tooWide = el.scrollWidth > el.clientWidth + 2;
          return tooTall || tooWide;
        })
        .map(el => el.textContent.trim().slice(0, 30));
      const limit = Reveal.getComputedSlideSize().height;
      const wLimit = Reveal.getComputedSlideSize().width;
      const sh = cur.scrollHeight;
      const sw = cur.scrollWidth;
      const head = cur.querySelector("h1, h2");
      const title = head ? head.textContent.replace(/\\s+/g, " ").trim().slice(0, 60) : "";
      const headLines = head ? Math.round(head.getBoundingClientRect().height / (parseFloat(getComputedStyle(head).lineHeight) || 60)) : 0;
      return { sh, limit, sw, wLimit, overflowY: sh - limit, overflowX: sw - wLimit, headLines, title, wrapped };
    })()`
  });
  if (metrics.exceptionDetails) {
    console.error("Eval error:", metrics.exceptionDetails.text);
    continue;
  }
  const m = metrics.result.value;
  const idx = String(i + 1).padStart(2, "0");
  const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 84 });
  fs.writeFileSync(path.join(outDir, `slide-${idx}-h${h}v${v}.jpg`), Buffer.from(shot.data, "base64"));
  let flag = m.overflowY > 4 || m.overflowX > 4 ? " [OVERFLOW!]" : "";
  if (m.wrapped.length) flag += ` [WRAP: ${m.wrapped.join(" | ")}]`;
  console.log(`Slide ${idx} (${h},${v}): ${m.sh}/${m.limit}px h, ${m.sw}/${m.wLimit}px w${flag} — ${m.title}`);
  if (flag) issues.push({ idx, h, v, ...m });
}

console.log("Overflow issues:", issues.length);
ws.close();
chrome.kill();
server.close();
