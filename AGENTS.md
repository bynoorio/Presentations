# Agents guide

Hugo site with reveal.js decks, deployed to GitHub Pages (`present.bynoor.io`) on every push to `main`.

## Writing style

Never use em dashes (U+2014) anywhere in this repository: not in slide copy, speaker notes, markdown docs, or code comments. Use periods, commas, colons, parentheses, or short separate sentences instead.

## Homepage

One navy screen with every talk as a big title, newest first (`layouts/index.html`, `assets/css/home.css`). The robot from the decks (`layouts/partials/home-bot.html`) stands on the line under a talk and marks its title in amber. It hops to the talk you point at (`assets/js/home.js`), and stays on the latest talk on a phone. Keep it to this one idea.

The list comes from the Hugo sections, so new talks show up on their own. Draft talks are skipped. A title is cut at its first colon. A talk with an `event` shows its month and place above the description. One without shows only the year.

## Search, AI tools, and shared links

This site and bynoor.io describe one person. Every page uses the same person id (`https://bynoor.io/#person`), and every talk points to its part of `bynoor.io/speaking/` (`#learn-right`, `#java`). bynoor.io uses the same talk ids (`https://present.bynoor.io/java/#talk`).

- `data/person.toml`: name, job, location (`city`, `country`), `speaking`, `speakingAr`, and profiles. If they change on bynoor.io, change them here.
- `[about]` in a talk's `_index.md`: `summary` (the text under the title in Google, 120 characters at most, then the event and month are added, or " By Mohammad Noor Abu Khlaif." when there is no event), `audience`, `event` (ends with the city, such as ", Amman"), `event_date` (only when the event was not on the talk's `date`; the same day as in `src/data/identity.js` on bynoor.io, or only the month when that is all it says), `event_country` (only outside Jordan), `format` (only for a workshop: `"Workshop"`), `guide`, `superseded_by` (relative path to a newer version of the talk, such as `"/learn-right/"`), and `covers`. `description` stays the short line on the homepage. Write only what the slides really say.
- `layouts/partials/seo-meta.html`: titles, descriptions, share cards, and structured data for all pages. The search title of a talk stops at the first colon, so the name still fits. The homepage title is about the talks, not "AI & Tech Speaker in Jordan": that is the title of `bynoor.io/speaking/`, and the two pages should not compete.
- `layouts/partials/reveal-hugo/end.html`: footer chrome on every talk, including the `speaking` link back to `bynoor.io/speaking/#<slug>` (or `bynoor.io/speaking/` when `speaker_page = false`). The bridge and the cable along the bottom (`.bb`, `.fw-cable`) start at 320px, after these links. If a link gets longer, move them too.
- `/llms.txt` (`layouts/home.llms.txt`) lists every talk, `/llms-full.txt` (`layouts/home.llmsfull.txt`) combines every talk with cleaned slide text, and `/<talk>/index.md` (`layouts/section.talk.md`) is one talk as plain text (using `layouts/partials/talk-slides-md.html` to extract readable slide text without speaker notes or SVGs). They all link to `bynoor.io/llms.txt` and `bynoor.io/llms-full.txt`, which link back here. A talk needs `outputs = ["Reveal", "Talk"]`.
- The dates in `sitemap.xml` come from Git: the last commit on any slide of the talk.
- `scripts/ping-indexnow.mjs` uses `static/e428b636a5d9457b9f1b5b0d7c5c7bf6.txt` and runs in `.github/workflows/gh-pages.yml` after deploy to notify Bing and other IndexNow search engines.
- `scripts/check-seo.mjs` checks all of this on every pull request (`.github/workflows/check.yml`). To run it here: `hugo --minify && node scripts/check-seo.mjs public`.
- Old addresses (`static/new-java/` and the others) are an instant redirect with a canonical link. Do not add `noindex` to them.
- What is left to do, mostly outside this repository, is in `docs/seo-ai-search-plan.md`.
- Share cards are in `static/og/`. After a new talk or a new title, run `node scripts/share-cards.mjs`. A talk with no card uses the homepage card.

When a talk is published (no more `draft`), connect it on bynoor.io too:

- Right away: the slide lists in `src/pages/index.astro` (structured data and the plain list), `src/components/LearnWithMe.astro`, `public/llms.txt`, and `public/llms-full.txt`.
- After it is given: `publishedTalks` in `src/data/speaking.js` and its Arabic copy. That page says "Talks I Have Given", so it waits for the day, and the photos. Until then the talk has `speaker_page = false` under `[about]` here.

## first-website deck

It shares learn-right's look: `layouts/partials/first-website/reveal-hugo/` loads `learn-right.css` and `learn-right.js`, then `first-website.css` for its own scenes. A change to those two learn-right files changes this deck too.

- One story: Lina's project card (Campus Eats, needs backend) starts as an empty folder and ends on every phone in the room. Scenes use the `fw-` shortcodes and partials. The floor is always at 900px.
- One idea: "You decide. AI types. You check." It answers the slot machine, just before step 1, and comes back near the end. Each part is a click, and the last click turns the line into a loop ("Not right? Fix it." and "Right? Next piece.": both lead back to "You decide").
- The order is the story, so each slide must answer the one before it: phones, "it works on my laptop", the promise, who is asking (Noor), Lina's lost message, "So we build this", "Easy. Just ask AI" (gambling), "This is building", "Where do I start?". The steps are never listed up front: that would show the tools before the pain. They come one at a time, and the six commits near the end are the list. "Card" is explained on "So we build this" ("One card is one project."). Do not talk about AI before the room knows what we are building.
- Every step opens with a title slide (`fw-chapter`, always amber). The story comes first and fills the slide: somebody says the problem, and a click brings the answer. Only the last click shows the word (and the step bar), with its letters in the look of this step (empty box, sketch, raw button, pinned note, server, phone), like the card. Read in a row, the six problems are the story: "Where do I start?", "Can AI build it now?", "I can’t click a plan.", "Is it supposed to look like that?", "Will it be here tomorrow?", "Got a link?". The last note of a slide has the bridge to the next one.
- The problem comes first, on screen too: the title says the problem, and the answer waits for a click (`fw-qa` is the title before it). When we can, we feel it live: step 5 makes the table by hand, with copy and paste, and only then plugs in the connector (`round` and `open` on `fw-live`).
- Noor tells the story, so every beat is a click (`fw-clicks`, one argument per click). What may follow by itself is only the end of the same beat, like a bubble after a walk. Slides that play alone are for show: the cover, the clock, Noor's four stops, "Phones out. Again.", and the way in and out of the demo. One idea leaves before the next one comes: two titles or two bubbles never lie on top of each other.
- Bubbles: the tail points at the head of the one who talks. When the bubble has to sit to one side, move the tail back with `--t` (`style="...;--t:-90px;"`). `is-high` gives a long tail, for a bubble above another bubble.
- The story closes on "Now open the door.": Omar, who wrote "+1" in the group chat, says "Hey, I do backend!", and Lina's card changes from "Needs backend" to "Omar is in!". Keep both ends.
- Six steps, six Git commits: start, plan, build, design, save, ship. Each step is its own section and its own file (`_02_1_start.md` to `_02_6_ship.md`), so ↓ stays in a step and → goes to the next one. The last note of a step ends with →. Each step goes: something hurts, the tool that fixes it, then we do it live. No tool before the pain (Git comes after 2 AM and the copies, GitHub after the coffee on the only laptop, the API after "Where do the projects live?", AI in the project after the chat tab, `AGENTS.md` after "Hi! What is this?", skills come after "Make it prettier", connectors after making one table by hand and "You are the cable").
- Step 1 is "a few essentials": Git, GitHub, and API, and the step bar counts them ("1 of 3"). The API is the robot that runs between the client (a browser with our cards) and the server (with the database inside). Both ends are `fw-end`. Examples come from our own project, never from food or other stories. The same robot runs again on "Read the reply" in step 5, so keep the two slides alike.
- "It broke. Where do you look?" comes after the build in step 3, never before it: the room needs a page before it can break. The slide starts with the page we just built, AI makes "one tiny fix", and the press on the filter kills it. The last click is the same press, and it works. "Three files. Three jobs." moves by click, one file at a time, so Noor can talk about each. The page is a character: `index.html` gives it bones, `style.css` dresses it, `app.js` wakes it up. Keep the clicks.
- The step names live in `fw-pips` and `fw-live`. The card's look in each step is `.fw-tile.is-*` in `first-website.css`. The same looks are on the live slides and the open door.
- Security and keys are left out on purpose. They are for another talk. Saving is a decision in the plan: `SPEC.md` says "Not now: saving" (step 2), step 5 feels the pain, and its first prompt changes the plan before the code. Without that line AI offers to save in the browser and writes it in the plan. Do not put a "no localStorage" rule in a prompt: nobody in the room knows why. Prompts use words the room can check ("double click", "plain text, never as HTML", "No design yet", which keeps the page ugly for step 4). Two prompt lines still protect the live page, so keep them: "plain text, never as HTML" in step 3, and "Visitors can read cards and post cards. Nothing else." in step 5.
- The tool is not the goal. We say it one time on screen, under the six commits, when the room has seen two tools do them. Antigravity plans and builds (steps 2 and 3), Claude designs and saves (steps 4 and 5). A tool is introduced by using it, with one sentence, never with a slide. The switch is on `fw-hand` ("Can another AI take over?"), in step 4, right before the first live part in Claude.
- `SPEC.md` and `AGENTS.md` come one at a time. `SPEC.md` (step 2) is our decisions about the project. The step 3 prompt still has to name it, because it is a new chat. `AGENTS.md` (step 4) is the note for the AI that fixes this: one line, typed by hand, that says to read `SPEC.md`. After that no prompt names `SPEC.md`, so the room sees that the note works.
- `demo_url` in `content/first-website/_index.md` is the live site. The "Phones out. Again." slide shows it as text and QR.
- A small QR for the slides sits above the address on every slide (`deck-qr.html`). It is hidden on the cover, on "Phones out. Again.", and on the last slide, which have a big QR of their own. On the cover the robot carries the site to a phone, and the QR is that phone's screen. Keep it readable during the whole loop, because people scan it while they sit down. Do not write "scan" or "slides" on the cover: that is said only on the last slide. Keep the space under y 925 on the right free for it.
- The clock: on "Give me until 1:00" one click turns it back to the real time and it moves to the top right corner (`.fw-now`). Its slice is the time left until `target`, green to red, and "You gave me until 1:00" brings it back big and counts the minutes to `end`. The day and the times are in `[clock]` in `_index.md`. It is the real time on that day only. On localhost it is a rehearsal that starts at 11:34 on that click, and `?clock=12:20` starts it at any time and shows it from the first slide. Later visitors only see it on its two slides. The times in the notes are the times on this clock. Keep the top right corner free, about 110px.
- The robot at the bottom lays a cable from a laptop to a phone. It arrives on the slide with `.fw-ship`.
- Every card shows a project name and the role it needs, then who posted it. `fw-tile` with no project is Campus Eats. The prompts and the `listings` table use the same fields.
- `fw-live` slides hold the exact text to use in class, in blocks. Start each block with `=== terminal` (black, "You type."), `=== ai` (white, "You ask.") or `=== click GitHub` (outlined, "You click."). Never mix two kinds in one block. The robot marks the way in and out: it skates across ("Demo time!"), stands on the first box while you are in the demo, and one click brings "We’re back." with what the step gave us (`done` and `sum`) before the next slide. Keep a slide to 12 lines so the commit line fits. Every box has a copy button in the right margin (`fw-copy`, a click box only when it has an address). It copies plain text without the `$`, leaves out `<em class="is-paste">`, and turns YOU into the name in `demo_url` on localhost and with `?deck=` only.

## Phone remote

The iPhone can control the slides on the Mac. Both devices only need internet. They do not need the same Wi-Fi.

- Mac: `present.bynoor.io/?deck=KEY`
- iPhone: `present.bynoor.io/?remote=KEY`

The phone lists every talk, opens the one you pick on both devices, and shows a live slide preview, a timer, and speaker notes when enabled. Speaker notes are hidden from builds by default (`show_notes = false` in `config.toml`); set `show_notes = true` to restore them in the slides, shortcut list, mobile reader, and phone remote. The timer starts on the first Next or Back in a talk. Tap it to pause, hold to reset. A badge on the Next button says what Next will do. The key is not in this repo. It lives as a Cloudflare secret.

### How it works

- `remote-relay/` is a Cloudflare Worker with one Durable Object (`slide-remote.abukhleif94.workers.dev`). It passes messages between the Mac (`deck`) and the phone (`remote`) and remembers the Mac's last page and slide. It only accepts the right key, and only from `present.bynoor.io`, localhost, or private network addresses. The newest Mac tab takes control.
- `layouts/partials/remote.html` is the site side. It is included from `layouts/index.html` and `layouts/partials/reveal-hugo/body.html`, so it runs on the homepage and every deck. Without `?deck=` or `?remote=` it only shows the playing dots.
- `config.toml` has `remote_relay`, the Worker address.
- The badge on the Next button is worked out on the phone, from its own copy of the slide. Nothing extra goes through the relay. It reads fragments for the clicks left. For "Playing" it reads `data-play` and `data-then` (see `assets/js/learn-right.js`) plus any CSS animation on the slide that ends. New slides need nothing extra.
- Every talk shows three small moving dots in the top right while the slide is still playing, from the same check (`watchScene`). Everyone sees them, with or without `?deck=`. When they are gone, it is safe to click. They sit in a navy pill with a light ring, so they read on every slide color.
- The phone's talk list is built from the same Hugo sections as the homepage. New talks show up on their own.

There is no fullscreen button on purpose. Browsers only allow entering fullscreen right after a click or key press on that computer, and a message from the phone does not count. Reveal's `F` fullscreen also ends when the page changes. Instead, put the Mac browser window in fullscreen once with `Ctrl` + `Cmd` + `F`. That survives switching talks.

### When to update what

| Change | What to do |
|---|---|
| Add or edit a talk | Push. The homepage updates on its own. |
| Change the remote UI or behavior | Edit `layouts/partials/remote.html`, then push. No Cloudflare deploy. |
| Change the relay code or `wrangler.jsonc` | `cd remote-relay && npx wrangler deploy` |
| Change the key | `cd remote-relay && npx wrangler secret put PRESENTER_KEY`. Takes effect right away, no deploy. Use the new key in both URLs. |
| New site domain | Add it to `ALLOWED_ORIGINS` in `remote-relay/wrangler.jsonc`, then deploy the relay. |
| New Worker URL | Update `remote_relay` in `config.toml`, then push. |

Wrangler needs a Cloudflare login: `npx wrangler login`. Run `npm install` in `remote-relay/` first.

### Testing locally

- Relay: `cd remote-relay && npx wrangler dev`. It reads the key from `remote-relay/.dev.vars` (`PRESENTER_KEY=devkey`, not committed).
- Site against the local relay: build with an extra config that sets `remote_relay = "ws://localhost:8787"`, for example `hugo -d /tmp/site --config config.toml,/tmp/remote-dev.toml`, then serve `/tmp/site`. `hugo server` drops the extra config on rebuild, so prefer a one-off build.
- Do not test against the live relay with the real key while a talk is running. You would join the same room.
- iPhone against the Mac's `hugo server`: `hugo server --bind 0.0.0.0 --baseURL http://<mac-ip>:1313/`. This one needs the same Wi-Fi.
