import { type MotionEffect, motionPlan, motionSelector } from "@/lib/motion";
import { ENTER, gsap, partsOf, ScrollTrigger, SplitText, useGSAP } from "./gsap";
import { unfold } from "./unfold";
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

function unfoldPhotos(row: HTMLElement, reduced: boolean) {
  if (reduced) {
    onEnter(row, "fade", true);
    return;
  }
  ScrollTrigger.create({
    trigger: row,
    start: "top 70%",
    once: true,
    animation: unfold(partsOf(row, "photo")),
  });
}

function scrubWords(target: HTMLElement, reduced: boolean) {
  const plan = motionPlan("words", reduced);
  if (!plan) return;
  SplitText.create(target, {
    type: "words",
    autoSplit: true,
    onSplit: (split) =>
      gsap.fromTo(split.words, plan.from, {
        ...plan.to,
        ease: "none",
        stagger: 0.12,
        scrollTrigger: { trigger: target, start: "top 78%", end: "bottom 45%", scrub: true },
      }),
  });
}

export function useScrollReveal(page: string) {
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      for (const row of elements(motionSelector("reveal", "unfold"))) {
        unfoldPhotos(row, reduced);
      }
      for (const target of elements(motionSelector("words"))) {
        scrubWords(target, reduced);
      }
    },
    { dependencies: [page, reduced], revertOnUpdate: true }
  );
}
