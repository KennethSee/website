/**
 * "What I work on": a handful of themes, each with links to public work that
 * backs it up. Keep this to four or five.
 */
export interface FocusArea {
  title: string;
  summary: string;
  links: { label: string; url: string }[];
}

export const focusAreas: FocusArea[] = [
  {
    title: 'Payment and settlement systems',
    summary:
      'How large-value payment systems behave when their rules change: settlement queues, liquidity, and what a shared ledger does to both. PSSimPy, the open-source Python simulator I developed with co-authors at NUS and Bank Indonesia, lets these designs be tested before anyone builds them.',
    links: [
      { label: 'PSSimPy on GitHub', url: 'https://github.com/KennethSee/PSSimPy' },
      { label: 'Design paper (ICIS 2024)', url: 'https://aisel.aisnet.org/icis2024/blockchain/blockchain/10' },
      { label: 'Simulator demo (AAMAS 2025)', url: 'https://aamas.csc.liv.ac.uk/Proceedings/aamas2025/pdfs/p3047.pdf' },
    ],
  },
  {
    title: 'Tokenised money and programmable compliance',
    summary:
      'How compliance rules can be enforced by the payment itself, at the moment it executes, instead of being checked afterwards. My recent work applies this to stablecoin payments made by AI agents.',
    links: [{ label: 'Compliance-aware agentic payments (arXiv, 2026)', url: 'https://arxiv.org/abs/2605.00071' }],
  },
  {
    title: 'Safeguards for AI agents in finance',
    summary:
      'What should be checked, approved and recorded before an AI agent acts with real money. I am a co-author of Safeguards for Agentic Finance at Runtime (SAFR), the industry white paper published by the Monetary Authority of Singapore in 2026.',
    links: [
      {
        label: 'SAFR white paper (MAS)',
        url: 'https://www.mas.gov.sg/publications/monographs-or-information-paper/2026/safeguards-for-agentic-finance-at-runtime',
      },
    ],
  },
  {
    title: 'Financial crime and fraud',
    summary:
      'Where anti-money-laundering controls fall short against Bitcoin mixers, and how generative AI can help people recognise a scam conversation while it is happening.',
    links: [
      { label: 'The Satoshi laundromat (Journal of Financial Crime)', url: 'https://doi.org/10.1108/JFC-11-2022-0269' },
      { label: 'ScamGPT-J (ICIS 2024)', url: 'https://aisel.aisnet.org/icis2024/humtechinter/humtechinter/14' },
    ],
  },
];
