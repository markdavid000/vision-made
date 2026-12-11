import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./hero";

describe("Hero", () => {
  it("shows the brand name as the main heading", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: "Vision Made" })).toBeInTheDocument();
  });

  it("draws the giant letters for the eye only, around a described model", () => {
    const { container } = render(<Hero />);
    const letters = container.querySelectorAll('.hero-wordmark[aria-hidden="true"]');
    expect([...letters].map((line) => line.textContent)).toEqual(["Vision", "Made"]);
    expect(
      screen.getByRole("img", {
        name: "Model in an oxblood suit, standing in front of the words Vision Made",
      })
    ).toBeInTheDocument();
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
