import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { placeholderProducts } from "../lib/placeholder-products";
import { toSearchEntries } from "../lib/search";
import { SearchSheet } from "./search-sheet";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const settle = () => act(async () => Promise.resolve());

async function openSearch() {
  render(<SearchSheet entries={toSearchEntries(placeholderProducts)} />);
  fireEvent.click(screen.getByRole("button", { name: "Search" }));
  await settle();
  return within(screen.getByRole("dialog", { name: "Search" }));
}

describe("SearchSheet", () => {
  beforeEach(() => {
    HTMLElement.prototype.getAnimations = () => [];
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function close() {
      this.open = false;
    };
  });

  it("is ready to type in as soon as it opens", async () => {
    const sheet = await openSearch();
    expect(sheet.getByRole("textbox", { name: "Search for a piece" })).toHaveFocus();
    expect(sheet.getAllByRole("link")).toHaveLength(6);
  });

  it("shows matching pieces with their prices and says how many there are", async () => {
    const sheet = await openSearch();
    fireEvent.change(sheet.getByRole("textbox"), { target: { value: "orange" } });
    const [piece] = sheet.getAllByRole("link");
    expect(piece).toHaveAttribute("href", "/shop/beanies/orange-beanie");
    expect(piece).toHaveTextContent("₦12,000");
    expect(sheet.getByRole("status")).toHaveTextContent("1 piece");
  });

  it("suggests what to try when nothing matches", async () => {
    const sheet = await openSearch();
    fireEvent.change(sheet.getByRole("textbox"), { target: { value: "umbrella" } });
    expect(sheet.queryByRole("link")).not.toBeInTheDocument();
    expect(sheet.getByText(/Try a colour/)).toBeInTheDocument();
  });

  it("closes with its button", async () => {
    const sheet = await openSearch();
    fireEvent.click(sheet.getByRole("button", { name: "Close" }));
    await settle();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
