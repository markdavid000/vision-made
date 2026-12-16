import { useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

interface Turn {
  current: number;
  previous: number | null;
}

export function useCarousel(count: number) {
  const reduced = useReducedMotion();
  const [turn, setTurn] = useState<Turn>({ current: 0, previous: null });
  const [paused, setPaused] = useState(false);

  const show = (index: number) =>
    setTurn((last) => (index === last.current ? last : { current: index, previous: last.current }));

  return {
    ...turn,
    moving: !reduced,
    paused,
    show,
    next: () => show((turn.current + 1) % count),
    togglePaused: () => setPaused((last) => !last),
  };
}
