import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Link", value: '</llms.txt>; rel="describedby"; type="text/plain"' },
      ],
    }];
  },
  devIndicators: false,
  experimental: { cpus: 2 },
  images: {
    formats: ["image/webp"],
    qualities: [75, 85],
    deviceSizes: [375, 480, 640, 800, 1080, 1280, 1600, 1920],
  },
};
export default nextConfig;
