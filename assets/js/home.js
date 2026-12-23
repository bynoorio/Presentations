/* The robot hops to the talk you point at and marks its title. Without this, it stays on the latest talk. */
(function () {
  "use strict";

  var links = [].slice.call(document.querySelectorAll(".talk"));
  var bot = document.querySelector(".bot");
  if (!bot) return;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  var on = links[0];

  function floor(link) { return link.parentNode.offsetTop + link.parentNode.offsetHeight; }
  function place() { bot.style.setProperty("--y", floor(on) - floor(links[0]) + "px"); }

  function pick(link) {
    if (link === on) return;
    on.classList.remove("is-on");
    on = link;
    on.classList.add("is-on");
    place();
    if (still.matches) return;
    bot.querySelector(".bot-hop").animate([
      { transform: "none" },
      { transform: "scale(0.94, 1.08)", offset: 0.35 },
      { transform: "scale(1.08, 0.9)", offset: 0.75 },
      { transform: "none" }
    ], { duration: 460, easing: "ease-out" });
    bot.querySelector(".bot-arm").animate([
      { transform: "none" },
      { transform: "rotate(34deg)", offset: 0.4 },
      { transform: "rotate(-30deg)", offset: 0.75 },
      { transform: "none" }
    ], { duration: 620, easing: "ease-in-out" });
  }

  links.forEach(function (link) {
    var wait;
    // A mouse only passing by should not call the robot.
    link.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "mouse") wait = setTimeout(pick, 70, link);
    });
    link.addEventListener("pointerleave", function () { clearTimeout(wait); });
    link.addEventListener("focus", function () { pick(link); });
  });

  new ResizeObserver(place).observe(document.querySelector(".talks"));
})();
