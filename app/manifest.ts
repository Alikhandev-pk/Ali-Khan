import type { MetadataRoute } from 'next';
import { profile, seo } from '@/content/site';

/** Served at /manifest.webmanifest. Supplies the large icons used when the site is saved to a phone. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} – ${profile.role}`,
    short_name: profile.name,
    description: seo.description,
    start_url: '/',
    display: 'browser',
    background_color: '#FFFFFF',
    theme_color: '#4F72C8',
    icons: [192, 512].map((n) => ({ src: `/icon-${n}x${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })),
  };
}
