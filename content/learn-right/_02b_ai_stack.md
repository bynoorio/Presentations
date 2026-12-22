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
- "Every day on LinkedIn you hear these five words like they're magic. Watch the same AI workspace evolve one step at a time as we fix ONE real bug." ↓
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="ai-stack" >}}

<div class="stack-rail" data-id="stack-rail" aria-hidden="true">
  <span class="rail-pill is-now">00 LLMs</span>
  <span class="rail-pill">01 MCP</span>
  <span class="rail-pill">02 Skills</span>
  <span class="rail-pill is-bridge">2.5 CLI / IDE</span>
  <span class="rail-pill">03 Agents</span>
  <span class="rail-pill">04 Autonomous</span>
</div>
<div class="stage stack-stage">
  <div class="split stack-split">
    <div class="stack-copy">
      <h2 class="t-huge rig-h">LLMs.</h2>
      <p class="stack-metaphor">A brain in a chat box.</p>
      <p class="t-lead">Gemini, Claude, ChatGPT. Great at explaining and drafting. Blind to your repo unless you paste it in.</p>
    </div>
    <div class="ai-rig">
      <div class="rig-win" data-id="rig-win">
        <div class="rig-bar">
          <div class="chaos-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="rig-url">gemini.google.com</span>
          <span class="rig-brand"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5C12.8 7.5 16.5 11.2 22.5 12C16.5 12.8 12.8 16.5 12 22.5C11.2 16.5 7.5 12.8 1.5 12C7.5 11.2 11.2 7.5 12 1.5Z" fill="#2563eb"/></svg>Gemini</span>
        </div>
        <div class="rig-body">
          <div class="rig-user-row">
            <div class="rig-user-bubble">
              <span class="rig-chip-warn">⌘V Pasted 40 lines</span>
              <p class="rig-user-text">Why is <code>register()</code> crashing?</p>
            </div>
          </div>
          <div class="rig-ai-row">
            <span class="rig-sparkle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 1C12.9 7.6 16.4 11.1 23 12C16.4 12.9 12.9 16.4 12 23C11.1 16.4 7.6 12.9 1 12C7.6 11.1 11.1 7.6 12 1Z" fill="#3b82f6"/></svg></span>
            <div class="rig-ai-body">
              <p class="rig-ai-text">Line 4: <code>event</code> can be <code>null</code>. Guard it first:</p>
              <div class="rig-snippet">
                <div class="rig-snippet-bar"><span class="rig-lang">js</span><span class="rig-copy-btn">Copy</span></div>
                <div class="rig-snippet-code"><span class="kw">if</span> (!event) <span class="kw">return</span> res.status(<span class="num">404</span>);</div>
              </div>
              <span class="rig-foot-note">Text only. You still paste it back yourself.</span>
            </div>
          </div>
        </div>
      </div>
      <svg class="rig-bridge" viewBox="0 0 780 68" role="img" aria-label="Three blocked wires hitting a dashed red barrier above GitHub &amp; DB, Your files, and Terminal">
        <line class="rig-wire is-amber" pathLength="100" x1="130" y1="0" x2="130" y2="21"/>
        <line class="rig-wire is-amber is-d1" pathLength="100" x1="390" y1="0" x2="390" y2="21"/>
        <line class="rig-wire is-amber is-d2" pathLength="100" x1="650" y1="0" x2="650" y2="21"/>
        <line class="rig-barrier" x1="12" y1="34" x2="768" y2="34"/>
        <g class="rig-x is-b1"><circle cx="130" cy="34" r="13"/><path d="M125 29L135 39M135 29L125 39"/></g>
        <g class="rig-x is-b2"><circle cx="390" cy="34" r="13"/><path d="M385 29L395 39M395 29L385 39"/></g>
        <g class="rig-x is-b3"><circle cx="650" cy="34" r="13"/><path d="M645 29L655 39M655 29L645 39"/></g>
        <line class="rig-stub" x1="130" y1="49" x2="130" y2="68"/>
        <line class="rig-stub" x1="390" y1="49" x2="390" y2="68"/>
        <line class="rig-stub" x1="650" y1="49" x2="650" y2="68"/>
      </svg>
      <div class="rig-dock" data-id="rig-dock">
        <div class="rig-slot is-locked" data-id="slot-1">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="4" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="4" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 5.8v4.4M12 10.2V7a2 2 0 0 0-2-2H5.8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>GitHub &amp; DB</span>
            <svg class="rig-padlock" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </div>
          <code>PR #12 · DB · docs</code>
          <span class="rig-slot-sub">Locked</span>
        </div>
        <div class="rig-slot is-locked" data-id="slot-2">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h5l3 3v9H4V2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 2v3h3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>Your files</span>
            <svg class="rig-padlock" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </div>
          <code>register.js</code>
          <span class="rig-slot-sub">Locked</span>
        </div>
        <div class="rig-slot is-locked" data-id="slot-3">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 5l3.5 3L3 11M8 11h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Terminal</span>
            <svg class="rig-padlock" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </div>
          <code>npm test</code>
          <span class="rig-slot-sub">Locked</span>
        </div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**00 · LLMs (30 sec).**
- Start simple: everyone here has used Gemini, Claude, or ChatGPT.
- That's an LLM: a smart brain trapped in a browser tab. You paste 40 lines in, copy code out, and all **3 workspace locks** (`GitHub & DB`, `Your files`, `Terminal`) sit behind the red wall.
- Press ↓ to keep this exact machine and unlock piece 1.
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="ai-stack" >}}

<div class="stack-rail" data-id="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">00 LLMs</span>
  <span class="rail-pill is-now">01 MCP</span>
  <span class="rail-pill">02 Skills</span>
  <span class="rail-pill is-bridge">2.5 CLI / IDE</span>
  <span class="rail-pill">03 Agents</span>
  <span class="rail-pill">04 Autonomous</span>
</div>
<div class="stage stack-stage">
  <div class="split stack-split">
    <div class="stack-copy">
      <h2 class="t-huge rig-h">MCP.</h2>
      <p class="stack-metaphor">USB-C for AI.</p>
      <p class="t-lead">One standard plug so any AI app (web, IDE, CLI, etc.) connects straight to your real tools. No more pasting context.</p>
    </div>
    <div class="ai-rig">
      <div class="rig-win" data-id="rig-win">
        <div class="rig-bar">
          <div class="chaos-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="rig-url">ai-app · event-app</span>
          <div class="rig-badges">
            <span class="rig-pill is-new">+ MCP</span>
            <span class="rig-brand"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5C12.8 7.5 16.5 11.2 22.5 12C16.5 12.8 12.8 16.5 12 22.5C11.2 16.5 7.5 12.8 1.5 12C7.5 11.2 11.2 7.5 12 1.5Z" fill="#2563eb"/></svg>Gemini</span>
          </div>
        </div>
        <div class="rig-body">
          <div class="rig-user-row">
            <div class="rig-user-bubble">
              <span class="rig-chip-off">⌘V Pasted 40 lines</span>
              <p class="rig-user-text">Why is <code>register()</code> crashing?</p>
            </div>
          </div>
          <div class="rig-ai-row">
            <span class="rig-sparkle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 1C12.9 7.6 16.4 11.1 23 12C16.4 12.9 12.9 16.4 12 23C11.1 16.4 7.6 12.9 1 12C7.6 11.1 11.1 7.6 12 1Z" fill="#3b82f6"/></svg></span>
            <div class="rig-ai-body">
              <div class="rig-chip-row">
                <span class="rig-chip-ok">✓ GitHub PR #12</span>
                <span class="rig-chip-ok">✓ events DB</span>
                <span class="rig-chip-ok">✓ spec.md</span>
              </div>
              <p class="rig-ai-text">Line 4: <code>event</code> can be <code>null</code> when seats hit 0.</p>
            </div>
          </div>
        </div>
      </div>
      <svg class="rig-bridge" viewBox="0 0 780 68" role="img" aria-label="USB-C MCP plug unlocking GitHub &amp; DB while Your files and Terminal stay locked">
        <line class="rig-wire is-mint" pathLength="100" x1="130" y1="0" x2="130" y2="18"/>
        <line class="rig-wire is-mint is-d1" pathLength="100" x1="130" y1="50" x2="130" y2="66"/>
        <g class="rig-mcp-pill">
          <rect x="64" y="18" width="132" height="32" rx="16" fill="#0f172a" stroke="#f7941d" stroke-width="2"/>
          <rect x="83" y="29" width="22" height="10" rx="5" fill="none" stroke="#f7941d" stroke-width="1.8"/>
          <line x1="88" y1="34" x2="100" y2="34" stroke="#f7941d" stroke-width="1.8" stroke-linecap="round"/>
          <text x="148" y="40" text-anchor="middle" fill="#f7941d" font-family="JetBrains Mono, monospace" font-size="16" font-weight="800" letter-spacing="0.06em">MCP</text>
        </g>
        <circle class="rig-port-dot" cx="130" cy="64" r="5"/>
        <line class="rig-barrier" x1="276" y1="34" x2="768" y2="34"/>
        <line class="rig-stub" x1="390" y1="0" x2="390" y2="20"/>
        <line class="rig-stub" x1="390" y1="48" x2="390" y2="68"/>
        <line class="rig-stub" x1="650" y1="0" x2="650" y2="20"/>
        <line class="rig-stub" x1="650" y1="48" x2="650" y2="68"/>
        <g class="rig-x is-b2"><circle cx="390" cy="34" r="13"/><path d="M385 29L395 39M395 29L385 39"/></g>
        <g class="rig-x is-b3"><circle cx="650" cy="34" r="13"/><path d="M645 29L655 39M655 29L645 39"/></g>
      </svg>
      <div class="rig-dock" data-id="rig-dock">
        <div class="rig-slot is-live" data-id="slot-1">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="4" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="4" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 5.8v4.4M12 10.2V7a2 2 0 0 0-2-2H5.8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>GitHub &amp; DB</span>
            <span class="rig-live"><i></i>Live</span>
          </div>
          <code>PR #12 · DB · docs</code>
          <span class="rig-slot-sub is-live">Unlocked by MCP</span>
        </div>
        <div class="rig-slot is-locked" data-id="slot-2">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h5l3 3v9H4V2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 2v3h3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>Your files</span>
            <svg class="rig-padlock" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </div>
          <code>register.js</code>
          <span class="rig-slot-sub">Locked</span>
        </div>
        <div class="rig-slot is-locked" data-id="slot-3">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 5l3.5 3L3 11M8 11h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Terminal</span>
            <svg class="rig-padlock" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </div>
          <code>npm test</code>
          <span class="rig-slot-sub">Locked</span>
        </div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**01 · MCP (30 sec).**
- Same machine, one new plug: `⌘V Pasted 40 lines` crosses out and **Slot 1 (`GitHub & DB`)** breaks through the barrier via the **MCP** USB-C connector.
- Note for questions: MCP works across many AI apps (web connectors like Claude/ChatGPT, IDEs, CLIs like Gemini CLI), even though plain `gemini.google.com` uses Google's built-in integrations.
- **1 of 3 unlocked.** Press ↓ to snap on reusable skills and rules.
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="ai-stack" >}}

<div class="stack-rail" data-id="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">00 LLMs</span>
  <span class="rail-pill is-done">01 MCP</span>
  <span class="rail-pill is-now">02 Skills</span>
  <span class="rail-pill is-bridge">2.5 CLI / IDE</span>
  <span class="rail-pill">03 Agents</span>
  <span class="rail-pill">04 Autonomous</span>
</div>
<div class="stage stack-stage">
  <div class="split stack-split">
    <div class="stack-copy">
      <h2 class="t-huge rig-h">Skills.</h2>
      <p class="stack-metaphor">Reusable playbooks &amp; commands.</p>
      <p class="t-lead">Save how your team works once, in skills (<code>SKILL.md</code>), rules (<code>AGENTS.md</code>), or chat instructions. Stop repeating yourself.</p>
    </div>
    <div class="ai-rig">
      <div class="rig-skills" data-id="rig-skills">
        <div class="rig-skills-head">
          <span class="rig-skills-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h5l3 3v9H4V2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 2v3h3M6 9h4M6 11.5h2.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><b>Skills</b><span class="rig-skills-alt">/ SKILL.md · AGENTS.md · Gems</span></span>
          <span class="rig-pill is-new">Reusable</span>
        </div>
        <div class="rig-skills-grid">
          <span><i>✓</i>/write-tests</span>
          <span><i>✓</i>/review-pr</span>
          <span><i>✓</i>/check-auth</span>
          <span><i>✓</i>/code-style</span>
        </div>
      </div>
      <div class="rig-win" data-id="rig-win">
        <div class="rig-bar">
          <div class="chaos-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="rig-url">ai-app · event-app</span>
          <div class="rig-badges">
            <span class="rig-pill is-done">MCP ✓</span>
            <span class="rig-pill is-new">+ Skills</span>
            <span class="rig-brand"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5C12.8 7.5 16.5 11.2 22.5 12C16.5 12.8 12.8 16.5 12 22.5C11.2 16.5 7.5 12.8 1.5 12C7.5 11.2 11.2 7.5 12 1.5Z" fill="#2563eb"/></svg>Gemini</span>
          </div>
        </div>
        <div class="rig-body">
          <div class="rig-user-row">
            <div class="rig-user-bubble is-wide">
              <p class="rig-user-text">Fix <code>register()</code><span class="rig-bloat">, write tests, check permissions, match our style, keep PR small</span></p>
            </div>
          </div>
          <div class="rig-ai-row">
            <span class="rig-sparkle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 1C12.9 7.6 16.4 11.1 23 12C16.4 12.9 12.9 16.4 12 23C11.1 16.4 7.6 12.9 1 12C7.6 11.1 11.1 7.6 12 1Z" fill="#3b82f6"/></svg></span>
            <div class="rig-ai-body">
              <div class="rig-chip-row">
                <span class="rig-chip-amber">✓ /check-auth</span>
                <span class="rig-chip-amber">✓ /write-tests</span>
                <span class="rig-chip-amber">✓ /code-style</span>
              </div>
              <p class="rig-ai-text">Drafted fix + permission check + unit test.</p>
            </div>
          </div>
        </div>
      </div>
      <svg class="rig-bridge" viewBox="0 0 780 68" role="img" aria-label="GitHub &amp; DB stays live via MCP while Your files and Terminal stay locked">
        <line class="rig-wire is-mint is-static" x1="130" y1="0" x2="130" y2="18"/>
        <line class="rig-wire is-mint is-static" x1="130" y1="50" x2="130" y2="66"/>
        <g class="rig-mcp-pill">
          <rect x="64" y="18" width="132" height="32" rx="16" fill="#0f172a" stroke="#6ee7b7" stroke-width="1.8"/>
          <rect x="83" y="29" width="22" height="10" rx="5" fill="none" stroke="#6ee7b7" stroke-width="1.8"/>
          <line x1="88" y1="34" x2="100" y2="34" stroke="#6ee7b7" stroke-width="1.8" stroke-linecap="round"/>
          <text x="148" y="40" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="16" font-weight="800" letter-spacing="0.06em">MCP</text>
        </g>
        <circle class="rig-port-dot is-static" cx="130" cy="64" r="5"/>
        <line class="rig-barrier" x1="276" y1="34" x2="768" y2="34"/>
        <line class="rig-stub" x1="390" y1="0" x2="390" y2="20"/>
        <line class="rig-stub" x1="390" y1="48" x2="390" y2="68"/>
        <line class="rig-stub" x1="650" y1="0" x2="650" y2="20"/>
        <line class="rig-stub" x1="650" y1="48" x2="650" y2="68"/>
        <g class="rig-x is-static"><circle cx="390" cy="34" r="13"/><path d="M385 29L395 39M395 29L385 39"/></g>
        <g class="rig-x is-static"><circle cx="650" cy="34" r="13"/><path d="M645 29L655 39M655 29L645 39"/></g>
      </svg>
      <div class="rig-dock" data-id="rig-dock">
        <div class="rig-slot is-live" data-id="slot-1">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="4" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="4" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 5.8v4.4M12 10.2V7a2 2 0 0 0-2-2H5.8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>GitHub &amp; DB</span>
            <span class="rig-live"><i></i>Live</span>
          </div>
          <code>PR #12 · DB · docs</code>
          <span class="rig-slot-sub is-live">MCP connected</span>
        </div>
        <div class="rig-slot is-locked" data-id="slot-2">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h5l3 3v9H4V2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 2v3h3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>Your files</span>
            <svg class="rig-padlock" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </div>
          <code>register.js</code>
          <span class="rig-slot-sub">Locked</span>
        </div>
        <div class="rig-slot is-locked" data-id="slot-3">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 5l3.5 3L3 11M8 11h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Terminal</span>
            <svg class="rig-padlock" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.2 7V5a2.8 2.8 0 0 1 5.6 0v2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </div>
          <code>npm test</code>
          <span class="rig-slot-sub">Locked</span>
        </div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**02 · Skills (30 sec).**
- Same machine, one new shelf on top: reusable **skills** (`/write-tests`, `/review-pr`, `/check-auth`, `/code-style`), saved in `SKILL.md`, `AGENTS.md`, or chat instructions (Gemini Gems, Claude Projects, or ChatGPT Instructions).
- Notice the repeated prompt tail crosses out automatically, while **`Your files`** and **`Terminal`** stay locked because Skills give **playbooks**, not access to your repo yet.
- Press ↓ to step into your CLI / IDE.
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="ai-stack" >}}

<div class="stack-rail" data-id="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">00 LLMs</span>
  <span class="rail-pill is-done">01 MCP</span>
  <span class="rail-pill is-done">02 Skills</span>
  <span class="rail-pill is-bridge is-now">2.5 CLI / IDE</span>
  <span class="rail-pill">03 Agents</span>
  <span class="rail-pill">04 Autonomous</span>
</div>
<div class="stage stack-stage">
  <div class="split stack-split">
    <div class="stack-copy">
      <span class="bc-num">STEP 2.5 · OUT OF THE BROWSER</span>
      <h2 class="t-huge rig-h is-mid">CLI / IDE.</h2>
      <p class="stack-metaphor">AI moves into your repo.</p>
      <p class="t-lead">Claude Code, Gemini CLI, Antigravity, Cursor. It sees your files, terminal, and MCP tools directly. You still approve one step at a time.</p>
    </div>
    <div class="ai-rig">
      <div class="rig-skills is-compact" data-id="rig-skills">
        <div class="rig-skills-head">
          <span class="rig-skills-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h5l3 3v9H4V2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 2v3h3M6 9h4M6 11.5h2.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><b>Skills &amp; Rules</b><span class="rig-skills-alt">SKILL.md · AGENTS.md</span></span>
          <span class="rig-pill is-done-dark">4 skills active ✓</span>
        </div>
      </div>
      <div class="rig-win" data-id="rig-win">
        <div class="rig-bar">
          <div class="chaos-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="rig-url">gemini-cli · event-app/</span>
          <div class="rig-badges">
            <span class="rig-pill is-done">MCP ✓</span>
            <span class="rig-pill is-done">Skills ✓</span>
            <span class="rig-pill is-new">+ CLI / IDE</span>
          </div>
        </div>
        <div class="rig-body is-tight">
          <div class="rig-user-row">
            <div class="rig-user-bubble">
              <p class="rig-user-text">Fix <code>register()</code> and add a test</p>
            </div>
          </div>
          <div class="rig-ai-row">
            <span class="rig-sparkle" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 1C12.9 7.6 16.4 11.1 23 12C16.4 12.9 12.9 16.4 12 23C11.1 16.4 7.6 12.9 1 12C7.6 11.1 11.1 7.6 12 1Z" fill="#3b82f6"/></svg></span>
            <div class="rig-ai-body">
              <div class="rig-chip-row">
                <span class="rig-chip-ok">✓ Read register.js</span>
                <span class="rig-chip-ok">✓ Read auth.js</span>
                <span class="rig-chip-amber">✓ /write-tests</span>
              </div>
              <div class="rig-diff-line"><span class="plus">+</span><span class="kw">if</span> (!event) <span class="kw">return</span> res.status(<span class="num">404</span>);</div>
              <div class="rig-confirm-bar">
                <span class="rig-confirm-q">Apply edit &amp; run <code>npm test</code>?</span>
                <div class="rig-confirm-btns">
                  <span class="rig-btn-yes">[Y] Run</span>
                  <span class="rig-btn-no">[n] Skip</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <svg class="rig-bridge" viewBox="0 0 780 68" role="img" aria-label="All three workspace tools unlocked in your CLI or IDE, without an automatic loop yet">
        <line class="rig-wire is-mint is-static" x1="130" y1="0" x2="130" y2="18"/>
        <line class="rig-wire is-mint is-static" x1="130" y1="50" x2="130" y2="66"/>
        <g class="rig-mcp-pill">
          <rect x="64" y="18" width="132" height="32" rx="16" fill="#0f172a" stroke="#6ee7b7" stroke-width="1.8"/>
          <rect x="83" y="29" width="22" height="10" rx="5" fill="none" stroke="#6ee7b7" stroke-width="1.8"/>
          <line x1="88" y1="34" x2="100" y2="34" stroke="#6ee7b7" stroke-width="1.8" stroke-linecap="round"/>
          <text x="148" y="40" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="16" font-weight="800" letter-spacing="0.06em">MCP</text>
        </g>
        <circle class="rig-port-dot is-static" cx="130" cy="64" r="5"/>
        <line class="rig-wire is-mint" pathLength="100" x1="390" y1="0" x2="390" y2="66"/>
        <circle class="rig-port-dot is-d1" cx="390" cy="64" r="5"/>
        <line class="rig-wire is-mint is-d1" pathLength="100" x1="650" y1="0" x2="650" y2="66"/>
        <circle class="rig-port-dot is-d2" cx="650" cy="64" r="5"/>
      </svg>
      <div class="rig-dock" data-id="rig-dock">
        <div class="rig-slot is-live" data-id="slot-1">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="4" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="4" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 5.8v4.4M12 10.2V7a2 2 0 0 0-2-2H5.8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>GitHub &amp; DB</span>
            <span class="rig-live"><i></i>Live</span>
          </div>
          <code>PR #12 · DB · docs</code>
          <span class="rig-slot-sub is-live">MCP connected</span>
        </div>
        <div class="rig-slot is-live" data-id="slot-2">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h5l3 3v9H4V2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 2v3h3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>Your files</span>
            <span class="rig-live"><i></i>Open</span>
          </div>
          <code>register.js</code>
          <span class="rig-slot-sub is-live">Ask before edit</span>
        </div>
        <div class="rig-slot is-live" data-id="slot-3">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 5l3.5 3L3 11M8 11h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Terminal</span>
            <span class="rig-live"><i></i>Ready</span>
          </div>
          <code>npm test</code>
          <span class="rig-slot-sub is-live">Ask before run</span>
        </div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**2.5 · CLI / IDE (30 sec).**
- Not a sixth buzzword: this is the **practical half-step out of the browser** between Skills and Agents. It's the sweet spot most juniors should use *today*: Claude Code, Gemini CLI, Antigravity, Cursor.
- **All 3 tools unlock right here:** it sees your GitHub/DB (`MCP`), your files (`register.js`), and your terminal (`npm test`).
- The key difference from an Agent? **No loop yet.** You still approve one step at a time (`[Y] Run` / `[n] Skip`). Press ↓ to see what turns this into an **Agent**.
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="ai-stack" >}}

<div class="stack-rail" data-id="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">00 LLMs</span>
  <span class="rail-pill is-done">01 MCP</span>
  <span class="rail-pill is-done">02 Skills</span>
  <span class="rail-pill is-bridge is-done">2.5 CLI / IDE</span>
  <span class="rail-pill is-now">03 Agents</span>
  <span class="rail-pill">04 Autonomous</span>
</div>
<div class="stage stack-stage">
  <div class="split stack-split">
    <div class="stack-copy">
      <h2 class="t-huge rig-h">Agents.</h2>
      <p class="stack-metaphor">Give it a goal, not a step.</p>
      <p class="t-lead">Hand it a task at your desk. It edits files, runs tests, reads the error, and loops until green while you watch.</p>
    </div>
    <div class="ai-rig">
      <div class="rig-skills is-compact" data-id="rig-skills">
        <div class="rig-skills-head">
          <span class="rig-skills-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h5l3 3v9H4V2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 2v3h3M6 9h4M6 11.5h2.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><b>Skills &amp; Rules</b><span class="rig-skills-alt">SKILL.md · AGENTS.md</span></span>
          <span class="rig-pill is-done-dark">4 skills active ✓</span>
        </div>
      </div>
      <div class="rig-win" data-id="rig-win">
        <div class="rig-bar">
          <div class="chaos-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="rig-url">gemini-cli · event-app/</span>
          <div class="rig-badges">
            <span class="rig-pill is-done">MCP ✓</span>
            <span class="rig-pill is-done">Skills ✓</span>
            <span class="rig-pill is-done">CLI ✓</span>
            <span class="rig-pill is-new">+ Agent</span>
          </div>
        </div>
        <div class="rig-body is-tight">
          <div class="rig-task-bar">
            <span class="rig-task-pill">GOAL</span>
            <span class="rig-task-text">“Fix register() and make tests pass”</span>
            <span class="rig-task-mode">Esc to stop</span>
          </div>
          <div class="rig-loop-wrap">
            <div class="rig-loop-steps">
              <div class="rig-loop-row is-r1">
                <span class="rig-num">01</span>
                <span class="rig-row-main">Edit <code>register.js</code></span>
                <span class="rig-row-meta">+ guard &amp; test</span>
              </div>
              <div class="rig-loop-row is-fail is-r2">
                <span class="rig-num">02</span>
                <span class="rig-row-main">Run <code>npm test</code></span>
                <span class="rig-status is-red">1 failed</span>
              </div>
              <div class="rig-loop-row is-r3">
                <span class="rig-num">03</span>
                <span class="rig-row-main">Read error &amp; patch</span>
                <span class="rig-row-meta">line 4 fixed</span>
              </div>
              <div class="rig-loop-row is-pass is-r4">
                <span class="rig-num">04</span>
                <span class="rig-row-main">Re-run <code>npm test</code></span>
                <span class="rig-status is-green">All green ✓</span>
              </div>
            </div>
            <svg class="rig-loop-rail" viewBox="0 0 84 204" role="img" aria-label="Loop arrow from step 02 1 failed through step 03 back into step 04 re-run tests">
              <path class="rig-loop-arc" pathLength="100" d="M4 75 C42 75, 42 75, 42 104 L42 152 C42 181, 42 181, 14 181"/>
              <path class="rig-loop-head" d="M16 175 L5 181 L16 187" fill="none" stroke="#f7941d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              <g class="rig-loop-pill">
                <rect x="4" y="114" width="76" height="28" rx="14" fill="#f7941d"/>
                <text x="42" y="133" text-anchor="middle" fill="#141d38" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800" letter-spacing="0.03em">LOOP ↻</text>
              </g>
            </svg>
          </div>
        </div>
      </div>
      <svg class="rig-bridge" viewBox="0 0 780 68" role="img" aria-label="All three workspace tools connected cleanly to GitHub &amp; DB, Your files, and Terminal">
        <line class="rig-wire is-mint is-static" x1="130" y1="0" x2="130" y2="66"/>
        <line class="rig-wire is-mint is-static" x1="390" y1="0" x2="390" y2="66"/>
        <line class="rig-wire is-mint is-static" x1="650" y1="0" x2="650" y2="66"/>
        <circle class="rig-port-dot is-static" cx="130" cy="64" r="5"/>
        <circle class="rig-port-dot is-static" cx="390" cy="64" r="5"/>
        <circle class="rig-port-dot is-static" cx="650" cy="64" r="5"/>
      </svg>
      <div class="rig-dock" data-id="rig-dock">
        <div class="rig-slot is-live" data-id="slot-1">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="4" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="4" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 5.8v4.4M12 10.2V7a2 2 0 0 0-2-2H5.8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>GitHub &amp; DB</span>
            <span class="rig-live"><i></i>Live</span>
          </div>
          <code>PR #12 · DB · docs</code>
          <span class="rig-slot-sub is-live">MCP connected</span>
        </div>
        <div class="rig-slot is-live" data-id="slot-2">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h5l3 3v9H4V2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 2v3h3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>Your files</span>
            <span class="rig-live"><i></i>Editing</span>
          </div>
          <code>register.js</code>
          <span class="rig-slot-sub is-live">Auto-edit</span>
        </div>
        <div class="rig-slot is-live" data-id="slot-3">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 5l3.5 3L3 11M8 11h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Terminal</span>
            <span class="rig-live"><i></i>Passing</span>
          </div>
          <code>12/12 green</code>
          <span class="rig-slot-sub is-live">Auto-run</span>
        </div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**03 · Agents (40 sec).**
- In `2.5 · CLI / IDE`, you approved every step (`[Y/n]`). Here you hand it a **goal at your desk** (*"Fix `register()` and make tests pass"*).
- **What makes it an Agent is the amber `LOOP ↻`.** It runs auto-edit and auto-run while you watch live, and you can press `Esc` anytime.
- Press ↓ to see what changes when you close your laptop.
{{% /note %}}

---

{{< slide class="navy" auto-animate="true" auto-animate-id="ai-stack" >}}

<div class="stack-rail" data-id="stack-rail" aria-hidden="true">
  <span class="rail-pill is-done">00 LLMs</span>
  <span class="rail-pill is-done">01 MCP</span>
  <span class="rail-pill is-done">02 Skills</span>
  <span class="rail-pill is-bridge is-done">2.5 CLI / IDE</span>
  <span class="rail-pill is-done">03 Agents</span>
  <span class="rail-pill is-now">04 Autonomous</span>
</div>
<div class="stage stack-stage">
  <div class="split stack-split">
    <div class="stack-copy">
      <h2 class="t-big rig-h is-stack">Autonomous<br>Agents.</h2>
      <p class="stack-metaphor">Same loop. Night shift.</p>
      <p class="t-lead">Assign a scoped ticket and close your laptop. The same loop runs unattended, and you wake up to a pull request.</p>
    </div>
    <div class="ai-rig">
      <div class="rig-skills is-compact" data-id="rig-skills">
        <div class="rig-skills-head">
          <span class="rig-skills-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h5l3 3v9H4V2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 2v3h3M6 9h4M6 11.5h2.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><b>Skills &amp; Rules</b><span class="rig-skills-alt">SKILL.md · AGENTS.md</span></span>
          <span class="rig-pill is-done-dark">4 skills active ✓</span>
        </div>
      </div>
      <div class="rig-win" data-id="rig-win">
        <div class="rig-bar">
          <div class="chaos-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="rig-url">cloud-agent · night shift</span>
          <div class="rig-badges">
            <span class="rig-pill is-done">MCP ✓</span>
            <span class="rig-pill is-done">Skills ✓</span>
            <span class="rig-pill is-done">Agent ✓</span>
            <span class="rig-pill is-new">24/7</span>
          </div>
        </div>
        <div class="rig-body is-tight">
          <div class="rig-task-bar is-ticket">
            <span class="rig-task-pill is-amber">TICKET #12</span>
            <span class="rig-task-text">“Fix register() + tests”</span>
            <span class="rig-task-mode is-away">Laptop closed</span>
          </div>
          <div class="rig-shift-row is-r1">
            <span class="rig-time">11:00 PM</span>
            <div class="rig-shift-copy"><b>Assigned on GitHub</b><span>Picked up by cloud agent</span></div>
            <span class="rig-status is-slate">Queued</span>
          </div>
          <div class="rig-shift-row is-ai is-loop-box is-r2">
            <div class="rig-shift-top">
              <span class="rig-time">02:14 AM</span>
              <b class="rig-shift-title">Agent runs the same loop</b>
              <span class="rig-status is-amber">Auto</span>
            </div>
            <svg class="rig-mini-loop" viewBox="0 0 700 68" role="img" aria-label="Loop from branch to edit to npm test with fail and fix retry loop, then open PR #12">
              <rect x="4" y="4" width="116" height="30" rx="8" fill="#ffffff" stroke="#cfd6e3" stroke-width="1.5"/>
              <text x="62" y="24" text-anchor="middle" fill="#141d38" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">branch</text>
              <path d="M124 19 L158 19 M152 14 L158 19 L152 24" fill="none" stroke="#8590a8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <rect x="164" y="4" width="116" height="30" rx="8" fill="#ffffff" stroke="#f7941d" stroke-width="1.8"/>
              <text x="222" y="24" text-anchor="middle" fill="#141d38" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">edit</text>
              <path d="M284 19 L318 19 M312 14 L318 19 L312 24" fill="none" stroke="#f7941d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <rect x="324" y="4" width="136" height="30" rx="8" fill="#ffffff" stroke="#f7941d" stroke-width="1.8"/>
              <text x="392" y="24" text-anchor="middle" fill="#141d38" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">npm test</text>
              <path d="M464 19 L506 19 M500 14 L506 19 L500 24" fill="none" stroke="#1f7a55" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <rect x="512" y="4" width="184" height="30" rx="8" fill="#e9f7f0" stroke="#1f7a55" stroke-width="1.6"/>
              <text x="604" y="24" text-anchor="middle" fill="#1f7a55" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">open PR #12 ✓</text>
              <path class="rig-loop-arc" pathLength="100" d="M392 34 L392 48 Q392 54 386 54 L228 54 Q222 54 222 48 L222 39"/>
              <path class="rig-loop-head" d="M216 44 L222 36 L228 44" fill="none" stroke="#f7941d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
              <g class="rig-loop-pill">
                <rect x="255" y="43" width="104" height="21" rx="10.5" fill="#f7941d"/>
                <text x="307" y="57.5" text-anchor="middle" fill="#141d38" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="800">fail · fix ↻</text>
              </g>
            </svg>
          </div>
          <div class="rig-shift-row is-you is-r3">
            <span class="rig-time">09:00 AM</span>
            <div class="rig-shift-copy"><b>You review PR #12</b><span>Read every line. Approve or reject.</span></div>
            <span class="rig-status is-green">Your call</span>
          </div>
        </div>
      </div>
      <svg class="rig-bridge" viewBox="0 0 780 68" role="img" aria-label="All three workspace tools connected overnight producing PR #12">
        <line class="rig-wire is-mint is-static" x1="130" y1="0" x2="130" y2="66"/>
        <line class="rig-wire is-mint is-static" x1="390" y1="0" x2="390" y2="66"/>
        <line class="rig-wire is-mint is-static" x1="650" y1="0" x2="650" y2="66"/>
        <circle class="rig-port-dot is-static" cx="130" cy="64" r="5"/>
        <circle class="rig-port-dot is-static" cx="390" cy="64" r="5"/>
        <circle class="rig-port-dot is-static" cx="650" cy="64" r="5"/>
      </svg>
      <div class="rig-dock" data-id="rig-dock">
        <div class="rig-slot is-live" data-id="slot-1">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="4" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="4" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 5.8v4.4M12 10.2V7a2 2 0 0 0-2-2H5.8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>GitHub &amp; DB</span>
            <span class="rig-live"><i></i>PR #12</span>
          </div>
          <code>Ready for review</code>
          <span class="rig-slot-sub is-live">Waiting on you</span>
        </div>
        <div class="rig-slot is-live" data-id="slot-2">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h5l3 3v9H4V2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 2v3h3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>Your files</span>
            <span class="rig-live"><i></i>Saved</span>
          </div>
          <code>fix-register</code>
          <span class="rig-slot-sub is-live">Committed</span>
        </div>
        <div class="rig-slot is-live" data-id="slot-3">
          <div class="rig-slot-head">
            <span class="rig-slot-name"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 5l3.5 3L3 11M8 11h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Terminal</span>
            <span class="rig-live"><i></i>CI green</span>
          </div>
          <code>12/12 passing</code>
          <span class="rig-slot-sub is-live">Verified</span>
        </div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**04 · Autonomous Agents (35 sec).**
- Same loop as `03 · Agents`, except nobody is watching or hitting `Esc` at 2 AM. Your **spec, tests, skills, and morning PR review** are the safety net.
- 11 PM you assign ticket #12; 2 AM it branches, edits, tests, and opens PR #12; 9 AM **you** still read every line and decide what ships.
- Next slide: put all five side by side in one glance.
{{% /note %}}

---

<div class="stage tight" data-step-fragments>
  <div class="bp-head">
    <h2 class="t-mid in">All five, <span class="mark" style="--md:0.55s;">one pull request.</span></h2>
    <div class="bp-journey in d2" aria-label="Journey from Ticket #12 to PR #12">
      <span class="bp-j-from">Ticket #12</span>
      <svg class="bp-j-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span class="bp-j-to">PR #12</span>
    </div>
  </div>
  <div class="bp-flow">
    <div class="bp-card fragment" data-fragment-index="1">
      <div class="bp-top">
        <span class="bp-num">00</span>
        <span class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg></span>
      </div>
      <b class="bp-name">LLM</b>
      <span class="bp-hook">The Brain</span>
      <p class="bp-ex">Reads the ticket, replies in text.</p>
      <span class="bp-tag">Text only</span>
    </div>
    <div class="bp-card fragment" data-fragment-index="2">
      <span class="bp-arrow" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5"/></svg></span>
      <div class="bp-top">
        <span class="bp-num">01</span>
        <span class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v4M15 3v4M7 7h10v4a5 5 0 0 1-10 0V7zM12 16v5"/></svg></span>
      </div>
      <b class="bp-name">MCP</b>
      <span class="bp-hook">The Plugs</span>
      <p class="bp-ex">Pulls GitHub, DB &amp; docs live.</p>
      <span class="bp-tag">No pasting</span>
    </div>
    <div class="bp-card fragment" data-fragment-index="3">
      <span class="bp-arrow" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5"/></svg></span>
      <div class="bp-top">
        <span class="bp-num">02</span>
        <span class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12l2 2 4-4M9 17h6"/></svg></span>
      </div>
      <b class="bp-name">Skills</b>
      <span class="bp-hook">The Playbook</span>
      <p class="bp-ex">Applies saved tests &amp; style.</p>
      <span class="bp-tag">No repeating</span>
    </div>
    <div class="bp-card is-loop fragment" data-fragment-index="4">
      <span class="bp-arrow" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5"/></svg></span>
      <div class="bp-top">
        <span class="bp-num">03</span>
        <span class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/></svg></span>
      </div>
      <b class="bp-name">Agent</b>
      <span class="bp-hook">The Loop</span>
      <p class="bp-ex">Edits &amp; runs tests till green.</p>
      <span class="bp-tag">Self-fixes</span>
    </div>
    <div class="bp-card is-amber fragment" data-fragment-index="5">
      <span class="bp-arrow" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5"/></svg></span>
      <div class="bp-top">
        <span class="bp-num">04</span>
        <span class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></span>
      </div>
      <b class="bp-name">Autonomous</b>
      <span class="bp-hook">Night-Shift Agent</span>
      <p class="bp-ex">Same loop solo, opens PR #12.</p>
      <span class="bp-tag">Laptop closed</span>
    </div>
  </div>
  <div class="bp-base">
    <div class="bp-base-left">
      <span class="bp-base-tag">The Foundation</span>
      <div class="bp-chips">
        <span class="bp-chip">Git &amp; GitHub</span>
        <span class="bp-chip">APIs</span>
        <span class="bp-chip">1 Lang + SQL</span>
      </div>
    </div>
    <div class="bp-base-you fragment" data-fragment-index="6">
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-8.5"/></svg>
      <span>YOU review PR #12 &amp; merge</span>
    </div>
  </div>
</div>

{{% note %}}
**0:23 · The big picture · Six clicks (Space or ↓).**
- Give each word a two-word hook so all five stick together as one relay from Ticket #12 to PR #12:
  1. **00 LLM (The Brain):** reads the ticket, replies in text.
  2. **01 MCP (The Plugs):** pulls GitHub, DB, and docs live. No pasting.
  3. **02 Skills (The Playbook):** applies saved tests and style (`SKILL.md`, `AGENTS.md`, Gems). No repeating.
  4. **03 Agent (The Loop):** edits and runs tests till green. Self-fixes inside your CLI / IDE.
  5. **04 Autonomous (Night-Shift Agent):** same loop solo with the laptop closed; opens PR #12.
  6. **Click 6:** And sitting underneath all five? **The Foundation** (`Git & GitHub`, `APIs`, `1 Lang + SQL`), because **you** review PR #12 and decide whether it merges.
{{% /note %}}

---

{{< slide class="amber" >}}

<div class="stage">
  <div class="split five-split">
    <div class="five-copy">
      <p class="t-lead in">You do not need all five tonight.</p>
      <h2 class="t-big"><span class="line"><span class="d2">Own the base.</span></span><span class="line"><span class="d3">Use AI <span class="mark" style="--md:1.1s;">now.</span></span></span></h2>
      <p class="t-small in d4" style="max-width:29ch;color:rgba(20,29,56,0.78);">Use LLMs inside your CLI or IDE today, one step at a time. Add MCP and Skills as you grow. Unlock Agents once you can catch their mistakes.</p>
    </div>
    <div class="five-stack" aria-label="Ground-up roadmap from The base through Use today, When ready, Skill gate, and Unlock later">
      <div class="five-tier is-later" style="--i:4;">
        <div class="five-tier-head">
          <span class="five-tier-kicker">UNLOCK LATER</span>
          <span class="five-tier-sub">After the gate</span>
        </div>
        <div class="five-pair">
          <div class="five-tile is-later">
            <span class="five-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/></svg></span>
            <div class="five-tile-copy">
              <span class="five-tile-top"><span class="five-num">03</span><b>Agents</b></span>
              <span class="five-tile-hook">The Loop</span>
            </div>
          </div>
          <div class="five-tile is-later">
            <span class="five-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></span>
            <div class="five-tile-copy">
              <span class="five-tile-top"><span class="five-num">04</span><b>Autonomous</b></span>
              <span class="five-tile-hook">Night-Shift Agent</span>
            </div>
          </div>
        </div>
      </div>
      <div class="five-gate" style="--i:3;">
        <span class="five-gate-line" aria-hidden="true"></span>
        <span class="five-gate-pill">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.6"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></svg>
          <span>Skill gate: read a diff &amp; catch mistakes</span>
        </span>
        <span class="five-gate-line" aria-hidden="true"></span>
      </div>
      <div class="five-tier is-ready" style="--i:2;">
        <div class="five-tier-head">
          <span class="five-ready-pill">WHEN READY</span>
          <span class="five-tier-sub">As your workflow grows</span>
        </div>
        <div class="five-pair">
          <div class="five-tile is-ready">
            <span class="five-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v4M15 3v4M7 7h10v4a5 5 0 0 1-10 0V7zM12 16v5"/></svg></span>
            <div class="five-tile-copy">
              <span class="five-tile-top"><span class="five-num">01</span><b>MCP</b></span>
              <span class="five-tile-hook">The Plugs</span>
            </div>
          </div>
          <div class="five-tile is-ready">
            <span class="five-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12l2 2 4-4M9 17h6"/></svg></span>
            <div class="five-tile-copy">
              <span class="five-tile-top"><span class="five-num">02</span><b>Skills</b></span>
              <span class="five-tile-hook">The Playbook</span>
            </div>
          </div>
        </div>
      </div>
      <div class="five-tier is-today" style="--i:1;">
        <div class="five-tier-head">
          <span class="five-today-pill"><i></i>USE TODAY</span>
          <span class="five-tier-sub">Claude Code · Gemini CLI · Cursor</span>
        </div>
        <div class="five-pair">
          <div class="five-tile is-today">
            <span class="five-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg></span>
            <div class="five-tile-copy">
              <span class="five-tile-top"><span class="five-num">00</span><b>LLMs</b></span>
              <span class="five-tile-hook">The Brain</span>
            </div>
          </div>
          <div class="five-tile is-today">
            <span class="five-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M8 10l3 2.5L8 15M13 15h4"/></svg></span>
            <div class="five-tile-copy">
              <span class="five-tile-top"><span class="five-num is-bridge">2.5</span><b>CLI / IDE</b></span>
              <span class="five-tile-hook">In your repo, step by step</span>
            </div>
          </div>
        </div>
      </div>
      <div class="five-base" style="--i:0;">
        <div class="five-base-head">
          <b>The base</b>
          <span class="five-now">OWN FIRST</span>
        </div>
        <div class="five-base-rows">
          <div class="five-base-row">
            <span class="five-row-label">UNI CORE</span>
            <div class="five-chips"><i>1 Language</i><i>DSA</i><i>OOP</i><i>Databases</i><i>Soft skills</i></div>
          </div>
          <div class="five-base-row">
            <span class="five-row-label">REAL WORK</span>
            <div class="five-chips"><i>Git &amp; GitHub</i><i>APIs</i><i>SQL</i><i>Frameworks</i><i>Real projects</i></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

{{% note %}}
**Pause here.** Read the stack from the bottom up as it rises into place:
- **Own first (`The base`):** both foundations from Acts 1 and 2 together: **Uni core** (`1 Language`, `DSA`, `OOP`, `Databases`, `Soft skills`) and **Real work** (`Git & GitHub`, `APIs`, `SQL`, `Frameworks`, `Real projects`).
- **Use today:** crisp white card with `00 LLMs` (`The Brain`) and `2.5 CLI / IDE` (`In your repo, step by step`: Claude Code, Gemini CLI, Cursor). You still approve one step at a time.
- **When ready:** `01 MCP` (`The Plugs`) and `02 Skills` (`The Playbook`) as your workflow grows.
- **Skill gate:** unlocked by skill, not a calendar date. Read a diff and catch mistakes.
- **Unlock later:** dashed `03 Agents` (`The Loop`) and `04 Autonomous` (`Night-Shift Agent`) above the gate.
- "That brings us to the exact daily muscle that opens the gate." ↓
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
- This is the exact muscle that unlocks the top steps.
- Every layer we just saw, from LLMs to overnight agents, creates more code for *you* to read.
- Weekly habit: open one file you didn't write and explain what it does in five lines, out loud.
- Bridge ↓: "Before we move on, Checkpoint 2. Four quick habits."
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip"></span><span class="pip"></span><span class="pip"></span><span class="pips-label">1 of 4 · CHECKPOINT 2</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-right">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 03</span>
      <p class="poll-statement">“Open a pull request to yourself. Then approve it.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-right fragment" data-fragment-index="1">RIGHT</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway fragment" data-fragment-index="1">One clean diff of everything you and AI changed. Read it like a stranger wrote it.</p>
    </div>
  </div>
</div>

{{% note %}}
**Checkpoint 2, Round 1 of 4 (1 click).** Sounds silly: who reviews their own work? That is the point: with AI, you did not write all of it. Connects back to GitHub & PRs in Section 2. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip"></span><span class="pip"></span><span class="pips-label">2 of 4 · CHECKPOINT 2</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-wrong">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 04</span>
      <p class="poll-statement">“Give the agent access to everything. More context, better code.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-wrong fragment" data-fragment-index="1">WRONG</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway fragment" data-fragment-index="1">More context, yes. More access, no. Give it only what the task needs.</p>
    </div>
  </div>
</div>

{{% note %}}
**Checkpoint 2, Round 2 of 4 (1 click).** The second sentence is true, and that is the trap. Context is what it reads. Access is what it can break: your database, your keys, your main branch. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip"></span><span class="pips-label">3 of 4 · CHECKPOINT 2</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-wrong">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 05</span>
      <p class="poll-statement">“Have one AI write the PR and a second AI review it before you merge.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-wrong fragment" data-fragment-index="1">WRONG</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway fragment" data-fragment-index="1">Two AIs agreeing still leaves zero humans who understand what is about to ship.</p>
    </div>
    <p class="poll-ps fragment" data-fragment-index="2"><span class="poll-ps-star" aria-hidden="true">*</span><span>well, at least not yet…</span></p>
  </div>
</div>

{{% note %}}
**Checkpoint 2, Round 3 of 4 (2 clicks).** Big room splitter right after the PR round: sounds like a clever hack ("Claude writes, Gemini reviews!").
- Click 1: slam WRONG and land the explanation.
- Click 2: pause half a beat, smile, and pop in `* well, at least not yet…` for an honest laugh before moving on. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="pips" aria-hidden="true"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pips-label">4 of 4 · CHECKPOINT 2</span></div>
<div class="stage poll-stage" data-step-fragments>
  <div class="poll-wrap is-right">
    <div class="poll-card in">
      <span class="poll-kicker">HABIT 06</span>
      <p class="poll-statement">“Delete code that works.”</p>
      <div class="poll-choices" aria-hidden="true"><span class="poll-choice">Wrong</span><span class="poll-choice">Right</span></div>
      <span class="poll-stamp is-right fragment" data-fragment-index="1">RIGHT</span>
    </div>
    <div class="poll-foot">
      <p class="poll-takeaway fragment" data-fragment-index="1">If you cannot explain it, it is not yours yet. Especially while you are learning.</p>
    </div>
  </div>
</div>

{{% note %}}
**Checkpoint 2, Round 4 of 4 (1 click).** Sounds crazy. Let them laugh, then RIGHT. If AI wrote it and you cannot explain it, delete it and write it yourself.
- Emphasize on stage: **this is especially for while you are learning now**, when building the mental model matters more than shipping one feature fast.
- Bridge → Act 3: "Why do these habits matter so much? Because AI is a multiplier."
{{% /note %}}

{{% /section %}}
