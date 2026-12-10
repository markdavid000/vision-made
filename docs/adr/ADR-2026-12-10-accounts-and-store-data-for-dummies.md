# Client accounts and where the store keeps its information, in plain English

- **Status:** Approved
- **Technical version:** [ADR-2026-12-10-accounts-and-store-data.md](ADR-2026-12-10-accounts-and-store-data.md)

## What is the problem?

Clients need to sign up, sign in and see their orders. The owner needs to add new pieces, change prices and upload photos without calling a developer. All of this has to be stored safely somewhere.

## What are we doing about it?

We use one service, Supabase, for client accounts, the list of products and orders, and product photos. Clients sign up with their email and a password, confirm their email, and can reset a forgotten password. The owner gets a private dashboard inside the store, called the studio, to add pieces, set prices and sizes, upload photos and see every order. Each client can only ever see their own orders.

## What changes for people?

Clients get a simple account. The owner can run the shop from the studio. The service is free for a small store and only costs money as the shop grows.

## What could go wrong?

If the service has an outage, the store cannot take orders until it is back. It has a good record, and the information is stored in a standard format, so it could be moved elsewhere if ever needed.
