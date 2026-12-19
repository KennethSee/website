/**
 * Career, education and credentials, shown on the Bio tab. One line each.
 * Your current role (the first entry in `employment`) is also shown on Home.
 *
 * `logo` is the file name (without extension) looked up in src/assets/logos/.
 * Until that file exists, a small square shows `initials`.
 */

/**
 * How logos are shown, on Home and on the Bio tab:
 * 'colour': in their own colours. In dark mode they switch to one light colour,
 *           so dark lettering stays readable.
 * 'ink':    every logo in the page's ink colour, in light and dark mode.
 */
export const logoStyle: 'colour' | 'ink' = 'colour';
export interface Item {
  /** Shown in bold: the organisation, institution or credential. */
  name: string;
  /** Shown below: your role, degree or the issuing body. */
  detail: string;
  /** Shown on the right. Leave '' to hide. */
  years: string;
  logo?: string;
  initials: string;
}

/** Newest first. */
export const employment: Item[] = [
  {
    name: 'Future of Finance Institute',
    detail: 'Principal Product Architect',
    years: '2026 – present',
    logo: 'ffi',
    initials: 'FFI',
  },
  {
    name: 'Monetary Authority of Singapore',
    detail: 'Assistant Director',
    years: '2025 – 2026',
    logo: 'mas',
    initials: 'MAS',
  },
  {
    // Includes Black Mountain Systems, which merged into Allvue in 2019.
    name: 'Allvue Systems',
    detail: 'Senior Business Analyst',
    years: '2019 – 2025',
    logo: 'allvue',
    initials: 'AV',
  },
  {
    name: 'Millennium',
    detail: 'Software Engineer',
    years: '2020 – 2021',
    logo: 'millennium',
    initials: 'M',
  },
  {
    name: 'UBS',
    detail: 'Business Analyst',
    years: '2018',
    logo: 'ubs',
    initials: 'UBS',
  },
  {
    name: 'Cambodian Volunteers for Community Development',
    detail: 'Microfinance Analyst',
    years: '2017',
    logo: 'cvcd',
    initials: 'CVCD',
  },
];

/** Newest first. */
export const education: Item[] = [
  {
    name: 'National University of Singapore',
    detail: 'PhD in Digital Financial Technology',
    years: '2025',
    logo: 'nus',
    initials: 'NUS',
  },
  {
    name: 'University of Pennsylvania',
    detail: 'Master of Computer and Information Technology',
    years: '2021',
    logo: 'upenn',
    initials: 'Penn',
  },
  {
    name: 'Northeastern University',
    detail: 'BS in Business Administration',
    years: '2019',
    logo: 'northeastern',
    initials: 'NU',
  },
];

export const credentials: Item[] = [
  {
    name: 'Fellow Chartered Certified Accountant',
    detail: 'ACCA',
    years: '',
    logo: 'acca',
    initials: 'ACCA',
  },
  {
    name: 'Besu Certified Professional',
    detail: 'The Linux Foundation',
    years: '',
    logo: 'linux-foundation',
    initials: 'LF',
  },
];

/** Finds an organisation above by its logo name, for the logos on Home. */
export function organisation(logo: string): Item | undefined {
  return [...employment, ...education, ...credentials].find((item) => item.logo === logo);
}
