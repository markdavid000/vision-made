import { useState } from "react";
import { useBag } from "@/hooks/use-bag";
import { useDragAway } from "@/hooks/use-drag-away";
import { useOverlay } from "@/hooks/use-overlay";
import { openBag } from "@/lib/bag-store";
import type { BuyablePiece } from "../types";

export function useBuyPiece({ slug, sizes }: BuyablePiece) {
  const only = sizes.length === 1 && sizes[0].inStock ? sizes[0].size : null;
  const [size, setSize] = useState<string | null>(only);
  const { dialog, phase, open, close, onCancel } = useOverlay(slug);
  const { panel, handleProps } = useDragAway(close);
  const { add } = useBag();

  const put = (chosen: string) => {
    add({ slug, size: chosen, quantity: 1 });
    openBag();
  };

  return {
    dialog,
    phase,
    close,
    onCancel,
    panel,
    handleProps,
    size,
    setSize,
    isSoldOut: sizes.every(({ inStock }) => !inStock),
    buy: () => {
      if (size) put(size);
      else open();
    },
    buyIn: (chosen: string) => {
      setSize(chosen);
      close();
      put(chosen);
    },
  };
}
