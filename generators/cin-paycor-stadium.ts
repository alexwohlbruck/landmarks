/**
 * Paycor Stadium, Cincinnati (NFL, Cincinnati Bengals; opened 2000 as Paul
 * Brown Stadium, NBBJ): procedural, CC0-1.0, no textures. Writes the low
 * model and the detail model.
 *   bun generators/cin-paycor-stadium.ts
 *
 * Map frame: x across the field (+x the river side, south-west), y along it
 * (+y the river end, south-east), z up, metres. Placed at bearing 142°, the
 * long axis of the field in the USGS NAIP orthophoto and of the field ring
 * (inner way/32947028). Anchor -84.51607, 39.09535. The two sidelines are one
 * building turned half round C = (-8, -6.6), which the lidar confirms to
 * within a metre, so both come from one table: X outwards from C, Y along the
 * field, and the angle a clockwise from +Y for the street wall.
 *
 * z = 0 is the field, which is the map's. The plazas round the stadium lie 6
 * to 11 m above it (lidar) and the map's terrain carries that dish, so
 * `elevation` is 0 and the walls start at z = 0 behind the map's ground.
 *
 * Evidence
 * - OSM: building=stadium relation/280132 (outer way/41574344; inner
 *   way/32947028, the field ring, taken as the field wall). No parts mapped.
 * - USGS 3DEP lidar OH_StatewideP3_6_B21 (0.5 m grid, field at 146.22 m):
 *   the curves CLUB, DECK, CF, CB, RING; the canopies' and ring beams'
 *   heights; the place of every rib; the wall's radius; the cut ends of the
 *   stands; plans and heights of the end stands, boards, roofs and plazas.
 * - USGS NAIP aerial of 22 May 2023 (m_3908460_ne_17_030_20230522): plan,
 *   aisles, and "Paycor STADIUM" with its arrow on both canopies, traced
 *   stroke by stroke (the lean of the raised roof taken out).
 * - Photos on Wikimedia Commons, three of them with their cameras solved
 *   against the lidar and used for heights the lidar cannot see:
 *   - Antony-22, "Paycor Stadium 2025" (CC BY-SA 4.0, 2 October 2025), river
 *     side: ribs, deck underside, blocks, screens, glass hall, ring sign
 *     https://commons.wikimedia.org/wiki/File:Paycor_Stadium_2025.jpg
 *   - King of Hearts, "John A Roebling Suspension Bridge Cincinnati September
 *     2026" (CC BY-SA 4.0, 14 September 2026), city side: the state shown
 *     https://commons.wikimedia.org/wiki/File:John_A_Roebling_Suspension_Bridge_Cincinnati_September_2026.jpg
 *   - "Paul Brown Stadium.JPG" (public domain, about 2005), from the air:
 *     tiers, cross aisles, stair mouths, rib profile, boards
 *     https://commons.wikimedia.org/wiki/File:Paul_Brown_Stadium.JPG
 *   - JonRidinger, "Paul Brown Stadium interior 2017" (CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Paul_Brown_Stadium_interior_2017.jpg
 *   - EEJCC, "Paul Brown Stadium Cincinnati" (CC BY-SA 4.0, 2018)
 *     https://commons.wikimedia.org/wiki/File:Paul_Brown_Stadium_Cincinnati.jpg
 *   - "Cincinnati-paul-brown-stadium.jpg" (public domain) and Antony-22,
 *     "Cincinnati at night 2022a" (CC BY-SA 4.0): the canopies floodlit
 *     https://commons.wikimedia.org/wiki/File:Cincinnati-paul-brown-stadium.jpg
 *     https://commons.wikimedia.org/wiki/File:Cincinnati_at_night_2022a.jpg
 * - Published (Wikipedia, "Paycor Stadium"): opened 2000; architect NBBJ.
 *
 * Lettering, all read from photos: "Paycor STADIUM" on both ring beams
 * (October 2025, September 2026), on both canopies (May 2023) and on the back
 * of the river end's board (October 2025); the orange arrow on the screens
 * (2025, 2026). The seats are one green in 2017, 2025 and 2026: no pattern
 * or lettering.
 *
 * - Estimated: the rows (drawn about twice as deep as built), the upper
 *   deck's back under the canopy and the second tier under the deck (from the
 *   photos), the city end board's lower edge, the gates below the glass hall,
 *   windows of the end buildings, the thickness of the canopies.
 * - Not drawn: advertisements on boards and fasciae, the banner with the
 *   team's "B" of 2025, the arrow on the river side's western screen (not to
 *   be seen in any photo), railings, stair flights, plaza lamps, the field.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant, FLOODLIGHT } from './palette'
import { rayHit, triangulate, type XY } from './dc-nationals-park'
import { Pen, strokes, type Pt } from './lettering'

const C: XY = [-8, -6.6]
const dirOf = (a: number): XY => [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)]
/** The river side (+1) and the city side (-1) are one building turned half round C: X away from the field, Y along it. */
type Hand = 1 | -1
const W = (s: Hand, X: number, Y: number): XY => [C[0] + s * X, C[1] + s * Y]
/** Linear through a table [x, y…], held at its ends. */
function lin(t: number[][], x: number, col = 1) {
  if (x <= t[0][0]) return t[0][col]
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) { const f = (x - t[i - 1][0]) / (t[i][0] - t[i - 1][0]); return t[i - 1][col] + (t[i][col] - t[i - 1][col]) * f }
  return t[t.length - 1][col]
}
/** The long curves are circles about the X axis: apex X0 and radius (lidar, both sides). */
const arc = (X0: number, r: number) => (Y: number) => X0 - r + Math.sqrt(r * r - Y * Y)
const CLUB = arc(69.1, 175), DECK = arc(80.2, 183), MIDB = arc(94, 176), CROSS = arc(89.5, 176), DBACK = arc(107.5, 160.4), CF = arc(91, 195), CB = arc(113.6, 166.5), RING = arc(123.3, 154.5)
const span = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)

// OSM, inner way/32947028: the field ring, whose edge is the field wall.
const FIELD: XY[] = [[19.1, -68], [23.5, -63.8], [25.9, -58.3], [29.6, -46.1], [31.5, -35.9], [33.3, -25.4], [34.2, -13.3], [34.1, -0.4], [32.7, 11.8], [30.9, 22.2], [28.3, 32.7], [24.6, 44.7], [22, 49.7], [19, 52.9], [14.8, 55], [8.7, 56.3], [-2.6, 56.5], [-15.6, 56.3], [-26.7, 55.5], [-32.8, 54.5], [-36.8, 52.4], [-40.5, 48.3], [-42.9, 43], [-46.1, 31.3], [-48.4, 20.9], [-49.9, 10.1], [-50.6, -1.9], [-50.5, -14.7], [-49.5, -26.5], [-47.4, -37.3], [-44.8, -47.5], [-41, -59.2], [-38.3, -64.5], [-34.7, -68], [-31.1, -69.9], [-24.7, -70.8], [-13.5, -70.8], [-0.4, -70.6], [10.8, -69.9], [14, -69.7]]
/** Back edge of the lower bowl, clockwise from the river end, with its height (lidar). */
const BACK: number[][] = [[-17, 90, 10.6], [10, 89.5, 10.6], [24, 88.5, 10.6], [31, 85, 10.6], [37, 78.5, 9.9],
  ...span(80, -73, 24).map((Y) => [...W(1, CLUB(Y), Y), 8.4]), [38, -86, 8.2], [26.3, -92.5, 8.1], [24.8, -99, 10.5], [21, -99.6, 10.5], [20.2, -96.5, 8.3],
  [6, -96.5, 8.2], [-10, -96.5, 8.2], [-24, -96.5, 8.2], [-34, -96.5, 8.2], [-36, -98.6, 9.2], [-40, -98.6, 10.4], [-47, -95, 10.5], [-54, -89.5, 9.6],
  ...span(79, -76, 24).map((Y) => [...W(-1, CLUB(Y), Y), 8.4]), [-52.5, 78.5, 9.9], [-49, 82, 10.6], [-44, 88, 10.6], [-30, 89.4, 10.6]]
/** Back edge of the second tier: under the upper deck, and where it climbs on past the deck's ends. */
const TIER2: XY[] = [[-80, 97], [-79.5, 84], ...span(-81, 81, 26).map((Y) => W(-1, MIDB(Y), Y)), [-77, -98], [-79.5, -113], [-37, -122], [-20, -125], [0, -129], [26, -133.5], [34.5, -117], [52, -108], [51.2, -97], [53.5, -88.5],
  ...span(-80, 82, 26).map((Y) => W(1, MIDB(Y), Y)), [59.5, 87], [61.5, 101], [0, 140]]

// ---------------------------------------------------------------------------
// Stations: planes square to a superellipse through the middle of the bowl,
// so the aisles stand square to the rows. u = 0 is the middle of the river
// end, 0.5 the river side (+x), ±1 the city end, -0.5 the city side.
type Station = { p: XY; d: XY }
const MID: XY[] = [], NRM: XY[] = [], CUM: number[] = [0]
{
  const A = 60, B = 82, n = 2.7, N = 4000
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
const on = (S: Station, s: number): XY => [S.p[0] + S.d[0] * s, S.p[1] + S.d[1] * s]
/** Distance along station S to a plan curve given as "inside" test. */
function meet(S: Station, inside: (q: XY) => boolean, hi = 75) {
  let lo = -45
  for (let i = 0; i < 44; i++) { const m = (lo + hi) / 2; if (inside(on(S, m))) lo = m; else hi = m }
  return (lo + hi) / 2
}
const within = (poly: XY[]) => (q: XY) => { const r = Math.hypot(q[0] - C[0], q[1] - C[1]); return r < 1 || r < rayHit(poly, C, [(q[0] - C[0]) / r, (q[1] - C[1]) / r]) }
/** Inside a long curve, on its side of the field. */
const under = (s: Hand, f: (Y: number) => number) => (q: XY) => s * (q[0] - C[0]) < f(s * (q[1] - C[1]))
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
type Parts = Record<'seat' | 'white' | 'grey' | 'dark' | 'glass' | 'sign' | 'lamp', Part>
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
function mouth(g: Parts, S: Station, f: Flight, n: number, rowsIn: number, w = 2.6) {
  const [s0] = tread(f, n, 0), [sb, hb] = tread(f, n, rowsIn), z0 = f.z0 - 0.3, e: XY = [S.d[1], -S.d[0]]
  for (const k of [-1, 1]) {
    const c = on(S, (s0 - 0.5 + sb) / 2)
    upright(g.grey, [c[0] + (e[0] * k * (w + 0.3)) / 2, c[1] + (e[1] * k * (w + 0.3)) / 2], S.d, (sb - s0 + 0.5) / 2, 0.17, z0, hb + 0.75, [4])
  }
  upright(g.dark, on(S, (s0 - 0.15 + sb) / 2), S.d, (sb - s0 + 0.15) / 2 + 0.15, w / 2, z0, hb - 0.2, [1, 2, 3])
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

/** A closed tube along the stations; the section is given inner-bottom, inner-top, outer-top, outer-bottom. */
function tube<T extends M>(ms: T[], sec: (m: T) => P2[], p: Part) {
  for (let i = 0; i + 1 < ms.length; i++) { const a = sec(ms[i]), b = sec(ms[i + 1]); bay(ms[i].S, [...a, a[0]], ms[i + 1].S, [...b, b[0]], [p, p, p, p]) }
  const a = sec(ms[0]).map((q) => at3(ms[0].S, q)), z = sec(ms[ms.length - 1]).map((q) => at3(ms[ms.length - 1].S, q))
  quad4(p, a[0], a[1], a[2], a[3]); quad4(p, z[3], z[2], z[1], z[0])
}


/** A station from p towards q. */
const cutOf = (p: XY, q: XY): Station => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return { p, d: [(q[0] - p[0]) / l, (q[1] - p[1]) / l] } }
/** Stations fanned between two others. */
const fan = (A: Station, B: Station, n: number) => span(0, 1, n).map((t): Station => {
  if (t === 0) return A
  if (t === 1) return B
  const m = (p: XY, q: XY): XY => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  return cutOf(m(A.p, B.p), m(on(A, 30), on(B, 30)))
})
const inField = within(FIELD), inClub = within(BACK.map((b): XY => [b[0], b[1]])), inTier2 = within(TIER2)
const BACKZ = BACK.map(([x, y, z]) => [(Math.atan2(x - C[0], y - C[1]) * 180) / Math.PI, z]).sort((a, b) => a[0] - b[0])
BACKZ.unshift([BACKZ[BACKZ.length - 1][0] - 360, BACKZ[BACKZ.length - 1][1]]); BACKZ.push([BACKZ[1][0] + 360, BACKZ[1][1]])
type M = { S: Station; k: number; sF: number; sC: number; zl: number }
const measure = (S: Station, k = -99): M => { const sC = meet(S, inClub), q = on(S, sC); return { S, k, sF: meet(S, inField), sC, zl: lin(BACKZ, (Math.atan2(q[0] - C[0], q[1] - C[1]) * 180) / Math.PI) } }
/** Half bays: the aisles stand at odd k. */
const BAYS = 36
const GRID: M[] = span(-BAYS, BAYS, BAYS * 2).map((k) => measure(station(k / BAYS), k))

// The cuts at the ends of the stands (lidar): the second tier's and the upper deck's.
const CUTS: Record<string, Station> = {
  mr: cutOf([38, 73.4], [60.5, 98.9]), dr: cutOf([51, 77], [61, 87]), // river side, river end
  es: cutOf([53, -88], [64, -94]), fs: cutOf([26.2, -92.4], [33.5, -117]), // river side, city end, and the corner stand's far edge
  ml: cutOf([-55, 72], [-79, 95]), dl: cutOf([-69, 76], [-80, 84]), // city side, river end
  mb: cutOf([-54, -86.6], [-76.5, -112.1]), db: cutOf([-67, -89], [-77, -98]), // city side, city end
}
/** Stations of the grid between two cuts, clockwise. */
function run(a: string, b: string, step: number): M[] {
  const A = CUTS[a], B = CUTS[b], ua = through(on(A, 12)), ub0 = through(on(B, 12)), ub = ub0 < ua ? ub0 + 2 : ub0
  const near = (S: Station, T: Station) => Math.min(...[0, 14, 34].map((s) => { const p = on(S, s - 8); return Math.abs((p[0] - T.p[0]) * T.d[1] - (p[1] - T.p[1]) * T.d[0]) }))
  const out = [measure(A)]
  for (let k = -BAYS * 2; k <= BAYS * 4; k++) {
    const u = k / BAYS
    if (u <= ua || u >= ub || ((k % step) + step) % step !== (step === 1 ? 0 : 1)) continue
    const S = station(u), side = (T: Station, s: number) => { const p = on(S, s); return (p[0] - T.p[0]) * T.d[1] - (p[1] - T.p[1]) * T.d[0] }
    if ([-10, 8, 30].some((s) => side(A, s) < 1.6 || side(B, s) > -1.6) || near(S, A) < 1.6 || near(S, B) < 1.6) continue
    out.push(measure(S, k))
  }
  out.push(measure(B))
  return out
}

// ---------------------------------------------------------------------------
// The canopies, their ring beam and ribs, in the local X, Y of a side (lidar).
const FRONTZ = [[0, 59.6], [22, 59], [29, 58.5], [35, 57.8], [42, 57], [49, 56], [56, 54.7], [63, 53.2], [70, 52.1], [77, 51.7], [85, 50.9], [95, 49.6], [115, 47.6]]
const BACKZC = [[0, 55.1], [30, 54.5], [60, 52.5], [91, 49.9], [105, 48.7], [115, 47.7]]
const RINGZ = [[0, 56.3], [12, 56.1], [29, 55.5], [42, 54.6], [49, 53.8], [56, 53], [63, 52.1], [71, 51.2], [77, 50.7], [85, 49.7], [95, 49], [108, 48.1], [115, 47.4]]
const TIP: [XY, XY] = [[73.7, -112.5], [69.5, 114.5]]
/** Front edge: the curve, then straight to the two pointed tips. */
const front = (Y: number) => {
  for (const [T, y] of [[TIP[0], -84.4], [TIP[1], 89.6]] as [XY, number][]) if (y < 0 ? Y < y : Y > y) return CF(y) + ((T[0] - CF(y)) * (Y - y)) / (T[1] - y)
  return CF(Y)
}
const zF = (Y: number) => lin(FRONTZ, Math.abs(Y)), zB = (Y: number) => lin(BACKZC, Math.abs(Y)), zR = (Y: number) => lin(RINGZ, Math.abs(Y))
const roofZ = (X: number, Y: number) => zF(Y) + ((zB(Y) - zF(Y)) * (X - front(Y))) / Math.max(1, CB(Y) - front(Y))
const RIBS = [-109, -97, -85, -72.4, -60.5, -48.5, -36, -23.3, -10.6, 2.4, 15.4, 28, 40.7, 52.9, 64.7, 76.4, 88.7, 101.3]

// The street wall: radius from C by the local angle a, clockwise from +Y (lidar).
const WALL = [[30, 140.5], [36, 138.6], [41, 138.5], [47, 136], [53, 133.7], [59, 131.3], [64, 130.7], [70, 130], [93, 126], [97, 127.2], [103, 127], [109, 128], [115, 130], [121, 132], [127, 133.5], [133, 135], [139, 138], [146, 140]]
/** The wall in plan is a chain of straight lengths from corner to corner, every KINK degrees, so that all its layers lie parallel. */
let KINK = 4
const chain = (radius: (a: number) => number) => (a: number) => {
  const v = Math.floor(a / KINK + 1e-9) * KINK, t = a - v, sin = (d: number) => Math.sin((d * Math.PI) / 180)
  if (t < 1e-6) return radius(v)
  const p = radius(v), q = radius(v + KINK)
  return (p * q * sin(KINK)) / (p * sin(t) + q * sin(KINK - t))
}
const R = chain((a) => lin(WALL, a)), HALL = chain(() => 121)

export function build(detail: boolean) {
  const g: Parts = { seat: new Part(), white: new Part(), grey: new Part(), dark: new Part(), glass: new Part(), sign: new Part(), lamp: new Part() }
  KINK = detail ? 4 : 8
  const step = 2 // one bay between two aisles
  const flat = (z: number) => () => z
  const tier = (A: Station, a: Flight, B: Station, b: Flight, n: number) => {
    if (detail) rows(A, a, B, b, n, () => [[0, 1, g.seat]])
    else quad4(g.seat, at3(A, [a.s0, a.z0]), at3(B, [b.s0, b.z0]), at3(B, [b.s1, b.z1]), at3(A, [a.s1, a.z1]))
  }
  const fine = (f: Flight, n: number): P2[] => {
    if (!detail) return [[f.s0, f.z0], [f.s1, f.z1]]
    const o: P2[] = []
    for (let j = 0; j < n; j++) { const [r, z] = tread(f, n, j); o.push([r, j ? tread(f, n, j - 1)[1] : f.z0], [r, z]) }
    return [...o, [f.s1, f.z1]]
  }
  const each = <T extends M>(ms: T[], f: (A: T, B: T, i: number) => void) => { for (let i = 0; i + 1 < ms.length; i++) f(ms[i], ms[i + 1], i) }

  // -------------------------------------------------------------------------
  // The lower bowl, all the way round, with a low wall behind its last row.
  const N = { a: 7, m: 8, u: 5, v: 8, w: 7 }
  const lower = (m: M): Flight => ({ s0: m.sF + 0.35, z0: 1.4, s1: m.sC, z1: m.zl })
  const rim = (m: M) => { const [x, y] = on(m.S, m.sC); return y > 80 && x > -46 && x < 25 ? 0.02 : 0.9 }
  const bowl = detail ? GRID.filter((m) => Math.abs(m.k) % 2 === 1 || Math.abs(m.k) === BAYS || (Math.abs(m.S.d[0]) < 0.95 && Math.abs(m.S.d[1]) < 0.985)) : GRID.filter((m) => Math.abs(m.k) % 2 === 1 || Math.abs(m.k) === BAYS).filter((m, i, a) => i > 0 || a.length)
  each(bowl, (A, B) => {
    const P = (m: M): P2[] => [[m.sF, 0], [m.sF, 1.4], [m.sF + 0.35, 1.4]], Q = (m: M): P2[] => [[m.sC, m.zl], [m.sC, m.zl + rim(m)], [m.sC + 0.5, m.zl + rim(m)], [m.sC + 0.5, 0]]
    bay(A.S, P(A), B.S, P(B), [g.seat, g.grey]); tier(A.S, lower(A), B.S, lower(B), N.a); bay(A.S, Q(A), B.S, Q(B), [g.grey, g.grey, g.grey])
  })

  // -------------------------------------------------------------------------
  // The second tier; under the upper deck between the deck's cuts, and
  // climbing on into the open beyond them.
  const NOSE = 13.4
  type U = M & { s2: number; sD: number; sB: number; slope: number; sX?: number }
  const second = (m: U): Flight => ({ s0: m.sC + 0.7, z0: NOSE, s1: m.s2, z1: NOSE + (m.s2 - m.sC - 0.7) * m.slope })
  const nose = (m: M): P2[] => [[m.sC + 0.25, m.zl + 0.3], [m.sC + 1.8, m.zl + 0.3], [m.sC + 1.8, 10.5], [m.sC, 10.5], [m.sC, NOSE], [m.sC + 0.7, NOSE]]
  const noseParts = [g.grey, g.dark, g.grey, g.grey, g.grey]
  /** The low raking wall along a stand's cut end; e = 1 at its anticlockwise end. */
  const rake = (S: Station, f: Flight, e: 1 | -1) => { const o: V3 = [S.d[1] * e * 0.2, -S.d[0] * e * 0.2, 0], q = (s: number, z: number) => add3(at3(S, [s, z + 0.45]), o); beam(g.grey, q(f.s0 + 0.1, f.z0 + 0.4), q(f.s1 - 0.1, f.z1 + 0.35), 0.45, 1.9) }
  const openTier = (ms: U[]) => {
    const back = (m: U): P2[] => { const f = second(m); return [[f.s1, f.z1], [f.s1, f.z1 + 1], [f.s1 + 0.4, f.z1 + 1], [f.s1 + 0.4, 0]] }
    each(ms, (A, B) => { bay(A.S, [[A.sC + 0.25, 0], ...nose(A)], B.S, [[B.sC + 0.25, 0], ...nose(B)], [g.grey, ...noseParts]); tier(A.S, second(A), B.S, second(B), N.w); bay(A.S, back(A), B.S, back(B), [g.grey, g.grey, g.grey]) })
    for (const [m, s] of [[ms[0], -1], [ms[ms.length - 1], 1]] as [U, 1 | -1][]) cap(m.S, [...nose(m), ...fine(second(m), N.w).slice(1), ...back(m).slice(1)], g.grey, s)
    if (detail) { ms.forEach((m, i) => { if (i && i < ms.length - 1 && Math.abs(m.k) % 2 === 1) aisle(g.grey, m.S, second(m), N.w) }); rake(ms[0].S, second(ms[0]), 1); rake(ms[ms.length - 1].S, second(ms[ms.length - 1]), -1) }
  }
  const asU = (ms: M[], slope: number): U[] => ms.map((m) => ({ ...m, s2: meet(m.S, inTier2, 60), sD: 0, sB: 0, slope }))
  openTier(asU(run('mr', 'dr', step), 0.45)); openTier(asU(run('es', 'fs', step), 0.42)); openTier(asU(run('mb', 'db', step), 0.47)); openTier(asU(run('dl', 'ml', step), 0.47).reverse().reverse())

  const RAKE = 0.71, ROOF = 33, LOW = 30.6
  for (const [a, b, s] of [['dr', 'es', 1], ['db', 'dl', -1]] as const) {
    const ms = run(a, b, step).map((m): U => ({ ...m, s2: meet(m.S, under(s, MIDB)), sD: meet(m.S, under(s, DECK)), sB: meet(m.S, under(s, DBACK)), slope: 0.345, sX: meet(m.S, under(s, CROSS)) }))
    // the upper deck: a short flight, the cross aisle's wall, the long flight
    const deck = (m: U): Flight => ({ s0: m.sD + 0.6, z0: 28.6, s1: m.sX!, z1: 28.6 + (m.sX! - m.sD - 0.6) * 0.56 })
    const high = (m: U): Flight => { const z = deck(m).z1 + 1.9; return { s0: m.sX! + 1.2, z0: z, s1: m.sB, z1: z + (m.sB - m.sX! - 1.2) * RAKE } }
    const cross = (m: U): P2[] => { const f = deck(m), h = high(m); return [[f.s1, f.z1], [f.s1 + 1.2, f.z1], [f.s1 + 1.2, h.z0]] }
    const mid = (m: U): P2[] => { const f = second(m); return [[f.s1, f.z1], ...(detail ? [[f.s1, 23.6], [f.s1 - 0.4, 23.6], [f.s1 - 0.4, 24.4], [f.s1, 24.4]] as P2[] : []), [f.s1, 26.4], [m.sD, 26.4], [m.sD, 28.6], [m.sD + 0.6, 28.6]] }
    const midParts = [...(detail ? [g.glass, g.grey, g.grey, g.grey] : []), g.glass, g.grey, g.grey, g.grey]
    const back = (m: U): P2[] => { const f = high(m), zr = Math.abs(on(m.S, m.sB)[1] - C[1]) > 51 ? LOW - 0.3 : ROOF - 0.3, t = Math.min((f.z1 - 1 - zr) / 0.84, m.sB - m.s2 + 3); return [[f.s1, f.z1], [f.s1, f.z1 + 1.1], [f.s1 + 0.5, f.z1 + 1.1], [f.s1 + 0.5, f.z1 - 1], [f.s1 + 0.5 - t, zr], [m.s2 + 0.8, zr], [m.s2 + 0.8, 0]] }
    each(ms, (A, B) => {
      bay(A.S, nose(A), B.S, nose(B), noseParts); tier(A.S, second(A), B.S, second(B), N.m)
      bay(A.S, mid(A), B.S, mid(B), midParts); tier(A.S, deck(A), B.S, deck(B), N.u); bay(A.S, cross(A), B.S, cross(B), [g.grey, g.grey]); tier(A.S, high(A), B.S, high(B), N.v)
      bay(A.S, back(A), B.S, back(B), [g.grey, g.grey, g.white, g.dark, g.grey, g.grey])
    })
    for (const [m, e] of [[ms[0], -1], [ms[ms.length - 1], 1]] as [U, 1 | -1][]) cap(m.S, [...nose(m), ...fine(second(m), N.m).slice(1), ...mid(m).slice(1), ...fine(deck(m), N.u).slice(1), ...cross(m).slice(1), ...fine(high(m), N.v).slice(1), ...back(m).slice(1)], g.grey, e)
    if (detail) ms.forEach((m, i) => {
      if (!i || i === ms.length - 1) return
      if (Math.abs(m.k) % 2 === 1) { const f = second(m), a = tread(f, N.m, 4), b: Flight = { s0: a[0], z0: tread(f, N.m, 3)[1], s1: f.s1, z1: f.z1 }; aisle(g.grey, m.S, { ...f, s1: a[0], z1: b.z0 }, 4); mouth(g, m.S, b, 4, 2); aisle(g.grey, m.S, b, 4, 2); aisle(g.grey, m.S, deck(m), N.u); aisle(g.grey, m.S, high(m), N.v)
        if ((((m.k + 1) / 2) % 2 + 2) % 2 === 1) { // a portal in the cross aisle, a concrete box standing into the short flight
          const f = deck(m), z = f.z1 + 1.9, d = ((f.s1 - f.s0) * 2) / N.u + 0.5, E: V3 = [m.S.d[1], -m.S.d[0], 0], O: V3 = [m.S.d[0], m.S.d[1], 0]
          block(g.grey, at3(m.S, [f.s1 + (1.5 - d) / 2, z - 2]), E, O, Z, [3.4, (1.5 + d) / 2, 2.15], [4]); block(g.dark, at3(m.S, [f.s1 - d, z - 0.95]), E, O, Z, [0.75, 0.12, 0.9], [3])
        } }
      const e: V3 = [m.S.d[1], -m.S.d[0], 0], D: V3 = [m.S.d[0], m.S.d[1], 0]
      for (const [z0, z1] of [[second(m).z1 - 0.1, 26.5]]) block(g.grey, at3(m.S, [m.s2 - 0.05, (z0 + z1) / 2]), e, D, Z, [0.16, 0.18, (z1 - z0) / 2], [3, 4, 5])
    })
    if (detail) for (const [m, e] of [[ms[0], 1], [ms[ms.length - 1], -1]] as [U, 1 | -1][]) for (const f of [deck(m), high(m)]) rake(m.S, f, e)
    if (s > 0) { // the press box in the river stand's last rows (aerial of about 2005, still there in September 2026)
      const c1 = W(s, 102.55, 6.6)
      plate(g.grey, [[102.55, 43.2], [107.4, 46.9], [107.4, 48.8], [102.55, 48.8]], (X, z, w) => [C[0] + X, C[1] + 12.2 - w, z], 11.2, true)
      if (detail) for (const o of [-3.4, 0, 3.4]) upright(g.glass, [c1[0], c1[1] + o], [0, 1], 1.55, 0.12, 45.8, 47.6)
    }
    // the underside's stepped beams, seen from the street
    if (detail) each(ms, (A, B, i) => { for (const t of [0.2, 0.4, 0.6, 0.8]) { const q = (m: U): V3 => { const p = back(m); return at3(m.S, [p[3][0] + (p[4][0] - p[3][0]) * t + 0.05, p[3][1] + (p[4][1] - p[3][1]) * t - 0.05]) }; beam(g.grey, q(A), q(B), 0.35, 0.3, Z, i === 0 ? [1] : i === ms.length - 2 ? [0] : [0, 1]) } })

    // -----------------------------------------------------------------------
    // The base building round the outside: a dark core, its roof, and the
    // street wall hung on it.
    const P = (a: number, r: number, z: number): V3 => { const [x, y] = dirOf(a), q = W(s, x * r, y * r); return [q[0], q[1], z] }
    /** A curved slab on the wall: angles at the foot and at the top, z0..z1, off0..off1 from the wall's radius. */
    const shell = (p: Part, [a0, a1]: number[], z0: number, z1: number, o0: number, o1: number, [b0, b1] = [a0, a1], radius: (a: number) => number = R, open = '', keep = [0, 180]) => { // keep: no kinks outside, where a slanting end runs through them
      const mids: number[] = []
      for (let v = Math.ceil(Math.max(a0, b0) / KINK) * KINK; v < Math.min(a1, b1); v += KINK) if (v > keep[0] && v < keep[1] && v > Math.max(a0, b0) + 0.05 && v < Math.min(a1, b1) - 0.05) mids.push(v)
      const foot = [a0, ...mids, a1], head = [b0, ...mids, b1], n = foot.length - 1
      const q = (i: number, top: boolean, o: number) => { const a = top ? head[i] : foot[i]; return P(a, radius(a) + o, top ? z1 : z0) }
      for (let i = 0; i < n; i++) {
        const j = i + 1 // clockwise, so seen from outside i is on the right
        const N = (i: number): V3 => { const [x, y] = dirOf(foot[i]); return [s * x, s * y, 0] }
        quad4(p, q(j, false, o1), q(i, false, o1), q(i, true, o1), q(j, true, o1), N(j), N(i))
        if (!open.includes('b')) quad4(p, q(i, false, o0), q(j, false, o0), q(j, true, o0), q(i, true, o0), add3([0, 0, 0], N(i), -1), add3([0, 0, 0], N(j), -1))
        if (!open.includes('t')) quad4(p, q(j, true, o1), q(i, true, o1), q(i, true, o0), q(j, true, o0))
        if (z0 > 0 && !open.includes('u')) quad4(p, q(j, false, o0), q(i, false, o0), q(i, false, o1), q(j, false, o1))
      }
      if (!open.includes('0')) quad4(p, q(0, false, o1), q(0, false, o0), q(0, true, o0), q(0, true, o1))
      if (!open.includes('1')) quad4(p, q(n, false, o0), q(n, false, o1), q(n, true, o1), q(n, true, o0))
    }
    const [HA, HB] = [72.5, 92.3]
    const inner = (a: number) => { const [x, y] = dirOf(a); let lo = 60, hi = 130; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (x * m < arc(95.2, 176)(Math.min(175, Math.abs(y * m)))) lo = m; else hi = m } return lo }
    const core = (a0: number, a1: number, z: number, off: number, radius = R) => {
      const cut = [a0]
      for (let v = Math.ceil(a0 / KINK + 0.01) * KINK; v < a1 - 0.05; v += KINK) cut.push(v)
      cut.push(a1)
      for (let i = 0; i + 1 < cut.length; i++) {
        const a = cut[i], b = cut[i + 1], ra = radius(a) + off, rb = radius(b) + off
        quad4(g.grey, P(b, rb, z), P(a, ra, z), P(a, inner(a), z), P(b, inner(b), z)); quad4(g.dark, P(b, rb, 0), P(a, ra, 0), P(a, ra, z), P(b, rb, z))
        quad4(g.grey, P(a, inner(a), 0), P(b, inner(b), 0), P(b, inner(b), z), P(a, inner(a), z))
      }
      for (const [a, e] of [[a0, 0], [a1, 1]]) { const q = [P(a, inner(a), 0), P(a, radius(a) + off, 0), P(a, radius(a) + off, z), P(a, inner(a), z)]; if (e) quad4(g.white, q[0], q[1], q[2], q[3]); else quad4(g.white, q[1], q[0], q[3], q[2]) }
    }
    core(36.6, 62, LOW, -2.4); core(62, HA, ROOF, -2.4); core(HA, HB, ROOF, -3.5, HALL); core(HB, 118, ROOF, -2.4); core(118, 146, LOW, -2.4)
    // the first white block, its far edge slanting; three slots
    const JOINTS = [17.4, 22.4, 27.6]
    const slant = ([a0, a1]: number[], [b0, b1]: number[], hidden: string) => { // in courses, so that the slanting end stays flat under its joints
      const zs = detail ? [0, 13.5, ...JOINTS, 34] : [0, 34], at = (p: number, q: number, z: number) => p + ((q - p) * z) / 34
      for (let i = 0; i + 1 < zs.length; i++) { const top = i + 2 === zs.length, [p, q] = [zs[i], zs[i + 1]]; shell(g.white, [at(a0, b0, p), at(a1, b1, p)], p, q, -2.6, 0, [at(a0, b0, q), at(a1, b1, q)], R, top ? (detail ? 'u' : '') : hidden, [36.6, 110]) }
    }
    slant([36.5, 47.5], [33.4, 47.5], 'tu')
    // the grey screen over a dark gap and a white foot
    shell(g.white, [47.5, 71.1], 0, 14.4, -2.5, 0, undefined, R, 'b0'); shell(g.grey, [49, 70.9], 16, 33.4, -0.7, 0, [49, 68.3])
    shell(g.white, [71, 72.5], 0, 34, -2.5, 0.1); if (detail) for (const [a, b] of [[68.4, 71.1], [47.4, 49.1], [110.4, 115.1]]) for (const z of [17.5, 21.6, 25.7, 29.8]) shell(g.white, [a, b], z, z + 1.1, -2.45, -0.95, undefined, R)
    // the glass hall with its gates below
    shell(g.glass, [HA, HB], 17, 32, -3.6, 0, undefined, HALL, '01'); shell(g.white, [HA, HB], 32, 33.8, -3.6, 0.3, undefined, HALL); shell(g.white, [HA, HB], 16.1, 17, -3.6, 0.3, undefined, HALL, '01')
    // the glass stair tower beside it, and the second white block
    shell(g.glass, [92.1, 93.3], 0, 37, -7, 0.1); slant([93.2, 114.5], [93.2, 110.2], 'btu')
    shell(g.grey, [113, 146], 16, 33.4, -0.7, 0, [115.6, 146]); shell(g.white, [114.4, 146], 0, 14.4, -2.5, 0, undefined, R, 'b')
    // plant rooms on the roof
    const room = (a: number, r: number, hl: number, hd: number, z0: number, z1: number, p = g.grey) => { const c = P(a, r, 0), [x, y] = dirOf(a); upright(p, [c[0], c[1]], [s * y, -s * x], hl, hd, z0, z1, [4]) }
    room(100.2, 117.6, 11.5, 4.3, ROOF - 0.1, 39.8); room(129, 126, 10.8, 3.6, LOW - 0.1, s > 0 ? 39.8 : 37); room(43.6, 129, 12, 2.4, LOW - 0.1, 36.8)
    room(92.6, 116.5, 2.2, 3.6, ROOF - 0.1, 36.4)
    // the slots of the white blocks
    for (const [a0, a1, zs] of [[39.6, 42.2, [30, 25, 19.8]], [101.1, 107, [30.3, 25, 19.5]]] as [number, number, number[]][]) for (const z of zs) shell(g.glass, [a0, a1], z - 0.45, z + 0.45, -0.1, 0.07, undefined, R, 'b')
    shell(g.glass, [97.7, 98.3], 14.8, 31, -0.1, 0.24, undefined, R, 'b')
    shell(g.glass, [49.2, 54.2], 22.5, 25.3, -0.1, 0.08, undefined, R, 'b')
    // the orange arrow on the screens (photos of 2022 to 2026)
    const arrow = (pts: Pt[]) => plate(g.sign, pts, (u, z, w) => P(u, R(u) + 0.02 + w, z), 0.22)
    arrow([[56.4, 24.2], [61.7, 27.8], [58.9, 25.1], [59.5, 22.3]])
    if (s < 0) arrow([[124.7, 23.5], [129.6, 27.3], [127.3, 24.1], [127.1, 20.6]])
    if (detail) for (const z of [17.6, 21.4, 25.2]) { // the end of the block over the corner plaza
      const a = P(36.6, inner(36.6) + 3, 0), b = P(36.6, R(36.6) - 4, 0); wall([b[0], b[1]], [a[0], a[1]], 4, [z, z + 2.2], 0.4)
    }
    if (detail) {
      // screens: the grid of their panels; the hall: fins and posts
      for (const [a0, a1, b0, b1, skip] of [[49, 70.9, 49, 68.3, 1], [113, 146, 115.6, 146, 0]]) {
        for (const z of [16.1, 20.4, 24.7, 29, 33.3]) { const t = (z - 16) / 17.4, x0 = a0 + (b0 - a0) * t, x1 = a1 + (b1 - a1) * t; shell(g.white, [skip && z > 22.4 && z < 25.4 ? 54.4 : x0 + 0.12, x1 - 0.12], z - 0.05, z + 0.05, -0.02, 0.09, undefined, R, 'b') }
        const n = Math.round((a1 - a0) / 2.1)
        for (let i = 0; i <= n; i++) { const a = a0 + 0.2 + ((a1 - a0 - 0.4) * i) / n, b = b0 + 0.2 + ((b1 - b0 - 0.4) * i) / n, zz = skip && a < 54.6 ? [[16, 22.4], [25.4, 33.3]] : [[16, 33.3]]; for (const [z0, z1] of zz) { const at = (z: number) => a + ((b - a) * (z - 16)) / 17.4; beam(g.white, P(at(z0), R(at(z0)) + 0.07, z0), P(at(z1), R(at(z1)) + 0.07, z1), 0.12, 0.14, P(a, 1, 0).map((v, k) => v - P(a, 0, 0)[k]) as V3) } }
      }
      for (const z of [18.9, 20.8, 22.7, 24.6, 26.5, 28.4, 30.2]) shell(g.white, [HA, HB], z - 0.07, z + 0.07, -0.02, 0.3, undefined, HALL, 'b01')
      for (const a of span(HA + 0.9, HB - 0.9, 10)) { const c = P(a, 121.05, 0), [x, y] = dirOf(a); upright(g.white, [c[0], c[1]], [s * y, -s * x], 0.09, 0.14, 16.9, 32.1, [4, 5]) }
      for (const a of span(HA + 1.4, HB - 1.4, 5)) { const c = P(a, 120, 0), [x, y] = dirOf(a); upright(g.white, [c[0], c[1]], [s * y, -s * x], 0.5, 0.5, 0, 16.2, [4, 5]) }
      shell(g.glass, [HA, HB], 0, 14.95, -3.55, -3.35, undefined, HALL, 'b01')
      for (const a of span(HA + 0.6, HB - 0.6, 12)) { const c = P(a, 117.7, 0), [x, y] = dirOf(a); upright(g.white, [c[0], c[1]], [s * y, -s * x], 0.08, 0.1, 0, 15, [4]) }
      for (const z of [13.2, 15]) shell(g.white, [HA, HB], z - 0.1, z + 0.1, -3.4, -3.2, undefined, HALL, 'b01')
      for (const z of [4, 8, 12, 16, 20, 24, 28, 32, 36]) if (z > 10 || s > 0) shell(g.white, [92.14, 93.1], z - 0.08, z + 0.08, -0.02, 0.25, undefined, R, 'b')
      // joints of the precast blocks, the window band's posts
      for (const [a0, a1, b0, b1] of [[36.5, 47.5, 33.4, 47.5], [93.3, 114.5, 93.3, 110.2]]) for (const z of JOINTS) { const t = z / 34; shell(g.grey, [a0 + (b0 - a0) * t + 0.12, a1 + (b1 - a1) * t - 0.12], z - 0.06, z + 0.06, -0.12, 0.17, undefined, R, 'b', [36.6, 110]) }
      for (const a of [50.4, 51.7, 53]) { const c = P(a, R(a) + 0.1, 0), [x, y] = dirOf(a); upright(g.white, [c[0], c[1]], [s * y, -s * x], 0.08, 0.08, 22.5, 25.3, [4, 5]) }
      // posts in the dark gap under the screens
      for (const a of [...span(49.5, 70.5, 5), ...span(116, 145, 7)]) { const c = P(a, R(a) - 0.36, 0), [x, y] = dirOf(a); upright(g.white, [c[0], c[1]], [s * y, -s * x], 0.2, 0.3, 14.3, 16.1, [4, 5]) }
    }
    if (detail) shell(g.glass, [136.5, 139.5], 24.8, 27, -0.1, 0.16, undefined, R, 'b')
    if (s < 0) { shell(g.white, [100, 114.6], 12.1, 12.9, -0.2, 6.5); shell(g.glass, [101, 113.4], 0, 12.1, -0.2, 0.1, undefined, R, 'b') }

    // -----------------------------------------------------------------------
    // The canopy: a white crescent to two points.
    const w3 = (X: number, Y: number, z: number): V3 => { const q = W(s, X, Y); return [q[0], q[1], z] }
    const YS = detail ? [...span(TIP[0][1], -84.4, 4), ...span(-84.4, 89.6, 27).slice(1), ...span(89.6, TIP[1][1], 4).slice(1)] : [TIP[0][1], -98, ...span(-84.4, 89.6, 12), 102, TIP[1][1]]
    const edge = (Y: number, end: boolean): V3[] => { const f = front(Y), b = end ? f + 0.25 : Math.max(CB(Y), f + 0.25), z = zF(Y), y = end ? zF(Y) : zB(Y), t = 1; return [w3(f, Y, z), w3(b, Y, y), w3(b, Y, y - t), w3(f, Y, z - t)] }
    YS.forEach((Y, i) => {
      if (i + 1 === YS.length) return
      const a = edge(Y, i === 0), b = edge(YS[i + 1], i === YS.length - 2)
      const N = (Y: number): V3 => { const d = (roofZ(front(Y) + 3, Y + 1) - roofZ(front(Y) + 3, Y - 1)) / 2; return uni([(s * (zF(Y) - zB(Y))) / Math.max(4, CB(Y) - front(Y)), -s * d, 1]) }, na = N(Y), nb = N(YS[i + 1]), neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
      quad4(g.white, b[0], a[0], a[1], b[1], nb, na); quad4(g.grey, a[3], b[3], b[2], a[2], neg(na), neg(nb)); quad4(g.white, a[3], a[0], b[0], b[3]); quad4(g.white, a[1], a[2], b[2], b[1])
      if (i === 0) quad4(g.white, a[0], a[3], a[2], a[1])
      if (i === YS.length - 2) quad4(g.white, b[0], b[1], b[2], b[3])
    })
    // the ring beam outside it, from point to point
    const RY = [TIP[0][1], ...(detail ? RIBS.flatMap((y, i) => (i ? [(y + RIBS[i - 1]) / 2, y] : [y])) : RIBS), TIP[1][1] - 6, TIP[1][1]]
    const rc = (Y: number, i: number): V3 => (i === 0 ? w3(TIP[0][0] + 0.1, Y, zF(Y) - 0.5) : i === RY.length - 1 ? w3(TIP[1][0] + 0.1, Y, zF(Y) - 0.5) : w3(RING(Y), Y, zR(Y) - 0.2))
    const sides = detail ? 6 : 4, tubeAt = (i: number): { q: V3[]; n: V3[] } => {
      const c = rc(RY[i], i), p = rc(RY[Math.max(0, i - 1)], Math.max(0, i - 1)), n = rc(RY[Math.min(RY.length - 1, i + 1)], Math.min(RY.length - 1, i + 1)), D = uni([n[0] - p[0], n[1] - p[1], 0]), E: V3 = [D[1], -D[0], 0]
      const N = Array.from({ length: sides }, (_, k): V3 => { const t = ((k + 0.5) * 2 * Math.PI) / sides; return add3(add3([0, 0, 0], E, Math.cos(t)), Z, Math.sin(t)) })
      return { n: N, q: N.map((v) => add3(c, v, detail ? 0.5 : 0.62)) }
    }
    RY.forEach((_, i) => {
      const { q: a, n: na } = tubeAt(i)
      if (i === 0) for (let k = 1; k + 1 < sides; k++) facing(g.white, a[0], a[k], a[k + 1], sub3(rc(RY[0], 0), rc(RY[1], 1)))
      if (i === RY.length - 1) { for (let k = 1; k + 1 < sides; k++) facing(g.white, a[0], a[k], a[k + 1], sub3(rc(RY[i], i), rc(RY[i - 1], i - 1))); return }
      const { q: b } = tubeAt(i + 1)
      for (let k = 0; k < sides; k++) { const l = (k + 1) % sides; quad4(g.white, a[l], a[k], b[k], b[l], na[l], na[k]) }
    })
    // the raking ribs from the roof out to the ring, square to a circle about X = -70
    const pol = (Y: number) => { const X = RING(Y), l = Math.hypot(X + 70, Y), ux = (X + 70) / l, uy = Y / l; return { l, at: (d: number, z: number): V3 => w3(X - ux * d, Y - uy * d, z), e: [s * uy, -s * ux, 0] as V3 } } // d inwards from the ring
    RIBS.forEach((Y, i) => {
      const { at, e } = pol(Y), top = zR(Y), k = lin([[0, 1], [72, 1], [97, 0.62], [109, 0.4]], Math.abs(Y)), z0 = (Math.abs(Y) < 56 ? ROOF : LOW) - 0.15
      const poly: Pt[] = [[14.3 * k + 1.2, z0], [14.3 * k - 1.4, z0], [6.8 * k - 0.6, 48.2 + (top - 56.3) * 0.6], [-0.35, top + 0.05], [0.5, top + 0.35], [3.2, top - 2.2 * k], [9.6 * k + 0.3, 48.4 + (top - 56.3) * 0.6]]
      if (detail) for (const o of [-0.62, 0.2]) plate(g.white, poly, (d, z, w) => add3(at(d, z), e, o + w), 0.42, true)
      else plate(g.white, poly.filter((_, i) => i !== 4 && i !== 5), (d, z, w) => add3(at(d, z), e, w - 0.55), 1.1, true)
      // its tie to the canopy's back edge
      const X = CB(Y) - 0.3
      if (Math.abs(Y) < 106) beam(g.white, w3(X, Y, zB(Y) - 0.35), at(0.2, top - 0.2), detail ? 0.45 : 0.7, detail ? 0.5 : 0.7, Z, [0, 1])
      if (!detail) return
      if (k > 0.9) { // the hanging strut and its rods
        const n = at(3.9, 44 + (top - 56.3) * 0.7)
        beam(g.white, n, at(0.9, top - 0.6), 0.28, 0.28); beam(g.white, n, at(7.6, 48.6 + (top - 56.3) * 0.6), 0.28, 0.28)
        beam(g.white, w3(X, Y, zB(Y) - 0.9), at(11.5, z0 + 0.1), 0.22, 0.22)
      }
      const Q = RIBS[i + 1]
      if (Q === undefined) return
      const B = pol(Q), kb = lin([[0, 1], [72, 1], [97, 0.62], [109, 0.4]], Math.abs(Q)), tb = zR(Q)
      beam(g.white, at(8 * k, 46.6 + (top - 56.3) * 0.6), B.at(8 * kb, 46.6 + (tb - 56.3) * 0.6), 0.45, 0.45, Z, Math.abs(Q) > 95 || Math.abs(Y) > 95 ? [] : [0, 1])
      if (Y === 28 || Y === -72.4) { beam(g.white, at(8 * k, 46.4 + (top - 56.3) * 0.6), B.at(14 * kb, z0 + 0.6), 0.36, 0.36); beam(g.white, B.at(8 * kb, 46.4 + (tb - 56.3) * 0.6), at(14 * k, z0 + 0.6), 0.36, 0.36) }
    })
    if (detail) {
      // the rail with its lamps under the canopy's front edge, and the light poles on the back edge
      const LY = span(-80, 84, 18)
      LY.forEach((Y, i) => {
        const a = w3(CF(Y) + 1.2, Y, zF(Y) - 2.4)
        if (i % 2 === 0) beam(g.dark, a, w3(CF(Y) + 1.2, Y, zF(Y) - 0.9), 0.2, 0.2, [1, 0, 0], [0, 1])
        if (i + 1 < LY.length) {
          const y = LY[i + 1], b = w3(CF(y) + 1.2, y, zF(y) - 2.4), m = (Y + y) / 2
          beam(g.dark, a, b, 0.6, 0.4, Z, i === 0 ? [1] : i === LY.length - 2 ? [0] : [0, 1])
          block(g.white, w3(CF(m) + 0.75, m, zF(m) - 2.75), [0, 1, 0], uni([-s, 0, -0.55]), uni([-s * 0.55, 0, 1]), [3.1, 0.2, 0.45])
          g.lamp.lens(w3(CF(m) + 0.75, m - 2.9, zF(m) - 2.75), w3(CF(m) + 0.75, m + 2.9, zF(m) - 2.75), 0.66, [-s, 0, -0.55], 0.26)
        }
      })
      for (const Y of [-54, -41.6, -21.5, -4, 9.8, 22.7, 35]) { const q = W(s, CB(Y) - 0.8, Y), z = zB(Y); upright(g.white, q, [1, 0], 0.11, 0.11, z - 0.3, z + 6, [4]); block(g.white, [q[0], q[1], z + 6.05], [1, 0, 0], [0, 1, 0], Z, [0.4, 0.4, 0.12]); g.lamp.lens([q[0] - 0.32, q[1], z + 5.93], [q[0] + 0.32, q[1], z + 5.93], 0.64, [0, 0, -1]) }
      // "Paycor STADIUM" on the ring beam, reading along +Y from outside
      const onRing = (z0: number) => (u: number, v: number, w: number): V3 => { const X = RING(u) + 0.55 + w; return w3(X, u, z0 + v) }
      wordmark(1, g.dark, onRing(53.7), -19.3, -0.4, 2.7, 0.5, 0.35)
      wordmark(2, g.sign, onRing(53.5), 1.2, 17.2, 2.2, 0.48, 0.35)
      plate(g.sign, ARROW.map(([u, v]): Pt => [-6.6 + u * 0.62, 57 + v * 0.62]), (u, z, w) => w3(RING(u) + 0.5 + w, u, z), 0.35, true)
      for (const Y of [-18, -13, -5, 2.5, 7, 12, 16.5]) beam(g.grey, w3(RING(Y) - 0.1, Y, zR(Y) - 0.1), w3(RING(Y) + 0.62, Y, zR(Y) - 1.2), 0.18, 0.18)
      // and on the canopy's roof (NAIP of 22 May 2023), the tops of the letters towards the field
      const onRoof = (base: (u: number) => number) => (u: number, v: number, w: number): V3 => { const X = base(u) - v; return w3(X, u, roofZ(X, u) - 0.06 + w) }
      wordmark(1, g.dark, onRoof((u) => lin([[-31, 103.6], [2.5, 104.7]], u)), -31.3, 2.4, 6.4, 1.15, 0.42, false)
      wordmark(2, g.dark, onRoof((u) => lin([[5.8, 104.3], [36.6, 102.9]], u)), 5.8, 36.6, 3.9, 0.95, 0.42, false)
      plate(g.sign, ARROW.map(([u, v]): Pt => [-10.3 + u, v]), (u, v, w) => { const X = 98.3 - v; return w3(X, u, roofZ(X, u) - 0.06 + w) }, 0.6)
    }
  }

  // -------------------------------------------------------------------------
  // The river end: five blocks of seats behind the bowl, passages between them.
  const wedge = (A: Station, B: Station, la: number, lb: number, z0: number, za: number, zb: number, n: number, seatN: number) => {
    const st = fan(A, B, seatN), F = (t: number): Flight => ({ s0: 0.4, z0, s1: la + (lb - la) * t, z1: za + (zb - za) * t })
    const Q = (f: Flight): P2[] => [[f.s1, f.z1], [f.s1, f.z1 + 1], [f.s1 + 0.4, f.z1 + 1], [f.s1 + 0.4, 0]]
    for (let i = 0; i < seatN; i++) {
      const a = F(i / seatN), b = F((i + 1) / seatN), O: P2[] = [[0, 0], [0, z0 + 0.02], [0.4, z0 + 0.02]]
      bay(st[i], O, st[i + 1], O, [g.grey, g.grey]); tier(st[i], a, st[i + 1], b, n); bay(st[i], Q(a), st[i + 1], Q(b), [g.grey, g.grey, g.grey])
    }
    for (const [S, f, e] of [[st[0], F(0), -1], [st[seatN], F(1), 1]] as [Station, Flight, 1 | -1][]) cap(S, [[0, z0 + 0.02], [0.4, z0 + 0.02], ...fine(f, n), ...Q(f).slice(1)], g.grey, e)
    return { st, F }
  }
  {
    const G: [XY, XY, number][] = [[[-44.6, 88.3], [-49.6, 110], 18], [[-31.8, 89.6], [-33.6, 109.4], 17.2], [[-17, 90.2], [-17.2, 107], 16.4], [[-2.6, 90.3], [-2.4, 104.8], 15.8], [[11.8, 89.6], [12.3, 101.2], 15.2], [[23.2, 88.8], [24.6, 96.2], 13.4]]
    const w = detail ? 1.05 : 1.05
    for (let i = 0; i < 5; i++) {
      const [a, b] = [G[i], G[i + 1]], sh = (p: XY, d: number): XY => [p[0] + d, p[1]], A = cutOf(sh(a[0], i ? w : 0), sh(a[1], i ? w : 0)), B = cutOf(sh(b[0], i < 4 ? -w : 0), sh(b[1], i < 4 ? -w : 0))
      const L = (q: typeof a) => Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1])
      const { st, F } = wedge(A, B, L(a), L(b), 10.6, a[2], b[2], 6, 2)
      if (detail) aisle(g.grey, st[1], F(0.5), 6)
    }
  }
  // The city end's upper tier: two flights with a wall between, a deep
  // parapet, and its raking underside on struts over the concourse roof.
  {
    const A = cutOf([20.4, -96.5], [27, -133.5]), B = cutOf([-34, -96.5], [-37.6, -122.5]), n = detail ? 10 : 4, st = fan(A, B, n)
    const far: [XY, XY] = [[27, -133.5], [-37.6, -122.5]], L = (S: Station) => { const e: XY = [far[1][0] - far[0][0], far[1][1] - far[0][1]], w: XY = [far[0][0] - S.p[0], far[0][1] - S.p[1]]; return (w[0] * e[1] - w[1] * e[0]) / (S.d[0] * e[1] - S.d[1] * e[0]) }
    const f1: Flight = { s0: 0.7, z0: NOSE, s1: 8.4, z1: 16.2 }, f2 = (S: Station): Flight => ({ s0: 8.6, z0: 18.7, s1: L(S), z1: 18.7 + (L(S) - 8.6) * 0.5 })
    const O: P2[] = [[0.2, 8.3], [1.8, 8.3], [1.8, 10.5], [0, 10.5], [0, NOSE], [0.7, NOSE]], step2: P2[] = [[8.4, 16.2], [8.4, 18.7], [8.6, 18.7]]
    const Q = (S: Station): P2[] => { const f = f2(S), t = (f.z1 - 2.4 - 16) / 0.5; return [[f.s1, f.z1], [f.s1, f.z1 + 1.3], [f.s1 + 0.5, f.z1 + 1.3], [f.s1 + 0.5, f.z1 - 2.4], [f.s1 + 0.5 - t, 16], [f.s1 + 0.5 - t, 0]] }
    for (let i = 0; i < n; i++) { const [a, b] = [st[i], st[i + 1]]; bay(a, [[0.2, 0], ...O], b, [[0.2, 0], ...O], [g.grey, ...noseParts]); tier(a, f1, b, f1, 4); bay(a, step2, b, step2, [g.grey, g.grey]); tier(a, f2(a), b, f2(b), 13); bay(a, Q(a), b, Q(b), [g.grey, g.grey, g.grey, g.dark, g.grey]) }
    for (const [S, e] of [[A, -1], [B, 1]] as [Station, 1 | -1][]) cap(S, [...O, ...fine(f1, 4).slice(1), ...step2.slice(1), ...fine(f2(S), 13).slice(1), ...Q(S).slice(1)], g.grey, e)
    if (detail) for (const [S, e] of [[A, 1], [B, -1]] as [Station, 1 | -1][]) { rake(S, f1, e); rake(S, f2(S), e) }
    upright(g.white, [-6.5, -122.8], [1, 0], 4.6, 2.6, 26.7, 31.6)
    if (detail) {
      st.forEach((S, i) => {
        const f = f2(S)
        if (i && i < n && i % 2 === 0) { aisle(g.grey, S, f1, 4); aisle(g.grey, S, f, 13) }
        if (i && i < n && i % 2 === 1) { const c = at3(S, [8.3, 17.2]); block(g.dark, c, [S.d[1], -S.d[0], 0], [S.d[0], S.d[1], 0], Z, [0.9, 0.12, 1.0], [3]) }
        const z = f.z1 - 2.4, foot = at3(S, [f.s1 - 3.4, 16.4])
        const foot2: V3 = i === 0 ? add3(foot, [-0.6, 0, 0]) : i === n ? add3(foot, [0.6, 0, 0]) : foot
        for (const o of [-2.6, 2.6]) { if ((i === 0 && o < 0) || (i === n && o > 0)) continue; const T = at3(S, [f.s1 - 0.4, z - 0.4]); beam(g.grey, foot2, add3(T, [S.d[1], -S.d[0], 0], o), 0.5, 0.5) }
      })
      wall([-3.3, -120.2], [-10.8, -120.2], 3, [27.6, 30.8], 0.42)
    }
  }
  // the concourse building behind it, and the wing under the corner stand's end
  slab([[-76, -105.5], [-64, -114], [-50.6, -122], [-49, -114], [-37, -117], [20, -120], [27, -128], [29, -133], [30, -145], [14, -146.6], [-8, -145], [-28, -139.5], [-45, -131.5], [-62, -122.5], [-79, -112]], 0, flat(16.6), g.white, g.grey)
  slab([[29, -124], [38, -122.4], [39.5, -130.5], [30.5, -132.6]], 0, flat(16.75), g.white, g.grey)
  slab([[34, -116.4], [52, -107.5], [64, -102], [64.5, -106.5], [52, -122], [38.4, -128.4], [36.2, -122]], 0, flat(26), g.white, g.grey)
  slab([[51, -96.8], [53.8, -88.3], [64.5, -94], [64.5, -106], [54, -107.5]], 0, flat(30), g.white, g.grey)
  // the plazas at the open corners, 10.6 m
  slab([[-59.5, 73.5], [-55.3, 73.2], [-49.3, 82.2], [-44.3, 88.2], [-30, 89.6], [-17, 90.2], [10, 89.7], [24, 88.7], [31, 85.2], [39.2, 73.6], [64, 98.5], [61, 112.6], [41, 126.5], [-33, 133], [-35, 137], [-51.4, 128], [-59.7, 122.6], [-75, 112.5], [-82, 106], [-81.5, 92.5]], 0, flat(10.62), g.white, g.grey)
  slab([[-54.5, -89.5], [-47, -95.2], [-40, -98.8], [-36, -98.8], [-38, -120], [-50, -124], [-64, -117], [-79, -108.5]], 0, flat(10.62), g.white, g.grey)
  slab([[19.4, -97.2], [24.9, -98.2], [26.4, -92.6], [35, -121], [30, -130], [27, -131]], 0, flat(10.62), g.white, g.grey)

  // The river end's building with its white roof, blocks beside it.
  const RIVER: XY[] = [[-42, 153.6], [-33, 131.8], [-13, 121.4], [31, 103.6], [36.6, 109.5], [41, 126.6], [27, 134.4], [10, 142.2], [-4, 145.6], [-20, 149.3]]
  slab(RIVER, 18.4, flat(19.6), g.white, g.white, true)
  const inset = RIVER.map(([x, y]): XY => { const l = Math.hypot(x, y - 129); return [x * (1 - 0.9 / l), 129 + (y - 129) * (1 - 0.9 / l)] })
  slab(inset, 0, flat(18.5), g.white, g.grey)
  slab([[32, 104], [47, 98.4], [60, 112.4], [40.8, 126.2], [36.4, 109.5]], 0, flat(15.2), g.white, g.grey)
  upright(g.white, [37, 121.5], [0.12, 0.99], 4.6, 2.6, 15, 23, [])
  slab([[-60, 118.4], [-56, 116.4], [-40.6, 129], [-44, 132.4]], 0, flat(14.6), g.white, g.grey)
  // the covered escalator from the city stand down to the plaza, and the stairs beside the corner stand
  const escalator = (a: V3, b: V3, w = 3) => { beam(g.grey, a, b, w, 1.2); beam(g.glass, add3(a, Z, 1.5), add3(b, Z, 1.5), w - 0.3, 2); beam(g.white, add3(a, Z, 2.65), add3(b, Z, 2.65), w, 0.35) }
  escalator([-78.5, 98.6, 23.6], [-57.6, 114.6, 10.2]); upright(g.white, [-67.5, 107], [0.8, 0.6], 0.5, 0.9, 0, 17, [4])
  beam(g.grey, [63.5, -110, 24.6], [49.5, -129.5, 11], 3.4, 1.2)
  if (detail) for (const k of [-1, 1]) beam(g.white, [63.5 + k * 1.2, -110 - k * 0.86, 25.6], [49.5 + k * 1.2, -129.5 - k * 0.86, 12], 0.14, 0.9)

  // -------------------------------------------------------------------------
  // The two video boards under their white wings.
  /** A board's body in its own plane: o the origin, e to the reader's right on the pitch side, n towards the pitch. */
  const board = (o: XY, e: XY, n: XY, body: Pt[], screen: Pt[], d: number) => {
    const P = (u: number, z: number, w: number): V3 => [o[0] + e[0] * u + n[0] * w, o[1] + e[1] * u + n[1] * w, z]
    plate(g.white, body, (u, z, w) => P(u, z, w - d), d, true); plate(g.dark, screen, (u, z, w) => P(u, z, w - 0.05), 0.4)
    return P
  }
  /** A wing: a thin closed lens in plan with its own heights at the corners. */
  const lens = (poly: XY[], z: (q: XY) => number, t: number) => {
    let A = 0
    poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; A += a[0] * b[1] - b[0] * a[1] })
    const q = A < 0 ? [...poly].reverse() : poly
    q.forEach((a, i) => { const b = q[(i + 1) % q.length]; quad4(g.white, [a[0], a[1], z(a) - t], [b[0], b[1], z(b) - t], [b[0], b[1], z(b)], [a[0], a[1], z(a)]) })
    for (const [i, j, k] of triangulate(q)) { tri(g.white, [...q[i], z(q[i])], [...q[j], z(q[j])], [...q[k], z(q[k])]); tri(g.grey, [...q[i], z(q[i]) - t], [...q[k], z(q[k]) - t], [...q[j], z(q[j]) - t]) }
  }
  {
    // River end: seen from the pitch +x is on the right.
    const P = board([0, 113.6], [1, 0], [0, -1], [[-31.5, 36.9], [-28, 28.6], [-27.4, 27.6], [1, 27.6], [5, 24.6], [8.2, 27.8], [10.4, 37.1]], [[-27, 28], [-0.2, 28], [-0.2, 36.7], [-27, 36.7]], 3.4)
    const z = (q: XY) => lin([[-37, 38.1], [-10, 39.7], [21, 39.3]], q[0])
    lens([[-37, 115.3], [-28, 113.2], [0, 113.2], [21, 116.2], [6, 119.8], [-12, 121.4], [-26, 119.6]], z, 0.7)
    // its loge under the wing, and the open truss beside it
    plate(g.grey, [[-29, 36.8], [-12, 36.8], [-12, 39], [-29, 37.95]], (u, z1, w) => P(u, z1, w - 3.6), 2.8, true)
    for (const x of [-8, -2, 4, 9.5]) for (const w of detail ? [-0.8, -3] : [-1.9]) beam(g.white, P(x, 36.9, w), P(x, z([x, 0]) - 0.6, w), detail ? 0.3 : 0.5, detail ? 0.3 : 0.5, [1, 0, 0], [0])
    if (detail) { for (const x of [-8, -2, 4]) for (const w of [-0.8, -3]) beam(g.white, P(x, 37, w), P(x + 5.8, z([x + 5.8, 0]) - 0.7, w), 0.2, 0.2); for (let i = 0; i < 7; i++) block(g.glass, P(-25.6 + i * 2, 37.75, -0.75), [1, 0, 0], [0, -1, 0], Z, [0.78, 0.12, 0.55], [2]) }
    for (const x of [-20.5, -8.5]) upright(g.white, [x, 115.4], [1, 0], 0.85, 0.85, 0, 27.8, [4, 5])
    upright(g.grey, [-10, 122.6], [1, 0], 2, 1.8, 19, 31, [4])
    upright(g.white, [-10, 124.8], [1, 0], detail ? 0.14 : 0.3, detail ? 0.14 : 0.3, 19, 56, [4])
    if (detail) {
      // the name on its back, to the river
      wordmark(1, g.dark, (u, v, w) => [-u, 119.4 + w, 35.2 + v], -21.8, -12.9, 1.5, 0.3, 0.25, true)
      wordmark(2, g.sign, (u, v, w) => [-u, 119.4 + w, 35.1 + v], -11.9, -3, 1.25, 0.3, 0.25, true)
      plate(g.sign, ARROW.map(([u, v]): Pt => [-15.6 + u * 0.33, 37.1 + v * 0.33]), (u, v, w) => [-u, 119.4 + w, v], 0.25, true)
      for (const z1 of [35, 36.4]) beam(g.grey, [21.8, 119.25, z1], [3, 119.25, z1], 0.25, 0.25)
      for (const x of [4, 10, 16, 21]) beam(g.grey, [x, 119.3, 35], [x > 9 ? 9 : x, 116.4, 36.2], 0.2, 0.2)
      for (const z1 of [30, 32.4, 34.8]) beam(g.grey, P(-30 + (z1 - 30) * -0.2, z1, -3.42), P(8.6 + (z1 - 30) * 0.2, z1, -3.42), 0.1, 0.1)
    }
  }
  {
    // City end, turned to the pitch over the corner stand: from (12, -124.4) to (62.4, -104.4).
    const e: XY = [-0.929, -0.369], n: XY = [-0.369, 0.929], o: XY = [62.2, -104.6]
    const P = board(o, e, n, [[-0.4, 42.2], [1.6, 30.4], [30.5, 31.6], [33.5, 28.6], [36, 32], [39.6, 43.6]], [[2, 31], [30.4, 32], [30.4, 42.6], [2, 41.8]], 3)
    const z = (q: XY) => lin([[11, 46], [40, 45.2], [63, 42.9]], q[0])
    lens([[11.5, -125], [30, -115.4], [45, -110], [63, -103], [55, -111], [42, -117], [30, -120.6]], z, 0.7)
    for (const u of detail ? [4, 12, 20, 28, 36] : [8, 22, 36]) beam(g.white, P(u, 41.8, -1.5), [P(u, 0, -1.5)[0], P(u, 0, -1.5)[1], z([P(u, 0, -1.5)[0], 0]) - 0.6], 0.45, 0.45, [1, 0, 0])
    for (const u of [6, 18, 29]) { const q = P(u, 0, -1.6); upright(g.white, [q[0], q[1]], e, 0.9, 0.9, 10, 32, [4, 5]) }
    upright(g.grey, [35.4, -123], [0.929, 0.369], 2, 1.6, 10, 38.6, [])
    if (detail) for (const z1 of [34, 37, 40]) beam(g.grey, P(1.4, z1, -3.02), P(36.4, z1, -3.02), 0.1, 0.1)
  }

  if (!detail) return g
  // =========================================================================
  // The detail model only.
  GRID.forEach((m, i) => { if (i && Math.abs(m.k) % 2 === 1) aisle(g.grey, m.S, lower(m), N.a) })
  /** Framed windows along a wall; the reader sees a on the left. */
  function wall(a: XY, b: XY, n: number, [z0, z1]: [number, number], hw = 0.44) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), E: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], No: V3 = [E[1], -E[0], 0]
    for (let i = 0; i < n; i++) {
      const t = (L * (i + 0.5)) / n, c: V3 = [a[0] + E[0] * t, a[1] + E[1] * t, (z0 + z1) / 2], h = (hw * L) / n
      block(g.glass, add3(c, No, 0.02), E, No, Z, [h, 0.08, (z1 - z0) / 2], [2])
      for (const k of i ? [1] : [-1, 1]) block(g.grey, add3(add3(c, No, 0.07), E, k * h), E, No, Z, [0.1, 0.13, (z1 - z0) / 2 + 0.1], [2])
    }
  }
  // glass of the end buildings: the river front, the city concourse, the corner block's two bands
  const RF = inset
  for (const [i, j, n] of [[6, 5, 3], [7, 6, 4], [8, 7, 3], [9, 8, 4], [0, 9, 5]] as const) { wall(RF[j], RF[i], n, [7.6, 10.4], 0.46); wall(RF[j], RF[i], n, [13.2, 17.4], 0.46) }
  wall(RF[1], RF[2], 4, [12.6, 16.8], 0.46); wall(RF[2], RF[3], 9, [12.6, 16.8], 0.46)
  wall([60, 112.4], [40.8, 126.2], 5, [9.6, 13.6], 0.46)
  for (const [a, b, n] of [[[-62, -122.5], [-45, -131.5], 4], [[-45, -131.5], [-28, -139.5], 4], [[-28, -139.5], [-8, -145], 4], [[-8, -145], [14, -146.6], 4], [[14, -146.6], [30, -145], 3]] as [XY, XY, number][]) wall(a, b, n, [11.6, 15], 0.46)
  for (const z of [21, 25.4]) { wall([51, -96.8], [54, -107.5], 3, [z, z + 1.8], 0.485); wall([53.8, -88.3], [51, -96.8], 2, [z, z + 1.8], 0.485) }
  return g
}
/** A triangle wound to face along `want`. */
function facing(p: Part, a: V3, b: V3, c: V3, want: V3) { if (dot3(crs(sub3(b, a), sub3(c, a)), want) > 0) tri(p, a, b, c); else tri(p, a, c, b) }

/** The orange arrow of the sign, its point at the origin, in metres of the canopy's roof (NAIP). */
const ARROW: Pt[] = [[0, 0], [-3.4, 1.4], [-7.2, 2.5], [-5, 0.9], [-3.5, -0.1], [-4.1, -1.1]]
/** The two words as traced from the NAIP orthophoto of 22 May 2023: u and x (downwards) in metres. */
const WORDS: Record<1 | 2, { u: [number, number]; base: (u: number) => number; cap: number; draw: (p: Pen) => void }> = {
  1: { u: [-27.4, 6.4], base: () => 84.1, cap: 6.6, draw: (p) => p
    .moveTo([-26.8, 84.1]).lineTo([-26.8, 77.7]).lineTo([-24.4, 77.6]).quadTo([-21.8, 77.7], [-21.8, 79.3], 4).quadTo([-21.9, 80.8], [-24.2, 80.8], 4).lineTo([-26.3, 80.8])
    .moveTo([-20.6, 80.3]).quadTo([-17, 79], [-16.9, 81.6], 5).lineTo([-16.9, 84]).moveTo([-17.3, 81.9]).lineTo([-19.3, 81.9]).quadTo([-21.3, 82], [-21.2, 82.9], 3).quadTo([-21, 83.8], [-19.2, 83.7], 3).quadTo([-17.6, 83.6], [-17.2, 82.8], 3)
    .moveTo([-15.7, 80.1]).lineTo([-13.1, 83.8]).moveTo([-10.9, 80.1]).lineTo([-14.3, 86.2])
    .moveTo([-5.3, 80.7]).quadTo([-9.6, 79], [-9.7, 82.1], 6).quadTo([-9.6, 85.3], [-5.2, 83.7], 6)
    .circle([-1.7, 82.2], 2.5, 1.95, 14)
    .moveTo([2.7, 84.2]).lineTo([2.7, 80.1]).moveTo([2.7, 81.6]).quadTo([3.4, 80.2], [6.1, 80.5], 4) },
  2: { u: [9.7, 40.6], base: (u) => 84.3 - ((u - 9.7) / 30.9) * 1.8, cap: 4.1, draw: (p) => p
    .moveTo([12.5, 80.9]).quadTo([10.3, 79.7], [10.3, 81.1], 4).quadTo([10.4, 82], [11.4, 82.2], 3).quadTo([12.7, 82.6], [12.4, 83.4], 3).quadTo([11.9, 84.4], [10, 83.8], 4)
    .moveTo([14.1, 80.3]).lineTo([17.3, 80.2]).moveTo([15.7, 80.6]).lineTo([15.7, 84])
    .moveTo([18.3, 83.9]).lineTo([19.8, 80]).lineTo([21.4, 83.7]).moveTo([19.1, 82.7]).lineTo([20.7, 82.6])
    .moveTo([23.3, 83.4]).lineTo([23.2, 79.8]).lineTo([24.6, 79.7]).quadTo([26.6, 79.8], [26.5, 81.5], 4).quadTo([26.4, 83.2], [24.6, 83.3], 4).lineTo([23.6, 83.4])
    .moveTo([28.9, 79.4]).lineTo([28.9, 83.1])
    .moveTo([31.4, 79.2]).lineTo([31.5, 81.4]).quadTo([31.6, 82.8], [32.7, 82.7], 3).quadTo([33.8, 82.6], [33.8, 81.2], 3).lineTo([33.8, 79])
    .moveTo([36.2, 82.5]).lineTo([36.6, 78.8]).lineTo([38.2, 81.4]).lineTo([39.5, 78.6]).lineTo([40.2, 82.2]) },
}
/** One word of the sign: its letters from u0 to u1 at cap height `cap`, strokes `width` wide standing out `depth`. */
function wordmark(k: 1 | 2, p: Part, place: (u: number, v: number, w: number) => V3, u0: number, u1: number, cap: number, width: number, depth: number, back = true) {
  const w = WORDS[k], pen = new Pen(); w.draw(pen)
  const hw = width / 2
  strokes(p, pen.paths.map((q) => q.map(([u, x]): Pt => [u0 + hw + ((u - w.u[0] - 0.6) / (w.u[1] - w.u[0] - 1.2)) * (u1 - u0 - width), hw + ((w.base(u) - x) / w.cap) * (cap - hw)])), { width, depth, place, back })
}

/** Floodlit after dark: the canopies, their ring and ribs. */
const lit = (p: V3) => (p[2] > 47 ? 1 : p[2] > 40 ? 0.4 : 0)
export const materials = (g: Parts) => [
  { part: g.seat, material: finish('bengals-seats', 0x466a5f) },
  { part: g.white, material: { ...finish('paycor-white', 0xf3f1eb), floodlight: lit } },
  { part: g.grey, material: finish('paycor-grey', 0xa3a5a3) },
  { part: g.dark, material: finish('paycor-dark', 0x4e5559) },
  { part: g.glass, material: windowVariant(2, 0x5f807c) },
  { part: g.sign, material: finish('neon-paycor-orange', 0xe8743b) },
  { part: g.lamp, material: FLOODLIGHT },
]

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = materials(build(detail)).filter(({ part }) => part.triangles), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Paycor Stadium', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 142, osm: 'relation/280132', height: 59.6,
    })
    console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join('  '))
    const [maxT, maxB] = detail ? [40000, 1500000] : [6500, 250000]
    const out = new URL(`../models/cin-paycor-stadium${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    await Bun.write(out, glb)
    if (triangles > maxT || glb.length > maxB) console.error('BUDGET')
  }
}
