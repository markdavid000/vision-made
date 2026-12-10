# How the owner hears about new orders, in plain English

- **Status:** Approved
- **Technical version:** [ADR-2026-12-10-order-alerts-on-whatsapp.md](ADR-2026-12-10-order-alerts-on-whatsapp.md)

## What is the problem?

The owner wants to know straight away, on WhatsApp, whenever a client has paid for an order, without having to keep checking the website.

## What are we doing about it?

We use WhatsApp's official service for businesses. The moment an order is paid, the store sends the owner a WhatsApp message with the order number, the client's name, what they bought with sizes, the total, and a link to the full order. If the message ever fails, the store tries again, and the order is still listed in the owner's studio dashboard, so nothing is missed.

## What changes for people?

The owner gets order alerts in the app they already use every day. Each message costs a few naira. The owner needs to set up a free Meta business account and confirm the WhatsApp number that sends the alerts; we will guide them through it.

## What could go wrong?

WhatsApp could be slow or down for a while. The store keeps trying, marks the order as "not yet sent to WhatsApp", and the order always appears in the studio regardless.
