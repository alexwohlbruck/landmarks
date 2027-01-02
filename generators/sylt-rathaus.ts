/**
 * Rathaus and Alter Kursaal, Westerland, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-rathaus.ts
 *
 * The former Kurhaus of the 1890s, now town hall, casino and event hall: walls
 * of cream glazed brick with toothed red bands over a red-brick base, dark
 * slate roofs, two square towers with bell-shaped roofs and copper spires,
 * five shed dormers and a glazed veranda between them, and across the east end
 * the Kursaal hall, half-hipped, with a great segmental window under a white
 * timber arch. One connected building, one OSM outline.
 *
 * Frame: bearing 342.4 (the front runs along x), origin at the OSM outline's
 * centroid. Authored in the survey's frame in metres NHN, then moved (SHIFT)
 * onto the OSM outline, which lies 2.7 m south of the survey here, like its
 * neighbours. y = 0 is 2.25 m NHN, the street to the east. The terrace in
 * front (5.35 m NHN) is in the map's terrain, so it is not drawn.
 *
 * sylt-hotel-stadt-hamburg.ts takes its roof, board and lettering helpers.
 *
 * Sources
 * - Surface model bDOM20 (2024), terrain DGM1, LoD2 building model, aerial:
 *   (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 * - OSM way/128439313 (ODbL), identity and place. Wikidata Q58400707.
 * - Photos, all on https://commons.wikimedia.org/wiki/File:...
 *   Westerland_Andreas-Nielsen-Straße_1.jpg, Arnoldius, CC BY-SA 4.0 (front, the main source)
 *   Rathaus_Westerland.JPG, Drow69, CC BY-SA 4.0 (south-west)
 *   Westerland,Alterkursaal,Jan.2009_-_panoramio.jpg, de Pourquery Franz, CC BY 3.0 (south-east)
 *   Ehemalige_Feuerwehr_Westerland_2018_NW.jpg, Hans G. Oberlack, CC BY-SA 4.0 (west gable)
 *   Aerial_photograph_8134_DxO.jpg, Walter Rademacher, CC BY-SA 3.0 (rear, 2012)
 *   Westerland,_Sylt_(Rathaus).jpg, Wilhelm II. Hohenzollern, CC BY-SA 4.0
 *   Alter_Kursaal_und_Rathaus_von_Westerland_Insel_Sylt_-_panoramio.jpg, www.fleno.de, CC BY-SA 3.0
 *   Westerland_Kurhaus.jpg, Uwe Barghaan, CC BY 3.0
 *   Westerland_Casino.jpg, Magnus Manske, CC BY-SA 3.0
 *   Westerland,_Andreas-Nielsen-Straße_1,_Casino_1/2/5.jpg, 4spring, CC0
 *
 * Measured (surface model): plan, ridges at 25.1 and 25.3 m NHN, slopes, half
 *   hips, chimneys. Measured from photos by camera fit (0.2 to 0.4 m): eaves,
 *   bell roofs and spires, every opening, band, sign and dormer of the south
 *   front and the west gable, the south-east corner.
 * Estimated: the wall windows and door seen dimly behind the veranda's glass;
 *   depths of reveals; sills of the hall's five east windows (a
 *   restaurant hides them); the two dark doors below them.
 * Invented: the rear wall's windows, in the front's rhythm; no photo shows it.
 * Doubts: six rear dormers show in both aerials, but the surface model is
 *   smooth there, so their height is a guess. The north gable, the hall's west
 *   clerestory and the yard wing stay plain.
 * Left out: the former fire station that touches the north-west corner (OSM
 *   way/128439312, its own address and building), steps, railings, flagpoles,
 *   lamps, benches, and the gallery's signs in the veranda.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { archBand, box, flat, outline, poly, rect, relief, stroke, wall, write, type Face, type Layer, type Opening, type UZ } from './sylt-st-severin'
import { ball, inset, turned } from './sylt-st-niels'

// Built in the survey's frame (x along the front, y to the back, heights in metres NHN), then moved to the anchor.
const SHIFT: V3 = [-3.175, 2.428, -2.25]
const PAVE = 5.35 // the terrace at the front doors
const T = 0.24 // roof thickness

export type Prof = [number, number][]
export const zAt = (p: Prof, c: number) => {
  for (let i = 0; i < p.length - 1; i++) if (c <= p[i + 1][0] || i === p.length - 2) { const [a, za] = p[i], [b, zb] = p[i + 1]; return za + ((zb - za) * (c - a)) / (b - a) }
  return 0
}
/** Piecewise linear lookup, constant beyond its ends. */
const lin = (p: Prof) => (c: number) => (c <= p[0][0] ? p[0][1] : c >= p[p.length - 1][0] ? p[p.length - 1][1] : zAt(p, c))

/** A roof slab with underside, eaves and verges: `prof` runs across the ridge, from a0 to a1 along it. */
export function slab(part: Part, M: (a: number, c: number, z: number) => V3, prof: Prof, a0: (c: number) => number, a1: (c: number) => number, cuts: number[] = []) {
  const cs = [...prof.map((p) => p[0]), ...cuts].sort((a, b) => a - b), e0 = M(0, 0, 0), ea = M(1, 0, 0), along: V3 = [ea[0] - e0[0], ea[1] - e0[1], 0], ec = M(0, 1, 0), over: V3 = [ec[0], ec[1], 0]
  const neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
  for (let i = 0; i < cs.length - 1; i++) {
    const c = cs[i], d = cs[i + 1], z = zAt(prof, c), y = zAt(prof, d)
    const ring = (t: number) => [M(a0(c), c, z - t), M(a1(c), c, z - t), M(a1(d), d, y - t), M(a0(d), d, y - t)]
    const u = ring(0), l = ring(T)
    // a tip where the two ends meet is a triangle
    const flat3 = (r: V3[]) => r.filter((p, k) => { const q = r[(k + 1) % 4]; return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) > 1e-4 })
    poly(part, flat3(u), [0, 0, 1]); poly(part, flat3(l), [0, 0, -1])
    poly(part, [u[0], u[3], l[3], l[0]], neg(along)); poly(part, [u[1], u[2], l[2], l[1]], along)
    if (!i) poly(part, [u[0], u[1], l[1], l[0]], neg(over))
    if (i === cs.length - 2) poly(part, [u[2], u[3], l[3], l[2]], over)
  }
}
/** A closed plate: a convex outline and the same moved by `d`. */
export function plate(part: Part, q: V3[], d: V3) {
  const m = (p: V3): V3 => [p[0] + d[0], p[1] + d[1], p[2] + d[2]], c = q.reduce((s, p) => [s[0] + p[0] / q.length, s[1] + p[1] / q.length, s[2] + p[2] / q.length] as V3, [0, 0, 0] as V3)
  poly(part, q, [-d[0], -d[1], -d[2]]); poly(part, q.map(m), d)
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length], e: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], n: V3 = [e[1] * d[2] - e[2] * d[1], e[2] * d[0] - e[0] * d[2], e[0] * d[1] - e[1] * d[0]]
    const s = Math.sign(n[0] * (a[0] - c[0]) + n[1] * (a[1] - c[1]) + n[2] * (a[2] - c[2])) || 1
    poly(part, [a, b, m(b), m(a)], [n[0] * s, n[1] * s, n[2] * s])
  })
}
/** One sloping face as a slab. */
export function sheet(part: Part, pts: V3[], t = T) {
  const low = pts.map((p) => [p[0], p[1], p[2] - t] as V3), c = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length, 0] as V3, [0, 0, 0] as V3)
  poly(part, pts, [0, 0, 1]); poly(part, low, [0, 0, -1])
  pts.forEach((p, i) => { const j = (i + 1) % pts.length, q = pts[j]; poly(part, [p, q, low[j], low[i]], [(q[1] - p[1]) * Math.sign((q[1] - p[1]) * (p[0] - c[0]) - (q[0] - p[0]) * (p[1] - c[1])), -(q[0] - p[0]) * Math.sign((q[1] - p[1]) * (p[0] - c[0]) - (q[0] - p[0]) * (p[1] - c[1])), 0]) })
}

// ---- roof profiles, front to back (main wing) and west to east (hall)
const RW: Prof = [[-17.75, 13.8], [-16.1, 15.7], [-14.5, 17.75], [-8, 25.1], [-2, 18.8], [0, 16.5], [2, 13.95]]
const RM: Prof = [[-17.75, 14.7], [-16.1, 16.3], [-14.3, 18.4], [-8, 25.1], [-2, 19.7], [0, 17.8], [1.2, 16.7], [2.05, 15.75]]
const HS: Prof = [[13, 15.2], [14.4, 16.4], [16.77, 19.5], [21.7, 25.3], [26.15, 19.5], [28.1, 17], [28.9, 15.9], [29.95, 15.1]]
const HM: Prof = [...HS.slice(0, 6), [29.2, 15], [30.75, 13.65]]
const BELL: [number, number][] = [[4.5, 14.95], [4.1, 15.4], [3.76, 15.98], [3.5, 16.85], [3.34, 17.75], [3.18, 18.5], [2.96, 19.2], [2.6, 20.02], [2.14, 20.81], [1.5, 21.82], [0.95, 22.75], [0.64, 23.35]]
const SPIRE: [number, number][] = [[0.74, 23.3], [0.5, 24.05], [0.33, 24.8], [0.2, 25.9], [0.13, 27.2], [0.09, 29.3]]

/** A glazing bar or frame piece whose ends butt against something: a front and its two long sides. */
export function bar(part: Part, P: Face, [[u0, z0], , [u1, z1]]: UZ[], out: number) {
  const q = (a: UZ, b: UZ) => part.quad(P(...a, 0.03), P(...b, 0.03), P(...b, -out), P(...a, -out))
  part.quad(P(u0, z0, -out), P(u1, z0, -out), P(u1, z1, -out), P(u0, z1, -out))
  if (u1 - u0 < z1 - z0) { q([u1, z0], [u1, z1]); q([u0, z1], [u0, z0]) } else { q([u0, z0], [u1, z0]); q([u1, z1], [u0, z1]) }
}

/** A closed white board under a roof's edge; a and b lie on the roof's top, the board's upper edge 10 cm below it. */
export function verge(part: Part, P: Face, a: UZ, b: UZ, w: number, out = 0.07, back = 0.12) {
  { // its ends stand a little proud of the eaves
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.13, d: UZ = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    a = [a[0] - d[0], a[1] - d[1]]; b = [b[0] + d[0], b[1] + d[1]]
  }
  const c = Math.abs(b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), t = 0.1, h = w / Math.max(c, 0.3)
  const q: UZ[] = [[a[0], a[1] - t], [b[0], b[1] - t], [b[0], b[1] - t - h], [a[0], a[1] - t - h]]
  const mid: UZ = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - t - h / 2], o = P(0, 0), n = P(0, 0, -1), nn: V3 = [n[0] - o[0], n[1] - o[1], 0]
  poly(part, q.map(([u, z]) => P(u, z, -out)), nn); poly(part, q.map(([u, z]) => P(u, z, back)), [-nn[0], -nn[1], 0])
  q.forEach((e, i) => { const f = q[(i + 1) % 4], m = P((e[0] + f[0]) / 2, (e[1] + f[1]) / 2), k = P(...mid); poly(part, [P(...e, -out), P(...f, -out), P(...f, back), P(...e, back)], i % 2 ? [m[0] - k[0], m[1] - k[1], 0] : [0, 0, i ? -1 : 1]) })
}

/** Condensed slab letters as centre lines, in cap heights: [width, strokes]. */
const LET: Record<string, [number, (p: Pen) => void]> = {
  A: [0.62, (p) => { p.moveTo([0.05, 0]).lineTo([0.31, 1]).lineTo([0.57, 0]); p.moveTo([0.15, 0.32]).lineTo([0.47, 0.32]) }],
  B: [0.52, (p) => { p.moveTo([0.08, 0]).lineTo([0.08, 1]); p.moveTo([0, 0.94]).lineTo([0.27, 0.94]).quadTo([0.45, 0.94], [0.45, 0.74], 3).quadTo([0.45, 0.53], [0.27, 0.53], 3).lineTo([0.08, 0.53]); p.moveTo([0.27, 0.53]).quadTo([0.48, 0.53], [0.48, 0.3], 3).quadTo([0.48, 0.06], [0.27, 0.06], 3).lineTo([0, 0.06]) }],
  D: [0.6, (p) => { p.moveTo([0.09, 0]).lineTo([0.09, 1]); p.moveTo([0, 0.94]).lineTo([0.25, 0.94]).quadTo([0.52, 0.94], [0.52, 0.5], 4).quadTo([0.52, 0.06], [0.25, 0.06], 4).lineTo([0, 0.06]) }],
  E: [0.48, (p) => { p.moveTo([0.09, 0]).lineTo([0.09, 1]); p.moveTo([0, 0.94]).lineTo([0.44, 0.94]); p.moveTo([0.09, 0.52]).lineTo([0.36, 0.52]); p.moveTo([0, 0.06]).lineTo([0.46, 0.06]) }],
  G: [0.64, (p) => { p.moveTo([0.56, 0.78]).quadTo([0.48, 0.95], [0.32, 0.95], 3).quadTo([0.07, 0.95], [0.07, 0.5], 4).quadTo([0.07, 0.05], [0.34, 0.05], 4).quadTo([0.48, 0.05], [0.55, 0.14], 2).lineTo([0.55, 0.42]).lineTo([0.38, 0.42]) }],
  H: [0.62, (p) => { for (const x of [0.12, 0.5]) { p.moveTo([x, 0]).lineTo([x, 1]) } p.moveTo([0.12, 0.5]).lineTo([0.5, 0.5]) }],
  I: [0.24, (p) => { p.moveTo([0.12, 0]).lineTo([0.12, 1]); for (const y of [0.05, 0.95]) p.moveTo([0, y]).lineTo([0.24, y]) }],
  K: [0.58, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); p.moveTo([0.1, 0.38]).lineTo([0.5, 1]); p.moveTo([0.24, 0.58]).lineTo([0.53, 0]) }],
  L: [0.46, (p) => { p.moveTo([0.1, 1]).lineTo([0.1, 0.06]).lineTo([0.46, 0.06]) }],
  M: [0.72, (p) => { p.moveTo([0.08, 0]).lineTo([0.1, 1]).lineTo([0.36, 0.2]).lineTo([0.62, 1]).lineTo([0.64, 0]) }],
  N: [0.62, (p) => { p.moveTo([0.09, 0]).lineTo([0.09, 1]).lineTo([0.53, 0]).lineTo([0.53, 1]) }],
  O: [0.66, (p) => { p.moveTo([0.33, 0.95]).quadTo([0.07, 0.95], [0.07, 0.5], 4).quadTo([0.07, 0.05], [0.33, 0.05], 4).quadTo([0.59, 0.05], [0.59, 0.5], 4).quadTo([0.59, 0.95], [0.33, 0.95], 4) }],
  P: [0.5, (p) => { p.moveTo([0.09, 0]).lineTo([0.09, 1]); p.moveTo([0, 0.94]).lineTo([0.27, 0.94]).quadTo([0.47, 0.94], [0.47, 0.69], 3).quadTo([0.47, 0.44], [0.27, 0.44], 3).lineTo([0.09, 0.44]) }],
  R: [0.56, (p) => { p.moveTo([0.09, 0]).lineTo([0.09, 1]); p.moveTo([0, 0.94]).lineTo([0.27, 0.94]).quadTo([0.47, 0.94], [0.47, 0.72], 3).quadTo([0.47, 0.5], [0.27, 0.5], 3).lineTo([0.09, 0.5]); p.moveTo([0.27, 0.5]).lineTo([0.52, 0]) }],
  S: [0.5, (p) => { p.moveTo([0.43, 0.78]).quadTo([0.42, 0.94], [0.25, 0.94], 3).quadTo([0.07, 0.94], [0.07, 0.74], 3).quadTo([0.07, 0.58], [0.25, 0.5], 3).quadTo([0.44, 0.42], [0.44, 0.26], 3).quadTo([0.44, 0.06], [0.25, 0.06], 3).quadTo([0.07, 0.06], [0.06, 0.24], 3) }],
  T: [0.52, (p) => { p.moveTo([0.26, 0]).lineTo([0.26, 1]); p.moveTo([0, 0.94]).lineTo([0.52, 0.94]) }],
  U: [0.58, (p) => { p.moveTo([0.09, 1]).lineTo([0.09, 0.28]).quadTo([0.09, 0.06], [0.29, 0.06], 3).quadTo([0.49, 0.06], [0.49, 0.28], 3).lineTo([0.49, 1]) }],
  Z: [0.5, (p) => { p.moveTo([0.03, 0.94]).lineTo([0.45, 0.94]).lineTo([0.05, 0.06]).lineTo([0.48, 0.06]) }],
  ' ': [0.28, () => {}],
}
/** Letters standing `off` metres in front of a wall, stretched to run from u0 to u1. */
export function sign(slate: Part | undefined, part: Part, P: Face, text: string, u0: number, u1: number, z: number, h: number, off: number, weight = 0.16, thick = 0.12) {
  const gap = 0.12, w = [...text].reduce((s, c) => s + LET[c][0] + gap, -gap), k = (u1 - u0) / w, pen = new Pen()
  let u = 0
  for (const c of text) { const l = new Pen(); LET[c][1](l); pen.add(l, u); u += LET[c][0] + gap }
  // the letters are drawn in cap heights; `place` scales them, so strokes stay even when k is near h
  if (slate) strokes(slate, pen.paths as Pt[][], { width: weight + 0.13, depth: 0.09, back: true, place: (a, b, d) => P(u0 + a * k, z + b * h, -off - d) })
  if (slate) off += 0.08
  strokes(part, pen.paths as Pt[][], { width: weight, depth: thick, back: true, place: (a, b, d) => P(u0 + a * k, z + b * h, -off - d) })
}

function build(detail: boolean): Layer[] {
  const cream = new Part(), brick = new Part(), slate = new Part(), white = new Part(), glass = new Part(), copper = new Part()
  const N = detail ? 14 : 6
  const front: Face[] = [] // walls that keep their second course in the low model
  const hs = flat(0, -19.49, 1, 0)
  const base = [{ part: brick, to: () => 7.55 }, { part: cream, to: () => 1e6 }]

  // ================================================================ openings
  /** A window with a flat or segmental head: white frame, one mullion or more, a transom. */
  const win = (P: Face, u: number, w: number, z0: number, z1: number, head: Opening['head'], o: { mul?: number } = {}): Opening[] => {
    if (!detail && w < 2.4) { relief(glass, P, outline(u, w, z0, z1, head, 4), 0.07); return [] }
    const D = 0.18, Q = inset(P, D), b = detail ? 0.09 : 0.13, h = z1 - z0, top = head === 'flat' ? z1 : z1 - (head === 'round' ? w / 2 : w * 0.2)
    const zt = head === 'round' ? z0 + h * 0.42 : z0 + h * 0.64
    const n = (o.mul ?? 1) + 1, arc = (x: number) => (head === 'round' ? top + Math.sqrt(Math.max(0, (w / 2) ** 2 - (x - u) ** 2)) : head === 'segment' ? z1 - w * 0.2 * ((2 * (x - u)) / w) ** 2 : z1)
    if (detail || w > 1.6) for (let i = 1; i < n; i++) { const x = u - w / 2 + (w * i) / n; bar(white, Q, rect(x - b / 2, x + b / 2, z0, arc(x) - 0.03), 0.09) }
    if (detail && n > 2) for (let i = 0; i < n; i++) { const x = u - w / 2 + (w * (i + 0.5)) / n; bar(white, Q, rect(x - 0.025, x + 0.025, zt, arc(x) - 0.03), 0.065) }
    if (detail || w > 1.6) bar(white, Q, rect(u - w / 2, u + w / 2, zt - b / 2, zt + b / 2), 0.1)
    if (detail) {
      for (const s of [-1, 1]) bar(white, Q, rect(Math.min(u + s * w / 2, u + s * (w / 2 - 0.08)), Math.max(u + s * w / 2, u + s * (w / 2 - 0.08)), z0, top), 0.08)
      bar(white, Q, rect(u - w / 2, u + w / 2, z0, z0 + 0.1), 0.085)
      relief(white, P, rect(u - w / 2 - 0.06, u + w / 2 + 0.06, z0 - 0.1, z0 + 0.07), 0.08, D)
    }
    return [{ u, w, z0, z1, head, n: N, fill: glass, depth: D, reveal: head === 'flat' ? white : cream }]
  }
  /** The coupled windows of the upper floor in their pale surround. */
  const pair = (P: Face, u: number, z0 = 12.13, z1 = 13.76): Opening[] => {
    const h = 1.88, s = 0.21
    relief(white, P, rect(u - h, u + h, z1, z1 + s), 0.07); relief(white, P, rect(u - h, u + h, z0 - s, z0), 0.09)
    for (const k of [-1, 1]) bar(white, P, rect(Math.min(u + k * h, u + k * (h - s)), Math.max(u + k * h, u + k * (h - s)), z0, z1), 0.07)
    bar(white, P, rect(u - 0.15, u + 0.15, z0, z1), 0.07)
    const o = [-1, 1].map((k): Opening => ({ u: u + k * 0.91, w: 1.52, z0, z1, head: 'flat', fill: glass, depth: 0.16, reveal: white }))
    if (detail) for (const k of [-1, 1]) {
      const Q = inset(P, 0.16), c = u + k * 0.91
      bar(white, Q, rect(c - 0.76, c + 0.76, 13.18, 13.3), 0.1); bar(white, Q, rect(c - 0.07, c + 0.07, z0, z1), 0.09)
      { for (const q of [-0.51, -0.25, 0.25, 0.51]) bar(white, Q, rect(c + q - 0.03, c + q + 0.03, 13.3, z1), 0.07); bar(white, Q, rect(c - 0.76, c + 0.76, z0, z0 + 0.09), 0.08) }
    }
    return o
  }
  /** A round-arched entrance with glazed white doors. */
  const portal = (P: Face, u: number, w: number, top: number, depth: number): Opening => {
    const Q = inset(P, depth), s = top - w / 2, b = detail ? 0.12 : 0.2, zt = 7.5
    bar(white, Q, rect(u - w / 2, u + w / 2, zt - 0.14, zt + 0.12), 0.14)
    if (detail) bar(white, Q, rect(u - w / 2, u + w / 2, PAVE, PAVE + 0.6), 0.09)
    for (const k of [-1, 0, 1]) bar(white, Q, rect(u + (k * w) / 4 - b, u + (k * w) / 4 + b, PAVE, zt), 0.1)
    for (const k of [-1, 1]) bar(white, Q, rect(u + (k * w) / 5.4 - b / 2, u + (k * w) / 5.4 + b / 2, zt, s + Math.sqrt((w / 2) ** 2 - (w / 5.4) ** 2) - 0.03), 0.1)
    if (detail) {
      archBand(white, Q, u, s, w / 2 - 0.13, w / 2 + 0.02, 0.12, N)
      for (const k of [-1, 1]) bar(white, Q, rect(Math.min(u + k * w / 2, u + k * (w / 2 - 0.13)), Math.max(u + k * w / 2, u + k * (w / 2 - 0.13)), PAVE, s), 0.12)
      for (const z of [6.42, 6.9]) bar(white, Q, rect(u - w / 2, u + w / 2, z - 0.03, z + 0.03), 0.07)
      for (const z of [8.05, 8.6]) { const e = z > s ? Math.sqrt((w / 2) ** 2 - (z - s) ** 2) : w / 2; bar(white, Q, rect(u - e, u + e, z - 0.03, z + 0.03), 0.07) }
      for (const k of [-1.5, -0.5, 0.5, 1.5]) bar(white, Q, rect(u + (k * w) / 4 - 0.025, u + (k * w) / 4 + 0.025, PAVE + 0.6, zt), 0.065)
      archBand(cream, P, u, s, w / 2 + 0.06, w / 2 + 0.44, 0.06, N)
    }
    return { u, w, z0: PAVE, z1: top, head: 'round', n: N, fill: glass, depth, reveal: cream }
  }

  /** A red string course on a wall; close up with a toothed course beneath it. */
  const course = (P: Face, u0: number, u1: number, z: number, skip: [number, number][] = []) => {
    if (!detail && z === 11.28 && P !== hs && !front.includes(P)) return
    let a = u0
    for (const [s, e] of [...skip, [u1, u1] as [number, number]]) {
      if (s - a > 0.05) {
        relief(brick, P, rect(a, s, detail ? z + 0.09 : z, z + 0.24), 0.07)
        if (detail) { const n = Math.max(1, Math.round((s - a) / 0.36)); for (let i = 0; i < n; i++) relief(brick, P, rect(a + ((s - a) * (i + 0.27)) / n, a + ((s - a) * (i + 0.73)) / n, z - 0.02, z + 0.1), 0.065) }
      }
      a = e
    }
  }
  const cornice = (P: Face, u0: number, u1: number, z0: number, z1: number) => { relief(white, P, rect(u0, u1, z0, z1), 0.14); if (detail) relief(white, P, rect(u0, u1, (z0 + z1) / 2, z1), 0.24) }

  // ================================================================ main wing
  const MX = (a: number, c: number, z: number): V3 => [a, c, z]
  const HF = -14.85, HR = -0.7, GF = -10.42, GR = -5.43, W0 = -35.9, G0 = -30.75
  slab(slate, MX, RW, lin([[HF, W0], [GF, G0], [GR, G0], [HR, W0]]), () => -22.4, [HF, GF, GR, HR])
  slab(slate, MX, RM, () => -22.4, () => 21)
  // where the higher eaves begin
  for (const [a, b] of [[-17.75, -14.5], [-8, -2], [-2, 0], [0, 2]]) plate(slate, ([[a, zAt(RW, a) - 0.1], [b, zAt(RW, b) - 0.1], [b, zAt(RM, b) - 0.1], [a, zAt(RM, a) - 0.1]] as UZ[]).map(([y, z]) => [-22.48, y, z] as V3), [0.1, 0, 0])
  // clipped west gable and the small slated gable over it
  sheet(slate, [[W0 + 0.04, HF, 17.27], [W0 + 0.04, HR, 17.27], [-30.4, -5.11, 22.7], [-30.4, -10.12, 22.7]])
  poly(slate, [[-30.4, -10.8, 21.9], [-30.4, -8, 25.05], [-30.4, -4.9, 21.9]], [-1, 0, 0])
  { const G = flat(G0, 0, 0, -1); verge(white, G, [8, 25.1], [-GF, zAt(RW, GF)], 0.24); verge(white, G, [8, 25.1], [-GR, zAt(RW, GR)], 0.24) }

  // west gable wall
  const west = flat(-35.53, 0, 0, -1), topW = (u: number) => Math.min(zAt(RW, -u), 17.62) - 0.12
  {
    const o = [
      ...win(west, 4.1, 1.15, 14.8, 16.1, 'flat'), ...win(west, 6.25, 0.8, 14.8, 16.1, 'flat', { mul: 0 }), ...win(west, 8.05, 0.8, 14.8, 16.1, 'flat', { mul: 0 }), ...win(west, 10.3, 1.15, 14.8, 16.1, 'flat'),
      ...win(west, 0.5, 0.78, 11.15, 12.72, 'segment', { mul: 0 }), ...win(west, 4.95, 2.7, 11, 13.1, 'segment', { mul: 3 }), ...win(west, 9.6, 2.7, 11, 13.1, 'segment', { mul: 3 }),
      ...win(west, 0.5, 0.78, 6.3, 8.5, 'segment', { mul: 0 }), ...win(west, 4.95, 2.8, 6.25, 9.5, 'round', { mul: 3 }), ...win(west, 9.6, 2.8, 6.25, 9.5, 'round', { mul: 3 }),
    ]
    wall(west, [-1.54, 0.45, 14.75, 17.27], topW, base, o)
    course(west, -1.5, 17.26, 11.2, [[0.05, 0.95], [3.54, 6.36], [8.19, 11.01]])
    if (detail) {
      for (const z of [16.3, 16.55, 16.8, 13.75, 14, 14.25]) relief(brick, west, rect(2.1, 12.4, z, z + 0.1), 0.06)
      for (const z of [5.75, 6]) relief(cream, west, rect(-1.5, 17.26, z, z + 0.11), 0.06)
      for (const u of [0.65, 5.4, 12.9]) archBand(brick, west, u, 4.2, 0.42, 0.66, 0.07, 6)
      for (const u of [0.65, 5.4, 12.9]) relief(glass, west, [[u - 0.42, 3.6], [u + 0.42, 3.6], [u + 0.42, 4.2], [u + 0.3, 4.5], [u, 4.62], [u - 0.3, 4.5], [u - 0.42, 4.2]], 0.065)
    }
    // white verge boards below the clipped gable and the gutter along it
    const V = flat(W0, 0, 0, -1)
    for (const [a, b] of [[-HR, 0], [0, -1.95], [-HF, 16.1], [16.1, 17.72]]) verge(white, V, [a, zAt(RW, -a)], [b, zAt(RW, -b)], 0.22)
    cornice(west, -HR + 0.2, -HF - 0.2, 17.05, 17.28)
  }
  // south front: the plain west part and the recessed middle
  const south = flat(0, -17.27, 1, 0)
  const DX = [-16.15, -11.2, -6.15, -1.12, 3.8]
  wall(south, [-35.53, -26.5], () => 14.1, base, [
    ...[-33.1, -30.9, -28.65].flatMap((u) => win(south, u, 1.05, 6.1, 8.45, 'segment')), ...[-33.1, -28.65].flatMap((u) => win(south, u, 1.05, 11.1, 12.78, 'segment')),
  ])
  course(south, -35.5, -26.6, 11.2, [[-33.66, -32.54], [-29.21, -28.09]])
  cornice(south, -35.45, -26.5, 13.45, 13.85)
  // under the veranda the same wall goes on: five tall openings, the middle one a door
  const shop = (u: number): Opening[] => {
    const door = u === DX[2], z0 = door ? PAVE : 6.05, z1 = 8.85, w = 2.7
    if (detail) return win(south, u, w, z0, z1, 'segment', { mul: 2 })
    relief(white, south, rect(u - w / 2, u + w / 2, z0, z1), 0.05); for (const s of [-0.94, 0, 0.94]) relief(glass, south, rect(u + s * 0.92 - 0.38, u + s * 0.92 + 0.38, z0 + 0.12, z1 - 0.12), 0.12)
    return []
  }
  wall(south, [-18.3, 6], () => 15, base, [...DX.flatMap((u) => pair(south, u)), ...DX.flatMap(shop)])
  course(south, -18.2, 5.9, 11.1)
  cornice(south, -18.25, 5.96, 14.2, 14.62)
  if (detail) for (const u of DX) archBand(cream, south, u - 0.05, 8.75, 1.9, 2.08, 0.06, 8, 48, 132)
  // north side, half of it in the yard: windows in the front's rhythm (estimated)
  const north = flat(0, 1.54, -1, 0)
  wall(north, [-13.4, 22.26, 22.3, 35.53], (u) => (u < 22.28 ? 16.1 : 14.2), base, [
    ...[-3.8, 1.5, 6.6, 11.5, 16.6].flatMap((u) => win(north, u, 1.9, 12.1, 13.9, 'flat')), ...(detail ? [6.6, 11.5, 16.6] : []).flatMap((u) => win(north, u, 1.7, 6.2, 8.5, 'segment')),
  ])
  course(north, 5.3, 35.5, 11.1)

  // shed dormers, five in front and six behind
  const dormer = (x: number, back: boolean) => {
    const s = back ? 1 : -1, y0 = back ? 0.55 : -16.75, z0 = zAt(RM, y0), zw = z0 + 0.12, zt = zw + 1.12, F = back ? flat(0, y0, -1, 0) : flat(0, y0, 1, 0), u = back ? -x : x, D = 3.5, rise = back ? 0.52 : 0.62
    relief(slate, F, rect(u - 1.2, u + 1.2, z0 - 0.3, zt + 0.22), 0, 0.3)
    relief(white, F, rect(u - 1.06, u + 1.06, zw, zt), 0.07)
    if (detail) for (const k of [-1, 0, 1]) relief(glass, F, rect(u + k * 0.67 - 0.28, u + k * 0.67 + 0.28, zw + 0.09, zt - 0.09), 0.13)
    else relief(glass, F, rect(u - 0.92, u + 0.92, zw + 0.12, zt - 0.12), 0.13)
    for (const e of [-1, 1]) poly(slate, [[x + e * 1.2, y0, z0 - 0.3], [x + e * 1.2, y0, zt + 0.22], [x + e * 1.2, y0 - s * D, zt + 0.22 + rise * D]], [e, 0, 0])
    const a = y0 + s * 0.28, b = y0 - s * D, za = zt + 0.16
    if (detail) for (const e of [-1, 1]) { const V = flat(x + e * 1.42, 0, 0, e); verge(white, V, [e * (a + s * 0.08), za + 0.13], [e * b, za + rise * (D + 0.28) + 0.18], 0.27, 0.07, 0.07) }
    sheet(slate, [[x - 1.42, a, za], [x + 1.42, a, za], [x + 1.42, b, za + rise * (D + 0.28)], [x - 1.42, b, za + rise * (D + 0.28)]], 0.14)
  }
  for (const x of DX) dormer(x, false)
  for (const x of [-21.4, -16.6, -11.5, -6.6, -1.5, 3.8]) dormer(x, true)

  // chimneys: brick with a cream band and a brick cap
  for (const [x, y, z0, z1, a, b] of [[6.4, -8.85, 23, 26.3, 0.45, 0.55], [-29.1, -8, 24, 26.4, 0.75, 0.5], [-28.9, -2.6, 18, 21.9, 0.6, 0.6]]) {
    box(brick, x - a, x + a, y - b, y + b, z0, z1 - 1.05); box(cream, x - a - 0.005, x + a + 0.005, y - b - 0.005, y + b + 0.005, z1 - 1.05, z1 - 0.3); box(brick, x - a - 0.1, x + a + 0.1, y - b - 0.1, y + b + 0.1, z1 - 0.3, z1, true)
  }

  // ================================================================ the two bell-roofed towers
  for (const [x0, x1, door, sgn] of [[-26.55, -18.25, -22.2, 'RATHAUS'], [5.96, 14.28, 10.1, 'SPIELBANK']] as [number, number, number, string][]) {
    const c = (x0 + x1) / 2, h = (x1 - x0) / 2, y0 = -21.78, F = flat(0, y0, 1, 0), E = flat(x1, 0, 0, 1), W = flat(x0, 0, 0, -1), top = () => 15.05
    front.push(F, E)
    wall(F, [x0, x1], top, base, [portal(F, door, 3.7, 9.85, sgn === 'RATHAUS' ? 0.9 : 0.6), ...pair(F, c, 12.33, 13.8)])
    wall(E, [y0, -16.6], top, base); wall(W, [16.6, -y0], top, base)
    for (const z of [11.8, 11.28]) { course(F, x0 - 0.07, x1 + 0.07, z); course(E, y0, -17.3, z); course(W, 17.3, -y0, z) }
    cornice(F, x0 - 0.14, x1 + 0.14, 14.35, 14.85); cornice(E, y0, -17.3, 14.35, 14.85); cornice(W, 17.3, -y0, 14.35, 14.85)
    // the bell: a square plan drawn in to the spire's foot
    const cy = y0 - 0.35 + 4.5, prof = detail ? BELL : BELL.filter((_, i) => ![1, 3, 5, 7, 9].includes(i)), sq = (q: number, z: number): V3[] => [[c - q, cy - q, z], [c + q, cy - q, z], [c + q, cy + q, z], [c - q, cy + q, z]]
    for (let f = 0; f < 4; f++) {
      const nf: V3 = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][f] as V3
      const nrm = (i: number): V3 => { const [q0, z0] = prof[Math.max(0, i - 1)], [q1, z1] = prof[Math.min(prof.length - 1, i + 1)], l = Math.hypot(z1 - z0, q0 - q1); return [(nf[0] * (z1 - z0)) / l, (nf[1] * (z1 - z0)) / l, (q0 - q1) / l] }
      for (let i = 0; i < prof.length - 1; i++) {
        const a = sq(...prof[i]), b = sq(...prof[i + 1]), g = (f + 1) % 4, n0 = nrm(i), n1 = nrm(i + 1)
        slate.tri(a[f], a[g], b[g], undefined, undefined, undefined, [n0, n0, n1]); slate.tri(a[f], b[g], b[f], undefined, undefined, undefined, [n0, n1, n1])
      }
      const e = sq(4.5, 14.95), l = sq(4.5, 14.77), k = sq(h - 0.05, 14.77), g = (f + 1) % 4
      white.quad(l[f], l[g], e[g], e[f]); white.quad(l[g], l[f], k[f], k[g])
    }
    poly(slate, sq(...prof[prof.length - 1]), [0, 0, 1])
    // copper spire: square at its foot, with a knob
    const sp = detail ? SPIRE : SPIRE.filter((_, i) => i !== 2), n = detail ? 8 : 4
    if (detail) turned(copper, c, cy, [[0, 23.2], ...sp.map(([r, z]): [number, number] => [r * 1.12, z]), [0, 29.4]], n)
    else { copper.loft(sp.map(([r, z]) => sq(Math.max(r, 0.12), z))) }
    if (detail) { turned(copper, c, cy, [[0, 26.4], [0.2, 26.45], [0.2, 26.55], [0, 26.6]], 8); turned(copper, c, cy, [[0, 29.2], [0.18, 29.25], [0.38, 29.5], [0.38, 29.62], [0.2, 29.85], [0, 29.92]], 12) }
    else ball(copper, c, cy, 29.5, 0.42, 6)
    if (detail) { const q = sgn === 'RATHAUS' ? 1.45 : 1.72; sign(slate, white, F, sgn, door - q, door + q, 7.72, 0.6, 0); relief(slate, F, rect(door - 1.84, door + 1.84, 7.58, 7.68), 0.06, 0.1) }
  }
  { // clock over the town hall's door
    const F = flat(0, -21.78, 1, 0), disc = (r: number) => Array.from({ length: detail ? 16 : 10 }, (_, i): UZ => [-22.4 + r * Math.cos((2 * Math.PI * i) / (detail ? 16 : 10)), 10.88 + r * Math.sin((2 * Math.PI * i) / (detail ? 16 : 10))])
    relief(slate, F, disc(0.44), 0.08); relief(white, F, disc(0.36), 0.15)
    if (detail) { stroke(slate, inset(F, -0.15), [-22.4, 10.88], [-22.22, 10.98], 0.05, 0.065); stroke(slate, inset(F, -0.15), [-22.4, 10.88], [-22.5, 11.14], 0.04, 0.065) }
  }

  // ================================================================ glazed veranda between the towers
  {
    const roof: Prof = [[-22.25, 8.58], [-17.2, 10.2]]
    slab(slate, MX, roof, () => -18.75, () => 6.45)
    box(brick, -18.35, 6.06, -22.18, -17.2, 0, PAVE) // paved floor
    box(white, -18.72, 6.42, -22.02, -21.72, 8.08, 8.5, true)
    for (const u of [-18.05, -13.65, -8.7, -3.68, 1.33, 5.76]) {
      box(white, u - 0.17, u + 0.17, -22.04, -21.7, 0, 8.1)
      if (detail) box(white, u - 0.26, u + 0.26, -22.12, -21.66, 0, 6)
      const P = flat(0, -21.75, 1, 0)
      for (const s of [-1, 1]) {
        if ((u < -18 && s < 0) || (u > 5 && s > 0)) continue
        if (detail) { stroke(white, P, [u + s * 0.12, 7.3], [u + s * 0.42, 7.72], 0.2, 0.2, 0); stroke(white, P, [u + s * 0.38, 7.66], [u + s * 1.0, 8.1], 0.2, 0.19, 0) }
      }
    }
    if (detail) {
      // the frameless glass front is drawn by its joints alone: glass doors in every other bay
      const post = [-18.05, -13.65, -8.7, -3.68, 1.33, 5.76], rail = (x0: number, x1: number, z0: number, z1: number) => box(slate, x0, x1, -21.49, -21.42, z0, z1, true)
      for (let i = 0; i < 5; i++) {
        const c = (post[i] + post[i + 1]) / 2
        if (i % 2) for (const s of [-0.8, 0.8]) rail(c + s - 0.025, c + s + 0.025, PAVE, 8.4)
        else { for (const s of [-1.05, 0, 1.05]) rail(c + s - 0.03, c + s + 0.03, PAVE, s ? 8.4 : 7.5); rail(c - 1.05, c + 1.05, 7.5, 7.58) }
      }
      for (let i = 0; i < 41; i++) { // standing seams
        const x = -18.4 + i * 0.61, a: V3 = [x, -22.27, 8.62], b: V3 = [x, -17.3, 10.22]
        for (const s of [-1, 1]) poly(slate, [a, b, [b[0] + s * 0.05, b[1], b[2] - 0.07], [a[0] + s * 0.05, a[1], a[2] - 0.07]], [s, 0, 1])
        poly(slate, [a, [x - 0.05, a[1], a[2] - 0.07], [x + 0.05, a[1], a[2] - 0.07]], [0, -1, 0])
      }
    }
  }

  // ================================================================ the Alter Kursaal: a hall across the east end
  const HY = (a: number, c: number, z: number): V3 => [c, a, z], S0 = -19.92, N1 = 26.15
  slab(slate, HY, HS, lin([[16.77, S0], [21.7, -15.6], [26.15, S0]]), () => -12.95)
  slab(slate, HY, HM, () => -12.95, () => 15.2)
  slab(slate, HY, HS, () => 15.2, lin([[16.77, N1], [21.7, 21.5], [26.15, N1]]))
  sheet(slate, [[16.77, S0 + 0.04, 19.45], [26.15, S0 + 0.04, 19.45], [21.7, -15.6, 25.3]])
  sheet(slate, [[26.15, N1 - 0.04, 19.45], [16.77, N1 - 0.04, 19.45], [21.7, 21.5, 25.3]])
  for (const y of [-12.95, 15.2]) for (const q of [[[28.1, 16.95], [28.9, 15.85], [29.2, 14.9]], [[28.9, 15.85], [29.95, 15.05], [29.95, 14.2], [29.2, 14.9]]]) plate(slate, q.map(([x, z]) => [x, y - 0.05, z] as V3), [0, 0.1, 0])

  const topH = (x: number) => Math.min(zAt(HS, x), 19.98) - 0.12
  {
    const o: Opening[] = [portal(hs, 18.85, 3.75, 9.48, 0.7), portal(hs, 24.15, 3.75, 9.48, 0.7)]
    // the great lunette: nine lights below the transom, seven above
    const u = 21.55, w = 9.1, z0 = 12.12, z1 = 16.17, Q = inset(hs, 0.3), arc = (x: number) => z1 - 1.82 * ((2 * (x - u)) / w) ** 2, b = detail ? 0.1 : 0.13
    o.push({ u, w, z0, z1, head: 'segment', n: detail ? 16 : 10, fill: glass, depth: 0.3, reveal: cream })
    const m = w / 9
    for (let i = 1; i < 9; i++) { const x = u - w / 2 + i * m; bar(white, Q, rect(x - b, x + b, z0, arc(x) - 0.03), 0.13) }
    bar(white, Q, rect(u - w / 2, u + w / 2, 14.2, 14.45), 0.17)
    for (const s of [-1, 1]) relief(white, Q, [[u + s * 3.5 * m, 14.4], [u + s * (w / 2), 14.4], [u + s * 3.5 * m, arc(u + s * 3.5 * m)]], 0.1)
    if (detail) {
      bar(white, Q, rect(u - w / 2, u + w / 2, z0, z0 + 0.12), 0.14); bar(white, Q, rect(u - w / 2, u + w / 2, 13.22, 13.32), 0.1)
      for (const z of [13.65, 14.95, 15.4]) { const e = z > 14.35 ? (w / 2) * Math.sqrt((z1 - z) / 1.82) - 0.05 : w / 2; bar(white, Q, rect(u - e, u + e, z - 0.025, z + 0.025), 0.07) }
      for (let i = 0; i < 9; i++) { const x = u - w / 2 + (i + 0.5) * m; archBand(white, Q, x, 13.85, 0.4, 0.52, 0.12, 6, 25, 155); bar(white, Q, rect(x - 0.025, x + 0.025, 13.3, 14.25), 0.065) }
      const R = 6.73, cz = z1 - R // brick arch over it
      archBand(cream, hs, u, cz, R + 0.06, R + 0.55, 0.06, 16, 47, 133)
    }
    for (const x of [15.3, 28.25]) {
      o.push({ u: x, w: 0.52, z0: 6.15, z1: 7.7, head: 'segment', n: 4, fill: glass, depth: 0.15, reveal: white })
      o.push({ u: x, w: 0.34, z0: 12.3, z1: 12.98, head: 'segment', n: 4, fill: glass, depth: 0.15, reveal: cream })
    }
    wall(hs, [14.29, 16.4, 17.13, 25.79, 26.6, 28.1, 28.9, 29.35], topH, base, o)
    course(hs, 14.35, 29.42, 11.8); course(hs, 14.35, 29.42, 11.28)
    course(hs, 14.35, 29.35, 14.3, [[16.15, 26.95]])
    // white timber arch in the gable, its corners boarded
    archBand(white, hs, 21.65, 9.3, 9.45, 9.9, 0.34, detail ? 20 : 10, 47.6, 134.5)
    const outer = (x: number) => 9.3 + Math.sqrt(9.85 ** 2 - (x - 21.65) ** 2)
    for (const s of [-1, 1]) {
      const xs = [2.7, 3.6, 4.5, 5.4, 6.3, 6.9].map((d) => 21.65 + s * d)
      for (let i = 0; i < 5; i++) { const [a, c] = [xs[i], xs[i + 1]], t = (x: number) => Math.max(outer(x) - 0.1, Math.min(topH(x) + 0.02, 19.3)); relief(white, hs, [[a, outer(a) - 0.12], [c, outer(c) - 0.12], [c, t(c)], [a, t(a)]], 0.24) }
    }
    const V = flat(0, S0, 1, 0)
    for (const [a, c] of [[26.15, 28.1], [28.1, 28.9], [28.9, 29.93], [14.4, 16.77]]) verge(white, V, [a, zAt(HS, a)], [c, zAt(HS, c)], 0.22)
    relief(white, V, rect(16.6, 26.35, 19.18, 19.4), 0.09, 0.1)
    // the console under its east foot
    box(white, 28.3, 29.62, -19.95, -18.7, 13.9, 15.15, true); box(white, 28.2, 29.7, -20.03, -18.6, 14.9, 15.12, true)
    box(cream, 28.55, 29.55, -19.8, -18.9, 13.45, 13.9, true)
    if (detail) { sign(slate, white, hs, 'ALTER KURSAAL', 19.2, 24.3, 10.82, 0.6, 0.16); sign(slate, white, hs, 'AM RATHAUSPLATZ', 19.7, 23.85, 10.17, 0.42, 0.12) }
  }
  // east side: a corner bay, then the wider hall with arched windows
  {
    const c = flat(29.35, 0, 0, 1), e = flat(30.28, 0, 0, 1), ret = flat(0, -12.67, 1, 0), rn = flat(0, 14.91, -1, 0), hi = () => zAt(HS, 29.35) - 0.12, lo = (x: number) => zAt(HM, x) - 0.12
    const door = (u: number, w: number, z1: number, d: number): Opening => ({ u, w, z0: 3, z1, head: 'segment', n: 6, fill: white, depth: d, reveal: brick })
    wall(c, [-19.49, -12.6], hi, base, [door(-15.45, 1.7, 5.2, 0.3), { u: -17.45, w: 0.55, z0: 3.65, z1: 5.0, head: 'segment', n: 4, fill: glass, depth: 0.15, reveal: white }])
    { const D = inset(c, 0.3); for (const s of [-1, 1]) relief(glass, D, rect(-15.45 + s * 0.4 - 0.27, -15.45 + s * 0.4 + 0.27, 3.45, 4.75), 0.07) }
    const ys = [-10, -5.3, -0.6, 4.1, 8.8]
    wall(e, [-12.67, 14.91], () => lo(30.28), base, [...ys.flatMap((u) => win(e, u, 2.3, 9.4, 12.3, 'segment', { mul: 2 })), door(-9.7, 1.3, 4.9, 0.35), door(-4.9, 1.3, 4.9, 0.35)])
    wall(ret, [29.3, 30.28], (x) => lo(x), base); wall(rn, [-30.28, -29.3], (u) => lo(-u), base)
    wall(flat(29.31, 0, 0, 1), [14.8, 25.74], hi, base)
    for (const z of [11.8, 11.28]) course(c, -19.49, -12.7, z)
    course(e, -12.6, 14.84, 11.28, ys.map((u) => [u - 1.2, u + 1.2]))
    course(flat(29.31, 0, 0, 1), 14.95, 25.74, 11.28)
    cornice(c, -19.0, -12.7, 14.85, 15.12); cornice(e, -12.6, 14.84, 13.5, 13.8)
    const disc = (r: number) => Array.from({ length: detail ? 16 : 10 }, (_, i): UZ => [-14.2 + r * Math.cos((2 * Math.PI * i) / (detail ? 16 : 10)), 12.3 + r * Math.sin((2 * Math.PI * i) / (detail ? 16 : 10))])
    relief(brick, c, disc(0.58), 0.08); relief(cream, c, disc(0.36), 0.14)
    if (detail) for (const z of [5.75, 6]) { relief(cream, c, rect(-19.49, -12.7, z, z + 0.11), 0.06); relief(cream, e, rect(-12.6, 14.84, z, z + 0.11), 0.06) }
  }
  // north gable and the clerestory over the kitchen wing: plain
  const hn = flat(0, 25.74, -1, 0)
  wall(hn, [-29.31, -28.9, -28.1, -25.75, -17.17, -14.4, -13.37], (u) => Math.min(zAt(HS, -u), 20.03) - 0.12, base)
  course(hn, -29.3, -13.4, 11.28)
  wall(flat(13.37, 0, 0, -1), [-25.74, -1.5], () => zAt(HS, 13.37) - 0.12, base)
  relief(white, flat(0, N1, -1, 0), rect(-26.35, -16.6, 19.18, 19.4), 0.09, 0.1)
  // the low flat-roofed wing in the yard
  wall(flat(-5.23, 0, 0, -1), [-15.28, -1.5], () => 10.4, base); wall(flat(0, 15.28, -1, 0), [-6.35, 5.23], () => 10.4, base)
  wall(flat(6.3, 0, 0, -1), [-25.7, -15.25], () => 10.4, base); wall(flat(0, 25.7, -1, 0), [-13.4, -6.3], () => 10.4, base)
  box(slate, -5.38, 13.4, 1.5, 15.43, 10.3, 10.6, true); box(slate, 6.15, 13.4, 15.4, 25.85, 10.3, 10.602, true)

  // ---- finial of the hall
  { const n = detail ? 12 : 6; turned(copper, 21.7, -15.6, [[0, 25], [0.55, 25.02], [0.3, 25.6], [0.15, 26.3], [0.13, 26.75], [0.24, 26.95], [0.44, 27.12], [0.46, 27.32], [0, 27.4]], n) }

  const layers = [
    { part: cream, material: finish('cream-brick', 0xe3dac6) }, { part: brick, material: finish('brick', 0xa8614f) }, { part: slate, material: finish('slate', 0x5c5d61) },
    { part: white, material: finish('white', 0xf6f3ea) }, { part: glass, material: PALETTE.window }, { part: copper, material: PALETTE.patina },
  ]
  // to the anchor's frame; what lies under y = 0 is cut off at the base
  for (const { part } of layers) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] += SHIFT[0]; part.pos[i + 2] -= SHIFT[1]; part.pos[i + 1] = Math.max(0, part.pos[i + 1] + SHIFT[2]) }
  return layers
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-rathaus', 'Rathaus und Alter Kursaal, Westerland', detail, build(detail), { bearing: 342.4, elevation: 0, height: 27.7 })
