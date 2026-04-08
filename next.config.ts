import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // TODO: add actual external image domains if needed
    remotePatterns: [],
    formats: ["image/webp", "image/avif"],
  },
  // Allow MDX files
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
};

export default nextConfig;
