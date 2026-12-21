/**
 * Schelfkirche St. Nikolai, Schwerin: the baroque brick church of the Schelfstadt (1708-1713), a Greek cross whose
 * north, south and east arms end in half-octagons under steep copper hip roofs, with a square west tower of three
 * stages (portal stage, belfry, clock stage with pediments and an iron gallery), a copper bell hood and a tall dark
 * needle spire. Sandstone window frames, portals with cartouches and putti, rusticated brick pilasters, a stone cornice.
 * Low and detail model from one build(D).
 *
 * Frame: metres, x along the church axis (east, compass 98.7), y north (compass 8.7), z up; bearing 8.7 (the OSM
 * outline's long walls all run at 8.6 to 8.8 degrees). Origin at 11.417713, 53.632416, the area centroid of the OSM
 * outline way/580636867. y = 0 is the lowest map terrain under the footprint (the tower's north-west foot); the map's
 * terrain under the rest of the church lies 0.3 to 0.6 m higher, so the church floor and door sills sit at FL = 0.5.
 * Walls run down to 0. Elevation 0.
 *
 * Sources
 *   OSM way/580636867 (building=church, the outline with its pilaster jogs) and its building:parts way/210219800 to
 *   210219807: the plan of the cross, the three half-octagon ends (regular: 5.7 m from the arm's axis to every face,
 *   4.72 m faces), the tower's base. OSM's part heights (18, 24, 45 m) are rough and not used; parts 802/803 draw the
 *   upper tower stages about 1.5 m narrower than the surface model and the photos show, so they are widened here.
 *   Published (Sven Dattke, "Höhenbestimmung Kirche St. Nikolai (Schelfkirche) Schwerin", 2016, tachymeter survey,
 *   CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:H%C3%B6henbestimmung_Kirche_St._Nikolai_(Schelfkirche)_Schwerin.pdf),
 *   heights above the nave floor: tip of the finial rod 55.2, centre of the knob 52.2, top of the tower gallery's
 *   balustrade 22.9, nave ridge 20.9, eaves 13.2. All used as published, plus FL.
 *   Published: outer length 33.00 m and width 27.80 m (dimensions written on D. Zander's plan, 1981); OSM gives 33.1 x 28.3.
 *   © GeoBasis-DE/M-V: DOM1 1 m surface model and DGM1 bare earth (WCS dom_wcs / dgm_wcs), 20 cm orthophoto (WMS
 *   adv_dop), https://www.geodaten-mv.de, read in this frame with the grid turned 2.88 degrees (UTM grid north is west of
 *   true north here, so the grid bearing is 11.58): nave floor = bare earth (46.0 m a.s.l.); ridges 20.7 above it on both
 *   arms, crossing at x 1.4; eaves about 13.5; the tower's base stage about 13.5; its clock stage's cornice and
 *   pediments about 31.7 over a 9-10 m square (so the stages are wider than OSM's parts); the spire blurs to 46.5.
 *   Tower stages: base stage to the church's cornice (p13, where both line up); belfry to the gallery floor 21.8 (the
 *   survey's balustrade top 22.9 less the 1.1 m railing); clock stage to its cornice at 28.6 (between p13, which gives
 *   about 30, and the far views p7 and p12, which give about 27.5), pediments 1.1 m high; the bell hood to its neck at
 *   34.9 and the spire's skirt at 35.2, set so that skirt-to-knob and gallery-to-eaves keep p12's ratios to the hood
 *   (2.5 and about 0.9); clock centres at 25.4. All above the nave floor.
 *
 * Photos, Wikimedia Commons (all evidence licences):
 *   p1  1713 Kirchturm Schelfkirche.jpg, Bärwinkel,Klaus, CC BY-SA 4.0 (tower from the west, close)
 *   p3  Schelfkirche Schwerin.jpg, Niteshift, CC BY 2.5 (north arm and tower)
 *   p4  Schwerin Schelfkirche 2011-11-13 039.JPG, Niteshift, CC BY-SA 3.0 (east arm and north arm from the north-east)
 *   p5  Schwerin Schelfkirche 2011-11-13 048.JPG, Niteshift, CC BY-SA 3.0 (from the south-west, sunlit)
 *   p6  Schwerin Schelfkirche 2011-11-13 049.JPG, Niteshift, CC BY-SA 3.0
 *   p7  Schwerin Schelfkirche Blick vom Dom 2014-05-10 27.JPG, Niteshift, CC BY-SA 3.0 (tower from the Dom, 400 m)
 *   p9  Schwerin – Ev. Lutherische Schelfkirche St. Nikolai - panoramio.jpg, giggel, CC BY 3.0
 *   p10 Schwerin, Blick über den Pfaffenteich zur Schelfkirche.jpg, Dguendel, CC BY 4.0 (2023)
 *   p12 13-12-07-schwerin-by-RalfR-67.jpg, Ralf Roletschek, CC BY 3.0 (tower across the Pfaffenteich)
 *   p13 Schelfkirche St. Nikolai Schwerin retouched.jpg, Niteshift, CC BY 2.5 (tower and north side from the north-west)
 *   p2  Schelfkirche Schwerin 2.jpg, Niteshift, CC BY 2.5 (the west portal's cartouche with putti, close)
 *   Schelfkirche Grundriss.png, Friedrich Schlie 1899, public domain (plan)
 * Look-only ("Copyrighted free use" on Commons, not one of the evidence licences): Dieter Zander's plan
 * (Grundriss Schelfkirche Schwerin.jpg, 1981) and section (1. Schelfkirche.jpg, 1983), which agree with OSM's plan and
 * the photos; the model takes nothing from them that the sources above do not give.
 *
 * Estimated: window sizes and levels from p4/p5 (sills 2.8, heads 11.0 above the floor); pilaster widths from OSM's
 * jogs; the portals' and cartouches' sizes from p1, p2, p5; the bell hood's profile and lucarnes from p7, p12, p13;
 * the spire's flare. The east face of the belfry and the north and east sides of the clock stage are only seen at a
 * distance. Invented: nothing beyond the simplification.
 * Colours: brick 0xaa6a50 (p4, p5 sunlit, pulled to palette lightness; lighter and more orange than the Dom's); sandstone
 * 0xdccfb3; roofs and hood pale copper patina 0x96c6b0 (p5); spire, doors and louvres dark weathered copper 0x5f5349;
 * knob, cock and clock numerals gold. Night: the windows; no floodlighting in any evidence photo.
 */
import { ShapeUtils, Vector2 } from 'three'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'schwerin-schelfkirche'
export type XY = [number, number]
export type Face = { x: number; y: number; nx: number; ny: number }
export type Cut = { p: XY[]; d: number; m?: Part; side?: Part; open?: boolean; in?: Cut[] }

// ------------------------------------------------------------------ geometry kit (shared with schwerin-paulskirche)
/** A point on face f: u along it (to the right seen from outside), z up, d out of it. */
export const at = (f: Face, u: number, z: number, d = 0): V3 => [f.x - f.ny * u + f.nx * d, f.y + f.nx * u + f.ny * d, z]
export const faceAt = (x: number, y: number, a: number): Face => ({ x, y, nx: Math.round(Math.cos(a) * 1e9) / 1e9, ny: Math.round(Math.sin(a) * 1e9) / 1e9 })
export const E_ = 0, N_ = Math.PI / 2, W_ = Math.PI, S_ = -Math.PI / 2
export const poly = (p: Part, pts: V3[]) => { for (let i = 1; i + 1 < pts.length; i++) p.tri(pts[0], pts[i], pts[i + 1]) }
export const rect = (u0: number, u1: number, z0: number, z1: number): XY[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
export const disc = (u: number, z: number, r: number, n: number, a0 = 0.5): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * (i + a0)) / n; return [u + r * Math.cos(a), z + r * Math.sin(a)] })
/** A round-headed opening: jambs from z0, a true semicircle on top reaching zt; n segments in the half circle. */
export function rwin(c: number, hw: number, z0: number, zt: number, n: number): XY[] {
  const zs = zt - hw, out: XY[] = [[c - hw, z0], [c + hw, z0]]
  for (let i = 0; i <= n; i++) { const a = (Math.PI * i) / n; out.push([c + hw * Math.cos(a), zs + hw * Math.sin(a)]) }
  return out
}
/** A segmental head: jambs from z0 to zs, an arc rising `rise` over the span. */
export function swin(c: number, hw: number, z0: number, zs: number, rise: number, n: number): XY[] {
  const R = (hw * hw + rise * rise) / (2 * rise), a0 = Math.asin(hw / R), out: XY[] = [[c - hw, z0], [c + hw, z0]]
  for (let i = 0; i <= n; i++) { const a = a0 - (2 * a0 * i) / n; out.push([c + R * Math.sin(a), zs + rise - R + R * Math.cos(a)]) }
  return out
}
/** A two-centred pointed arch on its jambs from z0, springing at zs, apex zt; n segments a side. */
export function arch(c: number, hw: number, z0: number, zs: number, zt: number, n: number): XY[] {
  const r = zt - zs, R = (hw * hw + r * r) / (2 * hw), top = Math.atan2(r, R - hw), right: XY[] = []
  for (let i = 0; i < n; i++) { const a = (top * i) / n; right.push([hw - R + R * Math.cos(a), zs + R * Math.sin(a)]) }
  return [[c - hw, z0], [c + hw, z0], ...right.map(([x, z]: XY): XY => [c + x, z]), [c, zt], ...right.reverse().map(([x, z]: XY): XY => [c - x, z])]
}
export function plane(m: Part, f: Face, p: XY[], d: number, holes: XY[][] = [], back = false) {
  const v = (q: XY[]) => q.map(([u, z]: XY) => new Vector2(u, z)), all = [p, ...holes].flat()
  for (const t of ShapeUtils.triangulateShape(v(p), holes.map(v))) {
    const [a, b, c] = t.map((i: number) => all[i]) as [XY, XY, XY]
    const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if (Math.abs(s) < 1e-7) continue
    const q = s > 0 !== back ? [a, b, c] : [a, c, b]
    m.tri(at(f, q[0][0], q[0][1], d), at(f, q[1][0], q[1][1], d), at(f, q[2][0], q[2][1], d))
  }
}
export function rim(m: Part, f: Face, p: XY[], d0: number, d1: number, inner = false, skip: (a: XY, b: XY) => boolean = () => false) {
  const ccw = p.reduce((s: number, a: XY, i: number) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length]
    if (skip(a, b)) continue
    const q: V3[] = [at(f, a[0], a[1], d0), at(f, b[0], b[1], d0), at(f, b[0], b[1], d1), at(f, a[0], a[1], d1)]
    poly(m, inner !== !ccw ? q.reverse() : q)
  }
}
/** A face with its niches, recursively. */
export function relief(m: Part, f: Face, p: XY[], d: number, cuts: Cut[]) {
  plane(m, f, p, d, cuts.map((c: Cut) => c.p))
  for (const c of cuts) {
    rim(c.side ?? m, f, c.p, c.d, d, true)
    if (!c.open) relief(c.m ?? m, f, c.p, c.d, c.in ?? [])
  }
}
/** A section (d, z) swept along face f from u0 to u1, with end caps unless `ends` names them (l, r). */
export function ext(m: Part, f: Face, sec: XY[], u0: number, u1: number, skip: number[] = [], ends = '') {
  sec.forEach((a: XY, i: number) => {
    const b = sec[(i + 1) % sec.length]
    if (!skip.includes(i)) m.quad(at(f, u0, a[1], a[0]), at(f, u1, a[1], a[0]), at(f, u1, b[1], b[0]), at(f, u0, b[1], b[0]))
  })
  if (!ends.includes('l')) poly(m, sec.map((q: XY) => at(f, u0, q[1], q[0])))
  if (!ends.includes('r')) poly(m, [...sec].reverse().map((q: XY) => at(f, u1, q[1], q[0])))
}
/** A box standing on a face, without its back; `skip` any of b r t l. */
export function box(m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  ext(m, f, [[d0, z0], [d1, z0], [d1, z1], [d0, z1]], u0, u1, [3, ...(skip.includes('b') ? [0] : []), ...(skip.includes('t') ? [2] : [])], skip)
}
export function bar(m: Part, f: Face, a: XY, b: XY, w: number, d0: number, d1: number, ends = false) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
  const p: XY[] = [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]]
  plane(m, f, p, d1)
  rim(m, f, p, d0, d1, false, (s: XY, t: XY) => !ends && ((s === p[1] && t === p[2]) || (s === p[3] && t === p[0])))
}
export const ring = (cx: number, cy: number, r: number, n: number, a0: number, z: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => [cx + r * Math.cos(a0 + (2 * Math.PI * i) / n), cy + r * Math.sin(a0 + (2 * Math.PI * i) / n), z])
export const cone = (m: Part, base: V3[], tip: V3) => base.forEach((a: V3, i: number) => m.tri(a, base[(i + 1) % base.length], tip))
/** A closed upright box turned by `a` (radians), centred on cx, cy. */
export function post(m: Part, cx: number, cy: number, hx: number, hy: number, z0: number, z1: number, a = 0, caps = 'tb') {
  const c = Math.cos(a), s = Math.sin(a), r = (z: number): V3[] => ([[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]] as XY[]).map(([x, y]: XY): V3 => [cx + x * c - y * s, cy + x * s + y * c, z])
  m.loft([r(z0), r(z1)])
  if (caps.includes('t')) m.cap(r(z1), true)
  if (caps.includes('b')) m.cap(r(z0), false)
}
/** A solid of revolution: profile [r, z] from bottom to top, n sides, a0 the first corner's angle. Caps where r > 0. */
export function lathe(m: Part, cx: number, cy: number, prof: XY[], n: number, a0 = 0, caps = 'tb') {
  const rings = prof.map(([r, z]: XY) => ring(cx, cy, Math.max(r, 1e-4), n, a0, z))
  for (let k = 0; k + 1 < rings.length; k++) {
    const A = rings[k], B = rings[k + 1]
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      if (prof[k][0] < 1e-3) m.tri(A[i], B[j], B[i])
      else if (prof[k + 1][0] < 1e-3) m.tri(A[i], A[j], B[i])
      else m.quad(A[i], A[j], B[j], B[i])
    }
  }
  if (caps.includes('t') && prof[prof.length - 1][0] > 1e-3) m.cap(rings[rings.length - 1], true)
  if (caps.includes('b') && prof[0][0] > 1e-3) m.cap(rings[0], false)
}
/** The face along the edge a -> b of a counter-clockwise plan ring, its u from 0 at a to the edge's length at b. */
export function edgeFace(a: XY, b: XY): Face & { len: number } {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
  return { x: a[0], y: a[1], nx: dy / l, ny: -dx / l, len: l }
}
/** A polygon turned so that its front faces the point t. */
export function facing(m: Part, q: V3[], t: V3) {
  const u = [q[1][0] - q[0][0], q[1][1] - q[0][1], q[1][2] - q[0][2]], v = [q[2][0] - q[0][0], q[2][1] - q[0][1], q[2][2] - q[0][2]]
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const c = q.reduce((a: number[], p: V3) => [a[0] + p[0] / q.length, a[1] + p[1] / q.length, a[2] + p[2] / q.length], [0, 0, 0])
  const s = n[0] * (t[0] - c[0]) + n[1] * (t[1] - c[1]) + n[2] * (t[2] - c[2])
  poly(m, s >= 0 ? q : [...q].reverse())
}
/** The ring (ccw) moved outward by d, mitred at every corner. */
export function offsetRing(ring0: XY[], d: number): XY[] {
  const n = ring0.length
  return ring0.map((b: XY, i: number): XY => {
    const a = ring0[(i + n - 1) % n], c = ring0[(i + 1) % n]
    const f1 = edgeFace(a, b), f2 = edgeFace(b, c), k = d / (1 + f1.nx * f2.nx + f1.ny * f2.ny)
    return [b[0] + (f1.nx + f2.nx) * k, b[1] + (f1.ny + f2.ny) * k]
  })
}
/** A profile [d, z] swept round a ccw ring (mitred): the faces between successive profile points. */
export function sweepRing(m: Part, ring0: XY[], prof: XY[], open: (i: number) => boolean = () => false) {
  const rings = prof.map(([d, z]: XY) => offsetRing(ring0, d).map(([x, y]: XY): V3 => [x, y, z]))
  const n = ring0.length
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
    if (open(i)) continue
    const j = (i + 1) % n, A = rings[k], B = rings[k + 1]
    const q: V3[] = [A[i], A[j], B[j], B[i]]
    // outward of edge i, and up or down by the profile's step
    const f = edgeFace(ring0[i], ring0[j]), dd = prof[k + 1][0] - prof[k][0], dz = prof[k + 1][1] - prof[k][1]
    const c = q.reduce((s: number[], p: V3) => [s[0] + p[0] / 4, s[1] + p[1] / 4, s[2] + p[2] / 4], [0, 0, 0])
    const nz = -dd, nh = dz // the section's outward normal (in d, z): (dz, -dd)
    facing(m, q, [c[0] + f.nx * nh * 10, c[1] + f.ny * nh * 10, c[2] + nz * 10])
  }
}
/**
 * A pilaster standing on a corner of a plan ring (or a single face when wA or wB is 0): its footprint runs wA back
 * along the edge before the corner and wB along the edge after it, p proud. levels: [z, extra proudness] from bottom
 * to top; successive levels with different proudness make banded rustication. Walls only; caps on request.
 */
export function pier(m: Part, a: XY, b: XY, c: XY, wA: number, wB: number, p: number, levels: XY[], caps = '') {
  const f1 = edgeFace(a, b), f2 = edgeFace(b, c)
  const ua: XY = [(a[0] - b[0]) / f1.len, (a[1] - b[1]) / f1.len], uc: XY = [(c[0] - b[0]) / f2.len, (c[1] - b[1]) / f2.len]
  const foot = (q: number): XY[] => {
    const k = q / (1 + f1.nx * f2.nx + f1.ny * f2.ny)
    const A0: XY = [b[0] + ua[0] * wA, b[1] + ua[1] * wA], C0: XY = [b[0] + uc[0] * wB, b[1] + uc[1] * wB]
    return [A0, [A0[0] + f1.nx * q, A0[1] + f1.ny * q], [b[0] + (f1.nx + f2.nx) * k, b[1] + (f1.ny + f2.ny) * k], [C0[0] + f2.nx * q, C0[1] + f2.ny * q], C0]
  }
  const ctr = foot(p / 2)[2]
  let prev = foot(p + levels[0][1]).map(([x, y]: XY): V3 => [x, y, levels[0][0]])
  if (caps.includes('b')) facing(m, [prev[0], prev[1], prev[2], prev[3], prev[4]], [ctr[0], ctr[1], levels[0][0] - 10])
  for (let k = 1; k < levels.length; k++) {
    const r = foot(p + levels[k][1]).map(([x, y]: XY): V3 => [x, y, levels[k][0]])
    for (let i = 0; i < 4; i++) {
      const q: V3[] = [prev[i], prev[i + 1], r[i + 1], r[i]], g = i === 0 ? f1 : i === 3 ? f2 : i === 1 ? f1 : f2
      const side: XY = i === 0 ? ua : i === 3 ? uc : [g.nx, g.ny]
      const flat = Math.abs(levels[k][0] - levels[k - 1][0]) < 1e-6
      const up = levels[k][1] < levels[k - 1][1] ? 1 : -1
      const cq = q.reduce((s: number[], p: V3) => [s[0] + p[0] / 4, s[1] + p[1] / 4, s[2] + p[2] / 4], [0, 0, 0])
      if (flat && (i === 0 || i === 3)) continue // the step's ends lie in the wall
      if (Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]) < 1e-6 && Math.hypot(q[2][0] - q[3][0], q[2][1] - q[3][1]) < 1e-6) continue
      facing(m, q, flat ? [cq[0], cq[1], cq[2] + up * 10] : [cq[0] + side[0] * 10, cq[1] + side[1] * 10, cq[2]])
    }
    prev = r
  }
  if (caps.includes('t')) facing(m, prev, [ctr[0], ctr[1], levels[levels.length - 1][0] + 10])
}

// ------------------------------------------------------------------ levels and plan
const FL = 0.5 // church floor and door sills over y = 0
const EV = FL + 13.2, RG = FL + 20.9 // eaves (top of the stone cornice at the wall line) and ridges (survey)
const HW = 5.7, K = (RG - EV) / HW // arms' half width, roof pitch
const NSX = 1.4 // the north-south arm's axis
const ZB = FL + 21.6, ZG = FL + 22.3 // belfry: cornice bottom, gallery floor
const ZK = FL + 28.5, ZE = FL + 29.1, ZP = FL + 30.2 // clock stage: cornice bottom, top, pediment apex
const ZN = FL + 35.4, ZS = FL + 35.7, ZKN = FL + 52.2, ZTIP = FL + 55.2 // hood neck, spire skirt, knob, rod tip
const BH = 4.25, CH = 3.8 // half widths of the belfry and clock stage
const s = 2.36 // half a polygon face
/** The outline, counter-clockwise from above, from the tower's south-west corner (OSM, pilasters taken out). */
const PLAN: XY[] = [
  [-17.5, -4.4], [-8.9, -4.4], [-8.9, -HW], [-4.3, -HW], [-4.3, -8.35 - s], [NSX - s, -14.05], [NSX + s, -14.05], [7.1, -8.35 - s], [7.1, -HW],
  [12.26, -HW], [15.6, -s], [15.6, s], [12.26, HW], [7.1, HW], [7.1, 8.5 + s], [NSX + s, 14.2], [NSX - s, 14.2], [-4.3, 8.5 + s], [-4.3, HW],
  [-8.9, HW], [-8.9, 4.4], [-17.5, 4.4],
]
const TOWER_EDGES = [0, 20, 21], STUBS = [1, 19]

type Mats = { brick: Part; stone: Part; cu: Part; dark: Part; win: Part; gold: Part }

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), stone: new Part(), cu: new Part(), dark: new Part(), win: new Part(), gold: new Part() }
  const { brick, stone, cu, dark, win, gold } = M
  const P = 0.07

  // ---------------------------------------------------------------- openings
  /** A tall round-headed window in a sandstone frame: recessed glass, stone reveal, a proud frame with a keystone. */
  function window(f: Face, c: number, hw: number, z0: number, zt: number): Cut[] {
    const n = D ? 10 : 6, fw = 0.26
    const inner = rwin(c, hw, z0, zt, n), outer = rwin(c, hw + fw, z0 - 0.3, zt + fw, n)
    plane(stone, f, outer, P, [inner]); rim(stone, f, outer, 0, P); rim(stone, f, inner, 0, P, true)
    if (D) {
      box(stone, f, c - 0.22, c + 0.22, zt - 0.05, zt + fw + 0.25, 0, P + 0.12) // keystone
      box(stone, f, c - hw - fw - 0.1, c + hw + fw + 0.1, z0 - 0.45, z0 - 0.3, 0, P + 0.1) // sill
      for (const k of [1, 2, 3]) bar(dark, f, [c - hw, z0 + ((zt - hw - z0) * k) / 4], [c + hw, z0 + ((zt - hw - z0) * k) / 4], 0.09, -0.42, -0.3, true)
      bar(dark, f, [c, z0], [c, zt - 0.05], 0.09, -0.42, -0.3, true)
    }
    return [{ p: inner, d: D ? -0.45 : -0.3, m: win, side: stone }]
  }
  /** A portal: door leaves in a stone surround, a segmental hood, a cartouche (with putti in the detail model). */
  function portal(f: Face, c: number, z0: number, hw = 1.05, zs = 3.4, room = 1.3): Cut[] {
    const hh = Math.min(hw + 0.75, room), po = Math.min(1.25, room - 0.6)
    const n = D ? 8 : 4, rise = 0.45, door = swin(c, hw, z0, zs, rise, n), sur = swin(c, hw + 0.38, z0, zs + 0.05, rise + 0.12, n)
    plane(stone, f, sur, P + 0.05, [door]); rim(stone, f, sur, 0, P + 0.05); rim(stone, f, door, 0, P + 0.05, true)
    // the segmental hood (a cornice bent over the door) and its brackets
    const hz = zs + rise + 0.5
    const hood = swin(c, hh, hz, hz + 0.05, 0.55, n), hood2 = swin(c, hh, hz + 0.35, hz + 0.4, 0.6, n)
    const band: XY[] = [...hood.slice(2), ...[...hood2.slice(2)].reverse()]
    plane(stone, f, band, 0.38); rim(stone, f, band, 0, 0.38)
    if (D) for (const k of [-1, 1]) { box(stone, f, c + k * (hw + 0.22) - 0.12, c + k * (hw + 0.22) + 0.12, zs - 0.8, hz, P + 0.05, 0.36) }
    {
      // the cartouche: an oval shield with a crown of foliage, on the hood (p2)
      const cz = hz + 0.4 + 0.6 + 0.9
      if (D) {
        plane(stone, f, disc(c, cz, 0.75, 12), 0.35); rim(stone, f, disc(c, cz, 0.75, 12), 0, 0.35)
        box(stone, f, c - 0.45, c + 0.45, cz - 1.25, cz - 0.6, 0, 0.45)
        for (const k of [-1, 1]) {
          // a reclining putto either side: body, head, wing as bold masses
          const u = c + k * po
          box(stone, f, u - 0.55, u + 0.55, hz + 0.85, hz + 1.3, 0, 0.45)
          box(stone, f, u + k * 0.25 - 0.22, u + k * 0.25 + 0.22, hz + 1.3, hz + 1.75, 0.05, 0.5)
          box(stone, f, u - k * 0.35 - 0.2, u - k * 0.35 + 0.2, hz + 1.3, hz + 1.9, 0.05, 0.3)
        }
        box(stone, f, c - 0.5, c + 0.5, cz + 0.65, cz + 1.05, 0, 0.4) // the foliage crown
      } else {
        const sh: XY[] = [[c - po - 0.45, hz + 0.85], [c + po + 0.45, hz + 0.85], [c + po + 0.35, hz + 1.3], [c + 0.75, hz + 1.5], [c + 0.7, cz + 0.9], [c, cz + 1.1], [c - 0.7, cz + 0.9], [c - 0.75, hz + 1.5], [c - po - 0.35, hz + 1.3]]
        plane(stone, f, sh, 0.4); rim(stone, f, sh, 0, 0.4)
      }
    }
    return [{ p: door, d: -0.35, m: dark, side: stone }]
  }

  // ---------------------------------------------------------------- the walls, round the plan
  const nP = PLAN.length
  const conv = (i: number) => { const a = PLAN[(i + nP - 1) % nP], b = PLAN[i], c = PLAN[(i + 1) % nP]; return (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) > 0 }
  // pilasters at every corner of the church (not the tower's own corners nor where the stubs meet it)
  const PW = 1.0, PP = 0.55
  const hasPier = (i: number) => ![0, 1, 20, 21].includes(i)
  const ZPT = EV - 0.6 // pilaster tops, inside the cornice
  const bands = (z0: number, z1: number, p: number): XY[] => {
    if (!D) return [[z0, 0], [z1, 0]]
    const out: XY[] = [[z0, 0.06], [FL + 1.3, 0.06], [FL + 1.3, 0]]
    for (let z = FL + 1.3 + 0.55; z < z1 - 0.9; z += 0.55) out.push([z - 0.1, 0], [z - 0.1, -p], [z, -p], [z, 0])
    out.push([z1, 0])
    return out
  }
  for (let i = 0; i < nP; i++) if (hasPier(i)) {
    const a = PLAN[(i + nP - 1) % nP], b = PLAN[i], c = PLAN[(i + 1) % nP]
    pier(brick, a, b, c, PW, PW, PP, bands(0, ZPT, 0.05))
    pier(stone, a, b, c, PW + 0.08, PW + 0.08, PP + 0.08, D ? [[ZPT - 1.05, 0], [ZPT - 0.75, 0], [ZPT - 0.75, 0.06], [ZPT - 0.55, 0.06]] : [[ZPT - 1.05, 0], [ZPT - 0.55, 0]], 'tb') // capital
  }
  for (let i = 0; i < nP; i++) {
    const a = PLAN[i], b = PLAN[(i + 1) % nP], f = edgeFace(a, b), L = f.len
    const u0 = hasPier(i) ? PW : 0, u1 = hasPier((i + 1) % nP) ? L - PW : L
    const mid = (u0 + u1) / 2, clear = u1 - u0
    const cuts: Cut[] = []
    if (TOWER_EDGES.includes(i)) continue
    if (STUBS.includes(i)) { relief(brick, f, rect(0, L, 0, EV - 0.9), 0, []); continue }
    if (i === 5 || i === 15) { // the tip faces of the north and south arms: portal, cartouche, window over it
      cuts.push(...portal(f, mid, FL + 0.1))
      cuts.push(...window(f, mid, 0.95, FL + 7.3, FL + 10.8))
    } else cuts.push(...window(f, mid, Math.min(0.85, clear / 2 - 0.4), FL + 2.8, FL + 10.8))
    relief(brick, f, rect(0, L, 0, EV - 0.9), 0, cuts)
    // the plinth and its stone cap, between the pilasters
    {
      const segs: [number, number][] = i === 5 || i === 15 ? [[u0, mid - 1.5], [mid + 1.5, u1]] : [[u0, u1]]
      for (const [p0, p1] of segs) { const e = (p0 === u0 && hasPier(i) ? 'l' : '') + (p1 === u1 && hasPier((i + 1) % nP) ? 'r' : ''); box(brick, f, p0, p1, 0, FL + 1.1, 0, 0.12, 'b' + e); box(stone, f, p0, p1, FL + 1.1, FL + 1.3, 0, 0.16, e) }
    }
  }

  // ---------------------------------------------------------------- the cornice, round the whole plan (tower included)
  // architrave band, brick frieze, stone cornice; its top reaches the roof
  sweepRing(stone, PLAN, [[-0.05, EV - 2.0], [0.12, EV - 2.0], [0.12, EV - 1.55], [-0.05, EV - 1.55]])
  sweepRing(stone, PLAN, [[-0.05, EV - 1.0], [0.22, EV - 1.0], [0.22, EV - 0.82], [0.7, EV - 0.5], [0.7, EV - 0.32], [-0.25, EV - 0.32]])
  if (D) {
    // consoles under the cornice: pairs over the pilasters, one over each window
    for (let i = 0; i < nP; i++) {
      if (STUBS.includes(i)) continue
      const a = PLAN[i], b = PLAN[(i + 1) % nP], f = edgeFace(a, b), L = f.len, us: number[] = []
      if (hasPier(i)) us.push(PW * 0.3, PW * 0.75); if (hasPier((i + 1) % nP)) us.push(L - PW * 0.75, L - PW * 0.3)
      us.push(L / 2)
      if (TOWER_EDGES.includes(i)) for (let u = 0.6; u < L - 0.3; u += 1.15) us.push(u)
      for (const u of us) ext(stone, f, [[-0.02, EV - 1.55], [0.3, EV - 1.4], [0.42, EV - 1.0], [-0.02, EV - 1.0]], u - 0.12, u + 0.12, [3])
    }
  }

  // ---------------------------------------------------------------- roofs: two crossing gabled roofs with half-octagon hips
  {
    const R = RG
    const fac = (q: V3[]) => { const c = q.reduce((s: number[], p: V3) => [s[0] + p[0] / q.length, s[1] + p[1] / q.length, s[2] + p[2] / q.length], [0, 0, 0]); facing(cu, q, [c[0], c[1], c[2] + 50]) }
    const X0 = NSX, nC: V3 = [NSX, 0, R]
    // north arm (ridge along y at x = NSX), apex at y 8.5; south arm apex at y -8.35; east arm apex at x 9.9
    for (const [sy, ap] of [[1, 8.5], [-1, -8.35]] as [number, number][]) {
      const tip = sy > 0 ? 14.2 : -14.05, sc = ap + sy * s, A: V3 = [X0, ap, R]
      fac([[-4.3, sy * HW, EV], [-4.3, sc, EV], A, nC])
      fac([[7.1, sy * HW, EV], [7.1, sc, EV], A, nC])
      fac([[-4.3, sc, EV], [X0 - s, tip, EV], A]); fac([[X0 - s, tip, EV], [X0 + s, tip, EV], A]); fac([[X0 + s, tip, EV], [7.1, sc, EV], A])
    }
    {
      const A: V3 = [9.9, 0, R]
      for (const sy of [-1, 1]) fac([[7.1, sy * HW, EV], [12.26, sy * HW, EV], A, nC])
      fac([[12.26, -HW, EV], [15.6, -s, EV], A]); fac([[15.6, -s, EV], [15.6, s, EV], A]); fac([[15.6, s, EV], [12.26, HW, EV], A])
    }
    for (const sy of [-1, 1]) fac([[-8.9, sy * HW, EV], [-4.3, sy * HW, EV], nC, [-8.9, 0, R]])
    // the eaves' kick: a flatter copper strip from the wall line out over the cornice, mitred round the church
    const OV = 0.7, DROP = 0.32
    const out = offsetRing(PLAN, OV)
    for (let i = 0; i < nP; i++) {
      if (TOWER_EDGES.includes(i) || STUBS.includes(i)) continue
      const j = (i + 1) % nP
      let oa: XY = out[i], ob: XY = out[j]
      // square ends where the strip meets a stub (the gable against the tower)
      if (STUBS.includes((i + nP - 1) % nP)) oa = [PLAN[i][0], out[i][1]]
      if (STUBS.includes(j)) ob = [PLAN[j][0], out[j][1]]
      const q: V3[] = [[PLAN[i][0], PLAN[i][1], EV], [PLAN[j][0], PLAN[j][1], EV], [ob[0], ob[1], EV - DROP], [oa[0], oa[1], EV - DROP]]
      fac(q)
      for (const [p, o, q2] of [[PLAN[i], oa, STUBS.includes((i + nP - 1) % nP)], [PLAN[j], ob, STUBS.includes(j)]] as [XY, XY, boolean][]) if (q2) facing(cu, [[p[0], p[1], EV], [o[0], o[1], EV - DROP], [p[0], p[1], EV - DROP]], [p[0] - 10, p[1], EV])
    }
    // the gable stubs against the tower, above the cornice, outside the belfry
    for (const sy of [-1, 1]) {
      const g: V3[] = [[-8.9, sy * HW, EV - 0.32], [-8.9, sy * BH, EV - 0.32], [-8.9, sy * BH, EV + (HW - BH) * K], [-8.9, sy * HW, EV]]
      facing(brick, g, [-20, sy * 5, EV])
    }
  }

  // ---------------------------------------------------------------- tower: base stage
  {
    const fw = edgeFace(PLAN[21], PLAN[0]), fs = edgeFace(PLAN[0], PLAN[1]), fn = edgeFace(PLAN[20], PLAN[21])
    // west face: pilasters flanking the portal bay; the portal, the cartouche, the window over it
    const wc = fw.len / 2
    const cw: Cut[] = [...portal(fw, wc, FL - 0.1, 1.05, 3.6, 2.0), ...window(fw, wc, 1.0, FL + 7.6, FL + 10.8)]
    relief(brick, fw, rect(0, fw.len, 0, EV - 0.9), 0, cw)
    for (const [u0, u1] of [[0.75, 2.35], [fw.len - 2.35, fw.len - 0.75]] as [number, number][]) {
      const A: XY = [fw.x - fw.ny * u0, fw.y + fw.nx * u0], B: XY = [fw.x - fw.ny * u1, fw.y + fw.nx * u1]
      // a single-face pier: a corner-less pilaster from A to B (b = A, c = B, wA = 0)
      const pa: XY = [A[0] - fw.ny * -1, A[1] + fw.nx * -1]
      pier(brick, pa, A, B, 0, u1 - u0, 0.6, bands(0, ZPT, 0.05))
      if (D) pier(stone, [pa[0] - fw.ny * 0.08, pa[1] + fw.nx * 0.08], [A[0] + fw.ny * 0.08, A[1] - fw.nx * 0.08], [B[0] - fw.ny * 0.08, B[1] + fw.nx * 0.08], 0, u1 - u0 + 0.16, 0.68, [[ZPT - 1.05, 0], [ZPT - 0.75, 0], [ZPT - 0.75, 0.06], [ZPT - 0.55, 0.06]], 'tb')
    }
    // north and south faces: two pilasters each, a tall window between them
    for (const f of [fs, fn]) {
      const xs = f === fs ? [[0.4, 2.0], [6.4, 7.9]] : [[0.7, 2.2], [6.6, 8.2]]
      relief(brick, f, rect(0, f.len, 0, EV - 0.9), 0, window(f, (xs[0][1] + xs[1][0]) / 2, 1.0, FL + 2.8, FL + 10.8))
      for (const [u0, u1] of xs) {
        const A: XY = [f.x - f.ny * u0, f.y + f.nx * u0], B: XY = [f.x - f.ny * u1, f.y + f.nx * u1]
        pier(brick, [A[0] - f.ny * -1, A[1] + f.nx * -1], A, B, 0, u1 - u0, 0.5, bands(0, ZPT, 0.05))
        if (D) pier(stone, [A[0] + f.ny * 1.08, A[1] - f.nx * 1.08], [A[0] + f.ny * 0.08, A[1] - f.nx * 0.08], [B[0] - f.ny * 0.08, B[1] + f.nx * 0.08], 0, u1 - u0 + 0.16, 0.58, [[ZPT - 1.05, 0], [ZPT - 0.75, 0], [ZPT - 0.75, 0.06], [ZPT - 0.55, 0.06]], 'tb')
      }
    }
  }

  // ---------------------------------------------------------------- tower: belfry
  const BX0 = -17.4, BX1 = -8.9, BC = (BX0 + BX1) / 2
  {
    const pl: XY[] = [[BX0, -BH], [BX1, -BH], [BX1, BH], [BX0, BH]]
    for (let i = 0; i < 4; i++) {
      const f = edgeFace(pl[i], pl[(i + 1) % 4]), L = f.len, cuts: Cut[] = []
      if (i !== 1) {
        // the belfry opening: round-headed, stone-framed, louvred (p1)
        const c = L / 2, hw = 1.05, z0 = FL + 14.6, zt = FL + 20.0, n = D ? 10 : 6
        const inner = rwin(c, hw, z0, zt, n), outer = rwin(c, hw + 0.25, z0 - 0.2, zt + 0.25, n)
        plane(stone, f, outer, P, [inner]); rim(stone, f, outer, 0, P); rim(stone, f, inner, 0, P, true)
        cuts.push({ p: inner, d: -0.5, m: dark, side: stone })
        if (D) for (let z = z0 + 0.35; z < zt - hw * 0.5; z += 0.42) bar(stone, f, [c - hw, z], [c + hw, z], 0.1, -0.48, -0.3, true)
        if (D) box(stone, f, c - 0.2, c + 0.2, zt - 0.05, zt + 0.45, 0, P + 0.12)
      }
      relief(brick, f, rect(0, L, EV - 0.4, ZB), 0, cuts)
    }
    // corner pilasters, banded
    for (let i = 0; i < 4; i++) {
      const lv: XY[] = D ? (() => { const o: XY[] = [[EV - 0.4, 0]]; for (let z = EV + 0.5; z < ZB - 0.4; z += 0.55) o.push([z - 0.1, 0], [z - 0.1, -0.05], [z, -0.05], [z, 0]); o.push([ZB, 0]); return o })() : [[EV - 0.4, 0], [ZB, 0]]
      pier(brick, pl[(i + 3) % 4], pl[i], pl[(i + 1) % 4], 0.85, 0.85, 0.28, lv)
    }
    // the gallery's cornice
    sweepRing(stone, pl, [[-0.05, ZB - 0.3], [0.38, ZB - 0.3], [0.38, ZB], [0.55, ZB + 0.25], [0.55, ZG], [-(BH - CH) - 0.1, ZG]])
    if (D) for (let i = 0; i < 4; i++) {
      const f = edgeFace(pl[i], pl[(i + 1) % 4])
      for (let u = 0.5; u < f.len; u += 1.0) ext(stone, f, [[-0.02, ZB - 0.85], [0.4, ZB - 0.75], [0.5, ZB - 0.3], [-0.02, ZB - 0.3]], u - 0.1, u + 0.1, [3])
    }
  }

  // ---------------------------------------------------------------- tower: clock stage, gallery, pediments
  {
    const pl: XY[] = [[BC - CH, -CH], [BC + CH, -CH], [BC + CH, CH], [BC - CH, CH]]
    for (let i = 0; i < 4; i++) {
      const f = edgeFace(pl[i], pl[(i + 1) % 4]), L = f.len, c = L / 2, cz = FL + 25.9
      relief(brick, f, rect(0, L, ZG - 0.3, ZK), 0, [])
      // the clock: a pale dial, gold numerals and hands
      const dial = disc(c, cz, 1.0, D ? 20 : 12)
      plane(stone, f, dial, 0.1); rim(stone, f, dial, 0, 0.1)
      if (D) {
        for (let h = 0; h < 12; h++) { const a = (h * Math.PI) / 6, u = c + 0.82 * Math.cos(a), z = cz + 0.82 * Math.sin(a); box(gold, f, u - 0.07, u + 0.07, z - 0.1, z + 0.1, 0.1, 0.17) }
        bar(gold, f, [c, cz], [c + 0.45, cz + 0.3], 0.1, 0.1, 0.17, true); bar(gold, f, [c, cz], [c - 0.1, cz + 0.72], 0.08, 0.1, 0.16, true)
      } else { plane(gold, f, disc(c, cz, 0.25, 6), 0.17); rim(gold, f, disc(c, cz, 0.25, 6), 0.1, 0.17) }
      // the pediment's tympanum over the cornice, flush with the wall
      const pd: XY[] = [[-0.5, ZE - 0.35], [L + 0.5, ZE - 0.35], [c, ZP]]
      plane(brick, f, pd, 0.5)
      if (D) { plane(stone, f, disc(c, ZE + 0.45, 0.3, 8), 0.57); rim(stone, f, disc(c, ZE + 0.45, 0.3, 8), 0.5, 0.57) }
    }
    // paired pilasters at the corners, their capitals
    for (let i = 0; i < 4; i++) {
      const a = pl[(i + 3) % 4], b = pl[i], c = pl[(i + 1) % 4]
      pier(brick, a, b, c, 1.1, 1.1, 0.25, [[ZG - 0.3, 0], [ZK, 0]])
      pier(stone, a, b, c, 1.2, 1.2, 0.33, [[ZK - 0.75, 0], [ZK, 0.05]], 'tb')
      if (D) pier(brick, a, b, c, 0.5, 0.5, 0.31, [[ZG - 0.3, 0], [ZK - 0.75, 0]])
    }
    // the cornice and its copper covering, raking up into a pediment on each face
    sweepRing(stone, pl, [[-0.05, ZK - 0.2], [0.33, ZK - 0.2], [0.33, ZK], [0.5, ZK + 0.2], [0.5, ZE - 0.35]])
    // the copper hood's eaves: flared out over the cornice, drooping at the corners, raking up into the pediments (p7, p13)
    const O = CH + 0.85, OD = O - CH, ZC = ZE - 0.4
    const top8: V3[] = [[BC - O, -O, ZC], [BC, -O, ZP], [BC + O, -O, ZC], [BC + O, 0, ZP], [BC + O, O, ZC], [BC, O, ZP], [BC - O, O, ZC], [BC - O, 0, ZP]]
    cone(cu, top8, [BC, 0, ZP + 0.35])
    for (let i = 0; i < 4; i++) {
      const f = edgeFace(pl[i], pl[(i + 1) % 4]), L = f.len
      for (const [a, b] of [[[-OD, ZC], [L / 2, ZP]], [[L / 2, ZP], [L + OD, ZC]]] as [XY, XY][]) {
        const t = 0.3
        facing(cu, [at(f, a[0], a[1] - t, OD), at(f, b[0], b[1] - t, OD), at(f, b[0], b[1], OD), at(f, a[0], a[1], OD)], at(f, L / 2, ZE, 10))
        facing(cu, [at(f, a[0], a[1] - t, 0.5), at(f, b[0], b[1] - t, 0.5), at(f, b[0], b[1] - t, OD), at(f, a[0], a[1] - t, OD)], at(f, L / 2, ZE - 10, 0.6))
      }
    }
    // the iron gallery round the clock stage (detail): rail on posts on the belfry's cornice
    if (D) {
      const gp: XY[] = offsetRing([[BX0, -BH], [BX1, -BH], [BX1, BH], [BX0, BH]], 0.45)
      for (let i = 0; i < 4; i++) {
        const a = gp[i], b = gp[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 1.1)
        for (let k = 0; k <= n; k++) { const t = k / n; post(dark, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.04, 0.04, ZG, ZG + 1.0, 0, 't') }
        const ang = Math.atan2(b[1] - a[1], b[0] - a[0])
        for (const [z, h] of [[ZG + 0.95, 0.06], [ZG + 0.12, 0.05]] as XY[]) post(dark, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, L / 2 + 0.05, 0.04, z, z + h, ang, 'tb')
        // the lattice as a few diagonals
        for (let k = 0; k < n; k++) for (const sgn of [1, -1]) {
          const t0 = k / n, t1 = (k + 1) / n, z0 = sgn > 0 ? ZG + 0.17 : ZG + 0.95, z1 = sgn > 0 ? ZG + 0.95 : ZG + 0.17
          const p0: V3 = [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0, z0], p1: V3 = [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1, z1]
          const nx = -Math.sin(ang) * 0.025, ny = Math.cos(ang) * 0.025, w = 0.035
          const q: V3[] = [[p0[0] - nx, p0[1] - ny, p0[2] - w], [p1[0] - nx, p1[1] - ny, p1[2] - w], [p1[0] - nx, p1[1] - ny, p1[2] + w], [p0[0] - nx, p0[1] - ny, p0[2] + w]]
          dark.quad(q[0], q[1], q[2], q[3]); dark.quad(q[3], q[2], q[1], q[0])
        }
      }
    }
  }

  // ---------------------------------------------------------------- the bell hood, the spire, knob and cock
  {
    const n = D ? 24 : 16, H = ZN - ZE
    const bulb: XY[] = ([[3.95, 0.05], [4.2, 0.15], [4.3, 0.3], [4.15, 0.45], [3.7, 0.58], [3.0, 0.7], [2.35, 0.8], [1.95, 0.9], [1.75, 1.0]] as XY[]).map(([r, t]: XY): XY => [r, ZE + t * H])
    lathe(cu, BC, 0, bulb, n, Math.PI / n, '')
    if (D) {
      // vertical seams standing on the hood, and four lucarnes (p12, p13)
      for (let i = 0; i < 16; i++) {
        const a = (2 * Math.PI * i) / 16, ca = Math.cos(a), sa = Math.sin(a)
        const P3 = (r: number, z: number, t: number): V3 => [BC + r * ca - t * sa, r * sa + t * ca, z]
        for (let k = 1; k + 1 < bulb.length; k++) {
          const [r0, z0] = bulb[k], [r1, z1] = bulb[k + 1]
          for (const t of [-0.07, 0.07]) facing(cu, [P3(r0 - 0.02, z0, t), P3(r1 - 0.02, z1, t), P3(r1 + 0.07, z1, 0), P3(r0 + 0.07, z0, 0)], P3((r0 + r1) / 2 + 5, (z0 + z1) / 2, t * 50))
        }
      }
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2, f = faceAt(BC + 3.95 * Math.cos(a), 3.95 * Math.sin(a), a), z0 = ZE + 0.47 * H
        box(cu, f, -0.32, 0.32, z0, z0 + 0.7, -0.6, 0.45, '')
        box(dark, f, -0.2, 0.2, z0 + 0.1, z0 + 0.55, 0.45, 0.52)
        ext(cu, f, [[-0.6, z0 + 0.7], [0.55, z0 + 0.7], [-0.6, z0 + 1.1]], -0.4, 0.4)
      }
    }
    // the spire's skirt and flared octagonal needle, dark copper
    const sp: XY[] = [[1.75, ZN - 0.05], [2.75, ZS - 0.1], [2.8, ZS + 0.15], [2.25, ZS + 0.55], [1.72, ZS + 1.5], [1.38, ZS + 3.0], [1.16, ZS + 5.0], [0.1, ZKN - 0.35]]
    lathe(dark, BC, 0, sp, 8, Math.PI / 8, 'b')
    const kn: XY[] = [[0.1, ZKN - 0.4], [0.3, ZKN - 0.22], [0.36, ZKN], [0.3, ZKN + 0.22], [0.08, ZKN + 0.38]]
    lathe(gold, BC, 0, kn, D ? 10 : 6, 0, 'tb')
    post(dark, BC, 0, 0.05, 0.05, ZKN + 0.3, ZTIP - 0.95, 0, 't')
    // the weathercock, a flat gold plate on the rod (p1, p4)
    const fc = faceAt(BC, 0.035, N_)
    const cock: XY[] = D ? [[-0.4, ZTIP - 0.95], [0.25, ZTIP - 0.95], [0.45, ZTIP - 0.55], [0.3, ZTIP - 0.35], [0.4, ZTIP], [0.12, ZTIP - 0.15], [-0.2, ZTIP - 0.3], [-0.55, ZTIP - 0.25]] : [[-0.4, ZTIP - 0.95], [0.4, ZTIP - 0.95], [0.3, ZTIP], [-0.4, ZTIP - 0.3]]
    plane(gold, fc, cock, 0.03); plane(gold, fc, cock, -0.07, [], true); rim(gold, fc, cock, -0.07, 0.03)
  }

  return M
}

function save(file: string, m: Mats) {
  const spec: [Part, MaterialSpec][] = [
    [m.brick, finish('brick', 0xaa6a50)],
    [m.stone, finish('sandstone', 0xdccfb3)],
    [m.cu, finish('copper-patina', 0x96c6b0)],
    [m.dark, finish('copper-dark', 0x5f5349)],
    [m.win, PALETTE.window],
    [m.gold, finish('gold', 0xc9a54c, 0.5)],
  ]
  const bytes = writeGlb('Schelfkirche St. Nikolai', spec.filter(([p]: [Part, MaterialSpec]) => p.triangles).map(([part, material]: [Part, MaterialSpec]) => ({ part, material })))
  writeFileSync(join(import.meta.dir, '..', 'models', `${file}.glb`), bytes)
  console.log(file, spec.map(([p, sp]: [Part, MaterialSpec]) => `${sp.name} ${p.triangles}`).join(', '), 'total', spec.reduce((a: number, [p]: [Part, MaterialSpec]) => a + p.triangles, 0), `${(bytes.length / 1000).toFixed(0)} KB`)
}
if (import.meta.main) { save(ID, build(false)); save(`${ID}.detail`, build(true)) }
