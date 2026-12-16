import { useState } from "react";
import { useOverlay } from "@/hooks/use-overlay";

export function usePhotoViewer(slug: string) {
  const overlay = useOverlay(slug);
  const [viewed, setViewed] = useState(0);
  const [isClose, setIsClose] = useState(false);
  return {
    ...overlay,
    viewed,
    isClose,
    view: (index: number) => {
      setViewed(index);
      setIsClose(false);
      overlay.open();
    },
    toggleClose: () => setIsClose((last) => !last),
  };
}
