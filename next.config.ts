import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  // If you're using next/image anywhere, this prevents export issues:
  images: {
    unoptimized: true,
  },

  // Optional but helpful on static hosting
  trailingSlash: true,
};

export default nextConfig;
