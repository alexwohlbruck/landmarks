/**
 * Give thin edges their underside: a last step before a model is written.
 *
 * The map draws only the front of a face. Where the back of one can be seen
 * from the open (under a coping, an eave or a pinnacle's cap that was drawn
 * without its bottom), the viewer looks straight through. This finds every
 * such triangle and adds the same triangle facing the other way.
 *
 * Points all over each triangle look out behind it in 13 directions. The back
 * is open if one of them reaches the sky, or ground that lies under open sky.
 * The seed is fixed, so a generator writes the same file every time.
 */
import { writeGlb, type MaterialSpec, type Part, type V3 } from './mesh'

/** Closes backs that are open over at least `min` m², the largest first and at most `room` triangles. Returns how many it added. */
export function closeBacks(parts: { part: Part; material: MaterialSpec }[], room = Infinity, min = 0.004): number {
  // the triangles in the map frame, with their normals and areas
  const T: number[] = [], N: number[] = [], A: number[] = [], own: [number, number][] = [], ds: boolean[] = []
  parts.forEach(({ part, material }, m) => {
    if (material.name.startsWith('lamp')) return
    const q = part.pos
    for (let i = 0; i < q.length; i += 9) {
      const v = [0, 3, 6].map((k) => [q[i + k], -q[i + k + 2], q[i + k + 1]])
      const e = [0, 1, 2].map((k) => v[1][k] - v[0][k]), f = [0, 1, 2].map((k) => v[2][k] - v[0][k])
      const c = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...c)
      if (l < 1e-6) continue
      T.push(...v.flat()); N.push(...c.map((x) => x / l)); A.push(l / 2); own.push([m, i]); ds.push(!!material.doubleSided)
    }
  })
  const n = A.length, P = Float64Array.from(T)
  if (!n) return 0
  let z0 = Infinity
  for (let i = 2; i < P.length; i += 3) z0 = Math.min(z0, P[i])
  // ---- BVH
  const ord = Int32Array.from({ length: n }, (_, i) => i), box: number[] = [], kid: number[] = []
  const cen = (t: number, k: number) => P[t * 9 + k] + P[t * 9 + 3 + k] + P[t * 9 + 6 + k]
  function make(a: number, b: number): number {
    const id = kid.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; kid.push(0, 0, 0); box.push(0, 0, 0, 0, 0, 0)
    for (let i = a; i < b; i++) for (let k = 0; k < 9; k++) { const x = P[ord[i] * 9 + k]; lo[k % 3] = Math.min(lo[k % 3], x); hi[k % 3] = Math.max(hi[k % 3], x) }
    for (let k = 0; k < 3; k++) { box[id * 6 + k] = lo[k] - 1e-6; box[id * 6 + 3 + k] = hi[k] + 1e-6 }
    if (b - a <= 4) { kid[id * 3] = -1; kid[id * 3 + 1] = a; kid[id * 3 + 2] = b; return id }
    const w = [0, 1, 2].map((k) => hi[k] - lo[k]), ax = w.indexOf(Math.max(...w))
    ord.subarray(a, b).sort((x, y) => cen(x, ax) - cen(y, ax))
    const m = (a + b) >> 1, l = make(a, m), r = make(m, b); kid[id * 3] = l; kid[id * 3 + 1] = r
    return id
  }
  make(0, n)
  const B = Float64Array.from(box), K = Int32Array.from(kid), st = new Int32Array(128)
  let hit = -1
  /** Nearest hit past `min` and before `max` (its triangle in `hit`); `any` stops at the first. */
  function ray(o: number[], d: number[], min: number, max: number, any: boolean, skip = -1): number {
    let best = max, sp = 0; st[sp++] = 0
    const i0 = 1 / (d[0] || 1e-12), i1 = 1 / (d[1] || 1e-12), i2 = 1 / (d[2] || 1e-12)
    while (sp) {
      const q = st[--sp], b = q * 6
      const x0 = (B[b] - o[0]) * i0, x1 = (B[b + 3] - o[0]) * i0, y0 = (B[b + 1] - o[1]) * i1, y1 = (B[b + 4] - o[1]) * i1, w0 = (B[b + 2] - o[2]) * i2, w1 = (B[b + 5] - o[2]) * i2
      if (Math.max(Math.min(x0, x1), Math.min(y0, y1), Math.min(w0, w1), min) > Math.min(Math.max(x0, x1), Math.max(y0, y1), Math.max(w0, w1), best)) continue
      if (K[q * 3] >= 0) { st[sp++] = K[q * 3]; st[sp++] = K[q * 3 + 1]; continue }
      for (let i = K[q * 3 + 1]; i < K[q * 3 + 2]; i++) {
        const t = ord[i], c = t * 9
        if (t === skip) continue
        const ax = P[c + 3] - P[c], ay = P[c + 4] - P[c + 1], az = P[c + 5] - P[c + 2], bx = P[c + 6] - P[c], by = P[c + 7] - P[c + 1], bz = P[c + 8] - P[c + 2]
        const px = d[1] * bz - d[2] * by, py = d[2] * bx - d[0] * bz, pz = d[0] * by - d[1] * bx, det = ax * px + ay * py + az * pz
        if (Math.abs(det) < 1e-12) continue
        const tx = o[0] - P[c], ty = o[1] - P[c + 1], tz = o[2] - P[c + 2], u = (tx * px + ty * py + tz * pz) / det
        if (u < -1e-6 || u > 1 + 1e-6) continue
        const qx = ty * az - tz * ay, qy = tz * ax - tx * az, qz = tx * ay - ty * ax, v = (d[0] * qx + d[1] * qy + d[2] * qz) / det
        if (v < -1e-6 || u + v > 1 + 1e-6) continue
        const r = (bx * qx + by * qy + bz * qz) / det
        if (r > min && r < best) { best = r; hit = t; if (any) return r }
      }
    }
    return best
  }
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const per = Math.max(0.01, A.reduce((a, b) => a + b, 0) / 500000), open: [number, number, number][] = []
  for (let t = 0; t < n; t++) {
    if (ds[t]) continue
    const c = t * 9, m = [-N[t * 3], -N[t * 3 + 1], -N[t * 3 + 2]], h = Math.abs(m[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
    const a = [m[1] * h[2] - m[2] * h[1], m[2] * h[0] - m[0] * h[2], m[0] * h[1] - m[1] * h[0]], al = Math.hypot(...a)
    for (let k = 0; k < 3; k++) a[k] /= al
    const b = [m[1] * a[2] - m[2] * a[1], m[2] * a[0] - m[0] * a[2], m[0] * a[1] - m[1] * a[0]]
    const k = Math.max(12, Math.ceil(A[t] / per))
    let seen = 0
    const near = parts.map(() => 0)
    for (let i = 0; i < k; i++) {
      let u = rnd(), v = rnd()
      if (u + v > 1) { u = 1 - u; v = 1 - v }
      const o = [0, 1, 2].map((q) => P[c + q] + u * (P[c + 3 + q] - P[c + q]) + v * (P[c + 6 + q] - P[c + q]))
      if (o[2] < z0 + 0.15) continue
      // Another colour facing the same way within 4 cm would flicker with the new face, so that takes the same colour. Where two colours lie there already, the back stays open.
      for (let s = -0.04, g = 0; g < 6; g++) {
        const l = ray(o.map((x, q) => x + m[q] * s), m, 1e-6, 0.04 - s, false, t)
        if (l >= 0.04 - s) break
        s += l
        if (N[hit * 3] * m[0] + N[hit * 3 + 1] * m[1] + N[hit * 3 + 2] * m[2] > 0.9) near[own[hit][0]]++
      }
      const o3 = [o[0] - m[0] * 0.003, o[1] - m[1] * 0.003, o[2] - m[2] * 0.003] // just in front, so a front laid on this back counts as covering it
      for (let j = 0; j < 13; j++) {
        const th = j === 0 ? 0 : j < 7 ? 0.6 : 1.1, ph = j * 1.0472 + (j > 6 ? 0.5 : 0) + i * 0.7, s = Math.sin(th), w = Math.cos(th)
        const d = [0, 1, 2].map((q) => m[q] * w + s * (a[q] * Math.cos(ph) + b[q] * Math.sin(ph)))
        const down = d[2] < -1e-3 ? (z0 - o[2]) / d[2] : 1e6
        if (down < 1 || ray(o, d, 2e-4, down, true) < down || ray(o3, d, 1e-5, down, true, t) < down) continue
        if (down < 1e6 && ray([o[0] + d[0] * down, o[1] + d[1] * down, z0 + 0.01], [0.01, 0.013, 1], 1e-3, 1e6, true) < 1e6) continue
        seen++
        break
      }
    }
    if (near.filter((x) => x).length < 2 && (seen * A[t]) / k >= min) open.push([(seen * A[t]) / k, t, Math.max(...near) ? near.indexOf(Math.max(...near)) : own[t][0]])
  }
  open.sort((x, y) => y[0] - x[0])
  let added = 0
  for (const [, t, to] of open.slice(0, Math.max(0, room))) {
    const [m, i] = own[t], { pos, nrm } = parts[m].part
    const v = (k: number): V3 => [pos[i + k], -pos[i + k + 2], pos[i + k + 1]], w = (k: number): V3 => [-nrm[i + k], nrm[i + k + 2], -nrm[i + k + 1]]
    parts[to].part.tri(v(0), v(6), v(3), undefined, undefined, undefined, [w(0), w(6), w(3)])
    added++
  }
  return added
}

/** `closeBacks` as far as a file's budget allows: `bytes` is its size without the backs. */
export const roomFor = (tris: number, maxTris: number, bytes: number, maxBytes: number) => Math.floor(Math.min(maxTris - tris, (maxBytes - bytes - 500) / 84))

/** The parts with their backs closed, for generators whose writer is shared with other cities. */
export function closed<T extends { part: Part; material: MaterialSpec }>(parts: T[], maxBytes: number): T[] {
  const used = parts.filter((p) => p.part.triangles > 0)
  closeBacks(used, roomFor(0, Infinity, writeGlb('size', used).length + 500, maxBytes))
  return parts
}
