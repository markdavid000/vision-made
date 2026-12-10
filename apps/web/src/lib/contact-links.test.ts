import { describe, expect, it } from "vitest";
import { socialProfileLink, whatsappChatLink } from "./contact-links";

describe("whatsappChatLink", () => {
  it("keeps only the digits of the number and carries the message", () => {
    expect(whatsappChatLink("+234 801 234 5678", "Hello there")).toBe(
      "https://wa.me/2348012345678?text=Hello%20there"
    );
  });

  it("encodes characters that would break the link", () => {
    expect(whatsappChatLink("2348012345678", "Size L & M?")).toBe(
      "https://wa.me/2348012345678?text=Size%20L%20%26%20M%3F"
    );
  });
});

describe("socialProfileLink", () => {
  it("builds each network's profile address", () => {
    expect(socialProfileLink("instagram", "visionmade")).toBe(
      "https://www.instagram.com/visionmade/"
    );
    expect(socialProfileLink("tiktok", "visionmade")).toBe("https://www.tiktok.com/@visionmade");
    expect(socialProfileLink("x", "visionmade")).toBe("https://x.com/visionmade");
  });

  it("accepts a handle written with an at sign", () => {
    expect(socialProfileLink("tiktok", "@visionmade")).toBe("https://www.tiktok.com/@visionmade");
  });
});
