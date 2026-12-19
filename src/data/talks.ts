/**
 * Talks and teaching: keynotes, talks, panels, guest lectures, courses and
 * workshops. While this list is empty nothing is shown. Add one entry and a
 * "Talks and teaching" section appears on Home, below "What I work on".
 *
 * Newest first. Each entry looks like this (copy it inside the square
 * brackets at the bottom, then replace the text between the quotes):
 *
 *   {
 *     kind: 'Guest lecture',
 *     title: 'Title of the talk, lecture or course',
 *     host: 'The event, university or organisation',
 *     year: '2027',
 *     links: [{ label: 'Event page', url: 'https://...' }],
 *   },
 *
 * - `kind`: one of the kinds listed in TalkKind below.
 * - `links`: optional. Event page, slides or recording; leave it out if there are none.
 */
export type TalkKind = 'Keynote' | 'Talk' | 'Panel' | 'Guest lecture' | 'Course' | 'Workshop';

export interface Talk {
  kind: TalkKind;
  title: string;
  host: string;
  year: string;
  links?: { label: string; url: string }[];
}

export const talks: Talk[] = [];
