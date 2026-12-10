# Store foundation plan

## Scope

Implements the five approved ADRs of 2026-12-10: project foundation, look feel and motion, accounts and store data, checkout and payments, order alerts on WhatsApp. Delivered as a series of pull requests into `dev`, in this order:

1. **Scaffold:** the repository shape, tooling and gates copied from Bluff, an empty Next.js app, a passing `pnpm preflight`.
2. **Design system:** theme tokens, fonts, Swiss grid, shadcn primitives, layout shell (header, footer, floating WhatsApp and social links).
3. **Catalogue:** landing page, shop and product pages on seed data and placeholder photos, with prices under every piece.
4. **Motion:** loader, kinetic hero, text mask, mask reveals, pinned lookbook, blinds, scramble, line draw, reveal footer.
5. **Accounts:** Supabase sign up, sign in, password reset, route protection, my orders.
6. **Cart and checkout:** cart, server repricing, Flutterwave checkout, webhook confirmation.
7. **Order alerts:** WhatsApp Cloud API alert with retries.
8. **Studio:** owner dashboard for products, photos, prices, sizes and orders.

## Files

```
vision-made/
├── AGENTS.md  CLAUDE.md  CONTRIBUTING.md  SECURITY.md  README.md
├── package.json  pnpm-workspace.yaml  tsconfig.base.json
├── .prettierrc.json  .prettierignore  .editorconfig  .nvmrc  .gitignore  .gitleaksignore
├── lefthook.yml  commitlint.config.mjs  knip.ts
├── .claude/settings.json  .claude/skills/vision-made-engineering-standards/SKILL.md
├── .vscode/settings.json
├── .github/ workflows/ci.yml  actions/setup/action.yml  dependabot.yml
│            pull_request_template.md  ISSUE_TEMPLATE/
├── scripts/ check-comments.mjs  check-copy.mjs  preflight.sh
├── docs/ architecture.md  engineering-standards.md  deploy-checklist.md
│         adr/  plans/  release-notes/
└── apps/web/
    ├── package.json  next.config.ts  eslint.config.mjs  tsconfig.json  components.json
    ├── vitest.config.mts  vitest.setup.ts  .env.example  scripts/smoke.sh
    ├── supabase/migrations/
    ├── public/  assets/
    └── src/
        ├── proxy.ts
        ├── app/ layout.tsx  globals.css  page.tsx  (shop)/  (account)/  (studio)/  api/payments/webhook/
        ├── components/ layout/  shared/  ui/
        ├── features/ landing  catalog  cart  checkout  account  orders  studio
        ├── hooks/
        ├── lib/ money.ts  notify.ts  order-alert.ts  errors.ts
        └── config/ site.ts  brand.ts  routes.ts  env.ts  server-env.ts  security-headers.ts
```

## Interfaces

- `type Kobo = number & { readonly __brand: "Kobo" }`: every price is a whole number of kobo; `formatPrice(kobo)` is the only formatter.
- `Product { id, slug, code, name, category, priceKobo, variants: Variant[], images: ProductImage[] }`, `Variant { size, stock }`.
- `Category`: `tracksuit-top | tracksuit-trouser | casual | suit | sportswear | cap | beanie`.
- `OrderStatus`: `awaiting_payment | paid | packed | sent | failed | abandoned`.
- `config/brand.ts`: WhatsApp number, Instagram, TikTok and X handles. Placeholders until the owner supplies them.

## State

- Cart: `useCart` over `useSyncExternalStore` and browser storage, merged into the account at sign-in.
- Checkout and studio writes: one shared action status model and one `notify` module, as in Bluff.
- Motion: `useScrollReveal`, `usePinnedSequence`, `useTextScramble`, each cleaning up its GSAP context; `useReducedMotion` turns effects into fades.

## Wording

Every customer-facing string lives in its feature's `copy.ts`, in plain language, checked by `pnpm copy:check`.

## Tests

- Money: totals in exact kobo; the server ignores any client price.
- Product card: price and micrographic line always render; loading, empty and error states.
- Proxy: signed-out, customer and owner routes.
- Webhook: bad signature, wrong amount, unknown reference and repeated delivery.
- Alerts: sent once per paid order, retried on failure.
- Reduced motion disables every scroll effect.

## UI

Swiss and editorial per the look ADR: 12-column grid with hairlines, square corners, full-bleed photos, headlines up to 20vw, oxblood only on what should be clicked.

## Photography

Placeholders are real stock photographs from Unsplash plus two AI studio shots (studio for tracksuits, casual and suits; outdoor action for sportswear), checked for other brands' logos, stored in `apps/web/public/placeholders/`, and listed in `public/CREDITS.md`. Each is replaced one for one by the owner's real photos.

## Removal

Nothing exists yet, so nothing is removed.
