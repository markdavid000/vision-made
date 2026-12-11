import { describe, expect, it } from "vitest";
import {
  fanPose,
  floatSpeed,
  type MotionEffect,
  motionPlan,
  motionProps,
  motionSelector,
  ringRadius,
} from "./motion";

const EFFECTS: MotionEffect[] = [
  "mask",
  "lines",
  "fade",
  "line",
  "parallax",
  "words",
  "float",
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
    expect(motionPlan("words", true)).toBeNull();
    expect(motionPlan("float", true)).toBeNull();
    expect(motionPlan("scramble", true)).toBeNull();
  });
});

describe("motion attributes", () => {
  it("builds props and selectors that match each other", () => {
    expect(motionProps.reveal("mask")).toEqual({ "data-motion-reveal": "mask" });
    expect(motionSelector("reveal", "mask")).toBe('[data-motion-reveal="mask"]');
    expect(motionProps.line).toEqual({ "data-motion-line": "" });
    expect(motionSelector("line")).toBe("[data-motion-line]");
    expect(motionProps.scene("fan")).toEqual({ "data-motion-scene": "fan" });
    expect(motionSelector("scene", "fan")).toBe('[data-motion-scene="fan"]');
    expect(motionProps.part("card")).toEqual({ "data-motion-part": "card" });
  });

  it("reads the float speed back from the element", () => {
    const element = document.createElement("div");
    element.setAttribute("data-motion-float", "12");
    expect(floatSpeed(element)).toBe(12);
    element.setAttribute("data-motion-float", "fast");
    expect(floatSpeed(element)).toBe(0);
  });
});

describe("fanPose", () => {
  it("climbs from bottom left to top right around the middle card", () => {
    const first = fanPose(0, 5, 100);
    const middle = fanPose(2, 5, 100);
    const last = fanPose(4, 5, 100);
    expect(middle.x).toBe(0);
    expect(middle.rotationY).toBe(-38);
    expect(first.z).toBeGreaterThan(last.z);
    expect(first.x).toBeLessThan(0);
    expect(first.y).toBeGreaterThan(0);
    expect(last.x).toBeGreaterThan(0);
    expect(last.y).toBeLessThan(0);
  });
});

describe("ringRadius", () => {
  it("places panels edge to edge around the ring", () => {
    expect(ringRadius(200, 6)).toBe(173);
    expect(ringRadius(200, 4)).toBe(100);
  });
});
