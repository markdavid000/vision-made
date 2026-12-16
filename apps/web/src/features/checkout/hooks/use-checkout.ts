import { type FormEvent, useState } from "react";
import { brand } from "@/config/brand";
import { useBag } from "@/hooks/use-bag";
import { usePricedBag } from "@/hooks/use-priced-bag";
import type { PriceBag } from "@/lib/bag";
import { whatsappChatLink } from "@/lib/contact-links";
import { checkoutCopy } from "../copy";
import { firstMissing, type NeededField, tidy } from "../lib/delivery";
import { orderMessage } from "../lib/order-message";
import type { Delivery, DeliveryField } from "../types";

type Step = "delivery" | "review" | "sent";

const BLANK: Delivery = {
  name: "",
  phone: "",
  address: "",
  city: "",
  country: checkoutCopy.homeCountry,
  note: "",
};

export function useCheckout(priceBag: PriceBag) {
  const { lines, clear } = useBag();
  const { status, bag, retry } = usePricedBag(lines, priceBag);
  const [step, setStep] = useState<Step>("delivery");
  const [isBack, setIsBack] = useState(false);
  const [delivery, setDelivery] = useState(BLANK);
  const [missing, setMissing] = useState<NeededField | null>(null);

  const goTo = (next: Step, back = false) => {
    setIsBack(back);
    setStep(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return {
    status,
    bag,
    retry,
    clear,
    step,
    isBack,
    delivery,
    missing,
    orderLink:
      status === "ready" && bag?.canOrder
        ? whatsappChatLink(brand.whatsappNumber, orderMessage(bag, tidy(delivery)))
        : null,
    type: (field: DeliveryField, value: string) => {
      setDelivery((last) => ({ ...last, [field]: value }));
      if (field === missing) setMissing(null);
    },
    review: (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const first = firstMissing(delivery);
      setMissing(first);
      if (!first) {
        goTo("review");
        return;
      }
      const field = event.currentTarget.elements.namedItem(first);
      if (field instanceof HTMLElement) field.focus();
    },
    edit: () => goTo("delivery", true),
    markSent: () => goTo("sent"),
  };
}
