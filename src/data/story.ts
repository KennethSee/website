/**
 * "The story so far" on Home, drawn as a route map: a navy line for work and
 * a gold line for learning, running side by side, with a stop for each
 * chapter. Oldest first.
 *
 * Each chapter has:
 * - `years` and `place`: shown small above the heading. Leave `place` '' to hide it.
 * - `lead`: a few words that name the chapter.
 * - `text`: one or two plain sentences.
 * - `keyWork`: optional links shown after "Key work:".
 * - `logos`: optional file names from src/assets/logos/.
 * - `learning`: the degrees and qualifications from those years, each a stop
 *   on the gold line. `logo` is optional. Use [] for none.
 *
 * The gold line starts at the first chapter that has learning and ends at the
 * last one. The navy line carries on past the last chapter, because the story does.
 */
export interface Chapter {
  years: string;
  place: string;
  lead: string;
  text: string;
  keyWork?: { label: string; url: string }[];
  logos?: string[];
  learning: { what: string; where: string; logo?: string }[];
}

export const chapters: Chapter[] = [
  {
    years: '2017\u20132019',
    place: 'Cambodia and New Jersey',
    lead: 'Two ends of finance',
    text: 'Microfinance analysis for a community organisation in Cambodia, then operational risk management at UBS in Weehawken, New Jersey: the same questions about money, at very different scales.',
    logos: ['cvcd', 'ubs'],
    learning: [
      { what: 'BS in Business Administration', where: 'Northeastern University, Boston', logo: 'northeastern' },
    ],
  },
  {
    years: '2019\u20132021',
    place: 'San Diego',
    lead: 'From finance to software',
    text: 'Moved to the technology side: implementing investment-management software for Allvue Systems, then writing it as a software engineer at Millennium.',
    logos: ['allvue', 'millennium'],
    learning: [
      { what: 'ACCA', where: '2019', logo: 'acca' },
      { what: 'CFA Level I', where: '2020' },
      {
        what: 'Master of Computer and Information Technology',
        where: 'University of Pennsylvania, 2021',
        logo: 'upenn',
      },
    ],
  },
  {
    years: '2021\u20132025',
    place: '',
    lead: 'Practice and research, side by side',
    text: 'Senior business analyst at Allvue Systems by day, while researching payment system simulation, blockchain and financial crime for a doctorate.',
    logos: ['allvue'],
    learning: [
      {
        what: 'PhD in Digital Financial Technology',
        where: 'National University of Singapore, 2025',
        logo: 'nus',
      },
    ],
  },
  {
    years: '2025\u20132026',
    place: 'Singapore',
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
    learning: [],
  },
  {
    years: '2026\u2013now',
    place: 'Singapore',
    lead: 'Now',
    text: 'Principal Product Architect at the Future of Finance Institute, building products that help financial institutions adopt AI and tokenisation.',
    logos: ['ffi'],
    learning: [],
  },
];
