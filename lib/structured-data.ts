import { contact, profile, projects, seo, skills, socials, type Project } from '@/content/site';
import { caseStudies } from '@/content/case-studies';
import { siteUrl } from './site-url';

/**
 * Schema.org nodes. Every page describes the same Person and WebSite under the same `@id`,
 * so search engines can tell that the profile, the projects and the case studies belong to one Ali Khan.
 */
const ids = {
  person: `${siteUrl}/#person`,
  website: `${siteUrl}/#website`,
  profile: `${siteUrl}/#profile`,
};
const ref = (id: string) => ({ '@id': id });

export const casePath = (p: Project) => `/work/${p.slug}`;
const caseUrl = (p: Project) => `${siteUrl}${casePath(p)}`;
const projectId = (p: Project) => `${caseUrl(p)}#project`;

const portrait = {
  '@type': 'ImageObject',
  '@id': `${siteUrl}/#portrait`,
  url: `${siteUrl}${profile.portrait.src}`,
  contentUrl: `${siteUrl}${profile.portrait.src}`,
  width: profile.portrait.width,
  height: profile.portrait.height,
  caption: profile.portrait.alt,
};

const person = {
  '@type': 'Person',
  '@id': ids.person,
  name: profile.name,
  givenName: 'Ali',
  familyName: 'Khan',
  url: `${siteUrl}/`,
  image: portrait,
  jobTitle: profile.jobTitle,
  description: profile.about,
  disambiguatingDescription: 'Full-stack web developer based in Peshawar, Pakistan',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Peshawar',
    addressRegion: 'Khyber Pakhtunkhwa',
    addressCountry: 'PK',
  },
  hasOccupation: {
    '@type': 'Occupation',
    name: profile.jobTitle,
    occupationLocation: { '@type': 'City', name: 'Peshawar' },
  },
  email: contact.email ? `mailto:${contact.email}` : undefined,
  telephone: contact.phone || undefined,
  knowsAbout: skills,
  sameAs: socials.map((s) => s.url).filter((u) => /^https?:\/\//.test(u) && !u.includes('wa.me')),
  mainEntityOfPage: ref(ids.profile),
};

const website = {
  '@type': 'WebSite',
  '@id': ids.website,
  url: `${siteUrl}/`,
  name: profile.name,
  // Used by Google to pick a site name when the plain name is too common
  alternateName: ['Ali Khan – Full-Stack Developer', 'itsalikhan.pro'],
  inLanguage: 'en',
  publisher: ref(ids.person),
};

/** The client website itself, credited to Ali. */
const projectNode = (p: Project) => ({
  '@type': 'WebSite',
  '@id': projectId(p),
  name: p.title,
  url: p.url,
  description: p.description,
  creator: ref(ids.person),
  subjectOf: ref(`${caseUrl(p)}#article`),
});

const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

export const homeGraph = () =>
  graph(
    person,
    website,
    {
      '@type': 'ProfilePage',
      '@id': ids.profile,
      url: `${siteUrl}/`,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en',
      dateModified: seo.updated,
      isPartOf: ref(ids.website),
      mainEntity: ref(ids.person),
      primaryImageOfPage: ref(portrait['@id']),
      mentions: projects.map((p) => ref(projectId(p))),
    },
    ...projects.map(projectNode),
  );

export const caseGraph = (p: Project) => {
  const study = caseStudies[p.slug];
  return graph(
    {
      '@type': 'Article',
      '@id': `${caseUrl(p)}#article`,
      headline: study.title,
      description: study.metaDescription,
      url: caseUrl(p),
      mainEntityOfPage: caseUrl(p),
      image: `${siteUrl}${p.image.src}`,
      datePublished: study.published,
      dateModified: study.updated,
      inLanguage: 'en',
      author: ref(ids.person),
      publisher: ref(ids.person),
      isPartOf: ref(ids.website),
      about: ref(projectId(p)),
    },
    projectNode(p),
    person,
    website,
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: profile.name, item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: p.title, item: caseUrl(p) },
      ],
    },
  );
};
