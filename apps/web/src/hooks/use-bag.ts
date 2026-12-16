import { useSyncExternalStore } from "react";
import { addToLines, type BagLine, changeQuantity, countPieces } from "@/lib/bag";
import { currentBag, emptyBag, saveBag, watchBag } from "@/lib/bag-store";

export function useBag() {
  const lines = useSyncExternalStore(watchBag, currentBag, emptyBag);
  return {
    lines,
    count: countPieces(lines),
    add: (line: BagLine) => saveBag(addToLines(currentBag(), line)),
    change: (line: BagLine, quantity: number) =>
      saveBag(changeQuantity(currentBag(), line, quantity)),
    replace: (next: readonly BagLine[]) => saveBag(next),
    clear: () => saveBag([]),
  };
}
