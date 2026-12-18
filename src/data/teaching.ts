/**
 * Teaching and speaking.
 *
 * `topics` is what you offer. `teaching` and `talks` are your record; each is
 * shown as soon as it has at least one entry, and hidden while it is empty.
 */

/** Sentence shown at the top of the section. */
export const teachingIntro =
  'I am available for guest lectures, executive workshops and conference talks. Sessions can be pitched for students, practitioners or senior management.';

export interface Topic {
  title: string;
  summary: string;
}

export const topics: Topic[] = [
  {
    title: 'How large-value payment systems work',
    summary: 'Real-time gross settlement, queues and liquidity, with hands-on simulation in PSSimPy.',
  },
  {
    title: 'Wholesale CBDC and tokenised money',
    summary: 'The main designs, what each one changes for banks and central banks, and the trade-offs between them.',
  },
  {
    title: 'Tokenisation and programmable compliance',
    summary: 'How compliance rules can be built into tokenised assets and payments, and where that is hard.',
  },
  {
    title: 'AI agents in finance',
    summary: 'Runtime safeguards, human oversight and audit: what the SAFR framework proposes and how to apply it.',
  },
  {
    title: 'Crypto-asset financial crime',
    summary: 'Mixers, tracing, and the limits of current anti-money-laundering methods.',
  },
  {
    title: 'Blockchain engineering for financial infrastructure',
    summary: 'Permissioned Ethereum networks with Besu, from design to operation.',
  },
];

export interface Course {
  title: string;
  org: string;
  place?: string;
  years?: string;
  summary?: string;
  logo?: string;
  initials: string;
}

/** Courses, modules and workshops you have taught, newest first. */
export const teaching: Course[] = [
  // {
  //   title: 'Course or workshop name',
  //   org: 'Institution',
  //   years: '2024 – 2025',
  //   summary: 'Your role (lecturer, teaching assistant, guest lecturer) and the audience.',
  //   logo: 'nus',
  //   initials: 'NUS',
  // },
];

export interface Talk {
  title: string;
  event: string;
  year: string;
  url?: string;
}

/** Talks and panels, newest first. */
export const talks: Talk[] = [
  // {
  //   title: 'Talk title',
  //   event: 'Event name, city',
  //   year: '2026',
  //   url: 'https://link-to-recording-or-slides',
  // },
];
