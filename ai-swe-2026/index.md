# The AI-Augmented Software Engineer: Beyond Code Generation

> How to stay valuable when AI writes the code: the junior bar in 2026, and LLMs, MCP, skills, and agents in plain words.

- Speaker: Mohammad Noor Abu Khlaif (https://bynoor.io/)
- Date: November 2026
- Event: IEEE SoftVerse, University of Jordan, Amman
- Audience: Students and engineers
- Slides: https://present.bynoor.io/ai-swe-2026/
- About this talk: https://bynoor.io/speaking/#ai-swe-2026
- In Arabic: https://bynoor.io/ar/speaking/#ai-swe-2026
- Languages available: Slides in English; delivered live in English or Arabic.
- Newer version: [Are You Learning the Wrong Things?](https://present.bynoor.io/learn-right/index.md) (slides: https://present.bynoor.io/learn-right/)

## What it covers

- How the junior engineering bar moved from 2017 to 2026, and which skills stayed the foundation
- Three job basics that AI made essential: Git and GitHub, APIs, and one language with SQL
- The AI stack step by step: LLMs, MCP, skills, agents, and autonomous agents in one bug fix
- How AGENTS.md keeps a team's rules where AI follows them every time
- Why reading code matters more when AI writes ten times as much of it
- The story of The Wizard, from a real production platform

Topics: AI-Augmented Software Engineering; Model Context Protocol (MCP); Autonomous AI Agents; Agent Skills; AI Developer Platforms; Software Engineering Fundamentals


## Slides

### Your first salary?

Shout a number. Any number.

350 – 550

JOD a month. Agencies and small software houses.

600 – 1,000

JOD a month. Local and regional tech. Strong full-stack juniors.

Multinationals, in Amman

1,500 – 2,000+

JOD a month. Amazon, Expedia, Careem, and peers.

### Writing syntax got you hired.

### AI writes it for free.

### So what separates those offers?

BEFORE I ANSWER

### Hi, I’m Noor.

Software engineer at Expedia Group.

Hi, I’m Noor.

### I sat in these chairs.

#### Computer Engineering, University of Jordan.

MY PATH

### Nine years. Four stops.

2017 JU Taught Java, C++, OOP

2017–2019 Atypon Intern to Full-Stack

2019–2021 Amazon SDE

2021–now Expedia SDE III NOW

Since I sat there, the bar moved.

2017

### The junior bar.

Five skills got you hired.

Spring / Node · Real projects Extra mile

2017 · HIRED

One language

Problem solving (DSA)

OOP

Databases

Soft skills

2026

### The junior bar moved.

The foundation stayed.
Bonus became baseline.

2026 · HIRED

03Prove it’s right

02Explain it out loud

01Use AI on purpose

Spring / Node · Real projects Now expected

2017 bar

The Foundation Still required

One language

Problem solving (DSA)

OOP

Databases

Soft skills

AI wrote it. Now they ask:

### Why?

---

### Needed before. Essential now.

Three job basics AI made non-negotiable.

### Git & GitHub.

Before: how teams didn’t overwrite each other.
Now: how bad AI code gets caught.

Git · your machine

$ git switch -c fix-login
$ git commit -m "Fix login"
$ git push

Open PR GitHub · Pull Request

Where a human reads the diff before AI code hits main.

### How apps call each other.

Websites, mobile apps, and AI tools all speak the same language: APIs.

Client · App or AI POST /login

Request → ← JSON + Status

Server · API Checks DB

200
OK

401
Who are you?

404
Not here

500
We broke it

### Java

is enough.

+ SQL

The language is not the point.

SELECT u.name, o.total
FROM users u
JOIN orders o
ON o.user_id = u.id
WHERE o.total > 100;

---

Five words you hear everywhere.

### The AI stack. Plain words.

LLMs · MCP · Skills · Agents · Autonomous

01 LLMs 02 MCP 03 Skills 04 Agents 05 Autonomous

### LLMs.

A brain in a chat box.

ChatGPT, Claude, Gemini. Great at explaining and drafting. Blind to your repo unless you paste it in.

You
Why is LoginService crashing?+ pasted 40 lines & stack trace

LLM
Line 14: user can be null. Check before reading user.password.

Stops here. It can only reply with text.

01 LLMs 02 MCP 03 Skills 04 Agents 05 Autonomous

### MCP.

USB-C for AI.

One standard plug so AI connects straight to your real tools. No more pasting screenshots.

LLM

MCP

GitHub reads PRs & diffs

Postgres inspects your tables

Team Docs reads internal wikis

Ask “Why did PR #12 fail?” → it reads the diff itself.

01 LLMs 02 MCP 03 Skills 04 Agents 05 Autonomous

### Skills.

Your team’s saved playbook.

A plain markdown file inside your repo with rules the AI has to follow every single time.

AGENTS.md Repo rules

- ✓Always write JUnit tests

- ✓Check auth on every endpoint

- ✓Run mvn test before finishing

- ✓Keep PRs small & readable

01 LLMs 02 MCP 03 Skills 04 Agents 05 Autonomous

### Agents.

The chat box gets hands.

It edits files, runs commands, sees the error, and tries again in a loop until it passes.

01 Edits LoginService.java

02 Runs mvn test → 1 test failed

03 Reads the error & fixes the bug

04 Re-runs mvn test → All green

01 LLMs 02 MCP 03 Skills 04 Agents 05 Autonomous

### Autonomous.

An agent on the night shift.

Hand it a clear, scoped ticket and close your laptop. You wake up to a pull request.

11:00 PM
You assign a ticket “Upgrade 12 services to Java 21”

02:14 AM
Agent works overnight Branches · edits · runs tests · opens 12 PRs

09:00 AM
You review & decide Read the diffs. Approve or reject.

### All five, one bug fix.

From broken login ticket to merged pull request

01 · Thinks
LLM
Understands the login crash report

02 · Connects
MCP
Pulls the GitHub issue & DB schema

03 · Follows rules
Skills
Reads AGENTS.md: auth checks + JUnit tests

04 · Runs the loop
Agent
Edits code & runs mvn test till green

05 · Opens PR #12
Autonomous
Ready in GitHub by morning

The Foundation Git & GitHub · APIs · One language + SQL

YOU review PR #12 & merge

You don’t need all five this year.

### Master the foundation.

Autonomous

Agents

Skills

MCP

LLMs

LATER

The foundation NOW One language DSA OOP Databases Soft skills

When AI writes 10× more code:

### Read before you write.

Your job isn’t typing code faster. It’s understanding what’s about to ship.

AI · writing code 4,812 lines

YOU · READING

---

### AI is a multiplier.

Whatever habits you bring, it hits 10×.

Strong foundation

10×

### leverage.

Paste and pray

10×

### the mess.

AN OLD RULE

### Garbage in, garbage out.

### Garbage in, 10× garbage out.

### What would you refuse to merge?

Bug 1
Bug 2
Fix

OpenPR #12 · RefundController.java +8 −0

1 + @PostMapping("/orders/{id}/refund")

2 + public void refund(@PathVariable Long id) {

3 + Order order = orderRepo.findById(id);

4 + if (order.status.equals("REFUNDED")) return;

5 + payments.refund(order.paymentId);

6 + order.status = "REFUNDED";

7 + orderRepo.save(order);

8 + }

Bug 1 · No ownership check Never checks order.belongsTo(currentUser). Anyone can refund anyone’s order.

Bug 2 · Double refund Click twice fast → both pass line 4 before line 7 saves. Customer gets paid twice.

Fix: verify ownership first ( 403 if not theirs), update status atomically in the DB before refunding, and never trust a single happy-path test.

01 · Before code 02 · While coding 03 · After code Big picture

### Think before
you prompt.

Challenge the design Ask AI what can fail, scale poorly, or get abused.

List the edge cases Permissions, retries, empty inputs, slow networks.

Agree on a short plan Lock down the rules before generating line 1.

EXAMPLE · PR #12 /refund

YOU → AI
“Before we code POST /orders/{id}/refund, what security holes and edge cases should we handle?”

CAUGHT BEFORE LINE 1
✓ Verify the order belongs to the current user ( 403)

✓ Block double-clicks with an atomic DB update

✓ Return 404 if the order ID does not exist

01 · Before code 02 · While coding 03 · After code Big picture

### Draft in
small steps.

Where most people start, and where they stop.

One piece at a time One endpoint or function, not a whole app in one shot.

Give it your rules Point to existing patterns, types, and AGENTS.md.

Keep diffs small Never accept 400 lines you cannot review in 5 minutes.

EXAMPLE · PR #12 /refund

LAZY PROMPT
“Write a refund endpoint.”

Ships PR #12 with 2 silent production bugs.

GUIDED PROMPT
“Implement /refund using our auth guard, atomic status update, and OrderRepo pattern.”

Produces a clean, small diff that follows the plan.

01 · Before code 02 · While coding 03 · After code Big picture

### Prove it works
before merge.

AI writes hostile tests Test attackers, retries, and bad inputs, not just happy paths.

AI roasts the diff Fresh prompt: hunt for security holes and edge cases.

You read every line Run it locally, trace the logic, and sign off as owner.

EXAMPLE · PR #12 mvn test

PASS refund_otherUsersOrder_returns403()

PASS refund_twoClicksAtOnce_refundsOnce()

PASS refund_unknownOrder_returns404()

YOU Read the 18-line diff, run it locally, then merge.

01 · Before code 02 · While coding 03 · After code Big picture

### Beyond code generation.

Typing code is only the middle. The leverage is before and after.

01 · Before code Plan first.

- Challenge the design

- List edge cases

- Agree on a short spec

Prevents bugs before line 1

02 · While coding Draft small.

- Feed your rules

- Small, readable diffs

Where most people stop

03 · After code Prove & own.

- Hostile tests (AI)

- Bug-hunt the diff (AI)

- Read every line (You)

Verified before you merge

### AI wrote it. You own it.

Your name is on the PR. Production pages you, not the model.

Merged PR #12 · RefundController.java

Author AI You

Approved by You

3:07 AM PROD DOWN · PR #12 Paging: you

---

### What the job looks like.

Two stories from my work: Java4Shell and EG Wizard.

NOV 17, 2026 · JAVA4SHELL STORY 1 OF 2 · JDK BASE64 DECODER

<$200

One AI run. A few hours.

HIGH-IMPACT RUNTIME BUG
A serious bug inside
Java itself.

Effort to find Tiny prompt budget Blast radius Millions of servers

### Finding it was $200. Fixing it everywhere was the job.

1 AI run · <$200

━━▶
Emergency war room · Hundreds of services · Days of rollout

01 · Audit Hunt every runtime Every service, container, and JDK version exposed.

02 · Mitigate Contain it first Temporary guards while waiting for the official JDK fix.

03 · Patch & ship Roll out the fix Rebuild images and deploy safely once the JDK patch lands.

04 · At my work 1 week ago. My team was rolling this out across our platform.

STORY 2 OF 2

### One app? Easy. Hundreds? Build a tool.

THE PROBLEM

### Frameworks get old.

Hundreds of apps on old versions

Weeks to upgrade one by hand

Every repo is a little different

orders-apiOUTDATED

paymentsOUTDATED

authBEHIND

searchOUTDATED

billingOUTDATED

gatewayCURRENT

inventoryOUTDATED

checkoutBEHIND

reportsOUTDATED

shippingOUTDATED

catalogOUTDATED

pricingBEHIND

admin-uiOUTDATED

ledgerOUTDATED

profileCURRENT

alertsOUTDATED

cartOUTDATED

supportBEHIND

mobile-bffOUTDATED

analyticsOUTDATED

+ hundreds more

FIRST TRY

### Just ask the AI?

A clever prompt
is not a plan.

You
“Upgrade this app to the new framework version.”

AI · very confident
1 Bump the version in the build file.

2 Run fw migrate --auto Doesn’t exist

3 Delete the old config. Done!Breaks login

SO WE BUILT

### EG Wizard.

Human in the loop or Autonomous

Upgrades apps to new framework versions. Safely. Consistently.

01 Check What does this app need? Versions, dependencies, risky code. MCP · reads team docs

02 Upgrade Recipes for known changes. AI for the messy, repo-specific parts. Skills · the playbook

03 Validate Build, tests, checks. Fails? Read the error, fix, retry. Agent · retry loop

04 Summarize Plain-English report: what changed, what needs a human. LLM · explains it

Either mode: a human reviews every change before it merges.

THE RESULT

### Weeks. < 1 hour.

Per app.
Across hundreds of apps.

Open EG Wizard · Upgrade to framework vNext

✓Dependencies upgraded

✓Code changes applied

✓Build green

✓Tests passing

!Needs a human: custom security config

App team reviews, merges, and picks the rollout date.

### EG Wizard can open the pull request while you sleep.

### So what are they paying you for?

Who builds the tools? You.

Who decided what’s safe to automate? You.

Who reviews the pull request? You.

Who gets paged when it breaks? You.

Not for typing. For judgment.

Not for typing. For judgment.

### Still not convinced?

Let’s take an example.

AN EXAMPLE

### Imagine you own a bridge.

A real one. In a very dusty place.

Dust every day. So you clean it every day.

No time left to make it better.

What if you build a tool for the cleaning?

The tool cleans. You build.

YOUR WEEK Cleaning Building

SUN

MON

TUE

WED

THU

FRI

SAT

SomedayNew lights SomedayThe next bridge

That’s EG Wizard for me.

### What’s your bridge?

SomedayNew lights SomedayThe next bridge

### The model will change.

### You still decide.

MODEL OF THE MONTH

GPT Claude Gemini Llama DeepSeek Mistral Next one? GPT

WHO DECIDES

YOU

---

ONE QUICK DETOUR

### Beyond code.

AI is not only for your IDE. Use it everywhere.

01 · LEARN FASTER

### Teach you
anything.

Do not ask for a lecture. Make AI quiz you one step at a time until it sticks.

COPY THIS PROMPT SOCRATIC TUTOR

“Teach me database indexing from scratch. One small step at a time. After each step, ask me one question to test me. Do not move on until I get it right.”

Works for OS, networks, algorithms, or a 2 AM exam.

02 · UNSTUCK IN 60 SECONDS

### Brainstorm with you.

MESSY SEED
“I need a graduation project for JU students. Help me explore angles.”

Start messy. Think out loud.

→

01 · Narrow it Pick 1 real campus pain point, not 10 random features.

02 · Flip it What if it worked with zero app install, right on WhatsApp?

03 · Stress it Why would students stop opening it by week 2?

04 · Scope it Cut the whole thing down to a 2-week live demo.

03 · THINK SHARPER

### Challenge you on a topic.

YOUR TAKE
“Microservices are always better than a monolith.”

Prompt: “Attack my argument. Be brutally honest.”

VS

AI · DEVIL’S ADVOCATE

- 1Who debugs distributed failures at 3 AM?

- 2Your team has 3 devs, not 300.

- 3Show me the bottleneck before splitting the DB.

If your idea survives AI, it survives the interview.

04 · REAL-LIFE TECH SUPPORT

### Fix your Wi-Fi speed.

BEFORE
18Mbps

“Why does Zoom freeze in my room?”

PASTE ROUTER MODEL + SIGNAL
1 Move 5 GHz off a crowded channel

2 Set 80 MHz width + fast DNS

3 Shift router away from concrete wall

AFTER
284Mbps

Same router. Same ISP. Zero new hardware.

05 · LIVING-ROOM HACKS

### Fix your laggy TV OS.

SMART TV · 2021
Press remote.
Wait 4 seconds.
Ad banner loads.

“My Android TV is painfully slow. Give me safe steps to fix it.”

10-MINUTE AI FIX
✓ Disable bloated pre-installed apps via ADB

✓ Cut system animations to 0.5×

✓ Swap to a clean, ad-free launcher

Feels like a brand-new TV. Cost: $0.

06 · STAY SAFE

### Hack yourself first.

REMEMBER JAVA4SHELL?
<$200

of AI found a serious bug in Java itself.

Attackers have the same AI.
Get there first.

“Scan my repo for leaked keys and passwords.” Found: an API key committed in 2024

“Is this ‘JU scholarship’ email real?” Fake sender domain. Don’t click.

“Attack my graduation project like a hacker.” Found: SQL injection in the search box

07 · AND ONE MORE THING

### Create slides for your
presentations.

Outline the story, design custom layouts, iterate in minutes.

CAUGHT RED-HANDED present.bynoor.io/ai-swe-2026

Wait… what? You caught me :3

Built with Hugo + Reveal.js + AI.
Still argued with it and reviewed every single slide myself.

---

### Take this home.

Five rules.
One small step tonight for each.

Rule 1 of 5

Remember · the junior bar

### Foundation first.

The bar moved. The foundation stayed.

Tonight Pick one language and SQL. Go deep, not wide.

Rule 2 of 5

Remember · the AI stack

### Get AI out of the browser.

Chat tab → CLI IDE MCP Skills Agents

Tonight Install an AI CLI or editor. Write a ten-line AGENTS.md.

Rule 3 of 5

Remember · PR #12

### Think before you prompt.

Both bugs were preventable before line 1.

Tonight Before your next feature, ask AI: “What can go wrong?”

Rule 4 of 5

Remember · who reviews? You.

### AI wrote it. You own it.

Read every line before it ships.

Tonight Open one pull request to yourself. Read every line.

Rule 5 of 5

Remember · beyond code

### Use it everywhere.

Learn, brainstorm, argue, and hack yourself first.

Tonight Ask AI to attack your own project.

### Take this home.

- 01Foundation first.

- 02Get AI out of the browser.

- 03Think before you prompt.

- 04AI wrote it. You own it.

- 05Use it everywhere.

Scan for the slides

present.bynoor.io/ai-swe-2026

ONE LAST THOUGHT

### What’s your bridge?

Find your dust. Build the tool. Then build something new.

SomedayNew lights SomedayThe next bridge

---

### Questions?

Don’t you dare.

bynoor.io
linkedin.com/in/mohnoor94
present.bynoor.io/ai-swe-2026

## More

- All talks: https://present.bynoor.io/llms.txt
- All talks with full slide text: https://present.bynoor.io/llms-full.txt
- About the speaker, in short: https://bynoor.io/llms.txt
- About the speaker, in full: https://bynoor.io/llms-full.txt
- Invite Mohammad Noor Abu Khlaif to speak: https://bynoor.io/speaking/
