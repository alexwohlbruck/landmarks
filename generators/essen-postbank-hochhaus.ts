/**
 * Postbank-Hochhaus, Essen: the former Postscheckamt of 1963 to 1968, a narrow slab of 17
 * floors standing on a wide two-storey block with a courtyard, 92 m high, after Lever House in New York.
 *
 * Sources
 * - OSM relation 7703509 (block), ways 537748115 (tower), 304882607, 41391517, 537748109,
 *   537748103, 171441851 (parts and courtyard). https://www.openstreetmap.org/relation/7703509 (ODbL)
 * - DOM (1 m) and DOP of Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0,
 *   https://www.opengeodata.nrw.de/produkte/geobasis/
 * - https://de.wikipedia.org/wiki/Postbank-Hochhaus_(Essen) (CC BY-SA 4.0): 91.59 m, 17 floors
 *   over a flat block of two, curtain wall with light-metal ribs, listed since 2010.
 * Photos
 * - Südviertel-Essen-Rheinstahl-Hochhaus-Postbank-Hochhaus-2026.jpg, Tuxyso, CC BY-SA 4.0,
 *   21 February 2026 (west and south faces, roof)
 * - Panoramax 8a65eeb0-7d14-4c21-91d3-19dc6918006f, VeeBack02, CC BY-SA 4.0, 14 November 2026
 *   (east and north faces, block)
 * - Postbank-Hochhaus Essen1.jpg, Wiki05, CC BY-SA 3.0, 2013 (from above, south and east)
 * - Postbank-Hochhaus-Essen-Abend-2013.jpg, Tuxyso, CC BY-SA 3.0 (west and south, block)
 * - Essen - Postbank Hochhaus vom Essener Hbf aus.jpg, PainWithChocolate, CC BY-SA 4.0
 *   (north and east faces)
 * - NRW, Essen, Sudviertel - Rellinghauserstrasse, Postbank Hochhaus.jpg, CC BY-SA 3.0, 2010
 *
 * Measured (heights above 88.0 m a.s.l., the street)
 * - Outlines (OSM, checked with the DOM); block 9.1, its top storey 12.2, tower parapet 87.8,
 *   roof 86.2, plant 91.6, aerial platform 95.6, highest aerial 100.7 (DOM); light well (DOP).
 * - 15 window rows 4.29 m apart, the top one at 80.8, a plant floor in place of the tenth:
 *   camera fitted to the photo from above (about 0.5 m). 12 bays on the short faces, 30 on
 *   the long ones (counted).
 * Estimated
 * - Depth of ribs and louvres, the block's window
 *   band and the recess of its ground floor (OSM's black parts), roof units.
 * Invented
 * - Which panes have curtains drawn.
 *
 * The blue Postbank signs on roof and block were there in 2013; both 2026 photos show bare
 * screens, so there is no sign. Not photographed: the courtyard (its upper storey
 * drawn like the street front, ground floor and tower side as plain dark walls), the ground floor on the north (plain) and the entrance. Left out: trees, the low
 * room in the courtyard, the ramp to the garage, the glass roof over the U-Bahn stairs east.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'essen-postbank-hochhaus'
/** Bearing 356.1. Heights below are above 88.0 m a.s.l. */
const LIFT = 1.55 // from there to y = 0, which the map puts 0.3 m under its lowest ground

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

// ===== The building =====
const W0 = 80.8, H = 4.29, WIN = 2.1, FOOT = 12.2, TOP = 87.5, BASE = 9.1, SOFFIT = 3.8, SILL = 5.9, LINTEL = 7.45
const TOWER = rect(-7.4, -23.7, 9.1, 22.95), BLOCK = rect(-55.85, -26.65, 31.85, 25.95), SHOPS = rect(-52.3, -23.4, 28.65, 22.6)
const cw = (r: XY[]) => [...r].reverse()

function build(detail: boolean) {
  const glass = new Part(), lit = new Part(), louvre = new Part(), dark = new Part(), alu = new Part(), gravel = new Part()
  let seed = 11
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648 }
  /** A row of panes over a-b, some with the curtains drawn. */
  const row = (a: XY, b: XY, bays: number, z0: number, z1: number, share = 0.45) => {
    for (let i = 0; i < bays;) {
      const n = Math.min(bays - i, detail ? 1 + Math.floor(rnd() * 5) : 3 + Math.floor(rnd() * 5))
      pane(rnd() < share ? lit : glass, lerp(a, b, i / bays), lerp(a, b, (i + n) / bays), z0, z1); i += n
    }
  }
  /** Upright bars on a-b at the bay lines, from d0 to d1 in front of it. */
  const bars = (p: Part, a: XY, b: XY, bays: number, w: number, d0: number, d1: number, z0: number, z1: number, o: Ends = { top: false, bottom: false }, step = 1) => {
    const l = dist(a, b), h = w / 2 / l
    for (let i = step; i < bays; i += step) onWall(p, lerp(a, b, i / bays - h), lerp(a, b, i / bays + h), d0, d1, z0, z1, o)
  }

  // ----- the slab -----
  const core = offset(TOWER, -0.12), bays = [12, 30, 12, 30]
  const spandrel = (z0: number, z1: number) => {
    belt(louvre, TOWER, -0.12, 0, z0, z1)
    if (detail) for (let k = 0, n = Math.round((z1 - z0) / 0.44); k < n; k++) { const z = z0 + ((k + 0.5) * (z1 - z0)) / n; belt(louvre, TOWER, 0, 0.04, z - 0.09, z + 0.09) }
  }
  let low = FOOT
  for (let i = 15; i >= 0; i--) {
    const z1 = W0 - i * H, z0 = z1 - WIN
    if (i === 9) continue
    if (i === 8) { spandrel(low, z0 - 2.1); belt(dark, TOWER, -0.12, 0.02, z0 - 2.1, z0) } else spandrel(low, z0)
    core.forEach((a, f) => row(a, core[(f + 1) % 4], bays[f], z0, z1)); low = z1
  }
  spandrel(low, 84.8); belt(dark, TOWER, -0.12, 0.02, 84.8, TOP, { bottom: false })
  belt(alu, TOWER, -0.5, 0.3, TOP, 87.8, { inner: 86.2 }); cap(gravel, offset(TOWER, -0.5), 86.2)
  TOWER.forEach((a, f) => bars(alu, a, TOWER[(f + 1) % 4], bays[f], detail ? 0.12 : 0.16, -0.14, 0.11, FOOT - 0.1, TOP, { top: false, bottom: detail }))
  for (const [x, y] of TOWER) { const s = (v: number, c: number) => v + Math.sign(v - c) * 0.13, t = (v: number, c: number) => v - Math.sign(v - c) * 0.27, X = [s(x, 0), t(x, 0)].sort((p, q) => p - q), Y = [s(y, 0), t(y, 0)].sort((p, q) => p - q); prism(alu, rect(X[0], Y[0], X[1], Y[1]), FOOT - 0.1, TOP, { top: false, bottom: true }) }
  const neck = offset(TOWER, -1.2)
  prism(dark, neck, 0, FOOT, { top: false }); cap(dark, core, FOOT, false, [neck])

  // ----- the plant on its roof -----
  prism(dark, rect(-6.2, 11.6, 6.4, 18.9), 86.2, 91.7)
  prism(alu, rect(-6.25, -11.2, -6.05, 11.5), 86.2, 91.5); prism(alu, rect(6.3, -20.3, 6.5, 11.5), 86.2, 91.5)
  if (detail) { onWall(dark, [-6.25, 11.4], [-6.25, -11.1], 0, 0.1, 89.7, 89.85); for (let k = 0; k < 8; k++) onWall(dark, [-6.25, 11.4 - k * 3.2], [-6.25, 11.28 - k * 3.2], 0, 0.08, 86.2, 91.4) }
  if (detail) for (let y = -10; y < 11; y += 3.4) { prism(dark, rect(-6.02, y, -5.85, y + 0.17), 86.2, 91.3); prism(dark, rect(6.1, y, 6.27, y + 0.17), 86.2, 91.3) }
  prism(dark, rect(-5.9, -20, 5.9, -12.6), 86.2, 88.4)
  const w = detail ? 0.16 : 0.28, xs = [-6.2, -2.2, 1.8, 5.9], ys = [-20.3, -16.4, -12.2]
  for (const y of ys) for (const x of xs) if (detail || y !== -16.4 || x === -6.2) prism(dark, rect(x, y, x + w, y + w), 86.2, 91.4, { top: false })
  for (const z of detail ? [89.6, 91.4] : [91.4]) {
    for (const y of ys) prism(dark, rect(-6.2, y, 6.1, y + w), z, z + w, { bottom: true })
    for (const x of [-6.2, 1.8]) prism(dark, rect(x, -20.3 + w, x + w, -12.2), z, z + w, { bottom: true })
  }
  const ring = (r: number, z: number) => Array.from({ length: 8 }, (_, i) => at([0.5 + r * Math.cos((i + 0.5) * Math.PI / 4), 0.5 + r * Math.sin((i + 0.5) * Math.PI / 4)], z))
  dark.loft([ring(1.2, 94.2), ring(3.7, 95.3), ring(3.7, 95.7)]); cap(dark, ring(3.7, 0).map((q) => [q[0], q[1]] as XY), 95.7); cap(dark, ring(1.2, 0).map((q) => [q[0], q[1]] as XY), 94.2, false)
  if (detail) {
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) prism(dark, rect(0.5 + sx * 0.7 - 0.09, 0.5 + sy * 0.7 - 0.09, 0.5 + sx * 0.7 + 0.09, 0.5 + sy * 0.7 + 0.09), 86.2, 94.3, { top: false })
    for (let z = 87.4; z < 94; z += 1.3) belt(dark, rect(-0.2, -0.2, 1.2, 1.2), -0.05, 0.05, z, z + 0.1, { inner: z })
    const o = ring(3.6, 0).map((q) => [q[0], q[1]] as XY)
    for (const z of [96.2, 96.7]) belt(dark, o, -0.03, 0.03, z, z + 0.06, { inner: z }); for (const [x, y] of o) post(dark, x, y, 95.7, 96.76, 0.05, 4)
  } else post(dark, 0.5, 0.5, 86.2, 94.3, 0.75, 5)
  const mast = (x: number, y: number, z0: number, z1: number, r = 0.14) => { post(dark, x, y, z0, z1, r, 4); cap(dark, rect(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7), z1) }
  mast(0.5, 0.5, 95.7, 100.7, 0.24); for (const [x, y] of [[-2.6, 1.6], [3.4, -0.8], [1, 3.4], [0, -2.5]] as XY[]) mast(x, y, 95.7, 98.4)
  if (detail) for (const [x, y, z] of [[-5, 18, 94.4], [4.6, 14, 93.6], [-5.6, 12.4, 93.4]]) mast(x, y, 91.7, z, 0.08)
  if (detail) for (const [x, y, z] of [[-6.1, -20.2, 95.2], [2, -20.2, 94.4], [6.4, -20.2, 94.2], [-6.1, -12.1, 94]]) { mast(x, y, 91.5, z, 0.1); const c = (r: number, v: number) => Array.from({ length: 10 }, (_, i) => [x + r * Math.cos(i * Math.PI / 5), v, z - 1 + r * Math.sin(i * Math.PI / 5)] as V3); if (y < -20) { alu.loft([c(0.55, y - 0.35), c(0.55, y - 0.05)]); const f = c(0.55, y - 0.35); for (let i = 1; i < 9; i++) alu.tri(f[0], f[i], f[i + 1]) } }

  // ----- the block: a white upper storey over a recessed dark one -----
  const front = (poly: XY[], count: number[], skip: number[] = [], foot = SOFFIT) => {
    const back = offset(poly, -0.2)
    belt(alu, poly, -0.2, 0, foot, SILL, { skip, bottom: foot === SOFFIT && poly !== BLOCK }); belt(alu, poly, -0.2, 0, LINTEL, BASE - 0.05, { skip, top: false })
    belt(louvre, poly, -0.4, 0.06, BASE - 0.05, BASE + 0.1, { inner: 8.85, skip })
    poly.forEach((a, i) => {
      if (skip.includes(i)) return
      const b = poly[(i + 1) % poly.length], n = count[i]
      row(back[i], back[(i + 1) % poly.length], n * 2, SILL, LINTEL, 0.35)
      bars(alu, a, b, n, 0.34, -0.21, -0.03, SILL, LINTEL)
      if (detail) for (let k = 0; k < n; k++) { const m = lerp(a, b, (k + 0.5) / n), t = 0.05 / dist(a, b), q = (s: number): XY => [m[0] + (b[0] - a[0]) * s, m[1] + (b[1] - a[1]) * s]; onWall(dark, q(-t), q(t), -0.21, -0.1, SILL, LINTEL, { top: false, bottom: false }) }
    })
  }
  front(BLOCK, [30, 18, 30, 18])
  cap(louvre, BLOCK, SOFFIT, false, [SHOPS])
  SHOPS.forEach((a, i) => {
    const b = SHOPS[(i + 1) % 4], n = i % 2 ? 8 : 14, l = dist(a, b)
    if (i === 2) return pane(dark, a, b, 0, SOFFIT) // the railway side
    wall(dark, a, b, 0, SOFFIT, Array.from({ length: n }, (_, k) => ({ s0: (l * k) / n + 0.45, s1: (l * (k + 1)) / n - 0.45, z0: 0.35, z1: 3.3, part: rnd() < 0.4 ? lit : glass, depth: 0.18 })))
    if (detail) for (let k = 0; k < n; k++) bars(dark, lerp(a, b, (k + 0.45 / (l / n)) / n), lerp(a, b, (k + 1 - 0.45 / (l / n)) / n), 3, 0.1, -0.19, -0.05, 0.35, 3.3)
  })
  const court = cw(rect(-40.8, -11.6, -6.2, 11)), well = cw(rect(11, -11, 16.8, 11))
  // clockwise from the north-west: north, east (the slab's neck), south, west
  const east = court.findIndex((p, i) => p[0] === -6.2 && court[(i + 1) % 4][0] === -6.2)
  front(court, court.map((p, i) => (Math.abs(p[0] - court[(i + 1) % 4][0]) > 1 ? 12 : 8)), [east])
  court.forEach((_, i) => { const c = offset(court, -0.2); if (i !== east) pane(dark, c[i], c[(i + 1) % 4], 0, SOFFIT) })
  front(well, well.map((p, i) => (Math.abs(p[0] - well[(i + 1) % 4][0]) > 1 ? 2 : 8)), [], 5); cap(gravel, well, 5)
  const L = -55.45, R = 31.45, B = -26.25, T = 25.55, P = 16.8, o = 0.4 // inside the copings
  const slab: XY[] = [[neck[1][0], neck[1][1]], [neck[2][0], neck[2][1]], [neck[3][0], neck[3][1]], [-6.2, 11 + o], [-40.8 - o, 11 + o], [-40.8 - o, -11.6 - o], [-6.2, -11.6 - o], [neck[0][0], neck[0][1]]]
  const wing = rect(-51.7, -23.2, -41.4, 22.8)
  cap(gravel, [[L, B], [P + o, B], [P + o, -11 - o], [11 - o, -11 - o], [11 - o, 11 + o], [P + o, 11 + o], [P + o, T], [L, T]], 8.85, true, [slab])
  cap(alu, [[P + o, B], [R, B], [R, T], [P + o, T]], 8.85)
  // its top storey on the west, dark with white-framed windows
  wing.forEach((a, i) => {
    const b = wing[(i + 1) % 4], l = dist(a, b), n = i === 3 ? 15 : i === 1 ? (detail ? 23 : 8) : 0, s = i === 3 ? 0.72 : (l / Math.max(1, n)) / 2 - 0.12
    wall(dark, a, b, 8.85, 12, Array.from({ length: n }, (_, k) => ({ s0: (l * (k + 0.5)) / n - s, s1: (l * (k + 0.5)) / n + s, z0: 9.95, z1: 11.4, part: rnd() < 0.4 ? lit : glass, depth: 0.15, reveal: i === 3 ? alu : dark })))
    if (detail && i === 3) for (let k = 0; k < n; k++) { const c = (l * (k + 0.5)) / n, q = (v: number) => lerp(a, b, v / l); for (const [u, v, z0, z1] of [[c - 0.84, c - 0.72, 9.83, 11.52], [c + 0.72, c + 0.84, 9.83, 11.52], [c - 0.72, c + 0.72, 9.83, 9.95], [c - 0.72, c + 0.72, 11.4, 11.52]]) onWall(alu, q(u), q(v), 0, 0.08, z0, z1) }
  })
  belt(louvre, wing, -0.3, 0.1, 12, 12.3, { inner: 12.1 }); cap(alu, offset(wing, -0.3), 12.1)
  for (const r of [rect(-49.3, 18.4, -44.3, 21.4), rect(-49.3, -22.2, -44.3, -19.2)]) prism(louvre, r, 12.1, 13.3)
  for (const r of [rect(17.6, 12.4, 21.6, 14.8), rect(17.6, -15, 21.6, -12.6)]) prism(dark, r, 8.85, 9.9)
  prism(louvre, rect(-25, -17.4, -14, -14.6), 8.85, 11.4); prism(louvre, rect(-25, 18.6, -15, 22.2), 8.85, 10.9); prism(alu, rect(-34, -23.4, -8, -21.8), 8.85, 10.2)

  return { glass, lit, louvre, dark, alu, gravel }
}

for (const detail of [false, true]) {
  const m = build(detail)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.001) p.pos[i] += LIFT
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.glass, material: { ...PALETTE.glass, color: 0x94a5a7 } },
    { part: m.lit, material: { ...PALETTE.window, color: 0xb4c4c3 } },
    { part: m.louvre, material: finish('louvre-grey', 0x969089, 0.7) },
    { part: m.dark, material: finish('panel-dark', 0x605d5b) },
    { part: m.alu, material: finish('aluminium-white', 0xd4d4d0, 0.7) },
    { part: m.gravel, material: finish('roof-gravel', 0x978c80) },
  ]
  const tris = () => parts.reduce((a, p) => a + p.part.triangles, 0), before = tris(), size = writeGlb(ID, parts).length
  if (!process.env.PLAIN) closeUp(parts, detail ? roomFor(before, 40000, size, 1_500_000) : roomFor(before, 5000, size, 250_000))
  const glb = writeGlb(ID, parts), file = `models/${ID}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, glb)
  console.log(file, before, size, '->', tris(), 'triangles', glb.length, 'bytes')
}
