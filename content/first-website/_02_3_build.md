+++
outputs = ["Reveal"]
weight = 6
+++

{{% section %}}

{{< fw-pips step="3" >}}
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
**0:26 · Step 3, the idea (1 min, plays itself).**
- Only HTML: ugly, but everything is there. CSS lands: now it looks real. JavaScript: now it answers when you click.
- "When something breaks, ask which of the three it is. That one question saves you an hour."
- The cards are fake. They are just text in `app.js`. First make the page work, then give it real data. ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live step="3" done="Built." sum="The page works. It is still ugly." title="Fake the data first." do="Build it. Open it. Post a project." commit="Build the page with fake cards" >}}
=== ai
Follow <b>SPEC.md</b>. Build version 1 with 4 fake projects in an array.

<em>index.html</em> the page, the filters, and the post form
<em>style.css</em> simple cards, phone first. Project name big, role needed clear.
<em>app.js</em> show projects, filter by role needed, add a project

Rules:
- plain script tags, small clear functions, no frameworks, no build step
- keep projects in the array only: <u>no localStorage</u>, no database yet
- show what people type with <u>textContent</u>, as plain text

Then tell me what each file does, in one line each.
{{< /fw-live >}}

{{% note %}}
**0:27 · Step 3, live (9 min) · 1 click when you are back. Suggested tool: Antigravity, new session.**
- The prompt starts with `SPEC.md`, so a fresh session knows everything it needs.
- Generate, open in the browser, click the filters. Then post one project by hand, with the form. Do not refresh yet: step 5 needs that surprise.
- Keep the "no localStorage" rule. Without it, AI often saves in the browser by itself, and then nothing is lost in step 5.
- Read `app.js` with the room. Pick one function and ask a student to explain it. That is the "you check" part.
- Keep the `textContent` rule. A whole room will type into this form later. If nobody asks, do not stop on it.
- Commit and push. →
{{% /note %}}

{{% /section %}}
