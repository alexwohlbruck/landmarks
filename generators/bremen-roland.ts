/**
 * Bremer Roland (1404), Marktplatz, Bremen.
 *
 * Frame: the Roland faces model SOUTH (-y); the placement's bearing of 291
 * turns that to compass 111, towards the cathedral. Origin at the centre of
 * the hexagonal podium. The viewer's left (the Roland's right, the sword) is -x.
 * Street level is z = G (0.35 m): the map sinks y = 0 to 0.3 m under the lowest
 * ground, so the lower step runs plain down to 0.
 *
 * This file also holds the small sculpture kit (lofts, limbs, extrusions) that
 * generators/bremen-stadtmusikanten.ts imports.
 *
 * PUBLISHED
 *  - figure 5.47 m, podium 0.60 m: https://de.wikipedia.org/wiki/Bremer_Roland
 *  - whole monument 10.21 m: https://en.wikipedia.org/wiki/Bremen_Roland
 *  - distance between the knee points 55.37 cm (the "Bremen ell"), used as the
 *    scale of the front photos.
 * MEASURED
 *  - plan, position and heading: OSM way/111389011 (hexagon, a corner at compass
 *    111 +- 3, which photos show is the front corner), checked on the DOP20
 *    orthophoto 2023, Landesamt GeoInformation Bremen, CC BY 4.0,
 *    https://geodienste.bremen.de/wms_dop20_2023
 *  - in the photos the metal flower ends about 0.3 m below the published 10.21 m; the
 *    masonry follows the photos (its top at 9.1 m) and the flower is stretched to 10.21 m.
 *  - widths and heights of every part: scaled from the photos below. The LoD2
 *    building model has no entry for the monument.
 * ESTIMATED: depths (front to back), from the three-quarter photos; the size of the
 *    lower step (1.82 m corner radius).
 * INVENTED: nothing on purpose. The back of the pillar and of the canopy is drawn
 *    plain because no licensed photo shows it.
 * SIMPLIFIED: the shield's inscription (left out), the vault ribs, crockets and
 *    ogee gables of the canopy, the relief under the feet, railing bars (fewer and thicker).
 * NIGHT: no floodlight; "Bremen 9233.jpg" (T meltzer, CC BY-SA 4.0) shows it without lighting of its own.
 *
 * PHOTOS (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>)
 *  - Altstadt bremen 2019-04-19 (8).jpg, Z thomas, CC BY-SA 4.0 (front)
 *  - Bremen-1290-, -1310-, -1330-, -1370-, -1380-Roland-2008-gje.jpg, Gerd Eichmann, CC BY-SA 4.0
 *  - Bremen, Roland -- 2021 -- 6381.jpg, Dietmar Rabich, CC BY-SA 4.0 (feet)
 *  - Bremen - panoramio (29).jpg, AwOiSoAk KaOsIoWa, CC BY-SA 3.0 (shield, head)
 *  - Bremer Roland 2026-02-01 02.jpg, Leonhard Lenz, CC0 (railing, state in 2026)
 *  - Roland in Bremen 04.JPG, Dr. Bernd Gross, CC BY-SA 3.0
 */
import { writeFileSync } from 'node:fs'
import { Part, cross, sub, len, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish } from './palette'
import { dropHidden } from './bremen-hidden'

// ===== Sculpture kit =========================================================
export type XY = [number, number]
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const unit = (a: V3): V3 => mul(a, 1 / (len(a) || 1))
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const centre = (r: V3[]): V3 => mul(r.reduce((s: V3, p: V3) => add(s, p), [0, 0, 0] as V3), 1 / r.length)

/** Catmull-Rom through rows of numbers, `k` steps per span. */
export function smooth(rows: number[][], k: number): number[][] {
  if (k <= 1) return rows
  const out: number[][] = []
  for (let i = 0; i < rows.length - 1; i++) {
    const p0 = rows[Math.max(0, i - 1)], p1 = rows[i], p2 = rows[i + 1], p3 = rows[Math.min(rows.length - 1, i + 2)]
    for (let s = 0; s < k; s++) {
      const t = s / k
      out.push(p1.map((_: number, j: number) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t ** 3)))
    }
  }
  out.push(rows[rows.length - 1])
  return out
}

/** A smooth skin over closed rings, both ends capped. `pick` may send spans to other parts. */
export function skin(part: Part, rings: V3[][], pick?: (k: number, i: number) => Part, caps = [true, true]) {
  const n = rings[0].length, m = rings.length, cs = rings.map(centre)
  const nrm = rings.map((r: V3[], k: number) => r.map((p: V3, i: number): V3 => {
    const a = sub(r[(i + 1) % n], r[(i + n - 1) % n])
    const b = sub(rings[Math.min(m - 1, k + 1)][i], rings[Math.max(0, k - 1)][i])
    let q = unit(cross(a, b))
    if (dot(q, sub(p, cs[k])) < 0) q = mul(q, -1)
    return q
  }))
  const face = (to: Part, ix: [number, number][]) => {
    const p = ix.map(([k, i]: [number, number]) => rings[k][i % n])
    if (len(cross(sub(p[1], p[0]), sub(p[2], p[0]))) < 1e-9) return
    to.tri(p[0], p[1], p[2], undefined, undefined, undefined, ix.map(([k, i]: [number, number]) => nrm[k][i % n]))
  }
  for (let k = 0; k < m - 1; k++) for (let i = 0; i < n; i++) {
    const to = pick ? pick(k, i) : part
    face(to, [[k, i], [k, i + 1], [k + 1, i + 1]]); face(to, [[k, i], [k + 1, i + 1], [k + 1, i]])
  }
  for (const e of [0, 1]) {
    if (!caps[e]) continue
    const k = e ? m - 1 : 0, r = rings[k], c = cs[k], out = unit(sub(c, cs[e ? m - 2 : 1])), to = pick ? pick(e ? m - 2 : 0, 0) : part
    for (let i = 0; i < n; i++) {
      const a = r[i], b = r[(i + 1) % n]
      if (len(cross(sub(a, c), sub(b, c))) < 1e-9) continue
      to.tri(c, a, b, undefined, undefined, undefined, [out, out, out])
    }
  }
}

/**
 * A limb: rows of [x, y, z, a, b], an ellipse square to the path with radius `a`
 * along `side` and `b` across it. The ends are domed.
 */
export function limb(part: Part, rows: number[][], n: number, side: V3 = [0, 1, 0], k = 1, dome = true, pick?: (t: number) => Part) {
  const R = smooth(rows, k), rings: V3[][] = []
  const at = R.map((r: number[]): V3 => [r[0], r[1], r[2]])
  const ring = (c: V3, d: V3, a: number, b: number) => {
    const s = unit(sub(side, mul(d, dot(side, d)))), u = cross(d, s)
    return Array.from({ length: n }, (_: unknown, i: number): V3 => {
      const t = (2 * Math.PI * (i + 0.5)) / n
      return add(c, add(mul(s, Math.cos(t) * a), mul(u, Math.sin(t) * b)))
    })
  }
  R.forEach((r: number[], i: number) => {
    const d = unit(sub(at[Math.min(R.length - 1, i + 1)], at[Math.max(0, i - 1)])), q = Math.min(r[3], r[4])
    if (dome && i === 0) rings.push(ring(sub(at[0], mul(d, q * 0.6)), d, r[3] * 0.55, r[4] * 0.55))
    rings.push(ring(at[i], d, r[3], r[4]))
    if (dome && i === R.length - 1) rings.push(ring(add(at[i], mul(d, q * 0.6)), d, r[3] * 0.55, r[4] * 0.55))
  })
  skin(part, rings, pick ? (j: number) => pick(j / (rings.length - 1)) : undefined)
}

const crossP = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
export const area = (r: XY[]) => r.reduce((s: number, p: XY, i: number) => { const q = r[(i + 1) % r.length]; return s + (p[0] * q[1] - q[0] * p[1]) / 2 }, 0)
/** Ear clipping of a simple polygon; throws rather than leave a hole. */
export function ears(poly: XY[]): XY[][] {
  const ring = area(poly) > 0 ? poly.slice() : poly.slice().reverse(), out: XY[][] = []
  const total = area(ring)
  while (ring.length > 3) {
    let cut = false
    for (let k = 0; k < ring.length && !cut; k++) {
      const a = ring[(k + ring.length - 1) % ring.length], b = ring[k], c = ring[(k + 1) % ring.length]
      if (crossP(a, b, c) <= 1e-10) continue
      if (ring.some((p: XY) => p !== a && p !== b && p !== c && crossP(a, b, p) >= -1e-10 && crossP(b, c, p) >= -1e-10 && crossP(c, a, p) >= -1e-10)) continue
      out.push([a, b, c]); ring.splice(k, 1); cut = true
    }
    if (!cut) throw new Error('ears: stuck')
  }
  out.push(ring)
  if (Math.abs(out.reduce((s: number, t: XY[]) => s + area(t), 0) - total) > 1e-6) throw new Error('ears: area')
  return out
}

/**
 * A plate cut to `poly`, from depth d0 to d1 (d1 is the front, seen with `poly`
 * counter-clockwise). `at` places (u, v, depth). `bevel` draws the front in.
 */
export function plate(part: Part, poly: XY[], d0: number, d1: number, at: (u: number, v: number, d: number) => V3, side: Part = part, backed = true) {
  const p = area(poly) > 0 ? poly : poly.slice().reverse(), n = p.length
  for (const t of ears(p)) {
    part.tri(at(...t[0], d1), at(...t[1], d1), at(...t[2], d1))
    if (backed) side.tri(at(...t[0], d0), at(...t[2], d0), at(...t[1], d0))
  }
  for (let i = 0; i < n; i++) {
    const a = p[i], b = p[(i + 1) % n]
    side.quad(at(...a, d0), at(...b, d0), at(...b, d1), at(...a, d1))
  }
}

/** Flat-shaded frustum over a convex plan: rings of the same corners, counter-clockwise from above. */
export function prism(part: Part, rings: V3[][], top = true, bottom = true) {
  part.loft(rings)
  if (top) part.cap(rings[rings.length - 1], true)
  if (bottom) part.cap(rings[0], false)
}
export const ngon = (n: number, r: number, z: number, cx = 0, cy = 0, turn = 0): V3[] =>
  Array.from({ length: n }, (_: unknown, i: number): V3 => { const t = turn + (2 * Math.PI * i) / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t), z] })
export const rect = (x0: number, x1: number, y0: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
/** A square bar between two points. */
export function bar(part: Part, a: V3, b: V3, r: number, r1 = r) {
  const d = unit(sub(b, a)), s = unit(cross(d, Math.abs(d[2]) > 0.9 ? [0, 1, 0] : [0, 0, 1])), u = cross(d, s)
  const ring = (c: V3, q: number) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]: number[]): V3 => add(c, add(mul(s, i * q), mul(u, j * q))))
  const A = ring(a, r), B = ring(b, r1)
  part.loft([A, B]); part.cap(B, true); part.cap(A, false)
}
export function writeModel(file: string, name: string, parts: { part: Part; material: MaterialSpec }[]) {
  const glb = writeGlb(name, parts)
  writeFileSync(file, glb)
  console.log(file, parts.reduce((s: number, p: { part: Part }) => s + p.part.triangles, 0), 'triangles', (glb.length / 1024).toFixed(0), 'KB')
}

// ===== The Roland ============================================================
const G = 0.35 // street level above the model's y = 0

function build(detail: boolean) {
  const lime = new Part(), sand = new Part(), red = new Part(), green = new Part(), gold = new Part(), dark = new Part()
  const N = detail ? 20 : 12, S = detail ? 3 : 1
  // Heights below the chin were first read at the scale of the knee points; this
  // maps them to the scale that makes the figure 5.47 m from podium to crown.
  const MAP: XY[] = [[0, 0], [0.82, 0.82], [2.22, 2.06], [3.44, 3.32], [4.13, 4.04], [5.3, 5.3], [20, 20]]
  const Z = (z: number) => {
    const i = Math.max(1, MAP.findIndex((m: XY) => z <= m[0])), [a, b] = [MAP[i - 1], MAP[i]]
    return b[1] + ((z - b[0]) * (b[1] - a[1])) / (b[0] - a[0]) + G
  }
  const E = (n: number, rx: number, ry: number, z: number, cx: number, cy: number): V3[] =>
    Array.from({ length: n }, (_: unknown, i: number): V3 => { const t = (2 * Math.PI * (i + 0.5)) / n; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), Z(z)] })

  // --- podium: two hexagonal steps, a corner to the front
  const hexa = (r: number, z: number) => ngon(6, r, z, 0, 0, Math.PI / 6 + Math.PI / 3)
  prism(sand, [hexa(1.86, 0), hexa(1.86, Z(0.22)), hexa(1.82, Z(0.26))], true, true)
  prism(sand, [hexa(1.5, Z(0.2)), hexa(1.5, Z(0.56)), hexa(1.46, Z(0.6))], true, false)
  // the rounded console under the feet
  skin(sand, [E(N, 1.06, 0.72, 0.5, 0, -0.42), E(N, 1.06, 0.72, 0.76, 0, -0.42), E(N, 0.98, 0.65, 0.82, 0, -0.42)])

  // --- pillar and its spires
  const P = { x: 0.5, y0: -0.28, y1: 0.44 }
  prism(sand, [rect(-P.x, P.x, P.y0, P.y1, Z(0.5)), rect(-P.x, P.x, P.y0, P.y1, Z(6.92))], true, false)
  const pr = (g: number, z: number) => rect(-P.x - g, P.x + g, P.y0 - g, P.y1 + g, Z(z))
  prism(sand, [pr(-0.01, 6.84), pr(0.07, 6.9), pr(0.07, 7.0), pr(-0.02, 7.1)])
  prism(sand, [rect(-0.42, 0.42, -0.22, 0.42, Z(7.06)), rect(-0.42, 0.42, -0.22, 0.42, Z(7.38)), rect(-0.34, 0.34, -0.2, 0.41, Z(7.46)), rect(-0.25, 0.25, -0.19, 0.4, Z(7.66)), rect(-0.2, 0.2, -0.18, 0.39, Z(7.95))])
  // a square spire whose faces carry a red groove; then a crocketed capital
  const spire = (cy: number, z0: number, z1: number, a: number, b: number, cap: number) => {
    const w = [-1, -0.3, 0.3, 1]
    for (let f = 0; f < 4; f++) {
      const t = (f * Math.PI) / 2, c = Math.cos(t), s = Math.sin(t)
      const at = (u: number, r: number, z: number): V3 => [c * r - s * u * r, cy + s * r + c * u * r, Z(z)]
      for (let i = 0; i < 3; i++) (i === 1 ? red : sand).quad(at(w[i], a, z0), at(w[i + 1], a, z0), at(w[i + 1], b, z1), at(w[i], b, z1))
    }
    sand.cap(rect(-a, a, cy - a, cy + a, Z(z0)), false)
    const o = Math.PI / 8, h = cap
    prism(sand, [ngon(8, b * 1.1, Z(z1 - 0.02), 0, cy, o), ngon(8, b * 1.5, Z(z1 + h * 0.2), 0, cy, o), ngon(8, b * 1.25, Z(z1 + h * 0.45), 0, cy, o), ngon(8, b * 1.9, Z(z1 + h * 0.62), 0, cy, o), ngon(8, b * 1.75, Z(z1 + h * 0.8), 0, cy, o), ngon(8, b * 0.7, Z(z1 + h), 0, cy, o)])
    // crockets
    const m = detail ? 8 : 4
    for (let i = 0; i < m; i++) {
      const t = (i * 2 * Math.PI) / m, d: V3 = [Math.cos(t), Math.sin(t), 0], c0: V3 = [0, cy, Z(z1 + h * 0.33)]
      limb(sand, [[...add(c0, mul(d, b * 0.9)), b * 0.42, b * 0.42], [...add(c0, [d[0] * b * 2.3, d[1] * b * 2.3, h * 0.12]), b * 0.55, b * 0.5]], detail ? 6 : 4, [0, 0, 1])
    }
  }
  spire(0, 7.85, 8.64, 0.17, 0.095, 0.48)
  spire(0.3, 7.6, 8.36, 0.12, 0.07, 0.4)
  spire(-0.42, 7.4, 8.38, 0.12, 0.07, 0.4)
  // the gilded iron flower
  const fz = 9.06, top = 10.21
  bar(gold, [0, 0, Z(fz)], [0, 0, Z(top)], 0.026, 0.012)
  limb(gold, [[0, 0, Z(fz + 0.1), 0.05, 0.05], [0, 0, Z(fz + 0.16), 0.05, 0.05]], 6)
  const petals = (z: number, r: number, m: number, up: number) => {
    for (let i = 0; i < m; i++) {
      const t = (i * 2 * Math.PI) / m + 0.4, c = Math.cos(t), s = Math.sin(t)
      limb(gold, [[c * 0.01, s * 0.01, Z(z), 0.022, 0.022], [c * r * 0.75, s * r * 0.75, Z(z + up * 0.6), 0.026, 0.026], [c * r, s * r, Z(z + up), 0.045, 0.045]], detail ? 6 : 4, [0, 0, 1])
    }
  }
  petals(fz + 0.24, 0.17, 4, 0.08)
  if (detail) petals(fz + 0.46, 0.1, 4, 0.1)
  limb(gold, [[0, 0, Z(top - 0.2), 0.04, 0.04], [0, 0, Z(top - 0.14), 0.02, 0.02]], 6)

  // --- canopy: five bays round the head, pointed arches with drops, a green lantern on top
  const plan: XY[] = [[-0.58, -0.14], [-0.58, -0.6], [-0.3, -0.98], [0.3, -0.98], [0.58, -0.6], [0.58, -0.14]]
  const [zb, za, zw, zt] = [6.16, 6.45, 6.68, 6.81]
  const ringAt = (g: number, z: number): V3[] => plan.map(([x, y]: XY): V3 => [x * (1 + g / 0.58), -0.42 + (y + 0.42) * (1 + g / 0.56), Z(z)])
  prism(sand, [ringAt(0, zw - 0.02), ringAt(0.06, zw + 0.04), ringAt(0.06, zt)]) // cornice
  prism(dark, [ringAt(-0.1, za + 0.1), ringAt(-0.1, zw)], false, true) // the shadowed vault
  const bays: [XY, XY][] = []
  for (let i = 0; i < 5; i++) {
    const a = plan[i], b = plan[i + 1]
    if (i === 2) { const m: XY = [0, a[1]]; bays.push([a, m], [m, b]) } else bays.push([a, b])
  }
  const knobs: XY[] = [plan[0], ...bays.map((b: [XY, XY]) => b[1])]
  for (const [a, b] of bays) {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
    const at = (u: number, v: number, q: number): V3 => [a[0] + d[0] * u + d[1] * q, a[1] + d[1] * u - d[0] * q, Z(v)]
    const e = 0.05, h = w / 2 - e, m = detail ? 6 : 3, arch: XY[] = []
    // a two-centred pointed arch, springing just above the drops
    const spring = zb + 0.06, rise = za - 0.06 - spring, r = (h * h + rise * rise) / (2 * h)
    for (let i = 0; i <= m; i++) { const z = spring + (rise * i) / m, x = Math.sqrt(Math.max(0, r * r - (z - spring) ** 2)) - (r - h); arch.push([w / 2 + x, z]) }
    const left = arch.slice(0, -1).reverse().map(([x, z]: XY): XY => [w - x, z])
    // red field above, sandstone arch below
    const split = za + 0.04
    plate(sand, [[0, zb], [e, zb], ...left.slice().reverse(), [w / 2, za - 0.06], ...arch.slice(0, -1).reverse(), [w - e, zb], [w, zb], [w, split], [0, split]], -0.09, 0, at)
    plate(red, [[0, split], [w, split], [w, zw], [0, zw]], -0.09, 0, at)
    if (detail) { // ogee gable and its finial on each arch
      for (const s of [-1, 1]) limb(sand, [[...at(w / 2 + s * h * 0.95, spring + 0.02, 0.02), 0.026, 0.03], [...at(w / 2 + s * h * 0.6, spring + rise * 0.72, 0.03), 0.026, 0.03], [...at(w / 2, za + 0.1, 0.03), 0.026, 0.03]], 5, [0, 0, 1], 2, false)
      limb(sand, [[...at(w / 2, za + 0.04, 0.03), 0.024, 0.024], [...at(w / 2, za + 0.15, 0.03), 0.05, 0.05], [...at(w / 2, za + 0.2, 0.03), 0.03, 0.03]], 6)
    }
  }
  for (const [x, y] of knobs) {
    const q = 0.045
    prism(sand, [ngon(6, 0.025, Z(zb - 0.09), x, y), ngon(6, 0.065, Z(zb - 0.03), x, y), ngon(6, q, Z(zb + 0.04), x, y), ngon(6, q, Z(zw), x, y)], false)
  }
  if (detail) { // battlements, tinted green as on the monument
    for (let i = 0; i < 5; i++) {
      const a = ringAt(0.02, zt)[i], b = ringAt(0.02, zt)[i + 1], l = len(sub(b, a)), m = Math.max(2, Math.round(l / 0.17))
      for (let j = 0; j < m; j++) {
        const c = add(a, mul(sub(b, a), (j + 0.5) / m)), t = unit(sub(b, a)), o: V3 = [t[1], -t[0], 0], w = 0.045
        const r = (z: number): V3[] => [[-w, 0.03], [-w, -0.05], [w, -0.05], [w, 0.03]].map(([u, v]: number[]): V3 => [c[0] + t[0] * u + o[0] * v, c[1] + t[1] * u + o[1] * v, z])
        const lo = r(Z(zt - 0.02)), hi = r(Z(zt + 0.08))
        const ccw = area(lo.map((p: V3): XY => [p[0], p[1]])) > 0
        prism(green, ccw ? [lo, hi] : [lo.slice().reverse(), hi.slice().reverse()], true, false)
      }
    }
  }
  {
    const cy = -0.42, o = Math.PI / 8, [l0, l1] = [zt - 0.02, 7.34]
    prism(green, [ngon(8, 0.25, Z(l0), 0, cy, o), ngon(8, 0.25, Z(l1), 0, cy, o)], false, false)
    for (let i = 0; i < 8; i++) {
      const t = o + (i * Math.PI) / 4
      prism(sand, [ngon(detail ? 6 : 4, 0.06, Z(l0), 0.27 * Math.cos(t), cy + 0.27 * Math.sin(t), t), ngon(detail ? 6 : 4, 0.06, Z(l1), 0.27 * Math.cos(t), cy + 0.27 * Math.sin(t), t)], false, false)
    }
    prism(sand, [ngon(8, 0.32, Z(l0), 0, cy, o), ngon(8, 0.32, Z(l0 + 0.07), 0, cy, o)], true, false)
    prism(sand, [ngon(8, 0.31, Z(l1 - 0.05), 0, cy, o), ngon(8, 0.38, Z(l1 + 0.03), 0, cy, o), ngon(8, 0.38, Z(l1 + 0.1), 0, cy, o)])
    if (detail) for (let i = 0; i < 8; i++) {
      const t = (i * Math.PI) / 4, x = 0.31 * Math.cos(t), y = cy + 0.31 * Math.sin(t)
      prism(green, [ngon(4, 0.075, Z(l1 + 0.08), x, y, t + Math.PI / 4), ngon(4, 0.075, Z(l1 + 0.17), x, y, t + Math.PI / 4)], true, false)
    }
  }

  // --- the cloak: a hollow shell open to the front, red inside
  // rows: z, half-width, front reach (y), back y
  const cloak = [[0.7, 0.97, -0.74, 0.0], [1.6, 0.95, -0.76, 0.0], [2.45, 0.93, -0.8, 0.0], [3.3, 0.92, -0.86, 0.0], [3.9, 0.92, -0.88, -0.02], [4.1, 0.91, -0.87, -0.03]]
  const outN = detail ? 14 : 9
  const shell = smooth(cloak, detail ? 2 : 1).map(([z, w, yf, yb]: number[]): V3[] => {
    const cy = (yf + yb) / 2 + 0.05, ry = (yb - yf) / 2 + 0.06, out: V3[] = []
    // outside, from the right front edge (+x) round the back to the left front edge
    for (let i = 0; i <= outN; i++) {
      const t = -0.95 + ((Math.PI + 1.9) * i) / outN, c = Math.cos(t), s = Math.sin(t)
      const fold = detail && z < 3.6 ? 1 + 0.035 * (i % 2 ? 1 : -1) : 1
      out.push([w * Math.sign(c) * Math.abs(c) ** 0.8 * fold, cy + ry * Math.sign(s) * Math.abs(s) ** 0.8, Z(z)])
    }
    // inside, back again
    const f = out[0], g = out[out.length - 1]
    out.push([g[0] + 0.1, g[1] + 0.02, Z(z)], [-0.5, -0.4, Z(z)], [0.5, -0.4, Z(z)], [f[0] - 0.1, f[1] + 0.02, Z(z)])
    return out
  })
  const nS = shell[0].length
  for (let k = 0; k < shell.length - 1; k++) for (let i = 0; i < nS; i++) {
    const j = (i + 1) % nS, inner = i >= outN + 1 && i < nS - 1
    const z = (shell[k][0][2] + shell[k + 1][0][2]) / 2 - G
    const to = i === outN + 2 ? sand : inner && z > 2.4 ? red : lime
    to.quad(shell[k][i], shell[k][j], shell[k + 1][j], shell[k + 1][i])
  }
  // shoulders and collar close the shell
  const Y = -0.46
  const Q = (n: number, rx: number, ry: number, z: number, cy: number): V3[] =>
    Array.from({ length: n }, (_: unknown, i: number): V3 => { const t = (2 * Math.PI * (i + 0.5)) / n, c = Math.cos(t), s = Math.sin(t); return [rx * Math.sign(c) * Math.abs(c) ** 0.8, cy + ry * Math.sign(s) * Math.abs(s) ** 0.8, Z(z)] })
  skin(lime, smooth([[3.94, 0.935, 0.48, Y], [4.3, 0.92, 0.475, Y], [4.6, 0.83, 0.42, Y], [4.82, 0.64, 0.36, Y - 0.01], [4.95, 0.46, 0.32, Y - 0.03], [5.04, 0.32, 0.29, Y - 0.06]], S).map(([z, a, b, y]: number[]) => Q(N, a, b, z, y).map((p: V3): V3 => {
    // the front hem lifts towards the collar, where the cloak parts over the chest
    const lift = p[1] < y ? 0.72 * Math.max(0, 1 - Math.abs(p[0]) / 0.7) : 0
    return [p[0], p[1], Z(5.04 - ((5.04 - z) * (1.06 - lift)) / 1.06)]
  })))
  skin(lime, [E(N, 0.29, 0.26, 4.95, 0, Y - 0.08), E(N, 0.27, 0.25, 5.2, 0, Y - 0.09), E(N, 0.2, 0.2, 5.24, 0, Y - 0.09), E(N, 0.19, 0.19, 5.45, 0, Y - 0.09)])
  // cloak edges fall from the forearms in folds: red with a gilt seam
  for (const s of [-1, 1]) {
    const hem: XY[] = s < 0
      ? [[0.4, 3.75], [0.36, 3.25], [0.5, 2.98], [0.38, 2.72], [0.46, 2.42], [0.7, 2.5], [0.76, 2.95], [0.7, 3.4], [0.74, 3.75]]
      : [[0.46, 3.6], [0.42, 3.2], [0.56, 2.95], [0.44, 2.68], [0.5, 2.4], [0.72, 2.46], [0.78, 2.9], [0.72, 3.3], [0.76, 3.6]]
    plate(red, hem.map(([u, v]: XY): XY => [s * u, v]), -0.62, -0.88, (u: number, v: number, d: number): V3 => [u, d, Z(v)])
    if (detail) for (let i = 0; i < 4; i++) bar(gold, [s * hem[i][0], -0.88, Z(hem[i][1])], [s * hem[i + 1][0], -0.88, Z(hem[i + 1][1])], 0.022)
  }

  // --- body and legs
  skin(lime, smooth([[3.4, 0.5, 0.31, -0.6], [3.55, 0.47, 0.3, -0.62], [3.85, 0.5, 0.34, -0.62], [4.25, 0.56, 0.37, -0.58], [4.7, 0.5, 0.3, -0.52]], S).map(([z, a, b, y]: number[]) => E(N, a, b, z, 0, y)))
  for (const s of [-1, 1]) {
    limb(lime, [[s * 0.25, -0.6, Z(3.3), 0.24, 0.27], [s * 0.26, -0.62, Z(2.85), 0.225, 0.24], [s * 0.277, -0.64, Z(2.45), 0.2, 0.21], [s * 0.277, -0.65, Z(2.24), 0.185, 0.2], [s * 0.277, -0.61, Z(1.98), 0.165, 0.18], [s * 0.28, -0.57, Z(1.65), 0.185, 0.2], [s * 0.28, -0.58, Z(1.25), 0.145, 0.155], [s * 0.28, -0.6, Z(0.95), 0.125, 0.14]], N - 4, [1, 0, 0], S)
    // knee caps with their points
    limb(sand, [[s * 0.277, -0.65, Z(2.4), 0.215, 0.225], [s * 0.277, -0.67, Z(2.22), 0.215, 0.235], [s * 0.277, -0.65, Z(2.06), 0.195, 0.21]], N - 4, [1, 0, 0], 1, false)
    limb(sand, [[s * 0.277, -0.84, Z(2.2), 0.07, 0.07], [s * 0.277, -1.0, Z(2.2), 0.025, 0.025]], 6, [1, 0, 0], 1, false)
    // shoes, toes turned a little out
    limb(lime, [[s * 0.27, -0.5, Z(0.92), 0.13, 0.13], [s * 0.3, -0.72, Z(0.91), 0.135, 0.12], [s * 0.35, -0.98, Z(0.86), 0.1, 0.07]], N - 4, [1, 0, 0], S)
  }

  // --- belt with its square plaques
  skin(sand, [E(N, 0.52, 0.345, 3.15, 0, -0.6), E(N, 0.52, 0.345, 3.68, 0, -0.6)])
  const plaque = (x: number, z: number, w: number, h: number, y: number) => {
    const r = (g: number, q: number): V3[] => [[x - w + g, q, Z(z) - h + g], [x + w - g, q, Z(z) - h + g], [x + w - g, q, Z(z) + h - g], [x - w + g, q, Z(z) + h - g]]
    const A = r(0, -0.8), B = r(0, y), C = r(0.03, y - 0.03)
    for (const [p, q] of [[A, B], [B, C]] as [V3[], V3[]][]) for (let i = 0; i < 4; i++) gold.quad(p[i], p[(i + 1) % 4], q[(i + 1) % 4], q[i])
    gold.quad(C[0], C[1], C[2], C[3])
    if (detail) prism(lime, [ngon(8, w * 0.5, 0, 0, 0), ngon(8, w * 0.36, 0.07, 0, 0)].map((k: V3[]) => k.map((p: V3): V3 => [x + p[0], y - 0.02 - p[2], Z(z) + p[1]])), true, false)
  }
  plaque(0.03, 3.44, 0.15, 0.17, -1.06)
  plaque(-0.27, 3.42, 0.1, 0.12, -1.01)

  // --- arms: sleeves, forearms, hands
  limb(lime, [[-0.7, -0.5, Z(4.15), 0.17, 0.2], [-0.72, -0.68, Z(3.95), 0.17, 0.18], [-0.62, -0.88, Z(3.86), 0.14, 0.14], [-0.52, -0.98, Z(3.88), 0.115, 0.115]], N - 4, [1, 0, 0], S)
  limb(lime, [[0.7, -0.5, Z(4.1), 0.17, 0.2], [0.68, -0.72, Z(3.72), 0.17, 0.18], [0.5, -0.9, Z(3.58), 0.135, 0.135], [0.4, -0.96, Z(3.52), 0.11, 0.11]], N - 4, [1, 0, 0], S)
  // the right hand closes round the grip
  limb(lime, [[-0.52, -0.96, Z(3.92), 0.13, 0.13], [-0.43, -1.02, Z(3.84), 0.13, 0.14], [-0.38, -1.04, Z(3.78), 0.1, 0.11]], N - 6, [0, 0, 1], S)
  // the left lies on the belt, fingers forward
  limb(lime, [[0.44, -0.95, Z(3.52), 0.13, 0.09], [0.32, -1.02, Z(3.46), 0.14, 0.075], [0.24, -1.04, Z(3.41), 0.11, 0.05]], N - 6, [0, 0, 1], S)
  if (detail) for (let i = 0; i < 4; i++) {
    limb(lime, [[-0.5, -1.13, Z(3.96 - i * 0.065), 0.034, 0.034], [-0.41, -1.17, Z(3.93 - i * 0.065), 0.036, 0.036], [-0.33, -1.12, Z(3.9 - i * 0.065), 0.032, 0.032]], 6, [0, 0, 1])
    limb(lime, [[0.34, -1.08, Z(3.55 - i * 0.055), 0.032, 0.032], [0.25, -1.1, Z(3.51 - i * 0.06), 0.032, 0.032], [0.16, -1.09, Z(3.46 - i * 0.062), 0.026, 0.026]], 6, [0, 0, 1])
  }

  // --- sword, point up
  {
    const a: V3 = [-0.47, -1.04, Z(4.16)], b: V3 = [-0.57, -0.96, Z(5.96)]
    const ring = (t: number, w: number, d: number): V3[] => { const c = add(a, mul(sub(b, a), t)); return [[c[0], c[1] - d, c[2]], [c[0] + w, c[1], c[2]], [c[0], c[1] + d, c[2]], [c[0] - w, c[1], c[2]]] }
    prism(lime, [ring(0, 0.105, 0.06), ring(0.94, 0.07, 0.05), ring(1, 0.03, 0.03)])
    limb(lime, [[-0.7, -1.04, Z(4.1), 0.05, 0.05], [-0.47, -1.05, Z(4.16), 0.065, 0.06], [-0.24, -1.04, Z(4.13), 0.05, 0.05]], 8, [0, 0, 1])
    limb(lime, [[-0.46, -1.04, Z(4.14), 0.055, 0.055], [-0.42, -1.05, Z(3.5), 0.06, 0.06]], 8, [1, 0, 0], 1, false)
    limb(lime, [[-0.425, -1.05, Z(3.62), 0.055, 0.055], [-0.415, -1.05, Z(3.46), 0.1, 0.1], [-0.415, -1.05, Z(3.38), 0.1, 0.1]], 8, [1, 0, 0])
  }

  // --- shield: square shoulders, rounded foot, hung aslant over the left arm
  {
    const M: V3 = [-0.085, -1.06, Z(5.12)], U = unit([0.77, 0.06, 0.64]), V0 = unit([0.64, -0.12, -0.77])
    const V = unit(sub(V0, mul(U, dot(V0, U)))), O = cross(V, U) // outward, towards the viewer
    const o = O[1] < 0 ? O : mul(O, -1)
    const at = (u: number, v: number, d: number): V3 => add(M, add(add(mul(U, u), mul(V, -v)), mul(o, d)))
    const m = detail ? 16 : 10
    const outline = (g: number): XY[] => {
      const r = 0.5 - g, p: XY[] = [[-r, -g], [-r, -0.85]]
      for (let i = 1; i < m; i++) { const t = Math.PI + (Math.PI * i) / m; p.push([r * Math.cos(t), -0.85 + (0.5 * r / 0.5) * Math.sin(t)]) }
      p.push([r, -0.85], [r, -g]); return p
    }
    const outer = outline(0), inn = outline(0.13), brim = outline(0.03), t0 = outline(0.045), t1 = outline(0.1)
    const f0 = -0.1, f1 = 0, rim = 0.06
    plate(gold, inn, f0, f1, at, gold, true)
    for (let i = 0; i < outer.length; i++) {
      const j = (i + 1) % outer.length
      const q = (A: XY, B: XY, a: number, C: XY, D: XY, c: number, to: Part = gold) => {
        const p = [at(...A, a), at(...B, a), at(...D, c), at(...C, c)]
        to.quad(p[0], p[1], p[2], p[3])
      }
      q(outer[i], outer[j], f0, outer[i], outer[j], rim - 0.03)
      q(outer[i], outer[j], rim - 0.03, brim[i], brim[j], rim)
      q(brim[i], brim[j], rim, t0[i], t0[j], rim) // gilt edge, brown inscription band, gilt bead
      q(t0[i], t0[j], rim, t1[i], t1[j], rim, sand)
      q(t1[i], t1[j], rim, inn[i], inn[j], rim)
      q(inn[i], inn[j], rim, inn[i], inn[j], f1 - 0.02)
      q(inn[i], inn[j], f0, outer[i], outer[j], f0)
    }
    // the double-headed eagle, one bold silhouette
    const half: XY[] = [[0, -0.38], [0.03, -0.3], [0.03, -0.2], [0.07, -0.13], [0.13, -0.12], [0.17, -0.155], [0.26, -0.19], [0.16, -0.215], [0.12, -0.26], [0.11, -0.36], [0.14, -0.45], [0.23, -0.42], [0.28, -0.32], [0.3, -0.22], [0.335, -0.17], [0.365, -0.24], [0.36, -0.82], [0.3, -0.78], [0.28, -0.88], [0.22, -0.8], [0.19, -0.86], [0.14, -0.7], [0.11, -0.8], [0.2, -0.9], [0.27, -0.92], [0.25, -0.98], [0.15, -0.97], [0.07, -0.9], [0.05, -1.0], [0.13, -1.14], [0.06, -1.12], [0, -1.2]]
    const eagle: XY[] = [...half, ...half.slice(1, -1).reverse().map(([u, v]: XY): XY => [-u, v])]
    const simple = eagle.map(([u, v]: XY): XY => [u * 0.98, v])
    plate(dark, simple, f1 - 0.02, f1 + 0.06, at, dark, false)
    if (detail) {
      // raised body, wing arms and crowns
      const lb = (rows: number[][], n: number) => limb(dark, rows.map(([u, v, d, a, b]: number[]) => [...at(u, v, d), a, b]), n, U, 2)
      lb([[0, -0.36, 0.06, 0.07, 0.05], [0, -0.6, 0.07, 0.1, 0.07], [0, -0.85, 0.06, 0.06, 0.05], [0, -1.05, 0.05, 0.04, 0.03]], 10)
      for (const s of [-1, 1]) {
        lb([[s * 0.1, -0.45, 0.06, 0.05, 0.045], [s * 0.27, -0.43, 0.06, 0.045, 0.04], [s * 0.33, -0.26, 0.06, 0.022, 0.03]], 8)
        lb([[s * 0.05, -0.4, 0.06, 0.04, 0.035], [s * 0.075, -0.27, 0.06, 0.03, 0.03], [s * 0.1, -0.18, 0.06, 0.04, 0.035]], 8)
        for (let i = 0; i < 3; i++) lb([[s * (0.17 + i * 0.07), -0.46 + i * 0.02, 0.055, 0.022, 0.03], [s * (0.18 + i * 0.07), -0.78 - (i % 2) * 0.03, 0.055, 0.022, 0.025]], 6)
      }
    }
  }

  // --- head: long wavy hair round a calm face
  {
    const y = -0.6
    skin(lime, smooth([[5.33, 0.06, 0.07, y - 0.13], [5.39, 0.14, 0.15, y - 0.08], [5.5, 0.2, 0.22, y - 0.04], [5.66, 0.235, 0.27, y], [5.82, 0.235, 0.28, y], [5.95, 0.19, 0.23, y + 0.02], [6.02, 0.08, 0.1, y + 0.04]], S).map(([z, a, b, c]: number[]) => E(N, a, b, z, 0, c)))
    // hair: a cap swept back from the brow, and waves to the jaw at each side
    skin(lime, smooth([[5.42, 0.2, 0.12, y + 0.2], [5.6, 0.31, 0.19, y + 0.17], [5.8, 0.32, 0.22, y + 0.14], [5.95, 0.27, 0.25, y + 0.08], [6.04, 0.16, 0.17, y + 0.04], [6.07, 0.05, 0.06, y + 0.04]], S).map(([z, a, b, c]: number[]) => E(N, a, b, z, 0, c)))
    for (const s of [-1, 1]) {
      const waves = detail ? 3 : 1
      for (let i = 0; i < waves; i++) {
        const q = detail ? i * 0.085 : 0.07, g = detail ? 0.075 : 0.115
        limb(lime, [[s * 0.06, y - 0.2 + q, Z(5.99), g * 0.7, g * 0.7], [s * 0.2, y - 0.18 + q, Z(5.93), g * 0.95, g * 0.9], [s * 0.275, y - 0.12 + q, Z(5.8), g, g], [s * 0.255, y - 0.12 + q, Z(5.68), g * 0.85, g * 0.85], [s * 0.32, y - 0.1 + q, Z(5.57), g * 1.1, g * 1.05], [s * 0.285, y - 0.08 + q, Z(5.46), g * 0.8, g * 0.8]], detail ? 8 : 7, [0, 1, 0], S)
      }
    }
    // nose, brows, eyes and mouth
    limb(lime, [[0, y - 0.245, Z(5.8), 0.026, 0.03], [0, y - 0.275, Z(5.68), 0.034, 0.045], [0, y - 0.265, Z(5.62), 0.045, 0.045]], 6, [1, 0, 0])
    if (detail) {
      for (const s of [-1, 1]) {
        limb(lime, [[s * 0.03, y - 0.268, Z(5.8), 0.018, 0.02], [s * 0.1, y - 0.255, Z(5.825), 0.018, 0.02], [s * 0.17, y - 0.19, Z(5.8), 0.016, 0.018]], 6, [0, 0, 1], 2)
        limb(lime, [[s * 0.06, y - 0.245, Z(5.745), 0.018, 0.016], [s * 0.1, y - 0.245, Z(5.75), 0.026, 0.024], [s * 0.145, y - 0.205, Z(5.745), 0.016, 0.016]], 6, [0, 0, 1], 2)
      }
      limb(lime, [[-0.065, y - 0.2, Z(5.535), 0.014, 0.018], [0, y - 0.245, Z(5.53), 0.026, 0.024], [0.065, y - 0.2, Z(5.535), 0.014, 0.018]], 6, [0, 0, 1], 2)
      limb(lime, [[-0.05, y - 0.19, Z(5.435), 0.03, 0.03], [0, y - 0.215, Z(5.43), 0.04, 0.035], [0.05, y - 0.19, Z(5.435), 0.03, 0.03]], 6, [0, 0, 1], 2)
    }
  }

  // --- the wrought-iron railing (detail only): bars rising to a crest in the middle of each side
  if (detail) {
    const R = 1.36, corner = hexa(R, 0), base = Z(0.58)
    for (let f = 0; f < 6; f++) {
      const a = corner[f], b = corner[(f + 1) % 6], P2 = (t: number, z: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Z(z)]
      const crest = (t: number) => 1.68 + 0.3 * Math.sin(Math.PI * t) ** 2 * (1 - 0.0 * t) - 0.12 * Math.sin(2 * Math.PI * t) ** 2
      bar(dark, [a[0], a[1], base], [a[0], a[1], Z(1.85)], 0.034)
      limb(gold, [[a[0], a[1], Z(1.85), 0.02, 0.02], [a[0], a[1], Z(1.92), 0.045, 0.045], [a[0], a[1], Z(2.02), 0.015, 0.015]], 6, [1, 0, 0], 1, false)
      const m = 10
      for (let i = 1; i < m; i++) {
        const t = i / m, h = crest(t) + (i % 2 ? 0.16 : 0.08)
        bar(dark, [P2(t, 0)[0], P2(t, 0)[1], base], P2(t, h), 0.016)
        const c = P2(t, h)
        if (i % 2) { // fleur-de-lis: a leaf with two side petals
          prism(gold, [ngon(4, 0.016, c[2] - 0.03, c[0], c[1]), ngon(4, 0.045, c[2] + 0.05, c[0], c[1]), ngon(4, 0.006, c[2] + 0.15, c[0], c[1])])
          const d = unit(sub(b, a))
          for (const s of [-1, 1]) bar(gold, add(c, [0, 0, 0]), add(c, [d[0] * 0.06 * s, d[1] * 0.06 * s, 0.05]), 0.014)
        } else prism(gold, [ngon(4, 0.014, c[2] - 0.03, c[0], c[1]), ngon(4, 0.03, c[2] + 0.03, c[0], c[1]), ngon(4, 0.005, c[2] + 0.12, c[0], c[1])])
      }
      for (const z of [0.68, 1.02]) bar(dark, P2(0, z), P2(1, z), 0.02)
      for (let i = 0; i < 12; i++) bar(dark, P2(i / 12, crest(i / 12) - 0.02), P2((i + 1) / 12, crest((i + 1) / 12) - 0.02), 0.022)
    }
  }
  return { lime, sand, red, green, gold, dark }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/bremen-roland${detail ? '.detail' : ''}.glb`, 'bremen-roland', dropHidden([
      { part: m.lime, material: finish('limestone', 0xddd5c5) },
      { part: m.sand, material: finish('sandstone', 0x9c8d78) },
      { part: m.red, material: finish('cloak-red', 0xa9604f) },
      { part: m.green, material: finish('lantern-green', 0x6f9f82) },
      { part: m.gold, material: finish('gilding', 0xd2a94f) },
      { part: m.dark, material: finish('iron-black', 0x4a4a4b) },
    ]))
  }
}
