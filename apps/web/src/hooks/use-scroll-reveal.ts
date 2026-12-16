import { motionSelector } from "@/lib/motion";
import { gsap, partsOf, ScrollTrigger, useGSAP } from "./gsap";
import { unfold } from "./unfold";
import { useReducedMotion } from "./use-reduced-motion";

function fadeIn(row: HTMLElement) {
  gsap.fromTo(
    row,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: { trigger: row, start: "top 85%", once: true },
    }
  );
}

function unfoldPhotos(row: HTMLElement) {
  ScrollTrigger.create({
    trigger: row,
    start: "top 70%",
    once: true,
    animation: unfold(partsOf(row, "photo")),
  });
}

export function useScrollReveal(page: string) {
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      for (const row of gsap.utils.toArray<HTMLElement>(motionSelector("reveal", "unfold"))) {
        if (reduced) fadeIn(row);
        else unfoldPhotos(row);
      }
    },
    { dependencies: [page, reduced], revertOnUpdate: true }
  );
}
