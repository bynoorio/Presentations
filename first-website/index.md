# Build Your First Real Website with AI: From Idea to Live URL

> Build a real website with AI, live: plan it, build it, design it, save the data, and put it online with GitHub Pages.

- Speaker: Mohammad Noor Abu Khlaif (https://bynoor.io/)
- Date: December 2026
- Event: Al Hussein Technical University (HTU), Amman
- Audience: Students
- Slides: https://present.bynoor.io/first-website/
- About this talk: https://bynoor.io/speaking/#first-website
- In Arabic: https://bynoor.io/ar/speaking/#first-website
- Languages available: Slides in English; delivered live in English or Arabic.

## What it covers

- You decide, AI types, you check: how to build with AI without gambling
- Git and GitHub from the first empty folder, with one commit for each step
- A short written plan before any code, so AI builds what you asked for
- Three files, three jobs: where to look when the page breaks
- Switching AI tools in the middle, because SPEC.md and AGENTS.md carry the project
- A skill for the design, and a connector for the database
- Saving data in Supabase, so everyone sees the same page
- Going live on GitHub Pages, on every phone in the room

Topics: AI-Assisted Web Development; Git and GitHub; HTML, CSS, and JavaScript; Agent Skills; Connectors and MCP; Supabase; GitHub Pages


## Slides

### Take out your phones.

Open the best website you’ve ever built.

localhost:5500

:( This site can’t be reached. It lives on one laptop.

### “It works on my laptop.”

1 visitor.
It is you.

It works! Send me the link! Link? Got a link? Come to my house?

### Give me until 1:00.

One idea. One live link.
On the phone in your hand.

Live.

WHO IS ASKING?

### Hi, I’m Noor.

Software engineer at Expedia Group.

### I sat in these chairs.

#### Well, not these exact chairs. Computer Engineering, University of Jordan, right down the road.

### Nine years. Four stops.

2017JU Taught Java, C++, OOP

2017–2019Atypon Intern to Full-Stack

2019–2021Amazon SDE

2021–nowExpedia SDE III

Next stop: your first website.

---

### The night before the project is due.

Lina needs a partner.
Nobody saw it.

1 unread

W Web Dev · Section 2

Lina My project needs a backend person. Anyone?

Yousef Is the lecture cancelled?

Sara slides pls

Ahmad +1

Dana +1

Sami who has the slides

Yousef +1

Rania Wrong group sorry

Ahmad is it due tomorrow???

Dana WHAT is due tomorrow

Sami +1

Omar +1

### So we build this.

One card is one project.
Post yours. Find a partner.

localhost:5500
Partner Finder 4 projects
AllFrontendBackendDesign
C Campus Eats Needs backend Lina · Frontend

B Book Swap Needs design Sara · Backend

B Bus Times Needs frontend Rania · Design

Q Quiz Night Needs backend Yousef · Frontend

0 projects

Now they can find me.

### Easy. Just ask AI.

That is not building.

That is gambling.

Insert prompt Broken So close Jackpot. New bugs.

“Build it for me.” “Fix it.” “PLEASE.”

### This is building.

You decide.
AI types.
You check.

Not right? Fix it.
Right? Next piece.

---

step 1 · a few essentials

### Start

A few essentials first.

C Campus Eats Needs backend Lina · Frontend

Where do I start?

step 1 · a few essentials

### You can build this.

2:00 AM. You change one line.

Website Design & Development What you bring today

HTMLGot it

CSSGot it

JavaScriptGot it

PHPGot it

MySQLGot it

Everything is broken. Uncaught TypeError: line 1 Uncaught TypeError: line 2 Uncaught TypeError: also line 3

step 1 · a few essentials · 1 of 3

### So you keep copies. Which is real?

final final 2 final final final 9 final for real finaaall final (1) use this one NO, this one do not touch final FINAL old (new)

### Git.

A time machine for code.

One folder. Every version saved.

partner-finder

Hello, world.

Cards work! Saved ✓

:( Everything is broken

v1 Start project

v2 Cards work

v3 “Small AI fix”

You are here Back in one second

step 1 · a few essentials · 2 of 3

### Three saves. On one laptop.

GitHub.

Git is on your laptop.
GitHub is its home online.

Your laptop can die.
Your code is fine.

GitHub

v1 v2 v3

v1 v2 v3

git push My coffee!! Again?! New laptop. git clone

step 1 · a few essentials · 3 of 3

### Two people. Two laptops. Where do the projects live?

API.

It takes your question to the server,
and brings back the answer.

You ask.
It answers.

Your page Client Projects Server
Any projects? Campus Eats! Save Book Swap Saved ? API

Live 1 · start Make the folder. Make the repo. Push.

### Start with a save.

Terminal You type.

```
mkdir partner-finder
cd partner-finder
git init -b main
echo "# HTU Partner Finder" > README.md
git add .
git commit -m "Start the project"

```

GitHub You click.

```
New repository: partner-finder. Public. Empty.

```

Terminal You type.

```
git remote add origin https://github.com/YOU/partner-finder.git
git push -u origin main

```

We’re back. Started. An empty folder, safe on GitHub.1 of 6

---

step 2 · plan

### Plan

Decide before it types.

Can AI build it now? Yes! All of it!

step 2 · plan

### AI is stuck in a chat tab.

### So let it in.

It sees your real files. It edits them. It asks you first.

I can’t see your files! Can I edit README.md? Yes. Can I run git diff? Yes. Can I blink? ...yes.

step 2 · plan

### Just say “build it.”

### Plan before you prompt.

SPEC.md: one text file. Your decisions.

Login Payments A blog Dark mode 12 languages Live chat Crypto Cookies? An AI chatbot A pizza menu

SPEC.md What: one page of projects Who: HTU students Files: three Card: project, role needed Not now: login, saving

Build Partner Finder. Done! ...I wanted one page. What do we leave out? Login. And saving. Three files. Got it.

Live 2 · plan Run the prompt. Answer it. Read the plan together.

### Make it ask you first.

AI You ask.

```
Help me write a short SPEC.md for a site called HTU Partner Finder.

What: one page where students post a project and find a partner
Card: project name, role needed, idea, your name, contact
Can do: see all projects, filter by role needed, post a project
Start with: 4 fake projects. The first is Campus Eats, by Lina. It needs backend.
Built with: HTML, CSS, and JavaScript, in index.html, style.css, app.js
Not now: login, editing, saving

Ask me 3 questions first. Do not write any code yet.

```

Terminal git add . && git commit -m "Write the plan" && git push

We’re back. Planned. Our decisions are in SPEC.md.2 of 6

---

step 3 · build

### Build

Make it work. Ugly is fine.

I can’t click a plan. Ready when you are.

Live 3 · build Build it. Open it. Post a project.

### Fake the data first.

AI You ask.

```
Follow SPEC.md. Build version 1, and nothing extra.

index.html the page, the filters, and the post form
style.css only the layout, phone first. No design yet.
app.js show projects, filter by role needed, add a project

It must open with a double click. Nothing to install.
Show what people type as plain text, never as HTML.

Then tell me what each file does, in one line each.

```

Terminal git add . && git commit -m "Build the page with fake cards" && git push

We’re back. Built. The page works. It is still ugly.3 of 6

step 3 · build

### It works!

### It broke. Where do you look?

### Three files. Three jobs.

index.htmlThe bones.<h3>Campus Eats</h3>

style.cssThe looks..card { border-radius: 14px; }

app.jsThe brain.button.onclick = showDesign;

One tiny fix. Done! Works for me!

localhost:5500
Partner Finder 4 projects
AllFrontendBackendDesign
C Campus Eats Needs backend Lina · Frontend

B Book Swap Needs design Sara · Backend

B Bus Times Needs frontend Rania · Design

Q Quiz Night Needs backend Yousef · Frontend

0 projects

Found one!

---

step 4 · design

### Design

Make them want to click.

It works! Is it supposed to look like that?

step 4 · design

### “Make it prettier.”

Say what you see.

Partner Finder AllFrontendBackendDesign
C Campus Eats Needs backend Lina · Frontend

B Bus Times Needs frontend Rania · Design

★ ★ ★ ★ ★

It looks weird. Fix it. Say no more. ... At 375px, the filters run off
the screen. Wrap them. Easy.

step 4 · design

### Taste is hard to explain.

Make it... you know. Nice.
A skill is a playbook.
An expert wrote it once.

SKILL.md frontend-design

Who is this page for? Now I would click that.
localhost:5500
Partner Finder 4 projects
AllFrontendBackendDesign
C Campus Eats Needs backend Lina · Frontend

B Book Swap Needs design Sara · Backend

B Bus Times Needs frontend Rania · Design

Q Quiz Night Needs backend Yousef · Frontend

0 projects

step 4 · design

### Can another AI take over?

### Every new chat starts from zero.

### AI forgets. Your folder does not.

So any AI can take over.

Antigravity

Claude

SPEC.md

AGENTS.md Read SPEC.md first.

My part is done. Bye! Hi! What is this? Oh, a note for me. Got it. Let’s design. I’ll leave a note.

Live 4 · design New tool, new chat. See what it knows. Then vote.

### One note. One skill.

Terminal You type.

```
echo "Read SPEC.md first. Ask before you add anything new." > AGENTS.md
npx skills add anthropics/skills --skill frontend-design

```

AI You ask.

```
What is this project, and who is it for? One sentence.

```

AI You ask.

```
Use the frontend-design skill on this site.
Who: students who need a teammate before a deadline
Keep: the filters, the form, and every project card
Change: only index.html and style.css. app.js works, leave it.

Describe 2 directions first, 2 lines each. I pick one. Then you build it.

```

Terminal git add . && git commit -m "Redesign it with a skill" && git push

We’re back. Designed. Same projects. Now you would click.4 of 6

---

step 5 · save

### Save

Make it remember.

Will it be here tomorrow? Define tomorrow.

step 5 · save

### Post it. Now refresh.

Browser: only you.
Database: everyone.

localhost:5500
Partner Finder 4 projects
AllFrontendBackendDesign
C Campus Eats Needs backend Lina · Frontend

B Book Swap Needs design Sara · Backend

B Bus Times Needs frontend Rania · Design

Q Quiz Night Needs backend Yousef · Frontend

S Study Buddy Needs design You · Backend

0 projects

Post a project Project Study Buddy
Needs Design
Post

Posted! Where did it go?!

step 5 · save

### Same boxes. New names.

Your course has three.
Today we swap two.

Page HTML · CSS · JS

Server PHP Supabase API

Database MySQL PostgreSQL

Your SQL still works.

Live 5 · save Get the SQL. Carry it. Carry the reply back.

### First, by hand.

AI You ask.

```
It is time to save projects. Change that in SPEC.md first.
Then write the Supabase SQL for one table called listings:
id, project, role_needed, idea, name, contact, posted_at.
Keep it private for now.

Do not run anything. I will paste it myself.

```

Supabase You click.

```
SQL Editor. Paste. Run. Copy the reply.

```

AI You ask.

```
What else do you need to connect app.js?
I ran the SQL. Supabase says: (paste the reply)

```

We’re back. One table. And you carried everything.Step 5, not done yet

step 5 · save

### You are the cable.

So plug it in.

A connector lets your AI use another app. The plug has a name: MCP.

Supabase

SQL the reply more SQL an error

Can I let visitors in? Show me the SQL.

Live 5 · save Read the SQL. Say yes. Post. Refresh.

### Let it do the carrying.

AI settings You click.

```
Add this connector once, then log in: https://mcp.supabase.com/mcp

```

AI You ask.

```
Use the Supabase connector, project partner-finder.
1. Look at the table listings. I made it by hand.
    Visitors can read cards and post cards. Nothing else.
2. Connect app.js to it. Move the 4 fake projects in, then delete the array.
    It must still open with a double click. Find the address and publishable key.
3. Newest projects first. If it fails, show the error on the page.

Show me the SQL before you run it.

```

Terminal git add . && git commit -m "Save cards in Supabase" && git push

We’re back. Saved. Projects survive a refresh, for everyone.5 of 6

step 5 · save

### Broken? Read the reply.

Elements ConsoleNetwork

POST listings 201 Saved.

POST listings 400 You sent something wrong.

POST listings 404 No such table.

Client Server
"Campus Eats" 201 400 404 API

---

step 6 · ship

### Ship

Let everyone in.

It works on my laptop! Got a link?

step 6 · ship

### Now open the door.

4 visitors.
And counting.

C Campus Eats Needs backend Lina · Frontend

So pretty! Hey, I do backend! Who built this?

Live 6 · ship Push. Turn on Pages. Wait a few minutes.

### Flip the switch.

Terminal You type.

```
echo "https://YOU.github.io/partner-finder/" >> README.md
git add .
git commit -m "Open the door"
git push

```

GitHub You click.

```
Settings, then Pages.
Deploy from a branch: main, / (root), Save.

```

Any phone You click.

```
A few minutes later: https://YOU.github.io/partner-finder/

```

We’re back. Shipped. One link. It opens on any phone.6 of 6

---

### Phones out. Again.

Open it. Post your project.

mohnoor94.github.io/partner-finder

### You gave me until 1:00.

One idea. One live link.
On the phone in your hand.

15 minutes
to spare.

Live.

### Six commits. One real site.

$ git log --reverse

- Start the project Make undo possible first.

- Write the plan Decide before you prompt.

- Build the page with fake cards One problem at a time.

- Redesign it with a skill Borrow an expert’s playbook.

- Save cards in Supabase Stop being the cable.

- Open the door Give people a link.

The tool was never the goal. Keep these six.

### Same AI. No lever.

You decide. AI types. You check.

Insert prompt Broken So close Jackpot. New bugs.

What is the plan?
Tonight Put one old project online. Even the ugly one.
Then send me the link.

---

### Questions?

Me first.

https://

What will you put here?

bynoor.io
linkedin.com/in/mohnoor94
present.bynoor.io/first-website

## More

- All talks: https://present.bynoor.io/llms.txt
- All talks with full slide text: https://present.bynoor.io/llms-full.txt
- About the speaker, in short: https://bynoor.io/llms.txt
- About the speaker, in full: https://bynoor.io/llms-full.txt
- Invite Mohammad Noor Abu Khlaif to speak: https://bynoor.io/speaking/
