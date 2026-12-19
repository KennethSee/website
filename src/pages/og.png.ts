/**
 * The image shown when a link to the site is shared, for example on LinkedIn
 * or in a message: your name, letters and a line about your work beside the
 * guilloché frame. With a photo (src/assets/portrait.jpg) the photo is placed
 * in the frame when the site is built; without one, your initials show.
 *
 * The lettering is drawn in advance in src/assets/share/ (frame.png has an
 * empty frame, monogram.png has your initials in it). Nothing here needs editing.
 */
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { portrait } from '../lib/site';

type Located = ImageMetadata & { fsPath?: string };

const templates = import.meta.glob<{ default: ImageMetadata }>('../assets/share/*.png', { eager: true });

/** Where a template is on disk. */
function template(name: 'frame' | 'monogram'): string | undefined {
  const entry = Object.entries(templates).find(([key]) => key.endsWith(`/${name}.png`));
  return (entry?.[1].default as Located | undefined)?.fsPath;
}

/** The clear middle of the frame in the templates, in pixels. */
const PHOTO = { centreX: 925, centreY: 315, radius: 165 };

/** Your photo as a circle, cropped the way Home crops it (centred, slightly above the middle). */
async function photoDisc(file: string): Promise<Uint8Array> {
  const size = PHOTO.radius * 2;
  const { width = size, height = size } = await sharp(file).rotate().metadata();
  const side = Math.min(width, height);
  const crop = {
    left: Math.round((width - side) * 0.5),
    top: Math.round((height - side) * 0.3),
    width: side,
    height: side,
  };
  const circle = new TextEncoder().encode(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`,
  );
  const disc = await sharp(file)
    .rotate()
    .extract(crop)
    .resize(size, size)
    .composite([{ input: circle, blend: 'dest-in' }])
    .png()
    .toBuffer();
  return new Uint8Array(disc);
}

export const GET: APIRoute = async () => {
  const frame = template('frame');
  const monogram = template('monogram');
  const photo = (portrait as Located | undefined)?.fsPath;

  let image: Uint8Array | undefined;
  if (photo && frame) {
    const disc = await photoDisc(photo);
    image = new Uint8Array(
      await sharp(frame)
        .composite([{ input: disc, left: PHOTO.centreX - PHOTO.radius, top: PHOTO.centreY - PHOTO.radius }])
        .png({ compressionLevel: 9 })
        .toBuffer(),
    );
  } else if (monogram) {
    image = new Uint8Array(await sharp(monogram).png({ palette: true, compressionLevel: 9 }).toBuffer());
  }

  if (!image) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/png' } });
};
