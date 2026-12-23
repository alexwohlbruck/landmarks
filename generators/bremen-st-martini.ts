/**
 * St. Martini, Bremen: the brick hall church on the Weser bank, with its row of
 * four gables towards the river, the tower with the copper spire, the porch,
 * the choir and the Neanderhaus (the old parsonage) in the corner of hall and
 * choir. Way 163626811, Q1262213. One building: all of it meets above ground.
 *
 *   bun generators/bremen-st-martini.ts
 *
 * Frame: x along the river (compass 140, towards the choir), y towards
 * Martinistraße (compass 50), z up; placed with bearing 50. The kit at the top
 * (walls with real recesses, arches, bands, turned solids) comes from
 * bremen-liebfrauenkirche.ts, is exported and used by bremen-st-johann.ts;
 * importing this file writes nothing.
 *
 * Sources
 * - Plan: OpenStreetMap way 163626811 and its building parts (ODbL facts only).
 * - Heights: LoD2 building model of Bremen, Landesamt GeoInformation Bremen,
 *   CC BY 4.0, https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 * - Roofs from above: DOP20 orthophoto 2023, Landesamt GeoInformation Bremen,
 *   CC BY 4.0, https://geodienste.bremen.de/wms_dop20_2023
 * - https://de.wikipedia.org/wiki/St._Martini_(Bremen): tower 62 m with about
 *   3.5 m of vane, 9 m wide, clock centre at 33 m; north-west face above
 *   the lowest stage clad in sandstone, the others brick (the photos show stone
 *   on the middle stage towards the river too); niches of the street gables plastered, of the river gables bare
 *   brick; Neanderhaus mid-16th century.
 * - Photos, https://commons.wikimedia.org/wiki/Category:St._Martini,_Bremen
 *   Dguendel, CC BY 4.0: Bremen, die Kirche St.Martini.JPG
 *   Matthias Süßen, CC BY-SA 4.0: Sankt Martini-msu-2020-9-8737.jpg
 *   Ulamm, CC BY-SA 4.0: 90213Bremen St. Martini vom Teerhof.JPG; 90230Bremen
 *   St. Martini von der Alexander von Humboldt.JPG; 80445 Martini vom
 *   Teerhof.jpg; 80158 Fenster W d Südportals+ Giebel.JPG; 80162 HB Martini
 *   östlicher Südgiebel.JPG; 80163 zweitöstl Südgiebel.JPG; 80166 zwei Joche
 *   östl d Südportals.JPG; Martinikirche Weserseite 2020-04-08(100).JPG; 80387
 *   and 80393bs Martinikirche von Martinistr 27.jpg; Bremen St. Martini 80646,
 *   80651, 80653, 80655 apr13; Martinikirche HB Marienkapelle u. Turm (116),
 *   Turm von O (113), Turmbasis Anschluss Nordschiff (117), Turmbasis von
 *   (N)W (109), Turmschaft von (N)W (107), 2020-04; 90110 Neanderhaus,
 *   Bremen.JPG
 *
 * Measured: outline and buttress places (OSM); ridges, eaves, spire, tower
 * stages, choir and porch roofs (LoD2, +-0.3 m); niches, windows, strings,
 * steps of the parsonage gable (scaled in the photos against those, +-0.2 m).
 * Published: tower height, clock height.
 * Estimated: depths of recesses and mouldings, 6 cm to 0.6 m; pane counts; the
 * windows of the first bay's west wall (seen only at an angle); the terrace's
 * west side; colours (sampled in sunlit photos, brought to one tone each).
 * Style: the reveals of the river gables' niches wear the brown of the roof
 * tiles, because the map casts no shadow and brick on brick would vanish.
 * Not certain: the south-east corner behind the trees, and the hall wall
 * between parsonage and choir, which no photo shows.
 * Left out: the detached house way/110222097, the wall along the Schlachte, trees,
 * the statue in the garden.
 *
 * Ground: z = 0 of the model is the lowest map terrain under the plan (5.74 m
 * NHN, the terrace's foot). The street side lies about 1.3 m higher, so
 * the doors there start at 1.5 m; the map's own sink of 0.3 m is allowed for.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { ShapeUtils, Vector2 } from 'three'
import { PALETTE, finish } from './palette'

// ================================================================ kit: walls with real recesses 
export type XY = [number, number]
export type Face = { x: number; y: number; nx: number; ny: number }
/** A recess: outline, depth (negative), floor and reveal materials, an open floor, recesses in its floor; its reveal stands `lip` proud of the wall except at the sill. */
export type Cut = { p: XY[]; d: number; m?: Part; side?: Part; open?: boolean; in?: Cut[]; lip?: number }

// ================================================================ geometry kit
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
/** Triangles of a polygon with holes: earcut if its area comes out right, tried in several turnings, else the careful clipper below. Never a silent hole. */
export function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  const O = orient(outer, true), H = holes.map((h: XY[]) => orient(h, false)), all = [O, ...H].flat()
  const want = area(O) + H.reduce((a: number, h: XY[]) => a + area(h), 0)
  for (let k = 0; k < 24; k++) {
    const a = k * 0.37, c = Math.cos(a), s = Math.sin(a), v = (q: XY[]) => q.map(([x, y]: XY) => new Vector2(x * c - y * s, x * s + y * c))
    const t = ShapeUtils.triangulateShape(v(O), H.map(v)).map((q: number[]) => q.map((i: number) => all[i]) as XY[]).filter((q: XY[]) => Math.abs(area(q)) > 1e-9)
    if (Math.abs(want - t.reduce((x: number, q: XY[]) => x + Math.abs(area(q)), 0)) < 1e-6 * Math.max(1, want) && t.every((q: XY[]) => area(q) > 0)) return t
  }
  // say which outlines cross before the clipper gives up
  const R = [O, ...H]
  R.forEach((a: XY[], i: number) => R.slice(i + 1).forEach((b: XY[], j: number) => { for (let k = 0; k < a.length; k++) for (let l = 0; l < b.length; l++) if (segX(a[k], a[(k + 1) % a.length], b[l], b[(l + 1) % b.length])) throw new Error(`outlines ${i} and ${i + 1 + j} cross near ${a[k].map((v: number) => v.toFixed(2))} / ${b[l].map((v: number) => v.toFixed(2))}, wall from ${O[0]}`) }))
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
/** A thin moulding round an open outline: its front only, a hand's breadth proud, its inner side drawn by the recess' lip. */
export function mould(m: Part, f: Face, path: XY[], w: number, d: number) {
  const n = path.length, off = path.map((p: XY, i: number): XY => { const n1 = nrm(path[Math.max(0, i - 1)], p), n2 = nrm(p, path[Math.min(n - 1, i + 1)]), q: XY = [n1[0] + n2[0], n1[1] + n2[1]], k = (free(i, n) ? 1 : 2) / Math.max(0.5, q[0] * q[0] + q[1] * q[1]); return [p[0] + q[0] * k * w, p[1] + q[1] * k * w] })
  for (let i = 0; i + 1 < n; i++) fan(m, [at(f, ...path[i], d), at(f, ...off[i], d), at(f, ...off[i + 1], d), at(f, ...path[i + 1], d)])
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
export const up = (m: Part, q: V3[]) => facing(m, q, [q[0][0], q[0][1], q[0][2] + 1000])

// Faces through the plan's axes: u runs left to right seen from outside. South: u = x. North: u = -x. West: u = -y. East: u = y.
export const south = (y: number): Face => faceAt(0, y, -Math.PI / 2)
export const north = (y: number): Face => faceAt(0, y, Math.PI / 2)
export const west = (x: number): Face => faceAt(x, 0, Math.PI)
export const east = (x: number): Face => faceAt(x, 0, 0)
/** The wall between two plan points; u runs from -length/2 to length/2, left to right seen from outside. */
export function side(a: XY, b: XY): [Face, number] {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [{ x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, nx: (b[1] - a[1]) / l, ny: -(b[0] - a[0]) / l }, l / 2]
}
/** A blunt pointed arch, as this brickwork has it. */
export const blunt = (c: number, hw: number, z0: number, zt: number, n: number) => arch(c, hw, z0, zt - hw * 1.2, zt, n)
/** A roof slope with a closed eave: q = eave a, eave b, ridge b, ridge a. */
export function slope(m: Part, edge: Part, q: V3[], th = 0.2, ends = 'ab') {
  up(m, q)
  const [a, b, c, d] = q, lo = (p: V3): V3 => [p[0], p[1], p[2] - th], o: V3 = [a[0] + b[0] - (c[0] + d[0]) / 2, a[1] + b[1] - (c[1] + d[1]) / 2, a[2]]
  facing(edge, [lo(a), lo(b), b, a], o)
  const k = 0.16, inn = (p: V3, r: V3): V3 => [p[0] + (r[0] - p[0]) * k, p[1] + (r[1] - p[1]) * k, p[2] - th], top = (p: V3, r: V3): V3 => [p[0] + (r[0] - p[0]) * k, p[1] + (r[1] - p[1]) * k, p[2] + (r[2] - p[2]) * k]
  facing(edge, [lo(a), lo(b), inn(b, c), inn(a, d)], [a[0], a[1], -999])
  for (const [p, r, w, e] of [[a, d, b, 'a'], [b, c, a, 'b']] as [V3, V3, V3, string][]) if (ends.includes(e)) facing(edge, [lo(p), inn(p, r), top(p, r), p], [p[0] * 2 - w[0], p[1] * 2 - w[1], p[2]])
}

// ================================================================ levels and plan
// x along the river (south-east), y towards the street (north-east); heights above 6.00 m NHN, as in the LoD2 model.
const OX = -0.91, OY = -1.55 // the outline's centroid
const B = -0.26 // z = 0 of the model: the lowest map terrain under the footprint
const YS = -12.8, YN = 11.1, XW = -25.5, XE = 17.5 // hall
const R = [-20.8, -10.4, 0.8, 11.9], V = [-16.6, -4.55, 6.4] // ridges, valleys
const ZG = 13.0, ZR = 21.2, ZV = 14.5 // foot of the gables, ridge, valley floor
const TX = -21.9, TY = 6.55, HX = 4.5, HY = 4.45 // tower
const TA = 58.4, TT = 38.4, TE = 30 // spire apex, gable tips, eaves

type Mats = { brick: Part; stone: Part; tile: Part; pat: Part; win: Part; red: Part }

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), stone: new Part(), tile: new Part(), pat: new Part(), win: new Part(), red: new Part() }
  const { brick, stone, tile, pat, win, red } = M
  const N = D ? 5 : 2

  /** A traceried window in a stepped brick reveal. */
  function window(f: Face, c: number, hw: number, z0: number, zt: number, lights = 2, plain = false): Cut[] {
    const zs = zt - hw * 1.55, lw = (2 * hw) / lights
    if (!D) {
      for (let k = 1; k < lights; k++) strip(stone, f, [c - hw + lw * k, z0 + 0.05], [c - hw + lw * k, zs + (plain ? 0.6 : 0.1) * hw], 0.16, -0.17)
      if (!plain) for (const s of [-1, 1]) strip(stone, f, [c + s * hw * 0.8, zs + hw * 0.1], [c, zs + hw * 0.8], 0.16, -0.17)
      return [{ p: lancet(c, hw, z0, zt, 2), d: -0.25, m: win, side: stone }]
    }
    const g = -0.5, b = g + 0.08
    if (!plain) {
      for (let k = 1; k < lights; k++) strip(stone, f, [c - hw + lw * k, z0 + 0.05], [c - hw + lw * k, zs + 0.05], 0.13, b)
      for (let k = 0; k < lights; k++) { const a = c - hw + lw * k; strip(stone, f, [a + 0.03, zs], [a + lw / 2, zs + lw * 0.75], 0.11, b); strip(stone, f, [a + lw / 2, zs + lw * 0.75], [a + lw - 0.03, zs], 0.11, b) }
      const cr = hw * (lights > 2 ? 0.3 : 0.42), cz = zs + hw * (lights > 2 ? 0.95 : 0.8)
      plane(stone, f, disc(c, cz, cr + 0.1, 10), b + 0.01, [disc(c, cz, cr, 10)])
      for (const a of lights > 2 ? [0.25, 0.75] : [0.5, 1.17, 1.83]) strip(stone, f, [c, cz], [c + Math.cos(a * Math.PI) * cr, cz + Math.sin(a * Math.PI) * cr], 0.09, b)
      if (lights > 2) for (const s of [-1, 1]) strip(stone, f, [c + s * hw * 0.28, zs + hw * 0.4], [c + s * hw * 0.78, zs + hw * 0.42], 0.1, b)
    } else for (const s of [-1, 0, 1]) strip(stone, f, [c + s * hw * 0.5, z0 + 0.05], [c + s * hw * 0.5, zs + hw * (s ? 0.75 : 1.4)], 0.09, b)
    const nb = Math.max(2, Math.round((zs - z0) / 1.3))
    for (let k = 1; k <= nb; k++) strip(stone, f, [c - hw + 0.03, z0 + ((zs - z0) * k) / (nb + (plain ? 0.3 : 0))], [c + hw - 0.03, z0 + ((zs - z0) * k) / (nb + (plain ? 0.3 : 0))], k === Math.ceil(nb / 2) ? 0.14 : 0.06, b - 0.015)
    ext(stone, f, [[0, z0 - 0.3], [0.18, z0 - 0.3], [0.18, z0 - 0.18], [0, z0 + 0.02]], c - hw - 0.35, c + hw + 0.35, [3])
    band(brick, f, open(lancet(c, hw + 0.2, z0 + 0.03, zt + 0.28, N)), 0.16, 0, 0.09, true)
    return [{ p: lancet(c, hw + 0.2, z0 + 0.03, zt + 0.28, N), d: -0.18, in: [{ p: lancet(c, hw, z0 + 0.06, zt, N), d: g, m: win, side: stone }] }]
  }
  /** A blind niche in a gable: a stepped reveal, one ground or two little lancets; m is the ground. */
  function niche(f: Face, u: number, hw: number, zb: number, zt: number, m: Part, tw = false, holes = 0): Cut[] {
    const p = blunt(u, hw, zb, zt, D ? 4 : 1)
    if (!D) {
      if (tw) strip(brick, f, [u, zb + 0.02], [u, zt - hw * 0.35], 0.24, -0.15)
      if (holes) for (const s of [-1, 1]) strip(tile, f, [u + s * hw * 0.48, holes], [u + s * hw * 0.48, holes + 0.95], hw * 0.55, -0.15)
      return [{ p, d: -0.22, m, side: m === brick ? tile : brick }]
    }
    band(brick, f, open(p), 0.12, 0, 0.07, true)
    if (!tw) return [{ p, d: -0.16, in: [{ p: blunt(u, hw - 0.13, zb + 0.04, zt - 0.16, 4), d: -0.34, m, side: m === brick ? tile : brick }] }]
    const h2 = hw * 0.36, z2 = zt - hw * 0.62
    if (holes) for (const s of [-1, 1]) strip(tile, f, [u + s * hw * 0.46, holes], [u + s * hw * 0.46, holes + 0.95], h2 * 1.9, -0.27)
    return [{ p, d: -0.14, in: [-1, 1].map((s: number): Cut => ({ p: blunt(u + s * hw * 0.46, h2, zb + 0.04, z2, 3), d: -0.34, m, side: m === brick ? tile : brick })) }]
  }
  type Ni = [number, number, number, number, boolean?, number?] // offset from the apex, half width, foot, head, twin, openings
  /** A gable standing over the roof behind it: shoulders, rakes with a coping, the little stack on top. */
  function gable(f: Face, c: number, l: number, r: number, zs: number, kl: number, kr: number, ns: Ni[], m: Part, extra: Cut[] = []) {
    const h = 0.42, zt = 21.0, th = 0.6
    const p: XY[] = [[l, ZG], [r, ZG], [r, zs], [kr, zs], [c + h, zt], [c - h, zt], [kl, zs], [l, zs]]
    relief(brick, f, p, 0, [...ns.filter((q: Ni) => D || q[1] > 0.37).flatMap(([o, hw, zb, z1, tw, ho]: Ni, i: number) => niche(f, c + o, hw, zb + i * 0.013, z1, m, tw, ho)), ...extra])
    plane(brick, f, p, -th, [], true)
    for (const [a, b] of [[p[1], p[2]], [p[7], p[0]]] as [XY, XY][]) fan(brick, [at(f, a[0], a[1], 0), at(f, a[0], a[1], -th), at(f, b[0], b[1], -th), at(f, b[0], b[1], 0)])
    // copings
    for (const [a, b] of [[[r + 0.05, zs], [kr - 0.06, zs]], [[kr, zs + 0.04], [c + h, zt]], [[c - h, zt], [kl, zs + 0.04]], [[kl + 0.06, zs], [l - 0.05, zs]]] as [XY, XY][]) bar(tile, f, b, a, 0.2, -th - 0.06, 0.14, true, true)
    // the stack
    const q = at(f, c, 0, -th / 2), a = Math.atan2(f.ny, f.nx) + Math.PI / 2
    post(brick, q[0], q[1], h, th / 2 + 0.2, zt - 0.4, 21.75, a, D ? 'b' : '')
    post(tile, q[0], q[1], h + 0.12, th / 2 + 0.32, 21.75, 21.93, a)
    const t = quadRing(0, 0, h + 0.05, th / 2 + 0.25, 21.93).map(([x, y, z]: V3): V3 => [q[0] + x * Math.cos(a) - y * Math.sin(a), q[1] + x * Math.sin(a) + y * Math.cos(a), z])
    if (D) cone(tile, t, [q[0], q[1], 22.2])
  }
  const string = (f: Face, u0: number, u1: number, z: number, out = 0.16, m = stone, ends = '') => ext(m, f, [[0, z - 0.16], [out, z - 0.12], [out, z + 0.02], [0, z + 0.2]], u0, u1, [3], ends)
  /** A buttress with weathered offsets: [depth, top] from the ground up; its fronts and weatherings in `front`. */
  function buttress(f: Face, u: number, w: number, steps: XY[], zt: number, front: Part, weather = 0.85, back = -0.3) {
    if (!D) steps = steps.slice(-2)
    const sec: XY[] = [[back, B]], kind: number[] = [9]
    steps.forEach(([d, z]: XY, i: number) => { const z0 = i ? steps[i - 1][1] + (steps[i - 1][0] - d) * weather : B; if (i) kind.push(1); sec.push([d, z0]); kind.push(0); sec.push([d, z]) })
    kind.push(1); sec.push([0, zt]); kind.push(back < -0.5 ? 1 : 9); sec.push([back, zt]); kind.push(9)
    for (let i = 0; i < sec.length; i++) { const a = sec[i], b = sec[(i + 1) % sec.length]; if (kind[i] === 9) continue; (kind[i] ? stone : front).quad(at(f, u - w / 2, a[1], a[0]), at(f, u + w / 2, a[1], a[0]), at(f, u + w / 2, b[1], b[0]), at(f, u - w / 2, b[1], b[0])) }
    for (const t of triangulate(sec)) { fan(brick, t.map((q: XY) => at(f, u - w / 2, q[1], q[0]))); fan(brick, [...t].reverse().map((q: XY) => at(f, u + w / 2, q[1], q[0]))) }
    if (D) for (const [d, z] of steps) box(stone, f, u - w / 2 - 0.09, u + w / 2 + 0.09, z - 0.1, z + 0.06, -0.3, d + 0.12)
    if (D && front === stone) for (const s of [-1, 1]) for (let z = 2.45, k = 0; z < zt - 2.6; z += 0.62, k++) { // the ashlar's toothed return on the brick sides
      const d = steps.find(([, t]: XY) => t > z + 0.55)?.[0]
      if (d) { const g: Face = s > 0 ? { x: 0, y: 0, nx: -f.ny, ny: f.nx } : { x: 0, y: 0, nx: f.ny, ny: -f.nx }, o = at(f, u + (s * w) / 2, 0, 0); g.x = o[0]; g.y = o[1]; const e = k % 2 ? 0.35 : 0.62; plate(stone, g, s > 0 ? rect(-d, -d + e, z, z + 0.62) : rect(d - e, d, z, z + 0.62), 0, 0.07) }
    }
  }
  /** A white sash window: frame, panes. */
  function sash(f: Face, c: number, hw: number, z0: number, zt: number, frame = stone, v = 2, h = 2): Cut[] {
    if (!D) { strip(frame, f, [c, z0], [c, zt], 0.13, -0.05); if (h) strip(frame, f, [c - hw, z0 + (zt - z0) * 0.62], [c + hw, z0 + (zt - z0) * 0.62], 0.13, -0.05); return [{ p: rect(c - hw, c + hw, z0, zt), d: -0.13, m: win, side: frame, open: false }] }
    band(frame, f, rect(c - hw, c + hw, z0, zt), 0.1, 0, 0.07, false, true)
    for (let k = 1; k <= v; k++) strip(frame, f, [c - hw + (2 * hw * k) / (v + 1), z0], [c - hw + (2 * hw * k) / (v + 1), zt], 0.08, -0.1)
    for (let k = 1; k <= h; k++) strip(frame, f, [c - hw, z0 + ((zt - z0) * k) / (h + 1)], [c + hw, z0 + ((zt - z0) * k) / (h + 1)], 0.08, -0.115)
    return [{ p: rect(c - hw, c + hw, z0, zt), d: -0.18, m: win, side: frame }]
  }
  /** A door in a stepped pointed arch. */
  function door(f: Face, c: number, hw: number, z0: number, zt: number, rw: number, leaf = tile, tym = 0): Cut[] {
    const sh = (h: number, z: number, t: number) => blunt(c, h, z, t, N)
    if (!D) { band(brick, f, open(sh(hw + rw, z0, zt + rw * 1.2)), 0.18, 0, 0.12, true); const inn: Cut = { p: tym ? rect(c - hw * 0.62, c + hw * 0.62, z0 + 0.01, tym) : sh(hw, z0 + 0.01, zt), d: -0.45, m: leaf }; return [{ p: sh(hw + rw, z0, zt + rw * 1.2), d: -0.25, m: tym ? stone : brick, in: [inn] }] }
    band(brick, f, open(sh(hw + rw, z0, zt + rw * 1.2)), 0.2, 0, 0.12, true)
    box(stone, f, c - hw - rw, c + hw + rw, B, z0 - 0.07, -0.1, 0.35)
    const last: Cut = tym ? { p: sh(hw, z0 + 0.03, zt), d: -0.62, m: stone, in: [{ p: rect(c - hw * 0.5, c + hw * 0.5, z0 + 0.04, tym), d: -0.85, m: leaf }] } : { p: sh(hw, z0 + 0.03, zt), d: -0.8, m: leaf }
    if (!tym) { strip(brick, f, [c, z0 + 0.05], [c, zt - 0.1], 0.06, -0.72); for (const z of [0.3, 0.62]) strip(brick, f, [c - hw + 0.05, z0 + (zt - z0) * z], [c + hw - 0.05, z0 + (zt - z0) * z], 0.09, -0.725) }
    else { plate(stone, f, disc(c, tym + (zt - tym) * 0.48, hw * 0.34, 10), -0.62, -0.5); band(stone, f, rect(c - hw * 0.5, c + hw * 0.5, z0 + 0.04, tym), 0.14, -0.62, -0.52, false, true); for (const s of [-1, 1]) plate(stone, f, disc(c + s * hw * 0.52, tym + (zt - tym) * 0.3, hw * 0.16, 6), -0.62, -0.53) }
    return [{ p: sh(hw + rw, z0, zt + rw * 1.2), d: -0.22, in: [{ p: sh(hw + rw * 0.5, z0 + 0.02, zt + rw * 0.6), d: -0.42, in: [last] }] }]
  }
  /** A downpipe with its hopper. */
  const pipe = (f: Face, u: number, z0: number, z1: number, hop = true) => { if (!D) return; box(tile, f, u - 0.09, u + 0.09, z0, z1, 0, 0.2); if (hop) box(tile, f, u - 0.26, u + 0.26, z1, z1 + 0.4, 0, 0.36) }

  // ================================================================ HALL, river front
  const fs = south(YS), fn = north(YN)
  {
    const cuts: Cut[] = []
    for (const [c, hw, zt] of [[-12.65, 0.82, 10.6], [-1.75, 0.85, 10.6], [3.6, 0.85, 10.7], [8.75, 0.82, 10.45], [13.05, 0.78, 10.3]]) cuts.push(...window(fs, c, hw, 2.5, zt))
    cuts.push(...window(fs, -7.2, 1.05, 6.6, 10.1, 4, true))
    cuts.push(...door(fs, -7.2, 1.15, 1.1, 4.55, 0.72, tile, 2.75))
    cuts.push(D ? { p: lancet(-14.75, 0.25, 2.7, 3.9, 3), d: -0.3, m: win } : { p: lancet(-14.75, 0.25, 2.7, 3.9, 1), d: -0.2, m: win })
    for (const c of [-23.0, -20.9, -18.8]) cuts.push(...sash(fs, c, 0.56, 11.42, 12.5, stone, 2, 1))
    for (const c of [-22.1, -19.7]) { cuts.push(...sash(fs, c, 0.58, 8.05, 10.1, stone, 2, 3)); cuts.push(...sash(fs, c, 0.58, 5.15, 6.95, stone, 2, 3)) }
    relief(brick, fs, rect(XW, XE, B, ZG), 0, cuts)
    // the ledge over the portal, the plinth, the strings under the gables
    ext(stone, fs, [[0, 5.55], [0.5, 5.55], [0.5, 5.75], [0, 6.15]], -9.55, -4.85, [3])
    for (const [a, b] of [[-16.0, -10.6], [-3.8, 0.35], [1.35, 5.75], [6.85, 10.65], [11.75, 14.3]]) ext(stone, fs, [[0, 1.95], [0.2, 1.95], [0.2, 2.05], [0, 2.22]], a, b, [3])
    string(fs, -24.6, -17.3, ZG - 0.05, 0.14, tile); string(fs, V[0] + 0.1, V[1] - 0.1, ZG - 0.05, 0.18, stone); string(fs, V[1] + 0.1, V[2] - 0.1, ZG - 0.05, 0.18, stone); string(fs, V[2] + 0.1, XE, ZG - 0.05, 0.18, stone)
    if (D) box(stone, fs, V[2] + 0.1, 14.2, 11.75, 11.95, 0, 0.14)
    for (const u of [-10.05, -4.35, 0.85, 6.3, 11.2]) buttress(fs, u, 1.05, [[2.1, 2.1], [1.95, 6.3], [1.6, 10.9]], 12.4, stone)
    // the leaning buttress beside the parsonage
    ext(stone, fs, [[-0.3, B], [2.75, B], [2.35, 5.6], [1.55, 11.6], [0, 12.3], [-0.3, 12.3]], 14.3, 15.85, [5])
    if (D) for (const [z, d] of [[5.6, 2.35], [8.4, 1.98]]) box(stone, fs, 14.2, 15.95, z - 0.1, z + 0.08, 0, d + 0.12)
    for (const u of [V[1], V[2]]) pipe(fs, u + 0.05, 12.4, 13.4)
    pipe(fs, V[0] + 0.05, 12.9, 13.4)
    // corner and west buttresses
    buttress(faceAt(-25.35, -12.95, -0.75 * Math.PI), 0, 1.25, [[2.0, 6.2], [1.75, 10.9]], 12.6, stone, 0.85, -0.95)
    buttress(west(XW), 6.15, 1.1, [[2.25, 6.2], [1.95, 10.9]], 12.4, brick)
  }
  { // the stair turret between the first two bays
    const pts: XY[] = [[-18.0, YS], [-18.0, -14.35], [-17.35, -14.95], [-16.7, -14.95], [-15.1, -13.2], [-15.1, YS]]
    for (let i = 0; i + 1 < pts.length; i++) {
      const [f, h] = side(pts[i], pts[i + 1]), st = i < 3
      const c: Cut[] = i === 3 ? [{ p: rect(-0.16, 0.16, 8.6, 9.5), d: -0.25, m: tile }] : []
      relief(st ? stone : brick, f, rect(-h, h, B, 12.6), 0, c)
    }
    const cx = -16.7, cy = -13.6, big = (k: number): XY[] => pts.map(([x, y]: XY): XY => [cx + (x - cx) * k, y < YS ? YS + (y - YS) * (1 + (k - 1) * 1.4) : YS])
    const ledge = (z0: number, z1: number, k: number, m: Part) => { const a = big(k); for (let i = 0; i + 1 < a.length; i++) { const [f, h] = side(a[i], a[i + 1]); plane(m, f, rect(-h, h, z0, z1), 0) } m.cap(a.map(([x, y]: XY): V3 => [x, y, z1]), true); m.cap(a.map(([x, y]: XY): V3 => [x, y, z0]), false) }
    ledge(5.95, 6.2, 1.12, stone); ledge(12.6, 12.85, 1.08, stone)
    if (D) ledge(1.85, 2.1, 1.12, stone)
  }
  // ================================================================ the gables
  const b = brick
  gable(fs, R[0], XW, -16.85, 15.2, -24.5, -17.5, [[0, 0.5, 13.2, 20.4], [-1.25, 0.46, 13.2, 18.45], [1.25, 0.46, 13.2, 18.45], [-2.4, 0.46, 13.2, 16.5], [2.4, 0.46, 13.2, 16.5], [-3.5, 0.36, 13.2, 14.7], [3.35, 0.36, 13.2, 14.7]], b)
  if (D) { band(stone, fs, rect(R[0] - 0.2, R[0] + 0.2, 15.05, 15.85), 0.08, -0.34, -0.24, false, true); plane(tile, fs, rect(R[0] - 0.2, R[0] + 0.2, 15.05, 15.85), -0.28) } else plane(stone, fs, rect(R[0] - 0.26, R[0] + 0.26, 15.0, 15.9), -0.14)
  gable(fs, R[1], -16.35, -4.75, 15.2, -15.0, -5.95, [[0, 0.76, 13.2, 20.6, true, 17.0], [-1.68, 0.7, 13.2, 18.5, true], [1.68, 0.7, 13.2, 18.5, true], [-3.22, 0.62, 13.2, 16.15, true], [3.22, 0.62, 13.2, 16.15, true], [-4.6, 0.42, 13.2, 15.0], [4.6, 0.42, 13.2, 15.0], ...(D ? [[-1.06, 0.19, 18.85, 19.6], [1.06, 0.19, 18.85, 19.6]] as Ni[] : [])], b)
  gable(fs, R[2], -4.35, 6.2, 15.4, -3.35, 5.0, [[0, 0.74, 16.45, 20.6, true, 17.2], [-1.65, 0.64, 16.55, 18.35, true], [1.65, 0.64, 16.55, 18.35, true], [0, 0.6, 13.2, 16.15], [-1.68, 0.6, 13.2, 16.3], [1.68, 0.6, 13.2, 16.3], [-3.15, 0.5, 13.2, 15.85], [3.15, 0.5, 13.2, 15.85], [-4.3, 0.33, 13.2, 15.2], [4.3, 0.33, 13.2, 15.2], ...(D ? [[-1.06, 0.18, 18.65, 19.4], [1.06, 0.18, 18.65, 19.4]] as Ni[] : [])], b)
  gable(fs, R[3], 6.6, XE, 15.3, 7.9, 16.6, [[0, 0.46, 13.2, 20.5], [-1.27, 0.44, 13.2, 18.75], [1.27, 0.44, 13.2, 19.0], [-2.53, 0.44, 13.2, 16.85], [2.55, 0.44, 13.2, 17.4], [-3.8, 0.4, 13.2, 15.2], [3.8, 0.38, 13.2, 15.9]], b)
  if (D) plane(tile, fs, rect(R[3] + 1.12, R[3] + 1.42, 17.3, 17.9), -0.27); else plane(tile, fs, rect(R[3] + 1.05, R[3] + 1.5, 17.2, 17.9), -0.15)
  // the street gables have plastered grounds
  const tall: Ni[] = [[0, 0.62, 16.45, 20.6, true, 17.0], [-1.62, 0.58, 16.35, 18.6, true], [1.62, 0.58, 16.35, 18.6, true], [0, 0.52, 13.2, 16.0], [-1.62, 0.52, 13.2, 15.95], [1.62, 0.52, 13.2, 15.95], [-3.15, 0.55, 13.2, 16.3, true], [3.15, 0.55, 13.2, 16.3, true], [-4.45, 0.36, 13.2, 15.05], [4.4, 0.36, 13.2, 15.05]]
  gable(fn, -R[1], 4.75, 17.5, 15.2, 5.75, 15.05, tall, stone)
  gable(fn, -R[2], -6.2, 4.35, 15.4, -5.05, 3.4, [[0, 0.62, 13.2, 20.6, true, 16.6], [-1.65, 0.6, 13.2, 18.5, true], [1.65, 0.6, 13.2, 18.5, true], [-3.15, 0.54, 13.2, 16.3, true], [3.15, 0.54, 13.2, 16.3, true], [-4.35, 0.32, 13.2, 15.1], [4.3, 0.32, 13.2, 15.1]], stone)
  gable(fn, -R[3], -XE, -6.6, 15.3, -16.5, -7.9, [[0, 0.6, 13.2, 20.6, true, 15.3], [-1.85, 0.6, 13.2, 18.2, true], [1.85, 0.6, 13.2, 18.2, true], [-3.35, 0.36, 13.2, 15.9], [3.6, 0.5, 13.2, 15.2, true], ...(D ? [[-1.1, 0.18, 18.6, 19.4], [1.1, 0.18, 18.6, 19.4], [3.0, 0.2, 15.7, 16.3]] as Ni[] : [])], stone)

  // the wall behind the gutters, between one gable and the next
  for (const [a, b] of [[-16.9, -16.3], [-4.8, -4.3], [6.15, 6.65]]) { plane(brick, fs, rect(a, b, ZG, ZV), -0.5); up(tile, [[a, YS, ZG], [b, YS, ZG], [b, YS + 0.5, ZG], [a, YS + 0.5, ZG]]); if (a > -10) { plane(brick, fn, rect(-b, -a, ZG, ZV), -0.5); up(tile, [[a, YN - 0.5, ZG], [b, YN - 0.5, ZG], [b, YN, ZG], [a, YN, ZG]]) } }

  // ================================================================ HALL, street front
  {
    const cuts: Cut[] = []
    for (const [x, hw, z0] of [[-13.6, 1.08, 3.5], [-8.1, 1.1, 5.2], [-2.45, 1.08, 3.5], [3.6, 1.1, 3.5], [9.35, 0.85, 4.7], [14.45, 1.12, 3.5]]) cuts.push(...window(fn, -x, hw, z0, 11.4, hw < 1 ? 2 : 3))
    const arc = (c: number, hw: number, z1: number, d: number, m: Part): Cut => ({ p: arch(c, hw, 1.5, z1 - hw * 0.35, z1, D ? 4 : 2), d, m })
    cuts.push(arc(-9.35, 0.55, 3.35, D ? -0.45 : -0.2, tile), arc(-7.95, 0.42, 3.5, D ? -0.25 : -0.2, brick), arc(16.55, 0.55, 3.2, D ? -0.45 : -0.2, tile))
    relief(brick, fn, rect(-XE, 17.4, B, ZG), 0, cuts); plane(brick, west(-17.4), rect(-YN, -TY - HY, B, ZG), 0)
    string(fn, -XE, -6.5, ZG - 0.05, 0.18, stone); string(fn, -6.3, 4.45, ZG - 0.05, 0.18, stone); string(fn, 4.65, 17.4, ZG - 0.05, 0.18, stone)
    for (const [a, c] of [[-XE, -12.6], [-11.5, -10.1], [-6.6, -1.05], [0.05, 4.55]]) ext(stone, fn, [[0, 2.35], [0.2, 2.35], [0.2, 2.48], [0, 2.75]], a, c, [3])
    for (const x of [-10.9, -5.1, 0.5, 7.15, 12.05]) buttress(fn, -x, 1.02, [[1.8, 5.5], [1.55, 7.8], [1.3, 11.0]], 12.4, brick)
    pipe(fn, -V[1] - 0.05, 12.4, 13.4); pipe(fn, -V[2] - 0.05, 12.4, 13.4)
    // the octagonal pier on the corner, under its own little roof
    const o = (r: number, z: number) => ring(17.55, 11.55, r, 8, Math.PI / 8, z)
    brick.loft(D ? [o(1.62, B), o(1.62, 2.5), o(1.42, 2.75), o(1.42, 14.0)] : [o(1.45, B), o(1.45, 14.0)])
    if (D) { lathe(stone, 17.55, 11.55, [[1.42, 7.3], [1.62, 7.35], [1.62, 7.5], [1.42, 7.8]], 8, Math.PI / 8, false); lathe(stone, 17.55, 11.55, [[1.62, 2.38], [1.74, 2.42], [1.74, 2.55], [1.42, 2.85]], 8, Math.PI / 8, false) }
    tile.cap(o(1.62, 13.95), false); lathe(tile, 17.55, 11.55, [[1.62, 13.95], [1.62, 14.1], [0.16, 16.2]], 8, Math.PI / 8, false); lathe(pat, 17.55, 11.55, [[0.2, 16.1], [0.0, 16.75]], 8, Math.PI / 8, true)
    if (D) plate(tile, faceAt(17.55 + 1.31 * Math.cos(Math.PI / 2), 11.55 + 1.31, Math.PI / 2), rect(-0.12, 0.12, 11.2, 12.0), 0, 0.06)
    // hall wall towards the choir
    relief(brick, east(XE), rect(-5.0, YN, B, 13.7), 0, window(east(XE), 7.0, 0.8, 3.5, 11.4, 2))
    plane(brick, east(XE), rect(YS, -5.0, 9.5, 13.7), 0) // over the parsonage's roof
  }
  { // the porch
    const x0 = -11.35, x1 = -6.6, y1 = 18.25, ze = 4.35, f = north(y1), g = east(x1)
    relief(brick, f, rect(-x1, -x0, B, ze), 0, door(f, 8.97, 0.92, 1.5, 3.45, 0.42))
    const c = 14.7
    const trip: Cut[] = [{ p: blunt(c, 1.15, 1.95, 3.95, N), d: -0.16, in: D ? [-0.68, 0, 0.68].map((o: number): Cut => ({ p: blunt(c + o, 0.25, 2.0, o ? 3.05 : 3.55, 3), d: -0.4, m: win })) : [{ p: blunt(c, 0.85, 2.0, 3.6, 2), d: -0.3, m: win }] }]
    relief(brick, g, rect(YN, y1, B, ze), 0, trip); relief(brick, west(x0), rect(-y1, -YN, B, ze), 0, [])
    for (const [q, u0, u1] of [[f, -x1, -x0], [g, YN + 1.8, y1], [west(x0), -y1, -YN]] as [Face, number, number][]) box(stone, q, u0 - (q === f ? 0.1 : 0), u1 + (q === f ? 0.1 : 0), ze - 0.22, ze, 0, 0.1)
    for (const [x, y] of [[x0, y1], [x1, y1]]) post(brick, x + (x < -9 ? 0.25 : -0.25), y + 0.12, 0.42, 0.3, B, 3.3, 0, 't')
    const e = 0.3, xm = (x0 + x1) / 2, a: V3 = [x0 - e, y1 + e, ze], bb: V3 = [x1 + e, y1 + e, ze], r1: V3 = [xm, 15.6, 7.9], r0: V3 = [xm, YN - 0.05, 7.9]
    up(tile, [a, bb, r1]); up(tile, [bb, [x1 + e, YN, ze], r0, r1]); up(tile, [a, [x0 - e, YN, ze], r0, r1])
    facing(tile, [[x0 - e, YN, ze], [x1 + e, YN, ze], bb, a], [xm, 14, -99])
  }

  // ================================================================ the roofs
  const y0 = YS + 0.5, y9 = YN - 0.5
  R.forEach((c: number, i: number) => {
    const north0 = i ? y9 : TY, l = i ? c - 4.55 : 0, r = i < 3 ? c + (i ? 4.55 : 3.6) : 0
    if (i) up(tile, [[c, y0, ZR], [l, y0, ZV], [l, north0, ZV], [c, north0, ZR]])
    else slope(tile, stone, [[XW - 0.35, YS + 0.55, 13.35], [XW - 0.35, 2.2, 13.35], [c, 2.2, ZR], [c, YS + 0.55, ZR]], 0.2)
    if (i < 3) up(tile, [[c, y0, ZR], [r, y0, ZV], [r, north0, ZV], [c, north0, ZR]])
    else slope(tile, stone, [[XE + 0.35, y0, 13.45], [XE + 0.35, y9, 13.45], [c, y9, ZR], [c, y0, ZR]], 0.2, 'b')
    if (i < 3) { const v = i ? r : -17.5; up(tile, [[v, y0, ZV], [R[i + 1] - 4.55, y0, ZV], [R[i + 1] - 4.55, y9, ZV], [v, y9, ZV]]) }
    if (D) ext(tile, south(y0), [[0, ZR - 0.12], [0, ZR + 0.12], [i ? y0 - y9 : y0 - 2.2, ZR + 0.12], [i ? y0 - y9 : y0 - 2.2, ZR - 0.12]].map((p: number[]): XY => [p[0], p[1]]), c - 0.16, c + 0.16)
  })
  { // west wall of the first bay: the vestry's windows
    const f = west(XW), cuts: Cut[] = []
    for (const y of [-10.6, -8.5, -3.6, -0.9]) { cuts.push(...sash(f, -y, 0.56, 11.42, 12.5, stone, 2, 1)); cuts.push(...sash(f, -y, 0.58, 8.05, 10.1, stone, 2, 3)); if (y > -10 && (D || y > -5)) cuts.push(...sash(f, -y, 0.58, 5.15, 6.95, stone, 2, 3)) }
    relief(brick, f, rect(-2.1, -YS, B, 13.5), 0, cuts)
    if (D) post(brick, -18.4, -8.2, 0.35, 0.35, 16.5, 20.9)
    post(brick, -16.95, 1.2, 0.62, 0.95, 14.0, 19.5); if (D) post(stone, -16.95, 1.2, 0.72, 1.05, 19.5, 19.66)
  }
  { // the terrace in front of it, its parapet with plastered round niches
    const x0 = -24.3, x1 = -17.9, ys = -19.0, zt = 5.05
    const arcs = (f: Face, u0: number, u1: number, n: number, cuts: Cut[], a = 0.45, b = 0.45) => {
      const w = (u1 - u0 - 0.3) / n
      for (let i = 0; i < n; i++) cuts.push({ p: round(u0 + 0.15 + w * (i + 0.5), w * 0.4, 4.05, 4.05 + w * 0.4 + 0.3, D ? 5 : 1), d: D ? -0.16 : -0.12, m: stone })
      if (!D) for (const c of cuts.splice(-n)) plane(stone, f, c.p, 0.06)
      relief(brick, f, rect(u0, u1, B, zt), 0, cuts); box(stone, f, u0 - 0.1, u1 + 0.1, zt, zt + 0.16, -0.45, 0.1, ''); if (D) box(brick, f, u0, u1, 3.75, 3.87, 0, 0.08)
      plane(brick, f, rect(u0 + a, u1 - b, 4.3, zt), -0.45, [], true); plane(stone, f, rect(u0 + a, u1 - b, zt, zt + 0.16), -0.45, [], true)
    }
    arcs(south(ys), x0, x1, D ? 8 : 6, []); arcs(east(x1), ys, -14.3, D ? 5 : 4, [], 0.45, 0)
    arcs(west(x0), -YS, -ys, D ? 7 : 5, D ? [...sash(west(x0), 14.6, 0.55, 1.35, 3.5, stone, 1, 3), ...sash(west(x0), 16.2, 0.55, 1.35, 3.5, stone, 1, 3)] : sash(west(x0), 15.4, 1.2, 1.4, 3.5, stone, 1, 1), 0, 0.45)
    plane(brick, east(x1), rect(-14.31, YS, B, zt), 0)
    up(stone, [[x0 + 0.45, ys + 0.45, 4.3], [x1 - 0.45, ys + 0.45, 4.3], [x1 - 0.45, YS, 4.3], [x0 + 0.45, YS, 4.3]])
  }

  // ================================================================ TOWER
  {
    const Z = [B, 13.35, 23.3, TE], ins = (i: number) => i * 0.1
    const F: [Face, number, number, string][] = [[north(TY + HY), -TX, HX, 'n'], [west(TX - HX), -TY, HY, 'w'], [south(TY - HY), TX, HX, 's'], [east(TX + HX), TY, HY, 'e']]
    /** The weathered string between two stages, reaching back to the wall above. */
    const ledge = (f: Face, a: number, b: number, z: number) => ext(stone, f, [[0, z - 0.16], [0.16, z - 0.12], [0.16, z + 0.02], [-0.1, z + 0.22]], a, b)
    for (const [f0, c, h, k] of F) {
      const st = (i: number): [Face, number] => [{ ...f0, x: f0.x - f0.nx * ins(i), y: f0.y - f0.ny * ins(i) }, h - ins(i)]
      { // three tall blind arches between sandstone strips
        const [f, w] = st(0), cuts: Cut[] = []
        if (k === 'n' || k === 'w') for (const o of [-1, 0, 1]) {
          const a = (2 * w - 0.5) / 3, u = c + o * a, ins2: Cut[] = []
          if (k === 'n' && o === 0) { ins2.push({ p: rect(u - 0.12, u + 0.12, 9.6, 11), d: -0.5, m: tile }, { p: rect(u - 0.4, u - 0.16, 4.6, 5.8), d: -0.5, m: tile }) }
          if (k === 'n' && o === 1) ins2.push({ p: arch(u - 0.2, 0.6, 1.5, 2.95, 3.2, D ? N : 1), d: -0.55, m: tile })
          if (k === 'w' && o === 0) ins2.push({ p: arch(u, 0.62, 4.2, 5.75, 6.0, D ? N : 1), d: -0.45, m: win }, { p: round(u, 0.45, 1.7, 3.0, D ? N : 1), d: -0.45, m: tile })
          cuts.push({ p: blunt(u, a / 2 - 0.27, B + 0.0, 12.85, D ? 6 : 2), d: -0.28, m: brick, in: ins2 })
        }
        relief(cuts.length ? stone : brick, f, rect(c - w, c + w, Z[0], Z[1]), 0, cuts)
        ledge(f, c - w - 0.16, c + w + 0.16, Z[1])
      }
      { // twin lancets above two single ones
        const [f, w] = st(1), m = k === 'w' || k === 's' ? stone : brick, cuts: Cut[] = []
        if (k !== 's') {
          for (const s of [-1, 1]) if (k !== 'e' || D) {
            const u = c + s * 1.4
            if (k !== 'e') { if (D) { strip(stone, f, [u, 14.7], [u, 17.2], 0.08, -0.5); strip(stone, f, [u - 0.4, 16.3], [u + 0.4, 16.3], 0.07, -0.51) } cuts.push(!D ? { p: blunt(u, 0.55, 14.55, 18.1, 1), d: -0.3, m: win } : { p: blunt(u, 0.68, 14.55, 18.4, D ? N : 1), d: -0.2, m: brick, in: [{ p: blunt(u, 0.42, 14.6, 17.9, D ? N : 1), d: D ? -0.58 : -0.35, m: win }] }) }
            else cuts.push({ p: blunt(u, 0.6, 14.9, 18.3, D ? N : 1), d: -0.2, m: brick })
          }
          if (!D) strip(stone, f, [c, 19.05], [c, 21.9], 0.3, -0.2)
          cuts.push(!D ? { p: blunt(c, 0.8, 19.0, 22.3, 1), d: -0.3, m: k === 'e' ? brick : tile } : { p: blunt(c, 0.86, 19.0, 22.45, D ? N : 1), d: -0.15, m: stone, in: [-1, 1].map((s: number): Cut => ({ p: blunt(c + s * 0.38, 0.29, 19.05, 21.75, D ? 3 : 1), d: D ? -0.5 : -0.3, m: k === 'e' ? brick : tile })) })
        } else { plate(brick, f, [[c - 0.95, 19.0], [c + 0.95, 19.0], [c + 0.95, 20.9], [c, 22.4], [c - 0.95, 20.9]], 0, 0.07) }
        relief(m, f, rect(c - w, c + w, Z[1], Z[2]), 0, cuts)
        ledge(f, c - w - 0.16, c + w + 0.16, Z[2])
      }
      { // belfry stage and gable
        const [f, w] = st(2), cuts: Cut[] = []
        if (k !== 's') { cuts.push(!D ? { p: blunt(c, 0.5, 24.1, 26.8, 1), d: -0.3, m: tile } : { p: blunt(c, 0.6, 24.1, 27.0, D ? N : 1), d: -0.2, m: brick, in: [{ p: blunt(c, 0.42, 24.15, 26.7, D ? N : 1), d: D ? -0.6 : -0.35, m: tile }] }); if (D) for (let z = 24.5; z < 26; z += 0.4) strip(stone, f, [c - 0.38, z], [c + 0.38, z], 0.08, -0.52) }
        relief(brick, f, rect(c - w, c + w, Z[2], Z[3]), 0, cuts)
        const p: XY[] = [[c - w, TE], [c + w, TE], [c, TT]]
        plane(brick, f, p, 0)
        string(f, c - w - 0.14, c + w + 0.14, TE, 0.16, tile)
        for (const s of [-1, 1]) bar(pat, f, s < 0 ? [c - w - 0.02, TE + 0.12] : [c, TT + 0.05], s < 0 ? [c, TT + 0.05] : [c + w + 0.02, TE + 0.12], 0.34, -0.12, 0.12, D, D)
        // the dial
        const n = D ? 24 : 10, cz = 33, r = 1.72
        if (D) { plate(tile, f, disc(c, cz, r, n), 0, 0.1); band(stone, f, disc(c, cz, r, n), 0.15, 0, 0.16, true, true) } else { plate(stone, f, disc(c, cz, r + 0.12, n), 0, 0.08, () => false); plane(tile, f, disc(c, cz, r - 0.12, n), 0.15) }
        if (D) for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; strip(stone, f, [c + Math.cos(a) * r * 0.68, cz + Math.sin(a) * r * 0.68], [c + Math.cos(a) * r * 0.93, cz + Math.sin(a) * r * 0.93], i % 3 ? 0.13 : 0.2, 0.17) }
        for (const [a, l] of [[1.05, 0.62], [-0.75, 0.42]]) strip(stone, f, [c, cz], [c + Math.cos(a) * r * l, cz + Math.sin(a) * r * l], D ? 0.13 : 0.22, !D ? 0.21 : a > 0 ? 0.17 : 0.24)
        if (D) {
          for (const e of [-1, 1]) for (let z = 13.7, i = 0; z < 29.4; z += 0.55, i++) { // toothed quoins
            if (Math.abs(z - 23.2) < 0.65) continue
            const [q, v] = st(z < 23 ? 1 : 2), l = i % 2 ? 0.45 : 0.8
            if (z < 23 && m0(k)) continue
            plate(stone, q, e < 0 ? rect(c - v, c - v + l, z, z + 0.55) : rect(c + v - l, c + v, z, z + 0.55), 0, 0.065)
          }
          for (const o of k === 's' ? [-3, -1.6, 0.2, 1.7, 3.1] : [-2.6, -1.4, 1.4, 2.6]) { strip(tile, f, [c + o, 27.4], [c + o, 28.9], 0.1, 0.07); strip(tile, f, [c + o, 24.1], [c + o, 25.1], 0.1, 0.07) } // iron anchors
        }
      }
    }
    const w = HX - ins(2), v = HY - ins(2), P: V3[] = [[TX + w, TY, TT], [TX + w, TY + v, TE], [TX, TY + v, TT], [TX - w, TY + v, TE], [TX - w, TY, TT], [TX - w, TY - v, TE], [TX, TY - v, TT], [TX + w, TY - v, TE]]
    P.forEach((p: V3, i: number) => pat.tri(p, P[(i + 1) % 8], [TX, TY, TA]))
    if (D) for (const i of [0, 1, 2, 3, 4, 5, 6, 7]) { // standing rolls on the hips
      const p = P[i], d = Math.hypot(p[0] - TX, p[1] - TY), ux = (p[0] - TX) / d, uy = (p[1] - TY) / d, tx = -uy * 0.09, ty = ux * 0.09, q = (s: number, o: number, z: V3): V3 => [z[0] + tx * s + ux * o, z[1] + ty * s + uy * o, z[2]], t: V3 = [TX + ux * 0.05, TY + uy * 0.05, TA]
      pat.quad(q(-1, -0.05, p), q(0, 0.12, p), q(0, 0.12, t), q(-1, -0.05, t)); pat.quad(q(0, 0.12, p), q(1, -0.05, p), q(1, -0.05, t), q(0, 0.12, t))
    }
    if (D) for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { post(pat, TX + sx * (w + 0.24), TY + sy * (v + 0.24), 0.07, 0.07, sx < 0 ? 13.7 : sy > 0 ? 15.8 : 19.9, TE - 0.1); post(pat, TX + sx * (w + 0.24), TY + sy * (v + 0.24), 0.22, 0.22, TE - 0.35, TE + 0.1) }
    lathe(pat, TX, TY, D ? [[0.22, TA - 0.7], [0.14, TA], [0.3, TA + 0.12], [0.46, TA + 0.5], [0.3, TA + 0.9], [0.1, TA + 1.0], [0.08, 60.3]] : [[0.12, TA - 0.6], [0.5, TA + 0.5], [0.09, TA + 1.0], [0.09, 60.3]], D ? 10 : 5)
    // the gilded cock
    const f = south(TY)
    const cock: XY[] = [[TX - 0.75, 60.95], [TX - 0.3, 60.55], [TX + 0.25, 60.55], [TX + 0.5, 61.0], [TX + 0.85, 61.35], [TX + 0.6, 61.55], [TX + 0.35, 61.75], [TX + 0.1, 61.2], [TX - 0.3, 61.15], [TX - 0.55, 61.9], [TX - 0.95, 61.6]]
    post(stone, TX, TY, 0.07, 0.07, 60.2, 60.7)
    plane(stone, f, cock, 0.08); plane(stone, f, cock, -0.08, [], true); rim(stone, f, cock, -0.08, 0.08)
    if (D) for (const a of [0, Math.PI / 2]) post(pat, TX, TY, 0.75, 0.05, 59.85, 59.95, a)
  }

  // ================================================================ CHOIR
  {
    const P: XY[] = [[XE, -5.25], [26.1, -5.25], [28.8, -4.45], [30.6, -2.0], [30.65, 0.9], [28.95, 3.4], [26.2, 4.3], [XE, 4.3]], ze = 13.6
    for (let i = 0; i + 1 < P.length; i++) {
      const [f, h] = side(P[i], P[i + 1]), cuts: Cut[] = []
      if (i > 0 && i < 6) cuts.push(...window(f, 0, 0.74, 3.0, 11.3, 2))
      if (i === 6) cuts.push(...window(f, -h + 1.43, 0.6, 3.0, 11.3, 2), ...window(f, h - 1.75, 0.72, 3.0, 11.3, 2))
      relief(brick, f, rect(-h, h, B, ze + 0.05), 0, cuts)
      if (i) { ext(stone, f, [[0, 2.25], [0.16, 2.25], [0.16, 2.38], [0, 2.65]], -h, h, [3]); if (D) box(brick, f, -h, h, 12.9, 13.12, 0, 0.12); if (D) box(tile, f, -h - 0.1, h + 0.1, ze - 0.3, ze - 0.02, 0, 0.42) }
    }
    const S: XY[] = [[1.25, 2.4], [1.05, 7.2], [0.75, 11.0]]
    for (const [i, a] of [[1, -1.42], [2, -0.98], [3, -0.34], [4, 0.35], [5, 0.95], [6, 1.4]]) buttress(faceAt(P[i][0] - Math.cos(a) * 0.1, P[i][1] - Math.sin(a) * 0.1, a), 0, 0.86, S, 12.3, stone)
    buttress(north(4.3), -23.3, 0.86, S, 12.3, stone)
    const e = P.map(([x, y]: XY, i: number): V3 => { const d = Math.hypot(x - 25.7, y + 0.5); return i === 0 || i === 7 ? [16.6, y + Math.sign(y) * 0.42, ze] : [x + ((x - 25.7) / d) * 0.45, y + ((y + 0.5) / d) * 0.45, ze] })
    e[1][1] = e[0][1]; e[6][1] = e[7][1]
    const r0: V3 = [20.6, -0.45, ZR], r1: V3 = [25.6, -0.5, ZR]
    up(tile, [e[0], e[1], r1, r0]); up(tile, [e[6], e[7], r0, r1]); up(tile, [e[0], r0, e[7]])
    for (let i = 1; i < 6; i++) up(tile, [e[i], e[i + 1], r1])
    for (let i = 0; i < 7; i++) { const a = e[i], c = e[i + 1]; tile.quad([a[0], a[1], ze - 0.18], [c[0], c[1], ze - 0.18], c, a) }
    tile.cap(e.map(([x, y]: V3): V3 => [x, y, ze - 0.18]), false)
    if (D) { post(pat, 25.6, -0.5, 0.05, 0.05, ZR, ZR + 1.9); post(tile, 25.6, -0.5, 0.18, 0.18, ZR - 0.2, ZR + 0.22); const roll = (a: V3, c: V3, e = -0.1) => { const l = Math.hypot(c[0] - a[0], c[1] - a[1]), x = (-(c[1] - a[1]) / l) * 0.14, y = ((c[0] - a[0]) / l) * 0.14, k = (p: V3, s: number, o: number): V3 => [p[0] + x * s, p[1] + y * s, p[2] + o]; up(tile, [k(a, -1, e), k(a, 0, 0.17), k(c, 0, 0.17), k(c, -1, e)]); up(tile, [k(a, 0, 0.17), k(a, 1, e), k(c, 1, e), k(c, 0, 0.17)]) }; for (let i = 1; i < 7; i++) roll(e[i], r1); roll(r0, r1, -0.25) }
  }

  // ================================================================ NEANDERHAUS, the parsonage in the corner of hall and choir
  {
    const x0 = 16.5, x1 = 24.15, ys = -14.95, yn = -5.25, yr = -9.9, zr = 17.9, k = 1.45, ze = zr - k * (yr - ys), za = (y: number) => zr - k * Math.abs(y - yr)
    { // river side
      const f = south(ys), cuts: Cut[] = [...sash(f, 20.2, 0.55, 6.4, 8.9, pat, 1, 2), ...sash(f, 22.0, 0.55, 6.4, 8.9, pat, 1, 2), ...sash(f, 19.3, 0.6, 1.7, 4.4, pat, 1, 2), ...sash(f, 22.9, 0.6, 1.7, 4.4, pat, 1, 2)]
      cuts.push({ p: rect(20.5, 21.7, 1.45, 4.4), d: -0.35, m: pat })
      relief(brick, f, rect(x0, x1, B, ze), 0, cuts)
      string(f, x0, x1, 5.3, 0.1, brick); box(brick, f, x0, x1, ze - 0.35, ze - 0.1, 0, 0.14)
      plane(brick, west(x0), [[-YS, B], [-ys, B], [-ys, ze], [-YS, za(YS)]], 0)
      // dormer
      const d = south(-14.6), z0 = 11.15, z1 = 12.45
      box(pat, d, 19.2, 23.0, z0 - 0.2, z1, -1.9, 0, ''); for (let i = 0; i < 4; i++) { const u = 19.35 + i * 0.89; strip(win, d, [u + 0.4, z0], [u + 0.4, z1 - 0.12], 0.74, 0.07) }
      slope(red, red, [[18.95, -14.95, z1], [23.25, -14.95, z1], [23.25, -12.2, 14.75], [18.95, -12.2, 14.75]], 0.14)
      for (const u of [18.95, 23.25]) facing(red, [[u, -14.9, z1], [u, -12.2, 14.75], [u, -13.2, z1]], [u + (u - 21) * 9, -13, z1])
    }
    // roof: it runs in under the hall's
    slope(red, stone, [[x0 - 0.1, ys - 0.3, ze - 0.3 * k], [x1 - 0.5, ys - 0.3, ze - 0.3 * k], [x1 - 0.5, -12.6, za(-12.6)], [x0 - 0.1, -12.6, za(-12.6)]], 0.18)
    up(red, [[x0 - 0.1, -12.6, za(-12.6)], [x1 - 0.5, -12.6, za(-12.6)], [x1 - 0.5, yr, zr], [14.2, yr, zr]])
    up(red, [[14.2, yr, zr], [x1 - 0.5, yr, zr], [x1 - 0.5, yn, za(yn)], [x0, yn, za(yn)]])
    { // the stepped gable
      const f = east(x1), n = 8, hw = (i: number) => 5.05 - i * 0.575, zt = (i: number) => 11.1 + i * 1.0, L: XY[] = [], Rr: XY[] = []
      for (let i = 0; i <= n; i++) { L.push([yr - hw(i), zt(i)]); if (i < n) L.push([yr - hw(i + 1), zt(i)]) }
      for (let i = n; i >= 0; i--) { const h = Math.min(hw(i), yn - yr); Rr.push([yr + h, zt(i)]); if (i > 0) { Rr.push([yr + h, zt(i - 1)]) } }
      const body: XY[] = ([[yr - hw(0), 10.1], [yn, 10.1], ...[...Rr].reverse(), ...[...L].reverse()] as XY[]).filter((p: XY, i: number, a: XY[]) => { const q = a[(i + 1) % a.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6 })
      const cuts: Cut[] = []
      const shut = (c: number, z0: number, z1: number) => { cuts.push(...sash(f, c, 0.55, z0, z1, pat, 1, 2)); for (const s of [-1, 1]) { const q = rect(c + s * 0.94 - 0.28, c + s * 0.94 + 0.28, z0 - 0.08, z1 + 0.08); if (D) plate(pat, f, q, 0, 0.09); else plane(pat, f, q, 0.07) }; if (D) for (const s of [-1, 1]) plane(tile, f, rect(c + s * 0.98 - 0.12, c + s * 0.98 + 0.12, z0 + 0.6, z0 + 0.95), 0.16) }
      shut(-11.15, 13.9, 14.98); shut(-8.65, 13.9, 14.98); shut(-12.1, 11.35, 12.7); shut(-8.45, 11.35, 12.7)
      relief(brick, f, body, 0, cuts); plane(brick, f, body, -0.55, [], true)
      body.forEach((p: XY, i: number) => { const q = body[(i + 1) % body.length]; if (i) fan(p[1] === q[1] ? tile : brick, [at(f, p[0], p[1], -0.55), at(f, q[0], q[1], -0.55), at(f, q[0], q[1], 0), at(f, p[0], p[1], 0)]) })
      // ledges on the steps
      if (D) for (let i = 0; i <= n; i++) { const z = zt(i), i1 = i < n ? hw(i + 1) : -hw(n); plane(tile, f, rect(yr - hw(i) - 0.1, yr - i1 + 0.02, z - 0.02, z + 0.12), -0.6, [], true); if (i && i < n) plane(tile, f, rect(yr + i1 - 0.02, yr + Math.min(hw(i), yn - yr) + 0.1, z - 0.02, z + 0.12), -0.6, [], true); box(tile, f, yr - hw(i) - 0.1, yr - i1 + 0.02, z - 0.02, z + 0.12, -0.6, 0.1, ''); if (i && i < n) box(tile, f, yr + i1 - 0.02, yr + Math.min(hw(i), yn - yr) + 0.1, z - 0.02, z + 0.12, -0.6, 0.1, '') }
      if (D) { for (const z of [10.15, 13.5]) string(f, yr - (z > 13 ? 3.3 : 5.0), yr + (z > 13 ? 3.3 : 4.6), z, 0.1, stone); for (const [u, z] of [[-13.6, 10.4], [-10.2, 10.4], [-7.0, 10.4], [-12.4, 13.2], [-10.0, 13.2], [-7.4, 13.2], [-9.9, 16.6], [-10.9, 16.0], [-8.9, 16.0]]) strip(tile, f, [u, z], [u, z + 0.9], 0.1, 0.17) }
    }
    { // its wall below
      const f = east(x1), cuts: Cut[] = [...sash(f, -12.2, 0.62, 6.9, 9.7, pat, 1, 3), ...sash(f, -8.5, 0.66, 6.9, 9.7, pat, 1, 3), ...sash(f, -12.3, 0.62, 2.2, 5.1, pat, D ? 4 : 1, 2)]
      cuts.push({ p: round(-8.0, 0.72, 1.6, 3.75, N), d: -0.4, m: pat, side: stone })
      if (D) { band(stone, f, open(round(-8.0, 0.72, 1.6, 3.75, N)), 0.22, 0, 0.12, true); for (const s of [-1, 1]) { box(stone, f, -8 + s * 1.15 - 0.17, -8 + s * 1.15 + 0.17, B, 4.0, 0, 0.28); plate(stone, f, disc(-8 + s * 0.72, 3.72, 0.2, 6), 0, 0.14) } box(stone, f, -9.45, -6.55, 4.0, 4.35, 0, 0.32); box(stone, f, -9.65, -6.35, 4.35, 4.52, 0, 0.46); box(stone, f, -9.0, -7.0, 5.75, 6.1, 0, 0.14); plane(tile, f, disc(-8, 2.9, 0.2, 8), -0.33); box(stone, f, -8.9, -7.1, B, 1.6, 0, 0.4) }
      else { band(stone, f, open(round(-8.0, 0.72, 1.6, 3.75, N)), 0.4, 0, 0.14, true); box(stone, f, -9.4, -6.6, 4.15, 4.5, 0, 0.3) }
      if (D) for (const o of [-0.6, 0, 0.6]) cuts.push({ p: rect(-8 + o - 0.21, -8 + o + 0.21, 4.75, 5.65), d: -0.16, m: win, side: stone }); else cuts.push({ p: rect(-8.8, -7.2, 4.75, 5.65), d: -0.16, m: win })
      relief(brick, f, rect(-14.95, yn, B, 10.1), 0, cuts)
      string(f, -14.95, -9.75, 5.9, 0.12, stone); string(f, -6.5, yn, 5.9, 0.12, stone)
      if (D) for (const c of [-12.2, -8.5]) { box(stone, f, c - 0.85, c + 0.85, 9.85, 10.02, 0, 0.12); for (const s of [-1, 0, 1]) plate(stone, f, disc(c + s * 0.5, 10.45 - Math.abs(s) * 0.1, 0.14, 4, 0.5), 0, 0.09) }
    }
  }
  return M
}
const m0 = (k: string) => k === 'w' || k === 's'

const spec = (m: Mats): [Part, MaterialSpec][] => [
  [m.brick, finish('brick', 0xa4705a)],
  [m.stone, finish('bremen-sandstone', 0xa58b6e)],
  [m.tile, finish('roof-tile', 0x75605a)],
  [m.pat, finish('verdigris', 0x9fc4ab)],
  [m.win, PALETTE.window],
  [m.red, finish('red-tile', 0xae6149)],
]
/** Move the plan to its anchor and the ground to 0, write a model. `shift` is taken off x, y and z. */
export function save(file: string, id: string, parts: [Part, MaterialSpec][], shift: V3) {
  for (const [p] of parts) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= shift[0]; p.pos[i + 2] += shift[1]; p.pos[i + 1] = Math.max(0, p.pos[i + 1] - shift[2]) }
  mkdirSync('models', { recursive: true })
  const glb = writeGlb(id, parts.map(([part, material]: [Part, MaterialSpec]) => ({ part, material })))
  writeFileSync(file, glb)
  console.log(file, parts.reduce((s: number, [p]: [Part, MaterialSpec]) => s + p.triangles, 0), 'triangles', glb.length, 'bytes')
}
if (import.meta.main) {
  const id = 'bremen-st-martini'
  save(`models/${id}.glb`, id, spec(build(false)), [OX, OY, B])
  save(`models/${id}.detail.glb`, id, spec(build(true)), [OX, OY, B])
}
