---
date: 2026-12-11
branch: feat/landing-motion
base: dev
scenario-impact: needs_automation
---

# An editorial front page that moves as you scroll

The front page has been rebuilt from the owner's references: a Swiss, magazine-style layout with giant type, a full-screen photo and scenes that pin to the screen while you scroll. People who ask their phone or computer for less motion get the same content as a plain, still page.

## Changes

- Intro loader: a black screen with the small wordmark and a count to 100, then it lifts away. It shows once per visit.
- The menu bar: larger links with one oxblood block that rises under the link you point at, glides along to the next one and drops away when you leave. The category being viewed keeps its own oxblood block.
- Hero, after the owner's reference: one sharp outdoor photo of four friends in bright outfits under a blue sky, slightly dimmed, with a giant off-white vision made cropped by the bottom edge, a short line at the top and Shop now top right. On load, vision slides in from the left and made from the right until they meet. Scrolling then holds the screen and flies through the second i of vision, whose off-white is the next section.
- Footer: a large serif line, the shop, help and social links, a rule with the promise and rights, then VISION MADE in one faint line across the full width, its lower half cut off by the edge. It slides up from below as you scroll.
- What we make: one large sentence with small photos inside it. It is first seen through the opening letter, then lights up word by word as you scroll, and scrolling up closes it again.
- The suits: a small tilted photo under CUT SHARP opens to fill the screen, the words spread, the text rises in and an off-white circle opens into the lookbook.
- The lookbook: it loads inside that circle. The screen holds still while a giant serif title waits in pale grey at the bottom, fills with black as a counter runs to 100, then glides up. Scrolling back up winds the loading backwards: the photos fold shut, the title slides down and empties as the counter falls to 0, and the circle closes. Seven photos follow in a bento grid, unfolding like dominoes: each photo slides open and its edge pushes open the next, while the picture settles back from a close-up. Every photo links to its piece or category.
- Drop 01: DROP is cut out of the off-white page, showing the dark section through its letters, and the scroll flies through the R into it. Nothing inside moves while the letters open. Then six screen-sized panels, one per category, slide left as you scroll down and right as you scroll up, with black space above and below, ending on Shop the collection, set sideways in the serif from bottom to top beside an equally tall button. With less motion, the same strip is swiped by hand.
- The ribbons: two slim crossed tapes, one oxblood and one black, stamp down fast one after the other as soon as they enter the screen. Scrolling slides their words in opposite directions, and scrolling up slides them back. The second tape takes the text colour of its section, so on a black section it turns white. The words use Anton, and the oxblood tape is the one place the colour is not a link, at the owner's request.
- Selected pieces, the last section: a full-height photo beside the seven names in large type, without prices; those are on each piece's page. On arrival the photo opens in six vertical slats, like a blind sweeping up, while the names rise in one by one. The screen then holds as you scroll: each name lights up in turn and its photo sweeps open over the one before, and scrolling up undoes it. With less motion it is a still photo and a plain list.
- Split headings keep one readable name for screen readers; the giant letters are hidden from them.
- All scenes live in one hook, `useScrollScenes`, which reads `data-motion-scene` and `data-motion-part` attributes, so every section stays a server component.

- Sharp photos: every photo was replaced with a larger copy of itself, up to 2400 pixels wide on the front page and 1800 in the shop. Each comes in four sizes, so phones download a small one. The cut-out model in the hero is about a third larger.

## Removed

- The first hero: the giant VISION and MADE letters, the cut-out model (`editorial/suit-oxblood-cutout.webp`, the last AI photo) and its styles.
- IBM Plex Mono and every small typewriter label on the site: bracketed section names, look and season tags, counters, piece counts and View piece bars, with the scramble effect and its hook. Text that stays (menus, prices, sizes, buttons) uses Inter Tight at a readable size. This replaces the label font and scramble chosen in the look ADR of 2026-12-10, at the owner's request.
- `editorial/suit-oxblood-studio`, only used beside a removed label.
- The floating WhatsApp button, with its icon, its wording and the space kept clear for it. The WhatsApp links in the footer and on each piece's page stay.
- The first motion pass: campaign mask, collection stories, lookbook, split screen, the category index, `usePinnedSequence`, the zoom and drift effects, and their tests and copy.
- MADE / TO BE SEEN and its stepped category tiles; the categories already have the sideways strip and the footer.
- The mask, line, parallax, float and separate word effects, which nothing uses any more.
- The turning photo ring with its maths and styles, and its two photos used nowhere else (`casual-denim-studio`, `sportswear-run-sunrise`).
- `editorial/casual-black-studio.jpg`, no longer used, and its CREDITS row.

## Verification

- Tests for every section (headings, links, prices, alt text) and a hook test proving reduced motion pins nothing and leaves every part untouched.
- Scrolled the whole page in Chrome at 1489 px and at 390 px phone size.
