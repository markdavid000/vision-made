import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { blindsPath } from "@/lib/motion";
import { gsap } from "./gsap";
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
    <>
      <main>
        <div data-testid="open" data-motion-scene="open">
          <div data-motion-part="frame">
            <a data-testid="open-copy" data-motion-part="copy" />
            <p data-testid="open-name" data-motion-part="name">
              <span data-motion-part="word">
                <span data-motion-part="doorway" />
              </span>
            </p>
          </div>
          <section data-testid="room" data-motion-part="room">
            <p data-testid="sentence" data-motion-part="sentence">
              We cut
            </p>
          </section>
        </div>
        <section data-testid="load" data-motion-scene="load">
          <p data-testid="name" data-motion-part="name">
            <span data-testid="fill" data-motion-part="fill" />
          </p>
          <span data-testid="photo" data-motion-part="photo" />
        </section>
        <section data-motion-scene="drop">
          <div data-testid="strip-frame" data-motion-part="frame">
            <ul data-testid="strip" data-motion-part="strip">
              <li data-testid="panel-words" data-motion-part="copy" />
            </ul>
          </div>
          <div data-testid="gate" data-motion-part="gate">
            <span data-motion-part="word" style={{ fontSize: "100px" }}>
              <span data-motion-part="doorway" />
            </span>
          </div>
        </section>
        <section data-motion-scene="ribbons">
          <div data-testid="stamp" data-motion-part="stamp">
            <p data-testid="track-left" data-motion-part="track-left" />
            <p data-testid="track-right" data-motion-part="track-right" />
          </div>
        </section>
        <section data-testid="showcase" data-motion-scene="showcase">
          <span data-testid="first-piece" data-motion-part="photo" />
          <span data-testid="next-piece" data-motion-part="photo" />
          <span data-testid="row" data-motion-part="row">
            <a data-testid="first-name" data-motion-part="name" />
            <a data-testid="next-name" data-motion-part="name" />
          </span>
        </section>
      </main>
      <footer data-motion-scene="rise">
        <div data-motion-part="frame">
          <span data-testid="footer-word" data-motion-part="word" />
        </div>
      </footer>
    </>
  );
}

describe("useScrollScenes", () => {
  it("keeps the footer name below its edge until the footer arrives", () => {
    motion.reduced = false;
    const { getByTestId, unmount } = render(<Scenes />);
    expect(Number(gsap.getProperty(getByTestId("footer-word"), "yPercent"))).toBe(100);
    unmount();
  });

  it("lays the sentence inside the hero letter, faint until the scroll fills it", () => {
    motion.reduced = false;
    const { getByTestId, unmount } = render(<Scenes />);
    const opening = getByTestId("open");
    const sentence = getByTestId("sentence");
    expect(opening).toHaveAttribute("data-open");
    expect(getByTestId("room").style.clipPath).toContain("inset(");
    const words = [...sentence.querySelectorAll("div")];
    expect(words.map((word) => word.textContent)).toEqual(["We", "cut"]);
    for (const word of words) expect(word.style.opacity).toBe("0.14");
    unmount();
    expect(opening).not.toHaveAttribute("data-open");
    expect(sentence.querySelector("div")).toBeNull();
  });

  it("pins the drop strip still behind its letters", () => {
    motion.reduced = false;
    const { getByTestId, unmount } = render(<Scenes />);
    expect(getByTestId("strip").style.transform).toMatch(/^translate\(0px/);
    expect(getByTestId("strip-frame").style.overflow).toBe("clip");
    expect(getByTestId("gate").style.opacity).toBe("1");
    unmount();
  });

  it("rests the category names below the drop letters, still there but out of sight", () => {
    motion.reduced = false;
    const { getByTestId, unmount } = render(<Scenes />);
    const words = getByTestId("panel-words");
    expect(Number(gsap.getProperty(words, "y"))).toBeGreaterThan(36);
    expect(words.style.opacity).toBe("");
    unmount();
  });

  it("keeps the category names tucked away until the letters have begun to grow", () => {
    motion.reduced = false;
    const { getByTestId, unmount } = render(<Scenes />);
    const [slide] = gsap.getTweensOf(getByTestId("panel-words"));
    expect(slide.startTime()).toBeGreaterThanOrEqual(window.innerHeight * 0.3);
    unmount();
  });

  it("holds the lookbook name and photos back until the section arrives", () => {
    motion.reduced = false;
    const { getByTestId, unmount } = render(<Scenes />);
    expect(getByTestId("load")).toHaveAttribute("data-overlap");
    expect(getByTestId("fill").style.clipPath).toContain("100%");
    expect(getByTestId("photo").style.clipPath).toBe("inset(0% 100% 0% 0%)");
    unmount();
  });

  it("holds the ribbons back until they are stamped, with their words set to cross", () => {
    motion.reduced = false;
    const { getByTestId, unmount } = render(<Scenes />);
    expect(getByTestId("stamp").style.visibility).toBe("hidden");
    const shift = (id: string) => Number(gsap.getProperty(getByTestId(id), "xPercent"));
    expect(shift("track-left") + shift("track-right")).toBeCloseTo(-30);
    expect(shift("track-left")).not.toBe(shift("track-right"));
    unmount();
  });

  it("lights up the first piece and keeps the next one shut and dimmed", () => {
    motion.reduced = false;
    const { getByTestId, unmount } = render(<Scenes />);
    const showcase = getByTestId("showcase");
    expect(showcase).toHaveAttribute("data-live");
    expect(getByTestId("next-piece").style.clipPath).toBe(blindsPath(0));
    expect(getByTestId("first-name").style.opacity).not.toBe("0.32");
    expect(getByTestId("next-name").style.opacity).toBe("0.32");
    unmount();
    expect(showcase).not.toHaveAttribute("data-live");
  });

  it("leaves every scene still and in place when motion is reduced", () => {
    motion.reduced = true;
    const { getByTestId } = render(<Scenes />);
    expect(getByTestId("open")).not.toHaveAttribute("data-open");
    expect(getByTestId("load")).not.toHaveAttribute("data-overlap");
    expect(getByTestId("showcase")).not.toHaveAttribute("data-live");
    for (const id of [
      "footer-word",
      "open-copy",
      "open-name",
      "room",
      "sentence",
      "name",
      "fill",
      "photo",
      "strip",
      "strip-frame",
      "panel-words",
      "gate",
      "stamp",
      "track-left",
      "track-right",
      "first-piece",
      "next-piece",
      "row",
      "first-name",
      "next-name",
    ]) {
      expect(getByTestId(id).getAttribute("style"), id).toBeNull();
    }
    expect(document.querySelector(".pin-spacer")).toBeNull();
  });
});
