/**
 * Handelshof, Essen, Am Hauptbahnhof 2 (Carl Moritz and Werner Stahl, 1911-12): the hotel block of
 * sandstone opposite the station, with two square turrets and the "ESSEN" sign on its roof.
 *
 * Sources
 * - OSM relation 2181079 with its parts, https://www.openstreetmap.org/relation/2181079 (ODbL)
 * - DOM (1 m), DGM, DOP and LoD2 of Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0,
 *   https://www.opengeodata.nrw.de/produkte/geobasis/
 * - https://de.wikipedia.org/wiki/Hotel_Handelshof (CC BY-SA 4.0): dates, six storeys, the sign's history
 *   (since 1950; the lower line changed in March 2022 and was then left off, so only ESSEN stands)
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...)
 * - Essen - Hotel Handelshof.jpg, Jorge Franganillo, CC BY 4.0, 23 April 2026: the front. The newest, so it
 *   decides the signs (ESSEN between two city arms, "Garner HOTEL HANDELSHOF ESSEN") and the colours
 * - Essen-Hotel Handelshof-4091352.jpg, Ermell, CC BY-SA 4.0, 2016: from the south-east
 * - Essen Einkaufsstadt Hotel Handelshof 2014.jpg, Tuxyso, CC BY-SA 3.0: from the south-west
 * - Essen - Hotel Handelshof (49393954138), (49393954188), (49394428051), (49394428141), (49394629802),
 *   (49394630282).jpg, Fred Romero, CC BY 2.0, 2019: east side, south-west, west side, details
 * - Essen 2011 76.jpg and Essen 2011 77.jpg, Gryffindor, public domain: the bay under the west turret
 * - Hotel Handelshof, Westflügel.jpg, Wiki05, CC BY-SA 3.0, 2013: west side at night
 * - Hotel Handelshof Essen.jpg, Baikonur, CC BY-SA 3.0, 2005: from above, south-west
 *
 * Measured
 * - Outline (OSM, checked with DOM and DOP); eaves, ridges, turrets, court and street levels (DOM, DGM).
 * - Window rows and columns of the front and the west side, turrets, dormers, signs: cameras of five photos
 *   solved together and tied to the DOM heights (about 0.3 m).
 * Estimated
 * - East side bays (one steep photo); depths of reveals, ledges and carving; roof plant; slope of the low roofs.
 * Not photographed, so continued in the neighbouring rhythm or plain
 * - The three north sides (one arch, one pair of windows and one dormer a bay; their dormers are in the DOP);
 *   the ground floor there; the court, drawn without windows.
 * Night
 * - 2013 photo: uplights on the ledge wash the west arcade. The roof sign is neon (Wikipedia); whether the
 *   hotel's name is lit is not known, it shares the sign's yellow.
 * Left out
 * - The dark red awnings (folded to thin rims in 2026) and the blue of the arms, drawn in the grey-blue of the glass: six colours at most.
 * - The west side's HANDELSHOF letters (last seen in 2019, before the hotel's new name), flower boxes, shop
 *   signs, the 2010 banner, the U-Bahn lift in front, the terrace stairs at the east side.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'essen-handelshof'
/** Heights below are above 79.46 m a.s.l.; bearing 351.9, so the station front looks to model south. */
const LIFT = -1.6, FOOT = -LIFT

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


type Win = { s0: number; s1: number }
/** Windows that belong together; the low model draws them as one opening. */
type Group = Win[]
type Row = { z0: number; z1: number; groups: Group[]; kind?: 'shop' | 'slit' | 'plain' | 'office'; sill?: boolean }
type Arch = { c: number; hw: number; sill: number; spring: number; top: number; door?: boolean }

// ===== Plan (OSM relation 2181079, checked with the 1 m surface model and the orthophoto) =====
const XC = -2.2 // the front's middle
const FRONT = new Line([[-25.2, -24.2], [20.6, -24.2]])
const E_RET = new Line([[20.6, -24.2], [20.6, -19.4]]), W_RET = new Line([[-25.2, -19.3], [-25.2, -24.2]])
const E_BAY = new Line([[22.8, -19.4], [24.76, -12.47]]), EAST = new Line([[24.76, -12.47], [30.1, 6.4]])
const NE = new Line([[30.1, 6.4], [5.3, 27.7]]), N2 = new Line([[5.3, 27.7], [-3.4, 29.9]]), N1 = new Line([[-3.4, 29.9], [-24.2, 25.9]])
const WEST = new Line([[-24.2, 25.9], [-26.6, -12.6]]), W_BAY = new Line([[-26.6, -12.6], [-27, -19.3]])
/** The upper walls but for the front block, from the east turret round the north to the west one. */
const SIDES = new Line([[20.6, -19.4], [22.8, -19.4], [30.1, 6.4], [5.3, 27.7], [-3.4, 29.9], [-24.2, 25.9], [-26.6, -12.6], [-27, -19.3], [-25.2, -19.3]])
const BLOCK = new Line([[-25.2, -19.3], [-25.2, -24.2], [20.6, -24.2], [20.6, -19.4]])
/** The ground floor of the front stands out as a terrace. */
const PLINTH = new Line([[-25.6, -19.5], [-25.6, -24.85], [22.65, -24.85], [22.65, -19.6]])
const COURT: XY[] = [[-10.1, -8.8], [9.6, -8.7], [10.2, 3.7], [0.2, 12.1], [-9.1, 12.7]]
const TURRETS: XY[] = [[-23.62, -15.8], [19.5, -15.8]], TH = 3.1
const ring = (c: XY, h: number) => new Line([[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + h], [c[0] - h, c[1] + h], [c[0] - h, c[1] - h]])

const TERRACE = 9.9, STRING = 14.65, F2: [number, number] = [15.3, 17.4], F3: [number, number] = [18.9, 21.0], F4: [number, number] = [22.35, 24.2]
const CORNICE = 24.85, ATTIC: [number, number] = [26.15, 27.75], EAVE = 28.05, RIDGE = 33.9, RIM = 31.2
/** Bays of the unphotographed and half-seen sides: one arch, one pair of windows, one dormer each. */
const bays = (l: Line, n: number, a = 0.5, b = 0.5) => Array.from({ length: n }, (_, i) => a + ((l.len - a - b) * (i + 0.5)) / n)
/** The west side measured from the photo of its middle, s from the turret northward; the line runs the other way. */
const wS = (s: number) => WEST.len - s
const W_ARCH = [2.75, 8.1, 13.45, 18.8, 24.15, 29.5]
const W_COL = [1.05, 2.8, 4.5, 6.15, 7.8, 9.5, 11.8, 13.5, 15.2, 16.95, 18.65, 20.3, 22.6, 24.3, 26, 27.6, 29.3, 30.9]

function build(detail: boolean) {
  const [nE, nNE, nN1] = detail ? [4, 7, 4] : [3, 4, 3]
  const E_BAYS = bays(EAST, nE), NE_BAYS = bays(NE, nNE), N2_BAYS = bays(N2, 2, 0.3, 0.3), N1_BAYS = bays(N1, nN1)
  const stone = new Part(), glass = new Part(), white = new Part(), dark = new Part(), copper = new Part(), sign = new Part()
  let had = 0
  const mark = (n: string) => { if (process.env.PLAIN) { const t = [stone, glass, white, dark, copper, sign].reduce((a, p) => a + p.triangles, 0); console.log(n, t - had); had = t } }
  const D = 0.24

  /** One opening: glass set back in the wall. */
  const opening = (l: Line, w: Win, z0: number, z1: number, d = D, side = stone) => {
    const f = l.run(w.s0, w.s1), b = l.run(w.s0, w.s1, -d)
    strip(glass, b, z0, z1)
    pane(side, f[0], b[0], z0, z1); pane(side, b[1], f[1], z0, z1); deck(stone, f, b, z0, true); deck(stone, f, b, z1, false)
  }
  const bar = (p: Part, l: Line, s0: number, s1: number, z0: number, z1: number, d0 = -D, d1 = -D + 0.09) => rail(p, l, s0, s1, d0, d1, z0, z1, { ends: false })
  const post = (p: Part, l: Line, s: number, h: number, z0: number, z1: number, d0 = -D, d1 = -D + 0.09) => rail(p, l, s - h, s + h, d0, d1, z0, z1, { top: false, bottom: false })
  /** A straight wall from h0 to h1 with rows of windows. */
  const facade = (l: Line, h0: number, h1: number, rows: Row[]) => {
    let z = h0
    for (const r of rows) {
      const wins: Win[] = detail ? r.groups.flat() : r.groups.map((g) => ({ s0: g[0].s0, s1: g[g.length - 1].s1 }))
      strip(stone, l.run(), z, r.z0); z = r.z1
      let s = 0
      for (const w of wins) { strip(stone, l.run(s, w.s0), r.z0, r.z1); s = w.s1 }
      strip(stone, l.run(s, l.len), r.z0, r.z1)
      for (const w of wins) {
        opening(l, w, r.z0, r.z1, D, detail && (!r.kind || r.kind === 'plain') ? white : stone)
        if (!detail) continue
        const m = (w.s0 + w.s1) / 2, W = w.s1 - w.s0
        if (r.kind === 'shop' || r.kind === 'office') {
          const ink = r.kind === 'shop' ? dark : white
          const n = Math.max(2, Math.round(W / 1.9)), t = r.z0 + (r.z1 - r.z0) * 0.62
          for (let i = 1; i < n; i++) post(ink, l, Math.min(w.s1 - 0.05, Math.max(w.s0 + 0.05, w.s0 + (W * i) / n)), 0.05, r.z0, r.z1)
          bar(ink, l, w.s0, w.s1, t, t + (ink === dark ? 0.35 : 0.14), -D, -D + 0.12)
        } else if (r.kind === 'slit') continue
        else if (r.kind === 'plain') { post(stone, l, m, 0.33, r.z0, r.z1, -D, 0); for (const q of [-0.98, 0.98]) post(white, l, m + q, 0.09, r.z0, r.z1) }
        else {
          post(white, l, m, 0.075, r.z0, r.z1); const t = r.z0 + (r.z1 - r.z0) * 0.55
          bar(white, l, w.s0, w.s1, t - 0.06, t + 0.06, -D, -D + 0.07)
          if (r.sill) rail(stone, l, w.s0 - 0.1, w.s1 + 0.1, -0.07, 0.12, r.z0 - 0.16, r.z0 + 0.01)
        }
      }
      if (!detail) for (const g of r.groups) for (let i = 1; i < g.length; i++) { const a = g[i - 1].s1, b = g[i].s0, wide = b - a > 0.6; if (wide || r.z0 !== ATTIC[0]) post(wide ? stone : white, l, (a + b) / 2, wide ? (b - a) / 2 : 0.17, r.z0, r.z1, -D, wide ? 0 : -0.08) }
    }
    strip(stone, l.run(), z, h1)
  }
  /** The arcaded storey: round-arched windows cut into the wall from h0 to h1. */
  const arcade = (l: Line, h0: number, h1: number, arches: Arch[], moulding = true, n = detail ? 10 : 5) => {
    let s = 0
    const P = (q: number, z: number, d = 0): V3 => at(l.at(q, d), z)
    for (let a of arches) {
      strip(stone, l.run(s, a.c - a.hw), h0, h1); s = a.c + a.hw
      const arc = (hw: number, rise: number) => Array.from({ length: n + 1 }, (_, i): XY => { const t = Math.PI * (1 - i / n); return [a.c + hw * Math.cos(t), a.spring + rise * Math.sin(t)] })
      const c = arc(a.hw, a.top - a.spring), dd = 0.4
      if (!detail && !a.door) a = { ...a, sill: h0 }
      if (a.sill > h0) strip(stone, l.run(a.c - a.hw, s), h0, a.sill)
      deck(stone, l.run(a.c - a.hw, s), l.run(a.c - a.hw, s, -dd), a.sill, true)
      pane(stone, l.at(a.c - a.hw), l.at(a.c - a.hw, -dd), a.sill, a.spring); pane(stone, l.at(s, -dd), l.at(s), a.sill, a.spring)
      pane(glass, l.at(a.c - a.hw, -dd), l.at(s, -dd), a.sill, a.spring)
      for (let i = 0; i < n; i++) {
        const [u, v] = [c[i], c[i + 1]]
        stone.quad(P(...u), P(...v), P(v[0], h1), P(u[0], h1))
        { const e = detail && moulding ? 0.12 : 0; stone.quad(P(u[0], u[1], -dd), P(v[0], v[1], -dd), P(v[0], v[1], e), P(u[0], u[1], e)) }
        glass.tri(P(a.c, a.spring, -dd), P(v[0], v[1], -dd), P(u[0], u[1], -dd))
      }
      if (!detail) { if (n > 4 && (l === FRONT || a.door)) bar(white, l, a.c - a.hw, s, a.spring - 0.1, a.spring + 0.1, -dd, -dd + 0.12); continue }
      const f = a.door ? dark : white, k = a.hw / 3
      for (const q of [-k, k]) post(f, l, a.c + q, 0.06, a.sill, a.spring + (a.top - a.spring) * Math.sqrt(1 - 1 / 9) - 0.02, -dd, -dd + 0.1)
      bar(f, l, a.c - a.hw, s, a.spring - 0.09, a.spring + 0.09, -dd, -dd + 0.12)
      if (moulding) { // the raised roll round the arch
        const o = arc(a.hw + 0.3, a.top - a.spring + 0.3), q = 0.12
        for (let i = 0; i < n; i++) {
          const [u, v, x, y] = [c[i], c[i + 1], o[i + 1], o[i]]
          stone.quad(P(u[0], u[1], q), P(v[0], v[1], q), P(x[0], x[1], q), P(y[0], y[1], q))
          stone.quad(P(y[0], y[1], q), P(x[0], x[1], q), P(x[0], x[1], -0.07), P(y[0], y[1], -0.07))
        }
        for (const [e, i] of [[-1, 0], [1, n]]) { const [u, v] = [c[i][0], o[i][0]].sort((g, h) => g - h); stone.quad(P(u, a.spring, -0.07), P(v, a.spring, -0.07), P(v, a.spring, q), P(u, a.spring, q)); void e }
      }
    }
    strip(stone, l.run(s, l.len), h0, h1)
  }
  /** A half-round shaft on a wall, from d0 in it to `r` out of it. */
  const shaft = (l: Line, s: number, r: number, z0: number, z1: number, n = 5, d0 = 0, p = stone) => {
    const q = Array.from({ length: n + 1 }, (_, i): XY => { const t = Math.PI * (1 - i / n); return l.at(s + r * Math.cos(t), d0 + r * Math.sin(t)) }), a = l.at(s - r, d0 - 0.1), b = l.at(s + r, d0 - 0.1)
    const o = [a, ...q, b]
    strip(p, o, z0, z1); cap(p, o, z1); cap(p, o, z0, false)
  }
  /** A rounded lump, for carved figures. */
  const lump = (p: Part, c: V3, r: V3, n = 6) => {
    const rows = [-0.9, -0.35, 0.35, 0.9], v = (i: number, k: number): V3 => { const t = (2 * Math.PI * k) / n, h = Math.sqrt(1 - rows[i] ** 2); return [c[0] + r[0] * h * Math.cos(t), c[1] + r[1] * h * Math.sin(t), c[2] + r[2] * rows[i]] }
    for (let i = 0; i < 3; i++) for (let k = 0; k < n; k++) p.quad(v(i, k), v(i, k + 1), v(i + 1, k + 1), v(i + 1, k))
    for (let k = 1; k + 1 < n; k++) { p.tri(v(3, 0), v(3, k), v(3, k + 1)); p.tri(v(0, 0), v(0, k + 1), v(0, k)) }
  }
  const one = (c: number, w = 1.3): Group => [{ s0: c - w / 2, s1: c + w / 2 }]
  const many = (cs: number[], w = 1.3): Group => cs.map((c) => one(c, w)[0])
  /** Columns taken from north to south photos, turned into the line's own direction and cut into groups. */
  const floors = (g: Group[]): Row[] => (detail ? [F2, F3] : [[F2[0], F4[1]] as [number, number]]).map(([z0, z1]) => ({ z0, z1, groups: g }))
  /** In the low model the three floors share their openings; these are the walls between them. */
  const between = (l: Line) => { if (!detail) for (const [a, b] of [[F2[1], F3[0]], [F3[1], F4[0]]]) rail(stone, l, 0, l.len, -D, 0.04, a, b, { ends: false }) }
  const top4 = (groups: Group[], sill = false): Row[] => (detail ? [{ z0: F4[0], z1: F4[1], groups, sill }] : [])
  const chunk = (cs: number[], n: number, w = 1.3): Group[] => Array.from({ length: cs.length / n }, (_, i) => many(cs.slice(i * n, i * n + n), w))
  const consoles = (l: Line, s0: number, s1: number, pitch: number) => {
    const n = Math.max(1, Math.round((s1 - s0) / pitch))
    for (let i = 0; i < n; i++) { const s = s0 + ((s1 - s0) * (i + 0.5)) / n; rail(stone, l, s - 0.24, s + 0.24, -0.07, 0.56, CORNICE - 0.38, CORNICE + 0.05, { top: false }) }
  }
  /** Railing with posts, or a plain band in the low model. */
  const railing = (l: Line, s0: number, s1: number, d: number, z0: number, z1: number, pitch: number, posts = 0.035) => {
    if (!detail) { rail(white, l, s0, s1, d - 0.05, d + 0.05, z0 - 0.03, z1, { bottom: false, inner: true }); return }
    rail(white, l, s0, s1, d - 0.05, d + 0.05, z1 - 0.09, z1, { inner: true }); rail(white, l, s0, s1, d - 0.03, d + 0.03, z0 + 0.1, z0 + 0.17, { inner: true })
    const cs = [s0, ...l.s.filter((v) => v > s0 + 0.01 && v < s1 - 0.01), s1]
    for (let k = 0; k + 1 < cs.length; k++) { const n = Math.max(1, Math.round((cs[k + 1] - cs[k]) / pitch)); for (let i = 0; i < n; i++) { const s = cs[k] + ((cs[k + 1] - cs[k]) * (i + 0.5)) / n, main = i % 8 === 4; rail(white, l, s - posts, s + posts, d - 0.03, d + 0.03, main ? z0 - 0.03 : z0 + 0.12, z1 - 0.05, { top: false, bottom: false, inner: true }) } }
  }

  // ===== The front =====
  const fx = (x: number) => x + 25.2
  const WING = [-23.2, -21.0, -18.25, -16.1], wingR = WING.map((x) => 2 * XC - x).reverse()
  const MID = [-2, -1, 0, 1, 2].map((k) => XC + 4.95 * k), mid = (p: number, w: number) => MID.map((c) => many([fx(c - p), fx(c + p)], w))
  const wing = (q: number[]) => [many(q.slice(0, 2).map(fx)), many(q.slice(2).map(fx))]
  const row = (z: [number, number], w = 1.25): Row => ({ z0: z[0], z1: z[1], sill: z === F4, groups: [...wing(WING), ...mid(1.1, w), ...wing(wingR)] })
  const A = (c: number, hw: number, sill = 10.3, spring = 11.7, top = 13.45): Arch => ({ c, hw, sill, spring, top })
  arcade(FRONT, TERRACE - 0.05, STRING + 0.05, [-20.1, -15.15, -9.9, -4.95, 0, 4.95, 9.9, 15.15, 20.1].map((d) => A(fx(XC + d), 1.72, TERRACE + 0.05, 11.75, 13.5)), true, detail ? 10 : 5)
  const lowMid = MID.map((c) => [{ s0: fx(c - 1.73), s1: fx(c + 1.73) }]), lowRow = (z: XY): Row => ({ z0: z[0], z1: z[1], groups: [...wing(WING), ...lowMid, ...wing(wingR)] })
  facade(FRONT, STRING, CORNICE + 0.05, detail ? [row(F2), row(F3), row(F4)] : [lowRow([F2[0], F4[1]])]); between(FRONT)
  mark('front')
  // giant order: paired shafts between the bays, balusters between the windows, relief panels between the floors
  const PIL = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((k) => fx(XC + 4.95 * k)), TOP = 21.55
  for (const s of PIL) {
    if (!detail) { rail(stone, FRONT, s - 0.62, s + 0.62, -0.07, 0.34, TERRACE - 0.05, TOP + 0.05, { top: false, bottom: false }); continue }
    rail(stone, FRONT, s - 0.66, s + 0.66, -0.07, 0.1, TERRACE - 0.05, TOP + 0.05, { top: false, bottom: false })
    for (const q of [-0.4, 0.4]) shaft(FRONT, s + q, 0.27, TERRACE - 0.03, TOP + 0.05, 5, 0.09)
    for (let z = 11.2; z < 21; z += 1.95) rail(stone, FRONT, s - 0.13, s + 0.13, 0.05, 0.27, z, z + 0.42, { bottom: false })
  }
  for (const c of MID) {
    const s = fx(c)
    if (detail) {
      shaft(FRONT, s, 0.2, 15.1, 20.9, 5, 0); for (const z of [15.1, 16.6, 18.1, 19.6, 20.6]) shaft(FRONT, s, 0.27, z, z + 0.32, 4, 0)
      for (const q of [-1.1, 1.1]) {
        rail(stone, FRONT, s + q - 0.62, s + q + 0.62, -0.07, 0.1, 17.62, 18.62)
        for (const u of [-0.24, 0.24]) for (const v of [17.86, 18.18]) rail(stone, FRONT, s + q + u - 0.17, s + q + u + 0.17, 0.05, 0.17, v, v + 0.24)
      }
      for (const q of [-1.87, -0.35, 0.35, 1.87]) rail(stone, FRONT, s + q - 0.08, s + q + 0.08, -0.07, 0.16, 15.05, TOP + 0.03, { top: false })
    } else rail(stone, FRONT, s - 0.46, s + 0.46, -D, 0.1, 15.05, 24.25, { top: false, bottom: false })
    rail(stone, FRONT, s - 1.8, s + 1.8, -0.07, 0.34, STRING, 15.05)
    if (detail) for (let i = 0; i < 7; i++) rail(stone, FRONT, s - 1.63 + i * 0.5, s - 1.37 + i * 0.5, -0.05, 0.26, STRING - 0.2, STRING + 0.03, { top: false })
  }
  for (const [a, b] of [[0, PIL[0] - 0.7], [PIL[5] + 0.7, FRONT.len]]) { rail(stone, FRONT, a - (a ? 0 : 0.0), b, -0.07, 0.22, STRING, 15.0, { ends: true }); if (detail) for (let s = a + 0.35; s < b - 0.2; s += 0.5) rail(stone, FRONT, s - 0.13, s + 0.13, -0.05, 0.16, STRING - 0.2, STRING + 0.03, { top: false }) }
  // balcony along the middle of the fourth floor
  const B0 = PIL[0] - 0.75, B1 = PIL[5] + 0.75
  rail(stone, FRONT, B0, B1, -0.07, 0.5, TOP, 21.8); rail(stone, FRONT, B0 - 0.1, B1 + 0.1, -0.07, 0.8, 21.78, 22.05)
  { const l = new Line([[B0 - 25.2 + 0.02, -24.15], [B0 - 25.2 + 0.02, -24.88], [B1 - 25.2 - 0.02, -24.88], [B1 - 25.2 - 0.02, -24.15]]); railing(l, 0, l.len, 0, 22.05, 22.98, 0.45, 0.04); if (detail) rail(white, l, 5.5, 20.5, -0.03, 0.03, 22.33, 22.41, { inner: true }) }
  // ----- the two figure groups on their pedestals -----
  for (const s of [PIL[2], PIL[3]]) {
    const x = s - 25.2, y = -24.2, m = s === PIL[2] ? 1 : -1
    prism(stone, rect(x - 0.85, y - 0.68, x + 0.85, y + 0.07), TERRACE - 0.05, 11.45)
    if (!detail) { prism(stone, rect(x - 0.65, y - 0.6, x + 0.65, y + 0.07), 11.44, 14.1); continue }
    prism(stone, rect(x - 0.95, y - 0.74, x + 0.95, y + 0.07), 11.3, 11.5, { bottom: true })
    const L = (dx: number, dy: number, z: number, rx: number, ry: number, rz: number, n = 7) => lump(stone, [x + dx * m, y - dy, z], [rx, ry, rz], n)
    L(0, 0.34, 12.05, 0.98, 0.46, 0.7); L(-0.4, 0.44, 12.45, 0.5, 0.4, 0.58); L(0.18, 0.34, 13.15, 0.6, 0.42, 0.82); L(0.22, 0.42, 14.12, 0.3, 0.29, 0.34)
    L(0.7, 0.4, 12.85, 0.28, 0.32, 0.7, 5); L(-0.38, 0.46, 13.3, 0.5, 0.26, 0.28, 5); L(-0.6, 0.56, 11.95, 0.26, 0.24, 0.44, 5); L(-0.6, 0.56, 12.6, 0.2, 0.2, 0.24, 5); L(0.42, 0.62, 11.95, 0.24, 0.2, 0.42, 5)
  }
  mark('front order')

  // ===== The returns, the bays under the turrets and the sides =====
  const retW = (l: Line, m: number) => {
    arcade(l, TERRACE - 0.05, STRING + 0.05, [A(m, 1.5, 10.0, 11.75, 13.3)])
    facade(l, STRING, CORNICE + 0.05, [...floors([many([m - 1.05, m + 1.05], 1.15)]), ...top4([one(m)])])
    rail(stone, l, 0, l.len, -0.07, 0.22, STRING, 15.0); between(l)
  }
  retW(W_RET, 2.3); retW(E_RET, 2.6)
  pane(stone, SIDES.p[0], SIDES.p[1], TERRACE - 0.05, CORNICE + 0.05); pane(stone, SIDES.p[7], SIDES.p[8], TERRACE - 0.05, CORNICE + 0.05)
  /** The bay under the west turret and its twin at the north-west corner: two windows a floor round a shaft with a carved figure. */
  const carved = (l: Line, m: number, half: number) => {
    const g = [many([m - 1.32, m + 1.32])]
    arcadeAt(l, m)
    for (const e of [m - half + 0.38, m + half - 0.38]) detail ? [-0.2, 0.2].forEach((q) => shaft(l, e + q, 0.17, TERRACE - 0.03, CORNICE - 0.4, 4, 0.02)) : rail(stone, l, e - 0.35, e + 0.35, -0.07, 0.2, TERRACE - 0.05, CORNICE, { top: false, bottom: false })
    if (!detail) return g
    for (const q of [-0.3, 0, 0.3]) shaft(l, m + q, 0.15, 15.05, 21.95, 4, 0.05)
    rail(stone, l, m - 0.52, m + 0.52, -0.07, 0.3, 21.9, 22.15)
    const c = l.at(m, 0.14), F = (z: number, r: number, h: number) => lump(stone, [c[0], c[1], z], [r, r, h], 6)
    F(22.6, 0.24, 0.5); F(23.3, 0.3, 0.5); F(23.95, 0.17, 0.22)
    for (const q of [-1.32, 1.32]) for (const z of [21.2, 17.62]) {
      rail(stone, l, m + q - 0.72, m + q + 0.72, -0.07, 0.08, z, z + (z > 20 ? 0.8 : 1.0))
      for (const u of z > 20 ? [-0.48, -0.16, 0.16, 0.48] : [-0.42, 0.42]) for (const v of z > 20 ? [0.22] : [0.14, 0.54]) rail(stone, l, m + q + u - 0.12, m + q + u + 0.12, 0.03, 0.16, z + v, z + v + 0.32)
    }
    return g
  }
  const arcadeAt = (_l: Line, _m: number) => {}
  // west: the bay under the turret
  { const m = W_BAY.len / 2 + 0.05, g = carved(W_BAY, m, W_BAY.len / 2)
    arcade(W_BAY, TERRACE - 0.05, STRING + 0.05, [A(m, 1.72)])
    facade(W_BAY, STRING, CORNICE + 0.05, [...floors(g), ...top4(g)]); between(W_BAY) }
  // the long west side, with the corner bay at its north end
  { const c = wS(34.95), g = carved(WEST, c, 3.2), pairs = W_COL.map(wS).reverse()
    const nar = pairs.map((s, i) => s + (i % 2 ? -0.09 : 0.09)) // the lower windows stand closer in pairs
    arcade(WEST, TERRACE - 0.05, STRING + 0.05, [A(c, 1.8), ...W_ARCH.map(wS).reverse().map((s) => A(s, 1.8))], true, detail ? 10 : 4)
    between(WEST)
    facade(WEST, STRING, CORNICE + 0.05, [...floors([...g, ...chunk(nar, 2)]), ...top4([...g, ...chunk(pairs, 3)])])
    rail(stone, WEST, 6.5, WEST.len, -0.07, 0.22, STRING, 15.0); if (detail) rail(stone, WEST, 6.5, WEST.len, -0.07, 0.12, 21.85, 22.05)
    if (detail) for (const s of [6.62, WEST.len - 0.2]) { rail(dark, WEST, s - 0.07, s + 0.07, -0.05, 0.31, TERRACE - 0.1, CORNICE + 0.02, { top: false, bottom: false }); rail(stone, WEST, s - 0.35, s - 0.1, -0.07, 0.12, TERRACE - 0.03, CORNICE, { top: false, bottom: false }) }
    if (detail) for (const q of W_ARCH) { const s = wS(q); rail(white, WEST, s - 1.8, s + 1.8, -0.2, -0.12, 11.1, 11.18, { inner: true, ends: false }); for (let i = 1; i < 6; i++) rail(white, WEST, s - 1.8 + i * 0.6 - 0.04, s - 1.8 + i * 0.6 + 0.04, -0.19, -0.13, 10.28, 11.12, { top: false, bottom: false, inner: true }) }
  }
  // east: the bay under the turret with a framed three-light front and a balcony on it
  { const m = 3.45, cs = [m - 1.85, m, m + 1.85], g = [many(cs, 1.05)]
    facade(E_BAY, TERRACE - 0.05, CORNICE + 0.05, [{ z0: 10.2, z1: 12.9, groups: g }, ...floors(g), ...top4(g)]); between(E_BAY)
    for (const q of [-2.85, -0.925, 0.925, 2.85]) {
      if (detail) for (const u of [-0.17, 0.17]) shaft(E_BAY, m + q + u, 0.15, TERRACE - 0.03, TOP + 0.03, 4, 0.03)
      else rail(stone, E_BAY, m + q - 0.3, m + q + 0.3, -0.07, 0.2, TERRACE - 0.05, TOP + 0.03, { top: false, bottom: false })
    }
    rail(stone, E_BAY, m - 3.25, m + 3.25, -0.07, 0.42, TOP, 21.95)
    const l = new Line([E_BAY.at(m - 3.2, -0.05), E_BAY.at(m - 3.2, 0.29), E_BAY.at(m + 3.2, 0.29), E_BAY.at(m + 3.2, -0.05)]); railing(l, 0, l.len, 0, 21.95, 22.9, 0.34, 0.035) }
  // the other sides: an arch and a pair of windows a bay
  for (const [l, cs] of [[EAST, E_BAYS], [NE, NE_BAYS], [N2, N2_BAYS], [N1, N1_BAYS]] as [Line, number[]][]) {
    const g = cs.map((c) => many([c - 0.98, c + 0.98])), h = l === EAST ? 1.9 : 1.65
    arcade(l, TERRACE - 0.05, STRING + 0.05, cs.map((c) => A(c, h)), false, detail ? 8 : 4)
    const kind = l === EAST ? undefined : 'plain' as const, plain = l === EAST && detail ? g : cs.map((c) => [{ s0: c - 1.63, s1: c + 1.63 }])
    facade(l, STRING, CORNICE + 0.05, detail ? [F2, F3, F4].map(([z0, z1]) => ({ z0, z1, kind, groups: plain })) : [{ z0: F2[0], z1: F4[1], groups: plain }]); between(l)
  }
  if (detail) rail(stone, new Line(SIDES.p.slice(1, 6)), 0, SIDES.s[5] - SIDES.s[1], -0.07, 0.16, STRING, 14.95)
  mark('sides')

  // ===== The ground floor =====
  // the front: shops either side of three arched doors
  { const l = new Line([PLINTH.p[1], PLINTH.p[2]]), gx = (x: number) => x + 25.6, W = 3.75, st = (x: number) => 4.55 - 0.012 * (x + 25)
    const shops = [-20.1, -15.15, -9.9].map((d) => XC + d), right = shops.map((x) => 2 * XC - x).reverse()
    const a = gx(XC - 7.6), b = gx(XC + 7.6)
    const part = (s0: number, s1: number) => new Line([l.at(s0), l.at(s1)])
    const shop = (xs: number[], s0: number, s1: number) => { const z = Math.max(...xs.map(st)) + 0.5; facade(part(s0, s1), FOOT, 9.55, [{ z0: z, z1: 9.0, kind: 'shop', groups: xs.map((x) => one(gx(x) - s0, W)) }]) }
    shop(shops, 0, a); shop(right, b, l.len)
    arcade(part(a, b), FOOT, 9.55, [-4.95, 0, 4.95].map((d) => ({ c: gx(XC + d) - a, hw: 1.4, sill: 4.4, spring: 6.7, top: 8.3, door: true })), false)
    for (const x of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((k) => XC + 4.95 * k).concat([-20.0, 15.6, -24.95, 22])) { const s = gx(x); if (detail) rail(stone, l, s - 0.42, s + 0.42, -0.07, 0.14, FOOT, 9.0, { top: false, bottom: false }); if (detail) rail(stone, l, s - 0.52, s + 0.52, -0.07, 0.24, 8.95, 9.52, { top: false }) }
    if (detail) for (const d of [-4.95, 0, 4.95]) { const s = gx(XC + d), c = l.at(s, 0.12); lump(stone, [c[0], c[1], 8.5], [0.24, 0.2, 0.3], 6); rail(stone, l, s - 0.3, s + 0.3, -0.07, 0.1, 8.33, 8.95) }
    const w = new Line([PLINTH.p[0], PLINTH.p[1]]), e = new Line([PLINTH.p[2], PLINTH.p[3]])
    facade(w, FOOT, 9.55, [{ z0: 5.0, z1: 9.0, kind: 'shop', groups: [one(2.3, 3.2)] }]); pane(stone, e.p[0], e.p[1], FOOT, 9.55)
  }
  // terrace over it
  { const o = PLINTH.run(0, PLINTH.len, 0.3)
    strip(stone, o, 9.5, TERRACE); deck(stone, o, PLINTH.run(0, PLINTH.len, -0.1), 9.5, false)
    cap(stone, [...o, [20.5, -19.5], [20.5, -24.1], [-25.1, -24.1], [-25.1, -19.4]], TERRACE)
    railing(PLINTH, 0.1, PLINTH.len - 0.1, 0.17, TERRACE, 10.92, 0.55, 0.15) }
  // the glass canopy over the doors
  for (const [x0, x1] of (detail ? [[-10.4, -5.2], [-4.2, -0.4], [0.7, 5.6]] : [[-10.4, 5.6]]) as XY[]) {
    const za = 9.68, zb = 9.8, y0 = -25.0, y1 = -29.9, t = 0.1, v = (x: number, y: number, z: number): V3 => [x, y, z]
    copper.quad(v(x0, y1, zb), v(x1, y1, zb), v(x1, y0, za), v(x0, y0, za)); copper.quad(v(x1, y1, zb - t), v(x0, y1, zb - t), v(x0, y0, za - t), v(x1, y0, za - t))
    copper.quad(v(x0, y1, zb - t), v(x1, y1, zb - t), v(x1, y1, zb), v(x0, y1, zb)); copper.quad(v(x1, y1, zb - t), v(x1, y0, za - t), v(x1, y0, za), v(x1, y1, zb)); copper.quad(v(x0, y0, za - t), v(x0, y1, zb - t), v(x0, y1, zb), v(x0, y0, za))
    if (detail) for (const x of [x0 + 0.5, x1 - 0.5]) { // steel arms under the glass
      const k = 0.06, q = (y: number, z: number) => [v(x - k, y, z), v(x + k, y, z)], A0 = q(y0, 9.12), A1 = q(y1 + 0.2, 9.55), T0 = q(y0, za - 0.05), T1 = q(y1 + 0.2, zb - 0.08)
      white.quad(A1[1], A1[0], A0[0], A0[1]); white.quad(A1[0], T1[0], T0[0], A0[0]); white.quad(T1[1], A1[1], A0[1], T0[1]); white.quad(A1[1], T1[1], T1[0], A1[0])
      rail(white, new Line([[x0, -24.85], [x1, -24.85]]), x - x0 - k, x - x0 + k, -0.05, 0.3, 9.0, 9.56)
    }
  }
  // the other sides, 0.2 m in front of the walls above
  const out2 = (l: Line, a = 0.2, b = 0.2) => { const d = l.n[0], u: XY = [(l.p[1][0] - l.p[0][0]) / l.len, (l.p[1][1] - l.p[0][1]) / l.len], f = (p: XY, k: number): XY => [p[0] + d[0] * 0.2 + u[0] * k, p[1] + d[1] * 0.2 + u[1] * k]; return new Line([f(l.p[0], -a), f(l.p[1], b)]) }
  const G = SIDES.run(0, SIDES.len, 0.2)
  const seg = (i: number) => new Line([G[i], G[i + 1]])
  void out2
  const street = (l: Line, cs: number[], w: number, za: number, zb: number) => {
    if (!detail) { facade(l, FOOT, 9.4, [{ z0: Math.max(za, zb) + 0.3, z1: 8.95, kind: 'shop', groups: cs.map((c) => one(c, w)) }]); return }
    // each bay its own piece, so its foot can follow the street
    const cuts = [0, ...cs.slice(1).map((c, i) => (c + cs[i]) / 2), l.len]
    cs.forEach((c, i) => { const p = new Line([l.at(cuts[i]), l.at(cuts[i + 1])]), z = za + ((zb - za) * c) / l.len + 0.3; facade(p, FOOT, 9.4, [{ z0: Math.max(z, FOOT + 0.3), z1: 8.95, kind: 'shop', groups: [one(c - cuts[i], w)] }]) })
    if (detail) for (const s of cuts.slice(1, -1)) { rail(stone, l, s - 0.3, s + 0.3, -0.07, 0.12, FOOT, 9.35, { top: false, bottom: false }) }
  }
  const cellar = (l: Line, cs: number[], w: number, z0: number, low = detail, kind: 'shop' | 'office' = 'shop') => { facade(l, FOOT, 9.4, [...(low ? [{ z0, z1: 4.9, kind, groups: cs.map((c) => one(c, w * 0.85)) }] : []), { z0: 6.2, z1: 8.85, kind, groups: cs.map((c) => one(c, w)) }]); if (detail) rail(stone, l, 0, l.len, -0.07, 0.16, 5.75, 6.1, { ends: false }) }
  pane(stone, G[0], G[1], FOOT, 9.4); pane(stone, G[7], G[8], FOOT, 9.4)
  { const l = seg(1), e = E_BAY.len; cellar(l, [3.6, ...E_BAYS.map((c) => c + e)], 3.6, 2.65, detail, 'office') }
  cellar(seg(2), NE_BAYS, 3.4, 2.75, false)
  street(seg(3), N2_BAYS, 3.3, 2.6, 2.9); street(seg(4), N1_BAYS, 3.9, 2.9, 3.65)
  { const l = seg(5); street(l, [wS(34.95), ...W_ARCH.map(wS).reverse()], 4.3, 3.65, 4.3) }
  { const l = seg(6); street(l, [l.len / 2], 4.0, 4.3, 4.4) }
  rail(stone, SIDES, 0.4, SIDES.len - 0.4, -0.07, 0.5, 9.35, TERRACE); if (detail) rail(stone, SIDES, 0.5, SIDES.len - 0.5, 0.1, 0.34, 9.12, 9.37, { top: false })
  mark('ground floor')

  // ===== Cornice, attic, roof =====
  const ALL = new Line([...BLOCK.p, ...SIDES.p.slice(1, 8), BLOCK.p[0]])
  { // a closed ring: mitre the seam by hand
    const n = ALL.n.length - 1; const m: XY = [ALL.n[0][0] + 0, ALL.n[0][1] + 0]; void m
    ALL.n[0] = [-1, 1]; ALL.n[n] = [-1, 1]
    // seam at the inner corner beside the west turret: both walls' lines cross there
    ALL.n[0] = [-1, -1]; ALL.n[n] = [-1, -1] }
  rail(stone, ALL, 0, ALL.len, -1.0, 0.75, CORNICE, 25.2, { ends: false, top: false }); deck(dark, ALL.run(0, ALL.len, 0.75), ALL.run(0, ALL.len, -1.0), 25.2, true)
  rail(dark, ALL, 0, ALL.len, 0.62, 0.84, 25.1, 25.32, { inner: detail, bottom: detail, ends: false })
  if (detail) for (let i = 0; i + 1 < ALL.p.length; i++) { const L = ALL.s[i + 1] - ALL.s[i]; if (L > 3) consoles(ALL, ALL.s[i] + 0.15, ALL.s[i + 1] - 0.15, i > 4 && i < 8 ? 2.4 : 1.24) }
  cap(stone, [[20.0, -19.3], [22.7, -19.3], [24.6, -12.5], [20.0, -12.5]], 25.24)
  // attic storey
  const AF = new Line([[-24.65, -18.8], [-24.65, -23.65], [20.05, -23.65], [20.05, -18.8]]) // its ends run into the turrets
  const attic = (l: Line, groups: Group[], top: number, kind?: 'plain') => facade(l, 25.1, top, [{ z0: ATTIC[0], z1: ATTIC[1], groups, kind }])
  const af = (i: number) => new Line([AF.p[i], AF.p[i + 1]])
  { const xs = Array.from({ length: 18 }, (_, i) => XC - 21 + (42 * i) / 17), l = af(1)
    attic(l, chunk(xs.map((x) => x - l.p[0][0]), 3), EAVE + 0.1); attic(af(0), [one(2.6)], EAVE + 0.1); attic(af(2), [one(2.4)], EAVE + 0.1)
    if (detail) for (let i = 0; i < 17; i++) { const s = (xs[i] + xs[i + 1]) / 2 - l.p[0][0]; // lead apron sagging between the windows
      { const o: XY[] = [[s + 0.62, EAVE + 0.05], [s - 0.62, EAVE + 0.05], [s - 0.36, 27.86], [s + 0.36, 27.86]], P = (q: XY, d: number) => at(l.at(q[0], d), q[1]); dark.quad(P(o[2], 0.16), P(o[3], 0.16), P(o[0], 0.16), P(o[1], 0.16)); for (const [i, j] of [[1, 2], [2, 3], [3, 0]]) dark.quad(P(o[i], -0.05), P(o[j], -0.05), P(o[j], 0.16), P(o[i], 0.16)) } } }
  const side = new Line([[24.65, -12.86], ...SIDES.p.slice(2, 6), [-26.62, -12.9]]), AS = new Line(side.run(0, side.len, -0.5)), as = (i: number) => new Line([AS.p[i], AS.p[i + 1]])
  const near = (l: Line, cs: number[]) => cs.map((c) => (detail ? many([c - 0.98, c + 0.98]) : [{ s0: c - 1.63, s1: c + 1.63 }])), wide = (l: Line, cs: number[]) => (detail ? near(l, cs).map((g) => [{ s0: g[0].s0, s1: g[1].s1 }]) : cs.map((c) => [{ s0: c - 1.63, s1: c + 1.63 }]))
  attic(as(0), near(as(0), bays(as(0), nE)), EAVE + 0.05); attic(as(1), wide(as(1), bays(as(1), nNE)), EAVE + 0.05, 'plain'); attic(as(2), wide(as(2), bays(as(2), 2, 0.3, 0.3)), EAVE + 0.05, 'plain'); attic(as(3), wide(as(3), bays(as(3), nN1)), EAVE + 0.05, 'plain')
  { const l = as(4), w = (s: number) => l.len - 0.2 - s; attic(l, [many([w(35.85), w(34.2)]), ...chunk(W_COL.map(w).reverse(), 3)], EAVE + 0.05) }
  mark('cornice, attic')
  // eaves and slopes
  const EF = new Line([[AF.p[0][0], -18.8], AF.p[1], AF.p[2], [AF.p[3][0], -18.8]])
  const slopes: V3[][] = []
  const slope = (l: Line, tops: XY[], z: number, closed: XY[] = []) => {
    const o = l.run(0, l.len, 0.36)
    rail(dark, l, 0, l.len, -0.2, 0.36, z, z + 0.12, { top: false })
    void closed
    for (let i = 0; i + 1 < o.length; i++) {
      const a = tops[i], b = tops[i + 1], q = [at(o[i], z + 0.12), at(o[i + 1], z + 0.12), at(b, RIDGE), at(a, RIDGE)]
      if (dist(a, b) < 0.01) { dark.tri(q[0], q[1], q[2]); slopes.push([q[0], q[1], q[2]]) } else { dark.tri(q[0], q[1], q[2]); dark.tri(q[0], q[2], q[3]); slopes.push(q) }
    }
  }
  const RA: XY = [-20.1, -18.4], RB: XY = [16.1, -18.4]
  slope(EF, [RA, RA, RB, RB], EAVE + 0.02)
  const R: XY[] = [[18.2, -12.86], [23.1, 5.1], [2.4, 22.7], [-3.6, 24.2], [-18.5, 21.2], [-20.35, -12.9]]
  slope(AS, R, EAVE)
  /** Height of the i-th slope at a point. */
  const lie = (i: number) => { const [a, b, c] = slopes[i], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; return (p: XY) => a[2] - (n[0] * (p[0] - a[0]) + n[1] * (p[1] - a[1])) / n[2] }
  { // the end of the east attic beside the turret
    const a = AS.p[0], o = AS.at(0, 0.36), z = lie(3), x = 22.4
    pane(stone, [x, a[1]], a, 25.1, EAVE + 0.05)
    stone.tri(at([x, a[1]], EAVE), at(o, EAVE), at(o, EAVE + 0.12)); stone.tri(at([x, a[1]], EAVE), at(o, EAVE + 0.12), at([x, a[1]], z([x, a[1]]) - 0.02)) }
  // low roofs falling to the court
  { const T = (p: XY) => at(p, RIDGE), C = COURT.map((p) => at(p, RIM)), t = (a: V3, b: V3, c: V3) => dark.tri(a, b, c)
    const [c0, c1, c2, c3, c4] = C, [r0, r1, r2, r3, r4, r5] = R.map(T), a = T(RA), b = T(RB)
    dark.quad(a, b, c1, c0); t(b, r0, c1); dark.quad(c1, r0, r1, c2); dark.quad(c2, r1, r2, c3); t(c3, r2, r3); dark.quad(c4, c3, r3, r4); dark.quad(r5, c0, c4, r4); t(a, c0, r5)
    dark.quad(at([-20.9, -18.5], RIDGE), a, r5, at([-20.9, -12.8], RIDGE)); t(b, at([16.9, -18.4], RIDGE), r0)
    // the front slope ends before the turrets: close what is open under the ridge there
    t(a, at([-20.9, -18.5], RIDGE), at([-20.9, -18.47], 32.92)); t(b, at([16.9, -18.47], 32.79), at([16.9, -18.4], RIDGE)) }
  for (let i = 0; i < 5; i++) pane(stone, COURT[(i + 1) % 5], COURT[i], 4, RIM) // looks into the court
  cap(dark, COURT, 4); prism(stone, rect(-1, -8.9, 9.62, -2.1), 3.9, 14.2, { top: dark })
  /** A slate dormer on slope i, its front `inn` metres in from the eave line l at s. */
  const dormer = (l: Line, s: number, i: number, inn = 0.85, w = 0.68, H = 1.12) => {
    const z = lie(i), P = (u: number, d: number) => l.at(s + u, -d), zf = Math.min(z(P(-w, inn)), z(P(w, inn))), top = zf + H, up = top + 0.12
    const back = (u: number) => { let d = inn; while (z(P(u, d)) < up + 0.02 && d < 8) d += 0.05; return d + 0.1 }, bl = back(-w), br = back(w), f0 = zf - 0.25
    if (!detail) { // glass between slate cheeks
      pane(glass, P(-w, inn), P(w, inn), f0, top); dark.quad(at(P(-w, inn), top), at(P(w, inn), top), at(P(w, br), top), at(P(-w, bl), top))
      dark.tri(at(P(-w, inn), f0), at(P(-w, inn), top), at(P(-w, bl), top)); dark.tri(at(P(w, inn), top), at(P(w, inn), f0), at(P(w, br), top)); return
    }
    pane(dark, P(-w, inn), P(-w + 0.2, inn), f0, top); pane(dark, P(w - 0.2, inn), P(w, inn), f0, top); pane(dark, P(-w + 0.2, inn), P(w - 0.2, inn), f0, zf + 0.2); pane(dark, P(-w + 0.2, inn), P(w - 0.2, inn), top - 0.18, top)
    const q = 0.14, a = P(-w + 0.2, inn), b = P(w - 0.2, inn), a2 = P(-w + 0.2, inn + q), b2 = P(w - 0.2, inn + q), z0 = zf + 0.2, z1 = top - 0.18
    pane(glass, a2, b2, z0, z1); pane(white, a, a2, z0, z1); pane(white, b2, b, z0, z1); white.quad(at(a, z0), at(b, z0), at(b2, z0), at(a2, z0)); white.quad(at(b, z1), at(a, z1), at(a2, z1), at(b2, z1))
    { const d = inn - 0.1; const e = 0.08; // the flat lid stands out a little
      const A0 = P(-w - e, d), B0 = P(w + e, d), C0 = P(w + e, br), D0 = P(-w - e, bl)
      dark.quad(at(A0, up), at(B0, up), at(C0, up), at(D0, up)); dark.quad(at(B0, top), at(A0, top), at(D0, top), at(C0, top)); pane(dark, A0, B0, top, up); pane(dark, B0, C0, top, up); pane(dark, D0, A0, top, up)
      for (const u of [-w + 0.24, w - 0.24]) { const p = P(u - 0.045, inn + 0.07), r = P(u + 0.045, inn + 0.07); pane(white, p, r, z0, z1) }
    }
    dark.tri(at(P(-w, inn), f0), at(P(-w, inn), top), at(P(-w, bl), top)); dark.tri(at(P(w, inn), top), at(P(w, inn), f0), at(P(w, br), top))
  }
  { const l = af(1); for (let k = 0; k < 7; k++) dormer(l, XC + 4.97 * (k - 3) - l.p[0][0], 1) }
  ;[nE, nNE, 2, 0].forEach((n, i) => { const l = as(i), c = i === 2 ? [2.4, 6.1] : bays(l, n); if (n) for (const s of c) dormer(l, s, 3 + i) })
  { const l = as(3); for (const s of [3.2, 7.6, 12]) dormer(l, s, 6) }
  { const l = as(4); for (const y of [-7.1, -3.8, 0.1, 3.6, 7, 11, 14.2, 17.6]) dormer(l, l.where(1, y), 7) }
  mark('roof')

  // ===== Turrets =====
  TURRETS.forEach((c, k) => {
    const q = ring(c, TH), outer = k ? 1 : 3
    for (let i = 0; i < 4; i++) {
      const l = new Line([q.p[i], q.p[i + 1]]), m = TH, slits = [m - 1.28, m + 1.28].map((s) => one(s, 0.26))
      const rows: Row[] = []
      if (i === outer) rows.push({ z0: 26.5, z1: 28.35, groups: detail ? [one(m - 1.35, 0.55), one(m, 1.2), one(m + 1.35, 0.55)] : [many([m - 1.35, m, m + 1.35], 0.9)], sill: false })
      if (i === 0) { rows.push({ z0: 29.1, z1: 30.1, groups: [one(m, 0.62)], sill: false }); if (detail) rows.push({ z0: 31.6, z1: 32.1, groups: [one(m, 0.6)], sill: false }) }
      if (detail) rows.push({ z0: 33.85, z1: 34.65, kind: 'slit', groups: slits })
      facade(l, 25.1, 36.0, rows)
      if (i === outer) rail(stone, l, -0.1, 2 * TH + 0.1, -0.07, 0.16, 26.0, 26.25)
      if (i === outer && detail) for (const s of [m - 0.82, m + 0.82]) shaft(l, s, 0.13, 26.24, 28.9, 4, 0.03)
      // carved corbels in pairs under the cornice, square panels between them
      const seen = i === 0 || i === outer || detail, rich = i === 0 || i === outer || (k === 0 && i === 2)
      if (seen && detail) for (const s of [0.45, m, 2 * TH - 0.45]) {
        if (detail) { for (const u of [-0.24, 0.24]) { rail(stone, l, s + u - 0.17, s + u + 0.17, -0.07, 0.3, 35.1, 36.02, { top: false })  }
          if (rich) rail(stone, l, s - 0.44, s + 0.44, -0.07, 0.08, 34.0, 34.85); if (rich) rail(stone, l, s - 0.22, s + 0.22, 0.03, 0.17, 34.2, 34.65) }
      }
      if (detail && rich) for (const s of [m - 0.72, m + 0.72]) rail(stone, l, s - 0.06, s + 0.06, -0.07, 0.08, i === outer ? 28.95 : i ? 32.5 : 32.4, 35.95, { top: false })
    }
    const cor = ring(c, TH), closed = (l: Line) => { l.n[0] = [-1, -1]; l.n[4] = [-1, -1]; return l }; closed(cor)
    if (detail) rail(stone, cor, 0, cor.len, -0.2, 0.22, 35.95, 36.2, { ends: false, top: false }); rail(stone, cor, 0, cor.len, -1.2, 0.42, detail ? 36.18 : 35.95, 36.65, { ends: false })
    { const r = closed(ring(c, TH + 0.27)); railing(r, 0, r.len, 0, 36.65, 37.6, 0.62, 0.16) }
    const h = 2.15, u = ring(c, h)
    for (let i = 0; i < 4; i++) { const l = new Line([u.p[i], u.p[i + 1]]); facade(l, 36.6, 39.35, !detail ? [] : [{ z0: 37.7, z1: 38.75, kind: 'slit', groups: [one(h - 0.95, 0.28), one(h + 0.95, 0.28)] }]); if (detail) for (const s of [0.3, h - 0.3, h + 0.3, 2 * h - 0.3]) rail(stone, l, s - 0.12, s + 0.12, -0.07, 0.08, 36.62, 39.35, { top: false, bottom: false }) }
    const e = closed(ring(c, 2.45)); rail(copper, e, 0, e.len, -0.5, 0, 39.28, 39.45, { top: false, ends: false })
    for (let i = 0; i < 4; i++) copper.tri(at(e.p[i], 39.45), at(e.p[i + 1], 39.45), at(c, 41.6))
    if (detail) prism(copper, rect(c[0] - 0.07, c[1] - 0.07, c[0] + 0.07, c[1] + 0.07), 41.4, 42.2)
  })
  mark('turrets')

  // ===== On the roof =====
  prism(stone, rect(-14.5, -14.5, -8.8, -9.0), 31, 34.0, { top: dark }); if (detail) prism(stone, rect(-9.3, 14.8, -5.6, 17.6), 31, 34.0, { top: dark })
  { const c: XY = [12, 2.9], a = 0.87, f = (x: number, y: number): XY => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; prism(stone, [f(-2.2, -1.75), f(2.2, -1.75), f(2.2, 1.75), f(-2.2, 1.75)], 30.8, 34.9, { top: dark }) }
  if (detail) prism(white, [[13.2, -6.2], [15.4, -6.7], [17.4, 1.7], [15.2, 2.3]], 31, 34.6)
  if (detail) for (const [x, y, w, d, z] of [[-15.4, -1.5, 1.4, 1.4, 33.6], [-16, -7.2, 1.2, 1.2, 33.5], [-0.3, 16, 1.7, 1.6, 33.1], [8.9, 8.7, 1.3, 1.3, 32.9], [6.8, 11.5, 1, 1, 32.9], [-13.6, 10.2, 4.4, 2.9, 33.6], [-14, 2.7, 4.4, 2.9, 33.6]]) prism(white, rect(x - w / 2, y - d / 2, x + w / 2, y + d / 2), 31, z, { top: w > 2 ? dark : white })
  // ----- ESSEN between the two city arms -----
  const SY = -18.1, Z0 = 36.75, CAP = 1.95
  const letters: [string, number, number][] = [['E', -9.6, 1.6], ['S', -6.1, 1.68], ['S', -2.75, 1.68], ['E', 0.45, 1.6], ['N', 3.95, 1.75]]
  for (const [ch, x, w] of letters) {
    const p = new Pen(), sw = 0.22, h = sw / 2, W = w / CAP, r = W - h, n = detail ? 5 : 2
    if (ch === 'E') p.moveTo([h, 0]).lineTo([h, 1]).moveTo([h, h]).lineTo([W, h]).moveTo([h, 0.5]).lineTo([W - 0.06, 0.5]).moveTo([h, 1 - h]).lineTo([W, 1 - h])
    if (ch === 'N') p.moveTo([h, 0]).lineTo([h, 1]).moveTo([r, 0]).lineTo([r, 1]).moveTo([h, 0.9]).lineTo([r, 0.1])
    if (ch === 'S') { const m = W / 2; p.moveTo([r, 0.7]).cubicTo([r, 0.84], [m + 0.16, 1 - h], [m, 1 - h], n).cubicTo([m - 0.2, 1 - h], [h, 0.88], [h, 0.72], n).cubicTo([h, 0.5], [r, 0.52], [r, 0.29], detail ? 6 : 2).cubicTo([r, 0.14], [m + 0.2, h], [m, h], n).cubicTo([m - 0.18, h], [h, 0.16], [h, 0.31], n) }
    strokes(sign, p.paths, { width: sw, depth: 0.32, back: true, place: (u, v, o) => [x + u * CAP, SY - o, Z0 + v * CAP] })
  }
  const FR = new Line([[-14.6, SY], [11.2, SY]])
  for (const z of detail ? [35.35, 36.8, 38.5] : [36.8, 38.5]) rail(white, FR, 0, FR.len, -0.08, 0.12, z, z + 0.13, { inner: true })
  for (const x of detail ? [-14.0, -9.38, -4.3, 0.7, 5.7, 10.6] : [-13.6, -4.3, 0.7, 10.0]) prism(white, rect(x - 0.09, SY - 0.11, x + 0.09, SY + 0.1), 33.6, 38.58)
  if (detail) for (const x of [-14.0, -9.38, -4.3, 0.7, 5.7, 10.6]) { const k = 0.06, a = SY + 0.05, b = SY + 2.2, zb = 33.0; const Q = (y: number, z: number, u: number): V3 => [x + u * k, y, z]; // stays behind the frame
    white.quad(Q(b, zb, 1), Q(b, zb, -1), Q(a, 37.0, -1), Q(a, 37.0, 1)); white.quad(Q(a, 36.85, 1), Q(a, 36.85, -1), Q(b, zb - 0.15, -1), Q(b, zb - 0.15, 1)); white.quad(Q(a, 36.85, 1), Q(b, zb - 0.15, 1), Q(b, zb, 1), Q(a, 37.0, 1)); white.quad(Q(b, zb - 0.15, -1), Q(a, 36.85, -1), Q(a, 37.0, -1), Q(b, zb, -1)) }
  for (const x of [-13.4, 9.85]) {
    /** A flat piece of the arms, its outline counter-clockwise as seen from the south. */
    const plate = (p: Part, o: XY[], y0: number, y1: number, back = true) => { const q = orient(o, true), P = (v: XY, y: number): V3 => [x + v[0], y, v[1]]; for (const [a, b, c] of triangulate(q)) { p.tri(P(a, y0), P(b, y0), P(c, y0)); if (back) p.tri(P(a, y1), P(c, y1), P(b, y1)) } q.forEach((a, i) => { const b = q[(i + 1) % q.length]; p.quad(P(a, y1), P(b, y1), P(b, y0), P(a, y0)) }) }
    const halfL: XY[] = [[0, 36.0], [0, 38.5], [-1.2, 38.62], [-1.1, 37.9], [-1.15, 37.2], [-0.75, 36.4]], y = SY - 0.34
    plate(sign, halfL, y, SY); plate(glass, halfL.map(([u, v]): XY => [-u, v]), y, SY)
    plate(sign, detail ? [[-0.8, 38.6], [0.8, 38.6], [1.0, 39.3], [0.72, 39.3], [0.68, 39.05], [0.42, 39.05], [0.4, 39.35], [0.13, 39.35], [0.13, 39.07], [-0.13, 39.07], [-0.13, 39.35], [-0.4, 39.35], [-0.42, 39.05], [-0.68, 39.05], [-0.72, 39.3], [-1.0, 39.3]] : [[-0.8, 38.6], [0.8, 38.6], [1.0, 39.3], [-1.0, 39.3]], y, SY - 0.05)
    if (detail) {
      plate(sign, [[0.42, 36.75], [0.56, 36.75], [0.62, 38.0], [0.49, 38.3], [0.36, 38.0]], y - 0.08, y + 0.02, false); plate(sign, [[0.25, 36.72], [0.73, 36.72], [0.73, 36.84], [0.25, 36.84]], y - 0.12, y + 0.02, false); plate(sign, [[0.43, 36.45], [0.55, 36.45], [0.55, 36.73], [0.43, 36.73]], y - 0.08, y + 0.02, false)
      plate(glass, [[-0.12, 36.5], [-0.12, 38.1], [-0.35, 38.3], [-0.42, 38.05], [-0.62, 38.25], [-0.98, 38.3], [-0.9, 37.9], [-0.8, 37.85], [-0.85, 37.6], [-0.68, 37.55], [-0.72, 37.3], [-0.45, 37.35], [-0.5, 37.0], [-0.7, 36.8], [-0.35, 36.85]], y - 0.08, y + 0.02, false)
    }
  }
  // ----- the hotel's name on the balcony railing -----
  if (detail) {
    const p = new Pen(), sw = 0.17
    let u = 0
    const put = (paths: XY[][], w: number, gap: number) => { for (const q of paths) p.paths.push(q.map(([a, b]) => [a + u, b] as XY)); u += w + gap }
    const L = (f: (q: Pen) => void) => { const q = new Pen(); f(q); return q.paths as XY[][] }, h = sw / 2
    put(L((q) => q.moveTo([0.5, 0.72]).cubicTo([0.5, 0.86], [0.42, 1 - h], [0.3, 1 - h], 3).cubicTo([0.16, 1 - h], [h, 0.85], [h, 0.7], 3).lineTo([h, 0.3]).cubicTo([h, 0.15], [0.16, h], [0.3, h], 3).cubicTo([0.44, h], [0.5, 0.18], [0.5, 0.32], 3).lineTo([0.5, 0.45]).lineTo([0.31, 0.45])), 0.59, 0.09)
    const a = L((q) => q.moveTo([0.06, 0.6]).cubicTo([0.1, 0.72], [0.38, 0.76], [0.38, 0.52], 4).lineTo([0.38, 0]).moveTo([0.38, 0.4]).cubicTo([0.2, 0.42], [h, 0.36], [h, 0.21], 3).cubicTo([h, 0.06], [0.3, 0.02], [0.38, 0.22], 3)), r = L((q) => q.moveTo([h, 0]).lineTo([h, 0.72]).moveTo([h, 0.42]).cubicTo([h, 0.6], [0.2, 0.63], [0.32, 0.63], 3)), n = L((q) => q.moveTo([h, 0]).lineTo([h, 0.72]).moveTo([h, 0.45]).cubicTo([h, 0.7], [0.39, 0.72], [0.39, 0.45], 4).lineTo([0.39, 0])), e = L((q) => q.moveTo([h, 0.36]).lineTo([0.39, 0.36]).lineTo([0.39, 0.45]).cubicTo([0.39, 0.7], [h, 0.7], [h, 0.45], 4).lineTo([h, 0.27]).cubicTo([h, 0.04], [0.33, 0.04], [0.4, 0.2], 4))
    put(a, 0.47, 0.09); put(r, 0.32, 0.07); put(n, 0.48, 0.09); put(e, 0.48, 0.09); put(r, 0.32, 0)
    const RY = -24.9, k = 3.0 / u
    strokes(sign, p.paths, { width: sw, depth: 0.14, back: true, place: (a2, v, o) => [-8.15 + a2 * k, RY - o, 21.98 + v * 0.9] })
    const c = new Pen(), s2 = 0.18, g = s2 / 2
    let x = 0
    const cap2 = (ch: string) => {
      const q = new Pen(); let W = 0.72
      if (ch === 'H') q.moveTo([g, 0]).lineTo([g, 1]).moveTo([W - g, 0]).lineTo([W - g, 1]).moveTo([g, 0.52]).lineTo([W - g, 0.52])
      if (ch === 'O') { W = 0.86; q.circle([W / 2, 0.5], W / 2 - g, 0.5 - g, 8) }
      if (ch === 'T') { W = 0.62; q.moveTo([0, 1 - g]).lineTo([W, 1 - g]).moveTo([W / 2, 0]).lineTo([W / 2, 1 - g]) }
      if (ch === 'E' || ch === 'F' || ch === 'L') { W = 0.56; q.moveTo([g, 0]).lineTo([g, 1]); if (ch !== 'F') q.moveTo([g, g]).lineTo([W, g]); if (ch !== 'L') q.moveTo([g, 0.52]).lineTo([W - 0.05, 0.52]).moveTo([g, 1 - g]).lineTo([W, 1 - g]) }
      if (ch === 'A') { W = 0.8; q.moveTo([g, 0]).lineTo([W / 2, 1 - g]).lineTo([W - g, 0]).moveTo([0.2, 0.3]).lineTo([W - 0.2, 0.3]) }
      if (ch === 'N') q.moveTo([g, 0]).lineTo([g, 1]).lineTo([W - g, 0]).lineTo([W - g, 1])
      if (ch === 'D') q.moveTo([g, g]).lineTo([g, 1 - g]).lineTo([0.32, 1 - g]).cubicTo([W + 0.03, 1 - g], [W + 0.03, g], [0.32, g], 4).lineTo([g, g])
      if (ch === 'S') { W = 0.62; const m = W / 2, rr = W - g; q.moveTo([rr, 0.74]).cubicTo([rr, 0.95], [g, 0.98], [g, 0.73], 3).cubicTo([g, 0.5], [rr, 0.53], [rr, 0.28], 2).cubicTo([rr, 0.02], [g, 0.05], [g, 0.28], 3); void m }
      if (ch === ' ') W = 0.3
      c.add(q, x, 0); x += W + 0.13
    }
    for (const ch of 'HOTEL HANDELSHOF ESSEN') cap2(ch)
    const j = 8.35 / x
    strokes(sign, c.paths, { width: s2, depth: 0.14, back: true, place: (a2, v, o) => [-4.8 + a2 * j, RY - o, 22.2 + v * 0.55] })
  } else for (const [a, b, z0, z1] of [[-8.15, 3.5, 22.2, 22.75]]) prism(sign, rect(a, -25.1, b, -24.93), z0, z1, { bottom: true })
  mark('signs')
  return { stone, glass, white, dark, copper, sign }
}

/** Night photo of 2013: uplights on the ledge between the west arches wash the arcade, weakly the floors above. */
const flood = (p: V3, n: V3) => {
  const h = p[2] - LIFT
  if (n[0] > -0.5 || p[0] > -24.2 || p[1] < -12.5 || p[1] > 19.6 || h < 9.8 || h > 25) return 0
  return h < 15.2 ? 0.8 - 0.05 * (h - 10) : Math.max(0.08, 0.3 - 0.03 * (h - 15))
}

for (const detail of [false, true]) {
  const m = build(detail)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.stone, material: { ...finish('sandstone', 0xbda88c), floodlight: flood } },
    { part: m.glass, material: PALETTE.window },
    { part: m.white, material: finish('frame-white', 0xe6e4de, 0.7) },
    { part: m.dark, material: finish('roof-tiles', 0x6f665f) },
    { part: m.copper, material: PALETTE.copper },
    { part: m.sign, material: finish('neon-essen-yellow', 0xe8d04a, 0.6) },
  ]
  const tris = () => parts.reduce((a, p) => a + p.part.triangles, 0), before = tris(), size = writeGlb(ID, parts).length
  if (!process.env.PLAIN) closeUp(parts, detail ? roomFor(before, 40000, size, 1_500_000) : roomFor(before, 5000, size, 250_000))
  const glb = writeGlb(ID, parts), file = `models/${ID}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, glb)
  console.log(file, before, size, '->', tris(), 'triangles', glb.length, 'bytes')
}
