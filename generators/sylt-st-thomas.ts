/**
 * St. Thomas, Hörnum, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-st-thomas.ts
 *
 * The church on the dune, 1969-70 by Martin Bernhard Christiansen: whitewashed
 * sand-lime brick, an almost symmetric plan of eleven corners, three gables
 * folded outwards like a ship's bow, and a slate roof that sweeps up to the
 * sail-like tower at the south-west end.
 *
 * Frame: bearing 28.8 (the church's axis is y), origin 8.2908 54.7589. Heights
 * in the code are above 9.2 m NHN; LIFT puts them over the lowest terrain.
 *
 * Sources
 *  - Surface model bDOM20, terrain DGM1, LoD2 building model, aerial:
 *    (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 * - OSM way/128323302 (ODbL), identity; Wikidata Q1471420.
 * - https://de.wikipedia.org/wiki/St._Thomas_(Hörnum): dates, architect, wall
 *   material, folded gables, bell behind the tower's louvres.
 * - Photos, all on https://commons.wikimedia.org/wiki/File:...
 *   Hans G. Oberlack, CC BY 4.0: St.Thomas-Kirche Hörnum 2018 NE, Panorama WSW,
 *   Portal S, S, SW, WSW, Innen Nord; 2024 ESE, Ostfenster, Portal S, S, SSE, SW,
 *   Südwestfenster, W, WNW (.jpg each)
 *   Hörnum Kirche.jpg, Uwe Barghaan, CC BY 3.0
 *   Hörnum St. Thomas Sylt.jpg, Wikiwal, CC BY-SA 4.0
 *   Hörnum St. Thomas.jpg, Optimist4343, CC BY-SA 3.0
 *   St. Thomas, Hörnum.jpg, Tiefenschaerfe, CC BY-SA 4.0
 *
 * Measured: plan (LoD2); roof edges, ridges and tower (surface model, and nine
 *   photos solved together); windows, portal and steps (photos, about 0.15 m).
 * Estimated: depths of reveals and roof edge; the back of the steps.
 * Doubts: the north gable was not photographed from outside and stays plain.
 * Left out: slate courses, snow hooks, a vent pipe, bollards, bench, planting.
 */
import { Part, type V3, cross, sub } from './mesh'
import { PALETTE, finish } from './palette'
import { box, type Face, flat, type Layer, poly, rect, relief, stroke, WHITE, write } from './sylt-st-severin'

const BEARING = 28.8
/** Ground at the walls above the lowest terrain (y = 0); all heights below are above that. */
const LIFT = 0.7
type XY = [number, number]
const cb = Math.cos((BEARING * Math.PI) / 180), sb = Math.sin((BEARING * Math.PI) / 180)
/** Surveyed east and north to the model's frame: y along the church's axis (north-east), x to its right. */
const M = (e: number, n: number): XY => [e * cb - n * sb, e * sb + n * cb]

// The walls' corners, clockwise from the tower's tip.
const RING = 'ABCDEFGHIJK'.split('')
const W: Record<string, XY> = {
  A: M(-10.05, -5.01), B: M(-7.3, -1.31), C: M(-9.92, 3.28), D: M(-5.63, 9.07), E: M(-3.82, 13.57), F: M(0.77, 17.22),
  G: M(6.16, 16.73), H: M(9.82, 12.11), I: M(9.17, 6.24), J: M(6.3, 2.45), K: M(3.84, -4.24),
}
/** The roof's edge over each corner (B: the top of the tower's rear edge). */
const Z: Record<string, number> = { A: 20.45, B: 18.05, C: 3.2, D: 2.45, E: 8.95, F: 2.05, G: 6.95, H: 2.05, I: 8.95, J: 2.45, K: 3.2 }
const X: V3 = [...M(2.4, 10.05), 9.25] // where the ridges cross
const P: V3 = [...M(-3.4, -0.62), 13.05] // where the main ridge meets the tower's back
const BLOW = 9.35 // the west roof's edge at the tower
const OUT = 0.14 // overhang
const T = 0.22 // depth of the roof's copper edge
const FOLD = 0.263 // tan of half the angle a gable is folded by

const minus = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]]
const unit = (a: XY): XY => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l] }
/** Outward normal of the wall from a to b (clockwise ring). */
const normal = (a: XY, b: XY): XY => { const [x, y] = unit(minus(b, a)); return [-y, x] }
const meet = (p: XY, d: XY, q: XY, e: XY): XY => { const k = d[0] * e[1] - d[1] * e[0], s = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / k; return [p[0] + d[0] * s, p[1] + d[1] * s] }
const push = (p: XY, n: XY, d: number): XY => [p[0] + n[0] * d, p[1] + n[1] * d]
/** The corner of the roof's edge: the walls' lines moved out by OUT. */
function corner(prev: XY, at: XY, next: XY): XY {
  const n = normal(prev, at), m = normal(at, next)
  return meet(push(at, n, OUT), minus(at, prev), push(at, m, OUT), minus(next, at))
}

/** A hole: a trapezium with upright sides; heights at u0 and at u1. */
export type Hole = {
  u: [number, number]; lo: [number, number]; hi: [number, number]; depth: number; fill: Part; reveal: Part
  /** The hole goes on past this end (0: at u[0], 1: at u[1], 2: both): no reveal there, and the back starts `shift` further in. */
  open?: { end: 0 | 1 | 2; shift: number }
}
const at = (h: Hole, side: 'lo' | 'hi', u: number) => h[side][0] + ((h[side][1] - h[side][0]) * (u - h.u[0])) / (h.u[1] - h.u[0])
/** A wall from the ground to the line `top`, with holes and their reveals. */
export function wall(part: Part, F: Face, L: number, top: (u: number) => number, holes: Hole[] = [], breaks: number[] = []) {
  const cuts = [0, L, ...breaks, ...holes.flatMap((h) => h.u)].sort((a, b) => a - b).filter((u, i, a) => !i || u - a[i - 1] > 1e-4)
  for (let i = 0; i < cuts.length - 1; i++) {
    const [a, b] = [cuts[i], cuts[i + 1]], m = (a + b) / 2
    let low: [number, number] = [0, 0]
    const piece = (h: [number, number]) => part.quad(F(a, low[0]), F(b, low[1]), F(b, h[1]), F(a, h[0]))
    for (const h of holes.filter((q) => q.u[0] < m && q.u[1] > m).sort((p, q) => p.lo[0] - q.lo[0])) {
      piece([at(h, 'lo', a), at(h, 'lo', b)])
      low = [at(h, 'hi', a), at(h, 'hi', b)]
    }
    piece([top(a), top(b)])
  }
  for (const h of holes) {
    const [u0, u1] = h.u, d = h.depth, i0 = u0 + (h.open?.end === 0 ? h.open.shift : 0), i1 = u1 - (h.open?.end === 1 ? h.open.shift : 0)
    const o = [F(u0, h.lo[0]), F(u1, h.lo[1]), F(u1, h.hi[1]), F(u0, h.hi[0])]
    const q = [F(i0, h.lo[0], d), F(i1, h.lo[1], d), F(i1, h.hi[1], d), F(i0, h.hi[0], d)]
    h.fill.quad(q[0], q[1], q[2], q[3])
    for (let j = 0; j < 4; j++) { if (h.open && (j === 1 || j === 3) && (h.open.end === 2 || j === (h.open.end ? 1 : 3))) continue; const k = (j + 1) % 4; h.reveal.quad(o[j], o[k], q[k], q[j]) }
  }
}

function build(detail: boolean): Layer[] {
  const white = new Part(), slate = new Part(), copper = new Part(), glass = new Part(), oak = new Part(), tile = new Part()
  const up = (p: V3): V3 => [p[0], p[1], p[2] + LIFT]

  // ---- the roof's edge
  const R: Record<string, V3> = {}
  RING.forEach((k, i) => { R[k] = [...corner(W[RING[(i + 10) % 11]], W[k], W[RING[(i + 1) % 11]]), Z[k]] })
  const p2: XY = [P[0], P[1]], ab = normal(W.A, W.B), bp = normal(W.B, p2), axis = minus([X[0], X[1]], p2)
  // the tower's back wall runs from B to P, and its roof edge a little out from it
  R.B = [...meet(push(W.B, ab, OUT), minus(W.B, W.A), push(W.B, bp, OUT), minus(p2, W.B)), Z.B]
  const pe = meet(push(p2, bp, OUT), minus(p2, W.B), p2, axis), s = Math.hypot(pe[0] - p2[0], pe[1] - p2[1]) / Math.hypot(...axis)
  const ridge = (t: number): V3 => [P[0] + axis[0] * t, P[1] + axis[1] * t, P[2] + (X[2] - P[2]) * t - 0.7 * t * (1 - t)] // sags a little
  const PE = ridge(s), mids = [0.25, 0.5, 0.75].map(ridge)
  const cbn = normal(W.B, W.C)
  const BL: V3 = [...meet(push(W.B, cbn, OUT), minus(W.C, W.B), W.B, minus(W.A, W.B)), BLOW - 0.05]

  /** One smooth roof face: its triangles over shared points, top and underside. */
  const sheet = (pts: V3[], tris: number[][], smooth: boolean) => {
    const n: V3[] = pts.map(() => [0, 0, 0])
    const face = tris.map((t) => { const c = cross(sub(pts[t[1]], pts[t[0]]), sub(pts[t[2]], pts[t[0]])); return c[2] < 0 ? { t: [t[0], t[2], t[1]], c: c.map((v) => -v) as V3 } : { t, c } })
    for (const { t, c } of face) for (const i of t) for (const k of [0, 1, 2]) n[i][k] += c[k]
    const nn = n.map((v) => { const l = Math.hypot(...v) || 1; return v.map((q) => q / l) as V3 })
    for (const { t } of face) {
      const [a, b, c] = t.map((i) => up(pts[i]))
      slate.tri(a, b, c, undefined, undefined, undefined, smooth ? (t.map((i) => nn[i]) as V3[]) : undefined)
      const d = (p: V3): V3 => [p[0], p[1], p[2] - T]
      copper.tri(d(a), d(c), d(b))
    }
  }
  const [m1, m2, m3] = mids
  sheet([R.A, R.K, R.J, X, m3, m2, m1, PE, R.B], [[2, 3, 4], [2, 4, 5], [1, 2, 5], [1, 5, 6], [1, 6, 7], [1, 7, 8], [1, 8, 0]], true)
  sheet([R.C, R.D, X, m3, m2, m1, PE, P, BL], [[1, 2, 3], [1, 3, 4], [0, 1, 4], [0, 4, 5], [0, 5, 6], [0, 6, 7], [0, 7, 8]], true)
  for (const [a, b] of ['DE', 'EF', 'FG', 'GH', 'HI', 'IJ']) sheet([R[a], R[b], X], [[0, 1, 2]], false)
  // the copper edge all round
  const edge = (a: V3, b: V3) => copper.quad(...([b, a, a, b].map((p, i) => up([p[0], p[1], p[2] - (i < 2 ? T : 0)])) as [V3, V3, V3, V3]))
  for (const [a, b] of ['AB', 'CD', 'DE', 'EF', 'FG', 'GH', 'HI', 'IJ', 'JK', 'KA']) edge(R[a], R[b])
  edge(R.B, PE); edge(BL, R.C)
  if (detail) {
    // rolls on the ridges and the valleys' lead: a low strip lifted off the slates
    const cap = (a: V3, b: V3, w: number) => {
      const d = unit([b[0] - a[0], b[1] - a[1]]), n: XY = [-d[1], d[0]]
      const q = (p: V3, k: number, z: number): V3 => up([p[0] + n[0] * k, p[1] + n[1] * k, p[2] + z])
      for (const g of [-1, 1]) poly(slate, [q(a, 0, 0.07), q(b, 0, 0.07), q(b, g * w, -w * 1.1), q(a, g * w, -w * 1.1)], [n[0] * g, n[1] * g, 1])
    }
    const near = (k: string, t: number): V3 => [0, 1, 2].map((i) => R[k][i] + (X[i] - R[k][i]) * t) as V3
    for (const k of 'EGI') cap(near(k, 0), X, 0.13)
    for (const [a, b] of [[X, m3], [m3, m2], [m2, m1], [m1, PE]]) cap(a, b, 0.13)
  }

  // ---- the walls
  const F: Record<string, { F: Face; L: number }> = {}
  /** The wall from a to b, u from a's corner, seen from outside running to the right: b lies left of a. */
  const line = (a: string, b: string) => {
    const L = Math.hypot(...minus(W[a], W[b])), d = unit(minus(W[a], W[b])) // from b to a runs to the right seen from outside
    const f = flat(W[b][0], W[b][1], d[0], d[1])
    return { L, d, F: ((u, z, q = 0) => f(u, z + LIFT, q)) as Face }
  }
  const wallTop = (a: string, b: string, L: number, d: XY, za = R[a], zb = R[b]) => (u: number) => {
    const p = push(W[b], d, u), e = minus([za[0], za[1]], [zb[0], zb[1]]), l = Math.hypot(...e)
    const t = ((p[0] - zb[0]) * e[0] + (p[1] - zb[1]) * e[1]) / l / l
    return zb[2] + (za[2] - zb[2]) * t - 0.12
  }
  const W2 = 'AB BC CD DE EF FG GH HI IJ JK KA'.split(' ')
  for (const w of W2) F[w] = line(w[0], w[1])
  const ground = (f: Face): Face => (u, z, q) => f(u, z === 0 ? -LIFT : z, q)
  const make = (w: string, holes: Hole[], za?: V3, zb?: V3) => {
    const l = line(w[0], w[1])
    wall(white, ground(l.F), l.L, wallTop(w[0], w[1], l.L, l.d, za, zb), holes)
    return l
  }
  const bars = (f: Face, d: number, a: [number, number], b: [number, number], w = 0.055, part = oak) => stroke(part, (u, z, q = 0) => f(u, z, d + q), a, b, w, 0.07, 0.02)

  // South wall of the tower: two louvres under the slope, one white post between
  const louvre = (w: string, u: [number, number], lo: [number, number], hi: [number, number]) => {
    const h: Hole = { u, lo, hi, depth: 0.12, fill: slate, reveal: white }, f = F[w].F
    after.push(() => {
      if (detail) for (let z = Math.min(...lo) + 0.2; z < Math.max(...hi) - 0.12; z += 0.24) {
        // a slat, cut to the slanted head and sill
        const inside = (v: number) => z > at(h, 'lo', v) + 0.06 && z < at(h, 'hi', v) - 0.06
        let a = NaN, b = NaN
        for (let i = 0; i <= 40; i++) { const v = u[0] + ((u[1] - u[0]) * i) / 40; if (inside(v)) { if (isNaN(a)) a = v; b = v } }
        if (b - a > 0.08) relief(slate, (v, q, e = 0) => f(v, q, 0.12 + e), rect(a, b, z - 0.05, z + 0.05), 0.07)
      }
      // copper sill
      stroke(copper, f, [u[0] - 0.05, lo[0] - 0.05], [u[1] + 0.05, lo[1] - 0.05], 0.1, 0.09, 0)
    })
    return h
  }
  const after: (() => void)[] = []
  make('KA', [louvre('KA', [0.78, 1.56], [10.0, 10.75], [18.1, 17.15]), louvre('KA', [1.84, 2.58], [11.02, 11.75], [16.8, 15.9])])
  // The tower's west wall: one louvre, three tall lancets
  /** From B's corner. */
  const tall: Hole[] = [[0.12, 0.78, 8.9, 8.5], [1.33, 1.99, 8.1, 7.7], [2.52, 3.18, 7.3, 6.9]].map(([a, b, h0, h1]) => ({ u: [a, b], lo: [0.62, 0.62], hi: [h0, h1], depth: 0.2, fill: glass, reveal: white }))
  make('AB', [louvre('AB', [2.68, 3.32], [10.72, 10.2], [17.85, 18.3]), ...tall])
  for (const h of tall) {
    const f = F.AB.F, [a, b] = h.u
    relief(slate, (u, z, q = 0) => f(u, z, 0.2 + q), rect(a, b, 4.2, 4.82), 0.13)
    const zs = detail ? [1.75, 2.95, 6.0, 7.1, 8.15] : []
    for (const z of zs) if (z < h.hi[1] - 0.25) bars(f, 0.2, [a, z], [b, z])
    if (detail) { for (const u of [a + 0.03, b - 0.03]) bars(f, 0.2, [u, 0.62], [u, at(h, 'hi', u) - 0.02]); bars(f, 0.2, [a, h.hi[0] - 0.04], [b, h.hi[1] - 0.04]) }
    stroke(copper, f, [a - 0.04, 0.58], [b + 0.04, 0.58], 0.08, 0.06, 0)
  }
  // West nave wall, up to the tower
  make('BC', [], BL, R.C)
  // The tower's back, over the west roof
  {
    const dir = minus(p2, W.B), n = bp, top = (t: number): V3 => [W.B[0] + dir[0] * t, W.B[1] + dir[1] * t, 0]
    const e = minus([PE[0], PE[1]], [R.B[0], R.B[1]]), el = Math.hypot(...e)
    const zt = (p: V3) => { const t = ((p[0] - R.B[0]) * e[0] + (p[1] - R.B[1]) * e[1]) / el / el; return R.B[2] + (PE[2] - R.B[2]) * t - 0.12 }
    const a = top(0), b = top(1)
    poly(white, [up([a[0], a[1], BLOW - 0.6]), up([b[0], b[1], P[2] - 0.6]), up([b[0], b[1], zt(b)]), up([a[0], a[1], zt(a)])], [n[0], n[1], 0])
  }
  // The two bands of small panes under the eaves, following their slope
  for (const [w, low] of [['CD', 0], ['JK', 1]] as [string, number][]) {
    const l = F[w], L = l.L, a = low ? 0.34 : 0.4, b = low ? L - 0.4 : L - 0.34 // CD: u from D; JK: u from K
    const u: [number, number] = [a, b], z = (v: number) => (low ? 1 - v / L : v / L) * 0.75
    const h: Hole = { u, lo: [1.42 + z(a), 1.42 + z(b)], hi: [2.02 + z(a), 2.02 + z(b)], depth: 0.16, fill: glass, reveal: white }
    make(w, [h])
    const f = l.F, n = detail ? 8 : 4
    for (let i = detail ? 0 : 1; i <= (detail ? n : n - 1); i++) { const v = Math.min(b - 0.03, Math.max(a + 0.03, a + ((b - a) * i) / n)); bars(f, 0.16, [v, at(h, 'lo', v)], [v, at(h, 'hi', v)], detail ? 0.07 : 0.1) }
    if (detail) for (const [k, q] of [['lo', 0.03], ['hi', -0.03]] as ['lo' | 'hi', number][]) bars(f, 0.16, [a, at(h, k, a) + q], [b, at(h, k, b) + q])
    stroke(copper, f, [a - 0.06, h.lo[0] - 0.05], [b + 0.06, h.lo[1] - 0.05], 0.09, 0.07, 0)
  }

  // ---- the gables, folded like a keel: windows on both sides of the fold rise with the verge
  const gableWall = (w: string, foldAtStart: boolean, kind: 'portal' | 'windows' | 'plain') => {
    // u from the fold, whichever side it lies on
    const l = F[w], v = (u: number) => (foldAtStart ? u : l.L - u)
    const hole = (a: number, b: number, lo: number, ha: number, hb: number, depth: number, fill = glass): Hole => (foldAtStart ? { u: [a, b], lo: [lo, lo], hi: [ha, hb], depth, fill, reveal: white } : { u: [l.L - b, l.L - a], lo: [lo, lo], hi: [hb, ha], depth, fill, reveal: white })
    const holes: Hole[] = []
    if (kind !== 'plain') {
      holes.push(hole(0.4, 0.89, 3.78, 7.3, 6.6, 0.18), hole(1.37, 1.87, 3.78, 6.02, 5.32, 0.18))
      if (kind === 'windows') holes.push(hole(0.4, 0.89, 0.95, 2.78, 2.78, 0.18), hole(1.37, 1.87, 0.95, 2.78, 2.78, 0.18))
    }
    const f = l.F
    const box4 = holes.slice()
    make(w, kind === 'portal' ? [...holes, portalHole(w, foldAtStart)] : holes)
    for (const h of box4) {
      const [a, b] = h.u, upper = h.lo[0] > 3
      for (const z of upper ? [4.72, 5.7] : [1.6, 2.22]) if (z < Math.min(...h.hi) - 0.2) bars(f, 0.18, [a, z], [b, z], detail ? 0.055 : 0.08)
      if (detail) { for (const u of [a + 0.025, b - 0.025]) bars(f, 0.18, [u, h.lo[0]], [u, at(h, 'hi', u) - 0.02], 0.05); bars(f, 0.18, [a, h.hi[0] - 0.03], [b, h.hi[1] - 0.03], 0.05) }
      stroke(copper, f, [a - 0.05, h.lo[0] - 0.04], [b + 0.05, h.lo[0] - 0.04], 0.08, 0.07, 0)
    }
    if (kind === 'portal') {
      // sidelight and transom bars, the boarded leaf and a ship's lantern
      const D = 0.24, i0 = D * FOLD, g: Face = (u, z, q = 0) => f(u, z, D + q)
      const span = (a: number, b: number, z0: number, z1: number) => rect(Math.min(v(a), v(b)), Math.max(v(a), v(b)), z0, z1)
      const r = (a: number, b: number, c: number, d: number, out: number, part: Part) => relief(part, g, span(a, b, c, d), out, 0.03)
      r(i0, 1.2, 0.42, 2.28, 0.07, oak)
      r(i0, 1.88, 2.28, 2.4, 0.11, oak); r(1.2, 1.3, 0.42, 2.86, 0.11, oak); r(i0, i0 + 0.06, 2.4, 2.86, 0.11, oak)
      if (detail) {
        r(1.8, 1.88, 0.42, 2.86, 0.1, oak); r(i0, 1.88, 2.8, 2.86, 0.1, oak); r(1.3, 1.88, 1.36, 1.44, 0.1, oak)
        for (let i = 0; i < 6; i++) { const u = i0 + 0.05 + i * 0.185; r(u, u + 0.155, 0.46, 2.24, 0.1, oak) }
        r(i0 + 0.1, i0 + 0.16, 1.15, 1.7, 0.22, slate); r(i0 + 0.07, i0 + 0.31, 1.42, 1.5, 0.25, slate)
      }
      const c = 2.36, q = (a: number, b: number, z0: number, z1: number, o: number, part: Part) => relief(part, f, span(c + a, c + b, z0, z1), o)
      q(-0.16, 0.16, 2.12, 2.24, 0.34, slate); q(-0.16, 0.16, 2.54, 2.66, 0.34, slate); q(-0.12, 0.12, 2.24, 2.54, 0.29, detail ? glass : slate); q(-0.08, 0.08, 2.66, 2.78, 0.24, slate)
    }
  }
  const portalHole = (w: string, start: boolean): Hole => {
    const L = F[w].L, side = (z: number): [number, number] => [z, z]
    return start ? { u: [0, 1.88], lo: side(0.4), hi: side(2.86), depth: 0.24, fill: glass, reveal: white, open: { end: 0, shift: 0.24 * FOLD } } : { u: [L - 1.88, L], lo: side(0.4), hi: side(2.86), depth: 0.24, fill: glass, reveal: white, open: { end: 1, shift: 0.24 * FOLD } }
  }
  gableWall('DE', true, 'portal'); gableWall('EF', false, 'portal')
  gableWall('FG', true, 'plain'); gableWall('GH', false, 'plain')
  gableWall('HI', true, 'windows'); gableWall('IJ', false, 'windows')
  for (const g of after) g()

  // ---- two tiled steps folded round the portal
  {
    const nd = normal(W.D, W.E), nf = normal(W.E, W.F), dd = unit(minus(W.D, W.E)), df = unit(minus(W.F, W.E))
    const ring = (o: number, w: number, z: number): V3[] => {
      const tip = meet(push(W.E, nd, o), dd, push(W.E, nf, o), df)
      const a = push(push(W.E, nd, o), dd, w), b = push(push(W.E, nf, o), df, w), a0 = push(push(W.E, nd, -0.3), dd, w), b0 = push(push(W.E, nf, -0.3), df, w), e0 = push(W.E, unit([nd[0] + nf[0], nd[1] + nf[1]]), -0.31)
      return [a, tip, b, b0, e0, a0].map((p) => [p[0], p[1], z] as V3).reverse()
    }
    for (const [o, w, z] of [[1.25, 2.95, 0.18], [0.92, 2.6, 0.33]]) {
      const r0 = ring(o, w, 0), r1 = ring(o, w, z + LIFT)
      tile.loft([r0, r1])
      tile.quad(r1[2], r1[3], r1[4], r1[1]); tile.quad(r1[1], r1[4], r1[5], r1[0])
    }
  }
  if (detail) {
    // rain pipes with their hoppers in the four re-entrant corners, and copper lamps at the bands' ends
    for (const k of 'DFHJ') {
      const i = RING.indexOf(k), n = unit([0, 1].map((q) => normal(W[RING[i - 1]], W[k])[q] + normal(W[k], W[RING[(i + 1) % 11]])[q]) as XY), c = push(W[k], n, 0.17), z = Z[k] - 0.12 + LIFT
      box(slate, c[0] - 0.05, c[0] + 0.05, c[1] - 0.05, c[1] + 0.05, 0, z - 0.3); box(slate, c[0] - 0.12, c[0] + 0.12, c[1] - 0.12, c[1] + 0.12, z - 0.34, z, true)
    }
    for (const [w, u] of [['CD', F.CD.L - 0.16], ['JK', 0.16]] as [string, number][]) relief(copper, F[w].F, [[u - 0.13, 1.92], [u + 0.13, 1.92], [u, 2.16]], 0.18)
  }
  return [
    { part: white, material: WHITE }, { part: slate, material: finish('slate', 0x625f61) }, { part: copper, material: finish('weathered-copper', 0x6d8b7e) },
    { part: glass, material: PALETTE.window }, { part: oak, material: finish('weathered-oak', 0xa3988e) }, { part: tile, material: finish('red-tile', 0xa9604f) },
  ]
}
if (import.meta.main) for (const detail of [false, true]) await write('sylt-st-thomas', 'St. Thomas, Hörnum', detail, build(detail), { bearing: BEARING, elevation: 0, height: 20.6 })
