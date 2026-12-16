import type { FormEvent, HTMLInputAutoCompleteAttribute } from "react";
import { checkoutCopy } from "../copy";
import type { NeededField } from "../lib/delivery";
import type { Delivery, DeliveryField } from "../types";
import { ActionBar, ACTION } from "./action-bar";

interface DeliveryFormProps {
  delivery: Delivery;
  missing: NeededField | null;
  total: string;
  onType: (field: DeliveryField, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

interface Field {
  name: DeliveryField;
  type: "text" | "tel";
  autoComplete: HTMLInputAutoCompleteAttribute;
}

const FIELDS: readonly Field[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "phone", type: "tel", autoComplete: "tel" },
  { name: "address", type: "text", autoComplete: "street-address" },
  { name: "city", type: "text", autoComplete: "address-level2" },
  { name: "country", type: "text", autoComplete: "country-name" },
  { name: "note", type: "text", autoComplete: "off" },
];

export function DeliveryForm({ delivery, missing, total, onType, onSubmit }: DeliveryFormProps) {
  return (
    <form noValidate onSubmit={onSubmit}>
      <div className="border-t">
        {FIELDS.map(({ name, type, autoComplete }) => (
          <label
            key={name}
            className="block border-b pt-3 transition-colors focus-within:border-foreground has-aria-invalid:border-accent"
          >
            <span className="block text-muted">{checkoutCopy.fields[name]}</span>
            <input
              name={name}
              type={type}
              autoComplete={autoComplete}
              enterKeyHint={name === "note" ? "done" : "next"}
              value={delivery[name]}
              aria-invalid={missing === name ? true : undefined}
              onChange={(event) => onType(name, event.target.value)}
              className="h-11 w-full bg-transparent text-xl font-medium tracking-tight outline-none"
            />
          </label>
        ))}
      </div>
      <ActionBar total={total} message={missing ? checkoutCopy.missing[missing] : null}>
        <button type="submit" className={ACTION}>
          {checkoutCopy.next}
        </button>
      </ActionBar>
    </form>
  );
}
