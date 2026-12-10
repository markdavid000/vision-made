# How clients pay, in plain English

- **Status:** Approved
- **Technical version:** [ADR-2026-12-10-checkout-and-payments.md](ADR-2026-12-10-checkout-and-payments.md)

## What is the problem?

Clients need a simple, trusted way to pay exactly what their cart says, from Nigeria or abroad. The owner's account number must not be shown on the website; it should only appear once a client is actually paying.

## What are we doing about it?

We use Flutterwave, a payment service built for African businesses that also accepts cards from around the world. When a client presses Pay, the store works out the total itself from the real prices, so nobody can change a price. A Flutterwave payment window then opens, where the client pays by card, bank transfer or USSD. If they choose bank transfer, an account number appears only inside that window. The money lands in the owner's account, and the order is marked paid only once Flutterwave confirms it.

## What changes for people?

Clients pay the way they already know. The owner gets paid automatically and never has to check transfers by hand. Flutterwave keeps a small fee from each payment. The owner needs to open a Flutterwave business account; until then the store uses test payments.

## What could go wrong?

A payment could be confirmed late. The order then stays "checking your payment" until Flutterwave confirms, and nothing is marked paid on a guess. If the owner prefers Paystack, it can replace Flutterwave with a small change.
