/**
 * U 995, the museum submarine on the beach at Laboe: original procedural geometry, CC0-1.0.
 *
 * Frame: x to starboard, y towards the bow, z up. The boat's middle is the origin; the bow points north-east (bearing 54.2).
 * Heights in the code are those of the photo solve, ABOVE ZERO; `LIFT` puts them on the drawn ground.
 *
 * Published: length 67.2 m, beam 6.2 m, type VII C/41 (de.wikipedia, U 995).
 * Measured: position, bearing and plan from OSM and the state orthophoto (DOP20); deck widths, wooden deck ends, tower and
 *   stairs from the same orthophoto. The profile (deck, keel, stem, stern, paint line, tanks, tower, platforms, guns, rudders,
 *   supports, doors) from a joint camera solve over three photos, one of the port and two of the starboard side. The published
 *   length sets its scale along the boat; both sides agree within about 0.2 m.
 * Estimated: the shape of the cross-sections between keel, beam and deck, rudder and propeller spacing (from the stern photo),
 *   the bow and stern planes' plan, gun fittings.
 * Doubts: the solve was held near an assumed bridge rim (9.6 m published height over an assumed keel) and an assumed eye height
 *   of the photographers, so heights are less certain than lengths. It ends with 8.7 m from the round of the keel to the rim;
 *   that the published 9.6 m counts a keel or masts besides is a guess. The drawn ground is
 *   higher than the real sand at the stern, so the boat is set about 0.3 m higher over the sea than the solve, and the concrete
 *   block under the stern still shows only its top.
 * Left out: the grating in the after deck, flooding holes low on the stern, aerial and net-guard wires (2 cm), the mesh on the railings, hull plate seams, the red and green side lights, the
 *   painted figures, stars, flags and pennants that changed over the years; the ticket hut, boardwalk and fences beside the boat.
 *
 * Photos (Wikimedia Commons), used for proportions and colours only; see the placement's references for the full list:
 *   U995-Seitenansicht-msu-2021-0694, U995-Laboe-2025-09-msu series and U-995 (submarine, 1943)-msu-2023 - Matthias Suessen, CC BY-SA 4.0
 *   Submarino U995, Kiel, Alemania, 2019-09-11, DD 04, 05, 06 - Diego Delso, CC BY-SA 4.0
 *   and the older close views of stern, bow, tower and guns credited in the placement.
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (DGM1, DOP20).
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'
import { cross, len, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

type T = [number, number][]
type P2 = [number, number]
const LIFT = -0.4
/** Along the boat, from stern to bow: deck, keel, half beam, its height, half deck, paint line, roundness. */
const DECK: T = [[-33.75, 5.15], [-33.55, 5.55], [-33.2, 6.03], [-30, 6.2], [-27.5, 6.33], [-24, 6.48], [-21, 6.56], [-15, 6.6], [-6, 6.65], [6, 6.68], [13.5, 6.68], [19.5, 6.76], [23.3, 6.88], [25.2, 6.97], [27.8, 7.1], [30.8, 7.32], [32.4, 7.4], [33, 7.32], [33.35, 7.1], [33.55, 6.8]]
const KEEL: T = [[-33.75, 4.9], [-33.6, 4.72], [-33.2, 4.6], [-32, 4.36], [-29.65, 4.02], [-27, 3.4], [-25, 2.88], [-23.6, 2.48], [-20.2, 1.86], [-18, 1.62], [-14, 1.42], [-4, 1.38], [5, 1.38], [15, 1.42], [22, 1.6], [25.8, 1.8], [28.3, 2.3], [29.6, 2.9], [30.5, 3.72], [31.3, 4.5], [32.15, 5.3], [33, 6.1], [33.35, 6.45], [33.55, 6.75]]
const BEAM: T = [[-33.75, 0], [-33.2, 0.26], [-32, 0.74], [-30, 1.14], [-27, 1.55], [-24, 1.85], [-20, 2.16], [-16, 2.36], [-12, 2.36], [-4, 2.36], [5, 2.36], [11, 2.36], [15, 2.36], [19, 2.18], [23, 1.72], [26, 1.32], [28, 1.04], [30, 0.72], [31.5, 0.49], [32.6, 0.35], [33.2, 0.23], [33.55, 0]]
const BELLY: T = [[-33.75, 5], [-30, 4.95], [-26, 4.6], [-20, 4.1], [-12, 3.9], [10, 3.9], [18, 4], [24, 4.5], [28, 5.3], [31, 6.3], [33, 6.9]]
const PLANK: T = [[-33.75, 0], [-33.2, 0.17], [-32, 0.55], [-30, 0.8], [-26, 1.0], [-22, 1.2], [-16, 1.5], [-10, 1.85], [-4, 2.1], [4, 2.1], [10, 1.8], [15, 1.42], [21, 1.1], [25, 0.9], [28, 0.74], [31, 0.52], [32.5, 0.36], [33.2, 0.2], [33.55, 0]]
const PAINT: T = [[-33.75, 5.5], [-12, 5.46], [14, 5.36], [33.55, 5.3]]
const ROUND: T = [[-33.75, 1.5], [-30, 1.6], [-20, 1.9], [-10, 2.1], [10, 2.1], [18, 1.9], [24, 1.5], [28, 1.25], [33.55, 1.1]]
/** The saddle tanks: top, bottom and outer edge. */
const TANKTOP: T = [[-16.2, 4.8], [-15, 5.15], [-13, 5.5], [-10.5, 5.7], [-6, 5.77], [8, 5.77], [11, 5.68], [12.6, 5.45], [13.7, 5.15], [14.4, 4.85]]
const TANKLOW: T = [[-16.2, 4.7], [-15, 4.4], [-13.5, 4.08], [-11, 3.75], [-7, 3.45], [2, 3.25], [8, 3.5], [10.5, 3.78], [11.8, 4.1], [13.2, 4.5], [14.4, 4.78]]
const TANKOUT: T = [[-16.2, 2.2], [-15, 2.48], [-13.5, 2.74], [-11, 2.94], [-7, 3.07], [0, 3.1], [6, 3.08], [10, 2.94], [12, 2.72], [13.4, 2.44], [14.4, 2.2]]

function at(t: T, x: number) {
  if (x <= t[0][0]) return t[0][1]
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return t[i - 1][1] + ((t[i][1] - t[i - 1][1]) * (x - t[i - 1][0])) / (t[i][0] - t[i - 1][0])
  return t[t.length - 1][1]
}
/** Half the hull's width at a place along it and a height. */
function half(y: number, z: number) {
  const k = at(KEEL, y), d = at(DECK, y), b = at(BEAM, y), w = at(PLANK, y), m = Math.max(k + 0.01, Math.min(d - 0.01, at(BELLY, y))), e = at(ROUND, y)
  if (z <= k) return 0
  if (z < m) return b * Math.pow(Math.max(0, 1 - Math.pow((m - z) / (m - k), e)), 1 / e)
  const s = Math.min(1, (z - m) / (d - m)); return b + (w - b) * s * s * (3 - 2 * s)
}

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
/** A flat convex polygon facing `out`, smooth if the corners' normals are given. */
function face(p: Part, q: V3[], out: V3, n?: V3[]) {
  let c: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) c = plus(c, cross(sub(q[i], q[0]), sub(q[i + 1], q[0])))
  const f = dot(c, out) < 0, w = f ? [...q].reverse() : q, m = n && (f ? [...n].reverse() : n)
  for (let i = 1; i + 1 < w.length; i++) {
    if (len(cross(sub(w[i], w[0]), sub(w[i + 1], w[0]))) < 1e-6) continue
    p.tri(w[0], w[i], w[i + 1], undefined, undefined, undefined, m && [m[0], m[i], m[i + 1]])
  }
}
type Hole = { y0: number; y1: number; z0: number; z1: number }
/**
 * A smooth grid with openings let into it. Rows run along the boat; `v` is each point's height (or its place across the
 * deck), in which the openings are given. An opening is sunk `deep` into the skin with a dark back.
 */
function skin(g: V3[][], v: (p: V3) => number, part: (j: number) => Part, out: (p: V3) => V3, holes: Hole[], dark: Part, deep: number) {
  const R = g.length, C = g[0].length
  const N = g.map((row, i) => row.map((_, j) => {
    let m = cross(sub(g[Math.min(R - 1, i + 1)][j], g[Math.max(0, i - 1)][j]), sub(row[Math.min(C - 1, j + 1)], row[Math.max(0, j - 1)]))
    const o = out(g[i][j]); if (len(m) < 1e-5) m = o
    m = unit(m); return dot(m, o) < 0 ? [-m[0], -m[1], -m[2]] as V3 : m
  }))
  for (let i = 0; i + 1 < R; i++) for (let j = 0; j + 1 < C; j++) {
    const [a, b, c, d] = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]], [na, nb, nc, nd] = [N[i][j], N[i + 1][j], N[i + 1][j + 1], N[i][j + 1]]
    const at2 = (s: number, t: number) => mix(mix(a, b, s), mix(d, c, s), t), nat = (s: number, t: number) => unit(mix(mix(na, nb, s), mix(nd, nc, s), t))
    const o = out(at2(0.5, 0.5)), dy = b[1] - a[1], cut: { s0: number; s1: number; t0: number; t1: number; l: boolean; r: boolean; u: boolean; o: boolean }[] = []
    if (dy > 0.02) for (const h of holes) {
      const m = Math.min(1, Math.max(0, ((h.y0 + h.y1) / 2 - a[1]) / dy)), lo = v(at2(m, 0)), hi = v(at2(m, 1)); if (Math.abs(hi - lo) < 1e-4) continue
      const s0 = (h.y0 - a[1]) / dy, s1 = (h.y1 - a[1]) / dy, t0 = (h.z0 - lo) / (hi - lo), t1 = (h.z1 - lo) / (hi - lo)
      if (s1 <= 0.002 || s0 >= 0.998 || t1 <= 0.01 || t0 >= 0.99) continue
      cut.push({ s0: Math.max(0, s0), s1: Math.min(1, s1), t0: Math.max(0, t0), t1: Math.min(1, t1), l: s0 > 0, r: s1 < 1, u: t0 > 0, o: t1 < 1 })
    }
    // openings of one row share their edges exactly, so no slivers are left between them
    for (const k of ['t0', 't1'] as const) for (const [i2, h] of cut.entries()) { const e = cut.slice(0, i2).find((x) => Math.abs(x[k] - h[k]) < 0.05); if (e) h[k] = e[k] }
    // a strip of skin that meets the corners of the openings below and above it
    const p = part(j), put = (s0: number, s1: number, t0: number, t1: number, whole = false) => {
      if (s1 - s0 < 1e-5 || t1 - t0 < 1e-5) return
      const edge = (t: number, k: 't0' | 't1') => [s0, ...(whole ? cut.filter((h) => Math.abs(h[k] - t) < 1e-6).flatMap((h) => [h.s0, h.s1]).filter((x) => x > s0 + 1e-5 && x < s1 - 1e-5).sort((x, y) => x - y) : []), s1]
      const lo = edge(t0, 't1'), hi = edge(t1, 't0')
      for (let x = 0, y = 0; x + 1 < lo.length || y + 1 < hi.length;) {
        const up = x + 1 >= lo.length || (y + 1 < hi.length && hi[y + 1] < lo[x + 1]), c3: P2[] = up ? [[lo[x], t0], [hi[y + 1], t1], [hi[y], t1]] : [[lo[x], t0], [lo[x + 1], t0], [hi[y], t1]]
        face(p, c3.map(([e, f]) => at2(e, f)), o, c3.map(([e, f]) => nat(e, f))); if (up) y++; else x++
      }
    }
    const ts = [...new Set([0, 1, ...cut.flatMap((h) => [h.t0, h.t1])])].sort((x, y) => x - y)
    for (let k = 0; k + 1 < ts.length; k++) {
      const row = cut.filter((h) => h.t0 <= ts[k] + 1e-6 && h.t1 >= ts[k + 1] - 1e-6).sort((x, y) => x.s0 - y.s0)
      if (!row.length) { put(0, 1, ts[k], ts[k + 1], true); continue }
      let s = 0; for (const h of row) { put(s, h.s0, ts[k], ts[k + 1]); s = h.s1 } put(s, 1, ts[k], ts[k + 1])
    }
    for (const h of cut) {
      const q = [at2(h.s0, h.t0), at2(h.s1, h.t0), at2(h.s1, h.t1), at2(h.s0, h.t1)], r = ([[h.s0, h.t0], [h.s1, h.t0], [h.s1, h.t1], [h.s0, h.t1]] as P2[]).map(([e, f], k) => plus(q[k], nat(e, f), -deep)), mid = mix(q[0], q[2], 0.5)
      for (const [e, f, on] of [[0, 1, h.u], [1, 2, h.r], [2, 3, h.o], [3, 0, h.l]] as [number, number, boolean][]) if (on) face(p, [q[e], q[f], r[f], r[e]], sub(mid, mix(q[e], q[f], 0.5)))
      face(dark, r, o)
    }
  }
}
/**
 * A profile carried round a plan path (counter-clockwise from above): each profile point is a distance outwards and a
 * height, listed from the bottom of the outside upwards. Gentle bends are shaded round, sharp ones stay sharp.
 */
function ring(p: Part, path: P2[], prof: P2[], closed: boolean) {
  const n = path.length, D: P2[] = path.map((a, i) => { const b = path[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] })
  const M = path.map((_, i) => {
    const a = i || closed ? D[(i + n - 1) % n] : D[0], b = i < n - 1 || closed ? D[i] : D[n - 2], k = a[0] * b[0] + a[1] * b[1]
    return { m: [(a[0] + b[0]) / (1 + k), (a[1] + b[1]) / (1 + k)] as P2, soft: k > 0.8 }
  })
  const pt = (i: number, k: number): V3 => [path[i][0] + M[i].m[0] * prof[k][0], path[i][1] + M[i].m[1] * prof[k][0], prof[k][1]]
  for (let i = 0; i < (closed ? n : n - 1); i++) for (let k = 0; k + 1 < prof.length; k++) {
    const j = (i + 1) % n, dO = prof[k + 1][0] - prof[k][0], dz = prof[k + 1][1] - prof[k][1]
    const nn = (e: number): V3 => { const h = M[e].soft ? M[e].m : D[i]; return unit([h[0] * dz, h[1] * dz, -dO]) }
    const o = unit([D[i][0] * dz, D[i][1] * dz, -dO]); face(p, [pt(i, k), pt(j, k), pt(j, k + 1), pt(i, k + 1)], o, [nn(i), nn(j), nn(j), nn(i)])
  }
}
const lay = (path: P2[], z: number, d = 0): V3[] => path.map(([x, y]) => { const l = Math.hypot(x, y - 1) || 1; return [x + (d * x) / l, y, z] as V3 })
/** A beam between two points, `r` half as thick (and `r2` at the far end), with `n` sides and closed ends. */
function rod(p: Part, a: V3, b: V3, r: number, r2 = r, n = 4) {
  const d = unit(sub(b, a)), u = unit(cross(d, Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), w = cross(d, u)
  const c = (o: V3, q: number) => Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) / n) * 2 * Math.PI; return plus(plus(o, u, Math.cos(t) * q), w, Math.sin(t) * q) })
  const A = c(a, r * (n === 4 ? 1.35 : 1)), B = c(b, r2 * (n === 4 ? 1.35 : 1))
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, o = sub(mix(A[i], A[j], 0.5), a), e = (k: number) => unit(sub(A[k], a)); face(p, [A[i], A[j], B[j], B[i]], o, n > 4 ? [e(i), e(j), e(j), e(i)] : undefined) }
  face(p, A, [-d[0], -d[1], -d[2]]); face(p, B, d)
}
/** A box, from corner to corner. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  const a = Math.min(x0, x1), b = Math.max(x0, x1), q: P2[] = [[a, y0], [b, y0], [b, y1], [a, y1]], r = (z: number) => q.map(([x, y]) => [x, y, z] as V3)
  p.loft([r(z0), r(z1)]); p.cap(r(z1), true); p.cap(r(z0), false)
}
/** A flat plate of any convex outline, `t` thick along `n`, centred on it. */
function plate(p: Part, q: V3[], n: V3, t: number) {
  const a = q.map((e) => plus(e, n, t / 2)), b = q.map((e) => plus(e, n, -t / 2)), c = q.reduce((s, e) => plus(s, e, 1 / q.length), [0, 0, 0] as V3)
  face(p, a, n); face(p, b, [-n[0], -n[1], -n[2]])
  for (let i = 0; i < q.length; i++) { const j = (i + 1) % q.length; face(p, [a[i], a[j], b[j], b[i]], sub(mix(q[i], q[j], 0.5), c)) }
}

export function build(fine: boolean) {
  const upper = new Part(), lower = new Part(), wood = new Part(), dark = new Part(), brass = new Part(), steel = new Part()

  // ---- openings in the casing: free-flooding slots, the gap over the tanks and the anchor's pocket
  const slots = (s: number): Hole[] => {
    const h: Hole[] = [], row = (a: number, b: number, n: number, z: number, t = 0.075) => {
      const m = fine ? n : Math.max(1, Math.round(n / 4)), w = (b - a) / m
      for (let i = 0; i < m; i++) h.push({ y0: a + w * (i + (fine ? 0.17 : 0.06)), y1: a + w * (i + (fine ? 0.83 : 0.94)), z0: z - t, z1: z + t })
    }
    row(-23.8, -21.1, 5, 5.99); row(-19.4, -11.5, 16, 5.99); row(-10.3, -9.2, 2, 6.02)
    if (s > 0) { row(12.2, 22.1, 21, 6.0); row(16.3, 21.6, 11, 5.72) } else { row(13.4, 22.1, 18, 6.0); row(13.4, 20.9, 16, 5.72); row(12, 13, 2, 6.0) }
    if (fine) {
      for (let i = 0; i < 3; i++) h.push({ y0: 22.4 + i * 0.72, y1: 22.85 + i * 0.72, z0: [6.125, 6.335, 6.5][i], z1: [6.265, 6.475, 6.64][i] })
      row(-3.6, -1.2, 8, 6.42, 0.06); row(-3.0, -1.2, 6, 6.22, 0.06); row(4.2, 5.4, 4, 6.4, 0.06); row(4.5, 5.1, 2, 6.22, 0.06)
      for (let i = 0; i < 3; i++) h.push({ y0: 27.2 + i * 0.3, y1: 27.32 + i * 0.3, z0: 6.8 + i * 0.015, z1: 6.91 + i * 0.015 })
    }
    h.push({ y0: -11.3, y1: s > 0 ? 10.1 : 11.6, z0: 5.64, z1: 5.85 })
    if (s > 0) h.push({ y0: 26.75, y1: 27.75, z0: 5.42, z1: 6.1 })
    return h
  }

  // ---- hull, one side at a time, with the open notch for the stern torpedo tube
  const NOTCH = -30.6, notch = (y: number) => (y > NOTCH + 0.1 ? 0 : 0.44 * Math.sqrt(Math.min(1, Math.max(0, (y + 33.55) / 1.4))))
  const lay1 = fine ? [-33.75, -33.65, -33.55, -33.4, -33.2, -32.7, -32, -31.3, NOTCH + 0.03] : [-33.75, -33.55, -33.2, -32, NOTCH + 0.03]
  const rest = fine ? [NOTCH, -29.65, -28.3, -27, -26, -25, -23.6, -22, -20.2, -18, -16, -14, -12, -10, -7, -4, 0, 5, 8, 10, 11, 13.5, 15, 17, 19, 20.6, 22, 23.3, 24.6, 25.2, 26, 26.7, 27.8, 28.8, 29.6, 30.1, 30.5, 30.9, 31.3, 31.7, 32.15, 32.5, 32.8, 33, 33.2, 33.35, 33.45, 33.55]
    : [NOTCH, -28.5, -26, -23.6, -20.2, -16, -11, -4, 5, 11, 15, 19, 22, 25.2, 26.7, 27.8, 29.6, 30.5, 31.3, 32.15, 32.7, 33.1, 33.35, 33.55]
  const nl = fine ? 13 : 7, nu = fine ? 4 : 2
  /** Rows of the casing above the paint line, set between the rows of slots. */
  const rows = (fine ? [[5.89, 0.42], [6.11, 0.6], [6.32, 0.78]] : [[5.89, 0.5]]) as T
  const point = (y: number, z: number, s: number): V3 => [s * half(y, z), y, z]
  const mouth = (y: number) => { let a = at(KEEL, y), b = Math.max(a, Math.min(at(BELLY, y), at(DECK, y))); const w = Math.min(notch(y), half(y, b) * 0.92); for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (half(y, m) < w) a = m; else b = m } return a }
  const side = (y: number, s: number, open: boolean) => {
    const k = at(KEEL, y), d = at(DECK, y), pt = Math.max(k, Math.min(d, at(PAINT, y))), z0 = open ? mouth(y) : k
    return Array.from({ length: nl + nu + 1 }, (_, j) => (j <= nl ? point(y, z0 + (pt - z0) * Math.pow(j / nl, 1.75), s) : point(y, j === nl + nu ? d : Math.min(Math.max(pt, rows[j - nl - 1][0]), pt + (d - pt) * rows[j - nl - 1][1]), s)))
  }
  for (const s of [-1, 1]) for (const [ys, open] of [[lay1, true], [rest, false]] as [number[], boolean][])
    skin(ys.map((y) => side(y, s, open)), (p) => p[2], (j) => (j < nl ? lower : upper), (p) => [s, 0, (p[2] - 3.9) * 0.3], open ? [] : slots(s), dark, 0.12)
  // inside the notch: walls, roof and the tube's cap
  const ROOF = 5.0, inner = lay1.filter((y) => y > -33.5)
  for (const s of [-1, 1]) skin(inner.map((y) => { const z = mouth(y), x = half(y, z), t = Math.max(z + 0.02, Math.min(ROOF, at(DECK, y) - 0.25)); return [[s * x, y, z], [s * x * 0.95, y, z + (t - z) * 0.6], [s * x * 0.6, y, z + (t - z) * 0.93], [0, y, t]] as V3[] }), (p) => p[2], () => lower, (p) => [-s, 0, -0.6], [], dark, 0.1)
  { const y = NOTCH, r = side(y, 1, false).slice(0, nl + 1)
    for (const s of [-1, 1]) for (let i = 0; i < nl; i++) face(lower, [[0, y, r[i][2]], [s * r[i][0], y, r[i][2]], [s * r[i + 1][0], y, r[i + 1][2]], [0, y, r[i + 1][2]]], [0, -1, 0])
    rod(steel, [0, y - 0.09, 4.62], [0, y + 0.05, 4.62], 0.27, 0.27, fine ? 14 : 8) }
  // deck: steel ends, planks between
  const all = [...new Set([...lay1, ...rest, -26])].sort((a, b) => a - b)
  for (let i = 0; i + 1 < all.length; i++) {
    const [a, b] = [all[i], all[i + 1]], ha = at(DECK, a), hb = at(DECK, b), wa = half(a, ha), wb = half(b, hb), p = a >= -26 && b <= 25.2 ? wood : upper
    // the snorkel's trough, ahead of the tower on the port side
    const g: V3[][] = [[[-wa, a, ha], [wa, a, ha]], [[-wb, b, hb], [wb, b, hb]]]
    skin(g, (q) => q[0], () => p, () => [0, 0, 1], [{ y0: 5.4, y1: 13.4, z0: -1.05, z1: -0.6 }], dark, 0.16)
  }
  rod(upper, [-0.82, 5.7, 6.62], [-0.82, 12.9, 6.62], 0.1, 0.1, fine ? 8 : 4)

  // ---- saddle tanks
  const ty = fine ? [-16.2, -15.6, -15, -14.2, -13.5, -12.3, -11, -9, -7, -4, -1, 2, 5, 8, 9.4, 10.5, 11.2, 11.8, 12.6, 13.2, 13.7, 14.1, 14.4] : [-16.2, -15, -13.3, -11, -7, -2, 2, 8, 10.5, 11.8, 13.2, 13.9, 14.4], tn = fine ? 14 : 8
  // The skin ends below in a sharp edge. Under it a narrow dark strip runs back into the hull: the shadow the bulge throws in every photo.
  for (const s of [-1, 1]) {
    const low = (Math.PI * 58) / 180, k0 = Math.sin(low)
    const cut = ty.map((y) => {
      const t = at(TANKTOP, y), b = at(TANKLOW, y), o = at(TANKOUT, y), i = Math.min(1.7, half(y, t) - 0.1), h = (t - b) / (1 + k0)
      return Array.from({ length: tn + 1 }, (_, k) => { const a = -low + (k / tn) * (Math.PI / 2 + low); return [s * (i + (o - i) * Math.pow(Math.max(0, Math.cos(a)), 0.55)), y, b + h * (Math.sin(a) + k0)] as V3 })
    })
    skin(cut, (p) => p[2], () => lower, (p) => [s, 0, p[2] - 4.5], [], dark, 0.1)
    const under = ty.map((y, i) => { const e = cut[i][0], g = Math.min(1, (at(TANKTOP, y) - at(TANKLOW, y)) / 1.6), z = e[2] - 0.34 * g; return [[s * (half(y, z) - 0.05), y, z], [e[0] - s * 0.1 * g, y, e[2] + 0.015], e] as V3[] })
    for (let i = 0; i + 1 < ty.length; i++) for (const j of [0, 1]) face(steel, [under[i][j], under[i + 1][j], under[i + 1][j + 1], under[i][j + 1]], j ? [0, 0, -1] : [s, 0, -0.6])
  }
  // the lower fairing's upper edge, rising to a peak ahead of and behind each tank
  if (fine) for (const s of [-1, 1]) for (const e of [[s > 0 ? [17.55, 4.65] : [19.4, 4.5], [16.5, 4.73], [14.3, 4.9], [13, 4.6], [11.6, 4.25]], [[-19.4, 4.2], [-17.8, 4.55], [-16.3, 4.85], [-15, 4.5], [-13.4, 4.1]]] as T[])
    for (let i = 0; i < 4; i++) rod(steel, [s * half(e[i][0], e[i][1]), e[i][0], e[i][1]], [s * half(e[i + 1][0], e[i + 1][1]), e[i + 1][0], e[i + 1][1]], 0.035)

  // ---- stern gear: skeg, shafts, propellers, planes and rudders
  { const L = [[-29.5, 2.75, 0.07], [-29.1, 2.55, 0.17], [-28, 2.5, 0.2], [-25, 2.5, 0.2], [-22, 2.0, 0.2], [-19.5, 1.7, 0.16]]
    for (const s of [-1, 1]) skin(L.map(([y, z, w]) => [[0, y, z], [s * w, y, z + 0.06], [s * w, y, at(KEEL, y) + 0.45]] as V3[]), (p) => p[2], () => lower, () => [s, 0, -0.1], [], dark, 0.1)
    for (const s of [-1, 1]) face(lower, [[0, -29.5, 2.75], [s * 0.07, -29.5, 2.81], [s * 0.07, -29.5, at(KEEL, -29.5) + 0.45], [0, -29.5, at(KEEL, -29.5) + 0.45]], [0, -1, 0]) }
  const nr = fine ? 12 : 6
  for (const s of [-1, 1]) {
    const X = s * 1.4
    rod(lower, [X, -24.9, 2.98], [X, -21.2, 2.75], 0.26, 0.1, nr); rod(lower, [X, -26.6, 3.05], [X, -24.9, 2.98], 0.14, 0.26, nr); rod(steel, [X, -27.85, 3.1], [X, -26.5, 3.05], 0.1, 0.1, nr)
    rod(lower, [X, -27.35, 3.08], [X, -26.85, 3.07], 0.17, 0.17, nr); rod(lower, [X, -27.1, 3.1], [s * half(-27, 4.1) * 0.93, -27.1, 4.12], 0.075, 0.09)
    rod(brass, [X, -28.12, 3.11], [X, -27.75, 3.1], 0.07, 0.14, nr)
    for (let b = 0; b < 3; b++) {
      const a = Math.PI / 2 + s * 0.35 + (b * 2 * Math.PI) / 3, r: V3 = [Math.cos(a), 0, Math.sin(a)], t: V3 = [-Math.sin(a), 0, Math.cos(a)]
      const at3 = (d: number, w: number, y: number): V3 => [X + r[0] * d + t[0] * w, -27.93 + y, 3.105 + r[2] * d + t[2] * w]
      const f: [number, number][] = fine ? [[0.06, 0.07], [0.22, 0.23], [0.42, 0.31], [0.6, 0.26], [0.72, 0.1], [0.72, -0.1], [0.6, -0.26], [0.42, -0.31], [0.22, -0.23], [0.06, -0.07]] : [[0.05, 0.1], [0.4, 0.31], [0.72, 0.11], [0.72, -0.11], [0.4, -0.31], [0.05, -0.1]]
      const q = f.map(([d, w]) => at3(d, w, w * 0.35 * s)), n = unit(cross(sub(q[1], q[0]), sub(q[q.length - 1], q[0]))); plate(brass, q, n, 0.05)
    }
    // rudder on its stock
    rod(lower, [s * 0.72, -30.35, 3.95], [s * 0.72, -30.35, at(KEEL, -30.35) + 0.5], 0.13, 0.15, nr)
    { const w = 0.085, R: P2[] = [[-29.9, 3.72], [-29.95, 2.95], [-30.1, 1.95], [-31.1, 1.95], [-31.35, 3.6], [-30.9, 4.02], [-30.1, 4.04]]
      plate(lower, R.map(([y, z]) => [s * 0.72, y, z] as V3), [1, 0, 0], w * 2) }
    // stern plane, with the guard that runs forward from its tip
    plate(lower, [[s * 0.1, -29.35, 2.98], [s * 1.6, -29.5, 3.0], [s * 2.35, -29.3, 3.0], [s * 2.42, -28.7, 3.0], [s * 0.1, -28.35, 2.98]], [0, 0, 1], 0.13)
    plate(lower, [[s * 2.42, -28.95, 3.0], [s * 2.42, -28.55, 3.0], [s * 1.75, -23.4, 2.95], [s * 1.35, -23.4, 2.95], [s * 2.15, -28.6, 3.0]], [0, 0, 1], 0.1)
    // bow plane and the guard ahead of it
    plate(lower, [[s * 0.8, 24.75, 2.62], [s * 2.8, 24.15, 2.62], [s * 2.98, 22.75, 2.62], [s * 2.6, 22.45, 2.62], [s * 0.9, 22.95, 2.62]], [0, 0, 1], 0.14)
    plate(lower, [[s * 0.65, 26.35, 2.7], [s * 1.5, 25.9, 2.7], [s * 2.9, 24.35, 2.7], [s * 2.94, 23.95, 2.7], [s * 2.6, 24.1, 2.7], [s * 0.75, 25.5, 2.7]], [0, 0, 1], 0.11)
  }

  // ---- what it stands on
  box(steel, -0.7, 0.7, -17.2, 13.2, 0.4, 1.75)
  for (const y of [-11.2, 9.2]) plate(steel, [[-4.1, y, 0.4], [4.1, y, 0.4], [2.6, y, 2.8], [-2.6, y, 2.8]], [0, 1, 0], 0.9)
  box(steel, -0.42, 0.42, -28.9, -27.4, 0.4, 1.13); box(steel, -0.14, 0.14, -28.35, -27.85, 1.0, 2.62); rod(steel, [0, -27.6, 1.05], [0, -25.7, 2.6], 0.06)
  for (const [y, z] of [[25.6, 1.95], [16.3, 1.6]]) { rod(steel, [0, y, 0.45], [0, y, z], 0.08); box(steel, -0.28, 0.28, y - 0.28, y + 0.28, 0.4, y < 20 ? 1.15 : 1.42) }

  // ---- doors cut for visitors, their leaves, landings and stairs (starboard)
  for (const [y, floor, foot, n, x1] of [[18.15, 3.5, 1.66, 11, 6.7], [-20.15, 3.3, 1.47, 11, 5.8]]) {
    const X = Math.max(...[-0.56, 0, 0.56].flatMap((e) => [0, 0.4, 0.8, 1.2].map((k) => half(y + e, floor + k)))) + 0.26, w = 0.46, h = 1.62, m = fine ? 8 : 4, base = floor + 0.02
    const arch = (r: number, up: number): P2[] => [[-r, 0], ...Array.from({ length: m + 1 }, (_, i) => { const a = Math.PI * (1 - i / m); return [r * Math.cos(a), h - w + up + r * Math.sin(a) * 0.95] as P2 }), [r, 0]]
    const A = arch(w + 0.1, 0), I = arch(w, 0), f = (q: P2, x: number): V3 => [x, y + q[0], base + q[1]]
    for (let i = 0; i + 1 < A.length; i++) {
      const c = (A[i][0] + A[i + 1][0]) / 2, o: V3 = [0, c, (A[i][1] + A[i + 1][1]) / 2 - 0.8]
      face(lower, [f(A[i], X), f(A[i + 1], X), f(I[i + 1], X), f(I[i], X)], [1, 0, 0]); face(lower, [f(A[i], X), f(A[i + 1], X), f(A[i + 1], X - 0.9), f(A[i], X - 0.9)], o)
      face(lower, [f(I[i], X), f(I[i + 1], X), f(I[i + 1], X - 0.19), f(I[i], X - 0.19)], [0, -o[1], -o[2]])
    }
    face(dark, I.map((q) => f(q, X - 0.19)), [1, 0, 0]); face(lower, [f([-w - 0.1, 0], X), f([w + 0.1, 0], X), f([w + 0.1, 0], X - 0.9), f([-w - 0.1, 0], X - 0.9)], [0, 0, -1])
    // the leaf stands open at right angles, hinged on the stern side
    plate(lower, arch(w - 0.02, 0).map(([a, b]) => [X + 0.02 + (a + w), y - w - 0.09, base + 0.04 + b] as V3), [0, 1, 0], 0.09)
    // landing, stringers, treads: the hull carries the landing
    const Lx = X + 1.05, y0 = y - 0.68, y1 = y + 0.68, rise = (floor - foot) / n, run = (x1 - Lx) / (n - 1)
    box(steel, X - 0.6, Lx, y0, y1, floor - 0.18, floor)
    for (const e of [y0, y1 - 0.08]) plate(steel, [[Lx - 0.12, e + 0.04, floor - 0.22], [Lx, e + 0.04, floor + 0.02], [x1 + 0.12, e + 0.04, foot + 0.12], [x1 + 0.12, e + 0.04, foot - 0.35], [x1 - 0.1, e + 0.04, foot - 0.25]], [0, 1, 0], 0.08)
    for (let i = 0; i < n - 1; i++) box(steel, Lx + run * i - 0.02, Lx + run * (i + 1) + 0.03, y0 + 0.05, y1 - 0.05, floor - rise * (i + 1) - 0.06, floor - rise * (i + 1))
    if (fine) for (const e of [y0 + 0.04, y1 - 0.04]) {
      const a: V3 = [X + 0.12, e, floor], b: V3 = [Lx, e, floor], c: V3 = [x1, e, foot + 0.05], up = (q: V3, k: number): V3 => [q[0], q[1], q[2] + k]
      for (const k of [1.0, 0.12]) { rod(steel, up(a, k), up(b, k), 0.028); rod(steel, up(b, k), up(c, k), 0.028) }
      for (let i = 0; i <= 5; i++) rod(steel, up(mix(a, b, i / 5), -0.05), up(mix(a, b, i / 5), 1.0), 0.018)
      for (let i = 1; i <= 22; i++) rod(steel, up(mix(b, c, i / 22), i === 22 ? -0.1 : 0.05), up(mix(b, c, i / 22), 1.0), i === 22 ? 0.03 : 0.018)
    }
  }

  // ---- conning tower
  const na = fine ? 14 : 8
  const front = (w: number, y0: number, y1: number, r = 0): P2[] => Array.from({ length: na + 1 }, (_, i) => { const a = (Math.PI * i) / na; return [w * Math.cos(a) * (1 + r), y0 + (y1 - y0) * Math.sin(a)] as P2 })
  const body: P2[] = [[1.25, 0.08], ...front(1.25, 2.75, 4.25), [-1.25, 0.08]], crown: P2[] = [[1.5, 0.08], [1.5, 2.1], ...front(1.25, 2.85, 4.25), [-1.5, 2.1], [-1.5, 0.08]]
  ring(upper, body, [[0.03, 6.4], [0, 8.95]], true)
  ring(upper, crown, [[0, 8.88], [0, 9.8], [0.18, 9.86], [0.18, 10.04], [-0.14, 10.04], [-0.14, 9.05]], true); face(upper, lay(crown, 8.88), [0, 0, -1]); face(wood, lay(crown, 9.05), [0, 0, 1])
  const lip: P2[] = [[1.25, 0.6], ...front(1.25, 2.75, 4.25), [-1.25, 0.6]]
  ring(upper, lip, [[-0.06, 8.2], [0.05, 8.2], [0.34, 8.46], [0.34, 8.53], [-0.06, 8.53]], false)
  for (const s of [-1, 1]) face(upper, [[s * 1.19, 0.6, 8.2], [s * 1.3, 0.6, 8.2], [s * 1.59, 0.6, 8.46], [s * 1.59, 0.6, 8.53], [s * 1.19, 0.6, 8.53]], [0, -1, 0])
  // lower gun platform, the block on it and the upper platform
  const aft = (w: number, y0: number, y1: number): P2[] => Array.from({ length: na + 1 }, (_, i) => { const a = (Math.PI * i) / na; return [-w * Math.cos(a), y0 - (y0 - y1) * Math.sin(a)] as P2 })
  const low: P2[] = [[-1.18, 0.6], [-1.5, -1.2], ...aft(1.55, -4.7, -6.45), [1.5, -1.2], [1.18, 0.6]]
  ring(upper, low, [[-0.32, 6.4], [-0.08, 7.5], [0, 7.6], [0, 7.86], [-0.1, 7.86], [-0.1, 7.7]], false); face(upper, lay(low, 7.7), [0, 0, 1])
  const mid: P2[] = [[-1.0, 0.5], [-1.0, -2.3], [-0.6, -2.9], [0.6, -2.9], [1.0, -2.3], [1.0, 0.5]]; ring(upper, mid, [[0, 7.6], [0, 8.7]], false)
  const top: P2[] = [[-1.2, 0.4], [-1.75, -0.2], [-1.75, -2.45], [-1.15, -3.2], [1.15, -3.2], [1.75, -2.45], [1.75, -0.2], [1.2, 0.4]]
  ring(upper, top, [[-0.6, 8.46], [0, 8.74], [0, 8.9]], true); face(upper, lay(top, 8.9), [0, 0, 1]); face(upper, [[-0.6, 0.1, 8.46], [-1.15, -0.45, 8.46], [-1.15, -2.24, 8.46], [-0.86, -2.6, 8.46], [0.86, -2.6, 8.46], [1.15, -2.24, 8.46], [1.15, -0.45, 8.46], [0.6, 0.1, 8.46]] as V3[], [0, 0, -1])

  // ---- guns: two twin 2 cm above, one behind shields below, all pointing at the sky as they stand
  for (const [x, y, lean] of [[0.85, -1.75, -0.42], [-0.85, -0.6, 0.45]]) {
    rod(upper, [x, y, 8.85], [x, y, 9.55], 0.2, 0.12, nr); box(upper, x - 0.24, x + 0.24, y - 0.2, y + 0.2, 9.4, 9.75)
    for (const e of [-0.11, 0.11]) { rod(dark, [x + e, y - lean * 0.3, 9.45], [x + e, y + lean * 0.75, 10.35], 0.055, 0.05, fine ? 6 : 4); rod(dark, [x + e, y + lean * 0.75, 10.33], [x + e, y + lean * 1.75, 11.55], 0.035, 0.03, fine ? 6 : 4) }
    if (fine) { rod(upper, [x - 0.4, y - 0.1, 9.55], [x + 0.4, y - 0.1, 9.55], 0.05, 0.05, 6); rod(dark, [x + 0.36, y - 0.1, 9.55], [x + 0.42, y - 0.1, 9.55], 0.16, 0.16, 10); plate(upper, [[x - 0.3, y - lean * 0.2, 9.3], [x + 0.3, y - lean * 0.2, 9.3], [x + 0.24, y - lean * 0.5, 8.98], [x - 0.24, y - lean * 0.5, 8.98]], [0, 0.6, -0.8], 0.06) }
  }
  rod(upper, [0, -4.4, 7.65], [0, -4.4, 8.75], 0.32, 0.2, nr); box(upper, -0.26, 0.26, -4.85, -3.75, 8.7, 9.2)
  rod(dark, [0, -4.8, 9.05], [0, -6.35, 9.62], 0.07, 0.055, fine ? 8 : 4); rod(dark, [0, -6.3, 9.6], [0, -6.6, 9.71], 0.085, 0.085, fine ? 8 : 4)
  for (const s of [-1, 1]) {
    plate(upper, [[s * 0.12, -5.1, 8.35], [s * 0.62, -5.0, 8.35], [s * 0.62, -4.62, 9.72], [s * 0.12, -4.72, 9.72]], unit([0, -1, 0.27]), 0.07)
    plate(upper, [[s * 0.6, -5.0, 8.35], [s * 0.98, -4.5, 8.35], [s * 0.9, -4.15, 9.5], [s * 0.6, -4.62, 9.72]], unit([s * 0.75, -0.62, 0.2]), 0.07)
  }
  box(upper, -0.62, 0.62, -5.06, -4.98, 8.35, 8.72)
  // sights, masts, the radar's frame and the box on the bridge front
  for (const [x, y, z] of [[0.35, 1.15, 11.6], [0, 3.55, 11.9]]) rod(upper, [x, y, 9.0], [x, y, z], 0.17, 0.035, fine ? 8 : 5)
  { const a: V3 = [-0.75, 1.55, 10.3], b: V3 = [-0.45, 2.75, 10.3], up = (q: V3, k: number): V3 => [q[0], q[1], q[2] + k], c = mix(a, b, 0.5)
    rod(upper, [c[0], c[1], 9.0], up(c, 1.0), 0.055, 0.055, 6)
    for (const e of [a, b]) rod(upper, up(e, -0.04), up(e, 1.14), 0.035)
    for (const k of fine ? [0, 0.28, 0.55, 0.83, 1.1] : [0, 0.55, 1.1]) rod(upper, up(a, k), up(b, k), 0.035)
    if (fine) { for (let i = 0; i < 12; i++) { const q = (k: number): V3 => [0.1, 2.5 + 0.42 * Math.cos((k * Math.PI) / 6), 10.75 + 0.42 * Math.sin((k * Math.PI) / 6)]; rod(upper, q(i), q(i + 1), 0.025) } rod(upper, [0.1, 2.5, 9.0], [0.1, 2.5, 10.36], 0.04) } }
  for (const z of fine ? [9.25, 9.42, 9.59] : [9.34]) box(steel, -0.55, 0.05, 4.0, 4.72, z, z + (fine ? 0.1 : 0.35))
  // on the deck: round housing, exhaust cowls and long lockers at the edge
  rod(upper, [0.5, 5.15, 6.55], [0.5, 5.15, 7.3], 0.38, 0.24, fine ? 12 : 8)
  for (const s of [-1, 1]) {
    { const e = (y: number) => s * (half(y, 6.3) + 0.02); rod(upper, [e(-21), -21, 6.33], [e(-20), -20, 6.33], 0.13, 0.13, nr); rod(upper, [e(-20.02), -20.02, 6.33], [e(-19.4), -19.4, 6.33], 0.13, 0.04, nr) }
    { const e = (y: number) => s * (half(y, 6.6) + 0.13), q: P2[] = [[e(12.4), 12.4], [e(14.6), 14.6], [e(14.6) - s * 0.45, 14.6], [e(12.4) - s * 0.45, 12.4]], r = (z: number) => (s > 0 ? q : [...q].reverse()).map(([x, y]) => [x, y, z] as V3); upper.loft([r(6.5), r(6.8)]); upper.cap(r(6.8), true); upper.cap(r(6.5), false) }
  }

  if (fine) {
    // ---- railings: a rail, a knee rail and posts
    const rail = (path: P2[], z: number, h: number, flare: number, step: number) => {
      const o = (q: P2, k: number): V3 => { const l = Math.hypot(q[0], q[1] + 2.2) || 1; return [q[0] + (q[0] / l) * flare * k, q[1] + ((q[1] + 2.2) / l) * flare * k, z + h * k] }
      for (let i = 0; i + 1 < path.length; i++) {
        for (const k of [1, 0.5]) rod(upper, o(path[i], k), o(path[i + 1], k), 0.028)
        const n = Math.max(1, Math.round(Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]) / step))
        for (let j = 0; j < n + (i + 2 === path.length ? 1 : 0); j++) { const q: P2 = [path[i][0] + ((path[i + 1][0] - path[i][0]) * j) / n, path[i][1] + ((path[i + 1][1] - path[i][1]) * j) / n]; rod(upper, o(q, -0.05), o(q, 1), 0.026) }
      }
    }
    rail([[-1.66, -0.1], [-1.66, -2.4], [-1.1, -3.1], [1.1, -3.1], [1.66, -2.4], [1.66, -0.1]], 8.9, 1.1, 0.2, 0.85)
    const w = 1.48, back = Array.from({ length: 7 }, (_, i) => { const a = (Math.PI * i) / 6; return [-w * Math.cos(a), -4.7 - 1.66 * Math.sin(a)] as P2 })
    rail([[-w, -3.4], ...back, [w, -3.4]], 7.85, 1.05, 0.06, 1.0)
    for (const s of [-1, 1]) {
      const d = (y: number): V3 => [s * (half(y, at(DECK, y)) - 0.12), y, at(DECK, y)], up = (y: number, z: number): V3 => [s * (half(y, at(DECK, y)) - 0.12), y, z]
      const loop = (a: number, b: number, c: number, e: number, z: number) => { rod(upper, plus(d(a), [0, 0, -0.06]), up(b, z), 0.028); rod(upper, up(b, z), up(c, z), 0.028); rod(upper, up(c, z), plus(d(e), [0, 0, -0.06]), 0.028); const m = (z + d(b)[2]) / 2; rod(upper, up((a + b) / 2, m), up((c + e) / 2, m), 0.022); for (let i = 0; i <= Math.round((c - b) / 1.1); i++) { const y = b + ((c - b) * i) / Math.max(1, Math.round((c - b) / 1.1)); rod(upper, plus(d(y), [0, 0, -0.06]), up(y, z), 0.024) } }
      loop(-6.4, -5.7, -2.7, -2.1, 7.6); loop(3.4, 4.5, 4.95, 6.1, 7.6)
      // rungs up the tower's side
      for (const z of [7.0, 7.35, 7.7, 8.0]) rod(upper, [s * 1.31, 0.35, z], [s * 1.31, 0.75, z], 0.02)
      for (const z of [7.0, 7.35, 7.7, 8.0]) for (const y of [0.37, 0.73]) rod(upper, [s * 1.2, y, z], [s * 1.31, y, z], 0.02)
      // ladder to the lower platform
      const l = (y: number, z: number): V3 => [s * (1.02 + (z - 6.6) * 0.33), y, z]
      for (const y of [-5.85, -5.45]) rod(upper, [s * 1.36, y, 6.55], [s * 1.46, y, 7.95], 0.025)
      for (const z of [6.9, 7.2, 7.5]) { void l; rod(upper, [s * (1.385 + (z - 6.9) * 0.071), -5.85, z], [s * (1.385 + (z - 6.9) * 0.071), -5.45, z], 0.02) }
    }
    // ---- the frames that carried the wires
    const tri = (x: number, y: number, h: number, dx: number, dy: number) => { const t: V3 = [x, y, h]; for (const e of [-dx, dx]) { const z = at(DECK, y + dy); rod(upper, [x + e, y + dy, z - 0.06], t, 0.03) } rod(upper, [x, y - dy * 0.3, at(DECK, y) - 0.06], t, 0.03) }
    tri(0, -31.9, 7.15, 0.2, -0.3); tri(0.7, -21.9, 7.85, 0.12, 0.8); tri(-0.7, -22.9, 7.8, 0.12, 0.8); tri(0, 31.2, 8.2, 0.18, -0.4)
    rod(dark, [0, 19.7, 6.7], [0, 19.7, 7.02], 0.13, 0.09, 8); rod(dark, [0, 19.7, 7.0], [0, 19.7, 7.06], 0.17, 0.17, 8)
    // ---- the anchor in its pocket
    const ax = (y: number, z: number, o = 0): V3 => [half(y, z) - 0.02 + o, y, z]
    rod(steel, ax(27.2, 6.05), ax(27.25, 5.6), 0.045); rod(steel, ax(26.98, 5.6), ax(27.52, 5.6), 0.07); rod(steel, ax(27.0, 5.6), ax(26.94, 5.98), 0.06, 0.02); rod(steel, ax(27.5, 5.6), ax(27.58, 5.98), 0.06, 0.02)
  }

  // ---- the boat's name on both sides of the bow
  for (const s of [-1, 1]) {
    const Y = 28.85, Z = 6.4, c: V3 = [s * half(Y, Z), Y, Z], a = sub([s * half(Y + 0.4, Z), Y + 0.4, Z], [s * half(Y - 0.4, Z), Y - 0.4, Z]), b = sub([s * half(Y, Z + 0.15), Y, Z + 0.15], [s * half(Y, Z - 0.15), Y, Z - 0.15])
    const u = unit(s > 0 ? a : [-a[0], -a[1], -a[2]]), v0 = unit(b); let n = unit(cross(u, v0)); if (n[0] * s < 0) n = [-n[0], -n[1], -n[2]]
    const v = unit(sub(v0, [u[0] * dot(u, v0), u[1] * dot(u, v0), u[2] * dot(u, v0)])), put = (p: number, q: number, w: number): V3 => plus(plus(plus(c, u, p), v, q), n, w)
    const m = fine ? 6 : 3, oval: V3[] = []
    for (let e = 0; e < 2; e++) for (let i = 0; i <= m; i++) { const t = Math.PI * (e + i / m) - Math.PI / 2; oval.push(put((e ? -0.31 : 0.31) + 0.21 * Math.cos(t), 0.21 * Math.sin(t), -0.05)) }
    plate(dark, oval, n, 0.2)
    if (fine) {
      const pen = new Pen(), nine = (x: number) => new Pen().circle([x + 0.24, 0.68], 0.2, 0.27, 12).moveTo([x + 0.44, 0.68]).quadTo([x + 0.46, 0.2], [x + 0.1, 0.02], 6)
      pen.moveTo([0, 0.98]).lineTo([0.14, 0.82]).lineTo([0.14, 0.2]).lineTo([0.34, 0.04]).lineTo([0.58, 0.2]).moveTo([0.42, 0.96]).lineTo([0.58, 0.8]).lineTo([0.58, 0.16]).lineTo([0.74, 0.02])
      pen.add(nine(1.05)).add(nine(1.7))
      pen.moveTo([2.85, 0.95]).lineTo([2.46, 0.95]).lineTo([2.44, 0.55]).quadTo([2.88, 0.66], [2.88, 0.3], 5).quadTo([2.86, 0], [2.38, 0.05], 5)
      strokes(brass, pen.paths, { width: 0.115, depth: 0.12, place: (p, q, w) => put((p - 1.45) * 0.27, (q - 0.5) * 0.27, 0.045 + w * 0.27 * 2) })
    }
  }

  const parts = [
    { part: upper, material: finish('u995-light-grey', 0xa9b7b9) as MaterialSpec },
    { part: lower, material: finish('u995-grey', 0x7a8183) as MaterialSpec },
    { part: wood, material: finish('u995-planks', 0x4f463f) as MaterialSpec },
    { part: dark, material: finish('u995-dark', 0x272c30) as MaterialSpec },
    { part: brass, material: finish('u995-brass', 0x8f7a5c, 0.7) as MaterialSpec },
    { part: steel, material: finish('u995-stand', 0x5c666b) as MaterialSpec },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return parts
}

if (import.meta.main) for (const fine of [false, true]) {
  const parts = build(fine), id = 'kiel-u-995', cap = fine ? [40000, 1.5e6] : [6500, 250000]
  const tris = parts.reduce((s, p) => s + p.part.triangles, 0), bytes = writeGlb(id, parts).length
  const add = closeUp(parts, roomFor(tris, cap[0], bytes, cap[1]))
  const out = writeGlb(id, parts); writeFileSync(`models/${id}${fine ? '.detail' : ''}.glb`, out)
  console.log(fine ? 'detail' : 'low', tris, '+', add, 'triangles', out.length, 'bytes', parts.map((p) => p.material.name.slice(5) + ' ' + p.part.triangles).join(', '))
}
