"use client";

import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useScrollScenes } from "@/hooks/use-scroll-scenes";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

export function MotionEffects() {
  const page = usePathname();
  const reduced = useReducedMotion();
  useSmoothScroll(!reduced, page);
  useScrollScenes(page);
  useScrollReveal(page);
  return null;
}
