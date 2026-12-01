import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/work/monsoon-dhamaka-gyandhara",
        destination: "/ai-ad-films",
        permanent: true,
      },
      {
        source: "/work/better-nutrition-atta-ad",
        destination: "/ai-ad-films",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
