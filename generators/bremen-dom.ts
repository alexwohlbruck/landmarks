/**
 * St. Petri Dom, Bremen (53.07548, 8.80911; OSM way 224608409, Q695038).
 *
 * The cathedral as rebuilt by Max Salzmann and Ernst Ehrhardt (1888-1901):
 * two west towers round a rose and gable over a front with a dwarf gallery,
 * two portals and two gold mosaics; nave with a hall-like north aisle under
 * seven tent roofs and one wide gable; brick chapels on the south; transept
 * with a crossing tower; square choir between two-storey chapels. The dark
 * brick house with a stepped gable south of the towers (OSM ways 164362714 and
 * 224631915, two drawings of the same house) joins its south aisle.
 *
 * Frame: metres, x towards the choir, y to the north aisle, z up; the anchor
 * is the OSM outline's centroid, bearing 6.8. z = 0 is about 10.95 m above sea
 * level, the lowest ground (west); the street on the north is at 0.6.
 *
 * Tower height: sources give 87, 89, 93 and 98 m. LoD2 ends the copper at
 *   87.09 m; the camera fit to photo n5 gives 87.2. GeoInformation Bremen (in
 *   de.wikipedia "Bremer Dom") gives 93.27 m (south) and 93.26 m (north) with
 *   the vanes, 90.89 m without, and 103.79 m above sea level at the vane. So
 *   the copper ends at 87.1 and the vanes at 92.8 (here half a metre low:
 *   z = 0 lies under the west steps). 98 m is probably the copper's height
 *   above sea level (10.9 + 87.1): likely, not proven.
 *   LoD2's tower eaves (55.1) are an artefact of its plain pyramid: three
 *   photo fits put the eaves at 48.9-50.9, taken as 49.4; gable tips about 60.
 *
 * Measured
 *   Plan: OSM outline and parts (c) OpenStreetMap contributors, ODbL.
 *   Ridges, eaves and tiers: LoD2 building model; roof layout and colours:
 *     DOP20 orthophoto 2023, both Landesamt GeoInformation Bremen, CC BY 4.0.
 *     https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *     https://geodienste.bremen.de/wms_dop20_2023
 *   Tower stages, gallery, portals, bays: scaled from photos between LoD2 heights.
 * Counted on photos: 17 gallery arches, 4 / 3 / 2+2 / 2 / 2 tower arches, 16
 *   rose petals, five statues on columns and five in the arcade, two clocks
 *   (north tower, west and north), 8 bays north, 7 chapel windows south.
 * Estimated: the house's stepped gable (one aerial, one distant photo), relief
 *   depths, crossing gallery arches (5 a side), the hidden south transept wall,
 *   east chapel windows, the north side's back valleys.
 * Simplified: figures are turned shapes, the mosaics are gold fields with
 *   coloured figure masses, bar tracery is one circle over plain lights.
 * Six materials: the ochre is both the cleaner stone in the towers' blind
 *   arches and the gilding and mosaic ground. "brown-copper" is the brown roof
 *   copper (nave west end, valleys, crossing tower; not slate), the blackened
 *   stone of courses, mouldings and pinnacles, and the south-west house's dark
 *   brick. The brown nave end follows the 2023 orthophoto; older photos show it
 *   green.
 * Low model: flat arch fields, plain windows, no figures or tracery.
 * Left out: gutters, downpipes, lightning rods, inscriptions, clock numerals.
 *
 * Seam with Die Glocke: the shared line is y = -19.4 (x 15.8..33.9). This
 *   model's walls stop at y = -18.75 (transept) and -18.5 (aisle, x 15.2-19.5);
 *   at the house (the Glocke's walk touches it at x -25.5..-21.5) the line is
 *   y = -28.1 and the house's stepped gable stops at -27.45.
 *
 * Night: "Marketplace Bremen night" (PD) shows towers and west front lit
 * from below and the belfries lit; the rest of the church gets no floodlight.
 *
 * The geometry kit (Face, relief, blind arches, plates, turned shapes) is
 * exported for bremen-glocke.ts.
 */
import { ShapeUtils, Vector2 } from 'three'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'bremen-dom'
export type XY = [number, number]
export type Face = { x: number; y: number; nx: number; ny: number }
/** A recess: outline, depth (negative), floor and reveal materials, an open floor, recesses in its floor; its reveal stands `lip` proud of the wall except at the sill. */
export type Cut = { p: XY[]; d: number; m?: Part; side?: Part; open?: boolean; in?: Cut[]; lip?: number }

// ================================================================ geometry kit (also used by bremen-glocke.ts)
const E = 0, N = Math.PI / 2, W = Math.PI, S = -Math.PI / 2
/** A point on a face: u to the right seen from outside, z up, d out of the wall. */
export const at = (f: Face, u: number, z: number, d = 0): V3 => [f.x - f.ny * u + f.nx * d, f.y + f.nx * u + f.ny * d, z]
export const faceAt = (x: number, y: number, a: number): Face => ({ x, y, nx: Math.round(Math.cos(a) * 1e9) / 1e9, ny: Math.round(Math.sin(a) * 1e9) / 1e9 })
export const fan = (p: Part, pts: V3[]) => { for (let i = 1; i + 1 < pts.length; i++) p.tri(pts[0], pts[i], pts[i + 1]) }
export const rect = (u0: number, u1: number, z0: number, z1: number): XY[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
export const disc = (u: number, z: number, r: number, n: number, a0 = 0.5): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * (i + a0)) / n; return [u + r * Math.cos(a), z + r * Math.sin(a)] })
/** A pointed or (zt - zs = hw) round arch on its jambs, counter-clockwise from the lower left; n segments a side. */
export function arch(c: number, hw: number, z0: number, zs: number, zt: number, n: number): XY[] {
  const r = zt - zs, R = (hw * hw + r * r) / (2 * hw), top = Math.atan2(r, R - hw), right: XY[] = []
  for (let i = 0; i < n; i++) { const a = (top * i) / n; right.push([hw - R + R * Math.cos(a), zs + R * Math.sin(a)]) }
  const p: XY[] = [[c - hw, z0], [c + hw, z0], ...right.map(([x, z]: XY): XY => [c + x, z]), [c, zt], ...right.reverse().map(([x, z]: XY): XY => [c - x, z])]
  return p.filter((q: XY, i: number) => { const o = p[(i + 1) % p.length]; return Math.hypot(q[0] - o[0], q[1] - o[1]) > 1e-6 })
}
export const round = (c: number, hw: number, z0: number, zt: number, n: number) => arch(c, hw, z0, zt - hw, zt, n)
export const lancet = (c: number, hw: number, z0: number, zt: number, n: number) => arch(c, hw, z0, zt - hw * 1.55, zt, n)

const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const area = (p: XY[]) => p.reduce((s: number, a: XY, i: number) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const orient = (p: XY[], ccw: boolean) => (area(p) > 0 === ccw ? p : [...p].reverse())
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
const same = (a: XY, b: XY) => a[0] === b[0] && a[1] === b[1]
/** Triangles of a polygon with holes: earcut if its area comes out right, else the careful clipper below. Never a silent hole. */
export function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  const all = [outer, ...holes].flat(), v = (q: XY[]) => q.map(([x, y]: XY) => new Vector2(x, y))
  const t = ShapeUtils.triangulateShape(v(orient(outer, true)), holes.map((h: XY[]) => v(orient(h, false)))).map((k: number[]) => k.map((i: number) => [orient(outer, true), ...holes.map((h: XY[]) => orient(h, false))].flat()[i]) as XY[]).filter((q: XY[]) => Math.abs(area(q)) > 1e-7).map((q: XY[]) => orient(q, true))
  const want = Math.abs(area(outer)) - holes.reduce((a: number, h: XY[]) => a + Math.abs(area(h)), 0), got = t.reduce((a: number, q: XY[]) => a + area(q), 0)
  if (all.length && Math.abs(want - got) < 1e-4 * Math.max(1, want)) return t
  return clip(outer, holes)
}
/** Ear clipping with holes: bridges are tested against the ring as it grows, and it fails loudly. */
function clip(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const mx = (h: XY[]) => Math.max(...h.map((p: XY) => p[0]))
  const hs = holes.map((h: XY[]) => orient(h, false)).sort((a: XY[], b: XY[]) => mx(b) - mx(a))
  hs.forEach((h: XY[], hi: number) => {
    const others = hs.slice(hi + 1)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j], d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
      const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
      let ok = crossP(pv, b, nx) > 0 ? l1 && l2 : l1 || l2
      for (const r of [ring, h, ...others]) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (same(c, a) || same(e, a) || same(c, b) || same(e, b)) continue
        if (segX(a, b, c, e)) ok = false
      }
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && !same(q, a) && !same(q, b) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('triangulate: no bridge')
    const [i, j] = best
    ring = [...ring.slice(0, j + 1), ...h.slice(i), ...h.slice(0, i), h[i], ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_: XY, i: number) => i), tris: XY[][] = [], at3 = (k: number) => ring[idx[(k + idx.length) % idx.length]]
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length && !cut; k++) {
      const a = at3(k - 1), b = at3(k), c = at3(k + 1)
      if (crossP(a, b, c) <= 1e-9) continue
      if (idx.some((m: number) => { const p = ring[m]; return !same(p, a) && !same(p, b) && !same(p, c) && (inTri(p, a, b, c) || onSeg(p, c, a)) })) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true
    }
    if (!cut) {
      const k = idx.findIndex((_: number, q: number) => Math.abs(crossP(at3(q - 1), at3(q), at3(q + 1))) <= 1e-9)
      if (k < 0) throw new Error(`triangulate: stuck ${JSON.stringify(outer.map((p: XY) => p.map((v: number) => +v.toFixed(2))))} holes ${JSON.stringify(holes.map((h: XY[]) => h.slice(0, 3).map((p: XY) => p.map((v: number) => +v.toFixed(2)))))}`)
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(at3(0), at3(1), at3(2)) > 1e-9) tris.push([at3(0), at3(1), at3(2)])
  return tris
}
export function plane(m: Part, f: Face, p: XY[], d: number, holes: XY[][] = [], back = false) {
  for (const [a, b, c] of triangulate(p, holes)) {
    const q = back ? [a, c, b] : [a, b, c]
    m.tri(at(f, q[0][0], q[0][1], d), at(f, q[1][0], q[1][1], d), at(f, q[2][0], q[2][1], d))
  }
}
/** The sides of an outline (ccw) between depths d0 < d1, facing out of it, or into it with `inner`. */
export function rim(m: Part, f: Face, p: XY[], d0: number, d1: number, inner = false, skip: (a: XY, b: XY) => boolean = () => false) {
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length]
    if (skip(a, b)) continue
    const q: V3[] = [at(f, a[0], a[1], d0), at(f, b[0], b[1], d0), at(f, b[0], b[1], d1), at(f, a[0], a[1], d1)]
    fan(m, inner ? q.reverse() : q)
  }
}
/** A wall with its recesses, recursively. */
export function relief(m: Part, f: Face, p: XY[], d: number, cuts: Cut[]) {
  plane(m, f, p, d, cuts.map((c: Cut) => c.p))
  for (const c of cuts) {
    if (c.lip) { const [a, b] = c.p; rim(c.side ?? m, f, c.p, c.d, d + c.lip, true, (x: XY, y: XY) => x === a && y === b); rim(c.side ?? m, f, c.p, c.d, d, true, (x: XY, y: XY) => !(x === a && y === b)) } else rim(c.side ?? m, f, c.p, c.d, d, true)
    if (!c.open) relief(c.m ?? m, f, c.p, c.d, c.in ?? [])
  }
}
/** A proud plate on a face: front and sides. */
export function plate(m: Part, f: Face, p: XY[], d0: number, d1: number, skip?: (a: XY, b: XY) => boolean) { plane(m, f, p, d1); rim(m, f, p, d0, d1, false, skip) }
/** A profile (d, z) ccw seen from the left end, pulled along a face from u0 to u1; `skip` edges and `ends` l r left out. */
export function ext(m: Part, f: Face, sec: XY[], u0: number, u1: number, skip: number[] = [], ends = '') {
  sec.forEach((a: XY, i: number) => {
    const b = sec[(i + 1) % sec.length]
    if (!skip.includes(i)) m.quad(at(f, u0, a[1], a[0]), at(f, u1, a[1], a[0]), at(f, u1, b[1], b[0]), at(f, u0, b[1], b[0]))
  })
  if (!ends.includes('l')) for (const t of triangulate(sec)) fan(m, t.map((q: XY) => at(f, u0, q[1], q[0])))
  if (!ends.includes('r')) for (const t of triangulate(sec)) fan(m, [...t].reverse().map((q: XY) => at(f, u1, q[1], q[0])))
}
/** A box on a face, without its back; `skip` any of b r t l. */
export function box(m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  ext(m, f, [[d0, z0], [d1, z0], [d1, z1], [d0, z1]], u0, u1, [3, ...(skip.includes('b') ? [0] : []), ...(skip.includes('t') ? [2] : [])], skip)
}
export function bar(m: Part, f: Face, a: XY, b: XY, w: number, d0: number, d1: number, ends = false, back = false) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
  const p: XY[] = [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]]
  plane(m, f, p, d1)
  if (back) plane(m, f, p, d0, [], true)
  rim(m, f, p, d0, d1, false, (s: XY, t: XY) => !ends && ((s === p[1] && t === p[2]) || (s === p[3] && t === p[0])))
}
/** A flat bar, front only: tracery close before its glass. */
export function strip(m: Part, f: Face, a: XY, b: XY, w: number, d: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
  fan(m, [at(f, a[0] - x, a[1] - y, d), at(f, b[0] - x, b[1] - y, d), at(f, b[0] + x, b[1] + y, d), at(f, a[0] + x, a[1] + y, d)])
}
/** An open outline's first or last point: one edge meets there, so its offset is not mitred. */
const free = (i: number, n: number) => i === 0 || i === n - 1
/** A thin moulding round an open outline (or a closed one): its front only, a hand's breadth proud, its inner side drawn by the recess' lip. */
export function mould(m: Part, f: Face, path: XY[], w: number, d: number, closed = false) {
  const n = path.length, off = path.map((p: XY, i: number): XY => { const n1 = nrm(path[closed ? (i + n - 1) % n : Math.max(0, i - 1)], p), n2 = nrm(p, path[closed ? (i + 1) % n : Math.min(n - 1, i + 1)]), q: XY = [n1[0] + n2[0], n1[1] + n2[1]], k = (!closed && free(i, n) ? 1 : 2) / Math.max(0.5, q[0] * q[0] + q[1] * q[1]); return [p[0] + q[0] * k * w, p[1] + q[1] * k * w] })
  for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n; fan(m, [at(f, ...path[i], d), at(f, ...off[i], d), at(f, ...off[j], d), at(f, ...path[j], d)]) }
}
/** A band of width w outside an open outline (an arch without its sill edge), standing from d0 to d1; its inner side too if asked. */
export function band(m: Part, f: Face, path: XY[], w: number, d0: number, d1: number, inner = false, closed = false) {
  const n = path.length, off: XY[] = path.map((p: XY, i: number): XY => {
    const a = closed ? path[(i + n - 1) % n] : path[Math.max(0, i - 1)], b = closed ? path[(i + 1) % n] : path[Math.min(n - 1, i + 1)]
    const n1 = nrm(a, p), n2 = nrm(p, b), s: XY = [n1[0] + n2[0], n1[1] + n2[1]], k = (!closed && free(i, n) ? 1 : 2) / Math.max(0.5, s[0] * s[0] + s[1] * s[1])
    return [p[0] + s[0] * k * w, p[1] + s[1] * k * w]
  })
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n
    fan(m, [at(f, ...path[i], d1), at(f, ...off[i], d1), at(f, ...off[j], d1), at(f, ...path[j], d1)])
    fan(m, [at(f, ...off[i], d1), at(f, ...off[i], d0), at(f, ...off[j], d0), at(f, ...off[j], d1)])
    if (inner) fan(m, [at(f, ...path[i], d0), at(f, ...path[i], d1), at(f, ...path[j], d1), at(f, ...path[j], d0)])
  }
  if (!closed) { const a = path[0], b = off[0], c = path[n - 1], d = off[n - 1]; fan(m, [at(f, ...a, d0), at(f, ...b, d0), at(f, ...b, d1), at(f, ...a, d1)]); fan(m, [at(f, ...d, d0), at(f, ...c, d0), at(f, ...c, d1), at(f, ...d, d1)]) }
}
function nrm(a: XY, b: XY): XY { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return l < 1e-9 ? [0, 0] : [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
/** An outline from arch(), opened at its sill: from the lower right over the head to the lower left. */
export const open = (p: XY[]): XY[] => [...p.slice(1), p[0]]
export const ring = (cx: number, cy: number, r: number, n: number, a0: number, z: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => [cx + r * Math.cos(a0 + (2 * Math.PI * i) / n), cy + r * Math.sin(a0 + (2 * Math.PI * i) / n), z])
export const quadRing = (cx: number, cy: number, hx: number, hy: number, z: number): V3[] => [[cx - hx, cy - hy, z], [cx + hx, cy - hy, z], [cx + hx, cy + hy, z], [cx - hx, cy + hy, z]]
export const cone = (m: Part, base: V3[], tip: V3) => base.forEach((a: V3, i: number) => m.tri(a, base[(i + 1) % base.length], tip))
/** A closed upright box turned by a (radians). */
export function post(m: Part, cx: number, cy: number, hx: number, hy: number, z0: number, z1: number, a = 0, caps = 'tb') {
  const c = Math.cos(a), s = Math.sin(a), r = (z: number): V3[] => quadRing(0, 0, hx, hy, z).map(([x, y]: V3): V3 => [cx + x * c - y * s, cy + x * s + y * c, z])
  m.loft([r(z0), r(z1)])
  if (caps.includes('t')) m.cap(r(z1), true)
  if (caps.includes('b')) m.cap(r(z0), false)
}
/** A turned solid: [radius, z] from bottom to top. */
export function lathe(m: Part, cx: number, cy: number, prof: XY[], n: number, a0 = 0, caps = true) {
  for (let i = 0; i + 1 < prof.length; i++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
    if (r1 < 1e-6) cone(m, ring(cx, cy, r0, n, a0, z0), [cx, cy, z1])
    else if (r0 < 1e-6) ring(cx, cy, r1, n, a0, z1).forEach((p: V3, k: number, q: V3[]) => m.tri(q[(k + 1) % n], p, [cx, cy, z0]))
    else m.loft([ring(cx, cy, r0, n, a0, z0), ring(cx, cy, r1, n, a0, z1)])
  }
  if (!caps) return
  if (prof[0][0] > 1e-6) m.cap(ring(cx, cy, prof[0][0], n, a0, prof[0][1]), false)
  const l = prof[prof.length - 1]
  if (l[0] > 1e-6) m.cap(ring(cx, cy, l[0], n, a0, l[1]), true)
}
/** A polygon turned so that its front faces the point t. */
export function facing(m: Part, q: V3[], t: V3) {
  const u = q[1].map((v: number, i: number) => v - q[0][i]), v = q[2].map((w: number, i: number) => w - q[0][i])
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const s = n[0] * (t[0] - q[0][0]) + n[1] * (t[1] - q[0][1]) + n[2] * (t[2] - q[0][2])
  fan(m, s >= 0 ? q : [...q].reverse())
}
const up = (m: Part, q: V3[]) => facing(m, q, [q[0][0], q[0][1], q[0][2] + 1000])

// ================================================================ levels and plan (metres above y = 0; plan in the turned frame)
const HX = [5.75, 5.6, 5.5, 5.42, 5.34, 5.26] // tower half widths, stage by stage
const Z = [9.2, 12.1, 17.4, 24.2, 31.5, 39.6, 49.4] // gallery floor, gallery top, then the string courses up to the eaves
const ZG = 60.0, ZT = 87.1, ZV = 92.8 // tower gables, copper apex, weather vane
const TX = -40.15, TN = 10.2, TS = -11.75 // the towers' axes
const WX = -46.9 // the west front's plane
const CY = -0.75 // the church's axis
const RIDGE = 33.1, NS = -7.5, NN = 6.5 // nave ridge, nave walls
const AN = 19.2, AZ = 20.9 // north aisle wall and its top
const CRX = 26.7, X0 = 19.5, X1 = 33.9 // crossing
const TER = 1.25 // terrace before the west front
const SEAM = -18.75 // the transept's south wall, held back 0.65 from the Glocke's shared line (y -19.4)
const GN = 0.62 // street north of the church on the map terrain

type Mats = { stone: Part; brick: Part; cu: Part; dark: Part; win: Part; gold: Part }

export function build(D: boolean): Mats {
  const M: Mats = { stone: new Part(), brick: new Part(), cu: new Part(), dark: new Part(), win: new Part(), gold: new Part() }
  const { stone, brick, cu, dark, win, gold } = M
  const P = 0.07

  // ---------------------------------------------------------------- shared pieces
  /** A blind arch: weathered ochre field in a cut recess with a dark column-and-arch band (detail), a flat field (low). */
  function blind(f: Face, p: XY[], o: { d?: number; w?: number; in?: Cut[]; m?: Part; foot?: boolean } = {}): Cut[] {
    if (!D) { // a dark outline behind the field
      const c = (p[0][0] + p[1][0]) / 2, w = (p[1][0] - p[0][0]) / 2, k = (w + 0.2) / w
      plane(dark, f, p.map(([u, z]: XY): XY => [c + (u - c) * k, z + (z - p[0][1]) * 0.03]), 0.04); plane(o.m ?? gold, f, p, 0.08)
      if (o.foot) rim(o.m ?? gold, f, p, 0, 0.08, false, (a: XY, b: XY) => a[0] !== b[0])
      return []
    }
    mould(dark, f, open(p), o.w ?? 0.24, 0.08)
    if (o.foot) for (const q of [p[0][0] - (o.w ?? 0.24), p[1][0]]) fan(dark, [at(f, q, p[0][1], 0), at(f, q + (o.w ?? 0.24), p[0][1], 0), at(f, q + (o.w ?? 0.24), p[0][1], 0.08), at(f, q, p[0][1], 0.08)])
    return [{ p, d: -(o.d ?? 0.32), m: o.m ?? gold, side: dark, lip: 0.08, in: o.in }]
  }
  /** A church window: a stepped reveal, glass, mullions, sub-arches and a circle in the head (detail); a flat panel (low). */
  function window(f: Face, c: number, hw: number, z0: number, zt: number, lights: number, o: { round?: boolean; m?: Part; bars?: Part; hood?: boolean } = {}): Cut[] {
    const sh = (h: number, a: number, b: number, n: number) => (o.round ? round(c, h, a, b, n) : lancet(c, h, a, b, n)), bm = o.bars ?? stone
    if (!D) {
      plane(win, f, sh(hw, z0, zt, 2), P)
      if (lights > 2) plane(stone, f, rect(c - 0.1, c + 0.1, z0, zt - hw * 1.5), 2 * P)
      return []
    }
    const w = hw - 0.24, n = hw > 2 ? 4 : 3, zs = zt - 0.28 - (o.round ? w : w * 1.55), lw = (2 * w) / lights
    if (lights > 1) {
      const zl = zs - (lights > 2 ? lw * 0.35 : 0)
      for (let k = 1; k < lights; k++) strip(bm, f, [c - w + lw * k, z0 + 0.2], [c - w + lw * k, zl], 0.15, -0.43)
      for (let k = 0; k < lights; k++) { const a = c - w + lw * k; strip(bm, f, [a + 0.03, zl], [a + lw / 2, zl + lw * 0.75], 0.13, -0.43); strip(bm, f, [a + lw / 2, zl + lw * 0.75], [a + lw - 0.03, zl], 0.13, -0.43) }
      const cr = Math.min(w * 0.36, 0.75), cz = zs + (o.round ? w * 0.42 : w * 0.86)
      if (cr > 0.2) plane(bm, f, disc(c, cz, cr + 0.13, 8), -0.42, [disc(c, cz, cr, 8)])
    }
    if (hw > 1) strip(bm, f, [c - w, (z0 + zs) / 2], [c + w, (z0 + zs) / 2], 0.12, -0.43)
    if (o.hood) band(stone, f, open(sh(hw, z0 + (zt - z0) * 0.5, zt, n)), 0.2, 0, 0.14)
    if (hw < 1.8) return [{ p: sh(w + 0.06, z0, zt - 0.2, n), d: -0.5, side: stone, m: win }]
    return [{ p: sh(hw, z0, zt, n), d: -0.2, side: stone, m: o.m, in: [{ p: sh(w, z0 + 0.2, zt - 0.28, n), d: -0.5, m: win }] }]
  }
  /** A string course round a square tower, its slopes joining the wall below and the narrower wall above. */
  function course(cx: number, cy: number, h0: number, h1: number, z: number, out = 0.28, m = dark) {
    m.loft(D ? [quadRing(cx, cy, h0, h0, z - 0.42), quadRing(cx, cy, h0 + out, h0 + out, z - 0.1), quadRing(cx, cy, h0 + out, h0 + out, z + 0.06), quadRing(cx, cy, h1, h1, z + 0.36)]
      : [quadRing(cx, cy, h0, h0, z - 0.45), quadRing(cx, cy, h0 + out, h0 + out, z), quadRing(cx, cy, h1, h1, z + 0.36)])
  }
  /** A straight string course on one face. */
  const string = (f: Face, u0: number, u1: number, z: number, out = 0.18, m = dark, ends = '') => ext(m, f, [[0, z - 0.28], [out, z - 0.08], [out, z + 0.08], [0, z + 0.24]], u0, u1, [3], ends)
  /** A corbel frieze of little hanging arches under a course (detail only). */
  function frieze(f: Face, u0: number, u1: number, z: number, n: number, h = 0.8, d = 0.14) {
    if (!D) return
    const w = (u1 - u0) / n, p: XY[] = [[u1, z], [u0, z], [u0, z - h]]
for (let i = 0; i < n; i++) { const a = u0 + w * i; p.push([a + w * 0.18, z - h], [a + w / 2, z - h * 0.25], [a + w * 0.82, z - h]) }
    p.push([u1, z - h])
    const q = p.filter((v: XY, i: number) => { const o = p[(i + 1) % p.length]; return Math.hypot(v[0] - o[0], v[1] - o[1]) > 1e-6 })
    void d; plane(stone, f, q, P + 0.01)
  }
  /** A buttress in steps [depth, top z] from the ground up, each step weathered back to the next. */
  function buttress(m: Part, f: Face, u: number, w: number, steps: XY[], zt: number) {
    const sec: XY[] = [[0, 0]]
    steps.forEach(([d, z]: XY, i: number) => { const nd = i + 1 < steps.length ? steps[i + 1][0] : 0; sec.push([d, i ? steps[i - 1][1] + (steps[i - 1][0] - d) * 0.8 : 0], [d, z]); if (i + 1 === steps.length) sec.push([nd, zt]) })
    ext(m, f, sec, u - w / 2, u + w / 2, [0, sec.length - 1])
    if (D) steps.slice(0, -1).forEach(([d, z]: XY) => { box(dark, f, u - w / 2 - 0.07, u + w / 2 + 0.07, z - 0.12, z + 0.06, 0, d + 0.09) })
  }
  /** A pinnacle: shaft, gablet collar, crocketed spirelet and finial. */
  function pinnacle(x: number, y: number, h: number, z0: number, z1: number, zt: number) {
    post(dark, x, y, h, h, z0, z1, 0, D ? 'tb' : 'b')
    if (D) {
      post(dark, x, y, h * 1.35, h * 1.35, z1 - 0.12, z1 + 0.14)
      for (let k = 1; k < 3; k++) { const z = z1 + ((zt - z1) * k) / 3.2, r = h * 1.1 * (1 - k / 3.5); post(dark, x, y, r, r, z - 0.07, z + 0.09) }
      post(dark, x, y, 0.17, 0.17, zt - 0.32, zt - 0.14)
    }
    cone(dark, quadRing(x, y, h * 0.8, h * 0.8, D ? z1 + 0.14 : z1), [x, y, zt])
    if (!D) dark.cap(quadRing(x, y, h, h, z1), true)
  }
  /** A small gabled roof dormer: box, louvre, pitched cap; `a` is its outward direction. */
  function dormer(m: Part, x: number, y: number, z: number, a: number, w = 0.55, h = 1.0) {
    const f = faceAt(x, y, a), back = 1.6
    box(m, f, -w, w, z, z + h, -back, 0, '')
    plane(win, f, rect(-w * 0.6, w * 0.6, z + h * 0.25, z + h * 0.9), P)
    const g = (d: number): V3[] => [at(f, -w - 0.18, z + h, d), at(f, w + 0.18, z + h, d), at(f, 0, z + h + w * 1.5, d)]
    const a0 = g(0.18), b0 = g(-back)
    fan(m, a0); fan(m, [...b0].reverse())
    for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; fan(m, [a0[i], b0[i], b0[j], a0[j]]) }
  }
  /** A pitched roof on a rectangle, its ridge along x or y at c; closed underneath by a soffit strip. m by side: [minus, plus]. */
  function pitched(dir: 'x' | 'y', a0: number, a1: number, lo: number, c: number, hi: number, ze0: number, ze1: number, zr: number, ms: [Part, Part], ov = 0.3) {
    const Q = (a: number, b: number, z: number): V3 => (dir === 'x' ? [a, b, z] : [b, a, z])
    for (const [e, ze, m, s] of [[lo, ze0, ms[0], -1], [hi, ze1, ms[1], 1]] as [number, number, Part, number][]) {
      const k = (zr - ze) / Math.abs(c - e), o = e + s * ov, zo = ze - ov * k, th = 0.22, am = (a0 + a1) / 2
      up(m, [Q(a0, o, zo), Q(a1, o, zo), Q(a1, c, zr), Q(a0, c, zr)])
      if (ov <= 0) continue
      facing(dark, [Q(a0, o, zo - th), Q(a1, o, zo - th), Q(a1, o, zo), Q(a0, o, zo)], Q(am, o + s * 99, zo))
      facing(dark, [Q(a0, e, zo - th), Q(a1, e, zo - th), Q(a1, o, zo - th), Q(a0, o, zo - th)], Q(am, o, zo - 99))
      for (const [a, t] of [[a0, -99], [a1, 99]] as XY[]) facing(m, [Q(a, e, zo - th), Q(a, o, zo - th), Q(a, o, zo), Q(a, e, ze)], Q(a + t, o, zo))
    }
  }
  /** Coping bars along a gable's rakes, standing over the roof behind, and the gable's back. */
  function coping(m: Part, f: Face, c: number, hw: number, ze: number, zr: number, w = 0.45, back = -0.7, front = 0.16) {
    for (const k of [-1, 1]) { const a: XY = [c + k * hw, ze], b: XY = [c, zr]; k > 0 ? bar(m, f, a, b, w, back, front, true, true) : bar(m, f, b, a, w, back, front, true, true) }
  }

  // ================================================================ WEST TOWERS
  for (const [cy, north] of [[TN, true], [TS, false]] as [number, boolean][]) {
    const faces: [Face, string][] = [[faceAt(TX, cy, W), 'W'], [faceAt(TX, cy, E), 'E'], [faceAt(TX, cy, N), 'N'], [faceAt(TX, cy, S), 'S']]
    for (const [f0, k] of faces) {
      const outer = north ? 'N' : 'S', inner = !(k === 'W' || k === 'E' || k === outer)
      const F = (i: number): Face => ({ ...f0, x: f0.x + f0.nx * HX[i], y: f0.y + f0.ny * HX[i] })
      // ground stage: on the outer side a corbel frieze and a quatrefoil light; the west side stands behind the front
      {
        const f = F(0), h = HX[0], cuts: Cut[] = []
        if (k === outer) {
          if (D) { cuts.push({ p: rect(-4.5, 4.5, 2.6, 8.7), d: -0.25, m: stone, in: north ? [{ p: disc(0.4, 5.6, 0.95, 12), d: -0.6, m: win }] : [] }); frieze({ ...f, x: f.x - f.nx * 0.25, y: f.y - f.ny * 0.25 }, -4.5, 4.5, 8.7, 8, 0.9, 0.2); if (north) band(dark, f, disc(0.4, 5.6, 1.0, 12), 0.22, -0.25, 0.05, true, true) }
          else if (north) plane(win, f, disc(0.4, 5.6, 0.95, 8), P)
        }
        if (k !== 'W') { relief(stone, f, rect(-h, h, 0, Z[0] - 0.42), 0, cuts); if (k === outer) relief(stone, F(1), rect(-HX[1], HX[1], Z[0] + 0.36, Z[1] - 0.42), 0, []) }
      }
      if (inner) { // between the towers: only above the cross roof
        const f = F(3); plane(stone, f, rect(-HX[3], HX[3], 23, Z[4] - 0.42), 0)
        for (const i of [1, 2]) plane(stone, F(i), rect(-HX[i], HX[i], Z[i === 1 ? 0 : 2] + 0.36, Z[i + 1] - 0.42), 0)
      }
      // stage 1: four arches, a round-headed window in the third
      if (!inner && k !== 'E') {
        const f = F(1), h = HX[1], cuts: Cut[] = [], z0 = Z[1] + 0.75, zt = Z[2] - 0.75
        for (let i = 0; i < 4; i++) {
          const c = (i - 1.5) * 2.3, wi = i === (north ? 1 : 2)
          const wn = round(c, 0.5, z0 + 0.5, z0 + 2.7, D ? 3 : 2)
          if (!D && wi) plane(win, f, wn, 3 * P)
          if (D && wi) band(dark, { ...f, x: f.x - f.nx * 0.3, y: f.y - f.ny * 0.3 }, open(wn), 0.2, 0, 0.12)
          cuts.push(...blind(f, round(c, 0.94, z0, zt, 2), { d: 0.3, in: wi ? [{ p: wn, d: -0.7, m: win }] : [] }))
        }
        relief(stone, f, rect(-h, h, Z[1] + 0.36, Z[2] - 0.42), 0, cuts)
      }
      // stage 2: three wide arches, each with a pendant twin head
      if (!inner && (k !== 'E' || !north)) {
        const f = F(2), h = HX[2], cuts: Cut[] = [], z0 = Z[2] + 0.75, zt = Z[3] - 0.7
        for (const i of k === 'E' ? [1] : [-1, 0, 1]) {
          const c = i * 3.02, slit = i === 0 && k !== 'E'
          cuts.push(...blind(f, round(c, 1.28, z0, zt, D ? 3 : 2), { in: slit ? [{ p: rect(c - 0.16, c + 0.16, z0 + 1.3, z0 + 3.1), d: -0.6, m: win }] : [] }))
          if (D) { const g = { ...f, x: f.x - f.nx * 0.32, y: f.y - f.ny * 0.32 }; twin(g, c, 1.28, zt - 1.28, 0.2) }
        }
        relief(stone, f, rect(-h, h, Z[2] + 0.36, Z[3] - 0.42), 0, cuts)
      } else if (k === 'E') plane(stone, F(2), rect(-HX[2], HX[2], Z[2] + 0.36, Z[3] - 0.42), 0)
      if (k === 'E') plane(stone, F(1), rect(-HX[1], HX[1], Z[0] + 0.36, Z[2] - 0.42), 0)
      // stage 3: two pairs of tall pointed arches and a slit between them
      if (!inner) {
        const f = F(3), h = HX[3], cuts: Cut[] = [], zt = Z[4] - 0.7, z0 = Z[3] + (k === 'E' ? 3.4 : 0.7)
        const sl = rect(-0.17, 0.17, Z[3] + 2.6, Z[3] + 4.4)
        if (D && k !== 'E') cuts.push({ p: sl, d: -0.5, m: win })
        for (const s of [-1, 1]) for (const t of [-1, 1]) cuts.push(...blind(f, lancet(s * 2.62 + t * 1.0, 0.8, z0, zt, 2), { foot: k === 'E' }))
        relief(stone, f, rect(-h, h, Z[3] + 0.36, Z[4] - 0.42), 0, cuts)
      }
      // stage 4: two broad trefoil-headed arches, twin arches on a pendant column inside
      {
        const f = F(4), h = HX[4], cuts: Cut[] = [], z0 = Z[4] + 0.9, zs = Z[5] - 3.4
        for (const s of [-1, 1]) {
          const c = s * 2.35, w = 1.72, slit: Cut[] = [{ p: rect(c - s * 0.75 - 0.15, c - s * 0.75 + 0.15, z0 + 1.6, z0 + 3.4), d: -0.6, m: win }]
          const p = trefoil(c, w, z0, zs, zs + 2.75, D ? 3 : 2)
          cuts.push(...blind(f, p, { d: 0.36, in: slit, foot: !D }))
          if (D) {
            const g = { ...f, x: f.x - f.nx * 0.36, y: f.y - f.ny * 0.36 }
            twin(g, c, w, zs, 0.26); box(dark, g, c - 0.11, c + 0.11, z0 + 0.95, zs - 0.75, 0, 0.26); box(dark, g, c - 0.2, c + 0.2, z0 + 0.7, z0 + 0.95, 0, 0.3)
          } else plane(dark, f, rect(c - 0.13, c + 0.13, z0 + 0.7, zs), 3 * P)
        }
        relief(stone, f, rect(-h, h, Z[4] + 0.36, Z[5] - 0.42), 0, cuts)
      }
      // stage 5, the belfry: two deep arches, in each twin louvred lancets under a quatrefoil
      {
        const f = F(5), h = HX[5], cuts: Cut[] = [], z0 = Z[5] + 1.0, zt = Z[6] - 1.05
        for (const s of [-1, 1]) {
          const c = s * 2.2, zs = zt - 2.2
          if (D) {
            mould(dark, f, open(arch(c, 1.62, z0, zs, zt, 3)), 0.24, 0.1)
            cuts.push({ p: arch(c, 1.62, z0, zs, zt, 3), d: -0.32, side: dark, lip: 0.1, in: [{ p: arch(c, 1.3, z0 + 0.05, zs, zt - 0.36, 3), d: -0.68 }] })
            const g = { ...f, x: f.x - f.nx * 0.68, y: f.y - f.ny * 0.68 }
            for (const t of [-1, 1]) { plane(win, g, lancet(c + t * 0.56, 0.42, z0 + 0.15, z0 + 4.1, 2), P); for (const q of [0, 1]) strip(dark, g, [c + t * 0.56 - 0.42, z0 + 1.0 + q * 1.2], [c + t * 0.56 + 0.42, z0 + 1.0 + q * 1.2], 0.2, 2 * P) }
            plane(win, g, disc(c, z0 + 5.05, 0.66, 8), P); strip(stone, g, [c, z0 + 4.4], [c, z0 + 5.7], 0.14, 2 * P); strip(stone, g, [c - 0.65, z0 + 5.05], [c + 0.65, z0 + 5.05], 0.14, 0.2)
            for (const t of [-1, 1]) { const q = at(f, c + t * 1.46, 0, -0.16); post(dark, q[0], q[1], 0.11, 0.11, z0, zs, 0, '') }
          } else {
            plane(stone, f, arch(c, 1.62, z0, zs, zt, 2), P)
            plane(win, f, arch(c, 1.05, z0 + 0.1, zs - 0.2, zt - 0.6, 2), 2 * P); plane(stone, f, rect(c - 0.13, c + 0.13, z0 + 0.1, z0 + 4.4), 3 * P)
          }
        }
        relief(stone, f, rect(-h, h, Z[5] + 0.36, Z[6] - 0.42), 0, cuts)
      }
      // the gable: clocks on the north tower's west and north sides, a rose on the inner side of the south one, triple openings elsewhere
      {
        const h = HX[5], f = F(5), tri: XY[] = [[-h, Z[6]], [h, Z[6]], [0, ZG]], cuts: Cut[] = []
        const clock = north && (k === 'W' || k === 'N'), rose = !north && k === 'N'
        if (clock) {
          const cz = Z[6] + 3.05, r = 1.95, n = D ? 16 : 10
          if (D) band(stone, f, disc(0, cz, r, n), 0.25, 0, 0.3, true, true)
          plane(dark, f, disc(0, cz, r, n), 0.1)
          if (D) for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, q = (e: number): XY => [Math.sin(a) * e, cz + Math.cos(a) * e]; strip(gold, f, q(1.3), q(1.78), i % 3 ? 0.17 : 0.26, 0.18) }
          else plane(gold, f, disc(0, cz, r - 0.12, n), 0.17, [disc(0, cz, r - 0.5, n)])
          bar(gold, f, [0.1, cz - 0.2], [-0.55, cz + 0.95], D ? 0.17 : 0.24, 0.1, 0.24, true); bar(gold, f, [0.2, cz - 0.05], [-1.0, cz - 0.02], D ? 0.17 : 0.24, 0.1, 0.27, true)
        } else if (rose) {
          const cz = Z[6] + 3.05
          if (D) { cuts.push({ p: disc(0, cz, 1.85, 16), d: -0.5, m: win }); band(dark, f, disc(0, cz, 1.85, 16), 0.22, 0, 0.14, true, true); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4 + 0.39, x = Math.cos(a) * 1.8, z = Math.sin(a) * 1.8; bar(stone, f, [-x, cz - z], [x, cz + z], 0.16, -0.5, -0.12 - i * 0.07) } }
          else plane(win, f, disc(0, cz, 1.85, 10), P)
        } else if (!D) plane(win, f, rect(-1.0, 1.0, Z[6] + 0.9, Z[6] + 3.6), P)
        else {
          for (const t of [-1, 0, 1]) cuts.push({ p: round(t * 0.78, 0.3, Z[6] + 0.7, Z[6] + (t ? 3.4 : 3.9), 2), d: -0.7, m: win })
          band(dark, f, open(round(0, 1.35, Z[6] + 0.7, Z[6] + 5.0, 3)), 0.18, 0, 0.13, true)
        }
        if (D) { // stepped blind lancets along the rakes
          for (const s of [-1, 1]) [[3.55, 0.5, 2.0], [2.7, 1.9, 3.9], [1.55, 5.4, 6.6]].forEach(([u, a, b]: number[]) => plane(gold, f, lancet(s * u, 0.29, Z[6] + a, Z[6] + b, 1), P))
          plane(win, f, lancet(0, 0.3, Z[6] + 6.0, Z[6] + 7.9, 2), P)
        }
        relief(stone, f, tri, 0, cuts)
        coping(cu, f, 0, h, Z[6] + 0.1, ZG + 0.15, 0.34, -0.25, 0.14)
        if (D) lathe(cu, ...(at(f, 0, 0, 0.02).slice(0, 2) as XY), [[0.07, ZG - 0.2], [0.07, ZG + 1.1], [0.26, ZG + 1.4], [0, ZG + 1.8]], 4)
      }
    }
    // string courses, the eaves cornice with its corner gargoyles
    course(TX, cy, HX[0], HX[1], Z[0]); course(TX, cy, HX[1], HX[1], Z[1]); course(TX, cy, HX[1], HX[2], Z[2]); course(TX, cy, HX[2], HX[3], Z[3]); course(TX, cy, HX[3], HX[4], Z[4]); course(TX, cy, HX[4], HX[5], Z[5])
    course(TX, cy, HX[5], HX[5] - 0.05, Z[6] - 0.02, 0.4)
    if (D) for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const a = Math.atan2(sy, sx); post(dark, TX + sx * 6.0, cy + sy * 6.0, 0.65, 0.16, Z[6] - 0.25, Z[6] + 0.08, a) }
    // the eight-faced copper helm: arrises at the corners and over the gables
    const h = HX[5] + 0.02, base: V3[] = [[TX - h, cy - h, Z[6]], [TX, cy - h, ZG], [TX + h, cy - h, Z[6]], [TX + h, cy, ZG], [TX + h, cy + h, Z[6]], [TX, cy + h, ZG], [TX - h, cy + h, Z[6]], [TX - h, cy, ZG]]
    cone(cu, base, [TX, cy, ZT])
    lathe(dark, TX, cy, D ? [[0.16, ZT - 0.6], [0.16, ZT], [0.42, ZT + 0.15], [0.5, ZT + 0.5], [0.42, ZT + 0.85], [0, ZT + 1.05]] : [[0.2, ZT - 0.6], [0.5, ZT + 0.45], [0, ZT + 1.1]], D ? 7 : 5)
    post(gold, TX, cy, D ? 0.07 : 0.11, D ? 0.07 : 0.11, ZT + 0.9, ZV - (north ? 0.7 : 0.35), 0, 't')
    post(gold, TX, cy, 0.09, 0.75, ZT + 2.75, ZT + 2.95, 0.4)
    if (D) { post(gold, TX, cy, 0.09, 0.5, ZT + 1.6, ZT + 1.75, 0.4); post(gold, TX, cy, 0.75, 0.05, ZV - 1.15, ZV - 0.75, 0.9); post(gold, ...([TX + 0.5, cy + 0.62] as XY), 0.2, 0.05, ZV - 0.8, ZV - 0.05, 0.9) }
  }
  /** A pendant twin arch hanging in a blind arch's head. */
  function twin(g: Face, c: number, w: number, zs: number, d: number) {
    const h = w / 2, half = (s: number): XY[] => Array.from({ length: 4 }, (_: unknown, i: number): XY => { const a = (Math.PI * i) / 3; return [c + s * h + (h - 0.12) * Math.cos(a), zs - 0.1 + (h - 0.12) * 1.15 * Math.sin(a)] })
    for (const s of [1, -1]) { const a = half(s); mould(stone, g, a, 0.2, d); for (let i = 0; i + 1 < a.length; i++) fan(stone, [at(g, ...a[i], 0), at(g, ...a[i], d), at(g, ...a[i + 1], d), at(g, ...a[i + 1], 0)]) }
    box(stone, g, c - 0.16, c + 0.16, zs - 0.55, zs - 0.05, 0, d + 0.03)
  }
  /** A round trefoil arch: two side lobes and a higher middle one. */
  function trefoil(c: number, w: number, z0: number, zs: number, zt: number, n: number): XY[] {
    const r = w * 0.56, p: XY[] = [[c - w, z0], [c + w, z0]], right: XY[] = []
    for (let i = 0; i < n; i++) { const a = (i / n) * 1.75; right.push([w - r + r * Math.cos(a), zs + r * 1.1 * Math.sin(a)]) }
    const zc = zt - r; for (let i = 0; i < n; i++) { const a = -0.05 + ((Math.PI / 2 + 0.05) * i) / n; right.push([r * 1.02 * Math.cos(a), zc + r * Math.sin(a)]) }
    p.push(...right.map(([x, z]: XY): XY => [c + x, z]), [c, zt], ...right.reverse().map(([x, z]: XY): XY => [c - x, z]))
    return p
  }

  // ================================================================ WEST FRONT: portals, mosaics, dwarf gallery
  {
    const f = faceAt(WX, 0, W), UL = -16.1, UR = 17.6, TXF = TX - HX[1], back = TXF - WX // u = -y; the front stands this far before the towers
    const gT = Z[1] - 0.42, G0 = Z[0] + 0.24
    const cuts: Cut[] = []
    // dwarf gallery: 17 arches on columns before an open walk, 16 bays of 1.8 m
    const g0 = -13.6 - 0.0, gs = 1.806, ghw = 0.72, gz = 10.75, gt = 11.42, gd = 0.95
    if (D) {
      const n = 3, op: XY[] = [[g0 - ghw, G0], [g0 + 16 * gs + ghw, G0]]
      for (let i = 16; i >= 0; i--) { const c = g0 + i * gs; for (let k = 0; k <= 2 * n; k++) { const a = (Math.PI * k) / (2 * n); op.push([c + ghw * Math.cos(a), gz + (gt - gz) * Math.sin(a)]) } }
      cuts.push({ p: op, d: -0.32, open: true })
      const a = op[0][0], b = op[1][0], zc = gt + 0.1
      relief(dark, f, rect(a, b, G0, zc), -gd, [2, 14].map((i: number): Cut => ({ p: round(g0 + i * gs, 0.42, G0 + 0.05, G0 + 1.9, 4), d: -1.1, m: win })))
      plane(stone, f, [[b, zc], [a, zc], ...[...op.slice(2)].reverse()], -0.32, [], true)
      facing(stone, [at(f, a, G0, 0), at(f, b, G0, 0), at(f, b, G0, -gd), at(f, a, G0, -gd)], at(f, 0, 99, 0))
      facing(stone, [at(f, a, zc, -0.32), at(f, b, zc, -0.32), at(f, b, zc, -gd), at(f, a, zc, -gd)], at(f, 0, -99, 0))
      facing(stone, [at(f, a, G0, -0.32), at(f, a, zc, -0.32), at(f, a, zc, -gd), at(f, a, G0, -gd)], at(f, 99, 10, -0.5))
      facing(stone, [at(f, b, G0, -0.32), at(f, b, zc, -0.32), at(f, b, zc, -gd), at(f, b, G0, -gd)], at(f, -99, 10, -0.5))
      for (let i = 0; i < 16; i++) { const q = at(f, g0 + (i + 0.5) * gs, 0, -0.18); post(stone, q[0], q[1], 0.13, 0.13, G0, gz, 0, '') }
    } else for (let i = 0; i < 17; i++) plane(dark, f, round(g0 + i * gs, ghw, G0 + 0.1, gt, 2), P)
    // the two round portals: stepped jambs and archivolts, a carved tympanum over a dark door
    for (const c of [-9.75, 11.05]) {
      const zs = 5.0, sill = 1.75
      if (D) {
        let q: Cut = { p: rect(c - 1.25, c + 1.25, sill + 0.15, zs), d: -1.45, m: dark }
        const tym: Cut = { p: arch(c, 1.27, zs, zs + 0.15, zs + 1.34, 5).slice(2), d: -1.2, m: stone }
        const steps = [1.45, 1.75, 2.05, 2.35, 2.65]
        let floor: Cut[] = [q, tym]
        steps.forEach((r: number, i: number) => { q = { p: arch(c, r, sill + (4 - i) * 0.03, zs, zs + r, 5), d: -1.08 + i * 0.24, m: i % 2 ? gold : stone, side: i % 2 ? dark : gold, in: floor }; floor = [q] })
        cuts.push(floor[0])
        band(dark, f, open(arch(c, 2.72, TER, zs, zs + 2.72, 5)), 0.24, 0, 0.16, true)
        for (const s of [-1, 1]) [1.6, 1.9, 2.2, 2.5].forEach((r: number, i: number) => { const x = at(f, c + s * r, 0, -1.08 + (i + 1) * 0.24 + 0.02 - 0.05); post(i % 2 ? stone : dark, x[0], x[1], 0.1, 0.1, sill, zs, Math.PI / 4, '') })
        // lamb and figures of the tympanum as three low masses; a door seam
        const t = { ...f, x: f.x + 1.2 }; for (const s of [-0.75, 0, 0.75]) plate(stone, t, disc(c + s, zs + 0.72 + (s ? 0 : 0.2), s ? 0.26 : 0.4, 7), 0, 0.12)
        const dr = { ...f, x: f.x + 1.45 }; bar(gold, dr, [c, sill + 0.1], [c, zs - 0.1], 0.07, 0, 0.08, true); for (const s of [-1, 1]) plate(dark, dr, rect(c + s * 0.62 - 0.4, c + s * 0.62 + 0.4, sill + 0.4, zs - 0.4), 0, 0.1)
      } else {
        plane(gold, f, round(c, 2.85, sill, zs + 2.85, 3), P); plane(stone, f, round(c, 2.0, sill, zs + 2.0, 3), 2 * P); plane(dark, f, rect(c - 1.25, c + 1.25, sill, zs), 3 * P)
      }
      // the steps up from the terrace
      const st = D ? 5 : 2
      for (let i = 0; i < st; i++) { const z = TER + ((sill - TER) * (i + 1)) / st, r = 3.03 + (st - 1 - i) * 0.3 * (5 / st), dd = 0.35 + (st - 1 - i) * 0.32 * (5 / st); ext(stone, f, [[-0.0, TER], [dd, TER], [dd, z], [-0.0, z]], c - r, c + r, [0, 3]) }
    }
    // the two gold mosaics over small round-headed doors
    for (const c of [-2.75, 4.15]) {
      const zb = 4.95, zt = 7.55, m = arch(c, 2.7, zb, zb, zt, D ? 6 : 4)
      if (D) {
        cuts.push({ p: m, d: -0.3, m: gold })
        band(dark, f, open(arch(c, 2.72, zb, zb, zt + 0.02, 6)), 0.26, 0, 0.14, true)
        const g = { ...f, x: f.x + 0.3 }, fig = (u: number, h: number, w: number, mt: Part, z = 0.5) => plate(mt, g, [[c + u - w, zb + 0.02], [c + u + w, zb + 0.02], [c + u + w * 0.55, zb + h * 0.8], [c + u + w * 0.35, zb + h], [c + u - w * 0.35, zb + h], [c + u - w * 0.55, zb + h * 0.8]], 0, 0.05 + z * 0.1)
        ;[-2.0, -1.45, 1.35, 1.95].forEach((u: number, i: number) => fig(u, i === 0 || i === 3 ? 1.05 : 1.45, 0.24, i % 2 ? win : dark))
        if (c > 0) { bar(dark, g, [c, zb + 0.1], [c, zb + 2.25], 0.12, 0, 0.09, true); bar(dark, g, [c - 0.8, zb + 1.85], [c + 0.8, zb + 1.85], 0.12, 0, 0.12, true); fig(0, 1.75, 0.16, stone, 1); fig(-0.8, 1.25, 0.24, win); fig(0.75, 1.25, 0.24, brick) }
        else { bar(dark, g, [c - 1.1, zb + 0.35], [c + 0.75, zb + 1.35], 0.16, 0, 0.18, true); fig(0.1, 0.95, 0.42, stone, 1); fig(-0.75, 1.95, 0.27, brick); fig(0.75, 1.7, 0.26, win) }
        cuts.push({ p: round(c, 0.8, TER + 0.12, 3.15, 5), d: -0.75, m: dark })
        band(stone, f, open(round(c, 1.12, TER + 0.05, 3.5, 6)), 0.26, 0, 0.14, true)
        string(f, c - 2.8, c + 2.8, zb - 0.12, 0.12, stone)
      } else {
        plane(gold, f, m, P); plane(dark, f, round(c, 0.8, TER, 3.15, 2), P)
        for (const [u, w, h, mt] of [[-1.35, 0.7, 1.2, brick], [0.1, 0.4, 1.7, stone], [1.4, 0.65, 1.2, win]] as [number, number, number, Part][]) plane(mt, f, rect(c + u - w / 2, c + u + w / 2, zb + 0.02, zb + h), 2 * P)
      }
    }
    if (D) cuts.push({ p: round(0.72, 0.36, 7.0, 8.4, 3), d: -0.5, m: win })
    relief(stone, f, rect(UL, UR, 0, gT), 0, cuts)
    // the five statue columns: beast, column, seated or standing figure, tower canopy
    for (const [i, y] of [13.15, 6.2, -0.75, -7.65, -14.6].entries()) {
      const u = -y
      box(dark, f, u - 0.6, u + 0.6, 0, TER + 0.56, 0, 1.22, 'b')
      if (D) {
        box(dark, f, u - 0.5, u + 0.5, TER + 0.56, 5.0, 0, 0.16, 'b')
        const q = (d: number): XY => at(f, u, 0, d).slice(0, 2) as XY
        post(dark, ...q(0.55), 0.4, 0.3, TER + 0.5, TER + 1.05); post(dark, ...(at(f, u - 0.28, 0, 0.8).slice(0, 2) as XY), 0.2, 0.18, TER + 0.8, TER + 1.3) // the crouching beast and its head
        lathe(gold, ...q(0.5), [[0.22, TER + 1.0], [0.18, TER + 1.1], [0.18, 2.75], [0.36, 3.15]], 6)
        lathe(stone, ...q(0.5), i === 2 ? [[0.38, 3.2], [0.4, 3.75], [0.28, 4.25], [0.3, 4.45], [0.12, 4.62]] : [[0.27, 3.2], [0.25, 3.8], [0.3, 4.4], [0.1, 4.6]], 6)
        lathe(stone, ...q(0.5), [[0.08, 4.58], [0.15, 4.72], [0.13, 4.9], [0, 5.02]], 6)
        box(dark, f, u - 0.55, u + 0.55, 5.15, 5.6, 0, 0.95); post(dark, ...q(0.42), 0.27, 0.27, 5.6, 6.15); cone(dark, quadRing(...q(0.42), 0.34, 0.34, 6.15), [...q(0.42), 6.75]); dark.cap(quadRing(...q(0.42), 0.34, 0.34, 6.15), false)
      } else { box(stone, f, u - 0.3, u + 0.3, 1.4, 4.9, 0, 0.75, 'b'); box(dark, f, u - 0.5, u + 0.5, 4.9, 6.2, 0, 0.9) }
    }
    // cornices and the returns of the front to the towers, its lean-to top
    string(f, UL, UR, Z[0], 0.24)
    if (D) frieze(f, UL + 0.2, UR - 0.2, Z[0] - 0.28, 34, 0.42, 0.11)
    ext(dark, f, [[-back - 0.4, gT], [0, gT], [0.3, gT + 0.25], [0.3, gT + 0.42], [-back - 0.4, Z[1] + 0.8]], UL, UR, [])
    facing(stone, [[WX, -UL, 0], [WX + back + 0.4, -UL, 0], [WX + back + 0.4, -UL, gT], [WX, -UL, gT]], [WX, 999, 5])
    facing(stone, [[WX, -UR, 0], [WX + back + 0.4, -UR, 0], [WX + back + 0.4, -UR, gT], [WX, -UR, gT]], [WX, -999, 5])
    for (const y of [-UL, -UR]) { const s = Math.sign(y); facing(stone, [[WX + back, y, 0], [WX + back, y - s * 0.8, 0], [WX + back, y - s * 0.8, gT], [WX + back, y, gT]], [999, y, 5]) }
    // terrace and its steps, wrapping round the north tower's foot
    const ns = D ? 3 : 1
    for (let i = 0; i < ns; i++) { const r = 2.7 + i * 0.38, z = TER - i * 0.18; stone.loft([[[WX - r, -18.2 - i * 0.38, 0], [TX + 1, -18.2 - i * 0.38, 0], [TX + 1, 16.6 + i * 0.38, 0], [WX - r, 16.6 + i * 0.38, 0]], [[WX - r, -18.2 - i * 0.38, z], [TX + 1, -18.2 - i * 0.38, z], [TX + 1, 16.6 + i * 0.38, z], [WX - r, 16.6 + i * 0.38, z]]] as V3[][]); stone.cap([[WX - r, -18.2 - i * 0.38, z], [TX + 1, -18.2 - i * 0.38, z], [TX + 1, 16.6 + i * 0.38, z], [WX - r, 16.6 + i * 0.38, z]], true) }
  }
  // the middle bay: rose, five statues in an arcade, the gable with the coronation, its cross roof
  {
    const cx = -45.4, f = faceAt(cx, CY, W), hw = TN - HX[1] - CY + 0.4, rz = 16.75, cuts: Cut[] = []
    const ze = 24.7, za = 33.6, sill = 21.55
    if (D) {
      cuts.push({ p: disc(0, rz, 3.75, 24), d: -0.25, m: stone, in: [{ p: disc(0, rz, 3.4, 24), d: -0.6, m: win }] })
      band(dark, f, disc(0, rz, 3.78, 24), 0.22, 0, 0.16, true, true)
      const g = { ...f, x: f.x + 0.6 }
      band(stone, g, disc(0, rz, 1.0, 16), 0.2, 0, 0.27, true, true); plane(stone, g, disc(0, rz, 0.4, 8), 0.2)
      for (let i = 0; i < 16; i++) { // sixteen spokes, round heads between them
        const a = ((i + 0.5) * Math.PI) / 8, b = ((i + 1) * Math.PI) / 8, q = (r: number, t: number): XY => [Math.sin(t) * r, rz + Math.cos(t) * r]
        bar(stone, g, q(1.15, a), q(2.95, a), 0.14, 0, 0.24)
        strip(stone, g, q(2.92, a), q(3.36, b), 0.15, 0.2); strip(stone, g, q(3.36, b), q(2.92, a + Math.PI / 8), 0.15, 0.2)
      }
      for (const [u, z] of [[-3.9, 20.1], [3.9, 20.1], [-3.9, 13.4], [3.9, 13.4]] as XY[]) { const q = at(f, u, 0, 0.36); box(dark, f, u - 0.32, u + 0.32, z - 0.75, z - 0.5, 0, 0.7); lathe(dark, q[0], q[1], [[0.26, z - 0.5], [0.3, z + 0.1], [0.18, z + 0.4], [0.2, z + 0.62], [0, z + 0.8]], 5); for (const s of [-1, 1]) strip(dark, f, [u + s * 0.15, z - 0.2], [u + s * 0.48, z + 0.45], 0.24, 0.3) }
    } else {
      plane(stone, f, disc(0, rz, 3.95, 16), P, [disc(0, rz, 3.4, 16)]); plane(win, f, disc(0, rz, 3.4, 16), P)
    }
    if (D) {
      for (let i = -2; i <= 2; i++) {
        const c = i * 1.98, p = lancet(c, 0.8, sill + 0.3, 24.55, 3)
        cuts.push(...blind(f, p, { d: 0.5, w: 0.18 }))
        const q = at(f, c, 0, -0.24); post(dark, q[0], q[1], 0.18, 0.2, 22.2, 22.45); lathe(stone, q[0], q[1], [[0.18, 22.45], [0.2, 23.1], [0.24, 23.4], [0.08, 23.55], [0.13, 23.7], [0, 23.9]], 5)
      }
      cuts.push({ p: lancet(0, 0.85, 26.0, 31.3, 4), d: -0.4, m: gold })
      for (const s of [-1, 1]) cuts.push({ p: arch(s * 1.95, 0.75, 26.0, 27.6, 28.9, 3), d: -0.4, m: gold })
      band(dark, f, open(lancet(0, 0.85, 26.0, 31.3, 4)), 0.16, 0, 0.14, true)
      for (const s of [-1, 1]) band(dark, f, open(arch(s * 1.95, 0.75, 26.0, 27.6, 28.9, 3)), 0.14, 0, 0.12, true)
      for (const [u, z, h] of [[-0.35, 28.7, 1.3], [0.35, 28.7, 1.3], [0, 26.3, 1.4], [-1.9, 26.3, 1.7], [1.9, 26.3, 1.7]] as number[][]) { const q = at(f, u, 0, -0.18); lathe(dark, q[0], q[1], [[0.26, z], [0.28, z + h * 0.55], [0.1, z + h * 0.75], [0.15, z + h * 0.87], [0, z + h]], 5) }
      box(dark, f, -0.8, 0.8, 28.45, 28.7, -0.4, 0.05)
    } else for (let i = -2; i <= 2; i++) plane(gold, f, lancet(i * 1.98, 0.8, sill + 0.3, 24.4, 1), P)
    if (!D) plane(gold, f, lancet(0, 0.95, 26.0, 31.0, 2), P)
    relief(stone, f, [[-hw, Z[0]], [hw, Z[0]], [hw, ze], [0, za], [-hw, ze]], 0, cuts)
    string(f, -5.35, 5.35, sill, 0.2, dark, 'lr'); string(f, -5.1, 5.1, 25.35, 0.14, dark, 'lr')
    coping(dark, f, 0, hw, ze, za, 0.4, -0.6, 0.27)
    // the gable cross in patina
    post(cu, cx + 0.2, CY, 0.11, 0.11, za - 0.2, za + 2.2); post(cu, cx + 0.2, CY, 0.1, 0.7, za + 1.3, za + 1.52)
    // cross roof between the towers: four valleys down to the corners
    const c: V3 = [TX + 0.25, CY, RIDGE], xw = cx - 0.02, xe = -34.4, y0 = TS + HX[3] - 0.2, y1 = TN - HX[3] + 0.2, z = 23.6
    const NW: V3 = [xw, y1, z], SW: V3 = [xw, y0, z], NE: V3 = [xe, y1, RIDGE - (y1 - CY) * ((RIDGE - 25.8) / (3.45 - CY))], SE: V3 = [xe, y0, RIDGE - (CY - y0) * ((RIDGE - 20.6) / (CY - NS))], w: V3 = [xw, CY, RIDGE], n: V3 = [c[0], y1, RIDGE], s: V3 = [c[0], y0, RIDGE], e: V3 = [xe, CY, RIDGE]
    for (const q of [[c, w, NW], [c, NW, n], [c, w, SW], [c, SW, s]] as V3[][]) up(cu, q)
    for (const q of [[c, n, NE], [c, NE, e], [c, s, SE], [c, SE, e]] as V3[][]) up(dark, q)
  }

  // ================================================================ NAVE: roof half brown, half green; south clerestory
  const NVY = 3.45, NVZ = 25.8 // where the nave's north slope meets the aisle roofs
  {
    const xs = -12.8, xn = -19.4, x0 = -35
    const slope = (m: Part, a: number, b: number, y: number, z: number) => up(m, [[a, CY, RIDGE], [b, CY, RIDGE], [b, y, z], [a, y, z]])
    const ov = 0.4, k = (RIDGE - 20.6) / (CY - NS), ys = NS - ov, zs = 20.6 - ov * k
    slope(dark, x0, xs, ys, zs); slope(cu, xs, X0, ys, zs); slope(dark, x0, xn, NVY, NVZ); slope(cu, xn, X0, NVY, NVZ)
    const f = faceAt(0, NS, S), cuts: Cut[] = []
    for (const x of [-19.6, -14.9, -9.0, -3.8, 2.2, 7.4, 13.0, 17.6]) cuts.push(...window(f, x, 0.8, 15.6, 19.2, 1))
    relief(stone, f, rect(x0, X0, 8, 20.3), 0, cuts)
    ext(stone, f, [[0, 19.7], [0.4, 20.0], [0.4, zs + 0.02], [0, 20.5]], x0, X0, [3], 'lr')
    if (D) { for (const x of [-26, -16.5, -7.2, 1.8, 11]) dormer(x < xs ? dark : cu, x, -3.9, 26.6, S, 0.4, 0.75) }
  }

  // ================================================================ SOUTH AISLE: brick chapels, lean-to, sloping buttress walls
  {
    const f = faceAt(0, -19.1, S), ze = 11.4, zi = 14.6, cuts: Cut[] = [], xE = 15.15, xW = -21.4
    ;[[-18.9, 1.25, 3], [-14.0, 1.65, 4], [-8.4, 1.7, 4], [-2.8, 1.7, 4], [2.8, 1.7, 4], [8.4, 1.6, 4], [13.2, 1.15, 3]].forEach(([x, w, l]: number[]) => cuts.push(...window(f, x, w, 4.4, 10.2, l, { m: x < -11 ? brick : stone })))
    relief(brick, f, rect(xW, xE, 0, ze - 0.2), 0, cuts)
    string(f, xW, xE, 3.95, 0.16, stone); if (D) string(f, xW, xE, 1.75, 0.2, stone)
    // behind the Glocke the wall steps back to the seam
    facing(brick, [[xE, -19.1, 0], [xE, SEAM + 0.25, 0], [xE, SEAM + 0.25, ze], [xE, -19.1, ze - 0.2]], [999, -19, 5])
    facing(brick, [[xE, SEAM + 0.25, 0], [X0 + 0.1, SEAM + 0.25, 0], [X0 + 0.1, SEAM + 0.25, ze + 0.1], [xE, SEAM + 0.25, ze + 0.1]], [17, -999, 5])
    facing(brick, [[xW, -19.1, 0], [xW, NS, 0], [xW, NS, zi - 0.05], [xW, -19.1, ze - 0.2]], [-999, -15, 5])
    const slope = (y: number) => ze + ((zi - ze) * (y + 19.1)) / (NS + 19.1), ov = 0.35, yb = -14.7
    for (const [a, b, yo] of [[xW - 0.07, xE + 0.07, -19.1 - ov], [xE, X0 + 0.1, SEAM + 0.15]] as number[][]) {
      up(dark, [[a, yo, slope(yo)], [b, yo, slope(yo)], [b, yb, slope(yb)], [a, yb, slope(yb)]]); up(cu, [[a, yb, slope(yb)], [b, yb, slope(yb)], [b, NS, zi], [a, NS, zi]])
      facing(dark, [[a, yo, slope(yo) - 0.3], [b, yo, slope(yo) - 0.3], [b, yo, slope(yo)], [a, yo, slope(yo)]], [a, -999, 11])
      facing(dark, [[a, yo, slope(yo) - 0.3], [b, yo, slope(yo) - 0.3], [b, yo + 0.5, slope(yo) - 0.3], [a, yo + 0.5, slope(yo) - 0.3]], [a, yo, -999])
    }
    for (const [x, t] of [[xW - 0.07, -999], [xE + 0.07, 999]] as XY[]) facing(dark, [[x, -19.1 - ov, slope(-19.1 - ov) - 0.3], [x, NS, zi - 0.3], [x, NS, zi], [x, -19.1 - ov, slope(-19.1 - ov)]], [t, -15, 12])
    ext(stone, faceAt(-21.95, NS, S), [[0, 8], [7.35, 8], [7.35, 13.4], [0, 19.1]], -0.6, 0.6, [3]) // the westernmost stands down on the annex
    for (const x of [-12.05, -0.7, 10.15]) { // flying buttress walls riding on the roof
      const g = faceAt(x, NS, S), top: XY[] = [[0, 19.1], [7.35, 13.4], [7.35, 12.3], [0, 14.2]]
      ext(stone, g, [...top].reverse(), -0.6, 0.6, [0, 3])
      if (D) ext(dark, g, [[0, 19.35], [0, 19.05], [7.5, 13.25], [7.5, 13.65]], -0.72, 0.72, [0])
    }
  }

  // ================================================================ NORTH AISLE: buttressed bays, balustrade, tent roofs, the wide gable
  {
    const f = faceAt(0, AN, N), U = (x: number) => -x, cuts: Cut[] = [], xW = -30.8, xE = X0
    const bays = [-27.2, -21.1, -15.6, 1.0, 6.5, 12.05, 17.35], G = -7.3
    for (const x of bays) { const o = D ? (x === bays[0] ? 0.35 : 0) : 0; cuts.push(...window(f, U(x + o), 1.4, 4.7, 10.6, 3), ...window(f, U(x + o), 1.4, 12.1, 19.0, 3)) }
    cuts.push(...window(f, U(G), 2.15, 9.95, 20.0, 5))
    relief(stone, f, rect(U(xE), U(xW), 0, AZ), 0, cuts)
    if (D) { // the ogee hood over the great window, its crockets and finial
      band(dark, f, open(lancet(U(G), 2.4, 16.8, 20.25, 5)), 0.24, 0, 0.25, true)
      const c = U(G); for (const s of [-1, 1]) for (const [u, z] of [[2.75, 17.6], [2.5, 18.6], [1.9, 19.6], [1.2, 20.35]] as XY[]) box(dark, f, c + s * u - 0.14, c + s * u + 0.14, z - 0.05, z + 0.3, 0.05, 0.4)
      bar(dark, f, [c, 20.3], [c, 23.1], 0.2, 0.1, 0.42, true, true); box(dark, f, c - 0.42, c + 0.42, 22.3, 22.55, 0.02, 0.6); box(dark, f, c - 0.25, c + 0.25, 22.95, 23.2, 0.1, 0.5)
    }
    const but = [-23.85, -18.35, -12.85, -1.8, 3.75, 9.25, 14.85], seg: number[] = [xW + 0.1, ...but, xE]
    for (let i = 0; i + 1 < seg.length; i++) { const a = U(seg[i + 1]) + (i + 2 < seg.length ? 0.62 : 0), b = U(seg[i]) - (i ? 0.62 : 0), mid = i === 3; if (D || !mid) { if (!mid) string(f, a, b, 11.75, 0.16); else { string(f, a, U(G) - 2.4, 11.75, 0.16); string(f, U(G) + 2.4, b, 11.75, 0.16) } } if (D && !mid) string(f, a, b, 4.35, 0.2); if (D) string(f, a, b, 1.45, 0.22, stone) }
    for (const x of but) { buttress(stone, f, U(x), 1.25, D ? [[2.45, 5.0], [2.05, 11.7], [1.6, 16.0], [1.1, 18.6]] : [[2.45, 11.7], [1.6, 17.6]], 20.3); pinnacle(x, AN + 0.35, 0.36, 19.6, 23.0, 25.7) }
    { // the north-west corner's diagonal buttress and pinnacle
      const g = faceAt(xW + 0.5, AN - 0.6, (3 * Math.PI) / 4); buttress(stone, g, 0, 1.3, D ? [[2.8, 5.0], [2.5, 11.7], [2.1, 16.0], [1.6, 18.6]] : [[2.8, 11.7], [2.1, 17.6]], 20.3); pinnacle(xW + 0.25, AN - 0.15, 0.36, 19.6, 23.0, 25.7)
      const w = faceAt(xW, 0, W); relief(stone, w, rect(-AN, -13, 0, AZ), 0, [])
    }
    // balustrade: a parapet rail over crossing tracery bars
    const bz = AZ + 1.25
    box(dark, f, U(xE), U(xW) + 0.08, AZ - 0.14, AZ + 0.16, -0.3, 0.2); ext(dark, f, [[-0.1, bz - 0.2], [0.15, bz - 0.2], [0.15, bz], [-0.1, bz]], U(xE), U(xW) + 0.08)
    if (D) for (let i = 0; i + 1 < seg.length; i++) {
      const a = U(seg[i + 1]) + 0.36, b = U(seg[i]) - 0.36, n = Math.max(2, Math.round((b - a) / 1.3)), w = (b - a) / n
      for (let k = 0; k < n; k++) { const u = a + k * w; for (const [a, b] of [[u + 0.02, u + w - 0.02], [u + w - 0.02, u + 0.02]] as XY[]) { strip(dark, f, [a, AZ + 0.16], [b, bz - 0.2], 0.16, a < b ? 0.1 : 0.03); strip(dark, faceAt(0, AN, S), [-a, AZ + 0.16], [-b, bz - 0.2], 0.16, a < b ? -0.02 : 0.05) } }
    } else { plane(dark, f, rect(U(xE), U(xW), AZ + 0.16, bz - 0.2), 0.02); plane(dark, f, rect(U(xE), U(xW), AZ + 0.16, bz - 0.2), -0.04, [], true) }
    // walk behind the balustrade and the kerb under the roofs
    const yr = 18.35, zr = 21.4
    up(dark, [[xW, AN, AZ], [xE, AN, AZ], [xE, yr, AZ], [xW, yr, AZ]]); facing(stone, [[xW, yr, AZ], [xE, yr, AZ], [xE, yr, zr], [xW, yr, zr]], [0, 999, zr])
    // tents
    const cx = [bays[0], bays[1], bays[2], G, bays[3], bays[4], bays[5], bays[6]], val = [xW, -24.0, -18.35, -12.85, -1.8, 3.75, 9.25, 14.85, xE]
    const cricket = [dark, dark, cu, cu, cu, dark, dark, cu, dark], gz = 29.7, gy = 1.15 // brown and green valley sheets, off the orthophoto
    const V = (i: number): V3 => [val[i], yr, zr]
    const A = (i: number): V3 => (i === 3 ? [G, gy, gz] : [cx[i], NVY, NVZ]), B = (i: number): V3 => (i === 3 ? [G, 18.8, gz] : [cx[i], 16.3, NVZ])
    cx.forEach((x: number, i: number) => {
      up(cu, [A(i), B(i), V(i)]); up(cu, [A(i), B(i), V(i + 1)])
      if (i !== 3) { facing(cu, [B(i), V(i), V(i + 1)], [x, 999, 30]); dormer(cu, x, 17.75, 21.75, N, D ? 0.42 : 0.5, D ? 0.75 : 0.9); if (D) lathe(cu, x, 16.3, [[0.1, NVZ - 0.4], [0.05, NVZ + 0.55], [0.13, NVZ + 0.65], [0, NVZ + 0.85]], 5) }
      if (i < 7) up(cricket[i + 1], i === 2 || i === 3 ? [A(i), V(i + 1), A(i + 1)] : [A(i), V(i + 1), A(i + 1)])
    })
    up(cu, [[G, gy, gz], [cx[2], NVY, NVZ], [cx[4], NVY, NVZ]]) // the gable roof's foot on the nave slope
    facing(dark, [[-35, NVY - 0.4, 23], [-35, 7, 23], [-35, 7, NVZ - ((7 - NVY) * 2.5) / 8.55], [-35, NVY, NVZ], [-35, NVY - 0.4, NVZ]], [-999, 5, 24])
    up(dark, [A(0), V(0), [xW, 12, 23.3], [-35, 12, 23.3], [-35, NVY, NVZ]]); facing(stone, [[xW, yr, zr], [xW, 12, 23.3], [xW, 12, 15], [xW, yr, 15]], [-999, 15, 22])
    facing(stone, [[-35, 13.55, 20], [xW, 13.55, 20], [xW, 13.55, 22.8], [-35, 13.55, 22.8]], [0, 999, 20]); up(dark, [[xW, 12, 23.3], [-35, 12, 23.3], [-35, 13.6, 22.82], [xW, 13.6, 22.82]])
    up(dark, [A(7), V(8), [X0 + 0.08 + (NVZ - 21.41) * (7.2 / (29.8 - 21.41)), NVY, NVZ]])
    // the wide gable
    const g = faceAt(G, 18.95, N), hw = 5.5, zb = AZ + 0.1, zt = 30.1, gc: Cut[] = []
    if (D) {
      for (const [u, a, b] of [[0, 23.4, 29.0], [-1.7, 21.8, 26.4], [1.7, 21.8, 26.4], [-3.25, 21.6, 23.6], [3.25, 21.6, 23.6]] as number[][]) gc.push({ p: lancet(u, 0.58, a, b, 3), d: -0.28, side: dark })
      for (const u of [-0.85, 0.85, -2.5, 2.5]) bar(dark, g, [u, zb], [u, zt - (Math.abs(u) / hw) * (zt - zb) - 0.4], 0.24, 0, 0.2, true)
      for (const s of [-1, 1]) for (let k = 0; k < 7; k++) { const t = (k + 0.6) / 7.6, u = s * (hw + 0.2) * (1 - t), z = zb + (zt - zb) * t + 0.25; box(dark, g, u - 0.16, u + 0.16, z, z + 0.42, -0.42, -0.08) ; plane(dark, g, rect(u - 0.16, u + 0.16, z, z + 0.42), -0.42, [], true) }
    } else for (const u of [-1.7, 0, 1.7]) plane(dark, g, lancet(u, 0.5, 22.4, 28.4 - Math.abs(u) * 1.5, 1), P)
    relief(stone, g, [[-hw, zb - 0.3], [hw, zb - 0.3], [hw, zb], [0, zt], [-hw, zb]], 0, gc)
    coping(dark, g, 0, hw, zb, zt, 0.42, -0.6, 0.18)
    post(dark, G, 18.7, 0.13, 0.13, zt, zt + 1.9); post(dark, G, 18.7, 0.55, 0.12, zt + 0.95, zt + 1.25); if (D) post(dark, G, 18.7, 0.3, 0.3, zt + 0.25, zt + 0.5)
    // the bride's portal: ogee-hooded pointed door between pinnacled piers, blind tracery band above, steps
    {
      const p = faceAt(G, 20.1, N), sl = 1.85, w = 3.2
      const pc: Cut[] = D ? [{ p: arch(0, 1.95, sl, 5.6, 8.35, 6), d: -0.3, in: [{ p: arch(0, 1.6, sl + 0.03, 5.5, 7.75, 6), d: -0.6, in: [{ p: rect(-1.08, 1.08, sl + 0.06, 4.95), d: -0.82, m: dark }, { p: arch(0, 1.3, 5.25, 5.3, 7.15, 5), d: -0.8 }] }] }] : []
      relief(stone, p, rect(-w, w, 0, 9.75), 0, pc)
      up(dark, [[G - w, 20.1, 9.75], [G + w, 20.1, 9.75], [G + w, AN, 10.05], [G - w, AN, 10.05]])
      for (const s of [-1, 1]) { facing(stone, [[G + s * w, 20.1, 0], [G + s * w, AN, 0], [G + s * w, AN, 10.05], [G + s * w, 20.1, 9.75]], [G + s * 999, 20, 5]); const x = G + s * 2.75; post(stone, x, 20.3, 0.42, 0.42, 0, 9.4, 0, 't'); pinnacle(x, 20.3, 0.28, 9.4, 10.1, 11.9) }
      if (D) {
        band(dark, p, open(arch(0, 2.0, 5.2, 5.6, 8.4, 6)), 0.22, 0, 0.3, true)
        for (const s of [-1, 1]) for (const [u, z] of [[2.05, 7.0], [1.55, 8.1], [0.85, 8.75]] as XY[]) box(dark, p, s * u - 0.14, s * u + 0.14, z - 0.1, z + 0.26, 0.05, 0.42)
        bar(dark, p, [0, 8.5], [0, 11.1], 0.2, 0.1, 0.42, true, true); box(dark, p, -0.38, 0.38, 10.1, 10.35, 0.05, 0.55); box(dark, p, -0.22, 0.22, 10.75, 11.0, 0.05, 0.5)
        for (const [u, h] of [[-0.62, 1.05], [0, 1.45], [0.6, 0.95]] as XY[]) { const q = at(p, u, 0, -0.68); lathe(stone, q[0], q[1], [[0.2, 5.27], [0.17, 5.27 + h * 0.6], [0.07, 5.27 + h * 0.78], [0.12, 5.27 + h * 0.88], [0, 5.27 + h]], 6) }
        frieze(p, -2.25, 2.25, 9.6, 8, 0.65, 0.1)
      } else { plane(gold, p, lancet(0, 2.0, sl, 8.5, 2), P); plane(stone, p, lancet(0, 1.5, 4.95, 7.4, 2), 2 * P); plane(dark, p, rect(-1.1, 1.1, sl, 4.95), 2 * P) }
      const ns = D ? 5 : 2; for (let i = 0; i < ns; i++) { const z = GN + ((sl - GN) * (i + 1)) / ns, dd = 0.5 + (ns - 1 - i) * 0.34 * (5 / ns); ext(stone, p, [[0, 0], [dd, 0], [dd, z], [0, z]], -3.0, 3.0, [0, 3]) }
    }
  }
  // the two stone-spired stair turrets behind the towers
  for (const [cx, cy, h, ze, zt, foot] of [[-32.85, 15.3, 1.72, 23.7, 31.0, 0], [-32.95, -13.75, 1.72, 22.9, 30.3, 8]] as number[][]) {
    const nn = foot === 0, top = ze - 0.42
    for (const [a, k] of [[W, 0], [E, 1], [nn ? N : S, 2]] as XY[]) {
      const f = faceAt(cx + Math.cos(a) * h, cy + Math.sin(a) * h, a), cuts: Cut[] = []
      if (k !== 1 || true) for (const c of nn && k === 2 ? [-0.95, 0, 0.95] : [-0.72, 0.72]) cuts.push(...blind(f, round(c, nn && k === 2 ? 0.36 : 0.56, nn ? ze - 2.7 : ze - 5.0, ze - 0.8, D ? 3 : 1), { d: 0.25, w: 0.14 }))
      if (D && k === 2 && nn) { for (const z of [4.2, 8.6, 14.2, 18.6]) cuts.push({ p: round(0, 0.22, z, z + 1.1, 3), d: -0.4, m: win }) }
      relief(stone, f, rect(-h, h, foot, top), 0, cuts)
      if (nn && k === 2) { for (const z of [Z[0], Z[2], ze - 3.2]) string(f, -h, h, z, 0.16) }
    }
    { const f = faceAt(cx, cy + (nn ? -h : h), nn ? S : N); plane(stone, f, rect(-h, h, nn ? 20 : foot, top), 0) }
    for (const [a, b, z] of nn ? [[-35.2, cx - h + 0.1, 23.6], [cx + h - 0.1, -30.6, 20.8]] : [[-35.2, cx - h + 0.1, 21]]) { // tie the turret to the tower and the aisle
      const y = nn && a < -35 ? 15.4 : cy + (nn ? 1 : -1) * (h - 0.3), q = cy - (nn ? 1 : -1) * h
      facing(stone, [[a, y, foot], [b, y, foot], [b, y, z], [a, y, z]], [cx, nn ? 999 : -999, 5]); up(stone, [[a, y, z], [b, y, z], [b, q, z], [a, q, z]])
    }
    course(cx, cy, h, h - 0.1, ze, 0.2)
    cone(stone, quadRing(cx, cy, h - 0.1, h - 0.1, ze + 0.36), [cx, cy, zt])
    if (D) { post(dark, cx, cy, 0.08, 0.08, zt - 0.5, zt + 0.9); post(dark, cx, cy, 0.28, 0.07, zt + 0.3, zt + 0.46); const s = nn ? N : S, f = faceAt(cx, cy + Math.sin(s) * (h - 0.62), s); box(stone, f, -0.32, 0.32, ze + 0.8, ze + 2.3, -0.6, 0.32); plane(win, f, lancet(0, 0.17, ze + 1.0, ze + 2.1, 2), 0.39) }
  }

  // ================================================================ TRANSEPT
  {
    const f = faceAt(CRX, 19.3, N), hw = 7.2, ze = 21.3, zr = 29.8, cuts: Cut[] = []
    // north gable: round window, a group of three small blind arches, oculi
    if (D) {
      cuts.push({ p: disc(0, 15.6, 1.95, 18), d: -0.3, in: [{ p: disc(0, 15.6, 1.6, 18), d: -0.65, m: win }] }); band(stone, f, disc(0, 15.6, 1.98, 18), 0.24, 0, 0.12, true, true)
      const g = { ...f, y: f.y - 0.65 }; for (const t of [-0.8, 0, 0.8]) { const l = Math.sqrt(2.56 - t * t) - 0.02; bar(stone, g, [t, 15.6 - l], [t, 15.6 + l], 0.11, 0, 0.16, true); bar(stone, g, [-l, 15.6 + t], [l, 15.6 + t], 0.11, 0, 0.12, true) }
      for (const t of [-1, 0, 1]) cuts.push({ p: round(t * 1.0, 0.36, 21.6, 23.9 - Math.abs(t) * 0.25, 4), d: -0.35, m: gold }); for (const s of [-1, 1]) cuts.push({ p: disc(s * 2.6, 22.6, 0.36, 8), d: -0.35, m: win })
    } else { plane(win, f, disc(0, 15.6, 1.9, 10), P); for (const t of [-1, 0, 1]) plane(gold, f, round(t * 1.0, 0.38, 21.6, 23.8, 1), P) }
    relief(stone, f, [[-hw, 0], [hw, 0], [hw, ze], [0, zr + 0.35], [-hw, ze]], 0, cuts)
    coping(dark, f, 0, hw + 0.1, ze, zr + 0.4, 0.36, -0.7, 0.16)
    if (D) { for (const s of [-1, 1]) post(stone, CRX + s * hw, 19.15, 0.45, 0.45, ze - 0.7, ze + 0.12); post(dark, CRX, 19.0, 0.08, 0.08, zr + 0.3, zr + 1.6); post(dark, CRX, 19.0, 0.36, 0.08, zr + 0.95, zr + 1.15) }
    string(f, -hw, hw, 11.75, 0.16, dark, ''); if (D) string(f, -hw, hw, 4.35, 0.18, dark, '')
    for (const s of [-1, 1]) buttress(stone, f, s * (hw - (s > 0 ? 1.02 : 0.7)), s > 0 ? 1.9 : 1.2, D ? [[0.95, 11.7], [0.7, 17.4]] : [[0.9, 17.4]], 18.4)
    // side walls
    const ee = faceAt(X1, 0, E), we = faceAt(X0, 0, W)
    relief(stone, ee, rect(NN - 0.2, 19.3, 0, ze - 0.21), 0, D ? window(ee, 16.2, 0.75, 12.4, 18.6, 1) : [])
    const sw: Cut[] = [...window(we, 10.4, 0.75, 14.8, 17.7, 1), ...window(we, 14.6, 0.95, 13.3, 19.0, 1)]
    relief(stone, we, rect(-NS - 0.2, -SEAM, 0, 20.55), 0, sw)
    plane(stone, we, rect(-19.3, -NN + 0.3, 0, 21.3), 0)
    const sGround = 0; relief(stone, ee, rect(SEAM, NS + 0.2, sGround, 20.55), 0, D ? window(ee, -11.2, 0.75, 14.6, 18.0, 1) : [])
    // the south gable over the Glocke's roof, held back on the seam
    const g = faceAt(CRX, SEAM, S); relief(stone, g, [[-hw, 0], [hw, 0], [hw, 20.5], [0, zr + 0.3], [-hw, 20.5]], 0, []); coping(dark, g, 0, hw, 20.5, zr + 0.35, 0.36, -0.7, 0.12)
    // roofs
    pitched('y', 5, 19.2, X0, CRX, X1, 21.41, ze - 0.2, zr, [cu, cu], 0)
    pitched('y', SEAM + 0.5, -6, X0, CRX, X1, 20.6, 20.6, zr, [cu, cu], 0.3)
    facing(dark, [[X1, 5, 20.9], [X1, 18.7, 20.9], [X1 + 0.02, 18.7, 21.15], [X1 + 0.02, 5, 21.15]], [999, 10, 21])
    ext(dark, ee, [[0, 20.6], [0.3, 20.8], [0.3, 21.05], [0, 21.12]], NN - 0.2, 18.6, [3])
  }

  // ================================================================ CHOIR with its two-storey chapels and flying buttress walls
  {
    const XE = 46.1, f = faceAt(XE, -0.5, E), hw = 7.0, ze = 21.4, zr = 30.1, cuts: Cut[] = []
    if (D) {
      cuts.push({ p: arch(0, 3.45, 10.6, 16.4, 21.6, 7), d: -0.35, m: stone, in: [{ p: lancet(0, 0.95, 11.2, 20.4, 5), d: -0.75, m: win }, ...[-1, 1].map((s: number): Cut => ({ p: lancet(s * 2.25, 0.8, 11.2, 18.2, 4), d: -0.75, m: win })), ...[-1, 1].map((s: number): Cut => ({ p: disc(s * 1.45, 19.35, 0.36, 8), d: -0.6, m: win }))] })
      band(stone, f, open(arch(0, 3.47, 16.0, 16.4, 21.65, 7)), 0.32, 0, 0.12, true)
      for (const s of [-1, 1]) { cuts.push({ p: lancet(s * 1.2, 0.95, 23.2, 26.6 , 4), d: -0.4, in: [{ p: rect(s * 1.2 - 0.17, s * 1.2 + 0.17, 23.7, 25.4), d: -0.8, m: win }] }) }
      for (const u of [-2.36, 0, 2.36]) box(dark, f, u - 0.12, u + 0.12, 23.2, 25.1, -0.02, 0.18)
      for (const [u, z] of [[-2.4, 8.4], [0, 8.8], [2.4, 8.8]] as XY[]) cuts.push({ p: round(u, 0.8, 5.6, z, 4), d: -0.2 })
    } else { plane(win, f, lancet(0, 1.05, 11.2, 20.4, 2), P); for (const s of [-1, 1]) { plane(win, f, lancet(s * 2.35, 0.9, 11.2, 18.2, 2), P); plane(gold, f, lancet(s * 1.15, 0.9, 23.2, 26.4, 1), P) } }
    relief(stone, f, [[-hw, 0], [hw, 0], [hw, ze], [0, zr + 0.4], [-hw, ze]], 0, cuts)
    coping(dark, f, 0, hw + 0.1, ze, zr + 0.45, 0.4, -0.7, 0.2)
    for (const u of [6.15, -5.85]) buttress(stone, f, u, 1.35, D ? [[1.35, 9.4], [1.1, 13.6], [0.85, 17.2]] : [[1.2, 17.2]], 18.6)
    if (D) for (const s of [-1, 1]) post(stone, XE - 0.1, -0.5 + s * hw, 0.45, 0.35, ze - 0.7, ze + 0.1)
    const fn = faceAt(0, NN, N), fs = faceAt(0, NS, S)
    relief(stone, fn, rect(-XE, -X1, 0, ze - 0.2), 0, [36.7, 42.2].flatMap((x: number): Cut[] => window(fn, -x, 1.45, 13.2, 20.0, 2, { round: true })))
    relief(stone, fs, rect(X1, XE, 0, ze - 0.2), 0, [36.7, 42.2].flatMap((x: number): Cut[] => window(fs, x, 1.45, 13.4, 20.0, 2, { round: true })))
    pitched('x', X1 - 0.3, XE - 0.4, NS, CY + 0.2, NN, ze, ze, zr, [cu, cu], 0.3)
    // chapels: north in sandstone on two storeys, south in brick
    for (const north of [true, false]) {
      // the south chapel ends short of the shared line: way/374115092, the neighbour's low link, stays on the map
      const XE = north ? 46.1 : 44.75, eo = north ? 0.08 : 0 // the south wall planes meet flush, no slit on top
      const m = north ? stone : brick, yo = north ? 13.1 : -17.25, zo = north ? 8.7 : 9.2, zi = north ? 11.7 : 12.6, yi = north ? NN : NS, q = faceAt(0, yo, north ? N : S), s = north ? 1 : -1
      const cc: Cut[] = []
      if (north) { for (const x of [34.85, 37.45, 40.85, 44.0]) cc.push(...window(q, -x, x < 35 ? 0.42 : 0.72, 5.4, x < 35 ? 7.2 : 7.7, x < 35 ? 1 : 2)); for (const x of [37.45, 40.85, 44.0]) cc.push(...window(q, -x, 0.9, 1.9, 4.4, 3)); }
      else for (const x of [41.2, 43.75]) cc.push(...window(q, x, 0.62, 3.6, 7.2, 2))
      const u0 = Math.min(s * -X1, s * -XE - s * eo), u1 = Math.max(s * -X1, s * -XE - s * eo)
      if (north && D) cc.push({ p: lancet(-34.85, 0.55, 1.2, 4.0, 4), d: -0.4, m: dark })
      relief(m, q, rect(u0, u1, 0, zo - 0.1), 0, cc)
      if (north) string(q, u0, u1, 5.0, 0.16); else if (D) string(q, u0, u1, 3.2, 0.14, stone)
      const ov = 0.35, k = (zi - zo) / Math.abs(yo - yi), ye = yo + s * ov, zq = zo - ov * k
      up(cu, [[X1, yi, zi], [XE, yi, zi], [XE, ye, zq], [X1, ye, zq]]); facing(dark, [[X1, ye, zq - 0.25], [XE, ye, zq - 0.25], [XE, ye, zq], [X1, ye, zq]], [40, s * 999, zq]); facing(dark, [[X1, ye, zq - 0.25], [XE, ye, zq - 0.25], [XE, yo, zq - 0.25], [X1, yo, zq - 0.25]], [40, yo, -999])
      for (const [x, t] of [[X1, -999], [XE, 999]] as XY[]) facing(dark, [[x, ye, zq - 0.25], [x, yo, zq - 0.25], [x, yo, zo], [x, ye, zq]], [t, yo, 9])
      const w = faceAt(X1, 0, W); plane(m, w, north ? [[-yo, 0], [-yi, 0], [-yi, zi], [-yo, zo]] : [[-yi, 0], [-yo, 0], [-yo, zo], [-yi, zi]], 0)
      // east wall: a high raking wall with an open arch, a round window below
      const e = faceAt(XE + eo, 0, E), zt0 = north ? 19.4 : 19.8, zt1 = 13.2, y1 = north ? 13.35 : -13.5, lo = Math.min(yi, y1), hi = Math.max(yi, y1)
      const oy = north ? 10.15 : -10.3, op = north ? arch(oy, 2.0, 11.05, 13.0, 15.1, D ? 6 : 2) : arch(oy, 1.6, 12.25, 13.5, 15.1, D ? 5 : 2)
      const face: XY[] = north ? [[lo, zo - 0.4], [hi, zo - 0.4], [hi, zt1], [lo, zt0]] : [[lo, zo - 0.4], [hi, zo - 0.4], [hi, zt0], [lo, zt1]]
      // clip the opening under the raking top on its low side
      plane(m, e, face, 0, [op]); plane(m, e, face, -1.25, [op], true); rim(m, e, op, -1.25, 0, true)
      const low = north ? hi : lo; facing(m, [[XE + eo, low, zo - 0.4], [XE + eo - 1.25, low, zo - 0.4], [XE + eo - 1.25, low, zt1], [XE + eo, low, zt1]], [XE, s * 999, 12])
      bar(cu, e, ...((north ? [[lo, zt0], [hi + 0.1, zt1 - 0.08]] : [[lo - 0.1, zt1 - 0.08], [hi, zt0]]) as [XY, XY]), 0.3, -1.4, 0.15, true, true)
      const ec: Cut[] = D ? (north ? [{ p: disc(9.9, 7.6 - 0.4, 1.0, 12), d: -0.45, m: win }, { p: lancet(9.8, 1.0, 1.6, 4.6, 4), d: -0.45, m: win }] : [{ p: lancet(-11.5, 0.9, 3.6, 7.4, 4), d: -0.45, m: win }]) : []
      if (!D) plane(win, e, north ? disc(9.9, 7.2, 1.0, 8) : lancet(-11.5, 0.9, 3.6, 7.4, 2), P)
      const by = north ? 13.1 : yo; relief(m, e, rect(Math.min(yi, by), Math.max(yi, by), 0, zo - 0.4), 0, ec)
      if (!north) facing(m, [[XE, yo, zo - 0.4], [XE, y1, zo - 0.4], [XE, y1, 10.5], [XE, yo, zo]], [999, 0, 9])
      if (D && north) string(e, NN, 13.1, 5.0, 0.16)
      // the middle buttress and its flying arch to the choir wall
      const g = faceAt(39.1, yo, north ? N : S); buttress(m, g, 0, 1.3, D ? [[1.35, 4.9], [1.1, 9.6]] : [[1.2, 9.6]], 10.4)
      const L = Math.abs(yo - yi), g2 = faceAt(39.1, yi, north ? N : S), pier = north ? 1.3 : 1.2
      ext(m, g2, north ? [[L - 1.2, 8], [L + 0.05, 8], [L + 0.05, 13.4], [L - 1.2, 14.1]] : [[L - 1.2, 8], [L + 0.05, 8], [L + 0.05, 10.4], [L - 1.2, 12.2]], -0.62, 0.62, [0]); void pier
      const fl: XY[] = D ? [[0, 14.2], [1.2, 14.0], [3.0, 13.2], [4.6, 11.8], [L - 1.1, north ? 10.2 : 10.0], [L - 1.1, north ? 13.4 : 12.0], [0, 17.6]] : [[0, 14.0], [L - 1.1, 10.0], [L - 1.1, north ? 13.4 : 12.0], [0, 17.6]]
      ext(m, g2, fl, -0.45, 0.45, [fl.length - 1])
      if (D) for (const x of north ? [35.95, 42.35] : [42.5]) buttress(m, faceAt(x, yo, north ? N : S), 0, 0.95, [[1.05, 4.8], [0.6, 7.2]], 7.9)
    }
  }

  // ================================================================ CROSSING TOWER
  {
    const x0 = X0, x1 = X1, y0 = NS, y1 = 6.4, cc = 4.15, m = [(x0 + x1) / 2, (y0 + y1) / 2]
    const oct = (o: number, z: number): V3[] => { const k = o * 0.414; return [[x0 + cc - k, y0 - o, z], [x1 - cc + k, y0 - o, z], [x1 + o, y0 + cc - k, z], [x1 + o, y1 - cc + k, z], [x1 - cc + k, y1 + o, z], [x0 + cc - k, y1 + o, z], [x0 - o, y1 - cc + k, z], [x0 - o, y0 + cc - k, z]] }
    const base = oct(0, 0)
    stone.loft([oct(0, 20), oct(0, D ? 33.1 : 33.3)])
    // corner blocks under triangular copper hats
    for (const [cx, cy, i, j] of [[x0, y0, 7, 0], [x1, y0, 1, 2], [x1, y1, 3, 4], [x0, y1, 5, 6]] as number[][]) {
      const p = base[i], q = base[j], z = 28.1, C: V3 = [cx, cy, z], P0: V3 = [p[0], p[1], z], Q0: V3 = [q[0], q[1], z], top: V3 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 30.3]
      for (const e of [P0, Q0]) facing(stone, [[C[0], C[1], 18], [e[0], e[1], 18], e, C], [m[0] + (C[0] - m[0]) * 50, m[1] + (C[1] - m[1]) * 50, 25])
      const o = 0.22, sx = Math.sign(cx - m[0]), sy = Math.sign(cy - m[1]), C2: V3 = [cx + sx * o, cy + sy * o, z], a: V3 = p[0] === cx ? [P0[0] + sx * o, P0[1], z] : [P0[0], P0[1] + sy * o, z], b: V3 = q[0] === cx ? [Q0[0] + sx * o, Q0[1], z] : [Q0[0], Q0[1] + sy * o, z]
      up(cu, [C2, a, top]); up(cu, [C2, b, top]); up(cu, [a, P0, top]); up(cu, [b, Q0, top])
      for (const e of [a, b]) { facing(dark, [[C2[0], C2[1], z - 0.3], [e[0], e[1], z - 0.3], e, C2], [m[0] + (C[0] - m[0]) * 50, m[1] + (C[1] - m[1]) * 50, 28]) }
      facing(dark, [[C2[0], C2[1], z - 0.3], [a[0], a[1], z - 0.3], [P0[0], P0[1], z - 0.3], [C[0], C[1], z - 0.3]], [cx, cy, -999]); facing(dark, [[C2[0], C2[1], z - 0.3], [b[0], b[1], z - 0.3], [Q0[0], Q0[1], z - 0.3], [C[0], C[1], z - 0.3]], [cx, cy, -999])
    }
    // the eight sides: arch frieze and quatrefoils below, a gallery of five arches on columns above
    const zg = 33.55, zs = 36.3, zt = 37.2
    base.forEach((a: V3, i: number) => {
      const b = base[(i + 1) % 8], l = Math.hypot(b[0] - a[0], b[1] - a[1]), f = faceAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[0] - a[0]), b[1] - a[1])), sp = (l - 0.35) / 5, w = sp / 2 - 0.13
      if (D) {
        frieze(f, -l / 2 + 0.4, l / 2 - 0.4, 33.1, 6, 0.95, 0.13)
        if (i % 2) { plane(win, f, disc(0, 31.0, 0.5, 8), P); band(dark, f, disc(0, 31.0, 0.5, 8), 0.16, 0, 0.14, true, true) } else plane(win, f, lancet(0.6, 0.18, 30.2, 31.7, 2), P)
        const d = 0.62, op: XY[] = [[-2 * sp - w, zg], [2 * sp + w, zg]]
        for (let k = 2; k >= -2; k--) for (let t = 0; t <= 4; t++) { const g = (Math.PI * t) / 4; op.push([k * sp + w * Math.cos(g), zs + (zt - zs - 0.05) * Math.sin(g)]) }
        plane(stone, f, rect(-l / 2, l / 2, 33.1, 37.55), 0, [op]); rim(stone, f, op, -0.3, 0, true, (p: XY, q: XY) => p[1] === zg && q[1] === zg)
        relief(dark, f, rect(op[0][0], op[1][0], zg, zt + 0.1), -d, i % 2 ? [] : [{ p: round(sp, 0.27, zg + 0.15, zg + 1.9, 3), d: -d - 0.1, m: win }])
        const A = op[0][0], B = op[1][0]
        facing(dark, [at(f, A, zg, 0), at(f, B, zg, 0), at(f, B, zg, -d), at(f, A, zg, -d)], at(f, 0, 999, 0))
        facing(stone, [at(f, A, zt + 0.1, -0.3), at(f, B, zt + 0.1, -0.3), at(f, B, zt + 0.1, -d), at(f, A, zt + 0.1, -d)], at(f, 0, -999, 0))
        plane(stone, f, [[B, zt + 0.1], [A, zt + 0.1], ...[...op.slice(2)].reverse()], -0.3, [], true)
        for (const [u, t] of [[A, 99], [B, -99]] as XY[]) facing(stone, [at(f, u, zg, -0.3), at(f, u, zt + 0.1, -0.3), at(f, u, zt + 0.1, -d), at(f, u, zg, -d)], at(f, t, 35, -0.4))
        for (let k = -2; k < 2; k++) { const q = at(f, (k + 0.5) * sp, 0, -0.15); post(stone, q[0], q[1], 0.1, 0.1, zg, zs, 0, '') }
      } else {
        for (let k = -2; k <= 2; k++) plane(dark, f, round(k * sp, w, zg + 0.1, zt, 1), P)
        if (i % 2 === 0) plane(win, f, lancet(0, 0.4, 29.6, 31.8, 1), P)
      }
    })
    if (!D) stone.loft([oct(0, 33.3), oct(0, 37.55)])
    dark.loft([oct(0, 33.1), oct(0.24, 33.3), oct(0.24, 33.45), oct(0, 33.6)].slice(0, 4))
    stone.loft([oct(0, 37.4), oct(0.42, 37.75), oct(0.42, 38.0)])
    const r = oct(0.55, 38.0), tip: V3 = [m[0], m[1], 48.9]
    dark.cap(r, false); cone(dark, r, tip)
    lathe(cu, m[0], m[1], D ? [[0.32, 48.2], [0.14, 49.4], [0.14, 50.0], [0.42, 50.25], [0.42, 50.4], [0.12, 50.65], [0.05, 52.4]] : [[0.3, 48.2], [0.12, 50.0], [0.35, 50.3], [0, 52.3]], D ? 8 : 5)
    if (D) for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4; post(cu, m[0], m[1], 0.38, 0.03, 52.38, 52.46, a) }
    for (const [dx, dy, a] of [[0, 5.0, N], [0, -5.0, S], [5.2, 0, E], [-5.2, 0, W]] as number[][]) if (D || a === N || a === S) dormer(dark, m[0] + dx, m[1] + dy, 40.7, a, 0.42, 1.0)
  }

  // ================================================================ SOUTH-WEST HOUSE: dark brick, one steep green roof, stepped gable with raised diapers
  {
    const x0 = -35.2, x1 = -21.4, y0 = -27.45, cx = -28.3, ze = 8.5, zr = 19.2
    const fw = faceAt(x0, 0, W), fe = faceAt(x1, 0, E), fs = faceAt(cx, y0, S), hw = 6.9
    const winR = (f: Face, u: number, w: number, z0: number, z1: number): Cut[] => {
      if (!D) { plane(win, f, rect(u - w, u + w, z0, z1), P); return [] }
      band(stone, f, open(rect(u - w, u + w, z0, z1)), 0.14, 0, 0.08); box(stone, f, u - w - 0.2, u + w + 0.2, z0 - 0.16, z0, 0, 0.16)
      const g = { ...f, x: f.x - f.nx * 0.22, y: f.y - f.ny * 0.22 }; bar(stone, g, [u, z0], [u, z1], 0.1, 0, 0.09, true); bar(stone, g, [u - w, (z0 + z1) / 2], [u + w, (z0 + z1) / 2], 0.1, 0, 0.1, true)
      return [{ p: rect(u - w, u + w, z0, z1), d: -0.22, m: win }]
    }
    relief(dark, fw, rect(17.0, -y0, 0, ze + 0.1), 0, [19.2, 21.6, 24.0].flatMap((u: number): Cut[] => [...winR(fw, u, 0.6, 1.7, 3.6), ...winR(fw, u, 0.6, 5.2, 7.2)]))
    relief(dark, fe, rect(y0, -18.6, 0, ze), 0, [-25.6, -22.6, -20.2].flatMap((u: number): Cut[] => winR(fe, u, 0.6, 5.3, 7.2)))
    const g: Cut[] = [-1.95, -0.65, 0.65, 1.95].flatMap((u: number): Cut[] => winR(fs, u, 0.45, 8.2, 10.0))
    const go: XY[] = [[hw, 10.9], [5.5, 10.9], [5.5, 13.1], [4.15, 13.1], [4.15, 15.2], [2.9, 15.2], [0, zr + 0.8], [-2.9, 15.2], [-4.15, 15.2], [-4.15, 13.1], [-5.5, 13.1], [-5.5, 10.9], [-hw, 10.9]]
    if (D) {
      const ok = (u: number, z: number) => z > 10.9 && z < zr + 0.1 - Math.abs(u) * 1.76
      for (let i = -4; i <= 4; i++) for (const s of [-1, 1]) { let a: XY | null = null, b: XY | null = null; for (let t = 0; t <= 60; t++) { const z = 10.95 + t * 0.15, u = i * 1.9 + s * (z - 14.5) * 0.58; if (ok(u, z)) { a ??= [u, z]; b = [u, z] } } if (a && b && b[1] - a[1] > 1) bar(brick, fs, a, b, 0.12, 0, s > 0 ? 0.1 : 0.12, true) }
      g.push({ p: [[0, 12.9], [0.75, 14.2], [0, 15.5], [-0.75, 14.2]], d: -0.3, m: win })
      band(stone, fs, [[0, 12.9], [0.75, 14.2], [0, 15.5], [-0.75, 14.2]], 0.2, 0, 0.16, true, true)
    } else plane(win, fs, [[0, 12.8], [0.85, 14.2], [0, 15.6], [-0.85, 14.2]], P)
    relief(dark, fs, [[-hw, 0], [hw, 0], ...go], 0, g)
    // the parapet gable's back, sides and coping
    const gb: XY[] = [[-hw, ze - 1], [hw, ze - 1], ...go]
    plane(dark, fs, gb, -0.5, [], true); rim(dark, fs, gb, -0.5, 0, false, (a: XY, b: XY) => a[1] < 9 && b[1] < 9)
    if (D) for (let i = 0; i + 1 < go.length; i++) { const a = go[i], b = go[i + 1]; if (Math.abs(a[0] - b[0]) > 0.1) bar(dark, fs, [a[0], a[1] + 0.04], [b[0], b[1] + 0.04], 0.09, -0.57, 0.08, true, true) }
    pitched('y', y0 + 0.5, NS + 0.1, x0, cx, x1, ze, ze, zr, [cu, cu], 0.35)
    // north of the towers' line the roof runs on to the nave wall: close its ends
    facing(dark, [[x0, -17.0, 0], [-34.4, -17.0, 0], [-34.4, -17.0, 9], [x0, -17.0, 9]], [0, 999, 5])
  }
  return M
}

/** Night photo g1 shows the west towers and front floodlit from below; the church behind them is dark. */
const flood = (p: V3, n: V3) => {
  if (p[0] > -34.3 || p[1] < -18.2 || p[1] > 16.7 || p[2] < 1) return 0
  if (n[2] > 0.7) return 0.1
  return p[2] > 60 ? 0.5 : p[2] > 50 ? 0.6 : 0.8
}
const spec = (m: Mats): [Part, MaterialSpec][] => [
  [m.stone, { ...finish('sandstone', 0x9f8b6d), floodlight: flood }],
  [m.brick, { ...finish('brick', 0xa9705a), floodlight: flood }],
  [m.cu, { ...finish('copper-patina', 0x86b59d), floodlight: flood }],
  [m.dark, { ...finish('brown-copper', 0x6e6159), floodlight: flood }],
  [m.gold, { ...finish('ochre', 0xb99762), floodlight: flood }],
  [m.win, PALETTE.window],
]
function save(file: string, m: Mats) {
  const s = spec(m), bytes = writeGlb('St. Petri Dom, Bremen', s.map(([part, material]: [Part, MaterialSpec]) => ({ part, material })))
  writeFileSync(join(import.meta.dir, '..', 'models', `${file}.glb`), bytes)
  console.log(file, s.map(([p, q]: [Part, MaterialSpec]) => `${q.name} ${p.triangles}`).join(', '), 'total', s.reduce((a: number, [p]: [Part, MaterialSpec]) => a + p.triangles, 0), `${(bytes.length / 1000).toFixed(0)} KB`)
}
if (import.meta.main) { save(ID, build(false)); save(`${ID}.detail`, build(true)) }
