import type { ReactNode } from "react";
import { checkoutCopy } from "../copy";

interface ActionBarProps {
  total: string;
  message: string | null;
  children: ReactNode;
}

export const ACTION =
  "flex h-14 w-full cursor-pointer items-center justify-center bg-accent px-4 text-lg font-semibold tracking-tight text-paper transition-colors hover:bg-accent-hot disabled:cursor-default disabled:opacity-40";

export function ActionBar({ total, message, children }: ActionBarProps) {
  return (
    <div
      data-bottom-bar=""
      className="fixed inset-x-0 bottom-0 z-30 border-t bg-background px-4 pt-3 pb-4 md:static md:mt-8 md:border-0 md:p-0"
    >
      <p role="alert" className="font-medium text-accent">
        {message}
      </p>
      <p className="flex items-baseline justify-between pb-3 text-xl font-medium tracking-tight">
        {checkoutCopy.total}
        <span className="text-2xl font-semibold">{total}</span>
      </p>
      {children}
    </div>
  );
}
