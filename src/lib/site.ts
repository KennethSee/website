/**
 * Small helpers shared by the pages. Nothing here needs editing for content changes.
 */

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a path with the address the site is published under (for example "/website"). */
export function withBase(path: string): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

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
