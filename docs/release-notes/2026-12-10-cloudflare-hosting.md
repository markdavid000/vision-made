---
date: 2026-12-10
branch: build/cloudflare-hosting
base: dev
scenario-impact: needs_automation
---

# The store is hosted on Cloudflare for free

Implements [ADR-2026-12-10-hosting-on-cloudflare](../adr/ADR-2026-12-10-hosting-on-cloudflare.md). Vercel's free plan does not allow a business, so the store moves to Cloudflare Workers, whose free plan does. Clients see no difference.

## Changes

- Added `@opennextjs/cloudflare` 1.20.20 and `wrangler` 4.172.1 (the newest release older than pnpm's one-day safety window), `wrangler.jsonc` with the `vision-made` and `vision-made-staging` Workers, `open-next.config.ts` and `.dev.vars.example`.
- Added the `build:cloudflare`, `preview`, `deploy`, `deploy:staging` and `smoke:worker` scripts. The Worker smoke test runs the store on the Workers runtime, checks every route and security header, and fails if the Worker is over the free plan's 3 MB gzipped limit.
- `siteConfig` reads `SITE_URL` and `SITE_ENV` instead of Vercel's variables; both are listed in `.env.example`.
- Preflight and CI add the Cloudflare build and the Worker smoke test.
- Dependabot updates `next`, `@opennextjs/cloudflare` and `wrangler` together.
- Architecture, deploy checklist, contributing guide, security policy, standards, README and AGENTS now say Cloudflare. The earlier ADRs are marked as superseded in part.

## Removed

- Every Vercel reference: the Vercel site variables, `.vercel` ignore entries and the Vercel deployment notes.

## Verification

- `pnpm preflight` passes all 11 gates, including the Worker smoke test on the Workers runtime.
- Worker size: 979 KiB gzipped, limit 3,072 KiB.
