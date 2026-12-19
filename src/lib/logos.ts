/**
 * Logos. Finds the file for each logo and prepares it when the site is built:
 *
 * - White, light grey or checkerboard backgrounds and empty margins are
 *   removed, so every logo sits directly on the page.
 * - A logo that is a solid coloured block (MAS, Millennium, ACCA) keeps its block.
 * - A one-colour version is made too, which the page tints with its own ink
 *   colour. It is used in dark mode, where dark lettering would disappear, and
 *   everywhere if logoStyle in src/data/experience.ts is set to 'ink'.
 *
 * Your files in src/assets/logos/ are never changed. Nothing here needs editing.
 */
import sharp from 'sharp';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/logos/*.{svg,png,webp,avif,jpg,jpeg}', {
  eager: true,
});

export interface Logo {
  /** Width divided by height, once empty margins are trimmed. */
  ratio: number;
  /** True for a logo that is a solid coloured block. */
  block: boolean;
  /** The logo in its own colours ('colour') or the one-colour version ('ink'), `width` pixels wide, as WebP. */
  image(kind: LogoKind, width: number): Promise<Uint8Array>;
}

export type LogoKind = 'colour' | 'ink';

/** "../assets/logos/nus.jpg" -> "nus" */
const nameOf = (key: string) => key.slice(key.lastIndexOf('/') + 1).replace(/\.[^.]+$/, '');

/** The names of the logo files in src/assets/logos/, without extensions. */
export function logoNames(): string[] {
  return Object.keys(files).map(nameOf);
}

/** How big a square logo is drawn, in CSS pixels. */
export const LOGO_SQUARE = 40;

/**
 * How big a logo is drawn, in CSS pixels. Logos of different shapes are sized
 * to look balanced: a square logo is LOGO_SQUARE tall, and a wide one trades
 * height for width, up to 2.4 times as wide as a square one.
 */
export function logoLayout(logo: Logo) {
  const square = LOGO_SQUARE;
  let height = Math.min(square, square / Math.sqrt(logo.ratio));
  let width = height * logo.ratio;
  if (width > square * 2.4) {
    width = square * 2.4;
    height = width / logo.ratio;
  }
  // A solid block looks heavier than a logo on a clear background.
  if (logo.block) {
    width *= 0.9;
    height *= 0.9;
  }
  return { width, height, pixels: Math.round(width * 2) };
}

/** The address of a prepared logo image (made by src/pages/logos/[file].ts). */
export function logoFile(name: string, kind: LogoKind, pixels: number): string {
  return `/logos/${name}-${kind}-${pixels}.webp`;
}

const prepared = new Map<string, Promise<Logo | undefined>>();

/** The logo saved as src/assets/logos/<slug>.*, if there is one. */
export function findLogo(slug: string | undefined): Promise<Logo | undefined> {
  const match = Object.entries(files).find(([key]) => nameOf(key) === slug);
  if (!slug || !match) return Promise.resolve(undefined);
  const [key, module] = match;
  if (!prepared.has(key)) {
    // Astro gives each image's location on disk; without it the initials show instead.
    const file = (module.default as ImageMetadata & { fsPath?: string }).fsPath;
    prepared.set(key, file ? prepare(file).catch(() => undefined) : Promise.resolve(undefined));
  }
  return prepared.get(key)!;
}

/** Logos are cleaned at this size (longest side, in pixels), then scaled down for the page. */
const WORKING_SIZE = 720;

function smooth(value: number, from: number, to: number): number {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

async function prepare(file: string): Promise<Logo | undefined> {
  const { data, info } = await sharp(file, { density: 300 })
    .resize({ width: WORKING_SIZE, height: WORKING_SIZE, fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;
  const original = new Uint8Array(data);
  const px = new Uint8Array(data);
  const at = (x: number, y: number) => (y * w + x) * 4;
  const luminance = (b: Uint8Array, i: number) => (0.2126 * b[i] + 0.7152 * b[i + 1] + 0.0722 * b[i + 2]) / 255;

  // How close a pixel is to white or a light grey with no colour, from 0 to 1.
  const whiteness = (i: number) => {
    const low = Math.min(px[i], px[i + 1], px[i + 2]);
    const spread = Math.max(px[i], px[i + 1], px[i + 2]) - low;
    return smooth(low, 165, 195) * (1 - smooth(spread, 14, 40));
  };

  // 1. If the image's edge is white, light grey or transparent, that is its
  //    background: fade out every white or light grey pixel. This also clears
  //    a checkerboard saved from a preview of a transparent image.
  const edge: number[] = [];
  for (let x = 0; x < w; x++) edge.push(at(x, 0), at(x, h - 1));
  for (let y = 0; y < h; y++) edge.push(at(0, y), at(w - 1, y));
  const blankEdge = edge.filter((i) => px[i + 3] < 24 || whiteness(i) > 0.5).length / edge.length > 0.6;
  if (blankEdge) {
    for (let i = 0; i < px.length; i += 4) px[i + 3] = Math.round(px[i + 3] * (1 - whiteness(i)));
  }

  // 2. Trim the empty margins.
  let x0 = w;
  let y0 = h;
  let x1 = -1;
  let y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (px[at(x, y) + 3] >= 24) {
        x0 = Math.min(x0, x);
        x1 = Math.max(x1, x);
        y0 = Math.min(y0, y);
        y1 = Math.max(y1, y);
      }
    }
  }
  if (x1 < 0) return undefined;
  const cw = x1 - x0 + 1;
  const ch = y1 - y0 + 1;

  // 3. Is it a solid coloured block? Look at a ring just inside the trimmed edge.
  const inset = Math.max(2, Math.round(Math.min(cw, ch) * 0.03));
  const ring: number[] = [];
  for (let x = x0 + inset; x <= x1 - inset; x++) ring.push(at(x, y0 + inset), at(x, y1 - inset));
  for (let y = y0 + inset; y <= y1 - inset; y++) ring.push(at(x0 + inset, y), at(x1 - inset, y));
  const opaque = ring.filter((i) => original[i + 3] > 200);
  const blockColour = [0, 1, 2].map((c) => {
    const values = opaque.map((i) => original[i + c]).sort((a, b) => a - b);
    return values[Math.floor(values.length / 2)] ?? 255;
  });
  const near = opaque.filter(
    (i) =>
      Math.hypot(original[i] - blockColour[0], original[i + 1] - blockColour[1], original[i + 2] - blockColour[2]) < 40,
  ).length;
  const block = ring.length > 0 && opaque.length / ring.length > 0.85 && near / ring.length > 0.8;

  // 4. The colour version, and the one-colour version: how strongly each pixel
  //    stands out from the background (or from the block's own colour).
  const blockLuminance = (0.2126 * blockColour[0] + 0.7152 * blockColour[1] + 0.0722 * blockColour[2]) / 255;
  const blockRange = Math.max(blockLuminance, 1 - blockLuminance);
  const colour = new Uint8Array(cw * ch * 4);
  const ink = new Uint8Array(cw * ch * 4);
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const i = at(x + x0, y + y0);
      const o = (y * cw + x) * 4;
      const source = block ? original : px;
      colour[o] = source[i];
      colour[o + 1] = source[i + 1];
      colour[o + 2] = source[i + 2];
      colour[o + 3] = source[i + 3];

      const onRim = x < inset || y < inset || x >= cw - inset || y >= ch - inset;
      const strength = block
        ? onRim
          ? 0
          : smooth(Math.abs(luminance(original, i) - blockLuminance) / blockRange, 0.15, 0.85)
        : smooth(1 - luminance(original, i), 0.2, 0.9);
      ink[o] = 255;
      ink[o + 1] = 255;
      ink[o + 2] = 255;
      ink[o + 3] = Math.round((original[i + 3] / 255) * strength * 255);
    }
  }

  const cache = new Map<string, Promise<Uint8Array>>();
  const encode = (kind: LogoKind, width: number) => {
    const key = `${kind}${width}`;
    if (!cache.has(key)) {
      const image = sharp(kind === 'ink' ? ink : colour, { raw: { width: cw, height: ch, channels: 4 } }).resize({
        width: Math.max(1, Math.min(width, cw)),
      });
      const output = kind === 'ink' ? image.webp({ lossless: true }) : image.webp({ quality: 92, alphaQuality: 100 });
      cache.set(key, output.toBuffer());
    }
    return cache.get(key)!;
  };

  return { ratio: cw / ch, block, image: encode };
}
