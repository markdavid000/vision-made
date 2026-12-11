---
date: 2026-12-11
branch: feat/landing-motion
base: dev
scenario-impact: needs_automation
---

# An editorial front page that moves as you scroll

The front page has been rebuilt from the owner's references: a Swiss, magazine-style layout with giant type, a cut-out model and scenes that pin to the screen while you scroll. People who ask their phone or computer for less motion get the same content as a plain, still page.

## Changes

- Intro loader: a black screen with the small wordmark and a count to 100, then it lifts away. It shows once per visit.
- Hero: the model in the oxblood suit stands between VISION (behind) and MADE (in front). As you scroll, the words slide apart, the model moves closer and the small labels fade.
- What we make: one large sentence with small photos inside it, lighting up word by word as you scroll.
- The suits: a small tilted photo under CUT SHARP opens to fill the screen, the words spread, the text rises in and a circle wipes to the next section.
- The edit: nine pieces start as a stack and fan out into a 3D staircase, each with its name and price. Without JavaScript it is a row you can swipe.
- Drop 01: a ring of ten photos that turns as you scroll, each linking to its category.
- Selected pieces: a broken grid of new pieces with hairline frames, prices and a View piece bar, each moving at its own pace.
- Closing: the page fades to black, MADE / TO BE SEEN rises line by line and the six categories step up as tiles with giant numbers and piece counts.
- Split headings keep one readable name for screen readers; the giant letters are hidden from them.
- All scenes live in one hook, `useScrollScenes`, which reads `data-motion-scene` and `data-motion-part` attributes, so every section stays a server component.

## Removed

- The first motion pass: campaign mask, collection stories, lookbook, split screen, the category index, `usePinnedSequence`, the zoom and drift effects, and their tests and copy.
- `editorial/casual-black-studio.jpg`, no longer used, and its CREDITS row.

## Verification

- Tests for every section (headings, links, prices, alt text), the scene maths (`fanPose`, `ringRadius`) and a hook test proving reduced motion pins nothing and leaves every part untouched.
- Scrolled the whole page in Chrome at 1489 px and at 390 px phone size.
