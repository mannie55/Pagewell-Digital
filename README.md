# PageWell Digital

Agency website built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Getting started

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

## Scripts

| Command             | What it does         |
| ------------------- | -------------------- |
| `npm run dev`       | Start the dev server |
| `npm run build`     | Production build     |
| `npm run lint`      | ESLint               |
| `npm run typecheck` | TypeScript check     |
| `npm run format`    | Format with Prettier |

## Structure

- `app/` — routes, layout, `sitemap.ts`, `robots.ts`
- `components/sections/` — page sections (hero, services, …)
- `components/ui/` — reusable building blocks (buttons, cards, …)
- `content/` — MDX content (case studies, blog)
- `lib/site.ts` — site name, description and URL used across metadata

## Cloudflare Web Analytics

1. In Cloudflare Web Analytics, add the production hostname and choose **manual JS snippet** installation. Disable automatic beacon injection and any duplicate loaders so the banner controls consent.
2. Copy only the public site token from the snippet into the production **build** variable `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN`. Never use an account API key. Leave it empty for previews.
3. Rebuild and deploy. In a fresh browser session, check the Network tab for `beacon.min.js`. There should be no request before consent or after Reject. Accept analytics in a fresh session and verify one script loads and a RUM request succeeds. Check the dashboard after browsing a few pages.

The site uses the existing cookie preferences. Clearing site data and reloading resets consent. Traffic totals exclude visitors who decline or block the beacon.
