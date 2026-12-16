import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { PricedBag } from "@/lib/bag";
import { saveBag } from "@/lib/bag-store";
import { Checkout } from "./checkout";

const line = (name: string, isAvailable: boolean) => ({
  slug: name,
  size: "M",
  quantity: 2,
  name,
  href: "/shop",
  photo: "/a.jpg",
  price: "₦350,000",
  isAvailable,
});

const BAG: PricedBag = {
  lines: [line("Black suit", true), line("Grey tee", false)],
  total: "₦350,000",
  canOrder: true,
};

const settle = () =>
  act(async () => {
    await new Promise((done) => setTimeout(done, 0));
  });

const type = (label: string, value: string) =>
  fireEvent.change(screen.getByRole("textbox", { name: label }), { target: { value } });

async function show(priceBag = async () => BAG) {
  render(<Checkout priceBag={priceBag} />);
  await settle();
}

describe("Checkout", () => {
  beforeEach(() => {
    window.scrollTo = () => undefined;
    saveBag([
      { slug: "Black suit", size: "M", quantity: 2 },
      { slug: "Grey tee", size: "M", quantity: 2 },
    ]);
  });

  it("says what is missing and goes to that field", async () => {
    await show();
    type("Full name", "Ada Obi");
    type("Phone number", "12");
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Type a phone number");
    expect(screen.getByRole("textbox", { name: "Phone number" })).toHaveFocus();
    expect(screen.getByRole("textbox", { name: "Phone number" })).toHaveAttribute(
      "aria-invalid",
      "true"
    );
  });

  it("writes the whole order into WhatsApp, then empties the bag when it is sent", async () => {
    await show();
    type("Full name", "Ada Obi");
    type("Phone number", "0803 000 0000");
    type("Street address", "1 Allen Avenue");
    type("City and state", "Ikeja, Lagos");
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    const send = screen.getByRole("link", { name: "Send order on WhatsApp" });
    const order = new URL(send.getAttribute("href") ?? "");
    const message = order.searchParams.get("text");
    expect(order.origin + order.pathname).toBe("https://wa.me/2348141593363");
    expect(message).toContain("2 x Black suit, M: ₦350,000");
    expect(message).toContain("Total: ₦350,000");
    expect(message).toContain("Ada Obi\n0803 000 0000\n1 Allen Avenue\nIkeja, Lagos, Nigeria");
    expect(message).not.toContain("Grey tee");
    expect(screen.getByText("Sold out, not in this order")).toBeInTheDocument();

    fireEvent.click(send);
    fireEvent.click(screen.getByRole("button", { name: "I sent it, empty my bag" }));
    expect(screen.getByRole("heading", { name: "Your bag is empty." })).toBeInTheDocument();
  });

  it("keeps what was typed when going back to change it", async () => {
    await show();
    type("Full name", "Ada Obi");
    type("Phone number", "0803 000 0000");
    type("Street address", "1 Allen Avenue");
    type("City and state", "Lagos");
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("button", { name: "Change" }));
    expect(screen.getByRole("textbox", { name: "Full name" })).toHaveValue("Ada Obi");
  });

  it("offers to try again when prices cannot be checked", async () => {
    const quiet = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const flaky = vi.fn(async () => BAG).mockRejectedValueOnce(new Error("offline"));
    await show(flaky);
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    await settle();
    expect(screen.getByRole("heading", { name: "Where to?" })).toBeInTheDocument();
    quiet.mockRestore();
  });
});
