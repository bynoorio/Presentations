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

- [ ] `bynoor.io` already has a `google-site-verification` DNS TXT record at the apex. Confirm the domain property in Google Search Console, import or verify it in Bing Webmaster Tools, and submit `https://present.bynoor.io/sitemap.xml` in both.

## Other optional ideas

- [ ] This repository: use one `<h1>` for each talk, and `<h2>` for the titles inside. Some styles select `h1`, so compare the slides before and after.
