import { unfoldPose } from "@/lib/motion";
import { gsap, partsOf } from "./gsap";

const MOVE = { duration: 1.15, ease: "power3.inOut" };
const PUSH = 0.42;

export function unfold(photos: readonly HTMLElement[]): gsap.core.Timeline {
  const timeline = gsap.timeline();
  photos.forEach((photo, index) => {
    const { clipPath, xPercent, yPercent } = unfoldPose(photo);
    timeline
      .fromTo(photo, { clipPath }, { clipPath: "inset(0% 0% 0% 0%)", ...MOVE }, index * PUSH)
      .fromTo(
        partsOf(photo, "picture"),
        { xPercent, yPercent, scale: 1.45 },
        { xPercent: 0, yPercent: 0, scale: 1, duration: 1.6, ease: "power3.inOut" },
        index * PUSH
      );
  });
  return timeline;
}
