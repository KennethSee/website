/**
 * Employment, newest first. One block per employer; an employer can have
 * several roles.
 *
 * To add an employer, copy one block and edit it. `summary` and `place` are
 * optional. `logo` is the file name (without extension) looked up in
 * src/assets/logos/; `initials` is shown until that file exists.
 */
export interface Role {
  title: string;
  place?: string;
  /** Shown flush right, for example 'May 2022 – Sep 2025' or '2022 – 2025'. */
  years: string;
}

export interface Employer {
  org: string;
  roles: Role[];
  summary?: string;
  logo?: string;
  initials: string;
}

export const experience: Employer[] = [
  {
    org: 'Future of Finance Institute',
    roles: [{ title: 'Principal Product Architect', place: 'Singapore', years: 'Dec 2026 – present' }],
    summary:
      'FFI was established by the Monetary Authority of Singapore in 2026 to help financial institutions adopt AI and tokenisation. I work on product and architecture for the safe use of AI agents in finance, building on the SAFR framework.',
    logo: 'ffi',
    initials: 'FFI',
  },
  {
    org: 'Monetary Authority of Singapore',
    roles: [
      {
        title: 'Assistant Director, Financial Infrastructure & Artificial Intelligence Office',
        years: 'Sep 2025 – Nov 2026',
      },
    ],
    summary:
      'Wholesale central bank digital currency infrastructure, payment system architecture, tokenisation, and safeguards for AI agents in finance.',
    logo: 'mas',
    initials: 'MAS',
  },
  {
    // Black Mountain Systems (Aug – Sep 2019) is folded into the first Allvue role.
    org: 'Allvue Systems',
    roles: [
      { title: 'Senior Business Analyst', place: 'Singapore', years: 'May 2022 – Sep 2025' },
      { title: 'Senior Implementations Associate', place: 'Singapore', years: 'Jun 2021 – May 2022' },
      { title: 'Implementation Specialist', place: 'San Diego', years: 'Aug 2019 – Jul 2020' },
    ],
    summary:
      'Software for alternative investment managers. I joined Black Mountain Systems a month before it merged with AltaReturn to form Allvue in September 2019. I designed implementations for asset managers’ credit research and trade management, integrated third-party APIs and built data pipelines, and later maintained and developed the Private Debt module.',
    logo: 'allvue',
    initials: 'AV',
  },
  {
    org: 'Millennium',
    roles: [{ title: 'Software Engineer', place: 'Singapore', years: 'Dec 2020 – Jan 2021' }],
    logo: 'millennium',
    initials: 'M',
  },
  {
    org: 'UBS',
    roles: [{ title: 'Business Analyst', place: 'New York', years: 'Jul 2018 – Dec 2018' }],
    summary:
      'Built programs to automate reporting and govern information flows, and reworked case data for a regulatory process, cutting the financial crimes team’s workload by more than 60%.',
    logo: 'ubs',
    initials: 'UBS',
  },
  {
    org: 'Cambodian Volunteers for Community Development Organization',
    roles: [{ title: 'Microfinance Analyst', place: 'Cambodia', years: 'Jul 2017 – Dec 2017' }],
    summary:
      'Built a loan tracking system for the microfinance programme, assessed portfolio risk and control gaps, and negotiated with the tax authorities to cut the organisation’s tax liability by 90%.',
    logo: 'cvcd',
    initials: 'CVCD',
  },
];
