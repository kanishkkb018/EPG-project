/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  env: {
    UPSTOX_BEARER_TOKEN: process.env.UPSTOX_BEARER_TOKEN,
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.json$/,
      type: 'json',
    });
    return config;
  },
  experimental: {
    serverActions: true, // if using server actions
  },
};

module.exports = nextConfig;
