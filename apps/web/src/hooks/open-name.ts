import { gsap, partsOf, pinStart, SplitText } from "./gsap";

const THROUGH = 44;
const OPENING = 1.2;
const FILLING = 1;
const FILL_FROM = 0.8;
const FILL_STEP = 0.15;
const REST = 0.2;
const FAINT = 0.14;

const STEM_CENTRE = 0.117;
const STEM_WIDTH = 0.142;
const STEM_HEIGHT = 0.5;
const STEM_DROP = 0.09;

export function openName(root: HTMLElement) {
  const [frame] = partsOf(root, "frame");
  const [name] = partsOf(root, "name");
  const doorways = partsOf(root, "doorway");
  const [room] = partsOf(root, "room");
  const [sentence] = partsOf(root, "sentence");
  if (!frame || !name || doorways.length === 0 || !room || !sentence) return () => undefined;
  root.setAttribute("data-open", "");

  const screens = (count: number) => count * window.innerHeight;
  const letter = () => parseFloat(getComputedStyle(name).fontSize);
  const middle = () => ({ x: frame.clientWidth / 2, y: frame.clientHeight / 2 });
  const stemOf = (doorway: HTMLElement) => {
    const word = doorway.parentElement;
    return {
      x: (word?.offsetLeft ?? 0) + doorway.offsetLeft + letter() * STEM_CENTRE,
      y:
        (word?.offsetTop ?? 0) +
        doorway.offsetTop +
        doorway.offsetHeight / 2 +
        letter() * STEM_DROP,
    };
  };
  const fromMiddle = (point: { x: number }) => Math.abs(point.x + name.offsetLeft - middle().x);
  const stem = () =>
    doorways
      .map(stemOf)
      .reduce((nearest, each) => (fromMiddle(each) < fromMiddle(nearest) ? each : nearest));
  const shift = () => ({
    x: middle().x - name.offsetLeft - stem().x,
    y: middle().y - name.offsetTop - stem().y,
  });
  const inside = (scale: number, share: number) => {
    const x = frame.offsetLeft + name.offsetLeft + stem().x + shift().x * share;
    const y = frame.offsetTop + name.offsetTop + stem().y + shift().y * share;
    const halfWidth = (letter() * STEM_WIDTH * scale) / 2;
    const halfHeight = (letter() * STEM_HEIGHT * scale) / 2;
    const top = y - halfHeight;
    const right = root.offsetWidth - x - halfWidth;
    const bottom = root.offsetHeight - y - halfHeight;
    const left = x - halfWidth;
    return `inset(${top}px ${right}px ${bottom}px ${left}px)`;
  };

  const split = SplitText.create(sentence, { type: "words" });
  const opening = { duration: screens(OPENING), ease: "power3.in" };
  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: root,
        start: pinStart,
        end: () => `+=${screens(OPENING * FILL_FROM + FILLING + FILL_STEP + REST)}`,
        scrub: true,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })
    .fromTo(
      name,
      { scale: 1, x: 0, y: 0, transformOrigin: () => `${stem().x}px ${stem().y}px` },
      { scale: THROUGH, x: () => shift().x, y: () => shift().y, ...opening },
      0
    )
    .fromTo(
      room,
      { clipPath: () => inside(1, 0) },
      { clipPath: () => inside(THROUGH, 1), ...opening },
      0
    )
    .set(partsOf(root, "copy"), { autoAlpha: 0 }, screens(OPENING))
    .fromTo(
      split.words,
      { opacity: FAINT },
      {
        opacity: 1,
        duration: screens(FILL_STEP),
        stagger: { amount: screens(FILLING) },
      },
      screens(OPENING * FILL_FROM)
    )
    .to({}, { duration: screens(REST) });

  return () => {
    split.revert();
    root.removeAttribute("data-open");
  };
}
