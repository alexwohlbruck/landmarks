/**
 * St. Reinoldi, the city church of Dortmund, with the glass Reinoldiforum joined to its tower.
 *
 * Frame: x east, y north, z up here (written as +X, -Z, +Y). Plan coordinates count from 7.46766, 51.51474 in the
 * church's own turned frame (bearing 357.1, from the long walls of OSM way/34239929); OX, OY move the origin to the
 * outline's centroid, 7.467636, 51.514751. The real nave is skewed about 1 degree to the choir; one axis is used.
 *
 * Heights count from 84.6 m above sea level. The map draws y = 0 at the lowest ground near the church, 84.1 m, so all
 * but the foot is raised by LIFT = 0.45 m; the GLB is therefore 105.1 m high for a church of 104.65 m.
 *
 * MEASURED (surface model DOM, 1 m grid, Geobasis NRW, dl-de/zero-2-0): platform 39.7; ridges nave 27.8, choir 34.2,
 *   transept 26.2; roof pitches; aisle eaves 12.3 rising to 14.3; sacristy 6.5 to 8.8; forum 7.2. Plan: OSM
 *   (openstreetmap.org, ODbL), checked on the orthophoto DOP.
 * PUBLISHED: total height 104.65 m (Wikidata Q471310, P2048; German Wikipedia gives 104 m). The often quoted 112 m was
 *   the medieval tower that fell in 1661. The present tower top was rebuilt by 1956, with a taller octagon.
 * READ FROM PHOTOS: the hood, lantern, bulb and needle row by row from a long-lens photo from the west, scaled between
 *   the platform and the tip (the 1 m grid reads slender tops too low); shaft width there 13.1 m; window sizes, string
 *   courses, buttress stages, portals, octagon niches and clocks.
 * ESTIMATED: sills of the choir's south windows, the window in the north aisle's west wall, depths of all niches.
 * INVENTED: the plain links between forum, tower and aisle, the time on the clocks (about eight past ten), the hands' lengths.
 * LEFT OUT: ashlar joints, crockets, gutters, the flowing tracery (drawn as an oculus with sub-arches), the kiosk to
 *   the north-west. OSM's 5.6 m wide bump in the south aisle is not in any photo; a buttress stands there instead.
 *
 * COLOURS from sunlit photos: warm sandstone d5b48c / e3c79d, dressed stone paler, slate 686970, patina b1ccaf / a8d2c0.
 * NIGHT: the whole tower, hood and needle are floodlit (two night photos); church and roofs are not. Windows glow.
 *
 * Photos (Wikimedia Commons):
 *   Reinoldikirche von oben.jpg (from the RWE Tower, west-north-west: massing, roofs, tower stages)
 *     https://commons.wikimedia.org/wiki/File:Reinoldikirche_von_oben.jpg
 *     Matrixplay at German Wikipedia, CC BY-SA 2.0 de
 *   Dortmund Reinoldikirche Kirchturm 2018.jpg (tower square on from the west, long lens: outline of hood, lantern, bulb, needle and vane; shaft width)
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Reinoldikirche_Kirchturm_2018.jpg
 *     Unukorno, CC BY 4.0
 *   DO Reinoldikirche Turm.jpg (octagon close up)
 *     https://commons.wikimedia.org/wiki/File:DO_Reinoldikirche_Turm.jpg
 *     ZornigeAmeise2017, CC BY-SA 4.0
 *   Dortmund 4.jpg (tower from the north-north-west)
 *     https://commons.wikimedia.org/wiki/File:Dortmund_4.jpg
 *     kallerna, CC BY-SA 4.0
 *   IMG 1944-retusche.jpg (north-west)
 *     https://commons.wikimedia.org/wiki/File:IMG_1944-retusche.jpg
 *     Mathias Bigge, CC BY-SA 3.0
 *   Reinoldikirche.jpg (south-west, with the forum)
 *     https://commons.wikimedia.org/wiki/File:Reinoldikirche.jpg
 *     Riessdo, CC BY 3.0
 *   Dortmunder Kirchen.jpg (tower from the south)
 *     https://commons.wikimedia.org/wiki/File:Dortmunder_Kirchen.jpg
 *     Lucas Kaufmann, CC BY-SA 4.0
 *   Dortmund1reinoldikierch1.jpg (south side and transept portal)
 *     https://commons.wikimedia.org/wiki/File:Dortmund1reinoldikierch1.jpg
 *     JimHawk, CC BY-SA 3.0
 *   NRW, Dortmund, Altstadt - St. Reinoldi 02.jpg (south side close up)
 *     https://commons.wikimedia.org/wiki/File:NRW,_Dortmund,_Altstadt_-_St._Reinoldi_02.jpg
 *     Островский Александр, Киев, CC BY-SA 3.0
 *   Reinoldikirche 2013 - panoramio.jpg (north-east)
 *     https://commons.wikimedia.org/wiki/File:Reinoldikirche_2013_-_panoramio.jpg
 *     Валерий Дед, CC BY 3.0
 *   Reinoldikirche2.jpg (north side)
 *     https://commons.wikimedia.org/wiki/File:Reinoldikirche2.jpg
 *     Rhein-Main-erleben.de - Artikel Dortmund, CC BY-SA 3.0
 *   Reinoldikirche-Chor-IMG 1949.jpg (choir and sacristy, north)
 *     https://commons.wikimedia.org/wiki/File:Reinoldikirche-Chor-IMG_1949.jpg
 *     Mathias Bigge, CC BY-SA 3.0
 *   Reinoldikirche Dortmund 02.jpg (choir, east)
 *     https://commons.wikimedia.org/wiki/File:Reinoldikirche_Dortmund_02.jpg
 *     H.Helmlechner, CC BY-SA 4.0
 *   Reinoldikirche Dortmund 01.jpg (choir, south-east)
 *     https://commons.wikimedia.org/wiki/File:Reinoldikirche_Dortmund_01.jpg
 *     H.Helmlechner, CC BY-SA 4.0
 *   Reinoldikirche, Dortmund, 09.11.2013 - panoramio (4).jpg (south-east)
 *     https://commons.wikimedia.org/wiki/File:Reinoldikirche,_Dortmund,_09.11.2013_-_panoramio_(4).jpg
 *     Sebastian “sebrem” B…, CC BY-SA 3.0
 *   Reinoldiforum.jpg (the Reinoldiforum)
 *     https://commons.wikimedia.org/wiki/File:Reinoldiforum.jpg
 *     Ralf Schulte-Ladbeck, Architekt, CC BY-SA 4.0
 *   Reinoldikirche in der Nacht. Церковь св.Райнольди ночью - panoramio.jpg (night)
 *     https://commons.wikimedia.org/wiki/File:Reinoldikirche_in_der_Nacht._%D0%A6%D0%B5%D1%80%D0%BA%D0%BE%D0%B2%D1%8C_%D1%81%D0%B2.%D0%A0%D0%B0%D0%B9%D0%BD%D0%BE%D0%BB%D1%8C%D0%B4%D0%B8_%D0%BD%D0%BE%D1%87%D1%8C%D1%8E_-_panoramio.jpg
 *     al_len, CC BY 3.0
 *   St. Reinold's Church, Dortmund.jpg (night)
 *     https://commons.wikimedia.org/wiki/File:St._Reinold%27s_Church,_Dortmund.jpg
 *     Rasulnrasul, CC BY-SA 4.0
 *   Reinoldikirche-1894-Ludorff-IMG 2392.jpg (1894, north-east; before the war, for the choir only)
 *     https://commons.wikimedia.org/wiki/File:Reinoldikirche-1894-Ludorff-IMG_2392.jpg
 *     Albert Ludorff, Public domain
 */
import { ShapeUtils, Vector2 } from 'three'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'dortmund-reinoldikirche'

// =====================================================================================================================
// CHURCH KIT (exported: the other Dortmund churches use it). Everything is drawn on a Face: an upright plane through
// (x, y) with outward normal (nx, ny); u runs to the right as seen from outside, z up, d outwards.
// =====================================================================================================================
export type XY = [number, number]
export type Face = { x: number; y: number; nx: number; ny: number }
/** A niche cut into a face: outline `p`, floor at depth `d` (negative = inwards) in `m`, with further niches `in` it. */
export type Cut = { p: XY[]; d: number; m?: Part; side?: Part; open?: boolean; in?: Cut[] }
/** The parts a church is drawn with, and whether this is the detail model. */
export type Kit = { D: boolean; wall: Part; trace: Part; win: Part; dark: Part; roof: Part }

/** Stand-off of the low model's flat window panels before their wall; bars on them stand at twice this. */
export const PANEL = 0.07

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
 * into the wall with `relief`. The low model draws a flat panel with bold bars on the wall and returns no cuts.
 */
export function traceryWindow(K: Kit, f: Face, o: WindowSpec, face = 0): Cut[] {
  const { D, wall, trace, win } = K, { c, hw, z0, zt } = o, lights = o.lights ?? 2
  const zs = o.zs ?? zt - hw * (o.round ? 1 : 1.65), n = D ? 6 : 4
  const inset = D ? 0.24 : 0, w = hw - inset, top = zt - inset * 1.15, wd = D ? 0.16 : 0.2
  const d0 = face + (D ? -0.52 : PANEL), d1 = face + (D ? -0.34 : 2 * PANEL)
  const hAt = (z: number) => archHalf(w, zs, top, z)
  const B = (a: XY, b: XY, t = wd) => bar(trace, f, a, b, t, d0, d1, false)
  const clampU = (u: number, z: number) => Math.max(c - hAt(z), Math.min(c + hAt(z), u))
  const S = (p: XY[], t = wd, closed = false) => strip(trace, f, closed ? p : p.map(([u, z]: XY): XY => [clampU(u, z), z]), t, d0, d1, closed)
  if (!D) plane(win, f, arch(c, hw, z0, zs, zt, n), face + PANEL)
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
  if (!D) return []
  return [{ p: arch(c, hw, z0 - 0.2, zs, zt, n), d: face - 0.26, in: [{ p: arch(c, w, z0, zs, top, n), d: face - 0.52, m: win }] }]
}
/** A rose window: petals between hub and ring, and a border of small lights. */
export function roseWindow(K: Kit, f: Face, c: number, z: number, r: number, petals: number, face = 0): Cut[] {
  const { D, trace, win } = K, d0 = face + (D ? -0.56 : PANEL), d1 = face + (D ? -0.34 : 2 * PANEL), n = petals * 2, R = D ? r - 0.36 : r, k = 1 / Math.cos(Math.PI / n)
  if (!D) plane(win, f, disc(c, z, r, 16, 0), face + PANEL)
  const rm = R * 0.72, rh = R * 0.2, P = (q: number, i: number): XY => { const a = (Math.PI * 2 * i) / petals; return [c + q * Math.cos(a), z + q * Math.sin(a)] }
  strip(trace, f, disc(c, z, rm, n, 0), D ? 0.17 : 0.24, d0, d1, true)
  strip(trace, f, disc(c, z, rh, D ? petals : 6, 0), D ? 0.17 : 0.24, d0, d1, true)
  if (!D) strip(trace, f, disc(c, z, r, 16, 0), 0.28, face, d1, true)
  for (let i = 0; i < petals; i++) {
    bar(trace, f, P(rh, i), P(rm, i), D ? 0.15 : 0.2, d0, d1, D)
    if (!D) continue
    // round petal heads against the ring, and the border's little arches
    const h = rm * 0.76, q = Math.PI / petals, b = (2 * Math.PI * i) / petals
    strip(trace, f, [-1, -0.62, 0, 0.62, 1].map((t: number): XY => { const a = b + q + q * t * 0.94, s = h + (rm - h) * (1 - t * t) * 0.86; return [c + s * Math.cos(a), z + s * Math.sin(a)] }), 0.12, d0, d1)
    for (const e of [0.5, 1.5]) strip(trace, f, [-1, 0, 1].map((t: number): XY => { const a = b + q * (e + t * 0.5), s = t ? R - 0.02 : rm + 0.14; return [c + s * Math.cos(a), z + s * Math.sin(a)] }), 0.12, d0, d1)
  }
  void k
  return D ? [{ p: disc(c, z, r, 24, 0), d: face - 0.24, in: [{ p: disc(c, z, R, 24, 0), d: face - 0.56, m: win }] }] : []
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

export type Spec = [Part, MaterialSpec]
/** Writes models/<file>.glb, moved by -ox, -oy. `lift` raises all but the foot (y = 0), which then runs into the ground. */
export function saveModel(file: string, title: string, spec: Spec[], ox = 0, oy = 0, lift = 0) {
  for (const [p] of spec) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ox; p.pos[i + 2] += oy; if (p.pos[i + 1] > 0.01) p.pos[i + 1] += lift }
  const bytes = writeGlb(title, spec.filter(([p]: Spec) => p.triangles).map(([part, material]: Spec) => ({ part, material })))
  writeFileSync(join(import.meta.dir, '..', 'models', `${file}.glb`), bytes)
  console.log(file, spec.map(([p, s]: Spec) => `${s.name} ${p.triangles}`).join(', '), 'total', spec.reduce((a: number, [p]: Spec) => a + p.triangles, 0), `${(bytes.length / 1000).toFixed(0)} KB`)
}

// =====================================================================================================================
// ST. REINOLDI
// =====================================================================================================================
// Plan coordinates below are from 7.46766, 51.51474 in the turned frame (x along the church, east; y north); `save`
// moves them to the anchor. Heights are metres over y = 0 (84.6 m a.s.l.).
const OX = -1.59, OY = 1.26
const TX = -31, TY = 0.5 // tower axis
const YC = 0.45 // nave and choir axis
const E = 0, N = 90, W = 180, S = -90

// tower
const PIER = 3.2 // the corner piers' inner edge
const CORE = 5.75 // the recessed middles of the faces
const Z1 = 15.6, Z2 = 27.3, ZSILL = 18.6, ZBEL = 29.2, ZPL = 39.7, ZOCT = 52.9
const OAP = 5.2 // octagon apothem
/** The hood and spire: [height, circumradius] of the octagon, read off the photo t11 row by row. */
const HOOD: XY[] = [[52.85, 6.05], [53.2, 5.45], [53.75, 4.95], [54.35, 5.05], [55.2, 5.45], [56.2, 5.78], [57.3, 5.86], [58.4, 5.74], [59.4, 5.4], [60.2, 4.85], [60.9, 4.2], [61.6, 3.45], [62.2, 2.85], [62.5, 2.62]]
const BULB: XY[] = [[70.75, 2.95], [71.05, 2.45], [71.5, 2.36], [72.0, 2.62], [72.6, 2.84], [73.2, 2.84], [73.8, 2.62], [74.4, 2.18], [74.9, 1.65], [75.25, 1.32]]
const SPIRE: XY[] = [[75.25, 1.32], [79, 1.06], [84, 0.8], [90, 0.5], [95, 0.25], [97.8, 0.13]]
const ZTOP = 104.65

type Mats = { stone: Part; pale: Part; slate: Part; cu: Part; dark: Part; win: Part }

export function build(D: boolean): Mats {
  const M: Mats = { stone: new Part(), pale: new Part(), slate: new Part(), cu: new Part(), dark: new Part(), win: new Part() }
  const { stone, pale, slate, cu, dark, win } = M
  const K: Kit = { D, wall: stone, trace: pale, win, dark, roof: slate }

  // ================================================================ TOWER
  {
    const R = [7.0, 6.78, 6.58] // the piers step in at each string course
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]) {
      const pier = (r: number, z: number): V3[] => { const a: V3[] = [[TX + sx * (PIER), TY + sy * PIER, z], [TX + sx * r, TY + sy * PIER, z], [TX + sx * r, TY + sy * r, z], [TX + sx * PIER, TY + sy * r, z]]; return sx * sy > 0 ? a : a.reverse() }
      const grown = (r: number, o: number, z: number): V3[] => { const a: V3[] = [[TX + sx * (PIER - o), TY + sy * (PIER - o), z], [TX + sx * (r + o), TY + sy * (PIER - o), z], [TX + sx * (r + o), TY + sy * (r + o), z], [TX + sx * (PIER - o), TY + sy * (r + o), z]]; return sx * sy > 0 ? a : a.reverse() }
      stone.loft(D ? [grown(R[0], 0.22, 0), grown(R[0], 0.22, 1.5), pier(R[0], 1.85), pier(R[0], Z1 - 0.2)] : [pier(R[0], 0), pier(R[0], Z1 - 0.2)])
      stone.loft([pier(R[1], Z1), pier(R[1], Z2 - 0.2)])
      stone.loft([pier(R[2], Z2), pier(R[2], ZPL - 1.1)])
      for (const [z, i] of [[Z1, 0], [Z2, 1]] as XY[]) {
        stone.loft(D ? [pier(R[i], z - 0.35), grown(R[i], 0.18, z - 0.22), grown(R[i], 0.18, z), pier(R[i + 1], z + 0.25)] : [pier(R[i], z - 0.4), grown(R[i], 0.22, z), pier(R[i + 1], z + 0.25)])
      }
    }
    for (const a of [E, N, W, S]) {
      const f = faceAt(TX, TY, a), c = CORE, cuts: Cut[] = []
      // windows in the lowest stage; the west one is wide, over the portal
      if (a === W) {
        cuts.push(...traceryWindow(K, f, { c: 0, hw: 1.7, z0: 7.6, zt: 15.3, lights: 4, head: 'none', bands: D ? [11.4, 13.2] : [12.3] }, c))
        cuts.push({ p: arch(0, 1.25, 0.6, 3.5, 5.5, D ? 6 : 4), d: c - 0.5, in: [{ p: arch(0, 0.95, 0.6, 3.5, 5.1, D ? 6 : 4), d: c - 1.3, m: dark }] })
      } else if (a !== E) cuts.push(...traceryWindow(K, f, { c: 0, hw: 1.0, z0: 6.9, zt: 14.9, lights: 2 }, c))
      // blind arch of the middle stage
      if (a !== E) {
        const slit = a === S ? [-0.32, 0.32] : a === N ? [0] : []
        cuts.push({ p: roundArch(0, 1.35, 18.95, 26.0, D ? 6 : 4), d: c - 0.35, in: D ? [{ p: roundArch(0, 1.12, 18.95 + 0.2, 25.75, 6), d: c - 0.55, in: slit.map((u: number): Cut => ({ p: rect(u - 0.2, u + 0.2, 22.6, 23.5), d: c - 0.85, m: dark })) }] : [] })
        if (D) surround(K, f, roundArch(0, 1.35, 18.95, 26.0, 6), 0.24, c, stone)
        ledge(stone, f, -PIER, PIER, ZSILL, c + 0.28, 0.35)
      }
      // belfry: tall louvred pairs west, north and south; short ones under blind heads towards the nave
      const pair = (u: number): Cut => {
        const h = 0.72, z0 = ZBEL + 0.35
        if (a === E) {
          const o = belfry(K, f, u, h, z0 + 0.3, 33.7, 6, c - 0.18)
          return { p: roundArch(u, 0.95, z0, 36.8, D ? 5 : 3), d: c - 0.18, in: [o] }
        }
        if (!D) return belfry(K, f, u, 0.82, z0, 36.85, 0, c)
        return { p: roundArch(u, 0.95, z0, 36.95, 5), d: c - 0.2, in: [belfry(K, f, u, h, z0 + 0.15, 36.7, 9, c - 0.2)] }
      }
      cuts.push(pair(-1.12), pair(1.12))
      if (D) for (const u of [-1.12, 1.12]) surround(K, f, roundArch(u, 0.95, ZBEL + 0.35, a === E ? 36.8 : 36.95, 5), 0.16, c, stone)
      ledge(stone, f, -PIER, PIER, ZBEL, c + 0.28, 0.35)
      relief(stone, f, rect(-PIER - 0.02, PIER + 0.02, 0, ZPL - 0.8), c, cuts)
      if (D && a !== W) box(stone, f, -PIER, PIER, 0, 1.5, c, c + 0.2, 'blr')
    }
    // the platform: a two-step moulded cornice round the notched plan
    const q = PIER, r = R[2], c = CORE + 0.12
    const plan: XY[] = [[-r, -r], [-q, -r], [-q, -c], [q, -c], [q, -r], [r, -r], [r, -q], [c, -q], [c, q], [r, q], [r, r], [q, r], [q, c], [-q, c], [-q, r], [-r, r], [-r, q], [-c, q], [-c, -q], [-r, -q]].map(([x, y]: number[]): XY => [TX + x, TY + y])
    const lv = (o: number, z: number): V3[] => grow(plan, o).map(([x, y]: XY): V3 => [x, y, z])
    stone.loft(D ? [lv(-0.05, 38.45), lv(0.16, 38.6), lv(0.16, 38.9), lv(0.42, 39.15), lv(0.42, 39.35), lv(0.55, 39.45), lv(0.55, ZPL)] : [lv(-0.05, 38.5), lv(0.5, 39.1), lv(0.5, ZPL)])
    lid(stone, grow(plan, D ? 0.55 : 0.5), ZPL)
    // gargoyles under the corners
    if (D) for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]) {
      const f = faceAt(TX + sx * (r + 0.3), TY + sy * (r + 0.3), (Math.atan2(sy, sx) * 180) / Math.PI)
      ext(stone, f, [[-0.3, 38.95], [0.95, 39.2], [0.95, 39.5], [-0.3, 39.6]], -0.16, 0.16, [3])
    }
    // railing: wrought iron, in the detail model only
    const line = grow(plan, 0.38)
    if (D) line.forEach((a: XY, i: number) => {
      const b = line[(i + 1) % line.length], f = edgeFace(a, b), n = Math.max(1, Math.round((f.half * 2) / 0.75))
      {
        for (const z of [ZPL + 0.12, ZPL + 1.0]) box4(dark, f, -f.half - 0.03, f.half + 0.03, z, z + 0.08, 0.035)
        for (let k = 1; k < n; k++) { const p = at(f, -f.half + (2 * f.half * k) / n, 0); post(dark, p[0], p[1], 0.025, 0.025, ZPL, ZPL + 1.02, 0, '') }
        post(dark, a[0], a[1], 0.05, 0.05, ZPL, ZPL + 1.45, 0, 't')
      }
    })

    // the octagon
    for (let k = 0; k < 8; k++) {
      const a = 45 * k, f = faceAt(TX, TY, a), h = OAP * Math.tan(Math.PI / 8), cuts: Cut[] = [], cardinal = k % 2 === 0
      const zn = 42.7, zh = 47.7
      const inner: Cut[] = D ? [{ p: cardinal ? rect(-0.2, 0.2, 45.2, 45.85) : rect(-0.28, 0.28, 45.3, 46.3), d: OAP - 0.55, m: dark }] : []
      if (D && !cardinal) for (const s of [-1, 1]) inner.push({ p: rect(s * 0.3 - 0.16, s * 0.3 + 0.16, 44.35, 44.75), d: OAP - 0.5, m: dark })
      cuts.push({ p: roundArch(0, 0.95, zn, zh, D ? 5 : 3), d: OAP - (D ? 0.16 : 0.3), in: D ? [{ p: roundArch(0, 0.78, zn + 0.15, zh - 0.17, 5), d: OAP - 0.34, in: inner }] : inner })
      if (D) surround(K, f, roundArch(0, 0.95, zn, zh, 5), 0.2, OAP, stone)
      if (!cardinal) cuts.push({ p: rect(-0.95, 0.95, 48.8, 50.6), d: OAP - 0.25 })
      if (a === 180 || a === 270) cuts.push({ p: rect(-0.5, 0.5, ZPL + 0.05, ZPL + 2.1), d: OAP - 0.4, m: dark })
      relief(stone, f, rect(-h, h, ZPL - 0.05, 52.2), OAP, cuts)
      if (cardinal) { // clock: a green rim, a black ring with gilt marks, a gilt disc and hands
        const zc = 50.15, r0 = 1.68, n = D ? 24 : 8
        plane(cu, f, disc(0, zc, r0, n), OAP + 0.2); rim(cu, f, disc(0, zc, r0, n), OAP, OAP + 0.2)
        plane(dark, f, disc(0, zc, r0 - 0.12, n), OAP + 0.26)
        plane(pale, f, disc(0, zc, r0 * 0.62, n), OAP + 0.32)
        if (D) for (let i = 0; i < 12; i++) { const t = (Math.PI * i) / 6; bar(pale, f, [1.14 * Math.sin(t), zc + 1.14 * Math.cos(t)], [1.46 * Math.sin(t), zc + 1.46 * Math.cos(t)], i % 3 ? 0.12 : 0.22, OAP + 0.26, OAP + 0.34) }
        const hand = (deg: number, l: number, w: number, d: number) => { const t = (deg * Math.PI) / 180; bar(dark, f, [-0.3 * Math.sin(t), zc - 0.3 * Math.cos(t)], [l * Math.sin(t), zc + l * Math.cos(t)], w, OAP + 0.32, d) }
        hand(300, 0.85, D ? 0.16 : 0.22, OAP + 0.4); if (D) hand(48, 1.25, 0.12, OAP + 0.46)
      }
    }
    const O = (r: number, z: number, n = 8, deg = 22.5) => ring(TX, TY, r, n, deg, z), sec = Math.cos(Math.PI / 8)
    stone.loft([O(OAP / sec, 51.95), O(OAP / sec + 0.2, 52.15), ...(D ? [O(OAP / sec + 0.2, 52.35), O(OAP / sec + 0.45, 52.55)] : []), O(OAP / sec + 0.5, ZOCT - 0.12)])
    // the welsche Haube, its lantern, the bulb and the needle: copper, eight-sided with crisp arrises
    const pick = (p: XY[]) => (D ? p : p.filter((_: XY, i: number) => i === 0 || i === p.length - 1 || i % 2 === 0))
    cu.loft([O(OAP / sec + 0.5, ZOCT - 0.13), O(6.12, ZOCT - 0.13), O(6.05, 52.85)])
    facetLoft(cu, TX, TY, pick(HOOD))
    if (D) for (let k = 0; k < 8; k++) seams(k)
    function seams(k: number) { // standing seams: four thin ribs up each side of the hood
      const f = faceAt(TX, TY, 45 * k), t = Math.tan(Math.PI / 8)
      for (const s of [-0.5, 0, 0.5]) for (let i = 1; i + 1 < HOOD.length - 1; i++) {
        const [z0, r0] = HOOD[i], [z1, r1] = HOOD[i + 1], a0 = r0 * sec, a1 = r1 * sec, w = 0.045, u0 = a0 * t * s, u1 = a1 * t * s
        const p = [at(f, u0 - w, z0, a0), at(f, u0, z0, a0 + 0.07), at(f, u0 + w, z0, a0)], q = [at(f, u1 - w, z1, a1), at(f, u1, z1, a1 + 0.07), at(f, u1 + w, z1, a1)]
        cu.quad(p[0], p[1], q[1], q[0]); cu.quad(p[1], p[2], q[2], q[1])
      }
    }
    const zl = 62.5, zu = 70.35
    cu.loft([O(2.62, zl), O(2.62, zl + 0.75)]); cu.cap(O(2.62, zl + 0.75), true)
    for (let k = 0; k < 8; k++) {
      const p = O(2.36, 0)[k]; post(cu, p[0], p[1], 0.27, 0.27, zl + 0.7, zu, 22.5 + 45 * k, '')
      const f = faceAt(TX, TY, 45 * k), h = 0.98
      for (const [a, b] of (D ? [[66.0, 66.55], [69.6, zu]] : [[66.0, 66.55]]) as XY[]) ext(cu, shift(f, 0, 2.2), [[-0.2, a], [0.2, a], [0.2, b], [-0.2, b]], -h, h, [], 'lr')
      if (D) for (const z of [zl + 0.75, 66.55]) { // railings between the posts
        const g = shift(f, 0, 2.22)
        box4(dark, g, -0.75, 0.75, z + 0.95, z + 1.03, 0.03)
        for (const u of [-0.4, 0, 0.4]) { const q = at(g, u, 0); post(dark, q[0], q[1], 0.03, 0.03, z - 0.02, z + 0.97, 45 * k, '') }
      }
    }
    if (D) { cu.cap(O(2.2, 66.3), true); cu.cap(O(2.2, 66.2), false) }
    cu.cap(O(2.95, zu - 0.02), false)
    cu.loft([O(2.95, zu - 0.02), O(3.02, 70.6), O(2.95, 70.75)])
    facetLoft(cu, TX, TY, pick(BULB)); cu.loft((D ? SPIRE : [SPIRE[0], SPIRE[2], SPIRE[5]]).map(([z, r]: XY) => O(r, z)))
    const n = D ? 10 : 6, zb = 98.2
    cu.loft(D ? [O(0.2, zb - 0.56, n), O(0.5, zb - 0.32, n), O(0.6, zb, n), O(0.5, zb + 0.32, n), O(0.12, zb + 0.6, n)] : [O(0.2, zb - 0.56, n), O(0.65, zb, n), O(0.12, zb + 0.6, n)]); cu.cap(O(0.12, zb + 0.6, n), true); cu.cap(O(0.2, zb - 0.56, n), false)
    post(cu, TX, TY, 0.08, 0.08, zb + 0.4, ZTOP, 0, 't')
    // the weathervane: a banner with the city's eagle to one side, a pointer to the other
    post(cu, TX - 0.75, TY, 0.75, 0.05, 101.85, 102.1, 0); post(cu, TX + 0.75, TY, 0.75, 0.05, 101.85, 102.85, 0)
    if (D) { post(cu, TX - 1.55, TY, 0.12, 0.14, 101.8, 102.15, 0); post(cu, TX + 1.6, TY, 0.18, 0.04, 102.55, 102.8, 0) }

    // the stair turret in the north corner between tower and aisle
    const cx = -26.9, cy = 6.9, r2 = 2.4, pl = ring(cx, cy, r2, 8, 22.5, 0).map(([x, y]: V3): XY => [x, y])
    for (let k = 0; k < 8; k++) {
      const f = edgeFace(pl[k], pl[(k + 1) % 8]), slits: Cut[] = []
      if (f.ny > 0.6 && f.nx < 0.5) for (const z of [8.2, 12.4]) if (D) slits.push({ p: rect(-0.16, 0.16, z, z + 1.1), d: -0.2, m: dark })
      relief(stone, f, rect(-f.half, f.half, 0, 16.3), 0, slits)
    }
    if (D) stone.loft([ring(cx, cy, r2 + 0.02, 8, 22.5, 15.9), ring(cx, cy, r2 + 0.2, 8, 22.5, 16.1), ring(cx, cy, r2 + 0.2, 8, 22.5, 16.4)])
    const eave = ring(cx, cy, r2 + 0.35, 8, 22.5, 16.35)
    slate.cap(eave, false); cone(slate, eave, [cx, cy, 19.0])
  }

  // ================================================================ NAVE
  const NH = 6.55, NE = 17.75, NR = 27.8 // half width, eave edge, ridge
  const XW = -25.15, XT0 = -0.6, XT1 = 12.9, CXT = 6.15
  {
    for (const a of [S, N]) {
      const f = faceAt(0, YC + (a === N ? NH : -NH), a), s = a === N ? -1 : 1, cuts: Cut[] = []
      for (const x of [-21.4, -12.8, -4.6]) { // half-round clerestory windows with a fan of lights
        const c = s * x, r = 1.62, z = 14.72
        const half = (q: number, n: number): XY[] => [[c - q, z], [c + q, z], ...arcPts(c, z, q, 0, Math.PI, n).slice(1, -1)]
        const d0 = D ? -0.5 : PANEL, d1 = D ? -0.32 : 2 * PANEL, w = D ? r - 0.3 : r
        if (D) cuts.push({ p: [[c - r, z - 0.15], [c + r, z - 0.15], ...arcPts(c, z, r, 0, Math.PI, 10)], d: -0.24, in: [{ p: half(w, 10), d: -0.5, m: win }] })
        else plane(win, f, half(r, 6), PANEL)
        strip(pale, f, arcPts(c, z, w * 0.36, 0, Math.PI, 4), 0.15, d0, d1)
        for (const t of D ? [30, 60, 90, 120, 150] : [45, 90, 135]) { const q = (t * Math.PI) / 180; bar(pale, f, [c + w * 0.36 * Math.cos(q), z + w * 0.36 * Math.sin(q)], [c + w * Math.cos(q), z + w * Math.sin(q)], D ? 0.13 : 0.18, d0, d1, D) }
      }
      const u0 = Math.min(s * XW, s * XT0), u1 = Math.max(s * XW, s * XT0)
      relief(stone, f, rect(u0, u1, 11.5, NE), 0, cuts)
      archFrieze(K, f, u0, u1, NE - 0.34)
      if (D) for (const x of [-17.3, -8.7]) { const p = at(f, s * x, 0, 0.14); post(dark, p[0], p[1], 0.07, 0.07, 13.9, NE - 0.2, 0, '') } // downpipes
    }
    const X1 = XT1 + 0.1 // its ends are buried in the tower and the choir's gable
    roofOver(slate, [[XW, YC - NH], [X1, YC - NH], [X1, YC + NH], [XW, YC + NH]], [[XW, YC, NR], [X1, YC, NR], [X1, YC, NR], [XW, YC, NR]], NE, { open: [1, 3], ov: 0.38 })
    slate.quad([XW + 0.3, YC - 0.12, NR - 0.1], [XT1, YC - 0.12, NR - 0.1], [XT1, YC, NR + 0.12], [XW + 0.3, YC, NR + 0.12])
    slate.quad([XT1, YC + 0.12, NR - 0.1], [XW + 0.3, YC + 0.12, NR - 0.1], [XW + 0.3, YC, NR + 0.12], [XT1, YC, NR + 0.12])
    for (const x of [-16.4, -8.1]) for (const a of [S, N]) dormer(K, faceAt(x, YC + (a === N ? 5.0 : -5.0), a), 0, 20.6)
  }

  // ================================================================ AISLES
  const YS = -12.8, YN = 14.3, AW = -26.9, AE = 12.3 // outer walls, west wall, eave edge
  {
    const top = 14.25, run = 5.4
    for (const a of [S, N]) {
      const y = a === N ? YN : YS, f = faceAt(0, y, a), s = a === N ? -1 : 1, cuts: Cut[] = [], yi = YC + (a === N ? NH : -NH), u = (x: number) => s * x
      const hw = 1.3
      ;[-21.6, -12.7, -4.4].forEach((x: number, i: number) => cuts.push(...traceryWindow(K, f, { c: u(x), hw, z0: i ? 3.5 : 4.6, zt: 10.55, lights: 3, sill: true })))
      if (a === S) { // the double door under the westernmost window
        cuts.push({ p: rect(u(-21.6) - 1.3, u(-21.6) + 1.3, 0.9, 3.75), d: -0.3, m: pale, in: [-0.62, 0.62].map((v: number): Cut => ({ p: rect(u(-21.6) + v - 0.48, u(-21.6) + v + 0.48, 0.95, 3.4), d: -0.45, m: dark })) })
        if (D) box(pale, f, u(-21.6) - 1.45, u(-21.6) + 1.45, 3.7, 4.0, -0.02, 0.12)
      } else cuts.push({ p: rect(u(-21.6) - 1.0, u(-21.6) + 1.0, 0.7, 3.7), d: -0.25, m: pale, in: [{ p: rect(u(-21.6) - 0.65, u(-21.6) + 0.65, 0.75, 3.35), d: -0.45, m: dark }] })
      const u0 = Math.min(u(AW), u(XT0)), u1 = Math.max(u(AW), u(XT0))
      relief(stone, f, rect(u0, u1, 0, AE), 0, cuts)
      archFrieze(K, f, u0, u1, AE - 0.27)
      // west wall
      const fw = faceAt(AW, 0, W), w0 = a === N ? -YN : 5.5, w1 = a === N ? -7 : -YS
      relief(stone, fw, rect(w0, w1, 0, AE), 0, a === N ? traceryWindow(K, fw, { c: -11.6, hw: 1.2, z0: 3.5, zt: 10.4, lights: 3 }) : [])
      archFrieze(K, fw, w0, w1, AE - 0.27)
      // base course
      for (const [g, p, q] of [[f, u0, u1], [fw, w0, w1]] as [Face, number, number][]) if (D) {
        if (g === f) { const dl = Math.min(u(-21.6) - 1.4, u(-21.6) + 1.4), dr = dl + 2.8; ext(stone, g, [[-0.05, 0], [0.16, 0], [0.16, 1.5], [-0.05, 1.75]], p, dl, [0, 3]); ext(stone, g, [[-0.05, 0], [0.16, 0], [0.16, 1.5], [-0.05, 1.75]], dr, q, [0, 3]) } else ext(stone, g, [[-0.05, 0], [0.16, 0], [0.16, 1.5], [-0.05, 1.75]], p, q, [0, 3])
      }
      // lean-to roof, hipped at its west end
      const k = AW + run + 2, O: V3 = [k, yi, top], I: V3 = [XT0, yi, top]
      if (a === N) roofOver(slate, [[XT0, yi], [XT0, YN], [AW, YN], [AW, yi]], [I, I, O, O], AE, { open: [0], ov: 0.32 })
      else roofOver(slate, [[XT0, YS], [XT0, yi], [AW, yi], [AW, YS]], [I, I, O, O], AE, { open: [0, 1], ov: 0.32 })
      // buttresses
      const st: XY[] = [[1.25, 6.4], [0.85, 9.6]]
      for (const [x, w, p] of (a === N ? [[-16.7, 1.2, 0], [-8.6, 1.6, 0.75]] : [[-16.7, 1.3, 0], [-8.4, 1.3, 0]]) as V3[]) buttress(K, f, u(x), w, st.map(([d, z]: XY): XY => [d + p, z]), 11.3)
      // diagonal buttress on the west corner
      buttress(K, faceAt(AW, y, a === N ? 135 : -135), 0, 1.25, [[1.35, 6.2], [0.95, 9.2]], 10.6)
    }
  }

  // ================================================================ TRANSEPT
  {
    const TE = 18.75, TR = 26.2, y0 = YS + 0.5, y1 = YN
    // the aisle's end where it stands a step before the transept's south front
    facing(stone, [[XT0, YS, 0], [XT0, y0 + 0.1, 0], [XT0, y0 + 0.1, AE], [XT0, YS, AE]], [99, YS, 5])
    // west and east walls
    for (const a of [W, E]) {
      const x = a === W ? XT0 : XT1, f = faceAt(x, 0, a), s = a === W ? -1 : 1
      for (const [p, q] of [[y0, YC - NH + 0.6], [YC + NH - 0.6, y1]] as XY[]) {
        const u0 = Math.min(s * p, s * q), u1 = Math.max(s * p, s * q), cuts: Cut[] = []
        if (a === E) cuts.push(...traceryWindow(K, f, p < 0 ? { c: -9.6, hw: 0.75, z0: 9.8, zt: 13.6, lights: 1 } : { c: 11.0, hw: 0.95, z0: 10.6, zt: 14.6, lights: 2 }))
        relief(stone, f, rect(u0, u1, 0, TE), 0, cuts)
      }
    }
    // north front: the great window over a stepped portal in a shallow projecting block
    const fn = faceAt(CXT, y1, N)
    relief(stone, fn, rect(-(XT1 - CXT), CXT - XT0, 0, TE), 0, [{ p: rect(-1.6, 1.6, 0.6, 5.6), d: 0, open: true }, ...traceryWindow(K, fn, { c: 0, hw: 2.35, z0: 6.7, zt: 16.0, zs: 11.9, lights: 6, head: 'rose' })])
    {
      const h = 2.5, p = portal(K, fn, { c: 0, hw: 1.55, z0: 0.7, zs: 3.3, zt: 5.45, orders: D ? 4 : 2, door: 0.78, zd: 3.2, step: D ? 0.17 : 0.34 }, 0.5)
      relief(stone, fn, rect(-h, h, 0, 6.05), 0.5, [p])
      ext(stone, fn, [[-0.05, 6.05], [0.62, 6.05], [0.62, 6.2], [-0.05, 6.55]], -h - 0.1, h + 0.1, [3])
      for (const u of [-h, h]) facing(stone, [at(fn, u, 0, 0), at(fn, u, 0, 0.5), at(fn, u, 6.05, 0.5), at(fn, u, 6.05, 0)], at(fn, u * 3, 3, 0))
      box(stone, fn, -1.7, 1.7, 0, 0.7, 0.4, 1.3); if (D) box(stone, fn, -2.0, 2.0, 0, 0.55, 0.4, 1.65)
    }
    // south front: rose, two lancets, gabled portal
    const fs = faceAt(CXT, y0, S)
    relief(stone, fs, rect(XT0 - CXT, XT1 - CXT, 0, TE), 0, [
      { p: rect(-2.0, 2.0, 0.7, 6.1), d: 0, open: true },
      ...roseWindow(K, fs, 0, 13.7, 2.8, 8),
      ...traceryWindow(K, fs, { c: -4.35, hw: 0.62, z0: 8.4, zt: 12.6, lights: 1 }), ...traceryWindow(K, fs, { c: 4.35, hw: 0.62, z0: 8.4, zt: 12.6, lights: 1 }),
    ])
    {
      const h = 2.95, d = 0.75, za = 7.15, zg = 9.85
      relief(stone, fs, [[-h, 0], [h, 0], [h, za], [0, zg], [-h, za]], d, [portal(K, fs, { c: 0, hw: 1.95, z0: 0.8, zs: 3.5, zt: 5.95, orders: D ? 5 : 3, door: 0.85, zd: 3.35, step: D ? 0.2 : 0.33 }, d)])
      for (const s of [-1, 1]) {
        facing(stone, [at(fs, s * h, 0, 0), at(fs, s * h, 0, d), at(fs, s * h, za, d), at(fs, s * h, za, 0)], at(fs, s * 9, 3, 0))
        facing(stone, [at(fs, s * h, za, 0), at(fs, s * h, za, d), at(fs, 0, zg, d), at(fs, 0, zg, 0)], at(fs, s * 9, 30, 0))
      }
      strip(stone, fs, [[-h - 0.15, za - 0.05], [0, zg + 0.1], [h + 0.15, za - 0.05]], 0.34, 0, d + 0.16, false, true)
      box(stone, fs, -h - 0.12, h + 0.12, za - 0.4, za - 0.12, d - 0.02, d + 0.18)
      if (D) archFrieze(K, shift(fs, 0, d), -h, h, za - 0.4, 0.55, 0.55)
      box(stone, fs, -2.2, 2.2, 0, 0.8, d - 0.1, d + 0.5)
    }
    for (const [f, u, w] of [[fn, -(12.1 - CXT), 1.35], [fn, CXT - 0.15, 1.5], [fs, 0.2 - CXT, 1.3], [fs, 12.1 - CXT, 1.3]] as [Face, number, number][])
      buttress(K, f, u, w, [[1.75, 7.6], [1.35, 11.6], [0.8, 15.2]], 16.6)
    buttress(K, faceAt(XT1, y0 + 1.2, E), 0, 1.2, [[1.2, 7.8]], 9.4)
    if (D) for (const [f, a, b] of [[fn, -(XT1 - CXT), CXT - XT0], [fs, XT0 - CXT, XT1 - CXT]] as [Face, number, number][]) box(stone, f, a, b, TE - 0.55, TE - 0.27, -0.02, 0.14, 't')
    const hN = 9.4, hS = -7.3
    roofOver(slate, [[XT0, y0], [XT1, y0], [XT1, y1], [XT0, y1]], [[CXT, hS, TR], [CXT, hS, TR], [CXT, hN, TR], [CXT, hN, TR]], TE, { ov: 0.35 })
    // seen in the flat undersides' corner by the nave: nothing; the crossing is closed by the nave roof
    if (D) dormer(K, faceAt(CXT + 1.0, y1 - 0.95, N), 0, 20.6); if (D) dormer(K, faceAt(CXT + 1.0, y0 + 0.95, S), 0, 20.6)
  }

  // ================================================================ CHOIR
  {
    const H = 7.4, CE = 22.0, CR = 34.2, XA = 31.7, XE = 35.8, ye = 2.9, XR = 31.1, x0 = XT1
    const plan: XY[] = [[x0, YC - H], [XA, YC - H], [XE, YC - ye], [XE, YC + ye], [XA, YC + H], [x0, YC + H]]
    const big = (c: number, z0: number, hw = 1.55): WindowSpec => ({ c, hw, z0, zt: 20.35, zs: 17.75, lights: 4, bands: z0 < 8 ? [10.5, 14.4] : [14.4], sill: true })
    const bays: [number, number][] = [[15.9, 9.6], [22.0, 9.6], [28.55, 5.8]]
    const wallOf = (i: number) => {
      const f = edgeFace(plan[i], plan[i + 1]), mid = (x0 + XA) / 2, cuts: Cut[] = []
      if (i === 0 || i === 4) for (const [x, z] of bays) cuts.push(...traceryWindow(K, f, big((i === 0 ? 1 : -1) * (x - mid), z)))
      else cuts.push(...traceryWindow(K, f, big(0, 5.8)))
      relief(stone, f, rect(-f.half, f.half, 0, CE), 0, cuts)
      if (D) ext(stone, f, [[-0.05, 0], [0.18, 0], [0.18, 0.95], [-0.05, 1.2]], -f.half, f.half, [0, 3])
      ledge(stone, f, -f.half + 0.3, f.half - 0.3, 5.0, 0.22, 0.34)
      box(stone, f, -f.half - 0.08, f.half + 0.08, CE - 0.55, CE - 0.27, -0.02, 0.2, 't')
    }
    for (let i = 0; i < 5; i++) wallOf(i)
    // west gable above the nave: pale render, a small opening, a boxed apex
    const g = faceAt(x0, YC, W)
    plane(stone, g, rect(-H, H, 14, CE), 0)
    const zv0 = CE + ((CR - CE) * 0.45) / (H + 0.45) // where the roof's verge crosses the wall line
    relief(pale, g, [[-H, CE], [H, CE], [H, zv0], [0, CR], [-H, zv0]], 0, [{ p: rect(-0.55, 0.55, 29.6, 31.1), d: -0.3, m: dark }])
    gableCoping(stone, g, 0, H + 0.5, CE - 0.05, CR + 0.05, -0.35, 0.12, 0.36)
    post(dark, x0 + 0.35, YC, 0.75, 0.55, CR - 0.7, CR + 0.95)
    roofOver(slate, plan, [[x0, YC, CR], [XR, YC, CR], [XR, YC, CR], [XR, YC, CR], [XR, YC, CR], [x0, YC, CR]], CE, { ov: 0.45, open: [5] })
    post(slate, XR, YC, 0.05, 0.05, CR - 0.2, CR + 1.0, 0, 't')
    if (D) for (const a of [S, N]) dormer(K, faceAt(22.2, YC + (a === N ? 5.6 : -5.6), a), 0, 25.4)
    // buttresses: two stages, then a slender pinnacle standing before the wall, ending under the eave
    const choirButtress = (f: Face, w = 1.15, foot = 0) => {
      const st: XY[] = [[1.75, 10.4], [1.2, 14.8], [0.5, 16.6]]
      buttress(K, f, 0, w, st, 17.6, foot)
      if (D) {
        ext(stone, shift(f, 0, 1.75), [[-0.05, 4.83], [0.18, 4.83], [0.18, 5.0], [-0.05, 5.17]], -w / 2 - 0.1, w / 2 + 0.1) // closed at the back: it laps over the sides
        ext(stone, f, [[0, 0], [1.95, 0], [1.95, 0.95], [0, 1.2]], -w / 2 - 0.18, w / 2 + 0.18, [0, 3])
      }
      const deg = (Math.atan2(f.ny, f.nx) * 180) / Math.PI, P = (d: number, z0: number, z1: number, zt: number, h: number, u = 0) => { const p = at(f, u, 0, d); pinnacle(K, stone, p[0], p[1], deg, h, z0, z1, zt) }
      P(0.42, 14.6, 17.6, 21.2, 0.3) // the topmost, against the wall
      if (D) { P(1.1, 14.0, 15.3, 17.0, 0.24); P(1.5, 10.2, 11.5, 14.4, 0.17, -0.28); P(1.5, 10.2, 11.5, 14.4, 0.17, 0.28) }
    }
    for (const x of [18.6, 25.3]) { choirButtress(faceAt(x, YC - H, S)); if (x > 20) choirButtress(faceAt(x, YC + H, N)) }
    for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 4]]) {
      const p = edgeFace(plan[i], plan[i + 1]), q = edgeFace(plan[j], plan[j + 1]), deg = (Math.atan2(p.ny + q.ny, p.nx + q.nx) * 180) / Math.PI
      const f = faceAt(plan[j][0], plan[j][1], deg)
      choirButtress(shift(f, 0, -0.12))
    }
    // over the sacristy the buttress is only its upper half
    buttress(K, faceAt(18.6, YC + H, N), 0, 1.1, [[1.1, 14.6], [0.5, 16.6]], 17.6, 6.5)
    { const p = at(faceAt(18.6, YC + H, N), 0, 0, 0.42); pinnacle(K, stone, p[0], p[1], 90, 0.3, 14.6, 17.6, 21.2) }
    if (D) for (const x of [13.4, 24.4]) { const p = at(faceAt(x, YC - H, S), 0, 0, 0.24); post(dark, p[0], p[1], 0.07, 0.07, 0, CE - 0.3, 0, '') }

    // ============================================================== SACRISTY: three gabled bays north of the choir
    const sx0 = XT1, sx1 = 24.7, yN = YN, yS = YC + H, n = 3, w = (sx1 - sx0) / n, zv = 6.4, za = 8.75
    const f = faceAt(sx0, yN, N), u = (x: number) => sx0 - x
    const outline: XY[] = [[u(sx1), 0], [u(sx0), 0], [u(sx0), zv]]
    for (let i = 0; i < n; i++) outline.push([u(sx0 + w * (i + 0.5)), za], [u(sx0 + w * (i + 1)), zv])
    const cuts: Cut[] = []
    for (let i = 0; i < n; i++) {
      const c = u(sx0 + w * (i + 0.5))
      cuts.push(...traceryWindow(K, f, { c, hw: 1.05, z0: 2.3, zt: 5.95, lights: 3, sill: true }))
      if (D) cuts.push({ p: trefoil(c, 6.95, 0.42), d: -0.35, m: dark }); else plane(dark, f, disc(c, 6.95, 0.34, 6, 0), PANEL)
      gableCoping(stone, f, c, w / 2, zv + 0.06, za + 0.1, -0.3, 0.16, 0.26)
      if (D) { const p = at(f, c, 0, -0.05); post(stone, p[0], p[1], 0.16, 0.16, za, za + 0.75, 0, 't', 0.6) }
      const xa = sx0 + w * i, xb = xa + w, xm = (xa + xb) / 2, y = yN - 0.02
      slate.quad([xa, y, zv - 0.05], [xa, yS, zv - 0.05], [xm, yS, za - 0.05], [xm, y, za - 0.05])
      slate.quad([xb, yS, zv - 0.05], [xb, y, zv - 0.05], [xm, y, za - 0.05], [xm, yS, za - 0.05])
    }
    relief(stone, f, outline, 0, cuts)
    const fe = faceAt(sx1, (yS + yN) / 2, E), he = (yN - yS) / 2
    relief(stone, fe, rect(-he, he, 0, zv), 0, [{ p: rect(-0.55, 0.55, 0.9, 3.0), d: -0.25, m: dark }])
    ledge(stone, fe, -he, he, zv - 0.05, 0.2, 0.3)
    if (D) { ledge(stone, f, u(sx1), u(sx0), 2.0, 0.16, 0.28); ext(stone, f, [[-0.05, 0], [0.16, 0], [0.16, 0.85], [-0.05, 1.05]], u(sx1), u(sx0), [0, 3]) }
    for (const x of [16.75, 20.75]) buttress(K, f, u(x), 0.8, [[0.95, 2.1], [0.75, 4.6]], 5.9)
    buttress(K, faceAt(sx1, yN, 45), 0, 0.85, [[1.25, 2.1], [1.0, 4.4]], 5.6)
    box(stone, fe, -0.9, 0.9, 0, 0.9, 0, 1.1)
  }

  // ================================================================ REINOLDIFORUM: the glass drum of 2006 beside the tower
  {
    const cx = -33.3, cy = -12.05, r = 4.55, n = D ? 24 : 12, zt = 7.3
    const o = (q: number, z: number) => ring(cx, cy, q, n, 0, z)
    if (!D) {
      const z = [0, 0.8, 3.75, 4.2, zt - 0.5, zt]
      z.slice(1).forEach((b: number, i: number) => (i % 2 ? win : dark).loft([o(r, z[i]), o(r, b)]))
      slate.cap(o(r, zt), true)
    } else {
    dark.loft([o(r + 0.1, 0), o(r + 0.1, 0.85)]); ringTop(0.85, r + 0.1, r - 0.1)
    win.loft([o(r, 0.8), o(r, zt - 0.5)])
    dark.loft([o(r + 0.1, 3.75), o(r + 0.1, 4.2)]); ringTop(4.2, r + 0.1, r - 0.1); ringTop(3.75, r + 0.1, r - 0.1, false)
    dark.loft([o(r + 0.12, zt - 0.5), o(r + 0.12, zt)]); ringTop(zt - 0.5, r + 0.12, r - 0.1, false)
    function ringTop(z: number, a: number, b: number, up = true) { const p = o(a, z), q = o(b, z); for (let i = 0; i < n; i++) { const j = (i + 1) % n; facing(dark, [p[i], p[j], q[j], q[i]], [cx, cy, z + (up ? 99 : -99)]) } }
    slate.cap(o(r + 0.12, zt), true)
    }
    const every = D ? 1 : 3
    for (let i = 0; i < n; i += every) { const p = o(r, 0)[i]; post(dark, p[0], p[1], 0.09, 0.09, 0.8, zt - 0.45, (360 * i) / n, '') }
    // its links to the tower and to the aisle
    link(-34.6, -30.6, -7.9, YC - CORE + 0.02, 5.6); link(-29.6, AW + 0.02, -11.6, -7.6, 3.75)
    function link(a: number, b: number, c: number, d: number, z: number) {
      const q: XY[] = [[a, c], [b, c], [b, d], [a, d]]
      prism(dark, q, 0, z); lid(slate, grow(q, 0.12), z + 0.12); prism(slate, grow(q, 0.12), z - 0.1, z + 0.12); lid(slate, grow(q, 0.12), z - 0.1, false)
    }
  }
  return M
}
/** Floodlit at night: the tower with its hood and spire, the hood brightest (photos 73 and 99); the church is dark. */
const flood = (p: V3, n: V3) => {
  if (p[0] + OX > -23.7 || p[2] < 0 || Math.abs(p[1] + OY - TY) > 7.9) return 0
  if (p[1] + OY > TY + 7.2 && p[2] < 20) return 0
  const k = p[2] > 104 ? 0.4 : p[2] > 52 ? 0.85 : p[2] > 20 ? 0.75 : 0.55
  return n[2] > 0.8 ? k * 0.3 : k
}
const LIFT = 0.45 // the map sets y = 0 at 84.1 m, the lowest ground near the church; the heights here count from 84.6 m
if (import.meta.main) for (const D of [false, true]) {
  const m = build(D)
  saveModel(D ? `${ID}.detail` : ID, 'St. Reinoldi, Dortmund', [
    [m.stone, { ...finish('ruhr-sandstone', 0xb8a180), floodlight: flood }],
    [m.pale, { ...finish('pale-stone', 0xd2c0a2), floodlight: flood }],
    [m.slate, finish('slate', 0x625e5b)],
    [m.cu, { ...finish('copper-patina', 0x98c4b0), floodlight: flood }],
    [m.dark, finish('dark-oak', 0x524840)],
    [m.win, PALETTE.window],
  ], OX, OY, LIFT)
}
