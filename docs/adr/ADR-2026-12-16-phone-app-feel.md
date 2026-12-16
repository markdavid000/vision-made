# ADR-2026-12-16: A store that feels like an app on phones

- **Status:** Approved
- **Approved by:** (MarkDavid, 16th Dec 2026)
- **Companion:** [ADR-2026-12-16-phone-app-feel-for-dummies.md](ADR-2026-12-16-phone-app-feel-for-dummies.md)

## Context

Most clients shop on phones. The front page moves; the shop does not. The owner wants a hamburger menu with a distinctive opening, store pages that feel like the front page, the front page's phone faults fixed, and browsing, preview, bag and checkout that feel like an app. This comes before accounts.

The store was captured at 390x844 on 16 December 2026:

| Where           | What is wrong                                                                                                           |
| --------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Header          | 104 px tall, an eighth of the screen on every page. Six links at 12.8 px, 27 px tall; 44 px is the comfortable tap size |
| Cut sharp       | SHARP runs off the right edge once the photo opens. One stroke of the T stays bright while the rest of the title dims   |
| DROP            | The tops of the letters of CASUAL show inside the O before the opening                                                  |
| Category panels | BEANIES is black over a man's hands and is hard to read                                                                 |
| End of strip    | "Shop the collection" and its button are sideways, so the main link must be read with a tilted head                     |
| Hero controls   | The photo buttons are 24 px tall                                                                                        |
| Footer          | VISION MADE is cut off at both sides. Links are 20 px tall                                                              |
| Length          | The front page is 20.6 screens of scrolling                                                                             |
| Shop pages      | No motion. The category list appears twice, in the header and above the grid                                            |
| Product page    | Size and order buttons start below the first screen. "Add to bag" is disabled                                           |

## Options considered

### A native app, or a wrapper around the site

The truest app feel, but it needs app store accounts with fees, a second codebase and review delays. The store has no budget.

### A component library for sheets and drawers

Faster to assemble, but adds client JavaScript and a look to undo.

### The web platform and the packages already installed

Native `<dialog>` for the menu and sheets, CSS scroll snap for swiping, pointer events for dragging, React's `<ViewTransition>` for page changes, and GSAP for scroll motion. No new packages.

## Decision

Build on the platform, in three pull requests into `dev`.

### 1. Menu, header and front page faults

- Phones get a 56 px header: the name, a bag button once the bag exists, and a two line hamburger that turns into a cross. The owner later asked for one header on every screen: menu on the left, name in the centre, icons on the right, with a search sheet that drops from the top. Search runs in the browser over a short list sent with the page, which suits a small catalogue; a larger one should search on the server.
- The menu fills the screen below the header with seven equal rows: Everything and the six categories. Row height is the free height divided by seven; type size is the smaller of the width and height limits, so the menu never scrolls upright.
- Opening: the rows slide in from alternate sides and lock together, echoing how "vision" and "made" meet, in about 0.7 seconds and interruptible at any point. Choosing a row makes it grow to fill the screen in oxblood, then the new page is uncovered from it.
- The faults in the table above are fixed, each one that can be tested starting from a failing test. On phones the pinned sections get shorter. The closing panel of the strip stays sideways, as the owner chose on seeing it upright.

### 2. Store pages that move

- Each category opens on a full width photo with its name at poster size. As the page scrolls, the photo folds down into the grid and the name shrinks into a bar that stays under the header.
- Photos in the grid open with a mask as they arrive, with a full width piece after every four, so the grid has rhythm. The two columns drift slightly apart on scroll.
- Nothing in the store is pinned. Clients came to find a piece, so scrolling always moves the list.
- One row of categories that swipes sideways replaces the wrapped list.
- Tapping a piece grows its photo into the product page; going back reverses it. Browsers without view transitions change page as they do now.
- The item code line leaves the product card and stays in the details.

### 3. Preview, bag and checkout

- **Preview:** photos run edge to edge and swipe; a tap opens them full screen. The price and "Add to bag" stay in a bar at the bottom. With no size chosen, the button raises a size sheet.
- **Bottom bar on store pages:** Home, Shop, Bag and Chat. The product bar replaces it on product pages. Accounts join it later.
- **Bag:** a sheet that rises from the bottom and can be dragged away, with quantity, remove and undo. The browser keeps only product, size and quantity. A server action returns names, prices, stock and the total, so no browser price is ever used.
- **Checkout:** one short screen per step: delivery details, then review. Until Flutterwave is connected, the last step opens WhatsApp with the whole order written out. Details go into that message only; the store does not save them. This replaces the WhatsApp button for single pieces. Online payment stays as decided in the checkout ADR and takes over the last step later.
- **Home screen:** a web manifest lets clients add the store to their phone and open it without browser bars.

Reduced motion turns every movement here into a fade. Every swipe or drag also has a button.

## Diagram

```
header ── hamburger ──► menu (<dialog>) ── row grows ──► category page
                                                            │ photo grows (ViewTransition)
                                                            ▼
bottom bar ◄──────────────────────────────────────── product page
   │                                                        │ Add to bag
   ▼                                                        ▼
bag sheet (product, size, quantity in browser storage) ── server action: prices, stock, total
   │
   ▼
checkout: delivery ──► review ──► WhatsApp message (now) / Flutterwave (later)
```

## Consequences

- Phones gain 48 px of screen on every page, and shopping stays within thumb reach.
- `cart` and `checkout` features are created. The disabled button, the "bag opens soon" note, the wrapped filter and the phone category row are removed.
- An order sent by WhatsApp is a request, not a paid order; the owner confirms it by hand.
- Most pieces have one photo, so swiping shows little until the owner supplies more.
- Orders reach the owner on the WhatsApp number in `config/brand.ts`, supplied on 16 December 2026.
- No packages added.

## Verification

- Tests: menu focus, Escape and close on navigation; bag add, change, remove and undo; the server ignores any price in a request; sold out sizes cannot be added; the WhatsApp message lists every line and the total; reduced motion.
- Captures at 320x568, 360x640, 390x844, 430x932 and 768x1024: no text cut off, no sideways scroll, every store control at least 44 px tall.
- A manual pass on a real iPhone in Safari and a mid range Android before merging.
- `pnpm preflight`, including the 400 KB first load limit.
