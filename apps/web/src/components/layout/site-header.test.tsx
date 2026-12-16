import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { sharedCopy } from "@/components/shared/copy";
import { SiteHeader } from "./site-header";

const location = vi.hoisted(() => ({ page: "/" }));

vi.mock("next/navigation", () => ({ usePathname: () => location.page }));

describe("SiteHeader", () => {
  beforeEach(() => {
    location.page = "/";
  });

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

  it("marks the category being viewed, on its pieces too", () => {
    location.page = "/shop/suits/black-suit";
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: "Suits" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Caps" })).not.toHaveAttribute("aria-current");
  });

  it("raises the oxblood block under a link and drops it when the pointer leaves", () => {
    const { container } = render(<SiteHeader />);
    const block = container.querySelector(".bg-accent");
    const item = screen.getByRole("link", { name: "Suits" }).closest("li") as HTMLElement;
    expect(block).toHaveClass("translate-y-full");
    fireEvent.pointerEnter(item, { pointerType: "mouse" });
    expect(block).not.toHaveClass("translate-y-full");
    fireEvent.pointerLeave(item.parentElement as HTMLElement);
    expect(block).toHaveClass("translate-y-full");
  });
});
