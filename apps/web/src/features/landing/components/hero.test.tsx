import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "./hero";

describe("Hero", () => {
  it("shows the brand name as the main heading", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("VisionMade");
  });

  it("lists every category the shop sells", () => {
    render(<Hero />);
    for (const category of ["Tracksuits", "Suits", "Sportswear", "Caps", "Beanies"]) {
      expect(screen.getByText(category)).toBeInTheDocument();
    }
  });
});
