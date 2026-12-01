// Content for the Vritti Group home page (src/pages/index.astro).
import { sugermintInterview, ceoIndiaArticle } from './press';
// Edit text, links and images here; the page layout reads everything from this file.

export const hero = {
  // Rotating banner: "Vritti Group | <word>". Each word shows for `interval` ms with its own
  // full-bleed backdrop, then the next one fades in; after the last it loops back to the first.
  // To change a photo, replace the file in public/images/home/hero/ (landscape, ~1920px wide)
  // or edit the path below. Add or remove entries to change the words.
  brand: 'Vritti Group',
  interval: 5000,
  slides: [
    {
      word: 'Technology',
      // Developer at work in a modern office. Photo on Pexels (pexels.com/photo/36706460, Pexels licence:
      // free for commercial use, no credit required).
      image: '/images/home/hero/technology-developer.jpg',
      alt: 'A software developer writing code on two monitors in an office',
      // While this word is showing, clicking the banner opens this page.
      href: '/technology/ekatm-erp',
      linkLabel: 'Technology: explore Ekatm ERP',
    },
    {
      word: 'Media',
      // Indian bus terminal with rows of buses. Photo on Pexels (pexels.com/photo/15106175,
      // Pexels licence: free for commercial use, no credit required).
      image: '/images/home/hero/media-bus-stand.jpg',
      alt: 'Buses lined up at a large Indian bus stand',
      // OM's Vritti iMedia text: shown under "Vritti Group | Media" while this slide is up.
      text: "Vritti iMedia is a leading rural marketing platform leveraging innovative audio advertising and advanced technology to connect brands with captive audiences across India's small towns and rural markets through a large digital audio network at transit locations.",
      position: '60% 50%',
    },
    {
      word: 'Marketing',
      // Har Ki Pauri ghat, Haridwar (home of the Kumbh Mela). Photo: Indu Bikash Sarker on Pexels
      // (pexels.com/photo/29495753, Pexels licence: free for commercial use, no credit required).
      image: '/images/home/hero/marketing-haridwar.jpg',
      alt: 'Temples and pilgrims along the Ganga at Har Ki Pauri ghat, Haridwar',
      href: '/business/mindwave-media',
      linkLabel: 'Marketing: explore Mindwave Media',
      // OM's Marketing text: shown under "Vritti Group | Marketing" while this slide is up.
      text: 'Mindwave Media, the media wing of ISO-certified Vritti Group, is a 360-degree media and marketing agency backed by 100+ creative professionals. We specialise in Urban & Rural Activations, Outdoor Advertising, Brand Consulting, CSR, Events, and Digital Campaigns, helping brands expand their reach and build a strong presence across diverse markets.',
      // Kumbh Mela campaign shown over the photo (from OM's banner). The cluster photos are cut from that banner.
      promo: {
        titleTop: "India's Biggest",
        titleBottom: 'Spiritual Gathering',
        reach: '21+ crore',
        line: 'devotees at',
        place: 'Haridwar Ardh Kumbh Mela 2027',
        cluster: [
          '/images/home/hero/kumbh/01-ghat.webp',
          '/images/home/hero/kumbh/02-hoarding.webp',
          '/images/home/hero/kumbh/03-kiosk.webp',
          '/images/home/hero/kumbh/04-vans.webp',
          '/images/home/hero/kumbh/05-booth.webp',
          '/images/home/hero/kumbh/06-lost-found.webp',
          '/images/home/hero/kumbh/07-tower.webp',
        ],
        collageAlt: 'Vritti iMedia outdoor activations at the Kumbh Mela: kiosks, branded vans, hoardings and a lost & found centre around the Haridwar clock tower',
      },
    },
  ] as {
    word: string;
    image: string;
    alt: string;
    href?: string;
    linkLabel?: string;
    /** Focus point of the photo (CSS object-position), e.g. '70% 50%'. */
    position?: string;
    /** Lit bus-shelter style ad panel shown on the right (top on phones). */
    ad?: { eyebrow: string; titleTop: string; titleBottom: string; line: string };
    /** Line under the headline for this slide; slides without one show hero.text. */
    text?: string;
    /** Campaign shown on the right of the slide (top on phones): headline on top, cluster of photos (first one in the middle), then "Reach <reach> <line> <place>". */
    promo?: { titleTop: string; titleBottom: string; reach: string; line: string; place: string; cluster: string[]; collageAlt: string };
  }[],
  text: 'Vritti Group is a diversified technology, media and marketing enterprise helping businesses grow through technology, innovation and market access.',
};

export const whoWeAre = {
  eyebrow: 'Who we are',
  title: 'One Group. One Purpose.',
  text: 'Vritti began with technology and has evolved into a diversified group spanning enterprise software, IT services, AI, media and marketing solutions.',
  // Same sentence split into parts so the business words can be coloured (colours in index.astro .who-hl--*).
  textParts: [
    'Vritti began with technology and has evolved into a diversified group spanning enterprise software, ',
    { word: 'IT Services', tone: 'it' },
    ', ',
    { word: 'AI', tone: 'ai' },
    ', ',
    { word: 'Media', tone: 'media' },
    ' and ',
    { word: 'Marketing', tone: 'marketing' },
    ' solutions.',
  ] as (string | { word: string; tone: string })[],
  // Photos from Vritti's early days, shown black and white (the files are already greyscale).
  // To swap one, replace the file in public/images/home/who/ (square, ~480px) or edit this list.
  // While this list is empty the grid shows 14 placeholder tiles.
  tiles: [
    { src: '/images/home/who/01.jpg', alt: 'Early days: a Vritti founder speaking at an event' },
    { src: '/images/home/who/02.jpg', alt: 'Early days: the first Vritti team' },
    { src: '/images/home/who/03.jpg', alt: 'Early days: speech at an early Vritti event' },
    { src: '/images/home/who/04.jpg', alt: 'Early days: the Vritti team at an event' },
    { src: '/images/home/who/05.jpg', alt: "Vritti's early shop" },
    { src: '/images/home/who/06.jpg', alt: 'An early Vritti office' },
    { src: '/images/home/who/07.jpg', alt: "Vritti Solutions' Pune office" },
    { src: '/images/home/who/08.jpg', alt: 'Flame Awards, Delhi 2016' },
    { src: '/images/home/who/09.jpg', alt: 'Jaipur city visit during the quarterly meeting, July 2016' },
    { src: '/images/home/who/10.jpg', alt: 'Annual picnic of the Chandigarh, Delhi and Jaipur offices, 2017' },
    { src: '/images/home/who/11.jpg', alt: 'ACEF award, Mumbai 2018' },
    { src: '/images/home/who/12.jpg', alt: 'Tree plantation drive' },
    { src: '/images/home/who/13.jpg', alt: 'Vritti team at the LSP Awards' },
    { src: '/images/home/who/14.jpg', alt: 'Vritti team outing' },
  ] as { src: string; alt: string }[],
  placeholderCount: 14,
};

export type Business = {
  label: string;
  logo: string;
  logoAlt: string;
  logoWidth: number;
  /** Text before the bold lead-in is shown in bold. */
  lead?: string;
  text: string;
  href?: string;
};

export const businesses: Business[] = [
  {
    label: 'Technology',
    logo: '/images/vritti-logo.png',
    logoAlt: 'Vritti – Creating Waves',
    logoWidth: 190,
    lead: 'Ekatm ERP',
    text: 'by Vritti Solutions brings an innovative and robust range of Business Management Softwares. Enterprise software, IT services & technology solutions.',
    href: '/technology/ekatm-erp',
  },
  {
    label: 'Media',
    logo: '/images/home/logo-vritti-imedia.png',
    logoAlt: 'Vritti iMedia – The Gateway to Rural',
    logoWidth: 220,
    lead: 'Vritti iMedia',
    text: 'offers a unique & innovative Marketing Mix in Rural Marketing with our state-of-the-art technology and creativity.',
    href: '/business/vritti-imedia', // "Website will be live soon" page for now
  },
  {
    label: 'Marketing',
    logo: '/images/home/logo-mindwave.png',
    logoAlt: 'Mindwave Media – Enabling Brands',
    logoWidth: 160,
    text: '360° marketing, BTL, experiential, outdoor and digital marketing.',
    href: '/business/mindwave-media', // "Website will be live soon" page for now
  },
];

// external: opens href in a new tab (press articles on other sites).
export type Story = { title: string; image: string; alt: string; href?: string; upper?: boolean; external?: boolean };

export const legacy = {
  title: 'Legacy & Leadership',
  subtitle: 'Built over time. Growing with purpose.',
  stories: [
    {
      title: 'The Hustle Behind the Empire | CEO India Magazine',
      image: '/images/home/ceo-india.jpg',
      alt: 'Vritti founder featured in CEO India Magazine',
      href: ceoIndiaArticle.href,
      external: true,
    },
    {
      title: '20+ years with expansion across enterprise tech and rural media-led marketing',
      image: '/images/home/vritti-20-years.jpg',
      alt: 'Vritti leadership at the 20 years celebration',
    },
    {
      title: `${sugermintInterview.title} | ${sugermintInterview.source}`,
      image: sugermintInterview.image,
      alt: sugermintInterview.alt,
      href: sugermintInterview.href,
      external: true,
    },
  ] as Story[],
};

// "Built over time." band: 12 photos from OM's Vritti photo folder (files are already
// greyscale, square ~480px, in public/images/home/built/) + stats.
export const builtOverTime = {
  title: 'Built over time.',
  photos: [
    { src: '/images/home/built/01.jpg', alt: 'Early Vritti team' },
    { src: '/images/home/built/02.jpg', alt: 'Vritti leadership team' },
    { src: '/images/home/built/03.jpg', alt: 'Vritti team at a company event' },
    { src: '/images/home/built/04.jpg', alt: 'Vritti team at the Asian Leadership Forum & Awards' },
    { src: '/images/home/built/05.jpg', alt: 'Vritti office celebration' },
    { src: '/images/home/built/06.jpg', alt: 'Vritti team award ceremony' },
    { src: '/images/home/built/07.jpg', alt: 'Vritti annual meet' },
    { src: '/images/home/built/08.jpg', alt: 'Vritti team conference' },
    { src: '/images/home/built/09.jpg', alt: 'Vritti Award 2023' },
    { src: '/images/home/built/10.jpg', alt: 'Vritti Award 2024' },
    { src: '/images/home/built/11.jpg', alt: 'Vritti annual celebration' },
    { src: '/images/home/built/12.jpg', alt: 'Vritti office team' },
  ] as { src: string; alt: string }[],
  stats: [
    { value: '20', plus: true, label: ['Years in', 'industry'], big: true },
    { value: '12,999', plus: true, label: ['Clients'] },
    { value: '112', plus: true, label: ['Awards &', 'recognition'] },
  ],
};

// Repeating strip between the blue bands.
export const vrittiWay = 'The Vritti Way';

// Icons: OM's line icons (CorelDRAW exports, cleaned) in public/images/home/values/.
export const coreValues = {
  title: 'How we think',
  subtitle: 'Our core values.',
  values: [
    { title: 'We see differently', text: 'We look beyond the obvious.', icon: '/images/home/values/see-differently.svg' },
    { title: 'We build boldly', text: 'We turn ideas into action.', icon: '/images/home/values/build-boldly.svg' },
    { title: 'We own the outcome', text: 'We take responsibility for what we create.', icon: '/images/home/values/own-the-outcome.svg' },
    { title: 'We keep moving', text: 'We never stop improving.', icon: '/images/home/values/keep-moving.svg' },
  ],
};

// 5 x 3 grid: 14 award slots (placeholders) + a final "99+" tile.
export type AwardIcon = 'trophy' | 'medal' | 'layers' | 'star' | 'users' | 'monitor';

/**
 * Awards grid: photo cards and icon cards, in the order shown (5 per row on desktop).
 * Photos live in public/images/home/awards/ (cropped from OM's design; swap in originals
 * by replacing the files). Each photo sits on a blurred copy of itself, so any shape works.
 */
export type Award =
  | { kind: 'photo'; src: string; alt: string }
  | { kind: 'icon'; title: string; icon: AwardIcon };

export const awards = {
  title: 'Awards & Recognition',
  label: 'Award',
  items: [
    { kind: 'photo', src: '/images/home/awards/01.jpg', alt: 'Vritti recognised among the Top 100 MSMEs, Make in India Recognition 2026' },
    { kind: 'icon', title: 'RMAI Flame Awards 2026', icon: 'trophy' },
    { kind: 'photo', src: '/images/home/awards/02.jpg', alt: 'Vritti Solutions named Most Influential Media & Communication House at the National Leadership Awards 2026, organised by BSE' },
    { kind: 'photo', src: '/images/home/awards/03.jpg', alt: 'Mindwave Media wins Rural Marketing Agency of the Year' },
    { kind: 'icon', title: 'ACEF Awards 2026', icon: 'medal' },
    { kind: 'icon', title: 'E4M OOH Awards 2026', icon: 'layers' },
    { kind: 'photo', src: '/images/home/awards/04.jpg', alt: 'Silver for Vritti iMedia, IT/ITES Enterprise' },
    { kind: 'photo', src: '/images/home/awards/05.jpg', alt: 'Vritti Solutions among Forbes DGEMS 2023 Select 200 companies with global business potential' },
    { kind: 'icon', title: 'OOH Phoenix Awards 2026', icon: 'star' },
    { kind: 'photo', src: '/images/home/awards/06.jpg', alt: 'Silver for Best Rural Marketing Agency of the Year at the Asian Business Leadership Conclave' },
    { kind: 'photo', src: '/images/home/awards/07.jpg', alt: "Mindwave Media runner-up, Health & Wellness Marketing Agency of the Year, e4m Media Ace Awards 2023" },
    { kind: 'icon', title: 'World Marketing', icon: 'users' },
    { kind: 'photo', src: '/images/home/awards/08.jpg', alt: 'Award at the RMAI Rural Conclave, Rural India @ 2030' },
    { kind: 'icon', title: 'e4m Media Ace Awards 2023', icon: 'monitor' },
  ] as Award[],
  more: { count: '99+', label: 'Awards & recognitions', cta: 'View all',
    // No awards page yet: set href (e.g. '/awards') once it exists to make the tile a link.
    href: undefined as string | undefined },
};

export const foundation = {
  title: 'Vritti Foundation',
  subtitle: '15 years of enabling change, enriching life.',
  logo: '/images/home/logo-foundation-white.png',
  heading: 'Beyond Business.',
  tagline: ['Building a better tomorrow,', 'beyond what we do for business.'],
  text: 'Founded in 2011, Vritti Foundation is our commitment to creating meaningful social impact beyond business. Through CSR initiatives, donations and community programs, we work to support people and causes that matter. Because growth means more when it creates impact.',
  // Slideshow photos, e.g. { src: '/images/home/foundation/01.jpg', alt: '…' }.
  slides: [] as { src: string; alt: string }[],
};

// The black band above the footer: OM's team strip video (Slider.mp4), cropped to
// the strip and re-encoded for the web (1920x420, ~0.9 MB, no audio).
// To replace it, drop a new file into public/videos/ and update src/poster.
export const brandVideo = {
  src: '/videos/vritti-group.mp4',
  poster: '/videos/vritti-group-poster.jpg',
  title: 'The people of Vritti',
};

/**
 * Black team-photo strip above the group footer. One seamless loop of the
 * photos from vritti-group.mp4, stitched into a single image so the strip
 * can be any height and still scroll end to end across the full width.
 */
export const teamStrip = {
  src: '/images/home/team-strip.jpg',
  width: 5347,
  height: 340,
  /** Seconds for one full loop (matches the original video's speed). */
  seconds: 26,
  title: 'The people of Vritti',
};

export type NavLink = { label: string; href: string };
/** A dropdown entry; `items` are smaller grey sub-links listed under it (e.g. Technology › Ekatm). */
export type NavChild = NavLink & { items?: NavLink[] };
export type NavItem = { label: string; href?: string; children?: NavChild[] };

export const groupNav: NavItem[] = [
  {
    label: 'Vritti Group',
    children: [
      { label: 'About Us', href: '/about-us' },
      { label: 'Meet our Management', href: '/meet-our-management' },
    ],
  },
  {
    label: 'Business',
    children: [
      {
        label: 'Technology',
        href: '/technology/ekatm-erp',
        items: [
          { label: 'Ekatm', href: '/technology/ekatm-erp' },
          // These open a "Website will be live soon" page (src/data/coming-soon.ts) until their own pages exist.
          { label: 'Simplify Practice', href: '/business/simplify-practice' },
          { label: 'PetroSoft', href: '/business/petrosoft' },
          { label: 'AdatSoft', href: '/business/adatsoft' },
        ],
      },
      {
        label: 'IT Services',
        href: '/business/it-services', // "Website will be live soon" page for now
        items: [
          { label: 'UI UX Designing', href: '/business/ui-ux-designing' },
          { label: 'Website Designing', href: '/business/website-designing' },
        ],
      },
      // "Website will be live soon" pages until these businesses' own pages exist.
      { label: 'Rural Marketing', href: '/business/vritti-imedia', items: [{ label: 'Audiowala Bus Stand', href: '/business/audiowala-bus-stand' }] },
      { label: 'Media', href: '/business/mindwave-media', items: [{ label: 'Mindwave Media', href: '/business/mindwave-media' }] },
    ],
  },
  { label: 'Vritti Foundation', href: '/#foundation' },
  { label: 'Careers', href: '/careers' },
  { label: 'News', href: '/news' },
  { label: 'Contact Us', href: '/contact-us' },
];

