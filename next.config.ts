import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ['lucide-react'],
    inlineCss: true,
  },

  // Empty turbopack config to silence the warning
  turbopack: {},
};

export default nextConfig;
