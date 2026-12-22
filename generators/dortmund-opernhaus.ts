/**
 * Opernhaus Dortmund (1966) with the stage house, the workshops and the
 * Schauspielhaus that are built onto it. Low and detail models.
 * Exports the small drawing kit that dortmund-konzerthaus.ts uses.
 *
 * Frame while drawing: x along the slab, y from the plaza front to the back,
 * z up, metres; the plaza front looks south-east, bearing 311.88. Origin
 * 7.46176 E 51.51098 N. Heights are given above sea level and lowered by
 * DATUM (90.4 m).
 *
 * One model: OSM's way/700542397 (Schauspielhaus) contains the opera's own
 * slab, and the surface model and LoD2 show the wings sharing walls with the
 * stage tower and the slab. Left out: way/502647463 (Junge Oper, freestanding)
 * and way/700576257, way/700576263 (the neighbour to the east).
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/131570788, 700542395 to 700542406, 23359890,
 *    23359928, 502647464, 502647465, 660171165.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *    orthophoto, LoD2 solids. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Wikimedia Commons photos:
 *  - Dortmund - Opernhaus Dortmund (1).jpg — Fred Romero, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Opernhaus_Dortmund_(1).jpg
 *  - Dortmund - Opernhaus Dortmund.jpg — Fred Romero, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Opernhaus_Dortmund.jpg
 *  - Dortmund-City- 1659.JPG — M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-City-_1659.JPG
 *  - Dortmund-City- 1661.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-City-_1661.JPG
 *  - Dortmund-City- 1663.JPG — M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-City-_1663.JPG
 *  - Dortmund-City- 1676.JPG — M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-City-_1676.JPG
 *  - Dortmund-City- 1682.JPG — M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-City-_1682.JPG
 *  - Dortmund-City- 1700.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-City-_1700.JPG
 *  - Dortmund-Oper 2502.JPG — M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Oper_2502.JPG
 *  - Dortmund-Oper 2514.JPG — M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Oper_2514.JPG
 *  - Dortmund-Oper 2532.JPG — M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Oper_2532.JPG
 *  - Dortmund-Oper 2537.JPG — M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Oper_2537.JPG
 *  - Dortmund-Oper 2542.JPG — M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Oper_2542.JPG
 *  - Dortmund-Oper-IMG 3424.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Oper-IMG_3424.JPG
 *  - IMG 9655-Dortmund-Stadtgarten.JPG — M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:IMG_9655-Dortmund-Stadtgarten.JPG
 *  - Oper Dortmund.jpg — Lucas Kaufmann, edited by User:Gisbert K, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Oper_Dortmund.jpg
 *  - Opernhaus Dortmund.jpg — Ralf Schulte-Ladbeck, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Opernhaus_Dortmund.jpg
 *  - Schauspielhaus und Oper.jpg — Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Schauspielhaus_und_Oper.jpg
 *  - Stadttheater Dortmund RIMG11213.jpg — -ani-, CC BY-SA 2.0 de
 *    https://commons.wikimedia.org/wiki/File:Stadttheater_Dortmund_RIMG11213.jpg
 *  - Stadttheater-Dortmund-IMG 3367.JPG — M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Stadttheater-Dortmund-IMG_3367.JPG
 *  - Theater Dortmund.jpg — Tbachner, Public domain
 *    https://commons.wikimedia.org/wiki/File:Theater_Dortmund.jpg
 *  - TheaterDortmund072017.jpg — Eurext, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:TheaterDortmund072017.jpg
 *  - Dortmund-City- 1635.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-City-_1635.JPG
 *  - Dortmund-City- 1640.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-City-_1640.JPG
 *  - Dortmund-City- 1645.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-City-_1645.JPG
 *  - Dortmund-City- 1650.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-City-_1650.JPG
 *  - Dortmund-Oper 2584.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Oper_2584.JPG
 *  - Dortmund-Oper 2588.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Oper_2588.JPG
 *  - Dortmund-Oper 2594.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Oper_2594.JPG
 *  - Dortmund-Oper 2598.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Oper_2598.JPG
 *  - Dortmund-Oper 2604.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Oper_2604.JPG
 *  - Das Schauspielhaus Dortmund.jpg — Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Das_Schauspielhaus_Dortmund.jpg
 *  - Vor dem Schauspielhaus Dortmund.jpg — Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Vor_dem_Schauspielhaus_Dortmund.jpg
 *  - Dortmund - Schauspielhaus Dortmund (1).jpg — Fred Romero, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Schauspielhaus_Dortmund_(1).jpg
 *  - Dortmund - Schauspielhaus Dortmund.jpg — Fred Romero, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Schauspielhaus_Dortmund.jpg
 *    ("Oper Dortmund.jpg" and "Opernhaus Dortmund.jpg" are heavily processed
 *    night pictures: used for what is lit, not for shape or colour.)
 *
 * Measured
 *  - Shell: a sphere of radius 41.9 m fitted to the surface model (rms 4 cm),
 *    cut by three leaning planes; apex 114.5, feet on the deck at 97.7 m.
 *  - Slab roof 117.4, plaza deck 97.7, stage tower, wing roofs and all plans.
 *  - Streets: plaza 94.2, Hiltropwall 95.9, Kuhstrasse 92.2 m.
 * Counted or read from photos: glazing bars, porches, seam pattern (three
 *    families of lines), slab windows, relief panels, signs, foyer wing.
 * Estimated: rim depth 1.1 m, depth of the relief pyramids, foot section,
 *    court floor (94.15 m, lifted to clear the map's terrain), stairs on
 *    Hiltropwall (from the orthophoto), columns behind the shell, light wells.
 *    The foot of those stairs is lifted to 96.1 m (street 95.9) for the map.
 * Not seen in any photo: north-east podium wall, outer wall of the north
 *    wing, south-west end of the slab; kept plain or continued from the
 *    neighbouring bays.
 * Left out: hexagon paving, sculptures, banners, flags, LED
 *    text, the free-standing Schauspielhaus sign and the older entrance canopy
 *    (there in 2008, gone in 2016).
 *
 * Night: foyer glass, slab windows and the orange OPERNHAUS signs are lit.
 * Ground: y = 0 is 0.25 m under the lowest map terrain below the building;
 *    walls run plain down to it and the doors stand at the real street level.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { writeFileSync } from 'node:fs'

export type XY = [number, number]
export type Rect = { s0: number; s1: number; z0: number; z1: number }

// ===== Kit (shared with dortmund-konzerthaus.ts) =============================
const sub = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]]
const unit = (v: XY): XY => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l] }
export type Face = { a: XY; t: XY; n: XY; L: number; P: (s: number, z: number, d: number) => V3 }
/** A wall plane from a to b with the building on its left; s along it, d outwards. */
export function face(a: XY, b: XY): Face {
  const t = unit(sub(b, a)), n: XY = [t[1], -t[0]]
  return { a, t, n, L: Math.hypot(b[0] - a[0], b[1] - a[1]), P: (s: number, z: number, d: number): V3 => [a[0] + t[0] * s + n[0] * d, a[1] + t[1] * s + n[1] * d, z] }
}
function mitre(a: XY, b: XY, c: XY, d: number): XY {
  const f = face(a, b), g = face(b, c)
  const p: XY = [b[0] + f.n[0] * d, b[1] + f.n[1] * d], q: XY = [b[0] + g.n[0] * d, b[1] + g.n[1] * d]
  const k = f.t[0] * g.t[1] - f.t[1] * g.t[0]
  if (Math.abs(k) < 1e-3) return p
  const w = sub(q, p), s = (w[0] * g.t[1] - w[1] * g.t[0]) / k
  return [p[0] + f.t[0] * s, p[1] + f.t[1] * s]
}
/** A closed outline moved out by d. */
export const grow = (p: XY[], d: number): XY[] => p.map((b: XY, i: number) => mitre(p[(i + p.length - 1) % p.length], b, p[(i + 1) % p.length], d))
export const at = (p: XY, z: number): V3 => [p[0], p[1], z]
/** A flat polygon (convex, or star-shaped from its first corner), turned to face n. */
export function poly(part: Part, pts: V3[], n: V3) {
  const q = pts.slice()
  let g: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) {
    const u = [0, 1, 2].map((k: number) => q[i][k] - q[0][k]), v = [0, 1, 2].map((k: number) => q[i + 1][k] - q[0][k])
    g = [g[0] + u[1] * v[2] - u[2] * v[1], g[1] + u[2] * v[0] - u[0] * v[2], g[2] + u[0] * v[1] - u[1] * v[0]]
  }
  if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] < 0) q.reverse()
  for (let i = 1; i + 1 < q.length; i++) part.tri(q[0], q[i], q[i + 1])
}
/** A box on a face. `skip` leaves sides out: l r (ends), t b (top, bottom), f (front); K adds the back. */
export function box(part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  const { P, t, n } = F, no = (c: string) => skip.includes(c)
  if (!no('f')) poly(part, [P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1)], [n[0], n[1], 0])
  if (no('K')) poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z1, d0), P(s0, z1, d0)], [-n[0], -n[1], 0])
  if (!no('l')) poly(part, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], [-t[0], -t[1], 0])
  if (!no('r')) poly(part, [P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0)], [t[0], t[1], 0])
  if (!no('t')) poly(part, [P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1)], [0, 0, 1])
  if (!no('b')) poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], [0, 0, -1])
}
/** A free-standing axis-aligned block. */
export const block = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') =>
  box(part, face([x0, y0], [x1, y0]), 0, x1 - x0, z0, z1, y0 - y1, 0, skip + 'K')
export const panel = (part: Part, F: Face, r: Rect, d: number) =>
  poly(part, [F.P(r.s0, r.z0, d), F.P(r.s1, r.z0, d), F.P(r.s1, r.z1, d), F.P(r.s0, r.z1, d)], [F.n[0], F.n[1], 0])
/** A wall with rectangular openings, as a full grid (no T-joints). */
export function wall(part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, holes: Rect[], d = 0) {
  const cuts = (v: number[]) => [...new Set(v.map((x: number) => Math.round(x * 1e4) / 1e4))].sort((a: number, b: number) => a - b)
  const ss = cuts([s0, s1, ...holes.flatMap((h: Rect) => [h.s0, h.s1])]), zs = cuts([z0, z1, ...holes.flatMap((h: Rect) => [h.z0, h.z1])])
  const open = (i: number, j: number) => { const s = (ss[i] + ss[i + 1]) / 2, z = (zs[j] + zs[j + 1]) / 2; return holes.some((h: Rect) => s > h.s0 && s < h.s1 && z > h.z0 && z < h.z1) }
  for (let j = 0; j + 1 < zs.length; j++) {
    // whole rows without openings are one panel
    let i = 0
    while (i + 1 < ss.length) {
      if (open(i, j)) { i++; continue }
      let k = i
      while (k + 2 < ss.length && !open(k + 1, j)) k++
      panel(part, F, { s0: ss[i], s1: ss[k + 1], z0: zs[j], z1: zs[j + 1] }, d)
      i = k + 1
    }
  }
}
export function reveal(part: Part, F: Face, r: Rect, d0: number, d1: number) {
  const { P, t } = F
  poly(part, [P(r.s0, r.z0, d0), P(r.s0, r.z0, d1), P(r.s0, r.z1, d1), P(r.s0, r.z1, d0)], [t[0], t[1], 0])
  poly(part, [P(r.s1, r.z0, d0), P(r.s1, r.z0, d1), P(r.s1, r.z1, d1), P(r.s1, r.z1, d0)], [-t[0], -t[1], 0])
  poly(part, [P(r.s0, r.z0, d0), P(r.s1, r.z0, d0), P(r.s1, r.z0, d1), P(r.s0, r.z0, d1)], [0, 0, 1])
  poly(part, [P(r.s0, r.z1, d0), P(r.s1, r.z1, d0), P(r.s1, r.z1, d1), P(r.s0, r.z1, d1)], [0, 0, -1])
}
/** Ear clipping for a simple outline, counter-clockwise from above. */
export function earclip(p: XY[]): [number, number, number][] {
  const ix = p.map((_: XY, i: number) => i), out: [number, number, number][] = []
  const area = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (ix.length > 3) {
    let best = -1, bestQ = -1
    for (let i = 0; i < ix.length; i++) {
      const [a, b, c] = [ix[(i + ix.length - 1) % ix.length], ix[i], ix[(i + 1) % ix.length]]
      const A = area(p[a], p[b], p[c])
      if (A <= 1e-9) { if (Math.abs(A) <= 1e-9) { best = i; bestQ = 9; break } continue }
      if (ix.some((q: number) => q !== a && q !== b && q !== c && area(p[a], p[b], p[q]) >= 0 && area(p[b], p[c], p[q]) >= 0 && area(p[c], p[a], p[q]) >= 0)) continue
      const e = Math.max(Math.hypot(...sub(p[a], p[b])), Math.hypot(...sub(p[b], p[c])), Math.hypot(...sub(p[c], p[a])))
      if (A / (e * e) > bestQ) { bestQ = A / (e * e); best = i }
    }
    if (best < 0) throw new Error('earclip failed')
    const t: [number, number, number] = [ix[(best + ix.length - 1) % ix.length], ix[best], ix[(best + 1) % ix.length]]
    if (Math.abs(area(p[t[0]], p[t[1]], p[t[2]])) > 1e-9) out.push(t)
    ix.splice(best, 1)
  }
  out.push([ix[0], ix[1], ix[2]])
  return out
}
export const flat = (part: Part, p: XY[], z: number, up = true) => { for (const [a, b, c] of earclip(p)) up ? part.tri(at(p[a], z), at(p[b], z), at(p[c], z)) : part.tri(at(p[a], z), at(p[c], z), at(p[b], z)) }
/** A flat-roofed block: walls, a parapet ring and the roof lying `h` below its top. `skip` leaves walls out (they are drawn with openings, or lie inside a neighbour). */
export function roofed(walls: Part, roof: Part, p: XY[], z0: number, top: number, o: { h?: number; w?: number; skip?: number[]; rim?: Part } = {}) {
  const h = o.h ?? 0.5, w = o.w ?? 0.4, rim = o.rim ?? walls, q = grow(p, -w)
  p.forEach((a: XY, i: number) => {
    const j = (i + 1) % p.length, F = face(a, p[j])
    if (!o.skip?.includes(i)) panel(walls, F, { s0: 0, s1: F.L, z0, z1: top }, 0)
    poly(rim, [at(a, top), at(p[j], top), at(q[j], top), at(q[i], top)], [0, 0, 1])
    poly(rim, [at(q[i], top), at(q[j], top), at(q[j], top - h), at(q[i], top - h)], [-F.n[0], -F.n[1], 0])
  })
  flat(roof, q, top - h)
}
/** A square bar between two points. */
export function bar(part: Part, a: V3, b: V3, w: number, caps = true) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]), f = d.map((v: number) => v / l)
  let u = Math.abs(f[2]) > 0.95 ? [1, 0, 0] : [-f[1], f[0], 0]
  const ul = Math.hypot(u[0], u[1], u[2]); u = u.map((v: number) => v / ul)
  const v = [f[1] * u[2] - f[2] * u[1], f[2] * u[0] - f[0] * u[2], f[0] * u[1] - f[1] * u[0]]
  const c = (p: V3, i: number, j: number): V3 => [0, 1, 2].map((k: number) => p[k] + (u[k] * i + v[k] * j) * w / 2) as V3
  const q: XY[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  q.forEach((m: XY, i: number) => {
    const n = q[(i + 1) % 4], o = [(m[0] + n[0]) / 2, (m[1] + n[1]) / 2]
    poly(part, [c(a, m[0], m[1]), c(a, n[0], n[1]), c(b, n[0], n[1]), c(b, m[0], m[1])], [0, 1, 2].map((k: number) => u[k] * o[0] + v[k] * o[1]) as V3)
  })
  if (!caps) return
  poly(part, q.map((m: XY) => c(a, m[0], m[1])), f.map((x: number) => -x) as V3)
  poly(part, q.map((m: XY) => c(b, m[0], m[1])), f as V3)
}
/** A railing along a line: posts, a top rail and a middle rail. */
export function railing(part: Part, pts: XY[], z: number, h: number, pitch = 2.6, mids = 1) {
  for (let i = 0; i + 1 < pts.length; i++) {
    const F = face(pts[i], pts[i + 1]), n = Math.max(1, Math.round(F.L / pitch))
    bar(part, F.P(0, z + h, 0), F.P(F.L, z + h, 0), 0.08)
    for (let m = 1; m <= mids; m++) bar(part, F.P(0, z + (h * m) / (mids + 1), 0), F.P(F.L, z + (h * m) / (mids + 1), 0), 0.05, false)
    for (let k = i ? 1 : 0; k <= n; k++) bar(part, F.P((F.L * k) / n, z - 0.02, 0), F.P((F.L * k) / n, z + h, 0), 0.07, false)
  }
}

// ===== Heights: metres above sea level, turned into model heights ===========
const DATUM = 90.4
const Z = (asl: number) => asl - DATUM
const DECK = Z(97.7), PLAZA = Z(94.2), COURT = Z(94.15), SLAB = Z(117.4)

// ===== The shell: a sphere cut by three leaning planes ======================
const C = { x: -0.98, y: 15.49, z: Z(72.65), R: 41.9 }
const T = 1.1 // depth of the concrete rim
const CUT = { a: 16.35, b: 0.56, z: Z(100.4) } // plane of an edge: distance out from the axis at height z
const TIP = { top: 31.5, bottom: 30.65 } // the blunt ends over the feet
const GL = { d: 17.25, tip: 24.7 } // plan of the glass: three walls and three cut corners
const rad = (d: number) => (d * Math.PI) / 180
const hS = (r: number, R: number) => C.z + Math.sqrt(R * R - r * r)
/** Point of the sphere of radius R at plan radius r, direction `g` (degrees). */
const onS = (r: number, g: number, R: number): V3 => [C.x + r * Math.cos(rad(g)), C.y + r * Math.sin(rad(g)), hS(r, R)]
/** Plan radius of the edge, `f` degrees off the middle of a side, moved in by `inset`. */
function edgeR(f: number, R: number, inset: number, tip: number) {
  let lo = 5, hi = 36
  for (let i = 0; i < 50; i++) { const r = (lo + hi) / 2; if (r * Math.cos(rad(f)) < CUT.a - inset + CUT.b * (hS(r, R) - CUT.z)) lo = r; else hi = r }
  return Math.min(lo, tip / Math.cos(rad(60 - Math.abs(f))))
}
const glassR = (f: number) => Math.min(GL.d / Math.cos(rad(f)), GL.tip / Math.cos(rad(60 - Math.abs(f))))

export function build(detail: boolean) {
  const conc = new Part(), trim = new Part(), copper = new Part(), win = new Part(), roof = new Part(), sign = new Part()

  // ----- shell ----------------------------------------------------------------
  {
    const n = detail ? 26 : 12, rings = detail ? 16 : 7
    const tipF = 60 - (Math.atan(0.72 / TIP.top) * 180) / Math.PI
    // the copper ends in a short blunt edge: from the angle where it is cut off at NOTCH
    const NOTCH = 30.55
    let clip = 50
    for (let hi = 60, i = 0; i < 40; i++) { const m = (clip + hi) / 2; if (edgeR(m, C.R, 0.95, 99) * Math.cos(rad(60 - m)) < NOTCH) clip = m; else hi = m }
    const fs = [-tipF]
    for (let i = 1; i < n; i++) fs.push(-tipF + (2 * tipF * i) / n)
    fs.push(tipF, 60)
    for (const f of [clip, -clip]) if (Math.abs(clip - tipF) > 0.05) { fs.push(f); fs.sort((a: number, b: number) => a - b) }
    const g: { f: number; a: number }[] = [90, 210, 330].flatMap((m: number) => fs.map((f: number) => ({ f, a: m + f })))
    const nrm = (p: V3, s = 1): V3 => { const v = [p[0] - C.x, p[1] - C.y, p[2] - C.z], l = Math.hypot(v[0], v[1], v[2]); return v.map((x: number) => (s * x) / l) as V3 }
    const smooth = (part: Part, a: V3, b: V3, c: V3, s = 1) => part.tri(a, b, c, undefined, undefined, undefined, [nrm(a, s), nrm(b, s), nrm(c, s)])
    const E = 0.16, RIM = 0.95, PLATE = edgeR(56.4, C.R, RIM, 99) * Math.cos(rad(3.6))
    const rows = g.map(({ f, a }: { f: number; a: number }) => {
      const ri = edgeR(f, C.R, RIM, NOTCH), rt = edgeR(f, C.R + E, 0, TIP.top), rb = edgeR(f, C.R - T, 0, TIP.bottom), rg = glassR(f) - 0.7
      return { a, ri, rt, rb, rg, in0: onS(ri, a, C.R), in1: onS(ri, a, C.R + E), top: onS(rt, a, C.R + E), bot: onS(rb, a, C.R - T) }
    })
    const apex = onS(0, 0, C.R)
    rows.forEach((u, i: number) => {
      const v = rows[(i + 1) % rows.length]
      for (let k = 0; k < rings; k++) {
        const p = (w: typeof u, m: number) => onS((w.ri * m) / rings, w.a, C.R)
        if (k === 0) smooth(copper, apex, p(u, 1), p(v, 1))
        else { smooth(copper, p(u, k), p(u, k + 1), p(v, k + 1)); smooth(copper, p(u, k), p(v, k + 1), p(v, k)) }
      }
      trim.quad(v.in0, u.in0, u.in1, v.in1)
      smooth(trim, u.in1, u.top, v.top); smooth(trim, u.in1, v.top, v.in1)
      trim.quad(u.bot, v.bot, v.top, u.top)
      const m = detail ? 3 : 2
      for (let k = 0; k < m; k++) {
        const p = (w: typeof u, j: number) => onS(w.rb + ((w.rg - w.rb) * j) / m, w.a, C.R - T)
        smooth(trim, p(u, k), p(v, k), p(v, k + 1), -1); smooth(trim, p(u, k), p(v, k + 1), p(u, k + 1), -1)
      }
    })
    // the plain metal corner at the foot of the copper, the three feet, the vents
    for (const c of [30, 150, 270]) {
      const F = face([C.x, C.y], [C.x + Math.cos(rad(c)), C.y + Math.sin(rad(c))])
      // section along the thrust line (s, z), half-width
      // the plain sheet at the foot of the copper: rows across the corner, on the sphere
      const row = (f: number): V3[] => { const q = edgeR(f, C.R, RIM - 0.05, 99), w = q * Math.sin(rad(60 - f)), l = q * Math.cos(rad(60 - f)); return [-1, -0.5, 0, 0.5, 1].map((e: number) => onS(Math.hypot(l, w * e), c + (Math.atan2(w * e, l) * 180) / Math.PI, C.R + 0.09)) }
      const rowsF = [clip, clip - (clip - 56.4) / 3, 56.4 + (clip - 56.4) / 3, 56.4].map(row)
      for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) poly(roof, [rowsF[i][k], rowsF[i][k + 1], rowsF[i + 1][k + 1], rowsF[i + 1][k]], [F.t[0], F.t[1], 1])
      const S: [number, number, number][] = [[30.2, DECK, 1.02], [30.75, Z(98.8), 0.84], [31.75, Z(99.7), 0.66], [32.35, Z(99.45), 0.66], [33.6, DECK, 1.02]]
      const pt = (i: number, side: number): V3 => F.P(S[i][0], S[i][1], S[i][2] * side)
      for (let i = 0; i < 4; i++) {
        const o: V3 = [F.t[0] * (i < 2 ? -1 : 1), F.t[1] * (i < 2 ? -1 : 1), i === 0 ? -0.2 : 1]
        poly(trim, [pt(i, -1), pt(i, 1), pt(i + 1, 1), pt(i + 1, -1)], o)
      }
      for (const side of [-1, 1]) poly(trim, [0, 1, 2, 3, 4].map((i: number) => pt(i, side)), [F.n[0] * side, F.n[1] * side, 0.2])
      const q = (i: number, w: number, up: number, ds: number): V3 => F.P(S[i][0] + ds, S[i][1] + up, w)
      const w = 0.32 // the copper strip down the foot's face
      poly(copper, [q(3, -w, 0, 0.09), q(3, w, 0, 0.09), q(4, w, 0, 0.09), q(4, -w, 0, 0.09)], [F.t[0], F.t[1], 0.5])
      poly(copper, [q(2, -w, 0.08, 0), q(2, w, 0.08, 0), q(3, w, 0, 0.09), q(3, -w, 0, 0.09)], [F.t[0], F.t[1], 1])
      poly(copper, [q(2, -w, 0, 0), q(2, w, 0, 0), q(2, w, 0.08, 0), q(2, -w, 0.08, 0)], [-F.t[0], -F.t[1], 0])
      for (const side of [-1, 1]) {
        poly(copper, [q(3, w * side, 0, 0), q(3, w * side, 0, 0.09), q(4, w * side, 0, 0.09), q(4, w * side, 0, 0)], [F.n[0] * side, F.n[1] * side, 0])
        poly(copper, [q(2, w * side, 0, 0), q(2, w * side, 0.08, 0), q(3, w * side, 0, 0.09), q(3, w * side, 0, 0)], [F.n[0] * side, F.n[1] * side, 0])
      }
    }
    for (const x of [-6.6, 5.1]) {
      const y = 9.3, r = Math.hypot(x - C.x, y - C.y), z = hS(r, C.R)
      block(copper, x - 0.8, x + 0.8, y - 0.7, y + 0.7, z - 0.5, z + 0.55, 'b')
      block(trim, x - 0.6, x + 0.6, y - 0.5, y + 0.5, z + 0.55, z + 0.75, 'b')
    }
    if (detail) {
      // Standing seams: three families of lines, each running with one side of the shell
      const H = 0.045, W = 0.03, step = 1 / 13
      const share = (x: number, y: number, z: number, m: number) => ((x - C.x) * Math.cos(rad(m)) + (y - C.y) * Math.sin(rad(m))) / (CUT.a - RIM + CUT.b * (z - CUT.z))
      const M = [90, 210, 330]
      for (const m of M) {
        const ca = Math.cos(rad(m)), sa = Math.sin(rad(m))
        /** Point of the line `t` (0 middle, 1 edge) at distance s along the side. */
        const pt = (t: number, s: number): V3 => {
          let z = C.z + C.R * 0.9, o = 0
          for (let i = 0; i < 30; i++) { o = t * (CUT.a - RIM + CUT.b * (z - CUT.z)); z = C.z + Math.sqrt(Math.max(1, C.R * C.R - o * o - s * s)) }
          return [C.x + ca * o - sa * s, C.y + sa * o + ca * s, z]
        }
        for (let k = -25; k <= 12; k++) {
          const t = k * step, ok = (s: number) => { const p = pt(t, s); return M.every((q: number) => q === m || share(p[0], p[1], p[2], q) < 0.995) && [30, 150, 270].every((q: number) => (p[0] - C.x) * Math.cos(rad(q)) + (p[1] - C.y) * Math.sin(rad(q)) < PLATE) }
          const end = (dir: number) => { let lo = 0, hi = 32; if (!ok(0)) return 0; for (let i = 0; i < 30; i++) { const c = (lo + hi) / 2; if (ok(dir * c)) lo = c; else hi = c } return dir * lo }
          const s0 = end(-1), s1 = end(1)
          if (s1 - s0 < 1) continue
          const cnt = Math.max(1, Math.ceil((s1 - s0) / 2.3))
          const sec = Array.from({ length: cnt + 1 }, (_: unknown, i: number) => {
            const s = s0 + ((s1 - s0) * i) / cnt, p = pt(t, s), nn = nrm(p), A: V3 = [-ca * 1, -sa * 1, 0]
            // across the seam: horizontal, square to the side
            const l = A[0] * nn[0] + A[1] * nn[1], w0 = [A[0] - l * nn[0], A[1] - l * nn[1], -l * nn[2]], wl = Math.hypot(w0[0], w0[1], w0[2])
            const g2 = (o: number, h: number): V3 => [0, 1, 2].map((j: number) => p[j] + (w0[j] / wl) * o + nn[j] * h) as V3
            return { bl: g2(-W, -0.03), top: g2(0, H), br: g2(W, -0.03), n: nn, w: w0.map((x: number) => x / wl) as V3 }
          })
          for (let i = 0; i < cnt; i++) {
            const a = sec[i], b = sec[i + 1]
            poly(roof, [a.bl, a.top, b.top, b.bl], a.w.map((x: number) => -x) as V3)
            poly(roof, [a.br, a.top, b.top, b.br], a.w)
          }
        }
      }
    }
  }

  // ----- glass under the shell --------------------------------------------------
  const court = { x0: -16.4, x1: 14.6, y0: -13.7, y1: 0.5 }
  {
    const soffit = (p: V3) => hS(Math.hypot(p[0] - C.x, p[1] - C.y), C.R - T)
    const half = (GL.tip - GL.d * 0.5) / Math.cos(rad(30))
    const V: XY[] = [90, 210, 330].flatMap((m: number): XY[] => [-1, 1].map((e: number): XY => [C.x + Math.cos(rad(m)) * GL.d - Math.sin(rad(m)) * half * e, C.y + Math.sin(rad(m)) * GL.d + Math.cos(rad(m)) * half * e]))
    V.forEach((a: XY, i: number) => {
      const F = face(a, V[(i + 1) % 6]), long = i % 2 === 0, m = Math.floor(i / 2) // side 0 faces the slab, 1 south-west, 2 north-east
      const N = long ? 16 : i === 3 ? 6 : 5 // glazing bays: 16 a side (photo 39)
      const wide = (F.L / N) * (long ? 1.12 : 1), at_ = (k: number) => (k % 2 === 0 ? (k / N) * F.L : ((k - 1) / N) * F.L + wide)
      const base = (s: number) => { const p = F.P(s, 0, 0); return p[1] < court.y1 && p[1] > court.y0 ? COURT : DECK }
      for (let k = 0; k < N; k++) {
        const s0 = at_(k), s1 = k + 1 === N ? F.L : at_(k + 1), lo = Math.min(base(s0 + 0.05), base(s1 - 0.05))
        const t0 = soffit(F.P(s0, 0, 0)) + 0.15, t1 = soffit(F.P(s1, 0, 0)) + 0.15
        poly(win, [F.P(s0, lo, 0), F.P(s1, lo, 0), F.P(s1, t1, 0), F.P(s0, t0, 0)], [F.n[0], F.n[1], 0])
      }
      if (long && m === 0) return // against the slab
      const heavy = detail ? 0.2 : 0.3
      for (let k = 0; k <= N; k++) {
        if (!detail && k % 2) continue
        const s = k === N ? F.L - 0.12 : Math.max(0.12, at_(k)), lo = Math.min(base(s - 0.3), base(s + 0.3)), w = k % 2 ? 0.07 : heavy / 2, d = k % 2 ? 0.16 : 0.34
        box(roof, F, s - w, s + w, lo, soffit(F.P(s, 0, d)) + 0.12, 0, d, 'tb')
      }
      if (!long) { box(trim, F, 0.3, F.L - 0.3, DECK + 0.9, DECK + 1.7, 0, 0.1); box(roof, F, 0.3, F.L - 0.3, DECK + 3.9, DECK + 4.1, 0, 0.12); return }
      // u runs from the slab end to the plaza end on both sides
      const at2 = (u: number) => (m === 1 ? u : F.L - u)
      const bx = (part: Part, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, skip = '') => { const a0 = at2(u0), a1 = at2(u1); box(part, F, Math.min(a0, a1), Math.max(a0, a1), z0, z1, d0, d1, skip) }
      // the pale parapet of the upper foyer, and the stair falling from its end
      const B0 = DECK + 2.95, B1 = DECK + 4.25, uS = 26.3, uE = 31.6
      bx(trim, 0.35, uS, B0, B1, 0, 0.1, 'lr')
      const D = 0.1, st = [[uS, B0, B1], [uE, DECK + 0.45, DECK + 1.55]]
      const sp = (i: number, h: number, d: number) => F.P(at2(st[i][0]), st[i][h], d)
      poly(trim, [sp(0, 1, D), sp(1, 1, D), sp(1, 2, D), sp(0, 2, D)], [F.n[0], F.n[1], 0])
      poly(trim, [sp(0, 2, 0), sp(1, 2, 0), sp(1, 2, D), sp(0, 2, D)], [0, 0, 1])
      poly(trim, [sp(0, 1, 0), sp(1, 1, 0), sp(1, 1, D), sp(0, 1, D)], [0, 0, -1])
      bx(trim, uE, F.L - 0.3, DECK + 0.45, DECK + 1.55, 0, 0.1, 'lr')
      // transoms, staggered from bay to bay
      for (let k = 0; k < N; k++) {
        const s0 = at_(k), s1 = k + 1 === N ? F.L : at_(k + 1), top = Math.min(soffit(F.P(s0, 0, 0)), soffit(F.P(s1, 0, 0)))
        for (const z of k % 2 ? [5.4, 8.0] : [6.3, 8.9]) if (DECK + z < top - 0.8 && (detail || z < 7)) box(roof, F, s0 + (detail ? 0.1 : 0), s1 - 0.08, DECK + z - 0.07, DECK + z + (detail ? 0.07 : 0.13), 0, 0.12, 'lr')
      }
      // three glazed porches with white canopies
      for (const u of [3.5, 12.0, 21.3]) {
        bx(trim, u - 1.83, u + 1.83, DECK + 2.45, DECK + 2.75, 0, 2.3)
        bx(win, u - 1.2, u + 1.2, DECK, DECK + 2.45, 0, 1.5, 'tb')
        if (detail) for (const e of [-1.2, -0.05, 1.08]) bx(trim, u + e, u + e + 0.12, DECK, DECK + 2.45, 1.5, 1.58, 'tb')
        else bx(trim, u - 0.12, u + 0.12, DECK, DECK + 2.45, 1.5, 1.6, 'tb')
      }
    })
  }

  // ----- terrace: deck, sunken courts, recessed plaza front ------------------------
  const X0 = -33.8, X1 = 34.6, Y0 = -33.9, Y1 = 35.4
  {
    const c = court, UP = DECK + 0.45
    const q = grow([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], -0.4)
    // the upstand and the deck inside it, cut round the court
    const ring: XY[] = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]
    ring.forEach((a: XY, i: number) => {
      const j = (i + 1) % 4, F = face(a, ring[j])
      poly(trim, [at(a, UP), at(ring[j], UP), at(q[j], UP), at(q[i], UP)], [0, 0, 1])
      poly(trim, [at(q[i], UP), at(q[j], UP), at(q[j], DECK), at(q[i], DECK)], [-F.n[0], -F.n[1], 0])
      // solid to the slab and the street; an overhang on the plaza and along the north-east side
      if (i === 0 || i === 1) panel(trim, F, { s0: 0, s1: F.L, z0: Z(95.95), z1: UP }, 0)
      else if (i === 2) { panel(trim, F, { s0: 0, s1: 3, z0: Z(95.95), z1: UP }, 0); panel(trim, F, { s0: 3, s1: F.L, z0: 0, z1: UP }, 0) }
      else panel(trim, F, { s0: 0, s1: F.L - 0, z0: 0, z1: UP }, 0)
    })
    const R = (x0: number, x1: number, y0: number, y1: number) => poly(roof, [[x0, y0, DECK], [x1, y0, DECK], [x1, y1, DECK], [x0, y1, DECK]], [0, 0, 1])
    R(q[0][0], q[1][0], q[0][1], c.y0); R(q[0][0], q[1][0], c.y1, q[2][1]); R(q[0][0], c.x0, c.y0, c.y1); R(c.x1, q[1][0], c.y0, c.y1)
    // recess: soffit, glazed plaza front, plain north-east wall, columns
    const S = Z(95.95), fy = -28.6, ex = 31.7
    poly(trim, [[X0, Y0, S], [X1, Y0, S], [X1, fy, S], [X0, fy, S]], [0, 0, -1])
    poly(trim, [[ex, fy, S], [X1, fy, S], [X1, Y1, S], [ex, Y1, S]], [0, 0, -1])
    const FS = face([X0, fy], [ex, fy]), FE = face([ex, fy], [ex, Y1])
    panel(win, FS, { s0: 0, s1: FS.L, z0: 0, z1: S }, 0)
    panel(trim, FE, { s0: 0, s1: FE.L, z0: 0, z1: S }, 0)
    block(trim, ex, X1, Y1 - 0.4, Y1, 0, S, 'tb')
    panel(trim, face([X0, fy], [X0, Y0]), { s0: 0, s1: fy - Y0, z0: 0, z1: S }, 0) // the wall on the street carries on under the overhang
    panel(trim, face([X0, Y0], [X0 + 0.5, Y0]), { s0: 0, s1: 0.5, z0: 0, z1: S }, 0)
    panel(trim, face([X0 + 0.5, Y0], [X0 + 0.5, fy]), { s0: 0, s1: fy - Y0, z0: 0, z1: S }, 0)
    const cw = detail ? 0.3 : 0.4
    for (let i = 0; i < 8; i++) block(conc, -25.5 + i * 8.2 - cw, -25.5 + i * 8.2 + cw, -32.4 - cw, -32.4 + cw, 0, S, 'tb')
    for (let i = 0; i < 7; i++) block(conc, 33.6 - cw, 33.6 + cw, -24 + i * 8.6 - cw, -24 + i * 8.6 + cw, 0, S, 'tb')
    for (let i = 1; i < (detail ? 28 : 10); i++) { const s = (i * FS.L) / (detail ? 28 : 10), w = detail ? 0.07 : 0.14; box(roof, FS, s - w, s + w, 0, S, 0, 0.12, 'tb') }
    // sunken courts: glazed walls under a pale band, gravel floor
    const cs: XY[] = [[c.x0, c.y0], [c.x0, c.y1], [c.x1, c.y1], [c.x1, c.y0]]
    cs.forEach((a: XY, i: number) => {
      const F = face(a, cs[(i + 1) % 4])
      panel(trim, F, { s0: 0, s1: F.L, z0: DECK - 0.75, z1: DECK }, 0)
      panel(win, F, { s0: 0, s1: F.L, z0: 0, z1: DECK - 0.75 }, 0)
      if (detail) for (let k = 1, n = Math.round(F.L / 2.4); k < n; k++) box(roof, F, (k * F.L) / n - 0.05, (k * F.L) / n + 0.05, COURT, DECK - 0.75, 0, 0.1, 'tb')
    })
    poly(conc, [[c.x0, c.y0, COURT], [c.x1, c.y0, COURT], [c.x1, c.y1, COURT], [c.x0, c.y1, COURT]], [0, 0, 1])
    if (detail) for (const [x, y, r, h] of [[-13.6, -11.2, 1.1, 0.35], [-14.4, -4.4, 0.7, 0.3], [-10.4, -12.1, 0.8, 0.3], [11.6, -10.9, 1.2, 0.35], [8.0, -12.0, 0.7, 0.3], [12.8, -4.6, 0.9, 0.3]]) {
      // moss beds with a standing stone
      const o = Array.from({ length: 10 }, (_: unknown, i: number): V3 => [x + r * 1.25 * Math.cos(rad(36 * i)), y + r * Math.sin(rad(36 * i)), COURT])
      o.forEach((p: V3, i: number) => copper.tri(p, o[(i + 1) % 10], [x, y, COURT + h]))
      block(roof, x - 0.2, x + 0.25, y - 0.15, y + 0.2, COURT, COURT + h + 0.9, 'b')
    }
    // parapet round the courts, outside the glass
    const wl = (x0: number, x1: number, y0: number, y1: number) => block(trim, x0, x1, y0, y1, DECK, DECK + 0.62, 'b')
    wl(c.x0 - 0.35, c.x0, c.y0 - 0.35, c.y1 + 0.35); wl(c.x1, c.x1 + 0.35, c.y0 - 0.35, c.y1 + 0.35); wl(c.x0, c.x1, c.y0 - 0.35, c.y0)
    wl(c.x0, -12.75, c.y1, c.y1 + 0.35); wl(10.9, c.x1, c.y1, c.y1 + 0.35)
    if (detail) {
      railing(roof, [[-12.8, c.y1 + 0.18], [c.x0 - 0.18, c.y1 + 0.18], [c.x0 - 0.18, c.y0 - 0.18], [c.x1 + 0.18, c.y0 - 0.18], [c.x1 + 0.18, c.y1 + 0.18], [10.95, c.y1 + 0.18]], DECK + 0.62, 0.55)
      railing(roof, [[X0 + 0.2, Y1 - 0.2], [X0 + 0.2, Y0 + 0.2], [X1 - 0.2, Y0 + 0.2], [X1 - 0.2, Y1 - 0.2]], UP, 0.7, 3)
      // stairs up from Hiltropwall, along the wall
      const G = Z(96.1)
      for (const y of [26.6, 8.0, -6.2, -20.6]) {
        const n = 7, run = 4.4 / n, rise = (DECK - G) / n
        for (let k = 0; k < n; k++) block(trim, X0 - 1.5, X0, y - (k + 1) * run, y - k * run, 0, DECK - k * rise, 'b')
        for (const x of [X0 - 1.35]) { bar(roof, [x, y, DECK + 1], [x, y - 4.4, G + 1.25], 0.07); for (const k of [0, 0.5, 1]) bar(roof, [x, y - 0.1 - k * 4.2, DECK - 0.4 - k * (DECK - G - 0.3)], [x, y - 0.1 - k * 4.2, DECK + 0.95 - k * (DECK - G - 0.25)], 0.07, false) }
      }
    }
    // link between the shell and the slab
    block(conc, -16, 13.4, 32.5, 38, 0, Z(104.9), 'b')
  }

  // ----- the slab: offices and dressing rooms ---------------------------------------
  const slab: XY[] = [[-34, 37.75], [62.1, 37.75], [62.1, 58.9], [-34, 58.9]]
  const rowsZ = [24.35, 21.47, 18.59, 15.7, 12.83, 9.95]
  /** Coffered concrete panels: shallow pyramids between the windows, and the storey joints (detail). */
  const relief = (F: Face, cols: number[], rows: number[], taken: (s: number, z: number) => boolean) => {
    if (!detail) return
    for (const s of cols) for (const z of rows) {
      if (taken(s, z)) continue
      const w = 0.6, h = 0.62, m = F.P(s, z, 0.28), q = [F.P(s, z - h, 0), F.P(s + w, z, 0), F.P(s, z + h, 0), F.P(s - w, z, 0)]
      q.forEach((p: V3, i: number) => poly(conc, [p, q[(i + 1) % 4], m], [F.n[0], F.n[1], 0]))
    }
  }
  const joints = (F: Face, zs: number[], s0: number, s1: number) => { if (detail) for (const z of zs) box(roof, F, s0, s1, z - 0.05, z + 0.05, 0, 0.06) }
  /** Windows in a wall: real openings close up, panels on the wall far off. */
  const facade = (part: Part, F: Face, z0: number, z1: number, close: Rect[], far: Rect[], s0 = 0, s1 = F.L, deep = 0.22) => {
    if (!detail) { panel(part, F, { s0, s1, z0, z1 }, 0); for (const r of far) panel(win, F, r, 0.06); return }
    wall(part, F, s0, s1, z0, z1, close)
    for (const r of close) { reveal(part, F, r, -deep, 0); panel(win, F, r, -deep) }
  }
  {
    roofed(conc, roof, slab, 0, SLAB, { skip: [0, 1, 2, 3], h: 0.95, w: 0.45, rim: trim })
    const F = face(slab[0], slab[1]), x = (v: number) => v + 34
    const cols: number[] = [-25.8, -24.3, -22.8, -21.3, -19.8, -16, -14.5, 53.3]
    for (let v = -8.5; v < 44.3; v += 1.5) cols.push(v)
    const close = cols.flatMap((c: number) => [...rowsZ, 7.05].filter((z: number) => !(c > -16.5 && c < 13.8 && z < 15) && (z > 8 || c > 36)).map((z: number) => ({ s0: x(c) - 0.33, s1: x(c) + 0.33, z0: z - 0.7, z1: z + 0.7 })))
    const far: Rect[] = []
    const grp: XY[] = [[-26.2, -22.4], [-21.7, -19.4], [-16.4, -14.1]]
    for (let v = -8.9; v < 43; v += 4.5) grp.push([v, v + 3.1])
    grp.push([52.7, 53.9])
    for (const [a, b] of grp) for (const z of rowsZ) if (!(a > -17 && b < 13.8 && z < 15)) far.push({ s0: x(a), s1: x(b), z0: z - 0.65, z1: z + 0.65 })
    facade(conc, F, 0, SLAB, close, far)
    const all = Array.from({ length: 63 }, (_: unknown, i: number) => 1.45 + i * 1.5), mid = [25.9, 22.91, 20.03, 17.15, 14.27, 11.4]
    const behind = (s: number, z: number) => s > x(-16.5) && s < x(13.9) && z < 15
    relief(F, all, mid, behind)
    joints(F, [27 - 0.7 - 1.75, ...rowsZ.slice(0, 5).map((z: number) => z - 1.0)].slice(1), 0, F.L)
    // ends: rows of large windows (night photo 48 for the north-east one)
    const E = face(slab[1], slab[2]), W = face(slab[3], slab[0])
    for (const [G, n, z00] of [[E, 8, 0], [W, 7, 0]] as [Face, number, number][]) {
      const close2: Rect[] = [], far2: Rect[] = []
      for (let r = 0; r < n; r++) {
        const z = 24.2 - r * 2.88
        for (let k = 0; k < 10; k++) { const s = 1.9 + k * 1.93; close2.push({ s0: s - 0.02, s1: s + 1.5, z0: z - 0.8, z1: z + 0.9 }) }
        for (let k = 0; k < 5; k++) far2.push({ s0: 1.9 + k * 3.86, s1: 1.9 + k * 3.86 + 3.3, z0: z - 0.8, z1: z + 0.9 })
      }
      facade(conc, G, z00, SLAB, close2, far2)
    }
    // back
    const B = face(slab[2], slab[3])
    const bc = [57, 58.5, 60].flatMap((v: number) => rowsZ.slice(0, 3).map((z: number) => ({ s0: 62.1 - v - 0.33, s1: 62.1 - v + 0.33, z0: z - 0.7, z1: z + 0.7 })))
    facade(conc, B, 0, SLAB, bc, rowsZ.slice(0, 3).map((z: number) => ({ s0: 1.7, s1: 5.5, z0: z - 0.65, z1: z + 0.65 })))
    relief(B, all, [25.9, 22.91, 20.03, 17.15], (s: number) => s > 49.2 && s < 76.8)
    relief(face(slab[2], slab[3]), all.filter((s: number) => s > 77), rowsZ.slice(0, 4), () => false)
    joints(B, [23.35, 20.47, 17.59], 0, 49.5); joints(B, [23.35, 20.47, 17.59], 76.5, B.L)
    // roof boxes
    const zr = SLAB - 0.95
    block(conc, 29.3, 33.9, 45, 58.4, zr, Z(118.1), 'b'); block(conc, 45.4, 54, 48.3, 56.8, zr, Z(119.2), 'b')
    if (detail) { block(copper, 38.4, 39.2, 52, 57.2, zr, Z(118), 'b'); block(copper, 43.2, 44.4, 47.3, 49.6, zr, Z(118), 'b'); railing(roof, [[-20, 42.3], [13.2, 42.3], [15.4, 44.5], [54.5, 44.5], [55.5, 45.5], [55.5, 57]], zr, 1.0, 3.2) }
    // the green roof box, and the two OPERNHAUS signs
    block(copper, -28, -22, 39, 42.5, zr, Z(120.6), 'b')
    for (const x0 of [-32.3, 50.6]) {
      const S = face([x0, 38.1], [x0 + 10.6, 38.1]), z0 = Z(118.05), z1 = Z(120.15)
      box(sign, S, 0, 10.6, z0, z1, -0.35, 0, 'K')
      for (const s of detail ? [0.8, 3.8, 6.8, 9.8] : [1.2, 9.4]) box(roof, S, s - 0.09, s + 0.09, zr, z0, -0.27, -0.09, 'tbK')
      if (detail) lettering(trim, S, 'OPERNHAUS', { s0: 0.85, z: z0 + 0.48, width: 8.9, cap: 1.15, stroke: 0.27, depth: 0.1 })
    }
  }

  // ----- fly tower ------------------------------------------------------------------
  {
    const x0 = -14.3, x1 = 12.3, y0 = 42.9, y1 = 62.4, y2 = 72.2, top = Z(121.4), low = Z(113.0), zt = SLAB - 0.95
    const p: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    roofed(copper, roof, p, zt, top, { h: 0.7, w: 0.4 })
    block(trim, -11.5, 9.5, 47.8, 51.6, top - 0.7, Z(121.9), 'b')
    // the copper slope falling to the back, its cheeks and the concrete under it
    const s0 = top - 0.25
    poly(copper, [[x0, y1, s0], [x1, y1, s0], [x1, y2, low], [x0, y2, low]], [0, 1, 1])
    for (const [x, n] of [[x0, -1], [x1, 1]]) {
      poly(copper, [[x, y1, zt], [x, y1, s0], [x, y2, low], [x, y2, low - 1.2], [x, 58.9, low - 1.2], [x, 58.9, zt]], [n, 0, 0])
    }
    const lowB: XY[] = [[x0, 58], [x1, 58], [x1, 78.5], [-9.3, 78.5], [-9.3, 83.4], [x0, 83.4]]
    // walls below the copper
    lowB.forEach((a: XY, i: number) => { const F = face(a, lowB[(i + 1) % 6]); if (i) panel(conc, F, { s0: 0, s1: F.L, z0: 0, z1: low - 1.2 }, 0) })
    roofed(conc, roof, [[x0, y2], [x1, y2], [x1, 78.5], [-9.3, 78.5], [-9.3, 83.4], [x0, 83.4]], low - 1.2, low + 0.25, { h: 0.45 })
    if (detail) {
      const F = face(p[0], p[1])
      for (let k = 1; k < 24; k++) box(copper, F, (k * F.L) / 24 - 0.05, (k * F.L) / 24 + 0.05, SLAB - 0.9, top - 0.1, 0, 0.09, 'tb')
      for (const G of [face(p[1], [x1, 58.9]), face([x0, 58.9], p[0])]) for (let k = 1; k < 15; k++) box(copper, G, (k * G.L) / 15 - 0.05, (k * G.L) / 15 + 0.05, SLAB - 0.9, top - 0.1, 0, 0.09, 'tb')
      for (let k = 0; k <= 24; k++) { const x = x0 + 0.05 + (k * (x1 - x0 - 0.1)) / 24; bar(copper, [x, y1, s0 + 0.03], [x, y2, low + 0.03], 0.12, false) }
    }
    roofed(conc, roof, [[x1 - 0.5, 58], [17.8, 58], [17.8, 78.1], [x1 - 0.5, 78.1]], 0, Z(107), { skip: [0, 3] })
    block(roof, 2.5, 15.7, 78, 86, 0, Z(105.8), 'b'); block(roof, -9.6, 2.6, 78, 84, 0, Z(105.9), 'b')
  }

  // ----- Schauspielhaus: the older theatre joined on behind ----------------------------
  {
    // foyer wing on Hiltropwall, pale stone, with the glass-vaulted porch
    const foy: XY[] = [[-14, 58.4], [-14, 96], [-20.7, 95.6], [-21.6, 96.1], [-22.2, 97.1], [-26.9, 97.1], [-27.5, 96.1], [-28.4, 95.6], [-32.1, 95.5], [-32.1, 87.9], [-31.1, 87.7], [-30.7, 86.6], [-30.7, 58.4]]
    const FT = Z(104.75)
    roofed(conc, roof, foy, 0, FT, { skip: [0, 11, 8] , h: 0.45 })
    const F = face(foy[11], foy[12]), G = face(foy[8], foy[9])
    const st = Z(95.9)
    const slots = [2.6, 6.0, 9.4, 13.2].map((s: number) => ({ s0: s, s1: s + 1.3, z0: st + 0.4, z1: st + 2.6 }))
    facade(conc, F, 0, FT, slots, slots)
    if (detail) for (const [s, z0] of [[5.2, 9.2], [8.6, 9.6], [12.4, 10.0], [16.2, 10.4]]) { box(trim, F, s, s + 0.35, z0 - 1.6, FT - 1, 0, 0.12); box(trim, F, s + 0.6, s + 0.8, z0 - 0.9, FT - 1.6, 0, 0.12) }
    // porch: arched glass gable and barrel vault
    const vy = 91.6, vr = 1.65, vz = FT - 0.35, n = detail ? 12 : 8, door = { s0: G.L / 2 - 1.9, s1: G.L / 2 + 1.9, z0: st, z1: st + 2.7 }
    panel(conc, G, { s0: 0, s1: G.L, z0: 0, z1: FT }, 0)
    const gc = 95.5 - vy, arc = (k: number, r: number): XY => [gc + r * Math.cos((Math.PI * k) / n), vz + r * Math.sin((Math.PI * k) / n)]
    box(win, G, gc - vr, gc + vr, st, vz, 0, 0.1, 'tb')
    poly(win, [...Array.from({ length: n + 1 }, (_: unknown, k: number) => G.P(arc(k, vr)[0], arc(k, vr)[1], 0.1))], [G.n[0], G.n[1], 0])
    for (let k = 0; k < n; k++) {
      const [a, b] = [arc(k, vr), arc(k + 1, vr)], o: V3 = [0, 0, 1]
      const [c, d] = [arc(k, vr + 0.22), arc(k + 1, vr + 0.22)], mz: V3 = [G.t[0] * (a[0] - gc), G.t[1] * (a[0] - gc), a[1] - vz + 0.05]
      poly(win, [G.P(a[0], a[1], 0.1), G.P(b[0], b[1], 0.1), G.P(b[0], b[1], -15), G.P(a[0], a[1], -15)], mz)
      poly(roof, [G.P(a[0], a[1], 0.2), G.P(b[0], b[1], 0.2), G.P(d[0], d[1], 0.2), G.P(c[0], c[1], 0.2)], [G.n[0], G.n[1], 0])
      poly(roof, [G.P(c[0], c[1], 0.2), G.P(d[0], d[1], 0.2), G.P(d[0], d[1], -0.2), G.P(c[0], c[1], -0.2)], mz)
      poly(roof, [G.P(c[0], c[1], -0.2), G.P(d[0], d[1], -0.2), G.P(b[0], b[1], -0.2), G.P(a[0], a[1], -0.2)], [-G.n[0], -G.n[1], 0]); void o
    }
    for (const s of [-1.65, -0.55, 0.55, 1.65]) box(roof, G, gc + s - 0.07, gc + s + 0.07, st, vz + (Math.abs(s) < 1 ? 1.4 : 0), 0.1, 0.2, 'tb')
    for (const z of [door.z1, door.z1 + 2.9]) box(roof, G, gc - vr, gc + vr, z, z + 0.25, 0.1, 0.2, 'lr')
    if (detail) for (let k = 1; k < 7; k++) for (let j = 0; j < n; j++) { const [a, b] = [arc(j, vr + 0.02), arc(j + 1, vr + 0.02)]; bar(roof, G.P(a[0], a[1], -2.1 * k), G.P(b[0], b[1], -2.1 * k), 0.1, false) }

    // tall window of the foyer towards the forecourt
    {
      const B = face(foy[4], foy[5]), s0 = B.L / 2 - 1, z0 = st + 3, z1 = st + 6.6, w = detail ? 0.05 : 0.08
      box(win, B, s0, s0 + 2, z0, z1, 0, 0.07)
      for (const t of [0, 0.5, 1]) box(roof, B, s0 + 2 * t - w, s0 + 2 * t + w, z0, z1, 0, 0.15)
      for (const t of detail ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.5, 1]) box(roof, B, s0, s0 + 2, z0 + (z1 - z0) * t - w, z0 + (z1 - z0) * t + w, 0, 0.14)
    }

    // the rendered block along the forecourt: four storeys over an arcade
    const blk: XY[] = [[-16.9, 82.4], [-6.6, 82.4], [-6.6, 103], [7.6, 103], [7.6, 107.2], [13.3, 107.2], [-5.2, 136.1], [-16.9, 134.1]]
    const BT = Z(110.5), W = face(blk[7], blk[0]), N = face(blk[6], blk[7])
    roofed(trim, roof, blk, 0, BT, { skip: [7] })
    const rz = [18.0, 15.0, 12.0, 9.0], g0 = Z(95.4)
    const cl: Rect[] = [], fr: Rect[] = []
    for (const z of rz) { for (let k = 0; k < 13; k++) cl.push({ s0: 1.6 + k * 2.75, s1: 2.75 + k * 2.75, z0: z - 0.75, z1: z + 0.7 }); for (let k = 0; k < 13; k++) fr.push({ s0: 1.5 + k * 2.75, s1: 3.1 + k * 2.75, z0: z - 0.75, z1: z + 0.75 }) }
    for (let k = 0; k < 7; k++) { const r = { s0: 1.2 + k * 5.3, s1: 5.4 + k * 5.3, z0: g0, z1: g0 + 2.4 }; cl.push(r); fr.push(r) }
    facade(trim, W, 0, BT, cl, fr)
    if (detail) { for (const r of cl) if (r.z0 > 7) box(roof, W, r.s0 - 0.1, r.s1 + 0.1, r.z0 - 0.12, r.z0, 0, 0.14); box(roof, W, 0, W.L, BT - 0.35, BT - 0.05, 0, 0.2) }
    void N
    // auditorium roof, light wells behind it
    block(roof, -7, 7.5, 82.45, 103.3, 0, Z(104.4), 'b')
    block(trim, 7.3, 7.9, 82.3, 103.4, 0, Z(104.75), 'b')
    block(roof, 7.5, 17.6, 82, 107.5, 0, Z(96.1), 'b')
  }

  // ----- workshops on Kuhstrasse ------------------------------------------------------
  {
    const A: XY = [55.2, 58.4], B: XY = [55.2, 75.1], Cc: XY = [39.3, 102.5], D: XY = [17.3, 102.5], E: XY = [17.3, 58.4]
    const p = [A, B, Cc, D, E], top = Z(105.0), u0 = Z(95.7)
    roofed(roof, roof, p, u0, top, { skip: [0, 1, 4] })
    // recessed ground floor
    const q: XY[] = [[52.9, 58.4], [52.9, 74.4], [37.9, 101], D, E]
    q.forEach((a: XY, i: number) => { const F = face(a, q[(i + 1) % 5]); panel(i === 1 ? win : roof, F, { s0: 0, s1: F.L, z0: 0, z1: u0 }, 0) })
    flat(roof, [A, B, Cc, D, E], u0, false)
    panel(roof, face(D, E), { s0: 0, s1: 44.1, z0: u0, z1: top }, 0)
    if (detail) { const F = face(q[1], q[2]); for (let k = 1; k < 13; k++) box(roof, F, (k * F.L) / 13 - 0.12, (k * F.L) / 13 + 0.12, 0, u0, 0, 0.12, 'tb'); box(roof, F, 0, F.L, 2.9, 3.3, 0, 0.14, 'lr') }
    for (const [x, y] of [[54.2, 60.5], [54.2, 68], [53.9, 75], [49.6, 82.4], [45.3, 89.8], [41, 97.2]]) block(roof, x - 0.25, x + 0.25, y - 0.25, y + 0.25, 0, u0, 'tb')
    // two window storeys over pale panels, between dark fasciae
    for (const [F, n] of [[face(A, B), 14], [face(B, Cc), 12]] as [Face, number][]) {
      const zs = [u0 + 0.45, u0 + 2.0, u0 + 4.2, u0 + 5.75, u0 + 7.95]
      panel(roof, F, { s0: 0, s1: F.L, z0: u0, z1: top }, 0)
      for (let k = 0; k < 2; k++) {
        panel(trim, F, { s0: 0.12, s1: F.L - 0.12, z0: zs[k * 2], z1: zs[k * 2 + 1] }, 0.06)
        panel(win, F, { s0: 0.12, s1: F.L - 0.12, z0: zs[k * 2 + 1], z1: zs[k * 2 + 2] - (k ? 0 : 0.0) }, 0.06)
      }
      const m = detail ? n : Math.ceil(n / 2)
      for (let k = 0; k <= m; k++) { const s = Math.min(F.L - 0.08, Math.max(0.08, (k * F.L) / m)), w = detail ? 0.07 : 0.16; box(roof, F, s - w, s + w, zs[0], zs[4], 0, 0.16) }
      if (detail) for (const z of zs.slice(1, 4)) box(roof, F, 0, F.L, z - 0.05, z + 0.05, 0, 0.13)
    }
    // barrel rooflights
    const L: XY[] = [[23.5, 85], [31.5, 85], [27.5, 81], [35.5, 81], [23.5, 77], [31.5, 77], [39.5, 77], [27.5, 73], [35.5, 73], [23.5, 69], [31.5, 69], [39.5, 69], [27.5, 65], [35.5, 65]]
    const zr = top - 0.5, n = detail ? 6 : 3
    for (const [x, y] of L) {
      const h = 1.65, a = (k: number): XY => [x + h * Math.cos((Math.PI * k) / n), zr + 0.35 + 0.95 * Math.sin((Math.PI * k) / n)]
      block(roof, x - h, x + h, y - h, y + h, zr, zr + 0.35, 'bt')
      for (let k = 0; k < n; k++) poly(trim, [[a(k)[0], y - h, a(k)[1]], [a(k + 1)[0], y - h, a(k + 1)[1]], [a(k + 1)[0], y + h, a(k + 1)[1]], [a(k)[0], y + h, a(k)[1]]], [Math.cos((Math.PI * (k + 0.5)) / n), 0, Math.sin((Math.PI * (k + 0.5)) / n)])
      for (const e of [-1, 1]) poly(trim, Array.from({ length: n + 1 }, (_: unknown, k: number): V3 => [a(k)[0], y + h * e, a(k)[1]]), [0, e, 0])
    }
    if (detail) for (const x of [23.5, 27, 30.5, 34]) block(trim, x - 0.65, x + 0.65, 90.3, 92.8, zr, zr + 0.6, 'b')
    // north wing
    const nw: XY[] = [[13, 107.4], [16.2, 102.2], [39.35, 102.2], [18.4, 135.3], [17.2, 137.1], [-5.6, 136.2]]
    roofed(roof, roof, nw, 0, Z(105.6), { skip: [0, 5] })
    panel(roof, face(nw[0], nw[1]), { s0: 0, s1: face(nw[0], nw[1]).L, z0: 0, z1: Z(105.6) }, 0)
    // air duct
    if (detail) { const zd = Z(105.1); bar(trim, [19, 113, zd + 1.6], [24.5, 115.4, zd + 1.6], 2.4); bar(trim, [24.5, 115.4, zd + 1.6], [34.6, 98.6, zd + 1.6], 2.2); for (const t of [0.1, 0.5, 0.9]) block(roof, 24.5 + 10.1 * t - 0.2, 24.5 + 10.1 * t + 0.2, 115.4 - 16.8 * t - 0.2, 115.4 - 16.8 * t + 0.2, zd - 0.1, zd + 0.6, 'tb') }
  }

  return [
    { part: conc, material: finish('theater-concrete', 0xc2bbad) },
    { part: trim, material: finish('theater-pale-concrete', 0xe8e4da) },
    { part: copper, material: finish('opera-copper', 0x93bba4) },
    { part: win, material: PALETTE.window },
    { part: roof, material: finish('theater-grey', 0x868f95) },
    { part: sign, material: finish('neon-opera-orange', 0xe0703a) },
  ] as { part: Part; material: MaterialSpec }[]
}

/** A word in a plain bold sans on a face: from s0, `width` wide, `cap` high, standing on z. */
export function lettering(part: Part, S: Face, text: string, o: { s0: number; z: number; width: number; cap: number; stroke: number; depth: number }) {
  const pen = new Pen(), H = 1
  let x = 0
  const G: Record<string, [number, (x: number) => void]> = {
    O: [0.82, (o: number) => { pen.moveTo([o + 0.82, 0.5]); for (let i = 1; i <= 14; i++) pen.lineTo([o + 0.41 + 0.41 * Math.cos((i * Math.PI) / 7), 0.5 + 0.5 * Math.sin((i * Math.PI) / 7)]) }],
    P: [0.62, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]).lineTo([o + 0.36, 1]).lineTo([o + 0.57, 0.9]).lineTo([o + 0.62, 0.73]).lineTo([o + 0.57, 0.55]).lineTo([o + 0.36, 0.45]).lineTo([o, 0.45]) }],
    E: [0.55, (o: number) => { pen.moveTo([o + 0.55, 1]).lineTo([o, 1]).lineTo([o, 0]).lineTo([o + 0.55, 0]); pen.moveTo([o, 0.51]).lineTo([o + 0.5, 0.51]) }],
    R: [0.66, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]).lineTo([o + 0.38, 1]).lineTo([o + 0.59, 0.9]).lineTo([o + 0.64, 0.74]).lineTo([o + 0.59, 0.58]).lineTo([o + 0.38, 0.48]).lineTo([o, 0.48]); pen.moveTo([o + 0.38, 0.48]).lineTo([o + 0.6, 0.3]).lineTo([o + 0.66, 0]) }],
    K: [0.68, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]); pen.moveTo([o + 0.66, 1]).lineTo([o + 0.04, 0.42]); pen.moveTo([o + 0.24, 0.6]).lineTo([o + 0.68, 0]) }],
    Z: [0.62, (o: number) => { pen.moveTo([o, 1]).lineTo([o + 0.62, 1]).lineTo([o, 0]).lineTo([o + 0.62, 0]) }],
    T: [0.66, (o: number) => { pen.moveTo([o, 1]).lineTo([o + 0.66, 1]); pen.moveTo([o + 0.33, 1]).lineTo([o + 0.33, 0]) }],
    D: [0.7, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]).lineTo([o + 0.32, 1]).lineTo([o + 0.58, 0.87]).lineTo([o + 0.7, 0.5]).lineTo([o + 0.58, 0.13]).lineTo([o + 0.32, 0]).lineTo([o, 0]) }],
    M: [0.86, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]).lineTo([o + 0.43, 0.25]).lineTo([o + 0.86, 1]).lineTo([o + 0.86, 0]) }],
    N: [0.7, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]).lineTo([o + 0.7, 0]).lineTo([o + 0.7, 1]) }],
    H: [0.7, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]); pen.moveTo([o + 0.7, 0]).lineTo([o + 0.7, 1]); pen.moveTo([o, 0.51]).lineTo([o + 0.7, 0.51]) }],
    A: [0.8, (o: number) => { pen.moveTo([o, 0]).lineTo([o + 0.4, 1]).lineTo([o + 0.8, 0]); pen.moveTo([o + 0.14, 0.3]).lineTo([o + 0.66, 0.3]) }],
    U: [0.7, (o: number) => { pen.moveTo([o, 1]).lineTo([o, 0.32]).lineTo([o + 0.1, 0.08]).lineTo([o + 0.35, 0]).lineTo([o + 0.6, 0.08]).lineTo([o + 0.7, 0.32]).lineTo([o + 0.7, 1]) }],
    S: [0.62, (o: number) => { pen.moveTo([o + 0.6, 0.78]).lineTo([o + 0.5, 0.95]).lineTo([o + 0.3, 1]).lineTo([o + 0.1, 0.93]).lineTo([o + 0.04, 0.76]).lineTo([o + 0.12, 0.6]).lineTo([o + 0.5, 0.42]).lineTo([o + 0.6, 0.25]).lineTo([o + 0.52, 0.07]).lineTo([o + 0.3, 0]).lineTo([o + 0.1, 0.05]).lineTo([o, 0.24]) }],
  }
  for (const c of text) { if (c === ' ') { x += 0.4; continue } G[c][1](x); x += G[c][0] + 0.32 }
  x -= 0.32
  const k = o.width / x
  strokes(part, pen.paths, { width: o.stroke, depth: o.depth, place: (u: number, v: number, w: number): V3 => S.P(o.s0 + u * k, o.z + (v / H) * o.cap, w) })
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const file = `models/dortmund-opernhaus${detail ? '.detail' : ''}.glb`
    const parts = build(detail)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb('dortmund-opernhaus', parts, { license: 'CC0-1.0' }))
    console.log(file, parts.reduce((n: number, p) => n + p.part.triangles, 0), 'triangles', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
