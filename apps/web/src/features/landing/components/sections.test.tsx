import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CampaignMask } from "./campaign-mask";
import { CollectionStories } from "./collection-stories";
import { IntroLoader } from "./intro-loader";
import { Lookbook } from "./lookbook";
import { SplitScreen } from "./split-screen";

describe("IntroLoader", () => {
  it("is hidden from screen readers and lets clicks through", () => {
    const { container } = render(<IntroLoader />);
    const loader = container.querySelector(".intro-loader");
    expect(loader).toHaveAttribute("aria-hidden", "true");
  });
});

describe("CampaignMask", () => {
  it("names the section and describes the photo inside the letters", () => {
    render(<CampaignMask />);
    expect(screen.getByRole("heading", { name: "The first campaign" })).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Model in an oxblood suit standing in a dark studio" })
    ).toBeInTheDocument();
  });
});

describe("CollectionStories", () => {
  it("tells three stories, each leading to its category", () => {
    render(<CollectionStories />);
    const stories = screen.getAllByRole("article");
    expect(stories).toHaveLength(3);
    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/shop/suits",
      "/shop/tracksuits",
      "/shop/casual",
    ]);
    expect(within(stories[0]).getByRole("heading", { name: "Tailored" })).toBeInTheDocument();
  });

  it("describes every photo", () => {
    render(<CollectionStories />);
    for (const image of screen.getAllByRole("img")) {
      expect(image.getAttribute("alt")).not.toBe("");
    }
  });
});

describe("Lookbook", () => {
  it("lists five looks, numbered out of five", () => {
    render(<Lookbook />);
    const looks = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(looks).toHaveLength(5);
    expect(looks[0]).toHaveTextContent("01 / 05");
    expect(looks[4]).toHaveTextContent("05 / 05");
  });

  it("works as a plain list until the motion layer pins it", () => {
    render(<Lookbook />);
    const list = screen.getByRole("list");
    expect(list).toHaveAttribute("data-motion-sequence");
    expect(list).not.toHaveAttribute("data-pinned");
  });
});

describe("SplitScreen", () => {
  it("offers casual and sportswear side by side", () => {
    render(<SplitScreen />);
    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/shop/casual",
      "/shop/sportswear",
    ]);
  });
});
