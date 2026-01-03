import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the Turbopack root so Next.js doesn't infer an incorrect workspace root
  // when multiple lockfiles exist on the machine (prevents build/runtime errors
  // like "missing required error components, refreshing...").
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'utfs.io',
        port: '',
        pathname: '/f/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
