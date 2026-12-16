import { describe, expect, it } from "vitest";
import { naira } from "@/lib/money";
import { priceLines } from "./price-lines";

const PIECES = [
  {
    slug: "black-suit",
    name: "Black suit",
    href: "/shop/suits/black-suit",
    photo: "/products/black-suit.jpg",
    price: naira(175_000),
    sizes: [
      { size: "M", inStock: true },
      { size: "L", inStock: false },
    ],
  },
];

describe("priceLines", () => {
  it("multiplies the store's own price by the quantity", () => {
    const bag = priceLines([{ slug: "black-suit", size: "M", quantity: 3 }], PIECES);
    expect(bag.lines[0].price).toBe("₦525,000");
    expect(bag.total).toBe("₦525,000");
    expect(bag.canOrder).toBe(true);
  });

  it("keeps sold out and unknown sizes out of the total", () => {
    const bag = priceLines(
      [
        { slug: "black-suit", size: "L", quantity: 1 },
        { slug: "black-suit", size: "XXS", quantity: 1 },
      ],
      PIECES
    );
    expect(bag.lines.map((line) => line.isAvailable)).toEqual([false, false]);
    expect(bag.total).toBe("₦0");
    expect(bag.canOrder).toBe(false);
  });

  it("leaves out pieces the store no longer sells", () => {
    expect(priceLines([{ slug: "gone", size: "M", quantity: 1 }], PIECES).lines).toEqual([]);
  });
});
