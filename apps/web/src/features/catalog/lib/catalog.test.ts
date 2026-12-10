import { describe, expect, it } from "vitest";
import { categorySlugs } from "@/config/routes";
import { naira } from "@/lib/money";
import type { Product } from "../types";
import {
  categoryOf,
  findProduct,
  isCategorySlug,
  isSoldOut,
  productsIn,
  summariseCategories,
} from "./catalog";
import { placeholderProducts } from "./placeholder-products";

const piece = (overrides: Partial<Product>): Product => ({
  slug: "piece",
  code: "VM-999",
  name: "Piece",
  kind: "casual",
  price: naira(10_000),
  description: "A piece.",
  sizes: [{ size: "M", inStock: true }],
  images: [{ src: "/placeholders/piece.jpg", alt: "A piece" }],
  ...overrides,
});

describe("categoryOf", () => {
  it("puts tracksuit tops and trousers under tracksuits", () => {
    expect(categoryOf(piece({ kind: "tracksuit-top" }))).toBe("tracksuits");
    expect(categoryOf(piece({ kind: "tracksuit-trousers" }))).toBe("tracksuits");
  });
});

describe("isCategorySlug", () => {
  it("knows the six categories and nothing else", () => {
    expect(isCategorySlug("suits")).toBe(true);
    expect(isCategorySlug("shoes")).toBe(false);
  });
});

describe("productsIn and findProduct", () => {
  const cap = piece({ slug: "cap", kind: "cap" });
  const suit = piece({ slug: "suit", kind: "suit" });

  it("keeps only the pieces in a category", () => {
    expect(productsIn([cap, suit], "caps")).toEqual([cap]);
  });

  it("finds a piece only under its own category", () => {
    expect(findProduct([cap, suit], "caps", "cap")).toBe(cap);
    expect(findProduct([cap, suit], "suits", "cap")).toBeUndefined();
  });
});

describe("isSoldOut", () => {
  it("is true only when every size is gone", () => {
    expect(isSoldOut(piece({ sizes: [{ size: "M", inStock: false }] }))).toBe(true);
    expect(
      isSoldOut(
        piece({
          sizes: [
            { size: "M", inStock: false },
            { size: "L", inStock: true },
          ],
        })
      )
    ).toBe(false);
  });
});

describe("summariseCategories", () => {
  it("skips a category with no pieces", () => {
    expect(summariseCategories([piece({ kind: "cap" })]).map((c) => c.slug)).toEqual(["caps"]);
  });
});

describe("placeholder products", () => {
  it("covers every category", () => {
    expect(summariseCategories(placeholderProducts).map((c) => c.slug)).toEqual([...categorySlugs]);
  });

  it("gives every piece a unique slug and code", () => {
    const slugs = placeholderProducts.map((p) => p.slug);
    const codes = placeholderProducts.map((p) => p.code);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it("prices every piece in whole kobo above zero, with at least one size", () => {
    for (const product of placeholderProducts) {
      expect(Number.isSafeInteger(product.price)).toBe(true);
      expect(product.price).toBeGreaterThan(0);
      expect(product.sizes.length).toBeGreaterThan(0);
      expect(product.images[0].alt.length).toBeGreaterThan(0);
    }
  });

  it("sells tracksuit tops and trousers as separate pieces", () => {
    const kinds = placeholderProducts.map((p) => p.kind);
    expect(kinds).toContain("tracksuit-top");
    expect(kinds).toContain("tracksuit-trousers");
  });
});
