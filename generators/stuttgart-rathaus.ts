/**
 * Rathaus Stuttgart: the front of 1953-56 by Paul Schmohl and Paul Stohrer on
 * the Marktplatz with its clock tower, the office wing on the south-east, and
 * the wings of 1905 round two courts behind.
 *
 *   bun generators/stuttgart-rathaus.ts
 *     -> models/stuttgart-rathaus.glb and .detail.glb
 *
 * Frame: anchor 9.1778820, 48.7748019, bearing 47 (-Z is the Marktplatz
 * front). Points are metres east and north of 9.17825, 48.77473, heights h
 * metres above 244.33 m a.s.l.; P() turns both into the model's. The lowest
 * map terrain under the footprint is 244.76 m and the map stands y = 0 0.3 m
 * under it.
 *
 * Sources
 * - OSM (ODbL): relation/365948 and its parts: plan.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Rathaus in Stuttgart, 2024.jpg", Szczecinolog, CC BY-SA 4.0
 *   "Rathaus Stuttgart Gesamtansicht.jpg", MargitSimon, CC BY-SA 4.0
 *   "Landeshauptstadt Stuttgart Rathaus.jpg", Bildtechnik Braendle, CC BY-SA 4.0
 *   "Landappbw 939878 1819 Stuttgarter Rathaus Stuttgart.jpg", Till Spiegel, CC0
 *   "Landappbw 910565 1819 Rathaus Stuttgart.jpg", Martin Hahn, CC0
 *   "Landappbw 178949 1819 Rathausturm Stuttgart.jpg", wkrauth, CC0
 *   "20220818 Stuttgarter Rathaus 01.jpg", Flocci Nivis, CC BY 4.0
 *   "Rathaus Stuttgart Uhrturm.jpg", MargitSimon, CC BY-SA 4.0
 *   "Rathaus Stuttgart.jpg", Bildtechnik Braendle, CC BY-SA 4.0
 *   "Rathaus Stuttgart1.jpg", Silesia711, CC BY-SA 4.0
 *   "S-Rathaus-1.jpg", SchiDD, CC BY-SA 4.0
 *   "S-Rathaus-2.jpg", SchiDD, CC BY-SA 4.0
 *   "Seitlicher Blick auf das Stuttgarter Rathaus - panoramio.jpg", qwesy qwesy, CC BY 3.0
 *   "Stuttgart Rathaus P1020020.JPG", JuergenG, CC BY-SA 3.0
 *
 * Measured: plan (OSM), eaves, ridges and roof levels (DOM1, LoD2), ground.
 * Traced from single photos onto the walls: the front's window grid and
 * string courses, the carillon and dials, the south-east wall of 1905.
 * Estimated: the window bays of the 1905 north-west wall beyond their number
 * of rows, most of its south-west wall, all court walls, the depth of the
 * entrance and the passage, the office wing's shop floor (four window rows and
 * the ribs are counted from photos).
 * Left out: the RATSKELLER lettering, banners, lamps, trees, flags.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type P2 = [number, number]
type Mat = 'lime' | 'frame' | 'sand' | 'tile' | 'dark' | 'window'

const BEARING = 47, AX = -27, AY = 8
const GROUND0 = 244.49 // m a.s.l. of y = 0
const LIFT = 244.33 - GROUND0, FOOT = -LIFT
const cb = Math.cos(BEARING * Math.PI / 180), sb = Math.sin(BEARING * Math.PI / 180)
/** Survey frame (metres east and north of 9.17825, 48.77473; h above 244.33) to the model's. */
const P = (p: P2, h: number): V3 => [(p[0] - AX) * cb - (p[1] - AY) * sb, (p[0] - AX) * sb + (p[1] - AY) * cb, h + LIFT]

const at = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** Outward normal of a run walked with the building on its left. */
const out = (a: P2, b: P2): P2 => { const l = dist(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
/** The path moved outward by d, corners mitred. */
const offset = (path: P2[], d: number, closed = false): P2[] => path.map((p, i) => {
  const n = path.length
  const prev = i > 0 ? path[i - 1] : closed ? path[n - 1] : null, next = i < n - 1 ? path[i + 1] : closed ? path[0] : null
  const a = prev ? out(prev, p) : null, b = next ? out(p, next) : null
  if (!a || !b) { const m = (a ?? b)!; return [p[0] + m[0] * d, p[1] + m[1] * d] }
  const k = 1 + a[0] * b[0] + a[1] * b[1]
  return [p[0] + (a[0] + b[0]) * d / k, p[1] + (a[1] + b[1]) * d / k]
})


function build(detail: boolean) {
  const parts: Record<Mat, Part> = { lime: new Part(), frame: new Part(), sand: new Part(), tile: new Part(), dark: new Part(), window: new Part() }
  const { lime, frame, sand, tile, dark } = parts, glass = parts.window

  const face = (p: Part, a: P2, b: P2, h0: number, h1: number) => { if (h1 - h0 > 1e-4) p.quad(P(a, h0), P(b, h0), P(b, h1), P(a, h1)) }
  /** Upright face whose top (and bottom) edges slope. */
  const faceS = (p: Part, a: P2, b: P2, a0: number, b0: number, a1: number, b1: number) => p.quad(P(a, a0), P(b, b0), P(b, b1), P(a, a1))
  type H = number | ((q: P2) => number)
  /** Flat or evenly sloping polygon, ear-clipped, facing up or down. Corners counter-clockwise. */
  const flat = (p: Part, poly: P2[], h: H, up = true) => {
    const z = (c: P2) => typeof h === 'number' ? h : h(c)
    const q = poly.map((c) => c), cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (q.length > 2) {
      let cut = false
      for (let i = 0; i < q.length; i++) {
        const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length], turn = cr(a, b, c)
        if (turn < -1e-9) continue
        if (turn > 1e-9 && q.some((s) => s !== a && s !== b && s !== c && cr(a, b, s) >= 0 && cr(b, c, s) >= 0 && cr(c, a, s) >= 0)) continue
        if (turn > 1e-9) { if (up) p.tri(P(a, z(a)), P(b, z(b)), P(c, z(c))); else p.tri(P(a, z(a)), P(c, z(c)), P(b, z(b))) }
        q.splice(i, 1); cut = true; break
      }
      if (!cut) throw new Error('flat: not a simple polygon')
    }
  }
  const band = (p: Part, path: P2[], d1: number, d0: number, h0: number, h1: number, o: { closed?: boolean; top?: boolean; bottom?: boolean; inner?: boolean; ends?: boolean } = {}) => {
    const A = offset(path, d1, o.closed), B = offset(path, d0, o.closed), n = path.length, m = o.closed ? n : n - 1
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % n
      face(p, A[i], A[j], h0, h1)
      if (o.inner !== false) face(p, B[j], B[i], h0, h1)
      if (o.top !== false) p.quad(P(A[i], h1), P(A[j], h1), P(B[j], h1), P(B[i], h1))
      if (o.bottom !== false) p.quad(P(B[i], h0), P(B[j], h0), P(A[j], h0), P(A[i], h0))
    }
    if (!o.closed && o.ends !== false) { face(p, B[0], A[0], h0, h1); face(p, A[n - 1], B[n - 1], h0, h1) }
  }
  const on = (a: P2, b: P2, s: number, d = 0): P2 => { const n = out(a, b), q = at(a, b, s / dist(a, b)); return [q[0] + n[0] * d, q[1] + n[1] * d] }
  /** A box standing off a wall run a-b: s0..s1 along it, d0..d1 out from it. */
  const block = (p: Part, a: P2, b: P2, s0: number, s1: number, d0: number, d1: number, h0: number, h1: number, o: { back?: boolean; top?: boolean; bottom?: boolean } = {}) => {
    const k = [on(a, b, s0, d1), on(a, b, s1, d1), on(a, b, s1, d0), on(a, b, s0, d0)]
    face(p, k[0], k[1], h0, h1); face(p, k[1], k[2], h0, h1); face(p, k[3], k[0], h0, h1)
    if (o.back) face(p, k[2], k[3], h0, h1)
    if (o.top !== false) p.quad(P(k[0], h1), P(k[1], h1), P(k[2], h1), P(k[3], h1))
    if (o.bottom !== false) p.quad(P(k[3], h0), P(k[2], h0), P(k[1], h0), P(k[0], h0))
  }

  type Run = [P2, P2]
  const len = (r: Run) => dist(r[0], r[1])
  /** Convex outline drawn on a wall run, standing from d0 to d1 off it. */
  const plate = (p: Part, r: Run, pts: P2[], d0: number, d1: number, sides = true) => {
    const v = (q: P2, d: number) => P(on(r[0], r[1], q[0], d), q[1])
    for (let i = 1; i < pts.length - 1; i++) p.tri(v(pts[0], d1), v(pts[i], d1), v(pts[i + 1], d1))
    if (sides) pts.forEach((c, i) => { const n = pts[(i + 1) % pts.length]; p.quad(v(c, d0), v(n, d0), v(n, d1), v(c, d1)) })
  }
  const ringPts = (s: number, h: number, r: number, n: number, a0 = 0): P2[] => Array.from({ length: n }, (_, k) => [s + r * Math.cos(a0 + 2 * Math.PI * k / n), h + r * Math.sin(a0 + 2 * Math.PI * k / n)])
  const B = (p: Part, r: Run, s0: number, s1: number, d0: number, d1: number, h0: number, h1: number, o: { back?: boolean; top?: boolean; bottom?: boolean } = {}) => block(p, r[0], r[1], s0, s1, d0, d1, h0, h1, o)

  // ---- walls with openings: strips between the rows, cells between the openings -------------
  /** stone: the 1956 window in its dark stone surround; lights: old mullioned window; arch: the same under a round arch; open: left open; plain: a pane. */
  type Hole = { s0: number; s1: number; h0: number; h1: number; k: 'stone' | 'lights' | 'arch' | 'open' | 'plain'; n?: number; m?: Mat; d?: number }
  const wall = (p: Part, r: Run, h0: number, h1: number, all: Hole[]) => {
    const holes = detail ? all : all.map((q): Hole => q.k === 'arch' && q.s1 - q.s0 < 2 ? { ...q, k: 'plain' } : q)
    const [a, b] = r, l = len(r), hs = holes.filter((q) => q.h1 > h0 && q.h0 < h1), ys = [...new Set([h0, h1, ...hs.flatMap((q) => [q.h0, q.h1])])].filter((y) => y >= h0 && y <= h1).sort((x, y) => x - y)
    const f = (m: Part, s0: number, s1: number, y0: number, y1: number, d = 0) => { if (s1 - s0 > 1e-3) face(m, on(a, b, s0, d), on(a, b, s1, d), y0, y1) }
    let from = h0
    // the foot of a wall has a corner every few metres, so the map reads it as standing on one level
    const base = (y0: number, y1: number) => { const n = y0 === FOOT ? Math.max(1, Math.round(l / (detail ? 5 : 8))) : 1; if (n === 1 || y1 - y0 < 0.5) { f(p, 0, l, y0, y1); return } const y = Math.min(y1, y0 + 1.2); for (let k = 0; k < n; k++) f(p, l * k / n, l * (k + 1) / n, y0, y); f(p, 0, l, y, y1) }
    for (let i = 0; i + 1 < ys.length; i++) {
      const y0 = ys[i], y1 = ys[i + 1], here = hs.filter((q) => q.h0 < y1 - 1e-6 && q.h1 > y0 + 1e-6).sort((x, y) => x.s0 - y.s0)
      if (!here.length) continue
      base(from, y0); from = y1
      let s = 0
      for (const q of here) { f(p, s, q.s0, y0, y1); s = q.s1 }
      f(p, s, l, y0, y1)
    }
    base(from, h1)
    for (const q of hs) {
      const g = parts[q.m ?? 'window'], w = q.s1 - q.s0
      if (q.k === 'open') continue
      if (q.k === 'stone') { // surround flush with the wall, pane set back in a pale metal frame
        const t = 0.32, u0 = q.s0 + t, u1 = q.s1 - t, v0 = q.h0 + t * 0.8, v1 = q.h1 - t * 0.8
        f(frame, q.s0, q.s1, q.h0, v0); f(frame, q.s0, q.s1, v1, q.h1); f(frame, q.s0, u0, v0, v1); f(frame, u1, q.s1, v0, v1)
        if (!detail) { f(g, u0, u1, v0, v1); continue }
        reveal(frame, r, u0, u1, v0, v1, 0.2)
        const e = 0.07
        f(lime, u0, u1, v0, v0 + e, -0.14); f(lime, u0, u1, v1 - e, v1, -0.14); f(lime, u0, u0 + e, v0 + e, v1 - e, -0.14); f(lime, u1 - e, u1, v0 + e, v1 - e, -0.14)
        f(g, u0, u1, v0, v1, -0.2)
        continue
      }
      const D = q.d ?? 0.35
      if (q.k === 'plain') { if (detail) { reveal(p, r, q.s0, q.s1, q.h0, q.h1, D); f(g, q.s0, q.s1, q.h0, q.h1, -D) } else f(g, q.s0, q.s1, q.h0, q.h1); continue }
      const n = q.n ?? 3
      if (q.k === 'lights') {
        if (!detail) { f(g, q.s0, q.s1, q.h0, q.h1); continue }
        reveal(p, r, q.s0, q.s1, q.h0, q.h1, D); f(g, q.s0, q.s1, q.h0, q.h1, -D)
        for (let k = 1; k < n; k++) { const s = q.s0 + w * k / n; B(p, r, s - 0.13, s + 0.13, -D, -0.05, q.h0, q.h1, { top: false, bottom: false }) }
        B(p, r, q.s0 - 0.12, q.s1 + 0.12, 0, 0.14, q.h0 - 0.18, q.h0)
        continue
      }
      // round arch: spandrels, soffit, lights running up into the arch
      const R = w / 2, c = q.s0 + R, hs0 = q.h1 - R, m = detail ? 10 : 4
      const arc = (rr: number): P2[] => Array.from({ length: m + 1 }, (_, i) => [c + rr * Math.cos(Math.PI * i / m), hs0 + rr * Math.sin(Math.PI * i / m)]), A = arc(R)
      const v = (q0: P2, d: number) => P(on(a, b, q0[0], d), q0[1])
      for (let i = 0; i < m; i++) { const k: P2 = i < m / 2 ? [q.s1, q.h1] : [q.s0, q.h1]; p.tri(v(A[i], 0), v(k, 0), v(A[i + 1], 0)) }
      const pane: P2[] = [[q.s0, q.h0], [q.s1, q.h0], ...A], z = detail ? -D : 0
      for (let i = 1; i < pane.length - 1; i++) if (dist(pane[i], pane[i + 1]) > 1e-3) g.tri(v(pane[0], z), v(pane[i], z), v(pane[i + 1], z))
      if (!detail) continue
      for (let i = 0; i < m; i++) p.quad(v(A[i], 0), v(A[i + 1], 0), v(A[i + 1], -D), v(A[i], -D))
      face(p, on(a, b, q.s0, 0), on(a, b, q.s0, -D), q.h0, hs0); face(p, on(a, b, q.s1, -D), on(a, b, q.s1, 0), q.h0, hs0)
      p.quad(v([q.s0, q.h0], 0), v([q.s1, q.h0], 0), v([q.s1, q.h0], -D), v([q.s0, q.h0], -D))
      for (let k = 1; k < n; k++) { const s = q.s0 + w * k / n, y = hs0 + Math.sqrt(Math.max(0, R * R - (s - c) ** 2)); B(p, r, s - 0.13, s + 0.13, -D, -0.05, q.h0, y, { top: false, bottom: false }) }
      if (w > 2) { // hood mould
        const O = arc(R + 0.3), I = arc(R + 0.02)
        for (let i = 0; i < m; i++) { p.quad(v(I[i], 0.12), v(O[i], 0.12), v(O[i + 1], 0.12), v(I[i + 1], 0.12)); p.quad(v(O[i], 0.12), v(O[i], 0), v(O[i + 1], 0), v(O[i + 1], 0.12)); p.quad(v(I[i + 1], 0.12), v(I[i + 1], 0), v(I[i], 0), v(I[i], 0.12)) }
        for (const e of [0, m]) { const q0 = e ? O[m] : I[0], q1 = e ? I[m] : O[0]; p.quad(v(q0, 0), v(q1, 0), v(q1, 0.12), v(q0, 0.12)) }
        if (q.h0 > 1) B(p, r, q.s0 - 0.12, q.s1 + 0.12, 0, 0.14, q.h0 - 0.18, q.h0)
      }
    }
  }
  const reveal = (p: Part, r: Run, s0: number, s1: number, h0: number, h1: number, D: number) => {
    const c = (s: number, d: number) => on(r[0], r[1], s, d)
    face(p, c(s0, 0), c(s0, -D), h0, h1); face(p, c(s1, -D), c(s1, 0), h0, h1)
    p.quad(P(c(s0, 0), h0), P(c(s1, 0), h0), P(c(s1, -D), h0), P(c(s0, -D), h0))
    p.quad(P(c(s0, -D), h1), P(c(s1, -D), h1), P(c(s1, 0), h1), P(c(s0, 0), h1))
  }
  const row = (k: Hole['k'], spans: [number, number][], h0: number, h1: number, n?: number): Hole[] => spans.map(([s0, s1]) => ({ s0, s1, h0, h1, k, n }))
  const cols = (n: number, first: number, pitch: number, w: number): [number, number][] => Array.from({ length: n }, (_, k): [number, number] => [first + k * pitch - w / 2, first + k * pitch + w / 2])
  /** String course: a square lip along an open path. */
  const lip = (path: P2[], h: number, o: { closed?: boolean; m?: Part; d?: number; t?: number; d0?: number } = {}) => band(o.m ?? lime, path, o.d ?? 0.14, o.d0 ?? 0, h - (o.t ?? 0.24) / 2, h + (o.t ?? 0.24) / 2, { closed: o.closed, inner: false, ends: true })
  /** The front's string courses: a pale lip over a shadow line. */
  const course = (path: P2[], h: number, closed = false) => { if (detail) { lip(path, h, { closed, d: 0.18, t: 0.26 }); lip(path, h - 0.2, { closed, m: frame, d: 0.07, t: 0.14 }) } else lip(path, h, { closed, m: frame, d: 0.12, t: 0.2 }) }
  const coping = (path: P2[], h: number, closed = false) => band(lime, path, 0.1, -0.3, h, h + 0.28, { closed, bottom: true })

  // storeys of the 1956 front: windows by row, string courses between
  const ROWS: [number, number][] = [[3.4, 5.95], [7.7, 10.25], [11.9, 14.5]], UP: [number, number][] = [[16.1, 18.7], [20.3, 22.85], [23.6, 26.15]]
  const STR = [6.95, 11.05, 15.2, 19.45], NT = 27.05

  // ---- clock tower -----------------------------------------------------------------------
  const F0: P2 = [-16, 35], F1: P2 = [-23.2, 42.6], F2: P2 = [-29.6, 36.2], F3: P2 = [-22.3, 28.7]
  const TF: Run = [F0, F1], TN: Run = [F1, F2], TB: Run = [F2, F3], TS: Run = [F3, F0], SHAFT = 47.9
  {
    const W = len(TF), D = len(TN), c2: [number, number][] = [[3.75, 6.15], [7.05, 9.45]]
    const face2: Hole[] = [[11.85, 14.5], [16, 18.7], [20.2, 22.9], [23.5, 26.15], [27.7, 30.35], [30.9, 33.55], [35.05, 37.6], [38.3, 40.9], [42.3, 44.95]].flatMap(([a, b]) => row('stone', c2, a, b))
    wall(lime, TF, FOOT, SHAFT, [...face2, { s0: 4.05, s1: 9.4, h0: 2.3, h1: 10.27, k: 'open' }])
    for (const r of [TN, TS]) wall(lime, r, r === TS ? FOOT : 26, SHAFT, [])
    wall(lime, TB, 24, SHAFT, [])
    // entrance: a deep recess, glazed doors, a stone balcony across it, steps up from the square
    { const c = (s: number, d: number) => on(F0, F1, s, d), E = 2.6
      face(frame, c(4.05, 0), c(4.05, -E), 2.3, 10.27); face(frame, c(9.4, -E), c(9.4, 0), 2.3, 10.27)
      lime.quad(P(c(4.05, 0), 2.3), P(c(9.4, 0), 2.3), P(c(9.4, -E), 2.3), P(c(4.05, -E), 2.3)); dark.quad(P(c(4.05, -E), 10.27), P(c(9.4, -E), 10.27), P(c(9.4, 0), 10.27), P(c(4.05, 0), 10.27))
      face(glass, c(4.05, -E), c(9.4, -E), 2.3, 10.27)
      B(frame, TF, 4.05, 9.4, -E, -0.15, 6.35, 7.35)
      if (detail) { for (let k = 0; k <= 5; k++) { const s = 4.2 + k * 1; B(dark, TF, s, s + 0.12, -E, -E + 0.1, 2.3, 10.27, { top: false, bottom: false }) } B(dark, TF, 4.05, 9.4, -E, -E + 0.07, 5, 5.12); B(dark, TF, 4.05, 9.4, -0.3, -0.22, 7.95, 8.03, { back: true }) }
      const n = detail ? 4 : 2; for (let k = 0; k < n; k++) B(lime, TF, 3.2, W, 0, (k + 1) * 0.42 * 4 / n, FOOT, 2.3 - k * 0.9 / n)
    }
    course([F0, F1, F2, F3], 41.6, true); course([F0, F1, F2, F3], 34.45, true)
    course([F3, F0, F1, F2], 27.1)
    lip([F0, F1, F2, F3], SHAFT - 0.14, { closed: true, d: 0.18, t: 0.28 }); flat(lime, [F0, F1, F2, F3], SHAFT)
    // belfry: side walls in two leaves with a slot, open front and back
    const T1 = 61, a = 0.3, b = 1, sl0 = 5.25, sl1 = 5.95
    for (const [r, f] of [[TN, true], [TS, false]] as [Run, boolean][]) {
      const s = (v: number) => f ? v : D - v, seg = (v0: number, v1: number, h: number) => B(lime, r, Math.min(s(v0), s(v1)), Math.max(s(v0), s(v1)), -b, -a, SHAFT, h, { back: true, bottom: false })
      seg(0.3, sl0, T1); seg(sl1, D - 0.3, T1 - 0.35)
      const m = s((sl0 + sl1) / 2)
      B(dark, r, m - 0.6, m + 0.6, -0.9, 0.55, SHAFT - 1, SHAFT + 0.7)
      if (detail) B(dark, r, m - 0.12, m + 0.12, -0.8, -0.45, SHAFT + 0.7, T1 - 0.9)
      // small dial below the slot: twelve discs and two hands
      const hc = 44.65, R = 1.42
      for (let k = 0; k < 12; k++) { const t = Math.PI * k / 6; if (detail) plate(dark, r, ringPts(m + R * Math.sin(t), hc + R * Math.cos(t), 0.23, 8), 0, 0.13); else plate(dark, r, ringPts(m + R * Math.sin(t), hc + R * Math.cos(t), 0.3, 4, Math.PI / 4), 0, 0.08, false) }
      for (const [t, l, w] of [[-1.1, 1, 0.13], [0.9, 1.25, 0.08]] as V3[]) { const u: P2 = [Math.sin(t), Math.cos(t)], q = (x: number, y: number): P2 => [m + u[0] * x + u[1] * y, hc + u[1] * x - u[0] * y]; plate(dark, r, [q(-0.3, w), q(l, w), q(l, -w), q(-0.3, -w)], 0, 0.16) }
    }
    const core: P2[] = [on(F0, F1, 0.88, -1.9), on(F0, F1, W - 0.88, -1.9), on(F2, F3, 0.88, -1.9), on(F2, F3, W - 0.88, -1.9)]
    core.forEach((q, i) => face(dark, q, core[(i + 1) % 4], SHAFT, 60.1)); flat(frame, core, 60.1)
    for (const [r, u] of [[TF, (x: number) => x], [TB, (x: number) => W - x]] as [Run, (x: number) => number][]) {
      const bx = (p: Part, x0: number, x1: number, d0: number, d1: number, h0: number, h1: number, o = {}) => B(p, r, Math.min(u(x0), u(x1)), Math.max(u(x0), u(x1)), d0, d1, h0, h1, o)
      bx(lime, b, W - b, -1.95, -a, 59.4, 60.55, { back: true })
      // grey-green steel frame, bell stages, the red dial and the planet dial beside it
      bx(dark, b, W - b, -1.9, -0.6, 48.75, 49.05); bx(dark, b, W - b, -1.9, -0.55, 53.25, 53.5); bx(dark, b, 4.1, -1.9, -0.6, 55.95, 56.15)
      bx(dark, 3.92, 4.12, -1.9, -0.55, 53.5, 59.4); bx(dark, b, b + 0.2, -1.9, -0.6, 49.05, 59.4); bx(dark, W - b - 0.2, W - b, -1.9, -0.6, 49.05, 59.4)
      bx(tile, 4.12, W - b - 0.2, -1.9, -0.75, 53.6, 58.9)
      const cx = u((4.12 + W - b - 0.2) / 2), hc = 56.25, z = -0.75, disc = (s: number, h: number, q: number, d = 0.1) => plate(sand, r, ringPts(s, h, q, detail ? 12 : 6), z, z + d, detail)
      for (let k = 0; k < 12; k++) {
        const t = Math.PI * k / 6, v: P2 = [Math.sin(t), Math.cos(t)], q = (x: number, y: number): P2 => [cx + v[0] * x + v[1] * y, hc + v[1] * x - v[0] * y]
        if (k % 3) plate(sand, r, [q(1.75, 0.09), q(2.35, 0.09), q(2.35, -0.09), q(1.75, -0.09)], z, z + 0.09, detail); else plate(sand, r, [q(1.72, 0), q(2.05, 0.33), q(2.38, 0), q(2.05, -0.33)], z, z + 0.09, detail)
      }
      for (const [t, l, w] of [[-0.95, 1.25, 0.16], [1.05, 2, 0.09]] as V3[]) { const v: P2 = [Math.sin(t), Math.cos(t)], q = (x: number, y: number): P2 => [cx + v[0] * x + v[1] * y, hc + v[1] * x - v[0] * y]; plate(sand, r, [q(-0.5, w), q(l, w * 0.6), q(l, -w * 0.6), q(-0.5, -w)], z, z + 0.2, detail) }
      disc(cx, hc, 0.42, 0.26)
      bx(dark, b + 0.2, 3.92, -1.9, -0.95, 56.15, 59.1)
      { const x = u((b + 0.2 + 3.92) / 2), y = 57.6, zz = -0.95; for (const [i, q] of [[0, 0.42], [1, 0.36], [2, 0.36], [3, 0.36]] as P2[]) { const t = i * Math.PI / 2; plate(i === 2 ? frame : sand, r, ringPts(x + 0.85 * Math.sin(t), y + 0.85 * Math.cos(t), q, detail ? 10 : 6), zz, zz + 0.1, detail) } plate(sand, r, [[x - 0.1, y - 0.4], [x + 0.1, y - 0.4], [x + 0.05, y + 0.6], [x - 0.05, y + 0.6]], zz, zz + 0.12, detail) }
      // bells
      const bell = (s: number, top: number, q: number) => {
        const c = on(r[0], r[1], s, -1.15), n = detail ? 8 : 4, ring = (k: number, h: number): V3[] => Array.from({ length: n }, (_, i) => P([c[0] + q * k * Math.cos(2 * Math.PI * i / n), c[1] + q * k * Math.sin(2 * Math.PI * i / n)], h))
        const rs = detail ? [ring(1, top - q * 1.7), ring(0.72, top - q * 1.25), ring(0.55, top - q * 0.4), ring(0.3, top)] : [ring(0.95, top - q * 1.7), ring(0.5, top)]
        frame.loft(rs); const t = rs[rs.length - 1], z0 = rs[0]
        for (let i = 1; i < n - 1; i++) { frame.tri(t[0], t[i], t[i + 1]); dark.tri(z0[0], z0[i + 1], z0[i]) }
      }
      bell(u(2.55), 55.75, 0.72)
      const w6 = (W - 2 * b - 0.4) / 6
      for (let k = 0; k < 6; k++) {
        const x = b + 0.2 + (k + 0.5) * w6
        if (k) bx(dark, x - w6 / 2 - 0.06, x - w6 / 2 + 0.06, -1.9, -0.6, 49.05, 53.25, { top: false, bottom: false })
        bell(u(x), 52.6, detail ? 0.42 : 0.62)
        if (detail) { bell(u(x), 51.6, 0.34); bell(u(x - 0.3), 50.5, 0.2); bell(u(x + 0.3), 50.5, 0.2); bx(dark, x - w6 / 2 + 0.06, x + w6 / 2 - 0.06, -1.3, -1.2, 52.9, 53, { back: true }); bx(dark, x - w6 / 2 + 0.06, x + w6 / 2 - 0.06, -1.3, -1.2, 51.6, 51.7, { back: true }); bx(dark, x - w6 / 2 + 0.06, x + w6 / 2 - 0.06, -1.3, -1.2, 50.5, 50.6, { back: true }) }
      }
    }
    { const c = on(F0, F1, W / 2, -D / 2), k: Run = [on(F0, F1, W / 2 - 1.6, -D / 2 + 1), on(F0, F1, W / 2 + 1.6, -D / 2 + 1)]; void c; B(lime, k, 0, len(k), -2, 0, 60.1, 61.2, { back: true, bottom: false }) }
  }

  // ---- the high block, right of the tower ----------------------------------------------------
  const B1: P2 = [-37.1, 57.5], B2: P2 = [-46.3, 49.5], S0: P2 = [-47.1, 50.3], S1: P2 = [-47.6, 49.9], S2: P2 = [-54.8, 43.6], S3: P2 = [-55.9, 42.7], J1: P2 = [-55.2, 41.9], J2: P2 = [-45.8, 31.8], C1: P2 = [-31.7, 15.5]
  {
    const front: Run = [F1, B1], c6 = cols(6, 1.9, 3.3, 2.25)
    wall(lime, front, FOOT, NT, [...ROWS, ...UP].flatMap(([a, b]) => row('stone', c6, a, b)))
    wall(lime, [B1, B2], FOOT, NT, [])
    face(lime, B2, S0, FOOT, NT); face(lime, S0, S1, FOOT, NT); face(lime, S2, S3, FOOT, NT); face(lime, S3, J1, FOOT, NT); face(lime, J1, J2, FOOT, NT - 0.4)
    for (const h of STR) course([[-18.4, 32.4], F0, F1, B1, B2], h)
    // stair hall: dark metal and glass
    const st: Run = [S1, S2], L = len(st), sc: [number, number][] = [[0.5, 1.4], [1.6, 3.4], [3.6, 4.5], [5.0, 5.9], [6.1, 7.9], [8.1, 9]]
    wall(dark, st, FOOT, NT, [[4, 6.7], [8, 10.7], [12, 14.7], [16, 18.7], [19.7, 22.3], [22.8, 25.5]].flatMap(([a, b]) => row('plain', sc, a, b).map((q) => ({ ...q, d: 0.12 }))))
    if (detail) for (let k = 0; k <= 6; k++) B(dark, st, Math.min(L - 0.14, k * L / 6), Math.min(L, k * L / 6 + 0.14), 0, 0.12, FOOT, NT - 0.1)
    // courtyard side
    wall(lime, [J2, C1], FOOT, NT - 0.4, ([[7.7, 10.2], [11.9, 14.4], [16.1, 18.6], [20.3, 22.8]] as [number, number][]).flatMap(([a, b]) => row('plain', cols(5, 2.6, 4.05, 2.4), a, b)))
    flat(lime, [F1, B1, B2, S0, S1, S2, S3, J1, J2, C1, F3, F2], NT - 0.4)
    coping([F1, B1, B2, S0, S1, S2, S3], NT)
    { const k = [F1, B1, B2, S0, S1, S2, S3, J1]; for (let i = 0; i < 7; i++) face(lime, on(k[i], k[i + 1], len([k[i], k[i + 1]]), -0.02), on(k[i], k[i + 1], 0, -0.02), NT - 0.4, NT) }
    // Stuttgardia, the city's figure, on a bracket on the street side
    { const r: Run = [B1, B2], s = 6.6
      B(lime, r, s - 0.45, s + 0.45, 0, 0.75, 2.75, 3)
      const c = on(B1, B2, s, 0.4), n = detail ? 8 : 5, ring = (q: number, h: number): V3[] => Array.from({ length: n }, (_, i) => P([c[0] + q * Math.cos(2 * Math.PI * i / n), c[1] + q * Math.sin(2 * Math.PI * i / n)], h))
      dark.loft([ring(0.36, 3), ring(0.27, 4.2), ring(0.33, 4.75), ring(0.12, 5), ring(0.17, 5.2), ring(0.05, 5.42)])
      B(dark, r, s - 0.62, s - 0.2, 0.35, 0.5, 4.3, 4.45, { back: true }) }
    if (detail) for (let k = 0; k < 5; k++) B(dark, front, 1.9 + k * 3.8, 2.05 + k * 3.8, -0.15, 0, NT + 0.28, NT + 0.7, { back: true })
  }

  // ---- the low wing with the council hall storey over a terrace -------------------------------------
  const A0: P2 = [14.7, 2.8], A1: P2 = [-18.7, 32.67], Q0: P2 = [12, -1.2], Q1: P2 = [6.6, -7.3], Q2: P2 = [0.1, -13.2], V0: P2 = [-17.5, 4.3], V1: P2 = [-9.4, -3.7]
  {
    const low: Run = [A0, A1], L = len(low), ctr = Array.from({ length: 13 }, (_, k) => L - 1.95 - 3.42 * (12 - k)), c13 = ctr.map((s): [number, number] => [s - 1.13, s + 1.13]), TER = 16.15, SET = 2.6, X0 = 2, PASS = 7
    const doors = [4, 5]
    wall(lime, low, FOOT, TER, [...row('stone', c13.filter((_, k) => !doors.includes(k)), 3.4, 5.95), ...row('stone', c13, 7.7, 10.25), ...row('stone', c13, 11.9, 14.5), ...doors.map((k): Hole => ({ s0: c13[k][0], s1: c13[k][1], h0: FOOT, h1: 6.2, k: 'open' }))])
    if (detail) for (const k of [0, 1, 2, 3, 6, 7]) { const [a, b] = c13[k]; B(dark, low, a + 0.15, b - 0.15, 0, 0.07, 1.75, 2.6) } // cellar grilles
    wall(lime, [Q0, A0], FOOT, TER, [])
    for (const h of [6.95, 11.05, 15.2]) course([Q0, A0, A1], h)
    { // passage: two openings in the front, one behind
      const c = (s: number, d: number) => on(A0, A1, s, d), a = c13[4][0], m0 = c13[4][1], m1 = c13[5][0], b = c13[5][1], T = 0.9
      const r0 = V1, r1 = on(V1, Q2, 6.4)
      face(lime, c(a, 0), c(a, -T), FOOT, 6.2); face(lime, c(m0, -T), c(m0, 0), FOOT, 6.2); face(lime, c(m1, 0), c(m1, -T), FOOT, 6.2); face(lime, c(b, -T), c(b, 0), FOOT, 6.2)
      for (const [s0, s1] of [[a, m0], [m1, b]]) lime.quad(P(c(s0, -T), 6.2), P(c(s1, -T), 6.2), P(c(s1, 0), 6.2), P(c(s0, 0), 6.2))
      face(lime, c(m1, -T), c(m0, -T), FOOT, 6.2); face(lime, c(b, -T), c(a, -T), 6.2, PASS)
      face(frame, c(a, -T), r1, FOOT, PASS); face(frame, r0, c(b, -T), FOOT, PASS)
      flat(frame, [c(a, -T), c(b, -T), r0, r1], PASS, false)
      if (detail) for (let k = 0; k < 9; k++) for (const h of [3, 4.2, 5.4]) B(dark, [r0, c(b, -T)], 2 + k * 1.9, 2.8 + k * 1.9, 0, 0.07, h, h + 0.7)
    }
    // terrace, planted parapet, glass wall between stone piers
    const g0 = on(A0, A1, X0, -SET), g1 = on(A0, A1, L, -SET), up: Run = [g0, g1], LU = len(up), top = (p: P2) => { const d = -((p[0] - A0[0]) * out(A0, A1)[0] + (p[1] - A0[1]) * out(A0, A1)[1]); return 24.9 + 0.105 * Math.min(22, Math.max(0, d - 2)) }
    const T0 = 15.5
    flat(frame, [Q0, A0, A1, on(A0, A1, L, -SET - 0.05), on(A0, A1, X0, -SET - 0.05), Q1], T0)
    face(lime, on(A0, A1, L, -0.32), on(A0, A1, 0.32, -0.32), T0, TER); lime.quad(P(A0, TER), P(A1, TER), P(on(A0, A1, L, -0.32), TER), P(on(A0, A1, 0.32, -0.32), TER))
    { const a = on(A0, A1, 0.32, -0.32), q = on(Q0, A0, 0, -0.32); face(lime, a, q, T0, TER); lime.quad(P(Q0, TER), P(A0, TER), P(a, TER), P(q, TER)) }
    face(glass, g0, g1, T0, 23.75)
    ctr.forEach((s, k) => {
      const x = s - X0
      if (x - 1.71 > 0.3) B(frame, up, x - 1.71 - 0.2, x - 1.71 + 0.2, 0, 0.35, T0, 23.75, { top: false, bottom: false })
      if (detail) { for (const e of [-0.95, 0.95]) if (x + e > 0.6) B(dark, up, x + e - 0.05, x + e + 0.05, 0, 0.1, T0, 23.75, { top: false, bottom: false }); B(dark, up, Math.max(0.5, x - 1.51), Math.min(LU, x + 1.51), 0, 0.07, 22.6, 22.7) }
      if (detail && k) { const f: P2[] = [on(A0, A1, s, -0.16)], c = f[0], ring = (q: number, h: number): V3[] => Array.from({ length: 6 }, (_, i) => P([c[0] + q * Math.cos(Math.PI * i / 3), c[1] + q * Math.sin(Math.PI * i / 3)], h)); dark.loft([ring(0.1, TER), ring(0.34, TER + 0.35), ring(0.3, TER + 0.6), ring(0.08, TER + 0.85)]) }
    })
    if (detail) { B(dark, low, 0.4, L, -0.2, -0.14, TER + 0.55, TER + 0.61, { back: true }) }
    // roof: rises toward the back; stone fascia
    const e0 = on(A0, A1, X0 - 0.3, -2), e1 = on(A0, A1, L, -2)
    const end: P2 = on(A0, A1, X0 - 0.3, -SET)
    const roof: P2[] = [e0, e1, F3, C1, [-25, 13.3], V0, V1, Q2, Q1, end]
    flat(lime, roof, top)
    face(lime, e0, e1, 23.75, top(e0) + 0.3); face(lime, e1, e0, top(e0), top(e0) + 0.3)
    lime.quad(P(on(A0, A1, X0 - 0.3, -SET), 23.75), P(on(A0, A1, L, -SET), 23.75), P(e1, 23.75), P(e0, 23.75))
    faceS(lime, Q1, end, FOOT, FOOT, top(Q1) + 0.3, top(end) + 0.3); faceS(lime, end, e0, 23.75, 23.75, top(end) + 0.3, top(e0) + 0.3); faceS(lime, e0, end, top(e0), top(end), top(e0) + 0.3, top(end) + 0.3); faceS(lime, end, Q1, top(end), top(Q1), top(end) + 0.3, top(Q1) + 0.3)
    face(lime, on(A0, A1, X0 - 0.3, -SET), g0, T0, 23.75)
    // step up to the high block's roof
    { const a = C1, b = F3; faceS(lime, a, b, 24, 24, NT - 0.4, NT - 0.4); faceS(lime, b, a, 24, 24, top(b), top(a)) }
    // rear: stone wall, then glazed floors over the passage mouth
    wall(lime, [V0, V1], FOOT, 27.3, [])
    face(lime, V1, V0, 26.5, 27.3); lime.quad(P(V0, 27.3), P(V1, 27.3), P(on(V0, V1, len([V0, V1]), -0.35), 27.3), P(on(V0, V1, 0, -0.35), 27.3)); { const l = len([V0, V1]); face(lime, on(V0, V1, l, -0.35), on(V0, V1, 0, -0.35), 26.5, 27.3); face(lime, on(V0, V1, 0, -0.35), V0, 26, 27.3); face(lime, V1, on(V0, V1, l, -0.35), 26, 27.3) }
    const rg: Run = [V1, Q2], R = len(rg), gc: [number, number][] = [[0.35, 2.55], [2.95, 5.15], [5.55, 7.75], [8.15, 10.3]]
    wall(lime, rg, FOOT, 27.3, [{ s0: 0, s1: 6.4, h0: FOOT, h1: PASS, k: 'open' }, ...([[8.6, 11.3], [12.6, 15.3], [16.6, 19.3], [20.8, 24.4]] as [number, number][]).flatMap(([a, b]) => row('plain', gc, a, b).map((q) => ({ ...q, d: 0.5 })))])
    for (const h of [8.2, 12.2, 16.2, 20.3]) B(dark, rg, 0.1, 10.5, 0, 0.3, h, h + 0.22)
    if (detail) for (const [a, b] of gc) for (const [h0, h1] of [[8.6, 11.3], [12.6, 15.3], [16.6, 19.3], [20.8, 24.4]]) { B(dark, rg, (a + b) / 2 + 0.4, (a + b) / 2 + 0.48, -0.5, -0.4, h0, h1, { top: false, bottom: false }); B(dark, rg, a, b, -0.5, -0.43, h0 + 0.8, h0 + 0.88) }
    face(lime, Q2, V1, 26.5, 27.3)
    // corner block over the end of the wing
    const cb0: P2[] = [Q2, [6.6, -7.3], [1.6, -2.3], [-4.6, -8.6]]
    cb0.forEach((a, i) => { const b = cb0[(i + 1) % 4]; face(lime, a, b, i > 1 ? 24.5 : FOOT, 27.75) }); flat(lime, cb0, 27.75)
    { const c: P2 = [0.3, -7.6], ring = (q: number, h: number): V3[] => Array.from({ length: 8 }, (_, i) => P([c[0] + q * Math.cos(Math.PI * i / 4), c[1] + q * Math.sin(Math.PI * i / 4)], h)), t = ring(0.5, 28.6); lime.loft([ring(1.1, 27.75), t]); for (let i = 1; i < 7; i++) lime.tri(t[0], t[i], t[i + 1]) }
    // roof lights and lamps
    if (detail) { for (const [x, y] of [[-2.8, 8.6], [-3.9, 7.4], [-8.2, 2.6], [-9.3, 1.4], [-7, 3.8]] as P2[]) { const r: Run = [[x - 1, y - 1], [x + 0.6, y + 0.6]], h = top([x, y]); B(lime, r, 0, len(r), -0.6, 0.2, h - 0.2, h + 0.35, { back: true, bottom: false }) }
      for (let k = 0; k < 9; k++) B(dark, [e0, e1], 2 + k * 4.8, 2.15 + k * 4.8, -0.3, -0.15, top(e0) + 0.25, top(e0) + 0.75, { back: true }) }
    // lift and stair head between front block and old wing, and its low neighbour
    const lh: P2[] = [[-32.2, 9.4], [-30.7, 7.9], [-24.6, 13.6], [-26.1, 15.1]]; lh.forEach((a, i) => face(lime, a, lh[(i + 1) % 4], FOOT, 30.2)); flat(lime, lh, 30.2)
    const ln: P2[] = [[-31.7, 15.5], [-33.7, 13.6], [-34.3, 13], [-32.2, 9.4], [-26.1, 15.1]]; ln.forEach((a, i) => { if (i < 3) face(lime, a, ln[i + 1], FOOT, 15.6) }); flat(lime, ln, 15.6)
    faceS(lime, C1, [-25, 13.3], FOOT, FOOT, top(C1), top([-25, 13.3])); faceS(lime, [-25, 13.3], V0, FOOT, FOOT, top([-25, 13.3]), top(V0))
  }

  // ---- the office wing on the south-east: ribs, window bands, a planted roof -------------------------
  {
    const E0: P2 = [1.5, -11.8], E1: P2 = [50.9, -56.3], E2: P2 = [59.9, -47.2], EN: P2 = [56, -43.9], E3: P2 = [57.7, -42], HT = 20.8
    const ne: Run = [E3, Q0], sw: Run = [E0, E1], bandsH: [number, number][] = [[6.85, 8.6], [10.4, 12.15], [13.95, 15.7], [17.5, 19.25]]
    for (const [r, s1] of [[ne, len(ne)], [sw, len(sw)]] as [Run, number][]) {
      wall(frame, r, FOOT, HT, [...bandsH.map(([a, b]): Hole => ({ s0: 0.3, s1: s1 - 0.3, h0: a, h1: b, k: 'plain', d: 0.3 })), { s0: 0.6, s1: s1 - 0.6, h0: FOOT, h1: 5.2, k: 'plain', m: 'dark', d: 0.9 }])
      // concrete ribs in a wide and narrow rhythm, full height over the shops
      const n = Math.round(s1 / (detail ? 2.8 : 6.4)), rib = (s: number) => B(frame, r, s - 0.12, s + 0.12, 0, 0.4, 5.25, HT - 0.5)
      for (let k = 0; k <= n; k++) {
        rib(Math.min(s1 - 0.12, Math.max(0.12, s1 * k / n)))
        if (detail && k < n) { const s = s1 * (k + 0.62) / n; rib(s); for (const [a, b] of bandsH) B(frame, r, s - 0.12, s + 0.12, -0.3, 0, a, b, { top: false, bottom: false }); if (k) for (const [a, b] of bandsH) B(frame, r, s1 * k / n - 0.12, s1 * k / n + 0.12, -0.3, 0, a, b, { top: false, bottom: false }) }
      }
      // shop windows under a fascia
      const D = detail ? -0.9 : 0, m = detail ? 9 : 3, w = (s1 - 1.2) / m
      for (let k = 0; k < m; k++) { const a = 0.6 + k * w + 0.3, b = 0.6 + (k + 1) * w - 0.3; face(glass, on(r[0], r[1], a, D + 0.1), on(r[0], r[1], b, D + 0.1), 1.9, 3.9); if (detail) { B(dark, r, a - 0.08, b + 0.08, D, D + 0.04, 1.8, 3.95); if (k) B(frame, r, a - 0.5, a - 0.1, D, -0.17, FOOT, 4, { top: false, bottom: false }) } }
      B(lime, r, 0.62, s1 - 0.62, D, D + (detail ? 0.75 : 0.3), 4, 4.45)
      B(lime, r, 0, s1, 0, 0.12, HT - 0.5, HT)
    }
    wall(frame, [E1, E2], FOOT, HT, []); wall(frame, [E2, EN], FOOT, HT, []); wall(frame, [EN, E3], FOOT, HT, [])
    face(lime, Q0, Q1, FOOT, HT); face(frame, Q1, E0, FOOT, HT)
    flat(frame, [E0, E1, E2, EN, E3, Q0, Q1], HT)
    band(lime, [E0, E1, E2, EN, E3, Q0], 0.12, -0.35, HT, HT + 0.3)
    for (let k = 0; k < 4; k++) { const o = 1.9 * k - 0.4, r: Run = [[20.5 + o * 0.68 - 2.2, -13.6 + o * 0.73 - 5.2], [45.4 + o * 0.68 - 2.2, -36 + o * 0.73 - 5.2]]; const [p, q] = r; B(dark, [q, p], 0, len(r), -1.1, 0, HT, HT + 0.55, { back: true, bottom: false }) }
    { const r: Run = [[11.5, -11.8], [17, -16.8]]; B(lime, [r[1], r[0]], 0, len(r), -6, 0, HT, HT + 3.2, { back: true, bottom: false }) }
    { const r: Run = [[40.5, -42], [44, -45.2]]; B(lime, [r[1], r[0]], 0, len(r), -4, 0, HT, HT + 2, { back: true, bottom: false }) }
  }

  // ---- the wings of 1905 round two courts ---------------------------------------------------------------
  const EV = 22.9, W0 = 11.5, SL = 0.557, RG = EV + W0 / 2 * SL, STRING = 19.95, OV = 0.9
  const R3: [number, number][] = [[8.6, 11.2], [12.6, 15.2], [16.7, 19.3]]
  const SW: Run = [[-95.7, 0.8], [-53.3, -31.6]], SE: Run = [[-46.2, -22.8], V0], NW: Run = [J1, [-89.2, 9.8]], EA: Run = [SW[1], SE[0]], WE: Run = [NW[1], SW[0]]
  /** Street wall: sandstone, then a rendered attic storey above a string course. */
  const old = (r: Run, holes: Hole[], attic: [number, number][], o: { n?: number } = {}) => {
    wall(sand, r, FOOT, STRING, holes); wall(lime, r, STRING, EV - OV * SL - 0.16, row('lights', attic, 20.35, 21.95, o.n ?? 3).map((q) => ({ ...q, d: 0.25 })))
    lip([r[0], r[1]], STRING, { m: sand, d: 0.2, t: 0.3 })
  }
  const inner = (r: Run, w: number): Run => [on(r[0], r[1], len(r), -w), on(r[0], r[1], 0, -w)]
  { // street sides
    const s4: [number, number][] = [[2.6, 5.9], [12.9, 15.9], [23.2, 26.6]], s3: [number, number][] = [[7.9, 10.2], [18.4, 21], [29.3, 32], [33.7, 36.6]]
    old(SE, [...R3.flatMap(([a, b]) => [...row('lights', s4, a, b, 4), ...row('lights', s3, a, b, 3)]), ...row('arch', [[2.7, 6.3], [12.8, 16.4], [23.9, 27.5]], 4.75, 7.65, 4), ...row('lights', [[18.8, 21.3], [29.8, 32.2], [33.8, 36.5]], 4.75, 7.2, 3), ...row('arch', [[2.7, 4.1], [4.9, 6.3], [13, 14.3], [15.2, 16.5], [23.7, 25], [25.9, 27.2], [35, 36.3]], 1.6, 3.2, 1).map((q) => ({ ...q, m: 'dark' as Mat })), ...row('arch', [[29.7, 32.7]], FOOT, 4.1, 1).map((q) => ({ ...q, m: 'dark' as Mat, d: 0.8 }))].filter((q) => !(q.k === 'arch' && q.h0 < 1 && !detail)),
      [[2.2, 5], [6.8, 9.6], [11.6, 14.6], [16.8, 19.8], [21.8, 25], [27.2, 30], [32.4, 35.4]])
    // doorway with its carved head
    { B(sand, SE, 8.3, 11, 0, 0.3, FOOT, 6.1); B(dark, SE, 8.95, 10.35, 0.24, 0.36, 1.5, 4.9); if (detail) { B(sand, SE, 8.95, 10.35, 0.3, 0.55, 4.9, 5.1); plate(sand, SE, [[8.95, 5.1], [10.35, 5.1], [9.65, 5.85]], 0.3, 0.45) } }
    old(EA, [...R3.flatMap(([a, b]) => row('lights', [[2.3, 5], [7.4, 9.8]], a, b, 3)), ...row('arch', [[1.6, 4.3], [6.7, 9.4]], 4.75, 7.65, 3), ...row('arch', [[2.0, 3.8], [7.1, 8.9]], 1.9, 3.5, 1).map((q) => ({ ...q, m: 'dark' as Mat }))], [[2.4, 3.3], [5.6, 6.5], [8.6, 9.5]], { n: 1 })
    { // the red sandstone figure under its canopy
      const s = 6.2, c = on(EA[0], EA[1], s, 0.42), n = detail ? 8 : 5, ring = (q: number, h: number): V3[] => Array.from({ length: n }, (_, i) => P([c[0] + q * Math.cos(2 * Math.PI * i / n), c[1] + q * Math.sin(2 * Math.PI * i / n)], h))
      sand.loft([ring(0.05, 11.2), ring(0.42, 12.2), ring(0.5, 12.6)]); const t = ring(0.5, 12.6); for (let i = 1; i < n - 1; i++) sand.tri(t[0], t[i], t[i + 1])
      tile.loft([ring(0.4, 12.6), ring(0.33, 14), ring(0.4, 14.9), ring(0.14, 15.15), ring(0.2, 15.4), ring(0.06, 15.65)])
      const u = ring(0.5, 16.1); sand.loft([u, ring(0.42, 16.9), ring(0.2, 17.6), ring(0.03, 18.7)]); for (let i = 1; i < n - 1; i++) sand.tri(u[0], u[i + 1], u[i]) }
    if (detail) for (const [c, h0] of [[EA[0], 13], [EA[1], 9.2], [SW[0], 13], [NW[1], 13]] as [P2, number][]) { // corner shafts on corbels
      const ring = (q: number, h: number): V3[] => Array.from({ length: 8 }, (_, i) => P([c[0] + q * Math.cos(Math.PI * i / 4), c[1] + q * Math.sin(Math.PI * i / 4)], h)); sand.loft([ring(0.1, h0 - 0.7), ring(0.42, h0 - 0.1), ring(0.34, h0), ring(0.34, STRING), ring(0.01, STRING + 0.22)]) }
    const bays = (r: Run, n: number, first: number, pitch: number, plain = 0) => { // plain: bays at the far end with one window only
      const full = cols(n, first, pitch, 2.6), c = full.slice(0, n - plain), rest = full.slice(n - plain), even = c.filter((_, k) => k % 2 === 0), odd = c.filter((_, k) => k % 2)
      old(r, [...R3.flatMap(([a, b], i) => row('lights', i ? c : full, a, b, 3)), ...row('arch', even.map(([a, b]): [number, number] => [a - 0.3, b + 0.3]), 4.75, 7.65, 4), ...row('lights', odd, 4.75, 7.2, 3), ...row('arch', c.flatMap(([a, b]): [number, number][] => [[a - 0.1, a + 1.1], [b - 1.1, b + 0.1]]), 2, 3.4, 1).map((q) => ({ ...q, m: 'dark' as Mat }))], [...c, ...rest], {})
    }
    bays(NW, 9, 2.7, 5.2); bays(SW, 9, 6.2, 5.1, 3); bays(WE, 2, 2.9, 5.2)
    if (detail) for (const [r, S] of [[SE, [7, 28.3]], [NW, [5.3, 20.9, 36.5]], [SW, [3.4, 24, 49.6]]] as [Run, number[]][]) for (const s of S) B(frame, r, s - 0.08, s + 0.08, 0.02, 0.28, FOOT, EV - 0.6) // rain pipes
  }
  { // court sides
    const mid = (r: Run, d: number): Run => [on(r[0], r[1], 0, -d), on(r[0], r[1], len(r), -d)]
    const meet = (p: Run, q: Run): P2 => { const u = [p[1][0] - p[0][0], p[1][1] - p[0][1]], v = [q[1][0] - q[0][0], q[1][1] - q[0][1]], t = ((q[0][0] - p[0][0]) * v[1] - (q[0][1] - p[0][1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]); return [p[0][0] + u[0] * t, p[0][1] + u[1] * t] }
    const I: P2[] = [mid(SE, W0)[1], meet(mid(SE, W0), mid(SW, W0)), meet(mid(NW, W0), mid(SW, W0)), mid(NW, W0)[0]]
    const court = (r: Run, c: [number, number][]) => { wall(sand, r, FOOT, EV - OV * SL - 0.16, [...R3, ...(detail ? [[4.75, 7.2] as [number, number]] : [])].flatMap(([a, b]) => row('lights', c, a, b, 3))) }
    court([I[0], I[1]], [...cols(3, 8.6, 5, 2.4), ...cols(1, 36, 5, 2.4)]); court([I[2], I[3]], [...cols(1, 3.4, 5, 2.4), ...cols(3, 24, 5, 2.4)])
    court([I[1], I[2]], cols(6, 3.6, 5, 2.4))
    { // one roof round three sides: ridges meet at the two south corners, hipped to the end walls
      const h2 = W0 / 2, Rn = mid(NW, h2)[0], Rw = meet(mid(NW, h2), mid(SW, h2)), Rs = meet(mid(SE, h2), mid(SW, h2)), Re = mid(SE, h2)[1]
      const O: P2[] = [NW[0], NW[1], SW[0], SW[1], SE[0], SE[1]]
      const e = EV - OV * SL, t = 0.16, Oe = offset(O, OV), Ie = offset(I, OV)
      const tri = (a: P2, b: P2, c: P2) => tile.tri(P(a, e), P(b, e), P(c, RG)), quad = (a: P2, b: P2, c: P2, d: P2) => tile.quad(P(a, e), P(b, e), P(c, RG), P(d, RG))
      // the wings end against the front building in walls of their own
      for (const [a, b, ae, be, c] of [[O[5], I[0], Oe[5], Ie[0], Re], [I[3], O[0], Ie[3], Oe[0], Rn]] as P2[][]) { face(sand, a, b, FOOT, e - t); const k: V3[] = [P(ae, e - t), P(be, e - t), P(be, e), P(c, RG), P(ae, e)]; for (let i = 1; i < 4; i++) sand.tri(k[0], k[i], k[i + 1]) }
      quad(Oe[0], Oe[1], Rw, Rn); tri(Oe[1], Oe[2], Rw); quad(Oe[2], Oe[3], Rs, Rw); tri(Oe[3], Oe[4], Rs); quad(Oe[4], Oe[5], Re, Rs)
      quad(Ie[0], Ie[1], Rs, Re); quad(Ie[1], Ie[2], Rw, Rs); quad(Ie[2], Ie[3], Rn, Rw)
      for (const [p, q] of [[O, Oe], [I, Ie]] as [P2[], P2[]][]) for (let i = 0; i + 1 < p.length; i++) { face(dark, q[i], q[i + 1], e - t, e); dark.quad(P(p[i], e - t), P(p[i + 1], e - t), P(q[i + 1], e - t), P(q[i], e - t)); }
    }
    // cross wing: flat roof between two hipped ends
    const X0: P2 = [-40.2, -1.5], X1: P2 = [-61, 20.7], Y0: P2 = [-70.8, 11.3], Y1: P2 = [-50.2, -11], CH = 20.9
    for (const r of [[X0, X1], [Y0, Y1]] as Run[]) { wall(sand, r, FOOT, CH, [...R3, ...(detail ? [[4.75, 7.2] as [number, number]] : [])].flatMap(([a, b]) => row('lights', cols(4, 6.6, 5.6, 2.4), a, b, 3))); band(lime, r, 0.12, -0.35, CH, CH + 0.35) }
    flat(lime, [X0, X1, Y0, Y1], CH)
    { const a = at(X0, X1, 0.2), b = at(Y1, Y0, 0.2), c = at(X0, X1, 0.8), d = at(Y1, Y0, 0.8), i0 = at(X0, X1, -0.18), j0 = at(Y1, Y0, -0.18), i1 = at(X0, X1, 1.18), j1 = at(Y1, Y0, 1.18)
      const hip = (p: P2, q: P2, i: P2, j: P2) => { // end p-q over the court, running back to i-j inside the wing roof
        const w = dist(p, q), hr = Math.min(RG - 0.1, CH + 0.4 + w / 2 * SL * 0.9), m0 = at(at(p, q, 0.5), at(i, j, 0.5), w * 0.45 / Math.max(1, dist(p, i))), m1 = at(i, j, 0.5), z = CH + 0.4
        tile.tri(P(q, z), P(p, z), P(m0, hr)); tile.quad(P(j, z), P(q, z), P(m0, hr), P(m1, hr)); tile.quad(P(p, z), P(i, z), P(m1, hr), P(m0, hr)); face(sand, q, p, CH, z); face(sand, j, q, CH, z); face(sand, p, i, CH, z) }
      hip(b, a, j0, i0); hip(c, d, i1, j1) }
    // lantern on the north-west ridge
    { const r: Run = [on(NW[0], NW[1], 17.2, -W0 / 2 + 2.1), on(NW[0], NW[1], 21.4, -W0 / 2 + 2.1)]; B(dark, r, 0, 4.2, -4.2, 0, 24, 27.2, { back: true, bottom: false }); const e = 0.45, q = (s: number, d: number) => on(r[0], r[1], s, d), k = [q(-e, e), q(4.2 + e, e), q(4.2 + e, -4.2 - e), q(-e, -4.2 - e)], c = q(2.1, -2.1)
      k.forEach((v, i) => { const n = k[(i + 1) % 4]; face(lime, v, n, 27.2, 27.4); lime.tri(P(v, 27.4), P(n, 27.4), P(c, 28.8)) }); flat(dark, k, 27.2, false)
      if (detail) for (let i = 0; i < 4; i++) { const u: Run = [[r, [r[1], q(4.2, -4.2)], [q(4.2, -4.2), q(0, -4.2)], [q(0, -4.2), r[0]]][i][0] as P2, [r, [r[1], q(4.2, -4.2)], [q(4.2, -4.2), q(0, -4.2)], [q(0, -4.2), r[0]]][i][1] as P2]; for (let j = 0; j < 3; j++) B(frame, u, 0.2, 4, 0, 0.1, 25.4 + j * 0.6, 25.65 + j * 0.6) } }
    // roof lights on the south-west wing
    if (detail) for (const s of [36, 39.5]) { const r = inner(SW, W0), q = (x: number, d: number, k: number) => P(on(r[0], r[1], x, -d), EV + d * SL + k), S = len(r) - s; frame.quad(q(S, 1.8, 0.12), q(S + 1.2, 1.8, 0.12), q(S + 1.2, 3.2, 0.12), q(S, 3.2, 0.12)); frame.quad(q(S, 1.8, -0.1), q(S + 1.2, 1.8, -0.1), q(S + 1.2, 1.8, 0.12), q(S, 1.8, 0.12)); frame.quad(q(S, 3.2, -0.1), q(S, 1.8, -0.1), q(S, 1.8, 0.12), q(S, 3.2, 0.12)); frame.quad(q(S + 1.2, 1.8, -0.1), q(S + 1.2, 3.2, -0.1), q(S + 1.2, 3.2, 0.12), q(S + 1.2, 1.8, 0.12)) }
  }

  // solar panels on the south-east and south-west slopes
  for (const [r, s0, s1] of [[SE, 8, 38.5], [SW, 6, 40]] as [Run, number, number][]) { const q = (s: number, d: number, k: number) => P(on(r[0], r[1], s, -d), EV + d * SL + k), k = 0.12, d0 = 0.6, d1 = 4.6
    const n = detail ? Math.round((s1 - s0) / 5) : 1, w = (s1 - s0) / n
    for (let i = 0; i < n; i++) { const a = s0 + i * w, b = a + w - (detail ? 0.18 : 0); dark.quad(q(a, d0, k), q(b, d0, k), q(b, d1, k), q(a, d1, k)); dark.quad(q(a, d0, 0), q(b, d0, 0), q(b, d0, k), q(a, d0, k)); dark.quad(q(a, d1, 0), q(a, d0, 0), q(a, d0, k), q(a, d1, k)); dark.quad(q(b, d0, 0), q(b, d1, 0), q(b, d1, k), q(b, d0, k)); dark.quad(q(b, d1, 0), q(a, d1, 0), q(a, d1, k), q(b, d1, k)) } }

  return writeGlb('stuttgart-rathaus', [
    { part: lime, material: finish('rathaus-limestone', 0xdad4c7) },
    { part: frame, material: finish('rathaus-grey-stone', 0x9c9588) },
    { part: sand, material: finish('rathaus-sandstone', 0xd0c2a6) },
    { part: tile, material: finish('rathaus-tile', 0xa9614c) },
    { part: dark, material: finish('rathaus-dark-metal', 0x46514b) },
    { part: glass, material: PALETTE.window },
  ])
}

for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-rathaus${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
