/**
 * Asheville High School, 419 McDowell Street, Asheville (Douglas
 * Ellington, 1927-1929; dates and architect from Wikipedia) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-asheville-high-school.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; catalog bearing 0. Each block is
 * built in its own turned Frame. Anchor = mean of the corners of OSM
 * way/273511338. y = 0 is the lowest ground, at the gym's south corner; the
 * front drive is about 7 m up and the court at the back 11 m.
 *
 * What makes it recognisable: pink granite walls; the hexagonal tower with
 * its brick-striped crown, concave tiled cap and stacked green copper finial;
 * three hipped, red-tiled wings fanning out 120 degrees apart; the round
 * arched porch and broad steps between two of them; the gabled auditorium
 * stage, the gymnasium and the shop block at the wings' ends.
 *
 * Evidence
 * - OSM: way/273511338, no parts. One outline holds the 1929 building and the
 *   1970 concrete addition north of the hub, which is joined to it by a
 *   glazed bridge, so that is modelled too. Free-standing campus buildings
 *   are separate ways and are not.
 * - Lidar: USGS 3DEP NC_Phase5_Buncombe_2017, 0.5 m grid, moved 0.5 m west
 *   and 1 m north onto the OSM outline (best overlap). Model height = height
 *   over ground_min less 12.8, which puts y = 0 on the map's
 *   terrain at its lowest under the footprint. Measured: every eave, ridge, flat roof and
 *   parapet, the wings' edges, roof slopes, the hexagon, the steps, the
 *   covered ways and the bridge's roof.
 * - USGS NAIP aerial: roof colours, skylight strips, the plan of the links.
 * - Scaled from the photos to the lidar heights: windows, bays, the arch, the
 *   crown's courses (Docjen's close-up), stripes, doors, downpipes.
 * - Estimated: skylight sizes, canopy posts, the bridge's underside and piers.
 * - Look-only references: none.
 *
 * Photos (evidence)
 * - Warren LeMay, Asheville High School, Asheville, NC (45917759784).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45917759784).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45917757424).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45917757424).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45917750434).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45917750434).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45727615485).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45727615485).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (31701043377).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(31701043377).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45727611455).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45727611455).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (46590032502).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(46590032502).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45727630805).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45727630805).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45727593735).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45727593735).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45727592535).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45727592535).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45727597065).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45727597065).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45727597945).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45727597945).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45727599915).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45727599915).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45727601635).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45727601635).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (31701039087).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(31701039087).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45727596225).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45727596225).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45917723454).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45917723454).jpg
 * - Warren LeMay, Asheville High School, Asheville, NC (45727593195).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School,_Asheville,_NC_(45727593195).jpg
 * - Elizabeth H. Jones, Asheville High School.jpg, CC BY-SA 4.0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School.jpg
 * - Jen G. Bowen, Asheville HS.jpg, CC BY-SA 3.0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_HS.jpg
 * - Elisa.rolle, Asheville High School 02.JPG, CC BY-SA 4.0:
 *   https://commons.wikimedia.org/wiki/File:Asheville_High_School_02.JPG
 *
 * Doubts: no photo shows the gym's south-east end and south-west side, the
 * shop block's three outer sides or the north and east sides of the later
 * building, so those are plain. The entrance pavilion by the gym is fitted to
 * one direction of view. The clock face and carved name are plain panels.
 *
 * The solid and frame helpers exported here are also used by avl-kenilworth-inn.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, save, Wall, type P2 } from './avl-ymi-building'

// ---- helpers, also used by avl-kenilworth-inn

/** The closed convex solid around `pts`; `pick` chooses the part for each face by its outward normal (null leaves it out). */
export function hull(pts: V3[], pick: Part | ((n: V3) => Part | null)) {
  const P = pts.filter((a, i) => !pts.slice(0, i).some((b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1e-3))
  const done: V3[] = [], off: number[] = []
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) for (let k = j + 1; k < P.length; k++) {
    const a = P[i], e = P[j].map((x, q) => x - a[q]), f = P[k].map((x, q) => x - a[q])
    let n: V3 = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]
    const l = Math.hypot(...n)
    if (l < 1e-6) continue
    n = n.map((x) => x / l) as V3
    const s = P.map((p) => (p[0] - a[0]) * n[0] + (p[1] - a[1]) * n[1] + (p[2] - a[2]) * n[2])
    const hi = Math.max(...s), lo = Math.min(...s)
    if (hi > 2e-3 && lo < -2e-3) continue
    if (hi > 2e-3) n = n.map((x) => -x) as V3
    const d = n[0] * a[0] + n[1] * a[1] + n[2] * a[2]
    if (done.some((m, q) => m[0] * n[0] + m[1] * n[1] + m[2] * n[2] > 1 - 1e-6 && Math.abs(off[q] - d) < 4e-3)) continue
    done.push(n); off.push(d)
    const part = typeof pick === 'function' ? pick(n) : pick
    if (!part) continue
    const on = P.filter((_, q) => Math.abs(s[q]) <= 2e-3)
    if (n[2] < -0.99 && on[0][2] < 0.01) continue // stands on the ground
    const c = [0, 1, 2].map((q) => on.reduce((t, p) => t + p[q], 0) / on.length)
    const u = on[0].map((x, q) => x - c[q]), v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]]
    const ang = (p: V3) => Math.atan2((p[0] - c[0]) * v[0] + (p[1] - c[1]) * v[1] + (p[2] - c[2]) * v[2], (p[0] - c[0]) * u[0] + (p[1] - c[1]) * u[1] + (p[2] - c[2]) * u[2])
    face(part, [...on].sort((p, q) => ang(p) - ang(q)), n)
  }
}
export const lift = (q: P2[], z: number): V3[] => q.map(([x, y]) => [x, y, z])
/** A convex plan extruded, closed top and bottom. */
export const slab = (q: P2[], z0: number, z1: number, pick: Part | ((n: V3) => Part | null)) => hull([...lift(q, z0), ...lift(q, z1)], pick)
/** A sloping sheet of thickness `t`, hung below the given top points. */
export const sheet = (top: V3[], t: number, pick: Part | ((n: V3) => Part | null)) => hull([...top, ...top.map(([x, y, z]) => [x, y, z - t] as V3)], pick)
export const byUp = (up: Part, side: Part) => (n: V3) => (n[2] > 0.3 ? up : side)

/** A block's own plan frame: u along it, v to its left, turned `deg` anticlockwise from east. */
export class Frame {
  c: number; s: number
  constructor(public x: number, public y: number, public deg: number) { this.c = Math.cos((deg * Math.PI) / 180); this.s = Math.sin((deg * Math.PI) / 180) }
  p(u: number, v: number): P2 { return [this.x + this.c * u - this.s * v, this.y + this.s * u + this.c * v] }
  q(u: number, v: number, z: number): V3 { return [...this.p(u, v), z] }
  rect(u0: number, u1: number, v0: number, v1: number): P2[] { return [this.p(u0, v0), this.p(u1, v0), this.p(u1, v1), this.p(u0, v1)] }
  box(part: Part | ((n: V3) => Part | null), u0: number, u1: number, v0: number, v1: number, z0: number, z1: number) { slab(this.rect(u0, u1, v0, v1), z0, z1, part) }
  /** The wall facing +v (side 1) or -v (side -1) at `v`. `at(u)` gives the wall's own coordinate. */
  side(side: 1 | -1, v: number) { return new Side(new Wall(this.p(0, v), this.p(side < 0 ? 1 : -1, v)), side < 0 ? 1 : -1) }
  /** The wall facing +u (1) or -u (-1) at `u`; its coordinate is v. */
  end(side: 1 | -1, u: number) { return new Side(new Wall(this.p(u, 0), this.p(u, side > 0 ? 1 : -1)), side) }
}
export class Side {
  constructor(public w: Wall, public k: number) {}
  rect(p: Part, a: number, b: number, z0: number, z1: number, d = 0.05, from = 0) {
    const [x, y] = this.k > 0 ? [a, b] : [-b, -a]
    this.w.rect(p, x, y, z0, z1, d, from)
  }
  put(p: Part, s: P2[], d = 0.05, from = 0) { this.w.put(p, s.map(([a, z]) => [a * this.k, z] as P2), d, from) }
}

// ---- the school
const ID = 'avl-asheville-high-school'
const Z = (lidar: number) => lidar - 12.8 // lidar height over ground_min → model height
const DX = -0.5, DY = 1 // lidar plan → OSM plan
const at = (x: number, y: number, deg: number) => new Frame(x + DX, y + DY, deg)
const pt = (x: number, y: number): P2 => [x + DX, y + DY]

function build(det: boolean) {
  const m = { granite: new Part(), tile: new Part(), pale: new Part(), roof: new Part(), green: new Part(), window: new Part() }
  const roofed = (n: V3) => (n[2] > 0.99 ? m.roof : n[2] > 0.05 ? m.tile : m.granite)
  const flat = byUp(m.roof, m.granite)

  /** A sash window: glass, and close up a green frame, mullion and meeting rail. */
  const win = (s: Side, c: number, w: number, z0: number, z1: number, d = 0) => {
    if (det) s.rect(m.green, c - w / 2 - 0.1, c + w / 2 + 0.1, z0 - 0.06, z1 + 0.1, d + 0.03)
    s.rect(m.window, c - w / 2, c + w / 2, z0, z1, d + 0.055)
    if (!det) return
    s.rect(m.pale, c - w / 2 - 0.15, c + w / 2 + 0.15, z0 - 0.24, z0 - 0.06, d + 0.1)
    if (w > 1.4) s.rect(m.green, c - 0.07, c + 0.07, z0, z1, d + 0.075)
    if (z1 - z0 > 1.7) s.rect(m.green, c - w / 2, c + w / 2, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, d + 0.075)
  }
  /** Bays of windows, storey over storey, with the paler ribbed panel between the top two. */
  const bays = (s: Side, us: number[], w: number, rows: [number, number][], panel = true) => {
    for (const c of us) {
      rows.forEach(([a, b]) => win(s, c, w, Z(a), Z(b)))
      if (panel && rows.length > 1) s.rect(m.pale, c - w / 2 - 0.05, c + w / 2 + 0.05, Z(rows[1][1]) + 0.12, Z(rows[0][0]) - 0.26, 0.03)
    }
  }
  const pipe = (s: Side, u: number, z0: number, z1: number) => { if (det) s.rect(m.tile, u - 0.13, u + 0.13, Z(z0), Z(z1), 0.16) }
  const run = (a: number, step: number, n: number) => Array.from({ length: n }, (_, i) => a + step * i)
  const cornice = (f: Frame, u0: number, u1: number, v0: number, v1: number, z: number) => f.box(m.pale, u0 - 0.18, u1 + 0.18, v0 - 0.18, v1 + 0.18, z - 0.42, z + 0.06)
  /** A long classroom wing: stone box, coping, hipped tile roof with a flat deck of skylights. */
  const wing = (f: Frame, u0: number, u1: number, v0: number, v1: number, eave: number, top: number, inset: number, i0: number, i1: number, lights: number[]) => {
    const e = Z(eave), t = Z(top)
    f.box(m.granite, u0, u1, v0, v1, 0, e); cornice(f, u0, u1, v0, v1, e)
    hull([...lift(f.rect(u0, u1, v0, v1), e + 0.05), ...lift(f.rect(u0 + i0, u1 - i1, v0 + inset, v1 - inset), t)], roofed)
    const c = (v0 + v1) / 2
    for (const u of lights) f.box(m.roof, u - 1.5, u + 1.5, c - 0.9, c + 0.9, t - 0.1, t + 0.75)
  }

  // West wing: three storeys to the lawn, two to the uphill court.
  const W = at(0, 0, -5)
  wing(W, -40.6, 1, -6.2, 14.7, 33.8, 37.9, 7.3, 7.3, 7.3, [-29, -20.5, -12])
  const wS = W.side(-1, -6.2), wN = W.side(1, 14.7)
  const deep: [number, number][] = [[30.4, 32.7], [26.4, 28.8], [22.1, 24.4]]
  bays(wS, run(-36.6, 2.95, 12), 1.75, deep); for (const [a, b] of deep) win(wS, -39.3, 0.8, Z(a), Z(b))
  bays(wN, run(-37.4, 2.95, 12), 1.75, [[30.2, 32.6], [25.6, 28]])
  for (const u of [-38.2, -29.2, -17.4, -5.6]) { pipe(wS, u, 19.6, 33.4); pipe(wN, u, 24.3, 33.4) }
  // Its west end above the lower link.
  win(W.end(-1, -40.6), 11.5, 1, Z(30.4), Z(32.4))

  // South-east wing, three storeys on both sides; the end wall is blank stone.
  const S = at(12, 0, -65)
  wing(S, 11.5, 52.7, -9.7, 11.2, 33.9, 37.7, 7, 7, 7, [22, 31.5, 41])
  const sE = S.side(1, 11.2), sW = S.side(-1, -9.7), sb = run(17.6, 2.88, 12)
  bays(sE, sb, 1.75, deep); bays(sW, sb, 1.75, deep)
  for (const u of [14, 51.3]) for (const [a, b] of deep.slice(0, u < 20 ? 2 : 3)) { win(sE, u, 0.9, Z(a), Z(b)); win(sW, u, 0.9, Z(a), Z(b)) }
  for (const u of [15.7, 24.8, 36.3, 50.4]) { pipe(sE, u, 19.4, 33.5); pipe(sW, u, 19, 33.5) }

  // North-east wing: the auditorium, with its taller stage house at the far end.
  const N = at(20, 10, 55)
  wing(N, 1.5, 38.8, -11.7, 12.3, 33.9, 39.6, 10, 10, 0, [13, 21.5, 30])
  const nE = N.side(-1, -11.7), nW = N.side(1, 12.3), nb = run(10.4, 4, 7)
  bays(nE, nb, 1.9, [[30.4, 32.4], [25.4, 27.9]]); for (const u of nb) if (u < 13 || u > 20) win(nE, u, 1.9, Z(20.95), Z(22.9))
  bays(nW, nb, 1.8, [[30.4, 32.4], [28, 29.2]], false)
  for (const [a, b] of [[29.4, 32.4], [24.6, 27.6]]) win(nE, 4.4, 1, Z(a), Z(b))
  for (const u of [7.2, 16.4, 28.4, 36.6]) { pipe(nE, u, 20.6, 33.5); pipe(nW, u, 27.9, 33.5) }
  // side entrance canopy and glazed doors under the second and third bays
  for (const c of [14.6, 18.4]) win(nE, c, 2, Z(20.8), Z(23.2))
  N.box(m.green, 12.6, 20.4, -16, -11.6, Z(23.9), Z(24.25))
  for (const u of [13, 20]) N.box(m.green, u - 0.15, u + 0.15, -15.7, -15.4, 0, Z(24))
  // stage house: a gabled block between two lean-tos
  const st = (v: number, z: number) => [N.q(38.7, v, z), N.q(49.8, v, z)]
  hull([...st(-8.7, 0), ...st(8.2, 0), ...st(-8.7, Z(37.65)), ...st(8.2, Z(37.65)), ...st(-0.25, Z(42.4))], (n) => (n[2] > 0.05 ? m.tile : m.granite))
  for (const [a, b, zb, za] of [[-11.7, -8.6, 33.4, 32.2], [11.3, 8.1, 33.9, 32.2]]) {
    hull([...st(a, 0), ...st(b, 0), ...st(a, Z(za)), ...st(b, Z(zb))], (n) => (n[2] > 0.05 ? m.tile : m.granite))
    N.box(m.pale, 38.6, 49.95, Math.min(a, a - Math.sign(b - a) * 0.16), Math.max(a, a - Math.sign(b - a) * 0.16), Z(za) - 0.4, Z(za) + 0.05)
  }
  N.box(m.granite, 48.2, 49.7, -1.1, 0.7, Z(41), Z(43.6))
  const nEnd = N.end(1, 49.8)
  for (const v of [-4.4, 4]) nEnd.rect(m.window, v - 0.18, v + 0.18, Z(27.5), Z(36), 0.05)
  for (const u of [41.6, 46.6]) for (const [a, b] of [[29.6, 30.9], [26, 27.3]]) win(nE, u, 1, Z(a), Z(b))
  nE.rect(m.pale, 43.2, 45, Z(21.2), Z(24.1), 0.04); nE.rect(m.green, 43.45, 44.75, Z(21.2), Z(23.8), 0.07)
  // the covered way along the court side
  N.box(m.green, 2.5, 27.5, 12.2, 15.8, Z(27.25), Z(27.6)); N.box(m.green, 27.5, 44.5, 12.2, 15.8, Z(26.45), Z(26.8))
  for (const u of det ? run(3.5, 5, 9) : [3.5, 13.5, 23.5, 33.5, 43.5]) N.box(m.green, u - 0.16, u + 0.16, 15.1, 15.4, 0, Z(u < 27.5 ? 27.3 : 26.5))

  // ---- the hub: a hexagonal tower whose three back faces carry the arms to the wings
  const hub = pt(12.95, 2.5), T = new Frame(hub[0], hub[1], -5)
  const hex = (r: number, z: number): V3[] => Array.from({ length: 6 }, (_, i) => { const a = ((60 * i + 30) * Math.PI) / 180; return T.q(r * Math.cos(a), r * Math.sin(a), z) })
  const drum = (part: Part, r0: number, r1: number, z0: number, z1: number) => hull([...hex(r0, z0), ...hex(r1, z1)], part)
  const R = 6.4, AP = R * Math.cos(Math.PI / 6)
  drum(m.granite, R, R, 0, Z(45.1))
  drum(m.pale, R + 0.22, R + 0.12, Z(41.5), Z(42.1))
  drum(m.pale, R + 0.1, R + 0.1, Z(44.25), Z(44.5)); drum(m.pale, R + 0.05, R + 0.05, Z(44.9), Z(45.15)); drum(m.green, R + 0.16, R + 0.16, Z(45.12), Z(45.35))
  // the concave tiled cap, its courses taken from the close-up photo
  const cap: [number, number][] = [[1, 45.35], [0.71, 46.35], [0.43, 47.25], [0.25, 48.1], [0.17, 49.05]]
  for (let i = 0; i < cap.length - 1; i++) hull([...hex(cap[i][0] * R, Z(cap[i][1])), ...hex(cap[i + 1][0] * R, Z(cap[i + 1][1]))], m.tile)
  // stacked copper fins and the pyramid point
  const fins = det ? 8 : 4, h = 2.15 / fins
  drum(m.green, 0.86, 0.6, Z(49), Z(51.2))
  for (let i = 0; i < fins; i++) { const r = 1.12 - (0.32 * i) / (fins - 1), z = Z(49.05) + i * h; drum(m.green, r, r - 0.3, z, z + h * 0.72) }
  hull([...hex(0.86, Z(51.15)), T.q(0, 0, Z(52.4))], m.green)
  // brick stripes under the frieze, on all six faces
  for (let i = 0; i < 6; i++) {
    const f = new Frame(hub[0], hub[1], -5 + 60 * i), e = f.end(1, AP), n = det ? 7 : 4, half = R / 2 - 0.45
    for (let j = 0; j < n; j++) { const c = -half + (2 * half * j) / (n - 1); e.rect(m.tile, c - (det ? 0.17 : 0.24), c + (det ? 0.17 : 0.24), Z(42.2), Z(44.15), 0.05) }
    if (det) for (let j = 0; j < 13; j++) { const c = -half - 0.15 + ((2 * half + 0.3) * j) / 12; e.rect(m.tile, c - 0.1, c + 0.1, Z(44.52), Z(44.88), 0.05) }
  }
  const tE = T.end(1, AP)
  win(tE, 0, 2, Z(32.2), Z(36.6))
  // the clock in its pointed stone panel
  tE.put(m.pale, [[-1.1, Z(36.9)], [1.1, Z(36.9)], [1.1, Z(38.9)], [0.5, Z(39.9)], [-0.5, Z(39.9)], [-1.1, Z(38.9)]], 0.1)
  tE.put(m.green, Array.from({ length: 12 }, (_, i) => [0.72 * Math.cos((i * Math.PI) / 6), Z(38.35) + 0.72 * Math.sin((i * Math.PI) / 6)] as P2), 0.14)

  // three arms, each with a low hipped roof and three narrow windows a side
  for (const [deg, far] of [[175, 13.4], [-65, 14], [55, 12.4]]) {
    const f = new Frame(hub[0], hub[1], deg), b = 3.3, z = Z(37.9)
    f.box(m.granite, 4, far, -b, b, 0, z); f.box(m.pale, 4, far + 0.15, -b - 0.15, b + 0.15, z - 0.35, z + 0.04)
    hull([...lift(f.rect(4, far, -b, b), z + 0.03), f.q(4, 0, Z(39.6)), f.q(far - 3.2, 0, Z(39.1))], m.tile)
    for (const s of [1, -1] as const) for (const u of [7.6, 9.3, 11]) win(f.side(s, s * b), u, 0.95, Z(34.3), Z(36.9))
  }
  // the gabled back over the court
  {
    const f = new Frame(hub[0], hub[1], 115), g = (u: number) => [f.q(u, -5.6, 0), f.q(u, 5.6, 0), f.q(u, -5.6, Z(35.9)), f.q(u, 5.6, Z(35.9)), f.q(u, 0, Z(39.4))]
    hull([...g(3), ...g(9.8)], (n) => (n[2] > 0.05 ? m.tile : m.granite))
    const e = f.end(1, 9.8)
    for (const v of [-2.6, 0, 2.6]) win(e, v, 0.95, Z(34), Z(35.9))
  }

  // ---- between the west and south-east wings: the flat-roofed bay with tall narrow windows
  const J: P2[] = [[-2.4, -5.4], [9.3, -13.9], [14, -6], [14, 3], [0, 5]]
  slab(J, 0, Z(33.85), flat)
  {
    const s = new Side(new Wall(J[0], J[1]), 1), L = s.w.l
    s.rect(m.pale, 0, L, Z(33.45), Z(33.9), 0.12)
    for (let i = 0; i < 7; i++) for (const [a, b] of [[30.2, 32.6], [26.4, 28.8], [21.9, 24.4]]) win(s, 1.5 + (i * (L - 3)) / 6, 0.85, Z(a), Z(b))
  }

  // ---- the main entrance: porch, flanking links, steps
  T.box(flat, 4, 9.3, -8.6, 8.4, 0, Z(30.3))
  T.box(flat, 4, 11, -8.6, -4.7, 0, Z(32.95)); T.box(flat, 4, 11, 4.7, 8.4, 0, Z(32.95)) // clear of the arch's recess
  const wing2 = T.end(1, 11)
  for (const v of [-6.3, 6.2]) for (const [a, b] of [[30, 31.4], [25.6, 27.4]]) win(wing2, v, 1.15, Z(a), Z(b))
  const F0 = 12.9, PT = Z(31.9), LAND = Z(23.6), rO = 2.1, spring = Z(26.9), seg = det ? 14 : 8, FL = Z(24.7)
  // solid behind the recess, then side piers and the arch cut through the front
  slab([T.p(9.2, -5.1), T.p(9.8, -5.1), T.p(9.8, 5.1), T.p(9.2, 5.1)], 0, PT, m.granite)
  for (const s of [-1, 1]) slab([T.p(9.6, s * 5.1), T.p(F0, s * 4.2), T.p(F0, s * rO), T.p(9.6, s * rO)], 0, PT, m.granite)
  slab(T.rect(9.6, F0, -rO, rO), 0, FL, m.granite) // the floor inside
  const arc = Array.from({ length: seg + 1 }, (_, i) => { const t = (Math.PI * i) / seg; return [rO * Math.cos(t), spring + rO * Math.sin(t)] as P2 })
  for (let i = 0; i < seg; i++) { // the vault, one closed wedge per segment
    const [a, za] = arc[i], [b, zb] = arc[i + 1]
    hull([9.6, F0].flatMap((u) => [T.q(u, a, za), T.q(u, b, zb), T.q(u, a, PT), T.q(u, b, PT)]), (n) => (Math.abs(n[2]) < 0.02 && Math.abs(n[0] * T.c + n[1] * T.s) < 0.9 ? null : m.granite))
  }
  slab([T.p(9.3, -5.2), T.p(F0 + 0.12, -4.32), T.p(F0 + 0.12, 4.32), T.p(9.3, 5.2)], PT, PT + 0.32, m.pale)
  const pf = T.end(1, F0)
  for (let i = 0; i < seg; i++) { // the pale arch ring
    const t0 = (Math.PI * i) / seg, t1 = (Math.PI * (i + 1)) / seg, q = (r: number, t: number): P2 => [r * Math.cos(t), spring + r * Math.sin(t)]
    pf.put(m.pale, [q(rO, t0), q(rO + 0.55, t0), q(rO + 0.55, t1), q(rO, t1)], 0.1)
  }
  for (const s of [-1, 1]) pf.rect(m.pale, Math.min(s * rO, s * (rO + 0.55)), Math.max(s * rO, s * (rO + 0.55)), LAND, spring, 0.1)
  pf.rect(m.pale, -2.2, 2.2, Z(30.35), Z(31.05), 0.1)
  // doors under a round fanlight at the back of the recess
  const bk = T.end(1, 9.8), rI = 1.5, half = Array.from({ length: seg + 1 }, (_, i) => [rI * Math.cos((Math.PI * i) / seg), Z(27.1) + rI * Math.sin((Math.PI * i) / seg)] as P2)
  bk.rect(m.green, -rI, rI, FL, Z(27.1), 0.04); bk.put(m.window, half, 0.04)
  for (const v of [-1.05, -0.36, 0.36, 1.05]) bk.rect(m.window, v - 0.25, v + 0.25, FL + 1, Z(26.9), 0.07)
  // two steps up into the arch, the landing, the broad flight and its cheek walls
  T.box(m.pale, F0 - 0.01, F0 + 0.7, -2.7, 2.7, 0, LAND + 0.35)
  T.box(m.pale, 11, 15.8, -5.4, 5.4, 0, LAND)
  const k = det ? 12 : 6
  for (let i = 0; i < k; i++) T.box(m.pale, 15.75 + (5.6 * i) / k, 15.8 + (5.6 * (i + 1)) / k, -5.4, 5.4, 0, LAND - (2.95 * (i + 1)) / (k + 1))
  for (const s of [-1, 1]) {
    const a = Math.min(s * 5.3, s * 6.2), b = Math.max(s * 5.3, s * 6.2)
    T.box(byUp(m.pale, m.granite), 10.9, 17.4, a, b, 0, Z(24.8)); T.box(byUp(m.pale, m.granite), 17.3, 21.2, a, b, 0, Z(22.6))
  }

  // ---- the glazed corridor of the later building: over the court on piers, and round the back of the hub
  const white = byUp(m.roof, m.pale)
  const G: P2[] = [pt(1.4, 8), pt(13.5, 8), pt(16.2, 13.6), pt(13.9, 16.4), pt(8.6, 15), pt(3.6, 15.4)]
  slab(G, 0, Z(28), m.granite); slab(G.map(([x, y]) => [x + (x - 8) * 0.02, y + (y - 13) * 0.02] as P2), Z(28), Z(32.8), white)
  const K = at(4, 24, -66)
  K.box(white, -9.5, 11, -3.2, 2.4, Z(28), Z(32.8))
  for (const u of [-6, 0.5]) K.box(m.pale, u - 0.4, u + 0.4, -2.6, 1.8, 0, Z(28.05))
  for (const [s, v] of [[1, 2.4], [-1, -3.2]] as [1 | -1, number][]) {
    const w = K.side(s, v), n = 5
    if (!det) w.rect(m.window, -8.2, 8.4, Z(29.3), Z(32), 0.05)
    else for (let i = 0; i < n * 2; i++) w.rect(m.window, -8.2 + i * 1.66 + 0.07, -8.2 + (i + 1) * 1.66 - 0.07, Z(29.3), Z(32), 0.05)
  }
  for (const [a, b] of [[4, 5], [3, 4]]) { // corridor ends facing the court
    const s = new Side(new Wall(G[a], G[b]), 1), L = s.w.l
    s.rect(m.window, 0.7, L - 0.7, Z(29.3), Z(32), 0.16)
  }

  // ---- the later concrete building: two double-shed roofs and a flat block between
  const C1 = at(-24, 38, -6), C2 = at(4, 46, 54)
  const shed = (f: Frame, u0: number, u1: number, a: number, za: number, b: number, zb: number) => {
    const e = (u: number) => [f.q(u, a, 0), f.q(u, b, 0), f.q(u, a, Z(za)), f.q(u, b, Z(zb))]
    hull([...e(u0), ...e(u1)], (n) => (n[2] > 0.05 ? m.tile : m.pale))
  }
  shed(C1, -22.7, 20, -12.2, 33.15, 1.3, 36.9); shed(C1, -22.7, 20, 12.3, 33.15, 1.2, 35.1)
  shed(C2, -6, 16.4, -8.3, 33.1, -1.1, 37); shed(C2, -6, 16.4, 10, 33.1, -1.2, 35.15)
  slab([pt(-7.6, 38.6), pt(-3.6, 29.8), pt(4.8, 34.4), pt(1.6, 42.4)], 0, Z(37.6), white)
  const cS = C1.side(-1, -12.2) // clerestory strip and recessed bays to the court
  cS.rect(m.window, -21.5, 19, Z(31.9), Z(32.7), 0.05)
  if (det) for (const u of run(-21, 5.7, 7)) cS.rect(m.roof, u, u + 5.1, Z(25.8), Z(31.5), 0.04)

  // ---- the west (shop) block: a low gable, its lawn front of three storeys and six bays
  const H = at(-65, -3.6, -37)
  {
    const sec: P2[] = [[-13.7, 0], [10.9, 0], [10.9, Z(29.4)], [1.8, Z(33)], [-3.8, Z(33)], [-13.7, Z(29.4)]]
    hull([-14.3, 16.6].flatMap((u) => sec.map(([v, z]) => H.q(u, v, z))), (n) => (n[2] > 0.99 ? m.roof : n[2] > 0.05 ? m.tile : m.granite))
    // the gable parapet stands a little proud over the middle bays
    const par: P2[] = [[-9.6, 0], [6.8, 0], [6.8, Z(31.7)], [1.8, Z(33.45)], [-3.8, Z(33.45)], [-9.6, Z(31.6)]]
    hull([15.9, 16.95].flatMap((u) => par.map(([v, z]) => H.q(u, v, z))), (n) => (n[2] > 0.05 ? m.pale : m.granite))
    const g = H.end(1, 16.95), g0 = H.end(1, 16.6), rows: [number, number][] = [[26.5, 28.8], [22.1, 24.4], [17.4, 19.7]]
    for (const [a, b] of rows) {
      for (let i = 0; i < 6; i++) win(g, -7.9 + i * 2.6, 1.7, Z(a), Z(b))
      for (const v of [-11.7, 8.9]) win(g0, v, 1, Z(a) + 0.4, Z(b) - 0.1)
    }
    for (const [s, v] of [[-1, -13.7], [1, 10.9]] as [1 | -1, number][]) H.side(s, v).rect(m.pale, -14.3, 16.6, Z(28.95), Z(29.4), 0.12)
  }
  // its link to the west wing: a hipped piece and a lower one behind
  const L1: P2[] = [[-39.8, -0.4], [-39.8, 7.8], [-49.6, 7], [-49, 0.5]]
  slab(L1, 0, Z(29.8), m.granite); slab(L1, Z(29.75), Z(30), m.pale)
  hull([...lift(L1, Z(30)), [-39.8, 3.6, Z(33)], [-46, 3.6, Z(33)]], (n) => (n[2] > 0.05 ? m.tile : m.granite))
  slab([[-40.2, 7], [-40.2, 11.3], [-44.4, 11.3], [-53.4, 7.8], [-50, 4.5]], 0, Z(27.3), byUp(m.roof, m.granite))
  { const s = new Side(new Wall(L1[3], L1[0]), 1); for (const u of [2.8, 6.4]) for (const [a, b] of [[27.1, 28.6], [22.8, 24.6]]) win(s, u, 1, Z(a), Z(b)) }

  // ---- the gymnasium: a high faceted hall between two flat aisles
  const Y = at(30.5, -78, -37)
  {
    const sec: P2[] = [[-7.2, 0], [10.9, 0], [10.9, Z(31.3)], [5.4, Z(34.5)], [-1.9, Z(34.5)], [-7.2, Z(31.4)]]
    hull([-18.6, 15.8].flatMap((u) => sec.map(([v, z]) => Y.q(u, v, z))), (n) => (n[2] > 0.99 ? m.roof : n[2] > 0.05 ? m.tile : m.granite))
    for (const [u0, u1] of [[-18.85, -18.25], [15.45, 16.05]]) hull([u0, u1].flatMap((u) => sec.slice(2).map(([v, z]) => Y.q(u, v, z + 0.3)).concat(sec.slice(2).map(([v, z]) => Y.q(u, v, z - 0.25)))), m.pale)
    const aisle = (a: number, b: number, u0: number, u1: number, top: number) => {
      Y.box(flat, u0, u1, a, b, 0, Z(top)); const o = a < 0 ? a : b
      Y.box(m.pale, u0 - 0.1, u1 + 0.1, a < 0 ? o - 0.1 : o - 0.45, a < 0 ? o + 0.45 : o + 0.1, Z(top) - 0.35, Z(top) + 0.6)
      for (const u of [u0, u1]) Y.box(m.pale, u === u0 ? u - 0.1 : u - 0.45, u === u0 ? u + 0.45 : u + 0.1, a < 0 ? a + 0.4 : a, a < 0 ? b : b - 0.4, Z(top) - 0.35, Z(top) + 0.6)
    }
    aisle(-10.7, -7.1, -18.1, 14.3, 28.5); aisle(10.8, 14.7, -18.1, 13.9, 28.5)
    for (const [a, b] of [[-10.6, -7.1], [10.8, 14.6]]) Y.box(flat, 13.8, 15.6, a, b, 0, Z(25.1))
    Y.box(flat, -11, 15.5, -20.3, -10.6, 0, Z(18.3)) // the low terrace to the field
    Y.box(m.pale, -11.1, 15.6, -20.4, -19.95, Z(18), Z(18.85))
    // road front: tall, short and tall windows over each other in six bays
    const r = Y.side(1, 14.7), rows: [number, number][] = [[25, 27.6], [22.1, 23.4], [18.7, 21]]
    bays(r, run(-8.6, 3.45, 6), 2, rows, false)
    for (const c of run(-8.6, 3.45, 6)) if (c > -10) r.rect(m.pale, c - 1, c + 1, Z(21.15), Z(21.85), 0.03)
    win(r, 11.7, 1.1, Z(21.9), Z(23.4)); win(r, 11.7, 1.1, Z(17.9), Z(20.8))
    // lawn gable: small windows in four rows
    const g = Y.end(-1, -18.6), a = Y.end(-1, -18.1)
    for (const [z, n] of [[29.4, 6], [26.4, 9], [23.2, 9], [20.7, 9]]) for (let i = 0; i < n; i++) win(g, 1.85 + (i - (n - 1) / 2) * 1.85, 0.85, Z(z), Z(z) + 1.15)
    for (const z of [26, 22.7, 20.5, 17.9]) win(a, -9, 0.95, Z(z), Z(z) + 1.3)
    for (const z of [26, 22.7]) win(a, 12.8, 0.95, Z(z), Z(z) + 1.3)
  }
  // the entrance pavilion between gym and wing: hipped centre, round stair, canted bay, two capped turrets
  {
    const B: P2[] = [[27.4, -46.6], [35.7, -46.6], [35.2, -61], [26.6, -58]]
    slab(B, 0, Z(29.7), m.granite)
    const D = new Frame(35.5, -53, -92) // u runs south along the front, v is towards the road
    D.box(m.pale, -4.4, 4.4, -8, 0.15, Z(29.4), Z(29.85))
    hull([...lift(D.rect(-4.4, 4.4, -8, 0.1), Z(29.83)), D.q(-1, -4, Z(33.4)), D.q(1, -4, Z(33.4))], m.tile)
    const oct = (u: number, v: number, r: number, z0: number, z1: number, part: Part, r1 = r) => {
      const ring = (q: number, z: number) => Array.from({ length: 8 }, (_, i) => { const t = ((45 * i + 22.5) * Math.PI) / 180; return D.q(u + q * Math.cos(t), v + q * Math.sin(t), z) })
      hull([...ring(r, z0), ...ring(r1, z1)], part)
    }
    oct(-6.7, -1.2, 2.7, 0, Z(33.2), m.granite); oct(-6.7, -1.2, 2.85, Z(32.9), Z(33.35), m.pale)
    oct(6.2, -1, 2.5, 0, Z(29.6), m.granite); oct(6.2, -1, 2.62, Z(29.35), Z(29.75), m.pale)
    for (const u of [-2.6, 2.6]) { oct(u, 0.3, 1.25, 0, Z(25.6), m.granite); oct(u, 0.3, 1.4, Z(25.55), Z(26.35), m.tile, 0.45) }
    const s = D.side(1, 0)
    s.rect(m.pale, -1.15, 1.15, Z(20.9), Z(24.4), 0.05); s.rect(m.green, -0.85, 0.85, Z(20.9), Z(23.3), 0.09); s.rect(m.window, -0.85, 0.85, Z(23.35), Z(24.1), 0.09)
    win(s, 0, 2, Z(27.2), Z(28.6)); for (const u of [-2.6, 2.6]) win(s, u, 1, Z(27.2), Z(28.6))
    const ap = Math.cos(Math.PI / 8), st1 = D.side(1, -1.2 + 2.7 * ap), st2 = D.side(1, -1 + 2.5 * ap)
    for (const z of [30.4, 26.8, 22.8]) win(st1, -6.7, 1, Z(z), Z(z) + 1.4)
    for (const z of [27, 22.9]) win(st2, 6.2, 1, Z(z), Z(z) + 1.4)
    D.box(m.pale, -1.7, 1.7, -0.1, 1.9, 0, Z(20.9))
  }
  return m
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save(ID, 'Asheville High School', det, [
    { part: m.granite, material: finish('pink-granite', 0xd6bfb1) },
    { part: m.tile, material: finish('red-tile', 0x9e6a57) },
    { part: m.pale, material: PALETTE.stone },
    { part: m.roof, material: PALETTE.roof },
    { part: m.green, material: finish('green-copper', 0x5f8475) },
    { part: m.window, material: PALETTE.window },
  ], [35.572338, -82.5521158], 0, Z(52.4))
}
