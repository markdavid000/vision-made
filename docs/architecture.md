# Architecture

This is the shape of the codebase and the rules that keep it that way. ESLint enforces the import rules in the web app, so a violation fails `pnpm lint` and CI.

## The repository

Vision Made is one pnpm workspace. It follows the same shape as Bluff so the same commands, checks and habits apply.

```
vision-made/
├── apps/
│   └── web/                Next.js store customers and the owner use
├── packages/               created by the first change that needs a shared package
├── docs/                   architecture, standards, ADRs, plans, release notes
├── scripts/                repository checks: comments, copy, preflight
└── .github/                CI, Dependabot, issue and pull request templates
```

| Package    | Name               | Holds                                                                                          |
| ---------- | ------------------ | ---------------------------------------------------------------------------------------------- |
| `apps/web` | `@vision-made/web` | The store: catalogue, bag, checkout, accounts, order history and the owner's studio dashboard. |

## How the pieces talk

```
 Customer's browser                     Cloudflare Worker (apps/web)                Services
┌────────────────────────┐   pages     ┌──────────────────────────────┐        ┌─────────────────────┐
│ Server-rendered pages  │◄────────────┤ Server Components            │◄──────►│ Supabase            │
│ + small client islands │             │   catalogue, product, orders │  read  │  Auth, Postgres,    │
│   bag, motion, forms   │── actions ─►│ Server actions               │  write │  Storage (photos)   │
└──────────┬─────────────┘             │   add to bag, pay, studio    │        └─────────────────────┘
           │ pays in popup             │ Route handlers               │
           ▼                           │   /api/payments/webhook ─────┼──────► WhatsApp Cloud API
┌────────────────────────┐  webhook    │                              │          owner's alert
│ Flutterwave checkout   ├────────────►│                              │
└────────────────────────┘             └──────────────────────────────┘
```

- **Reads** happen in Server Components wherever possible, so product pages arrive as finished HTML. The few browser reads use TanStack Query.
- **Writes** go through server actions and one shared action status model (see [Action status](engineering-standards.md#action-status-and-feedback)).
- **Prices** are always looked up on the server. The browser never sends a price that is trusted.
- **Payments** are confirmed only by Flutterwave's signed webhook plus a verify call. Only then is the order `paid` and the owner alerted on WhatsApp.

## Layers in the web app

The web app uses the **feature-based architecture with one-way layers** from Bluff, the structure popularised by [Bulletproof React](https://github.com/alan2207/bulletproof-react). Code is grouped by what it does for the customer (a feature), not by its technical kind. Every import points down the diagram, and features never import each other.

Two rules on top:

1. **Features have a public entry point.** Outside code imports a feature only through its `index.ts` (or `server.ts` for server-only exports). Everything else in the folder is private and free to change.
2. **The lint policy is default-deny.** An import is allowed only if a policy names it. A new folder under `src/` that fits no layer fails lint until this document says where it belongs.

```
            ┌────────────────────────────┐
            │  app/   routes, layouts,   │
            │         providers          │
            └─────────────┬──────────────┘
                          │
            ┌─────────────▼──────────────┐
            │  components/layout/        │
            │  app shell                 │
            └─────────────┬──────────────┘
                          │  (features via index.ts only)
            ┌─────────────▼──────────────┐
            │  features/<name>/          │
            │  one folder per store      │
            │  area, never cross-import  │
            └─────────────┬──────────────┘
                          │
            ┌─────────────▼──────────────┐
            │  components/shared/        │
            │  reusable composites       │
            └─────────────┬──────────────┘
                          │
       ┌──────────────────┼──────────────────┐
       ▼                  ▼                  │
┌──────────────┐   ┌──────────────┐          │
│ components/  │──▶│   hooks/     │          │
│ ui/          │   │ cross-cutting│          │
└──────┬───────┘   └──────┬───────┘          │
       └────────┬─────────┘                  │
                ▼                            ▼
         ┌──────────────┐            ┌──────────────┐
         │    lib/      │───────────▶│   config/    │
         │ pure utils   │            │ static config│
         └──────────────┘            └──────────────┘
```

| Layer                | Holds                                                                                           | May import                                                        |
| -------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `app/`               | Routes, layouts, metadata files and the client providers. Composes features, owns no logic.     | everything below; features through `index.ts` only                |
| `components/layout/` | The app shell: header, navigation, footer, social links.                                        | `shared`, `ui`, `hooks`, `lib`, `config`; features via `index.ts` |
| `features/<name>/`   | Everything one store area needs: components, hooks, queries, actions, wording, types.           | its own files, `shared`, `ui`, `hooks`, `lib`, `config`           |
| `components/shared/` | Reusable composites two or more features need: price, product card, empty and error states.     | `shared`, `ui`, `hooks`, `lib`, `config`                          |
| `components/ui/`     | Design system primitives from shadcn. Know nothing about the store.                             | `ui`, `hooks`, `lib`                                              |
| `hooks/`             | Hooks needed by two or more features, such as the action status hook and the motion hooks.      | `hooks`, `lib`, `config`                                          |
| `lib/`               | Framework-free code needed by two or more features: money, error translation, notify, Supabase. | `lib`, `config`                                                   |
| `config/`            | Static configuration: site name, brand links, routes, environment.                              | `config`                                                          |

### `ui` and `shared`

Both are reusable, and the difference is what they know.

- `components/ui/` is the design system: `Button`, `Dialog`, `Sheet`, `Skeleton`. A primitive would work unchanged in any app.
- `components/shared/` is built from primitives and knows Vision Made's conventions, but not any one feature: `Price`, `ProductCard`, `EmptyState`, `ErrorState`, `ActionButton`, `Micrographic`.

When a component inside a feature is needed by a second feature, it moves to `components/shared/` in the same change. It never gets imported across features.

## Inside a feature

Create only the folders a feature needs. An empty folder is noise.

```
src/features/<name>/
├── components/      UI for this feature only
├── hooks/           stateful logic for this feature (custom hooks)
├── lib/             pure logic and mappers for this feature, with tests
├── actions.ts       server actions for this feature
├── queries.ts       TanStack Query options factories, keys start with the feature name
├── copy.ts          every customer-facing string this feature shows
├── types.ts         the feature's domain types
├── index.ts         public API for the rest of the app
└── server.ts        server-only public API (data loaders), when needed
```

- `index.ts` exports what the rest of the app may render or call.
- Tests sit next to the file they cover: `cart-total.ts` and `cart-total.test.ts`.

The planned features:

| Feature    | Store area                                                                 |
| ---------- | -------------------------------------------------------------------------- |
| `landing`  | The front page: loader, kinetic hero, text mask, lookbook, collections     |
| `catalog`  | `/shop`, `/shop/[category]` and `/shop/[category]/[slug]` with sizes       |
| `cart`     | The bag: add, change size or quantity, remove, keep across visits          |
| `checkout` | Order summary, server repricing, Flutterwave payment, payment confirmation |
| `account`  | Sign up, sign in, password reset, profile and delivery details             |
| `orders`   | A customer's order history and each order's status                         |
| `studio`   | The owner's dashboard: products, photos, prices, sizes, stock and orders   |

A feature folder is created by the change that first needs it.

## Where does this go?

| You are adding                                 | Put it in                                                |
| ---------------------------------------------- | -------------------------------------------------------- |
| A page                                         | `src/app/`, as thin as possible, delegating to a feature |
| UI used by one feature                         | that feature's `components/`, even if it looks generic   |
| UI two or more features need                   | `src/components/shared/`                                 |
| A primitive that knows nothing about the store | `src/components/ui/`, via `pnpm dlx shadcn add`          |
| Stateful logic used by one feature             | that feature's `hooks/`                                  |
| A hook two or more features need               | `src/hooks/`                                             |
| A pure function two or more features need      | `src/lib/`                                               |
| A database read for a page                     | the feature's `server.ts`                                |
| A database write                               | the feature's `actions.ts`                               |
| Text a customer reads                          | the feature's `copy.ts`                                  |
| A link, handle, phone number or brand setting  | `src/config/brand.ts`                                    |
| A table, column or access rule                 | `apps/web/supabase/migrations/`                          |

When two features keep needing each other, they are one feature. Merge them; do not open a path between them. When one feature must show another's UI, the route composes them and passes a slot (`children`, a render prop, or a callback).

## Server and client

- Components are Server Components by default. Add `"use client"` only to the smallest component that needs state, effects, event handlers or browser APIs.
- The client providers (TanStack Query, toasts) live in one `"use client"` file, `app/providers.tsx`.
- The motion layer (GSAP, ScrollTrigger, SplitText, Lenis) is a client island loaded with `next/dynamic` after the page is interactive. Shopping works without it.
- **Route protection:** `src/proxy.ts` runs before `(account)`, `(studio)` and checkout routes. It refreshes the Supabase session cookie, sends signed-out visitors to `/sign-in`, and sends anyone who is not the owner away from `(studio)`. Server actions check the session and role again; the proxy is never the only guard.
- Secrets never reach the client. A value that would need a `NEXT_PUBLIC_` prefix to work is not a secret by definition; anything else goes behind a server action or route handler.

## Rendering and caching

The catalogue and product pages are rendered on the server and revalidated when the owner saves a product in the studio. The bag, checkout and account pages are rendered per request.

Cache Components are off because they deadlock on Cloudflare Workers with Next.js 16.3 and later. Do not turn on `cacheComponents` or `partialPrefetching`, and do not use `"use cache"` or `cacheLife`, until OpenNext supports them; turning them on is an ADR, and `pnpm --filter @vision-made/web smoke:worker` must pass.

The Next.js image optimiser needs a paid Cloudflare feature, so every photo is sized before it is added and `src/lib/photo-loader.ts` picks the right copy for the screen. For `name.jpg` in `public/products/` or `public/editorial/` there are four WebP copies beside it: `name-400.webp`, `name-800.webp`, `name-1200.webp` (named by width, quality 86) and `name-full.webp` (quality 82). The full copy is 1800 pixels wide for products, never under 1500, and at least 2400 for landing page photos (3200 for the three shown across the whole screen). Code refers to `name.jpg`, which is also the small picture used in shared links. `photo-files.server.test.ts` fails if a copy is missing or too small. To make a copy: `cwebp -q 86 -resize 800 0 original.jpg -o name-800.webp`. How the owner's uploaded photos are resized is decided with the studio.

## Deployment

- **Web app:** Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare), free plan, built by Workers Builds from GitHub. `apps/web/wrangler.jsonc` defines `vision-made` (production, from `main`) and `vision-made-staging` (`--env staging`, from `staging`); pull requests get preview URLs. `siteConfig.url` reads the `SITE_URL` build variable and `siteConfig.isProduction` reads `SITE_ENV`. The Worker must stay under 3 MB gzipped; `smoke:worker` checks it.
- **Data, accounts and photos:** one Supabase project per environment (staging and production). Migrations are applied from `apps/web/supabase/migrations/`.
- **Payments:** Flutterwave test keys on staging, live keys on production. The webhook URL is `/api/payments/webhook` on each environment.
- **Order alerts:** WhatsApp Cloud API; a sandbox number on staging, the owner's number on production.
- **Variables:** listed in `apps/web/.env.example`. Secrets are Cloudflare Worker secrets, set with `wrangler secret put`; local Worker runs read `apps/web/.dev.vars`.
