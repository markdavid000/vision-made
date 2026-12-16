import { useEffect, useRef } from "react";

export function useCurrentInView(current: string | null) {
  const row = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = row.current;
    const link = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !link) return;
    const before = link.closest("li")?.previousElementSibling;
    list.scrollLeft = before instanceof HTMLElement ? before.offsetLeft : 0;
  }, [current]);

  return row;
}
