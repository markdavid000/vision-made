import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useScrollScenes } from "./use-scroll-scenes";

const motion = vi.hoisted(() => {
  const state = { reduced: false };
  window.scrollTo = () => undefined;
  window.matchMedia = (query: string) =>
    ({
      matches: state.reduced && query.includes("reduce"),
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    }) satisfies MediaQueryList;
  return state;
});

function Scenes() {
  useScrollScenes("/");
  return (
    <main>
      <section data-testid="depth" data-motion-scene="depth">
        <span data-testid="figure" data-motion-part="figure" />
      </section>
      <section data-testid="fan" data-motion-scene="fan">
        <ul data-motion-part="stage">
          <li data-testid="card" data-motion-part="card" />
          <li data-motion-part="card" />
        </ul>
      </section>
      <section data-motion-scene="ring">
        <ul data-testid="wheel" data-motion-part="wheel" />
      </section>
      <section data-motion-scene="veil">
        <div data-testid="veil" data-motion-part="veil" />
      </section>
    </main>
  );
}

describe("useScrollScenes", () => {
  it("fans the edit, turns the ring and veils the closing section when motion is allowed", () => {
    motion.reduced = false;
    const { getByTestId, unmount } = render(<Scenes />);
    expect(getByTestId("fan")).toHaveAttribute("data-fanned");
    expect(getByTestId("wheel").style.transform).not.toBe("");
    expect(getByTestId("veil").style.opacity).not.toBe("");
    unmount();
  });

  it("puts the edit back into a plain row when it is removed", () => {
    motion.reduced = false;
    const { getByTestId, rerender } = render(<Scenes />);
    const fan = getByTestId("fan");
    rerender(<main />);
    expect(fan).not.toHaveAttribute("data-fanned");
  });

  it("leaves every scene still and in place when motion is reduced", () => {
    motion.reduced = true;
    const { getByTestId } = render(<Scenes />);
    expect(getByTestId("fan")).not.toHaveAttribute("data-fanned");
    for (const id of ["figure", "card", "wheel", "veil"]) {
      expect(getByTestId(id).getAttribute("style"), id).toBeNull();
    }
    expect(document.querySelector(".pin-spacer")).toBeNull();
  });
});
