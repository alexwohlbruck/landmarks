/**
 * Liederhalle, Stuttgart (Adolf Abel and Rolf Gutbrod, 1955-56): the great
 * Beethovensaal in board-marked concrete, the five-sided Mozartsaal in stone
 * mosaic, the Silchersaal on posts, the low foyer between them, the club wing
 * of the Liederkranz and the glazed pavilion on the east.
 *
 *   bun generators/stuttgart-liederhalle.ts
 *     -> models/stuttgart-liederhalle.glb and .detail.glb
 *
 * Frame: anchor 9.1693223, 48.7791694, bearing 334. Points are metres east
 * and north of 9.16925, 48.77912, heights h metres above 256.57 m a.s.l.;
 * P() turns both into the model's. The lowest map terrain under the footprint
 * is about 258.4 m and the map stands y = 0 0.3 m under it. The ground rises
 * from h 2 on the east and north to h 7 on the plaza at the west doors.
 *
 * Extent: the congress centre of 1991 (Hegel- and Schiller-Saal, OSM way
 * 464583625, an outer of relation/6860630) stands clear of these halls across
 * an open lane 8 to 12 m wide, and LoD2 and the surface model show no link
 * above ground. It is a building of its own and is not in this model, so
 * `replaces` lists ways and leaves the relation out. The pergola on blue
 * posts (way/135904973) is a separate roof, left out too.
 *
 * Sources
 * - OSM (ODbL): way/9720623 and its parts: plan.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Kultur & Kongresszentrum Liederhalle seen from the southern side (Schloßstraße in Stuttgart).jpg", Robert von Oliva (naruciakk), CC0
 *   "Blick vom Max-Kade-Haus Stuttgart 2007 (Alter Fritz) 39.JPG", Alter Fritz, CC BY-SA 3.0
 *   "Blick vom Max-Kade-Haus Stuttgart 2007 (Alter Fritz) 23.JPG", Alter Fritz, CC BY-SA 3.0
 *   "Liederhalle Stuttgart, 006.jpg", Gerd Leibrock, CC BY-SA 3.0
 *   "Liederhalle Stuttgart, 007.jpg", Gerd Leibrock, CC BY-SA 3.0
 *   "Liederhalle-Stuttgart-Beethovensaal-09-2017.jpg", Gunnar Klack, CC BY-SA 4.0
 *   "Liederhalle-Stuttgart-Beethovensaal-Liederkranz-09-2017.jpg", Gunnar Klack, CC BY-SA 4.0
 *   "Liederhalle-Stuttgart-Mozartsaal-09-2017.jpg", Gunnar Klack, CC BY-SA 4.0
 *   "Liederhalle Stuttgart, 004.jpg", Gerd Leibrock, CC BY-SA 3.0
 *   "Liederhalle Stuttgart, 005.jpg", Gerd Leibrock, CC BY-SA 3.0
 *   "Liederhalle Stuttgart pjt1.jpg", Pjt56, CC BY-SA 3.0
 *   "Liederhalle Stuttgart, 001.jpg", Gerd Leibrock, CC BY-SA 3.0
 *   "Part of the Kultur & Kongresszentrum Liederhalle seen from the Berliner Platz in Stuttgart.jpg", Robert von Oliva (naruciakk), CC0
 *   "Stuttgart Liederhalle-13-06-ed 070.jpg", Kamahele, CC BY-SA 3.0
 *   "Stuttgart RoessleParade P1220061.JPG", JuergenG, CC BY-SA 3.0
 *
 * Measured: plan (OSM), roof levels (DOM1, LoD2), ground (DGM1, map terrain).
 * Traced from single photos onto the walls: the Mozartsaal's zones, bands,
 * lines and windows, the stud swarm and slits of the great hall, the lyre,
 * the sign. Within a zone the stones are drawn from a seeded pattern, larger
 * and more regular than the real ones.
 * Estimated: window recesses, canopy thickness, rib positions, the depth of
 * the undercroft, the pavilion's glazing bars, the wing's courtyard windows.
 * The small porch on Schlossstrasse stands on its OSM outline; its glazing is
 * assumed.
 * Left out: tenants' signs, posters, lamps, the steel stelae on the lawn.
 *
 * Night: the leaning mosaic crown of the great hall is lit, as on the 2014
 * night photo.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, cross, sub, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type P2 = [number, number]
type Mat = 'concrete' | 'clinker' | 'quartz' | 'dark' | 'blue' | 'window'
/** A field of rubble stones: colours, course angle in degrees, course height and mean stone length. */
type Field = { pal: Mat[]; ang: number; r: number; l: number; id: number }
type Skin = { a: P2; b: P2; cells: { poly: P2[]; m: Mat | Field | null }[] }

const BEARING = 334, AX = 5.3, AY = 5.5
const GROUND0 = 258.08 // m a.s.l. of y = 0
const LIFT = 256.57 - GROUND0, FOOT = -LIFT
const cb = Math.cos(BEARING * Math.PI / 180), sb = Math.sin(BEARING * Math.PI / 180)
/** Survey frame (metres east and north of 9.16925, 48.77912; h above 256.57) to the model's. */
const P = (p: P2, h: number): V3 => [(p[0] - AX) * cb - (p[1] - AY) * sb, (p[0] - AX) * sb + (p[1] - AY) * cb, h + LIFT]

const at = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** Outward normal of a run walked with the building on its left. */
const out = (a: P2, b: P2): P2 => { const l = dist(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
const rnd = (...k: number[]) => { let h = 2166136261; for (const v of k) { h = Math.imul(h ^ (Math.round(v * 97) + 4096), 16777619); h ^= h >>> 13 } h = Math.imul(h ^ (h >>> 15), 2246822507); return ((h ^ (h >>> 13)) >>> 0) / 4294967296 }

/** The path moved outward by d, corners mitred. */
const offset = (path: P2[], d: number, closed = false): P2[] => path.map((p, i) => {
  const n = path.length
  const prev = i > 0 ? path[i - 1] : closed ? path[n - 1] : null, next = i < n - 1 ? path[i + 1] : closed ? path[0] : null
  const a = prev ? out(prev, p) : null, b = next ? out(p, next) : null
  if (!a || !b) { const m = (a ?? b)!; return [p[0] + m[0] * d, p[1] + m[1] * d] }
  const k = 1 + a[0] * b[0] + a[1] * b[1]
  return [p[0] + (a[0] + b[0]) * d / k, p[1] + (a[1] + b[1]) * d / k]
})

/** Split a convex polygon by the line p-q: the part on its left, and the rest. */
function split(poly: P2[], p: P2, q: P2): [P2[], P2[]] {
  const l = dist(p, q), side = (v: P2) => ((q[0] - p[0]) * (v[1] - p[1]) - (q[1] - p[1]) * (v[0] - p[0])) / l
  const L: P2[] = [], R: P2[] = []
  poly.forEach((v, i) => {
    const w = poly[(i + 1) % poly.length], s = side(v), t = side(w)
    if (s >= -1e-6) L.push(v)
    if (s <= 1e-6) R.push(v)
    if ((s > 1e-6 && t < -1e-6) || (s < -1e-6 && t > 1e-6)) { const m = at(v, w, s / (s - t)); L.push(m); R.push(m) }
  })
  const area = (o: P2[]) => o.reduce((a, v, i) => { const w = o[(i + 1) % o.length]; return a + v[0] * w[1] - w[0] * v[1] }, 0) / 2
  return [L.length > 2 && area(L) > 2e-4 ? L : [], R.length > 2 && area(R) > 2e-4 ? R : []]
}

/** Four image points of a wall (left bottom, right bottom, right top, left top) to its (s, h). */
function tracer(img: [P2, P2, P2, P2], s0: number, s1: number, h0: number, h1: number) {
  const dst: P2[] = [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], A: number[][] = []
  img.forEach(([x, y], i) => { const [u, v] = dst[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]) })
  for (let c = 0; c < 8; c++) {
    let k = c
    for (let r = c; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[k][c])) k = r
    ;[A[c], A[k]] = [A[k], A[c]]
    for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let j = c; j < 9; j++) A[r][j] -= f * A[c][j] }
  }
  const g = A.map((r, i) => r[8] / r[i])
  return (x: number, y: number): P2 => { const w = g[6] * x + g[7] * y + 1; return [(g[0] * x + g[1] * y + g[2]) / w, (g[3] * x + g[4] * y + g[5]) / w] }
}

/** The great hall's wall line, counter-clockwise from the south; corners at the far end. */
const HALL_S: P2[] = [[21.5, 44.3], [11.8, 40.5], [10.1, 39.6], [8.3, 38.5], [6.2, 37], [4, 35.1], [2, 33.1], [0.5, 31.4], [-0.9, 29.4], [-2, 27.5], [-2.8, 25.8], [-3.7, 23.6], [-4.4, 21.5], [-4.9, 18.8], [-5, 16.4], [-4.8, 13.8], [-4.5, 11.8], [-3.7, 9.5], [-2.9, 7.3], [-1.9, 5.3], [-0.5, 3.2], [1.5, 1.1], [3.4, -0.6], [5.4, -1.8], [7.8, -3.1], [10.7, -4.2], [12.4, -4.7], [14.5, -5.2], [17.7, -5.6], [20.7, -5.6], [23.5, -5.3], [25.6, -5], [28, -4.5], [30.1, -3.9], [33.9, -2.7], [36.9, -1.4], [42, 0.9], [48.3, 4.3], [57.2, 9.4], [64.7, 14.5]]
const HALL_N: P2[] = [[53, 35.4], [50, 34.6], [47.7, 34.2], [45, 33.9], [42.3, 34], [39.9, 34.2], [37.4, 34.6], [34.6, 35.5], [31.9, 36.5], [30, 37.5], [28.1, 38.5], [26.3, 39.9], [24.6, 41.2], [23, 42.7], [21.5, 44.3]]
/** Even out survey jitter, then resample at a step. */
function smooth(path: P2[], step: number, rounds = 3): P2[] {
  let q = path
  for (let k = 0; k < rounds; k++) q = q.map((p, i) => i && i < q.length - 1 ? [(q[i - 1][0] + 2 * p[0] + q[i + 1][0]) / 4, (q[i - 1][1] + 2 * p[1] + q[i + 1][1]) / 4] : p)
  const L = q.slice(1).reduce((a, p, i) => a + dist(q[i], p), 0), n = Math.round(L / step), r: P2[] = [q[0]]
  let i = 0, acc = 0
  for (let k = 1; k < n; k++) {
    const t = L * k / n
    while (acc + dist(q[i], q[i + 1]) < t) { acc += dist(q[i], q[i + 1]); i++ }
    r.push(at(q[i], q[i + 1], (t - acc) / dist(q[i], q[i + 1])))
  }
  return [...r, q[q.length - 1]]
}

function build(detail: boolean) {
  const parts: Record<Mat, Part> = { concrete: new Part(), clinker: new Part(), quartz: new Part(), dark: new Part(), blue: new Part(), window: new Part() }
  const { concrete, clinker, quartz, dark, blue } = parts, glass = parts.window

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
  /** A slab with sides, top and bottom, over a counter-clockwise polygon. */
  const slab = (poly: P2[], h0: H, h1: H, o: { top?: Part; side?: Part; bottom?: Part; open?: number[] } = {}) => {
    const z = (h: H, c: P2) => typeof h === 'number' ? h : h(c)
    poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; if (!o.open?.includes(i)) faceS(o.side ?? concrete, a, b, z(h0, a), z(h0, b), z(h1, a), z(h1, b)) })
    if (o.top) flat(o.top, poly, h1)
    if (o.bottom) flat(o.bottom, poly, h0, false)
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
  /** A post or box standing free, square to a direction. */
  const post = (p: Part, c: P2, w: number, h0: number, h1: number, dir: P2 = [0.9, 0.44], w2 = w, bottom = false) => {
    const u: P2 = [dir[0] * w / 2, dir[1] * w / 2], v: P2 = [-dir[1] * w2 / 2, dir[0] * w2 / 2]
    const k: P2[] = [[c[0] - u[0] - v[0], c[1] - u[1] - v[1]], [c[0] + u[0] - v[0], c[1] + u[1] - v[1]], [c[0] + u[0] + v[0], c[1] + u[1] + v[1]], [c[0] - u[0] + v[0], c[1] - u[1] + v[1]]]
    k.forEach((a, i) => face(p, a, k[(i + 1) % 4], h0, h1))
    flat(p, k, h1); if (bottom) flat(p, k, h0, false)
  }

  // ---- walls as one plane of cells, painted without overlaps ------------------
  const wall = (a: P2, b: P2, h0: number, h1: number, m: Mat | Field | null, top?: [number, number]): Skin => {
    const l = dist(a, b)
    return { a, b, cells: [{ poly: [[0, h0], [l, h0], [l, top ? top[1] : h1], [0, top ? top[0] : h1]], m }] }
  }
  const paint = (w: Skin, poly: P2[], m: Mat | Field | null) => {
    const turn = poly.reduce((t, v, i) => { const q = poly[(i + 1) % poly.length]; return t + v[0] * q[1] - q[0] * v[1] }, 0), o = turn > 0 ? poly : [...poly].reverse()
    const next: Skin['cells'] = []
    for (const c of w.cells) {
      let inn = c.poly
      const rest: P2[][] = []
      for (let i = 0; i < o.length && inn.length; i++) { const [L, R] = split(inn, o[i], o[(i + 1) % o.length]); if (R.length) rest.push(R); inn = L }
      if (!inn.length) { next.push(c); continue }
      for (const r of rest) next.push({ poly: r, m: c.m })
      next.push({ poly: inn, m })
    }
    w.cells = next
  }
  const rect = (s0: number, s1: number, h0: number, h1: number): P2[] => [[s0, h0], [s1, h0], [s1, h1], [s0, h1]]
  const line = (w: Skin, p: P2, q: P2, t: number, m: Mat | Field) => { const l = dist(p, q), n: P2 = [-(q[1] - p[1]) / l * t / 2, (q[0] - p[0]) / l * t / 2]; paint(w, [[p[0] - n[0], p[1] - n[1]], [q[0] - n[0], q[1] - n[1]], [q[0] + n[0], q[1] + n[1]], [p[0] + n[0], p[1] + n[1]]], m) }
  const emit = (w: Skin) => {
    const l = dist(w.a, w.b), put = (poly: P2[], m: Mat) => { const v = poly.map((c) => P(at(w.a, w.b, c[0] / l), c[1])); for (let i = 1; i < v.length - 1; i++) { const n = cross(sub(v[i], v[0]), sub(v[i + 1], v[0])); if (Math.hypot(...n) > 2e-5) parts[m].tri(v[0], v[i], v[i + 1]) } }
    for (const c of w.cells) {
      if (c.m === null) continue
      if (typeof c.m === 'string') { put(c.poly, c.m); continue }
      const f = c.m, k = detail ? 1 : 2.3, r = f.r * k, len = f.l * k, a = f.ang * Math.PI / 180, u: P2 = [Math.cos(a), Math.sin(a)], v: P2 = [-u[1], u[0]]
      const pr = (d: P2) => c.poly.map((q) => q[0] * d[0] + q[1] * d[1]), vs = pr(v), pt = (x: number, y: number): P2 => [u[0] * x + v[0] * y, u[1] * x + v[1] * y]
      const cutV = (row: number) => (row + 0.28 * (rnd(row, f.id, 3) - 0.5)) * r
      for (let row = Math.floor(Math.min(...vs) / r) - 1; cutV(row) < Math.max(...vs); row++) {
        const y0 = cutV(row), y1 = cutV(row + 1)
        let s = split(c.poly, pt(0, y0), pt(1, y0))[0]
        if (s.length) s = split(s, pt(1, y1), pt(0, y1))[0]
        if (!s.length) continue
        const us = s.map((q) => q[0] * u[0] + q[1] * u[1]), cutU = (i: number) => (i + 0.6 * (rnd(row, i, f.id) - 0.5) + rnd(row, f.id, 7)) * len
        const col = (i: number) => f.pal[Math.floor(rnd(row * 3 + 1, i, f.id, 11) * f.pal.length)]
        for (let i = Math.floor(Math.min(...us) / len) - 2; cutU(i) < Math.max(...us); i++) {
          const x0 = cutU(i), m = col(i)
          while (cutU(i + 1) < Math.max(...us) && col(i + 1) === m) i++ // like stones run together
          const x1 = cutU(i + 1)
          let t = split(s, pt(x0, 1), pt(x0, 0))[0]
          if (t.length) t = split(t, pt(x1, 0), pt(x1, 1))[0]
          if (t.length) put(t, m)
        }
      }
    }
  }
  type HoleO = { m?: Mat; d?: number; bars?: number; rails?: number[]; frame?: boolean; rim?: Mat }
  /** An opening: cut in with reveals, a frame and bars (detail), or a flush panel (low). */
  const hole = (w: Skin, s0: number, s1: number, h0: number, h1: number, o: HoleO = {}) => {
    const m = o.m ?? 'window', D = o.d ?? 0.22
    if (!detail) { paint(w, rect(s0, s1, h0, h1), m); return }
    paint(w, rect(s0, s1, h0, h1), null)
    const { a, b } = w, rim = parts[o.rim ?? 'dark'], c = (s: number, d: number) => on(a, b, s, d)
    face(rim, c(s0, 0), c(s0, -D), h0, h1); face(rim, c(s1, -D), c(s1, 0), h0, h1)
    rim.quad(P(c(s0, 0), h0), P(c(s1, 0), h0), P(c(s1, -D), h0), P(c(s0, -D), h0))
    rim.quad(P(c(s0, -D), h1), P(c(s1, -D), h1), P(c(s1, 0), h1), P(c(s0, 0), h1))
    face(parts[m], c(s0, -D), c(s1, -D), h0, h1)
    const bm = m === 'dark' ? quartz : dark, bar = (x0: number, x1: number, y0: number, y1: number, cap = true, t = 0.08) => block(bm, a, b, x0, x1, -D, -D + t, y0, y1, { top: cap, bottom: cap })
    if (o.frame) { bar(s0, s0 + 0.12, h0, h1); bar(s1 - 0.12, s1, h0, h1); bar(s0 + 0.12, s1 - 0.12, h0, h0 + 0.12); bar(s0 + 0.12, s1 - 0.12, h1 - 0.12, h1) }
    for (let k = 1; k <= (o.bars ?? 0); k++) { const x = s0 + (s1 - s0) * k / ((o.bars ?? 0) + 1); bar(x - 0.05, x + 0.05, h0, h1, false) }
    for (const y of o.rails ?? []) bar(s0, s1, y - 0.05, y + 0.05, true, 0.05)
  }

  // ---- Beethovensaal: the great hall -------------------------------------------
  const STEP = detail ? 1.7 : 3.4
  const N = smooth(HALL_N, STEP), S = smooth(HALL_S, STEP), E0: P2 = [64.7, 14.5], E1: P2 = [53, 35.4]
  const nEast = detail ? 8 : 4
  const hall: P2[] = [...S.slice(1), ...Array.from({ length: nEast - 1 }, (_, k) => at(E0, E1, (k + 1) / nEast)), ...N]
  const HT = 19.25, HR = 20.3, DECK = 19.6
  { // concrete walls, smooth round the curves, sharp at the three corners
    const nS = S.length - 1, corner = [nS - 1, nS - 1 + nEast, hall.length - 1], n = hall.length
    const norm = (i: number, seg: number): V3 => {
      const a = out(hall[(i + n - 1) % n], hall[i]), b = out(hall[i], hall[(i + 1) % n]), s = corner.includes(i) ? (seg === i ? b : a) : [a[0] + b[0], a[1] + b[1]]
      const o = P([0, 0], 0), t = P([s[0], s[1]], 0), l = Math.hypot(t[0] - o[0], t[1] - o[1])
      return [(t[0] - o[0]) / l, (t[1] - o[1]) / l, 0]
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = hall[i], b = hall[j], na = norm(i, i), nb = norm(j, i), z = [0, 0]
      concrete.tri(P(a, FOOT), P(b, FOOT), P(b, HT), z, z, z, [na, nb, nb]); concrete.tri(P(a, FOOT), P(b, HT), P(a, HT), z, z, z, [na, nb, na])
    }
    // the leaning crown: stone mosaic, and louvres over the north-west corner
    const T = offset(hall, -0.75, true), I = offset(hall, -0.95, true)
    const lv0 = corner[1] + Math.round(N.length * 0.52), lv1 = Math.round(11 / STEP)
    const pal: Mat[] = ['quartz', 'quartz', 'quartz', 'quartz', 'quartz', 'quartz', 'concrete', 'quartz', 'dark', 'concrete', 'quartz', 'quartz', 'clinker', 'quartz', 'dark', 'quartz', 'blue']
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = hall[i], b = hall[j], lou = i >= lv0 || i < lv1
      const lo = (t: number): V3 => P(at(a, b, t), HT), hi = (t: number): V3 => P(at(T[i], T[j], t), HR)
      if (lou) {
        dark.quad(lo(0), lo(1), hi(1), hi(0))
        if (detail) for (let k = 0; k < 4; k++) { // fins
          const t = (k + 0.5) / 4, w = 0.055, o = out(a, b), up = (q: V3): V3 => { const g = P([o[0], o[1]], 0), z0 = P([0, 0], 0); return [q[0] + (g[0] - z0[0]) * 0.14, q[1] + (g[1] - z0[1]) * 0.14, q[2] + 0.05] }
          const c = [lo(t - w), lo(t + w), hi(t + w), hi(t - w)], d = c.map(up)
          concrete.quad(d[0], d[1], d[2], d[3]); concrete.quad(c[0], d[0], d[3], c[3]); concrete.quad(d[1], c[1], c[2], d[2]); concrete.quad(d[3], d[2], c[2], c[3]); concrete.quad(c[0], c[1], d[1], d[0])
        }
      } else {
        const cut = detail ? 2 : 1
        let p0 = 0, q0 = 0
        for (let k = 0; k < cut; k++) {
          const p1 = k === cut - 1 ? 1 : 0.25 + 0.5 * rnd(i, 1), q1 = k === cut - 1 ? 1 : 0.25 + 0.5 * rnd(i, 2)
          parts[pal[Math.floor(rnd(i, k, 5) * pal.length)]].quad(lo(p0), lo(p1), hi(q1), hi(q0)); p0 = p1; q0 = q1
        }
      }
      concrete.quad(P(T[i], HR), P(T[j], HR), P(I[j], HR), P(I[i], HR))
      face(concrete, I[j], I[i], DECK, HR)
    }
    flat(dark, I, DECK)
    if (detail) { // board-marked concrete: pour joints and upright ribs, tier by tier
      const tiers = [5.9, 9.1, 12.6, 16.1, HT]
      let run = 0
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, a = hall[i], b = hall[j], m = at(a, b, 0.5), l = dist(a, b)
        // what stands against the wall here: foyer, wing, link, or nothing
        const base = i > nS - 1 + nEast ? 2.3 : i >= nS - 1 ? 2.6 : m[0] < 11.8 && m[1] > 29 ? 14.4 : m[0] > 42 ? (m[0] > 48 && m[0] < 57.3 ? 8.6 : 3.6) : m[1] > 40 ? 2.6 : 12.9
        const east = i >= nS - 1 && i < nS - 1 + nEast, k0 = (i - (nS - 1 + nEast)) / (N.length - 1), studs = k0 > 0.3 && k0 < 0.88
        for (const h of tiers.slice(0, 4)) if (h > base + 0.3 && !east) block(concrete, a, b, 0, l, 0, 0.13, h - 0.09, h + 0.09)
        tiers.forEach((h1, k) => {
          const h0 = Math.max(base, k ? tiers[k - 1] : base)
          if (h1 - h0 < 0.8 || east || studs) return
          for (let g = 0; g < 2; g++) if (rnd(i, k, g, 21) > 0.3) { const s = l * (0.12 + 0.5 * g + 0.3 * rnd(i, k, g, 22)); block(concrete, a, b, s, s + 0.17, 0, 0.1, h0 + (h0 > base ? 0.09 : 0), h1 - (k === 4 ? 0.05 : 0.09), { top: k === 4, bottom: false }) }
        })
        run += l
      }
    }
    // east wall: rows of small square windows, thinning out toward the foot
    const L = dist(E0, E1), cols = detail ? 17 : 9, rows = detail ? 11 : 6, w = detail ? 0.4 : 0.62
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const gap = (Math.floor(c / 3) + Math.floor(r / 2)) % 2 === 0 ? 0.12 : 0.34
      if (rnd(r, c, 31) < gap) continue
      const s = 1.6 + (L - 3.2) * (c + (r % 2 ? 0.25 : 0)) / cols, h = 6.6 + (17.9 - 6.6) * r / (rows - 1)
      if (detail) block(dark, E0, E1, s - w / 2 - 0.08, s + w / 2 + 0.08, 0, 0.06, h - w / 2 - 0.08, h + w / 2 + 0.08)
      face(glass, on(E0, E1, s - w / 2, detail ? 0.12 : 0.07), on(E0, E1, s + w / 2, detail ? 0.12 : 0.07), h - w / 2, h + w / 2)
    }
    for (const [s0, s1, h0, h1] of [[7.5, 11.5, 3.4, 4.9], [13, 15.2, 3.4, 4.9]]) { block(dark, E0, E1, s0 - 0.12, s1 + 0.12, 0, 0.08, h0 - 0.12, h1 + 0.12); face(glass, on(E0, E1, s0, 0.15), on(E0, E1, s1, 0.15), h0, h1) }
    block(dark, E0, E1, 21.2, 22.6, 0, 0.1, FOOT, 4.4) // stage door by the corner
    // concave wall: position along the curve from the east corner, 0..1
    const NL = N.slice(1).reduce((a, p, i) => a + dist(N[i], p), 0)
    const spot = (t: number): [P2, P2, number] => { let s = t * NL, i = 0; while (i < N.length - 2 && s > dist(N[i], N[i + 1])) { s -= dist(N[i], N[i + 1]); i++ } return [N[i], N[i + 1], s] }
    const px = (x: number, y: number): [number, number] => { const t = (x - 240) / 725, top = 318 + 40 * Math.sin(Math.PI * t), bot = 748; return [t, 2.1 + (HT - 2.1) * (bot - y) / (bot - top)] }
    if (detail) for (const [x, y] of [[825, 348], [801, 376], [776, 382], [757, 381], [752, 392], [790, 362], [740, 412], [727, 412], [716, 430], [733, 428], [745, 424], [700, 442], [715, 441], [733, 441], [702, 457], [718, 458], [736, 460], [687, 474], [701, 472], [716, 473], [674, 488], [690, 490], [706, 491], [661, 500], [675, 503], [625, 497], [645, 498], [688, 507], [660, 520], [633, 517], [598, 517], [612, 531], [637, 533], [661, 535], [683, 530], [612, 547], [628, 546], [648, 551], [574, 558], [597, 561], [612, 562], [632, 566], [540, 572], [566, 585], [590, 586], [612, 585], [634, 580], [515, 571], [541, 600], [575, 604], [604, 602], [629, 603], [490, 600], [517, 616], [549, 615], [584, 628], [608, 618]] as P2[]) {
      const [t, hs] = px(x, y), [a, b, s] = spot(t), h = [5.9, 9.1, 12.6, 16.1].some((q) => Math.abs(hs + 0.04 - q) < 0.1 || Math.abs(hs - 0.04 - q) < 0.1) ? hs + 0.2 : hs; block(dark, a, b, Math.max(0, s - 0.13), s + 0.13, 0, 0.3, h - 0.13, h + 0.13)
    }
    else for (const [x, y] of [[800, 368], [745, 405], [715, 440], [735, 465], [690, 480], [650, 505], [675, 535], [610, 545], [635, 575], [560, 575], [585, 610], [515, 600]] as P2[]) { const [t, h] = px(x, y), [a, b, s] = spot(t); face(dark, on(a, b, s - 0.25, 0.07), on(a, b, s + 0.25, 0.07), h - 0.25, h + 0.25) }
    for (const [x0, x1, y] of [[762, 880, 416], [790, 895, 492], [715, 832, 546], [835, 890, 625]] as V3[]) for (let k = 0; k < 4; k++) { // slits in the concrete
      const t0 = px(x0 + (x1 - x0) * k / 4, y), t1 = px(x0 + (x1 - x0) * (k + 1) / 4, y), [a, b, s] = spot((t0[0] + t1[0]) / 2), w = (t1[0] - t0[0]) * NL * 0.42
      const near = [5.9, 9.1, 12.6, 16.1].find((q) => Math.abs(q - t0[1]) < 0.3), h = near ? near + 0.35 : t0[1]
      face(dark, on(a, b, s - w, 0.28), on(a, b, s + w, 0.28), h - 0.09, h + 0.09)
    }
    { // side door up a few steps, under a small mosaic panel
      const [a, b, s0] = spot(0.6), s = Math.min(s0, dist(a, b) - 1)
      block(concrete, a, b, s - 1.7, s + 1.7, 0, 1.6, FOOT, 3.6)
      for (let k = 0; k < (detail ? 5 : 2); k++) { const g = (detail ? 0.32 : 0.8) * (k + 1), h = 3.6 - (detail ? 0.29 : 0.6) * (k + 1); block(concrete, a, b, s + 1.7, s + 1.7 + g, 0.25, 1.45, k ? FOOT : FOOT, h) }
      block(dark, a, b, s - 0.75, s + 0.75, 0, 0.32, 3.6, 6.2)
      block(blue, a, b, s - 1.15, s + 1.15, 0, 0.34, 7.2, 9.1)
      if (detail) for (const [x0, x1, y0, y1, m] of [[-1.1, -0.2, 8.6, 8.8, 'quartz'], [-0.5, 1.0, 8.2, 8.35, 'quartz'], [-1.0, 0.6, 7.8, 7.95, 'concrete'], [0, 1.1, 7.45, 7.6, 'quartz']] as [number, number, number, number, Mat][]) face(parts[m], on(a, b, s + x0, 0.41), on(a, b, s + x1, 0.41), y0, y1)
    }
    // roof lights
    for (const [x, y, k] of [[-1.7, 29.2, 1], [15, 35, 1], [35.4, 25.8, 1], [37.4, 12.7, 1], [17.3, 2.5, 1], [3.9, 3.7, 1], [-4.6 + 0.4 + 0.3, 13.6, 0], [44.2, 32.7, 0], [53.3, 15.8, 0]] as V3[]) { if (k) post(quartz, [x + (x < 0 ? 5 : 0), y], detail ? 1.5 : 1.8, DECK, DECK + 0.75, [0.88, 0.47], 2.9) }
    post(quartz, [-0.2 + 1, 13.6], 1.5, DECK, DECK + 0.75, [0.88, 0.47], 2.9)
    if (detail) { post(quartz, [44.5, 31.6], 1.3, DECK, DECK + 0.6); post(quartz, [53.4, 15.8], 1.3, DECK, DECK + 0.6) }
    post(dark, [31.5, 21.3], 5.2, DECK, DECK + 0.45, [0.88, 0.47], 2.2)
  }

  // ---- Mozartsaal: the pentagon in quartzite -----------------------------------
  const W: P2 = [-36.8, -28.6], Sc: P2 = [-26, -47.7], E: P2 = [-3.9, -44.2], X: P2 = [-1, -19.5], Nn: P2 = [-19.1, -10.3]
  const MT = 17.1, MR = 18.2
  const Q8: Mat[] = Array(8).fill('quartz')
  const pent = [Nn, W, Sc, E, X]
  {
    const g = (id: number, ang: number, r: number, l: number, ...pal: Mat[]): Field => ({ id, ang, r, l, pal })
    const poly = (t: (x: number, y: number) => P2, p: P2[]) => p.map(([x, y]) => t(x, y))
    // north-west wall, on the forecourt
    let w = wall(Nn, W, FOOT, MT, g(1, 29, 0.95, 2.6, ...Q8, ...Q8, ...Q8, 'dark', 'dark', 'concrete'))
    let t = tracer([[125, 608], [748, 620], [745, 222], [125, 325]], 0, dist(Nn, W), 7, MT)
    paint(w, poly(t, [[125, 330], [215, 320], [150, 430], [125, 440]]), g(2, 60, 0.9, 1.6, ...Q8, 'dark', 'dark'))
    paint(w, poly(t, [[280, 610], [470, 615], [455, 520], [390, 455], [340, 480]]), g(3, 88, 0.8, 1.6, ...Q8, 'dark', 'dark'))
    paint(w, poly(t, [[125, 720], [350, 720], [335, 545], [215, 575], [125, 590]]), g(4, 8, 0.8, 1.5, 'dark', 'dark', 'dark', 'quartz', 'clinker'))
    for (const q of [[[202, 470], [246, 446], [246, 468], [206, 490]], [[275, 432], [392, 372], [392, 392], [280, 452]], [[446, 446], [552, 402], [552, 424], [450, 462]]] as P2[][]) paint(w, poly(t, q), 'concrete')
    paint(w, poly(t, [[205, 480], [232, 463], [236, 474], [208, 490]]), 'dark')
    paint(w, poly(t, [[557, 700], [688, 700], [688, 232], [557, 260]]), 'dark')
    paint(w, poly(t, [[557, 470], [688, 415], [688, 452], [557, 508]]), 'clinker')
    paint(w, poly(t, [[688, 720], [725, 720], [725, 220], [688, 228]]), g(6, 80, 0.45, 0.9, 'quartz', 'blue', 'quartz', 'quartz', 'concrete'))
    paint(w, poly(t, [[725, 720], [749, 720], [745, 215], [725, 218]]), 'dark')
    paint(w, poly(t, [[495, 531], [557, 531], [557, 513], [495, 515]]), 'concrete')
    for (const [p, q] of [[[508, 240], [556, 395]], [[165, 335], [285, 420]], [[557, 362], [688, 290]], [[395, 292], [430, 470]], [[557, 560], [688, 640]], [[688, 560], [570, 690]], [[590, 235], [640, 330]]] as [P2, P2][]) line(w, t(...p), t(...q), detail ? 0.16 : 0.3, 'quartz')
    line(w, t(308, 420), t(350, 565), detail ? 0.18 : 0.35, 'blue')
    { const [s0] = t(498, 570), [s1] = t(553, 570); hole(w, s0, s1, 7.35, 9.35, { m: 'dark', rim: 'dark', bars: 1, d: 0.2 }) }
    emit(w)
    // south-west wall, on the lawn
    w = wall(W, Sc, FOOT, MT, g(7, 0, 0.95, 1.5, ...Array<Mat>(8).fill('dark'), 'concrete', 'clinker', 'quartz'))
    t = tracer([[750, 605], [1170, 580], [1165, 330], [748, 222]], 0, dist(W, Sc), 7, MT)
    paint(w, poly(t, [[748, 545], [808, 545], [808, 230], [748, 215]]), g(8, 0, 1.1, 1.6, 'quartz'))
    paint(w, poly(t, [[808, 262], [985, 305], [985, 270], [808, 225]]), 'clinker')
    paint(w, poly(t, [[1080, 385], [1172, 395], [1172, 335], [1080, 315]]), g(9, 60, 0.9, 1.4, 'clinker', 'quartz', 'dark'))
    paint(w, poly(t, [[812, 528], [1000, 520], [1000, 492], [812, 495]]), 'clinker')
    paint(w, poly(t, [[880, 590], [1172, 530], [1172, 490], [880, 555]]), g(10, 12, 0.6, 1.3, 'quartz', 'concrete', 'quartz', 'clinker'))
    line(w, t(748, 249), t(1165, 352), detail ? 0.16 : 0.3, 'blue'); line(w, t(748, 494), t(1168, 488), detail ? 0.16 : 0.3, 'blue')
    line(w, t(880, 545), t(960, 280), detail ? 0.14 : 0.3, 'quartz'); line(w, t(830, 330), t(1000, 450), detail ? 0.14 : 0.3, 'quartz'); line(w, t(880, 250), t(757, 505), detail ? 0.16 : 0.3, 'quartz'); line(w, t(1060, 320), t(990, 540), detail ? 0.14 : 0.3, 'quartz')
    emit(w)
    // south wall, on Schlossstrasse
    w = wall(Sc, E, FOOT, MT, g(11, 0, 0.95, 1.5, ...Array<Mat>(8).fill('dark'), 'concrete', 'quartz'))
    t = tracer([[68, 640], [1165, 755], [1168, 110], [68, 212]], 0, dist(Sc, E), 6.9, MT)
    paint(w, poly(t, [[60, 700], [268, 720], [272, 200], [60, 205]]), g(12, 38, 1, 2.6, 'dark', 'dark', 'dark', 'dark', 'dark', 'quartz'))
    paint(w, poly(t, [[275, 238], [750, 212], [1175, 185], [1175, 300], [750, 284], [275, 275]]), g(13, 0, 0.8, 1.5, 'clinker', 'clinker', 'clinker', 'clinker', 'concrete'))
    paint(w, poly(t, [[275, 355], [780, 332], [1175, 362], [1175, 302], [780, 286], [275, 310]]), g(14, 0, 0.9, 2, 'quartz'))
    line(w, t(275, 283), t(690, 285), detail ? 0.2 : 0.35, 'blue')
    paint(w, poly(t, [[265, 665], [330, 668], [440, 575], [430, 540]]), 'quartz')
    for (const [p, q] of [[[545, 500], [730, 665]], [[732, 490], [555, 645]], [[305, 520], [355, 455]], [[435, 520], [490, 450]]] as [P2, P2][]) line(w, t(...p), t(...q), detail ? 0.16 : 0.28, 'quartz')
    for (const [x0, y0, x1, y1] of [[603, 385, 650, 448], [690, 393, 738, 448], [780, 393, 832, 446], [808, 543, 860, 612], [903, 542, 955, 612], [205, 455, 243, 513]]) { const [s0, h1] = t(x0, y0), [s1, h0] = t(x1, y1); hole(w, s0, s1, h0, h1, { frame: true }) }
    { const [s0, h1] = t(428, 540), [s1] = t(505, 663), h0 = 8.15; hole(w, s0, s1, h0, h1, { m: 'dark', bars: 1, d: 0.25 }); block(concrete, Sc, E, s0 - 0.5, s1 + 1.6, 0, 1.5, FOOT, h0); block(concrete, Sc, E, s0 - 0.2, s1 + 2, 1.5, 2, FOOT, h0 - 0.35) }
    emit(w)
    // east wall: open toward the street, then over the foyer roof
    w = wall(E, X, FOOT, MT, g(15, 0, 0.9, 1.3, ...Q8, 'concrete'))
    t = tracer([[388, 805], [1280, 745], [1280, 160], [385, 128]], 0, 15, 6.7, MT)
    paint(w, poly(t, [[380, 850], [690, 830], [690, 120], [380, 100]]), g(16, 0, 0.9, 1.7, ...Q8, 'dark', 'dark'))
    paint(w, poly(t, [[690, 830], [735, 820], [735, 140], [690, 138]]), g(17, 85, 0.45, 1.2, 'blue', 'quartz', 'concrete', 'quartz', 'blue'))
    paint(w, poly(t, [[735, 778], [803, 775], [788, 320], [733, 318]]), 'clinker')
    for (const [x0, y0, x1, y1, m] of [[960, 290, 990, 432, 'blue'], [785, 190, 860, 265, 'concrete'], [1040, 235, 1150, 250, 'blue'], [1000, 285, 1038, 328, 'blue'], [1120, 292, 1185, 365, 'dark'], [788, 320, 828, 405, 'blue'], [815, 545, 930, 562, 'blue'], [990, 420, 1065, 437, 'blue'], [1145, 205, 1220, 230, 'blue']] as [number, number, number, number, Mat][]) if (detail || y1 - y0 > 40) { const [s0, h1] = t(x0, y0), [s1, h0] = t(x1, y1); paint(w, rect(s0, s1, h0, h1), m) }
    for (const [x0, y0, x1, y1] of [[583, 213, 642, 288], [455, 458, 517, 540]]) { const [s0, h1] = t(x0, y0), [s1, h0] = t(x1, y1); hole(w, s0, s1, h0, h1, { frame: true }) }
    { const [s0, h1] = t(457, 643), [s1] = t(627, 792), h0 = 7.55; hole(w, s0, s1, h0, h1, { m: 'dark', bars: 2, d: 0.3 }) }
    for (const x of [865, 975]) { const [s0] = t(x, 700), [s1] = t(x + 60, 732); hole(w, s0, s1, 8.1, 8.7, { m: 'dark' }) }
    emit(w)
    w = wall(X, Nn, FOOT, MT, g(18, 0, 0.9, 1.5, ...Q8, 'concrete', 'dark'))
    emit(w)
    // chamfered stone edge and roof
    const T = offset(pent, -0.75, true), I = offset(pent, -0.95, true)
    const edge: Mat[] = ['quartz', 'dark', 'quartz', 'dark', 'dark', 'concrete', 'quartz', 'quartz', 'clinker']
    pent.forEach((a, i) => {
      const j = (i + 1) % 5, b = pent[j], n = Math.round(dist(a, b) / (detail ? 1.5 : 4.5))
      for (let k = 0; k < n; k++) parts[edge[Math.floor(rnd(i, k, 41) * edge.length)]].quad(P(at(a, b, k / n), MT), P(at(a, b, (k + 1) / n), MT), P(at(T[i], T[j], (k + 1) / n), MR), P(at(T[i], T[j], k / n), MR))
      quartz.quad(P(T[i], MR), P(T[j], MR), P(I[j], MR), P(I[i], MR)); face(quartz, I[j], I[i], MR - 0.2, MR)
    })
    flat(dark, I, MR - 0.2)
    for (const c of [[-13.4, -23.7], [-17.2, -32.3]] as P2[]) post(quartz, c, 2.3, MR - 0.2, MR + 0.5, [1, 0.1])
  }

  // ---- foyer ---------------------------------------------------------------------
  const F0: P2 = [-34.7, 17.05], F1: P2 = [-21, -10], R0: P2 = [-2.55, -32.7], R1: P2 = [-1.1, -33.9], R2: P2 = [24.4, -20.5], R3: P2 = [46.6, -9.9], R4: P2 = [41.75, 1.5]
  const SA: P2 = [-48.8, 29.7], SB: P2 = [-41, 13.4], SC: P2 = [-18.8, 24.8], SD: P2 = [-26.5, 39.7]
  const G1: P2 = [-17.3, 22.6], G2: P2 = [-4.5, 28.9]
  const curve = S.filter((p) => p[1] < 32.5 && p[0] < 41.5).reverse() // from the east round to the north-west
  const FR = 12.4, FT = 12.65
  flat(dark, [F0, F1, Nn, X, R0, R1, R2, R3, R4, ...curve, G2, G1, SC], FR)
  { // west front under the canopy, from the Silchersaal to the Mozartsaal
    const w = wall(F0, F1, FOOT, FT, 'clinker'), L = dist(F0, F1)
    const doors: [number, number][] = [[L - 17.6, L - 12.8], [L - 12.3, L - 7.5], [L - 7, L - 2.2]]
    paint(w, rect(doors[0][0] - 0.5, L, 6.9, 10.1), 'dark')
    for (const [a, b] of doors) hole(w, a, b, 7, 9.95, { bars: 4, rails: [9.05], d: 0.5 })
    hole(w, 1.0, doors[0][0] - 1, 9.1, 9.95, { bars: 4 })
    hole(w, 5.6, 7, 7.9, 9, {}); hole(w, 1.4, 3.6, 7, 9, { bars: 1 })
    hole(w, L - 1.7, L - 0.2, 7, 9, { bars: 1 })
    if (detail) for (let k = 0; k < 7; k++) { // slanting courses in the brickwork
      const s = 1 + k * 3.6; paint(w, [[s, 10.7], [s + 0.2, 10.7], [s + 1.8, 12.3], [s + 1.6, 12.3]], 'dark')
      if (k < 3) paint(w, [[7.6 + k * 1.2, 7.1], [7.8 + k * 1.2, 7.1], [8.7 + k * 1.2, 9], [8.5 + k * 1.2, 9]], 'dark')
    }
    emit(w)
    band(quartz, [F0, F1], 0.06, -0.3, FT, FT + 0.14); face(clinker, F1, F0, FR, FT)
    face(clinker, F1, Nn, FOOT, FT); face(clinker, Nn, F1, FR, FT)
  }
  { // canopy: a folded sheet, highest at its free point
    const A: P2 = [-42.7, 0.8], B: P2 = [-22.4, -14.2], C: P2 = [-37.2, 14.9], Fa: P2 = [-34.35, 16.4], Fb: P2 = [-20.95, -10.1], t = 0.38
    const h = new Map<P2, number>([[A, 11.15], [B, 10.35], [C, 10.35], [Fa, 10.2], [Fb, 10.2]])
    const v = (p: P2, d = 0) => P(p, h.get(p)! - d)
    for (const [a, b, c] of [[C, A, Fa], [Fa, A, Fb], [A, B, Fb]] as [P2, P2, P2][]) { dark.tri(v(a), v(b), v(c)); concrete.tri(v(a, t), v(c, t), v(b, t)) }
    for (const [a, b] of [[Fa, C], [C, A], [A, B], [B, Fb]] as [P2, P2][]) { quartz.quad(v(a, t), v(b, t), v(b), v(a)) }
    // tapering posts
    for (const [x, y, hh] of [[-39.4, 0, 10.75], [-31.2, -5.9, 10.3], [-37.6, 7.6, 10.35]] as V3[]) {
      const r = (w: number, z: number): V3[] => [[-w, -w], [w, -w], [w, w], [-w, w]].map(([a, b]) => P([x + a, y + b], z))
      quartz.loft([r(0.09, FOOT), r(0.09, 7), r(0.17, 9.2), r(0.12, hh)])
    }
  }
  { // Schlossstrasse front: upper floor glazed under a deep eave, a lower one toward the east
    const La = dist(R1, R2), Lb = dist(R2, R3), Le = dist(R3, R4), BAL = 7.2
    face(clinker, R0, R1, FOOT, FT); face(clinker, R1, R0, FR, FT)
    let w = wall(R1, R2, FOOT, FT, 'clinker')
    const nb = 6, x0 = 2.6, bw = (La - x0 - 0.3) / nb
    for (let k = 0; k < nb; k++) hole(w, x0 + k * bw + 0.15, x0 + (k + 1) * bw - 0.15, 7.45, 10.7, { bars: 2, rails: [9.7] })
    emit(w)
    w = wall(R2, R3, FOOT, FT, 'clinker')
    const brick = 7.6, bays = 4, bb = (Lb - brick - 0.3) / bays
    for (let k = 0; k < bays; k++) {
      hole(w, 0.3 + k * bb + 0.12, 0.3 + (k + 1) * bb - 0.12, 7.45, 10.7, { bars: 2, rails: [9.7] })
      if (k) hole(w, 0.3 + k * bb + 0.12, 0.3 + (k + 1) * bb - 0.12, k === 1 ? 4.9 : 3.9, 6.75, { bars: 2, rails: [5.7] })
    }
    emit(w)
    w = wall(R3, R4, FOOT, FT, 'clinker')
    for (let k = 0; k < 3; k++) { hole(w, 0.4 + k * 2.5, 0.4 + k * 2.5 + 2.3, 7.45, 10.7, { bars: 1, rails: [9.4] }); hole(w, 0.4 + k * 2.5, 0.4 + k * 2.5 + 2.3, 4.0, 6.75, { bars: 1, rails: [5.7] }) }
    paint(w, rect(8, Le - 0.25, 3.4, 6.8), 'concrete') // the rod mosaic in its concrete frame
    paint(w, [[8.7, 3.9], [10.7, 3.9], [11.1, 6.6], [8.4, 6.6]], 'clinker')
    for (const [a, b] of [[8.75, 9.6], [9.4, 9.5], [10.5, 9.9], [9.1, 10.6]] as P2[]) line(w, [a, 4.1], [b, 6.45], detail ? 0.12 : 0.25, a === 9.4 ? 'blue' : 'quartz')
    hole(w, 8, Le - 0.4, 7.45, 10.7, { bars: 1, rails: [9.4] })
    emit(w)
    const edge = [R1, R2, R3, R4]
    band(dark, edge, 1.25, 0, 10.85, 11.08, { inner: false }) // eave
    band(quartz, edge, 0.06, -0.3, FT, FT + 0.14); for (let i = 0; i < 3; i++) face(clinker, edge[i + 1], edge[i], FR, FT)
    { // glazed entrance porch beside the Mozartsaal (OSM way/998133376; glazing inferred, no photo shows it)
      const q: P2[] = [on(R1, R2, 2.95, -0.1), [3.72, -33.97], [6.43, -32.45], on(R1, R2, 8.33, -0.1)]
      for (let i = 0; i < 3; i++) {
        const l = dist(q[i], q[i + 1]), n = Math.max(1, Math.round(l / 1.1))
        face(dark, q[i], q[i + 1], FOOT, 7.4); face(glass, q[i], q[i + 1], 7.4, 10.3); face(dark, q[i], q[i + 1], 10.3, 10.62)
        if (detail) for (let k = 0; k <= n; k++) block(dark, q[i], q[i + 1], Math.min(l - 0.1, Math.max(0, l * k / n - 0.05)), Math.min(l, Math.max(0.1, l * k / n + 0.05)), 0, 0.08, 7.4, 10.3)
      }
      flat(dark, q, 10.62)
    }
    // balcony on posts from the terrace round the east corner
    const bal = [R2, R3, R4]
    band(concrete, bal, 2.1, 0, BAL - 0.28, BAL, { inner: false })
    const rail = offset(bal, 2)
    if (detail) {
      for (const h of [0.35, 0.68, 1.0]) band(quartz, bal, 2.04, 1.97, BAL + h - 0.06, BAL + h)
      for (let i = 0; i < 2; i++) { const l = dist(rail[i], rail[i + 1]), n = Math.round(l / 1.5); for (let k = 0; k <= n; k++) if (i === 0 || k) { const s = Math.min(l - 0.05, Math.max(0.05, l * k / n)); block(quartz, rail[i], rail[i + 1], s - 0.04, s + 0.04, -0.03, 0.04, BAL, BAL + 1, { back: true }) } }
    } else band(quartz, bal, 2.02, 1.94, BAL + 0.4, BAL + 0.95)
    for (let i = 0; i < 2; i++) { const l = dist(rail[i], rail[i + 1]), n = i ? 3 : 5; for (let k = i ? 1 : 1; k <= n; k++) post(quartz, on(rail[i], rail[i + 1], l * k / n - (k === n ? 0.35 : 0), -0.3), detail ? 0.2 : 0.3, FOOT, BAL - 0.28) }
    // sign over the eave: slats with the hall's name in tall letters
    const n = out(R2, R3), sa = on(R2, R3, 1.5, 0.75), se = on(R2, R3, Lb - 0.4, 0.75), Ls = dist(sa, se), z0 = 11.35
    for (const s of detail ? [0.6, 3.8, 7, 10.2, 13.4, 16.6, 19.8, Ls - 0.6] : [0.6, Ls / 2, Ls - 0.6]) block(dark, sa, se, s - 0.06, s + 0.06, -0.12, 0, 11.08, 12.75, { back: true })
    if (detail) {
      for (let k = 0; k < 5; k++) block(quartz, sa, se, 0, 9.4, 0, 0.08, z0 + 0.1 + k * 0.32, z0 + 0.32 + k * 0.32, { back: true })
      // slab-serif capitals, traced from the 2022 photo: stems, bars and feet
      const X0 = 9.9, CW = (Ls - X0) / 11, HH = 1.25, Y = z0
      const box = (x0: number, x1: number, y0: number, y1: number) => block(quartz, sa, se, x0, x1, 0, 0.14, Y + y0 * HH, Y + y1 * HH, { back: true })
      const ser = (x: number, y: number, w = 0.34) => box(x - w / 2, x + w / 2, y ? 0.93 : 0, y ? 1 : 0.07)
      const slant = (x0: number, y0: number, x1: number, y1: number, t: number) => { const c = [[x0, y0], [x0 + t, y0], [x1 + t, y1], [x1, y1]].map(([x, y]): [P2, number] => [on(sa, se, x, 0.14), Y + y * HH]), d = [[x0, y0], [x0 + t, y0], [x1 + t, y1], [x1, y1]].map(([x, y]): [P2, number] => [on(sa, se, x, 0), Y + y * HH]); const f = c.map((q) => P(...q)), b = d.map((q) => P(...q)); quartz.quad(f[0], f[1], f[2], f[3]); quartz.quad(b[1], b[0], b[3], b[2]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quartz.quad(b[i], b[j], f[j], f[i]) } }
      ;[...'LIEDERHALLE'].forEach((ch, i) => {
        const x = X0 + i * CW + 0.12, r = x + CW * 0.72, st = 0.2, stem = (q: number, a = 0.07, b = 0.93) => box(q, q + st, a, b)
        if (ch === 'I') { stem(x + 0.3); ser(x + 0.4, 0, 0.46); ser(x + 0.4, 1, 0.46); return }
        if (ch === 'A') { slant(x - 0.05, 0.07, x + 0.36, 1, 0.13); slant(r - 0.13, 0.07, x + 0.38, 1, 0.22); box(x + 0.22, r - 0.2, 0.3, 0.38); ser(x, 0); ser(r - 0.02, 0); return }
        stem(x + 0.05); ser(x + 0.12, 0); ser(x + 0.12, 1)
        if (ch === 'L') { box(x + 0.29, r, 0, 0.08); box(r - 0.1, r, 0.08, 0.28) }
        if (ch === 'E') { box(x + 0.29, r, 0, 0.08); box(r - 0.1, r, 0.08, 0.25); box(x + 0.29, r, 0.92, 1); box(r - 0.1, r, 0.75, 0.92); box(x + 0.25, r - 0.2, 0.47, 0.55) }
        if (ch === 'D') { box(x + 0.29, r - 0.2, 0, 0.08); box(x + 0.29, r - 0.2, 0.92, 1); box(r - 0.18, r, 0.18, 0.82); slant(r - 0.3, 0.02, r - 0.17, 0.2, 0.17); slant(r - 0.17, 0.8, r - 0.3, 0.98, 0.17) }
        if (ch === 'R') { box(x + 0.29, r - 0.16, 0.92, 1); box(x + 0.25, r - 0.16, 0.46, 0.54); box(r - 0.2, r - 0.02, 0.56, 0.9); slant(r - 0.12, 0, r - 0.38, 0.45, 0.2); ser(r, 0, 0.24) }
        if (ch === 'H') { stem(r - 0.2); ser(r - 0.1, 0); ser(r - 0.1, 1); box(x + 0.25, r - 0.2, 0.46, 0.54) }
      })
    } else { block(quartz, sa, se, 0, 9, 0, 0.12, z0 + 0.15, z0 + 1.3, { back: true }); block(quartz, sa, se, 9.8, Ls, 0, 0.12, z0, z0 + 1.2, { back: true }) }
    void n
  }
  { // on the foyer roof: round lights, plant, the glazed lantern
    const seg = detail ? 14 : 8, R = 1.3
    for (const [x, y] of [[-14.2, 19.1], [-27.5, 12.2], [-21, 10.4], [-17.5, 9], [-21.9, 6.7], [-17.9, 4.6], [-9.2, 9.3], [-9.8, 5.2], [-6.1, 3.4], [-13.4, -3.9], [-8.4, -8.1], [-13.4, -9.4], [0.5, -3.5], [8.1, -7.7], [1.6, -11], [-5.4, -14.2], [-8.2, 23.5], [-9.6, 15.4]] as P2[]) {
      const ring = (r: number, h: number): V3[] => Array.from({ length: seg }, (_, k) => P([x + r * Math.cos(2 * Math.PI * k / seg), y + r * Math.sin(2 * Math.PI * k / seg)], h))
      const rings = detail ? [ring(R, FR), ring(R, FR + 0.25), ring(R * 0.88, FR + 0.55), ring(R * 0.5, FR + 0.83)] : [ring(R, FR), ring(R * 0.85, FR + 0.55)]
      quartz.loft(rings)
      const top = rings[rings.length - 1], c = P([x, y], FR + (detail ? 0.92 : 0.9))
      top.forEach((a, k) => quartz.tri(a, top[(k + 1) % seg], c))
    }
    const d: P2 = [0.88, 0.47]
    post(dark, [19.3, -8.4], 5.8, FR, 13.8, [1, -0.02], 4.4); post(dark, [14.5, -8.5], 0.9, FR, 13.3)
    for (const k of [-1, 0, 1]) { const c: P2 = [7.4 + k * 2.2 * d[0], -18.9 + k * 2.2 * d[1]], u = 1.05, r = [[-u, -u], [u, -u], [u, u], [-u, u]].map(([a, b]): P2 => [c[0] + a * d[0] - b * d[1], c[1] + a * d[1] + b * d[0]]); r.forEach((q, i) => { face(quartz, q, r[(i + 1) % 4], FR, FR + 0.4); quartz.tri(P(q, FR + 0.4), P(r[(i + 1) % 4], FR + 0.4), P(c, FR + 1.1)) }) }
    if (detail) for (const c of [[24, -18.2], [15.5, -13.5]] as P2[]) post(quartz, c, 0.9, FR, FR + 0.6)
  }

  // ---- the club wing (Liederkranz) ----------------------------------------------------
  const K0: P2 = [11.8, 40.5], K1: P2 = [6.8, 47.7], K2: P2 = [-0.75, 43.85], K3: P2 = [-22.8, 32.5], KT = 13.8
  {
    let w = wall(K0, K1, FOOT, KT, 'clinker'), L = dist(K0, K1)
    if (detail) for (const [p, q] of [[[5.3, 11.4], [8.8, 13.4]], [[5.4, 8], [8.8, 10.4]], [[5.1, 7.8], [8.7, 6.7]], [[4.9, 6.4], [7, 4.7]], [[5.2, 12.9], [8.8, 11.2]], [[4.9, 4.6], [8.7, 5.2]], [[5.6, 10.3], [7.6, 11.2]], [[4.9, 3.2], [8.7, 3.9]]] as [P2, P2][]) line(w, p, q, 0.2, 'dark')
    const win = (s: number, h0: number, h1: number, hw = 0.55) => hole(w, s - hw, s + hw, h0, h1, { frame: true })
    win(2.9, 10.9, 12.2); win(5.9, 10.9, 12.2); win(1.2, 8.1, 9.4); win(2.8, 8.1, 9.4); win(4.4, 8.1, 9.4)
    hole(w, 0.4, 3.2, 4.8, 7.1, { d: 1.2, rim: 'clinker', bars: 2 }); hole(w, 0.4, 3.2, 2.7, 4.2, { m: 'dark', d: 0.3 })
    win(6.3, 5.6, 6.9); win(7.6, 5.6, 6.9); for (const s of [5.7, 7, 8.2]) hole(w, s - 0.45, s + 0.45, 2.9, 4.2, { m: 'dark' })
    if (detail) block(quartz, K0, K1, 0.4, 3.2, 0.02, 0.09, 5.7, 5.8)
    emit(w)
    w = wall(K1, K2, FOOT, KT, 'clinker'); L = dist(K1, K2)
    for (const s of [4.7, 6.1]) win(s, 10.9, 12.2, 0.5); for (const s of [1.1, 2.5, 4.7, 6.1]) win(s, 8.1, 9.4, 0.5); win(6, 5.4, 6.6, 0.4)
    emit(w)
    w = wall(K2, K3, FOOT, KT, 'clinker'); L = dist(K2, K3)
    paint(w, rect(0.2, 20.4, 3.6, 5.7), 'window') // glass bricks behind the ramp roof
    for (let k = 0; k < 6; k++) { win(1.9 + k * 3.6, 10.6, 12.6, 0.55); win(1.9 + k * 3.6, 7.2, 8.7, 0.55) }
    if (detail) { for (let k = 0; k < 10; k++) paint(w, rect(0.2 + k * 2.1, 0.32 + k * 2.1, 3.6, 5.7), 'dark'); paint(w, rect(0.32, 20.4, 4.6, 4.7), 'dark') }
    hole(w, 0.8, 2, 3.55, 5.6, { m: 'dark', bars: 1 })
    emit(w)
    block(clinker, K2, K3, 0, L - 0.3, 0, 0.12, 9.15, detail ? 9.35 : 9.4)
    const roof = offset([K0, K1, K3], 0.85), hallW = S.filter((p) => p[1] > 29.4 && p[0] < 11.8 && p[0] > -1.5).reverse()
    face(clinker, [12.6, 39.35], K0, FOOT, KT)
    slab([G1, G2, ...hallW, [12.6, 39.35], roof[0], roof[1], roof[2], K3, SC], KT, KT + 0.3, { top: dark, side: quartz, bottom: concrete, open: [0, 1, ...hallW.map((_, i) => i + 2), hallW.length + 7] })
    face(clinker, G1, G2, FR, KT + 0.3); face(clinker, G2, hallW[0], FR, KT + 0.3); face(clinker, SC, G1, FR, KT + 0.3)
    for (let i = 0; i < hallW.length; i++) face(clinker, hallW[i], hallW[i + 1] ?? K0, KT - 0.5, KT + 0.3)
  }
  { // ramp roof: ribbed metal on concrete walls, leaning on the wing
    const a: P2 = [-19.1, 34.4], b: P2 = [-19.1, 43.1], c: P2 = [-5.8, 43.2], d: P2 = [-5.8, 41.3], h = (p: P2) => 4.7 + (43.15 - p[1]) * 0.22
    const q = [a, d, c, b]
    slab(q, FOOT, h, { top: dark, side: concrete, open: [0] })
    if (detail) for (let k = 1; k < 11; k++) { const x = -19.1 + 13.3 * k / 11, y = 34.4 + (x + 19.1) * 0.519 + 0.1, A: P2 = [x - 0.05, 43.1], B: P2 = [x + 0.05, 43.1], C: P2 = [x + 0.05, y], D: P2 = [x - 0.05, y], z = 0.12
      quartz.quad(P(A, h(A) + z), P(D, h(D) + z), P(C, h(C) + z), P(B, h(B) + z)); for (const [e, f] of [[A, D], [C, B], [B, A]] as [P2, P2][]) faceS(quartz, e, f, h(e), h(f), h(e) + z, h(f) + z) }
  }

  // ---- Silchersaal: a box on posts ----------------------------------------------------
  {
    const BOT = 6, n0 = out(SA, SB), LS = dist(SA, SB), LF = dist(SD, SA)
    const top = (p: P2) => { const v = ((p[0] - SB[0]) * (SA[0] - SB[0]) + (p[1] - SB[1]) * (SA[1] - SB[1])) / LS ** 2; return 14.35 + 0.45 * v }
    // side wall in clinker with the lyre
    let w = wall(SA, SB, BOT, 0, 'clinker', [top(SA), top(SB)])
    if (detail) for (const h of [7.6, 9.2, 10.8, 12.4]) paint(w, rect(0, LS, h, h + 0.16), 'dark')
    emit(w)
    const UN = 11
    face(clinker, on(SA, SB, UN), SB, FOOT, BOT)
    { // lyre relief, 2.5 by 5.2 m
      const a = on(SA, SB, 11.65), b = on(SA, SB, 14.2), wd = 2.55, Y = 8.6, D = 0.42
      const pl = (q: P2[], d: number, m: Part, e = true) => { const v = (c: P2, k: number) => P(on(a, b, c[0], k), Y + c[1]), t = q.reduce((s, c, i) => { const o = q[(i + 1) % q.length]; return s + c[0] * o[1] - o[0] * c[1] }, 0), o = t > 0 ? q : [...q].reverse(); for (let i = 1; i < o.length - 1; i++) m.tri(v(o[0], d), v(o[i], d), v(o[i + 1], d)); if (e) o.forEach((c, i) => { const f = o[(i + 1) % o.length]; m.quad(v(c, 0), v(f, 0), v(f, d), v(c, d)) }) }
      pl([[0.08, 0.08], [wd - 0.08, 0.08], [wd - 0.08, 5.12], [0.08, 5.12]], 0.12, dark)
      const slabs: P2[][] = [[[0, 5.2], [0, 2.95], [0.95, 2.75], [0.4, 5.2]], [[1.2, 5.2], [2.55, 5.2], [2.55, 4.55], [1.4, 4.0]], [[0, 2.45], [0.75, 2.6], [0.45, 1.1], [0, 0.1]], [[0.75, 1.15], [1.15, 3.1], [1.25, 1.6], [0.95, 1.2]], [[1.25, 1.55], [2.55, 0.95], [2.55, 0.75], [0.75, 1.1]], [[0, 0], [0.45, 0.6], [2.0, 0.42], [2.55, 0.5], [2.55, 0]], [[2.2, 3.55], [2.55, 3.6], [2.55, 0.95], [2.25, 1.35]]]
      for (const q of slabs) pl(q, D, concrete)
      const ribs: P2[][] = []
      const N2 = detail ? 6 : 3
      for (let k = 0; k < N2; k++) { const t = k / (N2 - 1); ribs.push([[1.18 + 0.1 * t, 3.95 - 0.1 * t], [1.32 + 0.1 * t, 3.95 - 0.1 * t], [1.6 + 0.62 * t, 1.6], [1.5 + 0.62 * t, 1.6]]) }
      for (let k = 0; k < N2 - 1; k++) { const t = k / (N2 - 1); ribs.push([[0.5 + 0.62 * t, 5.04], [0.6 + 0.62 * t, 5.04], [1.1 + 0.12 * t, 3.5], [1.02 + 0.12 * t, 3.5]]) }
      if (detail) for (let k = 0; k < 4; k++) ribs.push([[1.4, 3.8 + k * 0.04], [2.55, 3.72 + k * 0.2], [2.55, 3.8 + k * 0.2], [1.4, 3.85 + k * 0.04]])
      for (const r of ribs) pl(r, D - 0.12, quartz)
    }
    // front: ten bays of glass brick between concrete fins
    w = wall(SD, SA, BOT, 0, 'concrete', [top(SD), top(SA)])
    const bay = (LF - 0.5) / 10, x = (k: number) => 0.25 + k * bay
    for (let k = 0; k < 10; k++) {
      if (detail) { hole(w, x(k) + 0.2, x(k + 1) - 0.2, 6.95, 13.1, { rim: 'concrete', d: 0.25, bars: 4, rails: [8, 9, 10, 11, 12] }); paint(w, rect(x(k) + 0.2, x(k + 1) - 0.2, 13.2, 13.6), 'quartz') }
      else { paint(w, rect(x(k) + 0.2, x(k + 1) - 0.2, 6.95, 13.1), 'window'); paint(w, rect(x(k) + 0.2, x(k + 1) - 0.2, 13.1, 13.6), 'quartz') }
    }
    emit(w)
    for (let k = 0; k <= 10; k++) block(concrete, SD, SA, x(k) - 0.19, x(k) + 0.19, 0, 0.55, 6.75, 14.45)
    block(concrete, SD, SA, 0, LF, 0, 0.7, BOT, 6.75)
    // east and south sides, over the wing and foyer roofs
    faceS(clinker, SC, SD, FOOT, FOOT, top(SC), top(SD)); faceS(clinker, SB, SC, FOOT, FOOT, top(SB), top(SC))
    const roof = offset([SA, SB, SC, SD], 0.9, true)
    { const f = out(SD, SA); roof[0] = [roof[0][0] + f[0] * 0.6, roof[0][1] + f[1] * 0.6]; roof[3] = [roof[3][0] + f[0] * 0.6, roof[3][1] + f[1] * 0.6] }
    roof[1] = [SB[0] + n0[0] * 0.9 , SB[1] + n0[1] * 0.9]; { const m = out(SB, SC); roof[1] = [roof[1][0] + m[0] * 0.35, roof[1][1] + m[1] * 0.35]; const e = out(SC, SD); roof[2] = [SC[0] + m[0] * 0.35 + e[0] * 0.3, SC[1] + m[1] * 0.35 + e[1] * 0.3]; roof[3] = [roof[3][0] - e[0] * 0.6, roof[3][1] - e[1] * 0.6] }
    slab(roof, (p) => top(p) - 0.02, (p) => top(p) + 0.26, { top: quartz, side: dark, bottom: concrete })
    // undercroft: open front and corner, dark core with the glazed entrance
    const g = (s: number, d: number): P2 => { const f = out(SD, SA), q = at(SD, SA, s / LF); return [q[0] - f[0] * d, q[1] - f[1] * d] } // s from the east, d back from the front
    const c0 = g(0, 4.6), c1 = g(LF - 3.4, 4.6), c2 = g(LF - 3.4, UN), c3 = on(SA, SB, UN)
    w = wall(c0, c1, FOOT, BOT, 'dark')
    hole(w, 4.2, 6.4, 4.7, 5.8, { bars: 1 }); hole(w, 7, 15.2, 4.7, 5.8, { bars: 6, d: 0.15 })
    emit(w)
    face(clinker, c1, c2, FOOT, BOT); face(clinker, c2, c3, FOOT, BOT)
    face(clinker, SD, c0, FOOT, BOT)
    flat(concrete, [SD, SA, c3, c2, c1, c0], BOT, false)
    for (const s of [1.1, 6.5, 11.9, 17.1, 21.8]) post(dark, g(s, 0.6), detail ? 0.24 : 0.34, FOOT, BOT)
    for (const d of [5.8, 10.2]) post(dark, g(LF - 0.6, d), detail ? 0.24 : 0.34, FOOT, BOT)
  }

  // ---- glazed stage-side pavilion on the east ---------------------------------------------
  {
    const lk: P2[] = [[47.7, 5.45], [50.7, -0.3], [57.9, 3.4], [57.05, 10.6]]
    let w = wall(lk[0], lk[1], FOOT, 7.9, 'dark'); hole(w, 1.7, dist(lk[0], lk[1]) - 0.3, 3.7, 7.5, { bars: 2, rails: [5, 6.2], d: 0.12 }); emit(w)
    w = wall(lk[1], lk[2], FOOT, 7.9, 'dark'); hole(w, 0.4, 7.6, 3.6, 7.5, { bars: 5, rails: [5, 6.2], d: 0.12 }); emit(w)
    face(concrete, lk[2], lk[3], FOOT, 7.9)
    slab(lk, 7.9, 8.2, { top: dark, side: quartz, open: [3] })
    const pv: P2[] = [[57.9, 3.4], [61.7, -3.4], [77, 1.3], [74.7, 9], [66.9, 6.5]], RT = 10.8
    pv.forEach((a, i) => {
      const b = pv[(i + 1) % 5], l = dist(a, b), v = wall(a, b, FOOT, RT, 'concrete'), n = Math.max(2, Math.round(l / 1.25))
      paint(v, rect(0.12, l - 0.12, 4, RT - 0.1), 'dark')
      hole(v, 0.3, l - 0.3, 4.1, RT - 0.25, { bars: n - 1, rails: [5.2, 6.3, 7.4, 8.5, 9.6], d: 0.12 })
      emit(v)
      if (i === 1) { // sun blinds on the street side
        const c = [0.4, 3.6, 6.8, 10, 12.9]
        for (let k = 0; k < 4; k++) { block(quartz, a, b, c[k], c[k + 1] - 0.14, 0, 0.16, 7.7, RT - 0.35); if (k > 1 || k === 0) block(quartz, a, b, c[k], c[k + 1] - 0.14, 0, 0.16, 5.5, 7.45) }
      }
    })
    const rf = offset(pv, 0.3, true)
    slab(rf, RT, RT + 0.3, { top: dark, side: quartz, bottom: quartz })
    post(quartz, [62.6, 3.0], 1, RT + 0.3, RT + 0.8)
  }

  const lit = (p: V3, n: V3) => p[2] > HT + LIFT - 0.02 && p[2] < HR + LIFT + 0.06 && n[2] < 0.85 && n[2] > 0.2 ? 0.95 : 0
  return writeGlb('stuttgart-liederhalle', [
    { part: concrete, material: { ...finish('liederhalle-concrete', 0xc9bda4), floodlight: lit } },
    { part: clinker, material: { ...finish('liederhalle-clinker', 0x7f5a4f), floodlight: lit } },
    { part: quartz, material: { ...finish('liederhalle-quartzite', 0xb0b4a8), floodlight: lit } },
    { part: dark, material: { ...finish('liederhalle-slate', 0x85837b), floodlight: lit } },
    { part: blue, material: { ...finish('liederhalle-blue', 0x7387b3), floodlight: lit } },
    { part: glass, material: PALETTE.window },
  ])
}

for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-liederhalle${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
