/**
 * The cable along the bottom of /first-website/.
 * The robot lays it from the laptop to a phone, a bit on every slide. It arrives on the slide marked
 * with .fw-ship, and the phone turns on. Adding or removing slides needs no change here.
 * The clock in the corner, the copy buttons on the live slides, and the photo that travels between the intro slides are here too.
 * Everything else (scenes, clicks, counters, QR) comes from learn-right.js.
 */
(function () {
  "use strict";

  /* ?clock=12:20, before or after the # part, also as 12.20 or 12%3A20. Reveal cleans the # part, so head.html keeps the address the page was opened with (window.fwOpened). */
  function askedIn(url) {
    var all = url.match(/[?&]clock=\d\d?(?::|\.|%3A)\d\d/gi);
    /* The last one wins: a new one is typed at the end, after an older one. */
    return all ? all.pop().replace(/^.*=/, "").replace(/\.|%3A/i, ":") : "";
  }
  var opened = askedIn(location.href) || askedIn(window.fwOpened || "");

  function boot() {
    var svg = document.querySelector(".fw-cable");
    if (!window.Reveal || !svg) return;
    var FROM = 80;
    var TO = 1262;
    var slides = Reveal.getSlides();
    var ship = slides.findIndex(function (s) { return s.querySelector(".fw-ship"); });
    if (ship < 1) ship = slides.length - 1;
    var done = svg.querySelector(".fw-cb-done");
    var bot = svg.querySelector(".fw-cb-bot");
    var last = -1;
    var timer = null;

    function update() {
      var i = slides.indexOf(Reveal.getCurrentSlide());
      if (i < 0) return;
      var part = Math.min(1, i / ship);
      var x = FROM + (TO - FROM) * part;
      done.style.strokeDashoffset = String((TO - FROM) * (1 - part));
      bot.style.transform = "translate(" + (part === 1 ? x - 34 : x).toFixed(1) + "px, 70px) scale(0.27)";
      svg.classList.toggle("is-live", i >= ship);
      if (i !== last && last >= 0) {
        svg.classList.remove("is-walking");
        void svg.getBoundingClientRect();
        svg.classList.add("is-walking");
        clearTimeout(timer);
        timer = setTimeout(function () { svg.classList.remove("is-walking"); }, 900);
      }
      last = i;
    }

    Reveal.on("slidechanged", update);
    if (Reveal.isReady()) update();
    else Reveal.on("ready", update);
    svg.classList.add("is-ready");
  }

  /* The clock. On the promise slide (.fw-clock-s) a click turns it back to the real time and it moves to the
     corner. It stays there until the promise is kept (.fw-kept), where it is big again.
     - On the day of the talk (data-date) it is the real time.
     - On localhost it is a rehearsal: it starts at 11:34 when you click on the promise slide.
     - ?clock=12:20 starts it at any time, anywhere, and shows it from the first slide. For visitors on other days it stays on its slides. */
  function clock() {
    var now = document.querySelector(".fw-now");
    if (!window.Reveal || !now) return;
    var root = document.documentElement;
    var promise = document.querySelector(".fw-clock-s");
    var kept = document.querySelector(".fw-kept");
    var slides = Reveal.getSlides();
    var first = slides.indexOf(promise.closest("section"));
    var START = mins(now.dataset.start), TARGET = mins(now.dataset.target), END = mins(now.dataset.end);
    var asked = opened;
    var local = /^(localhost|127\.|10\.|192\.168\.|\[::1\])/.test(location.hostname);
    var KEY = "fw-clock";
    var mood = "";
    var place = "";

    function mins(s) { var p = s.split(":").map(Number); return p[0] * 60 + p[1]; }

    function real() {
      var d = new Date();
      var day = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(function (n) { return String(n).padStart(2, "0"); }).join("-");
      var t = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
      return day === now.dataset.date && t > START - 30 && t < END + 30 ? t : null;
    }

    /* Rehearsal: remember when it started, so a reload does not start it again. */
    function begin(at) { sessionStorage.setItem(KEY, JSON.stringify([Date.now(), at])); }
    if (asked) begin(mins(asked));
    /* Typed after the # in an open page: the page does not load again. */
    window.addEventListener("hashchange", function (ev) {
      var again = askedIn(ev.newURL.split("#")[1] || "");
      if (again) { asked = again; begin(mins(again)); update(); }
    });
    function pretend() {
      var s = JSON.parse(sessionStorage.getItem(KEY) || "null");
      return s ? s[1] + (Date.now() - s[0]) / 60000 : null;
    }

    function time() {
      if (asked) return pretend();
      var t = real();
      if (t !== null || !local) return t;
      if (pretend() === null) begin(START + 4);
      return pretend();
    }

    function hands(el, t) {
      el.style.setProperty("--h", (345 + (t - 690) * 0.5).toFixed(2) + "deg");
      el.style.setProperty("--m", (180 + (t - 690) * 6).toFixed(2) + "deg");
    }

    function slice(from, left) {
      var a = from * 6 * Math.PI / 180, b = a + left * 6 * Math.PI / 180, R = 354;
      if (left >= 60) return "M0-354A354 354 0 1 1 0 354A354 354 0 1 1 0-354Z";
      function at(x) { return (Math.sin(x) * R).toFixed(3) + " " + (-Math.cos(x) * R).toFixed(3); }
      return left <= 0 ? "" : "M0 0L" + at(a) + "A" + R + " " + R + " 0 " + (b - a > Math.PI ? 1 : 0) + " 1 " + at(b) + "Z";
    }

    function draw(t, asking, isKept, tick) {
      /* After the target, on the kept promise, and while they ask questions, it counts to the end. */
      var left = (asking || isKept || t >= TARGET ? END : TARGET) - t;
      var next = isKept ? "green" : asking ? (left > 5 ? "talk" : "red") : t >= TARGET || left <= 5 ? "red" : left <= 15 ? "orange" : left <= 30 ? "yellow" : left <= 45 ? "lime" : "green";
      now.querySelector(".fw-now-left").setAttribute("d", slice(t % 60, left));
      now.querySelector(".fw-ck-hour").style.transform = "rotate(" + (t / 2).toFixed(2) + "deg)";
      now.querySelector(".fw-ck-min").style.transform = "rotate(" + (t * 6 % 360).toFixed(2) + "deg)";
      now.dataset.mood = next;
      if (tick && mood && mood !== next) {
        now.classList.remove("is-new");
        void now.getBoundingClientRect();
        now.classList.add("is-new");
      }
      mood = next;
    }

    function spare(t) {
      var n = Math.floor(END - t);
      var box = kept.querySelector("[data-spare]");
      box.textContent = n > 1 ? n + " minutes" : n === 1 ? "One minute" : n === 0 ? "Zero minutes" : "Almost";
      box.parentNode.querySelector("b").textContent = n < 0 ? "on time." : "to spare.";
    }

    function put(r) {
      now.style.left = r.left + "px"; now.style.top = r.top + "px";
      now.style.width = now.style.height = r.width + "px";
    }

    function corner() {
      var w = innerWidth, h = innerHeight, size = Math.max(54, Math.min(w * 0.046, h * 0.09));
      return { left: w - size - Math.max(12, w * 0.011), top: Math.max(12, h * 0.017) + Math.max(26, w * 0.0146) + 12, width: size };
    }

    function big(stage) { return stage.querySelector(".fw-clock").getBoundingClientRect(); }

    function update(ev) {
      var slide = Reveal.getCurrentSlide();
      var i = slides.indexOf(slide);
      if (i < 0) return;
      var t = time();
      var flat = t === null || innerWidth < 768 || root.classList.contains("mb-stage") || root.classList.contains("rm-remote");
      document.body.classList.toggle("has-clock", !flat);
      if (i === first && !promise.classList.contains("p3") && !asked && real() === null) { sessionStorage.removeItem(KEY); }
      hands(promise, t === null ? START + 4 : t);
      hands(kept, t === null ? TARGET : t);
      spare(t === null ? TARGET : t);
      var isKept = slide.contains(kept);
      var want = flat || (i < first && !asked) || (i === first && !promise.classList.contains("p4")) ? "" : isKept ? "big" : "small";
      if (t !== null) draw(t, !!slide.querySelector(".fw-fin"), isKept, !ev);
      /* On the click of the kept promise, the clock of the slide takes over, so "Live." can land on it. */
      now.classList.toggle("is-on", !!want && !(isKept && kept.classList.contains("p1")));
      if (want === place && !(ev && ev.type === "resize")) return;
      now.classList.remove("is-moving");
      if (want) {
        /* From the big clock of the promise slide, it starts where that one stands. */
        if (!place && i === first) put(big(promise));
        else if (!place) put(isKept ? big(kept) : corner());
        void now.getBoundingClientRect();
        if (!(ev && ev.type === "resize")) now.classList.add("is-moving");
        put(isKept ? big(kept) : corner());
      }
      now.classList.toggle("is-small", want === "small");
      place = want;
    }

    Reveal.on("slidechanged", update);
    window.addEventListener("resize", function (ev) { requestAnimationFrame(function () { update(ev); }); });
    /* The steps of the two slides come from learn-right.js, so watch its classes. */
    [promise, kept].forEach(function (stage) { new MutationObserver(update).observe(stage, { attributes: true, attributeFilter: ["class"] }); });
    setInterval(update, 1000);
    update();
  }

  /* The copy buttons on the live slides. YOU becomes Noor's GitHub name, but only for Noor: on localhost, or on
     the Mac opened with ?deck=. Visitors copy YOU, and put their own name. */
  function copies() {
    var mine = /^(localhost|127\.|\[::1\])/.test(location.hostname) || !!sessionStorage.getItem("rm-deck");

    function textOf(btn) {
      var box = btn.parentNode.querySelector("pre, code").cloneNode(true);
      var hole = box.querySelector(".is-paste");
      if (hole) hole.remove();
      var text = box.textContent.trim() + (hole ? " " : "");
      if (btn.closest(".is-click")) text = text.match(/https:\/\/\S+/)[0];
      return mine ? text.replace(/\bYOU\b/g, btn.closest(".fw-live").dataset.user) : text;
    }

    /* http:// addresses on the local network have no navigator.clipboard. */
    function old(text) {
      var t = document.createElement("textarea");
      t.value = text; t.style.cssText = "position:fixed;top:0;opacity:0";
      document.body.appendChild(t); t.select();
      var ok = document.execCommand("copy");
      t.remove();
      return ok ? Promise.resolve() : Promise.reject();
    }

    document.addEventListener("click", function (ev) {
      var btn = ev.target.closest && ev.target.closest(".fw-copy");
      if (!btn) return;
      ev.stopPropagation();
      function show(name, label) {
        btn.classList.remove("is-done", "is-no");
        btn.classList.add(name); btn.setAttribute("aria-label", label);
        clearTimeout(btn.timer);
        btn.timer = setTimeout(function () { btn.classList.remove(name); btn.setAttribute("aria-label", "Copy"); }, 1800);
      }
      var text = textOf(btn);
      (navigator.clipboard ? navigator.clipboard.writeText(text).catch(function () { return old(text); }) : old(text))
        .then(function () { show("is-done", "Copied"); }, function () { show("is-no", "Copy failed"); });
      /* After a mouse click, Space must move the slides again, not press this button. */
      if (ev.detail) btn.blur();
    }, true);
  }

  /**
   * One photo, three slides: "Hi, I'm Noor", the chairs, and the four stops. Auto-animate moves it, but it finds the
   * start with offsetLeft, which is wrong inside a chair. So we measure where the photo really is on the screen.
   */
  function photo() {
    if (!window.Reveal) return;
    function where(el) { return el.getBoundingClientRect(); }
    Reveal.configure({ autoAnimateMatcher: function (from, to) {
      var a = from.querySelector(".me-pic");
      var b = to.querySelector(".me-pic");
      if (!a || !b) return [];
      /* After the joke the chair is out on the right, so the photo rolls back in from the left. */
      var gone = from.querySelector(".s1-chairs") && from.querySelector(".fragment.visible") && to.querySelector(".s1-route");
      return [{ from: a, to: b, options: { measure: function (el) {
        var r = where(el);
        return gone && el === a ? { x: -r.width * 1.5, y: r.top, width: r.width, height: r.height } : r;
      } } }];
    } });
  }

  function start() { boot(); photo(); clock(); copies(); }
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
})();
