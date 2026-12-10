# Vision Made

The online store for Vision Made, a clothing brand. Clients anywhere in the world create an account, browse every piece with its fixed price, add pieces to a bag, pay in a secure payment window, and the owner gets a WhatsApp message for every paid order.

## Contents

1. [What the store does](#1-what-the-store-does)
2. [How it looks](#2-how-it-looks)
3. [How the pieces fit together](#3-how-the-pieces-fit-together)
4. [Every tool and service we use](#4-every-tool-and-service-we-use)
5. [Run it locally](#5-run-it-locally)
6. [Tests and quality checks](#6-tests-and-quality-checks)
7. [Repository layout](#7-repository-layout)
8. [Further reading](#8-further-reading)

## 1. What the store does

- **Accounts:** sign up with an email and password, confirm the email, sign in, reset a forgotten password.
- **Shop:** tracksuit tops and trousers priced separately, casual wear, suits, sportswear, caps and beanies. Every price sits directly beneath its piece. There is no negotiation: the client pays exactly the total of the bag.
- **Payment:** Flutterwave, by card, bank transfer or USSD. The owner's account number never appears on the site; a one-time account number shows only inside the payment window.
- **Order alerts:** every paid order sends the owner a WhatsApp message and appears in the studio.
- **Studio:** the owner's private dashboard for products, photos, prices, sizes, stock and orders.
- **Contact:** a floating WhatsApp button opens the business WhatsApp chat; Instagram, TikTok and X icons open the brand's pages.

## 2. How it looks

Swiss and editorial, with a light touch of minimalism: a strict grid with hairlines, very big type, very big photos with square corners, and small printed details such as item codes. Warm off-white, ink black and one oxblood accent. The motion (a counting loader, headlines that rise in, photos revealed on scroll, a pinned lookbook) is described in [the look ADR](docs/adr/ADR-2026-12-10-look-feel-and-motion.md).

## 3. How the pieces fit together

See [`docs/architecture.md`](docs/architecture.md) for the diagram, the layers and the import rules.

## 4. Every tool and service we use

| Area                   | Tool                                                                     |
| ---------------------- | ------------------------------------------------------------------------ |
| Web app                | Next.js 16 App Router, React 19 with the React Compiler, TypeScript      |
| Styling                | Tailwind CSS v4, shadcn/ui, Inter Tight, Instrument Serif, IBM Plex Mono |
| Motion                 | GSAP with ScrollTrigger and SplitText, Lenis                             |
| Accounts, data, photos | Supabase                                                                 |
| Payments               | Flutterwave                                                              |
| Order alerts           | WhatsApp Cloud API                                                       |
| Hosting                | Cloudflare Workers through OpenNext                                      |
| Tests                  | Vitest, Testing Library                                                  |
| Tooling                | pnpm, ESLint with layer boundaries, Prettier, knip, Lefthook, commitlint |

Each service is added by the change that first uses it; see the ADRs in [`docs/adr/`](docs/adr/).

## 5. Run it locally

You need Node 24 and pnpm (pinned in `package.json`).

```bash
pnpm install
cp apps/web/.env.example apps/web/.env.local
pnpm dev
```

Open http://localhost:3000.

## 6. Tests and quality checks

```bash
pnpm preflight
```

Runs format, comments, copy, lint, typecheck, tests, knip, the production build and smoke test, and the Cloudflare build with a smoke test on the Workers runtime. CI runs the same gates on every pull request. See [`CONTRIBUTING.md`](CONTRIBUTING.md#quality-gates).

## 7. Repository layout

```
vision-made/
├── apps/web/            the store
├── docs/                architecture, standards, ADRs, plans, release notes
├── scripts/             comments, copy, preflight
└── .github/             CI, Dependabot, templates
```

## 8. Further reading

- [`AGENTS.md`](AGENTS.md): the rules every contributor and AI agent follows.
- [`CONTRIBUTING.md`](CONTRIBUTING.md): from first install to a merged pull request.
- [`docs/engineering-standards.md`](docs/engineering-standards.md): the coding bar.
- [`docs/adr/`](docs/adr/): every decision and why.
- [`SECURITY.md`](SECURITY.md): reporting a vulnerability.
