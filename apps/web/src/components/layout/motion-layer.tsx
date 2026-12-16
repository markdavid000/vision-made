"use client";

import dynamic from "next/dynamic";

const MotionEffects = dynamic(
  () => import("./motion-effects").then((loaded) => loaded.MotionEffects),
  { ssr: false }
);

export function MotionLayer() {
  return <MotionEffects />;
}
