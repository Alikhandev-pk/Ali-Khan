import type { MetadataRoute } from 'next';
import { caseStudies } from '@/content/case-studies';
import { profile, projects, seo } from '@/content/site';
import { siteUrl } from '@/lib/site-url';
import { casePath } from '@/lib/structured-data';

/** Served at /sitemap.xml: the homepage (with Ali's photo) and one page per case study. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: seo.updated,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${siteUrl}${profile.portrait.src}`],
    },
    ...projects.map((p) => ({
      url: `${siteUrl}${casePath(p)}`,
      lastModified: caseStudies[p.slug].updated,
      changeFrequency: 'yearly' as const,
      priority: 0.8,
      images: [`${siteUrl}${p.image.src}`],
    })),
  ];
}
