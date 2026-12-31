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

/** Whether something lies on a ray between `min` and `max`. Rays of one `slot` run alike, so each first tries what stopped the last ones. */
export type Blocked = (ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, min: number, max: number, skip: number, slot: number, away?: boolean) => boolean

/**
 * The yes or no question for many rays, over the triangles in `P` (nine numbers each). Much faster than looking for
 * the nearest hit: the tree is split by surface area, and most rays end at the triangle that stopped the one before.
 * `eps` is how far past its edge a triangle still counts.
 */
export function blocker(P: Float64Array, eps = 1e-6, slots = 64): Blocked {
  const n = P.length / 9, ord = Int32Array.from({ length: n }, (_, i) => i), box: number[] = [], kid: number[] = []
  const lo = new Float64Array(n * 3), hi = new Float64Array(n * 3), E = new Float64Array(n * 9) // a corner and two edges
  for (let t = 0; t < n; t++) for (let k = 0; k < 3; k++) {
    const a = P[t * 9 + k], b = P[t * 9 + 3 + k], c = P[t * 9 + 6 + k]
    lo[t * 3 + k] = Math.min(a, b, c); hi[t * 3 + k] = Math.max(a, b, c)
    E[t * 9 + k] = a; E[t * 9 + 3 + k] = b - a; E[t * 9 + 6 + k] = c - a
  }
  const BINS = 16, cen = (t: number, k: number) => lo[t * 3 + k] + hi[t * 3 + k]
  const grow = (b: number[], t: number) => { for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], lo[t * 3 + k]); b[k + 3] = Math.max(b[k + 3], hi[t * 3 + k]) } }
  const none = () => [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], side = (b: number[]) => { const x = b[3] - b[0], y = b[4] - b[1], z = b[5] - b[2]; return x < 0 ? 0 : x * y + y * z + z * x }
  const make = (a: number, b: number, depth: number): number => {
    const id = kid.length / 3, all = none()
    for (let i = a; i < b; i++) grow(all, ord[i])
    kid.push(-1, a, b)
    for (let k = 0; k < 6; k++) box.push(all[k] + (k < 3 ? -1e-6 : 1e-6))
    if (b - a <= 2) return id
    let best = Infinity, ax = -1, cut = 0, c0 = 0, wide = 1
    if (depth < 48) for (let k = 0; k < 3; k++) {
      let l = Infinity, h = -Infinity
      for (let i = a; i < b; i++) { const c = cen(ord[i], k); l = Math.min(l, c); h = Math.max(h, c) }
      if (h - l < 1e-9) continue
      const bb = Array.from({ length: BINS }, none), cnt = new Array<number>(BINS).fill(0), w = BINS / (h - l), right = new Array<number>(BINS).fill(0)
      for (let i = a; i < b; i++) { const q = Math.min(BINS - 1, Math.floor((cen(ord[i], k) - l) * w)); cnt[q]++; grow(bb[q], ord[i]) }
      const join = (x: number[], y: number[]) => { for (let q = 0; q < 3; q++) { x[q] = Math.min(x[q], y[q]); x[q + 3] = Math.max(x[q + 3], y[q + 3]) } }
      let acc = none(), m = 0
      for (let q = BINS - 1; q > 0; q--) { join(acc, bb[q]); m += cnt[q]; right[q] = side(acc) * m }
      acc = none(); m = 0
      for (let q = 1; q < BINS; q++) {
        join(acc, bb[q - 1]); m += cnt[q - 1]
        const cost = side(acc) * m + right[q]
        if (m && m < b - a && cost < best) { best = cost; ax = k; cut = q; c0 = l; wide = w }
      }
    }
    let m = a
    if (ax >= 0) {
      for (let i = a; i < b; i++) if (Math.min(BINS - 1, Math.floor((cen(ord[i], ax) - c0) * wide)) < cut) { const x = ord[i]; ord[i] = ord[m]; ord[m++] = x }
    } else if (b - a <= 8) return id
    else m = (a + b) >> 1
    const l = make(a, m, depth + 1), r = make(m, b, depth + 1)
    kid[id * 3] = l; kid[id * 3 + 1] = r
    return id
  }
  if (n) make(0, n, 0)
  const B = Float64Array.from(box), K = Int32Array.from(kid), st = new Int32Array(256), memo = new Int32Array(slots * 2).fill(-1)
  const meets = (t: number, ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, min: number, max: number, away: boolean) => {
    const c = t * 9, ax = E[c + 3], ay = E[c + 4], az = E[c + 5], bx = E[c + 6], by = E[c + 7], bz = E[c + 8]
    const px = dy * bz - dz * by, py = dz * bx - dx * bz, pz = dx * by - dy * bx, det = ax * px + ay * py + az * pz
    if (Math.abs(det) < 1e-12 || (away && det > 0)) return false
    const tx = ox - E[c], ty = oy - E[c + 1], tz = oz - E[c + 2], u = (tx * px + ty * py + tz * pz) / det
    if (u < -eps || u > 1 + eps) return false
    const qx = ty * az - tz * ay, qy = tz * ax - tx * az, qz = tx * ay - ty * ax, v = (dx * qx + dy * qy + dz * qz) / det
    if (v < -eps || u + v > 1 + eps) return false
    const r = (bx * qx + by * qy + bz * qz) / det
    return r > min && r < max
  }
  return (ox, oy, oz, dx, dy, dz, min, max, skip, slot, away = false) => {
    const s = slot * 2, m0 = memo[s], m1 = memo[s + 1]
    if (m0 >= 0 && m0 !== skip && meets(m0, ox, oy, oz, dx, dy, dz, min, max, away)) return true
    if (m1 >= 0 && m1 !== skip && meets(m1, ox, oy, oz, dx, dy, dz, min, max, away)) { memo[s] = m1; memo[s + 1] = m0; return true }
    if (!n) return false
    const i0 = 1 / (dx || 1e-12), i1 = 1 / (dy || 1e-12), i2 = 1 / (dz || 1e-12)
    let sp = 0; st[sp++] = 0
    while (sp) {
      const q = st[--sp], b = q * 6
      let a = (B[b] - ox) * i0, z = (B[b + 3] - ox) * i0, near = a < z ? a : z, far = a < z ? z : a
      a = (B[b + 1] - oy) * i1; z = (B[b + 4] - oy) * i1
      if (a > z) { const x = a; a = z; z = x }
      if (a > near) near = a
      if (z < far) far = z
      a = (B[b + 2] - oz) * i2; z = (B[b + 5] - oz) * i2
      if (a > z) { const x = a; a = z; z = x }
      if (a > near) near = a
      if (z < far) far = z
      if ((near > min ? near : min) > (far < max ? far : max)) continue
      const k = q * 3
      if (K[k] >= 0) { st[sp++] = K[k]; st[sp++] = K[k + 1]; continue }
      for (let i = K[k + 1]; i < K[k + 2]; i++) {
        const t = ord[i]
        if (t !== skip && meets(t, ox, oy, oz, dx, dy, dz, min, max, away)) { memo[s] = t; memo[s + 1] = m0; return true }
      }
    }
    return false
  }
}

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
  const { N, A, own, ds, n, P, z0, ray, hit: last } = trace(parts), blocked = blocker(P, 1e-6, 40)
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
    const near = parts.map(() => 0), spots: number[][] = []
    for (let i = 0; i < k; i++) {
      let u = rnd(), v = rnd()
      if (u + v > 1) { u = 1 - u; v = 1 - v }
      const o = [0, 1, 2].map((q) => V[0][q] + u * (V[1][q] - V[0][q]) + v * (V[2][q] - V[0][q]))
      if (o[2] < z0 + 0.15) continue
      spots.push(o)
      const o3 = [o[0] - m[0] * 0.003, o[1] - m[1] * 0.003, o[2] - m[2] * 0.003] // just in front, so a front laid on this back counts as covering it
      for (let j = 0; j < 13; j++) {
        const th = j === 0 ? 0 : j < 7 ? 0.6 : 1.1, ph = j * 1.0472 + (j > 6 ? 0.5 : 0) + i * 0.7, s = Math.sin(th), w = Math.cos(th)
        const d = [0, 1, 2].map((q) => m[q] * w + s * (a[q] * Math.cos(ph) + b[q] * Math.sin(ph)))
        const down = d[2] < -1e-3 ? (z0 - o[2]) / d[2] : 1e6
        if (down < 1 || blocked(o[0], o[1], o[2], d[0], d[1], d[2], 2e-4, down, -1, j) || blocked(o3[0], o3[1], o3[2], d[0], d[1], d[2], 1e-5, 0.02, t, 13 + j, true)) continue
        if (down < 1e6 && blocked(o[0] + d[0] * down, o[1] + d[1] * down, z0 + 0.01, 0.01, 0.013, 1, 1e-3, 1e6, -1, 26 + j)) continue
        seen++
        break
      }
    }
    const size = (seen * area) / k
    if (size < min / 2 || (size < min && !depth)) return
    for (const o of spots) {
      // Another colour facing the same way within 4 cm would flicker with the new face, so that takes the same colour. Where two lie there, the triangle is split.
      for (let s = -0.04, g = 0; g < 6; g++) {
        const l = ray(o.map((x, q) => x + m[q] * s), m, 1e-6, 0.04 - s, false, t)
        if (l >= 0.04 - s) break
        s += l
        if (N[last() * 3] * m[0] + N[last() * 3 + 1] * m[1] + N[last() * 3 + 2] * m[2] > 0.9) near[own[last()][0]]++
      }
    }
    const cols = near.filter((x) => x).length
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
