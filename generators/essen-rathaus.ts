/**
 * Rathaus Essen: Theodor Seifert's three-armed office tower of 1975 to 1979, its council
 * wing on the Schützenbahn, and the raised plaza the two stand on.
 *
 * Sources
 * - OSM ways 55418567 (tower), 51255253 (base), 238339551 (council wing), 55418621
 *   (plaza deck), 238339558 (stair block), 238339554 and 125392974 (its solid base and east abutment, with the road
 *   between them); neighbours 51516539 (shopping mall) and 55419093 (car park).
 *   https://www.openstreetmap.org/way/55418567 (ODbL)
 * - LoD2, DOM, DGM (1 m) and DOP of Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0,
 *   https://www.opengeodata.nrw.de/produkte/geobasis/
 * - https://de.wikipedia.org/wiki/Rathaus_Essen (CC BY-SA 4.0): 106 m, 23 floors,
 *   Y-shaped plan, council wing set in front.
 * Photos (Wikimedia Commons)
 * - Rathaus-Essen-Abendlicht-2026-01.jpg (west front, the newest) and -02.jpg (from the
 *   north-west), Tuxyso, CC BY-SA 4.0, 2026
 * - Rathaus-Essen-Schuetzenbahn-2021.jpg, Tuxyso, CC BY-SA 3.0
 * - Essen - Rathaus Essen (49383984737).jpg and (49383984802).jpg, Fred Romero, CC BY 2.0
 *   (plaza side: lobby, shafts, entrance canopy)
 * - NRW, Essen, Stadtkern - Rathaus.jpg, CC BY-SA 3.0 (council wing)
 * - Townhall-Essen-2012.jpg and Rathaus-Essen-2012.jpg (from the north-east, plaza wall)
 * - Rathaus Essen 2.jpg, Baseking, CC BY 2.0 de (from the east)
 * - Essen CityHall.jpg, Doco, CC BY-SA 2.5; Essen Rathaus 2003.jpg, Markus Baumer, CC BY-SA 2.5
 * - 2020-10-12 Rathaus-Essen von NW.jpg, Pentaclebreaker, CC BY-SA 4.0
 * - Essen Light Festival 2019, Lichter der Stadt.jpg (night)
 *
 * Measured (heights above 65.3 m a.s.l., the Schützenbahn at the north-west corner)
 * - The tower's outline with its three shafts (LoD2, which agrees with the DOM; OSM's
 *   copy lies 2 m further east). Roof 99.9, parapet 101.2, core 104.4; council wing 25.7
 *   and 26.4; its shaft, stair and lower roofs; the roofs of the court; plaza 9.1, rising
 *   to 9.8 at its east end (DOM).
 * - West front of the council wing: every band, window group, bracket and column, from
 *   the 2026 photo with a camera fitted to eight surveyed corners (about 0.2 m).
 * - 21 rows of windows 3.83 m apart, top at 96.2, underside at 15.8 (same photo). The top
 *   row is louvres on the faces between the shafts (five photos).
 * Estimated
 * - Depth of ribs and reveals, setback of the lobby, columns under the tower, the canopy's
 *   thickness, the plaza parapets.
 * Invented
 * - Which panes have blinds down: it differs in every photo.
 *
 * Not photographed, so plain: the council wing's court, south and east walls, the court
 * between wing and tower (its roofs follow the DOM), the wall towards the mall.
 *
 * Boundary: the mall (its glass roof included) and the car park north of the plaza stay on
 * the map; the walls stop 0.6 m short of them. The plaza deck belongs to the building: the
 * tower's lobby, the entrance and the shafts stand on it, and OSM maps it as one building
 * with a hole for the tower. It crosses Ribbeckstrasse as a bridge, open below. Left
 * out: banners, the steel pipes on the north-east wall, lamps, planting, aerials, the
 * car park's ramps, the solar panels.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'essen-rathaus'
/** Bearing 345.7: the tower's arms then lie on the axes. Heights below are above 65.3 m a.s.l. */
const LIFT = 0.6 // from there to y = 0, which the map puts 0.3 m under its lowest ground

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
/** Upright ribs along the wall a-b, at the bay lines strictly between its ends. */
function ribs(p: Part, a: XY, b: XY, bays: number, w: number, d: number, z0: number, z1: number, ends = false, o: Ends = {}) {
  const l = dist(a, b), h = w / 2 / l
  for (let i = ends ? 0 : 1; i < bays + (ends ? 1 : 0); i++) {
    const t = Math.min(1 - h - 0.07 / l, Math.max(h + 0.07 / l, i / bays))
    onWall(p, lerp(a, b, t - h), lerp(a, b, t + h), -0.02, d, z0, z1, o)
  }
}
/** A free-standing wall along a line, `w` thick, on the left of a-b...; closed on all sides but the foot. */
function parapet(p: Part, line: XY[], w: number, z0: number, z1: number) {
  const side = line.map((q, i) => {
    const n1 = i ? out(line[i - 1], q) : out(q, line[1]), n2 = i < line.length - 1 ? out(q, line[i + 1]) : n1
    const k = -w / (1 + n1[0] * n2[0] + n1[1] * n2[1])
    return [q[0] + (n1[0] + n2[0]) * k, q[1] + (n1[1] + n2[1]) * k] as XY
  })
  for (let i = 0; i < line.length - 1; i++) {
    pane(p, line[i], line[i + 1], z0, z1); pane(p, side[i], side[i + 1], z0, z1, true)
    p.quad(at(line[i], z1), at(line[i + 1], z1), at(side[i + 1], z1), at(side[i], z1))
  }
  const e = line.length - 1
  pane(p, side[0], line[0], z0, z1); pane(p, line[e], side[e], z0, z1)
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
const ROWS = 21, H = 3.825, HEAD = 96.2, GLASS = 2.5, FOOT = 15.8, ROOF = 99.9, RIM = 101.2, CORE = 104.4, PLAZA = 9.1, EAST = 9.8
/** The tower's outline, counter-clockwise from the inner corner of the west arm's end. */
const TOWER: XY[] = [
  [-34, -2], [-11.3, -2], [-1.5, -11.7], [-1.5, -34.5], [17.8, -34.5], [17.8, -29.1], [20.2, -26.7], [17.8, -24.3], [17.8, -4.1],
  [26.7, 4.8], [17.7, 13.8], [17.7, 17.4], [14.1, 17.4], [5.2, 26.3], [-3.7, 17.4], [-23.7, 17.4], [-26.2, 19.9], [-28.7, 17.4], [-34, 17.4],
]
/** The shafts' edges: closed panels but for a strip of single windows beside the main wall; true where the strip is at the edge's start. */
const SHAFT = new Map([[5, true], [6, false], [10, true], [11, false], [15, true], [16, false]])
/** Between the shafts the top row is louvres. */
const LOUVRED = new Set([7, 8, 9, 12, 13, 14])
const SLIT = 1.1

function build(detail: boolean) {
  const glass = new Part(), lit = new Part(), bronze = new Part(), granite = new Part(), roof = new Part(), dark = new Part()
  let seed = detail ? 4711 : 77
  const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647

  // ----- the tower -----
  const n = TOWER.length, edge = (i: number): [XY, XY] => [TOWER[i], TOWER[(i + 1) % n]]
  for (let i = 0; i < n; i++) {
    const [a, b] = edge(i), l = dist(a, b), bays = Math.max(1, Math.round(l / 1.29)), shaft = SHAFT.get(i)
    if (shaft !== undefined) {
      const c = lerp(a, b, shaft ? SLIT / l : 1 - SLIT / l)
      if (detail) pane(lit, shaft ? a : c, shaft ? c : b, FOOT, HEAD + 0.2)
      else for (let k = 0; k < ROWS; k++) {
        pane(lit, shaft ? a : c, shaft ? c : b, HEAD - k * H - GLASS, HEAD - k * H)
        pane(bronze, shaft ? a : c, shaft ? c : b, k === ROWS - 1 ? FOOT : HEAD - (k + 1) * H, HEAD - k * H - GLASS)
      }
      onWall(bronze, shaft ? c : a, shaft ? b : c, -0.02, 0.2, PLAZA, RIM - 0.05, { bottom: false, top: false })
      pane(bronze, shaft ? a : c, shaft ? c : b, PLAZA, FOOT)
      continue
    }
    for (let k = 0; k < ROWS; k++) {
      // the detail model's panes run on behind the bands; the low model's bands lie flush between them
      const top = HEAD - k * H + (detail || !k ? 0.2 : 0), foot = !detail ? HEAD - k * H - GLASS : k === ROWS - 1 ? FOOT : HEAD - (k + 1) * H + 0.2
      if (!detail) pane(bronze, a, b, k === ROWS - 1 ? FOOT : HEAD - (k + 1) * H, foot)
      if (!k && LOUVRED.has(i)) { pane(dark, a, b, foot, top); continue }
      // runs of panes: most stay dark after hours, about a quarter glow
      const step = detail ? 1 : 5
      let s = 0
      while (s < bays) {
        const on = rnd() < 0.27
        let e = s
        do e = Math.min(bays, e + step * (1 + Math.floor(rnd() * (detail ? 5 : 2)))); while (e < bays && rnd() < 0.27 === on && !detail)
        pane(on ? lit : glass, lerp(a, b, s / bays), lerp(a, b, e / bays), foot, top); s = e
      }
    }
    ribs(bronze, a, b, detail ? bays : Math.max(1, Math.round(bays / 3)), detail ? 0.16 : 0.3, 0.36, FOOT - 0.1, RIM - 0.02, true, { top: detail, bottom: detail })
  }
  for (let k = detail ? 1 : ROWS; k <= ROWS; k++) belt(bronze, TOWER, -0.02, 0.14, k === ROWS ? FOOT - 0.1 : HEAD - k * H, HEAD - (k - 1) * H - GLASS)
  if (detail) for (let k = 0; k < ROWS; k++) TOWER.forEach((_, i) => {
    if (SHAFT.has(i) || (!k && LOUVRED.has(i))) return
    const [a, b] = edge(i), z = HEAD - k * H - 1.62
    onWall(bronze, a, b, -0.02, 0.09, z, z + 0.08)
  })
  if (detail) for (const i of LOUVRED) for (let z = HEAD - GLASS + 0.35; z < HEAD - 0.1; z += 0.42) onWall(bronze, ...edge(i), -0.02, 0.12, z, z + 0.1)
  // the blank parapet, the roof and the core
  belt(bronze, TOWER, -0.45, 0.14, HEAD, RIM, { inner: ROOF })
  cap(roof, offset(TOWER, -0.45), ROOF)
  const core: XY[] = [[20.3, 3.8], [4.3, 19.9], [-10.9, 4.6], [5, -11.5]]
  belt(bronze, core, -0.4, 0, ROOF, CORE + 0.35, { bottom: false, inner: CORE })
  cap(roof, offset(core, -0.4), CORE)
  if (detail) core.forEach((a, i) => ribs(bronze, a, core[(i + 1) % 4], 8, 0.14, 0.12, ROOF, CORE + 0.3))
  for (const [x0, y0, x1, y1, h] of [[-27, 4.5, -24.6, 10.5, 2.4], [-22.6, 5, -19.4, 10.5, 1.5], [6.5, -20.5, 12.5, -16.4, 1.9], [7.4, -25.5, 12, -22.2, 1.6]]) prism(bronze, rect(x0, y0, x1, y1), ROOF, ROOF + h)
  // underside, lobby and columns
  cap(bronze, offset(TOWER, -0.02), FOOT - 0.1, false)
  const inner = offset([[-34, -2], [-11.3, -2], [-1.5, -11.7], [-1.5, -34.5], [17.8, -34.5], [17.8, -4.1], [26.7, 4.8], [17.7, 13.8], [14.1, 17.4], [5.2, 26.3], [-3.7, 17.4], [-34, 17.4]], -1.7)
  inner.forEach((a, i) => {
    const b = inner[(i + 1) % inner.length], l = dist(a, b)
    if (i === 0 || i === 1 || i === 2) return // behind the court
    pane(i === 3 || i > 9 ? glass : lit, a, b, PLAZA, FOOT)
    const c = lerp(a, b, 0.07 / l), d = lerp(a, b, 1 - 0.07 / l)
    onWall(bronze, c, d, -0.02, 0.1, PLAZA, PLAZA + 0.35, { bottom: false }); onWall(bronze, c, d, -0.02, 0.1, 11.9, 13)
    if (i !== 3) ribs(bronze, a, b, Math.max(1, Math.round(l / (detail ? 1.29 : 3.9))), detail ? 0.12 : 0.25, 0.2, PLAZA, FOOT, false, { top: false, bottom: false })
  })
  for (const [x, y] of [[17, -33.6], [17, -20], [17, -12.5], [17.1, -4.9], [21, -0.2], [25.6, 4.8], [21.2, 9.3], [9.8, 20.7], [5.2, 25.2], [0.7, 20.7], [-3.4, 16.6], [-10, 16.6], [-17, 16.6], [-22.6, 16.6], [-33.2, 16.6]] as XY[]) post(bronze, x, y, PLAZA, FOOT, 0.55, detail ? 12 : 5)

  // ----- the plaza: solid as far as Ribbeckstrasse, a bridge over it, solid beyond -----
  const W0: XY = [-50.3, 23.9], BANK: XY[] = [[47.4, -41.6], [55.6, -64.4]] // the road's west side
  const west: XY[] = [W0, [-50.3, 5.2], [-36, 5.2], [-36, 0], [-9, 0], [0, -9], [0.5, -55.2], [1.2, -55.2], [1.2, -68.1], [34.6, -68.1], [34.6, -64.2], [41.5, -64.2], [45.9, -68.6], [45.9, -71.6], [47.4, -71.6], BANK[1], BANK[0], [39, -33.4], [39.5, -18.8], [33.3, -13.3], [33.9, 10.8], [27.5, 16.9], [9.9, 34.2], [11.2, 35.7], [15.6, 35.6], [15.6, 41.5], [-2.8, 41.5], [-19.4, 23.5]]
  cap(roof, west, PLAZA)
  const rise = (q: XY) => PLAZA + (EAST - PLAZA) * Math.max(0, Math.min(1, (q[0] - 47.4 - (q[1] + 41.6) * -0.36) / 10))
  const EAST_END: XY[] = [[66.4, -62.3], [71.8, -61.3], [78.4, -61.3], [79.6, -49], [63.3, -47.6], [65, -56]]
  const span: XY[] = [BANK[1], EAST_END[0], EAST_END[5], EAST_END[4], [52.5, -46.7], BANK[0]]
  cap(roof, span, rise); cap(granite, span, (q) => rise(q) - 1.1, false)
  for (const [a, b] of [[span[0], span[1]], [span[3], span[4]], [span[4], span[5]]]) granite.quad(at(a, rise(a) - 1.1), at(b, rise(b) - 1.1), at(b, rise(b)), at(a, rise(a)))
  prism(granite, EAST_END, 0, EAST, { top: false })
  cap(roof, EAST_END, EAST)
  // its walls; the north and west ones carry the strip of windows under the parapet
  west.forEach((a, i) => { if (i > 5 && i < west.length - 1) pane(granite, a, west[i + 1], 0, PLAZA) })
  wall(granite, west[west.length - 1], W0, 0, PLAZA + 0.9, [{ s0: 11, s1: 30.2, z0: 5.5, z1: 7.5, part: glass, depth: 0.6 }])
  parapet(granite, [[38.9, -33.3], [39.5, -18.8], [33.3, -13.3], [33.9, 10.8], [27.5, 16.9], [9.9, 34.2]], 0.35, PLAZA, PLAZA + 1)
  parapet(granite, [[14.5, 41.5], [-2.8, 41.5], [-19.4, 23.5]], 0.35, PLAZA, PLAZA + 0.9)
  prism(bronze, rect(14.5, 37, 19.3, 41.55), 0, 16.3) // the stair down to the street at the north corner
  parapet(granite, [[79.6, -49], [63.3, -47.6]], 0.35, EAST, EAST + 1); parapet(granite, [[66.4, -62.3], [71.8, -61.3]], 0.35, EAST, EAST + 1)
  const slope = (line: XY[]) => line.slice(1).forEach((b, i) => { // the bridge's parapets follow its rise
    const a = line[i], m = push([0, 0], out(a, b), -0.35), f = (q: XY, h: number): V3 => [q[0], q[1], rise(q) + h], g = (q: XY, h: number): V3 => [q[0] + m[0], q[1] + m[1], rise(q) + h]
    granite.quad(f(a, 0), f(b, 0), f(b, 1), f(a, 1)); granite.quad(g(b, 0), g(a, 0), g(a, 1), g(b, 1)); granite.quad(f(a, 1), f(b, 1), g(b, 1), g(a, 1))
    granite.quad(g(a, 0), f(a, 0), f(a, 1), g(a, 1)); granite.quad(f(b, 0), g(b, 0), g(b, 1), f(b, 1))
  })
  slope([[63.3, -47.6], [52.5, -46.7], BANK[0]]); slope([BANK[1], [66.4, -62.3]])
  parapet(granite, [[47.4, -71.6], BANK[1]], 0.35, PLAZA, PLAZA + 1)
  parapet(granite, [BANK[0], [39, -33.4]], 0.35, PLAZA, PLAZA + 1)
  // the round fountain before the entrance
  const oct = (r: number): XY[] => Array.from({ length: 8 }, (_, i) => [29.6 + r * Math.cos((Math.PI * (i + 0.5)) / 4), -42.6 + r * Math.sin((Math.PI * (i + 0.5)) / 4)])
  prism(granite, oct(5), PLAZA, PLAZA + 0.3)
  bronze.loft([oct(3.7).map((q) => at(q, PLAZA + 0.3)), oct(3.5).map((q) => at(q, PLAZA + 0.8)), oct(1.2).map((q) => at(q, PLAZA + 1.2))]); cap(bronze, oct(1.2), PLAZA + 1.2)

  // ----- the council wing on the Schützenbahn -----
  const X = -50.3, S = (v: number) => 23.9 - v
  const slots: Hole[] = [], groups: Hole[] = [], PIER = [17.3, 8.3, -0.7, -9.7, -18.7, -27.7, -36.7, -45.7]
  for (let i = 0; i < PIER.length - 1; i++) if (i !== 1) slots.push({ s0: S(PIER[i]) + 0.65, s1: S(PIER[i + 1]) - 0.65, z0: 5.5, z1: 7.5, part: glass, depth: 0.6, reveal: bronze })
  slots.push({ s0: 0.6, s1: S(17.3) - 0.65, z0: 5.5, z1: 7.5, part: glass, depth: 0.6, reveal: bronze })
  for (let i = 0; i < 4; i++) groups.push({ s0: S(-1.35 - 9 * i), s1: S(-8.95 - 9 * i), z0: 9.9, z1: 11.8, part: lit, depth: 0.35, reveal: bronze })
  const street: XY[] = [[X, 23.9], [X, -55.2]]
  wall(granite, [X, 23.9], [X, 5.2], 0, 9.9, slots.filter((h) => h.s1 < S(5.2)))
  const shift = (h: Hole): Hole => ({ ...h, s0: h.s0 - S(5.2), s1: h.s1 - S(5.2) })
  wall(granite, [X, 5.2], [X, -55.2], 0, 12, [...slots.filter((h) => h.s0 > S(5.2)), ...groups, { s0: S(-43.4), s1: S(-51), z0: 11.05, z1: 11.85, part: glass, depth: 0.2 }].map(shift))
  wall(granite, [X, -31.5], [X, -55.2], 12, 18.4, [{ s0: 0.6, s1: 5.4, z0: 15.3, z1: 16.2, part: glass }, { s0: 7, s1: 19.5, z0: 15.3, z1: 16.2, part: glass }])
  // louvred brackets, and the sloping sills between them
  for (const v of PIER) {
    const a: XY = [X, v + 0.72], b: XY = [X, v - 0.72], o = 1.25
    onWall(dark, a, b, -0.02, o, 4.3, 8, { bottom: false })
    const c: XY = [X - o, v + 0.72], d: XY = [X - o, v - 0.72], e: XY = [X - 0.5, v + 0.72], f: XY = [X - 0.5, v - 0.72], a0: XY = [X + 0.02, v + 0.72], b0: XY = [X + 0.02, v - 0.72]
    dark.quad(at(e, 3.5), at(f, 3.5), at(d, 4.3), at(c, 4.3)); dark.quad(at(a0, 3.5), at(b0, 3.5), at(f, 3.5), at(e, 3.5))
    dark.tri(at(a0, 3.5), at(e, 3.5), at(c, 4.3)); dark.tri(at(a0, 3.5), at(c, 4.3), at(a0, 4.3))
    dark.tri(at(b0, 3.5), at(d, 4.3), at(f, 3.5)); dark.tri(at(b0, 3.5), at(b0, 4.3), at(d, 4.3))
  }
  for (const h of slots) {
    const a = lerp(street[0], street[1], h.s0 / 79.1), b = lerp(street[0], street[1], h.s1 / 79.1)
    // the lower half leans out under the glass
    const p0: XY = [a[0] + 0.02, a[1]], p1: XY = [b[0] + 0.02, b[1]], q0: XY = [X + 0.6, a[1]], q1: XY = [X + 0.6, b[1]]
    dark.quad(at(p0, 5.5), at(p1, 5.5), at(q1, 6.5), at(q0, 6.5))
    if (detail) for (let i = 1; i < 6; i++) { const v = a[1] + ((b[1] - a[1]) * i) / 6; onWall(bronze, [X + 0.6, v + 0.05], [X + 0.6, v - 0.05], -0.02, 0.12, 6.4, 7.5) }
  }
  // the projecting bay: bronze box with three groups of six windows, a granite parapet on top
  const F = -54, bay: XY[] = [[F, 0.6], [F, -27.8], [X, -31.5]]
  wall(bronze, bay[0], bay[1], 12, 16.2, [0, 1, 2].map((i) => ({ s0: 1.45 + 8.95 * i, s1: 9.05 + 8.95 * i, z0: 13, z1: 16, part: lit, depth: 0.25 })))
  wall(bronze, bay[1], bay[2], 12, 16.2, [{ s0: 0.4, s1: 4.7, z0: 15.3, z1: 16, part: glass }])
  cap(bronze, [bay[0], bay[1], bay[2], [X + 0.02, -31.5], [X + 0.02, 0.6]], 12, false)
  pane(bronze, [X, 0.6], bay[0], 12, 16.2); pane(granite, [X, 0.6], bay[0], 16.2, 17.5)
  parapet(granite, [bay[0], bay[1], bay[2], [X, -55.2]], 0.5, 16.2, 18.6)
  cap(roof, [bay[0], bay[1], bay[2], [X, -55.2], [-0.5, -55.2], [-0.5, -40], [-36, 0.6]], 17.5)
  const bars = (a: XY, b: XY, s0: number, s1: number, k: number, d: number, z0: number, z1: number, mid?: number) => {
    const l = dist(a, b), A = lerp(a, b, s0 / l), B = lerp(a, b, s1 / l)
    ribs(bronze, push(A, out(a, b), -d), push(B, out(a, b), -d), k, detail ? 0.1 : 0.16, Math.min(0.12, d - 0.02), z0, z1)
    if (mid && detail) onWall(bronze, push(A, out(a, b), -d), push(B, out(a, b), -d), -0.02, 0.08, mid, mid + 0.09)
  }
  for (let i = 0; i < 3; i++) bars(bay[0], bay[1], 1.45 + 8.95 * i, 9.05 + 8.95 * i, detail ? 6 : 3, 0.25, 13, 16, 14)
  for (const h of groups) bars(street[0], street[1], h.s0, h.s1, detail ? 6 : 2, 0.35, h.z0, h.z1)
  // the open terrace, set back under the top storey
  const TOP: XY[] = [[-53.9, 0.6], [-53.9, -27.8], [-26.9, -54.8], [0.5, -54.8], [0.5, -36.3], [-19.5, -36.3], [-36.5, -19.3], [-36.5, 0.6]]
  const back: XY[] = [[-50, 0.6], [-50, -26.2], [-25.3, -50.9], [0.5, -50.9]]
  for (let i = 0; i < 3; i++) { pane(glass, back[i], back[i + 1], 17.5, 20.4); if (detail) ribs(bronze, back[i], back[i + 1], Math.round(dist(back[i], back[i + 1]) / 2.5), 0.12, 0.1, 17.5, 20.4, false, { top: false, bottom: false }) }
  cap(bronze, TOP, 20.4, false)
  for (const v of [-0.6, -9.6, -18.5, -27.4]) post(bronze, -53, v, 17.5, 20.4, 0.42, detail ? 12 : 6)
  for (const t of [0.33, 0.66]) { const q = lerp([-52.6, -27.6], [-26.9, -53.3], t); post(bronze, q[0], q[1], 17.5, 20.4, 0.42, detail ? 12 : 6) }
  // the top storey, ribbed; only its two street fronts have windows in the photos
  TOP.forEach((a, i) => {
    const b = TOP[(i + 1) % TOP.length], l = dist(a, b)
    if (i > 1) { if (i !== 7) pane(bronze, a, b, 17.5, 26.4); return }
    wall(bronze, a, b, 20.4, 26.4, [{ s0: 0.3, s1: l - 0.3, z0: 21.4, z1: 24.2, part: lit, depth: 0.15 }])
    ribs(bronze, a, b, Math.round(l / (detail ? 1.26 : 2.55)), detail ? 0.14 : 0.24, 0.3, 20.4, 26.35, true, { top: detail, bottom: detail })
  })
  pane(bronze, TOP[7], TOP[0], 20.4, 26.4)
  const inTop = offset(TOP, -0.4)
  TOP.forEach((a, i) => { const j = (i + 1) % 8; bronze.quad(at(a, 26.4), at(TOP[j], 26.4), at(inTop[j], 26.4), at(inTop[i], 26.4)); pane(bronze, inTop[i], inTop[j], 25.7, 26.4, true) })
  cap(roof, inTop, 25.7)
  prism(bronze, rect(-5, -51, 0.2, -43), 25.7, 28.7)
  // the shaft at its north end, with the glazed bay, and the low storey beyond
  prism(bronze, rect(-52, 0.62, -39.8, 5.22), 6.2, 25.4)
  bronze.quad(at([X, 5.22], 5.2), at([X, 0.62], 5.2), at([-52, 0.62], 6.2), at([-52, 5.22], 6.2))
  bronze.tri(at([X, 5.22], 5.2), at([-52, 5.22], 6.2), at([X, 5.22], 6.2)); bronze.tri(at([X, 0.62], 5.2), at([X, 0.62], 6.2), at([-52, 0.62], 6.2))
  const g0: XY = [-38.3, 8.1], g1: XY = [-41.5, 5.2], g2: XY = [-38.3, 5.2]
  pane(lit, g0, g1, 12.8, 21.6); pane(bronze, g2, g0, 12.8, 21.6); bronze.tri(at(g1, 21.6), at(g2, 23.4), at(g0, 21.6)); bronze.tri(at(g2, 21.6), at(g0, 21.6), at(g2, 23.4))
  pane(bronze, [-39.9, 5.2], g2, 12.8, 21.6); bronze.tri(at(g1, 21.6), at(g2, 21.6), at(g2, 23.4))
  for (const z of [12.9, 15.3, 17.4, 19.5, 21.4]) onWall(bronze, g0, g1, -0.02, 0.1, z, z + 0.2)
  const low: XY[] = [[-49.9, 17.4], [-49.9, 5.2], [-32.4, 5.2], [-32.4, 17.4]]
  pane(lit, low[0], low[1], PLAZA, 11.8); pane(lit, low[3], low[0], PLAZA, 11.8)
  for (const [a, b] of [[low[0], low[1]], [low[3], low[0]]]) {
    onWall(granite, a, b, -0.02, 0.3, PLAZA - 0.02, 9.92, { bottom: false })
    ribs(bronze, a, b, Math.round(dist(a, b) / (detail ? 1.5 : 3)), detail ? 0.12 : 0.22, 0.12, 9.9, 11.8, true)
  }
  prism(bronze, [[-50.2, 17.7], [-50.2, 5.2], [-32.4, 5.2], [-32.4, 17.7]], 11.8, 13, { top: false, bottom: true, skip: [1] })
  cap(roof, [[-50.2, 17.7], [-50.2, 5.2], [-32.4, 5.2], [-32.4, 17.7]].map((q) => q as XY), 13)
  // the bronze roof along the diagonal, over the low south-west corner
  const r0: XY = [-48.6, -34.6], r1: XY = [-29.4, -53.8], r2: XY = [-31.8, -54.6], r3: XY = [-49.4, -37], m0 = lerp(r0, r3, 0.5), m1 = lerp(r1, r2, 0.5)
  pane(bronze, r3, r2, 17.5, 18.9); pane(bronze, r1, r0, 17.5, 18.9)
  bronze.quad(at(r3, 18.9), at(r2, 18.9), at(m1, 20.35), at(m0, 20.35)); bronze.quad(at(r1, 18.9), at(r0, 18.9), at(m0, 20.35), at(m1, 20.35))
  pane(bronze, r0, r3, 17.5, 18.9); bronze.tri(at(r0, 18.9), at(r3, 18.9), at(m0, 20.35)); pane(bronze, r2, r1, 17.5, 18.9); bronze.tri(at(r2, 18.9), at(r1, 18.9), at(m1, 20.35))
  // south wall towards the mall
  pane(granite, [X, -55.2], [0.5, -55.2], 0, 18.4); pane(granite, [X, -54.7], [0.5, -54.7], 17.5, 18.4, true); granite.quad(at([X, -55.2], 18.4), at([0.5, -55.2], 18.4), at([0.5, -54.7], 18.4), at([X, -54.7], 18.4))
  pane(granite, [0.5, -55.2], [0.5, -54.82], 13.4, 18.4)

  pane(bronze, [0.5, -54.82], [0.5, -51], 13.3, 17.5)

  // ----- the court's stepped roofs -----
  prism(bronze, rect(-39.9, 0.61, -36.4, 5.1), 12.9, 21.6); pane(bronze, [-32, 4.9], [-36.4, 4.9], 12.9, 17.5)
  cap(roof, [[-36.5, 4.9], [-36.5, -19.4], [-19.6, -36.3], [0.5, -36.3], [0.5, -43], [5.6, -43], [5.6, -41.2], [12, -34.5], [3, -34], [3, -10], [-9, 2], [-32, 2], [-32, 4.9]], 17.5)
  prism(roof, [[-36.52, -9.3], [-36.5, -19.3], [-19.5, -36.3], [-6.3, -36.32], [-6.3, -15.3], [-12.3, -9.3]], 17.5, 20.4, { skip: [0, 1, 2] })
  prism(roof, [[-36.52, -10.3], [-36.5, -19.3], [-19.5, -36.3], [-6.8, -36.32], [-6.8, -26], [-22.4, -10.3]], 20.4, 22.5, { skip: [0, 1, 2] })
  prism(roof, [[-30.8, -13], [-30.8, -19.2], [-16, -34], [-9.8, -34], [-9.8, -28], [-24.8, -13]], 22.5, 23.5)

  // ----- the entrance hall, the stair beside it, the planted terrace and the canopy -----
  const h0: XY = [5.6, -41.2], h1: XY = [12, -34.5]
  pane(lit, h0, h1, PLAZA, 16.6); onWall(bronze, h0, h1, -0.02, 0.3, 16.4, 17.7); onWall(bronze, h0, h1, -0.02, 0.15, 13.2, 14.4)
  ribs(bronze, h0, h1, detail ? 7 : 3, detail ? 0.14 : 0.24, 0.12, PLAZA, 16.5, true, { bottom: false }); if (detail) onWall(bronze, h0, h1, -0.02, 0.1, 15.5, 15.6)
  prism(bronze, rect(0.5, -51, 5.6, -43), 13.3, 25.6, { skip: [3] }); pane(bronze, [5.6, -45.2], h0, PLAZA, 17.5)
  const t: XY[] = [[0.5, -55.2], [13.7, -55.2], [15, -54.2], [5.6, -45.2], [0.5, -45.2]]
  cap(roof, t, 13.3); pane(granite, t[2], t[3], PLAZA, 13.28); pane(granite, t[0], t[1], PLAZA, 13.28); pane(granite, t[1], t[2], PLAZA, 13.28)
  parapet(granite, [t[0], t[1], t[2], t[3]], 0.4, 13.28, 14.2)
  const roofline: XY[] = [[12.2, -35.6], [6.2, -41.6], [6.2, -45.4], [15.3, -54.1], [17.4, -53.7], [22.3, -48.6], [22.3, -41], [17, -35.7]]
  prism(bronze, roofline, 12.7, 14, { bottom: true })
  bronze.loft([offset(roofline, -0.5).map((q) => at(q, 14)), offset(roofline, -3).map((q) => at(q, 15))]); cap(bronze, offset(roofline, -3), 15)
  for (const [x, y] of [[20.4, -42.2], [20.4, -47.6], [16, -51.6]] as XY[]) post(bronze, x, y, PLAZA, 12.7, 0.5, detail ? 12 : 6)

  return { glass, lit, bronze, granite, roof, dark }
}

for (const detail of [false, true]) {
  const m = build(detail)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.001) p.pos[i] += LIFT
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.glass, material: { ...PALETTE.glass, color: 0x8c9fb0 } },
    { part: m.lit, material: { ...PALETTE.window, color: 0xb0bbc0 } },
    { part: m.bronze, material: finish('bronze-panel', 0x66564c, 0.7) },
    { part: m.granite, material: finish('granite-pink', 0xc9b2a0) },
    { part: m.roof, material: finish('paving-brown', 0xa39a90) },
    { part: m.dark, material: finish('louvre-dark', 0x453d39) },
  ]
  const tris = () => parts.reduce((a, p) => a + p.part.triangles, 0), before = tris(), size = writeGlb(ID, parts).length
  if (!process.env.PLAIN) closeUp(parts, detail ? roomFor(before, 40000, size, 1_500_000) : roomFor(before, 5000, size, 250_000))
  const glb = writeGlb(ID, parts), file = `models/${ID}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, glb)
  console.log(file, before, size, '->', tris(), 'triangles', glb.length, 'bytes')
}
