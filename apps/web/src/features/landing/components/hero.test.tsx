import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./hero";

describe("Hero", () => {
  it("names the brand in the main heading", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: "Vision Made" })).toBeInTheDocument();
  });

  it("shows one described picture", () => {
    render(<Hero />);
    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(
      screen.getByRole("img", {
        name: /^Four friends in bright/,
      })
    ).toBeInTheDocument();
  });

  it("sends the two halves of the name in from opposite sides, with one letter to pass through", () => {
    const { container } = render(<Hero />);
    expect(container.querySelector(".hero-from-left")).toHaveTextContent("Vision");
    expect(container.querySelector(".hero-from-right")).toHaveTextContent("Made");
    expect(container.querySelector("[data-motion-part='doorway']")).toHaveTextContent("i");
  });

  it("leads to the shop", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Shop now" })).toHaveAttribute("href", "/shop");
  });
});
