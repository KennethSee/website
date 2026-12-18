/**
 * The Work tab: themes, each with projects, each with the outputs that came
 * out of it.
 *
 * To add an output, copy one { type, title, where, url } block. `also` holds
 * extra links to the same output, such as a PDF or a second copy.
 * Types: 'Library', 'Paper', 'Demo paper', 'Preprint', 'White paper', 'Article', 'Talk', 'Dataset'.
 */
export type OutputType = 'Library' | 'Paper' | 'Demo paper' | 'Preprint' | 'White paper' | 'Article' | 'Talk' | 'Dataset';

export interface Output {
  type: OutputType;
  title: string;
  where: string;
  url: string;
  also?: { label: string; url: string }[];
}

export interface Project {
  title: string;
  summary?: string;
  outputs: Output[];
}

export interface Theme {
  /** Used in links to the theme, for example /work/#payments */
  id: string;
  title: string;
  summary: string;
  projects: Project[];
}

export const themes: Theme[] = [
  {
    id: 'payments',
    title: 'Payment systems',
    summary: 'How settlement systems behave, and how to test new designs before they are built.',
    projects: [
      {
        title: 'RTGS simulation',
        summary: 'PSSimPy, an open-source simulator for large-value payment systems.',
        outputs: [
          {
            type: 'Library',
            title: 'PSSimPy',
            where: 'GitHub',
            url: 'https://github.com/KennethSee/PSSimPy',
            also: [{ label: 'PyPI', url: 'https://pypi.org/project/PSSimPy/' }],
          },
          {
            type: 'Paper',
            title: 'Designing the simulator',
            where: 'ICIS 2024',
            url: 'https://aisel.aisnet.org/icis2024/blockchain/blockchain/10',
          },
          {
            type: 'Demo paper',
            title: 'Blockchain in large-value payments',
            where: 'AAMAS 2025',
            url: 'https://aamas.csc.liv.ac.uk/Proceedings/aamas2025/pdfs/p3047.pdf',
          },
        ],
      },
    ],
  },
  {
    id: 'agentic-finance',
    title: 'Agentic finance',
    summary: 'What it takes for AI agents to act on money safely.',
    projects: [
      {
        title: 'SAFR',
        summary: 'Safeguards for Agentic Finance at Runtime: what to check, approve and record before an agent acts.',
        outputs: [
          {
            type: 'White paper',
            title: 'SAFR white paper',
            where: 'MAS, 2026',
            url: 'https://www.mas.gov.sg/publications/monographs-or-information-paper/2026/safeguards-for-agentic-finance-at-runtime',
            also: [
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
            type: 'Preprint',
            title: 'Compliance-aware agentic payments',
            where: 'arXiv, 2026',
            url: 'https://arxiv.org/abs/2605.00071',
          },
        ],
      },
    ],
  },
  {
    id: 'financial-crime',
    title: 'Financial crime',
    summary: 'How fraud and money laundering exploit new technology, and how to counter them.',
    projects: [
      {
        title: 'AI against messaging scams',
        summary: 'Generative AI that helps people recognise a scam conversation while it is happening.',
        outputs: [
          {
            type: 'Paper',
            title: 'ScamGPT-J',
            where: 'ICIS 2024',
            url: 'https://aisel.aisnet.org/icis2024/humtechinter/humtechinter/14',
            also: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2412.13528' }],
          },
          {
            type: 'Preprint',
            title: 'The ASR framework',
            where: 'arXiv, 2025',
            url: 'https://arxiv.org/abs/2507.17543',
          },
        ],
      },
      {
        title: 'Bitcoin mixers',
        summary: 'Why anti-money-laundering controls struggle with Bitcoin mixers.',
        outputs: [
          {
            type: 'Article',
            title: 'The Satoshi laundromat',
            where: 'Journal of Financial Crime, 2024',
            url: 'https://doi.org/10.1108/JFC-11-2022-0269',
          },
        ],
      },
    ],
  },
];
