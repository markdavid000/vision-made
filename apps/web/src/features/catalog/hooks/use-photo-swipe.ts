import { useRef, useState } from "react";

export function usePhotoSwipe() {
  const row = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  return {
    row,
    current,
    followSwipe: () => {
      const strip = row.current;
      if (strip) setCurrent(Math.round(strip.scrollLeft / Math.max(strip.clientWidth, 1)));
    },
    show: (index: number) => {
      const strip = row.current;
      strip?.scrollTo({ left: index * strip.clientWidth, behavior: "smooth" });
    },
  };
}
