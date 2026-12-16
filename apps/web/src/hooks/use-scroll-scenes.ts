import { driftWithin, rewindTime, type RewindTurn } from "@/lib/motion";
import { gsap, headerOffset, partsOf, pinStart, sceneRoots, ScrollTrigger, useGSAP } from "./gsap";
import { blinds } from "./blinds";
import { openName } from "./open-name";
import { shelf } from "./shelf";
import { unfold } from "./unfold";
import { useReducedMotion } from "./use-reduced-motion";

const PHONE = "(max-width: 47.99rem)";

function isPhone(): boolean {
  return window.matchMedia(PHONE).matches;
}

function pinned(root: Element, length: string | (() => string)): ScrollTrigger.Vars {
  return {
    trigger: root,
    start: pinStart,
    end: length,
    scrub: true,
    pin: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
  };
}

function rise(root: HTMLElement) {
  const [frame] = partsOf(root, "frame");
  const page = root.previousElementSibling;
  if (!frame || !page) return;
  const held = getComputedStyle(root).position === "sticky";
  gsap.fromTo(
    partsOf(root, "word"),
    { yPercent: 100 },
    {
      yPercent: 0,
      duration: 1.2,
      ease: held ? "none" : "expo.out",
      scrollTrigger: held
        ? { trigger: page, start: "clamp(bottom bottom)", end: "max", scrub: true }
        : { trigger: frame, start: "top 98%", toggleActions: "play none none reverse" },
    }
  );
}

function expand(root: HTMLElement) {
  const before = (_: number, title: HTMLElement) =>
    -driftWithin(title.offsetWidth, title.offsetLeft);
  const after = (_: number, title: HTMLElement) =>
    driftWithin(title.offsetWidth, root.clientWidth - title.offsetLeft - title.offsetWidth);
  const start = () => (isPhone() ? "inset(28% 14% 28% 14%)" : "inset(22% 37% 22% 37%)");
  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: pinned(root, () => (isPhone() ? "+=180%" : "+=260%")),
    })
    .fromTo(
      partsOf(root, "frame"),
      { clipPath: start, rotation: -6, scale: 1.12 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        rotation: 0,
        scale: 1,
        ease: "power2.inOut",
        duration: 0.55,
      },
      0
    )
    .fromTo(partsOf(root, "title-left"), { x: 0 }, { x: before, duration: 0.55 }, 0)
    .fromTo(partsOf(root, "title-right"), { x: 0 }, { x: after, duration: 0.55 }, 0)
    .fromTo(partsOf(root, "shade"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.45)
    .fromTo(
      partsOf(root, "copy"),
      { opacity: 0, y: 64 },
      { opacity: 1, y: 0, stagger: 0.04, duration: 0.12 },
      0.5
    )
    .fromTo(
      partsOf(root, "circle"),
      { clipPath: "circle(0% at 50% 100%)" },
      { clipPath: "circle(150% at 50% 100%)", ease: "power2.in", duration: 0.18 },
      0.9
    );
}

function load(root: HTMLElement) {
  const drop = (_: number, name: HTMLElement) =>
    window.innerHeight - headerOffset() - name.offsetTop - name.offsetHeight / 2;
  root.setAttribute("data-overlap", "");
  const photos = partsOf(root, "photo");
  const fold = root.getBoundingClientRect().top + window.innerHeight - headerOffset();
  const inView = photos.filter((photo) => photo.getBoundingClientRect().top < fold);
  const below = photos.filter((photo) => !inView.includes(photo));
  const loading = gsap
    .timeline({ paused: true })
    .fromTo(partsOf(root, "name"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0)
    .fromTo(partsOf(root, "name"), { y: drop }, { y: 0, duration: 1.3, ease: "expo.inOut" }, 1.2)
    .fromTo(
      partsOf(root, "fill"),
      { clipPath: "inset(-10% 100% -30% -5%)" },
      { clipPath: "inset(-10% -5% -30% -5%)", duration: 1.4, ease: "power1.inOut" },
      0
    )
    .fromTo(partsOf(root, "count"), { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0)
    .fromTo(
      partsOf(root, "count"),
      { textContent: 0 },
      { textContent: 100, snap: { textContent: 1 }, duration: 1.4, ease: "power1.inOut" },
      0
    )
    .to(partsOf(root, "count"), { opacity: 0, duration: 0.3 }, 1.4)
    .fromTo(partsOf(root, "copy"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9 }, 2)
    .add(unfold(inView), 1.8);
  let turn: RewindTurn | null = null;
  let rewind: gsap.core.Tween | null = null;
  ScrollTrigger.create({
    trigger: root,
    start: pinStart,
    end: "+=100%",
    pin: true,
    onEnter: () => loading.play(),
    onUpdate: ({ direction, progress }) => {
      rewind?.kill();
      if (direction > 0) {
        turn = null;
        loading.play();
        return;
      }
      loading.pause();
      turn ??= { progress, time: loading.time() };
      rewind = gsap.to(loading, {
        time: rewindTime(turn, progress),
        duration: 0.35,
        ease: "power2.out",
      });
    },
  });
  if (below.length > 0) {
    ScrollTrigger.create({
      trigger: below[0],
      pinnedContainer: root,
      start: "top 75%",
      toggleActions: "play none none reverse",
      animation: unfold(below),
    });
  }
  return () => root.removeAttribute("data-overlap");
}

const STEM = 0.17;
const THROUGH = 34;
const CAPITAL = 0.727;
const ROW = 0.8;
const OVERSHOOT = 0.02;
const FILL = 0.72;
const TALLEST = 1.45;
const OPENING = 1.2;
const REST = 0.12;
const SLIP = 0.35;

function drop(root: HTMLElement) {
  const [frame] = partsOf(root, "frame");
  const [strip] = partsOf(root, "strip");
  const [gate] = partsOf(root, "gate");
  const [word] = partsOf(root, "word");
  const [doorway] = partsOf(root, "doorway");
  if (!frame || !strip || !gate || !word || !doorway) return () => undefined;
  const screens = (count: number) => count * window.innerHeight;
  const travel = () => Math.max(strip.offsetWidth - frame.clientWidth, 0);
  const letter = () => parseFloat(getComputedStyle(word).fontSize);
  const stem = () => doorway.offsetLeft + letter() * STEM;
  const sill = () => doorway.offsetTop + doorway.offsetHeight / 2;
  const inked = () => letter() * (isPhone() ? CAPITAL + ROW : CAPITAL);
  const stretch = () =>
    gsap.utils.clamp(1, TALLEST, (gate.offsetHeight * FILL) / Math.max(inked(), 1));
  const feet = () => {
    const lastRow = isPhone() ? ROW : 0;
    const reach = letter() * (lastRow + CAPITAL / 2 + OVERSHOOT) * stretch();
    return word.offsetTop + sill() + reach;
  };
  const tuck = (_: number, label: HTMLElement) => {
    const moved = Number(gsap.getProperty(label, "y"));
    const top = label.getBoundingClientRect().top - frame.getBoundingClientRect().top - moved;
    return Math.max(feet() - top, 0);
  };
  gsap.set(gate, { autoAlpha: 1 });
  gsap.set(frame, { overflow: "clip" });
  const timeline = gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: pinned(root, () => `+=${screens(OPENING + 2 * REST) + travel()}`),
    })
    .fromTo(
      word,
      { scaleX: 1, scaleY: stretch, x: 0, y: 0, transformOrigin: () => `${stem()}px ${sill()}px` },
      {
        scaleX: THROUGH,
        scaleY: THROUGH,
        x: () => gate.offsetWidth / 2 - word.offsetLeft - stem(),
        y: () => gate.offsetHeight / 2 - word.offsetTop - sill(),
        ease: "power3.in",
        duration: screens(OPENING),
      },
      0
    )
    .fromTo(
      frame,
      { opacity: 0.45 },
      { opacity: 1, duration: screens(OPENING / 2) },
      screens(OPENING / 2)
    )
    .set(gate, { autoAlpha: 0 }, screens(OPENING))
    .fromTo(
      partsOf(strip, "copy"),
      { y: tuck },
      { y: 0, ease: "power1.inOut", duration: screens(OPENING * SLIP) },
      screens(OPENING * SLIP)
    )
    .fromTo(
      strip,
      { x: 0 },
      { x: () => -travel(), duration: Math.max(travel(), 1) },
      screens(OPENING + REST)
    )
    .to({}, { duration: screens(REST) });

  const showFocused = ({ target }: FocusEvent) => {
    const scroll = timeline.scrollTrigger;
    if (!scroll || !(target instanceof HTMLElement) || !target.matches(":focus-visible")) return;
    const offset = target.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    window.scrollTo({
      top: scroll.start + screens(OPENING + REST) + Math.min(offset, travel()),
      behavior: "instant",
    });
  };
  strip.addEventListener("focusin", showFocused);
  return () => strip.removeEventListener("focusin", showFocused);
}

const HIT = 0.2;
const GAP = 0.24;
const SLIDE = 30;

function ribbons(root: HTMLElement) {
  const stamping = gsap.timeline({
    scrollTrigger: { trigger: root, start: "top 96%", toggleActions: "play none none reverse" },
  });
  partsOf(root, "stamp").forEach((ribbon, index) => {
    const lands = index * GAP + HIT;
    stamping
      .fromTo(ribbon, { scale: 2.4 }, { scale: 1, duration: HIT, ease: "power4.in" }, index * GAP)
      .fromTo(ribbon, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, index * GAP)
      .fromTo(
        partsOf(root, "frame"),
        { y: 0 },
        { y: 12, duration: 0.04, repeat: 3, yoyo: true, ease: "none", immediateRender: false },
        lands
      );
  });

  const sliding = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: root,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
  sliding
    .fromTo(partsOf(root, "track-left"), { xPercent: 0 }, { xPercent: -SLIDE }, 0)
    .fromTo(partsOf(root, "track-right"), { xPercent: -SLIDE }, { xPercent: 0 }, 0);
}

const STEP = 0.7;
const PHONE_STEP = 0.5;
const SETTLE = 0.35;
const DIMMED = 0.32;

function showcase(root: HTMLElement) {
  root.setAttribute("data-live", "");
  const photos = partsOf(root, "photo");
  const names = partsOf(root, "name");
  const [first, ...rest] = photos;
  if (!first) return () => root.removeAttribute("data-live");
  const timeline = gsap.timeline({
    scrollTrigger: pinned(
      root,
      () => `+=${photos.length * (isPhone() ? PHONE_STEP : STEP) * window.innerHeight}`
    ),
  });
  gsap.set(names.slice(1), { opacity: DIMMED });
  rest.forEach((photo, index) => {
    const turn = index + SETTLE;
    const vars = { duration: 1 - SETTLE, ease: "power1.inOut" };
    timeline
      .add(blinds(photo, vars), turn)
      .fromTo(
        names[index],
        { opacity: 1 },
        { opacity: DIMMED, ...vars, immediateRender: false },
        turn
      )
      .fromTo(
        names[index + 1],
        { opacity: DIMMED },
        { opacity: 1, ...vars, immediateRender: false },
        turn
      );
  });
  timeline.to({}, { duration: SETTLE });

  gsap
    .timeline({
      scrollTrigger: { trigger: root, start: "top 60%", toggleActions: "play none none reverse" },
    })
    .add(blinds(first, { duration: 1.5, ease: "power3.inOut" }), 0)
    .fromTo(
      partsOf(root, "row"),
      { yPercent: 110 },
      { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.07 },
      0.35
    );

  const showFocused = ({ target }: FocusEvent) => {
    const scroll = timeline.scrollTrigger;
    if (!scroll || !(target instanceof HTMLElement) || !target.matches(":focus-visible")) return;
    const chosen = names.indexOf(target);
    if (chosen < 0) return;
    const distance = (scroll.end - scroll.start) / timeline.duration();
    window.scrollTo({ top: scroll.start + chosen * distance + 1, behavior: "instant" });
  };
  root.addEventListener("focusin", showFocused);
  return () => {
    root.removeEventListener("focusin", showFocused);
    root.removeAttribute("data-live");
  };
}

export function useScrollScenes(page: string) {
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const undo = sceneRoots("open").map(openName);
      for (const root of sceneRoots("expand")) expand(root);
      undo.push(...sceneRoots("load").map(load));
      undo.push(...sceneRoots("drop").map(drop));
      for (const root of sceneRoots("ribbons")) ribbons(root);
      undo.push(...sceneRoots("showcase").map(showcase));
      undo.push(...sceneRoots("shelf").map(shelf));
      for (const root of sceneRoots("rise")) rise(root);
      return () => undo.forEach((restore) => restore());
    },
    { dependencies: [page, reduced], revertOnUpdate: true }
  );
}
