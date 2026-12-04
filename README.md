# Health Communications Portfolio

Personal portfolio for ADV602 Assessment 2. Static site built with **Astro**, **GSAP** (ScrollTrigger + SplitText) and **Lenis**.

See [`docs/SUBMISSION-STRUCTURE.md`](docs/SUBMISSION-STRUCTURE.md) for how the site, PDFs and video map to the marking rubric.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
```

## Edit content (no layout code needed)

| What | File |
| --- | --- |
| Name, bio, email, socials, awards, video, CV | `src/data/site.ts` |
| Campaigns: research, insight, COM-B, executions, KPIs, references, AI log | `src/data/campaigns.ts` |

### Adding your real visuals

Campaign images live in `public/media/<campaign>/`. Each execution in `src/data/campaigns.ts` lists its `images`: the first is the main visual, the rest are shown as in-place mock-ups. Each campaign's `cover` is used on its work card and case study header.

Export new images as JPEG, about 2000px on the long side.

### Video

Set one of `youtubeId`, `vimeoId` or `file` in `site.video`.

### Documents

Drop `cv.pdf` and `career-pack.pdf` into `public/docs/`.

## Deploy to Vercel

1. Push this repo to GitHub.
2. On vercel.com: **Add New → Project → Import** the repo. Vercel detects Astro automatically and needs no settings.
3. Update `site` in `astro.config.mjs` and `url` in `src/data/site.ts` to the live URL, then push again.

## Structure

```
src/
  data/          content + types (edit here)
  layouts/       Base.astro: head, nav, cursor, transitions, footer
  components/    Frame (images), Pulse (ECG motif), home/, case/
  pages/         index, about, 404, work/[slug]
  scripts/       motion: scroll, preloader, transition, cursor, reveal, sections
  styles/        global tokens + utilities
```

Motion respects `prefers-reduced-motion`, and all content stays readable without JavaScript.
