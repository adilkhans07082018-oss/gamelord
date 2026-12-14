import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/',
          has: [{ type: 'query', key: 'page' }],
          destination: '/browse',
        },
        {
          source: '/',
          has: [{ type: 'query', key: 'category' }],
          destination: '/browse',
        },
        {
          source: '/',
          has: [{ type: 'query', key: 'q' }],
          destination: '/browse',
        },
      ],
    };
  },
  async headers() {
    return [
      {
        source: '/browse',
        headers: [
          {
            key: 'CDN-Cache-Control',
            value: 'public, s-maxage=600, stale-while-revalidate=86400',
          },
          {
            key: 'Vercel-CDN-Cache-Control',
            value: 'public, s-maxage=600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/games/:path*',
        headers: [
          {
            key: 'CDN-Cache-Control',
            value: 'public, s-maxage=3600, stale-while-revalidate=86400',
          },
          {
            key: 'Vercel-CDN-Cache-Control',
            value: 'public, s-maxage=3600, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
