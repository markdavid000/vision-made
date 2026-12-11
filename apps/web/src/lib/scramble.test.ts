import { describe, expect, it } from "vitest";
import { scrambleText } from "./scramble";

const alwaysFirst = () => 0;

describe("scrambleText", () => {
  it("shows the real text when finished", () => {
    expect(scrambleText("VM-014 · SUIT", 1, Math.random)).toBe("VM-014 · SUIT");
  });

  it("scrambles letters and numbers but keeps spaces and marks in place", () => {
    expect(scrambleText("VM-01 · AB", 0, alwaysFirst)).toBe("AA-AA · AA");
  });

  it("settles the text from left to right as it progresses", () => {
    expect(scrambleText("ZZZZ", 0.5, alwaysFirst)).toBe("ZZAA");
  });

  it("keeps the same length at every step", () => {
    for (const progress of [0, 0.2, 0.7, 1]) {
      expect(scrambleText("Collection 01", progress, Math.random)).toHaveLength(13);
    }
  });
});
