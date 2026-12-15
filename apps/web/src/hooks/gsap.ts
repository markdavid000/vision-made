import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { type MotionPart, type MotionScene, motionSelector } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export const ENTER = "top 85%";

export function headerOffset(): number {
  return document.querySelector("header")?.getBoundingClientRect().height ?? 0;
}

export function pinStart(): string {
  return `top ${headerOffset()}px`;
}

export function sceneRoots(scene: MotionScene): HTMLElement[] {
  return gsap.utils.toArray<HTMLElement>(motionSelector("scene", scene));
}

export function partsOf(root: Element, part: MotionPart): HTMLElement[] {
  return gsap.utils.toArray<HTMLElement>(motionSelector("part", part), root);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
