---
date: 2026-12-10
branch: feat/layout-shell
base: dev
scenario-impact: needs_automation
---

# Every page has the store's header, footer and WhatsApp button

Clients can now reach the business from any page: a floating WhatsApp button opens a chat with a short greeting already typed, and the footer links to Vision Made on Instagram, TikTok and X.

## Changes

- `SiteHeader`: the brand name, which goes home, and the six categories (Tracksuits, Suits, Casual, Sportswear, Caps, Beanies). On phones the categories wrap onto a second line.
- `SiteFooter`: an ink section with the fixed price promise, the categories, a WhatsApp chat link, the social links with their icons, and the brand name set large.
- `WhatsAppButton`: a square oxblood button fixed to the bottom right corner, opening WhatsApp in a new tab.
- `config/brand.ts` holds the WhatsApp number and the Instagram, TikTok and X handles. They are placeholders until the owner supplies the real ones.
- `lib/contact-links.ts` builds the WhatsApp and profile addresses, with tests.
- Social icons are drawn from Simple Icons paths (public domain), so no icon package is added.
- The front page hero no longer lists the categories, since the header does.

## Removed

- The category list and its wording from the front page hero, with its test.

## Verification

- `pnpm preflight` passes.
- Checked the front page and footer at 1440 px and with phone emulation at 390 px: nothing overflows, and the WhatsApp button covers no text.
- The category links lead to the shop pages, which arrive in the next change; until then they show the not found page.
