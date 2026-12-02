import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Let browsers keep images, sounds and fonts for a week, so repeat visits load instantly
  async headers() {
    return [
      {
        source: "/:all*(webp|png|jpg|jpeg|svg|ico|mp3|mp4|woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
