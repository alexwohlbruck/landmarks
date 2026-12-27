/**
 * Soldier Field (1410 Special Olympics Drive, 1924, Holabird & Roche;
 * rebuilt inside its colonnades 2003, Wood + Zapata and Lohan Caprile
 * Goettsch), Chicago — original procedural geometry, CC0-1.0.
 * bun generators/chi-soldier-field.ts   writes the low and the detail GLB
 *
 * Map frame: x east, y north, z up, metres, turned by the catalog bearing
 * 357; the anchor is the centre of the field (OSM way/172686057), y = 0 the
 * field. The drawn ground stands near 3 m on the east, south and west and
 * climbs to 6.7-8.4 m along the west side of the north promenade.
 *
 * What makes it Soldier Field: a glass-walled bowl set down inside, and
 * leaning out over, a limestone stadium of 1924. One steep west deck with
 * cut-off ends hangs over the west colonnade; a glass crescent of suites runs
 * from the south-west corner round the south and east to the north-east;
 * the north stand is bare and open to the sky; one Doric colonnade between
 * two red-roofed pavilions stands on each long side.
 *
 * Plan and heights: measured, USGS lidar USGS_LPC_IL_4County_Cook_2017 on a
 * 0.5 m grid, read in polar form each 7.5 degrees (the tables below), with
 * the USGS NAIP orthophoto for aisles, cuts and the promenade.
 *   west deck top row 37-40 m, rim 42-46.8 m; crescent roof 33.6-43.4 m;
 *   north stand's back 28-30 m; promenade 16.4 m; colonnade floor 17 m, roof
 *   31 m; pavilion ridge 33.2 m. The old building is turned 1.23 degrees
 *   from the bowl; its pavilions' axes lie 47.25 m either side of its middle.
 * Read from photos, not measured: storey heights of the glass, the undersides
 * of the decks (lidar does not see them), windows, doors, columns' profile.
 *
 * Columns: 22 in the east outer row, counted in "Soldier Field (51247881374)"
 * (12 June 2021), 3.617 m apart. West: 20 of the outer row can be counted in
 * "20210220 Soldier from NEMA" (20 Feb 2021); the outermost ones are hidden
 * by the pavilions' fronts, so 22 there is inferred from the same length
 * and window axes. The second row is seen in "MLS All-Star (35537985414)"
 * (2 Aug 2017), its count taken from the first. The low draws the outer row.
 *
 * Lettering, south wall between two piers with stone bowls, facing south:
 * SOLDIER FIELD / DEDICATED TO THE MEN AND WOMEN / OF THE ARMED SERVICES,
 * legible in "Soldier Field, Lake Shore Drive, Chicago, IL; November 2023
 * (54216749188) (2)" (4 Nov 2023), with the five bronze medallions, drawn as
 * blank discs. No other lettering is drawn: the name on the east suites'
 * fascia (21 Dec 2021) stands in an advert strip, the piers' LED boards and
 * the video boards show changing pictures (boards left blank), and letters
 * painted on the field are left out.
 * Seats: navy throughout; no lettering or pattern was seen in the empty
 * stands of 2 July 2022 (both views), 26 June 2020 and 17 May 2014, nor in
 * the orthophoto. One drawn step stands for about three real rows.
 *
 * Evidence (Wikimedia Commons, dates as given there):
 * - "Soldier Field W 2022.jpg", "Soldier Field S.jpg", Sea Cow, CC BY-SA
 *   4.0, 2 July 2022: whole bowl from above, empty stands, aisles, portals,
 *   boards, light racks, doorways of the long north walls on the east.
 * - "20210220 Soldier from NEMA.jpg", TonyTheTiger, CC BY-SA 4.0: west side
 *   entire, colonnade under the deck, pavilion doors, north-west walls.
 * - "Soldier Field (51247881374).jpg", Joe Passe, CC BY-SA 2.0: east side.
 * - "Soldier Field on June 26, 2020.jpg", Moses8910, CC BY-SA 4.0: south
 *   wall's first bay east of the gate, south stand.
 * - "Soldier Field, Chicago, Illinois (14207354361).jpg" and "Soldier Field
 *   and the Field Museum, Chicago, Illinois (14208210352).jpg", Ken Lund,
 *   CC BY-SA 2.0, 17 May 2014: south and east walls (partly behind trees).
 * - "Soldier Field west colonnade ... (54285543867).jpg", "... east colonnade
 *   ... (54286428756).jpg", Nairn McWilliams, CC BY-SA 2.0, 27 Sep 2024.
 * - the sign, as above, Warren LeMay, CC BY-SA 2.0, 4 Nov 2023.
 * - "Soldier Field (51762250554).jpg", Ryan Dickey, CC BY 2.0, 21 Dec 2021;
 *   "MLS All-Star (35537985414).jpg", Cole Camplese, CC BY 2.0: inside.
 * - night: Michel Curi, CC BY 2.0, 10 Aug 2014: the colonnades are floodlit
 *   and the glass is mostly dark, with single lit storeys (not drawn).
 * - OpenStreetMap (ODbL): anchor, names, footprints.
 * LOOK-ONLY, shaped nothing: "2010-02-19 3000x2000 chicago soldier
 * field.jpg", J. Crocker.
 *
 * Estimated or drawn without a photo: the west half of the south wall's
 * windows and doors (drawn like the east half); the doors of the north-west
 * pavilion; the profile of the planted bank; the plain retaining wall that
 * closes the promenade to the north (the park is level with it there, the
 * map's ground lies lower); the ends of the trench behind the old rows.
 * Left out: the ramp at the north-west, the loading dock at the north-east,
 * lamp posts, fences, trees, adverts.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'
import { Pen, strokes } from './lettering'
import { add, box, dot, earclip, mix, mul, post, quad, tri, unit, word } from './la-dodger-stadium'

type XY = [number, number]
type Mat = 'stone' | 'seats' | 'glass' | 'lamp' | 'steel' | 'tile' | 'grass'
type P = Record<Mat, Part>
type Fn = (th: number) => number
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1], RAD = Math.PI / 180
const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]

// ---------------------------------------------------------------------------
// The 2003 bowl in polar form about the anchor: every ring is a table of radii
// (or heights) read from the lidar each 7.5 degrees, th = 0 east, 90 north.

/** Smooth interpolation of a table that starts at `a0` and steps 7.5 degrees; clamped at its ends unless it is a full circle. */
function table(a0: number, v: number[]): Fn {
  const full = v.length === 48
  const get = (i: number) => full ? v[((i % 48) + 48) % 48] : v[Math.max(0, Math.min(v.length - 1, i))]
  return th => {
    const x = (th - a0) / 7.5, i = Math.floor(x), t = x - i
    if (!full && x <= 0) return v[0]
    if (!full && x >= v.length - 1) return v[v.length - 1]
    const [p, a, b, q] = [get(i - 1), get(i), get(i + 1), get(i + 2)]
    return 0.5 * (2 * a + (b - p) * t + (2 * p - 5 * a + 4 * b - q) * t * t + (3 * a - p - 3 * b + q) * t * t * t)
  }
}
const pol = (th: number, r: number, z: number): V3 => [Math.cos(th * RAD) * r, Math.sin(th * RAD) * r, z]
const steps = (a: number, b: number, d: number) => { const n = Math.max(1, Math.round((b - a) / d)); return Array.from({ length: n + 1 }, (_, i) => mix(a, b, i / n)) }

// lower bowl: front row, back row
const R_FIELD = table(-90, [67, 67, 68.6, 68.6, 66, 61.5, 56.3, 51, 47.2, 45.3, 43.6, 43, 42.8, 42.5, 43.2, 45, 47.3, 49.7, 53.6, 59, 64.5, 66.5, 66, 65.5, 65.5, 65.5, 65.5, 66, 65, 59.5, 53.4, 48, 45.4, 43.3, 41.6, 40.8, 39.6, 39.8, 41.4, 43.4, 45.3, 47.5, 51.6, 57.5, 64.5, 69.5, 69, 67.5])
const R_BACK = table(-90, [83, 83.4, 86, 86.6, 86, 80, 68, 61.3, 57.3, 55, 53.2, 51.6, 51.2, 51.6, 53, 54.8, 56.6, 59.6, 65.4, 74.5, 84, 84.4, 83, 82.2, 81.4, 81.6, 82.6, 83.2, 82, 75.6, 67.2, 62.8, 59, 55.6, 53.2, 52.8, 52.6, 52.8, 53, 55, 57.2, 61, 66.8, 73, 82, 86, 85, 83.8])
const zBack: Fn = th => 2.3 + (R_BACK(th) - R_FIELD(th)) * 0.225
// east stand: upper deck's front, inner glass face (also over both ends)
const R_EAST = table(-60, [92, 83.5, 75.4, 69.4, 64.9, 61.4, 59, 57.6, 57.3, 57.6, 59, 61, 63.6, 67, 71.6, 79, 88])
const R_GLASS = table(-112.5, [118, 115, 113.2, 113.2, 113.6, 114.6, 112.6, 106.4, 97.4, 89, 81.6, 77, 73, 70.8, 68.8, 67.4, 68.8, 69.6, 71.4, 75, 79.4, 85.4, 93.4, 102.6, 108.6, 111.4, 116.6, 122])
const R_ROOF = table(-112.5, [122, 121.4, 123.4, 125, 126.8, 128, 126.4, 122, 114.4, 104.8, 97.5, 92.4, 88.6, 85.4, 84, 82.8, 83.2, 84.8, 87, 90.4, 94.8, 101, 110, 116.2, 120.2, 122.8, 125, 127])
const Z_ROOF = table(-112.5, [33.6, 34, 34.6, 35.9, 37.2, 38.4, 39.4, 40.4, 41.3, 42, 42.4, 42.7, 42.9, 43.1, 43.3, 43.4, 43.2, 43, 42.7, 42.4, 42.1, 41.8, 41.2, 40.5, 39.8, 38.4, 36.9, 35.4])
// west deck: front, foot of the upper rows, top row, outer edge of the rim, heights of the top row and the rim
const R_WEST = table(105, [90, 84, 78, 75, 67.3, 63, 59, 55.4, 53.4, 53, 53, 53, 53.4, 55, 57.3, 61.2, 67.2, 73, 77, 82, 88])
const R_MID = table(105, [112, 104.5, 97, 90.5, 84, 78.6, 74, 70.6, 68.4, 67.6, 67, 67, 68.4, 70.4, 73.6, 78, 84, 90, 96, 103, 110])
const R_TOP = table(105, [131, 125.5, 120.4, 115, 109, 104, 99, 94.6, 91, 88.8, 88.3, 88.6, 90.6, 93.4, 97.4, 102.6, 108.6, 115, 121.6, 126.5, 132])
const R_RIM = table(105, [137, 131.6, 128.4, 125.2, 121, 116, 111.6, 107.2, 103.4, 101.6, 101, 101.2, 102.6, 105.6, 110, 115.4, 121, 126.6, 131, 133, 138])
const Z_TOP = table(105, [40, 39.8, 39, 38.4, 37.8, 38, 38.2, 38.1, 37.6, 37.1, 37.1, 37, 37.4, 37.4, 37.7, 37.7, 37.6, 37.6, 38.5, 39.6, 40])
const Z_RIM = table(105, [42, 42.6, 44, 44.6, 45.2, 45.6, 46.1, 46.4, 46.6, 46.7, 46.7, 46.7, 46.8, 46.6, 46.4, 46, 45.4, 45, 44.6, 42.6, 42])
/** The deck's underside, and the wall under it, at the fraction f from its front to its rim. */
const rSoffit = (th: number, f: number) => mix(R_WEST(th), R_RIM(th) - 0.8, f)
const zSoffit = (th: number, f: number) => {
  // in two straight lines, the inner one kept under the walk between the tiers
  const zr = Z_RIM(th) - 5.4, zk = Math.min(mix(12.6, zr, 0.62), 12.6 + (7.65 * 0.62 * (R_RIM(th) - 0.8 - R_WEST(th))) / (R_MID(th) - R_WEST(th)))
  return f < 0.62 ? mix(12.6, zk, f / 0.62) : mix(zk, zr, (f - 0.62) / 0.38)
}

/** Where the crescent's underside meets the back of the stands: 4 m behind the glass, less where the rows there lie lower. */
const R_COURT: Fn = th => th > -72 && th < -48 ? Math.min(R_GLASS(th) + 0.45, Math.max(R_GLASS(th) - 4, R_BACK(th) + 20.4)) : R_GLASS(th) - 4

const DECK = 16.4

// ---------------------------------------------------------------------------
// Faces cut by vertical planes: `Cut` keeps what lies left of a line in plan.

type Cut = [XY, XY]
type Vx = { p: V3, n?: V3 }
function clip(q: Vx[], [a, b]: Cut): Vx[] {
  const d = (v: Vx) => (b[0] - a[0]) * (v.p[1] - a[1]) - (b[1] - a[1]) * (v.p[0] - a[0]), out: Vx[] = []
  q.forEach((v, i) => {
    const w = q[(i + 1) % q.length], dv = d(v), dw = d(w)
    if (dv >= -1e-9) out.push(v)
    if ((dv > 1e-9 && dw < -1e-9) || (dv < -1e-9 && dw > 1e-9)) {
      const t = dv / (dv - dw), m = (x: V3, y: V3): V3 => [mix(x[0], y[0], t), mix(x[1], y[1], t), mix(x[2], y[2], t)]
      out.push({ p: m(v.p, w.p), n: v.n && w.n && unit(m(v.n, w.n)) })
    }
  })
  return out
}
function face(part: Part, q: Vx[], hint: V3, cuts: Cut[] = []) {
  // a cut only works on its own half of the bowl; its line runs on across the other
  const half = q.reduce((t, v) => t + v.p[1], 0)
  for (const c of cuts) { if (q.length < 3) return; if (half * (c[0][1] + c[1][1]) > 0) q = clip(q, c) }
  for (let i = 1; i + 1 < q.length; i++) {
    const [a, b, c] = [q[0], q[i], q[i + 1]], n = cross(sub(b.p, a.p), sub(c.p, a.p))
    if (Math.hypot(...n) < 1e-5) continue
    if (a.n && b.n && c.n) part.tri(a.p, b.p, c.p, undefined, undefined, undefined, [a.n, b.n, c.n])
    else tri(part, a.p, b.p, c.p, hint)
  }
}
/** A smooth band between two rows of points; `hint(i)` says which way it looks. */
function band(part: Part, A: V3[], B: V3[], hint: (i: number) => V3, cuts: Cut[] = [], smooth = true) {
  const N = A.map((a, i) => {
    const t = add(sub(A[Math.min(A.length - 1, i + 1)], A[Math.max(0, i - 1)]), sub(B[Math.min(B.length - 1, i + 1)], B[Math.max(0, i - 1)]))
    const n = unit(cross(t, sub(B[i], a)))
    return dot(n, hint(i)) < 0 ? mul(n, -1) : n
  })
  for (let i = 0; i + 1 < A.length; i++) {
    const s = smooth && Math.hypot(...sub(A[i], B[i])) > 1e-3 && Math.hypot(...sub(A[i + 1], B[i + 1])) > 1e-3
    face(part, [{ p: A[i], n: s ? N[i] : undefined }, { p: A[i + 1], n: s ? N[i + 1] : undefined }, { p: B[i + 1], n: s ? N[i + 1] : undefined }, { p: B[i], n: s ? N[i] : undefined }], add(hint(i), hint(i + 1)), cuts)
  }
}
type RZ = [Fn, Fn]
const ring = (ths: number[], [r, z]: RZ) => ths.map(t => pol(t, r(t), z(t)))
const outw = (ths: number[], s = 1) => (i: number): V3 => [Math.cos(ths[i] * RAD) * s, Math.sin(ths[i] * RAD) * s, 0]
const K = (v: number): Fn => () => v
const plus = (f: Fn, d: number): Fn => t => f(t) + d

// ---------------------------------------------------------------------------
// Stands

/** One tier: `at(th, u)` gives radius and height of row line u = 0..n. */
type Tier = { at: (th: number, u: number) => [number, number], n: number, max?: Fn }
function rows(p: P, ths: number[], t: Tier, cuts: Cut[], detail: boolean, low = 1) {
  const lim = (i: number): Cut[] => {
    if (!t.max) return cuts
    const a = pol(ths[i], t.max(ths[i]), 0), b = pol(ths[i + 1], t.max(ths[i + 1]), 0)
    return [...cuts, [[a[0], a[1]], [b[0], b[1]]]]
  }
  for (let i = 0; i + 1 < ths.length; i++) {
    const [a, b] = [ths[i], ths[i + 1]], m = (a + b) / 2, inn: V3 = [-Math.cos(m * RAD), -Math.sin(m * RAD), 0], c = lim(i)
    const put = (u0: number, z0: number, u1: number, z1: number) => {
      const N = (th: number): V3 | undefined => !detail ? undefined : u1 > u0 ? UP : [-Math.cos(th * RAD), -Math.sin(th * RAD), 0]
      const q = [[a, u0, z0], [b, u0, z0], [b, u1, z1], [a, u1, z1]].map(([th, u, z]) => ({ p: pol(th, t.at(th, u)[0], t.at(th, z)[1]), n: N(th) }))
      face(p.seats, q, add(inn, UP), c)
    }
    if (!detail) { for (let u = 0; u < low; u++) put((u * t.n) / low, (u * t.n) / low, ((u + 1) * t.n) / low, ((u + 1) * t.n) / low); continue }
    for (let u = 0; u < t.n; u++) { put(u, u, u + 1, u); put(u + 1, u, u + 1, u + 1) }
  }
}
/** Height of a tier's row line at a point in plan. */
function noseAt(t: Tier, x: number, y: number) {
  let th = Math.atan2(y, x) / RAD
  if (th < -115) th += 360
  const lo = t.at(th, 0)[0], r = Math.hypot(x, y)
  let a = 0, b = t.n
  if (r <= lo) return t.at(th, 0)[1]
  for (let k = 0; k < 24; k++) { const m = (a + b) / 2; if (t.at(th, m)[0] < r) a = m; else b = m }
  return t.at(th, (a + b) / 2)[1]
}
/** An aisle: a pale strip on the row edges from a to b. */
function aisle(p: P, t: Tier, a: XY, b: XY, n = 4, w = 0.62) {
  const za = noseAt(t, ...a), zb = noseAt(t, ...b)
  if ([0.25, 0.5, 0.75].every(f => Math.abs(noseAt(t, mix(a[0], b[0], f), mix(a[1], b[1], f)) - mix(za, zb, f)) < 0.08)) n = 1
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], s: V3 = [-d[1], d[0], 0]
  const pts = Array.from({ length: n + 1 }, (_, i): V3 => { const x = mix(a[0], b[0], i / n), y = mix(a[1], b[1], i / n); return [x, y, noseAt(t, x, y) + 0.2] })
  const E = (q: V3, k: number, dz = 0): V3 => [q[0] + s[0] * k * w, q[1] + s[1] * k * w, q[2] + dz]
  for (let i = 0; i < n; i++) {
    const [q, r] = [pts[i], pts[i + 1]]
    quad(p.stone, E(q, -1), E(r, -1), E(r, 1), E(q, 1), UP)
    for (const k of [-1, 1]) quad(p.stone, E(q, k, -1.4), E(r, k, -1.4), E(r, k), E(q, k), mul(s, k))
  }
  for (const [q, k] of [[pts[0], -1], [pts[n], 1]] as [V3, number][]) quad(p.stone, E(q, -1, -1.4), E(q, 1, -1.4), E(q, 1), E(q, -1), mul(d, k))
}
/** A portal in the rows: concrete cheeks and lintel round a dark opening that looks down to the field. */
function portal(p: P, t: Tier, c: XY, dir: XY, w = 1.7, h = 2.5, depth = 3.4) {
  const d = unit([dir[0], dir[1], 0]), s: V3 = [-d[1], d[0], 0], z = noseAt(t, c[0], c[1])
  const at = (k: number, e: number, dz: number): V3 => [c[0] + d[0] * k + s[0] * e, c[1] + d[1] * k + s[1] * e, z + dz]
  for (const e of [-1, 1]) box(p.stone, at(depth / 2, e * (w + 0.2), h / 2 - 1), [d, s, UP], [depth / 2, 0.2, h / 2 + 1], '-2')
  box(p.stone, at(depth / 2 + 0.6, 0, h - 0.15), [d, s, UP], [depth / 2 - 0.6, w, 0.15], '-1+1')
  for (const [k, e] of [[1.1, -1], [depth, 1]]) quad(p.seats, at(k, -w, -1), at(k, w, -1), at(k, w, h - 0.3), at(k, -w, h - 0.3), mul(d, e))
}
/** A wall that closes a stand along a straight cut, `t` thick, between two heights given along it. */
function blade(part: Part, a: XY, b: XY, n: number, bot: (x: number, y: number) => number, top: (x: number, y: number) => number, t = 0.25) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), s: V3 = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L, 0]
  const q = Array.from({ length: n + 1 }, (_, i) => { const x = mix(a[0], b[0], i / n), y = mix(a[1], b[1], i / n); return { x, y, l: bot(x, y), h: top(x, y) } })
  const E = (v: typeof q[0], k: number, z: number): V3 => [v.x + s[0] * k * t, v.y + s[1] * k * t, z]
  for (let i = 0; i < n; i++) {
    const [u, v] = [q[i], q[i + 1]]
    for (const k of [-1, 1]) quad(part, E(u, k, u.l), E(v, k, v.l), E(v, k, v.h), E(u, k, u.h), mul(s, k))
    quad(part, E(u, -1, u.h), E(v, -1, v.h), E(v, 1, v.h), E(u, 1, u.h), UP)
    quad(part, E(u, -1, u.l), E(v, -1, v.l), E(v, 1, v.l), E(u, 1, u.l), DOWN)
  }
  const d: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0]
  quad(part, E(q[0], -1, q[0].l), E(q[0], 1, q[0].l), E(q[0], 1, q[0].h), E(q[0], -1, q[0].h), mul(d, -1))
  quad(part, E(q[n], -1, q[n].l), E(q[n], 1, q[n].l), E(q[n], 1, q[n].h), E(q[n], -1, q[n].h), d)
}

// where the stands are cut (plan, metres)
const NW: Cut = [[-46.6, 58], [-47.4, 119]], SW: Cut = [[-43.6, -125], [-44.4, -60]]
const NE: Cut = [[52.8, 89], [45.4, 53]], SE: Cut = [[46.8, -50], [56.6, -86]]
const flip = ([a, b]: Cut): Cut => [b, a]
// the north stand ends in the middle of its own side wall
const NWI: Cut = [[-47.1, 119], [-46.3, 58]]

const LOWER: Tier = { n: 6, at: (th, u) => { const f = u / 6, r = mix(R_FIELD(th), R_BACK(th), f); return [r, mix(2.3, zBack(th), f)] } }
const N0 = 28, S0 = 20, DR = 2.29
const N_EDGE = table(45, [86, 98, 123.5, 122.6, 122.6, 126.5, 131.6, 132.8, 136.4, 142.8, 152])
const NORTH: Tier = {
  // west of the middle the top edge stays level, so the slope eases as the stand grows deeper
  n: N0, at: (th, u) => { const d = u * DR, h = th > 90 ? d * Math.min(1, 49.8 / (N_EDGE(th) - R_BACK(th) - 0.4)) : d; return [R_BACK(th) + 0.4 + d, 8.9 + 0.365 * Math.min(h, 24) + 0.44 * Math.max(0, h - 24)] },
  max: th => th < 60 ? 123.5 : N_EDGE(th), // the cut ends it before that
}
const SOUTH: Tier = { n: S0, at: (th, u) => { const d = u * DR; return [R_BACK(th) + 0.4 + d, 8.6 + 0.345 * d] }, max: th => R_GLASS(th > 180 ? th - 360 : th) + 0.4 }
const CLUB: Tier = { n: 4, at: (th, u) => { const f = u / 4; return [mix(R_BACK(th) + 0.3, R_EAST(th) + 1.55, f), mix(8.3, 10.9, f)] } }
const EAST: Tier = { n: 6, at: (th, u) => { const f = u / 6; return [mix(R_EAST(th), R_GLASS(th) + 0.5, f), mix(16.6, 22.4, f)] } }
const WEST1: Tier = { n: 7, at: (th, u) => { const f = u / 7; return [mix(R_WEST(th), R_MID(th) - 3, f), mix(14, 20.8, f)] } }
const WEST2: Tier = { n: 10, at: (th, u) => { const f = u / 10; return [mix(R_MID(th), R_TOP(th), f), mix(24.2, Z_TOP(th), f)] } }

/** A point on the north-east cut, d metres from its inner end. */
const onNE = (d: number): XY => { const [[x1, y1], [x0, y0]] = NE, l = Math.hypot(x1 - x0, y1 - y0); return [x0 + ((x1 - x0) / l) * d, y0 + ((y1 - y0) / l) * d] }

function stands(p: P, detail: boolean) {
  const D = detail ? 3.75 : 7.5
  const all = steps(-93.75, 266.25, D), inn = (t: number[]) => outw(t, -1)
  // field wall and lower bowl
  band(p.seats, ring(all, [R_FIELD, K(0)]), ring(all, [R_FIELD, K(2.3)]), inn(all))
  rows(p, all, LOWER, [], detail)
  const south = steps(-131.25, -33.75, D), north = steps(41.25, 131.25, D), east = steps(-63.75, 63.75, D)
  const nCut = [NWI, flip(NE)], sCut = [flip(SW), flip(SE)], eCut = [NE, SE]
  // walls between the lower bowl and the tiers behind it
  for (const [t, z, c] of [[south, 8.6, sCut], [north, 8.9, nCut], [east, 8.3, eCut]] as [number[], number, Cut[]][]) {
    const m: Mat = t === east ? 'steel' : 'seats'
    band(p[m], ring(t, [plus(R_BACK, 0), zBack]), ring(t, [plus(R_BACK, 0), K(z)]), inn(t), c)
    band(p.seats, ring(t, [R_BACK, K(z)]), ring(t, [plus(R_BACK, 0.42), K(z)]), () => UP, c, false)
  }
  rows(p, south, SOUTH, sCut, detail)
  rows(p, north, NORTH, nCut, detail, 2)
  rows(p, east, CLUB, eCut, detail)
  // east upper deck: front, underside, the dark back of the club level
  band(p.seats, ring(east, [plus(R_EAST, 1.55), K(10.9)]), ring(east, [plus(R_EAST, 1.55), K(14.6)]), inn(east), eCut)
  band(p.steel, ring(east, [plus(R_EAST, -0.3), K(14.6)]), ring(east, [plus(R_EAST, 1.55), K(14.6)]), () => DOWN, eCut, false)
  band(p.steel, ring(east, [plus(R_EAST, -0.3), K(14.6)]), ring(east, [plus(R_EAST, -0.3), K(17.5)]), inn(east), eCut)
  band(p.steel, ring(east, [plus(R_EAST, -0.3), K(17.5)]), ring(east, [plus(R_EAST, 0.05), K(17.5)]), () => UP, eCut, false)
  band(p.steel, ring(east, [plus(R_EAST, 0.05), K(17.5)]), ring(east, [plus(R_EAST, 0.05), K(16.5)]), outw(east), eCut)
  rows(p, east, EAST, eCut, detail)
  // end walls of the east tiers, stepping up over the ends of the lower stands
  for (const [[a0, b0], sgn] of [[NE, 1], [flip(SE), -1]] as [Cut, number][]) {
    const u = unit([a0[0] - b0[0], a0[1] - b0[1], 0]), at = (d: number): XY => [b0[0] + u[0] * d, b0[1] + u[1] * d]
    void sgn
    const zt = (x: number, y: number) => {
      const th = Math.atan2(y, x) / RAD, r = Math.hypot(x, y)
      return r > R_EAST(th) - 0.3 ? Math.max(18.4, noseAt(EAST, x, y) + 1.3) : r > R_BACK(th) ? noseAt(CLUB, x, y) + 1.3 : zBack(th) + 1.2
    }
    let f0 = 0; while (f0 < 30) { const [x, y] = at(f0); if (Math.hypot(x, y) > R_BACK(Math.atan2(y, x) / RAD) - 0.5) break; f0 += 0.1 }
    const n = detail ? 10 : 8
    for (let i = 0; i < n; i++) {
      const f = (k: number) => mix(f0, Math.hypot(a0[0] - b0[0], a0[1] - b0[1]) + (sgn > 0 ? 2.5 : 0.5), k / n)
      const m = at((f(i) + f(i + 1)) / 2)
      blade(p.stone, at(f(i)), at(f(i + 1)), 1, () => 0, () => Math.max(zt(...m), zt(...at(f(i + 1)))), 0.28)
    }
  }

  // the north stand runs on past them to the terrace
  blade(p.stone, onNE(32.4), onNE(59.6), 1, () => 0, () => 26.75, 0.3)
  // the parapet behind the last few rows of the upper deck there
  const ex = [56.25, 58, 59.8], er = plus(R_GLASS, 0.5)
  band(p.steel, ring(ex, [plus(er, -0.3), K(21)]), ring(ex, [plus(er, -0.3), K(26.6)]), outw(ex, -1), [NE])
  band(p.steel, ring(ex, [er, K(21)]), ring(ex, [er, K(26.6)]), outw(ex), [NE])
  band(p.steel, ring(ex, [plus(er, -0.3), K(26.6)]), ring(ex, [er, K(26.6)]), () => UP, [NE], false)

  // west deck: two tiers, the walk between them, the rim, the ribbed underside
  const west = steps(101.25, 258.75, D), wc = [NW, SW], wi = inn(west), wo = outw(west)
  rows(p, west, WEST1, wc, detail)
  rows(p, west, WEST2, wc, detail)
  const w = (m: Mat, a: RZ, b: RZ, h: (i: number) => V3, smooth = true) => band(p[m], ring(west, a), ring(west, b), h, wc, smooth)
  const lip = plus(R_WEST, -0.35)
  w('steel', [lip, K(12.6)], [lip, K(15)], wi)
  w('steel', [lip, K(15)], [plus(R_WEST, 0.05), K(15)], () => UP, false)
  w('steel', [plus(R_WEST, 0.05), K(15)], [plus(R_WEST, 0.05), K(13.9)], wo)
  w('stone', [plus(R_MID, -3), K(20.8)], [plus(R_MID, 0), K(20.8)], () => UP, false)
  w('steel', [R_MID, K(20.8)], [R_MID, K(24.2)], wi)
  if (!detail) w('steel', [R_MID, K(24.2)], [plus(R_MID, 0.02), K(24.2)], () => UP, false)
  const rimIn: Fn = th => mix(R_TOP(th), R_RIM(th), 0.56)
  const nose: [Mat, RZ][] = [
    ['stone', [R_TOP, plus(Z_TOP, 0)]], ['stone', [R_TOP, plus(Z_TOP, 1)]], ['steel', [plus(R_TOP, 0.5), plus(Z_TOP, 1)]], ['steel', [rimIn, plus(Z_RIM, -4.6)]],
    ['steel', [plus(rimIn, 0.4), Z_RIM]], ['steel', [plus(R_RIM, -1.4), plus(Z_RIM, -1.1)]], ['steel', [R_RIM, plus(Z_RIM, -2.8)]], ['steel', [plus(R_RIM, -0.8), plus(Z_RIM, -5.4)]],
  ]
  const hints: ((i: number) => V3)[] = [wi, () => UP, () => UP, wi, () => UP, wo, i => add(wo(i), mul(DOWN, 0.4))]
  hints.forEach((h, i) => w(nose[i][0], nose[i][1], nose[i + 1][1], h, i !== 1))
  // the underside in two bands; the ribs stand on it
  for (const [f, g] of [[0, 0.62], [0.62, 1]]) w('steel', [th => f ? rSoffit(th, f) : lip(th), th => zSoffit(th, f)], [th => rSoffit(th, g), th => zSoffit(th, g)], i => add(wo(i), mul(DOWN, 0.8)))
  // its two cut ends: the shell's own section, from the very points where the cutting plane meets its rings and radial edges
  const tier = (t: Tier): RZ[] => detail ? Array.from({ length: t.n }, (_, u): RZ[] => [[u, u], [u + 1, u]].map(([a, z]): RZ => [th => t.at(th, a)[0], th => t.at(th, z)[1]])).flat().concat([[th => t.at(th, t.n)[0], th => t.at(th, t.n)[1]]]) : [0, t.n].map((u): RZ => [th => t.at(th, u)[0], th => t.at(th, u)[1]])
  const section: RZ[] = [[lip, K(12.6)], [lip, K(15)], [plus(R_WEST, 0.05), K(15)], [plus(R_WEST, 0.05), K(14)], ...tier(WEST1).slice(1), [R_MID, K(20.8)], ...tier(WEST2), ...nose.slice(1).map(n => n[1]), [th => rSoffit(th, 0.62), th => zSoffit(th, 0.62)]]
  const rings = section.map(g => ring(west, g))
  for (const [c, h] of [[NW, 1], [SW, -1]] as [Cut, number][]) {
    const [a, b] = c, u = unit([b[0] - a[0], b[1] - a[1], 0]), side = (q: V3) => u[0] * (q[1] - a[1]) - u[1] * (q[0] - a[0])
    const hit = (p: V3, q: V3): V3 | undefined => { const d0 = side(p), d1 = side(q); if (p[1] * h <= 0 || q[1] * h <= 0 || d0 * d1 > 0 || d0 === d1) return; const f = d0 / (d0 - d1); return [mix(p[0], q[0], f), mix(p[1], q[1], f), mix(p[2], q[2], f)] }
    const flat = (v: V3): XY => [(v[0] * u[0] + v[1] * u[1]) * h, v[2]]
    const on = rings.map(R => { for (let i = 0; i + 1 < R.length; i++) { const x = hit(R[i], R[i + 1]); if (x) return x } throw new Error('the cut misses a ring') })
    const line: V3[] = []
    on.forEach((q, k) => {
      const l = (k + 1) % on.length, A = rings[k], B = rings[l], d = (x: V3) => Math.hypot(...sub(x, q))
      for (const x of [q, ...A.map((x, i) => hit(x, B[i])).filter((x): x is V3 => !!x).sort((x, y) => d(x) - d(y))]) if (!line.length || Math.hypot(...sub(x, line[line.length - 1])) > 1e-4) line.push(x)
    })
    const out = line.map(flat), area = (t: XY[]) => t.reduce((x, v, i) => { const w = t[(i + 1) % t.length]; return x + v[0] * w[1] - w[0] * v[1] }, 0) / 2
    const tris = earclip(out), sum = tris.reduce((x, t) => x + Math.abs(area(t.map(i => out[i]))), 0)
    if (Math.abs(sum - Math.abs(area(out))) > 0.05) throw new Error(`west deck's end not closed: ${sum} of ${area(out)}`)
    for (const [i, k, l] of tris) tri(p.steel, line[i], line[k], line[l], [1, 0, 0])
  }
  /** Where a cut leaves the lower bowl's back wall. */
  const foot = ([a, b]: Cut): XY => {
    const [p, q] = Math.abs(a[1]) < Math.abs(b[1]) ? [a, b] : [b, a], sy = Math.sign(q[1])
    for (let d = 48; d < Math.abs(q[1]); d += 0.05) {
      const y = sy * d, x = mix(p[0], q[0], (y - p[1]) / (q[1] - p[1])), th = (Math.atan2(y, x) / RAD + 360) % 360
      if (Math.hypot(x, y) > R_BACK(th) - 0.8) return [x + 0.2, y]
    }
    throw new Error('the cut misses the lower bowl')
  }

  // under the west deck: back wall of the lower bowl, concourse floor, dark wall with the glass screen in front
  const wb = [...steps(116.25, 243.75, D), 244.3], bi = inn(wb), bo = outw(wb), back = plus(R_BACK, 1.6)
  const inner: Fn = th => rSoffit(th, 0.42), zi: Fn = th => zSoffit(th, 0.42) + 0.1
  band(p.stone, ring(wb, [R_BACK, zBack]), ring(wb, [back, zBack]), () => UP, [], false)
  band(p.seats, ring(wb, [back, zBack]), ring(wb, [back, K(9.1)]), bi)
  band(p.stone, ring(wb, [back, K(9.1)]), ring(wb, [inner, K(9.1)]), () => UP, [], false)
  band(p.seats, ring(wb, [inner, K(9.1)]), ring(wb, [inner, zi]), bi, wc)
  band(p.seats, ring(wb, [plus(inner, 0.5), K(DECK)]), ring(wb, [plus(inner, 0.5), plus(zi, 0.3)]), bo, wc)
  // where it leaves the deck's shadow, its end is closed in the plane of the cut
  for (const [c, h] of [[NW, 1], [SW, -1]] as [Cut, number][]) {
    const [a, b] = c, at = (g: RZ): V3 => {
      const R = ring(wb, g), d = (q: V3) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])
      for (let i = 0; i + 1 < R.length; i++) { const x = d(R[i]), y = d(R[i + 1]); if (R[i][1] * h > 0 && R[i + 1][1] * h > 0 && x * y <= 0 && x !== y) { const f = x / (x - y); return [0, 1, 2].map(k => mix(R[i][k], R[i + 1][k], f)) as V3 } }
      return h > 0 ? R[0] : R[R.length - 1] // it stops at the line itself
    }
    const o = plus(inner, 0.5)
    // low: 7 cm inside the deck's end and up past its lower edge, so that no slit stays between the coarser facets
    const e = detail ? 0 : 0.12, into = (v: V3): V3 => detail ? v : [v[0] - 0.07, v[1], v[2]]
    quad(p.seats, into(at([inner, K(DECK - 1)])), into(at([o, K(DECK - 1)])), into(at([o, th => zSoffit(th, 0.42 + 0.5 / (R_RIM(th) - 0.8 - R_WEST(th))) + e])), into(at([inner, plus(zi, e - 0.1)])), [1, 0, 0])
  }
  for (const [th, s] of [[116.25, -1], [244.3, 1]]) {
    const h: V3 = [-Math.sin(th * RAD) * s, Math.cos(th * RAD) * s, 0], q = (r: number, z: number) => pol(th, r, z)
    quad(p.seats, q(back(th), 0), q(inner(th), 0), q(inner(th), 9.1), q(back(th), 9.1), h)
    quad(p.stone, q(R_BACK(th), 0), q(back(th), 0), q(back(th), zBack(th)), q(R_BACK(th), zBack(th)), h)
  }

  // backs and west ends of the two end stands
  const nEnd = NORTH.max!, nTop = (th: number) => { const r = nEnd(th); let a = 0, b = N0; for (let k = 0; k < 20; k++) { const m = (a + b) / 2; if (NORTH.at(th, m)[0] < r) a = m; else b = m } return NORTH.at(th, a)[1] }
  const nb = steps(86.25, 116.25, D), nr = outw(nb)
  const nw = (a: RZ, b: RZ, h: (i: number) => V3, m: Mat = 'steel', s = true) => band(p[m], ring(nb, a), ring(nb, b), h, [NWI], s)
  nw([nEnd, plus(nTop, -1.4)], [nEnd, plus(nTop, 1.3)], outw(nb, -1))
  nw([nEnd, plus(nTop, 1.3)], [plus(nEnd, 0.5), plus(nTop, 1.3)], () => UP, 'steel', false)
  nw([plus(nEnd, 0.5), plus(nTop, 1.3)], [plus(nEnd, 0.9), plus(nTop, -3.2)], nr)
  nw([plus(nEnd, 0.9), plus(nTop, -3.2)], [plus(nEnd, -1.2), plus(nTop, -3.2)], () => DOWN, 'steel', false)
  nw([plus(nEnd, -1.2), plus(nTop, -3.2)], [plus(nEnd, -1.2), K(DECK)], nr, 'seats')
  { // the profile's end toward the terrace
    const a = 86.25, h: V3 = [Math.sin(a * RAD), -Math.cos(a * RAD), 0], g: [number, number][] = [[0, -3.2], [0, 1.3], [0.5, 1.3], [0.9, -3.2]], q = g.map(([r, z]) => pol(a, nEnd(a) + r, nTop(a) + z))
    quad(p.steel, q[0], q[1], q[2], q[3], h)
    quad(p.steel, pol(a, nEnd(a) - 1.2, nTop(a) - 3.2), q[0], pol(a, nEnd(a), nTop(a) - 1.4), pol(a, nEnd(a) - 1.2, nTop(a) - 1.4), h)
  }
  const zn = (t: Tier) => (x: number, y: number) => noseAt(t, x, y) + 1.2
  blade(p.steel, foot(NW), [-47.2, 131], detail ? 8 : 2, () => 0, (x, y) => y > 82 ? Math.max(17.4, zn(NORTH)(x, y)) : zn(NORTH)(x, y), 0.26)
  blade(p.steel, [-47.2, 131], [-47.25, 133.2], 1, () => 21, zn(NORTH), 0.26)
  const sEnd: XY = [-43.75, -109.9]
  blade(p.steel, foot(SW), sEnd, detail ? 6 : 2, () => 0, (x, y) => y < (detail ? -86 : -80) ? Math.max(17.4, zn(SOUTH)(x, y)) : zn(SOUTH)(x, y), 0.26)
  // the bit of the south stand's back that looks out past the end of the glass
  const sx = steps(-111.9, -108.75, 1.2), sTop: RZ = [plus(R_GLASS, 0.3), th => 8.6 + 0.345 * (R_GLASS(th) - R_BACK(th)) + 1]
  band(p.steel, ring(sx, [plus(R_GLASS, 0.3), K(13)]), ring(sx, sTop), outw(sx))
  band(p.steel, ring(sx, [R_GLASS, K(17)]), ring(sx, [R_GLASS, sTop[1]]), outw(sx, -1))
  band(p.steel, ring(sx, [R_GLASS, sTop[1]]), ring(sx, sTop), () => UP, [], false)
  // north-east: the parapet between the last rows and the terrace behind them
  const nx = [62.4, ...steps(67.5, 90, D)], lo: Fn = th => Math.min(nTop(th) - 3.5, 25.4), hiT: Fn = th => Math.max(nTop(th) + 1.2, 26.6)
  band(p.steel, ring(nx, [plus(nEnd, -0.35), lo]), ring(nx, [plus(nEnd, -0.35), hiT]), outw(nx, -1))
  band(p.steel, ring(nx, [nEnd, lo]), ring(nx, [nEnd, hiT]), outw(nx))
  band(p.steel, ring(nx, [plus(nEnd, -0.35), hiT]), ring(nx, [nEnd, hiT]), () => UP, [], false)
  for (const [a, x] of [[62.4, 1], [90, -1]]) { const e = (d: number, z: number) => pol(a, nEnd(a) + d, z); quad(p.steel, e(-0.35, lo(a)), e(0, lo(a)), e(0, hiT(a)), e(-0.35, hiT(a)), [x, 0, 0]) }
  // the south stand's underside: a dark wall on the court, closed at both ends
  const sb = steps(-116.25, -41.25, D)
  band(p.seats, ring(sb, [R_COURT, K(0)]), ring(sb, [R_COURT, K(14.6)]), outw(sb))
  if (!detail) return

  // aisles and portals
  const along = (t: Tier, th0: number, th1: number, pitch: number, off: number, u0: number, u1: number, fn: (a: XY, b: XY, i: number) => void) => {
    const q = steps(th0, th1, 0.5).map(th => { const [r] = t.at(th, u0); return pol(th, r, th) })
    let acc = off, i = 0
    for (let k = 1; k < q.length; k++) {
      const L = Math.hypot(q[k][0] - q[k - 1][0], q[k][1] - q[k - 1][1])
      acc += L
      if (acc < pitch) continue
      acc -= pitch
      const f = 1 - acc / L, a: XY = [mix(q[k - 1][0], q[k][0], f), mix(q[k - 1][1], q[k][1], f)], th = mix(q[k - 1][2], q[k][2], f)
      // square to the rows
      const n = unit([q[k][1] - q[k - 1][1], -(q[k][0] - q[k - 1][0]), 0]), [r1] = t.at(th, u1), len = (r1 - t.at(th, u0)[0]) * (n[0] * Math.cos(th * RAD) + n[1] * Math.sin(th * RAD))
      fn(a, [a[0] + n[0] * len, a[1] + n[1] * len], i++)
    }
  }
  along(LOWER, -90, 270, 11.05, 3, -0.1, 5.9, (a, b) => aisle(p, LOWER, a, b, 2))
  const left = ([a, b]: Cut, [x, y]: XY) => ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1])
  const inside = (cs: Cut[], m: number) => (a: XY, b: XY) => cs.every(c => left(c, a) > m && left(c, b) > m)
  const inE = inside(eCut, 1.2), inW = inside(wc, 1)
  along(CLUB, -62, 62, 10.9, 4, -0.1, 3.9, (a, b) => { if (inE(a, b)) aisle(p, CLUB, a, b, 1) })
  along(EAST, -62, 62, 10.9, 4, 0, 5.9, (a, b) => { if (inE(a, b)) { aisle(p, EAST, a, b, 2); portal(p, EAST, [mix(a[0], b[0], 0.12), mix(a[1], b[1], 0.12)], [b[0] - a[0], b[1] - a[1]], 1.3, 2.3, 3) } })
  along(WEST1, 112, 248, 9.7, 5.2, -0.1, 6.9, (a, b) => { if (inW(a, b)) aisle(p, WEST1, a, b, 2) })
  along(WEST2, 108, 252, 10.6, 3, -0.1, 9.9, (a, e) => {
    let f = 1, b = e
    while (f > 0.3 && !inW(a, b)) { f -= 0.05; b = [mix(a[0], e[0], f), mix(a[1], e[1], f)] }
    if (!inW(a, b)) return
    aisle(p, WEST2, a, b, 2)
    // hood over the walk between the tiers, a dark opening on each side of it
    const d = unit([b[0] - a[0], b[1] - a[1], 0]), s: V3 = [-d[1], d[0], 0], at = (k: number, e: number, z: number): V3 => [a[0] + d[0] * k + s[0] * e, a[1] + d[1] * k + s[1] * e, z]
    if (!inW(at(-3, 4.6, 0).slice(0, 2) as XY, at(-3, -4.6, 0).slice(0, 2) as XY)) return
    for (const e of [-1, 1]) quad(p.seats, at(-0.07, e * 1.1, 20.9), at(-0.07, e * 3.5, 20.9), at(-0.07, e * 3.5, 23.4), at(-0.07, e * 1.1, 23.4), mul(d, -1))
    box(p.steel, at(-1.1, 0, 22.4), [d, s, UP], [1.1, 0.8, 1.6], '+0-2')
    for (const e of [-1, 1]) quad(p.steel, at(-2, 0, 24.35), at(0.1, 0, 24.35), at(0.1, e * 4.4, 23.5), at(-2, e * 4.4, 23.5), UP), quad(p.steel, at(-2, 0, 24.15), at(0, 0, 24.15), at(0, e * 4.4, 23.5), at(-2, e * 4.4, 23.5), DOWN), quad(p.steel, at(-2, 0, 24.15), at(-2, 0, 24.35), at(-2, e * 4.4, 23.5), at(-2, e * 4.4, 23.5), mul(d, -1))
  })
  for (const x of [-38, -27, -16, -5, 6.5, 18, 29]) {
    const y0 = 82.6 - Math.max(0, Math.abs(x) - 24) * 0.42
    const y1 = x > 0 ? [0, 0, 119, 116.5][Math.min(3, Math.round(x / 9))] || 129 : 130.5
    aisle(p, NORTH, [x, y0], [x + (x > 12 ? (x - 12) * 0.06 : 0), x === 6.5 ? 130 : x === 18 ? 123.5 : x === 29 ? 121 : y1], 3)
    if (x > -30 && x < 25) portal(p, NORTH, [x + 0.2, 106], [0, 1], 1.7, 2.6, 4)
  }
  aisle(p, NORTH, [36.4, 76.4], [49.5, 103], 4)
  aisle(p, NORTH, [42.5, 67], [50.2, 80.5], 2)
  for (const x of [-30, -19, -8, 3, 14, 25]) {
    aisle(p, SOUTH, [x, -83.4 - (Math.abs(x) > 24 ? -1.4 : 0)], [x, x === -30 ? -108.5 : -111 + Math.max(0, x - 5) * 0.06], 2)
    if (x > -25) portal(p, SOUTH, [x, -102.6], [0, -1], 1.7, 2.4, 3.6)
  }
  aisle(p, SOUTH, [36.8, -78.6], [47, -101], 4)
  aisle(p, SOUTH, [44, -70.5], [52.4, -85], 2)
}

// ---------------------------------------------------------------------------
// The glass crescent round the south and east, and the video boards

/** Its outside, from the foot to the roof edge: how far each line stands out of the roof edge. */
const BULGE: XY[] = [[0, 0.5], [0.22, 2.7], [0.27, 3.6], [0.42, 3.75], [0.58, 3.1], [0.75, 2], [0.9, 0.85], [1, 0]]
const bulge = (f: number) => { let i = 0; while (i < BULGE.length - 2 && BULGE[i + 1][0] < f) i++; const [a, b] = [BULGE[i], BULGE[i + 1]]; return mix(a[1], b[1], (f - a[0]) / (b[0] - a[0])) }
function crescent(p: P, detail: boolean) {
  const D = detail ? 3.75 : 7.5
  const zFoot = 14.4
  const out = (th: number, z: number) => R_ROOF(th) + bulge((z - zFoot) / (Z_ROOF(th) - zFoot))
  for (const [a, b, hi] of [[-108.75, 56.25, 0], [56.25, 86.25, 1]] as [number, number, number][]) {
    const t = steps(a, b, D), o = outw(t), inn = outw(t, -1)
    const lo: Fn = hi ? K(26.6) : K(zFoot)
    // storeys: pale spandrels between dark window lines, a white band over the foyer glass
    const N = 6
    const lines: Fn[] = [], mats: Mat[] = []
    const z0: Fn = hi ? K(26.6) : K(22.6)
    if (!hi) { lines.push(lo); mats.push('glass'); lines.push(K(20.9)); mats.push('steel') }
    const n = hi ? 4 : N
    for (let i = 0; i < n; i++) { lines.push(th => mix(z0(th), Z_ROOF(th) - 0.5, i / n)); mats.push('glass') }
    lines.push(plus(Z_ROOF, -0.5)); mats.push('steel'); lines.push(Z_ROOF)
    for (let i = 0; i + 1 < lines.length; i++) {
      const on = (l: Fn, d: number) => t.map(th => pol(th, out(th, l(th)) + d, l(th)))
      const A = on(lines[i], 0), B = on(lines[i + 1], 0)
      // glass, and along the head of each storey the dark ribbon of its windows
      if (!detail || mats[i] !== 'glass' || (!hi && i === 0)) { band(p[mats[i]], A, B, o); continue }
      const M = A.map((q, k): V3 => [mix(q[0], B[k][0], 0.7), mix(q[1], B[k][1], 0.7), mix(q[2], B[k][2], 0.7)])
      band(p.glass, A, M, o)
      band(p.seats, M, B, o)
    }
    // roof with a kerb over the field, underside
    const face: Fn = R_GLASS, zi: Fn = plus(Z_ROOF, 0.5)
    band(p.steel, ring(t, [R_ROOF, Z_ROOF]), ring(t, [plus(face, 1), zi]), () => UP, [], false)
    band(p.steel, ring(t, [plus(face, 1), zi]), ring(t, [plus(face, -0.5), plus(Z_ROOF, 0)]), i => add(inn(i), UP), [], false)
    const zs: Fn = hi ? K(27.4) : th => th < -57 ? 19.6 : th > 52 ? 22.8 : 22.9
    const zp: Fn = plus(Z_ROOF, -4.4)
    band(p.steel, ring(t, [plus(face, -0.5), Z_ROOF]), ring(t, [face, zp]), inn)
    const zw: Fn = th => th < -50 ? Math.min(zs(th) - 1.4, 7.2 + 0.345 * (R_GLASS(th) - R_BACK(th))) : zs(th) - 1.6 // below the last step of the east stand
    if (!hi) band(p.steel, ring(t, [face, zw]), ring(t, [face, zs]), inn)
    // four storeys of suites: pale floor edges, dark boxes behind them
    const ns = (hi ? 3 : 4) - (detail ? 0 : 1), W = 1.5
    if (!detail) for (let i = 0; i < ns; i++) {
      const l = (f: number): Fn => th => mix(zs(th), zp(th), f)
      band(p.seats, ring(t, [face, l(i / ns)]), ring(t, [face, l((i + 0.62) / ns)]), inn)
      band(p.steel, ring(t, [face, l((i + 0.62) / ns)]), ring(t, [face, l((i + 1) / ns)]), inn)
    } else for (let i = 0; i < ns; i++) {
      const l = (f: number): Fn => th => mix(zs(th), zp(th), f), a = l(i / ns), b = l((i + 0.68) / ns), c = l((i + 1) / ns)
      band(p.steel, ring(t, [face, a]), ring(t, [plus(face, W), a]), () => UP, [], false)
      band(p.glass, ring(t, [plus(face, W), a]), ring(t, [plus(face, W), b]), inn)
      band(p.steel, ring(t, [face, b]), ring(t, [plus(face, W), b]), () => DOWN, [], false)
      band(p.steel, ring(t, [face, b]), ring(t, [face, c]), inn)
      for (const [q, e] of [[t[0], 1], [t[t.length - 1], -1]]) { const h: V3 = [-Math.sin(q * RAD) * e, Math.cos(q * RAD) * e, 0], P = (d: number, z: Fn) => pol(q, face(q) + d, z(q)); quad(p.seats, P(0, a), P(W, a), P(W, b), P(0, b), h) }
      for (let k = 0; k < t.length - 1; k += 2) { // party walls of the suites
        const th = (t[k] + t[k + 1]) / 2, m = Math.cos((D / 2) * RAD), q = (r: number, z: number) => pol(th, r * m, z), s: V3 = [-Math.sin(th * RAD), Math.cos(th * RAD), 0]
        for (const e of [-1, 1]) { const w = mul(s, e * 0.12); quad(p.seats, add(q(face(th) + 0.15, a(th)), w), add(q(face(th) + W, a(th)), w), add(q(face(th) + W, b(th)), w), add(q(face(th) + 0.15, b(th)), w), mul(s, e)) }
        quad(p.seats, add(q(face(th) + 0.15, a(th)), mul(s, 0.12)), add(q(face(th) + 0.15, a(th)), mul(s, -0.12)), add(q(face(th) + 0.15, b(th)), mul(s, -0.12)), add(q(face(th) + 0.15, b(th)), mul(s, 0.12)), [-Math.cos(th * RAD), -Math.sin(th * RAD), 0])
      }
    }
    if (hi) band(p.steel, ring(t, [face, K(26.6)]), ring(t, [face, zs]), inn)
    // underside
    const rl = t.map(th => pol(th, out(th, lo(th)), lo(th)))
    band(p.steel, rl, ring(t, [th => hi ? face(th) : R_COURT(th), lo]), () => DOWN, [], false)
    // ends
    for (const [th, s] of [[a, -1], [b, 1]]) {
      if (hi && s < 0) continue
      const zz = lines.map(f => f(th)), sec: XY[] = [...zz.map((z): XY => [out(th, z), z]), [face(th) + 1, zi(th)], [face(th) - 0.5, Z_ROOF(th)], [face(th), zp(th)], [face(th), hi ? 26.6 : zw(th)]]
      if (!hi) { const q = pol(th, R_COURT(th), 0); sec.push([R_COURT(th), Math.min(zw(th), noseAt(s < 0 ? SOUTH : EAST, q[0], q[1]) - 1.2)], [R_COURT(th), zFoot]) }
      const h: V3 = [-Math.sin(th * RAD) * s, Math.cos(th * RAD) * s, 0]
      for (const [i, j, k] of earclip(sec)) tri(p.seats, pol(th, ...sec[i]), pol(th, ...sec[j]), pol(th, ...sec[k]), h)
    }
  }
  // video boards: the one in the south-west corner and the one in the north-east
  for (const [a, b, z0, z1] of [[[-39.2, -110.9], [1, -112.6], 27, 39.4], [[7, 119.2], [40.6, 99.4], 29.8, 42.2]] as [XY, XY, number, number][]) {
    const u = unit([b[0] - a[0], b[1] - a[1], 0]), n: V3 = [-u[1], u[0], 0], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const f = n[0] * m[0] + n[1] * m[1] > 0 ? mul(n, -1) : n, c: V3 = [m[0] - f[0] * 0.2, m[1] - f[1] * 0.2, (z0 + z1) / 2]
    box(p.steel, c, [u, f, UP], [L / 2, 1.2, (z1 - z0) / 2])
    box(p.seats, add(c, mul(f, 1.25)), [u, f, UP], [L / 2 - 0.5, 0.1, (z1 - z0) / 2 - 0.5], '-1')
    if (detail) for (const e of [-0.32, 0, 0.32]) box(p.steel, add([c[0], c[1], z0 - 0.2], add(mul(u, e * L), mul(f, -2.2))), [u, f, UP], [0.3, 2, 0.4])
  }
}

// ---------------------------------------------------------------------------
// Masts, light racks and the steel under the decks

function bar(part: Part, a: V3, b: V3, r: number, r2 = r, skip = '') {
  const d = sub(b, a), L = Math.hypot(...d), u = unit(d), s = Math.abs(u[2]) > 0.98 ? [1, 0, 0] as V3 : unit(cross(UP, u))
  box(part, mul(add(a, b), 0.5), [u, s, unit(cross(u, s))], [L / 2, r, r2], skip)
}
function steelwork(p: P, detail: boolean) {
  // west: raking columns to the underside, ribs under it, frames over the rim to the light ring
  const n = detail ? 20 : 8, wa = steps(118.5, 241.5, 123 / n), leftOf = ([a, b]: Cut, q: V3) => ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1])
  const okW = (q: V3) => leftOf(NW, q) > 0.8 && leftOf(SW, q) > 0.8
  for (const th of wa) {
    const S = (f: number, d = 0) => pol(th, rSoffit(th, f), zSoffit(th, f) - d)
    if (th > 120 && th < 240) bar(p.steel, pol(th, rSoffit(th, 0.47), DECK - 0.4), S(0.665, -0.9), detail ? 0.5 : 0.6, detail ? 0.5 : 0.6, '-0+0')
    if (!detail) continue
    if (okW(S(0.66)) && okW(S(1))) bar(p.steel, S(0.655, 0.12), S(0.985, 0.12), 0.35, 0.3)
  }
  // glass screen hung between the columns, its foot above the promenade
  const sc = steps(121.5, 238.5, detail ? 3.75 : 7.5), so = outw(sc)
  const g = (f: number, zf: number): RZ => [th => rSoffit(th, f), th => mix(20.2, zSoffit(th, 0.64) + 0.15, zf)]
  const G: [number, number][] = [[0.545, 0], [0.61, 0.5], [0.64, 1]]
  for (let i = 0; i < 2; i++) {
    band(p.glass, ring(sc, g(...G[i])), ring(sc, g(...G[i + 1])), so)
    band(p.glass, ring(sc, g(G[i][0] - 0.004, G[i][1])), ring(sc, g(G[i + 1][0] - 0.004, G[i + 1][1])), outw(sc, -1))
  }
  band(p.steel, ring(sc, g(0.541, 0)), ring(sc, g(0.545, 0)), () => DOWN, [], false)
  for (const [th, s] of [[sc[0], -1], [sc[sc.length - 1], 1]]) for (let i = 0; i < 2; i++) {
    const q = (k: number, d: number) => { const [r, z] = g(G[k][0] + d, G[k][1]); return pol(th, r(th), z(th)) }
    quad(p.steel, q(i, -0.004), q(i, 0), q(i + 1, 0), q(i + 1, -0.004), [-Math.sin(th * RAD) * s, Math.cos(th * RAD) * s, 0])
  }
  // light ring over the west deck
  const LR = (th: number, z = 48.6): V3 => pol(th, R_TOP(th) + 2.4, mix(Z_RIM(th) + 0.6, Z_RIM(th) + z - 46.6, Math.max(0, 1 - Math.abs(th - 180) / 72)))
  const lr = steps(113, 247, detail ? 7.9 : 19.2).filter(th => okW(LR(th)))
  for (let i = 0; i + 1 < lr.length; i++) bar(p.steel, LR(lr[i]), LR(lr[i + 1]), detail ? 0.28 : 0.5)
  if (detail) for (const th of lr) {
    const r = mix(R_TOP(th), R_RIM(th), 0.72)
    bar(p.steel, pol(th, r, Z_RIM(th) - 0.9), LR(th), 0.32, 0.22)
    bar(p.steel, pol(th, R_TOP(th) + 0.25, Z_TOP(th) + 0.6), LR(th), 0.25, 0.2)
  }
  // lamps: two runs on the east roof's inner edge, one along the light ring
  const lamp = (c: V3, th: number, w: number, h: number) => { const f: V3 = [-Math.cos(th * RAD), -Math.sin(th * RAD), 0]; box(p.steel, c, [[-f[1], f[0], 0], f, UP], [w, 0.4, h], '', detail ? { key: '+1', part: p.lamp } : undefined) }
  if (detail) for (let th = 147; th <= 213; th += 3) lamp(add(LR(th), [0, 0, -0.75]), th, 0.62, 0.4)
  for (const [a, b] of [[-56, -4], [4.5, 48]]) {
    const E = (th: number, d: number, z: number) => pol(th, R_GLASS(th) + d, Z_ROOF(th) + z), t = steps(a, b, detail ? 4 : 12)
    if (!detail) { for (let i = 0; i + 1 < t.length; i++) { const m = ((t[i] + t[i + 1]) / 2) * RAD; bar(p.steel, E(t[i], 1.6, 2), E(t[i + 1], 1.6, 2), 0.35, 1.7); p.lamp.lens(E(t[i], 1.6, 2), E(t[i + 1], 1.6, 2), 2.6, [-Math.cos(m), -Math.sin(m), 0], 0.42) }; continue }
    for (let i = 0; i < t.length; i++) {
      bar(p.steel, E(t[i], 1.5, 0.3), E(t[i], 0.9, 3.1), 0.14); bar(p.steel, E(t[i], 3.4, 0.2), E(t[i], 0.95, 2.6), 0.12)
      if (i) for (const [d, z] of [[1.2, 1.5], [0.9, 3]]) bar(p.steel, E(t[i - 1], d, z), E(t[i], d, z), 0.15)
    }
    for (let th = a + 0.7; th < b; th += 3) for (const [d, z] of [[0.75, 2], [0.45, 3.5]]) lamp(E(th, d, z), th, 0.55, 0.38)
  }
  // aerial tower and plant on the east roof
  post(p.steel, 72.4, 0, 43, 49.4, 1.5, [1, 0, 0], 2.4, '-2')
  for (const [x, y, a, b, h] of [[55.6, 91, 2, 2.6, 2.6], [69.2, 61.5, 2.2, 6, 1.6], [66.6, 76, 2, 3, 1.4], [59.6, -91.4, 1.6, 3, 3], [70.6, -67, 1.8, 5, 1.5]]) {
    const th = Math.atan2(y, x), c: V3 = [Math.cos(th), Math.sin(th), 0]
    box(p.steel, [x, y, Z_ROOF(th / RAD) + h / 2 - 0.3], [c, [-c[1], c[0], 0], UP], [a, b, h / 2 + 0.3], '-2')
  }
  // south: raking columns under the glass, standing in the court
  for (const th of steps(-107, -62, detail ? 5.6 : 15)) {
    const head = (a: number) => pol(a, Math.min(R_GLASS(th) + 7, R_ROOF(a) - 0.4), 14.6)
    bar(p.steel, pol(th - 1, R_GLASS(th) + 1.5, 0.2), head(th + (detail ? 1.5 : 0)), detail ? 0.35 : 0.5, detail ? 0.35 : 0.5, '-0+0')
    if (detail) bar(p.steel, pol(th - 1, R_GLASS(th) + 1.5, 0.2), head(Math.max(th - 2.6, -107.9)), 0.28, 0.28, '-0+0')
  }
}

// ---------------------------------------------------------------------------
// The 1924 building in its own frame: turned 1.23 degrees from the bowl,
// e to the east of its axis, s to the north of the colonnades' middle.

const ROT = 1.23 * RAD
const O = (e: number, s: number): XY => [1.25 + e * Math.cos(ROT) - s * Math.sin(ROT), -1.65 + e * Math.sin(ROT) + s * Math.cos(ROT)]
const EU: V3 = [Math.cos(ROT), Math.sin(ROT), 0], NU: V3 = [-Math.sin(ROT), Math.cos(ROT), 0]
const o3 = (e: number, s: number, z: number): V3 => v3(O(e, s), z)
const obox = (part: Part, e0: number, e1: number, s0: number, s1: number, z0: number, z1: number, skip = '-2', top?: Part) =>
  box(part, o3((e0 + e1) / 2, (s0 + s1) / 2, (z0 + z1) / 2), [EU, NU, UP], [Math.abs(e1 - e0) / 2, Math.abs(s1 - s0) / 2, (z1 - z0) / 2], skip, top && { key: '+2', part: top })
const WALL = 98.1, PITCH = 3.617, PAV = 47.25, FLOOR = 17

/** A round Doric column: tapered shaft, spreading echinus, square abacus. */
function column(p: P, e: number, s: number, z0: number, z1: number, detail: boolean, plain = false) {
  const [x, y] = O(e, s), n = detail && !plain ? 9 : 6
  const prof: XY[] = detail && !plain ? [[0.9, z0], [0.72, z1 - 0.95], [1.02, z1 - 0.45]] : [[0.92, z0], [0.78, z1]]
  for (let k = 0; k < n; k++) for (let i = 0; i + 1 < prof.length; i++) {
    const [r0, a0] = prof[i], [r1, a1] = prof[i + 1], l = Math.hypot(a1 - a0, r1 - r0), nz = -(r1 - r0) / l, nr = (a1 - a0) / l
    const at = (r: number, z: number, j: number): V3 => [x + r * Math.cos((j / n) * 2 * Math.PI), y + r * Math.sin((j / n) * 2 * Math.PI), z]
    const nn = (j: number): V3 => [nr * Math.cos((j / n) * 2 * Math.PI), nr * Math.sin((j / n) * 2 * Math.PI), nz]
    p.stone.tri(at(r0, a0, k), at(r0, a0, k + 1), at(r1, a1, k + 1), undefined, undefined, undefined, [nn(k), nn(k + 1), nn(k + 1)])
    p.stone.tri(at(r0, a0, k), at(r1, a1, k + 1), at(r1, a1, k), undefined, undefined, undefined, [nn(k), nn(k + 1), nn(k)])
  }
  if (detail && !plain) obox(p.stone, e - 1.08, e + 1.08, s - 1.08, s + 1.08, z1 - 0.45, z1, '+2')
}
/** A dark panel on a wall that looks along `f` (unit e/s direction), with an optional pale surround. */
function pane(p: P, m: Mat, e: number, s: number, side: number, w: number, z0: number, z1: number, d = 0.07) {
  quad(p[m], o3(e + side * d, s - w / 2, z0), o3(e + side * d, s + w / 2, z0), o3(e + side * d, s + w / 2, z1), o3(e + side * d, s - w / 2, z1), mul(EU, side))
}
function old(p: P, detail: boolean) {
  for (const k of [-1, 1]) {
    const E = (e: number) => k * e
    // colonnade: base with a lower terrace, floor, columns front and back, entablature, flat roof
    obox(p.stone, E(86.5), E(100.2), -40, 40, 0, FLOOR, '-2-1+1', p.tile)
    obox(p.stone, E(100.2), E(104.2), -39.4, 39.4, 0, 7.8, `-2-1+1${k > 0 ? '-0' : '+0'}`)
    obox(p.stone, E(88.3), E(100.7), -40.2, 40.2, 26.8, 31, '', detail ? undefined : p.seats)
    if (detail) {
      obox(p.stone, E(100.2), E(100.6), -39.4, 39.4, 16.1, 16.7, '')
      for (const [a, b] of [[100.7, 101.2], [87.8, 88.3]]) obox(p.stone, E(a), E(b), -39.6, 39.6, 30.2, 31.35, '')
      obox(p.seats, E(88.7), E(100.3), -39.2, 39.2, 31, 31.08, '-2')
    }
    for (let i = 0; i < 22; i++) for (const e of detail ? [99.35, 89.7] : [99.35]) column(p, E(e), (i - 10.5) * PITCH, FLOOR, 26.8, detail, e < 95)
    for (const q of [-1, 1]) {
      const s = q * PAV
      obox(p.stone, E(84.4), E(102.8), s - 7.7, s + 7.7, 0, FLOOR, '-2', p.tile)
      obox(p.stone, E(100), E(104.2), s - 8.3, s + 8.3, 0, 7.8, '-2')
      if (detail) obox(p.stone, E(84.2), E(103.05), s - 7.95, s + 7.95, 16.1, 16.75, '')
      for (const a of [-7.85, -4, 4, 7.85]) for (const b of [-6.3, -2.95, 2.95, 6.3]) if (Math.abs(a) > 5 || Math.abs(b) > 5) column(p, E(93.6 + a), s + b, FLOOR, 27, detail)
      obox(p.stone, E(84.6), E(102.6), s - 7.4, s + 7.4, 27, 30.5, '')
      // gabled roof, its ridge across the wall
      const e0 = E(84.1), e1 = E(103.1), z = 30.5, R = 33.25
      obox(p.stone, e0, e1, s - 7.95, s + 7.95, z, z + 0.4, '')
      for (const g of [-1, 1]) quad(p.tile, o3(e0, s + g * 7.95, z + 0.4), o3(e1, s + g * 7.95, z + 0.4), o3(e1, s, R), o3(e0, s, R), add(UP, mul(NU, g)))
      for (const [e, h] of [[e0, -k], [e1, k]]) tri(p.stone, o3(e, s - 7.95, z + 0.4), o3(e, s + 7.95, z + 0.4), o3(e, s, R), mul(EU, h))
      if (detail) for (const e of [E(84.3), E(102.9)]) {
        const h = Math.sign(e - E(93.6))
        for (const g of [-1, 1]) bar(p.stone, o3(e + h * 0.25, s + g * 8.1, z + 0.62), o3(e + h * 0.25, s, R + 0.2), 0.3, 0.2)
        obox(p.stone, e - 0.4, e + 0.4, s - 0.45, s + 0.45, R - 0.1, R + 1.5, '-2')
        for (const g of [-1, 1]) obox(p.stone, e - 0.35, e + 0.35, s + g * 7.6 - 0.35, s + g * 7.6 + 0.35, z + 0.3, z + 1.5, '')
      }
      // window over the door(s)
      pane(p, 'seats', E(102.8), s, k, 1.6, 8.4, 12.3)
      if (detail) { for (const g of [-1, 1]) obox(p.stone, E(102.7), E(103), s + g * 1.05 - 0.22, s + g * 1.05 + 0.22, 7.8, 12.5, '-2'); obox(p.stone, E(102.7), E(103.25), s - 1.7, s + 1.7, 12.5, 13, '') }
      const three = k > 0 && q > 0
      for (const d of three ? [-2.5, 0, 2.5] : [0]) pane(p, 'seats', E(104.2), s + d, k, three ? 1.5 : 2.6, 0, 6)
    }
    // five triples of windows in the colonnade's wall, a gate under each
    for (const c of [-8, -4, 0, 4, 8]) {
      if (detail) for (const d of [-1, 0, 1]) { pane(p, 'seats', E(100.2), (c + d) * PITCH, k, 1.5, 8.2, 12.1); if (d) pane(p, 'seats', E(104.2), (c + d) * PITCH, k, 1, 4.9, 6.2) }
      else pane(p, 'seats', E(100.2), c * PITCH, k, 8.6, 8.4, 12)
      pane(p, 'seats', E(104.2), c * PITCH, k, 1.8, 0, 6.1)
    }
    obox(p.stone, E(WALL - 0.9), E(WALL), -57.2, -54.5, 0, 17.3, '-2')
    // the long wall to the north with its parapet; its last 48 m are a building of their own
    const N = 188
    obox(p.stone, E(WALL - 0.9), E(WALL), 54, N, 0, 17.3, '-2')
    obox(p.stone, E(WALL - 7.4), E(WALL - 0.9), 141, N, 0, DECK, '-2', p.steel)
    obox(p.stone, E(WALL - 7.4), E(WALL - 6.6), 150, N, DECK, 17.3, '-2')
    obox(p.stone, E(WALL - 6.6), E(WALL - 0.9), N - 0.8, N, DECK, 17.3, '-2')
    for (let i = 0; i < 8; i++) {
      const s = 78 + i * 14.9
      if (detail) for (let j = 0; j < 4; j++) { const d = (j - 1.5) * 1.9; pane(p, 'seats', E(WALL), s + d, k, 1.05, 8.9, 11.5); pane(p, 'seats', E(WALL), s + d, k, 0.95, 13, 13.8) }
      else pane(p, 'seats', E(WALL), s, k, 7, 9, 11.8)
      if (i < 7) {
        const g = s + 7.45
        pane(p, 'seats', E(WALL), g, k, 2.6, 0, 11.6)
        if (detail) { for (const h of [-1, 1]) obox(p.stone, E(WALL - 0.1), E(WALL + 0.35), g + h * 1.6 - 0.3, g + h * 1.6 + 0.3, 0, 11.9, '-2'); obox(p.stone, E(WALL - 0.1), E(WALL + 0.6), g - 2.3, g + 2.3, 11.9, 12.4, '') }
      }
      if (detail && i < 7) obox(p.stone, E(WALL - 1.15), E(WALL + 0.2), s + 6.7, s + 8.1, 16.8, 17.85, '-2')
    }
    if (detail) { obox(p.stone, E(WALL), E(WALL + 0.25), 72, N, 15.3, 15.8, ''); }
    // open stair down along the wall beside the north pavilion
    const n = detail ? 9 : 3, zs = k > 0 ? 4 : 7
    for (let i = 0; i < n; i++) {
      const a = mix(55, 73, i / n), b = mix(55, 73, (i + 1) / n), z = mix(16.4, zs, (i + 0.5) / n)
      obox(p.stone, E(WALL), E(101.2), a, b, 0, z, '-2-1')
      if (detail) obox(p.stone, E(101.2), E(101.7), a, b, 0, z + 1.1, '-2')
    }
    if (detail) for (let j = 0; j < 4; j++) pane(p, 'seats', E(101.7), 57 + j * 1.95, k, 1.05, 8.2, 10.6)
  }
  southRing(p, detail)
}

/** The curved south end: wall, promenade, the old rows behind it, the gate with its lettering. */
function southRing(p: P, detail: boolean) {
  // an ellipse round the south ends of the two walls; ph runs from -180 (west) to 0 (east), d inward from the wall
  const at = (ph: number, d: number, z: number): V3 => o3((WALL - d) * Math.cos(ph * RAD), -57 + (100 - d) * Math.sin(ph * RAD), z)
  const out = (ph: number): V3 => add(mul(EU, Math.cos(ph * RAD)), mul(NU, Math.sin(ph * RAD)))
  const D = detail ? 4.5 : 9, t = steps(-180, 0, D), o = t.map(out)
  const sweep = (m: Mat, d0: number, z0: number, d1: number, z1: number, h: (i: number) => V3, ts = t, smooth = true) => band(p[m], ts.map(a => at(a, d0, z0)), ts.map(a => at(a, d1, z1)), h, [], smooth)
  const O1 = (i: number) => o[i], I1 = (i: number) => mul(o[i], -1), U1 = () => UP
  sweep('stone', 0, 0, 0, 17.3, O1)
  if (detail) { sweep('stone', -0.3, 15.3, -0.3, 15.9, O1); sweep('stone', -0.3, 15.9, 0, 15.9, U1, t, false); sweep('stone', -0.3, 15.3, 0, 15.3, () => DOWN, t, false) }
  sweep('stone', 0, 17.3, 0.9, 17.3, U1, t, false)
  sweep('stone', 0.9, 17.3, 0.9, DECK, I1)
  sweep('steel', 0.9, DECK, 7, DECK, U1, t, false)
  // the old rows step down behind the promenade
  const a0 = -144, a1 = -9, tr = steps(a0, a1, D), oi = (i: number) => mul(out(tr[i]), -1)
  const S = (m: Mat, d0: number, z0: number, d1: number, z1: number, h: (i: number) => V3, smooth = true) => sweep(m, d0, z0, d1, z1, h, tr, smooth)
  S('steel', 7, DECK, 7, 18.4, i => out(tr[i])); S('steel', 7, 18.4, 7.7, 18.4, () => UP, false)
  const n = detail ? 6 : 1
  const prof: XY[] = [[7.7, 18.4]]
  for (let i = 0; i < n; i++) { const d = mix(7.7, 15.4, (i + 1) / n), z = mix(18.4, 14.9, (i + 1) / n); if (detail) { S('steel', prof[prof.length - 1][0], prof[prof.length - 1][1], prof[prof.length - 1][0], z, oi); S('steel', prof[prof.length - 1][0], z, d, z, () => UP, false); prof.push([prof[prof.length - 1][0], z], [d, z]) } else { S('steel', 7.7, 18.4, d, z, i => add(oi(i), UP)); prof.push([d, z]) } }
  S('stone', 15.4, 14.9, 15.4, 0, oi)
  for (const [a, s] of [[a0, -1], [a1, 1]]) {
    const h: V3 = mul(add(mul(EU, -Math.sin(a * RAD)), mul(NU, Math.cos(a * RAD))), s), sec: XY[] = [[7, 0], [7, 18.4], ...prof, [15.4, 0]]
    for (const [i, j, k] of earclip(sec)) tri(p.steel, at(a, ...sec[i]), at(a, ...sec[j]), at(a, ...sec[k]), h)
  }
  // the trench they lie in is closed at both ends
  for (const [a, k] of [[a0, 1], [a1, -1]]) quad(p.steel, at(a, 7, 14.4), at(a, 15.3, 14.4), at(a, 15.3, DECK), at(a, 7, DECK), mul(add(mul(EU, -Math.sin(a * RAD)), mul(NU, Math.cos(a * RAD))), k))
  // gate block, five gates' worth of openings as the photo shows them: a roller gate between two doors
  const g0 = -157, gh = 16.5
  obox(p.stone, -gh, gh, g0 - 5.2, g0 + 3, 0, 7.7, '-2')
  const g = (m: Mat, e: number, w: number, z0: number, z1: number) => quad(p[m], o3(e - w / 2, g0 - 5.27, z0), o3(e + w / 2, g0 - 5.27, z0), o3(e + w / 2, g0 - 5.27, z1), o3(e - w / 2, g0 - 5.27, z1), mul(NU, -1))
  g('seats', -1.5, 5, 0, 6.6)
  for (const e of [-13, 10.6]) g('seats', e, 2.2, 0, 6.2)
  if (detail) {
    for (const e of [-15.6, -10.3, -6.6, 3.2, 7.6, 14]) g('seats', e, 0.9, 4.1, 6.1)
    obox(p.stone, -gh - 0.2, gh + 0.2, g0 - 5.45, g0 - 5.2, 7, 7.5, '')
  }
  // the open concourse half way down the court
  const gz = (th: number) => R_GLASS(th) - 6
  for (const [a, b, ro] of [[-118, -88, K(126)], [-88, -63, K(138)]] as [number, number, Fn][]) {
    const c = steps(a, b, detail ? 5 : 12.5), z = 10.4
    band(p.steel, ring(c, [gz, K(z)]), ring(c, [ro, K(z)]), () => UP, [], false)
    band(p.steel, ring(c, [gz, K(z - 0.7)]), ring(c, [ro, K(z - 0.7)]), () => DOWN, [], false)
    band(p.steel, ring(c, [ro, K(z - 0.7)]), ring(c, [ro, K(z)]), outw(c))
    for (const [th, k] of [[a, -1], [b, 1]]) quad(p.steel, pol(th, gz(th), z - 0.7), pol(th, ro(th), z - 0.7), pol(th, ro(th), z), pol(th, gz(th), z), [-Math.sin(th * RAD) * k, Math.cos(th * RAD) * k, 0])
  }
  // piers with bowls: two flank the gate, four more along the wall
  const piers = [-117.5, -97.2, -82.8, -62.5, -31, -149]
  for (const ph of piers) {
    const o1 = out(ph), s: V3 = [-o1[1], o1[0], 0], c = at(ph, 0.3, 0)
    box(p.stone, [c[0], c[1], 9.6], [o1, s, UP], [1.1, 1.7, 9.6], '-2')
    if (!detail) continue
    box(p.stone, [c[0], c[1], 19.7], [o1, s, UP], [0.8, 1.3, 0.5], '-2')
    for (const [r0, r1, z0, z1] of [[0.35, 0.95, 20.2, 20.75], [0.95, 0.95, 20.75, 20.9]]) for (let k = 0; k < 8; k++) { const q = (r: number, j: number, z: number): V3 => [c[0] + r * Math.cos(j * Math.PI / 4), c[1] + r * Math.sin(j * Math.PI / 4), z]; quad(p.steel, q(r0, k, z0), q(r0, k + 1, z0), q(r1, k + 1, z1), q(r1, k, z1), [Math.cos((k + 0.5) * Math.PI / 4), Math.sin((k + 0.5) * Math.PI / 4), -0.3]); if (z0 > 20.5) tri(p.steel, q(0, 0, z1), q(r1, k, z1), q(r1, k + 1, z1), UP) }
  }
  // tall windows in threes, a pair of small ones under each, a door in the middle of the bay; the outer piers have both
  const win = (ph: number, w: number, z0: number, z1: number, d = -0.09) => { const o1 = out(ph), s: V3 = [-o1[1], o1[0], 0], c = at(ph, d, 0); quad(p.seats, [c[0] - s[0] * w / 2, c[1] - s[1] * w / 2, z0], [c[0] + s[0] * w / 2, c[1] + s[1] * w / 2, z0], [c[0] + s[0] * w / 2, c[1] + s[1] * w / 2, z1], [c[0] - s[0] * w / 2, c[1] - s[1] * w / 2, z1], o1) }
  const pane9 = (a: number, b: number, z0: number, z1: number) => {
    const on = (ph: number, z: number): V3 => { const k = Math.floor(ph / D) * D, f = (ph - k) / D, u = at(k, -0.09, z), v = at(k + D, -0.09, z); return [mix(u[0], v[0], f), mix(u[1], v[1], f), z] }
    const e = [a, ...t.filter(x => x > a + 0.01 && x < b - 0.01), b]
    for (let i = 0; i + 1 < e.length; i++) quad(p.seats, on(e[i], z0), on(e[i + 1], z0), on(e[i + 1], z1), on(e[i], z1), out((e[i] + e[i + 1]) / 2))
  }
  for (const h of [-1, 1]) {
    for (const c of [13, 21.4, 35.5, 51.5, 66]) {
      if (detail) for (const d of [-2, 0, 2]) { win(-90 + h * (c + d), 1.5, 8.2, 12.1); for (const e of [-0.27, 0.27]) win(-90 + h * (c + d + e), 0.55, 4.8, 6) } else pane9(-90 + h * c - 2.3, -90 + h * c + 2.3, 8.4, 12)
    }
    win(-90 + h * 17.2, 1.9, 0, 6.1)
    for (const c of [7.2, 27.5]) win(-90 + h * c, 1.5, 8.2, 12.1, -0.87)
    win(-90 + h * 27.5, 1.9, 0, 6.1, -0.87)
  }
  if (!detail) return
  for (const e of [-3.1, 3.1]) win(-90 + e / 1.72, 1.6, 8.4, 12.2)
  // five round medallions, the lettering over them (Warren LeMay, 4 November 2023)
  const wall = (x: number, z: number, d: number): V3 => at(-90 + x / 1.745, -d, z)
  for (const x of [-9.1, -6.3, 0, 6.3, 9.1]) for (let k = 0; k < 10; k++) { const q = (j: number, r: number, d: number) => wall(x + r * Math.cos(j * Math.PI / 5), 10.2 + r * Math.sin(j * Math.PI / 5), d); tri(p.tile, wall(x, 10.2, 0.12), q(k, 1.1, 0.12), q(k + 1, 1.1, 0.12), mul(NU, -1)) }
  const line = (t: string, h: number, z: number, w: number, depth: number, gap: number) => {
    const q = text(t, gap), k = h
    strokes(p.seats, q.pen.paths, { width: w, depth, place: (u, v, d) => wall((u - q.w / 2) * k, z + v * k, 0.02 + d) })
    return q.w * k
  }
  line('SOLDIER FIELD', 1.2, 13.88, 0.21, 0.22, 0.3)
  line('DEDICATED TO THE MEN AND WOMEN', 0.5, 13.08, 0.17, 0.1, 0.3)
  line('OF THE ARMED SERVICES', 0.5, 12.38, 0.17, 0.1, 0.3)
  // flagpoles along the parapet
  for (let ph = -156; ph <= -24; ph += 9.43) { const c = at(ph, 1.6, 0); post(p.steel, c[0], c[1], DECK - 0.1, DECK + 14, 0.13); }
}
/** Lettering: the shared sans plus the letters it lacks. */
function text(t: string, gap: number) {
  const p = new Pen(); let u = 0
  const extra: Record<string, [XY[][], number]> = {
    F: [[[[0.52, 1], [0, 1], [0, 0]], [[0, 0.52], [0.45, 0.52]]], 0.52], H: [[[[0, 0], [0, 1]], [[0.65, 0], [0.65, 1]], [[0, 0.5], [0.65, 0.5]]], 0.65],
    N: [[[[0, 0], [0, 1], [0.65, 0], [0.65, 1]]], 0.65], V: [[[[0, 1], [0.38, 0], [0.76, 1]]], 0.76],
  }
  for (const c of t) {
    const x = extra[c]
    if (x) { const q = new Pen(); for (const l of x[0]) { q.moveTo(l[0]); l.slice(1).forEach(r => q.lineTo(r)) } p.add(q, u); u += x[1] + gap } else if (c === ' ') u += 0.5
    else { const w = word(c, 0); p.add(w.pen, u); u += w.w + gap }
  }
  return { pen: p, w: u - gap }
}

// ---------------------------------------------------------------------------
// The promenade deck round the bowl, the planted bank and the terrace behind the north stand

function deck(p: P, detail: boolean) {
  const flat = (part: Part, g: XY[], z: number | ((q: XY) => number)) => { const h = (q: XY) => typeof z === 'number' ? z : z(q); for (const [a, b, c] of earclip(g)) tri(part, v3(g[a], h(g[a])), v3(g[b], h(g[b])), v3(g[c], h(g[c])), UP) }
  const xy = (th: number, r: number): XY => { const q = pol(th, r, 0); return [q[0], q[1]] }
  const D = detail ? 3.75 : 7.5, inE = 90.7, rev = <T>(g: T[]) => g.slice().reverse()
  /** An upright strip along a line in plan, looking to the left of its run. */
  const fence = (part: Part, g: XY[], z0: number, z1: number) => { for (let i = 0; i + 1 < g.length; i++) quad(part, v3(g[i], z0), v3(g[i + 1], z0), v3(g[i + 1], z1), v3(g[i], z1), [-(g[i + 1][1] - g[i][1]), g[i + 1][0] - g[i][0], 0]) }
  // north edge of the promenade, from the west wall to the east wall
  const edge: XY[] = [O(-inE, 150.5), [-62, 154.6], [-30, 156], [0, 156.2], [30, 155.6], [60, 153.4], O(inE, 148.4)]
  const westIn = [...steps(116.25, 243.75, D), 244.3].map(th => xy(th, rSoffit(th, 0.42) + 0.45)), eastIn = steps(-63.75, 56.25, D).map(th => xy(th, R_ROOF(th) - 2))
  { const [a, b] = westIn, f = (a[0] + 46.7) / (a[0] - b[0]); westIn[0] = [-46.7, mix(a[1], b[1], f)] } // ends in the north stand's side wall
  const ringAt = (ph: number, d: number): XY => O((WALL - d) * Math.cos(ph * RAD), -57 + (100 - d) * Math.sin(ph * RAD))
  // along the lower edge of the old rows, on their own stations
  const S = detail ? 4.5 : 9, wOld = steps(-144, -108, S), eOld = steps(-63, -9, S), edgeW = steps(-180, -144, S).map(a => ringAt(a, 6.95)), edgeE = steps(-9, 0, S).map(a => ringAt(a, 6.95)), hem = (a: number) => ringAt(a, 15.3)
  // front line of the planted bank, the line of its top, the lounge terrace behind the crescent's end
  const front: XY[] = [[74, 121], [70, 129], [62, 135], [50, 141], [25, 146.4], [0, 147.4], [-20, 146.2], [-43, 142.6]]
  const top: XY[] = [[66.4, 113], [62.6, 120.6], [55, 125.6], [44, 130], [22, 133.9], [0, 134.6], [-20, 134.4], [-43.4, 133.4]]
  const wall0 = xy(108.75, NORTH.max!(108.75) - 1.3)
  const zTop = [24.6, 24.6, 24.6, 24.4, 24.2, 24, 24, 24]
  flat(p.steel, [
    ...westIn, ...steps(-111.9, -108.75, 1.2).map(th => xy(th, R_GLASS(th) + 0.25)), xy(-108.75, 119), ...rev(wOld).map(hem), ...rev(edgeW),
    O(-97.2, -57), O(-97.2, -54.5), O(-88, -54.5), O(-88, 54.5), O(-97.3, 54.5), O(-97.3, 141), O(-inE, 141), edge[0], edge[1], edge[2], edge[3], edge[4], edge[5], ...front.slice(1), top[top.length - 1], wall0, [-47.2, 130.9],
  ], DECK)
  flat(p.steel, [...eastIn, xy(56.25, N_EDGE(56.25) - 0.4), top[0], front[0], front[1], edge[5], edge[6], O(inE, 141), O(97.3, 141), O(97.3, 54.5), O(88, 54.5), O(88, -54.5), O(97.2, -54.5), O(97.2, -57), ...rev(edgeE), ...rev(eOld).map(hem)], DECK)
  // its ends over the court
  const w0 = hem(wOld[wOld.length - 1]), e0 = hem(eOld[0])
  fence(p.stone, [xy(-108.75, 119), w0], 0, DECK)
  fence(p.stone, [xy(-108.75, R_COURT(-108.75)), xy(-108.75, 119)], 0, 15)
  fence(p.stone, [e0, eastIn[0]], 0, DECK)
  fence(p.stone, [eastIn[0], xy(-63.75, R_COURT(-63.75))], 0, 15)
  for (const g of [wOld, eOld]) fence(p.steel, rev(g).map(hem), 14.4, DECK)
  // wall that closes the promenade to the north (drawn: the park stands level with it there, the map's ground lies lower)
  const back = edge.map(([x, y]): XY => [x, y - 0.5])
  fence(p.stone, edge, 0, 17.4)
  fence(p.stone, rev(back), DECK, 17.4)
  for (let i = 0; i + 1 < edge.length; i++) quad(p.stone, v3(edge[i], 17.4), v3(edge[i + 1], 17.4), v3(back[i + 1], 17.4), v3(back[i], 17.4), UP)
  for (const [i, h] of [[0, -1], [edge.length - 1, 1]]) quad(p.stone, v3(edge[i], 0), v3(back[i], 0), v3(back[i], 17.4), v3(edge[i], 17.4), [h, 0, 0])
  // bank: a kerb, the slope, its west end
  for (let i = 0; i + 1 < front.length; i++) {
    const [a, b, c, d] = [v3(front[i], 16.9), v3(front[i + 1], 16.9), v3(top[i + 1], zTop[i + 1]), v3(top[i], zTop[i])]
    tri(p.grass, a, b, c, UP); tri(p.grass, a, c, d, UP)
  }
  fence(p.stone, rev(front), DECK, 16.9)
  const [f, t] = [front[front.length - 1], top[top.length - 1]]
  for (const [a, b, c, d] of [[v3(f, DECK), v3(t, DECK), v3(t, 24), v3(f, 16.9)]]) quad(p.stone, a, b, c, d, [-1, 0, 0])
  quad(p.stone, v3(front[0], DECK), v3(top[0], DECK), v3(top[0], zTop[0]), v3(front[0], 16.9), [0.6, -1, 0])
  flat(p.grass, [...top.slice(4), ...rev(steps(86.25, 108.75, D)).map(th => xy(th, NORTH.max!(th) - 1.3))], 24)
  quad(p.stone, v3(t, DECK), v3(wall0, DECK), v3(wall0, 24), v3(t, 24), [-1, 0, 0])
  // terrace: floor, parapet, its end over the promenade, closed under the crescent
  const inner = [xy(56.25, N_EDGE(56.25) - 0.4), xy(56.25, R_GLASS(56.25) + 0.4), xy(58.6, R_GLASS(58.6) + 0.4), onNE(33), onNE(58.9), ...steps(67.5, 90, D).map(th => xy(th, N_EDGE(th) - 0.1))], rim = top.slice(0, 6), zf = 25.6, zr = 26.7
  flat(p.steel, [...inner, ...rev(rim)], zf)
  quad(p.steel, v3([0, 128.6], 23.5), v3(rim[5], 23.5), v3(rim[5], zr), v3([0, 128.6], zr), [-1, 0, 0])
  quad(p.steel, v3([0, 128.6], zf), v3(rim[5], zf), v3(rim[5], zr), v3([0, 128.6], zr), [1, 0, 0])
  fence(p.steel, rev(rim), 22, zr)
  const rin = rim.map(([x, y], i): XY => i ? [i < 5 ? x - 0.2 : x, y - 0.35] : [x - 0.45, y + 0.1])
  fence(p.steel, rin, zf, zr)
  for (let i = 0; i + 1 < rim.length; i++) quad(p.steel, v3(rim[i], zr), v3(rim[i + 1], zr), v3(rin[i + 1], zr), v3(rin[i], zr), UP)
  quad(p.steel, v3(rin[0], zf), v3(rim[0], zf), v3(rim[0], zr), v3(rin[0], zr), [0.4, -1, 0])
  quad(p.stone, v3(inner[0], DECK), v3(rim[0], DECK), v3(rim[0], zr), v3(inner[0], zr), [0.4, -1, 0])
  quad(p.stone, v3(inner[0], zf), v3(rim[0], zf), v3(rim[0], zr), v3(inner[0], zr), [-0.4, 1, 0])
  quad(p.seats, v3(inner[0], 0), v3(eastIn[eastIn.length - 1], 0), v3(eastIn[eastIn.length - 1], DECK), v3(inner[0], DECK), [0.4, -1, 0])
  // planted beds in the promenade on both flanks
  for (const g of [[[-82.5, 92], [-81, 104], [-76, 118], [-67, 131], [-63.5, 133.5], [-65.5, 116], [-74, 104]], [[79.5, 119], [83.4, 100], [84.6, 76], [80.6, 88], [76.6, 103], [75, 112]]] as XY[][]) {
    flat(p.grass, g, DECK + 0.45)
    let A = 0; g.forEach((q, i) => { const w = g[(i + 1) % g.length]; A += q[0] * w[1] - w[0] * q[1] })
    const h = A > 0 ? rev(g) : g; fence(p.stone, [...h, h[0]], DECK, DECK + 0.45)
  }
}

export function build(detail: boolean) {
  const parts: P = { stone: new Part(), seats: new Part(), glass: new Part(), lamp: new Part(), steel: new Part(), tile: new Part(), grass: new Part() }
  stands(parts, detail)
  crescent(parts, detail)
  steelwork(parts, detail)
  old(parts, detail)
  deck(parts, detail)
  // the colonnades are floodlit white after dark (Michel Curi, 10 August 2014)
  const flood = (q: V3, n: V3) => { const e = Math.abs(q[0] - 1.25), s = Math.abs(q[1] + 1.65); return e > 83 && s < 57 && q[2] > 16.8 && q[2] < 34 && n[2] < 0.7 ? 0.8 - (q[2] - 17) * 0.025 : 0 }
  return [
    { part: parts.stone, material: { ...finish('bedford-limestone', 0xe3d9c6), floodlight: flood } },
    { part: parts.seats, material: finish('bears-navy-seats', 0x56617a) },
    { part: parts.glass, material: { name: 'glass', color: 0xb4cfd3, roughness: 0.35 } },
    { part: parts.lamp, material: FLOODLIGHT },
    { part: parts.steel, material: finish('light-steel', 0xd3d8da) },
    { part: parts.tile, material: finish('red-tile', 0xb5705c) },
    { part: parts.grass, material: { name: 'grass-bank', color: 0x9fb487, roughness: 1 } },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail).filter(x => x.part.triangles), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
    const glb = writeGlb('Soldier Field', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', anchor: [41.862324, -87.616696], bearing: 357 })
    const out = new URL(`../models/chi-soldier-field${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1.5e6 : 256000)) console.error('BUDGET EXCEEDED')
  }
}
