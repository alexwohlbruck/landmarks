/**
 * Nissan Stadium, Nashville (NFL, Tennessee Titans; opened 1999 as Adelphia
 * Coliseum, later The Coliseum and LP Field) — procedural, CC0-1.0, no
 * textures.
 *   bun generators/nash-nissan-stadium.ts   (writes the model and its .detail.glb)
 *
 * STATE: as of February 2026, when open aerials show the 1999 stadium
 * complete beside the shell of its enclosed successor (OSM way/1293763784,
 * relation/19826044). The new building is separate: not drawn, not replaced.
 *
 * Map frame: x across the field (+x the east sideline), y along it (+y the
 * north end), z up, metres. Bearing 335 degrees. The four quarters mirror
 * about x = -2.4, y = 2.2 within a metre in the lidar, so one measured
 * quarter is drawn four times; facades, ramps, towers and boards differ.
 *
 * z = 0 is the field, 7.7 m below the street and the plazas. The map's own
 * terrain already holds that dig, so `elevation` is 0. Outer walls, columns
 * and towers run down to z = 0: their lowest 7-8 m lie under the ground.
 *
 * What makes it read as itself: two three-tier sideline stands of navy seats
 * with a red club tier, high and separate, over low open ends; red bent
 * lattice masts that reach over the rim; open concourses on tall columns;
 * switchback ramps with red edges at all four corners; a board on a white
 * steel frame at each end.
 *
 * MEASURED, USGS 3DEP lidar TN_DavidsonCo_1_2022 (0.5 m grid, heights above the field):
 * - lower bowl 1.3-7.5 m at the sides, 8.5 m at the ends; club tier
 *   14-19.1 m; upper deck 29.5-47.6 m, rail 50.4 m;
 * - wall of the upper concourse 32.7 m, corner blocks 35.2 m;
 * - masts: heads 55.6-61 m, 19.6 m long; elbow over the rim at 50.6 m;
 * - ramps: north pair 67 m long, 23-30.5 m in the top loop; south pair
 *   65 m, 27 degrees off the axis, to 31 m; loops 7.9 m apart;
 * - lift towers 38.3 m (north) and 38 m (south); boards to 36.4 m, crowns
 *   43.9 m; the south board's sign frame 35.8 m.
 * FROM PHOTOS: suites, the glass front with its red canopy, columns and
 * rakers, lattices, frames, stair mouths, portals, all lettering.
 * ESTIMATED: row and aisle counts are thinned out; the east front (taken
 * from the west one); openings in the corner walls; mast footings; the
 * ramps' inner lanes and landings below the top loop.
 *
 * LETTERING (detail model): "TITANS" in white seats of the east lower bowl,
 * traced from the NAIP aerial and still there in February 2026; "NISSAN
 * STADIUM" on louvres under the west rim and "HOME OF THE TENNESSEE TITANS"
 * on the west header (May 2022); "WELCOME TO NISSAN STADIUM" on the south
 * board's back and "NISSAN STADIUM" on the north crown (February 2026).
 * NOT DRAWN: advertising (boards, lift towers, portals, fascias), board
 * pictures, the field, goalposts, gates, tents and kiosks on the plazas.
 *
 * SOURCES
 * - OSM: relation/1762289, way/462229949, way/462229953 (ODbL).
 * - USGS 3DEP lidar TN_DavidsonCo_1_2022 and USGS NAIP orthophoto (public domain).
 * - Photos, Wikimedia Commons:
 *   Quintin Soloviev, CC BY 4.0, 2026-02-24, from the south above
 *     https://commons.wikimedia.org/wiki/File:Aerial_view_of_Nissan_Stadium_(Tennessee_Titans).jpg
 *     https://commons.wikimedia.org/wiki/File:Nissan_Stadium_wide_angle.jpg
 *   Antony-22, CC BY-SA 4.0, 2022-05-27, the west side across the river
 *     https://commons.wikimedia.org/wiki/File:Nissan_Stadium_2022.jpg
 *   Praneeth Thalla, CC0, 2024, from the south-west
 *     https://commons.wikimedia.org/wiki/File:Nissan_Stadium_(2024).jpg
 *   Walker Kinsler, CC BY-SA 4.0, 2025-11-30, inside, looking north
 *     https://commons.wikimedia.org/wiki/File:TitansVsJaguars2025.jpg
 *
 * NIGHT: the masts' lamps are `neon-floodlight`; suites and glass fronts are `window`.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { Pen, type Pt } from './lettering'

type XY = [number, number]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mixXY = (a: XY, b: XY, t: number): XY => [mix(a[0], b[0], t), mix(a[1], b[1], t)]
const dirXY = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }

// ---------------------------------------------------------------------------
// Plan. The four quarters mirror each other within a metre in the lidar, so
// one quarter is measured: u = distance from the long axis x = CX, v = from
// the cross axis y = CY. Each row below is one section line, sideline to end.
const CX = -2.4, CY = 2.2
/** Lower bowl: field wall, back row, height of the back row. */
const BOWL_LINES: [XY, XY, number][] = [
  [[41.3, 0], [66.9, 0], 7.5], [[41.3, 6.4], [66.9, 6.4], 7.5], [[41.3, 19.1], [66.9, 19.1], 7.5], [[41.3, 31.8], [66.9, 31.8], 7.5], [[41.3, 44.5], [66.9, 44.5], 7.5],
  [[40.2, 50.5], [66.3, 56.5], 7.5], [[37.6, 56.4], [63, 67.5], 7.5], [[31.5, 59.9], [54, 78.5], 7.7], [[27.5, 61.4], [42.7, 84.8], 8.1], [[22, 61.7], [32, 90.6], 8.5], [[11, 61.8], [15, 91], 8.5], [[0, 61.8], [0, 91], 8.5],
]
/** Club tier: front edge, back row. */
const CLUB_LINES: [XY, XY][] = [
  [[66.9, 0], [80.6, 0]], [[66.9, 6.4], [80.6, 6.4]], [[66.9, 19.1], [80.6, 19.1]], [[66.9, 31.8], [80.6, 31.8]], [[66.9, 44.5], [80.5, 44.5]],
  [[66.3, 56.5], [79.4, 57]], [[63.4, 66.5], [75.8, 68]], [[58, 75], [69, 80]], [[51, 80.5], [60.5, 90]], [[42.7, 84.8], [49, 97.3]],
]
/** Upper deck: front edge, rim, and the outer wall of the block below it. */
const DECK_LINES: [XY, XY, XY][] = [
  [[80.6, 0], [111.6, 0], [115, 0]], [[80.6, 6.4], [111.6, 7.5], [115, 7.5]], [[80.6, 19.1], [111.6, 21.5], [114.2, 21.5]], [[80.6, 31.8], [111.6, 35.5], [112.6, 36]], [[80.5, 44.5], [111.2, 50], [111.5, 50.2]],
  [[79.5, 56], [108.8, 67], [109, 67.2]], [[76.2, 67], [103.6, 81.8], [104.6, 82.4]], [[71, 77.5], [96.8, 93], [98.8, 94.4]], [[64.8, 86], [86.5, 105.5], [89, 107.8]], [[57.4, 93], [73.9, 116.8], [76.8, 120.9]],
]
const STREET = 7.7

// ---------------------------------------------------------------------------
// Capitals as centre lines in cap heights, after the signs' wide sans face.
let CURVE = 3
const CAPS: Record<string, [number, (p: Pen) => void]> = {
  A: [0.98, (p) => p.moveTo([0.04, 0]).lineTo([0.47, 0.96]).lineTo([0.9, 0]).moveTo([0.17, 0.28]).lineTo([0.77, 0.28])],
  C: [0.96, (p) => p.moveTo([0.84, 0.8]).cubicTo([0.55, 1.05], [0.08, 0.98], [0.08, 0.5], CURVE + 1).cubicTo([0.08, 0.02], [0.55, -0.05], [0.84, 0.2], CURVE + 1)],
  D: [0.98, (p) => p.moveTo([0.1, 0.5]).lineTo([0.1, 0.95]).lineTo([0.42, 0.95]).cubicTo([1.02, 0.95], [1.02, 0.05], [0.42, 0.05], CURVE + 2).lineTo([0.1, 0.05]).lineTo([0.1, 0.5])],
  E: [0.8, (p) => p.moveTo([0.7, 0.95]).lineTo([0.1, 0.95]).lineTo([0.1, 0.05]).lineTo([0.7, 0.05]).moveTo([0.1, 0.5]).lineTo([0.64, 0.5])],
  F: [0.76, (p) => p.moveTo([0.7, 0.95]).lineTo([0.1, 0.95]).lineTo([0.1, 0]).moveTo([0.1, 0.5]).lineTo([0.62, 0.5])],
  H: [0.96, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.8, 0]).lineTo([0.8, 1]).moveTo([0.1, 0.5]).lineTo([0.8, 0.5])],
  I: [0.36, (p) => p.moveTo([0.14, 0]).lineTo([0.14, 1])],
  L: [0.74, (p) => p.moveTo([0.1, 1]).lineTo([0.1, 0.05]).lineTo([0.66, 0.05])],
  M: [1.1, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.95]).lineTo([0.52, 0.3]).lineTo([0.94, 0.95]).lineTo([0.94, 0])],
  N: [1.02, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.95]).lineTo([0.86, 0.05]).lineTo([0.86, 1])],
  O: [1.04, (p) => p.moveTo([0.5, 0.95]).cubicTo([-0.08, 0.95], [-0.08, 0.05], [0.5, 0.05], CURVE + 1).cubicTo([1.08, 0.05], [1.08, 0.95], [0.5, 0.95], CURVE + 1)],
  S: [0.92, (p) => p.moveTo([0.8, 0.8]).cubicTo([0.6, 1], [0.08, 1.02], [0.1, 0.72], CURVE).cubicTo([0.12, 0.46], [0.84, 0.56], [0.82, 0.27], CURVE).cubicTo([0.8, -0.02], [0.28, 0], [0.08, 0.18], CURVE)],
  T: [0.86, (p) => p.moveTo([0.03, 0.95]).lineTo([0.81, 0.95]).moveTo([0.42, 0.95]).lineTo([0.42, 0])],
  U: [0.96, (p) => p.moveTo([0.1, 1]).lineTo([0.1, 0.36]).cubicTo([0.1, -0.06], [0.8, -0.06], [0.8, 0.36], CURVE + 1).lineTo([0.8, 1])],
  W: [1.3, (p) => p.moveTo([0.04, 1]).lineTo([0.34, 0.04]).lineTo([0.63, 0.96]).lineTo([0.92, 0.04]).lineTo([1.22, 1])],
  ' ': [0.42, () => {}],
}
function word(font: typeof CAPS, s: string, curve: number): { paths: Pt[][]; w: number } {
  const pen = new Pen(); let x = 0; CURVE = curve
  for (const c of s) { const g = new Pen(); font[c][1](g); pen.add(g, x); x += font[c][0] }
  return { paths: pen.paths, w: x }
}
/**
 * TITANS in white seats on the east lower bowl, as strokes traced from the
 * NAIP aerial: metres to the reader's right (south) from y = 27.6 and metres
 * outwards from x = 44, with half the stroke's weight.
 */
const TITANS: [number, Pt[]][] = [
  [1.15, [[6, 0.4], [6, 15]]], [1.1, [[0.7, 13], [1.3, 15.3], [10.8, 15.3], [11.4, 13]]],
  [0.95, [[13, 0.4], [13, 12]]], [0.8, [[11.5, 0.8], [14.6, 0.8]]], [0.8, [[11.9, 11.3], [14.2, 11.3]]],
  [0.95, [[18.9, 0.4], [18.9, 11]]], [0.9, [[15.4, 9.6], [15.9, 11], [22.2, 11], [22.8, 9.6]]],
  [0.95, [[25, 0.2], [25.2, 8.4], [26.5, 10.9], [29.2, 10.9], [30.6, 8.4], [30.8, 0.2]]], [0.8, [[25.2, 4.8], [30.6, 4.8]]],
  [0.95, [[33.6, 0.2], [33.6, 11]]], [1, [[33.9, 10.8], [39.4, 1]]], [0.95, [[39.7, 0.4], [39.7, 11.4]]],
  [1.15, [[49.4, 12.8], [49.2, 15.2], [43.6, 15.8], [42.6, 13], [44.5, 9.9], [48.2, 6], [48.6, 2.4], [46.8, 1], [43, 1], [41.8, 2.6], [41.8, 4.4]]],
]
const inTitans = (r: number, h: number) => TITANS.some(([w, L]) => L.some((a, i) => {
  if (!i) return false
  const p = L[i - 1], d: Pt = [a[0] - p[0], a[1] - p[1]], t = Math.max(0, Math.min(1, ((r - p[0]) * d[0] + (h - p[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2)))
  return Math.hypot(r - p[0] - d[0] * t, h - p[1] - d[1] * t) <= w
}))

// ---------------------------------------------------------------------------
export function build(detail: boolean) {
  // the low model leaves out section lines that stand in a straight row
  const D = detail, BOWL = D ? BOWL_LINES : BOWL_LINES.filter((_, i) => i < 1 || i > 3), CLUB = D ? CLUB_LINES : CLUB_LINES.filter((_, i) => i < 1 || i > 3), DECK = D ? DECK_LINES : DECK_LINES.filter((_, i) => i !== 1)
  const bo = D ? 0 : 3, ko = D ? 0 : 1
  const conc = new Part(), seat = new Part(), red = new Part(), win = new Part(), lamp = new Part(), white = new Part(), dark = new Part()
  let last = 0
  const tick = (n: string) => { const t = [conc, seat, red, win, white, dark].reduce((a, p) => a + p.triangles, 0); if (process.env.PROF) console.log(D ? 'det' : 'low', n, t - last); last = t }
  // Everything is emitted through m(): local [u, v, z] -> model; mx and my mirror a quarter about (cx, cy).
  let mx = 1, my = 1, cx = 0, cy = 0
  const m = ([u, v, z]: V3): V3 => [cx + mx * u, cy + my * v, z]
  const quarters = (f: (sx: number, sy: number) => void) => { cx = CX; cy = CY; for (const x of [1, -1]) for (const y of [1, -1]) { mx = x; my = y; f(x, y) } mx = my = 1; cx = cy = 0 }
  /** A convex polygon facing `hint` (local); ns are optional corner normals. */
  const face = (p: Part, P: V3[], hint: V3, ns?: V3[]) => {
    const n: V3 = [0, 0, 0]
    for (let i = 1; i < P.length - 1; i++) { const g = cross(sub(P[i], P[0]), sub(P[i + 1], P[0])); n[0] += g[0]; n[1] += g[1]; n[2] += g[2] }
    let o = P.map((_, i) => i)
    if (dot(n, hint) * mx * my < 0) o = o.reverse()
    const Q = o.map((i) => m(P[i])), N = ns && o.map((i) => unit([ns[i][0] * mx, ns[i][1] * my, ns[i][2]]))
    for (let i = 1; i < Q.length - 1; i++) {
      if (Math.hypot(...cross(sub(Q[i], Q[0]), sub(Q[i + 1], Q[0]))) < 1e-5) continue
      p.tri(Q[0], Q[i], Q[i + 1], undefined, undefined, undefined, N && [N[0], N[i], N[i + 1]])
    }
  }
  const solid = (p: Part, A: V3[], C: V3[], o: { a?: boolean; b?: boolean; pb?: Part; skip?: number[]; round?: boolean } = {}) => {
    const k = A.length, c: V3 = [0, 0, 0]
    for (const q of [...A, ...C]) for (let i = 0; i < 3; i++) c[i] += q[i] / (2 * k)
    const out = (P: V3[]): V3 => { const g: V3 = [0, 0, 0]; for (const q of P) for (let i = 0; i < 3; i++) g[i] += q[i] / P.length; return sub(g, c) }
    const ca = A.reduce((s, q) => [s[0] + q[0] / k, s[1] + q[1] / k, s[2] + q[2] / k] as V3, [0, 0, 0] as V3), cb = C.reduce((s, q) => [s[0] + q[0] / k, s[1] + q[1] / k, s[2] + q[2] / k] as V3, [0, 0, 0] as V3)
    // soft: small parts share one normal per corner, a rounded edge at half the vertices
    const ax = unit(sub(cb, ca)), cn = (q: V3, c0: V3, e: number): V3 => { const r = unit(sub(q, c0)); return [r[0] + ax[0] * e, r[1] + ax[1] * e, r[2] + ax[2] * e] }
    const ea = o.a === false ? 0 : -0.6, eb = o.b === false ? 0 : 0.6, S = o.round
    for (let i = 0; i < k; i++) if (!o.skip?.includes(i)) { const j = (i + 1) % k, P = [A[i], A[j], C[j], C[i]]; face(p, P, out(P), S ? [cn(A[i], ca, ea), cn(A[j], ca, ea), cn(C[j], cb, eb), cn(C[i], cb, eb)] : undefined) }
    if (o.a !== false) face(p, A, out(A), S ? A.map((q) => cn(q, ca, ea)) : undefined)
    if (o.b !== false) face(o.pb ?? p, C, out(C), S ? C.map((q) => cn(q, cb, eb)) : undefined)
  }
  const at = (r: XY[], z: number): V3[] => r.map(([x, y]) => [x, y, z])
  const prism = (p: Part, r: XY[], z0: number, z1: number, topPart: Part | null = p) => solid(p, at(r, z0), at(r, z1), { a: z0 > 0.01 && topPart !== null, b: topPart !== null, pb: topPart ?? p, round: r.length === 4 && (!D || (p !== conc && (p !== dark || z1 - z0 < 2.6))) && Math.max(Math.hypot(r[1][0] - r[0][0], r[1][1] - r[0][1]), Math.hypot(r[2][0] - r[1][0], r[2][1] - r[1][1])) < (D ? 16 : 24) && Math.min(Math.hypot(r[1][0] - r[0][0], r[1][1] - r[0][1]), Math.hypot(r[2][0] - r[1][0], r[2][1] - r[1][1])) < (D ? 1.3 : 4.5) })
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, topPart: Part | null = p) => prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, topPart)
  /** An upright box about c, half length hl along e, half depth hd. */
  const block = (p: Part, c: XY, e: XY, hl: number, hd: number, z0: number, z1: number, topPart: Part | null = p) =>
    prism(p, ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([i, j]) => [c[0] + e[0] * hl * i - e[1] * hd * j, c[1] + e[1] * hl * i + e[0] * hd * j] as XY), z0, z1, topPart)
  /** A square bar from a to b; thin bars get soft edges, and no ends where `caps` is false (they end inside something). */
  const bar = (p: Part, a: V3, b: V3, w: number, h = w, up: V3 = [0, 0, 1], caps = true) => {
    const d = unit(sub(b, a)); let r = cross(d, up); if (Math.hypot(...r) < 1e-3) r = cross(d, [0, 1, 0]); r = unit(r); const u = cross(r, d)
    const R = (q: V3): V3[] => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([i, j]) => [0, 1, 2].map((k) => q[k] + (i * w * r[k] + j * h * u[k]) / 2) as V3)
    solid(p, R(a), R(b), { a: caps, b: caps, round: Math.max(w, h) < (D ? 0.75 : 1.4) })
  }
  /** A thin three-sided lattice rod, open at its hidden ends. */
  const rod = (p: Part, a: V3, b: V3, w: number) => {
    const d = unit(sub(b, a)); let r = cross(d, [0, 0, 1]); if (Math.hypot(...r) < 1e-3) r = [1, 0, 0]; r = unit(r); const u = cross(r, d)
    const R = (q: V3): V3[] => [90, 210, 330].map((g) => { const c = Math.cos((g * Math.PI) / 180) * w * 0.62, s = Math.sin((g * Math.PI) / 180) * w * 0.62; return [0, 1, 2].map((k) => q[k] + c * r[k] + s * u[k]) as V3 })
    solid(p, R(a), R(b), { a: false, b: false, round: true })
  }
  type Z = number | number[]
  const zat = (z: Z, i: number) => (typeof z === 'number' ? z : z[i])
  /**
   * A closed band between an outer line O and an inner line I (same points),
   * from z0 to z1. Letters in `skip` leave out faces: o i t b, s and e for
   * the two ends. `paint` can give a face its own part.
   */
  const band = (p: Part, O: XY[], I: XY[], z0: Z, z1: Z, skip = '', paint: { o?: Part; i?: Part; t?: Part; b?: Part } = {}) => {
    const n = O.length, has = (k: string) => !skip.includes(k)
    const nr = (i: number): V3 => { const a = O[Math.max(0, i - 1)], b = O[Math.min(n - 1, i + 1)], q: XY = [b[1] - a[1], a[0] - b[0]], s = q[0] * (O[i][0] - I[i][0]) + q[1] * (O[i][1] - I[i][1]) < 0 ? -1 : 1; return unit([q[0] * s, q[1] * s, 0]) }
    const neg = (a: V3): V3 => [-a[0], -a[1], 0]
    for (let i = 0; i + 1 < n; i++) {
      const j = i + 1, a0 = zat(z0, i), a1 = zat(z0, j), b0 = zat(z1, i), b1 = zat(z1, j), h: V3 = [O[i][0] - I[i][0] + O[j][0] - I[j][0], O[i][1] - I[i][1] + O[j][1] - I[j][1], 0]
      const ni = nr(i), nj = nr(j), S = dot(ni, nj) > 0.8 ? [ni, nj, nj, ni] : undefined
      if (has('o')) face(paint.o ?? p, [[...O[i], a0], [...O[j], a1], [...O[j], b1], [...O[i], b0]], h, S)
      if (has('i')) face(paint.i ?? p, [[...I[i], a0], [...I[j], a1], [...I[j], b1], [...I[i], b0]], neg(h), S && (S.map(neg) as V3[]))
      if (has('t')) face(paint.t ?? p, [[...O[i], b0], [...O[j], b1], [...I[j], b1], [...I[i], b0]], [0, 0, 1])
      if (has('b')) face(paint.b ?? p, [[...O[i], a0], [...O[j], a1], [...I[j], a1], [...I[i], a0]], [0, 0, -1])
    }
    for (const [k, i, j] of [['s', 0, 1], ['e', n - 1, n - 2]] as [string, number, number][]) if (has(k)) face(p, [[...O[i], zat(z0, i)], [...I[i], zat(z0, i)], [...I[i], zat(z1, i)], [...O[i], zat(z1, i)]], [O[i][0] + I[i][0] - O[j][0] - I[j][0], O[i][1] + I[i][1] - O[j][1] - I[j][1], 0])
  }
  /** A wall along a line, w thick, from z0 up to z1 (per point). */
  const wall = (p: Part, L: XY[], w: number, z0: Z, z1: Z, skip = 'b') => {
    const e = L.map((_, i): XY => { const q = dirXY(L[Math.max(0, i - 1)], L[Math.min(L.length - 1, i + 1)]); return [-q[1], q[0]] })
    band(p, L.map((q, i) => [q[0] + (e[i][0] * w) / 2, q[1] + (e[i][1] * w) / 2] as XY), L.map((q, i) => [q[0] - (e[i][0] * w) / 2, q[1] - (e[i][1] * w) / 2] as XY), z0, z1, skip)
  }

  // Stepped rows between section lines. Row k: a riser at k/n of the line and
  // its tread; the first riser starts at zb.
  type Line = { a: XY; b: XY; zb: number; z0: number; z1: number }
  const rows = (L: Line[], n: number, paint: (cell: number, k: number) => Part | null, first: Part = conc) => {
    for (let c = 0; c + 1 < L.length; c++) {
      const A = L[c], C = L[c + 1], da = dirXY(A.b, A.a), dc = dirXY(C.b, C.a), na: V3 = [da[0], da[1], 0], nc: V3 = [dc[0], dc[1], 0]
      let open = true
      for (let k = 0; k < n; k++) {
        const p = paint(c, k); if (!p) { open = true; continue }
        const P = (S: Line, f: number, z: number): V3 => [...mixXY(S.a, S.b, f), z], zr = (S: Line, j: number) => mix(S.z0, S.z1, n > 1 ? j / (n - 1) : 0)
        const S0 = (S: Line) => S.zb, low = (S: Line) => (open ? S.zb : zr(S, k - 1))
        if (!D && n > 1) { // the low model draws each flight as a slope
          const zq = (S: Line, j: number) => mix(S.z0, S.z1, j / n)
          if (open) face(k === 0 ? first : dark, [P(A, k / n, S0(A)), P(C, k / n, S0(C)), P(C, k / n, zq(C, k)), P(A, k / n, zq(A, k))], [na[0] + nc[0], na[1] + nc[1], 0], [na, nc, nc, na])
          face(p, [P(A, k / n, zq(A, k)), P(C, k / n, zq(C, k)), P(C, (k + 1) / n, zq(C, k + 1)), P(A, (k + 1) / n, zq(A, k + 1))], [0, 0, 1])
          open = false; continue
        }
        face(k === 0 ? first : open ? dark : p, [P(A, k / n, low(A)), P(C, k / n, low(C)), P(C, k / n, zr(C, k)), P(A, k / n, zr(A, k))], [na[0] + nc[0], na[1] + nc[1], 0], [na, nc, nc, na])
        face(p, [P(A, k / n, zr(A, k)), P(C, k / n, zr(C, k)), P(C, (k + 1) / n, zr(C, k)), P(A, (k + 1) / n, zr(A, k))], [0, 0, 1])
        open = false
      }
    }
  }
  /** Split lines at the aisles: every inner line becomes two, 1.3 m apart. */
  const withAisles = (L: Line[], ends = [false, false], w = 1.3): { L: Line[]; aisle: boolean[]; sec: number[] } => {
    const o: Line[] = [], aisle: boolean[] = [], sec: number[] = []
    L.forEach((l, i) => {
      const e = dirXY(l.a, l.b), s: XY = [-e[1], e[0]], g = L[Math.min(L.length - 1, i + 1)], h = L[Math.max(0, i - 1)]
      const sg = (g.a[0] - h.a[0]) * s[0] + (g.a[1] - h.a[1]) * s[1] < 0 ? -1 : 1
      const mv = (d: number): Line => ({ ...l, a: [l.a[0] + s[0] * d * sg, l.a[1] + s[1] * d * sg], b: [l.b[0] + s[0] * d * sg, l.b[1] + s[1] * d * sg] })
      const plain = !D || (i === 0 && !ends[0]) || (i === L.length - 1 && !ends[1])
      if (plain) o.push(l); else { o.push(i === 0 ? l : mv(-w / 2), i === L.length - 1 ? l : mv(w / 2)); aisle.push(true); sec.push(-1) }
      if (i < L.length - 1) { aisle.push(false); sec.push(i) }
    })
    return { L: o, aisle, sec }
  }
  const lattice = (white: Part, a: V3, b: V3, wa: number, wb: number, out: V3, n: number, main = 0.32, thin = 0.24) => {
    const d = unit(sub(b, a)), r = unit(cross(d, out)), u = cross(r, d)
    const C = (t: number, k: number): V3 => { const w = mix(wa, wb, t) / 2, [i, j] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][k & 3]; return [0, 1, 2].map((q) => mix(a[q], b[q], t) + i * w * r[q] + j * w * u[q]) as V3 }
    if (!D) { solid(white, [0, 1, 2, 3].map((k) => { const p = C(0, k); return [0, 1, 2].map((q) => mix(a[q], p[q], 0.6)) as V3 }), [0, 1, 2, 3].map((k) => { const p = C(1, k); return [0, 1, 2].map((q) => mix(b[q], p[q], 0.6)) as V3 }), { round: true }); return }
    for (let k = 0; k < 4; k++) {
      bar(white, C(0, k), C(1, k), main, main, out)
      for (let i = 0; i < n; i++) rod(white, C(i / n, i % 2 ? k + 1 : k), C((i + 1) / n, i % 2 ? k : k + 1), thin)
    }
  }
  /** A stair mouth: a dark opening between concrete cheeks, set over the first rows of a flight. */
  const mouth = (l: Line, n: number, k: number, w: number) => {
    const e = dirXY(l.a, l.b), s: XY = [-e[1], e[0]], len = Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]), d1 = (len * k) / n
    const P = (d: number, x: number): XY => [l.a[0] + e[0] * d + s[0] * x, l.a[1] + e[1] * d + s[1] * x], zt = mix(l.z0, l.z1, k / (n - 1)) + 0.5, zl = l.zb - 0.05
    for (const x of [-w / 2, w / 2]) wall(conc, [P(-0.4, x), P(d1 + 0.39, x)], 0.3, zl, zt)
    wall(conc, [P(d1 + 0.25, -w / 2 + 0.1), P(d1 + 0.25, w / 2 - 0.1)], 0.3, zl + 0.5, zt - 0.02, 'bse')
    band(dark, [P(-0.12, -w / 2 + 0.1), P(-0.12, w / 2 - 0.1)], [P(d1 + 0.12, -w / 2 + 0.1), P(d1 + 0.12, w / 2 - 0.1)], zl, zt - 0.62, 'bise')
  }
  const off = (L: [XY, XY][], d: number): XY[] => L.map(([a, b]) => { const e = dirXY(a, b); return [a[0] + e[0] * d, a[1] + e[1] * d] })

  tick('start')
  // The lower bowl: one flight from the field wall to the street.
  const nB = D ? 8 : 2, nL = 16, zB = 1.3
  quarters((sx, sy) => {
    // (the terrain has a pit at the north-west tunnel's mouth: that foot starts higher, or the map would set the model down in it)
    const foot = (i: number) => (sx < 0 && sy > 0 && i + bo === 7 ? 0.3 : 0), L = BOWL.map(([a, b, z], i): Line => ({ a, b, zb: foot(i), z0: zB, z1: z }))
    const letters = D && sx > 0, from = letters ? 3 : 0
    const W = withAisles(L.slice(from), [letters, true])
    // the north corners have tunnels to the field between their fifth and sixth section lines
    const hole = (c: number, k: number) => sy > 0 && W.sec[c] === 6 - bo - from && (k + 0.5) / nB < (sx > 0 ? 0.26 : 0.5)
    if (D) W.sec.forEach((_, i) => { if (W.aisle[i]) W.sec[i] = -1 })
    rows(W.L, nB, (c, k) => (W.aisle[c] && D ? conc : hole(c, k) ? null : seat))
    if (sy > 0) {
      const f = D ? (sx > 0 ? 0.25 : 0.5) : 0.5
      for (const [i, j] of [[6, 7], [7, 6]]) {
        const l = L[i - bo], g = L[j - bo], t = dirXY(l.a, l.b), o = (q: number): XY => { const p = mixXY(l.a, l.b, q), r = mixXY(g.a, g.b, q), k = (r[0] - p[0]) * -t[1] + (r[1] - p[1]) * t[0] < 0 ? -1 : 1, d = D ? 0.76 : 0; return [p[0] - t[1] * k * d, p[1] + t[0] * k * d] }
        wall(conc, [o(-0.012), o(f + 0.03)], 0.4, foot(i - bo), [zB + 0.9, mix(zB, l.z1, f) + 1.1])
      }
    }
    // the closed back below the last row, in the detail with a kerb over its edge
    for (let i = 0; i + 1 < BOWL.length; i++) {
      const [a, b, z] = BOWL[i], [c, d, y] = BOWL[i + 1], e = dirXY(a, b), n: V3 = [e[0], e[1], 0], h = D ? 0.2 : 0, o = D ? 1.014 : 1
      const P = (f: number, z0: number): V3 => [...mixXY(a, b, f), z0], Q = (f: number, z0: number): V3 => [...mixXY(c, d, f), z0]
      face(conc, [P(o, 0), Q(o, 0), Q(o, y + h), P(o, z + h)], n)
      if (D) { face(conc, [P(o, z + h), Q(o, y + h), Q(0.975, y + h), P(0.975, z + h)], [0, 0, 1]); face(conc, [P(0.975, z - 0.1), Q(0.975, y - 0.1), Q(0.975, y + h), P(0.975, z + h)], [-e[0], -e[1], 0]) }
    }
    // the rail along the back of the end stands, over the plaza
    const R = BOWL.slice(8 - bo).map(([a, b]): XY => { const e = dirXY(a, b); return [b[0] + e[0] * 0.2, b[1] + e[1] * 0.2] })
    wall(conc, R, 0.4, 0, [9, 9.4, 9.4, 9.4], 'be')
  })
  if (D) { // TITANS, in finer rows on the straight of the east side
    const y0 = CY - 31.8, y1 = CY + 31.8, x = (k: number) => CX + 41.3 + (25.6 * k) / nL, z = (k: number) => (k < 0 ? 0 : zB + ((7.5 - zB) * k) / (nL - 1))
    for (let k = 0; k < nL; k++) {
      const xm = (x(k) + x(k + 1)) / 2, paint = (y: number) => (inTitans(27.6 - y, xm - 44) ? white : [-31.8, -19.1, -6.4, 6.4, 19.1, 31.8].some((a) => Math.abs(y - CY - a) < 0.65) ? conc : seat)
      const st = 0.15, n = Math.round((y1 - y0) / st)
      for (let i = 0; i < n;) {
        const p = paint(y0 + (i + 0.5) * st); let j = i + 1; while (j < n && paint(y0 + (j + 0.5) * st) === p) j++
        const a = y0 + i * st, b = j === n ? y1 : y0 + j * st
        face(k ? p : conc, [[x(k), a, z(k - 1)], [x(k), b, z(k - 1)], [x(k), b, z(k)], [x(k), a, z(k)]], [-1, 0, 0])
        face(p, [[x(k), a, z(k)], [x(k), b, z(k)], [x(k + 1), b, z(k)], [x(k + 1), a, z(k)]], [0, 0, 1])
        i = j
      }
    }
    // the sides of the steps, where these rows meet the coarser ones
    for (const [y, o] of [[y0, -1], [y1, 1]]) for (const [n, f] of [[nL, o], [nB, -o]]) for (let k = 0; k < n; k++) {
      const a = CX + 41.3 + (25.6 * k) / n, b = CX + 41.3 + (25.6 * (k + 1)) / n, t = mix(zB, 7.5, k / (n - 1)), u = Math.max(0, t - 0.95)
      face(conc, [[a, y, u], [b, y, u], [b, y, t], [a, y, t]], [0, f, 0])
    }
  }

  tick('bowl')
  quarters((_, sy) => {
    // The club tier: red seats over a dark recess.
    const nC = D ? 7 : 2, C = CLUB.map(([a, b]): Line => ({ a, b, zb: 13.6, z0: 14.2, z1: 19.1 })), W = withAisles(C, [false, true])
    rows(W.L, nC, (c) => (D && W.aisle[c] ? conc : red))
    const F = CLUB.map(([a]) => a), Fi = off(CLUB, 0.2), F0 = off(CLUB, -0.4)
    band(dark, F0, Fi, 12.4, 14.9, 'e', { t: conc, i: conc })
    // underside, and the walkway between the last row and the suites
    const ids = DECK_LINES.map((_, i) => i).filter((i) => D || i !== 1), wk = (i: number) => mixXY(DECK_LINES[i][0], DECK_LINES[i][1], 0.036)
    for (let q = 0; q + 1 < ids.length; q++) {
      const i = ids[q], j = ids[q + 1], [f, b] = CLUB_LINES[i], [g, c] = CLUB_LINES[j]
      face(conc, [[...f, 12.4], [...g, 12.4], [...c, 17.2], [...b, 17.2]], [0, 0, -1]); face(conc, [[...b, 17.2], [...c, 17.2], [...wk(j), 17.2], [...wk(i), 17.2]], [0, 0, -1])
      if (D) { const e = dirXY(f, b); face(conc, [[...mixXY(f, b, 0.978), 18.9], [...mixXY(g, c, 0.978), 18.9], [...mixXY(g, c, 0.978), 19.09], [...mixXY(f, b, 0.978), 19.09]], [e[0], e[1], 0]) }
      face(conc, [[...mixXY(f, b, 0.975), 18.95], [...mixXY(g, c, 0.975), 18.95], [...wk(j), 19.35], [...wk(i), 19.35]], [0, 0, 1])
    }
    { const b = CLUB_LINES[9][1], w = wk(9); face(conc, [[...b, 17.2], [...w, 17.2], [...w, 19.35], [...b, 19.1]], [0.37, 0.93, 0]) }
    // its end: a navy plate under the rail, and the landing on columns behind the last rows
    const a = CLUB[9 - bo][0], b = CLUB[9 - bo][1], e = dirXY(a, b), g: XY = [e[1], -e[0]], sg = -1
    const P = (d: number, w: number): XY => [a[0] + e[0] * d - g[0] * w * sg * -1, a[1] + e[1] * d - g[1] * w * sg * -1]
    band(seat, [P(-0.5, 0.45), P(14, 0.45), P(20.9, 0.45)], [P(-0.5, -0.02), P(14, -0.02), P(20.9, -0.02)], [12.2, 16.9, 17.6], [15, 20.2, 20.2])
    prism(conc, [P(13.6, -0.3), P(20.9, 0), [60.6, 100.2], [57.6, 92.9]], 18.2, 19.4)
    for (const p of [P(8, 0.9), P(19.6, 1.1), [59, 99] as XY]) block(conc, p, e, 0.45, 0.45, 0, p[0] > 50 ? 18.3 : 15.4)

    tick('club')
    // The upper deck: a short front flight, a cross aisle with stair mouths, the main flight up to the rim.
    const at2 = (k: number, f: number): XY => mixXY(DECK[k][0], DECK[k][1], f), K = DECK.length - 1, ks = DECK.map((_, k) => k), li = (f: number) => ks.map((k) => at2(k, f))
    const zs = (f: number) => mix(27.6, 45.6, (f - 0.012) / 0.973) // the underside
    const L1 = ks.map((k): Line => ({ a: at2(k, 0.012), b: at2(k, 0.16), zb: 29, z0: D ? 29.6 : 30.6, z1: 31.2 })), L2 = ks.map((k): Line => ({ a: at2(k, 0.21), b: at2(k, 0.985), zb: 31.7, z0: 33.3, z1: 47.6 }))
    const W1 = withAisles(L1), W2 = withAisles(L2), n2 = D ? 9 : 2
    rows(W1.L, D ? 3 : 1, (c) => (D && W1.aisle[c] ? conc : seat))
    rows(ks.map((k): Line => ({ a: at2(k, 0.152), b: at2(k, 0.216), zb: D ? 31.2 : 30.6, z0: 31.7, z1: 31.7 })), 1, () => conc)
    rows(W2.L, n2, (c) => (D && W2.aisle[c] ? conc : seat))
    if (D) for (let k = 1; k < K; k++) mouth(L2[k], 9, 1, 2.6)
    band(dark, off(DECK.map(([p, q]): [XY, XY] => [p, q]), -0.05), li(0.018), 27.5, 29.95, 'e', { t: conc, i: conc })
    for (let k = 0; k < K; k++) face(dark, [[...at2(k, 0.012), zs(0.012)], [...at2(k + 1, 0.012), zs(0.012)], [...at2(k + 1, 0.985), 45.6], [...at2(k, 0.985), 45.6]], [0, 0, -1])
    // the rim: concrete edge and red rail
    band(conc, li(1), li(0.978), 45.4, 48.3, D ? 'e' : 'et')
    if (D) {
      band(red, li(1), li(0.994), 48.3, 49, 'b'); band(red, li(1.002), li(0.996), 50.2, 50.42)
      for (let k = 0; k <= K; k++) for (const h of k < K ? [0, 1 / 3, 2 / 3] : [0]) if (k || h) rod(red, [...mixXY(at2(k, 0.999), at2(Math.min(K, k + 1), 0.999), h), 48.9], [...mixXY(at2(k, 0.999), at2(Math.min(K, k + 1), 0.999), h), 50.3], 0.16)
    } else band(red, li(1), li(0.978), 48.3, 50.3, 'b')
    // the deck's end: a navy plate that follows the rows
    { const p = at2(K, 0), q = at2(K, 1), d = dirXY(p, q), o: XY = [-d[1], d[0]], fs = [-0.006, 0.17, 0.21, 0.985, 1.006], Q = (w: number) => fs.map((f): XY => { const c = at2(K, f); return [c[0] + o[0] * w, c[1] + o[1] * w] })
      band(seat, Q(0.5), Q(-0.04), fs.map((f) => zs(Math.max(0.012, f)) - 0.9), [30.6, 32.9, 34.7, 49.4, 49.4]) }

    tick('deck')
    // Suites behind the club tier, then the concrete block under the deck: its floor is the open upper concourse.
    const wallIn = li(0.036), G = li(0.22), O = DECK.map(([, , w]) => w)
    for (const [p, z0, z1] of (D ? [[dark, 0, 19.1], [conc, 19.1, 20.2], [win, 20.2, 23.3], [conc, 23.3, 24.3], [win, 24.3, 27.2], [conc, 27.2, 28.3]] : [[conc, 0, 20.2], [win, 20.2, 27.2], [conc, 27.2, 28.3]]) as [Part, number, number][]) band(p, G, wallIn, z0, z1, 'otbse')
    if (D) for (let k = 0; k < K; k++) for (const h of [0.02, 0.51]) { const p = mixXY(mixXY(DECK[k][0], DECK[k][1], 0.034), mixXY(DECK[k + 1][0], DECK[k + 1][1], 0.034), h), e = dirXY(DECK[k][0], DECK[k][1]); for (const [z0, z1] of [[20.1, 23.4], [24.2, 27.3]]) block(white, p, e, 0.12, h < 0.1 ? 0.28 : 0.1, z0, z1) }
    const N = sy > 0, header = (N ? 4 : 2) - ko, glass = (N ? 5 : 3) - ko // where the glass front ends, north and south of the middle
    const cell = (k0: number, k1: number, Z: [Part, number, number][]) => { for (const [p, z0, z1] of Z) band(p, O.slice(k0, k1 + 1), G.slice(k0, k1 + 1), z0, z1, 'itbse') }
    cell(0, header, [[dark, 0, 16.2], [win, 16.2, 29.6], [conc, 29.6, 31.5]])
    cell(header, glass, [[conc, 0, 8.6], [win, 8.6, 29.6], [conc, 29.6, 31.5]])
    if (N) cell(glass, K, [[conc, 0, 31.5]])
    else { cell(glass, glass + 1, [[conc, 0, 31.5]]); cell(glass + 1, K - 1, [[conc, 0, 14], [dark, 14, 16], [conc, 16, 20], [dark, 20, 22], [conc, 22, 25.4], [dark, 25.4, 29], [conc, 29, 31.5]]); cell(K - 1, K, [[conc, 0, 31.5]]) }
    band(conc, O, G, 31, 31.5, 'oibse')
    const shift = (k0: number, k1: number, d: number) => { const s = O.slice(k0, k1 + 1), n = s.map((_, i): XY => { if (!i && !k0) return [1, 0]; const q = dirXY(s[Math.max(0, i - 1)], s[Math.min(s.length - 1, i + 1)]); return [q[1], -q[0]] }); return s.map((p, i): XY => [p[0] + n[i][0] * d, p[1] + n[i][1] * d]) }
    // parapet, white header with the red canopy under the glass, red piers
    band(conc, shift(0, glass, 0.02), shift(0, glass, -0.45), 31.4, 32.7, 's')
    band(conc, shift(glass, K, 0.02), shift(glass, K, -0.45), 31.4, 35.2, '')
    band(white, shift(0, header, 0.7), shift(0, header, -0.1), 29.5, 32.8, 's')
    band(red, shift(0, header, 1.8), shift(0, header, -0.1), 16, 18.9, 's')
    const post = (k0: number, k1: number, step: number, f: (p: XY, e: XY) => void) => { for (let k = k0; k < k1; k++) { const n = Math.max(1, Math.round(Math.hypot(O[k + 1][0] - O[k][0], O[k + 1][1] - O[k][1]) / step)); for (let i = 0; i < n; i++) f(mixXY(O[k], O[k + 1], (i + 0.5) / n), dirXY(O[k], O[k + 1])) } }
    post(0, header, 18, (p, e) => block(red, [p[0] + e[1] * 1, p[1] - e[0] * 1], e, 0.6, 0.6, 0, 16.1))
    if (D) {
      post(0, header, 3, (p, e) => block(white, p, e, 0.09, 0.14, 18.8, 29.6)); post(header, glass, 3, (p, e) => block(white, p, e, 0.09, 0.14, 8.6, 29.6))
      for (const z of [21, 23.1, 25.2, 27.3]) band(white, shift(0, glass, 0.12), shift(0, glass, -0.05), z - 0.08, z + 0.08, 'is')
      for (const z of [11, 13.5, 16, 18.6]) band(white, shift(header, glass, 0.12), shift(header, glass, -0.05), z - 0.08, z + 0.08, 'i')
    }
    // the low roofs behind the parapet at the corners
    { const s = [K - 2, K - 1, K]; band(conc, s.map((k) => shift(K - 2, K, -0.4)[k - K + 2]), s.map((k) => at2(k, 0.84)), 31.4, 34.9, 'b', { t: dark }) }
    // the block's end wall: a passage at street level, glass above
    { const p = wallIn[K], q = O[K], d = dirXY(p, q), o: XY = [-d[1], d[0]], Lw = Math.hypot(q[0] - p[0], q[1] - p[1]), at3 = (s: number, w: number): XY => [p[0] + d[0] * s + o[0] * w, p[1] + d[1] * s + o[1] * w]
      face(conc, [[...p, 0], [...q, 0], [...q, 31.5], [...G[K], 31.5], [...p, 28.2]], [o[0], o[1], 0])
      block(dark, at3(Lw * 0.42, 0), d, Lw * 0.34, 0.1, STREET, 14.6)
      for (const z of [17.6, 21.6, 25.6]) { block(win, at3(Lw * 0.3, 0), d, Lw * 0.24, 0.1, z, z + 2.3); if (D) for (let i = 0; i <= 4; i++) block(conc, at3(Lw * (0.06 + 0.12 * i), 0), d, 0.14, 0.2, z - 0.1, z + 2.4) } }

    tick('block')
    // Columns on the upper concourse and the rakers they carry.
    for (let k = 0; k <= K; k++) for (const h of k < K && D ? [0, 0.5] : [0]) {
      if (!k && !h && !N) continue
      const k2 = Math.min(K, k + 1), p = mixXY(DECK[k][0], DECK[k2][0], h), r = mixXY(DECK[k][1], DECK[k2][1], h), e = dirXY(p, r), Lr = Math.hypot(r[0] - p[0], r[1] - p[1]), w = k === K ? -0.45 : 0
      const c = (d: number, s = 0): XY => [p[0] + e[0] * d - e[1] * (s + w), p[1] + e[1] * d + e[0] * (s + w)]
      block(conc, c(Lr - 4.2), e, 0.7, 0.45, 31.3, zs(1 - 4.2 / Lr) + 0.1)
      if (D) band(conc, [c(Lr * 0.2, 0.32), c(Lr - 0.3, 0.32)], [c(Lr * 0.2, -0.32), c(Lr - 0.3, -0.32)], [zs(0.2) - 1, zs(0.985) - 1.3], [zs(0.2) + 0.1, zs(0.985) + 0.1], 's')
    }
    if (D) band(conc, li(0.9), li(0.88), zs(0.89) - 1.6, zs(0.89) - 0.3)
    // lamp poles along the rim
    if (D) for (const [k, h] of [[1, 0.3], [6, 0.1]]) { const p = mixXY(at2(k, 1.006), at2(k + 1, 1.006), h), e = dirXY(DECK[k][0], DECK[k][1]); bar(white, [...p, 46.2], [...p, 53.4], 0.28); block(white, [p[0] - e[0] * 0.5, p[1] - e[1] * 0.5], e, 0.8, 0.4, 53.2, 53.7) }
  })
  tick('frame')
  // Light masts: bent lattice legs from the concourse roof round the rim, and a lattice head over the seats.
  quarters(() => {
    const mast = (c: XY, n: XY, foot: number, zf: number, elbow: number, half: number, splay: number) => {
      const e: XY = [-n[1], n[0]], P = (s: number, d: number, z: number): V3 => [c[0] + e[0] * s + n[0] * d, c[1] + e[1] * s + n[1] * d, z], N3: V3 = [n[0], n[1], 0]
      for (const s of [-1, 1]) {
        lattice(red, P(s * splay, foot, zf), P(s * half, elbow, 50.6), 2.3, 2.1, N3, 4, 0.42, 0.24)
        lattice(red, P(s * half, elbow, 50.6), P(s * half, 2.4, 59.4), 2.1, 2.3, N3, 3, 0.42, 0.24)
      }
      if (D) {
        for (const [d, z] of [[elbow, 50.6], [elbow - 2.4, 54.2]]) bar(red, P(-half, d, z), P(half, d, z), 0.5)
        bar(red, P(-half, elbow, 50.8), P(0, elbow - 2.4, 54.1), 0.34); bar(red, P(0, elbow - 2.4, 54.1), P(half, elbow, 50.8), 0.34)
      } else bar(red, P(-half, elbow - 1.6, 53), P(half, elbow - 1.6, 53), 0.9)
      // the head: 19.6 m long, its lamps in two rows towards the pitch
      if (D) {
        const Q = (s: number, k: number): V3 => P(s, [-2.6, 2.6, 3, -3.2][k], [55.6, 55.6, 60.9, 60.9][k]), xs = [-9.8, -4.9, 0, 4.9, 9.8]
        for (let k = 0; k < 4; k++) bar(red, Q(-9.8, k), Q(9.8, k), 0.42)
        xs.forEach((s, i) => { for (let k = 0; k < 4; k++) { rod(red, Q(s, k), Q(s, (k + 1) % 4), 0.3); if (i) rod(red, Q(xs[i - 1], (i + k) % 2 ? k : (k + 1) % 4), Q(s, (i + k) % 2 ? (k + 1) % 4 : k), 0.24) } })
        for (const z of [56.9, 58.9]) { bar(red, P(-9.6, -2.9, z - 0.8), P(9.6, -2.9, z - 0.8), 0.24); for (let i = 0; i < 7; i++) block(lamp, [c[0] + e[0] * (-8.4 + i * 2.8) - n[0] * 3.3, c[1] + e[1] * (-8.4 + i * 2.8) - n[1] * 3.3], e, 0.85, 0.35, z - 0.7, z + 0.7) }
      } else { block(red, c, e, 9.8, 2.7, 55.6, 61); block(lamp, [c[0] - n[0] * 2.9, c[1] - n[1] * 2.9], e, 9, 0.4, 56.2, 59.9) }
    }
    mast([107.2, 32.3], [1, 0], 4.3, 31.4, 8.2, 6.4, 6.4)
    mast([86.9, 97.3], [0.755, 0.656], 5.6, 34.8, 9.6, 6.6, 8)
  })

  // the camera box in the middle of the west rim
  if (D) box(conc, -114.6, -110.6, -3.2, 3.2, 47, 51)
  tick('masts')
  // Corner ramps: three loops of two lanes, down 7.9 m a loop, on slim columns; red edges.
  quarters((_, sy) => {
    const [O, d, q, L, zt]: [XY, XY, XY, number, number] = sy > 0 ? [[114.6, 78], [0, 1], [-1, 0], 67, 30.5] : [[115.6, 74.2], [-0.459, 0.888], [-0.888, -0.459], 65, 31]
    const P = (s: number, w: number): XY => [O[0] + d[0] * s + q[0] * w, O[1] + d[1] * s + q[1] * w], T = 6.2
    const slab = (s0: number, s1: number, w0: number, w1: number, a: number, b: number, edge: number[]) => { // edge: outer sides to paint and rail
      let cut = false
      if (Math.min(a, b) < 8.2) { const f = (a - 8.2) / (a - b); if (a < b) return; s1 = mix(s0, s1, f); b = 8.2; cut = true }
      const R = (h: number): V3[] => [[...P(s0, w0), a + h], [...P(s1, w0), b + h], [...P(s1, w1), b + h], [...P(s0, w1), a + h]]
      if (!D) { const A = R(-0.6), B = R(0.1); face(dark, B, [0, 0, 1]); face(dark, A, [0, 0, -1]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, side = i === 0 ? edge.includes(w0) : i === 2 ? edge.includes(w1) : s1 - s0 < 7 && (i === 3 ? s0 < 1 : s0 > 7); if (side) face(red, [A[i], A[j], B[j], B[i]], i === 0 ? [-q[0], -q[1], 0] : i === 2 ? [q[0], q[1], 0] : i === 1 ? [d[0], d[1], 0] : [-d[0], -d[1], 0]); else if (s1 - s0 < 7 || i % 2 === 0 || (cut && i === 1)) face(dark, [A[i], A[j], B[j], B[i]], i === 0 ? [-q[0], -q[1], 0] : i === 2 ? [q[0], q[1], 0] : i === 1 ? [d[0], d[1], 0] : [-d[0], -d[1], 0]) } return }
      solid(dark, R(-0.45), R(0))
      for (const w of edge) {
        const o = w === w0 ? -1 : 1, A = P(s0, w + o * 0.02), B2 = P(s1, w + o * 0.02), A1 = P(s0, w + o * 0.2), B1 = P(s1, w + o * 0.2)
        band(red, [A1, B1], [A, B2], [a - 0.55, b - 0.55], [a + 0.12, b + 0.12])
        if (D) { rod(conc, [...P(s0, w), a + 1.15], [...P(s1, w), b + 1.15], 0.15); const n = Math.max(1, Math.round((s1 - s0) / 16)); for (let i = 0; i <= n; i++) rod(conc, [...P(mix(s0, s1, i / n), w), mix(a, b, i / n) - 0.05], [...P(mix(s0, s1, i / n), w), mix(a, b, i / n) + 1.15], 0.13) }
      }
    }
    const a0 = -T / 2, a1 = T / 2, b0 = T / 2 + 0.5, b1 = 1.5 * T + 0.5
    for (let i = 0; i < 3; i++) {
      const a = zt - i * 7.9
      slab(6, L - 6, a0, a1, a - 3.8, a, [a0])
      slab(6, L - 6, b0, b1, a - 3.8, a - 7.9, [b1])
      slab(0, 6, a0, b1, a - 3.8, a - 3.8, [a0, b1]) // landing at the near end
      slab(L - 6, L, a0, b1, a, a, i ? [a0, b1] : [a0])
      if (D) { bar(red, [...P(-0.12, a0), a - 4.02], [...P(-0.12, b1), a - 4.02], 0.2, 0.66); bar(red, [...P(L + 0.12, a0), a - 0.22], [...P(L + 0.12, b1), a - 0.22], 0.2, 0.66) }
    }
    const n = D ? 6 : 2
    for (let i = 0; i <= n; i++) { const s = mix(2, L - 2, i / n), z = s < 6 ? zt - 3.8 : s > L - 6 ? zt : mix(zt - 3.8, zt, (s - 6) / (L - 12)); for (const [w, zz] of [[a0 + 0.5, z], [b1 - 0.5, s < 6 ? z : s > L - 6 ? zt : mix(zt - 3.8, zt - 7.9, (s - 6) / (L - 12))]]) block(conc, P(s, w), d, 0.3, 0.3, 0, zz - 0.3) }
    // the way in to the upper concourse
    if (sy > 0) prism(dark, [[105.2, 130], [105.2, 117.5], [93.5, 101.5], [87.5, 108.5]], 30.4, 31.4)
    else prism(dark, [[80.2, 122.3], [77.5, 127.6], [71, 121.5], [71.5, 113.5], [79.5, 115]], 30.4, 31.4)
    if (sy > 0) { // the lift and stair tower at the ramp's foot, where the glass front ends
      box(conc, 104, 112.2, 64, 77.4, 0, 38.3); box(conc, 112.1, 119, 64, 77.4, 0, 27.4); box(conc, 112.1, 119, 64, 67.6, 27.3, 31.5)
      if (D) { box(dark, 111, 112.35, 68.5, 73, 27.5, 30.4); box(conc, 104.6, 111.6, 64.6, 76.8, 38.2, 38.9); for (const z of [12.5, 17.5, 22.5]) box(dark, 118, 119.12, 69.5, 74.5, z, z + 2.6) }
    } else { // the free-standing lift tower beside the deck's end, glass landings on both sides
      const c: XY = [62.9, 113.2], e: XY = [0.894, -0.447], f: XY = [0.447, 0.894]
      block(white, c, e, 2.6, 3.4, 0, 37.5); block(conc, c, e, 2.8, 3.6, 37.4, 38)
      for (const s of [-1, 1]) { const w: XY = [c[0] + e[0] * 4.3 * s, c[1] + e[1] * 4.3 * s]; block(conc, w, e, 1.9, 3.2, 30.8, 31.5); block(win, w, e, 1.9, 3, 35.2, 35.5); if (D) for (const g of [-2.8, 2.8]) block(conc, [w[0] + e[0] * 1.6 * s + f[0] * g, w[1] + e[1] * 1.6 * s + f[1] * g], e, 0.12, 0.12, 31.4, 35.3) }
      prism(conc, [[c[0] + f[0] * 2 + e[0] * 5, c[1] + f[1] * 2 + e[1] * 5], [c[0] - f[0] * 2 + e[0] * 5, c[1] - f[1] * 2 + e[1] * 5], [70.4, 112.4], [72.4, 115.4]], 30.7, 31.45)
    }
  })

  tick('ramps')
  // End boards: a grey clad box on a steel frame, a crown box, the kiosks' roof below.
  const board = (s: 1 | -1, x0: number, x1: number, yf: number, kx0: number, kx1: number) => {
    const Y = (a: number, b: number): [number, number] => [Math.min(yf + s * a, yf + s * b), Math.max(yf + s * a, yf + s * b)], xm = s > 0 ? -2.2 : -3.4
    box(conc, x0, x1, ...Y(0.6, 5), 21.5, 36.4, dark); box(dark, x0 + 0.5, x1 - 0.5, ...Y(0, 0.7), 22, 36)
    box(conc, xm - 7, xm + 7, ...Y(0.2, 4.8), 38.2, 43.9); box(white, xm - 5.6, xm + 5.6, ...Y(-0.1, 0.3), 39.2, 42.9); box(dark, xm - 5.8, xm + 5.8, ...Y(1, 4), 36.3, 38.3)
    box(conc, kx0, kx1, ...Y(-1.4, 8.6), 0, 11.5, dark)
    if (D) {
      for (let i = 1; i < 6; i++) { const z = 21.5 + i * 2.5; box(dark, x0 + 0.05, x1 - 0.05, ...Y(4.9, 5.09), z - 0.12, z + 0.12); for (const x of [x0, x1]) box(dark, x - 0.09, x + 0.09, ...Y(1, 4.95), z - 0.12, z + 0.12) }
      for (const y of [0.7, 4.8]) box(conc, x0 + 0.3, x1 - 0.3, ...Y(y, y + 0.15), 37, 37.2)
      for (let i = 0; i <= 8; i++) for (const y of [0.7, 4.8]) box(conc, mix(x0 + 0.35, x1 - 0.5, i / 8), mix(x0 + 0.35, x1 - 0.5, i / 8) + 0.15, ...Y(y, y + 0.15), 36.3, 37.1, null)
      for (let i = 0; i < 6; i++) { const x = mix(kx0 + 2, kx1 - 11, i / 5); box(i % 2 ? dark : win, x, x + 8, ...Y(-1.52, -1.3), 8.3, 10.6) }
    }
    // the frame behind it
    const fx = s > 0 ? [-19.5, -8, 4.5, 16] : [-21.5, -9.5, 1.5, 13.5], p = (x: number, y: number, z: number): V3 => [x, yf + s * y, z]
    fx.forEach((x, i) => {
      for (const y of [6, 11]) bar(white, p(x, y, y < 7 && s > 0 ? 0 : 0), p(x, y, 35.6), 0.55, 0.55, [1, 0, 0])
      const Z = D ? [11.8, 17.5, 23.2, 29.3, 35.3] : [35.3]
      Z.forEach((z, j) => { bar(white, p(x, D ? 6 : 4.9, z), p(x, 11, z), D ? 0.36 : 0.6); if (D && j) rod(white, p(x, j % 2 ? 6 : 11, Z[j - 1]), p(x, j % 2 ? 11 : 6, z), 0.3) })
      if (D && i) for (const y of [6, 11]) { for (const z of [11.8, 17.5, 23.2, 35.3]) rod(white, p(fx[i - 1], y, z), p(x, y, z), 0.34); rod(white, p(fx[i - 1], y, i % 2 ? 11.8 : 17.5), p(x, y, i % 2 ? 17.5 : 11.8), 0.3); rod(white, p(fx[i - 1], y, i % 2 ? 23.2 : 17.5), p(x, y, i % 2 ? 17.5 : 23.2), 0.3) }
      if (D) for (const y of [1.2, 4.4]) { bar(white, p(x, y, 11.3), p(x, y, 21.6), 0.5, 0.5, [1, 0, 0], false); if (i) rod(white, p(fx[i - 1], y, i % 2 ? 11.6 : 21.4), p(x, y, i % 2 ? 21.4 : 11.6), 0.3) }
      if (!D) rod(white, p(x, 2.8, 11.3), p(x, 2.8, 21.6), 1.1)
      if (D) bar(white, p(x, 5, 33), p(x, 6, 33), 0.36)
    })
  }
  board(1, -27.2, 22.4, 118.5, -36.5, 33); board(-1, -28.4, 20.6, -114.5, -38.2, 31.6)
  // the south board's back carries the welcome sign; an open white portal stands on each side
  box(white, -23, 14.6, -126.6, -126, 22.6, 35.8)
  for (const x of [-34, 25.9]) {
    for (const i of [-1, 1]) for (const y of [-119.9, -127.2]) box(white, x + i * 5 - 0.35, x + i * 5 + 0.35, y - 0.35, y + 0.35, 0, 19.5)
    for (const [z0, z1] of D ? [[18, 19.5], [15.2, 16]] : [[17.5, 19.5]]) { for (const y of [-119.9, -127.2]) box(white, x - 4.9, x + 4.9, y - 0.25, y + 0.25, z0, z1); for (const i of [-1, 1]) box(white, x + i * 5 - 0.25, x + i * 5 + 0.25, -127, -120.1, z0, z1) }
    if (D) for (let i = 0; i < 4; i++) rod(white, [x - 4.8 + i * 2.4, i % 2 ? -120 : -127, 19.2], [x - 2.4 + i * 2.4, i % 2 ? -127 : -120, 19.2], 0.24)
  }
  tick('boards')
  // Names (detail): west side under the rim, the west header, the south board's back, the north board's crown.
  if (D) {
    /** Centre lines drawn as raised strokes: mitred, with closed sides and ends; corner normals are shared, so edges look soft. */
    const letters = (white: Part, paths: Pt[][], r: number, depth: number, place: (u: number, v: number, w: number) => V3, back: boolean) => {
      const o = place(0, 0, 0), ax = (u: number, v: number, w: number) => unit(sub(place(u, v, w), o)), U = ax(1, 0, 0), V = ax(0, 1, 0), F = ax(0, 0, 1)
      const nrm = (a: number, b: number, c: number): V3 => [0, 1, 2].map((k) => a * U[k] + b * V[k] + c * F[k]) as V3
      for (const raw of paths) {
        const shut = raw.length > 2 && Math.hypot(raw[0][0] - raw[raw.length - 1][0], raw[0][1] - raw[raw.length - 1][1]) < 1e-6, q = shut ? raw.slice(0, -1) : raw, n = q.length
        const S = q.map((p, i) => {
          const a = shut ? q[(i + n - 1) % n] : q[Math.max(0, i - 1)], b = shut ? q[(i + 1) % n] : q[Math.min(n - 1, i + 1)]
          const d0 = i || shut ? dirXY(a, p) : dirXY(p, b), d1 = i < n - 1 || shut ? dirXY(p, b) : dirXY(a, p), t = dirXY([0, 0], [d0[0] + d1[0], d0[1] + d1[1]])
          const l: XY = [-t[1], t[0]], k = Math.min(1.45, 1 / Math.max(0.5, -l[0] * d0[1] + l[1] * d0[0]))
          const q0 = shut || (i > 0 && i < n - 1) ? 0 : i ? 0.4 : -0.4 // free ends lean outwards, so their caps face out
          return [1, -1].map((s) => ({ f: place(p[0] + s * l[0] * r * k, p[1] + s * l[1] * r * k, depth), g: place(p[0] + s * l[0] * r * k, p[1] + s * l[1] * r * k, 0), nf: nrm(s * l[0] * 0.35 + q0 * t[0], s * l[1] * 0.35 + q0 * t[1], 1), ng: nrm(s * l[0] + q0 * t[0], s * l[1] + q0 * t[1], 0) }))
        })
        for (let i = 0; i < (shut ? n : n - 1); i++) {
          const [a, b] = [S[i], S[(i + 1) % n]]
          face(white, [a[0].f, b[0].f, b[1].f, a[1].f], F, [a[0].nf, b[0].nf, b[1].nf, a[1].nf])
          if (back) face(white, [a[0].g, b[0].g, b[1].g, a[1].g], [-F[0], -F[1], -F[2]])
          for (const j of [0, 1]) face(white, [a[j].g, b[j].g, b[j].f, a[j].f], a[j].ng, [a[j].ng, b[j].ng, b[j].nf, a[j].nf])
        }
        if (!shut) for (const [e, g] of [[S[0], S[1]], [S[n - 1], S[n - 2]]]) face(white, [e[0].g, e[1].g, e[1].f, e[0].f], sub(e[0].f, g[0].f), [e[0].ng, e[1].ng, e[1].nf, e[0].nf])
      }
    }
    /** Text of cap height h, `len` long, its left end at u0. */
    const text = (part: Part, font: typeof CAPS, s: string, h: number, len: number, place: (u: number, v: number, w: number) => V3, weight: number, depth: number, back = false, coarse = false) => {
      const g = word(font, s, coarse ? 2 : 3), k = len / g.w
      letters(part, g.paths.map((q) => q.map(([a, b]): Pt => [a * k, b * h])), weight / 2, depth, place, back);
    }
    const west = (x: number) => (u: number, z: number, w: number): V3 => [x - w, CY - u, z] // the reader stands west, south on the right
    // louvres on the columns carry NISSAN over STADIUM
    for (let i = 0; i < 6; i++) box(dark, -114.6, -114.35, CY - 18.8, CY + 18.4, 36.9 + i * 1.75, 37.3 + i * 1.75)
    for (const y of [-18, -9, 0, 9, 17.6]) bar(conc, [-114.3, CY + y, 36.4], [-114.3, CY + y, 46.6], 0.3, 0.3, [1, 0, 0]), bar(conc, [-114.2, CY + y, 46.2], [-111.5, CY + y, 46.2], 0.3)
    text(white, CAPS, 'NISSAN', 4.4, 35, (u, v, w) => west(-114.66)(u - 17.4, 42 + v, w), 0.72, 0.35, true)
    text(red, CAPS, 'STADIUM', 2.9, 23.4, (u, v, w) => west(-114.66)(u - 12, 37.6 + v, w), 0.5, 0.35, true)
    // the header follows the wall's slight curve
    const H = [-4, -3, -2, -1, 0, 1, 2].map((k): XY => { const p = DECK[Math.abs(k)][2]; return [p[0], -Math.sign(k) * p[1]] })
    const onHeader = (u: number, z: number, w: number): V3 => { const v = -u; let i = 0; while (i < H.length - 2 && H[i + 1][1] > v) i++; const t = (H[i][1] - v) / (H[i][1] - H[i + 1][1]); return [CX - mix(H[i][0], H[i + 1][0], t) - 0.69 - w, CY + v, z] }
    text(seat, CAPS, 'HOME OF THE TENNESSEE TITANS', 1.75, 34, (u, v, w) => onHeader(u - 18.5, 30.3 + v, w), 0.32, 0.14)
    const south = (u: number, z: number, w: number): V3 => [-4.2 + u, -126.62 - w, z]
    text(red, CAPS, 'WELCOME TO', 2.2, 21.5, (u, v, w) => south(u - 10.6, 32.4 + v, w), 0.32, 0.12)
    text(seat, CAPS, 'NISSAN', 3.9, 33.4, (u, v, w) => south(u - 16.5, 27.5 + v, w), 0.52, 0.12)
    text(red, CAPS, 'STADIUM', 2.5, 21.5, (u, v, w) => south(u - 10.6, 23.8 + v, w), 0.34, 0.12)
    const crown = (u: number, z: number, w: number): V3 => [-2.2 + u, 118.38 - w, z]
    text(seat, CAPS, 'NISSAN', 1.4, 9.6, (u, v, w) => crown(u - 4.7, 41 + v, w), 0.24, 0.12, false, true)
    text(red, CAPS, 'STADIUM', 0.9, 6.4, (u, v, w) => crown(u - 3.1, 39.6 + v, w), 0.17, 0.12, false, true)
  }
  tick('names')
  if (!D) conc.take(white) // the low model's six materials: the two pale tones share one
  return { conc, seat, red, win, lamp, white, dark }
}

type Parts = ReturnType<typeof build>
const materials = (p: Parts) => [
  { part: p.seat, material: finish('titans-navy-seats', 0x4f6390) },
  { part: p.red, material: finish('titans-red', 0xc4544e) },
  { part: p.conc, material: finish('nissan-precast', 0xc9c6bf) },
  { part: p.dark, material: finish('nissan-shade', 0x5b6068) },
  { part: p.win, material: PALETTE.window },
  { part: p.lamp, material: FLOODLIGHT },
  { part: p.white, material: finish('nissan-white', 0xf2f1ec) },
]
if (import.meta.main) {
  for (const [detail, file, maxTris, maxBytes] of [[false, 'nash-nissan-stadium.glb', 6500, 250_000], [true, 'nash-nissan-stadium.detail.glb', 40000, 1_500_000]] as const) {
    const parts = materials(build(detail)), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
    for (const { part, material } of parts) console.log(material.name.padEnd(18), part.triangles)
    const glb = writeGlb('Nissan Stadium', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 335, osm: 'relation/1762289', height: 61,
    })
    const out = new URL(`../models/${file}`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
    if (tris > maxTris || glb.length > maxBytes) console.error('BUDGET EXCEEDED')
  }
}
