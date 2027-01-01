/**
 * Vectors, boxes, tubes and frames shared by the Walibi Holland generators.
 * Coordinates are metres east, north and up in the park frame of walibi-kit.ts.
 */
import { Part, type V3, type MaterialSpec, cross, sub, len } from './mesh'
import type { TrackFrame as Frame } from './coaster-kit'

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const unit = (a: V3) => mul(a, 1 / (len(a) || 1)),
  Z: V3 = [0, 0, 1],
  X: V3 = [1, 0, 0],
  Y: V3 = [0, 1, 0]
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const offset = (p: V3, t: V3, x: number, l: V3, y: number, z = 0) => add(add(add(p, mul(t, x)), mul(l, y)), mul(Z, z))
export const point = (f: Frame, l: number, h: number) => add(add(f.p, mul(f.left, l)), mul(f.up, h))
export const mid = (a: V3, b: V3) => mul(add(a, b), 0.5)
export const pi = Math.PI
export function box(q: Part, c: V3, w: number, d: number, h: number, x = X, y = Y, z = Z) {
  const ring = (k: number) =>
    [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([u, v]) => add(add(add(c, mul(x, (u * w) / 2)), mul(y, (v * d) / 2)), mul(z, (h * k) / 2)))
  const a = ring(-1),
    b = ring(1)
  q.loft([a, b])
  q.cap(b, true)
  q.cap(a, false)
}
export function rod(q: Part, a: V3, b: V3, r: number, n = 5, cap = false) {
  const t = unit(sub(b, a)),
    u = unit(cross(Math.abs(t[2]) > 0.94 ? X : Z, t)),
    v = cross(t, u)
  const dirs = Array.from({ length: n }, (_, i) =>
    add(mul(u, Math.cos((i * 2 * pi) / n)), mul(v, Math.sin((i * 2 * pi) / n))),
  )
  const ring = (p: V3) => dirs.map((d) => add(p, mul(d, r)))
  const A = ring(a),
    B = ring(b)
  // Cut raking legs at the footing plane before deepening foundations.
  if (a[2] === 0 && b[2] > 0.3) {
    for (const p of A) p[2] = 0
    if (cap) for (const p of B) p[2] = b[2]
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n,
      x = dirs[i],
      y = dirs[j]
    q.tri(A[i], A[j], B[j], undefined, undefined, undefined, [x, y, y])
    q.tri(A[i], B[j], B[i], undefined, undefined, undefined, [x, y, x])
  }
  if (cap) {
    q.cap(A, false)
    q.cap(B, true)
  }
}
/** Geometry by material, one part for each material's name. */
export function parts() {
  const p = new Map<string, { material: MaterialSpec; part: Part }>()
  return {
    get(m: MaterialSpec) {
      if (!p.has(m.name)) p.set(m.name, { material: m, part: new Part() })
      return p.get(m.name)!.part
    },
    list() {
      return [...p.values()].filter((x) => x.part.triangles)
    },
  }
}
export type Parts = ReturnType<typeof parts>

/** A flat polygon, possibly concave, drawn facing `out`. */
export function face(q: Part, pts: V3[], out: V3) {
  const u = unit(Math.abs(out[2]) > 0.9 ? X : cross(Z, out)),
    v = cross(unit(out), u)
  let P = pts.map((p) => ({ p, a: dot(p, u), b: dot(p, v) }))
  const area = P.reduce((s, p, i) => s + p.a * P[(i + 1) % P.length].b - P[(i + 1) % P.length].a * p.b, 0)
  if (area < 0) P.reverse()
  const turn = (a: (typeof P)[0], b: (typeof P)[0], c: (typeof P)[0]) => (b.a - a.a) * (c.b - a.b) - (b.b - a.b) * (c.a - a.a)
  for (let guard = 0; P.length > 2 && guard < 400; guard++) {
    const n = P.length
    const i = P.findIndex((b, i) => {
      const a = P[(i + n - 1) % n],
        c = P[(i + 1) % n]
      return turn(a, b, c) > 1e-9 && !P.some((p) => p !== a && p !== b && p !== c && turn(a, b, p) >= 0 && turn(b, c, p) >= 0 && turn(c, a, p) >= 0)
    })
    if (i < 0) {
      // Only straight corners are left: drop one.
      const flat = P.findIndex((b, i) => Math.abs(turn(P[(i + n - 1) % n], b, P[(i + 1) % n])) <= 1e-9)
      if (flat < 0) break
      P.splice(flat, 1)
      continue
    }
    q.tri(P[(i + n - 1) % n].p, P[i].p, P[(i + 1) % n].p)
    P.splice(i, 1)
  }
}

/** A solid outline `pts` (counter-clockwise or not) pushed out by `d` along `out`, back left open. */
export function plate(q: Part, pts: V3[], out: V3, d: number, back = false) {
  const o = unit(out),
    top = pts.map((p) => add(p, mul(o, d)))
  face(q, top, o)
  if (back) face(q, pts, mul(o, -1))
  const c = mul(pts.reduce((s, p) => add(s, p), [0, 0, 0] as V3), 1 / pts.length)
  const area = pts.reduce((s, p, i) => s + dot(o, cross(sub(p, c), sub(pts[(i + 1) % pts.length], c))), 0)
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length
    if (area > 0) q.quad(pts[i], pts[j], top[j], top[i])
    else q.quad(pts[j], pts[i], top[i], top[j])
  }
}

/** A site's own axes: a along, n to the left of it, heights as in the park. */
export function site(c: [number, number], dir: [number, number]) {
  const t = unit([dir[0], dir[1], 0]),
    n = cross(Z, t)
  const at = (a: number, b: number, z: number) => offset([c[0], c[1], z], t, a, n, b)
  return {
    t,
    n,
    at,
    /** A box between two corners. */
    box: (q: Part, a0: number, a1: number, b0: number, b1: number, z0: number, z1: number) =>
      box(q, at((a0 + a1) / 2, (b0 + b1) / 2, (z0 + z1) / 2), a1 - a0, b1 - b0, z1 - z0, t, n),
    /** Where a place lies on these axes. */
    of: (p: V3): [number, number] => {
      const d: V3 = [p[0] - c[0], p[1] - c[1], 0]
      return [dot(d, t), dot(d, n)]
    },
  }
}
export type Site = ReturnType<typeof site>
export { cross as cross3 } from './mesh'
