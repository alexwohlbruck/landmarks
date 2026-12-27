/**
 * Empower Field at Mile High, Denver (NFL, Denver Broncos; opened 2001,
 * HNTB with Fentress Bradburn and Bertram A. Bruton): procedural, CC0-1.0,
 * no textures. Writes the low model and the detail model.
 *   bun generators/den-empower-field.ts
 *
 * Map frame: x east, y north, z up, metres. Bearing 0: the field's long
 * axis runs north-south (OSM's rings are within 1.2° of it). Anchor
 * -105.0201075, 39.7439512: the area centroid of the stadium multipolygon
 * (relation/4423254, outer way/334252460, inner way/589933183).
 *
 * z = 0 is the playing field (lidar 1583.3 m); the field itself is the
 * map's. The ground round the stadium stands 6 to 8 m above the field on
 * the east, north and south and 12 to 14 m on the west; the map's terrain
 * carries the pit, so elevation is 0. The street face starts at z = 0 all
 * round and the map's ground hides the foot of it.
 *
 * Evidence
 * - OSM: relation/4423254 and its rings (outline, field edge).
 * - USGS 3DEP lidar CO_DRCOG_2_2020 (1 m grid): table RING, the tiers'
 *   slopes, the light truss (53 to 62 m), the roofs at 31, 34 and 39 m, the
 *   south stand (14 to 25.4 m) and its deck (13 m).
 * - USGS NAIP aerial of 3 August 2019 (m_3910524_ne_13_060_20190803): plan,
 *   aisles and stair mouths, navy seats, the red-orange front rows all round
 *   the field, and the horse head in the north upper deck.
 * - Published: Bucky the Bronco is 27 ft (8.2 m) high (Wikipedia).
 * - Photos (Wikimedia Commons):
 *   - "Empower Field at Mile High 20241001.jpg", Pdubs.94, CC BY-SA 4.0
 *     (1 October 2024): the south end, the sign, the scoreboard's height.
 *   - "Empower Field at Mile High, 2025.jpg", MhcL947, CC BY 4.0
 *     (8 February 2025): the same from the south-south-east, the masts.
 *   - "EmpowerFieldAtMileHigh 2026 SEA@DEN.jpg", MhcL947, CC BY-SA 4.0
 *     (15 October 2026): the board to the pitch, the lamps, Bucky.
 *   - "Empower Field at Mile High exterior 2022.jpg", Troutfarm27,
 *     CC BY-SA 4.0 (2 August 2022): the end before the board was rebuilt.
 *   - "Broncos Bleachers.JPG", Jkinsocal, CC BY-SA 3.0 (27 June 2011): the
 *     horse head seat by seat.
 *   - "Invesco Field at Mile High.jpg", David Shankbone, CC BY 3.0 (2009):
 *     the east front.
 *   - "Denver Colorado Invesco Field at Mile High.jpg", compujeramey,
 *     CC BY 2.0 (2008): the bowl.
 *   - "INVESCO Field at Mile High-upper ring.jpg", Laura Hertzfeld,
 *     CC BY 2.0 (2008): the arms of the light truss.
 *   - "SAF at Mile High AFC Championship interior.jpg" and "Sports Authority
 *     Field at Mile High entrance.jpg", Thelastcanadian, CC BY-SA 3.0 (19
 *     January 2014): the corner boards; Bucky and the entrance.
 *
 * Measured: everything in RING, SOUTH_EDGE and the outline; roof heights.
 * Scaled from photos: the scoreboard's 48.4 m (October 2024, against the
 * stand's parapet and the deck). It was rebuilt between August 2022 and
 * October 2024, so the 2020 lidar still has the old board at 36 to 37 m;
 * the same scaling on the 2022 photo gives 36.4 m. Also the sign, the
 * masts, the lattice, the rim band's 5.2 m.
 * Estimated: the heights of the suite and club bands between the lidar
 * steps, the depth of the light truss, the struts' feet, the divisions of
 * brick and glass in the street face, the west front (as the east), the
 * steps (three to four real rows each, except under the horse head).
 * Left out: advertising, banners and what the boards show, the field, the
 * tunnels, the louvred beams over the slots beside the north corners (a
 * dark roof stands there), ramps inside the drum, the rows of the crest's
 * three sections above it.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { rayHit, triangulate, type XY } from './dc-nationals-park'
import { Pen, strokes, type Pt } from './lettering'

// OSM in this frame (bearing 0°, about the anchor): outer way/334252460 of relation/4423254.
const OUTLINE: XY[] = [[-78.8, 112.2], [-69.3, 114.8], [-57.2, 115.5], [-51.8, 116.4], [-36.9, 123.8], [-26.3, 128.3], [-20.9, 129.7], [2.3, 131.4], [9.5, 130.9], [17.8, 129.6], [28.9, 126.5], [34.4, 124.4], [49.6, 116.8], [54.0, 115.4], [66.1, 114.8], [78.0, 112.5], [89.0, 107.0], [94.1, 103.6], [98.7, 99.6], [107.1, 90.3], [113.2, 80.0], [115.5, 74.7], [118.8, 62.1], [119.2, 56.6], [118.5, 46.4], [117.5, 41.4], [112.1, 26.3], [111.8, 21.2], [112.6, -7.4], [111.4, -24.0], [111.7, -28.5], [117.0, -45.1], [118.4, -51.9], [118.7, -58.8], [117.5, -69.7], [113.2, -81.9], [107.2, -92.3], [103.7, -97.0], [94.9, -106.0], [79.9, -114.6], [69.1, -103.1], [61.2, -109.0], [63.7, -112.7], [47.3, -121.0], [38.5, -123.0], [30.3, -126.2], [14.5, -130.8], [6.3, -131.8], [-0.6, -131.8], [-8.1, -131.4], [-21.6, -129.2], [-49.2, -120.6], [-64.3, -113.0], [-61.0, -107.6], [-67.9, -102.2], [-81.0, -114.0], [-89.9, -109.8], [-95.6, -105.9], [-105.6, -96.3], [-109.8, -90.9], [-113.3, -85.0], [-116.0, -78.7], [-118.0, -72.1], [-119.2, -65.4], [-119.5, -50.9], [-112.5, -28.6], [-112.0, -24.5], [-112.6, 0.9], [-110.9, 19.2], [-111.8, 28.2], [-118.1, 48.8], [-117.7, 62.1], [-114.7, 74.7], [-109.5, 85.9], [-106.0, 91.0], [-102.1, 95.8], [-92.8, 104.3], [-87.4, 107.9]]
/** The field wall, east half, from the inner way/589933183 and the lidar, without the tunnel notches; the west mirrors it. */
const FIELD_E: XY[] = [[0, 61.7], [6.5, 61.9], [16.6, 61.2], [21.7, 60.4], [26, 59], [31, 56.1], [34.3, 51.5], [36, 45], [37.6, 28.9], [38.8, 16.4], [39.1, -5.3], [38.5, -18.9], [37.8, -31.2], [36.8, -43.7], [35.2, -52.3], [32, -58], [28.3, -61], [22.2, -63.2], [6, -64.4], [0, -64.5]]
const FIELD: XY[] = [...FIELD_E, ...FIELD_E.slice(1, -1).reverse().map(([x, y]): XY => [-x, y])]

// ---------------------------------------------------------------------------
// The measured rings. θ is the compass angle about C, r the distance from C.
/** Centre of the measuring rays, the middle of the field. */
const C: XY = [0, -2]
/** Lidar 2020, mean of the east and west sides, metres above the field:
 * [θ, club fascia r, upper-deck fascia r, rim band r, rim top z, light truss inner r, its top z]. */
const RING: number[][] = [
  [0, 92.3, 102.0, 131.0, 51.0, 122.0, 60.2], [5, 92.0, 102.0, 130.4, 50.6, 121.7, 59.4], [10, 92.6, 102.0, 129.8, 50.0, 121.2, 58.2], [15, 93.7, 102.8, 129.2, 48.7, 120.6, 56.9],
  [20, 94.2, 103.0, 128.0, 47.2, 119.3, 55.7], [25, 94.6, 103.2, 126.4, 46.0, 117.8, 54.6], [30, 93.5, 102.6, 124.6, 45.3, 116.0, 53.9], [35, 91.8, 101.2, 122.8, 45.1, 114.4, 53.4],
  [40, 89.5, 98.8, 120.9, 45.1, 112.8, 53.1], [45, 86.3, 95.4, 119.0, 45.3, 111.0, 53.4], [50, 82.0, 91.4, 117.0, 46.2, 109.0, 54.4], [55, 78.4, 87.6, 115.4, 47.3, 107.4, 55.7],
  [60, 75.3, 84.2, 113.8, 48.6, 105.7, 57.3], [65, 72.6, 81.4, 112.2, 50.0, 104.0, 58.8], [70, 70.6, 79.1, 110.7, 51.1, 102.7, 59.7], [75, 69.1, 77.4, 109.6, 52.0, 101.8, 60.4],
  [80, 67.8, 76.0, 109.0, 52.6, 101.0, 61.0], [85, 67.0, 75.0, 108.4, 53.0, 100.2, 61.6], [90, 66.8, 74.4, 108.1, 53.2, 99.8, 61.9], [95, 67.0, 75.0, 108.4, 53.0, 100.2, 61.6],
  [100, 67.8, 76.0, 109.1, 52.5, 101.1, 61.0], [105, 69.2, 77.4, 109.8, 52.0, 101.9, 60.2], [110, 70.6, 79.0, 110.8, 51.2, 102.9, 59.4], [115, 72.6, 81.2, 112.0, 50.1, 104.0, 58.4],
  [120, 75.2, 84.0, 113.5, 48.8, 105.4, 57.3], [125, 78.4, 87.4, 115.0, 47.5, 106.9, 55.8], [130, 82.2, 91.2, 116.8, 46.3, 108.8, 54.3], [135, 86.0, 95.0, 118.5, 45.5, 110.9, 53.5],
  [140, 89.8, 98.6, 120.8, 45.1, 113.0, 53.3], [145, 92.2, 101.2, 122.6, 45.0, 114.6, 53.2], [150, 93.2, 103, 124, 45, 116, 53.2], [160, 93.2, 104, 126, 45, 117, 53.2], [170, 91.4, 104, 126, 45, 117, 53.2], [180, 90.2, 104, 126, 45, 117, 53.2],
]
/** The south deck's outer edge, 13 m above the field (lidar). */
const SOUTH_EDGE: number[][] = [[140, 131], [146, 128.5], [150, 127.5], [155, 131.2], [160, 131.8], [165, 132], [172, 131.5], [180, 131.4]]
const norm = (a: number) => ((a % 360) + 360) % 360
/** Catmull-Rom through a table's column, symmetrical about the north–south axis. */
function tab(rows: number[][], a: number, col: number) {
  const m = norm(a) <= 180 ? norm(a) : 360 - norm(a)
  const x = Math.max(rows[0][0], Math.min(rows[rows.length - 1][0], m))
  let i = 0
  while (i < rows.length - 2 && x > rows[i + 1][0]) i++
  const p = (k: number) => rows[Math.max(0, Math.min(rows.length - 1, k))]
  const [a0, a1, a2, a3] = [p(i - 1), p(i), p(i + 1), p(i + 2)]
  const h = a2[0] - a1[0], t = (x - a1[0]) / h
  const m1 = a2 === a0 ? 0 : ((a2[col] - a0[col]) / (a2[0] - a0[0])) * h, m2 = a3 === a1 ? 0 : ((a3[col] - a1[col]) / (a3[0] - a1[0])) * h
  const t2 = t * t, t3 = t2 * t
  return (2 * t3 - 3 * t2 + 1) * a1[col] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * a2[col] + (t3 - t2) * m2
}
type Ring = (a: number) => number
const ringF = (col: number): Ring => (a) => tab(RING, a, col)
const dirOf = (a: number): XY => [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)]
const rField: Ring = (a) => rayHit(FIELD, C, dirOf(norm(a)))
const OUT_TAB: number[][] = []
for (let a = 0; a <= 180; a += 2.5) OUT_TAB.push([a, (rayHit(OUTLINE, C, dirOf(a)) + rayHit(OUTLINE, C, dirOf(norm(-a)))) / 2]) // east–west mean
for (const r of OUT_TAB) if (r[0] >= 145) r[1] = 138.3 // the corner building's end stands in one plane
const rOut: Ring = (a) => tab(OUT_TAB, a, 1)
const rClub = ringF(1), rUpper = ringF(2), rRim = ringF(3), zRimA = ringF(4), rTruss = ringF(5), zTrussA = ringF(6)
const rSouth: Ring = (a) => tab(SOUTH_EDGE, a, 1)

// ---------------------------------------------------------------------------
// Stations: the aisles do not all point at C, they stand square to the
// stands. Station u (0 north, 0.5 east, 1 south, negative on the west) is a
// line square to a superellipse through the middle of the tiers, which gives
// the aisles the directions the NAIP aerial shows.
type Station = { p: XY; d: XY }
const MID: XY[] = [], NRM: XY[] = [], CUM: number[] = [0]
{
  const A = 85, B = 102, n = 3, N = 4000
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI, s = Math.sin(t), c = Math.cos(t)
    const q: XY = [A * Math.abs(s) ** (2 / n), Math.sign(c) * B * Math.abs(c) ** (2 / n)]
    const g: XY = [Math.abs(q[0] / A) ** (n - 1) / A, (Math.sign(c) * Math.abs(q[1] / B) ** (n - 1)) / B], l = Math.hypot(g[0], g[1])
    MID.push([q[0], q[1] - 2]); NRM.push([g[0] / l, g[1] / l])
    if (i) CUM.push(CUM[i - 1] + Math.hypot(q[0] - MID[i - 1][0], q[1] - 2 - MID[i - 1][1]))
  }
}
function station(u: number): Station {
  const w = ((((u + 1) % 2) + 2) % 2) - 1, s = Math.abs(w) * CUM[CUM.length - 1]
  let lo = 0, hi = CUM.length - 1
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (CUM[m] <= s) lo = m; else hi = m }
  const f = (s - CUM[lo]) / (CUM[hi] - CUM[lo] || 1), g = w < 0 ? -1 : 1
  const d: XY = [NRM[lo][0] + (NRM[hi][0] - NRM[lo][0]) * f, NRM[lo][1] + (NRM[hi][1] - NRM[lo][1]) * f], l = Math.hypot(d[0], d[1])
  return { p: [g * (MID[lo][0] + (MID[hi][0] - MID[lo][0]) * f), MID[lo][1] + (MID[hi][1] - MID[lo][1]) * f], d: [(g * d[0]) / l, d[1] / l] }
}
const angleOf = (q: XY) => norm((Math.atan2(q[0] - C[0], q[1] - C[1]) * 180) / Math.PI)
const on = (S: Station, s: number): XY => [S.p[0] + S.d[0] * s, S.p[1] + S.d[1] * s]
/** Distance along station S (from its middle point) where it meets ring f. */
function meet(S: Station, f: Ring) {
  let lo = -56, hi = 62
  for (let i = 0; i < 44; i++) { const m = (lo + hi) / 2, q = on(S, m); if (Math.hypot(q[0] - C[0], q[1] - C[1]) < f(angleOf(q))) lo = m; else hi = m }
  return (lo + hi) / 2
}
/** The station through a plan point on the east side. */
function through(q: XY) {
  let lo = 0, hi = 1
  for (let i = 0; i < 44; i++) { const m = (lo + hi) / 2, S = station(m); if ((q[0] - S.p[0]) * S.d[1] - (q[1] - S.p[1]) * S.d[0] > 0) lo = m; else hi = m }
  return (lo + hi) / 2
}
/** Where the upper deck and the drum end at the south corners, and where the south stand's upper part begins. */
const U_END = through([66, -98]), U_SOUTH = through([53, -103])

type P2 = [number, number] // [s, z] in a station's plane
const at3 = (S: Station, [s, z]: P2): V3 => { const q = on(S, s); return [q[0], q[1], z] }

// ---------------------------------------------------------------------------
// Solids.
type Parts = Record<'metal' | 'window' | 'brick' | 'white' | 'navy' | 'orange' | 'lamp', Part>
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const add3 = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const Z: V3 = [0, 0, 1]
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const uni = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
function tri(p: Part, a: V3, b: V3, c: V3) { if (Math.hypot(...crs(sub3(b, a), sub3(c, a))) > 1e-5) p.tri(a, b, c) }
/** Counter-clockwise as seen from the side it faces. */
function quad4(p: Part, a: V3, b: V3, c: V3, d: V3, na?: V3, nb?: V3) {
  // one normal for both halves, or one at each side, so that neighbours share their corners
  const f = crs(sub3(c, a), sub3(d, b)), n = uni(f)
  const [l, r] = na && nb && dot3(na, n) > 0.8 && dot3(nb, n) > 0.8 ? [na, nb] : [n, n]
  for (const [x, y, z, N] of [[a, b, c, [l, r, r]], [a, c, d, [l, r, l]]] as [V3, V3, V3, V3[]][]) if (Math.hypot(...crs(sub3(y, x), sub3(z, x))) > 1e-5) p.tri(x, y, z, undefined, undefined, undefined, N)
}
/** An oriented solid box: centre, axes (unit) and half sizes; `open` lists faces to leave out (0 -u, 1 +u, 2 -v, 3 +v, 4 -w, 5 +w). */
function block(p: Part, c: V3, U: V3, V: V3, W: V3, h: V3, open: number[] = []) {
  if (dot3(crs(U, V), W) < 0) { [U, V] = [V, U]; h = [h[1], h[0], h[2]]; open = open.map((o) => [2, 3, 0, 1, 4, 5][o]) }
  const q = (a: number, b: number, d: number) => add3(add3(add3(c, U, a * h[0]), V, b * h[1]), W, d * h[2])
  const F: [number, V3[]][] = [
    [0, [q(-1, -1, -1), q(-1, -1, 1), q(-1, 1, 1), q(-1, 1, -1)]], [1, [q(1, -1, -1), q(1, 1, -1), q(1, 1, 1), q(1, -1, 1)]],
    [2, [q(-1, -1, -1), q(1, -1, -1), q(1, -1, 1), q(-1, -1, 1)]], [3, [q(-1, 1, -1), q(-1, 1, 1), q(1, 1, 1), q(1, 1, -1)]],
    [4, [q(-1, -1, -1), q(-1, 1, -1), q(1, 1, -1), q(1, -1, -1)]], [5, [q(-1, -1, 1), q(1, -1, 1), q(1, 1, 1), q(-1, 1, 1)]]]
  for (const [k, f] of F) if (!open.includes(k)) quad4(p, f[0], f[1], f[2], f[3])
}
/** An upright box: plan centre, unit direction of its length, half length, half depth, z0, z1. */
const upright = (p: Part, c: XY, e: XY, hl: number, hd: number, z0: number, z1: number, open: number[] = []) =>
  block(p, [c[0], c[1], (z0 + z1) / 2], [e[0], e[1], 0], [-e[1], e[0], 0], Z, [hl, hd, (z1 - z0) / 2], open)
/** A straight solid member between two points; w across (square to `up`), t along `up`. */
function beam(p: Part, a: V3, b: V3, w: number, t: number, up: V3 = Z, open: number[] = []) {
  const D = uni(sub3(b, a)), U = uni(crs(up, D)), W = crs(D, U)
  block(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], D, U, W, [Math.hypot(...sub3(b, a)) / 2, w / 2, t / 2], open)
}
/** A polygon extruded from w = 0 to `depth` on a sign face: front and sides. */
function plate(p: Part, poly: Pt[], place: (u: number, v: number, w: number) => V3, depth: number, back = false) {
  let area = 0
  poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; area += a[0] * b[1] - b[0] * a[1] })
  const q = area < 0 ? [...poly].reverse() : poly
  const o = place(0, 0, 0), ccw = dot3(crs(sub3(place(1, 0, 0), o), sub3(place(0, 1, 0), o)), sub3(place(0, 0, 1), o)) > 0
  const T = (a: V3, b: V3, c: V3) => (ccw ? tri(p, a, b, c) : tri(p, a, c, b))
  for (const [i, j, k] of triangulate(q)) {
    T(place(...q[i], depth), place(...q[j], depth), place(...q[k], depth))
    if (back) T(place(...q[i], 0), place(...q[k], 0), place(...q[j], 0))
  }
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; T(place(...a, 0), place(...b, 0), place(...b, depth)); T(place(...a, 0), place(...b, depth), place(...a, depth)) })
}
/** Loft one bay between two station profiles of equal length; `parts[i]` paints edge i → i+1, null leaves it open. */
function bay(A: Station, a: P2[], B: Station, b: P2[], parts: (Part | null)[]) {
  const nor = (S: Station, [s0, z0]: P2, [s1, z1]: P2): V3 => { const l = Math.hypot(s1 - s0, z1 - z0) || 1, k = (z0 - z1) / l; return [S.d[0] * k, S.d[1] * k, (s1 - s0) / l] }
  for (let i = 0; i + 1 < a.length; i++) { const p = parts[i]; if (p) quad4(p, at3(A, a[i]), at3(B, b[i]), at3(B, b[i + 1]), at3(A, a[i + 1]), nor(A, a[i], a[i + 1]), nor(B, b[i], b[i + 1])) }
}
/** The profile closed down to z = 0 as a flat end; `side` +1 faces towards larger u. */
function cap(S: Station, prof: P2[], p: Part, side: 1 | -1) {
  const poly: P2[] = []
  for (const q of [...prof, [prof[prof.length - 1][0], 0] as P2, [prof[0][0], 0] as P2]) { const l = poly[poly.length - 1]; if (!l || Math.hypot(q[0] - l[0], q[1] - l[1]) > 1e-4) poly.push(q) }
  if (Math.hypot(poly[0][0] - poly[poly.length - 1][0], poly[0][1] - poly[poly.length - 1][1]) < 1e-4) poly.pop()
  const want: V3 = [S.d[1] * side, -S.d[0] * side, 0]
  for (const [i, j, k] of triangulate(poly)) {
    const [a, b, c] = [at3(S, poly[i]), at3(S, poly[j]), at3(S, poly[k])]
    if (dot3(crs(sub3(b, a), sub3(c, a)), want) > 0) tri(p, a, b, c); else tri(p, a, c, b)
  }
}

// ---------------------------------------------------------------------------
// Stepped rows. A flight runs from (s0, z0), the foot of its first riser, to
// (s1, z1), the back of its last tread.
type Flight = { s0: number; z0: number; s1: number; z1: number }
const tread = (f: Flight, n: number, k: number): P2 => [f.s0 + ((f.s1 - f.s0) * k) / n, f.z0 + ((f.z1 - f.z0) * (k + 1)) / n]
/** Rows between two stations; `paint(k)` gives the runs [from 0..1, to, part] of row k along the bay. */
function rows(A: Station, a: Flight, B: Station, b: Flight, n: number, paint: (k: number) => [number, number, Part][]) {
  const mix = (p: V3, q: V3, t: number): V3 => (t === 0 ? p : t === 1 ? q : [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t])
  const DA: V3 = [-A.d[0], -A.d[1], 0], DB: V3 = [-B.d[0], -B.d[1], 0]
  for (let k = 0; k < n; k++) {
    const [ra, ha] = tread(a, n, k), [rb, hb] = tread(b, n, k)
    const la = k ? tread(a, n, k - 1)[1] - 0.04 : a.z0, lb = k ? tread(b, n, k - 1)[1] - 0.04 : b.z0
    const na = tread(a, n, k + 1)[0], nb = tread(b, n, k + 1)[0]
    for (const [t0, t1, p] of paint(k)) {
      const P = (sa: number, za: number, sb: number, zb: number, t: number) => mix(at3(A, [sa, za]), at3(B, [sb, zb]), t)
      quad4(p, P(ra, la, rb, lb, t0), P(ra, la, rb, lb, t1), P(ra, ha, rb, hb, t1), P(ra, ha, rb, hb, t0), mix(DA, DB, t0), mix(DA, DB, t1))
      quad4(p, P(ra, ha, rb, hb, t0), P(ra, ha, rb, hb, t1), P(na, ha, nb, hb, t1), P(na, ha, nb, hb, t0), Z, Z)
    }
  }
}
/** An aisle: a sloping slab over the noses from row k0 up, its cheeks reaching below the treads. */
function aisle(p: Part, S: Station, f: Flight, n: number, k0 = 0, w = 1.25, full = false) {
  const dz = (f.z1 - f.z0) / n, [s0, h0] = tread(f, n, k0), [s1, h1] = tread(f, n, n - 1), up = 0.14
  const top: P2[] = [[s0 - 0.12, h0 + up], [s1, h1 + up]], low: P2[] = [[s0 - 0.12, h0 - dz - 0.25], [s1, h1 - dz - 0.25]]
  const e: V3 = [S.d[1], -S.d[0], 0] // clockwise
  const L = (q: P2) => add3(at3(S, q), e, -w / 2), R = (q: P2) => add3(at3(S, q), e, w / 2)
  for (const i of [0]) {
    quad4(p, L(top[i]), R(top[i]), R(top[i + 1]), L(top[i + 1]))
    quad4(p, R(low[i]), R(low[i + 1]), R(top[i + 1]), R(top[i]))
    quad4(p, L(low[i + 1]), L(low[i]), L(top[i]), L(top[i + 1]))
  }
  // on to the last row's back, where rows of two heights meet
  if (full) upright(p, on(S, (s1 + f.s1) / 2), S.d, (f.s1 - s1) / 2, w / 2 - 0.02, h1 - dz - 0.25, h1 + up - 0.01, [1, 4])
  quad4(p, L(low[0]), R(low[0]), R(top[0]), L(top[0]))
  quad4(p, R(low[1]), L(low[1]), L(top[1]), R(top[1]))
}
/** A stair mouth in the seats: two cheek walls beside a dark opening; the riser behind closes it. */
function mouth(g: Parts, S: Station, f: Flight, n: number, rowsIn: number, w = 3.0) {
  const [s0] = tread(f, n, 0), [sb, hb] = tread(f, n, rowsIn), z0 = f.z0 - 0.3, e: XY = [S.d[1], -S.d[0]]
  for (const k of [-1, 1]) {
    const c = on(S, (s0 - 0.5 + sb) / 2)
    upright(g.metal, [c[0] + (e[0] * k * (w + 0.3)) / 2, c[1] + (e[1] * k * (w + 0.3)) / 2], S.d, (sb - s0 + 0.5) / 2, 0.17, z0, hb + 0.75, [4])
  }
  upright(g.window, on(S, (s0 - 0.15 + sb) / 2), S.d, (sb - s0 + 0.15) / 2 + 0.15, w / 2, z0, hb - 0.2, w > 3 ? [1, 2, 3, 4] : [1, 2, 3]) // the upper deck's hang over its front wall
}

// ---------------------------------------------------------------------------
// The seat crest: the Broncos horse head in white and orange seats in the
// north upper deck, sections 520 to 522, read seat by seat from "Broncos
// Bleachers.JPG" (27 June 2011; the NAIP aerial shows the same crest). Row 0
// is the first row over the walkway; 24 seats per section, west to east as
// read from the pitch. [row, section, first seat, last seat, colour].
const CREST: [number, 0 | 1 | 2, number, number, 'white' | 'orange'][] = [
  [18, 1, 0, 8, 'orange'],
  [17, 0, 12, 12, 'orange'], [17, 0, 17, 18, 'orange'], [17, 0, 22, 23, 'orange'], [17, 1, 0, 12, 'orange'],
  [16, 0, 12, 13, 'orange'], [16, 0, 18, 23, 'orange'], [16, 1, 0, 13, 'orange'],
  [15, 0, 12, 14, 'orange'], [15, 0, 20, 23, 'orange'], [15, 1, 6, 15, 'orange'],
  [14, 0, 12, 16, 'orange'], [14, 0, 19, 23, 'orange'], [14, 1, 0, 5, 'orange'], [14, 1, 8, 16, 'orange'],
  [13, 0, 14, 23, 'orange'], [13, 1, 20, 22, 'white'],
  [12, 0, 11, 12, 'orange'], [12, 0, 16, 20, 'orange'], [12, 0, 23, 23, 'white'], [12, 1, 0, 22, 'white'],
  [11, 0, 6, 15, 'orange'], [11, 0, 18, 23, 'white'], [11, 1, 0, 23, 'white'], [11, 2, 0, 2, 'white'],
  [10, 0, 9, 13, 'orange'], [10, 0, 15, 23, 'white'], [10, 1, 0, 9, 'white'], [10, 1, 12, 23, 'white'], [10, 2, 0, 5, 'white'],
  [9, 0, 12, 23, 'white'], [9, 1, 0, 5, 'white'], [9, 1, 17, 23, 'white'], [9, 2, 0, 1, 'white'], [9, 2, 3, 3, 'orange'], [9, 2, 5, 7, 'white'],
  [8, 0, 11, 23, 'white'], [8, 1, 7, 16, 'white'], [8, 1, 19, 23, 'white'], [8, 2, 0, 10, 'white'],
  [7, 0, 15, 21, 'white'], [7, 1, 4, 16, 'white'], [7, 1, 19, 23, 'white'], [7, 2, 0, 12, 'white'],
  [6, 1, 1, 17, 'white'], [6, 1, 20, 23, 'white'], [6, 2, 0, 14, 'white'],
  [5, 1, 0, 9, 'white'], [5, 1, 12, 19, 'white'], [5, 1, 22, 23, 'white'], [5, 2, 1, 3, 'white'], [5, 2, 5, 15, 'white'],
  [4, 1, 3, 5, 'white'], [4, 1, 9, 15, 'white'], [4, 1, 20, 23, 'white'], [4, 2, 0, 0, 'white'], [4, 2, 3, 7, 'white'], [4, 2, 13, 16, 'white'],
  [3, 1, 7, 13, 'white'], [3, 2, 6, 8, 'white'], [3, 2, 15, 15, 'white'],
  [2, 1, 7, 11, 'white'], [2, 2, 7, 11, 'white'], [1, 1, 8, 10, 'white'], [0, 1, 9, 10, 'white'],
]

// ---------------------------------------------------------------------------
/** Everything measured or derived at one station. */
function measure(u: number) {
  const S = station(u)
  const sF = meet(S, rField), sC = meet(S, rClub), sU = meet(S, rUpper), sR = meet(S, rRim), sT = meet(S, rTruss), sO = meet(S, rOut)
  const aR = angleOf(on(S, sR)), aT = angleOf(on(S, sT))
  return { u, S, sF, sC, sU, sR, sT, sO, zR: zRimA(aR), zT: zTrussA(aT), aR }
}
type M = ReturnType<typeof measure>
const LOWER_TOP = 10.3 // back row of the lower bowl, under the club deck
const lowerA = (m: M): Flight => { const s = m.sF + (m.sC + 2 - m.sF) * 0.63; return { s0: m.sF + 0.35, z0: 1.7, s1: s, z1: 1.7 + (LOWER_TOP - 1.7) * 0.6 } }
const lowerB = (m: M): Flight => { const a = lowerA(m); return { s0: a.s1 + 1.7, z0: a.z1, s1: m.sC + 2, z1: LOWER_TOP } }
const club = (m: M): Flight => ({ s0: m.sC + 0.9, z0: 16.9, s1: m.sU + 6, z1: 16.9 + 0.38 * (m.sU + 5.1 - m.sC) })
const upper = (m: M): Flight => ({ s0: m.sU + 3.1, z0: 31.3, s1: m.sR - 4.2, z1: m.zR - 3.2 })
const BAND = 5.2 // height of the silver rim band
/** The upper deck's underside: from the foot of the rim band down to the concourse. */
function under(m: M, floor: number): [P2, P2] {
  const f = upper(m), k = (f.z1 - f.z0) / (f.s1 - f.s0), z = m.zR - BAND, zi = Math.min(floor + 1.6, z - 0.5)
  return [[m.sR - 0.35, z], [m.sR - 0.35 - (z - zi) / k, zi]]
}
/** What stands on the outer building over the bay with middle station m. */
function look(m: M) {
  const q = on(m.S, m.sO), a = Math.min(m.aR, 360 - m.aR), o = Math.min(angleOf(q), 360 - angleOf(q)), side = Math.abs(q[0]) > 90
  const corner = (o > 35.5 && a < 71) || a > 112 // the four corner buildings, 34 m (lidar)
  const slot = o > 26 && o <= 35.5 // the open slots beside the north corner buildings
  const plant = side && Math.abs(q[1] + 1) > 13 && Math.abs(q[1] + 1) < 33 // plant rooms beside the sign blocks
  const mid = side && Math.abs(q[1] + 1) < 5.5, pale = side && !mid && Math.abs(q[1] + 1) < 19
  const gate = side && !mid && !pale && Math.abs(q[1] + 1) < 44 && Math.abs(q[1] + 1) > 28
  return { floor: corner ? 34 : 31, corner, slot, plant, mid, pale, gate }
}
type Look = ReturnType<typeof look>
const BELT0 = 12.2, BELT1 = 14.0, EAVE0 = 29.0, EAVE1 = 31.0, LEAN = 1.9
/** The upper body's section from the club deck's back row to the street, after the seats. */
function outside(m: M, k: Look): P2[] {
  const [b, i] = under(m, k.floor), f = k.floor, sR = m.sR, sO = m.sO, e = Math.max(sO + LEAN, sR + 3.6)
  const pl: P2[] = k.plant ? [[sR + 0.9, f], [sR + 0.9, 34], [e - 1.6, 34], [e - 1.6, f]] : [[sR + 0.9, f], [sR + 0.9, f], [e - 1.6, f], [e - 1.6, f]]
  const g = k.gate || k.mid ? 1.8 : 0
  return [b, i, [i[0], f], ...pl, [e - 1.6, EAVE1], [e, EAVE1], [e, EAVE0], [e - 0.75, EAVE0], [sO - 0.35, BELT1], [sO + 0.5, BELT1], [sO + 0.5, BELT0], [sO - g, BELT0], [sO - g, 0]]
}

export function build(detail: boolean) {
  const g: Parts = { metal: new Part(), window: new Part(), brick: new Part(), white: new Part(), navy: new Part(), orange: new Part(), lamp: new Part() }
  const BAYS = detail ? 46 : 20 // aisle bays round the upper deck: 12.8 m; 12.3 to 12.5 in the NAIP aerial
  const nSeg = BAYS * 2 // two chords to a bay
  const step = (2 * U_END) / nSeg
  const st: M[] = [], mids: M[] = []
  for (let k = 0; k <= nSeg; k++) { st.push(measure(-U_END + k * step)); if (k < nSeg) mids.push(measure(-U_END + (k + 0.5) * step)) }
  const looks = mids.map(look)
  const N = detail ? { a: 5, b: 3, c: 3, u: 7, s: 7, m: 2 } : { a: 1, b: 1, c: 1, u: 1, s: 1, m: 1 }
  const plain = (p: Part) => (): [number, number, Part][] => [[0, 1, p]]
  /** Rows, or in the low model one sloping face per tier. */
  const tier = (A: M, B: M, f: (m: M) => Flight, n: number, paint: (k: number) => [number, number, Part][], flat: Part) => {
    if (detail) rows(A.S, f(A), B.S, f(B), n, paint)
    else { const a = f(A), b = f(B); quad4(flat, at3(A.S, [a.s0, a.z0]), at3(B.S, [b.s0, b.z0]), at3(B.S, [b.s1, b.z1]), at3(A.S, [a.s1, a.z1])) }
  }
  /** The first two steps of the lower bowl are the red-orange front rows. */
  const front = (k: number): [number, number, Part][] => [[0, 1, k < 1 ? g.orange : g.navy]]
  const RED = 4.0
  const lowerSeats = (A: M, B: M) => {
    // field wall
    bay(A.S, [[A.sF, 0], [A.sF, 1.7], [A.sF + 0.35, 1.7]], B.S, [[B.sF, 0], [B.sF, 1.7], [B.sF + 0.35, 1.7]], [g.navy, g.navy])
    if (detail) {
      rows(A.S, lowerA(A), B.S, lowerA(B), N.a, front)
      const a = lowerA(A), b = lowerA(B), a2 = lowerB(A), b2 = lowerB(B)
      bay(A.S, [[a.s1, a.z1], [a2.s0, a2.z0]], B.S, [[b.s1, b.z1], [b2.s0, b2.z0]], [g.metal])
      rows(A.S, a2, B.S, b2, N.b, plain(g.navy))
    } else {
      const P = (m: M): P2[] => { const s0 = m.sF + 0.35, s1 = m.sC + 2, t = RED / (s1 - s0); return [[s0, 1.7], [s0 + RED, 1.7 + (LOWER_TOP - 1.7) * t], [s1, LOWER_TOP]] }
      bay(A.S, P(A), B.S, P(B), [g.orange, g.navy])
    }
  }
  // The ring from the south-west corner over the north to the south-east corner.
  const inner = (m: M): P2[] => { // club deck and upper deck, the seats between them left out
    const c = club(m), f = upper(m)
    return [[m.sC + 2, LOWER_TOP], [m.sC + 2, 13.6], [m.sC, 13.6], [m.sC, 16.9], [c.s0, 16.9], [c.s1, c.z1], [c.s1, 26.8], [m.sU, 26.8], [m.sU, 29.4], [f.s0, 29.4], [f.s0, f.z0], [f.s1, f.z1], [m.sR - 2.6, f.z1], [m.sR - 2.6, m.zR], [m.sR, m.zR], [m.sR, m.zR - BAND]]
  }
  const innerParts: (Part | null)[] = [g.window, g.metal, g.metal, g.metal, null, g.window, g.metal, g.navy, g.metal, g.metal, null, g.metal, g.metal, g.metal, g.metal, g.metal]
  const outParts = (k: Look): (Part | null)[] => [g.navy, g.window, k.slot ? g.navy : g.metal, k.plant ? g.metal : k.slot ? g.navy : g.metal, k.plant ? g.metal : k.slot ? g.navy : g.metal, g.metal, g.metal, g.metal, g.metal, g.metal, k.pale ? g.metal : g.window, g.metal, g.metal, g.metal, k.gate || k.mid ? g.window : g.brick, null]
  const full = (m: M, k: Look) => [...inner(m), ...outside(m, k)]
  for (let i = 0; i < nSeg; i++) {
    const A = st[i], B = st[i + 1], k = looks[i]
    lowerSeats(A, B)
    bay(A.S, full(A, k), B.S, full(B, k), [...innerParts, ...outParts(k)])
    tier(A, B, club, N.c, plain(g.navy), g.navy)
    // the crest sits between the aisles two bays west and one bay east of the middle
    const sec = detail ? Math.floor(i / 2) - (BAYS / 2 - 2) : -1
    if (sec >= 0 && sec <= 2) {
      const half = i % 2
      const part = (m: M, top: boolean): Flight => { const f = upper(m), q = tread(f, 27, 19); return top ? { ...f, s0: q[0], z0: q[1] - (f.z1 - f.z0) / 27 } : { ...f, s1: q[0], z1: q[1] - (f.z1 - f.z0) / 27 } }
      rows(A.S, part(A, true), B.S, part(B, true), 2, plain(g.navy))
      rows(A.S, part(A, false), B.S, part(B, false), 19, (row) => {
        const runs = CREST.filter((c) => c[0] === row && c[1] === sec).map(([, , a, b, col]): [number, number, Part] => [Math.max(0, (a / 24) * 2 - half), Math.min(1, ((b + 1) / 24) * 2 - half), g[col]]).filter(([a, b]) => b > a + 1e-6).sort((a, b) => a[0] - b[0])
        const out: [number, number, Part][] = []
        let t = 0
        for (const r of runs) { if (r[0] > t + 1e-6) out.push([t, r[0], g.navy]); out.push(r); t = r[1] }
        if (t < 1 - 1e-6) out.push([t, 1, g.navy])
        return out
      })
    } else tier(A, B, upper, N.u, plain(g.navy), g.navy)
    // where the outer building changes, close the step between the two bays
    if (i) {
      const p = outside(A, looks[i - 1]), q = outside(A, k)
      if (p.some((v, j) => Math.hypot(v[0] - q[j][0], v[1] - q[j][1]) > 1e-6)) bay(A.S, p, A.S, q, outParts(k).map((x) => (x === g.navy ? g.metal : x)))
    }
  }
  for (const [m, k, s] of [[st[0], looks[0], -1], [st[nSeg], looks[nSeg - 1], 1]] as [M, Look, 1 | -1][]) {
    const c = club(m), f = upper(m), a = lowerA(m), b = lowerB(m)
    const fine = (fl: Flight, n: number): P2[] => { const o: P2[] = []; for (let j = 0; j < n; j++) { const [r, z] = tread(fl, n, j); o.push([r, j ? tread(fl, n, j - 1)[1] : fl.z0], [r, z]) } o.push([fl.s1, fl.z1]); return o }
    const I = inner(m)
    const prof: P2[] = [[m.sF, 0], [m.sF, 1.7], ...(detail ? [...fine(a, N.a), ...fine(b, N.b)] : [[m.sF + 0.35, 1.7], [m.sC + 2, LOWER_TOP]] as P2[]),
      ...(detail ? [...I.slice(1, 4), ...fine(c, N.c), ...I.slice(6, 10), ...fine(f, N.u), ...I.slice(12)] : I.slice(1)), ...outside(m, k)]
    cap(m.S, prof, g.metal, s)
  }

  // -------------------------------------------------------------------------
  // The south end between the corner buildings: the lower bowl runs on, a
  // deck 13 m over the field behind it, and the upper part of the south stand
  // hangs out over that deck (lidar: 14 m at its front, 25.4 m at the back).
  const DECK = 13.0
  const nMid = Math.max(2, Math.round((2 * (1 - U_SOUTH)) / step / 2) * 2), us: number[] = []
  const nGap = Math.max(1, Math.round((U_SOUTH - U_END) / step))
  for (let k = 0; k < nGap; k++) us.push(U_END + ((U_SOUTH - U_END) * k) / nGap)
  for (let k = 0; k <= nMid; k++) us.push(U_SOUTH + (2 * (1 - U_SOUTH) * k) / nMid)
  for (let k = 1; k <= nGap; k++) us.push(2 - U_SOUTH + ((U_SOUTH - U_END) * k) / nGap)
  // stations where the scoreboard box ends get their own line
  const BOX = 33.6, YF = -116.7
  const uBox = through([BOX, -121])
  for (const b of [uBox, 2 - uBox]) { let j = 0; us.forEach((u, i) => { if (Math.abs(u - b) < Math.abs(us[j] - b)) j = i }); us[j] = b }
  const ss = us.map((u) => { const m = measure(u); const s = meet(m.S, rSouth); return { ...m, sO: s, sB: (YF - m.S.p[1]) / m.S.d[1] } })
  type SM = (typeof ss)[number]
  const midRows = (m: SM): Flight => ({ s0: m.sC + 2, z0: LOWER_TOP, s1: m.sC + 9.4, z1: 12.9 })
  const south = (m: SM, box: boolean): Flight => { const f0 = m.sC + 11, back = box ? m.sB : m.sO - 1.7; return { s0: f0, z0: 14.2, s1: back, z1: 14.2 + 0.4 * (back - f0) } }
  const base = (m: SM, open: boolean): P2[] => [[m.sO, DECK], [m.sO, 11.6], [m.sO - (open ? 4.5 : 1.2), 11.6], [m.sO - (open ? 4.5 : 1.2), 0]]
  const southProf = (m: SM, kind: 0 | 1 | 2, open: boolean): P2[] => {
    const r = midRows(m), top: P2[] = [[r.s1, r.z1], [r.s1, DECK]]
    if (!kind) return [...top, ...Array(9).fill([r.s1 + 1.2, DECK]) as P2[], ...base(m, open)]
    const f = south(m, kind === 2), sb = f.s1 + 0.4, zb = f.z1 + (kind === 2 ? 0 : 1.1), foot = Math.min(sb - 8, f.s0 + 9)
    return [...top, [f.s0, DECK], [f.s0, f.z0], [f.s1, f.z1], [f.s1, zb], [sb, zb], [sb, zb - 3.4], [foot, 15.4], [foot, DECK], [foot, DECK], ...base(m, open)]
  }
  const southParts = (open: boolean): (Part | null)[] => [g.metal, g.metal, g.metal, null, g.metal, g.metal, g.metal, g.navy, g.brick, g.metal, g.metal, g.metal, g.metal, open ? g.window : g.brick, null]
  const kinds = ss.slice(1).map((_, i) => { const u = (us[i] + us[i + 1]) / 2; return (u < U_SOUTH || u > 2 - U_SOUTH ? 0 : u > uBox && u < 2 - uBox ? 2 : 1) as 0 | 1 | 2 })
  const opens = kinds.map((k, i) => k === 2 || i % 3 === 1)
  for (let i = 0; i + 1 < ss.length; i++) {
    const A = ss[i], B = ss[i + 1], k = kinds[i], w = opens[i]
    lowerSeats(A, B)
    tier(A, B, (m) => midRows(m as SM), N.m, plain(g.navy), g.navy)
    bay(A.S, southProf(A, k, w), B.S, southProf(B, k, w), southParts(w))
    if (k) tier(A, B, (m) => south(m as SM, k === 2), N.s, plain(g.navy), g.navy)
    if (i && (kinds[i - 1] !== k || opens[i - 1] !== w)) {
      const j = kinds[i - 1]
      // the stand's flank: its section from the deck up, stepped as the rows are
      const flank = (kk: 1 | 2): P2[] => {
        const f = south(A, kk === 2), p = southProf(A, kk, w), o: P2[] = [[f.s0, DECK]]
        if (detail) for (let q = 0; q < N.s; q++) { const [r, z] = tread(f, N.s, q); o.push([r, q ? tread(f, N.s, q - 1)[1] : f.z0], [r, z]) } else o.push([f.s0, f.z0])
        return [...o, ...p.slice(4, 11)]
      }
      if (j !== k) {
        if (!j || !k) sheet(A.S, flank((j || k) as 1 | 2), g.metal, j ? 1 : -1)
        else { const p1 = flank(1), p2 = flank(2); sheet(A.S, p1, g.metal, j === 1 ? 1 : -1); sheet(A.S, p2, g.metal, j === 1 ? -1 : 1) }
      }
      const p = base(A, opens[i - 1]), q = base(A, w)
      bay(A.S, p, A.S, q, [g.metal, g.metal, g.brick, null])
    }
  }
  for (const [m, s] of [[ss[0], -1], [ss[ss.length - 1], 1]] as [SM, 1 | -1][]) {
    const fine = (fl: Flight, n: number): P2[] => { const o: P2[] = []; for (let j = 0; j < n; j++) { const [r, z] = tread(fl, n, j); o.push([r, j ? tread(fl, n, j - 1)[1] : fl.z0], [r, z]) } o.push([fl.s1, fl.z1]); return o }
    const r = midRows(m)
    cap(m.S, [[m.sF, 0], [m.sF, 1.7], ...(detail ? [...fine(lowerA(m), N.a), ...fine(lowerB(m), N.b), ...fine(r, N.m)] : [[m.sF + 0.35, 1.7], [m.sC + 2, LOWER_TOP], [r.s1, r.z1]] as P2[]), [r.s1, DECK], ...base(m, s < 0 ? opens[0] : opens[opens.length - 1])], g.metal, s)
  }
  /** A closed profile in a station's plane, facing one way. */
  function sheet(S: Station, prof: P2[], p: Part, side: 1 | -1) {
    const poly: P2[] = []
    for (const q of prof) { const l = poly[poly.length - 1]; if (!l || Math.hypot(q[0] - l[0], q[1] - l[1]) > 1e-4) poly.push(q) }
    if (Math.hypot(poly[0][0] - poly[poly.length - 1][0], poly[0][1] - poly[poly.length - 1][1]) < 1e-4) poly.pop()
    const want: V3 = [S.d[1] * side, -S.d[0] * side, 0]
    for (const [i, j, k] of triangulate(poly)) {
      const [a, b, c] = [at3(S, poly[i]), at3(S, poly[j]), at3(S, poly[k])]
      if (dot3(crs(sub3(b, a), sub3(c, a)), want) > 0) tri(p, a, b, c); else tri(p, a, c, b)
    }
  }

  // -------------------------------------------------------------------------
  // The light truss on its raking arms (photos 2007 to 2026: one arm every
  // 15.3 m), and the struts that carry the upper deck.
  const ARMS = 38
  const arms = Array.from({ length: ARMS + 1 }, (_, i) => measure(-U_END + 0.004 + (i * (2 * U_END - 0.008)) / ARMS))
  const trussAt = (m: M, s: number): V3 => at3(m.S, [m.sT + s, m.zT - 0.42 * s]) // the frame falls outward, 62 to 60 m in the lidar
  const nT = 1
  const tr = Array.from({ length: ARMS * nT + 1 }, (_, i) => (i % nT ? measure(-U_END + 0.004 + (i * (2 * U_END - 0.008)) / (ARMS * nT)) : arms[i / nT]))
  /** A closed tube of quadrilateral section along the ring. */
  const tube = (ms: M[], sec: (m: M) => V3[], p: Part) => {
    const R = ms.map(sec)
    for (let i = 0; i + 1 < R.length; i++) for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; quad4(p, R[i][k], R[i + 1][k], R[i + 1][l], R[i][l]) }
    const a = R[0], b = R[R.length - 1]
    quad4(p, a[0], a[1], a[2], a[3]); quad4(p, b[3], b[2], b[1], b[0])
  }
  const sq = (s: number, z: number, w: number, t: number) => (m: M): V3[] => { const c = trussAt(m, s); const q = (a: number, b: number): V3 => [c[0] + m.S.d[0] * a, c[1] + m.S.d[1] * a, c[2] + z + b]; return [q(-w / 2, -t / 2), q(-w / 2, t / 2), q(w / 2, t / 2), q(w / 2, -t / 2)] }
  if (detail) {
    tube(tr, sq(0.3, 0, 0.6, 0.6), g.metal)
    tube(tr, sq(4.0, 0, 0.6, 0.6), g.metal)
    tube(tr, sq(2.1, -0.9, 0.5, 0.5), g.metal)
    // cross ties, three to an arm bay
    for (let i = 0; i + 1 < arms.length; i++) for (let k = 0; k < 3; k++) {
      const m = measure(arms[i].u + ((arms[i + 1].u - arms[i].u) * (k + 0.5)) / 3)
      beam(g.metal, trussAt(m, 0.5), trussAt(m, 3.8), 0.4, 0.3, Z, [0, 1])
      if (k === 1) continue
      beam(g.metal, trussAt(m, 0.5), add3(trussAt(m, 2.1), Z, -0.9), 0.3, 0.3, Z, [0, 1])
      beam(g.metal, trussAt(m, 3.8), add3(trussAt(m, 2.1), Z, -0.9), 0.3, 0.3, Z, [0, 1])
    }
    // the lamp row: three lamp groups to an arm bay on the inner chord
    for (let i = 0; i + 1 < arms.length; i++) for (let k = 0; k < 3; k++) {
      const m = measure(arms[i].u + ((arms[i + 1].u - arms[i].u) * (k + 0.5)) / 3), c = trussAt(m, 0.1), e: V3 = [m.S.d[1], -m.S.d[0], 0]
      const n = uni([-m.S.d[0], -m.S.d[1], -0.45]), w = crs(e, n)
      block(g.white, add3(c, Z, 0.95), e, n, w, [1.8, 0.28, 0.55])
      g.lamp.lens(add3(add3(c, Z, 0.95), e, -1.65), add3(add3(c, Z, 0.95), e, 1.65), 0.86, n, 0.34)
    }
  } else {
    tube(tr, (m) => { const a = trussAt(m, -0.2), b = trussAt(m, 4.2); return [add3(a, Z, -0.9), add3(a, Z, 0.9), add3(b, Z, 0.4), add3(b, Z, -0.9)] }, g.metal)
    for (let i = 0; i + 1 < tr.length; i++) g.lamp.lens(trussAt(tr[i], -0.2), trussAt(tr[i + 1], -0.2), 1.1, [-tr[i].S.d[0], -tr[i].S.d[1], 0]) // the lamp row on its inner face
  }
  arms.forEach((m, i) => {
    const e: V3 = [m.S.d[1], -m.S.d[0], 0], foot = at3(m.S, [m.sR - 1.3, m.zR - 0.6]), head = add3(trussAt(m, -0.9), Z, 1.3)
    if (detail) {
      for (const k of [-0.55, 0.55]) beam(g.metal, add3(foot, e, k), add3(head, e, k), 0.42, 0.75, Z, [0])
      for (const t of [0.45]) { const c: V3 = [foot[0] + (head[0] - foot[0]) * t, foot[1] + (head[1] - foot[1]) * t, foot[2] + (head[2] - foot[2]) * t]; beam(g.metal, add3(c, e, -0.5), add3(c, e, 0.5), 0.35, 0.35, Z, [0, 1]) }
    } else beam(g.metal, foot, head, 1.3, 0.9)
    // raker under the deck and its struts (photos: one pair to a grid line)
    if (!detail && i % 3) return
    const k = look(m), [b, n] = under(m, k.floor)
    const q = (t: number): V3 => at3(m.S, [b[0] + (n[0] - b[0]) * t, b[1] + (n[1] - b[1]) * t - 0.45])
    const lo = m.u <= -U_END + 0.01 || m.u >= U_END - 0.01
    if (detail && !lo) beam(g.metal, add3(q(0.02), Z, 0.1), add3(q(0.97), Z, 0.1), 0.8, 1.2, Z, [1])
    const foot2 = at3(m.S, [m.sR - 5.2, k.floor - 0.2])
    beam(g.metal, foot2, q(0.08), detail ? 0.75 : 1.1, detail ? 0.75 : 1.1, Z, [0])
  })

  // The two boards in the light truss at the north corners (2014 photo, lidar
  // 56 m, NAIP): 27 m wide, a dark face to the pitch.
  for (const s of [-1, 1]) {
    const n: XY = [-s * 0.66, -0.75], l = Math.hypot(...n), d: XY = [n[0] / l, n[1] / l], e: XY = [-d[1], d[0]], c: XY = [s * 58.2, 98.4]
    upright(g.metal, c, e, 13.5, 0.8, 46.4, 56.4)
    block(g.window, [c[0] + d[0] * 0.95, c[1] + d[1] * 0.95, 51.4], [e[0], e[1], 0], [d[0], d[1], 0], Z, [13.0, 0.2, 4.5], [2])
    for (const k of [-9, 0, 9]) { // back to the rim
      const a: V3 = [c[0] + e[0] * k - d[0] * 0.5, c[1] + e[1] * k - d[1] * 0.5, 47.2]
      beam(g.metal, a, [a[0] - d[0] * 6.5, a[1] - d[1] * 6.5, 44.6], 0.6, 0.6)
    }
  }

  // -------------------------------------------------------------------------
  // The outer building.
  // Sign blocks over the east, west and north fronts (lidar 39.2 m).
  for (const s of [-1, 1]) upright(g.metal, [s * 109.6, -1], [0, 1], 13.5, 1.9, 30.8, 39.2)
  upright(g.metal, [0, 130.7], [1, 0], 7.5, 1.3, 30.8, 39.2)
  const face = (m: M, z: number): number => { const e = Math.max(m.sO + LEAN, m.sR + 3.6) - 0.75, a = m.sO - 0.35; return a + ((e - a) * (z - BELT1)) / (EAVE0 - BELT1) }
  const lines = detail ? [16.5, 19, 21.5, 24, 26.5] : [21.5]
  const dz = detail ? 0.24 : 0.5, dp = detail ? 0.5 : 0.35
  for (let i = 0; i < nSeg; i++) {
    const A = st[i], B = st[i + 1]
    if (looks[i].mid) continue
    for (const z of lines) {
      // a wedge: a sloping top and a sloping underside meeting in an edge
      const P = (m: M): P2[] => [[face(m, z + dz) - 0.05, z + dz], [face(m, z) + dp, z - dz * 0.4], [face(m, z - dz) - 0.05, z - dz]]
      bay(A.S, P(A), B.S, P(B), [g.metal, g.metal])
    }
  }
  // posts: at every station, and one between on the corner buildings' lattice
  const posts: M[] = []
  st.forEach((m, i) => { posts.push(m); if (detail && i < nSeg && looks[i].corner) posts.push(mids[i]) })
  posts.forEach((m, i) => {
    if (!detail && i % 2) return
    const big = !detail || st.includes(m), w = big ? (detail ? 0.6 : 0.9) : 0.34, e: XY = [m.S.d[1], -m.S.d[0]], t = big ? 0.62 : 0.46
    const a: V3 = at3(m.S, [face(m, BELT1 - 0.1) + t / 2 - 0.1, BELT1 - 0.1]), b: V3 = at3(m.S, [face(m, EAVE0 + 0.1) + t / 2 - 0.1, EAVE0 + 0.1])
    // clear of the end plane
    const sh = m === st[0] ? w / 2 : m === st[nSeg] ? -w / 2 : 0
    beam(g.metal, [a[0] + e[0] * sh, a[1] + e[1] * sh, a[2]], [b[0] + e[0] * sh, b[1] + e[1] * sh, b[2]], w, t + 0.2, [m.S.d[0], m.S.d[1], 0], [0, 1, 4])
  })

  // -------------------------------------------------------------------------
  // The south scoreboard as rebuilt after August 2022 (photo of 1 October 2024, scaled on the
  // stand's parapet and the deck edge): white box to 48.4 m, video board to
  // the pitch, sign board to the plaza, five lattice masts, Bucky on top.
  const TOP = 48.4, Y0 = -124.2, Y1 = -117.3
  const X: XY = [1, 0]
  upright(g.metal, [0, (Y0 + Y1) / 2], X, BOX, (Y1 - Y0) / 2, 19.6, TOP, [])
  upright(g.metal, [0, (Y0 + Y1) / 2 + 0.6], X, BOX - 1.5, (Y1 - Y0) / 2 - 1.3, 16.8, 19.7, [5])
  upright(g.navy, [0, Y1 + 0.22], X, BOX - 0.3, 0.24, 21.6, TOP - 0.3, [2]) // the board's dark frame
  upright(g.window, [0, Y1 + 0.52], X, BOX - 0.9, 0.12, 22.6, 43.9, [2]) // the video board
  upright(g.navy, [0, Y0 - 1.55], X, 13.4, 0.6, 29.9, 43.7) // the sign board
  for (const x of detail ? [-32, -15.4, 0, 15.4, 32] : [-32, -15.4, 15.4, 32]) {
    const y0 = Y0 - 0.7, zt = x === 0 ? TOP + 0.3 : TOP + 1.6
    if (!detail) { upright(g.metal, [x, y0], X, 0.6, 0.65, DECK - 0.1, zt); continue }
    for (const k of [-0.75, 0.75]) upright(g.metal, [x + k, y0], X, 0.24, 0.5, DECK - 0.1, zt)
    for (let z = 15.2, j = 0; z < TOP - 2; z += 3.5, j++) beam(g.metal, [x - 0.7, y0, z + (j % 2 ? 1.4 : -1.4)], [x + 0.7, y0, z + (j % 2 ? -1.4 : 1.4)], 0.3, 0.3)
    if (x) upright(g.metal, [x, y0], X, 0.14, 0.14, TOP + 1.4, TOP + 7.6) // its flagpole
    // the dark louvred strip beside the mast
    if (x) upright(g.navy, [x - Math.sign(x) * 2.0, Y0 - 0.12], X, 0.95, 0.14, 22, 44, [3])
  }
  for (const s of [-1, 1]) { // the small boards on the stand's back parapet
    const y = -on(ss[0].S, 0)[1] * 0 - 121.0
    upright(g.metal, [s * 43.9, y], X, 5.1, 0.45, 27.0, 30.4)
    upright(g.window, [s * 43.9, y + 0.55], X, 4.8, 0.12, 27.3, 30.1, [2])
    for (const x of [-3.9, 0, 3.9]) upright(g.metal, [s * 43.9 + x, y], X, 0.22, 0.22, 24.4, 27.05, [4])
  }
  bucky([0, (Y0 + Y1) / 2, TOP - 0.05])

  /** Bucky the Bronco, 27 ft (8.2 m), rearing and facing east (photos of 2014, 2024 and 2025 from the south, 2026 from the pitch). */
  function bucky(o: V3) {
    const SIL: Pt[] = [[-2.1, 0], [-1.2, 0], [-1.0, 1.4], [-0.4, 2.6], [0.6, 3.6], [1.3, 4.6], [2.5, 4.4], [2.8, 3.6], [3.25, 3.75], [2.95, 4.95], [1.9, 5.5], [2.0, 6.2], [2.4, 6.95], [3.1, 7.0], [3.65, 7.3], [3.55, 7.85], [2.75, 8.4], [2.55, 8.95], [2.2, 8.5], [1.6, 8.05], [0.9, 6.7], [-0.5, 5.3], [-1.4, 4.4], [-2.3, 4.0], [-2.9, 2.6], [-2.45, 2.75], [-1.95, 3.35], [-2.0, 2.2], [-2.05, 0.9]]
    const s = 8.2 / 8.95, lean = (u: number, v: number) => u - 0.24 * Math.max(0, v - 1.8) // how steeply he stands (photo of 2026)
    if (!detail) return plate(g.white, SIL.map(([u, v]): Pt => [lean(u, v) * s, v * s]), (u, v, w) => [o[0] + u, o[1] - 0.65 + w, o[2] + v], 1.3, true)
    // posed masses: a limb is a tapering five-sided tube along its bone
    const limb = (raw: [number, number, number, number, number][]) => { // [u, v, across, half height, half width]
      const bones = raw.map(([u, v, w, a, b]) => [lean(u, v), v, w, a, b])
      const R = bones.map(([u, v, w, a, b], i) => {
        const p = bones[Math.max(0, i - 1)], q = bones[Math.min(bones.length - 1, i + 1)], t = uni([q[0] - p[0], 0, q[1] - p[1]])
        const n: V3 = [-t[2], 0, t[0]]
        return Array.from({ length: 6 }, (_, k) => { const f = (k / 6) * 2 * Math.PI; return [o[0] + s * (u + n[0] * a * Math.cos(f)), o[1] + s * (w + b * Math.sin(f)), o[2] + s * (v + n[2] * a * Math.cos(f))] as V3 })
      })
      for (let i = 0; i + 1 < R.length; i++) for (let k = 0; k < 6; k++) { const l = (k + 1) % 6; quad4(g.white, R[i][l], R[i][k], R[i + 1][k], R[i + 1][l]) }
      for (let k = 1; k < 5; k++) { tri(g.white, R[0][0], R[0][k], R[0][k + 1]); const e = R[R.length - 1]; tri(g.white, e[0], e[k + 1], e[k]) }
    }
    limb([[-1.75, 2.6, 0, 0.5, 0.5], [-1.2, 3.3, 0, 1.0, 0.85], [-0.3, 4.2, 0, 1.05, 0.9], [0.6, 5.2, 0, 0.95, 0.85], [1.15, 6.0, 0, 0.8, 0.65], [1.6, 6.9, 0, 0.62, 0.45], [2.05, 7.75, 0, 0.5, 0.36], [2.35, 8.15, 0, 0.35, 0.28]]) // body and neck
    limb([[1.9, 8.2, 0, 0.42, 0.33], [2.6, 7.9, 0, 0.42, 0.32], [3.2, 7.45, 0, 0.27, 0.24], [3.6, 7.25, 0, 0.24, 0.2]]) // head
    for (const w of [-0.45, 0.45]) {
      limb([[-1.2, 3.2, w, 0.75, 0.42], [-0.75, 2.2, w * 1.2, 0.45, 0.3], [-1.35, 1.15, w * 1.2, 0.26, 0.2], [-1.35, 0.3, w * 1.2, 0.2, 0.18], [-1.15, 0, w * 1.2, 0.3, 0.22]]) // hind legs
      limb(w < 0 ? [[0.9, 5.1, w, 0.45, 0.32], [1.9, 5.0, w * 1.2, 0.3, 0.24], [2.7, 4.75, w * 1.2, 0.2, 0.17], [2.75, 3.9, w * 1.2, 0.18, 0.17], [3.0, 3.6, w * 1.2, 0.22, 0.2]] : [[0.9, 5.2, w, 0.45, 0.32], [2.0, 5.5, w * 1.2, 0.3, 0.24], [2.9, 5.6, w * 1.2, 0.2, 0.17], [3.2, 4.8, w * 1.2, 0.18, 0.17], [3.5, 4.6, w * 1.2, 0.22, 0.2]]) // forelegs
      limb([[2.1, 8.35, w * 0.45, 0.16, 0.12], [2.2, 8.95, w * 0.5, 0.05, 0.05]]) // ears
    }
    limb([[-1.6, 3.7, 0, 0.25, 0.2], [-2.3, 3.3, 0, 0.36, 0.26], [-2.6, 2.2, 0, 0.36, 0.26], [-2.5, 0.9, 0, 0.26, 0.2], [-2.6, 0, 0, 0.14, 0.12]]) // tail
  }

  if (!detail) return g
  // =========================================================================
  // The detail model only.
  st.forEach((m, k) => {
    const end = k === 0 || k === nSeg
    if (!end) {
      // stair mouths and aisles: the upper deck and club on the bay lines, the lower bowl half a bay on (NAIP)
      if (k % 2 === 0) {
        const f = upper(m)
        const j = k / 2 - BAYS / 2, open = j < -2 || j > 1 // a mouth to every aisle (NAIP 2019), none in the crest (2011 photo)
        if (open) mouth(g, m.S, f, N.u, 2)
        const inner = j === -1 || j === 0
        aisle(g.metal, m.S, f, inner ? 27 : N.u, open ? 2 : 0, inner ? 0.9 : 1.25, j === -2 || j === 1)
      } else {
        const b = lowerB(m), a = lowerA(m)
        mouth(g, m.S, b, N.b, 2, 3.6); aisle(g.metal, m.S, b, N.b, 2); aisle(g.metal, m.S, a, N.a)
        aisle(g.metal, m.S, club(m), N.c)
      }
    }
    // mullions on the suite and club glass
    if (end) return
    const e: XY = [m.S.d[1], -m.S.d[0]], c = club(m)
    if (k % 2) upright(g.metal, on(m.S, c.s1 - 0.12), e, 0.18, 0.2, c.z1 - 0.1, 26.9, [3, 4, 5])
  })
  // the south stands' aisles and mouths
  ss.forEach((m, i) => {
    if (i === 0 || i === ss.length - 1) return
    const inside = i > nGap && i < ss.length - 1 - nGap
    if ((i - nGap) % 2 === 0 && inside) return
    if (!inside && nGap > 1 && i % 2) return
    aisle(g.metal, m.S, lowerA(m), N.a)
    mouth(g, m.S, lowerB(m), N.b, 2, 3.6); aisle(g.metal, m.S, lowerB(m), N.b, 2)
    if (inside) { aisle(g.metal, m.S, midRows(m), N.m); aisle(g.metal, m.S, south(m, kinds[i] === 2), N.s) }
  })
  // ribbon boards on the fasciae: dark boards standing off the metal
  for (let i = 0; i < nSeg; i++) {
    const A = st[i], B = st[i + 1]
    const R = (m: M): P2[] => [[m.sC, 14.6], [m.sC - 0.16, 14.6], [m.sC - 0.16, 16.2], [m.sC, 16.2]]
    bay(A.S, R(A), B.S, R(B), [g.navy, g.navy, g.navy])
  }
  for (const [m, s] of [[st[0], 1], [st[nSeg], -1]] as [M, number][]) { // their ends
    const P = (q: P2) => at3(m.S, q), q: V3[] = [P([m.sC, 14.6]), P([m.sC - 0.16, 14.6]), P([m.sC - 0.16, 16.2]), P([m.sC, 16.2])]
    if (s > 0) quad4(g.navy, q[0], q[1], q[2], q[3]); else quad4(g.navy, q[3], q[2], q[1], q[0])
  }
  // The struts of the south stand, and the columns under the south deck.
  ss.forEach((m, i) => {
    if (i === 0 || i === ss.length - 1) return
    const c = on(m.S, m.sO - 0.95)
    column(g.metal, c, 0.55, 0, 11.8)
    const k = kinds[i], kk = kinds[i - 1]
    if (k === 1 && kk === 1) {
      const f = south(m, false), zb = f.z1 + 1.1 - 3.4, sb = f.s1 + 0.4, foot = Math.min(sb - 8, f.s0 + 9)
      const q = (t: number): V3 => at3(m.S, [foot + (sb - foot) * t, 15.4 + (zb - 15.4) * t + 0.1]), lo = at3(m.S, [foot + 5.2, DECK - 0.1])
      beam(g.metal, lo, q(0.25), 0.6, 0.6); beam(g.metal, lo, q(0.86), 0.6, 0.6)
    }
  })
  function column(p: Part, c: XY, r: number, z0: number, z1: number, n = 6) {
    for (let i = 0; i < n; i++) {
      const q = (k: number, z: number): V3 => [c[0] + r * Math.cos((2 * Math.PI * k) / n), c[1] + r * Math.sin((2 * Math.PI * k) / n), z]
      quad4(p, q(i, z0), q(i + 1, z0), q(i + 1, z1), q(i, z1))
    }
  }

  // -------------------------------------------------------------------------
  // The sign, traced from the photos of October 2024 and February 2025: a
  // navy board with three red-orange waves, EMPOWER / FIELD in white, a
  // mountain range beside FIELD and AT MILE HIGH under it. Unit: metres on
  // the 26.8 × 13.8 m board.
  const q = (n: number, fine: boolean) => (fine ? n : Math.ceil(n / 3))
  const letters = (text: string, cap: number, w: number, gap: number, fine = true): { pen: Pen; width: number } => {
    const out = new Pen(); let u = 0
    const L: Record<string, [number, (p: Pen) => void]> = {
      A: [0.86, (p) => p.moveTo([0, 0]).lineTo([0.43, 1]).lineTo([0.86, 0]).moveTo([0.17, 0.3]).lineTo([0.69, 0.3])],
      D: [0.72, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).quadTo([0.72, 0.98], [0.72, 0.5], q(3, fine)).quadTo([0.72, 0.02], [0.3, 0], q(3, fine)).lineTo([0, 0])],
      E: [0.56, (p) => p.moveTo([0.56, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.56, 0]).moveTo([0.05, 0.5]).lineTo([0.5, 0.5])],
      F: [0.54, (p) => p.moveTo([0.54, 1]).lineTo([0, 1]).lineTo([0, 0]).moveTo([0.05, 0.48]).lineTo([0.48, 0.48])],
      G: [0.8, (p) => p.moveTo([0.74, 0.84]).quadTo([0.55, 1.02], [0.36, 0.99], q(3, fine)).quadTo([0, 0.92], [0, 0.5], q(4, fine)).quadTo([0, 0.05], [0.4, 0], q(4, fine)).quadTo([0.65, 0], [0.78, 0.14], q(3, fine)).lineTo([0.78, 0.46]).lineTo([0.45, 0.46])],
      H: [0.68, (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.68, 0]).lineTo([0.68, 1]).moveTo([0.05, 0.5]).lineTo([0.63, 0.5])],
      I: [0, (p) => p.moveTo([0, 0]).lineTo([0, 1])],
      L: [0.52, (p) => p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.52, 0])],
      M: [0.84, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.42, 0.38]).lineTo([0.84, 1]).lineTo([0.84, 0])],
      O: [0.92, (p) => p.moveTo([0.92, 0.5]).circle([0.46, 0.5], 0.46, 0.5, fine ? 10 : 6)],
      P: [0.6, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.32, 1]).quadTo([0.6, 0.98], [0.6, 0.69], q(3, fine)).quadTo([0.6, 0.4], [0.32, 0.38], q(3, fine)).lineTo([0, 0.38])],
      R: [0.62, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.32, 1]).quadTo([0.6, 0.98], [0.6, 0.7], q(3, fine)).quadTo([0.6, 0.42], [0.32, 0.4], q(3, fine)).lineTo([0, 0.4]).moveTo([0.34, 0.4]).lineTo([0.62, 0])],
      T: [0.66, (p) => p.moveTo([0, 1]).lineTo([0.66, 1]).moveTo([0.33, 1]).lineTo([0.33, 0])],
      W: [1.24, (p) => p.moveTo([0, 1]).lineTo([0.31, 0]).lineTo([0.62, 0.95]).lineTo([0.93, 0]).lineTo([1.24, 1])],
    }
    const cx = cap - w
    for (const ch of text) {
      if (ch === ' ') { u += 0.42 * cap; continue }
      const [lw, draw] = L[ch], p = new Pen(); draw(p)
      for (const path of p.paths) out.paths.push(path.filter((q, i) => i === 0 || Math.hypot(q[0] - path[i - 1][0], q[1] - path[i - 1][1]) > 1e-6).map(([a, b]): Pt => [u + w / 2 + a * cx, w / 2 + b * cx]))
      u += lw * cx + w + gap
    }
    return { pen: out, width: u - gap }
  }
  type Place = (u: number, v: number, w: number) => V3
  const word = (p: Part, text: string, u0: number, u1: number, v: number, cap: number, w: number, place: Place, depth: number, fine = true) => {
    const g0 = letters(text, cap, w, 0).width, n = text.replace(/ /g, '').length - 1
    const gap = (u1 - u0 - g0) / n, { pen } = letters(text, cap, w, gap, fine)
    strokes(p, pen.paths, { width: w, depth, place: (a, b, c) => place(u0 + a, v + b, c) })
  }
  const wave = (u0: number, u1: number, v: number, t: number, r: number): Pt[] => { // a ribbon that swells to its right end
    const n = 7, top: Pt[] = [], low: Pt[] = []
    for (let i = 0; i <= n; i++) {
      const x = i / n, u = u0 + (u1 - u0) * x, y = v + r * x + 0.55 * Math.sin(x * Math.PI * 1.9 - 0.5) * (0.3 + 0.7 * x)
      const th = t * Math.min(1, 0.12 + x * 1.7)
      top.push([u, y + th / 2]); low.push([u, y - th / 2])
    }
    return [...low, ...top.reverse()]
  }
  const range = (u0: number, u1: number, v: number, h: number): Pt[][] => {
    const w = u1 - u0, q = (a: number, b: number): Pt => [u0 + w * a, v + h * b]
    return [[q(0, 0), q(0.2, 0.42), q(0.27, 0.36), q(0.33, 0.6), q(0.24, 0)], [q(0.29, 0), q(0.42, 0.62), q(0.52, 1), q(0.62, 0.74), q(0.55, 0.45), q(0.6, 0)], [q(0.65, 0), q(0.62, 0.45), q(0.69, 0.68), q(0.78, 0.76), q(0.88, 0.42), q(1, 0)]]
  }
  function sign(place: Place, k: number, dp2: number, line = true) { // k scales the board
    const P: Place = (u, v, w) => place(u * k, v * k, w)
    plate(g.orange, wave(8.3, 21.4, 9.0, 1.0, 0.3), P, dp2); plate(g.orange, wave(10.4, 21.4, 10.4, 0.95, 0.3), P, dp2); plate(g.orange, wave(13.8, 21.4, 11.8, 0.85, 0.2), P, dp2)
    word(g.white, 'EMPOWER', 4.9, 21.4, 5.2, 2.4, 0.5, P, dp2, line)
    word(g.white, 'FIELD', 4.9, 13.7, 2.5, 2.4, 0.5, P, dp2, line)
    for (const r of range(14.0, 22.1, 2.55, 2.5)) plate(g.orange, r, P, dp2)
    if (line) word(g.orange, 'AT MILE HIGH', 6.1, 19.4, 1.05, 0.95, 0.2, P, dp2)
  }
  // on the plaza side of the scoreboard; the reader stands south, so u runs east
  sign((u, v, w) => [-13.4 + u, Y0 - 2.15 - w, 29.9 + v], 1, 0.3)
  // the small sign on each corner building's end wall, facing the plaza (photos 2022 to 2025)
  for (const [m, s] of [[st[nSeg], 1], [st[0], -1]] as [M, 1 | -1][]) {
    const S = m.S, nn: V3 = [S.d[1] * s, -S.d[0] * s, 0], ee: V3 = [S.d[0] * s, S.d[1] * s, 0] // seen from the south, u runs east
    const o = at3(S, [m.sO - (s > 0 ? 17.5 : 8.7), 18.2]), W = 8.8, H = 6.6
    const pl: Place = (u, v, w) => add3(add3(add3(o, ee, u), nn, w), Z, v)
    plate(g.navy, [[0, 0.7], [W / 2, 0], [W, 0.7], [W, H - 0.4], [W / 2, H], [0, H - 0.4]], pl, 0.35)
    sign((u, v, w) => pl(0.4 + u, 1.0 + v, 0.35 + w), 0.3, 0.14, false) // the third line is too small here
  }
  // the name over the video board, seen from the pitch: u runs west
  {
    const P: Place = (u, v, w) => [16 - u, Y1 + 0.46 + w, 44.75 + v]
    word(g.white, 'EMPOWER', 6.2, 17.2, 0.4, 1.75, 0.36, P, 0.16)
    word(g.white, 'FIELD', 20.0, 26.0, 0.4, 1.75, 0.36, P, 0.16)
    for (const r of range(26.6, 31.6, 0.4, 1.8)) plate(g.orange, r, P, 0.16)
    plate(g.orange, wave(0.4, 5.6, 0.85, 0.5, 0.15), P, 0.16); plate(g.orange, wave(1.2, 5.6, 1.6, 0.45, 0.15), P, 0.16)
  }
  return g
}

// ---------------------------------------------------------------------------
/** Floodlit after dark: the lamps' housings on the truss (their lenses are `neon-floodlight`), Bucky and the white lettering. */
const lit = (p: V3) => (p[2] > 30 ? 1 : 0)
export const materials = (g: Parts) => [
  { part: g.metal, material: finish('empower-metal', 0xc3c7c9) },
  { part: g.window, material: PALETTE.window },
  { part: g.brick, material: finish('empower-brick', 0xa9705f) },
  { part: g.white, material: { ...PALETTE.trim, floodlight: lit } },
  { part: g.navy, material: finish('empower-navy', 0x525f82) },
  { part: g.orange, material: finish('empower-orange', 0xd9694a) },
  { part: g.lamp, material: FLOODLIGHT },
]

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = materials(build(detail)), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Empower Field at Mile High', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 0, osm: 'relation/4423254', height: 63,
    })
    console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join('  '))
    const [maxT, maxB] = detail ? [40000, 1500000] : [5000, 250000]
    const out = new URL(`../models/den-empower-field${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    await Bun.write(out, glb)
    if (triangles > maxT || glb.length > maxB) console.error('BUDGET')
  }
}
