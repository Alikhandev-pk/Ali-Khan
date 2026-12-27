import Image from 'next/image';
import {
  contact,
  experience,
  extraServices,
  faqs,
  marquee,
  navLinks,
  process,
  profile,
  projects,
  services,
  skills,
  socials,
  testimonials,
  whatsappLink,
  type Img,
  type Project,
} from '@/content/site';
import { casePath } from '@/lib/structured-data';
import ContactForm from './ContactForm';
import { ArrowIcon, WhatsAppIcon, socialIcons } from './Icons';

const activeSocials = socials.filter((s) => /^https?:\/\//.test(s.url));
const domainOf = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '');
const pad = (n: number) => String(n).padStart(2, '0');

/** Photo that fills its frame. `parallax` adds an oversized inner layer GSAP can move on desktop. */
function Photo({ image, sizes, parallax = false }: { image: Img; sizes: string; parallax?: boolean }) {
  const img = <Image src={image.src} alt={image.alt} fill sizes={sizes} quality={90} className="media__img" />;
  return parallax ? (
    <div className="media__parallax" data-parallax>
      {img}
    </div>
  ) : (
    img
  );
}

function SectionHead({ id, title, note, label }: { id: string; title: string; note: string; label?: string }) {
  return (
    <div className="section__head">
      <h2 className="h2" id={id} data-split>
        {title}
      </h2>
      <p className="small section__note" data-anim="heading">
        {label && <strong className="tag tag--yellow">{label}</strong>} {note}
      </p>
    </div>
  );
}

export function External({ href, className, children, label }: { href: string; className: string; children: React.ReactNode; label?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only">
        {label ? ` ${label}` : ''} (opens in a new tab)
      </span>
    </a>
  );
}

/* ---------------------------------- Hero ---------------------------------- */
export function Hero() {
  return (
    <section className="hero panel" id="home" aria-labelledby="hero-title">
      <div className="hero__grid">
        <h1 className="hero__title" id="hero-title">
          <span className="sr-only">{profile.name}, </span>
          {profile.heroTitle.map((line) => (
            <span className="line" key={line}>
              <span className="line__inner" data-anim="hero-line">
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="hero__intro">
          <p className="eyebrow" data-anim="hero-fade">
            {profile.greeting}
          </p>
          <p className="hero__lead" data-anim="hero-fade">
            {profile.intro}
          </p>
          <div className="hero__actions" data-anim="hero-fade">
            <a className="btn btn--yellow" href="#work">
              View My Work <ArrowIcon />
            </a>
            <External className="btn btn--ghost" href={whatsappLink(`Hi Ali, I'd like to talk about a project.`)}>
              <WhatsAppIcon /> WhatsApp Me
            </External>
          </div>
        </div>

        <div className="hero__portrait" data-anim="hero-portrait">
          <div className="hero__frame">
            <Image
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              fill
              preload
              quality={95}
              sizes="(min-width: 1024px) 36vw, (min-width: 681px) 520px, 92vw"
            />
          </div>
          <RingBadge />
        </div>

        <div className="hero__social" data-anim="hero-fade">
          {activeSocials.length > 0 && (
            <ul className="socials">
              {activeSocials.map((s) => {
                const Icon = socialIcons[s.label];
                return (
                  <li key={s.label}>
                    <a className="social" href={s.url} target="_blank" rel="me noopener noreferrer" data-magnetic>
                      <Icon />
                      <span className="sr-only">{s.label} (opens in a new tab)</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <p className="hero__statement" aria-label={profile.heroStatement.join(' ')}>
          {profile.heroStatement.map((line) => (
            <span className="line" key={line} aria-hidden="true">
              <span className="line__inner" data-anim="hero-line">
                {line}
              </span>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/** Spinning circular label on the hero portrait (decorative; the same facts are in the H1 and intro). */
function RingBadge() {
  const text = 'Full-Stack Developer • Peshawar • Web & Software • ';
  return (
    <div className="ring" aria-hidden="true">
      <svg className="ring__text" viewBox="0 0 200 200" data-anim="ring">
        <defs>
          <path id="ring-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#ring-path" textLength="488">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="ring__core">
        <ArrowIcon />
      </span>
    </div>
  );
}

/* --------------------------------- Marquee -------------------------------- */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {marquee.map((m) => (
        <li key={m}>
          {m}
          <span className="marquee__star" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-wrap">
      <div className="marquee">
        <div className="marquee__track" data-anim="marquee">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- Work ---------------------------------- */
/** Project screenshot in a browser window. `still` turns off the hover scroll. */
export function BrowserFrame({ project: p, sizes, still = false }: { project: Project; sizes: string; still?: boolean }) {
  return (
    <div className="browser">
      <div className="browser__bar" aria-hidden="true">
        <span className="browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser__url">{domainOf(p.url)}</span>
      </div>
      <div className={`browser__view${p.image.scroll && !still ? ' is-scroll' : ''}`}>
        <Image src={p.image.src} alt={p.image.alt} fill quality={92} sizes={sizes} className="browser__img" />
      </div>
    </div>
  );
}

function CaseStudy({ project: p, index }: { project: Project; index: number }) {
  return (
    <article className="case" data-anim="project">
      <div className="case__media" data-anim="media" data-tilt>
        <BrowserFrame project={p} sizes="(min-width: 1360px) 760px, (min-width: 1024px) 56vw, 92vw" />
        {p.image.scroll && (
          <span className="case__hint" aria-hidden="true">
            Hover to scroll
          </span>
        )}
      </div>

      <div className="case__text" data-anim="project-text">
        <span className="case__num" aria-hidden="true" data-anim="num">
          {pad(index + 1)}
        </span>
        <p className="eyebrow case__cat">{p.category}</p>
        <h3 className="case__title">{p.title}</h3>
        <p className="case__desc">{p.description}</p>
        <ul className="case__list">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className="case__links">
          <External className="btn btn--black btn--sm" href={p.url} label={`— ${p.title}`}>
            Visit live site <ArrowIcon />
          </External>
          <a className="work__link" href={casePath(p)}>
            <span>
              Read <span className="sr-only">the {p.title} </span>case study
            </span>{' '}
            <ArrowIcon />
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section className="section wrap works" id="work" aria-labelledby="work-title">
      <SectionHead
        id="work-title"
        title="Selected Work"
        note="Real projects for real businesses, designed and built by me."
      />
      <div className="cases">
        {projects.map((p, i) => (
          <CaseStudy project={p} index={i} key={p.title} />
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- Services -------------------------------- */
export function Services() {
  return (
    <section className="section wrap" id="services" aria-labelledby="services-title">
      <SectionHead
        id="services-title"
        title="What I Build"
        note="Websites, online stores and custom software for growing businesses."
      />
      <div className="services" data-anim="cards">
        {services.map((s, i) => (
          <article className="service" key={s.title} data-anim-item>
            <div className={`media ${i === 1 ? 'media--tall' : 'media--land'}`}>
              <Photo image={s.image} sizes="(min-width: 1440px) 440px, (min-width: 681px) 31vw, 92vw" />
              <span className="service__num" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <a className="media__cta" href="#contact">
                Ask about this <span className="sr-only">: {s.title}</span>
                <ArrowIcon />
              </a>
            </div>
            <h3 className="h3">{s.title}</h3>
            <p className="small">{s.description}</p>
            <ul className="service__list">
              {s.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {extraServices.length > 0 && (
        <div className="extras" data-anim="heading">
          <h3 className="eyebrow">Also available</h3>
          <ul className="tags tags--dark">
            {extraServices.map((s) => (
              <li className="tag" key={s}>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/* ---------------------------------- About --------------------------------- */
const values = [
  { word: 'Mobile', note: 'Built for how customers browse' },
  { word: 'Fast', note: 'Pages that load in a blink' },
  { word: 'Clear', note: 'Fixed prices, mockups first' },
  { word: 'Supported', note: 'Help on WhatsApp after launch' },
];

export function About() {
  return (
    <section className="section wrap" id="about" aria-labelledby="about-title">
      <div className="about">
        <div>
          <h2 className="h2 about__title" id="about-title" data-split>
            About Me
          </h2>
          <div className="about__photo" data-anim="heading">
            <Image
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              fill
              quality={95}
              sizes="(min-width: 1024px) 420px, (min-width: 681px) 360px, 92vw"
            />
          </div>
        </div>
        <div className="about__body">
          <p className="about__lead" data-anim="words">
            {profile.about}
          </p>
          <h3 className="eyebrow about__label">What I’ve worked on</h3>
          <ul className="about__work" data-anim="cards">
            {experience.map((e) => {
              const project = projects.find((p) => p.slug === e.project);
              return (
                <li key={e.title} data-anim-item>
                  <strong>{e.title}</strong>
                  <span>
                    {e.text}
                    {project && (
                      <>
                        {' '}
                        <a href={casePath(project)}>Read the {project.title} case study</a>
                      </>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
          <h3 className="eyebrow about__label">How I approach a build</h3>
          <p className="small about__note">{profile.approach}</p>
          <h3 className="eyebrow about__label">Find me online</h3>
          <p className="small about__note">Explore my public repositories and contributions on GitHub.</p>
          <ul className="about__links">
            <li>
              <External className="work__link" href={profile.github}>
                Ali Khan on GitHub <ArrowIcon />
              </External>
            </li>
          </ul>
          {skills.length > 0 && (
            <>
              <h3 className="eyebrow about__label">Skills &amp; focus</h3>
              <ul className="tags tags--dark">
                {skills.map((s) => (
                  <li className="tag" key={s}>
                    {s}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      <ul className="values" data-anim="cards" aria-label="How I work">
        {values.map((v) => (
          <li key={v.word} data-anim-item>
            <span className="values__word">{v.word}</span>
            <span className="small">{v.note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* --------------------------------- Process -------------------------------- */
export function Process() {
  return (
    <section className="section panel process-panel" data-anim="panel" aria-labelledby="process-title">
      <SectionHead
        id="process-title"
        title="How I Work"
        note="Fixed price, design first, support after launch."
      />
      <div className="process__track" aria-hidden="true">
        <span data-anim="track" />
      </div>
      <ol className="process" data-anim="cards">
        {process.map((step, i) => (
          <li className="step" key={step.title} data-anim-item>
            <div className="media media--land">
              <Photo image={step.image} sizes="(min-width: 1024px) 23vw, (min-width: 681px) 46vw, 92vw" />
            </div>
            <h3 className="h3">
              {i + 1}. {step.title}
            </h3>
            <p className="small">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------ Testimonials ------------------------------ */
/** Renders nothing until real testimonials are added in content/site.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="section wrap" aria-labelledby="testimonials-title">
      <SectionHead id="testimonials-title" title="Testimonials" note="Kind words from people I’ve worked with." />
      <ul className="quotes" data-anim="cards">
        {testimonials.map((t) => (
          <li className="quote" key={t.name} data-anim-item>
            <p>“{t.quote}”</p>
            <div className="quote__who">
              <span className="avatar" aria-hidden="true">
                {t.name.charAt(0)}
              </span>
              <span>
                <strong>{t.name}</strong>
                <span className="small">{t.role}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ----------------------------------- FAQ ---------------------------------- */
export function Faq() {
  return (
    <section className="section wrap" id="faq" aria-labelledby="faq-title">
      <SectionHead id="faq-title" title="Common Questions" note="Straight answers about my work, prices and support." />
      <div className="faq" data-anim="cards">
        {faqs.map((f, i) => (
          <details key={f.question} open={i === 0} data-anim-item>
            <summary>
              <h3>{f.question}</h3>
            </summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------- Contact -------------------------------- */
export function Contact({ formEnabled }: { formEnabled: boolean }) {
  const channels = [
    { label: 'WhatsApp', value: contact.whatsappLabel, href: whatsappLink(), external: true },
    { label: 'Call', value: contact.phoneLabel, href: `tel:${contact.phone}`, external: false },
    { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, external: false },
  ].filter((c) => c.value);

  return (
    <section className="section wrap contact" id="contact" aria-labelledby="contact-title">
      <h2 className="contact__title" id="contact-title">
        <span className="line">
          <span className="line__inner" data-anim="contact-line">
            Have a Project?
          </span>
        </span>{' '}
        <span className="line line--right">
          <span className="line__inner" data-anim="contact-line">
            Let’s Talk
          </span>
        </span>
      </h2>
      <div className="contact__middle">
        <a
          className="round round--xl"
          href={whatsappLink(`Hi Ali, I'd like to talk about a project.`)}
          target="_blank"
          rel="noopener noreferrer"
          data-anim="contact-button"
          data-magnetic
        >
          Hire Me <ArrowIcon />
          <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
        </a>
        <div className="contact__note" data-anim="contact-fade">
          <div className="contact__me">
            <span className="contact__avatar">
              <Image src={profile.portrait.src} alt={`Portrait of ${profile.name}`} fill quality={90} sizes="120px" />
            </span>
            <p className="small">
              <strong>{profile.name}</strong>
              <span>{profile.jobTitle}</span>
            </p>
          </div>
          <p className="small">Tell me about your idea — the consultation is free and the price is fixed.</p>
        </div>
      </div>
      <div className="contact__body">
        <ul className="channels" aria-label="Contact details" data-anim="cards">
          {channels.map((c) => (
            <li key={c.label} data-anim-item>
              <span className="eyebrow">{c.label}</span>
              {c.external ? (
                <External className="channels__value" href={c.href} label={`— ${c.label}`}>
                  {c.value}
                </External>
              ) : (
                <a className="channels__value" href={c.href}>
                  {c.value}
                </a>
              )}
            </li>
          ))}
          {contact.location && (
            <li data-anim-item>
              <span className="eyebrow">Based in</span>
              <span className="channels__value channels__value--plain">{contact.location}</span>
              {contact.hours && <span className="small">{contact.hours}</span>}
            </li>
          )}
        </ul>
        <ContactForm enabled={formEnabled} whatsapp={contact.whatsapp} />
      </div>
    </section>
  );
}

/* --------------------------------- Footer --------------------------------- */
/** `onHome` is false on case study pages, where section links must lead back to the homepage. */
export function Footer({ onHome = true }: { onHome?: boolean }) {
  const base = onHome ? '' : '/';
  return (
    <footer className="footer panel" data-anim="panel">
      <div className="footer__grid">
        <div>
          <p className="eyebrow">Start a project</p>
          <p className="footer__big">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              {contact.whatsappLabel}
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </a>
          </p>
          {contact.email && (
            <p className="footer__mail">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          )}
        </div>
        <nav aria-label="Footer">
          <h2 className="eyebrow">Quick links</h2>
          <ul className="footer__list">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={`${base}${l.href}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {activeSocials.length > 0 && (
          <div>
            <h2 className="eyebrow">Follow</h2>
            <ul className="footer__list">
              {activeSocials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="me noopener noreferrer">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {contact.location && (
          <div>
            <h2 className="eyebrow">Based in</h2>
            <p className="footer__list">
              {contact.location}
              {contact.hours && <span className="small">{contact.hours}</span>}
            </p>
          </div>
        )}
      </div>
      <div className="footer__bottom">
        <a className="logo logo--xl" href={onHome ? '#home' : '/'} aria-label={`${profile.name}, ${onHome ? 'back to top' : 'home page'}`} data-anim="footer-name">
          {profile.name.toUpperCase()}
          <span className="dot">.</span>
        </a>
        <p className="small">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
