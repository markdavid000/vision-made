# ADR-2026-12-10: Look, feel and motion

- **Status:** Approved
- **Approved by:** (MarkDavid, 10th Dec 2026)
- **Companion:** [ADR-2026-12-10-look-feel-and-motion-for-dummies.md](ADR-2026-12-10-look-feel-and-motion-for-dummies.md)

## Context

The owner wants the store to feel very premium and not look AI generated. The direction is Swiss and editorial design with a light touch of minimalism. The references are 28 saved design reels; the two "20 Motion Design Effects" reels are the priority for scroll motion. Images have sharp edges, and some sections pair very big type with very big pictures.

Most clients will shop on phones, many on mobile data, so the motion must stay light.

## Options considered

### Palette

- **Oxblood on cream and brown.** Rejected: oxblood and brown are both dark warm tones, so the accent does not stand out.
- **Cobalt or emerald on cream and brown.** Strong, but the owner chose oxblood.
- **Oxblood on off-white and black.** Chosen by the owner.

### Motion library

- **`motion` (as Bluff).** Good for component transitions, weaker for pinned, scrubbed scroll sequences and split text.
- **GSAP with ScrollTrigger and SplitText, plus Lenis for smooth scrolling.** Built for scroll choreography: pinning, scrubbing, split headlines. GSAP and all its plugins are free to use. Loaded only on the client, after the page is interactive.
- **CSS scroll-driven animations only.** No JavaScript, but browser support is uneven and pinning is not possible.

## Decision

### Palette (theme tokens in `globals.css`)

| Token        | Hex       | Use                                                |
| ------------ | --------- | -------------------------------------------------- |
| `background` | `#F7F3EE` | warm off-white page; never pure white              |
| `foreground` | `#0E0D0C` | ink black text and dark sections                   |
| `muted`      | `#6E6A66` | micrographic labels and secondary text             |
| `border`     | `#D9D3CC` | Swiss grid hairlines                               |
| `accent`     | `#6E0F1A` | oxblood, only on what should be clicked or noticed |
| `accent-hot` | `#8A1424` | oxblood on hover and focus                         |

### Type

- Inter Tight for headlines, prices and body: a tight grotesk in the Swiss tradition.
- Instrument Serif italic for single editorial words inside headlines.
- IBM Plex Mono for micrographic labels: item codes, season, sizes.
- All three load through `next/font` with `display: "swap"`.

### Layout rules

- A 12-column Swiss grid with visible hairlines in some sections.
- Every image and card has square corners (`rounded-none`).
- Editorial sections pair full-bleed photos with headlines up to 20vw.
- Each product card shows its micrographic line (for example `VM-014 · TRACKSUIT TOP · SS26`) and its price underneath, always visible.

### Motion (from the owner's reels)

| Where             | Effect                                                                      |
| ----------------- | --------------------------------------------------------------------------- |
| Loader            | Count-up 0 to 100, then colour bands (oxblood, black, off-white) sweep away |
| Hero              | Kinetic typography: the headline's letters rise in; weight shifts on scroll |
| Brand moment      | Text mask: a campaign photo plays inside giant VISION MADE letters          |
| Section images    | Rectangular mask reveal on scroll, with gentle parallax                     |
| Lookbook          | Pinned push transition: each photo shoves the last one off                  |
| Collections       | Split screen and blinds transition between categories                       |
| Labels and prices | Text scramble that locks into the real text once                            |
| Grid              | Hairlines draw themselves on as the section enters                          |
| Links and buttons | Text roll on hover; magnetic Add to cart                                    |
| Footer            | Reveal footer                                                               |

Rejected as off-brand or too heavy on phones: glitch, shatter, particles, liquid, 3D scenes, kaleidoscope, bounce and overshoot, and hand-drawn wobble.

### Photography

- Tracksuits, casual wear and suits: studio campaign shots on a seamless backdrop, hard key light, full length, real-looking models, in the manner of luxury and sportswear houses.
- Sportswear: outdoors and in action, running, cycling or training in daylight.
- Every outfit's photo matches its setting. Until the owner's photos arrive, the catalogue uses placeholder images that follow these rules and are swapped one for one.

### Engineering

- Motion lives in hooks (`useScrollReveal`, `usePinnedSequence`, `useTextScramble`) and animates only `transform`, `opacity` and `clip-path`.
- `prefers-reduced-motion` turns every scroll effect into a plain fade.
- GSAP and Lenis load with `next/dynamic` after the page is interactive. Product, cart and checkout pages work fully without them.

## Diagram

```
page (Server Component, full HTML)
   └─ <MotionLayer> client island, loaded after interaction
         ├─ Lenis smooth scroll
         └─ GSAP + ScrollTrigger + SplitText
               ├─ useScrollReveal    mask, parallax, line draw
               ├─ usePinnedSequence  lookbook push, blinds
               └─ useTextScramble    labels, prices
reduced motion ──► every effect becomes a fade
```

## Consequences

- The store looks like a fashion house, not a template.
- Packages added in the change that first uses them: `gsap`, `@gsap/react`, `lenis`.
- Motion adds client JavaScript; the smoke test keeps the landing page's first load within a set budget.
- Placeholder photos must be replaced before launch.

## Verification

- Component tests for the product card: price and micrographic line always render.
- A test that reduced motion disables every scroll effect.
- Manual check on a mid-range phone over throttled 4G: the first screen is readable within two seconds.
