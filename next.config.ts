import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Lets you open the dev server from a phone or another device on your Wi-Fi.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
