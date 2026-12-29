# SEO and AI Search Roadmap

This checklist tracks every improvement for search engines, AI search tools, and the connection between `present.bynoor.io` and `bynoor.io` (including `bynoor.io/speaking/` and `bynoor.io/ar/speaking/`).

## Priority 1: Cross-site links and Schema.org alignment

- [x] (`Presentations`) Add a visible `speaking` link in `layouts/partials/reveal-hugo/end.html` pointing to `https://bynoor.io/speaking/#<slug>` (or `https://bynoor.io/speaking/` when `speaker_page = false`).
- [x] (`Presentations`) Upgrade `data/person.toml` and `layouts/partials/seo-meta.html`:
  - Add `speakingAr`, `city`, and `country` to `data/person.toml`.
  - Add `address` (`PostalAddress`, Amman, JO) on `Person`.
  - Add `og:see_also` (`https://bynoor.io/speaking/` and `https://bynoor.io/`) and `article:modified_time` on talks.
  - Upgrade talk `image` to `ImageObject` (1200x630).
  - Link `subjectOf` to both English and Arabic speaking anchors with `isPartOf` pointing to `#profile` on each speaking page.
  - Add `isRelatedTo` for `guide` and `superseded_by`.
  - Root `BreadcrumbList` at `bynoor.io` -> `Speaking` -> `Talks` -> `<Talk>` (and `bynoor.io` -> `Talks` on the homepage).
  - Add `<link rel="alternate">` for `llms-full.txt`.
- [x] (`Presentations`) Align `content/first-website/_index.md` date (`2026-12-29` to match `[clock].date` and `bynoor.io/speaking/`) and add `superseded_by = "/learn-right/"` under `[about]` in `content/ai-swe-2026/_index.md`.
- [ ] (`bynoor.io` repo) Add `<link rel="alternate" type="text/plain" href="https://present.bynoor.io/llms.txt">` and `https://present.bynoor.io/llms-full.txt` in `<head>` of `bynoor.io/speaking/` and `bynoor.io/ar/speaking/`.
- [ ] (`bynoor.io` repo) Link `Person.performerIn` `Event` entries to their talk `@id`s via `"workFeatured": {"@id": "https://present.bynoor.io/<slug>/#talk"}` and give each `Event` a stable `@id` (`https://bynoor.io/speaking/#event-<slug>`).
- [ ] (`bynoor.io` repo) Align `datePublished` values across both sites: `first-website` (`2026-12-29` on homepage to match `/speaking/`), `learn-right` (`2026-12-19` instead of `2026-12`), and confirm the exact `ai-swe-2026` event date (`2026-11-21` vs `2026-11-24`).

## Priority 2: Rich AI search and LLM readability

- [x] (`Presentations`) Create `layouts/partials/talk-slides-md.html` to extract clean, readable slide text (headings, prose, lists, code and prompt blocks; stripping speaker notes, SVGs, scripts, styles, decorative stage props, and fixing `fw-chapter` split letters).
- [x] (`Presentations`) Upgrade `layouts/section.talk.md` to include the Arabic speaking page link (`https://bynoor.io/ar/speaking/#<slug>`), English/Arabic delivery note, `superseded_by` pointer, link to `llms-full.txt`, and the full cleaned `## Slides` section.
- [x] (`Presentations`) Add `LLMSFull` output format (`llms-full.txt`) in `config.toml`, `content/_index.md`, and `layouts/home.llmsfull.txt`, and update `layouts/home.llms.txt` to link to `llms-full.txt` and surface `superseded_by`.
- [ ] (`Cloudflare`) Configure Cloudflare content negotiation so requests with `Accept: text/markdown` to `/<slug>/` serve `/<slug>/index.md` (`Vary: Accept`), and add HTTP `Link` response headers pointing to `index.md` and `llms.txt`.

## Priority 3: Technical SEO and fast indexing

- [x] (`Presentations`) Add `<meta name="robots" content="noindex, follow">` to all 8 legacy static redirect files under `static/`.
- [ ] (`Cloudflare`) Add Cloudflare 301 Redirect Rules for the 8 legacy paths:
  - `/NewJava/`, `/new-java/` -> `/java/`
  - `/TechInterview/`, `/tech-interview/`, `/tech_interview/` -> `/interview/`
  - `/TechJobMarket/`, `/tech-job/`, `/tech-job-market/` -> `/market/`
- [ ] (`Search Console and Bing`) Verify `sc-domain:bynoor.io` as a domain property in Google Search Console and Bing Webmaster Tools, and submit `https://present.bynoor.io/sitemap.xml`.
- [ ] (`Presentations` / CI) Optionally add an IndexNow ping step to `.github/workflows/gh-pages.yml` after verifying an IndexNow key file.

## Priority 4: Optional polish

- [x] (`Presentations`) Add `recordedAt` (`Event`), `abstract`, and `keywords` to talk JSON-LD in `layouts/partials/seo-meta.html`.
- [x] (`Presentations`) Add `About this talk & booking` and `bynoor.io` footer links to the mobile slide drawer and fix the mobile title suffix stripping in `assets/js/mobile-deck.js` and `assets/css/mobile-deck.css`.
- [x] (`Presentations`) Fix Hugo's `.Site.AllPages` deprecation warning in `layouts/partials/layout/javascript.html`.
- [ ] (`Presentations`) Audit and convert inner-slide `<h1>` tags to `<h2>` carefully where CSS selectors (`first-website.css:115`, `learn-right.css:3778,4251,4452,4594`, `noor-slides.css:90`) allow without visual changes.
