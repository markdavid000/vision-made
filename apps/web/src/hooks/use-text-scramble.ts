import { motionPlan, motionSelector } from "@/lib/motion";
import { scrambleText } from "@/lib/scramble";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { useReducedMotion } from "./use-reduced-motion";

function scramble(target: HTMLElement): () => void {
  const text = target.textContent ?? "";
  ScrollTrigger.create({
    trigger: target,
    start: "top 92%",
    once: true,
    onEnter: () => {
      const state = { progress: 0 };
      gsap.to(state, {
        progress: 1,
        duration: 0.5 + text.length * 0.03,
        ease: "none",
        onUpdate: () => {
          target.textContent = scrambleText(text, state.progress, Math.random);
        },
        onComplete: () => {
          target.textContent = text;
        },
      });
    },
  });
  return () => {
    target.textContent = text;
  };
}

export function useTextScramble(page: string) {
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (!motionPlan("scramble", reduced)) return;
      const targets = gsap.utils.toArray<HTMLElement>(motionSelector("scramble"));
      const undo = targets.map(scramble);
      return () => {
        for (const step of undo) step();
      };
    },
    { dependencies: [page, reduced], revertOnUpdate: true }
  );
}
