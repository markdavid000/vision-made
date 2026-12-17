---
date: 2026-12-17
branch: feat/own-hero-photo
base: dev
scenario-impact: none
---

# The first hero photo shows Vision Made clothes

The first photo on the front page now shows four friends in casual clothes with the store's logo.

## Changes

- The new photo replaces the stock photo in the first slide. The owner made it with Google Gemini, and the logos on the clothes are the store's own artwork.
- Its colours are graded to match the photo it replaces: teal sky, warm reds and creams, strong contrast and fine grain.

## Removed

- The stock photo of four friends in printed outfits.

## Verification

- Captured the front page at 390 and 1500 pixels wide in headless Chrome.
- The photo was made at 1344 pixels wide and enlarged to 3840 by 2160 with the image upscaler built into macOS. The logos were added after that, so they are sharp at full size.
- Checked which copy of the photo phones and computers load, on standard and high resolution screens.
