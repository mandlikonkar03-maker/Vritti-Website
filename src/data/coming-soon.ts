// Businesses whose own website is not live yet. Each one gets a
// "Website will be live soon" page at /business/<slug>
// (src/pages/business/[slug].astro). When a real page is built, delete its
// entry here and point the links in home.ts / site.ts at the new page.

export type ComingSoon = {
  slug: string;
  name: string;
  /** Small label above the name, e.g. the Business menu column it sits in. */
  group: string;
  /** One line on what the business does. */
  text: string;
  /** Official logo, if we have one. Without it the name is shown as text. */
  logo?: string;
  logoWidth?: number;
};

export const comingSoon: ComingSoon[] = [
  {
    slug: 'simplify-practice',
    name: 'Simplify Practice',
    group: 'Technology',
    text: 'Practice management software that keeps day-to-day work simple.',
  },
  {
    slug: 'petrosoft',
    name: 'PetroSoft',
    group: 'Technology',
    text: 'Software built for petrol pumps and fuel retail businesses.',
  },
  {
    slug: 'adatsoft',
    name: 'AdatSoft',
    group: 'Technology',
    text: 'Software for agricultural produce traders and commission agents.',
  },
  {
    slug: 'it-services',
    name: 'IT Services',
    group: 'Vritti Solutions',
    text: 'Design and development services for growing businesses.',
  },
  {
    slug: 'ui-ux-designing',
    name: 'UI UX Designing',
    group: 'IT Services',
    text: 'Clear, friendly interfaces for web and mobile products.',
  },
  {
    slug: 'website-designing',
    name: 'Website Designing',
    group: 'IT Services',
    text: 'Fast, modern websites that represent your brand well.',
  },
  {
    slug: 'vritti-imedia',
    name: 'Vritti iMedia',
    group: 'Rural Marketing',
    text: 'A unique and innovative marketing mix for rural India.',
    logo: '/images/home/logo-vritti-imedia.png',
    logoWidth: 240,
  },
  {
    slug: 'mindwave-media',
    name: 'Mindwave Media',
    group: 'Media',
    text: 'Mindwave Media, the media and marketing division of ISO-certified Vritti Group, is a dynamic, full-service BTL activation agency powered by a team of over 100 creative professionals. Specialising in Urban and Rural Activations, Outdoor Advertising, Brand Consulting, CSR Initiatives, Events, and Social Media Campaigns, we deliver integrated 360-degree marketing solutions that help brands connect with audiences, expand their reach into untapped rural markets, and establish a strong presence across both digital and traditional platforms.',
    logo: '/images/home/logo-mindwave.png',
    logoWidth: 180,
  },
];

export const comingSoonHref = (slug: string) => `/business/${slug}`;
