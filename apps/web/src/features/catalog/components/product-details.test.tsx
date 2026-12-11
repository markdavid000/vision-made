import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { catalogCopy } from "../copy";
import { ProductDetails } from "./product-details";
import { testProduct } from "./test-product";

describe("ProductDetails", () => {
  it("shows the name, code and fixed price", () => {
    render(<ProductDetails product={testProduct()} />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Black tracksuit top" })
    ).toBeInTheDocument();
    expect(screen.getByText("₦45,000")).toBeInTheDocument();
    expect(screen.getByText(catalogCopy.fixedPrice)).toBeInTheDocument();
  });

  it("offers sizes in stock and blocks sold out ones", () => {
    render(<ProductDetails product={testProduct()} />);
    expect(screen.getByRole("radio", { name: "M" })).toBeEnabled();
    expect(screen.getByRole("radio", { name: "XL, sold out" })).toBeDisabled();
  });

  it("keeps the bag closed and offers to order on WhatsApp with the piece named", () => {
    render(<ProductDetails product={testProduct()} />);
    expect(screen.getByRole("button", { name: catalogCopy.addToBag })).toBeDisabled();
    const order = screen.getByRole("link", { name: catalogCopy.orderOnWhatsApp });
    const href = order.getAttribute("href") ?? "";
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(decodeURIComponent(href)).toContain("VM-001, Black tracksuit top");
  });

  it("leads back to the shop and the category", () => {
    render(<ProductDetails product={testProduct()} />);
    const crumbs = screen.getByRole("navigation", { name: catalogCopy.breadcrumbLabel });
    expect(crumbs.querySelector('a[href="/shop"]')).not.toBeNull();
    expect(crumbs.querySelector('a[href="/shop/tracksuits"]')).not.toBeNull();
  });
});
