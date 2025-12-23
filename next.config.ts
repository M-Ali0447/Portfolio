import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
    reactRemoveProperties: process.env.NODE_ENV === 'production',
  },
  
  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 3600, // 1 hour cache
    remotePatterns: [],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    qualities: [75, 90],
  },
  
  // Experimental features for performance
  experimental: {
    optimizePackageImports: ['framer-motion', 'react-icons'],
  },

  // Allow network access from local devices (for mobile testing)
  allowedDevOrigins: ['10.242.217.199'],

  // Production optimizations
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
