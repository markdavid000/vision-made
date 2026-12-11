import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export const ENTER = "top 85%";

export function headerOffset(): number {
  return document.querySelector("header")?.getBoundingClientRect().height ?? 0;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
