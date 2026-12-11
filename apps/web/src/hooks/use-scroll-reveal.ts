import { floatSpeed, type MotionEffect, motionPlan, motionSelector } from "@/lib/motion";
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

function parallax(target: HTMLElement, reduced: boolean) {
  const plan = motionPlan("parallax", reduced);
  if (!plan) return;
  gsap.fromTo(target, plan.from, {
    ...plan.to,
    ease: "none",
    scrollTrigger: {
      trigger: target.parentElement ?? target,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
}

function float(target: HTMLElement, reduced: boolean) {
  const plan = motionPlan("float", reduced);
  if (!plan) return;
  const speed = floatSpeed(target);
  gsap.fromTo(
    target,
    { yPercent: speed },
    {
      yPercent: -speed,
      ease: "none",
      scrollTrigger: { trigger: target, start: "top bottom", end: "bottom top", scrub: true },
    }
  );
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
        duration: 1.1,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: { trigger: target, start: ENTER, once: true },
      }),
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
        parallax(target, reduced);
      }
      for (const target of elements(motionSelector("float"))) {
        float(target, reduced);
      }
      for (const target of elements(motionSelector("words"))) {
        scrubWords(target, reduced);
      }
    },
    { dependencies: [page, reduced], revertOnUpdate: true }
  );
}
