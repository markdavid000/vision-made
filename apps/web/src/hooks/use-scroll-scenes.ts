import { fanPose } from "@/lib/motion";
import { gsap, partsOf, pinStart, sceneRoots, useGSAP } from "./gsap";
import { useReducedMotion } from "./use-reduced-motion";

const PHONE = "(max-width: 47.99rem)";

function isPhone(): boolean {
  return window.matchMedia(PHONE).matches;
}

function pinned(root: Element, length: string): ScrollTrigger.Vars {
  return {
    trigger: root,
    start: pinStart,
    end: length,
    scrub: true,
    pin: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
  };
}

function depth(root: HTMLElement) {
  const spread = () => (isPhone() ? 22 : 34);
  gsap
    .timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "+=85%") })
    .to(partsOf(root, "back-left"), { xPercent: () => -spread() }, 0)
    .to(partsOf(root, "back-right"), { xPercent: spread }, 0)
    .to(partsOf(root, "figure"), { scale: 1.16, yPercent: -2, transformOrigin: "50% 100%" }, 0)
    .to(partsOf(root, "meta"), { opacity: 0, y: -24, stagger: 0.02 }, 0);
}

function expand(root: HTMLElement) {
  const start = () => (isPhone() ? "inset(28% 14% 28% 14%)" : "inset(22% 37% 22% 37%)");
  gsap
    .timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "+=260%") })
    .fromTo(
      partsOf(root, "frame"),
      { clipPath: start, rotation: -6, scale: 1.12 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        rotation: 0,
        scale: 1,
        ease: "power2.inOut",
        duration: 0.55,
      },
      0
    )
    .fromTo(partsOf(root, "title-left"), { xPercent: 0 }, { xPercent: -8, duration: 0.55 }, 0)
    .fromTo(partsOf(root, "title-right"), { xPercent: 0 }, { xPercent: 8, duration: 0.55 }, 0)
    .fromTo(partsOf(root, "shade"), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.45)
    .fromTo(
      partsOf(root, "copy"),
      { opacity: 0, y: 64 },
      { opacity: 1, y: 0, stagger: 0.04, duration: 0.12 },
      0.5
    )
    .fromTo(
      partsOf(root, "circle"),
      { clipPath: "circle(0% at 50% 100%)" },
      { clipPath: "circle(150% at 50% 100%)", ease: "power2.in", duration: 0.18 },
      0.9
    );
}

function fan(root: HTMLElement) {
  const cards = partsOf(root, "card");
  const spread = () => Math.min(window.innerWidth * (isPhone() ? 0.075 : 0.085), 132);
  root.setAttribute("data-fanned", "");
  const timeline = gsap.timeline({ scrollTrigger: pinned(root, "+=180%") });
  cards.forEach((card, index) => {
    timeline.fromTo(
      card,
      { x: 0, y: index * -3, z: index * -6, rotationY: 0 },
      {
        x: () => fanPose(index, cards.length, spread()).x,
        y: () => fanPose(index, cards.length, spread()).y,
        z: () => fanPose(index, cards.length, spread()).z,
        rotationY: () => fanPose(index, cards.length, spread()).rotationY,
        ease: "power2.inOut",
        duration: 0.8,
      },
      0
    );
  });
  timeline.fromTo(partsOf(root, "copy"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.75);
  return () => root.removeAttribute("data-fanned");
}

function ring(root: HTMLElement) {
  gsap
    .timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(root, "+=240%") })
    .fromTo(
      partsOf(root, "wheel"),
      { rotationX: -8, rotationY: 0 },
      { rotationX: -8, rotationY: -360 }
    );
}

function veil(root: HTMLElement) {
  gsap.fromTo(
    partsOf(root, "veil"),
    { opacity: 1 },
    {
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top 75%", end: "top 15%", scrub: true },
    }
  );
  partsOf(root, "tile").forEach((tile, index) => {
    gsap.fromTo(
      tile,
      { yPercent: 18 + index * 6 },
      {
        yPercent: 0,
        ease: "none",
        scrollTrigger: { trigger: tile, start: "top bottom", end: "top 40%", scrub: true },
      }
    );
  });
}

export function useScrollScenes(page: string) {
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const undo: Array<() => void> = [];
      for (const root of sceneRoots("depth")) depth(root);
      for (const root of sceneRoots("expand")) expand(root);
      for (const root of sceneRoots("fan")) undo.push(fan(root));
      for (const root of sceneRoots("ring")) ring(root);
      for (const root of sceneRoots("veil")) veil(root);
      return () => {
        for (const step of undo) step();
      };
    },
    { dependencies: [page, reduced], revertOnUpdate: true }
  );
}
