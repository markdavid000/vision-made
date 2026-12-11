import { describe, expect, it } from "vitest";
import { type MotionEffect, motionPlan, motionProps, motionSelector } from "./motion";

const EFFECTS: MotionEffect[] = [
  "mask",
  "lines",
  "fade",
  "line",
  "parallax",
  "zoom",
  "drift-left",
  "drift-right",
  "push-in",
  "push-out",
  "blinds",
  "scramble",
];

const CHEAP_PROPERTIES = new Set([
  "opacity",
  "x",
  "y",
  "xPercent",
  "yPercent",
  "scale",
  "scaleX",
  "scaleY",
  "clipPath",
]);

describe("motionPlan", () => {
  it("animates only transform, opacity and clip path", () => {
    for (const effect of EFFECTS) {
      const plan = motionPlan(effect, false);
      expect(plan, effect).not.toBeNull();
      const properties = [...Object.keys(plan?.from ?? {}), ...Object.keys(plan?.to ?? {})];
      for (const property of properties) {
        expect(CHEAP_PROPERTIES.has(property), `${effect}: ${property}`).toBe(true);
      }
    }
  });

  it("turns every effect into a plain fade or keeps it still when motion is reduced", () => {
    for (const effect of EFFECTS) {
      const plan = motionPlan(effect, true);
      if (plan === null) continue;
      expect(plan, effect).toEqual({ from: { opacity: 0 }, to: { opacity: 1 } });
    }
  });

  it("keeps movement that only follows the scroll still when motion is reduced", () => {
    expect(motionPlan("parallax", true)).toBeNull();
    expect(motionPlan("zoom", true)).toBeNull();
    expect(motionPlan("push-out", true)).toBeNull();
    expect(motionPlan("scramble", true)).toBeNull();
  });
});

describe("motion attributes", () => {
  it("builds props and selectors that match each other", () => {
    expect(motionProps.reveal("mask")).toEqual({ "data-motion-reveal": "mask" });
    expect(motionSelector("reveal", "mask")).toBe('[data-motion-reveal="mask"]');
    expect(motionProps.line).toEqual({ "data-motion-line": "" });
    expect(motionSelector("line")).toBe("[data-motion-line]");
  });
});
