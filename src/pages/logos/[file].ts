/**
 * Makes the logo images the pages use (see src/lib/logos.ts): one file per
 * logo and version, such as /logos/nus-colour-119.webp. Nothing here needs editing.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { findLogo, logoFile, logoLayout, logoNames } from '../../lib/logos';

export const getStaticPaths = (async () => {
  const paths = [];
  for (const name of logoNames()) {
    const logo = await findLogo(name);
    if (!logo) continue;
    const { pixels } = logoLayout(logo);
    const file = logoFile(name, pixels).split('/').pop()!;
    paths.push({ params: { file }, props: { name, pixels } });
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { name, pixels } = props as { name: string; pixels: number };
  const logo = await findLogo(name);
  if (!logo) return new Response(null, { status: 404 });
  const body = await logo.image(pixels);
  return new Response(new Uint8Array(body), { headers: { 'Content-Type': 'image/webp' } });
};
