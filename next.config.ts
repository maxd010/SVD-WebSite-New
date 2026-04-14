import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // 静态导出，SEO 友好
  images: {
    unoptimized: true, // 静态导出时需要
  },
};

export default nextConfig;
