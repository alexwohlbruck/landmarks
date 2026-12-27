/**
 * Leaves out triangles that are closed in behind others: the ends of bars inside
 * a wall, a figure's joints, the underside of a block standing on a slab. The
 * models are built from overlapping solids, so there are many of them.
 *
 * A triangle goes only if no ray from any of its sample points gets out, over
 * directions from the zenith down to 37 degrees below the horizon. As on the map,
 * a face stops a ray only where its front looks at the viewer. Translucent and
 * cut-out surfaces stop none; they, double-sided ones and triangles over 4 m
 * long are always kept. Rays can still miss a narrow gap between two walls: the
 * courthouse and the stadium opened up there and do without it. Look at a model
 * from close up before using it.
 */
import { Part, type MaterialSpec } from './mesh'

const RAYS = Array.from({ length: 64 }, (_: unknown, i: number) => {
  const y = 1 - (1.6 * (i + 0.5)) / 64, r = Math.sqrt(1 - y * y), a = i * 2.399963
  return [r * Math.cos(a), y, r * Math.sin(a)]
})
/** Barycentric sample points, close to the corners and edges too. */
const samples = (n: number) => {
  const out: number[][] = []
  for (let i = 0; i <= n; i++) for (let j = 0; i + j <= n; j++) out.push([i / n, j / n, (n - i - j) / n].map((v: number) => 0.02 + v * 0.94))
  return out
}
const FEW = samples(3), MANY = samples(9)

export function dropHidden<T extends { part: Part; material: MaterialSpec }>(parts: T[]): T[] {
  const t = new Float64Array(parts.reduce((s: number, p: T) => s + p.part.pos.length, 0))
  let at = 0
  for (const { part } of parts) for (const v of part.pos) t[at++] = v
  const clear = parts.flatMap(({ part, material: m }: T) => new Array<boolean>(part.triangles).fill((m.opacity ?? 1) < 1 || !!m.mask))
  const n = t.length / 9, order = Uint32Array.from({ length: n }, (_: unknown, i: number) => i)

  // a tree of boxes over the triangles; a node's first child follows it, `right` is the second
  const box: number[][] = [], right: number[] = [], from: number[] = [], count: number[] = []
  const grow = (a: number, b: number): number => {
    const id = box.length, bb = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]
    for (let i = a; i < b; i++) for (let k = 0; k < 9; k++) { const v = t[order[i] * 9 + k], x = k % 3; bb[x] = Math.min(bb[x], v); bb[x + 3] = Math.max(bb[x + 3], v) }
    box.push(bb); right.push(-1); from.push(a); count.push(b - a)
    if (b - a > 6) {
      const e = [bb[3] - bb[0], bb[4] - bb[1], bb[5] - bb[2]], x = e.indexOf(Math.max(...e)), c = (i: number) => t[i * 9 + x] + t[i * 9 + 3 + x] + t[i * 9 + 6 + x]
      order.subarray(a, b).sort((p: number, q: number) => c(p) - c(q) || p - q)
      const m = (a + b) >> 1
      grow(a, m); right[id] = grow(m, b); count[id] = 0
    }
    return id
  }
  if (n) grow(0, n)
  const stack = new Int32Array(128)
  const blocked = (o: number[], d: number[]) => {
    let top = 0
    stack[top++] = 0
    while (top) {
      const k = stack[--top], b = box[k]
      let lo = 0, hi = Infinity
      for (let x = 0; x < 3; x++) { const p = (b[x] - o[x]) / d[x], q = (b[x + 3] - o[x]) / d[x]; lo = Math.max(lo, Math.min(p, q)); hi = Math.min(hi, Math.max(p, q)) }
      if (lo > hi) continue
      if (!count[k]) { stack[top++] = k + 1; stack[top++] = right[k]; continue }
      for (let i = from[k]; i < from[k] + count[k]; i++) {
        if (clear[order[i]]) continue
        const q = order[i] * 9, ax = t[q], ay = t[q + 1], az = t[q + 2]
        const ux = t[q + 3] - ax, uy = t[q + 4] - ay, uz = t[q + 5] - az, vx = t[q + 6] - ax, vy = t[q + 7] - ay, vz = t[q + 8] - az
        const px = d[1] * vz - d[2] * vy, py = d[2] * vx - d[0] * vz, pz = d[0] * vy - d[1] * vx, det = ux * px + uy * py + uz * pz
        if (det > -1e-12) continue // edge on, or its back to the viewer
        const sx = o[0] - ax, sy = o[1] - ay, sz = o[2] - az, u = (sx * px + sy * py + sz * pz) / det
        if (u < 0 || u > 1) continue
        const rx = sy * uz - sz * uy, ry = sz * ux - sx * uz, rz = sx * uy - sy * ux, v = (d[0] * rx + d[1] * ry + d[2] * rz) / det
        if (v >= 0 && u + v <= 1 && (vx * rx + vy * ry + vz * rz) / det > 1e-5) return true
      }
    }
    return false
  }
  const seen = (i: number) => {
    const q = i * 9, a = [t[q], t[q + 1], t[q + 2]], u = [0, 1, 2].map((k: number) => t[q + 3 + k] - a[k]), v = [0, 1, 2].map((k: number) => t[q + 6 + k] - a[k])
    const m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...m)
    if (l < 1e-12) return true
    const out = RAYS.filter((d: number[]) => (d[0] * m[0] + d[1] * m[1] + d[2] * m[2]) / l > 0.02)
    const reach = Math.max(Math.hypot(...u), Math.hypot(...v), Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]))
    if (reach > 4) return true // may show through a slit that the rays miss
    // the point is lifted off its own face by a hair, so that a face lying in the same plane does not hide it
    return (reach > 0.6 ? MANY : FEW).some((w: number[]) => {
      const o = [0, 1, 2].map((k: number) => a[k] + u[k] * w[1] + v[k] * w[2] + (m[k] / l) * 0.002)
      return out.some((d: number[]) => !blocked(o, d))
    })
  }
  let i = 0
  return parts.map((p: T) => {
    const open = new Part(), { pos, nrm, uv } = p.part
    for (let k = 0; k < p.part.triangles; k++, i++) {
      if (!clear[i] && !p.material.doubleSided && !seen(i)) continue
      for (let j = 0; j < 9; j++) { open.pos.push(pos[k * 9 + j]); open.nrm.push(nrm[k * 9 + j]) }
      for (let j = 0; j < 6; j++) open.uv.push(uv[k * 6 + j])
    }
    return { ...p, part: open }
  })
}
