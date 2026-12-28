/**
 * Bayenturm, Köln: the southern river tower of the medieval city wall, with
 * the short stub of the wall that still leads from it to the street. Built
 * about 1220, its eight-sided top about 1325; rebuilt by Josef Stübben in
 * 1895-98 and again after the war, from 1987 on. OSM way/26230282.
 *
 * Model frame: +X to the Rhine (east-south-east), -Z north-north-east,
 * bearing 18.3; the anchor is the centre of the tower. y = 0 is 45.3 m above
 * sea level.
 *
 * Measured: plan and heights from the state surface model (Geobasis NRW, 0.5 m
 * grid, dl-de/zero-2-0), its orthophoto and the OSM outline; the openings,
 * mouldings, battlements, wing, stairs and gatehouse from five photos whose
 * cameras were solved together against those, about 10 cm on the tower and
 * 20-30 cm on the wing and stairs.
 * Estimated: depth of mouldings, frames and reveals, the inside of the
 * passage, the far side of the stump and of the stairs, the roof hatch, and
 * the windows on the two sides seen at a slant.
 * Invented: the exact place of each boulder and corner block (their size,
 * spacing and mix of stones follow the photos), and which windows glow at
 * night.
 * Simplified: the city's arms are a shield, three crowns and a rolled foot.
 * Left out: the brick yard wall beside the gatehouse, lamps, railings, signs
 * and the lightning conductor.
 *
 * Photos (Wikimedia Commons):
 *   Köln Bayenturm 503-h.jpg, Pedelecs, CC BY-SA 3.0 (from the north-west)
 *   Bayenturm Köln.JPG, HOWI - Horsch, Willy, CC BY 3.0 (from the south-west)
 *   Cologne Germany Bayenturm-01.jpg, CEphoto, Uwe Aranas, CC BY-SA 3.0 (from the Rhine)
 *   20230919 181138 Bayenturm.jpg, AchimStump, CC BY-SA 4.0 (street side)
 *   Bayenturm in Bayenthal.jpg, TeKappa, CC BY-SA 4.0 (from the east, 2026)
 *   Köln Rheinauhafen Bayenturm.jpg, Thomas Beez, CC BY-SA 4.0 (south side)
 *   Der Kölner Bayenturm - panoramio.jpg, giggel, CC BY 3.0 (west side)
 *   Ballonfahrt über Köln - Bayenturm-RS-4073.jpg, Raimond Spekking, CC BY-SA 3.0 (roof)
 *   Bayenturm-Köln-2024.jpg, Constantin Knapp, CC BY-SA 4.0 (night: the whole
 *     tower is floodlit in warm white)
 *
 * Six materials: brick, old brick (also bare mortar and timber), limestone,
 * basalt, window, slate (also metal and the roof glass).
 *
 *   bun generators/cologne-bayenturm.ts     writes both GLBs
 */
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'cologne-bayenturm'
type P2 = [number, number]

// ================ surfaces: s left to right seen from outside, t up, d out
type Surf = (s: number, t: number, d: number) => V3
/** Upright wall from a to b, seen from its right hand side; t = height. */
const wall = (a: P2, b: P2): Surf => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return (s, t, d) => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, t]
}
const len2 = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const T8 = Math.tan(Math.PI / 8)

/** The upper storeys: an eight-sided plan of four long and four short sides. */
const A = 6.1, L = 3.6
const OCT = Array.from({ length: 8 }, (_, i) => ({ a: (i * Math.PI) / 4, D: i % 2 ? (A + L) / Math.SQRT2 : A, H: i % 2 ? (A - L) / Math.SQRT2 : L }))
/** Side i, counter-clockwise from the one to the river; s runs from its middle. */
const side = (i: number): Surf => { const o = OCT[i], c = Math.cos(o.a), n = Math.sin(o.a); return (s, t, d) => [c * (o.D + d) - n * s, n * (o.D + d) + c * s, t] }
/** Half the length of side i at d outside the wall. */
const half = (i: number, d: number) => OCT[i].H + T8 * d
/** Side k of a square of half width a, counter-clockwise from the river; s from its middle. */
const sq = (k: number, a: number): Surf => { const c = Math.round(Math.cos((k * Math.PI) / 2)), n = Math.round(Math.sin((k * Math.PI) / 2)); return (s, t, d) => [c * (a + d) - n * s, n * (a + d) + c * s, t] }

// ================ the wing on the old city wall: u away from the tower to the street, v to the north
const UV = (u: number, v: number): P2 => [-6.69 - 0.8 * u - 0.6 * v, -5.96 - 0.6 * u + 0.8 * v]
const wingS = (v: number): Surf => (s, t, d) => [...UV(-s, v - d), t] // s = -u
const wingN = (v: number): Surf => (s, t, d) => [...UV(s, v + d), t] // s = u
const wingW = (u: number): Surf => (s, t, d) => [...UV(u + d, -s), t] // s = -v
const wingE = (u: number): Surf => (s, t, d) => [...UV(u - d, s), t] // s = v
const wingTop = (z: number): Surf => (s, t, d) => [...UV(-s, t), z + d] // s = -u, t = v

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
    for (let i = k; i + 1 < q.length; i++) p.tri(f(h.a, h.t1, d), f(q[i + 1][0], q[i + 1][1], d), f(q[i][0], q[i][1], d))
  }
}

function build(hi: boolean) {
  const brick = new Part(), old = new Part(), trim = new Part(), basalt = new Part(), win = new Part(), slate = new Part()
  const N = hi ? 8 : 4
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  /** The sides and the pane of an opening. */
  const pane = (p: Part, f: Surf, h: Hole, depth: number, back: Part | null, d = 0, n = N) => { const q = outline(h, n); rim(p, f, q, d - depth, d, true); if (back) poly(back, f, q, d - depth) }
  /** A stone frame round an opening, proud of the wall by e, its sides closed. */
  const frame = (p: Part, f: Surf, h: Hole, w: number, e = 0.08) => {
    const q = outline(h, N), o = grow(q, w)
    for (let i = 0; i < q.length; i++) { const j = (i + 1) % q.length; quad(p, f(...o[i], e), f(...o[j], e), f(...q[j], e), f(...q[i], e)) }
    rim(p, f, o, 0, e); rim(p, f, q, 0, e, true)
  }
  /** Mouldings and copings round the eight sides: a profile of [out, height], from the bottom up. */
  const course = (p: Part, prof: P2[]) => { for (let i = 0; i < 8; i++) { const f = side(i); for (let k = 0; k + 1 < prof.length; k++) { const [a, z0] = prof[k], [b, z1] = prof[k + 1]; quad(p, f(-half(i, a), z0, a), f(half(i, a), z0, a), f(half(i, b), z1, b), f(-half(i, b), z1, b)) } } }
  const squareCourse = (p: Part, prof: P2[]) => { for (let i = 0; i < 4; i++) { const f = sq(i, 0); for (let k = 0; k + 1 < prof.length; k++) { const [a, z0] = prof[k], [b, z1] = prof[k + 1]; quad(p, f(-a, z0, a), f(a, z0, a), f(b, z1, b), f(-b, z1, b)) } } }
  /** Rows of basalt boulders set in the masonry; `free` says where they may lie. */
  const rows = (f: Surf, s0: number, s1: number, t0: number, t1: number, free: (a: number, b: number, z0: number, z1: number) => boolean = () => true) => {
    const n = Math.round((t1 - t0) / (hi ? 0.55 : 1.1)), step = (t1 - t0) / n, h = step * (hi ? 0.66 : 0.55)
    for (let k = 0; k < n; k++) for (let s = s0 + rnd() * 0.25; s < s1 - 0.2; ) {
      const w = Math.min((hi ? 0.44 : 1.5) + rnd() * (hi ? 0.46 : 1), s1 - s), z = t0 + k * step + (step - h) / 2, j = hi ? (rnd() - 0.5) * 0.05 : 0
      if (z + h > 0.5 && free(s, s + w, z, z + h)) { // the lowest row lies in the ground
        if (!hi) bar(basalt, f, s, s + w, z, z + h, 0, 0.08, 'b')
        else { const c = h * 0.3, y = z + j, q: P2[] = [[s, y + h * 0.5], [s + c, y], [s + w - c * 0.6, y], [s + w, y + h * 0.45], [s + w - c, y + h], [s + c * 0.7, y + h]]; poly(basalt, f, q, 0.07); rim(basalt, f, q, 0, 0.07) }
      }
      s += w + (hi ? 0.16 : 0.45)
    }
  }

  // ================ the square tower: base with boulders, brick above, corners of dressed blocks
  const B = 6.25, S = 6.12, ZB = 5.5, ZC = 15.35
  const gate: Hole = { a: -1.75, b: 1.75, t0: 0, t1: 2.45, rise: 1.75 }
  type Low = { h: Hole; w: number }
  const low: Low[][] = [
    [[-3.12, 0.55, 10.35, 11.65], [-0.2, 0.55, 10.35, 11.65], [2.75, 0.55, 10.35, 11.65], [-2.4, 0.42, 6.5, 7.95], [1.45, 1.3, 6.55, 8]],
    [[-3.15, 0.5, 10.3, 11.6], [1.1, 0.5, 10.3, 11.6], [-3.15, 0.45, 6.4, 7.8], [1.25, 0.4, 6.6, 7.7], [4, 0.32, 10.9, 11.6]],
    [[0.45, 0.32, 12.05, 12.85], [-2.6, 0.6, 10.85, 11.65], [-3.35, 0.32, 7.95, 8.95], [-0.62, 0.32, 7.95, 8.95]],
    [[-4, 0.5, 10.3, 11.6], [-0.65, 0.5, 10.3, 11.6], [2.6, 0.5, 10.3, 11.6], [-2.45, 0.42, 6.4, 7.9], [2.0, 0.42, 6.4, 7.9]],
  ].map((r) => r.map(([s, w, t0, t1]) => ({ h: { a: s, b: s + w, t0, t1 }, w })))
  for (let k = 0; k < 4; k++) {
    const fb = sq(k, B), f = sq(k, S), slit: Hole = { a: -0.1, b: 0.1, t0: 3.3, t1: 4.1 }, base = [...(k === 0 ? [gate] : []), ...(hi ? [slit] : [])]
    pierced(old, fb, -B, B, 0, ZB - 0.1, base, hi ? 14 : 8)
    quad(old, fb(-B, ZB - 0.1, 0), fb(B, ZB - 0.1, 0), f(S, ZB, 0), f(-S, ZB, 0))
    if (hi) { pane(old, fb, slit, 0.4, slate); frame(trim, fb, slit, 0.16) }
    // boulders, clear of corners, gate, slit and the wing
    const wing = (b: number) => k === 2 && b > 1.2 // the wing stands against this side
    rows(fb, -B + 1.35, B - 1.35, 0, ZB - 0.15, (a, b, z0, z1) => !wing(b) && !(hi && a < 0.32 && b > -0.32 && z0 < 4.35 && z1 > 3.05) && !(k === 0 && z0 < 2.85 && a < 2.15 && b > -2.15))
    // brick storeys with their narrow windows
    const holes = low[k].map((x) => x.h)
    pierced(old, f, -S, S, ZB, ZC, holes, 2)
    low[k].forEach(({ h, w }) => { pane(old, f, h, 0.42, win); if (hi) { frame(w > 1 || k === 0 || k === 3 ? basalt : trim, f, h, w > 1 ? 0.28 : 0.16); if (w > 1) { bar(slate, f, h.a, h.a + 0.09, h.t0, h.t1, -0.42, -0.3, 'l'); bar(slate, f, h.b - 0.09, h.b, h.t0, h.t1, -0.42, -0.3, 'r'); bar(slate, f, h.a + 0.09, h.b - 0.09, h.t0, h.t0 + 0.09, -0.42, -0.3, 'lrb'); bar(slate, f, h.a + 0.09, h.b - 0.09, h.t1 - 0.09, h.t1, -0.42, -0.3, 'lrt') } } })
    if (k === 0) { // the gate to the river
      pane(old, fb, gate, 0.75, basalt, 0, hi ? 14 : 8)
      if (hi) {
        const q = headOf({ ...gate }, 14), o = headOf({ a: -2.05, b: 2.05, t0: 0, t1: 2.75, rise: 2.05 }, 14), e = 0.08
        for (let i = 0; i < 14; i++) { quad(trim, fb(...q[i], e), fb(...o[i], e), fb(...o[i + 1], e), fb(...q[i + 1], e)); quad(trim, fb(...o[i], e), fb(...o[i], 0), fb(...o[i + 1], 0), fb(...o[i + 1], e)); quad(trim, fb(...q[i], 0), fb(...q[i], e), fb(...q[i + 1], e), fb(...q[i + 1], 0)) }
        for (const [a, b] of [[-2.05, -1.75], [1.75, 2.05]]) bar(trim, fb, a, b, 0, 0.7, 0, e, 'bt')
        for (const s of [-1.05, -0.35, 0.35, 1.05]) bar(slate, fb, s - 0.05, s + 0.05, 0, 0.7 + Math.sqrt(1.75 ** 2 - s * s) - 0.02, -0.75, -0.62, 'bt')
        bar(slate, fb, -1.74, 1.74, 0.95, 1.05, -0.75, -0.66)
      }
    }
  }
  // corner blocks: pale limestone below, limestone and basalt mixed above
  for (let k = 0; k < 4; k++) {
    const e = 0.08, zone = (z0: number, z1: number, a: number, step: number, dark: number) => {
      const n = Math.round((z1 - z0) / step), h = (z1 - z0) / n, f = sq(k, a), g = sq((k + 1) % 4, a), W: number[][] = [], M: Part[][] = []
      for (let i = 0; i < n; i++) {
        const pick = () => { const x = rnd(); return x < dark ? basalt : x > 0.8 ? old : trim }
        W.push(hi ? [0.75 + rnd() * 0.25 + (i % 2 ? 0.42 : 0), 0.75 + rnd() * 0.25 + (i % 2 ? 0 : 0.42)] : [1.05, 1.05]); M.push([pick(), pick()]); if (rnd() < 0.5) M[i][1] = M[i][0]
      }
      for (let i = 0; i < n; i++) {
        if (!hi && dark && i % 3 === 2) continue // the brick shows
        const [w, v] = W[i], [p, q] = hi ? M[i] : dark && i % 3 === 0 ? [basalt, basalt] : [trim, trim], a0 = z0 + i * h, a1 = a0 + h
        quad(p, f(a - w, a0, e), f(a + e, a0, e), f(a + e, a1, e), f(a - w, a1, e)); quad(p, f(a - w, a0, 0), f(a - w, a0, e), f(a - w, a1, e), f(a - w, a1, 0))
        quad(q, g(-a - e, a0, e), g(-a + v, a0, e), g(-a + v, a1, e), g(-a - e, a1, e)); quad(q, g(-a + v, a0, e), g(-a + v, a0, 0), g(-a + v, a1, 0), g(-a + v, a1, e))
        // top and underside, where the neighbour is shorter
        for (const [m, t, up] of hi ? ([[i + 1, a1, true], [i - 1, a0, false]] as [number, number, boolean][]) : dark && i % 3 < 2 ? ([i % 3 ? [n, a1, true] : [-1, a0, false]] as [number, number, boolean][]) : []) {
          const [w1, v1] = W[m] ?? [-e, -e], face = (pt: Part, q0: V3, q1: V3, q2: V3, q3: V3) => (up ? quad(pt, q0, q1, q2, q3) : quad(pt, q3, q2, q1, q0))
          if (w1 < w) face(p, f(a - w, t, e), f(a - w1, t, e), f(a - Math.max(0, w1), t, 0), f(a - w, t, 0))
          if (v1 < v) face(q, g(-a + v1, t, e), g(-a + v, t, e), g(-a + v, t, 0), g(-a + Math.max(0, v1), t, 0))
        }
      }
    }
    zone(0, ZB - 0.12, B, hi ? 0.45 : 5.4, hi ? 0.16 : 0)
    zone(ZB + 0.02, ZC - 0.1, S, hi ? 0.41 : 0.82, 0.45)
  }

  // ================ cornice, corner turrets, and the square's top under the eight sides
  squareCourse(brick, [[S, ZC - 0.1], [S + 0.12, ZC + 0.02], [S + 0.3, ZC + 0.3], [S + 0.3, ZC + 0.45], [S, ZC + 0.62], [L, ZC + 0.62]])
  const ZT = 16.35, ZE = 18.3, TW = 6.42, TS = 3.45
  for (let k = 0; k < 4; k++) {
    const f = sq(k, 0), g = sq((k + 1) % 4, 0) // the corner between side k and the next
    const small: Hole = { a: 4.72, b: 5.14, t0: 17.4, t1: 17.76 }, mirror: Hole = { a: -5.14, b: -4.72, t0: 17.4, t1: 17.76 }
    pierced(trim, f, TS, TW, ZT, ZE, hi ? [small] : [], 2, TW); pierced(trim, g, -TW, -TS, ZT, ZE, hi ? [mirror] : [], 2, TW)
    if (hi) for (const [ff, h] of [[f, small], [g, mirror]] as [Surf, Hole][]) { pane(trim, ff, h, 0.3, slate, TW) }
    quad(trim, f(TS, ZT, A - 0.1), f(TS, ZT, TW), f(TS, ZE, TW), f(TS, ZE, A - 0.1)); quad(trim, g(-TS, ZT, TW), g(-TS, ZT, A - 0.1), g(-TS, ZE, A - 0.1), g(-TS, ZE, TW))
    // moulding that carries it
    const prof: P2[] = [[S + 0.18, ZC + 0.42], [S + 0.42, ZT - 0.2], [S + 0.42, ZT], [TW, ZT]]
    for (let i = 0; i + 1 < prof.length; i++) {
      const [a, z0] = prof[i], [b, z1] = prof[i + 1], s = (d: number) => TS - (d - TW) * 0.8
      quad(trim, f(s(a), z0, a), f(a, z0, a), f(b, z1, b), f(s(b), z1, b)); quad(trim, g(-a, z0, a), g(-s(a), z0, a), g(-s(b), z1, b), g(-b, z1, b))
      if (i < 2) { quad(trim, f(s(a), z0, A - 0.1), f(s(a), z0, a), f(s(b), z1, b), f(s(b), z1, A - 0.1)); quad(trim, g(-s(a), z0, a), g(-s(a), z0, A - 0.1), g(-s(b), z1, A - 0.1), g(-s(b), z1, b)) }
      else { quad(trim, f(s(a), ZT, A - 0.1), f(s(a), ZT, a), f(s(b), ZT, b), f(s(b), ZT, A - 0.1)); quad(trim, g(-s(a), ZT, a), g(-s(a), ZT, A - 0.1), g(-s(b), ZT, A - 0.1), g(-s(b), ZT, b)) }
    }
    // roof
    const E0 = 6.68, e0 = 3.2, z = ZE, top: V3 = [...([f(4.86, 0, 4.86)[0], f(4.86, 0, 4.86)[1]] as P2), 20], edge = 0.12
    slate.tri(f(e0, z + edge, E0), f(E0, z + edge, E0), top); slate.tri(g(-E0, z + edge, E0), g(-e0, z + edge, E0), top)
    slate.tri(f(e0, z + edge, A - 0.1), f(e0, z + edge, E0), top); slate.tri(g(-e0, z + edge, E0), g(-e0, z + edge, A - 0.1), top)
    rect(slate, f, e0, E0, z, z + edge, E0); rect(slate, g, -E0, -e0, z, z + edge, E0)
    quad(slate, f(e0, z, A - 0.1), f(e0, z, E0), f(e0, z + edge, E0), f(e0, z + edge, A - 0.1)); quad(slate, g(-e0, z, E0), g(-e0, z, A - 0.1), g(-e0, z + edge, A - 0.1), g(-e0, z + edge, E0))
    quad(slate, f(E0, z, E0), f(e0, z, E0), f(e0, z, A - 0.1), f(A - 0.1, z, A - 0.1)); quad(slate, g(-e0, z, E0), g(-E0, z, E0), g(-A + 0.1, z, A - 0.1), g(-e0, z, A - 0.1))
  }

  // ================ the eight-sided storeys
  const Z0 = ZC + 0.6, Z2 = 23.3, Z1 = 31.2
  for (let i = 0; i < 8; i++) {
    const f = side(i), H = OCT[i].H, main = i % 2 === 0, k = i / 2, hs: Hole[] = []
    const tall: Hole = { a: -0.36, b: 0.36, t0: 24.1, t1: 26.75 }
    if (main) {
      hs.push(tall)
      if (k === 2) for (const s of [-1.42, 1.38]) hs.push({ a: s - 0.36, b: s + 0.36, t0: 16.55, t1: 18.75 })
      else hs.push({ a: -0.6 + (k === 1 ? -0.2 : 0), b: 0.6 + (k === 1 ? -0.2 : 0), t0: 16.6, t1: 18.8, rise: 0.4 })
    }
    const cuts: Hole[] = hi && k === 3 ? [-1.25, 1.15].map((s) => ({ a: s - 0.07, b: s + 0.07, t0: 21.45, t1: 22.15 })) : []
    pierced(brick, f, -H, H, Z0, Z1 + 0.15, [...hs, ...cuts], N); for (const h of cuts) pane(brick, f, h, 0.2, slate)
    for (const h of hs) {
      const arched = !!h.rise
      pane(arched ? brick : trim, f, h, arched ? 0.55 : 0.32, win)
      if (!hi) continue
      const D = arched ? -0.55 : -0.32, m = h.t0 + (h.t1 - h.t0) * 0.58
      if (arched) {
        frame(old, f, h, 0.2)
        const c = (h.a + h.b) / 2; bar(slate, f, c - 0.05, c + 0.05, h.t0, h.t1 - 0.03, D, D + 0.12, 'bt'); bar(slate, f, h.a, h.b, m, m + 0.1, D, D + 0.13, 'lr')
        bar(slate, f, h.a, h.a + 0.09, h.t0, h.t1 - 0.4, D, D + 0.12, 'lb'); bar(slate, f, h.b - 0.09, h.b, h.t0, h.t1 - 0.4, D, D + 0.12, 'rb')
      } else { frame(trim, f, h, 0.13); bar(trim, f, h.a, h.b, m, m + 0.15, D, 0.02, 'lr'); bar(slate, f, h.a, h.a + 0.08, h.t0, m, D, D + 0.12, 'lbt'); bar(slate, f, h.b - 0.08, h.b, h.t0, m, D, D + 0.12, 'rbt') }
    }
    // pale blocks, where beams once went in
    if (main && hi) for (const s of [k === 1 ? -1.55 : -1.25, 1.15]) if (k === 3) { bar(trim, f, s - 0.24, s - 0.07, 21.45, 22.15, 0, 0.07); bar(trim, f, s + 0.07, s + 0.24, 21.45, 22.15, 0, 0.07) } else { bar(trim, f, s - 0.3, s + 0.3, 21.45, 21.85, 0, 0.07); bar(trim, f, s - 0.18, s + 0.18, 21.85, 22.15, 0, 0.07, 'b') }
    // corner blocks: every other one is longer
    const e = 0.07, zq = 0.36
    for (const [z0, z1] of [[Z0, Z2 - 0.12], [Z2 + 0.2, 29.55]]) for (const r of [-1, 1]) {
      const E = half(i, e), w0 = hi ? 0.42 : 0.62, a = H - w0, put = (s0: number, s1: number, t0: number, t1: number, skip: string) => (r > 0 ? bar(trim, f, s0, s1, t0, t1, 0, e, skip) : bar(trim, f, -s1, -s0, t0, t1, 0, e, skip.replace('l', 'x').replace('r', 'l').replace('x', 'r')))
      rect(trim, f, r > 0 ? a : -E, r > 0 ? E : -a, z0, z1, e)
      { const s = r * a; if (r > 0) quad(trim, f(s, z0, 0), f(s, z0, e), f(s, z1, e), f(s, z1, 0)); else quad(trim, f(s, z0, e), f(s, z0, 0), f(s, z1, 0), f(s, z1, e)) }
      if (!hi) continue
      const n = Math.floor((z1 - z0) / zq), h = (z1 - z0) / n
      for (let j = 0; j < n; j += 2) put(a - 0.36, a, z0 + j * h, z0 + (j + 1) * h, 'r')
    }
  }
  course(old, [[0.02, Z2 - 0.16], [0.16, Z2 - 0.02], [0.16, Z2 + 0.1], [0, Z2 + 0.26]])

  // ================ the arms of the city on the four short sides
  for (const i of [1, 3, 5, 7]) {
    const f = side(i), z = 26.4
    if (!hi) { bar(old, f, -0.68, 0.68, z, z + 2.7, 0, 0.16); continue }
    const up: P2[] = [[-0.42, z + 1.55], [0.42, z + 1.55], [0.6, z + 2.1], [0.72, z + 2.85], [0.3, z + 2.72], [-0.3, z + 2.72], [-0.72, z + 2.85], [-0.62, z + 2.1]]
    poly(old, f, up, 0.14); rim(old, f, up, 0, 0.14)
    // lower half of the shield, its foot rolled outward
    const dn: P2[] = [[-0.45, z + 1.55], [-0.5, z + 0.8], [-0.74, z + 0.12], [0.74, z + 0.12], [0.5, z + 0.8], [0.45, z + 1.55]], out = [0.12, 0.13, 0.36]
    for (let j = 0; j < 2; j++) { const [a, b, c, d] = [dn[j + 1], dn[4 - j], dn[5 - j], dn[j]], [o0, o1] = [out[j + 1], out[j]]
      quad(old, f(...a, o0), f(...b, o0), f(...c, o1), f(...d, o1)); quad(old, f(...a, 0), f(...a, o0), f(...d, o1), f(...d, 0)); quad(old, f(...b, o0), f(...b, 0), f(...c, 0), f(...c, o1)) }
    quad(old, f(...dn[2], 0), f(...dn[3], 0), f(...dn[3], 0.36), f(...dn[2], 0.36))
    // three crowns
    for (const s of [-0.38, 0, 0.38]) { const q: P2[] = [[s - 0.13, z + 1.78], [s + 0.13, z + 1.78], [s + 0.17, z + 2.35], [s + 0.07, z + 2.12], [s, z + 2.4], [s - 0.07, z + 2.12], [s - 0.17, z + 2.35]]; poly(brick, f, q, 0.24); rim(brick, f, q, 0.14, 0.24) }
  }

  // ================ the parapet on its row of small arches
  const P = 0.32, ZA = 30.15, ZS = 31.2, ZK = 31.62, ZL = 34.35, ZM = 35.35, W = 0.45, ZW = 33.25
  for (let i = 0; i < 8; i++) {
    const f = side(i), n = i % 2 ? 3 : 6, H = half(i, P), w = (2 * H) / n
    if (!hi) { rect(trim, f, -H, H, 30.7, ZS, P); quad(trim, f(-half(i, 0), 30.7, 0), f(half(i, 0), 30.7, 0), f(H, 30.7, P), f(-H, 30.7, P)) }
    for (let j = 0; hi && j < n; j++) {
      const c = -H + (j + 0.5) * w, r = w / 2 - 0.17
      const arch: P2[] = hi
        ? [[c + r, ZA], [c + r, ZA + 0.24], [c + r * 0.86, ZA + 0.42], [c + r * 0.5, ZA + 0.44], [c + r * 0.52, ZA + 0.66], [c + r * 0.26, ZA + 0.85], [c, ZA + 0.92]]
        : [[c + r, ZA], [c + r * 0.7, ZA + 0.6], [c, ZA + 0.88]]
      const full = [...arch, ...arch.slice(0, -1).reverse().map(([s, t]) => [2 * c - s, t] as P2)], m = arch.length - 1
      poly(trim, f, [[c, ZS], ...full.slice(0, m + 1).reverse(), [c + w / 2, ZA], [c + w / 2, ZS]].filter((_, q) => true) as P2[], P)
      poly(trim, f, [[c - w / 2, ZS], [c - w / 2, ZA], ...full.slice(m).reverse(), [c, ZS]] as P2[], P)
      rim(trim, f, full, 0, P, true, true)
    }
    // the brackets between them, those at the corners shared by two sides
    for (let j = 0; j <= n; j++) {
      const c = -H + j * w, lo = j === 0, hiE = j === n, b = 0.17, zb = 29.45, zm = hi ? 29.75 : 29.6, d1 = hi ? 0.1 : 0.12
      const at = (r: number, t: number, d: number) => f(lo && r < 0 ? -half(i, d) : hiE && r > 0 ? half(i, d) : c + r * b, t, d)
      const lv: [number, number][] = hi ? [[zb, d1], [zm, P * 0.86], [ZA, P]] : [[zb, 0.12], [30.7, P]]
      for (let q = 0; q + 1 < lv.length; q++) { const [z0, a] = lv[q], [z1, e] = lv[q + 1]; quad(trim, at(-1, z0, a), at(1, z0, a), at(1, z1, e), at(-1, z1, e)); if (!lo) quad(trim, at(-1, z0, 0), at(-1, z0, a), at(-1, z1, e), at(-1, z1, 0)); if (!hiE) quad(trim, at(1, z0, a), at(1, z0, 0), at(1, z1, 0), at(1, z1, e)) }
      quad(trim, at(-1, zb, 0), at(1, zb, 0), at(1, zb, d1), at(-1, zb, d1))
    }
  }
  course(old, [[P, ZS - 0.02], [P + 0.16, ZS + 0.18], [P + 0.16, ZS + 0.3], [P, ZK - 0.1]])
  for (let i = 0; i < 8; i++) {
    const f = side(i), main = i % 2 === 0, g = 0.37, gaps = main ? [-2.35, 0, 2.35] : [0], O = half(i, P), I = half(i, P - W)
    const niche: Hole[] = i === 2 && hi ? [{ a: -0.68, b: -0.22, t0: ZK, t1: ZK + 0.75, rise: 0.23 }] : []
    pierced(brick, f, -O, O, ZK - 0.12, ZL, niche, 6, P); for (const h of niche) { pane(brick, f, h, 0.3, slate, P) }
    rect(brick, (s, t, d) => f(-s, t, -d), -I, I, ZW, ZL, W - P)
    // sills of the gaps
    for (const s of gaps) { bar(slate, f, s - g, s + g, ZL, ZL + 0.09, P - W - 0.05, P + 0.06, 'lr', 'k') }
    const ends = [-O, ...gaps.flatMap((s) => [s - g, s + g]), O]
    for (let m = 0; m < ends.length; m += 2) {
      const first = m === 0, last = m + 2 === ends.length, a = ends[m], b = ends[m + 1], sa = (d: number) => (first ? -half(i, d) : a), sb = (d: number) => (last ? half(i, d) : b), D = P - W
      const c = first ? b - 0.52 : last ? a + 0.52 : (a + b) / 2, slit: Hole[] = hi ? [{ a: c - 0.07, b: c + 0.07, t0: ZL + 0.12, t1: ZM - 0.12 }] : []
      pierced(brick, f, a, b, ZL, ZM, slit, 2, P); for (const h of slit) { rim(brick, f, outline(h, 1), D, P, true); }
      pierced(brick, (s, t, d) => f(-s, t, -d), -sb(D), -sa(D), ZL, ZM, slit.map((h) => ({ ...h, a: -h.b, b: -h.a })), 2, -D)
      if (!first) quad(brick, f(a, ZL, D), f(a, ZL, P), f(a, ZM, P), f(a, ZM, D)); if (!last) quad(brick, f(b, ZL, P), f(b, ZL, D), f(b, ZM, D), f(b, ZM, P))
      // the slate cap, a small ridge roof
      if (!hi) {
        const r = (P + D) / 2, o = P + 0.03, n = D - 0.03, top = ZM + 0.5, A0 = (d: number) => (first ? -half(i, d) : a), B0 = (d: number) => (last ? half(i, d) : b), R = [f(first ? A0(r) : a + 0.1, top, r), f(last ? B0(r) : b - 0.1, top, r)]
        quad(slate, f(A0(o), ZM, o), f(B0(o), ZM, o), R[1], R[0]); quad(slate, f(B0(n), ZM, n), f(A0(n), ZM, n), R[0], R[1])
        if (!first) slate.tri(f(a, ZM, n), f(a, ZM, o), R[0]); if (!last) slate.tri(f(b, ZM, o), f(b, ZM, n), R[1])
        continue
      }
      const e = 0.09, r = (P + D) / 2, ov = 0.05, A0 = (d: number) => (first ? -half(i, d) : a - ov), B0 = (d: number) => (last ? half(i, d) : b + ov), o = P + e, n = D - e, hz = ZM + 0.08, top = ZM + 0.5
      quad(slate, f(A0(o), ZM, o), f(B0(o), ZM, o), f(B0(o), hz, o), f(A0(o), hz, o)); quad(slate, f(B0(n), ZM, n), f(A0(n), ZM, n), f(A0(n), hz, n), f(B0(n), hz, n))
      const ra = first ? A0(r) : a + 0.1, rb = last ? B0(r) : b - 0.1
      quad(slate, f(A0(o), hz, o), f(B0(o), hz, o), f(rb, top, r), f(ra, top, r)); quad(slate, f(B0(n), hz, n), f(A0(n), hz, n), f(ra, top, r), f(rb, top, r))
      if (!first) { quad(slate, f(A0(n), ZM, n), f(A0(o), ZM, o), f(A0(o), hz, o), f(A0(n), hz, n)); slate.tri(f(A0(n), hz, n), f(A0(o), hz, o), f(ra, top, r)) }
      if (!last) { quad(slate, f(B0(o), ZM, o), f(B0(n), ZM, n), f(B0(n), hz, n), f(B0(o), hz, o)); slate.tri(f(B0(o), hz, o), f(B0(n), hz, n), f(rb, top, r)) }
      quad(slate, f(A0(n), ZM, n), f(B0(n), ZM, n), f(B0(o), ZM, o), f(A0(o), ZM, o))
    }
    // the walk behind it and the step down to the roof
    const q = -1.35; quad(trim, f(-I, ZW, P - W), f(I, ZW, P - W), f(half(i, q), ZW, q), f(-half(i, q), ZW, q)); quad(trim, f(-half(i, q), ZW, q), f(half(i, q), ZW, q), f(half(i, q), 32.45, q), f(-half(i, q), 32.45, q))
  }
  { // roof, the glass pyramid over the stairwell and the hatch beside it
    const up: Surf = (s, t, d) => [s, t, 32.45 + d]
    poly(trim, up, OCT.map((_, i) => { const p = side(i)(half(i, -1.35), 0, -1.35); return [p[0], p[1]] as P2 }))
    const c: P2 = [-0.05, 0], r = 1.4; bar(trim, up, c[0] - r - 0.12, c[0] + r + 0.12, c[1] - r - 0.12, c[1] + r + 0.12, 0, 0.45)
    const q: P2[] = [[-r, -r], [r, -r], [r, r], [-r, r]].map(([x, y]) => [c[0] + x, c[1] + y] as P2), top: V3 = up(...c, 1.35)
    for (let i = 0; i < 4; i++) { const a = up(...q[i], 0.45), b = up(...q[(i + 1) % 4], 0.45); slate.tri(a, b, top)
      if (hi) { const m = 0.08, lift = (p: V3, d: number): V3 => [p[0], p[1], p[2] + d], h = 0.11, v = [b[0] - a[0], b[1] - a[1]].map((x) => (x / (2 * r)) * m), w = [-v[1], v[0]] // a rib along each hip
        const a1: V3 = [a[0] + v[0], a[1] + v[1], a[2]], a2: V3 = [a[0] + w[0], a[1] + w[1], a[2]]
        quad(trim, lift(a, h), lift(a1, h), lift(top, h), lift(top, h + 0.001)); quad(trim, lift(a2, h), lift(a, h), lift(top, h + 0.001), lift(top, h)); quad(trim, a1, lift(top, 0), lift(top, h), lift(a1, h)); quad(trim, lift(top, 0), a2, lift(a2, h), lift(top, h)); quad(trim, a, a1, lift(a1, h), lift(a, h)); quad(trim, a2, a, lift(a, h), lift(a2, h)) } }
    bar(brick, up, -4.6, -2.55, -2.3, 2.3, 0, 1.0)
  }
  if (hi) { // the hoist over the side to the north, and the rainwater pipe below it
    const f = side(2), s = -0.45
    bar(slate, f, s - 0.09, s + 0.09, 31.75, 31.95, 0.1, 2.15)
    { const a = f(s, 29.35, 0.05), b = f(s, 31.76, 1.35), h = 0.05, X: V3 = [f(1, 0, 0)[0] - f(0, 0, 0)[0], f(1, 0, 0)[1] - f(0, 0, 0)[1], 0], U: V3 = [0, -h * 1.2, h], off = (p: V3, i: number, j: number): V3 => [p[0] + X[0] * h * i + U[0] * j, p[1] + X[1] * h * i + U[1] * j, p[2] + U[2] * j]
      const r: P2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (let i = 0; i < 4; i++) { const [p, q] = [r[i], r[(i + 1) % 4]]; quad(slate, off(a, ...p), off(b, ...p), off(b, ...q), off(a, ...q)); quad(slate, off(a, ...q), off(b, ...q), off(b, ...p), off(a, ...p)) } }
    bar(slate, f, -1.08, -0.96, Z2 + 0.3, 31.1, 0.02, 0.16); bar(slate, f, -1.08, -0.96, ZC + 0.62, Z2 - 0.1, 0.02, 0.16); bar(slate, f, -1.08, -0.96, Z2 - 0.1, Z2 + 0.3, 0.1, 0.26)
    bar(slate, sq(1, B), -1.08, -0.96, 0, ZB, 0.03, 0.17); bar(slate, sq(1, S), -1.08, -0.96, ZB, ZC - 0.1, 0.02, 0.16); bar(slate, sq(1, S), -1.08, -0.96, ZC - 0.1, ZC + 0.64, 0.2, 0.42)
  }

  // ================ the wing towards the street, on what is left of the city wall
  const V = 3.5, E1 = 8.15, E0 = 7.55, RS = 12.6, ZF = 8.75
  const sIn = 1.5 // how far the walls run into the tower
  const passage: Hole = { a: -4.9, b: -1, t0: 0, t1: 4.3, rise: 1.95 }, passN: Hole = { a: 1, b: 4.9, t0: 0, t1: 4.3, rise: 1.95 }, blind: Hole = { a: -2.35, b: 0.35, t0: 0, t1: 4.2, rise: 0.95 }
  { // south side
    const f = wingS(0), PW = 0.42
    const ws: Hole[] = [{ a: -2.45, b: -1.95, t0: 8.8, t1: 10.7 }, { a: -5.85, b: -5.35, t0: 8.9, t1: 11 }, { a: -6.55, b: -6.05, t0: 8.9, t1: 11 }], slits: Hole[] = hi ? [-2.4, -4.05, -5.95].map((s) => ({ a: s - 0.08, b: s + 0.08, t0: 5.75, t1: 6.7 })) : []
    pierced(old, f, -E1, sIn, 0, 5.1, [passage], hi ? 14 : 8); pierced(brick, f, -E1, sIn, 5.1, RS + 0.25, [...ws, ...slits], 2)
    for (const h of ws) { pane(trim, f, h, 0.35, win); if (hi) { frame(trim, f, h, 0.12); const m = h.t0 + (h.t1 - h.t0) * 0.62; bar(trim, f, h.a, h.b, m, m + 0.13, -0.35, 0.02, 'lr') } }
    for (const h of slits) pane(brick, f, h, 0.3, slate)
    // battlements before the roof
    const gaps = [-0.45, -2.3, -4.25, -6.3], g = 0.28, ends = [sIn, ...gaps.flatMap((s) => [s + g, s - g]), -E0], top = 13.25
    rect(brick, wingN(PW), -sIn, E0, 11.9, RS + 0.25)
    for (const s of gaps) bar(slate, f, s - g, s + g, RS + 0.25, RS + 0.33, -PW - 0.04, 0.05, 'lr', 'k')
    for (let i = 0; i < ends.length; i += 2) { const b = ends[i], a = ends[i + 1], inner = i + 2 === ends.length, Z = RS + 0.25
      if (b - a < 0.15) continue
      bar(brick, f, a, b, Z, top, -PW, 0, inner ? 'lbt' : 'bt', 'k')
      const r = -PW / 2, o = 0.08, n = -PW - 0.08, z = top + 0.07, q = top + 0.36, a0 = inner ? a : a - 0.05, b0 = b + 0.05
      rect(slate, f, a0, b0, top, z, o); quad(slate, f(b0, top, n), f(a0, top, n), f(a0, z, n), f(b0, z, n)); quad(slate, f(a0, z, o), f(b0, z, o), f(b0, q, r), f(a0, q, r)); quad(slate, f(b0, z, n), f(a0, z, n), f(a0, q, r), f(b0, q, r))
      for (const [s, e] of [[a0, -1], [b0, 1]]) { if (inner && e < 0) continue; const c: V3[] = [f(s, top, n), f(s, top, o), f(s, z, o), f(s, q, r), f(s, z, n)]; if (e < 0) { quad(slate, c[0], c[1], c[2], c[4]); slate.tri(c[4], c[2], c[3]) } else { quad(slate, c[1], c[0], c[4], c[2]); slate.tri(c[2], c[4], c[3]) } }
      quad(slate, f(a0, top, n), f(b0, top, n), f(b0, top, o), f(a0, top, o))
    }
    // half-round string over the arch
    bar(trim, f, -5.95, 0.4, 4.62, 4.86, 0, 0.16)
    if (hi) { const q = headOf(passage, 14), o = headOf({ a: -5.25, b: -0.65, t0: 0, t1: 4.62, rise: 2.27 }, 14), e = 0.08; for (let i = 0; i < 14; i++) { quad(trim, f(...q[i], e), f(...o[i], e), f(...o[i + 1], e), f(...q[i + 1], e)); quad(trim, f(...o[i], e), f(...o[i], 0), f(...o[i + 1], 0), f(...o[i + 1], e)); quad(trim, f(...q[i], 0), f(...q[i], e), f(...q[i + 1], e), f(...q[i + 1], 0)) }
      for (const [a, b] of [[-5.25, -4.9], [-1, -0.65]]) bar(trim, f, a, b, 0, 2.35, 0, e, 'bt') }
    rows(f, -E1 + 0.1, 0.25, 0, 4.6, (a, b, z0) => a > -0.6 || b < -5.35 || (z0 > 4.4))
  }
  { // the passage through it
    const q = outline(passage, hi ? 14 : 8), f = wingS(0)
    rim(old, f, q.slice(1).concat([q[0]]), -V, 0, true, true)
  }
  { // north side: arches, a row of round-headed windows, timber framing
    const f = wingN(V), t = wingN(V + 0.15), us = [-1.85, 0.15, 2.15, 4.2, 6.15], a0 = -3.65
    const heads: Hole[] = us.map((u) => ({ a: u - 0.24, b: u + 0.24, t0: 6.15, t1: 7.75, rise: 0.24 })), ws: Hole[] = us.map((u) => ({ a: u - 0.34, b: u + 0.34, t0: 9.35, t1: 11 }))
    pierced(old, f, a0, E1, 0, 4.9, [passN, blind], hi ? 14 : 8); pane(old, f, blind, 0.55, old)
    pierced(brick, f, a0, E1, 4.9, ZF, heads, hi ? 8 : 4); for (const h of heads) pane(brick, f, h, 0.38, win)
    pierced(brick, t, a0, E0, ZF, 11.8, ws, 2); rect(brick, f, E0, E1, ZF, 11.8)
    quad(slate, t(a0, ZF, -0.15), t(E0, ZF, -0.15), t(E0, ZF, 0), t(a0, ZF, 0))
    for (const h of ws) { pane(slate, t, h, 0.3, win); if (hi) { bar(slate, t, h.a, h.b, 10.4, 10.52, -0.3, -0.04, 'lr') } }
    if (hi) {
      for (const h of heads) { const c = (h.a + h.b) / 2; bar(slate, f, c - 0.035, c + 0.035, h.t0, h.t1 - 0.03, -0.38, -0.27, 'bt') }
      bar(trim, f, a0, E0, 5.8, 6.1, 0, 0.08)
      // timbers: sill, rail, posts and crossed braces
      const e = 0.07, w = 0.11
      bar(old, t, a0, E0, ZF, ZF + 0.16, 0, e); bar(old, t, a0, E0, 9.18, 9.32, 0, e)
      const posts = us.flatMap((u) => [u - 0.34 - w, u + 0.34])
      for (const s of posts) { bar(old, t, s, s + w, 9.32, 11.72, 0, e, 'bt'); bar(old, t, s, s + w, ZF + 0.16, 9.18, 0, e, 'bt') }
      const brace = (s0: number, z0: number, s1: number, z1: number, d: number) => { const l = Math.hypot(s1 - s0, z1 - z0), x = ((z1 - z0) / l) * 0.06, y = ((s1 - s0) / l) * 0.06, q: P2[] = [[s0 + x, z0 - y], [s1 + x, z1 - y], [s1 - x, z1 + y], [s0 - x, z0 + y]]; poly(old, t, q, d); rim(old, t, q, 0, d) }
      for (let i = 0; i + 1 < us.length; i++) { const l = us[i] + 0.48, r = us[i + 1] - 0.48; brace(l, 9.36, r, 11.68, e); brace(l, 11.68, r, 9.36, e + 0.004) }
      brace(E0 - 0.1, 9.36, 6.6, 11.68, e); brace(a0 + 0.55, 9.36, us[0] - 0.48, 11.68, e)
      for (let u = -3.1; u < E0 - 0.2; u += 0.62) bar(slate, f, u - 0.08, u + 0.08, ZF - 0.2, ZF, 0, 0.3, 't')
    }
    // boulders in the shade of the arches, pale blocks on the corner
    if (hi) rows((s, z, d) => f(s, z, d - 0.55), -2.2, 0.2, 0, 3.1)
    rows(f, 5.25, E1 - 0.1, 0, 3.4, () => true)
    for (let i = 0; i < 4; i++) bar(trim, f, E1 - (i % 2 ? 1.7 : 1.1), E1 - 0.02, 4.95 + i * 0.42, 5.32 + i * 0.42, 0, hi ? 0.1 : 0.08)
    // roof: a low slope to an eave on this side
    const PW = 0.42, z = (v: number) => RS - ((RS - 11.85) * (v - PW)) / (V + 0.45 - PW), p = (u: number, v: number, d = 0): V3 => [...UV(u, v), z(v) + d]
    quad(trim, p(E0, PW), p(E0, V + 0.45), p(a0 + 0.2, V + 0.45), p(a0 + 0.2, PW))
    quad(slate, p(a0 + 0.2, V + 0.45, -0.16), p(E0, V + 0.45, -0.16), p(E0, V + 0.45), p(a0 + 0.2, V + 0.45)); quad(slate, p(a0 + 0.2, V + 0.1, -0.16), p(E0, V + 0.1, -0.16), p(E0, V + 0.45, -0.16), p(a0 + 0.2, V + 0.45, -0.16))
    { // chimney with its lantern
      const [cu, cv] = [4.6, 0.8], r = 0.3, top = wingTop(0), box = (pt: Part, w: number, z0: number, z1: number, also = '') => { for (const [g, s] of [[wingS(cv - w), -cu], [wingN(cv + w), cu], [wingW(cu + w), -cv], [wingE(cu - w), cv]] as [Surf, number][]) rect(pt, g, s - w, s + w, z0, z1); rect(pt, top, -cu - w, -cu + w, cv - w, cv + w, z1); if (also) quad(pt, top(-cu - w, cv + w, z0), top(-cu + w, cv + w, z0), top(-cu + w, cv - w, z0), top(-cu - w, cv - w, z0)) }
      box(brick, r, 12, 13.9); box(old, r + 0.09, 13.9, 14.75, 'b')
      if (hi) for (const [g, s] of [[wingS(cv - r - 0.09), -cu], [wingN(cv + r + 0.09), cu], [wingW(cu + r + 0.09), -cv], [wingE(cu - r - 0.09), cv]] as [Surf, number][]) for (const o of [-0.17, 0.17]) bar(slate, g, s + o - 0.07, s + o + 0.07, 14.1, 14.6, 0, 0.07)
      const w = r + 0.24, c = top(-cu, cv, 15.2), q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => top(-cu + x * w, cv + y * w, 14.75)); for (let i = 0; i < 4; i++) old.tri(q[i], q[(i + 1) % 4], c); quad(old, q[3], q[2], q[1], q[0])
    }
  }
  const PV = 2.1, PU = 10.2, ZP = 8.55
  { // the tall end wall
    const f = wingW(E1), v1 = 3.85, ZG = 13.75
    const door: Hole = { a: -3.05, b: -1.75, t0: 3.5, t1: 7, rise: 0.5 }, high: Hole = { a: -1.2, b: -0.55, t0: ZP, t1: 10.7, rise: 0.2 }
    pierced(brick, f, -V, 0, 0, ZF, [door], N); pierced(brick, f, -v1, 0, ZF, ZG, [high], N)
    pane(brick, f, door, 0.6, null); pane(brick, f, high, 0.25, slate)
    { const g: Surf = (s, t, d) => f(s, t, d - 0.6), q = outline(door, N); poly(win, g, q); if (hi) { bar(slate, g, door.a, door.b, 5.75, 5.87, 0, 0.12, 'lr'); bar(slate, g, -2.45, -2.35, 3.5, 5.75, 0, 0.12, 'bt'); bar(slate, g, door.a, door.a + 0.1, 3.5, 6.5, 0, 0.12, 'lb'); bar(slate, g, door.b - 0.1, door.b, 3.5, 6.5, 0, 0.12, 'rb') } }
    rect(brick, wingN(v1), E0, E1, ZF, ZG); rect(brick, wingS(0), -E1, -E0, RS + 0.25, ZG); rect(brick, wingE(E0), 0, v1, ZF, ZG)
    const dn = wingTop(ZF); quad(brick, dn(-E1, v1, 0), dn(-E0, v1, 0), dn(-E0, V, 0), dn(-E1, V, 0))
    bar(trim, wingN(V), E0 - 0.25, E1 + 0.04, 8.15, 8.45, 0, 0.24); bar(trim, wingN(V), E0 - 0.25, E1 + 0.04, 8.45, ZF, 0, 0.42)
    { // gabled coping
      const c = (E0 + E1) / 2, o = 0.42, a = -0.08, b = v1 + 0.1, z = ZG + 0.08, q = ZG + 0.42, X = (u: number, v: number, h: number): V3 => [...UV(u, v), h]
      quad(slate, X(c + o, b, ZG), X(c + o, a, ZG), X(c + o, a, z), X(c + o, b, z)); quad(slate, X(c - o, a, ZG), X(c - o, b, ZG), X(c - o, b, z), X(c - o, a, z))
      quad(slate, X(c + o, b, z), X(c + o, a, z), X(c, a, q), X(c, b, q)); quad(slate, X(c - o, a, z), X(c - o, b, z), X(c, b, q), X(c, a, q))
      quad(slate, X(c + o, a, ZG), X(c - o, a, ZG), X(c - o, a, z), X(c + o, a, z)); slate.tri(X(c + o, a, z), X(c - o, a, z), X(c, a, q)); quad(slate, X(c - o, b, ZG), X(c + o, b, ZG), X(c + o, b, z), X(c - o, b, z)); slate.tri(X(c - o, b, z), X(c + o, b, z), X(c, b, q))
      quad(slate, X(c - o, a, ZG), X(c + o, a, ZG), X(c + o, b, ZG), X(c - o, b, ZG))
    }
    { // the sloping hood over the door
      const a = -2.75, b = -1.85, z0 = 8.6, z1 = 9.95, d = 0.55; quad(old, f(a, z0, d), f(b, z0, d), f(b, z1, 0.02), f(a, z1, 0.02)); old.tri(f(a, z0, 0), f(a, z0, d), f(a, z1, 0)); old.tri(f(b, z0, d), f(b, z0, 0), f(b, z1, 0)); if (hi) { bar(trim, f, a, b, z0 - 0.22, z0, 0, d, 't') } else quad(old, f(a, z0, 0), f(b, z0, 0), f(b, z0, d), f(a, z0, d)) }
  }
  { // the stump of the city wall, leaning in a little, with the last of its parapet
    const lean = 0.3, lv: [number, number][] = [[0, lean], [4, 0.12], [ZP - 1.6, 0]], F = (u: number, v: number, z: number): V3 => [...UV(u, v), z]
    for (let i = 0; i < 2; i++) { const [z0, a] = lv[i], [z1, b] = lv[i + 1]
      quad(old, F(PU + a, PV + a, z0), F(PU + a, -a * 0.6, z0), F(PU + b, -b * 0.6, z1), F(PU + b, PV + b, z1)); quad(old, F(PU + a, -a * 0.6, z0), F(E1, 0, z0), F(E1, 0, z1), F(PU + b, -b * 0.6, z1)); quad(old, F(E1, PV + a, z0), F(PU + a, PV + a, z0), F(PU + b, PV + b, z1), F(E1, PV + b, z1)) }
    const z0 = ZP - 1.6; rect(brick, wingW(PU), -PV, 0, z0, ZP); rect(brick, wingS(0), -PU, -E1, z0, ZP); rect(brick, wingN(PV), E1, PU, z0, ZP); rect(old, wingTop(ZP), -PU, -E1, 0, PV)
    const f = wingS(0), pw = 0.45, q = wingTop(0)
    // low wall, then the post with its cap
    bar(brick, f, -PU + 0.75, -E1, ZP, 9.35, -pw, 0, 'lrbt', 'k'); bar(slate, f, -PU + 0.75, -E1, 9.35, 9.43, -pw - 0.04, 0.05, 'lr', 'k')
    bar(brick, f, -PU, -PU + 0.75, ZP, 11, -pw, 0, 'bt', 'k'); bar(brick, f, -E1 - 0.32, -E1, 9.43, 11, -pw, 0, 'rbt', 'k')
    for (const [a, b] of [[-PU - 0.06, -PU + 0.81], [-E1 - 0.38, -E1]]) { const o = 0.07, n = -pw - 0.07, z = 11.07, m = -pw / 2, t = 11.35; rect(slate, f, a, b, 11, z, o); quad(slate, f(b, 11, n), f(a, 11, n), f(a, z, n), f(b, z, n)); quad(slate, f(a, z, o), f(b, z, o), f(b, t, m), f(a, t, m)); quad(slate, f(b, z, n), f(a, z, n), f(a, t, m), f(b, t, m)); quad(slate, f(a, 11, n), f(a, 11, o), f(a, z, o), f(a, z, n)); slate.tri(f(a, z, n), f(a, z, o), f(a, t, m)); quad(slate, f(b, 11, o), f(b, 11, n), f(b, z, n), f(b, z, o)); slate.tri(f(b, z, o), f(b, z, n), f(b, t, m)); quad(slate, f(a, 11, n), f(b, 11, n), f(b, 11, o), f(a, 11, o)) }
    // boulders on its two free sides
    const slope = (z: number) => (z < 4 ? lean + ((0.12 - lean) * z) / 4 : z < z0 ? 0.12 * (1 - (z - 4) / (z0 - 4)) : 0)
    const west: Surf = (s, t, d) => wingW(PU)(s, t, d + slope(t)), south: Surf = (s, t, d) => wingS(0)(s, t, d + 0.03 + slope(t) * 0.6 * Math.min(1, Math.max(0, (-s - E1) / (PU - E1))))
    rows(west, -PV + 0.05, 0.02, 0, 6.8, (a, b, z, y) => !(a < -1.25 && y > 1.7 && z < 4.6)); rows(south, -PU, -E1 + 0.1, 0, 5.9)
  }

  // ================ the stairs from the street, on an arch, and the little gatehouse at their foot
  const U0 = 8.3, U1 = 10.5, RW = 0.26, SV0 = 3.45, K0 = 7.3, K1 = 7.95, EV = 9.95, FL = 3.5, FM = 1.3
  const floorAt = (v: number) => (v < SV0 ? FL : v < K0 ? FL - ((FL - FM) * (v - SV0)) / (K0 - SV0) : v < K1 ? FM : Math.max(0.1, FM - ((FM - 0.12) * (v - K1)) / (EV - 0.1 - K1)))
  const LV0 = 1.35 // the landing's rail starts at the stump
  { // sides with the arch cut out
    const crown = 2.5, ax = 6.25, am = 1.35, n = hi ? 12 : 6, arc: P2[] = Array.from({ length: n + 1 }, (_, i) => { const e = (Math.PI / 2) * (1 - i / n); return [am + (ax - am) * Math.sin(e), crown * Math.cos(e) ** 0.9] as P2 }) // from the ground at ax up to the crown at am
    const under = (v: number) => (v > ax ? 0 : crown * Math.max(0, Math.sqrt(Math.max(0, 1 - ((v - am) / (ax - am)) ** 2))) ** 0.9)
    const vs = [...new Set([am, SV0, K0, K1, EV, ...arc.map((q) => q[0])])].filter((v) => v >= am && v <= EV).sort((a, b) => a - b)
    for (const [f, sg] of [[wingW(U1), -1], [wingE(U0), 1]] as [Surf, number][]) for (let i = 0; i + 1 < vs.length; i++) {
      const [a, b] = [vs[i], vs[i + 1]], q: V3[] = [f(sg * a, under(a), 0), f(sg * b, under(b), 0), f(sg * b, floorAt(b), 0), f(sg * a, floorAt(a), 0)]
      if (sg > 0) quad(old, q[0], q[1], q[2], q[3]); else quad(old, q[1], q[0], q[3], q[2])
    }
    const X = (u: number, v: number, z: number): V3 => [...UV(u, v), z]
    for (let i = 0; i < n; i++) { const [a, b] = [arc[i], arc[i + 1]]; quad(old, X(U0, a[0], a[1]), X(U1, a[0], a[1]), X(U1, b[0], b[1]), X(U0, b[0], b[1])) }
    if (hi) for (const f of [wingW(U1)]) for (let i = 0; i < n; i++) { // voussoirs
      const [a, b] = [arc[i], arc[i + 1]], nrm = (q: P2): P2 => { const x = (q[0] - am) / (ax - am), y = q[1] / crown, l = Math.hypot(x / (ax - am), y / crown) || 1; return [x / (ax - am) / l, y / crown / l] }, w = 0.36, e = 0.08, A1: P2 = [a[0] + nrm(a)[0] * w, a[1] + nrm(a)[1] * w], B1: P2 = [b[0] + nrm(b)[0] * w, b[1] + nrm(b)[1] * w], z = (q: P2): P2 => [-q[0], q[1]]
      quad(trim, f(...z(A1), e), f(...z(a), e), f(...z(b), e), f(...z(B1), e)); quad(trim, f(...z(A1), 0), f(...z(A1), e), f(...z(B1), e), f(...z(B1), 0)); quad(trim, f(...z(a), e), f(...z(a), 0), f(...z(b), 0), f(...z(b), e))
    }
    quad(old, X(8.655, EV, 0), X(9.895, EV, 0), X(9.895, EV, 0.12), X(8.655, EV, 0.12))
    // the wall of the stump side, under the landing
    // steps
    const st = (v0: number, v1: number, z0: number, z1: number, m: number) => { for (let i = 0; i < m; i++) { const a = v0 + ((v1 - v0) * i) / m, b = v0 + ((v1 - v0) * (i + 1)) / m, z = z0 - ((z0 - z1) * i) / m, y = z0 - ((z0 - z1) * (i + 1)) / m; quad(old, X(U1 - RW, a, z), X(U0 + RW, a, z), X(U0 + RW, b, z), X(U1 - RW, b, z)); quad(old, X(U1 - RW, b, y), X(U1 - RW, b, z), X(U0 + RW, b, z), X(U0 + RW, b, y)) } }
    st(SV0, K0, FL, FM, hi ? 13 : 5); quad(old, X(U1 - RW, K0, FM), X(U0 + RW, K0, FM), X(U0 + RW, K1, FM), X(U1 - RW, K1, FM)); st(K1, EV, FM, 0.12, hi ? 7 : 3)
    quad(old, X(U1 - RW, PV - 0.05, FL), X(E1, PV - 0.05, FL), X(E1, SV0, FL), X(U1 - RW, SV0, FL)); quad(old, X(U1 - RW, LV0, FL), X(PU - 0.05, LV0, FL), X(PU - 0.05, PV, FL), X(U1 - RW, PV, FL))
    // end of the landing where it meets the stump
    quad(old, X(U1, am, under(am)), X(PU - 0.1, am, under(am)), X(PU - 0.1, am, FL), X(U1, am, FL))
    // rails, pierced with trefoils
    const H = 0.95, rail = (u: number, v0: number, v1: number, holes: number, end = '') => {
      const slope = (floorAt(v1) - floorAt(v0)) / (v1 - v0), z0 = floorAt(v0), Y = (v: number) => z0 + slope * (v - v0), lo = -0.0
      const W1: Surf = (s, t, d) => X(u + RW / 2 + d, -s, Y(-s) + t), E2: Surf = (s, t, d) => X(u - RW / 2 - d, s, Y(s) + t), w = (v1 - v0) / (hi ? holes : 1)
      for (const [f, sg] of [[W1, -1], [E2, 1]] as [Surf, number][]) for (let i = 0; i < (hi ? holes : 1); i++) {
        const c = sg * (v0 + (i + 0.5) * w), a = c - w / 2, b = c + w / 2
        if (!hi) { rect(trim, f, a, b, lo, H); continue }
        const r = 0.13, tre: P2[] = [] // three lobes, the first point at the bottom
        for (let k = 0; k < 3; k++) { const m = -Math.PI / 2 + Math.PI / 3 + (k * 2 * Math.PI) / 3, o: P2 = [c + 0.115 * Math.cos(m), 0.5 + 0.115 * Math.sin(m)]; for (const e of [-1.25, 0, 1.25]) tre.push([o[0] + r * Math.cos(m + e), o[1] + r * Math.sin(m + e)]) }
        // split at the middle: bottom notch between the last and the first lobe, top of the middle lobe
        const iT = tre.reduce((q, p, k) => (p[1] > tre[q][1] ? k : q), 0), bot: P2 = [c, 0.5 - 0.075], right = [bot, ...tre.slice(0, iT + 1)], left = [...tre.slice(iT), bot]
        poly(trim, f, [[c, lo], [b, lo], [b, H], [c, H], ...[...right].reverse()], 0); poly(trim, f, [[c, H], [a, H], [a, lo], [c, lo], ...[...left].reverse()], 0)
        if (sg < 0) rim(trim, f, [...right, ...left.slice(1, -1)], -RW, 0, true)
      }
      const o = 0.07, cp = (p: number, v: number, t: number): V3 => X(p, v, Y(v) + t), a = u + RW / 2 + o, b = u - RW / 2 - o, t0 = H, t1 = H + 0.14
      quad(old, cp(a, v0, t1), cp(b, v0, t1), cp(b, v1, t1), cp(a, v1, t1)); quad(old, cp(a, v1, t0), cp(a, v0, t0), cp(a, v0, t1), cp(a, v1, t1)); quad(old, cp(b, v0, t0), cp(b, v1, t0), cp(b, v1, t1), cp(b, v0, t1)); quad(old, cp(b, v0, t0), cp(a, v0, t0), cp(a, v1, t0), cp(b, v1, t0))
      for (const [v, out] of [[v0, -1], [v1, 1]]) if (end.includes(out < 0 ? 'a' : 'b')) { const c: V3[] = [cp(a, v, t0), cp(b, v, t0), cp(b, v, t1), cp(a, v, t1)], e: V3[] = [cp(u + RW / 2, v, lo), cp(u - RW / 2, v, lo), cp(u - RW / 2, v, H), cp(u + RW / 2, v, H)]; if (out > 0) { quad(old, c[1], c[0], c[3], c[2]); quad(trim, e[1], e[0], e[3], e[2]) } else { quad(old, c[0], c[1], c[2], c[3]); quad(trim, e[0], e[1], e[2], e[3]) } }
    }
    const uo = U1 - RW / 2, ui = U0 + RW / 2
    rail(uo, LV0, SV0, 3, 'a'); rail(uo, SV0, K0, 8); rail(uo, K0, K1, 1); rail(uo, K1, EV, 4)
    rail(ui, V + 0.02, K0, 8, 'a'); rail(ui, K0, K1, 1); rail(ui, K1, EV, 4)
    if (hi) for (const f of [wingW(U1)]) for (const [v0, v1] of [[LV0, SV0], [SV0, K0], [K0, K1], [K1, EV - 0.02]]) { const q: V3[][] = [0, 0.09].map((d) => [[-v1, -0.12], [-v0, -0.12], [-v0, 0.02], [-v1, 0.02]].map(([s, t]) => f(s, floorAt(-s) + t, d))); quad(trim, q[1][0], q[1][1], q[1][2], q[1][3]); quad(trim, q[0][0], q[0][1], q[1][1], q[1][0]); quad(trim, q[1][3], q[1][2], q[0][2], q[0][3]) }

    // the gatehouse
    const g0 = 7.95, g1 = 10.6, h0 = EV, h1 = 11.15, zc = 3.35, zt = 3.95, mid = (g0 + g1) / 2, arch: Hole = { a: mid - 0.62, b: mid + 0.62, t0: 0, t1: 2.95, rise: 0.62 }
    const fN = wingN(h1), fS = wingS(h0), back: Hole = { a: -arch.b, b: -arch.a, t0: 0, t1: 2.95, rise: 0.62 }
    pierced(brick, fN, g0, g1, 0, zc, [arch], N); pierced(brick, fS, -g1, -g0, 0, zc, [back], N); rect(brick, wingW(g1), -h1, -h0, 0, zc); rect(brick, wingE(g0), h0, h1, 0, zc)
    { const q = outline(arch, N); rim(brick, fN, q.slice(1).concat([q[0]]), h0 - h1, 0, true, true) }
    const box = (p: Part, e: number, z0: number, z1: number, bottom = true) => { rect(p, wingN(h1 + e), g0 - e, g1 + e, z0, z1); rect(p, wingS(h0 - e), -g1 - e, -g0 + e, z0, z1); rect(p, wingW(g1 + e), -h1 - e, -h0 + e, z0, z1); rect(p, wingE(g0 - e), h0 - e, h1 + e, z0, z1); if (bottom) { const t = wingTop(z0); quad(p, t(-g1 - e, h1 + e, 0), t(-g0 + e, h1 + e, 0), t(-g0 + e, h0 - e, 0), t(-g1 - e, h0 - e, 0)) } const t = wingTop(z1); quad(p, t(-g1 - e, h0 - e, 0), t(-g0 + e, h0 - e, 0), t(-g0 + e, h1 + e, 0), t(-g1 - e, h1 + e, 0)) }
    box(trim, 0.1, zc, zt - 0.12); box(trim, 0.2, zt - 0.12, zt)
    if (hi) { // the little frieze of arches, drawn as upright ribs
      for (const [f, a, b, k] of [[wingN(h1 + 0.1), g0, g1, 9], [wingS(h0 - 0.1), -g1, -g0, 9], [wingW(g1 + 0.1), -h1, -h0, 4], [wingE(g0 - 0.1), h0, h1, 4]] as [Surf, number, number, number][]) for (let i = 0; i <= k; i++) { const s = a + 0.05 + ((b - a - 0.1) * i) / k; bar(trim, f, s - 0.05, s + 0.05, zc + 0.08, zt - 0.12, 0, 0.08, 't') }
    }
    const e = 0.38, z0 = zt, z1 = zt + 0.1, ze = 5.0, y = (h0 + h1) / 2, R0 = X(g0 + 0.55, y, ze), R1 = X(g1 - 0.55, y, ze), c = (u: number, v: number, z: number) => X(u, v, z), q: P2[] = [[g0 - e, h0 - e], [g1 + e, h0 - e], [g1 + e, h1 + e], [g0 - e, h1 + e]]
    for (let i = 0; i < 4; i++) { const [a, b] = [q[i], q[(i + 1) % 4]]; quad(slate, c(...b, z0), c(...a, z0), c(...a, z1), c(...b, z1)) }
    quad(slate, c(...q[1], z1), c(...q[0], z1), R0, R1); quad(slate, c(...q[3], z1), c(...q[2], z1), R1, R0); slate.tri(c(...q[2], z1), c(...q[1], z1), R1); slate.tri(c(...q[0], z1), c(...q[3], z1), R0)
    quad(slate, c(...q[0], z0), c(...q[1], z0), c(...q[2], z0), c(...q[3], z0))
    if (hi) for (const r of [R0, R1]) { const s = (w: number, z0: number, z1: number) => { for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = (k: number, z: number): V3 => [r[0] + x * w - y * w * k, r[1] + y * w + x * w * k, r[2] + z]; quad(slate, p(-1, z0), p(1, z0), p(1, z1), p(-1, z1)) } quad(slate, [r[0] - w, r[1] - w, r[2] + z1], [r[0] + w, r[1] - w, r[2] + z1], [r[0] + w, r[1] + w, r[2] + z1], [r[0] - w, r[1] + w, r[2] + z1]); quad(slate, [r[0] - w, r[1] + w, r[2] + z0], [r[0] + w, r[1] + w, r[2] + z0], [r[0] + w, r[1] - w, r[2] + z0], [r[0] - w, r[1] - w, r[2] + z0]) }; s(0.05, -0.1, 0.42); s(0.1, 0.42, 0.6) }
  }

  // the tower is floodlit from the ground on all sides; the street side of the wing much less
  const lit = (k: number) => (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : k * (Math.abs(p[0]) < 6.9 && Math.abs(p[1]) < 6.9 ? 1 - 0.22 * Math.min(1, p[2] / 36) : 0.35))
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: brick, material: { ...finish('bayenturm-brick', 0xc5aa85), floodlight: lit(1) } },
    { part: old, material: { ...finish('bayenturm-old-brick', 0xa58a6d), floodlight: lit(1) } },
    { part: trim, material: { ...finish('bayenturm-limestone', 0xd3c3a4), floodlight: lit(1) } },
    { part: basalt, material: { ...finish('bayenturm-basalt', 0x574f49), floodlight: lit(0.9) } },
    { part: win, material: { ...PALETTE.window, color: 0x4d5c66 } },
    { part: slate, material: finish('bayenturm-slate', 0x504e50) },
  ]
  return parts
}

for (const hi of [false, true]) {
  const parts = build(hi), title = 'Bayenturm, Köln'
  const tris = parts.reduce((n, { part }) => n + part.triangles, 0), bytes = writeGlb(title, parts).length
  closeUp(parts, roomFor(tris, hi ? 36000 : 6300, bytes, hi ? 1.42e6 : 248e3))
  const out = writeGlb(title, parts), n = parts.reduce((n, { part }) => n + part.triangles, 0)
  await Bun.write(`${import.meta.dir}/../models/${ID}${hi ? '.detail' : ''}.glb`, out)
  console.log(`${hi ? 'detail' : 'low'}: ${tris} triangles, ${n} closed, ${(out.length / 1000).toFixed(0)} KB`)
}
