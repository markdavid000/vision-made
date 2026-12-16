import { describe, expect, it } from "vitest";
import { placeholderProducts } from "./placeholder-products";
import { searchPieces, toSearchEntries } from "./search";

const entries = toSearchEntries(placeholderProducts);
const names = (query: string) => searchPieces(entries, query).map((entry) => entry.name);

describe("searchPieces", () => {
  it("starts with one piece from each category", () => {
    expect(names("  ")).toHaveLength(6);
  });

  it("finds pieces by colour and type, in any order and any case", () => {
    expect(names("SUIT royal")).toEqual(["Royal blue suit"]);
  });

  it("does not take tracksuits for suits", () => {
    expect(names("suit").slice(0, 8).join()).not.toContain("tracksuit");
  });

  it("finds a piece while it is still being typed, and by its code", () => {
    expect(names("trucke")).toContain("Trucker cap");
    expect(names("VM-051")).toEqual(["Orange beanie"]);
  });

  it("puts pieces with the word in their name before those that only describe it", () => {
    const hoodies = names("hoodie");
    expect(hoodies[0]).toBe("White hoodie");
    expect(hoodies).toContain("Black tracksuit top");
  });

  it("finds nothing for words the store does not have", () => {
    expect(names("umbrella")).toEqual([]);
  });
});
