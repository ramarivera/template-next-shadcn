import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Allow builds to continue even if font optimization fails
    fontLoaders: [
      { loader: '@next/font/google', options: { subsets: ['latin'] } },
    ],
  },
};

export default nextConfig;
