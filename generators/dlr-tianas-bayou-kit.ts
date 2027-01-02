/**
 * What the two Tiana's Bayou Adventures share, for dlr-tianas-bayou-adventure.ts and wdw-tianas-bayou-adventure.ts:
 * the planted rock, the Tiana's Foods water tower with its tiara, the mill at the pond, the drop, and the lettering.
 *
 * The rock is a solid grown from a measured height grid: each ledge gets a lip that hangs over the face below it, as the
 * real planted shelves do, and the faces are folded. It is meshed and simplified by dlr-big-thunder-rock.ts.
 */
import { dropSpecks, noise, paint, sample, simplify, surfaceNets, type Relief } from './dlr-big-thunder-rock'
import { Pen, strokes, type Pt } from './lettering'
import { cross, len, sub, type Part, type V3 } from './mesh'

export const unit = (v: V3): V3 => { const l = len(v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const clamp = (x: number) => Math.max(0, Math.min(1, x))
export type Place = (u: number, v: number, w: number) => V3
/** A value along a table of [place, value]. */
export const along = (u: number, T: [number, number][]) => { let i = 0; while (i + 2 < T.length && T[i + 1][0] < u) i++; const [a, b] = [T[i], T[i + 1]]; return a[1] + (b[1] - a[1]) * clamp((u - a[0]) / (b[0] - a[0])) }

// ------------------------------------------------------------------------------------------------- shapes
/** A flat face wound to look along `want`. */
export function face(p: Part, q: V3[], want: V3) {
  const r = dot(cross(sub(q[1], q[0]), sub(q[2], q[0])), want) < 0 ? [...q].reverse() : q
  for (let i = 1; i < r.length - 1; i++) if (len(cross(sub(r[i], r[0]), sub(r[i + 1], r[0]))) > 1e-6) p.tri(r[0], r[i], r[i + 1])
}
/** Triangles of a simple polygon, by ears. */
function ears(P: Pt[]): [number, number, number][] {
  const area = P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0), idx = P.map((_, i) => i), out: [number, number, number][] = []
  if (area < 0) idx.reverse()
  const turn = (a: Pt, b: Pt, c: Pt) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (idx.length > 3) {
    let cut = 0
    for (let i = 0; i < idx.length; i++) {
      const [a, b, c] = [idx[(i + idx.length - 1) % idx.length], idx[i], idx[(i + 1) % idx.length]]
      if (turn(P[a], P[b], P[c]) > 1e-9 && idx.every((k) => k === a || k === b || k === c || turn(P[a], P[b], P[k]) < 0 || turn(P[b], P[c], P[k]) < 0 || turn(P[c], P[a], P[k]) < 0)) { cut = i; break }
    }
    out.push([idx[(cut + idx.length - 1) % idx.length], idx[cut], idx[(cut + 1) % idx.length]]); idx.splice(cut, 1)
  }
  out.push([idx[0], idx[1], idx[2]])
  return out
}
/** A block over an outline, from z0 to a flat roof at z1. */
export function block(wall: Part, roof: Part, P: Pt[], z0: number, z1: number) {
  const area = P.reduce((s, a, i) => { const q = P[(i + 1) % P.length]; return s + a[0] * q[1] - q[0] * a[1] }, 0)
  P.forEach((a, i) => { const b = P[(i + 1) % P.length], n: V3 = area > 0 ? [b[1] - a[1], a[0] - b[0], 0] : [a[1] - b[1], b[0] - a[0], 0]; face(wall, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], n) })
  for (const t of ears(P)) face(roof, t.map((i): V3 => [P[i][0], P[i][1], z1]), [0, 0, 1])
}
/** A flat plate in the plane of `place`, from w0 to w1; its back only if asked for. */
export function plate(p: Part, P: Pt[], w0: number, w1: number, place: Place, back = false, sides = true) {
  const out = unit(sub(place(0, 0, 1), place(0, 0, 0)))
  for (const t of ears(P)) { face(p, t.map((i) => place(P[i][0], P[i][1], w1)), out); if (back) face(p, t.map((i) => place(P[i][0], P[i][1], w0)), [-out[0], -out[1], -out[2]]) }
  if (!sides) return
  const area = P.reduce((s, a, i) => { const q = P[(i + 1) % P.length]; return s + a[0] * q[1] - q[0] * a[1] }, 0)
  P.forEach((a, i) => { const b = P[(i + 1) % P.length], n = area > 0 ? [b[1] - a[1], a[0] - b[0]] : [a[1] - b[1], b[0] - a[0]]; face(p, [place(a[0], a[1], w0), place(b[0], b[1], w0), place(b[0], b[1], w1), place(a[0], a[1], w1)], sub(place(n[0], n[1], 0), place(0, 0, 0))) })
}
export const rect = (u0: number, v0: number, u1: number, v1: number): Pt[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
/** A straight member of square section between two points; `ends` closes it. */
export function bar(p: Part, a: V3, b: V3, w: number, h = w, ends = true) {
  const d = unit(sub(b, a)), s = unit(Math.abs(d[2]) > 0.95 ? [1, 0, 0] : cross(d, [0, 0, 1])), t = cross(s, d)
  const c = (q: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(add(q, s, (i * w) / 2), t, (j * h) / 2)), A = c(a), B = c(b)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(p, [A[i], A[j], B[j], B[i]], add(add(A[i], A[j]), a, -2)) }
  if (ends) { face(p, A, [-d[0], -d[1], -d[2]]); face(p, B, d) }
}
/** A round boulder: a lumpy ball of 20 or 80 faces, its normals smooth. */
export function boulder(p: Part, c: V3, r: V3, seed: number, fine: boolean) {
  const g = (1 + Math.sqrt(5)) / 2, V: V3[] = ([[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]] as V3[]).map(unit)
  let F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]
  if (fine) F = F.flatMap(([a, b, d]) => { const m = [[a, b], [b, d], [d, a]].map(([i, j]) => V.push(unit(add(V[i], V[j]))) - 1); return [[a, m[0], m[2]], [b, m[1], m[0]], [d, m[2], m[1]], m] })
  const turn = seed * 2.4, cs = Math.cos(turn), sn = Math.sin(turn)
  const at = (v: V3): V3 => { const k = 0.86 + 0.3 * noise(v[0] * 1.3 + seed * 7.1, v[1] * 1.3 + v[2] * 1.7 + seed), x = v[0] * r[0] * k, y = v[1] * r[1] * k; return [c[0] + x * cs - y * sn, c[1] + x * sn + y * cs, c[2] + v[2] * r[2] * k] }
  const N = (v: V3): V3 => { const x = v[0] / r[0], y = v[1] / r[1]; return unit([x * cs - y * sn, x * sn + y * cs, v[2] / r[2]]) }
  // What lies under the boulder is buried.
  for (const [a, b, d] of F) if (V[a][2] + V[b][2] + V[d][2] > -1.9) p.tri(at(V[a]), at(V[b]), at(V[d]), undefined, undefined, undefined, [N(V[a]), N(V[b]), N(V[d])])
}

// ----------------------------------------------------------------------------------------------- the rock
export interface Growth {
  /** Grid step, m; faces to keep; how far a planted lip hangs out, how thick it is, and how deep the folds of the faces are. */
  h: number; faces: number; out: number; lip: number; fold: number
  /** What is cut away, negative inside, m. */
  bore?: (x: number, y: number, z: number) => number
  weight?: (p: V3) => number
}
/** The height of the rock at a place, model metres. */
export const read = (R: Relief, H: Float32Array, x: number, y: number) => {
  const u = Math.max(0, Math.min(R.nx - 1.001, (x - R.x0) / R.step)), v = Math.max(0, Math.min(R.ny - 1.001, (y - R.y0) / R.step)), p = Math.floor(u), q = Math.floor(v), s = u - p, t = v - q, c = q * R.nx + p
  return (H[c] * (1 - s) + H[c + 1] * s) * (1 - t) + (H[c + R.nx] * (1 - s) + H[c + R.nx + 1] * s) * t
}
/** The highest rock within `r` metres of each cell. */
function spread(R: Relief, H: Float32Array, r: number): Float32Array {
  const k = Math.ceil(r / R.step), O = H.slice()
  for (let j = 0; j < R.ny; j++) for (let i = 0; i < R.nx; i++) for (let b = -k; b <= k; b++) for (let a = -k; a <= k; a++) {
    if (Math.hypot(a, b) * R.step > r + 0.01 || i + a < 0 || i + a >= R.nx || j + b < 0 || j + b >= R.ny) continue
    O[j * R.nx + i] = Math.max(O[j * R.nx + i], H[(j + b) * R.nx + i + a])
  }
  return O
}
/** Grows and paints the rock. `skin` picks the part for a face: its middle, its normal, and how far it lies under the edge of the ledge over it. */
export function rock(R: Relief, H: Float32Array, o: Growth, skin: (c: V3, n: V3, under: number) => Part, crease: number) {
  const D = spread(R, H, o.out), wide = spread(R, H, 1), top = H.reduce((m, h) => Math.max(m, h), 0) + 2, x1 = R.x0 + (R.nx - 1) * R.step, y1 = R.y0 + (R.ny - 1) * R.step
  const S = sample([R.x0 - 1.5, R.y0 - 1.5, -1.6, x1 + 1.5, y1 + 1.5, top], o.h, o.h, (x, y, z) => {
    if (x < R.x0 || x > x1 || y < R.y0 || y > y1) return 0.5
    const h = read(R, H, x, y), d = read(R, D, x, y)
    return 0.5 - Math.max(clamp((h - z) / o.h + 0.5), clamp((d - z) / o.h + 0.5) * clamp((z - d + o.lip) / o.h + 0.5))
  })
  // Two passes of a [1 2 1] filter along each axis round it all off; the folds and the cuts come after.
  for (let pass = 0; pass < 2; pass++) for (const [step, n] of [[1, S.nx], [S.nx, S.ny], [S.nx * S.ny, S.nz]]) {
    const c = S.d.slice()
    for (let i = 0; i < c.length; i++) { const a = Math.floor(i / step) % n; if (a && a < n - 1) S.d[i] = (c[i - step] + 2 * c[i] + c[i + step]) / 4 }
  }
  for (let k = 0, i = 0; k < S.nz; k++) for (let j = 0; j < S.ny; j++) for (let e = 0; e < S.nx; e++, i++) {
    const x = S.x0 + e * o.h, y = S.y0 + j * o.h, z = S.z0 + k * o.h
    if (Math.abs(S.d[i]) < 0.49) S.d[i] += o.fold * (Math.abs(noise(x / 1.5 + 9, y / 1.5) - 0.5) * 2 - 0.42)
    if (o.bore) S.d[i] = Math.max(S.d[i], Math.min(0.5, -o.bore(x, y, z)))
  }
  const m = simplify(dropSpecks(surfaceNets(S), 200), o.faces, o.weight)
  paint(m, (c, n) => skin(c, n, n[2] > 0.5 ? 0 : read(R, wide, c[0] - n[0] * 0.3, c[1] - n[1] * 0.3) - c[2]), crease)
}

// ------------------------------------------------------------------------------------------------ letters
const pen = (f: (p: Pen) => void) => { const p = new Pen(); f(p); return p.paths }
/** Capitals 1 high, each with its width: a broad poster sans with low waists, as on the ride's banner and its tower. */
const CAPS: Record<string, [number, (n: number) => Pt[][]]> = {
  A: [0.74, () => pen((p) => p.moveTo([0, 0]).lineTo([0.37, 1]).lineTo([0.74, 0]).moveTo([0.12, 0.3]).lineTo([0.62, 0.3]))],
  B: [0.56, (n) => pen((p) => p.moveTo([0, 0.52]).lineTo([0.28, 0.52]).cubicTo([0.52, 0.52], [0.52, 1], [0.26, 1], n).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.3, 0]).cubicTo([0.64, 0], [0.64, 0.52], [0.28, 0.52], n))],
  C: [0.76, (n) => pen((p) => p.moveTo([0.74, 0.84]).cubicTo([0.42, 1.2], [0, 0.95], [0, 0.5], n).cubicTo([0, 0.05], [0.42, -0.2], [0.74, 0.16], n))],
  D: [0.7, (n) => pen((p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.24, 1]).cubicTo([0.86, 1], [0.86, 0], [0.24, 0], n + 2).lineTo([0, 0]))],
  E: [0.5, () => pen((p) => p.moveTo([0.5, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.5, 0]).moveTo([0, 0.46]).lineTo([0.42, 0.46]))],
  F: [0.48, () => pen((p) => p.moveTo([0.48, 1]).lineTo([0, 1]).lineTo([0, 0]).moveTo([0, 0.46]).lineTo([0.4, 0.46]))],
  I: [0, () => pen((p) => p.moveTo([0, 0]).lineTo([0, 1]))],
  L: [0.44, () => pen((p) => p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.44, 0]))],
  M: [0.84, () => pen((p) => p.moveTo([0, 0]).lineTo([0.1, 1]).lineTo([0.42, 0.25]).lineTo([0.74, 1]).lineTo([0.84, 0]))],
  N: [0.66, () => pen((p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.66, 0]).lineTo([0.66, 1]))],
  O: [0.86, (n) => pen((p) => p.circle([0.43, 0.5], 0.43, 0.5, 2 * n + 2))],
  R: [0.56, (n) => pen((p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.26, 1]).cubicTo([0.62, 1], [0.62, 0.44], [0.26, 0.44], n).lineTo([0, 0.44]).moveTo([0.26, 0.44]).lineTo([0.58, 0]))],
  S: [0.5, (n) => pen((p) => p.moveTo([0.48, 0.86]).cubicTo([0.28, 1.12], [-0.06, 0.98], [0.02, 0.72], n).cubicTo([0.08, 0.5], [0.5, 0.52], [0.5, 0.26], n).cubicTo([0.5, -0.06], [0.14, -0.1], [0, 0.16], n))],
  T: [0.6, () => pen((p) => p.moveTo([0, 1]).lineTo([0.6, 1]).moveTo([0.3, 1]).lineTo([0.3, 0]))],
  U: [0.64, (n) => pen((p) => p.moveTo([0, 1]).lineTo([0, 0.34]).cubicTo([0, -0.12], [0.64, -0.12], [0.64, 0.34], n + 1).lineTo([0.64, 1]))],
  V: [0.72, () => pen((p) => p.moveTo([0, 1]).lineTo([0.36, 0]).lineTo([0.72, 1]))],
  W: [1.04, () => pen((p) => p.moveTo([0, 1]).lineTo([0.26, 0]).lineTo([0.52, 0.8]).lineTo([0.78, 0]).lineTo([1.04, 1]))],
  Y: [0.64, () => pen((p) => p.moveTo([0, 1]).lineTo([0.32, 0.46]).lineTo([0.64, 1]).moveTo([0.32, 0.46]).lineTo([0.32, 0]))],
  "'": [0, () => pen((p) => p.moveTo([0.02, 1]).lineTo([-0.02, 0.72]))],
}
/** Sets a line centred on `mid`, `h` high and drawn in to `room` if it would be longer. In mixed text small letters are small capitals. */
export function write(part: Part, text: string, o: { mid: Pt; h: number; weight: number; room?: number; gap?: number; depth?: number; place: Place; fine: boolean }) {
  const gap = o.gap ?? 0.24, set: [Pt[][], number, number][] = []
  let u = 0
  for (const c of text) {
    if (c === ' ') { u += 0.42; continue }
    const k = c === c.toUpperCase() ? 1 : 0.78, [w, draw] = CAPS[c.toUpperCase()]
    set.push([draw(o.fine ? 4 : 2), u, k]); u += w * k + gap
  }
  u -= gap
  const sx = Math.min(o.h, o.room ? o.room / u : o.h)
  for (const [paths, at, k] of set)
    strokes(part, paths.map((p) => p.map(([a, b]): Pt => [o.mid[0] + (at + a * k - u / 2) * sx, o.mid[1] + (b * k - 0.5) * o.h])), { width: o.weight, depth: o.depth ?? 0.03, place: o.place, flat: true })
}

// --------------------------------------------------------------------------------------------- the tower
export interface TowerParts { wood: Part; roof: Part; panel: Part; letters: Part; bars: Part; tiara: Part }
/** The Tiana's Foods water tower at `at`, its foot at `z0` and the tip of its tiara 9.8 m (32 ft) higher; the sign looks to the compass direction `look`. */
export function tower(at: Pt, z0: number, look: number, P: TowerParts, fine: boolean, dark: boolean) {
  const eave = z0 + 8.2, bed = eave - 2.3, R = 1.24, n = fine ? 20 : 10
  const dir = (az: number): Pt => [Math.sin((az * Math.PI) / 180), Math.cos((az * Math.PI) / 180)]
  const on = (az: number, r: number, z: number): V3 => { const d = dir(az); return [at[0] + d[0] * r, at[1] + d[1] * r, z] }
  const drum = (p: Part, m: number, r0: number, q0: number, r1: number, q1: number, smooth: boolean, off = 0) => {
    for (let i = 0; i < m; i++) {
      const a = look + off - (360 * i) / m, b = look + off - (360 * (i + 1)) / m, q = [on(a, r0, q0), on(b, r0, q0), on(b, r1, q1), on(a, r1, q1)], N = (az: number): V3 => { const d = dir(az); return unit([d[0] * (q1 - q0), d[1] * (q1 - q0), r0 - r1]) }
      if (!smooth) { const d = dir((a + b) / 2); face(p, q, [d[0] * (q1 - q0) || 0.001 * d[0], d[1] * (q1 - q0), r0 - r1]); continue }
      p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [N(a), N(b), N(b)]); if (r1 > 0.01) p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [N(a), N(b), N(a)])
    }
  }
  drum(P.wood, n, R + 0.03, bed, R, eave, true, fine ? 0 : 180 / n)
  // Roof: a drip edge, a flat cone and its underside.
  drum(P.roof, n, 1.42, eave - 0.12, 1.46, eave + 0.06, false); drum(P.roof, n, 1.46, eave + 0.06, 0, eave + 0.62, true); drum(P.roof, n, R, eave - 0.12, 1.42, eave - 0.121, false)
  // The bed is a hexagon on six raking legs.
  const hex = (r: number, z: number) => Array.from({ length: 6 }, (_, i) => on(look + 30 + 60 * i, r, z)), a = hex(1.72, bed - 0.3), b = hex(1.72, bed), legs = hex(1.35, bed - 0.25), feet = hex(1.8, z0 - 0.6)
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6, d = dir(look + 60 + 60 * i), at1 = (k: number, z: number): V3 => { const t = (z - feet[k][2]) / (legs[k][2] - feet[k][2]); return [0, 1, 2].map((e) => feet[k][e] + (legs[k][e] - feet[k][e]) * t) as V3 }
    face(P.wood, [a[i], a[j], b[j], b[i]], [d[0], d[1], 0])
    bar(P.wood, feet[i], legs[i], 0.3, 0.3, false)
    const lo = z0 + 0.4, mid = z0 + 2.9
    if (fine) { bar(P.wood, at1(i, mid), at1(j, mid), 0.13, 0.16, false); for (const [p, q] of [[lo, mid], [mid, bed - 0.4]]) { bar(P.wood, at1(i, p), at1(j, q), 0.08, 0.1, false); bar(P.wood, at1(j, p), at1(i, q), 0.08, 0.1, false) } }
    else bar(P.wood, at1(i, lo + (i % 2) * 2), at1(j, bed - 0.8 - (i % 2) * 1.6), 0.16, 0.16, false)
  }
  face(P.wood, b, [0, 0, 1]); face(P.wood, a, [0, 0, -1])
  if (fine) for (const z of [bed + 0.12, bed + 1.18]) drum(P.wood, n, R + 0.07, z, R + 0.07, z + 0.09, false)
  // The sign lies on the drum; its sides are bowed out to a point at their middle.
  const sheet: Place = (u, v, w) => on(look - ((u / R) * 180) / Math.PI, R + 0.05 + w, bed + 1.2 + v), half = (v: number) => 0.86 - 0.14 * Math.abs(v + 0.05) / 0.68
  const strip = (p: Part, v0: number, v1: number, inset: number, w: number) => {
    const m = fine ? 8 : 3, e = (k: number, v: number) => (half(v) - inset) * (-1 + (2 * k) / m)
    for (let k = 0; k < m; k++) face(p, [sheet(e(k, v0), v0, w), sheet(e(k + 1, v0), v0, w), sheet(e(k + 1, v1), v1, w), sheet(e(k, v1), v1, w)], sub(sheet(0, 0, 1), sheet(0, 0, 0)))
  }
  if (dark) {
    // Florida: tan bands and tan letters on the bare wood.
    strip(P.panel, 0.5, 0.68, 0, 0); strip(P.panel, -0.68, -0.5, 0, 0)
    if (fine) for (const s of [-1, 1]) for (const [v0, v1] of [[-0.5, -0.05], [-0.05, 0.5]]) face(P.panel, [sheet(s * half(v0), v0, 0), sheet(s * (half(v0) - 0.06), v0, 0), sheet(s * (half(v1) - 0.06), v1, 0), sheet(s * half(v1), v1, 0)], sub(sheet(s * 0.8, 0, 1), sheet(s * 0.8, 0, 0)))
  } else {
    strip(P.panel, -0.68, -0.05, 0, 0); strip(P.panel, -0.05, 0.68, 0, 0)
    if (fine) { strip(P.bars, 0.47, 0.62, 0.06, 0.02); strip(P.bars, -0.62, -0.47, 0.06, 0.02); strip(P.bars, -0.08, -0.03, 0.02, 0.02) }
  }
  write(P.letters, "TIANA'S", { mid: [0, dark ? 0.24 : 0.2], h: 0.42, weight: fine ? 0.075 : 0.1, room: 1.42, place: (u, v, w) => sheet(u, v, w + 0.02), fine })
  if (fine) write(P.letters, 'FOODS', { mid: [0, -0.26], h: 0.22, weight: 0.045, room: 0.78, gap: 0.3, place: (u, v, w) => sheet(u, v, w + 0.02), fine })
  // The tiara, a water lily in wire, stands round the front half of the rim, over the sign.
  const rim: Place = (u, v, w) => on(look - (u * 180) / Math.PI, 1.24 + w, eave + 0.1 + v), k = fine ? 6 : 3
  for (const [base, tip, h, fat] of [[0, 0, 1.48, 0.36], [0.2, 0.62, 1.16, 0.34], [0.62, 1.2, 0.78, 0.3], ...(fine ? [[1.0, 1.46, 0.36, 0.16]] : [])]) for (const s of tip ? [-1, 1] : [1]) {
    const leaf = new Pen(), m = (base + tip) / 2
    leaf.moveTo([s * base, 0]).quadTo([s * (m - fat * 1.25), h * 0.55], [s * tip, h], k).quadTo([s * (m + fat * 1.25), h * 0.42], [s * (base + 0.02), 0], k)
    if (fine && !tip) leaf.moveTo([0, 0]).lineTo([0, h])
    strokes(P.tiara, leaf.paths, { figure: true, width: fine ? 0.06 : 0.15, depth: 0.06, place: rim, back: true, flat: !fine })
    if (!fine) strokes(P.tiara, leaf.paths, { figure: true, width: 0.15, depth: 0.06, place: (u, v, w) => rim(-u, v, -w), flat: true })
  }
}

// ----------------------------------------------------------------------------------------------- the mill
export interface MillParts { wall: Part; roof: Part; frame: Part; vine: Part; bloom: Part; sign: Part; letters: Part; dark: Part; edge: Part }
export interface Mill {
  /** The foot of the front gable's middle, and the way it looks. */
  front: V3; look: Pt
  /** How far back: the ridge's height and the eaves', above the datum. */
  ridge: [number, number][]; eaves: [number, number][]
  half: number; depth: number
  /** The banner: its middle's height, its length and its own height. */
  banner: [number, number, number]
}
/** The boathouse at the foot of the drop: a gabled roof that climbs into the rock, an open timber front, vines along its verges and the banner over the water gate. */
export function mill(m: Mill, P: MillParts, fine: boolean) {
  const o = unit([m.look[0], m.look[1], 0]), s: V3 = [-o[1], o[0], 0]
  /** u to the reader's right, seen from the pond; v up; w toward the reader. */
  const at: Place = (u, v, w) => [m.front[0] + s[0] * u + o[0] * w, m.front[1] + s[1] * u + o[1] * w, v]
  const N = fine ? 6 : 2, over = 0.45, foot = m.front[2] - 1.2, wide = m.half + 0.35, T = (i: number) => -over + ((m.depth + over) * i) / N, rz = (t: number) => along(Math.max(0, t), m.ridge), ez = (t: number) => along(Math.max(0, t), m.eaves)
  for (const k of [-1, 1]) {
    for (let i = 0; i < N; i++) {
      const [a, b] = [T(i), T(i + 1)], q = [at(0, rz(a), -a), at(k * wide, ez(a), -a), at(k * wide, ez(b), -b), at(0, rz(b), -b)]
      face(P.roof, q, [s[0] * k, s[1] * k, 1]); face(P.wall, q.map((p) => add(p, [0, 0, 1], -0.16)), [-s[0] * k, -s[1] * k, -1])
      face(P.roof, [q[1], q[2], add(q[2], [0, 0, 1], -0.16), add(q[1], [0, 0, 1], -0.16)], [s[0] * k, s[1] * k, 0])
      if (a + 0.01 < m.depth) { const t0 = Math.max(0, a), low = (t: number) => ez(t) + 0.28 * ((rz(t) - ez(t)) / wide); face(P.wall, [at(k * m.half, foot, -t0), at(k * m.half, foot, -b), at(k * m.half, low(b), -b), at(k * m.half, low(t0), -t0)], [s[0] * k, s[1] * k, 0]) }
    }
    // The verge, and the vine that grows along it.
    const r = rz(0), e = ez(0), slope = (r - e) / wide, line = (u: number, d: number) => r - slope * u + d
    face(P.edge, [at(0, line(0, 0), over), at(k * wide, line(wide, 0), over), at(k * wide, line(wide, -0.34), over), at(0, line(0, -0.34), over)], o)
    const beads = fine ? 11 : 3
    for (let i = 0; i < beads; i++) { const u = wide * ((i + 0.55) / beads); boulder(i % 3 === 1 ? P.bloom : P.vine, at(k * u, line(u, 0.05), over - 0.12), [wide / beads * (fine ? 1.15 : 0.9), 0.32, 0.27 + 0.09 * ((i * 7) % 3)], i + (k + 1) * 5, false) }
  }
  // The front: boards in the gable, a king post with its braces, and the dark gate below the beam.
  const r = rz(0) - 0.3, beam = m.banner[0] + m.banner[2] / 2 + 0.12, slope = (rz(0) - ez(0)) / wide, reach = Math.min(m.half, (r - beam) / slope)
  plate(P.wall, [[-reach, beam], [reach, beam], [0, r]], -0.1, 0, at, false, false)
  plate(P.dark, rect(-m.half, foot, m.half, beam), -1.6, -1.5, at, false, false)
  for (const k of [-1, 1]) { face(P.wall, [at(k * m.half, foot, 0), at(k * m.half, beam, 0), at(k * m.half, beam, -1.5), at(k * m.half, foot, -1.5)], [-s[0] * k, -s[1] * k, 0]); bar(P.frame, at(k * (m.half - 0.16), foot, 0.06), at(k * (m.half - 0.16), ez(0) + 0.2, 0.06), 0.34, 0.34, false) }
  bar(P.frame, at(-m.half, beam, 0.06), at(m.half, beam, 0.06), 0.24, 0.3)
  bar(P.frame, at(0, beam, 0.08), at(0, r, 0.08), 0.26, 0.26, false)
  if (fine) for (const k of [-1, 1]) {
    bar(P.frame, at(k * 0.1, beam + 0.15, 0.07), at(k * reach * 0.52, beam + (r - beam) * 0.44, 0.07), 0.2, 0.2, false)
    bar(P.frame, at(k * (m.half - 0.2), m.banner[0] - m.banner[2] / 2 - 1.0, 0.05), at(k * (m.half - 1.15), m.banner[0] - m.banner[2] / 2, 0.05), 0.2, 0.2, false)
  }
  // A Celebration of Family and Friends of New Orleans.
  const [z, l, h] = m.banner, face0: Place = (u, v, w) => at(u, z + v, 0.24 + w)
  plate(P.sign, rect(-l / 2, -h / 2, l / 2, h / 2), -0.12, 0, face0)
  if (fine) {
    for (const v of [-1, 1]) plate(P.edge, rect(-l / 2, v * h / 2 - 0.035, l / 2, v * h / 2 + 0.035), -0.1, 0.03, face0)
    for (const v of [-1, 1]) plate(P.edge, rect(v * l / 2 - 0.035, -h / 2, v * l / 2 + 0.035, h / 2), -0.1, 0.03, face0)
    write(P.letters, 'A Celebration of Family and Friends', { mid: [0, h * 0.2], h: h * 0.27, weight: h * 0.052, room: l * 0.9, gap: 0.3, place: face0, fine: false })
    write(P.letters, 'of New Orleans', { mid: [0, -h * 0.14], h: h * 0.27, weight: h * 0.052, room: l * 0.42, gap: 0.3, place: face0, fine: false })
    plate(P.letters, rect(-l * 0.33, -h * 0.385, l * 0.33, -h * 0.345), 0, 0.02, face0, false, false)
  }
}

// ----------------------------------------------------------------------------------------------- the drop
/** The final drop from its lip to its foot: white water over steps between two raised sides. `half` is half the water's width. */
export function drop(a: V3, b: V3, half: number, P: { water: Part; side: Part }, fine: boolean, bed = 0.5) {
  const d = unit([b[0] - a[0], b[1] - a[1], 0]), s: V3 = [-d[1], d[0], 0], N = fine ? 9 : 1, on = (t: number, u: number, up = 0): V3 => { const p = [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * t) as V3; return add(add(p, s, u), [0, 0, 1], up) }
  // Each step falls a little steeper than the slide and ends in a short lip.
  for (let i = 0; i < N; i++) { const t0 = i / N, t1 = (i + 1) / N, e = fine ? 0.22 : 0; const q = [on(t0, -half, i ? e : 0), on(t0, half, i ? e : 0), on(t1, half), on(t1, -half)]; face(P.water, q, [d[0], d[1], 1]); if (fine && i + 1 < N) face(P.water, [on(t1, -half), on(t1, half), on(t1, half, e), on(t1, -half, e)], [-d[0], -d[1], 0.2]) }
  for (const k of [-1, 1]) {
    const w = 0.32, u0 = k * half, u1 = k * (half + w), h = 0.42
    face(P.side, [on(0, u0, h), on(1, u0, h), on(1, u1, h), on(0, u1, h)], [d[0], d[1], 1])
    face(P.side, [on(0, u0, -0.1), on(1, u0, -0.1), on(1, u0, h), on(0, u0, h)], [-s[0] * k, -s[1] * k, 0])
    face(P.side, [on(0, u1, -bed), on(1, u1, -bed), on(1, u1, h), on(0, u1, h)], [s[0] * k, s[1] * k, 0])
    face(P.side, [on(1, u0, -bed), on(1, u1, -bed), on(1, u1, h), on(1, u0, h)], d)
  }
}
/** Cuts for the tunnel mouth over the lip (an arch `w` wide and `h` high, going `deep` in) and the slot the drop lies in, negative inside; `spare` makes the slot wider and deeper, for a coarse mesh. */
export const mouth = (a: V3, b: V3, half: number, w: number, h: number, deep: number, spare = 0) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), d: Pt = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return (x: number, y: number, z: number) => {
    const t = (x - a[0]) * d[0] + (y - a[1]) * d[1], u = (x - a[0]) * -d[1] + (y - a[1]) * d[0], up = z - a[2]
    const cave = Math.max(Math.hypot(u / (w / 2), Math.max(0, up - h * 0.35) / (h * 0.65)) - 1, -up - 0.1, -t - deep, t - 6)
    const slot = Math.max(Math.abs(u) - half - 0.34 - spare, a[2] + ((b[2] - a[2]) * t) / l - 0.35 - spare - z, -t - 0.2, t < 2.5 ? up - h * 0.8 : -9)
    return Math.min(cave, slot)
  }
}

/** An open stretch of flume over the ledges: a flat run of water at height `z` between two kerbs. */
export function channel(path: Pt[], z: number, half: number, P: { water: Part; kerb: Part }) {
  const N = path.map((p, i): Pt => { const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] })
  const at = (i: number, u: number, h: number): V3 => [path[i][0] + N[i][0] * u, path[i][1] + N[i][1] * u, h]
  for (let i = 0; i + 1 < path.length; i++) {
    face(P.water, [at(i, -half, z), at(i + 1, -half, z), at(i + 1, half, z), at(i, half, z)], [0, 0, 1])
    for (const s of [-1, 1]) {
      const u0 = s * half, u1 = s * (half + 0.3), h = z + 0.35, n: V3 = [N[i][0] * s, N[i][1] * s, 0]
      face(P.kerb, [at(i, u0, h), at(i + 1, u0, h), at(i + 1, u1, h), at(i, u1, h)], [0, 0, 1])
      face(P.kerb, [at(i, u1, z - 1), at(i + 1, u1, z - 1), at(i + 1, u1, h), at(i, u1, h)], n); face(P.kerb, [at(i, u0, z), at(i + 1, u0, z), at(i + 1, u0, h), at(i, u0, h)], [-n[0], -n[1], 0])
    }
  }
}
