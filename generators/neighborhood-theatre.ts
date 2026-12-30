/**
 * Neighborhood Theatre, NoDa, Charlotte (1945 cinema, now a music venue) —
 * procedural, CC0-1.0.
 * bun generators/neighborhood-theatre.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres, placed at bearing 52°: the
 * model's +y runs back from East 36th Street along the outline's long side
 * (way/967830177, 16.9 × 33.6 m), so the street front is the model's south
 * face. The anchor is the outline's centroid.
 *
 * A small club is its front: a stepped parapet, taller in the middle, painted
 * all over with a mural of tangled animals; a three-sided marquee box over the
 * doors with the name on its narrow front face; flat attraction boards on the
 * wall either side; pale stucco below with dark doors and poster cases. Behind
 * it the auditorium is a plain box, its east wall painted black, pink and grey.
 *
 * The street slopes away behind the theatre: lidar puts the front sidewalk
 * 3.0 m above the lowest ground at the back, so the walls run down to y = 0
 * and the front starts at G.
 *
 * Lettering is the exception to "no lettering" in STYLE.md that the owner
 * asked for in the sign rework of 2026-12: the theatre's own name is lettered,
 * and the wall sign of the shop in its corner (Johnny Fly Co.) is drawn as part
 * of the painted wall. The boards that list changing shows stay blank.
 *
 * Rework (2026-12, signs)
 * - "NEIGHBORHOOD THEATRE" in black changeable letters on the marquee's front
 *   face (photo 1). A press photo of June 2026 (look-only) shows the same name
 *   and mural still up.
 * - The mural is redrawn from photo 1, squared up on the front, as its main
 *   shapes: the birds, the masks, the bear and the teal and yellow fields.
 *   It is by William Puckett, 2015 (https://artwalksclt.com/noda-starting-at-salud).
 * - The centre section and marquee move 1.5 m west, to x = 0: photo 1 squared
 *   up on the front has them at -3.5..3.5, the lidar at -4..3.5, and the
 *   NC OneMap orthophoto has them left of the middle too. OSM draws the
 *   marquee at 1.5.
 * - The mural no longer turns the corner: photo 2 shows the east wall black,
 *   then pink, and photo 3 grey at the back.
 * - The roof is white (orthophoto), not grey.
 *
 * Measured: the outline (OSM), every height (USGS 3DEP lidar, NC Phase 4
 * Mecklenburg 2016): sidewalk 3.0, marquee top 3.8 above it, parapets 6.95 and
 * 7.7, roof a shallow ridge from 9.3 to 10.3 above the lowest ground. The front
 * is 18-19 m wide in the lidar and the orthophoto against OSM's 16.9; the
 * outline is kept, as it is what the map hides.
 * Doubts: a 2008 photo has red neon round the marquee and blue light under it;
 * photo 1 shows a plain pale frame, so neither is drawn. The boards are lit
 * from behind, as in 2008. Where the pink wall turns grey is estimated.
 *
 * Photos (evidence)
 *  1 City Dweller 2, "Neighborhood Theatre Mid-April 2024", CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Neighborhood_Theatre_Mid-April_2024.jpg
 *  2 City Dweller 2, "Neighborhood Theatre along 36th St Mid-April 2024", CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Neighborhood_Theatre_along_36th_St_Mid-April_2024.jpg
 *  3 City Dweller 2, "Neighborhood Theatre alley Mid-April 2024", CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Neighborhood_Theatre_alley_Mid-April_2024.jpg
 *  4 James Willamor, "Neighborhood Theater, NoDa, Charlotte - panoramio", 2008, at night, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Neighborhood_Theater,_NoDa,_Charlotte_-_panoramio.jpg
 * Look only: CLTtoday, "Neighborhood Theatre to undergo eight-week renovation
 * project", June 2026.
 */
import { Pen, strokes, type Pt } from './lettering'
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { box, facing, flat, oval, rect, shape, type Face } from './venue-kit'

const X0 = -6.8, X1 = 10.1, Y0 = -16.1, Y1 = 17.5
const G = 3.0                 // front sidewalk above the lowest ground (lidar)
const XR = (X0 + X1) / 2      // the auditorium roof's ridge line
const Z_EAVE = 9.3            // auditorium roof at the side walls (lidar)
const Z_RIDGE = 10.3          // and on its centre line (lidar)
const H_SIDE = 6.95           // side parapets above the sidewalk (lidar)
const H_MID = 7.7             // the raised centre parapet (lidar)
const MID = 3.5               // half-width of the centre section, about x = 0
const T = 0.6                 // depth of the front wall
const UP: V3 = [0, 0, 1]

// The front read from the street: u is the model's x, v above the sidewalk.
const side: Face = (u, v, w) => [u, Y0 - w, G + v]
const centre: Face = (u, v, w) => [u, Y0 - 0.2 - w, G + v]
// The east wall read from the alley: u back from the front corner.
const east: Face = (u, v, w) => [X1 + w, Y0 + u, G + v]

// ---------------------------------------------------------------------------
// The mural, squared up from photo 1 and drawn in layers: [colour, outline,
// in the low model too]. Coordinates are x and height above the sidewalk.

type Paint = 'red' | 'pink' | 'teal' | 'yellow' | 'dark' | 'pale'
type Blob = [Paint, Pt[], boolean?]
const FOOT = 3.75
const LEFT: Blob[] = [
  ['red', rect(X0, -MID, FOOT, H_SIDE - 0.12), true],
  ['yellow', [[-6.75, FOOT], [-6.0, FOOT], [-5.7, 4.6], [-5.4, 5.6], [-5.9, 6.0], [-6.35, 5.9], [-6.7, 5.1]], true],
  ['yellow', [[-5.0, 5.5], [-4.1, 5.5], [-3.5, 6.2], [-3.5, 6.75], [-4.0, 6.6]]],
  ['pink', [[-5.0, 5.55], [-4.6, 5.5], [-3.8, 6.75], [-4.2, 6.75], [-4.65, 6.1]], true],
  ['pink', [[-6.3, 6.15], [-6.05, 6.1], [-5.85, 5.95], [-5.4, 5.95], [-5.45, 6.4], [-5.65, 6.75], [-5.95, 6.45], [-6.2, 6.7]], true],
  ['teal', [[-6.0, 4.6], [-5.85, 4.1], [-5.4, 4.7], [-4.9, 4.9], [-4.55, 5.45], [-5.2, 5.3], [-5.6, 5.45], [-5.85, 6.0], [-6.05, 5.9], [-5.85, 5.3]], true],
  ['teal', [[-4.9, 4.45], [-3.6, 4.55], [-3.5, 4.95], [-4.0, 4.8], [-4.35, 5.2], [-4.75, 5.0]], true],
  ['yellow', [[-4.95, 4.0], [-4.0, 4.1], [-3.5, 4.5], [-4.8, 4.3]]],
  ['pale', [[-4.15, 5.3], [-3.6, 5.15], [-3.52, 5.95], [-3.8, 6.05], [-3.6, 6.35], [-3.75, 6.42], [-3.92, 6.1], [-3.7, 5.88], [-3.9, 5.62]], true],
  ['pale', [[-5.75, 4.2], [-5.55, 3.98], [-5.3, 4.0], [-5.25, 4.25], [-5.5, 4.42]]],
  ['pale', [[-5.3, 4.5], [-5.1, 4.2], [-4.95, 4.35], [-5.05, 4.55], [-5.2, 4.72]]],
]
const CENTRE: Blob[] = [
  ['pink', rect(-MID, MID, FOOT, H_MID - 0.12), true],
  ['yellow', [[-MID, 6.4], [-3.1, 6.95], [-2.5, 7.35], [-1.3, 7.45], [-0.9, 7.58], [-MID, 7.58]], true],
  ['red', [[-2.4, 7.3], [-1.6, 7.25], [-1.75, 6.6], [-2.2, 6.3], [-2.6, 6.8]]],
  ['red', [[-MID, 5.0], [-MID, FOOT], [-2.7, FOOT]], true],
  ['teal', [[-3.4, 4.75], [-2.4, 5.3], [-1.4, 5.0], [-1.5, 4.5], [-2.0, FOOT], [-2.75, FOOT]], true],
  ['dark', [[-2.35, FOOT], [-2.0, 5.0], [-1.4, 4.95], [-1.5, 4.5], [-2.0, FOOT]]],
  ['teal', [[-2.65, 5.5], [-2.45, 5.95], [-1.95, 6.05], [-1.9, 5.45], [-2.3, 5.35]], true],
  ['yellow', [[-1.95, 5.3], [-1.6, 4.95], [-1.2, 5.45], [-0.85, 6.2], [-0.95, 7.1], [-1.4, 7.0], [-1.6, 6.3], [-1.5, 5.8], [-1.75, 5.8]], true],
  ['yellow', [[-1.65, FOOT], [-1.35, 4.75], [-0.7, FOOT]]],
  ['yellow', [[-0.75, 4.6], [-0.35, 4.5], [-0.35, 5.45], [-0.6, 5.4]]],
  ['red', [[-0.9, 5.1], [-0.65, 4.2], [-0.4, FOOT], [-0.8, FOOT], [-1.3, 4.9]]],
  ['yellow', [[-0.5, 6.95], [0.1, 6.95], [1.1, 7.3], [2.6, 7.4], [1.2, 7.05], [0.6, 6.7]]],
  ['teal', [[0.85, 5.5], [1.4, 5.0], [2.6, 5.05], [2.7, 5.5], [1.6, 5.2], [1.05, 5.9]], true],
  ['dark', oval(-1.28, 6.3, 0.22, 0.3), true],
  ['dark', oval(-1.72, 5.3, 0.2, 0.2), true],
  ['teal', [[-0.95, 6.0], [-0.4, 5.75], [0.0, 6.2], [-0.05, 6.8], [-0.4, 7.0], [-0.75, 6.75]], true],
  ['teal', [[-1.4, 7.3], [-0.7, 7.15], [0.2, 7.2], [0.1, 7.5], [-0.8, 7.55]], true],
  ['yellow', [[-0.35, 5.45], [0.4, 5.1], [0.95, 5.5], [0.8, 6.3], [0.4, 6.75], [0.05, 6.3]], true],
  ['red', [[-0.15, 5.5], [0.4, 5.25], [0.78, 5.55], [0.65, 6.25], [0.42, 6.45], [0.2, 6.1]], true],
  ['dark', [[1.15, 5.9], [1.2, 6.6], [1.7, 7.0], [2.4, 6.95], [2.4, 6.3], [1.75, 6.05]], true],
  ['pale', oval(1.35, 6.2, 0.13, 0.35, 6), true],
  ['pale', oval(1.7, 6.55, 0.15, 0.33, 6), true],
  ['pale', oval(2.07, 6.65, 0.14, 0.34, 6), true],
  ['red', [[1.35, 5.45], [1.7, 5.15], [2.4, 5.3], [2.75, 5.85], [2.2, 6.35], [1.75, 6.0]]],
  ['yellow', [[2.55, 7.05], [2.85, 7.3], [3.1, 7.1], [3.4, 6.5], [3.4, 6.0], [3.15, 5.85], [3.05, 6.3], [2.7, 6.55]], true],
  ['teal', [[-0.35, FOOT], [-0.35, 5.1], [0.9, 5.0], [1.15, 4.75], [0.9, FOOT]], true],
  ['yellow', [[1.2, 4.9], [2.5, 4.95], [2.4, 4.6], [1.5, 4.45]], true],
  ['teal', [[2.55, 5.1], [3.1, 5.8], [MID, 5.7], [MID, 4.6], [2.9, 4.65]], true],
  ['red', [[1.0, FOOT], [1.25, 4.4], [2.6, 4.5], [MID, 4.4], [MID, FOOT]], true],
]
const RIGHT: Blob[] = [
  ['red', rect(MID, X1, FOOT, H_SIDE - 0.12), true],
  ['yellow', [[5.2, 6.83], [6.0, 6.5], [7.5, 6.35], [8.2, 6.55], [8.9, 6.25], [9.8, 5.85], [9.8, 6.83]], true],
  ['pink', [[MID, 5.3], [4.4, 5.4], [5.0, 6.1], [4.9, 6.7], [MID, 6.75]], true],
  ['dark', [[3.9, 5.95], [4.25, 5.85], [4.65, 6.3], [4.4, 6.5], [4.0, 6.35]]],
  ['teal', [[4.55, 5.2], [5.0, 4.3], [5.55, 4.25], [6.05, 5.0], [5.95, 5.6], [6.25, 6.25], [5.7, 6.4], [5.0, 6.0]], true],
  ['yellow', [[6.15, 5.6], [6.5, 5.2], [6.95, 5.5], [7.0, 6.2], [6.55, 6.5], [6.2, 6.2]], true],
  ['teal', oval(6.62, 5.45, 0.24, 0.22, 7)],
  ['pale', oval(6.42, 6.05, 0.11, 0.11, 6)],
  ['pale', oval(6.76, 6.05, 0.11, 0.11, 6)],
  ['dark', [[7.0, 5.95], [7.6, 6.0], [7.55, 5.4], [7.15, 5.25]]],
  ['pink', [[5.6, 4.15], [5.7, 4.85], [6.5, 4.9], [7.3, 4.35], [7.7, FOOT], [6.2, 3.95]], true],
  ['pink', [[MID, 4.0], [4.0, 4.1], [4.35, 4.9], [4.0, 5.2], [MID, 5.1]], true],
  ['yellow', [[4.4, FOOT], [4.9, 4.4], [5.55, FOOT]]],
  ['teal', [[7.8, FOOT], [8.1, 4.8], [8.1, 5.8], [8.45, 6.3], [9.2, 6.25], [9.65, 5.4], [9.55, 4.6], [9.25, FOOT]], true],
]

/** Take the points off a painted shape; those on the edge of a section stay put. */
function soften(pts: Pt[]): Pt[] {
  const k = 0.2, fixed = ([u, v]: Pt) => v === FOOT || Math.abs(u) === MID
  return pts.flatMap((p, i) => {
    if (fixed(p)) return [p]
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length]
    return [[p[0] + (a[0] - p[0]) * k, p[1] + (a[1] - p[1]) * k], [p[0] + (b[0] - p[0]) * k, p[1] + (b[1] - p[1]) * k]] as Pt[]
  })
}

// ---------------------------------------------------------------------------
// Lettering

/** Straight-sided capitals of changeable marquee letters, cap height 1. */
const CAPS: Record<string, (p: Pen, u: number, w: number) => void> = {
  N: (p, u, w) => p.moveTo([u, 0]).lineTo([u, 1]).lineTo([u + w, 0]).lineTo([u + w, 1]),
  E: (p, u, w) => p.moveTo([u + w, 1]).lineTo([u, 1]).lineTo([u, 0]).lineTo([u + w, 0]).moveTo([u, 0.5]).lineTo([u + w * 0.85, 0.5]),
  I: (p, u, w) => p.moveTo([u + w / 2, 0]).lineTo([u + w / 2, 1]),
  G: (p, u, w) => p.moveTo([u + w, 0.75]).lineTo([u + w * 0.7, 1]).lineTo([u + w * 0.3, 1]).lineTo([u, 0.75]).lineTo([u, 0.25])
    .lineTo([u + w * 0.3, 0]).lineTo([u + w, 0]).lineTo([u + w, 0.45]).lineTo([u + w * 0.55, 0.45]),
  H: (p, u, w) => p.moveTo([u, 0]).lineTo([u, 1]).moveTo([u + w, 0]).lineTo([u + w, 1]).moveTo([u, 0.5]).lineTo([u + w, 0.5]),
  B: (p, u, w) => p.moveTo([u, 0]).lineTo([u, 1]).lineTo([u + w * 0.7, 1]).lineTo([u + w * 0.95, 0.8]).lineTo([u + w * 0.7, 0.53])
    .lineTo([u, 0.53]).moveTo([u + w * 0.7, 0.53]).lineTo([u + w, 0.27]).lineTo([u + w * 0.7, 0]).lineTo([u, 0]),
  O: (p, u, w) => p.moveTo([u + w * 0.3, 1]).lineTo([u, 0.75]).lineTo([u, 0.25]).lineTo([u + w * 0.3, 0]).lineTo([u + w * 0.7, 0])
    .lineTo([u + w, 0.25]).lineTo([u + w, 0.75]).lineTo([u + w * 0.7, 1]).lineTo([u + w * 0.3, 1]),
  R: (p, u, w) => p.moveTo([u, 0]).lineTo([u, 1]).lineTo([u + w * 0.7, 1]).lineTo([u + w, 0.78]).lineTo([u + w * 0.7, 0.48]).lineTo([u, 0.48])
    .moveTo([u + w * 0.55, 0.48]).lineTo([u + w, 0]),
  T: (p, u, w) => p.moveTo([u - w * 0.05, 1]).lineTo([u + w * 1.05, 1]).moveTo([u + w / 2, 1]).lineTo([u + w / 2, 0]),
  D: (p, u, w) => p.moveTo([u, 0]).lineTo([u, 1]).lineTo([u + w * 0.6, 1]).lineTo([u + w, 0.75]).lineTo([u + w, 0.25]).lineTo([u + w * 0.6, 0]).lineTo([u, 0]),
  A: (p, u, w) => p.moveTo([u - w * 0.05, 0]).lineTo([u + w / 2, 1]).lineTo([u + w * 1.05, 0]).moveTo([u + w * 0.2, 0.33]).lineTo([u + w * 0.8, 0.33]),
}
/** A word from u0 to u1 (cap heights): even gaps, I narrow. */
function word(text: string, u0: number, u1: number) {
  const pen = new Pen(), units = [...text].map((c): number => (c === 'I' ? 0.35 : 1)), gap = 0.42
  const k = (u1 - u0) / (units.reduce((a, b) => a + b) + gap * (text.length - 1))
  let u = u0
  units.forEach((n, i) => { CAPS[text[i]](pen, u, n * k); u += (n + gap) * k })
  return pen.paths
}

/** The shop's painted wall at the corner: its glasses, its script and a NODA diamond. */
function cornerSign(pale: Part, dark: Part, detail: boolean) {
  const n = detail ? 14 : 8, w = 0.03
  const specs = new Pen().circle([1.15, 4.85], 0.5, 0.45, n).circle([2.55, 4.85], 0.5, 0.45, n)
    .moveTo([1.62, 5.02]).quadTo([1.85, 5.2], [2.08, 5.02], detail ? 4 : 2).moveTo([0.72, 5.08]).lineTo([0.48, 5.18]).moveTo([2.98, 5.08]).lineTo([3.2, 5.18])
  strokes(pale, specs.paths, { width: 0.12, depth: w, flat: true, place: east })
  shape(pale, east, [[1.0, 1.8], [2.45, 0.4], [3.9, 1.8], [2.45, 3.2]], w)
  if (!detail) return
  const script = new Pen()
    .moveTo([1.02, 4.12]).lineTo([0.9, 3.55]).quadTo([0.8, 3.38], [0.72, 3.5], 3)                                 // J
    .moveTo([1.32, 3.86]).quadTo([1.14, 3.88], [1.14, 3.7], 3).quadTo([1.2, 3.58], [1.3, 3.68], 3).quadTo([1.38, 3.82], [1.3, 3.86], 3) // o
    .moveTo([1.6, 4.12]).lineTo([1.46, 3.6]).moveTo([1.52, 3.75]).quadTo([1.7, 3.95], [1.68, 3.6], 4)             // h
    .moveTo([1.86, 3.88]).lineTo([1.8, 3.6]).moveTo([1.83, 3.75]).quadTo([2.0, 3.95], [1.98, 3.6], 4)             // n
    .moveTo([2.16, 3.88]).lineTo([2.1, 3.6]).moveTo([2.13, 3.75]).quadTo([2.3, 3.95], [2.28, 3.6], 4)             // n
    .moveTo([2.44, 3.9]).quadTo([2.4, 3.62], [2.58, 3.7], 3).moveTo([2.68, 3.92]).lineTo([2.48, 3.35])            // y
    .moveTo([3.2, 4.1]).lineTo([2.96, 4.08]).lineTo([2.86, 3.55]).moveTo([2.9, 3.84]).lineTo([3.1, 3.86])         // F
    .moveTo([3.36, 4.12]).lineTo([3.26, 3.6])                                                                     // l
    .moveTo([3.46, 3.9]).quadTo([3.42, 3.62], [3.6, 3.7], 3).moveTo([3.7, 3.92]).lineTo([3.5, 3.35])              // y
    .moveTo([4.2, 4.0]).cubicTo([4.0, 4.2], [3.85, 3.95], [3.88, 3.75], 4).quadTo([3.95, 3.5], [4.18, 3.62], 3)   // C
    .circle([4.36, 3.72], 0.1, 0.13, 8).moveTo([4.55, 3.58]).lineTo([4.6, 3.58])                                  // o.
  strokes(pale, script.paths, { width: 0.055, depth: w, flat: true, place: east })
  const f: Face = (u, v, d) => east(1.62 + u * 0.42, 1.76 + v * 0.42, w + d)
  const noda = new Pen().moveTo([0, 0]).lineTo([0, 1]).lineTo([0.75, 0]).lineTo([0.75, 1]).circle([1.62, 0.5], 0.42, 0.5, 12)
    .moveTo([2.4, 0]).lineTo([2.4, 1]).lineTo([2.7, 1]).quadTo([3.1, 0.95], [3.1, 0.5], 3).quadTo([3.1, 0.05], [2.7, 0], 3).lineTo([2.4, 0])
    .moveTo([3.4, 0]).lineTo([3.8, 1]).lineTo([4.2, 0]).moveTo([3.55, 0.33]).lineTo([4.05, 0.33])
  strokes(dark, noda.paths, { width: 0.13, depth: 0.02, flat: true, place: f })
}

// ---------------------------------------------------------------------------

function build(detail: boolean) {
  const paint: Record<Paint, Part> = { red: new Part(), pink: new Part(), teal: new Part(), yellow: new Part(), dark: new Part(), pale: new Part() }
  const { pale, dark, pink, red } = paint
  const roofZ = (x: number) => Z_EAVE + (Z_RIDGE - Z_EAVE) * (1 - Math.abs(x - XR) / (XR - X0))
  const yb = Y0 + T

  // The auditorium: walls to the eaves and a shallow ridged white roof.
  box(pale, X0, X1, yb, Y1, 0, Z_EAVE, 'WE')
  facing(pale, [X0, Y1, Z_EAVE], [X1, Y1, Z_EAVE], [XR, Y1, Z_RIDGE], [0, 1, 0])
  // The front gable, which shows a little over the lower east parapet.
  facing(pale, [X0, yb, Z_EAVE], [X1, yb, Z_EAVE], [XR, yb, Z_RIDGE], [0, -1, 0])
  flat(pale, [X0, Y1, 0], [X1, Y1, 0], [X1, Y1, Z_EAVE], [X0, Y1, Z_EAVE], [0, 1, 0])
  for (const x of [X0, X1]) flat(pale, [x, yb, Z_EAVE], [XR, yb, Z_RIDGE], [XR, Y1, Z_RIDGE], [x, Y1, Z_EAVE], UP)
  // The east wall's paint: black round the shop, pink, then bare grey.
  shape(dark, east, rect(0, 5.7, -G, Z_EAVE - G), 0.015)
  shape(dark, east, rect(0, T, Z_EAVE - G, H_SIDE - 0.12), 0.015)
  shape(pink, east, rect(5.7, 26, -G, Z_EAVE - G), 0.015)
  cornerSign(pale, dark, detail)
  if (detail) {
    for (const [u, v, w, h] of [[4.0, 4.3, 1.1, 1.5], [6.1, 4.3, 1.1, 1.3], [12.5, 4.0, 1.0, 1.5], [16.5, 4.0, 1.0, 1.5], [20.5, 4.0, 0.8, 1.3], [16.5, 0.9, 1.0, 1.6], [27.5, 3.6, 0.8, 1.6], [27.5, 0.4, 0.8, 1.6], [31, 0.4, 0.8, 1.5]]) {
      shape(u < 5 ? pale : dark, east, rect(u, u + w, v, v + h), 0.03)
      if (u < 5) shape(dark, east, rect(u + 0.08, u + w - 0.08, v + 0.08, v + h - 0.08), 0.045)
    }
  }

  // The front wall, its centre section 0.2 m proud and taller.
  const wall = (x0: number, x1: number, y: number, h: number, ends: string) => {
    box(pale, x0, x1, y, yb, 0, G + h - 0.12, ends)
    box(pale, x0, x1, yb - 0.01, yb, Z_EAVE, G + h - 0.12, 'N')
    // A thin projecting coping.
    box(pale, x0 - 0.04, x1 + 0.04, y - 0.08, yb + 0.04, G + h - 0.12, G + h, 'SENWTB')
  }
  wall(X0, -MID, Y0, H_SIDE, 'SW')
  wall(MID, X1, Y0, H_SIDE, 'SE')
  wall(-MID, MID, Y0 - 0.2, H_MID, 'SEW')

  // The mural, each layer a hair in front of the last.
  for (const [f, blobs] of [[side, LEFT], [centre, CENTRE], [side, RIGHT]] as const) {
    blobs.forEach(([c, pts, low], i) => {
      if (detail) shape(paint[c], f, i ? soften(pts) : pts, 0.006 * (i + 1))
      else if (low) shape(paint[c], f, pts, 0.01 * (i + 1))
    })
  }

  // Blank attraction boards on the wall either side of the marquee.
  for (const [a, b] of [[X0 + 0.05, -MID], [MID, X1 - 0.05]]) {
    shape(dark, side, rect(a, b, 2.82, FOOT), 0.12, 0)
    shape(pale, side, rect(a + 0.07, b - 0.07, 2.9, FOOT - 0.08), 0.135)
  }

  // The marquee: a three-sided box off the centre section.
  const M0 = 2.72, M1 = 3.8, yw = Y0 - 0.2, yf = Y0 - 2.7, hb = 3.15, hf = 1.05
  const plan: Pt[] = [[-hb, yw], [-hf, yf], [hf, yf], [hb, yw]]
  for (let i = 0; i < 3; i++) {
    const a = plan[i], b = plan[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / len, dy = (b[1] - a[1]) / len
    const f: Face = (u, v, w) => [a[0] + dx * u + dy * w, a[1] + dy * u - dx * w, G + v]
    shape(pale, f, rect(0, len, M0, M1), 0)
    // A dark line round the board, then the board.
    shape(dark, f, rect(0.08, len - 0.08, 2.82, 3.72), 0.012)
    shape(pale, f, rect(0.11, len - 0.11, 2.85, 3.69), 0.024)
    if (i === 1) {
      const line = (v: number): Face => (u, z, w) => f(u, v + z * 0.23, w)
      for (const [text, u0, u1, v] of [['NEIGHBORHOOD', 0.17, 1.93, 3.37], ['THEATRE', 0.45, 1.65, 3.0]] as const)
        strokes(dark, word(text, u0, u1).map((p) => p.map(([u, z]): Pt => [u, z * 0.23])), { width: detail ? 0.034 : 0.042, depth: 0.036, flat: true, place: (u, z, w) => line(v)(u, z / 0.23, w) })
    }
  }
  shape(pale, (u, v, w) => [u, v, G + M1 + w], plan, 0)
  shape(pale, (u, v, w) => [u, v, G + M0 - w], plan, 0)

  // Ground floor: two dark door recesses either side of the ticket booth,
  // poster cases, the corner shop, and a dark plinth.
  for (const [a, b] of [[-2.6, -1.0], [0.75, 2.6]]) shape(dark, centre, rect(a, b, 0, 2.5), 0.02)
  if (detail) {
    shape(pale, centre, [[-1.0, 0], [0.75, 0], [0.75, M0], [-1.0, M0]], 0.55, 0)
    shape(dark, centre, rect(-0.75, -0.15, 1.1, 1.9), 0.57)
    shape(dark, centre, rect(0.35, 0.6, 1.1, 1.9), 0.57)
    for (const u of [-1.8, 1.65]) shape(pale, centre, rect(u - 0.025, u + 0.025, 0, 2.4), 0.035)
  }
  for (const [a, b] of [[X0, -MID], [MID, 5.4]]) shape(dark, side, rect(a, b, 0, 0.5), 0.02)
  for (const [a, b] of [[-5.1, -4.65], [-4.5, -3.6], [3.6, 4.6], [4.75, 5.2]]) shape(dark, side, rect(a, b, 0.6, 2.4), 0.02)
  shape(dark, side, rect(5.4, 6.25, 0, 2.3), 0.02)
  shape(dark, side, rect(6.85, X1, 0, 2.82), 0.02)
  if (detail) {
    // The posters in their cases, and the shop's two panes.
    for (const [a, b] of [[-5.03, -4.72], [-4.4, -4.08], [-4.02, -3.7], [3.7, 4.05], [4.12, 4.5], [4.83, 5.12]])
      for (const v of [0.75, 1.6]) shape(pale, side, rect(a, b, v, v + 0.65), 0.035)
  }

  return [
    {
      part: pale,
      material: {
        ...finish('nt-pale', 0xe4e1d8),
        // The boards are lit from behind, and light the soffit a little.
        floodlight: (p: V3, n: V3) => {
          const v = p[2] - G
          if (n[2] < -0.5 && p[1] < Y0 - 0.1) return Math.abs(v - M0) < 0.01 ? 0.45 : 0
          return p[1] < Y0 - 0.13 && n[1] < -0.2 && v > 2.84 && v < 3.7 ? 1 : 0
        },
      },
    },
    { part: red, material: finish('nt-mural-red', 0xc9604a) },
    { part: pink, material: finish('nt-mural-pink', 0xd18f9b) },
    { part: paint.teal, material: finish('nt-mural-teal', 0x4f9ea6) },
    { part: paint.yellow, material: finish('nt-mural-yellow', 0xe3b655) },
    { part: dark, material: finish('nt-charcoal', 0x4a4f57) },
  ]
}

for (const [suffix, detail, limit] of [['', false, 1500], ['.detail', true, 5000]] as const) {
  const parts = build(detail)
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > limit) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Neighborhood Theatre', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 52, osm: 'way/967830177', height: G + H_MID,
  })
  const out = new URL(`../models/neighborhood-theatre${suffix}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
}
