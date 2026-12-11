import { motionPlan, motionSelector } from "@/lib/motion";
import { ENTER, gsap, headerOffset, useGSAP } from "./gsap";
import { useReducedMotion } from "./use-reduced-motion";

const BLIND_COUNT = 6;

function fadeIn(target: Element) {
  const plan = motionPlan("fade", true);
  if (!plan) return;
  gsap.fromTo(target, plan.from, {
    ...plan.to,
    duration: 0.6,
    scrollTrigger: { trigger: target, start: ENTER, once: true },
  });
}

function pushSequence(sequence: HTMLElement): () => void {
  const slides = gsap.utils.toArray<HTMLElement>(motionSelector("slide"), sequence);
  const incoming = motionPlan("push-in", false);
  const outgoing = motionPlan("push-out", false);
  if (slides.length < 2 || !incoming || !outgoing) return () => undefined;

  sequence.dataset.pinned = "";
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: sequence,
      start: () => `top ${headerOffset()}px`,
      end: () => `+=${(slides.length - 1) * window.innerHeight}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
  slides.forEach((slide, index) => {
    if (index === 0) return;
    timeline
      .fromTo(slide, incoming.from, incoming.to, index - 1)
      .fromTo(slides[index - 1], outgoing.from, outgoing.to, index - 1);
  });
  return () => {
    delete sequence.dataset.pinned;
  };
}

function blinds(target: HTMLElement): () => void {
  const plan = motionPlan("blinds", false);
  if (!plan) return () => undefined;
  const strips = Array.from({ length: BLIND_COUNT }, (_, index) => {
    const strip = document.createElement("span");
    strip.setAttribute("aria-hidden", "true");
    strip.className = "pointer-events-none absolute inset-x-0 z-10 bg-background";
    strip.style.top = `${(index * 100) / BLIND_COUNT}%`;
    strip.style.height = `${100 / BLIND_COUNT + 0.5}%`;
    target.append(strip);
    return strip;
  });
  gsap.fromTo(strips, plan.from, {
    ...plan.to,
    transformOrigin: "50% 0%",
    duration: 0.9,
    stagger: 0.08,
    ease: "power3.inOut",
    scrollTrigger: { trigger: target, start: "top 75%", once: true },
  });
  return () => {
    for (const strip of strips) strip.remove();
  };
}

export function usePinnedSequence(page: string) {
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const sequences = gsap.utils.toArray<HTMLElement>(motionSelector("sequence"));
      const shades = gsap.utils.toArray<HTMLElement>(motionSelector("blinds"));
      if (reduced) {
        for (const sequence of sequences) {
          for (const slide of sequence.querySelectorAll(motionSelector("slide"))) fadeIn(slide);
        }
        for (const target of shades) fadeIn(target);
        return;
      }
      const undo = [...sequences.map(pushSequence), ...shades.map(blinds)];
      return () => {
        for (const step of undo) step();
      };
    },
    { dependencies: [page, reduced], revertOnUpdate: true }
  );
}
