# ADR-2026-12-10: Project foundation

- **Status:** Approved
- **Approved by:** (MarkDavid, 10th Dec 2026)
- **Superseded in part by:** [ADR-2026-12-10-hosting-on-cloudflare.md](ADR-2026-12-10-hosting-on-cloudflare.md) (hosting)
- **Companion:** [ADR-2026-12-10-project-foundation-for-dummies.md](ADR-2026-12-10-project-foundation-for-dummies.md)

## Context

Vision Made is a clothing brand that sells through WhatsApp and phone today. Clients abroad, or anyone who cannot reach the owner directly, need a store where they can create an account, browse every piece with its fixed price, add pieces to a cart, pay, and have the owner alerted to the order.

The owner wants the codebase built exactly like Bluff (`~/Documents/bluff`): one pnpm workspace, feature-based layers with lint-enforced boundaries, ADRs before code, no comments, plain-language copy checks, and the same gates and branch flow.

## Options considered

### Repository shape

- **A single Next.js app at the root.** Fewer files, but it diverges from Bluff, and has nowhere to put shared code later (an email template package, a worker).
- **One pnpm workspace with `apps/web`, as Bluff does.** Same commands, scripts and CI as Bluff. `packages/` stays empty until a second package has a real caller.

### Web framework

- **Next.js 16 App Router with React 19 and the React Compiler**, as Bluff. Server Components keep the product pages light, route handlers hold the payment and alert secrets, and Vercel hosts it with no server to run.
- **A separate API server (Express or Fastify) plus a static front end.** Two deployables and two sets of secrets for a store this size. No gain.

### Hosting

- **Vercel**, as Bluff: `main` to production, `staging` to a staging URL, a preview link per pull request.
- **A VPS.** Cheaper at scale, but the owner would have to patch and watch a server.

## Decision

- One pnpm workspace: `apps/web` (`@vision-made/web`). `packages/` is created by the first change that needs a shared package.
- Web: Next.js 16 App Router, React 19 with the React Compiler, TypeScript strict, Tailwind CSS v4, shadcn/ui, Vitest and Testing Library, ESLint with `eslint-plugin-boundaries` in the same default-deny layer policy as Bluff.
- Layers: `app/` → `components/layout/` → `features/<name>/` → `components/shared/` → `components/ui/` and `hooks/` → `lib/` → `config/`. Planned features: `landing`, `catalog`, `cart`, `checkout`, `account`, `orders`, `studio` (the owner's product and order dashboard).
- Repository files copied from Bluff and renamed: `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/architecture.md`, `docs/engineering-standards.md`, `docs/adr/`, `docs/plans/`, `docs/release-notes/`, `scripts/check-comments.mjs`, `scripts/check-copy.mjs`, `scripts/preflight.sh`, `lefthook.yml`, `commitlint.config.mjs`, `knip.ts`, `.github/` (CI, setup action, Dependabot, issue and pull request templates), `.claude/settings.json` with attribution off, and a `vision-made-engineering-standards` skill.
- The Solidity, FHE, wallet and chip rules are dropped. In their place the standards get a **Money** section: prices are integers in the smallest unit (kobo, cents), never floats, and the server always computes the total from the catalogue, never from the browser.
- Branch flow: feature branch → `dev` → `staging` → `main`, with the same `branch flow` CI check and local branch guard.
- Hosting: Vercel.
- No comments anywhere; customer-facing text in `copy.ts`; the copy check bans technical words such as "webhook", "API" and "payload", and bans dashes.

## Diagram

```
vision-made/
├── apps/web                     Next.js on Vercel
│   └── src/
│       ├── app/                 routes: (shop) (account) (studio) api/
│       ├── components/layout/   header, footer, floating WhatsApp
│       ├── features/            landing catalog cart checkout account orders studio
│       ├── components/shared/   price, product card, empty and error states
│       ├── components/ui/       shadcn primitives
│       ├── hooks/  lib/  config/
├── docs/                        architecture, standards, ADRs, plans, release notes
├── scripts/                     comments, copy, preflight
└── .github/                     CI, Dependabot, templates

CI: branch flow │ format, comments, copy, lint, typecheck, knip │ tests │ build + smoke
```

## Consequences

- Anyone who knows Bluff knows this repository on day one.
- The same gates slow small changes by a few minutes each; the payoff is a store that does not break quietly.
- Packages added now: Next.js, React, Tailwind, shadcn and its peers, Vitest and Testing Library, ESLint with boundaries, Prettier with the Tailwind plugin, knip, Lefthook, commitlint. Payment, data and animation packages are added by their own ADRs, in the change that first uses them.

## Verification

`pnpm preflight` passes on the scaffold: format, comments, copy, lint, typecheck, tests, knip, production build and the smoke test against the landing page.
