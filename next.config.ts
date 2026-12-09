import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: 'standalone',
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion', 'react-icons'],
    inlineCss: true,
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Skip legacy ES polyfills already native in targeted modern browsers (Chrome 111+, Safari 16.4+, Firefox 111+)
      const emptyPolyfillPath = path.resolve(__dirname, 'src/lib/empty-polyfill.js');
      config.resolve.alias = {
        ...config.resolve.alias,
        'next/dist/build/polyfills/polyfill-module': emptyPolyfillPath,
        '../build/polyfills/polyfill-module': emptyPolyfillPath,
      };
    }
    return config;
  },
  async redirects() {
    return [
      {
        source: '/compare/sendpilot',
        destination: '/compare/sendler',
        permanent: true,
      },
    ];
  },
  images: {
    // Serve WebP/AVIF automatically to supporting browsers
    formats: ['image/avif', 'image/webp'],
    // Optimise quality while keeping file sizes small
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
