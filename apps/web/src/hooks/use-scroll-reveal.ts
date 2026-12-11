import { type MotionEffect, motionPlan, motionSelector } from "@/lib/motion";
import { ENTER, gsap, SplitText, useGSAP } from "./gsap";
import { useReducedMotion } from "./use-reduced-motion";

function elements(selector: string): HTMLElement[] {
  return gsap.utils.toArray<HTMLElement>(selector);
}

function onEnter(target: Element, effect: MotionEffect, reduced: boolean, duration = 1.1) {
  const plan = motionPlan(effect, reduced);
  if (!plan) return;
  gsap.fromTo(target, plan.from, {
    ...plan.to,
    duration: reduced ? 0.6 : duration,
    ease: "power3.out",
    scrollTrigger: { trigger: target, start: ENTER, once: true },
  });
}

function withScroll(
  target: Element,
  trigger: Element,
  effect: MotionEffect,
  reduced: boolean,
  start = "top bottom"
) {
  const plan = motionPlan(effect, reduced);
  if (!plan) return;
  gsap.fromTo(target, plan.from, {
    ...plan.to,
    ease: "none",
    scrollTrigger: { trigger, start, end: "bottom top", scrub: true },
  });
}

function revealLines(target: HTMLElement, reduced: boolean) {
  if (reduced) {
    onEnter(target, "lines", true);
    return;
  }
  const plan = motionPlan("lines", false);
  if (!plan) return;
  SplitText.create(target, {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    onSplit: (split) =>
      gsap.fromTo(split.lines, plan.from, {
        ...plan.to,
        duration: 1,
        stagger: 0.09,
        ease: "power4.out",
        scrollTrigger: { trigger: target, start: ENTER, once: true },
      }),
  });
}

export function useScrollReveal(page: string) {
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      for (const target of elements(motionSelector("reveal", "mask"))) {
        onEnter(target, "mask", reduced, 1.4);
      }
      for (const target of elements(motionSelector("reveal", "fade"))) {
        onEnter(target, "fade", reduced);
      }
      for (const target of elements(motionSelector("reveal", "lines"))) {
        revealLines(target, reduced);
      }
      for (const target of elements(motionSelector("line"))) {
        onEnter(target, "line", reduced, 1.2);
      }
      for (const target of elements(motionSelector("parallax"))) {
        withScroll(target, target.parentElement ?? target, "parallax", reduced);
      }
      for (const target of elements(motionSelector("zoom"))) {
        withScroll(target, target.closest("section") ?? target, "zoom", reduced);
      }
      for (const target of elements(motionSelector("drift", "left"))) {
        withScroll(target, target.closest("section") ?? target, "drift-left", reduced, "top top");
      }
      for (const target of elements(motionSelector("drift", "right"))) {
        withScroll(target, target.closest("section") ?? target, "drift-right", reduced, "top top");
      }
    },
    { dependencies: [page, reduced], revertOnUpdate: true }
  );
}
