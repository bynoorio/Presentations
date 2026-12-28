+++
outputs = ["Reveal"]
weight = 8
+++

{{% section %}}

{{< slide class="amber" >}}

{{< fw-pips step="5" >}}
{{< fw-chapter step="5" a="lina" say="Will it be here tomorrow?" b="bot" say2="Define tomorrow." goal="Make it remember." >}}

{{% note %}}
**0:47 · Title: Save (15 sec, plays itself).**
- "I posted my project. Will it be here tomorrow?" AI answers: "Define tomorrow." That is a bad sign. Do not explain it. Let the refresh do it. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-pips step="5" >}}
<div class="stage s1 fw fw-refresh is-board" data-play="2000 3900 5000" data-step-fragments>
  <h2 class="t-big fw-h2"><span class="line"><span>Post it. Now</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">refresh.</span></span></span></h2>
  <p class="fw-rf-p" data-on="4">Browser: only you.<br>Database: everyone.</p>
  {{< fw-site class="is-big has-form" >}}
  <span class="fw-say is-you" style="left:400px;top:560px;" aria-hidden="true" data-on="1" data-off="2">Posted!</span>
  <span class="fw-say is-you" style="left:400px;top:560px;" aria-hidden="true" data-on="3" data-off="4">Where did it go?!</span>
  {{< fw-who kind="you" x="400" s="1.9" class="fw-rf-you" >}}
  <svg class="fw-drum" viewBox="0 0 360 330" aria-hidden="true"><path class="fw-dr-b" d="M10 60V270A170 50 0 0 0 350 270V60Z"/><path class="fw-dr-l" d="M10 130A170 50 0 0 0 350 130M10 200A170 50 0 0 0 350 200"/><ellipse class="fw-dr-t" cx="180" cy="60" rx="170" ry="50"/><text x="180" y="226" text-anchor="middle">listings</text></svg>
  <span class="step-triggers" aria-hidden="true"><span class="fragment" data-step="4" data-then="5:1700 6:3000">&nbsp;</span></span>
</div>

{{% note %}}
**0:47 · Step 5, the first pain (1 min) · 1 click.** Do it live first if you can: post a project with the form, press refresh, watch it disappear.
- Study Buddy was posted by hand. Refresh, and only Study Buddy is gone. The other four are written in `app.js`, so they come back.
- "Where did it go?!" It lived in the memory of one tab. A refresh wipes it, and so does closing the tab. Publishing the site again does not bring it back.
- Someone will say: "Save it in the browser." Good answer, and it does survive a refresh. But only on that one laptop. Omar would never see it. It is the locked house again.
- Click: a database comes up. Refresh again. Study Buddy is back, and now it is there for everyone.
- "That is the whole reason databases exist. Not for the exam."
- Bridge: "So we need a server and a database. You already know both." ↓
{{% /note %}}

---

{{< fw-pips step="5" >}}
<div class="stage s1 fw fw-swap" data-play="1100 2300 3500">
  <h2 class="t-big fw-h"><span class="line"><span>Same boxes.</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">New names.</span></span></span></h2>
  <p class="t-lead fw-swap-p in d3">Your course has three.<br>Today we swap two.</p>
  <div class="fw-tower in d2">
    <div class="fw-lv"><em>Page</em><span><b>HTML · CSS · JS</b></span></div>
    <div class="fw-lv is-1"><em>Server</em><span><b>PHP</b><b>Supabase API</b></span></div>
    <div class="fw-lv is-2"><em>Database</em><span><b>MySQL</b><b>PostgreSQL</b></span></div>
  </div>
  <p class="fw-swap-end" data-on="3">Your SQL <span class="s1-key">still works.</span></p>
</div>

{{% note %}}
**0:48 · The stack (1 min, plays itself).**
- Your course: PHP and MySQL. Today two boxes flip: Supabase and PostgreSQL. In your course you write the server yourself, in PHP. Today we write none: we only call the API that Supabase gives us for every table. The SQL is almost the same SQL.
- If someone asks "GitHub Pages has no server, so where is the backend?": "Right. GitHub Pages only gives out our files. The page then calls the Supabase API from the browser, and PostgreSQL keeps the data. The day you need your own logic, like payments or emails, you write a server."
- Why these: free to start, nothing to install, and you can see every row on the projector.
- "With AI, changing the names is cheap. Knowing what each box does is the part that is yours."
- Bridge: "New names, new app. So who carries everything between AI and Supabase?" ↓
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
  <div class="fw-courier" aria-hidden="true"><svg viewBox="-50 -142 100 142"><g class="fw-body">{{< fw-person kind="you" >}}</g></svg><em data-on="1" data-off="2">SQL</em><em class="is-no" data-on="2" data-off="3">an error</em><em data-on="3" data-off="4">new SQL</em><em class="is-no" data-on="4" data-off="5">another error</em></div>
  <span class="fw-say is-bot" style="left:196px;top:470px;" aria-hidden="true" data-on="6">Can I make the table?</span>
  <span class="fw-say is-you" style="left:800px;top:552px;" aria-hidden="true" data-on="7">Show me the SQL.</span>
  <span class="step-triggers" aria-hidden="true"><span class="fragment" data-step="5" data-then="6:1700 7:3300">&nbsp;</span></span>
</div>

{{% note %}}
**0:49 · Connectors (1 min) · 1 click.** The second pain of this step.
- "The database is in another app. So who carries the SQL there? You. Who carries the error back? You." Let the running go on for a moment.
- Click: plug it in. Now the AI talks to Supabase directly. "Some tools say connector, some say MCP server. MCP is the plug they share."
- "It still asks. You still check. You just stopped carrying paper." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live step="5" done="Saved." sum="Projects survive a refresh, for everyone." title="Let it do the carrying." do="Read the SQL. Say yes. Post. Refresh." commit="Save cards in Supabase" >}}
=== click AI settings
Add this connector once, then log in: <b>https://mcp.supabase.com/mcp</b>
=== ai
Read <b>SPEC.md</b>. Use the <b>Supabase</b> connector, project partner-finder.
1. Create a table <b>listings</b>: project, role_needed, idea, name, contact.
    Visitors can read cards and post cards. Nothing else.
2. Connect <b>app.js</b> to it. Move the 4 fake projects in, then delete the array.
    Use supabase-js v2, plain script tags. Find the address and publishable key.
3. Newest projects first. If it fails, show the error on the page.

<u>Show me the SQL before you run it.</u>
{{< /fw-live >}}

{{% note %}}
**0:50 · Step 5, live (10 min) · 1 click when you are back. Suggested tool: Claude, new session.**
- Before class: create the Supabase project, add the connector, and log in. Use a practice project with nothing else in it. Each tool needs its own connector and its own login, so set up both and either one can save you.
- Claude Code: `claude mcp add --transport http supabase https://mcp.supabase.com/mcp`, then `/mcp` to log in.
- Antigravity: in the Agent pane, the three dots, MCP Servers, Manage MCP Servers, View raw config. Add `supabase` with `serverUrl` set to the same address, restart, and log in.
- Read the SQL out loud before you say yes. `CREATE TABLE` is the one they know from class.
- Post a card, then open the Table Editor. There it is: a real row in a real database. Let that moment breathe. Press refresh. Still there. Then open the page in another browser: it is there too.
- Keep the line "Visitors can read cards and post cards. Nothing else." It protects the page when the whole room opens it. If someone asks why, say: "Great question. That is another talk." Then move on.
- Commit and push. ↓
{{% /note %}}

---

{{< fw-pips step="5" >}}
<div class="stage s1 fw fw-net" data-play="700 1700 2900 4100 5300 6500">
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
</div>

{{% note %}}
**1:00 · Read the reply (2 min, plays itself, about 7 seconds).** Running late? Skip this one.
- "Remember this robot? It is the API from step 1, at work." The page sends a request, and the API always answers with a number. Most people never look.
- 201: saved. 400: you sent something wrong. 404: that table does not exist, usually a typo.
- Live: open Network, post a card, click the request.
- "Paste the number and the message into AI. Not 'it does not work'."
- Bridge: "It works, it looks good, and it remembers. On my laptop." →
{{% /note %}}

{{% /section %}}
