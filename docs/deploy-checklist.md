# Deploy checklist

Go through this before `staging` or `main` serves customers. Tick every line for each environment.

## Environment variables (Cloudflare)

- [ ] Workers Builds is connected to the repository for `vision-made` (branch `main`, deploy command `pnpm --filter @vision-made/web deploy`) and `vision-made-staging` (branch `staging`, deploy command `pnpm --filter @vision-made/web deploy:staging`).
- [ ] Build variables `SITE_URL` (the public address, no trailing slash) and `SITE_ENV` (`production` or `staging`) are set for each Worker.
- [ ] Secrets are set with `wrangler secret put` (add `--env staging` for staging), never in `wrangler.jsonc`.
- [ ] Every name in `apps/web/.env.example` is set for the environment.
- [ ] Staging uses Flutterwave test keys and the WhatsApp sandbox number; production uses live keys and the owner's number.
- [ ] No secret has a `NEXT_PUBLIC_` prefix.

## Data

- [ ] Every migration in `apps/web/supabase/migrations/` is applied to the environment's Supabase project.
- [ ] Row-level security is on for every table.
- [ ] The owner's account has the `owner` role, and no other account does.
- [ ] The `products` storage bucket exists and is public to read.

## Payments

- [ ] The Flutterwave webhook points at `https://<host>/api/payments/webhook` with the environment's secret hash.
- [ ] A test payment marks its order `paid` exactly once.

## Order alerts

- [ ] The `new_order` WhatsApp template is approved by Meta.
- [ ] A test payment delivers one alert to the right number.

## By hand

- [ ] Sign up, confirm the email, sign in, reset the password, sign out.
- [ ] Add pieces in two sizes, pay, see the order under My orders.
- [ ] As the owner, add a product with photos in the studio and see it in the shop.
- [ ] Floating WhatsApp button and every social link open the right page.
- [ ] Check on a phone over a slow connection, and with reduced motion turned on.
