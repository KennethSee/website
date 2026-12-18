/**
 * Who you are. Shown on the About tab, in the footer, and in the summary that
 * search engines and link previews use.
 */
export const profile = {
  name: 'Kenneth See',
  postnominals: 'PhD, FCCA',

  /** One sentence, shown large under your name. */
  statement:
    'I work on how money moves: payment systems, tokenised money, and safeguards for AI agents in finance.',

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
    'Kenneth See works on payment systems, tokenised money and safeguards for AI agents in finance. Principal Product Architect at the Future of Finance Institute.',

  /** Shown in the footer. */
  disclaimer: 'Views are my own.',
};
