/**
 * The Engage tab. Kept general on purpose.
 */
export const engage = {
  /** Shown large at the top of the tab. */
  statement: 'Open to a small number of engagements each year.',

  /** The kinds of engagement, shown as a short row. `icon` is one of: talk, teach, advise. */
  kinds: [
    { label: 'Talks and panels', icon: 'talk' },
    { label: 'Teaching and workshops', icon: 'teach' },
    { label: 'Advisory', icon: 'advise' },
  ],
} as const;
