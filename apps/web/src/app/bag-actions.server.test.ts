import { describe, expect, it } from "vitest";
import { priceBag } from "./bag-actions";

describe("priceBag", () => {
  it("ignores any price sent from the browser", async () => {
    const tampered = { slug: "black-suit", size: "M", quantity: 2, price: 1, total: 1 };
    const bag = await priceBag([tampered]);
    expect(bag.total).toBe("₦350,000");
  });

  it("refuses quantities the bag does not allow", async () => {
    const bag = await priceBag([{ slug: "black-suit", size: "M", quantity: 0.00001 }]);
    expect(bag.lines).toEqual([]);
  });

  it("does not sell a size that is sold out", async () => {
    const bag = await priceBag([{ slug: "white-cap", size: "One size", quantity: 1 }]);
    expect(bag.canOrder).toBe(false);
  });
});
