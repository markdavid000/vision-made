import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sharedCopy } from "@/components/shared/copy";
import { SiteFooter } from "./site-footer";

describe("SiteFooter", () => {
  it("links to Instagram, TikTok and X in new tabs", () => {
    render(<SiteFooter />);
    const expected = [
      ["Instagram", /^https:\/\/www\.instagram\.com\//],
      ["TikTok", /^https:\/\/www\.tiktok\.com\/@/],
      ["X", /^https:\/\/x\.com\//],
    ] as const;
    for (const [name, href] of expected) {
      const link = screen.getByRole("link", { name });
      expect(link.getAttribute("href")).toMatch(href);
      expect(link).toHaveAttribute("target", "_blank");
    }
  });

  it("offers a WhatsApp chat for help", () => {
    render(<SiteFooter />);
    expect(screen.getByRole("link", { name: sharedCopy.footer.chat }).getAttribute("href")).toMatch(
      /^https:\/\/wa\.me\//
    );
  });

  it("lists every category under the shop heading", () => {
    render(<SiteFooter />);
    const shop = screen.getByRole("navigation", { name: sharedCopy.footer.shop });
    expect(shop.querySelectorAll("a")).toHaveLength(6);
  });
});
