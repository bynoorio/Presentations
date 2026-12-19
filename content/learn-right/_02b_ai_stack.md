+++
outputs = ["Reveal"]
weight = 4
+++

{{% section %}}

{{< slide class="amber" >}}

<div class="stage">
  <p class="t-lead in">Five words you hear everywhere.</p>
  <h1 class="t-huge"><span class="line"><span class="d1">The AI stack.</span></span><span class="line"><span class="d2"><span class="mark" style="--md:0.85s;">Plain words.</span></span></span></h1>
  <p class="t-lead in d5" style="max-width:none;">LLMs · MCP · Skills · Agents · Autonomous</p>
</div>

{{% note %}}
**0:18 · New section door (10 sec).**
- Let the room breathe after the real-world basics.
- "Every day on LinkedIn you hear these five words like they're magic. Let's demystify them in plain words, following ONE real feature from a student event registration app." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stack-rail" aria-hidden="true">
  <span class="rail-pill is-now">01 LLMs</span>
  <span class="rail-pill">02 MCP</span>
  <span class="rail-pill">03 Skills</span>
  <span class="rail-pill">04 Agents</span>
  <span class="rail-pill">05 Autonomous</span>
</div>
<div class="stage stack-stage">
  <div class="split stack-split">
    <div class="stack-copy">
      <h2 class="t-huge"><span class="line"><span>LLMs.</span></span></h2>
      <p class="stack-metaphor in d2">A brain in a chat box.</p>
      <p class="t-lead in d3">ChatGPT, Claude, Gemini. Great at explaining and drafting. Blind to your repo unless you paste it in.</p>
    </div>
    <div class="chat-demo in d4">
      <div class="chat-msg is-user">
        <span class="chat-who">You</span>
        <p class="chat-body">Why is <code>register()</code> crashing when a student submits the form?<span class="chat-paste">+ pasted 40 lines &amp; error</span></p>
      </div>
      <div class="chat-msg is-ai">
        <span class="chat-who">LLM</span>
        <p class="chat-body">Line 4: <code>event</code> can be <code>null</code>. Check before reading <code>event.seatsLeft</code>.</p>
      </div>
      <div class="chat-limit">Stops here. It can only reply with text.</div>
    </div>
  </div>
</div>

{{% note %}}
**01 · LLMs (30 sec).**
- Start simple: everyone here has used ChatGPT or Claude.
- That's an LLM: a smart brain trapped in a chat box. It doesn't see your project, can't open a file, can't run tests. It only knows what you paste in, and it only replies with text.
{{% /note %}}

---

<div class="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">01 LLMs</span>
  <span class="rail-pill is-now">02 MCP</span>
  <span class="rail-pill">03 Skills</span>
  <span class="rail-pill">04 Agents</span>
  <span class="rail-pill">05 Autonomous</span>
</div>
<div class="stage stack-stage">
  <div class="split stack-split">
    <div class="stack-copy">
      <h2 class="t-huge"><span class="line"><span>MCP.</span></span></h2>
      <p class="stack-metaphor in d2"><span class="mark" style="--md:0.65s;">USB-C for AI.</span></p>
      <p class="t-lead in d3">One standard plug so AI connects straight to your real tools. No more pasting screenshots.</p>
    </div>
    <div class="mcp-demo in d4">
      <div class="mcp-hub">
        <div class="mcp-brain">LLM</div>
        <div class="mcp-wire"><span>MCP</span></div>
        <div class="mcp-ports">
          <div class="mcp-port"><b>GitHub</b><span>reads PR #12 &amp; diffs</span></div>
          <div class="mcp-port"><b>Database</b><span>inspects the events table</span></div>
          <div class="mcp-port"><b>Team Docs</b><span>reads project spec</span></div>
        </div>
      </div>
      <div class="mcp-caption">Ask “Why did PR #12 fail?” → it reads the diff itself.</div>
    </div>
  </div>
</div>

{{% note %}}
**02 · MCP (30–40 sec).**
- Model Context Protocol sounds scary. Just think **USB-C for AI**.
- Before MCP, you pasted logs, SQL schemas, and screenshots into chat. With MCP, you plug GitHub, Postgres, or internal docs directly into the model.
- Example: "Why did PR #12 fail?" It fetches the PR diff on its own.
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">01 LLMs</span>
  <span class="rail-pill is-done">02 MCP</span>
  <span class="rail-pill is-now">03 Skills</span>
  <span class="rail-pill">04 Agents</span>
  <span class="rail-pill">05 Autonomous</span>
</div>
<div class="stage stack-stage">
  <div class="split stack-split">
    <div class="stack-copy">
      <h2 class="t-huge"><span class="line"><span>Skills.</span></span></h2>
      <p class="stack-metaphor in d2">Your team’s saved playbook.</p>
      <p class="t-lead in d3">Saved rules the AI follows every time. Start with Project Instructions in chat today, or an <code>AGENTS.md</code> file in your repo.</p>
    </div>
    <div class="skill-card in d4">
      <div class="skill-bar"><span class="mono">AGENTS.md</span><span class="skill-pill">Chat or Repo rules</span></div>
      <ul class="skill-list">
        <li><span class="skill-check">✓</span>Always write automated tests</li>
        <li><span class="skill-check">✓</span>Check permissions on every endpoint</li>
        <li><span class="skill-check">✓</span>Run the test suite before finishing</li>
        <li><span class="skill-check">✓</span>Keep PRs small &amp; readable</li>
      </ul>
    </div>
  </div>
</div>

{{% note %}}
**03 · Skills (30–40 sec).**
- Instead of repeating the same instructions in every prompt, save them once. Today you can put them in ChatGPT or Claude **Project Instructions**, even before using an agent. Later, drop them into `AGENTS.md` or `SKILL.md` inside your repo.
- Now every time AI touches your project, it knows your stack, your rules, and how to test. (We'll come back to writing a 10-line `AGENTS.md` tonight.)
{{% /note %}}

---

<div class="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">01 LLMs</span>
  <span class="rail-pill is-done">02 MCP</span>
  <span class="rail-pill is-done">03 Skills</span>
  <span class="rail-pill is-now">04 Agents</span>
  <span class="rail-pill">05 Autonomous</span>
</div>
<div class="stage stack-stage">
  <div class="split stack-split">
    <div class="stack-copy">
      <h2 class="t-huge"><span class="line"><span>Agents.</span></span></h2>
      <p class="stack-metaphor in d2"><span class="mark" style="--md:0.65s;">The chat box gets hands.</span></p>
      <p class="t-lead in d3">It edits files, runs commands, sees the error, and tries again in a loop until it passes.</p>
    </div>
    <div class="agent-loop in d4">
      <div class="agent-step"><span class="agent-n">01</span><span>Edits <code>register.js</code></span></div>
      <div class="agent-step is-fail"><span class="agent-n">02</span><span>Runs tests → <b>1 test failed</b></span></div>
      <div class="agent-step"><span class="agent-n">03</span><span>Reads the error &amp; fixes the bug</span></div>
      <div class="agent-step is-pass"><span class="agent-n">04</span><span>Re-runs tests → <b>All green</b></span></div>
    </div>
  </div>
</div>

{{% note %}}
**04 · Agents (40 sec).**
- Three words to remember: **model, tools, loop.**
- An LLM replies once and stops. An agent edits the file, runs your tests, sees that a test failed, reads the stack trace, fixes it, and runs the tests again until they're green.
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">01 LLMs</span>
  <span class="rail-pill is-done">02 MCP</span>
  <span class="rail-pill is-done">03 Skills</span>
  <span class="rail-pill is-done">04 Agents</span>
  <span class="rail-pill is-now">05 Autonomous</span>
</div>
<div class="stage stack-stage">
  <div class="split stack-split">
    <div class="stack-copy">
      <h2 class="t-big" style="font-size:116px;"><span class="line"><span>Autonomous.</span></span></h2>
      <p class="stack-metaphor in d2">An agent on the night shift.</p>
      <p class="t-lead in d3">Hand it a clear, scoped ticket and close your laptop. You wake up to a pull request.</p>
    </div>
    <div class="shift-timeline in d4">
      <div class="shift-row">
        <span class="shift-time">11:00 PM</span>
        <div class="shift-card"><b>You assign a ticket</b><span>“Build the event-registration endpoint + tests”</span></div>
      </div>
      <div class="shift-row">
        <span class="shift-time">02:14 AM</span>
        <div class="shift-card is-ai"><b>Agent works overnight</b><span>Branches · edits · runs tests · opens PR #12</span></div>
      </div>
      <div class="shift-row">
        <span class="shift-time">09:00 AM</span>
        <div class="shift-card is-you"><b>You review &amp; decide</b><span>Read the diff. Approve or reject.</span></div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**05 · Autonomous (40 sec).**
- Same agent loop, just running without you babysitting every step.
- 11 PM you assign a scoped task; 2 AM it's opening PRs; 9 AM you still review and decide what ships.
- Next slide: put all five together in one real bug fix.
{{% /note %}}

---

<div class="stage tight" data-step-fragments>
  <div class="bp-head">
    <h2 class="t-mid in">All five, <span class="mark" style="--md:0.55s;">one pull request.</span></h2>
    <p class="t-small in d2">From an event app ticket to PR #12</p>
  </div>
  <div class="bp-flow">
    <div class="bp-card fragment" data-fragment-index="1">
      <span class="bp-step">01 · Thinks</span>
      <b class="bp-name">LLM</b>
      <p class="bp-ex">Understands the <code>register</code> ticket</p>
    </div>
    <div class="bp-card fragment" data-fragment-index="2">
      <span class="bp-step">02 · Connects</span>
      <b class="bp-name">MCP</b>
      <p class="bp-ex">Pulls the GitHub issue &amp; events table</p>
    </div>
    <div class="bp-card fragment" data-fragment-index="3">
      <span class="bp-step">03 · Follows rules</span>
      <b class="bp-name">Skills</b>
      <p class="bp-ex">Reads <code>AGENTS.md</code>: permissions + tests</p>
    </div>
    <div class="bp-card fragment" data-fragment-index="4">
      <span class="bp-step">04 · Runs the loop</span>
      <b class="bp-name">Agent</b>
      <p class="bp-ex">Edits <code>register.js</code> &amp; runs tests till green</p>
    </div>
    <div class="bp-card is-amber fragment" data-fragment-index="5">
      <span class="bp-step">05 · Opens PR #12</span>
      <b class="bp-name">Autonomous</b>
      <p class="bp-ex">Ready in GitHub by morning</p>
    </div>
  </div>
  <div class="bp-base">
    <div class="bp-base-left">
      <span class="bp-base-tag">Real-World Basics</span>
      <span class="bp-base-skills">Git &amp; GitHub · APIs · One language + SQL</span>
    </div>
    <div class="bp-base-you fragment" data-fragment-index="6">YOU review PR #12 &amp; merge</div>
  </div>
</div>

{{% note %}}
**0:23 · The big picture · Six clicks (Space or ↓).**
- Walk the ONE story left-to-right so the five words stop feeling like separate buzzwords:
  1. **LLM** understands the `register` ticket.
  2. **MCP** connects to GitHub and the `events` table so it has real context.
  3. **Skills** (`AGENTS.md`) enforce your team's rules.
  4. **Agent** edits `register.js` and runs tests until green.
  5. **Autonomous** opens PR #12 while you sleep.
  6. **Click 6:** And sitting underneath all five? **Real-World Basics**, because **you** are the one who opens PR #12, reads the diff, and decides whether it ships.
{{% /note %}}

---

{{< slide class="amber" >}}

<div class="stage">
  <div class="split five-split">
    <div class="five-copy">
      <p class="t-lead in">You do not need all five tonight.</p>
      <h2 class="t-big"><span class="line"><span class="d2">Own the base.</span></span><span class="line"><span class="d3">Use AI <span class="mark" style="--md:1.1s;">now.</span></span></span></h2>
      <p class="t-small in d4" style="max-width:28ch;color:rgba(20,29,56,0.78);">LLMs and Skills today. MCP when you are ready. Agents once you can catch their mistakes.</p>
    </div>
    <div class="five-tower" aria-hidden="true">
      <div class="five-block is-later" style="--i:4;--w:52%;">Autonomous</div>
      <div class="five-block is-later" style="--i:3;--w:62%;">Agents</div>
      <div class="five-block is-stretch" style="--i:2;--w:72%;">MCP</div>
      <div class="five-block" style="--i:1;--w:82%;">Skills</div>
      <div class="five-block" style="--i:0;--w:92%;">LLMs</div>
      <span class="five-later">NEXT</span>
      <div class="five-base">
        <span class="five-base-head"><b>The base</b><span class="five-now">NOW</span></span>
        <span class="five-chips"><i>Git &amp; GitHub</i><i>APIs</i><i>1 Language + SQL</i><i>DSA &amp; OOP</i></span>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**Pause here.** All five blocks drop in, then settle visually from solid to dotted to dashed:
- **Now:** `The base` + `LLMs` + `Skills` (solid navy).
- **Middle step:** `MCP` (dotted navy frame, light fill). Optional bridge once you want to plug GitHub, a DB, or docs straight into your AI.
- **Next:** `Agents` + `Autonomous` (dashed). Unlocked by a skill gate, not a calendar date: the day you can read a diff and catch their mistakes.
- "That brings us to the exact daily muscle that unlocks them." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage">
  <div class="split rd-split">
    <div class="rd-copy">
      <p class="t-lead in">When AI writes 10× more code:</p>
      <h2 class="t-big"><span class="line"><span class="d1"><span class="mark" style="--md:0.85s;">Read</span> before</span></span><span class="line"><span class="d2">you write.</span></span></h2>
      <p class="t-lead in d5">Your job isn’t typing code faster. It’s understanding what’s about to ship.</p>
    </div>
    {{< code-rain >}}
  </div>
</div>

{{% note %}}
**Close the part · The daily muscle.**
- This is the exact muscle that unlocks the top three.
- Every layer we just saw, from LLMs to overnight agents, creates more code for *you* to read.
- Weekly habit: open one file you didn't write and explain what it does in five lines, out loud.
- Bridge ↓: "Before we move on, Checkpoint 2. Two quick habits."
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip"></span><span class="pips-label">1 of 2 · CHECKPOINT 2</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-wrong">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 03</span>
      <p class="poll-statement">“Copy AI’s code the moment all your tests turn green.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-wrong fragment" data-fragment-index="1">WRONG</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway">Green tests mean it ran, not that it is safe or that you own it.</p>
    </div>
  </div>
</div>

{{% note %}}
**Checkpoint 2, Round 1 of 2 (1 click).** Wait for hands before slamming WRONG. Reinforces "Read before you write." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pips-label">2 of 2 · CHECKPOINT 2</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-right">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 04</span>
      <p class="poll-statement">“Open a pull request to yourself on a solo project and read every line.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-right fragment" data-fragment-index="1">RIGHT</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway">One habit builds the exact code-review muscle teams hire for.</p>
    </div>
  </div>
</div>

{{% note %}}
**Checkpoint 2, Round 2 of 2 (1 click).**
- Bridge → Act 3: "Why do these habits matter so much? Because AI is a multiplier."
{{% /note %}}

{{% /section %}}
