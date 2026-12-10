# Security policy

## Reporting a vulnerability

Report vulnerabilities privately through GitHub: open the repository's **Security** tab and choose **Report a vulnerability**. Do not open a public issue, pull request or discussion.

Include what you found, how to reproduce it, and the impact you expect. We acknowledge reports within three working days and keep you informed until the issue is fixed.

The issues we most want to hear about:

- a way to pay less than the listed price, or to have an order marked paid without paying,
- a way to read or change another customer's orders, address or phone number,
- a way to reach the owner's studio without the owner's account,
- a way to send fake payment confirmations or fake WhatsApp alerts.

## Supported versions

Only the code on `main`, deployed to production, is supported. Fixes ship from `main`.

## Handling secrets

Secrets never enter the repository.

- Store secrets (the Supabase service role key, the Flutterwave secret key and webhook hash, the WhatsApp access token) live in Cloudflare Worker secrets, set with `wrangler secret put` and never written in `wrangler.jsonc`, and in each developer's own `apps/web/.env.local`.
- Every pull request is scanned with gitleaks. If a secret is committed by mistake, treat it as leaked: rotate it first at the provider, then remove it from history.
