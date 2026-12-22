+++
outputs = ["Reveal"]
weight = 8
+++

{{% section %}}

{{< slide class="amber" >}}

<div class="stage">
  <div class="split bag-split">
    <div class="bag-copy">
      <h1 class="t-huge"><span class="line"><span>Take this</span></span><span class="line"><span class="d1">home.</span></span></h1>
      <p class="t-lead in d4">Five rules.<br>One small step tonight for each.</p>
      <p class="bag-zero in d6">Counting from 0. Obviously.</p>
    </div>
    {{< bag robot="true" start="0" >}}
  </div>
</div>

{{% note %}}
**0:56 · Part door.** "If you forget everything else, keep these five." Each rule is a line they already heard today, in the order they heard it. Each rule has a small scene that plays itself, then drops into the bag at the top. About 30–40 seconds each, then the recap they can scan.
- The robot pops out of the bag at the end. The rules count from 0, so if someone laughs: "We are engineers."
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip"></span><span class="pip"></span><span class="pip"></span><span class="pip"></span><span class="pips-label"><b>rules[0]</b></span></div>
<div class="stage tk f1" data-play="1500 2700 3700 4600">
  {{< mini-bag n="1" >}}
  <div class="split tk-split">
    <div>
      <span class="tk-callback in">Remember · the bar &amp; the poll</span>
      <h2 class="t-big"><span class="line"><span>Foundation</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.8s;">first.</span></span></span></h2>
      <p class="t-lead in d3" style="max-width:none;">The bar moved. The foundation stayed.</p>
    </div>
    <div class="f1-scene" aria-hidden="true">
      <span class="f1-pole">1 TUTORIAL</span>
      <span class="f1-base"><i>One language</i><i>SQL</i></span>
      <span class="f1-block is-1">Frameworks</span>
      <span class="f1-block is-2">AI</span>
      <span class="f1-block is-3">Agents</span>
      <span class="f1-ground"></span>
    </div>
  </div>
  <div class="tk-tonight in d5"><b>Tonight</b><span>Pick one language and SQL. Go deep, not wide.</span></div>
</div>

{{% note %}}
**Rule 0 · Foundation first.**
- The tower stands on one tutorial, so it falls. Put a foundation under it and the same blocks stay up.
- Callback to the 2023 → 2026 bar: the new expectations sit on top of the foundation, they don't replace it.
- AI multiplies what you bring. Strong foundation, 10× leverage. No foundation, 10× the mess.
{{% /note %}}

---

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip"></span><span class="pip"></span><span class="pip"></span><span class="pips-label"><b>rules[1]</b></span></div>
<div class="stage tk f2" data-play="1500 2600 3500 4500">
  {{< mini-bag n="2" >}}
  <div class="split tk-split">
    <div>
      <span class="tk-callback in">Remember · the AI stack</span>
      <h2 class="t-big"><span class="line"><span>Get AI out of</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.8s;">the browser.</span></span></span></h2>
      <div class="tk-chips in d3">
        <span class="tk-chip is-off">Chat tab</span>
        <span class="tk-arrow" aria-hidden="true">→</span>
        <span class="tk-chip">IDE</span>
        <span class="tk-chip">CLI</span>
        <span class="tk-chip">Skills</span>
      </div>
    </div>
    {{< robot-out >}}
  </div>
  <div class="tk-tonight in d5"><b>Tonight</b><span>Install an AI CLI or editor. Write a ten-line <code>AGENTS.md</code>.</span></div>
</div>

{{% note %}}
**Rule 1 · Get AI out of the browser.**
- The robot breaks out of the browser and lands on your terminal, where it can see the whole project.
- Callback to the AI stack: a chat tab only sees what you paste. Move into your editor or CLI with a ten-line `AGENTS.md` (Skills) so it knows your rules.
- Then unlock MCP, Agents, and overnight runs the day you can review every diff and catch their mistakes.
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip"></span><span class="pip"></span><span class="pips-label"><b>rules[2]</b></span></div>
<div class="stage tk f3" data-play="1700 2500 3500 4500 5700 6600">
  {{< mini-bag n="3" >}}
  <div class="split tk-split">
    <div>
      <span class="tk-callback in">Remember · before code</span>
      <h2 class="t-big"><span class="line"><span>Think before</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.8s;">you prompt.</span></span></span></h2>
      <p class="t-lead in d3" style="max-width:none;">The best bugs are the ones you never write.</p>
    </div>
    <div class="f3-scene" aria-hidden="true">
      <div class="f3-prompt"><span>Build me a login page</span><b><i class="is-send">Send</i><i class="is-wait">WAIT</i><i class="is-go">Now send</i></b></div>
      <div class="f3-bug" data-on="2"><svg viewBox="-32 -32 64 64"><g class="f3-body"><path d="M-12-6L-26-16M-14 2H-29M-12 10L-24 21M12-6L26-16M14 2H29M12 10L24 21"/><ellipse rx="14" ry="18" cy="4"/><circle cy="-15" r="8"/></g></svg><span>Password is empty?</span></div>
      <div class="f3-bug" data-on="3"><svg viewBox="-32 -32 64 64"><g class="f3-body"><path d="M-12-6L-26-16M-14 2H-29M-12 10L-24 21M12-6L26-16M14 2H29M12 10L24 21"/><ellipse rx="14" ry="18" cy="4"/><circle cy="-15" r="8"/></g></svg><span>Someone tries 1,000 times?</span></div>
      <div class="f3-bug" data-on="4"><svg viewBox="-32 -32 64 64"><g class="f3-body"><path d="M-12-6L-26-16M-14 2H-29M-12 10L-24 21M12-6L26-16M14 2H29M12 10L24 21"/><ellipse rx="14" ry="18" cy="4"/><circle cy="-15" r="8"/></g></svg><span>Who can see the data?</span></div>
    </div>
  </div>
  <div class="tk-tonight in d5"><b>Tonight</b><span>Before your next feature, ask AI: “What can go wrong?”</span></div>
</div>

{{% note %}}
**Rule 2 · Think before you prompt.**
- Three bugs get squashed before a single line exists. Only then: send.
- Callback to before code: one question before line 1 catches security holes and edge cases before any code exists.
- Plan first, draft small, prove it after. Typing is only the middle.
{{% /note %}}

---

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip"></span><span class="pips-label"><b>rules[3]</b></span></div>
<div class="stage tk f4" data-play="1500 2400 3700 4700 5700 6500">
  {{< mini-bag n="4" >}}
  <div class="split tk-split">
    <div>
      <span class="tk-callback in">Remember · who gets paged? You.</span>
      <h2 class="t-big"><span class="line"><span>AI wrote it.</span></span><span class="line"><span class="d1">You <span class="mark" style="--md:0.8s;">own it.</span></span></span></h2>
      <p class="t-lead in d3" style="max-width:none;">Read every line before it ships.</p>
    </div>
    <div class="f4-scene" aria-hidden="true">
      <div class="f4-head"><span>login.js</span><span>WRITTEN BY AI</span></div>
      <div class="f4-code">
        <i class="f4-eye"></i>
        <span>function login(user, pass) {</span>
        <span>  const u = db.find(user)</span>
        <span class="f4-bad">  console.log(pass)</span>
        <span>  if (!u) return error()</span>
        <span>  return check(u, pass)</span>
        <span>}</span>
        <em class="f4-flag" data-on="2">Leaks passwords!</em>
      </div>
      <div class="f4-sign"><span>OWNER</span><b>You.</b></div>
    </div>
  </div>
  <div class="tk-tonight in d5"><b>Tonight</b><span>Open one pull request to yourself. Read every line.</span></div>
</div>

{{% note %}}
**Rule 3 · AI wrote it. You own it.**
- Read along with the bar. Line 3 prints the password. You caught it, you fixed it, you sign it.
- Callback to "Who gets paged when it breaks? You."
- University trains you to push straight to `main`. A pull request to yourself builds the review muscle you need on Day 1.
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pips-label"><b>rules[4]</b></span></div>
<div class="stage tk f5" data-play="1500 3800">
  {{< mini-bag n="5" >}}
  <div class="split tk-split">
    <div>
      <span class="tk-callback in">Remember · beyond code</span>
      <h2 class="t-big"><span class="line"><span>Use it</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.8s;">everywhere.</span></span></span></h2>
      <p class="t-lead in d3" style="max-width:none;">Learn, brainstorm, argue, and hack yourself first.</p>
    </div>
    {{< robot-orbit >}}
  </div>
  <div class="tk-tonight in d5"><b>Tonight</b><span>Ask AI to roast your design, and attack your own project.</span></div>
</div>

{{% note %}}
**Rule 4 · Use it everywhere.**
- Callback to Beyond code: tutor, brainstorm partner, devil's advocate, tech support, security.
- Attackers already have the same AI. Get there first. Only attack what you own.
- ↓ for the recap.
{{% /note %}}

---

{{< slide class="amber" >}}

<div class="stage">
  <h2 class="t-big"><span class="line"><span>Take this home.</span></span></h2>
  <div class="tk-recap">
    <div class="rc in">
      <div class="rc-slot" aria-hidden="true"></div>
      <div class="rc-window"><div class="rc-paper">
        <div class="rc-head"><span>RULE</span><span>TONIGHT</span></div>
        <ol class="rc-list">
          <li><span aria-hidden="true">0</span><b>Foundation first.</b> <em>one language + SQL</em></li>
          <li><span aria-hidden="true">1</span><b>Get AI out of the browser.</b> <em>install an AI CLI</em></li>
          <li><span aria-hidden="true">2</span><b>Think before you prompt.</b> <em>ask what can go wrong</em></li>
          <li><span aria-hidden="true">3</span><b>AI wrote it. You own it.</b> <em>one PR to yourself</em></li>
          <li><span aria-hidden="true">4</span><b>Use it everywhere.</b> <em>attack your own project</em></li>
        </ol>
        <div class="rc-total"><span>TOTAL</span><span>5 rules · 0 excuses</span></div>
      </div></div>
    </div>
    <div class="tk-scan in d5">
      <div class="tk-finder">
        <div class="tk-card">{{< qr url="https://present.bynoor.io/learn-right/" class="tk-qr" badge="bynoor.io" >}}</div>
        <span class="tk-corner tl" aria-hidden="true"></span>
        <span class="tk-corner tr" aria-hidden="true"></span>
        <span class="tk-corner bl" aria-hidden="true"></span>
        <span class="tk-corner br" aria-hidden="true"></span>
      </div>
      <p class="tk-scan-cta">Scan for the slides</p>
      <p class="tk-scan-url">present.bynoor.io/learn-right</p>
    </div>
  </div>
</div>

{{% note %}}
**0:59 · Close. The receipt prints by itself. Read the five slowly, 0 to 4, then the total: "Five rules. Zero excuses." Point at the QR and pause so they can scan it.**
- Amman line: the tools are better than ever. The fundamentals and the judgment are the same ones that get you hired and let you build things that actually matter. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage br-stage br is-done">
  <p class="bc-kicker in">ONE LAST THOUGHT</p>
  <h2 class="t-big"><span class="line"><span class="d1">What’s your <span class="mark" style="--md:0.9s;">bridge?</span></span></span></h2>
  <p class="t-lead in d3" style="max-width:none;">Find your dust. Build the tool. Then build something new.</p>
  {{< bridge >}}
</div>

{{% note %}}
**0:59 · One last thought. Say it slowly.**
- "Remember the bridge? Here's your homework. Find the dusty thing you do every week. In your studies, your job, your side project. Build the tool that cleans it. Then use the time to build something new."
- Pause. Let them think. Then →.
{{% /note %}}

{{% /section %}}
