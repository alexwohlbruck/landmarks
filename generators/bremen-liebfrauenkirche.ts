/**
 * Unser Lieben Frauen, Bremen (53.0764983, 8.8076488; OSM way 374504643,
 * Q1756463), with the Organistenhaus (way 374371054, Q42197924).
 *
 * Gothic hall church beside the town hall: three short aisles under three
 * cross roofs, a long lower choir, and two unequal west towers. The south
 * tower is stout, under a hipped roof; the north tower has four gables and
 * a needle spire. Everything drawn touches: the Organistenhaus leans on the
 * south tower and the stair block and shares their walls, so it is one mass
 * with the church. The flat dark parish annex north of the choir is way
 * 224756143.
 *
 * Frame: metres, x along the church (east), y north, z up. The plan is
 * written about 53.07648, 8.80757 and moved by (OX, OY) to the centroid.
 * Bearing 22.6. z = 0 is the lowest drawn ground; the street stands about
 * 0.65 m higher on the south, 0.5 on the west and 0.35 on the north.
 *
 * Measured
 *   Plan: OSM outline and parts (c) OpenStreetMap contributors, ODbL.
 *   Eaves, ridges and roof slopes: LoD2 building model; roof layout and
 *     colours: DOP20 orthophoto 2023, both Landesamt GeoInformation Bremen,
 *     CC BY 4.0.
 *     https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *     https://geodienste.bremen.de/wms_dop20_2023
 *   Openings, string courses, gables: scaled from the photos below by the
 *     OSM widths; three camera fits for the north tower.
 * Published (https://de.wikipedia.org/wiki/Liebfrauenkirche_(Bremen),
 *   CC BY-SA 4.0): north tower 84.2 m with its 6 m vane, 9.4 m wide, clock at
 *   37.4 m; south tower about 30.5 m, 8.3 m wide; nave roof 22.9 m.
 * Height conflict: the photo fits give eaves 30 to 31.5, gable tips 38 to
 *   39.5, clock 34 to 35, spire 74 to 80 and vane 80 to 88 m. LoD2 has its apex
 *   at 70.5 and eaves at 34.6 and does not fit the photos; OSM says 78. Used:
 *   the published 78.2 and 84.2, eaves 31.4, gable tips 40.2, clock 36.7.
 * Estimated: relief depths, buttress offsets, the rear of the south
 *   tower, the vane's size (it is a key, the arms of Bremen).
 * Invented: the south bay of the hall's east wall and the choir's south side
 *   stand in a narrow court with no open outside photo. Two windows there
 *   follow an interior photo, the choir's south side repeats its north.
 * Simplified: the tracery is one pattern; the equestrian relief by the
 *   portal, the portal lions and the capitals are plain blocks; the spire's
 *   gilt ball is in sandstone (six materials); café tents are left out.
 * Low model: flat windows with bars, no reveals, friezes, wall anchors,
 *   downpipes, spire hatches or ridge stacks. Those are in the detail only.
 * Left out: way 374504642 (St.-Veit-Kapelle) is an underground chapel; it is
 *   replaced, not drawn. Way 313443115 is a detached thin wall to the
 *   north-east and not the church's.
 *
 * Old photos (to 2012) show a green spire and a tiled south tower; both have
 * been brown sheet copper since. No open night photo shows floodlights: none
 * are set.
 *
 * Photos, https://commons.wikimedia.org/wiki/File:<title>
 *   Andrzej Otrębski, CC BY-SA 4.0:
 *     Bremen kosciol Marii Panny 3.jpg
 *   Dguendel, CC BY 4.0:
 *     Bremen, Liebfrauenkirche, Anbau.JPG
 *   Dietmar Rabich, CC BY-SA 4.0:
 *     Bremen, Unser-Lieben-Frauen-Kirche -- 2021 -- 6366.jpg
 *     Bremen, Unser-Lieben-Frauen-Kirche -- 2021 -- 6368.jpg
 *     Bremen, Unser-Lieben-Frauen-Kirche -- 2021 -- 6390.jpg
 *     Bremen, Rathaus -- 2021 -- 6356 (2).jpg
 *   Godewind, CC BY-SA 3.0:
 *     Organistenhaus, Unser Lieben Frauen Kirchhof 27.jpg
 *   JoachimKohler-HB, CC BY-SA 4.0:
 *     Organistenhaus Unser Lieben Frauen Kirche Bremen.jpg
 *   Ulamm, CC BY-SA 4.0:
 *     867Bremen LiebfrauenK. Schiff + Nordturm v. O..jpg
 *     868Bremen LiebfrauenK. beide Türme v N.JPG
 *     846 ULF Türme v SW.JPG
 *     90268 Bremen ULF v NW.jpg
 *     90257 Bremen ULF Nordseite, h-18.jpg
 *     864Bremen LiebfrauenK. Schiff aus Katharinenstr.JPG
 *     264 ULF Organistenhaus SW Giebel..JPG
 *     Bremen Liebfrauenkirche von W956.jpg
 *     Bremen Liebfrauenkirche aus der Hakenstr996.jpg
 *     Bremen Liebfrauenkirche vom Markt963.JPG
 *     421 ULF Nordschiff Ostfassade v O.JPG
 *     50031ULF Nordschiff v NO.jpg
 *     848 ULF Südturm v W.JPG
 *     50403 ULF Westfassade aufwärts.JPG
 *     943 ULF Südturm Ostseite.jpg
 *     834Bremen Liebfrauenkirche aus Katharinenstr.JPG
 *     50729ULF Türme v S.JPG
 *     837Bremen Liebfrauenkirche Türme von N.JPG
 *     829 ULF zw. südl. Ostfenster u. Chor.JPG
 *     Bremen Neues Rathaus NO16-10.jpg
 *   Z thomas, CC BY-SA 4.0:
 *     Altstadt bremen 2019-04-19 (1).jpg
 *     Altstadt bremen 2019-04-19 (3).jpg
 *
 * The kit at the top (walls with real recesses) began in the Dom's generator;
 * bremen-schuetting.ts imports it from here.
 *
 * Run: bun generators/bremen-liebfrauenkirche.ts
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

// ================================================================ levels and plan (metres; plan = OSM frame turned 22.6 deg, moved to the centroid on writing)
const OX = 4.08, OY = 3.91
const HW = -13.3, HE = 16.3, HS = -14.65, HN = 19.05 // hall
const V1 = -3.8, V2 = 5.1, R = [-8.5, 0.65, 10.7] // valleys and ridges of the three cross roofs
const ZV = 14.95, ZR = 22.5 // valley, ridge
const GS = 0.65, GW = 0.5, GNN = 0.35 // street on the south, west and north on the map terrain
const TE = 31.4, TT = 40.2, TA = 78.2, TV = 84.2 // north tower: eaves, gable tips, spire apex, vane

type Mats = { stone: Part; brick: Part; tile: Part; metal: Part; win: Part; pat: Part }

export function build(D: boolean): Mats {
  const M: Mats = { stone: new Part(), brick: new Part(), tile: new Part(), metal: new Part(), win: new Part(), pat: new Part() }
  const { stone, brick, tile, metal, win, pat } = M
  const P = 0.07

  /** A traceried church window: stepped reveal, glass, mullions, forked heads and a circle (detail); a flat panel with its bars (low). */
  function window(f: Face, c: number, hw: number, z0: number, zt: number, lights: number, w = hw - 0.3): Cut[] {
    if (!D) {
      plane(win, f, lancet(c, w, z0, zt - 0.2, 3), P)
      const zs = zt - 0.2 - w * 1.55
      plane(stone, f, rect(c - 0.1, c + 0.1, z0, zs + 0.3), 2 * P)
      if (lights > 3) for (const s of [-1, 1]) plane(stone, f, rect(c + s * w * 0.5 - 0.06, c + s * w * 0.5 + 0.06, z0, zs + w * 0.55), 2 * P)
      band(stone, f, open(lancet(c, w + 0.12, z0, zt, 3)), 0.2, 0, 0.14, true)
      box(stone, f, c - hw, c + hw, z0 - 0.3, z0 - 0.04, 0, 0.2)
      for (const s of [-1, 1]) bar(stone, f, s > 0 ? [c, zs + 0.25] : [c - w * 0.62, zs + w * 0.95], s > 0 ? [c + w * 0.62, zs + w * 0.95] : [c, zs + 0.25], 0.18, P, 2 * P)
      return []
    }
    const n = 5, zs = zt - 0.28 - w * 1.55, lw = (2 * w) / lights, g = -0.62, b = g + 0.09
    for (let k = 1; k < lights; k++) strip(stone, f, [c - w + lw * k, z0 + 0.25], [c - w + lw * k, zs], lights > 3 && k === 2 ? 0.2 : 0.15, b)
    for (let k = 0; k < lights; k++) { const a = c - w + lw * k; strip(stone, f, [a + 0.04, zs], [a + lw / 2, zs + lw * 0.8], 0.13, b); strip(stone, f, [a + lw / 2, zs + lw * 0.8], [a + lw - 0.04, zs], 0.13, b) }
    if (lights > 3) for (const s of [-1, 1]) { const q: XY[] = [[c, zs], [c + s * w * 0.5, zs + w * 0.85], [c + s * w * 0.9, zs + w * 0.2]]; strip(stone, f, q[0], q[1], 0.15, b); strip(stone, f, q[1], q[2], 0.15, b) }
    const cr = w * 0.34, cz = zs + w * (lights > 3 ? 1.02 : 0.88)
    plane(stone, f, disc(c, cz, cr + 0.14, 10), b + 0.01, [disc(c, cz, cr, 10)])
    for (const a of [0.25, 0.75]) { const x = Math.cos(a * Math.PI) * cr, y = Math.sin(a * Math.PI) * cr; strip(stone, f, [c - x, cz - y], [c + x, cz + y], 0.1, b) }
    for (const t of [0.36, 0.7]) strip(stone, f, [c - w + 0.03, z0 + (zs - z0) * t], [c + w - 0.03, z0 + (zs - z0) * t], 0.07, b - 0.01)
    band(stone, f, open(lancet(c, hw, z0 + 0.0, zt, n)), 0.2, 0, 0.1, true)
    box(stone, f, c - hw - 0.25, c + hw + 0.25, z0 - 0.22, z0 + 0.02, 0, 0.2)
    return [{ p: lancet(c, hw, z0, zt, n), d: -0.25, in: [{ p: lancet(c, w, z0 + 0.2, zt - 0.28, n), d: g, m: win }] }]
  }
  /** Round-headed lights side by side with a column between them, under one flat wall (the towers' coupled openings). */
  function lights(f: Face, c: number, hw: number, z0: number, zt: number, n: number, m = win): Cut[] {
    const w = (2 * hw) / n
    if (!D) { for (let k = 0; k < n; k++) plane(m, f, round(c - hw + w * (k + 0.5), w / 2 - 0.09, z0, zt, 2), P); return [] }
    box(stone, f, c - hw - 0.12, c + hw + 0.12, z0 - 0.18, z0, 0, 0.12)
    const cuts: Cut[] = []
    for (let k = 0; k < n; k++) {
      cuts.push({ p: round(c - hw + w * (k + 0.5), w / 2 - 0.09, z0, zt, 4), d: -0.5, m })
    }
    return cuts
  }
  /** A door in a deep stepped arch: ring, reveal, leaves, a fanlight or carved field above them. */
  function door(f: Face, c: number, hw: number, z0: number, zt: number, rw: number, o: { round?: boolean; leaf?: Part; zl?: number; fan?: Part } = {}): Cut[] {
    const sh = (h: number, a: number, b: number, n: number) => (o.round ? round(c, h, a, b, n) : lancet(c, h, a, b, n)), leaf = o.leaf ?? metal, zl = Math.min(o.zl ?? 99, zt - hw * (o.round ? 1 : 1.55) - 0.15)
    if (!D) {
      const out = sh(hw + rw, z0, zt + rw * (o.round ? 1 : 1.3), 3)
      plate(stone, f, out, 0, 0.12); plane(leaf, f, sh(hw, z0, zt, 2), 0.19)
      return []
    }
    const n = 6
    box(stone, f, c - hw - rw, c + hw + rw, 0, z0, 0, 0.45)
    band(stone, f, open(sh(hw + rw, z0, zt + rw * (o.round ? 1 : 1.3), n)), 0.22, 0, 0.16, true)
    strip(stone, f, [c, z0 + 0.1], [c, zl - 0.05], 0.06, -0.63)
    return [{ p: sh(hw + rw, z0, zt + rw * (o.round ? 1 : 1.3), n), d: -0.22, in: [{ p: sh(hw + rw * 0.5, z0 + 0.001, zt + rw * 0.5 * (o.round ? 1 : 1.3), n), d: -0.45, in: [{ p: rect(c - hw, c + hw, z0 + 0.002, zl), d: -0.7, m: leaf }, { p: sh(hw, zl + 0.12, zt, n), d: -0.6, m: o.fan ?? stone }] }] }]
  }
  /** A string course on one face. */
  const string = (f: Face, u0: number, u1: number, z: number, out = 0.16, m = stone, ends = '') => ext(m, f, [[0, z - 0.2], [out, z - 0.07], [out, z + 0.07], [0, z + 0.2]], u0, u1, [3], ends)
  /** Little hanging arches under a string course (detail only). */
  function frieze(f: Face, u0: number, u1: number, z: number, n: number, h = 0.62, m = stone) {
    if (!D) return
    const w = (u1 - u0) / n
    for (let i = 0; i < n; i++) {
      const a = u0 + w * i, k = w * 0.16
      plate(m, f, [[a, z], [a, z - h], [a + k, z - h], [a + w * 0.3, z - h * 0.45], [a + w / 2, z - h * 0.28], [a + w * 0.7, z - h * 0.45], [a + w - k, z - h], [a + w, z - h], [a + w, z]] as XY[], 0, 0.1, (p: XY, q: XY) => (p[0] === q[0] && i > 0 && p[0] === a))
    }
  }
  /** A stepped buttress [depth, top z] with weathered offsets, turned any way. */
  function buttress(f: Face, u: number, w: number, steps: XY[], zt: number) {
    const sec: XY[] = [[-0.7, 0]]
    steps.forEach(([d, z]: XY, i: number) => { sec.push([d, i ? steps[i - 1][1] + (steps[i - 1][0] - d) * 0.9 : 0], [d, z]); if (i + 1 === steps.length) sec.push([-0.7, zt]) })
    ext(stone, f, sec, u - w / 2, u + w / 2, [0, sec.length - 1])
    if (D) steps.forEach(([d, z]: XY) => box(stone, f, u - w / 2 - 0.08, u + w / 2 + 0.08, z - 0.12, z + 0.05, -0.7, d + 0.1))
  }
  /** A slender pinnacle on a shaft: gablet collar, crockets, finial. */
  function pinnacle(x: number, y: number, h: number, z0: number, z1: number, zt: number) {
    post(stone, x, y, h, h, z0, z1, 0, 't')
    if (D) {
      post(stone, x, y, h * 1.3, h * 1.3, z1 - 0.1, z1 + 0.12)
      for (let k = 1; k < 4; k++) { const z = z1 + ((zt - z1) * k) / 4.2, r = h * 1.15 * (1 - k / 4.6); post(stone, x, y, r, r, z - 0.07, z + 0.07, Math.PI / 4) }
      post(stone, x, y, 0.16, 0.16, zt - 0.3, zt - 0.14)
    }
    cone(stone, quadRing(x, y, h * 0.75, h * 0.75, D ? z1 + 0.12 : z1), [x, y, zt])
  }
  /** Copper coping on a gable's rakes, standing over the roof behind. */
  function coping(m: Part, f: Face, l: XY, t: XY, r: XY, w = 0.32, back = -0.6, front = 0.14) {
    bar(m, f, l, t, w, back, front, true, true); bar(m, f, t, r, w, back, front, true, true)
  }
  /** A roof quad with a little thickness at the eave: q = eave a, eave b, ridge b, ridge a. */
  function slope(m: Part, q: V3[], th = 0.2, ends = 'ab') {
    up(m, q)
    const [a, b, c, d] = q, lo = (p: V3): V3 => [p[0], p[1], p[2] - th], o: V3 = [(a[0] + b[0]) * 0.5 * 2 - (c[0] + d[0]) / 2, (a[1] + b[1]) - (c[1] + d[1]) / 2, a[2]]
    facing(metal, [lo(a), lo(b), b, a], o)
    const k = 0.14, inn = (p: V3, r: V3): V3 => [p[0] + (r[0] - p[0]) * k, p[1] + (r[1] - p[1]) * k, p[2] - th]
    facing(metal, [lo(a), lo(b), inn(b, c), inn(a, d)], [a[0], a[1], -999])
    const top = (p: V3, r: V3): V3 => [p[0] + (r[0] - p[0]) * k, p[1] + (r[1] - p[1]) * k, p[2] + (r[2] - p[2]) * k]
    for (const [p, r, w, e] of [[a, d, b, 'a'], [b, c, a, 'b']] as [V3, V3, V3, string][]) if (ends.includes(e)) facing(metal, [lo(p), inn(p, r), top(p, r), p], [p[0] * 2 - w[0], p[1] * 2 - w[1], p[2]])
  }

  // ================================================================ HALL
  const bays: [number, number, number][] = [[HW, V1, R[0]], [V1, V2, R[1]], [V2, HE, R[2]]]
  { // south front: small arched windows and the door below, three great windows above
    const f = south(HS), cuts: Cut[] = []
    for (const [c, k] of [[-8.5, 0], [1.15, 0], [10.7, 0]]) { void k; cuts.push(...window(f, c, 2.1, 6.0, 12.6, 4)) }
    for (const c of [-11.9, -9.7, -7.5, -5.3, -1.95, 4.05, 7.8, 10.0, 12.2, 14.4]) {
      if (!D) { plane(win, f, lancet(c, 0.68, 1.4, 4.3, 2), P); continue }
      strip(stone, f, [c - 0.6, 3.05], [c + 0.6, 3.05], 0.2, -0.3); strip(stone, f, [c, 1.5], [c, 3.0], 0.1, -0.3)
      plane(stone, f, disc(c, 3.62, 0.44, 8), -0.31, [disc(c, 3.62, 0.3, 8)])
      cuts.push({ p: lancet(c, 0.85, 1.25, 4.55, 5), d: -0.2, in: [{ p: lancet(c, 0.66, 1.4, 4.3, 5), d: -0.4, m: win }] })
    }
    cuts.push(...door(f, 1.1, 1.05, GS + 0.15, 4.2, 0.55, { fan: win, zl: 3.0 }))
    relief(stone, f, rect(HW, HE, 0, 15.2), 0, cuts)
    for (const [a, b] of [[HW, V1 - 0.6], [V1 + 0.6, V2 - 0.1], [V2 + 1.1, HE]]) string(f, a, b, 5.5, 0.18, stone)
    // the arcaded cornice
    if (D) {
      box(stone, f, HW, HE, 14.0, 14.22, 0, 0.3); box(stone, f, HW, HE, 15.02, 15.2, 0, 0.3); box(pat, f, HW, HE, 15.2, 15.3, -0.1, 0.36)
      for (let i = 0; i <= 58; i++) { const u = HW + 0.12 + (i * (HE - HW - 0.24)) / 58; box(stone, f, u - 0.09, u + 0.09, 14.22, 15.02, 0, 0.22, 'bt') }
    } else { box(stone, f, HW, HE, 14.05, 15.1, 0, 0.2); for (let i = 0; i < 26; i++) { const u = HW + 0.9 + (i * (HE - HW - 1.8)) / 25; plane(metal, f, rect(u - 0.3, u + 0.3, 14.35, 14.95), 0.27) } box(pat, f, HW, HE, 15.1, 15.32, 0, 0.3) }
    for (const u of [HW - 0.02, HE]) facing(stone, [at(f, u, 0, 0), at(f, u, 0, -0.5), at(f, u, 15.2, -0.5), at(f, u, 15.2, 0)], at(f, u + Math.sign(u) * 9, 5, 0))
  }
  for (const [l, r, c] of bays) { // south gables: brick with pointed niches, copper on the rakes
    const f = south(HS + 0.12), cuts: Cut[] = [], z0 = 15.45
    const N: [number, number, number][] = [[0, 0.82, 20.7], [-2.15, 0.78, 18.5], [2.15, 0.78, 18.5], [-3.72, 0.46, 16.5], [3.72, 0.46, 16.5]]
    if (c === R[2]) N.push([-1.35, 0.3, 20.15], [1.35, 0.3, 20.15])
    N.forEach(([du, w0, zt]: [number, number, number], i: number) => {
      const k = (du < 0 ? c - l : r - c) / 5, hw = w0 * k, u = c + du * k, zb = i > 4 ? 18.9 : z0, zs = zt - hw * 1.55
      if (!D) { plane(metal, f, lancet(u, hw, zb, zt, 2), P); if (i < 3) plane(brick, f, rect(u - 0.13, u + 0.13, zb, zs + 0.2), 2 * P); return }
      mould(metal, f, open(lancet(u, hw, zb, zt, 5)), 0.13, 0.08)
      if (i < 3) {
        strip(metal, f, [u, i ? zb : zb + 1.0], [u, zs], 0.13, -0.26)
        for (const s of [-1, 1]) { strip(metal, f, [u + s * (hw - 0.02), zs - 0.1], [u + s * hw * 0.5, zs + hw * 0.6], 0.12, -0.26); strip(metal, f, [u + s * hw * 0.5, zs + hw * 0.6], [u, zs], 0.12, -0.26) }
        if (!i) { strip(metal, f, [u - hw, 17.9], [u + hw, 17.9], 0.14, -0.27); strip(win, f, [u, zb + 0.05], [u, zb + 0.85], 0.9, -0.25) }
      }
      cuts.push({ p: lancet(u, hw, zb, zt, 5), d: -0.36, side: metal, lip: 0.08 })
    })
    const poly: XY[] = [[l, 15.2], [r, 15.2], [c, ZR + 0.1]]
    relief(brick, f, poly, 0, cuts)
    coping(pat, f, [l + 0.12, 15.35], [c, ZR + 0.25], [r - 0.12, 15.35])
  }
  // buttresses with pinnacles; the two corner ones stand diagonally
  for (const u of [V1 + 0.1, V2 + 0.5]) { buttress(south(HS), u, 1.35, [[1.2, 5.4], [0.85, 10.0], [0.6, 13.7]], 14.6); pinnacle(u, HS - 0.28, 0.24, 13.8, 16.2, 18.2) }
  for (const [x, y, a] of [[HW + 0.1, HS + 0.1, -0.75], [HE - 0.1, HS + 0.1, -0.25]]) {
    const f = faceAt(x, y, a * Math.PI)
    buttress(f, 0, 1.25, [[1.75, 5.4], [1.4, 10.0], [1.1, 14.4]], 15.2)
    const q = at(f, 0, 0, 0.5), w = x < 0
    post(stone, q[0], q[1], 0.42, 0.42, 14.3, 17.2, a * Math.PI, '')
    cone(stone, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]: number[]): V3 => { const g = at(f, s * 0.42, 17.2, 0.5 + t * 0.42); return [g[0], g[1], 17.2] }).reverse(), [q[0], q[1], 18.4]) 
    if (w) post(stone, q[0], q[1], 0.17, 0.17, 17.4, 19.3, a * Math.PI)
    else pinnacle(q[0], q[1], 0.25, 17.4, 18.6, 21.0)
  }
  { // north front: three plain brick gables over the stone wall, two portals and the ossuary door
    const f = north(HN), cuts: Cut[] = []
    for (const c of [10.0, 1.0, -7.45]) cuts.push(...window(f, -c, 1.95, 6.0, 13.1, 4))
    cuts.push(...door(f, -2.9, 0.82, GNN + 0.1, 4.25, 1.0, { round: true, zl: 3.45 }))
    cuts.push(...door(f, 7.8, 0.95, GNN + 0.5, 4.3, 0.75, { round: true, leaf: pat, fan: win, zl: 3.25 }))
    if (D) { cuts.push({ p: arch(-9.05, 1.0, GNN, 1.6, 2.45, 5), d: -0.3, m: metal }); strip(stone, f, [-9.05, GNN + 0.1], [-9.05, 2.3], 0.06, -0.24) } else plane(metal, f, arch(-9.05, 1.0, GNN, 1.6, 2.45, 2), P)
    relief(stone, f, rect(-HE, 12.05, 0, ZV), 0, cuts)
    for (const [a, b] of [[-HE, -10.1], [-8.0, -4.75], [-1.05, 6.05], [9.55, 11.9]]) ext(stone, f, [[0, 0], [0.28, 0], [0.28, 0.95], [0, 1.25]], a, b, [0, 3])
    string(f, -HE, 11.5, 14.75, 0.14)
    if (D) for (const u of [-V2, -V1, 11.6]) { box(metal, f, u - 0.09, u + 0.09, 0.3, 14.5, 0, 0.2); box(metal, f, u - 0.28, u + 0.28, 14.3, 14.75, 0, 0.34) }
    if (D) for (const u of [6.2, 9.4]) { box(metal, f, u - 0.05, u + 0.05, 3.7, 3.8, 0, 0.8); lathe(pat, ...(at(f, u, 0, 0.8).slice(0, 2) as [number, number]), [[0.12, 3.7], [0.24, 4.25], [0.05, 4.55]], 6) }
    for (const [l, r, c] of bays) {
      const lo = Math.max(l, -12.05), hz = (u: number) => ZV + ((ZR - ZV) * (u - l)) / (c - l), cg: Cut[] = []
      const slit = c === R[2] ? 9.8 : c === R[0] ? -7.9 : NaN
      if (slit === slit) { const z = c === R[2] ? 16.2 : 15.4; if (D) cg.push({ p: round(-slit, 0.36, z, z + 1.25, 4), d: -0.4, m: metal }); else plane(metal, f, round(-slit, 0.36, z, z + 1.25, 2), P) }
      if (D && c !== R[0]) cg.push({ p: rect(-c - 0.16, -c + 0.16, 20.2, 20.75), d: -0.3, m: metal })
      const poly: XY[] = lo > l ? [[-r, ZV], [-lo, ZV], [-lo, hz(lo)], [-c, ZR + 0.05]] : [[-r, ZV], [-l, ZV], [-c, ZR + 0.05]]
      relief(brick, f, poly, 0, cg)
      if (lo > l) facing(stone, [[lo, HN - 0.3, 8], [lo, HN, 8], [lo, HN, hz(lo)], [lo, HN - 0.3, hz(lo)]], [-99, HN, 15])
      const m = c === R[2] ? brick : stone
      bar(m, f, [-r + 0.1, ZV + 0.12], [-c, ZR + 0.2], 0.3, -0.5, 0.12, true, true); bar(m, f, [-c, ZR + 0.2], [-lo - 0.05, hz(lo) + (lo > l ? 0.12 : 0.1)], 0.3, -0.5, 0.12, true, true)
    }
  }
  { // east wall of the hall, on both sides of the choir
    const f = east(HE)
    relief(stone, f, rect(11.0, HN, 0, ZV), 0, window(f, 15.1, 1.75, 5.2, 12.6, 3))
    relief(stone, f, rect(HS, 0.7, 0, ZV), 0, [...window(f, -10.3, 1.75, 6.0, 12.6, 3), ...window(f, -2.95, 1.75, 6.0, 12.6, 3)])
    buttress(f, -6.55, 1.3, [[1.3, 5.4], [0.9, 10.0], [0.6, 13.2]], 14.2)
    ext(stone, f, [[0, 0], [0.24, 0], [0.24, 0.95], [0, 1.2]], 17.35, HN, [0, 3])
    if (D) for (const y of [12.4, 14.2, 16.0, 17.8]) for (const s of [-1, 1]) strip(metal, f, [y, 14.5], [y + s * 0.42, 13.75], 0.12, 0.06) // wall anchors
    slope(tile, [[HE + 0.35, HN - 0.3, ZV - 0.35], [HE + 0.35, HS + 0.6, ZV - 0.35], [R[2], HS + 0.6, ZR], [R[2], HN - 0.3, ZR]])
  }
  // the roofs' other slopes
  up(tile, [[R[2], HS + 0.1, ZR], [V2, HS + 0.1, ZV], [V2, HN - 0.1, ZV], [R[2], HN - 0.1, ZR]])
  up(tile, [[R[1], HS + 0.1, ZR], [V2, HS + 0.1, ZV], [V2, HN - 0.1, ZV], [R[1], HN - 0.1, ZR]])
  up(tile, [[R[1], HS + 0.1, ZR], [V1, HS + 0.1, ZV], [V1, HN - 0.1, ZV], [R[1], HN - 0.1, ZR]])
  up(tile, [[R[0], HS + 0.1, ZR], [V1, HS + 0.1, ZV], [V1, HN - 0.1, ZV], [R[0], HN - 0.1, ZR]])
  slope(tile, [[HW - 0.35, HS + 0.6, ZV - 0.35], [HW - 0.35, HN - 0.4, ZV - 0.35], [R[0], HN - 0.4, ZR], [R[0], HS + 0.6, ZR]])
  if (D) for (const c of R) ext(tile, south(HS + 0.6), [[0, ZR - 0.12], [-33.0, ZR - 0.12], [-33.0, ZR + 0.12], [0, ZR + 0.12]].map(([d, z]: number[]): XY => [d, z]).reverse(), c - 0.16, c + 0.16)
  relief(stone, west(HW), rect(3.5, -HS, 0, ZV), 0, [])
  for (const [x, y] of D ? [[1.9, 8.2], [10.0, 4.6]] : []) post(brick, x, y, 0.55, 0.35, 21.0, 23.3) // small ridge stacks on the aerial

  // ================================================================ SOUTH TOWER
  {
    const X = -17.2, Y = -0.15, HX = 3.92, HY = 3.9, Z = [0, 9.0, 14.35, 19.45, 24.7], s = (i: number) => i * 0.05
    const F: [Face, number, number][] = [[west(X - HX), -Y, HY], [south(Y - HY), X, HX], [east(X + HX), Y, HY], [north(Y + HY), -X, HX]]
    F.forEach(([f0, c, h]: [Face, number, number], k: number) => {
      for (let i = 0; i < 4; i++) {
        const f: Face = { ...f0, x: f0.x - f0.nx * s(i), y: f0.y - f0.ny * s(i) }, w = h - s(i), cuts: Cut[] = []
        if (i === 3 && k < 3) cuts.push(...lights(f, c, 1.2, 19.95, 22.8, 3, metal))
        if (i === 2 && k < 2) cuts.push(...lights(f, c, 0.85, 15.4, 17.95, 2))
        if (i === 0 && k === 0) { cuts.push(...lights(f, c + 0.35, 0.62, 6.5, 8.3, 2)); cuts.push(...door(f, c - 0.1, 0.85, GW + 0.15, 3.25, 0.7, { round: true, zl: 2.35, fan: metal })) }
        if (i === 1 && k === 0) { if (D) cuts.push({ p: rect(c - 0.2, c + 0.05, 10.7, 12.3), d: -0.4, m: metal }); else plane(metal, f, rect(c - 0.25, c + 0.1, 10.7, 12.3), P) }
        if (D && k < 2 && i > 0) { frieze(f, c - w + 0.9, c + w - 0.9, Z[i + 1] - (i === 3 ? 0.32 : 0.15), 9); for (const e of [c - w, c + w - 0.9]) plate(stone, f, rect(e, e + 0.9, Z[i] + 0.2, Z[i + 1]), 0, 0.1) }
        relief(stone, f, rect(c - w, c + w, Z[i], Z[i + 1]), 0, cuts)
        if (i < 3) ext(metal, f, [[0, Z[i + 1] - 0.22], [0.18, Z[i + 1] - 0.08], [0.18, Z[i + 1] + 0.06], [-0.1, Z[i + 1] + 0.22]], c - w - 0.18, c + w + 0.18)
      }
      if (k === 0) ext(stone, f0, [[0, 0], [0.28, 0], [0.28, 0.95], [0, 1.2]], c + 1.75, c + h, [0, 3])
      if (k === 0) ext(stone, f0, [[0, 0], [0.28, 0], [0.28, 0.95], [0, 1.2]], c - h, c - 1.95, [0, 3])
    })
    const e = quadRing(X, Y, HX + 0.1, HY + 0.1, 24.62), l = e.map(([x, y]: V3): V3 => [x, y, 24.44]), a: V3 = [X - 1.45, Y, 30.35], b: V3 = [X + 1.45, Y, 30.35]
    metal.loft([l, e]); metal.cap(l, false)
    metal.tri(e[3], e[0], a); metal.tri(e[1], e[2], b); metal.quad(e[0], e[1], b, a); metal.quad(e[2], e[3], a, b)
  }

  // ================================================================ BAY BETWEEN THE TOWERS
  {
    const f = west(-20.94), c = -6.5, y0 = 3.5, y1 = 9.5, zg = 15.5, zt = 20.3, cuts: Cut[] = []
    // portal
    cuts.push(...door(f, c, 0.85, GW + 0.2, 4.6, 0.85, { zl: 3.45, fan: win }))
    if (D) for (const s of [-1, 1]) {
      const u = c + s * 2.12
      const q = at(f, u, 0, 0.32)
      post(metal, q[0], q[1], 0.26, 0.26, 0.2, 1.0); lathe(stone, q[0], q[1], [[0.15, 1.0], [0.15, 3.3]], 8); lathe(metal, q[0], q[1], [[0.16, 3.3], [0.3, 3.65], [0.3, 3.8]], 8)
      box(metal, f, u - 0.26, u + 0.26, 3.8, 4.15, -0.1, 0.62); box(metal, f, u - 0.15, u + 0.15, 4.15, 4.6, 0.25, 0.68) // the lions on their capitals
    }
    // triple blind arcade
    string(f, c - 2.45, c + 2.45, 6.1, 0.24)
    for (const k of [-1, 0, 1]) {
      const u = c + k * 1.32
      if (!D) { for (const s of [-1, 1]) plane(metal, f, round(u + s * 0.3, 0.2, 6.4, 8.2, 2), P); band(stone, f, open(round(u, 0.6, 7.9, 9.0, 3)), 0.14, 0, 0.16, true); continue }
      cuts.push({ p: round(u, 0.6, 6.3, 9.0, 6), d: -0.25, in: [-1, 1].map((s: number): Cut => ({ p: round(u + s * 0.3, 0.25, 6.45, 8.35, 4), d: -0.45 })) })
      band(stone, f, open(round(u, 0.61, 8.35, 9.01, 6)), 0.13, 0, 0.14, true)
      for (const s of k === 1 ? [-1, 0, 1] : [-1, 0]) { const q = at(f, u + s * 0.66 + (s ? 0 : 0), 0, s ? 0.06 : -0.12); lathe(metal, q[0], q[1], [[0.15, 6.3], [0.09, 6.45], [0.09, 7.9], [0.17, 8.15]], 6) }
    }
    // rose
    const zc = 11.7
    if (D) {
      const g = -0.55, b = g + 0.1
      band(stone, f, disc(c, zc, 2.02, 24), 0.36, 0, 0.18, true, true)
      cuts.push({ p: disc(c, zc, 2.02, 24), d: -0.25, in: [{ p: disc(c, zc, 1.75, 24), d: g, m: win }] })
      plane(stone, f, disc(c, zc, 0.62, 12), b + 0.02, [disc(c, zc, 0.42, 12)])
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI * 2 * (i + 0.5)) / 12, w = (r: number, t: number): XY => [c + r * Math.cos(t), zc + r * Math.sin(t)]
        strip(stone, f, w(0.6, a), w(1.38, a), 0.12, b)
        const n = a + Math.PI / 12, m = a + Math.PI / 6; strip(stone, f, w(1.36, a), w(1.62, n), 0.11, b); strip(stone, f, w(1.62, n), w(1.36, m), 0.11, b)
      }
    } else {
      plate(stone, f, disc(c, zc, 2.35, 16), 0, 0.12); plane(win, f, disc(c, zc, 1.85, 16), 0.19)
      for (let i = 0; i < 6; i++) { const a = (Math.PI * (i + 0.5)) / 6, x = 1.8 * Math.cos(a), y = 1.8 * Math.sin(a); strip(stone, f, [c - x, zc - y], [c + x, zc + y], 0.16, 0.26) }
      plane(stone, f, disc(c, zc, 0.6, 8), 0.33)
    }
    // stepped arcade in the gable
    for (const [du, z] of [[-1.7, 16.6], [-0.95, 17.3], [0, 18.9], [0.95, 17.3], [1.7, 16.6]]) {
      if (!D) { plane(metal, f, round(c + du, 0.27, 15.4, z, 2), P); continue }
      cuts.push({ p: round(c + du, 0.3, 15.35, z, 4), d: -0.35 }); band(stone, f, open(round(c + du, 0.31, z - 0.45, z, 4)), 0.1, 0, 0.1, true)
    }
    if (D) for (const du of [-2.08, -1.33, -0.6, 0.6, 1.33, 2.08]) { const q = at(f, c + du, 0, 0.09); lathe(metal, q[0], q[1], [[0.08, 15.35], [0.08, 16.2], [0.14, 16.4]], 6) }
    relief(stone, f, [[-y1, 0], [-y0, 0], [-y0, zg], [c, zt], [-y1, zg]], 0, cuts)
    for (const [a, b] of [[-y1, c - 1.75], [c + 1.75, -y0]]) ext(stone, f, [[0, 0], [0.24, 0], [0.24, 0.95], [0, 1.2]], a, b, [0, 3])
    string(f, -y1, -y0, 15.0, 0.18)
    coping(pat, f, [-y1 + 0.1, zg + 0.12], [c, zt + 0.18], [-y0 - 0.45, zg + 0.84], 0.3, -0.55, 0.16)
    up(metal, [[-20.85, y0, zg], [-16.6, y0, zg], [-16.6, -c, zt], [-20.85, -c, zt]]); up(metal, [[-20.85, y1, zg], [-16.6, y1, zg], [-16.6, -c, zt], [-20.85, -c, zt]])
    // the nave's higher west bay behind it, under a lean-to of sheet metal
    const w = west(-16.6); plane(stone, w, rect(-y1, -y0, 15, 22.5), 0)
    up(metal, [[-16.85, y0, 22.85], [-16.85, y1, 22.85], [-11.4, y1, 16.6], [-11.4, y0, 16.6]])
    facing(metal, [[-16.85, y0, 22.4], [-16.85, y1, 22.4], [-16.85, y1, 22.85], [-16.85, y0, 22.85]], [-99, 5, 22.7])
    facing(metal, [[-16.85, y0, 22.4], [-16.85, y1, 22.4], [-16.6, y1, 22.4], [-16.6, y0, 22.4]], [-16.7, 5, -99])
    for (const y of [y0, y1]) facing(stone, [[-16.6, y, 15], [-11.4, y, 15], [-11.4, y, 16.6], [-16.6, y, 22.6]], [-14, y < 5 ? -99 : 99, 17])
  }

  // ================================================================ NORTH TOWER
  {
    const X = -16.63, Y = 14.22, H0 = 4.86, Z = [0, 8.3, 14.85, 21.8, TE], hx = (i: number) => H0 - 0.08 * i
    const F: [Face, number][] = [[west(X), -Y], [south(Y), X], [east(X), Y], [north(Y), -X]]
    F.forEach(([f0, c]: [Face, number], k: number) => {
      for (let i = 0; i < 4; i++) {
        const w = hx(i), f: Face = { ...f0, x: f0.x + f0.nx * w, y: f0.y + f0.ny * w }, cuts: Cut[] = []
        if (i === 3) {
          if (k === 1) { // a coupled square opening and the clock
            if (D) { cuts.push({ p: rect(c - 0.62, c - 0.08, 22.7, 26.4), d: -0.45, m: metal }, { p: rect(c + 0.08, c + 0.62, 22.7, 26.4), d: -0.45, m: metal }) } else plane(metal, f, rect(c - 0.6, c + 0.6, 22.7, 26.4), P)
            const zc = 36.7, r = 1.5
            if (D) {
              plate(pat, f, disc(c, zc, r, 24), 0, 0.12); plane(stone, f, disc(c, zc, r * 0.56, 16), 0.19)
              for (let i = 0; i < 12; i++) { const a = (Math.PI * i) / 6; strip(stone, f, [c + r * 0.64 * Math.cos(a), zc + r * 0.64 * Math.sin(a)], [c + r * 0.94 * Math.cos(a), zc + r * 0.94 * Math.sin(a)], 0.11, 0.19) }
              strip(metal, f, [c - 0.1, zc - 0.25], [c + 0.62, zc + 0.3], 0.16, 0.27); strip(metal, f, [c - 0.06, zc + 0.25], [c + 0.15, zc - 1.1], 0.12, 0.29)
            } else { plate(pat, f, disc(c, zc, r + 0.1, 12), 0, 0.1); plane(stone, f, disc(c, zc, r * 0.55, 8), 0.17); strip(metal, f, [c - 0.1, zc + 0.3], [c + 0.2, zc - 1.1], 0.2, 0.24) }
          } else if (k === 0) { // a round-headed opening under a pointed, traceried one
            cuts.push(...lights(f, c, 0.95, 22.75, 25.1, 1, metal))
            if (D) { cuts.push({ p: lancet(c, 0.75, 25.6, 28.2, 5), d: -0.45, m: metal }); strip(stone, f, [c, 25.7], [c, 26.9], 0.12, -0.36); band(stone, f, open(lancet(c, 0.78, 26, 28.25, 5)), 0.16, 0, 0.12, true) } else plane(metal, f, lancet(c, 0.7, 25.6, 28.2, 2), P)
          } else {
            if (D) { cuts.push({ p: lancet(c, 0.85, 23.0, 27.5, 5), d: -0.45, m: metal }); strip(stone, f, [c, 23.1], [c, 26.2], 0.16, -0.36); for (const s of [-1, 1]) strip(stone, f, [c, 26.0], [c + s * 0.5, 26.7], 0.13, -0.36); band(stone, f, open(lancet(c, 0.88, 25.5, 27.55, 5)), 0.17, 0, 0.12, true) } else plane(metal, f, lancet(c, 0.8, 23.0, 27.5, 3), P)
          }
          if (D && k !== 1) cuts.push({ p: round(c, 0.3, 33.4, 35.0, 3), d: -0.3, m: metal })
          relief(stone, f, [[c - w, Z[3]], [c + w, Z[3]], [c + w, TE], [c, TT], [c - w, TE]], 0, cuts)
          string(f, c - w, c + w, 31.0, 0.16, metal)
          frieze(f, c - w + 0.15, c + w - 0.15, 30.85, 11)
        } else {
          if (k === 0 && i) { const z = i === 1 ? 10.0 : 16.6, u = c + (i === 1 ? 0.6 : -0.3); if (D) cuts.push({ p: rect(u - 0.17, u + 0.17, z, z + 1.5), d: -0.4, m: metal }); else plane(metal, f, rect(u - 0.2, u + 0.2, z, z + 1.5), P) }
          if (k === 3 && !i) cuts.push(...door(f, 16.15, 0.6, 2.75, 5.2, 0.55, { round: true, leaf: win, zl: 4.0, fan: win }))
          relief(stone, f, rect(c - w, c + w, Z[i], Z[i + 1]), 0, cuts)
          ext(metal, f, [[0, Z[i + 1] - 0.22], [0.2, Z[i + 1] - 0.08], [0.2, Z[i + 1] + 0.06], [-0.08, Z[i + 1] + 0.24]], c - w - 0.2, c + w + 0.2)
        }
      }
      if (k === 0 || k === 3) ext(stone, { ...f0, x: f0.x + f0.nx * H0, y: f0.y + f0.ny * H0 }, [[0, 0], [0.28, 0], [0.28, 0.95], [0, 1.25]], c - H0, c + H0, [0, 3])
    })
    { // the equestrian relief on the west side
      const f = west(X - H0), c = -13.3
      plate(stone, f, rect(c - 1.05, c + 1.05, 4.2, 7.7), 0, 0.16); box(stone, f, c - 1.0, c + 1.0, 3.85, 4.2, 0, 0.6); ext(stone, f, [[0, 3.1], [0.45, 3.85], [0, 3.85]], c - 0.7, c + 0.7, [2])
      if (D) {
        plate(stone, f, [[c - 0.7, 5.3], [c + 0.45, 5.2], [c + 0.75, 6.1], [c + 0.95, 6.3], [c + 0.85, 6.65], [c + 0.45, 6.5], [c + 0.2, 5.95], [c - 0.65, 5.95]], 0.16, 0.48) // horse
        for (const [u, v] of [[-0.62, -0.6], [-0.35, -0.42], [0.1, 0.12], [0.35, 0.6]]) bar(stone, f, [c + v, 4.2], [c + u, 5.35], 0.2, 0.16, 0.42)
        plate(stone, f, [[c - 0.25, 5.9], [c + 0.2, 5.9], [c + 0.22, 6.85], [c - 0.2, 6.85]], 0.16, 0.56); plate(stone, f, disc(c, 7.1, 0.22, 8), 0.16, 0.56) // rider
      }
    }
    // the spire: eight faces, their edges running to the four corners and the four gable tips
    const h = hx(3), A: V3 = [X, Y, TA], hc = h + 0.32, ht = h + 0.22, zc = TE - 0.12, zt = TT + 0.3
    const C: V3[] = quadRing(X, Y, hc, hc, zc), T: V3[] = [[X, Y - ht, zt], [X + ht, Y, zt], [X, Y + ht, zt], [X - ht, Y, zt]]
    for (let i = 0; i < 4; i++) {
      const c0 = C[i], t = T[i], c1 = C[(i + 1) % 4], w0 = quadRing(X, Y, h, h, TE)[i], w1 = quadRing(X, Y, h, h, TE)[(i + 1) % 4], wt: V3 = [X + (t[0] - X) * (h / ht), Y + (t[1] - Y) * (h / ht), TT]
      metal.tri(c0, t, A); metal.tri(t, c1, A)
      const out: V3 = [X + (t[0] - X) * 20, Y + (t[1] - Y) * 20, -60]
      facing(metal, [w0, c0, t, wt], out); facing(metal, [w1, c1, t, wt], out)
      if (D) { const a = Math.atan2(c0[1] - Y, c0[0] - X), f = faceAt(c0[0], c0[1], a); box(metal, f, -0.28, 0.28, TE - 0.4, TE - 0.1, -1.2, 0.85) }
    }
    const on = (a: number, z: number): V3 => { const k = (TA - z) / (TA - zt), r = 4.6 * k; return [X + r * Math.cos(a), Y + r * Math.sin(a), z] }
    { // the clock bell under its hood on the south-west side
      const a = -0.625 * Math.PI, q = on(a, 56.2), f = faceAt(q[0], q[1], a)
      if (D) { ext(metal, f, [[-0.9, 57.0], [0.75, 56.55], [0.75, 56.7], [-0.9, 57.35]], -0.6, 0.6, [3]); const b = at(f, 0, 0, 0.3); lathe(metal, b[0], b[1], [[0.52, 55.3], [0.4, 55.6], [0.34, 56.2], [0.12, 56.5]], 10); box(metal, f, -0.08, 0.08, 56.4, 56.75, -0.6, 0.4) }
      else box(metal, f, -0.6, 0.6, 55.2, 56.8, -0.9, 0.8)
    }
    if (D) for (const [a, z] of [[-0.375, 49.5], [-0.875, 49.5], [-0.125, 60], [-0.625, 64.5], [0.125, 49.5], [0.375, 60], [0.625, 49.5], [0.875, 60]]) { const q = on(a * Math.PI, z), f = faceAt(q[0], q[1], a * Math.PI); box(metal, f, -0.28, 0.28, z - 0.35, z + 0.45, -0.7, 0.42) }
    lathe(pat, X, Y, [[D ? 0.2 : 0.3, TA - 0.7], [D ? 0.08 : 0.16, TA + 0.6], [D ? 0.07 : 0.14, TV]], D ? 6 : 4)
    lathe(stone, X, Y, [[0, 78.7], [0.42, 78.95], [0.58, 79.4], [0.42, 79.85], [0, 80.1]], D ? 10 : 6)
    { const f = south(Y); box(pat, f, X - 0.5, X + 1.7, 82.3, 82.55, -0.06, 0.06); pat.quad(at(f, X + 1.7, 82.3, -0.06), at(f, X - 0.5, 82.3, -0.06), at(f, X - 0.5, 82.55, -0.06), at(f, X + 1.7, 82.55, -0.06)); if (D) for (const [a, b, z0, z1] of [[1.2, 1.7, 81.9, 82.3], [-0.9, -0.5, 82.1, 82.75]]) { box(pat, f, X + a, X + b, z0, z1, -0.06, 0.06); pat.quad(at(f, X + b, z0, -0.06), at(f, X + a, z0, -0.06), at(f, X + a, z1, -0.06), at(f, X + b, z1, -0.06)) } } // the Bremen key as a vane
  }

  // ================================================================ STAIR BLOCK beside the south tower
  {
    const x0 = -15.4, y0 = -9.2, y1 = -4.0, ze = 14.85
    relief(stone, west(x0), rect(-y1, -y0, 0, ze), 0, []); relief(stone, south(y0), rect(x0, HW, 0, ze), 0, [])
    frieze(west(x0), -y1 + 0.1, -y0 - 0.1, ze - 0.15, 7); frieze(south(y0), x0 + 0.1, HW, ze - 0.15, 3)
    const ov = 0.3, a: V3 = [x0 + 1.5, (y0 + y1) / 2, 16.95], b: V3 = [HW + 1.6, (y0 + y1) / 2, 16.95], z = ze - 0.05
    const p: V3[] = [[x0 - ov, y1, z], [x0 - ov, y0 - ov, z], [HW + 0.2, y0 - ov, z]]
    up(tile, [p[0], p[1], a]); up(tile, [p[1], p[2], b, a]); up(tile, [p[0], a, b, [HW + 0.2, y1, z]])
    const lo = (q: V3): V3 => [q[0], q[1], q[2] - 0.2]
    facing(metal, [lo(p[0]), lo(p[1]), p[1], p[0]], [-99, -6, z]); facing(metal, [lo(p[1]), lo(p[2]), p[2], p[1]], [-14, -99, z])
    facing(metal, [lo(p[0]), lo(p[1]), [x0, y0, z - 0.2], [x0, y1, z - 0.2]], [x0, -6, -99]); facing(metal, [lo(p[1]), lo(p[2]), [HW + 0.2, y0, z - 0.2], [x0, y0, z - 0.2]], [x0, -6, -99])
  }

  // ================================================================ CHOIR
  {
    const x1 = 35.6, y0 = 0.4, y1 = 11.35, c = (y0 + y1) / 2, ze = 15.9, zr = 24.8
    for (const [f, s] of [[south(y0), 1], [north(y1), -1]] as [Face, number][]) {
      const cuts: Cut[] = []
      for (const x of [19.25, 25.0, 31.4]) cuts.push(...window(f, s * x, 1.55, 4.7, 14.3, 3))
      relief(stone, f, s > 0 ? rect(HE, x1, 0, ze) : rect(-x1, -HE, 0, ze), 0, cuts)
      for (const x of [21.95, 28.15]) buttress(f, s * x, 1.2, s > 0 ? [[1.2, 5.4], [0.85, 10], [0.6, 13.4]] : [[0.65, 13.4]], 14.2)
      string(f, s > 0 ? HE : -x1, s > 0 ? x1 : -HE, ze - 0.5, 0.14)
    }
    const f = east(x1), cuts = window(f, c, 2.62, 3.3, 14.0, 4)
    if (D) cuts.push({ p: rect(c - 0.18, c + 0.18, 17.6, 19.0), d: -0.4, m: metal }); else plane(metal, f, rect(c - 0.2, c + 0.2, 17.6, 19.0), P)
    relief(stone, f, [[y0, 0], [y1, 0], [y1, ze], [c, zr + 0.1], [y0, ze]], 0, cuts)
    string(f, y0, y1, 15.3, 0.18); if (D) string(f, y0, y1, 3.0, 0.14)
    coping(pat, f, [y0 + 0.05, ze + 0.12], [c, zr + 0.25], [y1 - 0.05, ze + 0.12], 0.34, -0.6, 0.14)
    slope(tile, [[HE - 0.1, y0 - 0.35, ze - 0.5], [x1 - 0.1, y0 - 0.35, ze - 0.5], [x1 - 0.1, c, zr], [HE - 0.1, c, zr]], 0.2, 'b')
    slope(tile, [[x1 - 0.1, y1 + 0.35, ze - 0.5], [HE - 0.1, y1 + 0.35, ze - 0.5], [HE - 0.1, c, zr], [x1 - 0.1, c, zr]], 0.2, 'a')
    if (D) ext(tile, east(HE - 0.1), [[0, zr - 0.1], [x1 - HE, zr - 0.1], [x1 - HE, zr + 0.13], [0, zr + 0.13]], c - 0.16, c + 0.16)
    plane(brick, west(HE - 0.1), [[-y1 - 0.35, 13.5], [-y0 + 0.35, 13.5], [-y0 + 0.35, ze - 0.5], [-c, zr], [-y1 - 0.35, ze - 0.5]], 0)
    for (const [y, a] of [[y0 + 0.1, -0.25], [y1 - 0.1, 0.25]]) buttress(faceAt(x1 - 0.1, y, a * Math.PI), 0, 1.2, [[1.6, 5.4], [1.25, 10], [0.95, 13.6]], 14.8)
    if (D) { const q = [21.5, 3.2, 20.4]; post(pat, q[0], q[1], 0.35, 0.35, 19.4, 21.4) } // the vent on the south slope
  }
  { // the flat dark parish annex north of the choir
    const x1 = 32.25, y1 = 17.3, z = 3.85, f = north(y1), cuts: Cut[] = []
    for (const x of [18.7, 20.45, 22.0, 23.6, 25.1, 26.8]) { if (D) cuts.push({ p: rect(-x - 0.4, -x + 0.4, 1.0, 3.45), d: -0.3, m: win }); else plane(win, f, rect(-x - 0.4, -x + 0.4, 1.0, 3.45), P) }
    relief(metal, f, rect(-x1, -HE, 0, z), 0, cuts); plane(metal, east(x1), rect(11.3, y1, 0, z), 0)
    const o = [[HE, 11.35], [x1, 11.35], [x1, y1], [HE, y1]].map(([x, y]: number[]): V3 => [x, y, z]); metal.cap(o, true)
    if (D) { box(metal, f, -x1, -HE, z, z + 0.16, -0.3, 0.06); metal.quad(at(f, -HE, z, -0.3), at(f, -x1, z, -0.3), at(f, -x1, z + 0.16, -0.3), at(f, -HE, z + 0.16, -0.3)) }
  }

  // ================================================================ ORGANISTENHAUS, leaning on the south tower and the stair block
  {
    const x0 = -21.85, x1 = -15.1, y0 = -15.45, yj = -9.0, y1 = -3.9, xb = -23.55, xr = -18.5, zr = 11.5, ze = 6.3, zw = 8.0
    /** A casement in a pale frame. */
    const casement = (f: Face, c: number, hw: number, z0: number, zt: number, v = 1): Cut[] => {
      if (!D) { plane(stone, f, rect(c - hw - 0.1, c + hw + 0.1, z0 - 0.1, zt + 0.1), P); plane(win, f, rect(c - hw + 0.02, c + hw - 0.02, z0 + 0.02, zt - 0.02), 2 * P); return [] }
      for (let k = 1; k <= v; k++) strip(stone, f, [c - hw + (2 * hw * k) / (v + 1), z0 + 0.05], [c - hw + (2 * hw * k) / (v + 1), zt - 0.05], 0.09, -0.07)
      strip(stone, f, [c - hw + 0.03, z0 + (zt - z0) * 0.62], [c + hw - 0.03, z0 + (zt - z0) * 0.62], 0.08, -0.065)
      return [{ p: rect(c - hw - 0.1, c + hw + 0.1, z0 - 0.1, zt + 0.1), d: -0.05, m: stone, in: [{ p: rect(c - hw, c + hw, z0, zt), d: -0.14, m: win }] }]
    }
    { // south gable
      const f = south(y0), cuts: Cut[] = []
      cuts.push(...casement(f, -19.85, 0.55, 4.05, 5.75), ...casement(f, -16.85, 0.55, 4.05, 5.75), ...casement(f, -18.5, 0.42, 7.0, 8.3))
      for (const u of [-19.55, -17.45]) cuts.push(...casement(f, u, 0.2, 7.0, 8.3, 0))
      if (D) { cuts.push({ p: rect(-18.9, -18.1, 8.5, 10.1), d: -0.08, m: pat }, { p: round(-18.75, 0.5, GS + 0.1, 3.15, 5), d: -0.35, m: pat }); strip(win, f, [-18.75, 1.2], [-18.75, 2.5], 0.6, -0.27); cuts.push(...casement(f, -16.7, 0.75, 1.25, 3.0, 2)); ext(pat, f, [[0, 3.15], [0.35, 3.15], [0, 3.5]], -17.65, -15.75, [2]) }
      else { plane(pat, f, rect(-18.95, -18.05, 8.5, 10.1), P); plane(pat, f, round(-18.75, 0.5, GS, 3.15, 2), P); cuts.push(...casement(f, -16.7, 0.75, 1.25, 3.0)) }
      relief(brick, f, [[x0, 0], [x1, 0], [x1, ze], [xr, zr], [x0, ze]], 0, cuts)
      bar(pat, f, [x0 - 0.3, ze - 0.45], [xr, zr + 0.02], 0.2, -0.3, 0.12, true, true); bar(pat, f, [xr, zr + 0.02], [x1 + 0.3, ze - 0.45], 0.2, -0.3, 0.12, true, true)
    }
    { // west side of the front house
      const f = west(x0), cuts: Cut[] = [...casement(f, 13.9, 0.62, 3.95, 5.35), ...casement(f, 10.8, 0.62, 3.95, 5.35), ...casement(f, 13.6, 0.95, 1.2, 3.05, 2), ...casement(f, 10.6, 0.75, 1.2, 3.05, 2)]
      relief(brick, f, rect(-yj, -y0, 0, ze), 0, cuts)
      plane(brick, east(x1), rect(y0, y1, 0, ze), 0)
    }
    { // ground floor under the jettied wing
      const f = west(x0), cuts: Cut[] = D ? [{ p: rect(5.6, 7.6, GW + 0.1, 2.7), d: -0.5, m: win }, { p: round(4.75, 0.5, GW + 0.1, 2.6, 4), d: -0.5, m: metal }] : []
      if (!D) plane(win, f, rect(5.3, 8.2, 0.9, 2.7), P)
      relief(brick, f, rect(-y1, -yj, 0, 3.05), 0, cuts)
    }
    { // the timber-framed wing
      const f = west(xb), g = south(yj), n = north(y1), zu = 3.05, zm = 5.75, cuts: Cut[] = []
      const slopeZ = (x: number) => zw + ((zr - zw) * (x - xb)) / (xr - xb)
      cuts.push(...casement(f, 5.35, 0.78, 3.75, 5.3, 3), ...casement(f, 7.85, 0.78, 3.75, 5.3, 3), ...casement(f, 5.0, 0.35, 6.3, 7.25), ...casement(f, 7.7, 0.35, 6.3, 7.25))
      relief(brick, f, rect(-y1, -yj, zu, zw), 0, cuts)
      plane(brick, g, [[xb, zu], [x0 + 0.02, zu], [x0 + 0.02, ze], [xr, zr], [xb, zw]], 0); plane(brick, n, [[-xr, 0], [-x0, 0], [-x0, zu], [-xb, zu], [-xb, zw], [-xr, zr]], 0)
      facing(pat, [[xb, yj, zu], [x0, yj, zu], [x0, y1, zu], [xb, y1, zu]], [xb, -6, -99])
      const beam = (F: Face, a: XY, b: XY, w = 0.22) => bar(pat, F, a, b, w, 0, D ? 0.06 : 0.07)
      for (const z of D ? [zu + 0.12, 3.55, zm, 6.15, zw - 0.15] : [zu + 0.15, zm, zw - 0.16]) beam(f, [-y1, z], [-yj, z], D ? 0.2 : 0.32)
      if (D) {
        for (const u of [4.17, 6.6, 8.88]) beam(f, [u, zu + 0.22], [u, zw - 0.25], 0.17)
        for (const x of [xb + 0.12, x0 - 0.12]) beam(g, [x, zu], [x, 6.1], 0.17)
        for (const z of [zu + 0.12, 4.6, zm]) beam(g, [xb, z], [x0, z], 0.18)
        beam(g, [xb + 0.2, 3.3], [x0 - 0.2, 4.5], 0.15); beam(g, [xb + 0.1, 6.0], [x0 - 0.1, 7.6], 0.15); beam(g, [-21.6, 7.4], [-19.6, 9.6], 0.15)
        for (const u of [4.4, 5.6, 6.8, 8.0]) box(pat, west(xb), u - 0.1, u + 0.1, zu - 0.25, zu, -1.4, 0.05) // jetty brackets
      } else { for (const u of [4.2, 6.6, 8.85]) beam(f, [u, zu + 0.32], [u, zw - 0.32], 0.26); for (const z of [zu + 0.15, zm]) beam(g, [xb, z], [x0, z], 0.3); beam(g, [xb + 0.15, zu + 0.3], [xb + 0.15, zm + 1.8], 0.28) }
      // stone-slab roofs: one ridge, the wing's slope shallower and higher
      slope(metal, [[xb - 0.4, y1 + 0.06, slopeZ(xb - 0.4)], [xb - 0.4, yj - 0.25, slopeZ(xb - 0.4)], [xr, yj - 0.25, zr], [xr, y1 + 0.06, zr]])
      bar(pat, south(yj - 0.25), [xb - 0.4, slopeZ(xb - 0.4) - 0.12], [xr - 0.1, zr - 0.15], 0.22, -0.32, 0.12, true, true)
      bar(pat, north(y1), [-xr + 0.1, zr - 0.15], [-xb + 0.4, slopeZ(xb - 0.4) - 0.12], 0.22, -0.32, 0.12, true, true)
      const s = (zr - ze) / (xr - x0)
      slope(metal, [[x0 - 0.35, yj, ze - 0.35 * s], [x0 - 0.35, y0 - 0.06, ze - 0.35 * s], [xr, y0 - 0.06, zr], [xr, yj, zr]])
      slope(metal, [[x1 + 0.35, y0 - 0.06, ze - 0.45], [x1 + 0.35, y1, ze - 0.45], [xr, y1, zr], [xr, y0 - 0.06, zr]])
      // dormer, chimneys
      const d = west(-21.1)
      box(stone, d, 9.65, 10.65, 7.0, 8.15, -1.4, 0.1); plane(win, d, rect(9.85, 10.45, 7.2, 7.95), 0.17); if (D) for (const u of [9.85, 10.15, 10.45]) strip(stone, d, [u, 7.2], [u, 7.95], 0.08, 0.24)
      up(metal, [at(d, 9.5, 8.15, 0.3), at(d, 10.8, 8.15, 0.3), at(d, 10.8, 9.3, -1.6), at(d, 9.5, 9.3, -1.6)]); for (const u of [9.5, 10.8]) facing(metal, [at(d, u, 8.05, 0.3), at(d, u, 8.05, -1.6), at(d, u, 9.3, -1.6), at(d, u, 8.15, 0.3)], at(d, u + (u - 10.15) * 99, 8, 0)); facing(metal, [at(d, 9.5, 8.05, 0.3), at(d, 10.8, 8.05, 0.3), at(d, 10.8, 8.15, 0.3), at(d, 9.5, 8.15, 0.3)], at(d, 10, 8, 99))
      facing(metal, [at(d, 9.5, 8.05, 0.3), at(d, 10.8, 8.05, 0.3), at(d, 10.8, 8.05, -1), at(d, 9.5, 8.05, -1)], at(d, 10, -99, 0))
      post(brick, xr + 0.1, -12.2, 0.42, 0.55, 10.5, 12.7); post(brick, -21.4, -4.6, 0.35, 0.35, 8.6, 10.4)
      if (D) post(brick, xr + 0.1, -12.2, 0.52, 0.65, 12.45, 12.62)
    }
  }
  return M
}

const spec = (m: Mats): [Part, MaterialSpec][] => [
  [m.stone, finish('bremen-sandstone', 0xa9917a)],
  [m.brick, finish('brick', 0x9c5f4d)],
  [m.tile, finish('roof-tile', 0xb4694c)],
  [m.metal, finish('brown-copper', 0x857779)],
  [m.win, PALETTE.window],
  [m.pat, finish('verdigris', 0x7ba99a)],
]
/** Move the plan to its anchor, write both models. `shift` is taken off x and y. */
export function save(file: string, id: string, parts: [Part, MaterialSpec][], shift: [number, number] = [0, 0]) {
  for (const [p] of parts) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= shift[0]; p.pos[i + 2] += shift[1] }
  mkdirSync('models', { recursive: true })
  const glb = writeGlb(id, parts.map(([part, material]: [Part, MaterialSpec]) => ({ part, material })))
  writeFileSync(file, glb)
  console.log(file, parts.reduce((s: number, [p]: [Part, MaterialSpec]) => s + p.triangles, 0), 'triangles', glb.length, 'bytes')
}
if (import.meta.main) {
  const id = 'bremen-liebfrauenkirche'
  save(`models/${id}.glb`, id, spec(build(false)), [OX, OY])
  save(`models/${id}.detail.glb`, id, spec(build(true)), [OX, OY])
}
