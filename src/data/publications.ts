/**
 * Publications, newest first.
 *
 * Write your own name exactly as in profile.ts ('Kenneth See') and it is shown
 * in bold. Leave a link's url empty ('') to hide it. `note` is an optional
 * extra line, for example your role on an institutional paper.
 */
export interface Publication {
  year: string;
  title: string;
  authors: string[];
  venue: string;
  note?: string;
  links: { label: string; url: string }[];
}

export const publications: Publication[] = [
  {
    year: '2026',
    title: 'Compliance-Aware Agentic Payments on Stablecoin Rails',
    authors: ['Kenneth See', 'Xue Wen Tan'],
    venue: 'Preprint, arXiv:2605.00071',
    links: [{ label: 'Read on arXiv', url: 'https://arxiv.org/abs/2605.00071' }],
  },
  {
    year: '2026',
    title: 'Safeguards for Agentic Finance at Runtime (SAFR)',
    authors: ['Monetary Authority of Singapore'],
    venue: 'Industry white paper, version 1.1, October 2026',
    note: 'Co-author.',
    links: [
      {
        label: 'Read at MAS',
        url: 'https://www.mas.gov.sg/publications/monographs-or-information-paper/2026/safeguards-for-agentic-finance-at-runtime',
      },
    ],
  },
  {
    year: '2025',
    title: 'Anticipate, Simulate, Reason (ASR): A Comprehensive Generative AI Framework for Combating Messaging Scams',
    authors: ['Xue Wen Tan', 'Kenneth See', 'Stanley Kok'],
    venue: 'Preprint, arXiv:2507.17543',
    links: [{ label: 'Read on arXiv', url: 'https://arxiv.org/abs/2507.17543' }],
  },
  {
    year: '2025',
    title: 'Simulating Blockchain Applications in Large-Value Payment Systems through Agent-Based Modeling',
    authors: ['Kenneth See', 'Nicholas MacGregor Garcia', 'Xiaofan Li'],
    venue:
      'Proceedings of the 24th International Conference on Autonomous Agents and Multiagent Systems (AAMAS 2025), Demonstration Track, pp. 3047–3049',
    links: [{ label: 'Read the paper (PDF)', url: 'https://aamas.csc.liv.ac.uk/Proceedings/aamas2025/pdfs/p3047.pdf' }],
  },
  {
    year: '2024',
    title: 'PSSimPy: A Design Science Approach to Constructing and Implementing a Large-Value Payment System Simulator',
    authors: ['Kenneth See', 'Hanzholah Shobri', 'Nicholas MacGregor Garcia'],
    venue: 'Proceedings of the 45th International Conference on Information Systems (ICIS 2024), Bangkok',
    links: [
      { label: 'Read the paper', url: 'https://aisel.aisnet.org/icis2024/blockchain/blockchain/10' },
      { label: 'Code on GitHub', url: 'https://github.com/KennethSee/PSSimPy' },
    ],
  },
  {
    year: '2024',
    title: 'ScamGPT-J: Inside the Scammer’s Mind, A Generative AI-Based Approach Toward Combating Messaging Scams',
    authors: ['Xue Wen Tan', 'Kenneth See', 'Stanley Kok'],
    venue: 'Proceedings of the 45th International Conference on Information Systems (ICIS 2024), Bangkok',
    links: [
      { label: 'Read the paper', url: 'https://aisel.aisnet.org/icis2024/humtechinter/humtechinter/14' },
      { label: 'arXiv version', url: 'https://arxiv.org/abs/2412.13528' },
    ],
  },
  {
    year: '2024',
    title: 'The Satoshi laundromat: a review on the money laundering open door of Bitcoin mixers',
    authors: ['Kenneth See'],
    venue: 'Journal of Financial Crime, 31(2), 416–426',
    links: [{ label: 'Read at the publisher', url: 'https://doi.org/10.1108/JFC-11-2022-0269' }],
  },
];
