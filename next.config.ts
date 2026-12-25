import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    '*.run.app',
    'ais-dev-izol3je7zpnovyqlh5z3xw-1047210713829.asia-northeast1.run.app',
    'ais-pre-izol3je7zpnovyqlh5z3xw-1047210713829.asia-northeast1.run.app',
  ],
  agentRules: false,
};

export default nextConfig;
