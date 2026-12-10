---
date: 2026-12-10
branch: chore/store-foundation
base: dev
scenario-impact: needs_automation
---

# The Vision Made store has its foundation

The repository now has the same shape, rules and checks as Bluff, and the store shows a first editorial front page with the brand name, the collection and the categories. Shopping, accounts and payments come in the next changes.

## Changes

- Added the pnpm workspace, Node 24 pin, Prettier, knip, Lefthook, commitlint, CI, Dependabot, issue and pull request templates.
- Added `AGENTS.md`, `CONTRIBUTING.md`, `SECURITY.md`, the architecture, engineering standards, deploy checklist, ADR, plan and release note folders.
- Added the comment, copy and preflight scripts, adapted from Bluff for a store.
- Added `apps/web`: Next.js 16 with the React Compiler, Tailwind v4 theme tokens (off-white, ink, oxblood), Inter Tight, Instrument Serif and IBM Plex Mono, security headers, robots and sitemap, and the first `landing` feature.
- Added 22 placeholder photos in `apps/web/public/placeholders/`: 20 real stock photographs from Unsplash and 2 AI studio shots, all checked for other brands' logos and listed in `public/CREDITS.md`.

## Removed

- Bluff's shared ESLint base for Node packages and its packages, which nothing here uses yet.

## Verification

- `pnpm preflight` passes: format, comments, copy, lint, typecheck, 7 tests, knip, production build and smoke test (landing first-load JavaScript 166 KB gzipped).
- Opened the front page on desktop and on a phone-sized screen.
