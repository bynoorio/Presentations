+++
outputs = ["Reveal"]
weight = 3
+++

{{% section %}}

{{< slide class="amber" >}}

<div class="stage">
  <h1 class="t-huge" style="font-size:164px;"><span class="line"><span>Uni starts it.</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.8s;">Here’s what it skips.</span></span></span></h1>
  <p class="t-lead in d4" style="max-width:34ch;">Three real-world basics every job and every real project needs.</p>
</div>

{{% note %}}
**0:13 · Bridge from Part 1 (0:13 – 0:18).**
- Uni starts the 5-skill foundation (language, DSA, OOP, databases, soft skills).
- These three are the real-world basics uni skips, and AI made them 10× more important: Git & GitHub, APIs, and going deep on one language + SQL.
- Ask: "Who can open a branch and a PR without googling the commands?" Hands. That's the gap, not syntax.
{{% /note %}}

---

<div class="stage">
  <div class="split" style="grid-template-columns:0.95fr 1.05fr;gap:72px;">
    <div>
      <h2 class="t-big"><span class="line"><span>Git &amp;</span></span><span class="line"><span class="d1">GitHub.</span></span></h2>
      <p class="t-lead in d3" style="margin-top:32px;">Before: how teams didn’t overwrite each other.<br>Now: how bad AI code gets caught before it breaks real users.</p>
    </div>
    <div class="git-stack">
      <div class="term in d3">
        <div class="term-tag">Git · your machine</div>
        <span class="prompt">$</span> git switch -c fix-login<br><span class="prompt">$</span> git commit -m "Fix login"<br><span class="prompt">$</span> git push
      </div>
      <div class="gh-card in d5">
        <div class="gh-top"><span class="gh-badge">Open PR</span><span class="gh-title">GitHub · Pull Request</span></div>
        <div class="gh-sub">Where a human reads the diff before AI code hits <code>main</code>.</div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**Git & GitHub · one minute.**
- Make the split clear: **Git** tracks your changes and branches locally; **GitHub** is where the team reviews them in a Pull Request.
- AI can write 200 lines in a minute. The pull request is where a human says yes or no.
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage tight">
  <div>
    <h2 class="t-big" style="font-size:122px;"><span class="line"><span>How apps</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.75s;">call each other.</span></span></span></h2>
    <p class="t-lead in d3" style="margin-top:20px;max-width:none;">Websites, mobile apps, and AI tools all speak the same language: APIs.</p>
  </div>
  <div class="api-flow in d4">
    <div class="api-node">
      <span class="api-role">Client · App or AI</span>
      <span class="api-code">POST /login</span>
    </div>
    <div class="api-pipe" aria-hidden="true">
      <span class="api-verb">Request →</span>
      <span class="api-line"></span>
      <span class="api-verb is-back">← JSON + Status</span>
    </div>
    <div class="api-node is-server">
      <span class="api-role">Server · API</span>
      <span class="api-code">Checks DB</span>
    </div>
  </div>
  <div class="codes api-codes">
    <div class="code-cell pop d5"><div class="code-num">200</div><div class="code-label">OK</div></div>
    <div class="code-cell pop d5"><div class="code-num">401</div><div class="code-label">Who are you?</div></div>
    <div class="code-cell pop d6"><div class="code-num">404</div><div class="code-label">Not here</div></div>
    <div class="code-cell pop d6"><div class="code-num">500</div><div class="code-label">We broke it</div></div>
  </div>
</div>

{{% note %}}
**APIs · one minute (keep it beginner-friendly).**
- Walk one example everyone knows: tap Login → your phone sends `POST /login` to a server → the server checks the database and answers `200` (let them in) or `401` (wrong password).
- `404` means the thing isn't there; `500` means the server crashed.
- Why it matters even more now: every AI model, plugin, and MCP tool talks to apps the exact same way, by calling APIs. If you can't read a request and a status code, you can't debug an AI tool either.
{{% /note %}}

---

<div class="stage lang-cycle" data-lang-cycle>
  <div class="split" style="grid-template-columns:1.2fr 0.8fr;gap:64px;">
    <div>
      <h2 class="t-huge lang-title"><span data-lang-name class="lang-name">Python</span></h2>
      <p class="t-big in d1" style="margin-top:8px;">is enough.</p>
      <p class="t-big in d4" style="margin-top:28px;"><span class="mark" style="--md:1.1s;">+ SQL</span></p>
      <p class="lang-punch" data-lang-punch style="margin-top:28px;">The language is not the point.</p>
    </div>
    <div class="term in d5" style="font-size:36px;"><span class="prompt">SELECT</span> u.name, o.total<br><span class="prompt">FROM</span> users u<br><span class="prompt">JOIN</span> orders o<br>&nbsp;&nbsp;<span class="prompt">ON</span> o.user_id = u.id<br><span class="prompt">WHERE</span> o.total &gt; 100;</div>
  </div>
  <div class="step-triggers" aria-hidden="true">
    <span class="fragment" data-lang-step="1">&nbsp;</span>
    <span class="fragment" data-lang-step="2">&nbsp;</span>
    <span class="fragment" data-lang-step="3">&nbsp;</span>
    <span class="fragment" data-lang-step="4">&nbsp;</span>
  </div>
</div>

{{% note %}}
**One language + SQL · four clicks (Space or ↓).**
- Opens on Python. Each click: strike, then the next language.
- Python → JavaScript → Java → C++ → **One language** + “The language is not the point.”
- Land it: "Pick one. Go deep. Plus SQL, because almost every real app stores data in a database." ↓ for the quick recap.
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage">
  <span class="bc-num in">REAL-WORLD BASICS</span>
  <h2 class="t-big"><span class="line"><span>Build on <span class="mark" style="--md:0.75s;">these three.</span></span></span></h2>
  <div class="basics-grid">
    <div class="basics-card in d2">
      <span class="basics-num">01</span>
      <span class="basics-title">Git &amp; GitHub</span>
      <span class="basics-desc">Branch, open a PR, and catch bad AI diffs before <code>main</code>.</span>
    </div>
    <div class="basics-card in d3">
      <span class="basics-num">02</span>
      <span class="basics-title">APIs</span>
      <span class="basics-desc">Requests, JSON, and status codes. How apps and AI tools talk.</span>
    </div>
    <div class="basics-card in d4">
      <span class="basics-num">03</span>
      <span class="basics-title">One language + SQL</span>
      <span class="basics-desc">Go deep on one stack and learn how real data is stored.</span>
    </div>
  </div>
  <div class="basics-foot in d5">Everything in the AI stack sits right on top of these three.</div>
</div>

{{% note %}}
**0:18 · Recap the 3 basics (15 sec).** Pause so they can take a photo or lock the list in: Git & GitHub, APIs, one language + SQL. Bridge →: "Now let's put the five AI buzzwords on top of these three, in plain words, following ONE real feature."
{{% /note %}}

{{% /section %}}
