import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  basePath: "/archi",
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
