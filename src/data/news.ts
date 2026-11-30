// News & PR page (/news). Two tabs:
//  - "News & PR": Vritti's own announcements (newsItems below).
//  - "Media Coverage": articles about Vritti in other publications (ceoHeadlines in press.ts).
// The newest news item is shown as the large "Latest news" card; the rest fill the grid,
// 6 at a time with a "Load more news" button.
//
// Photos in public/images/news/ were cropped from OM's design (low-res placeholders until
// the originals arrive). Article links are '#' until the full articles exist.
import { ceoHeadlines } from './press';

export const newsHero = {
  eyebrow: 'Newsroom',
  title: 'News & PR',
  text: 'Explore the latest news, announcements, achievements and milestones from Vritti Solutions.',
};

export const newsCategories = ['Awards', 'Campaigns', 'Rural Media', 'Industry'] as const;
export type NewsCategory = (typeof newsCategories)[number];

export type NewsItem = {
  title: string;
  category: NewsCategory;
  /** ISO date, used for sorting and shown as e.g. "September 1, 2021". */
  date: string;
  /** Small label before the date on the featured card, e.g. "Press release". */
  kind?: string;
  excerpt: string;
  image: string;
  alt: string;
  /** Link to the full article. Leave out to show "Full article coming soon". */
  href?: string;
};

export const newsItems: NewsItem[] = [
  {
    title: 'Lokmat Global Economic Convention – London 2025',
    category: 'Awards',
    date: '2025-08-01',
    kind: 'Press release',
    excerpt:
      'At the Lokmat Maharashtra Ratna Awards 2025, Shri Veerendra Jamdade, Founder & CEO of Vritti Solutions, was bestowed with one of the highest honors of the state. This recognition is not merely about an award; it is about the journey of building Vritti from the ground up.',
    image: '/images/news/lokmat-london-2025.jpg',
    alt: 'Veerendra Jamdade receiving the Lokmat Maharashtra Ratna Award 2025 in London',
    href: '#',
  },
  {
    title: 'Standardization in Manufacturing Industry',
    category: 'Industry',
    date: '2021-09-01',
    excerpt:
      'Take a look at Mr. Veerendra Jamdade, Founder of Vritti Solutions sharing his insightful statement on promoting security in the manufacturing industry.',
    image: '/images/news/manufacturing-standardization.jpg',
    alt: 'Magazine spread on standardization in the manufacturing industry',
    href: '#',
  },
  {
    title: 'RMAI Flame Awards 2020: Impact Communications Bags 13 Golds, Jana',
    category: 'Awards',
    date: '2020-10-27',
    excerpt:
      'Rural Marketing Association of India (RMAI), the industry body of rural marketers, announced the winners of its Flame Awards Asia 2020.',
    image: '/images/news/rmai-flame-2020.jpg',
    alt: 'RMAI Flame Awards Asia 2020 poster',
  },
  {
    title: 'Vritti iMedia, delivers care & creativity in OOH campaign.',
    category: 'Campaigns',
    date: '2020-09-22',
    excerpt:
      'Vritti iMedia, the leading OOH agency in India, launched two new campaigns for Dabur India at key regional and metropolitan locations.',
    image: '/images/news/imedia-ooh-campaign.jpg',
    alt: 'Dabur Ayush Kwath campaign van with police officers',
    href: '#',
  },
  {
    title: 'Mindwave Media, the leading BTL agency in India, organized a drive for Dabur',
    category: 'Campaigns',
    date: '2020-09-21',
    excerpt:
      'Dabur India has partnered with Vritti Solutions for conducting a drive in Delhi, Noida, and Ghaziabad to serve the Ayush Kwath Kaadha to frontline workers.',
    image: '/images/news/mindwave-dabur-drive.jpg',
    alt: 'Ayush Kwath kaadha being served to police officers',
    href: '#',
  },
  {
    title: "Vritti I Media Innovates 'Mandi Charcha' for Mahindra and Mahindra",
    category: 'Rural Media',
    date: '2018-04-24',
    excerpt:
      'Vritti I Media has been servicing Adatiya (the middlemen in rural markets) with Mandi Charcha, a platform built for Mahindra and Mahindra.',
    image: '/images/news/mandi-charcha.jpg',
    alt: 'Mandi Charcha launch event on stage',
    href: '#',
  },
  {
    title: "Vritti I-Media reaches out to youth in Rajasthan with 'Rozgar' news.",
    category: 'Rural Media',
    date: '2017-10-31',
    excerpt: 'Vritti Rozgar Vaani relays employment news in Rajasthan bus stands between announcements.',
    image: '/images/news/rozgar-rajasthan.jpg',
    alt: 'Passengers waiting at a Rajasthan bus stand',
    href: '#',
  },
];

/** "Media Coverage" tab: press articles, newest first (same order as the CEO profile). */
export const mediaCoverage = ceoHeadlines;

export const newsPageSize = 6;
