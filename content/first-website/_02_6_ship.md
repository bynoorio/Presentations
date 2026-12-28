+++
outputs = ["Reveal"]
weight = 9
+++

{{% section %}}

{{< slide class="amber" >}}

{{< fw-pips step="6" >}}
{{< fw-chapter step="6" a="lina" say="It works on my laptop!" b="boss" say2="Got a link?" goal="Let everyone in." >}}

{{% note %}}
**12:32 · Title: Ship (15 sec) · 2 clicks: the answer, then the word.**
- The room has heard both lines before. Say nothing, and let them finish it for you: "It works on my laptop!" "Got a link?"
- The letters are phones now, and they light up one by one. ↓
{{% /note %}}

---

{{< fw-pips step="6" >}}
<div class="stage s1 fw fw-home is-day" data-play="" data-step-fragments>
  <h2 class="t-big fw-h2"><span class="line"><span>Now open</span></span><span class="line"><span class="d1"><span class="mark" style="--md:0.7s;">the door.</span></span></span></h2>
  <div class="fw-count" data-on="3"><b data-counts="0:1 3:2 4:3 5:4" data-from="1">4</b><span>visitors.<br>And counting.</span></div>
  <span class="fw-floor" aria-hidden="true"></span>
  {{< fw-house open="true" >}}
  {{< fw-tile class="is-pin fw-out" >}}
  {{< fw-who kind="mom" x="880" s="1.7" >}}{{< fw-who kind="omar" x="1200" s="1.7" >}}{{< fw-who kind="boss" x="1480" s="1.7" >}}
  <span class="fw-say" style="left:880px;top:560px;" aria-hidden="true" data-on="3">So pretty!</span>
  <span class="fw-say is-high" style="left:1200px;top:462px;" aria-hidden="true" data-on="4">Hey, I do backend!</span>
  <span class="fw-say" style="left:1480px;top:560px;" aria-hidden="true" data-on="5">Who built this?</span>
  {{< fw-clicks "1 2:1200" "3" "4" "5" >}}
</div>

{{% note %}}
**12:32 · Step 6, the idea (1 min) · 4 clicks.** The house from the beginning.
- "Same house. Same people outside."
- Click 1: the door opens, the sign changes, and the card walks out.
- One click for each visitor. Mom sees it. Omar sees it: "Hey, I do backend!" Her card changes too: "Omar is in!" Pause here. That is the partner Lina lost in the group chat, and the story started with that. The recruiter asks who built it.
- "Nothing about the code changed. Only the address." ↓
{{% /note %}}

---

{{< slide class="navy" >}}

{{< fw-live step="6" done="Shipped." sum="One link. It opens on any phone." title="Flip the switch." do="Push. Turn on Pages. Wait a few minutes." >}}
=== terminal
<b>echo</b> <u>"https://YOU.github.io/partner-finder/"</u> &gt;&gt; README.md
<b>git</b> add .
<b>git</b> commit -m <u>"Open the door"</u>
<b>git</b> push
=== click GitHub
Settings, then <b>Pages</b>.
Deploy from a branch: <b>main</b>, <b>/ (root)</b>, Save.
=== click Any phone
A few minutes later: <b>https://YOU.github.io/partner-finder/</b>
{{< /fw-live >}}

{{% note %}}
**12:33 · Step 6, live (4 min) · 1 click when you are back.**
- The first line adds the live link to the README, so this commit has something in it. Use your own GitHub name in place of YOU.
- "The code has been on GitHub since step 1. We only turn on the light."
- While Pages builds, walk through the six commits on GitHub.
- GitHub says Pages can take up to 10 minutes. Keep talking, and refresh now and then.
- Before class: put a finished copy online in a repo with a **different name**, and keep its link ready. The name `partner-finder` must stay free, because step 1 creates it live. The QR on the next slide opens `partner-finder`, so if you use the backup, share its link yourself. →
{{% /note %}}

{{% /section %}}
