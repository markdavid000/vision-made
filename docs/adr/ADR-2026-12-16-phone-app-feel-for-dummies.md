# Making the store feel like an app on phones, in plain English

- **Status:** Approved
- **Technical version:** [ADR-2026-12-16-phone-app-feel.md](ADR-2026-12-16-phone-app-feel.md)

## What is the problem?

The front page feels alive, but the shop pages just scroll. On a phone the menu is six tiny words that are hard to tap, some big titles are cut off at the edge, and there is no working bag.

## What are we doing about it?

We build it in three parts, each one ready to look at before the next begins.

1. **The menu and the front page.** A hamburger button opens a full screen menu with big links that fill the height exactly. The links slide in from left and right and lock together, like "vision" and "made" do. Tap one and it grows to fill the screen, then becomes the page. We also fix what looks wrong on the front page on phones.
2. **The shop pages.** Every category opens with a big photo and a giant name that shrink away as you scroll. Photos open up as they arrive. Tap a piece and its photo grows into the product page.
3. **Buying.** Swipe through photos, with the price and "Add to bag" always at the bottom. A bar at the bottom holds Home, Shop, Bag and Chat. The bag slides up and can be pulled down to close. Checkout is two short screens, then the full order opens in WhatsApp, ready to send.

## What changes for people?

Clients can shop with one thumb, and can add the store to their home screen like an app. The owner gets each order as one clear WhatsApp message. Paying by card or transfer inside the store comes later, with accounts. It costs nothing.

## What could go wrong?

Too much movement could get in the way of shopping, so nothing on the shop pages stops the scroll. Orders by WhatsApp are not paid yet, so the owner confirms each one by hand. Most pieces have only one photo, so swiping will feel thin until more are added.
