# ADR-2026-12-10: Order alerts on WhatsApp

- **Status:** Approved
- **Approved by:** (MarkDavid, 10th Dec 2026)
- **Superseded in part by:** [ADR-2026-12-10-hosting-on-cloudflare.md](ADR-2026-12-10-hosting-on-cloudflare.md) (where secrets live)
- **Companion:** [ADR-2026-12-10-order-alerts-on-whatsapp-for-dummies.md](ADR-2026-12-10-order-alerts-on-whatsapp-for-dummies.md)

## Context

The owner wants a WhatsApp message on their own number every time a client's order is paid, so they can pack and send it without watching the website.

## Options considered

### Option A: WhatsApp Cloud API (Meta's official service)

The store sends a pre-approved message template from a business number to the owner's number. Official, reliable and cheap: a few naira per alert. It needs a Meta business account, a sender number and one approved template. With coexistence, the sender can be the owner's existing WhatsApp Business number.

### Option B: Twilio WhatsApp

Easier onboarding, but Twilio's fee is on top of Meta's, it still needs an approved template, and it adds another vendor.

### Option C: An unofficial free relay (CallMeBot and similar)

No setup cost, but not allowed by WhatsApp for business use, unreliable, and it can stop working without notice. Not suitable for money alerts.

## Decision

Option A, WhatsApp Cloud API.

- **When:** once, when an order first becomes `paid` (see the payments ADR), never on a payment attempt.
- **What:** the template `new_order` with the order number, client name, items with sizes and quantities, the total, the client's phone and delivery city, and a link to the order in the studio.
- **Where it runs:** `lib/order-alert.ts` called from the payment webhook handler after the database update. Failure never undoes the payment: the order is saved with `alert_status = failed`, retried up to three times, and the studio shows a "not yet sent to WhatsApp" marker.
- **Secrets:** the WhatsApp access token, phone number id and the owner's number live in Vercel environment variables, read only in `server-env.ts`.
- **Also visible:** every paid order also appears at the top of the studio's order list, so no order relies on the alert alone.
- **Floating WhatsApp button and social links** are not part of this decision; they are plain `wa.me` and profile links set in `config/brand.ts`.

## Diagram

```
payment webhook ── order marked paid ──► lib/order-alert.ts
                                             │ template new_order
                                             ▼
                                   WhatsApp Cloud API ──► owner's WhatsApp
                                             │ failure
                                             ▼
                              alert_status = failed ── retry ×3 ── studio marker
```

## Consequences

- The owner is told about every paid order on the app they already use.
- Meta charges a small fee per alert. The owner must set up the Meta business account and verify the sender number; we guide them but cannot do it for them.
- No packages: the server calls the Cloud API with `fetch`.
- Until the owner's account is set up, alerts go to a test number from Meta's sandbox.

## Verification

- Server tests: one alert per paid order even if the webhook repeats; a failed send is recorded and retried; nothing is sent for failed or abandoned payments.
- Manual check: a test payment in staging delivers the message to the sandbox number.
