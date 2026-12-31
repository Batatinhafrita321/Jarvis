
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Jarvis",
  assetPrefix: "/Jarvis/",
  images: {
    unoptimized: true
  }
};

export default nextConfig;
