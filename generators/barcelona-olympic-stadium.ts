/**
 * Estadi Olímpic Lluís Companys, Montjuïc, Barcelona — original procedural
 * geometry, CC0-1.0. Writes the low and the detail model.
 * bun generators/barcelona-olympic-stadium.ts
 *
 * Map frame: +x east, +y north, z up, metres. BEARING 0. Origin = area
 * centroid of OSM way/35764760, lng 2.155652, lat 41.364758; z = 0 is the
 * field. State shown: autumn 2026, without event fittings.
 *
 * Evidence
 * - Plan and heights: ICGC (Institut Cartogràfic i Geològic de Catalunya),
 *   "LiDAR Territorial v3r1", tile 429579, flown 2021-2023, and "Ortofoto
 *   territorial" 10 cm 2020 and 25 cm 2025, all CC BY 4.0. Heights below are
 *   lidar heights over the field (87.6 m). OSM way/35764760 gives the rim.
 * - The field lies in a pit: the street stands 3.4 m over it on the south,
 *   10.5 on the west and north-west, 15.3 on the north-east and 17.7 on the
 *   Anella esplanade in the east. The map's terrain holds that pit, so
 *   `elevation` is 0 and every outer wall runs down to z = 0.
 * - Photos (Wikimedia Commons), named in the batch's evidence file: Txllxt
 *   TxllxT 2011 (CC BY-SA 4.0, west and south fronts), Enric 2016 (CC BY-SA
 *   4.0, all sides, cauldron, north gate), Ronnie Macdonald 2019 (CC BY 2.0),
 *   JaflaumS05 2022, Matti Blume 2024 (CC BY-SA 4.0) and Medol 2026 (CC BY
 *   4.0, the bowl).
 *
 * Measured: rim, both tiers' edges and slopes, aisles, vomitories, roof and
 * girder, tower, dome, pavilions, screens, north gate, cauldron head.
 * Estimated from photos: storey lines, window sizes and rhythm on the
 * fronts, the tower's upper stages, the cauldron's blade, the girder's
 * diagonals, the horsemen (plain masses). Taken from the open east side: the
 * aisles of the west stand, which the roof hides.
 * Simplified: one modelled seat row stands for two or three, 22 roof frames
 * for about 30; the lower model has no aisles or vomitories; ornament, balusters,
 * capitals and the north gate's marble frieze are plain blocks.
 * Left out: field and track, everything FC Barcelona brought (2023-2025),
 * adverts, event stages; the five floodlight masts, which stand free on the
 * esplanade; the esplanade wall with the stadium's name, also free.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { quad, triangulate } from './dc-nationals-park'
import { hexa } from './mexico-city-estadio-azteca'

type Pt = [number, number]
export const ANCHOR = { lng: 2.155652, lat: 41.364758 }
export const BEARING = 0

// ---- plan, counter-clockwise from above
const NW_: Pt[] = [[-13.5, 134.8], [-25, 133], [-41, 129], [-49, 126], [-57, 123], [-68, 117], [-79, 111], [-81, 92], [-83, 66]]
const SO_: Pt[] = [[-85, -64], [-82, -108], [-75, -113], [-66, -119], [-45, -128], [-33, -132], [-14, -135], [-4, -137], [7, -137], [26, -133], [34, -131], [47, -127], [60, -122], [71, -116], [78, -111], [82, -67]]
const EA_: Pt[] = [[82, -67], [88.4, -67], [89.3, -58], [91.2, -25], [91.6, -12], [92.4, 7], [92.6, 21], [92.4, 41], [91.5, 54], [91.3, 63], [84, 63]]
const NE_: Pt[] = [[84, 63], [82, 108], [68, 116], [56, 123], [49, 126], [36, 130], [27, 133], [17, 133.9]]
/** The line without the corners that lie closer than tol to it. */
function plain(l: Pt[], tol: number): Pt[] {
  if (l.length < 3) return l
  const [a, b] = [l[0], l[l.length - 1]], e = sub2(b, a), d = l.map((p) => { const w = sub2(p, a); return Math.abs(e[0] * w[1] - e[1] * w[0]) / len2(e) }), m = Math.max(...d), i = d.indexOf(m)
  return m < tol ? [a, b] : [...plain(l.slice(0, i + 1), tol), ...plain(l.slice(i), tol).slice(1)]
}
/** Front edge of the upper tier. */
const U: Pt[] = [[7.6, 119.6], [-5.2, 119.7], [-14, 119.3], [-27, 117], [-40, 113.5], [-50, 109.5], [-63.8, 102], [-67, 66], [-70, 40], [-71, 10], [-71, -20], [-70.4, -45], [-69.5, -65], [-68, -100], [-55, -107], [-40, -113.5], [-25, -118], [-10, -120], [0, -120.3], [10, -119.5], [25, -116.5], [38, -112.5], [50, -107.5], [62, -101], [64.5, -80], [66, -60], [67.8, -40], [69, -20], [69.8, 0], [70, 20], [69.7, 40], [68, 60], [66, 99.5], [58, 104.5], [50, 108.5], [33, 115.5], [20, 118.5]]
const WALL_N = 23.3, WALL_E = 27.6, CONC = 10.65

const sub2 = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]]
const len2 = (a: Pt) => Math.hypot(a[0], a[1])
const unit2 = (a: Pt): Pt => { const l = len2(a) || 1; return [a[0] / l, a[1] / l] }
const mix = (a: Pt, b: Pt, f: number): Pt => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
const along = (p: Pt, u: Pt, d: number): Pt => [p[0] + u[0] * d, p[1] + u[1] * d]
const V = (p: Pt, z: number): V3 => [p[0], p[1], z]
/** Distance from p along u to a polyline, the nearest hit past `min`. */
function hit(p: Pt, u: Pt, line: Pt[], closed: boolean, min = 0.01): number {
  let best = Infinity
  for (let i = 0; i + (closed ? 0 : 1) < line.length; i++) {
    const a = line[i], e = sub2(line[(i + 1) % line.length], a), den = u[0] * e[1] - u[1] * e[0]
    if (Math.abs(den) < 1e-9) continue
    const w = sub2(a, p), s = (w[0] * e[1] - w[1] * e[0]) / den, k = (w[0] * u[1] - w[1] * u[0]) / den
    if (s > min && s < best && k > -1e-4 && k < 1 + 1e-4) best = s
  }
  return best
}

type G = { stone: Part; seat: Part; yellow: Part; dark: Part; white: Part; win: Part; lamp: Part }

export function build(detail: boolean): G {
  const [NW, SO, EA, NE] = [NW_, SO_, EA_, NE_].map((l) => plain(l, detail ? 0.2 : 0.9))
  const g: G = { stone: new Part(), seat: new Part(), yellow: new Part(), dark: new Part(), white: new Part(), win: new Part(), lamp: new Part() }
  const DOWN: V3 = [0, 0, -1], UP: V3 = [0, 0, 1]
  const flat = (p: Part, poly: Pt[], z: number, up = true) => { for (const t of triangulate(poly)) { const [a, b, c] = t.map((i) => V(poly[i], z)); if (up) p.tri(a, b, c); else p.tri(a, c, b) } }
  /** A closed square bar. */
  const bar = (p: Part, a: V3, b: V3, w: number, h = w, ends = true) => {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), hz = Math.hypot(d[0], d[1])
    const s: V3 = hz > 1e-3 * l ? [d[1] / hz, -d[0] / hz, 0] : [1, 0, 0], u: V3 = [(s[1] * d[2] - s[2] * d[1]) / l, (s[2] * d[0] - s[0] * d[2]) / l, (s[0] * d[1] - s[1] * d[0]) / l]
    const c = (q: V3): V3[] => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as Pt[]).map(([x, y]) => [0, 1, 2].map((k) => q[k] + (s[k] * x * w + u[k] * y * h) / 2) as V3)
    const A = c(a), B = c(b)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = [0, 1, 2].map((k) => (A[i][k] + A[j][k]) / 2 - a[k]) as V3; quad(p, [A[i], A[j], B[j], B[i]], m) }
    if (ends) { quad(p, A, [-d[0], -d[1], -d[2]]); quad(p, B, d) }
  }
  /** Upright block over a plan quadrilateral. */
  const block = (p: Part, q: Pt[], z0: number, z1: number, bottom = false) => hexa(p, q.map((c) => V(c, z0)), q.map((c) => V(c, z1)), bottom)
  const rect = (x0: number, x1: number, y0: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

  // ---- a wall's own frame: s along it, d out of it
  type Frame = { o: Pt; t: Pt; n: Pt }
  const frame = (a: Pt, b: Pt): Frame => { const t = unit2(sub2(b, a)); return { o: a, t, n: [t[1], -t[0]] } }
  const at = (f: Frame, s: number, d: number, z: number): V3 => [f.o[0] + f.t[0] * s + f.n[0] * d, f.o[1] + f.t[1] * s + f.n[1] * d, z]
  const dir = (f: Frame, s: number, d: number, z = 0): V3 => [f.t[0] * s + f.n[0] * d, f.t[1] * s + f.n[1] * d, z]
  /** A block standing on the wall: front, sides, and where asked top and underside. */
  const ledge = (p: Part, f: Frame, s0: number, s1: number, d0: number, d1: number, z0: number, z1: number, o = 'tbe') => {
    quad(p, [at(f, s0, d1, z0), at(f, s1, d1, z0), at(f, s1, d1, z1), at(f, s0, d1, z1)], dir(f, 0, 1))
    if (o.includes('t')) quad(p, [at(f, s0, d0, z1), at(f, s1, d0, z1), at(f, s1, d1, z1), at(f, s0, d1, z1)], UP)
    if (o.includes('b')) quad(p, [at(f, s0, d0, z0), at(f, s1, d0, z0), at(f, s1, d1, z0), at(f, s0, d1, z0)], DOWN)
    if (o.includes('e')) for (const [s, k] of [[s0, -1], [s1, 1]]) quad(p, [at(f, s, d0, z0), at(f, s, d1, z0), at(f, s, d1, z1), at(f, s, d0, z1)], dir(f, k, 0))
    if (o.includes('k')) quad(p, [at(f, s0, d0, z0), at(f, s1, d0, z0), at(f, s1, d0, z1), at(f, s0, d0, z1)], dir(f, 0, -1))
  }
  /** Window or door: a stone frame standing 0.2 m off the wall, the pane set back in it. */
  const FR = 0.2
  const opening = (f: Frame, s: number, w: number, z0: number, z1: number, pane = g.win, b = 0.22, base = 0) => {
    const h = w / 2, P = (x: number, z: number, d: number) => at(f, s + x, base + d, z)
    if (!detail) { quad(pane, [P(-h, z0, 0.08), P(h, z0, 0.08), P(h, z1, 0.08), P(-h, z1, 0.08)], dir(f, 0, 1)); return }
    const I: Pt[] = [[-h, z0], [h, z0], [h, z1], [-h, z1]], O: Pt[] = [[-h - b, z0 - b], [h + b, z0 - b], [h + b, z1 + b], [-h - b, z1 + b]]
    quad(pane, I.map(([x, z]) => P(x, z, 0.07)), dir(f, 0, 1))
    const N = [[0, -1], [1, 0], [0, 1], [-1, 0]]
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, [nx, nz] = N[i]
      quad(g.stone, [P(...O[i], FR), P(...O[j], FR), P(...I[j], FR), P(...I[i], FR)], dir(f, 0, 1))
      quad(g.stone, [P(...O[i], 0), P(...O[j], 0), P(...O[j], FR), P(...O[i], FR)], dir(f, nx, 0, nz))
      quad(g.stone, [P(...I[i], 0.07), P(...I[j], 0.07), P(...I[j], FR), P(...I[i], FR)], dir(f, -nx, 0, -nz))
    }
  }
  /** A row of n openings in one frame: the pane runs through, piers stand before it. */
  const group = (f: Frame, s: number, n: number, pitch: number, w: number, z0: number, z1: number, pane = g.win, b = 0.22) => {
    if (!detail) { for (let k = 0; k < n; k++) opening(f, s + (k - (n - 1) / 2) * pitch, w, z0, z1, pane); return }
    opening(f, s, (n - 1) * pitch + w, z0, z1, pane, b)
    for (let k = 1; k < n; k++) { const c = s + (k - n / 2) * pitch, h = (pitch - w) / 2; ledge(g.stone, f, c - h, c + h, 0.07, FR, z0, z1, 'e') }
  }
  /** Round-headed opening with a raised surround. */
  const arch = (f: Frame, s: number, r: number, z0: number, zs: number, pane = g.win, b = 0.45, K = 10, dep = 0.32) => {
    const n = detail ? K : 6, ring = (q: number): Pt[] => [[s + q, z0], ...Array.from({ length: n + 1 }, (_, i): Pt => [s + q * Math.cos((i * Math.PI) / n), zs + q * Math.sin((i * Math.PI) / n)]), [s - q, z0]]
    const I = ring(r), O = ring(r + b), P = (q: Pt, d: number) => at(f, q[0], d, q[1])
    for (let i = 1; i + 1 < I.length; i++) pane.tri(...(((a, c, e) => { const x = [P(a, 0.08), P(c, 0.08), P(e, 0.08)] as [V3, V3, V3], nn = (x[1][0] - x[0][0]) * (x[2][1] - x[0][1]) - 0; void nn; return x })(I[0], I[i], I[i + 1])), undefined, undefined, undefined, [dir(f, 0, 1), dir(f, 0, 1), dir(f, 0, 1)])
    if (!detail) return
    for (let i = 0; i + 1 < I.length; i++) {
      const j = i + 1, m: Pt = [(O[i][0] + O[j][0]) / 2 - s, (O[i][1] + O[j][1]) / 2 - Math.min((O[i][1] + O[j][1]) / 2, zs)], h: Pt = Math.hypot(...m) < 1e-6 ? [1, 0] : m
      quad(g.stone, [P(O[i], dep), P(O[j], dep), P(I[j], dep), P(I[i], dep)], dir(f, 0, 1))
      quad(g.stone, [P(O[i], 0), P(O[j], 0), P(O[j], dep), P(O[i], dep)], dir(f, h[0], 0, h[1]))
      quad(g.stone, [P(I[i], 0.08), P(I[j], 0.08), P(I[j], dep), P(I[i], dep)], dir(f, -h[0], 0, -h[1]))
    }
    for (const k of [0, I.length - 1]) quad(g.stone, [P(I[k], 0), P(O[k], 0), P(O[k], dep), P(I[k], dep)], DOWN)
  }
  /** Points of an open line moved out by d, mitred at the corners. */
  const offset = (l: Pt[], d: number): Pt[] => l.map((p, i) => {
    const a = i ? unit2(sub2(p, l[i - 1])) : unit2(sub2(l[1], p)), b = i + 1 < l.length ? unit2(sub2(l[i + 1], p)) : a
    const n: Pt = unit2([a[1] + b[1], -a[0] - b[0]]), k = 1 / Math.max(0.4, n[0] * a[1] - n[1] * a[0])
    return [p[0] + n[0] * d * k, p[1] + n[1] * d * k]
  })
  /** A moulding along a wall line. */
  const band = (l: Pt[], z0: number, z1: number, d: number, p = g.stone, top = true) => {
    const O = offset(l, d)
    for (let i = 0; i + 1 < l.length; i++) {
      const f = frame(l[i], l[i + 1])
      quad(p, [V(O[i], z0), V(O[i + 1], z0), V(O[i + 1], z1), V(O[i], z1)], dir(f, 0, 1))
      if (top) quad(p, [V(l[i], z1), V(l[i + 1], z1), V(O[i + 1], z1), V(O[i], z1)], UP)
      quad(p, [V(l[i], z0), V(l[i + 1], z0), V(O[i + 1], z0), V(O[i], z0)], DOWN)
    }
    for (const [i, j] of [[0, 1], [l.length - 1, l.length - 2]]) quad(p, [V(l[i], z0), V(O[i], z0), V(O[i], z1), V(l[i], z1)], [l[i][0] - l[j][0], l[i][1] - l[j][1], 0])
  }
  const wall = (l: Pt[], z1: number) => { for (let i = 0; i + 1 < l.length; i++) quad(g.stone, [V(l[i], 0), V(l[i + 1], 0), V(l[i + 1], z1), V(l[i], z1)], dir(frame(l[i], l[i + 1]), 0, 1)) }

  // ================= the bowl
  const zL = (d: number) => Math.min(CONC, 0.7 + 0.08 * d + 0.0095 * d * d)
  type LRay = { p: Pt; u: Pt; d0: number; len: number }
  /** Aisles and edges of the lower tier: front point, a point at the back, start, aisle?, paint of the next block. */
  const L: [Pt, Pt, number, boolean, 'y' | 's' | 'x' | 'g' | 't'][] = [
    [[0.3, 94.3], [1, 119.7], 0, true, 'g'], [[-4.4, 94.5], [-5.2, 119.6], 0, false, 'y'], [[-6.8, 94.6], [-8.6, 119.4], 0, false, 's'],
    [[-12.7, 93.2], [-18.8, 118.6], 0, true, 's'], [[-22.6, 88.6], [-36.5, 113.8], 0, true, 's'], [[-30.5, 82.4], [-49, 108], 0, true, 'y'],
    [[-41.5, 75], [-64, 95], 0, false, 'x'], [[-41.5, 75], [-64, 95], 10, false, 's'], [[-48, 69], [-65.5, 84], 10, false, 'x'], [[-48, 69], [-65.5, 84], 0, false, 's'],
    [[-53, 63.5], [-68.5, 69], 0, true, 's'], [[-54, 54], [-70, 54.5], 0, true, 's'], [[-54.6, 38.5], [-70, 38.7], 0, true, 's'], [[-55, 22.5], [-71, 22.6], 0, true, 's'], [[-55.4, 6.5], [-71, 6.5], 0, true, 's'],
    [[-55.4, -10], [-71, -10], 0, true, 's'], [[-55, -26], [-71, -26.2], 0, true, 's'], [[-54.4, -42], [-70, -42.4], 0, true, 's'], [[-53.4, -55], [-70, -57], 0, true, 's'], [[-51.5, -63.5], [-69, -70.5], 0, true, 's'],
    [[-49, -66], [-69, -77], 0, false, 'x'], [[-49, -66], [-69, -77], 10, false, 's'], [[-44.8, -74.8], [-67.5, -91], 9, false, 'x'], [[-44.8, -74.8], [-67.5, -91], 0, false, 'y'],
    [[-36.5, -82], [-56, -105], 0, true, 'y'], [[-27.5, -88.5], [-40, -113], 0, true, 's'], [[-16.3, -92], [-23.8, -117.8], 0, true, 's'],
    [[-5, -93], [-5.2, -120.2], 0, false, 'x'], [[-5, -93], [-5.2, -120.2], 15, false, 't'], [[-0.5, -93], [-0.4, -120.2], 15, false, 'x'], [[-0.5, -93], [-0.4, -120.2], 0, false, 's'],
    [[10.5, -92.3], [17.6, -118.3], 0, true, 's'], [[20.8, -88.5], [34.5, -113.7], 0, true, 'y'], [[31.5, -82.5], [50.5, -107], 0, true, 'y'], [[38.7, -76], [62.3, -92.5], 0, true, 's'],
    [[46.7, -65], [64.6, -74.3], 0, true, 's'], [[50, -53], [66, -58.3], 0, true, 's'], [[50.8, -41], [67.5, -42.3], 0, true, 's'], [[51.3, -25.2], [68.3, -26], 0, true, 's'], [[51.8, -9.5], [69, -9.8], 0, true, 's'],
    [[52.3, 6.6], [69.7, 6.5], 0, true, 's'], [[52.5, 22.7], [69.8, 22.7], 0, true, 's'], [[52, 38.5], [69.5, 38.9], 0, true, 's'], [[51, 51], [69, 54.5], 0, true, 's'], [[48, 62.5], [67.5, 70.6], 0, true, 's'],
    [[41.5, 75.5], [66.3, 91], 0, true, 'y'], [[36, 81], [55, 106], 0, true, 'y'], [[30.7, 84.3], [46.5, 110], 0, false, 's'], [[25.8, 87.5], [38.7, 113.6], 0, true, 's'], [[14.8, 93], [21.5, 118.4], 0, true, 's'],
    [[8.3, 94.6], [10.8, 119.4], 0, false, 'y'], [[6.3, 94.6], [7.6, 119.5], 0, false, 'g'],
  ]
  // the low model keeps only the rays where the paint or the field's edge turns
  if (!detail) for (let i = L.length - 1; i > 0; i--) {
    const [p, , d, ais, paint] = L[i], a = L[i - 1], b = L[(i + 1) % L.length], e = sub2(b[0], a[0]), w = sub2(p, a[0])
    if (ais && paint === a[4] && d === a[2] && d === b[2] && Math.abs(e[0] * w[1] - e[1] * w[0]) / len2(e) < 2.2) L.splice(i, 1)
  }
  const lray = (p: Pt, q: Pt, d0: number, over = OV): LRay => { const u = unit2(sub2(q, p)); return { p, u, d0, len: hit(p, u, U, true) + over } }
  const LP = (r: LRay, d: number, z: number): V3 => V(along(r.p, r.u, Math.max(r.d0, Math.min(r.len, d))), z)
  const OV = detail ? 5 : 9
  const SL = detail ? 2.9 : 7
  const lowerCell = (a: LRay, b: LRay, kind: 's' | 'y' | 'a' | 't') => {
    const far = Math.max(a.len, b.len), near = Math.min(a.d0, b.d0), m: Pt = [-(a.u[0] + b.u[0]), -(a.u[1] + b.u[1])], face: V3 = [m[0], m[1], 0]
    const tread = kind === 'y' ? g.yellow : kind === 'a' ? (detail ? g.yellow : g.seat) : g.seat, riser = kind === 'y' ? g.yellow : kind === 'a' ? g.stone : g.seat
    let j = Math.floor(near / SL + 1e-6), z = 0, first = true
    const nr = [a, b, b, a].map((q): V3 => [-q.u[0], -q.u[1], 0])
    for (; j * SL < far - 1e-6; j++) {
      const zz = zL((j + 0.5) * SL), top = zz >= CONC - 1e-6, x0 = Math.max(near, j * SL), x1 = top ? far : Math.min(far, (j + 1) * SL)
      quad(first ? (kind === 't' ? g.dark : g.stone) : riser, [LP(a, x0, z), LP(b, x0, z), LP(b, x0, zz), LP(a, x0, zz)], face, nr)
      const bench = !detail || top || kind !== 's' ? x1 : x0 + (x1 - x0) * 0.58
      quad(top ? g.stone : tread, [LP(a, x0, zz), LP(b, x0, zz), LP(b, bench, zz), LP(a, bench, zz)], UP)
      if (bench < x1) quad(g.stone, [LP(a, bench, zz), LP(b, bench, zz), LP(b, x1, zz), LP(a, x1, zz)], UP)
      z = zz; first = false
      if (top) break
    }
    return z
  }
  const SOFFIT = 12.6
  for (let i = 0; i < L.length; i++) {
    const [p, q, d0, ais, paint] = L[i], [p2, q2, d2, ais2] = L[(i + 1) % L.length]
    const gate = paint === 'g', over = gate ? 0 : OV
    const shift = (P: Pt, Q: Pt, w: number): [Pt, Pt] => { const u = unit2(sub2(Q, P)); return [[P[0] - u[1] * w, P[1] + u[0] * w], [Q[0] - u[1] * w, Q[1] + u[0] * w]] }
    // walking counter-clockwise the next block lies on the left looking out
    const w = 0.7, A0 = ais && detail ? shift(p, q, -w) : [p, q] as [Pt, Pt], A1 = ais && detail ? shift(p, q, w) : [p, q] as [Pt, Pt], B0 = ais2 && detail ? shift(p2, q2, -w) : [p2, q2] as [Pt, Pt]
    void d2
    if (ais && detail) {
      const ov = i === 0 ? 0 : OV, a = lray(...A0, d0, ov), b = lray(...A1, d0, ov), z = lowerCell(a, b, 'a')
      if (i) quad(g.dark, [LP(a, 99, z), LP(b, 99, z), LP(b, 99, SOFFIT), LP(a, 99, SOFFIT)], [-a.u[0], -a.u[1], 0])
    }
    const a = lray(...A1, d0, over), b = lray(...B0, d2, over)
    if (paint === 'x') {
      // the side of a block that starts nearer the field
      const s = Math.min(d0, d2), e = Math.max(d0, d2), k = d0 < d2 ? 0.3 : -0.3, r = { ...a, d0: 0, len: 99 }, n: Pt = [-a.u[1] * k, a.u[0] * k]
      const P = (d: number, z: number, o: number): V3 => { const c = LP(r, d, z); return [c[0] - n[0] * o, c[1] - n[1] * o, z] }
      hexa(g.stone, [P(s - 0.02, 0, 1), P(e + 0.1, 0, 1), P(e + 0.1, 0, 0), P(s - 0.02, 0, 0)], [P(s - 0.02, zL(s) + 0.8, 1), P(e + 0.1, zL(e) + 0.95, 1), P(e + 0.1, zL(e) + 0.95, 0), P(s - 0.02, zL(s) + 0.8, 0)])
      continue
    }
    // long blocks round the ends get rays in between
    const turn = Math.abs(a.u[0] * b.u[1] - a.u[1] * b.u[0]), cuts = !detail ? 1 : turn > 0.2 ? 2 : 1
    let prev = a
    for (let c = 1; c <= cuts; c++) {
      const f = c / cuts, next = c === cuts ? b : lray(mix(A1[0], B0[0], f), mix(A1[1], B0[1], f), d0 + (d2 - d0) * f, over)
      const z = lowerCell(prev, next, paint === 'y' || gate ? 'y' : paint === 't' ? 't' : 's')
      if (gate) quad(g.stone, [LP(prev, 99, z - 0.3), LP(next, 99, z - 0.3), LP(next, 99, CONC), LP(prev, 99, CONC)], [-a.u[0], -a.u[1], 0])
      else quad(g.dark, [LP(prev, 99, z), LP(next, 99, z), LP(next, 99, SOFFIT), LP(prev, 99, SOFFIT)], [-a.u[0], -a.u[1], 0])
      prev = next
    }
  }
  if (detail) {
    const f = frame([7.6, 119.6], [-5.2, 119.6]) // the entrance under the gate, seen from the field
    void f
    hexa(g.stone, rect(-1.4, 3.6, 115.2, 119.7).map((c) => V(c, 6)), rect(-1.4, 3.6, 115.2, 119.7).map((c) => V(c, 11.2)))
    quad(g.dark, [[-0.6, 115.12, 7.7], [2.8, 115.12, 7.7], [2.8, 115.12, 10.2], [-0.6, 115.12, 10.2]], [0, -1, 0])
  }

  // ---- upper tier
  type URay = { u: Pt; r: Pt; kind: 'n' | 'e' | 'w'; lane: 0 | 1 | 2 | 3; gap?: boolean; mix?: [URay, URay, number] } // lane 1: right of an aisle's box, 2: aisle, 3: left of it
  const KIND = { n: { n: 8, dz: 1.15, run: 13.65, top: WALL_N, vom: [1, 2] }, e: { n: 9, dz: 12.8 / 9, run: 18.7, top: WALL_E, vom: [3, 4] }, w: { n: 8, dz: 1.47, run: 16.4, top: 31, vom: [3, 4] } }
  const AU: [Pt, Pt, 'n' | 'e' | 'w', 'a' | 'e' | 'x'][] = [
    [[-5.2, 119.7], [-5.6, 135], 'n', 'e'], [[-24, 117.6], [-27, 132.5], 'n', 'a'], [[-39.5, 113.6], [-44, 127.8], 'n', 'a'], [[-54, 107.6], [-60.5, 121], 'n', 'a'], [[-64.4, 93], [-80.2, 93.5], 'n', 'a'], [[-65.7, 76], [-81.7, 76.5], 'n', 'a'], [[-66.9, 66.05], [-83, 66.05], 'n', 'x'],
    [[-67, 65], [-87.5, 65], 'w', 'e'], [[-68.6, 54.4], [-87.5, 54.4], 'w', 'a'], [[-70, 38.7], [-87.5, 38.7], 'w', 'a'], [[-70.6, 22.6], [-87.5, 22.6], 'w', 'a'], [[-71, 6.5], [-87.5, 6.5], 'w', 'a'], [[-71, -10], [-87.5, -10], 'w', 'a'], [[-70.9, -26.2], [-87.5, -26.2], 'w', 'a'], [[-70.4, -42.4], [-87.5, -42.4], 'w', 'a'], [[-70, -56], [-87.5, -56], 'w', 'a'], [[-69.6, -63], [-87.5, -63], 'w', 'x'],
    [[-69.5, -64.05], [-85, -64.05], 'n', 'e'], [[-69.2, -72.5], [-84.5, -72.5], 'n', 'a'], [[-68.6, -90.5], [-83.4, -90.5], 'n', 'a'], [[-57.5, -105.5], [-62.5, -120.5], 'n', 'a'], [[-41.8, -112.9], [-46, -127.5], 'n', 'a'], [[-26.6, -117.6], [-29.5, -132.5], 'n', 'a'], [[-10, -120], [-10.6, -135.8], 'n', 'a'], [[4.5, -120], [4.8, -136.8], 'n', 'a'], [[21.3, -117.3], [23, -133], 'n', 'a'], [[36, -113.2], [39.5, -129], 'n', 'a'], [[53, -106], [58, -121.8], 'n', 'a'], [[63.2, -93.5], [79.6, -94.5], 'n', 'a'], [[65, -75], [81.8, -75.8], 'n', 'a'], [[65.5, -67.05], [82, -67.05], 'n', 'x'],
    [[65.5, -66.95], [88.4, -66.95], 'e', 'e'], [[66.1, -58.8], [89.3, -58.8], 'e', 'a'], [[67.5, -42.8], [90.2, -42.8], 'e', 'a'], [[68.6, -26.5], [91, -26.5], 'e', 'a'], [[69.4, -10], [91.6, -10], 'e', 'a'], [[69.8, 6.7], [92.4, 6.7], 'e', 'a'], [[69.9, 23.2], [92.5, 23.2], 'e', 'a'], [[69.7, 39], [92.4, 39], 'e', 'a'], [[68.5, 54.3], [91.5, 54.3], 'e', 'a'], [[67.8, 62.95], [91.3, 62.95], 'e', 'x'],
    [[67.8, 63.05], [84, 63.05], 'n', 'e'], [[67.5, 71], [83.5, 72], 'n', 'a'], [[66.6, 90], [82.3, 90], 'n', 'a'], [[57, 105.7], [62.5, 118.5], 'n', 'a'], [[42.5, 112.5], [46, 126.3], 'n', 'a'], [[24.8, 118], [27.5, 131.8], 'n', 'a'], [[7.6, 119.6], [8, 134.5], 'n', 'e'],
  ]
  const EDGE: Pt[] = [...NE, ...NW], RAYS: URay[] = []
  if (!detail) for (let i = AU.length - 1; i >= 0; i--) if (AU[i][3] === 'a' && ![22.6, -26.2, -90.5, -105.5, -120, -106, -93.5, 107.6, 93, 90, 105.7].includes(AU[i][0][1])) AU.splice(i, 1)
  const outer = (kind: string, p: Pt, u: Pt): Pt => kind === 'w' ? [-87.5, p[1]] : along(p, u, Math.min(kind === 'e' ? hit(p, u, EA, false, 5) : Math.min(hit(p, u, EDGE, false, 5), hit(p, u, SO, false, 5)), 24))
  const urays = AU.map(([p, q, kind, role]) => {
    const u = unit2(sub2(q, p)), mk = (w: number, lane: URay['lane']): URay => { const s: Pt = [p[0] - u[1] * w, p[1] + u[0] * w], back = along(s, u, -6), k = hit(back, u, U, true, 1), c = role === 'a' && Number.isFinite(k) && k < 12 ? along(back, u, k) : s; return { u: c, r: outer(kind, c, u), kind, lane } }
    return { role, kind, set: role === 'a' && detail ? [mk(-2.1, 1), mk(-0.65, 2), mk(0.65, 3), mk(2.1, 0)] : [mk(0, 0)] }
  })
  for (let i = 0; i < urays.length; i++) {
    const c = urays[i], n = urays[(i + 1) % urays.length]
    RAYS.push(...c.set)
    if (c.role === 'x' || i === urays.length - 1) { RAYS[RAYS.length - 1].gap = true; continue }
    // rays through every corner of the rim and of the front edge in between
    const a = c.set[c.set.length - 1], b = n.set[0], ins: { f: number; ray: URay }[] = []
    if (c.kind !== 'w') {
      const A = sub2(b.r, a.r), B = sub2(b.u, a.u)
      const line = c.kind === 'e' ? EA : [...NE, ...NW, ...SO]
      for (const v of line) { const w = sub2(v, a.r), f = (w[0] * A[0] + w[1] * A[1]) / (A[0] ** 2 + A[1] ** 2), off = Math.abs(w[0] * A[1] - w[1] * A[0]) / len2(A); if (f > 0.01 && f < 0.99 && off < (detail ? 9 : 16) && !ins.some((x) => Math.abs(x.f - f) < 0.01)) ins.push({ f, ray: { u: [0, 0], r: v, kind: c.kind, lane: 0 } }) }
      for (const x of ins) {
        // a sharp corner of the front edge belongs to the rim's corner
        const corner = ([[-63.8, 102], [-68, -100], [62, -101], [66, 99.5]] as Pt[]).find((q) => len2(sub2(q, x.ray.r)) < 21 && [[-79, 111], [-82, -108], [78, -111], [82, 108]].some((k) => k[0] === x.ray.r[0] && k[1] === x.ray.r[1]))
        if (corner) { x.ray.u = corner; continue }
        const t = mix(a.u, b.u, x.f), u = unit2(sub2(x.ray.r, t)), back = along(t, u, -6), k = hit(back, u, U, true, 1); void B
        x.ray.u = Number.isFinite(k) && k < 12 ? along(back, u, k) : t
      }
      ins.sort((x, y) => x.f - y.f)
    }
    RAYS.push(...ins.map((x) => x.ray))
  }
  // The strips beside a vomitory exist only in its own rows. Their rays lie
  // on the straight line between the neighbours, so the rows above and below
  // can run past without them and still meet.
  const KEEP = RAYS.filter((r, i) => !(r.lane === 1 || (i > 0 && RAYS[i - 1].lane === 3)))
  RAYS.forEach((r, i) => {
    if (KEEP.includes(r)) return
    let a = i - 1, b = i + 1
    while (!KEEP.includes(RAYS[a])) a--
    while (!KEEP.includes(RAYS[b % RAYS.length])) b++
    const p = RAYS[a], q = RAYS[b % RAYS.length], w = 1.45 / len2(sub2(q.u, p.u))
    r.mix = [p, q, r.lane === 1 ? 1 - w : w]
  })
  const UP_ = (r: URay, e: number, z: number): V3 => {
    // e in rows
    if (r.mix) { const p = UP_(r.mix[0], e, z), q = UP_(r.mix[1], e, z), f = r.mix[2]; return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, z] }
    const K = KIND[r.kind], D = len2(sub2(r.r, r.u)), full = r.kind === 'w' ? K.run : r.kind === 'e' ? K.run : D - 1.75
    return V(along(r.u, unit2(sub2(r.r, r.u)), (Math.min(e, K.n) / K.n) * full), z)
  }
  const zU = (j: number, k: 'n' | 'e' | 'w') => 13.5 + j * KIND[k].dz
  const unitOf = (r: URay): V3 => { if (r.mix) { const p = unitOf(r.mix[0]), q = unitOf(r.mix[1]), f = r.mix[2]; return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, 0] } const u = unit2(sub2(r.u, r.r)); return [u[0], u[1], 0] }
  for (const [LIST, own] of [[KEEP, false], [RAYS, true]] as [URay[], boolean][]) for (let i = 0; i < LIST.length; i++) {
    const a = LIST[i], b = LIST[(i + 1) % LIST.length]
    if (a.gap || (own && !detail)) continue
    const K = KIND[a.kind], m: V3 = [-(a.r[0] - a.u[0]) - (b.r[0] - b.u[0]), -(a.r[1] - a.u[1]) - (b.r[1] - b.u[1]), 0], back: V3 = [-m[0], -m[1], 0], aisle = a.lane === 2, vom = a.lane > 0
    const ns = [a, a, b, b].map(unitOf), ring = [ns[0], ns[2], ns[2], ns[0]], stepU = detail ? 1 : K.n / 3
    // front: parapet and the dark underside
    const A = (d: number, z: number) => V(along(a.u, unit2(sub2(a.r, a.u)), d), z), B = (d: number, z: number) => V(along(b.u, unit2(sub2(b.r, b.u)), d), z)
    if (!own) {
    const fz = detail ? 14.1 : zU(stepU / 2, a.kind)
    quad(g.stone, [A(0, SOFFIT), B(0, SOFFIT), B(0, fz), A(0, fz)], m, ring)
    if (detail) quad(g.stone, [A(0, 14.1), B(0, 14.1), B(0.3, 14.1), A(0.3, 14.1)], UP)
    if (detail) quad(g.stone, [A(0.3, 13.0), B(0.3, 13.0), B(0.3, 14.1), A(0.3, 14.1)], back)
    quad(g.dark, [A(0, SOFFIT), B(0, SOFFIT), B(OV * 1.2, SOFFIT), A(OV * 1.2, SOFFIT)], DOWN)
    }
    for (let j = 0; j < K.n - 0.01; j += stepU) {
      const zz = zU(detail ? j : j + stepU / 2, a.kind), q = Math.min(K.n, j + stepU)
      const inVom = detail && j >= K.vom[0] && j <= K.vom[1]
      if (inVom !== own || (vom && inVom)) continue
      const lo = j === 0 ? 13.0 : zU(detail ? j - 1 : j - stepU / 2, a.kind)
      if (j > 0) quad(aisle ? g.stone : g.seat, [UP_(a, j, lo), UP_(b, j, lo), UP_(b, j, zz), UP_(a, j, zz)], m, ring)
      const f = detail && !aisle ? j + 0.62 : q
      quad(aisle ? g.stone : g.seat, [UP_(a, j, zz), UP_(b, j, zz), UP_(b, f, zz), UP_(a, f, zz)], UP)
      if (f < q) quad(g.stone, [UP_(a, f, zz), UP_(b, f, zz), UP_(b, q, zz), UP_(a, q, zz)], UP)
    }
    if (own) continue
    const zt = zU(K.n, a.kind), l = zU(detail ? K.n - 1 : K.n - stepU / 2, a.kind)
    quad(g.stone, [UP_(a, K.n, l), UP_(b, K.n, l), UP_(b, K.n, zt), UP_(a, K.n, zt)], m)
    if (a.kind === 'w') { quad(g.stone, [UP_(a, K.n, zt), UP_(b, K.n, zt), [-87.7, b.r[1], zt], [-87.7, a.r[1], zt]], UP); continue }
    // walkway and parapet
    const inn = (r: URay, z: number) => V(along(r.r, unit2(sub2(r.u, r.r)), 0.4), z)
    quad(g.stone, [UP_(a, K.n, zt), UP_(b, K.n, zt), inn(b, zt), inn(a, zt)], UP)
    quad(g.stone, [inn(a, zt), inn(b, zt), inn(b, K.top), inn(a, K.top)], m)
    quad(g.stone, [inn(a, K.top), inn(b, K.top), V(b.r, K.top), V(a.r, K.top)], UP)
  }
  // the rows' ends at the joints between the four parts
  RAYS.forEach((r, i) => {
    const prev = RAYS[(i + RAYS.length - 1) % RAYS.length], side = r.gap ? 1 : prev.gap ? -1 : 0, K = KIND[r.kind], st = detail ? 1 : K.n / 3
    if (!side) return
    const u = unitOf(r), h: V3 = [u[1] * side, -u[0] * side, 0]
    for (let j = 0; j < K.n - 0.01; j += st) { const z = zU(detail ? j : j + st / 2, r.kind), q = Math.min(K.n, j + st); quad(g.stone, [UP_(r, j, SOFFIT), UP_(r, q, SOFFIT), UP_(r, q, z), UP_(r, j, z)], h) }
  })
  // a kerb where the taller east tier meets the ends, whose rows do not line up
  for (const [x0, x1, y] of [[65.6, 79, -67], [67.6, 81, 63]]) { const z = (x: number) => 14.15 + (x - x0) * 0.71; hexa(g.stone, [[x0, y - 0.15, 12.5], [x1, y - 0.15, 12.5], [x1, y + 0.15, 12.5], [x0, y + 0.15, 12.5]], [[x0, y - 0.15, z(x0)], [x1, y - 0.15, z(x1)], [x1, y + 0.15, z(x1)], [x0, y + 0.15, z(x0)]], true) }
  // vomitories: a sunk landing with three walls and a dark door
  if (detail) for (const c of urays) if (c.role === 'a') {
    const [a, , , b] = c.set, K = KIND[c.kind], [j0, j1] = K.vom, zf = zU(j0 - 1, c.kind), top = zU(j1 + 1, c.kind) + 0.12, low = zU(j0, c.kind) + 0.95
    const P = (f: number, e: number, z: number): V3 => { const p = UP_(a, e, z), q = UP_(b, e, z); return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, z] }
    const s = 0.28 / 4.2, e1 = j1 + 1, th = 0.2, m: V3 = [a.u[0] - a.r[0], a.u[1] - a.r[1], 0]
    quad(g.stone, [P(0, j0 - 0.02, zf + 0.07), P(1, j0 - 0.02, zf + 0.07), P(1, e1, zf + 0.07), P(0, e1, zf + 0.07)], UP)
    quad(g.stone, [P(0, j0 - 0.02, zf - 0.05), P(1, j0 - 0.02, zf - 0.05), P(1, j0 - 0.02, zf + 0.07), P(0, j0 - 0.02, zf + 0.07)], m)
    for (const [x, y] of [[0, s], [1 - s, 1]]) hexa(g.stone, [P(x, j0 - 0.02, zf - 0.6), P(y, j0 - 0.02, zf - 0.6), P(y, e1 + 0.02, zf - 0.6), P(x, e1 + 0.02, zf - 0.6)], [P(x, j0 - 0.02, low), P(y, j0 - 0.02, low), P(y, e1 + 0.02, top), P(x, e1 + 0.02, top)])
    hexa(g.stone, [P(s, e1 - th, zf - 0.6), P(1 - s, e1 - th, zf - 0.6), P(1 - s, e1 + 0.02, zf - 0.6), P(s, e1 + 0.02, zf - 0.6)], [P(s, e1 - th, top), P(1 - s, e1 - th, top), P(1 - s, e1 + 0.02, top), P(s, e1 + 0.02, top)])
    const q = [P(0.2, e1 - th - 0.05, zf + 0.15), P(0.8, e1 - th - 0.05, zf + 0.15), P(0.8, e1 - th - 0.05, zf + 2.2), P(0.2, e1 - th - 0.05, zf + 2.2)], r = [P(0.2, e1 - th + 0.02, zf + 0.15), P(0.8, e1 - th + 0.02, zf + 0.15), P(0.8, e1 - th + 0.02, zf + 2.2), P(0.2, e1 - th + 0.02, zf + 2.2)]
    quad(g.dark, q, m); quad(g.dark, [q[3], q[2], r[2], r[3]], UP); quad(g.dark, [q[0], q[3], r[3], r[0]], sub3(q[0], q[1])); quad(g.dark, [q[1], q[2], r[2], r[1]], sub3(q[1], q[0]))
  }
  // walls closing the tier at the north gate
  for (const [x0, x1, y0] of [[-5.7, -5.2, 118.9], [7.6, 8.1, 118.8]]) hexa(g.stone, [[x0, y0, 7.6], [x1, y0, 7.6], [x1, 134.6, 7.6], [x0, 134.6, 7.6]], [[x0, y0, 14.4], [x1, y0, 14.4], [x1, 134.6, 24], [x0, 134.6, 24]])
  block(g.stone, rect(-5.25, 7.65, 119.35, 133.5), CONC - 0.4, CONC, true)
  // the east tier stands higher than its neighbours: end walls
  for (const [y, k] of [[63, -1], [-67, 1]]) {
    const x0 = k < 0 ? 80.6 : 78.6, x1 = k < 0 ? 91.3 : 88.4, xm = k < 0 ? 84 : 82, yi = y + k * 0.4
    quad(g.stone, [[x0, yi, 20], [x1, yi, 20], [x1, yi, WALL_E], [x0, yi, WALL_E]], [0, k, 0]); quad(g.stone, [[x0, y, 20], [xm, y, 20], [xm, y, WALL_E], [x0, y, WALL_E]], [0, -k, 0])
    quad(g.stone, [[x0, y, WALL_E], [x1, y, WALL_E], [x1, yi, WALL_E], [x0, yi, WALL_E]], UP); quad(g.stone, [[x0, y, 20], [x0, yi, 20], [x0, yi, WALL_E], [x0, y, WALL_E]], [-1, 0, 0])
  }

  // ================= the outer walls
  const PAV: { c: Pt; t: Pt }[] = ([[[-76.4, -113.3], [-65.7, -120]], [[-44.1, -129.5], [-31.9, -132.9]], [[-8.6, -137.3], [4, -137.7]], [[27.4, -133.9], [39.3, -130.5]], [[60.5, -122.1], [71.8, -115.8]]] as [Pt, Pt][]).map(([a, b]) => ({ c: a, t: b }))
  const EPAV: [number, number, number, number][] = [[90.6, 96.4, 41.5, 55], [91.4, 96.9, 7.8, 21.2], [90.2, 96.1, -25, -11.6], [88.7, 94.6, -58.6, -45.2]]
  const NWs = NW, walls: [Pt[], number][] = [[NWs, WALL_N], [SO, WALL_N], [EA, WALL_E], [NE, WALL_N]]
  for (const [l, z] of walls) { wall(l, z); { const I = offset(l, -0.35); for (let i = 0; i + 1 < l.length; i++) quad(g.stone, [V(l[i], z), V(l[i + 1], z), V(I[i + 1], z), V(I[i], z)], UP) } // a lip under the parapet's coping
    band(l, z - 0.75, z - 0.02, 0.4) }
  const inPav = (p: Pt) => PAV.some(({ c, t }) => { const f = frame(c, t), w = sub2(p, c), s = w[0] * f.t[0] + w[1] * f.t[1]; return s > -1 && s < len2(sub2(t, c)) + 1 && Math.abs(w[0] * f.n[0] + w[1] * f.n[1]) < 6 })
  const south = (a: Pt, b: Pt) => a[1] < -107 && b[1] < -107
  for (const l of [NWs, SO, NE]) for (let i = 0; i + 1 < l.length; i++) {
    const a = l[i], b = l[i + 1], f = frame(a, b), W = len2(sub2(b, a))
    if (south(a, b)) {
      const n = Math.max(1, Math.floor((W - 1) / 3.5)), p = W / n
      // the loggia: one frame from pavilion to pavilion, piers between the bays
      const hid = Array.from({ length: n + 1 }, (_, k) => k === n || inPav([at(f, (k + 0.5) * p, 0, 0)[0], at(f, (k + 0.5) * p, 0, 0)[1]]))
      for (let k = 0, from = 0; k <= n; k++) if (hid[k]) { if (k > from) group(f, ((from + k) / 2) * p, k - from, p, p - 1.15, 10.7, 13.9, g.dark); from = k + 1 }
      for (let k = 0; k < n; k++) {
        const s = (k + 0.5) * p
        if (inPav([at(f, s, 0, 0)[0], at(f, s, 0, 0)[1]])) { if (l === SO && detail) opening(f, s, 0.9, 18.9, 21); continue }
        opening(f, s, 0.9, 17.9, 20.7); if (detail) ledge(g.dark, f, s - 0.45, s + 0.45, 0, 0.1, 3.9, 7.3)
      }
      continue
    }
    // west, north and east ends: five windows over three doors, then single windows
    let s = 1.4, big = W > 12.5
    const units: ['g' | 's', number][] = []
    for (;;) { const need = big ? 12.2 : 3.3; if (s + need > W - 0.8) { if (big && s + 3.3 <= W - 0.8) { big = false; continue } break } units.push([big ? 'g' : 's', s + need / 2]); s += need; if (big || units.slice(-4).every((x) => x[0] === 's') && units.length > 3) big = !big }
    const slack = (W - 0.6 - s) / 2
    for (const [u, c0] of units) {
      const c = c0 + slack
      if (u === 's') { opening(f, c, 0.95, 17.2, 20.3); if (detail) ledge(g.stone, f, c - 1.75, c - 1.35, 0, 0.18, 15.7, 21.4, 'te'); continue }
      group(f, c, 5, 2.2, 1.45, 17.2, 20.3)
      if (at(f, c, 0, 0)[0] < 60) group(f, c, 3, 3.5, 2.3, 10.75, 14.2, g.dark, 0.3) // the street stands higher on the north-east
    }
  }
  // string courses
  band(NWs, 15.2, 15.7, 0.3); band(NE, 15.2, 15.7, 0.3); band([SO[0], SO[1]], 15.2, 15.7, 0.3); band(SO.slice(-2), 15.2, 15.7, 0.3)
  { const s = SO.slice(1, -1); band(s, 15.2, 15.9, 0.35); if (detail) band(s, 8.6, 9.3, 0.25) }
  if (detail) for (const l of [NWs, NE]) band(l, 21.4, 21.62, 0.2)

  // ---- the five pavilions on the south front
  for (const { c, t } of PAV) {
    const f = frame(c, t), W = len2(sub2(t, c)), q = (d0: number, d1: number, e = 0): Pt[] => ([[-e, d0], [W + e, d0], [W + e, d1], [-e, d1]] as Pt[]).map(([s, d]) => { const v = at(f, s, d, 0); return [v[0], v[1]] })
    block(g.stone, q(-1.5, 4.5), 0, 17.8)
    const l: Pt[] = [[0, -1.5], [0, 4.5], [W, 4.5], [W, -1.5]].map(([s, d]) => { const v = at(f, s, d, 0); return [v[0], v[1]] as Pt })
    band(l, 16.7, 17.3, 0.35)
    if (detail) { band(l, 8.7, 9.4, 0.25) }
    // parapet
    const O = q(-1.5, 4.5), I = q(-1.5, 4.1, -0.4)
    for (const [i, j] of [[1, 2], [2, 3], [3, 0]]) { const h: V3 = [(O[i][0] + O[j][0]) / 2 - (O[0][0] + O[2][0]) / 2, (O[i][1] + O[j][1]) / 2 - (O[0][1] + O[2][1]) / 2, 0]; quad(g.stone, [V(O[i], 17.8), V(O[j], 17.8), V(O[j], 18.5), V(O[i], 18.5)], h); quad(g.stone, [V(I[i], 17.8), V(I[j], 17.8), V(I[j], 18.5), V(I[i], 18.5)], [-h[0], -h[1], 0]); quad(g.stone, [V(O[i], 18.5), V(O[j], 18.5), V(I[j], 18.5), V(I[i], 18.5)], UP) }
    const fr: Frame = { ...f, o: [f.o[0] + f.n[0] * 4.5, f.o[1] + f.n[1] * 4.5] }
    group(fr, W / 2, 3, 2.75, 1.75, 11.2, 15.2)
    if (detail) for (const k of [-1.5, -0.5, 0.5, 1.5]) ledge(g.stone, fr, W / 2 + k * 2.75 - 0.24, W / 2 + k * 2.75 + 0.24, 0, 0.3, 10.2, 15.9)
  }

  // ---- east front: four pavilions and the low walls between them
  const gable = (x0: number, x1: number, y0: number, y1: number, ze: number, zr: number, o: number) => {
    const m = (x0 + x1) / 2, a = x0 - o, b = x1 + o, c = y0 - o, d = y1 + o
    block(g.stone, rect(a, b, c, d), ze - 0.45, ze, true)
    for (const [x, k] of [[a, -1], [b, 1]]) quad(g.stone, [[x, c, ze], [x, d, ze], [m, d, zr], [m, c, zr]], [k * 0.3, 0, 1])
    for (const [y, k] of [[c, -1], [d, 1]]) g.stone.tri([a, y, ze], [b, y, ze], [m, y, zr], undefined, undefined, undefined, [[0, k, 0], [0, k, 0], [0, k, 0]])
  }
  for (const [x0, x1, y0, y1] of EPAV) {
    block(g.stone, rect(x0, x1, y0, y1), 0, 29)
    gable(x0, x1, y0, y1, 29.35, 30.75, 0.4)
    const F = frame([x1, y0], [x1, y1]), W = y1 - y0, sides = [frame([x0, y0], [x1, y0]), frame([x1, y1], [x0, y1])], l: Pt[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    if (detail) { band(l, 23.3, 23.9, 0.3); band(l, 27.6, 27.85, 0.15) }
    group(F, W / 2, 5, 2.4, 0.95, 24.9, 26.8)
    group(F, W / 2, 3, 2.3, 1.6, 17.9, 22.2, g.dark, 0.3)
    if (detail) { for (const k of [-6.1, -4.4, 4.4, 6.1]) ledge(g.stone, F, W / 2 + k - 0.25, W / 2 + k + 0.25, 0, 0.2, 17.6, 23.3, 'eb'); for (const S of sides) group(S, (x1 - x0) / 2 + (S === sides[0] ? 0.5 : -0.5), 2, 1.5, 1.1, 24.9, 26.8) }
  }
  for (const [x0, x1, y0, y1] of [[94.9, 96.3, 21.2, 41.5], [94.7, 96.1, -11.6, 7.8], [93.6, 95, -45.2, -25]]) {
    block(g.stone, rect(x0, x1, y0, y1), 0, 20.7)
    const F = frame([x1, y0], [x1, y1]), W = y1 - y0
    if (detail) band([[x1, y0], [x1, y1]], 20.25, 20.65, 0.2)
    for (const c of [0.24, 0.76]) group(F, W * c, 3, 1.9, 1.2, 18.6, 19.8)
    opening(F, W / 2, 1.6, 17.8, 19.8, g.dark)
  }
  for (let i = 1; i + 2 < EA.length; i++) { const f = frame(EA[i], EA[i + 1]), W = len2(sub2(EA[i + 1], EA[i])); if (detail) for (let s = 2.2; s < W - 1; s += 4.2) { const p = at(f, s, 0, 0); if (!EPAV.some(([, , a, b]) => p[1] > a - 0.6 && p[1] < b + 0.6)) ledge(g.stone, f, s - 0.25, s + 0.25, 0, 0.18, 17.6, 25.7, 'teb') } }

  // ================= north gate
  {
    const x0 = -13.5, x1 = 17, y0 = 133.4, y1 = 138.6, cx = 1.75, r = 3.4, zs = 15.9, z1 = 27.6, K = detail ? 14 : 8
    const F = frame([x1, y1], [x0, y1]), B = frame([x0, y0], [x1, y0]), mid = x1 - cx, midB = cx - x0
    for (const [a, b] of [[x0, cx - r], [cx + r, x1]]) block(g.stone, rect(a, b, y0, y1), 0, z1)
    const arc = (i: number): Pt => [cx + r * Math.cos((i * Math.PI) / K), zs + r * Math.sin((i * Math.PI) / K)]
    for (let i = 0; i < K; i++) {
      const [ax, az] = arc(i), [bx, bz] = arc(i + 1)
      for (const [y, k] of [[y0, -1], [y1, 1]]) quad(g.stone, [[ax, y, az], [bx, y, bz], [bx, y, z1], [ax, y, z1]], [0, k, 0])
      quad(g.stone, [[ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az]], [cx - (ax + bx) / 2, 0, zs - 0.4 - (az + bz) / 2])
    }
    block(g.stone, rect(cx - r, cx + r, y0 + 0.02, y1 - 0.02), 0, CONC + 0.04)
    quad(g.stone, [[cx - r, y0, z1], [cx + r, y0, z1], [cx + r, y1, z1], [cx - r, y1, z1]], UP)
    // attic, a little back, and the round top with the clock toward the field
    const at0 = rect(x0 + 0.4, x1 - 0.4, y0 + 0.4, y1 - 0.4); block(g.stone, at0, z1, 28.4)
    block(g.stone, rect(cx - 3.4, cx + 3.4, y0 + 0.45, y0 + 2), 28.4, 30)
    { const n = detail ? 10 : 6, R = 2.2, c = (i: number, y: number): V3 => [cx + R * Math.cos((i * Math.PI) / n), y, 30 + 2.6 * Math.sin((i * Math.PI) / n)]
      for (let i = 0; i < n; i++) { const m = (i + 0.5) * Math.PI / n; quad(g.stone, [c(i, y0 + 0.5), c(i + 1, y0 + 0.5), c(i + 1, y0 + 1.9), c(i, y0 + 1.9)], [Math.cos(m), 0, Math.sin(m)]); for (const [y, k] of [[y0 + 0.5, -1], [y0 + 1.9, 1]]) g.stone.tri([cx, y, 30], c(i, y), c(i + 1, y), undefined, undefined, undefined, [[0, k, 0], [0, k, 0], [0, k, 0]]) }
      if (detail) { const q = 12, R2 = 1.75, zc = 30.65, p = (i: number, rr: number, y: number): V3 => [cx + rr * Math.cos((i * 2 * Math.PI) / q), y, zc + rr * Math.sin((i * 2 * Math.PI) / q)]
        for (let i = 0; i < q; i++) { g.white.tri([cx, y0 + 0.2, zc], p(i, R2, y0 + 0.2), p(i + 1, R2, y0 + 0.2), undefined, undefined, undefined, [[0, -1, 0], [0, -1, 0], [0, -1, 0]]); const m = ((i + 0.5) * 2 * Math.PI) / q; quad(g.white, [p(i, R2, y0 + 0.2), p(i + 1, R2, y0 + 0.2), p(i + 1, R2, y0 + 0.52), p(i, R2, y0 + 0.52)], [Math.cos(m), 0, Math.sin(m)]) }
        bar(g.dark, [cx, y0 + 0.12, zc], [cx - 0.95, y0 + 0.12, zc + 0.45], 0.14); bar(g.dark, [cx, y0 + 0.1, zc], [cx + 0.6, y0 + 0.1, zc - 1.2], 0.12) }
    }
    const G4: Pt[] = [[x1, y0], [x1, y1], [x0, y1], [x0, y0]]
    band(G4, 24.6, 25.4, 0.45); band(G4, 27.1, 27.58, 0.3)
    if (detail) { for (const [a, b] of [[x1, cx + r + 0.7], [cx - r - 0.7, x0]]) ledge(g.stone, F, x1 - a, x1 - b, 0, 0.3, 15.2, 15.8); band([[x0, y0], [x1, y0]], 24.6, 25.1, 0.25) }
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
      const c = mid + s * (5.4 + k * 2.55)
      opening(F, c, 1.15, 17.4, 19.9); opening(F, c, 1.15, 21.6, 23.6)
      if (detail) ledge(g.stone, F, c + s * 1.27 - 0.3, c + s * 1.27 + 0.3, 0, 0.28, 15.8, 24.6, 'e')
      if (k === 0 || k === 2) arch(F, c + s * 1.2, 0.95, 12.2, 13.4, g.dark, 0.3, 6, 0.24)
    }
    if (detail) { // the round window over the arch, toward the field
      const q = 10, c = (i: number, k: number, y: number): V3 => [cx + k * Math.cos((i * 2 * Math.PI) / q), y, 21.9 + k * Math.sin((i * 2 * Math.PI) / q)], n: V3 = [0, -1, 0]
      for (let i = 0; i < q; i++) {
        const m = ((i + 0.5) * 2 * Math.PI) / q, h: V3 = [Math.cos(m), 0, Math.sin(m)]
        g.dark.tri([cx, y0 - 0.08, 21.9], c(i, 0.95, y0 - 0.08), c(i + 1, 0.95, y0 - 0.08), undefined, undefined, undefined, [n, n, n])
        quad(g.stone, [c(i, 0.95, y0 - 0.2), c(i + 1, 0.95, y0 - 0.2), c(i + 1, 1.2, y0 - 0.2), c(i, 1.2, y0 - 0.2)], n)
        quad(g.stone, [c(i, 1.2, y0 - 0.2), c(i + 1, 1.2, y0 - 0.2), c(i + 1, 1.2, y0), c(i, 1.2, y0)], h); quad(g.stone, [c(i, 0.95, y0 - 0.2), c(i + 1, 0.95, y0 - 0.2), c(i + 1, 0.95, y0 - 0.08), c(i, 0.95, y0 - 0.08)], [-h[0], 0, -h[2]])
      }
    }
    // the great arch's surround, frieze and loggia
    if (detail) {
      const a2 = (i: number, q: number): Pt => [mid - q * Math.cos((i * Math.PI) / K), zs + q * Math.sin((i * Math.PI) / K)], P = (q: Pt, d: number) => at(F, q[0], d, q[1])
      for (let i = 0; i < K; i++) { const I0 = a2(i, r), I1 = a2(i + 1, r), O0 = a2(i, r + 0.7), O1 = a2(i + 1, r + 0.7), m = ((i + 0.5) * Math.PI) / K, h: V3 = dir(F, -Math.cos(m), 0, Math.sin(m))
        quad(g.stone, [P(I0, 0.35), P(I1, 0.35), P(O1, 0.35), P(O0, 0.35)], dir(F, 0, 1)); quad(g.stone, [P(O0, 0), P(O1, 0), P(O1, 0.35), P(O0, 0.35)], h); quad(g.stone, [P(I0, 0), P(I1, 0), P(I1, 0.35), P(I0, 0.35)], [-h[0], -h[1], -h[2]]) }
      for (const s of [-1, 1]) ledge(g.stone, F, Math.min(mid + s * r, mid + s * (r + 0.7)), Math.max(mid + s * r, mid + s * (r + 0.7)), 0, 0.35, 0, zs, 'e')
      ledge(g.stone, F, mid - 0.45, mid + 0.45, 0, 0.6, 19, 20.5)
      opening(F, mid, 7.2, 21.6, 23.6, g.seat, 0.25)
      const S: V3[] = []; void S
      for (let k = -3; k <= 3; k++) ledge(g.stone, F, mid + k * 1.05 - 0.42, mid + k * 1.05 + 0.42, 0.07, 0.17, 21.65, 23.1 + 0.35 * ((k * k) % 3 === 0 ? 1 : 0.2)) // the frieze's figures as plain masses
    }
    group(F, mid, 5, 1.62, 0.95, 25.65, 26.85)
    for (const s of [-1, 0, 1]) group(B, midB + s * 9.6, s ? 4 : 5, 1.55, 1, 25.6, 26.8)
    if (detail) quad(g.dark, [[cx - r, 137.6, CONC], [cx + r, 137.6, CONC], [cx + r, 137.6, 14.2], [cx - r, 137.6, 14.2]], [0, 1, 0]), quad(g.dark, [[cx - r, 137.5, CONC], [cx + r, 137.5, CONC], [cx + r, 137.5, 14.2], [cx - r, 137.5, 14.2]], [0, -1, 0]), quad(g.dark, [[cx - r, 137.5, 14.2], [cx + r, 137.5, 14.2], [cx + r, 137.6, 14.2], [cx - r, 137.6, 14.2]], UP)
  }

  // ================= west building
  const WR: Pt[] = [[-95.6, 57.6], [-97, 45.5], [-99.2, 18.2], [-99.6, -14.2], [-98, -42], [-97.6, -54.2]] // gallery wall
  {
    flat(g.stone, [...WR, [-90.6, -54.2], [-90.6, 57.6]], 26.2)
    // body wall behind the gallery's roof, under the stadium roof
    quad(g.dark, [[-90.6, -54.2, 26.2], [-90.6, 57.6, 26.2], [-90.6, 57.6, 31], [-90.6, -54.2, 31]], [-1, 0, 0])
    for (const [a, b] of [[57.6, 66], [-64, -54.2]]) quad(g.stone, [[-90.6, a, 0], [-90.6, b, 0], [-90.6, b, 31], [-90.6, a, 31]], [-1, 0, 0])
    // the two concrete end walls of the stand
    for (const [a, b, xf] of [[64.9, 66.15, -66.7], [-64.15, -62.9, -69.2]]) {
      block(g.stone, rect(-92, -76, a, b), 0, 31)
      quad(g.stone, [[-76, a, 12.55], [-71.5, a, 12.55], [-71.5, a, 31], [-76, a, 31]], [0, -1, 0]); quad(g.stone, [[-76, b, 12.55], [-71.5, b, 12.55], [-71.5, b, 31], [-76, b, 31]], [0, 1, 0])
      quad(g.stone, [[-71.5, a, 15.2], [-71.5, b, 15.2], [-71.5, b, 31], [-71.5, a, 31]], [1, 0, 0]); quad(g.stone, [[-76, a, 12.55], [-71.5, a, 12.55], [-71.5, b, 12.55], [-76, b, 12.55]], DOWN); quad(g.stone, [[-76, a, 31], [-71.5, a, 31], [-71.5, b, 31], [-76, b, 31]], UP)
      block(g.stone, rect(-71.5, xf, a, b), 12.55, 15.2, true)
    }
    // back of the west stand: dado, glazed boxes, wall
    const y0 = -62.9, y1 = 64.9, x = -87.5
    for (const [p, a, b, xx] of [[g.stone, 24, 26.4, x], [g.stone, 29.2, 31, x], [g.win, 26.4, 29.2, x - 0.25]] as [Part, number, number, number][]) quad(p, [[xx, y0, a], [xx, y1, a], [xx, y1, b], [xx, y0, b]], [1, 0, 0])
    quad(g.stone, [[x - 0.25, y0, 26.4], [x - 0.25, y1, 26.4], [x, y1, 26.4], [x, y0, 26.4]], UP); quad(g.stone, [[x - 0.25, y0, 29.2], [x - 0.25, y1, 29.2], [x, y1, 29.2], [x, y0, 29.2]], DOWN)
    if (detail) for (let i = 1; i < 26; i++) { const y = y0 + ((y1 - y0) * i) / 26; block(g.white, rect(x - 0.27, x - 0.05, y - 0.1, y + 0.1), 26.38, 29.22) }

    // gallery walls with their five arches
    for (const [i, cs] of [[1, 5], [3, 5]] as [number, number][]) {
      const a = WR[i], b = WR[i + 1], f = frame(a, b), W = len2(sub2(b, a))
      wall([a, b], 28.65)
      const inn: Frame = { o: [a[0] - f.n[0] * 0.8, a[1] - f.n[1] * 0.8], t: f.t, n: f.n }
      quad(g.stone, [at(inn, 0, 0, 26.2), at(inn, W, 0, 26.2), at(inn, W, 0, 28.65), at(inn, 0, 0, 28.65)], dir(f, 0, -1)); quad(g.stone, [at(f, 0, 0, 28.65), at(f, W, 0, 28.65), at(inn, W, 0, 28.65), at(inn, 0, 0, 28.65)], UP)
      band([a, b], 25.2, 26, 0.45); if (detail) { band([a, b], 28.2, 28.6, 0.2); band([a, b], 24.75, 24.95, 0.15) }
      const p = W / cs
      for (let k = 0; k < cs; k++) {
        const c = (k + 0.5) * p
        arch(f, c, 2.05, 17.5, 20.3, g.win, 0.5, 8)
        if (detail) {
          for (const s of [-0.75, 0.75]) ledge(g.stone, f, c + s - 0.13, c + s + 0.13, 0.08, 0.26, 17.5, 22.1, 'e')
          if (k) { ledge(g.stone, f, k * p - 0.2, k * p + 0.2, 0, 0.3, 26, 28.2, 'te'); ledge(g.stone, f, k * p - 0.45, k * p + 0.45, 0, 0.42, 20, 20.4) }
        }
      }
      // the portico before it, its roof a terrace with a balustrade
      const D = i === 1 ? 5.3 : 5.1, q = (d0: number, d1: number, s0 = 0, s1 = W): Pt[] => ([[s0, d0], [s1, d0], [s1, d1], [s0, d1]] as Pt[]).map(([s, d]) => { const v = at(f, s, d, 0); return [v[0], v[1]] })
      block(g.stone, q(-0.05, D), 14.7, 16.65, true)
      quad(g.dark, [at(f, 0, 2.2, 0), at(f, W, 2.2, 0), at(f, W, 2.2, 14.7), at(f, 0, 2.2, 14.7)], dir(f, 0, 1))
      for (let k = 0; k <= cs; k++) { const c = Math.max(0.55, Math.min(W - 0.55, k * p)); block(g.stone, q(D - 1.2, D - 0.15, c - 0.55, c + 0.55), 0, 14.72); if (detail) ledge(g.stone, { ...f, o: [f.o[0] + f.n[0] * D, f.o[1] + f.n[1] * D] }, c - 0.3, c + 0.3, -0.42, 0.06, 16.63, 18.5, 'tek') }
      block(g.stone, q(D - 0.36, D, 0.02, W - 0.02), 16.65, 17.7)
      if (detail) band([[at(f, 0, D, 0)[0], at(f, 0, D, 0)[1]], [at(f, W, D, 0)[0], at(f, W, D, 0)[1]]], 16.15, 16.6, 0.25)
    }

    // centre block with the great window, dome behind it
    {
      const xa = -105.5, xb = -98, ya = -14.3, yb = 18.3, c = 2, F = frame([xa, yb], [xa, ya]), mid = yb - c, l: Pt[] = [[xb, yb], [xa, yb], [xa, ya], [xb, ya]]
      block(g.stone, rect(xa, xb, ya, yb), 0, 26)
      band(l, 25, 25.8, 0.4); if (detail) { band(l, 16.4, 16.9, 0.3); band(l, 28.1, 28.5, 0.25) }
      // attic wall round the roof terrace
      for (const [p0, p1, h] of [[[xa, yb], [xa, ya], 28.55], [[xb, yb], [xa, yb], 28.55], [[xa, ya], [xb, ya], 28.55]] as [Pt, Pt, number][]) { const f = frame(p0, p1), W = len2(sub2(p1, p0)); ledge(g.stone, f, 0, W, -0.7, 0, 26, h, 'tek') }
      for (const s of [-1, 1]) {
        block(g.stone, rect(xa - 0.12, xa + 0.95, c + s * 9.6 - 2.3, c + s * 9.6 + 2.3), 28.55, 29.85, true)
        for (let k = 0; k < 4; k++) {
          const u = mid + s * (6.1 + k * 2.75)
          opening(F, u, 1.15, 17.8, 20.4); opening(F, u, 1.15, 22, 23.9)
          if (detail) ledge(g.stone, F, u + 1.38 * s - 0.3, u + 1.38 * s + 0.3, 0, 0.25, 16.9, 25, 'e')
          if (k !== 1) opening(F, u, 0.9, 26.5, 27.7)
        }
        for (const u of [6.1, 11.6]) opening(F, mid + s * u, 1.7, 10.7, 14.4, g.dark, 0.3)
        if (detail) for (const u of [3.45, 4.55]) ledge(g.stone, F, mid + s * u - 0.32, mid + s * u + 0.32, 0, 0.28, 16.9, 25, 'e')
        // the horsemen of Pau Gargallo: two horses and a driver as plain masses
        const hy = c + s * 4.4, hx = xa - 0.2
        block(g.stone, rect(xa - 0.1, xa + 2.6, hy - 1.5, hy + 1.5), 28.55, 29, true)
        const H = (p: Part, a: V3, b: V3, w: number, h: number, ends = true) => bar(p, [hx + a[0], hy + a[1], 29 + a[2]], [hx + b[0], hy + b[1], 29 + b[2]], w, h, ends)
        for (const o of detail ? [-0.75, 0.75] : [0]) {
          const wd = detail ? 0.5 : 1.6
          H(g.dark, [1.7, o, 0.9], [0.1, o, 2], wd, 0.75); H(g.dark, [0.2, o, 1.9], [-0.55, o, 2.9], wd * 0.7, 0.5)
          if (detail) { H(g.dark, [-0.45, o, 2.8], [-1.05, o, 2.5], 0.28, 0.32); H(g.dark, [1.75, o, 1.1], [1.6, o, -0.02], 0.38, 0.3, false); H(g.dark, [1.3, o, 1.1], [1.0, o, -0.02], 0.34, 0.26, false); H(g.dark, [0.15, o - 0.1, 1.7], [-0.65, o - 0.1, 1.35], 0.2, 0.2); H(g.dark, [-0.62, o - 0.1, 1.42], [-0.7, o - 0.1, 0.75], 0.17, 0.17); H(g.dark, [2, o, 1.2], [2.35, o, 0.35], 0.16, 0.2) }
        }
        if (!detail) H(g.dark, [1.4, 0, -0.02], [1.4, 0, 1.2], 1.1, 0.6)
        if (detail) { H(g.dark, [1.5, 0, -0.02], [1.5, 0, 2.4], 0.42, 0.36); H(g.dark, [1.5, 0, 2.38], [1.5, 0, 2.8], 0.3, 0.3); H(g.dark, [1.5, 0, 2.05], [0.6, 0, 2.35], 0.2, 0.2) }
      }
      arch(F, mid, 2.5, 17.7, 21.2, g.win, 0.5, 8)
      if (detail) { for (const s of [-0.95, 0.95]) ledge(g.stone, F, mid + s - 0.16, mid + s + 0.16, 0.08, 0.28, 17.7, 23.3, 'e'); ledge(g.stone, F, mid - 2.5, mid + 2.5, 0.08, 0.27, 20.55, 21.05); ledge(g.stone, F, mid - 3.2, mid + 3.2, 0, 0.8, 16.2, 17.45) }
      group(F, mid, 3, 1.95, 1.35, 10.7, 15.2, g.dark); group(F, mid, 3, 1.9, 1.1, 26.5, 27.7)
      for (const S of [frame([xb, yb], [xa, yb]), frame([xa, ya], [xb, ya])]) { opening(S, 3.7, 2.6, 21.6, 23.8); if (detail) opening(S, 3.7, 1.4, 17.8, 20.2) }
      // dome: an eight-sided drum, cornice, shell, lantern and spire
      const dc: Pt = [-99.1, 2], n = 8, ph = Math.PI / 8
      const R = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [dc[0] + r * Math.cos(ph + (i * 2 * Math.PI) / n), dc[1] + r * Math.sin(ph + (i * 2 * Math.PI) / n), z])
      g.stone.loft([R(3.55, 26), R(3.55, 32.4), R(4.05, 32.5), R(4.05, 33.2), R(3.45, 33.3), R(3.45, 34), R(3.35, 34.4), R(2.95, 35.4), R(2.2, 36.3), R(1.2, 36.75), R(1.15, 37.3), R(1.6, 37.4), R(1.6, 37.8), R(0.9, 38), R(0.25, 38.4), R(0.16, 39.5), R(0.36, 39.8), R(0.36, 40.1), R(0.05, 40.35)].filter((_, i) => detail || ![6, 8, 10, 13, 16, 17].includes(i)))
      for (let i = 0; i < n; i++) { const b = R(3.55, 0), p = b[(i + 1) % n], q = b[i], f = frame([q[0], q[1]], [p[0], p[1]]); if (detail) { arch(f, 1.36, 0.62, 28.7, 30.9, g.win, 0.25, 6, 0.2) } else opening(f, 1.36, 1.3, 28.7, 31.4) }
    }

    // the two pavilions with their pediments, and the stair blocks beside them
    for (const [xa, xb, ya, yb] of [[-102.75, -95.4, 45.4, 57.6], [-104.7, -97.4, -54.2, -42]]) {
      block(g.stone, rect(xa, xb, ya, yb), 0, 28.1)
      gable(xa, xb, ya, yb, 28.5, 29.5, 0.3)
      const F = frame([xa, yb], [xa, ya]), W = yb - ya, l: Pt[] = [[xb, yb], [xa, yb], [xa, ya], [xb, ya]]
      band(l, 25, 25.7, 0.35); if (detail) band(l, 16.3, 16.8, 0.25)
      for (const u of [-3.9, 0, 3.9]) { opening(F, W / 2 + u, 1.3, 17.7, 20.4); opening(F, W / 2 + u, 1.2, 21.9, 23.8); opening(F, W / 2 + u, 1.5, 26.2, 27.4); if (detail) opening(F, W / 2 + u, 1.5, 10.7, 14.2, g.dark) }
      if (detail) for (const u of [-5.7, -1.95, 1.95, 5.7]) ledge(g.stone, F, W / 2 + u - 0.35, W / 2 + u + 0.35, 0, 0.25, 16.8, 25, 'e')
      for (const S of [frame([xb, yb], [xa, yb]), frame([xa, ya], [xb, ya])]) { opening(S, S.t[0] < 0 ? 4.6 : 2.8, 2.6, 21.6, 23.6); if (detail) opening(S, S.t[0] < 0 ? 4.9 : 2.5, 1.4, 17.9, 20.2) }
    }
    for (const [xa, xb, ya, yb, n] of [[-96.4, -90.4, 57.4, 67, 1], [-98.3, -90.4, -65.6, -54, -1]]) {
      block(g.stone, rect(xa, xb, ya, yb), 0, 28.7)
      const l: Pt[] = n > 0 ? [[xb, yb], [xa, yb], [xa, ya]] : [[xa, yb], [xa, ya], [xb, ya]]
      band(l, 25, 25.6, 0.35); if (detail) { band(l, 15.2, 15.8, 0.25); band(l, 28.2, 28.65, 0.25) }
      const F = frame([xa, yb], [xa, ya]), W = yb - ya
      for (const u of [-2.4, 0, 2.4]) { opening(F, W / 2 + u, 0.9, 17.4, 20); opening(F, W / 2 + u, 0.9, 26.3, 27.6); if (detail) { opening(F, W / 2 + u, 0.9, 21.7, 22.9); opening(F, W / 2 + u, 1.3, 11, 13.6, g.dark) } }
    }
  }

  // ---- the marathon tower
  {
    const c: Pt = [-99.35, 51.2], sq = (h: number): Pt[] => rect(c[0] - h, c[0] + h, c[1] - h, c[1] + h)
    block(g.stone, sq(3.3), 25, 43.7)
    block(g.stone, sq(3.65), 43.7, 44.3, true); block(g.stone, sq(3.3), 44.3, 47.2); block(g.stone, sq(3.65), 47.2, 47.75, true); block(g.stone, sq(2.55), 47.75, 50.6)
    block(g.stone, sq(2.8), 50.6, 50.95, true); block(g.stone, sq(1.95), 50.95, 53.5); block(g.stone, sq(2.15), 53.5, 53.85, true)
    const face = (i: number, h: number): Frame => { const q = sq(h); return frame(q[i], q[(i + 1) % 4]) }
    for (let i = 0; i < 4; i++) {
      const F = face(i, 3.3), m = 3.3
      // corner piers down the shaft, a bay with clock and pediment above
      if (detail) for (const s of [-1, 1]) ledge(g.stone, F, m + s * 2.6 - 0.65, m + s * 2.6 + 0.65, 0, 0.14, 28.5, 43.7, 'eb')
      ledge(g.stone, F, m - 1.35, m + 1.35, -0.8, 0.45, 43.6, 50.6, detail ? 'tbe' : 'te')
      const T = (s: number, z: number, d: number) => at(F, m + s, d, z)
      for (const [d, k] of [[0.7, 1], [-0.8, -1]]) g.stone.tri(T(-1.7, 50.55, d), T(1.7, 50.55, d), T(0, 51.6, d), undefined, undefined, undefined, [dir(F, 0, k), dir(F, 0, k), dir(F, 0, k)])
      for (const s of [-1, 1]) quad(g.stone, [T(s * 1.7, 50.55, 0.7), T(0, 51.6, 0.7), T(0, 51.6, -0.8), T(s * 1.7, 50.55, -0.8)], dir(F, s * 0.6, 0, 1))
      quad(g.stone, [T(-1.7, 50.55, 0.7), T(1.7, 50.55, 0.7), T(1.7, 50.55, -0.8), T(-1.7, 50.55, -0.8)], DOWN)
      for (const s of [-1, 1]) opening(F, m + s * 2.2, 0.95, 44.75, 46.85)
      opening({ ...F, o: [F.o[0] + F.n[0] * 0.45, F.o[1] + F.n[1] * 0.45] }, m, 1.4, 44.75, 46.85)
      // clock
      const n = detail ? 10 : 6, C = (j: number, r: number, d: number) => at(F, m + r * Math.cos((j * 2 * Math.PI) / n), d, 49.1 + r * Math.sin((j * 2 * Math.PI) / n)), up = dir(F, 0, 1)
      for (let j = 0; j < n; j++) { g.dark.tri(at(F, m, 0.53, 49.1), C(j, 0.7, 0.53), C(j + 1, 0.7, 0.53), undefined, undefined, undefined, [up, up, up]); if (detail) { const a = ((j + 0.5) * 2 * Math.PI) / n, h = dir(F, Math.cos(a), 0, Math.sin(a)); quad(g.stone, [C(j, 0.7, 0.65), C(j + 1, 0.7, 0.65), C(j + 1, 0.95, 0.65), C(j, 0.95, 0.65)], up); quad(g.stone, [C(j, 0.95, 0.45), C(j + 1, 0.95, 0.45), C(j + 1, 0.95, 0.65), C(j, 0.95, 0.65)], h); quad(g.stone, [C(j, 0.7, 0.45), C(j + 1, 0.7, 0.45), C(j + 1, 0.7, 0.65), C(j, 0.7, 0.65)], [-h[0], -h[1], -h[2]]) } }
    }
    const n = 8, R = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((i * 2 * Math.PI) / n), c[1] + r * Math.sin((i * 2 * Math.PI) / n), z])
    if (detail) for (let i = 0; i < n; i++) { const p = R(1.35, 0)[i]; bar(g.stone, [p[0], p[1], 53.8], [p[0], p[1], 56.65], 0.42) }
    g.dark.loft([R(detail ? 0.75 : 1.4, 53.8), R(detail ? 0.75 : 1.4, 56.65)])
    g.stone.loft([R(1.65, 56.6), R(1.7, 57.1), R(1.95, 57.5), R(1.95, 58)]); g.stone.cap(R(1.65, 56.6), false); g.stone.cap(R(1.95, 58), true)
  }

  // ================= the roof over the west stand
  {
    const tab = (t: Pt[]) => (y: number) => { for (let i = 0; i + 1 < t.length; i++) if (y <= t[i + 1][0] || i + 2 === t.length) return t[i][1] + ((t[i + 1][1] - t[i][1]) * (y - t[i][0])) / (t[i + 1][0] - t[i][0]); return 0 }
    const xw = tab([[-63, -92.7], [-30, -94.3], [0, -94.6], [20, -94], [45, -92.6], [66.5, -90.3]]), xe = tab([[-63, -52.2], [-20, -53], [0, -53], [40, -51.6], [66.5, -50.2]]), xg = tab([[-63, -84.4], [-40, -85.7], [-10, -86.4], [10, -86.2], [40, -84.3], [66.5, -82.3]])
    const Y0 = -63, Y1 = 66.5, N = detail ? 10 : 4, zt = (x: number) => 31.75 + ((x + 94) / 42) * 1.45
    const sec = (y: number): Pt[] => { const w = xw(y), e = xe(y); return [[w, zt(w)], [e, zt(e)], [e, zt(e) - 0.55], [(e + -71) / 2 + 2, 31.55], [-71, 30.6], [w, 30.95]] }
    // the ends run square to the girder, not to the map
    const ye = (y: number, x: number) => y + (x + 72) * (y > 0 ? -0.06 : 0.025) * Math.abs(y) / 66
    const HN: V3[] = [[0, 0, 1], [1, 0, 0], [0.1, 0, -1], [0.1, 0, -1], [0, 0, -1], [-1, 0, 0]]
    for (let i = 0; i < N; i++) {
      const ya = Y0 + ((Y1 - Y0) * i) / N, yb = Y0 + ((Y1 - Y0) * (i + 1)) / N, A = sec(ya), B = sec(yb)
      for (let k = 0; k < 6; k++) { const j = (k + 1) % 6; quad(k === 0 ? g.stone : g.white, [[A[k][0], ye(ya, A[k][0]), A[k][1]], [A[j][0], ye(ya, A[j][0]), A[j][1]], [B[j][0], ye(yb, B[j][0]), B[j][1]], [B[k][0], ye(yb, B[k][0]), B[k][1]]], HN[k]) }
    }
    for (const [y, k] of [[Y0, -1], [Y1, 1]]) { const S = sec(y); for (const t of triangulate(S)) g.white.tri(...(t.map((i): V3 => [S[i][0], ye(y, S[i][0]), S[i][1]]) as [V3, V3, V3]), undefined, undefined, undefined, [[0, k, 0], [0, k, 0], [0, k, 0]]) }
    // the box girder and the frames it carries
    const M = detail ? 22 : 6, hw = 1.4, zb = 32.45, zg = 37.35, ys = Array.from({ length: M }, (_, i) => Y0 + 0.7 + ((Y1 - Y0 - 1.4) * i) / (M - 1)), th = detail ? 0.45 : 0.7
    for (let i = 0; i < M; i++) {
      const y = ys[i], x = xg(y), e = xe(y), w = xw(y)
      if (detail) {
        bar(g.white, [w + 0.2, ye(y, w), zt(w) + 0.25], [e - 0.15, ye(y, e), zt(e) + 0.25], 0.3, 0.52)
        for (const s of [-1, 1]) bar(g.white, [x + s * hw, y, zb - 0.5], [x + s * hw, y, zg], 0.32, 0.32, false)
        bar(g.white, [x - hw, y, zg], [x + hw, y, zg], 0.28, 0.28, false)
      } else bar(g.white, [x, y, zb - 0.8], [x, y, zg], 2.6, 0.5)
      bar(g.white, [x + hw, y, zg], [x + 22.5, ye(y, x + 22.5), zt(x + 22.5) - 0.15], detail ? 0.3 : 0.45, detail ? 0.3 : 0.45, false); bar(g.white, [x - hw, y, zg - 0.1], [w + 0.6, y, zt(w) - 0.2], detail ? 0.3 : 0.45, detail ? 0.3 : 0.45, false)
      if (i + 1 < M) {
        // the chords run a little past the end frames, so that these end inside them
        const y2 = ys[i + 1], x2 = xg(y2), ya = y - (i ? 0 : 0.25), yb = y2 + (i === M - 2 ? 0.25 : 0)
        for (const s of [-1, 1]) { bar(g.white, [x + s * hw, ya, zg], [x2 + s * hw, yb, zg], th, th, !detail || i === 0 || i === M - 2); if (detail) { bar(g.white, [x + s * hw, ya, zb], [x2 + s * hw, yb, zb], 0.36, 0.36, i === 0 || i === M - 2); const u = i % 2 ? [zb, zg] : [zg, zb]; bar(g.white, [x + s * hw, y, u[0]], [x2 + s * hw, y2, u[1]], 0.26, 0.26, false) } else if (s > 0) { const u = i % 2 ? [zb - 0.6, zg] : [zg, zb - 0.6]; bar(g.white, [x, y, u[0]], [x2, y2, u[1]], 0.5, 0.5, false) } }
        if (detail) bar(g.white, [x + (i % 2 ? hw : -hw), y, zg], [x2 - (i % 2 ? hw : -hw), y2, zg], 0.22, 0.22, false)
      }
    }
    if (detail) { for (const f of [0.55]) { const X = (y: number) => xg(y) + 2 + (xe(y) - xg(y) - 2) * f; for (let i = 0; i < 6; i++) { const a = Y0 + 0.5 + ((Y1 - Y0 - 1) * i) / 6, b = Y0 + 0.5 + ((Y1 - Y0 - 1) * (i + 1)) / 6; bar(g.white, [X(a), a, zt(X(a)) + 0.16], [X(b), b, zt(X(b)) + 0.16], 0.24, 0.36, i === 0 || i === 5) } }
      // posts under the roof's back edge
      for (let i = 0; i < 12; i++) { const y = -50 + i * 9.3; bar(g.white, [xw(y) + 1.6, y, 26.15], [xw(y) + 1.6, y, 31.1], 0.35) } }
  }

  // ================= fixed things on the rim
  // two screens over the south rim, dark toward the field
  for (const [a, b, h, dk] of [[[-13.7, -134.6], [6.6, -135.3], 9.6, true], [[33, -129.9], [46.6, -126.2], 9.6, true]] as [Pt, Pt, number, boolean][]) {
    const f = frame(a, b), W = len2(sub2(b, a)), z1 = 35.2, z0 = z1 - h
    ledge(g.white, f, 0, W, -0.7, 0.7, z0, z1, 'tbek')
    if (dk) { ledge(g.dark, { o: b, t: [-f.t[0], -f.t[1]], n: [-f.n[0], -f.n[1]] }, 0.35, W - 0.35, 0.7, 0.78, z0 + 0.35, z1 - 0.35) }
    for (const s of detail ? [W * 0.22, W * 0.4, W * 0.6, W * 0.78] : [W * 0.3, W * 0.7]) for (const d of detail ? [-0.5, 0.5] : [0]) bar(g.white, at(f, s, d, 22), at(f, s, d, z0 + 0.05), detail ? 0.28 : 0.8)
    if (detail) for (const d of [-0.5, 0.5]) for (const [x, y] of [[0.22, 0.4], [0.6, 0.78]]) bar(g.white, at(f, W * x, d, 23.2), at(f, W * y, d, z0), 0.18)
  }
  // two platforms over the north rim
  for (const [a, b] of [[[-36.4, 128.9], [-49.8, 124.3]], [[49.6, 124.1], [36.4, 128.4]]] as [Pt, Pt][]) {
    const f = frame(b, a), W = len2(sub2(b, a))
    ledge(g.white, f, 0, W, -1.1, 1.1, 25.2, 25.8, 'tbek')
    for (const s of [0.36, 0.64]) bar(g.white, at(f, W * s, 0, 22.6), at(f, W * s, 0, 25.25), 0.9)
  }
  // the cauldron of 1992, a steel blade fixed to the north wall
  {
    const f = frame([27, 133], [17, 133.9]), s0 = 1.8, prof: [number, number, number][] = [[12.2, 0.5, 0.35], [13.6, 2.6, 0.8], [15.6, 3.9, 1.1], [18, 4.3, 1.15], [20.5, 3.8, 1.1], [23.5, 2.6, 1], [26.5, 1.7, 0.95], [31, 1.25, 0.9]]
    const lv = detail ? prof : prof.filter((_, i) => [0, 2, 4, 7].includes(i)), sc = lv.map(([z, d, w]): V3[] => [at(f, s0 - w / 2, 0.12, z), at(f, s0 + w / 2, 0.12, z), at(f, s0 + w * 0.3, 0.12 + d, z), at(f, s0 - w * 0.3, 0.12 + d, z)])
    for (let i = 0; i + 1 < sc.length; i++) hexa(g.white, sc[i], sc[i + 1], i === 0)
    const c = at(f, s0, 0.75, 0), n = detail ? 14 : 8, R = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((i * 2 * Math.PI) / n), c[1] + r * Math.sin((i * 2 * Math.PI) / n), z])
    for (const [x, y] of detail ? [[-0.28, -0.28], [0.28, -0.28], [0.28, 0.28], [-0.28, 0.28]] : [[0, 0]]) bar(g.white, [c[0] + x, c[1] + y, 30.9], [c[0] + x, c[1] + y, 31.9], detail ? 0.14 : 0.5)
    g.dark.loft([R(0.6, 31.8), R(1.7, 32.3), R(2.7, 33.3), R(2.75, 33.4), R(2.5, 33.35), R(0.9, 32.7)]); g.dark.cap(R(0.6, 31.8), false); g.dark.cap(R(0.9, 32.7), true)
  }
  if (detail) {
    // small light posts at the four corners, flagpoles along the rim
    for (const [x, y] of [[-78, 109.8], [80.95, 107], [-80.8, -107.3], [77.2, -109.8]]) { bar(g.white, [x, y, 22.6], [x, y, 26.3], 0.25); for (const z of [25.2, 26.1]) bar(g.lamp, [x - 0.8, y, z], [x + 0.8, y, z], 0.3) }
    const pole = (p: Pt) => { const t = [0, 1, 2].map((i): Pt => [p[0] + 0.1 * Math.cos(i * 2.094), p[1] + 0.1 * Math.sin(i * 2.094)]); g.white.loft([t.map((q) => V(q, 22.6)), t.map((q) => V(q, 31.2))]); g.white.cap(t.map((q) => V(q, 31.2)), true) }
    for (const l of [NWs, SO, NE]) { const o = offset(l, -1); for (let i = 0; i + 1 < l.length; i++) if (Math.abs(l[i][1]) > 110 && Math.abs(l[i + 1][1]) > 110) for (const f of [0.3, 0.7]) { const p = mix(o[i], o[i + 1], f); if ((p[1] < 0 && ((p[0] > -16 && p[0] < 9) || (p[0] > 30 && p[0] < 49))) || (p[1] > 0 && Math.abs(Math.abs(p[0]) - 43) < 9)) continue; pole(p) } }
  }
  return g
}
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]

function materials(g: G): { part: Part; material: MaterialSpec }[] {
  return [
    { part: g.stone, material: { ...PALETTE.stone } },
    { part: g.seat, material: finish('stadium-seats', 0xb4b9bd) },
    { part: g.yellow, material: finish('lluis-companys-yellow', 0xd8b765) },
    { part: g.dark, material: finish('lluis-companys-dark', 0x4a3432) },
    { part: g.white, material: PALETTE.trim },
    { part: g.win, material: PALETTE.window },
    { part: g.lamp, material: FLOODLIGHT },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = materials(build(detail)), ys = parts.flatMap(({ part }) => part.pos.filter((_, i) => i % 3 === 1))
    const low = ys.reduce((a, b) => Math.min(a, b), 9), top = ys.reduce((a, b) => Math.max(a, b), 0), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
    const glb = writeGlb('Estadi Olímpic Lluís Companys', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: BEARING, osm: 'relation/155422', height: Math.round(top * 10) / 10 })
    const out = `models/barcelona-olympic-stadium${detail ? '.detail' : ''}.glb`
    console.log(out, tris, 'triangles', glb.length, 'bytes', 'z', low.toFixed(2), top.toFixed(1), parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
    if (tris > (detail ? 40000 : 6000) || glb.length > (detail ? 1500000 : 250000)) console.error('OVER BUDGET')
    await Bun.write(new URL(`../${out}`, import.meta.url).pathname, glb)
  }
}
