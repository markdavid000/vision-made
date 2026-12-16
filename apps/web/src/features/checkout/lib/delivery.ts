import type { Delivery, DeliveryField } from "../types";

const NEEDED = ["name", "phone", "address", "city", "country"] as const;
const FEWEST_DIGITS = 7;

export type NeededField = (typeof NEEDED)[number];

export function tidy(delivery: Delivery): Delivery {
  const trimmed = (field: DeliveryField) => delivery[field].trim();
  return {
    name: trimmed("name"),
    phone: trimmed("phone"),
    address: trimmed("address"),
    city: trimmed("city"),
    country: trimmed("country"),
    note: trimmed("note"),
  };
}

export function firstMissing(delivery: Delivery): NeededField | null {
  const tidied = tidy(delivery);
  const isMissing = (field: NeededField) =>
    field === "phone"
      ? tidied.phone.replace(/\D/g, "").length < FEWEST_DIGITS
      : tidied[field] === "";
  return NEEDED.find(isMissing) ?? null;
}
