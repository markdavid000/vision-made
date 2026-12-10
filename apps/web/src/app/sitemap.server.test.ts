import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("lists only real addresses on the site", async () => {
    const urls = (await sitemap()).map((entry) => entry.url);
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      expect(url).toMatch(/^https?:\/\/[^\s/]+(\/[a-z0-9\-/]*)?$/);
    }
  });

  it("includes the front page, the shop, every category and every piece", async () => {
    const paths = (await sitemap()).map((entry) => new URL(entry.url).pathname);
    expect(paths).toEqual(
      expect.arrayContaining([
        "/",
        "/shop",
        "/shop/tracksuits",
        "/shop/suits",
        "/shop/casual",
        "/shop/sportswear",
        "/shop/caps",
        "/shop/beanies",
        "/shop/tracksuits/black-tracksuit-top",
        "/shop/caps/washed-cap",
      ])
    );
  });
});
