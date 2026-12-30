// Gives thin sheets their second side. The map culls the back of a face, so a parapet, a valance or an arcade drawn as
// one sheet is a hole from behind. This looks at the finished parts from all round and from above, finds the triangles
// whose back is in sight, and adds the same triangle turned round, in the same material.
import { writeGlb, type MaterialSpec, type Part } from './mesh'

const AZ = 24, ELS = [5, 13, 25, 42, 65], N = 1400
/** Faces seen flatter than this show no more than a line. */
const FLAT = 0.08

/** The triangles whose back shows, the most visible first: [part, triangle, m² in the best view]. */
function seen(parts: Part[]): [number, number, number][] {
  const raw: number[] = [], own: [number, number][] = []
  parts.forEach((p, k) => { for (let t = 0; t < p.pos.length / 9; t++) { own.push([k, t]); for (let i = 0; i < 9; i++) raw.push(p.pos[t * 9 + i]) } })
  const V = Float64Array.from(raw)
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]
  V.forEach((v, i) => { lo[i % 3] = Math.min(lo[i % 3], v); hi[i % 3] = Math.max(hi[i % 3], v) })
  const mid = lo.map((v, i) => (v + hi[i]) / 2), px = Math.hypot(...hi.map((v, i) => v - lo[i])) / N, m = own.length
  const nrm = new Float64Array(m * 3)
  for (let t = 0; t < m; t++) {
    const q = t * 9, a = [0, 1, 2].map((i) => V[q + 3 + i] - V[q + i]), b = [0, 1, 2].map((i) => V[q + 6 + i] - V[q + i])
    const c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = Math.hypot(...c) || 1
    c.forEach((v, i) => { nrm[t * 3 + i] = v / l })
  }
  const X = new Float64Array(3), Y = new Float64Array(3), Z = new Float64Array(3)
  const best = new Float64Array(m), depth = new Float32Array(N * N), id = new Int32Array(N * N)
  for (const el of ELS) for (let k = 0; k < AZ; k++) {
    const az = ((k + 0.31) * 2 * Math.PI) / AZ, e = (el * Math.PI) / 180
    const cam = [Math.cos(az) * Math.cos(e), Math.sin(e), -Math.sin(az) * Math.cos(e)], r = [-Math.sin(az), 0, -Math.cos(az)]
    const u = [cam[1] * r[2] - cam[2] * r[1], cam[2] * r[0] - cam[0] * r[2], cam[0] * r[1] - cam[1] * r[0]]
    depth.fill(-1e9); id.fill(-1)
    const count = new Map<number, number>()
    for (let t = 0; t < m; t++) {
      const c = nrm[t * 3] * cam[0] + nrm[t * 3 + 1] * cam[1] + nrm[t * 3 + 2] * cam[2]
      if (c <= 0 && c > -FLAT) continue
      for (let i = 0; i < 3; i++) {
        const q = t * 9 + i * 3, d0 = V[q] - mid[0], d1 = V[q + 1] - mid[1], d2 = V[q + 2] - mid[2]
        X[i] = N / 2 + (d0 * r[0] + d1 * r[1] + d2 * r[2]) / px; Y[i] = N / 2 + (d0 * u[0] + d1 * u[1] + d2 * u[2]) / px; Z[i] = d0 * cam[0] + d1 * cam[1] + d2 * cam[2]
      }
      const det = (X[1] - X[0]) * (Y[2] - Y[0]) - (Y[1] - Y[0]) * (X[2] - X[0])
      if (Math.abs(det) < 1e-9) continue
      // A back has to stand 5 cm clear of the face in front of it, so that the inside of a solid never counts along its edges.
      const back = c < 0, bias = back ? -0.05 : 0
      const x0 = Math.max(0, Math.ceil(Math.min(X[0], X[1], X[2]) - 0.5)), x1 = Math.min(N - 1, Math.floor(Math.max(X[0], X[1], X[2]) - 0.5))
      const y0 = Math.max(0, Math.ceil(Math.min(Y[0], Y[1], Y[2]) - 0.5)), y1 = Math.min(N - 1, Math.floor(Math.max(Y[0], Y[1], Y[2]) - 0.5))
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const dx = x + 0.5 - X[0], dy = y + 0.5 - Y[0], b = (dx * (Y[2] - Y[0]) - dy * (X[2] - X[0])) / det, g = (dy * (X[1] - X[0]) - dx * (Y[1] - Y[0])) / det
        if (b < 0 || g < 0 || b + g > 1) continue
        const z = Z[0] + b * (Z[1] - Z[0]) + g * (Z[2] - Z[0]) + bias, at = y * N + x
        if (z > depth[at]) { depth[at] = z; id[at] = back ? t : -1 }
      }
    }
    for (let at = 0; at < N * N; at++) if (id[at] >= 0) count.set(id[at], (count.get(id[at]) ?? 0) + 1)
    for (const [t, n] of count) best[t] = Math.max(best[t], n * px * px)
  }
  return [...own.keys()].filter((t) => best[t] > 0).sort((a, b) => best[b] - best[a] || a - b).map((t) => [...own[t], best[t]])
}

type Made = { part: Part; material: MaterialSpec }[]

/**
 * `writeGlb`, after adding the missing backs that show at least 0.3 m² (0.08 m² in a detail model), the largest first
 * and only as many as the budget has room for. Translucent parts are looked through and left alone.
 */
export function writeClosed(name: string, parts: Made, extras: Record<string, unknown>, detail: boolean): Uint8Array {
  const [maxTris, maxBytes] = detail ? [40000, 1_536 * 1024] : [6500, 250 * 1024]
  const solid = parts.filter((q) => q.material.opacity === undefined && !q.material.doubleSided && !q.material.mask).map((q) => q.part)
  const plain = solid.map((p) => p.pos.length / 9), count = () => parts.reduce((n, q) => n + q.part.triangles, 0)
  const list = seen(solid).filter((s) => s[2] >= (detail ? 0.08 : 0.3))
  for (let room = Math.min(list.length, maxTris - count()); room > 0; room = Math.floor(room * 0.8)) {
    for (const [k, t] of list.slice(0, room)) {
      const p = solid[k], [a, b, c] = [0, 1, 2].map((i) => p.pos.slice((t * 3 + i) * 3, (t * 3 + i) * 3 + 3)), u = b.map((v, j) => v - a[j]), w = c.map((v, j) => v - a[j])
      // Set 2.5 cm in, clear of anything that lies in the same plane.
      const cr = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], size = Math.hypot(...cr) || 1, face = cr.map((v) => v / size)
      for (const i of [0, 2, 1]) {
        const v = t * 3 + i, q = v * 3
        for (let j = 0; j < 3; j++) p.pos.push(p.pos[q + j] - face[j] * 0.025)
        p.nrm.push(-p.nrm[q], -p.nrm[q + 1], -p.nrm[q + 2]); p.uv.push(p.uv[v * 2], p.uv[v * 2 + 1])
      }
    }
    const glb = writeGlb(name, parts, extras)
    if (glb.length <= maxBytes) { console.log(`${name}: ${room} of ${list.length} backs added`); return glb }
    solid.forEach((p, k) => { p.pos.length = plain[k] * 9; p.nrm.length = plain[k] * 9; p.uv.length = plain[k] * 6 })
  }
  return writeGlb(name, parts, extras)
}
