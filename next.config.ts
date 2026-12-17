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
  // Security canaries: paths scanners probe for. Nothing real lives here; hits are logged (see lib/canary.ts).
  async rewrites() {
    const decoys: Record<string, string> = {
      "/admin": "admin",
      "/admin-chalbi": "admin-chalbi",
      "/wp-login.php": "wp-login",
      "/wp-admin": "wp-login",
      "/phpmyadmin": "phpmyadmin",
      "/.env": "dotenv",
      "/.git/config": "git-config",
      "/backup.sql": "backup-sql",
      "/api/admin/users": "api-admin-users",
    };
    return Object.entries(decoys).map(([source, name]) => ({ source, destination: `/api/canary/${name}` }));
  },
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
