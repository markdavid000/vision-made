import { render, screen } from "@testing-library/react";
import Link from "next/link";
import { describe, expect, it } from "vitest";
import { RollText } from "./roll-text";

describe("RollText", () => {
  it("gives a link one readable name even though the text is drawn twice", () => {
    render(
      <Link href="/shop" className="group">
        <RollText>Shop the collection</RollText>
      </Link>
    );
    expect(screen.getByRole("link", { name: "Shop the collection" })).toBeInTheDocument();
  });
});
