/**
 * Goldener Reiter, Dresden: Augustus the Strong on a rearing horse, Neustädter Markt.
 * Frame: x to the horse's right, y the way it faces (bearing 32.9), z up, metres.
 *
 * Sources
 * - OpenStreetMap way/235261037 (ODbL 1.0): plinth outline 4.64 x 2.78 m and its bearing.
 * - GeoSN Saxony DOM1, DGM1, DOP20 (DL-DE-BY-2.0): ground 111.6 m, pedestal top about 4.3 m over the
 *   platform. The 1 m grid blurs the figure; LoD2 has nothing here.
 * - Wikimedia Commons photos, listed with author and licence in the catalog entry. The camera of four of
 *   them (Hangman'sDeath CC0; Maros M r a z, Dr. Bernd Gross CC BY-SA 3.0; Bybbisch94 CC BY-SA 4.0) was
 *   solved from the pedestal's corners and 27 points of the figure were triangulated. The profile
 *   follows Zinneke (CC BY-SA 3.0) from the west and Frank H. aus B. (CC BY-SA 4.0) from the east.
 *
 * Measured: outline and bearing (OSM); from the camera fits, good to about 0.1 m: attic top 4.25 m over the
 * platform, attic 2.06 x 4.6, cornice 2.6 x 5.0 at 3.82, figure 3.5 m, hooves, knees, heads, sword, baton.
 * Read off photos: mouldings, consoles, inscriptions, colours, the drape and the armour.
 * Estimated: the steps' plan, the armour's scale size (drawn bolder than real), the south end's shield.
 * Invented: strand patterns of mane, tail and hair, folds under the saddle cloth.
 * No published height was found for the figure or the pedestal. No photo shows a wreath, so none is drawn.
 * The map's terrain already carries a hump of up to 0.5 m under the monument, so the lowest step is drawn
 * 0.40 m high and the others 0.24 to stay above it; the pedestal rises with them by about 0.2 m.
 * Left out: the bollards, the stays and wires, the harness buckles, the coat's leaf ornament.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'

const TAU = Math.PI * 2
const smoothstep = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t) }

// ===== A small implicit-surface kit =========================================
// Forms are signed distances (negative inside) joined with a smooth minimum, so
// muscles and limbs flow into each other; a surface net turns the field into a
// closed mesh and edge collapses bring it down to the budget.
type Field = (x: number, y: number, z: number) => number
type Prim = { f: Field; c: V3; R: number; k: number }
type Node4 = [number, number, number, number] // x, y, z, radius

/** Smooth union of primitives; each blends over its own distance k. Far primitives are skipped by bounding sphere. */
const union = (prims: Prim[]): Field => (x: number, y: number, z: number) => {
  let d = 1e3
  for (const p of prims) {
    if (Math.hypot(x - p.c[0], y - p.c[1], z - p.c[2]) - p.R > d + p.k) continue
    const e = p.f(x, y, z)
    if (p.k > 0) { const h = Math.max(p.k - Math.abs(d - e), 0) / p.k; d = Math.min(d, e) - h * h * p.k * 0.25 } else d = Math.min(d, e)
  }
  return d
}
const bound = (pts: Node4[]): { c: V3; R: number } => {
  const c = [0, 1, 2].map((k: number) => (Math.min(...pts.map((p: Node4) => p[k])) + Math.max(...pts.map((p: Node4) => p[k]))) / 2) as V3
  return { c, R: Math.max(...pts.map((p: Node4) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) + p[3])) }
}
/** Catmull-Rom through the nodes, radii included. */
function curve(pts: Node4[], n: number): Node4[] {
  const at = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))], out: Node4[] = []
  for (let i = 0; i < pts.length - 1; i++) for (let s = 0; s < n; s++) {
    const t = s / n, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2)
    out.push([0, 1, 2, 3].map((k: number) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)) as Node4)
  }
  out.push(pts[pts.length - 1]); return out
}
/** A limb: a swept round section along a curve; `w` scales its width (x), `k` is how far it blends into what came before. */
function limb(pts: Node4[], k = 0.05, w = 1, n = 4): Prim {
  const q = curve(pts, n), b = bound(q), m = Math.min(1, w)
  return { ...b, R: b.R * Math.max(1, w) + 0.02, k, f: (x: number, y: number, z: number) => {
    let d = 1e3
    for (let i = 0; i < q.length - 1; i++) {
      const a = q[i], e = q[i + 1], bx = e[0] - a[0], by = e[1] - a[1], bz = e[2] - a[2]
      const px = x - a[0], py = y - a[1], pz = z - a[2], l = bx * bx + by * by + bz * bz || 1e-9
      const t = Math.max(0, Math.min(1, (px * bx + py * by + pz * bz) / l))
      const v = Math.hypot((px - bx * t) / w, py - by * t, pz - bz * t) - (a[3] + (e[3] - a[3]) * t)
      if (v < d) d = v
    }
    return d * m
  } }
}
/** An ellipsoid, tipped by `pitch` about the x axis. */
function ell(c: V3, r: V3, k = 0.05, pitch = 0): Prim {
  const cp = Math.cos(pitch), sp = Math.sin(pitch)
  return { c, R: Math.max(...r), k, f: (x: number, y: number, z: number) => {
    const dx = x - c[0], y0 = y - c[1], z0 = z - c[2], dy = y0 * cp + z0 * sp, dz = z0 * cp - y0 * sp
    const a = Math.hypot(dx / r[0], dy / r[1], dz / r[2]), b = Math.hypot(dx / r[0] ** 2, dy / r[1] ** 2, dz / r[2] ** 2)
    return b < 1e-9 ? -Math.min(...r) : (a * (a - 1)) / b
  } }
}
/** A cone from a to b, cut flat at both ends (hooves). */
function cone(a: Node4, b: Node4, k = 0.02): Prim {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), u = [0, 1, 2].map((i: number) => (b[i] - a[i]) / l)
  return { ...bound([a, b]), k, f: (x: number, y: number, z: number) => {
    const p = [x - a[0], y - a[1], z - a[2]], t = p[0] * u[0] + p[1] * u[1] + p[2] * u[2]
    const r = Math.sqrt(Math.max(0, p[0] ** 2 + p[1] ** 2 + p[2] ** 2 - t * t)), s = Math.max(0, Math.min(1, t / l))
    const q = r - (a[3] + (b[3] - a[3]) * s) + 0.015, h = Math.max(-t, t - l) + 0.015
    return Math.min(Math.max(q, h), 0) + Math.hypot(Math.max(q, 0), Math.max(h, 0)) - 0.015
  } }
}

type Mesh = { p: V3[]; t: [number, number, number][] }
/** Naive surface nets over a box. */
function net(f: Field, lo: V3, hi: V3, h: number): Mesh {
  const n = [0, 1, 2].map((k: number) => Math.ceil((hi[k] - lo[k]) / h) + 1), [nx, ny, nz] = n
  const v = new Float32Array(nx * ny * nz), id = (i: number, j: number, k: number) => i + nx * (j + ny * k)
  // Coarse pass first: a cell far from the surface needs no fine samples.
  const S = 4
  for (let k = 0; k < nz; k += S) for (let j = 0; j < ny; j += S) for (let i = 0; i < nx; i += S) {
    const c = f(lo[0] + (i + 1.5) * h, lo[1] + (j + 1.5) * h, lo[2] + (k + 1.5) * h), far = Math.abs(c) > 6 * h
    for (let a = k; a < Math.min(nz, k + S); a++) for (let b = j; b < Math.min(ny, j + S); b++) for (let e = i; e < Math.min(nx, i + S); e++)
      v[id(e, b, a)] = far ? c : f(lo[0] + e * h, lo[1] + b * h, lo[2] + a * h)
  }
  const vert = new Int32Array(v.length).fill(-1), p: V3[] = [], t: Mesh['t'] = []
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const c = [0, 1, 2, 3, 4, 5, 6, 7].map((q: number) => v[id(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))])
    const neg = c.filter((q: number) => q < 0).length
    if (!neg || neg === 8) continue
    let sx = 0, sy = 0, sz = 0, m = 0
    for (const [a, b] of E) if (c[a] < 0 !== c[b] < 0) {
      const s = c[a] / (c[a] - c[b])
      sx += (a & 1) + ((b & 1) - (a & 1)) * s; sy += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * s; sz += (a >> 2) + ((b >> 2) - (a >> 2)) * s; m++
    }
    vert[id(i, j, k)] = p.length; p.push([lo[0] + (i + sx / m) * h, lo[1] + (j + sy / m) * h, lo[2] + (k + sz / m) * h])
  }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => { if (flip) t.push([a, c, b], [a, d, c]); else t.push([a, b, c], [a, c, d]) }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = v[id(i, j, k)] < 0
    if (s !== v[id(i + 1, j, k)] < 0) quad(vert[id(i, j - 1, k - 1)], vert[id(i, j, k - 1)], vert[id(i, j, k)], vert[id(i, j - 1, k)], !s)
    if (s !== v[id(i, j + 1, k)] < 0) quad(vert[id(i - 1, j, k - 1)], vert[id(i - 1, j, k)], vert[id(i, j, k)], vert[id(i, j, k - 1)], !s)
    if (s !== v[id(i, j, k + 1)] < 0) quad(vert[id(i - 1, j - 1, k)], vert[id(i, j - 1, k)], vert[id(i, j, k)], vert[id(i - 1, j, k)], !s)
  }
  return { p, t }
}

/** Edge collapse by quadric error (Garland-Heckbert) down to `target` triangles; `weight` keeps faces and hands finer. */
function simplify(m: Mesh, target: number, weight: (p: V3) => number): Mesh {
  const p = m.p.map((q: V3): V3 => [...q]), t = m.t.map((q: [number, number, number]) => [...q] as [number, number, number]), n = p.length
  const Q = new Float64Array(n * 10), at: Set<number>[] = Array.from({ length: n }, () => new Set<number>()), ver = new Int32Array(n), dead = new Uint8Array(t.length)
  const plane = (a: V3, b: V3, c: V3) => {
    const x = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), y = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), z = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    const l = Math.hypot(x, y, z) || 1e-12; return [x / l, y / l, z / l, l / 2]
  }
  t.forEach((f: [number, number, number], i: number) => {
    const [a, b, c, A] = plane(p[f[0]], p[f[1]], p[f[2]]), d = -(a * p[f[0]][0] + b * p[f[0]][1] + c * p[f[0]][2]), w = A * weight(p[f[0]])
    const q = [a * a, a * b, a * c, a * d, b * b, b * c, b * d, c * c, c * d, d * d]
    for (const v of f) { at[v].add(i); for (let k = 0; k < 10; k++) Q[v * 10 + k] += q[k] * w }
  })
  type E = [number, number, number, number, V3] // cost, a, b, versions, place
  const heap: E[] = []
  const push = (e: E) => { let i = heap.length; heap.push(e); while (i) { const u = (i - 1) >> 1; if (heap[u][0] <= e[0]) break; heap[i] = heap[u]; i = u } heap[i] = e }
  const pop = (): E => {
    const top = heap[0], e = heap.pop()!
    if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= e[0]) break; heap[i] = heap[c]; i = c } heap[i] = e }
    return top
  }
  const edge = (a: number, b: number) => {
    const q = Array.from({ length: 10 }, (_: unknown, k: number) => Q[a * 10 + k] + Q[b * 10 + k])
    const cost = (v: V3) => { const [x, y, z] = v; return q[0] * x * x + 2 * q[1] * x * y + 2 * q[2] * x * z + 2 * q[3] * x + q[4] * y * y + 2 * q[5] * y * z + 2 * q[6] * y + q[7] * z * z + 2 * q[8] * z + q[9] }
    const mid: V3 = [0, 1, 2].map((k: number) => (p[a][k] + p[b][k]) / 2) as V3, L = Math.hypot(...[0, 1, 2].map((k: number) => p[a][k] - p[b][k]))
    const [A, B, C, , D, F, , G] = q, det = A * (D * G - F * F) - B * (B * G - F * C) + C * (B * F - D * C), cand: V3[] = [mid, p[a], p[b]]
    if (Math.abs(det) > 1e-14) {
      const r = [-q[3], -q[6], -q[8]]
      const v: V3 = [(r[0] * (D * G - F * F) - B * (r[1] * G - F * r[2]) + C * (r[1] * F - D * r[2])) / det, (A * (r[1] * G - F * r[2]) - r[0] * (B * G - F * C) + C * (B * r[2] - r[1] * C)) / det, (A * (D * r[2] - r[1] * F) - B * (B * r[2] - r[1] * C) + r[0] * (B * F - D * C)) / det]
      if (Math.hypot(v[0] - mid[0], v[1] - mid[1], v[2] - mid[2]) < L * 1.5) cand.unshift(v)
    }
    let best = cand[0], bc = Infinity
    for (const v of cand) { const c = cost(v); if (c < bc - 1e-15) { bc = c; best = v } }
    push([Math.max(0, bc) + L * L * 1e-7, a, b, ver[a] + ver[b], [...best] as V3])
  }
  const nb = (v: number) => { const s = new Set<number>(); for (const i of at[v]) for (const u of t[i]) if (u !== v) s.add(u); return s }
  for (let a = 0; a < n; a++) for (const b of nb(a)) if (b > a) edge(a, b)
  let left = t.length
  while (left > target && heap.length) {
    const [, a, b, vs, v] = pop()
    if (ver[a] < 0 || ver[b] < 0 || ver[a] + ver[b] !== vs) continue
    const na = nb(a), shared = [...nb(b)].filter((u: number) => na.has(u))
    if (shared.length !== 2) continue
    let ok = true
    for (const [u, w] of [[a, b], [b, a]]) for (const i of at[u]) {
      const f = t[i]; if (f.includes(w)) continue
      const o = plane(p[f[0]], p[f[1]], p[f[2]]), g = f.map((k: number) => (k === u ? v : p[k])), q = plane(g[0], g[1], g[2])
      const l = Math.max(...[0, 1, 2].map((k: number) => Math.hypot(...[0, 1, 2].map((j: number) => g[k][j] - g[(k + 1) % 3][j]))))
      if (o[0] * q[0] + o[1] * q[1] + o[2] * q[2] < 0.3 || q[3] < l * l * 0.02) { ok = false; break }
    }
    if (!ok) continue
    p[a] = v; for (let k = 0; k < 10; k++) Q[a * 10 + k] += Q[b * 10 + k]
    for (const i of [...at[b]]) {
      if (t[i].includes(a)) { dead[i] = 1; left--; for (const u of t[i]) at[u].delete(i) } else { t[i] = t[i].map((u: number) => (u === b ? a : u)) as [number, number, number]; at[a].add(i) }
    }
    at[b].clear(); ver[b] = -1e9; ver[a]++
    for (const u of nb(a)) { ver[u]++ }
    const seen = new Set<string>()
    for (const u of [a, ...nb(a)]) for (const w of nb(u)) { const key = u < w ? `${u}-${w}` : `${w}-${u}`; if (!seen.has(key)) { seen.add(key); edge(Math.min(u, w), Math.max(u, w)) } }
  }
  return { p, t: t.filter((_: [number, number, number], i: number) => !dead[i]) }
}

// ===== Horse and rider ======================================================
// Frame: +y the way the horse faces, +x its right, z from the top of the attic;
// lengths in the metres of the profile photo's grid (see the header), scaled by K.
export function statue(detail: boolean) {
  const S2 = [-1, 1]
  // The horse turns its head to its right and the king leans a little to his left (four photos triangulated).
  const turn = (y: number, z: number) => 0.13 * smoothstep(1.7, 2.6, z) * smoothstep(0.55, 0.95, y) + 0.12 * smoothstep(1.15, 1.5, y) * smoothstep(1.85, 2.1, z)
  const lean = (z: number) => -0.08 * smoothstep(1.95, 2.7, z)
  /** Reads a field with everything beyond `w` turned by `a` to the right about the upright line at y0. */
  const yaw = (f: Field, x: number, y: number, z: number, a: number, y0: number) => {
    if (a < 1e-3) return f(x, y, z)
    const c = Math.cos(a), s = Math.sin(a), d = y - y0
    return f(x * c - d * s, y0 + x * s + d * c, z)
  }
  const bent = (f: Field): Field => (x: number, y: number, z: number) => yaw(f, x - turn(y, z), y, z, z < 1.85 ? 0 : 0.42 * smoothstep(1.0, 1.35, y + (z - 2.3) * 0.3), 1.2)
  const leant = (f: Field): Field => (x: number, y: number, z: number) => (y > 0.75 ? f(x, y, z) : yaw(f, x - lean(z), y, z, 0.42 * smoothstep(2.8, 2.94, z), 0.14))
  // --- The horse ---
  const body: Prim[] = [
    limb([[0, -0.5, 1.12, 0.53], [0, -0.15, 1.17, 0.51], [0, 0.3, 1.2, 0.5], [0, 0.75, 1.27, 0.47], [0, 1.05, 1.42, 0.4], [0, 1.15, 1.5, 0.3]], 0, 0.88),
    ell([0, 1.08, 1.5], [0.36, 0.44, 0.42], 0.15),
  ]
  for (const s of S2) body.push(ell([s * 0.2, -0.56, 1.02], [0.32, 0.46, 0.5], 0.1))
  const barrel = union(body)
  const horse: Prim[] = [...body]
  for (const s of S2) horse.push(limb([[s * 0.17, 0.9, 1.92, 0.12], [s * 0.26, 1.12, 1.62, 0.2], [s * 0.27, 1.22, 1.46, 0.19]], 0.12)) // shoulder blades
  horse.push(
    limb([[0, 1.02, 1.62, 0.42], [0, 1.0, 2.05, 0.335], [0, 1.0, 2.38, 0.27], [0, 1.09, 2.57, 0.2], [0, 1.24, 2.62, 0.14]], 0.12, 0.62),
    limb([[0, 1.27, 2.62, 0.135], [0, 1.37, 2.46, 0.135], [0, 1.47, 2.24, 0.095], [0, 1.52, 2.1, 0.088]], 0.05, 0.85),
  )
  for (const s of S2) horse.push(
    ell([s * 0.065, 1.27, 2.43], [0.07, 0.13, 0.16], 0.04, -0.3), // cheek
    ell([s * 0.105, 1.41, 2.55], [0.035, 0.05, 0.04], 0.02), // eye and brow
    ell([s * 0.06, 1.57, 2.12], [0.035, 0.035, 0.045], 0.015), // nostril
    limb([[s * 0.085, 1.27, 2.7, 0.04], [s * 0.1, 1.27, 2.8, 0.04], [s * 0.095, 1.29, 2.9, 0.008]], 0.02, 0.8), // ears
  )
  horse.push(ell([0, 1.47, 2.03], [0.055, 0.07, 0.04], 0.03)) // lower lip
  // Forelegs, both raised: the left reaching further and higher.
  const fore = (s: number, g: [number, number][]) => {
    const r = [0.19, 0.135, 0.088, 0.056, 0.07, 0.053], x = [0.25, 0.28, 0.3, 0.29, 0.28, 0.28]
    horse.push(limb(g.slice(0, 6).map(([y, z]: [number, number], i: number): Node4 => [s * x[i], y, z, r[i]]), 0.07), ell([s * 0.3, g[2][0], g[2][1]], [0.075, 0.1, 0.1], 0.04))
    horse.push(cone([s * 0.28, g[5][0], g[5][1], 0.066], [s * 0.28, g[6][0], g[6][1], 0.105], 0.03))
  }
  fore(-1, [[1.12, 1.5], [1.42, 1.53], [1.74, 1.6], [1.9, 1.36], [1.97, 1.15], [1.88, 0.99], [1.7, 0.88]])
  fore(1, [[1.12, 1.44], [1.4, 1.43], [1.67, 1.51], [1.8, 1.29], [1.86, 1.1], [1.78, 0.98], [1.61, 0.9]])
  // Hind legs, crouched: the hocks almost at the ground, the long cannon bones flat forward.
  for (const s of S2) {
    const o = s > 0 ? 0.03 : -0.05
    horse.push(
      limb([[s * 0.2, -0.45 + o, 1.1, 0.38], [s * 0.29, -0.12 + o, 0.9, 0.26], [s * 0.3, -0.18 + o, 0.65, 0.18], [s * 0.29, -0.4 + o, 0.44, 0.105], [s * 0.28, -0.6 + o, 0.27, 0.078]], 0.1),
      ell([s * 0.4, 0.02 + o, 0.9], [0.12, 0.13, 0.17], 0.1), // the stifle
      limb([[s * 0.28, -0.62 + o, 0.26, 0.078], [s * 0.31, -0.45 + o, 0.17, 0.066], [s * 0.37, -0.14 + o, 0.115, 0.055], [s * 0.41, 0.06 + o, 0.12, 0.066], [s * 0.435, 0.2 + o, 0.11, 0.056]], 0.04),
      cone([s * 0.44, 0.24 + o, 0.09, 0.066], [s * 0.47, 0.37 + o, 0.03, 0.1], 0.06),
      limb([[s * 0.29, -0.48 + o, 0.55, 0.028], [s * 0.28, -0.67 + o, 0.31, 0.045]], 0.05), // the tendon above the hock
    )
  }
  if (detail) for (const s of S2) horse.push( // muscles that catch the light in the photos
    limb([[s * 0.36, 0.98, 1.72, 0.07], [s * 0.4, 1.14, 1.52, 0.09], [s * 0.38, 1.3, 1.42, 0.07]], 0.06), // shoulder
    limb([[s * 0.27, 1.02, 1.36, 0.08], [s * 0.3, 1.24, 1.34, 0.08], [s * 0.3, 1.42, 1.42, 0.05]], 0.06), // upper arm
    ell([s * 0.38, -0.3, 1.46], [0.1, 0.15, 0.09], 0.1), // hip
    limb([[s * 0.44, -0.42, 1.2, 0.1], [s * 0.47, -0.24, 1.0, 0.09], [s * 0.43, -0.2, 0.8, 0.07]], 0.1), // thigh
    limb([[s * 0.1, 1.28, 1.88, 0.03], [s * 0.13, 1.22, 2.1, 0.035], [s * 0.13, 1.22, 2.3, 0.03]], 0.05), // windpipe
  )
  // Folds: flank, buttock, breast, jaw and throat.
  const folds: Prim[] = []
  if (detail) for (const s of S2) folds.push(
    limb([[s * 0.5, 0.1, 1.42, 0.02], [s * 0.53, 0.13, 1.2, 0.03], [s * 0.5, 0.17, 0.98, 0.035], [s * 0.36, 0.2, 0.8, 0.03]], 0.02),
    limb([[s * 0.42, -0.82, 1.25, 0.012], [s * 0.5, -0.62, 1.02, 0.022], [s * 0.47, -0.42, 0.76, 0.03]], 0.02),
    limb([[s * 0.45, 0.93, 1.6, 0.02], [s * 0.5, 0.98, 1.4, 0.025], [s * 0.42, 1.05, 1.24, 0.025]], 0.02),
    limb([[s * 0.42, 1.32, 1.56, 0.014], [s * 0.4, 1.42, 1.72, 0.018], [s * 0.26, 1.42, 1.85, 0.02]], 0.02),
    limb([[s * 0.17, 1.2, 2.3, 0.014], [s * 0.18, 1.12, 2.42, 0.016], [s * 0.16, 1.14, 2.58, 0.012]], 0.02),
  )
  if (detail) folds.push(limb([[0, 1.56, 1.66, 0.02], [0, 1.52, 1.45, 0.025], [0, 1.4, 1.22, 0.02]], 0.02))
  const flesh0 = union(horse), cut = union(folds)
  const horseF: Field = (x: number, y: number, z: number) => {
    const a = flesh0(x, y, z); if (!detail || a > 0.1 || a < -0.12) return a
    const b = -cut(x, y, z), k = 0.05, h = Math.max(k - Math.abs(a - b), 0) / k
    return Math.max(a, b) + h * h * k * 0.25
  }
  // --- Mane, tail, forelock (cut strands) ---
  const mane: Prim[] = [
    limb([[0.02, 1.26, 2.76, 0.05], [0.02, 1.08, 2.76, 0.07], [0, 0.88, 2.66, 0.085], [0, 0.72, 2.45, 0.1], [0, 0.64, 2.2, 0.11], [0, 0.66, 2.0, 0.09]], 0.05),
    limb([[-0.1, 0.98, 2.68, 0.06], [-0.19, 0.84, 2.5, 0.085], [-0.23, 0.76, 2.25, 0.09], [-0.23, 0.74, 2.02, 0.06]], 0.05),
    limb([[0.1, 0.98, 2.68, 0.05], [0.17, 0.82, 2.5, 0.065], [0.2, 0.72, 2.25, 0.07], [0.2, 0.7, 2.05, 0.04]], 0.05),
    limb([[0, 1.3, 2.76, 0.04], [0, 1.42, 2.66, 0.03], [0, 1.46, 2.55, 0.012]], 0.03), // forelock
  ]
  if (detail) for (const [y, z] of [[0.7, 2.52], [0.63, 2.36], [0.58, 2.2]]) mane.push(limb([[-0.08, y + 0.08, z + 0.08, 0.05], [-0.06, y - 0.02, z, 0.035], [-0.05, y - 0.05, z - 0.07, 0.012]], 0.03))
  const tail: Prim[] = [limb([[0, -0.94, 1.22, 0.06], [0, -1.08, 1.27, 0.075], [0, -1.2, 1.17, 0.105], [0, -1.24, 0.85, 0.135], [0, -1.31, 0.48, 0.16], [0, -1.45, 0.16, 0.19], [0, -1.56, -0.02, 0.2]], 0, 0.82)]
  tail.push(limb([[0, -1.33, 0.4, 0.1], [0.02, -1.6, 0.13, 0.1], [0.02, -1.82, -0.01, 0.06]], 0.08))
  if (detail) for (const [x, y, z, l] of [[0.05, -1.38, 0.82, 0.2], [-0.05, -1.44, 0.6, 0.2], [0.06, -1.55, 0.35, 0.2]]) tail.push(limb([[x, y + 0.05, z + 0.08, 0.045], [x, y - 0.02, z - l * 0.4, 0.035], [x * 1.2, y - 0.05, z - l, 0.008]], 0.03))
  const mf = union(mane), tf = union(tail)
  const strands: Field = (x: number, y: number, z: number) => {
    const a = mf(x, y, z), b = tf(x, y, z)
    if (!detail || Math.min(a, b) > 0.12) return Math.min(a, b)
    const ph = Math.atan2(y - 0.95, z - 2.0) // the mane's strands comb back and down from the crest
    const m = a + 0.013 * Math.sin((z * 0.55 + y * 1.1 + Math.abs(x) * 1.5) * 42 + 2 * Math.sin(ph * 6 + z * 5))
    const cy = z > 0.85 ? -1.24 : -1.24 - (0.85 - z) * 0.3, an = Math.atan2(x, -(y - cy))
    return Math.min(m, b + 0.013 * Math.sin(an * 9 + z * 5 + 1.2 * Math.sin(z * 7)))
  }
  // --- The king: Roman scale armour, bare arms and knees, sandals ---
  const torso: Prim[] = [
    limb([[0, 0.12, 1.85, 0.22], [0, 0.17, 2.08, 0.21], [0, 0.2, 2.4, 0.265], [0, 0.16, 2.62, 0.235], [0, 0.14, 2.74, 0.15]], 0, 1.22),
  ]
  for (const s of S2) torso.push(ell([s * 0.15, 0.32, 2.5], [0.17, 0.13, 0.14], 0.08), ell([s * 0.29, 0.12, 2.66], [0.12, 0.13, 0.11], 0.08))
  const skin: Prim[] = [
    limb([[0, 0.13, 2.72, 0.1], [0, 0.17, 2.92, 0.085]], 0.04),
    ell([0, 0.16, 3.09], [0.115, 0.145, 0.165], 0.03, 0.25),
    limb([[0, 0.24, 3.0, 0.075], [0, 0.295, 2.95, 0.045]], 0.03, 1.1), // jaw and chin
    limb([[0, 0.29, 3.11, 0.014], [0, 0.335, 3.045, 0.024]], 0.02), // nose
    ell([0, 0.285, 3.13], [0.075, 0.03, 0.02], 0.02), // brow
    ell([0, 0.315, 2.985], [0.03, 0.018, 0.018], 0.01), // mouth
  ]
  for (const s of S2) skin.push(
    limb([[s * 0.24, 0.12, 1.79, 0.16], [s * 0.43, 0.47, 1.74, 0.145], [s * 0.54, 0.77, 1.6, 0.108], [s * 0.57, 0.87, 1.4, 0.105], [s * 0.62, 0.97, 1.16, 0.076], [s * 0.655, 1.04, 0.97, 0.054]], 0.05),
    limb([[s * 0.655, 1.03, 0.9, 0.054], [s * 0.67, 1.14, 0.895, 0.054], [s * 0.69, 1.3, 0.88, 0.042], [s * 0.7, 1.39, 0.885, 0.03]], 0.04, 1.1), // foot
    limb([[s * 0.655, 1.01, 0.835, 0.022], [s * 0.675, 1.2, 0.835, 0.024], [s * 0.7, 1.41, 0.858, 0.018]], 0.01, 2.2), // sole
  )
  const arm = (pts: Node4[]) => skin.push(limb(pts, 0.04))
  arm([[-0.37, 0.12, 2.6, 0.11], [-0.49, 0.06, 2.44, 0.095], [-0.52, 0.07, 2.3, 0.082], [-0.37, 0.33, 2.15, 0.072], [-0.2, 0.52, 2.06, 0.05]])
  skin.push(ell([-0.15, 0.6, 2.05], [0.06, 0.08, 0.055], 0.03)) // the rein hand
  arm([[0.37, 0.1, 2.6, 0.11], [0.52, 0.01, 2.45, 0.095], [0.6, -0.03, 2.32, 0.082], [0.625, 0.07, 2.13, 0.068], [0.625, 0.17, 1.99, 0.05]])
  skin.push(ell([0.625, 0.22, 1.925], [0.055, 0.07, 0.065], 0.03)) // the baton hand
  if (detail) for (const s of S2) skin.push( // greaves: a top roll and lacing
    limb([[s * 0.655, 0.86, 1.47, 0.03], [s * 0.57, 0.965, 1.44, 0.035], [s * 0.48, 0.86, 1.47, 0.03]], 0.02),
    limb([[s * 0.665, 0.93, 1.28, 0.016], [s * 0.6, 1.03, 1.22, 0.018], [s * 0.525, 0.95, 1.18, 0.016]], 0.01),
    limb([[s * 0.69, 1.01, 1.1, 0.014], [s * 0.64, 1.085, 1.06, 0.016], [s * 0.575, 1.02, 1.03, 0.014]], 0.01),
  )
  const cuirass = union(torso), flesh = union(skin)
  // Overlapping scales: rows 10 cm high (bolder than the real ones), each scale round at its lower edge.
  const scaled: Field = (x: number, y: number, z: number) => {
    const d = cuirass(x, y, z); if (!detail || d > 0.08 || z < 2.02 || z > 2.72) return d
    const u = Math.atan2(x, y - 0.12) * 0.3 / 0.125, row = Math.floor(z / 0.1), n = [0, 1].map((o: number) => {
      const r = row + o, fu = u + (r & 1) * 0.5, a = (fu - Math.floor(fu)) * 2 - 1, drop = z / 0.1 - r + 0.45 * a * a // 0 at this scale's lower rim
      return drop > 0 && drop < 1.35 ? (1.35 - drop) / 1.35 : 0
    })
    return d - 0.036 * Math.max(...n) * smoothstep(2.02, 2.08, z) * (1 - smoothstep(2.62, 2.72, z)) * (1 - smoothstep(0.27, 0.33, Math.abs(x)))
  }
  const king: Field = (x: number, y: number, z: number) => {
    const a = scaled(x, y, z), b = flesh(x, y, z), k = 0.03, h = Math.max(k - Math.abs(a - b), 0) / k
    return Math.min(a, b) - h * h * k * 0.25
  }
  // --- Hair, sleeves, belt, tunic skirt, saddle cloth and lion skin ---
  const cloth: Prim[] = []
  for (const s of S2) {
    cloth.push(limb([[s * 0.06, 0.13, 3.205, 0.05], [s * 0.11, 0.08, 3.08, 0.06], [s * 0.13, 0.03, 2.95, 0.07], [s * 0.15, 0.0, 2.83, 0.055]], 0.05), ell([s * 0.145, 0.06, 2.98], [0.05, 0.06, 0.055], 0.02), ell([s * 0.165, 0.04, 2.86], [0.055, 0.065, 0.055], 0.02))
    cloth.push(limb([[s * 0.34, 0.11, 2.65, 0.125], [s * 0.45, 0.06, 2.52, 0.14], [s * 0.5, 0.04, 2.44, 0.145]], 0.02))
    cloth.push(limb([[s * 0.4, 0.6, 1.92, 0.055], [s * 0.35, 0.8, 1.86, 0.06], [s * 0.31, 0.97, 1.84, 0.06], [s * 0.29, 1.08, 1.9, 0.055], [s * 0.285, 1.06, 1.97, 0.035]], 0.02)) // fore paws of the skin at the pommel
    // hind paws hanging down the quarters
    cloth.push(limb([[s * 0.45, -0.02, 1.5, 0.05], [s * 0.475, -0.1, 1.38, 0.045], [s * 0.5, -0.22, 1.32, 0.04], [s * 0.51, -0.34, 1.2, 0.05]], 0.03))
    for (const o of [-0.045, 0, 0.045]) if (detail || o === 0) cloth.push(limb([[s * 0.51, -0.31 + o, 1.22 + o * 0.6, 0.035], [s * 0.515, -0.41 + o, 1.09 + o * 0.6, detail ? 0.022 : 0.05]], 0.02))
    if (detail) cloth.push(limb([[s * 0.44, 0.42, 1.52, 0.07], [s * 0.47, 0.36, 1.43, 0.035], [s * 0.47, 0.34, 1.38, 0.01]], 0.03), limb([[s * 0.44, 0.58, 1.55, 0.07], [s * 0.47, 0.53, 1.46, 0.035], [s * 0.47, 0.51, 1.41, 0.01]], 0.03), limb([[s * 0.44, 0.26, 1.5, 0.07], [s * 0.47, 0.2, 1.42, 0.035], [s * 0.47, 0.18, 1.37, 0.01]], 0.03))
  }
  cloth.push(limb([[0, 0.12, 3.2, 0.07], [0, 0.03, 3.1, 0.1], [0, -0.02, 2.93, 0.11], [0, -0.05, 2.78, 0.08]], 0.05, 1.2)) // back of the hair
  const cf = union(cloth)
  const skirt: Field = (x: number, y: number, z: number) => {
    const t = Math.max(0, Math.min(1, (2.06 - z) / 0.42)), a = 0.275 + 0.2 * t, cy = 0.15 - 0.13 * t, b = 0.245 + 0.26 * t
    const an = Math.atan2(x, y - cy), pleat = detail ? 0.02 * t * Math.sin(an * 14) : 0
    const r = (Math.hypot(x / a, (y - cy) / b) - 1) * a - pleat - (detail && z > 1.98 ? 0.018 : 0)
    return Math.max(r * 0.85, z - 2.07, 1.62 - z)
  }
  // The cloth follows the horse's back, cut along the bordered edge the profile photos show.
  const EDGE: [number, number][] = [[-0.47, 1.72], [-0.3, 1.58], [-0.05, 1.5], [0.25, 1.53], [0.42, 1.64], [0.56, 1.85]]
  const edgeZ = (y: number) => { for (let i = 1; i < EDGE.length; i++) if (y < EDGE[i][0]) { const [a, b] = [EDGE[i - 1], EDGE[i]]; return a[1] + ((b[1] - a[1]) * (y - a[0])) / (b[0] - a[0]) } return EDGE[EDGE.length - 1][1] }
  const saddle: Field = (x: number, y: number, z: number) => {
    const e = edgeZ(y) - z, rim = smoothstep(-0.085, -0.06, e)
    return Math.max(barrel(x, y, z) - 0.062 - 0.03 * rim, e * 0.8, -0.47 - y, y - 0.6)
  }
  const dress: Field = (x: number, y: number, z: number) => {
    let a = cf(x, y, z)
    if (detail && a < 0.1) {
      if (z > 2.74) a += 0.016 * (1 - smoothstep(3.05, 3.15, z)) * Math.sin(z * 62 + 2.5 * Math.sin(x * 30) + y * 25) // curls
      else if (z > 2.36 && Math.abs(x) > 0.3) a += 0.01 * Math.sin(Math.atan2(y - 0.06, Math.abs(x) - 0.45) * 11) // sleeve strips
    }
    return Math.min(a, skirt(x, y, z), saddle(x, y, z))
  }
  // --- Baton, sword, reins, girth ---
  const props: Prim[] = [
    limb([[0.66, -0.11, 1.8, 0.033], [0.6, 0.57, 2.05, 0.033]], 0, 1, 1),
    limb([[-0.6, 0.12, 1.94, detail ? 0.03 : 0.036], [-0.74, 0.2, 1.04, detail ? 0.024 : 0.03]], 0, 0.8, 1),
    limb([[-0.6, 0.115, 1.94, 0.024], [-0.58, 0.11, 2.08, 0.026]], 0, 1, 1), ell([-0.576, 0.108, 2.11], [0.036, 0.036, 0.036], 0.01),
    limb([[-0.6, 0.04, 1.95, 0.02], [-0.6, 0.19, 1.945, 0.02]], 0.01, 1, 1),
  ]
  for (const s of S2) props.push(limb(([[s * 0.07 + 0.085, 1.42 - s * 0.03, 2.13, 0.018], [s * 0.2, 1.2, 2.1, 0.018], [s * 0.245, 0.95, 2.07, 0.018], [s * 0.2 - 0.06, 0.62, 2.05, 0.018]] as Node4[]).map(([x, y, z, q]: Node4): Node4 => [x + turn(y, z), y, z, q]), 0, 1, 3))
  const girth: Field = (x: number, y: number, z: number) => Math.max(barrel(x, y, z) - 0.018, Math.abs(y - 0.86 + (z - 1.2) * 0.16) - 0.04)
  const pf = union(props), gear: Field = detail ? (x: number, y: number, z: number) => Math.min(pf(x, y, z), girth(x, y, z)) : pf
  return { horse: bent(horseF), king: leant(king), strands: bent(strands), dress: leant(dress), gear }
}

const K = 1.08 // photo grid to metres, from camera fits of four photos: the figure stands 3.5 m
const Z_STEP = 0.88, Z_TOP = Z_STEP + 4.25, Z_ATTIC = Z_TOP + 0.1

/** Mesh one field, thin it, drop what is buried in the other forms or the attic, and add it with smooth normals. */
function sculpt(part: Part, f: Field, others: Field[], lo: V3, hi: V3, cell: number, tris: number, e: number, weight: (p: V3) => number) {
  const m = simplify(net(f, lo, hi, cell), tris, weight)
  const grad = (p: V3): V3 => {
    const g = [f(p[0] + e, p[1], p[2]) - f(p[0] - e, p[1], p[2]), f(p[0], p[1] + e, p[2]) - f(p[0], p[1] - e, p[2]), f(p[0], p[1], p[2] + e) - f(p[0], p[1], p[2] - e)] as V3
    const l = Math.hypot(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l]
  }
  const deep = m.p.map((p: V3) => p[2] < -0.02 || others.some((o: Field) => o(p[0], p[1], p[2]) < -0.03))
  const nrm = m.p.map(grad), at = (p: V3): V3 => [p[0] * K, (p[1] - 0.08) * K, Z_ATTIC + p[2] * K]
  let n = 0
  for (const [a, b, c] of m.t) {
    if (deep[a] && deep[b] && deep[c]) continue
    const pa = m.p[a], pb = m.p[b], pc = m.p[c]
    const g = [(pb[1] - pa[1]) * (pc[2] - pa[2]) - (pb[2] - pa[2]) * (pc[1] - pa[1]), (pb[2] - pa[2]) * (pc[0] - pa[0]) - (pb[0] - pa[0]) * (pc[2] - pa[2]), (pb[0] - pa[0]) * (pc[1] - pa[1]) - (pb[1] - pa[1]) * (pc[0] - pa[0])]
    const l = Math.hypot(...g) || 1
    // A normal that leans too far off its face (a fold thinner than the mesh) falls back to the face's own.
    const N = [a, b, c].map((i: number): V3 => { const q = nrm[i], d = (q[0] * g[0] + q[1] * g[1] + q[2] * g[2]) / l; return d > 0.35 ? q : [g[0] / l, g[1] / l, g[2] / l] })
    part.tri(at(pa), at(pb), at(pc), undefined, undefined, undefined, N); n++
  }
  return n
}

// ===== The pedestal =========================================================
type XY = [number, number]
const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
/** A rectangle with its corners blocks standing `out` proud of the long sides, `len` long: plinth, frieze and cornice share it. */
const ressaut = (hx: number, hy: number, out: number, len: number): XY[] => out <= 0 ? [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]] : [
  [-hx - out, -hy], [hx + out, -hy], [hx + out, -hy + len], [hx, -hy + len], [hx, hy - len], [hx + out, hy - len], [hx + out, hy],
  [-hx - out, hy], [-hx - out, hy - len], [-hx, hy - len], [-hx, -hy + len], [-hx - out, -hy + len],
]
/** Walls between rings of the same corner count, with a lid of three rectangles or a plain one. */
function stack(part: Part, levels: [XY[], number][], lid = true) {
  part.loft(levels.map(([r, z]: [XY[], number]) => r.map(([x, y]: XY): V3 => [x, y, z])))
  if (!lid) return
  const [r, z] = levels[levels.length - 1], v = (i: number): V3 => [r[i][0], r[i][1], z]
  if (r.length === 4) part.quad(v(0), v(1), v(2), v(3))
  else if (r.length === 8) part.cap(r.map((p: XY): V3 => [p[0], p[1], z]), true)
  else {
    // corner blocks and the middle, sharing every vertex on the seams
    for (const q of [[0, 1, 2, 3], [3, 4, 9, 10], [4, 5, 6, 7], [10, 11, 0, 3], [4, 7, 8, 9]]) part.quad(v(q[0]), v(q[1]), v(q[2]), v(q[3]))
  }
}
/** A flat plate on a side face with a raised edge: outline in (u to the reader's right, v up), standing `t` proud. */
type Frame = (u: number, v: number, w: number) => V3
function plate(part: Part, F: Frame, out: Pt[], t0: number, t: number, inset = 0) {
  const n = out.length, c = [0, 1].map((k: number) => out.reduce((s: number, p: Pt) => s + p[k], 0) / n)
  const top = out.map(([u, v]: Pt): Pt => { const l = Math.hypot(u - c[0], v - c[1]) || 1; return [u - ((u - c[0]) / l) * inset, v - ((v - c[1]) / l) * inset] })
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; part.quad(F(...out[i], t0), F(...out[j], t0), F(...top[j], t), F(...top[i], t)) }
  const m = F(c[0], c[1], t)
  for (let i = 0; i < n; i++) part.tri(m, F(...top[i], t), F(...top[(i + 1) % n], t))
}

/** Capitals as the inscription has them: even-stroked, wide round letters, V for U. */
function glyph(ch: string): { pen: Pen; w: number } {
  const p = new Pen(), L = (...q: Pt[]) => { p.moveTo(q[0]); for (const v of q.slice(1)) p.lineTo(v); return p }
  switch (ch) {
    case 'A': L([0, 0], [0.33, 1], [0.66, 0]); L([0.12, 0.32], [0.54, 0.32]); return { pen: p, w: 0.66 }
    case 'C': p.moveTo([0.6, 0.8]).quadTo([0.45, 1], [0.32, 1], 1).quadTo([0, 1], [0, 0.5], 2).quadTo([0, 0], [0.32, 0], 2).quadTo([0.45, 0], [0.6, 0.2], 1); return { pen: p, w: 0.6 }
    case 'D': p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.28, 1]).quadTo([0.62, 1], [0.62, 0.5], 2).quadTo([0.62, 0], [0.28, 0], 2).lineTo([0, 0]); return { pen: p, w: 0.62 }
    case 'E': L([0.48, 1], [0, 1], [0, 0], [0.48, 0]); L([0, 0.52], [0.4, 0.52]); return { pen: p, w: 0.48 }
    case 'F': L([0.48, 1], [0, 1], [0, 0]); L([0, 0.52], [0.4, 0.52]); return { pen: p, w: 0.46 }
    case 'G': p.moveTo([0.6, 0.8]).quadTo([0.45, 1], [0.32, 1], 1).quadTo([0, 1], [0, 0.5], 2).quadTo([0, 0], [0.32, 0], 2).lineTo([0.62, 0.12]).lineTo([0.62, 0.45]).lineTo([0.38, 0.45]); return { pen: p, w: 0.64 }
    case 'H': L([0, 0], [0, 1]); L([0.6, 0], [0.6, 1]); L([0, 0.52], [0.6, 0.52]); return { pen: p, w: 0.6 }
    case 'I': L([0, 0], [0, 1]); return { pen: p, w: 0 }
    case 'L': L([0, 1], [0, 0], [0.46, 0]); return { pen: p, w: 0.46 }
    case 'M': L([0, 0], [0.06, 1], [0.38, 0.2], [0.7, 1], [0.76, 0]); return { pen: p, w: 0.76 }
    case 'N': L([0, 0], [0, 1], [0.6, 0], [0.6, 1]); return { pen: p, w: 0.6 }
    case 'O': case 'Q': p.circle([0.35, 0.5], 0.35, 0.5, 8); if (ch === 'Q') L([0.4, 0.2], [0.7, -0.08]); return { pen: p, w: 0.7 }
    case 'P': case 'R': p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.28, 1]).quadTo([0.54, 1], [0.54, 0.74], 1).quadTo([0.54, 0.48], [0.28, 0.48], 1).lineTo([0, 0.48]); if (ch === 'R') L([0.28, 0.48], [0.56, 0]); return { pen: p, w: 0.55 }
    case 'S': p.moveTo([0.5, 0.84]).lineTo([0.27, 1]).lineTo([0.03, 0.78]).lineTo([0.08, 0.6]).lineTo([0.46, 0.4]).lineTo([0.5, 0.2]).lineTo([0.27, 0]).lineTo([0, 0.16]); return { pen: p, w: 0.5 }
    case 'T': L([0, 1], [0.58, 1]); L([0.29, 1], [0.29, 0]); return { pen: p, w: 0.58 }
    case 'V': L([0, 1], [0.32, 0], [0.64, 1]); return { pen: p, w: 0.64 }
    case 'X': L([0, 0], [0.58, 1]); L([0, 1], [0.58, 0]); return { pen: p, w: 0.58 }
    case '.': L([0, 0], [0.001, 0.1]); return { pen: p, w: 0 }
  }
  return { pen: p, w: 0.25 }
}

/** `[text, cap height, baseline]` rows, centred. */
type Row = [string, number, number, number] // text, cap height, baseline height, width of the row
function inscription(gold: Part, F: Frame, rows: Row[], w0: number, detail: boolean) {
  for (const [text, h, v0, width] of rows) {
    if (!detail) { // a plain gilt bar per row
      const a = width / 2, b = h * 0.42, vm = v0 + h / 2
      for (const q of [[[-a, vm - b], [a, vm - b], [a, vm + b], [-a, vm + b]] as Pt[]]) {
        const c = q.map(([u, v]: Pt) => F(u, v, w0 + 0.04)), d = q.map(([u, v]: Pt) => F(u, v, w0 - 0.01))
        gold.quad(c[0], c[1], c[2], c[3]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; gold.quad(d[i], d[j], c[j], c[i]) }
      }
      continue
    }
    const line = new Pen(); let u = 0
    for (const ch of text) { const g = glyph(ch); line.add(g.pen, u); u += g.w + (ch === ' ' ? 0.12 : 0.3) }
    u -= 0.3
    strokes(gold, line.paths, { width: 0.2, depth: 0.025, place: (a: number, b: number, c: number) => F(((a - u / 2) * width) / u, v0 + b * h, w0 - 0.005 + c) })
  }
}

function pedestal(stone: Part, warm: Part, metal: Part, steps: Part, gold: Part, detail: boolean) {
  const Z = Z_STEP, SX = 0.92
  // Three octagonal steps; the map's ground already swells under them, so they are drawn a little high (see the header).
  const oct = (hx: number, hy: number, c: number): XY[] => [[hx - c, -hy], [hx, -hy + c], [hx, hy - c], [hx - c, hy], [-hx + c, hy], [-hx, hy - c], [-hx, -hy + c], [-hx + c, -hy]]
  for (let i = 0; i < 3; i++) {
    const g = i * 0.42, c = 1.7 - g * 0.6, top = 0.4 + i * 0.24, inner = oct(3.45 - g, 4.5 - g, 1.7 - (g + 0.42) * 0.6)
    const rings: [XY[], number][] = [[oct(3.9 - g, 4.95 - g, c), i ? 0.06 + i * 0.24 : 0], [oct(3.9 - g, 4.95 - g, c), top - 0.03], [oct(3.87 - g, 4.92 - g, c), top]]
    stack(steps, i < 2 ? [...rings, [inner, top]] : rings, i === 2) // each tread runs in under the next step
  }
  // Base with corner blocks, shaft, cornice that breaks forward over the consoles, plain attic.
  const P = (hx: number, hy: number, z: number, out = 0.2, len = 0.8): [XY[], number] => [ressaut(hx, hy, out, len), Z + z]
  stack(stone, [P(1.19, 2.33, -0.1), P(1.19, 2.33, 0.9), P(1.16, 2.3, 0.94), P(1.1, 2.24, 0.98, 0.2, 0.75), P(1.1, 2.24, 1.03, 0.2, 0.75)])
  stack(warm, [[ressaut(SX, 2.04, 0, 0), Z + 1.0], [ressaut(SX, 2.04, 0, 0), Z + 3.4]], false)
  const C = (d: number, z: number) => P(0.93 + d, 2.17 + d * 1.15, z, 0.12, 0.82 + d * 0.3)
  stack(stone, detail
    ? [C(0.055, 3.2), C(0.07, 3.25), C(0.07, 3.38), C(0.1, 3.43), C(0.12, 3.52), C(0.21, 3.58), C(0.23, 3.69), C(0.28, 3.75), C(0.28, 3.82)]
    : [C(0.055, 3.2), C(0.075, 3.4), C(0.23, 3.6), C(0.28, 3.82)], false)
  const under = C(0.055, 3.2)[0].map(([x, y]: XY): V3 => [x, y, Z + 3.2])
  for (const q of [[0, 1, 2, 3], [3, 4, 9, 10], [4, 5, 6, 7], [10, 11, 0, 3], [4, 7, 8, 9]]) stone.quad(under[q[3]], under[q[2]], under[q[1]], under[q[0]])
  stack(metal, [C(0.28, 3.82), C(0.05, 3.88)])
  const at = (d: number, z: number): [XY[], number] => [ressaut(1.03 - d, 2.3 - d, 0, 0), Z + z]
  stack(stone, [at(0, 3.75), at(0, 4.2)], false)
  // The metal cover, a low hipped roof the hooves stand on.
  metal.cap(ressaut(1.06, 2.33, 0, 0).map(([x, y]: XY): V3 => [x, y, Z + 4.2]), false)
  stack(metal, [at(-0.03, 4.2), at(-0.03, 4.25), at(0.5, 4.36)])
  for (const s of [-1, 1]) {
    const F: Frame = (u: number, v: number, w: number) => [s * (SX + w), s * u, Z + v]
    // The four scroll consoles: lion mask above, scaled neck, acanthus and a big volute at the foot.
    const prof: Pt[] = detail
      ? [[0, 1.0], [0.3, 1.02], [0.41, 1.1], [0.45, 1.22], [0.42, 1.36], [0.33, 1.47], [0.3, 1.62], [0.3, 1.8], [0.24, 1.98], [0.17, 2.2], [0.15, 2.5], [0.18, 2.72], [0.25, 2.86], [0.3, 3.02], [0.3, 3.2], [0.27, 3.32], [0, 3.32]]
      : [[0, 1.0], [0.3, 1.02], [0.45, 1.2], [0.3, 1.52], [0.29, 1.8], [0.16, 2.3], [0.18, 2.72], [0.3, 3.0], [0.27, 3.32], [0, 3.32]]
    for (const q of [-1, 1]) {
      const u0 = q * 1.68, hw = 0.29
      for (let i = 0; i < prof.length - 1; i++) {
        const [a, b] = [prof[i], prof[i + 1]], A = (u: number, p: Pt): V3 => F(u, p[1], p[0])
        stone.quad(A(u0 - hw, a), A(u0 + hw, a), A(u0 + hw, b), A(u0 - hw, b))
        if (i > 0 && i < prof.length - 2) for (const e of [-1, 1]) { const m: V3[] = [F(u0 + e * hw, a[1], 0), A(u0 + e * hw, a), A(u0 + e * hw, b), F(u0 + e * hw, b[1], 0)]; e > 0 ? stone.quad(m[0], m[3], m[2], m[1]) : stone.quad(m[0], m[1], m[2], m[3]) }
        else for (const e of [-1, 1]) { const t = i === 0 ? [F(u0 + e * hw, a[1], 0), A(u0 + e * hw, b), F(u0 + e * hw, b[1], 0), A(u0 + e * hw, b)] : [F(u0 + e * hw, a[1], 0), A(u0 + e * hw, a), F(u0 + e * hw, b[1], 0), A(u0 + e * hw, a)]; const o = add3(F(u0, a[1], 0.1), [0, s * e * 9, 0]); triOut(stone, t[0], t[1], t[2], o) }
      }
    }
    for (const q of [-1, 1]) {
      blob(stone, F, [q * 1.68, 3.02, 0.24], [0.27, 0.29, 0.17], detail ? 10 : 6, detail ? 6 : 4)
      if (detail) {
        blob(stone, F, [q * 1.68, 2.93, 0.38], [0.12, 0.12, 0.11], 8, 5) // muzzle
        blob(stone, F, [q * 1.68, 3.1, 0.37], [0.17, 0.06, 0.06], 8, 4) // brow
        blob(stone, F, [q * 1.68, 1.72, 0.27], [0.24, 0.34, 0.1], 10, 5) // acanthus
        for (const e of [-1, 1]) blob(stone, F, [q * 1.68 + e * 0.29, 1.22, 0.26], [0.05, 0.15, 0.13], 8, 5) // eyes of the volutes
      }
    }
    // The inscription cartouche: a scrolled shield, wider at the ears.
    const half: Pt[] = [[0, 1.42], [0.3, 1.46], [0.62, 1.62], [0.8, 1.86], [0.84, 2.02], [1.0, 2.04], [1.02, 2.5], [0.88, 2.58], [0.84, 2.78], [0.55, 2.86], [0.3, 2.98], [0, 3.02]]
    const shape: Pt[] = [...half, ...half.slice(1, -1).reverse().map(([u, v]: Pt): Pt => [-u, v])]
    plate(stone, F, shape, -0.02, 0.13, 0.06)
    if (detail) { // the shell and mask at its head and foot
      plate(stone, F, [[-0.26, 2.9], [0.26, 2.9], [0.2, 3.08], [0, 3.16], [-0.2, 3.08]], 0, 0.2, 0.06)
      plate(stone, F, [[-0.2, 1.52], [-0.13, 1.36], [0, 1.3], [0.13, 1.36], [0.2, 1.52]], 0, 0.2, 0.05)
    }
    inscription(gold, F, s > 0
      ? [['FRID. AVGVSTVS I.', 0.155, 2.62, 1.06], ['DVX SAXONIAE S.R.I.PRINCEPS', 0.1, 2.43, 1.42], ['ELECTOR ARCHIMARESCHALCVS', 0.1, 2.26, 1.46], ['IDEMQVE REX POLONIAE', 0.1, 2.09, 1.08], ['AVGVSTVS II.', 0.13, 1.87, 0.76]]
      : [['FRID. AVGVSTI II', 0.155, 2.62, 1.0], ['DVCIS SAXON. S.R.I.ELECTORIS', 0.1, 2.43, 1.42], ['NEC NON REGIS POLONIAE CVRA', 0.1, 2.27, 1.46], ['PATRI ET ANTECESSORI', 0.1, 2.11, 1.06], ['POSITVM.', 0.08, 1.96, 0.42], ['A.D.MDCCXXXVI.', 0.12, 1.76, 0.8]], 0.13, detail)
    // The crowned arms on both ends, in a sunk field between two ornamented strips.
    const E: Frame = (u: number, v: number, w: number) => [-s * u, s * (2.04 + w), Z + v]
    if (s > 0) {
      const arms: Pt[] = [[0, 1.5], [0.25, 1.62], [0.42, 1.9], [0.5, 2.3], [0.42, 2.62], [0.28, 2.8], [0, 2.86], [-0.28, 2.8], [-0.42, 2.62], [-0.5, 2.3], [-0.42, 1.9], [-0.25, 1.62]]
      plate(stone, E, arms, -0.02, 0.1, 0.05)
      plate(stone, E, Array.from({ length: 10 }, (_: unknown, i: number): Pt => [0.24 * Math.cos((TAU * i) / 10), 2.3 + 0.32 * Math.sin((TAU * i) / 10)]), 0.09, 0.2, 0.08)
    } else {
      // The south end: a plain shield with the gilt AR monogram under the crown.
      plate(stone, E, [[-0.12, 1.5], [0.12, 1.5], [0.38, 1.72], [0.44, 2.2], [0.4, 2.72], [0, 2.86], [-0.4, 2.72], [-0.44, 2.2], [-0.38, 1.72]], -0.02, 0.12, 0.05)
      const ar = new Pen()
      ar.moveTo([-0.3, 1.74]).quadTo([-0.18, 1.72], [-0.1, 2.0], 3).lineTo([0.04, 2.58]).lineTo([0.2, 1.95]).quadTo([0.26, 1.74], [0.36, 1.8], 3)
      ar.moveTo([-0.06, 2.12]).lineTo([0.16, 2.12])
      ar.moveTo([-0.2, 1.72]).lineTo([-0.2, 2.48]).quadTo([0.16, 2.62], [0.18, 2.36], 3).quadTo([0.16, 2.16], [-0.18, 2.14], 3).lineTo([0.24, 1.7])
      strokes(gold, ar.paths, { width: detail ? 0.06 : 0.1, depth: 0.05, place: (u: number, v: number, w: number) => E(u * 0.72, 2.18 + (v - 2.18) * 0.8, w + 0.115) })
    }
    plate(stone, E, [[-0.2, 2.86], [0.2, 2.86], [0.27, 3.12], [0.13, 3.18], [0, 3.22], [-0.13, 3.18], [-0.27, 3.12]], 0.05, 0.2, 0.06)
    if (detail) for (const q of [-1, 1]) {
      plate(stone, E, [[q * 0.8 - 0.07, 1.3], [q * 0.8 + 0.07, 1.3], [q * 0.8 + 0.07, 3.1], [q * 0.8 - 0.07, 3.1]], -0.02, 0.06, 0.02)
      const leaf: Pt[] = q > 0 ? [[0.3, 1.72], [0.62, 1.95], [0.68, 2.3], [0.58, 2.62], [0.44, 2.3]] : [[-0.3, 1.72], [-0.44, 2.3], [-0.58, 2.62], [-0.68, 2.3], [-0.62, 1.95]]
      plate(stone, E, leaf, 0, 0.16, 0.05)
      plate(stone, E, [[q * 0.6 - 0.07, 1.3], [q * 0.6 + 0.07, 1.3], [q * 0.6 + 0.04, 1.55], [q * 0.6 - 0.04, 1.55]], -0.02, 0.08, 0.02)
    }
  }
}
/** A low-poly ellipsoid on a side face: centre and radii in (u, v, w). */
function blob(part: Part, F: Frame, c: V3, r: V3, n: number, rows: number) {
  const at = (i: number, j: number): V3 => {
    const a = (TAU * i) / n, t = -Math.PI / 2 + (Math.PI * j) / rows
    return F(c[0] + r[0] * Math.cos(t) * Math.cos(a), c[1] + r[1] * Math.sin(t), c[2] + r[2] * Math.cos(t) * Math.sin(a))
  }
  const o = F(...c), nrm = (p: V3): V3 => {
    const q = F(c[0] + r[0], c[1], c[2]), ax = Math.abs(q[0] - o[0]) > 1e-6 ? 0 : 2 // which model axis carries u
    const rx = ax === 0 ? r[0] : r[2], ry = ax === 0 ? r[2] : r[0], v = [(p[0] - o[0]) / rx ** 2, (p[1] - o[1]) / ry ** 2, (p[2] - o[2]) / r[1] ** 2], l = Math.hypot(...v) || 1
    return [v[0] / l, v[1] / l, v[2] / l]
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
    const a = at(i, j), b = at(i + 1, j), d = at(i + 1, j + 1), e = at(i, j + 1)
    if (j > 0) part.tri(a, b, d, undefined, undefined, undefined, [nrm(a), nrm(b), nrm(d)])
    if (j < rows - 1) part.tri(a, d, e, undefined, undefined, undefined, [nrm(a), nrm(d), nrm(e)])
  }
}
function triOut(part: Part, a: V3, b: V3, c: V3, away: V3) {
  const n = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
  const s = n[0] * (away[0] - a[0]) + n[1] * (away[1] - a[1]) + n[2] * (away[2] - a[2])
  if (s >= 0) part.tri(a, b, c); else part.tri(a, c, b)
}

// ===== Build ================================================================
export function buildGoldenerReiter(detail: boolean) {
  const gold = new Part(), deep = new Part(), stone = new Part(), warm = new Part(), metal = new Part(), steps = new Part()
  const f = statue(detail), t0 = performance.now(), log: string[] = []
  const near = (c: V3, r: number, w: number) => (p: V3) => (Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) < r ? w : 1)
  const chestW = (p: V3) => Math.max(faceW(p), p[2] > 2 && p[2] < 2.75 && Math.abs(p[0]) < 0.36 ? (detail ? 3 : 1) : 1)
  const headW = near([0, 1.42, 2.4], 0.5, detail ? 5 : 4), faceW = near([0, 0.2, 3.05], 0.25, detail ? 14 : 10)
  const legs = (p: V3) => (p[1] > 1.55 || p[2] < 0.35 ? 3 : headW(p))
  const go = (name: string, part: Part, g: Field, o: Field[], lo: V3, hi: V3, cell: number, tris: number, w: (p: V3) => number) => log.push(`${name} ${sculpt(part, g, o, lo, hi, cell, tris, detail ? 0.012 : 0.03, w)}`)
  const d = detail
  go('horse', gold, f.horse, [f.dress, f.king, f.strands], [-0.75, -1.2, -0.12], [0.75, 2.2, 3.05], d ? 0.02 : 0.03, d ? 8800 : 1650, legs)
  go('king', gold, f.king, [f.dress, f.horse], [-0.9, -0.2, 0.75], [0.9, 1.6, 3.35], d ? 0.0145 : 0.024, d ? 11000 : 1200, chestW)
  go('strands', deep, f.strands, [f.horse], [-0.4, -2.05, -0.15], [0.4, 1.6, 2.95], d ? 0.018 : 0.028, d ? 4600 : 400, () => 1)
  go('dress', deep, f.dress, [f.horse, f.king], [-0.75, -0.65, 0.95], [0.75, 1.35, 3.4], d ? 0.016 : 0.028, d ? 6000 : 680, () => 1)
  go('gear', gold, f.gear, [f.horse, f.king, f.dress], [-0.9, -0.3, 0.6], [0.9, 1.6, 2.35], d ? 0.013 : 0.018, d ? 1300 : 270, () => 1)
  pedestal(stone, warm, metal, steps, gold, detail)
  if (process.env.LOG) console.log(log.join(', '), 'stone', stone.triangles, 'steps', steps.triangles, `${((performance.now() - t0) / 1000).toFixed(1)} s`)
  return { gold, deep, stone, warm, metal, steps }
}

if (import.meta.main) for (const detail of [false, true]) {
  const m = buildGoldenerReiter(detail)
  // Night: spotlights on the plaza make the gilding glow; the pedestal gets the warm spill (2008, 2014-2016, 2024 photos).
  const onGold = (p: V3, n: V3) => (p[2] < Z_ATTIC ? 0.7 : n[2] > 0.75 ? 0.55 : 0.95)
  const onStone = (p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.45 + 0.35 * Math.max(0, Math.min(1, (p[2] - 0.5) / 4)))
  const glb = writeGlb('dresden-goldener-reiter', [
    { part: m.gold, material: { ...finish('gilding', 0xd8ba70, 0.4), floodlight: onGold } },
    { part: m.deep, material: { ...finish('gilding-deep', 0xb8954e, 0.5), floodlight: onGold } },
    { part: m.stone, material: { ...finish('sandstone-black', 0x5d564e), floodlight: onStone } },
    { part: m.warm, material: { ...finish('sandstone-old', 0x6e6455), floodlight: onStone } },
    { part: m.metal, material: finish('lead-cover', 0x8a8d90) },
    { part: m.steps, material: finish('step-stone', 0x9a9186) },
  ])
  const path = `models/dresden-goldener-reiter${detail ? '.detail' : ''}.glb`
  writeFileSync(path, glb)
  console.log(`${path}: ${Object.values(m).reduce((q: number, p: Part) => q + p.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
