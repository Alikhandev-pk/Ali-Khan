import type { Metadata } from 'next';

const preview = { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } as const;

/**
 * Indexable, with no limit on snippet length. Search engines need snippet access to quote a page,
 * including in AI answers. Set for every crawler, and again for Googlebot.
 */
export const indexable: Metadata['robots'] = {
  index: true,
  follow: true,
  ...preview,
  googleBot: { index: true, follow: true, ...preview },
};
