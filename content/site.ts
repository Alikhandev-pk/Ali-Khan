/**
 * All of the site's text, images and links live in this one file.
 * Edit the values below and the page updates everywhere.
 *
 * Images live in /public/images. Give every image accurate `width`/`height`
 * (its real pixel size) and descriptive `alt` text.
 */

export type Img = { src: string; alt: string; width: number; height: number };

export type Project = {
  /** Address of the case study page, /work/<slug>. Its text is in content/case-studies.ts. */
  slug: string;
  title: string;
  /** Short line under the title, e.g. the kind of business. */
  category: string;
  description: string;
  /** What was built — 3 short points. */
  highlights: string[];
  /**
   * Screenshot. A tall full-page capture (`scroll: true`) slowly scrolls on hover;
   * a normal screenshot just shows its top.
   */
  image: Img & { scroll?: boolean };
  /** Live website. */
  url: string;
};

export type Testimonial = { quote: string; name: string; role: string };

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const profile = {
  name: 'Ali Khan',
  role: 'Full-Stack Developer',
  /** Used as `jobTitle` in the structured data. */
  jobTitle: 'Full-Stack Developer',
  /** Hero headline lines; with the name before them the H1 reads “Ali Khan, Full-Stack Developer”. */
  heroTitle: ['Full-Stack', 'Developer'],
  heroStatement: ['Websites', 'That Grow', 'Business'],
  greeting: 'Hi, I’m Ali Khan',
  intro: 'I build e-commerce stores, ERP systems and POS software that help businesses sell more.',
  about:
    'I’m Ali Khan, a full-stack developer in Peshawar, Pakistan. I build e-commerce websites, ERP systems and POS software, and help clinics, schools, shops, consultancies and showrooms with fast, mobile-first websites that turn visitors into calls, WhatsApp chats and walk-ins.',
  /** How Ali works, in his own words. Shown under the About text. */
  approach:
    'I start with the business workflow and map it to the screens people use every day. I build the admin tools alongside the customer-facing pages, so a business can manage its own products, orders and content.',
  /** Public GitHub profile — linked in About, the hero/footer social links and the structured data. */
  github: 'https://github.com/Alikhandev-pk',
  /** Official photo: hero arch, About Me and the Contact section. */
  portrait: {
    src: '/images/ali-khan-web-developer-peshawar.jpg',
    alt: 'Ali Khan, full-stack developer in Peshawar, in a dark blazer and white shirt',
    width: 1122,
    height: 1402,
  } satisfies Img,
};

/* ------------------------------------------------------------------ */
/* SEO — homepage title, description and social-share image            */
/* ------------------------------------------------------------------ */

export const seo = {
  title: 'Ali Khan | Full-Stack Web Developer in Peshawar, Pakistan',
  description:
    'Ali Khan is a full-stack web developer in Peshawar, Pakistan. He builds online stores, business websites, ERP and POS software. See his work and get in touch.',
  /** Date of the last real change to the homepage text (sitemap and structured data). */
  updated: '2026-12-27',
  shareImage: { url: '/og-image.png', width: 1200, height: 630, alt: 'Ali Khan, full-stack developer in Peshawar' },
};

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const services: { title: string; description: string; includes: string[]; image: Img }[] = [
  {
    title: 'Business Websites',
    description: 'Fast, mobile-first sites that build trust and turn visitors into enquiries.',
    includes: ['Up to 5 pages + enquiry form', 'WhatsApp button & Google Maps', 'Basic SEO setup'],
    image: { src: '/images/photos/service-websites.webp', alt: 'Two developers working at computers in a bright office', width: 2400, height: 1600 },
  },
  {
    title: 'Online Stores & Catalogues',
    description: 'Stores and catalogues with brands, prices, checkout and WhatsApp ordering.',
    includes: ['Categories & brand filters', '“Ask on WhatsApp” on every item', 'Swipeable mobile layout'],
    image: { src: '/images/photos/service-frontend.webp', alt: 'A website design shown on a desktop monitor, a tablet and a phone', width: 2400, height: 3000 },
  },
  {
    title: 'Web Apps & Software',
    description: 'Custom software for how your business runs — portals, dashboards, ERP and POS.',
    includes: ['Booking systems & portals', 'Admin panels & dashboards', 'POS & ERP software'],
    image: { src: '/images/photos/service-optimization.webp', alt: 'Laptop showing an analytics dashboard with charts', width: 2400, height: 1589 },
  },
];

/** Smaller services shown as tags under the main three. */
export const extraServices: string[] = [
  'Google Business Profile',
  'WhatsApp Business setup',
  'Facebook & Instagram setup',
  'SEO',
  'Hosting & monthly care',
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  /** Empty = no email shown anywhere. */
  email: 'alikhan.dev01@gmail.com',
  /** Digits only, with country code — used for wa.me links. */
  whatsapp: '923340998222',
  whatsappLabel: '+92 334 0998222',
  phone: '+923195411216',
  phoneLabel: '+92 319 5411216',
  location: 'Peshawar, Pakistan',
  hours: 'Mon–Sat, 10 AM – 7 PM',
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export type SocialLabel = 'WhatsApp' | 'Instagram' | 'Facebook' | 'GitHub' | 'LinkedIn';

/** Only links with a URL are shown. Empty ones are hidden automatically. */
export const socials: { label: SocialLabel; url: string }[] = [
  { label: 'WhatsApp', url: whatsappLink() },
  { label: 'Instagram', url: 'https://www.instagram.com/alikhan_developer/' },
  { label: 'Facebook', url: 'https://www.facebook.com/iamalikhan.dev' },
  { label: 'GitHub', url: profile.github },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ali-khan-78a994382/' },
];

/** First-hand experience, shown in About Me. `project` links to that project's case study. */
export const experience: { title: string; text: string; project?: string }[] = [
  {
    title: 'E-commerce',
    text: 'For Zindabad Electronics in Peshawar, I built the storefront, product catalogue, checkout and the admin side used to manage orders.',
    project: 'zindabad-electronics',
  },
  {
    title: 'Corporate websites',
    text: 'For Siccotel, a smartphone distributor in Karachi, I built a multi-page site with a clickable regional map, a news section and a content admin panel.',
    project: 'siccotel',
  },
  {
    title: 'Service businesses',
    text: 'For Visa Consultancy Experts in Peshawar and Mardan, I built a study-abroad site with programme search, session booking and WhatsApp contact.',
    project: 'visa-consultancy-experts',
  },
  {
    title: 'POS software',
    text: 'I’m currently developing a pharmacy point-of-sale system with React, Express and MySQL, starting with user management and role-based permissions.',
  },
];

/** Questions clients ask. Keep every answer true and specific. */
export const faqs: { question: string; answer: string }[] = [
  {
    question: 'Who is Ali Khan?',
    answer:
      'I’m a full-stack developer based in Peshawar, Pakistan. I build e-commerce stores, business websites, ERP systems and POS software. My published client work includes Siccotel, Visa Consultancy Experts and Zindabad Electronics.',
  },
  {
    question: 'Do you only work with businesses in Peshawar?',
    answer:
      'No. I’m based in Peshawar, but Siccotel, for example, is in Karachi. We can talk over WhatsApp, phone or email wherever you are.',
  },
  {
    question: 'How much does a website cost?',
    answer:
      'It depends on what you need, so I don’t publish a price list. We start with a free consultation, and then you get a fixed price before any work begins.',
  },
  {
    question: 'Will I see the design before you build it?',
    answer: 'Yes. You see and approve mockups before I write any code.',
  },
  {
    question: 'Can I update products and content myself?',
    answer:
      'Yes, if an admin panel is part of your project. I built order management for the Zindabad Electronics store and a content admin panel for the Siccotel website.',
  },
  {
    question: 'Which technologies do you use?',
    answer:
      'Mostly React, Next.js and TypeScript for the parts people see, and Node.js with MySQL behind them. I choose the stack to fit the project: Siccotel uses Next.js with MySQL, while Visa Consultancy Experts is a React app.',
  },
  {
    question: 'Do you build ERP and POS systems too?',
    answer:
      'Yes. I’m currently developing a pharmacy point-of-sale system. The case studies on this site cover websites and online stores, so if you need business software, message me and we can talk through how your business works.',
  },
  {
    question: 'What happens after my website goes live?',
    answer:
      'I handle the launch and Google setup, and you can reach me on WhatsApp for support afterwards. Hosting and monthly care are available if you want me to keep looking after the site.',
  },
];

/** Scrolling ticker under the hero. */
export const marquee: string[] = ['E-commerce', 'ERP Systems', 'POS Software', 'Web Apps', 'Business Websites', 'SEO'];

/** Shown as tags in About Me. */
export const skills: string[] = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'MySQL',
  'Responsive Design',
  'E-commerce',
  'SEO',
  'Web Apps',
  'ERP Systems',
  'POS Software',
];

/* ------------------------------------------------------------------ */
/* Work — real client projects                                         */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    slug: 'siccotel',
    title: 'Siccotel',
    category: 'Smartphone distribution, manufacturing & retail · Karachi',
    description:
      'Corporate website for one of Pakistan’s largest smartphone distributors, bringing its distribution, assembly and retail businesses together in one place.',
    highlights: [
      'Interactive regional map of the nationwide network',
      'Sections for services, assembly, brand partners and news',
      'Clear enquiry routes for dealers, brands and customers',
    ],
    image: {
      src: '/images/work/siccotel-full-page.webp',
      alt: 'Full home page of the Siccotel website, headed “Connecting Pakistan. Powering Possibility.”',
      width: 1440,
      height: 7860,
      scroll: true,
    },
    url: 'https://siccotel.com',
  },
  {
    slug: 'visa-consultancy-experts',
    title: 'Visa Consultancy Experts',
    category: 'Study visa & immigration consultancy · Peshawar & Mardan',
    description: 'A trust-first website that turns study-abroad searches into booked consultations.',
    highlights: [
      'Study destinations in 7 countries — UK, Canada, Germany & more',
      'Booking, WhatsApp advisor and enquiry form',
      'Mobile-first build with SEO setup',
    ],
    image: {
      src: '/images/work/visa-consultancy-full-page.webp',
      alt: 'Full home page of the Visa Consultancy Experts website, headed “Pioneering Your Route To World-Class Universities”',
      width: 1440,
      height: 6241,
      scroll: true,
    },
    url: 'https://visa-consultancy.com',
  },
  {
    slug: 'zindabad-electronics',
    title: 'Zindabad Electronics',
    category: 'Electric bikes, batteries & solar store · Peshawar',
    description:
      'E-commerce store for electric bikes, batteries and solar products. I built the storefront, product catalogue, checkout and admin order workflows.',
    highlights: [
      'Storefront & catalogue with brand filters — EVEE, KNOX, PureVolt & more',
      'Cart and checkout, with WhatsApp contact across the store',
      'Admin order workflows for the store team',
    ],
    image: {
      src: '/images/work/zindabad-electronics-full-page.webp',
      alt: 'Full home page of the Zindabad Electronics website, headed “Move smarter. Ride electric.”',
      width: 1440,
      height: 5203,
      scroll: true,
    },
    url: 'https://zindabadelectronics.com/',
  },
];

/** Hidden until real, permission-given testimonials are added here. */
export const testimonials: Testimonial[] = [];

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export const process: { title: string; description: string; image: Img }[] = [
  {
    title: 'Free Consultation',
    description: 'We talk through your needs and you get a fixed price.',
    image: { src: '/images/photos/process-discover.webp', alt: 'Hand pinning a user-flow diagram to a wall', width: 2400, height: 1600 },
  },
  {
    title: 'Design',
    description: 'You see and approve mockups before any code.',
    image: { src: '/images/photos/process-plan.webp', alt: 'Hand-drawn website wireframes', width: 2400, height: 1600 },
  },
  {
    title: 'Build',
    description: 'Built, connected and tested on real phones.',
    image: { src: '/images/photos/process-develop.webp', alt: 'Laptop showing code beside a small plant', width: 2400, height: 1350 },
  },
  {
    title: 'Launch & Support',
    description: 'Go-live, Google setup and ongoing support.',
    image: { src: '/images/photos/process-launch.webp', alt: 'Phone home screen full of app icons', width: 2400, height: 1600 },
  },
];

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];
