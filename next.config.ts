import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* A portfolio is static. Export it as flat files and it hosts anywhere. */
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
