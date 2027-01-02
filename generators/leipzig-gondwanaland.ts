/**
 * Gondwanaland, the tropical hall of Leipzig Zoo (Henchion Reuter, 2011): a triangular net of white steel tubes over
 * 154 m, the foil cushion roof hung below it, and the entrance and technical buildings joined to its south and west side.
 *
 * Model frame: the axes of the UTM grid (x grid east, y grid north), so the survey data fit as they are; placement
 * bearing 357.95. Plan from OSM way/760560327, way/760560317 and way/760560318.
 * Measured: the 120 nodes of the net from the orthophoto, their heights from DOM1 (GeoSN), roof heights of the low
 * buildings from DOM1. Published (Wikipedia): ridge about 36 m, corners 10.1 m over the street, clear span 154 m.
 * Ground: it lies about 4 m higher at the street than at the Parthe in the west, so y = 0 is the lowest ground
 * and all walls and columns run plain down to it.
 * Estimated: depth of the foil below the net, width of bands and posts, the planting seen through the foil.
 * Simplified: cushion grid, rooftop plant, relief of the sign. Left out: cable bracing, the two climbing trees inside.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { range, type XY } from './leipzig-neues-rathaus'
import { write, limb, egg } from './leipzig-kroch-hochhaus'
import { strokes, type Pt } from './lettering'

const STEEL = finish('leipzig-hall-white-steel', 0xeef0ef)
const FOIL = { ...finish('leipzig-hall-foil', 0xdeeaf4, 0.35), opacity: 0.68, doubleSided: true }
const WALL = finish('leipzig-hall-render', 0x9a9081)
const GREY = finish('leipzig-hall-grey', 0xa5a29c) // flat roofs, edge band and posts of the hall, plant
const RED = finish('leipzig-hall-oxide-red', 0x7d3732) // entrance wall, timber of the passage
const PLANTS = finish('leipzig-hall-planting', 0x4f6158)

/** Nodes of the net: east, north, top of the tube (metres, DOM1 zero). Row i counts from the south-west side to the north-east corner. */
const NET: V3[][] = [
  [[-74.53, 15.13, 15.48], [-72.8, 9.57, 17.22], [-68.21, 0.93, 18.6], [-63.22, -8.3, 19.97], [-56.85, -18.27, 21.34], [-48.66, -28.92, 22.54], [-38.72, -39.91, 23.36], [-27.44, -50.7, 23.66], [-15.42, -60.67, 23.36], [-3.29, -69.24, 22.54], [8.36, -76.04, 21.34], [19.07, -81.06, 19.97], [28.54, -84.77, 18.6], [36.51, -88.07, 17.22], [43.31, -88.96, 15.48]],
  [[-70.65, 20.53, 17.22], [-65.82, 13.39, 20.35], [-61.12, 5.47, 23], [-55.22, -3.63, 25.36], [-47.44, -13.94, 27.38], [-37.63, -25.17, 28.88], [-26.12, -36.73, 29.68], [-13.54, -47.88, 29.68], [-0.69, -57.89, 28.88], [11.65, -66.22, 27.38], [22.85, -72.63, 25.36], [32.58, -77.33, 23], [40.81, -80.98, 20.35], [47.84, -84.65, 17.22]],
  [[-63.2, 25.74, 18.6], [-58.45, 18.74, 23], [-52.6, 10.76, 26.8], [-44.99, 1.39, 30.05], [-35.36, -9.3, 32.58], [-23.91, -20.86, 34.21], [-11.2, -32.61, 34.77], [2, -43.78, 34.21], [14.85, -53.68, 32.58], [26.61, -61.88, 30.05], [36.82, -68.25, 26.8], [45.44, -73.04, 23], [52.9, -76.79, 18.6]],
  [[-55.03, 32.1, 19.97], [-49.46, 24.92, 25.36], [-41.89, 16.58, 30.05], [-32.32, 6.81, 33.88], [-20.97, -4.2, 36.63], [-8.3, -15.94, 38.07], [5.02, -27.73, 38.07], [18.2, -38.84, 36.63], [30.49, -48.7, 33.88], [41.31, -56.93, 30.05], [50.45, -63.35, 25.36], [58.18, -67.93, 19.97]],
  [[-45.25, 38.91, 21.34], [-38.23, 31.49, 27.38], [-28.78, 22.74, 32.58], [-17.49, 12.58, 36.63], [-4.9, 1.32, 39.21], [8.4, -10.52, 40.1], [21.75, -22.29, 39.21], [34.45, -33.37, 36.63], [45.88, -43.25, 32.58], [55.62, -51.43, 27.38], [63.62, -57.41, 21.34]],
  [[-33.54, 45.67, 22.54], [-24.78, 38.08, 28.88], [-13.67, 28.95, 34.21], [-1.18, 18.47, 38.07], [12.03, 7.04, 40.1], [25.38, -4.82, 40.1], [38.3, -16.54, 38.07], [50.21, -27.58, 34.21], [60.55, -37.34, 28.88], [68.88, -44.99, 22.54]],
  [[-20.07, 51.99, 23.36], [-9.65, 44.27, 29.68], [2.62, 34.82, 34.77], [15.67, 24.12, 38.07], [28.89, 12.64, 39.21], [41.83, 0.86, 38.07], [54, -10.75, 34.77], [64.83, -21.62, 29.68], [73.56, -30.88, 23.36]],
  [[-5.44, 57.49, 23.66], [6.26, 49.61, 29.68], [19.07, 39.94, 34.21], [32.06, 29.17, 36.63], [44.81, 17.8, 36.63], [57, 6.21, 34.21], [68.13, -5.2, 29.68], [77.26, -15.71, 23.66]],
  [[9.54, 61.84, 23.36], [21.94, 53.77, 28.88], [34.66, 44.01, 32.58], [47.1, 33.36, 33.88], [59.07, 22.24, 32.58], [70.25, 10.89, 28.88], [79.74, -0.3, 23.36]],
  [[24.02, 64.85, 22.54], [36.48, 56.58, 27.38], [48.6, 46.89, 30.05], [60.2, 36.54, 30.05], [71.2, 25.73, 27.38], [80.92, 14.48, 22.54]],
  [[37.34, 66.54, 21.34], [49.27, 58.13, 25.36], [60.48, 48.69, 26.8], [71.13, 38.71, 25.36], [80.94, 27.96, 21.34]],
  [[49.1, 67.15, 19.97], [60.1, 58.73, 23], [70.35, 49.64, 23], [80.06, 39.76, 19.97]],
  [[59.19, 67.03, 18.6], [69.14, 58.74, 20.35], [78.62, 49.83, 18.6]],
  [[67.69, 66.42, 17.22], [76.81, 58.28, 17.22]],
  [[75.08, 65.31, 15.48]],
]
const N = 14, BASE = 1.5, MID: XY = [14.6, -2.8]
NET.forEach((r) => r.forEach((p) => { p[2] -= BASE + 0.5 })) // centre of the tube

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mix = (a: V3, b: V3, t: number): V3 => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as V3
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }, cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

export function build(detail: boolean) {
  const [steel, foil, wall, grey, red, plants] = range(6).map(() => new Part())
  /** A convex polygon turned to face n, with optional normals. */
  const poly = (p: Part, pts: V3[], n: V3, ns?: V3[]) => {
    for (let i = 1; i + 1 < pts.length; i++) {
      const c = cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0])), up = c[0] * n[0] + c[1] * n[1] + c[2] * n[2] > 0, k = up ? [0, i, i + 1] : [0, i + 1, i]
      if (Math.hypot(...c) > 1e-5) p.tri(pts[k[0]], pts[k[1]], pts[k[2]], [0, 0], [0, 0], [0, 0], ns && k.map((j) => ns[j]))
    }
  }
  const area = (q: XY[]) => q.reduce((a, p, i) => { const b = q[(i + 1) % q.length]; return a + p[0] * b[1] - b[0] * p[1] }, 0)
  const ccw = (q: XY[]) => (area(q) > 0 ? q : [...q].reverse())
  const flat = (p: Part, q0: XY[], z: number, up = true) => { // any simple polygon, by clipping ears
    const q = ccw(q0).slice(), cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    for (let guard = 0; q.length > 2 && guard < 999; guard++) for (let i = 0; i < q.length; i++) {
      const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length]
      if (cr(a, b, c) < -1e-9 || q.some((t) => t !== a && t !== b && t !== c && cr(a, b, t) > 1e-9 && cr(b, c, t) > 1e-9 && cr(c, a, t) > 1e-9)) continue
      poly(p, [[...a, z], [...b, z], [...c, z]], [0, 0, up ? 1 : -1]); q.splice(i, 1); break
    }
  }
  /** Walls round a polygon; `skip` leaves out the sides that stand inside another volume. */
  const sides = (p: Part, q0: XY[], z0: number, z1: number, inward = false, skip: number[] = []) => q0.forEach((a, i) => {
    if (skip.includes(i)) return
    const b = q0[(i + 1) % q0.length], s = (area(q0) > 0 ? 1 : -1) * (inward ? -1 : 1)
    poly(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [(b[1] - a[1]) * s, (a[0] - b[0]) * s, 0])
  })
  const inset = (q0: XY[], d: number): XY[] => { const q = ccw(q0), n = q.length; return q.map((b, i) => {
    const a = q[(i + n - 1) % n], c = q[(i + 1) % n], e = (p: XY, r: XY): XY => { const l = Math.hypot(r[0] - p[0], r[1] - p[1]); return [-(r[1] - p[1]) / l, (r[0] - p[0]) / l] }, m = e(a, b), k = e(b, c), t = d / (1 + m[0] * k[0] + m[1] * k[1])
    return [b[0] + (m[0] + k[0]) * t, b[1] + (m[1] + k[1]) * t] }) }
  const kept = new Part() // walls in the narrow gaps behind the hall, also kept whole
  /** A flat-roofed block with a white metal edge round a roof 0.4 m lower. */
  const block = (q0: XY[], z: number, z0 = 0, p = wall, rim = 0.5) => {
    const q = ccw(q0), i = inset(q, rim), n = q.length
    sides(p === wall ? kept : p, q, z0, z - 0.25); const o = inset(q, -0.07); sides(steel, o, z - 0.25, z); flatRing(wall, o, q, z - 0.25, false)
    flatRing(steel, o, i, z); sides(steel, i, z - 0.4, z, true); flat(grey, i, z - 0.4); void n
  }
  const flatRing = (p: Part, a: XY[], b: XY[], z: number, up = true) => a.forEach((c, i) => { const j = (i + 1) % a.length; poly(p, [[...c, z], [...a[j], z], [...b[j], z], [...b[i], z]], [0, 0, up ? 1 : -1]) })
  const rot = (x: number, y: number): XY => [-45.9 + x * 0.9678 + y * 0.2518, -85.5 - x * 0.2518 + y * 0.9678] // the axes of the south building
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [rot(x0, y0), rot(x1, y0), rot(x1, y1), rot(x0, y1)]

  // ================================================================ the steel net
  const rim: V3[] = [...range(N).map((i) => NET[i][0]), ...range(N).map((i) => NET[N - i][i]), ...range(N).map((i) => NET[0][N - i])]
  const out = (p: V3): V3 => { const c: V3 = [14.6, -2.8, -134]; return unit(sub(p, c)) } // the net is close to a sphere
  const tube = (a0: V3, b0: V3, r: number, n: number) => { // open smooth tube, its first edge on top
    const a = join(a0, b0), b = join(b0, a0), t = unit(sub(b, a)), u0 = out(mix(a, b, 0.5)), v = unit(cross(t, u0)), u = cross(v, t)
    for (const i of range(n)) { const e = [i, i + 1].map((k) => { const w = (2 * Math.PI * (k + 0.5)) / n; return [0, 1, 2].map((q) => u[q] * Math.cos(w) + v[q] * Math.sin(w)) as V3 }), at = (c: V3, d: V3, s: number): V3 => [c[0] + d[0] * r * s, c[1] + d[1] * r * s, c[2] + d[2] * r * s], s = 1
      poly(steel, [at(a, e[0], s), at(b, e[0], s), at(b, e[1], s), at(a, e[1], s)], [e[0][0] + e[1][0], e[0][1] + e[1][1], e[0][2] + e[1][2]], [e[0], e[0], e[1], e[1]]) }
  }
  const nT = detail ? 8 : 4, join = (a: V3, b: V3): V3 => { const t = unit(sub(b, a)); return [a[0] - t[0] * 0.3, a[1] - t[1] * 0.3, a[2] - t[2] * 0.3] } // tubes run a little past the nodes
  NET.forEach((r, i) => r.forEach((p, j) => {
    const edge = i === 0 || j === 0 || i + j === N
    if (i + j < N) { tube(p, NET[i + 1][j], j === 0 ? 0.52 : 0.46, nT); tube(p, NET[i][j + 1], i === 0 ? 0.52 : 0.46, nT); tube(NET[i + 1][j], NET[i][j + 1], i + j === N - 1 ? 0.52 : 0.46, nT) }
    if (detail && !edge) { const o = out(p); limb(steel, [[p[0] + o[0] * 0.5, p[1] + o[1] * 0.5, p[2] + o[2] * 0.5], [p[0] - o[0] * 2.4, p[1] - o[1] * 2.4, p[2] - o[2] * 2.4]], [0.3, 0.09], 4) }
  }))
  rim.forEach((p) => { limb(steel, [[p[0], p[1], 0], [p[0], p[1], p[2] - 0.2]], [0.36, 0.36], detail ? 8 : 4); if (detail) limb(steel, [[p[0], p[1], p[2] - 1.0], [p[0], p[1], p[2] - 0.4]], [0.46, 0.46], 8) }); rim.forEach((p, i) => { if (detail || i % N === 0) egg(steel, p, [0.6, 0.6, 0.6], detail ? 8 : 6, detail ? 6 : 4) })

  // ================================================================ the foil roof
  const DROP = 2.6, K = 0.972
  /** A point of the roof skin: i and j in rows of the net, pulled 2 m inside the ring of columns. */
  const skin = (i: number, j: number, lift = 0): V3 => {
    const a = Math.min(N - 1, Math.max(0, Math.floor(i + 1e-6))), b = Math.min(N - 1 - a, Math.max(0, Math.floor(j + 1e-6))), u = i - a, v = j - b
    const A = NET[a][b], B = NET[a + 1][b], C = NET[a][b + 1], D = NET[a + 1]?.[b + 1], q = u + v <= 1 + 1e-6 || !D ? [0, 1, 2].map((k) => A[k] + (B[k] - A[k]) * u + (C[k] - A[k]) * v) : [0, 1, 2].map((k) => D[k] + (C[k] - D[k]) * (1 - u) + (B[k] - D[k]) * (1 - v))
    const o = out(q as V3); return [MID[0] + (q[0] - MID[0]) * K, MID[1] + (q[1] - MID[1]) * K, q[2] - DROP + o[2] * lift]
  }
  if (!detail) for (const i of range(N)) for (const j of range(N - i)) {
    const A: XY[][] = [[[i, j], [i + 1, j], [i, j + 1]]]; if (i + j < N - 1) A.push([[i + 1, j], [i + 1, j + 1], [i, j + 1]])
    for (const t of A) { const p = t.map(([a, b]) => skin(a, b)); poly(foil, p, [0, 0, 1], p.map(out)) }
  } else {
    // cushions: half a row of the net wide, bounded by bars parallel and square to the south-west side
    const at = (i: number, s: number, l = 0) => skin(i, s - i / 2, l), clip = (q: XY[], f: (p: XY) => number): XY[] => q.flatMap((a, k) => { const b = q[(k + 1) % q.length], x = f(a), y = f(b), m: XY[] = []; if (x >= -1e-9) m.push(a); if ((x > 1e-9 && y < -1e-9) || (x < -1e-9 && y > 1e-9)) m.push([a[0] + ((b[0] - a[0]) * x) / (x - y), a[1] + ((b[1] - a[1]) * x) / (x - y)]); return m })
    const strip = (a: V3, b: V3, w: number) => { const o = out(mix(a, b, 0.5)), d = unit(cross(unit(sub(b, a)), o)), m = (p: V3, s: number, h: number): V3 => [p[0] + d[0] * s * w + o[0] * h, p[1] + d[1] * s * w + o[1] * h, p[2] + d[2] * s * w + o[2] * h]
      poly(steel, [m(a, -1, 0.02), m(b, -1, 0.02), m(b, 0, 0.16), m(a, 0, 0.16)], [o[0] - d[0], o[1] - d[1], o[2] - d[2]]); poly(steel, [m(a, 1, 0.02), m(b, 1, 0.02), m(b, 0, 0.16), m(a, 0, 0.16)], [o[0] + d[0], o[1] + d[1], o[2] + d[2]]) }
    for (const a of range(2 * N)) for (const b of range(2 * N)) {
      const i0 = a / 2, s0 = b / 2; let q: XY[] = [[i0, s0], [i0 + 0.5, s0], [i0 + 0.5, s0 + 0.5], [i0, s0 + 0.5]]
      q = clip(clip(q, ([i, s]) => s - i / 2), ([i, s]) => N - i / 2 - s)
      if (q.length < 3 || Math.abs(area(q)) < 1e-6) continue
      const c = q.reduce((m, p) => [m[0] + p[0] / q.length, m[1] + p[1] / q.length] as XY, [0, 0] as XY), C = at(...c, 0.45), P = q.map((p) => at(...p)), o = out(C)
      const nr = P.map((p) => { const d = sub(p, C); return unit([o[0] + d[0] * 0.05, o[1] + d[1] * 0.05, o[2]]) })
      P.forEach((p, k) => { const l = (k + 1) % P.length; poly(foil, [C, p, P[l]], [0, 0, 1], [o, nr[k], nr[l]]) })
      q.forEach((p, k) => { const r = q[(k + 1) % q.length]; if ((Math.abs(p[0] - i0) < 1e-6 && Math.abs(r[0] - i0) < 1e-6 && a) || (Math.abs(p[1] - s0) < 1e-6 && Math.abs(r[1] - s0) < 1e-6)) strip(P[k], P[(k + 1) % q.length], 0.14) })
    }
  }

  // ================================================================ edge band, foil wall, lower wall
  const ring: V3[] = [...range(N).map((i) => skin(i, 0)), ...range(N).map((i) => skin(N - i, i)), ...range(N).map((i) => skin(0, N - i))], off = (p: V3, d: number): XY => { const l = Math.hypot(p[0] - MID[0], p[1] - MID[1]); return [p[0] + ((p[0] - MID[0]) / l) * d, p[1] + ((p[1] - MID[1]) / l) * d] }
  const LOW = (p: V3) => Math.max(p[2] - 6.1, 9.3 - BASE)
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], n: V3 = [b[1] - a[1], a[0] - b[0], 0], s = n[0] * (a[0] - MID[0]) + n[1] * (a[1] - MID[1]) > 0 ? 1 : -1, O: V3 = [n[0] * s, n[1] * s, 0], I: V3 = [-O[0], -O[1], 0], A = off(a, 0.35), B = off(b, 0.35), W = off(a, 0.3), X = off(b, 0.3)
    poly(grey, [[...A, a[2] - 1.05], [...B, b[2] - 1.05], [...B, b[2] + 0.1], [...A, a[2] + 0.1]], O); poly(grey, [[...A, a[2] + 0.1], [...B, b[2] + 0.1], [b[0], b[1], b[2] + 0.02], [a[0], a[1], a[2] + 0.02]], [0, 0, 1]); poly(grey, [[...A, a[2] - 1.05], [...B, b[2] - 1.05], [b[0], b[1], b[2] - 1.05], [a[0], a[1], a[2] - 1.05]], [0, 0, -1])
    poly(grey, [[a[0], a[1], a[2] - 1.05], [b[0], b[1], b[2] - 1.05], [b[0], b[1], b[2] + 0.02], [a[0], a[1], a[2] + 0.02]], I)
    poly(foil, [[a[0], a[1], LOW(a)], [b[0], b[1], LOW(b)], [b[0], b[1], b[2] - 1.05], [a[0], a[1], a[2] - 1.05]], O)
    poly(wall, [[...W, 0], [...X, 0], [...X, LOW(b)], [...W, LOW(a)]], O); poly(wall, [[...W, LOW(a)], [...X, LOW(b)], [b[0], b[1], LOW(b)], [a[0], a[1], LOW(a)]], [0, 0, 1]); poly(wall, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], LOW(b)], [a[0], a[1], LOW(a)]], I)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / 3.8)), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], e = unit(O)
    for (const k of range(m)) { // posts of the foil wall, cover plates of the band
      const c = mix(a, b, (k + 0.5) / m), w = detail ? 0.14 : 0.2, q = (d: number, f: number): XY => [c[0] + t[0] * d + e[0] * f, c[1] + t[1] * d + e[1] * f], foot = (d: number) => LOW(a) + (LOW(b) - LOW(a)) * ((k + 0.5) / m + d / L), z1 = c[2] - 1.0
      if (!detail) { for (const d of [-1, 1]) poly(grey, [[...q(d * w, 0), foot(d * w)], [...q(0, 0.24), foot(0)], [...q(0, 0.24), z1], [...q(d * w, 0), z1]], [t[0] * d + e[0], t[1] * d + e[1], 0]); continue } // from afar: a ridge on the foil
      poly(grey, [[...q(-w, 0.16), foot(-w)], [...q(w, 0.16), foot(w)], [...q(w, 0.16), z1], [...q(-w, 0.16), z1]], O)
      poly(grey, [[...q(-w, 0.06), foot(-w)], [...q(w, 0.06), foot(w)], [...q(w, 0.06), z1], [...q(-w, 0.06), z1]], I)
      if (detail) for (const d of [-1, 1]) poly(grey, [[...q(d * w, 0.06), foot(d * w)], [...q(d * w, 0.16), foot(d * w)], [...q(d * w, 0.16), z1], [...q(d * w, 0.06), z1]], [t[0] * d, t[1] * d, 0])
    }
  })
  // planting seen through the foil
  const garden = new Part() // kept whole: the step that drops hidden triangles takes the foil for opaque
  const H = (i: number, j: number) => 7.5 + 2.4 * Math.sin(i * 2.3 + j * 1.1) + 2.1 * Math.sin(j * 2.9 - i * 0.7)
  const g = (i: number, j: number): V3 => { const p = skin(i, j), e = Math.min(i, j, N - i - j), k = e === 0 ? 0.99 : 1; return [MID[0] + (p[0] - MID[0]) * k, MID[1] + (p[1] - MID[1]) * k, Math.max(5.4, Math.min(p[2] - 6.8, e === 0 ? 6.5 : H(i, j) + 2))] }
  for (const i of range(N)) for (const j of range(N - i)) { poly(garden, [g(i, j), g(i + 1, j), g(i, j + 1)], [0, 0, 1]); if (i + j < N - 1) poly(garden, [g(i + 1, j), g(i + 1, j + 1), g(i, j + 1)], [0, 0, 1]) }

  // ================================================================ the south building and the street canopy
  const Z = (z: number) => z - BASE
  const WEST: XY[] = [[-45.9, -85.5], [-25.4, -90.85], [-17.4, -60.0], [-25.0, -53.9], [-34.6, -45.2], [-36.9, -51.3], [-39.5, -61.3]]
  const SOUTH: XY[] = [[-25.4, -90.85], [1.7, -97.9], [3.0, -93.0], [25.7, -99.0], [28.6, -88.2], [31.6, -87.2], [21.6, -83.0], [8.0, -76.4], [-3.4, -69.8], [-17.0, -60.3]]
  block(WEST, Z(14.3)); block(SOUTH, Z(11.9))
  const plant = (q: XY[], z0: number, z: number, p = grey) => { sides(p, q, z0, z); flat(p === wall ? grey : p, ccw(q), z) }
  block(rect(8.5, 20, 8.5, 32), Z(19.6), Z(13.8)); block(rect(1, 9.5, 32.4, 37), Z(17.2), Z(13.8), grey)
  plant(rect(10, 12.4, 24, 30.5), Z(19.1), Z(21)); for (const y of [11, 18]) for (const x of [10, 15]) plant(rect(x, x + 3, y, y + 3.4), Z(19.1), Z(20.9))
  // ducts and chillers on the lower roof
  plant(rect(24, 25.8, 21.7, 28), Z(11.4), Z(13.9)); plant(rect(24, 48.8, 19.9, 21.7), Z(11.4), Z(14.1)); plant(rect(46.9, 48.8, 4, 19.9), Z(11.4), Z(14.1))
  plant(rect(22.9, 30.9, 2.6, 9.4), Z(11.4), Z(13), steel); plant(rect(37, 40.4, 4.6, 8.9), Z(11.4), Z(13.4), steel)
  if (detail) for (const x of range(4)) for (const y of range(3)) plant(rect(23.5 + x * 1.9, 24.9 + x * 1.9, 3.1 + y * 2.1, 4.5 + y * 2.1), Z(12.9), Z(13.2), grey)
  // loading canopy on the west side
  const dock = rect(-4.6, -0.25, 0.3, 25); sides(steel, dock, Z(9.1), Z(9.55)); flat(steel, dock, Z(9.55)); flat(wall, dock, Z(9.1), false)
  for (const y of [1, 9, 17, 24.3]) { const c = rot(-4.2, y); limb(steel, [[...c, 0], [...c, Z(9.2)]], [0.14, 0.14], 4) }
  if (detail) for (const y of [5, 12, 19]) { const q = rect(-0.12, 0.3, y, y + 4); sides(grey, q, 0, Z(8)); flat(grey, q, Z(8)) }

  const shed: XY[] = [[-37.1, -51.0], [-41.8, -50.0], [-39.0, -39.4], [-35.1, -43.5]]; sides(steel, shed, Z(9.1), Z(9.55)); flat(steel, shed, Z(9.55)); flat(wall, shed, Z(9.1), false)
  for (const [x, y] of [[-41.4, -49.7], [-39.1, -40.6]]) limb(steel, [[x, y, 0], [x, y, Z(9.2)]], [0.14, 0.14], 4)

  // the passage with its timber beams, red wall and sign
  const PASS: XY[] = [[1.7, -97.9], [24.4, -103.8], [25.65, -99.1], [2.95, -93.1]], pz = 11.05
  const L4 = (x: number, y: number): XY => [1.7 + x * 0.9678 + y * 0.255, -97.9 - x * 0.2516 + y * 0.967], LL = 23.45
  const beam = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => { const q = [L4(x0, y0), L4(x1, y0), L4(x1, y1), L4(x0, y1)]; sides(p, q, z0, z1); flat(p, q, z1); flat(p, q, z0, false) }
  void PASS
  for (const [x0, x1, y0, y1] of [[0, LL + 0.25, -0.45, 0], [LL - 0.25, LL + 0.25, 0, 4.75]]) { beam(wall, x0, x1, y0, y1, Z(pz - 0.75), Z(pz - 0.12)); beam(steel, x0 - 0.06, x1 + 0.06, y0 - 0.06, y1 + 0.06, Z(pz - 0.12), Z(pz)) }
  for (const k of range(detail ? 11 : 6)) { const x = 1.2 + (k * 21) / (detail ? 10 : 5); beam(red, x - 0.12, x + 0.12, 0, 4.9, Z(pz - 1.35), Z(pz - 0.8)); beam(red, x - 0.1, x + 0.1, -0.35, -0.05, 0, Z(pz - 0.75)) }
  beam(wall, LL - 0.45, LL + 0.25, -0.5, 0.2, 0, Z(pz - 0.7))
  { const a = L4(0.3, 4.72), b = L4(LL + 0.15, 4.72), c: XY = [27.1, -94.1], d: XY = [28.7, -88.1], n: V3 = [-0.25, -0.97, 0], e: V3 = [0.97, -0.25, 0], o = (p: XY, k: number): XY => [p[0] + k * 0.968, p[1] - k * 0.252]
    poly(red, [[...a, 0], [...b, 0], [...b, Z(10.4)], [...a, Z(10.4)]], n); poly(red, [[...o([25.7, -99.0], 0.18), 0], [...o(c, 0.18), 0], [...o(c, 0.18), Z(10.4)], [...o([25.7, -99.0], 0.18), Z(10.4)]], e); poly(red, [[...o([25.7, -99.0], 0.18), 0], [...b, 0], [...b, Z(10.4)], [...o([25.7, -99.0], 0.18), Z(10.4)]], n)
    { const s: XY = [25.7, -99.0], f = o(s, 0.18), g = o(c, 0.18); for (const q of [[a, b, s, [3, -93]], [b, f, s], [s, f, g, c]] as XY[][]) flat(red, q, Z(10.4)) } // top of the red facing
    // glazed entrance: pale foil-coloured panes over a dark ground
    poly(plants, [[...o(c, 0.16), 0], [...o(d, 0.16), 0], [...o(d, 0.16), Z(10.4)], [...o(c, 0.16), Z(10.4)]], e)
    for (const t of [0.013, 0.25, 0.5, 0.75, 1]) { const q = [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t] as XY, k = (u: number, v: number): XY => [q[0] + u * 0.968 + v * 0.252, q[1] - u * 0.252 + v * 0.968]; const s = [k(0, -0.07), k(0.32, -0.07), k(0.32, 0.07), k(0, 0.07)]; sides(grey, s, 0, Z(10.4)); flat(grey, s, Z(10.4)) }
    // the sign: an arch of cast stone with the gecko
    const m = o([26.35, -96.5], 0.18), at = (u: number, z: number, h: number): V3 => [m[0] + u * 0.252 + h * 0.968, m[1] + u * 0.968 - h * 0.252, Z(4.75) + z]
    const arch: XY[] = [[-1.25, 2.1], ...range(detail ? 11 : 7).map((i) => { const w = Math.PI * (1 - i / (detail ? 10 : 6)); return [1.15 * Math.cos(w), 2.75 + 1.35 * Math.sin(w)] as XY }), [1.25, 2.1]], put = (q: XY[], h0: number, h1: number) => { poly(wall, q.map(([u, z]) => at(u, z, h1)), e); q.forEach((p, i) => { const r = q[(i + 1) % q.length], cu = q.reduce((t, v) => t + v[0] / q.length, 0), cz = q.reduce((t, v) => t + v[1] / q.length, 0), hu = (p[0] + r[0]) / 2 - cu, hz = (p[1] + r[1]) / 2 - cz; let x = r[1] - p[1], y = p[0] - r[0]; if (x * hu + y * hz < 0) { x = -x; y = -y } poly(wall, [at(...p, h0), at(...r, h0), at(...r, h1), at(...p, h1)], [x * 0.252, x * 0.968, y]) }) }
    put(arch, 0, 0.3); put([[-1.45, 1.35], [1.45, 1.35], [1.45, 2.1], [-1.45, 2.1]], 0, 0.42)
    if (detail) { // the name in the plinth, letters half a metre high
      const o8 = (x: number, r: number, a0 = 0, a1 = 360): Pt[] => range(9).map((i) => { const a = ((a0 + ((a1 - a0) * i) / 8) * Math.PI) / 180; return [x + r * Math.cos(a), 0.3 + 0.28 * Math.sin(a)] })
      const G: Record<string, [number, Pt[][]]> = { G: [0.72, [[...range(8).map((i): Pt => { const a = ((45 + i * 40) * Math.PI) / 180; return [0.32 + 0.25 * Math.cos(a), 0.5 + 0.46 * Math.sin(a)] }), [0.56, 0.46], [0.36, 0.46]]]], o: [0.58, [o8(0.27, 0.2)]], n: [0.56, [[[0.08, 0], [0.08, 0.6]], [[0.08, 0.42], [0.25, 0.58], [0.42, 0.42], [0.42, 0]]]], d: [0.58, [o8(0.25, 0.18), [[0.45, 0], [0.45, 1]]]], w: [0.74, [[[0.05, 0.6], [0.2, 0.02], [0.35, 0.5], [0.5, 0.02], [0.65, 0.6]]]], a: [0.58, [o8(0.25, 0.18), [[0.45, 0], [0.45, 0.6]]]], l: [0.24, [[[0.1, 0], [0.1, 1]]]] }
      const word = [...'Gondwanaland'], total = word.reduce((t, c) => t + G[c][0], 0), k = 2.55 / total, all: Pt[][] = []; let u = -total / 2
      for (const c of word) { all.push(...G[c][1].map((q) => q.map(([x, y]): Pt => [u + x, y]))); u += G[c][0] }
      strokes(grey, all, { width: 0.13, depth: 0.07, place: (x, y, d) => at(x * k, 1.5 + y * 0.46, 0.42 + d) })
    }
    if (detail) { const S = range(15).map((i) => { const w = i * 0.5, r = 0.16 + i * 0.033; return at(-0.1 + r * Math.cos(w), 2.95 + r * Math.sin(w), 0.34) }); limb(wall, S, S.map((_, i) => 0.05 + i * 0.008), 5); limb(wall, [at(0.45, 2.7, 0.34), at(0.35, 3.4, 0.38), at(0.5, 3.95, 0.4), at(0.85, 4.05, 0.4)], [0.1, 0.17, 0.14, 0.05], 6)
      for (const [u, z, x, y] of [[0.4, 3.0, 0.95, 2.85], [0.36, 3.6, 0.95, 3.5], [0.34, 3.4, -0.3, 3.75]]) limb(wall, [at(u, z, 0.36), at(x, y, 0.34)], [0.07, 0.05], 4) }
  }
  // canopy along the street, on round columns
  const CAN: XY[] = [[28.65, -88.0], [42.4, -91.3], [38.1, -107.4], [45.4, -109.3], [63.2, -65.1], [57.6, -64.6], [55.1, -69.0], [49.8, -77.6], [44.0, -85.4], [41.9, -86.9], [31.9, -84.4]]
  { const q = ccw(CAN), i = inset(q, 0.5); sides(steel, q, Z(9.95), Z(11.1)); flatRing(steel, q, i, Z(11.1)); sides(steel, i, Z(10.9), Z(11.1), true); flat(grey, i, Z(10.9)); flat(wall, q, Z(9.95), false) }
  const col = (x: number, y: number) => limb(wall, [[x, y, 0], [x, y, Z(10)]], [0.24, 0.24], detail ? 8 : 4)
  for (const k of range(8)) col(45 + (k * 16.2) / 7, -107.6 + (k * 41.0) / 7); for (const k of range(4)) col(39.2 + k * 1.15, -106.4 + k * 4.3); col(34.5, -88.7)
  // the wall behind it, with the glazed corner
  const back: XY[] = [[28.7, -88.1], [33.0, -86.4], [41.2, -88.0], [45.6, -83.0], [50.4, -75.8], [54.6, -68.0], [57.6, -61.5]]
  back.slice(1).forEach((b, i) => { const a = back[i], n: V3 = [b[1] - a[1], a[0] - b[0], 0], glazed = i === 1 || i === 2; poly(glazed ? plants : wall, [[...a, 0], [...b, 0], [...b, Z(10)], [...a, Z(10)]], n); { const v = unit(n), k = (p: XY): XY => [p[0] - v[0] * 0.2, p[1] - v[1] * 0.2]; poly(wall, [[...k(a), 0], [...k(b), 0], [...k(b), Z(10)], [...k(a), Z(10)]], [-n[0], -n[1], 0]); poly(wall, [[...a, Z(10)], [...b, Z(10)], [...k(b), Z(10)], [...k(a), Z(10)]], [0, 0, 1]) }
    if (glazed) { const u = unit(n), L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(L / 1.9), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; const at = (s: number, d: number): XY => [a[0] + t[0] * s + u[0] * d, a[1] + t[1] * s + u[1] * d]
      for (const k of range(m + 1)) { const s = (L * k) / m, q = [at(s - 0.06, 0), at(s + 0.06, 0), at(s + 0.06, 0.16), at(s - 0.06, 0.16)]; sides(grey, q, 0, Z(10)) } } })

  // ================================================================ the west building over the Parthe path
  const PAV: XY[] = [[-83.6, 2.4], [-66.0, -2.2], [-62.0, -8.6], [-54.0, -19.8], [-45.0, -32.1], [-81.3, -22.8], [-78.8, -13.1]]
  block(PAV, Z(10.35))
  const deck: XY[] = [[-87.1, -10.7], [-86.6, -8.9], [-84.9, -2.3], [-84.3, -0.4], [-82.95, -0.75], [-79.1, -12.75]]; sides(steel, deck, Z(9.3), Z(9.75)); flat(steel, deck, Z(9.75)); flat(wall, deck, Z(9.3), false)
  for (const [x, y] of [[-86.4, -10.2], [-85.3, -5.9], [-84.2, -1.5]]) limb(wall, [[x, y, 0], [x, y, Z(9.4)]], [0.16, 0.16], detail ? 6 : 4)
  if (detail) for (const [x, y] of [[-73, -7.5], [-66, -12], [-60, -20], [-72, -14.5]]) { const q: XY[] = [[x, y], [x + 1.4, y - 0.37], [x + 1.77, y + 1.03], [x + 0.37, y + 1.4]]; sides(grey, q, Z(9.9), Z(10.6)); flat(steel, q, Z(10.6)) }

  return [{ part: steel, material: STEEL }, { part: foil, material: FOIL }, { part: wall, material: WALL, after: kept }, { part: grey, material: GREY }, { part: red, material: RED }, { part: plants, material: PLANTS, after: garden }]
}

if (import.meta.main) await write('leipzig-gondwanaland', 'Gondwanaland Leipzig', build, /foil$/)
