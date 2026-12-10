import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { catalogCopy } from "../copy";
import { ShopListing } from "./shop-listing";
import { testProduct } from "./test-product";

describe("ShopListing", () => {
  it("names the page and counts its pieces", () => {
    render(<ShopListing title="Tracksuits" products={[testProduct()]} active="tracksuits" />);
    expect(screen.getByRole("heading", { level: 1, name: "Tracksuits" })).toBeInTheDocument();
    expect(screen.getByText("1 piece")).toBeInTheDocument();
  });

  it("marks the category being shown", () => {
    render(<ShopListing title="Tracksuits" products={[]} active="tracksuits" />);
    const filter = screen.getByRole("navigation", { name: catalogCopy.filterLabel });
    expect(within(filter).getByRole("link", { name: "Tracksuits" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(within(filter).getByRole("link", { name: "Everything" })).not.toHaveAttribute(
      "aria-current"
    );
  });
});
