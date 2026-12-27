/**
 * Nationals Park, Washington (MLB, Washington Nationals) — procedural,
 * CC0-1.0, no textures.  bun generators/dc-nationals-park.ts
 *
 * Map frame: x across the park (first-base side +x), y from home plate
 * toward centre field, z up, metres. Placed at bearing 30°, the line from
 * home plate to second base in OSM (infield relation/2205878: home-plate
 * circle at (1.6, -35.4), second-base corner of the grass at (1.2, 0.5) in
 * this frame). The anchor is the area centroid of the stadium outline
 * (building=stadium relation/1066168, outer way/67260011).
 *
 * The stands and what is joined to them: the field, warning track and infield
 * dirt are the map's (STYLE.md, "Don't model the ground"). z = 0 is the
 * playing field, 1.85 m above sea level in the 2018 lidar. The streets on the
 * south and west and the plaza at the first-base gate stand about 8 m higher,
 * First Street on the east 2.4 to 3 m. The lower stands keep their real
 * heights, though the map's terrain does not show the dig.
 *
 * How it is built. The bowl is lofted round C = (0, -10): stations every 6
 * degrees (angles clockwise from centre field) give the field wall, the fronts
 * of the second and upper decks and both edges of the canopy, all from raw
 * lidar points. EAST is first base and right field: one upper bank, canopy at
 * 34 m. WEST is home plate round to left field: two upper banks with a red
 * walkway between them, press boxes behind home, canopy at 41 m. The upper
 * decks are split between the two at the first-base gate, where the lower bowl
 * and a terrace run through. Behind stand the 30 m ring to the south and west,
 * the 20 m building on First Street, the parking deck beside the gate (inside
 * the stadium's outline and joined to it), the south wing on its triangle and
 * the terraces beyond the outfield. The detail model adds steps, aisles, rails,
 * trusses, glazing bars, sun blades, open parking floors, lamps and lettering;
 * sizes and outlines are the same in both.
 *
 * Evidence
 * - OSM: outline relation/1066168 (outer way/67260011, inner way/67260403),
 *   infield relation/2205878.
 * - Measured: DC Office of the Chief Technology Officer, 2018 city lidar, raw
 *   points (every height and radius above, scoreboard, light tower, drum).
 * - USGS NAIP orthophoto: plan, roof colours, red terraces, tables and red
 *   seats below the restaurant.
 * - Photos (Wikimedia Commons): AgnosticPreachersKid and APK, thirteen views
 *   from the stands, 16 August 2019 (CC BY-SA 4.0); Duane Lempke, "SEDCnats",
 *   aerial from the south-east, 20 July 2019 (CC0); Carol M. Highsmith, "Aerial
 *   view of Nationals Park (cropped2)", from the south-west, 5 May 2008 (public
 *   domain); Kenny Rowland, "Nationals Park scoreboard" and "Nationals Park
 *   before a game 2023", 15 April 2023 (CC BY-SA 4.0); Waz8, press box, 28 July
 *   2019 (CC0). Two cameras were solved on known points: the August 2019 view
 *   of the scoreboard (its heights) and the July 2019 aerial (the south front).
 *
 * Lettering (detail): NATIONALS on its arch, NATIONALS PARK on the red strip
 * and the curly W in its ring of twelve stars, all on the scoreboard (August
 * 2019, unchanged in April 2023); NATIONALS between two diamond signs on the south
 * front (2008 and July 2019); NATIONALS PARK on the footbridge at the first-base
 * gate (July 2019); SHIRLEY POVICH MEDIA CENTER on the press boxes (July 2019);
 * the names on both dugout roofs (August 2019). No seats spell anything.
 *
 * Estimated: numbers of rows and aisles (a step is several real rows), the
 * inside of the suites, window bars, the brackets behind the scoreboard, window
 * widths on First Street, the drum's glazing, the wing's windows on the ground
 * floor (left as wall). The two canopy edges are straight between stations.
 * Left out: the two free-standing car parks beyond the outfield, the gate
 * canopies and stalls on the plazas, bullpen benches, nets, flags, the gate
 * signs at home plate and left field, the recess and most of the pergola in the
 * west terrace, all adverts (blank panels) and the pictures on the video board.
 * Colours: seats navy as in the 2019 and 2023 photos, pulled to the style's
 * lightness; precast `stone`; steel and white roofs `trim`; metal, decks and
 * grey panels `roof`; the batter's eye and the field walls are green in truth.
 */

import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { box as cuboid, mix, quad as face } from './stadium-kit'
import { UP, bar, chain, facade, insetRing, mass, strokes, v3, type Op } from './nyc-citi-field'
import { Ring, arc, lerp2, round, sect, word, type Go } from './atl-truist-park'

export type XY = [number, number]

// ---------------------------------------------------------------------------
// Small geometry kit, shared with dc-audi-field.ts.

export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

/** A quad (or triangle, if two corners coincide), wound to face `hint`. */
export function quad(p: Part, P: V3[], hint: V3, ns?: V3[]) {
  const face = cross(sub(P[1], P[0]), sub(P[2], P[0]))
  const face2 = cross(sub(P[2], P[0]), sub(P[3], P[0]))
  const f = Math.hypot(...face) > Math.hypot(...face2) ? face : face2
  const ord = dot(f, hint) >= 0 ? [0, 1, 2, 3] : [0, 3, 2, 1]
  const n = ns?.map(unit)
  const t = (a: number, b: number, c: number) => {
    const A = P[ord[a]], B = P[ord[b]], C = P[ord[c]]
    if (Math.hypot(...cross(sub(B, A), sub(C, A))) < 1e-6) return
    p.tri(A, B, C, undefined, undefined, undefined, n && [n[ord[a]], n[ord[b]], n[ord[c]]])
  }
  t(0, 1, 2)
  t(0, 2, 3)
}

const area2 = (p: XY[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)

/** Ear-clipping triangulation of a simple polygon; returns index triples, counter-clockwise. */
export function triangulate(poly: XY[]): [number, number, number][] {
  const idx = poly.map((_, i) => i)
  if (area2(poly) < 0) idx.reverse()
  const out: [number, number, number][] = []
  const crossz = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => crossz(a, b, p) > 1e-9 && crossz(b, c, p) > 1e-9 && crossz(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 5000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const ia = idx[(i - 1 + idx.length) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length]
      const a = poly[ia], b = poly[ib], c = poly[ic]
      if (crossz(a, b, c) <= 1e-9) continue
      if (idx.some((j) => j !== ia && j !== ib && j !== ic && inside(poly[j], a, b, c))) continue
      out.push([ia, ib, ic])
      idx.splice(i, 1)
      cut = true
      break
    }
    if (!cut) { // degenerate remainder: drop a collinear vertex
      const i = idx.findIndex((_, k) => Math.abs(crossz(poly[idx[(k - 1 + idx.length) % idx.length]], poly[idx[k]], poly[idx[(k + 1) % idx.length]])) < 1e-6)
      if (i < 0) break
      idx.splice(i, 1)
    }
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}

/** A vertical prism over a plan polygon: walls in `side`, a flat top in `top`. */
export function prism(poly: XY[], z0: number, z1: number, side: Part, top: Part | null) {
  const ccw = area2(poly) < 0 ? [...poly].reverse() : poly
  for (let i = 0; i < ccw.length; i++) {
    const a = ccw[i], b = ccw[(i + 1) % ccw.length]
    const out: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
    quad(side, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], out)
  }
  if (top) for (const [i, j, k] of triangulate(ccw)) top.tri([ccw[i][0], ccw[i][1], z1], [ccw[j][0], ccw[j][1], z1], [ccw[k][0], ccw[k][1], z1])
}

/** An oriented box: centre, three unit axes and half sizes; `bottom` adds the underside. */
export function box(p: Part, c: V3, ax: [V3, V3, V3], h: [number, number, number], bottom = false) {
  const P = (u: number, v: number, w: number) => add(add(add(c, mul(ax[0], u * h[0])), mul(ax[1], v * h[1])), mul(ax[2], w * h[2]))
  const faces: [V3[], V3][] = [
    [[P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1)], mul(ax[1], -1)],
    [[P(1, 1, -1), P(-1, 1, -1), P(-1, 1, 1), P(1, 1, 1)], ax[1]],
    [[P(1, -1, -1), P(1, 1, -1), P(1, 1, 1), P(1, -1, 1)], ax[0]],
    [[P(-1, 1, -1), P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1)], mul(ax[0], -1)],
    [[P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)], ax[2]],
  ]
  if (bottom) faces.push([[P(-1, -1, -1), P(-1, 1, -1), P(1, 1, -1), P(1, -1, -1)], mul(ax[2], -1)])
  for (const [pts, n] of faces) quad(p, pts, n)
}

/** A vertical cylinder (n sides), smooth-shaded walls, optional cap. */
export function cylinder(p: Part, c: XY, r: number, z0: number, z1: number, n = 16, top: Part | null = null) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI
    const A: V3 = [Math.cos(a), Math.sin(a), 0], B: V3 = [Math.cos(b), Math.sin(b), 0]
    const pt = (d: V3, z: number): V3 => [c[0] + d[0] * r, c[1] + d[1] * r, z]
    quad(p, [pt(A, z0), pt(B, z0), pt(B, z1), pt(A, z1)], add(A, B), [A, B, B, A])
  }
  if (top) for (let i = 1; i < n - 1; i++) {
    const pt = (k: number): V3 => [c[0] + Math.cos((k / n) * 2 * Math.PI) * r, c[1] + Math.sin((k / n) * 2 * Math.PI) * r, z1]
    top.tri(pt(0), pt(i), pt(i + 1))
  }
}

/** First crossing of a ray from `o` along `d` with a closed ring, or Infinity. */
export function rayHit(ring: XY[], o: XY, d: XY) {
  let best = Infinity
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    const e: XY = [b[0] - a[0], b[1] - a[1]]
    const den = d[0] * e[1] - d[1] * e[0]
    if (Math.abs(den) < 1e-12) continue
    const w: XY = [a[0] - o[0], a[1] - o[1]]
    const t = (w[0] * e[1] - w[1] * e[0]) / den, s = (w[0] * d[1] - w[1] * d[0]) / den
    if (t > 1e-6 && s >= 0 && s <= 1) best = Math.min(best, t)
  }
  return best
}

/** One edge of a lofted section: from this point to the next, in this part. */
export type SectionPt = { r: number; z: number; part: Part | null }

/**
 * Loft sections round a centre. `sections[k]` is the section at angle
 * `angles[k]` (degrees clockwise from +y); all sections have the same
 * number of points, listed so the outside of each edge lies to the left
 * walking along it in the (r, z) plane, i.e. from the field outward and
 * up. Faces are smooth across angles unless they kink. `caps` closes both
 * ends with the section polygon (closed back along z = 0).
 */
export function loftSections(C: XY, angles: number[], sections: SectionPt[][], capPart: Part | null) {
  const dir = (a: number): XY => [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)]
  const P = (k: number, i: number): V3 => {
    const d = dir(angles[k]), s = sections[k][i]
    return [C[0] + d[0] * s.r, C[1] + d[1] * s.r, s.z]
  }
  const nE = sections[0].length - 1
  const K = angles.length
  // Expected outside normal of edge i at section k (left of travel in the r,z plane).
  const want = (k: number, i: number): V3 => {
    const a = sections[k][i], b = sections[k][i + 1], d = dir(angles[k])
    const dr = b.r - a.r, dz = b.z - a.z
    return [-dz * d[0], -dz * d[1], dr]
  }
  const faceN: V3[][] = []
  for (let i = 0; i < nE; i++) {
    faceN.push([])
    for (let k = 0; k < K - 1; k++) {
      const q = [P(k, i), P(k + 1, i), P(k + 1, i + 1), P(k, i + 1)]
      let n = cross(sub(q[1], q[0]), sub(q[3], q[0]))
      if (Math.hypot(...n) < 1e-9) n = cross(sub(q[2], q[1]), sub(q[3], q[1]))
      if (Math.hypot(...n) < 1e-9) n = want(k, i)
      n = unit(n)
      if (dot(n, add(want(k, i), want(k + 1, i))) < 0) n = mul(n, -1)
      faceN[i].push(n)
    }
  }
  const vN = (i: number, k: number, own: number) => {
    const f = faceN[i][own], other = faceN[i][k === own ? k - 1 : k]
    if (!other || dot(f, other) < 0.94) return f
    return unit(add(f, other))
  }
  for (let i = 0; i < nE; i++) {
    for (let k = 0; k < K - 1; k++) {
      const part = sections[k][i].part
      if (!part) continue
      const q = [P(k, i), P(k + 1, i), P(k + 1, i + 1), P(k, i + 1)]
      const n0 = vN(i, k, k), n1 = vN(i, k + 1, k)
      quad(part, q, faceN[i][k], [n0, n1, n1, n0])
    }
  }
  if (capPart) for (const [k, sgn] of [[0, -1], [K - 1, 1]] as const) {
    const sec = sections[k]
    const poly: XY[] = sec.map((s) => [s.r, s.z])
    const last = sec[sec.length - 1], first = sec[0]
    if (last.z > 0.01) poly.push([last.r, 0])
    if (first.z > 0.01) poly.push([first.r, 0])
    const d = dir(angles[k])
    const side: V3 = [d[1] * sgn, -d[0] * sgn, 0] // clockwise tangent at the far end, back at the start
    const to3 = (p: XY): V3 => [C[0] + d[0] * p[0], C[1] + d[1] * p[0], p[1]]
    for (const [a, b, c] of triangulate(poly)) quad(capPart, [to3(poly[a]), to3(poly[b]), to3(poly[c]), to3(poly[c])], side)
  }
}

// ---------------------------------------------------------------------------
// Nationals Park. Plan: stations round the bowl, angles clockwise from centre
// field about C; radii in metres from raw lidar points.

type Mat = 'seats' | 'stone' | 'trim' | 'roof' | 'win' | 'lamp' | 'red'
type P = Record<Mat, Part>
type Rows = (t0: number, z0: number, t1: number, z1: number, n: number, seat: Part) => void

const C: XY = [0, -10]
const dirOf = (a: number): XY => [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)]
const pol = (a: number, r: number): XY => { const d = dirOf(a); return [C[0] + d[0] * r, C[1] + d[1] * r] }
/** W field wall, M front of the second deck, U front of the upper deck, F and B the canopy's edges; heights of the first row, of the lower bowl's back and of the step behind the clubs. */
type Sta = { a: number, W: XY, M: XY, U: XY, F: XY, B: XY, z0: number, zm: number, st: number }
/** [angle, field wall, second deck, upper deck, canopy front, canopy back, first row, last row, step]. */
const EAST: number[][] = [
  [50, 88, 89.6, 93, 101.2, 116, 4.3, 4.7, 0.02], [56, 87, 88.6, 92, 100.2, 114.9, 4, 4.6, 0.02], [59, 82, 88.1, 91.3, 99.7, 114.4, 3, 4.5, 0.02], [62, 71.3, 87.6, 90.7, 99.3, 114, 1.1, 4.5, 0.02], [68, 63.5, 85.8, 88.6, 97.8, 112.5, 0.4, 4.8, 0.02],
  [74, 57, 83.7, 87.3, 96.2, 110.9, 0.4, 5, 0.02], [80, 53, 82.1, 85, 94.6, 109.3, 0.4, 5.1, 0.02], [86, 49, 79.9, 83.3, 92.1, 106.8, 0.4, 5.8, 0.02], [92, 45.5, 77.2, 81, 90, 104.8, 0.4, 6.1, 0.02],
  [97, 43.5, 75.4, 78.9, 88.2, 103, 0.4, 6.7, 0.02], [101, 42.5, 74.2, 77.8, 86.4, 101.5, 0.4, 7.2, 0.02],
]
const WEST: number[][] = [
  [107.4, 41, 71.9, 73.1, 84, 98, 0.4, 7, 0.02], [114, 39.5, 69.7, 71.4, 82, 96.6, 0.4, 6.6, 0.02], [120, 38.6, 68.4, 69.9, 80.8, 95.4, 0.4, 6.8, 0.02], [126, 38.2, 67.5, 69, 79.9, 94.2, 0.4, 7, 0.02],
  [132, 38, 66.9, 68.2, 79.3, 93.4, 0.4, 7, 0.02], [138, 38, 66.8, 68.5, 78.9, 93.3, 0.4, 7, 0.02], [144, 38, 67.2, 69, 79.6, 93.5, 0.4, 7.1, 0.02], [150, 38.2, 68.1, 69.6, 80.1, 94.4, 0.4, 7.6, 1.3],
  [156, 38.5, 68.8, 70.4, 80.8, 95.6, 0.4, 7.6, 1.4], [162, 38.6, 69.8, 71.2, 81.2, 96.3, 0.4, 7.4, 1.4], [168, 38.8, 70.5, 72, 81.5, 96.9, 0.4, 7.4, 1.4], [174, 39, 71, 72.4, 81.5, 97.2, 0.4, 7.6, 1.4],
  [180, 38.8, 70.8, 72.3, 81.3, 97, 0.4, 7.8, 1.4], [186, 38.4, 70.2, 71.7, 80.7, 96.4, 0.4, 7.8, 1.4], [192, 38, 69.5, 70.8, 80.1, 95.6, 0.4, 7.8, 1.4], [198, 37.6, 68.6, 70, 79.3, 94.7, 0.4, 7.6, 1.4],
  [204, 37.4, 67.3, 68.6, 78.4, 93.7, 0.4, 7.4, 1.2], [210, 37, 66.2, 67.6, 77.5, 92.6, 0.4, 7.2, 0.4], [216, 36.4, 65.4, 66.8, 77, 91.6, 0.4, 7, 0.02], [222, 36, 64.9, 66.2, 76.6, 91.4, 0.4, 7, 0.02],
  [228, 36, 65, 66.6, 76.3, 91.6, 0.4, 7, 0.02], [234, 36, 65.6, 67.2, 76.6, 92.2, 0.4, 7, 0.02], [240, 36, 66.5, 68.1, 77.7, 93.3, 0.4, 6.8, 0.02], [246, 35.8, 67.9, 69.5, 79.3, 94.7, 0.4, 6.5, 0.02],
  [252, 36.5, 69.5, 71.2, 81.3, 96.4, 0.4, 6.4, 0.02], [258, 38.5, 71.4, 73.1, 84, 99, 0.4, 6.3, 0.02], [264, 41, 73.8, 75.7, 87, 102.4, 0.4, 6.1, 0.02], [270, 46, 76.7, 79, 90.4, 105.5, 0.4, 6, 0.02],
  [276, 50, 80.4, 82.8, 94.6, 109.7, 0.4, 5.8, 0.02], [282, 54.5, 84.4, 86.9, 98.8, 113.7, 0.4, 5.8, 0.02], [288, 58.5, 89.4, 91.8, 103.5, 118.4, 0.4, 6, 0.02], [295, 62.5, 97, 99.2, 110.5, 125, 0.4, 6.8, 0.02],
]
const row = (q: number[]): Sta => ({ a: q[0], W: pol(q[0], q[1]), M: pol(q[0], q[2]), U: pol(q[0], q[3]), F: pol(q[0], q[4]), B: pol(q[0], q[5]), z0: q[6], zm: q[7], st: q[8] })
// Along a section t is metres over the upper deck's front: field wall -30, second deck -2, canopy 10 to 25.
const across = (q: Sta, t: number): XY => t < -2 ? lerp2(q.M, q.W, (t + 2) / -28) : t < 0 ? lerp2(q.U, q.M, t / -2) : t < 10 ? lerp2(q.U, q.F, t / 10) : lerp2(q.F, q.B, (t - 10) / 15)
const ring = (rows: number[][], detail: boolean) => new Ring<Sta>(rows.filter((_, i) => detail || i % 2 === 0 || i === rows.length - 1 || rows[i][0] >= 282).map(row), across, 0)
const par = (R: Ring<Sta>, s: number, k: 'z0' | 'zm' | 'st') => { const i = Math.min(R.st.length - 2, Math.floor(s)), f = s - i; return mix(R.st[i][k], R.st[i + 1][k], f) }

function bowl(p: P, detail: boolean) {
  const { seats, stone, trim, roof, win, red } = p, aisle = detail ? roof : undefined
  const E = ring(EAST, detail), W = ring(WEST, detail)
  const sec = (R: Ring<Sta>, f: (go: Go, rows: Rows) => void) => (s: number) => sect(detail, (go, rows) => {
    const z0 = par(R, s, 'z0'), zm = par(R, s, 'zm'), st = par(R, s, 'st'), zk = z0 + (zm - z0 - st) * 0.4
    go(-30, 0, seats); go(-30, z0 + 0.6, roof); if (detail) { go(-29.6, z0 + 0.6, roof); go(-29.6, z0, roof) }
    rows(-29, z0, -18, zk, 3, seats); go(-18, zk, stone); go(-18, zk + st, roof)
    rows(-17.4, zk + st + 0.01, 1, zm, 5, seats); f(go, rows)
  }, 0)()
  const rail = (go: Go, t: number, z: number, floor: number) => { if (detail) { go(t, z, trim); go(t + 0.35, z, trim); go(t + 0.35, floor, roof) } else go(t, z, roof) }
  /** Second deck with its ribbon, the suites and their balcony, up to the upper deck's underside at `top`. */
  const middle = (R: Ring<Sta>, top: number, suites: number) => (go: Go, rows: Rows, s: number) => {
    go(1, par(R, s, 'zm'), roof); go(4.4, par(R, s, 'zm'), win); go(4.4, 10.2, stone); go(-1.7, 9.9, stone); go(-2, 10, trim); rail(go, -2, 11.9, 11.2)
    rows(-1.2, 11.2, 4.6, suites - 0.4, 4, seats); go(4.6, suites - 0.4, roof); go(6, suites - 0.4, win)
    go(6, suites + 2.6, stone); go(3, suites + 2.8, stone); if (detail) { go(3, suites + 4, trim); go(3.35, suites + 4, trim); go(3.35, suites + 3.2, roof); go(6, suites + 3.2, win) } else { go(3, suites + 4, roof); go(6, suites + 4, win) }
    go(6, top - 0.4, stone); go(0.4, top, stone)
  }
  // First base and right field: one upper bank under a canopy at 34 m.
  const mE = middle(E, 17.9, 12.7)
  const east = (s: number) => sec(E, (go, rows) => {
    mE(go, rows, s); go(0, 18.2, trim); rail(go, 0, 19.9, 19.2); rows(1, 19.3, 20.6, 28.8, 8, seats); go(20.6, 28.8, stone); go(20.6, 29.8, stone); go(22, 29.8, win); go(22, 0, stone)
  })(s)
  round(E, east, { s0: 0, s1: E.st.length - 1, cap: stone, aisle, t: -8, pitch: 12, caps: [true, true] })
  // Home plate to left field: two upper banks with the red walkway between them.
  const mW = middle(W, 20.6, 13.6), sPress0 = W.s(161), sPress1 = W.s(203), sTop = W.s(288), last = W.st.length - 1
  const lowerUp = (go: Go, rows: Rows, s: number) => { mW(go, rows, s); go(0, 20.9, trim); rail(go, 0, 22.8, 22); rows(0.9, 22, 6, 24.9, 4, seats); go(6, 24.9, trim); go(6, 26.6, trim); if (detail) go(6.3, 26.6, trim); go(6.3, 26.1, red) }
  const both = (s: number) => sec(W, (go, rows) => { lowerUp(go, rows, s); go(8.6, 26.1, trim); go(8.6, 29, roof); rows(9.2, 29, 21, 34.8, 6, seats); go(21, 34.8, stone); go(21, 35.8, stone); go(22, 35.8, win); go(22, 0, stone) })(s)
  const press = (s: number) => sec(W, (go, rows) => {
    lowerUp(go, rows, s); go(10.6, 26.1, seats); go(10.6, 27.3, win); go(10.6, 30.4, seats); go(9.7, 30.6, seats); go(9.7, 33.4, win); go(9.7, 36.4, seats); go(9.7, 37.2, seats); go(10.6, 39.4, roof); go(22, 38, win); go(22, 0, stone)
  })(s)
  const open = (s: number) => sec(W, (go, rows) => { lowerUp(go, rows, s); go(22, 26.1, win); go(22, 0, stone) })(s)
  const o = { cap: stone, aisle, t: -8, pitch: 11.5, caps: [true, true] as [boolean, boolean] }
  round(W, both, { ...o, s0: 0, s1: sPress0 }); round(W, press, { ...o, s0: sPress0, s1: sPress1 }); round(W, both, { ...o, s0: sPress1, s1: sTop }); round(W, open, { ...o, s0: sTop, s1: last })
  if (detail) for (const [R, s0, s1, z0, z1] of [[W, sPress0, sPress1, 27.3, 30.4], [W, sPress0, sPress1, 33.4, 36.4]] as [Ring<Sta>, number, number, number, number][]) for (const s of R.even(9.7, s0, s1, z0 > 30 ? 2.9 : 5.8).slice(1, -1)) {
    const w = R.inw(s), t = z0 > 30 ? 9.55 : 10.3; cuboid(z0 > 30 ? trim : seats, R.at(s, t + 0.05, (z0 + z1) / 2), [[-w[1], w[0], 0], w, UP], [z0 > 30 ? 0.1 : 0.3, 0.2, (z1 - z0) / 2 + 0.1])
  }
  // dugouts: a dark front under a flat roof with the names on it
  for (const [a, b, t] of [[[-30.3, -26.6], [-14.2, -42.1], 'NATIONALS PARK'], [[18, -42.1], [36, -24.9], 'WASHINGTON NATIONALS']] as [XY, XY, string][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], n: V3 = [-u[1], u[0], 0], c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]
    cuboid(win, add(c, [0, 0, 0.45]), [u, n, UP], [L / 2 - 0.2, 1.3, 0.45], '-2+2'); cuboid(seats, add(c, [0, 0, 1.05]), [u, n, UP], [L / 2, 1.6, 0.18])
    if (detail) word(trim, t, 0.95, 0.17, 0.08, (x, y, d) => add(c, add(mul(u, x), add(mul(n, y - 0.47), [0, 0, 1.22 + d]))), 1, 0.3, false)
  }

  canopy(p, detail, E, [0, E.st.length - 1], 33.9, 19.8, [58.5, 66, 73.5, 81, 89, 96.3])
  canopy(p, detail, W, [0, W.s(286.3)], 41, 30.2, [113, 123, 133, 143, 212.6, 224.4, 235, 246, 263.5, 271.5, 280.5])
  if (detail) sign(p, W)
  return { E, W }
}

/** The free canopy: a tray sloping back, white trusses under its back edge, lamp racks on its front. */
function canopy(p: P, detail: boolean, R: Ring<Sta>, [s0, s1]: [number, number], z: number, foot0: number, racks: number[]) {
  const { trim, roof, win } = p, west = z > 40
  const tray = (top: Part) => sect(detail, go => { go(25.3, z - 3.1, roof); go(10.4, z - 1.1, trim); go(10, z - 1.1, trim); go(10, z, top); go(25.3, z - 1.95, trim) }, 0)
  // its roof is white over the press boxes, grey on both sides
  const cut = west ? [s0, R.s(180), R.s(210), s1] : [s0, s1]
  cut.slice(1).forEach((b, i) => round(R, tray(west && i === 1 ? trim : roof), { s0: cut[i], s1: b, cap: trim, caps: [i === 0, i === cut.length - 2] }))
  const g = R.even(25, s0 + 0.04, s1 - 0.04, detail ? 16.5 : 24)
  const top = z - 2.6, low = west ? foot0 + 1 : foot0 + 5.9
  g.forEach((s, i) => {
    const foot = west ? (i === 0 ? 0.3 : s < R.s(118.5) ? 20 : s > R.s(255) ? 26.2 : foot0) : i === g.length - 1 ? 0.3 : foot0
    const w = R.inw(s), u: V3 = [-w[1], w[0], 0], ax: [V3, V3, V3] = [u, w, UP], k = (t: number, zz: number, m = 0): V3 => add(R.at(s, t, zz), mul(u, m))
    const ends = i === 0 ? [0.4 * sideOf(R, s, u)] : i === g.length - 1 ? [-0.4 * sideOf(R, s, u)] : detail ? [-1.2, 1.2] : [0]
    for (const m of ends) {
      cuboid(trim, k(24.3, (foot - 0.3 + z - 2.3) / 2, m), ax, [detail ? 0.28 : 0.45, 0.35, (z - 2 - foot) / 2], '-2+2')
      if (detail) bar(trim, k(24.3, z - 4.9, m), k(16.5, z - 1.5, m), 0.18, 0.26, '-0+0')
    }
    if (i === g.length - 1) return
    const e = g[i + 1], q = (f: number, zz: number): V3 => { const a = R.at(s, 24.3, zz), b = R.at(e, 24.3, zz); return [mix(a[0], b[0], f), mix(a[1], b[1], f), zz] }
    for (const zz of [top, low]) bar(trim, q(0, zz), q(1, zz), detail ? 0.22 : 0.32, detail ? 0.3 : 0.4)
    if (detail) { bar(trim, q(0.09, top), q(0.5, low), 0.17, 0.2, '-0+0'); bar(trim, q(0.91, top), q(0.5, low), 0.17, 0.2, '-0+0'); bar(trim, q(0.5, top), q(0.5, low), 0.13, 0.15, '-0+0') }
  })
  for (const a of racks) {
    const s = Math.min(s1, R.s(a)), w = R.inw(s), d = unit(sub(R.at(Math.min(s1, s + 0.05), 10, 0), R.at(Math.max(s0, s - 0.05), 10, 0))), n: V3 = dot([d[1], -d[0], 0], w) > 0 ? [d[1], -d[0], 0] : [-d[1], d[0], 0]
    const c = R.at(s, 9.7, 0), T = (x: number, y: number, zz: number): V3 => [c[0] + d[0] * x + n[0] * y, c[1] + d[1] * x + n[1] * y, z + zz], ax: [V3, V3, V3] = [d, n, UP]
    if (!detail) { cuboid(trim, T(0, 0.4, 1.5), ax, [4.4, 0.4, 1.5], '', { key: '+1', part: p.lamp }); continue }
    for (const x of [-4.4, 4.4]) { bar(trim, T(x, -2.6, -0.4), T(x, 0.6, 2.9), 0.14, 0.18); bar(trim, T(x, -0.1, -0.7), T(x, 0.6, 2.9), 0.12, 0.14) }
    for (const [y, zz] of [[0.65, 2.85], [-0.05, 0]]) bar(trim, T(-4.5, y, zz), T(4.5, y, zz), 0.13, 0.15)
    for (const [y, zz] of [[0.2, 0.65], [0.45, 1.45], [0.7, 2.25]]) for (const x of [-2.95, 0, 2.95]) cuboid(trim, T(x, y, zz), ax, [1.3, 0.28, 0.3], '', { key: '+1', part: p.lamp })
  }
}
/** +1 when u points towards higher stations. */
const sideOf = (R: Ring<Sta>, s: number, u: V3) => Math.sign(dot(u, sub(R.at(Math.min(R.st.length - 1, s + 0.05), 25, 0), R.at(Math.max(0, s - 0.05), 25, 0))))
/** The name on the press boxes' front. */
function sign(p: P, W: Ring<Sta>) {
  // Laid along the curved front, so no letter sinks into a bend of it.
  const s = W.s(198), t = 9.7, w = W.inw(s), side = Math.sign(dot(sub(W.at(s + 0.05, t, 0), W.at(s - 0.05, t, 0)), cross(UP, dot(w, W.at(s, t, 0)) > 0 ? mul(w, -1) : w))) || 1
  const on = (x: number, z: number, d: number): V3 => {
    let q = s
    for (let i = 0; i < 24; i++) { const a = sub(W.at(q + 0.01, t, 0), W.at(q - 0.01, t, 0)); q += (side * x) / 24 / (Math.hypot(a[0], a[1]) / 0.02) }
    const a = unit(sub(W.at(q + 0.01, t, 0), W.at(q - 0.01, t, 0))), n: V3 = [-a[1], a[0], 0], c = W.at(q, t, 31.9 + z)
    return add(c, mul(dot(n, W.inw(q)) > 0 ? n : mul(n, -1), d - 0.05))
  }
  const line = (z: number) => (x: number, y: number, d: number): V3 => on(x, y + z, d)
  curlyW(p.trim, (x, y, d) => on(x - 4.4, y - 0.55, d), 0.85, 0.2, false, 0.2)
  word(p.trim, 'SHIRLEY POVICH', 0.7, 0.13, 0.2, line(-0.45), 0.9, 0.25, false)
  word(p.trim, 'MEDIA CENTER', 0.55, 0.11, 0.2, line(-1.2), 0.9, 0.25, false)
}

// The outline: outer way/67260011.
const OUTLINE: XY[] = [[-28.1, 115.1], [-4.7, 128.8], [0.7, 118.6], [8.6, 115.6], [11.0, 111.0], [20.0, 108.0], [20.5, 107.9], [26.2, 121.9], [31.1, 119.5], [35.9, 127.2], [41.1, 135.7], [44.4, 137.7], [53.5, 143.2], [104.8, 52.1], [108.3, 43.5], [111.2, 34.5], [113.2, 25.4], [114.4, 16.2], [114.8, 6.8], [113.9, -6.7], [112.6, -14.6], [110.9, -21.7], [103.4, -19.4], [102.7, -21.3], [100.4, -27.2], [99.0, -30.8], [98.3, -32.4], [94.5, -30.6], [89.4, -39.9], [92.7, -42.1], [91.9, -43.3], [102.0, -50.6], [103.4, -49.3], [112.4, -55.0], [102.1, -64.0], [80.5, -81.9], [81.9, -83.8], [76.7, -88.5], [70.4, -81.0], [67.1, -83.9], [73.1, -91.7], [66.3, -96.9], [59.2, -101.7], [51.4, -105.9], [43.4, -109.4], [40.4, -104.3], [27.3, -109.7], [10.2, -113.4], [-5.6, -113.8], [-6.7, -118.5], [-9.9, -132.7], [-10.1, -133.7], [-11.0, -133.4], [-11.7, -135.6], [-9.9, -136.0], [-11.5, -141.7], [-13.6, -142.8], [-14.0, -144.1], [-12.7, -144.5], [-17.5, -161.1], [-16.9, -162.0], [-21.2, -176.8], [-60.8, -108.5], [-48.3, -108.6], [-42.6, -100.6], [-54.4, -92.4], [-62.8, -85.6], [-71.7, -77.4], [-79.9, -68.7], [-87.6, -59.4], [-95.6, -48.2], [-93.2, -47.1], [-100.4, -35.0], [-103.0, -36.3], [-149.8, 45.2], [-146.6, 45.4], [-138.3, 45.6], [-137.1, 43.5], [-112.1, 43.8], [-112.2, 44.8], [-107.8, 44.8], [-92.8, 45.1], [-74.4, 77.2], [-43.9, 94.4], [-46.7, 96.1], [-45.3, 98.2], [-43.6, 100.5], [-44.8, 103.7], [-44.9, 106.9], [-43.9, 110.3], [-42.3, 112.9], [-39.0, 115.5], [-35.4, 116.6], [-31.7, 116.5]]

// ---------------------------------------------------------------------------
// Buildings behind the stands, along the outline.

const outside = (g: XY[], i: number): XY => { const a = g[i], b = g[(i + 1) % g.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), s = Math.sign(g.reduce((k, q, j) => { const r = g[(j + 1) % g.length]; return k + q[0] * r[1] - r[0] * q[1] }, 0)); return [(s * (b[1] - a[1])) / l, (-s * (b[0] - a[0])) / l] }
/** A block on a plan; the edges named in `ops` get real windows, given for the edge's length. */
function block(wall: Part, top: Part, g: XY[], z0: number, z1: number, par = 0, ops: Record<number, (L: number) => Op[]> = {}, cap?: Part) {
  const cut = Object.keys(ops).map(Number)
  mass(wall, top, g, z0, z1, { par, skip: cut, cap })
  for (const i of cut) { const a = g[i], b = g[(i + 1) % g.length]; facade(wall, a, b, outside(g, i), z0, z1 + par, ops[i](Math.hypot(b[0] - a[0], b[1] - a[1]))) }
}
/** Points of a building ring: I inside, K the step up to its roof, O the street wall; past t = 2 metres outward. */
type Out = { a: number, I: XY, K: XY, O: XY }
const outAcross = (q: Out, t: number): XY => { if (t < 1) return lerp2(q.I, q.K, t); if (t <= 2) return lerp2(q.K, q.O, t - 1); const l = Math.hypot(q.O[0] - q.K[0], q.O[1] - q.K[1]); return [q.O[0] + ((q.O[0] - q.K[0]) / l) * (t - 2), q.O[1] + ((q.O[1] - q.K[1]) / l) * (t - 2)] }

function buildings(p: P, detail: boolean, E: Ring<Sta>, W: Ring<Sta>) {
  const { seats, stone, trim, roof, win, red } = p
  const inner = (R: Ring<Sta>, a: number): XY => { const q = R.at(R.s(a), 21.4, 0); return [q[0], q[1]] }
  // South and west: 30 m roof, a grey band, three glazed storeys with sun blades, a stone foot; it widens to a terrace towards left field.
  const rows: [number, number, number][] = [[117, 0, 104.7], [120, 0, 104.7], [126, 0, 102.7], [132, 0, 101.5], [138, 0, 101.2], [144, 0, 101.2], [150, 0, 102], [156, 0, 103.3], [162, 0, 103.5], [168, 0, 103.8], [174, 0, 104], [180, 0, 104], [186, 0, 104], [192, 0, 103.5], [198, 0, 102.8], [204, 0, 101.3], [210, 0, 100], [216, 0, 99.3], [222, 0, 99.3], [228, 0, 99.6], [234, 0, 100.1], [240, 0, 101.2], [246, 0, 102.6], [252, 0, 104], [258, 97.4, 107.8], [264, 102.1, 112.7], [270, 106.3, 118.7], [276, 113.8, 126.4], [282, 124.2, 138.5]]
  const st: Out[] = rows.filter((_, i) => detail || i % 2 === 0 || i >= rows.length - 2).map(([a, k, o]) => { const I = inner(W, a), r = Math.hypot(I[0] - C[0], I[1] - C[1]); return { a, I, K: pol(a, Math.max(k, r + 0.8)), O: pol(a, o) } })
  st.push({ a: 287, I: inner(W, 287), K: [-129.6, 28.5], O: [-140.5, 29] }, { a: 291, I: [-107.5, 31.5], K: [-137, 44.8], O: [-149.8, 45.2] })
  const G = new Ring<Out>(st, outAcross, 0), end = G.st.length - 1
  const ledge = (go: Go, z: number, next: Part, on = true) => { if (!detail || !on) return; go(2, z, trim); go(2.45, z, trim); go(2.45, z - 0.28, trim); go(2, z - 0.28, next) }
  const front = (glass: boolean, base: Part) => (go: Go) => {
    go(0, 0, stone); go(0, 26.2, red); go(1, 26.2, stone); if (detail) { go(1, 30.8, trim); go(1.05, 30.8, stone); go(1.05, 30.2, trim); go(1.95, 30.2, stone); go(1.95, 30.8, trim) } else go(1, 30.4, trim)
    go(2, detail ? 30.8 : 30.4, glass ? roof : base); ledge(go, 25, glass ? win : base, glass); if (!detail && glass) go(2, 24.8, glass ? win : base)
    for (const z of [22.4, 20, 17.6, 15.2]) ledge(go, z, glass ? win : base, glass)
    go(2, 12.4, stone); if (detail) { go(2.3, 12.4, stone); go(2.3, 11.8, stone); go(2, 11.8, stone) } go(2, 0, stone)
  }
  const cuts: [number, boolean, Part][] = detail ? [[117, false, stone], [137.4, false, roof], [145.6, true, win], [177.5, false, stone], [216, true, win], [238.5, false, roof], [246.5, false, stone], [267.9, false, roof], [275.5, true, win], [285.2, false, stone]] : [[117, false, stone], [145.6, true, win], [177.5, false, stone], [216, true, win], [238.5, false, stone], [275.5, true, win], [285.2, false, stone]]
  cuts.forEach(([a, g, m], i) => round(G, sect(detail, front(g, m), 0), { s0: G.s(a), s1: i === cuts.length - 1 ? end : G.s(cuts[i + 1][0]), cap: stone, caps: [true, true] }))
  if (detail) {
    // posts between the panes, the name over them
    for (const [a0, a1] of [[145.6, 177.5], [216, 238.5], [275.5, 285.2]]) for (const s of G.even(2, G.s(a0) + 0.02, G.s(a1) - 0.02, 8.2)) { const w = G.inw(s); cuboid(trim, G.at(s, 2.05, 18.6), [[-w[1], w[0], 0], w, UP], [0.13, 0.16, 6.2], '-2+2') }
    const at = (a: number, z: number) => { const s = G.s(a), w = mul(G.inw(s), -1), r = unit(cross(UP, w)), c = G.at(s, 2, z); return (x: number, y: number, d: number): V3 => add(c, add(mul(r, x), add([0, 0, y], mul(w, d - 0.05)))) }
    ;[...'NATIONALS'].forEach((c, i) => word(red, c, 2.2, 0.46, 0.32, at(171.6 - i * 1.83, 26.9), 0.95, 0.3, false))
    for (const a of [153.4, 175.2]) { disc(red, at(a, 28), 1.6, 0.25, 4); curlyW(trim, at(a, 28), 0.72, 0.2, false) }
  }
  // the block and lift behind the press boxes, plant on the roof
  const slot = (f0: number, f1: number) => (L: number): Op => ({ u0: L * f0, u1: L * f1, z0: 9, z1: 37, depth: 0.8, back: win, bar: trim, v: 0, h: detail ? [12.5, 16, 19.5, 23, 26.5, 30, 33.5] : [], r: 0.09 })
  block(stone, trim, [pol(187.5, 91), pol(202.5, 91), pol(202.8, 104.8), pol(187.6, 105.2)], 0, 39.2, detail ? 0.6 : 0, { 2: L => [slot(0.33, 0.47)(L), slot(0.56, 0.68)(L)] })
  cuboid(roof, [...lerp2(pol(202.8, 104.8), pol(187.6, 105.2), 0.515), 21.7] as V3, [[Math.cos(0.265), -Math.sin(0.265), 0], [Math.sin(0.265), Math.cos(0.265), 0], UP], [1, 1.6, 21.7], '-2')
  block(stone, roof, [[-26, -110], [-20, -109.4], [-20, -105.6], [-26, -105.6]], 38, 43.4)
  // the floor under the light tower
  block(stone, red, [[-113.5, 31], [-99.4, 31], [-99.4, 44.6], [-113.5, 44.6]], 0, 26.1)
  // west terrace: two raised roofs, and the beams of the pergola over it
  block(stone, roof, [[-134.6, 34.6], [-114, 34.6], [-114, 44.4], [-134.6, 44.4]], 0, 24.6, detail ? 0.5 : 0)
  if (detail) for (let i = 0; i < 5; i++) { const y = 14 + i * 4.2, x0 = -118 - i * 2.4; bar(trim, [x0, y, 29.6], [-104.5, y, 29.6], 0.2, 0.3); for (const x of [x0 + 1, -105.5]) bar(trim, [x, y, 26.1], [x, y, 29.5], 0.16, 0.16, '-0+0') }

  // First base and right field: a stone base with tall windows, a shaded gallery, a storey of panels, 20 m.
  const as = [50, 56, 62, 68, 74, 80, 86, 92, 96], w: Out[] = [{ a: 40, I: [42.2, 136.8], K: [42.8, 137.2], O: [53.5, 143.2] }]
  for (const a of as.filter((_, i) => detail || i % 2 === 0)) { const I = inner(E, a), O = pol(a, rayHit(OUTLINE, C, dirOf(a)) - 0.05); w.push({ a, I, K: lerp2(I, O, 0.05), O }) }
  const H = new Ring<Out>(w, outAcross, 0), last = w.length - 1
  round(H, sect(detail, go => {
    go(0, 0, stone); if (detail) { go(0, 20.4, trim); go(1.03, 20.4, stone); go(1.03, 19.7, trim); go(1.96, 19.7, stone); go(1.96, 20.4, trim) } else go(0, 20, trim)
    go(2, detail ? 20.4 : 20, stone); go(2, 16, stone); go(1.86, 16, win); go(1.86, 13.5, stone); go(2.15, 13.5, stone); go(2.15, 12.9, stone); go(1.86, 12.9, stone); go(1.86, 0, stone)
  }, 0), { s0: 0, s1: last, cap: stone, caps: [true, true] })
  for (const [q, o] of [[w[0], w[1]], [w[last], w[last - 1]]]) { const d = unit([o.O[0] - q.O[0], o.O[1] - q.O[1], 0]), n = unit([q.K[0] - q.O[0], q.K[1] - q.O[1], 0]), c = add([q.O[0], q.O[1], 6.55], add(mul(d, 0.2), mul(n, 0.92))); cuboid(stone, c, [d, n, UP], [0.2, 0.92, 6.55], '-2') }
  for (let i = 0; i < last; i++) {
    const a = w[i].O, b = w[i + 1].O, L = Math.hypot(b[0] - a[0], b[1] - a[1]), o: XY = [(b[1] - a[1]) / -L, (b[0] - a[0]) / L], n = Math.max(1, Math.round(L / (detail ? 8.6 : 13))), pitch = L / n
    const out: XY = o[0] * (a[0] - C[0]) + o[1] * (a[1] - C[1]) > 0 ? o : [-o[0], -o[1]]
    facade(stone, a, b, out, 0, 13.2, Array.from({ length: n }, (_, k) => ({ u0: k * pitch + pitch * 0.17, u1: k * pitch + pitch * 0.83, z0: 4, z1: 11.6, depth: 0.7, back: win, bar: trim, v: detail ? 2 : 0, h: detail ? [6.6, 9.3] : [], r: 0.09 })))
    if (!detail) continue
    // panels in turn dark, pale and white; thin posts in the gallery
    const u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], O: V3 = [out[0], out[1], 0], q = (t: number, z: number, d: number): V3 => [a[0] + u[0] * t + out[0] * d, a[1] + u[1] * t + out[1] * d, z]
    for (let k = 0; k < n; k++) { const wide = k % 2 === (i % 2); cuboid(wide ? roof : win, q((k + 0.5) * pitch, 18, 0.05), [u, O, UP], [pitch * (wide ? 0.49 : 0.42), 0.09, 1.75], '-1'); cuboid(trim, q((k + 0.5) * pitch, 14.75, -0.35), [u, O, UP], [0.14, 0.14, 1.3], '-2+2') }
  }
  // its end blocks: the stair by the first-base gate, two boxes on the roof
  block(stone, trim, [[98.4, -32], [102.6, -21.2], [111.3, -21.9], [113, -14], [103, -9], [94.6, -30.4]], 0, 25, detail ? 0.5 : 0)
  block(roof, stone, [[87.2, 57], [98.6, 58.2], [92.6, 69.6], [83, 64]], 15, 24.3)
  block(roof, stone, [[76.6, 84.2], [83.4, 87.6], [80, 93.8], [73.2, 90]], 15, 24.6)

  // The first-base gate: the lower bowl and a terrace run through under the split in the upper decks, with a footbridge in front.
  const g: Sta[] = [E.st[E.st.length - 1], W.st[0]].map((q, i) => ({ ...q, W: lerp2(q.W, q.M, i ? 0 : 0) }))
  const Q = new Ring<Sta>(g, across, 0)
  round(Q, sect(detail, (go, rs) => {
    go(-30, 0, seats); go(-30, 1, roof); if (detail) { go(-29.6, 1, roof); go(-29.6, 0.4, roof) } rs(-29, 0.4, 1, 6.9, 8, seats); go(1, 6.9, roof); go(3, 6.9, win); go(3, 10.2, stone); go(-2, 10, trim)
    go(-2, 11.9, trim); go(-1.6, 11.9, trim); go(-1.6, 11.1, red); go(8, 11.1, win); go(8, 15.2, stone); go(7.6, 15.2, trim); go(7.6, 15.8, roof); go(21, 15.8, trim); go(21, 15.2, win); go(21, 0, stone)
  }, 0), { s0: 0, s1: 1, cap: stone, caps: [true, true] })
  const A = Q.at(0, 25.5, 0), B = Q.at(1, 25.5, 0), len = Math.hypot(B[0] - A[0], B[1] - A[1]), u: V3 = unit(sub(B, A)), out: V3 = mul(Q.inw(0.5), -1), O = unit(sub(out, mul(u, dot(out, u)))), T = (t: number, z: number, d = 0): V3 => add(A, add(mul(u, t), add(mul(O, d), [0, 0, z])))
  cuboid(red, T(len / 2, 13.2, -1), [u, O, UP], [len / 2 + 3, 1.6, 0.25]); cuboid(trim, T(len / 2, 10.1, -1), [u, O, UP], [len / 2 + 3, 1.4, 0.2])
  if (detail) {
    const n = 6; for (const d of [0.4, -2.3]) for (let i = 0; i < n; i++) { const a = mix(-2.6, len + 2.6, i / n), b = mix(-2.6, len + 2.6, (i + 1) / n), up = i % 2 === 0; bar(trim, T(a, up ? 13 : 10.2, d), T(b, up ? 10.2 : 13, d), 0.13, 0.15, '-0+0') }
    for (const d of [0.55, -2.45]) { bar(trim, T(-2.6, 14.3, d), T(len + 2.6, 14.3, d), 0.08, 0.08); for (let i = 0; i <= 5; i++) bar(trim, T(mix(-2.5, len + 2.5, i / 5), 13.3, d), T(mix(-2.5, len + 2.5, i / 5), 14.3, d), 0.07, 0.07, '-0+0') }
  }
  cuboid(red, T(len / 2, 9.1, 0.4), [u, O, UP], [7, 0.15, 0.8])
  if (detail) { const r = unit(cross(UP, O)); word(trim, 'NATIONALS PARK', 0.95, 0.2, 0.2, (x, y, d) => add(T(len / 2, 8.65, 0.5), add(mul(r, x), add([0, 0, y], mul(O, d)))), 0.95, 0.3, false) }

  // The parking deck beside the gate: open floors behind white parapets, a red terrace on top, a stair tower at its end.
  const D: XY[] = [[86.5, -43], [92.4, -42.4], [102.4, -50.4], [111.8, -55], [102, -64], [81.2, -81.3], [74, -71]]
  const zs = [8.9, 12.4, 16, 19.6, 23.2, 26.6], core = insetRing(D, detail ? 2.2 : 0.5)
  block(win, win, core, 0, 26.3)
  if (detail) zs.forEach((z, i) => { slab(i === zs.length - 1 ? roof : stone, stone, D, z - 1, z, i === zs.length - 1); ringWalls2(stone, D, z, z + 0.7) }); else for (const z of [8.9, 16, 23.2, 26.6]) slab(z > 26 ? roof : stone, stone, D, z - 1.6, z, z > 26)
  if (detail) for (const i of [2, 3, 4, 5]) { const a = D[i - 1], b = D[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 7.5)), o = outside(D, i - 1); for (let k = 0; k <= n; k++) { const t = Math.min(0.95, Math.max(0.05, k / n)); cuboid(trim, [mix(a[0], b[0], t) - o[0] * 0.4, mix(a[1], b[1], t) - o[1] * 0.4, 13], [[1, 0, 0], [0, 1, 0], UP], [0.25, 0.25, 13], '-2+2') } }
  mass(red, red, [[87.6, -43.6], [92.2, -43], [101, -50.2], [95.6, -56.2], [89.2, -52]], 26.2, 26.75)
  block(stone, trim, [[80.7, -81.8], [82, -83.8], [76.8, -88.5], [69.5, -82], [73.5, -76]], 0, 29, detail ? 0.5 : 0)
  // the low building at the bowl's foot
  block(stone, trim, [[71, -82.5], [73.1, -91.7], [66.3, -96.9], [59.2, -101.7], [51.4, -105.9], [43.4, -109.4], [39, -100.5], [50, -90]], 0, 12.3, detail ? 0.5 : 0)

  // The south wing on its triangle.
  const S: XY[] = [[-5.6, -112], [-6.7, -118.5], [-20.9, -175.4], [-56.3, -116], [-46.5, -110], [-42, -98], [-20, -101]]
  const ribbon = (...at: [number, number][]) => (L: number): Op[] => at.map(([f0, f1]) => ({ u0: L * f0, u1: L * f1, z0: 9.8, z1: 18.2, depth: 0.7, back: win, bar: trim, v: detail ? Math.max(1, Math.round((L * (f1 - f0)) / 5)) : 0, h: detail ? [12.6, 14, 15.4] : [], r: 0.09 }))
  block(stone, trim, S, 0, 20.2, detail ? 0.6 : 0, { 1: ribbon([0.05, 0.33], [0.44, 0.7]), 2: ribbon([0.2, 0.62], [0.7, 0.86]) })
  block(stone, trim, [[-60.9, -108.4], [-48.5, -108.4], [-46.2, -116.6], [-53.4, -121]], 0, 30, detail ? 0.5 : 0)
  block(stone, trim, [[-16.9, -160], [-21.2, -177], [-28.8, -164.2]], 0, 24.6, detail ? 0.4 : 0)
  // the white frame over its west edge
  const f0: XY[] = [[-52, -121], [-27.5, -163]], f1: XY[] = [[-46, -117.5], [-21, -160]], fr = (q: XY[], t: number, z: number): V3 => v3(lerp2(q[0], q[1], t), z)
  for (const q of [f0, f1]) bar(trim, fr(q, 0, 24.7), fr(q, 1, 24.7), 0.35, 0.35)
  for (let i = 0; i <= (detail ? 7 : 3); i++) { const t = mix(0.03, 0.97, i / (detail ? 7 : 3)); bar(trim, fr(f0, t, 24.7), fr(f1, t, 24.7), 0.3, 0.3, '-0+0'); for (const q of [f0, f1]) bar(trim, fr(q, t, 20), fr(q, t, 24.5), 0.25, 0.25, '-0+0') }
  if (detail) for (const [x, y, h] of [[-19, -122, 22.6], [-27, -134, 23.2], [-16, -138, 22.2]]) cuboid(roof, [x, y, (20.1 + h) / 2], [[0.95, 0.31, 0], [-0.31, 0.95, 0], UP], [2.6, 1.7, (h - 20.1) / 2], '-2')
}
/** Walls round a plan and a second ring 0.25 m inside: a parapet that is closed on top. */
function ringWalls2(p: Part, g: XY[], z0: number, z1: number) {
  const q = insetRing(g, 0.25)
  g.forEach((a, i) => { const j = (i + 1) % g.length, o = outside(g, i), O: V3 = [o[0], o[1], 0]; face(p, v3(a, z0), v3(g[j], z0), v3(g[j], z1), v3(a, z1), O); face(p, v3(q[i], z0), v3(q[j], z0), v3(q[j], z1), v3(q[i], z1), mul(O, -1)); face(p, v3(a, z1), v3(g[j], z1), v3(q[j], z1), v3(q[i], z1), UP) })
}
function slab(top: Part, wall: Part, g: XY[], z0: number, z1: number, _last: boolean) {
  mass(wall, top, g, z0, z1, { under: true })
}
/** A flat round plate on a wall, and the club's curly W, traced from the April 2023 photo of the scoreboard (px of a 4x crop, the ring's radius 1). */
type At = (x: number, y: number, d: number) => V3
function disc(p: Part, at: At, r: number, depth: number, n = 14) {
  const q = Array.from({ length: n }, (_, i): XY => [r * Math.cos((2 * Math.PI * i) / n), r * Math.sin((2 * Math.PI * i) / n)]), O = unit(sub(at(0, 0, 1), at(0, 0, 0)))
  q.forEach((a, i) => { const b = q[(i + 1) % n], m = sub(at(a[0] + b[0], a[1] + b[1], 0), at(0, 0, 0)); face(p, at(a[0], a[1], 0), at(b[0], b[1], 0), at(b[0], b[1], depth), at(a[0], a[1], depth), m); face(p, at(0, 0, depth), at(a[0], a[1], depth), at(b[0], b[1], depth), at(b[0], b[1], depth), O) })
}
function curlyW(p: Part, at: At, k: number, width: number, back: boolean, depth = 0.34) {
  const g = [[285, 790], [252, 725], [262, 640], [320, 582], [392, 572], [350, 640], [315, 800], [302, 960], [322, 1090], [370, 1160], [430, 1130], [482, 1060], [522, 920], [527, 760], [502, 650], [460, 612], [418, 680], [398, 820], [408, 960], [440, 1060], [500, 1125], [560, 1070], [600, 900], [612, 720], [590, 585], [535, 530]]
  strokes(p, [g.map(([x, y]): XY => [((x - 440) / 265) * k, ((845 - y) / 420) * k])], { width, depth, back, place: at })
}

// ---------------------------------------------------------------------------
// The outfield.

/** A stand between a front and a back line: [front, back, first row, last row]. */
type Bank = { a: number, W: XY, B: XY, z0: number, z1: number }
const bankAcross = (q: Bank, t: number): XY => lerp2(q.W, q.B, t)
type BankOpt = { n: number, seat: Part, foot?: number, tray?: number, rise?: number, front?: Part, pitch?: number, caps?: [boolean, boolean], split?: [Part, Part] }
function bank(p: P, detail: boolean, q: [XY, XY, number, number][], o: BankOpt) {
  const R = new Ring<Bank>(q.map(([W, B, z0, z1], a) => ({ a, W, B, z0, z1 })), bankAcross, 0), { stone, trim, roof, win } = p, h = o.rise ?? 0.8
  round(R, s => sect(detail, (go, rows) => {
    const i = Math.min(R.st.length - 2, Math.floor(s)), z0 = mix(R.st[i].z0, R.st[i + 1].z0, s - i), z1 = mix(R.st[i].z1, R.st[i + 1].z1, s - i)
    if (o.tray) { go(1, 0, stone); go(o.tray, 0, win); go(o.tray, z0 - 1.1, stone); go(0, z0 - 1.1, trim) } else go(0, o.foot ?? 0, o.front ?? p.seats)
    go(0, z0 + h, trim); if (detail) { go(0.025, z0 + h, trim); go(0.025, z0, roof) }
    if (o.split) { rows(0.06, z0, 0.45, mix(z0, z1, 0.45), 3, o.split[0]); rows(0.46, mix(z0, z1, 0.46), 0.95, z1, o.n - 3, o.split[1]) } else if (o.n) rows(0.06, z0, 0.95, z1, o.n, o.seat); else go(0.06, z0, o.seat)
    go(0.95, z1, roof); if (detail) { go(0.97, z1, trim); go(0.97, z1 + 0.9, trim) } go(1, detail ? z1 + 0.9 : z1, stone); if (!o.tray) go(1, 0, stone)
  }, 0)(), { s0: 0, s1: R.st.length - 1, cap: stone, aisle: detail && o.n ? roof : undefined, t: 0.5, pitch: o.pitch ?? 11, caps: o.caps ?? [true, true] })
  return R
}
/** A solid of revolution on a closed outline of [radius, height, colour of the face that follows]. */
function lathe(c: XY, n: number, g: [number, number, Part][]) {
  const P = (i: number, r: number, z: number): V3 => [c[0] + r * Math.cos((2 * Math.PI * i) / n), c[1] + r * Math.sin((2 * Math.PI * i) / n), z]
  g.slice(0, -1).forEach(([r, z, m], k) => { const [r1, z1] = g[k + 1]; for (let i = 0; i < n; i++) { const d = dirOf(90 - ((i + 0.5) * 360) / n); face(m, P(i, r, z), P(i + 1, r, z), P(i + 1, r1, z1), P(i, r1, z1), unit([d[0] * (z1 - z), d[1] * (z1 - z), r - r1])) } })
}

function outfield(p: P, detail: boolean) {
  const { seats, stone, trim, roof, win, red } = p
  const at = (a: number, r: number) => pol(a, r)
  // left field, from the end of the bowl to the visitors' bullpen
  bank(p, detail, [[at(295, 62.5), at(295, 97), 0.4, 6.8], [[-73.3, 33.5], [-90.5, 32.6], 1.8, 7.9], [[-71.8, 38], [-89.5, 48], 1.9, 7.9], [[-58.8, 60.3], [-80.5, 66.5], 1.9, 7.9], [[-52, 69], [-66, 80.5], 2, 7.9], [[-45, 76.5], [-51, 90.5], 2, 7.9]], { n: 6, seat: seats, pitch: 11 })
  // the bullpen: the fence in front, open ground behind it
  const F: XY[] = [[-55.3, 64], [-42, 71.4], [-30.6, 77.6]]
  for (let i = 0; i < 2; i++) { const a = F[i], b = F[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0]; cuboid(seats, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 1.3], [u, [-u[1], u[0], 0], UP], [L / 2 + 0.12, 0.15, 1.3], '-2') }
  // below the restaurant: seats, then tables; the front rows are red
  bank(p, detail, [[[-42, 83], [-42.4, 94], 4.6, 7.6], [[-31, 80.2], [-30, 93.5], 4.6, 7.6]], { n: 4, seat: seats })
  bank(p, detail, [[[-30.6, 79.9], [-29.6, 93.5], 2.7, 7.5], [[-20, 84.8], [-22.5, 101], 2.7, 7.6], [[-10.2, 89.4], [-16.8, 109.5], 2.7, 7.6]], { n: detail ? 7 : 5, seat: seats, split: [red, trim], pitch: 9 })
  // the batter's eye, a plain slope (green in truth)
  bank(p, detail, [[[-9.8, 89.6], [-16.4, 109.7], 2.7, 8], [[0, 92], [-11, 108.6], 2.7, 8], [[4, 96.4], [-1.2, 103.6], 2.9, 8], [[8.6, 99.4], [7.6, 101], 3, 8]], { n: 0, seat: win, rise: 0.4 })
  // the restaurant's drum and the terrace round it
  const L: XY = [-34.5, 105.5], n = detail ? 28 : 14
  lathe(L, n, [[0, 0, stone], [10.4, 0, stone], [10.4, 12.4, trim], [11.2, 12.4, trim], [11.2, 14.3, trim], [10.9, 14.3, trim], [10.9, 13.4, roof], [7.4, 13.4, win], [7.4, 17.2, roof], [10.6, 17.2, trim], [10.6, 17.7, detail ? win : red], [10.6, 19.7, trim], [10.6, 20.3, trim], [10.2, 20.3, roof], [0, 20.3, roof]])
  if (detail) for (let i = 0; i < 10; i++) { const d = dirOf(i * 36 + 12); bar(trim, [L[0] + d[0] * 9.7, L[1] + d[1] * 9.7, 13.3], [L[0] + d[0] * 9.7, L[1] + d[1] * 9.7, 17.3], 0.14, 0.14, '-0+0') }
  const shade = detail ? 0.5 : 0
  block(stone, roof, [[-43, 93.6], [-22.6, 100.8], [-20.5, 104.5], [-20.5, 113], [-30, 113.5], [-46, 101]], 0, 12.2, shade)
  // the terraces behind centre and right field
  block(stone, roof, [[-21, 101.2], [-16.6, 110.6], [-1, 104.8], [9, 101], [11.2, 104.8], [11.6, 110], [10, 115.5], [0.7, 118.4], [-4.7, 126.5], [-20.6, 117.6]], 0, 15.6, detail ? 0.9 : 0, {}, trim)
  const wing = (y: number): XY => [42.2 + ((136.8 - y) / 91.1) * 51.3 + 0.5, y]
  block(stone, roof, [[12.4, 104], [22.42, 99.42], [64.35, 81.05], [73.85, 69.15], [81.45, 60.05], wing(66), wing(135.6), [35.9, 127.2], [31.1, 119.5], [26.2, 121.7], [20.6, 107.8]], 0, 15.6, 0)
  // two pavilions on the terrace
  for (const [x, y] of [[33.5, 103], [57, 93]]) { const ax: [V3, V3, V3] = [[0.913, -0.408, 0], [0.408, 0.913, 0], UP]; cuboid(trim, [x, y, 19.6], ax, [5.2, 3.1, 0.25]); cuboid(win, [x, y, 17.5], ax, [4, 2, 1.95], '-2+2') }
  // right field: a low stand, and a deck of its own over the back of it
  const lo: [XY, XY, number, number][] = [[[12, 83], [19.75, 93.6], 3.2, 4.9], [[59.4, 63.6], [61.5, 75.1], 3.3, 5], [[64.6, 56.4], [68.25, 64.6], 3.4, 5], [[70.4, 45.8], [74.5, 55.4], 3.5, 5]]
  bank(p, detail, lo, { n: 4, seat: seats })
  bank(p, detail, [[[17, 87.7], [22.5, 99.6], 11.2, 15.1], [[58.5, 69], [64.5, 81.2], 11.2, 15.1], [[62.5, 60], [74, 69.3], 11.2, 15.1], [[67.5, 50.6], [81.6, 60.2], 11.2, 15.1]], { n: 5, seat: seats, tray: 0.42 })
  // poles, and the light tower at the end of the third-base stand
  for (const [x, y] of [[-73.3, 33.5], [75.2, 37.6]]) cuboid(trim, [x, y, 10], [[1, 0, 0], [0, 1, 0], UP], detail ? [0.16, 0.16, 10] : [0.3, 0.3, 10], '-2')
  const X = -101.4
  for (const y of [31, 37, 43]) { bar(trim, [X, y, 26], [X, y, 47.6], detail ? 0.28 : 0.4, 0.28, '-0'); if (detail) bar(trim, [X - 4, y, 26], [X, y, 40], 0.2, 0.2, '+0') }
  if (detail) for (const [a, b] of [[31, 37], [43, 37]]) for (const z of [27, 33.5]) bar(trim, [X, a, z], [X, b, z + 6], 0.16, 0.16, '-0+0')
  lampBoard(p, detail, (u, z, d) => [X + d, 37 + u, z], 7.4, 40.4, 47.8)
}
/** A bank of lamps on a frame: rows of boxes between two rails; `at` is centred, d towards the field. */
function lampBoard(p: P, detail: boolean, at: At, half: number, z0: number, z1: number) {
  const { trim, lamp } = p, ax: [V3, V3, V3] = [unit(sub(at(1, 0, 0), at(0, 0, 0))), unit(sub(at(0, 0, 1), at(0, 0, 0))), UP]
  if (!detail) { cuboid(trim, at(0, (z0 + z1) / 2, 0.75), ax, [half, 0.35, (z1 - z0) / 2], '', { key: '+1', part: lamp }); return }
  for (const z of [z0, z1]) cuboid(trim, at(0, z, 0.35), ax, [half, 0.2, 0.2])
  for (const u of [-half + 0.2, half - 0.2]) cuboid(trim, at(u, (z0 + z1) / 2, 0.35), ax, [0.2, 0.2, (z1 - z0) / 2], '-2+2')
  const rows = Math.round((z1 - z0) / 1.45), cols = Math.round(half / 1.6)
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cuboid(trim, at(((c + 0.5) / cols - 0.5) * (2 * half - 1.2), z0 + ((r + 0.5) / rows) * (z1 - z0), 0.8), ax, [(half - 0.6) / cols - 0.18, 0.3, 0.42], '', { key: '+1', part: lamp })
}

/** The narrow block letters on the scoreboard, one unit wide and high. */
const BLOCK: Record<string, XY[][]> = {
  N: [[[0, 0], [0, 1], [1, 0], [1, 1]]], A: [[[0, 0], [0, 0.9], [0.3, 1], [0.7, 1], [1, 0.9], [1, 0]], [[0, 0.32], [1, 0.32]]], T: [[[-0.1, 1], [1.1, 1]], [[0.5, 1], [0.5, 0]]], I: [[[0, 0], [0, 1]]],
  O: [[[0.3, 0], [0, 0.1], [0, 0.9], [0.3, 1], [0.7, 1], [1, 0.9], [1, 0.1], [0.7, 0], [0.3, 0]]], L: [[[0, 1], [0, 0], [1, 0]]], S: [[[1, 0.8], [1, 0.9], [0.7, 1], [0.3, 1], [0, 0.9], [0, 0.66], [0.25, 0.54], [0.75, 0.46], [1, 0.34], [1, 0.1], [0.7, 0], [0.3, 0], [0, 0.1], [0, 0.22]]],
}
/** The scoreboard: positions along it in metres from its left end, heights from the July 2019 photo and the lidar. */
function board(p: P, detail: boolean) {
  const { seats, trim, roof, win, red } = p, A: XY = [10, 103.3], B: XY = [65.8, 78.3], L = Math.hypot(55.8, 25), u: V3 = [55.8 / L, -25 / L, 0], O: V3 = [-25 / L, -55.8 / L, 0]
  const T = (t: number, z: number, d = 0): V3 => [A[0] + u[0] * t + O[0] * d, A[1] + u[1] * t + O[1] * d, z], ax: [V3, V3, V3] = [u, O, UP]
  void B
  const plate = (m: Part, t0: number, t1: number, z0: number, z1: number, d: number, thick: number, skip = '') => cuboid(m, T((t0 + t1) / 2, (z0 + z1) / 2, d), ax, [(t1 - t0) / 2, thick, (z1 - z0) / 2], skip)
  // frame: legs from the terrace, the back structure
  for (const t of detail ? [2.2, 10.8, 19, 28.8, 37.5, 45.9, 55.6] : [2.2, 19, 37.5, 55.6]) { plate(trim, t - 0.35, t + 0.35, 0, t < 12 ? 47.6 : 38, -1.1, 0.35, '-2'); if (detail) { bar(trim, T(t, 15.5, -5), T(t, 30, -1.2), 0.22, 0.25, '+0'); bar(trim, T(t, 22, -3.4), T(t, 20.4, -1.1), 0.15, 0.15, '-0+0') } }
  plate(trim, 28.45, 29.15, 38, 47.6, -1.1, 0.35)
  // screen, side panels (left blank), the panel under the lamps
  plate(trim, 11.9, 45.8, 19.4, 35.4, 0, 0.75); plate(seats, 12.4, 45.3, 19.9, 35, 0.76, 0.12, '-1')
  for (const [t0, t1, z0, z1] of [[1.4, 11.3, 19.5, 28.6], [1.4, 11.3, 29.3, 38.3], [46.4, 56.2, 19.5, 28.6], [46.4, 56.2, 29.3, 38], [16.8, 28.2, 38.9, 42.2], [1.5, 11.4, 10.6, 17]]) { plate(trim, t0, t1, z0, z1, 0, 0.5); if (detail) plate(roof, t0 + 0.35, t1 - 0.35, z0 + 0.35, z1 - 0.35, 0.51, 0.1, '-1') }
  // the red strip with the name
  plate(red, 12.1, 45.6, 35.5, 38.5, 0.3, 0.7)
  if (detail) word(trim, 'NATIONALS PARK', 1.75, 0.4, 0.3, (x, y, d) => T(28.85 + x, 36.1 + y, 0.95 + d), 1.15, 0.62, false)
  lampBoard(p, detail, (x, z, d) => T(15.4 + x, z, d - 0.6), 13.6, 41.9 + (detail ? 0.6 : 0.6), 47.4)
  // NATIONALS, standing on an arched truss
  const arch = (t: number, z: number, h: number) => z + h * (1 - ((t - 43) / 13.5) ** 2), n = detail ? 10 : 4
  chain(trim, Array.from({ length: n + 1 }, (_, i) => { const t = mix(29.6, 56.4, i / n); return T(t, arch(t, 37.4, 3.7), -0.4) }), O, 0.25, 0.25)
  if (detail) {
    for (let i = 0; i < 8; i++) { const a = 31.6 + i * 2.95, b = a + 2.95, up = i % 2 === 0, z = (t: number) => arch(t, 37.4, 3.7); bar(trim, T(up ? a : b, 38.1, -0.4), T(up ? b : a, z(up ? b : a), -0.4), 0.16, 0.2, '-0+0') }
    let x0 = 34
    for (const c of 'NATIONALS') { const w = c === 'I' ? 0 : 1.2, k = (x0 + w / 2 - 42.85) / 8.85, z0 = 41.7 - 1.1 * k * k, z1 = 45.3 + 0.8 * k * k, a = x0; strokes(red, BLOCK[c].map(q => q.map(([x, y]): XY => [a + x * w, z0 + y * (z1 - z0)])), { width: 0.52, depth: 0.6, back: true, place: (x, y, d) => T(x, y, d - 0.3) }); x0 += w + 0.52 + 0.33 }
  } else for (const [a, b, z0, z1] of [[34, 39.8, 41, 46], [40, 46, 41.6, 45.6], [46.2, 52, 41, 46]]) plate(red, a, b, z0, z1, 0, 0.3)
  // the W in its ring of twelve stars, on a tower
  const c = 62, zc = 34.1, W: At = (x, y, d) => T(c + x, zc + y, d)
  for (const t of detail ? [59.4, 64.2] : [61.8]) plate(trim, t - 0.3, t + 0.3, 0, detail ? 37 : 34, -1, 0.35, '-2')
  if (detail) {
    for (const z of [22, 26.5, 31.2, 36.7]) plate(trim, 56, 64.5, z - 0.22, z + 0.22, -1, 0.25)
    chain(seats, Array.from({ length: 25 }, (_, i) => W(4.1 * Math.cos((Math.PI * i) / 12), 4.1 * Math.sin((Math.PI * i) / 12), 0)), O, 0.16, 0.2)
    curlyW(red, W, 3.4, 0.62, true, 0.5)
    for (let i = 0; i < 12; i++) { const a = (Math.PI * i) / 6 + 0.1; star(red, (x, y, d) => W(5.15 * Math.cos(a) + x, 5.15 * Math.sin(a) + y, d - 0.16), 0.78, 0.3); bar(trim, W(4.2 * Math.cos(a), 4.2 * Math.sin(a), 0), W(4.75 * Math.cos(a), 4.75 * Math.sin(a), 0), 0.07, 0.07, '-0+0') }
  } else { disc(red, (x, y, d) => W(x, y, d - 0.3), 4.6, 0.6, 12); disc(red, (x, y, d) => W(-x, y, -d - 0.3 + 0), 4.6, 0.02, 12) }
}
function star(p: Part, at: At, r: number, depth: number) {
  const g = Array.from({ length: 10 }, (_, i): XY => { const a = Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? r * 0.42 : r; return [k * Math.cos(a), k * Math.sin(a)] }), O = unit(sub(at(0, 0, 1), at(0, 0, 0)))
  g.forEach((a, i) => { const b = g[(i + 1) % 10]; face(p, at(a[0], a[1], 0), at(b[0], b[1], 0), at(b[0], b[1], depth), at(a[0], a[1], depth), sub(at(a[0] + b[0], a[1] + b[1], 0), at(0, 0, 0))); for (const [d, m] of [[0, -1], [depth, 1]]) p.tri(...(m > 0 ? [at(0, 0, d), at(a[0], a[1], d), at(b[0], b[1], d)] : [at(0, 0, d), at(b[0], b[1], d), at(a[0], a[1], d)]) as [V3, V3, V3]) })
  void O
}

// ---------------------------------------------------------------------------
const EXTRAS = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 30, osm: 'relation/1066168', height: 48 }

function build(detail: boolean) {
  const p: P = { seats: new Part(), stone: new Part(), trim: new Part(), roof: new Part(), win: new Part(), lamp: new Part(), red: new Part() }
  const { E, W } = bowl(p, detail)
  buildings(p, detail, E, W)
  outfield(p, detail)
  board(p, detail)
  if (!detail) p.stone.take(p.trim) // the low model's six materials: the two pale tones share one
  return [
    { part: p.seats, material: finish('nationals-navy', 0x4c5b7d) },
    { part: p.stone, material: PALETTE.stone },
    { part: p.trim, material: PALETTE.trim },
    { part: p.roof, material: PALETTE.roof },
    { part: p.win, material: PALETTE.window },
    { part: p.lamp, material: FLOODLIGHT },
    { part: p.red, material: finish('nationals-red', 0xb4544f) },
  ]
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail), n = parts.reduce((s, q) => s + q.part.triangles, 0)
  console.log(parts.map(q => `${q.material.name} ${q.part.triangles}`).join(', '))
  const glb = writeGlb('Nationals Park', parts, EXTRAS)
  const [tris, bytes] = detail ? [40000, 1.5e6] : [6000, 250000]
  if (!process.env.OVER && (n > tris || glb.length > bytes)) throw new Error(`over budget: ${n} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/dc-nationals-park${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${n} triangles, ${glb.length} bytes`)
}
