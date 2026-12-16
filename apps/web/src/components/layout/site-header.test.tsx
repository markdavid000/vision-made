import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { sharedCopy } from "@/components/shared/copy";
import { SiteHeader } from "./site-header";

const priceBag = async () => ({ lines: [], total: "₦0", canOrder: false });

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("SiteHeader", () => {
  it("leads home from the brand name", () => {
    render(<SiteHeader pieces={[]} priceBag={priceBag} />);
    expect(screen.getByRole("link", { name: sharedCopy.home })).toHaveAttribute("href", "/");
  });

  it("offers the menu, search and the bag", () => {
    render(<SiteHeader pieces={[]} priceBag={priceBag} />);
    expect(screen.getByRole("button", { name: "Open the menu" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Search" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Bag, empty" })).toBeInTheDocument();
  });

  it("opens a WhatsApp chat from contact us", () => {
    render(<SiteHeader pieces={[]} priceBag={priceBag} />);
    const contact = screen.getByRole("link", { name: sharedCopy.contact });
    expect(contact.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/2348141593363\?/);
  });
});
