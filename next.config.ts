import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        // Wildcard so tours added via the "cover image URL" field (any HTTPS host)
        // render correctly, not just the seeded Unsplash images.
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
