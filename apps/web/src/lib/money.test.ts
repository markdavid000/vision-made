import { describe, expect, it } from "vitest";
import { formatPrice, kobo, naira } from "./money";

describe("kobo", () => {
  it("accepts whole kobo", () => {
    expect(kobo(4_500_000)).toBe(4_500_000);
  });

  it("refuses fractions, negatives and numbers that are not finite", () => {
    expect(() => kobo(10.5)).toThrow();
    expect(() => kobo(-1)).toThrow();
    expect(() => kobo(Number.NaN)).toThrow();
    expect(() => kobo(Number.POSITIVE_INFINITY)).toThrow();
  });
});

describe("naira", () => {
  it("turns whole naira into kobo", () => {
    expect(naira(45_000)).toBe(4_500_000);
  });
});

describe("formatPrice", () => {
  it("shows whole naira without kobo", () => {
    expect(formatPrice(naira(45_000))).toBe("₦45,000");
  });

  it("shows kobo when a price has them", () => {
    expect(formatPrice(kobo(4_500_050))).toBe("₦45,000.50");
  });

  it("shows zero as a price", () => {
    expect(formatPrice(kobo(0))).toBe("₦0");
  });
});
