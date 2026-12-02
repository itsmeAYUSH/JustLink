# Design system

Shared by the landing site and the app, so they feel like one product.

- **Font:** Montserrat (700 for headings, tight tracking `-0.03em`).
- **Colours:** indigo `#4f46e5` (primary), teal `#0d9488` (secondary), coral `#ff7a59` (accent), ink `#15142b`, muted `#5d5f75`, line `#e9e9f2`, soft `#f7f7fc`. Each has a pale tint for surfaces.
- **Shape:** pill buttons, `rounded-2xl`/`3xl` cards, soft coloured shadows, no hard borders on hover.
- **Logo:** a "j" whose tail curls into a link, plus a coral dot (`components/logo.tsx`; `app/icon.svg`).
- **Motion:** rise-in headlines, floating icons, gentle lifts. Everything stops under `prefers-reduced-motion`.
