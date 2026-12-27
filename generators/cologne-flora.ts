/**
 * Flora, Köln: the festival hall in the Flora garden in Riehl, opened in 1864
 * as a winter-garden palace and given back its barrel roofs in the
 * rebuilding of 2011-14, with the glass-clad annexe behind it, the terrace it
 * stands on and the sunken entrance. OSM way/363009217.
 *
 * Model frame: +X along the hall to the entrance forecourt (north-east), -Z to
 * the annexe (north-west), +Z to the garden, bearing 313.22; the anchor is the
 * crossing of the two roofs. y = 0 is 44.5 m above sea level.
 *
 * Measured: plan from OSM (building and parts) and the state orthophoto;
 * heights from the state surface model (Geobasis NRW, 0.5 m grid,
 * dl-de/zero-2-0); the four fronts from square-on photos scaled to those, about
 * 10 cm on the ends and the middle, 20 cm on the wings.
 * Estimated: depth of mouldings and reveals, the finials, the curve of the
 * outer stairs, the entrance hall's glass front, the terrace railings and the
 * number of panels on the terrace walls.
 * Invented: the long back of the annexe, which no photo shows (it repeats the
 * end walls), the exact course of the printed tree trunks, the part of the
 * north-west front behind the annexe, and the glow of the windows at night.
 * Simplified: the leaded tracery of the four great fans is a frame of rays,
 * roundels and one ring; carved capitals and brick patterns are left out.
 * The annexe's planted roof is drawn in the grey of the other roofs.
 * Left out: furniture, sunshades, urns, flags, lamps, wall fountains, and the
 * garden and greenhouses.
 *
 * Photos (Wikimedia Commons), all taken after the reopening in June 2014:
 *   Cologne Germany Flora-Köln-00-1.jpg, -00-2.jpg, -00-3.jpg, CEphoto, Uwe
 *     Aranas, CC BY-SA 3.0 (entrance front)
 *   Festhaus der Flora.jpg, Alex Goldschmid, CC BY-SA 4.0 (east corner)
 *   Flora Hauptgebäude.jpg, Hermann.Kl2019, CC BY-SA 4.0 (garden front, middle)
 *   Flora Festhaus and grounds - Cologne, Germany - DSC00454.jpg, DSC00459.jpg,
 *     Daderot, CC0 (garden front)
 *   Köln - Flora15.jpg, Wowo2008, CC BY-SA 4.0 (garden front)
 *   Köln, Flora, Festhaus und Springbrunnen, 15.jpeg, Renardo la vulpo,
 *     CC BY-SA 4.0 (garden front, square on)
 *   Flora zu Köln 1 NRW.jpg, Uwe Meis, CC BY-SA 4.0 (south-west end)
 *   Flora Festhaus mit WC außen.jpg, Ocrho, CC0 (annexe and terrace wall)
 *   Flora Köln 2025 009.jpg, 012.jpg, Nicola, CC BY-SA 4.0 (trellis panels)
 *
 * Six materials: brick, stone, zinc (also the iron columns and trellises),
 * red brick (terrace paving and walls), dark (steel, basalt steps), window.
 *
 *   bun generators/cologne-flora.ts     writes both GLBs
 */
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'cologne-flora'
type P2 = [number, number]

// ================ surfaces: s left to right seen from outside, t up, d out
type Surf = (s: number, t: number, d: number) => V3
/** Upright wall from a to b, seen from its right hand side; t = height. */
const wall = (a: P2, b: P2): Surf => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return (s, t, d) => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, t]
}
const len2 = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])

/** Side k of a square of half width a, counter-clockwise from the river; s from its middle. */
const sq = (k: number, a: number): Surf => { const c = Math.round(Math.cos((k * Math.PI) / 2)), n = Math.round(Math.sin((k * Math.PI) / 2)); return (s, t, d) => [c * (a + d) - n * s, n * (a + d) + c * s, t] }

const quad = (p: Part, a: V3, b: V3, c: V3, d: V3) => p.quad(a, b, c, d)
const rect = (p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, d = 0) => { if (s1 - s0 > 1e-4 && t1 - t0 > 1e-4) quad(p, f(s0, t0, d), f(s1, t0, d), f(s1, t1, d), f(s0, t1, d)) }
/** A box on a surface, without its back ('k' in `also` adds it); `skip` leaves out l, r, b, t. */
function bar(p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, d0: number, d1: number, skip = '', also = '') {
  rect(p, f, s0, s1, t0, t1, d1)
  if (!skip.includes('l')) quad(p, f(s0, t0, d0), f(s0, t0, d1), f(s0, t1, d1), f(s0, t1, d0))
  if (!skip.includes('r')) quad(p, f(s1, t0, d1), f(s1, t0, d0), f(s1, t1, d0), f(s1, t1, d1))
  if (!skip.includes('b')) quad(p, f(s0, t0, d0), f(s1, t0, d0), f(s1, t0, d1), f(s0, t0, d1))
  if (!skip.includes('t')) quad(p, f(s0, t1, d1), f(s1, t1, d1), f(s1, t1, d0), f(s0, t1, d0))
  if (also.includes('k')) quad(p, f(s1, t0, d0), f(s0, t0, d0), f(s0, t1, d0), f(s1, t1, d0))
}
/** Triangles of a simple counter-clockwise polygon. */
function ears(q: P2[]): [number, number, number][] {
  const ix = q.map((_, i) => i), out: [number, number, number][] = []
  const area = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (ix.length > 3) {
    let best = -1, worst = -1
    for (let i = 0; i < ix.length; i++) {
      const [a, b, c] = [ix[(i + ix.length - 1) % ix.length], ix[i], ix[(i + 1) % ix.length]], K = area(q[a], q[b], q[c])
      if (K <= 1e-9) { if (Math.abs(K) <= 1e-9) { best = i; break } continue }
      if (ix.some((k) => k !== a && k !== b && k !== c && area(q[a], q[b], q[k]) >= -1e-9 && area(q[b], q[c], q[k]) >= -1e-9 && area(q[c], q[a], q[k]) >= -1e-9)) continue
      const w = K / Math.max(len2(q[a], q[b]), len2(q[b], q[c]), len2(q[c], q[a])) ** 2
      if (w > worst) { worst = w; best = i }
    }
    if (best < 0) throw new Error('polygon does not close')
    const n = ix.length, a = ix[(best + n - 1) % n], b = ix[best], c = ix[(best + 1) % n]
    if (Math.abs(area(q[a], q[b], q[c])) > 1e-9) out.push([a, b, c])
    ix.splice(best, 1)
  }
  out.push([ix[0], ix[1], ix[2]])
  return out
}
/** A polygon (s, t), counter-clockwise from outside, on a surface at d. */
const poly = (p: Part, f: Surf, q: P2[], d = 0) => { for (const [a, b, c] of ears(q)) p.tri(f(q[a][0], q[a][1], d), f(q[b][0], q[b][1], d), f(q[c][0], q[c][1], d)) }
/** The edge of an outline, from d0 out to d1; `inward` looks into the hole. */
const rim = (p: Part, f: Surf, q: P2[], d0: number, d1: number, inward = false, open = false) => {
  for (let i = 0; i < q.length - (open ? 1 : 0); i++) {
    const [a, b] = inward ? [q[(i + 1) % q.length], q[i]] : [q[i], q[(i + 1) % q.length]]
    if (len2(a, b) > 1e-4) quad(p, f(a[0], a[1], d0), f(b[0], b[1], d0), f(b[0], b[1], d1), f(a[0], a[1], d1))
  }
}

/** An opening: its box, and how high its arched head rises (0 = straight). */
type Hole = { a: number; b: number; t0: number; t1: number; rise?: number }
const headOf = (h: Hole, n: number): P2[] => { // right to left
  if (!h.rise) return [[h.b, h.t1], [h.a, h.t1]]
  const w = (h.b - h.a) / 2, R = (w * w + h.rise * h.rise) / (2 * h.rise), c = (h.a + h.b) / 2, e = Math.asin(Math.min(1, w / R)), E = h.rise > w ? Math.PI - e : e
  return Array.from({ length: n + 1 }, (_, i) => { const x = E - (2 * E * i) / n; return [c + R * Math.sin(x), h.t1 - R + R * Math.cos(x)] })
}
const outline = (h: Hole, n: number): P2[] => [[h.a, h.t0], [h.b, h.t0], ...headOf(h, n)]
/** The outline moved outward by w. */
const grow = (q: P2[], w: number): P2[] => q.map((p, i) => {
  const a = q[(i + q.length - 1) % q.length], b = q[(i + 1) % q.length], l0 = len2(a, p) || 1, l1 = len2(p, b) || 1
  const m: P2 = [(p[1] - a[1]) / l0, -(p[0] - a[0]) / l0], k: P2 = [(b[1] - p[1]) / l1, -(b[0] - p[0]) / l1], h = 1 + m[0] * k[0] + m[1] * k[1]
  return [p[0] + ((m[0] + k[0]) * w) / h, p[1] + ((m[1] + k[1]) * w) / h]
})
/** A wall with openings that do not overlap; the reveals go back to `depth`. */
function pierced(p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, holes: Hole[], n: number, d = 0) {
  const cuts = [...new Set([s0, s1, ...holes.flatMap((h) => [h.a, h.b])])].filter((s) => s >= s0 - 1e-6 && s <= s1 + 1e-6).sort((a, b) => a - b)
  for (let i = 0; i + 1 < cuts.length; i++) {
    const [a, b] = [cuts[i], cuts[i + 1]], m = (a + b) / 2
    let t = t0
    for (const h of holes.filter((h) => h.a < m && h.b > m).sort((x, y) => x.t0 - y.t0)) { rect(p, f, a, b, t, h.t0, d); t = h.t1 }
    rect(p, f, a, b, t, t1, d)
  }
  for (const h of holes) if (h.rise) {
    const q = headOf(h, n), k = q.length >> 1
    for (let i = 0; i < k; i++) p.tri(f(h.b, h.t1, d), f(q[i + 1][0], q[i + 1][1], d), f(q[i][0], q[i][1], d))
    if (n % 2) p.tri(f(h.a, h.t1, d), f(q[k][0], q[k][1], d), f(h.b, h.t1, d))
    for (let i = k; i + 1 < q.length; i++) p.tri(f(h.a, h.t1, d), f(q[i + 1][0], q[i + 1][1], d), f(q[i][0], q[i][1], d))
  }
}

function build(hi: boolean) {
  const brick = new Part(), stone = new Part(), zinc = new Part(), red = new Part(), dark = new Part(), win = new Part()
  const N = hi ? 8 : 3
  const pane = (p: Part, f: Surf, h: Hole, depth: number, back: Part | null, d = 0, n = N) => { const q = outline(h, n); rim(p, f, q, d - depth, d, true); if (back) poly(back, f, q, d - depth) }
  /** A strip between two outlines of equal length, standing e proud, its long edges closed. */
  const strip = (p: Part, f: Surf, inner: P2[], outer: P2[], d0: number, d1: number, closed = false) => {
    const n = inner.length
    for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n, [a, b, c, d] = [inner[i], outer[i], outer[j], inner[j]]
      quad(p, f(...a, d1), f(...b, d1), f(...c, d1), f(...d, d1)); quad(p, f(...b, d1), f(...b, d0), f(...c, d0), f(...c, d1)); quad(p, f(...a, d0), f(...a, d1), f(...d, d1), f(...d, d0)) }
  }
  /** A straight rib from a to b, w wide, front and two sides. */
  const rib = (p: Part, f: Surf, a: P2, b: P2, w: number, d0: number, d1: number) => { const l = len2(a, b), x = ((b[1] - a[1]) / l) * (w / 2), y = (-(b[0] - a[0]) / l) * (w / 2), m: P2 = [a[0] - x, a[1] - y], n: P2 = [b[0] - x, b[1] - y]; strip(p, f, [m, n], [[a[0] + x, a[1] + y], [b[0] + x, b[1] + y]], d0, d1) }
  const arc = (cx: number, cz: number, r: number, a0: number, a1: number, n: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + r * Math.cos(a), cz + r * Math.sin(a)] })
  const X = (x: number, y: number, z: number): V3 => [x, y, z]
  /** An upright box between two corners; `skip` leaves out n, s, e, w, t, b. */
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') => {
    const has = (c: string) => !skip.includes(c)
    if (has('s')) quad(p, X(x0, y0, z0), X(x1, y0, z0), X(x1, y0, z1), X(x0, y0, z1)); if (has('n')) quad(p, X(x1, y1, z0), X(x0, y1, z0), X(x0, y1, z1), X(x1, y1, z1))
    if (has('e')) quad(p, X(x1, y0, z0), X(x1, y1, z0), X(x1, y1, z1), X(x1, y0, z1)); if (has('w')) quad(p, X(x0, y1, z0), X(x0, y0, z0), X(x0, y0, z1), X(x0, y1, z1))
    if (has('t')) quad(p, X(x0, y0, z1), X(x1, y0, z1), X(x1, y1, z1), X(x0, y1, z1)); if (has('b')) quad(p, X(x0, y1, z0), X(x1, y1, z0), X(x1, y0, z0), X(x0, y0, z0))
  }

  // ================ heights: terrace, platforms, string courses, cornice, parapet
  const T = 3.7, Q = 4.25, Z1 = 10.1, Z2 = 11, Z3 = 14.2, Z4 = 14.6, ZP = 16.2
  const EX = 28.5, EY = 11.6, W = 11.05, AR = 2.66
  /** Bars of a tall arched window: a second arch inside the first, a fan, uprights and transoms. */
  const glazing = (f: Surf, h: Hole, D: number, door: boolean, big: boolean) => {
    if (!hi) return
    const d1 = D + 0.09, c = (h.a + h.b) / 2, r = (h.b - h.a) / 2, zs = h.t1 - r, w = big ? 0.09 : 0.08, k = big ? 0.3 : 0.2, n = big ? 8 : 4
    strip(dark, f, arc(c, zs, r - k - w, 0, Math.PI, n), arc(c, zs, r - k, 0, Math.PI, n), D, d1)
    for (const s of [h.a + k + w / 2, h.b - k - w / 2]) bar(dark, f, s - w / 2, s + w / 2, h.t0, zs, D, d1, 'bt')
    const m = big ? 3 : 1; for (let i = 0; i <= m; i++) { const z = h.t0 + ((zs - h.t0) * (i + (big ? 0 : 0.6))) / (m + (big ? 0 : 0.6)); bar(dark, f, h.a, h.b, z - (i ? w / 2 : 0), z + (i ? w / 2 : 0.11), D, d1 - 0.01, i ? 'lr' : 'lrb') }
    if (big) { for (const s of [c - 0.33, c + 0.33]) bar(dark, f, s - w / 2, s + w / 2, h.t0 + (door ? 2.4 : 0), zs, D, d1, 'bt')
      strip(dark, f, arc(c, zs, 0.3, 0, Math.PI, 4), arc(c, zs, 0.39, 0, Math.PI, 4), D, d1)
      for (const a of [36, 72, 108, 144]) { const e = (a * Math.PI) / 180; rib(dark, f, [c + 0.37 * Math.cos(e), zs + 0.37 * Math.sin(e)], [c + (r - k - w / 2) * Math.cos(e), zs + (r - k - w / 2) * Math.sin(e)], 0.08, D, d1) } }
    else bar(dark, f, c - 0.04, c + 0.04, h.t0, h.t1 - k, D, d1, 'bt')
    if (door) { for (const s of [c - 0.78, c, c + 0.78]) bar(dark, f, s - 0.07, s + 0.07, h.t0, h.t0 + 2.4, D, D + 0.14, 'b'); bar(dark, f, c - 0.85, c + 0.85, h.t0 + 2.4, h.t0 + 2.54, D, D + 0.15) }
  }
  /** A stone ring round an arched head. */
  const ring = (f: Surf, c: number, zs: number, r: number, w: number, d0 = 0, e = 0.09) => { const n = r < 1 ? 6 : hi ? 8 : 4; strip(stone, f, arc(c, zs, r, 0, Math.PI, n), arc(c, zs, r + w, 0, Math.PI, n), d0, d0 + e) }
  const PIL: P2[] = [[-W, -10.1], [-6.43, -5.6], [5.6, 6.43], [10.1, W]]

  /** The big arched gable with its fan window, on every front. */
  const gable = (f: Surf, plain = false) => {
    const zc = 15.38, R = 5.66, r = 4.74, n = hi ? 18 : 8, zb = Z4, D = -0.5, u = (a: number, q: number): P2 => [q * Math.cos(a), zc + q * Math.sin(a)]
    const o = [[R, zb] as P2, ...arc(0, zc, R, 0, Math.PI, n), [-R, zb] as P2], i = [[r, zb] as P2, ...arc(0, zc, r, 0, Math.PI, n), [-r, zb] as P2]
    for (let j = 0; j + 1 < o.length; j++) { const [a, b, c, d] = [i[j], o[j], o[j + 1], i[j + 1]]
      quad(brick, f(...a, 0.1), f(...b, 0.1), f(...c, 0.1), f(...d, 0.1)); quad(brick, f(...b, 0.1), f(...b, -1), f(...c, -1), f(...c, 0.1)); quad(brick, f(...a, D), f(...a, 0.1), f(...d, 0.1), f(...d, D)); quad(brick, f(...b, -1), f(...a, -1), f(...d, -1), f(...c, -1)) }
    if (hi) strip(stone, f, arc(0, zc, 5.3, 0, Math.PI, 16), arc(0, zc, 5.45, 0, Math.PI, 16), 0.1, 0.17)
    poly(win, f, [...i].slice(0, -1).concat([[-r, zb]]), D)
    quad(dark, f(-r, zb, 0), f(r, zb, 0), f(r, zb, D), f(-r, zb, D))
    const g = 3.12, rr = 0.74, C = 3.93, P = D + 0.1, seg = hi ? 6 : 3
    // the dark plate between the great arch and the seven roundels
    for (let k = 0; k < 7; k++) for (const s of !hi && plain ? [] : [-1, 1]) {
      const a = (k * Math.PI) / 6, low = (k === 0 && s < 0) || (k === 6 && s > 0), e = a + (s * Math.PI) / 12, c = u(a, C)
      const half: P2[] = Array.from({ length: seg + 1 }, (_, i) => { const t = a + Math.PI + s * -1 * ((Math.PI * i) / seg); return [c[0] + rr * Math.cos(t), c[1] + rr * Math.sin(t)] }) // from the inner end round to the outer
      const m = hi ? 2 : 1, outer = low ? [[r * Math.cos(a), zb] as P2] : Array.from({ length: m }, (_, i) => u(a + ((e - a) * (i + 1)) / m, r)), inner = low ? [[g * Math.cos(a), zb] as P2] : Array.from({ length: m }, (_, i) => u(e + ((a - e) * i) / m, g))
      const q: P2[] = [u(a, g), ...half, u(a, r), ...outer, ...inner]
      poly(dark, f, s < 0 ? [...q].reverse() : q, P)
      if (hi) rim(dark, f, s < 0 ? half : [...half].reverse(), D, P, true, true)
    }
    if (!hi || plain) { strip(dark, f, [[1.4, zb], ...arc(0, 14.75, 1.4, 0, Math.PI, 5), [-1.4, zb]], [[1.6, zb], ...arc(0, 14.75, 1.6, 0, Math.PI, 5), [-1.6, zb]], D, P); for (const a of [20, 45, 75, 105, 135, 160]) { const e = (a * Math.PI) / 180; rib(dark, f, [1.55 * Math.cos(e), zb + 0.1 + 1.55 * Math.sin(e)], [3.5 * Math.cos(e), zb + 3.5 * Math.sin(e) + (a > 40 && a < 140 ? 0.35 : 0.1)], 0.16, D, P) } return }
    // great arch, small arch, rays
    strip(dark, f, [[g - 0.17, zb], ...arc(0, zc, g - 0.17, 0, Math.PI, 14), [-g + 0.17, zb]], [[g + 0.02, zb], ...arc(0, zc, g + 0.02, 0, Math.PI, 14), [-g - 0.02, zb]], D, P + 0.1)
    strip(dark, f, [[1.42, zb], ...arc(0, 14.75, 1.42, 0, Math.PI, 10), [-1.42, zb]], [[1.56, zb], ...arc(0, 14.75, 1.56, 0, Math.PI, 10), [-1.56, zb]], D, P + 0.08)
    const reach = (e: number) => { const s = Math.sin(e), b = zc - zb; return s * b + Math.sqrt((g - 0.1) ** 2 - b * b * Math.cos(e) ** 2) }
    for (const a of [20, 45, 75, 105, 135, 160]) { const e = (a * Math.PI) / 180, l = reach(e); rib(dark, f, [1.6 * Math.cos(e), zb + 1.6 * Math.sin(e)], [l * Math.cos(e), zb + l * Math.sin(e)], 0.11, D, P + 0.06) }
    for (const a of [32, 60, 90, 120, 148]) { const e = (a * Math.PI) / 180, l = reach(e); rib(dark, f, [1.6 * Math.cos(e), zb + 1.6 * Math.sin(e)], [l * Math.cos(e), zb + l * Math.sin(e)], 0.07, D, P) }
    strip(dark, f, arc(0, zb, 2.42, 0.22, Math.PI - 0.22, 12), arc(0, zb, 2.49, 0.22, Math.PI - 0.22, 12), D, P)
    for (let k = 1; k < 9; k++) { const e = (k * Math.PI) / 9; rib(dark, f, [0.12 * Math.cos(e), zb + 0.12 * Math.sin(e)], [1.5 * Math.cos(e), zb + 0.1 + 1.45 * Math.sin(e)], 0.07, D, P) }
    for (let k = 0; k < 7; k++) { const c = u((k * Math.PI) / 6, C); strip(dark, f, arc(...c, 0.38, 0, 2 * Math.PI, 6).slice(0, 6), arc(...c, 0.45, 0, 2 * Math.PI, 6).slice(0, 6), D, D + 0.08, true)
      for (let j = 0; j < 2; j++) { const e = (j * Math.PI) / 2, x = rr * Math.cos(e), y = rr * Math.sin(e); rib(dark, f, [c[0] - x, c[1] - y], [c[0] + x, c[1] + y], 0.06, D, D + 0.07 + j * 0.002) } }
  }

  /** Parapet over s0..s1: brick posts at both ends, ribbed zinc between. */
  const parapet = (f: Surf, s0: number, s1: number, post: number, letters = false, ribs = true) => {
    if (hi) quad(stone, f(s0, Z4, 0), f(s1, Z4, 0), f(s1, Z4, -0.12), f(s0, Z4, -0.12))
    if (!hi) { for (const [a, b] of [[s0, s0 + post], [s1 - post, s1]]) rect(brick, f, a, b, Z4, ZP - 0.1); rect(zinc, f, s0 + post, s1 - post, Z4, ZP - 0.1); bar(dark, f, s0 - 0.1, s1 + 0.1, ZP - 0.1, ZP + 0.1, -0.42, 0.1, 'lr', 'k'); return }
    for (const [a, b] of [[s0, s0 + post], [s1 - post, s1]]) { bar(brick, f, a, b, Z4, ZP + 0.05, -0.45, 0.06, 'bt', 'k'); bar(dark, f, a - 0.06, b + 0.06, ZP + 0.05, ZP + 0.17, -0.5, 0.13, '', 'k') }
    const a = s0 + post, b = s1 - post; rect(zinc, f, a, b, Z4, ZP - 0.1, -0.1); bar(dark, f, a, b, ZP - 0.1, ZP, -0.42, 0, 'lr', 'k')
    if (!hi || !ribs) return
    const n = Math.round((b - a) / (letters ? 0.4 : 0.7)); for (let i = 1; i < n; i++) { const s = a + ((b - a) * i) / n; bar(zinc, f, s - 0.05, s + 0.05, Z4, ZP - 0.1, -0.1, -0.03, 'bt') }
    if (!letters) return
    const z = 15.02, w = 0.13, put = (x0: number, x1: number, z0: number, z1: number, o: number) => bar(dark, f, o + x0, o + x1, z + z0, z + z1, -0.03, 0.14, '', 'k')
    let o = (a + b) / 2 - 1.32
    put(0, w, 0, 0.85, o); put(w, 0.55, 0.85 - w, 0.85, o); put(w, 0.44, 0.4, 0.4 + w, o); o += 0.68
    put(0, w, 0, 0.88, o); o += 0.26
    const O = (e: number) => { put(0, w, 0, 0.56, e); put(0.42, 0.42 + w, 0, 0.56, e); put(w, 0.42, 0, w, e); put(w, 0.42, 0.56 - w, 0.56, e) }
    O(o); o += 0.68; put(0, w, 0, 0.56, o); put(w, 0.36, 0.56 - w, 0.56, o); o += 0.5
    put(0.42, 0.42 + w, 0, 0.56, o); put(0, 0.42, 0, w, o); put(0, w, w, 0.24, o); put(0, 0.42, 0.24, 0.24 + 0.1, o); put(0.06, 0.42, 0.56 - w, 0.56, o)
  }
  /** Horizontal mouldings on a wall from s0 to s1, reaching past its ends by their own depth where `l`, `r` ask. */
  const mould = (p: Part, f: Surf, s0: number, s1: number, z0: number, z1: number, e: number, l = true, r = true) => hi ? bar(p, f, s0 - (l ? e : 0), s1 + (r ? e : 0), z0, z1, 0, e, (l ? '' : 'l') + (r ? '' : 'r')) : void 0
  /** The same as one band, for the distant model. */
  const band = (f: Surf, s0: number, s1: number, z0: number, z1: number, l = true, r = true) => { if (!hi) bar(stone, f, s0 - (l ? 0.25 : 0), s1 + (r ? 0.25 : 0), z0, z1, 0, 0.25, (l ? '' : 'l') + (r ? '' : 'r')) }
  const courses = (f: Surf, s0: number, s1: number, l = true, r = true, upper = true) => {
    bar(dark, f, s0 - (l ? 0.2 : 0), s1 + (r ? 0.2 : 0), T, Q + 0.42, 0, 0.2, 'b' + (l ? '' : 'l') + (r ? '' : 'r'))
    mould(stone, f, s0, s1, Z1, Z1 + 0.16, 0.24, l, r); mould(stone, f, s0, s1, Z1 + 0.16, Z2 - 0.24, 0.16, l, r); mould(stone, f, s0, s1, Z2 - 0.24, Z2, 0.34, l, r)
    band(f, s0, s1, Z1, Z2, l, r); if (upper) band(f, s0, s1, Z3, Z4, l, r)
    if (upper) { mould(stone, f, s0, s1, Z3, Z4 - 0.18, 0.2, l, r); mould(stone, f, s0, s1, Z4 - 0.18, Z4, 0.36, l, r) }
  }
  const NL = hi ? 8 : 4, lowArch = (c: number, t0: number): Hole => ({ a: c - AR / 2, b: c + AR / 2, t0, t1: 9.35, rise: AR / 2 }), ZI = 9.35 - AR / 2
  /** Stone band at the springing of the arches, broken by the openings. */
  const impost = (f: Surf, s0: number, s1: number, hs: Hole[], proud: (s: number) => number) => { if (!hi) return; let s = s0; for (const h of [...hs, { a: s1, b: s1 } as Hole]) { if (h.a - s > 0.45) bar(stone, f, s - (s === s0 ? 0.09 : 0), h.a + (h.a === s1 ? 0.09 : 0), ZI - 0.24, ZI, 0, proud((s + h.a) / 2) + 0.09); s = h.b } }

  // ================ one of the four fronts
  const front = (k: number) => {
    const f = sq(k, k % 2 ? EY : EX), garden = k === 3, back = k === 1
    if (!back) {
      const doors = garden, lows = [lowArch(-8.2, doors ? Q : Q + 0.42), lowArch(-3.03, Q), lowArch(0, Q), lowArch(3.03, Q), lowArch(8.2, doors ? Q : Q + 0.42)]
      const ups: Hole[] = [-3.93, -2.36, -0.785, 0.785, 2.36, 3.93].map((c) => ({ a: c - 0.63, b: c + 0.63, t0: 11.1, t1: 13.55, rise: 0.63 }))
      const pairs: Hole[] = [-9.12, -7.45, 7.45, 9.12].map((c) => ({ a: c - 0.65, b: c + 0.65, t0: 11.1, t1: 13.65, rise: 0.65 }))
      pierced(brick, f, -W, W, T, Z1 + 0.05, lows, NL); pierced(brick, f, -W, W, Z1 + 0.05, Z3, [...ups, ...pairs], N)
      for (const h of lows) { const c = (h.a + h.b) / 2; pane(brick, f, h, 0.45, win, 0, NL); glazing(f, h, -0.45, doors || (c > -4 && c < 4 && c !== 0), true) }
      for (const c of [-8.2, 8.2]) ring(f, c, ZI, AR / 2, 0.42)
      { // the three middle arches share their rings
        const w = 0.42, r = AR / 2, x = 3.03 / 2, n = hi ? 5 : 2, mid = (c: number, l: boolean, q: boolean) => { const a0 = q ? 0 : Math.acos(x / (r + w)), a1 = l ? Math.PI : Math.PI - Math.acos(x / (r + w)); strip(stone, f, arc(c, ZI, r, a0, a1, 2 * n), arc(c, ZI, r + w, a0, a1, 2 * n), 0, 0.09); for (const [on, s] of [[q, 1], [l, -1]] as [boolean, number][]) if (!on) { const a = Math.acos(x / (r + w)), p0: P2 = [c + s * r * Math.cos(a), ZI + r * Math.sin(a)], p1: P2 = [c + s * x, ZI + (r + w) * Math.sin(a)], p2: P2 = [c + s * x, ZI], p3: P2 = [c + s * r, ZI]; poly(stone, f, s > 0 ? [p3, p2, p1, p0] : [p0, p1, p2, p3], 0.09) } }
        mid(-3.03, true, false); mid(0, false, false); mid(3.03, false, true)
        for (const s of [-x, x]) { bar(zinc, f, s - 0.18, s + 0.18, Q, ZI - (hi ? 0.35 : 0), 0, 0.12, 'b'); if (hi) bar(zinc, f, s - 0.25, s + 0.25, ZI - 0.35, ZI, 0, 0.18); if (hi) bar(zinc, f, s - 0.25, s + 0.25, Q, Q + 0.4, 0, 0.2, 'b') }
      }
      for (const h of ups) { if (!hi) { poly(win, f, outline(h, N)); continue } pane(brick, f, h, 0.42, win); glazing(f, h, -0.42, false, false) }
      if (hi) for (const h of ups) ring(f, (h.a + h.b) / 2, 12.92, 0.63, 0.14)
      if (hi) for (const s of [-3.15, -1.57, 0, 1.57, 3.15]) { bar(zinc, f, s - 0.1, s + 0.1, 11.1, 12.7, 0, 0.1, 'b'); if (hi) bar(zinc, f, s - 0.15, s + 0.15, 12.7, 12.92, 0, 0.16) }
      for (const h of pairs) {
        if (garden) { pane(brick, f, h, 0.3, hi ? brick : stone); if (hi) { const q: Hole = { a: h.a + 0.22, b: h.b - 0.22, t0: h.t0, t1: h.t1 - 0.3, rise: 0.43 }, i = outline(q, 6), o = outline({ a: h.a + 0.1, b: h.b - 0.1, t0: h.t0, t1: h.t1 - 0.18, rise: 0.55 }, 6); strip(stone, f, i.slice(1), o.slice(1), -0.3, -0.22) } }
        else if (!hi) poly(win, f, outline(h, N)); else { pane(brick, f, h, 0.42, win); glazing(f, h, -0.42, false, false) }
        if (hi) ring(f, (h.a + h.b) / 2, 13, 0.65, 0.17)
      }
      if (hi) for (const s of [-8.285, 8.285]) { bar(stone, f, s - 0.12, s + 0.12, 11.1, 12.8, 0, 0.1, 'b'); bar(stone, f, s - 0.18, s + 0.18, 12.8, 13, 0, 0.16) }
      // piers from terrace to cornice, the inner ones stepped
      const piers: [number, number, number][] = [...PIL.map(([a, b]) => [a, b, 0.13] as [number, number, number]), ...((hi ? [[-5.6, -4.8, 0.07], [4.8, 5.6, 0.07]] : []) as [number, number, number][])]
      for (const [a, b, e] of piers) { bar(brick, f, a, b, Q + 0.42, Z1, 0, e, 'bt'); bar(brick, f, a, b, Z2, Z3, 0, e, 'bt') }
      impost(f, -W, W, lows, (s) => (Math.abs(s) > 9.6 || (Math.abs(s) > 4.4 && Math.abs(s) < 6.9) ? 0.13 : 0))
      // plinth, broken at the doors
      const gaps = garden ? lows : lows.slice(1, 4); let s = -W; for (const h of [...gaps, { a: W, b: W } as Hole]) { const l = s === -W, r = h.a === W; if (h.a - s > 0.5) bar(dark, f, s - (l ? 0.2 : 0), h.a + (r ? 0.2 : 0), T, Q + 0.42, 0, 0.2, 'b'); s = h.b }
    } else rect(brick, f, -W, W, 13, Z3)
    const wide = back ? '' : 'all'
    if (wide) band(f, -W, W, Z1, Z2); band(f, -W, W, Z3, Z4)
    if (wide) { mould(stone, f, -W, W, Z1, Z1 + 0.16, 0.24); mould(stone, f, -W, W, Z1 + 0.16, Z2 - 0.24, 0.16); mould(stone, f, -W, W, Z2 - 0.24, Z2, 0.34) }
    mould(stone, f, -W, W, Z3, Z4 - 0.18, 0.2); mould(stone, f, -W, W, Z4 - 0.18, Z4, 0.36)
    rect(brick, f, -5.75, -5.45, Z4, ZP); rect(brick, f, 5.45, 5.75, Z4, ZP); parapet(f, -W, -5.66, 0.92, k % 2 === 0, !back); parapet(f, 5.66, W, 0.92, k % 2 === 0, !back)
    gable(f, back)
  }
  for (const k of [0, 1, 2, 3]) front(k)

  // ================ sides of the eight corner blocks, and their roofs
  for (const y of [-1, 1]) for (const x of [-1, 1]) {
    // blocks at the ends: x 22.9..28.5, y 5.5..11.05
    const k = y < 0 ? 3 : 1, f = sq(k, W), at = (v: number) => (k === 3 ? x * v : -x * v), a = Math.min(at(22.9), at(EX)), b = Math.max(at(22.9), at(EX)), outerR = b === Math.max(at(EX), at(EX) - 1)
    const lo = T, rim0 = hi ? 0.1 : 0 // the roofs end at the parapets' sheets
    rect(brick, f, a, b, lo, Z3); mould(stone, f, a, b, Z3, Z4 - 0.18, 0.2); mould(stone, f, a, b, Z4 - 0.18, Z4, 0.36)
    band(f, a, b, Z3, Z4); parapet(f, a, b, 0.92, y < 0)
    if (hi && y < 0) { const c = (a + b) / 2; strip(stone, f, arc(c, 12.75, 0.82, 0, 2 * Math.PI, 16).slice(0, 16), arc(c, 12.75, 0.98, 0, 2 * Math.PI, 16).slice(0, 16), 0, 0.07, true); const d: P2[] = [[c, 12.4], [c + 0.35, 12.75], [c, 13.1], [c - 0.35, 12.75]]; poly(stone, f, d, 0.07); rim(stone, f, d, 0, 0.07) }
    if (hi && y > 0) courses(f, outerR ? b - 2.1 : a, outerR ? b : a + 2.1, !outerR, outerR, false)
    if (y < 0) { const s0 = outerR ? b - 2.1 : a, s1 = outerR ? b : a + 2.1; courses(f, s0, s1, !outerR, outerR, false); bar(brick, f, outerR ? b - 0.95 : a, outerR ? b : a + 0.95, Q + 0.42, Z1, 0, 0.13, 'bt'); bar(brick, f, outerR ? b - 0.95 : a, outerR ? b : a + 0.95, Z2, Z3, 0, 0.13, 'bt') }
    // inner side, over the wing roof
    const g = sq(x > 0 ? 2 : 0, x > 0 ? -22.9 : -22.9), s = (v: number) => (x > 0 ? -v : v), c0 = Math.min(s(y * 5.2), s(y * W)), c1 = Math.max(s(y * 5.2), s(y * W))
    rect(brick, g, c0, c1, Z2, Z3); band(g, c0, c1, Z3, Z4, false, false); mould(stone, g, c0, c1, Z3, Z4 - 0.18, 0.2, false, false); mould(stone, g, c0, c1, Z4 - 0.18, Z4, 0.36, false, false); parapet(g, c0, c1, 0.92, false, y < 0)
    rect(zinc, (p, t, d) => [p, t, ZP - 0.22 + d], Math.min(x * (22.9 + rim0), x * (EX - rim0)), Math.max(x * (22.9 + rim0), x * (EX - rim0)), Math.min(y * 5.2, y * (W - rim0)), Math.max(y * 5.2, y * (W - rim0)))
    // blocks at the middle: x 5.6..11.05, y 5.5..11.6
    const m = sq(x > 0 ? 0 : 2, W), t = (v: number) => (x > 0 ? v : -v), d0 = Math.min(t(y * 5.2), t(y * EY)), d1 = Math.max(t(y * 5.2), t(y * EY))
    rect(brick, m, d0, d1, Z2 - 0.3, Z3); band(m, d0, d1, Z3, Z4, false, false); mould(stone, m, d0, d1, Z3, Z4 - 0.18, 0.2, false, false); mould(stone, m, d0, d1, Z4 - 0.18, Z4, 0.36, false, false); parapet(m, d0, d1, 0.92, false, y < 0)
    rect(zinc, (p, q, d) => [p, q, ZP - 0.22 + d], Math.min(x * 5.2, x * (W - rim0)), Math.max(x * 5.2, x * (W - rim0)), Math.min(y * 5.2, y * (EY - rim0)), Math.max(y * 5.2, y * (EY - rim0)))
    if (hi) for (const [cx, cy] of [[25.6, 8], [8.2, 8]]) box(stone, x * cx - 0.5, x * cx + 0.5, y * cy - 0.5, y * cy + 0.5, ZP - 0.22, ZP + 0.35)
  }

  // ================ the wings between: arches, a lean-to roof and a ribbon of glass under the vault
  for (const y of [-1, 1]) for (const x of [-1, 1]) {
    const k = y < 0 ? 3 : 1, f = sq(k, EY), at = (v: number) => (k === 3 ? x * v : -x * v), S0 = Math.min(at(W), at(26.4)), S1 = Math.max(at(W), at(26.4)), low = x * (k === 3 ? 1 : -1) > 0
    if (y < 0) {
      const hs = [12.85, 17.05, 21.3].map((v, i) => lowArch(at(v), i === 2 ? Q : Q + 0.42)).sort((p, q) => p.a - q.a)
      pierced(brick, f, S0, S1, T, Z1, hs, NL)
      for (const h of hs) { pane(brick, f, h, 0.45, win, 0, NL); glazing(f, h, -0.45, h.t0 === Q, true); ring(f, (h.a + h.b) / 2, ZI, AR / 2, 0.42) }
      for (const [u, v] of [[14.62, 15.28], [18.85, 19.5], [23.0, 23.6], [25.6, 26.4]]) { const a = Math.min(at(u), at(v)), b = Math.max(at(u), at(v)); bar(brick, f, a, b, Q + 0.42, Z1, 0, 0.13, 'bt') }
      impost(f, S0, S1, hs, () => 0.13)
      if (hi) { const c = at(24.6); strip(stone, f, arc(c, 9, 0.36, 0, 2 * Math.PI, 12).slice(0, 12), arc(c, 9, 0.52, 0, 2 * Math.PI, 12).slice(0, 12), 0, 0.08, true) }
      const door = hs.find((h) => h.t0 === Q)!; for (const [a, b] of [[S0, door.a], [door.b, S1]]) bar(dark, f, a - (a === S0 && !low ? 0.2 : 0), b + (b === S1 && low ? 0.2 : 0), T, Q + 0.42, 0, 0.2, 'b')
      band(f, S0, S1, Z1, Z2, !low, low)
      for (const [z0, z1, e] of [[Z1, Z1 + 0.16, 0.24], [Z1 + 0.16, Z2 - 0.24, 0.16], [Z2 - 0.24, Z2, 0.34]]) mould(stone, f, S0, S1, z0, z1, e, !low, low)
      for (const [z0, z1, e] of hi ? [[Z1, Z1 + 0.16, 0.24], [Z1 + 0.16, Z2 - 0.24, 0.16], [Z2 - 0.24, Z2, 0.34]] : [[Z1, Z2, 0.25]]) rect(stone, (q, t, d) => X(-q, -EY + d, t), x > 0 ? -26.4 - e : 26.4, x > 0 ? -26.4 : 26.4 + e, z0, z1) // the back of the cornice where it runs past the end
      rect(brick, sq(x > 0 ? 0 : 2, 26.4), x > 0 ? -EY : W, x > 0 ? -W : EY, T, Z2); bar(dark, sq(x > 0 ? 0 : 2, 26.4), x > 0 ? -EY - 0.2 : W, x > 0 ? -W : EY + 0.2, T, Q + 0.42, 0, 0.2, 'lrb')
    }
    else { const a = Math.min(at(23.3), at(26.4)), b = Math.max(at(23.3), at(26.4)), e = sq(x > 0 ? 0 : 2, 26.4), [c, d] = x > 0 ? [W, EY] : [-EY, -W]; rect(brick, f, a, b, T, Z2); rect(brick, e, c, d, T, Z2); if (hi) bar(stone, f, a, b, Z1, Z2, 0, 0.2, 'lr') }
    // roofs: gutter, eaves strip, lean-to
    const g = (u: number, v: number, z: number): V3 => X(x * u, y * v, z), four = (a: V3, b: V3, c: V3, d: V3, p = zinc) => (x * y < 0 ? quad(p, a, b, c, d) : quad(p, d, c, b, a)), far = 26.75
    four(g(W, EY + 0.45, Z2), g(far, EY + 0.45, Z2), g(far, EY + 0.45, Z2 + 0.22), g(W, EY + 0.45, Z2 + 0.22)); four(g(W, EY + 0.45, Z2 + 0.22), g(far, EY + 0.45, Z2 + 0.22), g(far, W, Z2 + 0.45), g(W, W, Z2 + 0.45)); four(g(far, EY + 0.45, Z2), g(far, W, Z2), g(far, W, Z2 + 0.45), g(far, EY + 0.45, Z2 + 0.22))
    four(g(W, EY + 0.45, Z2), g(W, W, Z2), g(far, W, Z2), g(far, EY + 0.45, Z2))
    four(g(W, W, Z2), g(W, EY + 0.45, Z2), g(W, EY + 0.45, Z2 + 0.22), g(W, W, Z2 + 0.45)) // the gutter's inner end, past the middle block
    four(g(W, W, Z2 + 0.45), g(22.9, W, Z2 + 0.45), g(22.9, W, Z2 + 0.85), g(W, W, Z2 + 0.85)); four(g(W, W, Z2 + 0.85), g(22.9, W, Z2 + 0.85), g(22.9, 5.25, 13.156), g(W, 5.25, 13.156))
    if (hi && y < 0) for (let u = 11.7; u < 22.8; u += 0.75) { const e = 0.04, h = 0.09; four(g(u - e, W, Z2 + 0.85), g(u, W, Z2 + 0.85 + h), g(u, 5.25, 13.156 + h), g(u - e, 5.25, 13.156)); four(g(u, W, Z2 + 0.85 + h), g(u + e, W, Z2 + 0.85), g(u + e, 5.25, 13.156), g(u, 5.25, 13.156 + h)) }
    const r = sq(k, 5.45), a = Math.min(at(W), at(22.9)), b = Math.max(at(W), at(22.9))
    rect(win, r, a, b, 13.05, Z4, -0.15); quad(zinc, r(a, Z4, -0.15), r(b, Z4, -0.15), r(b, Z4, 0), r(a, Z4, 0))
    if (hi) { bar(dark, r, a, b, 13.05, 13.2, -0.15, 0, 'lrb'); for (let i = 1; i < 10; i++) { const s = a + ((b - a) * i) / 10; bar(dark, r, s - (i % 3 ? 0.04 : 0.1), s + (i % 3 ? 0.04 : 0.1), 13.2, Z4, -0.15, -0.05, 'bt') } }
  }

  // ================ two barrel roofs of the same size, crossing
  {
    const R = 5.45, zc = 15.38, n = hi ? 14 : 8, prof: P2[] = [[R, Z4], ...arc(0, zc, R, 0, Math.PI, n), [-R, Z4]]
    for (const along of [true, false]) for (const s of [-1, 1]) {
      const end = along ? EX - 1 : EY - 1, P = (l: number, w: number, z: number): V3 => (along ? X(s * l, w * s, z) : X(-w * s, s * l, z))
      for (let i = 0; i + 1 < prof.length; i++) { const [w0, z0] = prof[i], [w1, z1] = prof[i + 1]; quad(zinc, P(end, w1, z1), P(end, w0, z0), P(Math.abs(w0), w0, z0), P(Math.abs(w1), w1, z1)) }
      if (hi) for (let l = along ? 1.6 : 1.5; l < end - 0.2; l += 1.9) for (let i = 0; i + 1 < prof.length; i++) { // standing seams
        const [w0, z0] = prof[i], [w1, z1] = prof[i + 1]; if (Math.max(Math.abs(w0), Math.abs(w1)) > l - 0.1 || Math.max(z0, z1) > 20.75) continue
        const up = ([w, z]: P2, h: number): P2 => { const q = Math.max(0, z - zc), m = Math.hypot(w, q) || 1; return [w + (w / m) * h, z + (q / m) * h] }, a = up([w0, z0], 0.08), b = up([w1, z1], 0.08), e = 0.04
        quad(zinc, P(l, ...b), P(l, ...a), P(l - e, w0, z0), P(l - e, w1, z1)); quad(zinc, P(l + e, w1, z1), P(l + e, w0, z0), P(l, ...a), P(l, ...b))
      }
      // the raised ridge
      const h0 = 20.6, h1 = 21.95, q = 1, e = along ? 27.7 : 10.9, b = (l: number, w: number, z: number) => P(l, w, z)
      quad(zinc, b(q, q, h1), b(q, -q, h1), b(e, -q, h1), b(e, q, h1)); quad(zinc, b(q, -q, h0), b(e, -q, h0), b(e, -q, h1), b(q, -q, h1)); quad(zinc, b(e, q, h0), b(q, q, h0), b(q, q, h1), b(e, q, h1)); quad(zinc, b(e, -q, h0), b(e, q, h0), b(e, q, h1), b(e, -q, h1))
      { // finial
        const c = along ? EX - 0.35 : EY - 0.35, m = hi ? 8 : 4, pr: P2[] = hi ? [[1.0, 20.5], [0.98, 21.4], [0.42, 21.85], [0.36, 22.3], [0.46, 22.38], [0.46, 22.5], [0.22, 22.6], [0.32, 22.85], [0.16, 23.08], [0.27, 23.25], [0.27, 23.42], [0.12, 23.62], [0.04, 23.7], [0.03, 24.9]] : [[1.0, 20.5], [0.98, 21.4], [0.4, 21.9], [0.26, 23.5], [0.03, 24.9]]
        const at = (q: number, z: number, i: number): V3 => { const e = ((i + 0.5) * 2 * Math.PI) / m, sq4 = z < 22.55 ? 1 : 0; let dx = Math.cos(e), dy = Math.sin(e); if (sq4 && m === 8) { const g = Math.max(Math.abs(dx), Math.abs(dy)); dx /= g; dy /= g } else if (m === 4) { dx *= Math.SQRT2; dy *= Math.SQRT2 } const o = P(c, 0, z); return [o[0] + q * dx, o[1] + q * dy, z] }
        for (let j = 0; j + 1 < pr.length; j++) for (let i = 0; i < m; i++) quad(zinc, at(...pr[j], i), at(...pr[j], i + 1), at(...pr[j + 1], i + 1), at(...pr[j + 1], i))
        zinc.cap(Array.from({ length: m }, (_, i) => at(...pr[pr.length - 1], i)), true)
        zinc.cap(Array.from({ length: m }, (_, i) => at(...pr[0], i)), false)
      }
    }
    quad(zinc, X(-1, -1, 21.95), X(1, -1, 21.95), X(1, 1, 21.95), X(-1, 1, 21.95))
  }

  // ================ the annexe: two printed glass screens at its ends, a flat roof
  {
    const x1 = 24.7, y0 = EY, y1 = 23.5, zt = 13.25, zr = 13.05
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const skin = (f: Surf, s0: number, s1: number, z0: number, door?: P2) => {
      const holes: Hole[] = door ? [{ a: door[0], b: door[1], t0: z0, t1: 8 }] : []
      pierced(win, f, s0, s1, z0, zt, holes, 2)
      for (const h of holes) { pane(dark, f, h, 0.7, win); bar(dark, f, h.a - 0.12, h.a, z0, 8.12, 0, 0.12, 'b'); bar(dark, f, h.b, h.b + 0.12, z0, 8.12, 0, 0.12, 'b'); bar(dark, f, h.a, h.b, 8, 8.12, 0, 0.12, 'lr'); bar(dark, f, h.a, h.b, 6.6, 8, -0.7, -0.3, 'lrt') }
      // tree trunks printed on the glass
      const long = !door, n = Math.round((s1 - s0) / (long ? (hi ? 1.5 : 2.4) : hi ? 0.44 : 1.9)), m = hi && !long ? 2 : 1
      for (let i = 0; i < n; i++) {
        let s = s0 + ((i + 0.5) * (s1 - s0)) / n; const w = (hi && !long ? 0.08 : hi ? 0.26 : 0.36) + rnd() * 0.08; const top = zt - 0.35 - (hi ? rnd() * 1.6 : 0.4), inDoor = door && s > door[0] - 0.4 && s < door[1] + 0.4, b = inDoor ? 8.2 : z0 + 0.02
        // clear of the mullions: a trunk edge on a mullion's side would flicker
        const step = (s1 - s0) / Math.round((s1 - s0) / 1.95), near = s0 + step * Math.round((s - s0) / step), side = s >= near && near < s1 - 0.1 || near < s0 + 0.1 ? 1 : -1, clear = (q: number) => side * Math.max(side * (q - near), w + 0.12) + near
        if (hi) s = clear(s)
        for (let j = 0; j < m; j++) { const z = b + ((top - b) * j) / m, y = b + ((top - b) * (j + 1)) / m, e = hi ? clear(s + (rnd() - 0.5) * 0.3) : s, g = 0.07; const q = [f(s - w, z, g), f(s + w, z, g), f(e + w, y, g), f(e - w, y, g)] as const; quad(zinc, ...q); quad(zinc, f(s - w, z, 0), q[0], q[3], f(e - w, y, 0)); quad(zinc, q[1], f(s + w, z, 0), f(e + w, y, 0), q[2])
          if (hi && j === m - 1) quad(zinc, q[3], q[2], f(e + w, y, 0), f(e - w, y, 0)); if (hi && long && !j) quad(zinc, f(s - w, z, 0), f(s + w, z, 0), q[1], q[0]); s = e }
      }
      if (hi) { const c = Math.round((s1 - s0) / 1.95); for (let i = 1; i < c; i++) { const s = s0 + ((s1 - s0) * i) / c; if (door && s > door[0] - 0.2 && s < door[1] + 0.2) bar(dark, f, s - 0.04, s + 0.04, 8.2, zt, 0, 0.14, 'bt'); else bar(dark, f, s - 0.04, s + 0.04, z0, zt, 0, 0.14, long ? 't' : 'bt') } }
      for (const [a, b] of door ? [[s0, door[0] - 0.12], [door[1] + 0.12, s1]] : [[s0, s1]]) if (hi) bar(dark, f, a, b, 7.96, 8.04, 0, 0.13, 'lr')
      bar(dark, f, s0, s1, zt - 0.12, zt, 0, 0.14, '')
    }
    skin((s, t, d) => X(x1 + d, s, t), 12.6, y1, T, [18.6, 21.3]); skin((s, t, d) => X(-x1 - d, -s, t), -y1, -12.6, T, [-21.3, -18.6]); skin((s, t, d) => X(-s, y1 + d, t), -x1, x1, T)
    box(dark, -x1, x1, y1 - 1, y1, 0, T, 'ewstb')
    for (const s of [-1, 1]) { const f: Surf = (q, t, d) => X(s * (x1 - 1.4 + d), s * q, t), g: Surf = (q, t, d) => X(q, 12.6 - d, t); rect(dark, f, s > 0 ? W : -12.6, s > 0 ? 12.6 : -W, T, zr); rect(dark, g, s > 0 ? x1 - 1.4 : -x1, s > 0 ? x1 : -x1 + 1.4, T, zr)
      rect(zinc, (q, t, d) => X(q, W - d, t), s > 0 ? W : -22.9, s > 0 ? 22.9 : -W, Z2 + 0.85, zr) } // its edge over the lean-to roof
    const top: Surf = (s, t, d) => X(s, t, zr + d)
    rect(zinc, top, -x1 + 0.35, x1 - 0.35, 12.6, y1 - 0.35, 0); rect(zinc, top, -x1 + 1.4, x1 - 1.4, W, 12.6, 0)
    // rim of the roof
    for (const [a, b, c, d] of [[-x1, x1, y1 - 0.35, y1], [-x1, -x1 + 0.35, 12.6, y1 - 0.35], [x1 - 0.35, x1, 12.6, y1 - 0.35]]) { rect(dark, top, a, b, c, d, zt - zr) } quad(dark, X(-x1 + 0.35, y1 - 0.35, zr), X(x1 - 0.35, y1 - 0.35, zr), X(x1 - 0.35, y1 - 0.35, zt), X(-x1 + 0.35, y1 - 0.35, zt)); for (const s of [-1, 1]) { const f = sq(s > 0 ? 2 : 0, -x1 + 0.35); rect(dark, f, s > 0 ? -y1 + 0.35 : 12.6, s > 0 ? -12.6 : y1 - 0.35, zr, zt) }
    for (const s of [-1, 1]) quad(dark, X(s * (x1 - 0.35 * (s > 0 ? 1 : 0)), 12.6, zr), X(s * (x1 - 0.35 * (s > 0 ? 0 : 1)), 12.6, zr), X(s * (x1 - 0.35 * (s > 0 ? 0 : 1)), 12.6, zt), X(s * (x1 - 0.35 * (s > 0 ? 1 : 0)), 12.6, zt))
    box(stone, -6.5, 6.5, y0 - 0.1, 20.5, zr - 0.1, zr + 0.12)
    if (hi) for (const x of [-17.6, 17.6]) { box(zinc, x - 0.8, x + 0.8, 15.6, 17.2, zr, zr + 0.55); box(zinc, x - (x > 0 ? 5 : 3), x + (x > 0 ? 3 : 5), 12.7, 13.4, zr, zr + 0.6) }
  }

  // ================ the terrace
  const ell = (cx: number, a: number, b: number, t0: number, t1: number, n: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const t = ((t0 + ((t1 - t0) * i) / n) * Math.PI) / 180; return [cx + a * Math.cos(t), b * Math.sin(t)] })
  const SX = 5.8, SY = -20.55, HX = 41.3, m1 = hi ? 12 : 6
  const back = ell(HX, hi ? 5.05 : 4.8, hi ? 8.95 : 8.7, 99, 261, m1) // the entrance hall's rear wall, from north to south
  const bast = ell(-37.8, 7, 6.5, 90, 270, m1), WX = -38.8
  const line: P2[] = [[WX, -21.9], [-SX, -21.9], [-SX, SY], [SX, SY], [SX, -21.9], [40.7, -21.9], [40.7, back[back.length - 1][1]], ...[...back].reverse(), [40.7, back[0][1]], [40.7, 23.5], [24.7, 23.5], [24.7, EY], [-24.7, EY], [-24.7, 23.5], [WX, 23.5], [WX, 9.4], [-37.8, 9.4], ...bast, [-37.8, -9.4], [WX, -9.4]]
  const flat: Surf = (s, t, d) => X(s, t, d)
  // paving, without the ground under the hall
  { const cut = (q: P2[]) => poly(red, flat, q, T), south: P2[] = [[WX, -21.9], [-SX, -21.9], [-SX, SY], [SX, SY], [SX, -21.9], [40.7, -21.9], [40.7, -11], [WX, -11]]
    const k0 = line.findIndex((p) => p[0] === 40.7 && p[1] > -20), east: P2[] = [[EX - 0.5, -11], [40.7, -11], ...line.slice(k0, k0 + back.length + 3), [24.7, 23.5], [24.7, 11], [EX - 0.5, 11]]
    const west: P2[] = [[-EX + 0.5, 11], [-24.7, 11], [-24.7, 23.5], [WX, 23.5], [WX, 9.4], [-37.8, 9.4], ...bast, [-37.8, -9.4], [WX, -9.4], [WX, -11], [-EX + 0.5, -11]]
    cut(south); cut(east); cut(west); for (const x of [-24.7, 23.3]) rect(red, flat, x, x + 1.4, 11, 12.6, T) }
  /** A terrace wall from a to b (outside on the right hand), with coping, railing and trellis panels centred at `tr`. */
  const terraceWall = (a: P2, b: P2, rail = true, tr: number[] = [], z = T) => {
    const f = wall(a, b), l = len2(a, b)
    rect(red, f, 0, l, 0, z - 0.3); if (hi) bar(dark, f, 0, l, z - 0.3, z + 0.1, 0, 0.12, '', 'k'); else rect(dark, f, 0, l, z - 0.3, z)
    if (hi) rect(dark, wall(b, a), 0, l, z, z + 0.1, 0.25)
    if (hi) quad(dark, f(0, z + 0.1, 0), f(l, z + 0.1, 0), f(l, z + 0.1, -0.25), f(0, z + 0.1, -0.25))
    for (const c of tr) { const w = 1.17, z0 = 0.95, z1 = 3.05, k = 0.3
      if (!hi) { const o: P2[] = [[c - w, z0], [c + w, z0], [c + w, z1], [c - w, z1]], i: P2[] = [[c - w + 0.22, z0 + 0.22], [c + w - 0.22, z0 + 0.22], [c + w - 0.22, z1 - 0.22], [c - w + 0.22, z1 - 0.22]]; for (let j = 0; j < 4; j++) { const e = (j + 1) % 4; quad(zinc, f(...o[j], 0.07), f(...o[e], 0.07), f(...i[e], 0.07), f(...i[j], 0.07)) } continue }
      const t = 0.07, D = 0.08, fr = (q: number, v0: number, v1: number): P2[] => [[c - q, v0], [c + q, v0], [c + q, v1], [c - q, v1]]; strip(zinc, f, fr(w - t, z0 + t, z1 - t), fr(w, z0, z1), 0, D, true); strip(zinc, f, fr(w - k, z0 + k, z1 - k), fr(w - k + t, z0 + k - t, z1 - k + t), 0, D, true)
      for (let j = 0; j < 2; j++) { const s = c - w + k + 0.2 + j * (2 * w - 2 * k - 0.7); rib(zinc, f, [s, z0], [s + 0.3, z0 + k], 0.06, 0, D - 0.005); rib(zinc, f, [s + 0.3, z1 - k], [s, z1], 0.1, 0, D - 0.005); const v = z0 + k + 0.1 + j * (z1 - z0 - 2 * k - 0.5); rib(zinc, f, [c - w, v], [c - w + k, v + 0.3], 0.1, 0, D - 0.005); rib(zinc, f, [c + w, v], [c + w - k, v + 0.3], 0.1, 0, D - 0.005) } }
    if (rail && hi) { const n = Math.max(1, Math.round(l / 2.8)), post = (s: number) => bar(dark, f, s - 0.04, s + 0.04, z + 0.1, z + 1.1, -0.16, -0.08, 'bt', 'k'); for (let i = 0; i <= n; i++) post(Math.min(l - (l > 5 ? 0.3 : 0.04), Math.max(l > 5 ? 0.3 : 0.04, (l * i) / n))); for (const v of [z + 1.1]) bar(dark, f, 0, l, v, v + 0.07, -0.16, -0.08, '', 'k') }
  }
  const six = Array.from({ length: 10 }, (_, i) => 1.7 + i * 3.2)
  terraceWall([WX, -21.9], [-SX - 0.9, -21.9], true, six.map((v) => 32.1 - v)); terraceWall([SX + 0.9, -21.9], [40.7, -21.9], true, six)
  terraceWall([40.7, -21.9], [40.7, -14.25], true, [2, 5.4]); terraceWall([40.7, 14.25], [40.7, 23.5], true, [2.2, 5.2, 8]); terraceWall([40.7, 23.5], [24.7, 23.5]); terraceWall([-24.7, 23.5], [WX, 23.5]); terraceWall([WX, 23.5], [WX, 9.4], true, [2.2, 5.6, 9]); terraceWall([WX, -9.4], [WX, -21.9], true, [3, 6.4, 9.8])
  for (let i = 0; i + 1 < bast.length; i++) terraceWall(bast[i], bast[i + 1])

  /** A flight of m steps from z0 down to z1; `at(q, v)` gives the point at q along the flight and v across. */
  const flight = (at: (q: number, v: number) => P2, z0: number, z1: number, m: number, flip = false) => { const Qd = (a: V3, b: V3, c: V3, d: V3) => (flip ? quad(dark, d, c, b, a) : quad(dark, a, b, c, d)), h = (z0 - z1) / m
    for (let i = 0; i < m; i++) { const a = i / m, b = (i + 1) / m, z = z0 - h * i; Qd([...at(a, 1), z], [...at(a, 0), z], [...at(b, 0), z], [...at(b, 1), z]); Qd([...at(b, 1), z], [...at(b, 0), z], [...at(b, 0), i === m - 1 ? 0 : z - h], [...at(b, 1), i === m - 1 ? 0 : z - h]) } }
  // to the garden
  flight((q, v) => [-SX + 2 * SX * v, SY - q * 4.75], T, 0.72, hi ? 17 : 6)
  for (const s of [-1, 1]) { const a = s > 0 ? SX : -SX - 0.9, b = a + 0.9; for (const [y0, y1, z] of hi ? [[-22.9, -20.5, T], [-24.1, -22.9, 2.75], [-25.35, -24.1, 1.8]] : [[-23.4, -20.5, T], [-25.35, -23.4, 2]]) { const u = z === T ? T + 0.12 : z; box(red, a, b, y0, y1, 0, u - 0.2, 'bt'); box(dark, a - 0.08, b + 0.08, y0 - 0.08, y1, u - 0.2, u, '') } }

  // platforms before the doors, two steps up
  const platform = (x0: number, x1: number, y0: number, y1: number, sides: string) => {
    box(dark, x0, x1, y0, y1, T, Q, 'bt'); rect(zinc, (s, t, d) => [s, t, Q + d], x0, x1, y0, y1)
    if (hi) for (const c of sides) { const e = 0.36, h = T + 0.27; if (c === 's') box(dark, x0, x1, y0 - e, y0, T, h, 'bn'); if (c === 'e') box(dark, x1, x1 + e, y0, y1, T, h, 'bw'); if (c === 'w') box(dark, x0 - e, x0, y0, y1, T, h, 'be'); if (c === 'n') box(dark, x0, x1, y1, y1 + e, T, h, 'bs') }
  }
  platform(-10, 10, -14.5, -EY, 's'); platform(EX, 35.6, -6.2, 6.3, 'sn'); platform(-35.7, -EX, -6.6, 6.8, 'sn'); for (const x of [-1, 1]) platform(Math.min(x * 19.9, x * 22.7), Math.max(x * 19.9, x * 22.7), -13.6, -EY, 's')

  // ================ the sunken entrance under its oval glass roof
  {
    const full = (a: number, b: number, n: number) => ell(HX, a, b, 0, 360, n).slice(0, n), n = hi ? 28 : 12, zr = 4.45, zt = 4.95, tilt = (x: number) => (HX - x) * 0.03
    const o = full(5.2, 9.1, n), i = full(4.35, 8.2, n)
    for (let j = 0; j < n; j++) { const e = (j + 1) % n, A = (p: P2, z: number): V3 => X(p[0], p[1], z + tilt(p[0])); quad(dark, A(o[j], zt), A(o[e], zt), A(i[e], zt), A(i[j], zt)); quad(dark, A(o[j], zr), A(o[e], zr), A(o[e], zt), A(o[j], zt)); quad(dark, A(i[e], zr), A(i[j], zr), A(i[j], zt), A(i[e], zt)); quad(dark, A(o[e], zr), A(o[j], zr), A(i[j], zr), A(i[e], zr)); win.tri(A(i[j], zr + 0.2), A(i[e], zr + 0.2), X(HX, 0, zr + 0.2)); win.tri(A(i[e], zr + 0.13), A(i[j], zr + 0.13), X(HX, 0, zr + 0.13)) }
    for (const y of hi ? [-5.2, -2.6, 0, 2.6, 5.2] : [-3, 0, 3]) { const h = 4.35 * Math.sqrt(1 - (y / 8.2) ** 2); box(dark, HX - h, HX + h, y - 0.09, y + 0.09, zr - 0.02, zr + 0.36, 'ew') }
    // rear wall down to the terrace, and the glass front
    for (let j = 0; j + 1 < back.length; j++) { const [a, b] = [back[j + 1], back[j]]; quad(dark, X(...b, T), X(...a, T), X(...a, zr + tilt(a[0]) + 0.02), X(...b, zr + tilt(b[0]) + 0.02)) }
    const f: Surf = (s, t, d) => X(43 + d, s, t), w = 8.25; rect(win, f, -w, w, 0, 4.5)
    for (let j = 0; j <= 10; j++) { if (!hi && j % 2) continue; const s = -w + (2 * w * j) / 10; bar(dark, f, s - 0.06, s + 0.06, 0, 4.5, 0, 0.1, 'bt') }
    bar(dark, f, -w, w, 2.6, 2.74, 0, 0.09, 'lr'); bar(dark, f, -w, w, 3.75, 3.87, 0, 0.09, 'lr'); if (hi) for (const s of [-2.26, 2.26]) { bar(dark, f, s - 1.3, s + 1.3, 2.4, 2.6, 0, 0.16); bar(dark, f, s - 0.05, s + 0.05, 0, 2.4, 0, 0.11, 'bt') }
    // curved side walls, their coping sweeping down to the forecourt, and the stairs outside them
    for (const s of [-1, 1]) {
      const m = hi ? 8 : 3, t = Array.from({ length: m + 1 }, (_, j) => j / m), O = (q: number): P2 => [40.4 + 6 * q, s * (9.1 - 1.55 * q * q)], I = (q: number): P2 => [40.4 + 5.75 * q, s * (8.25 - 1.45 * q * q)], Z = (q: number) => 4.95 - 3.65 * q ** 1.25, F = (p: Part, a: V3, b: V3, c: V3, d: V3) => (s > 0 ? quad(p, a, b, c, d) : quad(p, d, c, b, a))
      for (let j = 0; j < m; j++) { const [a, b] = [t[j], t[j + 1]]
        F(red, [...O(b), 0], [...O(a), 0], [...O(a), Z(a) - 0.3], [...O(b), Z(b) - 0.3]); F(dark, [...I(a), 0], [...I(b), 0], [...I(b), Z(b)], [...I(a), Z(a)]); F(dark, [...I(a), Z(a)], [...I(b), Z(b)], [...O(b), Z(b)], [...O(a), Z(a)])
        const G = (q: number): P2 => { const p = O(q); return [p[0], p[1] + s * 0.1] }; F(dark, [...G(b), Z(b) - 0.3], [...G(a), Z(a) - 0.3], [...G(a), Z(a)], [...G(b), Z(b)]); F(dark, [...O(a), Z(a)], [...O(b), Z(b)], [...G(b), Z(b)], [...G(a), Z(a)]); F(dark, [...O(b), Z(b) - 0.3], [...O(a), Z(a) - 0.3], [...G(a), Z(a) - 0.3], [...G(b), Z(b) - 0.3]) }
      { const qs = [0.18, 0.27, 0.36, 0.4522], P = (q: number): P2 => [I(q)[0], I(q)[1] + s * 0.3], top = (q: number) => zr + tilt(I(q)[0]) + 0.02; for (let j = 0; j < 3; j++) { const [a, b] = [qs[j], qs[j + 1]]; F(win, [...P(b), Math.min(top(b), Z(b) - 0.02)], [...P(a), Math.min(top(a), Z(a) - 0.02)], [...P(a), top(a)], [...P(b), top(b)]) } } // glass between the coping and the roof
      { const g: P2 = [O(0)[0], O(0)[1] + s * 0.1]; F(dark, [...g, Z(0) - 0.3], [...O(0), Z(0) - 0.3], [...O(0), Z(0)], [...g, Z(0)]) }
      F(dark, [...O(0), T - 0.1], [...I(0), T - 0.1], [...I(0), Z(0)], [...O(0), Z(0)])
      F(red, [...I(1), 0], [...O(1), 0], [...O(1), Z(1)], [...I(1), Z(1)])
      flight((q, v) => [40.7 + 5.3 * q, s * ((9.1 - 1.55 * ((5.3 * q + 0.25) / 6) ** 2) * (1 - v) + v * (13.4 + 0.9 * q) - (1 - v) * 0.05)], T, 0.45, hi ? 19 : 6, s < 0)
      for (const [x0, x1, z, k] of hi ? [[40.5, 42.5, 3.85, 0], [42.5, 44.5, 2.7, 0.35], [44.5, 46.2, 1.4, 0.7]] : [[40.5, 43.2, 3.85, 0.1], [43.2, 46.2, 2.75, 0.5]]) { const a = s * (13 + k), b = s * (14.25 + k); box(red, x0, x1, Math.min(a, b), Math.max(a, b), 0, z - 0.2, 'bt'); box(dark, x0, x1 + 0.08, Math.min(a, b) - 0.08, Math.max(a, b) + 0.08, z - 0.2, z, '') }
      if (hi) { const G = (q: number): V3 => X(40.7 + 5.3 * q, s * 12.75, T + (0.45 - T) * q); for (let j = 0; j <= 3; j++) { const p = G(j / 3 * 0.97 + 0.01); box(dark, p[0] - 0.04, p[0] + 0.04, p[1] - 0.04, p[1] + 0.04, p[2] - 0.15, p[2] + 0.98, 'bt') } const a = G(0), b = G(1), r = 0.045, c = (p: V3, y: number, z: number): V3 => [p[0], p[1] + y * r, p[2] + 0.98 + z * r]; for (const [y0, z0, y1, z1] of [[1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1], [-1, -1, 1, -1]]) quad(dark, c(b, y0, z0), c(a, y0, z0), c(a, y1, z1), c(b, y1, z1)) }
    }
  }
  // ================ the curved stairs at the garden's south-west side
  for (const s of [-1, 1]) {
    const p = (q: number, v: number): P2 => { const e = (90 + q * 54) * (Math.PI / 180), a = 7 + v * 2.8, b = 6.5 + v * 2.9; return [-37.8 + a * Math.cos(e), s * b * Math.sin(e)] }, m = hi ? 17 : 6, Z = (q: number) => T + (0.75 - T) * q, F = (P: Part, a: V3, b: V3, c: V3, d: V3) => (s < 0 ? quad(P, a, b, c, d) : quad(P, d, c, b, a))
    flight((q, v) => p(q, v ? (q > 0.999 ? 1 : 1.05) : -0.1), T - 0.08, 0.75, m, s > 0) // runs in under the bastion's edge
    rect(red, (q, t, d) => X(-37.8 - d, -q, t), s > 0 ? -9.4 : 6.4, s > 0 ? -6.4 : 9.4, 0, T); rect(red, (q, t, d) => X(-q, s * (9.4 + d), t), 37.8, 38.8, 0, T)
    const k = hi ? 8 : 4, w = 1.14; for (let i = 0; i < k; i++) { const [a, b] = [i / k, (i + 1) / k], z = hi ? 0.3 : 0.55
      F(red, [...p(b, w), 0], [...p(a, w), 0], [...p(a, w), Z(a) + z], [...p(b, w), Z(b) + z]); F(dark, [...p(b, w), Z(b) + z], [...p(a, w), Z(a) + z], [...p(a, 1), Z(a) + z], [...p(b, 1), Z(b) + z]); F(red, [...p(a, 1), 0], [...p(b, 1), 0], [...p(b, 1), Z(b) + z], [...p(a, 1), Z(a) + z]) }
    F(red, [...p(1, 1), 0], [...p(1, w), 0], [...p(1, w), Z(1) + (hi ? 0.3 : 0.55)], [...p(1, 1), Z(1) + (hi ? 0.3 : 0.55)]); F(red, [...p(0, w), 0], [...p(0, 1), 0], [...p(0, 1), Z(0) + (hi ? 0.3 : 0.55)], [...p(0, w), Z(0) + (hi ? 0.3 : 0.55)])
  }
  if (hi) for (const x of [-1, 1]) for (const y of [-1, 1]) { const [a, b] = [x * 27.4, y * 8.3]; box(zinc, a - 0.05, a + 0.05, b - 0.05, b + 0.05, ZP - 0.22, 20.4) }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: brick, material: finish('flora-brick', 0xc3ad89) }, { part: stone, material: finish('flora-stone', 0xb5a78c) }, { part: zinc, material: finish('flora-zinc', 0x98a3a9) },
    { part: red, material: finish('flora-red-brick', 0x96705f) }, { part: dark, material: finish('flora-dark', 0x4c4d50) }, { part: win, material: { ...PALETTE.window, color: 0x5f7d95 } },
  ]
  return parts
}

for (const hi of [false, true]) {
  const parts = build(hi), title = 'Flora, Köln'
  const tris = parts.reduce((n, { part }) => n + part.triangles, 0), bytes = writeGlb(title, parts).length
  if (process.env.OPEN) console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')); else closeUp(parts, roomFor(tris, hi ? 38000 : 6300, bytes, hi ? 1.485e6 : 249e3))
  const out = writeGlb(title, parts), n = parts.reduce((n, { part }) => n + part.triangles, 0)
  await Bun.write(`${import.meta.dir}/../models/${ID}${hi ? '.detail' : ''}.glb`, out)
  console.log(`${hi ? 'detail' : 'low'}: ${tris} triangles, ${n} closed, ${(out.length / 1000).toFixed(0)} KB`)
}
