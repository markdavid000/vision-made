import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("lists only real addresses on the site", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      expect(url).toMatch(/^https?:\/\/[^\s/]+(\/[a-z0-9\-/]*)?$/);
    }
  });

  it("includes the front page and every category page", () => {
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);
    expect(paths).toEqual(
      expect.arrayContaining([
        "/",
        "/shop/tracksuits",
        "/shop/suits",
        "/shop/casual",
        "/shop/sportswear",
        "/shop/caps",
        "/shop/beanies",
      ])
    );
  });
});
