import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { BagLine, PricedBag } from "@/lib/bag";
import { saveBag } from "@/lib/bag-store";
import { naira } from "@/lib/money";
import { priceLines } from "../lib/price-lines";
import { BagButton } from "./bag-button";
import { BagSheet } from "./bag-sheet";
import { BuyPiece } from "./buy-piece";

vi.mock("next/navigation", () => ({ usePathname: () => "/shop/suits/black-suit" }));

const PIECE = {
  slug: "black-suit",
  name: "Black suit",
  price: "₦175,000",
  sizes: [
    { size: "M", inStock: true },
    { size: "L", inStock: false },
  ],
};

const sells = async (lines: readonly BagLine[]): Promise<PricedBag> =>
  priceLines(lines, [
    { ...PIECE, href: "/shop/suits/black-suit", photo: "/a.jpg", price: naira(175_000) },
  ]);

const settle = () =>
  act(async () => {
    await new Promise((done) => setTimeout(done, 0));
  });

function show(priceBag = sells, piece = PIECE) {
  render(
    <>
      <BagButton className="" />
      <BagSheet priceBag={priceBag} />
      <BuyPiece piece={piece} />
    </>
  );
}

const bag = () => within(screen.getByRole("dialog", { name: "Bag" }));

describe("buying a piece", () => {
  beforeEach(() => {
    saveBag([]);
    HTMLElement.prototype.getAnimations = () => [];
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function close() {
      this.open = false;
    };
  });

  it("asks for a size first, then puts the piece in the bag and shows it", async () => {
    show();
    fireEvent.click(screen.getByRole("button", { name: "Add to bag" }));
    const sizes = within(screen.getByRole("dialog", { name: "Choose your size" }));
    expect(sizes.getByRole("button", { name: /^L/ })).toBeDisabled();
    fireEvent.click(sizes.getByRole("button", { name: "M" }));
    await settle();
    expect(bag().getByRole("link", { name: "Black suit" })).toBeInTheDocument();
    expect(bag().getByRole("link", { name: "Checkout" })).toHaveAttribute("href", "/checkout");
    expect(screen.getByRole("button", { name: "Bag, 1 piece" })).toBeInTheDocument();
  });

  it("adds straight away once a size is chosen", async () => {
    show();
    fireEvent.click(screen.getByRole("radio", { name: "M" }));
    fireEvent.click(screen.getByRole("button", { name: "Add to bag" }));
    await settle();
    expect(screen.queryByRole("dialog", { name: "Choose your size" })).not.toBeInTheDocument();
    expect(bag().getAllByText("₦175,000")).toHaveLength(2);
  });

  it("changes how many, removes the piece and brings it back", async () => {
    saveBag([{ slug: "black-suit", size: "M", quantity: 1 }]);
    show();
    fireEvent.click(screen.getByRole("button", { name: "Bag, 1 piece" }));
    await settle();
    fireEvent.click(bag().getByRole("button", { name: "One more Black suit" }));
    await settle();
    expect(bag().getAllByText("₦350,000")).toHaveLength(2);
    fireEvent.click(bag().getByRole("button", { name: "Remove Black suit" }));
    expect(bag().getByText("Your bag is empty.")).toBeInTheDocument();
    fireEvent.click(bag().getByRole("button", { name: "Undo" }));
    await settle();
    expect(bag().getAllByText("₦350,000")).toHaveLength(2);
  });

  it("says so when prices cannot be checked, and tries again", async () => {
    saveBag([{ slug: "black-suit", size: "M", quantity: 1 }]);
    const quiet = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const flaky = vi.fn(sells).mockRejectedValueOnce(new Error("offline"));
    show(flaky);
    fireEvent.click(screen.getByRole("button", { name: "Bag, 1 piece" }));
    await settle();
    expect(bag().getByRole("button", { name: "Checkout" })).toBeDisabled();
    fireEvent.click(bag().getByRole("button", { name: "Try again" }));
    await settle();
    expect(bag().getByRole("link", { name: "Checkout" })).toBeInTheDocument();
    quiet.mockRestore();
  });

  it("cannot sell a piece with no sizes left", () => {
    show(sells, { ...PIECE, sizes: [{ size: "M", inStock: false }] });
    expect(screen.getByRole("button", { name: "Sold out" })).toBeDisabled();
  });

  it("forgets pieces the store no longer sells", async () => {
    saveBag([{ slug: "gone", size: "M", quantity: 1 }]);
    show();
    await settle();
    expect(screen.getByRole("button", { name: "Bag, empty" })).toBeInTheDocument();
  });
});
