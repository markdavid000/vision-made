import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "./gsap";

export function useSmoothScroll(enabled: boolean, page: string) {
  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({ autoRaf: false, anchors: true });
    const stopListening = lenis.on("scroll", () => ScrollTrigger.update());
    const tick = (seconds: number) => lenis.raf(seconds * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      stopListening();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [enabled, page]);
}
