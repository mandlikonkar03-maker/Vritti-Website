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
  /** Wide banner shown as the hero background. Its left side should be empty, since the text sits there. */
  hero?: string;
  heroAlt?: string;
  /** Replaces `group` as the small label above the logo. */
  eyebrow?: string;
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
    eyebrow: 'Vritti Group | Marketing',
    hero: '/images/business/vritti-imedia-hero.jpg',
    heroAlt: "India's Biggest Spiritual Gathering: reach 21+ crore devotees at Haridwar Ardh Kumbh Mela 2027",
  },
  {
    slug: 'mindwave-media',
    name: 'Mindwave Media',
    group: 'Media',
    text: '360° marketing, BTL, experiential, outdoor and digital marketing.',
    logo: '/images/home/logo-mindwave.png',
    logoWidth: 180,
  },
];

export const comingSoonHref = (slug: string) => `/business/${slug}`;
