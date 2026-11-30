// "Media Coverage" tab on /news: articles about Vritti in other publications, by month.
// Transcribed from OM's design (2026-11-30). Each entry is either one article (`source` +
// `href`, shown with a "Read Coverage" button) or one story covered by several publications
// (`links`, shown as publication chips).
//
// PLACEHOLDERS: hrefs are '#' until OM sends the article links (the 6 already in press.ts
// are real). Some publication names were hard to read in the design; see the PR.
import {
  founderMediaArticle,
  travelTourismTimesArticle,
  sugermintInterview,
  marksmenDailyArticle,
  ceoIndiaArticle,
  indianPrinterPublisherArticle,
} from './press';

export type CoverageLink = { source: string; href: string };
export type Coverage =
  | { title: string; source: string; href: string }
  | { title: string; links: CoverageLink[] };

export type CoverageMonth = { year: number; month: number; items: Coverage[] };

const one = (source: string, title: string, href = '#'): Coverage => ({ source, title, href });
const many = (title: string, sources: string[]): Coverage => ({
  title,
  links: sources.map((source) => ({ source, href: '#' })),
});

/** Years shown as tabs, newest first. A year with no months shows a "coming soon" note. */
export const coverageYears = [2026, 2025, 2024, 2023];

/** Newest month first; items in the order shown in the design. */
export const coverage: CoverageMonth[] = [
  {
    year: 2026,
    month: 11,
    items: [
      one('BestMediaInfo', 'Beyond metros and digital screens: What really drove festive OOH spending in 2026?'),
      one('Customer Engagement', "Where Rural India Waits: Vritti iMedia's Audiowala Bus Stand Engages Millions"),
      one('exchange4media', "US Midterm Shift: Can India's ad market finally catch a breather?"),
      one('MediaBrief', "Prime real estate, bad optics: Will brands buy Mumbai's waterfront ad inventory?"),
      one('ET BrandEquity', 'Trending now: How Ramayana hits the bullseye for brands'),
      one('Social Samosa', 'Interview of Rajesh Radhakrishnan with Social Samosa'),
    ],
  },
  {
    year: 2026,
    month: 10,
    items: [
      one('ET BrandEquity', 'Big boards, bigger Puja bets: OOH spends up to 30% higher this year'),
      one('exchange4media', 'Market Turbulence puts festive ad spends to the test'),
      many('21st Foundation Day of Vritti Solutions', ['Republic News India', 'Zoom News', 'The Travel and Tourism Times']),
      one(founderMediaArticle.source, founderMediaArticle.title, founderMediaArticle.href),
      one(travelTourismTimesArticle.source, 'TTT Special: From Fragmented Data to Connected Journeys: The Next Step for Travel Businesses', travelTourismTimesArticle.href),
    ],
  },
  {
    year: 2026,
    month: 9,
    items: [
      one('exchange4media', 'OOH Measurement is evolving. But is the industry ready for one currency?'),
      one('Social Samosa', 'Ganesh Chaturthi OOH spend rises 20-30% as brands bet on experiences'),
      one('Social Samosa', 'Ganesh Chaturthi ad spends to grow 10-20%, digital claims 30% of media mix'),
    ],
  },
  {
    year: 2026,
    month: 8,
    items: [
      one('MediaNews4U', 'From Festival Advertising to Festival Ecosystems: The Trends That Will Shape Festive Marketing in 2026'),
      one('Vritti website', 'How AI and real-time data are making rural DOOH smarter'),
      one(sugermintInterview.source, 'Tech Innovation & Media Reach: Interview with Veerendra Jamdade, CEO of Vritti Solutions', sugermintInterview.href),
      one('Tourism Quest', "How Digital Transformation is Connecting Bharat's Tourism Businesses"),
      many('Bringing the billboard to life', ['Financial Express', 'Vritti website']),
      one(marksmenDailyArticle.source, 'Why Digital Trust will shape the next decade of business growth', marksmenDailyArticle.href),
    ],
  },
  {
    year: 2026,
    month: 7,
    items: [
      one('IMPACT', 'Is being useful the new way to be remembered?'),
      one('Adgully', 'Why brands are trading logos and visibility for experiences at Rath Yatra this year'),
      one('Social Samosa', 'As Rath Yatra draws India, brands rethink their eastern playbook'),
      one('Social Samosa', 'As monsoon challenges persist, DOOH is changing the outdoor advertising equation'),
    ],
  },
  {
    year: 2026,
    month: 6,
    items: [
      many('Buldana Urban Audiowala Campaign', ['afaqs!', 'MediaBrief', 'Adgully', 'Passionate in Marketing', 'Media4Growth']),
      many('Vritti iMedia partners with Northern Challengers for Big Cricket League', [
        'Adgully',
        'MediaInfoline',
        'Social Samosa',
        'afaqs!',
        'Everything Experiential',
        'MediaBrief',
        'Customer Engagement',
        'Passionate in Marketing',
      ]),
      one(indianPrinterPublisherArticle.source, 'Why traditional ERP systems fail in India', indianPrinterPublisherArticle.href),
    ],
  },
  {
    year: 2026,
    month: 5,
    items: [
      one('Vritti website', "Owning attention through utility: How Vritti's Audiowala is redefining transit media engagement"),
      one('Packaging South Asia', 'Why traditional ERP systems fail in India'),
      one('BestMediaInfo', "ASCI's AI disclosure norms put advertising through new compliance test"),
      one('Analytics India Magazine', 'Indian Startups Caught in US-Iran Crossfire are Already Feeling the Pinch'),
      one('ET BrandEquity', "Will Modi's gold appeal hit jewellery billboard spends?"),
      one(ceoIndiaArticle.source, ceoIndiaArticle.title, ceoIndiaArticle.href),
      one('LinkedIn', 'The Founder Media Magazine, Volume 3, Issue 1'),
      one('Manufacturing Today India', 'How data gaps between shop-floor and management are slowing decisions'),
      one('Mid-day', 'National Leadership Summit & Awards 2026 Concludes at BSE International Convention Hall'),
    ],
  },
  {
    year: 2026,
    month: 4,
    items: [
      one('exchange4media', 'Painted walls to Kirana shutters: why rural OOH is winning brands across sectors'),
      one('Campaign India', 'Next stop: Undivided brand attention'),
      one('exchange4media', 'Is the GLP-1 era forcing a marketing reset for FMCG brands?'),
      one('Diplomatist', 'Digital Agriculture Platforms in India'),
    ],
  },
  {
    year: 2026,
    month: 3,
    items: [
      one('The Founder Media', 'Minimalism vs Maximalism in OOH creative'),
      many('As Gudi Padwa moves beyond its regional identity, brands tap into a key marketing window', ['exchange4media', 'Pitch']),
      one('Forbes India', "Companies driving India's vision for Viksit Bharat"),
      one('CXO DigitalPulse', "Why India Manufacturing's Next Leap is Not Automation Alone but Integration"),
    ],
  },
  {
    year: 2026,
    month: 2,
    items: [
      one('exchange4media', "2026's spiritual marketing kickstarts with nearly Rs. 75 cr brand outlay at Magh Mela"),
      one('exchange4media', "Budget's Tourism Thrust: what does it mean for the temple economy?"),
      one('GoodFirms', 'Digital marketing companies in Goa'),
      one('ET BrandEquity', 'Industry backs Budget 2026 push, sees long-term talent and IP gains'),
    ],
  },
  {
    year: 2026,
    month: 1,
    items: [
      one('SMEFutures', 'Pre-budget 2026: Why this budget matters more for SMEs and what they expect'),
      one('Storyboard18', "Explainers, audits, assurance: How food brands use 'educational' marketing amid lab-testing scrutiny"),
      many('Vritti Solutions expands Tech Services Footprint, unveils IT Services Division in UAE', [
        'BestMediaInfo',
        'PR News',
        'MediaInfoline',
        'Adgully Middle East',
        'Social Samosa',
        'Coffee Franchise Hub',
        'IT Voice',
      ]),
      one('BestMediaInfo', 'Magh Mela is now a serious marketing battleground for brands'),
      one('Vritti website', "From Code to Communities: How Vritti Built India's digital audio OOH category"),
    ],
  },
];
