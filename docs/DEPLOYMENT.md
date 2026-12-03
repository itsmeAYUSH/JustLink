# Deployment

```bash
pnpm install
pnpm build
pnpm start
```

Environment variables:

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | The JustLink web app (separate repo); every "Open app" and "Start free" button points here |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact address shown on the information pages |
| `NEXT_PUBLIC_SITE_URL` | This site's public origin, for canonicals, sitemap and OG |

Deploys to Vercel with no extra configuration.
