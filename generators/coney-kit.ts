/**
 * Small helpers shared by the Coney Island building generators
 * (`nyc-shore-theater`, `nyc-childs-coney-island`, `nyc-stillwell-terminal`):
 * flat and raised shapes on a wall, light bulbs, and writing a model's two
 * levels of detail. Makes no model of its own. Lettering stays in
 * `lettering.ts` and `outline-letters.ts`.
 */
import { Part, type V3, type MaterialSpec, writeGlb } from './mesh'
import { materialLimit } from './palette'
import { outlines, type Pt } from './outline-letters'

export type XY = [number, number]
/** A wall: s along it (to the reader's right), z up, d out of it. */
export type At = (s: number, z: number, d?: number) => V3

/** The wall from a to b, counter-clockwise round the building, so d points out. */
export function wall(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const at: At = (s, z, d = 0) => [a[0] + u[0] * s + n[0] * d, a[1] + u[1] * s + n[1] * d, z]
  const xy = (s: number, d = 0): XY => [a[0] + u[0] * s + n[0] * d, a[1] + u[1] * s + n[1] * d]
  return { L, u, n, at, xy }
}

export const rect = (p: Part, at: At, s0: number, s1: number, z0: number, z1: number, d = 0.05) =>
  p.quad(at(s0, z0, d), at(s1, z0, d), at(s1, z1, d), at(s0, z1, d))

/** A flat outline of any shape on the wall. */
export const shape = (p: Part, at: At, ring: Pt[], d: number, holes?: Pt[][]) =>
  outlines(p, [{ ring, holes }], { depth: d, place: (u, v, w) => at(u, v, w), flat: true })

/** An outline standing out of the wall from d0 to d1, with its sides. */
export const raised = (p: Part, at: At, ring: Pt[], d0: number, d1: number, holes?: Pt[][]) =>
  outlines(p, [{ ring, holes }], { depth: d1 - d0, place: (u, v, w) => at(u, v, w + d0) })

/** A bar on the wall: its front, and the sides named in `faces` (t, b, l, r). */
export function bar(p: Part, at: At, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, faces = 'tblr') {
  rect(p, at, s0, s1, z0, z1, d1)
  if (faces.includes('t')) p.quad(at(s0, z1, d1), at(s1, z1, d1), at(s1, z1, d0), at(s0, z1, d0))
  if (faces.includes('b')) p.quad(at(s0, z0, d0), at(s1, z0, d0), at(s1, z0, d1), at(s0, z0, d1))
  if (faces.includes('l')) p.quad(at(s0, z0, d0), at(s0, z0, d1), at(s0, z1, d1), at(s0, z1, d0))
  if (faces.includes('r')) p.quad(at(s1, z0, d1), at(s1, z0, d0), at(s1, z1, d0), at(s1, z1, d1))
}

/** Points of an arch's curve from its right springing over to its left one. */
export const arcPts = (c: number, spring: number, rx: number, ry = rx, n = 10): Pt[] =>
  Array.from({ length: n + 1 }, (_, k) => [c + rx * Math.cos((Math.PI * k) / n), spring + ry * Math.sin((Math.PI * k) / n)])
/** The outline of an arched opening. */
export const arched = (c: number, w: number, z0: number, spring: number, ry = w / 2, n = 10): Pt[] =>
  [[c - w / 2, z0], [c + w / 2, z0], ...arcPts(c, spring, w / 2, ry, n)]

/** A band between two curves of equal length, seen from the front. */
export function band(p: Part, at: At, inner: Pt[], outer: Pt[], d: number) {
  for (let i = 0; i < inner.length - 1; i++) p.quad(at(...inner[i], d), at(...outer[i], d), at(...outer[i + 1], d), at(...inner[i + 1], d))
}

export const disc = (c: number, z: number, rx: number, ry = rx, n = 12): Pt[] =>
  Array.from({ length: n }, (_, k) => [c + rx * Math.cos((2 * Math.PI * k) / n), z + ry * Math.sin((2 * Math.PI * k) / n)])

/** A vertical turned shape: [radius, height] pairs from the bottom up. */
export function turned(p: Part, x: number, y: number, prof: [number, number][], n = 8) {
  const at = (r: number, z: number, k: number): V3 => [x + r * Math.cos((2 * Math.PI * k) / n), y + r * Math.sin((2 * Math.PI * k) / n), z]
  for (let i = 0; i < prof.length - 1; i++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
    for (let k = 0; k < n; k++) {
      if (r1 < 1e-6) p.tri(at(r0, z0, k), at(r0, z0, k + 1), at(0, z1, k))
      else if (r0 < 1e-6) p.tri(at(0, z0, k), at(r1, z1, k + 1), at(r1, z1, k))
      else p.quad(at(r0, z0, k), at(r0, z0, k + 1), at(r1, z1, k + 1), at(r1, z1, k))
    }
  }
}

/** A square bar between two points in space. */
export function rod(p: Part, a: V3, b: V3, w: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const up: V3 = Math.abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], x = (m: V3, n: V3): V3 => [m[1] * n[2] - m[2] * n[1], m[2] * n[0] - m[0] * n[2], m[0] * n[1] - m[1] * n[0]]
  let e = x(up, t); const el = Math.hypot(...e); e = [e[0] / el, e[1] / el, e[2] / el]
  const f = x(t, e), h = w / 2, at = (q: V3, i: number, j: number): V3 => [q[0] + e[0] * i * h + f[0] * j * h, q[1] + e[1] * i * h + f[1] * j * h, q[2] + e[2] * i * h + f[2] * j * h]
  const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  for (let k = 0; k < 4; k++) { const [i, j] = C[k], [m, n] = C[(k + 1) % 4]; p.quad(at(a, i, j), at(a, m, n), at(b, m, n), at(b, i, j)) }
}

/** A light bulb on a wall: a small four-sided point. */
export function bulb(p: Part, at: At, s: number, z: number, d: number, r = 0.09) {
  const c = [at(s - r, z, d), at(s, z - r, d), at(s + r, z, d), at(s, z + r, d)], tip = at(s, z, d + r * 1.4)
  for (let k = 0; k < 4; k++) p.tri(c[k], c[(k + 1) % 4], tip)
}
/** Points at an even spacing along a line of points. */
export function along(pts: Pt[], step: number): Pt[] {
  const l = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), T = l.reduce((a, b) => a + b, 0), n = Math.max(1, Math.round(T / step))
  return Array.from({ length: n + 1 }, (_, k) => {
    let t = (T * k) / n, i = 0
    while (i < l.length - 1 && t > l[i]) t -= l[i++]
    const f = Math.min(1, t / l[i])
    return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]
  })
}

/** Writes a model's low or detail GLB and checks its budget. */
export async function save(name: string, id: string, det: boolean, all: { part: Part; material: MaterialSpec }[], extras: Record<string, unknown>, maxTris = 5000) {
  const parts = all.filter((x) => x.part.triangles)
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0), limit = materialLimit(parts.map((x) => x.material.name), det)
  const glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  const file = `${id}${det ? '.detail' : ''}`
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (parts.length > limit) throw new Error(`${file}: ${parts.length} materials, limit ${limit}`)
  if (triangles > (det ? 40000 : maxTris) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error(`${file}: budget exceeded`)
  await Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
}
