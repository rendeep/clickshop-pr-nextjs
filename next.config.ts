import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  images: { remotePatterns: [
    { protocol: 'https', hostname: 'dummyjson.com' },
    { protocol: 'https', hostname: 'cdn.dummyjson.com' },
    { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
  ] },
};
export default nextConfig;
