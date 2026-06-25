import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Three.js requires transpiling certain packages */
  transpilePackages: ["three"],
};

export default nextConfig;
