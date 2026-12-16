import type { PricedBag } from "@/lib/bag";
import { checkoutCopy } from "../copy";
import type { Delivery } from "../types";

export function orderMessage(bag: PricedBag, delivery: Delivery): string {
  const { message } = checkoutCopy;
  const { name, phone, address, city, country, note } = delivery;
  return [
    message.hello,
    "",
    ...bag.lines
      .filter((line) => line.isAvailable)
      .map((line) => message.line(line.quantity, line.name, line.size, line.price)),
    "",
    message.total(bag.total),
    "",
    message.deliver,
    name,
    phone,
    address,
    checkoutCopy.place(city, country),
    ...(note ? ["", message.note(note)] : []),
  ].join("\n");
}
