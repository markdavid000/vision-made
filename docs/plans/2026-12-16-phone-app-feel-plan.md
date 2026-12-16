# Plan: a store that feels like an app on phones

Implements [ADR-2026-12-16-phone-app-feel](../adr/ADR-2026-12-16-phone-app-feel.md) in three parts. The owner asked to see all three before anything is committed, so they go to `dev` in one pull request.

## 1. Menu and front page faults

- **Files:** add `components/layout/site-menu.tsx`, `hooks/use-overlay.ts` and, in `features/catalog`, `search-sheet.tsx` and `lib/search.ts`; change the header, category navigation, footer, hero controls, suit feature, drop strip, selected pieces, `use-scroll-scenes.ts`, `lib/motion.ts` and `globals.css`.
- **Interface:** `useOverlay(page)`, shared by the menu and search, returns the dialog ref, its phase (`closed`, `open`, `closing`, `covering`, `revealing`), the chosen page, and `open`, `close`, `choose`, `onCancel`.
- **Wording:** "Menu", "Search", "Contact us", "Close", "Everything", and the search messages.
- **Tests:** opening, links, current page, closing by button and Escape, covering until the page arrives; what search finds; titles stay on screen; category names wait for the letters.
- **Removed:** the row of categories in the header.

## 2. Store pages that move

- **Files:** category opening, grid and filter in `features/catalog`; store scenes in `hooks`; photo transition between the grid and the product page.
- **Tests:** every piece stays reachable and readable with no motion; filter marks the current category; sold out pieces say so.
- **Removed:** the wrapped filter and the item code line on cards.
- **Opening:** a photo, then the category name, which shrinks into a bar that stays under the header. The bar holds the categories, swiped sideways.

## 3. Preview, bag and checkout

- **Files:** `features/cart`, `features/checkout`, the product page, the bottom bar and a web manifest. Both features share `lib/bag.ts`, `lib/bag-store.ts`, `hooks/use-bag.ts` and `hooks/use-priced-bag.ts`; `app/bag-actions.ts` joins the catalogue to the bag prices.
- **State:** the bag uses `useSyncExternalStore` over browser storage and holds only product, size and quantity; pricing is a server action with the shared action status model.
- **Tests:** add, change, remove and undo; no browser price is trusted; sold out sizes are refused; the WhatsApp message lists every line and the total; loading, empty and error states.
- **Removed:** the disabled "Add to bag" button, its note, and the single piece WhatsApp button.
