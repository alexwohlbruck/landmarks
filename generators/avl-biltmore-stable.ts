/**
 * Biltmore stable, Asheville, North Carolina (Richard Morris Hunt, 1895): the
 * carriage house and stable north of Biltmore House, round its brick court,
 * now shops and a cafe. OSM way/225453265, which covers only this building.
 *
 * Frame: Biltmore House's own (its generator's local x, y; bearing 15), so the
 * two meet. The anchor is that frame's (27, 83).
 * Where it meets the house: the house model ends at its chimney gable, local
 * y = 54. The flat two-step link beyond it, up to the stable's west shop wing
 * at y = 59.6, is part of this model, and starts 0.4 m inside the gable.
 * Position: OSM draws the stable about 3 m further east than the lidar and the
 * aerial do, relative to the house. The model stays where they put it, or the
 * link would miss the gable.
 * Height: y = 0 is 15.87 m above the lidar's lowest return at the house. The
 * map puts the house's y = 0 at 670.93 m and this one's at 673.70 m (tools/
 * terrain.ts), 2.77 m apart, and the house's is 13.1 on the same scale, so the
 * two models' courts and cornices line up. The court is at 23.5; nothing on
 * the walls starts below the ground outside.
 *
 * Measured, lidar NC_Phase5_Buncombe_2017 (USGS 3DEP, flown 2017) with the USGS
 * NAIP aerial: every plan rectangle, eaves, ridges, hips, the canopy's slope,
 * the link's two levels, five chimneys, three ventilators, the gables' places.
 * From photos, scaled by the lidar: the court front's stone and shingled
 * gables, clock, canopy, shopfronts, ventilators, chimney caps; the east
 * front's six pairs of round-headed lights and four small dormers (1890s).
 * Estimated: the west front (a copy of the east), the windows on the north
 * front, the north-east pavilion and under the canopy; the north gables'
 * faces (lidar shows the same gables as on the court). No open photo shows
 * those sides.
 * Left out: the summer marquee, signs, tables, downpipes, carving, shingle
 * courses, a round-arched opening low on the 1890s east front.
 *
 * Night: no openly licensed night photo was found; only the windows glow.
 *
 * Photos (author, licence):
 * - Stables, Biltmore Estate, Asheville, NC (31786155607): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Stables,_Biltmore_Estate,_Asheville,_NC_(31786155607).jpg
 * - Stables, Biltmore Estate, Asheville, NC (31786157497): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Stables,_Biltmore_Estate,_Asheville,_NC_(31786157497).jpg
 * - Stables, Biltmore Estate, Asheville, NC (32852550388): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Stables,_Biltmore_Estate,_Asheville,_NC_(32852550388).jpg
 * - Stables, Biltmore Estate, Asheville, NC (46002938874): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Stables,_Biltmore_Estate,_Asheville,_NC_(46002938874).jpg
 * - Stables, Biltmore Estate, Asheville, NC (46002946914): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Stables,_Biltmore_Estate,_Asheville,_NC_(46002946914).jpg
 * - Stables, Biltmore Estate, Asheville, NC (46727555761): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Stables,_Biltmore_Estate,_Asheville,_NC_(46727555761).jpg
 * - View from North Approach. LCCN2016650637: T. H. Lindsey (Library of Congress), Public domain
 *   https://commons.wikimedia.org/wiki/File:View_from_North_Approach._LCCN2016650637.jpg
 * - Postcard depicting the Biltmore House; Asheville, NC c. 1915 - PhC 205 4 044: J. H. Law (State Archives of North Carolina), no known copyright restrictions
 *   https://commons.wikimedia.org/wiki/File:Postcard_depicting_the_Biltmore_House;_Asheville,_NC_c._1915_-_PhC_205_4_044.jpg
 * No look-only source shaped the model.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type P2 = [number, number]
/** A wall to hang things on: origin, direction along it, outward normal. */
export type Frame = { o: P2; u: P2; n: P2 }

// ------------------------------------------------ helpers, shared with the conservatory
/** A flat convex polygon facing `n`; `Part.tri` winds it to the normal. */
export const face = (p: Part, pts: V3[], n: V3) => {
  const l = Math.hypot(...n), m: V3 = [n[0] / l, n[1] / l, n[2] / l]
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    if (area(a, b, c) > 1e-5) p.tri(a, b, c, undefined, undefined, undefined, [m, m, m])
  }
}
const cross = (a: V3, b: V3, c: V3): V3 => {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
}
const area = (a: V3, b: V3, c: V3) => Math.hypot(...cross(a, b, c))
/** A convex polygon turned to face away from `from`. */
export const away = (p: Part, pts: V3[], from: V3) => {
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[0], b = pts[i], c = pts[i + 1], n = cross(a, b, c)
    if (Math.hypot(...n) < 1e-5) continue
    if (n[0] * (a[0] - from[0]) + n[1] * (a[1] - from[1]) + n[2] * (a[2] - from[2]) >= 0) p.tri(a, b, c)
    else p.tri(a, c, b)
  }
}
export const ring = (poly: P2[], z: number): V3[] => poly.map(([x, y]) => [x, y, z])
export const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
export const prism = (p: Part, poly: P2[], z0: number, z1: number, top = true, bottom = false) => {
  p.loft([ring(poly, z0), ring(poly, z1)])
  if (top) p.cap(ring(poly, z1), true)
  if (bottom) p.cap(ring(poly, z0), false)
}
export const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) =>
  prism(p, rect(x0, x1, y0, y1), z0, z1, true, bottom)
const unit = ([x, y]: P2): P2 => { const l = Math.hypot(x, y); return [x / l, y / l] }
/** Push a convex counter-clockwise plan outward by `d`. */
export const grow = (poly: P2[], d: number): P2[] => poly.map((v, i) => {
  const a = poly[(i + poly.length - 1) % poly.length], b = poly[(i + 1) % poly.length]
  const n1 = unit([v[1] - a[1], a[0] - v[0]]), n2 = unit([b[1] - v[1], v[0] - b[0]])
  const k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1])
  return [v[0] + (n1[0] + n2[0]) * k, v[1] + (n1[1] + n2[1]) * k]
})
export const ngon = (x: number, y: number, r: number, n = 8): P2[] => Array.from({ length: n }, (_, i) => {
  const a = (Math.PI * (2 * i + 1)) / n
  return [x + r * Math.cos(a), y + r * Math.sin(a)]
})
// Positions along a wall are absolute: y on east and west walls, x on the others.
export const east = (x: number): Frame => ({ o: [x, 0], u: [0, 1], n: [1, 0] })
export const west = (x: number): Frame => ({ o: [x, 0], u: [0, 1], n: [-1, 0] })
export const north = (y: number): Frame => ({ o: [0, y], u: [1, 0], n: [0, 1] })
export const south = (y: number): Frame => ({ o: [0, y], u: [1, 0], n: [0, -1] })
export const at = (f: Frame, c: number, z: number, d: number): V3 => [f.o[0] + f.u[0] * c + f.n[0] * d, f.o[1] + f.u[1] * c + f.n[1] * d, z]
export const panel = (p: Part, f: Frame, pts: P2[], d: number) => face(p, pts.map(([c, z]) => at(f, c, z, d)), [f.n[0], f.n[1], 0])
export const plate = (p: Part, f: Frame, c0: number, c1: number, z0: number, z1: number, d: number) => panel(p, f, [[c0, z0], [c1, z0], [c1, z1], [c0, z1]], d)
/** A block standing on a wall, from depth d0 to d1, without its back. */
export const block = (p: Part, f: Frame, c0: number, c1: number, z0: number, z1: number, d0: number, d1: number, bottom = true) => {
  const q = (c: number, z: number, d: number) => at(f, c, z, d), m = q((c0 + c1) / 2, (z0 + z1) / 2, (d0 + d1) / 2)
  plate(p, f, c0, c1, z0, z1, d1)
  away(p, [q(c0, z1, d0), q(c1, z1, d0), q(c1, z1, d1), q(c0, z1, d1)], m)
  if (bottom) away(p, [q(c0, z0, d0), q(c1, z0, d0), q(c1, z0, d1), q(c0, z0, d1)], m)
  for (const c of [c0, c1]) away(p, [q(c, z0, d0), q(c, z1, d0), q(c, z1, d1), q(c, z0, d1)], m)
}
/** The points of a round head, left to right, springing at z. */
export const arc = (c: number, r: number, z: number, n: number): P2[] =>
  Array.from({ length: n + 1 }, (_, i) => [c - r * Math.cos((Math.PI * i) / n), z + r * Math.sin((Math.PI * i) / n)])
/** A flat band round a head, between two radii. */
export const archBand = (p: Part, f: Frame, a: P2[], b: P2[], d: number) => {
  for (let i = 0; i < a.length - 1; i++) panel(p, f, [a[i], a[i + 1], b[i + 1], b[i]], d)
}

// ------------------------------------------------------------------- the stable
// Plan: Biltmore House's own frame (its generator's local x, y), so the two
// meet. Heights: metres above the lidar's lowest return at the house, 657.59 m.
const DATUM = 15.87 // y = 0; see "Height" above
const CENTRE: P2 = [27, 83] // the anchor
const COURT = 23.5, EAVE = 30

function build(D: boolean) {
  const lime = new Part(), worn = new Part(), slate = new Part()
  const green = new Part(), win = new Part(), dark = new Part()
  const SEG = D ? 10 : 6

  const cornice = (poly: P2[], z: number, out = 0.45, h = 0.9) => {
    const o = grow(poly, out)
    worn.loft(D ? [ring(poly, z - h), ring(grow(poly, out * 0.35), z - h * 0.65), ring(grow(poly, out * 0.45), z - h * 0.35), ring(o, z - h * 0.25), ring(o, z)] : [ring(poly, z - h), ring(o, z)])
  }
  /** Copper along a hip, valley or ridge. */
  const lead = (a: V3, b: V3, w = 0.2, t = 0.1) => {
    const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]) || 1, s: P2 = [-d[1] / l, d[0] / l]
    const p = (v: V3, k: number, up: number): V3 => [v[0] + s[0] * w * k, v[1] + s[1] * w * k, v[2] + up]
    const low: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2 - 1]
    for (const k of [-1, 1]) away(green, [p(a, k, -0.04), p(b, k, -0.04), p(b, 0, t * 2), p(a, 0, t * 2)], low)
  }
  type Rect = [number, number, number, number]
  /** A flared slate hip from a plan to a ridge; `ends` leaves out faces lost in another roof. */
  const hip = (poly: P2[], r: Rect, z0: number, z1: number, flare: P2, skip: number[] = []) => {
    const end = poly.map(([x, y]): P2 => [Math.min(r[1], Math.max(r[0], x)), Math.min(r[3], Math.max(r[2], y))])
    const rings = [[0, 0] as P2, flare, [1, 1] as P2].map(([t, h]) => poly.map(([x, y], i): V3 => [x + (end[i][0] - x) * t, y + (end[i][1] - y) * t, z0 + (z1 - z0) * h]))
    const m: V3 = [(r[0] + r[1]) / 2, (r[2] + r[3]) / 2, z0 - 4]
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      if (!skip.includes(i)) for (const k of [0, 1]) away(slate, [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]], m)
      if (skip.length === 0) for (const k of [0, 1]) lead(rings[k][i], rings[k + 1][i])
    }
    const ridge = (r[1] - r[0] > r[3] - r[2]) ? rect(r[0], r[1], r[2] - 0.2, r[3] + 0.2) : rect(r[0] - 0.2, r[1] + 0.2, r[2], r[3])
    prism(green, ridge, z1 - 0.3, z1 + 0.25)
  }
  /** A stone cross on a gable. */
  const crossOn = (f: Frame, c: number, z: number, d: number) => {
    block(worn, f, c - 0.13, c + 0.13, z - 0.3, z + 1.2, d - 0.26, d)
    block(worn, f, c - 0.45, c + 0.45, z + 0.45, z + 0.75, d - 0.26, d)
  }
  /** The big stone gable standing on a wall head, with its triple window. */
  const stoneGable = (f: Frame, c: number, o: { w?: number; apex?: number; back?: number; clock?: boolean } = {}) => {
    const w = (o.w ?? 5.4) / 2, sh = 32.7, apex = o.apex ?? 36.6, back = o.back ?? 5.5, d = 0.2, ridge = apex - 1.5
    panel(lime, f, [[c - w, EAVE - 1.6], [c + w, EAVE - 1.6], [c + w, sh], [c, apex], [c - w, sh]], d)
    const m = at(f, c, 31, -back / 2)
    for (const s of [-1, 1]) {
      const e = c + s * w
      away(lime, [at(f, e, EAVE - 1.6, d), at(f, e, sh, d), at(f, e, sh, -0.35), at(f, e, EAVE - 1.6, -0.35)], m)
      // coping, its back, and the kneeler at its foot
      away(worn, [at(f, e, sh, d), at(f, c, apex, d), at(f, c, apex, -0.35), at(f, e, sh, -0.35)], m)
      panel(worn, f, [[e, sh], [e, sh - 0.32], [c, apex - 0.36], [c, apex]], d + 0.02)
      block(worn, f, e - (s > 0 ? 0.1 : 0.35), e + (s > 0 ? 0.35 : 0.1), sh - 0.55, sh + 0.15, -0.35, d + 0.1)
      face(lime, [at(f, e, sh - 0.8, -0.35), at(f, e, sh, -0.35), at(f, c, apex, -0.35), at(f, c, sh - 0.8, -0.35)], [-f.n[0], -f.n[1], 0])
      // slate cheeks and roof
      const x = c + s * (w - 0.15)
      away(slate, [at(f, x, 29.8, -0.3), at(f, x, sh - 0.7, -0.3), at(f, x, sh - 0.7, -back), at(f, x, 29.8, -back)], m)
      away(slate, [at(f, x, sh - 0.7, -0.3), at(f, c, ridge, -0.3), at(f, c, ridge, -back), at(f, x, sh - 0.7, -back)], m)
    }
    lead(at(f, c, ridge, -0.4), at(f, c, ridge, -back), 0.16, 0.08)
    const ww = w * 0.57
    plate(win, f, c - ww, c + ww, 30.1, 32.3, d + 0.04)
    for (const k of [-1, 1]) plate(lime, f, c + (k * ww) / 3 - 0.09, c + (k * ww) / 3 + 0.09, 30.1, 32.3, d + 0.07)
    if (D) {
      plate(lime, f, c - ww, c + ww, 31.45, 31.6, d + 0.08)
      block(worn, f, c - ww - 0.2, c + ww + 0.2, 32.3, 32.48, d, d + 0.14)
    }
    if (o.clock) {
      const circle = (r: number) => ngon(c, 33.65, r, D ? 14 : 8)
      if (D) panel(worn, f, circle(0.72), d + 0.03)
      panel(green, f, circle(0.55), d + 0.05)
      if (D) panel(lime, f, circle(0.34), d + 0.07)
    } else if (D) { // the iron fleur-de-lis
      plate(green, f, c - 0.07, c + 0.07, 33.2, 34.6, d + 0.05)
      plate(green, f, c - 0.36, c + 0.36, 33.75, 33.9, d + 0.05)
    }
    crossOn(f, c, apex, d - 0.05)
  }
  /** A steep slate gable, a pointed arch cut in its face over a strip of windows. */
  const slateGable = (f: Frame, c: number) => {
    const w = 2.75, z0 = 30.3, apex = 34.5, back = 5.6, d = 0.45, r = 1.75, foot = 29.7
    const m = at(f, c, 30, -back / 2)
    // half of a pointed arch: 0 at the springing, 1 at the point
    const pt = (t: number, s: number): P2 => [c + s * r * Math.cos((t * Math.PI) / 2.6) / 1 + (s * r * -Math.cos(Math.PI / 2.6)) * t, 31 + 2.1 * Math.sin((t * Math.PI) / 2)]
    const n = D ? 6 : 3
    for (const s of [-1, 1]) {
      const pts = Array.from({ length: n + 1 }, (_, i) => pt(i / n, s))
      const edge = (z: number): P2 => [c + (s * w * (apex - z)) / (apex - z0), z]
      panel(worn, f, [[pts[0][0], z0], edge(z0), edge(pts[0][1]), pts[0]], d)
      for (let i = 0; i < n; i++) {
        panel(worn, f, [pts[i], edge(pts[i][1]), edge(pts[i + 1][1]), pts[i + 1]], d)
        away(dark, [at(f, ...pts[i], d), at(f, ...pts[i + 1], d), at(f, ...pts[i + 1], -0.35), at(f, ...pts[i], -0.35)], at(f, c + s * 9, 32, 0))
        const e = 0.16 // dark lip of the arch
        const out = (q: P2): P2 => [q[0] + s * e * (1 - i / n), q[1] + e * (i / n)]
        panel(dark, f, [pts[i], pts[i + 1], out(pts[i + 1]), out(pts[i])], d + 0.03)
      }
      panel(worn, f, [pts[n], edge(pts[n][1]), [c, apex]], d)
      away(slate, [at(f, c + s * w, z0, d), at(f, c, apex, d), at(f, c, apex, -back), at(f, c + s * w, z0, -back)], m)
      away(dark, [at(f, c + s * r, foot, d - 0.4), at(f, c + s * r, 31, d), at(f, c + s * r, 31, -0.35), at(f, c + s * r, foot, -0.35)], at(f, c + s * 9, 32, 0))
      if (D) block(dark, f, c + s * r - 0.13, c + s * r + 0.13, foot, 31, -0.3, d - 0.1)
    }
    // recessed shingles over the window strip
    const inner = [...Array.from({ length: n + 1 }, (_, i) => pt(i / n, 1)), ...Array.from({ length: n }, (_, i) => pt((n - 1 - i) / n, -1))]
    panel(worn, f, inner, -0.3)
    plate(win, f, c - r, c + r, foot, 31, -0.3)
    for (const x of D ? [-0.6, 0.6] : [0]) plate(worn, f, c + x - 0.1, c + x + 0.1, foot, 31, -0.26)
    lead(at(f, c, apex, d), at(f, c, apex, -back), 0.14, 0.07)
    if (D) { const q = at(f, c, apex + 0.2, d - 0.05); box(green, q[0] - 0.2, q[0] + 0.2, q[1] - 0.06, q[1] + 0.06, q[2] - 0.2, q[2] + 0.25, true) }
  }
  /** A small dormer on the slope; `d` is its face, back from the wall. */
  const lucarne = (f: Frame, c: number, z: number, d: number, w: number, h: number, o: { copper?: boolean; pale?: boolean } = {}) => {
    const copper = o.copper
    const m = at(f, c, z, -d - 1.5), back = d + (copper ? 2 : 2.4), wall = copper ? z + h * 0.55 : z + 0.1
    panel(o.pale ? worn : slate, f, [[c - w, z - 0.4], [c + w, z - 0.4], [c + w, wall], [c, z + h], [c - w, wall]], -d)
    const g: Frame = { ...f, o: [f.o[0] - f.n[0] * d, f.o[1] - f.n[1] * d] }
    if (copper) plate(win, g, c - w * 0.6, c + w * 0.6, z + 0.1, wall - 0.1, 0.04)
    else { const k = o.pale ? 1 : 1.35; panel(win, g, [[c - w * 0.5 * k, z], [c + w * 0.5 * k, z], [c + w * 0.34 * k, z + h * 0.36], [c, z + h * 0.62], [c - w * 0.34 * k, z + h * 0.36]], 0.04) }
    for (const s of [-1, 1]) {
      away(copper ? green : slate, [at(f, c + s * (w + 0.12), wall - 0.05, -d + 0.12), at(f, c, z + h, -d + 0.12), at(f, c, z + h, -back), at(f, c + s * (w + 0.12), wall - 0.05, -back)], m)
      away(slate, [at(f, c + s * w, z - 0.4, -d), at(f, c + s * w, wall, -d), at(f, c + s * w, wall, -back), at(f, c + s * w, z - 0.4, -back)], m)
    }
  }
  /** Two round-headed lights, as they run under the eaves. */
  const pair = (f: Frame, c: number) => {
    for (const s of [-1.1, 1.1]) {
      const r = 0.92, a = arc(c + s, r, 27.8, SEG)
      panel(win, f, [[c + s - r, 26.9], [c + s + r, 26.9], ...[...a].reverse()], 0.04)
      if (!D) continue
      archBand(worn, f, a, arc(c + s, r + 0.22, 27.8, SEG), 0.08)
      plate(lime, f, c + s - 0.07, c + s + 0.07, 26.9, 28.65, 0.07)
      plate(lime, f, c + s - r, c + s + r, 27.72, 27.86, 0.075)
    }
    if (D) block(worn, f, c - 2.2, c + 2.2, 26.66, 26.9, 0, 0.16)
  }
  const small = (f: Frame, c: number, z: number, w = 1.1, h = 1.7) => {
    plate(win, f, c - w / 2, c + w / 2, z, z + h, 0.04)
    if (D) { plate(lime, f, c - 0.06, c + 0.06, z, z + h, 0.07); block(worn, f, c - w / 2 - 0.15, c + w / 2 + 0.15, z - 0.2, z, 0, 0.14) }
  }
  const chimney = (x: number, y: number, sx: number, sy: number) => {
    const plan = (k: number) => rect(x - sx / 2 - k, x + sx / 2 + k, y - sy / 2 - k, y + sy / 2 + k), top = 39.8
    lime.loft([ring(plan(0), 31), ring(plan(0), top - 1.3)])
    if (D) {
      worn.loft([ring(plan(0), top - 1.3), ring(plan(0.14), top - 1.15), ring(plan(0.14), top - 1), ring(plan(0.03), top - 0.95), ring(plan(0.03), top - 0.45), ring(plan(0.24), top - 0.3), ring(plan(0.24), top)])
      dark.cap(ring(plan(-0.3), top + 0.02), true)
    } else worn.loft([ring(plan(0.06), top - 1.3), ring(plan(0.24), top)])
    worn.cap(ring(plan(0.24), top), true)
  }
  /** An octagonal louvred ventilator on a ridge. */
  const cupola = (x: number, y: number, r: number, z: [number, number, number], roof: P2[], tip: number) => {
    const o = (k: number, h: number) => ring(ngon(x, y, k), h), [z0, z1, z2] = z
    slate.loft([o(r * 1.5, z0), o(r * 1.06, z1 - 0.35)])
    green.loft([o(r * 1.12, z1 - 0.35), o(r * 1.12, z1)]); green.cap(o(r * 1.12, z1), true)
    dark.loft([o(r, z1), o(r, z2)])
    const c = ngon(x, y, r)
    c.forEach((v, i) => {
      const a = Math.atan2(v[1] - y, v[0] - x), f: Frame = { o: v, u: [-Math.sin(a), Math.cos(a)], n: [Math.cos(a), Math.sin(a)] }
      if (D) block(green, f, -0.1, 0.1, z1, z2, -0.1, 0.06, false)
      const w = c[(i + 1) % 8], n = D ? 5 : 2, l = Math.hypot(w[0] - v[0], w[1] - v[1])
      const g: Frame = { o: [(v[0] + w[0]) / 2, (v[1] + w[1]) / 2], u: [(w[0] - v[0]) / l, (w[1] - v[1]) / l], n: [(w[1] - v[1]) / l, -(w[0] - v[0]) / l] }
      for (let k = 0; k < n; k++) { const h = z1 + ((z2 - z1) * (k + 0.6)) / n; plate(green, g, -l / 2 + 0.12, l / 2 - 0.12, h, h + (D ? 0.12 : 0.2), 0.04) }
    })
    dark.cap(o(roof[0][0], roof[0][1]), false)
    slate.loft(roof.map(([k, h]) => o(k, h))); slate.cap(o(...roof[roof.length - 1]), true)
    const h = roof[roof.length - 1][1], t = D ? 0.09 : 0.14
    green.loft([o(0.32, h - 0.25), o(t, h + 0.4), o(t, tip)]); green.cap(o(t, tip), true)
    box(green, x - 0.5, x + 0.5, y - 0.08, y + 0.08, h + (tip - h) * 0.62, h + (tip - h) * 0.62 + 0.2, true)
    if (D) box(green, x - 0.2, x + 0.2, y - 0.2, y + 0.2, h + 0.35, h + 0.6, true)
  }

  // ----------------------------------------------------------------- massing
  const W = rect(-1.2, 11.2, 68.5, 101.3), E = rect(39.9, 53.6, 68.3, 101.2), M = rect(11, 40, 77.3, 96.7), P = rect(40.7, 53.4, 103.7, 116.5)
  const FL: P2 = [0.35, 0.27]
  for (const p of [W, E, M, P]) { prism(lime, p, DATUM, EAVE, false); if (p !== M) cornice(p, EAVE) }
  for (const f of [south(77.3), north(96.7)]) block(worn, f, 11, 40, EAVE - 0.6, EAVE, 0, 0.4)
  hip(grow(W, 0.45), [4.95, 5.05, 76.2, 94.5], EAVE, 37.4, FL)
  hip(grow(E, 0.45), [46.7, 46.8, 76, 94], EAVE, 38.1, FL)
  hip(rect(5, 46.7, 76.85, 97.15), [5, 46.7, 87, 87.05], EAVE, 37.4, [0.3, 0.24], [1, 3])
  hip(grow(P, 0.45), [46.9, 47.2, 109.9, 110.2], EAVE, 38.2, FL)
  // The neck to the north-east pavilion.
  prism(lime, rect(43.8, 50.3, 101, 104), DATUM, EAVE - 0.2, false)
  for (const s of [-1, 1]) away(slate, [[47.05 + s * 3.5, 100, 29.7], [47.05 + s * 3.5, 105, 29.7], [47.05, 105, 33], [47.05, 100, 33]], [47, 102, 26])
  lead([47.05, 101, 33], [47.05, 104.5, 33], 0.15, 0.07)

  // Flat-roofed court wings, shopfronts to the yard.
  const LW = rect(0, 11.3, 59.6, 68.6), LE = rect(39.3, 50.1, 57.2, 68.5)
  for (const p of [LW, LE]) {
    prism(lime, p, DATUM, 27.4, false)
    dark.loft(D ? [ring(p, 27.3), ring(grow(p, 0.15), 27.4), ring(grow(p, 0.35), 27.85), ring(grow(p, 0.35), 28.15)] : [ring(p, 27.3), ring(grow(p, 0.35), 28.15)])
    worn.cap(ring(grow(p, 0.35), 28.15), true)
  }
  for (const [f, a, b] of [[east(11.3), 60.4, 68.4], [west(39.3), 58.4, 68.3]] as [Frame, number, number][]) {
    block(dark, f, a, b, 26.6, 27.4, 0, 0.12)
    plate(dark, f, a, b, COURT, 26.6, 0.03)
    const n = 3, w = (b - a) / n
    for (let i = 0; i < n; i++) {
      plate(win, f, a + i * w + 0.25, a + (i + 1) * w - 0.25, COURT + 0.6, 26.3, 0.06)
      if (D) for (const t of [1 / 3, 2 / 3]) plate(dark, f, a + (i + t) * w - 0.05, a + (i + t) * w + 0.05, COURT + 0.6, 26.3, 0.09)
    }
  }
  // The link to the house, two flat steps down from its chimney gable.
  for (const [a, b, z] of [[53.6, 56.6, 33.7], [56.6, 59.8, 30.7]]) {
    const p = rect(4.6, 11.4, a, b)
    prism(lime, p, DATUM, z - 0.5, false)
    dark.loft([ring(p, z - 0.55), ring([p[0], [p[1][0] + 0.25, a], [p[2][0] + 0.25, b + (a > 56 ? 0 : 0.25)], [p[3][0], b + (a > 56 ? 0 : 0.25)]], z)])
    worn.cap([[4.6, a, z], [11.65, a, z], [11.65, b + (a > 56 ? 0 : 0.25), z], [4.6, b + (a > 56 ? 0 : 0.25), z]], true)
  }
  {
    const f = east(11.4), a = arc(57.6, 0.95, 26.4, SEG)
    panel(win, f, [[56.65, 24.4], [58.55, 24.4], ...[...a].reverse()], 0.04)
    archBand(worn, f, a, arc(57.6, 1.2, 26.4, SEG), 0.08)
  }

  // The iron canopy over the yard: a sloping roof, a deep fascia on brackets.
  {
    const x0 = 11.2, x1 = 39.9, y0 = 69.2, f = south(y0)
    face(worn, [[x0, y0 - 0.3, 27.95], [x1, y0 - 0.3, 27.95], [x1, 77.3, 28.95], [x0, 77.3, 28.95]], [0, -0.1, 1])
    face(dark, [[x0, y0, 27], [x1, y0, 27], [x1, 77.3, 27.6], [x0, 77.3, 27.6]], [0, 0, -1])
    block(dark, f, x0, x1, 26.7, 27.65, -0.25, 0)
    block(dark, f, x0, x1, 27.65, 27.95, -0.25, 0.3)
    const posts = [17, 22.5, 28.3, 33.9]
    for (const p of posts) {
      box(dark, p - 0.2, p + 0.2, y0 + 0.05, y0 + 0.45, COURT - 1, 26.7)
      block(green, f, p - 0.34, p + 0.34, 26.55, 27.4, -0.5, 0.12)
    }
    const all = [x0, ...posts, x1]
    all.forEach((p, i) => { for (const s of [-1, 1]) {
      if ((i === 0 && s < 0) || (i === all.length - 1 && s > 0)) continue
      const q = D ? [[0, 25.3], [0.35, 25.5], [0.7, 25.9], [1.1, 26], [1.5, 26.35], [2, 26.4], [2.3, 26.7], [0, 26.7]] : [[0, 25.3], [2.3, 26.7], [0, 26.7]]
      for (const [g, d] of [[f, -0.05], [north(y0), -0.2]] as [Frame, number][]) panel(dark, g, q.map(([c, z]): P2 => [p + s * c, z]), d)
    } })
    if (D) for (let c = x0 + 0.5; c < x1; c += 0.95) block(dark, f, c - 0.11, c + 0.11, 27.32, 27.65, 0, 0.26)
    // Behind it: the carriage way in the middle and windows either side.
    const wall = south(77.3)
    plate(dark, wall, 23.2, 27.4, COURT, 26.9, 0.04)
    for (const c of [24.25, 26.35]) plate(win, wall, c - 0.7, c + 0.7, COURT + 0.9, 26.3, 0.06)
    for (const c of [13.6, 16, 19.4, 30.6, 34.4, 36.8]) small(wall, c, 24.6, 1.2, 1.8)
  }

  // ------------------------------------------------------------------- roofs
  stoneGable(south(68.5), 5)
  stoneGable(south(68.3), 46.75)
  stoneGable(north(101.2), 46.75, { back: 6.5 })
  const S = south(77.3), N = north(96.7)
  stoneGable(S, 25.3, { clock: true, apex: 36, w: 5 })
  stoneGable(N, 25.3, { apex: 36, w: 5 })
  for (const c of [14.1, 20, 31.2, 37.2]) { slateGable(S, c); slateGable(N, c) }
  for (const c of [17, 22.7, 28.2, 34.2]) lucarne(S, c, 34.1, 4.1, 0.95, 1.9, { pale: true })
  for (const c of [13.2, 38]) lucarne(S, c, 34.9, 5, 0.6, 1.5, { copper: true })
  for (const f of [south(103.7), north(116.5)]) stoneGable(f, 47.05, { w: 4.6, apex: 36.4, back: 5 })
  for (const f of [east(53.4), west(40.7)]) stoneGable(f, 110.1, { w: 4.6, apex: 36.4, back: 5 })
  for (const [x, y, a, b] of [[10.7, 81.5, 1.7, 2.6], [40, 81, 1.7, 2.6], [11.2, 92, 1.9, 3.2], [23.2, 92, 1.9, 3.2], [40, 91.7, 1.9, 3.2]]) chimney(x, y, a, b)
  const lid = (r: number, h: number[]): P2[] => (D ? [[r * 1.42, h[0]], [r * 0.95, h[0] + (h[1] - h[0]) * 0.32], [r * 0.5, h[0] + (h[1] - h[0]) * 0.68], [0.22, h[1]]] : [[r * 1.42, h[0]], [r * 0.75, h[0] + (h[1] - h[0]) * 0.45], [0.22, h[1]]])
  for (const x of [20, 31.2]) cupola(x, 87, 1.25, [36.4, 38.6, 40.2], lid(1.25, [40.1, 42.3]), 44.2)
  cupola(46.75, 86.4, 1.8, [36.9, 39.8, 42.4], D ? [[2.2, 42.3], [2.12, 43], [1.75, 43.9], [1.1, 44.8], [0.5, 45.4], [0.25, 45.9]] : [[2.2, 42.3], [2, 43.3], [1.15, 44.7], [0.25, 45.9]], 48.7)
  box(green, 46.75, 47.75, 86.36, 86.44, 47.9, 48.4, true) // the vane

  // ------------------------------------------------------------------- walls
  for (const c of [70.8, 76.1, 81.5, 86.8, 92.1, 97.4]) { pair(east(53.6), c); pair(west(-1.2), c) }
  for (const c of [76.8, 82.2, 87.5, 92.9]) { lucarne(east(53.6), c, 31, 0.6, 1.35, 1.8); lucarne(west(-1.2), c, 31, 0.6, 1.35, 1.8) }
  for (const c of [14.1, 20, 31.2, 37.2]) small(N, c, 26, 1.4, 2)
  for (const c of [60.4, 62.3, 66.4]) small(east(50.1), c, 25.4, 0.6, 1.2)
  for (const f of [north(116.5), east(53.4), west(40.7)]) for (const s of [-2.6, 2.6]) small(f, (f.n[1] ? 47.05 : 110.1) + s, 25.6, 1.2, 1.9)
  for (const s of [-3, 3]) small(north(101.3), 5 + s, 26, 1.2, 1.9)
  if (D) for (const [f, a, b] of [[east(53.6), 68.3, 101.2], [west(-1.2), 68.5, 101.3]] as [Frame, number, number][]) block(worn, f, a, b, 23.4, 23.65, 0, 0.12)

  for (const p of [lime, worn, slate, green, win, dark]) for (let i = 0; i < p.pos.length; i += 3) {
    p.pos[i] -= CENTRE[0]; p.pos[i + 1] -= DATUM; p.pos[i + 2] += CENTRE[1]
  }
  return [
    { part: lime, material: finish('biltmore-limestone', 0xe8d9bd) },
    { part: worn, material: finish('biltmore-weathered-stone', 0xcdbea3) },
    { part: slate, material: finish('biltmore-slate', 0x737b88) },
    { part: green, material: finish('biltmore-verdigris', 0x86b9a4) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('biltmore-black-iron', 0x4a4f57) },
  ]
}

/** Write a model's low and detail GLBs. */
export const write = (id: string, make: (detail: boolean) => ReturnType<typeof build>) => {
  for (const [file, detail] of [[id, false], [`${id}.detail`, true]] as const) {
    const parts = make(detail)
    const glb = writeGlb(id, parts, { source: `generators/${id}.ts`, license: 'CC0-1.0' })
    writeFileSync(new URL(`../models/${file}.glb`, import.meta.url), glb)
    console.log(file, parts.reduce((n, p) => n + p.part.triangles, 0), 'triangles', (glb.length / 1024).toFixed(0), 'KB')
  }
}
if (import.meta.main) write('avl-biltmore-stable', build)
