/**
 * Schweriner Dom St. Marien und St. Johannis, Schwerin: a brick Gothic basilica (begun about 1270) with transept, a chancel
 * with ambulatory and five radiating chapels, the two-storey cloister on its north side, and the neo-Gothic west tower
 * (1889-1893, Georg Daniel) with four clock gables and a tall copper spire. Low and detail model from one build(D).
 *
 * Frame: metres, x east along the church axis, y north, z up; bearing 1.8 (OSM's long walls give 1.0 to 2.4 degrees);
 * origin at 11.414564, 53.629664, the area centroid of the OSM outline (relation 8422954, outer way minus the cloister
 * garth). y = 0 is the lowest map terrain under the footprint, 43.05 m a.s.l. (the tower's west foot and the cloister's
 * north-west corner); the church floor and the ground south and east of it lie 3.0 m higher (46.05 m), the open street
 * west of the tower 0.1-0.5 m, the map terrain in the portal's recess 1.45 m (the door sill, PORTAL), the cloister garth
 * 2.0-3.0 m falling north (garth()), the street north of the cloister 0.3-1.5 m. Walls run down to 0. Elevation 0.
 *
 * Sources
 *   OSM: relation 8422954 (outline, "maßstäblich" per its note) and its building:parts: plan of every wall, the tower's
 *   stages (parts 857/855/862: 13.8 x 14.7, 12.7 x 13.8, 11.6 x 12.8 m), the apse, the cloister wings, and the ~80 mapped
 *   buttresses, used here at their mapped places and sizes. OSM's part heights read 5-9 m high and are not used.
 *   © GeoBasis-DE/M-V: DOM1 1 m surface model and DGM1 bare earth (WCS dom_wcs / dgm_wcs) and the 20 cm orthophoto
 *   (WMS adv_dop), https://www.geodaten-mv.de: measured ridges and eaves (above the church floor 46.05 m): nave and
 *   transept ridge 42.5, nave eave about 29, aisle roofs 16.5 (outer wall) to 21.5 (nave wall), chancel ridge 38 and
 *   eave 25.5, the chancel's polygonal end at x 41.8, ambulatory ring 16.3 to 21.5, the south chapels' lean-to 12 to 16.5,
 *   cloister ridges 16.5 (west, north) and 20.5 (east), cloister eaves 11-12; slate-grey roofs over the apse and the
 *   ambulatory, the cross gables of the cloister's east wing (orthophoto).
 *   Published (de.wikipedia "Schweriner Dom"): tower 117.5 m, built 1889-1893 under Georg Daniel; church 105 m long;
 *   vault 26.5 m; four bays each in nave and chancel; five chancel chapels; cloister upper storey 1484.
 *   The spire's tip is the published 117.5 m above the street west of the tower (0.5 + 117.5 = 118.0); the surface model
 *   blurs it to about 104 m.
 *   Tower stages from p2 (front view, scaled to 117.5 m) and checked against the surface model's corner pinnacles:
 *   porch top 21.9, three-lancet stage to 36, belfry stage to 50.9, top stage to the eaves at 68.6, gable apexes 80.1.
 *
 * Photos, Wikimedia Commons (all evidence licences):
 *   p1  Schwerin Cathedral Aerial View 2012.jpg, Harald Hoyer, CC BY-SA 3.0
 *   p2  Dom St. Marien und St. Johannis Schwerin 01.jpg, Helmlechner, CC0
 *   p3  Dom St. Marien und St. Johannis Schwerin 02.jpg, Helmlechner, CC0
 *   p4  Dom St. Marien und St. Johannis Schwerin 03.jpg, Helmlechner, CC0
 *   p5  Schwerin Dom Suedost.jpg, Rabanus Flavus, public domain
 *   p6  Der Schweriner Dom St. Marien und St. Johannis. Sommer.JPG, Ввласенко, CC BY 3.0
 *   p7  Schwerin Panorama Dom Schloss.JPG, Oliver Abels (SBT), CC BY-SA 3.0
 *   p8  Schweriner Dom und Dachpanorama.JPG, Tmv23, CC BY-SA 3.0
 *   p9  Schwerin Dom Schloss 9914.JPG, Ailura, CC BY-SA 3.0 AT
 *   p10 Cathedral of Schwerin (1).jpg, p11 (4), p12 (6), Krzysztof Golik, CC BY-SA 4.0
 *   p13 2012.02.26.145230 Dom Schwerin.jpg, p14 .150628, p15 .151246, Hermann Luyken, CC0
 *   p16 20190908 Schweriner Dom.jpg, Matthias Bethke, CC BY-SA 4.0
 *   p17 2019 - Schweriner Dom.jpg, Moahim, CC BY-SA 4.0
 *   p18 Schwerin Dom 0067.JPG, Ailura, CC BY-SA 3.0 AT
 *   p20 Schwerin Nachtansicht der Schlosspromenade und Dom.JPG, Zuarin, CC BY 3.0 (night: the tower floodlit)
 *   p21 Fotothek df ps 0000703 Kirchen ^ Basiliken.jpg, Richard Peter, CC BY-SA 3.0 DE (chancel from the east, about 1965)
 *   p24 Schweriner Dom St. Marien und St. Johannis - panoramio.jpg, Edgar El, CC BY 3.0 (south transept)
 *   p25 Schweriner Dom Buschstraße 2021.jpg, Don-kun, CC BY-SA 4.0
 *   p27 Schwerin Dom aus der Schulstraße 2012-11-26 007.JPG, Niteshift, CC BY-SA 3.0
 *   p28 Schwerin Dom Kreuzgang von oben 2014-05-10 35.JPG, Niteshift, CC BY-SA 3.0 (cloister from the tower)
 *   p29 Kreuzgang Dom Schwerin.jpg, Häven, CC BY-SA 4.0
 * Look-only: none.
 *
 * Estimated: window and niche sizes from the photos; buttress heights; the tower's porch roof; the flyers' slope; the
 * cloister arcades' spacing (from the mapped buttresses); the polygonal stair turret's roof in the garth.
 * Doubts: no colour photo of the chevet; its slate-grey roofs come from the orthophoto. The north side of the nave and
 * chancel faces the cloister and is only seen from the tower (p28) and from the air (p1). The chancel's clerestory
 * windows are kept: p21's left edge shows pointed clerestory windows on the chancel's south wall over the ambulatory
 * roof, but their count and size there are estimated.
 * Colours: brick 0x925845, the sunlit wall of p13 and p1 pulled to palette lightness (dark red-brown, clearly darker
 * than the roofs); roof tile 0xc26a3e, the orange-red of p13's roofs. The flying buttresses are all brick (no copper).
 * Night: windows lit; the tower floodlit (p20), the rest dark.
 */
import { ShapeUtils, Vector2 } from 'three'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'schwerin-dom'
type XY = [number, number]
type Face = { x: number; y: number; nx: number; ny: number }
type Cut = { p: XY[]; d: number; m?: Part; side?: Part; open?: boolean; in?: Cut[] }

// ------------------------------------------------------------------ levels (z, metres above y = 0)
const FL = 3.0 // church floor
const NY = -7.1, NHW = 7.35 // nave axis and half width (walls at -14.45 and 0.25)
const NAVE_E = 32.0, NAVE_R = 45.5
const AIS_O = 19.5, AIS_I = 24.5 // aisle roof at the outer wall and at the nave wall
const AS = -21.3, AN = 6.5 // aisle outer walls
const TRX = 1.05, TRHW = 6.25, TRS = -27.1, TRN = 12.5 // transept axis, half width, end walls
const CHE = 28.5, CHR = 41.0, CHHW = 8.1, CHX = 33.7, CHEND = 41.8 // chancel eave, ridge, half width, ridge end, east face
const TX = -39.9, TY = -7.35 // tower axis
const ZA = 21.9, ZB = 36.0, ZC = 50.9, ZD = 68.6, ZG = 80.1, ZS = 116.0, ZTOP = 118.0
const PORTAL = 1.45 // the street at the west portal (map terrain)
/** The cloister garth's ground (map terrain), falling from the church northwards. */
const garth = (y: number) => Math.min(3.0, Math.max(2.25, 3.0 - (y - 12) * 0.045))
const NAVE_BAYS = [-33.5, -26.75, -20.05, -14.45, -5.2]

// ------------------------------------------------------------------ geometry kit
const at = (f: Face, u: number, z: number, d = 0): V3 => [f.x - f.ny * u + f.nx * d, f.y + f.nx * u + f.ny * d, z]
const faceAt = (x: number, y: number, a: number): Face => ({ x, y, nx: Math.round(Math.cos(a) * 1e9) / 1e9, ny: Math.round(Math.sin(a) * 1e9) / 1e9 })
const E = 0, N = Math.PI / 2, W = Math.PI, S = -Math.PI / 2
const poly = (p: Part, pts: V3[]) => { for (let i = 1; i + 1 < pts.length; i++) p.tri(pts[0], pts[i], pts[i + 1]) }
const rect = (u0: number, u1: number, z0: number, z1: number): XY[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
const disc = (u: number, z: number, r: number, n: number, a0 = 0.5): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * (i + a0)) / n; return [u + r * Math.cos(a), z + r * Math.sin(a)] })
/** A two-centred pointed arch on its jambs from z0, springing at zs, apex zt; n segments a side. */
function arch(c: number, hw: number, z0: number, zs: number, zt: number, n: number): XY[] {
  const r = zt - zs, R = (hw * hw + r * r) / (2 * hw), top = Math.atan2(r, R - hw), right: XY[] = []
  for (let i = 0; i < n; i++) { const a = (top * i) / n; right.push([hw - R + R * Math.cos(a), zs + R * Math.sin(a)]) }
  return [[c - hw, z0], [c + hw, z0], ...right.map(([x, z]: XY): XY => [c + x, z]), [c, zt], ...right.reverse().map(([x, z]: XY): XY => [c - x, z])]
}
/** An equilateral-ish lancet: apex at 1.6 half-widths over the springing. */
const lancet = (c: number, hw: number, z0: number, zt: number, n: number) => arch(c, hw, z0, zt - hw * 1.6, zt, n)
function plane(m: Part, f: Face, p: XY[], d: number, holes: XY[][] = [], back = false) {
  const v = (q: XY[]) => q.map(([u, z]: XY) => new Vector2(u, z)), all = [p, ...holes].flat()
  for (const t of ShapeUtils.triangulateShape(v(p), holes.map(v))) {
    const [a, b, c] = t.map((i: number) => all[i]) as [XY, XY, XY]
    const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if (Math.abs(s) < 1e-7) continue
    const q = s > 0 !== back ? [a, b, c] : [a, c, b]
    m.tri(at(f, q[0][0], q[0][1], d), at(f, q[1][0], q[1][1], d), at(f, q[2][0], q[2][1], d))
  }
}
function rim(m: Part, f: Face, p: XY[], d0: number, d1: number, inner = false, skip: (a: XY, b: XY) => boolean = () => false) {
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length]
    if (skip(a, b)) continue
    const q: V3[] = [at(f, a[0], a[1], d0), at(f, b[0], b[1], d0), at(f, b[0], b[1], d1), at(f, a[0], a[1], d1)]
    poly(m, inner ? q.reverse() : q)
  }
}
/** A face with its niches, recursively. A cut's bottom edge on the ground line (z below `low`) is left open. */
function relief(m: Part, f: Face, p: XY[], d: number, cuts: Cut[]) {
  plane(m, f, p, d, cuts.map((c: Cut) => c.p))
  for (const c of cuts) {
    rim(c.side ?? m, f, c.p, c.d, d, true)
    if (!c.open) relief(c.m ?? m, f, c.p, c.d, c.in ?? [])
  }
}
function ext(m: Part, f: Face, sec: XY[], u0: number, u1: number, skip: number[] = [], ends = '') {
  sec.forEach((a: XY, i: number) => {
    const b = sec[(i + 1) % sec.length]
    if (!skip.includes(i)) m.quad(at(f, u0, a[1], a[0]), at(f, u1, a[1], a[0]), at(f, u1, b[1], b[0]), at(f, u0, b[1], b[0]))
  })
  if (!ends.includes('l')) poly(m, sec.map((q: XY) => at(f, u0, q[1], q[0])))
  if (!ends.includes('r')) poly(m, [...sec].reverse().map((q: XY) => at(f, u1, q[1], q[0])))
}
/** A box standing on a face, without its back; `skip` any of b r t l. */
function box(m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  ext(m, f, [[d0, z0], [d1, z0], [d1, z1], [d0, z1]], u0, u1, [3, ...(skip.includes('b') ? [0] : []), ...(skip.includes('t') ? [2] : [])], skip)
}
function bar(m: Part, f: Face, a: XY, b: XY, w: number, d0: number, d1: number, ends = false) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
  const p: XY[] = [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]]
  poly(m, p.map((q: XY) => at(f, q[0], q[1], d1)))
  rim(m, f, p, d0, d1, false, (s: XY, t: XY) => !ends && ((s === p[1] && t === p[2]) || (s === p[3] && t === p[0])))
}
const ring = (cx: number, cy: number, r: number, n: number, a0: number, z: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => [cx + r * Math.cos(a0 + (2 * Math.PI * i) / n), cy + r * Math.sin(a0 + (2 * Math.PI * i) / n), z])
const cone = (m: Part, base: V3[], tip: V3) => base.forEach((a: V3, i: number) => m.tri(a, base[(i + 1) % base.length], tip))
/** A closed upright box turned by `a` (radians), centred on cx, cy. */
function post(m: Part, cx: number, cy: number, hx: number, hy: number, z0: number, z1: number, a = 0, caps = 'tb') {
  const c = Math.cos(a), s = Math.sin(a), r = (z: number): V3[] => ([[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]] as XY[]).map(([x, y]: XY): V3 => [cx + x * c - y * s, cy + x * s + y * c, z])
  m.loft([r(z0), r(z1)])
  if (caps.includes('t')) m.cap(r(z1), true)
  if (caps.includes('b')) m.cap(r(z0), false)
}
/** An upright prism over a convex or concave ring (counter-clockwise from above), walls only. */
function walls(m: Part, pts: XY[], z0: number, z1: number) {
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    m.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
}
/** The face along the edge a -> b of a counter-clockwise plan ring, its u from 0 at a to the edge's length at b. */
function edgeFace(a: XY, b: XY): Face & { len: number } {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
  // outward normal of a ccw ring is the edge direction turned clockwise; u runs to the right seen from outside
  return { x: a[0], y: a[1], nx: dy / l, ny: -dx / l, len: l }
}
/** A quad (or polygon) turned so that its front faces the point t. */
function facing(m: Part, q: V3[], t: V3) {
  const u = [q[1][0] - q[0][0], q[1][1] - q[0][1], q[1][2] - q[0][2]], v = [q[2][0] - q[0][0], q[2][1] - q[0][1], q[2][2] - q[0][2]]
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const c = q.reduce((a: number[], p: V3) => [a[0] + p[0] / q.length, a[1] + p[1] / q.length, a[2] + p[2] / q.length], [0, 0, 0])
  const s = n[0] * (t[0] - c[0]) + n[1] * (t[1] - c[1]) + n[2] * (t[2] - c[2])
  poly(m, s >= 0 ? q : [...q].reverse())
}
/** A roof surface between two polylines (outer eave and inner top), zipped into triangles. */
function zip(m: Part, outer: V3[], inner: V3[]) {
  let i = 0, j = 0
  const d = (p: V3, q: V3) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])
  while (i < outer.length - 1 || j < inner.length - 1) {
    const adv = j >= inner.length - 1 || (i < outer.length - 1 && d(outer[i + 1], inner[j]) < d(outer[i], inner[j + 1]))
    if (adv) { m.tri(outer[i], outer[i + 1], inner[j]); i++ } else { m.tri(outer[i], inner[j + 1], inner[j]); j++ }
  }
}

type Mats = { brick: Part; white: Part; tile: Part; cu: Part; slate: Part; win: Part }

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), white: new Part(), tile: new Part(), cu: new Part(), slate: new Part(), win: new Part() }
  const { brick, white, tile, cu, slate, win } = M
  const P = 0.07 // panels of the low model stand this far before their wall

  // ---------------------------------------------------------------- windows and friezes
  /** A traceried window: detail cuts a reveal with mullions; low draws a panel. Returns the cuts to put in the wall. */
  function window(f: Face, c: number, hw: number, z0: number, zt: number, lights: number): Cut[] {
    const n = D ? 5 : 3
    if (!D) {
      plane(win, f, lancet(c, hw, z0, zt, n), P)
      if (lights > 1 && hw > 0.7) for (let k = 1; k < lights; k++) { const u = c - hw + (2 * hw * k) / lights; plane(brick, f, rect(u - 0.1, u + 0.1, z0, zt - hw * 1.6), 2 * P) }
      return []
    }
    const w = hw - 0.28, zs = zt - hw * 1.6
    for (let k = 1; k < lights; k++) { const u = c - w + (2 * w * k) / lights; bar(brick, f, [u, z0], [u, zs + (lights === 2 ? w * 0.55 : 0.1)], 0.18, -0.5, -0.3, true) }
    if (lights >= 3) for (const s of [-1, 1]) bar(brick, f, [c + (s * w) / 3, zs + 0.1], [c + s * w * 0.02, zs + w * 1.05], 0.16, -0.5, -0.32, true)
    return [{ p: lancet(c, hw, z0 - 0.3, zt, n), d: -0.22, in: [{ p: lancet(c, w, z0, zt - 0.3, n), d: -0.52, m: win }] }]
  }
  /** A blind niche: white ground in a brick reveal (detail), a white panel (low). */
  function niche(f: Face, c: number, hw: number, z0: number, zt: number, depth = 0.3): Cut[] {
    if (!D) { plane(white, f, lancet(c, hw, z0, zt, 3), P); return [] }
    return [{ p: lancet(c, hw, z0, zt, 4), d: -depth, m: white }]
  }
  /** The white eaves frieze under a cornice: a plaster band with brick trefoil teeth hanging into it (detail). */
  function frieze(f: Face, u0: number, u1: number, z: number, h = 0.9) {
    u0 += 0.1; u1 -= 0.1 // kept clear of the wall's ends, where roofs and other walls meet it
    if (!D) { plane(white, f, rect(u0, u1, z - h, z), P); return }
    plane(white, f, rect(u0, u1, z - h, z), 0.065)
    // brick pointed arches hanging into the band: a zigzag edge, pendants between the arches
    const n = Math.max(1, Math.round((u1 - u0) / 0.95)), w = (u1 - u0) / n, zp = z - h * 0.8, za = z - h * 0.3
    const edge: XY[] = [[u0, zp]]
    for (let i = 0; i < n; i++) edge.push([u0 + w * (i + 0.5), za], [u0 + w * (i + 1), zp])
    plane(brick, f, [[u0, z], ...edge, [u1, z]], 0.18)
    for (let i = 0; i + 1 < edge.length; i++) {
      const [a, b] = [edge[i], edge[i + 1]]
      facing(brick, [at(f, a[0], a[1], 0.065), at(f, b[0], b[1], 0.065), at(f, b[0], b[1], 0.18), at(f, a[0], a[1], 0.18)], at(f, (a[0] + b[0]) / 2, z - h - 2, 0.1))
    }
    for (const u of [u0, u1]) facing(brick, [at(f, u, zp, 0.065), at(f, u, z, 0.065), at(f, u, z, 0.18), at(f, u, zp, 0.18)], at(f, u + (u === u0 ? -3 : 3), (zp + z) / 2, 0.1))
    box(brick, f, u0, u1, z - 0.2, z + 0.1, 0, 0.22) // a cornice course, its top level with the wall's
  }

  // ---------------------------------------------------------------- roofs
  /** A gabled roof slab with its ridge along x (dir 'x') or y, between a0 and a1, eaves overhanging by ov. */
  function ridgeRoof(m: Part, dir: 'x' | 'y', a0: number, a1: number, c: number, hw: number, ze: number, zr: number, ov = 0.35, gables = '', gm: Part = brick) {
    const s = (zr - ze) / hw, th = 0.28, P3 = (a: number, b: number, z: number): V3 => (dir === 'x' ? [a, c + b, z] : [c + b, a, z])
        const ez = ze - ov * s
    for (const side of [-1, 1]) {
      const o = side * (hw + ov), w = side * hw
      // top slope
      const top: V3[] = [P3(a0, o, ez), P3(a1, o, ez), P3(a1, 0, zr), P3(a0, 0, zr)]
      const am = (a0 + a1) / 2
      facing(m, top, P3(am, o, ez + 3))
      // fascia and soffit
      facing(m, [P3(a0, o, ez - th), P3(a1, o, ez - th), P3(a1, o, ez), P3(a0, o, ez)], P3(am, o + side * 5, ez))
      facing(m, [P3(a0, w, ez - th), P3(a1, w, ez - th), P3(a1, o, ez - th), P3(a0, o, ez - th)], P3(am, (w + o) / 2, ez - 5))
      // verge ends of the overhang
      for (const [a, k] of [[a0, -1], [a1, 1]] as [number, number][]) facing(m, [P3(a, w, ez - th), P3(a, o, ez - th), P3(a, o, ez), P3(a, w, ze)], P3(a + k * 5, (w + o) / 2, ez))
    }
    for (const [a, k, on] of [[a0, -1, gables.includes('0')], [a1, 1, gables.includes('1')]] as [number, number, boolean][]) {
      if (!on) continue
      const g: V3[] = [P3(a, -hw, ze), P3(a, hw, ze), P3(a, 0, zr)]
      facing(gm, g, P3(a + k * 5, 0, ze))
    }
  }
  /** A lean-to slab along a straight wall: from (outer line, zo) up to (inner line, zi); pts in plan, outward is -side. */
  function leanTo(m: Part, x0: number, x1: number, yo: number, yi: number, zo: number, zi: number, ov = 0.3, ends = '') {
    // along x; yo outer, yi inner (the wall it leans on)
    const sgn = Math.sign(yo - yi), s = (zi - zo) / Math.abs(yo - yi), yov = yo + sgn * ov, zov = zo - ov * s, th = 0.25
    const xm = (x0 + x1) / 2
    facing(m, [[x0, yov, zov], [x1, yov, zov], [x1, yi, zi], [x0, yi, zi]], [xm, yo, zi + 20])
    facing(m, [[x0, yov, zov - th], [x1, yov, zov - th], [x1, yov, zov], [x0, yov, zov]], [xm, yov + sgn * 10, zov])
    facing(m, [[x0, yo, zov - th], [x1, yo, zov - th], [x1, yov, zov - th], [x0, yov, zov - th]], [xm, yov, zov - 10])
    for (const [x, k] of [[x0, -1], [x1, 1]] as [number, number][]) {
      facing(m, [[x, yo, zov - th], [x, yov, zov - th], [x, yov, zov], [x, yo, zo]], [x + k * 10, yo, zo])
      if (ends.includes(k < 0 ? '0' : '1')) facing(brick, [[x, yo, zo], [x, yi, zo], [x, yi, zi]], [x + k * 10, yo, zo])
    }
  }

  // ---------------------------------------------------------------- buttress
  /** A buttress on face f at u: width w, depth dp, stepping in once at zm, sloped top from zt (at the wall) down. */
  function buttress(f: Face, u: number, w: number, dp: number, zt: number, zm = 0, m: Part = brick, back = true) {
    const hw = w / 2, o = back ? [0] : [0, 3], o4 = back ? [0] : [0, 4]
    if (zm > 0 && D) {
      ext(m, f, [[-0.3, 0], [dp, 0], [dp, zm], [dp * 0.55, zm + dp * 0.45], [-0.3, zm + dp * 0.45]], u - hw, u + hw, o4)
      ext(m, f, [[-0.3, zm], [dp * 0.6, zm], [dp * 0.6, zt - dp * 0.6], [-0.3, zt]], u - hw * 0.9, u + hw * 0.9, o)
    } else ext(m, f, [[-0.3, 0], [dp, 0], [dp, zt - dp * 0.9], [-0.3, zt]], u - hw, u + hw, o)
  }
  /** A buttress given by its plan centre, direction (deg, outward) and size, standing against a wall. */
  function buttressAt(cx: number, cy: number, adeg: number, len: number, w: number, zt: number, zm = 0) {
    const a = (adeg * Math.PI) / 180, f = faceAt(cx - Math.cos(a) * len / 2, cy - Math.sin(a) * len / 2, a)
    buttress(f, 0, w, len, zt, zm)
  }

  // ================================================================ NAVE
  {
    const fs = faceAt(0, NY - NHW, S), fn = faceAt(0, NY + NHW, N)
    for (const f of [fs, fn]) {
      const s = f === fs ? 1 : -1 // u = s x
      const cuts: Cut[] = []
      for (let i = 0; i + 1 < NAVE_BAYS.length; i++) { const c = (NAVE_BAYS[i] + NAVE_BAYS[i + 1]) / 2; cuts.push(...window(f, s * c, 1.15, AIS_I + 1.2, NAVE_E - 1.8, 2)) }
      const u0 = Math.min(s * -33.5, s * -5.2), u1 = Math.max(s * -33.5, s * -5.2)
      relief(brick, f, rect(u0, u1, AIS_I - 1.0, NAVE_E), 0, cuts)
      frieze(f, u0, u1, NAVE_E - 0.15)
    }
    ridgeRoof(tile, 'x', -33.5, TRX, NY, NHW, NAVE_E, NAVE_R, 0.3, '0')
  }

  // ================================================================ AISLES AND THE CHAPELS BETWEEN THE BUTTRESSES
  {
    // south aisle
    const f = faceAt(0, AS, S), cuts: Cut[] = []
    const bays = [-44.8, -44.13, -33.73, -26.8, -20.03, -14.4]
    for (let i = 1; i + 1 < bays.length; i++) { const c = (bays[i] + bays[i + 1]) / 2; cuts.push(...window(f, c, i === 1 ? 1.7 : 1.6, FL + 3.2, AIS_O - 2.0, 3)) }
    relief(brick, f, rect(-44.8, -14.4, 0, AIS_O), 0, cuts)
    frieze(f, -44.8, -14.4, AIS_O - 0.1, 0.8)
    for (const x of [-43.95, -33.73, -26.8, -20.03]) buttress(f, x, 1.5, 1.95, AIS_O + 1.2, 7)
    // west end of the south aisle, beside the tower
    const fw = faceAt(-44.8, 0, W)
    relief(brick, fw, rect(14.9, -AS, 0, AIS_O), 0, window(fw, 18.1, 1.1, FL + 4, AIS_O - 3, 2))
    buttress(fw, 20.6, 1.2, 1.4, AIS_O, 7)
    leanTo(tile, -44.8, -14.4, AS, NY - NHW, AIS_O, AIS_I, 0.35, '0')
    // north aisle west of the cloister, and its stretch along the garth
    const fn = faceAt(0, AN, N)
    relief(brick, fn, rect(33.4, 44.4, 0, AIS_O), 0, window(fn, 38.9, 1.5, FL + 3.2, AIS_O - 2.0, 3))
    relief(brick, fn, rect(13.8, 33.4, 0, AIS_O), 0, window(fn, 18.3, 1.6, FL + 3.2, AIS_O - 2.0, 3))
    frieze(fn, 33.4, 44.4, AIS_O - 0.1, 0.8); frieze(fn, 13.8, 22.8, AIS_O - 0.1, 0.8)
    for (const x of [-43.5, -40.11]) buttress(fn, -x, 1.4, 2.0, AIS_O + 1.2, 7)
    buttress(fn, 19.62, 1.4, 1.9, AIS_O + 1.2, 7)
    const fnw = faceAt(-44.4, 0, W)
    relief(brick, fnw, rect(-AN, -0.2, 0, AIS_O), 0, [])
    buttress(fnw, -5.8, 1.2, 1.3, AIS_O, 7)
    leanTo(tile, -44.4, -13.8, AN, NY + NHW, AIS_O, AIS_I, 0.35, '0')
  }
  // south chapels west of the transept (x -14.4..-5.2) and east of it (7.3..25.7), north chapels beside the transept
  {
    const zW = 21.0
    const fs = faceAt(0, -26.7, S)
    relief(brick, fs, rect(-14.4, -5.2, 0, zW), 0, [...window(fs, -9.8, 1.7, FL + 3.0, zW - 2.6, 3)])
    frieze(fs, -14.4, -5.2, zW - 0.1, 0.8)
    const fw = faceAt(-14.4, 0, W)
    relief(brick, fw, rect(-(NY - NHW), 26.7, 0, zW), 0, [])
    buttressAt(-14.58, -26.85, 225, 1.6, 1.05, zW - 1)
    leanTo(tile, -14.4, -5.2, -26.7, NY - NHW, zW, AIS_I, 0.35, '0')
    // east of the transept: one range, the outer bays lower (chapel 852)
    const fe = faceAt(0, -26.7, S)
    relief(brick, fe, rect(7.3, 25.7, 0, 15.0), 0, [...window(fe, 10.6, 1.3, FL + 2.6, 13.4, 2), ...window(fe, 17.0, 1.5, FL + 2.6, 13.4, 3), ...window(fe, 22.4, 1.5, FL + 2.6, 13.4, 3)])
    frieze(fe, 7.3, 25.7, 14.9, 0.7)
    buttressAt(12.77, -27.48, 270, 1.2, 1.0, 13)
    const fe2 = faceAt(25.7, 0, E)
    relief(brick, fe2, rect(-26.7, -21.3, 0, 15.0), 0, [])
    leanTo(tile, 7.3, 25.7, -26.7, -21.3, 15.0, AIS_O, 0.35, '1')
    leanTo(tile, 7.3, 26.0, -21.3, -15.2, AIS_O, AIS_I, 0, '')
    // north: chapels to the garth, either side of the transept
    for (const [x0, x1] of [[-13.8, -5.2], [7.3, 12.8]] as [number, number][]) {
      const f = faceAt(0, TRN, N), c = (x0 + x1) / 2
      relief(brick, f, rect(-x1, -x0, 0, zW), 0, window(f, -c, 1.6, FL + 3.0, zW - 2.6, 3))
      frieze(f, -x1, -x0, zW - 0.1, 0.8)
      leanTo(tile, x0, x1, TRN, x0 < 0 ? NY + NHW : CHHW + NY, zW, AIS_I, 0.35, x0 < 0 ? '0' : '1')
    }
    buttressAt(-13.95, 12.76, 135, 1.65, 1.05, zW - 1)
    relief(brick, faceAt(12.8, 0, E), rect(NY + CHHW, TRN, 12.0, 21.0), 0, [])
    const fwn = faceAt(-13.8, 0, W)
    relief(brick, fwn, rect(-TRN, -(NY + NHW), 0, zW), 0, [])
  }

  // ================================================================ TRANSEPT
  {
    for (const [f, y0, y1] of [[faceAt(TRX - TRHW, 0, W), TRS, TRN], [faceAt(TRX + TRHW, 0, E), TRS, TRN]] as [Face, number, number][]) {
      const s = f.nx < 0 ? -1 : 1 // u = -y on the west face, y on the east
      const u0 = Math.min(s * y0, s * y1), u1 = Math.max(s * y0, s * y1)
      relief(brick, f, rect(u0, u1, 0, NAVE_E), 0, [])
      frieze(f, u0, u1, NAVE_E - 0.15)
    }
    for (const [f, south] of [[faceAt(0, TRS, S), true], [faceAt(0, TRN, N), false]] as [Face, boolean][]) {
      const s = south ? 1 : -1, c = s * TRX, hw = TRHW
      const out: XY[] = [[c - hw, 0], [c + hw, 0], [c + hw, NAVE_E], [c, NAVE_R + 0.5], [c - hw, NAVE_E]]
      const cuts: Cut[] = [...window(f, c, 1.85, south ? 10.8 : 8.0, NAVE_E - 1.3, 3)]
      // the gable's five white blind lancets, stepped to its slope
      for (const k of [-2, -1, 0, 1, 2]) { const u = c + k * 2.05, top = NAVE_R + 0.5 - ((NAVE_R + 0.5 - NAVE_E) / hw) * (Math.abs(k) * 2.05 + 0.62) - 0.5; cuts.push(...niche(f, u, 0.62, NAVE_E + 0.6, top)) }
      if (south) cuts.push(D ? { p: arch(c, 2.1, FL + 0.1, FL + 3.5, FL + 7.2, 5), d: -0.35, in: [{ p: arch(c, 1.7, FL + 0.1, FL + 3.4, FL + 6.6, 5), d: -0.7, in: [{ p: rect(c - 1.1, c + 1.1, FL + 0.1, FL + 3.0), d: -1.0, m: slate }], m: white }] } : { p: rect(0, 0, 0, 0), d: 0 })
      if (!D && south) { plane(slate, f, arch(c, 1.6, FL + 0.1, FL + 3.4, FL + 6.4, 3), P) }
      relief(brick, f, out, 0, cuts.filter((q: Cut) => q.p.length > 4 || q.p[1][0] !== q.p[0][0]))
      frieze(f, c - hw, c + hw, NAVE_E - 0.15)
      // coping along the gable rakes and the gable's thickness standing over the roof
      for (const k of [-1, 1]) bar(brick, f, [c + k * hw, NAVE_E], [c, NAVE_R + 0.5], 0.5, -0.9, 0.15, true)
      plane(brick, f, [[c - hw - 0.27, NAVE_E], [c + hw + 0.27, NAVE_E], [c, NAVE_R + 1.11]], -0.9, [], true) // closes the copings' backs too
    }
    ridgeRoof(tile, 'y', TRS + 0.85, TRN - 0.85, TRX, TRHW, NAVE_E, NAVE_R, 0.4)
    // stair turrets at the gable corners: octagonal shafts, white-niched lanterns, copper spirelets
    for (const [cx, cy] of [[-6.74, -27.98], [6.16, -28.16], [-6.54, 13.63], [5.98, 13.5]] as XY[]) {
      const r = 1.3, a0 = Math.PI / 8, k = 1 / Math.cos(a0), R = (q: number, z: number) => ring(cx, cy, q * k, 8, a0, z)
      const zb = NAVE_E + 1.5
      brick.loft([R(r + 0.15, 0), R(r + 0.15, zb - 0.5)])
      brick.loft([R(r + 0.15, zb - 0.5), R(r, zb + 0.1)])
      const zl = NAVE_E + 7.0
      brick.loft([R(r, zb + 0.1), R(r, zl)])
      if (D) for (let i = 0; i < 8; i++) { const a = a0 + (i + 0.5) * (Math.PI / 4), g = faceAt(cx + r * Math.cos(a), cy + r * Math.sin(a), a); plane(white, g, lancet(0, 0.28, zb + 0.6, zl - 0.4, 3), 0.07) }
      else for (let i = 0; i < 8; i++) { const a = a0 + (i + 0.5) * (Math.PI / 4), g = faceAt(cx + r * Math.cos(a), cy + r * Math.sin(a), a); plane(white, g, rect(-0.3, 0.3, zb + 0.6, zl - 0.4), P) }
      brick.loft([R(r, zl), R(r + 0.12, zl + 0.3)]); brick.cap(R(r + 0.12, zl + 0.3), true)
      cone(cu, R(r + 0.05, zl + 0.3), [cx, cy, zl + 7.5])
      if (D) post(cu, cx, cy, 0.06, 0.06, zl + 7.4, zl + 8.4, 0, 't')
    }
  }

  // ================================================================ CHANCEL
  {
    const yS = NY - CHHW, yN = NY + CHHW, xd = CHEND - 4.75 // the polygon's corners on the side walls
    const plan: XY[] = [[7.3, yS], [xd, yS], [CHEND, NY - 3.35], [CHEND, NY + 3.35], [xd, yN], [7.3, yN]]
    for (let i = 0; i + 1 < plan.length; i++) {
      const f = edgeFace(plan[i], plan[i + 1]), cuts: Cut[] = []
      if (i === 0 || i === 4) for (const c of [3.8, 11.6, 19.4, 26.0]) { const u = i === 0 ? c : f.len - c; if (u > 1.5 && u < f.len - 1.5) cuts.push(...window(f, u, 1.25, AIS_I + 0.35, CHE - 1.0, 2)) }
      else cuts.push(...window(f, f.len / 2, 1.3, AIS_I + 0.35, CHE - 1.0, 2))
      relief(brick, f, rect(0, f.len, i === 4 ? 12.0 : AIS_I - 1.0, CHE), 0, cuts)
      frieze(f, 0, f.len, CHE - 0.15, 0.8)
    }
    // roof: tiled slopes to the polygon, slate hips over it
    const th = 0.25, ov = 0.35, s = (CHR - CHE) / CHHW, ez = CHE - ov * s, Y = (k: number) => NY + k * (CHHW + ov)
    const top = (m: Part, pts: V3[]) => poly(m, pts)
    top(tile, [[3.0, Y(-1), ez], [xd + ov * 0.4, Y(-1), ez], [CHX, NY, CHR], [3.0, NY, CHR]])
    top(tile, [[3.0, Y(1), ez], [3.0, NY, CHR], [CHX, NY, CHR], [xd + ov * 0.4, Y(1), ez]])
    const e1: V3 = [CHEND + ov, NY - 3.35 - ov * 0.41, ez], e2: V3 = [CHEND + ov, NY + 3.35 + ov * 0.41, ez]
    top(slate, [[xd + ov * 0.4, Y(-1), ez], e1, [CHX, NY, CHR]])
    top(slate, [e1, e2, [CHX, NY, CHR]])
    top(slate, [e2, [xd + ov * 0.4, Y(1), ez], [CHX, NY, CHR]])
    // eaves edge and soffit round the chancel
    const eav: XY[] = [[3.0, Y(-1)], [xd + ov * 0.4, Y(-1)], [e1[0], e1[1]], [e2[0], e2[1]], [xd + ov * 0.4, Y(1)], [3.0, Y(1)]]
    for (let i = 0; i + 1 < eav.length; i++) {
      const a = eav[i], b = eav[i + 1], m = i === 0 || i === 4 ? tile : slate
      m.quad([a[0], a[1], ez - th], [b[0], b[1], ez - th], [b[0], b[1], ez], [a[0], a[1], ez])
      const ia = plan[i], ib = plan[i + 1]
      m.quad([ia[0], ia[1], ez - th], [ib[0], ib[1], ez - th], [b[0], b[1], ez - th], [a[0], a[1], ez - th])
    }
    if (D) post(slate, CHX, NY, 0.1, 0.1, CHR - 0.2, CHR + 2.2, 0, 't')
  }

  // ================================================================ CHEVET: ambulatory and five chapels
  {
    // outer wall, from OSM's outline with the buttresses taken out (counter-clockwise from the south-west)
    const ring0: XY[] = [[25.7, -21.3], [31.1, -21.4], [34.3, -24.85], [39.9, -24.1], [41.95, -20.65], [45.75, -20.75], [49.15, -16.75], [48.6, -13.0], [51.6, -10.7], [51.8, -5.5], [48.75, -3.0], [49.5, 0.95], [45.9, 4.95], [42.1, 4.7], [40.15, 7.95], [34.9, 9.0], [31.85, 6.05], [26.2, 5.75]]
    const zo = AIS_O - 0.2
    for (let i = 0; i + 1 < ring0.length; i++) {
      const a = ring0[i], b = ring0[i + 1], f = edgeFace(a, b), cuts: Cut[] = []
      if (f.len > 3.2) cuts.push(...window(f, f.len / 2, Math.min(1.7, f.len / 2 - 0.6), FL + 1.6, zo - 1.3, f.len > 4.5 ? 3 : 2))
      relief(brick, f, rect(0, f.len, 0, zo), 0, cuts)
      frieze(f, 0, f.len, zo - 0.1, 0.7)
    }
    // roof: from the outer eave up to the chancel walls (slate, per the orthophoto)
    const yS = NY - CHHW, yN = NY + CHHW, xd = CHEND - 4.75
    const outer: V3[] = ring0.map(([x, y]: XY): V3 => [x, y, zo])
    const inner: V3[] = [[26.0, yS, AIS_I], [xd, yS, AIS_I], [CHEND, NY - 3.35, AIS_I], [CHEND, NY + 3.35, AIS_I], [xd, yN, AIS_I], [26.2, yN, AIS_I]]
    // eave slightly out from the wall
    const cx = 40.7, cy = NY
    const outerOv: V3[] = outer.map(([x, y, z]: V3): V3 => { const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy); return [x + (dx / l) * 0.3, y + (dy / l) * 0.3, z - 0.15] })
    zip(slate, outerOv, inner)
    for (let i = 0; i + 1 < outer.length; i++) {
      const a = outer[i], b = outer[i + 1], ao = outerOv[i], bo = outerOv[i + 1]
      slate.quad([ao[0], ao[1], ao[2] - 0.25], [bo[0], bo[1], bo[2] - 0.25], [bo[0], bo[1], bo[2]], [ao[0], ao[1], ao[2]])
      slate.quad([a[0], a[1], ao[2] - 0.25], [b[0], b[1], bo[2] - 0.25], [bo[0], bo[1], bo[2] - 0.25], [ao[0], ao[1], ao[2] - 0.25])
    }
    // radiating buttresses (OSM's mapped ones): centre, outward angle, length, width
    const bs: [number, number, number, number, number][] = [[31.24, -22.56, -112.4, 1.96, 1.18], [34.56, -25.62, -105.9, 1.52, 1.07], [40.3, -24.71, -55, 1.44, 1.02], [42.56, -21.51, -55.1, 2.1, 1.16], [46.09, -21.46, -65.5, 1.61, 1.03], [49.93, -17.0, -17.6, 1.61, 1.02], [49.51, -13.33, -19.6, 1.98, 1.21], [52.32, -11.01, -25.7, 1.57, 1.09], [52.47, -4.99, 36, 1.61, 0.99], [49.71, -2.67, 19.1, 2.03, 1.18], [50.27, 1.13, 14.5, 1.63, 0.95], [46.16, 5.62, 69.6, 1.47, 0.99], [42.58, 5.67, 62.2, 2.19, 1.15], [40.59, 8.45, 48.8, 1.33, 1.0], [34.69, 9.74, 105.1, 1.52, 1.02], [31.44, 6.81, 117.9, 1.83, 1.17]]
    for (const [x, y, a, l, w] of bs) buttressAt(x, y, a, l + 0.4, w, zo + 0.6, 6)
  }

  // ================================================================ CLOISTER
  {
    const zg = FL - 1.0 // the garth
    // west wing
    const wE = 14.0, wR = 19.5
    const fw = faceAt(-33.4, 0, W), fe = faceAt(-22.8, 0, E)
    const cw: Cut[] = [], ce: Cut[] = []
    const wy = [10.6, 15.2, 19.8, 24.3, 28.9, 33.5] // street side, from the mapped buttresses
    for (let i = 0; i + 1 < wy.length; i++) {
      const c = (wy[i] + wy[i + 1]) / 2
      cw.push(...window(fw, -c, 0.75, 7.4, 11.6, 2)); cw.push(...window(fw, -c, 0.55, 2.4, 5.4, 1))
    }
    const wi = [AN, 10.26, 14.84, 19.45, 24.06, 28.68, 32.5] // garth side, from the mapped pilasters
    for (let i = 0; i + 1 < wi.length; i++) {
      const c = (wi[i] + wi[i + 1]) / 2, hw = Math.min(1.55, (wi[i + 1] - wi[i]) / 2 - 0.45)
      ce.push(...window(fe, c, 0.75, 8.2, 12.4, 2))
      ce.push(...arcade(fe, c, hw, garth(c), 6.6))
    }
    relief(brick, fw, rect(-35.52, -AN, 0, wE), 0, cw) // north of 35.5 the north wing's gable is the street face
    relief(brick, fe, rect(AN, 32.5, 0, wE), 0, ce)
    for (const y of [10.61, 15.17, 19.75, 24.33, 28.91, 33.47]) buttress(fw, -y, 1.05, 1.0, 9.5)
    for (const y of wi.slice(1, -1)) buttress(fe, y, 0.45, 0.45, 8.5)
    ridgeRoof(tile, 'y', AN - 0.3, 36.1, -28.1, 5.3, wE, wR, 0.3, '1', brick) // its north gable mostly under the north wing's roof
    // north wing: the garth wall runs from (-22.6, 32.5) to (12.9, 29.7), the street wall from (-32.9, 39.6) to (20.0, 35.8)
    const nE = 14.5, nR = 19.5
    const NW = 6.45 // the wing's depth: the mapped street wall lies 6.3-6.6 m off the garth wall
    const ang = Math.atan2(29.7 - 32.5, 12.9 + 22.6), ca = Math.cos(ang), sa = Math.sin(ang)
    // in the wing's own frame: a along the wing, b across it (north +)
    const toXY = (a: number, b: number): XY => [-22.6 + a * ca - b * sa, 32.5 + a * sa + b * ca]
    const fin = faceAt(-22.6, 32.5, ang - Math.PI / 2), fout = faceAt(toXY(0, NW)[0], toXY(0, NW)[1], ang + Math.PI / 2)
    const ci: Cut[] = [], co: Cut[] = []
    const na = [-0.8, 4.8, 10.0, 15.2, 20.4, 25.2, 31.2, 36.0]
    for (let i = 0; i + 1 < na.length; i++) {
      const c = (na[i] + na[i + 1]) / 2
      ci.push(...window(fin, c, 0.8, 8.2, 12.6, 2)); ci.push(...arcade(fin, c, 1.6, garth(32.5 - c * 0.079), 7.0))
    }
    const ns = [-3.85, 1.5, 6.86, 12.1, 17.3, 21.9, 26.6, 31.2, 35.85, 41.6] // the street wall's mapped buttresses
    // East of aS the street wall stands back at NB, under the same roof plane, so the model keeps clear of the
    // neighbours built against it there (the shop way/98996843 and the low annex way/681950248): the map burns the
    // model's plan into a 1.5 m grid and would otherwise count them as covered. The last two buttresses go with it.
    const aS = 32.3, NB = 5.7, ezB = nR - (NB - NW / 2) * ((nR - nE) / (NW / 2))
    const fout2 = faceAt(toXY(0, NB)[0], toXY(0, NB)[1], ang + Math.PI / 2), co2b: Cut[] = []
    for (let i = 0; i + 1 < ns.length; i++) {
      const c = (ns[i] + ns[i + 1]) / 2, g = c < aS ? fout : fout2, cs = c < aS ? co : co2b
      cs.push(...window(g, -c, 0.75, 7.6, 12.0, 2)); cs.push(...window(g, -c, 0.55, 2.0, 5.2, 1))
    }
    relief(brick, fin, rect(-0.2, 35.6, 0, nE), 0, ci)
    relief(brick, fout, rect(-aS, 11.0, 0, nE), 0, co)
    relief(brick, fout2, rect(-43.6, -aS, 0, ezB), 0, co2b)
    for (const c of na.slice(1, -1)) { buttress(fin, c, 1.2, 1.2, nE + 1.2); const g = fin, u = c; if (D) { const t: XY[] = [[u - 0.6, nE + 1.2 - 1.08], [u + 0.6, nE + 1.2 - 1.08], [u, nE + 2.0]]; plane(brick, g, t, 1.2); plane(brick, g, t, -0.3, [], true); rim(brick, g, t, -0.3, 1.2, false, (a: XY, b: XY) => a[1] < nE && b[1] < nE) } }
    for (const a of ns.filter((q: number) => q < aS)) buttress(fout, -a, 1.0, 1.1, 9.5)
    // the north wing's roof, in its own frame
    {
      const a0 = -11.0, a1w = 43.6, hw = NW / 2, c = NW / 2, s = (nR - nE) / hw, ov = 0.3, ez = nE - ov * s, th = 0.25
      const V = (a: number, b: number, z: number): V3 => { const [x, y] = toXY(a, b); return [x, y, z] }
      // the street side's set-back stretch: the same roof plane, stopped on the lower wall at NB
      facing(tile, [V(aS, NB, ezB), V(a1w, NB, ezB), V(a1w, c, nR), V(aS, c, nR)], V((aS + a1w) / 2, NB, ezB + 3))
      facing(brick, [V(aS, NB, 0), V(aS, hw * 2, 0), V(aS, hw * 2, nE), V(aS, NB, ezB)], V(aS + 5, (NB + hw * 2) / 2, nE / 2)) // the step's return wall
      for (const side of [-1, 1]) {
        const a1 = side > 0 ? aS : a1w
        const o = c + side * (hw + ov), w = c + side * hw
        const t: V3[] = [V(a0, o, ez), V(a1, o, ez), V(a1, c, nR), V(a0, c, nR)]
        poly(tile, side < 0 ? t : [...t].reverse())
        const fa: V3[] = [V(a0, o, ez - th), V(a1, o, ez - th), V(a1, o, ez), V(a0, o, ez)]
        poly(tile, side < 0 ? fa : [...fa].reverse())
        const so: V3[] = [V(a0, w, ez - th), V(a1, w, ez - th), V(a1, o, ez - th), V(a0, o, ez - th)]
        poly(tile, side < 0 ? so : [...so].reverse())
        for (const [a, k] of [[a0, -1], [a1, 1]] as [number, number][]) facing(tile, [V(a, w, ez - th), V(a, o, ez - th), V(a, o, ez), V(a, w, nE)], V(a + k * 5, (w + o) / 2, ez))
      }
      const g: V3[] = [V(a0, c - hw, nE), V(a0, c + hw, nE), V(a0, c, nR)]; poly(brick, [...g].reverse())
      // the west gable's wall down to the ground
      const gw: V3[] = [V(a0, c - hw, 0), V(a0, c + hw, 0), V(a0, c + hw, nE), V(a0, c - hw, nE)]; poly(brick, [...gw].reverse())
    }
    // east wing with its cross gables
    const EN = 35.25 // the north end wall, on the mapped line (the shop to the north stays)
    const eE = 15.0, eR = 23.5, ex0 = 12.8, ex1 = 26.2, exc = (ex0 + ex1) / 2, ehw = (ex1 - ex0) / 2
    const feo = faceAt(ex1, 0, E), fei = faceAt(ex0, 0, W)
    const ey = [6.5, 10.49, 15.15, 19.78, 24.42, 29.05, 34.69]
    const co2: Cut[] = [], ci2: Cut[] = []
    for (let i = 0; i + 1 < ey.length; i++) {
      const c = (ey[i] + ey[i + 1]) / 2
      co2.push(...window(feo, c, 0.75, 8.0, 12.8, 2)); co2.push(...window(feo, c, 0.6, FL + 0.4, 6.4, 1))
      if (c > 13) { ci2.push(...window(fei, -c, 0.8, 8.6, 13.0, 2)); if (c < 19 || c > 25.5) ci2.push(...arcade(fei, -c, 1.5, garth(c), 6.6)) }
    }
    relief(brick, feo, rect(5.75, EN, 0, eE), 0, co2)
    relief(brick, fei, rect(-EN, -TRN, 0, eE), 0, ci2)
    for (const y of ey.slice(1)) buttress(feo, y, 0.95, 0.9, 10.5)
    ridgeRoof(tile, 'y', NY + CHHW - 0.3, EN, exc, ehw, eE, eR, 0.3, '1', brick)
    // the wall closing the ambulatory roof's north-west end above the wing
    for (const [x, t] of [[25.9, 16], [25.97, 40]] as [number, number][]) facing(brick, [[x, 5.75, AIS_O + 0.1], [x, NY + CHHW, AIS_I + 0.3], [x, NY + CHHW, eE], [x, 5.75, eE]], [t, 3, 20])
    facing(brick, [[25.9, 5.75, AIS_O + 0.1], [25.97, 5.75, AIS_O + 0.1], [25.97, NY + CHHW, AIS_I + 0.3], [25.9, NY + CHHW, AIS_I + 0.3]], [25.93, 3, 40])
    const fend = faceAt(0, EN, N)
    relief(brick, fend, rect(-ex1, -ex0, 0, eE), 0, [])
    // cross gables over each bay, both sides (orthophoto)
    for (let i = 0; i + 1 < ey.length; i++) {
      const c = (ey[i] + ey[i + 1]) / 2, gw = 1.6, gz = eE + 3.2
      for (const k of [-1, 1]) {
        const xw = k < 0 ? ex0 : ex1, xi = exc + k * (ehw - 4.4)
        // the gable's face, flush with the wall
        const g = faceAt(xw, 0, k < 0 ? W : E), u = k < 0 ? -c : c
        plane(brick, g, [[u - gw, eE - 0.01], [u + gw, eE - 0.01], [u, gz]], 0)
        if (!D) plane(white, g, rect(u - 0.35, u + 0.35, eE + 0.3, gz - 0.9), P)
        else relief(brick, g, [[u - gw, eE - 0.01], [u + gw, eE - 0.01], [u, gz]], 0.0, [{ p: rect(u - 0.35, u + 0.35, eE + 0.3, gz - 0.9), d: -0.25, m: win }])
        // its roof into the main slope
        const s = (gz - eE) / gw
        for (const j of [-1, 1]) {
          const q: V3[] = [[xw, c + j * gw, eE], [xi, c + j * gw, eE], [xi, c, gz], [xw, c, gz]] // flush: no underside to see
          facing(tile, q, [(xw + xi) / 2, c + j * 10, gz + 5])
        }
      }
    }
    // the polygonal stair turret in the garth by the east wing
    {
      const pts: XY[] = [[12.8, 19.4], [12.8, 25.0], [10.4, 24.6], [9.05, 23.1], [9.05, 21.3], [10.3, 19.8]]
      const zt = 12.5
      walls(brick, pts, 0, zt)
      const ctr: V3 = [11.6, 22.2, zt + 4.0]
      cone(tile, pts.map(([x, y]: XY): V3 => [x, y, zt]), ctr)
    }
  }
  /** A cloister arcade bay: a pointed opening into the walk, a recess with a white vault and back wall. */
  function arcade(f: Face, c: number, hw: number, z0: number, zt: number): Cut[] {
    if (!D) return [{ p: lancet(c, hw, z0, zt, 2), d: -1.2, m: slate }] // a bold dark recess
    return [{ p: lancet(c, hw, z0, zt, 5), d: -0.7, in: [{ p: lancet(c, hw - 0.12, z0, zt - 0.2, 5), d: -3.0, m: slate }] }]
  }

  // ================================================================ FLYING BUTTRESSES over the nave aisles
  for (const x of [-33.73, -26.8, -20.03]) for (const k of [-1, 1]) {
    const yo = k < 0 ? AS - 1.95 : AN + 2.0, yi = k < 0 ? NY - NHW : NY + NHW, f = faceAt(x - 0.6, 0, W)
    // pier top over the aisle, then the arch's coped back up to the clerestory
    const z1 = AIS_O + 1.2, z2 = NAVE_E - 2.2
    const sec: XY[] = k < 0 ? [[yo + 0.3, z1 - 0.2], [yi, z2 - 1.6], [yi, z2], [yo + 0.3, z1 + 1.2]] : [[yi, z2 - 1.6], [yo - 0.3, z1 - 0.2], [yo - 0.3, z1 + 1.2], [yi, z2]]
    const x0 = x - 0.55, x1 = x + 0.55, C = sec.reduce((p: XY, q: XY): XY => [p[0] + q[0] / 4, p[1] + q[1] / 4], [0, 0])
    for (let i = 0; i < 4; i++) {
      const a = sec[i], b = sec[(i + 1) % 4], my = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2
      facing(brick, [[x0, a[0], a[1]], [x0, b[0], b[1]], [x1, b[0], b[1]], [x1, a[0], a[1]]], [x, my + (my - C[0]) * 5, mz + (mz - C[1]) * 5])
    }
    facing(brick, sec.map(([y, z]: XY): V3 => [x0, y, z]), [x0 - 10, C[0], C[1]])
    facing(brick, sec.map(([y, z]: XY): V3 => [x1, y, z]), [x1 + 10, C[0], C[1]])
    // the pier rising from the aisle buttress
    post(brick, x, k < 0 ? AS - 0.6 : AN + 0.6, 0.65, 0.7, AIS_O - 1, AIS_O + 1.3, 0, 'tb')
  }

  // ================================================================ TOWER
  tower()
  function tower() {
    const fW = (x: number) => faceAt(x, TY, W)
    // ---- porch (stage A): west face x -51.4 with a splayed portal recess back to x -49.2 (OSM outline), corner buttresses
    {
      const y0 = -14.9, y1 = 0.2, x0 = -51.4, xb = -49.2
      // west face: u runs north to south seen from the west; u = TY - y
      const f = fW(x0), uS = TY - y0, uN = TY - y1 // +7.55, -7.55
      const pw = 2.6, sp = 4.6 // portal recess half width at the back and at the face
      // the portal: a pointed recess stepping in from the face (x0) to the door wall (xb) in orders
      const n = D ? 6 : 3, orders = D ? 4 : 1
      const prof = (hw: number, zs: number, zt: number): XY[] => { const A = arch(0, hw, 0, zs, zt, n); return [[-hw, 0], ...A.slice(3 + n).reverse(), A[2 + n], ...A.slice(2, 2 + n).reverse(), [hw, 0]] }
      const shape = (t: number) => prof(sp + (pw - sp) * t, 7.2 - 1.0 * t, 12.4 - 1.8 * t)
      relief(brick, f, [[uN, 0], ...shape(0), [uS, 0], [uS, ZA], [uN, ZA]], 0, [...niche(f, -6.1, 0.42, 6.0, 15.5), ...niche(f, 6.1, 0.42, 6.0, 15.5)])
      const depth = xb - x0 // the door wall lies this far behind the face (negative d)
      for (let i = 0; i < orders; i++) {
        const t0 = i / orders, t1 = (i + 1) / orders, d0 = -depth * t0, d1 = -depth * t1
        const A = shape(t0), B = D ? shape(t0) : shape(t1)
        for (let j = 0; j + 1 < A.length; j++) {
          const q: V3[] = [at(f, A[j][0], A[j][1], d0), at(f, B[j][0], B[j][1], d1), at(f, B[j + 1][0], B[j + 1][1], d1), at(f, A[j + 1][0], A[j + 1][1], d0)]
          const mid = (A[j][1] + A[j + 1][1]) / 2, tgt = at(f, 0, Math.min(mid, 3), (d0 + d1) / 2)
          facing(i % 2 && D ? white : brick, q, tgt)
        }
        if (D) { const C = shape(t1); plane(brick, f, [...C, ...[...B].reverse()], d1) }
      }
      const back = fW(xb), Pb = shape(1)
      const door = arch(0, 1.75, PORTAL, 6.0, 9.9, n)
      relief(brick, back, Pb, 0, D ? [{ p: door, d: -0.3, m: slate }] : [])
      if (!D) plane(slate, back, door, P)
      // five lancets over the portal, stepped up to the middle one, each under a copper hood (p2)
      for (const [u, z0, zt] of [[0, 15.6, 21.3], [-1.75, 14.8, 19.6], [1.75, 14.8, 19.6], [-3.5, 12.9, 17.0], [3.5, 12.9, 17.0]] as [number, number, number][]) {
        const zh = zt - 0.6
        if (D) {
          relief(brick, f, rect(u - 0.55, u + 0.55, z0, zh), 0.25, [{ p: lancet(u, 0.36, z0 + 0.3, zh - 0.15, 4), d: -0.25, m: win }])
          ext(brick, f, [[0, z0], [0.25, z0], [0.25, zh], [0, zh]], u - 0.55, u + 0.55, [1, 3], '')
          ext(cu, f, [[0, zh], [0.35, zh], [0, zt + 0.4]], u - 0.62, u + 0.62, [], '')
        } else { plane(win, f, lancet(u, 0.38, z0 + 0.3, zh - 0.1, 3), P); ext(cu, f, [[0, zh], [0.35, zh], [0, zt + 0.4]], u - 0.62, u + 0.62, [], '') }
      }
      // side faces of the porch
      for (const [y, a] of [[y0, S], [y1, N]] as [number, number][]) {
        const g = faceAt(-46.9, y, a), s = a === S ? 1 : -1
        relief(brick, g, rect(-4.5, 4.5, 0, ZA), 0, window(g, s * -0.6, 0.85, 6.0, 17.0, 2))
      }
      // copper weathering onto stage B
      const rr = (x0_: number, x1_: number, ya: number, yb: number, z: number): V3[] => [[x0_, ya, z], [x1_, ya, z], [x1_, yb, z], [x0_, yb, z]]
      cu.loft([rr(x0 - 0.15, -33.4, y0 - 0.15, y1 + 0.15, ZA), rr(TX - 6.9, TX + 6.9, TY - 7.3, TY + 7.3, ZA + 1.6)])
      cu.loft([rr(x0 - 0.15, -33.4, y0 - 0.15, y1 + 0.15, ZA - 0.15), rr(x0 - 0.15, -33.4, y0 - 0.15, y1 + 0.15, ZA)])
      cu.loft([rr(x0, -33.4, y0, y1, ZA - 0.15), rr(x0 - 0.15, -33.4, y0 - 0.15, y1 + 0.15, ZA - 0.15)]) // the overhang's underside
      // corner buttresses: west-facing and side-facing, stepped
      // they stand 2.5 m over the porch roof, so their backs are closed
      buttress(f, -6.5, 1.75, 1.0, ZA + 2.5, 9, brick, true)
      buttress(f, 6.4, 2.0, 1.3, ZA + 2.5, 9, brick, true)
      buttress(faceAt(-49.35, y1, N), 0, 2.3, 2.05, ZA + 2.5, 9, brick, true)
      buttress(faceAt(-49.6, y0, S), 0, 2.2, 2.1, ZA + 2.5, 9, brick, true)
    }
    // ---- stages B, C, D: shafts
    const st: [number, number, number, number][] = [[ZA, ZB, 6.9, 7.3], [ZB, ZC, 6.3, 6.7], [ZC, ZD, 5.8, 6.4]]
    st.forEach(([z0, z1, hx, hy]: [number, number, number, number], k: number) => {
      const faces: [Face, number][] = [[faceAt(TX - hx, TY, W), hy], [faceAt(TX + hx, TY, E), hy], [faceAt(TX, TY - hy, S), hx], [faceAt(TX, TY + hy, N), hx]]
      for (const [f, h] of faces) {
        const cuts: Cut[] = []
        const east = f.nx > 0.5, zlow = z0
        if (k === 0) { if (!east) for (const u of [-2.1, 0, 2.1]) cuts.push(...window(f, u, 0.45, 25.1, 33.3, 1)) } // three tall lancets (p2)
        if (k === 1) {
          for (const u of [-2.45, 2.45]) {
            if (D) cuts.push({ p: lancet(u, 1.3, 37.6, 47.6, 5), d: -0.3, in: [{ p: lancet(u, 1.05, 37.8, 47.3, 5), d: -0.7, m: slate }] })
            else plane(slate, f, lancet(u, 1.2, 37.6, 47.5, 3), P)
            if (D) { for (const s of [-1, 1]) plane(win, f, lancet(u + s * 0.48, 0.36, 38.2, 44.0, 3), -0.62); plane(white, f, disc(u, 45.5, 0.55, 8), -0.62); bar(brick, f, [u, 37.8], [u, 44.6], 0.18, -0.7, -0.45, true) }
            else { plane(brick, f, rect(u - 0.1, u + 0.1, 37.6, 44.4), 2 * P); plane(white, f, disc(u, 45.4, 0.5, 6), 2 * P) }
          }
          for (const u of [-h + 0.95, h - 0.95]) { cuts.push(...niche(f, u, 0.52, 37.2, 48.4)); if (D) bar(brick, f, [u, 37.2], [u, 47.6], 0.16, -0.3, -0.06, true) } // paired white blind lancets on the corners (p2)
        }
        if (k === 2) {
          for (const u of [-3.15, 3.15]) { cuts.push(...niche(f, u, 1.1, 53.6, 66.0, 0.3)); if (D) bar(brick, f, [u, 53.6], [u, 64.6], 0.18, -0.3, -0.06, true) } // the outer two of three tall lancets are blind, white (p2)
          if (D) cuts.push({ p: lancet(0, 1.1, 53.6, 66.0, 5), d: -0.3, in: [{ p: lancet(0, 0.86, 53.8, 65.5, 5), d: -0.55, m: win }] })
          else plane(win, f, lancet(0, 1.05, 53.6, 66.0, 3), P)
          if (D) bar(brick, f, [0, 53.8], [0, 63.6], 0.16, -0.85, -0.6, true)
          // the clock gable over this face, the clock in it
          const gable: XY[] = [[-h, ZD], [h, ZD], [0, ZG]]
          if (D) relief(brick, f, gable, 0, [{ p: disc(0, 72.4, 1.55, 16), d: -0.12, m: slate }])
          else { plane(brick, f, gable, 0); plane(slate, f, disc(0, 72.4, 1.5, 10), P) }
          if (D) for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; plane(cu, f, disc(1.2 * Math.cos(a), 72.4 + 1.2 * Math.sin(a), 0.1, 4), -0.06) }
          // dark tracery frieze under the eaves
          plane(slate, f, rect(-h, h, ZD - 1.3, ZD - 0.35), D ? 0.07 : P)
          box(brick, f, -h - 0.15, h + 0.15, ZD - 0.35, ZD, 0, 0.3)
        }
        relief(brick, f, rect(-h, h, zlow, z1), 0, cuts)
        // dark frieze band at the stage's top (B, C)
        if (k < 2) { plane(slate, f, rect(-h, h, z1 - 1.0, z1 - 0.3), D ? 0.07 : P); box(brick, f, -h - 0.1, h + 0.1, z1 - 0.3, z1, 0, k === 1 ? 0.25 : 0.2) }
        // the round-arched gallery at the foot of the top stage
        if (k === 2) {
          if (D) for (let i = 0; i < 9; i++) { const u = -h + 0.9 + (i * (2 * h - 1.8)) / 8; plane(slate, f, arch(u, 0.3, ZC + 0.35, ZC + 1.2, ZC + 1.5, 3), 0.07) }
          else plane(slate, f, rect(-h + 0.6, h - 0.6, ZC + 0.35, ZC + 1.45), P)
        }
      }
      // copper weathering at the setback onto the next stage
      if (k < 2) {
        const [, , hx2, hy2] = st[k + 1]
        const o = ring(TX, TY, 1, 4, Math.PI / 4, z1), rr = (hx_: number, hy_: number, z: number): V3[] => [[TX - hx_, TY - hy_, z], [TX + hx_, TY - hy_, z], [TX + hx_, TY + hy_, z], [TX - hx_, TY + hy_, z]]
        void o
        const bd = k === 1 ? 0.25 : 0.2
        cu.loft([rr(hx + bd, hy + bd, z1), rr(hx2, hy2, z1 + 0.9)])
      }
    })
    // corner buttresses on stages B and C, the pinnacles on top of them
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      for (const [z0, z1, hx, hy, d] of [[ZA + 1.6, ZB, 6.9, 7.3, 0.7], [ZB, ZC - 0.2, 6.3, 6.7, 0.55]] as [number, number, number, number, number][]) {
        const cx = TX + sx * hx, cy = TY + sy * hy, h = 0.7
        post(brick, cx + sx * (d - h), cy + sy * (d - h), h, h, z0, z1, 0, 'b')
        const top: V3 = [cx - sx * (h * 2 - d), cy - sy * (h * 2 - d), z1 + 0.9]
        const b: V3[] = [[cx + sx * d, cy - sy * (2 * h - d), z1], [cx + sx * d, cy + sy * d, z1], [cx - sx * (2 * h - d), cy + sy * d, z1]]
        const t1: V3[] = [b[0], b[1], [top[0] + sx * 0, top[1], z1 + 0.9]]
        void t1
        // a little pyramid cap
        const ringq: V3[] = [[cx - sx * (2 * h - d), cy - sy * (2 * h - d), z1], b[0], b[1], b[2]]
        cone(brick, sx * sy > 0 ? ringq : [...ringq].reverse(), [cx + sx * (d - h), cy + sy * (d - h), z1 + 0.9])
      }
      // octagonal pinnacle with a copper spirelet on the setback's corner
      const cx = TX + sx * 5.55, cy = TY + sy * 5.95, r = 1.05, a0 = Math.PI / 8, k = 1 / Math.cos(a0), R = (q: number, z: number) => ring(cx, cy, q * k, 8, a0, z)
      brick.loft([R(r, ZC - 0.2), R(r, ZC + 4.0)])
      if (D) for (let i = 0; i < 8; i++) { const a = a0 + (i + 0.5) * (Math.PI / 4), g = faceAt(cx + r * Math.cos(a), cy + r * Math.sin(a), a); plane(slate, g, lancet(0, 0.22, ZC + 1.0, ZC + 3.4, 3), 0.07) }
      brick.loft([R(r, ZC + 4.0), R(r + 0.15, ZC + 4.3)]); brick.cap(R(r + 0.15, ZC + 4.3), true)
      cone(cu, R(r + 0.05, ZC + 4.3), [cx, cy, 63.5])
      if (D) post(cu, cx, cy, 0.05, 0.05, 63.4, 64.4, 0, 't')
    }
    // ---- the cross roof of the four gables and the spire
    {
      const hx = 5.8, hy = 6.4, ov = 0.35, th = 0.3
      // the spire's eight faces come down onto the gables' rakes and into the corners between them
      const o = 0.06, base: V3[] = [[TX - hx - o, TY - hy - o, ZD], [TX, TY - hy - o, ZG], [TX + hx + o, TY - hy - o, ZD], [TX + hx + o, TY, ZG], [TX + hx + o, TY + hy + o, ZD], [TX, TY + hy + o, ZG], [TX - hx - o, TY + hy + o, ZD], [TX - hx - o, TY, ZG]]
      cone(cu, base, [TX, TY, ZS])
      void ov; void th
      // copings along the rakes, and a finial on each gable
      for (const [f, h] of [[faceAt(TX - hx, TY, W), hy], [faceAt(TX + hx, TY, E), hy], [faceAt(TX, TY - hy, S), hx], [faceAt(TX, TY + hy, N), hx]] as [Face, number][]) {
        for (const k of [-1, 1]) bar(cu, f, [k * (h + 0.1), ZD - 0.05], [0, ZG + 0.2], 0.4, -0.3, 0.2, true)
        if (D) { const p = at(f, 0, 0, 0.1); post(cu, p[0], p[1], 0.12, 0.12, ZG, ZG + 1.6, 0, 't') }
      }
      // a lid under the spire, in case the gables' backs are seen through the corners
      brick.cap([[TX - hx, TY - hy, ZD - 0.02], [TX + hx, TY - hy, ZD - 0.02], [TX + hx, TY + hy, ZD - 0.02], [TX - hx, TY + hy, ZD - 0.02]], true)
      // ball and cross
      const ball = (z: number, r: number) => { const n = D ? 8 : 6; cu.loft([ring(TX, TY, r * 0.5, n, 0, z - r * 0.85), ring(TX, TY, r, n, 0, z), ring(TX, TY, r * 0.5, n, 0, z + r * 0.85)]); cu.cap(ring(TX, TY, r * 0.5, n, 0, z + r * 0.85), true); cu.cap(ring(TX, TY, r * 0.5, n, 0, z - r * 0.85), false) }
      post(cu, TX, TY, 0.09, 0.09, ZS - 1.2, ZTOP, 0, 't')
      ball(ZS + 0.45, 0.42)
      post(cu, TX, TY, 0.08, 0.55, ZTOP - 0.95, ZTOP - 0.75, 0, 'tb')
      post(cu, TX, TY, 0.55, 0.08, ZTOP - 0.95, ZTOP - 0.75, 0, 'tb')
    }
  }

  return M
}

/** Floodlit at night: the tower, brightest on its walls; roofs barely. */
const flood = (p: V3, n: V3) => {
  if (p[0] > -32.9 || p[0] < -54 || p[1] < -17.2 || p[1] > 2.5) return 0 // the tower's footprint only
  if (n[2] > 0.6) return 0.1
  return p[2] > 70 ? 0.55 : 0.85
}
function save(file: string, m: Mats) {
  const spec: [Part, MaterialSpec][] = [
    [m.brick, { ...finish('brick', 0x925845), floodlight: flood }],
    [m.white, { ...finish('plaster', 0xeee6d8), floodlight: flood }],
    [m.tile, finish('roof-tile', 0xc26a3e)],
    [m.cu, { ...finish('copper-patina', 0x6a9a84), floodlight: flood }],
    [m.slate, finish('slate', 0x6b7077)],
    [m.win, PALETTE.window],
  ]
  const bytes = writeGlb('Schweriner Dom', spec.filter(([p]: [Part, MaterialSpec]) => p.triangles).map(([part, material]: [Part, MaterialSpec]) => ({ part, material })))
  writeFileSync(join(import.meta.dir, '..', 'models', `${file}.glb`), bytes)
  console.log(file, spec.map(([p, s]: [Part, MaterialSpec]) => `${s.name} ${p.triangles}`).join(', '), 'total', spec.reduce((a: number, [p]: [Part, MaterialSpec]) => a + p.triangles, 0), `${(bytes.length / 1000).toFixed(0)} KB`)
}
if (import.meta.main) { save(ID, build(false)); save(`${ID}.detail`, build(true)) }
