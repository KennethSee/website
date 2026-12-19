/**
 * Small helpers shared by the pages. Nothing here needs editing for content changes.
 */
import { profile } from '../data/profile';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a path with the address the site is published under (for example "/website"). */
export function withBase(path: string): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** The tabs, in order. `id` is what each page passes to the layout to mark itself active. */
export const tabs = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'projects', label: 'Projects', path: '/projects/' },
  { id: 'bio', label: 'Bio', path: '/bio/' },
] as const;

export type TabId = (typeof tabs)[number]['id'];

const cvFiles = import.meta.glob<string>('../assets/cv.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** The address of src/assets/cv.pdf, if the file exists. */
export const cvUrl: string | undefined = Object.values(cvFiles)[0];

const portraits = import.meta.glob<{ default: ImageMetadata }>('../assets/portrait.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

/** src/assets/portrait.*, if the file exists. */
export const portrait: ImageMetadata | undefined = Object.values(portraits)[0]?.default;

/** "Kenneth See" -> "KS" */
export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
    .slice(0, 3);
}

/** "Kenneth See" -> "Kenneth-See", for the names of downloaded files. */
export function fileName(name: string): string {
  return name.trim().replace(/\s+/g, '-');
}

/** How many words a piece of text has. Shown next to each bio. */
export function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/** ['A', 'B', 'C'] -> "A, B and C" */
export function listOf(items: string[]): string {
  return new Intl.ListFormat('en-GB', { type: 'conjunction' }).format(items);
}

/**
 * Your email address, reversed and then Base64-encoded, so it never appears in
 * the built pages, where address-harvesting bots look for it. The script at
 * the end of Base.astro turns it back into a normal link in the visitor's browser.
 */
export const scrambledEmail = btoa([...`${profile.email.name}@${profile.email.domain}`].reverse().join(''));
