import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/products/:slug', destination: '/works', permanent: true },
      { source: '/collections/furniture', destination: '/works', permanent: true },
      { source: '/collections/:slug', destination: '/works', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "studiohamedouattara.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
