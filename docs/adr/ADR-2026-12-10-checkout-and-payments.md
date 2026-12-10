# ADR-2026-12-10: Checkout and payments

- **Status:** Approved
- **Approved by:** (MarkDavid, 10th Dec 2026)
- **Superseded in part by:** [ADR-2026-12-10-hosting-on-cloudflare.md](ADR-2026-12-10-hosting-on-cloudflare.md) (where secrets live)
- **Companion:** [ADR-2026-12-10-checkout-and-payments-for-dummies.md](ADR-2026-12-10-checkout-and-payments-for-dummies.md)

## Context

Clients pay exactly the total of the pieces in their cart. There is no negotiation. Payment must be simple, work for clients in Nigeria and abroad, and pay into the owner's account. The owner's account number must never appear on the site; bank details may appear only inside the payment step, once the client has chosen to pay.

The owner is happy with either Paystack or Flutterwave and has no account with either yet.

## Options considered

### Option A: Paystack

Excellent checkout for Nigerian cards, bank transfer, USSD and bank apps. International Visa, Mastercard and Amex cards are accepted once the business enables them. "Pay with transfer" shows a one-time account number inside the Paystack popup, which then settles to the owner's account.

### Option B: Flutterwave

The same Nigerian methods, plus wider support for international cards, other African mobile money and foreign currencies. "Bank transfer" also shows a one-time account number inside its own popup, then settles to the owner's account.

### Option C: Show the owner's bank details at checkout and confirm by hand

No fees, but every order needs a manual check, payments cannot be matched automatically, and fraud is easy.

## Decision

Option B, Flutterwave, because the store exists for clients all over the world. Paystack remains a straight swap if the owner prefers it: only `features/checkout` and one route handler would change.

- **The price is the server's.** On "Pay", a server action reads the cart's product ids, sizes and quantities, looks every price up in the database, and creates an `orders` row with status `awaiting_payment` and the total in kobo. The browser never sends a price.
- **Payment step.** The client sees an order summary, then opens the Flutterwave checkout. Card, bank transfer (a one-time account number shown only inside this step), USSD and other methods are offered there. No bank details are rendered anywhere else.
- **Confirmation.** The order is marked `paid` only on the server, after the Flutterwave webhook arrives with a valid signature and a follow-up verify call confirms the amount, currency and our order reference. The redirect back to the store shows "Checking your payment…" until then.
- **Order states:** `awaiting_payment` → `paid` → `packed` → `sent`, or `awaiting_payment` → `failed` / `abandoned`. The owner moves orders forward in the studio.
- **Currency:** naira at launch. Showing prices in dollars or pounds is a later ADR.
- **Secrets:** the Flutterwave secret key and webhook hash live in Vercel environment variables, read only in `server-env.ts`. The public key is the only `NEXT_PUBLIC_` value.

## Diagram

```
client ── Pay ──► server action: reprice cart from DB ──► orders (awaiting_payment)
   │                                                   │ reference
   ▼                                                   ▼
Flutterwave checkout (card · transfer · USSD) ◄── public key + reference + total
   │
   └── webhook ──► /api/payments/webhook ── check signature ── verify call
                                                   │ amount, currency, reference match
                                                   ▼
                                        orders: paid ──► order alert (see alerts ADR)
```

## Consequences

- Clients pay in a familiar, trusted popup; the owner's account number never appears on the site.
- Flutterwave charges a fee per payment (about 2% locally, more for international cards). The owner opens and verifies a Flutterwave business account; we cannot do that for them.
- No packages: the checkout script loads from Flutterwave, and the server uses `fetch`.
- Placeholder test keys are used until the owner's account is approved.

## Verification

- Server tests: the total ignores any price in the request; a webhook with a bad signature, a wrong amount or an unknown reference never marks an order paid; a repeated webhook does not alert twice.
- Manual check with Flutterwave test cards and a test bank transfer in the staging store.
