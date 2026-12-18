/**
 * Draws the guilloché rosette on the About tab: the fine interlaced line work
 * printed on banknotes. Everything is computed at build time into plain SVG.
 *
 * Each band is one curve plus rotated copies of it, so the markup stays small.
 */

const CENTRE = 500;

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

export interface RosetteOptions {
  /** Prefix for element ids, so two rosettes on one page do not clash. */
  idPrefix: string;
  /** Repeated round the inner ring in very small capitals. */
  microtext: string;
}

/** The inside of an <svg viewBox="0 0 1000 1000">. Lines use currentColor. */
export function rosette({ idPrefix, microtext }: RosetteOptions): string {
  const id = (name: string) => `${idPrefix}-${name}`;

  const outer = { lobes: 40, copies: 9 };
  const rope = { loops: 60, copies: 3 };
  const inner = { lobes: 28, copies: 8 };

  // A ring of text has to fill the circle exactly, so the phrase is repeated
  // and then stretched to the circumference.
  const ringRadius = 268;
  const circumference = 2 * Math.PI * ringRadius;
  const phrase = `${microtext.toUpperCase()} \u2022 `;
  const repeats = Math.max(1, Math.round(circumference / (phrase.length * 9.6)));
  const ringText = phrase.repeat(repeats);

  return [
    `<defs>`,
    `<path id="${id('outer')}" d="${waveRing(438, 30, outer.lobes, 10)}"/>`,
    `<path id="${id('rope')}" d="${loopRing(372, 15, rope.loops, 14)}"/>`,
    `<path id="${id('inner')}" d="${waveRing(318, 20, inner.lobes, 10)}"/>`,
    `<path id="${id('text-ring')}" d="M${CENTRE} ${CENTRE - ringRadius} a${ringRadius} ${ringRadius} 0 1 1 0 ${2 * ringRadius} a${ringRadius} ${ringRadius} 0 1 1 0 -${2 * ringRadius}"/>`,
    `</defs>`,
    `<g fill="none" stroke="currentColor" vector-effect="non-scaling-stroke">`,
    `<circle cx="${CENTRE}" cy="${CENTRE}" r="482" opacity="0.55"/>`,
    `<circle cx="${CENTRE}" cy="${CENTRE}" r="474" opacity="0.35"/>`,
    copies(id('outer'), outer.copies, 360 / (outer.lobes * outer.copies), 0.9),
    `<circle cx="${CENTRE}" cy="${CENTRE}" r="400" opacity="0.45"/>`,
    copies(id('rope'), rope.copies, 360 / (rope.copies * rope.loops), 0.75),
    `<circle cx="${CENTRE}" cy="${CENTRE}" r="342" opacity="0.45"/>`,
    copies(id('inner'), inner.copies, 360 / (inner.lobes * inner.copies), 0.85),
    `<circle cx="${CENTRE}" cy="${CENTRE}" r="292" opacity="0.5"/>`,
    `<circle cx="${CENTRE}" cy="${CENTRE}" r="246" opacity="0.5"/>`,
    `</g>`,
    `<text fill="currentColor" font-size="13" font-weight="600" opacity="0.8">`,
    `<textPath href="#${id('text-ring')}" textLength="${round(circumference - 4)}" lengthAdjust="spacing">${ringText}</textPath>`,
    `</text>`,
  ].join('');
}
