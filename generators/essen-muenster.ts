/**
 * Essener Münster (Essen Minster), with its atrium and cloister.
 *
 * Frame: x runs 81.25 degrees from north (along the nave), y 351.25; heights are metres over 72.4 m a.s.l. St. Johann
 * Baptist (essen-st-johann-baptist.ts) is drawn in the same frame and meets the atrium's two wings at JOINT.
 *
 * SOURCES
 * - Plan: OpenStreetMap way 53212149 with its parts, atrium ways 53211850 and 53211835, cloister relation 533999 (ODbL).
 * - Heights and roof planes: DOM, DGM, LoD2 and DOP, Geobasis NRW, https://www.opengeodata.nrw.de/produkte/geobasis/,
 *   dl-de/zero-2-0.
 * - Photos, all https://commons.wikimedia.org/wiki/File:<title>:
 *   south side: Essen - Münster ex 11, 12, 13, 14, 15 ies.jpg (Frank Vincentz, CC BY-SA 3.0); Essener Münster neu.jpg
 *     (Abbatissa, CC BY-SA 3.0); NRW, Essen, Stadtkern - Essener Munster.jpg (Alexander Ostrovsky, CC BY-SA 3.0); Essen -
 *     Essener Dom (49383320323).jpg (Fred Romero, CC BY 2.0); Domschatzkammer, Essen.jpg (Wiki05, CC BY-SA 3.0; transept)
 *   westwork: Essen 2011 26 stitched-2.jpg (Gryffindor, public domain); Westwerk Essen von Westen 140908.JPG (Abbatissa,
 *     CC BY-SA 3.0); Essen - Essener Dom (49383786551).jpg (Fred Romero, CC BY 2.0)
 *   atrium: Essen 2011 22 stitched-2.jpg, Essen 2011 63.jpg (Gryffindor, public domain); 20190322 043 essen.jpg (Jean
 *     Housen, CC BY-SA 4.0); Essen - Münster ex 08 ies.jpg (Frank Vincentz, CC BY-SA 3.0)
 *   cloister: Essen Kreuzgang 2.jpg, 7.jpg (Andreas Praefcke, public domain); Essener Münster Kreuzgang im Mai.jpg
 *     (Feinbein, CC BY-SA 3.0); Essen - Münster - Kreuzgang 09 ies.jpg, Essen - Münster ex 01 ies.jpg (Frank Vincentz,
 *     CC BY-SA 3.0); Kreuzgang Essen Münster 2013.JPG (Palnatoke, CC BY-SA 3.0)
 *   choir: Luftaufnahme Innenstadt Essen Blickrichtung West 2014.jpg (Tuxyso, CC BY-SA 3.0); from inside Essener Dom
 *     Innenansicht 2022.jpg (Ringtonatus, CC BY-SA 4.0), Dom zu Essen, Inneres nach Nordosten.jpg (Hoger, CC BY 4.0)
 *   night: Essener Dom am Abend.jpg (Wiki05, CC0)
 *
 * MEASURED (OSM, DOM, LoD2): plan, eaves, ridges, the tent roofs' hip points, octagon and fleche heights.
 * READ FROM PHOTOS, to about 0.3 m: window heights, buttress offsets, every storey of the westwork, the atrium's four
 *   wide arches a side (the south side after the north), doorways and blind niches, the fleche's three open stages.
 * ESTIMATED: the choir windows' sills and heads (small in the aerial, seen from inside), the number of cloister bays, the
 *   colours. The nave's north windows repeat the south ones; the photos show them only in part.
 * PLAIN because no photo shows them: the transept's north and east walls, the choir's north and south walls, the outer
 *   walls of the atrium's north wing (but for its doorway, seen from inside) and of the cloister's east and west walks (these two stand against neighbours).
 * SET BACK: the transept's south and north walls and the cloister's outer walls stand 0.6 m inside OSM's line where
 *   neighbours that stay on the map share it. The low model shows the atrium's two
 *   doorways and arcades as shaded recesses; in the detail model one walks through.
 * LEFT OUT: a buttress OSM draws at the transept's south front (photos show none), the bell cage in the atrium, the red
 *   of its column shafts and the gilding of the crosses (six materials), banners, planting.
 */
import { ShapeUtils, Vector2 } from 'three'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { closeUp, roomFor } from './close-backs'
import { cross, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'essen-muenster'

// =====================================================================================================================
// CHURCH KIT (exported: the other Essen churches may use it; after the Dortmund kit). Everything is drawn on a Face: an upright plane through
// (x, y) with outward normal (nx, ny); u runs to the right as seen from outside, z up, d outwards.
// =====================================================================================================================
export type XY = [number, number]
export type Face = { x: number; y: number; nx: number; ny: number }
/** A niche cut into a face: outline `p`, floor at depth `d` (negative = inwards) in `m`, with further niches `in` it. */
export type Cut = { p: XY[]; d: number; m?: Part; side?: Part; open?: boolean; in?: Cut[] }
/** The parts a church is drawn with, and whether this is the detail model. */
export type Kit = { D: boolean; wall: Part; trace: Part; win: Part; dark: Part; roof: Part }

/** How deep the low model's windows sit in their wall; tracery stands LOWBAR before the glass. */
export const LOWIN = 0.35, LOWBAR = 0.16

export const at = (f: Face, u: number, z: number, d = 0): V3 => [f.x - f.ny * u + f.nx * d, f.y + f.nx * u + f.ny * d, z]
/** The face through (x, y) whose outward normal points `deg` degrees counter-clockwise from +x (0 east, 90 north). */
export function faceAt(x: number, y: number, deg: number): Face {
  const a = (deg * Math.PI) / 180, r = (v: number) => Math.round(v * 1e9) / 1e9
  return { x, y, nx: r(Math.cos(a)), ny: r(Math.sin(a)) }
}
/** The face along the edge a to b of a counter-clockwise plan ring; its u is 0 at the edge's middle. */
export function edgeFace(a: XY, b: XY): Face & { half: number } {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
  return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, nx: dy / l, ny: -dx / l, half: l / 2 }
}
export const shift = (f: Face, u: number, d = 0): Face => { const p = at(f, u, 0, d); return { x: p[0], y: p[1], nx: f.nx, ny: f.ny } }

/** A convex polygon (or one star-shaped from its first corner), counter-clockwise from its front. */
export const poly = (p: Part, pts: V3[]) => { for (let i = 1; i + 1 < pts.length; i++) p.tri(pts[0], pts[i], pts[i + 1]) }
/** The same, turned so that its front faces the point t. */
export function facing(m: Part, q: V3[], t: V3) {
  let n: V3 = [0, 0, 0]
  for (let i = 0; i < q.length; i++) {
    const a = q[i], b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  }
  const c = [0, 1, 2].map((k: number) => q.reduce((s: number, p: V3) => s + p[k] / q.length, 0))
  poly(m, n[0] * (t[0] - c[0]) + n[1] * (t[1] - c[1]) + n[2] * (t[2] - c[2]) >= 0 ? q : [...q].reverse())
}

// ---------------------------------------------------------------- outlines in a face's (u, z)
export const rect = (u0: number, u1: number, z0: number, z1: number): XY[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
export const disc = (u: number, z: number, r: number, n: number, a0 = 0.5): XY[] =>
  Array.from({ length: n }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * (i + a0)) / n; return [u + r * Math.cos(a), z + r * Math.sin(a)] })
/** The half width at height z of a two-centred arch springing at zs with apex zt (round when zt - zs = hw). */
export function archHalf(hw: number, zs: number, zt: number, z: number): number {
  if (z <= zs) return hw
  const r = zt - zs, R = (hw * hw + r * r) / (2 * hw), h = R * R - (z - zs) * (z - zs)
  return Math.max(0, hw - R + Math.sqrt(Math.max(0, h)))
}
/** A two-centred pointed arch on its jambs from z0; a rise zt - zs equal to hw makes it a true semicircle. */
export function arch(c: number, hw: number, z0: number, zs: number, zt: number, n: number): XY[] {
  const r = zt - zs, R = (hw * hw + r * r) / (2 * hw), top = Math.atan2(r, R - hw), side: XY[] = []
  for (let i = 0; i < n; i++) { const a = (top * i) / n; side.push([hw - R + R * Math.cos(a), zs + R * Math.sin(a)]) }
  return [...(z0 < zs ? [[c - hw, z0], [c + hw, z0]] as XY[] : []), ...side.map(([x, z]: XY): XY => [c + x, z]), [c, zt], ...side.reverse().map(([x, z]: XY): XY => [c - x, z])]
}
export const roundArch = (c: number, hw: number, z0: number, zt: number, n: number) => arch(c, hw, z0, zt - hw, zt, n)

// ---------------------------------------------------------------- walls
/**
 * A flat polygon with holes at depth d. Holes that stand on the polygon's bottom edge (p[0] to p[1]; a doorway on its
 * sill) are notched into the outline. Throws when the triangulation does not cover it exactly.
 */
export function plane(m: Part, f: Face, p: XY[], d: number, holes: XY[][] = []) {
  const onBase = (h: XY[]) => Math.abs(h[0][1] - p[0][1]) < 1e-6 && Math.abs(h[1][1] - p[1][1]) < 1e-6
  const based = holes.filter(onBase).sort((a: XY[], b: XY[]) => a[0][0] - b[0][0])
  if (based.length) { p = [p[0], ...based.flatMap((h: XY[]) => [h[0], ...h.slice(2).reverse(), h[1]]), ...p.slice(1)]; holes = holes.filter((h: XY[]) => !onBase(h)) }
  const v = (q: XY[]) => q.map(([u, z]: XY) => new Vector2(u, z)), all = [p, ...holes].flat()
  const area = (q: XY[]) => Math.abs(q.reduce((s: number, a: XY, i: number) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)) / 2
  let sum = 0
  for (const t of ShapeUtils.triangulateShape(v(p), holes.map(v))) {
    const [a, b, c] = t.map((i: number) => all[i]) as [XY, XY, XY]
    const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    sum += Math.abs(s) / 2
    if (Math.abs(s) < 1e-7) continue
    const q = s > 0 ? [a, b, c] : [a, c, b]
    m.tri(at(f, q[0][0], q[0][1], d), at(f, q[1][0], q[1][1], d), at(f, q[2][0], q[2][1], d))
  }
  const want = area(p) - holes.reduce((s: number, h: XY[]) => s + area(h), 0)
  if (Math.abs(sum - want) > 0.01 + want * 1e-4) throw new Error(`plane: covered ${sum.toFixed(2)} of ${want.toFixed(2)} m2 at ${f.x.toFixed(1)}, ${f.y.toFixed(1)}`)
}
/** The rim of an outline between depths d0 and d1: outwards, or `inner` for a niche's reveals. */
export function rim(m: Part, f: Face, p: XY[], d0: number, d1: number, inner = false) {
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length]
    const q: V3[] = [at(f, a[0], a[1], d0), at(f, b[0], b[1], d0), at(f, b[0], b[1], d1), at(f, a[0], a[1], d1)]
    poly(m, inner ? q.reverse() : q)
  }
}
/** A wall face with its niches, recursively. */
export function relief(m: Part, f: Face, p: XY[], d: number, cuts: Cut[]) {
  plane(m, f, p, d, cuts.map((c: Cut) => c.p))
  for (const c of cuts) {
    if (c.d !== d) rim(c.side ?? m, f, c.p, c.d, d, true)
    if (!c.open) relief(c.m ?? m, f, c.p, c.d, c.in ?? [])
  }
}
/** A profile in (d, z), counter-clockwise with d to the right, drawn from u0 to u1; `skip` leaves out edges by index. */
export function ext(m: Part, f: Face, sec: XY[], u0: number, u1: number, skip: number[] = [], ends = '') {
  sec.forEach((a: XY, i: number) => {
    const b = sec[(i + 1) % sec.length]
    if (!skip.includes(i)) m.quad(at(f, u0, a[1], a[0]), at(f, u1, a[1], a[0]), at(f, u1, b[1], b[0]), at(f, u0, b[1], b[0]))
  })
  if (!ends.includes('l')) poly(m, sec.map((q: XY) => at(f, u0, q[1], q[0])))
  if (!ends.includes('r')) poly(m, [...sec].reverse().map((q: XY) => at(f, u1, q[1], q[0])))
}
/** A box on a face, without its back; `skip` any of b(ottom) t(op) l r. */
export function box(m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  ext(m, f, [[d0, z0], [d1, z0], [d1, z1], [d0, z1]], u0, u1, [3, ...(skip.includes('b') ? [0] : []), ...(skip.includes('t') ? [2] : [])], skip)
}
/** A sloped-topped ledge (string course, sill): `h` high, projecting `d`. */
export const ledge = (m: Part, f: Face, u0: number, u1: number, z: number, d = 0.2, h = 0.3) =>
  ext(m, f, [[-0.05, z - h * 0.5], [d, z - h * 0.5], [d, z], [-0.05, z + h * 0.5]], u0, u1, [3])
/** An upright prism over a counter-clockwise plan ring, walls only. */
export function prism(m: Part, pts: XY[], z0: number, z1: number) {
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    m.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
}
/** A level lid over any simple plan ring. */
export function lid(m: Part, pts: XY[], z: number, up = true) {
  for (const t of ShapeUtils.triangulateShape(pts.map(([x, y]: XY) => new Vector2(x, y)), [])) {
    const q = t.map((i: number): V3 => [pts[i][0], pts[i][1], z])
    facing(m, q, [q[0][0], q[0][1], z + (up ? 9 : -9)])
  }
}
/** A plan ring moved outwards by `o` metres, or by its own amount per edge. */
export function grow(pts: XY[], o: number | number[]): XY[] {
  const n = pts.length, k = (i: number) => (typeof o === 'number' ? o : o[i])
  const L = pts.map((a: XY, i: number) => { const b = pts[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l; return { nx, ny, c: nx * a[0] + ny * a[1] + k(i) } })
  return pts.map((p: XY, i: number): XY => {
    const a = L[(i + n - 1) % n], b = L[i], det = a.nx * b.ny - a.ny * b.nx
    if (Math.abs(det) < 1e-6) return [p[0] + b.nx * k(i), p[1] + b.ny * k(i)]
    return [(a.c * b.ny - b.c * a.ny) / det, (a.nx * b.c - b.nx * a.c) / det]
  })
}
/** A closed upright box turned by `deg`, centred on cx, cy. */
export function post(m: Part, cx: number, cy: number, hx: number, hy: number, z0: number, z1: number, deg = 0, caps = 'tb', taper = 1) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a)
  const r = (z: number, k: number): V3[] => ([[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]] as XY[]).map(([x, y]: XY): V3 => [cx + k * (x * c - y * s), cy + k * (x * s + y * c), z])
  m.loft([r(z0, 1), r(z1, taper)])
  if (caps.includes('t')) m.cap(r(z1, taper), true)
  if (caps.includes('b')) m.cap(r(z0, 1), false)
}
export const ring = (cx: number, cy: number, r: number, n: number, deg: number, z: number): V3[] =>
  Array.from({ length: n }, (_: unknown, i: number): V3 => { const a = (deg * Math.PI) / 180 + (2 * Math.PI * i) / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] })
/** A curved eight-sided hood from [height, circumradius] levels: smooth up its sides, crisp at the arrises. */
export function facetLoft(m: Part, cx: number, cy: number, prof: XY[], sides = 8, deg = 180 / sides) {
  const nr = prof.map((_: XY, i: number): XY => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(prof.length - 1, i + 1)], k = Math.cos(Math.PI / sides), l = Math.hypot(b[0] - a[0], (b[1] - a[1]) * k); return [(b[0] - a[0]) / l, (-(b[1] - a[1]) * k) / l] })
  const rings = prof.map(([z, r]: XY) => ring(cx, cy, r, sides, deg, z))
  for (let s = 0; s < sides; s++) {
    const a = ((deg + (360 * (s + 0.5)) / sides) * Math.PI) / 180, t = (s + 1) % sides, n = (i: number): V3 => [Math.cos(a) * nr[i][0], Math.sin(a) * nr[i][0], nr[i][1]]
    for (let i = 0; i + 1 < prof.length; i++) {
      const p = rings[i][s], q = rings[i][t], u = rings[i + 1][t], v = rings[i + 1][s], z = [0, 0]
      m.tri(p, q, u, z, z, z, [n(i), n(i), n(i + 1)]); m.tri(p, u, v, z, z, z, [n(i), n(i + 1), n(i + 1)])
    }
  }
}
export const cone = (m: Part, base: V3[], tip: V3) => base.forEach((a: V3, i: number) => m.tri(a, base[(i + 1) % base.length], tip))

// ---------------------------------------------------------------- bars and tracery
/** A straight bar on a face from a to b, w wide, from depth d0 out to d1 (its back is left open: it lies on something). */
export function bar(m: Part, f: Face, a: XY, b: XY, w: number, d0: number, d1: number, ends = true) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (l < 1e-3) return
  const x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
  const p: XY[] = [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]]
  poly(m, p.map((q: XY) => at(f, q[0], q[1], d1)))
  if (Math.abs(d1 - d0) < 0.09) return // a flat strip of the low model
  for (const i of ends ? [0, 1, 2, 3] : [0, 2]) { const s = p[i], t = p[(i + 1) % 4]; poly(m, [at(f, s[0], s[1], d0), at(f, t[0], t[1], d0), at(f, t[0], t[1], d1), at(f, s[0], s[1], d1)]) }
}
/** A mitred bar along a line of points (closed: a ring). */
export function strip(m: Part, f: Face, pts: XY[], w: number, d0: number, d1: number, closed = false, caps = false) {
  const n = pts.length, dir = (i: number, j: number): XY => { const l = Math.hypot(pts[j][0] - pts[i][0], pts[j][1] - pts[i][1]) || 1; return [(pts[j][0] - pts[i][0]) / l, (pts[j][1] - pts[i][1]) / l] }
  const side = (i: number, s: number): XY => {
    const p = closed || i > 0 ? dir((i + n - 1) % n, i) : dir(0, 1), q = closed || i < n - 1 ? dir(i, (i + 1) % n) : dir(n - 2, n - 1)
    let nx = -(p[1] + q[1]), ny = p[0] + q[0]
    const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l
    const k = Math.min(2, 1 / Math.max(0.3, -p[1] * nx + p[0] * ny))
    return [pts[i][0] + nx * k * s * (w / 2), pts[i][1] + ny * k * s * (w / 2)]
  }
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n, r0 = side(i, -1), r1 = side(j, -1), l0 = side(i, 1), l1 = side(j, 1)
    poly(m, [at(f, ...r0, d1), at(f, ...r1, d1), at(f, ...l1, d1), at(f, ...l0, d1)])
    if (d1 - d0 > 0.09) {
      poly(m, [at(f, ...r0, d0), at(f, ...r1, d0), at(f, ...r1, d1), at(f, ...r0, d1)])
      poly(m, [at(f, ...l1, d0), at(f, ...l0, d0), at(f, ...l0, d1), at(f, ...l1, d1)])
    }
  }
  if (caps && !closed) for (const [i, k] of [[0, 1], [n - 1, n - 2]]) {
    const a = side(i, -1), b = side(i, 1), t = pts[k]
    facing(m, [at(f, ...a, d0), at(f, ...b, d0), at(f, ...b, d1), at(f, ...a, d1)], at(f, 2 * pts[i][0] - t[0], 2 * pts[i][1] - t[1], (d0 + d1) / 2))
  }
}
const arcPts = (u: number, z: number, r: number, a0: number, a1: number, n: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = a0 + ((a1 - a0) * i) / n; return [u + r * Math.cos(a), z + r * Math.sin(a)] })

export type WindowSpec = {
  c: number; hw: number; z0: number; zt: number
  /** Springing; default 1.65 half-widths under the apex (1 half-width for `round`). */
  zs?: number
  round?: boolean
  lights?: number
  /** Heights of traceried transoms (choir windows). */
  bands?: number[]
  /** What fills the head over three or more lights: an oculus with foils, a big rose, or nothing. */
  head?: 'oculus' | 'rose' | 'none'
  /** A projecting sill under the window. */
  sill?: boolean
}
/**
 * A church window with tracery. The detail model gets a two-step splayed reveal and solid bars: draw the returned cuts
 * into the wall with `relief`. The low model gets one plain recess with bold bars. Both return the cuts for `relief`.
 */
export function traceryWindow(K: Kit, f: Face, o: WindowSpec, face = 0): Cut[] {
  const { D, wall, trace, win } = K, { c, hw, z0, zt } = o, lights = o.lights ?? 2
  const zs = o.zs ?? zt - hw * (o.round ? 1 : 1.65), n = D ? 6 : 4
  const inset = D ? 0.24 : 0, w = hw - inset, top = zt - inset * 1.15, wd = D ? 0.16 : 0.2
  const d0 = face - (D ? 0.52 : LOWIN), d1 = face - (D ? 0.34 : LOWIN - LOWBAR)
  const hAt = (z: number) => archHalf(w, zs, top, z)
  const B = (a: XY, b: XY, t = wd) => bar(trace, f, a, b, t, d0, d1, false)
  const clampU = (u: number, z: number) => Math.max(c - hAt(z), Math.min(c + hAt(z), u))
  const S = (p: XY[], t = wd, closed = false) => strip(trace, f, closed ? p : p.map(([u, z]: XY): XY => [clampU(u, z), z]), t, d0, d1, closed)
  const step = (2 * w) / lights, rise = top - zs
  const drawn = D || hw > 0.7
  if (drawn && lights > 1) {
    const cz = zs + rise * (lights === 2 ? 0.52 : o.head === 'rose' ? 0.36 : 0.56), full = o.head !== 'none' && lights > 1
    const r = !full ? 0 : lights === 2 ? w * 0.3 : (o.head === 'rose' ? 0.74 : 0.46) * hAt(cz)
    const low = !D && lights > 3 ? [lights / 2] : Array.from({ length: lights - 1 }, (_: unknown, i: number) => i + 1)
    for (const k of low) { const u = c - w + step * k; B([u, z0], [u, Math.min(o.head === 'rose' ? zs - rise * 0.32 : zs + 0.05, top)]) }
    if (D) { // the lights' own pointed heads
      const zh = o.head === 'rose' ? zs - rise * 0.32 : zs
      for (let k = 0; k < lights; k++) { const u = c - w + step * (k + 0.5), h = step * 0.5; S([[u - h, zh], [u - h * 0.62, zh + h * 0.85], [u, zh + h * 1.35], [u + h * 0.62, zh + h * 0.85], [u + h, zh]]) }
    }
    if (full && r > 0.12) {
      const m = D ? (r > 0.8 ? 16 : 10) : r > 0.9 ? 8 : 6
      S(disc(c, cz, r, m, 0), wd, true)
      if (D && r > 0.45) {
        const foils = o.head === 'rose' ? 8 : 6, r1 = r * 0.3
        S(disc(c, cz, r1, foils, 0), wd * 0.8, true)
        for (let i = 0; i < foils; i++) { const a = (2 * Math.PI * i) / foils; B([c + r1 * Math.cos(a), cz + r1 * Math.sin(a)], [c + r * Math.cos(a), cz + r * Math.sin(a)], wd * 0.8) }
      } else if (!D && r > 0.9) for (const a of [0, 1, 2, 3].map((i: number) => (Math.PI * (i + 0.5)) / 4)) B([c - r * Math.cos(a), cz - r * Math.sin(a)], [c + r * Math.cos(a), cz + r * Math.sin(a)], 0.16)
      if (lights >= 3 && o.head !== 'rose' && (D || hw > 1.4)) for (const s of [-1, 1]) { // big sub-arches from the jambs up under the oculus
        S([[c + s * w * 0.02, zs], [c + s * w * 0.2, zs + rise * 0.24], [c + s * w * 0.52, zs + rise * 0.42], [c + s * hAt(zs + rise * 0.3), zs + rise * 0.3]].map((q: number[]): XY => [q[0], q[1]]), wd)
        if (D) B([c + s * r * 0.6, cz + r * 0.8], [c + s * hAt(cz + r * 1.25), cz + r * 1.25], wd * 0.8)
      }
      if (o.head === 'rose' && D) for (const s of [-1, 1]) S(disc(c + s * w * 0.74, cz - r * 1.02, w * 0.17, 6, 0), wd * 0.8, true)
    }
    for (const z of o.bands ?? []) {
      if (!D) { B([c - w, z], [c + w, z], 0.34); continue }
      B([c - w, z + 0.42], [c + w, z + 0.42], 0.18)
      for (let k = 0; k < lights; k++) { // cusped heads under the transom
        const u = c - w + step * (k + 0.5), h = step * 0.5
        S([[u - h, z - 0.4], [u, z + 0.33], [u + h, z - 0.4]], 0.13)
      }
    }
  }
  if (o.sill && D) ledge(wall, f, c - hw - 0.12, c + hw + 0.12, z0 - (D ? 0.34 : 0.12), 0.18, 0.26)
  if (!D) return [{ p: arch(c, hw, z0, zs, zt, n), d: face - LOWIN, m: win }]
  return [{ p: arch(c, hw, z0 - 0.2, zs, zt, n), d: face - 0.26, in: [{ p: arch(c, w, z0, zs, top, n), d: face - 0.52, m: win }] }]
}
/** A rose window: petals between hub and ring, and a border of small lights. */
export function roseWindow(K: Kit, f: Face, c: number, z: number, r: number, petals: number, face = 0): Cut[] {
  const { D, trace, win } = K, d0 = face - (D ? 0.56 : LOWIN), d1 = face - (D ? 0.34 : LOWIN - LOWBAR), n = petals * 2, R = D ? r - 0.36 : r
  const rm = R * 0.72, rh = R * 0.2, P = (q: number, i: number): XY => { const a = (Math.PI * 2 * i) / petals; return [c + q * Math.cos(a), z + q * Math.sin(a)] }
  strip(trace, f, disc(c, z, rm, n, 0), D ? 0.17 : 0.24, d0, d1, true)
  strip(trace, f, disc(c, z, rh, D ? petals : 6, 0), D ? 0.17 : 0.24, d0, d1, true)
  for (let i = 0; i < petals; i++) {
    bar(trace, f, P(rh, i), P(rm, i), D ? 0.15 : 0.2, d0, d1, D)
    if (!D) continue
    // round petal heads against the ring, and the border's little arches
    const h = rm * 0.76, q = Math.PI / petals, b = (2 * Math.PI * i) / petals
    strip(trace, f, [-1, -0.62, 0, 0.62, 1].map((t: number): XY => { const a = b + q + q * t * 0.94, s = h + (rm - h) * (1 - t * t) * 0.86; return [c + s * Math.cos(a), z + s * Math.sin(a)] }), 0.12, d0, d1)
    for (const e of [0.5, 1.5]) strip(trace, f, [-1, 0, 1].map((t: number): XY => { const a = b + q * (e + t * 0.5), s = t ? R - 0.02 : rm + 0.14; return [c + s * Math.cos(a), z + s * Math.sin(a)] }), 0.12, d0, d1)
  }
  return D ? [{ p: disc(c, z, r, 24, 0), d: face - 0.24, in: [{ p: disc(c, z, R, 24, 0), d: face - 0.56, m: win }] }] : [{ p: disc(c, z, r, 16, 0), d: face - LOWIN, m: win }]
}
/** A trefoil opening, counter-clockwise, r to the tips of its lobes. */
export const trefoil = (c: number, z: number, r: number): XY[] => Array.from({ length: 12 }, (_: unknown, i: number): XY => { const a = Math.PI * (i / 6 - 1 / 6), q = r * [0.9, 0.9, 0.5, 0.9][i % 4 === 3 ? 2 : [0, 1, 0][i % 4]] * (i % 4 === 1 ? 1.1 : 1); return [c + q * Math.cos(a), z + q * Math.sin(a)] })
/** A flat dressed-stone surround along an arch's jambs and head, just before the wall. */
export function surround(K: Kit, f: Face, p: XY[], w: number, d: number, m: Part = K.trace) {
  const q = [...p.slice(1), p[0]] // from the right foot round to the left foot
  const c = (p[0][0] + p[1][0]) / 2, zs = Math.max(p[2][1], p[p.length - 1][1]), hw = Math.abs(p[1][0] - c), k = (hw + w / 2) / hw
  // moved outwards by half its width, so that its inner edge follows the opening
  strip(m, f, q.map(([u, z]: XY, i: number): XY => [c + (u - c) * k, i === 0 || i === q.length - 1 ? z : zs + (z - zs) * k]), w, d, d + 0.06)
}
/** A blind niche with its own outline: a real recess in both models. */
export const blind = (p: XY[], d: number, inside: Cut[] = []): Cut => ({ p, d: -d, in: inside })

/** A belfry opening: a dark recess with slanting louvres standing in it. */
export function belfry(K: Kit, f: Face, c: number, hw: number, z0: number, zt: number, slats: number, face = 0, louvre: Part = K.dark): Cut {
  const { D, dark } = K, zs = zt - hw, n = D ? 5 : 3, dp = D ? 0.75 : 0.5
  if (D) for (let i = 0; i < slats; i++) {
    const z = z0 + ((zs + hw * 0.55 - z0) * (i + 0.6)) / slats, h = archHalf(hw, zs, zt, z + 0.1) - 0.01
    const a = face - dp + 0.02, b = face - 0.3, t = 0.12
    dark.quad(at(f, c - h, z, b), at(f, c + h, z, b), at(f, c + h, z + 0.42, a), at(f, c - h, z + 0.42, a))
    louvre.quad(at(f, c - h, z - t, b), at(f, c + h, z - t, b), at(f, c + h, z, b), at(f, c - h, z, b))
    dark.quad(at(f, c - h, z + 0.42 - t, a), at(f, c + h, z + 0.42 - t, a), at(f, c + h, z - t, b), at(f, c - h, z - t, b))
  }
  return { p: roundArch(c, hw, z0, zt, n), d: face - dp, m: dark }
}
/** A stepped portal: orders of an arch, one inside the other, with a tympanum and a double door. */
export function portal(K: Kit, f: Face, o: { c: number; hw: number; z0: number; zs: number; zt: number; orders: number; door: number; zd: number; step?: number }, face = 0): Cut {
  const { D, wall, trace, dark } = K, N = D ? o.orders : 1, all = (o.step ?? 0.22) * o.orders, s = all / N, n = D ? 6 : 4
  const a = (k: number) => arch(o.c, o.hw - s * k, o.z0, o.zs, o.zt - s * k * 1.1, n)
  let inner: Cut = { p: a(N), d: face - s * N, in: [{ p: rect(o.c - o.door, o.c + o.door, o.z0, o.zd), d: face - s * N - 0.18, m: dark }] }
  // a door frame needs wall under it
  for (let k = N - 1; k >= 0; k--) inner = { p: a(k), d: face - s * (k + 0.5), in: [inner] }
  if (D) {
    for (let k = 1; k < N; k++) strip(trace, f, a(k).slice(1).concat([a(k)[0]]).slice(0, -1).concat([[a(k)[0][0], o.z0]]), 0.13, face - s * (k - 0.5) - 0.02, face - s * (k - 0.5) + 0.1)
    bar(wall, f, [o.c, o.z0], [o.c, o.zd], 0.1, face - s * N - 0.18, face - s * N - 0.06)
  }
  return inner
}

// ---------------------------------------------------------------- friezes, buttresses, pinnacles
/** A corbel table: a plate under the eaves with round arches cut from its lower edge (detail), a plain band (low). */
export function archFrieze(K: Kit, f: Face, u0: number, u1: number, z: number, h = 0.62, pitch = 0.72) {
  const { D, wall } = K
  if (!D) { box(wall, f, u0, u1, z - h * 0.55, z, -0.02, 0.12, 't'); return }
  const n = Math.max(1, Math.round((u1 - u0) / pitch)), w = (u1 - u0) / n, zp = z - h, r = w * 0.38, low: XY[] = [[u0, zp]]
  for (let i = 0; i < n; i++) {
    const c = u0 + w * (i + 0.5)
    low.push([c - r, zp], [c - r * 0.75, zp + r * 0.95], [c, zp + r * 1.35], [c + r * 0.75, zp + r * 0.95], [c + r, zp])
  }
  low.push([u1, zp])
  const d = 0.13
  // one tile per arch keeps the triangles tidy
  for (let i = 0; i < n; i++) {
    const a = u0 + w * i, b = a + w, c = a + w / 2
    const P = (u: number, y: number) => at(f, u, y, d)
    poly(wall, [P(a, z), P(a, zp), P(c - r, zp), P(c - r * 0.75, zp + r * 0.95), P(c, zp + r * 1.35), P(c, z)])
    poly(wall, [P(b, z), P(c, z), P(c, zp + r * 1.35), P(c + r * 0.75, zp + r * 0.95), P(c + r, zp), P(b, zp)])
  }
  for (let i = 0; i + 1 < low.length; i++) { const a = low[i], b = low[i + 1]; poly(wall, [at(f, a[0], a[1], -0.02), at(f, b[0], b[1], -0.02), at(f, b[0], b[1], d), at(f, a[0], a[1], d)]) }
  for (const [u, s] of [[u0, -1], [u1, 1]] as XY[]) facing(wall, [at(f, u, zp, -0.02), at(f, u, z, -0.02), at(f, u, z, d), at(f, u, zp, d)], at(f, u + s, z - h / 2, 0))
}
/**
 * A buttress on face f at u, w wide: `stages` lists [projection, top] from the ground up; each stage ends in a sloped
 * weathering, the last one running up to the wall at `ztop`.
 */
export function buttress(K: Kit, f: Face, u: number, w: number, stages: XY[], ztop: number, z0 = 0) {
  const bk = -Math.max(0.3, w / 2 + 0.1), sec: XY[] = [[bk, z0]]
  stages.forEach(([d, z]: XY, i: number) => {
    const nx = stages[i + 1]
    sec.push([d, i ? stages[i - 1][1] + (stages[i - 1][0] - d) * 1.3 : z0], [d, z])
    if (nx && K.D) ext(K.wall, f, [[nx[0] - 0.05, z - 0.1], [d + 0.09, z - 0.1], [d + 0.09, z + 0.06], [nx[0] - 0.05, z + (d - nx[0]) * 1.3 + 0.22]], u - w / 2 - 0.08, u + w / 2 + 0.08) // back closed: it laps over the sides
  })
  sec.push([0, ztop], [bk, ztop])
  ext(K.wall, f, sec, u - w / 2, u + w / 2, [0, sec.length - 1])
  if (K.D) { // the coping on the top slope
    const [d, z] = stages[stages.length - 1], dz = ztop - z
    ext(K.wall, f, [[-0.05, ztop - 0.02], [d + 0.09, z - 0.1 - dz * 0.05], [d + 0.09, z + 0.08], [-0.05, ztop + 0.2]], u - w / 2 - 0.08, u + w / 2 + 0.08)
  }
}
/** A slender pinnacle standing on z0: a square shaft to z1 with gablets, then a spike with a finial knob to zt. */
export function pinnacle(K: Kit, m: Part, x: number, y: number, deg: number, hw: number, z0: number, z1: number, zt: number) {
  post(m, x, y, hw, hw, z0, z1, deg, 't')
  const base = post4(x, y, hw * 0.8, deg, z1 - 0.01)
  if (!K.D) { cone(m, base, [x, y, zt]); return }
  const zk = zt - hw * 1.6
  m.loft([base, post4(x, y, hw * 0.2, deg, zk)])
  m.loft([post4(x, y, hw * 0.2, deg, zk), post4(x, y, hw * 0.62, deg, zk + hw * 0.6), post4(x, y, hw * 0.08, deg, zt)])
  facing(m, post4(x, y, hw * 1.18, deg, z1 - hw * 0.3), [x, y, z0 - 9]) // underside of the gablets, which stand proud of the shaft
  for (let i = 0; i < 4; i++) { // gablets
    const f = faceAt(x, y, deg + 90 * i), g = hw * 1.18
    const p: XY[] = [[-g, z1 - hw * 0.3], [g, z1 - hw * 0.3], [0, z1 + hw * 1.7]]
    poly(m, p.map((q: XY) => at(f, q[0], q[1], g)))
    for (const [a, b] of [[p[1], p[2]], [p[2], p[0]]]) poly(m, [at(f, a[0], a[1], g), at(f, a[0], a[1], 0), at(f, b[0], b[1], 0), at(f, b[0], b[1], g)])
  }
}
const post4 = (x: number, y: number, h: number, deg: number, z: number): V3[] => ring(x, y, h * Math.SQRT2, 4, deg + 45, z)

// ---------------------------------------------------------------- roofs
/**
 * A roof over a counter-clockwise plan ring: plan[i] rises to top[i] (equal neighbours make a hip's triangle). Eaves
 * overhang by `ov` with a fascia and soffit, their edge at `ze`. Edges in `open` are gable or wall ends: no slope, no
 * overhang; draw the gable wall yourself.
 */
export function roofOver(m: Part, plan: XY[], top: V3[], ze: number, o: { ov?: number; th?: number; open?: number[] } = {}) {
  const ov = o.ov ?? 0.35, th = o.th ?? 0.25, open = o.open ?? [], n = plan.length
  const out = grow(plan, plan.map((_: XY, i: number) => (open.includes(i) ? 0 : ov)))
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = out[i], b = out[j], A = top[i], B = top[j], p = plan[i], q = plan[j]
    if (open.includes(i)) {
      for (const [w, e, t] of [[p, a, A], [q, b, B]] as [XY, XY, V3][]) { // the verge past the wall
        const l = Math.hypot(e[0] - w[0], e[1] - w[1])
        if (l < 0.02) continue
        const k = l / Math.max(l, Math.hypot(e[0] - t[0], e[1] - t[1])), zw = ze + (t[2] - ze) * k
        facing(m, [[w[0], w[1], ze - th], [e[0], e[1], ze - th], [e[0], e[1], ze], [w[0], w[1], zw]], [w[0] + (b[1] - a[1]) * 9, w[1] - (b[0] - a[0]) * 9, ze])
      }
      continue
    }
    const up: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 999]
    const same = Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) < 1e-6
    facing(m, same ? [[...a, ze] as V3, [...b, ze] as V3, A] : [[...a, ze] as V3, [...b, ze] as V3, B, A], up)
    m.quad([...a, ze - th] as V3, [...b, ze - th] as V3, [...b, ze] as V3, [...a, ze] as V3)
    facing(m, [[...p, ze - th] as V3, [...q, ze - th] as V3, [...b, ze - th] as V3, [...a, ze - th] as V3], [up[0], up[1], -999])
  }
}
/** A small roof dormer (lucarne): f stands in its front, d back into the roof by `deep`. */
export function dormer(K: Kit, f: Face, u: number, z: number, w = 0.9, h = 0.9, deep = 1.6) {
  const { D, roof, dark } = K, hw = w / 2, zr = z + h + hw * 1.25
  ext(roof, f, [[-deep, z - 0.6], [0, z - 0.6], [0, z + h], [-deep, z + h]], u - hw, u + hw, [0, 2, 3])
  poly(roof, [at(f, u - hw, z + h, 0), at(f, u + hw, z + h, 0), at(f, u, zr, 0)])
  if (D) box(dark, f, u - hw * 0.62, u + hw * 0.62, z + 0.05, z + h, 0, 0.07)
  else plane(dark, f, rect(u - hw * 0.62, u + hw * 0.62, z + 0.05, z + h), 0.07)
  if (!D) {
    for (const s of [-1, 1]) facing(roof, [at(f, u + s * hw, z + h, 0), at(f, u + s * hw, z + h, -deep), at(f, u, zr, -deep), at(f, u, zr, 0)], at(f, u + s * 3, zr + 9, 0))
    return
  }
  for (const s of [-1, 1]) {
    const e = u + s * (hw + 0.16), ez = z + h - 0.18, q: V3[] = [at(f, e, ez, 0.18), at(f, e, ez, -deep), at(f, u, zr + 0.06, -deep), at(f, u, zr + 0.06, 0.18)]
    facing(roof, q, at(f, u + s * 3, zr + 9, 0))
    facing(roof, q.map((p: V3): V3 => [p[0], p[1], p[2] - 0.1]), at(f, u, z - 9, 0))
    facing(roof, [at(f, e, ez - 0.1, 0.18), at(f, e, ez, 0.18), at(f, u, zr + 0.06, 0.18), at(f, u, zr - 0.04, 0.18)], at(f, u, z, 9))
    facing(roof, [at(f, e, ez - 0.1, 0.18), at(f, e, ez, 0.18), at(f, e, ez, -deep), at(f, e, ez - 0.1, -deep)], at(f, u + s * 9, z, 0))
  }
}
/** Copings along a gable's two rakes, w wide (into the wall by `back`), and a stone at the apex. */
export function gableCoping(m: Part, f: Face, c: number, hw: number, ze: number, zr: number, d0: number, d1: number, w = 0.3) {
  strip(m, f, [[c - hw, ze], [c, zr], [c + hw, ze]], w, d0, d1)
  const q = (a: XY, b: XY, d: number) => [at(f, a[0], a[1], d), at(f, b[0], b[1], d)]
  // the back of the coping, seen over the roof
  const l = Math.hypot(hw, zr - ze), x = ((zr - ze) / l) * (w / 2), y = (hw / l) * (w / 2), k = (w / 2) / (hw / l)
  for (const s of [-1, 1]) {
    const [a, b] = q([c + s * (hw + x), ze + y], [c, zr + k], d0), [e, g] = q([c + s * (hw - x), ze - y], [c, zr - k], d0)
    facing(m, [a, b, g, e], at(f, c, (ze + zr) / 2, d0 - 9))
    const b0 = at(f, c + s * (hw + x), ze + y, d1), e0 = at(f, c + s * (hw - x), ze - y, d1)
    facing(m, [a, b0, e0, e], at(f, c + s * (hw + 2), ze - 9, (d0 + d1) / 2))
  }
}


/** A closed thin box along a face's u, centred on its plane. */
export function box4(m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, h: number) {
  ext(m, f, [[-h, z0], [h, z0], [h, z1], [-h, z1]], u0, u1)
}

/** A flat polygon as a closed slab: front at d1, sides back to d0 (its back lies on the wall). */
export function plate(m: Part, f: Face, p: XY[], d0: number, d1: number) { plane(m, f, p, d1); rim(m, f, p, d0, d1) }
/** A pointed window with intersecting ("net") tracery: `lights` equal lights whose bars fork and run parallel to the arch. */
export function netWindow(K: Kit, f: Face, c: number, hw: number, z0: number, zs: number, zt: number, lights = 3, face = 0, bold = true): Cut[] {
  const { D, trace, win } = K, inset = D ? 0.2 : 0, w = hw - inset, top = zt - inset * 1.2, n = D ? 6 : 3
  const d0 = face - (D ? 0.55 : LOWIN), d1 = d0 + (D ? 0.2 : LOWBAR), wd = D ? 0.13 : 0.19
  const r = top - zs, R = (w * w + r * r) / (2 * w)
  for (let k = 1; k < lights; k++) {
    const u0 = -w + (2 * w * k) / lights
    bar(trace, f, [c + u0, z0], [c + u0, D || bold ? zs + 0.05 : zs + (zt - zs) * (lights > 2 ? 0.55 : 0.9)], wd, d0, d1, false)
    if (D || bold) for (const s of [-1, 1]) { // from the mullion's head towards the side s, parallel to the arch's other half
      const pts: XY[] = [], m = D ? 5 : 2
      let a1 = 0
      for (let a = 0; a < Math.PI / 2; a += 0.01) { a1 = a; const u = u0 + s * (R - R * Math.cos(a)); if (Math.abs(u) >= archHalf(w, zs, top, zs + R * Math.sin(a)) - 0.02) break }
      for (let i = 0; i <= m; i++) { const a = (a1 * i) / m; pts.push([c + u0 + s * (R - R * Math.cos(a)), zs + R * Math.sin(a)]) }
      strip(trace, f, pts, wd, d0, d1)
    }
  }
  if (!D) return [{ p: arch(c, hw, z0, zs, zt, n), d: face - LOWIN, m: win, side: bold ? trace : undefined }]
  return [{ p: arch(c, hw, z0 - 0.25, zs, zt, n), d: face - 0.25, side: trace, in: [{ p: arch(c, w, z0, zs, top, n), d: face - 0.55, m: win }] }]
}
/**
 * A round arch over two or three small round-headed lights (biforium, triforium): the piers left between the lights are
 * the colonnettes, with capitals and bases in the detail model. `oc` pierces the tympanum; `slats` louvres each light.
 */
export function coupled(K: Kit, f: Face, o: { c: number; hw: number; z0: number; zt: number; zl: number; lights?: number; oc?: boolean; slats?: number; deep?: number }, face = 0): Cut {
  const { D, trace, dark, roof } = K, n = o.lights ?? 2, g = 0.17, w = (2 * o.hw - 0.12 - g * (n - 1)) / n, rec = face - 0.24, deep = rec - (o.deep ?? 0.6)
  if (!D) { // one dark recess with the colonnettes standing in it
    if (o.hw > 0.5) for (let i = 1; i < n; i++) { const u = o.c - o.hw + (2 * o.hw * i) / n; bar(trace, f, [u, o.z0], [u, o.zl], o.hw * 0.26, face - 0.35, face - 0.08, false) }
    return { p: roundArch(o.c, o.hw, o.z0, o.zt, o.hw > 0.6 ? 3 : 2), d: face - 0.35, m: dark }
  }
  const cs = Array.from({ length: n }, (_: unknown, i: number) => o.c - o.hw + 0.06 + w / 2 + i * (w + g)), zs = o.zl - w / 2
  const cuts: Cut[] = cs.map((c: number): Cut => ({ p: roundArch(c, w / 2, o.z0, o.zl, 4), d: deep, m: dark }))
  if (o.oc) cuts.push({ p: disc(o.c, (o.zl + o.zt) / 2, Math.min(0.14, (o.zt - o.zl) * 0.32), 8), d: rec - 0.2, m: dark })
  {
    for (let i = 0; i + 1 < n; i++) { const c = (cs[i] + cs[i + 1]) / 2; box(trace, f, c - 0.17, c + 0.17, zs - 0.26, zs, rec, rec + 0.12); box(trace, f, c - 0.15, c + 0.15, o.z0, o.z0 + 0.14, rec, rec + 0.1, 'b'); box(trace, f, c - g / 2 + 0.01, c + g / 2 - 0.01, o.z0 + 0.14, zs - 0.26, rec, rec + 0.06, 'bt') }
    const k = o.slats ?? 0
    for (const c of cs) for (let i = 0; i < k; i++) { const z = o.z0 + ((zs - o.z0) * (i + 0.5)) / k; ext(roof, f, [[deep, z + 0.12], [rec - 0.16, z - 0.06], [rec - 0.16, z], [deep, z + 0.18]], c - w / 2, c + w / 2, [3], 'lr') }
  }
  return { p: roundArch(o.c, o.hw, o.z0, o.zt, 6), d: rec, in: cuts }
}
/** A Gothic buttress ending in a small saddle-roofed gable: `st` = [projection, top] from the ground; the gablet stands on the last. */
export function gabledButtress(K: Kit, f: Face, u: number, w: number, st: XY[], zg: number, z0 = 0) {
  const { D, wall, trace } = K, bk = -0.4, sec: XY[] = [[bk, z0]], h = w / 2, [d, zt] = st[st.length - 1]
  st.forEach(([p, z]: XY, i: number) => { sec.push([p, i ? st[i - 1][1] + (st[i - 1][0] - p) * 1.25 : z0], [p, z]) })
  sec.push([bk, zt])
  ext(wall, f, sec, u - h, u + h, [0, sec.length - 1, ...(D ? [] : [sec.length - 2])])
  if (D) st.slice(0, -1).forEach(([p, z]: XY, i: number) => { const q = st[i + 1][0]; ext(wall, f, [[q - 0.04, z - 0.12], [p + 0.08, z - 0.12], [p + 0.08, z + 0.04], [q - 0.04, z + (p - q) * 1.25 + 0.16]], u - h - 0.07, u + h + 0.07) })
  // the gablet: a pale face and two stone slopes running back into the wall
  const o = D ? 0.07 : 0, fr = d + o, tri: XY[] = [[u - h - o, zt], [u + h + o, zt], [u, zg]]
  poly(trace, tri.map((q: XY) => at(f, q[0], q[1], d)))
  for (const s of [-1, 1]) facing(wall, [at(f, u + s * (h + o), zt, fr), at(f, u + s * (h + o), zt, bk), at(f, u, zg, bk), at(f, u, zg, fr)], at(f, u + s * 9, zg + 9, 0))
  if (D) for (const s of [-1, 1]) { const b = 0.13; facing(wall, [at(f, u + s * (h + o), zt, fr), at(f, u, zg, fr), at(f, u, zg - b * 1.6, fr), at(f, u + s * (h + o - b), zt, fr)], at(f, u, zt, 99)); facing(wall, [at(f, u, zg - b * 1.6, fr), at(f, u + s * (h + o - b), zt, fr), at(f, u + s * (h + o - b), zt, d), at(f, u, zg - b * 1.6, d)], at(f, u, zt - 9, d)); facing(wall, [at(f, u + s * (h + o), zt, fr), at(f, u + s * (h + o), zt, bk), at(f, u + s * h, zt, bk), at(f, u + s * h, zt, fr)], at(f, u + s * h, zt - 9, 0)) }
}
/** Standing seams on a flat roof polygon: ribs `gap` apart, running up along `dir` (a unit vector in the plane), clipped to the polygon. */
export function seams(m: Part, p: V3[], dir: V3 | null, gap: number, h = 0.05, w = 0.07) {
  const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a: V3, b: V3, k: number): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
  let n = cross(sub(p[1], p[0]), sub(p[2], p[0])); const l = Math.hypot(...n) * (n[2] < 0 ? -1 : 1); n = [n[0] / l, n[1] / l, n[2] / l]
  if (!dir) { const q = Math.hypot(n[0], n[1]); dir = [(-n[0] / q) * n[2], (-n[1] / q) * n[2], q] } // the steepest way up
  const up = dir, s = cross(up, n), t = p.map((q: V3) => dot(sub(q, p[0]), s)), lo = Math.min(...t), hi = Math.max(...t), k = Math.max(1, Math.round((hi - lo) / gap))
  for (let i = 0; i < k; i++) {
    const c = lo + ((hi - lo) * (i + 0.5)) / k, x: number[] = []
    for (let j = 0; j < p.length; j++) { const a = p[j], b = p[(j + 1) % p.length], ta = t[j], tb = t[(j + 1) % p.length]; if (ta < c !== tb < c) { const q = add(a, sub(b, a), (c - ta) / (tb - ta)); x.push(dot(sub(q, p[0]), up)) } }
    if (x.length < 2) continue
    const a = Math.min(...x) + 0.02, b = Math.max(...x) - 0.1
    if (b - a < 0.5) continue
    const P = (v: number, e: number, q: number) => add(add(add(p[0], up, v), s, c + e), n, q), W = w / 2
    m.quad(P(a, W, -0.02), P(b, W, -0.02), P(b, 0, h), P(a, 0, h)); m.quad(P(b, -W, -0.02), P(a, -W, -0.02), P(a, 0, h), P(b, 0, h)); m.tri(P(a, -W, -0.02), P(a, W, -0.02), P(a, 0, h))
  }
}
/** A ball or bulb: a faceted sphere (its poles closed). */
export function ball(m: Part, x: number, y: number, z: number, r: number, n: number, k = 1) {
  const a = n > 6 ? [-60, -25, 10, 45] : [-45, 20], lv = a.map((d: number) => ring(x, y, r * Math.cos((d * Math.PI) / 180), n, 0, z + r * k * Math.sin((d * Math.PI) / 180)))
  m.loft(lv); m.cap(lv[0], false); cone(m, lv[lv.length - 1], [x, y, z + r * k])
}
/** A cross with one or two bars standing on z0; its bars run along `deg`. */
export function crossOn(m: Part, x: number, y: number, z0: number, zt: number, arm: number, t: number, deg: number, double = false, caps = true) {
  post(m, x, y, t / 2, t / 2, z0, zt, deg)
  const h = zt - z0
  for (const [k, a] of (double ? [[0.55, 1], [0.8, 0.62]] : [[0.68, 1]]) as XY[]) if (caps) for (const s of [-1, 1]) { const c = (deg * Math.PI) / 180, l = (arm * a) / 2, o = (s * (l + t / 2)) / 2 + (s * t) / 4; post(m, x + Math.cos(c) * o, y + Math.sin(c) * o, (l - t / 2) / 2 + 0.01, t / 2, z0 + h * k - t / 2, z0 + h * k + t / 2, deg) } else post(m, x, y, (arm * a) / 2, t * 0.45, z0 + h * k - t / 2, z0 + h * k + t / 2, deg)
}
/** An open octagonal lantern stage: eight posts under flat-arched lintels, a flared ledge on top. */
export function lanternStage(m: Part, dark: Part, x: number, y: number, r: number, z0: number, z1: number, ledge: number, D: boolean) {
  const o = (q: number, z: number) => ring(x, y, q, 8, 22.5, z), pw = r * 0.15
  for (const p of o(r - pw, 0)) { const a = (Math.atan2(p[1] - y, p[0] - x) * 180) / Math.PI; if (D) post(m, p[0], p[1], pw, pw, z0 - 0.02, z1, a, ''); else m.loft([ring(p[0], p[1], pw * 1.35, 3, a, z0 - 0.02), ring(p[0], p[1], pw * 1.35, 3, a, z1)]) }
  const zl = z1 - 0.12
  m.loft(D ? [o(r, zl - 0.2), o(r, zl), o(ledge, z1 + 0.12), o(ledge, z1 + 0.3)] : [o(r, zl - 0.1), o(ledge, z1 + 0.3)]); if (D) m.cap(o(r, zl - 0.2), false)
  const top = o(ledge, z1 + 0.3); m.cap(top, true)
  if (D) { // a bell
    const b = (q: number, z: number) => ring(x, y, q, 8, 0, z), h = (z1 - z0) * 0.32, zb = z0 + (z1 - z0) * 0.38, w = r * 0.3
    dark.loft([b(w, zb), b(w * 0.68, zb + h * 0.4), b(w * 0.5, zb + h)]); dark.cap(b(w, zb), false); dark.cap(b(w * 0.5, zb + h), true); post(dark, x, y, 0.04, 0.04, zb + h - 0.02, zl - 0.19, 0, '')
  }
}

export type Spec = [Part, MaterialSpec]
/** Closes open backs and writes models/<file>.glb, moved by -ox, -oy; y = 0 is `z0`; what is drawn from height 0 (or less) stands on it. */
export function saveModel(file: string, title: string, spec: Spec[], o: { ox?: number; oy?: number; z0?: number; maxTris: number; maxBytes: number }) {
  const { ox = 0, oy = 0, z0 = 0 } = o
  for (const [p] of spec) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ox; p.pos[i + 2] += oy; p.pos[i + 1] = p.pos[i + 1] <= 1e-4 ? 0 : p.pos[i + 1] - z0 }
  const parts = spec.filter(([p]: Spec) => p.triangles).map(([part, material]: Spec) => ({ part, material })), n = () => parts.reduce((a: number, p: { part: Part }) => a + p.part.triangles, 0)
  const before = n(), size = writeGlb(title, parts).length
  closeUp(parts, roomFor(before, o.maxTris, size, o.maxBytes))
  const bytes = writeGlb(title, parts)
  writeFileSync(join(import.meta.dir, '..', 'models', `${file}.glb`), bytes)
  console.log(file, spec.map(([p, s]: Spec) => `${s.name} ${p.triangles}`).join(', '), 'total', n(), `(+${n() - before} backs)`, `${(bytes.length / 1000).toFixed(0)} KB`)
}

// =====================================================================================================================
// SHARED WITH ST. JOHANN BAPTIST: one frame, one datum, one joint
// =====================================================================================================================
/** Both models are drawn in this frame: plan origin 7.01388, 51.45595, bearing 351.25; heights in metres over 72.4 m a.s.l. */
export const FRAME = { lng: 7.01388, lat: 51.45595, bearing: 351.25, datum: 72.4 }
/** St. Johann's east wall where the atrium meets it (OSM's shared nodes); the atrium's wings end HIDE m inside it. */
export const JOINT = { south: [-40.6, -9.5] as XY, north: [-41.2, 11.5] as XY, hide: 0.5 }
export const FINISH = { stone: finish('ruhr-sandstone', 0xc2ab8b), trim: finish('pale-stone', 0xe3d2b2), slate: finish('slate', 0x5f5c59), copper: finish('copper-patina', 0x93c7ab), shade: finish('shaded-stone', 0x897a65) }

// =====================================================================================================================
// THE MINSTER
// =====================================================================================================================
const E = 0, N = 90, W = 180, S = -90
const YS = -8.6, YN = 12.8, RY = 2.1 // nave walls and ridge
const ZE = 14.75, ZR = 18.45 // nave eaves and ridge
const BAYS = [-19.9, -14, -8, -2, 3.9]
const TX = -24.1, TY = 2.03, AP = 4.1 // the octagon: axis and apothem
const T8 = Math.tan(Math.PI / 8), C8 = Math.cos(Math.PI / 8)
type Mats = { stone: Part; trim: Part; slate: Part; cu: Part; win: Part; shade: Part }

export function build(D: boolean): Mats {
  const M: Mats = { stone: new Part(), trim: new Part(), slate: new Part(), cu: new Part(), win: new Part(), shade: new Part() }
  const { stone, trim, slate, cu, win, shade } = M, dark = slate // louvres, bronze and iron share the slate's dark grey
  const K: Kit = { D, wall: stone, trace: trim, win, dark, roof: slate }
  const oct = (cx: number, cy: number, ap: number, z: number) => ring(cx, cy, ap / C8, 8, 22.5, z)

  nave(); westwork(); transept(); choir(); fleche(); atrium(); cloister()
  return M

  // ================================================================ NAVE: five tall windows a side, four cross gables
  function nave() {
    const s1 = faceAt(0, -9.0, S), s2 = faceAt(0, YS, S), n1 = faceAt(0, YN, N), wt = ZE - 0.12
    // south walls: the aisle bay beside the westwork, then the four nave bays
    relief(stone, s1, rect(-27.6, -19.7, 0, wt), 0, netWindow(K, s1, -23.15, 1.32, 6.75, 10.9, 13.4))
    relief(stone, s2, rect(-19.8, 4.2, 0, wt), 0, [-16.95, -11, -5, 1].flatMap((x: number) => netWindow(K, s2, x, 1.2, 6.75, 11.1, 13.4)))
    facing(stone, [[-19.7, -9, 0], [-19.7, YS, 0], [-19.7, YS, wt], [-19.7, -9, wt]], [99, -9, 5])
    // north walls; the lean-to of the cloister covers their feet
    relief(stone, n1, rect(-4.2, 27.6, 0, wt), 0, [-16.95, -11, -5, 1].flatMap((x: number) => netWindow(K, n1, -x, 1.2, 7.4, 11.1, 13.4, 3, 0, false)).concat(netWindow(K, n1, 24.3, 1.1, 7.4, 11.1, 13.3, 3, 0, false)))
    // string course under the windows
    const string = (f: Face, a: number, b: number) => (D ? ext(stone, f, [[-0.05, 6.05], [0.2, 6.2], [0.2, 6.32], [-0.05, 6.66]], a, b, [3]) : ext(stone, f, [[-0.05, 6.1], [0.22, 6.25], [-0.05, 6.66]], a, b, [2]))
    string(s1, -27.6, -19.8); string(s2, -19.8, 3.5)
    const st: XY[] = [[1.85, 6.2], [1.5, 10.6], [1.15, 12.7]]
    for (const x of [-26.85, -19.65, -14.15, -8, -1.95, 4.2]) gabledButtress(K, x < -20 ? s1 : s2, x, 1.4, x < -20 ? st.map(([d, z]: XY): XY => [d - 0.35, z]) : st, 14.1)
    for (const x of [-19.9, -14, -8, -2]) gabledButtress(K, n1, -x, 1.1, D ? [[1.0, 10.6], [0.75, 12.7]] : [[0.9, 12.7]], 13.9, 3)
    if (D) for (const x of [-3.3]) { const p = at(x < -20 ? s1 : s2, x, 0, 0.3); post(cu, p[0], p[1], 0.07, 0.07, 3.0, ZE - 0.2, 0, '') } // downpipes

    // the roof: a long saddle, and over each bay a cross gable hipped at the eaves
    const g = 0.32, ov = 0.38, ze = ZE, th = 0.26, X1 = 8.4
    for (const s of [-1, 1]) {
      const yw = s < 0 ? YS : YN, ye = yw + s * ov, yh = yw - s * 2.1, up = (x: number): V3 => [x, ye, 999]
      const mid = [0, 1, 2, 3].map((i: number) => (BAYS[i] + BAYS[i + 1]) / 2), A = mid.map((x: number): V3 => [x, RY, ZR]), H = mid.map((x: number): V3 => [x, yh, ZR - 0.25])
      const el = (i: number): V3 => [BAYS[i] + g, ye, ze], er = (i: number): V3 => [BAYS[i + 1] - g, ye, ze]
      for (let i = 0; i < 4; i++) {
        const T: [V3[], V3][] = [[[A[i], el(i), H[i]], [0.94, 0, 0]], [[A[i], H[i], er(i)], [-0.94, 0, 0]], [[H[i], el(i), er(i)], [0, -s, 0]]]
        for (const [q, dir] of T) { facing(cu, q, up(mid[i])); if (D) rib(q, dir) }
      }
      const valley = (q: V3[]) => { facing(cu, q, up(q[0][0])); if (D) rib(q, [0, -s, 0]) }
      for (let i = 0; i < 3; i++) valley([A[i], er(i), el(i + 1), A[i + 1]])
      valley([[-20.6, RY, ZR], [-20.6, ye, ze], el(0), A[0]])
      valley([A[3], er(3), [4.6, ye, ze], [X1, RY, ZR]])
      const x0 = s < 0 ? -19.66 : -19.9, x1 = 3.9
      facing(cu, [[x0, ye, ze - th], [x1, ye, ze - th], [x1, ye, ze], [x0, ye, ze]], [0, ye + s * 9, ze])
      facing(cu, [[x0, yw, ze - th], [x1, yw, ze - th], [x1, ye, ze - th], [x0, ye, ze - th]], [0, ye, -99])
      // the roof's west edge beside the octagon stands on a low wall
      facing(cu, [[-20.6, RY, ZR], [-20.6, ye, ze], [-20.6, ye, 14.2], [-20.6, RY, 14.2]], [-99, RY, 15])
    }
    /** Seams along the steepest line nearest to a plan direction. */
    function rib(q: V3[], d: V3) {
      let n = cross(sub(q[1], q[0]), sub(q[2], q[0])); const l = Math.hypot(...n) * (n[2] < 0 ? -1 : 1); n = [n[0] / l, n[1] / l, n[2] / l]
      const k = -(n[0] * d[0] + n[1] * d[1]) / n[2], h = Math.hypot(d[0], d[1], k); seams(cu, q, [d[0] / h, d[1] / h, k / h], 0.75)
    }
    // the hipped roofs of the two bays beside the westwork
    for (const [y0, y1, yr, zr] of [[-9.0, -3.3, -6.15, 18.25], [7.7, YN, 10.25, 17.8]] as [number, number, number, number][]) {
      const a: V3 = [-25.5, yr, zr], b: V3 = [-21.9, yr, zr], x0 = -27.7, x1 = -19.9
      roofOver(cu, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], [a, b, b, a], ze, { ov })
      if (D) { rib([[x0 - ov, y0 - ov, ze], [x1 + ov, y0 - ov, ze], b, a], [0, 1, 0]); rib([[x1 + ov, y1 + ov, ze], [x0 - ov, y1 + ov, ze], a, b], [0, -1, 0]); rib([[x0 - ov, y1 + ov, ze], [x0 - ov, y0 - ov, ze], a], [1, 0, 0]) }
    }
    // west walls of those bays, over the atrium's roofs
    const fw = faceAt(-27.6, 0, W)
    relief(stone, fw, rect(4.4, 9.0, 0, wt), 0, []); relief(stone, fw, rect(-YN, -8.2, 0, wt), 0, [])
    if (D) for (const [a, b] of [[4.4, 9.0], [-YN, -8.2]] as XY[]) box(stone, fw, a, b, ZE - 0.75, ZE - 0.3, -0.02, 0.16, 't')
    if (D) for (const [f, a, b] of [[s1, -27.6, -19.8], [s2, -19.8, 3.5], [n1, -3.6, 27.6]] as [Face, number, number][]) box(stone, f, a, b, ZE - 0.62, ZE - 0.27, -0.02, 0.16, 't')
  }

  // ================================================================ WESTWORK: front, two stair turrets, octagon
  function westwork() {
    const xu = -28.27, xl = -28.6, y0 = -1.9, y1 = 5.96
    const up = faceAt(xu, TY, W), lo = faceAt(xl, TY, W)
    // the upper front: a triforium under a biforium
    relief(stone, up, rect(TY - y1, TY - y0, 12.6, 19.0), 0, [
      coupled(K, up, { c: 0, hw: 0.98, z0: 14.1, zt: 16.2, zl: 15.35, lights: 3, slats: D ? 5 : 0 }),
      coupled(K, up, { c: 0, hw: 0.68, z0: 17.3, zt: 19.0 - 0.12, zl: 18.45, slats: D ? 4 : 0 }),
    ])
    for (const [y, a] of [[y0, S], [y1, N]] as XY[]) { const f = faceAt((xu + TX) / 2, y, a), h = (TX - xu) / 2; plane(stone, f, rect(-h, h, 13.5, 19.0), 0) }
    facing(cu, [[xu - 0.12, y0, 18.98], [TX, y0, 19.05], [TX, y1, 19.05], [xu - 0.12, y1, 18.98]], [TX, 0, 99])
    ext(slate, up, [[-0.3, 18.85], [0.12, 18.85], [0.12, 18.98], [-0.3, 19.0]], TY - y1 - 0.09, TY - y0 + 0.09, [2, 3])
    ledge(stone, up, -3.2, 3.2, 13.9, 0.18, 0.3)
    // the lower front, a step forward: arcaded frieze, round windows, twin window, blind arches at the foot
    const h = 3.65, cuts: Cut[] = []
    for (const s of [-1, 1]) {
      cuts.push({ p: rect(s * 0.56 - 0.34, s * 0.56 + 0.34, 10.3, 11.35), d: -0.4, m: win, side: trim })
      cuts.push({ p: roundArch(s * 0.76, 0.24, 8.0, 8.95, D ? 4 : 2), d: -0.4, m: win, side: trim })
    }
    if (D) for (const s of [-1, 1]) cuts.push({ p: disc(s * 2.42, 11.75, 0.3, 12), d: -0.35, m: win, side: trim })
    if (D) for (const [u, w, z] of [[-1.98, 0.86, 5.35], [0, 0.88, 5.6], [1.98, 0.86, 5.35]] as V3[]) cuts.push({ p: arch(u, w, 3.1, z - w, z, D ? 7 : 2), d: -0.4, in: D && !u ? [{ p: roundArch(0, 0.45, 3.9, 5.0, 5), d: -0.7, m: win, side: trim }] : [] })
    if (D) { // the field between the corner strips lies back under five round arches on corbels
      const field: XY[] = [[-2.9, 6.5], [2.9, 6.5]], up6 = cuts.filter((c: Cut) => c.p[0][1] > 6.4 || c.p.length === 12), foot = cuts.filter((c: Cut) => !up6.includes(c))
      for (let i = 2; i >= -2; i--) for (let j = 0; j <= 10; j++) field.push([i * 1.2 + 0.5 * Math.cos((Math.PI * j) / 10), 11.85 + 0.5 * Math.sin((Math.PI * j) / 10)])
      for (let i = -2; i < 2; i++) box(stone, lo, (i + 0.5) * 1.2 - 0.12, (i + 0.5) * 1.2 + 0.12, 11.62, 11.86, -0.19, 0.06)
      cuts.length = 0; cuts.push({ p: field, d: -0.17, in: up6 }, ...foot)
    }
    relief(stone, lo, [[-h, 0], [h, 0], [h, 12.95], [-h, 12.95]], 0, cuts)
    if (D) {
      for (const u of [-0.56, 0.56]) for (const p of [rect(u - 0.5, u + 0.5, 11.35, 11.52), rect(u - 0.5, u + 0.5, 10.13, 10.3)]) plate(trim, lo, p, -0.19, -0.05)
      for (const u of [-3.0, -0.98, 0.98, 3.0]) box(trim, lo, u - 0.16, u + 0.16, 4.2, 4.42, -0.02, 0.12)
    }
    ext(stone, lo, [[-0.02, 6.12], [0.14, 6.12], [0.14, 6.19], [-0.02, 6.3]], -h, h, [3])
    ext(slate, lo, [[-0.5, 12.92], [0.16, 12.92], [0.16, 13.0], [-0.5, 13.4]], -h - 0.02, h + 0.02, [3])
    // behind and beside the octagon: a low copper deck between the bays' roofs
    facing(cu, [[-27.6, -4.2, 14.95], [-20.6, -4.2, 14.95], [-20.6, 8.6, 14.95], [-27.6, 8.6, 14.95]], [TX, 0, 99])

    // the octagon
    const Z0 = 19.55, ZC = 23.05, ZO = 23.95
    for (let k = 0; k < 8; k++) {
      const f = faceAt(TX, TY, 45 * k), w = AP * T8
      relief(stone, f, rect(-w, w, k === 4 ? 18.9 : 14.5, 23.4), AP, [coupled(K, f, { c: 0, hw: 0.93, z0: 20.25, zt: 22.65, zl: 21.95, oc: true, slats: D ? 7 : 0 }, AP)])
      if (D) for (const s of [-1, 1]) { // pilasters either side of each corner
        const u = s * (w - 0.3), p = 0.13
        box(stone, f, u - 0.24, u + 0.24, Z0 + 0.1, ZC - (D ? 0.5 : 0), AP - 0.02, AP + p, 'tb')
        if (D) { box(stone, f, u - 0.3, u + 0.3, Z0 + 0.02, Z0 + 0.24, AP - 0.02, AP + p + 0.07, 'b'); const c: XY[] = [[AP - 0.02, ZC - 0.5], [AP + p + 0.02, ZC - 0.5], [AP + p + 0.13, ZC - 0.08], [AP + p + 0.13, ZC], [AP - 0.02, ZC]]; ext(trim, f, c, u - 0.3, u + 0.3, [4]) }
      }
      if (D) surround(K, f, roundArch(0, 0.93, 20.25, 22.65, 7), 0.18, AP, stone)
    }
    const O = (a: number, z: number) => oct(TX, TY, a, z)
    stone.loft(D ? [O(AP - 0.02, Z0 - 0.3), O(AP + 0.17, Z0 - 0.15), O(AP + 0.17, Z0), O(AP - 0.02, Z0 + 0.12)] : [O(AP - 0.02, Z0 - 0.35), O(AP + 0.17, Z0), O(AP - 0.02, Z0 + 0.12)])
    stone.loft(D ? [O(AP - 0.02, ZC), O(AP + 0.17, ZC), O(AP + 0.17, ZC + 0.18), O(AP + 0.08, ZC + 0.22), O(AP + 0.08, ZC + 0.5), O(AP + 0.3, ZC + 0.72)] : [O(AP - 0.02, ZC - 0.1), O(AP + 0.16, ZC), O(AP + 0.28, ZC + 0.72)])
    cu.cap(O(AP + 0.55, ZO - 0.22), false); cu.loft([O(AP + 0.55, ZO - 0.22), O(AP + 0.6, ZO), O(0.17, 32.95)]); cu.cap(O(0.17, 32.95), true)
    if (D) for (let k = 0; k < 8; k++) { const a = O(AP + 0.6, ZO), b = O(0.17, 32.95), j = (k + 1) % 8, f = faceAt(0, 0, 45 * k + 45), l = Math.hypot(AP + 0.43, 9); seams(cu, [a[k], a[j], b[j], b[k]], [(-f.nx * (AP + 0.43)) / l, (-f.ny * (AP + 0.43)) / l, 9 / l], 1.0) }
    ball(cu, TX, TY, 33.25, 0.4, D ? 10 : 5, 0.8)
    crossOn(dark, TX, TY, 33.45, 35.5, 1.15, D ? 0.13 : 0.17, 100, true, D)

    // the stair turrets
    for (const cy of [6.75, -2.8]) {
      const cx = -27.45, R = 1.72, U = 1.62, o = (a: number, z: number) => oct(cx, cy, a, z)
      stone.loft(D ? [o(R, 0), o(R, 14.55), o(R + 0.1, 14.62), o(R + 0.1, 14.75), o(U, 14.95), o(U, 18.2), o(U + 0.1, 18.27), o(U + 0.1, 18.4), o(U - 0.02, 18.52)] : [o(R, 0), o(R + 0.08, 14.7), o(U, 14.95), o(U, 18.5)])
      for (let k = 0; k < 8; k++) {
        const f = faceAt(cx, cy, 45 * k), w = U * T8
        const hid = !D && k === (cy > TY ? 7 : 1) // turned to the octagon
        relief(stone, f, rect(-w, w, 18.5, 20.1), U, hid ? [] : [coupled(K, f, { c: 0, hw: D ? 0.4 : 0.42, z0: 18.68, zt: 19.78, zl: 19.45, deep: 0.4 }, U)])
        // slits up the stair, turn by turn
        if (D && f.nx < 0.1) for (const z of [[16.3], [12.4, 7.0], [16.0, 9.6], [11.2, 4.6], [11.0]][(k + 3) % 5]) { const q = z > 14.9 ? U : R; slit(f, z, q) }
      }
      stone.loft(D ? [o(U - 0.02, 19.82), o(U + 0.09, 19.88), o(U + 0.09, 20.02), o(U + 0.2, 20.12)] : [o(U - 0.02, 19.85), o(U + 0.2, 20.1)])
      cu.cap(o(U + 0.36, 20.02), false)
      cu.loft(D ? [o(U + 0.36, 20.02), o(U + 0.4, 20.18), o(1.2, 21.25), o(0.12, 24.3)] : [o(U + 0.36, 20.02), o(U + 0.4, 20.18), o(0.12, 24.3)]); cu.cap(o(0.12, 24.3), true)
      ball(cu, cx, cy, 24.5, 0.22, D ? 8 : 4)
      if (D) for (let i = 0; i < 6; i++) { const a = (Math.PI * i) / 3; post(cu, cx + 0.17 * Math.cos(a), cy + 0.17 * Math.sin(a), 0.035, 0.035, 24.6, 24.86, 60 * i) }
    }
    function slit(f: Face, z: number, q: number) { // a narrow window: a thin raised frame, dark within
      const a = roundArch(0, 0.14, z, z + 1.1, 3), b = roundArch(0, 0.21, z - 0.08, z + 1.17, 3)
      plane(stone, f, b, q + 0.12, [a.map(([u, v]: XY, i: number): XY => [u, i < 2 ? v + 0.001 : v])]); rim(stone, f, b, q - 0.02, q + 0.12); rim(stone, f, a, q + 0.06, q + 0.12, true); plane(dark, f, a, q + 0.065)
    }
  }

  // ================================================================ TRANSEPT
  function transept() {
    const x0 = 3.6, x1 = 18.3, y0 = -7.9, y1 = 16.9, ze = 14.95, zt = ze - 0.12, cx = 10.95, zr = 21
    const s = faceAt(0, y0, S), n = faceAt(0, y1, N), w = faceAt(x0, 0, W), e = faceAt(x1, 0, E)
    const lancet = (f: Face, u: number, z0: number, z1: number, hw: number): Cut => ({ p: roundArch(u, hw, z0, z1, D ? 5 : 3), d: -0.4, m: win, side: trim })
    relief(stone, s, rect(x0, x1, 0, zt), 0, [lancet(s, 7.0, 8.7, 11.4, 0.45), { p: arch(13.7, 0.65, 8.3, 9.6, 10.9, D ? 5 : 2), d: -0.4, m: win, side: trim }])
    if (D) bar(trim, s, [13.7, 8.3], [13.7, 10.5], 0.12, -0.4, -0.22, false)
    relief(stone, n, rect(-x1, -x0, 0, zt), 0, [])
    relief(stone, w, rect(-y1, -12.6, 0, zt), 0, [])
    relief(stone, e, rect(y0, -4.8, 0, zt), 0, []); relief(stone, e, rect(9.8, y1, 0, zt), 0, [])
    facing(stone, [[4.2, YS, 0], [4.2, y0 + 0.02, 0], [4.2, y0 + 0.02, zt], [4.2, YS, zt]], [99, y0, 5]) // the step from the nave's wall
    // the moulded cornice
    const band = (f: Face, a: number, b: number) => (D ? ext(stone, f, [[-0.02, ze - 1.0], [0.12, ze - 0.9], [0.12, ze - 0.62], [0.3, ze - 0.42], [0.3, ze - 0.24], [-0.02, ze - 0.24]], a, b, [4, 5]) : ext(stone, f, [[-0.02, ze - 0.85], [0.26, ze - 0.45], [0.26, ze - 0.24], [-0.02, ze - 0.24]], a, b, [2, 3]))
    band(s, x0, x1); band(n, -x1, -x0); band(w, -y1, -12.9); band(e, y0, -5.1); band(e, 10.1, y1)
    roofOver(slate, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], [[cx, -5.5, zr], [cx, -5.5, zr], [cx, 14.4, zr], [cx, 14.4, zr]], ze, { ov: 0.42 })
    post(slate, cx + 0.5, -4.9, 0.75, 0.45, 19.4, 21.75, 0, 't') // chimney at the south end of the ridge
  }

  // ================================================================ CHOIR (outline and roof from OSM, DOP and DOM; east windows from the interior photos and the 2014 aerial)
  function choir() {
    const x0 = 18.0, x1 = 27.8, y0 = -4.95, y1 = 9.9, ze = 14.8, zt = ze - 0.12, yr = 2.47
    const s = faceAt(0, y0, S), n = faceAt(0, y1, N), e = faceAt(x1, 0, E)
    relief(stone, s, rect(x0, x1, 0, zt), 0, [])
    relief(stone, n, rect(-x1, -x0, 0, zt), 0, [])
    relief(stone, e, rect(y0, y1, 0, zt), 0, [-2.4, 7.35].flatMap((v: number) => netWindow(K, e, v, 0.78, 6.4, 11.5, 13.0, 2, 0, false)))
    // the middle of the east wall stands a little forward under its own small roof
    const m = faceAt(28.4, 0, E)
    relief(stone, m, rect(0.4, 4.6, 0, 14.6), 0, netWindow(K, m, 2.4, 1.45, 6.2, 11.0, 13.8, 4, 0, false))
    for (const [y, a] of [[0.4, S], [4.6, N]] as XY[]) plane(stone, faceAt(28.1, y, a), a === S ? rect(-0.35, 0.3, 0, 14.6) : rect(-0.3, 0.35, 0, 14.6), 0)
    const ra: V3 = [26.2, 2.4, 17.8], rb: V3 = [27.4, 2.4, 17.6], ec = (y: number): V3 => [28.75, y, 14.75], ew = (y: number): V3 => [28.05, y, 14.95]
    for (const [q, o] of [[[ra, rb, ec(6.1), ew(6.1)], N], [[ra, rb, ec(-1.2), ew(-1.2)], S], [[rb, ec(6.1), ec(-1.2)], E]] as [V3[], number][]) { void o; facing(slate, q, [27, 2.4, 99]) }
    facing(slate, [ec(6.1), ec(-1.2), [28.75, -1.2, 14.5], [28.75, 6.1, 14.5]], [99, 2, 14]); facing(slate, [[28.75, -1.2, 14.5], [28.75, 6.1, 14.5], [27.7, 6.1, 14.5], [27.7, -1.2, 14.5]], [28, 2, -99])
    for (const y of [-1.2, 6.1]) facing(slate, [ec(y), ew(y), [28.05, y, 14.5], [28.75, y, 14.5]], [28, y * 99, 14])
    for (const [f, a, b] of [[s, x0, x1], [n, -x1, -x0], [e, y0, y1]] as [Face, number, number][]) if (D) ext(stone, f, [[-0.02, ze - 0.8], [0.2, ze - 0.45], [0.2, ze - 0.24], [-0.02, ze - 0.24]], a, b, [2, 3])
    roofOver(slate, [[11, y0], [x1, y0], [x1, y1], [11, y1]], [[11, yr, 20.85], [24.2, yr, 20.85], [24.2, yr, 20.85], [11, yr, 20.85]], ze, { ov: 0.4, open: [3] })
    const st: XY[] = D ? [[1.3, 5.5], [1.05, 9.8]] : [[1.15, 9.8]]
    const b = (f: Face, u: number) => buttress(K, f, u, 1.05, st, 12.4)
    b(s, 21.6); b(s, 27.3); b(n, -21.65); b(n, -27.3); b(e, 9.4); b(e, 5.25); b(e, -0.25); b(e, -4.4)
  }

  // ================================================================ FLECHE on the crossing
  function fleche() {
    const x = 10.95, y = 2.6, o = (q: number, z: number) => ring(x, y, q, 8, 22.5, z)
    cu.loft([o(1.2, 18.2), o(1.12, 20.6), o(1.34, 20.75), o(1.34, 20.95)]); cu.cap(o(1.34, 20.95), true)
    lanternStage(cu, dark, x, y, 1.14, 20.95, 23.1, 1.3, D)
    lanternStage(cu, dark, x, y, 0.95, 23.4, 25.05, 1.1, D)
    lanternStage(cu, dark, x, y, 0.78, 25.35, 26.7, 0.88, D)
    cu.loft([o(0.66, 26.98), o(0.09, 34.7)]); cu.cap(o(0.09, 34.7), true)
    ball(trim, x, y, 34.9, 0.19, D ? 6 : 4)
    crossOn(trim, x, y, 35.0, 36.25, 0.62, D ? 0.09 : 0.13, 98, false, D)
  }

  // ================================================================ ATRIUM: a wing either side of the court, between westwork and St. Johann
  function atrium() {
    const G = 3.6, h = JOINT.hide
    // south wing: the entrance from Burgplatz between blind arches
    {
      const a: XY = [-40.6 - h, -9.5], b: XY = [-27.5, -9.0], f = edgeFace(a, b), u = (x: number) => x - f.x, zp = G + 2.05
      const cuts: Cut[] = [-5.75, -4.35, -2.95, 2.75, 4.2, 5.6].map((v: number): Cut => ({ p: roundArch(u(-34.05) + v, 0.5, zp + 0.05, G + 4.5, D ? 6 : 2), d: -0.22 }))
      const c = u(-34.05), z = G + 2.5, r = 1.2
      // bronze tympanum over the way in, which leads through the walk to the court
      const floor = 3.66, door = rect(c - r + 0.09, c + r - 0.09, floor, z - 0.06)
      cuts.push({ p: roundArch(c, r, floor, z + r, D ? 10 : 4), d: -0.3, m: dark, side: stone, in: [D ? { p: door, d: -0.8, open: true, side: stone } : { p: door, d: -1.2, m: shade }] })
      relief(stone, f, rect(-f.half, f.half, 0, 8.85), 0, cuts)
      if (D) {
        plate(dark, f, disc(c, z + 0.72, 0.17, 8), -0.32, -0.22); plate(dark, f, [[c - 0.24, z + 0.08], [c + 0.24, z + 0.08], [c + 0.14, z + 0.6], [c - 0.14, z + 0.6]], -0.32, -0.21) // the seated Christ
        for (const s of [-1, 1]) bar(dark, f, [c + s * 0.12, z + 0.5], [c + s * 0.42, z + 0.4], 0.1, -0.31, -0.22)
        for (const s of [-1, 1]) ext(dark, f, [[-1.85, floor + 0.06], [-0.82, floor + 0.06], [-0.82, z - 0.08], [-1.85, z - 0.08]], c + s * 1.17 - 0.04, c + s * 1.17 + 0.04) // the two leaves, open
        for (let i = 0; i < 25; i += 2) { const t = (Math.PI * (i + 0.5)) / 25, w = Math.PI / 25 / 2; plate(trim, f, [[c + r * Math.cos(t - w), z + r * Math.sin(t - w)], [c + (r + 0.36) * Math.cos(t - w), z + (r + 0.36) * Math.sin(t - w)], [c + (r + 0.36) * Math.cos(t + w), z + (r + 0.36) * Math.sin(t + w)], [c + r * Math.cos(t + w), z + r * Math.sin(t + w)]], -0.02, 0.1) }
        for (const s of [-1, 1]) box(trim, f, c + s * (r + 0.17) - 0.23, c + s * (r + 0.17) + 0.23, z - 0.16, z - 0.01, -0.02, 0.13)
      } else strip(trim, f, Array.from({ length: 5 }, (_: unknown, i: number): XY => [c + (r + 0.17) * Math.cos((Math.PI * i) / 4), z + (r + 0.17) * Math.sin((Math.PI * i) / 4)]), 0.34, -0.02, 0.1, false, true)
      ledge(stone, f, -f.half + h, c - r - 0.05, zp, 0.12, 0.2); ledge(stone, f, c + r + 0.05, f.half - 0.9, zp, 0.12, 0.2)
      const q: XY = [-40.9 - h, -3.2], p: XY = [-28.2, -2.72]
      walk(f, 0.8, court(p, q, floor), [door], floor)
      const ridge = (v: XY): V3 => [v[0], v[1] + 3.05, 11.75]
      roofOver(slate, [a, b, p, q], [ridge(a), ridge(b), ridge(b), ridge(a)], 9.0, { ov: 0.3, open: [1, 3] })
      gable([a, q], ridge(a), 9.24, -1)
      if (D) lead(a, b, p, q, ridge)
    }
    // north wing
    {
      const a: XY = [-41.35, 11.5], b: XY = [-27.5, 12.0], f = edgeFace(b, a) // its eaves stop at St. Johann's corner
      // the way out to the north, under a round arch (photos c22 and c43 look west: its place is measured there)
      const c = -(-34.72 - f.x), g = 3.36, way = roundArch(c, 0.86, g, 6.1, D ? 8 : 3)
      relief(stone, f, rect(-f.half, f.half, 0, 8.85), 0, [D ? { p: roundArch(c, 1.04, g, 6.36, 8), d: -0.22, in: [{ p: way, d: -0.6, open: true }] } : { p: way, d: -0.5, m: shade }])
      if (D) for (const s of [-1, 1]) ext(dark, f, [[-1.5, g + 0.06], [-0.6, g + 0.06], [-0.6, 5.9], [-1.5, 5.4]], c + s * 0.95 - 0.04, c + s * 0.95 + 0.04) // its bronze leaves, open
      const p: XY = [-41.1 - h, 5.45], q: XY = [-28.3, 5.85]
      walk(f, 0.6, court(p, q, g), [way], g, [-41.22, -41.36])
      const ridge = (v: XY): V3 => [v === a ? -41.475 : v[0], v[1] - 3.1, 11.6]
      roofOver(slate, [p, q, b, a], [ridge(a), ridge(b), ridge(b), ridge(a)], 9.0, { ov: 0.3, open: [1, 3] })
      gable([p, a], ridge(a), 9.24, -1)
      if (D) lead(p, q, b, a, (v: XY) => ridge(v === p ? a : v === q ? b : v))
    }
    /** Lead rolls on a wing's two slopes; a-b and c-d are its eaves, b and c at the same end. */
    function lead(a: XY, b: XY, c: XY, d: XY, ridge: (v: XY) => V3) {
      for (const [u, v] of [[a, b], [c, d]]) {
        const f = edgeFace(u, v), e = (w: XY): V3 => [w[0] + f.nx * 0.3, w[1] + f.ny * 0.3, 9.0], r0 = ridge(u === c ? b : u), r1 = ridge(v === d ? a : v)
        seams(slate, [e(u), e(v), r1, r0], null, 0.8)
      }
    }
    /** The wing's west end, inside St. Johann. */
    function gable([p, q]: XY[], t: V3, z: number, s: number) { const i = D ? 0.22 : 0; facing(stone, [[p[0] + i, p[1], 0], [q[0] + i, q[1], 0], [q[0] + i, q[1], z], [t[0] + i, t[1], t[2]], [p[0] + i, p[1], z]], [s * 999, 0, 5]) }
    /** The wall to the court: a narrow blind arch by St. Johann, then four wide round arches on columns under an arched frieze (photos c22, c43), with the walk behind. */
    function court(a: XY, b: XY, g: number): { f: Face & { half: number }; open: XY[] } {
      const f = edgeFace(a, b), n = 4, U = (x: number) => (x - f.x) / -f.ny, w = 2.5, u0 = Math.min(U(-39.54), U(-29.54)), r = w / 2 - 0.17, zi = 6.6 // columns measured in photo c22
      const k = D ? 10 : 3, open: XY[] = [[u0 + 0.17, g], [u0 + w * n - 0.17, g]]
      for (let i = n - 1; i >= 0; i--) for (let j = 0; j <= k; j++) open.push([u0 + w * (i + 0.5) + r * Math.cos((Math.PI * j) / k), zi + r * Math.sin((Math.PI * j) / k)])
      if (!D) relief(stone, f, rect(-f.half, f.half, 0, 8.85), 0, [{ p: open, d: -1.4, m: shade }])
      else { // the wall lies back under a row of little round arches on corbels
        const m = 17, e = f.half - 0.3, v = (2 * e) / m, q = v / 2 - 0.08, field: XY[] = [[-e + 0.08, 0], [e - 0.08, 0]]
        for (let i = m - 1; i >= 0; i--) for (let j = 0; j <= 8; j++) field.push([-e + v * (i + 0.5) + q * Math.cos((Math.PI * j) / 8), 7.98 + q * Math.sin((Math.PI * j) / 8)])
        relief(stone, f, rect(-f.half, f.half, 0, 8.85), 0, [{ p: field, d: -0.13, in: [{ p: open, d: -0.6, open: true }, { p: roundArch(U(-40.27), 0.33, g, 7.2, 5), d: -0.3 }] }])
        for (let i = 1; i < m; i++) box(stone, f, -e + v * i - 0.11, -e + v * i + 0.11, 7.83, 7.99, -0.15, 0.05)
      }
      for (let i = D ? 0 : 1; i < (D ? n + 1 : n); i++) {
        const p = at(f, u0 + w * i + (i ? (i < n ? 0 : -0.5) : 0.5), 0, D ? -0.36 : -0.38), deg = (Math.atan2(f.ny, f.nx) * 180) / Math.PI
        if (!D) { post(trim, p[0], p[1], 0.3, 0.3, g, zi + 0.01, deg, ''); continue }
        post(trim, p[0], p[1], 0.4, 0.4, zi - 0.16, zi, deg); post(trim, p[0], p[1], 0.24, 0.24, zi - 0.62, zi - 0.16, deg, '', 1.6)
        for (const [q, z0, z1] of [[0.27, g + 0.4, zi - 0.6], [0.36, g + 0.18, g + 0.42]] as V3[]) { trim.loft([ring(p[0], p[1], q, 10, 0, z0), ring(p[0], p[1], q, 10, 0, z1)]); trim.cap(ring(p[0], p[1], q, 10, 0, z1), true) }
        post(trim, p[0], p[1], 0.42, 0.42, g - 0.02, g + 0.2, deg, 't')
      }
      return { f, open }
    }
    /** The covered walk between the outer wall (inner side at depth `t`) and the arcade: walls, ceiling and paving in shaded stone. */
    function walk(o: Face & { half: number }, t: number, c: { f: Face & { half: number }; open: XY[] }, doors: XY[][], g: number, [xo, xc]: XY = [-40.86, -40.86]) {
      if (!D) return
      const top = 7.76, back = (f: Face, d: number): Face => { const p = at(f, 0, 0, -d); return { x: p[0], y: p[1], nx: -f.nx, ny: -f.ny } }
      const flip = (p: XY[]): XY[] => { const m = p.map(([u, z]: XY): XY => [-u, z]); return [m[1], m[0], ...m.slice(2).reverse()] }
      plane(shade, back(o, t), rect(-o.half, o.half, 0, top), 0, doors.map(flip)); plane(shade, back(c.f, 0.6), rect(-c.f.half, c.f.half, 0, top), 0, [flip(c.open)])
      const line = (f: Face, d: number, x: number, z: number): V3 => { const p = at(f, 0, z, -d), k = (x - p[0]) / -f.ny; return at(f, k, z, -d) } // the wall's inner side at a given x
      for (const [z, s] of [[top, -99], [g, 99]] as XY[]) facing(shade, [line(o, t, -41.4, z), line(o, t, -27.6, z), line(c.f, 0.6, -27.6, z), line(c.f, 0.6, -41.4, z)], [-34, 0, s])
      for (const [f, d] of [[o, t], [c.f, 0.6]] as [Face & { half: number }, number][]) { // the walls' west ends, inside St. Johann
        const u = at(f, f.half, 0)[0] < at(f, -f.half, 0)[0] ? f.half : -f.half
        facing(stone, [at(f, u, 0, 0), at(f, u, 0, -d - 0.02), at(f, u, 8.85, -d - 0.02), at(f, u, 8.85, 0)], [-999, 0, 5])
      }
      facing(shade, [line(o, t, xo, 0), line(c.f, 0.6, xc, 0), line(c.f, 0.6, xc, top), line(o, t, xo, top)], [0, 0, 5]) // the west end: a hair inside St. Johann's east wall
    }
  }

  // ================================================================ CLOISTER: four walks round a garden, the north nave wall over the south one
  function cloister() {
    const g = 1.15
    const inn: XY[] = [[-21.8, 16.5], [0.1, 16.9], [-0.2, 39.1], [-22.5, 37.8]], out: XY[] = [[-25.3, 12.6], [2.4, 12.6], [2.3, 42.0], [-26.2, 42.5]]
    const zi = [5.0, 4.0, 4.2, 5.35], zo = [6.3, 4.7, 4.75, 5.35]
    // garden fronts
    const count = [6, 7, 6, 7]
    for (let i = 0; i < 4; i++) {
      const f = edgeFace(inn[(i + 1) % 4], inn[i]), n = count[i], w = (2 * f.half - 0.9) / n, cuts: Cut[] = []
      const zt = Math.min(zi[i] - 0.42, g + 3.45), hw = Math.min(w / 2 - 0.42, 1.15)
      for (let k = 0; k < n; k++) {
        const c = -f.half + 0.45 + w * (k + 0.5), zs = zt - hw * 1.25
        if (!D) { cuts.push({ p: arch(c, hw, g + 0.55, zs, zt, 1), d: -0.5, m: shade }); continue }
        // solid bars before a dark opening: two pointed lights under an open circle (photos kv9, km), plain pairs on colonnettes in the east walk (k2)
        const l = hw / 2, zl = i === 1 ? zt - 0.5 : zt - 1.08 * hw, zp = zl - l * 1.15, a0 = -0.6, a1 = -0.3
        cuts.push({ p: arch(c, hw, g + 0.5, zs, zt, 5), d: -0.62, m: shade })
        bar(trim, f, [c, g + 0.5], [c, zp + 0.05], i === 1 ? 0.2 : 0.13, a0, a1, false)
        for (const s of [-1, 1]) strip(trim, f, [[c + s * (l + l), zp], [c + s * (l + l * 0.72), zp + (zl - zp) * 0.62], [c + s * l, zl], [c + s * l * 0.28, zp + (zl - zp) * 0.62], [c, zp]].map(([u, v]: number[]): XY => { const m = archHalf(hw, zs, zt, v); return [Math.max(c - m, Math.min(c + m, u)), v] }), 0.12, a0, a1)
        if (i !== 1) strip(trim, f, disc(c, zt - 0.62 * hw, 0.43 * hw, 10), 0.11, a0, a1, true)
        else box(trim, f, c - 0.17, c + 0.17, zp - 0.2, zp + 0.04, a0, a1 + 0.05)
      }
      relief(stone, f, rect(-f.half, f.half, 0, zi[i] - 0.1), 0, cuts)
      if (D) ledge(stone, f, -f.half, f.half, g + 0.5, 0.1, 0.16)
    }
    // outer walls: north to the forecourt, with three grilled openings; the others face neighbours
    const nw = out[3], ne = out[2], fn = edgeFace(ne, nw), xg = -22.3 // the gate's east side
    const u = (x: number) => -(x - fn.x), door = (x: number): Cut => ({ p: arch(u(x), 0.95, 0.75, 2.6, 4.0, D ? 5 : 1), d: -0.45, m: shade })
    relief(stone, fn, rect(-fn.half, u(xg), 0, 4.75), 0, [-1.6, -4.4, -7.2].map(door))
    const slab = (f: Face, a: number, b: number, z: number) => ext(cu, f, [[-0.5, z - 0.12], [0.16, z - 0.12], [0.16, z], [-0.5, z + 0.12]], a, b)
    slab(fn, -fn.half - 0.1, u(xg), 4.82)
    for (const [a, b, z] of [[out[1], out[2], 4.74], [out[3], out[0], 5.56]] as [XY, XY, number][]) { const f = edgeFace(a, b); relief(stone, f, rect(-f.half, f.half, 0, z - 0.05), 0, []) }
    // roofs: pale copper, falling to the garden (a low saddle over the west walk)
    const y = (q: XY, z: number): V3 => [q[0], q[1], z], o = 0.25, eave = (i: number) => { const f = edgeFace(inn[(i + 1) % 4], inn[i]); return f }
    const quad = (q: V3[]) => { facing(cu, q, [q[0][0], q[0][1], 999]) }
    const drip = (i: number, a: XY, b: XY, z: number) => { const f = eave(i), p = (v: XY, d: number, h: number): V3 => [v[0] + f.nx * d, v[1] + f.ny * d, h]; facing(cu, [p(a, o, z), p(b, o, z), p(b, o, z - 0.2), p(a, o, z - 0.2)], p(a, 99, z)); facing(cu, [p(a, -0.05, z - 0.2), p(b, -0.05, z - 0.2), p(b, o, z - 0.2), p(a, o, z - 0.2)], [0, 25, -99]); return [p(a, o, z), p(b, o, z)] as V3[] }
    const s0: V3[] = drip(0, inn[0], inn[1], zi[0]), e0 = drip(1, inn[1], inn[2], zi[1]), n0 = drip(2, inn[2], inn[3], zi[2]), w0 = drip(3, inn[3], inn[0], zi[3])
    quad([[-25.5, 12.75, zo[0]], s0[0], s0[1], [3.55, 12.75, zo[0]]].slice(0) as V3[]); quad([s0[0], [-25.5, 12.75, zo[0]], [-25.5, 13, 5.2], [-21.8, 16.6, 4.9]])
    quad([s0[1], [3.55, 12.75, zo[0]], [3.55, 16.9, 5.0]])
    quad([e0[0], [2.55, 16.8, zo[1]], [2.45, 42.1, zo[1]], e0[1]])
    quad([n0[1], n0[0], [-0.3, 42.2, zo[2]], [xg, 42.55, zo[2]]]); quad([n0[0], [-0.3, 42.2, zo[2]], [2.45, 42.1, zo[1]], [0, 39, zi[1]]])
    const r0: V3 = [-23.6, 12.8, 6.65], r1: V3 = [-24.4, 40.6, 6.65], we = [y([-25.6, 12.8], 5.45), y([-26.5, 42.8], 5.45)], ee = [w0[1], w0[0], y([-22.35, 42.8], 5.35)] as V3[]
    quad([r0, we[0], we[1], r1]); quad([ee[0], r0, r1, ee[1]]); quad([ee[1], r1, ee[2]]); quad([r1, we[1], ee[2]])
    facing(cu, [we[0], we[1], y([-26.5, 42.8], 5.2), y([-25.6, 12.8], 5.2)], [-99, 20, 5]); facing(cu, [we[1], ee[2], y([-22.35, 42.8], 5.2), y([-26.5, 42.8], 5.2)], [-24, 99, 5]); facing(cu, [ee[2], ee[1], [ee[1][0], ee[1][1], 5.15], y([-22.35, 42.8], 5.2)], [99, 41, 5])
    facing(stone, [y([-22.42, 37.7], 0), y([-22.3, 42.5], 0), y([-22.3, 42.5], 5.25), y([-22.42, 37.7], 5.25)], [99, 40, 3])
    facing(stone, [y([-0.2, 16.88], 0), y([3.6, 16.88], 0), y([3.6, 16.88], 4.96), y([-0.2, 16.88], 4.96)], [2, 99, 3])
    // the gate at the north end of the west walk: a pointed arch under a steep gable, three steps up
    {
      const f = faceAt(-24.25, 42.5, N), hw = 1.95, d = 0.35, c = 0
      relief(stone, f, rect(-hw, hw, 0, 5.5), 0, [{ p: [[-1.5, 0.3], [1.5, 0.3], [1.5, 3.5], [0.85, 5.2], [-0.85, 5.2], [-1.5, 3.5]], d: 0, open: true }])
      const face: XY[] = [[-hw, 0], [hw, 0], [hw, 3.6], [1.62, 3.6], [0, 7.45], [-1.62, 3.6], [-hw, 3.6]]
      const gate: Cut = { p: arch(c, 1.35, 1.05, 2.75, 4.9, D ? 6 : 2), d: d - 0.3, in: [{ p: arch(c, 1.12, 1.05, 2.75, 4.6, D ? 6 : 2), d: d - 1.5, m: dark }] }
      relief(stone, f, face, d, [gate]); rim(stone, f, face, -0.6, d)
      strip(trim, f, [[-1.75, 3.5], [0, 7.62], [1.75, 3.5]], 0.26, -0.55, d + 0.14, false, true)
      const bk = (u: number, z: number, e = -0.6) => at(f, u, z, e), S9 = at(f, 0, 5, -99) // its back, over the walk's roof
      facing(stone, [bk(-1.15, 4.72), bk(1.15, 4.72), bk(0, 7.45)], S9)
      for (const s of [-1, 1]) facing(trim, [bk(s * 1.87, 3.55, -0.55), bk(0, 7.86, -0.55), bk(0, 7.38, -0.55), bk(s * 1.63, 3.45, -0.55)], S9)
      for (const [w, z, e] of [[1.75, 0.62, 1.25], [1.6, 0.84, 0.95], [1.45, 1.05, 0.65]] as V3[]) box(stone, f, -w, w, 0, z, 0.2, e)
      if (D) { for (let i = -3; i <= 3; i++) { const x = i * 0.32; box(slate, f, x - 0.025, x + 0.025, 1.05, 0.8 + 1.95 + 1.85 * Math.sqrt(Math.max(0, 1 - (Math.abs(x) / 1.12) ** 1.6)), d - 0.62, d - 0.56, 'b') } for (const z of [1.5, 2.75, 3.6]) box(slate, f, -1.1 + (z > 3 ? 0.35 : 0), 1.1 - (z > 3 ? 0.35 : 0), z, z + 0.06, d - 0.63, d - 0.55) }
    }
  }
}

/** Floodlit at night (photo eve): the south side of the nave from the ground, the westwork with its roofs, the fleche; transept and choir are dark. */
export const flood = (p: V3, n: V3) => {
  const [x, y, z] = [p[0], p[1], p[2] + Z0]
  if (Math.hypot(x - 10.95, y - 2.6) < 1.7 && z > 20.4) return 0.55
  if (x < -19.5 && z > 14 && y > -4.8 && y < 8.6) return n[2] > 0.95 ? 0.1 : n[1] > 0.5 ? 0.25 : z > 24 ? 0.45 : 0.65
  if (y < -8 && x > -27.8 && x < 4.95 && Math.abs(x - 3.6) > 0.02) return n[2] > 0.5 ? 0.15 : n[1] < -0.5 ? Math.max(0.45, 1 - (z - 3) * 0.045) : 0.3
  if (y < -5 && x < -19.5 && z > 14.4) return 0.35
  if (x < -27.4 && y < -8.6) return 0.3
  return 0
}
const Z0 = 0 // y = 0 in the frame's heights
if (import.meta.main) for (const D of [false, true]) {
  const m = build(D)
  saveModel(D ? `${ID}.detail` : ID, 'Essener Münster', [
    [m.stone, { ...FINISH.stone, floodlight: flood }], [m.trim, { ...FINISH.trim, floodlight: flood }], [m.slate, FINISH.slate], [m.cu, { ...FINISH.copper, floodlight: flood }], [m.shade, FINISH.shade], [m.win, PALETTE.window],
  ], { z0: Z0, maxTris: D ? 40000 : 6500, maxBytes: D ? 1500000 : 250000 })
}
