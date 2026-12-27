import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowIcon } from '@/components/Icons';
import Motion from '@/components/Motion';
import { BrowserFrame, External, Footer } from '@/components/Sections';
import SiteHeader from '@/components/SiteHeader';
import StructuredData from '@/components/StructuredData';
import { caseStudies } from '@/content/case-studies';
import { profile, projects, seo } from '@/content/site';
import { indexable } from '@/lib/seo';
import { caseGraph, casePath } from '@/lib/structured-data';

type Props = { params: Promise<{ slug: string }> };

/** Every case study is built ahead of time as static HTML; any other address is a 404. */
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

const find = (slug: string) => {
  const project = projects.find((p) => p.slug === slug);
  const study = caseStudies[slug];
  if (!project || !study) notFound();
  return { project, study };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project, study } = find((await params).slug);
  const url = casePath(project);
  return {
    title: study.title,
    description: study.metaDescription,
    alternates: { canonical: url },
    robots: indexable,
    openGraph: {
      type: 'article',
      url,
      title: study.title,
      description: study.metaDescription,
      siteName: profile.name,
      locale: 'en_US',
      publishedTime: study.published,
      modifiedTime: study.updated,
      authors: [profile.name],
      images: [seo.shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: study.title,
      description: study.metaDescription,
      images: [seo.shareImage.url],
    },
  };
}

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));

export default async function CaseStudyPage({ params }: Props) {
  const { project, study } = find((await params).slug);
  const others = projects.filter((p) => p.slug !== project.slug);
  const home = '/';

  return (
    <Motion>
      <StructuredData data={caseGraph(project)} />
      <div className="progress" aria-hidden="true">
        <span data-anim="progress" />
      </div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader onHome={false} />
      <main id="main">
        <article>
          <header className="panel study-hero">
            <nav aria-label="Breadcrumb" data-anim="hero-fade">
              <ol className="crumbs small">
                <li>
                  <a href={home}>{profile.name}</a>
                </li>
                <li>
                  <a href={`${home}#work`}>Work</a>
                </li>
                <li aria-current="page">{project.title}</li>
              </ol>
            </nav>
            <p className="eyebrow study-hero__cat" data-anim="hero-fade">{project.category}</p>
            <h1 className="h2">
              <span className="line">
                <span className="line__inner" data-anim="hero-line">
                  {project.title} <span className="sr-only">case study</span>
                </span>
              </span>
            </h1>
            <p className="study-hero__lead" data-anim="hero-fade">
              {study.summary}
            </p>
            <div data-anim="hero-fade">
              <External className="btn btn--yellow" href={project.url} label={`— ${project.title}`}>
                Visit live site <ArrowIcon />
              </External>
            </div>
          </header>

          <div className="section wrap study">
            <aside className="study__side" aria-label="Project details" data-anim="heading">
              <dl className="study__facts">
                {study.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="eyebrow">{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="small study__by">
                Written by <a href={`${home}#about`}>{profile.name}</a>, {profile.jobTitle.toLowerCase()} in Peshawar.
                <br />
                Published <time dateTime={study.published}>{formatDate(study.published)}</time>
                {study.updated !== study.published && (
                  <>
                    , updated <time dateTime={study.updated}>{formatDate(study.updated)}</time>
                  </>
                )}
              </p>
            </aside>

            <div className="study__body">
              <div data-anim="heading">
                <BrowserFrame project={project} sizes="(min-width: 1360px) 860px, (min-width: 1024px) 64vw, 92vw" still />
              </div>
              {study.sections.map((s) => (
                <section key={s.heading} data-anim="heading">
                  <h2 className="study__h">{s.heading}</h2>
                  {s.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                  {s.points && (
                    <ul className="case__list">
                      {s.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              <div className="case__links">
                <a className="btn btn--black btn--sm" href={`${home}#contact`}>
                  Talk about a similar project <ArrowIcon />
                </a>
              </div>
              <nav aria-labelledby="more-title">
                <h2 className="eyebrow about__label" id="more-title">
                  More case studies
                </h2>
                <ul className="about__links">
                  {others.map((p) => (
                    <li key={p.slug}>
                      <a className="work__link" href={casePath(p)}>
                        {p.title} <ArrowIcon />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </article>
      </main>
      <Footer onHome={false} />
    </Motion>
  );
}
