import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // All photography is served locally from public/images (see ASSETS.md),
    // so no remote image hosts are allowed.
    qualities: [70, 80],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
