/**
 * The cable along the bottom of /first-website/.
 * The robot lays it from the laptop to a phone, a bit on every slide. It arrives on the slide marked
 * with .fw-ship, and the phone turns on. Adding or removing slides needs no change here.
 * Everything else (scenes, clicks, counters, QR) comes from learn-right.js.
 */
(function () {
  "use strict";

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

  if (document.readyState === "complete") boot();
  else window.addEventListener("load", boot);
})();
