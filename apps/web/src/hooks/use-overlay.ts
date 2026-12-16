import { type SyntheticEvent, useEffect, useRef, useState } from "react";

type Phase = "closed" | "open" | "closing" | "covering" | "revealing";

async function movementEnds(dialog: HTMLElement) {
  await Promise.allSettled(
    dialog.getAnimations({ subtree: true }).map((animation) => animation.finished)
  );
}

function holdPageStill(event: WheelEvent) {
  const area = event.target instanceof Element ? event.target.closest("[data-scroll-area]") : null;
  if (!area || area.scrollHeight <= area.clientHeight) event.preventDefault();
}

export function useOverlay(page: string) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [phase, setPhase] = useState<Phase>("closed");
  const [chosen, setChosen] = useState<string | null>(null);
  const arrived = page === chosen;
  const showing = phase !== "closed";

  useEffect(() => {
    const overlay = dialog.current;
    if (!overlay || phase === "closed" || phase === "open") return;
    let current = true;
    const moveOn = async () => {
      await movementEnds(overlay);
      if (!current) return;
      if (phase === "covering") {
        if (arrived) setPhase("revealing");
        return;
      }
      overlay.close();
      setPhase("closed");
      setChosen(null);
    };
    void moveOn();
    return () => {
      current = false;
    };
  }, [phase, arrived]);

  useEffect(() => {
    if (!showing) return;
    window.addEventListener("wheel", holdPageStill, { passive: false });
    return () => window.removeEventListener("wheel", holdPageStill);
  }, [showing]);

  const open = () => {
    const overlay = dialog.current;
    if (!overlay) return;
    if (!overlay.open) overlay.showModal();
    overlay.focus({ preventScroll: true });
    overlay.getBoundingClientRect();
    setPhase("open");
  };

  const close = () => setPhase((now) => (now === "open" ? "closing" : now));

  const choose = (href: string) => {
    setChosen(href);
    setPhase("covering");
  };

  return {
    dialog,
    phase,
    chosen,
    open,
    close,
    choose,
    onCancel: (event: SyntheticEvent) => {
      event.preventDefault();
      close();
    },
  };
}
