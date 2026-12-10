import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./hero";

describe("Hero", () => {
  it("shows the brand name as the main heading", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("VisionMade");
  });

  it("names the collection", () => {
    render(<Hero />);
    expect(screen.getByText("Collection 01")).toBeInTheDocument();
  });

  it("leads to the shop", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Shop the collection" })).toHaveAttribute(
      "href",
      "/shop"
    );
  });
});
