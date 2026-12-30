/**
 * Design Center of the Carolinas: the Nebel Knitting Mill (1929) and its
 * water tower, 101 W. Worthington Ave, South End, Charlotte — procedural,
 * CC0-1.0.
 * bun generators/clt-design-center.ts   (writes the low and the detail GLB)
 *
 * The Nebel Knitting Company's hosiery mill (NRHP, Wikidata Q19461793),
 * since the 1990s the core of the Design Center of the Carolinas and, after
 * a 2020s renovation, shops and restaurants round an open courtyard. Two tall
 * storeys of dark red-brown brick with wide steel-framed windows between
 * brick piers, a flat white roof behind a plain parapet, the 1929 corner
 * block on Camden Road, and the identifying feature: the mill's elevated
 * water tank, rising from the courtyard far above the roof.
 *
 * The lettering is an exception to STYLE.md's "famous signs only": the user
 * asked for the name signs of these buildings.
 *  - The tank's "DESIGN CENTER OF THE CAROLINAS" panel faces Camden Road at
 *    Worthington, 76° of the drum's arc. Its letters are traced from the same
 *    wordmark on the ground sign by West Blvd, photographed square-on. The
 *    low model has the panel and DESIGN CENTER.
 *  - The blue bands either side of it, "Historic South End" (detail only).
 *  - NEBEL KNITTING CO., cut in the stone over the Worthington door, and the
 *    1929 datestone on Camden Road (detail only).
 * All are paint or cut stone, dark at night (dusk photo, March 2022).
 * Left out: the shops' signs (pmc, Patagonia, Superica, Hawkers), and the
 * white panel on the tank's west side: it carries a blue and green picture,
 * but every open photo sees it only edge-on.
 *
 * Evidence:
 *  - OSM: relation/16116037 (outer way/432929166, courtyard way/1191248743),
 *    building:parts way/1416657152–1416657158 (heights 4–10 m),
 *    node/5340071477 (man_made=water_tower).
 *  - Lidar, USGS 3DEP NC Phase 4 Mecklenburg 2016, 0.5 m (ground_min
 *    219.82 m NAVD88). Base = lowest ground, on the west (Hawkins St) side;
 *    the ground rises ~2 m to Camden Rd. Heights above base: the roof deck
 *    9.7 m, parapets ~10.4 m, the south strips 5.4 m and ~4 m, the courtyard
 *    block 7.4 m, the tank's top 40.6 m. The lidar still shows a roof over
 *    the middle (~15 m) that the renovation removed; the courtyard follows
 *    OSM (and current NAIP), not the lidar.
 *  - Photos (Commons, City Dweller 2, 2024, CC BY-SA 4.0): "Design Center of
 *    the Carolinas Early April 2024" (the Camden face and the tower from the
 *    light-rail line), "Design Center at the Corner of Worthington and Camden
 *    Mid-April 2024" (the 1929 corner block), "Superica at the Design Center
 *    on Worthington Mid-April 2024" (the Worthington face: window and pier
 *    sizes; the Nebel stone and door), "Nebel Knitting Mill Annex Mid-April
 *    2024" (the tank from the north-west: the blue band), "Design Center of
 *    the Carolinas sign along West Blvd Mid-April 2024" (the wordmark),
 *    "South End Rail Trail Lights on Tremont March 2022" (the tank from the
 *    south at dusk). USGS NAIP and the NC OneMap orthophoto 2020–2023 (NC
 *    OneMap terms: free and unrestricted use) for the plan, the white roof
 *    and the courtyard.
 *  - James Willamor, "Charlotte Aerial Photography - South End" (Flickr,
 *    2009, CC BY-SA 2.0) for the area from above.
 *
 * Measured, December 2026: a camera fit of the early April photo (residuals
 * up to 8 px at 3840 px) gave the panel's place and the tank's real shape
 * under the lidar top: a half-round bowl 29.0–31.9 m (was a flat one,
 * 30.6–33.3), drum to 38.2 m (was 38.9), eaves 0.5 m out, one ring of struts
 * at 20.6 m. The drum's radius, 3.3 m, is kept.
 *
 * Estimated: the legs' spread, the lower struts, window sizes (Superica
 * photo: ~3.3 m wide on a 4.0 m bay), the Worthington door's exact place
 * (±1 m, counted in bays from the west corner).
 *
 * Note: this is the same building as the plan's clt-nebel-knitting-mill.
 *
 * Model frame: bearing 30 (model +y faces 30°, toward Worthington Ave; +x is
 * the Camden Road side); metres above the base.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Block, type Kit, type Row, type XY, build, quad, tri } from './clt-highland-park-mill-3'
import { type Pt, Pen, strokes } from './lettering'

const ID = 'clt-design-center'

const NEBEL_BRICK = finish('nebel-brick', 0x9e6a5d)
const TANK = finish('tank-silver', 0xcad2d7)
const CHARCOAL = finish('sign-charcoal', 0x4a4f57)
const BAND = finish('band-blue', 0x6a90bb)

/** Ground above base, from the lidar: rises ~2 m east (sd 0.3 m). */
const ground = (p: XY) => Math.max(0, (p[0] + 26) * 0.0356)

// OSM parts, in the model frame.
const WEST: XY[] = [[-25.7, 28.9], [-25.5, -19.9], [-9.7, -19.6], [-9.6, 19.8], [-7.5, 19.9], [-7.6, 29.1]]
const RING: XY[] = [[-7.5, 19.9], [-7.6, 29.1], [35.6, 29.6], [35.7, 19.8], [32.3, 19.7], [32.5, -24.9], [2.9, -25.2], [-1.8, -25.3], [-1.7, -19.4], [-9.7, -19.6], [-9.6, -14.8], [-1.9, -14.7], [5.2, -14.6], [5.2, -11.8], [14.5, -11.7], [14.4, -4.5], [14.3, 20.1], [9.0, 20.0]]
const SKILLION: XY[] = [[9.0, 20.0], [9.0, 13.7], [5.3, 13.7], [5.3, 5.7], [9.4, 5.7], [9.4, -4.5], [14.4, -4.5], [14.3, 20.1]]
const SOUTH_E: XY[] = [[-1.8, -25.3], [-1.8, -28.0], [-8.2, -28.0], [-9.8, -26.5], [-9.8, -23.2], [-9.7, -19.6], [-1.7, -19.4]]
const SOUTH_LOW: XY[] = [[-9.8, -26.5], [-25.8, -26.6], [-25.8, -24.9], [-19.3, -24.9], [-14.8, -23.3], [-9.8, -23.2]]
const SOUTH_W: XY[] = [[-9.8, -23.2], [-9.7, -19.6], [-25.5, -19.9], [-25.8, -24.9], [-19.3, -24.9], [-14.8, -23.3]]
const YARD: XY[] = [[-9.5, -6.8], [-9.6, -14.8], [-1.9, -14.7], [-2.0, -6.8]]
/** node/5340071477. */
const TANK_AT: XY = [-2.9, -1.2]

function ringAt(c: XY, r: number, z: number, seg: number): V3[] {
  return Array.from({ length: seg }, (_, i) => { const a = (i / seg) * 2 * Math.PI; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z] as V3 })
}
/** A smooth-shaded surface of revolution through (r, z) profile points. */
function lathe(p: Part, c: XY, prof: [number, number][], seg = 16) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    const A = ringAt(c, r0, z0, seg), B = ringAt(c, r1, z1, seg)
    const dr = r1 - r0, dz = z1 - z0, L = Math.hypot(dr, dz) || 1
    const N = (i: number): V3 => { const a = (i / seg) * 2 * Math.PI; return [Math.cos(a) * dz / L, Math.sin(a) * dz / L, -dr / L] }
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg
      if (r0 > 1e-3) p.tri(A[i], A[j], B[j], undefined, undefined, undefined, [N(i), N(j), N(j)])
      if (r1 > 1e-3) p.tri(A[i], B[j], B[i], undefined, undefined, undefined, [N(i), N(j), N(i)])
    }
  }
}
/** A square strut between two points. */
function strut(p: Part, a: V3, b: V3, w: number) {
  const t: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...t)
  const T: V3 = [t[0] / L, t[1] / L, t[2] / L]
  const ref: V3 = Math.abs(T[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const s1: V3 = [T[1] * ref[2] - T[2] * ref[1], T[2] * ref[0] - T[0] * ref[2], T[0] * ref[1] - T[1] * ref[0]]
  const l1 = Math.hypot(...s1), S: V3 = [s1[0] / l1, s1[1] / l1, s1[2] / l1]
  const U: V3 = [T[1] * S[2] - T[2] * S[1], T[2] * S[0] - T[0] * S[2], T[0] * S[1] - T[1] * S[0]]
  const at = (q: V3, i: number, j: number): V3 => [q[0] + (S[0] * i + U[0] * j) * w / 2, q[1] + (S[1] * i + U[1] * j) * w / 2, q[2] + (S[2] * i + U[2] * j) * w / 2]
  const ring = (q: V3) => [at(q, -1, -1), at(q, 1, -1), at(q, 1, 1), at(q, -1, 1)]
  const R0 = ring(a), R1 = ring(b)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, m: V3 = [(R0[i][0] + R0[j][0]) / 2 - a[0], (R0[i][1] + R0[j][1]) / 2 - a[1], (R0[i][2] + R0[j][2]) / 2 - a[2]]
    quad(p, R0[i], R0[j], R1[j], R1[i], m)
  }
}

// ---------------------------------------------------------------------------
// Lettering. Glyphs stand on v = 0 with a cap height of 1; `w` is the real
// letter's width, `h` half its stroke, `n` the segments of a curve.

type Glyph = (p: Pen, w: number, h: number, n: number) => void
/** The wordmark's round, even-weight capitals. */
const CAPS: Record<string, Glyph> = {
  D: (p, w, h, n) => p.moveTo([h, h]).lineTo([h, 1 - h]).lineTo([w * 0.4, 1 - h]).cubicTo([w - h, 1 - h], [w - h, h], [w * 0.4, h], n * 2).lineTo([h, h]),
  E: (p, w, h) => { p.moveTo([w, 1 - h]).lineTo([h, 1 - h]).lineTo([h, h]).lineTo([w, h]); p.moveTo([h, 0.42]).lineTo([w * 0.78, 0.42]) },
  S: (p, w, h, n) => p.moveTo([w * 0.86, 0.8]).cubicTo([w * 0.66, 1.03], [w * 0.13, 0.98], [w * 0.13, 0.74], n).cubicTo([w * 0.13, 0.52], [w - h, 0.52], [w - h, 0.28], n).cubicTo([w - h, -0.02], [w * 0.3, -0.04], [w * 0.07, 0.2], n),
  I: (p, _w, h) => p.moveTo([h, 0]).lineTo([h, 1]),
  G: (p, w, h, n) => p.moveTo([w * 0.88, 0.82]).cubicTo([w * 0.6, 1.08], [h, 0.98], [h, 0.5], n).cubicTo([h, 0], [w * 0.6, -0.04], [w - h, 0.17], n).lineTo([w - h, 0.44]).lineTo([w * 0.55, 0.44]),
  N: (p, w, h) => { p.moveTo([h, 0]).lineTo([h, 1]); p.moveTo([h, 0.9]).lineTo([w - h, 0.1]); p.moveTo([w - h, 0]).lineTo([w - h, 1]) },
  C: (p, w, h, n) => p.moveTo([w * 0.9, 0.8]).cubicTo([w * 0.62, 1.1], [h, 1], [h, 0.5], n).cubicTo([h, 0], [w * 0.62, -0.1], [w * 0.93, 0.2], n),
  T: (p, w, h) => { p.moveTo([0, 1 - h]).lineTo([w, 1 - h]); p.moveTo([w / 2, 1 - h]).lineTo([w / 2, 0]) },
  R: (p, w, h, n) => { p.moveTo([h, 0]).lineTo([h, 1 - h]).lineTo([w * 0.45, 1 - h]).cubicTo([w, 1 - h], [w, 0.34], [w * 0.45, 0.34], n + 1).lineTo([h, 0.34]); p.moveTo([w * 0.5, 0.34]).lineTo([w - h, 0]) },
  O: (p, w, h, n) => p.circle([w / 2, 0.5], w / 2 - h, 0.5 - h, n * 3),
  F: (p, w, h) => { p.moveTo([h, 0]).lineTo([h, 1 - h]).lineTo([w, 1 - h]); p.moveTo([h, 0.45]).lineTo([w * 0.85, 0.45]) },
  H: (p, w, h) => { p.moveTo([h, 0]).lineTo([h, 1]); p.moveTo([w - h, 0]).lineTo([w - h, 1]); p.moveTo([h, 0.5]).lineTo([w - h, 0.5]) },
  A: (p, w, h) => { p.moveTo([h, 0]).lineTo([w / 2, 1 - h]).lineTo([w - h, 0]); p.moveTo([w * 0.24, 0.3]).lineTo([w * 0.76, 0.3]) },
  L: (p, w, h) => p.moveTo([h, 1]).lineTo([h, h]).lineTo([w, h]),
  B: (p, w, h, n) => p.moveTo([h, h]).lineTo([h, 1 - h]).lineTo([w * 0.4, 1 - h]).cubicTo([w * 0.92, 1 - h], [w * 0.92, 0.53], [w * 0.4, 0.53], n).cubicTo([w * 1.05, 0.53], [w * 1.05, h], [w * 0.4, h], n).lineTo([h, h]),
  K: (p, w, h) => { p.moveTo([h, 0]).lineTo([h, 1]); p.moveTo([w - h, 1]).lineTo([h, 0.4]); p.moveTo([w * 0.4, 0.58]).lineTo([w - h, 0]) },
  '.': (p, _w, h) => p.moveTo([h, 0]).lineTo([h, 0.12]),
  // Lower case, for the humanist sans of "Historic South End".
  i: (p, _w, h) => { p.moveTo([h, 0]).lineTo([h, 0.7]); p.moveTo([h, 0.84]).lineTo([h, 1]) },
  s: (p, w, h, n) => p.moveTo([w * 0.88, 0.58]).cubicTo([w * 0.5, 0.72], [h, 0.62], [h, 0.5], n).cubicTo([h, 0.34], [w - h, 0.38], [w - h, 0.2], n).cubicTo([w - h, 0.02], [w * 0.4, 0.02], [0, 0.12], n),
  t: (p, w, h, n) => { p.moveTo([w * 0.3, 0.9]).lineTo([w * 0.3, 0.2]).quadTo([w * 0.32, h * 0.9], [w, h], n); p.moveTo([0, 0.63]).lineTo([w, 0.63]) },
  o: (p, w, h, n) => p.circle([w / 2, 0.35], w / 2 - h, 0.36 - h, n * 3),
  r: (p, w, h, n) => { p.moveTo([h, 0]).lineTo([h, 0.7]); p.moveTo([h, 0.44]).quadTo([w * 0.4, 0.66], [w, 0.62], n) },
  c: (p, w, h, n) => p.moveTo([w, 0.58]).cubicTo([w * 0.5, 0.76], [h, 0.6], [h, 0.35], n).cubicTo([h, 0.1], [w * 0.5, -0.06], [w, 0.12], n),
  u: (p, w, h, n) => { p.moveTo([h, 0.7]).lineTo([h, 0.26]).cubicTo([h, 0.02], [w - h, 0.02], [w - h, 0.3], n); p.moveTo([w - h, 0.7]).lineTo([w - h, 0]) },
  h: (p, w, h, n) => { p.moveTo([h, 1]).lineTo([h, 0]); p.moveTo([h, 0.42]).cubicTo([h * 2, 0.72], [w - h, 0.72], [w - h, 0.42], n).lineTo([w - h, 0]) },
  n: (p, w, h, n) => { p.moveTo([h, 0.7]).lineTo([h, 0]); p.moveTo([h, 0.42]).cubicTo([h * 2, 0.72], [w - h, 0.72], [w - h, 0.42], n).lineTo([w - h, 0]) },
  d: (p, w, h, n) => { p.moveTo([w - h, 1]).lineTo([w - h, 0]); p.moveTo([w - h, 0.54]).cubicTo([w * 0.4, 0.8], [h, 0.6], [h, 0.35], n).cubicTo([h, 0.06], [w * 0.4, -0.06], [w - h, 0.16], n) },
}
/** One line of the wordmark: letters at their traced [left, right] edges, px on the tracing. */
type Line = { base: number; cap: number; stroke: number; at: [string, number, number][] }
const WORDMARK: Line[] = [
  { base: 372, cap: 240, stroke: 34, at: [['D', 147, 325], ['E', 358, 500], ['S', 532, 678], ['I', 720, 754], ['G', 800, 993], ['N', 1030, 1200]] },
  { base: 672, cap: 235, stroke: 34, at: [['C', 133, 333], ['E', 360, 502], ['N', 532, 703], ['T', 733, 876], ['E', 900, 1036], ['R', 1066, 1210]] },
  { base: 820, cap: 95, stroke: 16, at: [['O', 146, 234], ['F', 248, 300], ['T', 330, 395], ['H', 407, 473], ['E', 488, 543], ['C', 578, 655], ['A', 660, 728], ['R', 742, 800], ['O', 808, 895], ['L', 908, 952], ['I', 968, 984], ['N', 1002, 1064], ['A', 1077, 1150], ['S', 1152, 1207]] },
]
/** Lay out a word from letter widths, in cap heights, `gap` apart; returns the pen and its width. */
function word(text: string, widths: Record<string, number>, gap: number, h: number, n: number): [Pen, number] {
  const pen = new Pen()
  let u = 0
  for (const ch of text) {
    if (ch === ' ') { u += 0.3; continue }
    const g = new Pen()
    CAPS[ch](g, widths[ch], h, n); pen.add(g, u); u += widths[ch] + gap
  }
  return [pen, u - gap]
}

/**
 * The detail model's windows: each plain panel of `win` becomes a dark steel
 * frame, two panes wide and three high, over a stone sill.
 */
function glaze(win: Part, frame: Part, sill: Part): Part {
  const out = new Part(), p = win.pos
  for (let i = 0; i < p.length; i += 18) {
    // Two triangles to a panel, stored in the glTF frame (x, z, -y).
    const q = [0, 1, 2, 3, 4, 5].map((k) => [p[i + k * 3], -p[i + k * 3 + 2], p[i + k * 3 + 1]] as V3)
    const o: V3 = [win.nrm[i], -win.nrm[i + 2], 0], u: V3 = [-o[1], o[0], 0], c = q[0]
    const s = q.map((v) => (v[0] - c[0]) * u[0] + (v[1] - c[1]) * u[1]), a = Math.min(...s), b = Math.max(...s)
    const z0 = Math.min(...q.map((v) => v[2])), z1 = Math.max(...q.map((v) => v[2]))
    const face = (part: Part, s0: number, s1: number, a0: number, a1: number, d: number) => {
      const P = (t: number, z: number): V3 => [c[0] + u[0] * t + o[0] * d, c[1] + u[1] * t + o[1] * d, z]
      quad(part, P(s0, a0), P(s1, a0), P(s1, a1), P(s0, a1), o)
    }
    face(frame, a, b, z0, z1, 0)
    face(sill, a - 0.12, b + 0.12, z0 - 0.2, z0, 0.04)
    const w = (b - a - 0.08) / 2, hh = (z1 - z0 - 0.08) / 3
    for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) face(out, a + 0.08 + w * k, a + w * (k + 1), z0 + 0.08 + hh * j, z0 + hh * (j + 1), 0.03)
  }
  return out
}

export function buildDesignCenter(det = false) {
  const brick = new Part(), trim = new Part(), tank = new Part(), dark = new Part(), blue = new Part()
  let win = new Part()
  const roof = tank // the roofs' white membrane is as pale as the tank
  const kit: Kit = { win, trim, roof, ground }
  // Two tall storeys of wide steel windows between brick piers.
  const mill: Row[] = [{ z0: 2.4, z1: 5.5, w: 3.4 }, { z0: 6.3, z1: 9.7, w: 3.4 }]
  const low: Row[] = [{ z0: 1.6, z1: 3.8, w: 2.6 }]
  const blocks: Block[] = [
    { poly: WEST, top: 10.4, wall: brick, rows: mill, pitch: 4.0 },
    // The 1929 corner block's Camden face is blank below and has three small
    // upper windows (corner photo); drawn below.
    { poly: RING, top: 10.4, wall: brick, rows: mill, pitch: 4.0, blank: (o, m) => o[0] > 0.9 && m[1] > 20 },
    { poly: SOUTH_W, top: 10.0, wall: brick, rows: mill, pitch: 4.0 },
    { poly: SOUTH_E, top: 5.4, wall: brick, rows: low, pitch: 3.6 },
    { poly: SOUTH_LOW, top: 4.3, wall: brick },
    { poly: YARD, top: 7.6, wall: brick, rows: low, pitch: 3.6 },
    { poly: SKILLION, top: 4.8, wall: brick, rows: low, pitch: 3.6 },
  ]
  build(blocks, kit)
  // The 1929 corner block: a low gabled parapet between its end piers, and
  // three upper windows, the middle one taller (corner photo, 9.8 m wide).
  {
    const x = 35.7, back = x - 0.4, top: Pt[] = [[21.6, 10.3], [21.6, 10.75], [24.8, 11.05], [28.1, 10.75], [28.1, 10.3]]
    for (let k = 1; k < 4; k++) for (const [f, n] of [[x + 0.04, 1], [back, -1]]) tri(brick, [f, ...top[0]], [f, ...top[k]], [f, ...top[k + 1]], [n, 0, 0])
    for (let k = 0; k < 4; k++) {
      const [a, b] = [top[k], top[k + 1]]
      quad(k % 3 ? trim : brick, [x + 0.04, ...a], [x + 0.04, ...b], [back, ...b], [back, ...a], [0, a[1] - b[1], b[0] - a[0]])
    }
    for (const [y0, y1, z0, z1] of [[21.5, 22.4, 8.45, 9.3], [24.2, 25.4, 7.65, 9.4], [27.2, 28.1, 8.45, 9.3]]) quad(win, [x + 0.05, y0, z0], [x + 0.05, y1, z0], [x + 0.05, y1, z1], [x + 0.05, y0, z1], [1, 0, 0])
    if (det) {
      for (const [y0, y1, z1] of [[19.8, 21, 10.65], [22.8, 23.7, 9.7], [25.85, 26.7, 9.7], [28.5, 29.6, 10.65]]) {
        const d = x + 0.18
        quad(brick, [d, y0, 1.6], [d, y1, 1.6], [d, y1, z1], [d, y0, z1], [1, 0, 0])
        quad(brick, [x, y0, 1.6], [d, y0, 1.6], [d, y0, z1], [x, y0, z1], [0, -1, 0]); quad(brick, [x, y1, 1.6], [d, y1, 1.6], [d, y1, z1], [x, y1, z1], [0, 1, 0])
        if (z1 > 10) { // the end piers stand clear of the parapet
          for (const [y, n] of [[y0, -1], [y1, 1]]) quad(brick, [back, y, 10.3], [x, y, 10.3], [x, y, z1], [back, y, z1], [0, n, 0])
          quad(brick, [back, y0, 10.3], [back, y1, 10.3], [back, y1, z1], [back, y0, z1], [-1, 0, 0])
        }
        quad(trim, [d + 0.02, y0, z1 - 0.18], [d + 0.02, y1, z1 - 0.18], [d + 0.02, y1, z1], [d + 0.02, y0, z1], [1, 0, 0])
        quad(trim, [x - (z1 > 10 ? 0.4 : 0), y0, z1], [d + 0.02, y0, z1], [d + 0.02, y1, z1], [x - (z1 > 10 ? 0.4 : 0), y1, z1], [0, 0, 1])
      }
      // White stone lozenges, and the datestone.
      for (const [y, z] of [[24.78, 10.15], [24.7, 6.5], [21.75, 4.45], [27.65, 4.5]]) quad(trim, [x + 0.04, y, z - 0.21], [x + 0.04, y + 0.21, z], [x + 0.04, y, z + 0.21], [x + 0.04, y - 0.21, z], [1, 0, 0])
      quad(trim, [x + 0.05, 24.33, 4.28], [x + 0.05, 25.07, 4.28], [x + 0.05, 25.07, 4.68], [x + 0.05, 24.33, 4.68], [1, 0, 0])
      const d = new Pen()
      d.moveTo([0.12, 0]).lineTo([0.12, 1])
      for (const u of [0.5, 1.9]) d.moveTo([u + 0.1, 0.05]).quadTo([u + 0.55, 0.1], [u + 0.5, 0.7], 3).cubicTo([u + 0.5, 1.08], [u, 1.08], [u, 0.7], 3).cubicTo([u, 0.36], [u + 0.45, 0.36], [u + 0.5, 0.66], 3)
      d.moveTo([1.22, 0.76]).cubicTo([1.26, 1.06], [1.72, 1.04], [1.68, 0.7], 4).lineTo([1.2, 0.05]).lineTo([1.72, 0.05])
      strokes(dark, d.paths, { width: 0.13, depth: 0, flat: true, place: (u, v, w) => [x + 0.07 + w, 24.43 + u * 0.225, 4.38 + v * 0.2] })
    }
  }
  // Worthington: a raised run of parapet, and the mill's own door.
  {
    const y = 29.06, z0 = 10.25, z1 = 10.8, a = -20.1, b = -14.4
    for (const [f, n] of [[y, 1], [y - 0.4, -1]]) quad(brick, [a, f, z0], [b, f, z0], [b, f, z1], [a, f, z1], [0, n, 0])
    for (const [f, n] of [[a, -1], [b, 1]]) quad(brick, [f, y - 0.4, z0], [f, y, z0], [f, y, z1], [f, y - 0.4, z1], [n, 0, 0])
    quad(trim, [a, y - 0.4, z1], [b, y - 0.4, z1], [b, y, z1], [a, y, z1], [0, 0, 1])
    // Facing the wall, right is -x: `at` counts metres to the reader's right.
    const cx = -7.35, wall = 29.12, at = (u: number, z: number, d: number): V3 => [cx - u, wall + d, z], N: V3 = [0, 1, 0]
    const rect = (p: Part, u0: number, u1: number, a0: number, a1: number, d: number) => quad(p, at(u0, a0, d), at(u1, a0, d), at(u1, a1, d), at(u0, a1, d), N)
    const g = ground([cx, wall])
    rect(dark, -0.95, 0.95, g, 3.2, 0.06)
    // The canopy, hung out over the pavement.
    rect(dark, -2.1, 2.1, 3.35, 3.75, 1.7)
    for (const z of [3.35, 3.75]) quad(dark, at(-2.1, z, 0), at(2.1, z, 0), at(2.1, z, 1.7), at(-2.1, z, 1.7), [0, 0, z > 3.5 ? 1 : -1])
    for (const u of [-2.1, 2.1]) quad(dark, at(u, 3.35, 0), at(u, 3.35, 1.7), at(u, 3.75, 1.7), at(u, 3.75, 0), [-Math.sign(u), 0, 0])
    // The stone over it: a body on two ears, with a low gable.
    const S = 4.6
    rect(trim, -1.3, 1.3, S, S + 0.47, 0.08)
    for (const u of [-1.3, 0.82]) rect(trim, u, u + 0.48, S - 0.3, S, 0.08)
    tri(trim, at(-0.83, S + 0.625, 0.08), at(0.83, S + 0.625, 0.08), at(0, S + 0.77, 0.08), N); rect(trim, -0.83, 0.83, S + 0.47, S + 0.625, 0.08)
    if (det) {
      const W = { N: 0.8, E: 0.5, B: 0.55, L: 0.5, K: 0.66, I: 0.1, T: 0.68, G: 0.82, C: 0.78, O: 0.9, '.': 0.11 }
      const [pen, w] = word('NEBEL KNITTING CO.', W, 0.2, 0.055, 4), k = 2.2 / w
      strokes(dark, pen.paths, { width: 0.11, depth: 0, flat: true, place: (u, v, o) => at(-1.1 + u * k, S + 0.15 + v * 0.165, 0.1 + o) })
    }
  }
  if (det) {
    win = glaze(win, dark, trim)
    // The mill door's leaves and the light over it.
    for (const [u0, u1, z0, z1] of [[-0.78, -0.06, ground([-7.35, 29.12]) + 0.15, 2.9], [0.06, 0.78, ground([-7.35, 29.12]) + 0.15, 2.9], [-0.76, 0.76, 3.82, 4.55]])
      quad(win, [-7.35 - u0, 29.21, z0], [-7.35 - u1, 29.21, z0], [-7.35 - u1, 29.21, z1], [-7.35 - u0, 29.21, z1], [0, 1, 0])
  }

  // --- The water tower.
  const [cx, cy] = TANK_AT, g0 = ground(TANK_AT)
  const BOWL = 29, DRUM = 31.9, EAVE = 38.2, PEAK = 40.3, R = 3.3
  // Four legs, battered in from a 9 m square to the drum, a central riser,
  // two rings of struts and the balcony.
  const legAt = (z: number): XY[] => {
    const h = 4.5 + (2.3 - 4.5) * (z - g0) / (DRUM - g0)
    return [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]]
  }
  const L0 = legAt(g0 - 0.3), L1 = legAt(DRUM - 0.15)
  for (let i = 0; i < 4; i++) strut(tank, [L0[i][0], L0[i][1], g0 - 0.3], [L1[i][0], L1[i][1], DRUM - 0.15], det ? 0.5 : 0.6)
  for (const z of [10.4, 20.6]) {
    const Q = legAt(z)
    for (let i = 0; i < 4; i++) strut(tank, [Q[i][0], Q[i][1], z], [Q[(i + 1) % 4][0], Q[(i + 1) % 4][1], z], 0.3)
  }
  lathe(tank, TANK_AT, [[0.55, g0 - 0.3], [0.55, BOWL + 0.2]], 8)
  // The balcony, and in the detail model its railing.
  lathe(dark, TANK_AT, [[R, DRUM - 0.15], [R + 0.7, DRUM - 0.15], [R + 0.7, DRUM + 0.15], [R, DRUM + 0.15]], det ? 24 : 16)
  if (det) {
    const N = 16, at = (i: number, z: number): V3 => { const a = i / N * 2 * Math.PI; return [cx + (R + 0.62) * Math.cos(a), cy + (R + 0.62) * Math.sin(a), z] }
    for (let i = 0; i < N; i++) {
      strut(dark, at(i, DRUM + 0.15), at(i, DRUM + 1.15), 0.07)
      for (const z of [DRUM + 0.65, DRUM + 1.15]) strut(dark, at(i, z), at(i + 1, z), 0.07)
    }
  }
  // Half-round bowl, drum, conical roof with its eaves, finial.
  const seg = det ? 32 : 16
  lathe(tank, TANK_AT, [[0.55, BOWL], ...[1, 2, 3, 4].map((k): [number, number] => { const a = 0.17 + (Math.PI / 2 - 0.17) * k / 4; return [R * Math.sin(a), DRUM - (DRUM - BOWL) * Math.cos(a)] })], seg)
  lathe(tank, TANK_AT, [[R, DRUM], [R, EAVE + 0.2]], seg)
  lathe(tank, TANK_AT, [[R, EAVE + 0.2], [R + 0.5, EAVE]], seg)
  lathe(tank, TANK_AT, [[R + 0.5, EAVE], [0.3, PEAK]], seg)
  lathe(tank, TANK_AT, [[0.3, PEAK], [0, PEAK + 0.3]], 8)

  // --- What is painted on the drum. `deg` is the model angle about its axis;
  // the reader, outside, sees it grow to the right.
  const on = (deg: number, z: number, d: number): V3 => { const a = deg * Math.PI / 180; return [cx + (R + d) * Math.cos(a), cy + (R + d) * Math.sin(a), z] }
  const patch = (p: Part, a: number, b: number, z0: number, z1: number, d: number) => {
    const n = Math.ceil((b - a) / (det ? 8 : 16))
    for (let i = 0; i < n; i++) { const s = a + (b - a) * i / n, t = a + (b - a) * (i + 1) / n, m = (s + t) * Math.PI / 360; quad(p, on(s, z0, d), on(t, z0, d), on(t, z1, d), on(s, z1, d), [Math.cos(m), Math.sin(m), 0]) }
  }
  patch(blue, -66, 3.3, 34.4, 35.5, 0.05)
  patch(blue, 79, 150, 34.4, 35.5, 0.05)
  patch(dark, 3.3, 79, 34, 37.2, 0.05)
  // The wordmark, from tracing pixels to the drum: 1225 px span 69 degrees.
  const mark = (x: number, y: number, o: number) => on(7 + (x - 60) / 1225 * 69, 36.9 - (y - 55) / 817 * 2.7, 0.1 + o)
  // `strokes` reads the way out at u = 0, so each line is set about the panel's middle.
  const MID = 672
  for (const l of WORDMARK.slice(0, det ? 3 : 2)) {
    const pen = new Pen(), h = l.stroke / l.cap / 2
    for (const [ch, x0, x1] of l.at) { const g = new Pen(); CAPS[ch](g, (x1 - x0) / l.cap, h, det ? 5 : 3); pen.add(g, (x0 - MID) / l.cap) }
    strokes(tank, pen.paths, { width: h * (det ? 2 : 2.4), depth: 0, flat: true, place: (u, v, w) => mark(MID + u * l.cap, l.base - v * l.cap, w) })
  }
  if (det) {
    const rim = new Pen()
    for (const y of [55, 872]) { rim.moveTo([60, y]); for (let k = 1; k <= 9; k++) rim.lineTo([60 + 1225 * k / 9, y]) }
    for (const x of [60, 1285]) rim.moveTo([x, 45]).lineTo([x, 882])
    strokes(tank, rim.paths.map((q) => q.map(([x, y]) => [x - MID, -y] as Pt)), { width: 20, depth: 0, flat: true, place: (u, v, w) => mark(MID + u, -v, w) })
    const W = { H: 0.72, S: 0.56, E: 0.52, i: 0.15, s: 0.42, t: 0.38, o: 0.56, r: 0.36, c: 0.44, u: 0.52, h: 0.52, n: 0.52, d: 0.55 }
    for (const mid of [-31.5, 114.5]) for (const [text, z] of [['Historic', 35.03], ['South End', 34.53]] as [string, number][]) {
      const [pen, w] = word(text, W, 0.13, 0.075, 3)
      strokes(tank, pen.translate(-w / 2).paths, { width: 0.15, depth: 0, flat: true, place: (u, v, o) => on(mid + u * 0.37 / R * 180 / Math.PI, z + v * 0.37, 0.09 + o) })
    }
  }

  return {
    id: ID, name: 'Design Center of the Carolinas', height: PEAK + 0.3,
    parts: [
      { part: brick, material: NEBEL_BRICK },
      { part: win, material: PALETTE.window },
      { part: trim, material: PALETTE.trim },
      { part: tank, material: TANK },
      { part: dark, material: CHARCOAL },
      { part: blue, material: BAND },
    ],
  }
}

if (import.meta.main) for (const det of [false, true]) {
  const b = buildDesignCenter(det), n = b.parts.reduce((s, p) => s + p.part.triangles, 0)
  const glb = writeGlb(b.name, b.parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', height: b.height })
  await Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url), glb)
  console.log(det ? 'detail' : 'low', n, 'triangles', glb.length, 'bytes', b.parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
