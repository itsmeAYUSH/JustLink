# JustLink Landing Page

Modern, high-performance landing page for **JustLink** — the visual bookmark manager built for speed, privacy, and power users.

This repo holds only the landing page and SEO. The app itself lives in a separate repository; buttons link to it via `NEXT_PUBLIC_APP_URL` (see [Deployment](docs/DEPLOYMENT.md)).

Built with **Next.js 16 (App Router + Turbopack)**, **React 19**, and **Tailwind CSS v4**.

## What is on the page

- **Hero**: headline, two buttons and a screen recording of the app.
- **Demo**: tabbed recordings of search, locked folders, multi-select and the extension.
- **Features**: six short points.
- **FAQ**, closing banner and footer.

The page is set in Montserrat on white, with indigo, teal and coral. The colours, animations and shared classes are in `app/globals.css`.

The recordings and their posters are in `public/videos` (WebM with an MP4 fallback); `lib/clips.ts` lists them with their lengths. They show invented sample data.

## Getting Started

```bash
# Install dependencies
pnpm install

# Start local dev server (Turbopack)
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) (or the assigned port) to view the landing page.

## Building for Production

```bash
pnpm build
pnpm start
```

## Docs

- [SEO guide](docs/SEO.md)
- [Design system](docs/DESIGN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Content style](docs/CONTENT.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md)
