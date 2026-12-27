+++
outputs = ["Reveal"]
weight = 5
+++

{{% section %}}

{{< slide class="amber" >}}

<div class="stage s1 fw fw-ship" data-play="900" data-step-fragments>
  <h1 class="t-huge fw-h"><span class="line"><span>Phones out.</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.8s;">Again.</span></span></span></h1>
  <p class="fw-ship-p in d4">Open it. Post your card.</p>
  <p class="fw-ship-u fragment" data-step="2">AI can copy the code.<br>It cannot copy <span class="s1-key">your users.</span></p>
  <div class="fw-ship-qr in d3">{{< fw-demo part="qr" >}}<b>{{< fw-demo >}}</b></div>
  <div class="fw-room" aria-hidden="true"><i style="--i:0;"></i><i style="--i:3;"></i><i style="--i:1;"></i><i style="--i:5;"></i><i style="--i:2;"></i><i style="--i:6;"></i></div>
</div>

{{% note %}}
**1:11 · The payoff (4 min) · 1 click.** Same words as the first slide. Same phones. Now something opens.
- "Phones out. Again." Smile. Let them scan.
- Switch to the live board on the projector and refresh every few seconds. Read names out loud as cards arrive.
- Then, quietly: "Look at the bottom of the screen. That robot has been laying a cable since the first slide. It just arrived."
- Click, once the cards are in: "Anyone can generate this page in an afternoon. But you are real people, and you just used it. That part is hard to fake." If someone asks whether AI makes a project like this worthless, this is the answer.
- Someone will try `<script>` or Sami's line. Celebrate them. It does not work, and now everyone knows why. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

<div class="stage s1 fw fw-log" data-play="1200 2300 3400 4500 5600 6700 8200">
  <h2 class="t-big fw-h"><span class="line"><span>Six commits. <span class="mark" style="--md:0.7s;">One real site.</span></span></span></h2>
  <div class="fw-term in d2"><p class="fw-cmd"><code>$ git log --reverse</code></p>
    <ol>
      <li data-on="1"><code>Write the plan</code><b>Decide before you prompt.</b></li>
      <li data-on="2"><code>Build the page with fake cards</code><b>One problem at a time.</b></li>
      <li data-on="3"><code>Redesign it with a skill</code><b>Borrow an expert’s playbook.</b></li>
      <li data-on="4"><code>Save cards in Supabase</code><b>Read the reply, not the vibes.</b></li>
      <li data-on="5"><code>Lock the listings table</code><b>Read the code that works.</b></li>
      <li data-on="6"><code>Open the door</code><b>Give people a link.</b></li>
    </ol>
  </div>
  <p class="fw-log-end" data-on="7">None of these six is about <span class="s1-key">Supabase.</span></p>
</div>

{{% note %}}
**1:15 · What you really learned (2 min, plays itself).**
- Read the right side only. Each line is something they saw happen today, not a rule from a book.
- "None of these six is about Supabase. Do the same six in PHP and MySQL, tonight." ↓
{{% /note %}}

---

<div class="stage s1 fw fw-free" data-play="1100 2700 3900">
  <h2 class="t-big fw-h"><span class="line"><span>Same AI.</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">No lever.</span></span></span></h2>
  <p class="t-lead fw-free-p in d3">You decide. It types. You check.</p>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-slot >}}
  {{< fw-who kind="you" x="900" s="1.9" class="fw-kicker" >}}{{< fw-who kind="bot" x="1230" s="1.5" class="fw-freed" >}}
  <span class="fw-say is-bot" style="left:1230px;top:476px;" aria-hidden="true" data-on="3">What is the plan?</span>
  <div class="tk-tonight in d5"><b>Tonight</b><span>Put one old project online. Even the ugly one.<br>In the README: what broke, and the fix.</span></div>
</div>

{{% note %}}
**1:17 · Same AI, no lever (1 min, plays itself).**
- The slot machine is back. This time it falls over, and the robot that was stuck inside asks: "What is the plan?"
- "It was always the same AI. You changed."
- Tonight's homework is tiny: take one old project, even the ugly one, and put it online. Send the link to one person.
- Then three lines in the README: what broke, how you noticed, what you changed. Use today as the example: "Sami deleted every card. We saw an empty page. We took back `GRANT ALL` and turned on Row Level Security." That story says more about you than a perfect project. ↓
{{% /note %}}

---

{{< slide class="amber" >}}

<div class="stage s1 fw fw-turn" data-play="1100 2500 4100 5300">
  <h2 class="t-big fw-h"><span class="line"><span>Your turn. <span class="mark" style="--md:0.7s;">Version 2.</span></span></span></h2>
  <div class="fw-mis is-1 in d2"><em>Mission 1</em><h3>Find partners by course</h3><p>A <code>courses</code> table, a foreign key, one more filter.</p></div>
  <div class="fw-mis is-2 in d3"><em>Mission 2</em><h3>HTU students only</h3><p>Supabase Auth, and a policy: <code>@htu.edu.jo</code> can post. You can edit only your own card.</p></div>
  <span class="fw-floor" aria-hidden="true"></span>
  <span class="fw-mail is-1" aria-hidden="true">sami@gmail.com</span><span class="fw-mail is-2" aria-hidden="true">lina@htu.edu.jo</span>
  <svg class="fw-guardbot" viewBox="-130 -205 290 205" aria-hidden="true"><g class="fw-body">{{< fw-robot >}}<g class="fw-shield"><path d="M96-128Q122-108 150-110V-62Q150-26 96-6Q42-26 42-62V-110Q70-108 96-128Z"/><path class="fw-shl" d="M80-62V-76A16 16 0 0 1 112-76V-62"/><rect x="74" y="-64" width="44" height="34" rx="6"/></g></g></svg>
  <div class="fw-door2" aria-hidden="true"><b>HTU</b></div>
  <span class="fw-say is-no" style="left:1030px;top:538px;" aria-hidden="true" data-on="2" data-off="3">Not HTU.</span>
  <span class="fw-say is-bot" style="left:1030px;top:538px;" aria-hidden="true" data-on="4">Hi Lina.</span>
</div>

{{% note %}}
**1:18 · Version 2 (2 min, plays itself).**
- Fork the repo. Two missions, and both use exactly today's loop: plan, build, save, lock, ship.
- Mission 1 is pure SQL: `courses`, a foreign key, a filter.
- Mission 2 is the real world: login, and policies that check the email and the owner.
- "First one to ship it, send me the link on LinkedIn. A link. Not a screenshot." →
{{% /note %}}

{{% /section %}}
