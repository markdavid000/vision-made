# How the Vision Made store is set up, in plain English

- **Status:** Approved
- **Hosting changed by:** [ADR-2026-12-10-hosting-on-cloudflare-for-dummies.md](ADR-2026-12-10-hosting-on-cloudflare-for-dummies.md)
- **Technical version:** [ADR-2026-12-10-project-foundation.md](ADR-2026-12-10-project-foundation.md)

## What is the problem?

Vision Made needs an online store so clients anywhere in the world can order without messaging on WhatsApp first. Before building it, we need to decide how the project is organised and which tools build it, so it stays tidy as it grows.

## What are we doing about it?

The store is organised exactly like the Bluff project: the same folders, the same rules, and the same automatic checks. Every area of the store (the shop, the cart, checkout, client accounts, and the owner's dashboard) gets its own folder. Every change is checked automatically for tidiness, leftover notes, technical words on screen, and whether the site still builds and passes its tests. The website is hosted on Vercel, so there is no server to look after.

## What changes for people?

Clients get a fast, reliable store. The owner gets a project any developer who knows Bluff can pick up straight away. Hosting starts free and grows with traffic.

## What could go wrong?

The strict checks make each change take a little longer. We accept that, because a store that takes money must not break without anyone noticing.
