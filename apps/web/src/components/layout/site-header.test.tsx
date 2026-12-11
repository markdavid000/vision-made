import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sharedCopy } from "@/components/shared/copy";
import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("leads with the brand name, which goes home", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: sharedCopy.home })).toHaveAttribute("href", "/");
  });

  it("links every category to its shop page", () => {
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation", { name: sharedCopy.categoriesLabel });
    const expected = [
      ["Tracksuits", "/shop/tracksuits"],
      ["Suits", "/shop/suits"],
      ["Casual", "/shop/casual"],
      ["Sportswear", "/shop/sportswear"],
      ["Caps", "/shop/caps"],
      ["Beanies", "/shop/beanies"],
    ];
    expect(within(nav).getAllByRole("link")).toHaveLength(expected.length);
    for (const [name, href] of expected) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });
});
