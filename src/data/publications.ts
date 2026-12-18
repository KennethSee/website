/**
 * The Publications tab, newest first. Grouped by year automatically.
 *
 * Write your own name exactly as in profile.ts ('Kenneth See') and it is shown
 * in bold. The first link is used for the title; the rest are shown below it.
 * `note` is an optional extra line, for example your role on an institutional paper.
 */
export type PublicationType = 'Journal article' | 'Conference paper' | 'Demo paper' | 'Preprint' | 'White paper';

export interface Publication {
  year: string;
  title: string;
  authors: string[];
  venue: string;
  type: PublicationType;
  note?: string;
  links: { label: string; url: string }[];
}

export const publications: Publication[] = [
  {
    year: '2026',
    title: 'Compliance-Aware Agentic Payments on Stablecoin Rails',
    authors: ['Kenneth See', 'Xue Wen Tan'],
    venue: 'arXiv:2605.00071',
    type: 'Preprint',
    links: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2605.00071' }],
  },
  {
    year: '2026',
    title: 'Safeguards for Agentic Finance at Runtime (SAFR)',
    authors: ['Monetary Authority of Singapore'],
    venue: 'Version 1.1, October 2026',
    type: 'White paper',
    note: 'Co-author.',
    links: [
      {
        label: 'MAS',
        url: 'https://www.mas.gov.sg/publications/monographs-or-information-paper/2026/safeguards-for-agentic-finance-at-runtime',
      },
      { label: 'PDF', url: 'https://www.mas.gov.sg/-/media/mas-media-library/development/fintech/ai-safr/safr-v1-1.pdf' },
    ],
  },
  {
    year: '2025',
    title: 'Anticipate, Simulate, Reason (ASR): A Comprehensive Generative AI Framework for Combating Messaging Scams',
    authors: ['Xue Wen Tan', 'Kenneth See', 'Stanley Kok'],
    venue: 'arXiv:2507.17543',
    type: 'Preprint',
    links: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2507.17543' }],
  },
  {
    year: '2025',
    title: 'Simulating Blockchain Applications in Large-Value Payment Systems through Agent-Based Modeling',
    authors: ['Kenneth See', 'Nicholas MacGregor Garcia', 'Xiaofan Li'],
    venue: 'AAMAS 2025, Demonstration Track, pp. 3047–3049',
    type: 'Demo paper',
    links: [{ label: 'PDF', url: 'https://aamas.csc.liv.ac.uk/Proceedings/aamas2025/pdfs/p3047.pdf' }],
  },
  {
    year: '2024',
    title: 'PSSimPy: A Design Science Approach to Constructing and Implementing a Large-Value Payment System Simulator',
    authors: ['Kenneth See', 'Hanzholah Shobri', 'Nicholas MacGregor Garcia'],
    venue: 'ICIS 2024, Bangkok',
    type: 'Conference paper',
    links: [
      { label: 'AIS eLibrary', url: 'https://aisel.aisnet.org/icis2024/blockchain/blockchain/10' },
      { label: 'Code', url: 'https://github.com/KennethSee/PSSimPy' },
    ],
  },
  {
    year: '2024',
    title: 'ScamGPT-J: Inside the Scammer’s Mind, A Generative AI-Based Approach Toward Combating Messaging Scams',
    authors: ['Xue Wen Tan', 'Kenneth See', 'Stanley Kok'],
    venue: 'ICIS 2024, Bangkok',
    type: 'Conference paper',
    links: [
      { label: 'AIS eLibrary', url: 'https://aisel.aisnet.org/icis2024/humtechinter/humtechinter/14' },
      { label: 'arXiv', url: 'https://arxiv.org/abs/2412.13528' },
    ],
  },
  {
    year: '2024',
    title: 'The Satoshi laundromat: a review on the money laundering open door of Bitcoin mixers',
    authors: ['Kenneth See'],
    venue: 'Journal of Financial Crime, 31(2), 416–426',
    type: 'Journal article',
    links: [{ label: 'Publisher', url: 'https://doi.org/10.1108/JFC-11-2022-0269' }],
  },
];
