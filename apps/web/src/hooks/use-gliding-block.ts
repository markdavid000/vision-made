import { type FocusEvent, type PointerEvent, useState } from "react";

interface Block {
  shown: boolean;
  gliding: boolean;
  left: number;
  top: number;
  width: number;
  height: number;
}

const HIDDEN: Block = { shown: false, gliding: false, left: 0, top: 0, width: 0, height: 0 };

export function useGlidingBlock() {
  const [block, setBlock] = useState(HIDDEN);

  const cover = (target: HTMLElement) =>
    setBlock((last) => ({
      shown: true,
      gliding: last.shown,
      left: target.offsetLeft,
      top: target.offsetTop,
      width: target.offsetWidth,
      height: target.offsetHeight,
    }));
  const hide = () => setBlock((last) => ({ ...last, shown: false }));

  return {
    block,
    listProps: { onPointerLeave: hide, onBlur: hide },
    itemProps: {
      onPointerEnter: (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType !== "touch") cover(event.currentTarget);
      },
      onFocus: (event: FocusEvent<HTMLElement>) => {
        if (event.target.matches(":focus-visible")) cover(event.currentTarget);
      },
    },
  };
}
