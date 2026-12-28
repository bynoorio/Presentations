+++
outputs = ["Reveal"]
weight = 7
+++

{{% section %}}

{{< slide class="amber" >}}

{{< fw-pips step="4" >}}
{{< fw-chapter step="4" a="lina" say="It works!" b="mom" say2="Is it supposed to look like that?" goal="Make them want to click." >}}

{{% note %}}
**12:05 · Title: Design (15 sec) · 2 clicks: the answer, then the word.**
- Lina is proud: "It works!" Then Mom looks at it. Give the room a second for this one.
- "Mom is right. People decide in one look. So what do you tell AI?" ↓
{{% /note %}}

---

{{< fw-pips step="4" >}}
<div class="stage s1 fw fw-pretty" data-play="900" data-step-fragments>
  <h2 class="t-big fw-h2"><span class="line"><span class="fw-pt-bad">“Make it prettier.”</span></span></h2>
  <p class="t-big fw-pt-good" data-on="4">Say what <span class="s1-key">you see.</span></p>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="you" x="170" s="1.9" >}}{{< fw-who kind="bot" x="820" s="1.35" >}}
  <div class="fw-mini in d2" aria-hidden="true"><div class="fw-mini-s"><strong>Partner Finder</strong><div class="fw-tabs"><a>All</a><a>Frontend</a><a>Backend</a><a>Design</a></div>{{< fw-tile >}}{{< fw-tile project="Bus Times" needs="frontend" by="Rania · Design" >}}<span class="fw-star" style="--x:20px;--y:60px;--i:0;">★</span><span class="fw-star" style="--x:300px;--y:20px;--i:1;">★</span><span class="fw-star" style="--x:330px;--y:330px;--i:2;">★</span><span class="fw-star" style="--x:10px;--y:520px;--i:3;">★</span><span class="fw-star" style="--x:210px;--y:600px;--i:4;">★</span></div></div>
  <span class="fw-say is-you" style="left:290px;top:520px;--t:-115px;" aria-hidden="true" data-on="1" data-off="2">It looks weird. Fix it.</span>
  <span class="fw-say is-bot" style="left:800px;top:496px;" aria-hidden="true" data-on="2" data-off="3">Say no more.</span>
  <span class="fw-say is-you" style="left:170px;top:520px;" aria-hidden="true" data-on="3" data-off="4">...</span>
  <span class="fw-say is-you is-long" style="left:360px;top:456px;--t:-182px;" aria-hidden="true" data-on="4">At 375px, the filters run off<br>the screen. Wrap them.</span>
  <span class="fw-say is-bot" style="left:830px;top:496px;" aria-hidden="true" data-on="5">Easy.</span>
  {{< fw-clicks "2 3:2300" "4 5:2200" >}}
</div>

{{% note %}}
**12:05 · Step 4, the pain (3 min) · 2 clicks.**
- "It looks weird. Fix it." Click 1: you get stars. You asked for vibes, you got vibes.
- Click 2: say **where** (375px), **what** (filters run off the screen), and **what you want** (wrap them).
- Do exactly this live, still in Antigravity: open DevTools, switch to phone size, find one real problem, describe it with numbers. ↓
{{% /note %}}

---

{{< fw-pips step="4" >}}
<div class="stage s1 fw fw-taste" data-play="" data-step-fragments>
  <h2 class="t-big fw-h2"><span class="line"><span>Taste is hard</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">to explain.</span></span></span></h2>
  <span class="fw-say is-you fw-qa" style="left:300px;top:546px;--t:-165px;" aria-hidden="true" data-off="1">Make it... you know. Nice.</span>
  <p class="fw-ts-p" data-on="1">A <b>skill</b> is a playbook.<br>An expert wrote it once.</p>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="you" x="130" s="1.7" >}}
  <svg class="fw-reader" viewBox="-110 -205 220 205" aria-hidden="true"><g class="fw-body">{{< fw-robot >}}</g></svg>
  <div class="fw-book" aria-hidden="true"><b>SKILL.md</b><span>frontend-design</span></div>
  <span class="fw-say is-bot" style="left:430px;top:510px;" aria-hidden="true" data-on="2" data-off="3">Who is this page for?</span>
  <span class="fw-say is-you" style="left:235px;top:546px;--t:-101px;" aria-hidden="true" data-on="4">Now I would click that.</span>
  {{< fw-site class="is-big" >}}
  {{< fw-clicks "1" "2" "3 4:2000" >}}
</div>

{{% note %}}
**12:08 · Skills (1 min) · 3 clicks.**
- The problem first: "We fixed a bug with exact words. But how do you say 'make it beautiful' in exact words?" Ask the room. Wait.
- Click 1: "You don't. A designer already did." A skill is one file, `SKILL.md`. The AI reads it before it works. This one is called `frontend-design`.
- Click 2: it asks before it draws.
- Click 3: watch the page: same four projects, same data. Now it is a university notice board, because that is where students look for people.
- "It is somebody's experience, in a file. You can write one too."
- Bridge: "So the skill knows design. Now, who do we give it to? I want to try another AI for this." ↓
{{% /note %}}

---

{{< slide class="amber" >}}

{{< fw-pips step="4" >}}
<div class="stage s1 fw fw-hand" data-play="900" data-step-fragments>
  <h2 class="t-big fw-h2 fw-qa" data-off="3"><span class="line"><span>Can another AI</span></span><span class="line"><span class="d1">take over?</span></span></h2>
  <h2 class="t-big fw-h2" data-on="3" data-off="6"><span class="line"><span>Every new chat</span></span><span class="line"><span class="d1">starts from zero.</span></span></h2>
  <h2 class="t-big fw-h2" data-on="6"><span class="line"><span>AI forgets.</span></span><span class="line"><span class="d1">Your folder <span class="mark" style="--md:0.7s;">does not.</span></span></span></h2>
  <p class="fw-ho-end" data-on="6">So any AI can take over.</p>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="you" x="230" s="1.9" >}}
  <div class="fw-ho-bot is-a" aria-hidden="true"><svg viewBox="-110 -205 220 205"><g class="fw-body">{{< fw-robot >}}</g></svg><b>Antigravity</b></div>
  <div class="fw-ho-bot is-b" aria-hidden="true"><svg viewBox="-110 -205 220 205"><g class="fw-body">{{< fw-robot >}}</g></svg><b>Claude</b></div>
  <div class="fw-ho-spec" aria-hidden="true"><b>SPEC.md</b><i></i><i></i><i></i></div>
  <div class="fw-ho-note" aria-hidden="true"><b>AGENTS.md</b><span>Read SPEC.md first.</span></div>
  <span class="fw-say is-bot" style="left:1300px;top:474px;" aria-hidden="true" data-on="1" data-off="2">My part is done. Bye!</span>
  <span class="fw-say is-bot" style="left:1300px;top:474px;" aria-hidden="true" data-on="3" data-off="4">Hi! What is this?</span>
  <span class="fw-say is-bot" style="left:1300px;top:474px;" aria-hidden="true" data-on="5" data-off="6">Oh, a note for me.</span>
  <span class="fw-say is-bot" style="left:1300px;top:474px;" aria-hidden="true" data-on="6">Got it. Let’s design.</span>
  <span class="fw-say is-you" style="left:330px;top:516px;--t:-96px;" aria-hidden="true" data-on="4" data-off="5">I’ll leave a note.</span>
  {{< fw-clicks "2 3:1400" "4" "5" "6" >}}
</div>

{{% note %}}
**12:09 · The note (1 min) · 4 clicks.** This is where we really switch tools.
- The question first: "Antigravity planned it and built it. For design I like another one, Claude. You may like a third one. Or your free messages are finished, and you have to switch. Can another AI take over in the middle of a project?"
- Click 1, the pain: "Hi! What is this?" A new chat knows nothing, in any tool. "The plan is right there in the folder. But nobody told it to look. In step 3 I had to say it myself."
- Click 2: "So I leave a note on the door, one time." That is `AGENTS.md`. One line of text: read `SPEC.md` first.
- Click 3: "Oh, a note for me." Wait for the laugh. Both tools open this file on their own, before you say anything.
- Click 4: it takes the plan, and it knows. "AI forgets. Your folder does not. So any AI can take over: this one, or the one that comes out next month."
- Say the difference once: "`SPEC.md` is about the project. `AGENTS.md` is for the AI."
- If someone asks: `AGENTS.md` is a known name that many AI tools look for. `SPEC.md` is just a name we chose, so the note has to point to it.
- Before class: Claude Code reads `AGENTS.md` from version 2.1.277, and only if there is no `CLAUDE.md` in the project folder or in a folder above it. If there is one, add the line `@AGENTS.md` to it.
- "So do not ask me which AI is the best. Ask if your folder is ready for any of them. Let us write the note." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live step="4" done="Designed." sum="Same projects. Now you would click." title="One note. One skill." do="New tool, new chat. See what it knows. Then vote." commit="Redesign it with a skill" >}}
=== terminal
<b>echo</b> <u>"Read SPEC.md first. Ask before you add anything new."</u> &gt; AGENTS.md
<b>npx</b> skills add anthropics/skills --skill <u>frontend-design</u>
=== ai
<u>What is this project, and who is it for? One sentence.</u>
=== ai
Use the <b>frontend-design</b> skill on this site.
<em>Who:</em> students who need a teammate before a deadline
<em>Keep:</em> the filters, the form, and every project card
<em>Change:</em> only index.html and style.css. app.js works, leave it.

<u>Describe 2 directions first, 2 lines each. I pick one. Then you build it.</u>
{{< /fw-live >}}

{{% note %}}
**12:10 · Step 4, live (7 min) · 1 click when you are back. Suggested tool: Claude, new session.**
- Type the note first. It is one line, and that is the whole file. Then install the skill, and only then open Claude in the folder, so it finds both.
- Now the test. Ask only: "What is this project, and who is it for?" You did not name any file. If it answers with Partner Finder and HTU students, the note worked. Let the room enjoy it. If it does not, say "Read AGENTS.md" and go on.
- The last version is already committed, so there is nothing to be afraid of. Say that out loud.
- Install the skill. It needs Node.js, and it asks which AI tool gets it: pick the one you use for this step, or both. Open `SKILL.md` and read three lines with the room. It is plain English. That surprises people.
- It will probably ask before it adds web fonts. That is the note working: "Ask before you add anything new." Point at it. Then answer everything in one message: "Direction 1. Fonts are fine. Keep the text."
- Let the room vote on the direction. Building it takes about two minutes. Then compare: old in one tab, new in the other.
- The result is different every time, and it will not look like the slide. If it is worse, `git restore .` and keep the old one. That is a good lesson too.
- Bridge: "Now people want to post here. So, will their post still be here tomorrow?" →
{{% /note %}}

{{% /section %}}
