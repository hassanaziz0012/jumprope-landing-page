// Every width next/image can request: imageSizes followed by deviceSizes in next.config.ts. scripts/build-images.ts
// writes one file per width, so keep this list short.
export const IMAGE_SIZES = [32, 64, 128, 256, 384];
export const DEVICE_SIZES = [640, 828, 1200, 1920];
export const IMAGE_WIDTHS = [...IMAGE_SIZES, ...DEVICE_SIZES];
