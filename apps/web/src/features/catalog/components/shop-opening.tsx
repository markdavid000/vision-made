import Image from "next/image";
import type { CategorySlug } from "@/config/routes";
import { motionProps } from "@/lib/motion";
import { catalogCopy } from "../copy";

interface OpeningPhoto {
  src: string;
  focus: string;
}

const PHOTOS: Record<CategorySlug | "shop", OpeningPhoto> = {
  shop: { src: "/editorial/hero-laughing.jpg", focus: "object-[50%_30%]" },
  tracksuits: { src: "/editorial/tracksuit-pink-studio.jpg", focus: "object-[50%_32%]" },
  suits: { src: "/editorial/suit-tan-studio.jpg", focus: "object-[50%_52%]" },
  casual: { src: "/editorial/casual-white-studio.jpg", focus: "object-[50%_62%]" },
  sportswear: { src: "/products/ice-training-set.jpg", focus: "object-[50%_22%]" },
  caps: { src: "/products/trucker-cap-front.jpg", focus: "object-[50%_28%]" },
  beanies: { src: "/editorial/hero-outdoor.jpg", focus: "object-[50%_40%]" },
};

interface ShopOpeningProps {
  active: CategorySlug | null;
}

export function ShopOpening({ active }: ShopOpeningProps) {
  const shown = active ?? "shop";
  const { src, focus } = PHOTOS[shown];
  return (
    <div className="relative h-[54svh] min-h-72 md:h-[62svh]">
      <div className="absolute inset-0 overflow-clip bg-tone" {...motionProps.part("frame")}>
        <div className="absolute inset-0" {...motionProps.part("picture")}>
          <Image
            src={src}
            alt={catalogCopy.openings[shown]}
            fill
            priority
            sizes="(min-width: 48rem) 110vw, 160vw"
            className={`object-cover ${focus}`}
          />
        </div>
      </div>
    </div>
  );
}
