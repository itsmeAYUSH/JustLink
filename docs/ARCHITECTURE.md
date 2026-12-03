# Architecture

This repository is the **marketing site and SEO only**. The JustLink web app lives in its own repository; this site links to it through `APP_URL` (`lib/config.ts`, set with `NEXT_PUBLIC_APP_URL`).

Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4. Fully static: no server code beyond metadata routes.

- `app/` routes: home, `[slug]` information pages (about, contact, security, privacy, terms, cookies, acceptable use), plus generated `apple-icon`, `opengraph-image`, `sitemap.xml`, `robots.txt`, `manifest`, `llms.txt`.
- `components/` sections of the home page (`hero`, `showcase`, `features`, `faq`, `cta`, `footer`), `info-view` for the information pages, and `ui/` primitives.
- `lib/` `config.ts` (app URL, contact), `seo.ts` (copy and SEO constants), `content.ts` (information pages), `og.tsx` (share card), `clips.ts` (demo videos).
- `public/videos` demo recordings (WebM + MP4).
