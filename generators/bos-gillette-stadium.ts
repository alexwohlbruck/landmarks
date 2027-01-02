/**
 * Gillette Stadium, Foxborough, Massachusetts (NFL, New England Patriots;
 * MLS, New England Revolution; opened 2002, HOK Sport; north end rebuilt
 * 2022-23) — procedural, CC0-1.0, no textures. Two models from the same
 * measurements: bos-gillette-stadium.glb and, one step finer, .detail.glb.
 * bun generators/bos-gillette-stadium.ts
 *
 * Map frame: x across the field (east sideline +x), y along it towards the
 * north end zone, z up, metres. Placed at bearing 341°. The anchor is the
 * area centroid of the stadium outline (building=stadium relation/18511569):
 * -71.2642654, 42.0909489. The bowl itself, measured in all four quadrants
 * of the lidar, has its middle at (-7.5, -0.5) and stands 1.25° clockwise
 * of that bearing (342.25°), so everything is built in the bowl's own frame
 * (u across, v along) and turned at the end.
 *
 * z = 0 is the field, at the level of the parking lots on the east and
 * south (lidar: the field 1.6 m over the box's lowest ground). On the west
 * the ground is a terrace 14.3 m higher, so the lower 14 m of the west wall
 * are in the ground, as the real ones are. `elevation` is 0. The pitch, its
 * markings, the plaza with its planted stairs and the Sports Illustrated
 * Pavilion are not part of the model; the lighthouse is, being joined to
 * the stadium by the bridge and the plaza deck.
 *
 * What makes it read as itself, from the photos:
 * 1. two tall sideline stands: a navy lower bowl with a red wall round the
 *    field, red club seats at midfield between navy corner stands, two
 *    glazed suite levels between ribbon boards, and a steep upper deck;
 * 2. the row of floodlights along each of them, on a truss carried forward
 *    over the top rows by navy steel frames that show all down the pale
 *    soffit outside (there is no canopy roof);
 * 3. the 2023 north end: a curved glass hall leaning out over an open
 *    concourse, the 22,000 sq ft board, "Gillette STADIUM" twice to the
 *    north and once to the field, the arched bridge over the ramp to the
 *    field;
 * 4. the lighthouse, 66.7 m, eight-sided, with navy ladder frames up its
 *    corners, a gallery and a glass lantern;
 * 5. the low south end: the board between two stepped shafts with the name
 *    between them, a club under an awning on the west, open walkways on the
 *    east, a glazed lounge at field level;
 * 6. open navy steel ramp towers at the two north corners and the south;
 * 7. the west front: a glass hall between two stair towers with flat navy
 *    canopies, brick walls over glazed wings.
 *
 * Evidence
 * - OSM (ODbL): relation/18511569, the outline; way/1424851636, the
 *   lighthouse (its eight corners give the plan and place).
 * - Measured, lidar: USGS 3DEP MA_CentralEastern_1_2021 (public domain),
 *   0.5 m grid, every point return: the rings of the bowl every 5°, the
 *   slope of each tier, soffit, truss, roofs, towers, ramps, the whole south
 *   end. It was flown in 2021, BEFORE the north end was rebuilt: nothing
 *   north of v = 96 between the ramp towers comes from it.
 * - Measured, USGS NAIP orthophoto (public domain, 0.5 m): aisles, plan of
 *   the new north end.
 * - Published (Wikipedia, "Gillette Stadium", read 2026-11): the lighthouse
 *   "reaches 218 feet at the top" (66.4 m); the board is 22,000 sq ft.
 * - The lighthouse's 66.7 m rests on two photos taken after the rebuild and
 *   on the published figure, not on the ground's level: the top-seat photo
 *   (November 2024), its camera solved from lidar points of the bowl, puts
 *   the cap at 65.4-66.5 m over the field; the entrance photo (March 2025),
 *   solved from corners of the upper decks, gives 66.7 m and the heights of
 *   the gallery, the hall and the signs.
 * - The ramp opening, bridge and corner stands in the north are in the
 *   top-seat photo (2024) and the panorama (2025); red club seats on both
 *   sides in the panorama (2025).
 * - Lettering in the seats: none seen (panorama March 2025, top seat
 *   November 2024, Iraq v Norway June 2026, Abzeronow 2021, Art N. 2007).
 * - Photos (Wikimedia Commons):
 *   Kenneth C. Zirkel, "Gillette Stadium entrance and lighthouse" (CC BY-SA
 *     4.0, March 2025, the north end and lighthouse from the north)
 *     https://commons.wikimedia.org/wiki/File:Gillette_Stadium_entrance_and_lighthouse.jpg
 *   Kenneth C. Zirkel, "Gillette Stadium panorama" (CC BY-SA 4.0, March
 *     2025, from the lighthouse looking south)
 *     https://commons.wikimedia.org/wiki/File:Gillette_Stadium_panorama.jpg
 *   Ieditsandyes, "Gillette stadium picture from top seat" (CC0, November
 *     2024, from the south-east upper deck)
 *     https://commons.wikimedia.org/wiki/File:Gillette_stadium_picture_from_top_seat.jpg
 *   4300streetcar, "Gillette Stadium at night in the rain November 2025"
 *     (CC BY 4.0: the lighthouse floodlit, the west sign lit)
 *     https://commons.wikimedia.org/wiki/File:Gillette_Stadium_at_night_in_the_rain_November_2025.jpg
 *   حسن مازن, "Iraq and Norway match 2026" (CC BY-SA 4.0,
 *     June 2026, the bowl)
 *     https://commons.wikimedia.org/wiki/File:Iraq_and_Norway_match_2026.jpg
 *   Art N., "Gillette Stadium (Top View)" (CC BY 2.0, 2007, from the west)
 *     https://commons.wikimedia.org/wiki/File:Gillette_Stadium_(Top_View).jpg
 *   Mark Goebel, "Gillette Stadium Outdoor" (CC BY 2.0, 2007, the west
 *     front square on)
 *     https://commons.wikimedia.org/wiki/File:Gillette_Stadium_Outdoor.jpg
 *   Max P, "Gillette Stadium Foxborough" (CC BY 2.0, the ramp towers)
 *     https://commons.wikimedia.org/wiki/File:Gillette_Stadium_Foxborough.jpg
 *   Bernard Gagnon, "Gillette Stadium01", "02" and "04" (CC BY-SA 3.0,
 *     2007: the stands and truss, the ramps)
 *     https://commons.wikimedia.org/wiki/File:Gillette_Stadium02.jpg
 *     https://commons.wikimedia.org/wiki/File:Gillette_Stadium04.jpg
 *   U.S. Air Force, "Gillette Stadium November 2012" (public domain)
 *     https://commons.wikimedia.org/wiki/File:Gillette_Stadium_November_2012_2013_01_121111-F-PB262-814.jpg
 *   Abzeronow, "View of Gillette Stadium on 03-27-2021" (CC BY-SA 4.0, the
 *     west stand's tiers)
 *     https://commons.wikimedia.org/wiki/File:View_of_Gillette_Stadium_on_03-27-2021.jpg
 * Estimated: the east front (no square photo: made like the west one, with
 * the plan and heights of the lidar); the depth of the hall and what stands
 * under its two ends; the number of bars in the glass; the backs of the
 * south end's rooms; the division of the boards. Simplified: 9 to 12 steps
 * a tier for some 25 to 40 rows; the inner edge of the hall behind the
 * board is straight. Left out: advertising, the sponsors' names on the
 * gates, antennas, the machines in the two roof yards beyond a few boxes.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { triangulate, type XY } from './dc-nationals-park'
import { Pen, strokes, type Pt } from './lettering'

// ---------------------------------------------------------------------------
// Vectors and solids. Everything is built in the bowl's own frame: u across
// (east sideline +), v along the field (north +), z up, origin at the middle
// of the field; `turn` puts it into the placement's frame at the end.
export type P2 = [number, number]
export const Z: V3 = [0, 0, 1]
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
export const sub = (a: V3, b: V3): V3 => add(a, b, -1)
export const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const uni = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const tri = (p: Part, a: V3, b: V3, c: V3, n?: V3[]) => { if (Math.hypot(...crs(sub(b, a), sub(c, a))) > 1e-4) p.tri(a, b, c, undefined, undefined, undefined, n) }
/** A quad facing `out`; na and nb are the normals of its sides a-d and b-c, so that neighbouring bays share corners. */
export function quad(p: Part, a: V3, b: V3, c: V3, d: V3, out: V3, na?: V3, nb?: V3) {
  const f = uni(crs(sub(c, a), sub(d, b))), flip = dot(f, out) < 0, n = flip ? ([-f[0], -f[1], -f[2]] as V3) : f
  const [l, r] = na && nb && dot(na, n) > 0.8 && dot(nb, n) > 0.8 ? [na, nb] : [n, n]
  if (flip) { tri(p, a, c, b, [l, r, r]); tri(p, a, d, c, [l, l, r]) } else { tri(p, a, b, c, [l, r, r]); tri(p, a, c, d, [l, r, l]) }
}
/** A solid box: centre, unit axes, half sizes; `open` lists faces left out (0 -U, 1 +U, 2 -V, 3 +V, 4 -W, 5 +W). */
export function box(p: Part, c: V3, U: V3, V: V3, W: V3, h: V3, open: number[] = []) {
  const q = (i: number, j: number, k: number) => add(add(add(c, U, i * h[0]), V, j * h[1]), W, k * h[2])
  const F: [V3[], V3][] = [
    [[q(-1, -1, -1), q(-1, 1, -1), q(-1, 1, 1), q(-1, -1, 1)], [-U[0], -U[1], -U[2]]], [[q(1, -1, -1), q(1, 1, -1), q(1, 1, 1), q(1, -1, 1)], U],
    [[q(-1, -1, -1), q(1, -1, -1), q(1, -1, 1), q(-1, -1, 1)], [-V[0], -V[1], -V[2]]], [[q(-1, 1, -1), q(1, 1, -1), q(1, 1, 1), q(-1, 1, 1)], V],
    [[q(-1, -1, -1), q(1, -1, -1), q(1, 1, -1), q(-1, 1, -1)], [-W[0], -W[1], -W[2]]], [[q(-1, -1, 1), q(1, -1, 1), q(1, 1, 1), q(-1, 1, 1)], W],
  ]
  F.forEach(([f, n], k) => { if (!open.includes(k)) quad(p, f[0], f[1], f[2], f[3], n) })
}
/** An axis-aligned block. */
export const blk = (p: Part, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, open: number[] = []) =>
  box(p, [(u0 + u1) / 2, (v0 + v1) / 2, (z0 + z1) / 2], [1, 0, 0], [0, 1, 0], Z, [Math.abs(u1 - u0) / 2, Math.abs(v1 - v0) / 2, (z1 - z0) / 2], open)
/** A straight solid member, w across and t deep. */
export function beam(p: Part, a: V3, b: V3, w: number, t: number, open: number[] = []) {
  const D = uni(sub(b, a)), up: V3 = Math.abs(D[2]) > 0.95 ? [0, 1, 0] : Z, U = uni(crs(up, D)), W = crs(D, U)
  box(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], D, U, W, [Math.hypot(...sub(b, a)) / 2, w / 2, t / 2], open)
}
export const ccw = (poly: XY[]) => { let s = 0; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; s += a[0] * b[1] - b[0] * a[1] }); return s < 0 ? [...poly].reverse() : poly }
/** An upright solid over a plan polygon; `under` closes its underside. */
export function prism(poly: XY[], z0: number, z1: number, side: Part, top: Part | null, under: Part | null = null) {
  const q = ccw(poly)
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; quad(side, [...a, z0], [...b, z0], [...b, z1], [...a, z1], [b[1] - a[1], a[0] - b[0], 0]) })
  for (const [i, j, k] of triangulate(q)) {
    if (top) tri(top, [...q[i], z1], [...q[j], z1], [...q[k], z1])
    if (under) tri(under, [...q[i], z0], [...q[k], z0], [...q[j], z0])
  }
}
/** A solid between two rings of equal length, the lower and the upper one, with both ends closed. */
export function skin(lo: V3[], hi: V3[], side: (i: number) => Part, top: Part | null, under: Part | null) {
  const n = lo.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    quad(side(i), lo[i], lo[j], hi[j], hi[i], [lo[j][1] - lo[i][1], lo[i][0] - lo[j][0], 0])
  }
  for (const [ring, p, up] of [[hi, top, true], [lo, under, false]] as [V3[], Part | null, boolean][]) if (p) {
    for (const [i, j, k] of triangulate(ring.map((q) => [q[0], q[1]] as XY))) if (up) tri(p, ring[i], ring[j], ring[k]); else tri(p, ring[i], ring[k], ring[j])
  }
}

// ---------------------------------------------------------------------------
// The measured rings: distance from the middle of the field by the angle from
// the field's long axis, 0 = the ends, 90 = the sidelines. The four quadrants
// of the lidar agree within 0.2 m, so one table serves all.
const DEG = Array.from({ length: 19 }, (_, i) => i * 5)
type Tab = number[]
/** the field wall */
const FIELD: Tab = [63.5, 63.8, 64.5, 65.8, 67.8, 69.6, 69, 65.1, 60.5, 56.6, 53.6, 51, 48.8, 47, 45.6, 44.8, 44, 43.6, 43.5]
/** the front of the second tier */
const CLUB: Tab = [91.5, 91.9, 92.8, 94.2, 95.6, 96.1, 96, 94.6, 92, 88.4, 84.4, 80.7, 77.5, 75.2, 73.2, 71.9, 70.9, 70.2, 70.2]
/** the front of the upper deck */
const DECK: Tab = [116, 116, 116, 115.5, 114.6, 113.8, 112.8, 111.5, 109.5, 106.3, 102.7, 98.7, 95.2, 92.5, 90.3, 88.8, 87.7, 87, 86.4]
/** the back of the upper deck */
const BACK: Tab = [142, 142, 142, 141.5, 140.6, 139.6, 138.8, 137.6, 135.5, 132.8, 129.7, 126, 121.7, 119, 115.8, 114, 113, 112, 111.7]
/** Radius of a ring at a plan point's direction (Catmull-Rom, mirrored at both axes). */
export function ringAt(t: Tab, q: XY) {
  const a = (Math.atan2(Math.abs(q[0]), Math.abs(q[1])) * 180) / Math.PI, x = a / 5, i = Math.min(17, Math.floor(x)), f = x - i
  const g = (k: number) => t[k < 0 ? -k : k > 18 ? 36 - k : k]
  const [p0, p1, p2, p3] = [g(i - 1), g(i), g(i + 1), g(i + 2)]
  return p1 + 0.5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0)))
}

// ---------------------------------------------------------------------------
// Stations: planes square to a superellipse through the club front, numbered
// t = 0 at the north end, 1 the east sideline, 2 the south end, 3 the west.
export type St = { p: XY; d: XY }
const QN = 2000, QP: XY[] = [], QD: XY[] = [], QL: number[] = [0]
{
  const A = 70.4, B = 91, n = 2.9
  for (let i = 0; i <= QN; i++) {
    const w = (i / QN) * (Math.PI / 2), q: XY = [A * Math.sin(w) ** (2 / n), B * Math.cos(w) ** (2 / n)]
    const g: XY = [(q[0] / A) ** (n - 1) / A, (q[1] / B) ** (n - 1) / B], l = Math.hypot(...g)
    QP.push(q); QD.push([g[0] / l, g[1] / l])
    if (i) QL.push(QL[i - 1] + Math.hypot(q[0] - QP[i - 1][0], q[1] - QP[i - 1][1]))
  }
}
function station(t: number): St {
  t = ((t % 4) + 4) % 4
  const q = Math.floor(t), f = t - q, x = q % 2 ? 1 - f : f, s = x * QL[QN]
  let lo = 0, hi = QN
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (QL[m] <= s) lo = m; else hi = m }
  const k = (s - QL[lo]) / (QL[hi] - QL[lo]), su = q < 2 ? 1 : -1, sv = q === 0 || q === 3 ? 1 : -1
  const mx = (a: XY, b: XY): XY => [su * lerp(a[0], b[0], k), sv * lerp(a[1], b[1], k)], d = mx(QD[lo], QD[hi]), l = Math.hypot(...d)
  return { p: mx(QP[lo], QP[hi]), d: [d[0] / l, d[1] / l] }
}
export const on = (S: St, s: number): XY => [S.p[0] + S.d[0] * s, S.p[1] + S.d[1] * s]
export const at = (S: St, [s, z]: P2): V3 => [...on(S, s), z]
/** Where station S meets a ring, from its own point outwards. */
export function meet(S: St, t: Tab) {
  let lo = -40, hi = 70
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, q = on(S, m); if (Math.hypot(...q) < ringAt(t, q)) lo = m; else hi = m }
  return (lo + hi) / 2
}
/** A station through a plan point in a given direction: the ends of the stands, as the lidar cuts them. */
export const cut = (p: XY, d: XY): St => { const l = Math.hypot(...d); return { p, d: [d[0] / l, d[1] / l] } }
/** Nearest regular number of a plan point. */
function numberOf(q: XY) {
  let best = 0, bd = Infinity
  for (let i = 0; i < 1600; i++) { const t = i / 400, S = station(t), w: XY = [q[0] - S.p[0], q[1] - S.p[1]], e = Math.abs(w[0] * S.d[1] - w[1] * S.d[0]); if (w[0] * S.d[0] + w[1] * S.d[1] > -34 && S.d[0] * q[0] + S.d[1] * q[1] > 0 && e < bd) { bd = e; best = t } }
  return best
}

/** A closed solid lofted through stations. `prof(S)` is its section, counter-clockwise with s to the right; `paint` gives each edge's part or null. */
export function loft(line: St[], prof: (S: St, i: number) => P2[], paint: (edge: number, bay: number) => Part | null, ends: Part | null = null) {
  const pr = line.map(prof)
  const nor = (S: St, a: P2, b: P2): V3 => uni([S.d[0] * (b[1] - a[1]), S.d[1] * (b[1] - a[1]), a[0] - b[0]])
  for (let k = 0; k + 1 < line.length; k++) {
    const [A, B, a, b] = [line[k], line[k + 1], pr[k], pr[k + 1]]
    for (let e = 0; e < a.length; e++) {
      const p = paint(e, k), f = (e + 1) % a.length
      if (!p) continue
      const na = nor(A, a[e], a[f]), nb = nor(B, b[e], b[f])
      quad(p, at(A, a[e]), at(B, b[e]), at(B, b[f]), at(A, a[f]), [na[0] + nb[0], na[1] + nb[1], na[2] + nb[2]], na, nb)
    }
  }
  if (ends) for (const [k, g] of [[0, -1], [line.length - 1, 1]]) {
    // clockwise round the bowl is (d.v, -d.u)
    const S = line[k], n: V3 = [S.d[1] * g, -S.d[0] * g, 0], poly: P2[] = []
    for (const q of pr[k]) { const l = poly[poly.length - 1]; if (!l || Math.hypot(q[0] - l[0], q[1] - l[1]) > 1e-4) poly.push(q) }
    for (const [i, j, m] of triangulate(poly)) { const [x, y, w] = [at(S, poly[i]), at(S, poly[j]), at(S, poly[m])]; if (dot(crs(sub(y, x), sub(w, x)), n) > 0) tri(ends, x, y, w); else tri(ends, x, w, y) }
  }
}
/** The steps of a flight of n rows from (s0, z0) to (s1, z1), risers first. */
export function flight(s0: number, z0: number, s1: number, z1: number, n: number): P2[] {
  if (n < 2) return [[s0, z0], [s1, z1]]
  const o: P2[] = [[s0, z0]]
  for (let k = 0; k < n; k++) { const s = lerp(s0, s1, k / n), h = lerp(z0, z1, (k + 1) / n); o.push([s, h], [lerp(s0, s1, (k + 1) / n), h]) }
  return o
}
/** An aisle laid over a flight's noses, its cheeks running down into the rows; `last` is the last tread's depth. */
export function aisle(p: Part, S: St, s0: number, z0: number, s1: number, z1: number, n: number, w = 1.2, last?: number) {
  const h = n < 2 ? 0 : (z1 - z0) / n, up = n < 2 ? 0.28 : 0.12, dn = n < 2 ? 0.5 : h + 0.35, e: V3 = [S.d[1], -S.d[0], 0]
  const run = n < 2 ? 1 : (n - 1) / n, sE = lerp(s0, s1, run), zE = n < 2 ? z1 : z1
  const T = (s: number, z: number, k: number) => add(at(S, [s, z]), e, (k * w) / 2), D: V3 = [S.d[0], S.d[1], 0], a = n < 2 ? s0 + 0.05 : s0 - 0.12, za = n < 2 ? z0 + 0.12 : z0 + h + up, zb = zE + up, dl = last ?? dn
  quad(p, T(a, za, -1), T(a, za, 1), T(sE, zb, 1), T(sE, zb, -1), Z)
  for (const k of [-1, 1]) quad(p, T(a, za - dn, k), T(sE, zb - dn, k), T(sE, zb, k), T(a, za, k), [e[0] * k, e[1] * k, 0])
  if (n > 1) quad(p, T(a, za - dn, -1), T(a, za - dn, 1), T(a, za, 1), T(a, za, -1), [-D[0], -D[1], 0])
  if (n > 1) { // the last tread, level
    quad(p, T(sE, zb, -1), T(sE, zb, 1), T(s1, zb, 1), T(s1, zb, -1), Z)
    for (const k of [-1, 1]) quad(p, T(sE, zb - dl, k), T(s1, zb - dl, k), T(s1, zb, k), T(sE, zb, k), [e[0] * k, e[1] * k, 0])
  }
  if (n > 1) quad(p, T(s1, zb - dl, -1), T(s1, zb - dl, 1), T(s1, zb, 1), T(s1, zb, -1), D)
}
/** A box standing in a station's plane frame: s range, z range, across from -w/2 to w/2 about `off`. */
export function stBox(p: Part, S: St, s0: number, s1: number, z0: number, z1: number, w: number, off = 0, open: number[] = []) {
  const D: V3 = [S.d[0], S.d[1], 0], E: V3 = [S.d[1], -S.d[0], 0], c = at(S, [(s0 + s1) / 2, (z0 + z1) / 2])
  box(p, add(c, E, off), D, E, Z, [(s1 - s0) / 2, w / 2, (z1 - z0) / 2], open)
}

// ---------------------------------------------------------------------------
// Lettering: the stadium's sign, "Gillette" in a heavy slanted sans over
// "STADIUM" in wide capitals (Zirkel, March 2025).
export type Face = { o: V3; r: V3; n: V3 } // the middle of the sign's foot, the reader's right, towards the reader
const placeOn = ({ o, r, n }: Face, du: number, dv: number, k: number, slant: number) => (u: number, v: number, w: number): V3 => add(add(add(o, r, du + (u + v * slant) * k), Z, dv + v * k), n, w)
function word(t: string): { paths: Pt[][]; w: number } {
  const G: Record<string, [number, (p: Pen) => void]> = {
    G: [0.92, (p) => p.moveTo([0.82, 0.78]).cubicTo([0.6, 1.0], [0.1, 0.98], [0.1, 0.48], 4).cubicTo([0.1, 0.02], [0.62, 0.0], [0.8, 0.16], 4).lineTo([0.8, 0.46]).lineTo([0.5, 0.46])],
    i: [0.3, (p) => p.moveTo([0.13, 0.0]).lineTo([0.13, 0.64]).moveTo([0.13, 0.82]).lineTo([0.13, 1.0])],
    l: [0.3, (p) => p.moveTo([0.13, 0.0]).lineTo([0.13, 1.04])],
    e: [0.68, (p) => p.moveTo([0.1, 0.34]).lineTo([0.54, 0.34]).cubicTo([0.54, 0.72], [0.1, 0.72], [0.1, 0.32], 4).cubicTo([0.1, 0.02], [0.4, 0.0], [0.56, 0.12], 3)],
    t: [0.38, (p) => p.moveTo([0.16, 0.98]).lineTo([0.16, 0.0]).moveTo([-0.02, 0.66]).lineTo([0.36, 0.66])],
    S: [0.8, (p) => p.moveTo([0.7, 0.84]).cubicTo([0.5, 1.0], [0.1, 0.96], [0.14, 0.7], 4).cubicTo([0.2, 0.46], [0.7, 0.54], [0.68, 0.26], 4).cubicTo([0.62, 0.0], [0.2, 0.02], [0.08, 0.16], 4)],
    T: [0.8, (p) => p.moveTo([0.04, 0.91]).lineTo([0.76, 0.91]).moveTo([0.4, 0.82]).lineTo([0.4, 0.0])],
    A: [0.9, (p) => p.moveTo([0.06, 0.0]).lineTo([0.44, 0.96]).lineTo([0.82, 0.0]).moveTo([0.22, 0.28]).lineTo([0.66, 0.28])],
    D: [0.86, (p) => p.moveTo([0.12, 0.09]).lineTo([0.12, 0.91]).lineTo([0.36, 0.91]).cubicTo([0.84, 0.91], [0.84, 0.09], [0.36, 0.09], 5).lineTo([0.12, 0.09])],
    I: [0.26, (p) => p.moveTo([0.12, 0.0]).lineTo([0.12, 1.0])],
    U: [0.84, (p) => p.moveTo([0.12, 1.0]).lineTo([0.12, 0.4]).cubicTo([0.12, -0.02], [0.7, -0.02], [0.7, 0.4], 4).lineTo([0.7, 1.0])],
    M: [1.0, (p) => p.moveTo([0.1, 0.0]).lineTo([0.1, 0.94]).lineTo([0.49, 0.2]).lineTo([0.88, 0.94]).lineTo([0.88, 0.0])],
  }
  const pen = new Pen(), gap = t === 'STADIUM' ? 0.26 : 0
  let x = 0
  for (const c of t) { const g = new Pen(); G[c][1](g); pen.add(g, x); x += G[c][0] + gap }
  return { paths: pen.paths, w: x - gap }
}
/** A flat plate cut to a polygon, standing out by `depth` from w0. */
export function plate(p: Part, poly: Pt[], place: (u: number, v: number, w: number) => V3, w0: number, depth: number, back: Part | null) {
  const q = ccw(poly as XY[]) as Pt[], n = uni(sub(place(0, 0, 1), place(0, 0, 0))), f = (a: Pt, w: number) => place(a[0], a[1], w)
  for (const [i, j, k] of triangulate(q as XY[])) for (const [w, s] of back ? [[w0 + depth, 1], [w0, -1]] : [[w0 + depth, 1]]) {
    const [a, b, c] = [f(q[i], w), f(q[j], w), f(q[k], w)]
    if (dot(crs(sub(b, a), sub(c, a)), n) * s > 0) tri(s < 0 && back ? back : p, a, b, c); else tri(s < 0 && back ? back : p, a, c, b)
  }
  q.forEach((a, i) => { const b = q[(i + 1) % q.length], m: Pt = [b[1] - a[1], a[0] - b[0]]; quad(back ?? p, f(a, w0), f(b, w0), f(b, w0 + depth), f(a, w0 + depth), sub(place(m[0], m[1], 0), place(0, 0, 0))) })
}

type Parts = Record<'navy' | 'seat' | 'conc' | 'win' | 'red' | 'neon', Part>

/** "Gillette" on its pale outline; `h` is the capital's height, dv its foot. */
function gillette(g: Parts, F: Face, h: number, du: number, dv: number, detail: boolean) {
  const { paths, w } = word('Gillette'), P = placeOn(F, du - ((w + 0.2) * h) / 2, dv, h, 0.2)
  const out: Pt[] = [[-0.06, -0.12], [w + 0.02, -0.12], [w + 0.12, 0.3], [w + 0.04, 0.78], [w - 0.62, 0.82], [w - 0.62, 1.12], [w - 1.44, 1.12], [w - 1.44, 0.82], [w - 2.08, 0.82], [w - 2.04, 1.16], [1.06, 1.16], [0.95, 1.1], [0.2, 1.12], [-0.12, 0.8], [-0.16, 0.2]]
  plate(g.neon, detail ? out : [[-0.1, -0.12], [w + 0.04, -0.12], [w + 0.04, 0.8], [w - 0.6, 1.12], [0.1, 1.12], [-0.14, 0.7]], P, 0.06, 0.3, g.conc)
  if (detail) strokes(g.navy, paths, { width: 0.21, depth: 0.2, place: (u, v, t) => P(u, v, t + 0.34) })
}
/** "STADIUM" in pale letters on a navy panel with a pale edge; `len` the panel's length, h its height. */
function stadium(g: Parts, F: Face, len: number, h: number, du: number, dv: number, detail: boolean, frame = true) {
  const { paths, w } = word('STADIUM'), k = h * 0.6, c = add(add(F.o, F.r, du), Z, dv + h / 2)
  if (frame) box(g.neon, add(c, F.n, 0.15), F.r, F.n, Z, [len / 2 + 0.3, 0.15, h / 2 + 0.3])
  box(g.navy, add(c, F.n, frame ? 0.35 : 0.2), F.r, F.n, Z, [len / 2, frame ? 0.1 : 0.25, h / 2], [2])
  const wide = (len * 0.86) / (w + 0.2)
  if (detail) strokes(g.neon, paths, { width: 0.18, depth: 0.16, place: (u, v, t) => add(add(add(c, F.r, (u + v * 0.2 * (k / wide) - (w + 0.2 * (k / wide)) / 2) * wide), Z, (v - 0.5) * k), F.n, 0.44 + t) })
}
/** A glazed field on a wall: the glass set back between a closed frame and its bars. */
export function glazed(g: { win: Part }, bar: Part, a: XY, b: XY, n: XY, z0: number, z1: number, nu: number, nz: number, t = 0.3) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), e: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], N: V3 = [n[0], n[1], 0]
  const P = (x: number, z: number, w: number): V3 => add([a[0] + e[0] * x, a[1] + e[1] * x, z], N, w)
  quad(g.win, P(0, z0, 0.1), P(l, z0, 0.1), P(l, z1, 0.1), P(0, z1, 0.1), N)
  for (let i = 0; i <= nu; i++) { const x = lerp(t / 2, l - t / 2, i / nu); const o = i === 0 || i === nu; box(bar, P(x, (z0 + z1) / 2, o ? 0.15 : 0.1), e, N, Z, [(o ? t : t * 0.8) / 2, o ? 0.19 : 0.11, (z1 - z0) / 2 - (o ? 0 : 0.05)], o ? [2] : [2, 4, 5]) }
  for (let j = 0; j <= nz; j++) { const z = lerp(z0 + t / 2, z1 - t / 2, j / nz); box(bar, P(l / 2, z, 0.14), e, N, Z, [l / 2 - 0.01, 0.14, (t * (j === 0 || j === nz ? 1 : 0.7)) / 2], [0, 1, 2]) }
}

// ---------------------------------------------------------------------------
// The model, in two levels of detail from the same measurements.
const mir = (q: XY[], su: number, sv: number): XY[] => q.map(([a, b]) => [a * su, b * sv])

export function build(detail: boolean): Parts {
  const g: Parts = { navy: new Part(), seat: new Part(), conc: new Part(), win: new Part(), red: new Part(), neon: new Part() }
  const D = detail, SUB = D ? 2 : 1
  /** aisles to a quarter of the bowl: 12.5 m apart on the sidelines (NAIP); fewer in the low model */
  const QB = D ? 11 : 7
  type Mark = { S: St; t: number; aisle: boolean }
  /** A station stays a metre clear of a stand's cut end from the field to the back, or the two would cross. */
  const clear = (S: St, E: St, k: number, from: number[]) => from.every((s) => { const q = on(S, s); return Math.hypot(q[0] - E.p[0], q[1] - E.p[1]) > 60 || ((q[0] - E.p[0]) * E.d[1] - (q[1] - E.p[1]) * E.d[0]) * k > 1 })
  /** The stations from cut A clockwise to cut B, both included. */
  const run = (A: St, B: St, reach = [0, 20]): Mark[] => {
    const tA = numberOf(A.p); let tB = numberOf(B.p)
    if (tB <= tA) tB += 4
    const o: Mark[] = [{ S: A, t: tA, aisle: false }], n = QB * SUB
    for (let i = Math.ceil(tA * n); i <= tB * n; i++) {
      const t = i / n, u = station(t - 1 / n).d, w = station(t + 1 / n).d
      if (i % SUB && u[0] * w[0] + u[1] * w[1] > 0.9965) continue // the middle of a bay matters only where the bowl bends
      if (t - tA > 0.4 / n && tB - t > 0.4 / n && clear(station(t), A, 1, reach) && clear(station(t), B, -1, reach)) o.push({ S: station(t), t, aisle: i % SUB === 0 && t - tA > 0.25 / QB && tB - t > 0.25 / QB })
    }
    return [...o, { S: B, t: tB, aisle: false }]
  }
  const F = (S: St) => meet(S, FIELD), M = (S: St) => meet(S, CLUB), U = (S: St) => meet(S, DECK), K = (S: St) => meet(S, BACK)
  const lin = (m: Mark[]) => m.map((x) => x.S)
  /** The same line, stopping a hand short of the stand's two ends. */
  const short = (m: Mark[]) => m.map(({ S }, i): St => { const k = i === 0 ? 0.15 : i === m.length - 1 ? -0.15 : 0; return { p: [S.p[0] + S.d[1] * k, S.p[1] - S.d[0] * k], d: S.d } })

  // --- the lower bowl ------------------------------------------------------
  const NL = D ? 12 : 1
  const gapE = cut([34.6, 92], [8, 31]), gapW = cut([12.1, 91], [6, 32]) // the ramp opening in the north
  const lowE = station(numberOf([53.6, -79.5])), lowW = cut([-30.5, -91.5], [-2, -30]) // the south end behind the field-level lounge
  const lower = (line: Mark[], raised: boolean) => {
    const f0 = (S: St) => (raised ? M(S) - 13 : F(S)), z0 = raised ? 5.3 : 1.2, nl = D ? (raised ? 6 : NL) : 1
    const sec = (S: St): P2[] => {
      const f = f0(S), m = M(S), fl = flight(f + 0.5, z0, m + 3.6, 9.4, nl)
      const q = on(S, m), far = Math.abs(q[0]) > 0.5 * Math.abs(q[1]) ? Math.max(m + 19, U(S) + 11.2) : m + 19 // the concourse runs back under the upper decks
      return [[f, 0], [far, 0], [far, 10.3], [m + 3.6, 10.3], ...fl.reverse(), [f, z0]]
    }
    const n = 4 + (nl > 1 ? 2 * nl + 1 : 2) + 1
    loft(lin(line), sec, (e) => (e === 0 ? null : e < 4 ? g.conc : e === n - 2 ? g.conc : e === n - 1 ? (raised ? g.navy : g.red) : g.seat), g.conc)
    for (const x of line) if (x.aisle) aisle(g.conc, x.S, f0(x.S) + 0.5, z0, M(x.S) + 3.6, 9.4, nl)
  }
  lower(run(gapE, lowE, [-30, 0, 20]), false)
  lower(run(lowE, lowW), true)
  lower(run(lowW, gapW, [-30, 0, 20]), false)
  // the field-level lounge in the south, glazed to the field under a flat roof
  blk(g.conc, -28, 32, -78.7, -71.6, 0, 3.7, [4])
  blk(g.navy, -28.8, 32.8, -78.8, -70.4, 3.7, 4.3)
  if (D) glazed(g, g.navy, [31.7, -71.6], [-27.7, -71.6], [0, 1], 0.5, 3.6, 20, 1, 0.26)
  else blk(g.win, -27, 31, -71.7, -71.45, 0.6, 3.3, [2])

  // --- the second tier: red club stands at midfield, navy corner stands ----
  const gA: XY = [67, 45.5], gAd: XY = [14.5, 2.2], gB: XY = [64, 54], gBd: XY = [9, 2.3], eA: XY = [34.5, 92], eAd: XY = [4.5, 25]
  const flip = (p: XY, d: XY, su: number, sv: number) => cut([p[0] * su, p[1] * sv], [d[0] * su, d[1] * sv])
  const groups: [St, St, boolean][] = [
    [flip(eA, eAd, 1, 1), flip(gB, gBd, 1, 1), false], [flip(gA, gAd, 1, 1), flip(gA, gAd, 1, -1), true], [flip(gB, gBd, 1, -1), flip(eA, eAd, 1, -1), false],
    [flip(eA, eAd, -1, -1), flip(gB, gBd, -1, -1), false], [flip(gA, gAd, -1, -1), flip(gA, gAd, -1, 1), true], [flip(gB, gBd, -1, 1), flip(eA, eAd, -1, 1), false],
  ]
  for (const [A, B, club] of groups) {
    const line = run(A, B), nr = D ? (club ? 7 : 8) : 1
    const shape = (S: St) => {
      const m = M(S), q = on(S, m), a = (Math.atan2(Math.abs(q[0]), Math.abs(q[1])) * 180) / Math.PI
      const k = club ? 0.37 : lerp(0.435, 0.37, Math.max(0, Math.min(1, (a - 36) / 18))), r1 = club ? 15.6 : a > 35 ? Math.min(20, U(S) - m + 0.4) : 20
      return { m, s1: m + r1, z1: 12.95 + k * (r1 - 0.5), e: club ? U(S) + 2 : m + r1 + 2.5 }
    }
    loft(lin(line), (S) => { const { m, s1, z1, e } = shape(S); return [[m, 11.1], [m + 4.5, 11.1], [m + 4.5, 8.8], [e, 8.8], [e, z1 + 0.1], [s1, z1 + 0.1], ...flight(m + 0.5, 12.95, s1, z1, nr).reverse(), [m, 12.95]] },
      (e, bay) => (e < 2 ? g.navy : e === 2 ? (!bay || bay === line.length - 2 ? g.conc : null) : e < 6 ? g.conc : e < 6 + (nr > 1 ? 2 * nr : 1) ? (club ? g.red : g.seat) : e === 6 + (nr > 1 ? 2 * nr : 1) ? g.conc : g.navy), g.conc)
    for (const x of line) if (x.aisle) { const { m, s1, z1 } = shape(x.S); aisle(g.conc, x.S, m + 0.5, 12.95, s1, z1, nr) }
    if (!D) continue
    // the ribbon board on the front
    loft(short(line), (S) => { const m = M(S); return [[m - 0.22, 11.55], [m + 0.1, 11.55], [m + 0.1, 12.45], [m - 0.22, 12.45]] }, (e) => (e === 1 ? null : g.neon), g.neon)
    // stair mouths in the corner stands, three rows up
    if (!club) line.forEach((x, i) => {
      if (!x.aisle || i < 2 || i > line.length - 3) return
      const { m, s1, z1 } = shape(x.S), zAt = (s: number) => 12.95 + ((z1 - 12.95) * (s - m - 0.5)) / (s1 - m - 0.5)
      stBox(g.navy, x.S, m + 3.2, m + 7, zAt(m + 3), zAt(m + 7.6) + 0.16, 2.5, 0, [4])
      for (const k of [-1, 1]) stBox(g.conc, x.S, m + 2.9, m + 7.6, zAt(m + 2.6), zAt(m + 7.6) + 0.85, 0.3, k * 1.4, [4])
    })
  }

  // --- the upper decks, their suites, lights and frames --------------------
  const uE: XY = [46.5, 78], uEd: XY = [1, 1]
  for (const su of [1, -1]) {
    const line = su > 0 ? run(flip(uE, uEd, 1, 1), flip(uE, uEd, 1, -1)) : run(flip(uE, uEd, -1, -1), flip(uE, uEd, -1, 1))
    const n1 = D ? 3 : 1, n2 = D ? 9 : 1, e1 = n1 > 1 ? 2 * n1 : 1, e2 = n2 > 1 ? 2 * n2 : 1
    loft(lin(line), (S) => {
      const u = U(S), k = K(S)
      return [[u, 31], [u + 1.6, 31], [k - 10.8, 39.9], [k, 47], [k, 50.7], [k - 0.9, 50.7], [k - 0.9, 48.95], ...flight(u + 7.8, 37.8, k - 0.9, 48.95, n2).reverse(), [u + 7.8, 36.1], ...flight(u + 0.7, 32.9, u + 5.4, 36.1, n1).reverse(), [u + 0.35, 33.6], [u, 33.6]]
    }, (e) => (e < 6 ? g.conc : e === 6 ? null : e < 7 + e2 ? g.seat : e < 9 + e2 ? g.conc : e < 9 + e2 + e1 ? g.seat : e === 12 + e2 + e1 - 1 ? g.navy : g.conc), g.conc)
    for (const x of line) if (x.aisle) { const u = U(x.S), k = K(x.S); aisle(g.conc, x.S, u + 7.8, 37.8, k - 0.9, 48.95, n2); if (D) aisle(g.conc, x.S, u + 0.7, 32.9, u + 5.4, 36.1, n1) }
    // the glazed suite levels under the deck's front, with their ribbon boards
    loft(lin(line), (S) => { const u = U(S); return [[u + 1.1, 8.8], [u + 11, 8.8], [u + 11, 37.9], [u + 1.1, 31.5], [u + 1.1, 27.2], [u + 1.1, 26], [u + 1.1, 22.9], [u + 1.1, 21.7], [u + 1.1, 18.4]] }, (e, bay) => (e < 3 ? (e === 1 || (!e && (!bay || bay === line.length - 2)) ? g.conc : null) : D ? (e < 8 ? g.win : g.navy) : e % 2 ? g.win : g.navy), g.conc)
    if (D) for (const [z0, z1] of [[21.7, 22.9], [26, 27.2]]) {
      loft(short(line), (S) => { const u = U(S); return [[u + 0.7, z0 + 0.1], [u + 1.2, z0 + 0.1], [u + 1.2, z1 - 0.1], [u + 0.7, z1 - 0.1]] }, (e) => (e === 1 ? null : g.neon), g.neon)
    }
    if (D) for (const [i, x] of line.entries()) {
      if (!i || i === line.length - 1) continue
      const u = U(x.S)
      stBox(g.conc, x.S, u + 0.85, u + 1.3, 18.6, 31.2, 0.35, 0, [1, 5])
      // the dark ways out under the upper rows, off the walkway
      if (x.aisle) for (const o of [-3.1]) stBox(g.navy, x.S, u + 7.56, u + 8.3, 36.05, 37.95, 2.4, o, [1, 4])
      // glazed fronts of the platforms on the walkway's edge
      if (x.aisle && line.filter((y, j) => y.aisle && j < i).length % 2) stBox(g.conc, x.S, u + 4.5, u + 5.5, 35.2, 37.1, 9, 0, [4])
    }
    // the camera booth on the top rows at midfield
    const mid = station(su > 0 ? 1 : 3), km = K(mid)
    stBox(g.conc, mid, km - 5.1, km + 0.1, 47, 52, 10.5)
    if (D) for (const o of [-2.6, 2.6]) stBox(g.win, mid, km - 5.25, km - 4.9, 49.3, 51.3, 4.4, o, [1])
    else stBox(g.win, mid, km - 5.25, km - 4.9, 49.3, 51.3, 9.4, 0, [1])

    // the light truss, 54-56 m up, on the arms of the frames behind the deck
    const T = (S: St, z: number, o = 0) => at(S, [K(S) - 8.2 + o, z])
    const tl = (D ? line.filter((x, i) => x.aisle || !i || i === line.length - 1) : line.filter((_, i) => i % 2 === 0 || i === line.length - 1)).map((x) => x.S)
    for (let i = 0; i + 1 < tl.length; i++) {
      const [A, B] = [tl[i], tl[i + 1]]
      if (D) {
        // where the walkway bends, its lengths are closed at the joint
        const way = (j: number) => uni(sub(T(tl[j + 1], 0), T(tl[j], 0))), bent = (j: number) => j < 0 || j + 2 >= tl.length || dot(way(j), way(j + 1)) < 0.9998
        beam(g.navy, T(A, 52.95), T(B, 52.95), 1.9, 0.4, [...(bent(i - 1) ? [] : [0]), ...(bent(i) ? [] : [1])])
        for (const o of [-0.8, 0.8]) beam(g.navy, T(A, 54.35, o), T(B, 54.35, o), 0.26, 0.28, i && i < tl.length - 2 ? [0, 1] : [])
        const X = (t: number, z: number) => add(T(A, z, -0.8), sub(T(B, z, -0.8), T(A, z, -0.8)), t)
        for (const t of [0, 0.5]) { beam(g.navy, X(t, 53), X(t, 54.4), 0.26, 0.26, [0, 1]); beam(g.navy, X(t + 0.5, 53), X(t, 54.4), 0.2, 0.2, [0, 1]) }
        const n = Math.max(1, Math.round(Math.hypot(...sub(T(B, 0), T(A, 0))) / 8.4))
        for (let j = 0; j < n; j++) { const q = add(T(A, 54.95, -0.7), sub(T(B, 0, -0.7), T(A, 0, -0.7)), (j + 0.5) / n), d = A.d; box(g.neon, q, [d[0], d[1], 0], [d[1], -d[0], 0], Z, [0.4, 1.25, 0.55]) }
      } else {
        beam(g.navy, T(A, 53.6), T(B, 53.6), 1.4, 1.5, i ? (i === tl.length - 2 ? [0] : [0, 1]) : [1])
        const a = T(A, 54.8, -0.4), b = T(B, 54.8, -0.4)
        beam(g.neon, add(a, sub(b, a), 0.08), add(a, sub(b, a), 0.92), 0.7, 1, [4])
      }
    }
    // the navy frames that carry it: along the soffit, up the back, forward to the truss
    const fr = [7.2, 21.5, 35.7, 50, 64, 77.5, 90, 101], marks = D ? fr : [35.7]
    const Ss = [...marks.flatMap((v) => [-v, v]).map((v) => station(numberOf(((): XY => { const r = [118, 118, 117.5, 116.5, 114.5, 111, 106, 96][fr.indexOf(Math.abs(v))] - 8; return [su * r, v] })()))), ...[line[0].S, line[line.length - 1].S].map((S, i) => ({ p: [S.p[0] + S.d[1] * (i ? -0.6 : 0.6), S.p[1] - S.d[0] * (i ? -0.6 : 0.6)] as XY, d: S.d }))]
    for (const S of Ss) {
      const k = K(S), w = D ? 0.7 : 0.9
      beam(g.navy, at(S, [k - 10.4, 39.6]), at(S, [k + 0.75, 46.95]), w, 0.9)
      stBox(g.navy, S, k + 0.02, k + 0.78, 46.6, 52.3, w, 0, [4, 5])
      beam(g.navy, at(S, [k + 0.8, 52.35]), at(S, [k - 9, 52.55]), w, 0.65)
      if (D) beam(g.navy, at(S, [k - 0.6, 49]), at(S, [k - 5.2, 52.4]), 0.35, 0.35, [0, 1])
    }
  }

  // --- the building behind the decks, west and east ------------------------
  for (const su of [1, -1]) {
    const A = flip(uE, uEd, su, -1), B = flip(uE, uEd, su, 1), gd = su > 0 ? 0 : 14.3
    const arc = (o: number, lim: number): XY[] => {
      const line = su > 0 ? run(B, A) : run(A, B), pts = line.filter((_, i) => D ? i % 2 === 0 || i === line.length - 1 : i % 3 === 0 || i === line.length - 1).map((x) => on(x.S, U(x.S) + o)).filter((q) => Math.abs(q[1]) < lim)
      return su > 0 ? pts.reverse() : pts // from south to north
    }
    const n = (q: XY[]) => mir(q, su, 1)
    prism([...arc(9.7, 200), ...n([[80, 111.2], [83, 113.2], [93.5, 107], [93.5, 104], [99, 95], [103.5, 95], [112, 58.5], [121, 58.5], [121, 52.5], [125.5, 52.5], [125.5, 36], [121.7, 36],
      [121.7, -36], [125.5, -36], [125.5, -52.5], [121, -52.5], [121, -58.5], [112, -58.5], [103.5, -94.5], [99, -94.5], [82, -112.3], [80, -111.2]])], 0, 36.2, g.conc, g.conc)
    prism([...arc(13.6, 88), ...n([[92, 94.4], [101.4, 94.4], [109.8, 58.45], [118, 58.45], [121.7, 32], [121.7, -32], [118, -58.45], [109.8, -58.45], [101.4, -94], [92, -94]])], 36.2, 40.2, g.conc, g.conc)
    // stair and lift towers either side of the main hall
    for (const sv of [1, -1]) {
      const q = (a: number, b: number, c: number, d: number, z0: number, z1: number, p: Part, open: number[] = []) => blk(p, Math.min(su * a, su * b), Math.max(su * a, su * b), Math.min(sv * c, sv * d), Math.max(sv * c, sv * d), z0, z1, open)
      q(112.2, 125.5, 36, 52.5, 35.6, 41.6, g.conc, [4])
      q(111.6, 127, 34.9, 48.8, 41.6, 42.4, g.navy)
      q(109, 120.9, 48, 58.4, 35.6, 44, g.conc, [4])
      const face = (v0: number, v1: number, z0: number, z1: number, nu: number, nz: number) => {
        const a: XY = [su * 125.5, sv * v0], b: XY = [su * 125.5, sv * v1]
        if (D) glazed(g, g.navy, a, b, [su, 0], z0, z1, nu, nz, 0.3)
        else q(125.45, 125.7, v0, v1, z0, z1, g.win, [su > 0 ? 0 : 1])
      }
      face(43.4, 49.4, gd + 3, 41, 2, 6)
      // the open stair in its slot: a dark back and the landings
      q(125.4, 125.6, 37, 41.6, gd + 2.6, 35, g.navy, [su > 0 ? 0 : 1])
      if (D) for (let z = gd + 6; z < 34; z += 4.6) q(125.4, 126.3, 36.8, 41.8, z, z + 0.9, g.conc, [su > 0 ? 0 : 1])
      if (D) q(125.4, 128.2, 42.6, 50.2, gd + 2.6, gd + 3.1, g.navy)
      // brick upper wall of the wing, and the glazed hall below it
      const a: XY = [su * 112, sv * 58.7], b: XY = [su * 103.5, sv * 94.4], l = Math.hypot(b[0] - a[0], b[1] - a[1]), e: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], N: V3 = [su * Math.abs(e[1]), su * -e[0] * Math.sign(e[1]), 0]
      box(g.red, add([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 31.7], N, 0.05), e, N, Z, [l / 2 - 0.3, 0.2, 3.9], [2])
      const hall: XY[] = [[111, 58.6], [120.3, 58.6], [114, 94.2], [102.6, 94.2]]
      prism(mir(su > 0 ? [[111, 58.6], [116.6, 58.6], [109.6, 93], [102.6, 93]] : hall, su, sv), 0, 27.3, g.conc, null)
      prism(mir(su > 0 ? [[111, 58.6], [117.3, 58.6], [110.2, 93.7], [102.6, 93.7]] : [[111, 58.6], [121.3, 58.6], [114.9, 95.1], [102.6, 95.1]], su, sv), 27.3, 27.9, g.navy, g.conc, g.navy)
      const f0: XY = su > 0 ? [116.6, 58.6] : [120.3, 58.6], f1: XY = su > 0 ? [109.6, 93] : [114, 94.2], fl = Math.hypot(f1[0] - f0[0], f1[1] - f0[1])
      const fe: XY = [(f1[0] - f0[0]) / fl, (f1[1] - f0[1]) / fl], p0: XY = [su * (f0[0] + fe[0] * 0.8), sv * (f0[1] + fe[1] * 0.8)], p1: XY = [su * (f1[0] - fe[0] * 0.8), sv * (f1[1] - fe[1] * 0.8)], nn: XY = [su * fe[1], sv * -fe[0]]
      const gz0 = su > 0 ? 16.6 : 15, gz1 = 27
      if (D) glazed(g, g.conc, p0, p1, nn, gz0, gz1, 9, 3, 0.36)
      else box(g.win, add([(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (gz0 + gz1) / 2], [nn[0], nn[1], 0], 0.05), uni([p1[0] - p0[0], p1[1] - p0[1], 0]), [nn[0], nn[1], 0], Z, [Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 2, 0.15, (gz1 - gz0) / 2], [2])
      if (su > 0) prism(mir([[110, 58.6], [121, 58.6], [115.2, 93.6], [103, 93.6]], 1, sv), 0, 15.4, g.conc, g.conc)
    }
    // the main hall's glass front between the towers, over a dark arcade
    const v0 = -30.6, v1 = 30.6, za = su > 0 ? 17.5 : 18.6
    if (D) glazed(g, g.conc, [su * 121.7, v0], [su * 121.7, v1], [su, 0], za, 33, 14, 4, 0.36)
    else blk(g.win, Math.min(su * 121.6, su * 121.95), Math.max(su * 121.6, su * 121.95), v0, v1, za, 33, [su > 0 ? 0 : 1])
    blk(g.navy, Math.min(su * 121.5, su * 121.85), Math.max(su * 121.5, su * 121.85), v0, v1, su > 0 ? 10.3 : 14.2, su > 0 ? 13.8 : 17.8, [4, su > 0 ? 0 : 1])
    if (D) for (let v = -27.2; v < 28; v += 6.8) blk(g.conc, Math.min(su * 121.5, su * 122.4), Math.max(su * 121.5, su * 122.4), v - 0.4, v + 0.4, su > 0 ? 10.3 : 14.2, su > 0 ? 13.95 : 17.95, [su > 0 ? 0 : 1])
  }
  // the east service wing
  blk(g.conc, 121, 147.2, -36.2, 37, 0, 10.4, [0, 4])
  if (D) glazed(g, g.conc, [147.2, -33], [147.2, 34], [1, 0], 3.4, 8.2, 10, 1, 0.36)
  else blk(g.win, 147.1, 147.4, -33, 34, 3.5, 8, [0])
  if (D) { blk(g.conc, 129.5, 136.5, -25, 15, 10.4, 12.4, [4]); blk(g.navy, 130.2, 135.8, -24, 14, 12.35, 12.55, [4]) }
  // the sign over the west hall
  stadium(g, { o: [-121.7, -6, 35], r: [0, -1, 0], n: [-1, 0, 0] }, 9.5, 1.7, 0, 0.3, D)
  gillette(g, { o: [-121.7, -6, 35], r: [0, -1, 0], n: [-1, 0, 0] }, 2.4, 0, 2.5, D)

  // --- ramp towers: open decks winding down between navy posts ------------
  /** o: the corner at the start of the upper run, e: along it, w: across to the second run. */
  const ramp = (o: XY, e: XY, w: XY, len: number, wide: number, top: number, drop: number, turns: number, end: number, ground: number, posts: number) => {
    const P = (a: number, b: number, z: number): V3 => [o[0] + e[0] * a + w[0] * b, o[1] + e[1] * a + w[1] * b, z], h = wide / 2
    const E: V3 = [e[0], e[1], 0], W: V3 = [w[0], w[1], 0]
    for (let i = 0; i < turns; i++) for (const r of [0, 1]) {
      const z0 = top - drop * (2 * i + r), z1 = z0 - drop, m = D ? end : 1, a0 = r ? len - m : m, a1 = r ? m : len - m, b = r ? h * 1.5 : h * 0.5
      if (z1 < ground + 0.9) continue
      if (!D) { for (const [p, open] of [[g.navy, [5]], [g.conc, [0, 1, 2, 3, 4]]] as [Part, number[]][]) beam(p, P(a0, b, z0 - 0.1), P(a1, b, z1 - 0.1), h - 0.1, 1.5, open); continue }
      beam(g.conc, P(a0, b, z0 - 0.3), P(a1, b, z1 - 0.3), h - 0.3, 0.6, i + r ? [0, 1] : [1])
      for (const s of [0, 1]) { const x = r ? (s ? wide - 0.12 : h + 0.14) : s ? h - 0.14 : 0.12; beam(g.navy, P(i + r ? a0 : a0 - 0.15, x, z0 + 0.05), P(a1, x, z1 + 0.05), 0.22, 1.7) }
      // the landing the run comes down to
      const c = r ? end / 2 : len - end / 2, y = r ? 0.12 : -0.12
      box(g.conc, P(c + y, h, z1 - 0.32), E, W, Z, [end / 2 + 0.04, h - 0.1, 0.32])
      box(g.navy, P(r ? 0 : len, h, z1 - 0.1), E, W, Z, [0.13, h + 0.05, 0.75])
      for (const s of [0, wide]) box(g.navy, P(c, s, z1 - 0.1), E, W, Z, [end / 2, 0.13, 0.75])
    }
    for (let i = 0; i <= posts; i++) for (const b of D ? [0, h, wide] : [0, wide]) { const a = (len * i) / posts; box(g.navy, P(a, b, (top + 3.2) / 2), E, W, Z, [D ? 0.36 : 0.5, D ? 0.36 : 0.5, (top + 3.2) / 2], [4]) }
    if (D) for (const b of [0, wide]) for (let i = 0; i < posts; i++) beam(g.navy, P((len * i) / posts, b, top + 2.9), P((len * (i + 1)) / posts, b, top + 2.9), 0.3, 0.4, [0, 1])
  }
  ramp([82, 107], [0, 1], [1, 0], 57.5, 11.5, 36.2, D ? 2.7 : 4, D ? 7 : 5, 6, 0, D ? 6 : 1)
  ramp([-82, 107], [0, 1], [-1, 0], 57.5, 11.5, 36.2, D ? 2.7 : 4, D ? 4 : 3, 6, 14.3, D ? 6 : 1)
  ramp([-34, -147.2], [1, 0], [0, 1], 68, 15.8, 36.2, D ? 3.1 : 4.6, D ? 6 : 4, 8.5, 0, D ? 7 : 2)

  // --- the south end -------------------------------------------------------
  prism([[58, -90], [38, -95.5], [-38, -95.5], [-58, -90], [-70, -95], [-82, -111.5], [-70, -118.5], [-58, -116], [-34, -124], [34, -128.5], [60, -118], [70, -119], [82, -111.5], [70, -95]], 0, 10.42, g.conc, g.conc)
  blk(g.conc, -30, 26.5, -117, -104, 10.4, 14.45, [4])
  if (D) { glazed(g, g.navy, [26, -104], [-29.5, -104], [0, 1], 10.9, 13.3, 14, 1, 0.26); blk(g.neon, -29.5, 26, -104.1, -103.75, 13.45, 14.25, [2]) } else blk(g.win, -29, 25.5, -104.1, -103.8, 11, 14, [2])
  blk(g.conc, -34, 34, -131.2, -116.4, 0, 36.2, [4])
  for (const s of [-1, 1]) {
    blk(g.conc, Math.min(s * 27, s * 34), Math.max(s * 27, s * 34), -116.5, -113.4, 10.4, 36.2, [4])
    blk(g.conc, Math.min(s * 22.5, s * 27), Math.max(s * 22.5, s * 27), -124.2, -114.6, 31, 42.4, [4])
    blk(g.conc, Math.min(s * 16.6, s * 22.6), Math.max(s * 16.6, s * 22.6), -123, -115.2, 31, 45.3, [4])
    if (D) blk(g.win, Math.min(s * 33.9, s * 34.25), Math.max(s * 33.9, s * 34.25), -129, -119, 24, 33)
  }
  // the board, and the sign between the two shafts above it
  blk(g.navy, -32.6, 32.6, -116.6, -113, 15.2, 31)
  if (D) for (const [a, b, c, d] of [[-32, -23.2, 23.4, 30.4], [-32, -23.2, 15.8, 22.8], [23.2, 32, 23.4, 30.4], [23.2, 32, 15.8, 22.8], [-22.4, 22.4, 15.8, 30.4]]) blk(g.neon, a, b, -113.1, -112.75, c, d, [2])
  else blk(g.neon, -31.8, 31.8, -113.1, -112.7, 15.9, 30.3, [2])
  blk(g.navy, -16.7, 16.7, -121, -117.4, 40.2, 44.4)
  const SF: Face = { o: [0, -117.4, 40.4], r: [-1, 0, 0], n: [0, 1, 0] }
  stadium(g, SF, 26, 3.4, 0, 0.3, D, false)
  gillette(g, { ...SF, o: [0, -117.6, 44.4] }, 3.1, 0, 0.3, D)
  if (D) for (let i = 0; i < 6; i++) blk(g.navy, -14.6 + i * 5, -11.2 + i * 5, -117.2, -116.95, 31.5, 39.4)
  if (D) for (const u of [-16, -5.4, 5.4, 16]) blk(g.navy, u - 0.25, u + 0.25, -118.6, -118.1, 36.1, 40.3, [4, 5])
  // the south-west club: solid, glazed to the bowl, an awning over its terrace
  const cI: XY[] = [[-30.5, -107.8], [-45, -102.8], [-55, -97.8], [-62.6, -94.6]], cO: XY[] = [[-79.6, -111.6], [-68.5, -113.4], [-58, -117.2], [-45, -121], [-30.5, -122.6]]
  prism([...cI, ...cO], 0, 36.2, g.conc, g.conc)
  prism([[-34, -120], [-34, -125.6], [-46, -123.8], [-59, -120], [-70, -116], [-66, -111]], 0, 25.8, g.conc, g.conc)
  for (let i = 0; i < 2; i++) {
    const a = cI[i], b = cI[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], nn: XY = n[1] > 0 ? n : [-n[0], -n[1]], e: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0]
    const c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], N: V3 = [nn[0], nn[1], 0]
    for (const [z0, z1] of [[21.5, 25], [26.2, 29.8]]) if (D) glazed(g, g.navy, add(a.concat(0) as V3, e, 0.3).slice(0, 2) as XY, add(b.concat(0) as V3, e, -0.3).slice(0, 2) as XY, nn, z0, z1, 6, 1, 0.26); else box(g.win, add([c[0], c[1], (z0 + z1) / 2], N, 0.05), e, N, Z, [l / 2 - 0.4, 0.15, (z1 - z0) / 2], [2])
    if (D) box(g.neon, add([c[0], c[1], 25.6], N, 0.12), e, N, Z, [l / 2 - 0.2, 0.2, 0.4])
  }
  const aI: XY[] = [[-31, -111.2], [-45, -106.8], [-57, -101.4], [-63.5, -98.3]], aO: XY[] = [[-31, -121.8], [-45, -120.2], [-58, -116.2], [-68.4, -112.4]]
  skin([...aI.map((q): V3 => [...q, 41.5]), ...[...aO].reverse().map((q): V3 => [...q, 39.4])], [...aI.map((q): V3 => [...q, 41.95]), ...[...aO].reverse().map((q): V3 => [...q, 39.85])], () => g.navy, g.conc, g.conc)
  for (let i = 0; i < 4; i += D ? 1 : 3) for (const [q, r, zt] of [[aI[i], aO[i], 41.6], [aO[i], aI[i], 39.5]] as [XY, XY, number][]) { const x: XY = [lerp(q[0], r[0], 0.08) + (i === 0 ? -1.3 : i === 3 ? 0.4 : 0), lerp(q[1], r[1], 0.08)]; blk(g.navy, x[0] - 0.25, x[0] + 0.25, x[1] - 0.25, x[1] + 0.25, 36.1, zt - 0.02, [4, 5]) }
  // the south-east walkways: open decks on navy columns
  const wI: XY[] = [[34, -113.2], [46, -109.4], [60, -102.8], [65.5, -98.6]], wO: XY[] = [[34, -120.2], [46, -117], [60, -110.2], [71.5, -103.2]]
  for (const z of D ? [36.2, 30.3, 24.3, 18.3] : [36.2, 25]) {
    prism([...wI, ...[...wO].reverse()], z - 0.7, z, g.navy, g.conc, g.navy)
    if (D) for (const row of [wI, wO]) for (let i = 0; i < 3; i++) beam(g.navy, [...row[i], z + 0.45], [...row[i + 1], z + 0.45], 0.14, 1.1)
  }
  for (const row of [wI, wO]) for (let i = 0; i < 4; i += D ? 1 : 3) for (const f of D && i < 3 ? [0, 0.5] : [0]) { const q = row[i], r = row[Math.min(3, i + 1)], x = lerp(q[0], r[0], f) + (i === 0 && !f ? 0.5 : i === 3 ? -0.6 : 0), y = lerp(q[1], r[1], f); blk(g.navy, x - 0.35, x + 0.35, y - 0.35, y + 0.35, 10.3, 36.1, [4]) }
  prism([[61, -109], [67, -105], [72.5, -109.6], [79, -107.4], [83, -113.2], [70.5, -121]], 0, 27.6, g.conc, g.conc)
  prism([[-83, -112.4], [-74.5, -106], [-64, -113], [-71, -120.6]], 0, 27.7, g.conc, g.conc)

  // --- the north end (2023) ------------------------------------------------
  // the plaza deck, bridged over the ramp to the field
  prism([[13, 95.2], [18.5, 122.5], [10, 126], [-18, 126], [-40, 123], [-60, 118], [-75, 110.5], [-60, 96], [-44, 95.2]], 0, 10.42, g.conc, g.conc)
  prism([[35, 95.2], [44, 95.2], [60, 96], [76, 110], [64, 116.4], [52, 121], [38.5, 122.5]], 0, 10.42, g.conc, g.conc)
  prism([[12.5, 96.2], [35.5, 96.2], [39, 122.3], [18, 122.3]], 9, 10.38, g.navy, g.conc, g.navy)
  // the ramp's side walls from the lower bowl down to the field stay the stands' own ends; the arches under the bridge
  for (const [a, b, n] of [[[13, 96], [35, 96], -1], [[18.5, 122.5], [38.5, 122.5], 1]] as [XY, XY, number][]) {
    const l = b[0] - a[0], N = D ? 10 : 5, pt = (i: number, r: number): V3 => { const w = Math.PI * (1 - i / N); return [(a[0] + b[0]) / 2 + Math.cos(w) * (l / 2 - r), a[1] + n * 0.1, 1.4 + Math.sin(w) * (7.3 - r)] }
    for (let i = 0; i < N; i++) beam(g.navy, pt(i, 0.4), pt(i + 1, 0.4), 0.7, 0.75, D ? [] : i && i < N - 1 ? [0, 1] : i ? [0] : [1])
    if (D) for (let i = 1; i < N; i++) { const q = pt(i, 0.4); if (q[2] < 8.4) blk(g.navy, q[0] - 0.16, q[0] + 0.16, q[1] - 0.16, q[1] + 0.16, q[2], 9.1) }
    blk(g.navy, a[0] - 0.3, b[0] + 0.3, a[1] + n * 0.1 - 0.45, a[1] + n * 0.1 + 0.45, 8.9, 11.3)
  }
  // blocks closing the concourse under the hall's two ends
  for (const s of [1, -1]) prism(mir([[39, 108.4], [50, 103.6], [61, 97.4], [73, 109], [57, 114.8], [39.5, 119]], s, 1), 10.4, 17.58, g.conc, g.conc)
  if (D) for (const s of [1, -1]) for (const [a, b] of [[[39.5, 119], [57, 114.8]], [[57, 114.8], [73, 109]]] as [XY, XY][]) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), e: V3 = [(s * (b[0] - a[0])) / l, (b[1] - a[1]) / l, 0], N: V3 = [(-(b[1] - a[1]) / l) * s, (b[0] - a[0]) / l, 0]
    box(g.navy, add([(s * (a[0] + b[0])) / 2, (a[1] + b[1]) / 2, 15.6], N, 0.05), e, N, Z, [l / 2 - 0.4, 0.15, 1.9])
  }
  // the hall: glass leaning out over the open concourse
  const oT: XY[] = [[85.4, 112.6], [74, 118], [60, 122.5], [43, 126.4], [22, 128.6], [0, 129.2], [-22, 128.6], [-43, 126.4], [-60, 122.5], [-74, 118], [-85.4, 112.6]]
  const oB: XY[] = oT.map(([u, v], i) => [u * (i % 10 ? 0.96 : 0.952), v - 1.6 + (i % 10 ? 0 : 0.6)])
  const iN: XY[] = [[-79.8, 112.3], [-61.8, 94.4], [-56, 98.5], [-45, 102.5], [-25, 106.5], [0, 109.4], [25, 106.5], [45, 102.5], [56, 98.5], [61.8, 94.4], [79.8, 112.3]]
  const ring = (z: number, o: XY[]): V3[] => [...o, ...iN].map((q) => [...q, z])
  skin(ring(17.4, oB), ring(36.2, oT), (i) => (i < 10 ? g.win : g.navy), g.conc, g.navy)
  {
    const G = (i: number, t: number, z: number, w: number): V3 => {
      const f = (z - 17.4) / 18.8, a: XY = [lerp(oB[i][0], oT[i][0], f), lerp(oB[i][1], oT[i][1], f)], b: XY = [lerp(oB[i + 1][0], oT[i + 1][0], f), lerp(oB[i + 1][1], oT[i + 1][1], f)], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      return [lerp(a[0], b[0], t) + ((b[1] - a[1]) / l) * w, lerp(a[1], b[1], t) - ((b[0] - a[0]) / l) * w, z]
    }
    for (let i = 0; i < 10; i++) {
      const o = 0.05 // the lines lie on the glass, their feet inside it
      if (D) beam(g.navy, G(i, 0, 17.6, o), G(i, 1, 17.6, o), 0.6, 0.6)
      beam(g.conc, G(i, 0, 36.1, o), G(i, 1, 36.1, o), 0.6, 0.6)
      if (!D) continue
      beam(g.conc, G(i, 0, 20.6, 0), G(i, 1, 20.6, 0), 0.36, 0.22)
      const n = Math.round(Math.hypot(oT[i][0] - oT[i + 1][0], oT[i][1] - oT[i + 1][1]) / 2.9)
      for (let j = 0; j < n; j++) beam(g.conc, G(i, j / n, 17.6, 0), G(i, j / n, 36, 0), 0.24, 0.42, [0, 1])
      // the railing on the roof's edge
      beam(g.conc, G(i, 0, 37.25, -0.5), G(i, 1, 37.25, -0.5), 0.14, 0.16)
      beam(g.win, G(i, 0, 36.6, -0.5), G(i, 1, 36.6, -0.5), 0.1, 1.02)
    }
  }
  // the raised roof behind the board, dark louvres to the lower roof
  const uO: XY[] = [[69, 101.6], [58, 107], [44, 111], [22, 114.4], [0, 115.4], [-22, 114.4], [-44, 111], [-58, 107], [-69, 101.6]]
  prism([...uO, ...iN.slice(1, -1)], 36.2, 41.6, g.navy, g.conc)
  if (D) blk(g.conc, -6, 6, 110, 114, 41.6, 44, [4])
  for (const s of [1, -1]) {
    if (D) prism(mir([[20, 116.8], [42, 113.6], [58, 109.6], [61, 116.6], [43, 120.8], [20.6, 123]], s, 1), 36.2, 39.6, g.conc, g.navy)
    if (D) for (const [u, v] of [[27, 119], [36, 118], [48, 115.8]]) blk(g.conc, s * u - 3, s * u + 3, v - 1.6, v + 1.6, 39.6, 40.5, [4])
  }
  // the dark wall between the hall and the board, over the gallery
  prism([[-52, 100.5], ...iN.slice(3, 8), [52, 100.5]], 24.2, 41, g.navy, g.navy, g.navy)
  // the board, 111 x 19 m
  blk(g.navy, -55, 57, 97, 101, 24, 43.6)
  if (D) for (const [a, b, c, d] of [[-54.4, -44, 25.6, 43], [-43.2, 46, 25.6, 43], [46.8, 56.4, 34.8, 43], [46.8, 56.4, 25.6, 34], [-54.4, 56.4, 24.4, 25.2]]) blk(g.neon, a, b, 96.65, 97.1, c, d, [3])
  else blk(g.neon, -54.2, 56.2, 96.6, 97.1, 24.7, 42.9, [3])
  // the gallery below it: a ribbon board on the terrace's front, glass behind
  for (let i = 3; i < 7; i++) {
    const a = iN[i], b = iN[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), e: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], N: V3 = [e[1], -e[0], 0], c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], h = l / 2 + 0.15
    if (D) box(g.navy, add([c[0], c[1], 18.1], N, 1.4), e, N, Z, [h, 1.5, 0.7])
    box(g.neon, add([c[0], c[1], 18.4], N, D ? 2.95 : 0.1), e, N, Z, [h - 0.2, 0.2, 0.75], [2])
    box(g.win, add([c[0], c[1], 21.4], N, 0.1), e, N, Z, [l / 2 - 0.6, 0.15, 1.9], [2])
  }
  // columns of the open concourse
  for (const [u, v] of [[-34, 122], [-10, 125], [38, 121.6], [-10, 110], [12, 110], ...(D ? [[-34, 108], [37.4, 109.5], [-22, 124], [-22, 109], [18.6, 121.6], [27, 121.6]] : [])]) blk(g.navy, u - 0.55, u + 0.55, v - 0.55, v + 0.55, 10.3, 17.5, [4, 5])
  for (const [u, v] of [[22, 123.6], [34.5, 123.6]]) blk(g.navy, u - 0.45, u + 0.45, v - 0.45, v + 0.45, 0, 17.5, [4, 5])
  // the signs: two over the glass to the north, one along the board to the field
  for (const u of [-27.6, 27.6]) {
    const f: Face = { o: [u, 126.2, 36.2], r: [-1, 0, 0], n: [0, 1, 0] }
    stadium(g, f, 20, 3, 0, 2.5, D)
    gillette(g, f, 3.4, 0, 6.2, D)
    if (D) for (const x of [-7, 0, 7]) blk(g.conc, u + x - 0.3, u + x + 0.3, 125.5, 126.1, 36.1, 42.4, [4])
  }
  {
    const f: Face = { o: [0, 98.6, 43.5], r: [1, 0, 0], n: [0, -1, 0] }
    gillette(g, f, 3.9, -8.6, 0.55, D)
    const { paths, w } = word('STADIUM')
    box(g.neon, [18, 98.4, 45.6], [1, 0, 0], [0, 1, 0], Z, [8.6, 0.2, 1.7])
    if (D) strokes(g.navy, paths, { width: 0.2, depth: 0.16, place: (a, b, t) => [18 + (a - w / 2 + b * 0.12) * 1.72, 98.22 - t, 44.35 + b * 2.4] })
    if (D) for (const x of [-14, -8, -2, 12, 18, 24]) blk(g.conc, x - 0.25, x + 0.25, 98.65, 99.1, 43.4, 45.6, [4])
  }

  // --- the lighthouse ------------------------------------------------------
  lighthouse(g, D)
  blk(g.conc, 6.5, 18.5, 122, 135, 0, 11.4, [4])
  if (D) blk(g.navy, 6.2, 18.8, 121.7, 135.3, 11.4, 11.8)
  return g
}

/** An octagon with broad faces to the four sides: half width h, half face f. */
const LH: XY = [1.2, 137.4]
const oct = (h: number, f: number, z: number): V3[] => ([[f, -h], [h, -f], [h, f], [f, h], [-f, h], [-h, f], [-h, -f], [-f, -h]] as XY[]).map(([a, b]) => [LH[0] + a, LH[1] + b, z])
function lighthouse(g: Parts, D: boolean) {
  const foot = oct(8.6, 5.4, 0), head = oct(6.2, 4.15, 53.6)
  skin(foot, head, () => g.conc, g.conc, null)
  // the ladder frames up its four corners
  for (let c = 0; c < 4; c++) {
    const i = c * 2, a0 = foot[i], a1 = foot[i + 1], b0 = head[i], b1 = head[i + 1], N = uni([a0[0] + a1[0] - 2 * LH[0], a0[1] + a1[1] - 2 * LH[1], 0])
    const P = (s: number, z: number, w: number): V3 => { const f = z / 53.6, q = (k: 0 | 1): number => lerp(lerp(a0[k], b0[k], f), lerp(a1[k], b1[k], f), s); return [q(0) + N[0] * w, q(1) + N[1] * w, z] }
    if (D) {
      for (const s of [0.1, 0.9]) beam(g.navy, P(s, 12, 0.02), P(s, 51, 0.02), 0.45, 0.45)
      for (let k = 0; k <= 11; k++) { const z = 12 + (39 * k) / 11; beam(g.navy, P(0.1, z, 0.02), P(0.9, z, 0.02), 0.4, 0.4, [0, 1]) }
    } else beam(g.navy, P(0.5, 12, -0.05), P(0.5, 51, -0.05), 2, 0.5)
  }
  // glass drum, the gallery on its flare, the lantern widening to a flat cap
  skin(oct(5.7, 3.4, 53.6), oct(5.9, 3.4, 56.4), () => g.win, null, null)
  skin(oct(6.6, 3.7, 55.7), oct(8.4, 4.4, 56.5), () => g.navy, null, g.navy)
  skin(oct(8.5, 4.5, 56.5), oct(8.5, 4.5, 57.2), () => g.navy, g.conc, g.navy)
  skin(oct(5.8, 3.2, 57.2), oct(6.5, 3.6, 64), () => g.win, null, null)
  skin(oct(6.5, 3.6, 63.9), oct(7.4, 3.9, 65.7), () => g.navy, null, g.navy)
  skin(oct(7.4, 3.9, 65.7), oct(5, 2.6, 66.7), () => g.navy, g.navy, null)
  if (!D) return
  const rim = oct(8.3, 4.4, 0), a = oct(5.8, 3.2, 57.2), b = oct(6.5, 3.6, 64)
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8, zed = (q: V3, z: number): V3 => [q[0], q[1], z]
    beam(g.win, zed(rim[i], 57.75), zed(rim[j], 57.75), 0.1, 1.2)
    beam(g.navy, zed(rim[i], 58.45), zed(rim[j], 58.45), 0.16, 0.16)
    beam(g.conc, a[i], b[i], 0.28, 0.28)
    for (const t of i % 2 ? [0.25, 0.5, 0.75] : [0.5]) beam(g.conc, add(a[i], sub(a[j], a[i]), t), add(b[i], sub(b[j], b[i]), t), 0.18, 0.2)
  }
}

// ---------------------------------------------------------------------------
// The bowl's frame stands 1.25 degrees clockwise of the placement's bearing,
// its middle at (-7.5, -0.5) from the anchor (lidar, all four quadrants).
const TURN = (1.25 * Math.PI) / 180, C0: XY = [-7.5, -0.5]
function turn(p: Part) {
  const c = Math.cos(TURN), s = Math.sin(TURN)
  for (let i = 0; i < p.pos.length; i += 3) {
    // parts hold glTF axes: x east, y up, z south
    const u = p.pos[i], v = -p.pos[i + 2], a = p.nrm[i], b = -p.nrm[i + 2]
    p.pos[i] = C0[0] + u * c + v * s; p.pos[i + 2] = -(C0[1] - u * s + v * c)
    p.nrm[i] = a * c + b * s; p.nrm[i + 2] = -(b * c - a * s)
  }
  return p
}

function materials(g: Parts) {
  const lit = (p: V3, n: V3) => { // the lighthouse shaft is floodlit (4300streetcar, November 2025)
    const x = p[0] - C0[0], y = p[1] - C0[1], u = x * Math.cos(TURN) - y * Math.sin(TURN), v = x * Math.sin(TURN) + y * Math.cos(TURN)
    return Math.abs(u - LH[0]) < 8.7 && Math.abs(v - LH[1]) < 8.7 && v > 128.6 && p[2] < 53.7 && Math.abs(n[2]) < 0.3 && Math.hypot(u - LH[0], v - LH[1]) > 6 ? 0.85 : 0
  }
  return [
    { part: g.navy, material: finish('gillette-navy', 0x3f4b66) },
    { part: g.seat, material: finish('gillette-seats', 0x5a7196) },
    { part: g.conc, material: { ...finish('gillette-precast', 0xe2ddd3), floodlight: lit } },
    { part: g.win, material: { ...windowVariant(2, 0x8aa3b7), name: 'window' } }, // the light, reflective glass of the photos
    { part: g.red, material: finish('gillette-red', 0xb9605c) },
    { part: g.neon, material: finish('neon-gillette-board', 0xc3d2ec) },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const g = build(detail), parts = materials(g)
    for (const { part } of parts) turn(part)
    const low = Math.min(...parts.map(({ part }) => { let m = 1e9; for (let i = 1; i < part.pos.length; i += 3) m = Math.min(m, part.pos[i]); return m }))
    if (low < -0.001) console.error('below the ground', low) // nothing may hang under the walls' feet
    const tris = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Gillette Stadium', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 341, osm: 'relation/18511569', height: 66.7 })
    const out = `models/bos-gillette-stadium${detail ? '.detail' : ''}.glb`
    console.log(out, tris, 'triangles', glb.length, 'bytes', parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
    if (tris > (detail ? 40000 : 6500) || glb.length > (detail ? 1500000 : 250000)) console.error('OVER BUDGET')
    await Bun.write(new URL(`../${out}`, import.meta.url).pathname, glb)
  }
}
