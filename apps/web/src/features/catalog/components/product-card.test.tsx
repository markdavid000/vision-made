import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProductCard } from "./product-card";
import { testProduct } from "./test-product";

describe("ProductCard", () => {
  it("shows the price directly beneath the piece, with its code and kind", () => {
    render(<ProductCard product={testProduct()} />);
    expect(screen.getByText("₦45,000")).toBeInTheDocument();
    expect(screen.getByText("VM-001 · Tracksuit top")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Black tracksuit top" })).toBeInTheDocument();
  });

  it("links to the piece under its category", () => {
    render(<ProductCard product={testProduct()} />);
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/shop/tracksuits/black-tracksuit-top"
    );
  });

  it("describes the photo", () => {
    render(<ProductCard product={testProduct()} />);
    expect(screen.getByRole("img", { name: "Model in a black tracksuit" })).toBeInTheDocument();
  });

  it("marks a piece sold out only when every size is gone", () => {
    const { rerender } = render(<ProductCard product={testProduct()} />);
    expect(screen.queryByText("Sold out")).not.toBeInTheDocument();
    rerender(<ProductCard product={testProduct({ sizes: [{ size: "M", inStock: false }] })} />);
    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });
});
