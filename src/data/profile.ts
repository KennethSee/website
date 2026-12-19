/**
 * Who you are. Used on Home and Bio, in the footer of every tab, and in the
 * summary that search engines and link previews use.
 */
export const profile = {
  name: 'Kenneth See',
  postnominals: 'PhD, FCCA',

  /** One sentence, shown large under your name on Home. */
  statement:
    'I work across policy, industry and research on how money moves, from payment systems to AI agents in finance.',

  /**
   * The three sides of your work, shown under the opening sentence on Home.
   * `logos` are file names from src/assets/logos/, the same names used in experience.ts.
   */
  sides: [
    {
      title: 'Policy',
      logos: ['mas'],
      text: 'Previously Assistant Director at the Monetary Authority of Singapore',
    },
    {
      title: 'Industry',
      logos: ['allvue', 'millennium', 'ubs'],
      text: 'Business analysis and software engineering at Allvue Systems, Millennium and UBS',
    },
    {
      title: 'Research',
      logos: ['nus'],
      text: 'PhD in Digital Financial Technology from the National University of Singapore, with papers at ICIS and AAMAS',
    },
  ],

  /**
   * Your email address in two parts: before and after the @. Kept apart so the
   * whole address never appears in this file or in the built pages. Visitors
   * still see a normal, clickable address: a script rebuilds it in their browser.
   */
  email: { name: 'ksee', domain: 'alumni.upenn.edu' },

  /** Profile links, shown on Home and in the footer. Leave a url empty ('') and that link is not shown. */
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kennethseedehui' },
    { label: 'GitHub', url: 'https://github.com/KennethSee' },
    { label: 'Google Scholar', url: '' },
    { label: 'ORCID', url: '' },
  ],

  /**
   * Your biography, written in the third person so an organiser can paste it
   * into a programme or read it out as it is. Shown on the Bio tab, each with
   * a Copy button and its word count.
   * - short: two or three sentences, about 50 words, for listings and introductions.
   * - long: a few short paragraphs, about 150 words, for event and course pages.
   */
  bio: {
    short:
      'Kenneth See works across policy, industry and research on how money moves. He is Principal Product Architect at the Future of Finance Institute and was previously Assistant Director at the Monetary Authority of Singapore. He holds a PhD in Digital Financial Technology from the National University of Singapore and is a Fellow of ACCA.',
    long: [
      'Kenneth See works across policy, industry and research on how money moves. He is Principal Product Architect at the Future of Finance Institute, a public-private body set up by the Monetary Authority of Singapore (MAS) to help financial institutions adopt AI and tokenisation. He was previously Assistant Director in the MAS Financial Infrastructure and Artificial Intelligence Office, after industry roles at Allvue Systems, Millennium and UBS.',
      'His work spans payment system simulation, safeguards for AI agents in finance, and financial crime. He co-developed PSSimPy, an open-source simulator for large-value payment systems, and co-authored the MAS paper Safeguards for Agentic Finance at Runtime (SAFR). His research has appeared at ICIS and AAMAS and in the Journal of Financial Crime.',
      'He holds a PhD in Digital Financial Technology from the National University of Singapore, a Master of Computer and Information Technology from the University of Pennsylvania, and a BS in Business Administration from Northeastern University. He is a Fellow of ACCA and a Besu Certified Professional.',
    ],
  },

  /** Who took your photo, shown under it on the Bio tab. Leave '' to hide. */
  photoCredit: '',

  /** One or two lines for search results and link previews. */
  description:
    'Kenneth See works across policy, industry and research on how money moves, from payment systems to AI agents in finance. Principal Product Architect at the Future of Finance Institute.',

  /** Shown in the footer. */
  disclaimer: 'Views are my own.',
};
