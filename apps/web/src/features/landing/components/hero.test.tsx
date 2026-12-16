import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Hero } from "./hero";

vi.mock("@/hooks/use-reduced-motion", () => ({ useReducedMotion: () => false }));

describe("Hero", () => {
  it("names the brand in the main heading", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: "Vision Made" })).toBeInTheDocument();
  });

  it("shows one described picture at a time", () => {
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
    const doorways = [...container.querySelectorAll("[data-motion-part='doorway']")];
    expect(doorways.map((letter) => letter.textContent)).toEqual(["i", "M"]);
  });

  it("leads to the shop", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Shop now" })).toHaveAttribute("href", "/shop");
  });

  it("moves through its three photos and starts again", () => {
    render(<Hero />);
    const turn = () =>
      fireEvent(screen.getByTestId("progress"), new Event("webkitAnimationEnd", { bubbles: true }));
    turn();
    expect(screen.getByRole("img", { name: /^Three men in beanies/ })).toBeInTheDocument();
    turn();
    expect(screen.getByRole("img", { name: /^A man in a plaid jacket/ })).toBeInTheDocument();
    turn();
    expect(screen.getByRole("img", { name: /^Four friends in bright/ })).toBeInTheDocument();
  });

  it("goes straight to a chosen photo", () => {
    render(<Hero />);
    fireEvent.click(screen.getByRole("button", { name: "Show photo 3 of 3" }));
    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(screen.getByRole("img", { name: /^A man in a plaid jacket/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Show photo 3 of 3" })).toHaveAttribute(
      "aria-current",
      "true"
    );
  });

  it("can be paused and played again", () => {
    render(<Hero />);
    fireEvent.click(screen.getByRole("button", { name: "Pause the photos" }));
    fireEvent.click(screen.getByRole("button", { name: "Play the photos" }));
    expect(screen.getByRole("button", { name: "Pause the photos" })).toBeInTheDocument();
  });
});
