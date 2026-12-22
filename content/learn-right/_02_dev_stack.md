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
- Here are four visual slides on what uni skips, in plain words: **Git** (no more `final final` folders), **GitHub & PRs** (how teams review code), **APIs** (the waiter between app and server), and **One language + SQL** (depth over breadth).
- Ask: "Who still has a folder called `project final 2` on their laptop right now?" Wait for the laughs, then ↓.
{{% /note %}}

---

<div class="stage git-scene" data-step-fragments>
  <div class="split" style="grid-template-columns:0.84fr 1.16fr;gap:60px;">
    <div class="git-copy">
      <span class="bc-num in">01 · VERSION CONTROL</span>
      <h2 class="t-huge" style="font-size:172px;"><span class="line"><span>Git.</span></span></h2>
      <p class="stack-metaphor in d2"><span class="mark" style="--md:0.65s;">A time machine for code.</span></p>
      <p class="t-lead in d3">One folder. Every save point tracked. Break something? Jump back in one second.</p>
    </div>
    <div class="git-visual">
      <div class="chaos-box in d3">
        <div class="chaos-bar">
          <div class="chaos-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="chaos-path">Desktop / grad-project</span>
          <span class="chaos-badge">Without Git</span>
        </div>
        <div class="chaos-grid">
          <div class="chaos-file">
            <svg viewBox="0 0 64 52" aria-hidden="true"><path d="M4 10a4 4 0 0 1 4-4h16l5 6h27a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V10Z" fill="#e5b869"/><path d="M4 18h56v26a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V18Z" fill="#f2cb7d"/></svg>
            <span>final</span>
          </div>
          <div class="chaos-file">
            <svg viewBox="0 0 64 52" aria-hidden="true"><path d="M4 10a4 4 0 0 1 4-4h16l5 6h27a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V10Z" fill="#e5b869"/><path d="M4 18h56v26a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V18Z" fill="#f2cb7d"/></svg>
            <span>final 2</span>
          </div>
          <div class="chaos-file">
            <svg viewBox="0 0 64 52" aria-hidden="true"><path d="M4 10a4 4 0 0 1 4-4h16l5 6h27a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V10Z" fill="#e5b869"/><path d="M4 18h56v26a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V18Z" fill="#f2cb7d"/></svg>
            <span>final 9</span>
          </div>
          <div class="chaos-file">
            <svg viewBox="0 0 64 52" aria-hidden="true"><path d="M4 10a4 4 0 0 1 4-4h16l5 6h27a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V10Z" fill="#e5b869"/><path d="M4 18h56v26a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V18Z" fill="#f2cb7d"/></svg>
            <span>final final</span>
          </div>
          <div class="chaos-file">
            <svg viewBox="0 0 64 52" aria-hidden="true"><path d="M4 10a4 4 0 0 1 4-4h16l5 6h27a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V10Z" fill="#e5b869"/><path d="M4 18h56v26a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V18Z" fill="#f2cb7d"/></svg>
            <span>final for real</span>
          </div>
          <div class="chaos-file is-panic">
            <svg viewBox="0 0 64 52" aria-hidden="true"><path d="M4 10a4 4 0 0 1 4-4h16l5 6h27a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V10Z" fill="#b42f26"/><path d="M4 18h56v26a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V18Z" fill="#e05347"/></svg>
            <span>finaaall</span>
          </div>
        </div>
        <span class="chaos-stamp" aria-hidden="true">Stop doing this</span>
      </div>
      <div class="git-clean fragment" data-fragment-index="1">
        <div class="git-clean-bar">
          <div class="chaos-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="git-clean-path">Desktop / grad-project</span>
          <span class="git-clean-badge">With Git</span>
        </div>
        <div class="git-clean-body">
          <div class="git-one-folder">
            <svg viewBox="0 0 64 52" aria-hidden="true"><path d="M4 10a4 4 0 0 1 4-4h16l5 6h27a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V10Z" fill="#34d399"/><path d="M4 18h56v26a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V18Z" fill="#6ee7b7"/></svg>
            <span class="git-folder-name">grad-project</span>
            <span class="git-folder-pill">1 folder only</span>
          </div>
          <div class="git-history">
            <span class="git-history-head">Saved history · jump back anytime</span>
            <div class="git-commits">
              <div class="git-commit is-now"><span class="git-dot is-now" aria-hidden="true"></span><span class="git-ver">v3</span><span class="git-msg">Fix login bug</span><span class="git-tag is-now">Now</span></div>
              <div class="git-commit is-rewind"><span class="git-dot is-rewind" aria-hidden="true"></span><span class="git-ver">v2</span><span class="git-msg">Add login</span><span class="git-tag is-rewind">↺ Restore</span></div>
              <div class="git-commit"><span class="git-dot" aria-hidden="true"></span><span class="git-ver">v1</span><span class="git-msg">Start project</span><span class="git-tag">Mon</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**Git · one click (Space or ↓).**
- Open on the messy desktop folder: let the room laugh at `final`, `final 2`, `final 9`, `final final`, `final for real`, `finaaall`.
- Click once to stamp it out and reveal the exact same window **with Git**: still **one folder** (`grad-project`), with every save point (`v1`, `v2`, `v3`) tracked inside.
- Broke something in `v3`? Restore `v2` in one second. Next ↓: how teams use GitHub and Pull Requests for branches and code review.
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage gh-scene" data-step-fragments>
  <div class="split" style="grid-template-columns:0.84fr 1.16fr;gap:60px;">
    <div class="gh-copy">
      <span class="bc-num in">01 · TEAMWORK &amp; SAFETY</span>
      <h2 class="t-big" style="font-size:132px;"><span class="line"><span>GitHub</span></span><span class="line"><span class="d1">&amp; <span class="mark" style="--md:0.65s;">PRs.</span></span></span></h2>
      <p class="stack-metaphor in d2">Git is on your laptop. GitHub is the team’s shared home.</p>
      <p class="t-lead in d3">Nobody edits the live app directly. You open a Pull Request so a human checks the changes first.</p>
    </div>
    <div class="pr-timeline">
      <div class="pr-item is-first in d3">
        <span class="pr-rail-dot" aria-hidden="true"></span>
        <div class="pr-branch-card">
          <div class="pr-row">
            <div class="pr-head">
              <span class="pr-step">Branch</span>
              <span class="pr-branch">fix-login</span>
            </div>
            <div class="pr-stats" aria-label="42 lines added, 8 lines removed">
              <span class="pr-add">+42</span>
              <span class="pr-del">-8</span>
              <span class="pr-diff-blocks" aria-hidden="true"><i class="is-add"></i><i class="is-add"></i><i class="is-add"></i><i class="is-add"></i><i class="is-del"></i></span>
            </div>
          </div>
          <div class="pr-sub">You (or AI) work in a safe copy.</div>
        </div>
      </div>
      <div class="pr-item is-hero in d4">
        <span class="pr-rail-dot is-pr" aria-hidden="true"></span>
        <div class="pr-hero-card">
          <div class="pr-row">
            <div class="pr-head">
              <span class="pr-open-badge">Open</span>
              <span class="pr-hero-title">Pull Request #12</span>
            </div>
            <span class="pr-route">fix-login → main</span>
          </div>
          <div class="pr-diff">
            <div class="pr-line is-del"><span>-</span>skipAuthCheck()</div>
            <div class="pr-line is-add"><span>+</span>verifyUser(token)</div>
          </div>
          <div class="pr-review-bar">
            <span class="pr-review-note">Human reads every line</span>
            <div class="pr-actions" aria-hidden="true">
              <span class="pr-chip is-ok">Approve</span>
              <span class="pr-chip is-warn">Request changes</span>
            </div>
          </div>
        </div>
      </div>
      <div class="pr-item is-merged-item fragment" data-fragment-index="1">
        <span class="pr-rail-dot is-merged" aria-hidden="true"></span>
        <div class="pr-merged-card">
          <div class="pr-row">
            <span class="pr-merged-title">Merged into main · Live app</span>
            <span class="pr-live-pill">Protected</span>
          </div>
          <div class="pr-merged-sub">Only reviewed code reaches real users.</div>
        </div>
      </div>
      <p class="pr-punch fragment" data-fragment-index="1">AI writes 200 lines in a minute. <b>The PR is where you say yes or no.</b></p>
    </div>
  </div>
</div>

{{% note %}}
**GitHub & Pull Requests · one click (Space or ↓).**
- Keep the split super clear: **Git** lives on your laptop. **GitHub** is the shared home online where your team works together.
- Step 1: work on a safe copy (`fix-login`). Step 2: open **Pull Request #12** so a human sees the exact red/green lines (`- skipAuthCheck()`, `+ verifyUser(token)`).
- Click once to merge into `main`. Tie it forward: we will see PR #12 again in the AI stack, and later in Checkpoint 2 ("open a PR to yourself"). ↓
{{% /note %}}

---

<div class="stage tight api-scene">
  <div>
    <span class="bc-num in">02 · APIS</span>
    <h2 class="t-big" style="font-size:122px;margin-top:8px;"><span class="line"><span>APIs.</span></span></h2>
    <p class="stack-metaphor in d2"><span class="mark" style="--md:0.65s;">The waiter between your app and the server.</span></p>
    <p class="t-small in d3" style="margin-top:12px;">Websites, mobile apps, and AI tools all order from the server the exact same way.</p>
  </div>
  <div class="api-waiter in d4">
    <div class="api-box">
      <span class="api-box-role">Client · App or AI</span>
      <span class="api-box-title">Tap “Login”</span>
      <span class="api-box-pill">POST /login</span>
    </div>
    <div class="api-pipe-light" aria-hidden="true">
      <span class="api-verb-light">Request →</span>
      <span class="api-line-light"></span>
      <span class="api-verb-light is-back">← JSON + Code</span>
    </div>
    <div class="api-box is-waiter">
      <span class="api-box-role">API · The Waiter</span>
      <span class="api-box-title">Checks rules</span>
      <span class="api-box-pill">Validates user</span>
    </div>
    <div class="api-pipe-light" aria-hidden="true">
      <span class="api-verb-light">Query →</span>
      <span class="api-line-light"></span>
      <span class="api-verb-light is-back">← Row</span>
    </div>
    <div class="api-box is-db">
      <span class="api-box-role">Database · Kitchen</span>
      <span class="api-box-title">users table</span>
      <span class="api-box-pill">id · email · hash</span>
    </div>
  </div>
  <div class="codes api-codes is-light">
    <div class="code-cell pop d5"><div class="code-num">200</div><div class="code-label">OK</div></div>
    <div class="code-cell pop d5"><div class="code-num">401</div><div class="code-label">Who are you?</div></div>
    <div class="code-cell pop d6"><div class="code-num">404</div><div class="code-label">Not here</div></div>
    <div class="code-cell pop d6"><div class="code-num">500</div><div class="code-label">We broke it</div></div>
  </div>
</div>

{{% note %}}
**APIs · one minute (keep it beginner-friendly).**
- Restaurant analogy: your phone is the customer, the database is the kitchen, and the **API is the waiter**. You never walk into the kitchen yourself.
- Walk Login: tap Login → sends `POST /login` → API checks rules and queries `users` → answers `200` (OK), `401` (wrong password), `404` (not found), or `500` (server crashed).
- Why it matters even more now: every AI model, plugin, and MCP tool talks to apps the exact same way. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage lang-cycle" data-lang-cycle>
  <div class="split" style="grid-template-columns:1.04fr 0.96fr;gap:60px;">
    <div>
      <span class="bc-num in">03 · DEPTH OVER BREADTH</span>
      <h2 class="t-huge lang-title" style="margin-top:14px;"><span data-lang-name class="lang-name">Python</span></h2>
      <p class="t-big in d1" style="margin-top:8px;font-size:108px;">is enough.</p>
      <p class="t-big in d4" style="margin-top:20px;font-size:108px;"><span class="mark" style="--md:1.1s;">+ SQL</span></p>
      <p class="lang-punch" data-lang-punch style="margin-top:24px;">The language is not the point. Going deep is.</p>
    </div>
    <div class="depth-stack in d4">
      <div class="depth-card is-uni">
        <div class="depth-tag">Uni: wide &amp; shallow</div>
        <div class="depth-bars" aria-label="Four languages at shallow exam level">
          <span class="depth-exam-line"><em>Exam level</em></span>
          <div class="depth-bar"><i></i><span>C++</span></div>
          <div class="depth-bar"><i></i><span>Java</span></div>
          <div class="depth-bar"><i></i><span>Python</span></div>
          <div class="depth-bar"><i></i><span>JS</span></div>
        </div>
        <div class="depth-caption">4 languages for 4 exams. Zero real apps.</div>
      </div>
      <div class="depth-card is-deep">
        <div class="depth-deep-band">
          <div class="depth-tag is-amber">Real work: one deep + SQL</div>
          <div class="depth-deep-row">
            <div class="depth-deep-title">1 Language, deep</div>
            <div class="depth-chips"><span>debug</span><span>structure</span><span>ship</span></div>
          </div>
          <div class="depth-meter" aria-hidden="true"></div>
        </div>
        <div class="depth-sql-row">
          <span class="depth-sql-pill">SQL</span>
          <span class="depth-sql-rel">users ↔ orders</span>
          <span class="depth-sql-note">Real queries, not just ER diagrams</span>
        </div>
      </div>
    </div>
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
- Acknowledge the gap with uni: you already took C++, Java, maybe Python, and Databases. What uni skips is going **deep** on one language instead of switching every semester for exams.
- Each click strikes the language and swaps to the next: Python → JavaScript → Java → C++ → **One language** + “The language is not the point. Going deep is.”
- Point at the right side: learn to debug, structure, and ship in one stack, and wire real SQL queries into real apps instead of only drawing ER diagrams. ↓
{{% /note %}}

---

<div class="stage">
  <span class="bc-num in">REAL-WORLD BASICS</span>
  <h2 class="t-big"><span class="line"><span>Build on <span class="mark" style="--md:0.75s;">these three.</span></span></span></h2>
  <div class="basics-grid">
    <div class="basics-card in d2">
      <span class="basics-num">01</span>
      <span class="basics-title">Git &amp; GitHub</span>
      <span class="basics-desc">One folder with history, branches, and PRs. No more <code>final final</code>.</span>
    </div>
    <div class="basics-card in d3">
      <span class="basics-num">02</span>
      <span class="basics-title">APIs</span>
      <span class="basics-desc">The waiter between app and server. Requests, JSON, and status codes.</span>
    </div>
    <div class="basics-card in d4">
      <span class="basics-num">03</span>
      <span class="basics-title">One language + SQL</span>
      <span class="basics-desc">Go deep on one stack and write real queries instead of exam syntax.</span>
    </div>
  </div>
  <div class="basics-foot in d5">Everything in the AI stack sits right on top of <span>these three.</span></div>
</div>

{{% note %}}
**0:18 · Recap the 3 basics (15 sec).** Pause so they can take a photo or lock the list in: Git & GitHub, APIs, one language + SQL. Bridge →: "Now let's put the five AI words on top of these three, in plain words, following ONE real feature."
{{% /note %}}

{{% /section %}}
