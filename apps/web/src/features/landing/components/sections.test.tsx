import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { LandingPiece } from "../types";
import { CrossedRibbons } from "./crossed-ribbons";
import { DropStrip } from "./drop-strip";
import { IntroLoader } from "./intro-loader";
import { Lookbook } from "./lookbook";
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
    const sentence = container.querySelector("[data-motion-part='sentence']");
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

describe("Lookbook", () => {
  it("has one readable heading and links every photo to its piece or category", () => {
    const { container } = render(<Lookbook pieces={PIECES} />);
    expect(screen.getAllByRole("heading", { name: "The lookbook" })).toHaveLength(1);
    const photos = screen.getAllByRole("img").map((image) => image.closest("a"));
    expect(photos.map((link) => link?.getAttribute("href"))).toEqual([
      "/shop/caps/white-cap",
      "/shop/suits/black-suit",
      "/shop/casual",
    ]);
    expect(photos[1]).toHaveTextContent("₦150,000");
    expect(container.querySelector(".load-count")).toBeEmptyDOMElement();
  });
});

describe("DropStrip", () => {
  it("links one panel to each category and describes each photo", () => {
    render(<DropStrip />);
    const panels = within(screen.getByRole("list")).getAllByRole("link");
    expect(panels).toHaveLength(6);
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

describe("CrossedRibbons", () => {
  it("is read out once while the repeated words stay for the eye only", () => {
    const { container } = render(<CrossedRibbons />);
    expect(screen.getByText("Vision Made. Do not blend in.")).toHaveClass("sr-only");
    expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent("Do not blend in");
  });
});

describe("NewArrivals", () => {
  it("names each piece without a price and links to it", () => {
    render(<NewArrivals pieces={PIECES} />);
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(within(items[0]).getByRole("link", { name: "White cap" })).toHaveAttribute(
      "href",
      "/shop/caps/white-cap"
    );
    expect(items[0]).not.toHaveTextContent("₦");
    expect(screen.getByRole("link", { name: "See every piece" })).toHaveAttribute("href", "/shop");
  });
});
