import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export a root-hosted static site. No GitHub Pages repository base path is
  // used; upload the generated `out` directory to the hosting document root.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
