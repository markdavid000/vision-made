import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { usePinnedSequence } from "./use-pinned-sequence";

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

function prefersReducedMotion(reduced: boolean) {
  motion.reduced = reduced;
}

function Sequence() {
  usePinnedSequence("/");
  return (
    <section>
      <ol data-testid="sequence" data-motion-sequence="">
        <li data-motion-slide="">One</li>
        <li data-motion-slide="">Two</li>
      </ol>
      <div data-testid="blinds" data-motion-blinds="" />
    </section>
  );
}

describe("usePinnedSequence", () => {
  it("pins the lookbook and draws the blinds when motion is allowed", () => {
    prefersReducedMotion(false);
    const { getByTestId, unmount } = render(<Sequence />);
    expect(getByTestId("sequence")).toHaveAttribute("data-pinned");
    expect(getByTestId("blinds").children).toHaveLength(6);
    unmount();
  });

  it("puts everything back when it is removed", () => {
    prefersReducedMotion(false);
    const { getByTestId, rerender } = render(<Sequence />);
    rerender(<section />);
    expect(document.querySelector("[data-pinned]")).toBeNull();
    expect(() => getByTestId("blinds")).toThrow();
  });

  it("neither pins nor draws blinds when motion is reduced", () => {
    prefersReducedMotion(true);
    const { getByTestId } = render(<Sequence />);
    expect(getByTestId("sequence")).not.toHaveAttribute("data-pinned");
    expect(getByTestId("blinds").children).toHaveLength(0);
  });
});
