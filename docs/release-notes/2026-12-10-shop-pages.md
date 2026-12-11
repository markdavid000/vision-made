---
date: 2026-12-10
branch: feat/shop-pages
base: dev
scenario-impact: needs_automation
---

# Clients can browse the shop, with a fixed price under every piece

The store now has a shop, a page for each category and a page for every piece. Each piece shows its code, kind, name and price, and its own page shows the sizes in stock. Until the bag opens, every piece can be ordered on WhatsApp with its code and name already typed.

## Changes

- `lib/money.ts`: prices are whole kobo (`Kobo`), built with `kobo` or `naira`, and shown in naira by `formatPrice`.
- `catalog` feature: 33 placeholder pieces across tracksuits (tops and trousers priced separately), suits, casual, sportswear, caps and beanies, with sold out sizes and one sold out piece to show those states.
- `/shop`, `/shop/[category]` and `/shop/[category]/[slug]` are built ahead of time; anything else is a not found page.
- The front page has a numbered index of the categories, and the hero links to the shop.
- The sitemap lists the shop, every category and every piece.
- Product photos are studio shots of the garment itself: on a plain background, or worn by a model in a studio. They come free from Pexels and Unsplash, were checked for other brands' logos and text, and are cropped to the 3:4 card shape at 900 by 1200 pixels (2.2 MB for all 33), since Cloudflare's free plan cannot resize images.
- Product cards sit on a warm studio tone (`--tone`), and photos blend into it, so a garment shot on white reads as a cut out on the card.
- The editorial studio photos moved from `public/placeholders/` to `public/editorial/`. They are kept for the landing page's scroll sections and are no longer used in the shop.
- Both smoke tests now open the shop, a category, a piece and a photo, and require a not found answer for an unknown category, an unknown piece and a piece under the wrong category.
- `CONTRIBUTING.md` records the GitHub rulesets and automatic branch deletion.

## Removed

- `public/placeholders/`, replaced by `public/products/` for the shop and `public/editorial/` for the landing page.
- "The shop opens soon." on the front page, replaced by a link to the shop.

## Verification

- `pnpm preflight` passes: 49 tests, build, both smoke tests, Cloudflare build.
- Looked at the front page index, the shop, a category and a piece at 1440 px and with phone emulation at 390 px.
