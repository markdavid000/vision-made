const ATTRIBUTE = {
  reveal: "data-motion-reveal",
  parallax: "data-motion-parallax",
  line: "data-motion-line",
  scramble: "data-motion-scramble",
  words: "data-motion-words",
  float: "data-motion-float",
  scene: "data-motion-scene",
  part: "data-motion-part",
} as const;

type MotionHook = keyof typeof ATTRIBUTE;
type RevealStyle = "mask" | "lines" | "fade";

export type MotionScene = "depth" | "expand" | "fan" | "ring" | "veil";

export type MotionPart =
  | "back-left"
  | "back-right"
  | "figure"
  | "meta"
  | "frame"
  | "title-left"
  | "title-right"
  | "shade"
  | "copy"
  | "circle"
  | "stage"
  | "card"
  | "wheel"
  | "veil"
  | "tile";

export const motionProps = {
  reveal: (style: RevealStyle) => ({ [ATTRIBUTE.reveal]: style }),
  float: (speed: number) => ({ [ATTRIBUTE.float]: String(speed) }),
  scene: (scene: MotionScene) => ({ [ATTRIBUTE.scene]: scene }),
  part: (part: MotionPart) => ({ [ATTRIBUTE.part]: part }),
  parallax: { [ATTRIBUTE.parallax]: "" },
  line: { [ATTRIBUTE.line]: "" },
  scramble: { [ATTRIBUTE.scramble]: "" },
  words: { [ATTRIBUTE.words]: "" },
};

export function motionSelector(hook: MotionHook, value?: string): string {
  return value === undefined ? `[${ATTRIBUTE[hook]}]` : `[${ATTRIBUTE[hook]}="${value}"]`;
}

export function floatSpeed(target: Element): number {
  const speed = Number(target.getAttribute(ATTRIBUTE.float));
  return Number.isFinite(speed) ? speed : 0;
}

export type MotionEffect =
  "mask" | "lines" | "fade" | "line" | "parallax" | "words" | "float" | "scramble";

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
  words: { from: { opacity: 0.14 }, to: { opacity: 1 } },
  float: { from: { yPercent: 0 }, to: { yPercent: -1 } },
  scramble: FADE,
};

const STILL_WHEN_REDUCED: ReadonlySet<MotionEffect> = new Set([
  "parallax",
  "words",
  "float",
  "scramble",
]);

export function motionPlan(effect: MotionEffect, reduced: boolean): MotionPlan | null {
  if (!reduced) return FULL[effect];
  return STILL_WHEN_REDUCED.has(effect) ? null : FADE;
}

export interface FanPose {
  x: number;
  y: number;
  z: number;
  rotationY: number;
}

export function fanPose(index: number, count: number, spread: number): FanPose {
  const middle = (count - 1) / 2;
  const offset = index - middle;
  return {
    x: offset * spread,
    y: -offset * spread * 0.3,
    z: -index * spread * 0.3,
    rotationY: -38,
  };
}

export function ringRadius(panelWidth: number, panels: number): number {
  return Math.round(panelWidth / (2 * Math.tan(Math.PI / panels)));
}
