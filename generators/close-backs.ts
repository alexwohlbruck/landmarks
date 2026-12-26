/**
 * Close loose sides and open backs: the last step before a model is written.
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
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'

type Layers = { part: Part; material: MaterialSpec }[]

/** The parts' triangles in the map frame, with their normals and areas, and rays through them. */
function trace(parts: Layers) {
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
  function ray(o: number[], d: number[], min: number, max: number, any: boolean, skip = -1, away = false): number {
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
        if (Math.abs(det) < 1e-12 || (away && det > 0)) continue // `away`: only faces that look along the ray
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
  return { T, N, A, own, ds, n, P, z0, ray, hit: () => hit }
}

/**
 * Closes the gap behind loose plates: glass and trim are drawn a few
 * centimetres in front of their wall so they do not flicker with it, and seen
 * along the wall they float and slide over each other. Every free edge with a
 * parallel surface up to 40 cm behind it gets a side back to that surface.
 * Glass takes the colour of what it stands on, so it reads as set in a frame.
 * The largest gaps first, at most `room` triangles. Returns how many it added.
 */
export function closeSides(parts: Layers, room = Infinity): number {
  const { N, own, ds, n, P, ray, hit } = trace(parts)
  const key = (c: number) => [0, 1, 2].map((k) => Math.round(P[c + k] * 500)).join(), E = new Map<string, number>()
  const edge = (t: number, i: number) => { const a = key(t * 9 + i * 3), b = key(t * 9 + ((i + 1) % 3) * 3); return a < b ? a + '|' + b : b + '|' + a }
  for (let t = 0; t < n; t++) for (let i = 0; i < 3; i++) { const e = edge(t, i); E.set(e, (E.get(e) ?? 0) + 1) }
  const sides: { size: number; to: number; q: V3[] }[] = []
  for (let t = 0; t < n; t++) {
    if (ds[t]) continue
    const m = [0, 1, 2].map((k) => N[t * 3 + k])
    for (let i = 0; i < 3; i++) {
      if (E.get(edge(t, i)) !== 1) continue
      const a = [0, 1, 2].map((q) => P[t * 9 + i * 3 + q]), b = [0, 1, 2].map((q) => P[t * 9 + ((i + 1) % 3) * 3 + q])
      const d = [0, 1, 2].map((q) => b[q] - a[q]), L = Math.hypot(...d)
      if (L < 0.03) continue
      const u = d.map((x) => x / L), w = [u[1] * m[2] - u[2] * m[1], u[2] * m[0] - u[0] * m[2], u[0] * m[1] - u[1] * m[0]] // out of the plate, in its plane
      const S = Math.max(1, Math.min(24, Math.ceil(L / 0.5))), run: [number, number][] = [] // the gap and the surface behind, along the edge
      for (let j = 0; j < S; j++) {
        const p = [0, 1, 2].map((q) => a[q] + (d[q] * (j + 0.5)) / S), at = (x: number, y: number) => p.map((v, q) => v + w[q] * x + m[q] * y)
        const g = ray(at(0.006, 0.002), m.map((x) => -x), 1e-5, 0.4, false) - 0.002, h = hit()
        const open = g > 0.015 && g < 0.39 && N[h * 3] * m[0] + N[h * 3 + 1] * m[1] + N[h * 3 + 2] * m[2] > 0.98
          && ray(at(0.006, 0.002), m, 1e-5, 0.5, true) >= 0.5 // nothing covers it from in front
          && ray(at(0.03, -g / 2), w.map((x) => -x), 1e-5, 0.05, true) >= 0.05 // no side is there yet
          && ray(at(0.001, -g / 2), w, 1e-5, 0.04, true) >= 0.04 // and it does not lie inside a frame
        run.push(open ? [g, own[h][0]] : [0, -1])
      }
      for (let j = 0; j < S; ) {
        let k = j + 1
        while (k < S && run[k][1] === run[j][1] && Math.abs(run[k][0] - run[j][0]) < 0.02) k++
        if (run[j][0]) {
          const g = Math.max(...run.slice(j, k).map((x) => x[0])), glass = /window|glass|glazing/.test(parts[own[t][0]].material.name)
          const pt = (f: number, y: number): V3 => [0, 1, 2].map((q) => a[q] + (d[q] * f) / S + m[q] * y) as V3
          sides.push({ size: (L * (k - j) * g) / S, to: glass ? run[j][1] : own[t][0], q: [pt(j, -g), pt(k, -g), pt(k, 0), pt(j, 0)] })
        }
        j = k
      }
    }
  }
  sides.sort((x, y) => y.size - x.size)
  const add = sides.slice(0, Math.max(0, Math.floor(room / 2)))
  // A side level with another colour facing the same way would flicker with it: it takes that colour, or stays away where there are two.
  const dot = (p: number[], q: number[]) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2]
  const color: number[] = [], out: number[][] = [], span: number[][][] = [] // colour -1: it stays away
  add.forEach(({ q, to }, i) => {
    const e = [0, 1, 2].map((k) => q[1][k] - q[0][k]), f = [0, 1, 2].map((k) => q[3][k] - q[0][k])
    const c = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...c)
    const w = c.map((x) => x / (l || 1)), S = Math.max(2, Math.min(60, Math.ceil(Math.hypot(...e) / 0.1))), met = new Set<number>()
    out.push(w)
    span.push([0, 1, 2].map((k) => [Math.min(...q.map((v) => v[k])) - 0.01, Math.max(...q.map((v) => v[k])) + 0.01]))
    if (l < 1e-6) { color.push(-1); return }
    for (let j = 0; j < S; j++) for (const y of [0.1, 0.5, 0.9]) {
      const o = [0, 1, 2].map((k) => q[0][k] + (e[k] * (j + 0.5)) / S + f[k] * y - w[k] * 0.04)
      for (let s = 0, g = 0; g < 8; g++) {
        const d = ray(o.map((x, k) => x + w[k] * s), w, 1e-6, 0.08 - s, false)
        if (d >= 0.08 - s) break
        s += d
        const h = hit()
        if (N[h * 3] * w[0] + N[h * 3 + 1] * w[1] + N[h * 3 + 2] * w[2] > 0.95) met.add(own[h][0])
      }
    }
    let col = met.size > 1 ? -1 : met.size ? [...met][0] : to
    // the same against the sides before it
    for (let j = 0; j < i && col >= 0; j++) {
      if (color[j] < 0 || color[j] === col || dot(w, out[j]) < 0.95 || Math.abs(dot(w, q[0]) - dot(w, add[j].q[0])) > 0.036) continue
      if ([0, 1, 2].every((k) => span[i][k][0] < span[j][k][1] && span[j][k][0] < span[i][k][1])) { col = met.size ? -1 : color[j]; break }
    }
    color.push(col)
  })
  let added = 0
  add.forEach(({ q }, i) => { if (color[i] >= 0) { parts[color[i]].part.quad(q[0], q[1], q[2], q[3]); added += 2 } })
  return added
}

/** What a file's budget still allows. */
export type Room = { tris: number; bytes: number }

/** Closes loose sides, then open backs, as far as the budget allows: the last step of a build. */
export function closeUp(parts: Layers, room: Room = { tris: Infinity, bytes: Infinity }): number {
  // a side's triangle takes up to 64 bytes, a back's 84
  const s = closeSides(parts, Math.min(room.tris * 0.6, (room.bytes * 0.6) / 64))
  return s + closeBacks(parts, Math.floor(Math.min(room.tris - s, (room.bytes - s * 64) / 84)))
}

/** Closes backs that are open over at least `min` m², the largest first and at most `room` triangles. Returns how many it added. */
export function closeBacks(parts: Layers, room = Infinity, min = 0.004): number {
  const { N, A, own, ds, n, P, z0, ray, hit: last } = trace(parts)
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const per = Math.max(0.01, A.reduce((a, b) => a + b, 0) / 500000), open: { size: number; to: number; n: number[]; v: number[][] }[] = []
  // One triangle, or a piece of it: where its back lies on two colours it is halved until each piece lies on one.
  const look = (t: number, V: number[][], area: number, depth: number) => {
    const m = [-N[t * 3], -N[t * 3 + 1], -N[t * 3 + 2]], h = Math.abs(m[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
    const a = [m[1] * h[2] - m[2] * h[1], m[2] * h[0] - m[0] * h[2], m[0] * h[1] - m[1] * h[0]], al = Math.hypot(...a)
    for (let k = 0; k < 3; k++) a[k] /= al
    const b = [m[1] * a[2] - m[2] * a[1], m[2] * a[0] - m[0] * a[2], m[0] * a[1] - m[1] * a[0]]
    const k = Math.max(12, Math.ceil(area / per))
    let seen = 0
    const near = parts.map(() => 0)
    for (let i = 0; i < k; i++) {
      let u = rnd(), v = rnd()
      if (u + v > 1) { u = 1 - u; v = 1 - v }
      const o = [0, 1, 2].map((q) => V[0][q] + u * (V[1][q] - V[0][q]) + v * (V[2][q] - V[0][q]))
      if (o[2] < z0 + 0.15) continue
      // Another colour facing the same way within 4 cm would flicker with the new face, so that takes the same colour. Where two lie there, the triangle is split.
      for (let s = -0.04, g = 0; g < 6; g++) {
        const l = ray(o.map((x, q) => x + m[q] * s), m, 1e-6, 0.04 - s, false, t)
        if (l >= 0.04 - s) break
        s += l
        if (N[last() * 3] * m[0] + N[last() * 3 + 1] * m[1] + N[last() * 3 + 2] * m[2] > 0.9) near[own[last()][0]]++
      }
      const o3 = [o[0] - m[0] * 0.003, o[1] - m[1] * 0.003, o[2] - m[2] * 0.003] // just in front, so a front laid on this back counts as covering it
      for (let j = 0; j < 13; j++) {
        const th = j === 0 ? 0 : j < 7 ? 0.6 : 1.1, ph = j * 1.0472 + (j > 6 ? 0.5 : 0) + i * 0.7, s = Math.sin(th), w = Math.cos(th)
        const d = [0, 1, 2].map((q) => m[q] * w + s * (a[q] * Math.cos(ph) + b[q] * Math.sin(ph)))
        const down = d[2] < -1e-3 ? (z0 - o[2]) / d[2] : 1e6
        if (down < 1 || ray(o, d, 2e-4, down, true) < down || ray(o3, d, 1e-5, 0.02, true, t, true) < 0.02) continue
        if (down < 1e6 && ray([o[0] + d[0] * down, o[1] + d[1] * down, z0 + 0.01], [0.01, 0.013, 1], 1e-3, 1e6, true) < 1e6) continue
        seen++
        break
      }
    }
    const size = (seen * area) / k, cols = near.filter((x) => x).length
    if (size < min / 2 || (size < min && !depth)) return
    if (cols > 1) {
      const len = [0, 1, 2].map((q) => Math.hypot(...[0, 1, 2].map((r) => V[(q + 1) % 3][r] - V[q][r]))), q = len.indexOf(Math.max(...len))
      if (depth > 9 || len[q] < 0.15) { open.push({ size, to: near.indexOf(Math.max(...near)), n: m, v: V }); return } // too small to flicker visibly
      const a = V[q], b = V[(q + 1) % 3], c = V[(q + 2) % 3], h = a.map((x, r) => (x + b[r]) / 2)
      look(t, [a, h, c], area / 2, depth + 1)
      look(t, [h, b, c], area / 2, depth + 1)
      return
    }
    open.push({ size, to: cols ? near.indexOf(Math.max(...near)) : own[t][0], n: m, v: V })
  }
  for (let t = 0; t < n; t++) if (!ds[t]) look(t, [0, 3, 6].map((q) => [P[t * 9 + q], P[t * 9 + q + 1], P[t * 9 + q + 2]]), A[t], 0)
  open.sort((x, y) => y.size - x.size)
  const take = open.slice(0, Math.max(0, room))
  // two of them level with each other take one colour
  const span = take.map(({ v }) => [0, 1, 2].map((k) => [Math.min(v[0][k], v[1][k], v[2][k]) - 0.01, Math.max(v[0][k], v[1][k], v[2][k]) + 0.01]))
  take.forEach((x, i) => {
    for (let j = 0; j < i; j++) {
      const y = take[j], d = (p: number[], q: number[]) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2]
      if (y.to !== x.to && d(x.n, y.n) > 0.99 && Math.abs(d(x.n, x.v[0]) - d(x.n, y.v[0])) < 0.036 && [0, 1, 2].every((k) => span[i][k][0] < span[j][k][1] && span[j][k][0] < span[i][k][1])) { x.to = y.to; break }
    }
  })
  for (const { to, n: m, v } of take) parts[to].part.tri(v[0] as V3, v[2] as V3, v[1] as V3, undefined, undefined, undefined, [m, m, m] as V3[])
  return take.length
}

/** The room in a file of `tris` triangles and `bytes` bytes. */
export const roomFor = (tris: number, maxTris: number, bytes: number, maxBytes: number): Room => ({ tris: maxTris - tris, bytes: maxBytes - bytes - 1500 })

/** The parts with their sides and backs closed, for generators whose writer is shared with other cities. */
export function closed<T extends { part: Part; material: MaterialSpec }>(parts: T[], maxBytes: number): T[] {
  const used = parts.filter((p) => p.part.triangles > 0)
  closeUp(used, roomFor(0, Infinity, writeGlb('size', used).length, maxBytes))
  return parts
}
