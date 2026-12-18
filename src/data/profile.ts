/**
 * Who you are. Used at the top of the page, in the contact section, and in the
 * summary that search engines and link previews show.
 */
export const profile = {
  name: 'Kenneth See',
  postnominals: 'PhD, FCCA',
  location: 'Singapore',
  languages: 'English and Mandarin',

  /** One sentence, shown large under your name. */
  statement:
    'I work on how money moves: payment and settlement systems, tokenised money, and safeguards for AI agents in finance.',

  /** Short paragraphs shown under the statement. */
  intro: [
    'I am Principal Product Architect at the Future of Finance Institute in Singapore. I joined from the Monetary Authority of Singapore, where I was an Assistant Director in the Financial Infrastructure & Artificial Intelligence Office. My work has covered wholesale central bank digital currency, payment system architecture, tokenisation, and runtime safeguards for AI agents.',
    'Earlier I spent more than five years at Allvue Systems, implementing and developing software for private debt and credit managers. I hold a PhD in Digital Financial Technology from the National University of Singapore and am a Fellow of the ACCA. My research has appeared in the Journal of Financial Crime and at the ICIS and AAMAS conferences.',
  ],

  email: 'ksee@alumni.upenn.edu',

  /** Profile links. Leave a url empty ('') and that link is not shown. */
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kennethseedehui' },
    { label: 'GitHub', url: 'https://github.com/KennethSee' },
    { label: 'Google Scholar', url: '' },
    { label: 'ORCID', url: '' },
  ],

  /** One or two lines for search results and link previews. */
  description:
    'Kenneth See works on payment systems, tokenised money and safeguards for AI agents in finance. Principal Product Architect at the Future of Finance Institute, Singapore.',

  /** Shown in the footer. */
  disclaimer: 'Views expressed here are my own and do not represent my employers.',
};
