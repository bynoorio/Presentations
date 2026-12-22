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
  {{< garbage-multiplier >}}
</div>

{{% note %}}
**0:18 · Laugh line (1 click).**
- "Every CS student knows this one. Garbage in, garbage out." Let the sleepy human take one lazy input and drop one ball out.
- Click: "That is the old 1× version. Swap the human for AI, and it is garbage in, ten times garbage out." Let them laugh as the human rolls away, the AI machine slams down, and the heap explodes.
- "AI does not clean up a lazy prompt. It scales it." ↓ Let's see what 10× garbage actually looks like in real life.
{{% /note %}}

---

{{< slide class="tint" >}}

<div class="stage day1-stage" data-step-fragments>
  <div class="day1-head">
    <span class="bc-num in">WHAT 10× GARBAGE LOOKS LIKE</span>
    <h2 class="t-mid in d1">Built in 15 minutes. <span class="mark" style="--md:0.65s;">Broken on Day 1.</span></h2>
  </div>
  <div class="split day1-split">
    <div class="day1-left in d2">
      <div class="day1-prompt">
        <div class="day1-prompt-top">
          <span class="day1-tag">ONE LAZY PROMPT</span>
          <span class="day1-time">15 MIN</span>
        </div>
        <p class="day1-quote">“Build a registration site for our university event (100 seats).”</p>
        <div class="day1-reply"><span class="day1-ai-pill">AI</span><span>“Done! Runs on your laptop. Looks great.”</span></div>
      </div>
      <div class="day1-browser">
        <div class="day1-bar">
          <div class="day1-dots" aria-hidden="true"><i></i><i></i><i></i></div>
          <span class="day1-url">localhost:3000/event</span>
          <div class="day1-status">
            <span class="day1-st st-0">● 200 OK</span>
            <span class="day1-st st-1">● LEAKING</span>
            <span class="day1-st st-2">● OVERBOOKED</span>
            <span class="day1-st st-3">✕ 503 DOWN</span>
          </div>
        </div>
        <div class="day1-app">
          <div class="day1-app-head">
            <div><b class="day1-app-title">Uni Tech Day</b><span class="day1-app-sub">Auditorium A · Free</span></div>
            <div class="day1-seats">
              <span class="day1-seat is-ok">1 / 100 seats</span>
              <span class="day1-seat is-over">140 / 100 seats</span>
            </div>
          </div>
          <div class="day1-meter">
            <div class="day1-meter-track"><span class="day1-meter-fill"></span></div>
          </div>
          <div class="day1-app-foot">
            <span class="day1-cta">Register now →</span>
            <div class="day1-endpoint">
              <span class="day1-ep is-ok">/attendees</span>
              <span class="day1-ep is-leak">/attendees · PUBLIC</span>
            </div>
          </div>
          <div class="day1-crash">
            <span class="day1-crash-code">503 · SERVICE UNAVAILABLE</span>
            <b class="day1-crash-title">Site frozen at launch.</b>
            <span class="day1-crash-sub">1 laptop user ✓ · WhatsApp drop ✕</span>
          </div>
        </div>
      </div>
    </div>
    <div class="day1-fails">
      <div class="day1-fail day1-c1 fragment" data-fragment-index="1">
        <div class="day1-fail-head">
          <div class="day1-fail-id"><span class="day1-num">01</span><span class="day1-fail-tag">LEAKED STUDENT DATA</span></div>
          <span class="day1-chip">NO AUTH</span>
        </div>
        <p>Anyone opens the list and grabs every student’s phone number and email.</p>
        <div class="day1-ev">
          <span class="day1-ev-left"><span class="day1-ev-code">GET /attendees</span><span class="day1-ev-dim">sara@uni.edu · 079-555-0142</span></span>
          <span class="day1-ev-bad">PUBLIC</span>
        </div>
      </div>
      <div class="day1-fail day1-c2 fragment" data-fragment-index="2">
        <div class="day1-fail-head">
          <div class="day1-fail-id"><span class="day1-num">02</span><span class="day1-fail-tag">OVERBOOKED</span></div>
          <span class="day1-chip">140 / 100</span>
        </div>
        <p>Two students click Register at the same second. 140 show up for 100 seats.</p>
        <div class="day1-ev">
          <span class="day1-ev-dim">100 cap</span>
          <span class="day1-cap" aria-hidden="true"><span class="day1-cap-base"></span><span class="day1-cap-over"></span><i class="day1-cap-tick"></i></span>
          <span class="day1-ev-bad">+40 OVER</span>
        </div>
      </div>
      <div class="day1-fail day1-c3 fragment" data-fragment-index="3">
        <div class="day1-fail-head">
          <div class="day1-fail-id"><span class="day1-num">03</span><span class="day1-fail-tag">CRASHES AT LAUNCH</span></div>
          <span class="day1-chip">503 DOWN</span>
        </div>
        <p>Worked on your laptop for 1 user. Freezes the minute you drop it in WhatsApp.</p>
        <div class="day1-ev">
          <span class="day1-ev-ok">● 1 user (laptop) · 12ms</span>
          <span class="day1-ev-bad">✕ 280 clicks (WhatsApp) · frozen</span>
        </div>
      </div>
    </div>
  </div>
  <div class="day1-ps fragment" data-fragment-index="4"><span class="day1-ps-pill">* Okay, maybe AI still beats your first draft. You just cannot trust it blind… <b>yet.</b></span></div>
</div>

{{% note %}}
**0:27 · Plain-English Day 1 failure (4 clicks).**
- Zero intimidating code, 100% relatable to every student in this room.
- Walk the prompt and shiny 15-minute demo preview on the left: "Everyone here has seen AI build a real-looking app in 15 minutes. Watch the app on the left break live on each click."
- Click 1: leaked student data (anyone opens `/attendees` and grabs every phone number and email).
- Click 2: overbooked (two clicks at the exact same second, 140 show up for 100 seats, capacity bar turns red).
- Click 3: crashes the minute the link hits the WhatsApp group (503 overlay hits the demo app).
- Click 4: cheeky postscript callback ("Okay, maybe AI still beats your first draft. You just cannot trust it blind... yet."). Keeps us honest while keeping the room smiling.
- Bridge ↓: "How do you stop this before it happens? Three stages: before code, while coding, after code."
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="wf-story" >}}

<div class="stack-rail" data-id="wf-rail" aria-hidden="true">
  <span class="rail-pill is-now">00 · Before code</span>
  <span class="rail-pill">01 · While coding</span>
  <span class="rail-pill">02 · After code</span>
  <span class="rail-pill">Big picture</span>
</div>
<div class="stage stack-stage">
  <div class="split wf-split">
    <div class="wf-copy">
      <h2 class="t-mid">Think before<br>you prompt.</h2>
      <div class="wf-list">
        <div class="wf-item"><i class="wf-dot" aria-hidden="true"></i><div><b>Challenge the design</b><span>Ask AI what can fail, scale poorly, or get abused.</span></div></div>
        <div class="wf-item"><i class="wf-dot" aria-hidden="true"></i><div><b>List the edge cases</b><span>Permissions, concurrent clicks, bad inputs, traffic spikes.</span></div></div>
        <div class="wf-item"><i class="wf-dot" aria-hidden="true"></i><div><b>Lock a short plan</b><span>Agree on the rules before generating line 1.</span></div></div>
      </div>
    </div>
    <div class="wf-rig">
      <div class="wf-win" data-id="wf-win">
        <div class="wf-win-bar">
          <div class="wf-win-dots" aria-hidden="true"><i></i><i></i><i></i></div>
          <span class="wf-win-title">spec.md · /register</span>
          <span class="wf-badge is-plan">STEP 00 · PLAN</span>
        </div>
        <div class="wf-win-body">
          <div class="wf-q">
            <span class="wf-q-tag">YOU → AI</span>
            <p>“Before we code <span class="wf-code">/register</span>, what can break on Day 1?”</p>
          </div>
          <span class="wf-plan-label">PLAN · 3 RULES BEFORE LINE 1</span>
          <div class="wf-plan">
            <div class="wf-plan-row"><span class="wf-plan-n">01</span><span class="wf-plan-t">Lock attendee list to event admins only</span><span class="wf-pill-sm">403</span></div>
            <div class="wf-plan-row"><span class="wf-plan-n">02</span><span class="wf-plan-t">Atomic seat counter in the database</span><span class="wf-pill-sm">≤ 100</span></div>
            <div class="wf-plan-row"><span class="wf-plan-n">03</span><span class="wf-plan-t">Handle burst load and missing event IDs</span><span class="wf-pill-sm">404</span></div>
          </div>
          <span class="wf-win-foot">0 lines coded yet. All 3 Day-1 risks caught upfront.</span>
        </div>
      </div>
      <svg class="wf-wires" viewBox="0 0 780 34" aria-hidden="true">
        <line class="wf-wire is-plan" x1="130" y1="0" x2="130" y2="34"/>
        <line class="wf-wire is-plan" x1="390" y1="0" x2="390" y2="34"/>
        <line class="wf-wire is-plan" x1="650" y1="0" x2="650" y2="34"/>
      </svg>
      <div class="wf-dock" data-id="wf-dock">
        <div class="wf-slot is-plan" data-id="wf-bug-1">
          <div class="wf-slot-head"><span class="wf-slot-name">01 Data leak</span><span class="wf-slot-badge">Planned</span></div>
          <span class="wf-slot-sub">GET /attendees</span>
        </div>
        <div class="wf-slot is-plan" data-id="wf-bug-2">
          <div class="wf-slot-head"><span class="wf-slot-name">02 Overbook</span><span class="wf-slot-badge">Planned</span></div>
          <span class="wf-slot-sub">140 / 100 seats</span>
        </div>
        <div class="wf-slot is-plan" data-id="wf-bug-3">
          <div class="wf-slot-head"><span class="wf-slot-name">03 Launch crash</span><span class="wf-slot-badge">Planned</span></div>
          <span class="wf-slot-sub">503 burst</span>
        </div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**0:28 · Stage 00 of the workflow (Before code).**
- Start from 0: no code exists yet. Same Uni Tech Day `/register` endpoint from the Day-1 disaster slide.
- One question before line 1 catches all 3 risks. Watch the 3 persistent dock slots at the bottom turn amber `Planned`.
- Bridge ↓: "Now we write code in Stage 01, watching those exact 3 slots move forward."
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="wf-story" >}}

<div class="stack-rail" data-id="wf-rail" aria-hidden="true">
  <span class="rail-pill is-done">00 · Before code</span>
  <span class="rail-pill is-now">01 · While coding</span>
  <span class="rail-pill">02 · After code</span>
  <span class="rail-pill">Big picture</span>
</div>
<div class="stage stack-stage">
  <div class="split wf-split">
    <div class="wf-copy">
      <h2 class="t-mid">Draft in<br>small steps.</h2>
      <p class="wf-sub">Where most people start, and where they stop.</p>
      <div class="wf-list">
        <div class="wf-item"><i class="wf-dot" aria-hidden="true"></i><div><b>One piece at a time</b><span>One endpoint or function, not a whole app in one shot.</span></div></div>
        <div class="wf-item"><i class="wf-dot" aria-hidden="true"></i><div><b>Give it your rules</b><span>Point to spec.md, existing patterns, and AGENTS.md.</span></div></div>
        <div class="wf-item"><i class="wf-dot" aria-hidden="true"></i><div><b>Keep diffs small</b><span>Never accept 400 lines you cannot review in 5 minutes.</span></div></div>
      </div>
    </div>
    <div class="wf-rig">
      <div class="wf-win" data-id="wf-win">
        <div class="wf-win-bar">
          <div class="wf-win-dots" aria-hidden="true"><i></i><i></i><i></i></div>
          <span class="wf-win-title">register.js · diff</span>
          <span class="wf-badge is-code">+18 LINES</span>
        </div>
        <div class="wf-win-body">
          <div class="wf-ctx">
            <span class="wf-ctx-off">✕ 400-line one-shot</span>
            <span class="wf-ctx-on">+ spec.md</span>
            <span class="wf-ctx-on">+ AGENTS.md</span>
          </div>
          <div class="wf-diff">
            <div class="wf-diff-row"><span class="wf-plus">+</span><span class="wf-diff-code">requireAdmin(req)</span><span class="wf-diff-note">blocks leak</span></div>
            <div class="wf-diff-row"><span class="wf-plus">+</span><span class="wf-diff-code">db.reserveSeatAtomic(eventId)</span><span class="wf-diff-note">stops 140/100</span></div>
            <div class="wf-diff-row"><span class="wf-plus">+</span><span class="wf-diff-code">if (!event) return res.status(404)</span><span class="wf-diff-note">safe guard</span></div>
          </div>
          <span class="wf-win-foot">18 lines total. Readable in 2 minutes, follows the plan.</span>
        </div>
      </div>
      <svg class="wf-wires" viewBox="0 0 780 34" aria-hidden="true">
        <line class="wf-wire is-code" x1="130" y1="0" x2="130" y2="34"/>
        <line class="wf-wire is-code" x1="390" y1="0" x2="390" y2="34"/>
        <line class="wf-wire is-code" x1="650" y1="0" x2="650" y2="34"/>
      </svg>
      <div class="wf-dock" data-id="wf-dock">
        <div class="wf-slot is-code" data-id="wf-bug-1">
          <div class="wf-slot-head"><span class="wf-slot-name">01 Data leak</span><span class="wf-slot-badge">Coded</span></div>
          <span class="wf-slot-sub">GET /attendees</span>
        </div>
        <div class="wf-slot is-code" data-id="wf-bug-2">
          <div class="wf-slot-head"><span class="wf-slot-name">02 Overbook</span><span class="wf-slot-badge">Coded</span></div>
          <span class="wf-slot-sub">140 / 100 seats</span>
        </div>
        <div class="wf-slot is-code" data-id="wf-bug-3">
          <div class="wf-slot-head"><span class="wf-slot-name">03 Launch crash</span><span class="wf-slot-badge">Coded</span></div>
          <span class="wf-slot-sub">503 burst</span>
        </div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**0:30 · Stage 01 of the workflow (While coding).**
- This is the code generation step everyone knows, done right: skip the 400-line one-shot, hand AI `spec.md` and `AGENTS.md`, and keep the diff small enough to read in two minutes.
- Notice all 3 dock slots turn blue `Coded`. They are written, not proven yet.
- Bridge ↓: "Stage 02 is how you turn Coded into Verified before merge."
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="wf-story" >}}

<div class="stack-rail" data-id="wf-rail" aria-hidden="true">
  <span class="rail-pill is-done">00 · Before code</span>
  <span class="rail-pill is-done">01 · While coding</span>
  <span class="rail-pill is-now">02 · After code</span>
  <span class="rail-pill">Big picture</span>
</div>
<div class="stage stack-stage">
  <div class="split wf-split">
    <div class="wf-copy">
      <h2 class="t-mid">Prove it works<br>before merge.</h2>
      <div class="wf-list">
        <div class="wf-item"><i class="wf-dot" aria-hidden="true"></i><div><b>AI writes hostile tests</b><span>Test attackers, simultaneous clicks, and load, not just happy paths.</span></div></div>
        <div class="wf-item"><i class="wf-dot" aria-hidden="true"></i><div><b>AI roasts the diff</b><span>Fresh prompt: hunt for security holes and edge cases.</span></div></div>
        <div class="wf-item"><i class="wf-dot" aria-hidden="true"></i><div><b>You read every line</b><span>Run it locally, trace the logic, and sign off as owner.</span></div></div>
      </div>
    </div>
    <div class="wf-rig">
      <div class="wf-win" data-id="wf-win">
        <div class="wf-win-bar">
          <div class="wf-win-dots" aria-hidden="true"><i></i><i></i><i></i></div>
          <span class="wf-win-title">PR #12 · verify</span>
          <span class="wf-badge is-done">● READY</span>
        </div>
        <div class="wf-win-body">
          <div class="wf-tests-box">
            <div class="wf-test-row"><span class="wf-pass">PASS</span><span class="wf-test-name">attendeeList_nonAdmin_returns403()</span></div>
            <div class="wf-test-row"><span class="wf-pass">PASS</span><span class="wf-test-name">lastSeat_twoClicks_booksOnce()</span></div>
            <div class="wf-test-row"><span class="wf-pass">PASS</span><span class="wf-test-name">launchBurst_280clicks_staysUp()</span></div>
          </div>
          <div class="wf-roast">
            <span class="wf-roast-ok">✓ Fresh AI diff review</span>
            <span class="wf-roast-sub">0 security holes found</span>
          </div>
          <div class="wf-signoff">
            <span class="wf-signoff-badge">YOU</span>
            <span>Read the 18-line diff, run locally, merge PR #12.</span>
          </div>
        </div>
      </div>
      <svg class="wf-wires" viewBox="0 0 780 34" aria-hidden="true">
        <line class="wf-wire is-done" x1="130" y1="0" x2="130" y2="34"/>
        <line class="wf-wire is-done" x1="390" y1="0" x2="390" y2="34"/>
        <line class="wf-wire is-done" x1="650" y1="0" x2="650" y2="34"/>
      </svg>
      <div class="wf-dock" data-id="wf-dock">
        <div class="wf-slot is-done" data-id="wf-bug-1">
          <div class="wf-slot-head"><span class="wf-slot-name">01 Data leak</span><span class="wf-slot-badge">● Verified</span></div>
          <span class="wf-slot-sub">GET /attendees</span>
        </div>
        <div class="wf-slot is-done" data-id="wf-bug-2">
          <div class="wf-slot-head"><span class="wf-slot-name">02 Overbook</span><span class="wf-slot-badge">● Verified</span></div>
          <span class="wf-slot-sub">140 / 100 seats</span>
        </div>
        <div class="wf-slot is-done" data-id="wf-bug-3">
          <div class="wf-slot-head"><span class="wf-slot-name">03 Launch crash</span><span class="wf-slot-badge">● Verified</span></div>
          <span class="wf-slot-sub">503 burst</span>
        </div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**0:32 · Stage 02 of the workflow (After code).**
- Crystal clear split between AI and You:
  1. AI writes hostile tests that actively try to break the code.
  2. A fresh AI prompt reviews the diff for security holes and edge cases.
  3. **You** read every line, run it locally, and merge `PR #12`.
- All 3 Day-1 slots finally turn mint `● Verified`.
{{% /note %}}

---

<div class="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">00 · Before code</span>
  <span class="rail-pill is-done">01 · While coding</span>
  <span class="rail-pill is-done">02 · After code</span>
  <span class="rail-pill is-now">Big picture</span>
</div>
<div class="stage stack-stage">
  <h2 class="t-mid in">Beyond code generation.</h2>
  <p class="t-lead in d1" style="max-width:none;">Typing code is only the middle. The leverage is before and after.</p>
  <div class="flow">
    <div class="flow-step before in d2">
      <div class="flow-head"><span class="flow-when">00 · Before code</span><span class="flow-pill is-plan">Planned</span></div>
      <span class="flow-what">Plan first.</span>
      <ul class="flow-bullets">
        <li>Challenge the design</li>
        <li>List edge cases</li>
        <li>Agree on a short spec</li>
      </ul>
      <span class="flow-out">Prevents bugs before line 1</span>
    </div>
    <span class="flow-arrow in d2" aria-hidden="true">→</span>
    <div class="flow-step during in d3">
      <div class="flow-head"><span class="flow-when">01 · While coding</span><span class="flow-pill is-code">Coded</span></div>
      <span class="flow-what">Draft small.</span>
      <ul class="flow-bullets">
        <li>Feed your rules</li>
        <li>Small, readable diffs</li>
      </ul>
      <span class="flow-out">Where most people stop</span>
    </div>
    <span class="flow-arrow in d3" aria-hidden="true">→</span>
    <div class="flow-step after in d4">
      <div class="flow-head"><span class="flow-when">02 · After code</span><span class="flow-pill is-done">Verified</span></div>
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
- Point to the shape and status pills: tall Navy (`Planned`) -> short gray (`Coded`) -> tall Amber (`Verified`). Typing code is the small middle step.
- Bridge to the next Amber slide: "Notice the last line on the right: *Read every line (You)*. Because here is the rule..." → `AI wrote it. You own it.`
{{% /note %}}

---

{{< slide class="amber" >}}

<div class="stage">
  <div class="split own-split">
    <div class="own-copy">
      <h2 class="t-big"><span class="line"><span>AI wrote it.</span></span><span class="line"><span class="d2">You <span class="mark" style="--md:0.95s;">own it.</span></span></span></h2>
      <p class="t-lead in d5">Solo project or team repo, your name is on the code. Demos, interviews, and 3 AM crashes all come to you.</p>
    </div>
    <div class="own-art" aria-hidden="true">
      <div class="own-pr in d2">
        <div class="own-pr-head"><div class="own-pr-id"><span class="own-merged">Merged</span><span>PR #12 · register.js</span></div><span class="own-scope">SOLO OR TEAM</span></div>
        <div class="own-row"><b>Author</b><span class="own-swap"><span class="own-was">AI</span><span class="own-you">You</span></span></div>
        <div class="own-row"><b>Shipped by</b><span class="own-you is-late">You</span></div>
      </div>
      <div class="own-phone">
        <div class="own-phone-body">
          <div class="own-phone-bar"><span class="own-phone-status"><i aria-hidden="true"></i>3 NEW ALERTS</span><span class="own-phone-to">TO: YOU</span></div>
          <div class="own-pings">
            <div class="own-ping">
              <div class="own-ping-head"><span class="own-ping-tag is-demo">LIVE DEMO</span><span class="own-ping-time">10:04 AM</span></div>
              <p>“Your project crashed on the projector. What broke?”</p>
            </div>
            <div class="own-ping">
              <div class="own-ping-head"><span class="own-ping-tag is-int">INTERVIEW</span><span class="own-ping-time">2:15 PM</span></div>
              <p>“Open your GitHub repo. Explain line 12.”</p>
            </div>
            <div class="own-ping">
              <div class="own-ping-head"><span class="own-ping-tag is-prod">PROD · 3:07 AM</span><span class="own-ping-time">NOW</span></div>
              <p>“Site down · register.js · Assigned to: you”</p>
            </div>
          </div>
        </div>
        <span class="own-buzz is-l"></span><span class="own-buzz is-r"></span>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**The rule. Say it slowly and let it land.**
- Git never puts the model's name on the commit, whether you work alone or on a team. Watch the card: "AI" gets crossed out, and your name goes on it.
- Even on a solo grad project, side project, or freelance app, ownership is still 100% yours. Nobody else can fix it or explain it for you.
- Then the phone buzzes with the three moments every student faces: live demo on the projector, technical interview on your GitHub repo, and the 3 AM prod crash at your first job.
- Bridge ↓: "Final checkpoint before we step outside code."
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip"></span><span class="pip"></span><span class="pip"></span><span class="pips-label">1 of 4 · CHECKPOINT 3</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-wrong">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 07</span>
      <p class="poll-statement">“Ask the AI that wrote the code to review it. It knows the code best.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-wrong fragment" data-fragment-index="1">WRONG</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway fragment" data-fragment-index="1">The same chat defends its own code. Use a fresh prompt to hunt bugs, then read it.</p>
    </div>
  </div>
</div>

{{% note %}}
**Checkpoint 3, Round 1 of 4 (1 click).** Sounds responsible, so half the room will say RIGHT. The same chat defends its own assumptions. You need a fresh prompt plus your own eyes. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip"></span><span class="pip"></span><span class="pips-label">2 of 4 · CHECKPOINT 3</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-right">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 08</span>
      <p class="poll-statement">“For the first 30 minutes, do not let AI write any code.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-right fragment" data-fragment-index="1">RIGHT</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway fragment" data-fragment-index="1">First ask how it can fail. Planning is cheaper than Day-1 firefighting.</p>
    </div>
  </div>
</div>

{{% note %}}
**Checkpoint 3, Round 2 of 4 (1 click).** Sounds slow and old-school. RIGHT: ask it for five ways the feature can fail first. The number is not magic, the order is. Connects to Stage 00 (Before code). ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip"></span><span class="pips-label">3 of 4 · CHECKPOINT 3</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-right">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 09</span>
      <p class="poll-statement">“Tell AI to attack your own project.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-right fragment" data-fragment-index="1">RIGHT</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway fragment" data-fragment-index="1">Happy-path tests prove it runs. Hostile tests prove it survives real users.</p>
    </div>
  </div>
</div>

{{% note %}}
**Checkpoint 3, Round 3 of 4 (1 click).** Sounds dangerous. RIGHT: a fresh prompt acting like an attacker finds the holes before a real one does. Your own project only. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pips-label">4 of 4 · CHECKPOINT 3</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-wrong">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 10</span>
      <p class="poll-statement">“Only submit code you wrote yourself.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-wrong fragment" data-fragment-index="1">WRONG</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway fragment" data-fragment-index="1">It does not matter who typed it. It matters who can explain it.</p>
    </div>
  </div>
</div>

{{% note %}}
**Checkpoint 3, Round 4 of 4 (1 click).** The most honest-sounding one, so it catches the most people. AI typed it, you own it. Before demo day, close AI and explain it out loud, line by line. If you cannot, it fails on the projector and in interviews.
- If someone asks about homework: "Follow your course rules. This is about real work."
- Bridge → Act 4: "You do not need a job to practice this mindset. You can start today, even outside code."
{{% /note %}}

{{% /section %}}
