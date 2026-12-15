import { describe, expect, it } from "vitest";
import {
  blindsPath,
  type MotionEffect,
  motionPlan,
  motionProps,
  motionSelector,
  rewindTime,
  unfoldPose,
} from "./motion";

const EFFECTS: MotionEffect[] = ["fade", "words"];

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
    expect(motionPlan("words", true)).toBeNull();
  });
});

describe("motion attributes", () => {
  it("builds props and selectors that match each other", () => {
    expect(motionProps.reveal("unfold")).toEqual({ "data-motion-reveal": "unfold" });
    expect(motionSelector("reveal", "unfold")).toBe('[data-motion-reveal="unfold"]');
    expect(motionProps.words).toEqual({ "data-motion-words": "" });
    expect(motionSelector("words")).toBe("[data-motion-words]");
    expect(motionProps.scene("drop")).toEqual({ "data-motion-scene": "drop" });
    expect(motionSelector("scene", "drop")).toBe('[data-motion-scene="drop"]');
    expect(motionProps.part("strip")).toEqual({ "data-motion-part": "strip" });
  });
});

describe("rewindTime", () => {
  it("winds the loading back in step with the scroll", () => {
    const turn = { progress: 0.8, time: 4 };
    expect(rewindTime(turn, 0.8)).toBe(4);
    expect(rewindTime(turn, 0.4)).toBe(2);
    expect(rewindTime(turn, 0)).toBe(0);
  });

  it("never runs past where the scroll turned, and is empty at the very top", () => {
    expect(rewindTime({ progress: 0.5, time: 3 }, 0.9)).toBe(3);
    expect(rewindTime({ progress: 0, time: 3 }, 0)).toBe(0);
  });
});

describe("unfoldPose", () => {
  it("starts each photo shut against the edge its neighbour pushes from", () => {
    const tile = document.createElement("span");
    tile.setAttribute("data-motion-unfold", "right");
    expect(unfoldPose(tile)).toEqual({
      clipPath: "inset(0% 100% 0% 0%)",
      xPercent: -22,
      yPercent: 0,
    });
    tile.setAttribute("data-motion-unfold", "down");
    expect(unfoldPose(tile)).toEqual({
      clipPath: "inset(0% 0% 100% 0%)",
      xPercent: 0,
      yPercent: -22,
    });
  });
});

describe("blindsPath", () => {
  const edges = (open: number) =>
    blindsPath(open)
      .replace("polygon(", "")
      .split(", ")
      .slice(1, -1)
      .map((point) => parseFloat(point.split(" ")[1]));

  it("is fully shut at the start and fully open at the end", () => {
    expect(new Set(edges(0))).toEqual(new Set([100]));
    expect(new Set(edges(1))).toEqual(new Set([0]));
  });

  it("raises the slats one after the other, and keeps the same number of points", () => {
    const half = edges(0.5);
    expect(half[0]).toBeLessThan(half[half.length - 1]);
    expect(half).toHaveLength(edges(0).length);
  });
});
