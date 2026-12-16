import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { catalogCopy } from "../copy";
import { ProductDetails } from "./product-details";
import { testProduct } from "./test-product";

const show = (overrides = {}, more = [testProduct({ slug: "mint-top", name: "Mint top" })]) =>
  render(
    <ProductDetails product={testProduct(overrides)} more={more}>
      <p>{"Buy here"}</p>
    </ProductDetails>
  );

describe("ProductDetails", () => {
  beforeEach(() => {
    HTMLElement.prototype.getAnimations = () => [];
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function close() {
      this.open = false;
    };
  });

  it("shows the name, code and fixed price, with the way to buy", () => {
    show();
    expect(
      screen.getByRole("heading", { level: 1, name: "Black tracksuit top" })
    ).toBeInTheDocument();
    expect(screen.getAllByText("₦45,000")).not.toHaveLength(0);
    expect(screen.getByText("Item VM-001")).toBeInTheDocument();
    expect(screen.getByText(catalogCopy.fixedPrice)).toBeInTheDocument();
    expect(screen.getByText("Buy here")).toBeInTheDocument();
  });

  it("leads back to the category and on to more pieces from it", () => {
    show();
    expect(screen.getByRole("link", { name: "Tracksuits" })).toHaveAttribute(
      "href",
      "/shop/tracksuits"
    );
    expect(screen.getByRole("heading", { name: "More tracksuits" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Mint top/ })).toBeInTheDocument();
  });

  it("leaves out the extra row when the category has nothing else", () => {
    show({}, []);
    expect(screen.queryByRole("heading", { name: "More tracksuits" })).not.toBeInTheDocument();
  });

  it("opens a photo full screen, looks closer and closes again", async () => {
    show();
    fireEvent.click(screen.getByRole("button", { name: /^Open photo/ }));
    const viewer = within(screen.getByRole("dialog", { name: catalogCopy.photos.viewer }));
    fireEvent.click(viewer.getByRole("button", { name: catalogCopy.photos.closer }));
    expect(viewer.getByRole("button", { name: catalogCopy.photos.further })).toBeInTheDocument();
    fireEvent.click(viewer.getByRole("button", { name: "Close" }));
    await act(async () => Promise.resolve());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("offers a button for each photo only when there are several", () => {
    const { unmount } = show();
    expect(screen.queryByRole("button", { name: /^Show photo/ })).not.toBeInTheDocument();
    unmount();
    show({
      images: [
        { src: "/products/trucker-cap.jpg", alt: "Side" },
        { src: "/products/trucker-cap-front.jpg", alt: "Front" },
      ],
    });
    expect(screen.getAllByRole("button", { name: /^Show photo/ })).toHaveLength(2);
  });
});
