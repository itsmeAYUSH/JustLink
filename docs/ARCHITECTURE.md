# Architecture

Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4. Static: no server code beyond metadata routes.

- `app/` routes: home, `/privacy`, `/terms`, plus generated `icon`, `apple-icon`, `opengraph-image`, `sitemap`, `robots`, `manifest`.
- `components/` sections of the home page (`hero`, `showcase`, `features`, `faq`, `cta`, `footer`) and `ui/` primitives.
- `lib/` `config.ts` (app URL), `seo.ts` (copy and SEO constants), `og.tsx` (share card), `clips.ts` (demo videos).
- `public/videos` demo recordings (WebM + MP4), `public/llms.txt`.
