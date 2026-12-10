# ADR-2026-12-10: Hosting on Cloudflare

- **Status:** Approved
- **Approved by:** (MarkDavid, 10th Dec 2026)
- **Supersedes:** the hosting part of [ADR-2026-12-10-project-foundation.md](ADR-2026-12-10-project-foundation.md)
- **Companion:** [ADR-2026-12-10-hosting-on-cloudflare-for-dummies.md](ADR-2026-12-10-hosting-on-cloudflare-for-dummies.md)

## Context

The project foundation chose Vercel. Vercel's free Hobby plan is for personal, non-commercial use only, and Vision Made is a business that takes payments, so Vercel would need the Pro plan at about 20 dollars a month. The owner has no budget for hosting.

The store needs: server-rendered pages, server actions, one route handler for the payment webhook, the proxy for route protection, and image delivery for product photos.

## Options considered

### Vercel Pro

Every Next.js feature works with no adapter. About 20 dollars a month. Rejected on cost.

### Cloudflare Workers via OpenNext

The free plan allows commercial use: 100,000 requests a day, which covers a growing store. `@opennextjs/cloudflare` runs Next.js App Router, server actions, route handlers and the proxy on Workers. Bluff's predecessor, New Markets, runs this way. Costs to us: an adapter, Wrangler, a Worker smoke test, a 3 MB compressed limit on the Worker bundle on the free plan, and no Cache Components (they deadlock on Workers with Next.js 16.3 and later).

### Netlify free

Allows commercial use, but the free plan's monthly build minutes and function limits are tighter, and nobody on the team has run Next.js 16 on it.

## Decision

Host the store on Cloudflare Workers through OpenNext, free plan, connected to the GitHub repository with Workers Builds.

- Two Workers: `vision-made` (production, from `main`) and `vision-made-staging` (from `staging`). Pull requests get preview URLs from Workers Builds.
- Added: `@opennextjs/cloudflare` and `wrangler` in `apps/web`, `wrangler.jsonc`, `open-next.config.ts`, `.dev.vars.example`, and scripts `preview`, `deploy` and `smoke:worker`.
- Product photos are served from Supabase Storage through `next/image` with a custom loader using Supabase's image transformations, because the Next.js image optimiser needs a paid Cloudflare feature. Placeholders in `public/` are pre-sized at build time.
- Secrets are set as Worker secrets with `wrangler secret put`, never in `wrangler.jsonc`. Non-secret settings are Worker variables.
- `siteConfig.url` reads a `SITE_URL` variable set per Worker, replacing the Vercel variables.
- CI keeps `next build` and the smoke test, and adds an OpenNext build so a bundle over the size limit fails the `quality` check.
- Cache Components stay off; the architecture document records why.
- `docs/architecture.md`, `docs/deploy-checklist.md`, `SECURITY.md`, `CONTRIBUTING.md`, `README.md` and the other ADRs that say Vercel are updated in the same change.

## Diagram

```
 GitHub ── pull request ──► CI (quality: build, smoke, OpenNext build) ──► merge
   │                                                      │
   ▼                         ┌────────────────────────────┤
 Workers Builds preview      ▼                            ▼
 (every PR)           vision-made-staging           vision-made
                      (staging branch)              (main branch)
                             │                            │
                             └── Worker secrets: Supabase, Flutterwave, WhatsApp
```

## Consequences

- Hosting is free, commercial use included, up to 100,000 requests a day.
- One more layer between Next.js and the platform: a Next.js upgrade waits until OpenNext supports it. Dependabot groups `next` with `@opennextjs/cloudflare`.
- Workers run a subset of Node.js. Every package is checked to run on Workers before it is added (Supabase, `fetch` calls to Flutterwave and WhatsApp all do).
- If the store outgrows the free plan, Workers Paid is 5 dollars a month.
- Packages added: `@opennextjs/cloudflare`, `wrangler`. Nothing to remove; Vercel was never set up.

## Verification

- `pnpm preflight` adds the OpenNext build and passes.
- `pnpm --filter @vision-made/web preview` serves the store locally on the Workers runtime, and `smoke:worker` passes against it.
- A pull request shows a preview URL that serves the front page with the security headers.
