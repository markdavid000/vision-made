---
date: 2026-12-16
branch: feat/phone-app-feel
base: dev
scenario-impact: needs_automation
---

# A store that feels like an app on phones

The header now has the menu on the left, the logo in the middle and search beside them. The menu opens seven big links that fill the screen. The parts of the front page that were cut off or hard to read on phones are fixed. Shop pages now move like the front page, and customers can fill a bag and send the whole order on WhatsApp.

## Changes

- The menu is off-white with black links, which turn oxblood when pointed at or pressed.
- The menu links slide in from the left and right in turn and lock together, and the two lines of the button turn into a cross.
- Choosing a link makes it grow to fill the screen in oxblood. The screen lifts away once the new page has arrived.
- The menu closes with its button or the Escape key.
- On computers the header reads Menu, Search, the logo in the centre, then Contact us, which opens WhatsApp. On phones the menu is on the left and search on the right.
- Search drops down from the top, ready to type in. It finds pieces by colour, type, name or code as the customer types, and shows the photo and price.
- The phone header is 56 pixels tall instead of 104.
- CUT SHARP stays inside the screen and turns fully light once the photo has opened.
- Category names wait until the DROP letters have started to grow before they slide up.
- BEANIES is light on a soft shadow, so it can be read over the photo.
- The phone footer is about half its old height, its name fits the screen, and links and photo buttons are easier to tap.
- The front page is about two screens shorter on phones.
- The store has its real WhatsApp number.

- Each shop page opens on a large photo and a giant name. The name shrinks into a bar that stays under the header, with the categories beside it. Nothing holds the scroll in place.
- Photos open up as they arrive, and on phones some pieces take the full width.
- Tapping a piece grows its photo into the product page.
- Product photos swipe on phones and open full screen. The price and Add to bag stay at the bottom, and more pieces from the category follow.
- Add to bag asks for a size when none is chosen, then opens the bag. Customers can change how many, remove a piece and undo it. The bag pulls down to close on phones and opens from the right on computers.
- On phones, shop pages have a bottom bar with Home, Shop, Bag and Chat.
- Checkout is two screens: where to deliver, then a check of the order. It ends in a WhatsApp message with every piece, the total and the delivery details. No payment is taken yet.
- Prices, stock and the total always come from the server. The browser keeps only the piece, size and quantity. Delivery details are not saved anywhere.
- The store's logo takes the place of the name in the header, in the browser tab and on the icon for a phone's home screen.
- The store can be added to a phone's home screen.

## Removed

- The item code on shop cards, the wrapped category list, the switched off Add to bag button and the WhatsApp button for a single piece.

- The row of category links in the header, with its gliding block.

## Verification

- Tests for the menu, the header, what search finds and the search sheet, for titles staying on screen and for the category names.
- Captured the header, menu, search and footer on phone, tablet and desktop sizes, and the whole front page at 320, 360, 390, 768 and 1500 pixels wide, in headless Chrome.
- Tests for the bag, prices, sold out sizes, checkout and the order message, including a price changed in the browser being ignored.
- Bought a piece from start to the WhatsApp link, without sending it, at 390 pixels wide, and captured the shop, product, bag and checkout pages at 320, 768 and 1500 pixels wide and with reduced motion.
- Not tested in Safari or on a real phone.
