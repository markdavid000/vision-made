import { blindsPath } from "@/lib/motion";
import { gsap, partsOf } from "./gsap";

export function blinds(photo: HTMLElement, vars: gsap.TweenVars): gsap.core.Timeline {
  const slats = { open: 0 };
  gsap.set(photo, { clipPath: blindsPath(0) });
  return gsap
    .timeline()
    .to(slats, {
      open: 1,
      ...vars,
      onUpdate: () => {
        photo.style.clipPath = blindsPath(slats.open);
      },
    })
    .fromTo(partsOf(photo, "picture"), { scale: 1.35 }, { scale: 1, ...vars }, 0);
}
