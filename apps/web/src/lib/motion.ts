const ATTRIBUTE = {
  reveal: "data-motion-reveal",
  words: "data-motion-words",
  unfold: "data-motion-unfold",
  scene: "data-motion-scene",
  part: "data-motion-part",
} as const;

type MotionHook = keyof typeof ATTRIBUTE;
type RevealStyle = "unfold";

export type UnfoldSide = "right" | "down";

export type MotionScene = "expand" | "load" | "drop" | "ribbons" | "showcase" | "rise";

export type MotionPart =
  | "frame"
  | "title-left"
  | "title-right"
  | "shade"
  | "copy"
  | "circle"
  | "strip"
  | "row"
  | "name"
  | "fill"
  | "count"
  | "photo"
  | "picture"
  | "gate"
  | "word"
  | "doorway"
  | "stamp"
  | "track-left"
  | "track-right";

export const motionProps = {
  reveal: (style: RevealStyle) => ({ [ATTRIBUTE.reveal]: style }),
  unfold: (side: UnfoldSide) => ({ [ATTRIBUTE.unfold]: side }),
  scene: (scene: MotionScene) => ({ [ATTRIBUTE.scene]: scene }),
  part: (part: MotionPart) => ({ [ATTRIBUTE.part]: part }),
  words: { [ATTRIBUTE.words]: "" },
};

export function motionSelector(hook: MotionHook, value?: string): string {
  return value === undefined ? `[${ATTRIBUTE[hook]}]` : `[${ATTRIBUTE[hook]}="${value}"]`;
}

export type MotionEffect = "fade" | "words";

type MotionValues = Record<string, string | number>;

export interface MotionPlan {
  from: MotionValues;
  to: MotionValues;
}

const FADE: MotionPlan = { from: { opacity: 0 }, to: { opacity: 1 } };

const FULL: Record<MotionEffect, MotionPlan> = {
  fade: { from: { opacity: 0, y: 32 }, to: { opacity: 1, y: 0 } },
  words: { from: { opacity: 0.14 }, to: { opacity: 1 } },
};

export function motionPlan(effect: MotionEffect, reduced: boolean): MotionPlan | null {
  if (!reduced) return FULL[effect];
  return effect === "words" ? null : FADE;
}

export interface RewindTurn {
  progress: number;
  time: number;
}

export function rewindTime(turn: RewindTurn, progress: number): number {
  if (turn.progress <= 0) return 0;
  return turn.time * Math.min(progress / turn.progress, 1);
}

export interface UnfoldPose {
  clipPath: string;
  xPercent: number;
  yPercent: number;
}

export function unfoldPose(target: Element): UnfoldPose {
  return target.getAttribute(ATTRIBUTE.unfold) === "down"
    ? { clipPath: "inset(0% 0% 100% 0%)", xPercent: 0, yPercent: -22 }
    : { clipPath: "inset(0% 100% 0% 0%)", xPercent: -22, yPercent: 0 };
}

const SLATS = 6;
const LAG = 0.8;

function percent(share: number): string {
  return `${Number((share * 100).toFixed(2))}%`;
}

export function blindsPath(open: number): string {
  const points = ["0% 100%"];
  for (let slat = 0; slat < SLATS; slat += 1) {
    const delay = (slat / (SLATS - 1)) * LAG;
    const raised = Math.min(Math.max(open * (1 + LAG) - delay, 0), 1);
    const edge = percent(1 - raised);
    points.push(`${percent(slat / SLATS)} ${edge}`);
    points.push(`${percent((slat + 1) / SLATS)} ${edge}`);
  }
  points.push("100% 100%");
  return `polygon(${points.join(", ")})`;
}
