import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The portfolio is a static site published to GitHub Pages, so the whole app
  // is prerendered to ./out instead of running a Next server.
  output: "export",
  // GitHub Pages serves /path/ style URLs from path/index.html.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
