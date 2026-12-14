import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: { serverActions: { bodySizeLimit: '6mb' } }, // bank receipts up to 5 MB
  images: { remotePatterns: [{ protocol: 'https', hostname: 'i.ytimg.com', pathname: '/vi/**' }] }, // YouTube thumbnails, resized for each screen
  // Courses were renamed to workshops; keep old links working.
  redirects: async () => [{ source: '/courses/:path*', destination: '/workshops/:path*', permanent: true }],
};

export default nextConfig;
