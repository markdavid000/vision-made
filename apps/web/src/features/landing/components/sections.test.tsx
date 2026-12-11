import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { LandingPiece } from "../types";
import { ClosingIndex } from "./closing-index";
import { DropRing } from "./drop-ring";
import { EditStack } from "./edit-stack";
import { IntroLoader } from "./intro-loader";
import { Manifesto } from "./manifesto";
import { NewArrivals } from "./new-arrivals";
import { SuitFeature } from "./suit-feature";

const PIECES: LandingPiece[] = [
  {
    href: "/shop/caps/white-cap",
    name: "White cap",
    price: "₦15,000",
    image: { src: "/products/white-cap.jpg", alt: "White cap" },
  },
  {
    href: "/shop/suits/black-suit",
    name: "Black suit",
    price: "₦150,000",
    image: { src: "/products/black-suit.jpg", alt: "Black suit" },
  },
];

describe("IntroLoader", () => {
  it("is hidden from screen readers", () => {
    const { container } = render(<IntroLoader />);
    expect(container.querySelector(".intro-loader")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("Manifesto", () => {
  it("reads as one sentence with decorative photos inside it", () => {
    const { container } = render(<Manifesto />);
    const sentence = container.querySelector("[data-motion-words]");
    expect(sentence).toHaveTextContent(/^We cut\s*clothes for people who walk into a room/);
    for (const image of within(sentence as HTMLElement).getAllByRole("presentation")) {
      expect(image).toHaveAttribute("alt", "");
    }
  });
});

describe("SuitFeature", () => {
  it("names the section, describes the photo and leads to suits", () => {
    render(<SuitFeature />);
    expect(screen.getByRole("heading", { name: "Cut sharp" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /black suit/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Shop suits" })).toHaveAttribute("href", "/shop/suits");
  });
});

describe("EditStack", () => {
  it("lists every piece with its price and works as a plain row until it is fanned", () => {
    const { container } = render(<EditStack pieces={PIECES} />);
    const links = within(screen.getByRole("list")).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/shop/caps/white-cap",
      "/shop/suits/black-suit",
    ]);
    expect(links[1]).toHaveTextContent("₦150,000");
    expect(container.querySelector("section")).not.toHaveAttribute("data-fanned");
  });
});

describe("DropRing", () => {
  it("links every panel of the ring to a category and describes each photo", () => {
    render(<DropRing />);
    const panels = within(screen.getByRole("list")).getAllByRole("link");
    expect(panels).toHaveLength(10);
    expect(screen.getByRole("heading", { name: "Shop the collection" })).toBeInTheDocument();
    expect(new Set(panels.map((link) => link.getAttribute("href")))).toEqual(
      new Set([
        "/shop/tracksuits",
        "/shop/suits",
        "/shop/casual",
        "/shop/sportswear",
        "/shop/caps",
        "/shop/beanies",
      ])
    );
    for (const image of screen.getAllByRole("img")) {
      expect(image.getAttribute("alt")).not.toBe("");
    }
  });
});

describe("NewArrivals", () => {
  it("shows each piece with its name, price and a way in", () => {
    render(<NewArrivals pieces={PIECES} />);
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent("White cap");
    expect(items[0]).toHaveTextContent("₦15,000");
    expect(screen.getByRole("link", { name: "View all" })).toHaveAttribute("href", "/shop");
  });
});

describe("ClosingIndex", () => {
  it("numbers each category, counts its pieces and links to it", () => {
    render(
      <ClosingIndex
        categories={[
          { slug: "tracksuits", count: 9 },
          { slug: "caps", count: 1 },
        ]}
      />
    );
    const links = within(screen.getByRole("list")).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/shop/tracksuits",
      "/shop/caps",
    ]);
    expect(links[0]).toHaveTextContent("9 pieces");
    expect(links[1]).toHaveTextContent("1 piece");
    expect(screen.getByRole("heading", { name: "Made to be seen" })).toBeInTheDocument();
  });
});
