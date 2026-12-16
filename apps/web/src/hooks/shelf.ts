import { gsap, headerOffset, partsOf, ScrollTrigger } from "./gsap";
import { unfold } from "./unfold";

const SMALL = 22;
const DRIFT = 22;

export function shelf(root: HTMLElement) {
  const [name] = partsOf(root, "name");
  const [room] = partsOf(root, "room");
  const [bar] = partsOf(root, "bar");
  if (!name || !room || !bar) return () => undefined;
  root.setAttribute("data-live", "");
  const small = () => SMALL / parseFloat(getComputedStyle(name).fontSize);

  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: room,
        start: "clamp(top 62%)",
        end: () => `bottom ${headerOffset()}px`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    })
    .fromTo(name, { scale: 1 }, { scale: small, duration: 1 }, 0)
    .fromTo(
      name,
      { y: 0 },
      {
        y: () => (bar.offsetHeight + name.offsetHeight * small()) / 2,
        ease: "power3.in",
        duration: 1,
      },
      0
    )
    .fromTo(
      partsOf(root, "frame"),
      { clipPath: "inset(0% 0% 0% 0%)", y: 0 },
      {
        clipPath: "inset(30% 14% 0% 14%)",
        y: () => room.offsetHeight - name.offsetHeight * small(),
        duration: 1,
      },
      0
    )
    .fromTo(partsOf(root, "picture").slice(0, 1), { scale: 1 }, { scale: 1.16, duration: 1 }, 0)
    .fromTo(partsOf(root, "count"), { opacity: 1 }, { opacity: 0, duration: 0.25 }, 0.4);

  const below = window.innerHeight;
  const openings = gsap.context(() => undefined);
  const afterScrollReturns = requestAnimationFrame(() => {
    openings.add(() => {
      for (const card of partsOf(root, "row")) {
        if (card.getBoundingClientRect().top < below) continue;
        ScrollTrigger.create({
          trigger: card,
          start: "top 90%",
          once: true,
          animation: unfold(partsOf(card, "photo")),
        });
      }
    });
  });
  for (const card of partsOf(root, "row")) {
    const drift = Number(card.dataset.drift ?? 0) * DRIFT;
    if (drift === 0) continue;
    gsap.fromTo(
      card,
      { y: drift },
      {
        y: -drift,
        ease: "none",
        scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
  }
  return () => {
    cancelAnimationFrame(afterScrollReturns);
    openings.revert();
    root.removeAttribute("data-live");
  };
}
