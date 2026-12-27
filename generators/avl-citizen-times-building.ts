/**
 * Asheville Citizen-Times Building (1938-39), 14 O. Henry Avenue, Asheville —
 * original procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-citizen-times-building.ts   (writes the low and the detail GLB)
 *
 * The newspaper's plant and the studios of radio station WWNC, by Anthony Lord.
 * OSM names it "Citizen Vinyl" after the record-pressing plant that opened here.
 *   https://ncarchitects.lib.ncsu.edu/buildings/B003703
 *   https://citizenvinyl.com/history/
 *
 * Map frame: x, y, z up, metres; catalog bearing 346.1. +x is O. Henry Avenue,
 * -x the lower street behind. Anchor = centroid of OSM way/379470262.
 *
 * What makes it recognisable: smooth limestone; an off-centre tower, blank but
 * for one tall strip of glass block, a carved relief and a leaning flagpole;
 * long runs of glass block with white sash windows set into them; the louvred
 * ASHEVILLE CITIZEN + TIMES sign between two aluminium canopies with rounded
 * ends; a black granite base.
 *
 * Evidence
 * - OSM way/379470262 for the plan.
 * - Lidar NC_Phase5_Buncombe_2017, 0.5 m grid (1.7 m south of OSM). y = 0 is
 *   2.3 m over the grid's lowest point. Measured: office block parapet, tower
 *   (8.2 m wide, set 7 m back into the roof), press hall, penthouse, stair heads.
 * - The front: the 2023 photo rectified on the tower's lidar corners (openings
 *   to about 0.1 m), the outer bays from the 2012 panorama with a cylindrical
 *   fit (to about 0.4 m; a tree hides part of them).
 * - Estimated: how far the canopies and the sign stand out, the flagpole's lean.
 *
 * Photos (evidence)
 *  - Citizen-Times Building, O'Henry Avenue, Asheville, NC, Warren LeMay, 2019, CC0
 *    https://www.flickr.com/photos/warrenlemay/46018645444/
 *  - the same title, Warren LeMay, 2023, CC BY-SA 2.0
 *    https://www.flickr.com/photos/warrenlemay/53419037215/
 *  - Asheville Citizen building, RadioFan, 2012, CC BY 3.0
 *    https://commons.wikimedia.org/wiki/File:Asheville_Citizen_building.jpg
 *  - USGS NAIP aerial, public domain. No commercial imagery.
 *
 * The sign's lettering is modelled in the detail GLB because it is the
 * building's own name; the tenant's round logo beside it is left out.
 *
 * Doubts: every open photo is of the O. Henry Avenue front. The north, south
 * and rear walls are measured for height and plan but left plain.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { Pen, strokes } from './lettering'

const ID = 'avl-citizen-times-building'
type P2 = [number, number]
type R4 = [number, number, number, number]
/** A convex polygon facing `n`. */
function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** A box [x0, x1, y0, y1] between two heights, its top edge chamfered by `c`. */
function box(p: Part, [x0, x1, y0, y1]: R4, z0: number, z1: number, c = 0, bottom = false) {
  const ring = (i: number, z: number): V3[] => [[x0 + i, y0 + i, z], [x1 - i, y0 + i, z], [x1 - i, y1 - i, z], [x0 + i, y1 - i, z]]
  p.loft(c ? [ring(0, z0), ring(0, z1 - c), ring(c, z1)] : [ring(0, z0), ring(0, z1)])
  p.cap(ring(c, z1), true)
  if (bottom) p.cap(ring(0, z0), false)
}
/** A wall from a to b, its outside on the right of a->b. */
type Wall = { a: P2; b: P2 }
const span = (w: Wall) => Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1])
/** A panel u0..u1, z0..z1 standing `d` proud of the wall, with sides back to `from` when it is thick. */
function panel(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number, from = d) {
  const L = span(w), ex = (w.b[0] - w.a[0]) / L, ey = (w.b[1] - w.a[1]) / L
  const at = (u: number, z: number, o: number): V3 => [w.a[0] + ex * u + ey * o, w.a[1] + ey * u - ex * o, z]
  face(p, [at(u0, z0, d), at(u1, z0, d), at(u1, z1, d), at(u0, z1, d)], [ey, -ex, 0])
  if (d - from < 0.02) return
  face(p, [at(u0, z0, from), at(u0, z0, d), at(u0, z1, d), at(u0, z1, from)], [-ex, -ey, 0])
  face(p, [at(u1, z0, from), at(u1, z0, d), at(u1, z1, d), at(u1, z1, from)], [ex, ey, 0])
  face(p, [at(u0, z1, from), at(u1, z1, from), at(u1, z1, d), at(u0, z1, d)], [0, 0, 1])
  face(p, [at(u0, z0, from), at(u1, z0, from), at(u1, z0, d), at(u0, z0, d)], [0, 0, -1])
}
/** The ring moved inward by `d` (outward when negative), corners mitred. */
const inset = (ring: P2[], d: number): P2[] => ring.map((p, i) => {
  const k = ring.length, a = ring[(i + k - 1) % k], b = ring[(i + 1) % k]
  const n = (q: P2, r: P2): P2 => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [-(r[1] - q[1]) / l, (r[0] - q[0]) / l] }
  const u = n(a, p), v = n(p, b), s = d / (1 + u[0] * v[0] + u[1] * v[1])
  return [p[0] + (u[0] + v[0]) * s, p[1] + (u[1] + v[1]) * s]
})
const at = (r: P2[], z: number): V3[] => r.map((p) => [p[0], p[1], z])


const G = 2.3 // lidar height of y = 0
const h = (z: number) => z - G
const E = 22.3, N = 17.78, S = -13.98, SW = -20.48, BACK = 0.3
const T0 = -7.9, T1 = 0.3, PROUD = 0.45 // the tower's sides, and how far it stands out
const UP = h(21.25), LOW = h(16.9)

function build(det: boolean) {
  const m = { stone: new Part(), trim: new Part(), block: new Part(), sash: new Part(), black: new Part(), roof: new Part() }
  /** Walls with a coping and a sunk roof. The roof fans out from ring[0]. */
  const tray = (ring: P2[], z0: number, z1: number, drop: number) => {
    const c = 0.3, t = 0.4
    m.stone.loft([at(ring, z0), at(ring, z1 - c)])
    m.trim.loft([at(ring, z1 - c), at(inset(ring, -0.08), z1 - c), at(inset(ring, -0.08), z1 - 0.1), at(inset(ring, 0.04), z1), at(inset(ring, t), z1), at(inset(ring, t), z1 - drop)])
    face(m.roof, at(inset(ring, t), z1 - drop), [0, 0, 1])
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

  // ---- the masses: press hall behind, offices in front, the tower
  tray([[BACK + 0.5, S + 0.5], [BACK + 0.5, N], [-27.14, N], [-14.87, SW], [15.5, SW], [15.5, S + 0.5]], 0, LOW, 1)
  tray(rect(BACK, E, S, N), 0, UP, 1.4)
  tray(rect(-8.2, BACK + 0.5, S + 0.4, -1.9), h(15.9), h(20.5), 0.65)
  tray(rect(16.6, E + PROUD, T0, T1), 0, h(23.95), 0.45)
  // penthouse and stair heads
  box(m.stone, [1.4, 15.7, -7.2, 12], h(19.8), h(21.5), 0.15)
  box(m.stone, [-22.2, -18.6, 13.4, N], h(15.8), h(19.4), 0.12)
  box(m.stone, [-8.6, -6.4, 7.4, 12], h(15.8), h(19.3), 0.12)
  box(m.roof, [-7.8, BACK, -1.9, 6.2], h(15.8), h(18), 0.15)

  // ---- O. Henry Avenue
  const front: Wall = { a: [E, S], b: [E, N] }, tower: Wall = { a: [E + PROUD, S], b: [E + PROUD, N] }
  const u = (y: number) => y - S
  const walk = (y: number) => h(4.7 + ((y - S) / (N - S)) * 1.2) // the pavement
  /** Sash window: dark panes in a white frame. */
  const sash = (y0: number, y1: number, z0: number, z1: number) => {
    panel(m.trim, front, u(y0), u(y1), z0, z1, 0.09)
    const f = 0.12
    if (det) { const k = z0 + (z1 - z0) * 0.3; panel(m.sash, front, u(y0) + f, u(y1) - f, z0 + f, k - 0.05, 0.12); panel(m.sash, front, u(y0) + f, u(y1) - f, k + 0.05, z1 - f, 0.12) }
    else panel(m.sash, front, u(y0) + f, u(y1) - f, z0 + f, z1 - f, 0.12)
  }
  /** The joints of a glass-block wall, far sparser than the blocks. */
  const joints = (w: Wall, u0: number, u1: number, z0: number, z1: number) => {
    if (!det) return
    const n = Math.round((u1 - u0) / 1.05), k = Math.max(1, Math.round((z1 - z0) / 1.05))
    for (let i = 1; i < n; i++) { const c = u0 + ((u1 - u0) * i) / n; panel(m.trim, w, c - 0.025, c + 0.025, z0, z1, 0.07) }
    for (let i = 1; i < k; i++) { const c = z0 + ((z1 - z0) * i) / k; panel(m.trim, w, u0, u1, c - 0.025, c + 0.025, 0.07) }
  }

  // window bays: glass block between ledges, a grooved pier between bays
  const FLOORS: P2[] = [[h(12.9), h(15)], [h(17), h(19.08)]]
  const SILL = h(8.1)
  const bays = [{ y0: -12.8, y1: T0, sashes: [-11.55, -9.2] }, { y0: 0.35, y1: 6.7, sashes: [1.95, 5.1] }, { y0: 8.3, y1: 16.9, sashes: [9.65, 11.75, 13.75, 15.85] }]
  for (const { y0, y1, sashes } of bays) {
    for (const [z0, z1] of FLOORS) {
      panel(m.block, front, u(y0), u(y1), z0, z1, 0.05); joints(front, u(y0), u(y1), z0, z1)
      for (const c of sashes) sash(c - 0.72, c + 0.72, z0 + 0.05, z0 + 1.48)
      if (y0 > 8) panel(m.trim, front, u(12.7), u(12.82), z0, z1, 0.09)
    }
  }
  // the street storey: glass block over a white band over framed windows
  for (const [y0, y1, groups] of [
    [-12.8, T0, [[-12.7, -11.85, -11.75, -10.95], [-9.95, -9.1, -9, -8.15]]],
    [8.3, 16.9, [[8.75, 9.3, 9.5, 11.2, 11.4, 11.9], [13.2, 13.7, 13.9, 15.7, 15.9, 16.45]]],
  ] as [number, number, number[][]][]) {
    panel(m.block, front, u(y0), u(y1), h(8.45), h(10.95), 0.05); joints(front, u(y0), u(y1), h(8.45), h(10.95))
    if (y0 > 8) panel(m.trim, front, u(12.7), u(12.82), h(8.45), h(10.95), 0.09)
    panel(m.trim, front, u(y0), u(y1), SILL, h(8.45), 0.1, 0)
    panel(m.block, front, u(y0), u(y1), h(6.65), SILL, 0.05)
    for (const g of groups) {
      panel(m.trim, front, u(g[0]) - 0.1, u(g[g.length - 1]) + 0.1, h(6.6), SILL, 0.09)
      for (let i = 0; i < g.length; i += 2) {
        const z = h(7.4), wide = det && g[i + 1] - g[i] > 0.6
        panel(m.sash, front, u(g[i]), u(g[i + 1]), h(6.72), wide ? z - 0.04 : SILL, 0.12)
        if (wide) panel(m.sash, front, u(g[i]), u(g[i + 1]), z + 0.04, SILL, 0.12)
      }
    }
  }
  // ledges over and under the windows, on both sides of the tower, and the string under the parapet
  for (const [a, b] of [[S, T0], [T1, N]] as P2[]) {
    for (const z of [h(12.72), h(15.05), h(16.8), h(19.14)]) panel(m.trim, front, u(a), u(b), z, z + 0.16, 0.16, 0)
    panel(m.trim, front, u(a), u(b), h(20.45), h(20.57), 0.1, 0)
    if (det) for (let i = 0; i + 1 < bays.length; i++) { // the grooved piers
      const y0 = bays[i].y1, y1 = bays[i + 1].y0
      if (y0 < a || y1 > b) continue
      for (const [z0] of FLOORS) for (let k = 1; k < 5; k++) panel(m.trim, front, u(y0), u(y1), z0 + k * 0.42, z0 + k * 0.42 + 0.03, 0.03)
    }
  }
  // black granite along the pavement, broken at the doors
  for (const [w, a, b, top] of [[front, S, T0, 6.2], [tower, T0, T1, 6.3], [front, 6.95, N, 6.58]] as [Wall, number, number, number][])
    panel(m.black, w, u(a), u(b), 0, h(top), 0.06, 0)
  // ---- the tower's tall strip of glass block, its relief and flagpole
  const a0 = -5.85, a1 = -4.68
  panel(m.block, tower, u(a0), u(a1), h(6.35), h(19), 0.05); joints(tower, u(a0), u(a1), h(6.35), h(19))
  for (const z of [h(8.05), h(11), h(15.6)]) panel(m.trim, tower, u(a0), u(a1), z - 0.05, z + 0.05, 0.1)
  panel(m.block, tower, u(a1), u(-1.25), h(6.35), h(7.95), 0.05); joints(tower, u(a1), u(-1.25), h(6.35), h(7.95))
  for (const [y0, y1] of [[a0 - 0.42, a0 - 0.12], [a1 + 0.12, a1 + 0.42]]) panel(m.stone, tower, u(y0), u(y1), h(8.3), h(21.15), 0.12, 0)
  panel(m.stone, tower, u(a0 - 0.12), u(a1 + 0.12), h(20.95), h(21.15), 0.12, 0)
  panel(m.trim, tower, u(a0), u(a1), h(19.15), h(20.8), 0.1, 0)
  if (det) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { // the carved leaves
    const c = u((a0 + a1) / 2), z = h(19.4) + i * 0.33
    const f = (du: number, dz: number, o: number): V3 => [E + PROUD + o, S + c + s * du, z + dz]
    face(m.stone, [f(0.04, 0, 0.16), f(0.5, 0.22, 0.12), f(0.5, 0.34, 0.12), f(0.04, 0.24, 0.2)], [1, 0, 0])
  }
  panel(m.trim, tower, u(T0) + 0.02, u(T1) - 0.02, h(23.05), h(23.17), 0.1, 0)
  { // the flagpole leans out over the street from a bracket on the relief
    const y = (a0 + a1) / 2, r = det ? 0.07 : 0.1, x0 = E + PROUD
    const ring = (x: number, z: number): V3[] => [[x - r, y - r, z], [x + r, y - r, z], [x + r, y + r, z], [x - r, y + r, z]]
    m.trim.loft([ring(x0 + 0.2, h(19.5)), ring(x0 + 2, h(24.4))]); m.trim.cap(ring(x0 + 2, h(24.4)), true); m.trim.cap(ring(x0 + 0.2, h(19.5)), false)
    box(m.trim, [x0, x0 + 0.42, y - 0.17, y + 0.17], h(19.3), h(19.75), 0, true)
  }

  // ---- the entrance: louvred sign between two canopies with rounded ends
  /** A slab standing out from the wall from y0 to y1, its free corners rounded. */
  const canopy = (p: Part, y0: number, y1: number, z0: number, z1: number, d: number, r: number) => {
    const n = det ? 5 : 3, plan: P2[] = [[E - 0.1, y0]]
    for (let i = 0; i <= n; i++) { const t = -Math.PI / 2 + (i * Math.PI) / 2 / n; plan.push([E + d - r + r * Math.cos(t), y0 + r + r * Math.sin(t)]) }
    for (let i = 0; i <= n; i++) { const t = (i * Math.PI) / 2 / n; plan.push([E + d - r + r * Math.cos(t), y1 - r + r * Math.sin(t)]) }
    plan.push([E - 0.1, y1])
    p.loft([at(plan, z0), at(plan, z1)]); p.cap(at(plan, z1), true); p.cap(at(plan, z0), false)
  }
  canopy(m.stone, -3.95, 8.3, h(8.2), h(10.85), PROUD + 0.3, 0.3)
  const sign: Wall = { a: [E + PROUD + 0.3, S], b: [E + PROUD + 0.3, N] }
  panel(m.block, sign, u(0.35), u(6.8), h(8.4), h(10.85), 0.04); joints(sign, u(0.35), u(6.8), h(8.4), h(10.85))
  for (let i = 0; i < 5; i++) canopy(m.trim, -4.05, 8.4, h(8.8) + i * 0.42, h(8.8) + i * 0.42 + (det ? 0.08 : 0.11), PROUD + 0.55, 0.35)
  canopy(m.trim, -4.1, 8.45, h(10.85), h(11.1), PROUD + 0.85, 0.5)
  canopy(m.trim, -4.6, 8.55, h(8), h(8.28), PROUD + 1.3, 0.6)
  // doors and shop glass under it
  const step = walk(3.5)
  panel(m.trim, front, u(0.35), u(6.75), step, h(8), 0.08, 0)
  for (const [y0, y1] of [[0.45, 2.1], [5.05, 6.65]]) panel(m.sash, front, u(y0), u(y1), step + 0.35, h(7.5), 0.12)
  for (const [y0, y1] of [[2.3, 3.45], [3.65, 4.85]]) panel(m.sash, front, u(y0), u(y1), step + 0.12, h(7.5), 0.12)
  for (const [y0, y1] of [[0.45, 2.1], [2.3, 4.85], [5.05, 6.65]]) panel(m.roof, front, u(y0), u(y1), h(7.58), h(7.95), 0.12)

  if (det) { // ASHEVILLE / CITIZEN + TIMES, light roman capitals with small serifs, as on the sign
    const G2: Record<string, [number, (p: Pen) => void]> = {
      A: [0.86, (p) => { p.moveTo([0, 0]).lineTo([0.4, 1]).lineTo([0.8, 0]); p.moveTo([0.14, 0.34]).lineTo([0.66, 0.34]) }],
      S: [0.56, (p) => { p.moveTo([0.48, 0.84]).cubicTo([0.36, 1.06], [0.02, 1.02], [0.04, 0.74], 5).cubicTo([0.08, 0.5], [0.5, 0.52], [0.5, 0.26], 5).cubicTo([0.48, -0.06], [0.12, -0.04], [0.02, 0.18], 5) }],
      H: [0.8, (p) => { p.moveTo([0.08, 0]).lineTo([0.08, 1]); p.moveTo([0.7, 0]).lineTo([0.7, 1]); p.moveTo([0.08, 0.52]).lineTo([0.7, 0.52]) }],
      E: [0.6, (p) => { p.moveTo([0.52, 0.02]).lineTo([0.08, 0.02]).lineTo([0.08, 0.98]).lineTo([0.5, 0.98]); p.moveTo([0.08, 0.52]).lineTo([0.44, 0.52]) }],
      V: [0.82, (p) => { p.moveTo([0, 1]).lineTo([0.39, 0]).lineTo([0.78, 1]) }],
      I: [0.3, (p) => { p.moveTo([0.13, 0]).lineTo([0.13, 1]); p.moveTo([0, 0.02]).lineTo([0.26, 0.02]); p.moveTo([0, 0.98]).lineTo([0.26, 0.98]) }],
      L: [0.56, (p) => { p.moveTo([0.08, 1]).lineTo([0.08, 0.02]).lineTo([0.5, 0.02]) }],
      C: [0.8, (p) => { p.moveTo([0.72, 0.8]).cubicTo([0.5, 1.12], [0.02, 1.04], [0.02, 0.5], 6).cubicTo([0.02, -0.04], [0.5, -0.12], [0.72, 0.2], 6) }],
      T: [0.7, (p) => { p.moveTo([0, 0.98]).lineTo([0.64, 0.98]); p.moveTo([0.32, 0.98]).lineTo([0.32, 0]) }],
      Z: [0.7, (p) => { p.moveTo([0.04, 0.98]).lineTo([0.6, 0.98]).lineTo([0.02, 0.02]).lineTo([0.62, 0.02]) }],
      N: [0.84, (p) => { p.moveTo([0.08, 0]).lineTo([0.08, 1]).lineTo([0.72, 0]).lineTo([0.72, 1]) }],
      M: [0.96, (p) => { p.moveTo([0.04, 0]).lineTo([0.14, 1]).lineTo([0.46, 0.1]).lineTo([0.78, 1]).lineTo([0.88, 0]) }],
      '+': [0.6, (p) => { p.moveTo([0.26, 0.24]).lineTo([0.26, 0.72]); p.moveTo([0.04, 0.48]).lineTo([0.48, 0.48]) }],
    }
    const word = (text: string, y0: number, y1: number, z: number, cap: number) => {
      const pen = new Pen(); let w = 0
      for (const ch of text) { const l = new Pen(); G2[ch][1](l); pen.add(l, w); w += G2[ch][0] + 0.12 }
      const k = (y1 - y0) / (w - 0.12)
      strokes(m.trim, pen.paths, { width: 0.13, depth: 0.08, back: true, place: (a, b, o) => [E + PROUD + 0.62 + o, y0 + a * k, z + b * cap] })
    }
    word('ASHEVILLE', 2, 5.05, h(10.12), 0.42)
    word('CITIZEN+TIMES', 1.4, 5.75, h(9.27), 0.42)
  }



  return writeGlb(ID, [
    { part: m.stone, material: finish('limestone', 0xd9d0be) },
    { part: m.trim, material: { ...PALETTE.trim, color: 0xeeeae0 } },
    { part: m.block, material: { ...PALETTE.window, color: 0x8c9ea7 } },
    { part: m.sash, material: windowVariant(2, 0x56707f) },
    { part: m.black, material: finish('black-granite', 0x4a4f57) },
    { part: m.roof, material: { ...PALETTE.roof, color: 0xc9c8c4 } },
  ])
}

for (const det of [false, true]) await Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url), build(det))
