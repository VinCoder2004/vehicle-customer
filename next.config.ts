import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/webp"],
    localPatterns: [{ pathname: "/vehicles/**" }],
  },
};

export default nextConfig;
