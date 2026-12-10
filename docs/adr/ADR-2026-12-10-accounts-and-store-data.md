# ADR-2026-12-10: Accounts and store data

- **Status:** Approved
- **Approved by:** (MarkDavid, 10th Dec 2026)
- **Companion:** [ADR-2026-12-10-accounts-and-store-data-for-dummies.md](ADR-2026-12-10-accounts-and-store-data-for-dummies.md)

## Context

Clients sign up, sign in and get an account where they see their orders. The owner needs to add pieces, set prices and sizes, upload photos and see orders without a developer. The store needs a database for products, carts and orders, and storage for product photos.

## Options considered

### Option A: Supabase (Postgres, Auth and Storage in one service)

Email and password sign-up with email confirmation and password reset, Postgres with row-level security, and a storage bucket for product photos with resizing. Free tier covers a small store. One dashboard and one set of keys.

### Option B: Neon Postgres, Better Auth and Vercel Blob

Each part is excellent, but it means three services, three bills and three sets of secrets, and sign-in emails need a fourth service.

### Option C: Clerk for accounts plus a separate database

The best ready-made sign-in screens, but they are hard to restyle to the Swiss look, and customer data is split across two vendors.

## Decision

Option A, Supabase.

- **Accounts:** email and password, with confirmation and password reset. Sign-in pages are our own Swiss-styled forms in the `account` feature, not a hosted widget. Google sign-in can be added later by its own ADR.
- **Roles:** `customer` by default; `owner` set by hand in the Supabase dashboard for the owner's account only. The `studio` routes check the role on the server.
- **Route protection:** `src/proxy.ts` refreshes the Supabase session cookie, sends signed-out visitors from `(account)` and checkout routes to `/sign-in`, and sends non-owners away from `(studio)`.
- **Tables:** `profiles`, `products`, `product_variants` (size, stock), `product_images`, `orders`, `order_items`. Prices are integers in kobo. Every table has row-level security: a customer reads only their own profile and orders; products are public to read and writable only by the owner.
- **Photos:** a public `products` bucket, uploaded from the studio, served through `next/image`.
- **Cart:** kept in the browser for guests and moved into the account at sign-in. The server never trusts cart prices; it looks every price up again at checkout.
- **Secrets:** the service role key is read only in `src/config/server-env.ts` and used only in route handlers and server actions.

## Diagram

```
browser ── sign up / sign in ──► Supabase Auth ── session cookie ──► proxy.ts
   │                                                                    │
   │ catalogue (public read)                                            ▼
   ├──────────────────────────► Postgres: products, variants, images
   │ my orders (own rows only, RLS)
   ├──────────────────────────► Postgres: orders, order_items
   │
owner in /studio ── server actions (owner role checked) ──► products + Storage bucket
```

## Consequences

- One service for accounts, data and photos; the owner manages products from the store itself.
- We depend on Supabase; the data is plain Postgres, so it can move later.
- Packages added in the change that first uses them: `@supabase/supabase-js`, `@supabase/ssr`.
- Database changes live as SQL migrations under `apps/web/supabase/migrations/`, reviewed like code.

## Verification

- Server tests for `proxy.ts`: signed-out, customer and owner each reach only their routes.
- Row-level security tests: a customer cannot read another customer's orders, and cannot change a price.
- Manual check: sign up, confirm the email, sign in, reset the password, sign out.
