import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PHOTO_WIDTHS } from "@/config/photos";
import photoLoader from "./photo-loader";

const PUBLIC = join(process.cwd(), "public");
const LOSSY_WIDTH_OFFSET = 26;
const WIDTH_MASK = 0x3fff;

const photosIn = (folder: string) =>
  readdirSync(join(PUBLIC, folder))
    .filter((file) => file.endsWith(".jpg"))
    .map((file) => `/${folder}/${file}`);

const webpWidth = (path: string) =>
  readFileSync(join(PUBLIC, path)).readUInt16LE(LOSSY_WIDTH_OFFSET) & WIDTH_MASK;

const FULL_WIDTH = Math.max(...PHOTO_WIDTHS);

describe("photo files", () => {
  it.each(photosIn("products"))("%s is sharp at every size", (src) => {
    for (const width of PHOTO_WIDTHS.filter((each) => each < FULL_WIDTH)) {
      expect(webpWidth(photoLoader({ src, width }))).toBe(width);
    }
    expect(webpWidth(photoLoader({ src, width: FULL_WIDTH }))).toBeGreaterThanOrEqual(1500);
  });

  it.each(photosIn("editorial").filter((src) => !src.includes("suit-oxblood")))(
    "%s is sharp enough to fill a screen",
    (src) => {
      for (const width of PHOTO_WIDTHS.filter((each) => each < FULL_WIDTH)) {
        expect(webpWidth(photoLoader({ src, width }))).toBe(width);
      }
      expect(webpWidth(photoLoader({ src, width: FULL_WIDTH }))).toBeGreaterThanOrEqual(2390);
    }
  );
});
