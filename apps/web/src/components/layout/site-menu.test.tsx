import { act, fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { sharedCopy } from "@/components/shared/copy";
import { SiteMenu } from "./site-menu";

const location = vi.hoisted(() => ({ page: "/" }));

interface FakeLinkProps {
  href: string;
  children: ReactNode;
  onNavigate?: () => void;
}

vi.mock("next/navigation", () => ({ usePathname: () => location.page }));
vi.mock("next/link", () => ({
  default: ({ href, children, onNavigate, ...rest }: FakeLinkProps) => (
    <a
      {...rest}
      href={href}
      onClick={(event) => {
        event.preventDefault();
        onNavigate?.();
      }}
    >
      {children}
    </a>
  ),
}));

const settle = () => act(async () => Promise.resolve());

async function openMenu() {
  fireEvent.click(screen.getByRole("button", { name: sharedCopy.menu.open }));
  await settle();
  return screen.getByRole("dialog", { name: sharedCopy.categoriesLabel });
}

describe("SiteMenu", () => {
  beforeEach(() => {
    location.page = "/";
    HTMLElement.prototype.getAnimations = () => [];
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function close() {
      this.open = false;
    };
  });

  it("stays shut until the menu button is pressed", async () => {
    render(<SiteMenu />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    const links = within(await openMenu()).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/",
      "/shop",
      "/shop/tracksuits",
      "/shop/suits",
      "/shop/casual",
      "/shop/sportswear",
      "/shop/caps",
      "/shop/beanies",
    ]);
  });

  it("shows the logo, not the written name, above the links", async () => {
    render(<SiteMenu />);
    const home = within(await openMenu()).getByRole("link", { name: sharedCopy.home });
    expect(home.querySelector("svg")).toBeInTheDocument();
    expect(home).toHaveTextContent(/^$/);
  });

  it("marks the category being viewed, on its pieces too", async () => {
    location.page = "/shop/suits/black-suit";
    render(<SiteMenu />);
    const menu = within(await openMenu());
    expect(menu.getByRole("link", { name: "Suits" })).toHaveAttribute("aria-current", "page");
    expect(menu.getByRole("link", { name: "Everything" })).not.toHaveAttribute("aria-current");
  });

  it("closes with its button", async () => {
    render(<SiteMenu />);
    const menu = await openMenu();
    fireEvent.click(within(menu).getByRole("button", { name: sharedCopy.menu.close }));
    await settle();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes with the Escape key, through the same way out", async () => {
    render(<SiteMenu />);
    const menu = await openMenu();
    const escape = new Event("cancel", { cancelable: true });
    fireEvent(menu, escape);
    expect(escape.defaultPrevented).toBe(true);
    await settle();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("covers the screen when a category is chosen, and leaves once its page has arrived", async () => {
    const { rerender } = render(<SiteMenu />);
    const menu = await openMenu();
    fireEvent.click(within(menu).getByRole("link", { name: "Caps" }));
    await settle();
    expect(menu).toHaveAttribute("data-phase", "covering");
    location.page = "/shop/caps";
    rerender(<SiteMenu />);
    await settle();
    await settle();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
