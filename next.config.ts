import type { NextConfig } from "next";
import { DEVICE_SIZES, IMAGE_SIZES } from "./app/lib/imageWidths";

// Fully static: `next build` writes plain files to out/, and Cloudflare serves them as static assets with no Worker
// code, so there's no CPU or daily request limit to hit. The page content almost never changes.
const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Sizes are prebuilt into public/_img by scripts/build-images.ts (no image service at request time)
    loader: "custom",
    loaderFile: "./app/lib/imageLoader.ts",
    imageSizes: IMAGE_SIZES,
    deviceSizes: DEVICE_SIZES,
  },
};

export default nextConfig;
