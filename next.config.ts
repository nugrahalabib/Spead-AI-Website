import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';
import { routing } from './src/i18n/routing';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [],
      // Runs after public files and static routes (robots.txt, sitemap.xml, favicon.ico)
      // but before the dynamic [locale] route. A single segment the proxy skips
      // (e.g. /config.js, /.env, /api-docs) that is not a locale would otherwise render
      // [locale] and fail with "Page changed from static to dynamic" (500); serve 404 instead.
      afterFiles: [
        {
          source: `/:segment((?!(?:${routing.locales.join('|')})$)[^/]+)`,
          destination: '/_not-found',
        },
      ],
      fallback: [],
    };
  },
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '8055',
        pathname: '/assets/**',
      },
      {
        protocol: 'https',
        hostname: 'admin.spead.ai',
        pathname: '/assets/**',
      },
    ],
  },
};

export default withNextIntl(nextConfig);


