/**
 * A building the train really drives through: walls round a plan ring with a
 * doorway wherever the track runs through them, and between each way in and the
 * way out again a dark passage round the track. Nothing stands across the track,
 * and through a doorway only the passage shows, not the inside of the walls.
 */
import { Part, sub, type V3 } from './mesh'
import type { TrackFrame } from './coaster-kit'
import { add, dot, mul, poly, unit, type P2 } from './heidepark-krake'

/**
 * `half`, `under` and `over` are the doorway's reach from the rails' tops
 * `lintel` is the least height of wall left over it.
 */
export function driveThrough(p: Part, dark: Part, ring: P2[], z0: number, z1: number, F: TrackFrame[], o: { half: number; under: number; over: number; lintel?: number }) {
  const area = ring.reduce((s, q, i) => s + q[0] * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * q[1], 0), top = z1 - (o.lintel ?? 0.12)
  /** The doorways in the track's order: its corners left below, right below, right above, left above, seen along the track. */
  const doors: { j: number; into: boolean; q: V3[] }[] = []
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], n = mul([d[1], -d[0], 0], Math.sign(area))
    const W = (x: number, z: number): V3 => [a[0] + d[0] * x, a[1] + d[1] * x, z], cuts: P2[][] = []
    for (let j = 0; j < F.length; j++) {
      const f = F[j], P = f.p, Q = F[(j + 1) % F.length].p, u = dot(sub(P, W(0, 0)), n), v = dot(sub(Q, W(0, 0)), n)
      if (u * v > 0 || u === v || Math.hypot(...sub(Q, P)) > 3) continue
      const c = add(P, mul(sub(Q, P), u / (u - v))), x = dot(sub(c, W(0, 0)), d), h = o.half / Math.max(0.5, Math.abs(dot(f.t, n)))
      if (x < 0 || x > L || c[2] < z0 || c[2] - o.under > z1) continue
      const x0 = Math.max(0.05, x - h), x1 = Math.min(L - 0.05, x + h), y0 = Math.max(z0, c[2] - o.under), y1 = Math.min(top, c[2] + o.over), left = dot(d, f.left) > 0 ? x1 : x0, right = left === x1 ? x0 : x1
      cuts.push([[x0, x1], [y0, y1]]); doors.push({ j, into: dot(f.t, n) < 0, q: [W(left, y0), W(right, y0), W(right, y1), W(left, y1)] })
    }
    cuts.sort((x, y) => x[0][0] - y[0][0])
    let x = 0
    const face = (x0: number, x1: number, y0: number, y1: number) => { if (x1 - x0 > 0.01 && y1 - y0 > 0.01) poly(p, [W(x0, y0), W(x1, y0), W(x1, y1), W(x0, y1)], n) }
    for (const [[x0, x1], [y0, y1]] of cuts) { face(x, x0, z0, z1); face(x0, x1, z0, y0); face(x0, x1, y1, z1); x = x1 }
    face(x, L, z0, z1)
  })
  doors.sort((a, b) => a.j - b.j)
  doors.forEach((a, k) => {
    if (!a.into) return
    const b = doors[(k + 1) % doors.length]
    if (b === a || b.into) throw new Error('the track goes into the building and does not come out')
    // Rings along the way, level across, well inside the walls so that a slanting door does not fold them.
    const rings = [a.q], N = (b.j - a.j + F.length) % F.length, m1 = mul(add(a.q[0], a.q[1]), 0.5), m2 = mul(add(b.q[0], b.q[1]), 0.5), far = (c: V3, m: V3, q: V3[]) => Math.hypot(c[0] - m[0], c[1] - m[1]) > 0.6 + Math.hypot(...sub(q[0], q[1])) / 2
    let last: TrackFrame | undefined
    for (let i = 1; i <= N; i++) {
      const f = F[(a.j + i) % F.length]
      if (!far(f.p, m1, a.q) || !far(f.p, m2, b.q) || (last && dot(f.t, last.t) > 0.985 && Math.hypot(...sub(f.p, last.p)) < 6)) continue
      const l = mul(unit([f.left[0], f.left[1], 0]), o.half), at = (s: number, z: number): V3 => [f.p[0] + l[0] * s, f.p[1] + l[1] * s, z], lo = Math.max(z0, f.p[2] - o.under), hi = Math.min(top, f.p[2] + o.over)
      rings.push([at(1, lo), at(-1, lo), at(-1, hi), at(1, hi)]); last = f
    }
    rings.push(b.q)
    for (let i = 0; i + 1 < rings.length; i++) {
      const A = rings[i], B = rings[i + 1], mid = mul([...A, ...B].reduce((s, c) => add(s, c), [0, 0, 0] as V3), 1 / 8)
      for (let e = 0; e < 4; e++) { const g = (e + 1) % 4, t: [V3, V3, V3][] = [[A[e], A[g], B[g]], [A[e], B[g], B[e]]]; for (const q of t) if (Math.hypot(...sub(q[0], q[1])) > 0.01 && Math.hypot(...sub(q[1], q[2])) > 0.01 && Math.hypot(...sub(q[2], q[0])) > 0.01) poly(dark, q, sub(mid, mul(add(add(q[0], q[1]), q[2]), 1 / 3))) }
    }
  })
}
