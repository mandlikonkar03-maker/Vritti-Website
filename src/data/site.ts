// Site-wide content shared by every page: navigation, footer, company info.
// Add a page under src/pages/ and link it here.

export const site = {
  name: 'Vritti',
  company: 'Vritti Solutions Ltd.',
  tagline: 'Creating Waves...',
};

export const mainNav = [
  { label: 'Vritti Group', href: '/vritti-group' },
  { label: 'Business', href: '/business' },
  { label: 'Vritti Foundation', href: '/vritti-foundation' },
  { label: 'Careers', href: '/careers' },
  { label: 'News', href: '/news' },
  { label: 'Contact Us', href: '/contact-us' },
];

// Site-wide footer (src/components/SiteFooter.astro), the same on every page.
// '#' marks a page or profile that does not exist yet: swap in the real link later.
export const footer = {
  blurb: 'Vritti Solutions Ltd. Technology and media solutions for businesses across India.',
  social: [
    { label: 'Instagram', icon: 'instagram', href: '#' },
    { label: 'Facebook', icon: 'facebook', href: '#' },
    { label: 'LinkedIn', icon: 'linkedin', href: '#' },
  ],
  columns: [
    [
      {
        title: 'About us',
        links: [
          { label: 'Our Journey', href: '/about-us#journey' },
          { label: 'Leadership', href: '/meet-our-management' },
          { label: 'From The Founder', href: '/meet-our-management/veerendra-jamdade' },
        ],
      },
      {
        title: 'Business',
        links: [
          { label: 'Vritti Solutions', href: '/technology/ekatm-erp' },
          { label: 'Vritti I Media', href: '/business/vritti-imedia' },
          { label: 'Mindwave Media', href: '/business/mindwave-media' },
        ],
      },
    ],
    [
      {
        title: 'Quick links',
        links: [
          { label: 'Ekatm', href: '/technology/ekatm-erp' },
          { label: 'AdatSoft', href: '/business/adatsoft' },
          { label: 'PetroSoft India', href: '/business/petrosoft' },
          { label: 'Simplify Practices', href: '/business/simplify-practice' },
        ],
      },
    ],
    [
      {
        title: 'Media & marketing',
        links: [
          { label: 'Audiowala Bus Stand', href: '/business/audiowala-bus-stand' },
          { label: 'OOH Advertising', href: '#' },
          { label: '360 Marketing', href: '#' },
        ],
      },
    ],
  ],
  main: [
    { label: 'Careers', href: '/careers' },
    { label: 'Awards', href: '/#awards' },
    { label: 'Vritti Foundation', href: '/#foundation' },
    { label: 'Newsroom', href: '/news' },
    { label: 'Contact Us', href: '/contact-us' },
    { label: 'Downloads', href: '#' },
  ],
  legal: [
    { label: 'Cookie Policy', href: '#' },
    { label: 'Terms & Conditions', href: '#' },
    { label: 'Privacy Notice', href: '#' },
  ],
};
