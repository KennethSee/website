/**
 * Small helpers shared by the pages. Nothing here needs editing for content changes.
 */

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a path with the address the site is published under (for example "/website"). */
export function withBase(path: string): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** The tabs, in order. `id` is what each page passes to the layout to mark itself active. */
export const tabs = [
  { id: 'about', label: 'About', path: '/' },
  { id: 'work', label: 'Work', path: '/work/' },
  { id: 'experience', label: 'Experience', path: '/experience/' },
  { id: 'publications', label: 'Publications', path: '/publications/' },
  { id: 'engage', label: 'Engage', path: '/engage/' },
] as const;

export type TabId = (typeof tabs)[number]['id'];

/** "nus.svg" -> "nus" */
function stem(filePath: string): string {
  return (filePath.split('/').pop() ?? '').replace(/\.[^.]+$/, '');
}

const logoFiles = import.meta.glob<string>('../assets/logos/*.{svg,png,webp,avif,jpg,jpeg}', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** The address of the logo file saved as src/assets/logos/<slug>.*, if there is one. */
export function findLogo(slug: string | undefined): string | undefined {
  if (!slug) return undefined;
  const match = Object.entries(logoFiles).find(([filePath]) => stem(filePath) === slug);
  return match?.[1];
}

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
