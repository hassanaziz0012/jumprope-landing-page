import type { ImageLoaderProps } from "next/image";
import { IMAGE_WIDTHS } from "./imageWidths";

const BUILT = /\.(png|jpe?g|webp)$/i;

// next/image loader (next.config.ts). Local PNG/JPEG/WebP images point at the WebP sizes prebuilt by
// scripts/build-images.ts. Anything else (SVG, remote URLs) loads from its own URL unchanged.
export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (!src.startsWith("/") || src.startsWith("//") || src.startsWith("/_next/") || !BUILT.test(src)) return src;
  const w = IMAGE_WIDTHS.find((x) => x >= width) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `/_img${src.replace(BUILT, "")}-${w}.webp`;
}
