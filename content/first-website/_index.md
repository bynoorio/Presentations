+++
title = "Build Your First Real Website with AI: From Idea to Live URL"
description = "From an empty folder to a live link. Git, GitHub, a plan, a skill, a connector, and one real website, built live."
date = 2026-12-27
outputs = ["Reveal", "Talk"]
url = "/first-website/"
weight = 1
topics = ["AI-Assisted Web Development", "Git and GitHub", "HTML, CSS, and JavaScript", "Agent Skills", "Connectors and MCP", "Supabase", "GitHub Pages"]
# The live site the room opens. The "Phones out. Again." slide shows this address and its QR code.
demo_url = "https://mohnoor94.github.io/partner-finder/"

# The clock in the top right corner. It shows on this day only. target is when Noor wants to finish, end is when the room has to be free.
[clock]
date = "2026-12-29"
start = "11:30"
target = "12:45"
end = "13:00"

[reveal_hugo]
transition = "none"
background_transition = "none"
center = false
auto_animate_duration = 0.8
auto_animate_easing = "cubic-bezier(0.22, 1, 0.36, 1)"

# For search engines, AI tools, and shared links. Same facts as src/data/speaking.js in the bynoor.io repo.
[about]
summary = "Build a real website with AI, live: plan it, build it, design it, save the data, and put it online with GitHub Pages."
audience = "Students"
event = "Al Hussein Technical University (HTU), Amman"
# Remove this line when the talk is on bynoor.io/speaking/.
speaker_page = false
covers = [
  "You decide, AI types, you check: how to build with AI without gambling",
  "Git and GitHub from the first empty folder, with one commit for each step",
  "A short written plan before any code, so AI builds what you asked for",
  "Three files, three jobs: where to look when the page breaks",
  "Switching AI tools in the middle, because SPEC.md and AGENTS.md carry the project",
  "A skill for the design, and a connector for the database",
  "Saving data in Supabase, so everyone sees the same page",
  "Going live on GitHub Pages, on every phone in the room",
]
+++

{{< slide class="navy" >}}

<div class="stage cv fw fw-cover" data-play="1500 3400" data-loop="10500">
  <div class="cover-top in"><span class="t-small">Al Hussein Technical University · HTU</span><span class="t-small">Amman, 2026</span></div>
  <h1 class="t-big cv-title">
    <span class="line cv-l1"><span>Build Your First</span></span>
    <span class="line"><span class="d1"><span class="fw-real">Real</span> Website</span></span>
    <span class="line cv-l1"><span class="d2">with AI</span></span>
  </h1>
  <div class="fw-strip in d5" aria-hidden="true">
    <span class="fw-strip-lap"><i></i></span><span class="fw-strip-floor"></span>
    <svg class="fw-strip-bot" viewBox="-110 -205 260 210"><g class="fw-body">{{< fw-robot >}}<g class="fw-parcel"><rect x="58" y="-92" width="84" height="62" rx="9"/><circle cx="78" cy="-72" r="8"/><path d="M94-74H128M72-50H124"/></g></g></svg>
    <b class="fw-strip-l is-a">my laptop</b><b class="fw-strip-l is-b">your phone</b>
  </div>
  <div class="fw-cvp in d4"><div class="fw-cvp-in">{{< fw-qr >}}<b>It’s live.</b></div><i aria-hidden="true"></i></div>
  <div class="cover-foot in d6">
    <div><div class="cover-name">Mohammad Noor Abu Khlaif</div><div class="t-small">bynoor.io</div></div>
    <a class="cover-url" href="https://present.bynoor.io/first-website/">present.bynoor.io/first-website</a>
  </div>
</div>

{{% note %}}
**11:30 · Opening (30 sec).** Plays alone, in a loop, while people sit down.
- The robot carries one card from my laptop to your phone. That is the whole session in one picture. The QR on the phone is real, but do not mention it. We say it on the last slide.
- Do not introduce yourself yet. Go straight → to the phones.
- Never point at the cable along the bottom of the screen. It pays off on the "Phones out. Again." slide.
{{% /note %}}
