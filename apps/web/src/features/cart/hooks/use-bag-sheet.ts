import { usePathname } from "next/navigation";
import { useEffect, useEffectEvent, useState } from "react";
import { useBag } from "@/hooks/use-bag";
import { useDragAway } from "@/hooks/use-drag-away";
import { useOverlay } from "@/hooks/use-overlay";
import { usePricedBag } from "@/hooks/use-priced-bag";
import { type BagLine, isSameLine, type PriceBag, type PricedLine } from "@/lib/bag";
import { watchBagDoor } from "@/lib/bag-store";

interface Removed {
  name: string;
  before: readonly BagLine[];
}

export function useBagSheet(priceBag: PriceBag) {
  const page = usePathname();
  const overlay = useOverlay(page);
  const { lines, change, replace } = useBag();
  const { status, bag, retry } = usePricedBag(lines, priceBag);
  const { panel, handleProps } = useDragAway(overlay.close);
  const [removed, setRemoved] = useState<Removed | null>(null);

  const openSheet = useEffectEvent(() => {
    setRemoved(null);
    overlay.open();
  });
  useEffect(() => watchBagDoor(() => openSheet()), []);

  const shown = lines.flatMap((line) => {
    const priced = bag?.lines.find((candidate) => isSameLine(candidate, line));
    return priced ? [{ ...priced, quantity: line.quantity }] : [];
  });

  return {
    ...overlay,
    panel,
    handleProps,
    status,
    shown,
    total: bag?.total ?? "",
    canOrder: status === "ready" && Boolean(bag?.canOrder),
    retry,
    removed,
    setQuantity: (line: PricedLine, quantity: number) => {
      setRemoved(quantity < 1 ? { name: line.name, before: lines } : null);
      change(line, quantity);
    },
    undo: () => {
      if (removed) replace(removed.before);
      setRemoved(null);
    },
  };
}
