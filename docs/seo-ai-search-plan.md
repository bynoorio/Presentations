# SEO and AI search: what is left

The main work in this repository is done. How it works is in `AGENTS.md`. Most items below live outside it. Delete an item when it is done, and delete this file when the list is empty.

## bynoor.io repository

- [ ] Homepage (`src/pages/index.astro`): change `datePublished` of `first-website` from `2026-12-27` to `2026-12-29`. The speaking page and this site already say `2026-12-29`.
- [ ] `src/data/identity.js`: give each event in `performerIn` that has `slides` a link to its talk: `workFeatured: { '@id': `${slides}#talk` }`. The talks already use that id.
- [ ] `src/data/identity.js`: write the exact day of the ASU event (now `2026-12`), then change `event_date` in `content/learn-right/_index.md` here to match.
- [ ] `/speaking/` and `/ar/speaking/`: add these two links in `<head>`:

```html
<link rel="alternate" type="text/plain" href="https://present.bynoor.io/llms.txt" title="All talks by Mohammad Noor Abu Khlaif, as plain text">
<link rel="alternate" type="text/plain" href="https://present.bynoor.io/llms-full.txt" title="All talks by Mohammad Noor Abu Khlaif, full text">
```

- [ ] `public/llms.txt`: add `https://present.bynoor.io/llms-full.txt` next to the link to `llms.txt`.

## Search Console and Bing

- [ ] Check that `bynoor.io` is a domain property in Google Search Console and is in Bing Webmaster Tools, and that `https://present.bynoor.io/sitemap.xml` is submitted in both.

## Cloudflare (optional)

The old addresses already redirect with an instant refresh, which Google reads as a permanent redirect. A real 301 is more reliable for other tools. Match each path with and without the last slash:

| Old path | New address |
|---|---|
| `/NewJava`, `/new-java` | `https://present.bynoor.io/java/` |
| `/TechInterview`, `/tech-interview`, `/tech_interview` | `https://present.bynoor.io/interview/` |
| `/TechJobMarket`, `/tech-job`, `/tech-job-market` | `https://present.bynoor.io/market/` |

## Other optional ideas

- [ ] Cloudflare: serve `/<talk>/index.md` when a tool asks for `Accept: text/markdown`. Every talk page already links to that file, so this only saves a tool one step.
- [ ] This repository: send new and changed pages to IndexNow (Bing and others) after a deploy in `gh-pages.yml`. It needs a key file on the site.
- [ ] This repository: use one `<h1>` for each talk, and `<h2>` for the titles inside. Some styles select `h1`, so compare the slides before and after.
