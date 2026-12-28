+++
outputs = ["Reveal"]
weight = 5
+++

{{% section %}}

{{< slide class="amber" >}}

{{< fw-pips step="2" >}}
{{< fw-chapter step="2" a="lina" say="Can AI build it now?" b="bot" say2="Yes! All of it!" goal="Decide before it types." >}}

{{% note %}}
**0:19 · Title: Plan (15 sec) · 2 clicks: the answer, then the word.**
- Everybody wants to skip to this moment. "Can AI build it now?" And AI always says yes.
- "Too fast. You decide first. That is the plan." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-pips step="2" >}}
<div class="stage s1 ai ai-4 fw-ide" data-play="600" data-step-fragments>
  <div class="ai-copy">
    <h2 class="t-big is-long fw-id-q">AI is stuck in a chat tab.</h2>
    <h2 class="t-big is-long fw-id-a" data-on="2">So let it in.</h2>
    <p class="t-lead" data-on="3">It sees your real files. It edits them. It asks you first.</p>
  </div>
  <div class="ai-scene" aria-hidden="true">
    {{< ai-room >}}
    <span class="ai-say is-bot" style="left:290px;top:226px;" data-on="1" data-off="2">I can’t see your files!</span>
    <span class="ai-say is-bot" style="left:290px;top:226px;" data-on="4" data-off="5">Can I edit README.md?</span>
    <span class="ai-say is-you" style="left:30px;top:540px;" data-on="5" data-off="6">Yes.</span>
    <span class="ai-say is-bot" style="left:290px;top:226px;" data-on="6" data-off="7">Can I run git diff?</span>
    <span class="ai-say is-you" style="left:30px;top:540px;" data-on="7" data-off="8">Yes.</span>
    <span class="ai-say is-bot" style="left:290px;top:226px;" data-on="8">Can I blink?</span>
    <span class="ai-say is-you" style="left:30px;top:540px;" data-on="9">...yes.</span>
  </div>
  {{< fw-clicks "2 3:1100" "4 5:1100" "6 7:1100" "8 9:1300" >}}
</div>

{{% note %}}
**0:19 · AI in your project (1 min) · 4 clicks.**
- The pain first: "Our folder is on the laptop. AI is in a chat tab, behind glass. You copy code out, you paste errors in."
- Click 1: the glass breaks. "We have a way back now, so it is safe to let it in." In your project it sees the files and the terminal. And it asks before it acts.
- Clicks 2, 3, 4: it asks, you say yes. "Can I blink?" is the laugh. The point: AI types, you check.
- Bridge: "Now it can touch everything. So what happens if we just say: build it?" ↓
{{% /note %}}

---

{{< fw-pips step="2" >}}
<div class="stage s1 fw fw-wish" data-play="900" data-step-fragments>
  <h2 class="t-big fw-h2 fw-qa" data-off="4"><span class="line"><span>Just say</span></span><span class="line"><span class="d1">“build it.”</span></span></h2>
  <h2 class="t-big fw-h2" data-on="4"><span class="line"><span>Plan before</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">you prompt.</span></span></span></h2>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="you" x="170" s="1.9" >}}{{< fw-who kind="bot" x="700" s="1.35" >}}
  <div class="fw-pile" aria-hidden="true"><span style="--x:0px;--y:0px;--r:-2deg;--w:0s;">Login</span><span style="--x:240px;--y:0px;--r:2deg;--w:0.16s;">Payments</span><span style="--x:540px;--y:0px;--r:-1deg;--w:0.32s;">A blog</span><span style="--x:60px;--y:-98px;--r:3deg;--w:0.52s;">Dark mode</span><span style="--x:390px;--y:-98px;--r:-3deg;--w:0.7s;">12 languages</span><span style="--x:10px;--y:-196px;--r:-4deg;--w:0.92s;">Live chat</span><span style="--x:300px;--y:-198px;--r:2deg;--w:1.1s;">Crypto</span><span style="--x:560px;--y:-200px;--r:5deg;--w:1.3s;">Cookies?</span><span style="--x:140px;--y:-294px;--r:4deg;--w:1.55s;">An AI chatbot</span><span style="--x:240px;--y:-392px;--r:-6deg;--w:1.85s;">A pizza menu</span></div>
  <div class="fw-spec" aria-hidden="true"><b>SPEC.md</b><span>What: one page of projects</span><span>Who: HTU students</span><span>Files: three</span><span>Card: project, role needed</span><span class="is-out">Not now: login</span></div>
  <span class="fw-say is-you" style="left:270px;top:520px;" aria-hidden="true" data-on="1" data-off="2">Build Partner Finder.</span>
  <span class="fw-say is-bot" style="left:640px;top:496px;" aria-hidden="true" data-on="2" data-off="3">Done!</span>
  <span class="fw-say is-you" style="left:260px;top:520px;" aria-hidden="true" data-on="3" data-off="4">...I wanted one page.</span>
  <span class="fw-say is-bot" style="left:640px;top:496px;" aria-hidden="true" data-on="5" data-off="6">What do we leave out?</span>
  <span class="fw-say is-you" style="left:210px;top:520px;" aria-hidden="true" data-on="6" data-off="7">Login. For now.</span>
  <span class="fw-say is-bot" style="left:640px;top:496px;" aria-hidden="true" data-on="7">Three files. Got it.</span>
  {{< fw-clicks "2" "3" "4 5:1900" "6 7:1700" >}}
</div>

{{% note %}}
**0:20 · Step 2, the pain (1 min) · 4 clicks.**
- "Build Partner Finder." Click 1: and AI does. All of it. Login, payments, twelve languages, and a pizza menu.
- Click 2: "I wanted one page." AI is not wrong here. You did not say what you wanted, so it guessed."
- Click 3: one small page called SPEC.md sweeps the pile away. "Plan before you prompt."
- Click 4: the most powerful line is the last one: what we do **not** build. ↓
{{% /note %}}

---

{{< slide class="amber" >}}

{{< fw-pips step="2" >}}
<div class="stage s1 fw fw-hand" data-play="900" data-step-fragments>
  <h2 class="t-big fw-h2 fw-qa" data-off="5"><span class="line"><span>Every new chat</span></span><span class="line"><span class="d1">starts from zero.</span></span></h2>
  <h2 class="t-big fw-h2" data-on="5"><span class="line"><span>The tool is</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">not the goal.</span></span></span></h2>
  <p class="fw-ho-end" data-on="5">AI forgets.<br><span class="s1-key">Your folder does not.</span></p>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="you" x="230" s="1.9" >}}
  <div class="fw-ho-bot is-a" aria-hidden="true"><svg viewBox="-110 -205 220 205"><g class="fw-body">{{< fw-robot >}}</g></svg><b>Antigravity</b></div>
  <div class="fw-ho-bot is-b" aria-hidden="true"><svg viewBox="-110 -205 220 205"><g class="fw-body">{{< fw-robot >}}</g></svg><b>Claude</b></div>
  <div class="fw-ho-spec" aria-hidden="true"><b>SPEC.md</b><i></i><i></i><i></i></div>
  <div class="fw-ho-note" aria-hidden="true"><b>AGENTS.md</b><span>Read SPEC.md first.</span></div>
  <span class="fw-say is-bot" style="left:1300px;top:474px;" aria-hidden="true" data-on="1" data-off="2">Plan is done. Bye!</span>
  <span class="fw-say is-bot" style="left:1300px;top:474px;" aria-hidden="true" data-on="3" data-off="4">Hi! What is this?</span>
  <span class="fw-say is-bot" style="left:1300px;top:474px;" aria-hidden="true" data-on="4" data-off="5">Oh, a note for me.</span>
  <span class="fw-say is-bot" style="left:1300px;top:474px;" aria-hidden="true" data-on="5">Got it. What’s next?</span>
  {{< fw-clicks "2 3:1400" "4" "5" >}}
</div>

{{% note %}}
**0:21 · The tool is not the goal (1 min) · 3 clicks.**
- Bridge from the plan: "Great, we have a plan. Then you close the chat."
- "I use Antigravity and Claude today. I also open a new session for each step. On purpose."
- Click 1, the pain: a new session knows nothing. "Hi! What is this?"
- Click 2: "So the plan cannot live in the chat. It lives in the folder, next to the code." `AGENTS.md` is the note on the door: both tools open it on their own. It points to `SPEC.md`, the plan. Git shows what is done.
- Click 3: it reads the note, takes the plan, and it knows. "AI forgets. Your folder does not. So the tool is not the goal."
- If someone asks: `AGENTS.md` is a known name that many AI tools look for. `SPEC.md` is just a name we chose, so the note has to point to it.
- Before class: Claude Code reads `AGENTS.md` from version 2.1.277, and only if there is no `CLAUDE.md` in the project folder or in a folder above it. If there is one, add the line `@AGENTS.md` to it.
- "So do not ask me which AI is the best. Ask if your plan is good enough for any of them. So let us write one." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live step="2" done="Planned." sum="SPEC.md is written. Any AI can follow it." title="Make it ask you first." do="Run the prompt. Answer it. Read the plan together." commit="Write the plan" >}}
=== ai
Help me write a short <b>SPEC.md</b> for a site called HTU Partner Finder.

<em>What:</em> one page where students post a project and find a partner
<em>Card:</em> project name, role needed, idea, your name, contact
<em>Can do:</em> see all projects, filter by role needed, post a project
<em>Stack:</em> plain HTML, CSS, and JavaScript. A database later.
<em>Files:</em> index.html, style.css, app.js
<em>Not now:</em> login, courses, editing

<u>Ask me 3 questions first. Do not write any code yet.</u>
Then add an <b>AGENTS.md</b> with two rules for any AI:
<u>read SPEC.md first, and ask before you add anything new.</u>
{{< /fw-live >}}

{{% note %}}
**0:22 · Step 2, live (4 min) · 1 click when you are back. Suggested tool: Antigravity.**
- Point at "Ask me 3 questions first". It changes everything: AI asks, you decide, and nothing gets built by accident.
- Two files come out. `SPEC.md` is the plan. `AGENTS.md` is the note on the door that they just saw.
- Let the room answer AI's three questions. Read the plan out loud. Commit and push. Then close this session, for real, in front of them.
- Bridge: "We have a plan, and nothing to click." →
{{% /note %}}

{{% /section %}}
