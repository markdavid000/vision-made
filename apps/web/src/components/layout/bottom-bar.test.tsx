import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BottomBar } from "./bottom-bar";

const location = vi.hoisted(() => ({ page: "/shop" }));

vi.mock("next/navigation", () => ({ usePathname: () => location.page }));

describe("BottomBar", () => {
  it.each(["/shop", "/shop/suits"])("stays at hand on %s", (page) => {
    location.page = page;
    render(<BottomBar />);
    expect(screen.getByRole("navigation", { name: "Store" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Bag/ })).toBeInTheDocument();
  });

  it.each(["/", "/shop/suits/black-suit", "/checkout"])("makes way on %s", (page) => {
    location.page = page;
    render(<BottomBar />);
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });
});
