/**
 * Deutschlandhaus, Essen, Lindenallee 10 (Jacob Koerfer, 1928-29): a ten-storey sandstone tower
 * between two wings with rounded ends, round a court with a glazed arcade (Lindengalerie, 1990).
 *
 * Sources
 * - OSM ways 27386317 (outline), 314251222 (tower), 336737809 (arcade), https://www.openstreetmap.org/way/27386317 (ODbL)
 * - DOM (1 m), DGM, DOP and LoD2 of Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0,
 *   https://www.opengeodata.nrw.de/produkte/geobasis/
 * - https://de.wikipedia.org/wiki/Deutschlandhaus_(Essen) (CC BY-SA 4.0): ten storeys, 37.4 m, wings 22 m
 * Photos (Wikimedia Commons)
 * - Deutschlandhaus-Essen-2026.jpg (CC BY-SA 4.0) and -2021.jpg (CC BY-SA 3.0), Tuxyso: front
 * - Essen - Deutschlandhaus (49393953033).jpg and (49394630487).jpg, Fred Romero, CC BY 2.0: from the east
 * - Essen, Deutschlandhaus.jpg, Wiki05, CC BY-SA 3.0, 2013: from above, front, west and roof
 * - Deutschlandhaus, Essen 03.JPG, Wiki05, CC BY-SA 3.0, 2013: court and tower rear through the arcade glass
 * - Deutschlandhaus, Essen.jpg, Wiki05, CC0, 2013: night
 * - 20181006 124 essen.jpg, Jean Housen, CC BY-SA 4.0, 2018: front at night, floodlights and lit shops
 * - Essen-Stadtkern, Deutschlandhaus.jpg, Wiki05, CC0: front in sun
 * - Essen innenstadt 21.07.2013 09-25-14.jpg and 09-25-22.jpg, Dirk Ingo Franke, CC BY 3.0: from the south-west
 * - Deutschlandhaus Essen Jacob Koerfer 1928.jpg, Jesse Krauss, public domain, 2006: from the south-east
 *
 * Measured
 * - Outline (OSM, checked with DOM and DOP); roofs, setbacks, court and street levels (DOM, DGM).
 * - Window rows and columns of the tower and of the rounded ends, canopy, clocks and letters:
 *   cameras fitted to the photos (about 0.3 m; the east photo about 0.5 m).
 * Estimated
 * - Depth of reveals and ledges, roof units, the arcade's vault, floodlight strength (two night photos).
 * Not photographed, so continued in the neighbouring rhythm
 * - The north end, the north-east and north-west corners, the far part of the straight east front and
 *   its ground floor, the grouping of the west bay's windows and its ground floor, parts of the court.
 *
 * The clocks and the arcade's sign over the door are not lit (the sign was, in 2013 and 2018), and the sign is drawn without its word.
 * Left out: shop signs (tenants change), the yellow tube under the podium coping (2006 and 2013, gone
 * in newer photos), ducts on the roof, trees.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'essen-deutschlandhaus'
/** Heights below are above 81.0 m a.s.l.; bearing 328.3, so the tower front looks to model south. */
const LIFT = -2.7, FOOT = -LIFT

type XY = [number, number]

// ===== Triangulation (from batch/schwerin's schwerin-rathaus.ts) ============
const area = (r: XY[]) => r.reduce((a, p, i) => a + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0)
const orient = (r: XY[], ccw: boolean) => (area(r) > 0 === ccw ? r : [...r].reverse())
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < -1e-12 && d3 * d4 < -1e-12
}
const onSeg = (p: XY, a: XY, b: XY) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (l < 1e-12 || Math.abs(crossP(a, b, p)) / l > 1e-7) return false
  const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l)
  return t > 1e-9 && t < 1 - 1e-9
}
function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const hs = holes.map((h) => orient(h, false)).sort((a, b) => Math.max(...b.map((p) => p[0])) - Math.max(...a.map((p) => p[0])))
  hs.forEach((h, hi) => {
    const others = hs.slice(hi + 1)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j], d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of [ring, h, ...others]) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if ((c[0] === b[0] && c[1] === b[1]) || (e[0] === b[0] && e[1] === b[1])) continue
        if (segX(a, b, c, e)) ok = false
      }
      {
        // the bridge must leave b into the polygon's interior wedge (matters where b is a bridge's duplicate)
        const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
        const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
        if (crossP(pv, b, nx) > 0 ? !(l1 && l2) : !(l1 || l2)) ok = false
      }
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && q !== a && q !== b && !(q[0] === b[0] && q[1] === b[1]) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best
    const hr = [...h.slice(i), ...h.slice(0, i), h[i]]
    ring = [...ring.slice(0, j + 1), ...hr, ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c) || onSeg(p, c, a)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      // drop a degenerate (collinear) vertex, or give up loudly
      const k = idx.findIndex((_, k2) => Math.abs(crossP(ring[idx[(k2 + idx.length - 1) % idx.length]], ring[idx[k2]], ring[idx[(k2 + 1) % idx.length]])) <= 1e-9)
      if (k < 0) throw new Error(`triangulate: stuck with ${JSON.stringify(idx.map((i) => ring[i].map((v) => +v.toFixed(3))))}`)
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(ring[idx[0]], ring[idx[1]], ring[idx[2]]) > 1e-9) tris.push(idx.map((i) => ring[i]))
  return tris
}

// ===== Drawing =====
const at = (p: XY, z: number): V3 => [p[0], p[1], z]
const lerp = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const dist = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** Outward normal of a run walked with the building on its left. */
const out = (a: XY, b: XY): XY => { const l = dist(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A wall line in plan: points along it by distance, moved out by `d` with mitred corners. */
class Line {
  s: number[] = [0]; n: XY[]
  constructor(public p: XY[]) {
    for (let i = 1; i < p.length; i++) this.s.push(this.s[i - 1] + dist(p[i - 1], p[i]))
    this.n = p.map((q, i) => {
      const a = i ? out(p[i - 1], q) : null, b = i < p.length - 1 ? out(q, p[i + 1]) : null
      if (!a || !b) return (a ?? b)!
      const k = 1 + a[0] * b[0] + a[1] * b[1]
      return [(a[0] + b[0]) / k, (a[1] + b[1]) / k]
    })
  }
  get len() { return this.s[this.s.length - 1] }
  at(s: number, d = 0): XY {
    let i = 0
    while (i < this.p.length - 2 && this.s[i + 1] <= s) i++
    const t = (s - this.s[i]) / (this.s[i + 1] - this.s[i]), q = (k: number): XY => [this.p[k][0] + this.n[k][0] * d, this.p[k][1] + this.n[k][1] * d]
    return lerp(q(i), q(i + 1), t)
  }
  /** The points from s0 to s1, the corners between them included. */
  run(s0 = 0, s1 = this.len, d = 0): XY[] { return [s0, ...this.s.filter((v) => v > s0 + 0.01 && v < s1 - 0.01), s1].map((v) => this.at(v, d)) }
  /** Where the line passes the height y (or x) in plan. */
  where(axis: 0 | 1, v: number) { for (let s = 0; s < this.len; s += 0.02) if ((this.at(s)[axis] - v) * (this.at(s + 0.02)[axis] - v) <= 0) return s + 0.01; throw new Error('where') }
}
function pane(p: Part, a: XY, b: XY, z0: number, z1: number) { if (z1 - z0 > 1e-4) p.quad(at(a, z0), at(b, z0), at(b, z1), at(a, z1)) }
function strip(p: Part, q: XY[], z0: number, z1: number, back = false) { for (let i = 0; i + 1 < q.length; i++) back ? pane(p, q[i + 1], q[i], z0, z1) : pane(p, q[i], q[i + 1], z0, z1) }
/** A level surface between an outer and an inner run with the same corners. */
function deck(p: Part, o: XY[], i: XY[], z: number, up: boolean) { for (let k = 0; k + 1 < o.length; k++) up ? p.quad(at(o[k], z), at(o[k + 1], z), at(i[k + 1], z), at(i[k], z)) : p.quad(at(o[k + 1], z), at(o[k], z), at(i[k], z), at(i[k + 1], z)) }
type RailOpts = { top?: boolean; bottom?: boolean; inner?: boolean | number; ends?: boolean }
/** A box along a line, from d0 to d1 outside it. */
function rail(p: Part, l: Line, s0: number, s1: number, d0: number, d1: number, z0: number, z1: number, o: RailOpts = {}) {
  const a = l.run(s0, s1, d1), b = l.run(s0, s1, d0), e = a.length - 1
  strip(p, a, z0, z1)
  if (o.top !== false) deck(p, a, b, z1, true)
  if (o.bottom !== false) deck(p, a, b, z0, false)
  if (o.inner !== undefined && o.inner !== false) strip(p, b, typeof o.inner === 'number' ? o.inner : z0, z1, true)
  if (o.ends !== false) { pane(p, b[0], a[0], z0, z1); pane(p, a[e], b[e], z0, z1) }
}
function cap(p: Part, poly: XY[], z: number, up = true, holes: XY[][] = []) { for (const [a, b, c] of triangulate(poly, holes)) up ? p.tri(at(a, z), at(b, z), at(c, z)) : p.tri(at(a, z), at(c, z), at(b, z)) }
function prism(p: Part, poly: XY[], z0: number, z1: number, o: { top?: Part | false; bottom?: boolean } = {}) {
  const q = orient(poly, true)
  q.forEach((a, i) => pane(p, a, q[(i + 1) % q.length], z0, z1))
  if (o.top !== false) cap(o.top ?? p, q, z1)
  if (o.bottom) cap(p, q, z0, false)
}

type Win = { s0: number; s1: number; lights: number }
type Row = { z0: number; z1: number; wins: Win[]; depth?: number; kind?: 'court' | 'tower' | 'shop' | 'street'; every?: number; first?: number }

// ===== Plan (OSM way 27386317; upper walls and roof edges from DOP and DOM) =====
const X0 = -2.7, X1 = 9.35, Y0 = -50, Y1 = -28.07 // the tower
const E_POD0 = new Line([[X1, -45.9], [10.56, -45.75], [12.2, -46.25], [14.56, -46.62], [16.33, -46.42], [18.41, -45.71], [20.21, -44.6], [21.7, -42.9], [22.75, -40.9], [23.3, -38.74], [23.5, -36], [23.55, -28]])
const W_POD0 = new Line([[-23.76, 7.5], [-23.76, -4.38], [-22.85, -13.17], [-21.91, -20.22], [-20.11, -29.67], [-17.54, -39.02], [-16.7, -41.3], [-15.6, -43.2], [-14.1, -44.75], [-12.31, -45.85], [-10.2, -46.55], [-7.81, -46.7], [-5.3, -46.3], [-3.6, -45.55], [X0, -45.5]])
const E_UP0 = new Line([[X1, -42.7], [10.3, -42.7], [12.2, -43.05], [14.8, -43.35], [16.75, -43.2], [18.5, -42.55], [19.8, -41.1], [20.65, -38.9], [21.0, -35.7], [20.9, -31], [20.75, -28]])
const W_UP0 = new Line([[-21.3, 7.5], [-21.5, 3], [-21.45, -1.1], [-20.9, -8.1], [-20.08, -16.65], [-19.15, -22.95], [-17.95, -28.85], [-16.5, -34.25], [-14.95, -38.8], [-13.75, -41.2], [-11.5, -43.05], [-8.8, -44.15], [-6.1, -43.8], [-4.0, -42.75], [X0, -42.7]])
const E_MAIN = new Line([[23.6, -28], [23.6, 26]])
const NORTH0 = new Line([[23.6, 26], [23.75, 35.3], [23.1, 37.4], [21.95, 38.7], [20.3, 39.55], [-19.26, 48.0], [-21.35, 47.3], [-23.2, 45.9], [-24.2, 43.27], [-24.4, 26.6]])
const N_TOP0 = new Line([[23.6, 26], [20.75, 26], [20.75, 34.4], [20.5, 35.9], [19.4, 37.05], [-18.8, 45.1], [-20.0, 45.2], [-20.95, 44.3], [-21.3, 43], [-21.3, 7.5]])
const BAY = new Line([[-23.2, 26.6], [-25.1, 26.6], [-25.1, 7.5], [-21.2, 7.5]])
const COURT = new Line([[-1.72, -28.07], [-3.14, -20.65], [-5.24, -4.07], [-4.71, 28.75], [7.88, 25.91], [7.56, -28.07]])
const TOWER = new Line([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, Y0]]), TW = X1 - X0, TD = Y1 - Y0
/** Street level round the building (DGM), in the heights used here. */
const ground = (p: XY) => {
  const f = (t: [number, number][], y: number) => { for (let i = 1; i < t.length; i++) if (y <= t[i][0] || i === t.length - 1) { const k = Math.min(1, Math.max(0, (y - t[i - 1][0]) / (t[i][0] - t[i - 1][0]))); return t[i - 1][1] + (t[i][1] - t[i - 1][1]) * k } return 0 }
  const w = f([[-45, 5.85], [-30, 5.3], [0, 4.35], [20, 3.75], [45, 3.05]], p[1]), e = f([[0, 6.1], [40, 5.8]], p[1])
  return w + (e - w) * Math.min(1, Math.max(0, (p[0] + 24) / 48))
}

const ROOF = 27.75, POD = 14.25, TOP = 44.45, LIP = 9.95
const FLOORS: [number, number][] = [[14.7, 16.7], [18.1, 20.1], [21.5, 23.5], [24.9, 26.9]], FIRST: [number, number] = [11.2, 13.3]

/** Drops the corners of a line that lie within `tol` of the chord past them. */
function thin(p: XY[], tol: number): XY[] {
  let far = 0, k = 0
  const a = p[0], b = p[p.length - 1], n = out(a, b)
  p.forEach((q, i) => { const d = Math.abs((q[0] - a[0]) * n[0] + (q[1] - a[1]) * n[1]); if (d > far) { far = d; k = i } })
  return far <= tol ? [a, b] : [...thin(p.slice(0, k + 1), tol).slice(0, -1), ...thin(p.slice(k), tol)]
}

function build(detail: boolean) {
  const [NORTH, N_TOP] = [NORTH0, N_TOP0].map((l, k) => (detail ? l : new Line(l.p.filter((_, i) => i !== 2 + k && i !== 6)))) // same corners on both, so the steps keep in line
  const [E_UP, E_POD, W_UP, W_POD] = [E_UP0, E_POD0, W_UP0, W_POD0].map((l) => new Line(thin(l.p, detail ? 0.03 : 0.42)))
  let had = 0
  const mark = (n: string) => { if (process.env.PLAIN) { const t = [stone, wing, glass, white, dark, gold].reduce((a, p) => a + p.triangles, 0); console.log(n, t - had); had = t } }
  const stone = new Part(), wing = new Part(), glass = new Part(), white = new Part(), dark = new Part(), gold = new Part()

  /** One window: glass set back in the wall, with its white frame. */
  const window = (wall: Part, l: Line, w: Win, r: Row) => {
    const D = r.depth ?? 0.22, { z0, z1 } = r
    const f = l.run(w.s0, w.s1), b = l.run(w.s0, w.s1, -D), e = f.length - 1
    strip(glass, b, z0, z1)
    const side = detail && !r.kind ? white : wall // the frames' white shows at the sides of the wide windows
    pane(side, f[0], b[0], z0, z1); pane(side, b[e], f[e], z0, z1); deck(wall, f, b, z0, true); deck(wall, f, b, z1, false)
    if (!detail) return
    const bar = (s: number, t: number, a: number, c: number, p = white, k = 0.09) => rail(p, l, s, t, -D, -D + k, a, c, { ends: false })
    const up = (s: number, h: number, a = z0, c = z1, p = white) => rail(p, l, s - h, s + h, -D, -D + 0.09, a, c, { top: false, bottom: false })
    if (r.kind === 'street') { up((w.s0 + w.s1) / 2, 0.06, z0, z1, dark); bar(w.s0, w.s1, z1 - 1.0, z1 - 0.88, dark, 0.07); return }
    if (r.kind === 'shop') {
      const n = w.lights, W = w.s1 - w.s0
      for (let i = 0; i <= n; i++) up(Math.min(w.s1 - 0.05, Math.max(w.s0 + 0.05, w.s0 + (W * i) / n)), 0.05, z0, z1, dark)
      bar(w.s0, w.s1, z1 - 1.15, z1 - 1.05, dark, 0.07)
      return
    }
    if (r.kind === 'tower') { bar(w.s0, w.s1, z1 - 0.44, z1 - 0.28); return }
    const n = w.lights, W = w.s1 - w.s0
    for (let i = 1; i < n; i++) up(w.s0 + (W * i) / n, 0.07)
    if (r.kind !== 'court') bar(w.s0, w.s1, z1 - 0.6, z1 - 0.48, white, 0.07)
  }
  /** A wall along a line from h0 to h1 (or a level at each point) with rows of windows. */
  const facade = (wall: Part, l: Line, h0: number, h1: number, rows: Row[], sill = true) => {
    let z = h0
    for (const r of rows) {
      strip(wall, l.run(), z, r.z0); z = r.z1
      const D = r.depth ?? 0.22, first = r.wins[0], last = r.wins[r.wins.length - 1]
      if (first.s0 > 0.02) strip(wall, l.run(0, first.s0), r.z0, r.z1)
      if (last.s1 < l.len - 0.02) strip(wall, l.run(last.s1, l.len), r.z0, r.z1)
      if (detail) {
        for (let i = 1; i < r.wins.length; i++) strip(wall, l.run(r.wins[i - 1].s1, r.wins[i].s0), r.z0, r.z1)
        for (const w of r.wins) window(wall, l, w, r)
        if (sill) rail(dark, l, Math.max(0, first.s0 - 0.12), Math.min(l.len, last.s1 + 0.12), 0, 0.12, r.z0 - 0.14, r.z0)
      } else {
        window(wall, l, { s0: first.s0, s1: last.s1, lights: 0 }, r)
        const k = r.every ?? 1
        for (let i = r.first ?? k; i < r.wins.length; i += k) { const a = r.wins[i - 1].s1, b = r.wins[i].s0, m = (a + b) / 2, h = Math.max((b - a) / 2, 0.24); rail(wall, l, m - h, m + h, -D, 0, r.z0, r.z1, { top: false, bottom: false }) }
      }
    }
    strip(wall, l.run(), z, h1)
  }
  /** Windows of width w every `pitch`, centred between s0 and s1. */
  const even = (s0: number, s1: number, pitch: number, w: number, lights: number): Win[] => {
    const n = Math.max(1, Math.floor((s1 - s0 + pitch - w) / pitch)), a = (s0 + s1 - (n - 1) * pitch) / 2
    return Array.from({ length: n }, (_, i) => ({ s0: a + i * pitch - w / 2, s1: a + i * pitch + w / 2, lights }))
  }
  /** The wings: four wide windows round the curve from the tower, then narrower ones. `k` stretches them on the lower storey. */
  const curve = (len: number, k: number, back: boolean): Win[] => {
    const c: [number, number, number][] = back ? [3.4, 6.6, 9.85, 13.05].map((v) => [v, 2.82, 3]) : [3.2, 6.3, 9.4, 12.5].map((v) => [v, 2.6, 3])
    if (detail) for (let v = back ? 16.05 : 15.45; v + 1.2 < len / k; v += 2.95) c.push([v, 2.3, 2])
    else for (let v = 17.5; v + 2.4 < len / k; v += 5.9) c.push([v, 5.2, 2])
    const r = c.map(([v, w, n]) => ({ s0: v * k - (w * k ** 0.5) / 2, s1: v * k + (w * k ** 0.5) / 2, lights: n }))
    return back ? r.map((w) => ({ s0: len - w.s1, s1: len - w.s0, lights: w.lights })).reverse() : r
  }

  // ----- the two wings: four storeys over a wider lower one -----
  for (const [up, pod, back] of [[E_UP, E_POD, false], [W_UP, W_POD, true]] as [Line, Line, boolean][]) {
    facade(wing, up, 14, ROOF - 0.15, FLOORS.map(([z0, z1]) => ({ z0, z1, wins: curve(up.len, 1, back) })))
    const lower = curve(pod.len, pod.len / up.len, back)
    facade(wing, pod, LIP - 0.05, POD - 0.12, [{ z0: FIRST[0], z1: FIRST[1], wins: lower }])
    rail(white, pod, 0, pod.len, -0.1, 0.24, POD - 0.12, POD + 0.03, { inner: 14 })
    cap(dark, [...pod.run(0, pod.len, -0.1), ...up.run().reverse()], 14)
    // the thin white slab over the shops, and the glass set back under it
    rail(white, pod, 0, pod.len, -0.9, 0.35, 9.62, LIP)
    const n = Math.round(pod.len / (detail ? 3.4 : 9))
    const inner = new Line(pod.run(0, pod.len, -0.9))
    { const q = back ? inner.p[inner.p.length - 1] : inner.p[0], c: XY = [back ? X0 : X1, q[1]]; back ? pane(stone, q, c, FOOT, 9.62) : pane(stone, c, q, FOOT, 9.62) } // shuts the slit beside the tower
    const base = (s0: number, s1: number) => { const q = [s0, (s0 + s1) / 2, s1].map((s) => ground(inner.at(s))); return Math.max(...q) + 0.12 }
    for (let i = 0; i < n; i++) {
      const s0 = (i * inner.len) / n, s1 = ((i + 1) * inner.len) / n, z0 = base(s0, s1), g = 0.09
      strip(stone, inner.run(s0, s1), FOOT, z0)
      strip(dark, inner.run(s0, s0 + g), z0, 9.62); strip(dark, inner.run(s1 - g, s1), z0, 9.62)
      window(dark, inner, { s0: s0 + g, s1: s1 - g, lights: 2 }, { z0, z1: 9.62, wins: [], depth: 0.12, kind: 'shop' })
    }
  }

  pane(wing, [20.6, -28], [23.6, -28], 13.9, ROOF - 0.15); pane(wing, [22.5, -28], [23.6, -28], FOOT, 14)

  mark('wings')
  // ----- the straight east front and the stepped north end -----
  const plain = (l: Line, z0: number, z1: number, every: number): Row => ({ z0, z1, wins: even(0.6, l.len - 0.6, 2.93, 2.3, 2), every })
  const street = (l: Line, z0: number): Row => ({ z0, z1: 9.4, wins: even(0.6, l.len - 0.6, 2.93, 2.3, 2), every: 3, kind: 'street' })
  facade(wing, E_MAIN, FOOT, ROOF - 0.15, [street(E_MAIN, 6.5), plain(E_MAIN, ...FIRST, 3), ...FLOORS.map(([a, b]) => plain(E_MAIN, a, b, 3))])
  const LEDGE = 21.15, N1 = new Line(NORTH.run(0, NORTH.len, -0.95)), TERR = 24.1
  facade(wing, NORTH, FOOT, LEDGE - 0.1, [street(NORTH, 6.5), plain(NORTH, ...FIRST, 3), plain(NORTH, ...FLOORS[0], 3), plain(NORTH, ...FLOORS[1], 3)])
  rail(white, NORTH, 0, NORTH.len, -0.3, 0.12, LEDGE - 0.1, LEDGE + 0.05, { ends: false })
  deck(dark, NORTH.run(0, NORTH.len, -0.3), N1.p, LEDGE + 0.04, true)
  facade(wing, N1, LEDGE, 24.55, [plain(N1, ...FLOORS[2], 3)])
  rail(white, N1, 0, N1.len, -0.28, 0.12, 24.55, 24.72, { inner: TERR, ends: false })
  pane(wing, [23.6, 26], [N1.p[0][0], 26], LEDGE, ROOF - 0.15)
  const nTop = N_TOP.p.findIndex((p) => p[1] === 43)
  cap(dark, [...N1.run(0, N1.len, -0.28), [-21.3, 26.6], ...N_TOP.p.slice(1, nTop + 1).reverse()], TERR)
  { // the top storey: blank return, then windows round the end
    const a = N_TOP.p, l = new Line(a.slice(1))
    pane(wing, a[0], a[1], TERR, ROOF - 0.15)
    const end = l.s[l.p.findIndex((q) => q[0] === -18.8)] // blank from the north-west corner on, as the photo from the south shows it
    facade(wing, l, TERR, ROOF - 0.15, [{ z0: FLOORS[3][0], z1: FLOORS[3][1], wins: even(0.6, end, 2.93, 2.3, 2), every: 3 }])
  }

  mark('east+north')
  // ----- the square bay on the west -----
  const by = 26.6 - 7.5, bayWins = (n: number): Win[] => Array.from({ length: n }, (_, i) => ({ s0: 1.9 + 1.7 + (i * (by - 3.4)) / n, s1: 1.9 + 1.7 + ((i + 1) * (by - 3.4)) / n - (detail ? 0.36 : 0.5), lights: 1 }))
  facade(stone, BAY, FOOT, 24.5, [{ z0: 6.5, z1: 9.4, wins: bayWins(5), kind: 'street' }, ...[FIRST, ...FLOORS.slice(0, 3)].map(([z0, z1]): Row => ({ z0, z1, wins: bayWins(detail ? 15 : 6), depth: 0.3, kind: 'tower' }))])
  rail(white, BAY, 0, BAY.len, -0.3, 0.1, 24.5, 24.72, { inner: TERR, ends: false })
  cap(dark, [[-24.8, 26.6], [-24.8, 7.8], [-21.3, 7.8], [-21.3, 26.6]], TERR)

  mark('bay')
  // ----- roofs -----
  const ring = new Line([...E_UP.p, ...E_MAIN.p, ...N_TOP.p.slice(1), ...W_UP.p.slice(1)])
  rail(white, ring, 0, ring.len, -0.1, 0.24, ROOF - 0.15, ROOF, { inner: ROOF - 0.1, ends: false })
  const holeAt = COURT.run()
  cap(dark, ring.run(0, ring.len, -0.1), ROOF - 0.1, true, [orient(holeAt, false).map((p) => p)])
  // the court: rendered walls with rows of windows, a low glazed arcade between them
  facade(stone, COURT, 10.9, ROOF - 0.1, FLOORS.slice(detail ? 0 : 2).map(([z0, z1], i) => ({ z0, z1, wins: even(1, COURT.len - 1, 2.93, 2.2, i < 3 ? 1 : 2), every: 99, kind: 'court' })), false)
  cap(dark, holeAt, 10.9)
  const vault = (a: XY, b: XY, half: number) => {
    const l = dist(a, b), u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], v: XY = [u[1], -u[0]], n = detail ? 6 : 4
    const sec = (s: number, r = half, e = 0): V3[] => [[-r, 10.9], ...Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * (1 - i / n); return [r * Math.cos(t), 12.3 + e + (1.45 + e) * Math.sin(t)] as XY }), [r, 10.9]].map(([d, z]) => [a[0] + u[0] * s + v[0] * d, a[1] + u[1] * s + v[1] * d, z] as V3)
    const A = sec(0), B = sec(l)
    for (let i = 0; i + 1 < A.length; i++) glass.quad(A[i], A[i + 1], B[i + 1], B[i])
    for (let i = 1; i + 1 < A.length; i++) { glass.tri(A[0], A[i + 1], A[i]); glass.tri(B[0], B[i], B[i + 1]) }
    const m = Math.round(l / 3.6), w = 0.07
    if (detail) for (let k = 0; k <= m; k++) {
      const s = w + ((l - 2 * w) * k) / m, P = sec(s - w, half + 0.08, 0.08), Q = sec(s + w, half + 0.08, 0.08), p = sec(s - w), q = sec(s + w)
      for (let i = 0; i + 1 < P.length; i++) { white.quad(P[i], P[i + 1], Q[i + 1], Q[i]); white.quad(p[i + 1], P[i + 1], P[i], p[i]); white.quad(q[i], Q[i], Q[i + 1], q[i + 1]) }
    }
  }
  vault(VAULTS[0][0], VAULTS[0][1], 2.2); vault(VAULTS[1][0], VAULTS[1][1], 2.2)
  { // the lantern where they meet
    const c = VAULTS[2][0], r = 3.6, q = [0, 1, 2, 3].map((i): XY => [c[0] + r * Math.cos((i + 0.5) * Math.PI / 2 + 0.25), c[1] + r * Math.sin((i + 0.5) * Math.PI / 2 + 0.25)])
    q.forEach((a, i) => { const b = q[(i + 1) % 4]; pane(glass, a, b, 10.9, 12.5); glass.tri(at(a, 12.5), at(b, 12.5), at(c, 15.9)) })
  }

  mark('roof+court')
  // ----- the tower -----
  const P = 1.054
  const bank = (s: number, n: number, pitch: number): Win[] => Array.from({ length: n }, (_, i) => ({ s0: s + i * pitch, s1: s + i * pitch + 0.74, lights: 1 }))
  const south = new Line([[X0, Y0], [X1, Y0]]), east = new Line([[X1, Y0], [X1, Y1]]), north = new Line([[X1, Y1], [X0, Y1]]), west = new Line([[X0, Y1], [X0, Y0]])
  const T = (z0: number, z1: number, wins: Win[], every = 1): Row => ({ z0, z1, wins, depth: 0.3, kind: 'tower', every })
  const five = bank(TW / 2 - 2.44, 5, 1.035), seven = bank(TW / 2 - 3.475, 7, 1.035)
  const HIGH: [number, number][] = [[28.3, 30.3], [31.7, 33.7], [35.1, 37.1], [38.35, 41.35]]
  const g0 = ground([3, -50]) + 0.12, OPEN = 9.8
  const doors = (l: Line, list: [number, number, number, number][]) => { // ground floor: openings between piers
    let s = 0
    strip(stone, l.run(), FOOT, g0)
    for (const [a, b, n, d] of list) { strip(stone, l.run(s, a), g0, OPEN); window(stone, l, { s0: a, s1: b, lights: n }, { z0: g0, z1: OPEN, wins: [], depth: d, kind: 'shop' }); s = b }
    strip(stone, l.run(s, l.len), g0, OPEN)
  }
  doors(south, [[0.13, 2.93, 2, 0.25], [4.17, 7.95, 3, 1.1], [9.05, 11.92, 2, 0.25]])
  facade(stone, south, OPEN, TOP - 0.15, [{ z0: FIRST[0], z1: FIRST[1], wins: [{ s0: 0.35, s1: 2.75, lights: 3 }, { s0: 3.95, s1: 8.1, lights: 5 }, { s0: 9.3, s1: 11.7, lights: 3 }] },
    ...FLOORS.map(([a, b]) => T(a, b, five)), T(...HIGH[0], five), ...HIGH.slice(1).map(([a, b]) => T(a, b, seven))], false)
  for (const [l, back] of [[east, false], [west, true]] as [Line, boolean][]) {
    const flip = (w: Win[]) => back ? w.map((q) => ({ s0: TD - q.s1, s1: TD - q.s0, lights: q.lights })).reverse() : w
    doors(l, flip([{ s0: 0.13, s1: 3.1, lights: 2 }]).map((w) => [w.s0, w.s1, 2, 0.25]))
    facade(stone, l, OPEN, TOP - 0.15, [{ z0: FIRST[0], z1: FIRST[1], wins: flip([{ s0: 1.1, s1: 3.7, lights: 3 }]) },
      ...FLOORS.map(([a, b]) => T(a, b, flip(detail ? bank(2.76, 3, P) : [{ s0: 2.76, s1: 2.76 + 2 * P + 0.74, lights: 1 }]))), ...HIGH.map(([a, b]) => detail ? T(a, b, flip(bank(2.76, 14, P))) : T(a, b, flip(bank(2.76, 5, 2.8 * P).map((w) => ({ ...w, s1: w.s1 + 1.8 * P })))))], false)
    if (detail) for (const [z0, z1] of HIGH) for (const w of flip(bank(2.76 + 14 * P, 2, P))) { // the last two are blind: only their frames
      rail(stone, l, w.s0 - 0.1, w.s0, 0, 0.07, z0, z1, { top: false, bottom: false }); rail(stone, l, w.s1, w.s1 + 0.1, 0, 0.07, z0, z1, { top: false, bottom: false })
      rail(stone, l, w.s0 - 0.1, w.s1 + 0.1, 0, 0.07, z0 - 0.1, z0); rail(stone, l, w.s0 - 0.1, w.s1 + 0.1, 0, 0.07, z1, z1 + 0.1)
    }
  }
  const small: Win[] = [{ s0: 2.4, s1: 2.95, lights: 1 }, ...bank(5.1, 2, 0.95), { s0: TW - 2.95, s1: TW - 2.4, lights: 1 }]
  if (detail) facade(stone, north, 10.9, TOP - 0.15, HIGH.map(([a, b], i) => T(a + (i === 3 ? 1 : 0), b, small)), false)
  else facade(stone, north, 10.9, TOP - 0.15, [])
  // a raised stone frame with fins round every group, one sill under each group
  if (detail) {
    const frame = (l: Line, wins: Win[], z0: number, z1: number) => {
      const n = wins.length - 1, a = wins[0].s0 - 0.12, b = wins[n].s1 + 0.12
      for (let i = 0; i <= n + 1; i++) rail(stone, l, i ? wins[i - 1].s1 + (i > n ? 0 : 0.03) : a, i > n ? b : wins[i].s0 - (i ? 0.03 : 0), 0, 0.08, z0, z1, { bottom: false, top: false })
      rail(stone, l, a, b, 0, 0.08, z1, z1 + 0.12)
      rail(dark, l, wins[0].s0 - 0.1, wins[wins.length - 1].s1 + 0.1, 0, 0.13, z0 - 0.12, z0)
    }
    for (const [a, b] of [...FLOORS, HIGH[0]]) frame(south, five, a, b)
    for (const [a, b] of HIGH.slice(1)) frame(south, seven, a, b)
    for (const [l, back] of [[east, false], [west, true]] as [Line, boolean][]) {
      const flip = (w: Win[]) => back ? w.map((q) => ({ s0: TD - q.s1, s1: TD - q.s0, lights: 1 })).reverse() : w
      for (const [a, b] of FLOORS) frame(l, flip(bank(2.76, 3, P)), a, b)
      for (const [a, b] of HIGH) frame(l, flip(bank(2.76, 14, P)), a, b)
    }
    frame(south, [{ s0: 0.35, s1: 2.75, lights: 3 }], ...FIRST); frame(south, [{ s0: 3.95, s1: 8.1, lights: 5 }], ...FIRST); frame(south, [{ s0: 9.3, s1: 11.7, lights: 3 }], ...FIRST)
  }
  { // parapet, roof and the lift house
    const o = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]] as XY[], grow = (d: number) => rect(X0 - d, Y0 - d, X1 + d, Y1 + d), a = grow(0.14), b = grow(-0.4)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; pane(dark, a[i], a[j], TOP - 0.15, TOP); dark.quad(at(a[i], TOP), at(a[j], TOP), at(b[j], TOP), at(b[i], TOP)); dark.quad(at(a[j], TOP - 0.15), at(a[i], TOP - 0.15), at(o[i], TOP - 0.15), at(o[j], TOP - 0.15)); pane(stone, b[j], b[i], 42.35, TOP) }
    cap(dark, b, 42.35)
    prism(white, rect(1.2, -34, 8.85, -28.5), 42.35, 44.95, { top: dark })
    if (detail) { prism(white, rect(2.2, -32.6, 4.4, -30.4), 44.95, 45.75); prism(dark, rect(5.6, -31.8, 7.4, -30.2), 44.95, 45.5); for (const y of [-34, -31.3, -28.65]) prism(white, rect(1.2, y, 1.28, y + 0.08), 44.95, 45.95); prism(white, rect(1.2, -34, 1.28, -28.57), 45.9, 45.98, { bottom: true }) }
  }
  { // the canopy, wrapped round the tower's corners to the shop slabs
    const x0 = X0 - 0.72, x1 = X1 + 0.72, y = -52.7, w = -45.6
    const u = (d: number): XY[] => [[x0 + d, w], [x0 + d, y + d], [x1 - d, y + d], [x1 - d, w], [X1 - 0.07, w], [X1 - 0.07, Y0 + 0.07], [X0 + 0.07, Y0 + 0.07], [X0 + 0.07, w]]
    prism(white, u(0), 10.22, 10.6, { top: dark, bottom: true })
    if (detail) prism(white, u(0.3), 10.02, 10.22, { top: false, bottom: true })
  }

  mark('tower')
  // ----- the clocks: twelve gilt strokes and two hands, on the front and the east side -----
  for (const [c, u, n] of [[[7.98, Y0], [1, 0], [0, -1]], [[X1, Y0 + 1.36], [0, 1], [1, 0]]] as [XY, XY, XY][]) {
    const z = 29.8
    const box = (r0: number, r1: number, a: number, w: number, d0: number, d1: number) => {
      const S = Math.sin(a), C = Math.cos(a), q = (r: number, t: number, o: number): V3 => { const h = r * S + t * C, v = r * C - t * S; return [c[0] + u[0] * h + n[0] * o, c[1] + u[1] * h + n[1] * o, z + v] }
      const e: [number, number][] = [[r0, w], [r1, w], [r1, -w], [r0, -w]] // anticlockwise for the reader
      const f = e.map(([r, t]) => q(r, t, d1)), b = e.map(([r, t]) => q(r, t, d0))
      gold.quad(f[0], f[1], f[2], f[3])
      for (let i = 0; i < 4; i += detail ? 1 : 2) { const j = (i + 1) % 4; gold.quad(b[i], b[j], f[j], f[i]) }
    }
    for (let i = 0; i < 12; i++) box(0.66, 1.12, (i * Math.PI) / 6, detail ? 0.07 : 0.11, 0, 0.12)
    box(-0.2, 0.62, (10.15 * Math.PI) / 6, detail ? 0.075 : 0.1, 0, 0.12); box(-0.25, 0.95, (1.8 * Math.PI) / 6, detail ? 0.05 : 0.08, 0.12, 0.2)
  }

  mark('clock')
  if (detail) {
    // ----- DEUTSCHLANDHAUS, steel letters traced from the photo of 2026 -----
    const box: [string, number, number][] = [['D', 120, 222], ['E', 245, 340], ['U', 360, 460], ['T', 475, 575], ['S', 583, 685], ['C', 700, 812], ['H', 833, 930], ['L', 958, 1042], ['A', 1055, 1168], ['N', 1190, 1285], ['D', 1315, 1413], ['H', 1437, 1535], ['A', 1553, 1667], ['U', 1685, 1785], ['S', 1800, 1903]]
    const CAP = 0.64, u0 = 1012, sw = 0.2
    for (const [ch, a, b] of box) {
      const pen = new Pen(), w = (b - a) / 125, h = sw / 2, r = w - h, m = w / 2
      if (ch === 'D') pen.moveTo([h, 0]).lineTo([h, 1]).moveTo([h, h]).lineTo([m - 0.05, h]).cubicTo([r, h], [r, 0.3], [r, 0.5], 4).cubicTo([r, 0.7], [r, 1 - h], [m - 0.05, 1 - h], 4).lineTo([h, 1 - h])
      if (ch === 'E') pen.moveTo([h, 0]).lineTo([h, 1]).moveTo([h, h]).lineTo([w, h]).moveTo([h, 0.52]).lineTo([w - 0.05, 0.52]).moveTo([h, 1 - h]).lineTo([w, 1 - h])
      if (ch === 'U') pen.moveTo([h, 1]).lineTo([h, 0.36]).cubicTo([h, 0.18], [m - 0.12, h], [m, h], 3).cubicTo([m + 0.12, h], [r, 0.18], [r, 0.36], 3).lineTo([r, 1])
      if (ch === 'T') pen.moveTo([0, 1 - h]).lineTo([w, 1 - h]).moveTo([m, 0]).lineTo([m, 1 - h])
      if (ch === 'S') pen.moveTo([r, 0.72]).cubicTo([r, 0.86], [m + 0.14, 1 - h], [m, 1 - h], 3).cubicTo([m - 0.16, 1 - h], [h, 0.88], [h, 0.74], 3).cubicTo([h, 0.52], [r, 0.52], [r, 0.29], 5).cubicTo([r, 0.15], [m + 0.16, h], [m, h], 3).cubicTo([m - 0.16, h], [h, 0.16], [h, 0.31], 3)
      if (ch === 'C') pen.moveTo([r, 0.68]).cubicTo([r - 0.03, 0.85], [m + 0.15, 1 - h], [m, 1 - h], 3).cubicTo([m - 0.22, 1 - h], [h, 0.76], [h, 0.5], 4).cubicTo([h, 0.24], [m - 0.22, h], [m, h], 4).cubicTo([m + 0.15, h], [r - 0.03, 0.15], [r, 0.34], 3)
      if (ch === 'H') pen.moveTo([h, 0]).lineTo([h, 1]).moveTo([r, 0]).lineTo([r, 1]).moveTo([h, 0.52]).lineTo([r, 0.52])
      if (ch === 'L') pen.moveTo([h, 0]).lineTo([h, 1]).moveTo([h, h]).lineTo([w, h])
      if (ch === 'A') pen.moveTo([h, 0]).lineTo([m, 1 - h * 0.4]).lineTo([r, 0]).moveTo([0.24, 0.3]).lineTo([w - 0.24, 0.3])
      if (ch === 'N') pen.moveTo([h, 0]).lineTo([h, 1]).moveTo([r, 0]).lineTo([r, 1]).moveTo([h, 0.93]).lineTo([r, 0.07])
      strokes(dark, pen.paths, { width: sw, depth: 0.18, place: (q, v, o) => [TW / 2 + X0 + ((a - u0) / 125 + q) * CAP, Y0 - o, 13.6 + v * CAP] })
    }
    // ----- the Lindengalerie sign over the doors, its arc and leaf disc; the word is left out -----
    const arc = new Pen(); arc.moveTo([-1.1, 0]).arc([0, 0], -Math.PI, 14)
    strokes(gold, arc.paths, { width: 0.07, depth: 0.08, back: true, place: (q, v, o) => [TW / 2 + X0 + q, Y0 - 0.05 - o, 8.35 + v] })
    const disc = (r: number, d: number, p: Part, cz = 8.98) => { const k = Array.from({ length: 14 }, (_, i): V3 => [TW / 2 + X0 + r * Math.cos((i * Math.PI) / 7), Y0 - d, cz + r * Math.sin((i * Math.PI) / 7)]); for (let i = 1; i < 13; i++) p.tri(k[0], k[i], k[i + 1]); k.forEach((a, i) => { const b = k[(i + 1) % 14]; p.quad([a[0], Y0 - d + 0.08, a[2]], [b[0], Y0 - d + 0.08, b[2]], b, a) }); return k }
    for (const q of [-0.45, 0.45]) prism(gold, rect(TW / 2 + X0 + q - 0.02, Y0 - 0.13, TW / 2 + X0 + q + 0.02, Y0 - 0.07), 9.2, 10.04) // hung from the canopy
    disc(0.52, 0.13, gold); disc(0.36, 0.21, white)
    // ----- flagpoles, leaning out from the front and both sides -----
    for (const [a, b] of [[[3.33, Y0, 21.4], [3.33, Y0 - 3.1, 25.4]], [[X1, -45.2, 21.4], [X1 + 3.1, -45.2, 25.4]], [[X0, -45.2, 21.4], [X0 - 3.1, -45.2, 25.4]]] as [V3, V3][]) {
      const d = [b[0] - a[0], b[1] - a[1]], s = Math.abs(d[0]) > 0.1 ? [0, 1] : [1, 0], r = 0.06
      const sec = (q: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [q[0] + s[0] * i * r, q[1] + s[1] * i * r, q[2] + j * r])
      const A = sec(a), B = sec(b), flip = d[0] * s[1] - d[1] * s[0] > 0
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; flip ? white.quad(A[i], A[j], B[j], B[i]) : white.quad(A[j], A[i], B[i], B[j]) }
      flip ? white.quad(B[0], B[1], B[2], B[3]) : white.quad(B[3], B[2], B[1], B[0])
    }
    // ----- roof units: the steel plant beside the tower, vents -----
    prism(white, rect(-7.5, -28.7, -5.5, -27), ROOF - 0.1, 29.7); prism(white, rect(-9.2, -28.9, -7.7, -27), ROOF - 0.1, 31.3); prism(white, rect(-5.5, -28.4, -2.6, -27.9), 28.6, 29.1, { bottom: true })
    for (const [x, y] of [[-14, 22], [-12.5, 23.4], [11, 33], [13, 31.4], [-13, -11]]) prism(white, rect(x, y, x + 1, y + 0.9), ROOF - 0.1, ROOF + 0.95)
  } else prism(white, rect(-9.2, -28.8, -5.5, -27), ROOF - 0.1, 30.4)

  mark('tower etc'); return { stone, wing, glass, white, dark, gold }
}

/** From metres east and north of 7.01005, 51.45379 into the model's frame. */
const M = (e: number, n: number): XY => { const t = (328.2986 * Math.PI) / 180, x = e + 9.183, y = n - 15.4145; return [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)] }
const VAULTS: [XY, XY][] = [[M(-23.45, 37.4), M(-10.6, 16.7)], [M(-3.0, 11.7), M(8.0, -5.8)], [M(-7.5, 15.5), M(0, 0)]]

/** Night photo of 2013: floodlights on the podium roofs wash the wings, a weaker one the foot of the tower. */
const flood = (tower: boolean) => (p: V3, n: V3) => {
  const h = p[2] - LIFT, fade = Math.min(1, Math.max(0, (-14 - p[1]) / 14))
  if (n[2] > 0.5 || h < 10 || fade === 0) return 0
  if (!tower) return h > 14.1 ? fade * (0.75 - 0.03 * (h - 14)) : 0.12 * fade
  return n[1] < -0.5 || Math.abs(n[0]) > 0.5 ? Math.max(0.12, 0.6 - 0.035 * (h - 12)) * fade : 0
}

for (const detail of [false, true]) {
  const m = build(detail)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.stone, material: { ...finish('sandstone', 0xccb79b), floodlight: flood(true) } },
    { part: m.wing, material: { ...finish('sandstone-wings', 0xcab694), floodlight: flood(false) } },
    { part: m.glass, material: PALETTE.window },
    { part: m.white, material: finish('frame-white', 0xe2e1dc, 0.7) },
    { part: m.dark, material: finish('roof-dark', 0x7f7e7a) },
    { part: m.gold, material: finish('gilt', 0xd9b85c, 0.6) },
  ]
  const tris = () => parts.reduce((a, p) => a + p.part.triangles, 0), before = tris(), size = writeGlb(ID, parts).length
  if (!process.env.PLAIN) closeUp(parts, detail ? roomFor(before, 40000, size, 1_500_000) : roomFor(before, 5000, size, 250_000))
  const glb = writeGlb(ID, parts), file = `models/${ID}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, glb)
  console.log(file, before, size, '->', tris(), 'triangles', glb.length, 'bytes')
}
