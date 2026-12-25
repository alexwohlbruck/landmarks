/**
 * Aalto-Theater, Essen (Alvar Aalto, opened 1988): the opera house with folded and curving granite
 * walls and two copper roofs that fall to the west.
 *
 * Frame: survey metres east/north (UTM grid) from 7.01257, 51.44680, heights over
 * 90.84 m a.s.l.; `Out` moves them to the model's own frame (OX, OY, G).
 * Placed at bearing 358.44 (UTM grid north at this place).
 *
 * Sources
 * - OSM way/25716195 (outline), way/1037505172 (entrance canopy), ODbL.
 *   https://www.openstreetmap.org/way/25716195
 * - Geobasis NRW, dl-de/zero-2-0, https://www.opengeodata.nrw.de/produkte/geobasis/
 *   DOM and DGM (1 m), DOP orthophoto (0.1 m), LoD2.
 * - Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>.jpg):
 *   Tuxyso, CC BY-SA 3.0: "Aalto Theater 2014" (NNW), "Aalto Theater 02 2014" (NW),
 *     "Aalto Theater mit RWE Tower 2014" (WNW), "Park Aalto-Theater Rundumsicht",
 *     "Aalto-Theater-Abends-2014", "Aalto-Theater-Abends-02-2014"
 *   Wiki05, CC BY-SA 3.0: "Aalto-Theater, Essen 01" (from the RWE tower, NE), "... 02" (NW), "... 03" (W)
 *   Steffen Schmitz, CC BY-SA 4.0: "Essen, Aalto-Theater, 2017-04 CN-01", "CN-02", "CN-03" (SW)
 *   Thomas Robbin, CC BY-SA 3.0: "Aalto-Theater 01" (S, dusk), "Aalto-Theater 02" (NW, night)
 *   Fred Romero, CC BY 2.0: "Essen - Aalto Musiktheater Essen (49419080158)", "(49419544631)", "(49419769982)"
 *   Jean Housen, CC BY-SA 4.0: "20181007 essen001", "010", "011", "015"
 *   Jaimrsilva, CC BY-SA 4.0: "Essen - Aalto Theater (exterior)"
 *   Островский Александр, Киев, CC BY-SA 3.0: "NRW, Essen, Sudviertel - Aalto Musiktheater"
 *
 * Measured: plan of both volumes, canopy, terraces and annex (orthophoto, 0.1 m);
 * both roof planes and all deck heights (DOM); windows and slots of the west,
 * north, east and most of the south walls (photos with cameras fitted to the plan).
 * Estimated: window and reveal depth, transom heights of some slots, the windows
 * of the south wall behind trees, column spacing at the canopy's east end, the
 * hidden stair's step count.
 * Invented: nothing known; the south and south-east fronts of the low annex are in
 * no open photo and stay blank.
 * Changed for the map: the paved terrace south of the annex is 0.45 m higher and
 * loses its west end, which the map's coarser terrain would cover.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'essen-aalto-theater'
type XY = [number, number]
/** The anchor (centroid of the OSM outline) in the survey frame. */
const OX = 6.8, OY = 3.94
/** Survey height 0 (90.84 m a.s.l.) above the model's y = 0, the map's lowest terrain (the light well by the east wall). */
const G = 2.8
const BASE = -G

// ===== Plan, metres in the survey frame =====================================
/** Upper volume, clockwise from the south-west corner: west front, north side, stage house, south side. */
const UW: XY[] = [[-38.7, -22.4], [-37.5, -15], [-36.6, -10], [-35.8, -5.4], [-35.6, -3.8], [-35.8, -2.3], [-36.3, -0.6], [-36.55, 1], [-36.45, 2.6], [-35.9, 5], [-34.7, 9.8], [-33.4, 15], [-32.35, 18.9], [-31.75, 20.3], [-30.9, 21.4], [-30, 22.1], [-27.6, 23.65], [-26.8, 24.3], [-26.1, 25.2], [-25, 27], [-23, 30], [-21.2, 32.6], [-20, 33.9], [-18.5, 34.8], [-17, 35.1], [-14.5, 34.85]]
const UN: XY[] = [[-14.5, 34.85], [10, 28.9], [27.8, 24.55], [28.7, 24.2], [29.3, 23.5], [29.5, 22.6]]
const UE: XY[] = [[29.5, 22.6], [29.5, -4.7]]
const US: XY[] = [[29.5, -4.7], [-2.6, -13.1], [-3.9, -13.7], [-5, -14.7], [-7.4, -17.2], [-8.6, -18.2], [-10, -18.75], [-12.9, -19.21], [-17, -19.85], [-38.7, -22.4]]
/** Lower volume, wrapped round the stage house: west end, south, east, north. */
const LW: XY[] = [[-12.9, -19.21], [-12, -21.2]]
const LS: XY[] = [[-12, -21.2], [44.2, -28.1]]
const LE: XY[] = [[44.2, -28.1], [47, -3.6], [48.1, -3.6], [48.1, 9.4], [48.1, 22.4], [45.7, 22.4], [44.6, 45.9]]
const LN: XY[] = [[44.6, 45.9], [5.6, 44.8], [4.9, 44.65], [4, 44.15], [1, 41.2], [0, 40.3], [-1, 39.7], [-2.6, 39.2], [-15, 36.7], [-18.5, 34.8]]
/** The two copper planes; the coping's top is 0.35 m over them. */
const upper = (x: number) => 29.95 + 0.2125 * x
const lower = (x: number) => 23.05 + 0.1405 * x
const COP = 0.35

// ===== Openings: [s along the wall, sill, width, height] =====================
type Kind = 'window' | 'slot' | 'dark' | 'wide'
type Open = { s: number; z: number; w: number; h: number; kind: Kind; bars?: [number, number][]; posts?: number[]; rise?: number }
const W = 0.88
const F = 3.35 // storey height
const win = (ss: number[], z: number, h = 1.45): Open[] => ss.map((s) => ({ s, z, w: W, h, kind: 'window' as const }))
/** Ordinary windows of storey `k`, sill 8.65 m + 3.35 k. */
const row = (k: number, ...ss: number[]) => win(ss, 8.65 + F * k)
/** Windows of a stair, half a storey off. */
const stair = (ss: number[], ks: number[]) => ks.flatMap((k) => win(ss, 7.0 + F * k))
const slot = (s1: number, s0: number, z1: number, z0: number, ...bars: [number, number][]): Open => ({ s: s0, z: z0, w: s1 - s0, h: z1 - z0, kind: 'slot', bars })
const dark = (s: number, z: number, w: number, h: number): Open => ({ s, z, w, h, kind: 'dark' })
const wide = (s: number, z: number, w: number, h: number, ...posts: number[]): Open => ({ s, z, w, h, kind: 'wide', posts })
const T = 0.3

const OPEN_W: Open[] = [
  slot(10.87, 9.99, 18.34, 11.56, [15, T]), slot(13.38, 12.5, 18.33, 11.51, [15, T]), slot(14.63, 13.75, 18.3, 9.73, [14.6, T]),
  slot(15.88, 15, 16.48, 9.72, [13, T]), slot(20.9, 20.0, 16.5, 9.62, [13.2, T]), slot(22.17, 21.3, 16.5, 9.62, [13.2, T]),
  slot(27.3, 26.45, 16.3, 9.53, [12.9, T]), slot(29.85, 29, 16.28, 9.5, [12.4, T]), slot(31.1, 30.22, 16.28, 9.5, [13.1, T]),
  slot(32.34, 31.46, 17.11, 9.5, [12.4, T]), slot(33.57, 32.7, 17.11, 11.27, [13.9, T]), slot(37.3, 36.42, 17.93, 12.03, [14.9, T]),
  slot(38.5, 37.63, 17.93, 11.22, [14.3, T]),
  slot(44.98, 44.1, 17.9, 10.12, [12.5, 0.95]), slot(46.12, 45.25, 18.68, 10.12, [15.9, T], [12.5, 0.95]), slot(47.27, 46.4, 18.68, 10.12, [15.9, T], [12.5, 0.95]),
  slot(53.15, 52.27, 19.77, 10.15, [16.15, 1.1], [12.45, 1.05]), slot(54.38, 53.5, 19.77, 10.15, [16.15, 1.1], [12.45, 1.05]),
  slot(56.83, 55.95, 22.82, 10.14, [19.7, 1.25], [16.2, 1.0], [12.5, 1.05]),
]
const OPEN_N: Open[] = [
  { ...dark(0.1, 23.9, 4.6, 2.7), rise: 0.95 }, { ...dark(7, 25.3, 4.9, 2.75), rise: 1.01 }, dark(19.8, 28.9, 2.1, 0.8), dark(26.1, 28.6, 0.85, 1.15), dark(28.5, 28.6, 3.4, 1.15),
]
const OPEN_S: Open[] = [
  dark(13.6, 28.75, 3.4, 0.95), dark(17.5, 28.75, 2.2, 0.95), dark(22.4, 28.75, 2.3, 0.95),
  ...win([34.1, 35.4], 23.75, 1.35),
  dark(45.75, 23.6, 1.85, 0.9), dark(48, 23.6, 0.9, 0.9), dark(49.3, 23.6, 0.9, 0.9), dark(51.8, 23.6, 0.9, 0.9),
  slot(49.05, 48.17, 20.3, 16.0, [17.6, T]), slot(50.35, 49.47, 20.3, 15.2, [18.4, T]),
  slot(52.85, 51.97, 19.3, 14.3, [15.9, T]), slot(54.15, 53.27, 18.5, 13.4, [15.1, T]), slot(55.45, 54.57, 18.5, 13.4, [16.7, T]),
  slot(57.95, 57.07, 18.5, 13.4, [15.9, T]), slot(59.25, 58.37, 18.5, 13.4, [17, T]), slot(60.55, 59.67, 17.6, 13.4, [15.1, T]),
  wide(45.9, 9.32, 4.4, 2.28, 1.1, 2.2, 3.3), wide(52.2, 9.55, 3.4, 2.05, 1.2), wide(57.3, 9.55, 3.4, 2.05, 1.2), wide(62.4, 9.55, 3.4, 2.05, 1.2), wide(67.5, 9.55, 3.4, 2.05, 1.2),
]
const OPEN_LW: Open[] = [dark(0.25, 9.32, 1.55, 7.4)]
const OPEN_LS: Open[] = [
  dark(0.95, 9.32, 3.5, 7.4), dark(4.95, 9.32, 2.15, 4.85),
  ...row(0, 21.7, 22.95, 29.2, 30.45, 40.3, 41.55), ...row(1, 7.5, 8.75, 12.75, 14, 16.6, 17.85, 21.7, 22.95, 29.2, 30.45, 40.3, 41.55),
  ...row(2, 4.98, 7.5, 8.75, 11.45, 12.7, 14, 16.6, 17.85, 21.7, 22.95, 29.2, 30.45, 40.3, 41.55),
  ...row(3, 3.7, 4.98, 7.5, 8.75, 10.05, 11.4, 14, 15.3, 16.6, 17.85, 21.65, 22.9, 26.7, 27.95, 29.2, 30.45, 32.95, 34.2, 35.45, 36.7, 40.3, 41.55, 42.8, 53.3, 54.55),
  ...win([22.95, 24.2, 26.75, 28, 29.25], 21.15, 2.4), ...win([31.75, 33, 35.4, 36.65, 37.9], 22.1, 2.3),
  ...row(4, 40.3, 41.55, 42.8, 45.05, 46.3, 53.3, 54.55), ...row(5, 41.45, 46.2, 47.45, 48.7, 49.95, 53.3, 54.55),
]
const MID = [32.85, 34.1, 35.35, 37.85, 39.1, 40.35]
const OPEN_LE: Open[] = [
  // south wing
  ...win([2.7, 3.95], 5.0), ...row(0, 3.95), ...row(1, 3.95), ...row(2, 3.95), ...row(3, 3.95), ...row(5, 2.95, 4.2),
  ...stair([7.6, 8.85], [0, 1, 2, 3, 4, 5]), ...win([7.6, 8.85], 27.9, 0.9),
  dark(12.1, 3.6, 2.1, 2.15), ...win([14.6, 15.85, 18.3, 21.9], 4.9),
  ...[0, 1, 2].flatMap((k) => row(k, 12.5, 14.75, 16, 17.25)), ...[3, 4, 5].flatMap((k) => row(k, 12.5, 13.75, 15, 16.25, 17.5)),
  ...[0, 1, 2, 3, 4, 5].flatMap((k) => row(k, 19.55, 20.8, 22.05)),
  // projecting middle bay
  ...win([26.55, 29, 30.25, ...MID, 41.6, 44.1, 45.35, 46.6, 49.2], 4.7, 1.95), ...win([29, 30.25, ...MID, 44.1, 45.35, 46.6], 0.4, 1.75),
  ...row(0, 26.6, ...MID.slice(0, 3), 44.1, 45.35, 46.6, 49.2), ...win([30.4, 31.65, 32.9, 34.15, 38, 39.3, 40.55, 41.8, 45.5, 46.75, 48, 49.3], 18.7, 1.85),
  ...row(4, 26.7, 36.8, 38.05, 49.3), ...row(5, 26.7, 29.2, 30.45, 33, 34.25, 36.8, 38.05, 49.3),
  // north wing
  dark(55.2, 2.5, 2.1, 1.5), dark(60, 2.6, 2.1, 1.1), dark(69.4, 2.6, 2.4, 1.1),
  ...stair([55.3, 56.6], [0, 1, 2, 3, 4, 5, 6].slice(0, 6)), ...win([55.3, 56.6], 27.1, 1.45), ...stair([75.7], [1, 2, 3, 4, 5]), ...win([75.7], 27.1, 1.45),
  ...win([59, 60.3, 61.6, 64.1, 65.4, 67.9, 69.2, 70.5, 73], 4.6, 1.8),
  ...row(3, 61.65, 65.45, 66.75, 68, 73.1), ...row(4, 59.15, 60.4, 61.65, 64.2, 65.45, 68, 69.3, 71.85, 73.1),
  ...row(5, 59.15, 60.4, 61.65, 62.9, 64.2, 65.45, 68, 69.3, 70.55, 71.85, 73.1),
]
const OPEN_LN: Open[] = [
  dark(5.8, 2.9, 1.5, 1.9), ...win([10.3, 12.8, 14.05, 16.6, 17.85], 4.95, 1.6), ...win([9.2, 10.45, 12.9, 14.15], 10.2, 3.05),
  ...row(3, 6.85, 9.35, 10.6, 13.1, 14.35, 16.9, 18.15, 19.4, 20.65, 23.2, 24.45, 25.7, 26.95, 29.45, 30.7, 31.95, 33.2, 35.7, 40.75, 41.95, 43.2, 44.4, 45.6, 48.1, 49.35, 57.95, 59.2),
  ...row(4, 6.9, 9.4, 10.65, 13.1, 14.35, 16.9, 18.15, 20.7, 21.95, 24.45, 27, 28.25, 30.8), ...row(5, 6.9, 9.4, 10.65).map((o) => ({ ...o, z: 25.1 })),
  ...[1, 2].flatMap((k) => row(k, 40.75, 41.95, 43.2, 44.4, 45.6, 48.1, 49.35, 50.6, 59.2)), ...row(0, 40.75, 41.95, 43.2, 44.4, 45.6, 48.1, 49.35, 50.6, 59.2),
]

// ===== Triangulation (from essen-sanaa-gebaeude.ts) =========================
const area = (r: XY[]) => r.reduce((a, p, i) => a + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0)
const orient = (r: XY[], ccw: boolean) => (area(r) > 0 === ccw ? r : [...r].reverse())
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < -1e-12 && d3 * d4 < -1e-12
}
const onSeg = (p: XY, a: XY, b: XY) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (l < 1e-12 || Math.abs(crossP(a, b, p)) / l > 1e-7) return false
  const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l)
  return t > 1e-9 && t < 1 - 1e-9
}
function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const hs = holes.map((h) => orient(h, false)).sort((a, b) => Math.max(...b.map((p) => p[0])) - Math.max(...a.map((p) => p[0])))
  hs.forEach((h, hi) => {
    const others = hs.slice(hi + 1)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j], d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of [ring, h, ...others]) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if ((c[0] === b[0] && c[1] === b[1]) || (e[0] === b[0] && e[1] === b[1])) continue
        if (segX(a, b, c, e)) ok = false
      }
      {
        // the bridge must leave b into the polygon's interior wedge (matters where b is a bridge's duplicate)
        const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
        const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
        if (crossP(pv, b, nx) > 0 ? !(l1 && l2) : !(l1 || l2)) ok = false
      }
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && q !== a && q !== b && !(q[0] === b[0] && q[1] === b[1]) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best
    const hr = [...h.slice(i), ...h.slice(0, i), h[i]]
    ring = [...ring.slice(0, j + 1), ...hr, ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c) || onSeg(p, c, a)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      // drop a degenerate (collinear) vertex, or give up loudly
      const k = idx.findIndex((_, k2) => Math.abs(crossP(ring[idx[(k2 + idx.length - 1) % idx.length]], ring[idx[k2]], ring[idx[(k2 + 1) % idx.length]])) <= 1e-9)
      if (k < 0) throw new Error(`triangulate: stuck with ${JSON.stringify(idx.map((i) => ring[i].map((v) => +v.toFixed(3))))}`)
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(ring[idx[0]], ring[idx[1]], ring[idx[2]]) > 1e-9) tris.push(idx.map((i) => ring[i]))
  return tris
}


// ===== Building =============================================================
class Out {
  constructor(public part: Part) {}
  /** A triangle that faces `n`. */
  tri(a: V3, b: V3, c: V3, n: V3) {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    if (Math.hypot(...m) < 1e-5) return
    const q = (p: V3): V3 => [p[0] - OX, p[1] - OY, p[2] + G]
    if (m[0] * n[0] + m[1] * n[1] + m[2] * n[2] >= 0) this.part.tri(q(a), q(b), q(c)); else this.part.tri(q(a), q(c), q(b))
  }
  quad(a: V3, b: V3, c: V3, d: V3, n: V3) { this.tri(a, b, c, n); this.tri(a, c, d, n) }
  /** A polygon over the plan at height z(x, y). */
  flat(p: XY[], z: number | ((x: number, y: number) => number), up = 1) {
    const f = typeof z === 'number' ? () => z : z
    for (const t of triangulate(p)) this.tri([...t[0], f(...t[0])], [...t[1], f(...t[1])], [...t[2], f(...t[2])], [0, 0, up])
  }
  /** A vertical face from a to b, bottom and top heights at each end. */
  face(a: XY, b: XY, z0: number | [number, number], z1: number | [number, number], n: XY) {
    const [l0, l1] = typeof z0 === 'number' ? [z0, z0] : z0, [h0, h1] = typeof z1 === 'number' ? [z1, z1] : z1
    this.quad([...a, l0], [...b, l1], [...b, h1], [...a, h0], [n[0], n[1], 0])
  }
  /** A prism over a plan polygon: sides, top, and a bottom if asked. */
  prism(p: XY[], z0: number, z1: number | ((x: number, y: number) => number), bottom = false) {
    const r = orient(p, true), f = typeof z1 === 'number' ? () => z1 : z1
    r.forEach((a, i) => { const b = r[(i + 1) % r.length]; this.face(a, b, z0, [f(...a), f(...b)], [b[1] - a[1], a[0] - b[0]]) })
    this.flat(r, f)
    if (bottom) this.flat(r, z0, -1)
  }
  box(x: number, y: number, w: number, d: number, z0: number, z1: number | ((x: number, y: number) => number), bottom = false) {
    this.prism([[x - w / 2, y - d / 2], [x + w / 2, y - d / 2], [x + w / 2, y + d / 2], [x - w / 2, y + d / 2]], z0, z1, bottom)
  }
  /** A straight bar between two plan points, `w` wide, over a sloping surface. */
  strip(a: XY, b: XY, w: number, z0: (x: number, y: number) => number, h: number) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [-(b[1] - a[1]) / l * w / 2, (b[0] - a[0]) / l * w / 2]
    const r: XY[] = [[a[0] - n[0], a[1] - n[1]], [b[0] - n[0], b[1] - n[1]], [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]]
    const top = r.map((p): V3 => [...p, z0(...p) + h]), bot = r.map((p): V3 => [...p, z0(...p) - 0.05])
    this.quad(top[0], top[1], top[2], top[3], [0, 0, 1])
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; this.quad(bot[i], bot[j], top[j], top[i], [r[j][1] - r[i][1], r[i][0] - r[j][0], 0]) }
  }
}
type Plane = number | ((x: number) => number)
const at = (p: Plane, x: number) => (typeof p === 'number' ? p : p(x))

/** The path moved sideways by `d` (to its left for side = 1, to its right for -1), corners mitred. */
function offset(p: XY[], d: number, side: number, closed: boolean): XY[] {
  const n = p.length, nor = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(-(b[1] - a[1]) / l) * side, ((b[0] - a[0]) / l) * side] }
  return p.map((q, i) => {
    const a = closed || i > 0 ? nor(p[(i + n - 1) % n], q) : nor(q, p[i + 1]), b = closed || i < n - 1 ? nor(q, p[(i + 1) % n]) : a
    const k = d / Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1])
    return [q[0] + (a[0] + b[0]) * k, q[1] + (a[1] + b[1]) * k]
  })
}

/** For the low model: neighbours in a row joined two or three at a time, so the rhythm of the groups stays. */
function grouped(open: Open[]): Open[] {
  const out = open.filter((o) => o.kind !== 'window'), by = new Map<string, Open[]>()
  for (const o of open) if (o.kind === 'window') { const k = o.z.toFixed(2) + '/' + o.h; by.set(k, [...(by.get(k) ?? []), o]) }
  for (const r of by.values()) {
    r.sort((a, b) => a.s - b.s)
    for (let i = 0; i < r.length;) {
      let n = 1
      while (i + n < r.length && r[i + n].s - r[i + n - 1].s < 1.45) n++
      while (n) { const k = n === 4 || n === 2 ? 2 : Math.min(3, n), a = r[i], b = r[i + k - 1]; out.push({ ...a, w: b.s + b.w - a.s }); i += k; n -= k }
    }
  }
  return out
}

function build(detail: boolean) {
  const P = { stone: new Part(), copper: new Part(), bronze: new Part(), window: new Part(), gravel: new Part(), lamp: new Part() }
  const stone = new Out(P.stone), copper = new Out(P.copper), bronze = new Out(P.bronze), window = new Out(P.window), gravel = new Out(P.gravel), lamp = new Out(P.lamp)

  /**
   * A wall along `poly`, its outside on `side` (1 left, -1 right of the path).
   * Every opening lies on one flat facet: the path is cut at the edges of any
   * opening that crosses a bend. Returns nothing; draws wall, reveals, panes.
   */
  function wall(poly: XY[], side: number, z0: Plane, z1: Plane, given: Open[] = [], ribs?: [number, number, number]) {
    const open = detail ? given : grouped(given)
    const S = [0]
    for (let i = 1; i < poly.length; i++) S.push(S[i - 1] + Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]))
    const end = S[S.length - 1], pos = (s: number): XY => {
      let i = 1
      while (i < S.length - 1 && S[i] < s) i++
      const t = (s - S[i - 1]) / (S[i] - S[i - 1]); return [poly[i - 1][0] + (poly[i][0] - poly[i - 1][0]) * t, poly[i - 1][1] + (poly[i][1] - poly[i - 1][1]) * t]
    }
    const spans: [number, number][] = []
    for (const [a, b] of open.map((o): [number, number] => [o.s - 0.12, o.s + o.w + 0.12]).sort((p, q) => p[0] - q[0])) {
      const l = spans[spans.length - 1]
      if (l && a < l[1]) l[1] = Math.max(l[1], b); else spans.push([Math.max(0, a), Math.min(end, b)])
    }
    let drawn = 0
    const bends = S.filter((s) => s === 0 || s === end || !spans.some(([a, b]) => s > a + 1e-6 && s < b - 1e-6))
    const cross = spans.filter(([a, b]) => detail || S.some((s) => s > a + 1e-6 && s < b - 1e-6))
    const cut = [...new Set([...bends, ...cross.flat()].map((s) => +s.toFixed(4)))].sort((a, b) => a - b)
    for (let i = 0; i < cut.length - 1; i++) {
      const s0 = cut[i], s1 = cut[i + 1]
      if (s1 - s0 < 1e-3) continue
      const a = pos(s0), b = pos(s1), L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = L / (s1 - s0)
      const e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [-e[1] * side, e[0] * side], N: V3 = [n[0], n[1], 0]
      const Q = (u: number, z: number, d = 0): V3 => [a[0] + e[0] * u + n[0] * d, a[1] + e[1] * u + n[1] * d, z]
      const mine = open.filter((o) => o.s + o.w / 2 > s0 && o.s + o.w / 2 < s1)
      drawn += mine.length
      const box = (o: Open) => { const m = (o.s + o.w / 2 - s0) * k; return [m - o.w / 2, m + o.w / 2, o.z, o.z + o.h, o.rise ?? 0] }
      const rect = (u0: number, u1: number, v0: number, v1: number, up = 0): XY[] => [[u0, v0], [u1, v0], [u1, v1 + up], [u0, v1]]
      const outer: XY[] = [[0, at(z0, a[0])], [L, at(z0, b[0])], [L, at(z1, b[0])], [0, at(z1, a[0])]]
      const cutOut = mine.filter((o) => detail || o.kind === 'wide')
      for (const t of triangulate(outer, cutOut.map((o) => { const [u0, u1, v0, v1, up] = box(o); return rect(u0, u1, v0, v1, up) })))
        stone.tri(Q(...t[0]), Q(...t[1]), Q(...t[2]), N)
      /** A closed panel standing `d` off a face at depth `b0`. */
      const panel = (to: Out, u0: number, u1: number, v0: number, v1: number, d: number, b0: number, up = 0) => {
        const c = rect(u0, u1, v0, v1, up), mid = Q((u0 + u1) / 2, (v0 + v1) / 2, b0)
        to.quad(Q(...c[0], d), Q(...c[1], d), Q(...c[2], d), Q(...c[3], d), N)
        for (let j = 0; j < 4; j++) {
          const p = c[j], q = c[(j + 1) % 4], m = Q((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, b0)
          to.quad(Q(...p, b0), Q(...q, b0), Q(...q, d), Q(...p, d), [m[0] - mid[0], m[1] - mid[1], m[2] - mid[2]])
        }
      }
      for (const o of mine) {
        const [u0, u1, v0, v1, up] = box(o)
        if (!cutOut.includes(o)) {
          if (o.kind === 'dark') { panel(bronze, u0, u1, v0, v1, 0.08, -0.05, up); continue }
          let z = v0
          for (const [bz, bh] of [...(o.bars ?? [])].filter((q) => q[1] > 0.5).sort((p, q) => p[0] - q[0])) {
            panel(window, u0, u1, z, bz, 0.08, -0.05); panel(bronze, u0, u1, bz, bz + bh, 0.08, -0.05); z = bz + bh
          }
          panel(window, u0, u1, z, v1, 0.08, -0.05)
          continue
        }
        const deep = o.kind === 'wide' ? 0.45 : o.kind === 'dark' ? 0.3 : 0.18, c = rect(u0, u1, v0, v1, up), mid = [(u0 + u1) / 2, (v0 + v1) / 2]
        const reveal = o.kind === 'wide' ? stone : bronze
        for (let j = 0; j < 4; j++) {
          const p = c[j], q = c[(j + 1) % 4], m = Q((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), w = Q(mid[0], mid[1])
          reveal.quad(Q(...p), Q(...q), Q(...q, -deep), Q(...p, -deep), [w[0] - m[0], w[1] - m[1], w[2] - m[2]])
        }
        const pane = o.kind === 'dark' ? bronze : window
        pane.quad(Q(...c[0], -deep), Q(...c[1], -deep), Q(...c[2], -deep), Q(...c[3], -deep), N)
        if (o.kind === 'dark') {
          // louvres: a few upright ribs in the same bronze
          if (detail) { const m = Math.max(1, Math.round(o.w / 0.6)); for (let j = 1; j < m; j++) { const u = u0 + (o.w * j) / m; panel(bronze, u - 0.06, u + 0.06, v0, v1 + (up * j) / m, -deep + 0.12, -deep) } }
          continue
        }
        if (detail) {
          const f = 0.07, d = -deep + 0.08, i2 = rect(u0 + f, u1 - f, v0 + f, v1 - f)
          for (let j = 0; j < 4; j++) {
            const l = (j + 1) % 4, m = Q((c[j][0] + c[l][0]) / 2, (c[j][1] + c[l][1]) / 2), w = Q(mid[0], mid[1])
            bronze.quad(Q(...c[j], d), Q(...c[l], d), Q(...i2[l], d), Q(...i2[j], d), N)
            bronze.quad(Q(...i2[j], d), Q(...i2[l], d), Q(...i2[l], -deep), Q(...i2[j], -deep), [w[0] - m[0], w[1] - m[1], w[2] - m[2]])
          }
        }
        const g = detail ? 0.08 : 0
        for (const [bz, bh] of o.bars ?? []) panel(bronze, u0 + g, u1 - g, bz, bz + bh, -deep + (detail ? 0.16 : 0.1), -deep)
        for (const p of o.posts ?? []) panel(bronze, u0 + p - 0.06, u0 + p + 0.06, v0 + g, v1 - g, -deep + (detail ? 0.16 : 0.1), -deep)
      }
      // The cladding's narrow upright strips stand a little proud of the wide slabs.
      if (detail && ribs) {
        const [step, r0, r1] = ribs
        for (let s = Math.ceil(s0 / step) * step; s < s1; s += step) {
          const u = (s - s0) * k
          if (u < 0.3 || u > L - 0.3) continue
          const hit = mine.filter((o) => { const [p, q] = box(o); return u + 0.2 > p - 0.04 && u - 0.2 < q + 0.04 }).map((o) => box(o)).sort((p, q) => p[2] - q[2])
          const x = a[0] + e[0] * u, foot = Math.max(r0, at(z0, x)), head = Math.min(r1, at(z1, x) - 0.35)
          let z = foot
          for (const h of [...hit, [0, 0, head + 0.12, 0]]) { if (h[2] - 0.12 - z > 1) panel(stone, u - 0.15, u + 0.15, z, h[2] - 0.12, 0.06, -0.03); z = Math.max(z, h[3] + 0.12) }
        }
      }
    }
    if (drawn !== open.length) throw new Error(`wall at ${poly[0]}: ${open.length - drawn} openings fall outside it or on a bend`)
  }

  /**
   * A copper coping or eave along a path: `sec` is its cross-section from the
   * outside in, as [distance outward, height over `top`].
   */
  function edge(to: Out, path: XY[], side: number, closed: boolean, top: Plane, sec: [number, number][], caps = true) {
    const lines = sec.map(([d]) => offset(path, d, side, closed)), n = path.length
    const V = (k: number, i: number): V3 => [...lines[k][i % n], at(top, lines[k][i % n][0]) + sec[k][1]]
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const j = (i + 1) % n, e = [path[j][0] - path[i][0], path[j][1] - path[i][1]], l = Math.hypot(...e), o: XY = [(-e[1] / l) * side, (e[0] / l) * side]
      for (let k = 0; k < sec.length - 1; k++) {
        // the outward normal of this strip, the section running over the top from outside to inside
        const dd = sec[k + 1][0] - sec[k][0], dz = sec[k + 1][1] - sec[k][1]
        to.quad(V(k, i), V(k, j), V(k + 1, j), V(k + 1, i), [o[0] * dz, o[1] * dz, -dd])
      }
    }
    if (!closed && caps) for (const i of [0, n - 1]) {
      const j = i ? i - 1 : 1, m: V3 = [path[i][0] - path[j][0], path[i][1] - path[j][1], 0]
      for (let k = 1; k < sec.length - 1; k++) to.tri(V(0, i), V(k, i), V(k + 1, i), m)
    }
  }

  // ----- upper volume: auditorium, foyer front, stage house -----
  const upTop = (x: number) => upper(x) + COP - 0.12, lowTop = (x: number) => lower(x) + COP - 0.12, onLower = (x: number) => lower(x) - 0.3
  const RIB: [number, number, number] = [2.5, 4.6, 99]
  wall(UW, 1, BASE, upTop, OPEN_W, RIB)
  wall(UN, 1, onLower, upTop, OPEN_N, [2.5, 0, 99])
  wall(UE, 1, onLower, upTop, [], [2.5, 0, 99])
  let sN = 0
  for (let i = 1; i < 8; i++) sN += Math.hypot(US[i][0] - US[i - 1][0], US[i][1] - US[i - 1][1])
  wall(US.slice(0, 8), 1, onLower, upTop, OPEN_S.filter((o) => o.s < sN), [2.5, 0, 99])
  wall(US.slice(7), 1, 8.9, upTop, OPEN_S.filter((o) => o.s > sN).map((o) => ({ ...o, s: o.s - sN })), [2.5, 9.25, 99])
  const U: XY[] = [...UW, ...UN.slice(1), ...UE.slice(1), ...US.slice(1, -1)]
  copper.flat(offset(U, -0.5, 1, true), upper)
  const COPING: [number, number][] = [[0.1, -0.05], [-0.8, 0], [-0.8, -0.45]], DRIP: [number, number][] = [[-0.03, -0.27], [0.1, -0.27], [0.1, -0.05]]
  edge(copper, U, 1, true, (x) => upper(x) + COP, COPING)
  edge(bronze, U, 1, true, (x) => upper(x) + COP, DRIP)

  // ----- lower volume: offices, workshops, side stages -----
  wall(LW, -1, 8.9, lowTop, OPEN_LW)
  wall(LS, -1, BASE, lowTop, OPEN_LS, [2.5, 9.4, 99])
  wall(LE, -1, BASE, lowTop, OPEN_LE, [2.5, 3.2, 99])
  wall(LN, -1, BASE, lowTop, OPEN_LN, [2.5, 4.4, 99])
  const L: XY[] = [...offset([...LW, ...LS.slice(1), ...LE.slice(1), ...LN.slice(1)], -0.5, -1, false), ...offset(U, -0.3, 1, true).slice(24, 39)]
  copper.flat(L, (x) => lower(x))
  // its coping runs on across the foyer front as a thin ledge
  const ROUND: XY[] = [...LW, ...LS.slice(1), ...LE.slice(1), ...LN.slice(1), [-20, 33.9], [-21.2, 32.6]]
  edge(copper, ROUND, -1, false, (x) => lower(x) + COP, COPING, false)
  edge(bronze, ROUND, -1, false, (x) => lower(x) + COP, DRIP, false)
  for (const i of [0, ROUND.length - 1]) { // its two ends
    const out = offset(ROUND, 0.1, -1, false)[i], inn = offset(ROUND, -0.8, -1, false)[i], q = ROUND[i ? i - 1 : 1], z = (p: XY) => lower(p[0]) + COP
    bronze.quad([...out, z(out) - 0.27], [...inn, z(inn) - 0.27], [...inn, z(inn)], [...out, z(out) - 0.05], [ROUND[i][0] - q[0], ROUND[i][1] - q[1], 0])
  }

  // ----- on the copper roofs -----
  const inside = (p: XY[], y: number) => {
    const xs: number[] = []
    p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if (a[1] > y !== b[1] > y) xs.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])) })
    return xs.sort((a, b) => a - b)
  }
  const swap = (p: XY[]): XY[] => p.map(([x, y]) => [y, x])
  bronze.strip([-16.75, -18.95], [-4.1, 31.1], detail ? 0.2 : 0.32, upper, 0.2)
  bronze.strip([6.75, -9.6], [15.95, 26.3], detail ? 0.2 : 0.32, upper, 0.2)
  if (detail) {
    for (const [p, f, xs] of [[U, upper, [-29.4, -20.4, -10.6, -2.9, 5, 12.8, 20.6]], [L, lower, [-9.6, -0.4, 9.1, 18.5, 27.8, 37.9]]] as [XY[], (x: number) => number, number[]][]) {
      for (const x of xs) { const c = inside(swap(p), x); for (let i = 0; i + 1 < c.length; i += 2) if (c[i + 1] - c[i] > 3) copper.strip([x, c[i] + 0.95], [x, c[i + 1] - 0.95], 0.22, f, 0.12) }
      for (let y = -29.16; y < 46; y += 1.70) { const c = inside(p, y); for (let i = 0; i + 1 < c.length; i += 2) if (c[i + 1] - c[i] > 3) copper.strip([c[i] + 1.1, y], [c[i + 1] - 1.1, y], 0.14, f, 0.06) }
    }
  }
  /** A smoke vent or plant box: dark sides, copper lid. */
  const unit = (x: number, y: number, w: number, d: number, f: (x: number) => number, h: number) => {
    const c: XY[] = [[x - w / 2, y - d / 2], [x + w / 2, y - d / 2], [x + w / 2, y + d / 2], [x - w / 2, y + d / 2]]
    c.forEach((a, i) => { const b = c[(i + 1) % 4]; bronze.face(a, b, f(x - w / 2) - 0.1, [f(a[0]) + h, f(b[0]) + h], [b[1] - a[1], a[0] - b[0]]) })
    copper.flat(c, (q) => f(q) + h)
  }
  const BOXES: [number, number, number, number, number][] = [
    [-3.7, 11.5, 7.1, 4.2, 1.1], [18.2, 9.9, 4.7, 16.5, 1.15],
    [-24.7, 11.5, 1.9, 1.6, 0.75], [-27.7, 8.3, 1.9, 1.6, 0.75], [-22, 5.3, 1.9, 1.6, 0.75], [-22, 1.1, 1.9, 1.6, 0.75], [-22, -3.2, 1.9, 1.6, 0.75], [-27.6, -8.5, 1.9, 1.6, 0.75],
    [-18.9, -8.5, 1.9, 1.6, 0.75], [-18.9, -12.7, 1.9, 1.6, 0.75], [-18.9, -17, 1.9, 1.6, 0.75], [-8.3, -10, 1.9, 1.6, 0.75], [2.5, -5.7, 1.9, 1.6, 0.75], [2.4, 25.1, 1.9, 1.6, 0.75],
  ]
  for (const [x, y, w, d, h] of BOXES) unit(x, y, w, d, upper, h)
  unit(34, -13.4, 2.1, 2, lower, 0.8)
  if (detail) { unit(29.6, -9, 1, 1, lower, 0.6); unit(41.6, -16.4, 1, 0.9, lower, 0.6) }
  stone.box(31.3, -2.35, 2.5, 3.8, lower(30) - 0.1, (q) => lower(q) + 0.5)

  // ----- entrance canopy and glazed lobby, north-west -----
  const EAVE: XY[] = [[15.5, 45.6], [14.3, 46.7], [14.8, 48], [0, 47.5], [-14, 47.2], [-20, 46.95], [-25, 47.1], [-30, 48], [-33.5, 49.05], [-35.6, 49.8], [-39.8, 45], [-32.6, 34.6], [-36.9, 18], [-33.2, 16.6]]
  const HOUSE: XY[] = [[-30.5, 18], [-25, 24.5], [-19, 33], [-14, 34.2], [-1, 37.5], [6, 43], [15.6, 44.4]]
  const CROWN = 8.6
  stone.flat([...EAVE, ...HOUSE], 7.79, -1)
  gravel.flat([...offset(EAVE, -0.85, -1, false), ...HOUSE], 8.4)
  edge(copper, EAVE.slice(0), -1, false, CROWN, [[0, -0.42], [-0.95, 0], [-0.95, -0.3]], false)
  edge(bronze, EAVE, -1, false, CROWN, [[-0.12, -0.88], [0, -0.88], [0, -0.42]], false)
  if (detail) {
    edge(stone, EAVE.slice(3), -1, false, 7.79, [[-1.75, 0], [-1.35, 0], [-1.35, -0.32], [-1.75, -0.32], [-1.75, 0]].reverse().map(([d, z]) => [d, z] as [number, number]), false)
    // standing seams of the sloping eave and the joints of its fascia
    for (let i = 2; i < EAVE.length - 2; i++) {
      const a = EAVE[i], b = EAVE[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(l / 1.25), e: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], o: XY = [e[1], -e[0]]
      for (let k = 0; k < m; k++) {
        const c: XY = [a[0] + e[0] * l * ((k + 0.5) / m), a[1] + e[1] * l * ((k + 0.5) / m)], h = 0.035, q = (s: number, d: number, z: number): V3 => [c[0] + e[0] * s + o[0] * d, c[1] + e[1] * s + o[1] * d, z]
        const prof: [number, number][] = [[-0.03, CROWN - 0.95], [0.07, CROWN - 0.95], [0.07, CROWN - 0.36], [-0.93, CROWN + 0.07], [-0.93, CROWN - 0.1]]
        for (let j = 0; j < 4; j++) (j < 2 ? bronze : copper).quad(q(-h, ...prof[j]), q(h, ...prof[j]), q(h, ...prof[j + 1]), q(-h, ...prof[j + 1]), [o[0] * [0, 1, 0.4, -1][j], o[1] * [0, 1, 0.4, -1][j], [-1, 0, 1, 0][j]])
        for (const s of [-1, 1]) for (let j = 1; j < 4; j++) (j < 2 ? bronze : copper).tri(q(s * h, ...prof[0]), q(s * h, ...prof[j]), q(s * h, ...prof[j + 1]), [e[0] * s, e[1] * s, 0])
      }
    }
  }
  const COLS: XY[] = [[-38.2, 44.6], [-35.05, 48.2], [-30.4, 46.4], [-26.1, 45.6], [-21.7, 45.4], [-17.3, 45.5], [-12.9, 45.7], [-8.5, 45.9], [-4.1, 46], [0.3, 46.1], [4.7, 46.2], [9.1, 46.4], [13.2, 46.5]]
  for (const [x, y] of COLS) {
    if (detail) { bronze.box(x, y, 0.28, 0.28, 3.2, 5.65); bronze.box(x, y, 0.2, 0.2, 5.6, 7.95); for (const s of [-1, 1]) stone.box(x + s * 0.09, y, 0.14, 0.34, 5.65, 7.81, true) }
    else { bronze.box(x, y, 0.42, 0.42, 3.2, 5.65); stone.box(x, y, 0.42, 0.42, 5.65, 7.81) }
  }
  // round pendant lamps under the soffit: a pale housing, because the map draws `lamp` only at night
  if (detail) for (const [x, y] of [[-35.2, 45.6], [-31.6, 45], [-27.5, 43.8], [-23, 43.4], [-18.5, 43.3], [-14, 43.5], [-9.5, 43.6], [-5, 43.8], [-0.5, 44], [4, 45.2], [-35.6, 40.6], [-33.7, 36.6], [-33.4, 31.5], [-34.4, 26.5]] as XY[]) {
    const disc = (r: number) => Array.from({ length: 8 }, (_, k): XY => [x + r * Math.cos((k * Math.PI) / 4), y + r * Math.sin((k * Math.PI) / 4)])
    bronze.box(x, y, 0.1, 0.1, 7.3, 7.81); stone.prism(disc(0.33), 7.2, 7.45, true); lamp.prism(disc(0.25), 7.08, 7.22, true)
  }
  // the lobby's glass front, folded as in the outline of OSM way 25716195
  const FLOOR = 4.75
  const GLASS: XY[] = [[-14.2, 41.1], [-26.6, 41.4], [-33.4, 45.1], [-35.9, 42.3], [-30.4, 33.8], [-32.7, 24.2]]
  const glassPost = (a: XY, b: XY, door: boolean) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), e: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n: XY = [e[1], -e[0]]
    const p = (s: number, d: number): XY => [a[0] + e[0] * s + n[0] * d, a[1] + e[1] * s + n[1] * d]
    const bar = (s0: number, s1: number, z0: number, z1: number, d: number) => bronze.prism([p(s0, -0.05), p(s1, -0.05), p(s1, d), p(s0, d)], z0, z1, true)
    bronze.face(a, b, BASE, FLOOR + 0.35, n); window.face(a, b, FLOOR + 0.35, 7.0, n); bronze.face(a, b, 7.0, 7.81, n)
    const m = door ? 3 : Math.max(2, Math.round(l / (detail ? 1.5 : 3)))
    for (let k = 0; k <= m; k++) { const s = Math.min(l - 0.1, Math.max(0.1, (l * k) / m)); bar(s - 0.1, s + 0.1, FLOOR - 1.5, 7.05, detail ? 0.12 : 0.16) }
    if (door) { bar(l / 2 - 0.07, l / 2 + 0.07, FLOOR - 0.5, 7.02, 0.09); bar(l / 3 + 0.05, (2 * l) / 3 - 0.05, 6.4, 6.6, 0.08) }
  }
  for (let i = 0; i < GLASS.length - 1; i++) glassPost(GLASS[i], GLASS[i + 1], i === 2)
  for (const [a, b] of [[[1.6, 41.1], [-14.2, 41.1]], [[-32.7, 24.2], [-33.7, 21.1]], [[-33.7, 21.1], [-31.4, 20.4]]] as [XY, XY][]) {
    const n: XY = [b[1] - a[1], a[0] - b[0]]
    if (a[0] === 1.6) wall([a, b], -1, BASE, 7.81, [dark(2.2, FLOOR, 2.4, 2.3), dark(6.4, FLOOR, 2.4, 2.3), dark(10.8, FLOOR, 2.4, 2.3)])
    else stone.face(a, b, BASE, 7.81, n)
  }

  // ----- foyer terrace over the glazed ground floor, south-west -----
  const DECK = 9.2, RAIL = 10.05
  const T0: XY = [-38.6, -21.9], T1: XY = [-40.1, -30], T2: XY = [-26, -28.3], T3: XY = [-24.7, -30.15], T4: XY = [-13.6, -33.1], T5: XY = [-13.05, -31], T6: XY = [-12.1, -26.2], T7: XY = [-2.1, -28.4], T8: XY = [-1.45, -22.55]
  const band = (a: XY, b: XY, posts: number) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = l - 0.7
    return [wide(0.35, 6.35, w, 2.2, ...Array.from({ length: posts - 1 }, (_, i) => (w * (i + 1)) / posts))]
  }
  wall([T0, T1], -1, BASE, RAIL, [], [2.5, 5.9, 99])
  wall([T1, T2], -1, BASE, RAIL, band(T1, T2, 4)); wall([T2, T3], -1, BASE, RAIL, band(T2, T3, 1)); wall([T3, T4], -1, BASE, RAIL, band(T3, T4, 4))
  wall([T4, T5], -1, BASE, RAIL); wall([T5, T6], -1, BASE, DECK); wall([T6, T7], -1, BASE, RAIL); wall([T7, T8], -1, BASE, RAIL)
  stone.flat([[-38.5, -21.9], ...offset([T0, T1, T2, T3, T4, T5], -0.2, -1, false).slice(1, 5), T5, T6, ...offset([T6, T7, T8], -0.2, -1, false).slice(1), [-1.8, -22], [-11.8, -20.7], [-13.2, -18.9]], DECK)
  const PARAPET: [number, number][] = [[0, 0], [-0.35, 0], [-0.35, -0.95]]
  edge(stone, [T0, T1, T2, T3, T4, T5], -1, false, RAIL, PARAPET, false); edge(stone, [T6, T7, T8], -1, false, RAIL, PARAPET, false)
  for (const [p, q] of [[T5, T4], [T6, T7]]) { // parapet ends at the stair
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), e: XY = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n: XY = p === T5 ? [-e[1], e[0]] : [-e[1], e[0]]
    const inn: XY = [p[0] + n[0] * 0.35 * (p === T5 ? -1 : 1), p[1] + n[1] * 0.35 * (p === T5 ? -1 : 1)]
    stone.face(p, inn, DECK - 0.1, RAIL, [-e[0], -e[1]])
  }
  { // the broad stair down to the park
    const c: XY = [-5.2, -27.7], d: XY = [-6.6, -32.7], n = detail ? 14 : 6, z1 = 5.75
    const m = (p: XY, q: XY, t: number): XY => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
    for (let i = 0; i < n; i++) {
      const a0 = m(T6, c, i / n), a1 = m(T6, c, (i + 1) / n), b0 = m(T5, d, i / n), b1 = m(T5, d, (i + 1) / n), z = DECK - ((DECK - z1) * (i + 1)) / (n + 1), zn = i < n - 1 ? z - (DECK - z1) / (n + 1) : BASE
      stone.quad([...a0, z], [...b0, z], [...b1, z], [...a1, z], [0, 0, 1]); stone.face(a1, b1, zn, z, [1, 0])
      if (!i) stone.face(a0, b0, z, DECK, [1, 0])
    }
    // its sloping cheek wall
    const s = 0.35, o: XY = [-0.25 * s, -0.97 * s], o0: XY = [T5[0] + o[0], T5[1] + o[1]], o1: XY = [d[0] + o[0], d[1] + o[1]]
    stone.face(o0, o1, BASE, [RAIL, 6.7], o); stone.face(T5, d, BASE, [RAIL, 6.7], [-o[0], -o[1]]); stone.face(d, o1, BASE, 6.7, [1, 0])
    stone.quad([...T5, RAIL], [...d, 6.7], [...o1, 6.7], [...o0, RAIL], [0, 0, 1])
  }
  bronze.prism([[-27.5, -23.8], [-22.9, -22.7], [-21.8, -28.4], [-26.2, -27.6]], DECK - 0.05, DECK + 0.09)
  stone.box(-23.7, -27.6, 1.2, 1.4, DECK, DECK + 1.1)
  if (detail) {
    for (const [x, y] of [[-37.4, -22.9], [-32.4, -22.3], [-27.4, -21.75], [-22.4, -21.1]]) { bronze.box(x, y + 0.35, 0.16, 1.6, 12.3, 12.46, true); bronze.box(x, y - 0.4, 0.34, 0.34, 11.95, 12.3, true) }
    const rail = (p: XY, q: XY) => {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.round(l / 2.4)
      bronze.strip(p, q, 0.07, () => RAIL + 0.27, 0.07)
      for (let k = 0; k <= m; k++) bronze.box(p[0] + ((q[0] - p[0]) * k) / m, p[1] + ((q[1] - p[1]) * k) / m, 0.07, 0.07, RAIL - 0.05, RAIL + 0.24)
    }
    const r = offset([T0, T1, T2, T3, T4], -0.18, -1, false)
    for (let i = 1; i < 4; i++) rail(r[i], r[i + 1])
    for (const [x, y] of [[-38.6, -28.3], [-33.6, -27.7], [-29.1, -27], [-20.7, -30.4], [-16.2, -31.6], [-11, -25.4], [-6.5, -26.4]] as XY[]) {
      bronze.box(x, y, 0.12, 0.12, DECK - 0.05, 12.0); bronze.box(x, y, 0.36, 0.36, 12.45, 12.55, true); bronze.box(x, y, 0.12, 0.12, 12, 12.46); lamp.box(x, y, 0.32, 0.32, 12.02, 12.43, true)
    }
  }

  // ----- low south annex and its paved terrace -----
  const R: XY[] = [[-1.45, -22.55], [-1, -27], [8, -29.4], [8.3, -32], [22.3, -35.7], [36.1, -39.3], [41.2, -31.7], [42.4, -32], [43.4, -28.0]]
  wall(R, -1, BASE, 8.1, [], [2.5, 3.7, 99])
  gravel.flat([...offset(R, -0.2, -1, false), [43.2, -27.5], [-1.2, -22.2]], 7.85)
  edge(stone, R, -1, false, 8.1, [[0, 0], [-0.4, 0], [-0.4, -0.4]], false)
  const Q: XY[] = [[8.3, -30.5], [6.6, -38.4], [21.2, -42.2], [22.3, -36]]
  wall(Q, -1, BASE, 4.45)
  edge(stone, Q, -1, false, 4.45, [[0, 0], [-0.3, 0], [-0.3, -0.6]], false)
  stone.flat([...offset(Q, -0.2, -1, false), [22, -35.4], [8.7, -31.9]], 4.05)

  // ----- raised walk to the stage door, east -----
  {
    const e: XY = [0.1135, 0.9935], n: XY = [0.9935, -0.1135], p = (s: number, d: number): XY => [44.2 + e[0] * s + n[0] * d, -28.1 + e[1] * s + n[1] * d]
    stone.prism([p(1.5, -0.1), p(1.5, 2.3), p(15.2, 2.3), p(15.2, -0.1)], BASE, 3.5)
    stone.prism([p(1.5, 2.0), p(1.5, 2.3), p(15.2, 2.3), p(15.2, 2.0)], 3.4, 4.35)
    const m = detail ? 3 : 2
    for (let i = 0; i < m; i++) stone.prism([p(15.1, -0.1), p(15.1, 2.3), p(15.2 + (1.2 * (i + 1)) / m, 2.3), p(15.2 + (1.2 * (i + 1)) / m, -0.1)], BASE, 3.5 - (0.6 * (i + 1)) / (m + 1))
  }
  return P
}

const STONE = finish('granite-pale', 0xd6d6c8), COPPER = finish('copper-roof', 0xabc0b3), BRONZE = finish('bronze-dark', 0x4c504e), GRAVEL = finish('gravel-roof', 0x978c81)
/** White floodlights along the west and north-west fronts (night photo of 2004). */
const flood = (p: V3, n: V3) => {
  const x = p[0] + OX, y = p[1] + OY, z = p[2] - G
  if (n[2] > 0.5 || z < 4 || z > 32) return 0
  const west = Math.max(0, -n[0] * 0.8 + n[1] * 0.75), on = (x < -14 && y > -23) || (y > 36 && x < 10)
  return on ? Math.min(1, west) * (0.9 - 0.35 * Math.min(1, Math.max(0, (z - 9) / 16))) : 0
}
for (const detail of [false, true]) {
  const m = build(detail)
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.stone, material: { ...STONE, floodlight: flood } },
    { part: m.copper, material: COPPER },
    { part: m.bronze, material: BRONZE },
    { part: m.window, material: { ...PALETTE.window, color: 0x586872 } },
    { part: m.gravel, material: GRAVEL },
    { part: m.lamp, material: { name: 'lamp', color: 0xeee6d2 } },
  ].filter((p) => p.part.triangles > 0)
  const tris = parts.reduce((a, p) => a + p.part.triangles, 0), size = writeGlb(ID, parts).length
  closeUp(parts, detail ? roomFor(tris, 40000, size, 1_500_000) : roomFor(tris, 6500, size, 250_000))
  const glb = writeGlb(ID, parts), file = `models/${ID}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, glb)
  console.log(file, tris, '->', parts.reduce((a, p) => a + p.part.triangles, 0), 'triangles', glb.length, 'bytes')
}
