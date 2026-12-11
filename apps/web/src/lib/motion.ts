const ATTRIBUTE = {
  reveal: "data-motion-reveal",
  parallax: "data-motion-parallax",
  zoom: "data-motion-zoom",
  drift: "data-motion-drift",
  line: "data-motion-line",
  scramble: "data-motion-scramble",
  sequence: "data-motion-sequence",
  slide: "data-motion-slide",
  blinds: "data-motion-blinds",
} as const;

type MotionHook = keyof typeof ATTRIBUTE;
type RevealStyle = "mask" | "lines" | "fade";
type DriftSide = "left" | "right";

export const motionProps = {
  reveal: (style: RevealStyle) => ({ [ATTRIBUTE.reveal]: style }),
  drift: (side: DriftSide) => ({ [ATTRIBUTE.drift]: side }),
  parallax: { [ATTRIBUTE.parallax]: "" },
  zoom: { [ATTRIBUTE.zoom]: "" },
  line: { [ATTRIBUTE.line]: "" },
  scramble: { [ATTRIBUTE.scramble]: "" },
  sequence: { [ATTRIBUTE.sequence]: "" },
  slide: { [ATTRIBUTE.slide]: "" },
  blinds: { [ATTRIBUTE.blinds]: "" },
};

export function motionSelector(hook: MotionHook, value?: string): string {
  return value === undefined ? `[${ATTRIBUTE[hook]}]` : `[${ATTRIBUTE[hook]}="${value}"]`;
}

export type MotionEffect =
  | "mask"
  | "lines"
  | "fade"
  | "line"
  | "parallax"
  | "zoom"
  | "drift-left"
  | "drift-right"
  | "push-in"
  | "push-out"
  | "blinds"
  | "scramble";

type MotionValues = Record<string, string | number>;

export interface MotionPlan {
  from: MotionValues;
  to: MotionValues;
}

const FADE: MotionPlan = { from: { opacity: 0 }, to: { opacity: 1 } };

const FULL: Record<MotionEffect, MotionPlan> = {
  mask: { from: { clipPath: "inset(100% 0% 0% 0%)" }, to: { clipPath: "inset(0% 0% 0% 0%)" } },
  lines: { from: { yPercent: 105 }, to: { yPercent: 0 } },
  fade: { from: { opacity: 0, y: 32 }, to: { opacity: 1, y: 0 } },
  line: { from: { scaleX: 0 }, to: { scaleX: 1 } },
  parallax: { from: { yPercent: -8, scale: 1.18 }, to: { yPercent: 8, scale: 1.18 } },
  zoom: { from: { scale: 1.4 }, to: { scale: 1 } },
  "drift-left": { from: { xPercent: 0 }, to: { xPercent: -12 } },
  "drift-right": { from: { xPercent: 0 }, to: { xPercent: 12 } },
  "push-in": { from: { xPercent: 100 }, to: { xPercent: 0 } },
  "push-out": { from: { xPercent: 0 }, to: { xPercent: -100 } },
  blinds: { from: { scaleY: 1 }, to: { scaleY: 0 } },
  scramble: FADE,
};

const STILL_WHEN_REDUCED: ReadonlySet<MotionEffect> = new Set([
  "parallax",
  "zoom",
  "drift-left",
  "drift-right",
  "push-out",
  "scramble",
]);

export function motionPlan(effect: MotionEffect, reduced: boolean): MotionPlan | null {
  if (!reduced) return FULL[effect];
  return STILL_WHEN_REDUCED.has(effect) ? null : FADE;
}
