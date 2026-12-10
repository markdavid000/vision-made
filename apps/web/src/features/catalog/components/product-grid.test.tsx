import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { catalogCopy } from "../copy";
import { ProductGrid } from "./product-grid";
import { testProduct } from "./test-product";

describe("ProductGrid", () => {
  it("lists every piece", () => {
    render(
      <ProductGrid
        products={[
          testProduct(),
          testProduct({ slug: "black-cap", code: "VM-040", name: "Black cap", kind: "cap" }),
        ]}
      />
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("says when a category has nothing yet", () => {
    render(<ProductGrid products={[]} />);
    expect(screen.getByText(catalogCopy.emptyCategory)).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
