+++
outputs = ["Reveal"]
weight = 6
+++

{{% section %}}

{{< slide class="amber" >}}

{{< fw-pips step="3" >}}
{{< fw-chapter step="3" a="lina" say="I can’t click a plan." b="bot" say2="Ready when you are." goal="Make it work. Ugly is fine." >}}

{{% note %}}
**11:55 · Title: Build (15 sec) · 2 clicks: the answer, then the word.**
- "Nice plan. But nobody can click a plan."
- The letters are plain gray buttons. "It will work, and it will be ugly. That is on purpose: one problem at a time." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live step="3" done="Built." sum="The page works. It is still ugly." title="Fake the data first." do="Build it. Open it. Post a project." commit="Build the page with fake cards" >}}
=== ai
Follow <b>SPEC.md</b>. Build version 1, and <u>nothing extra</u>.

<em>index.html</em> the page, the filters, and the post form
<em>style.css</em> only the layout, phone first. <u>No design yet.</u>
<em>app.js</em> show projects, filter by role needed, add a project

It must open with a <u>double click</u>. Nothing to install.
Show what people type as <u>plain text</u>, never as HTML.

Then tell me what each file does, in one line each.
{{< /fw-live >}}

{{% note %}}
**11:55 · Step 3, live (8 min) · 1 click when you are back. Suggested tool: Antigravity, new session.**
- Open a new chat, and say why the prompt starts like that: "This is a new chat, so I have to tell it: follow `SPEC.md`." They will remember this line in step 4.
- Generate, open in the browser, click the filters. Then post one project by hand, with the form. Do not refresh yet: step 5 needs that surprise.
- "You know these three files from your course. AI types them today, and you check." The cards are fake: they are just text in `app.js`. First make the page work, then give it real data.
- Every line is something the room can check without reading code: three files, a double click, no design yet.
- There is no rule about saving here, because `SPEC.md` already says "Not now: saving". That is what a plan is for. Look at the plan before you build: if AI wrote that it saves in the browser, ask it to take that out.
- "No design yet" keeps the page ugly on purpose, so step 4 has a job to do. If AI makes it pretty anyway, laugh and go on.
- Read `app.js` with the room. Pick one function and ask a student to explain it. That is the "you check" part.
- Keep the "plain text" line. A whole room will type into this form later. If somebody asks: "If I type a tag in the form, I want to see the tag. I do not want it to run."
- Commit and push.
- Bridge: "It works. For now." ↓
{{% /note %}}

---

{{< fw-pips step="3" >}}
<div class="stage s1 fw fw-three" data-play="1000" data-step-fragments>
  <h2 class="t-big fw-h2 fw-qa" data-off="3"><span class="line"><span>It works!</span></span></h2>
  <h2 class="t-big fw-h2" data-on="3" data-off="4"><span class="line"><span>It broke.</span></span><span class="line"><span class="d1">Where do</span></span><span class="line"><span class="d2">you <span class="mark" style="--md:0.7s;">look?</span></span></span></h2>
  <h2 class="t-big fw-h2" data-on="4"><span class="line"><span>Three files.</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">Three jobs.</span></span></span></h2>
  <dl class="fw-files" data-on="4">
    <div><dt>index.html</dt><dd>The bones.</dd><dd class="is-code">&lt;h3&gt;Campus Eats&lt;/h3&gt;</dd></div>
    <div><dt>style.css</dt><dd>The looks.</dd><dd class="is-code">.card { border-radius: 14px; }</dd></div>
    <div><dt>app.js</dt><dd>The brain.</dd><dd class="is-code">button.onclick = showDesign;</dd></div>
  </dl>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-who kind="bot" x="300" s="1.35" class="fw-fixer" >}}
  <span class="fw-say is-bot" style="left:300px;top:496px;" aria-hidden="true" data-on="1" data-off="3">One tiny fix. Done!</span>
  <span class="fw-say is-bot" style="left:300px;top:496px;" aria-hidden="true" data-on="3" data-off="4">Works for me!</span>
  <div class="fw-alive" aria-hidden="true">
    <svg class="fw-al-back" viewBox="0 0 1680 940">
      <g class="is-bones"><path transform="translate(1010 764) rotate(0)" d="M-10 0V96C-34 90-38 118-14 122C-14 140 14 140 14 122C38 118 34 90 10 96V0Z"/><path transform="translate(1384 764) rotate(0)" d="M-10 0V96C-34 90-38 118-14 122C-14 140 14 140 14 122C38 118 34 90 10 96V0Z"/><path transform="translate(718 500) rotate(22)" d="M-10 0V96C-34 90-38 118-14 122C-14 140 14 140 14 122C38 118 34 90 10 96V0Z"/><path transform="translate(1676 500) rotate(-22)" d="M-10 0V96C-34 90-38 118-14 122C-14 140 14 140 14 122C38 118 34 90 10 96V0Z"/></g>
      <g class="is-limbs"><path d="M1010 760V872"/><path d="M1384 760V872"/><path class="is-down" d="M716 500L672 612"/><path class="is-down" d="M1678 500L1722 612"/><path class="is-up" d="M716 500L668 392"/><path class="is-up is-wave" d="M1678 500L1726 392"/></g>
      <g class="is-shoes"><path d="M984 900V872Q984 858 998 858H1022Q1030 874 1062 878Q1074 882 1074 900Z"/><path d="M1358 900V872Q1358 858 1372 858H1396Q1404 874 1436 878Q1448 882 1448 900Z"/></g>
      <g class="is-eyes"><circle cx="1148" cy="100" r="38"/><circle cx="1246" cy="100" r="38"/><path class="is-shut" d="M1126 96Q1148 114 1170 96M1224 96Q1246 114 1268 96"/><g class="is-pupils"><circle cx="1148" cy="96" r="16"/><circle cx="1246" cy="96" r="16"/></g></g>
      <g class="is-hat"><path class="st-cap" d="M1107 32L1197 0L1287 32L1197 64Z"/><path class="st-tassel" d="M1272 34V84"/></g>
    </svg>
    {{< fw-site class="is-big" >}}
  </div>
  <span class="fw-say is-you" style="left:1500px;top:14px;" aria-hidden="true" data-on="7">Found one!</span>
  {{< fw-clicks "2 3:1300" "4" "5" "6 7:1400" >}}
</div>

{{% note %}}
**12:03 · It broke (2 min) · 4 clicks.** Talk about each file before the next click.
- "This is what we have now. It works!" Then AI makes one tiny fix. You know this feeling: it is 2 AM again.
- Click 1: press the same filter we pressed a minute ago. The page dies. And AI says: "Works for me!" Let them laugh, then ask: "It broke. Where do you look?" Wait for real answers.
- Click 2: "We have three files, and each one has one job." `index.html` is the bones. The page stands up again. Ugly, but every word is there. Its eyes are closed.
- Click 3: `style.css`. Same words, now dressed: colors, shoes, a cap. It looks real, but it is still asleep. Press a button and nothing happens.
- Click 4: `app.js`. It wakes up. The same press as before, and now the page answers: "Found one!"
- Now answer the question: "A word is wrong? The bones. It looks wrong? The looks. You press and nothing happens? The brain. That one question saves you an hour." And Git takes us back one second, if we need it.
- Bridge: "This drawing has nice clothes. Ours does not: our `style.css` is almost empty. And somebody honest is about to see it." →
{{% /note %}}

{{% /section %}}
