import { describe, expect, it } from "vitest";
import { addToLines, bagLines, changeQuantity, countPieces, MOST_OF_ONE } from "./bag";

const SUIT = { slug: "black-suit", size: "M", quantity: 1 };

describe("the bag", () => {
  it("adds to a line that is already there, and keeps sizes apart", () => {
    const twice = addToLines([SUIT], SUIT);
    expect(twice).toEqual([{ ...SUIT, quantity: 2 }]);
    expect(addToLines(twice, { ...SUIT, size: "L" })).toHaveLength(2);
    expect(countPieces(addToLines(twice, { ...SUIT, size: "L" }))).toBe(3);
  });

  it("never holds more than the most of one piece", () => {
    expect(addToLines([{ ...SUIT, quantity: MOST_OF_ONE }], SUIT)[0].quantity).toBe(MOST_OF_ONE);
    expect(changeQuantity([SUIT], SUIT, 99)[0].quantity).toBe(MOST_OF_ONE);
  });

  it("drops a line when none are left", () => {
    expect(changeQuantity([SUIT], SUIT, 0)).toEqual([]);
  });

  it("keeps only real lines, and nothing else they carry", () => {
    const tampered = [{ ...SUIT, price: 1 }, { slug: "x" }, null, { ...SUIT, quantity: -2 }];
    expect(bagLines(tampered)).toEqual([SUIT]);
    expect(bagLines("nonsense")).toEqual([]);
  });
});
