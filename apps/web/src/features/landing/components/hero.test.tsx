import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./hero";

describe("Hero", () => {
  it("shows the brand name as the main heading", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: "Vision Made" })).toBeInTheDocument();
  });

  it("hides the animated letters from screen readers", () => {
    render(<Hero />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.querySelector('[aria-hidden="true"]')).toHaveTextContent("VisionMade");
  });

  it("names the collection once for screen readers while the visible label scrambles", () => {
    render(<Hero />);
    const [readable, animated] = screen.getAllByText("Collection 01");
    expect(readable).toHaveClass("sr-only");
    expect(animated).toHaveAttribute("aria-hidden", "true");
    expect(animated).toHaveAttribute("data-motion-scramble");
  });

  it("leads to the shop", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Shop the collection" })).toHaveAttribute(
      "href",
      "/shop"
    );
  });
});
