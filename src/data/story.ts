/**
 * "The story so far" on Home: a chart of your work and learning over the
 * years, with the chapters of the story underneath.
 *
 * Dates are written 'YYYY-MM'. Use 'now' for something still going on.
 */

/** Where the chart starts and ends. */
export const span = { from: '2015-07', to: '2027-09' };

/**
 * The chapters, oldest first. The chart shades each chapter's years and
 * numbers it; the same number sits next to the chapter's text.
 * - `lead`: a few words that name the chapter.
 * - `text`: one or two plain sentences.
 * - `keyWork`: optional links shown after "Key work:".
 * - `learning`: optional, what you studied or qualified in during those years.
 * - `logos`: optional file names from src/assets/logos/.
 */
export interface Chapter {
  from: string;
  to: string;
  lead: string;
  text: string;
  keyWork?: { label: string; url: string }[];
  learning?: string;
  logos?: string[];
}

export const chapters: Chapter[] = [
  {
    from: '2015-09',
    to: '2019-07',
    lead: 'Two ends of finance',
    text: 'Microfinance analysis for a community organisation in Cambodia, then operational risk management at UBS in Weehawken, New Jersey: the same questions about money, at very different scales.',
    learning: 'BS in Business Administration at Northeastern University in Boston, with a spell as a visiting student at the University of Edinburgh.',
    logos: ['cvcd', 'ubs'],
  },
  {
    from: '2019-07',
    to: '2021-06',
    lead: 'From finance to software',
    text: 'Moved to the technology side: implementing investment-management software for Allvue Systems from San Diego, then writing it as a software engineer at Millennium.',
    learning: 'ACCA, CFA Level I, and a Master of Computer and Information Technology at the University of Pennsylvania.',
    logos: ['allvue', 'millennium'],
  },
  {
    from: '2021-06',
    to: '2025-09',
    lead: 'Practice and research, side by side',
    text: 'Senior business analyst at Allvue Systems by day, while researching payment system simulation, blockchain and financial crime for a doctorate.',
    learning: 'PhD in Digital Financial Technology at the National University of Singapore.',
    logos: ['allvue', 'nus'],
  },
  {
    from: '2025-09',
    to: '2026-11',
    lead: 'A brief stint as a government officer',
    text: 'FinTech capability building at the Monetary Authority of Singapore, and two papers to show for it.',
    keyWork: [
      {
        label: 'Programmable Compliance (Global Layer One)',
        url: 'https://global-layer-one.org/pdf/gl1-pc-whitepaper-22-jun-2026.pdf',
      },
      {
        label: 'Safeguards for Agentic Finance at Runtime (SAFR)',
        url: 'https://www.mas.gov.sg/publications/monographs-or-information-paper/2026/safeguards-for-agentic-finance-at-runtime',
      },
    ],
    logos: ['mas'],
  },
  {
    from: '2026-11',
    to: 'now',
    lead: 'Now',
    text: 'Principal Product Architect at the Future of Finance Institute in Singapore, building products that help financial institutions adopt AI and tokenisation.',
    logos: ['ffi'],
  },
];

/**
 * The bars on the chart.
 * - `row`: 0 is the main line; 1 is a second line underneath, for something
 *   that overlaps or interrupts the main line.
 * - `label`: 'above' (the default) or 'below' the bar. Alternate them where
 *   two short bars sit close together, so the names do not collide.
 */
export interface Bar {
  name: string;
  from: string;
  to: string;
  row?: 0 | 1;
  label?: 'above' | 'below';
}

export const work: Bar[] = [
  { name: 'CVCD, Cambodia', from: '2017-07', to: '2018-01' },
  { name: 'UBS, New Jersey', from: '2018-07', to: '2019-01', label: 'below' },
  { name: 'Allvue, San Diego', from: '2019-09', to: '2020-07' },
  { name: 'Millennium', from: '2020-07', to: '2021-06', row: 1 },
  { name: 'Allvue Systems', from: '2021-06', to: '2025-09' },
  { name: 'MAS, Singapore', from: '2025-09', to: '2026-11' },
  { name: 'FFI', from: '2026-11', to: 'now', label: 'below' },
];

export const learning: Bar[] = [
  { name: 'Northeastern, Boston', from: '2015-09', to: '2019-05' },
  { name: 'Penn', from: '2020-09', to: '2021-12' },
  { name: 'NUS, Singapore', from: '2022-08', to: '2025-12' },
];

/** One-off points on the learning line: qualifications and short visits. */
export const milestones: { name: string; at: string }[] = [
  { name: 'Edinburgh', at: '2018-03' },
  { name: 'ACCA', at: '2019-07' },
  { name: 'CFA Level I', at: '2020-07' },
];
