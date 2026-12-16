import { type PointerEvent, useRef } from "react";

const FAR = 110;
const FAST = 0.6;

interface Drag {
  from: number;
  at: number;
  moved: number;
}

export function useDragAway(leave: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);

  const letGo = () => {
    drag.current = null;
    panel.current?.removeAttribute("data-dragging");
    panel.current?.style.removeProperty("--drag");
  };

  return {
    panel,
    handleProps: {
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (event.target instanceof Element && event.target.closest("button, a")) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { from: event.clientY, at: event.timeStamp, moved: 0 };
        panel.current?.setAttribute("data-dragging", "");
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        if (!drag.current) return;
        drag.current.moved = Math.max(event.clientY - drag.current.from, 0);
        panel.current?.style.setProperty("--drag", `${drag.current.moved}px`);
      },
      onPointerUp: (event: PointerEvent<HTMLElement>) => {
        if (!drag.current) return;
        const { moved, at } = drag.current;
        const speed = moved / Math.max(event.timeStamp - at, 1);
        letGo();
        if (moved > FAR || (moved > 24 && speed > FAST)) leave();
      },
      onPointerCancel: letGo,
    },
  };
}
