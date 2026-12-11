import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CategoryIndex } from "./category-index";

describe("CategoryIndex", () => {
  it("numbers each category and links to it", () => {
    render(
      <CategoryIndex
        categories={[
          { slug: "tracksuits", count: 6, cover: { src: "/placeholders/a.jpg", alt: "A" } },
          { slug: "caps", count: 2, cover: { src: "/placeholders/b.jpg", alt: "B" } },
        ]}
      />
    );
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/shop/tracksuits",
      "/shop/caps",
    ]);
    expect(links[0]).toHaveTextContent("01");
    expect(links[1]).toHaveTextContent("02");
    expect(links[0]).toHaveTextContent("6 pieces");
  });
});
