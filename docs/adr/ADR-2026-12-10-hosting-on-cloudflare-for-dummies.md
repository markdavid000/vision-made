# Putting the store online for free, in plain English

- **Status:** Approved
- **Technical version:** [ADR-2026-12-10-hosting-on-cloudflare.md](ADR-2026-12-10-hosting-on-cloudflare.md)

## What is the problem?

We planned to put the store online with Vercel. Vercel's free plan is not allowed for businesses, and a clothing store is a business, so it would cost about 20 dollars every month. There is no budget for that.

## What are we doing about it?

We put the store online with Cloudflare instead. Cloudflare's free plan allows businesses and handles up to 100,000 visits a day. There will be a test copy of the store for checking changes and the real store for clients, and every change gets its own preview link before it goes live.

## What changes for people?

Clients see no difference. The owner pays nothing for hosting. If the store ever gets very busy, Cloudflare's next plan costs 5 dollars a month.

## What could go wrong?

Cloudflare runs the site in a slightly different way from Vercel, so new versions of the website tools sometimes take a little longer to be supported. Our automatic checks build the store the Cloudflare way on every change, so a problem is caught before it reaches clients.
