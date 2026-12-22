/**
 * Stage behaviour for /learn-right/
 * - footer contrast on navy and amber slides
 * - numbers that count up when their slide opens
 * - the stack ladder (clicker, click, or keys 0-5)
 * - the pull request diff (clicker, buttons, line click, or keys 1-3)
 * - the language cycle (Python → JS → Java → C++ → One language)
 * - self-playing scenes (data-play), no clicks needed
 * - the small bridge the robot builds along the bottom, one plank per slide
 */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function onSlide(slide) {
    if (!slide) return;
    document.body.classList.toggle("is-dark-slide", slide.classList.contains("navy"));
    document.body.classList.toggle("is-amber-slide", slide.classList.contains("amber"));
    countUp(slide);
  }

  function format(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  function countUp(slide) {
    slide.querySelectorAll("[data-count]").forEach(function (el) {
      var target = Number(el.dataset.count);
      var from = Number(el.dataset.from || 0);
      if (reduceMotion) { el.textContent = format(target); return; }
      var start = performance.now();
      var delay = Number(el.dataset.delay || 150);
      var duration = 1100;
      el.textContent = format(from);
      function tick(now) {
        var t = Math.min(1, Math.max(0, (now - start - delay) / duration));
        var eased = 1 - Math.pow(1 - t, 4);
        el.textContent = format(from + (target - from) * eased);
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function currentSlideHas(root) {
    var current = window.Reveal && Reveal.getCurrentSlide();
    return !!(current && current.contains(root));
  }

  /* ---------- Pull request diff ---------- */

  function initDiff() {
    var root = document.querySelector("[data-pr-diff]");
    if (!root) return;
    var state = { trap1: false, trap2: false, fix: false };
    var btn = {
      trap1: root.querySelector('[data-toggle="trap1"]'),
      trap2: root.querySelector('[data-toggle="trap2"]'),
      fix: root.querySelector('[data-toggle="fix"]')
    };
    var onClass = { trap1: "is-on-red", trap2: "is-on-amber", fix: "is-on-green" };

    function render() {
      root.querySelectorAll('[data-trap="1"]').forEach(function (el) { el.classList.toggle("trap-1-active", state.trap1); });
      root.querySelectorAll('[data-trap="2"]').forEach(function (el) { el.classList.toggle("trap-2-active", state.trap2); });
      root.querySelector('[data-review="1"]').classList.toggle("is-shown", state.trap1);
      root.querySelector('[data-review="2"]').classList.toggle("is-shown", state.trap2);
      root.querySelector("[data-fix]").classList.toggle("is-shown", state.fix);
      Object.keys(btn).forEach(function (k) {
        btn[k].classList.toggle(onClass[k], state[k]);
        btn[k].setAttribute("aria-pressed", String(state[k]));
      });
    }

    function toggle(k) { state[k] = !state[k]; render(); }

    Object.keys(btn).forEach(function (k) { btn[k].addEventListener("click", function () { toggle(k); }); });
    root.querySelectorAll('[data-trap="1"]').forEach(function (el) { el.addEventListener("click", function () { toggle("trap1"); }); });
    root.querySelectorAll('[data-trap="2"]').forEach(function (el) { el.addEventListener("click", function () { toggle("trap2"); }); });

    document.addEventListener("keydown", function (e) {
      if (!currentSlideHas(root) || e.metaKey || e.ctrlKey || e.altKey) return;
      var map = { "1": "trap1", "2": "trap2", "3": "fix" };
      if (map[e.key]) { e.preventDefault(); toggle(map[e.key]); }
    });

    function fromFragments() {
      ["trap1", "trap2", "fix"].forEach(function (k, i) {
        var t = root.querySelector('.step-triggers [data-pr-step="' + (i + 1) + '"]');
        state[k] = t.classList.contains("visible");
      });
      render();
    }

    Reveal.on("fragmentshown", fromFragments);
    Reveal.on("fragmenthidden", fromFragments);
    Reveal.on("slidechanged", function (ev) { if (ev.currentSlide.contains(root)) fromFragments(); });
    render();
  }

  /* ---------- Language cycle ---------- */
  /* Clicker-driven: each step uses the same .strike sweep as the rest of the deck.
     ↓ normally skips fragments. Remap it on this slide so Space and ↓ both step. */

  var LANGS = ["Python", "JavaScript", "Java", "C++", "One language"];
  var LANG_SIZE = { Python: "190px", JavaScript: "112px", Java: "200px", "C++": "200px", "One language": "108px" };

  function initLangCycle() {
    var root = document.querySelector("[data-lang-cycle]");
    if (!root) return;
    var nameEl = root.querySelector("[data-lang-name]");
    var punch = root.querySelector("[data-lang-punch]");
    var step = 0;
    var busy = false;
    var timer = null;
    var queued = null;

    function clearTimer() {
      if (timer) { clearTimeout(timer); timer = null; }
    }

    function paint(next, animate) {
      clearTimer();
      busy = false;
      nameEl.classList.remove("strike", "is-swapping", "is-arriving", "is-final");
      nameEl.style.removeProperty("--sd");
      nameEl.textContent = LANGS[next];
      nameEl.style.fontSize = LANG_SIZE[LANGS[next]] || "160px";
      nameEl.classList.toggle("is-final", next === LANGS.length - 1);
      if (punch) punch.classList.toggle("is-shown", next === LANGS.length - 1);
      if (animate && !reduceMotion) {
        void nameEl.offsetWidth;
        nameEl.classList.add("is-arriving");
      }
      step = next;
      if (queued !== null && queued !== step) {
        var q = queued;
        queued = null;
        goTo(q);
      }
    }

    function swapTo(next) {
      busy = true;
      nameEl.classList.remove("is-arriving", "is-final");
      // Same reviewer's-pen strike used on "syntax" and the habit slides.
      nameEl.style.setProperty("--sd", "0s");
      nameEl.classList.add("strike");
      void nameEl.offsetWidth;
      clearTimer();
      timer = setTimeout(function () {
        nameEl.classList.add("is-swapping");
        timer = setTimeout(function () {
          paint(next, true);
        }, 280);
      }, 520);
    }

    function goTo(next) {
      next = Math.max(0, Math.min(LANGS.length - 1, next));
      if (next === step && !busy) return;
      if (busy) { queued = next; return; }
      if (reduceMotion || next !== step + 1) {
        paint(next, next > step && !reduceMotion);
        return;
      }
      swapTo(next);
    }

    function fromFragments() {
      var max = 0;
      root.querySelectorAll(".step-triggers .fragment.visible").forEach(function (el) {
        max = Math.max(max, Number(el.dataset.langStep));
      });
      goTo(max);
    }

    // ↓ / ↑ step fragments on this slide instead of jumping vertically.
    document.addEventListener("keydown", function (e) {
      if (!currentSlideHas(root) || e.metaKey || e.ctrlKey || e.altKey) return;
      var avail = Reveal.availableFragments();
      if (e.key === "ArrowDown" && avail.next) {
        e.preventDefault();
        e.stopImmediatePropagation();
        Reveal.nextFragment();
      } else if (e.key === "ArrowUp" && avail.prev) {
        e.preventDefault();
        e.stopImmediatePropagation();
        Reveal.prevFragment();
      }
    }, true);

    Reveal.on("fragmentshown", fromFragments);
    Reveal.on("fragmenthidden", fromFragments);
    Reveal.on("slidechanged", function (ev) {
      if (ev.currentSlide.contains(root)) fromFragments();
      else paint(0, false);
    });
    paint(0, false);
  }

  /* ---------- Fragment stepping with ↓ / ↑ ---------- */
  /* Allow ↓ / ↑ to step through fragments on bar-shift and big-picture slides. */

  function initStepFragments() {
    var roots = Array.prototype.slice.call(document.querySelectorAll("[data-bar-steps], [data-step-fragments]"));
    if (!roots.length) return;
    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var active = roots.some(currentSlideHas);
      if (!active) return;
      var avail = Reveal.availableFragments();
      if (e.key === "ArrowDown" && avail.next) {
        e.preventDefault();
        e.stopImmediatePropagation();
        Reveal.nextFragment();
      } else if (e.key === "ArrowUp" && avail.prev) {
        e.preventDefault();
        e.stopImmediatePropagation();
        Reveal.prevFragment();
      }
    }, true);
  }

  /* ---------- Self-playing scenes ---------- */
  /* <div class="stage" data-play="1500 4000 6500"> plays step 1 at 1.5s, step 2 at 4s, and so on
     after the slide opens. Edit the numbers to change the pace. Coming back replays the scene.
     - the stage gets p1, p2, p3... (they stay on), for scene-specific CSS
     - data-on="2" appears at step 2, data-off="3" leaves at step 3
     - data-counts="1:60 3:284" counts to 60 at step 1, then to 284 at step 3
     - data-burst="7" throws confetti at step 7
     - a fragment with data-step="2" plays step 2 on your click instead of on a timer
     Reduced motion and PDF export jump straight to the last timed step. */

  function initScenes() {
    var roots = Array.prototype.slice.call(document.querySelectorAll("[data-play]"));
    if (!roots.length) return;
    var instant = reduceMotion || /print-pdf/.test(location.search) || /[?&]view=print/.test(location.search);
    var timers = [];
    var run = 0;

    roots.forEach(function (root) {
      root.querySelectorAll("[data-burst]").forEach(function (box) {
        for (var i = 0; i < 22; i++) {
          var bit = document.createElement("i");
          var angle = (i / 22) * Math.PI * 2;
          var reach = 90 + (i * 47) % 110;
          bit.style.setProperty("--x", Math.round(Math.cos(angle) * reach) + "px");
          bit.style.setProperty("--y", Math.round(Math.sin(angle) * reach) + "px");
          bit.style.setProperty("--spin", (i * 67) % 360 + "deg");
          box.appendChild(bit);
        }
      });
      root.querySelectorAll("[data-counts]").forEach(function (el) { el.dataset.start = el.textContent; });
    });

    function show(el, n) {
      var clock = el.dataset.fmt === "clock";
      el.textContent = clock ? Math.floor(n / 60) + ":" + String(Math.round(n) % 60).padStart(2, "0") : format(n);
      el.dataset.now = n;
    }

    function countTo(el, target, id) {
      if (instant) { show(el, target); return; }
      var from = Number(el.dataset.now);
      var start = performance.now();
      var turn = el.dataset.turn = String(Number(el.dataset.turn || 0) + 1);
      (function tick(now) {
        if (id !== run || el.dataset.turn !== turn) return;
        var t = Math.min(1, Math.max(0, (now - start) / 900));
        show(el, from + (target - from) * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(tick);
      })(start);
    }

    function step(root, n, id) {
      root.classList.add("p" + n);
      root.querySelectorAll('[data-on="' + n + '"], [data-burst="' + n + '"]').forEach(function (el) { el.classList.add("is-on"); });
      root.querySelectorAll('[data-off="' + n + '"]').forEach(function (el) { el.classList.add("is-off"); });
      root.querySelectorAll("[data-counts]").forEach(function (el) {
        el.dataset.counts.split(" ").forEach(function (pair) {
          var kv = pair.split(":");
          if (Number(kv[0]) === n) countTo(el, Number(kv[1]), id);
        });
      });
    }

    /* Steps that wait for a click */
    function presses(root) { return Array.prototype.slice.call(root.querySelectorAll(".fragment[data-step]")); }

    function unstep(root, n, id) {
      root.classList.remove("p" + n);
      root.querySelectorAll('[data-on="' + n + '"]').forEach(function (el) { el.classList.remove("is-on"); });
      root.querySelectorAll('[data-off="' + n + '"]').forEach(function (el) { el.classList.remove("is-off"); });
      root.querySelectorAll("[data-counts]").forEach(function (el) {
        var before = null;
        var hit = false;
        el.dataset.counts.split(" ").forEach(function (pair) {
          var kv = pair.split(":").map(Number);
          if (kv[0] === n) hit = true;
          if (kv[0] < n) before = kv[1];
        });
        if (hit && before !== null) countTo(el, before, id);
      });
    }

    /* Match the scene to the clicks so far. Waits until the timed steps are done. */
    function follow(root, id) {
      if (!root.classList.contains("p" + times(root).length)) return;
      var list = presses(root);
      list.forEach(function (f) {
        if (f.classList.contains("visible") && !root.classList.contains("p" + f.dataset.step)) step(root, Number(f.dataset.step), id);
      });
      list.reverse().forEach(function (f) {
        if (!f.classList.contains("visible") && root.classList.contains("p" + f.dataset.step)) unstep(root, Number(f.dataset.step), id);
      });
    }

    function reset(root) {
      root.classList.remove("is-again");
      presses(root).forEach(function (f) { root.classList.remove("p" + f.dataset.step); });
      times(root).forEach(function (_, i) { root.classList.remove("p" + (i + 1)); });
      root.querySelectorAll("[data-on], [data-off], [data-burst]").forEach(function (el) { el.classList.remove("is-on", "is-off"); });
      root.querySelectorAll("[data-counts]").forEach(function (el) {
        el.textContent = el.dataset.start;
        el.dataset.now = el.dataset.from || parseFloat(el.dataset.start) || 0;
      });
    }

    function times(root) { return root.dataset.play.trim().split(/\s+/).map(Number); }

    function schedule(root, id) {
      times(root).forEach(function (ms, i) {
        function go() { step(root, i + 1, id); follow(root, id); }
        if (instant) go();
        else timers.push(setTimeout(go, ms));
      });
      /* data-loop="ms": start over, for a slide that waits on screen. The class lets CSS play the way back.
         data-rounds="n": each time around is a different round, data-round 0 to n-1. */
      if (root.dataset.loop && !instant) {
        timers.push(setTimeout(function () {
          reset(root);
          root.classList.add("is-again");
          if (root.dataset.rounds) root.dataset.round = (Number(root.dataset.round) + 1) % Number(root.dataset.rounds);
          schedule(root, id);
        }, Number(root.dataset.loop)));
      }
    }

    function play(slide) {
      var id = ++run;
      timers.forEach(clearTimeout);
      timers = [];
      roots.forEach(function (root) {
        reset(root);
        if (root.dataset.rounds) root.dataset.round = 0;
        if (instant || (slide && slide.contains(root))) schedule(root, id);
      });
    }

    ["fragmentshown", "fragmenthidden"].forEach(function (name) {
      Reveal.on(name, function () { roots.filter(currentSlideHas).forEach(function (root) { follow(root, run); }); });
    });
    Reveal.on("slidechanged", function (ev) { play(ev.currentSlide); });
    if (Reveal.isReady()) play(Reveal.getCurrentSlide());
    else Reveal.on("ready", function (ev) { play(ev.currentSlide); });
  }

  /* ---------- The bridge along the bottom ---------- */
  /* Replaces the progress bar. One plank per slide, one tower per section, all worked out from the deck,
     so adding or removing slides needs no change here. On the closing slide it lifts off the bottom
     and lands exactly on the deck of the big bridge. */

  function initBuild() {
    var svg = document.querySelector(".bb");
    if (!svg) return;
    var W = 1320, DECK = 62, TOP = 26;
    var built = svg.querySelector(".bb-built");
    var bot = svg.querySelector(".bb-bot");
    var slides = Reveal.getSlides();
    var gap = W / slides.length;
    var parts = [];
    var last = -1;
    var walkTimer = null;

    function add(name, attrs, at, delay) {
      var el = svgEl(name, attrs);
      if (delay) el.style.setProperty("--bd", delay.toFixed(2) + "s");
      built.appendChild(el);
      parts.push({ el: el, at: at });
    }

    slides.forEach(function (_, i) {
      add("rect", { class: "bb-plank", x: (i * gap).toFixed(1), y: DECK - 3, width: (gap - 1.5).toFixed(1), height: 6 }, i);
    });

    var starts = [];
    slides.forEach(function (s, i) {
      var h = Reveal.getIndices(s).h;
      if (starts[h] === undefined) starts[h] = i;
    });
    var from = { x: 0, y: DECK };
    starts.forEach(function (at, h) {
      if (h === 0) return;
      var end = h === starts.length - 1;
      var x = end ? W : at * gap;
      var to = { x: x, y: end ? DECK : TOP };
      if (!end) {
        add("path", { class: "bb-tower", d: "M" + (x - 4) + " 84V" + TOP + "M" + (x + 4) + " 84V" + TOP + "M" + (x - 7) + " " + TOP + "H" + (x + 7) }, at);
        add("circle", { class: "bb-lamp", cx: x, cy: TOP - 6, r: 4 }, at);
      }
      var mid = { x: (from.x + to.x) / 2, y: DECK + 8 };
      add("path", { class: "bb-cable", pathLength: 1, d: "M" + from.x + " " + from.y + "Q" + mid.x + " " + mid.y + " " + to.x + " " + to.y }, at);
      var n = Math.max(2, Math.round((to.x - from.x) / gap));
      for (var k = 1; k < n; k++) {
        var t = k / n;
        var y = (1 - t) * (1 - t) * from.y + 2 * t * (1 - t) * mid.y + t * t * to.y;
        if (y < DECK - 4) {
          var hx = (from.x + (to.x - from.x) * t).toFixed(1);
          add("path", { class: "bb-hanger", d: "M" + hx + " " + y.toFixed(1) + "V" + DECK }, at, 0.5 + t * 0.6);
        }
      }
      from = to;
    });

    function lift(slide) {
      var deck = slide.querySelector(".fin .br-deck");
      var on = !!(deck && slide.querySelector(".br-t4.visible"));
      svg.classList.toggle("is-lift", on);
      if (!on) { svg.style.transform = ""; return; }
      var to = deck.getBoundingClientRect();
      var box = svg.parentNode.getBoundingClientRect();
      var k = svg.clientWidth / W;
      var left = parseFloat(getComputedStyle(svg).left);
      var top = window.innerHeight - svg.clientHeight;
      var s = to.width / svg.clientWidth;
      svg.style.transform = "translate(" + (to.left - box.left - left) + "px, " + (to.top + to.height / 2 - top - DECK * k * s) + "px) scale(" + s + ")";
    }

    function update() {
      var slide = Reveal.getCurrentSlide();
      var i = slides.indexOf(slide);
      if (i < 0) return;
      parts.forEach(function (p) { p.el.classList.toggle("is-built", p.at <= i); });
      bot.style.transform = "translate(" + ((i + 0.5) * gap).toFixed(1) + "px, " + (DECK - 3) + "px) scale(0.27)";
      if (i !== last) {
        svg.classList.remove("is-walking", "is-new-tower");
        void svg.getBoundingClientRect();
        if (last >= 0) svg.classList.add(starts.indexOf(i) > 0 && i > last ? "is-new-tower" : "is-walking");
        clearTimeout(walkTimer);
        walkTimer = setTimeout(function () { svg.classList.remove("is-walking", "is-new-tower"); }, 900);
        last = i;
      }
      lift(slide);
    }

    ["slidechanged", "fragmentshown", "fragmenthidden", "resize"].forEach(function (ev) { Reveal.on(ev, update); });
    if (Reveal.isReady()) update();
    else Reveal.on("ready", update);
    svg.classList.add("is-ready");
  }

  /* ---------- Styled QR ---------- */
  /* Hugo renders a plain QR image at build time. Read its modules and redraw them
     as dots with rounded finder eyes. The <img> stays as the no-JS fallback. */

  var SVG_NS = "http://www.w3.org/2000/svg";

  function svgEl(name, attrs) {
    var el = document.createElementNS(SVG_NS, name);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }

  function readModules(img, scale) {
    var c = document.createElement("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    var ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    var px = ctx.getImageData(0, 0, c.width, c.height).data;
    var isDark = function (x, y) { return px[(y * c.width + x) * 4] < 128; };
    var minX = c.width, maxX = -1, minY = c.height;
    for (var y = 0; y < c.height; y++) {
      for (var x = 0; x < c.width; x++) {
        if (isDark(x, y)) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
        }
      }
    }
    var n = Math.round((maxX - minX + 1) / scale);
    var grid = [];
    for (var r = 0; r < n; r++) {
      var row = [];
      for (var col = 0; col < n; col++) {
        row.push(isDark(minX + col * scale + (scale >> 1), minY + r * scale + (scale >> 1)));
      }
      grid.push(row);
    }
    return grid;
  }

  function buildQr(img) {
    var grid = readModules(img, Number(img.getAttribute("data-qr")));
    var n = grid.length;
    var badge = img.getAttribute("data-qr-badge");
    var mid = (n - 1) / 2;
    var maxD = Math.sqrt(2) * mid;

    var svg = svgEl("svg", { viewBox: "0 0 " + n + " " + n, class: img.className + " qr-svg", role: "img", "aria-label": img.alt });
    img.replaceWith(svg);

    var pill = null;
    if (badge) {
      /* Text this small renders too big in Safari, so draw it 10x and scale the group down. */
      var S = 10;
      var b = svgEl("g", { class: "qr-badge" });
      var inner = svgEl("g", { transform: "translate(" + n / 2 + " " + n / 2 + ") scale(" + 1 / S + ")" });
      var bg = svgEl("rect", { class: "qr-badge-bg" });
      var t = svgEl("text", { x: 0, y: 0, class: "qr-badge-text", "text-anchor": "middle" });
      var split = badge.indexOf(".");
      var name = svgEl("tspan", {});
      name.textContent = split > 0 ? badge.slice(0, split) : badge;
      t.appendChild(name);
      if (split > 0) {
        var tld = svgEl("tspan", { class: "qr-badge-tld" });
        tld.textContent = badge.slice(split);
        t.appendChild(tld);
      }
      inner.appendChild(bg);
      inner.appendChild(t);
      b.appendChild(inner);
      svg.appendChild(b);

      var cs = getComputedStyle(t);
      var size = parseFloat(cs.fontSize);
      var ctx = document.createElement("canvas").getContext("2d");
      ctx.font = cs.fontWeight + " 100px " + cs.fontFamily;
      var m = ctx.measureText(badge);
      var k = size / 100;
      var asc = m.actualBoundingBoxAscent * k;
      var desc = m.actualBoundingBoxDescent * k;
      t.setAttribute("y", (asc - desc) / 2);
      var tw = Math.max(m.width * k, t.getComputedTextLength());
      var pw = tw + size * 1.4;
      var ph = asc + desc + size * 0.8;
      bg.setAttribute("x", -pw / 2);
      bg.setAttribute("y", -ph / 2);
      bg.setAttribute("width", pw);
      bg.setAttribute("height", ph);
      bg.setAttribute("rx", ph / 2);
      pill = { x: (n - pw / S) / 2, y: (n - ph / S) / 2, w: pw / S, h: ph / S };
    }

    var gap = 0.7;
    var inEye = function (r, c) { return (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7); };
    var inHole = function (r, c) {
      return pill && c + 1 > pill.x - gap && c < pill.x + pill.w + gap && r + 1 > pill.y - gap && r < pill.y + pill.h + gap;
    };
    var dots = svgEl("g", { class: "qr-dots" });
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (!grid[r][c] || inEye(r, c) || inHole(r, c)) continue;
        var d = Math.sqrt((r - mid) * (r - mid) + (c - mid) * (c - mid)) / maxD;
        var dot = svgEl("circle", { cx: c + 0.5, cy: r + 0.5, r: 0.43, class: "qr-dot" });
        dot.style.setProperty("--qd", (d * 0.9).toFixed(3) + "s");
        dots.appendChild(dot);
      }
    }
    svg.insertBefore(dots, svg.firstChild);

    [[0, 0], [0, n - 7], [n - 7, 0]].forEach(function (p) {
      var g = svgEl("g", { class: "qr-eye" });
      g.appendChild(svgEl("rect", { x: p[1] + 0.5, y: p[0] + 0.5, width: 6, height: 6, rx: 1.6, class: "qr-eye-ring" }));
      g.appendChild(svgEl("rect", { x: p[1] + 2, y: p[0] + 2, width: 3, height: 3, rx: 0.8, class: "qr-eye-core" }));
      svg.insertBefore(g, pill ? svg.lastChild : null);
    });
  }

  function initQr() {
    var family = getComputedStyle(document.documentElement).getPropertyValue("--font").trim();
    var fonts = document.fonts
      ? Promise.all([document.fonts.ready, family ? document.fonts.load("800 36px " + family).catch(function () {}) : null])
      : Promise.resolve();
    document.querySelectorAll("img[data-qr]").forEach(function (img) {
      var loaded = img.complete && img.naturalWidth ? Promise.resolve() : new Promise(function (res) { img.addEventListener("load", res, { once: true }); });
      Promise.all([loaded, fonts]).then(function () { buildQr(img); });
    });
  }

  function boot() {
    if (!window.Reveal) return;
    initQr();
    initDiff();
    initLangCycle();
    initStepFragments();
    initScenes();
    initBuild();
    Reveal.on("slidechanged", function (ev) { onSlide(ev.currentSlide); });
    if (Reveal.isReady()) onSlide(Reveal.getCurrentSlide());
    else Reveal.on("ready", function (ev) { onSlide(ev.currentSlide); });
  }

  if (document.readyState === "complete") boot();
  else window.addEventListener("load", boot);
})();
