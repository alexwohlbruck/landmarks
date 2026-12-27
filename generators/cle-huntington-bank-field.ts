/**
 * Huntington Bank Field, Cleveland (NFL, Cleveland Browns; opened 1999 as
 * Cleveland Browns Stadium, HOK Sport; FirstEnergy Stadium 2013 to 2023):
 * procedural, CC0-1.0, no textures. Writes the low model and the detail model.
 *   bun generators/cle-huntington-bank-field.ts
 *
 * Map frame: x across the field (+x the south-east side, towards downtown),
 * y along it (+y the north-east end), z up, metres. Placed at bearing 56°,
 * the long axis of the field ring (inner way/172658199). Anchor: area
 * centroid of the outline way/41020147, -81.699621, 41.506065. Angles θ in
 * the tables run clockwise from the north-east end about C, the centre of
 * the field ring.
 *
 * z = 0 is the field, which is the map's. The plazas round the stadium lie
 * 6.2 m above it (lidar) and the map's terrain carries that pit, so
 * `elevation` is 0 and the walls start at z = 0 behind the map's ground.
 *
 * Evidence
 * - OSM: building=stadium relation/2305349 (outer way/41020147, inner
 *   way/172658199, the field). No parts are mapped.
 * - USGS 3DEP lidar OH_Statewide_Phase1_1_2019 (1 m grid): the tables BOWL,
 *   SE2, NW2, SE, NW; the tips of the canopy frames; the plans and heights
 *   of the end buildings, terraces, landings and escalators.
 * - USGS NAIP aerial of 26 May 2023 (m_4108127_sw_17_030_20230526): plan,
 *   aisles and stair mouths, orange seats, and the brown, white and brown
 *   sections in the lower north-east end. No photo shows those seats empty,
 *   so only the three whole sections the aerial resolves are drawn.
 * - Photos (Wikimedia Commons):
 *   - "NASA's Inspiration Tour at Huntington Bank Field
 *     (GRC-2026-C-06382).jpg", NASA, public domain (2026): the north-east
 *     board, the dark block and the bank's green name.
 *   - "Browns Versus Packers.jpg", Fdy3k, CC BY-SA 4.0 (21 September 2025):
 *     the same name over the south-west board.
 *   - "Monster Jam Browns Stadium 2023.jpg" (3 June 2023) and "Faceoff on
 *     the Lake 1.jpg" (18 February 2023), JonRidinger, CC BY-SA 4.0: both
 *     boards, the blocks and the terraces beside them, the tiers.
 *   - "Cleveland Browns stadium from Convention Center.png", Cards84664,
 *     CC BY-SA 4.0 (26 March 2023): the city side, escalator, east corner.
 *   - "FirstEnergy Stadium upper deck panorama.png", Cards84664, CC BY-SA
 *     4.0 (19 September 2021) and "FirstEnergy Stadium panorama 2016.jpg",
 *     JonRidinger, CC BY-SA 4.0 (2016): the bowl.
 *   - "Cleveland Browns Stadium 2012.jpg", Erik Drost, CC BY 2.0: the gate,
 *     its Y columns, the glazing bars, the frames.
 *   - "Blue Angels at the 2024 Cleveland National Air Show, Ohio, US55.jpg",
 *     Erik Drost, CC BY 2.0 (2024): the frames and the gantry close up.
 *   - "Cleveland National Air Show (51444226105) (Browns Stadium).jpg", Erik
 *     Drost, CC BY 2.0 (2021): the lake side and the south-west building.
 *
 * Measured: all plans and heights from the lidar above.
 * Scaled from photos: the boards' outlines, the blocks, the lettering, the
 * gate's columns and header, the girders' depth, the plant room under the
 * city stand's overhang.
 * Estimated: heights between the lidar steps (club front, suite glass), the
 * glazing bars' spacing, the glass in the end buildings' street walls (no
 * photo shows the north-east one squarely), the escalators' boxes, the
 * steps (three to four real rows each).
 * Left out: advertising, banners and what the boards show; the name over
 * the city gate (only photos with former names were found, so its panel is
 * plain); the canopies' roof lettering of 2023 (former name); the red
 * steelwork under the corner decks, loudspeakers, flagpoles, the field.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant, FLOODLIGHT } from './palette'
import { rayHit, triangulate, type XY } from './dc-nationals-park'
import { Pen, strokes, type Pt } from './lettering'

// OSM in this frame (bearing 56°, about the anchor): the field ring, inner way/172658199, whose edge is the field wall.
const FIELD_SMOOTH: XY[] = [[-24.7, 63.0], [-26.8, 62.0], [-28.7, 60.1], [-29.9, 58.0], [-32.6, 46.2], [-34.7, 35.1], [-36.3, 23.9], [-37.1, 12.1], [-37.1, 1.2], [-36.9, -10.4], [-36.1, -21.4], [-34.7, -32.8], [-29.8, -55.1], [-27.8, -57.7], [-23.8, -59.8], [-11.3, -61.1], [-0.3, -61.6], [11.2, -61.6], [22.6, -60.9], [34.5, -59.5], [37.7, -58.2], [41.0, -55.0], [43.6, -43.6], [45.4, -32.2], [47.0, -20.9], [48.0, -9.9], [48.4, 1.9], [47.9, 13.0], [47.0, 24.3], [45.6, 35.5], [43.7, 46.8], [41.1, 57.7], [39.4, 60.9], [37.0, 63.3], [34.9, 64.1], [34.6, 62.1], [22.1, 63.7], [10.7, 64.1], [-0.5, 63.9], [-12.0, 63.2], [-24.1, 61.6]]
// ---------------------------------------------------------------------------
// The measured rings: r from C by the angle θ, clockwise from the north-east end.
/** Centre of the field ring and of the measuring rays. */
const C: XY = [5.6, 1.2]
const norm = (a: number) => ((a % 360) + 360) % 360
const dirOf = (a: number): XY => [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)]
type Ring = (a: number) => number
/** Catmull-Rom through a table's column; held at the ends, or closed round the circle. */
function tab(rows: number[][], a: number, col: number, closed = false) {
  const n = rows.length, x = closed ? norm(a) : Math.max(rows[0][0], Math.min(rows[n - 1][0], norm(a)))
  const p = (k: number): [number, number] => {
    if (!closed) { const r = rows[Math.max(0, Math.min(n - 1, k))]; return [r[0], r[col]] }
    const t = Math.floor(k / n), r = rows[k - t * n]
    return [r[0] + t * 360, r[col]]
  }
  let i = 0
  while (i < n - (closed ? 1 : 2) && x > p(i + 1)[0]) i++
  const [a0, a1, a2, a3] = [p(i - 1), p(i), p(i + 1), p(i + 2)], h = a2[0] - a1[0], t = (x - a1[0]) / h
  const m1 = ((a2[1] - a0[1]) / (a2[0] - a0[0])) * h, m2 = ((a3[1] - a1[1]) / (a3[0] - a1[0])) * h, t2 = t * t, t3 = t2 * t
  return (2 * t3 - 3 * t2 + 1) * a1[1] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * a2[1] + (t3 - t2) * m2
}
/** [θ, club front r, height of the lower bowl's back row], lidar every 5°. */
const BOWL: number[][] = [
  [0, 87, 8.3], [5, 87, 8.3], [10, 88, 8.3], [15, 89, 8.3], [20, 90, 8.3], [25, 91, 7.9], [30, 88.5, 7.4], [35, 84, 7],
  [40, 80.5, 6.5], [45, 75.5, 6.1], [50, 72, 6.1], [55, 68.5, 6.1], [60, 66, 6.1], [65, 63.5, 6.1], [70, 62, 6.1], [75, 61.5, 6.1],
  [80, 60.5, 6.1], [85, 60, 6.1], [90, 60, 6.1], [95, 60, 6.1], [100, 60.5, 6.1], [105, 61.5, 6.1], [110, 63, 6.1], [115, 64, 6.1],
  [120, 66.5, 6.1], [125, 69.5, 6.1], [130, 72.5, 6.1], [135, 76.5, 6.1], [140, 81.5, 6.5], [145, 85, 7], [150, 88, 7.4], [155, 89.5, 7.9],
  [160, 91, 8.3], [165, 89.5, 8.3], [170, 88.5, 8.3], [175, 87, 8.3], [180, 87.5, 8.3], [185, 87.5, 8.3], [190, 88, 8.3], [195, 89.5, 8.3],
  [200, 90.3, 8.4], [205, 91, 8.4], [210, 91.5, 8.4], [215, 89.5, 8.4], [220, 86, 8.4], [225, 83, 8.4], [230, 78.5, 8.4], [235, 74.5, 8.4],
  [240, 72, 8.4], [245, 69.5, 8.4], [250, 67.5, 8.4], [255, 67, 8.4], [260, 66, 8.4], [265, 65, 8.4], [270, 65.5, 8.4], [275, 65.5, 8.4],
  [280, 66, 8.4], [285, 67, 8.4], [290, 68.5, 8.4], [295, 70, 8.4], [300, 72.5, 8.4], [305, 75, 8.4], [310, 78.5, 8.4], [315, 83, 8.4],
  [320, 86.5, 8.4], [325, 90.5, 8.4], [330, 91.5, 8.4], [335, 91, 8.4], [340, 90.5, 8.3], [345, 89, 8.3], [350, 88, 8.3], [355, 86.5, 8.3],
]
/** Back of the second tier, where the upper decks begin: [θ, r]. */
const SE2: number[][] = [[35, 99], [40, 96.5], [45, 93.5], [50, 89.5], [55, 86], [60, 82.5], [65, 79.5], [70, 77.5], [75, 76.6], [80, 75.6], [85, 75], [90, 74.8], [95, 75.3], [100, 76], [105, 76.7], [110, 78], [115, 80.2], [120, 82.8], [125, 86.4], [130, 90], [135, 94], [140, 98], [145, 101]]
const NW2: number[][] = [[205, 101.5], [210, 100.8], [215, 99.3], [220, 96.8], [225, 93.3], [230, 89], [235, 85.4], [240, 82.6], [245, 80], [250, 77.8], [255, 76.6], [260, 75.6], [265, 75], [270, 74.6], [275, 74.8], [280, 75.8], [285, 76.8], [290, 78.3], [295, 80], [300, 82.4], [305, 85.4], [310, 89.5], [315, 94], [320, 97.6], [325, 100.2], [330, 101.4], [335, 101.2]]
/** The canopies: [θ, front r, back r, outer wall r], lidar. */
const SE: number[][] = [[38, 114.5, 130, 133.5], [42, 113, 128.3, 132.5], [46, 110.5, 125.6, 130.6], [50, 107.3, 122.8, 127.6], [54, 104, 119.5, 123.8], [58, 101.2, 116.2, 121.8], [62, 98.7, 113.5, 118.6], [66, 96.7, 111.2, 116.2], [70, 95.2, 109.5, 114.2], [74, 93.7, 108, 112.4], [78, 92.6, 106.9, 111], [82, 91.8, 106.1, 110.4], [86, 91.2, 105.5, 109.8], [90, 91, 105.2, 109.4], [94, 91.2, 105.5, 109.8], [98, 91.8, 106.3, 110.6], [102, 92.7, 107.2, 111.6], [106, 93.7, 108.3, 112.8], [110, 95, 109.8, 114.4], [114, 96.7, 111.6, 116.4], [118, 99, 113.9, 119.6], [122, 101.6, 116.9, 122.6], [126, 104.6, 120.3, 125.8], [130, 107.9, 123.6, 128.6], [134, 111, 126.2, 131.4], [138, 113.6, 128.6, 133.6], [142, 116, 131.2, 135]]
const NW: number[][] = [[206, 118.4, 132, 137.6], [210, 118, 131.6, 137.4], [214, 116.8, 130.8, 136.4], [218, 114.9, 129.6, 135.4], [222, 112.9, 127.9, 133.8], [226, 110.4, 125.5, 131.6], [230, 107.3, 122.5, 128.8], [234, 104, 119.3, 125], [238, 101, 116.2, 121.8], [242, 98.4, 113.8, 119.6], [246, 96.3, 111.2, 117.6], [250, 94.7, 109.6, 116], [254, 93.4, 108.4, 114], [258, 92.4, 107, 112.6], [262, 91.6, 106.1, 112], [266, 91.1, 105.6, 111.8], [270, 90.9, 105.4, 112.2], [274, 91.2, 105.8, 112], [278, 91.8, 106.4, 112], [282, 92.8, 107.1, 112.8], [286, 93.9, 108.2, 114.2], [290, 95.1, 110, 116.4], [294, 96.7, 111.7, 117.8], [298, 99, 114.4, 119.6], [302, 101.7, 117.1, 122.4], [306, 104.8, 120.3, 125.8], [310, 108, 123.6, 129], [314, 110.9, 126.4, 132], [318, 113.5, 128.8, 134.2], [322, 115.5, 130.8, 136.4], [326, 117, 131.7, 138], [330, 117.9, 132, 137.6], [334, 118.2, 132, 137.6]]
/** The canopy frames, one to a structural bay (lidar): the angle of each tip. */
const TIPS_SE = [44.5, 50.5, 57, 63.5, 71, 78.5, 86, 93.5, 101.5, 109, 116.3, 123, 129.3, 135.5]
const TIPS_NW = [211.5, 217.8, 224.3, 230.3, 237, 243.5, 251, 258.3, 266, 273.5, 281.7, 289, 296, 303, 309, 315.5, 322, 328]
const rField: Ring = (a) => rayHit(FIELD_SMOOTH, C, dirOf(norm(a)))
const col = (rows: number[][], k: number, closed = false): Ring => (a) => tab(rows, a, k, closed)

// ---------------------------------------------------------------------------
// Stations: planes square to a superellipse through the middle of the tiers,
// so the aisles and frames stand square to the stands. u = 0 is the middle of
// the north-east end, 0.5 the city side, ±1 the south-west end, -0.5 the
// lake side.
type Station = { p: XY; d: XY }
const MID: XY[] = [], NRM: XY[] = [], CUM: number[] = [0]
{
  const A = 72, B = 94, n = 2.8, N = 4000
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI, s = Math.sin(t), c = Math.cos(t)
    const q: XY = [A * Math.abs(s) ** (2 / n), Math.sign(c) * B * Math.abs(c) ** (2 / n)]
    const g: XY = [Math.abs(q[0] / A) ** (n - 1) / A, (Math.sign(c) * Math.abs(q[1] / B) ** (n - 1)) / B], l = Math.hypot(g[0], g[1])
    MID.push(q); NRM.push([g[0] / l, g[1] / l])
    if (i) CUM.push(CUM[i - 1] + Math.hypot(q[0] - MID[i - 1][0], q[1] - MID[i - 1][1]))
  }
}
function station(u: number): Station {
  const w = ((((u + 1) % 2) + 2) % 2) - 1, s = Math.abs(w) * CUM[CUM.length - 1]
  let lo = 0, hi = CUM.length - 1
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (CUM[m] <= s) lo = m; else hi = m }
  const f = (s - CUM[lo]) / (CUM[hi] - CUM[lo] || 1), g = w < 0 ? -1 : 1
  const d: XY = [NRM[lo][0] + (NRM[hi][0] - NRM[lo][0]) * f, NRM[lo][1] + (NRM[hi][1] - NRM[lo][1]) * f], l = Math.hypot(d[0], d[1])
  return { p: [C[0] + g * (MID[lo][0] + (MID[hi][0] - MID[lo][0]) * f), C[1] + MID[lo][1] + (MID[hi][1] - MID[lo][1]) * f], d: [(g * d[0]) / l, d[1] / l] }
}
const angleOf = (q: XY) => norm((Math.atan2(q[0] - C[0], q[1] - C[1]) * 180) / Math.PI)
const on = (S: Station, s: number): XY => [S.p[0] + S.d[0] * s, S.p[1] + S.d[1] * s]
/** Distance along station S (from its middle point) where it meets ring f. */
function meet(S: Station, f: Ring) {
  let lo = -45, hi = 75
  for (let i = 0; i < 44; i++) { const m = (lo + hi) / 2, q = on(S, m); if (Math.hypot(q[0] - C[0], q[1] - C[1]) < f(angleOf(q))) lo = m; else hi = m }
  return (lo + hi) / 2
}
/** The station through a plan point. */
function through(q: XY) {
  const g = q[0] < C[0] ? -1 : 1, x = C[0] + Math.abs(q[0] - C[0])
  let lo = 0, hi = 1
  for (let i = 0; i < 44; i++) { const m = (lo + hi) / 2, S = station(m); if ((x - S.p[0]) * S.d[1] - (q[1] - S.p[1]) * S.d[0] > 0) lo = m; else hi = m }
  return (g * (lo + hi)) / 2
}

type P2 = [number, number] // [s, z] in a station's plane
const at3 = (S: Station, [s, z]: P2): V3 => { const q = on(S, s); return [q[0], q[1], z] }

// ---------------------------------------------------------------------------
// Solids.
type Parts = Record<'panel' | 'trim' | 'orange' | 'brown' | 'glass' | 'sign' | 'lamp', Part>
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
    upright(g.panel, [c[0] + (e[0] * k * (w + 0.3)) / 2, c[1] + (e[1] * k * (w + 0.3)) / 2], S.d, (sb - s0 + 0.5) / 2, 0.17, z0, hb + 0.75, [4])
  }
  upright(g.brown, on(S, (s0 - 0.15 + sb) / 2), S.d, (sb - s0 + 0.15) / 2 + 0.15, w / 2, z0, hb - 0.2, [1, 2, 3])
}


/** A closed solid over a plan polygon, its top a function of the place. */
function slab(poly: XY[], z0: number, top: (q: XY) => number, side: Part, roof: Part, under = false) {
  let area = 0
  poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; area += a[0] * b[1] - b[0] * a[1] })
  const q = area < 0 ? [...poly].reverse() : poly
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; quad4(side, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], top(b)], [a[0], a[1], top(a)]) })
  for (const [i, j, k] of triangulate(q)) {
    tri(roof, [...q[i], top(q[i])], [...q[j], top(q[j])], [...q[k], top(q[k])])
    if (under) tri(side, [...q[i], z0], [...q[k], z0], [...q[j], z0])
  }
}

// ---------------------------------------------------------------------------
// The stand ends, as the lidar cuts them, and the grid of stations round the bowl.
const cutAt = (p: XY, dx: number, dy: number) => { const l = Math.hypot(dx, dy); return { S: { p, d: [dx / l, dy / l] as XY }, u: through(p) } }
const CUT = {
  f: cutAt([42, -95], 0.3, -0.95), // the south-west end stand's city side
  b: cutAt([-43, -104], -13, -30), // lake stand, south-west end
  a: cutAt([-42.2, 104], -6, 24), // lake stand, north-east end
  c: cutAt([42, 95], 0.3, 0.95), // the north-east end stand's city side
  d: cutAt([69, 92], 1, 0.94), // city stand, north-east end
  e: cutAt([74, -93], 0.69, -0.72), // city stand, south-west end
}
const BAYS = 40, HALF = 1 / BAYS
type M = { S: Station; u: number; k: number; cut: string; sF: number; sC: number; zl: number }
/** k counts half bays: the bowl's aisles stand at odd k, the upper tiers' at even k; -99 at a cut. */
const GRID: M[] = []
{
  const cuts = Object.entries(CUT).map(([cut, { S, u }]) => ({ cut, S, u: u > CUT.f.u - 1e-9 && cut !== 'f' ? u - 2 : cut === 'f' ? u - 2 : u }))
  const all = [...cuts.map((c) => ({ ...c, k: -99 }))]
  for (let k = -BAYS * 2; k <= BAYS * 2; k++) {
    const u = k * HALF
    if (u <= CUT.f.u - 2 || u >= CUT.f.u || cuts.some((c) => Math.abs(c.u - u) < HALF * 0.55)) continue
    all.push({ cut: '', S: station(u), u, k })
  }
  all.sort((x, y) => x.u - y.u)
  all.push({ ...all[0], u: all[0].u + 2 })
  const club = col(BOWL, 1, true), zl = col(BOWL, 2, true)
  for (const x of all) { const sC = meet(x.S, club); GRID.push({ ...x, sF: meet(x.S, rField), sC, zl: zl(angleOf(on(x.S, sC))) }) }
  // no station may cross a cut beside it on the bowl's seats, or come too near
  const gap = (A: M, B: M, s: (m: M) => number) => { const a = on(A.S, s(A)), b = on(B.S, s(B)); return (b[0] - a[0]) * A.S.d[1] - (b[1] - a[1]) * A.S.d[0] }
  for (let i = 0; i + 1 < GRID.length; i++) {
    const [A, B] = [GRID[i], GRID[i + 1]]
    if ((A.k === -99) !== (B.k === -99) && Math.min(gap(A, B, (m) => m.sF), gap(A, B, (m) => m.sC + 1.8)) < 1.45) { GRID.splice(A.k === -99 ? i + 1 : i, 1); i = Math.max(-1, i - 2) }
  }
  // a bay left wide by that is fanned out again, without aisles
  for (let i = GRID.length - 2; i >= 0; i--) {
    const [A, B] = [GRID[i], GRID[i + 1]], n = Math.ceil(gap(A, B, (m) => m.sC + 25) / 9.5)
    const far = (m: M) => on(m.S, m.sC + 40), mix = (p: XY, q: XY, t: number): XY => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
    for (let j = n - 1; j > 0; j--) {
      const t = j / n, p = mix(on(A.S, A.sF), on(B.S, B.sF), t), q = mix(far(A), far(B), t), l = Math.hypot(q[0] - p[0], q[1] - p[1])
      const S: Station = { p, d: [(q[0] - p[0]) / l, (q[1] - p[1]) / l] }, sC = meet(S, club)
      GRID.splice(i + 1, 0, { S, u: A.u + (B.u - A.u) * t, k: -99, cut: '', sF: meet(S, rField), sC, zl: zl(angleOf(on(S, sC))) })
    }
  }
}
const END_Y = 104.6 // back row of the end stands' upper tier

type Side = { up: Ring; front: Ring; back: Ring; wall: Ring; zc: number; z2: number }
const CITY: Side = { up: col(SE2, 1), front: col(SE, 1), back: col(SE, 2), wall: col(SE, 3), zc: 13.7, z2: 20.7 }
const LAKE: Side = { up: col(NW2, 1), front: col(NW, 1), back: col(NW, 2), wall: col(NW, 3), zc: 14.7, z2: 18.7 }
type U = M & { s2: number; sCF: number; sCB: number; sO: number; zc: number; z2: number }
const upperOf = (m: M, d: Side): U => ({ ...m, s2: meet(m.S, d.up), sCF: meet(m.S, d.front), sCB: meet(m.S, d.back), sO: meet(m.S, d.wall), zc: d.zc, z2: d.z2 })

const lowerA = (m: M): Flight => ({ s0: m.sF + 0.35, z0: 1.3, s1: m.sF + (m.sC + 1.8 - m.sF) * 0.68, z1: 1.3 + (m.zl - 1.3) * 0.66 })
const lowerB = (m: M): Flight => { const a = lowerA(m); return { s0: a.s1 + 1.5, z0: a.z1, s1: m.sC + 1.8, z1: m.zl } }
const second = (m: U): Flight => ({ s0: m.sC + 0.9, z0: m.zc, s1: m.s2 + 1.5, z1: m.z2 })
const DECK = 27, CANOPY = 49.8, RAIL = 53.1
const deck = (m: U): Flight => { const s0 = m.s2 + 1.2, s1 = m.sCB - 1.3; return { s0, z0: DECK, s1, z1: DECK + ((36.8 - DECK) * (s1 - s0)) / (m.sCF - s0) } }

/** What the street wall is over a bay: the city side's gate between two towers, and glass bays. */
function look(m: U) {
  const q = on(m.S, m.sO), y = Math.abs(q[1] - 1.5), city = q[0] > 0
  return { gate: city && y < 37.5, tower: city && y >= 37.5 && y < 44.5, roof: city ? (y < 44.5 ? 32.6 : 27.4) : y < 53 ? 32.6 : 28 }
}
type Look = ReturnType<typeof look>
function outer(m: U, k: Look): P2[] {
  const f = deck(m), t = (f.z1 - f.z0) / (f.s1 - f.s0), z = f.z1 - 1.5, zi = k.roof + 2.2
  const o = m.sO + (k.gate || k.tower ? 0.8 : 0), w = k.gate ? 4.6 : k.tower ? 0 : 0.5
  return [[m.sCB - 0.8, f.z1], [m.sCB - 0.8, z], [m.sCB - 0.8 - (z - zi) / t, zi], [m.sCB - 0.8 - (z - zi) / t, k.roof], [o, k.roof],
    [o, k.gate ? 26.4 : k.roof - 1.4], [o - w, k.gate ? 26.4 : k.roof - 1.4], [o - w, 9.4], [o, 9.4], [o, 0]]
}

export function build(detail: boolean) {
  const g: Parts = { panel: new Part(), trim: new Part(), orange: new Part(), brown: new Part(), glass: new Part(), sign: new Part(), lamp: new Part() }
  const grid = detail ? GRID : GRID.filter((m) => m.k === -99 || Math.abs(m.k) % 2 === 1) // the low model has one chord to a section
  const at0 = (c: string) => grid.findIndex((m) => m.cut === c)
  const N = detail ? { a: 6, b: 3, c: 4, u: 10, e: 5 } : { a: 1, b: 1, c: 1, u: 1, e: 1 }
  const plain = (p: Part) => (): [number, number, Part][] => [[0, 1, p]]
  const tier = (A: Station, a: Flight, B: Station, b: Flight, n: number, p: Part) => {
    if (detail) rows(A, a, B, b, n, plain(p))
    else quad4(p, at3(A, [a.s0, a.z0]), at3(B, [b.s0, b.z0]), at3(B, [b.s1, b.z1]), at3(A, [a.s1, a.z1]))
  }
  const fine = (f: Flight, n: number): P2[] => {
    if (!detail) return [[f.s0, f.z0], [f.s1, f.z1]]
    const o: P2[] = []
    for (let j = 0; j < n; j++) { const [r, z] = tread(f, n, j); o.push([r, j ? tread(f, n, j - 1)[1] : f.z0], [r, z]) }
    return [...o, [f.s1, f.z1]]
  }
  const seg = (from: string, to: string) => { const i = at0(from), j = to === 'f' ? grid.length - 1 : at0(to); return grid.slice(i, j + 1) }
  const each = <T extends M>(ms: T[], f: (A: T, B: T, i: number) => void) => { for (let i = 0; i + 1 < ms.length; i++) f(ms[i], ms[i + 1], i) }

  // The lower bowl, all the way round. The three middle sections of the
  // north-east end have brown, white and brown seats (NAIP, 26 May 2023).
  each(grid, (A, B) => {
    const h = detail ? 0.5 : 1, k = A.k > -99 ? A.k + h : B.k > -99 ? B.k - h : 99
    const seats = Math.abs(k) < 1 ? g.trim : Math.abs(k) < 3 ? g.brown : g.orange
    bay(A.S, [[A.sF, 0], [A.sF, 1.3], [A.sF + 0.35, 1.3]], B.S, [[B.sF, 0], [B.sF, 1.3], [B.sF + 0.35, 1.3]], [g.brown, g.brown])
    const a = lowerA(A), b = lowerA(B), a2 = lowerB(A), b2 = lowerB(B)
    if (detail) {
      tier(A.S, a, B.S, b, N.a, seats)
      bay(A.S, [[a.s1, a.z1], [a2.s0, a2.z0]], B.S, [[b.s1, b.z1], [b2.s0, b2.z0]], [g.panel])
      tier(A.S, a2, B.S, b2, N.b, seats)
    } else tier(A.S, { ...a, s1: a2.s1, z1: a2.z1 }, B.S, { ...b, s1: b2.s1, z1: b2.z1 }, 1, seats)
  })
  const lowerSection = (m: M): P2[] => [[m.sF, 0], [m.sF, 1.3], ...(detail ? [...fine(lowerA(m), N.a), ...fine(lowerB(m), N.b)] : [[m.sF + 0.35, 1.3], [m.sC + 1.8, m.zl]] as P2[])]

  // The end stands' upper tier, up to the end buildings.
  for (const [from, to, y] of [['a', 'c', END_Y], ['f', 'b', -END_Y]] as const) {
    const ms = seg(from, to).map((m): U => ({ ...m, s2: (y - m.S.p[1]) / m.S.d[1] - 1.5, sCF: 0, sCB: 0, sO: 0, zc: 14.6, z2: 22 }))
    const P = (m: U): P2[] => { const f = second(m); return [[m.sC + 1.8, m.zl], [m.sC + 1.8, 12.8], [m.sC, 12.8], [m.sC, 14.6], [f.s0, 14.6], [f.s1, 22], [f.s1, 0]] }
    each(ms, (A, B) => { bay(A.S, P(A), B.S, P(B), [g.glass, g.panel, g.panel, g.panel, null, g.panel]); tier(A.S, second(A), B.S, second(B), N.e, g.orange) })
    for (const [m, s] of [[ms[ms.length - 1], 1], [ms[0], -1]] as [U, 1 | -1][]) cap(m.S, [...lowerSection(m), ...P(m).slice(1, 4), ...fine(second(m), N.e), [second(m).s1, 0]], g.panel, s)
    if (detail) furnish(ms, 0)
  }
  // The open corners towards the city: seats on up to a low wall (lidar 11 to 14 m).
  for (const [from, to] of [['c', 'd'], ['e', 'f']] as const) {
    const ms = seg(from, to).map((m) => ({ ...m, sE: Math.max(m.sC + 6, meet(m.S, (a) => (a < 90 ? 106 : 108))) }))
    const F = (m: M & { sE: number }): Flight => ({ s0: m.sC + 2.8, z0: m.zl, s1: m.sE, z1: 13.6 })
    each(ms, (A, B) => {
      const P = (m: M & { sE: number }): P2[] => [[m.sC + 1.8, m.zl], [m.sC + 2.8, m.zl], [m.sE, 13.6], [m.sE, 14.7], [m.sE + 0.45, 14.7], [m.sE + 0.45, 0]]
      bay(A.S, P(A), B.S, P(B), [g.panel, null, g.panel, g.panel, g.panel])
      tier(A.S, F(A), B.S, F(B), N.e, g.orange)
    })
    if (detail) ms.forEach((m, i) => { if (i && i < ms.length - 1 && m.k !== -99 && Math.abs(m.k) % 2 === 1) aisle(g.panel, m.S, F(m), N.e) })
  }

  // -------------------------------------------------------------------------
  // The two sideline stands.
  for (const [from, to, side, tips] of [['b', 'a', LAKE, TIPS_NW], ['d', 'e', CITY, TIPS_SE]] as const) {
    const ms = seg(from, to).map((m) => upperOf(m, side))
    const looks = ms.slice(1).map((m, i) => { const S = station((ms[i].u + m.u) / 2); return look(upperOf({ ...m, S }, side)) })
    const P = (m: U): P2[] => { const f = second(m), d = deck(m); return [[m.sC + 1.8, m.zl], [m.sC + 1.8, m.zc - 1.9], [m.sC, m.zc - 1.9], [m.sC, m.zc], [f.s0, f.z0], [f.s1, f.z1], [f.s1, 25], [m.s2, 25], [m.s2, DECK], [d.s0, DECK], [d.s1, d.z1]] }
    const inParts = [g.glass, g.panel, g.panel, g.panel, null, g.glass, g.panel, g.panel, g.panel, null, g.panel]
    const outParts = (k: Look) => [g.panel, g.panel, g.glass, g.panel, g.panel, g.panel, k.tower ? g.panel : g.glass, g.panel, g.panel]
    each(ms, (A, B, i) => {
      const k = looks[i]
      bay(A.S, [...P(A), ...outer(A, k)], B.S, [...P(B), ...outer(B, k)], [...inParts, ...outParts(k)])
      tier(A.S, second(A), B.S, second(B), N.c, g.orange)
      tier(A.S, deck(A), B.S, deck(B), N.u, g.orange)
      if (i) {
        const p = outer(A, looks[i - 1]), q = outer(A, k)
        if (p.some((v, j) => Math.hypot(v[0] - q[j][0], v[1] - q[j][1]) > 1e-6)) bay(A.S, p, A.S, q, outParts(k).map(() => g.panel))
      }
    })
    for (const [m, k, s] of [[ms[0], looks[0], -1], [ms[ms.length - 1], looks[looks.length - 1], 1]] as [U, Look, 1 | -1][])
      cap(m.S, [...lowerSection(m), ...P(m).slice(1, 4), ...fine(second(m), N.c), ...P(m).slice(6, 9), ...fine(deck(m), N.u), ...outer(m, k)], g.panel, s)
    // the canopy, falling a little to the back
    tube(ms, (m) => [[m.sCF - 0.3, 48.5], [m.sCF - 0.3, 50.2], [m.sCB + 0.2, 49.4], [m.sCB + 0.2, 48.1]], g.panel)
    // the lighting gantry along its front edge
    tube(ms, (m) => [[m.sCF - 0.2, RAIL - 0.45], [m.sCF - 0.2, RAIL], [m.sCF + 0.25, RAIL], [m.sCF + 0.25, RAIL - 0.45]], g.trim)
    if (detail) {
      tube(ms, (m) => [[m.sCF - 0.15, 51.4], [m.sCF - 0.15, 51.7], [m.sCF + 0.15, 51.7], [m.sCF + 0.15, 51.4]], g.trim)
      tube(ms, (m) => [[m.sCF + 2.0, 52.3], [m.sCF + 2.0, 52.65], [m.sCF + 2.35, 52.65], [m.sCF + 2.35, 52.3]], g.trim)
    }
    ms.forEach((m, i) => {
      const o = i === 0 ? 0.25 : i === ms.length - 1 ? -0.25 : 0, S: Station = { p: [m.S.p[0] + m.S.d[1] * o, m.S.p[1] - m.S.d[0] * o], d: m.S.d }
      if (detail || i % 3 === 0) upright(g.trim, on(S, m.sCF + 0.02), [S.d[1], -S.d[0]], 0.19, 0.16, 49.9, RAIL - 0.4, [4, 5])
      if (!detail) return
      upright(g.trim, on(S, m.sCF + 2.17), [S.d[1], -S.d[0]], 0.15, 0.15, 49.7, 52.35, [4, 5])
      beam(g.trim, at3(S, [m.sCF + 0.2, 52.5]), at3(S, [m.sCF + 2.05, 52.45]), 0.22, 0.22, Z, [0, 1])
    })
    if (detail) each(ms, (A, B) => { for (const t of [0.27, 0.73]) { // the lamps: a row of heads under the rail
      const p: XY = [A.S.p[0] + (B.S.p[0] - A.S.p[0]) * t, A.S.p[1] + (B.S.p[1] - A.S.p[1]) * t], d0: XY = [A.S.d[0] + (B.S.d[0] - A.S.d[0]) * t, A.S.d[1] + (B.S.d[1] - A.S.d[1]) * t], l = Math.hypot(...d0), S: Station = { p, d: [d0[0] / l, d0[1] / l] }
      const n = uni([-S.d[0], -S.d[1], -0.5]), e: V3 = [S.d[1], -S.d[0], 0]
      const c = at3(S, [meet(S, side.front) - 0.55, 50.95])
      block(g.trim, c, e, n, crs(e, n), [1.35, 0.25, 0.5])
      g.lamp.lens(add3(c, e, -1.2), add3(c, e, 1.2), 0.76, n, 0.31)
    } })

    // the raking frames: white tapering girders from the base building's roof
    // to a point beyond the canopy, one to each structural bay (tips from the lidar)
    const fr = tips.map((a) => { const q = dirOf(a), r = side.back(a) + 4.6, u = through([C[0] + q[0] * r, C[1] + q[1] * r]); return upperOf({ ...ms[0], u, S: station(u) }, side) })
    const inset = (m: U, o: number): U => ({ ...m, S: { p: [m.S.p[0] + m.S.d[1] * o, m.S.p[1] - m.S.d[0] * o], d: m.S.d } })
    const all = [inset(ms[0], 0.3), ...fr, inset(ms[ms.length - 1], -0.3)]
    all.forEach((m) => {
      const zr = look(m).roof - 0.05, b = m.sCB, e: V3 = [m.S.d[1], -m.S.d[0], 0]
      const poly: Pt[] = [[b + 4.6, 46.0], [b - 0.2, 50.1], [b - 2.6, 50.1], [b - 2.6, 43.2], [b - 11.6, zr + 2.8], [b - 11.6, zr], [b - 9.8, zr], [b - 9.8, zr + 1.8]]
      if (detail) beam(g.panel, at3(m.S, [m.sCF + 2.6, 50.0]), at3(m.S, [b + 0.1, 49.5]), 0.5, 0.36) // its rib on the canopy's roof (NAIP)
      plate(g.trim, poly, (s, z, w) => add3(at3(m.S, [s, z]), e, w - 0.45), 0.9, true)
    })
    all.forEach((A, i) => {
      if (i + 1 === all.length) return
      const B = all[i + 1], q = (s: number, z: number, t: number): V3 => { const a = at3(A.S, [A.sCB + s, z]), b = at3(B.S, [B.sCB + s, z]); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z] }
      // the edge truss between them
      beam(g.trim, q(1.2, 48.9, 0), q(1.2, 48.9, 1), 0.5, 0.5, Z, i === 0 || i === all.length - 2 ? [] : [0, 1])
      if (!detail) return
      beam(g.trim, q(1.2, 46.4, 0), q(1.2, 46.4, 1), 0.45, 0.45, Z, i === 0 || i === all.length - 2 ? [] : [0, 1])
      for (let j = 0; j < 6; j++) beam(g.trim, q(1.2, j % 2 ? 48.8 : 46.5, j / 6 + 0.01), q(1.2, j % 2 ? 46.5 : 48.8, (j + 1) / 6 - 0.01), 0.3, 0.3, Z, [0, 1])
      // the shallow gables between their feet
      const za = look(A).roof + 2.2, zb = look(B).roof + 2.2, zm = Math.max(za, zb) + 1.5, c = q(-9.6, zm, 0.5)
      beam(g.trim, at3(A.S, [A.sCB - 9.9, za]), c, 0.7, 0.55); beam(g.trim, c, at3(B.S, [B.sCB - 9.9, zb]), 0.7, 0.55)
    })

    // the street wall: piers and glazing bars, the city side's gate
    const LINES = detail ? [12.6, 15.8, 19, 22.2] : [17.6]
    each(ms, (A, B, i) => {
      const k = looks[i]
      if (k.tower) return
      for (const z of k.roof > 30 && !k.gate ? [...LINES, ...(detail ? [25.4, 28.6] : [])] : LINES) {
        const h = detail ? 0.2 : 0.4, s = (m: U) => outer(m, k)[7][0]
        const W = (m: U): P2[] => [[s(m) - 0.05, z + h], [s(m) + 0.42, z], [s(m) - 0.05, z - h]]
        bay(A.S, W(A), B.S, W(B), [g.trim, g.trim])
        const E = (m: U): P2[] => [[s(m), z + h * 0.89], [s(m) + 0.42, z], [s(m), z - h * 0.89]]
        if (i === 0) { const [a, b, c] = E(A).map((q) => at3(A.S, q)); tri(g.trim, a, b, c); tri(g.trim, a, c, b) }
        if (i === ms.length - 2) { const [a, b, c] = E(B).map((q) => at3(B.S, q)); tri(g.trim, a, b, c); tri(g.trim, a, c, b) }
      }
    })
    ms.forEach((m, i) => {
      if (i === 0 || i === ms.length - 1) return
      const k = looks[i], l = looks[i - 1], e: XY = [m.S.d[1], -m.S.d[0]]
      if (k.gate && l.gate) { // Y columns before the gate's glass
        const s = m.sO - 0.7
        upright(g.trim, on(m.S, s), e, 0.6, 0.6, 5, detail ? 18.6 : 26.5, [4])
        if (detail) for (const w of [-1, 1]) beam(g.trim, add3(at3(m.S, [s, 17.6]), [e[0], e[1], 0], w * 0.2), add3(at3(m.S, [s + 0.6, 26.6]), [e[0], e[1], 0], w * 3.1), 0.9, 0.8, [m.S.d[0], m.S.d[1], 0], [0, 1])
        return
      }
      if (k.gate || l.gate || k.tower || l.tower || (!detail && i % 2)) return
      const z1 = Math.min(k.roof, l.roof) - 1.3
      block(g.trim, at3(m.S, [m.sO - 0.12, (9.3 + z1) / 2]), [e[0], e[1], 0], [m.S.d[0], m.S.d[1], 0], Z, [detail ? 0.32 : 0.55, 0.45, (z1 - 9.3) / 2])
    })
    if (detail) each(ms, (A, B, i) => { // a thin mullion between two piers
      const k = looks[i], S = station((A.u + B.u) / 2), m = upperOf({ ...A, S }, side)
      if (k.tower || Math.abs(B.u - A.u) > HALF * 1.6) return
      const f = (q: U) => at3(q.S, [outer(q, k)[7][0], (9.35 + z1) / 2]), z1 = (k.gate ? 26.4 : k.roof - 1.4) + 0.05, c = add3(f(A), sub3(f(B), f(A)), 0.5)
      block(g.trim, add3(c, [S.d[0], S.d[1], 0], 0.12), [S.d[1], -S.d[0], 0], [S.d[0], S.d[1], 0], Z, [0.14, 0.34, (z1 - 9.35) / 2], [2, 4, 5])
    })
    if (detail) furnish(ms, 1)
  }
  // the gate's entrance roof, a white slab before the glass
  {
    const ms = seg('d', 'e').map((m) => upperOf(m, CITY)), gate = ms.filter((m, i) => i > 0 && i < ms.length - 1 && Math.abs(on(m.S, m.sO)[1] - 1.5) < 38)
    tube(gate, (m) => [[m.sO - 4, 10.6], [m.sO - 4, 11.3], [m.sO + 2.4, 11.0], [m.sO + 2.4, 10.6]], g.trim)
  }
  // a plant room under the city stand's overhang (photos of 2012 and 2023)
  {
    const S = station(through([C[0] + dirOf(50.5)[0] * 118, C[1] + dirOf(50.5)[1] * 118])), m = upperOf({ ...GRID[0], S }, CITY)
    upright(g.panel, on(S, m.sCB - 3.6), [S.d[1], -S.d[0]], 8.5, 4.2, 27, 33.4, [4])
  }
  // the lake side's two stair towers (lidar 35 to 37 m)
  for (const [y0, y1, x0, x1] of [[-50, -35.5, -106.4, -99], [38.5, 53.5, -106, -98.4]]) {
    slab([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 0, () => 36.4, g.panel, g.panel)
    if (detail) for (const y of [y0 + 3.6, y1 - 3.6]) window2([x0, y], [0, -1], 1.7, [10, 34])
  }

  /** A framed upright window on a wall: c on the wall, e to the reader's right; the reader stands at e turned right. */
  function window2(c: XY, e: XY, hw: number, [z0, z1]: [number, number]) {
    const n: V3 = [e[1], -e[0], 0], E: V3 = [e[0], e[1], 0], P = (u: number, w: number, z: number): V3 => [c[0] + e[0] * u + n[0] * w, c[1] + e[1] * u + n[1] * w, z]
    block(g.glass, P(0, 0.05, (z0 + z1) / 2), E, n, Z, [hw, 0.05, (z1 - z0) / 2], [2])
    for (const s of [-1, 1]) block(g.trim, P(s * hw, 0.13, (z0 + z1) / 2), E, n, Z, [0.16, 0.15, (z1 - z0) / 2 + 0.16], [2])
    for (const z of [z0, (z0 + z1) / 2, z1]) block(g.trim, P(0, 0.12, z), E, n, Z, [hw - 0.1, 0.13, 0.15], [0, 1, 2])
  }

  // -------------------------------------------------------------------------
  // The end buildings (plans and heights from the lidar).
  const flat = (z: number) => () => z
  // North-east: 29.8 m, its lake half 41.2 m, a terrace at 20 m to the street.
  const NEB: XY[] = [[-7, 104.3], [55.5, 104.3], [62, 114.5], [57.5, 119.5], [45, 122.6], [20, 123.5], [-7, 123.6]]
  slab(NEB, 0, flat(29.8), g.panel, g.panel)
  slab([[-43.5, 115.5], [-37.5, 104], [9, 104], [9, 108.5], [1, 113], [-6, 119.5], [-20, 121.5], [-37, 123]], 0, flat(41.2), g.panel, g.panel)
  slab([[-21, 118], [58, 114], [61, 117], [58.5, 121], [50, 124], [33, 125.6], [-21, 125.6]], 0, flat(20), g.panel, g.panel)
  slab([[12, 103.9], [51, 103.9], [51, 109], [12, 109]], 29, flat(40.2), g.panel, g.panel, true) // the board's back
  // South-west: a roof falling from 37.6 m at the stand to 34 m at the
  // street, overhanging an open concourse.
  const roofSW = (q: XY) => 37.6 + ((q[1] + 107.2) / 17.4) * 3.6
  const SWR: XY[] = [[-46, -113.5], [-28, -107.2], [23.5, -107.2], [33, -113.5], [50, -112.5], [60.5, -115], [50, -119.8], [41, -122], [28, -124], [-5, -124.6], [-25, -123.4], [-48, -118.8]]
  const shrink = (P: XY[], d: number): XY[] => P.map(([x, y]) => [x + (x > 0 ? -d : d) * (Math.abs(x) > 40 ? 1 : 0), y < -116 ? y + d : y - d * 0.1])
  slab(SWR, 28, roofSW, g.panel, g.panel, true)
  slab(shrink(SWR, 3.2), 19, flat(28.5), g.glass, g.panel)
  slab(shrink(SWR, 0.9), 0, flat(20), g.panel, g.panel)
  slab([[-43.5, -104], [44, -104], [44, -109], [-43.5, -109]], 0, flat(30.6), g.panel, g.panel)
  if (detail) for (const x of [-38, -25, -12, 1, 14, 27, 40]) { const y = x > 30 ? -120.6 : -123.1 + Math.max(0, (-x - 20) * 0.18); upright(g.trim, [x, y], [1, 0], 0.45, 0.45, 19.9, 28.1) }

  /** Rows of seats on a raised block: from the front edge y0 back to y1. */
  const terrace = (x0: number, x1: number, y0: number, y1: number, zb: number, z0: number, z1: number) => {
    const s = Math.sign(y1 - y0), L = Math.abs(y1 - y0), n = detail ? Math.round(L / 2.4) : 1
    const S = (x: number): Station => ({ p: [x, y0], d: [0, s] }), [A, B] = s > 0 ? [S(x0), S(x1)] : [S(x1), S(x0)]
    const f: Flight = { s0: 0.5, z0, s1: L, z1 }, P: P2[] = [[0, zb], [0, z0 + 0.5], [0.5, z0 + 0.5], [0.5, z0]]
    bay(A, P, B, P, [g.panel, g.panel, g.panel])
    tier(A, f, B, f, n, g.orange)
    bay(A, [[L, z1], [L, zb], [0, zb]], B, [[L, z1], [L, zb], [0, zb]], [g.panel, g.panel])
    const poly = [...P.slice(0, 3), ...fine(f, n), [L, zb] as P2]
    sheet(A, poly, g.panel, -1); sheet(B, poly, g.panel, 1)
  }
  terrace(-36, -15.5, 97.4, 104.2, 16, 30.6, 34.4)
  terrace(-40.5, -26, -100, -104.2, 17, 29.2, 31)
  terrace(45.6, 57, 96.4, 104.4, 19.8, 21.8, 25.2)
  terrace(45.5, 59.5, -94, -112.8, 19.8, 21.8, 29.6)
  /** A flat polygon in a station's plane, facing one way. */
  function sheet(S: Station, prof: P2[], p: Part, side: 1 | -1) {
    const want: V3 = [S.d[1] * side, -S.d[0] * side, 0], poly = prof.filter((q, i) => { const l = prof[(i + prof.length - 1) % prof.length]; return Math.hypot(q[0] - l[0], q[1] - l[1]) > 1e-4 })
    for (const [i, j, k] of triangulate(poly)) {
      const [a, b, c] = [at3(S, poly[i]), at3(S, poly[j]), at3(S, poly[k])]
      if (dot3(crs(sub3(b, a), sub3(c, a)), want) > 0) tri(p, a, b, c); else tri(p, a, c, b)
    }
  }
  // The landings in the open corners and the escalators down from the city stand (lidar; photo of 2023).
  slab([[57.4, 95.5], [69, 95.5], [69, 104], [57.4, 104]], 0, flat(16.4), g.panel, g.panel)
  slab([[59.9, -88], [70, -88], [70, -100], [59.9, -100]], 0, flat(16.4), g.panel, g.panel)
  const escalator = (a: V3, b: V3, w = 3.2) => { beam(g.panel, a, b, w, 1.5); beam(g.glass, add3(a, Z, 1.55), add3(b, Z, 1.55), w - 0.3, 1.7); beam(g.panel, add3(a, Z, 2.5), add3(b, Z, 2.5), w, 0.4) }
  escalator([80.5, 100, 30], [61, 113.5, 19.4])
  escalator([59, 122.4, 17.6], [30, 127.4, 7.4], 2.6)
  escalator([-48, -121.4, 30.5], [-22, -126.4, 18.6], 2.8)
  upright(g.panel, [70.7, 106.8], [1, 0], 0.7, 0.7, 0, 24.4, [4])
  slab([[-27, -124], [6, -124], [6, -128.2], [-27, -128.2]], 0, flat(18.4), g.panel, g.panel)

  // -------------------------------------------------------------------------
  // The scoreboards of 2014, one wide board at each end with its slanting
  // edge to the open corner, and the block with the bank's name beside it
  // (photos of 2023, 2025 and 2026). y runs away from the pitch.
  for (const s of [1, -1]) {
    // seen from the pitch: u = x, mirrored by the reader's side
    const Y = s > 0 ? 103.6 : -103.6, P = (x: number, z: number, w: number): V3 => [x, Y - s * w, z] // w towards the pitch
    const B: Pt[] = s > 0 ? [[-8, 28.3], [42, 28.3], [52.5, 41.4], [-8, 40.6]] : [[-21, 27.4], [27.5, 27.4], [38, 41], [-21, 40.4]]
    plate(g.brown, B, (x, z, w) => P(x, z, w - 2.4), 3.7, true)
    const mid: Pt = [(B[0][0] + B[2][0]) / 2, (B[0][1] + B[2][1]) / 2]
    const scr = B.map(([x, z]): Pt => [x + (x < mid[0] ? 0.8 : -1.3), z + (z < mid[1] ? 0.8 : -0.9)])
    plate(g.glass, scr, (x, z, w) => P(x, z, 1.3 + w), 0.14)
    const dark: Pt[] = s > 0 ? [[-36, 36.6], [-36, 40.6], [-31, 43], [-13, 45], [7.6, 45], [7.6, 36.6]] : [[-21.5, 31], [-21.5, 45.4], [7.4, 45.4], [7.4, 31]]
    const warm: Pt[] = s > 0 ? [[-35.8, 36.9], [-35.8, 40.4], [-30.9, 42.8], [-12.9, 44.8], [8.6, 44.8], [10.8, 41], [10.8, 36.9]] : [[-33, 30.5], [-33, 43.6], [-21.5, 45.2], [8.4, 45.2], [10.6, 41], [10.6, 30.5]]
    plate(g.orange, warm, (x, z, w) => P(x, z, w - 5), 5, true)
    plate(g.brown, dark, (x, z, w) => P(x, z, w), 0.7, true)
  }
  // the lattice walls on the south-west roof, 45 m (lidar; photo of 2021)
  for (const line of [[[-45.5, -113.6, 45], [-37, -110.6, 45], [-28.4, -107.8, 45]], [[24, -107.8, 45], [32.6, -113.8, 45], [49.5, -113, 45], [58.8, -115.4, 37.6]]] as V3[][]) line.forEach((a, i) => {
    const z0 = roofSW([a[0], a[1]]) - 0.2
    if (a[2] > z0 + 1.5) upright(g.trim, [a[0], a[1]], [1, 0], detail ? 0.25 : 0.4, detail ? 0.25 : 0.4, z0, a[2] + 0.2)
    const b = line[i + 1]
    if (!b) return
    const z1 = roofSW([b[0], b[1]]) - 0.2, n = detail ? 3 : 1
    for (let j = 0; j < n; j++) { const t = 1 - j / 3, q = (p: V3, z: number): V3 => [p[0], p[1], z + (p[2] - z) * t]; if (j === 0 || b[2] > z1 + 1.5) beam(g.trim, q(a, z0), q(b, z1), 0.35, 0.35) }
    if (detail) for (const t of [1 / 3, 2 / 3]) { const c: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; upright(g.trim, [c[0], c[1]], [1, 0], 0.13, 0.13, roofSW([c[0], c[1]]) - 0.2, c[2], [4, 5]) }
  })

  if (!detail) return g
  // =========================================================================
  // The detail model only.
  /** Aisles and stair mouths of the stands on ms, `up` with an upper deck. */
  function furnish(ms: U[], up: number) {
    ms.forEach((m, i) => {
      if (i === 0 || i === ms.length - 1 || m.k === -99) return
      if (m.k % 2 === 0) {
        const f = second(m)
        mouth(g, m.S, f, up ? N.c : N.e, 2, 2.6); aisle(g.panel, m.S, f, up ? N.c : N.e, 2)
        if (up) { mouth(g, m.S, deck(m), N.u, 2, 2.6); aisle(g.panel, m.S, deck(m), N.u, 2) }
      }
      const e: XY = [m.S.d[1], -m.S.d[0]]
      if (up) block(g.trim, at3(m.S, [second(m).s1 - 0.1, (m.z2 + 25) / 2]), [e[0], e[1], 0], [m.S.d[0], m.S.d[1], 0], Z, [0.18, 0.2, (25.1 - m.z2) / 2], [3, 4, 5])
    })
    // ribbon boards on the fasciae
    each(ms, (A, B) => {
      const R = (s: (m: U) => number, z: number) => (m: U): P2[] => [[s(m), z], [s(m) - 0.18, z], [s(m) - 0.18, z + 1.1], [s(m), z + 1.1]]
      for (const r of [R((m) => m.sC, (up ? ms[0].zc : 14.6) - 1.5), ...(up ? [R((m) => m.s2, 25.45)] : [])]) { bay(A.S, r(A), B.S, r(B), [g.brown, g.brown, g.brown]); if (A === ms[0]) { const [p, q, t, v] = r(A).map((c) => at3(A.S, c)); quad4(g.brown, p, q, t, v); quad4(g.brown, v, t, q, p) } if (B === ms[ms.length - 1]) { const [p, q, t, v] = r(B).map((c) => at3(B.S, c)); quad4(g.brown, p, q, t, v); quad4(g.brown, v, t, q, p) } }
    })
  }
  GRID.forEach((m, i) => {
    if (i === 0 || i === GRID.length - 1 || Math.abs(m.k) % 2 !== 1 || m.k === -99) return
    aisle(g.panel, m.S, lowerA(m), N.a); aisle(g.panel, m.S, lowerB(m), N.b)
  })
  // glass on the end buildings: framed bays to the street and over the stands
  const wall = (a: XY, b: XY, n: number, z: [number, number], hw = 0.42) => { // the reader sees a on the left
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    for (let i = 0; i < n; i++) window2([a[0] + (e[0] * L * (i + 0.5)) / n, a[1] + (e[1] * L * (i + 0.5)) / n], e, (hw * L) / n, z)
  }
  wall([33, 125.6], [-21, 125.6], 6, [9, 17.5])
  wall([58.5, 121], [50, 124], 1, [9, 17.5])
  wall([55.5, 104.3], [62, 114.5], 1, [21.5, 27.5])
  wall([-21.5, 121.7], [-37, 123], 2, [9, 17.5])
  wall([-27, -128.2], [6, -128.2], 4, [8.5, 16])
  // the loges under the boards
  wall([-14.5, 104], [8.5, 104], 3, [23.2, 27.4], 0.44); wall([9.5, 104.3], [44, 104.3], 5, [23.2, 27.4], 0.44)
  wall([43, -104], [-25, -104], 9, [23.2, 26.8], 0.44)

  // The bank's name on both blocks, green, with its cube over it: the state
  // of the 2025 and 2026 photos. Strokes on a unit cap height.
  for (const s of [1, -1]) {
    const Y = s > 0 ? 102.9 : -102.9, k = s > 0 ? 2.75 : 2.55 // cap height
    const [x0, z0, width] = s > 0 ? [-33.2, 38, 22.4] : [5.2, 41.9, 24.6]
    const place = (u: number, v: number, w: number): V3 => [x0 + s * u, Y - s * w, z0 + v] // u to the reader's right
    const { pen, width: w0 } = name(k)
    strokes(g.sign, pen.paths.map((p) => p.map(([u, v]): Pt => [u * (width / w0), v])), { width: 0.52, depth: 0.28, place })
    // the cube: a hexagon standing on the block's edge, a dark Y in it
    const [cx, cz] = s > 0 ? [-22.2, 46.1] : [0.6, 47.6], r = 1.95
    const hex = Array.from({ length: 6 }, (_, i): Pt => [r * Math.sin((i * Math.PI) / 3), r * Math.cos((i * Math.PI) / 3)])
    const logo = (u: number, v: number, w: number): V3 => [cx + s * u, Y + s * 0.35 - s * w, cz + v]
    plate(g.sign, hex, logo, 0.35, true)
    const pc = new Pen()
    for (const [a, b] of [[0, 0.62], [Math.PI * 2 / 3, 0.62], [Math.PI * 4 / 3, 0.62]]) pc.moveTo([0, 0]).lineTo([r * b * Math.sin(a + Math.PI), r * b * Math.cos(a + Math.PI)])
    strokes(g.brown, pc.paths, { width: 0.42, depth: 0.12, place: (u, v, w) => logo(u, v, 0.35 + w) })
    for (const u of [-1.1, 1.1]) beam(g.brown, logo(u, -1.0, 0.17), logo(u, -2.6, 0.17), 0.2, 0.2, [0, 1, 0], [1])
  }
  function name(k: number) {
    const x = 0.72, L: Record<string, [number, (p: Pen) => void]> = {
      H: [0.62, (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.62, 0]).lineTo([0.62, 1]).moveTo([0.05, 0.5]).lineTo([0.57, 0.5])],
      B: [0.58, (p) => p.moveTo([0, 0.5]).lineTo([0.32, 0.5]).quadTo([0.54, 0.52], [0.54, 0.75], 3).quadTo([0.54, 0.99], [0.3, 1], 3).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.32, 0]).quadTo([0.58, 0.01], [0.58, 0.26], 3).quadTo([0.58, 0.48], [0.36, 0.5], 2)],
      u: [0.46, (p) => p.moveTo([0, x]).lineTo([0, 0.2]).quadTo([0.02, 0], [0.22, 0], 3).quadTo([0.44, 0], [0.46, 0.22], 3).moveTo([0.46, x]).lineTo([0.46, 0])],
      n: [0.46, (p) => p.moveTo([0, 0]).lineTo([0, x]).moveTo([0, 0.5]).quadTo([0.04, x], [0.24, x], 3).quadTo([0.45, x], [0.46, 0.5], 3).lineTo([0.46, 0])],
      t: [0.34, (p) => p.moveTo([0.13, 0.95]).lineTo([0.13, 0.17]).quadTo([0.14, 0], [0.34, 0.01], 3).moveTo([-0.02, x]).lineTo([0.33, x])],
      i: [0, (p) => p.moveTo([0, 0]).lineTo([0, x - 0.02]).moveTo([0, 0.93]).lineTo([0, 1.08])],
      g: [0.48, (p) => p.moveTo([0.48, 0.36]).circle([0.24, 0.37], 0.24, 0.35, 10).moveTo([0.48, x]).lineTo([0.48, -0.08]).quadTo([0.47, -0.3], [0.24, -0.3], 3).lineTo([0.04, -0.27])],
      o: [0.5, (p) => p.moveTo([0.5, 0.36]).circle([0.25, 0.36], 0.25, 0.36, 10)],
      a: [0.46, (p) => p.moveTo([0.03, 0.67]).quadTo([0.46, 0.8], [0.46, 0.46], 4).lineTo([0.46, 0]).moveTo([0.46, 0.42]).lineTo([0.22, 0.41]).quadTo([0, 0.39], [0, 0.2], 3).quadTo([0.01, 0], [0.2, 0], 3).quadTo([0.4, 0], [0.46, 0.16], 2)],
      k: [0.46, (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.03, 0.3]).lineTo([0.42, x]).moveTo([0.16, 0.42]).lineTo([0.46, 0])],
    }
    const pen = new Pen(); let u = 0.3
    for (const c of 'Huntington Bank') {
      if (c === ' ') { u += 0.9; continue }
      const [w, draw] = L[c], p = new Pen(); draw(p)
      for (const q of p.paths) pen.paths.push(q.filter((v, i) => i === 0 || Math.hypot(v[0] - q[i - 1][0], v[1] - q[i - 1][1]) > 1e-6).map(([a, b]): Pt => [u + a * k, b * k]))
      u += w * k + 0.78
    }
    return { pen, width: u - 0.5 }
  }
  return g
}
/** A closed tube along the stations; the section is given inner-bottom, inner-top, outer-top, outer-bottom. */
function tube<T extends M>(ms: T[], sec: (m: T) => P2[], p: Part) {
  for (let i = 0; i + 1 < ms.length; i++) { const a = sec(ms[i]), b = sec(ms[i + 1]); bay(ms[i].S, [...a, a[0]], ms[i + 1].S, [...b, b[0]], [p, p, p, p]) }
  const a = sec(ms[0]).map((q) => at3(ms[0].S, q)), z = sec(ms[ms.length - 1]).map((q) => at3(ms[ms.length - 1].S, q))
  quad4(p, a[0], a[1], a[2], a[3]); quad4(p, z[3], z[2], z[1], z[0])
}

/** Floodlit after dark: the lamps' housings, the canopy's edge and the tops of the frames. */
const lit = (p: V3) => (p[2] > 50.3 ? 1 : 0)
export const materials = (g: Parts) => [
  { part: g.panel, material: finish('hbf-panel', 0xcfd3d3) },
  { part: g.trim, material: { ...PALETTE.trim, floodlight: lit } },
  { part: g.orange, material: finish('browns-orange', 0xcb7a52) },
  { part: g.brown, material: finish('browns-brown', 0x5d4a43) },
  { part: g.glass, material: windowVariant(2, 0x7fa9ad) },
  { part: g.sign, material: finish('neon-huntington-green', 0x7dbb4c) },
  { part: g.lamp, material: FLOODLIGHT },
]

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = materials(build(detail)).filter(({ part }) => part.triangles), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Huntington Bank Field', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 56, osm: 'relation/2305349', height: RAIL,
    })
    console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join('  '))
    const [maxT, maxB] = detail ? [40000, 1500000] : [6000, 250000]
    const out = new URL(`../models/cle-huntington-bank-field${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    await Bun.write(out, glb)
    if (triangles > maxT || glb.length > maxB) console.error('BUDGET')
  }
}
