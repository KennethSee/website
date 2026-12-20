/**
 * The Projects tab: themes, each with projects, each with what came out of
 * them (papers, software, reports). List only work you led or contributed to
 * substantially.
 *
 * - `authors`: write your own name exactly as in profile.ts ('Kenneth See') and it is shown in bold.
 * - Work published under an organisation's name, with no individual authors:
 *   leave `authors` out and fill in `role` and `note` instead (see SAFR below).
 * - `kind`: what it is. Written work (papers, preprints, white papers) shares one
 *   icon, software another, so outputs of the same kind always look the same.
 * - `where`: the venue or publisher, then the year.
 * - `links`: the first link is also the title's link.
 * - `featured`: add it to show the output as a card under "Selected work" on Home:
 *   a short `name` and one plain sentence saying what it is. Cards follow the order here.
 */
export type OutputKind =
  | 'Conference paper'
  | 'Journal article'
  | 'Preprint'
  | 'White paper'
  | 'Library'
  | 'Talk'
  | 'Dataset';

export interface Output {
  kind: OutputKind;
  title: string;
  authors?: string[];
  /** Your role, for work without individual authors. Shown in bold where the authors would be. */
  role?: string;
  /** Shown after `role`, for example why your name is not on the paper. */
  note?: string;
  where: string;
  links: { label: string; url: string }[];
  /** Shows this output as a card on Home. */
  featured?: { name: string; summary: string };
}

export interface Project {
  title: string;
  summary?: string;
  outputs: Output[];
}

export interface Theme {
  /** Used in links to the theme, for example /projects/#simulations */
  id: string;
  title: string;
  summary: string;
  projects: Project[];
}

export const themes: Theme[] = [
  {
    id: 'tokenised-finance',
    title: 'Tokenised finance',
    summary: 'Building compliance into blockchain-based money and assets, so the rules travel with the transaction.',
    projects: [
      {
        title: 'Programmable compliance',
        summary:
          'A Global Layer One architecture that lets issuers of tokenised assets check identity and policy before a transfer settles.',
        outputs: [
          {
            kind: 'White paper',
            title: 'Programmable Compliance: Compliance Architecture for Regulated Tokenised Assets',
            authors: [
              'Khai Uy Pham',
              'Sonja Davidovic',
              'Weekee Toh',
              'Kenneth See',
              'Cayden Chang',
              'Sam Vicary',
            ],
            where: 'Global Layer One, 2026',
            featured: {
              name: 'Programmable Compliance',
              summary: 'An architecture for building compliance checks into tokenised assets, written with central banks and global banks.',
            },
            links: [{ label: 'PDF', url: 'https://global-layer-one.org/pdf/gl1-pc-whitepaper-22-jun-2026.pdf' }],
          },
        ],
      },
    ],
  },
  {
    id: 'simulations',
    title: 'Simulations',
    summary: 'Testing how payment systems, including blockchain-based designs, behave before they are built.',
    projects: [
      {
        title: 'RTGS simulation',
        summary: 'PSSimPy, an open-source simulator for large-value payment systems.',
        outputs: [
          {
            kind: 'Library',
            title: 'PSSimPy',
            authors: ['Kenneth See', 'Hanzholah Shobri'],
            where: 'Python, 2024',
            featured: {
              name: 'PSSimPy',
              summary: 'An open-source Python simulator for testing how large-value payment systems behave under different rules.',
            },
            links: [
              { label: 'GitHub', url: 'https://github.com/KennethSee/PSSimPy' },
              { label: 'PyPI', url: 'https://pypi.org/project/PSSimPy/' },
            ],
          },
          {
            kind: 'Conference paper',
            title:
              'PSSimPy: A Design Science Approach to Constructing and Implementing a Large-Value Payment System Simulator',
            authors: ['Kenneth See', 'Hanzholah Shobri', 'Nicholas MacGregor Garcia'],
            where: 'ICIS 2024',
            links: [{ label: 'AIS eLibrary', url: 'https://aisel.aisnet.org/icis2024/blockchain/blockchain/10' }],
          },
          {
            kind: 'Conference paper',
            title: 'Simulating Blockchain Applications in Large-Value Payment Systems through Agent-Based Modeling',
            authors: ['Kenneth See', 'Nicholas MacGregor Garcia', 'Xiaofan Li'],
            where: 'AAMAS 2025',
            featured: {
              name: 'Blockchain in payment systems',
              summary: 'Agent-based modelling of what blockchain features would change in a large-value payment system.',
            },
            links: [{ label: 'PDF', url: 'https://aamas.csc.liv.ac.uk/Proceedings/aamas2025/pdfs/p3047.pdf' }],
          },
        ],
      },
    ],
  },
  {
    id: 'agentic-finance',
    title: 'Agentic finance',
    summary: 'What it takes for AI agents to act on money safely, on bank and stablecoin rails.',
    projects: [
      {
        title: 'SAFR',
        summary: 'Safeguards for Agentic Finance at Runtime: what to check, approve and record before an agent acts.',
        outputs: [
          {
            kind: 'White paper',
            title: 'Safeguards for Agentic Finance at Runtime (SAFR)',
            role: 'Co-author',
            note: 'Published under the MAS name.',
            where: 'Monetary Authority of Singapore, 2026',
            featured: {
              name: 'SAFR',
              summary: 'A framework for what to check, approve and record before an AI agent acts on money.',
            },
            links: [
              {
                label: 'MAS website',
                url: 'https://www.mas.gov.sg/publications/monographs-or-information-paper/2026/safeguards-for-agentic-finance-at-runtime',
              },
              {
                label: 'PDF',
                url: 'https://www.mas.gov.sg/-/media/mas-media-library/development/fintech/ai-safr/safr-v1-1.pdf',
              },
            ],
          },
        ],
      },
      {
        title: 'Agentic payments',
        summary: 'Compliance checks that run inside payments made by AI agents on stablecoin rails.',
        outputs: [
          {
            kind: 'Preprint',
            title: 'Compliance-Aware Agentic Payments on Stablecoin Rails',
            authors: ['Kenneth See', 'Xue Wen Tan'],
            where: 'arXiv, 2026',
            links: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2605.00071' }],
          },
        ],
      },
    ],
  },
  {
    id: 'financial-crime',
    title: 'Financial crime',
    summary: 'How fraud and money laundering exploit new technology, from messaging scams to Bitcoin mixers.',
    projects: [
      {
        title: 'AI against messaging scams',
        summary: 'Generative AI that helps people recognise a scam conversation while it is happening.',
        outputs: [
          {
            kind: 'Conference paper',
            title: 'ScamGPT-J: Inside the Scammer’s Mind, A Generative AI-Based Approach Toward Combating Messaging Scams',
            authors: ['Xue Wen Tan', 'Kenneth See', 'Stanley Kok'],
            where: 'ICIS 2024',
            featured: {
              name: 'ScamGPT-J',
              summary: 'Generative AI that helps people recognise a scam conversation while it is happening.',
            },
            links: [
              { label: 'AIS eLibrary', url: 'https://aisel.aisnet.org/icis2024/humtechinter/humtechinter/14' },
              { label: 'arXiv', url: 'https://arxiv.org/abs/2412.13528' },
            ],
          },
        ],
      },
      {
        title: 'Bitcoin mixers',
        summary: 'Why anti-money-laundering controls struggle with Bitcoin mixers.',
        outputs: [
          {
            kind: 'Journal article',
            title: 'The Satoshi laundromat: a review on the money laundering open door of Bitcoin mixers',
            authors: ['Kenneth See'],
            where: 'Journal of Financial Crime, 2024',
            featured: {
              name: 'The Satoshi laundromat',
              summary: 'Why anti-money-laundering controls struggle with Bitcoin mixers.',
            },
            links: [{ label: 'Emerald', url: 'https://doi.org/10.1108/JFC-11-2022-0269' }],
          },
        ],
      },
    ],
  },
];

/** The outputs marked `featured`, for the "Selected work" cards on Home. */
export const featured = themes.flatMap((theme) =>
  theme.projects.flatMap((project) => project.outputs.filter((output) => output.featured)),
);
