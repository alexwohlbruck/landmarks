/**
 * Thalian Hall and Wilmington City Hall, Wilmington, North Carolina (1858,
 * James F. Post after John M. Trimble). One joined building, OSM
 * way/747395001: the city hall behind a Corinthian portico on North Third
 * Street, the theatre behind it with its own porch on Princess Street, and a
 * modern lobby and stage wing along the north and east.
 *
 * Frame: x along the building (east), y north, turned to bearing -5.7; the
 * origin is the centroid of the OSM outline. y = 0 of the GLB is 9.4 m NAVD88,
 * the pavement beside the front steps; the ground climbs to about 2.9 m at
 * the north-east.
 *
 * MEASURED, USGS 3DEP lidar NC_HurFlo_NOAA_14_2020: eaves 17.7, all ridges
 * about 21.05, the firewall between city hall and theatre, lobby wing roof
 * 15.6 and parapet 16.8, east wing roof 12.0 and parapet 13.1, south porch
 * roof 8.5, the front steps. The lidar sits 0.4 m west and 0.6 m south of the
 * OSM outline; the model follows OSM.
 * MEASURED from photos against the lidar: storey lines, window sizes and
 * 5.45 m bay rhythm, column positions, door, porch columns.
 *
 * PHOTOS (evidence)
 * - City Hall-Thalian Hall (Wilmington, NC).JPG and 2.JPG, Sanfranman59, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:City_Hall-Thalian_Hall_(Wilmington,_NC).JPG
 *   https://commons.wikimedia.org/wiki/File:City_Hall-Thalian_Hall_(Wilmington,_NC)_2.JPG
 * - Exterior of Thalian Hall (March 2023) and 2 to 7, DiscoA340, CC BY-SA 4.0 (north side)
 *   https://commons.wikimedia.org/wiki/File:Exterior_of_Thalian_Hall_(March_2023).jpg
 * - Wilmington theater and banking area.JPG, M. Tirrell Rhines, CC BY 3.0 (north-west, from above)
 *   https://commons.wikimedia.org/wiki/File:Wilmington_theater_and_banking_area.JPG
 * - Thalian Hall.jpg, APK, CC BY 4.0 (night) https://commons.wikimedia.org/wiki/File:Thalian_Hall.jpg
 * - HABS NC,65-WILM,4-1, 4-3 and 4-4, William J. Boney, public domain (front, door, south porch)
 *   https://commons.wikimedia.org/wiki/Category:Thalian_Hall
 * - PhC_236_014, State Archives of North Carolina, no known copyright restrictions (south side, 1920s)
 *   https://www.flickr.com/photos/north-carolina-state-archives/54617568109/
 * - USGS NAIP orthophoto, public domain (roofs, glazed strips)
 *
 * ESTIMATED: the lobby's recess depth (4.4 m) and column spacing; the two
 * stoops on the south side (lidar and NAIP show the blocks, the 1920s photo a
 * door). NOT PHOTOGRAPHED: the east wing, left plain.
 *
 * The helpers are exported for ilm-new-hanover-courthouse.
 */
import { join } from 'node:path'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type XY = [number, number]
/** A wall seen from outside: origin, unit right, unit outward normal. */
export type Face = { o: XY; r: XY; n: XY }

export const south = (x: number, y: number): Face => ({ o: [x, y], r: [1, 0], n: [0, -1] })
export const north = (x: number, y: number): Face => ({ o: [x, y], r: [-1, 0], n: [0, 1] })
export const west = (x: number, y: number): Face => ({ o: [x, y], r: [0, -1], n: [-1, 0] })
export const east = (x: number, y: number): Face => ({ o: [x, y], r: [0, 1], n: [1, 0] })
/** A face turned to a compass-free angle, radians counter-clockwise from +x, at radius `r` about `c`. */
export const radial = (c: XY, a: number, r: number): Face => ({
  o: [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r], r: [-Math.sin(a), Math.cos(a)], n: [Math.cos(a), Math.sin(a)],
})
export const at = (f: Face, s: number, z: number, d = 0): V3 => [f.o[0] + f.r[0] * s + f.n[0] * d, f.o[1] + f.r[1] * s + f.n[1] * d, z]

/** A flat convex polygon on a wall, counter-clockwise from outside. */
export function plate(p: Part, f: Face, poly: XY[], d: number) {
  p.cap(poly.map(([s, z]) => at(f, s, z, d)), true)
}
/** The same polygon standing out from the wall, d0 to d1, with its sides. */
export function prism(p: Part, f: Face, poly: XY[], d0: number, d1: number) {
  plate(p, f, poly, d1)
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length]
    p.quad(at(f, a[0], a[1], d0), at(f, b[0], b[1], d0), at(f, b[0], b[1], d1), at(f, a[0], a[1], d1))
  })
}
export const rect = (s0: number, s1: number, z0: number, z1: number): XY[] => [[s0, z0], [s1, z0], [s1, z1], [s0, z1]]
export const bar = (p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = 0) => prism(p, f, rect(s0, s1, z0, z1), d0, d1)
/** Round-headed opening: sill z0, springing zs, half width r. */
export function arched(s: number, r: number, z0: number, zs: number, seg = 8): XY[] {
  const out: XY[] = [[s - r, z0], [s + r, z0]]
  for (let i = 0; i <= seg; i++) out.push([s + r * Math.cos((Math.PI * i) / seg), zs + r * Math.sin((Math.PI * i) / seg)])
  return out
}
/** A semicircular moulding, radii r0 to r1, standing out to d1. */
export function archRing(p: Part, f: Face, s: number, zs: number, r0: number, r1: number, d1: number, seg = 8, inner = true, d0 = 0) {
  const pt = (r: number, i: number): XY => [s + r * Math.cos((Math.PI * i) / seg), zs + r * Math.sin((Math.PI * i) / seg)]
  for (let i = 0; i < seg; i++) {
    const a = pt(r0, i), b = pt(r1, i), c = pt(r1, i + 1), e = pt(r0, i + 1)
    plate(p, f, [a, b, c, e], d1)
    p.quad(at(f, b[0], b[1], d0), at(f, c[0], c[1], d0), at(f, c[0], c[1], d1), at(f, b[0], b[1], d1))
    if (inner) p.quad(at(f, e[0], e[1], d0), at(f, a[0], a[1], d0), at(f, a[0], a[1], d1), at(f, e[0], e[1], d1))
  }
}
/** A box; faces listed in `skip` (any of 'wensbt') are left out, `top` may be another part. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b', top: Part = p) {
  if (!skip.includes('s')) p.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  if (!skip.includes('n')) p.quad([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  if (!skip.includes('w')) p.quad([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (!skip.includes('e')) p.quad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  if (!skip.includes('t')) top.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
  if (!skip.includes('b')) p.quad([x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0])
}
/** A path moved `d` to its right (outside, for a path counter-clockwise round a building). */
export function offset(path: XY[], d: number, closed: boolean): XY[] {
  const n = path.length
  const dir = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  return path.map((q, i) => {
    const u = closed || i > 0 ? dir(path[(i - 1 + n) % n], q) : dir(q, path[i + 1])
    const v = closed || i < n - 1 ? dir(q, path[(i + 1) % n]) : u
    const k = d / (1 + u[0] * v[0] + u[1] * v[1])
    return [q[0] + (u[1] + v[1]) * k, q[1] - (u[0] + v[0]) * k]
  })
}
/** A moulding along a path: out d0 at the bottom, d1 at the top, with its soffit and top. */
export function band(p: Part, path: XY[], z0: number, z1: number, d1: number, closed = false, d0 = d1) {
  const lo = offset(path, d0, closed), hi = offset(path, d1, closed), n = path.length
  const v = (q: XY, z: number): V3 => [q[0], q[1], z]
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n
    p.quad(v(lo[i], z0), v(lo[j], z0), v(hi[j], z1), v(hi[i], z1))
    p.quad(v(path[i], z0), v(path[j], z0), v(lo[j], z0), v(lo[i], z0))
    p.quad(v(hi[i], z1), v(hi[j], z1), v(path[j], z1), v(path[i], z1))
  }
  if (closed) return
  p.quad(v(path[0], z0), v(lo[0], z0), v(hi[0], z1), v(path[0], z1))
  p.quad(v(lo[n - 1], z0), v(path[n - 1], z0), v(path[n - 1], z1), v(hi[n - 1], z1))
}
/** A smooth round shaft or cone; `cap` closes the top. */
export function round(p: Part, c: XY, r0: number, r1: number, z0: number, z1: number, n = 12, cap = false) {
  const slope = (r0 - r1) / (z1 - z0)
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n
    const q = (t: number, r: number, z: number): V3 => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z]
    const m = (t: number): V3 => { const l = Math.hypot(1, slope); return [Math.cos(t) / l, Math.sin(t) / l, slope / l] }
    if (r0 > 0) p.tri(q(a, r0, z0), q(b, r0, z0), q(b, r1, z1), undefined, undefined, undefined, [m(a), m(b), m(b)])
    if (r1 > 0) p.tri(q(a, r0, z0), q(b, r1, z1), q(a, r1, z1), undefined, undefined, undefined, [m(a), m(b), m(a)])
    if (cap) p.tri([c[0], c[1], z1], q(a, r1, z1), q(b, r1, z1))
  }
}
/** A square ring of half width h about a centre. */
export const ring = (c: XY, h: number, z: number): V3[] => [[c[0] - h, c[1] - h, z], [c[0] + h, c[1] - h, z], [c[0] + h, c[1] + h, z], [c[0] - h, c[1] + h, z]]
export const ball = (p: Part, c: XY, z: number, r: number, n = 8) => {
  round(p, c, r * 0.1, r * 0.9, z - r, z - r * 0.4, n)
  round(p, c, r * 0.9, r * 0.9, z - r * 0.4, z + r * 0.4, n)
  round(p, c, r * 0.9, 0, z + r * 0.4, z + r, n)
}

const CY = -1.2 // the front's axis
const X0 = -29.9, X1 = 23.2, XF = -11.5, YS = -16.8, YN = 14.4, YT = 5.2
const EAVE = 17.7, RIDGE = 21.05
const OUT = 0.9
const BAY = 5.45

function build(D: boolean) {
  const stucco = new Part(), grey = new Part(), roof = new Part(), win = new Part(), brown = new Part(), glass = new Part()
  const seg = D ? 10 : 8
  const W = west(X0, CY), So = south(0, YS), No = north(0, YN)

  // --- walls: the city hall block and the theatre share the south wall
  const wall: XY[] = [[XF, YN], [X0, YN], [X0, YS], [X1, YS], [X1, YT], [XF, YT]]
  stucco.loft([wall.map(([x, y]): V3 => [x, y, 0]), wall.map(([x, y]): V3 => [x, y, 16])])
  const old: XY[] = [[XF, YN], [X0, YN], [X0, YS], [X1, YS], [X1, 1.1]]
  stucco.loft([[[X0, YS, 16], [X1, YS, 16], [X1, 1.1, 16], [XF, 1.1, 16], [XF, YN, 16], [X0, YN, 16]], [[X0, YS, EAVE], [X1, YS, EAVE], [X1, 1.1, EAVE], [XF, 1.1, EAVE], [XF, YN, EAVE], [X0, YN, EAVE]]])
  stucco.tri([X1, 1.1, 16], [X1, YT, 16], [X1, 1.1, EAVE])
  band(stucco, old, 2.85, 3.1, 0.14)
  band(stucco, old, 8.0, 8.5, 0.32, false, 0.16)
  band(stucco, old, 14.75, 15.05, 0.2)
  band(stucco, old, 16.35, 16.75, 0.45, false, 0.15)
  band(grey, old, 17.1, EAVE, OUT, false, OUT - 0.12)
  const modillions = (f: Face, s0: number, s1: number) => {
    const n = Math.round((s1 - s0) / 1.0)
    for (let i = 0; i <= n; i++) { const s = s0 + ((s1 - s0) * i) / n; bar(grey, f, s - 0.2, s + 0.2, 16.75, 17.1, 0.72) }
  }
  if (D) {
    modillions(So, X0 + 0.2, X1 - 0.2); modillions(No, -XF + 0.2, -X0 - 0.2)
    modillions(W, CY - YN + 0.2, -9.5); modillions(W, 9.5, CY - YS - 0.2)
  }

  // --- openings and orders
  const upper = (f: Face, s: number, blind = false, hood = true) => {
    if (!blind) {
      plate(win, f, arched(s, 1.2, 8.5, 12.8, seg), 0.05)
      bar(brown, f, s - 0.09, s + 0.09, 8.5, 13.05, 0.11, 0.05)
      if (D) {
        bar(brown, f, s - 1.2, s + 1.2, 10.75, 10.93, 0.1, 0.05)
        archRing(brown, f, s, 12.8, 1.05, 1.2, 0.12, seg, false, 0.05)
        for (const k of [-1, 1]) {
          bar(brown, f, s + k * 1.12 - 0.08, s + k * 1.12 + 0.08, 8.5, 12.8, 0.12, 0.05)
          archRing(brown, f, s + k * 0.55, 12.6, 0.42, 0.54, 0.1, 6, false, 0.05)
        }
        bar(brown, f, s - 1.2, s + 1.2, 8.5, 8.66, 0.12, 0.05)
      }
    }
    if (!hood) return
    archRing(stucco, f, s, 12.8, 1.38, 1.8, 0.28, seg, D)
    for (const k of [-1, 1]) bar(stucco, f, s + k * 1.6 - 0.24, s + k * 1.6 + 0.24, 12.0, 12.8, 0.32)
    if (D) prism(stucco, f, [[s - 0.18, 14.0], [s + 0.18, 14.0], [s + 0.28, 14.75], [s - 0.28, 14.75]], 0, 0.38)
  }
  const lower = (f: Face, s: number) => {
    plate(win, f, rect(s - 1.2, s + 1.2, 3.6, 7.15), 0.05)
    bar(brown, f, s - 0.09, s + 0.09, 3.6, 7.15, 0.11, 0.05)
    if (D) {
      bar(brown, f, s - 1.2, s + 1.2, 5.3, 5.46, 0.1, 0.05)
      for (const k of [-1, 1]) bar(brown, f, s + k * 1.13 - 0.07, s + k * 1.13 + 0.07, 3.6, 7.15, 0.12, 0.05)
      bar(brown, f, s - 1.2, s + 1.2, 7.0, 7.15, 0.12, 0.05)
      bar(stucco, f, s - 1.35, s + 1.35, 3.38, 3.6, 0.2)
    }
  }
  const pilaster = (f: Face, s: number, w = 0.8) => {
    bar(stucco, f, s - w / 2, s + w / 2, 8.5, 14.75, 0.17)
    if (D) bar(stucco, f, s - w / 2 - 0.1, s + w / 2 + 0.1, 14.35, 14.75, 0.27)
  }

  // Front, Third Street: five bays, the door in the middle one.
  for (let i = -2; i <= 2; i++) { upper(W, i * BAY); if (i) lower(W, i * BAY) }
  for (const k of [-1, 1]) { pilaster(W, k * 15.05); pilaster(W, k * 13.75) ; plate(win, W, rect(k * 12.2 - 0.8, k * 12.2 + 0.8, 0.3, 2.3), 0.05) }
  plate(win, W, arched(0, 1.2, 5.6, 6.1, seg), 0.05)
  bar(brown, W, -1.2, 1.2, 3.0, 5.6, 0.09)
  if (D) {
    for (const k of [-1, 1]) { plate(win, W, rect(k * 0.42 - 0.3, k * 0.42 + 0.3, 3.9, 5.2), 0.13); plate(win, W, rect(k * 1.02 - 0.1, k * 1.02 + 0.1, 3.6, 5.2), 0.13) }
    bar(brown, W, -1.25, 1.25, 5.55, 5.75, 0.16, 0.05)
  }
  archRing(stucco, W, 0, 6.1, 1.25, 1.72, 0.3, seg)
  for (const k of [-1, 1]) bar(stucco, W, k * 1.48 - 0.23, k * 1.48 + 0.23, 3.0, 6.1, 0.24)

  // South, Princess Street: three windows, the porch bay, four blind arches.
  const sBays = [-24.55, -19.1, -13.65, -5.5, 2.5, 7.95, 13.4, 18.85]
  sBays.forEach((s, i) => {
    if (i < 3) { upper(So, s); lower(So, s); plate(win, So, rect(s - 0.85, s + 0.85, 1.2, 2.4), 0.05) }
    if (i > 3) upper(So, s, true)
  })
  for (const s of [-29.5, -28.2, -21.8, -16.4, -10.4, -0.6, 5.2, 10.7, 16.1, 21.5, 22.8]) pilaster(So, s)
  // The porch bay's twin lights in one arch, between two hooded panels.
  upper(So, -5.5, true)
  for (const k of [-1, 1]) {
    plate(win, So, arched(-5.5 + k * 0.6, 0.48, 8.6, 12.6, 6), 0.05)
    bar(stucco, So, -5.5 + k * 3.05 - 1.15, -5.5 + k * 3.05 + 1.15, 12.75, 13.1, 0.32)
    if (D) for (const j of [-1, 1]) bar(stucco, So, -5.5 + k * 3.05 + j * 0.9 - 0.16, -5.5 + k * 3.05 + j * 0.9 + 0.16, 12.2, 12.75, 0.24)
  }
  // North side of the city hall.
  for (const s of [13.65, 19.1, 24.55]) { upper(No, s); lower(No, s) }
  for (const s of [12.0, 16.4, 21.8, 28.2, 29.5]) pilaster(No, s)

  // --- roofs: the front's hip, the portico's gable and the theatre's gable, run into each other
  const E = EAVE + 0.02
  const hx0 = X0 - OUT, hx1 = XF + 0.3, hy0 = YS - OUT, hy1 = YN + OUT, rx = -20.8, ry0 = -7.5, ry1 = 5.1
  roof.quad([hx0, hy1, E], [hx0, hy0, E], [rx, ry0, RIDGE], [rx, ry1, RIDGE])
  roof.quad([hx1, hy0, E], [hx1, hy1, E], [rx, ry1, RIDGE], [rx, ry0, RIDGE])
  roof.tri([hx0, hy0, E], [hx1, hy0, E], [rx, ry0, RIDGE])
  roof.tri([hx1, hy1, E], [hx0, hy1, E], [rx, ry1, RIDGE])
  stucco.tri([hx1, YN, E], [hx1, YT, E], [hx1, YT, 16.4]) // sliver over the glazed link
  const tr = -7.4, tx = 18.6, te = X1 + OUT, zN = 16.05
  const yB = tr + ((RIDGE - E) / (RIDGE - zN)) * (YT - tr) // where the north slope falls below the east eave
  roof.quad([rx, hy0, E], [te, hy0, E], [tx, tr, RIDGE], [rx, tr, RIDGE])
  roof.tri([te, hy0, E], [te, yB, E], [tx, tr, RIDGE])
  roof.quad([rx, tr, RIDGE], [tx, tr, RIDGE], [te, yB, E], [te, YT, zN])
  roof.tri([rx, tr, RIDGE], [te, YT, zN], [rx, YT, zN])
  // The firewall between city hall and theatre stands through the slope.
  {
    const f = east(XF + 0.25, 0), top = (y: number) => (y < tr ? E + ((y - hy0) / (tr - hy0)) * (RIDGE - E) : RIDGE - ((y - tr) / (YT - tr)) * (RIDGE - zN))
    const seq = [YS - 0.5, tr, 1.5]
    for (let i = 0; i < 2; i++) prism(stucco, f, [[seq[i], top(seq[i]) - 0.3], [seq[i + 1], top(seq[i + 1]) - 0.3], [seq[i + 1], top(seq[i + 1]) + 0.65], [seq[i], top(seq[i]) + 0.65]], -0.4, 0)
    const b = west(XF - 0.15, 0)
    for (let i = 0; i < 2; i++) plate(stucco, b, [[-seq[i + 1], top(seq[i + 1]) - 0.3], [-seq[i], top(seq[i]) - 0.3], [-seq[i], top(seq[i]) + 0.65], [-seq[i + 1], top(seq[i + 1]) + 0.65]], 0)
  }

  // --- the portico
  const PX = -34.0, PH = 8.55, PO = 0.75, PF = 3.0
  box(stucco, PX, X0, CY - PH, CY + PH, 14.95, 17.1, 'et')
  const pp: XY[] = [[X0 - OUT, CY + PH], [PX, CY + PH], [PX, CY - PH], [X0 - OUT, CY - PH]]
  band(stucco, pp, 15.6, 15.8, 0.12)
  band(grey, pp, 17.1, EAVE, PO, false, PO - 0.1)
  if (D) {
    const f = west(PX, CY), n = 17
    for (let i = 0; i <= n; i++) { const s = -PH + 0.2 + ((2 * PH - 0.4) * i) / n; bar(grey, f, s - 0.2, s + 0.2, 16.75, 17.1, 0.6) }
    for (const g of [south(0, CY - PH), north(0, CY + PH)]) for (let i = 0; i < 4; i++) { const s = g.r[0] * (PX + 0.2 + i * 1.0); bar(grey, g, s - 0.2, s + 0.2, 16.75, 17.1, 0.6) }
  }
  {
    const f = west(PX, CY), h = PH + PO, top = RIDGE + 0.3, t = 0.72
    plate(stucco, f, [[-h, EAVE], [h, EAVE], [0, top]], 0.02)
    for (const k of [-1, 1]) {
      const poly: XY[] = [[k * h, EAVE], [0, top], [0, top - t], [k * (h - t * 2.6), EAVE]]
      prism(grey, f, k > 0 ? poly : [...poly].reverse(), 0.02, PO)
      if (D) for (let i = 1; i < 9; i++) { // raking modillions
        const s = (i / 9) * (h - 1.6), z = top - t - (s / h) * (top - EAVE)
        prism(grey, f, [[k * s - 0.18, z - 0.3], [k * s + 0.18, z - 0.3], [k * s + 0.18, z + 0.1], [k * s - 0.18, z + 0.1]], 0.02, PO - 0.18)
      }
    }
    const xf = PX - PO, y0 = CY - h, y1 = CY + h
    roof.quad([xf, y0, E], [rx, y0, E], [rx, CY, top], [xf, CY, top])
    roof.quad([rx, y1, E], [xf, y1, E], [xf, CY, top], [rx, CY, top])
  }
  for (const k of [-1.5, -0.5, 0.5, 1.5]) {
    const c: XY = [PX + 0.72, CY + k * BAY]
    box(stucco, c[0] - 0.85, c[0] + 0.85, c[1] - 0.85, c[1] + 0.85, PF, PF + 0.25)
    round(stucco, c, 0.78, 0.66, PF + 0.25, PF + 0.6, D ? 16 : 10, true)
    if (D) { // flutes
      const n = 40, sec = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n, q = i % 2 ? r * 0.92 : r; return [c[0] + q * Math.cos(a), c[1] + q * Math.sin(a), z] })
      stucco.loft([sec(0.62, PF + 0.6), sec(0.53, 13.45)])
    } else round(stucco, c, 0.62, 0.53, PF + 0.6, 13.45, 12)
    capital(c, 0.55, 13.45, 14.95)
  }
  function capital(c: XY, r: number, z0: number, z1: number) {
    const h = z1 - z0, n = D ? 12 : 8
    round(grey, c, r * 1.05, r * 1.5, z0, z0 + h * 0.36, n, true)
    if (D) round(grey, c, r * 1.12, r * 1.62, z0 + h * 0.36, z0 + h * 0.66, n, true)
    grey.loft([ring(c, r * 1.05, z0 + h * (D ? 0.66 : 0.36)), ring(c, r * 1.85, z0 + h * 0.88), ring(c, r * 1.85, z1)])
    grey.cap(ring(c, r * 1.85, z1), true)
  }
  for (const k of [-1.5, 1.5]) { // antae behind the outer columns
    bar(stucco, W, k * BAY - 0.55, k * BAY + 0.55, PF, 13.5, 0.4)
    prism(grey, W, [[k * BAY - 0.55, 13.5], [k * BAY + 0.55, 13.5], [k * BAY + 0.9, 14.95], [k * BAY - 0.9, 14.95]], 0, 0.6)
  }
  // Floor, red granite steps, end blocks and their lamps.
  box(stucco, -34.9, X0, CY - 9.9, CY + 9.9, 0, PF, 'be', brown)
  const n = D ? 11 : 5
  for (let i = 0; i < n; i++) { const x = -39.3 + ((39.3 - 34.9) * i) / n; box(brown, x, -34.9, CY - 7.9, CY + 7.9, i ? (PF * i) / n : 0, (PF * (i + 1)) / n, 'be') }
  for (const k of [-1, 1]) {
    const y0 = CY + k * 8.9 - 1, y1 = y0 + 2
    box(brown, -36.9, -34.9, y0, y1, 0, 3.3, 'b')
    box(stucco, -39.3, -36.9, y0 + 0.2, y1 - 0.2, 0, 1.0, 'be')
    const c: XY = [-35.9, CY + k * 8.9]
    round(grey, c, 0.2, 0.09, 3.3, 4.7, 8)
    ball(stucco, c, 4.98, 0.33, D ? 10 : 6)
  }

  // --- the theatre's porch on Princess Street
  {
    const px0 = -9.95, px1 = -1.05, py = -20.3, wy = YS
    box(stucco, px0, px1, py, wy, 0, PF, 'bn')
    box(stucco, px0 + 0.1, px1 - 0.1, py + 0.1, wy, 7.35, 8.1, 'nt')
    const p: XY[] = [[px0 + 0.1, wy], [px0 + 0.1, py + 0.1], [px1 - 0.1, py + 0.1], [px1 - 0.1, wy]]
    band(grey, p, 8.1, 8.45, 0.42, false, 0.25)
    roof.quad([px0, py, 8.46], [px1, py, 8.46], [px1, wy, 8.7], [px0, wy, 8.7])
    for (const s of [-4.0, -1.75, 1.75, 4.0]) {
      const c: XY = [-5.5 + s, py + 0.45]
      box(stucco, c[0] - 0.28, c[0] + 0.28, c[1] - 0.28, c[1] + 0.28, PF, PF + 0.25)
      round(stucco, c, 0.21, 0.17, PF + 0.25, 6.95, D ? 12 : 8)
      stucco.loft([ring(c, 0.16, 6.95), ring(c, 0.3, 7.35)])
    }
    // Panelled doors: a pair between two singles.
    for (const [a, b] of [[-3.4, -2.2], [-1.15, 1.15], [2.2, 3.4]]) {
      bar(brown, So, -5.5 + a, -5.5 + b, PF, 6.1, 0.08)
      if (D && b - a > 2) bar(stucco, So, -5.53, -5.47, PF, 6.1, 0.1, 0.08)
    }
    const m = D ? 10 : 4, y1 = -24.4, zg = 0.9
    for (let i = 0; i < m; i++) { const y = y1 + ((py - y1) * i) / m; box(stucco, px0 + 0.8, px1 - 0.8, y, py, i ? zg + ((PF - zg) * i) / m : 0, zg + ((PF - zg) * (i + 1)) / m, 'bn') }
    for (const x of [px0, px1 - 0.8]) { box(stucco, x, x + 0.8, -21.9, py, 0, 3.3, 'b'); box(stucco, x, x + 0.8, -23.4, -21.9, 0, 2.4, 'bn'); box(stucco, x, x + 0.8, -24.7, -23.4, 0, 1.6, 'bn') }
  }
  // Two stoops at the theatre's side doors.
  for (const [x, z] of [[7.95, 2.4], [18.85, 3.0]]) {
    box(stucco, x - 1.1, x + 1.1, -18.4, YS, 0, z, 'bn')
    bar(brown, So, x - 0.6, x + 0.6, z, z + 2.3, 0.08)
  }

  // --- the modern lobby wing over its open ground floor, north
  const LX0 = -7.8, LX1 = 24.6, LY0 = 8.0, LY1 = 19.0, SOF = 7.5, RY = 14.6, FL = 3.1
  const PT = 16.8, RF = 15.6, th = 0.35
  const parapet = (x0: number, x1: number, y0: number, y1: number, z0: number, zr: number, z1: number, skip = 'b') => {
    box(stucco, x0, x1, y0, y1, z0, z1, skip + 't')
    roof.quad([x0 + th, y0 + th, zr], [x1 - th, y0 + th, zr], [x1 - th, y1 - th, zr], [x0 + th, y1 - th, zr])
    const o: V3[] = [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], i: V3[] = [[x0 + th, y0 + th, z1], [x1 - th, y0 + th, z1], [x1 - th, y1 - th, z1], [x0 + th, y1 - th, z1]]
    const low = i.map(([x, y]): V3 => [x, y, zr])
    for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; stucco.quad(o[k], o[l], i[l], i[k]); stucco.quad(low[l], low[k], i[k], i[l]) }
  }
  parapet(LX0, LX1, LY0, LY1, SOF, RF, PT, '')
  box(grey, LX0 + 0.1, 13.4, YT, RY, 0, SOF, 'btse')
  box(stucco, 13.4, LX1, YT, RY, 0, SOF, 'btsw')
  box(stucco, LX0, LX1, RY, LY1, 0, FL, 'bs')
  if (D) { box(stucco, LX0 + 0.6, LX1, LY1, LY1 + 0.4, 0, FL - 0.2, 'bs'); box(stucco, LX0 + 0.6, 12, LY1 + 0.4, LY1 + 0.8, 0, FL - 0.4, 'bs') }
  for (let i = 0; i < 6; i++) round(stucco, [LX0 + 0.55 + (i * (LX1 - LX0 - 1.1)) / 5, LY1 - 0.5], 0.33, 0.33, FL, SOF, D ? 14 : 8)
  const R = north(0, RY), L = north(0, LY1), Lw = west(LX0, 0)
  plate(win, R, rect(-6.2, 0.6, FL, 6.4), 0.05)
  if (D) for (const s of [-6.2, -4.5, -2.8, -1.1, 0.6]) bar(stucco, R, s - 0.06, s + 0.06, FL, 6.4, 0.1, 0.05)
  bar(stucco, L, -LX1, -LX0, 8.45, 8.6, 0.06)
  if (D) { // joints between the big stucco panels
    bar(stucco, L, -LX1, -LX0, 15.2, 15.3, 0.05)
    for (let i = 1; i < 7; i++) { const s = -LX1 + (i * (LX1 - LX0)) / 7; bar(stucco, L, s - 0.05, s + 0.05, 8.6, i % 2 ? 15.2 : 13.6, 0.05) }
  }
  plate(win, Lw, rect(-17.1, -15.4, 12.2, 14.7), 0.05)
  if (D) bar(stucco, Lw, -16.3, -16.2, 12.2, 14.7, 0.1, 0.05)
  // The glazed link and the strip of skylights between old walls and new.
  box(stucco, XF, LX0, YT, 13.4, 0, 15.9, 'bstwe')
  const K = north(0, 13.4)
  plate(win, K, rect(-LX0 + 0.15, -XF - 0.05, 8.4, 15.4), 0.05)
  plate(win, K, rect(-LX0 + 0.3, -XF - 0.3, 2.6, 6.6), 0.05)
  if (D) { bar(stucco, K, 9.55, 9.67, 8.4, 15.4, 0.11, 0.05); for (const z of [10.6, 12.9]) bar(stucco, K, -LX0 + 0.15, -XF - 0.05, z, z + 0.12, 0.11, 0.05) }
  glass.quad([XF, YT, 16.4], [LX0, YT, 15.95], [LX0, 13.4, 15.95], [XF, 13.4, 16.4])
  stucco.tri([LX0, 13.4, 15.9], [XF, 13.4, 15.9], [XF, 13.4, 16.4])
  glass.quad([LX0, YT, 16.0], [15, YT, 16.0], [15, LY0, 15.7], [LX0, LY0, 15.7])
  box(stucco, LX0, 15, YT, LY0, 11, 15.7, 'btnws')
  if (D) for (let i = 1; i < 12; i++) { const x = LX0 + (i * (15 - LX0)) / 12; stucco.quad([x - 0.08, YT, 16.05], [x + 0.08, YT, 16.05], [x + 0.08, LY0, 15.75], [x - 0.08, LY0, 15.75]) }

  // --- the lower east wing
  parapet(X1, 31.0, -15.8, 16.2, 0, 12.0, 13.1)
  roof.quad([15, YT, 12], [X1, YT, 12], [X1, LY0, 12], [15, LY0, 12])

  // The front above its steps is floodlit after dark; the steps and the rest are not.
  const floodlight = (p: V3, m: V3) => (p[0] < X0 + 0.5 && p[2] > 2.5 && m[2] < 0.5 ? 0.55 : 0)
  return writeGlb('ilm-thalian-hall', [
    { part: stucco, material: { ...finish('thalian-stucco', 0xf1ece0), floodlight } },
    { part: grey, material: { ...finish('thalian-cornice', 0xa3a7a5), floodlight } },
    { part: roof, material: finish('thalian-roof', 0xcdd2d3) },
    { part: win, material: PALETTE.window },
    { part: brown, material: finish('thalian-granite', 0x86685d) },
    { part: glass, material: PALETTE.glass },
  ])
}

if (import.meta.main) {
  for (const [D, file] of [[false, 'ilm-thalian-hall.glb'], [true, 'ilm-thalian-hall.detail.glb']] as const) {
    const glb = build(D)
    await Bun.write(join(import.meta.dir, '../models', file), glb)
    console.log(file, glb.length)
  }
}
