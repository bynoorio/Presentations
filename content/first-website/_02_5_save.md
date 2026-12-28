+++
outputs = ["Reveal"]
weight = 8
+++

{{% section %}}

{{< slide class="amber" >}}

{{< fw-pips step="5" >}}
{{< fw-chapter step="5" a="lina" say="Will it be here tomorrow?" b="bot" say2="Define tomorrow." goal="Make it remember." >}}

{{% note %}}
**12:17 · Title: Save (15 sec) · 2 clicks: the answer, then the word.**
- "I posted my project. Will it be here tomorrow?" AI answers: "Define tomorrow." That is a bad sign. Do not explain it. Let the refresh do it. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-pips step="5" >}}
<div class="stage s1 fw fw-refresh is-board" data-play="" data-step-fragments>
  <h2 class="t-big fw-h2"><span class="line"><span>Post it. Now</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">refresh.</span></span></span></h2>
  <p class="fw-rf-p" data-on="4">Browser: only you.<br>Database: everyone.</p>
  {{< fw-site class="is-big has-form" >}}
  <span class="fw-say is-you" style="left:400px;top:538px;--t:115px;" aria-hidden="true" data-on="1" data-off="2">Posted!</span>
  <span class="fw-say is-you" style="left:400px;top:538px;--t:115px;" aria-hidden="true" data-on="3" data-off="4">Where did it go?!</span>
  {{< fw-who kind="you" x="400" s="1.9" class="fw-rf-you" >}}
  <svg class="fw-drum" viewBox="0 0 360 330" aria-hidden="true"><path class="fw-dr-b" d="M10 60V270A170 50 0 0 0 350 270V60Z"/><path class="fw-dr-l" d="M10 130A170 50 0 0 0 350 130M10 200A170 50 0 0 0 350 200"/><ellipse class="fw-dr-t" cx="180" cy="60" rx="170" ry="50"/><text x="180" y="226" text-anchor="middle">listings</text></svg>
  {{< fw-clicks "1" "2 3:1200" "4" "5 6:1300" >}}
</div>

{{% note %}}
**12:17 · Step 5, the first pain (1 min) · 4 clicks.** Do it live first if you can: post a project with the form, press refresh, watch it disappear.
- Click 1: Study Buddy is posted by hand.
- Click 2: refresh, and only Study Buddy is gone. The other four are written in `app.js`, so they come back.
- "Is this a bug? No. Look at our plan: Not now: saving. We chose this, and now we feel it."
- "Where did it go?!" It lived in the memory of one tab. A refresh wipes it, and so does closing the tab. Publishing the site again does not bring it back.
- Someone will say: "Save it in the browser." Good answer, and it does survive a refresh. But only on that one laptop. Omar would never see it. It is the locked house again.
- Click 3: a database comes up.
- Click 4: refresh again. Study Buddy is back, and now it is there for everyone.
- "That is the whole reason databases exist. Not for the exam."
- Bridge: "So we need a server and a database. You already know both." ↓
{{% /note %}}

---

{{< fw-pips step="5" >}}
<div class="stage s1 fw fw-swap" data-play="" data-step-fragments>
  <h2 class="t-big fw-h"><span class="line"><span>Same boxes.</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">New names.</span></span></span></h2>
  <p class="t-lead fw-swap-p in d3">Your course has three.<br>Today we swap two.</p>
  <div class="fw-tower in d2">
    <div class="fw-lv"><em>Page</em><span><b>HTML · CSS · JS</b></span></div>
    <div class="fw-lv is-1"><em>Server</em><span><b>PHP</b><b>Supabase API</b></span></div>
    <div class="fw-lv is-2"><em>Database</em><span><b>MySQL</b><b>PostgreSQL</b></span></div>
  </div>
  <p class="fw-swap-end" data-on="3">Your SQL <span class="s1-key">still works.</span></p>
  {{< fw-clicks "1" "2" "3" >}}
</div>

{{% note %}}
**12:18 · The stack (1 min) · 3 clicks.**
- Your course: PHP and MySQL. Clicks 1 and 2: today two boxes flip, Supabase and PostgreSQL. In your course you write the server yourself, in PHP. Today we write none: we only call the API that Supabase gives us for every table. Click 3: the SQL is almost the same SQL.
- If someone asks "GitHub Pages has no server, so where is the backend?": "Right. GitHub Pages only gives out our files. The page then calls the Supabase API from the browser, and PostgreSQL keeps the data. The day you need your own logic, like payments or emails, you write a server."
- Why these: free to start, nothing to install, and you can see every row on the projector.
- "With AI, changing the names is cheap. Knowing what each box does is the part that is yours."
- Bridge: "Enough boxes. Let us make one table, the way everybody does it the first time: by hand." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live step="5" round="By hand." open="true" done="One table." sum="And you carried everything." title="First, by hand." do="Get the SQL. Carry it. Carry the reply back." >}}
=== ai
It is time to save projects. Change that in <b>SPEC.md</b> first.
Then write the Supabase SQL for one table called <b>listings</b>:
id, project, role_needed, idea, name, contact, posted_at.
Keep it private for now.

<u>Do not run anything. I will paste it myself.</u>
=== click Supabase
<b>SQL Editor</b>. Paste. Run. Copy the reply.
=== ai
<u>What else do you need to connect app.js?</u>
I ran the SQL. Supabase says: <em class="is-paste">(paste the reply)</em>
{{< /fw-live >}}

{{% note %}}
**12:19 · Step 5, live, by hand (3 min) · 1 click when you are back. Suggested tool: Claude, new session.**
- No connector yet, and do not mention it. Do it the slow way, and walk it slowly: copy the SQL from AI, change window, paste, Run, copy the reply, change window, paste.
- The copy button of the last box leaves out "(paste the reply)". Paste that text first, then go back for the reply, and paste it at the end.
- `CREATE TABLE` is the one they know from class. Open the Table Editor: a real, empty table.
- Then AI asks for more: the address, a key, the permissions. Do **not** bring them. Look at the room: "Again?" That is the pain, and the next slide names it.
- The first line matters: our plan says "Not now: saving". Now is the time, so the plan changes first, and then the code.
- `posted_at` puts the newest first. `id` lets you delete a row in the Table Editor later, if somebody posts something silly.
- Keep the line "Keep it private for now." It keeps the table closed until the next prompt.
- If your connector is already on, "Do not run anything" stops AI from using it. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-pips step="5" >}}
<div class="stage s1 fw fw-plug" data-play="900 2100 3300 4500" data-step-fragments>
  <h2 class="t-big fw-h2"><span class="line"><span class="fw-pg-bad">You are the cable.</span></span></h2>
  <p class="t-big fw-pg-good" data-on="5">So <span class="s1-key">plug it in.</span></p>
  <p class="fw-pg-p" data-on="5">A <b>connector</b> lets your AI use another app. The plug has a name: <b>MCP</b>.</p>
  <span class="fw-floor" aria-hidden="true"></span>
  <svg class="fw-pg-wire" viewBox="0 0 1680 1000" aria-hidden="true"><path class="is-wire" pathLength="1" d="M270 740C560 400 1020 400 1330 740"/><path class="is-flow" d="M270 740C560 400 1020 400 1330 740"/><g class="is-mcp"><rect x="702" y="443" width="196" height="84" rx="18"/><text x="800" y="501" text-anchor="middle">MCP</text></g></svg>
  {{< fw-who kind="bot" x="160" s="1.45" >}}
  <div class="fw-box is-supa" aria-hidden="true">Supabase</div>
  <div class="fw-courier" aria-hidden="true"><svg viewBox="-50 -142 100 142"><g class="fw-body">{{< fw-person kind="you" >}}</g></svg><em data-on="1" data-off="2">SQL</em><em data-on="2" data-off="3">the reply</em><em data-on="3" data-off="4">more SQL</em><em class="is-no" data-on="4" data-off="5">an error</em></div>
  <span class="fw-say is-bot" style="left:196px;top:496px;--t:-32px;" aria-hidden="true" data-on="6">Can I let visitors in?</span>
  <span class="fw-say is-you" style="left:800px;top:552px;" aria-hidden="true" data-on="7">Show me the SQL.</span>
  {{< fw-clicks "5" "6 7:1700" >}}
</div>

{{% note %}}
**12:22 · Connectors (1 min) · 2 clicks.** They just watched you do this.
- "That was one table. Who carried the SQL there? Me. Who carried the reply back? Me. And it still wants more." Count your trips with the room.
- Click 1: plug it in. Now the AI talks to Supabase directly. "Some tools say connector, some say MCP server. MCP is the plug they share."
- Click 2: "It still asks. You still check. You just stopped carrying paper." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live step="5" round="Plugged in." done="Saved." sum="Projects survive a refresh, for everyone." title="Let it do the carrying." do="Read the SQL. Say yes. Post. Refresh." commit="Save cards in Supabase" >}}
=== click AI settings
Add this connector once, then log in: <b>https://mcp.supabase.com/mcp</b>
=== ai
Use the <b>Supabase</b> connector, project partner-finder.
1. Look at the table <b>listings</b>. I made it by hand.
    Visitors can read cards and post cards. Nothing else.
2. Connect <b>app.js</b> to it. Move the 4 fake projects in, then delete the array.
    It must still open with a double click. Find the address and publishable key.
3. Newest projects first. If it fails, show the error on the page.

<u>Show me the SQL before you run it.</u>
{{< /fw-live >}}

{{% note %}}
**12:23 · Step 5, live, plugged in (7 min) · 1 click when you are back. Suggested tool: Claude, same session.**
- "Same job. Now I stay in my chair."
- Before class: create the Supabase project, add the connector, and log in. Use a practice project with nothing else in it. Each tool needs its own connector and its own login, so set up both and either one can save you.
- Claude Code: `claude mcp add --transport http supabase https://mcp.supabase.com/mcp`, then `/mcp` to log in.
- Antigravity: in the Agent pane, the three dots, MCP Servers, Manage MCP Servers, View raw config. Add `supabase` with `serverUrl` set to the same address, restart, and log in.
- Read the SQL out loud before you say yes. If posting fails with the number `42501`, visitors are missing a permission on the table: paste the message to AI and let it add it.
- Post a card, then open the Table Editor. There it is: a real row in a real database. Let that moment breathe. Press refresh. Still there. Then open the page in another browser: it is there too.
- Keep the line "Visitors can read cards and post cards. Nothing else." It protects the page when the whole room opens it. If someone asks why, say: "Great question. That is another talk." Then move on.
- Commit and push. ↓
{{% /note %}}

---

{{< fw-pips step="5" >}}
<div class="stage s1 fw fw-net" data-play="" data-step-fragments>
  <h2 class="t-big fw-h2"><span class="line"><span>Broken?</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">Read the reply.</span></span></span></h2>
  <div class="fw-tab in d2"><div class="fw-tab-top"><span>Elements</span><span>Console</span><b>Network</b></div>
    <div class="fw-tab-r" data-on="2"><code>POST listings</code><b class="is-ok">201</b><span>Saved.</span></div>
    <div class="fw-tab-r" data-on="4"><code>POST listings</code><b>400</b><span>You sent something wrong.</span></div>
    <div class="fw-tab-r" data-on="6"><code>POST listings</code><b>404</b><span>No such table.</span></div>
  </div>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-end kind="client" >}}{{< fw-end kind="server" >}}
  <b class="fw-end-l is-client" aria-hidden="true">Client</b><b class="fw-end-l is-server" aria-hidden="true">Server</b>
  <div class="fw-runner" aria-hidden="true"><svg viewBox="-110 -205 220 205"><g class="fw-body">{{< fw-robot >}}</g></svg><em class="is-req">"Campus Eats"</em><em class="is-ok" data-on="2" data-off="3">201</em><em class="is-no" data-on="4" data-off="5">400</em><em class="is-no" data-on="6">404</em><b>API</b></div>
  {{< fw-clicks "1 2:1000" "3 4:1200" "5 6:1200" >}}
</div>

{{% note %}}
**12:30 · Read the reply (2 min) · 3 clicks, one for each number.** Running late? Skip this one.
- "Remember this robot? It is the API from step 1, at work." The page sends a request, and the API always answers with a number. Most people never look.
- 201: saved. 400: you sent something wrong. 404: that table does not exist, usually a typo.
- Live: open Network, post a card, click the request.
- "Paste the number and the message into AI. Not 'it does not work'."
- Bridge: "It works, it looks good, and it remembers. On my laptop." →
{{% /note %}}

{{% /section %}}
