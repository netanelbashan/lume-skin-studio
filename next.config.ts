import type { NextConfig } from "next";

// אתר סטטי. ב-GitHub Pages הוא יושב תחת /lume-skin-studio, ובמחשב תחת /
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts", deviceSizes: [640, 1080, 1600, 2200], imageSizes: [320] },
};

export default nextConfig;
