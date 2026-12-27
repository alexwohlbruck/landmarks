/**
 * Central United Methodist Church, 27 Church Street, Asheville — original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-central-methodist-church.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres; catalog bearing 348.2, so the Church Street
 * front faces +x. Anchor = centroid of OSM way/490236788.
 *
 * What makes it recognisable: the tall square tower of pale rock-faced
 * limestone at the north end, with three tiers of triple windows, corner
 * piers with copper finials and a steep slate roof with four stone dormers
 * and a cross; the front gable with its great pointed window; the five-arched
 * porch below it; the smaller pyramid-roofed turret on the other side.
 *
 * Evidence
 * - OSM: way/490236788, one outline over the church and the two education
 *   wings, which all join above ground. No other building is inside it.
 * - Lidar: USGS 3DEP NC_Phase5_Buncombe_2017, 0.4 m grid, moved 0.8 m west and
 *   1.6 m north to fit the OSM outline. Heights below are above its ground_min
 *   (660.62 m); y = 0 is BASE, the ground at the south-west corner. Measured:
 *   every ridge, eave and flat roof, tower piers 37.6, parapet 36, spire 45.5,
 *   turret 31.6, ground 12.5-13 at the front and 6-7 at the south end.
 * - Scaled from photos with those heights as the fixed points: string courses,
 *   openings, dormers, finials and the tower's cross (46.4).
 * - Colours from the photos, pulled to the palette's lightness.
 *
 * Photos (all evidence)
 *  - Central United Methodist Church, Asheville, NC, Warren LeMay, CC0:
 *    https://commons.wikimedia.org/wiki/File:Central_United_Methodist_Church,_Asheville,_NC_(<n>).jpg
 *    n = 31804139207, 31804139457, 31804139577, 31804139677, 31804139687,
 *    31804139767, 31804140017, 31804140187, 31804140297, 32870382708,
 *    32870382868, 32870382968, 32870383168, 32870383238, 45830206615,
 *    46021009364, 46692844692
 *  - Central United Methodist Church Asheville 1.jpg and 2.jpg, Stilfehler,
 *    CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Central_United_Methodist_Church_Asheville_1.jpg
 *    https://commons.wikimedia.org/wiki/File:Central_United_Methodist_Church_Asheville_2.jpg
 *  No aerial (the USGS service was down) and no commercial imagery.
 *
 * Doubts: the west side is unphotographed and plain, but for the south wing's
 * windows, mirrored from its east side; the north side's window groups past
 * the second are repeated from the first two.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'avl-central-methodist-church'
export type P2 = [number, number]

// ---- helpers, shared with avl-first-presbyterian-church.ts

/** A convex polygon, wound to face n. */
export function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
  if (x0 > x1) [x0, x1] = [x1, x0]
  if (y0 > y1) [y0, y1] = [y1, y0]
  prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, bottom)
}
/** A convex counter-clockwise plan, extruded, with its top. */
export function prism(p: Part, P: P2[], z0: number, z1: number, bottom = false) {
  P.forEach((a, i) => {
    const b = P[(i + 1) % P.length]
    face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [b[1] - a[1], a[0] - b[0], 0])
  })
  face(p, P.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (bottom) face(p, P.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}
/** A pyramid or its frustum over a convex plan. */
export function spire(p: Part, P: P2[], z0: number, c: P2, z1: number, k = 0) {
  const T = P.map(([x, y]) => [c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k, z1] as V3)
  P.forEach((a, i) => {
    const j = (i + 1) % P.length, b = P[j], n: V3 = [b[1] - a[1], a[0] - b[0], 0.2]
    face(p, k ? [[...a, z0], [...b, z0], T[j], T[i]] : [[...a, z0], [...b, z0], T[i]], n)
  })
  if (k) face(p, T, [0, 0, 1])
}
export const sq = (c: P2, h: number): P2[] => [[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + h], [c[0] - h, c[1] + h]]
export function lathe(p: Part, cx: number, cy: number, prof: P2[], seg: number) {
  const at = (j: number, r: number, z: number): V3 => { const t = (2 * Math.PI * j) / seg; return [cx + Math.cos(t) * r, cy + Math.sin(t) * r, z] }
  for (let k = 0; k + 1 < prof.length; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], l = Math.hypot(z1 - z0, r0 - r1) || 1
    const nm = (j: number): V3 => { const t = (2 * Math.PI * j) / seg; return [(Math.cos(t) * (z1 - z0)) / l, (Math.sin(t) * (z1 - z0)) / l, (r0 - r1) / l] }
    for (let i = 0; i < seg; i++) {
      const A = at(i, r0, z0), B = at(i + 1, r0, z0), C = at(i + 1, r1, z1), D = at(i, r1, z1), n0 = nm(i), n1 = nm(i + 1)
      if (r0 > 1e-6) p.tri(A, B, r1 > 1e-6 ? C : D, undefined, undefined, undefined, [n0, n1, r1 > 1e-6 ? n1 : n0])
      if (r1 > 1e-6) p.tri(A, C, D, undefined, undefined, undefined, [n0, n1, n0])
    }
  }
}
/** A convex shape [u, z] on a wall at c with outward normal n, u to the right from outside, standing d proud with sides from `from`. */
export function onWall(p: Part, c: P2, n: P2, shape: P2[], d: number, from = 0) {
  const l = Math.hypot(...n), nx = n[0] / l, ny = n[1] / l
  const at = ([u, z]: P2, o: number): V3 => [c[0] - ny * u + nx * o, c[1] + nx * u + ny * o, z]
  face(p, shape.map((s) => at(s, d)), [nx, ny, 0])
  if (d - from < 0.08) return
  let area = 0
  shape.forEach((a, i) => { const b = shape[(i + 1) % shape.length]; area += a[0] * b[1] - a[1] * b[0] })
  const s = Math.sign(area)
  shape.forEach((a, i) => {
    const b = shape[(i + 1) % shape.length], du = (b[1] - a[1]) * s, dz = (a[0] - b[0]) * s
    face(p, [at(a, from), at(b, from), at(b, d), at(a, d)], [-ny * du, nx * du, dz])
  })
}
export const rect = (w: number, z0: number, z1: number, u = 0): P2[] => [[u - w / 2, z0], [u + w / 2, z0], [u + w / 2, z1], [u - w / 2, z1]]
/** The head of an opening, right to left: a pointed arch of two arcs, or a semicircle when the rise is half the width. */
export function head(w: number, spring: number, rise: number, seg: number, u = 0): P2[] {
  const a = w / 2, R = (a * a + rise * rise) / (2 * a), t1 = Math.asin(Math.min(1, rise / R)), out: P2[] = []
  if (rise <= a + 1e-6) { for (let i = 0; i <= 2 * seg; i++) { const t = (Math.PI * i) / (2 * seg); out.push([u + a * Math.cos(t), spring + rise * Math.sin(t)]) } return out }
  for (let i = 0; i <= seg; i++) { const t = (t1 * i) / seg; out.push([u + a - R + R * Math.cos(t), spring + R * Math.sin(t)]) }
  for (let i = seg - 1; i >= 0; i--) { const t = (t1 * i) / seg; out.push([u - a + R - R * Math.cos(t), spring + R * Math.sin(t)]) }
  return out
}
export const lancet = (w: number, z0: number, spring: number, rise: number, seg = 4, u = 0): P2[] => [[u - w / 2, z0], [u + w / 2, z0], ...head(w, spring, rise, seg, u)]
export const disc = (r: number, z: number, seg = 16, u = 0): P2[] => Array.from({ length: seg }, (_, i) => { const t = (2 * Math.PI * (i + 0.5)) / seg; return [u + r * Math.cos(t), z + r * Math.sin(t)] })
/** A band of width w along a polyline on a wall. */
export function strip(p: Part, c: P2, n: P2, line: P2[], w: number, d: number, from = d) {
  for (let i = 0; i + 1 < line.length; i++) {
    const [a, b] = [line[i], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (-(b[1] - a[1]) / l) * w / 2, y = ((b[0] - a[0]) / l) * w / 2
    onWall(p, c, n, [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]], d, from)
  }
}
/** The band round an arched head, between two spans of the same spring. */
export function archBand(p: Part, c: P2, n: P2, w: number, spring: number, rise: number, t: number, d: number, seg: number, from = 0, u = 0) {
  const a = head(w, spring, rise, seg, u), b = head(w + 2 * t, spring, rise + t * (rise > w / 2 + 1e-6 ? 1.25 : 1), seg, u)
  for (let i = 0; i + 1 < a.length; i++) onWall(p, c, n, [a[i], b[i], b[i + 1], a[i + 1]], d, from)
}
export type Opening = { u: number; w: number; spring: number; rise: number }
/** A wall standing on arches: its two faces and the arches' undersides, from z0 (the springing) to z1. */
export function arcade(p: Part, c: P2, n: P2, u0: number, u1: number, z0: number, z1: number, open: Opening[], depth: number, seg: number) {
  const at = (u: number, z: number, o: number): V3 => [c[0] - n[1] * u + n[0] * o, c[1] + n[0] * u + n[1] * o, z]
  const both = (q: P2[]) => { face(p, q.map(([u, z]) => at(u, z, 0)), [n[0], n[1], 0]); face(p, q.map(([u, z]) => at(u, z, -depth)), [-n[0], -n[1], 0]) }
  const under = (a: P2, b: P2, m: P2) => face(p, [at(...a, 0), at(...b, 0), at(...b, -depth), at(...a, -depth)], [-n[1] * m[0], n[0] * m[0], m[1]])
  let x = u0
  for (const o of open) {
    const l = o.u - o.w / 2, r = o.u + o.w / 2
    both([[x, z0], [l, z0], [l, z1], [x, z1]]); under([x, z0], [l, z0], [0, -1])
    const h: P2[] = [[r, z0], ...head(o.w, o.spring, o.rise, seg, o.u), [l, z0]]
    for (let i = 0; i + 1 < h.length; i++) {
      const [a, b] = [h[i], h[i + 1]]
      if (Math.abs(a[0] - b[0]) > 1e-6) both([a, b, [b[0], z1], [a[0], z1]])
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-6) under(a, b, [o.u - (a[0] + b[0]) / 2, o.spring - 0.5 - (a[1] + b[1]) / 2])
    }
    x = r
  }
  both([[x, z0], [u1, z0], [u1, z1], [x, z1]]); under([x, z0], [u1, z0], [0, -1])
}
export type Block = {
  x: P2; y: P2; z0: number; eave: number; ridge: number; axis: 'x' | 'y'
  /** Hip run at the low and high end of the ridge; 0 is a gable. */
  hip?: P2
  /** A stone-coped parapet gable at the low and high end. */
  cope?: [boolean, boolean]
  over?: number
}
/** Walls and a pitched roof. */
export function gabled(wall: Part, roof: Part, trim: Part, b: Block) {
  const alongX = b.axis === 'x', [a0, a1] = alongX ? b.x : b.y, [c0, c1] = alongX ? b.y : b.x
  const cc = (c0 + c1) / 2, h = (c1 - c0) / 2, hip = b.hip ?? [0, 0], cope = b.cope ?? [false, false], ov = b.over ?? 0.4, t = 0.28
  const P = (a: number, c: number, z: number): V3 => (alongX ? [a, cc + c, z] : [cc + c, a, z])
  const N = (a: number, c: number, z: number): V3 => (alongX ? [a, c, z] : [c, a, z])
  const s = (b.ridge - b.eave) / h
  for (const e of [-1, 1]) face(wall, [P(a0, e * h, b.z0), P(a1, e * h, b.z0), P(a1, e * h, b.eave), P(a0, e * h, b.eave)], N(0, e, 0))
  const oa = (i: 0 | 1) => (cope[i] ? 0 : hip[i] ? ov : ov * 0.6), ze = b.eave - s * ov + t
  const L = a0 - oa(0), R = a1 + oa(1), ra = hip[0] ? a0 + hip[0] : L, rb = hip[1] ? a1 - hip[1] : R, zr = b.ridge + t, H = h + ov
  for (const e of [-1, 1]) {
    face(roof, [P(L, e * H, ze), P(R, e * H, ze), P(rb, 0, zr), P(ra, 0, zr)], N(0, e * s, 1))
    face(roof, [P(L, e * H, ze), P(R, e * H, ze), P(R, e * H, ze - t), P(L, e * H, ze - t)], N(0, e, 0))
    face(roof, [P(L, e * H, ze - t), P(R, e * H, ze - t), P(R, e * (h - 0.05), ze - t), P(L, e * (h - 0.05), ze - t)], [0, 0, -1])
  }
  for (const i of [0, 1] as const) {
    const a = i ? a1 : a0, A = i ? R : L, o = i ? 1 : -1
    if (hip[i]) {
      face(wall, [P(a, -h, b.z0), P(a, h, b.z0), P(a, h, b.eave), P(a, -h, b.eave)], N(o, 0, 0))
      face(roof, [P(A, -H, ze), P(A, H, ze), P(i ? rb : ra, 0, zr)], N(o, 0, 0.5))
      face(roof, [P(A, -H, ze), P(A, H, ze), P(A, H, ze - t), P(A, -H, ze - t)], N(o, 0, 0))
      face(roof, [P(A, -H, ze - t), P(A, H, ze - t), P(a - o * 0.05, H, ze - t), P(a - o * 0.05, -H, ze - t)], [0, 0, -1])
    } else {
      face(wall, [P(a, -h, b.z0), P(a, h, b.z0), P(a, h, b.eave), P(a, 0, b.ridge), P(a, -h, b.eave)], N(o, 0, 0))
      if (cope[i]) {
        const q: P2[] = [[-h - 0.12, b.eave - 0.9], [h + 0.12, b.eave - 0.9], [h + 0.12, b.eave + 0.5], [0, b.ridge + 0.6], [-h - 0.12, b.eave + 0.5]]
        const f = a + o * 0.12, k = a - o * 0.45
        face(wall, q.map(([c, z]) => P(f, c, z)), N(o, 0, 0)); face(wall, q.map(([c, z]) => P(k, c, z)), N(-o, 0, 0))
        for (const e of [-1, 1]) {
          face(wall, [P(f, e * (h + 0.12), b.eave - 0.9), P(k, e * (h + 0.12), b.eave - 0.9), P(k, e * (h + 0.12), b.eave + 0.5), P(f, e * (h + 0.12), b.eave + 0.5)], N(0, e, 0))
          face(wall, [P(f, e * (h + 0.12), b.eave - 0.9), P(k, e * (h + 0.12), b.eave - 0.9), P(k, e * (h - 0.1), b.eave - 0.9), P(f, e * (h - 0.1), b.eave - 0.9)], [0, 0, -1])
          const F = f + o * 0.12, K = k - o * 0.08, z = [b.eave + 0.42, b.ridge + 0.56], y = [e * (h + 0.26), 0], g = 0.24
          face(trim, [P(F, y[0], z[0] + g), P(K, y[0], z[0] + g), P(K, 0, z[1] + g), P(F, 0, z[1] + g)], N(0, e * s, 1))
          for (const [q2, nn] of [[F, o], [K, -o]]) face(trim, [P(q2, y[0], z[0]), P(q2, y[0], z[0] + g), P(q2, 0, z[1] + g), P(q2, 0, z[1])], N(nn, 0, 0))
          face(trim, [P(F, y[0], z[0]), P(K, y[0], z[0]), P(K, y[0], z[0] + g), P(F, y[0], z[0] + g)], N(0, e, 0))
          face(trim, [P(F, y[0], z[0]), P(K, y[0], z[0]), P(K, 0, z[1]), P(F, 0, z[1])], N(0, -e * s, -1))
        }
      } else {
        for (const e of [-1, 1]) {
          face(roof, [P(A, e * H, ze), P(A, 0, zr), P(A, 0, zr - t), P(A, e * H, ze - t)], N(o, 0, 0))
          face(roof, [P(A, e * H, ze - t), P(A, 0, zr - t), P(a - o * 0.05, 0, zr - t), P(a - o * 0.05, e * H, ze - t)], N(0, -e * s, -1))
        }
      }
    }
  }
}
/** Write one level, lowered so that `base` is y = 0. */
export function save(id: string, name: string, det: boolean, parts: Array<{ part: Part; material: MaterialSpec }>, base: number, extras: Record<string, unknown>) {
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= base
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0), glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', ...extras })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(`${id}${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes`)
  if (triangles > maxT || glb.length > maxB) throw new Error('budget exceeded')
  return Bun.write(new URL(`../models/${id}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}

// ---- the church

const BASE = 5.9 // lidar height of the ground at the south-west corner
const E: P2 = [1, 0], W: P2 = [-1, 0], NN: P2 = [0, 1], S: P2 = [0, -1]

function build(det: boolean) {
  const m = { stone: new Part(), trim: new Part(), roof: new Part(), patina: new Part(), window: new Part(), door: new Part() }
  const A = det ? 6 : 4, B = BASE
  const both = (f: (s: 1 | -1) => void) => { f(1); f(-1) }
  /** A square-headed window: sill, lintel and, close up, its sash bar. */
  const win = (c: P2, n: P2, w: number, z0: number, z1: number, u = 0, d = 0.05) => {
    onWall(m.window, c, n, rect(w, z0, z1, u), d)
    if (!det) return
    onWall(m.trim, c, n, rect(w + 0.24, z1, z1 + 0.3, u), d + 0.08, -0.05); onWall(m.trim, c, n, rect(w + 0.24, z0 - 0.2, z0, u), d + 0.12, -0.05)
    if (z1 - z0 > 1.3) onWall(m.trim, c, n, rect(w, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, u), d + 0.03)
  }
  const band = (x0: number, x1: number, y0: number, y1: number, z: number, h: number, o: number, p = m.trim) => box(p, x0 - o, x1 + o, y0 - o, y1 + o, z, z + h, true)
  /** A flat roof behind its coping. */
  const flat = (x0: number, x1: number, y0: number, y1: number, z: number) => box(m.roof, x0 + 0.35, x1 - 0.35, y0 + 0.35, y1 - 0.35, z - 0.1, z + 0.04)
  /** The copper finials: knops and leaves on a stalk. */
  const finial = (x: number, y: number, z: number, h: number, r: number) => {
    lathe(m.patina, x, y, det ? [[r, z], [r * 0.35, z + h * 0.28], [r * 0.95, z + h * 0.42], [r * 0.3, z + h * 0.54], [r * 0.7, z + h * 0.7], [r * 0.25, z + h * 0.8], [0, z + h]] : [[r, z], [r * 0.4, z + h * 0.35], [r * 0.8, z + h * 0.5], [0, z + h]], det ? 8 : 4)
    if (det) for (const [f, k] of [[0.42, 1.7], [0.7, 1.2]]) { box(m.patina, x - r * k, x + r * k, y - 0.05, y + 0.05, z + h * f - 0.06, z + h * f + 0.07, true); box(m.patina, x - 0.05, x + 0.05, y - r * k, y + r * k, z + h * f - 0.06, z + h * f + 0.07, true) }
  }

  // ---- the church body and its roofs
  gabled(m.stone, m.roof, m.trim, { x: [-14, 12.5], y: [17, 38.1], z0: B, eave: 21.3, ridge: 33, axis: 'x', hip: [10, 7.5] })
  gabled(m.stone, m.roof, m.trim, { x: [-22.3, -7], y: [21.4, 35], z0: B, eave: 21.6, ridge: 29.7, axis: 'x', cope: [true, false] })
  box(m.stone, -22.3, -10.5, 16.7, 40.6, B, 21.4); band(-22.3, -10.5, 16.7, 40.6, 21.1, 0.35, 0.12); flat(-22.3, -10.5, 16.7, 40.6, 21.45)
  gabled(m.stone, m.roof, m.trim, { x: [-2, 15.4], y: [1.9, 27], z0: B, eave: 21, ridge: 29.3, axis: 'y', hip: [8, 0] })
  box(m.stone, -8.6, -1.5, 3.5, 16.8, B, 17.8); band(-8.6, -1.9, 3.5, 16.8, 17.75, 0.25, 0.1); flat(-8.6, -1.9, 3.5, 16.8, 18)
  // the slate dormer behind the turret
  box(m.stone, 9.4, 11.8, 17, 20.6, 24, 28.2); box(m.roof, 9.1, 12.1, 16.7, 20.9, 28.2, 28.6, true)

  // ---- the front gable
  const GX = 15.9, GY = 28.1, GC: P2 = [GX + 0.12, GY]
  gabled(m.stone, m.roof, m.trim, { x: [2, GX], y: [21.6, 34.6], z0: B, eave: 21.6, ridge: 29.5, axis: 'x', cope: [false, true] })
  box(m.stone, GX - 0.3, GX + 0.12, 21.6, 34.6, B, 20.75) // the wall below the coping, on the coping's plane
  finial0(GX - 0.15, GY, 30.2)
  function finial0(x: number, y: number, z: number) { box(m.trim, x - 0.28, x + 0.28, y - 0.28, y + 0.28, z - 0.2, z + 0.35); lathe(m.trim, x, y, [[0.2, z + 0.35], [0.12, z + 0.8], [0.27, z + 1.05], [0, z + 1.5]], det ? 8 : 4) }
  // the great window: a stone surround, three lights with an ogee centre
  const gw = 4.4, gs = 20.9, gr = 3.6
  archBand(m.trim, GC, E, gw, gs, gr, 0.5, 0.16, A + 2)
  both((s) => onWall(m.trim, GC, E, rect(0.5, 18.9, gs, s * (gw / 2 + 0.25)), 0.16))
  onWall(m.window, GC, E, lancet(gw, 18.9, gs, gr, A + 2), 0.05)
  const hv = (u: number) => gs + Math.sqrt(Math.max(0, ((gw * gw / 4 + gr * gr) / gw) ** 2 - (Math.abs(u) - gw / 2 + (gw * gw / 4 + gr * gr) / gw) ** 2))
  both((s) => strip(m.trim, GC, E, [[s * 1.15, 18.9], [s * 1.15, hv(1.15) - 0.12]], det ? 0.16 : 0.2, 0.12))
  onWall(m.trim, GC, E, rect(gw - 0.1, 20.55, 20.71), 0.13)
  both((s) => strip(m.trim, GC, E, [[s * 1.1, 21.1], [s * 0.95, 22.1], [s * 0.45, 23], [0, 23.9]], det ? 0.14 : 0.18, 0.14))
  if (det) {
    strip(m.trim, GC, E, [[0, 18.9], [0, 22.2]], 0.12, 0.12)
    both((s) => { strip(m.trim, GC, E, [[0, 21.4], [s * 0.35, 22.2], [s * 0.45, 22.9]], 0.11, 0.12); strip(m.trim, GC, E, [[s * 1.2, 21.3], [s * 1.55, 22.2]], 0.1, 0.12) })
  }
  for (const u of det ? [-0.62, 0, 0.62] : [0]) onWall(m.window, GC, E, lancet(det ? 0.4 : 1.5, 26.6, 27.3, 0.3, 2, u), 0.06)
  if (det) onWall(m.trim, GC, E, rect(2, 26.35, 26.6), 0.14)

  // ---- the porch: five pointed arches on columns under a carved parapet
  const PX = 18.2, P0 = 22, P1 = 34.1, pc: P2 = [PX, 28.05]
  const cols = [-3.98, -1.55, 1.33, 3.72].map((u) => u) // measured on the photo, from the centre
  const ends = [-6.05, ...cols, 6.05], open: Opening[] = []
  for (let i = 0; i < 5; i++) { const w = ends[i + 1] - ends[i] - 0.3; open.push({ u: (ends[i] + ends[i + 1]) / 2, w, spring: 16.1, rise: i === 2 ? 1.75 : 1.5 }) }
  arcade(m.stone, pc, E, -6.05, 6.05, 16.05, 18.3, open, 0.55, A)
  for (const o of open) archBand(m.trim, pc, E, o.w, o.spring, o.rise, det ? 0.28 : 0.24, 0.1, A, 0, o.u)
  box(m.stone, GX, PX, P0, P1, 18.2, 18.32, true)
  box(m.trim, PX - 0.55, PX + 0.14, P0, P1, 18.1, 18.3, true); box(m.stone, PX - 0.4, PX, P0, P1, 18.3, 18.85); box(m.trim, PX - 0.48, PX + 0.1, P0, P1, 18.85, 19, true)
  if (det) for (let i = 0; i < 11; i++) onWall(m.trim, pc, E, disc(0.17, 18.57, 6, (i - 5) * 1.08), 0.06)
  cols.forEach((u, i) => {
    const x = PX - 0.28, y = 28.05 + u, inner = i === 1 || i === 2
    if (inner) box(m.trim, x - 0.36, x + 0.36, y - 0.36, y + 0.36, 12.9, 14.6)
    lathe(m.trim, x, y, [[0.26, 14.5], [0.19, 14.75], [0.17, 15.65], [0.31, 16.05]], det ? 10 : 6); box(m.trim, x - 0.3, x + 0.3, y - 0.3, y + 0.3, 15.95, 16.1, true)
  })
  both((s) => { // low walls under the outer arches, with the half columns at the ends
    const y = 28.05 + s * 5.05, x = PX - 0.28
    box(m.stone, PX - 0.55, PX + 0.05, y - 1.08, y + 1.0, B, 14.4); box(m.trim, PX - 0.62, PX + 0.12, y - 1.12, y + 1.0, 14.4, 14.56, true)
    lathe(m.trim, x, 28.05 + s * 5.9, [[0.24, 14.5], [0.18, 14.75], [0.17, 15.65], [0.3, 16.05]], det ? 8 : 5)
    onWall(m.door, [16.9, s > 0 ? 33.97 : 22.21], [0, -s], lancet(1.5, 14, 16, 1.2, A), 0.05) // the side doors, in the tower and turret
  })
  box(m.stone, GX, PX - 0.1, P0, P1, B, 13.75); box(m.stone, PX - 0.2, PX + 0.45, 24.1, 31.8, B, 13.45); box(m.stone, PX, PX + 0.95, 24.1, 31.8, B, 13.15)
  for (const [u, w] of [[0, 1.8], [-1.6, 0.9], [1.6, 0.9], [-3.4, 0.8], [3.4, 0.8]]) onWall(m.window, GC, E, rect(w, 15.3, 17.35, u), 0.05)
  onWall(m.trim, GC, E, rect(9.6, 15.1, 15.28), 0.12)

  // ---- the tower
  const TC: P2 = [15.25, 37.1], T = 3.05
  box(m.stone, TC[0] - T, TC[0] + T, TC[1] - T, TC[1] + T, B, 21.3)
  band(TC[0] - T, TC[0] + T, TC[1] - T, TC[1] + T, 14.55, 0.2, 0.1); band(TC[0] - T, TC[0] + T, TC[1] - T, TC[1] + T, 18.05, 0.25, 0.1)
  band(TC[0] - T, TC[0] + T, TC[1] - T, TC[1] + T, 21.25, 0.4, 0.28)
  const C = T - 0.35 // the wall between the piers
  box(m.stone, TC[0] - C, TC[0] + C, TC[1] - C, TC[1] + C, 21.6, 35.6)
  spire(m.roof, sq(TC, 2.5), 35.7, TC, 42.7, 0.18)
  for (const i of [-1, 1]) for (const j of [-1, 1]) {
    const x = TC[0] + i * (T - 0.62), y = TC[1] + j * (T - 0.62)
    box(m.stone, x - 0.55, x + 0.55, y - 0.55, y + 0.55, 21.6, 37.3)
    if (det) { band(x - 0.55, x + 0.55, y - 0.55, y + 0.55, 32.9, 0.22, 0.1); band(x - 0.55, x + 0.55, y - 0.55, y + 0.55, 34.45, 0.22, 0.08) }
    band(x - 0.55, x + 0.55, y - 0.55, y + 0.55, 37.25, 0.25, 0.13)
    spire(m.roof, sq([x, y], 0.6), 37.5, [x, y], 38.9); finial(x, y, 38.6, 2, 0.26)
    // copper hips
    const a: V3 = [TC[0] + i * 2.52, TC[1] + j * 2.52, 35.75], b: V3 = [TC[0] + i * 0.47, TC[1] + j * 0.47, 42.75]
    if (det) for (const [ex, ey] of [[0.22, 0], [0, 0.22]]) face(m.patina, [a, b, [b[0] - i * ex, b[1] - j * ey, b[2]], [a[0] - i * ex, a[1] - j * ey, a[2]]], [i * (ey ? 1 : 0.01), j * (ex ? 1 : 0.01), 0.3])
  }
  for (const d of [E, W, NN, S]) {
    const c = (o: number): P2 => [TC[0] + d[0] * o, TC[1] + d[1] * o]
    // the lower storeys' paired windows, where nothing stands against the tower
    if (d === E || d === NN) for (const u of [-0.95, 0.95]) { win(c(T), d, 1.15, 15.1, 17.5, u); win(c(T), d, 1.15, 18.9, 20.8, u) }
    // three tiers of three, shared piers and pointed heads
    for (const u of [-1.2, 0, 1.2]) {
      for (const [z0, z1] of [[22.2, 24.7], [25.8, 28.4], [29.5, 32.3]]) {
        if (z0 < 25 && d === W) continue // the nave roof
        onWall(m.window, c(C), d, rect(0.66, z0, z1, u), 0.05)
        if (det) onWall(m.trim, c(C), d, rect(0.8, z0 - 0.75, z0 - 0.05, u), 0.09)
      }
      onWall(m.window, c(C), d, lancet(0.66, 32.75, 32.95, 0.65, 3, u), 0.05)
      archBand(m.trim, c(C), d, 0.72, 32.95, 0.7, det ? 0.2 : 0.18, det ? 0.16 : 0.07, det ? 4 : 2, 0, u)
    }
    for (const u of [-1.72, -0.6, 0.6, 1.72]) onWall(m.stone, c(C), d, rect(Math.abs(u) > 1 ? 0.3 : 0.46, 21.7, 32.8, u), 0.24)
    if (det) { onWall(m.trim, c(C), d, rect(3.8, 32.6, 32.74), 0.27, 0.02); for (let i = -3; i <= 3; i++) onWall(m.stone, c(C), d, lancet(0.34, 34.75, 35.15, 0.2, 2, i * 0.5), 0.14, 0) }
    onWall(m.trim, c(C), d, rect(3.8, 34.3, 34.6), 0.24, -0.05); onWall(m.patina, c(C), d, rect(3.8, 35.45, 35.85), 0.3, -0.4)
    // the dormer
    const f = c(2.12), wide = 0.72, pt = (u: number, o: number, z: number): V3 => [f[0] - d[1] * u - d[0] * o, f[1] + d[0] * u - d[1] * o, z]
    onWall(m.trim, f, d, [[-wide, 35.7], [wide, 35.7], [wide, 38.1], [0, 39.6], [-wide, 38.1]], 0, -0.07)
    both((s) => {
      face(m.trim, [pt(s * wide, 0, 35.7), pt(s * wide, 0.95, 35.7), pt(s * wide, 0.95, 38.1), pt(s * wide, 0, 38.1)], [-d[1] * s, d[0] * s, 0])
      face(m.trim, [pt(s * wide * 1.25, -0.12, 37.9), pt(0, -0.12, 39.75), pt(0, 1.5, 39.75), pt(s * wide * 1.25, 1.05, 37.9)], [-d[1] * s, d[0] * s, 0.6])
      face(m.trim, [pt(s * wide * 1.25, -0.12, 37.7), pt(0, -0.12, 39.5), pt(0, -0.12, 39.75), pt(s * wide * 1.25, -0.12, 37.9)], [d[0], d[1], 0])
    })
    onWall(m.roof, f, d, lancet(0.8, 36.2, 37.5, 0.9, A), 0.05)
    if (det) for (const z of [36.5, 36.9, 37.3, 37.7]) onWall(m.trim, f, d, rect(0.62, z, z + 0.09), 0.08)
  }
  // the copper cap and cross, broadside to the street
  spire(m.patina, sq(TC, 0.66), 42.45, TC, 43.7, 0.3)
  if (det) for (const i of [-1, 1]) for (const j of [-1, 1]) lathe(m.patina, TC[0] + i * 0.5, TC[1] + j * 0.5, [[0.14, 42.7], [0.2, 42.95], [0, 43.3]], 5)
  box(m.patina, TC[0] - 0.11, TC[0] + 0.11, TC[1] - 0.11, TC[1] + 0.11, 43.6, 46.4)
  box(m.patina, TC[0] - 0.11, TC[0] + 0.11, TC[1] - 0.72, TC[1] + 0.72, 45.3, 45.55, true)

  // ---- the turret at the other end of the front
  const UC: P2 = [15.2, 19.15], U = 3
  box(m.stone, UC[0] - U, UC[0] + U, UC[1] - U, UC[1] + U, B, 24.1)
  band(UC[0] - U, UC[0] + U, UC[1] - U, UC[1] + U, 14.55, 0.2, 0.08); band(UC[0] - U, UC[0] + U, UC[1] - U, UC[1] + U, 18.05, 0.22, 0.1); band(UC[0] - U, UC[0] + U, UC[1] - U, UC[1] + U, 21.3, 0.35, 0.22)
  box(m.roof, UC[0] - U - 0.12, UC[0] + U + 0.12, UC[1] - U - 0.12, UC[1] + U + 0.12, 23.95, 24.25, true)
  spire(m.roof, sq(UC, U + 0.1), 24.25, UC, 29.4, 0.08); finial(UC[0], UC[1], 29.1, 2.5, 0.42)
  for (const i of [-1, 1]) for (const j of [-1, 1]) {
    const x = UC[0] + i * (U - 0.4), y = UC[1] + j * (U - 0.4)
    box(m.stone, x - 0.55, x + 0.55, y - 0.55, y + 0.55, 21.6, 25.4); band(x - 0.55, x + 0.55, y - 0.55, y + 0.55, 25.35, 0.2, 0.12)
    spire(m.roof, sq([x, y], 0.66), 25.55, [x, y], 27); finial(x, y, 26.7, 1.8, 0.24)
  }
  for (const u of [-0.95, 0.95]) { win([UC[0] + U, UC[1]], E, 1.15, 15.1, 17.4, u); win([UC[0] + U, UC[1]], E, 1.15, 18.95, 20.9, u) }
  for (const u of [-1.25, 0, 1.25]) win([UC[0] + U, UC[1]], E, 0.75, 22.25, 23.7, u)

  // ---- the canted bay and the wall south of the turret
  const bay: P2[] = [[14, 6.8], [16.9, 6.8], [18.2, 8.3], [18.2, 12.6], [16.9, 14.1], [14, 14.1]]
  const out = (k: number) => bay.map(([x, y]) => [14 + (x - 14) * (1 + k * 0.24), 10.45 + (y - 10.45) * (1 + k * 0.27)] as P2)
  prism(m.stone, bay, B, 21.2); prism(m.trim, out(0.25), 14.3, 14.5, true); prism(m.trim, out(0.25), 18.0, 18.2, true); prism(m.roof, out(0.42), 21.15, 21.5, true)
  spire(m.roof, out(0.42), 21.5, [12.9, 10.45], 25.3)
  if (det) for (const i of [1, 2, 3, 4]) { const [x, y] = out(0.42)[i]; strip3(m.patina, [x, y, 21.53], [12.9, 10.45, 25.36], 0.13) }
  function strip3(p: Part, a: V3, b: V3, w: number) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (-(b[1] - a[1]) / l) * w, ny = ((b[0] - a[0]) / l) * w; for (const s of [-1, 1]) face(p, [[a[0], a[1], a[2] + 0.1], [b[0], b[1], b[2] + 0.1], [b[0] + nx * s, b[1] + ny * s, b[2] - 0.06], [a[0] + nx * s, a[1] + ny * s, a[2] - 0.06]], [nx * s, ny * s, 1]) }
  const cant: P2 = [1.5, 1.3]
  for (const [z0, z1] of [[15.1, 17.3], [18.7, 20.6]]) {
    for (const u of [-1, 1]) win([18.2, 10.45], E, 1.15, z0, z1, u)
    win([17.55, 13.35], cant, 1.05, z0, z1); win([17.55, 7.55], [1.5, -1.3], 1.05, z0, z1)
    win([15.4, 4.6], E, 1.15, z0, z1)
  }
  for (const u of [-1, 1]) onWall(m.window, [18.2, 10.45], E, rect(1.1, 12.6, 13.4, u), 0.05)
  if (det) { box(m.trim, 14.5, 15.5, 1.9, 6.8, 14.3, 14.5, true); box(m.trim, 14.5, 15.5, 1.9, 6.8, 18, 18.2, true) }

  // ---- the north side: broad leaded groups in two storeys between pilasters
  for (const [i, x] of [8.6, 2.4, -3.8].entries()) {
    const c: P2 = [x, 38.1], n = det ? 5 : 1, w = 4.2
    onWall(m.window, c, NN, rect(w, 18.2, 20.6), 0.05); onWall(m.window, c, NN, rect(w - 0.6, 14.4, 16.2), 0.05)
    onWall(m.trim, c, NN, rect(w + 0.4, 20.6, 20.85), 0.12)
    if (det) for (let k = 1; k < n; k++) { onWall(m.trim, c, NN, rect(0.14, 18.2, 20.6, w * (k / n - 0.5)), 0.1); onWall(m.trim, c, NN, rect(0.14, 14.4, 16.2, (w - 0.6) * (k / n - 0.5)), 0.1) }
    if (i < 2) onWall(m.stone, [x - 3.1, 38.1], NN, rect(0.6, B, 20.8), 0.2)
  }
  box(m.trim, -10.4, 12.3, 38, 38.2, 17.1, 17.3, true)

  // ---- the link and the 1920s education wing, gabled to the street
  gabled(m.stone, m.roof, m.trim, { x: [-1.3, 3.5], y: [-8, 6], z0: B, eave: 21.6, ridge: 23.7, axis: 'y' })
  gabled(m.stone, m.roof, m.trim, { x: [-7.3, 0.5], y: [-5.6, 0.2], z0: B, eave: 21.6, ridge: 23.6, axis: 'x', hip: [2.6, 0] })
  for (const y of [0.2, -3.4]) for (const [z0, z1] of [[15.4, 17.2], [19, 20.7]]) win([3.5, y], E, 0.95, z0, z1)
  const KX = 16.3, KY = -14.65, KC: P2 = [KX + 0.12, KY], KB: P2 = [KX, KY]
  gabled(m.stone, m.roof, m.trim, { x: [-12.9, KX], y: [-22.9, -6.4], z0: B, eave: 22.3, ridge: 30.4, axis: 'x', cope: [true, true] })
  box(m.stone, -12.6, -10, -7.8, -5.3, B, 30.9); band(-12.6, -10, -7.8, -5.3, 30.8, 0.35, 0.12); flat(-12.6, -10, -7.8, -5.3, 31.15)
  box(m.stone, KX - 0.3, KX + 0.12, -22.9, -6.4, 18.75, 21.45) // the top storey, on the coping's plane
  for (const [z0, z1] of [[11.2, 13.5], [15.6, 17.8], [19.2, 21.45]]) for (const u of [-5.95, -4.55, 4.55, 5.95]) win(z1 > 21.4 ? KC : KB, E, 0.95, z0, z1, u)
  // the cast-stone centre: two storeys of lights under a low arch
  onWall(m.trim, KB, E, [[-2.75, 15.1], [2.75, 15.1], ...head(5.5, 21.6, 2.3, A + 1)], 0.2)
  for (const [z0, z1] of [[15.6, 17.8], [19.2, 21.45]]) for (const [u, w] of det ? [[-1.95, 0.9], [-0.52, 0.92], [0.52, 0.92], [1.95, 0.9]] : [[-1.95, 0.9], [0, 2], [1.95, 0.9]]) onWall(m.window, KB, E, rect(w, z0, z1, u), 0.25)
  if (det) {
    onWall(m.stone, KB, E, lancet(3.9, 22.05, 22.05, 1.3, 4), 0.25)
    onWall(m.trim, KB, E, [[-0.35, 23.05], [-0.35, 22.55], [0, 22.2], [0.35, 22.55], [0.35, 23.05]], 0.36, 0.25)
    for (const u of [-1.2, 1.2]) onWall(m.trim, KB, E, rect(0.2, 22, 22.95, u), 0.29)
    for (const u of [-1.95, 0, 1.95]) onWall(m.stone, KB, E, rect(u ? 0.9 : 2, 18.15, 18.8, u), 0.25)
  }
  onWall(m.window, KC, E, lancet(0.7, 25.6, 26.6, 0.6, 3), 0.05)
  for (const z of [14.6, 18.6]) both((s) => onWall(m.trim, KB, E, rect(5.4, z, z + 0.2, s * 5.5), 0.12, -0.05))
  // its porch: three pointed doorways
  const QX = 18, qc: P2 = [QX, KY], q: Opening[] = [-2.3, 0, 2.3].map((u) => ({ u, w: 1.85, spring: 12.6, rise: 1.55 }))
  arcade(m.stone, qc, E, -3.8, 3.8, 10, 14.75, q, 0.4, A)
  for (const o of q) archBand(m.trim, qc, E, 1.85, 12.6, 1.55, 0.26, 0.12, A, 0, o.u)
  box(m.stone, KX, QX - 0.4, KY - 3.8, KY + 3.8, B, 14.75); both((s) => { box(m.stone, QX - 0.9, QX + 0.35, KY + s * 3.35, KY + s * 3.95, B, 13.8); box(m.trim, QX - 0.9, QX + 0.42, KY + s * 3.3, KY + s * 4, 13.8, 14, true); box(m.stone, KX, QX, KY + s * 3.3, KY + s * 3.8, B, 14.75) })
  for (const u of [-1.15, 1.15]) { box(m.stone, QX - 0.35, QX + 0.12, KY + u - 0.24, KY + u + 0.24, B, 11.2); lathe(m.trim, QX - 0.08, KY + u, [[0.17, 11.1], [0.15, 12.3], [0.27, 12.6]], det ? 8 : 5) }
  box(m.trim, KX, QX + 0.12, KY - 3.9, KY + 3.9, 14.7, 14.9, true)
  for (const u of det ? [-2.3, 0, 2.3] : [0]) box(m.trim, QX - 0.35, QX + 0.12, KY + u - (det ? 0.95 : 3), KY + u + (det ? 0.95 : 3), 14.9, 15.2)
  for (const u of [-2.3, 0, 2.3]) { onWall(m.door, [QX - 0.4, KY], E, rect(1.35, 10.1, 12.3, u), 0.06); onWall(m.window, [QX - 0.4, KY], E, lancet(1.7, 12.45, 12.6, 1.4, A, u), 0.05); if (det) for (const v of [-0.4, 0, 0.4]) onWall(m.trim, [QX - 0.4, KY], E, rect(0.07, 12.45, 13.3, u + v), 0.08) }
  // its south side, towards the car park
  for (const [z0, z1] of [[11.4, 13.2], [15.4, 17.4], [19, 21]]) { for (const x of [11.2, 13]) win([x, -22.9], S, 0.95, z0, z1); if (z0 > 18) win([7.4, -22.9], S, 0.8, 19.8, 21) }

  // ---- the terrace, the low link and the 1960s south wing
  box(m.stone, -12, -4.8, -30.7, -22.8, B, 10.1)
  box(m.stone, -4.8, 4.9, -31, -22.5, B, 18.3); band(-4.8, 4.9, -30.6, -23, 18.2, 0.25, 0.1); flat(-4.8, 4.9, -30.6, -23, 18.45)
  const VX = 0.45, V = 8.35
  gabled(m.stone, m.roof, m.trim, { x: [VX - V, VX + V], y: [-54.1, -30.6], z0: B, eave: 18.1, ridge: 26.2, axis: 'y', cope: [true, true] })
  gabled(m.stone, m.roof, m.trim, { x: [VX - 3.75, VX + 3.75], y: [-57, -53.5], z0: B, eave: 17, ridge: 20.6, axis: 'y', cope: [true, false] })
  both((s) => {
    const c: P2 = [VX + s * V, -42.3], n: P2 = [s, 0]
    for (const y of [-7.4, 0, 7.4]) for (const [z0, z1] of [[8, 9.7], [11.4, 13.5], [15.3, 17.4]]) {
      if (det) for (const u of [-1.6, 0, 1.6]) win(c, n, 0.95, z0, z1, y + u)
      else onWall(m.window, c, n, rect(4.15, z0, z1, y), 0.05)
      if (!det) for (const u of [-0.8, 0.8]) onWall(m.stone, c, n, rect(0.6, z0, z1, y + u), 0.09)
    }
    onWall(m.trim, c, n, rect(23.3, 14.2, 14.45), 0.1, -0.05)
    onWall(m.trim, [VX + s * 6.1, -54.1], S, rect(4.6, 14.2, 14.45), 0.1, -0.05)
    onWall(m.trim, [VX + s * 3.75, -55.7], n, rect(2.6, 14.2, 14.45), 0.1, -0.05)
  })
  const vt: P2 = [VX, -57.12]
  box(m.stone, VX - 3.75, VX + 3.75, -57.12, -56.7, B, 16.15)
  onWall(m.trim, vt, S, lancet(1.25, 6.6, 15.9, 1.0, A), 0.08); for (const [z0, z1] of [[7, 8.8], [10.6, 12.6]]) onWall(m.window, vt, S, rect(0.85, z0, z1), 0.13)
  onWall(m.window, vt, S, lancet(0.85, 14, 15.8, 0.75, A), 0.13)
  onWall(m.window, vt, S, lancet(0.45, 18.3, 18.9, 0.35, 2), 0.05); onWall(m.window, [VX, -54.22], S, lancet(0.6, 23, 24, 0.5, 2), 0.05)
  // the side door under its barrel awning
  win([VX + 3.75, -55.5], E, 0.9, 11, 12.7)
  onWall(m.door, [VX + 3.75, -55.7], E, rect(1.1, 6.7, 8.7), 0.05)
  const aw = head(2.1, 8.8, 1.05, 4).map(([y, z]) => [y - 55.7, z] as P2)
  for (let i = 0; i + 1 < aw.length; i++) { const [a, b] = [aw[i], aw[i + 1]]; face(m.door, [[VX + 3.75, a[0], a[1]], [VX + 5.6, a[0], a[1] - 0.1], [VX + 5.6, b[0], b[1] - 0.1], [VX + 3.75, b[0], b[1]]], [0, (a[0] + b[0]) / 2 + 55.7, 0.6]) }
  face(m.door, aw.map(([y, z]) => [VX + 5.6, y, z - 0.1] as V3), [1, 0, 0]); face(m.door, [[VX + 3.75, aw[0][0], 8.75], [VX + 5.6, aw[0][0], 8.7], [VX + 5.6, aw[8][0], 8.7], [VX + 3.75, aw[8][0], 8.75]], [0, 0, -1])
  return m
}

if (import.meta.main)
  for (const det of [false, true]) {
    const m = build(det)
    await save(ID, 'Central United Methodist Church', det, [
      { part: m.stone, material: finish('central-limestone', 0xd8d0c2) },
      { part: m.trim, material: PALETTE.trim },
      { part: m.roof, material: finish('slate', 0x7d8791) },
      { part: m.patina, material: finish('copper-green', 0x86b9a4) },
      { part: m.window, material: PALETTE.window },
      { part: m.door, material: finish('door-orange', 0xc0764a) },
    ], BASE, { anchor: [35.5935515, -82.5536578], bearing: 348.2, height: 40.5 })
  }
