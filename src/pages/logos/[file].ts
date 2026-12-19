/**
 * Makes the logo images the pages use (see src/lib/logos.ts): one file per
 * logo and version, such as /logos/nus-colour-119.webp. Nothing here needs editing.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { findLogo, logoFile, logoLayout, logoNames, type LogoKind } from '../../lib/logos';

export const getStaticPaths = (async () => {
  const paths = [];
  for (const name of logoNames()) {
    const logo = await findLogo(name);
    if (!logo) continue;
    const { pixels } = logoLayout(logo);
    for (const kind of ['colour', 'ink'] as LogoKind[]) {
      const file = logoFile(name, kind, pixels).split('/').pop()!;
      paths.push({ params: { file }, props: { name, kind, pixels } });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { name, kind, pixels } = props as { name: string; kind: LogoKind; pixels: number };
  const logo = await findLogo(name);
  if (!logo) return new Response(null, { status: 404 });
  const body = await logo.image(kind, pixels);
  return new Response(new Uint8Array(body), { headers: { 'Content-Type': 'image/webp' } });
};
