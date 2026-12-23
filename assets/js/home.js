/**
 * The homepage room.
 * - puts the talk you point at on the screen, and plays its slides
 * - lets you scrub, or use the left and right arrow keys
 * - reads the color of the slide, so it can light the wall and the audience
 * - arrow keys and edge-aware zoom on the light table
 */
(function () {
  "use strict";

  var room = document.getElementById("room");
  var screen = document.getElementById("screen");
  if (!room || !screen) return;

  var PACE = 2600;
  var QUESTIONS = 4200; // The last slide stays longer. Hands go up.
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var play = document.getElementById("play");
  var scrub = document.getElementById("scrub");
  var count = document.getElementById("count");
  var desc = document.getElementById("desc");
  var open = document.getElementById("open");
  var url = document.getElementById("url");
  var frame = [].slice.call(screen.querySelectorAll(".frame img"));
  var glow = [].slice.call(screen.querySelectorAll(".glow img"));

  var data = JSON.parse(document.getElementById("slides").textContent);
  var talks = [].map.call(document.querySelectorAll(".talk"), function (link, i) {
    return {
      link: link,
      slides: data[i].slides.map(function (s, n) {
        return { src: s.src, href: link.getAttribute("href") + s.hash, title: "Slide " + (n + 1) + ": " + s.title };
      })
    };
  });

  var talk = 0, slide = 0, layer = 0, glowLayer = 0, ticket = 0;
  var paused = reduce, holding = false, visible = true, timer;

  /* ---------- Light ---------- */

  var dot = document.createElement("canvas");
  dot.width = dot.height = 8;
  var ctx = dot.getContext("2d", { willReadFrequently: true });

  function shine(img) {
    ctx.drawImage(img, 0, 0, 8, 8);
    var d = ctx.getImageData(0, 0, 8, 8).data, sum = [0, 0, 0];
    for (var i = 0; i < d.length; i += 4) { sum[0] += d[i]; sum[1] += d[i + 1]; sum[2] += d[i + 2]; }
    // Dark slides still have to light the room, so keep the color and lift the brightness.
    var lift = Math.max(1, 150 / (Math.max.apply(null, sum) / 64 || 1));
    room.style.setProperty("--light", "rgb(" + sum.map(function (n) { return Math.round(n / 64 * lift); }).join(" ") + ")");
  }

  /* ---------- Screen ---------- */

  function swap(layers, on, src) {
    layers[on].src = src;
    layers[on].classList.add("is-on");
    layers[1 - on].classList.remove("is-on");
  }

  function show() {
    var t = talks[talk], s = t.slides[slide], mine = ++ticket;
    var last = t.slides.length > 1 && slide === t.slides.length - 1;
    scrub.max = Math.max(1, t.slides.length);
    scrub.value = slide + 1;
    scrub.style.setProperty("--fill", (t.slides.length > 1 ? slide / (t.slides.length - 1) * 100 : 0) + "%");
    count.textContent = (slide + 1) + " / " + Math.max(1, t.slides.length);
    screen.href = s ? s.href : t.link.getAttribute("href");
    screen.setAttribute("aria-label", "Open the talk at this slide. " + (s ? s.title : t.link.textContent.trim()));
    if (s) scrub.setAttribute("aria-valuetext", s.title);
    room.classList.toggle("is-asking", last);

    if (!s) {
      // No pictures of this talk yet. Show its title.
      screen.querySelector(".cover").textContent = t.link.querySelector(".talk-title").textContent;
      frame.concat(glow).forEach(function (i) { i.classList.remove("is-on"); });
      room.style.removeProperty("--light");
      next();
      return;
    }

    var img = new Image();
    img.src = s.src;
    img.decode().catch(function () {}).then(function () {
      if (mine !== ticket || !img.naturalWidth) return;
      layer = 1 - layer;
      glowLayer = 1 - glowLayer;
      swap(frame, layer, s.src);
      swap(glow, glowLayer, s.src);
      shine(img);
      next();
    });
    for (var i = 1; i < 3; i++) if (t.slides[slide + i]) new Image().src = t.slides[slide + i].src;
  }

  function next() {
    clearTimeout(timer);
    if (paused || holding || !visible || document.hidden) return;
    var n = talks[talk].slides.length;
    timer = setTimeout(function () {
      if (slide < n - 1) { slide++; show(); }
      else pick((talk + 1) % talks.length);
    }, n > 1 && slide === n - 1 ? QUESTIONS : PACE);
  }

  function pick(i) {
    talk = i;
    slide = 0;
    talks.forEach(function (t, k) { t.link.classList.toggle("is-on", k === i); });
    var link = talks[i].link;
    desc.textContent = link.dataset.desc;
    url.textContent = link.dataset.url;
    open.href = link.getAttribute("href");
    show();
  }

  function setPaused(on) {
    paused = on;
    play.classList.toggle("is-paused", on);
    play.setAttribute("aria-label", on ? "Play slides" : "Pause slides");
    next();
  }

  function go(to) {
    setPaused(true);
    slide = Math.min(talks[talk].slides.length - 1, Math.max(0, to));
    if (slide < 0) slide = 0;
    show();
  }

  /* ---------- Controls ---------- */

  talks.forEach(function (t, i) {
    var wait;
    // A mouse only passing by should not change the screen.
    t.link.addEventListener("pointerenter", function (e) {
      if (e.pointerType !== "mouse" || i === talk) return;
      wait = setTimeout(function () { pick(i); }, 110);
    });
    t.link.addEventListener("pointerleave", function () { clearTimeout(wait); });
    t.link.addEventListener("focus", function () { if (i !== talk && t.link.matches(":focus-visible")) pick(i); });
    // On a touch screen, the first tap puts the talk on the screen. The second opens it.
    t.link.addEventListener("click", function (e) {
      if (i === talk || e.metaKey || e.ctrlKey || e.shiftKey) return;
      clearTimeout(wait);
      if (e.pointerType === "touch") { e.preventDefault(); pick(i); }
    });
  });

  play.addEventListener("click", function () { setPaused(!paused); });
  scrub.addEventListener("input", function () { go(scrub.value - 1); });

  // Hold the slide while the mouse is on it, so a click opens the slide you see.
  screen.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { holding = true; next(); } });
  screen.addEventListener("pointerleave", function () { holding = false; next(); });

  // Swipe the screen on a phone.
  var startX = null, swiped = false;
  screen.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; swiped = false; }, { passive: true });
  screen.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) < 40) return;
    swiped = true;
    go(slide + (dx < 0 ? 1 : -1));
  });
  screen.addEventListener("click", function (e) { if (swiped) { e.preventDefault(); swiped = false; } });

  document.addEventListener("keydown", function (e) {
    if (!visible || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (e.target.closest("input, .tiles")) return;
    if (e.key === "ArrowRight") go(slide + 1);
    else if (e.key === "ArrowLeft") go(slide - 1);
  });

  new IntersectionObserver(function (entries) {
    visible = entries[0].isIntersecting;
    next();
  }, { threshold: 0.25 }).observe(room);
  document.addEventListener("visibilitychange", next);

  setPaused(paused);
  pick(0);

  /* ---------- Light table ---------- */

  document.querySelectorAll(".tiles").forEach(function (reel) {
    var tiles = [].slice.call(reel.querySelectorAll("a"));

    // Zoom away from the edges, so a slide never leaves the page.
    function aim(e) {
      var a = e.target.closest && e.target.closest("a");
      if (!a) return;
      var cell = a.parentNode, box = reel.getBoundingClientRect();
      var x = cell.offsetLeft - reel.offsetLeft + cell.offsetWidth / 2;
      a.style.setProperty("--ox", Math.round(x / box.width * 100) + "%");
    }
    reel.addEventListener("pointerover", aim);
    reel.addEventListener("focusin", aim);

    reel.addEventListener("keydown", function (e) {
      var i = tiles.indexOf(document.activeElement);
      if (i < 0) return;
      var top = tiles[0].parentNode.offsetTop, cols = 0;
      while (cols < tiles.length && tiles[cols].parentNode.offsetTop === top) cols++;
      var to = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + cols, ArrowUp: i - cols, Home: 0, End: tiles.length - 1 }[e.key];
      if (to === undefined || !tiles[to]) return;
      e.preventDefault();
      tiles[i].tabIndex = -1;
      tiles[to].tabIndex = 0;
      tiles[to].focus();
    });
  });
})();
