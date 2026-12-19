/**
 * Draws the guilloché frame around the portrait on Home: the fine interlaced
 * line work printed round the portraits on banknotes. Everything is computed
 * at build time into plain SVG.
 *
 * Each band is one curve plus rotated copies of it, so the markup stays small.
 * The middle of the frame (up to INNER_RADIUS) is left clear for the photo.
 */

const CENTRE = 500;

/** Radius of the clear middle, out of 500. Medallion.astro sizes the photo from this. */
export const INNER_RADIUS = 330;

type Point = [number, number];

const round = (value: number) => Math.round(value * 10) / 10;

function pathData(points: Point[]): string {
  const [first, ...rest] = points;
  if (!first) return '';
  return `M${round(first[0])} ${round(first[1])}${rest.map(([x, y]) => ` ${round(x)} ${round(y)}`).join('')}Z`;
}

/** A wave running round a circle: r = radius + amplitude * sin(lobes * angle). */
function waveRing(radius: number, amplitude: number, lobes: number, stepsPerLobe: number): string {
  const count = lobes * stepsPerLobe;
  const points: Point[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const r = radius + amplitude * Math.sin(lobes * angle);
    points.push([CENTRE + r * Math.cos(angle), CENTRE + r * Math.sin(angle)]);
  }
  return pathData(points);
}

/** A small circle rolling round a large one, which draws a ring of loops. */
function loopRing(radius: number, loopRadius: number, loops: number, stepsPerLoop: number): string {
  const turns = loops + 1;
  const count = loops * stepsPerLoop;
  const points: Point[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    points.push([
      CENTRE + radius * Math.cos(angle) + loopRadius * Math.cos(turns * angle),
      CENTRE + radius * Math.sin(angle) + loopRadius * Math.sin(turns * angle),
    ]);
  }
  return pathData(points);
}

function copies(id: string, count: number, stepDegrees: number, opacity: number): string {
  let uses = '';
  for (let i = 0; i < count; i++) {
    uses += `<use href="#${id}" transform="rotate(${round(i * stepDegrees)} ${CENTRE} ${CENTRE})"/>`;
  }
  return `<g opacity="${opacity}">${uses}</g>`;
}

const ring = (r: number, opacity: number) => `<circle cx="${CENTRE}" cy="${CENTRE}" r="${r}" opacity="${opacity}"/>`;

export interface RosetteOptions {
  /** Prefix for element ids, so two frames on one page do not clash. */
  idPrefix: string;
  /** Repeated round the inner edge in very small capitals, like banknote microprinting. */
  microtext: string;
}

/** The inside of an <svg viewBox="0 0 1000 1000">. Lines use currentColor. */
export function rosette({ idPrefix, microtext }: RosetteOptions): string {
  const id = (name: string) => `${idPrefix}-${name}`;

  const wave = { lobes: 36, copies: 8 };
  const rope = { loops: 72, copies: 3 };

  // A ring of text has to fill the circle exactly, so the phrase is repeated
  // and then stretched to the circumference.
  const textRadius = 345;
  const circumference = 2 * Math.PI * textRadius;
  const phrase = `${microtext.toUpperCase()} \u2022 `;
  const repeats = Math.max(1, Math.round(circumference / (phrase.length * 8.8)));
  const ringText = phrase.repeat(repeats);

  return [
    `<defs>`,
    `<path id="${id('wave')}" d="${waveRing(392, 17, wave.lobes, 10)}"/>`,
    `<path id="${id('rope')}" d="${loopRing(447, 13, rope.loops, 14)}"/>`,
    `<path id="${id('text')}" d="M${CENTRE} ${CENTRE - textRadius} a${textRadius} ${textRadius} 0 1 1 0 ${2 * textRadius} a${textRadius} ${textRadius} 0 1 1 0 -${2 * textRadius}"/>`,
    `</defs>`,
    `<g fill="none" stroke="currentColor">`,
    ring(INNER_RADIUS + 4, 0.7),
    ring(364, 0.45),
    copies(id('wave'), wave.copies, 360 / (wave.lobes * wave.copies), 0.85),
    ring(421, 0.45),
    copies(id('rope'), rope.copies, 360 / (rope.copies * rope.loops), 0.75),
    ring(473, 0.55),
    ring(481, 0.35),
    `</g>`,
    `<text fill="currentColor" font-size="12" font-weight="600" opacity="0.8">`,
    `<textPath href="#${id('text')}" textLength="${round(circumference - 4)}" lengthAdjust="spacing">${ringText}</textPath>`,
    `</text>`,
  ].join('');
}
