import { type ReactNode, ViewTransition } from "react";

interface PiecePhotoProps {
  slug: string;
  children: ReactNode;
}

const GROW = { sheet: "none", default: "piece" };

export function PiecePhoto({ slug, children }: PiecePhotoProps) {
  return (
    <ViewTransition name={`piece-${slug}`} share={GROW} default="none">
      {children}
    </ViewTransition>
  );
}
