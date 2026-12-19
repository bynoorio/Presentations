+++
outputs = ["Reveal"]
weight = 5
+++

{{% section %}}

{{< slide class="amber" >}}

<div class="stage">
  <h1 class="t-huge"><span class="line"><span>AI is a</span></span><span class="line"><span class="d2"><span class="mark" style="--md:0.85s;">multiplier.</span></span></span></h1>
  <p class="t-lead in d5" style="max-width:none;">Whatever habits you bring, it hits 10×.</p>
</div>

{{% note %}}
**0:25 · Keep this concrete.** One idea: AI does not replace your habits, it multiplies them. Then the three stages that keep you on the 10× leverage side.
{{% /note %}}

---

{{< slide class="bleed" >}}

<div class="halves" data-step-fragments>
  <div class="half paper">
    <p class="t-small in">Strong foundation</p>
    <div class="mult-word">
      <span class="mult-x num in d1">10×</span>
      <h2 class="t-big"><span class="line"><span class="d2">leverage.</span></span></h2>
    </div>
  </div>
  <div class="half dark">
    <div class="mult-right fragment">
      <p class="t-small">Paste and pray</p>
      <div class="mult-word">
        <span class="mult-x num">10×</span>
        <h2 class="t-big">the mess.</h2>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**0:18 · 20 seconds (one click for the right side).** Same tool, two outcomes. Strong foundation → 10× leverage. Paste and pray → 10× the mess. ↓ for the old rule, updated.
{{% /note %}}

---

<div class="stage gb" data-step-fragments>
  <span class="bc-num in">AN OLD RULE</span>
  <h2 class="t-mid gb-line"><span class="line"><span class="d1">Garbage in, <span class="gb-old">garbage out.</span></span></span></h2>
  <h2 class="t-mid gb-new fragment">Garbage in, <span class="mark-f">10× garbage out.</span></h2>
  {{< garbage >}}
</div>

{{% note %}}
**0:18 · Laugh line (1 click).**
- "Every CS student knows this one. Garbage in, garbage out." Let the ball go in and come out.
- Click: "That's old. With AI, it's garbage in, ten times garbage out." Let them laugh at the heap.
- "AI doesn't clean up a lazy prompt. It scales it." ↓ Let's see what 10× garbage actually looks like in real life.
{{% /note %}}

---

{{< slide class="tint" >}}

<div class="stage" data-step-fragments>
  <span class="bc-num in">WHAT 10× GARBAGE LOOKS LIKE</span>
  <h2 class="t-mid in d1">Built in 2 minutes. <span class="mark" style="--md:0.65s;">Broken on Day 1.</span></h2>
  <div class="split day1-split">
    <div class="day1-prompt in d2">
      <span class="day1-tag">ONE LAZY PROMPT</span>
      <p class="day1-quote">“Build a registration site for our university event (100 seats).”</p>
      <div class="day1-reply"><b>AI · 2 MINUTES LATER</b>“Done! Runs on your laptop. Looks great.”</div>
    </div>
    <div class="day1-fails">
      <div class="day1-fail fragment" data-fragment-index="1">
        <span class="day1-fail-tag">01 · LEAKED STUDENT DATA</span>
        <p>Anyone opens the list and grabs every student’s phone number and email.</p>
      </div>
      <div class="day1-fail fragment" data-fragment-index="2">
        <span class="day1-fail-tag">02 · OVERBOOKED</span>
        <p>Two students click Register at the same second. 140 show up for 100 seats.</p>
      </div>
      <div class="day1-fail fragment" data-fragment-index="3">
        <span class="day1-fail-tag">03 · CRASHES AT LAUNCH</span>
        <p>Worked on your laptop for 1 user. Freezes the minute the link drops in WhatsApp.</p>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**0:27 · Plain-English Day 1 failure (3 clicks).**
- Zero intimidating code, 100% relatable to every student in this room.
- Walk the prompt on the left: "Everyone here has seen AI build a demo in two minutes."
- Click 1: leaked student data (anyone opens the attendee list).
- Click 2: overbooked (two clicks at the exact same second, 140 show up for 100 seats).
- Click 3: crashes the minute the link hits the WhatsApp group.
- Bridge ↓: "How do you stop this before it happens? Three stages: before code, while coding, after code."
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stack-rail" aria-hidden="true">
  <span class="rail-pill is-now">01 · Before code</span>
  <span class="rail-pill">02 · While coding</span>
  <span class="rail-pill">03 · After code</span>
  <span class="rail-pill">Big picture</span>
</div>
<div class="stage stack-stage" data-step-fragments>
  <div class="split wf-split">
    <div class="wf-copy">
      <h2 class="t-mid in">Think before<br>you prompt.</h2>
      <div class="wf-list">
        <div class="wf-item in d1"><b>Challenge the design</b><span>Ask AI what can fail, scale poorly, or get abused.</span></div>
        <div class="wf-item in d2"><b>List the edge cases</b><span>Permissions, retries, empty inputs, slow networks.</span></div>
        <div class="wf-item in d3"><b>Agree on a short plan</b><span>Lock down the rules before generating line 1.</span></div>
      </div>
    </div>
    <div class="wf-ex fragment">
      <div class="wf-ex-head"><span>EXAMPLE · EVENT APP</span><span class="mono">/register</span></div>
      <div class="wf-prompt-box">
        <span class="wf-tag">YOU → AI</span>
        <p>“Before we code <code>POST /events/{id}/register</code>, what security holes and real-world edge cases should we handle?”</p>
      </div>
      <div class="wf-checks">
        <span class="wf-tag is-mint">CAUGHT BEFORE LINE 1</span>
        <div class="wf-check"><span>✓</span><span>Lock the attendee list to event admins only (<code>403</code>)</span></div>
        <div class="wf-check"><span>✓</span><span>Prevent overbooking with an atomic seat count in the DB</span></div>
        <div class="wf-check"><span>✓</span><span>Return <code>404</code> if the event ID does not exist</span></div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**0:28 · Stage 1 of 3 (1 click for the /register example).**
- Walk through the 3 general habits on the left first: challenge the design, list edge cases, write a short plan. Works for any feature.
- Click for the right card: "Look what happens on a simple `/register` endpoint for our university event. One question before line 1 catches leaked student data, overbooking, and missing IDs before any code exists."
{{% /note %}}

---

<div class="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">01 · Before code</span>
  <span class="rail-pill is-now">02 · While coding</span>
  <span class="rail-pill">03 · After code</span>
  <span class="rail-pill">Big picture</span>
</div>
<div class="stage stack-stage" data-step-fragments>
  <div class="split wf-split">
    <div class="wf-copy">
      <h2 class="t-mid in">Draft in<br>small steps.</h2>
      <p class="wf-sub in d1">Where most people start, and where they stop.</p>
      <div class="wf-list">
        <div class="wf-item in d2"><b>One piece at a time</b><span>One endpoint or function, not a whole app in one shot.</span></div>
        <div class="wf-item in d3"><b>Give it your rules</b><span>Point to existing patterns, types, and <code>AGENTS.md</code>.</span></div>
        <div class="wf-item in d4"><b>Keep diffs small</b><span>Never accept 400 lines you cannot review in 5 minutes.</span></div>
      </div>
    </div>
    <div class="wf-ex is-light fragment">
      <div class="wf-ex-head"><span>EXAMPLE · EVENT APP</span><span class="mono">/register</span></div>
      <div class="wf-compare is-bad">
        <span class="wf-tag is-red">LAZY PROMPT</span>
        <p>“Write an event registration endpoint.”</p>
        <span class="wf-compare-out">Looks clean. Ships leaked student data and overbooked seats.</span>
      </div>
      <div class="wf-compare is-good">
        <span class="wf-tag is-mint">GUIDED PROMPT</span>
        <p>“Implement <code>/register</code> using our auth check, atomic seat counter, and <code>EventRepo</code> pattern.”</p>
        <span class="wf-compare-out">Produces a clean, small diff that follows the plan.</span>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**0:30 · Stage 2 of 3 (1 click for the /register comparison).**
- This is the code generation step everyone knows, done properly: small chunks, feed it your repo rules, keep diffs small enough to actually read.
- Click for the right card: contrast a lazy prompt (which looks clean but leaks data and overbooks seats) against a guided prompt grounded in the plan and repo conventions.
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">01 · Before code</span>
  <span class="rail-pill is-done">02 · While coding</span>
  <span class="rail-pill is-now">03 · After code</span>
  <span class="rail-pill">Big picture</span>
</div>
<div class="stage stack-stage" data-step-fragments>
  <div class="split wf-split">
    <div class="wf-copy">
      <h2 class="t-mid in">Prove it works<br>before merge.</h2>
      <div class="wf-list">
        <div class="wf-item in d1"><b>AI writes hostile tests</b><span>Test attackers, retries, and bad inputs, not just happy paths.</span></div>
        <div class="wf-item in d2"><b>AI roasts the diff</b><span>Fresh prompt: hunt for security holes and edge cases.</span></div>
        <div class="wf-item in d3"><b>You read every line</b><span>Run it locally, trace the logic, and sign off as owner.</span></div>
      </div>
    </div>
    <div class="wf-ex fragment">
      <div class="wf-ex-head"><span>EXAMPLE · EVENT APP</span><span class="mono">run tests</span></div>
      <div class="wf-tests">
        <div class="wf-test"><span class="wf-pass">PASS</span><span>attendeeList_nonAdmin_returns403()</span></div>
        <div class="wf-test"><span class="wf-pass">PASS</span><span>register_lastSeatTwoClicks_booksOnce()</span></div>
        <div class="wf-test"><span class="wf-pass">PASS</span><span>register_unknownEvent_returns404()</span></div>
      </div>
      <div class="wf-human">
        <span class="wf-human-badge">YOU</span>
        <span>Read the 18-line diff, run it locally, then merge.</span>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**0:32 · Stage 3 of 3 (1 click for the verification card).**
- Crystal clear split between AI and You:
  1. Ask AI to write hostile tests that actively try to break the code.
  2. Ask a fresh AI prompt to review the diff for bugs.
  3. **You** read every line, run it, and decide to merge.
- Click for the right card: the 3 hostile tests passing, followed by the amber YOU sign-off bar.
{{% /note %}}

---

<div class="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">01 · Before code</span>
  <span class="rail-pill is-done">02 · While coding</span>
  <span class="rail-pill is-done">03 · After code</span>
  <span class="rail-pill is-now">Big picture</span>
</div>
<div class="stage stack-stage">
  <h2 class="t-mid in">Beyond code generation.</h2>
  <p class="t-lead in d1" style="max-width:none;">Typing code is only the middle. The leverage is before and after.</p>
  <div class="flow">
    <div class="flow-step before in d2">
      <span class="flow-when">01 · Before code</span>
      <span class="flow-what">Plan first.</span>
      <ul class="flow-bullets">
        <li>Challenge the design</li>
        <li>List edge cases</li>
        <li>Agree on a short spec</li>
      </ul>
      <span class="flow-out">Prevents bugs before line 1</span>
    </div>
    <div class="flow-step during in d3">
      <span class="flow-when">02 · While coding</span>
      <span class="flow-what">Draft small.</span>
      <ul class="flow-bullets">
        <li>Feed your rules</li>
        <li>Small, readable diffs</li>
      </ul>
      <span class="flow-out">Where most people stop</span>
    </div>
    <div class="flow-step after in d4">
      <span class="flow-when">03 · After code</span>
      <span class="flow-what">Prove &amp; own.</span>
      <ul class="flow-bullets">
        <li>Hostile tests (AI)</li>
        <li>Bug-hunt the diff (AI)</li>
        <li>Read every line (You)</li>
      </ul>
      <span class="flow-out">Verified before you merge</span>
    </div>
  </div>
</div>

{{% note %}}
**0:23 · The Big Picture.**
- Tie back to the exact subtitle of the talk: "Beyond Code Generation."
- Point to the shape: tall Navy on the left, short gray in the middle, tall Amber on the right. Typing code is the small middle step.
- Bridge to the next Amber slide: "Notice the last line on the right: *Read every line (You)*. Because here is the rule..." → `AI wrote it. You own it.`
{{% /note %}}

---

{{< slide class="amber" >}}

<div class="stage">
  <div class="split own-split">
    <div class="own-copy">
      <h2 class="t-big"><span class="line"><span>AI wrote it.</span></span><span class="line"><span class="d2">You <span class="mark" style="--md:0.95s;">own it.</span></span></span></h2>
      <p class="t-lead in d5">Your name is on the PR. Production pages you, not the model.</p>
    </div>
    <div class="own-art" aria-hidden="true">
      <div class="own-pr in d2">
        <div class="own-pr-head"><span class="own-merged">Merged</span><span>PR #12 · register.js</span></div>
        <div class="own-row"><b>Author</b><span class="own-swap"><span class="own-was">AI</span><span class="own-you">You</span></span></div>
        <div class="own-row"><b>Approved by</b><span class="own-you is-late">You</span></div>
      </div>
      <div class="own-pager">
        <div class="own-pager-body">
          <div class="own-lcd"><b>3:07 AM</b><span>PROD DOWN · PR #12</span><span>Paging: you</span></div>
          <div class="own-keys"><i></i><i></i><i></i></div>
        </div>
        <span class="own-buzz is-l"></span><span class="own-buzz is-r"></span>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**The rule. Say it slowly and let it land.**
- Git doesn't put the model's name on the commit. Watch the card: "AI" gets crossed out, and your name goes on it.
- Then the pager goes off. "When it breaks at 3 AM, production pages *you*."
- Bridge ↓: "Final checkpoint before we step outside code."
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip"></span><span class="pips-label">1 of 2 · CHECKPOINT 3</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-right">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 05</span>
      <p class="poll-statement">“Spend 10 minutes arguing with AI about what could break before line 1.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-right fragment" data-fragment-index="1">RIGHT</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway">The cheapest bug to fix is the one you never write.</p>
    </div>
  </div>
</div>

{{% note %}}
**Checkpoint 3, Round 1 of 2 (1 click).** Wait for hands before slamming RIGHT. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pips-label">2 of 2 · CHECKPOINT 3</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-wrong">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 06</span>
      <p class="poll-statement">“Pick the trendiest mobile stack for a charity’s simple problem.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-wrong fragment" data-fragment-index="1">WRONG</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway">Over-engineering dies after demo day. Simple tools survive.</p>
    </div>
  </div>
</div>

{{% note %}}
**Checkpoint 3, Round 2 of 2 (1 click).** SIGHT twist! That brings the total poll to an even 3 WRONG / 3 RIGHT across the talk.
- Bridge → Act 4: "You do not need a job to practice this mindset. You can start today, even outside code."
{{% /note %}}

{{% /section %}}
