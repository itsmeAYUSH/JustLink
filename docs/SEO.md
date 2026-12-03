# SEO guide

Everything lives in `lib/seo.ts` (name, description, keywords, FAQs, page list) so copy is edited once.

## What is in place
| Piece | File |
| --- | --- |
| Title template, description, keywords, canonical, robots | `app/layout.tsx` |
| Open Graph card (1200×630, generated; X/Twitter falls back to it) | `lib/og.tsx`, `app/**/opengraph-image.tsx` |
| Info pages (about, contact, security, privacy, terms, cookies, acceptable use): text, title, description, canonical, share image | `lib/content.ts`, `app/[slug]/` |
| JSON-LD (WebSite, SoftwareApplication with the app URL, FAQPage) | `app/layout.tsx` |
| `sitemap.xml`, `robots.txt`, web manifest | `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` |
| Icons (SVG, Apple touch) | `app/icon.svg`, `app/apple-icon.tsx` |
| AI-crawler summary, with the app link (generated) | `app/llms.txt/route.ts` |

## Going live checklist
1. Set `NEXT_PUBLIC_SITE_URL` to the real origin and `NEXT_PUBLIC_APP_URL` to the app. Canonicals, the sitemap, OG URLs and `llms.txt` all derive from them.
2. Verify the domain in Google Search Console and Bing Webmaster Tools; submit `/sitemap.xml`.
3. Check cards with the Facebook Sharing Debugger and the LinkedIn Post Inspector.
4. Run Lighthouse; keep the SEO score at 100.

## Adding an information page
1. Add an entry to `INFO_PAGES` in `lib/content.ts` (slug, group, title, description, share-image line, sections).
2. That is all: the page, its metadata, share image, sitemap entry and footer/side links come from it.

The legal pages are plain-language templates, not legal advice. Have a lawyer review them before launch.

## Environment
- `NEXT_PUBLIC_CONTACT_EMAIL`: shown on the contact, security, privacy and terms pages. Without it those pages say contact details are coming.
