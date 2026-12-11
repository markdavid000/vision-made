---
date: 2026-12-11
branch: feat/landing-motion
base: dev
scenario-impact: needs_automation
---

# The front page moves as you scroll

The front page now opens with a short count to 100, the brand name rises in letter by letter, and every section below it reveals, drifts, pins or draws itself as you scroll. People who ask their phone or computer for less motion get the same page with plain fades and nothing pinned.

## Changes

- Intro loader: a count to 100 in pure CSS, then three bands (off white, black, oxblood) sweep away. It shows once per visit; a small inline script remembers it for the session.
- Hero: the letters of VISION MADE rise in, the two words drift apart as you scroll, and the season label scrambles into place.
- Campaign: the oxblood suit photo shows through giant VISION MADE letters and zooms out on scroll.
- Collection stories: suits, tracksuits and casual, each with a photo revealed upward and moving slower than the page, headings that rise line by line, and hairlines that draw across.
- Lookbook: five looks pinned to the screen, each pushing the last one off sideways. Without JavaScript it is a plain list.
- Two ways to wear it: casual and sportswear side by side, opened by blinds.
- Category index: hairlines draw across and the piece counts scramble.
- Header and page links roll their text upward on hover and keyboard focus.
- The footer is revealed from behind the page on tablets and computers.
- GSAP, ScrollTrigger, SplitText and Lenis load after the page is interactive, through one client island (`MotionLayer`). Sections only carry `data-motion-*` attributes, so they stay server components.
- New packages, pinned: `gsap` 3.15.1, `@gsap/react` 2.1.2, `lenis` 1.3.30, as approved in ADR-2026-12-10-look-feel-and-motion.

## Removed

- Eleven editorial photos the landing page does not use, and their CREDITS rows.
- Printed text cropped off the left edge of `editorial/suit-oxblood-studio.jpg`.

## Verification

- Tests for the motion plans (only cheap properties are animated; reduced motion gives a fade or nothing), the scramble, each new section, the hero's screen reader text, and a hook test proving reduced motion neither pins the lookbook nor draws blinds.
- Scrolled the whole page at 1440 px and with phone emulation at 390 px (no sideways scroll), and again with reduced motion emulated.
