import { describe, expect, it } from "vitest";
import { isProductionSite, siteUrl } from "./site";

describe("siteUrl", () => {
  it("uses the address set for the Worker", () => {
    expect(siteUrl({ SITE_URL: "https://visionmade.example" })).toBe("https://visionmade.example");
  });

  it("drops a trailing slash", () => {
    expect(siteUrl({ SITE_URL: "https://staging.visionmade.example/" })).toBe(
      "https://staging.visionmade.example"
    );
  });

  it("falls back to localhost when no address is set", () => {
    expect(siteUrl({})).toBe("http://localhost:3000");
  });
});

describe("isProductionSite", () => {
  it("is true only for the production environment", () => {
    expect(isProductionSite({ SITE_ENV: "production" })).toBe(true);
    expect(isProductionSite({ SITE_ENV: "staging" })).toBe(false);
    expect(isProductionSite({})).toBe(false);
  });
});
