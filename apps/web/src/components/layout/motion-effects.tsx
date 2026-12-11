"use client";

import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useScrollScenes } from "@/hooks/use-scroll-scenes";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { useTextScramble } from "@/hooks/use-text-scramble";

export function MotionEffects() {
  const page = usePathname();
  const reduced = useReducedMotion();
  useSmoothScroll(!reduced, page);
  useScrollScenes(page);
  useScrollReveal(page);
  useTextScramble(page);
  return null;
}
