import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/robonova', destination: '/system', permanent: true },
      { source: '/meet-robonova', destination: '/architecture', permanent: true },
    ];
  },
};
export default nextConfig;
