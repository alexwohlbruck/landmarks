/**
 * Small shared pieces for the Charlotte music venues' signs and murals
 * (visulite-theatre, neighborhood-theatre, evening-muse): flat shapes and
 * letters laid on a sign's face, drawn as few triangles as they need.
 *
 * A `Face` maps (u, v, w) onto the sign: u to the reader's right, v up, w out
 * toward the reader, in model metres, as `place` does in lettering.ts.
 */
import { cross, sub, type Part, type V3 } from './mesh'
import type { Pt } from './lettering'

export type Face = (u: number, v: number, w: number) => V3

/** A triangle wound so that it faces along `n`. */
export function facing(p: Part, a: V3, b: V3, c: V3, n: V3) {
  const g = cross(sub(b, a), sub(c, a))
  if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}

/** A flat quad facing along `n`, corners in order round its edge. */
export function flat(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) {
  facing(p, a, b, c, n)
  facing(p, a, c, d, n)
}

/** Which way a face looks. */
export const outOf = (f: Face): V3 => sub(f(0, 0, 1), f(0, 0, 0))

const turn = (a: Pt, b: Pt, c: Pt) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])

/** Ear-clip a simple outline (either way round) into index triples. */
function ears(pts: Pt[]): [number, number, number][] {
  let area = 0
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1] })
  const left = pts.map((_, i) => i), out: [number, number, number][] = []
  if (area < 0) left.reverse()
  while (left.length > 3) {
    const n = left.length
    const k = left.findIndex((_, i) => {
      const [a, b, c] = [left[(i + n - 1) % n], left[i], left[(i + 1) % n]]
      return turn(pts[a], pts[b], pts[c]) > 1e-12 && !left.some((j) => j !== a && j !== b && j !== c &&
        turn(pts[a], pts[b], pts[j]) >= 0 && turn(pts[b], pts[c], pts[j]) >= 0 && turn(pts[c], pts[a], pts[j]) >= 0)
    })
    if (k < 0) throw new Error(`outline crosses itself: ${JSON.stringify(pts)}`)
    out.push([left[(k + n - 1) % n], left[k], left[(k + 1) % n]])
    left.splice(k, 1)
  }
  out.push([left[0], left[1], left[2]])
  return out
}

/**
 * A flat shape of any simple outline, `w` out from the face. With `from` it
 * stands out from there as a solid: sides, and a back too when `back` is set.
 */
export function shape(p: Part, f: Face, pts: Pt[], w: number, from?: number, back = false) {
  const n = outOf(f), tris = ears(pts)
  for (const [a, b, c] of tris) facing(p, f(...pts[a], w), f(...pts[b], w), f(...pts[c], w), n)
  if (from === undefined) return
  if (back) for (const [a, b, c] of tris) facing(p, f(...pts[a], from), f(...pts[b], from), f(...pts[c], from), [-n[0], -n[1], -n[2]])
  let area = 0
  pts.forEach((q, i) => { const r = pts[(i + 1) % pts.length]; area += q[0] * r[1] - r[0] * q[1] })
  pts.forEach((q, i) => {
    const r = pts[(i + 1) % pts.length], s = Math.sign(area)
    const side = sub(f((r[1] - q[1]) * s, (q[0] - r[0]) * s, 0), f(0, 0, 0))
    flat(p, f(...q, from), f(...r, from), f(...r, w), f(...q, w), side)
  })
}

/** An upright rectangle as an outline. */
export const rect = (u0: number, u1: number, v0: number, v1: number): Pt[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]

/** An ellipse as an outline. */
export const oval = (u: number, v: number, ru: number, rv = ru, n = 8): Pt[] =>
  Array.from({ length: n }, (_, i) => [u + ru * Math.cos(2 * Math.PI * i / n), v + rv * Math.sin(2 * Math.PI * i / n)])

/** An axis-aligned box: the sides asked for (S, E, N, W), its top and bottom. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, faces = 'SENWT') {
  if (faces.includes('S')) flat(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0])
  if (faces.includes('E')) flat(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0])
  if (faces.includes('N')) flat(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [0, 1, 0])
  if (faces.includes('W')) flat(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [-1, 0, 0])
  if (faces.includes('T')) flat(p, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
  if (faces.includes('B')) flat(p, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1])
}
