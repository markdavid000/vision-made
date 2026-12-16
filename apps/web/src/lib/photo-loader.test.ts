import { describe, expect, it } from "vitest";
import photoLoader from "./photo-loader";

describe("photoLoader", () => {
  it("serves the copy made for the requested width", () => {
    expect(photoLoader({ src: "/products/black-suit.jpg", width: 400 })).toBe(
      "/products/black-suit-400.webp"
    );
    expect(photoLoader({ src: "/products/black-suit.jpg", width: 1200 })).toBe(
      "/products/black-suit-1200.webp"
    );
  });

  it("serves the full size photo to the largest screens", () => {
    expect(photoLoader({ src: "/editorial/suit-black-studio.jpg", width: 2400 })).toBe(
      "/editorial/suit-black-studio-full.webp"
    );
  });
});
