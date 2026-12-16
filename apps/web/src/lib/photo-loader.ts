"use client";

import type { ImageLoaderProps } from "next/image";
import { PHOTO_WIDTHS } from "@/config/photos";

const FULL_WIDTH = Math.max(...PHOTO_WIDTHS);

export default function photoLoader({ src, width }: ImageLoaderProps): string {
  const size = width >= FULL_WIDTH ? "full" : width;
  return src.replace(/\.jpg$/, `-${size}.webp`);
}
