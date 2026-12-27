/** The site's permanent address. */
export const productionUrl = 'https://www.itsalikhan.pro';

/** Previous production host. next.config.ts permanently redirects it to `productionUrl`. */
export const legacyHost = 'alikhan-dev.vercel.app';

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;

/**
 * Live address of the site, used for SEO (canonical URL, sitemap, robots.txt, structured data).
 * A leftover NEXT_PUBLIC_SITE_URL naming the old host is ignored, because that host now redirects here.
 */
export const siteUrl = (
  configuredUrl && !configuredUrl.includes(legacyHost) ? configuredUrl : productionUrl
).replace(/\/$/, '');
