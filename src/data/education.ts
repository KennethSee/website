/**
 * Degrees and professional qualifications.
 *
 * `years` and `summary` can be left empty (''). `logo` is the file name
 * (without extension) looked up in src/assets/logos/; `initials` is shown
 * until that file exists.
 */
export interface Credential {
  title: string;
  org: string;
  place?: string;
  years?: string;
  summary?: string;
  logo?: string;
  initials: string;
}

export const education: Credential[] = [
  {
    title: 'PhD in Digital Financial Technology',
    org: 'National University of Singapore',
    years: '2022 – 2025',
    summary: 'Asian Institute of Digital Finance.',
    logo: 'nus',
    initials: 'NUS',
  },
  {
    title: 'Master of Computer and Information Technology (MCIT)',
    org: 'University of Pennsylvania',
    years: '2020 – 2021',
    summary: '',
    logo: 'penn',
    initials: 'Penn',
  },
  {
    title: 'BS in Business Administration',
    org: 'Northeastern University',
    years: '2015 – 2019',
    summary: '',
    logo: 'northeastern',
    initials: 'NU',
  },
];

export const qualifications: Credential[] = [
  {
    title: 'Fellow Chartered Certified Accountant (FCCA)',
    org: 'Association of Chartered Certified Accountants (ACCA)',
    years: '',
    summary: '',
    logo: 'acca',
    initials: 'ACCA',
  },
  {
    title: 'Besu Certified Professional (BCP)',
    org: 'The Linux Foundation and LF Decentralized Trust',
    years: '',
    summary: 'Building and running networks on Besu, the open-source Ethereum client.',
    logo: 'lf-decentralized-trust',
    initials: 'LF',
  },
];
