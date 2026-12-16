---
date: 2026-12-16
branch: feat/hero-carousel
base: dev
scenario-impact: needs_automation
---

# Three photos in the hero, edge to edge

The first screen now turns through three photos, fills the screen from side to side and down to the bottom, and opens from the middle when you scroll.

## Changes

- The hero shows four friends in bright outfits, then three men in beanies, then three friends laughing. Each stays about six and a half seconds, then the next one wipes in from the right while the old one drifts left.
- Three thin bars at the top show which photo is on and how long it has left. Pressing a bar goes straight to that photo, and a small button pauses and plays.
- The photo has no space beside or below it, and the giant name sits on the bottom edge of the screen. On phones the name is wider and centred.
- Scrolling opens the name from the letter nearest the middle of the screen: the first stem of the m on computers, the second i on phones.
- The line under The lookbook stays on one row on every screen.
- The photos in the sideways strip are back to nearly the full height of the screen, with their line of text below.
- Only the photos show behind the DROP letters. The category names rest below the letters, out of sight, and slide up into place as the letters start to open.
- With less motion, the photos stay still and change only when a bar is pressed.

## Removed

- The space around the hero photo.

## Verification

- Tests for the order of the photos, choosing one, pausing, and the letters the scroll can open.
- Captured the hero, each photo change and the opening in headless Chrome on desktop and phone sizes.
- Not tested in Safari or on a real phone.
