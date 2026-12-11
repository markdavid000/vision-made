"use client";

import { usePathname } from "next/navigation";
import { usePinnedSequence } from "@/hooks/use-pinned-sequence";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { useTextScramble } from "@/hooks/use-text-scramble";

export function MotionEffects() {
  const page = usePathname();
  const reduced = useReducedMotion();
  useSmoothScroll(!reduced, page);
  usePinnedSequence(page);
  useScrollReveal(page);
  useTextScramble(page);
  return null;
}
