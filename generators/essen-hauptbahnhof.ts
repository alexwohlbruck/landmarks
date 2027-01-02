/**
 * Essen Hauptbahnhof, the north entrance building: glazed hall behind a wide canopy, a block with
 * an oversailing roof above it, a metal-clad part west and a 87 m stone wing east. Built in the 1950s,
 * hall and canopy from the rebuilding of 2010.
 *
 * Sources
 * - OSM ways 25019213 (station outline), 523344014, 523344015, 523344016, 439020936, 455391173,
 *   relation 7562830. https://www.openstreetmap.org/way/25019213 (ODbL)
 * - DOM, DGM and DOP of Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0,
 *   https://www.opengeodata.nrw.de/produkte/geobasis/
 * Photos
 * - Essen - Essen Hauptbahnhof (49394430676).jpg and (49394632352).jpg, Fred Romero, CC BY 2.0
 *   (from the north-west and the north-east)
 * - Essen Hauptbahnhof 01.jpg, Christian Alexander Tietgen, CC BY 4.0, 14 July 2018 (from platform 1)
 * - Essen Hauptbahnhof, Verwaltungsgebäude 1.jpg, Wiki05, CC0, 26 March 2017 (the wing from the north-east)
 * - Clp 20140717 1848 Bf Essen Hbf EG.jpg, Christian Liebscher (Platte), CC BY-SA 3.0, 17 July 2014 (from the west)
 * - Essen Hauptbahnhof, Nordseite.jpg, Wiki05, CC BY-SA 3.0 (night)
 *
 * Measured (heights above 84.6 m a.s.l., the forecourt)
 * - Outlines (OSM, DOM), canopy 6.7 to 7.1, skylight 7.8, block wall 15.7, its roof 18.3 to 18.5,
 *   west part 8.6 with a parapet of 11.5, wing eaves 15.6 and ridge 16.5 (DOM).
 * - Window rows, canopy soffit, columns, sign: cameras fitted to the photos (about 0.4 m).
 *   30 bays on the block's front, 16 splayed bays on its track side (counted), wing windows 2 m apart.
 * Estimated
 * - Depth of reveals and fins, the ducts on the west part, the doors under the wing's small canopy.
 *
 * Signs: the DB signs only. Left out: the taxi firm's lettering (its white panel stays), the shops' signs,
 * the lit band round the canopy, which shows on a 2013 night photo only, aerials.
 * the balconies with red boxes on the west part (2014). Not photographed: the
 * wing's ground floor next to the hotel (plain) and its gable. The hotel touches the wing at its
 * north-east corner and stays on the map; the wall steps back 0.6 m from it there.
 * The map's terrain has a false hump of up to 3.9 m at the hall's doors, under the canopy.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes, type Pt } from './lettering'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'essen-hauptbahnhof'
/** Bearing 352.18; origin on the hall's front. Heights below are above 84.6 m a.s.l. */
const LIFT = 0.3 // from there to y = 0, which the map puts 0.3 m under its lowest ground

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
/** Outward normal of an edge of a counter-clockwise outline. */
const out = (a: XY, b: XY): XY => { const l = dist(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
const push = (p: XY, n: XY, d: number): XY => [p[0] + n[0] * d, p[1] + n[1] * d]
/** An outline moved outwards by d (inwards if negative), mitred. */
function offset(poly: XY[], d: number): XY[] {
  return poly.map((p, i) => {
    const n1 = out(poly[(i + poly.length - 1) % poly.length], p), n2 = out(p, poly[(i + 1) % poly.length])
    const k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1])
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k]
  })
}
/** An upright rectangle over a-b, facing its outward side; `inside` faces it the other way. */
function pane(p: Part, a: XY, b: XY, z0: number, z1: number, inside = false) {
  if (inside) p.quad(at(b, z0), at(a, z0), at(a, z1), at(b, z1))
  else p.quad(at(a, z0), at(b, z0), at(b, z1), at(a, z1))
}
function cap(p: Part, poly: XY[], z: number | ((q: XY) => number), up = true, holes: XY[][] = []) {
  const h = typeof z === 'number' ? () => z : z
  for (const [a, b, c] of triangulate(poly, holes)) up ? p.tri(at(a, h(a)), at(b, h(b)), at(c, h(c))) : p.tri(at(a, h(a)), at(c, h(c)), at(b, h(b)))
}
type Ends = { top?: boolean; bottom?: boolean; skip?: number[] }
function prism(p: Part, poly: XY[], z0: number, z1: number, o: Ends = {}) {
  poly.forEach((a, i) => { if (!o.skip?.includes(i)) pane(p, a, poly[(i + 1) % poly.length], z0, z1) })
  if (o.top !== false) cap(p, poly, z1)
  if (o.bottom) cap(p, poly, z0, false)
}
/** A closed band round an outline, from `d0` to `d1` outside it. */
function belt(p: Part, poly: XY[], d0: number, d1: number, z0: number, z1: number, o: Ends & { inner?: number } = {}) {
  const i0 = offset(poly, d0), o0 = offset(poly, d1), n = poly.length
  for (let i = 0; i < n; i++) {
    if (o.skip?.includes(i)) continue
    const j = (i + 1) % n
    pane(p, o0[i], o0[j], z0, z1)
    if (o.top !== false) p.quad(at(o0[i], z1), at(o0[j], z1), at(i0[j], z1), at(i0[i], z1))
    if (o.bottom !== false) p.quad(at(o0[j], z0), at(o0[i], z0), at(i0[i], z0), at(i0[j], z0))
    if (o.inner !== undefined) pane(p, i0[i], i0[j], o.inner, z1, true)
  }
}
/** A box on the wall a-b, from `d0` to `d1` in front of it; no back. */
function onWall(p: Part, a: XY, b: XY, d0: number, d1: number, z0: number, z1: number, o: Ends = {}) {
  const n = out(a, b), [a0, b0, a1, b1] = [push(a, n, d0), push(b, n, d0), push(a, n, d1), push(b, n, d1)]
  pane(p, a1, b1, z0, z1); pane(p, a0, a1, z0, z1); pane(p, b1, b0, z0, z1)
  if (o.top !== false) p.quad(at(a1, z1), at(b1, z1), at(b0, z1), at(a0, z1))
  if (o.bottom !== false) p.quad(at(b1, z0), at(a1, z0), at(a0, z0), at(b0, z0))
}
type Hole = { s0: number; s1: number; z0: number; z1: number; part: Part; depth?: number; reveal?: Part }
/** A wall over a-b with recessed openings, measured along it from a. */
function wall(p: Part, a: XY, b: XY, z0: number, z1: number, holes: Hole[]) {
  const l = dist(a, b), q = (s: number) => lerp(a, b, s / l), n = out(a, b)
  const zs = [...new Set([z0, z1, ...holes.flatMap((h) => [h.z0, h.z1])])].filter((z) => z >= z0 && z <= z1).sort((x, y) => x - y)
  for (let k = 0; k < zs.length - 1; k++) {
    let s = 0
    for (const h of holes.filter((o) => o.z0 <= zs[k] && o.z1 >= zs[k + 1]).sort((x, y) => x.s0 - y.s0)) { if (h.s0 > s + 1e-6) pane(p, q(s), q(h.s0), zs[k], zs[k + 1]); s = h.s1 }
    if (s < l - 1e-6) pane(p, q(s), b, zs[k], zs[k + 1])
  }
  for (const h of holes) {
    const d = -(h.depth ?? 0.2), r = h.reveal ?? p, A = q(h.s0), B = q(h.s1), A1 = push(A, n, d), B1 = push(B, n, d)
    pane(h.part, A1, B1, h.z0, h.z1)
    r.quad(at(A, h.z0), at(A1, h.z0), at(A1, h.z1), at(A, h.z1)); r.quad(at(B1, h.z0), at(B, h.z0), at(B, h.z1), at(B1, h.z1))
    r.quad(at(A, h.z0), at(B, h.z0), at(B1, h.z0), at(A1, h.z0)); r.quad(at(A1, h.z1), at(B1, h.z1), at(B, h.z1), at(A, h.z1))
  }
}
function post(p: Part, x: number, y: number, z0: number, z1: number, r: number, n: number) {
  const q = (i: number): XY => [x + r * Math.cos((2 * Math.PI * i) / n), y + r * Math.sin((2 * Math.PI * i) / n)]
  for (let i = 0; i < n; i++) {
    const nr = (k: number): V3 => [Math.cos((2 * Math.PI * k) / n), Math.sin((2 * Math.PI * k) / n), 0]
    p.tri(at(q(i), z0), at(q(i + 1), z0), at(q(i + 1), z1), undefined, undefined, undefined, [nr(i), nr(i + 1), nr(i + 1)])
    p.tri(at(q(i), z0), at(q(i + 1), z1), at(q(i), z1), undefined, undefined, undefined, [nr(i), nr(i + 1), nr(i)])
  }
}
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

// ===== Helpers for this building =====
/** A plate with a sloping top `h`, `t` thick, sides and underside included. */
function slab(p: Part, poly: XY[], h: (q: XY) => number, t: number, edge = p, under = p) {
  cap(p, poly, h); cap(under, poly, (q) => h(q) - t, false)
  poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; edge.quad(at(a, h(a) - t), at(b, h(b) - t), at(b, h(b)), at(a, h(a))) })
}
type Place = (u: number, v: number, w: number) => V3
/** A flat plate on a sign face, from w0 to w1 toward the reader. */
function plate(p: Part, pts: Pt[], o: Place, w0: number, w1: number, back = false) {
  const n = pts.length
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; p.quad(o(a[0], a[1], w0), o(b[0], b[1], w0), o(b[0], b[1], w1), o(a[0], a[1], w1)) }
  for (let i = 1; i < n - 1; i++) {
    p.tri(o(...pts[0], w1), o(...pts[i], w1), o(...pts[i + 1], w1))
    if (back) p.tri(o(...pts[0], w0), o(...pts[i + 1], w0), o(...pts[i], w0))
  }
}
const rounded = (x0: number, y0: number, x1: number, y1: number, r: number, k = 3): Pt[] =>
  ([[x1 - r, y0 + r, -0.5], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 0.5], [x0 + r, y0 + r, 1]] as const).flatMap(([x, y, a]) =>
    Array.from({ length: k + 1 }, (_, i): Pt => [x + r * Math.cos((a + i / k / 2) * Math.PI), y + r * Math.sin((a + i / k / 2) * Math.PI)]))
/** Single strokes of a plain grotesque, cap height 1, with the advance. */
function glyph(ch: string, n = 4): [Pen, number] {
  const p = new Pen(), o = 0.08, x = 0.74, k = x / 2
  const bowl = () => p.circle([o + 0.25, k], 0.25, k - 0.07, Math.max(4, n * 2))
  switch (ch) {
    case 'D': p.moveTo([o, 0.07]).lineTo([o, 0.93]).lineTo([0.3, 0.93]).quadTo([0.66, 0.93], [0.66, 0.5], n).quadTo([0.66, 0.07], [0.3, 0.07], n).lineTo([o, 0.07]); return [p, 0.8]
    case 'B': p.moveTo([o, 0.07]).lineTo([o, 0.93]).lineTo([0.34, 0.93]).quadTo([0.58, 0.93], [0.58, 0.72], n).quadTo([0.58, 0.52], [0.34, 0.52], n).lineTo([o, 0.52]); p.moveTo([0.34, 0.52]).quadTo([0.63, 0.52], [0.63, 0.3], n).quadTo([0.63, 0.07], [0.34, 0.07], n).lineTo([o, 0.07]); return [p, 0.74]
    case 'H': p.moveTo([o, 0]).lineTo([o, 1]); p.moveTo([0.58, 0]).lineTo([0.58, 1]); p.moveTo([o, 0.52]).lineTo([0.58, 0.52]); return [p, 0.8]
    case 'a': bowl(); p.moveTo([o + 0.5, 0]).lineTo([o + 0.5, x]); return [p, 0.76]
    case 'b': bowl(); p.moveTo([o, 0]).lineTo([o, 1]); return [p, 0.74]
    case 'p': bowl(); p.moveTo([o, -0.26]).lineTo([o, x]); return [p, 0.74]
    case 'o': bowl(); return [p, 0.74]
    case 'u': p.moveTo([o, x]).lineTo([o, 0.28]).quadTo([o, 0.07], [0.3, 0.07], n).quadTo([0.5, 0.07], [0.5, 0.28], n).lineTo([0.5, x]); return [p, 0.68]
    case 'n': p.moveTo([o, 0]).lineTo([o, x]); p.moveTo([o, 0.44]).quadTo([o, x - 0.07], [0.3, x - 0.07], n).quadTo([0.5, x - 0.07], [0.5, 0.44], n).lineTo([0.5, 0]); return [p, 0.68]
    case 'h': p.moveTo([o, 0]).lineTo([o, 1]); p.moveTo([o, 0.44]).quadTo([o, x - 0.07], [0.3, x - 0.07], n).quadTo([0.5, x - 0.07], [0.5, 0.44], n).lineTo([0.5, 0]); return [p, 0.68]
    case 't': p.moveTo([0.2, 0.96]).lineTo([0.2, 0.2]).quadTo([0.2, 0.07], [0.42, 0.07], n); p.moveTo([0.02, x - 0.07]).lineTo([0.42, x - 0.07]); return [p, 0.48]
    case 'f': p.moveTo([0.2, 0]).lineTo([0.2, 0.78]).quadTo([0.2, 0.93], [0.42, 0.93], n); p.moveTo([0.02, x - 0.07]).lineTo([0.4, x - 0.07]); return [p, 0.46]
  }
  throw new Error('no glyph ' + ch)
}

// ===== The building =====
const EAVE = 15.6, ROWS = [[12.5, 14.4], [9.2, 11.1], [5.9, 7.8]]
const BLOCK = rect(-15.4, -11.6, 15, -0.3), TOPF = rect(-14.2, -11, 13.7, -1.3), OVER = rect(-16.6, -12.8, 17, 0.6)
const cw = (r: XY[]) => [...r].reverse()

function build(detail: boolean) {
  const glass = new Part(), stone = new Part(), white = new Part(), grey = new Part(), dark = new Part(), red = new Part()
  /** Upright bars at the bay lines of a-b, from d0 to d1 in front of it. */
  const bars = (p: Part, a: XY, b: XY, bays: number, w: number, d0: number, d1: number, z0: number, z1: number, ends = true) => {
    const l = dist(a, b), h = w / 2 / l
    for (let i = ends ? 0 : 1; i <= bays - (ends ? 0 : 1); i++) { const t = Math.min(1 - h, Math.max(h, i / bays)); onWall(p, lerp(a, b, t - h), lerp(a, b, t + h), d0, d1, z0, z1, { top: false, bottom: false }) }
  }
  const box = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, o: Ends = {}) => prism(p, rect(x0, y0, x1, y1), z0, z1, o)
  const db = (o: Place, back = false) => { // 2.9 by 2.1, from its lower left corner
    plate(red, rounded(0, 0, 2.9, 2.1, 0.32, detail ? 4 : 2), o, 0, 0.3, back)
    plate(white, rounded(0.2, 0.2, 2.7, 1.9, 0.16, detail ? 3 : 1), o, 0.24, 0.37)
    let u = 0.44
    for (const ch of 'DB') { const [pen, adv] = glyph(ch, detail ? 5 : 2); strokes(red, pen.paths, { width: 0.2, depth: 0.09, place: (a, b, w) => o(u + a * 1.36, 0.42 + b * 1.26, 0.35 + w) }); u += adv * 1.36 }
  }

  // ----- the wing: stone, three rows of windows over the shops -----
  const X0 = 15, X1 = 102.4, XH = 95.4, N = -3.5, S = -11.2, NH = -4.15, RIDGE = -7.25
  const holes = (centre: (k: number) => number, n: number, rows: number[][], w: number, x: (c: number) => number): Hole[] =>
    rows.flatMap(([z0, z1]) => Array.from({ length: n }, (_, k) => { const c = x(centre(k)); return { s0: c - w / 2, s1: c + w / 2, z0, z1, part: detail ? white : glass, depth: 0.28 } }))
  const cx = (k: number) => 17.8 + 2 * k
  wall(stone, [XH, N], [X0, N], 3.8, EAVE - 0.05, holes(cx, 39, ROWS, 1.25, (c) => XH - c))
  if (detail) for (let k = 0; k < 39; k++) for (const [z0] of ROWS) for (const [a, b] of [[0.1, 0.42], [0.52, 1.8]])
    onWall(glass, [cx(k) + 0.53, N], [cx(k) - 0.53, N], -0.3, -0.2, z0 + a, z0 + b)
  pane(stone, [X1, NH], [XH, NH], 0, EAVE + 0.1); pane(stone, [XH, NH], [XH, N], 0, EAVE)
  // the track side: narrow windows beside a splay in the stone
  const sRows = [[12.5, 14.6], [9.15, 11.25]], n = detail ? 41 : 13, sx = (k: number) => 17.3 + (84.05 / n) * k, sw = detail ? 0.7 : 1.35, d = 0.45
  wall(stone, [X0, S], [X1, S], 8.2, EAVE - 0.05, sRows.flatMap(([z0, z1]) => Array.from({ length: n }, (_, k) => ({ s0: sx(k) - X0, s1: sx(k) - X0 + sw, z0, z1, part: glass, depth: detail ? d : 0.3 }))))
  if (detail) for (let k = 0; k < n; k++) for (const [z0, z1] of sRows) {
    const x = sx(k)
    stone.quad(at([x + 0.36, S + d - 0.02], z0), at([x + 0.7, S], z0), at([x + 0.7, S], z1), at([x + 0.36, S + d - 0.02], z1))
    onWall(stone, [x - 0.05, S], [x + 0.75, S], 0, 0.1, z0 - 0.12, z0)
  }
  onWall(white, [X0, S], [X1, S], 0, 0.12, 0, 8.2, { bottom: false })
  const z = (q: XY) => 16.5 - 0.2247 * Math.abs(q[1] - RIDGE)
  pane(stone, [X1, S], [X1, NH], 0, EAVE); stone.tri(at([X1, S], EAVE), at([X1, NH], EAVE + 0.1), at([X1, RIDGE], 16.45)); stone.tri(at([X1, S], EAVE), at([X1, NH], EAVE), at([X1, NH], EAVE + 0.1))
  slab(grey, [[X0, RIDGE], [X1 + 0.15, RIDGE], [X1 + 0.15, NH + 0.08], [XH - 0.1, NH + 0.08], [XH - 0.1, N + 0.4], [X0, N + 0.4]], z, 0.22)
  slab(grey, [[X0, S - 0.4], [X1 + 0.15, S - 0.4], [X1 + 0.15, RIDGE], [X0, RIDGE]], z, 0.22)
  if (detail) for (let x = 18; x < 102; x += 4.2) for (const [y0, y1] of [[S - 0.35, RIDGE], [RIDGE, x > XH - 0.4 ? NH - 0.05 : N + 0.35]]) {
    const a: XY = [x, y0], b: XY = [x + 0.1, y0], c: XY = [x + 0.1, y1], e: XY = [x, y1], t = 0.07
    grey.quad(at(a, z(a) + t), at(b, z(b) + t), at(c, z(c) + t), at(e, z(e) + t)); grey.quad(at(e, z(e)), at(a, z(a)), at(a, z(a) + t), at(e, z(e) + t)); grey.quad(at(b, z(b)), at(c, z(c)), at(c, z(c) + t), at(b, z(b) + t))
  }
  // shops, then the doors under a small canopy
  const XS = 68, shops = detail ? 12 : 6, w0 = (XS - 16.4) / shops
  wall(dark, [XS, N], [X0, N], 0, 3.8, Array.from({ length: shops }, (_, k) => ({ s0: k * w0 + 0.25, s1: (k + 1) * w0 - 0.25, z0: 0.75, z1: 3, part: glass, depth: 0.25 })))
  onWall(dark, [XS, N], [16.4, N], 0, 0.12, 3.1, 3.78)
  if (detail) for (let k = 0; k < shops; k++) bars(dark, [XS - k * w0 - 0.25, N], [XS - (k + 1) * w0 + 0.25, N], 3, 0.09, -0.25, -0.08, 0.75, 3, false)
  wall(stone, [XH, N], [XS, N], 0, 3.8, [71.6, 74.3, 77.2, 79.9].map((c) => ({ s0: XH - c - 0.7, s1: XH - c + 0.7, z0: 1.05, z1: 3.1, part: glass, depth: 0.25 })))
  box(grey, 69.5, N, 82, 2.2, 4, 4.35, { bottom: true, skip: [0] })
  for (const x of [69.7, 77.6, 81.6]) box(grey, x, 1.8, x + 0.2, 2, 0, 4.1, { top: false })
  if (detail) for (let x = 72.4; x < 82; x += 3.2) box(grey, x, N, x + 0.14, 2.1, 3.82, 4.02, { bottom: true, top: false })

  // ----- the block above the hall -----
  const [A, B, C, D] = BLOCK // south-west, south-east, north-east, north-west
  pane(stone, B, C, 0, 15.7); pane(stone, C, D, 0, 15.7)
  wall(stone, D, A, 0, 15.7, [[13.05, 15.2], [9.2, 11.6]].map(([z0, z1]) => ({ s0: 7.7, s1: 9, z0, z1, part: glass, depth: 0.25 })))
  belt(stone, BLOCK, -0.35, 0.05, 15.62, 15.8); cap(grey, offset(BLOCK, -0.35), 15.72)
  // the front: a white framed panel, two window rows and the plain band where a taxi firm advertises
  const fa: XY = [13.9, -0.3], fb: XY = [-14.8, -0.3], bays = 30
  onWall(dark, [14.15, -0.3], [-15.05, -0.3], 0, 0.1, 9.05, 15.55)
  onWall(white, fa, fb, 0.1, 0.32, 9.2, 9.7); onWall(white, fa, fb, 0.1, 0.32, 11.2, 12.3); onWall(white, fa, fb, 0.1, 0.32, 14.3, 14.55)
  onWall(white, fa, fb, 0.1, 0.5, 14.62, 15.6)
  for (const [z0, z1] of [[9.7, 11.2], [12.3, 14.3]]) {
    pane(glass, push(fa, [0, 1], 0.17), push(fb, [0, 1], 0.17), z0, z1)
    bars(white, fa, fb, detail ? bays : bays / 2, detail ? 0.24 : 0.36, 0.17, 0.32, z0, z1)
    if (detail) onWall(white, fa, fb, 0.17, 0.26, z0 + 0.42, z0 + 0.52)
  }
  if (detail) {
    bars(white, fa, fb, bays, 0.08, 0.32, 0.39, 11.25, 12.25)
    onWall(white, fa, fb, 0.42, 0.48, 16.15, 16.21); bars(white, fa, fb, 14, 0.06, 0.42, 0.48, 15.6, 16.15)
  }
  // the track side: a grid of splayed concrete
  const F = 16, fx0 = -14.3, fw = (15 - fx0) / F, dp = 0.65, sy = -11.6
  const fin: XY[] = [[-15.4, sy], [15, sy]]
  pane(stone, fin[0], [fx0, sy], 0, 15.7); pane(white, [fx0, sy], fin[1], 0, 9.35); pane(white, [fx0, sy], fin[1], 14.7, 15.7); pane(white, [fx0, sy], fin[1], 11.75, 12.05)
  for (const [z0, z1] of [[9.35, 11.75], [12.05, 14.7]]) for (let k = 0; k < F; k++) {
    const x = fx0 + k * fw, L: XY = [x + 0.08, sy], R: XY = [x + fw - 0.08, sy], L1: XY = [L[0], sy + dp], M: XY = [L[0] + 0.78, sy + dp]
    pane(white, [x, sy], L, z0, z1); pane(white, R, [x + fw, sy], z0, z1)
    pane(glass, L1, M, z0 + 0.7, z1 - 0.1); pane(white, L1, M, z0, z0 + 0.7); pane(white, L1, M, z1 - 0.1, z1)
    pane(white, M, R, z0, z1); stone.quad(at(L, z0), at(L1, z0), at(L1, z1), at(L, z1))
    white.quad(at(L, z0), at(R, z0), at(M, z0), at(L1, z0)); stone.quad(at(L1, z1), at(M, z1), at(R, z1), at(L, z1))
  }
  if (detail) onWall(white, [fx0, sy], fin[1], 0, 0.1, 14.78, 14.9)
  // the set-back top floor and the oversailing roof
  const [a, b, c, e] = TOPF, z0 = 15.72, z1 = 17.2
  for (const [p, q, m] of [[a, b, detail ? 14 : 7], [c, e, detail ? 14 : 7]] as [XY, XY, number][]) {
    pane(glass, p, q, z0, z1); bars(white, p, q, m, detail ? 0.12 : 0.24, 0, 0.09, z0, z1); if (detail) { const t = 0.36 / m; for (let k = 0; k < m; k++) onWall(white, lerp(p, q, (k + 0.68) / m), lerp(p, q, (k + 0.68 + t * 0.09) / m), 0, 0.07, z0, z1, { top: false, bottom: false }) }
    onWall(white, p, q, 0, 0.09, z0, z0 + 0.14)
  }
  pane(white, b, c, z0, z1); const g: XY = [e[0], -8.4]
  pane(white, e, g, z0, z1); pane(glass, g, a, z0, z1); bars(white, g, a, 2, 0.12, 0, 0.09, z0, z1)
  const inner = offset(OVER, -3.2)
  OVER.forEach((p, i) => {
    const q = OVER[(i + 1) % 4], j = (i + 1) % 4
    pane(white, p, q, 18, 18.3); grey.quad(at(p, 18.3), at(q, 18.3), at(inner[j], 18.5), at(inner[i], 18.5))
    stone.quad(at(q, 18), at(p, 18), at(TOPF[i], z1), at(TOPF[j], z1))
  })
  cap(grey, inner, 18.5)
  db((u, v, w) => [-15.4 - w, -2 - u, 13.1 + v])

  // ----- the metal-clad part west -----
  const W0 = -34, W1 = -15.4, MN = -0.2, MS = -12.6, gl = MN - 0.25, col = -32.4
  { // two glazed storeys behind the corner pier, then plain wall
    const ga: XY = [W0, -1.8], gb: XY = [W0, -8.4]
    pane(grey, [W0, MN], ga, 0, 8.6); pane(grey, gb, [W0, MS], 0, 8.6); pane(grey, ga, gb, 7.45, 8.6)
    wall(grey, ga, gb, 0, 7.45, [{ s0: 0, s1: 6.6, z0: 0.75, z1: 7.45, part: glass, depth: 0.25 }])
    const [a2, b2] = [push(ga, [1, 0], 0.25), push(gb, [1, 0], 0.25)]
    onWall(stone, push(a2, [0, 1], -0.08), push(b2, [0, 1], 0.08), 0, 0.32, 3.7, 4.5); bars(dark, a2, b2, detail ? 4 : 3, detail ? 0.12 : 0.24, 0, 0.16, 0.75, 7.45)
    if (detail) { onWall(dark, a2, b2, 0, 0.12, 6.2, 6.3); onWall(dark, a2, b2, 0, 0.14, 3, 3.2); for (let k = 0; k < 4; k++) onWall(dark, a2, b2, 0.32, 0.39, 3.78 + k * 0.19, 3.86 + k * 0.19) }
    const n = detail ? 16 : 8, c = Array.from({ length: n }, (_, i): XY => [-35 + 1.6 * Math.cos((i * 2 * Math.PI) / n), -10.8 + 1.6 * Math.sin((i * 2 * Math.PI) / n)])
    post(grey, -35, -10.8, 0, 9.1, 1.6, n); cap(grey, c, 9.1) // the steel drum of a stair or lift
  } pane(stone, [W0, MS], [W1, MS], 0, 9.3)
  box(stone, W1, MS, -12.6, -11.6, 0, 9.3, { top: false }); belt(grey, rect(W1, MS, -12.6, -11.6), 0, 0.06, 9.24, 9.36, { skip: [2, 3] }); cap(grey, rect(W1, MS, -12.6, -11.6), 9.36)
  box(stone, W0, MS, W1, MS + 0.35, 8.6, 9.3); belt(grey, rect(W0, MS, W1, MS + 0.35), 0, 0.06, 9.24, 9.36, { skip: [1] }); cap(grey, rect(W0, MS, W1, MS + 0.35), 9.36)
  cap(grey, rect(W0, MS + 0.35, W1, MN), 8.6)
  box(grey, W0, MN - 0.45, W1, MN, 7.45, 11.5, { bottom: true }); box(grey, W0, -8.6, W0 + 0.45, MN - 0.45, 8.6, 11.5)
  box(grey, W0, gl, col, MN, 0, 7.45, { top: false })
  pane(glass, [W1, gl], [col, gl], 0, 7.45)
  onWall(stone, [W1 - 0.02, gl], [col, gl], 0, 0.22, 3.7, 4.5)
  bars(dark, [W1, gl], [col, gl], detail ? 12 : 6, detail ? 0.12 : 0.24, 0, 0.16, 0, 3.7); bars(dark, [W1, gl], [col, gl], detail ? 12 : 6, detail ? 0.12 : 0.24, 0, 0.16, 4.5, 7.45)
  onWall(dark, [W1, gl], [col, gl], 0, 0.14, 0, 0.75, { bottom: false }); onWall(dark, [W1, gl], [col, gl], 0, 0.14, 3, 3.2)
  if (detail) {
    onWall(dark, [W1, gl], [col, gl], 0, 0.12, 6.2, 6.3)
    for (let k = 0; k < 4; k++) onWall(dark, [W1 - 0.03, gl], [col, gl], 0.22, 0.29, 3.78 + k * 0.19, 3.86 + k * 0.19)
    for (let k = 0; k < 8; k++) { const q = 7.5 + k * 0.5; onWall(grey, [W1, MN], [W0, MN], 0, 0.06, q, q + 0.43); onWall(grey, [W0, MN], [W0, -8.6], 0, 0.06, q, q + 0.43) }
    for (let k = 0; k < 14; k++) { const q = 0.5 + k * 0.5; onWall(grey, [col, MN], [W0, MN], 0, 0.06, q, q + 0.43); onWall(grey, [W0, MN], [W0, -1.8], 0, 0.06, q, q + 0.43) }
    const o: Place = (u, v, w) => [-33.2 - u, MN + 0.04 + w, 6.75 + v], disc = Array.from({ length: 16 }, (_, i): Pt => [0.5 * Math.cos(i * Math.PI / 8), 0.5 * Math.sin(i * Math.PI / 8)])
    plate(dark, rounded(-0.6, -0.6, 0.6, 0.6, 0.06, 1), o, 0, 0.16); plate(white, disc, o, 0.16, 0.24)
    strokes(dark, [[[0, 0], [0.3, -0.18]], [[0, 0], [0.12, 0.4]]], { width: 0.06, depth: 0.07, place: (u, v, w) => o(u, v, 0.24 + w) })
  }
  for (const [x0, y0, x1, y1, h] of [[-31.6, -10.9, -22.4, -9.2, 10.2], [-22.4, -10.9, -19.8, -1.6, 10.6], [-31.6, -9.2, -28.6, -3.2, 10]]) {
    box(grey, x0, y0, x1, y1, 8.6, h)
    if (detail) for (let t = 1; t < (x1 - x0 > y1 - y0 ? x1 - x0 : y1 - y0); t += 1.5) x1 - x0 > y1 - y0 ? belt(grey, rect(x0 + t, y0, x0 + t + 0.08, y1), 0, 0.07, 8.6, h + 0.07, { inner: h }) : belt(grey, rect(x0, y0 + t, x1, y0 + t + 0.08), 0, 0.07, 8.6, h + 0.07, { inner: h })
  }
  // the escape stair winding up the block's west wall
  const sX = -16.65, sY = -9.4, turns = 2.5, z00 = 8.6, st = detail ? 40 : 10, rr = 1.05
  post(grey, sX, sY, z00, 16.7, 0.11, 6); cap(grey, Array.from({ length: 6 }, (_, i): XY => [sX + 0.11 * Math.cos(i * Math.PI / 3), sY + 0.11 * Math.sin(i * Math.PI / 3)]), 16.7)
  const pol = (i: number, r: number): XY => [sX + r * Math.cos((i / st) * turns * 2 * Math.PI), sY + r * Math.sin((i / st) * turns * 2 * Math.PI)]
  for (let i = 0; i < st; i++) {
    const h = z00 + ((i + 1) * 7.1) / st, t = detail ? 0.08 : 0.2
    prism(grey, [pol(i, 0.08), pol(i, rr), pol(i + 1, rr), pol(i + 1, 0.08)], h - t, h, { bottom: true })
    if (detail) { prism(grey, [pol(i, rr - 0.05), pol(i, rr + 0.02), pol(i + 1, rr + 0.02), pol(i + 1, rr - 0.05)], h + 0.9, h + 1.08, { bottom: true }); if (i % 2 === 0) post(grey, ...pol(i + 0.5, rr - 0.03), h - 0.04, h + 0.95, 0.035, 4) }
  }
  box(grey, -17.7, sY - 1.35, -15.35, sY - 0.1, 15.52, 15.76, { bottom: true })
  if (detail) for (const h of [16.2, 16.75]) { box(grey, -17.7, sY - 1.35, -17.64, sY - 0.1, h, h + 0.06, { bottom: true }); box(grey, -17.64, sY - 1.35, -15.4, sY - 1.29, h, h + 0.06, { bottom: true }) }
  if (detail) for (const [x, y] of [[-17.67, sY - 0.13], [-17.67, sY - 1.32], [-15.45, sY - 1.32]]) post(grey, x, y, 15.7, 16.78, 0.035, 4)

  // ----- hall front and canopy -----
  const HE = 16.4, SOF = 5.5, front: [XY, XY] = [[HE, 0], [W1, 0]]
  pane(glass, ...front, 0, 7); pane(glass, [HE, N], [HE, 0], 0, 7.05); cap(grey, rect(15, N, HE, 0.1), 7.05)
  pane(grey, [W1, 0], [W1, MN], 0, 7.45)
  bars(dark, ...front, detail ? 20 : 8, detail ? 0.12 : 0.24, 0, 0.14, 0, SOF); bars(dark, [HE, N], [HE, 0], 2, 0.12, 0, 0.14, 0, 7)
  for (const h of detail ? [3.1, 4] : [3.1]) onWall(dark, ...front, 0, 0.12, h, h + 0.12)
  onWall(dark, ...front, 0, 0.12, 0, 0.7, { bottom: false })
  const EDGE = rect(-17, 0.05, 17.7, 18.8), IN = rect(-16, 0.05, 16.7, 17.8), UP = rect(-15.5, 0.05, 16.2, 17.3), SKY = rect(-4.2, 4.3, 5.4, 15.5)
  EDGE.forEach((p, i) => { if (i) pane(white, p, EDGE[(i + 1) % 4], 6.2, 6.7) })
  pane(white, [-17, 0.05], [W1, 0.05], 6.2, 6.7); pane(white, [HE - 0.3, 0.05], [17.7, 0.05], 6.2, 6.7); pane(white, [HE - 0.3, 0.05], [16.7, 0.05], SOF, 6.2)
  white.tri([16.7, 0.05, 5.95], [17.7, 0.05, 6.2], [16.7, 0.05, 6.2]); white.tri([-16, 0.05, 6.2], [-17, 0.05, 6.2], [-16, 0.05, 5.95]); pane(white, [-16, 0.05], [W1, 0.05], SOF, 6.2)
  cap(white, [EDGE[0], UP[0], UP[3], UP[2], UP[1], EDGE[1], EDGE[2], EDGE[3]], 6.7)
  for (const i of [1, 2, 3]) {
    const j = (i + 1) % 4
    pane(white, UP[i], UP[j], 6.7, 7.1); pane(white, IN[i], IN[j], SOF, 5.95)
    grey.quad(at(EDGE[j], 6.2), at(EDGE[i], 6.2), at(IN[i], 5.95), at(IN[j], 5.95))
  }
  cap(grey, UP, 7.1, true, [SKY]); cap(white, IN, SOF, false, [SKY])
  cw(SKY).forEach((p, i) => pane(white, p, cw(SKY)[(i + 1) % 4], SOF, 7.2))
  SKY.forEach((p, i) => pane(white, p, SKY[(i + 1) % 4], 7.1, 7.6)); cap(white, SKY, 7.6); cap(white, SKY, 7.2, false)
  const [k0, m0, k1, m1] = [-4.2, 4.3, 5.4, 15.5], kx = (k0 + k1) / 2, my = (m0 + m1) / 2
  for (const [x0, x1] of [[k0 + 0.25, kx - 0.2], [kx + 0.2, k1 - 0.25]]) for (const [y0, y1] of [[m0 + 0.25, my - 0.2], [my + 0.2, m1 - 0.25]]) {
    box(glass, x0, y0, x1, y1, 7.6, 7.72)
    if (detail) for (let k = 1; k < 4; k++) { const x = x0 + ((x1 - x0) * k) / 4; box(white, x - 0.05, y0, x + 0.05, y1, 7.72, 7.79) }
  }
  box(dark, kx - 0.14, m0 - 0.05, kx + 0.14, m1 + 0.05, 7.06, 7.25, { bottom: true, top: false }); box(dark, k0 - 0.05, my - 0.14, k1 + 0.05, my + 0.14, 7.04, 7.25, { bottom: true, top: false })
  for (const x of [-10.2, 11]) box(white, x - 0.5, 13.3, x + 0.5, 14.3, 0, SOF, { top: false })
  if (detail) { // panel joints on the edge
    for (let k = 1; k < 12; k++) for (const [p, q] of [[EDGE[1], EDGE[2]], [EDGE[2], EDGE[3]], [EDGE[3], EDGE[0]]] as [XY, XY][]) { if (k > 6 && p[0] === q[0]) continue; const m = p[0] === q[0] ? 6 : 12; if (k < m) onWall(grey, lerp(p, q, k / m - 0.001), lerp(p, q, k / m + 0.001), 0, 0.06, 6.24, 6.66) }
  }
  // the sign on its front edge
  const sg: Place = (u, v, w) => [2.2 - u, 17.9 + w, 7.3 + v]
  db((u, v, w) => sg(u * 0.62, v * 0.66, w * 0.6), true)
  let u = 2.15
  for (const ch of 'Hauptbahnhof') { const [pen, adv] = glyph(ch, detail ? 3 : 1); strokes(dark, pen.paths, { width: detail ? 0.13 : 0.16, depth: 0.14, back: true, place: (p, q, w) => sg(u + p * 0.98, 0.3 + q * 0.98, w) }); u += adv * 0.86 }
  for (const v of [0.42, 1.08]) box(grey, 2.2 - u, 17.8, 2.3, 17.92, 7.3 + v, 7.38 + v, { bottom: true })
  for (const t of [-0.1, 2, u * 0.5 + 1, u]) box(grey, 2.2 - t - 0.05, 17.68, 2.2 - t + 0.05, 17.78, 6.7, 8.5)

  return { glass, stone, white, grey, dark, red }
}

/** The canopy's underside and columns stand in its downlights at night. */
const lit = (p: V3) => (p[1] > 0.5 && p[2] < 6.4 && p[0] > -17.2 && p[0] < 17.8 ? 0.8 : 0)
for (const detail of [false, true]) {
  const m = build(detail)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.001) p.pos[i] += LIFT
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.glass, material: { ...PALETTE.window, color: 0x61707a } },
    { part: m.stone, material: finish('station-travertine', 0xa99c85) },
    { part: m.white, material: { ...finish('panel-white', 0xdad7d0, 0.7), floodlight: lit } },
    { part: m.grey, material: finish('cladding-grey', 0x84888c, 0.7) },
    { part: m.dark, material: finish('frame-dark', 0x4d5257, 0.7) },
    { part: m.red, material: { name: 'neon', color: 0xd9281f, roughness: 0.6 } },
  ]
  const tris = () => parts.reduce((a, p) => a + p.part.triangles, 0), before = tris(), size = writeGlb(ID, parts).length
  if (!process.env.PLAIN) closeUp(parts, detail ? roomFor(before, 40000, size, 1_500_000) : roomFor(before, 6500, size, 250_000))
  const glb = writeGlb(ID, parts), file = `models/${ID}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, glb)
  console.log(file, before, size, '->', tris(), 'triangles', glb.length, 'bytes')
}
