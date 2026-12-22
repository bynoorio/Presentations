+++
outputs = ["Reveal"]
weight = 7
+++

{{% section %}}

{{< slide class="navy" >}}

<div class="stage s1 jb" data-play="700 2900 5300 7500">
  <h1 class="t-big ev-h"><span class="line"><span>What the job <span class="mark" style="--md:0.65s;">looks like.</span></span></span></h1>
  <p class="t-lead jb-lead in d3">Two real stories from my work.</p>
{{< job-scene >}}
  <div class="jb-tag is-1" data-on="2"><span>Story 1</span><b>Java4Shell</b></div>
  <div class="jb-tag is-2" data-on="3"><span>Story 2</span><b>The Wizard</b></div>
  <span class="ev-say is-you jb-say" aria-hidden="true" data-on="1" data-off="2">Day 1!<br>I will code all day.</span>
  <span class="ev-say is-you jb-say" aria-hidden="true" data-on="4">So... when<br>do I code?</span>
</div>

{{% note %}}
**0:46 · Part door (plays itself, about 8 seconds).** Seamless baton pass from "Hack yourself first".
- Your first day. Coffee, laptop, and one plan: "I will code all day."
- **Story 1, left:** the Java cup cracks, and every server under it catches fire. A fire that shook the Java world.
- **Story 2, right:** a wall of old apps, all asleep on `v1`. The wizard lands and wakes them up on `v4`. That is a tool I work on: the problem, the naive try, the tool, the result.
- "So... when do I code?" Let them laugh. "Less than you think. This is what the job looks like." ↓ Start with the fire.
{{% /note %}}

---

<div class="stage bl" data-play="1700 3300">
  <div class="j4s-eyebrow in">
    <span class="j4s-pill"><span class="j4s-dot" aria-hidden="true"></span>REAL INCIDENT · JAVA4SHELL</span>
    <span class="j4s-meta">STORY 1 OF 2 · JDK BASE64 DECODER</span>
  </div>
  <div class="j4s-spark">
    <div class="j4s-cost">
      <p class="j4s-num num"><span class="line"><span class="d1">&lt;$<span data-count="200" data-delay="350">200</span></span></span></p>
      <p class="j4s-cost-sub in d3">One AI run. A few hours.</p>
    </div>
    <div class="bl-panel in d2">
      <p class="j4s-alert-lead">A serious bug inside <span class="j4s-hi">Java itself.</span></p>
      <div class="bl-map">
        {{< fleet cols="25" rows="13" >}}
        <div class="bl-core">{{< java-cup >}}</div>
      </div>
      <p class="bl-foot"><span>BLAST RADIUS</span><b data-on="2">Millions of servers</b></p>
    </div>
  </div>
</div>

{{% note %}}
**0:47 · Story 1. No payload, no CVE lecture unless asked.**
- (Plays itself.) "Java4Shell", a real bug in Java's own Base64 decoder.
- The shocking number: **under $200 and a few hours of AI** to uncover a serious vulnerability inside a runtime trusted by millions of servers.
- Point at the map as it turns red: every square is a server running Java.
- Set up the next slide: "Now look at what a $200 AI run forced real companies, including my own team, to do."
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage s1 ev jf" data-play="1300 3400 5500 7600 10000">
  <h2 class="t-big jf-h"><span class="line"><span class="j4s-lead-dim">Finding it was $200.</span></span><span class="line"><span class="d2">Fixing it everywhere was <span class="mark" style="--md:0.95s;">the job.</span></span></span></h2>
{{< fix-wall >}}
  <span class="ev-say is-you" aria-hidden="true" data-on="1" data-off="2">Is our app affected? ...Yes.</span>
  <span class="ev-say is-you" aria-hidden="true" data-on="2" data-off="3">Java is not fixed yet. Guard it!</span>
  <span class="ev-say is-you" aria-hidden="true" data-on="3" data-off="4">All patched! Can I go home?</span>
  <span class="ev-say is-you" aria-hidden="true" data-on="4" data-off="5">...oh.</span>
  <span class="ev-say is-you" aria-hidden="true" data-on="5">Now I can go home.</span>
  <b class="jf-state is-red" data-on="1" data-off="2">Exposed</b>
  <b class="jf-state is-amber" data-on="2" data-off="3">Guarded</b>
  <b class="jf-state is-green" data-on="3" data-off="4">Patched</b>
  <b class="jf-state is-red" data-on="4" data-off="5">Hundreds more</b>
  <b class="jf-state is-green" data-on="5">Days later</b>
</div>

{{% note %}}
**0:25 · Story 1, the response (plays itself, about 12 seconds).** One AI run under $200 started an emergency war room, hundreds of services, and days of rollout.
- Every face is one service. **Audit** (red): check every service, container, and JDK version.
- **Guard** (amber): the bug is inside the JDK itself, so you cannot just edit your own code. You put temporary protection in place and wait for the official fix.
- **Patch** (green): the JDK fix lands. Rebuild the images, test, roll out without breaking live customers.
- "Can I go home?" The camera pulls back. "...oh." Let them laugh, then: "This isn't theory. My team rolled this out across our entire Java platform. Hundreds of services."
- Bridge (→): "That's the job AI doesn't remove. And it's not a one-time thing. Apps fall behind every month."
{{% /note %}}

---

<div class="stage on1" data-play="1200 2900">
  <div class="split on1-split">
    <div>
      <span class="bc-num in">STORY 2 OF 2</span>
      <h2 class="t-big"><span class="line"><span>One app? Easy.</span></span><span class="line" data-on="1"><span>Hundreds?</span></span><span class="line" data-on="2"><span><span class="mark" style="--md:3.2s;">Build a tool.</span></span></span></h2>
    </div>
    <div class="on1-pile" aria-hidden="true">
      <i style="--c:0;--r:6;"></i>
      <i style="--c:5;--r:6;"></i>
      <i style="--c:3;--r:6;"></i>
      <i style="--c:1;--r:6;"></i>
      <i style="--c:6;--r:6;"></i>
      <i style="--c:4;--r:6;"></i>
      <i style="--c:2;--r:6;"></i>
      <i style="--c:0;--r:5;"></i>
      <i style="--c:5;--r:5;"></i>
      <i style="--c:3;--r:5;"></i>
      <i style="--c:1;--r:5;"></i>
      <i style="--c:6;--r:5;"></i>
      <i style="--c:4;--r:5;"></i>
      <i style="--c:2;--r:5;"></i>
      <i style="--c:0;--r:4;"></i>
      <i style="--c:5;--r:4;"></i>
      <i style="--c:3;--r:4;"></i>
      <i style="--c:1;--r:4;"></i>
      <i style="--c:6;--r:4;"></i>
      <i style="--c:4;--r:4;"></i>
      <i style="--c:2;--r:4;"></i>
      <i style="--c:0;--r:3;"></i>
      <i style="--c:5;--r:3;"></i>
      <i style="--c:3;--r:3;"></i>
      <i style="--c:1;--r:3;"></i>
      <i style="--c:6;--r:3;"></i>
      <i style="--c:4;--r:3;"></i>
      <i style="--c:2;--r:3;"></i>
      <i style="--c:0;--r:2;"></i>
      <i style="--c:5;--r:2;"></i>
      <i style="--c:3;--r:2;"></i>
      <i style="--c:1;--r:2;"></i>
      <i style="--c:6;--r:2;"></i>
      <i style="--c:4;--r:2;"></i>
      <i style="--c:2;--r:2;"></i>
      <i style="--c:0;--r:1;"></i>
      <i style="--c:5;--r:1;"></i>
      <i style="--c:3;--r:1;"></i>
      <i style="--c:1;--r:1;"></i>
      <i style="--c:6;--r:1;"></i>
      <i style="--c:4;--r:1;"></i>
      <i style="--c:2;--r:1;"></i>
      <i style="--c:0;--r:0;"></i>
      <i style="--c:5;--r:0;"></i>
      <i style="--c:3;--r:0;"></i>
      <i style="--c:1;--r:0;"></i>
      <i style="--c:6;--r:0;"></i>
      <i style="--c:4;--r:0;"></i>
      <i style="--c:2;--r:0;"></i>
      {{< wizard class="on1-wiz" >}}
    </div>
  </div>
</div>

{{% note %}}
**0:26 · Bridge (plays itself).** "Patching one app by hand is easy. Doing it across hundreds of apps, again and again, is a different job. So you build a tool for it. That's my day job."
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage s1 ev jg" data-play="1500 2900 4300 6600 9000">
  <h2 class="t-big ev-h"><span class="line"><span>Frameworks get old.</span></span></h2>
  <div class="jg-ver" aria-hidden="true"><span>Latest</span><b><i>v1</i><i data-on="1">v2</i><i data-on="2">v3</i><i data-on="3">v4</i><i data-on="5">v5</i></b></div>
  <div class="jg-row">
    <div class="jg-app is-a">
{{< old-app >}}
      <p>Orders</p>
    </div>
    <div class="jg-app is-b">
{{< old-app >}}
      <p>Payments</p>
    </div>
    <div class="jg-app is-c">
{{< old-app >}}
      <p>Login</p>
    </div>
    <div class="jg-app is-d">
{{< old-app >}}
      <p>Search</p>
    </div>
  </div>
{{< student-row >}}
  <span class="ev-say is-you" aria-hidden="true" data-on="3" data-off="4">I will upgrade them by hand.</span>
  <span class="ev-say is-you" aria-hidden="true" data-on="4" data-off="5">Weeks later: one is done!</span>
  <span class="ev-say is-you" aria-hidden="true" data-on="5">v5?! And hundreds to go...</span>
</div>

{{% note %}}
**0:26 · The pain (plays itself, about 10 seconds).** Make it relatable first.
- "Every app runs on a framework. Frameworks release new versions. Old versions stop getting security fixes."
- Watch the number in the corner. Every time it goes up, your apps get older: glasses, then a beard, then a cane.
- The student upgrades one by hand. It takes weeks, because every repo is a little different, so one script can't do it. It is young again! Then v5 comes out.
- "You've all fought dependency hell on a uni project. Now imagine hundreds of them."
{{% /note %}}

---

<div class="stage nv" data-play="1300 2100 2900 3700 5000 6300 7800">
  <div class="split eg-try">
    <div class="eg-try-copy">
      <span class="bc-num in">FIRST TRY</span>
      <h2 class="t-big"><span class="line"><span>Just ask</span></span><span class="line"><span class="d1">the AI?</span></span></h2>
      <p class="t-lead" data-on="7">A clever prompt<br>is not a plan.</p>
    </div>
    <div class="eg-chat">
      <div class="eg-msg is-user in d2">
        <span class="eg-who">You</span>
        <p>“Upgrade this app to the new framework version.”</p>
      </div>
      <div class="eg-msg is-ai" data-on="1">
        <span class="eg-who">AI · very confident</span>
        <div class="eg-step" data-on="2"><b>1</b><span>Bump the version in the build file.</span></div>
        <div class="eg-step" data-on="3"><b>2</b><span>Run <code>fw migrate --auto</code></span><em class="eg-flag" data-on="5">Doesn’t exist</em></div>
        <div class="eg-step" data-on="4"><b>3</b><span>Delete the old config. Done!</span><em class="eg-flag" data-on="6">Breaks login</em></div>
      </div>
      <div class="nv-meters" data-on="4" aria-hidden="true">
        <div class="nv-meter is-conf"><span>CONFIDENCE</span><div><i></i></div><b><span data-counts="4:100">0</span>%</b></div>
        <div class="nv-meter is-right"><span>CORRECT</span><div><i></i></div><b><span data-counts="4:100 5:67 6:33">0</span>%</b></div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**0:27 · The naive try (plays itself, about 8 seconds).**
- "First instinct: paste the repo into a chat and ask it to upgrade."
- It invents a command that doesn't exist. Then it deletes config that was holding up security. Correctness drops, confidence stays at 100%. That is the laugh.
- "A clever prompt is not a plan. The model doesn't know our framework, our rules, or this repo."
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage s1 ev jw" data-play="1300 3300 5500 7700 9500 11300 13300">
  <h2 class="t-big ev-h"><span class="line"><span>So we built <span class="mark" style="--md:0.65s;">The Wizard.</span></span></span></h2>
{{< wizard-line >}}
  <span class="ev-say is-bot" aria-hidden="true" data-on="1" data-off="2">You look... old.</span>
  <span class="ev-say is-bot" aria-hidden="true" data-on="2" data-off="3">Abracadabra!</span>
  <span class="ev-say is-bot" aria-hidden="true" data-on="3" data-off="4">Hmm. Not yet.</span>
  <span class="ev-say is-bot" aria-hidden="true" data-on="4" data-off="5">Again!</span>
  <span class="ev-say is-bot" aria-hidden="true" data-on="5" data-off="6">There we go.</span>
  <span class="ev-say is-bot" aria-hidden="true" data-on="6" data-off="7">Here is what I changed.</span>
  <span class="ev-say is-you" aria-hidden="true" data-on="7">I review it. Then we merge.</span>
</div>

{{% note %}}
**0:50 · The tool (plays itself, about 14 seconds, then stays). This is where Act 2 pays off.** It upgrades apps to new framework versions, safely and the same way every time.
- Follow the old app. Point at the word under each step: "Remember the AI stack? Here it is in a real product."
- **Check, MCP:** reads our docs. What does this app need? Versions, dependencies, risky code.
- **Upgrade, Skills:** follows the playbook. Fixed recipes for known changes, AI only for the messy parts.
- **Validate, Agent:** build, tests, checks. The first try FAILS. It goes back, gets fixed, and tries again. That is the loop.
- **Summarize, LLM:** a report in plain English: what changed, and what needs a human.
- It can run with a human in the loop or fully autonomous. "Either way, a human reviews before anything merges. Always."
{{% /note %}}

---

<div class="stage rs" data-play="1500 1950 2400 2850 4000 5600 6800">
  <div class="split eg-result">
    <div class="eg-result-copy">
      <span class="bc-num in">THE RESULT</span>
      <h2 class="t-huge"><span class="line"><span><span class="strike" style="--sd:0.7s;">Weeks.</span></span></span><span class="line"><span class="d2"><span class="mark" style="--md:1.1s;">&lt; 1 hour.</span></span></span></h2>
      <p class="t-lead in d3" style="max-width:none;">Per app.<br>Across hundreds of apps.</p>
    </div>
    <div class="rs-stack in d2"><i class="rs-ghost" style="--g:3;" aria-hidden="true"></i><i class="rs-ghost" style="--g:2;" aria-hidden="true"></i><i class="rs-ghost" style="--g:1;" aria-hidden="true"></i>
    <div class="eg-pr">
      <div class="eg-pr-head">
        <span class="eg-pr-open">Open</span>
        <span class="eg-pr-title">The Wizard · Upgrade to framework vNext</span>
      </div>
      <div class="eg-pr-row" data-on="1"><span class="eg-ok">✓</span>Dependencies upgraded</div>
      <div class="eg-pr-row" data-on="2"><span class="eg-ok">✓</span>Code changes applied</div>
      <div class="eg-pr-row" data-on="3"><span class="eg-ok">✓</span>Build green</div>
      <div class="eg-pr-row" data-on="4"><span class="eg-ok">✓</span>Tests passing</div>
      <div class="eg-pr-row is-human" data-on="5"><span class="eg-warn">!</span>Needs a human: custom security config</div>
      <div class="eg-pr-foot" data-on="6">App team reviews, merges, and picks the rollout date.</div>
    </div>
    </div>
  </div>
</div>

{{% note %}}
**0:29 · The result (plays itself, about 7 seconds).**
- Weeks of manual work per app, down to under 1 hour.
- Amber row: "And this line is my favorite. It knows what it shouldn't touch. It flags it for a human."
- Last row: "The app team still reviews, merges, and decides when it goes to production."
- More pull requests stack up behind the first one: same thing, hundreds of apps.
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="morning" >}}

<div class="stage nx" data-play="1500 2400 3300">
  <div class="split nx-split">
  <h2 class="t-big" data-id="setup"><span class="line"><span>The Wizard can open</span></span><span class="line"><span class="d1">the pull request</span></span><span class="line"><span class="d2">while you sleep.</span></span></h2>
  {{< night-shift >}}
  </div>
</div>

{{% note %}}
**0:30.** Read it. Let the three pull requests pop up in the dark. Wait. ↓ keeps this line and asks the question under it.
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="morning" >}}

<div class="stage">
  <h2 class="t-lead muted settled" data-id="setup" style="max-width:none;">The Wizard can open the pull request while you sleep.</h2>
  <h2 class="t-huge" data-id="question"><span class="line"><span class="d2">So what are</span></span><span class="line"><span class="d3">they paying</span></span><span class="line"><span class="d4"><span class="mark" style="--md:1.2s;">you for?</span></span></span></h2>
</div>

{{% note %}}
**0:30.** Let the room answer. If it's quiet, ↓ answers it.
{{% /note %}}

---

{{< slide auto-animate="true" auto-animate-id="morning" >}}

<div class="stage">
  <h2 class="t-lead muted settled" data-id="question" style="max-width:none;">So what are they paying you for?</h2>
  <div class="who-list">
    <div class="who-row fragment"><span class="who-q">Who builds the tools?</span><span class="who-a">You.</span></div>
    <div class="who-row fragment"><span class="who-q">Who decided what’s safe to automate?</span><span class="who-a">You.</span></div>
    <div class="who-row fragment"><span class="who-q">Who reviews the pull request?</span><span class="who-a">You.</span></div>
    <div class="who-row fragment"><span class="who-q">Who gets paged when it breaks?</span><span class="who-a">You.</span></div>
  </div>
  <p class="t-big who-verdict fragment" data-id="verdict">Not for typing. <span class="mark-f">For judgment.</span></p>
</div>

{{% note %}}
**0:30 – 0:31 · Five clicks. Ask each question out loud and let the room answer before "You." lands.**
- By the third question they'll shout "you" before it appears. That's the point.
- Pivot from my story to theirs: the setup line was The Wizard, these questions are about any engineer's job.
- Who builds the tools: someone had to understand the framework deeply enough to build The Wizard and write its playbooks. Who decided what's safe: that's the "Needs a human" line from the last slide. Who reviews: same rule as PR #12. Who gets paged: "AI wrote it. You own it."
- Click 5: "They don't pay you for typing. They pay you for judgment."
- Callback to Part 1: this is the new bar. Use AI on purpose, explain it out loud, prove it's right.
- ↓ keeps the verdict and asks if they're convinced.
{{% /note %}}

---

{{< slide auto-animate="true" auto-animate-id="morning" >}}

<div class="stage">
  <p class="t-lead muted settled" data-id="verdict" style="max-width:none;">Not for typing. For judgment.</p>
  <h2 class="t-huge"><span class="line"><span class="d2">Still not</span></span><span class="line"><span class="d3"><span class="mark" style="--md:1.1s;">convinced?</span></span></span></h2>
  <p class="t-lead in d5" style="max-width:none;">Let’s take an example.</p>
</div>

{{% note %}}
**0:31.** Smile. "Still not convinced? Fine. Here's an example that has nothing to do with code."
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="bridge" >}}

<div class="stage br-stage br" data-step-fragments>
  <div class="br-top">
    <div class="br-copy">
      <span class="bc-num in">AN EXAMPLE</span>
      <h2 class="t-mid"><span class="line"><span>Imagine you own</span></span><span class="line"><span class="d1">a bridge.</span></span></h2>
      <div class="br-says in d3">
        <p class="t-lead br-say is-0">A real one. In a very dusty place.</p>
        <p class="t-lead br-say is-1">Dust every day. So you clean it every day.</p>
        <p class="t-lead br-say is-2">No time left to make it better.</p>
        <p class="t-lead br-say is-3">What if you build a tool for the cleaning?</p>
        <p class="t-lead br-say is-4">The tool cleans. <span class="mark-f">You build.</span></p>
      </div>
    </div>
    <div class="br-week" aria-hidden="true">
      <div class="br-week-head"><span>YOUR WEEK</span><span class="br-key"><i class="is-clean"></i>Cleaning<i class="is-build"></i>Building</span></div>
      <div class="br-days">
        <div class="br-day" style="--i:0;"><div class="br-bar"><i class="br-bar-build"></i><i class="br-bar-clean"></i></div><span>SUN</span></div>
        <div class="br-day" style="--i:1;"><div class="br-bar"><i class="br-bar-build"></i><i class="br-bar-clean"></i></div><span>MON</span></div>
        <div class="br-day" style="--i:2;"><div class="br-bar"><i class="br-bar-build"></i><i class="br-bar-clean"></i></div><span>TUE</span></div>
        <div class="br-day" style="--i:3;"><div class="br-bar"><i class="br-bar-build"></i><i class="br-bar-clean"></i></div><span>WED</span></div>
        <div class="br-day" style="--i:4;"><div class="br-bar"><i class="br-bar-build"></i><i class="br-bar-clean"></i></div><span>THU</span></div>
        <div class="br-day" style="--i:5;"><div class="br-bar"><i class="br-bar-build"></i><i class="br-bar-clean"></i></div><span>FRI</span></div>
        <div class="br-day" style="--i:6;"><div class="br-bar"><i class="br-bar-build"></i><i class="br-bar-clean"></i></div><span>SAT</span></div>
      </div>
    </div>
  </div>
  {{< bridge >}}
  <div class="step-triggers" aria-hidden="true">
    <span class="fragment br-t1">&nbsp;</span>
    <span class="fragment br-t2">&nbsp;</span>
    <span class="fragment br-t3">&nbsp;</span>
    <span class="fragment br-t4">&nbsp;</span>
  </div>
</div>

{{% note %}}
**0:31 – 0:32 · The bridge (4 clicks). Tell it like a story. Slow down.**
- "Imagine you own a bridge. A real one, over a wadi, somewhere very dusty."
- Click 1: "Every day the dust comes back. So every day you sweep it." Point at the week: all of it is cleaning.
- Click 2: "So the things you wanted to do stay as dashed lines. New lights. A second bridge. Someday."
- Click 3: "Now what if you build a tool that does the cleaning?" Let the machine finish its run. The week empties out.
- Click 4: "The dust didn't stop. It's still a desert. But now the tool cleans and you build." The lights go on. You move to the next bridge.
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="bridge" >}}

<div class="stage br-stage br is-done">
  <p class="t-lead in" style="max-width:none;">That’s <span class="br-eg">The Wizard</span> for me.</p>
  <h2 class="t-big"><span class="line"><span class="d2">What’s your <span class="mark" style="--md:1.1s;">bridge?</span></span></span></h2>
  {{< bridge tool="THE WIZARD" >}}
</div>

{{% note %}}
**0:54 · Land it. Then pause.**
- "That's The Wizard for me. Framework upgrades were our dust. Every month, every app. So we built the tool. Now my team spends that time on work that moves us forward."
- "What's your bridge? Whether at a company, in your studies, or for a local charity drowning in paper forms: build the tool for the dust, then build something new." Wait three seconds. Let them think.
- Then →: "The model will change."
{{% /note %}}

---

{{< slide class="amber" >}}

<div class="stage">
  <div class="split slot-split">
    <div class="slot-copy">
      <h2 class="t-big"><span class="line"><span>The model</span></span><span class="line"><span class="d1">will change.</span></span></h2>
      <h2 class="t-big"><span class="line"><span class="d4"><span class="mark" style="--md:1.2s;">You still</span></span></span><span class="line"><span class="d5"><span class="mark" style="--md:1.45s;">decide.</span></span></span></h2>
    </div>
    <div class="slot in d2" aria-hidden="true">
      <div class="slot-top"><i></i><span>MODEL OF THE MONTH</span><i></i></div>
      <div class="slot-win"><div class="slot-reel"><span>GPT</span><span>Claude</span><span>Gemini</span><span>Llama</span><span>DeepSeek</span><span>Mistral</span><span>Next one?</span><span>GPT</span></div></div>
      <div class="slot-label">WHO DECIDES</div>
      <div class="slot-win is-fixed"><span>YOU</span></div>
      <div class="slot-lever"><i></i></div>
    </div>
  </div>
</div>

{{% note %}}
**0:55 · The punch.** The reel keeps spinning through model names. The bottom window never changes. "Every month there's a new best model. That part isn't yours to control. This part is." Then →: "Five rules to take home."
{{% /note %}}

{{% /section %}}
