/**
 * Layered sandstone from a measured surface, for dlr-big-thunder-mountain.ts.
 *
 * The rock is a solid, not a height field, so that strata can overhang: at each
 * level the plan of the measured rock is drawn in or out by a bed's profile (hard
 * pale beds stand proud, soft red ones wear back), fluted down its faces, and cut
 * by the tunnels. The solid is meshed by surface nets on a grid and simplified
 * with quadric errors (Garland and Heckbert, 1997) to a triangle count.
 */
import { inflateSync } from 'node:zlib'
import { cross, sub, type Part, type V3 } from './mesh'

/** A solid sampled at x0 + i * h and so on: negative inside, about in metres. */
export interface Solid { x0: number; y0: number; z0: number; h: number; hz: number; nx: number; ny: number; nz: number; d: Float32Array }
export interface Mesh { v: Float64Array; f: Int32Array }

/** Fills a solid from a function of place. */
export function sample(box: [number, number, number, number, number, number], h: number, hz: number, f: (x: number, y: number, z: number) => number): Solid {
  const [x0, y0, z0, x1, y1, z1] = box, nx = Math.ceil((x1 - x0) / h) + 1, ny = Math.ceil((y1 - y0) / h) + 1, nz = Math.ceil((z1 - z0) / hz) + 1
  const d = new Float32Array(nx * ny * nz)
  for (let k = 0, o = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++, o++) d[o] = f(x0 + i * h, y0 + j * h, z0 + k * hz)
  return { x0, y0, z0, h, hz, nx, ny, nz, d }
}

/** Naive surface nets: one vertex per cell the surface passes, one quad per grid edge it crosses, facing out. */
export function surfaceNets(s: Solid): Mesh {
  const { nx, ny, nz, d } = s, id = new Int32Array(nx * ny * nz).fill(-1), V: number[] = [], F: number[] = [], sx = 1, sy = nx, sz = nx * ny
  const C = [0, sx, sy, sx + sy, sz, sz + sx, sz + sy, sz + sx + sy], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]
  for (let k = 0; k + 1 < nz; k++) for (let j = 0; j + 1 < ny; j++) for (let i = 0; i + 1 < nx; i++) {
    const o = i + j * sy + k * sz
    let mask = 0
    for (let c = 0; c < 8; c++) if (d[o + C[c]] < 0) mask |= 1 << c
    if (!mask || mask === 255) continue
    let x = 0, y = 0, z = 0, n = 0
    for (const [a, b] of E) {
      if (((mask >> a) & 1) === ((mask >> b) & 1)) continue
      const p = d[o + C[a]], q = d[o + C[b]], t = p / (p - q), g = (w: number) => ((a >> w) & 1) * (1 - t) + ((b >> w) & 1) * t
      x += g(0); y += g(1); z += g(2); n++
    }
    id[o] = V.length / 3
    V.push(s.x0 + (i + x / n) * s.h, s.y0 + (j + y / n) * s.h, s.z0 + (k + z / n) * s.hz)
  }
  const quad = (a: number, b: number, c: number, e: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || e < 0) return
    if (flip) F.push(a, e, c, a, c, b); else F.push(a, b, c, a, c, e)
  }
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const o = i + j * sy + k * sz, a = d[o] < 0
    if (i + 1 < nx && j && k && a !== d[o + sx] < 0) quad(id[o - sy - sz], id[o - sz], id[o], id[o - sy], !a)
    if (j + 1 < ny && i && k && a !== d[o + sy] < 0) quad(id[o - sx - sz], id[o - sx], id[o], id[o - sz], !a)
    if (k + 1 < nz && i && j && a !== d[o + sz] < 0) quad(id[o - sx - sy], id[o - sy], id[o], id[o - sx], !a)
  }
  return { v: Float64Array.from(V), f: Int32Array.from(F) }
}

/** Keeps only the pieces of a mesh with more than `least` faces: no flying specks. */
export function dropSpecks(m: Mesh, least: number): Mesh {
  const p = Int32Array.from({ length: m.v.length / 3 }, (_, i) => i), root = (i: number) => { while (p[i] !== i) i = p[i] = p[p[i]]; return i }
  for (let t = 0; t < m.f.length; t += 3) { p[root(m.f[t])] = root(m.f[t + 1]); p[root(m.f[t + 1])] = root(m.f[t + 2]) }
  const n = new Int32Array(p.length)
  for (let t = 0; t < m.f.length; t += 3) n[root(m.f[t])]++
  const f: number[] = []
  for (let t = 0; t < m.f.length; t += 3) if (n[root(m.f[t])] > least) f.push(m.f[t], m.f[t + 1], m.f[t + 2])
  return { v: m.v, f: Int32Array.from(f) }
}

/** Simplifies to about `target` faces by collapsing edges in order of quadric error; `weight` scales the error at a place, so what matters keeps its shape. `outward` gives the solid's own outside at a place: no face may come to look inwards. */
export function simplify(m: Mesh, target: number, weight: (p: V3) => number = () => 1, outward?: (x: number, y: number, z: number) => V3): Mesh {
  const n = m.v.length / 3, V = m.v.slice(), F = m.f.slice(), Q = new Float64Array(n * 10), stamp = new Int32Array(n), alive = new Uint8Array(F.length / 3).fill(1)
  const at: number[][] = Array.from({ length: n }, () => [])
  const normal = (a: number, b: number, c: number, move = -1, x = 0, y = 0, z = 0): [number, number, number, number] => {
    const g = (i: number, k: number) => (i === move ? (k === 0 ? x : k === 1 ? y : z) : V[i * 3 + k])
    const ux = g(b, 0) - g(a, 0), uy = g(b, 1) - g(a, 1), uz = g(b, 2) - g(a, 2), wx = g(c, 0) - g(a, 0), wy = g(c, 1) - g(a, 1), wz = g(c, 2) - g(a, 2)
    const p = uy * wz - uz * wy, q = uz * wx - ux * wz, r = ux * wy - uy * wx, l = Math.hypot(p, q, r) || 1e-12
    return [p / l, q / l, r / l, l]
  }
  for (let t = 0; t < F.length / 3; t++) {
    const a = F[t * 3], b = F[t * 3 + 1], c = F[t * 3 + 2], [p, q, r, l] = normal(a, b, c), w = -(p * V[a * 3] + q * V[a * 3 + 1] + r * V[a * 3 + 2])
    for (const i of [a, b, c]) {
      at[i].push(t)
      const k = l * weight([V[i * 3], V[i * 3 + 1], V[i * 3 + 2]]), o = i * 10
      Q[o] += k * p * p; Q[o + 1] += k * p * q; Q[o + 2] += k * p * r; Q[o + 3] += k * p * w; Q[o + 4] += k * q * q
      Q[o + 5] += k * q * r; Q[o + 6] += k * q * w; Q[o + 7] += k * r * r; Q[o + 8] += k * r * w; Q[o + 9] += k * w * w
    }
  }
  // An open edge holds its place: a plane through it, square to its face, counts as well.
  const once = new Map<string, [number, number, number]>()
  for (let t = 0; t < F.length / 3; t++) for (let k = 0; k < 3; k++) { const a = F[t * 3 + k], b = F[t * 3 + ((k + 1) % 3)]; if (!once.delete(`${b},${a}`)) once.set(`${a},${b}`, [a, b, t]) }
  for (const [a, b, t] of once.values()) {
    const [p, q, r] = normal(F[t * 3], F[t * 3 + 1], F[t * 3 + 2]), e = [0, 1, 2].map((k) => V[b * 3 + k] - V[a * 3 + k]), l = Math.hypot(...e) || 1e-9
    const g = [(e[1] * r - e[2] * q) / l, (e[2] * p - e[0] * r) / l, (e[0] * q - e[1] * p) / l], w = -(g[0] * V[a * 3] + g[1] * V[a * 3 + 1] + g[2] * V[a * 3 + 2]), k = 6 * l * l
    for (const i of [a, b]) { const o = i * 10; [g[0] * g[0], g[0] * g[1], g[0] * g[2], g[0] * w, g[1] * g[1], g[1] * g[2], g[1] * w, g[2] * g[2], g[2] * w, w * w].forEach((v, j) => { Q[o + j] += k * v }) }
  }
  const err = (o: Float64Array, x: number, y: number, z: number) => o[0] * x * x + 2 * o[1] * x * y + 2 * o[2] * x * z + 2 * o[3] * x + o[4] * y * y + 2 * o[5] * y * z + 2 * o[6] * y + o[7] * z * z + 2 * o[8] * z + o[9]
  type Edge = { a: number; b: number; e: number; x: number; y: number; z: number; sa: number; sb: number }
  const heap: Edge[] = [], up = (i: number) => { const v = heap[i]; while (i) { const p = (i - 1) >> 1; if (heap[p].e <= v.e) break; heap[i] = heap[p]; i = p } heap[i] = v }
  const pop = () => {
    const top = heap[0], v = heap.pop()!, l = heap.length
    if (l) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= l) break; if (c + 1 < l && heap[c + 1].e < heap[c].e) c++; if (heap[c].e >= v.e) break; heap[i] = heap[c]; i = c } heap[i] = v }
    return top
  }
  const q = new Float64Array(10)
  const push = (a: number, b: number) => {
    for (let k = 0; k < 10; k++) q[k] = Q[a * 10 + k] + Q[b * 10 + k]
    const A = [V[a * 3], V[a * 3 + 1], V[a * 3 + 2]], B = [V[b * 3], V[b * 3 + 1], V[b * 3 + 2]], M = [0, 1, 2].map((k) => (A[k] + B[k]) / 2)
    const tries = [A, B, M], det = q[0] * (q[4] * q[7] - q[5] * q[5]) - q[1] * (q[1] * q[7] - q[5] * q[2]) + q[2] * (q[1] * q[5] - q[4] * q[2])
    if (Math.abs(det) > 1e-7) {
      const x = -(q[3] * (q[4] * q[7] - q[5] * q[5]) - q[1] * (q[6] * q[7] - q[5] * q[8]) + q[2] * (q[6] * q[5] - q[4] * q[8])) / det
      const y = -(q[0] * (q[6] * q[7] - q[8] * q[5]) - q[3] * (q[1] * q[7] - q[5] * q[2]) + q[2] * (q[1] * q[8] - q[6] * q[2])) / det
      const z = -(q[0] * (q[4] * q[8] - q[5] * q[6]) - q[1] * (q[1] * q[8] - q[6] * q[2]) + q[3] * (q[1] * q[5] - q[4] * q[2])) / det
      if (Math.hypot(x - M[0], y - M[1], z - M[2]) < 1.5 * Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2])) tries.push([x, y, z])
    }
    let best = tries[0], e = Infinity
    for (const p of tries) { const k = err(q, p[0], p[1], p[2]); if (k < e) { e = k; best = p } }
    // A breath of length keeps flat ground from being collapsed in a random order.
    heap.push({ a, b, e: Math.max(0, e) + 1e-6 * Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]), x: best[0], y: best[1], z: best[2], sa: stamp[a], sb: stamp[b] }); up(heap.length - 1)
  }
  let left = F.length / 3
  // How far a face may turn at one step and lean inwards at all: strict first, looser only if the target is not reached.
  for (const [turn, lean] of [[0.25, 0.05], [0.15, -0.1], [0.1, -0.2]]) {
  heap.length = 0
  for (let t = 0; t < F.length; t += 3) if (alive[t / 3]) for (let k = 0; k < 3; k++) { const a = F[t + k], b = F[t + ((k + 1) % 3)]; if (a < b) push(a, b) }
  while (left > target && heap.length) {
    const c = pop(), at0 = c
    if (stamp[c.a] !== c.sa || stamp[c.b] !== c.sb) continue
    // Neighbours the two ends share must be the edge's own two: otherwise the surface would pinch.
    const ring = (i: number) => { const s = new Set<number>(); for (const t of at[i]) if (alive[t]) for (let k = 0; k < 3; k++) if (F[t * 3 + k] !== i) s.add(F[t * 3 + k]); return s }
    const ra = ring(c.a), rb = ring(c.b)
    let shared = 0
    for (const i of ra) if (rb.has(i)) shared++
    if (shared > 2) continue
    // No face may turn over.
    let bad = false
    for (const i of [c.a, c.b]) for (const t of at[i]) {
      if (!alive[t] || bad) continue
      const [a, b, d] = [F[t * 3], F[t * 3 + 1], F[t * 3 + 2]], other = i === c.a ? c.b : c.a
      if (a === other || b === other || d === other) continue
      const u = normal(a, b, d), w = normal(a, b, d, i, c.x, c.y, c.z)
      if (u[0] * w[0] + u[1] * w[1] + u[2] * w[2] < turn || w[3] < 1e-5) bad = true
      else if (outward) {
        const c = [0, 1, 2].map((k) => { const q = [at0.x, at0.y, at0.z][k]; return ([a, b, d].reduce((s, j) => s + (j === i ? q : V[j * 3 + k]), 0)) / 3 }), g = outward(c[0], c[1], c[2])
        if (g[0] * w[0] + g[1] * w[1] + g[2] * w[2] < lean) bad = true
      }
    }
    if (bad) continue
    V[c.a * 3] = c.x; V[c.a * 3 + 1] = c.y; V[c.a * 3 + 2] = c.z
    for (let k = 0; k < 10; k++) Q[c.a * 10 + k] += Q[c.b * 10 + k]
    for (const t of at[c.b]) {
      if (!alive[t]) continue
      const k = [0, 1, 2].find((j) => F[t * 3 + j] === c.b)!
      if ([0, 1, 2].some((j) => F[t * 3 + j] === c.a)) { alive[t] = 0; left-- } else { F[t * 3 + k] = c.a; at[c.a].push(t) }
    }
    at[c.a] = at[c.a].filter((t) => alive[t]); at[c.b] = []; stamp[c.a]++; stamp[c.b]++
    for (const i of ring(c.a)) push(c.a, i)
  }
  }
  const f: number[] = []
  for (let t = 0; t < alive.length; t++) if (alive[t]) f.push(F[t * 3], F[t * 3 + 1], F[t * 3 + 2])
  return { v: V, f: Int32Array.from(f) }
}

/** Squared distance to the nearest set cell along one line (Felzenszwalb and Huttenlocher). */
function line(f: Float64Array, n: number, d: Float64Array, v: Int32Array, z: Float64Array) {
  let k = 0
  v[0] = 0; z[0] = -1e20; z[1] = 1e20
  for (let q = 1; q < n; q++) {
    let s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * q - 2 * v[k])
    while (s <= z[k]) { k--; s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * q - 2 * v[k]) }
    k++; v[k] = q; z[k] = s; z[k + 1] = 1e20
  }
  for (let q = 0, j = 0; q < n; q++) { while (z[j + 1] < q) j++; d[q] = (q - v[j]) ** 2 + f[v[j]] }
}
/** Distance in cells to the nearest cell where `set` is 1, capped. */
function edt(set: Uint8Array, nx: number, ny: number): Float32Array {
  const m = Math.max(nx, ny), f = new Float64Array(m), d = new Float64Array(m), v = new Int32Array(m), z = new Float64Array(m + 1), g = new Float64Array(nx * ny)
  for (let i = 0; i < nx; i++) { for (let j = 0; j < ny; j++) f[j] = set[j * nx + i] ? 0 : 1e6; line(f, ny, d, v, z); for (let j = 0; j < ny; j++) g[j * nx + i] = d[j] }
  const out = new Float32Array(nx * ny)
  for (let j = 0; j < ny; j++) { for (let i = 0; i < nx; i++) f[i] = g[j * nx + i]; line(f, nx, d, v, z); for (let i = 0; i < nx; i++) out[j * nx + i] = Math.min(40, Math.sqrt(d[i])) }
  return out
}

/** The measured rock surface: bytes, deflated, rows south to north; 0 is no rock, else base + byte * q metres. */
export interface Relief { x0: number; y0: number; step: number; nx: number; ny: number; base: number; q: number; b64: string }
/** One bed of the rock: how thick it is, how far it stands out of the face (or back), and which colour it has. */
export type Bed = [thick: number, out: number, tone: 0 | 1 | 2]

const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s) }
export function noise(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v)
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b
}
/** Which column of a jittered pack a place is in (a number from 0 to 1), and how near it is to the seam with the next: 0 on the seam, about 0.5 in the heart. */
function seam(x: number, y: number): [number, number] {
  const i = Math.floor(x), j = Math.floor(y)
  let a = 9, b = 9, id = 0
  for (let p = i - 1; p <= i + 1; p++) for (let q = j - 1; q <= j + 1; q++) {
    const d = Math.hypot(p + 0.15 + 0.7 * hash(p, q) - x, q + 0.15 + 0.7 * hash(q + 57, p) - y)
    if (d < a) { b = a; a = d; id = hash(q * 1.7, p * 2.3) } else if (d < b) b = d
  }
  return [b - a, id]
}
const ease = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t) }

export interface RockOptions {
  /** Grid step in plan and height, m. */
  h: number; hz: number
  /** Beds from the bottom up, repeated; how strongly they and the seams between columns are cut. */
  beds: Bed[]; strength: number
  /** Size of the columns, m, on the peaks and on the broad lower rock, and how deep the seams go. */
  column: number; block: number; cut: number
  /** How tall a column's own knobs are, m, and how far they swell and pinch. */
  knob: number; swell: number
  /** Heights (model metres) between which the rock turns from blocks to columns. */
  rise: [number, number]
  /** The height the rock is cut off at and runs straight down from: under the ground beside it, m. */
  foot: number
  /** The highest rock, m. */
  top: number
  faces: number
  /** Passes of smoothing before the solid is meshed. */
  smooth?: number
  /** Removes the trains' way: the signed distance to it, negative inside. */
  bore: (x: number, y: number, z: number) => number
  /** Columns to grow together with the rock. */
  columns?: (x: number, y: number, z: number) => number
  weight?: (p: V3) => number
}

/** The beds' tilt: a place's height in the pile of beds. */
const slope = (x: number, y: number, z: number) => z + 1.4 * (noise(x / 13 + 3, y / 13) - 0.5)
export function bedAt(beds: Bed[], x: number, y: number, z: number): { out: number; tone: 0 | 1 | 2 } {
  const all = beds.reduce((s, b) => s + b[0], 0)
  let t = ((slope(x, y, z) % all) + all) % all, i = 0
  while (t > beds[i][0]) t -= beds[i++][0]
  // A bed bellies out in its middle and is pinched where it meets the next.
  const b = beds[i], n = beds[(i + 1) % beds.length], p = beds[(i + beds.length - 1) % beds.length], u = t / b[0], e = 0.28
  const out = u < e ? p[1] + (b[1] - p[1]) * (0.5 + 0.5 * ease(u / e)) : u > 1 - e ? b[1] + (n[1] - b[1]) * 0.5 * ease((u - 1 + e) / e) : b[1]
  return { out: out + 0.16 * Math.sin(Math.PI * u), tone: b[2] }
}

/** The seams of the columns and of the blocks at a place, then which column and which block. They wander a little, so no seam is a straight line. */
function packs(o: RockOptions, x: number, y: number): [number, number, number, number] {
  const w = 0.9 * noise(x / 4, y / 4), a = seam((x + w) / o.column, (y - w) / o.column), b = seam((x + w) / o.block + 7, (y + w) / o.block)
  return [a[0], b[0], a[1], b[1]]
}
/** How far the rock is worn back at a place: the cleft between two columns, and the pinch between two knobs of one. */
function carve(o: RockOptions, z: number, high: number, cleft: number, id: number) {
  const size = o.knob * (0.75 + 0.7 * id) * (1.5 - 0.5 * high), u = (z / size + id * 7.3) % 1, belly = Math.sqrt(Math.max(0, Math.sin(Math.PI * u))) - 0.72
  return o.cut * (1 - ease(cleft / 0.4)) - o.swell * belly * (0.6 + 0.4 * high) - 0.25 * (id - 0.5)
}
/** The same for one place, to colour the clefts. */
export function worn(o: RockOptions, x: number, y: number, z: number) {
  const high = ease((z - o.rise[0]) / (o.rise[1] - o.rise[0])), p = packs(o, x, y)
  return carve(o, z, high, p[0] * high + p[1] * (1 - high), high > 0.5 ? p[2] : p[3])
}

/** The relief's heights above the datum, -99 where there is no rock. */
export function heights(R: Relief, datum: number): Float32Array {
  const raw = inflateSync(Buffer.from(R.b64, 'base64'))
  return Float32Array.from(raw, (v) => (v ? R.base + v * R.q - datum : -99))
}

/** A column of rock: where it stands, its measured top, how far down it shows, its girth at the top and a number of its own. */
export interface Column { x: number; y: number; top: number; foot: number; r: number; id: number }
/**
 * Packs columns over all rock higher than `above`: the highest measured point
 * left gets the next one, `gap` from its neighbours, until all of it is covered.
 * Under them the relief is lowered, in place, by about `sink`, so that they stand out of it.
 */
export function pack(R: Relief, H: Float32Array, above: number, gap: number, sink: number): Column[] {
  const { nx, ny, step } = R, order = Array.from(H.keys()).filter((i) => H[i] > above).sort((a, b) => H[b] - H[a] || a - b), out: Column[] = []
  const at = (i: number): [number, number] => [R.x0 + (i % nx) * step, R.y0 + Math.floor(i / nx) * step]
  const near = (g: Float32Array, i: number, r: number) => {
    const k = Math.ceil(r / step), v: number[] = [], cx = i % nx, cy = Math.floor(i / nx)
    for (let q = -k; q <= k; q++) for (let p = -k; p <= k; p++) if (Math.hypot(p, q) * step <= r && cx + p >= 0 && cx + p < nx && cy + q >= 0 && cy + q < ny) v.push(g[(cy + q) * nx + cx + p])
    return v
  }
  for (const i of order) {
    const [x, y] = at(i)
    if (out.some((c) => Math.hypot(c.x - x, c.y - y) < gap)) continue
    const id = hash(x * 3.1, y * 5.7), around = near(H, i, gap * 1.25).filter((h) => h > -9)
    out.push({ x, y, top: H[i], foot: Math.max(0.5, Math.min(...around) - 0.9), r: gap * (0.56 + 0.12 * id), id })
  }
  const low = H.slice()
  for (const i of order) low[i] = Math.max(0.5, Math.min(H[i], Math.min(...near(H, i, gap * 0.55).filter((h) => h > -9)) - sink))
  H.set(low)
  return out
}

export interface ColumnStyle {
  /** A knob's usual height, m, and the ledges' feet and thicknesses. */
  knob: number; ledges: [number, number][]
  /** How much broader a column gets for each metre down, and at most. */
  spread: [number, number]
}
interface Joint { z0: number; z1: number; tone: 0 | 2; out: number }
/** A column's knobs from the top down: a cap (pale, and broader on some), the ledges that run through all columns at one height, and between them knobs of its own. */
function joints(c: Column, o: ColumnStyle): Joint[] {
  const rnd = (k: number) => hash(c.id * 91.7 + k * 1.31, c.id * 17.9 - k * 2.17), out: Joint[] = [], hat = rnd(5) > 0.55
  let z = c.top
  const add = (z0: number, tone: 0 | 2, w: number) => { out.push({ z0, z1: z, tone, out: w }); z = z0 }
  add(z - (hat ? 0.8 : 1.3) - 0.7 * rnd(1), hat || c.top > Math.max(...o.ledges.map(([q]) => q)) + 2 ? 2 : 0, hat ? 1.12 + 0.16 * rnd(2) : 0.92)
  const ledge = o.ledges.map(([q, h]) => [q + 1.2 * (noise(c.x / 6, c.y / 6) - 0.5), h]).filter(([q, h]) => q + h < z - 0.5 && q > c.foot).sort((p, q) => q[0] - p[0])
  for (let k = 6; z > c.foot && k < 60; k++) {
    const next = ledge.find(([q]) => q < z - 0.1), h = o.knob * (0.5 + 1.1 * rnd(k))
    if (next && z - (next[0] + next[1]) < 0.15) add(next[0], 2, 1.14 + 0.1 * rnd(k))
    else if (next && z - h < next[0] + next[1] + 0.7) add(next[0] + next[1], 0, 0.95 + 0.14 * rnd(k))
    else add(z - h, 0, 0.93 + 0.2 * rnd(k))
  }
  return out
}
/** A column's girth at a height, over its girth at the top: it broadens downwards, bellies in each knob and is pinched at the joints. */
const girth = (c: Column, J: Joint[], z: number, [by, most]: [number, number]) => {
  const j = J.find((q) => z >= q.z0) ?? J[J.length - 1], u = Math.max(0, Math.min(1, (z - j.z0) / (j.z1 - j.z0)))
  return j.out * (0.74 + 0.28 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.02)), 0.45)) * Math.min(most, 0.84 + by * (c.top - z))
}
const lean = (c: Column, z: number): [number, number] => [c.x + 0.22 * Math.sin(z * 0.75 + c.id * 6) - 0.22 * Math.sin(c.top * 0.75 + c.id * 6), c.y + 0.22 * Math.cos(z * 0.6 + c.id * 9) - 0.22 * Math.cos(c.top * 0.6 + c.id * 9)]

/** The columns as one solid: their signed distance, and the tone and undercut of the one nearest to a place. */
export function columnField(C: Column[], o: ColumnStyle) {
  const J = C.map((c) => joints(c, o)), grid = new Map<string, number[]>(), S = 3
  C.forEach((c, i) => { for (let p = -1; p <= 1; p++) for (let q = -1; q <= 1; q++) { const k = `${Math.floor(c.x / S) + p},${Math.floor(c.y / S) + q}`; grid.set(k, [...(grid.get(k) ?? []), i]) } })
  const each = (x: number, y: number, z: number, f: (d: number, i: number) => void) => {
    for (const i of grid.get(`${Math.floor(x / S)},${Math.floor(y / S)}`) ?? []) {
      const c = C[i]
      if (z < c.foot - 0.6 || z > c.top + 1) continue
      const [cx, cy] = lean(c, z), dx = x - cx, dy = y - cy, a = Math.atan2(dy, dx), flute = 1 + 0.09 * Math.sin(3 * a + c.id * 40) + 0.06 * Math.sin(5 * a + c.id * 77)
      f(Math.max(Math.hypot(dx, dy) - c.r * girth(c, J[i], Math.min(z, c.top), o.spread) * flute, z - c.top + 0.25 * Math.sin(a + c.id * 50)), i)
    }
  }
  return {
    d: (x: number, y: number, z: number) => { let m = 9; each(x, y, z, (d) => { m = Math.min(m, d) }); return m },
    tone: (x: number, y: number, z: number): 0 | 1 | 2 | undefined => {
      let m = 0.8, t: 0 | 1 | 2 | undefined, second = 9
      each(x, y, z, (d, i) => { const j = J[i].find((q) => z >= q.z0) ?? J[i][J[i].length - 1], u = (z - j.z0) / (j.z1 - j.z0); if (d < m) { second = m; m = d; t = u < 0.16 && j.tone === 0 ? 1 : j.tone } else second = Math.min(second, d) })
      // Deep between two columns the rock is in shadow.
      return t !== undefined && t !== 2 && second - m < 0.16 ? 1 : t
    },
  }
}

/** Runs the mesh's open edge, which is its foot, straight down to y = 0, so that walls and not slopes go into the ground. */
function skirt(m: Mesh): Mesh {
  const V = Array.from(m.v), F = Array.from(m.f), open = new Map<string, [number, number]>(), foot = new Map<number, number>()
  for (let t = 0; t < m.f.length; t += 3) for (let k = 0; k < 3; k++) { const a = m.f[t + k], b = m.f[t + ((k + 1) % 3)]; if (!open.delete(`${b},${a}`)) open.set(`${a},${b}`, [a, b]) }
  const down = (i: number) => { let k = foot.get(i); if (k === undefined) { k = V.length / 3; V.push(V[i * 3], V[i * 3 + 1], 0); foot.set(i, k) } return k }
  for (const [a, b] of open.values()) F.push(b, a, down(a), b, down(a), down(b))
  return { v: Float64Array.from(V), f: Int32Array.from(F) }
}

export function rockMesh(R: Relief, H: Float32Array, o: RockOptions): Mesh {
  const top = o.top + 1.2, x1 = R.x0 + (R.nx - 1) * R.step, y1 = R.y0 + (R.ny - 1) * R.step
  const nx = Math.ceil((x1 - R.x0) / o.h) + 1, ny = Math.ceil((y1 - R.y0) / o.h) + 1, nz = Math.ceil((top + 1 - o.foot) / o.hz) + 1
  const S: Solid = { x0: R.x0, y0: R.y0, z0: o.foot - 1, h: o.h, hz: o.hz, nx, ny, nz, d: new Float32Array(nx * ny * nz) }
  const set = new Uint8Array(H.length), off = new Uint8Array(H.length), seams = new Float32Array(nx * ny * 4)
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = S.x0 + i * o.h, y = S.y0 + j * o.h
    seams.set(packs(o, x, y), (j * nx + i) * 4)
  }
  for (let k = 0; k < nz; k++) {
    // The rock is cut off flat at its foot, in the ground; `skirt` takes it on down.
    const z = S.z0 + k * o.hz
    for (let i = 0; i < H.length; i++) { set[i] = H[i] > z ? 1 : 0; off[i] = 1 - set[i] }
    const a = edt(set, R.nx, R.ny), b = edt(off, R.nx, R.ny), high = ease((z - o.rise[0]) / (o.rise[1] - o.rise[0]))
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = S.x0 + i * o.h, y = S.y0 + j * o.h, u = Math.min(R.nx - 1.001, (x - R.x0) / R.step), v = Math.min(R.ny - 1.001, (y - R.y0) / R.step), p = Math.floor(u), q = Math.floor(v), s = u - p, t = v - q, c = q * R.nx + p
      const mix = (g: Float32Array) => (g[c] * (1 - s) + g[c + 1] * s) * (1 - t) + (g[c + R.nx] * (1 - s) + g[c + R.nx + 1] * s) * t
      const far = mix(a), deep = mix(b)
      let d = (far > 0 ? far - 0.5 * Math.min(1, far) : 0) * R.step - (deep > 0 ? deep - 0.5 * Math.min(1, deep) : 0) * R.step
      if (Math.abs(d) < 3) {
        const c = (j * nx + i) * 4
        d += carve(o, z, high, seams[c] * high + seams[c + 1] * (1 - high), high > 0.5 ? seams[c + 2] : seams[c + 3]) - bedAt(o.beds, x, y, z).out * o.strength * (0.6 + 0.4 * high) - 0.16
      }
      S.d[i + j * nx + k * nx * ny] = Math.min(d, o.columns?.(x, y, z) ?? 9)
    }
  }
  // For a model of few faces the crinkles go first: a [1 2 1] filter along each axis. The trains' way is cut after that, sharp.
  for (let pass = 0; pass < (o.smooth ?? 0); pass++) for (const [step, n] of [[1, nx], [nx, ny], [nx * ny, nz]]) {
    const c = S.d.slice()
    for (let i = 0; i < c.length; i++) { const a = Math.floor(i / step) % n; if (a && a < n - 1) S.d[i] = (c[i - step] + 2 * c[i] + c[i + step]) / 4 }
  }
  for (let k = 0, i = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let e = 0; e < nx; e++, i++) { const z = S.z0 + k * o.hz; S.d[i] = Math.max(S.d[i], -o.bore(S.x0 + e * o.h, S.y0 + j * o.h, z), z < o.foot - 0.4 ? 1 : -9) }
  const m = dropSpecks(surfaceNets(S), 260), f: number[] = []
  // The lowest layer of vertices goes onto one level, and the flat underside, which stands in the ground, goes.
  const cut = S.z0 + (Math.ceil((o.foot - 0.4 - S.z0) / o.hz - 1e-9) - 1) * o.hz, low = cut + o.hz + 1e-6
  for (let i = 2; i < m.v.length; i += 3) if (m.v[i] < low) m.v[i] = cut
  for (let t = 0; t < m.f.length; t += 3) if (![0, 1, 2].every((k) => m.v[m.f[t + k] * 3 + 2] === cut)) f.push(m.f[t], m.f[t + 1], m.f[t + 2])
  // Which way is out: the slope of the distance field over about a cell and a half.
  const D = (x: number, y: number, z: number) => S.d[Math.max(0, Math.min(nx - 1, Math.round((x - S.x0) / o.h))) + Math.max(0, Math.min(ny - 1, Math.round((y - S.y0) / o.h))) * nx + Math.max(0, Math.min(nz - 1, Math.round((z - S.z0) / o.hz))) * nx * ny], e = 1.5 * o.h
  const outward = (x: number, y: number, z: number): V3 => { const g = [D(x + e, y, z) - D(x - e, y, z), D(x, y + e, z) - D(x, y - e, z), D(x, y, z + e) - D(x, y, z - e)], l = Math.hypot(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l] }
  return skirt(simplify({ v: m.v, f: Int32Array.from(f) }, o.faces, o.weight, outward))
}

/** Cuts a mesh along the levels where the bed's colour changes, so that a band has a clean edge; only above `from`. */
export function cutBands(m: Mesh, beds: Bed[], from: number): Mesh {
  const V = Array.from(m.v), key = new Map<string, number>(), at: number[] = []
  let z = 0
  beds.forEach((b, i) => { z += b[0]; if (z > from && i + 1 < beds.length && beds[i + 1][2] !== b[2]) at.push(z) })
  let F = Array.from({ length: m.f.length / 3 }, (_, t) => [m.f[t * 3], m.f[t * 3 + 1], m.f[t * 3 + 2]])
  const level = (i: number) => slope(V[i * 3], V[i * 3 + 1], V[i * 3 + 2])
  for (const c of at) {
    const out: number[][] = [], mid = (a: number, b: number) => {
      const k = a < b ? `${a},${b},${c}` : `${b},${a},${c}`, old = key.get(k)
      if (old !== undefined) return old
      const p = level(a) - c, t = p / (p - (level(b) - c)), i = V.length / 3
      for (let e = 0; e < 3; e++) V.push(V[a * 3 + e] + (V[b * 3 + e] - V[a * 3 + e]) * t)
      key.set(k, i); return i
    }
    for (const f of F) {
      const s = f.map((i) => level(i) - c), up = s.map((q) => q > 0), n = up.filter(Boolean).length
      // A cut that would leave a sliver is not made.
      if (n === 0 || n === 3 || Math.max(...s) < 0.2 || Math.min(...s) > -0.2) { out.push(f); continue }
      const k = up.findIndex((q) => q === (n === 1)), [a, b, d] = [f[k], f[(k + 1) % 3], f[(k + 2) % 3]], p = mid(a, b), q = mid(a, d)
      out.push([a, p, q], [p, b, d], [p, d, q])
    }
    F = out
  }
  return { v: Float64Array.from(V), f: Int32Array.from(F.flat()) }
}

/** Writes a mesh into parts: `tone` names each face's part from its middle, normal and corners; a face alone among another colour takes that. Edges sharper than `crease` degrees stay sharp. */
export function paint(m: Mesh, tone: (c: V3, n: V3, corners: V3[]) => Part, crease: number) {
  const n = m.f.length / 3, P: V3[][] = [], skin: (Part | undefined)[] = [], edge = new Map<string, number[]>()
  for (let t = 0; t < n; t++) {
    const id = [0, 1, 2].map((k) => m.f[t * 3 + k]), p = id.map((i) => [m.v[i * 3], m.v[i * 3 + 1], Math.max(0, m.v[i * 3 + 2])] as V3)
    const u = [0, 1, 2].map((k) => p[1][k] - p[0][k]), w = [0, 1, 2].map((k) => p[2][k] - p[0][k]), c = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...c)
    P.push(p)
    if (l < 1e-4 || p.every((q) => q[2] <= 0)) { skin.push(undefined); continue }
    skin.push(tone([0, 1, 2].map((k) => (p[0][k] + p[1][k] + p[2][k]) / 3) as V3, c.map((q) => q / l) as V3, p))
    for (let k = 0; k < 3; k++) { const a = id[k], b = id[(k + 1) % 3], key = a < b ? `${a},${b}` : `${b},${a}`, e = edge.get(key); if (e) e.push(t); else edge.set(key, [t]) }
  }
  const beside: number[][] = Array.from({ length: n }, () => [])
  for (const e of edge.values()) if (e.length === 2) { beside[e[0]].push(e[1]); beside[e[1]].push(e[0]) }
  for (let pass = 0; pass < 2; pass++) for (let t = 0; t < n; t++) {
    const s = beside[t].map((i) => skin[i])
    if (skin[t] && s.length === 3 && !s.includes(skin[t])) skin[t] = s[0] === s[1] || s[0] === s[2] ? s[0] : s[1]
  }
  // Around each corner, faces that meet along a soft edge share one normal: smooth where the rock is round, and few vertices.
  const cos = Math.cos((crease * Math.PI) / 180), normal = P.map(([a, b, c]) => { const u = sub(b, a), w = sub(c, a), q = cross(u, w), l = Math.hypot(...q) || 1; return { n: q.map((v) => v / l) as V3, l } })
  const corners = new Map<number, number[]>()
  for (let t = 0; t < n; t++) if (skin[t]) for (let k = 0; k < 3; k++) { const i = m.f[t * 3 + k], c = corners.get(i); if (c) c.push(t); else corners.set(i, [t]) }
  const N: V3[] = new Array(n * 3)
  for (const [i, around] of corners) {
    const group = around.map((_, k) => k), root = (k: number): number => (group[k] === k ? k : (group[k] = root(group[k])))
    around.forEach((t, k) => { for (let j = 0; j < k; j++) if (beside[t].includes(around[j]) && normal[t].n.reduce((q, v, e) => q + v * normal[around[j]].n[e], 0) > cos) group[root(k)] = root(j) })
    const sum = around.map((): V3 => [0, 0, 0])
    around.forEach((t, k) => { for (let e = 0; e < 3; e++) sum[root(k)][e] += normal[t].n[e] * normal[t].l })
    around.forEach((t, k) => { const q = sum[root(k)], l = Math.hypot(...q) || 1; N[t * 3 + [0, 1, 2].find((e) => m.f[t * 3 + e] === i)!] = [q[0] / l, q[1] / l, q[2] / l] })
  }
  skin.forEach((part, t) => part?.tri(...(P[t] as [V3, V3, V3]), undefined, undefined, undefined, [N[t * 3], N[t * 3 + 1], N[t * 3 + 2]]))
}
