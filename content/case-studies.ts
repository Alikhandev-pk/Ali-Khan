/**
 * Long-form case studies, one per project in content/site.ts, shown at /work/<slug>.
 *
 * Only write what can be checked against the live site, the source code or first-hand
 * knowledge. No traffic, sales or ranking figures unless the client has shared them.
 */

export type CaseStudyContent = {
  /** Page title (the site name is added automatically) and meta description. */
  title: string;
  metaDescription: string;
  /** Opening paragraph: what it is, who it is for and what Ali did. */
  summary: string;
  facts: { label: string; value: string }[];
  sections: { heading: string; paragraphs: string[]; points?: string[] }[];
  /** ISO dates. Change `updated` only when the text really changes. */
  published: string;
  updated: string;
};

export const caseStudies: Record<string, CaseStudyContent> = {
  siccotel: {
    title: 'Siccotel Corporate Website Case Study',
    metaDescription:
      'How Ali Khan built the Siccotel website with Next.js: a clickable regional map, separate enquiry routes and a content admin panel for a Karachi smartphone distributor.',
    summary:
      'Siccotel distributes, assembles and retails smartphones in Pakistan. I designed and built its corporate website, which explains three connected businesses to three different audiences: dealers, device brands and customers.',
    facts: [
      { label: 'Client', value: 'Siccotel, Karachi' },
      { label: 'Type', value: 'Corporate website' },
      { label: 'My role', value: 'Design and full-stack development' },
      { label: 'Built with', value: 'Next.js, React, TypeScript, Tailwind CSS, GSAP, MySQL' },
    ],
    sections: [
      {
        heading: 'The problem: one company, three audiences',
        paragraphs: [
          'A phone brand looking for a distributor, a shop owner who wants to become a dealer and a customer with a warranty question all arrive at the same address. They need different information, and none of them should have to read about the other two first.',
          'I gave each part of the business its own place. Services covers distribution, manufacturing, retail and after-sales support, and says who each one is for. Assembly, brand partners and company news have their own pages. The contact page starts by asking what the enquiry is about: a dealer or retail partnership, a brand partnership, or general support.',
        ],
      },
      {
        heading: 'A map you can click, without redrawing the map',
        paragraphs: [
          'Siccotel supplied its own regional map of the network as an image. Instead of redrawing it, I kept the artwork exactly as it was and laid a transparent SVG over it.',
          'To get the region shapes, I wrote a small script that traces the coloured outlines in the image and turns them into SVG paths. Visitors can pick a region or a city to see its details. The outlines are tied to that exact image file, so if the map is ever replaced, old shapes can’t appear over the new one.',
        ],
      },
      {
        heading: 'Editing content without a developer',
        paragraphs: [
          'The codebase includes an admin panel I built for pages, homepage banners, news and images. Three decisions shaped it:',
        ],
        points: [
          'Drafts and published content are stored separately, so unfinished work never reaches visitors.',
          'When a news article’s address changes, the old link redirects to the new one.',
          'Photos over the upload limit are shrunk in the browser first, so nobody has to resize them by hand.',
        ],
      },
      {
        heading: 'Details I cared about',
        paragraphs: [
          'The site uses a lot of motion, but every page’s content is already in the HTML before any animation runs, and visitors who turn on reduced motion get a still version.',
          'The enquiry form never claims a message was sent when it wasn’t. If delivery isn’t available, it says so and points people to email and WhatsApp instead.',
        ],
      },
    ],
    published: '2026-12-27',
    updated: '2026-12-27',
  },

  'visa-consultancy-experts': {
    title: 'Visa Consultancy Experts Website Case Study',
    metaDescription:
      'How Ali Khan built a study-abroad website for Visa Consultancy Experts in Peshawar: programme search, destination pages, and booking or WhatsApp on every route.',
    summary:
      'Visa Consultancy Experts helps students in Pakistan apply to universities abroad, from offices in Peshawar and Mardan. I designed and developed its website around one goal: helping a student get from “where could I study?” to a conversation with an advisor.',
    facts: [
      { label: 'Client', value: 'Visa Consultancy Experts, Peshawar & Mardan' },
      { label: 'Type', value: 'Service website with programme search' },
      { label: 'My role', value: 'Design and development' },
      { label: 'Built with', value: 'React, Vite' },
    ],
    sections: [
      {
        heading: 'The problem: students arrive with different questions',
        paragraphs: [
          'Some students already know the country they want. Others only know their subject, or only that they have finished Intermediate and want to go abroad. A single list of services doesn’t help any of them much.',
          'So the site can be entered from several directions: by study destination, by university, by course, or through a step-by-step explanation of the process.',
        ],
      },
      {
        heading: 'Search that matches how students choose',
        paragraphs: [
          'The home page has a programme finder covering courses, universities, scholarships and destinations. Results can be narrowed by:',
        ],
        points: [
          'Field of study, from computer science to public health',
          'Target country',
          'Admission status: open, closed or coming soon',
          'Intake year',
        ],
      },
      {
        heading: 'Destinations and common questions',
        paragraphs: [
          'The destinations page covers seven countries: the USA, Canada, Germany, the UK, Sweden, Ireland and Lithuania.',
          'The home page also answers the questions Pakistani students ask first: whether IELTS is mandatory, whether they can apply with low grades, what it costs and when to apply for each intake.',
        ],
      },
      {
        heading: 'Always one step from an advisor',
        paragraphs: [
          'Choosing a university abroad is a big decision, and most families want to speak to a person. Visitors can book a session, open a WhatsApp chat with an advisor or call. The addresses, phone numbers and opening hours of both offices are on the page, so people can also walk in.',
        ],
      },
    ],
    published: '2026-12-27',
    updated: '2026-12-27',
  },

  'zindabad-electronics': {
    title: 'Zindabad Electronics Online Store Case Study',
    metaDescription:
      'How Ali Khan built the Zindabad Electronics online store in Peshawar: a catalogue filtered by voltage and capacity, cart and checkout, and admin order workflows.',
    summary:
      'Zindabad Electronics sells electric bikes, lithium batteries and solar inverters from its showroom on Kohat Road, Peshawar. I designed and developed its online store: the storefront, product catalogue, checkout and the admin side used to manage orders.',
    facts: [
      { label: 'Client', value: 'Zindabad Electronics, Peshawar' },
      { label: 'Type', value: 'E-commerce store' },
      { label: 'My role', value: 'Design and full-stack development' },
      { label: 'Built with', value: 'Next.js, React' },
    ],
    sections: [
      {
        heading: 'The problem: three product types, three ways to compare',
        paragraphs: [
          'Someone choosing an electric bike thinks about the brand and the price. Someone buying a solar battery needs the right voltage and capacity, because the wrong one won’t suit their system. A generic shop template treats both the same way.',
          'I organised the store around its main product lines, electric bikes, batteries and solar inverters, each with its own brands, and gave parts and accessories a separate section.',
        ],
      },
      {
        heading: 'Filters that match the products',
        paragraphs: ['Shoppers can narrow the full catalogue by the details that decide a purchase:'],
        points: [
          'Category and brand, including EVEE, EVEON, KNOX, PureVolt, Sunstone, TIGFOX and Go Green',
          'Voltage and capacity, for batteries and bikes',
          'Price range in rupees',
          'In stock only, or on sale',
        ],
      },
      {
        heading: 'From product page to order',
        paragraphs: [
          'Each product page shows the price, stock status, specifications and related items, with “Add to Cart” and “Buy Now” buttons. Sale items show the regular price next to the current one.',
          'Many shoppers here still want to talk before they buy something expensive, so WhatsApp, the phone number and directions to the showroom stay within reach across the store.',
        ],
      },
      {
        heading: 'The part customers don’t see',
        paragraphs: [
          'A store is only useful if the team can run it, so I built the admin order workflows alongside the storefront rather than leaving them until the end.',
          'Product pages also carry structured data for the product and its offer, which helps search engines read the price and availability correctly.',
        ],
      },
    ],
    published: '2026-12-27',
    updated: '2026-12-27',
  },
};
