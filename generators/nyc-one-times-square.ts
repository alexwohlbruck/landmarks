/**
 * One Times Square (the Times Tower, 1904, Cyrus L. W. Eidlitz), 1475
 * Broadway, as it stands since its rebuilding of 2022-25 (S9 Architecture,
 * SLCE Architects): the 1904 steel frame stripped and reclad in glass and
 * black metal. Procedural, CC0-1.0.
 *   bun generators/nyc-one-times-square.ts   (writes the low and the detail GLB)
 *
 * What makes it itself today: the wedge at the foot of Times Square; two
 * screens stacked down its 43rd Street front and one along Broadway; the
 * Times Square Skywalk, a loop of deck cantilevered over the screens on a
 * truss, with an open middle; the glass lift shaft up the Broadway side; the
 * roof raised to hold the top screen, the year's numerals and the ball on
 * its mast.
 *
 * WHAT THE NEWEST OPEN PHOTOS SHOW
 * - 1 December 2026 (j43): the front stack, the glazed storeys above it, the
 *   roof screen, and "one times square" in white on the Skywalk's band.
 * - 18 May 2026 (o1), 30 April 2026 (a12, a19): the Broadway side and the
 *   front, the lift shaft, canopy, ticker, terrace storeys, roof screen,
 *   mast. The whole modelled state rests on these.
 * - 9 April 2026 (c1): the ball and the numerals "2026" close up.
 * Resting on older ones:
 * - 3 January 2026 (v64, v125, v129): the wordmark's letterforms, the truss,
 *   the sign company's plate, Seventh Avenue up to about the fifth storey.
 * - November and July 2025 (s1, g1): the roof deck, the ring railing round
 *   the mast, the blank metal of the raised flank. The mast carried a golf
 *   ball in July; the new ball went up on 24 November 2025.
 * NO OPEN PHOTO since the works shows 42nd Street, or Seventh Avenue above
 * the fifth storey but for a reflection in 3 Times Square (o1). Both are
 * drawn with the bays of the sides that are seen: estimated.
 * The owner's page (onetimessquare.com, December 2026) says the numerals are
 * now "2027" in gold cabinets; no open photo shows them, so "2026" stays.
 *
 * Lettering: STYLE.md letters only famous signs. The exception asked for in
 * the sign sweep of December 2026: the building's name on the Skywalk's
 * band, the numerals, and the plate of NEW TRADITION, who run the screens
 * (up in January and May 2026). The band is itself a screen: it read "TIMES
 * SQUARE SKYWALK" on violet in May, and the building's name in January and
 * December. The other screens, the ticker and the canopy carry passing
 * adverts and are single colours, as on the square's other sign models.
 *
 * Map frame: x east, y north, z up, metres, turned by bearing 29.5. Origin:
 * the centroid of OSM way/266170825; y = 0 is the 43rd Street kerb, the
 * lowest ground in the lidar.
 * OSM (ODbL): the outline of way/266170825, the parts way/109285744 and
 * 109285746 and the ball way/266774911, all replaced. So is way/1117680745,
 * a roof mapped in 2022 over the Broadway pavement beside the block: o1 shows
 * the ground there open, and the new canopy covers part of it. The police
 * station stands apart and stays.
 *
 * MEASURED, by a joint fit of five cameras (o1, a19, a12, v64, j43; 3 to 9 px
 * rms on images 3840 px wide) tied to OSM's plan. The heights share one scale,
 * good to about 2 m at the roof. Old values, from the 2014 lidar of the old
 * building, in brackets:
 * - the tall screen 10.9-63.3 m, 11.9 m wide (15-68.8, 10.8); the upper one
 *   65.7-77.2 m (74.6-88); the Broadway one 14.8-63.7 m, 12.3 m wide (none);
 * - the ticker 12.5-13.8 m (12.6-14.2); the canopy 7.2-8.3 m, 5.8 m out;
 * - storeys of 4.2 m from 16.5 m up; the northern block to 77 m (69.7);
 * - the Skywalk's deck 85.2 m, its glass 2.7 m high, its end 4 m past the
 *   wall; its opening from y = 5 (estimated) to 25;
 * - the terrace storeys' parapet 98.6 m; the roof 117 m (104.3);
 * - the roof screen 100.4-117 m, 19.9 m wide, across the front of the raised
 *   roof (105-121 and 13 m wide, standing free);
 * - the mast's top 160.5 m (147.2). The fit alone says 163.8 +- 2; the
 *   published 139 ft mast on a 117 m roof says 159.4. The mast moved up with
 *   the roof: with its old top the photos miss by 148 px;
 * - the ball's centre 134.9 m (126.8), about 16 m over the roof in g1, s1 and
 *   o1. It is lowered several times a day (Wikipedia), and a12 shows the mast
 *   without it.
 * Published: the ball 12.5 ft across, 5,280 round crystals; the mast 139 ft;
 * the numerals 7 ft high (onetimessquare.com); a 55 ft cantilever and glass
 * lifts outside (ENR).
 * Estimated: the lift head's and terrace's depth, the ledges on the shaft,
 * the truss's bays, cabinet depths, the louvres' extent.
 *
 * Bare metal: none. The mast is painted grey, the cladding is matt metal.
 * The deck's parapet and the shaft are seen through, so they are clear glass
 * in the detail model and plain `glass` in the low one.
 * Night (j43): screens, band letters, numerals and ball glow; the shopfronts
 * and terrace storeys are lit; the rest of the glass is dark. The low model
 * has no material to spare for lit windows, so there they stay dark.
 *
 * Photos (all EVIDENCE):
 * - o1 "One Times Square (55283845269).jpg", Ajay Suresh, CC BY 4.0.
 *   https://commons.wikimedia.org/wiki/File:One_Times_Square_(55283845269).jpg
 * - j43 "2026-12-01 Times-Square-World-AIDS-Day Jakwaka-43.jpg", Jakwaka,
 *   CC BY-SA 4.0.
 *   https://commons.wikimedia.org/wiki/File:2026-12-01_Times-Square-World-AIDS-Day_Jakwaka-43.jpg
 * - a12, a19 "NASA Artemis II Crew Visits Times Square Skywalk
 *   (NHQ202604300012).jpg" and "(NHQ202604300019).jpg", NASA/Bill Ingalls,
 *   public domain.
 *   https://commons.wikimedia.org/wiki/File:NASA_Artemis_II_Crew_Visits_Times_Square_Skywalk_(NHQ202604300012).jpg
 *   https://commons.wikimedia.org/wiki/File:NASA_Artemis_II_Crew_Visits_Times_Square_Skywalk_(NHQ202604300019).jpg
 * - c1 "Constellation Ball at Times Square, 2026.jpg", User697755, CC0.
 *   https://commons.wikimedia.org/wiki/File:Constellation_Ball_at_Times_Square,_2026.jpg
 * - v64, v125, v129 "2026-01-03 Venezuelan protests in NYC 064.jpg" (125,
 *   129), SWinxy, CC BY 4.0.
 *   https://commons.wikimedia.org/wiki/File:2026-01-03_Venezuelan_protests_in_NYC_064.jpg (and _125, _129)
 * - s1 "Seventh Times Square Ball.jpg", Jtalvy, CC0.
 *   https://commons.wikimedia.org/wiki/File:Seventh_Times_Square_Ball.jpg
 * - g1 "07152025 Times Square Golf Ball.jpg", Jtalvy, CC0.
 *   https://commons.wikimedia.org/wiki/File:07152025_Times_Square_Golf_Ball.jpg
 * - r1 "Refurbishing Times Tower 2024 jeh.jpg", Jim.henderson, CC BY-SA 4.0:
 *   the frame stripped.
 *   https://commons.wikimedia.org/wiki/File:Refurbishing_Times_Tower_2024_jeh.jpg
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { outlines, type Glyph } from './outline-letters'
import { box, face, flat, on, strut, wall, type Wall } from './nyc-two-times-square-signs'

// ------------------------------------------------------------ the plan
const BEARING = 29.5
const rot = ([e, n]: Pt): Pt => {
  const b = (BEARING * Math.PI) / 180
  return [e * Math.cos(b) - n * Math.sin(b), e * Math.sin(b) + n * Math.cos(b)]
}
// OSM way/266170825, metres east/north of the anchor, turned into the frame.
const S = rot([1.38, -21.18]), SW = rot([-15.2, -11.8]), W = rot([-4.97, 4.47])
const N = rot([6.49, 24.7]), NE = rot([12.29, 21.42]), E = rot([6.53, -0.87])
const NORTH = wall([0, NE[1]], [-1, NE[1]]) // read from the square: s = -x, d = y - 24.7
const BWAY = wall(E, NE) // Broadway, s from the notch: north is +, the south bay -
const BWAY_S = wall(S, E) // its south bay, s from 42nd Street
const SEVENTH = wall(N, W), SEVENTH_S = wall(W, SW), SOUTH = wall(SW, S)
const len2 = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1])

// ------------------------------------------------------------ the heights
const BLOCK = 77 // the northern block's parapet
const TERRACE = 86.6, DECK = 85.2, HEAD = 98.6 // the terrace round the lifts, the Skywalk, the glazed storeys' parapet
const ROOF = 117, MAST_TOP = 160.5, BALL = 134.9
const FLOOR0 = 16.5, STOREY = 4.2 // the spandrels' tops above the ticker
const TICK0 = 12.5, TICK1 = 13.8
const MAST: Pt = [0.4, -9.3]

// ------------------------------------------------------------ the letters
/** "one times square" in centre-lines, x-height 1 (v64); its i has no dot. */
const K = 0.29, h = K / 2, ring = (p: Pen, cx: number) => p.circle([cx, 0.5], 0.5 - h, 0.5 - h, 14)
const WORD: Record<string, [number, (p: Pen) => unknown]> = {
  o: [1, (p) => ring(p, 0.5)],
  n: [0.94, (p) => { p.moveTo([h, 0]).lineTo([h, 1]); arch(p, h, 0.94 - h) }],
  e: [1, (p) => p.moveTo([1 - h, 0.5]).arc([0.5, 0.5], 5.45, 13)],
  t: [0.6, (p) => { p.moveTo([0.27, 1.3]).lineTo([0.27, 0.34]).quadTo([0.27, h], [0.46, h], 4).lineTo([0.6, h]); p.moveTo([0, 1 - h * 0.8]).lineTo([0.58, 1 - h * 0.8]) }],
  i: [K, (p) => p.moveTo([h, 0]).lineTo([h, 1])],
  m: [1.56, (p) => { p.moveTo([h, 0]).lineTo([h, 1]); arch(p, h, 0.78); arch(p, 0.78, 1.56 - h) }],
  s: [0.84, (p) => p.moveTo([0.74, 0.74]).cubicTo([0.62, 0.92], [0.17, 0.92], [0.17, 0.7], 5).cubicTo([0.17, 0.48], [0.68, 0.54], [0.68, 0.31], 5).cubicTo([0.68, 0.06], [0.2, 0.08], [0.08, 0.28], 5)],
  q: [1, (p) => { ring(p, 0.5); p.moveTo([1 - h, 1]).lineTo([1 - h, -0.5]) }],
  u: [0.94, (p) => { p.moveTo([0.94 - h, 1]).lineTo([0.94 - h, 0]); p.moveTo([h, 1]).lineTo([h, 0.46]).cubicTo([h, 0.04], [0.94 - h, 0.04], [0.94 - h, 0.46], 7) }],
  a: [1, (p) => { ring(p, 0.5); p.moveTo([1 - h, 1]).lineTo([1 - h, 0]) }],
  r: [0.6, (p) => { p.moveTo([h, 0]).lineTo([h, 1]); p.moveTo([h, 0.5]).quadTo([h, 0.84], [0.6, 0.84], 4) }],
}
function arch(p: Pen, a: number, b: number) { p.moveTo([a, 0.54]).cubicTo([a, 0.96], [b, 0.96], [b, 0.54], 7).lineTo([b, 0]) }

/** The numerals' chamfered digits, one high (c1); the 6's top is its long slanted stroke. */
const DIGIT: Record<string, Glyph> = {
  2: { ring: [[0, 0], [0.8, 0], [0.8, 0.25], [0.42, 0.25], [0.8, 0.62], [0.8, 0.84], [0.66, 1], [0.14, 1], [0, 0.84], [0, 0.66], [0.27, 0.66], [0.27, 0.75], [0.52, 0.75], [0.52, 0.68], [0, 0.2]] },
  0: { ring: [[0.14, 0], [0.66, 0], [0.8, 0.16], [0.8, 0.84], [0.66, 1], [0.14, 1], [0, 0.84], [0, 0.16]], holes: [[[0.28, 0.25], [0.52, 0.25], [0.52, 0.75], [0.28, 0.75]]] },
  6: { ring: [[0.15, 0], [0.67, 0], [0.82, 0.17], [0.82, 0.42], [0.67, 0.6], [0.53, 0.6], [0.74, 1], [0.4, 1], [0, 0.34], [0, 0.17]], holes: [[[0.29, 0.23], [0.52, 0.23], [0.52, 0.38], [0.36, 0.38], [0.29, 0.31]]] },
}
/** The sign company's plate, slanted condensed capitals one high (v125). */
const PLATE: Record<string, [number, Glyph]> = {
  N: [0.62, { ring: [[0, 0], [0.2, 0], [0.2, 0.5], [0.36, 0], [0.58, 0], [0.58, 1], [0.38, 1], [0.38, 0.52], [0.22, 1], [0, 1]] }],
  E: [0.46, { ring: [[0, 0], [0.42, 0], [0.42, 0.2], [0.21, 0.2], [0.21, 0.41], [0.38, 0.41], [0.38, 0.59], [0.21, 0.59], [0.21, 0.8], [0.42, 0.8], [0.42, 1], [0, 1]] }],
  W: [0.86, { ring: [[0.1, 0], [0.34, 0], [0.42, 0.5], [0.5, 0], [0.74, 0], [0.84, 1], [0.64, 1], [0.6, 0.42], [0.52, 1], [0.32, 1], [0.24, 0.42], [0.2, 1], [0, 1]] }],
  T: [0.5, { ring: [[0.14, 0], [0.35, 0], [0.35, 0.8], [0.49, 0.8], [0.49, 1], [0, 1], [0, 0.8], [0.14, 0.8]] }],
  R: [0.58, { ring: [[0, 0], [0.21, 0], [0.21, 0.4], [0.3, 0.38], [0.33, 0], [0.55, 0], [0.52, 0.42], [0.45, 0.5], [0.54, 0.6], [0.54, 0.86], [0.42, 1], [0, 1]], holes: [[[0.21, 0.58], [0.33, 0.6], [0.33, 0.8], [0.21, 0.82]]] }],
  A: [0.6, { ring: [[0, 0], [0.2, 0], [0.22, 0.17], [0.37, 0.17], [0.39, 0], [0.6, 0], [0.43, 1], [0.17, 1]], holes: [[[0.25, 0.36], [0.34, 0.36], [0.3, 0.72]]] }],
  D: [0.58, { ring: [[0, 0], [0.4, 0], [0.54, 0.16], [0.54, 0.84], [0.4, 1], [0, 1]], holes: [[[0.21, 0.19], [0.32, 0.22], [0.32, 0.78], [0.21, 0.81]]] }],
  I: [0.25, { ring: [[0, 0], [0.21, 0], [0.21, 1], [0, 1]] }],
  O: [0.58, { ring: [[0.13, 0], [0.41, 0], [0.54, 0.16], [0.54, 0.84], [0.41, 1], [0.13, 1], [0, 0.84], [0, 0.16]], holes: [[[0.21, 0.2], [0.33, 0.2], [0.33, 0.8], [0.21, 0.8]]] }],
}

// ------------------------------------------------------------ helpers
/** An upright prism on a ring (either way round); `skip` leaves out the walls starting at those points. */
function prism(p: Part, pts: Pt[], z0: number, z1: number, o: { skip?: number[]; top?: Part | null; bottom?: boolean } = {}) {
  const c: Pt = [pts.reduce((t, q) => t + q[0], 0) / pts.length, pts.reduce((t, q) => t + q[1], 0) / pts.length]
  pts.forEach((a, i) => {
    if (o.skip?.includes(i)) return
    const b = pts[(i + 1) % pts.length], n: V3 = [b[1] - a[1], a[0] - b[0], 0]
    if (n[0] * (a[0] - c[0]) + n[1] * (a[1] - c[1]) < 0) { n[0] = -n[0]; n[1] = -n[1] }
    face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], n)
  })
  if (o.top !== null) face(o.top ?? p, pts.map(([x, y]): V3 => [x, y, z1]), [0, 0, 1])
  if (o.bottom) face(p, pts.map(([x, y]): V3 => [x, y, z0]), [0, 0, -1])
}
/** One flat pane on a wall. */
const pane = (p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, d = 0.05) =>
  face(p, [on(w, s0, z0, d), on(w, s1, z0, d), on(w, s1, z1, d), on(w, s0, z1, d)], [w.u[1], -w.u[0], 0])

export function build(det: boolean) {
  const clad = new Part(), glass = new Part(), win = new Part(), pale = new Part(), blue = new Part(), amber = new Part()
  const ball = new Part(), white = new Part(), numerals = new Part(), green = new Part(), clear = det ? new Part() : glass, sill = new Part()

  // ---- the steel frame's volumes, reclad: the block, the tower, the raised roof
  prism(clad, [W, E, NE, N], 0, BLOCK, { skip: [0], top: pale })
  const back = -2.2 // the raised part starts behind the roof screen
  const eastAt = (y: number): Pt => { const t = (y - S[1]) / (E[1] - S[1]); return [S[0] + (E[0] - S[0]) * t, y] }
  const westAt = (y: number): Pt => { const t = (y - SW[1]) / (W[1] - SW[1]); return [SW[0] + (W[0] - SW[0]) * t, y] }
  prism(clad, [SW, S, E, W], 0, BLOCK, { skip: [2], top: null })
  prism(clad, [SW, S, E, W], BLOCK, HEAD, { top: pale })
  prism(clad, [SW, S, eastAt(back), westAt(back)], HEAD, ROOF, { top: null })
  { // the roof behind its parapet
    const r = 0.5, inner: Pt[] = [[SW[0] + r, SW[1] + r], [S[0] - r * 1.3, S[1] + r], [eastAt(back)[0] - r, back - r], [westAt(back)[0] + r, back - r]]
    const rim: Pt[] = [SW, S, eastAt(back), westAt(back)]
    rim.forEach((a, i) => {
      const j = (i + 1) % 4, b = rim[j], n: V3 = [a[1] - b[1], b[0] - a[0], 0]
      face(clad, [[...a, ROOF], [...b, ROOF], [...inner[j], ROOF], [...inner[i], ROOF]], [0, 0, 1])
      face(clad, [[...inner[i], ROOF - 0.9], [...inner[j], ROOF - 0.9], [...inner[j], ROOF], [...inner[i], ROOF]], n)
    })
    face(pale, inner.map(([x, y]): V3 => [x, y, ROOF - 0.9]), [0, 0, 1])
  }

  // ---- the curtain wall: glass between metal posts and spandrels
  /** Bays of glazing from storey k0 to k1; the low model joins storeys in threes. */
  const glazing = (w: Wall, s0: number, s1: number, bays: number, k0: number, k1: number, cover?: (s: number, z: number) => boolean) => {
    const b = (s1 - s0) / bays, group = det ? 1 : 3
    for (let k = k0; k < k1; k += group) {
      const z0 = FLOOR0 + STOREY * k, z1 = FLOOR0 + STOREY * Math.min(k1, k + group) - 1
      for (let i = 0; i < bays; i++) {
        const a = s0 + b * i + 0.45, c = s0 + b * (i + 1) - 0.45
        if (cover?.((a + c) / 2, (z0 + z1) / 2)) continue
        pane(glass, w, a, c, z0, z1)
        if (det) for (let m = 1; m < 4; m++) pane(clad, w, a + (c - a) * m / 4 - 0.05, a + (c - a) * m / 4 + 0.05, z0, z1, 0.09)
      }
      // the bright sloping sill over every spandrel (v125, a19)
      if (det) box(sill, w, s0, s1, z0 - 0.16, z0, 0, 0.16, 'btlr')
    }
    if (det) for (let i = 0; i <= bays; i++) {
      const s = Math.min(s1 - 0.2, Math.max(s0 + 0.2, s0 + b * i))
      box(clad, w, s - 0.2, s + 0.2, FLOOR0, FLOOR0 + STOREY * k1, 0, 0.24, 'btu')
    }
  }
  /** The base: tall shop glazing under louvres, the storey under the ticker, and the one over it. */
  const base = (w: Wall, s0: number, s1: number, bays: number, over = true) => {
    const b = (s1 - s0) / bays
    for (let i = 0; i < bays; i++) {
      const a = s0 + b * i + 0.45, c = s0 + b * (i + 1) - 0.45
      pane(det ? win : glass, w, a, c, 0.5, 5.8)
      pane(glass, w, a, c, 8.9, 12.2)
      if (det) {
        for (let m = 1; m < 4; m++) for (const [z0, z1] of [[0.5, 5.8], [8.9, 12.2]]) pane(clad, w, a + (c - a) * m / 4 - 0.05, a + (c - a) * m / 4 + 0.05, z0, z1, 0.09)
        for (let m = 0; m < 5; m++) box(clad, w, a, c, 6.05 + m * 0.3, 6.17 + m * 0.3, 0, 0.14, 'blr')
      }
    }
    if (det) for (const z of [7.6, 8.75]) box(sill, w, s0, s1, z, z + 0.15, 0, 0.16, 'btlr')
    if (over) flat(amber, clad, w, s0, s1, TICK0, TICK1, 0, 0.45, 0.08)
  }
  const L7 = len2(N, W), L7S = len2(W, SW), L42 = len2(SW, S), LB = len2(E, NE), LS = len2(E, S)
  const SHAFT0 = -9.4, SHAFT1 = -1.7
  const led = (s: number, z: number) => s > 10 && z < 63
  glazing(BWAY, 0, LB, 4, 0, 14, led)
  glazing(SEVENTH, 0, L7, 4, 0, 14)
  glazing(SEVENTH_S, 0, L7S, 3, 0, 19)
  glazing(SOUTH, 0, L42, 3, 0, 19)
  base(BWAY, 0, LB, 4); base(SEVENTH, 0, L7, 4); base(SEVENTH_S, 0, L7S, 3); base(SOUTH, 0, L42, 3); base(BWAY_S, 0, LS + SHAFT0, 2)
  glazing(BWAY_S, 0, LS - 15.5, 1, 5, 19)
  // the south bay on Broadway and the raised part are blank metal, lined at the storeys (a19, g1)
  if (det) {
    for (let k = 0; k < 24; k++) {
      const z = FLOOR0 + STOREY * k
      if (z > ROOF - 1) break
      const y1 = z < HEAD ? E[1] : back
      if (z < HEAD) box(sill, BWAY_S, k < 5 || k > 18 ? 0 : LS - 15.5, LS + SHAFT0 - 0.1, z - 0.14, z, 0, 0.14, 'btlr')
      else for (const [w, a, b] of [[BWAY_S, 0, (y1 - S[1]) / BWAY_S.u[1]], [SEVENTH_S, (W[1] - y1), L7S], [SOUTH, 0, L42]] as [Wall, number, number][]) box(sill, w, a, b, z - 0.14, z, 0, 0.14, 'btlr')
    }
    for (const s of [0.2, 5.4]) box(clad, BWAY_S, s - 0.2, s + 0.2, 14, ROOF, 0, 0.2, 'btu')
    // the plant room's louvres on the raised flank (g1)
    for (let i = 0; i < 7; i++) box(clad, BWAY_S, 10.5, 14, 101.2 + i * 0.42, 101.42 + i * 0.42, 0, 0.16, 'blr')
  }

  // ---- the stack on 43rd Street
  box(clad, NORTH, -0.6, 7.4, det ? 14 : 9, BLOCK, 0, 1.9)
  const X0 = -2.5, X1 = 9.4, D0 = 1.9, D1 = 3.15
  flat(blue, clad, NORTH, X0, X1, 10.9, 63.3, D0, D1, 0.2)
  flat(amber, clad, NORTH, X0, X1, 65.7, 77.2, D0, D1, 0.2)
  if (!det) pane(glass, NORTH, 0.4, 6, 0.5, 5.6)
  if (det) {
    // service ledges and ladders down both edges of the cabinets
    for (const [a, b] of [[X0 - 0.9, X0], [X1, X1 + 0.9]]) {
      for (let z = 11; z < 77; z += 4.4) box(clad, NORTH, a, b, z, z + 0.25, 0.9, 2.5)
      for (const s of [a + 0.05, b - 0.17]) box(clad, NORTH, s, s + 0.12, 10.9, 77.2, 0.95, 1.07, 'tu')
    }
    // catwalks and legs under the tall screen
    for (const z of [6.4, 9.0]) box(clad, NORTH, X0, X1, z, z + 0.22, 0.6, 2.9)
    for (const s of [X0 + 0.1, 0.6, 3.5, 6.4, X1 - 0.4]) box(clad, NORTH, s, s + 0.3, 6.4, 10.9, 1.9, 2.2, 'tu')
    for (const [a, b] of [[-0.1, 1.6], [2.1, 4.6], [5.1, 6.3]]) { pane(win, NORTH, a, b, 0.5, 5.6); pane(glass, NORTH, a, b, 8.9, 12.2) }
    { // the sign company's plate
      const c0 = 1.55, c1 = 6.05, z0 = 9.45, z1 = 10.75, r = (z1 - z0) / 2, cap = 0.82, pill: Pt[] = []
      for (let i = 0; i <= 6; i++) { const t = Math.PI * (0.5 + i / 6); pill.push([c0 + r + r * Math.cos(t), z0 + r + r * Math.sin(t)]) }
      for (let i = 0; i <= 6; i++) { const t = Math.PI * (-0.5 + i / 6); pill.push([c1 - r + r * Math.cos(t), z0 + r + r * Math.sin(t)]) }
      outlines(clad, [{ ring: pill }], { depth: 0.35, place: (u, v, w) => on(NORTH, u, v, 2.75 + w) })
      const word = [...'NEWTRADITION'], total = word.reduce((t, c) => t + PLATE[c][0], 0), m = 3.75 / total
      let u0 = 0
      word.forEach((c, i) => {
        const u1 = u0
        outlines(i < 3 ? green : white, [PLATE[c][1]], { depth: 0.05, flat: true, place: (u, v, w) => on(NORTH, c0 + 0.3 + (u1 + u) * m + v * 0.13, z0 + 0.24 + v * cap, 3.12 + w) })
        u0 += PLATE[c][0]
      })
    }
  }

  // ---- the screen on Broadway, on the block's north end
  flat(amber, clad, BWAY, 10.1, 22.4, 14.8, 63.7, 0.1, 0.7, 0.2)

  // ---- the glass lift shaft on Broadway, its canopy and platforms, and the lift head
  const OUT = 3.9
  {
    const s = clear, w = BWAY
    box(s, w, SHAFT0, SHAFT1, 8.3, TERRACE - 0.9, 0, OUT, 'btu')
    box(clad, w, SHAFT1 - 0.4, SHAFT1 + 0.06, 8.3, TERRACE - 0.9, 0, 2, 'btul')
    // corner posts, floor rings and the two cars' guide rails
    for (const [a, d] of [[SHAFT0, OUT], [SHAFT1, OUT]] as Pt[]) box(clad, w, a - 0.14, a + 0.14, 8.3, TERRACE - 0.9, d - 0.14, d + 0.14, 'tu')
    if (det) {
      for (let k = 0; k < 17; k++) box(clad, w, SHAFT0 - 0.06, SHAFT1 + 0.06, FLOOR0 + k * STOREY, FLOOR0 + k * STOREY + 0.14, 0, OUT + 0.06, 'btu')
      for (const a of [-7.8, -5.9, -5.3, -3.4]) box(pale, w, a - 0.08, a + 0.08, 8.3, TERRACE - 0.9, OUT + 0.01, OUT + 0.08, 'btu')
    }
    // the entrance canopy, its fascia a lit band
    box(clad, w, SHAFT0 - 1.5, 6, 7.2, 8.3, 0, 5.8, 'bfr')
    pane(blue, w, SHAFT0 - 1.5, 6, 7.2, 8.3, 5.8)
    { const q = (d: number, z: number) => on(w, 6, z, d); face(blue, [q(0, 7.2), q(5.8, 7.2), q(5.8, 8.3), q(0, 8.3)], [w.u[0], w.u[1], 0]) }
    box(clad, w, SHAFT0, SHAFT1, 0, 7.2, 0, 0.9, 'btu')
    if (det) for (const a of [-8.7, -6.4, -4.1]) pane(win, w, a, a + 2.2, 0.3, 4.6, 0.95)
    // the terrace round the lift head
    const T0 = -12.5, T1 = 0.6, TD = 6.2
    box(clad, w, T0, T1, TERRACE - 0.9, TERRACE, 0, TD, 'bt')
    box(pale, w, T0, T1, TERRACE - 0.01, TERRACE, 0, TD, 'bfulr')
    if (det) {
      for (const [a, b, o0, o1, z] of [[SHAFT0 - 0.6, SHAFT1 + 0.5, OUT, 5.4, 77.8], [-14, -7.5, OUT, 5.3, 72.4]]) box(clad, w, a, b, z, z + 0.7, o0, o1)
      box(clear, w, T0 + 0.05, T1 - 0.05, TERRACE, TERRACE + 1.5, TD - 0.12, TD - 0.06, 'u')
      for (const a of [T0 + 0.05, T1 - 0.11]) box(clear, w, a, a + 0.06, TERRACE, TERRACE + 1.5, 4.7, TD - 0.06, 'uf')
    }
    box(clad, w, -11.5, -0.5, TERRACE, HEAD + 0.3, 0, 4.6, 'bu')
    if (det) for (let i = 0; i < 5; i++) box(sill, w, -11.5, -0.5, 89 + i * 2.3, 89.1 + i * 2.3, 4.6, 4.65, 'btlr')
  }

  // ---- the two glazed storeys over the terrace, facing the square
  {
    const w = wall(E, W)
    for (const [a, b] of [[0.5, 3], [3.7, 8.6], [9.6, 12]]) for (const [z0, z1] of [[87, 91.4], [92.6, 97]]) {
      pane(det ? win : glass, w, a, b, z0, z1)
      if (det) { const n = Math.round((b - a) / 1.3); for (let i = 1; i < n; i++) pane(clad, w, a + (b - a) * i / n - 0.05, a + (b - a) * i / n + 0.05, z0, z1, 0.09) }
    }
    if (det) for (const z of [91.7, 97.6]) box(sill, w, 0, len2(E, W), z, z + 0.15, 0, 0.18, 'btlr')
  }

  // ---- the Skywalk: a deck over the block, out past the screens on a truss
  {
    const fr = 28.75, xe = 0.82, xw = -9.38, back0: Pt = [7.6, 2.5], back1: Pt = [xw, 1.5]
    // a loop: a platform at the north end, a walk down each side and a
    // balcony at the tower, round an open middle (v64, o1: sky through it)
    const ringTop: Pt[] = [[xe, fr], [xw, fr], back1, back0], well: Pt[] = [[-0.4, 25], [-7.4, 25], [-7.4, 5], [5, 5]]
    const P = (q: Pt, z: number): V3 => [q[0], q[1], z]
    for (let k = 0; k < 4; k++) {
      const j = (k + 1) % 4, q = [ringTop[k], ringTop[j], well[j], well[k]], a = well[k], b = well[j]
      face(pale, q.map((v) => P(v, DECK)), [0, 0, 1])
      face(clad, q.map((v) => P(v, DECK - 1)), [0, 0, -1])
      const m: V3 = [-3.5 - (a[0] + b[0]) / 2, 15 - (a[1] + b[1]) / 2, 0]
      face(clad, [P(a, DECK - 1), P(b, DECK - 1), P(b, DECK), P(a, DECK)], m)
    }
    face(clad, [P(ringTop[0], DECK - 1), P(ringTop[1], DECK - 1), P(ringTop[1], DECK), P(ringTop[0], DECK)], [0, 1, 0])
    face(pale, [P(ringTop[1], DECK - 1), P(ringTop[2], DECK - 1), P(ringTop[2], DECK), P(ringTop[1], DECK)], [-1, 0, 0])
    face(pale, [P(ringTop[0], DECK - 1), P(ringTop[3], DECK - 1), P(ringTop[3], DECK), P(ringTop[0], DECK)], [1, 0.26, 0])
    // its ends past the tower's corners
    face(clad, [P(back1, DECK - 1), P(back0, DECK - 1), P(back0, DECK), P(back1, DECK)], [0.06, -1, 0])
    if (det) for (let k = 0; k < 4; k++) {
      const a = well[(k + 1) % 4], b = well[k], w = wall(a, b), l = len2(a, b)
      box(clear, w, 0.04, l - 0.04, DECK, DECK + 1.1, 0.06, 0.12, 'u')
      box(pale, w, 0, l, DECK + 1.1, DECK + 1.18, 0.04, 0.14)
    }
    // its glass parapet, 2.7 m, as thin panes seen from both sides
    const g = 0.08, edge = (a: Pt, b: Pt) => {
      const w = wall(a, b), l = len2(a, b)
      box(clear, w, 0.05, l - 0.05, DECK, DECK + 2.7, -g - 0.06, -0.06, 'u')
      if (det) for (let i = 0; i <= Math.round(l / 1.7); i++) { const s = 0.1 + (l - 0.2) * i / Math.round(l / 1.7); box(pale, w, s - 0.04, s + 0.04, DECK, DECK + 2.7, -0.16, -0.05, 'btu') }
    }
    edge(back0, [xe, fr]); edge([xe, fr], [xw, fr]); edge([xw, fr], back1); edge(back1, [W[0] - 0.05, back1[1] + 0.15])
    // the sloping screen under its north end, turning back along both sides
    const top = 82.98, low = 82.18, o: Pt[] = [[xe + 2.0, fr - 6.9], [xe - 0.1, fr - 0.36], [xw + 0.3, fr - 0.36], [xw + 0.3, fr - 6.9]]
    const i: Pt[] = [[xe + 1.3, fr - 6.9], [xe - 0.8, fr - 1.03], [xw + 1, fr - 1.03], [xw + 1, fr - 6.9]]
    for (let k = 0; k < 3; k++) {
      const q: V3[] = [P(o[k], top), P(o[k + 1], top), P(i[k + 1], low), P(i[k], low)]
      const c: V3 = k === 0 ? [1, 0.2, -0.6] : k === 1 ? [0, 1, -0.6] : [-1, 0, -0.6]
      face(clad, q, c)
      face(clad, q, [-c[0], -c[1], -c[2]])
    }
    // the truss: chords, posts and braces
    const B = 80, xs = [xe - 1.5, xw + 1.5], bar = det ? 0.22 : 0.4
    const ends: [Pt, Pt][] = [[[xs[0], fr - 1.6], [5.4, 3]], [[xs[1], fr - 1.6], [xs[1], 2]]]
    for (const [a, b] of ends) {
      strut(clad, P(a, B), P(b, B), bar)
      const m = (t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      for (let k = 0; k < 4; k++) {
        strut(clad, P(m(k / 4), B), P(m(k / 4), DECK - 1), bar * 0.8)
        if (det) strut(clad, P(m(k / 4), k % 2 ? DECK - 1 : B), P(m((k + 1) / 4), k % 2 ? B : DECK - 1), 0.16)
      }
    }
    strut(clad, P(ends[0][0], B), P(ends[1][0], B), bar)
    if (det) {
      const y = fr - 1.6, mid = (xs[0] + xs[1]) / 2
      strut(clad, [mid, y, B], [mid, y, DECK - 1], 0.18)
      for (const x of xs) strut(clad, [x, y, B], [mid, y, DECK - 1], 0.16)
      // the building's name on the band
      const a = P(o[1], top), b = P(o[2], top), c = P(i[1], low), dn = Math.hypot(0.67, 0.8)
      const xh = 0.46, gap = 0.1, space = 0.36, chars = [...'one times square']
      const total = chars.reduce((t, ch) => t + (ch === ' ' ? space : WORD[ch][0] + gap), -gap)
      let u0 = (Math.abs(b[0] - a[0]) / xh - total) / 2
      const place = (u: number, v: number, w: number): V3 => {
        const t = (0.3 + v * xh) / dn // up the slope from its lower edge
        return [a[0] - u * xh, c[1] + (a[1] - c[1]) * t + w * 0.77, c[2] + (a[2] - c[2]) * t - w * 0.64]
      }
      for (const ch of chars) {
        if (ch === ' ') { u0 += space; continue }
        const p = new Pen(), u1 = u0
        WORD[ch][1](p)
        strokes(white, p.paths, { lines: [K / 2, 1 - K / 2], width: K, depth: 0.04, flat: true, place: (u, v, w) => place(u1 + u, v, w) })
        if (ch === 'e') strokes(white, [[[0.12, 0.47], [0.98, 0.47]]], { width: 0.17, depth: 0.04, flat: true, place: (u, v, w) => place(u1 + u, v, w) })
        u0 += WORD[ch][0] + gap
      }
    }
  }

  // ---- the roof screen, the year and the railings
  {
    const w = wall([0, back], [-1, back])
    flat(blue, clad, w, -10.7, 9.2, 100.4, 117, 0.1, 1.2, 0.2)
    const digits = [...'2026'], hgt = 2.13, m = 1.72 // each digit's place, x 4.0 to -2.9
    box(clad, w, -4.3, 3.2, 117, 120, 0.35, 0.6, 'u')
    digits.forEach((c, i) => outlines(det ? numerals : ball, [DIGIT[c]], { depth: det ? 0.55 : 0.1, flat: !det, side: clad, place: (u, v, d) => on(w, -4.0 + i * m + u * 2.0 * 0.92, 117.45 + v * hgt, 0.62 + d) }))
    if (det) {
      const rail = (a: Pt, b: Pt) => {
        const q = wall(a, b), l = len2(a, b)
        for (const z of [ROOF + 0.55, ROOF + 1.05]) box(pale, q, 0, l, z, z + 0.07, -0.3, -0.23, '')
        for (let i = 0; i <= Math.round(l / 2.4); i++) { const s = 0.05 + (l - 0.1) * i / Math.round(l / 2.4); box(pale, q, s - 0.05, s + 0.05, ROOF, ROOF + 1.05, -0.31, -0.22, 'tu') }
      }
      rail(SW, S); rail(S, eastAt(back)); rail(westAt(back), SW)
      // the ring railing round the mast's well (s1)
      const R = 2.6, n = 14, p = (i: number, z: number): V3 => [MAST[0] + R * Math.cos(2 * Math.PI * i / n), MAST[1] + R * Math.sin(2 * Math.PI * i / n), z]
      for (let i = 0; i < n; i++) { strut(pale, p(i, ROOF + 0.3), p(i + 1, ROOF + 0.3), 0.04); strut(pale, p(i, ROOF - 0.9), p(i, ROOF + 0.3), 0.04) }
    }
  }

  // ---- the mast and the ball
  {
    const n = det ? 16 : 10, circle = (r: number, z: number) => Array.from({ length: n }, (_, i): V3 => [MAST[0] + r * Math.cos(2 * Math.PI * i / n), MAST[1] + r * Math.sin(2 * Math.PI * i / n), z])
    const r = det ? 0.47 : 0.55
    pale.loft([circle(r, ROOF - 0.9), circle(r, MAST_TOP - 0.7)])
    // the drum at its head
    const c = 0.87, a = circle(c, MAST_TOP - 0.7), b = circle(c, MAST_TOP)
    pale.loft([a, b])
    face(pale, b, [0, 0, 1]); face(clad, a, [0, 0, -1])
    // the ball, 12.5 ft across: facets, some of them sparkling
    const R = 1.905 * (det ? 1 : 1.12), phi = (1 + Math.sqrt(5)) / 2
    const unit = (p: V3): V3 => { const l = Math.hypot(...p); return [p[0] / l, p[1] / l, p[2] / l] }
    const v = ([[-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0], [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi], [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]] as V3[]).map(unit)
    let tris = ([[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]).map((t) => t.map((i) => v[i]))
    for (let k = 0; k < (det ? 3 : 1); k++) tris = tris.flatMap(([p, q, s]) => {
      const m = (x: V3, y: V3) => unit([x[0] + y[0], x[1] + y[1], x[2] + y[2]]), pq = m(p, q), qs = m(q, s), sp = m(s, p)
      return [[p, pq, sp], [q, qs, pq], [s, sp, qs], [pq, qs, sp]]
    })
    tris.forEach((t, i) => {
      const [p, q, s] = t.map((u): V3 => [MAST[0] + u[0] * R, MAST[1] + u[1] * R, BALL + u[2] * R])
      const n = t[0].map((_, k) => t[0][k] + t[1][k] + t[2][k]) as V3
      face(det && (i * 7919) % 11 < 2 ? white : ball, [p, q, s], n)
    })
  }
  return { clad, glass, win, pale, blue, amber, ball, white, numerals, green, clear: det ? clear : new Part(), sill }
}

// ------------------------------------------------------------ write
if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  const parts = [
    { part: m.clad, material: finish('cladding', 0x4a4f57) },
    { part: m.glass, material: finish('glass', 0x6b848c, 0.25) },
    { part: m.win, material: { ...PALETTE.window, color: 0x6b848c } },
    { part: m.pale, material: finish('metal-pale', 0xcfd3d5) },
    { part: m.blue, material: finish('neon-screen-blue', 0x3f68c8) },
    { part: m.amber, material: finish('neon-screen-amber', 0xe0a048) },
    { part: m.ball, material: finish('neon-ball', 0xb9add8) },
    { part: m.white, material: finish('neon-white', 0xf3efe9) },
    { part: m.numerals, material: finish('neon-numerals', 0xf2c4b8) },
    { part: m.green, material: finish('neon-sign-green', 0x62c93a) },
    { part: m.clear, material: { ...finish('glass-clear', 0x9fc3cf, 0.2), opacity: 0.35, doubleSided: true } },
    { part: m.sill, material: finish('cladding-sill', 0x82888f) },
  ].filter((x) => x.part.triangles)
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  const glb = writeGlb('One Times Square', parts, {
    license: 'CC0-1.0', bearing: BEARING, elevation: 0, height: MAST_TOP,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
    replaces: ['way/266170825', 'way/109285744', 'way/109285746', 'way/266774911', 'way/1117680745'],
  })
  console.log(`${det ? 'detail' : 'low'}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (triangles > (det ? 40000 : 5000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/nyc-one-times-square${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
