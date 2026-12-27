import type { NextConfig } from 'next';
import { legacyHost, productionUrl } from './lib/site-url';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // HD: 90 for photos, 92 for project screenshots (small UI text stays sharp), 95 for Ali's portrait.
    qualities: [75, 90, 92, 95],
  },
  redirects() {
    return [
      {
        // Old domain → new domain (308). Two paths keep answering on the old host: Google's
        // verification file, so the old Search Console property stays verified, and /api/,
        // so the contact form still works in tabs opened before the move.
        source: '/:path((?!google4b057c22fdaaadd4\\.html$|api/).*)',
        has: [{ type: 'host', value: legacyHost.replaceAll('.', '\\.') }],
        destination: `${productionUrl}/:path`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
