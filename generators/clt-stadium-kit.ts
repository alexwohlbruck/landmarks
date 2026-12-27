/**
 * Shared pieces for Charlotte's small stadiums (clt-memorial-stadium,
 * clt-irwin-belk-stadium, clt-jerry-richardson-stadium): raked stands lofted
 * between a front and a back line, floodlight masts, video boards, hipped
 * roofs and flush wall panels. Map frame: x east, y north, z up, metres.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { materialLimit } from './palette'
import { box, prism, quad, triangulate, type XY } from './dc-nationals-park'

export { prism, quad, triangulate, type XY }

const AX: [V3, V3, V3] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
export const mix = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]

/** An axis-aligned block; `top` takes the roof if it differs from the walls. */
export function block(side: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, top: Part = side, bottom = false) {
  prism([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, side, top)
  if (bottom) quad(side, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
}

/** A plan outline as a building: walls, a slightly proud coping, a flat roof. */
export function building(poly: XY[], z0: number, z1: number, wall: Part, coping: Part, roof: Part) {
  prism(poly, z0, z1 - 0.45, wall, null)
  prism(poly, z1 - 0.45, z1, coping, roof)
}

/** A flush panel on the wall from `a` to `b` (outside to the right walking a→b), s along it, optionally round-headed. */
export function panel(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, off = 0.05, arch = false) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: V3 = [u[1], -u[0], 0]
  const P = (s: number, z: number): V3 => [a[0] + u[0] * s + n[0] * off, a[1] + u[1] * s + n[1] * off, z]
  if (!arch) return quad(p, [P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1)], n)
  const r = (s1 - s0) / 2, c = (s0 + s1) / 2, spring = z1 - r, N = 8
  quad(p, [P(s0, z0), P(s1, z0), P(s1, spring), P(s0, spring)], n)
  for (let i = 0; i < N; i++) {
    const t0 = (Math.PI * i) / N, t1 = (Math.PI * (i + 1)) / N
    const A = P(c + r * Math.cos(t0), spring + r * Math.sin(t0)), B = P(c + r * Math.cos(t1), spring + r * Math.sin(t1))
    quad(p, [P(c, spring), A, B, B], n)
  }
}

/** Evenly spaced panels along a wall between s0 and s1. */
export function panels(p: Part, a: XY, b: XY, s0: number, s1: number, n: number, w: number, z0: number, z1: number, arch = false) {
  for (let i = 0; i < n; i++) { const c = s0 + ((s1 - s0) * (i + 0.5)) / n; panel(p, a, b, c - w / 2, c + w / 2, z0, z1, 0.05, arch) }
}

/** A hipped roof with its eave soffit; the ridge runs along the longer side. */
export function hip(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const w = x1 - x0, d = y1 - y0, h = Math.min(w, d) / 2
  const A: V3 = w >= d ? [x0 + h, y0 + h, z1] : [x0 + h, y0 + h, z1], B: V3 = w >= d ? [x1 - h, y0 + h, z1] : [x0 + h, y1 - h, z1]
  const c: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]
  if (w >= d) {
    quad(p, [c[0], c[1], B, A], [0, -1, 1]); quad(p, [c[2], c[3], A, B], [0, 1, 1])
    quad(p, [c[1], c[2], B, B], [1, 0, 1]); quad(p, [c[3], c[0], A, A], [-1, 0, 1])
  } else {
    quad(p, [c[1], c[2], B, A], [1, 0, 1]); quad(p, [c[3], c[0], A, B], [-1, 0, 1])
    quad(p, [c[0], c[1], A, A], [0, -1, 1]); quad(p, [c[2], c[3], B, B], [0, 1, 1])
  }
  quad(p, c, [0, 0, -1])
}

export type Pair = { f: XY; b: XY }
/** Split each long bay of a stand so that no section is wider than `max` at the front. */
export function subdivide(pairs: Pair[], max: number): Pair[] {
  const out: Pair[] = [pairs[0]]
  for (let i = 1; i < pairs.length; i++) {
    const A = pairs[i - 1], B = pairs[i], n = Math.max(1, Math.round(Math.hypot(B.f[0] - A.f[0], B.f[1] - A.f[1]) / max))
    for (let k = 1; k <= n; k++) out.push({ f: mix(A.f, B.f, k / n), b: mix(A.b, B.b, k / n) })
  }
  return out
}

/**
 * A raked stand between front points `f` and back points `b`, rising from
 * `zf` to `zb(p)`. Low: one plane per section; with `rows`, real steps.
 * `riser` colours the step fronts apart, for coloured benches on bare metal.
 * `aisle` draws a pale stair strip up each section line in the list.
 */
export function rake(pairs: Pair[], zf: number, zb: (p: XY) => number, seat: (i: number) => Part, rows: number, aisle: Part | null, isAisle: (i: number) => boolean, aisleW = 1.3, riser: (i: number) => Part = seat) {
  const at = (q: Pair, t: number, z = zf + (zb(q.b) - zf) * t): V3 => v3(mix(q.f, q.b, t), z)
  for (let i = 0; i < pairs.length - 1; i++) {
    const A = pairs[i], B = pairs[i + 1], part = seat(i)
    const front: V3 = [A.f[0] + B.f[0] - A.b[0] - B.b[0], A.f[1] + B.f[1] - A.b[1] - B.b[1], 0]
    if (!rows) quad(part, [at(A, 0), at(B, 0), at(B, 1), at(A, 1)], [front[0], front[1], 60])
    else for (let k = 0; k < rows; k++) {
      const t0 = k / rows, t1 = (k + 1) / rows, zA0 = zf + (zb(A.b) - zf) * t0, zA1 = zf + (zb(A.b) - zf) * t1, zB0 = zf + (zb(B.b) - zf) * t0, zB1 = zf + (zb(B.b) - zf) * t1
      quad(riser(i), [at(A, t0, zA0), at(B, t0, zB0), at(B, t0, zB1), at(A, t0, zA1)], front)
      quad(part, [at(A, t0, zA1), at(B, t0, zB1), at(B, t1, zB1), at(A, t1, zA1)], [0, 0, 1])
    }
  }
  if (aisle) for (let i = 0; i < pairs.length; i++) {
    if (!isAisle(i)) continue
    const q = pairs[i], d = Math.hypot(q.b[0] - q.f[0], q.b[1] - q.f[1]), n: XY = [-(q.b[1] - q.f[1]) / d * aisleW / 2, (q.b[0] - q.f[0]) / d * aisleW / 2]
    const lift = rows ? (zb(q.b) - zf) / rows + 0.06 : 0.12
    const S = (t: number, s: number): V3 => { const p = at(q, t); return [p[0] + n[0] * s, p[1] + n[1] * s, p[2] + lift] }
    quad(aisle, [S(0, -1), S(0, 1), S(1, 1), S(1, -1)], [q.f[0] - q.b[0], q.f[1] - q.b[1], 30])
  }
}

/** A vertical wall along a polyline, facing `side` (+1 right of travel, -1 left). */
export function wall(p: Part, line: XY[], z0: number, z1: (p: XY) => number, side: 1 | -1) {
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1]
    quad(p, [v3(a, z0), v3(b, z0), v3(b, z1(b)), v3(a, z1(a))], [(b[1] - a[1]) * side, -(b[0] - a[0]) * side, 0])
  }
}

/** The triangular end wall of a stand. */
export function endWall(p: Part, q: Pair, z0: number, zf: number, zb: number, hint: V3) {
  quad(p, [v3(q.f, z0), v3(q.b, z0), v3(q.b, zb), v3(q.f, zf)], hint)
}

/** Posts and a top rail along a line (detail models). */
export function railing(p: Part, line: XY[], z: (p: XY) => number, step = 4, h = 1.1) {
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 0.3) continue
    const u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], n: V3 = [-u[1], u[0], 0], m = mix(a, b, 0.5)
    box(p, [m[0], m[1], z(m) + h], [u, n, [0, 0, 1]], [L / 2, 0.06, 0.06], true)
    const k = Math.max(1, Math.round(L / step))
    for (let j = 0; j < k; j++) { const c = mix(a, b, j / k); box(p, [c[0], c[1], z(c) + h / 2], [u, n, [0, 0, 1]], [0.06, 0.06, h / 2]) }
  }
}

/**
 * A floodlight mast: a tapered pole and a rack of lamps facing `aim`. `lamps`
 * is the lenses alone, a light: give it `FLOODLIGHT`, never a `window` or
 * `glass` part, which would mirror the sky.
 */
export function mast(pole: Part, lamps: Part, at: XY, aim: XY, z0: number, z1: number, detail: boolean, w = 6.2) {
  const n = detail ? 8 : 5, R0 = 0.5, R1 = 0.3, h = 3, zp = z1 - h
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [at[0] + r * Math.cos(a), at[1] + r * Math.sin(a), z] })
  pole.loft([ring(R0, z0), ring(R1, z1 - 0.4)])
  const L = Math.hypot(aim[0] - at[0], aim[1] - at[1]), f: V3 = [(aim[0] - at[0]) / L, (aim[1] - at[1]) / L, 0], s: V3 = [-f[1], f[0], 0], ax: [V3, V3, V3] = [s, f, [0, 0, 1]]
  const C = (a: number, b: number, z: number): V3 => [at[0] + s[0] * a + f[0] * b, at[1] + s[1] * a + f[1] * b, z]
  if (!detail) {
    box(pole, C(0, 0.5, zp + h / 2), ax, [w / 2, 0.3, h / 2], true)
    box(lamps, C(0, 0.82, zp + h / 2), ax, [w / 2 - 0.25, 0.05, h / 2 - 0.25])
    return
  }
  for (let r = 0; r < 3; r++) {
    const z = zp + 0.45 + r * 1.05
    box(pole, C(0, 0.45, z), ax, [w / 2, 0.1, 0.1], true)
    for (let c = 0; c < 8; c++) {
      const a = -w / 2 + (w * (c + 0.5)) / 8
      box(pole, C(a, 0.72, z), ax, [0.29, 0.2, 0.36], true)
      box(lamps, C(a, 0.95, z), ax, [0.24, 0.05, 0.3])
    }
  }
}

export type Mat = { part: Part; material: MaterialSpec }
/** Write the low or detail GLB, holding it to its budget. */
export async function writeLod(id: string, name: string, mats: Mat[], extras: Record<string, unknown>, detail: boolean, shift = 0) {
  // Raise (or lower) everything but the feet at z = 0, to stand the model on its real lowest ground.
  if (shift) for (const { part } of mats) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 0.01) part.pos[i] += shift
  const used = mats.filter((m) => m.part.triangles > 0), tris = used.reduce((s, m) => s + m.part.triangles, 0)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  const [maxT, maxB] = detail ? [40000, 1.5e6] : [6500, 250e3]
  // The map's own ground (grass, path, path-casing) comes on top of a model's own materials.
  const own = used.filter((m) => !/^(grass|path)(-|$)/.test(m.material.name))
  if (tris > maxT || glb.length > maxB || own.length > materialLimit(own.map((m) => m.material.name), detail)) throw new Error(`${id}: over budget: ${tris} triangles, ${glb.length} bytes, ${used.length} materials`)
  await Bun.write(new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(id, detail ? 'detail' : 'low', tris, 'triangles', glb.length, 'bytes')
}
