+++
outputs = ["Reveal"]
weight = 4
+++

{{% section %}}

{{< slide class="navy" >}}

<div class="stage s1 fw fw-chat" data-play="900 2300 7200">
  <h2 class="t-big fw-h"><span class="line"><span>The night before</span></span><span class="line"><span class="d1">the project is due.</span></span></h2>
  <p class="fw-chat-a" data-on="3">Lina needs a partner.<br><span class="s1-key">Nobody saw it.</span></p>
  <div class="fw-unread" aria-hidden="true" data-on="2"><b data-counts="1:1 2:120 3:214" data-from="0">1</b><span>unread</span></div>
  <div class="fw-gp in d2" aria-hidden="true">
    <div class="fw-gp-top"><i>W</i><b>Web Dev · Section 2</b></div>
    <div class="fw-gp-body"><div class="fw-gp-flow">
      <p class="is-lina" data-on="1"><b>Lina</b>Anyone need a partner? I do frontend!</p>
      <p style="--i:0;"><b>Yousef</b>Is the lecture cancelled?</p>
      <p style="--i:1;"><b>Sara</b>slides pls</p>
      <p style="--i:2;"><b>Ahmad</b>+1</p>
      <p style="--i:3;"><b>Dana</b>+1</p>
      <p style="--i:4;"><b>Sami</b>who has the slides</p>
      <p style="--i:5;"><b>Yousef</b>+1</p>
      <p style="--i:6;"><b>Rania</b>Wrong group sorry</p>
      <p style="--i:7;"><b>Ahmad</b>is it due tomorrow???</p>
      <p style="--i:8;"><b>Dana</b>WHAT is due tomorrow</p>
      <p style="--i:9;"><b>Sami</b>+1</p>
      <p style="--i:10;"><b>Omar</b>+1</p>
    </div></div>
  </div>
</div>

{{% note %}}
**0:14 · The problem (1 min, plays itself, about 7 seconds).**
- Everybody here is in this group. Lina asks for a partner. Then the flood starts, and her message is gone.
- "Omar does backend. Omar is in this group. Omar wrote +1." They never find each other.
- "That is a real problem. It is small, it is yours, and it fits on one page. That is what a first project should look like." ↓
{{% /note %}}

---

{{< slide class="amber" >}}

<div class="stage s1 fw fw-reveal" data-play="700 2900 4300">
  <h2 class="t-big fw-h"><span class="line"><span>So we</span></span><span class="line"><span class="d1">build <span class="mark" style="--md:0.7s;">this.</span></span></span></h2>
  <p class="t-lead fw-reveal-p in d3">HTU Partner Finder.<br>Post a card. Find a partner.</p>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="lina" x="330" s="1.9" >}}
  {{< fw-site class="is-big" >}}
  <span class="fw-say is-you" style="left:330px;top:526px;" aria-hidden="true" data-on="3">Omar! There you are.</span>
</div>

{{% note %}}
**0:15 · The project (1 min, plays itself).**
- Four cards. One click on "Backend". There is Omar.
- "One page, one table, no login. We build this together, right now, and you will post your own card before one o'clock."
- Login and courses are not in today's version. On purpose. They are your mission at the end. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage s1 fw fw-map" data-play="900 2100 3300 4500 5700">
  <h2 class="t-big fw-h"><span class="line"><span>One card. <span class="mark" style="--md:0.7s;">Five steps.</span></span></span></h2>
  <span class="fw-floor" aria-hidden="true"></span>
  <ol class="fw-stops">
    <li data-on="1">{{< fw-tile name="Lina" role="Frontend" idea="Needs a backend partner." class="is-sketch" >}}<b>Plan</b><span>An idea on paper.</span></li>
    <li data-on="2">{{< fw-tile name="Lina" role="Frontend" idea="Needs a backend partner." >}}<b>Design</b><span>Looks real. Is fake.</span></li>
    <li data-on="3">{{< fw-tile name="Lina" role="Frontend" idea="Needs a backend partner." class="is-row" >}}<b>Save</b><span>A row in a database.</span></li>
    <li data-on="4">{{< fw-tile name="Lina" role="Frontend" idea="Needs a backend partner." class="is-locked" >}}<b>Lock</b><span>Nobody can delete it.</span></li>
    <li data-on="5">{{< fw-tile name="Lina" role="Frontend" idea="Needs a backend partner." class="is-live" >}}<b>Ship</b><span>On every phone.</span></li>
  </ol>
  {{< fw-who kind="bot" x="150" s="0.62" class="fw-walker" >}}
</div>

{{% note %}}
**0:16 · The map (45 sec, plays itself).**
- Follow one card. It starts as an idea and ends on every phone. Five steps, and a Git commit every time something works.
- The rhythm: one slide with the idea, one slide with the exact text to type, then we do it live.
- "If you fall behind, relax. Everything is on the slides." ↓
{{% /note %}}

---

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip"></span><span class="pip"></span><span class="pip"></span><span class="pip"></span><span class="pips-label"><b>step 1 · plan</b></span></div>
<div class="stage s1 fw fw-wish" data-play="900 2300 5600" data-step-fragments>
  <h2 class="t-big fw-h2"><span class="line"><span>Plan before</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">you prompt.</span></span></span></h2>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="you" x="170" s="1.9" >}}{{< fw-who kind="bot" x="700" s="1.35" >}}
  <div class="fw-pile" aria-hidden="true"><span style="--x:0px;--y:0px;--r:-2deg;--w:0s;">Login</span><span style="--x:240px;--y:0px;--r:2deg;--w:0.16s;">Payments</span><span style="--x:540px;--y:0px;--r:-1deg;--w:0.32s;">A blog</span><span style="--x:60px;--y:-98px;--r:3deg;--w:0.52s;">Dark mode</span><span style="--x:390px;--y:-98px;--r:-3deg;--w:0.7s;">12 languages</span><span style="--x:10px;--y:-196px;--r:-4deg;--w:0.92s;">Live chat</span><span style="--x:300px;--y:-198px;--r:2deg;--w:1.1s;">Crypto</span><span style="--x:560px;--y:-200px;--r:5deg;--w:1.3s;">Cookies?</span><span style="--x:140px;--y:-294px;--r:4deg;--w:1.55s;">An AI chatbot</span><span style="--x:240px;--y:-392px;--r:-6deg;--w:1.85s;">A pizza menu</span></div>
  <div class="fw-spec" aria-hidden="true"><b>SPEC.md</b><span>What: one page of partner cards</span><span>Who: HTU students</span><span>Files: three</span><span>Data: name, role, idea, contact</span><span class="is-out">Not now: login</span></div>
  <span class="fw-say is-you" style="left:270px;top:520px;" aria-hidden="true" data-on="1" data-off="2">Build me a website.</span>
  <span class="fw-say is-bot" style="left:640px;top:496px;" aria-hidden="true" data-on="2" data-off="3">Done!</span>
  <span class="fw-say is-you" style="left:260px;top:520px;" aria-hidden="true" data-on="3" data-off="4">...I wanted one page.</span>
  <span class="fw-say is-bot" style="left:640px;top:496px;" aria-hidden="true" data-on="5" data-off="6">What do we leave out?</span>
  <span class="fw-say is-you" style="left:210px;top:520px;" aria-hidden="true" data-on="6" data-off="7">Login. For now.</span>
  <span class="fw-say is-bot" style="left:640px;top:496px;" aria-hidden="true" data-on="7">Three files. Got it.</span>
  <span class="step-triggers" aria-hidden="true"><span class="fragment" data-step="4" data-then="5:1900 6:3700 7:5300">&nbsp;</span></span>
</div>

{{% note %}}
**0:17 · Step 1, the idea (1 min) · 1 click.**
- "Build me a website." And AI does. All of it. Login, payments, twelve languages, and a pizza menu.
- "AI is not wrong here. You did not say what you wanted, so it guessed."
- Click: one small page called SPEC.md sweeps the pile away. The most powerful line is the last one: what we do **not** build. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live file="prompt" title="Make it ask you first." do="Run the prompt. Answer it. Read the spec together." commit="Write the plan" >}}
Help me write a short <b>SPEC.md</b> for a site called HTU Partner Finder.

<em>What:</em>    one page where students find a project partner
<em>Stack:</em>   plain HTML, CSS, and JavaScript, plus Supabase later
<em>Files:</em>   index.html, style.css, app.js
<em>Card:</em>    name, role, skills, idea, contact
<em>Can do:</em>  see all cards, filter by role, post a card
<em>Not now:</em> login, courses, editing

<u>Ask me 3 questions first.</u>
<u>Do not write any code yet.</u>
{{< /fw-live >}}

{{% note %}}
**0:18 · Step 1, live (5 min).**
- Point at the last two lines. They change everything: AI asks, you decide, and nothing gets built by accident.
- Switch to the editor. Run it. Let the room answer AI's three questions. Read the spec out loud.
- `git init`, then the first commit. ↓
{{% /note %}}

---

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip"></span><span class="pip"></span><span class="pip"></span><span class="pips-label"><b>step 2 · design</b></span></div>
<div class="stage s1 fw fw-three" data-play="900 2900 4900 6300">
  <h2 class="t-big fw-h2"><span class="line"><span>Three files.</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">Three jobs.</span></span></span></h2>
  <dl class="fw-files">
    <div><dt>index.html</dt><dd>The bones.</dd></div>
    <div><dt>style.css</dt><dd>The looks.</dd></div>
    <div><dt>app.js</dt><dd>The brain.</dd></div>
  </dl>
  {{< fw-site class="is-big" >}}
</div>

{{% note %}}
**0:23 · Step 2, the idea (45 sec, plays itself).**
- Only HTML: ugly, but everything is there. CSS lands: now it looks real. JavaScript: now it answers when you click.
- "When something breaks, ask which of the three it is. That one question saves you an hour."
- The cards are fake. Lina is just text in `app.js`. We design first with fake data, so a design bug never looks like a database bug. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live file="prompt" title="Fake the data first." do="Build it. Open it. Click every filter." commit="Build the page with fake cards" >}}
Follow <b>SPEC.md</b>. Build version 1 with 4 fake cards in an array.

<em>index.html</em>  the page, the filters, and the post form
<em>style.css</em>   clean cards, phone first
<em>app.js</em>      show cards, filter by role, add a card

Rules:
- plain script tags, no frameworks, no build step
- small functions with clear names
- <u>never put user text in innerHTML</u>

Then tell me what each file does, in one line each.
{{< /fw-live >}}

{{% note %}}
**0:24 · Step 2, live (8 min).**
- Generate, open in the browser, click the filters, add a card.
- Read `app.js` with the room. Pick one function and ask a student to explain it.
- The `innerHTML` rule matters today: in one hour a whole room will type into this form, and someone will try `<script>`. ↓
{{% /note %}}

---

<div class="stage s1 fw fw-pretty" data-play="900 2300 4600" data-step-fragments>
  <h2 class="t-big fw-h"><span class="line"><span class="fw-pt-bad">“Make it prettier.”</span></span></h2>
  <p class="t-big fw-pt-good" data-on="4">Say what <span class="s1-key">you see.</span></p>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="you" x="170" s="1.9" >}}{{< fw-who kind="bot" x="820" s="1.35" >}}
  <div class="fw-mini in d2" aria-hidden="true"><div class="fw-mini-s"><strong>Partner Finder</strong><div class="fw-tabs"><a>All</a><a>Frontend</a><a>Backend</a><a>Design</a></div>{{< fw-tile name="Lina" role="Frontend" idea="Needs a backend partner." >}}{{< fw-tile name="Omar" role="Backend" idea="PHP and SQL. Needs a UI person." >}}<span class="fw-star" style="--x:20px;--y:60px;--i:0;">★</span><span class="fw-star" style="--x:300px;--y:20px;--i:1;">★</span><span class="fw-star" style="--x:330px;--y:330px;--i:2;">★</span><span class="fw-star" style="--x:10px;--y:520px;--i:3;">★</span><span class="fw-star" style="--x:210px;--y:600px;--i:4;">★</span></div></div>
  <span class="fw-say is-you" style="left:290px;top:520px;" aria-hidden="true" data-on="1" data-off="2">It looks weird. Fix it.</span>
  <span class="fw-say is-bot" style="left:800px;top:496px;" aria-hidden="true" data-on="2" data-off="3">Say no more.</span>
  <span class="fw-say is-you" style="left:170px;top:520px;" aria-hidden="true" data-on="3" data-off="4">...</span>
  <span class="fw-say is-you is-long" style="left:360px;top:420px;" aria-hidden="true" data-on="4">At 375px, the filters run off<br>the screen. Wrap them.</span>
  <span class="fw-say is-bot" style="left:830px;top:496px;" aria-hidden="true" data-on="5">Easy.</span>
  <span class="step-triggers" aria-hidden="true"><span class="fragment" data-step="4" data-then="5:2200">&nbsp;</span></span>
</div>

{{% note %}}
**0:32 · Talk to AI like an engineer (2 min) · 1 click.**
- "It looks weird. Fix it." You get stars. You asked for vibes, you got vibes.
- Click: say **where** (375px), **what** (filters run off the screen), and **what you want** (wrap them).
- Do exactly this live: open DevTools, switch to phone size, find one real problem, describe it with numbers. Commit. ↓
{{% /note %}}

---

<div class="stage s1 fw fw-taste" data-play="1000 2700 4500 6600">
  <h2 class="t-big fw-h"><span class="line"><span>Round two.</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">Give it taste.</span></span></span></h2>
  <p class="fw-ts-p in d3">A skill is a playbook.<br>A designer wrote it once.</p>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="you" x="130" s="1.7" >}}
  <svg class="fw-reader" viewBox="-110 -205 220 205" aria-hidden="true"><g class="fw-body">{{< fw-robot >}}</g></svg>
  <div class="fw-book" aria-hidden="true"><b>SKILL.md</b><span>frontend-design</span></div>
  <span class="fw-say is-bot" style="left:430px;top:510px;" aria-hidden="true" data-on="2" data-off="3">Who is this page for?</span>
  <span class="fw-say is-you" style="left:235px;top:546px;" aria-hidden="true" data-on="4">Now I would click that.</span>
  {{< fw-site class="is-big" >}}
</div>

{{% note %}}
**0:34 · Round two (45 sec, plays itself).**
- "We fixed a bug with exact words. But how do you say 'make it beautiful' in exact words? You don't. A designer already did."
- A skill is one file, `SKILL.md`. The AI reads it before it works. This one is called `frontend-design`. It tells the AI to start from who the page is for, and to avoid the look every AI page has.
- Watch the page: same four cards, same data. It turned into a real university notice board, because that is where students look for people.
- "This is not magic. It is somebody's experience, in a file. You can write one too: how your team names things, how you test." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live file="terminal, then prompt" title="Hand it the playbook." do="Install it. Pick a direction. Compare the two." commit="Redesign it with a skill" >}}
<b>npx</b> skills add anthropics/skills --skill <u>frontend-design</u>

Use the <b>frontend-design</b> skill on HTU Partner Finder.

<em>Who:</em>   students who need a teammate before a deadline
<em>Keep:</em>  the filters, the form, and every card
<em>Touch:</em> index.html and style.css only

<u>Describe 2 directions first, in words.</u>
<u>I pick one. Then you build it.</u>
{{< /fw-live >}}

{{% note %}}
**0:35 · Round two, live (4 min).**
- Round one is already committed, so there is nothing to be afraid of. Say that out loud: this is why we commit.
- Install the skill (it needs Node.js). Open `SKILL.md` and read three lines with the room. It is plain English. That surprises people. The installer says "review skills before use", and it is right: a skill tells your AI what to do, so read it like you read code.
- Let the room vote on the direction. Then compare: round one in one tab, round two in the other.
- The result is different every time, and it will not look like the slide. That is fine. If it is worse, `git restore .` and keep round one. That is a good lesson too.
- **Running late?** Skip the live part. The slide before this one already made the point. ↓
{{% /note %}}

---

{{< slide class="amber" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip"></span><span class="pip"></span><span class="pips-label"><b>step 3 · save</b></span></div>
<div class="stage s1 fw fw-refresh" data-play="1300 2300 3400" data-step-fragments>
  <h2 class="t-big fw-h2"><span class="line"><span>Now press</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">refresh.</span></span></span></h2>
  <p class="fw-rf-p" data-on="4">Memory forgets.<br>A database does not.</p>
  {{< fw-site class="is-big" >}}
  <span class="fw-say is-you" style="left:400px;top:560px;" aria-hidden="true" data-on="3" data-off="4">Where is Lina?!</span>
  {{< fw-who kind="you" x="400" s="1.9" class="fw-rf-you" >}}
  <svg class="fw-drum" viewBox="0 0 360 330" aria-hidden="true"><path class="fw-dr-b" d="M10 60V270A170 50 0 0 0 350 270V60Z"/><path class="fw-dr-l" d="M10 130A170 50 0 0 0 350 130M10 200A170 50 0 0 0 350 200"/><ellipse class="fw-dr-t" cx="180" cy="60" rx="170" ry="50"/><text x="180" y="226" text-anchor="middle">listings</text></svg>
  <span class="step-triggers" aria-hidden="true"><span class="fragment" data-step="4" data-then="5:1700 6:3000">&nbsp;</span></span>
</div>

{{% note %}}
**0:39 · Step 3, the idea (1 min) · 1 click.** Do it live first if you can: add a card, press refresh, watch it disappear.
- "Where is Lina?!" The cards lived in the memory of one tab. Refresh wipes it.
- Click: a database comes up. The cards become rows. Refresh again. They are back.
- "That is the whole reason databases exist. Not for the exam." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live file="schema.sql" size="is-dense" title="The same SQL you know." do="Run it in Supabase. Look at the empty table." >}}
<b>CREATE TABLE</b> listings (
  id         <em>BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY</em>,
  name       <em>TEXT NOT NULL CHECK</em> (char_length(name) <b>BETWEEN</b> 2 <b>AND</b> 60),
  role       <em>TEXT NOT NULL CHECK</em> (role <b>IN</b> (<u>'Frontend'</u>, <u>'Backend'</u>, <u>'Full-Stack'</u>, <u>'Design'</u>)),
  skills     <em>TEXT NOT NULL CHECK</em> (char_length(skills) &lt;= 120),
  idea       <em>TEXT NOT NULL CHECK</em> (char_length(idea) &lt;= 240),
  contact    <em>TEXT NOT NULL CHECK</em> (char_length(contact) &lt;= 80),
  created_at <em>TIMESTAMPTZ NOT NULL DEFAULT now()</em>
);

<i>-- so the website can use the table</i>
<b>GRANT ALL ON</b> listings <b>TO</b> anon;
{{< /fw-live >}}

{{% note %}}
**0:40 · Step 3, live, part 1 (5 min).**
- They know this SQL. Only `IDENTITY` is new: it is `AUTO_INCREMENT`.
- The `CHECK` rules live in the database, so nobody can skip them from the browser.
- Read the last line quickly and move on: "AI added this so the page can use the table. Fine." **Do not explain it.** It is the plot twist in step 4.
- Setup: in the Supabase project, automatic RLS for new tables must be **off**, or the twist will not work. If the SQL Editor warns about Row Level Security, run it anyway. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live file="prompt" title="Now connect the page." do="Post a card. Find the row in the Table Editor." commit="Save cards in Supabase" >}}
Replace the fake cards in <b>app.js</b> with my Supabase table <b>listings</b>.

- load supabase-js v2 from the CDN with a plain script tag
- const db = supabase.createClient(<u>MY_URL</u>, <u>MY_PUBLISHABLE_KEY</u>)
- on page load: select all cards, newest first
- on post: insert the card, then show it
- if Supabase returns an error, <u>show the message on the page</u>

Change only app.js and the script tags.
Show me the diff before you apply it.
{{< /fw-live >}}

{{% note %}}
**0:45 · Step 3, live, part 2 (6 min).**
- Post a card on the page, then open the Table Editor. There it is: a real row in a real database. Let that moment breathe.
- Press refresh. It is still there. Callback to Lina.
- Keep `const db` in a plain script. In step 4 you will type `db` in the Console, and that does not work with `type="module"`. ↓
{{% /note %}}

---

<div class="stage s1 fw fw-net" data-play="700 1700 2900 4100 5300 6500">
  <h2 class="t-big fw-h"><span class="line"><span>Broken?</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">Read the reply.</span></span></span></h2>
  <div class="fw-tab in d2"><div class="fw-tab-top"><span>Elements</span><span>Console</span><b>Network</b></div>
    <div class="fw-tab-r" data-on="2"><code>POST listings</code><b class="is-ok">201</b><span>Saved.</span></div>
    <div class="fw-tab-r" data-on="4"><code>POST listings</code><b>400</b><span>You sent something wrong.</span></div>
    <div class="fw-tab-r" data-on="6"><code>POST listings</code><b>401</b><span>You are not allowed.</span></div>
  </div>
  <span class="fw-floor" aria-hidden="true"></span>
  <div class="fw-box is-page" aria-hidden="true">Your page</div><div class="fw-box is-db" aria-hidden="true">Database</div>
  <div class="fw-runner" aria-hidden="true"><svg viewBox="-110 -205 220 205"><g class="fw-body">{{< fw-robot >}}</g></svg><em class="is-req">{ name: "Lina" }</em><em class="is-ok" data-on="2" data-off="3">201</em><em class="is-no" data-on="4" data-off="5">400</em><em class="is-no" data-on="6">401</em></div>
</div>

{{% note %}}
**0:51 · Read the reply (2 min, plays itself, about 7 seconds).**
- The page sends a request. The database always answers with a number. Most people never look.
- 201: saved. 400: you sent something wrong. 401: you are not allowed. (404 usually means a typo in the table name.)
- Live: open Network, post a card, click the request, show Status, Payload, Response.
- "Paste the number and the message into AI. Not 'it does not work'. This works in PHP too." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip"></span><span class="pips-label"><b>step 4 · lock</b></span></div>
<div class="stage s1 fw fw-hack" data-play="900 2700 4700 7200 8600">
  <h2 class="t-big fw-h2"><span class="line"><span>This is Sami.</span></span><span class="line"><span class="d1">Sami is <span class="mark" style="--md:0.7s;">bored.</span></span></span></h2>
  <p class="fw-hk-end" data-on="5">One line.<br>Every card is gone.</p>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="sami" x="150" s="2" >}}
  <div class="fw-con" aria-hidden="true" data-on="2"><b>Console</b><code><span style="--n:29;">&gt; await db.from("listings")</span><span style="--n:28;--l:1s;">&nbsp;&nbsp;&nbsp;&nbsp;.delete().gt("id", 0)</span></code></div>
  <span class="fw-say" style="left:300px;top:500px;" aria-hidden="true" data-on="1" data-off="2">What does F12 do?</span>
  <span class="fw-say" style="left:150px;top:500px;" aria-hidden="true" data-on="4">Oops.</span>
  {{< fw-site class="is-big" >}}
</div>

{{% note %}}
**0:53 · The plot twist (1 min, plays itself, about 9 seconds).**
- Say nothing at first. Let them watch Sami type.
- "Sami is not a hacker. Sami is bored. One line in the Console, and every card in the room is gone."
- Then do it for real, live: run the same line in **your** Console. Refresh. Empty. Wait for the reaction.
- "Our site works perfectly. And anyone in this room can destroy it." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage s1 fw fw-line" data-play="1500 3100 4900">
  <p class="fw-ln-q in">Who let Sami in? Look at step 3.</p>
  <h2 class="fw-ln-c"><span class="line"><span>GRANT <span class="fw-hot" data-lit="1">ALL</span> ON listings</span></span><span class="line"><span class="d1">TO <span class="fw-hot" data-lit="2">anon</span>;</span></span></h2>
  <div class="fw-ln-notes"><p data-on="1"><b>ALL</b>Read. Post. Edit. Delete.</p><p data-on="2"><b>anon</b>Everyone on the internet.</p></div>
  <p class="t-big fw-ln-end" data-on="3">It worked. <span class="s1-key">So nobody read it.</span></p>
</div>

{{% note %}}
**0:55 · Remember this line? (1 min, plays itself.)** The most important slide of the day. Slow down.
- "AI wrote it. I read it out loud to you. I even said 'fine'. And nobody stopped me."
- ALL means read, post, edit, delete. `anon` means everyone on the internet.
- "The dangerous code is not the code that breaks. It is the code that works." Pause. ↓
{{% /note %}}

---

{{< slide class="amber" >}}

<div class="stage s1 fw fw-keys" data-play="1000 2600">
  <h2 class="t-big fw-h"><span class="line"><span>Two keys. <span class="mark" style="--md:0.7s;">One is public.</span></span></span></h2>
  <div class="fw-key is-pub in d2">
    <svg viewBox="0 0 300 220" aria-hidden="true"><rect class="fw-bell-p" x="90" y="10" width="120" height="200" rx="26"/><circle class="fw-bell-r" cx="150" cy="110" r="40"/><circle class="fw-bell" cx="150" cy="110" r="28"/><path class="fw-ding" d="M40 70Q14 110 40 150M260 70Q286 110 260 150"/></svg>
    <h3>The doorbell</h3><code>sb_publishable_...</code><p>Anyone can press it. Fine in <code>app.js</code>, if the door has a lock.</p>
  </div>
  <div class="fw-key is-sec in d3">
    <svg viewBox="0 0 300 220" aria-hidden="true"><g class="fw-mk"><circle cx="78" cy="110" r="48"/><path d="M126 110H280M238 110V156M274 110V146"/></g></svg>
    <h3>The master key</h3><code>sb_secret_...</code><p>Opens every door. Skips every rule. Never in the page. Never on GitHub.</p>
  </div>
</div>

{{% note %}}
**0:56 · Two keys (2 min, plays itself).**
- "Did I leak my key? It is right there in `app.js`." Yes, and that one is made to be public.
- Publishable key: a doorbell. Everyone can press it. What happens next depends on the lock.
- Secret key: the master key. It skips every rule. If it ever lands on GitHub, rotate it right away.
- (Older tutorials call them `anon` and `service_role`. Same idea.) ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live file="lock.sql" size="is-dense" title="Lock the door." do="Run it. Then try Sami’s line again." commit="Lock the listings table" >}}
<i>-- 1. Take everything back</i>
<b>REVOKE ALL ON</b> listings <b>FROM</b> anon;

<i>-- 2. Give only what the page needs</i>
<b>GRANT SELECT, INSERT ON</b> listings <b>TO</b> anon;

<i>-- 3. Row Level Security: a guard who checks every row</i>
<b>ALTER TABLE</b> listings <b>ENABLE ROW LEVEL SECURITY</b>;

<b>CREATE POLICY</b> <u>"anyone can read"</u> <b>ON</b> listings <b>FOR SELECT TO</b> anon <b>USING</b> (true);
<b>CREATE POLICY</b> <u>"anyone can post"</u> <b>ON</b> listings <b>FOR INSERT TO</b> anon <b>WITH CHECK</b> (true);

<i>-- No rule for UPDATE or DELETE. So nobody can.</i>
{{< /fw-live >}}

{{% note %}}
**0:58 · Step 4, live (6 min).**
- Two locks. `GRANT` decides which actions exist. The policy decides which rows. Once the guard is on, everything is closed until a policy opens it.
- Post a few cards again. Then run Sami's line again: `permission denied for table listings`, a 401 in Network.
- Ask: "Where is the rule against deleting?" There is none. Closed is the default. ↓
{{% /note %}}

---

<div class="stage s1 fw fw-guard" data-play="900 2100 3300 4500 6100">
  <h2 class="t-big fw-h"><span class="line"><span>The database</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">says no.</span></span></span></h2>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="you" x="110" s="1.6" >}}{{< fw-who kind="sami" x="300" s="1.6" >}}
  <span class="fw-req is-1" aria-hidden="true">READ</span><span class="fw-req is-2" aria-hidden="true">POST</span><span class="fw-req is-3" aria-hidden="true">DELETE</span>
  <svg class="fw-guardbot" viewBox="-130 -205 290 205" aria-hidden="true"><g class="fw-body">{{< fw-robot >}}<g class="fw-shield"><path d="M96-128Q122-108 150-110V-62Q150-26 96-6Q42-26 42-62V-110Q70-108 96-128Z"/><path class="fw-shl" d="M80-62V-76A16 16 0 0 1 112-76V-62"/><rect x="74" y="-64" width="44" height="34" rx="6"/></g></g></svg>
  <svg class="fw-drum" viewBox="0 0 360 330" aria-hidden="true"><path class="fw-dr-b" d="M10 60V270A170 50 0 0 0 350 270V60Z"/><path class="fw-dr-l" d="M10 130A170 50 0 0 0 350 130M10 200A170 50 0 0 0 350 200"/><ellipse class="fw-dr-t" cx="180" cy="60" rx="170" ry="50"/><text x="180" y="226" text-anchor="middle">listings</text></svg>
  <span class="fw-say is-bot" style="left:960px;top:466px;" aria-hidden="true" data-on="1" data-off="2">Read? Sure.</span>
  <span class="fw-say is-bot" style="left:960px;top:466px;" aria-hidden="true" data-on="2" data-off="3">Post? Welcome.</span>
  <span class="fw-say is-no" style="left:960px;top:466px;" aria-hidden="true" data-on="4">Delete? No.</span>
  <span class="fw-say" style="left:300px;top:540px;" aria-hidden="true" data-on="5">Fine. I will post a card.</span>
</div>

{{% note %}}
**1:04 · The database says no (45 sec, plays itself).**
- Read passes. Post passes. Delete bounces off the shield.
- "We did not hide the button. We did not ask Sami to be nice. The **database** says no. Security that lives in the browser is a suggestion."
- Sami posts a card. Everybody is happy. ↓
{{% /note %}}

---

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pips-label"><b>step 5 · ship</b></span></div>
<div class="stage s1 fw fw-home is-day" data-play="1100 2300 3700 4900 6100">
  <h2 class="t-big fw-h2"><span class="line"><span>Now open</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">the door.</span></span></span></h2>
  <div class="fw-count" data-on="2"><b data-counts="2:1 3:2 4:3 5:64" data-from="1">64</b><span>visitors.<br>And counting.</span></div>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-house open="true" >}}
  {{< fw-tile name="Lina" role="Frontend" idea="Needs a backend partner." class="fw-out" >}}
  {{< fw-who kind="mom" x="900" s="1.7" >}}{{< fw-who kind="omar" x="1170" s="1.7" >}}{{< fw-who kind="boss" x="1450" s="1.7" >}}
  <span class="fw-say" style="left:900px;top:560px;" aria-hidden="true" data-on="3">So pretty!</span>
  <span class="fw-say" style="left:1190px;top:470px;" aria-hidden="true" data-on="4">Hey, I do backend!</span>
  <span class="fw-say" style="left:1450px;top:560px;" aria-hidden="true" data-on="5">Who built this?</span>
</div>

{{% note %}}
**1:05 · Step 5, the idea (45 sec, plays itself).** The house from the beginning.
- "Same house. Same people outside." The door opens and the card walks out.
- Mom sees it. Omar sees it: "Hey, I do backend!" Lina has a partner. The recruiter asks who built it.
- "Nothing about the code changed. Only the address." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live file="terminal" title="Ship it." do="Push. Turn on Pages. Wait one minute." >}}
<b>git</b> add .
<b>git</b> commit -m <u>"Open the door"</u>

<i># a new, empty, public repo on GitHub</i>
<b>git</b> remote add origin https://github.com/<u>YOU</u>/partner-finder.git
<b>git</b> push -u origin main

<i># On GitHub: Settings, then Pages</i>
<i># Deploy from a branch: main, / (root), Save</i>

<i># One minute later, on any phone in the world:</i>
<em>https://YOU.github.io/partner-finder/</em>
{{< /fw-live >}}

{{% note %}}
**1:06 · Step 5, live (5 min).**
- Before you push, check together: is `sb_secret_` anywhere in the code? Search for it live.
- Push, open Settings, then Pages. While it builds, walk through the six commits.
- If the campus Wi-Fi stalls, switch to the backup repo that is already live. →
{{% /note %}}

{{% /section %}}
