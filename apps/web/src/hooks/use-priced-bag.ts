import { useEffect, useState } from "react";
import { type BagLine, isSameLine, type PriceBag, type PricedBag } from "@/lib/bag";
import { saveBag } from "@/lib/bag-store";

type Answer = { key: string; bag: PricedBag } | { key: string; bag: null };
type Status = "empty" | "loading" | "ready" | "failed";

export function usePricedBag(lines: readonly BagLine[], priceBag: PriceBag) {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [attempt, setAttempt] = useState(0);
  const key = JSON.stringify([attempt, lines]);
  const [lastBag, setLastBag] = useState<PricedBag | null>(null);

  useEffect(() => {
    if (lines.length === 0) return;
    let current = true;
    const ask = async () => {
      try {
        const bag = await priceBag(lines);
        if (!current) return;
        setAnswer({ key, bag });
        setLastBag(bag);
        const onSale = lines.filter((line) => bag.lines.some((each) => isSameLine(each, line)));
        if (onSale.length < lines.length) saveBag(onSale);
      } catch (error) {
        console.error("The bag could not be priced", error);
        if (current) setAnswer({ key, bag: null });
      }
    };
    void ask();
    return () => {
      current = false;
    };
  }, [key, lines, priceBag]);

  const isCurrent = answer?.key === key;
  const status = (): Status => {
    if (lines.length === 0) return "empty";
    if (!isCurrent) return "loading";
    return answer.bag ? "ready" : "failed";
  };

  return { status: status(), bag: lastBag, retry: () => setAttempt((count) => count + 1) };
}
