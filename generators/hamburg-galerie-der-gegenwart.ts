/**
 * Galerie der Gegenwart, Glockengießerwall 2, Hamburg-Altstadt: the
 * Hamburger Kunsthalle's house for contemporary art by Oswald Mathias
 * Ungers, opened 1997. A pale stone-clad cube on a broad plinth of red-brown
 * granite whose sides fall in slopes to the streets, with skylights, stairs
 * and garage bays cut into them; the plinth runs south-east to the
 * Kunsthalle's west front, and on it, before that front, stands a raised
 * square, level with the Kunsthalle's entrance. The cube and the Kunsthalle
 * are joined only underground, so the Kunsthalle is its own model
 * (hamburg-kunsthalle). Original procedural geometry, CC0-1.0.
 *
 * bun generators/hamburg-galerie-der-gegenwart.ts
 * Writes models/hamburg-galerie-der-gegenwart.glb (Low) and
 * models/hamburg-galerie-der-gegenwart.detail.glb (High).
 *
 * Model frame: x, y, z metres, z up, turned to the catalog bearing 43.0 (the
 * cube's OSM edges run at 43.0 / 133.0 deg), so +y points north-east, toward
 * the railway, and +x south-east, toward the Kunsthalle. Origin = the area
 * centroid of the plinth's OSM outline way/808529079: 10.002155 E,
 * 53.555740 N (the assignment's point, 10.00192 53.55587, is the cube's
 * north-west half; the cube's own centre is at x -21, y 0 here).
 *
 * Identity. The assignment's way/142944327 is the cube only (building:part,
 * 25 m, min_height 4). The building is way/808529079 (building=civic) with
 * the parts 142944327 (the cube), 808529080, -081, -082 (the plinth's slopes,
 * skillions of 4 m), 808529083 (the plateau, 4 m), 808861422 to -425 (the
 * cube's glass roofs) and 808861426 (its central glass lantern).
 *
 * What makes it the Galerie der Gegenwart, and how each is drawn
 * 1. The plain pale cube, a near-perfect square of 36.7 by 37.1 m, cut by a
 *    single vertical strip of windows over its door, with two rows of nine
 *    gridded windows along its foot and a thin dark cornice.
 * 2. The granite plinth, its sides battered at about 40 deg: pairs of
 *    skylights, stairs running down diagonally between two offset planes, the
 *    two garage openings and louvres on the north-west, a row of grilles on
 *    the south-west, narrow door bays. Railings along its edge.
 * 3. The raised square toward the Kunsthalle: one level sheet of granite, 37 m
 *    square, 1.4 m over the walk round it, a low truncated pyramid. On each of
 *    its four sides a ramp climbs between two battered faces from one corner
 *    to the next, turning round the square like a pinwheel, and three steps,
 *    a landing on the ramp and three more steps lead up in the middle.
 * 4. From above: the cube's ring of glass roofs round a grey terrace and the
 *    gridded glass lantern in the middle; the long red café awning.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the outline and parts above
 *   (the cube's plan, the plinth's edges, the roofs). The parts' heights are
 *   tagged "height estimated" (cube 25, lantern 29): not used as
 *   measurements.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm, "DOP Zeitreihe belaubt"),
 *   Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung
 *   2.0 (dl-de/by-2-0), https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt:
 *   the roof's glass ring, terrace and lantern, the raised square with its
 *   ramps, battered faces and steps, every skylight, stair and bay in the slopes, the café awning on
 *   the south-west walk, the granite's and roof's colours. LoD2-DE
 *   (api.hamburg.de, same licence): the building 31.3 m high, from 3.8 m to
 *   34.8 m DHHN2016, street to roof structures.
 * - OSM's steps and footways: three and three steps up to the square on each
 *   side (ways 75459594, 75459558, 240523830, 75459570, 240523832, 75459590,
 *   240523831), the ramps (75459568, -604, -609, -610); 28, 28, 39 and 43 steps
 *   from the streets to the walk.
 * - DGM1 Hamburg (LGV, same licence): the ground at the Kunsthalle's front
 *   10.8-11.1 m DHHN2016, the streets 3.0-6.2 m.
 * - Published (https://de.wikipedia.org/wiki/Galerie_der_Gegenwart): O. M.
 *   Ungers, built 1993-1997, opened 1997.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Galerie der Gegenwart Hamburg msu 2022 9652" and "9663", Matthias Süßen, CC BY-SA 4.0 (south-east face, frontal from the square)
 *     https://commons.wikimedia.org/wiki/File:Galerie_der_Gegenwart_Hamburg_msu_2022_9652_.jpg
 *     https://commons.wikimedia.org/wiki/File:Galerie_der_Gegenwart_Hamburg_msu_2022_9663_.jpg
 *   "Galerie der Gegenwart msu 2022 9717", "9719", "9740", Matthias Süßen, CC BY-SA 4.0 (the six steps up to the square; the faces)
 *     https://commons.wikimedia.org/wiki/File:Galerie_der_Gegenwart_msu_2022_9717_.jpg
 *   "Hamburg Galerie der Gegenwart 01", KMJ, CC BY-SA 3.0 (plinth slope, skylights, stairs)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Galerie_der_Gegenwart_01_KMJ.jpg
 *   "Hh-galeriegw", Staro1, CC BY-SA 3.0 (south-west face and plinth from the Glockengießerwall)
 *     https://commons.wikimedia.org/wiki/File:Hh-galeriegw.jpg
 *   "Galerie der Gegenwart der Hamburger Kunsthalle in Hamburg-Altstadt", Claus-Joachim Dickow, CC BY-SA 3.0 (west corner, plinth slopes)
 *     https://commons.wikimedia.org/wiki/File:Galerie_der_Gegenwart_der_Hamburger_Kunsthalle_in_Hamburg-Altstadt.jpg
 *   "Altstadt, Hamburg, Germany - panoramio (37)", hh oldman, CC BY 3.0 (north-west face, railings)
 *     https://commons.wikimedia.org/wiki/File:Altstadt,_Hamburg,_Germany_-_panoramio_(37).jpg
 *   "Hamburg 2023 043", Sebastian Wallroth, CC BY 4.0 (plinth slope on the south-west)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_2023_043.jpg
 *   "Hamburg 2023 034", "035" and "042", Sebastian Wallroth, CC BY 4.0 (the square from the cube: its steps, battered faces, ramps, level with the Kunsthalle's entrance)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_2023_042.jpg
 *   "Hamburg Kunsthalle 463-h", Pedelecs, CC BY-SA 3.0 (the square's top, dry, and its south-west steps)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Kunsthalle_463-h.jpg
 *   "Klotz - panoramio", hh oldman, CC BY 3.0 (the north-east walk and railings)
 *     https://commons.wikimedia.org/wiki/File:Klotz_-_panoramio.jpg
 *
 * Measured / published / estimated
 * - Plan: OSM, the cube's corners squared.
 * - Heights. The cube 19.1 m over the walk: 18.3 m of it show in the frontal
 *   "msu 2022 9652" (scaled by the cube's OSM width), taken over the raised
 *   square, which hides the foot; "Dickow" and "2023 043", from the street,
 *   show the lower windows 1.65-1.7 times as tall as the upper ones, so 0.8 m
 *   more. The window rows 0.35-4.0 and 4.7-6.9, the strip's windows 4.8-8.7,
 *   9.7-13.6, 14.7-17.6; the cornice 0.4 m.
 *   The lantern's gable 1.1 m over the cornice (its shadow on the
 *   orthophoto). LoD2's top, 34.8 m, is some 3 m more than this gives and
 *   isn't explained by the photos (a doubt).
 * - The walk stands at 10.9 m DHHN2016: DGM1 at the Kunsthalle, and the
 *   streets' heights plus the steps counted in OSM agree to 0.2 m. The square
 *   1.4 m over it: six risers; its top is just under eye height in "2023 034"
 *   and "042", its 1.5 m wide faces slope at about 45 deg, and the
 *   Kunsthalle's entrance is 1.5 m over its side walks.
 * - Window strips: centred on the south-east ("msu 9652") and north-west
 *   ("Hamburg 2023 043", "Dickow") faces, each over a door; the south-west
 *   face has none, only a door; the north-east face is in no clear photo and
 *   is drawn with the strip centred (a doubt).
 * - Simplified: the stairs run without their landings; the square's steps
 *   have 0.25 m treads.
 * - Moved: the garage openings, door bays, skylights, louvres and grilles sit
 *   0.3-1.7 m higher on the slopes than on the orthophoto, some of them
 *   shorter, and the stairs' rails end early, so that the drawn ground does
 *   not cut them.
 * - Inferred: what closes the bays (dark doors); the bay in the north-east
 *   side, seen only in shadow on the orthophoto.
 * - Colours from the overcast photos, pulled to the palette's lightness:
 *   cladding #e2d9c8 (sampled #ddd3c2 in "msu 9652"), granite #9b817a
 *   (dry: #aaa3a1 in "463-h", #b7afaa on the orthophoto; damp: #7e665d in
 *   "2023 034"), trim and terrace #7d8084, awnings #c8503c.
 * - Left out: the cladding's square panel joints (too fine for the detail
 *   model's step), the public stairs of 28 steps up from the Glockengießerwall
 *   at the Kunsthalle's corner (street paving outside this building), the
 *   "I DON'T BELIEVE IN DINOSAURS" lettering on the roof's edge, the lamp
 *   masts.
 *
 * Ground. y = 0 falls at 5.4 m above sea level on the map, so the walk (5.8)
 * is drawn at 11.2 m and the square (7.2) at 12.6 m, 0.25 m over their real
 * heights, which keeps them clear of the drawn ground (the Kunsthalle's
 * entrance floor is drawn at 11.9 m). The drawn ground is wrong here: it rises
 * evenly from 5.5 m at the west corner to 12.2 m at the Kunsthalle, up to 4.8 m
 * over the real streets. So the plinth shows 3 to 5.5 m of its real 5 to 8 m
 * on the streets, and on the south-east the ground covers the walk and all
 * but the top of the steps and laps against the square's edge. The slopes run
 * down to y = 0. The model must ground as a flat one: check that Low and High
 * both do, and at the same height.
 *
 * Night: the windows glow; the roof glass and skylights stay dark.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Geometry helpers ======================================================
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const area = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const orient = (r: XY[], ccw: boolean) => ((area(r) > 0) === ccw ? r : [...r].reverse())
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < 0 && d3 * d4 < 0
}
/** Ear clipping, holes joined by bridge edges (outer counter-clockwise, holes clockwise). */
function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const all = [ring, ...holes]
  for (const h0 of holes) {
    const h = orient(h0, false)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j]
      const d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of all.concat([h])) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if (segX(a, b, c, e)) ok = false
      }
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best
    const hr = [...h.slice(i), ...h.slice(0, i), h[i]]
    ring = [...ring.slice(0, j + 1), ...hr, ring[j], ...ring.slice(j + 1)]
  }
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 20000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if (p === a || p === b || p === c) continue
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) tris.push(idx.map((i) => ring[i]))
  return tris
}
/** Each edge of a ring moved out by o (out = right of the direction of travel) and mitred. */
function offset(ring: XY[], o: number): XY[] {
  const n = ring.length
  const offs = ring.map((a, i) => {
    const b = ring[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nn: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
    return [[a[0] + nn[0] * o, a[1] + nn[1] * o], [b[0] + nn[0] * o, b[1] + nn[1] * o]] as [XY, XY]
  })
  return offs.map((e, i) => {
    const f = offs[(i + n - 1) % n]
    const [p1, p2] = f, [p3, p4] = e
    const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
    if (Math.abs(d) < 1e-9) return p3
    const tt = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
    return [p1[0] + tt * (p2[0] - p1[0]), p1[1] + tt * (p2[1] - p1[1])] as XY
  })
}
/** A convex polygon, wound to face `out`. */
function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-7) part.tri(a, b, c)
  }
}
/** A flat cap over any simple ring with holes. */
function cap(part: Part, outer: XY[], holes: XY[][], z: number, up = true) {
  for (const t of triangulate(outer, holes)) poly(part, t.map(([x, y]): V3 => [x, y, z]), [0, 0, up ? 1 : -1])
}
/** Walls along a ring (counter-clockwise) from z0 to z1, facing out. */
function walls(part: Part, ring: XY[], z0: number, z1: number, skip: (i: number) => boolean = () => false) {
  ring.forEach((a, i) => {
    if (skip(i)) return
    const b = ring[(i + 1) % ring.length]
    poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  })
}
/** A closed prism over a ring (any winding): walls, top and, optionally, bottom. */
function prism(part: Part, ring0: XY[], z0: number, z1: number, top: Part | null = part, bottom = false) {
  const ring = orient(ring0, true)
  walls(part, ring, z0, z1)
  if (top) cap(top, ring, [], z1, true)
  if (bottom) cap(part, ring, [], z0, false)
}
/** A band round a ring: from offset o0 to o1 (out of the wall), z0 to z1; front, top and underside. */
function band(part: Part, ring: XY[], o0: number, o1: number, z0: number, z1: number, opts: { top?: Part | null; bottom?: boolean } = {}) {
  const Ao = offset(ring, o0), Bo = offset(ring, o1), n = ring.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = ring[i], b = ring[j]
    const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
    poly(part, [[Bo[i][0], Bo[i][1], z0], [Bo[j][0], Bo[j][1], z0], [Bo[j][0], Bo[j][1], z1], [Bo[i][0], Bo[i][1], z1]], out)
    const tp = opts.top === undefined ? part : opts.top
    if (tp) poly(tp, [[Ao[i][0], Ao[i][1], z1], [Ao[j][0], Ao[j][1], z1], [Bo[j][0], Bo[j][1], z1], [Bo[i][0], Bo[i][1], z1]], [0, 0, 1])
    if (opts.bottom !== false) poly(part, [[Ao[i][0], Ao[i][1], z0], [Ao[j][0], Ao[j][1], z0], [Bo[j][0], Bo[j][1], z0], [Bo[i][0], Bo[i][1], z0]], [0, 0, -1])
  }
}
/** A rectangle as a ring, from a frame function. */
const rectIn = (F: (p: number, q: number) => XY, p0: number, p1: number, q0: number, q1: number): XY[] => [F(p0, q0), F(p1, q0), F(p1, q1), F(p0, q1)]
const M = (x: number, y: number): XY => [x, y]
/** A hipped roof over a rectangle (ring of 4, counter-clockwise), the ridge along its longer sides. */
function hip(part: Part, r: XY[], z0: number, rise: number) {
  const [p0, p1, p2, p3] = orient(r, true)
  const l01 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), l12 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1])
  const c: XY = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2]
  // half the excess of the long side over the short one, along the long side
  const longAx: XY = l01 >= l12 ? [(p1[0] - p0[0]) / l01, (p1[1] - p0[1]) / l01] : [(p2[0] - p1[0]) / l12, (p2[1] - p1[1]) / l12]
  const half = Math.abs(l01 - l12) / 2
  const r0: V3 = [c[0] - longAx[0] * half, c[1] - longAx[1] * half, z0 + rise], r1: V3 = [c[0] + longAx[0] * half, c[1] + longAx[1] * half, z0 + rise]
  const P = [p0, p1, p2, p3].map(([x, y]): V3 => [x, y, z0])
  const near = (q: V3) => (Math.hypot(q[0] - r0[0], q[1] - r0[1]) < Math.hypot(q[0] - r1[0], q[1] - r1[1]) ? r0 : r1)
  for (let i = 0; i < 4; i++) {
    const a = P[i], b = P[(i + 1) % 4], ra = near(a), rb = near(b)
    const mid: V3 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0.01]
    const out: V3 = [mid[0], mid[1], Math.hypot(mid[0], mid[1])]
    if (ra === rb) poly(part, [a, b, ra], out)
    else poly(part, [a, b, rb, ra], out)
  }
}
/** A gabled roof over a rectangle, the ridge along p0->p1 (the first edge). Gable ends in `end`. */
function gable(part: Part, end: Part, r: XY[], z0: number, rise: number) {
  const [p0, p1, p2, p3] = r
  const m0: XY = [(p0[0] + p3[0]) / 2, (p0[1] + p3[1]) / 2], m1: XY = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2]
  const R0: V3 = [m0[0], m0[1], z0 + rise], R1: V3 = [m1[0], m1[1], z0 + rise]
  const Z = (p: XY): V3 => [p[0], p[1], z0]
  const c: XY = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2]
  const side = (a: XY, b: XY) => { const m: XY = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1]]; return [m[0], m[1], Math.hypot(m[0], m[1])] as V3 }
  poly(part, [Z(p0), Z(p1), R1, R0], side(p0, p1))
  poly(part, [Z(p2), Z(p3), R0, R1], side(p2, p3))
  poly(end, [Z(p1), Z(p2), R1], [m1[0] - c[0], m1[1] - c[1], 0])
  poly(end, [Z(p3), Z(p0), R0], [m0[0] - c[0], m0[1] - c[1], 0])
}
/** A vertical cylinder (or cone frustum) of n sides; optional top and bottom caps. */
function cyl(part: Part, c: XY, r0: number, r1: number, z0: number, z1: number, n: number, topCap: Part | null = part, ph = 0, bottom = false) {
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos(ph + (2 * Math.PI * i) / n), c[1] + r * Math.sin(ph + (2 * Math.PI * i) / n), z])
  part.loft([ring(r0, z0), ring(r1, z1)])
  if (topCap && r1 > 1e-6) poly(topCap, ring(r1, z1), [0, 0, 1])
  if (bottom && r0 > 1e-6) poly(part, ring(r0, z0), [0, 0, -1])
}
/** A flat ring (annulus) between radii r0 < r1, facing up or down. */
function annulus(part: Part, c: XY, r0: number, r1: number, z: number, n: number, up = true, ph = 0) {
  for (let i = 0; i < n; i++) {
    const t0 = ph + (2 * Math.PI * i) / n, t1 = ph + (2 * Math.PI * (i + 1)) / n
    const P = (r: number, t: number): V3 => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z]
    poly(part, [P(r0, t0), P(r1, t0), P(r1, t1), P(r0, t1)], [0, 0, up ? 1 : -1])
  }
}
/** A ring moulding round a drum of radius rIn: its outer face, top and underside. */
function ringBand(part: Part, c: XY, rIn: number, rOut: number, z0: number, z1: number, n: number, top = true) {
  cyl(part, c, rOut, rOut, z0, z1, n, null)
  if (top) annulus(part, c, rIn, rOut, z1, n, true)
  annulus(part, c, rIn, rOut, z0, n, false)
}

// ===== Faces =================================================================
/** A wall face from a to b (counter-clockwise ring order); s runs along it, d out of it. */
function face(a: XY, b: XY, ARC: number) {
  const Lf = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / Lf, (b[1] - a[1]) / Lf], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  const N: V3 = [o[0], o[1], 0]
  const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.06) =>
    poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
  const arch = (s: number, w: number, h0: number, spring: number, d: number, n = ARC): V3[] => {
    const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
    for (let i = 0; i <= n; i++) pts.push(P(s + (w / 2) * Math.cos((Math.PI * i) / n), spring + (w / 2) * Math.sin((Math.PI * i) / n), d))
    return pts
  }
  const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.06, n?: number) => poly(part, arch(s, w, h0, spring, d, n), N)
  /** An archivolt round a round head, R wide, d proud, with its outer edge. */
  const archBand = (part: Part, s: number, w: number, spring: number, R: number, d: number, n = ARC) => {
    const o2 = arch(s, w + 2 * R, spring, spring, d, n).slice(2), i2 = arch(s, w, spring, spring, d, n).slice(2)
    for (let k = 0; k < o2.length - 1; k++) poly(part, [o2[k], o2[k + 1], i2[k + 1], i2[k]], N)
    for (let k = 0; k < o2.length - 1; k++) {
      const q0 = o2[k], q1 = o2[k + 1]
      const back0: V3 = [q0[0] - N[0] * d, q0[1] - N[1] * d, q0[2]], back1: V3 = [q1[0] - N[0] * d, q1[1] - N[1] * d, q1[2]]
      const c0 = P(s, spring, 0)
      const mid: V3 = [(q0[0] + q1[0]) / 2 - c0[0], (q0[1] + q1[1]) / 2 - c0[1], (q0[2] + q1[2]) / 2 - spring]
      poly(part, [back0, back1, q1, q0], mid)
    }
  }
  /** A box proud of the face: front, ends, top and underside. */
  const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, top: Part | null = part, bottom = true, d0 = 0) => {
    const [p, q] = [s - w / 2, s + w / 2]
    poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
    poly(part, [P(p, h0, d0), P(p, h0, d), P(p, h1, d), P(p, h1, d0)], [-t[0], -t[1], 0])
    poly(part, [P(q, h0, d0), P(q, h0, d), P(q, h1, d), P(q, h1, d0)], [t[0], t[1], 0])
    if (top) poly(top, [P(p, h1, d0), P(q, h1, d0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
    if (bottom) poly(part, [P(p, h0, d0), P(q, h0, d0), P(q, h0, d), P(p, h0, d)], [0, 0, -1])
  }
  /** A triangular pediment proud of the face, on a base at h0. */
  const pediment = (part: Part, s: number, w: number, h0: number, rise: number, d: number) => {
    const tri: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s, h0 + rise, d)]
    poly(part, tri, N)
    const T: V3[] = [P(s - w / 2, h0, 0), P(s, h0 + rise, 0), P(s + w / 2, h0, 0)]
    poly(part, [T[0], T[1], tri[2], tri[0]], [-t[0] * rise, -t[1] * rise, w / 2])
    poly(part, [T[1], T[2], tri[1], tri[2]], [t[0] * rise, t[1] * rise, w / 2])
  }
  return { a, b, L: Lf, t, o, P, N, quad, arch, arched, archBand, block, pediment }
}

// ===== The model =============================================================
const PZ = 5.8 // the deck (the walk round the cube and the square) over y = 0
const SQ = 1.4 // the square over the deck: six risers
const CT = PZ + 19.1 // the cube's top
const RG = CT - 1.0 // the roof's glass ring at the parapet
const CX0 = -39.4, CX1 = -2.7, CY0 = -18.8, CY1 = 18.3 // the cube
const IN: XY[] = [[-30.7, -10.1], [-11.0, -10.1], [-11.0, 9.7], [-30.7, 9.7]] // the glass ring's inner edge
const LN: XY[] = [[-26.2, -5.2], [-15.9, -5.2], [-15.9, 5.1], [-26.2, 5.1]] // the lantern

function build(detail: boolean) {
  const clad = new Part(), gran = new Part(), win = new Part(), glass = new Part(), metal = new Part(), awn = new Part()
  const F = (a: XY, b: XY) => face(a, b, 6)

  // ---------------------------------------------------------------------------
  // THE PLINTH: a level deck, battered sides as true planes running down to
  // y = 0, stairs cut diagonally between an upper and a lower plane, and the
  // square sunk into the south-east half.
  type Plane = (x: number, y: number) => number
  const plane = (p: V3, q: V3, r: V3): Plane => {
    const u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [r[0] - p[0], r[1] - p[1], r[2] - p[2]]
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    return (x, y) => p[2] - (n[0] * (x - p[0]) + n[1] * (y - p[1])) / n[2]
  }
  const on = (part: Part, pl: Plane, ring: XY[], d = 0) => {
    const g: V3 = [pl(0, 0) - pl(1, 0), pl(0, 0) - pl(0, 1), 1], l = Math.hypot(...g)
    for (const t of triangulate(ring)) poly(part, t.map(([x, y]): V3 => [x + (g[0] / l) * d, y + (g[1] / l) * d, pl(x, y) + (g[2] / l) * d]), g)
  }
  /** A bay cut into a side's foot: its vertical back at the top edge, its cheeks; q = along the side, e = out of it. */
  type Side = { pl: Plane; at: (q: number, e: number) => XY; foot: number; out: V3 }
  const bay = (sd: Side, q0: number, q1: number, e0: number, back: Part) => {
    const A = sd.at(q0, e0), B = sd.at(q1, e0), zt = sd.pl(...A)
    poly(back, [[...A, 0], [...B, 0], [...B, zt], [...A, zt]] as V3[], sd.out)
    for (const [q, o] of [[q0, q1], [q1, q0]]) {
      const C = sd.at(q, e0), D = sd.at(q, sd.foot), E = sd.at(o, e0)
      poly(gran, [[...C, 0], [...D, 0], [...C, sd.pl(...C)]] as V3[], [E[0] - C[0], E[1] - C[1], 0])
    }
  }
  const pane = (part: Part, sd: Side, q: number, w: number, e0: number, e1: number) =>
    on(part, sd.pl, orient([sd.at(q - w / 2, e0), sd.at(q + w / 2, e0), sd.at(q + w / 2, e1), sd.at(q - w / 2, e1)], true), 0.08)
  /** The foot edge of a side from q0 to q1 with bays [a, b, e] cut out of it. */
  const footLine = (sd: Side, bays: [number, number, number][]): XY[] =>
    bays.flatMap(([p, q, e]) => [sd.at(p, sd.foot), sd.at(p, e), sd.at(q, e), sd.at(q, sd.foot)])
  /** Rail: a top bar (and knee bar and posts in the detail model) from a to b, both on the ground. */
  const rail = (a: V3, b: V3) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 0.5) return
    const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (k: number, d: number, h: number): V3 => [a[0] + (b[0] - a[0]) * k + o[0] * d, a[1] + (b[1] - a[1]) * k + o[1] * d, a[2] + (b[2] - a[2]) * k + h]
    const bar = (h0: number, h1: number, w: number) => {
      poly(metal, [P(0, -w, h1), P(1, -w, h1), P(1, w, h1), P(0, w, h1)], [0, 0, 1])
      poly(metal, [P(0, -w, h0), P(1, -w, h0), P(1, w, h0), P(0, w, h0)], [0, 0, -1])
      for (const e of [-1, 1]) poly(metal, [P(0, e * w, h0), P(1, e * w, h0), P(1, e * w, h1), P(0, e * w, h1)], [o[0] * e, o[1] * e, 0])
      for (const e of [0, 1]) poly(metal, [P(e, -w, h0), P(e, w, h0), P(e, w, h1), P(e, -w, h1)], [t[0] * (2 * e - 1), t[1] * (2 * e - 1), 0])
    }
    bar(0.98, 1.06, 0.04)
    const n = detail ? Math.max(1, Math.round(L / 2)) : Math.max(1, Math.round(L / 6))
    if (detail) bar(0.5, 0.55, 0.03)
    for (let k = 0; k <= n; k++) {
      const c = P(k / n, 0, 0), kx = Math.min(L - 0.05, Math.max(0.05, (L * k) / n)) / L, m = P(kx, 0, 0)
      prism(metal, [[m[0] - 0.04, m[1] - 0.04], [m[0] + 0.04, m[1] - 0.04], [m[0] + 0.04, m[1] + 0.04], [m[0] - 0.04, m[1] + 0.04]], c[2] - 0.1, c[2] + 0.98, null)
    }
  }
  /** Stairs down between two planes: q0 (top) to q1 along the side, i/o = inner and outer edge at each end. */
  const stairs = (sd: Side, lower: Plane, q0: number, q1: number, i0: number, i1: number, o0: number, o1: number, end: number) => {
    const n = detail ? 30 : 8, at = (k: number) => k / n
    const I = (k: number) => sd.at(q0 + (q1 - q0) * k, i0 + (i1 - i0) * k), O = (k: number) => sd.at(q0 + (q1 - q0) * k, o0 + (o1 - o0) * k)
    const zi = (k: number) => sd.pl(...I(k))
    const dn = sd.at(q0 + (q1 - q0), 0), up = sd.at(q0, 0), dir: V3 = [dn[0] - up[0], dn[1] - up[1], 0]
    for (let k = 0; k < n; k++) {
      const z = zi(at(k + 1)), zb = k + 1 < n ? zi(at(k + 2)) : 0
      const a = I(at(k)), b = I(at(k + 1)), c = O(at(k + 1)), d = O(at(k))
      poly(gran, [[...a, z], [...b, z], [...c, z], [...d, z]] as V3[], [0, 0, 1])
      poly(gran, [[...b, zb], [...c, zb], [...c, z], [...b, z]] as V3[], dir)
      if (k === 0) poly(gran, [[...a, z], [...d, z], [...d, PZ], [...a, PZ]] as V3[], dir)
    }
    // the cheeks: the upper plane's cut edge, and the lower block's
    for (const [E, pl, s] of [[I, sd.pl, 1], [O, lower, -1]] as [(k: number) => XY, Plane, number][]) {
      const a = E(0), b = E(1)
      poly(gran, [[...a, pl(...a) - 1.2], [...b, 0], [...b, pl(...b)], [...a, pl(...a)]] as V3[], [sd.out[0] * s, sd.out[1] * s, 0])
    }
    const a = O(0), b = O(end) // the rail stops where the drawn ground meets the stairs
    if (detail) rail([...a, lower(...a)], [...b, lower(...b)])
  }
  const [W0, E0, EY, BX, BY, B1] = [-42.7, 45, 21.4, 2, 24, -3] // deck edges; the middle block's half-width; the wider part's edge and start
  const RUN = 6.9, RW = 6.3, OUT = 1.8
  // THE RAISED SQUARE, a low truncated pyramid. Each side is drawn in its own frame: s along it from the
  // corner where its ramp starts, d out from the edge of the square's top. Two battered faces of 1.5 m,
  // the ramp between them, and in the middle, at half height, a landing with three steps below and above.
  const X0 = 4.4, X1 = 41.3, Y0 = -18.9, Y1 = 18, LS = X1 - X0
  const RA = 3, RB = 12.9, RC = 24.1, RD = 34 // the ramp's start, the landing, the ramp's end
  const sides: ((s: number, d: number) => XY)[] = [
    (s, d) => [X0 + s, Y1 + d], // north-east
    (s, d) => [X1 + d, Y1 - s], // south-east, toward the Kunsthalle
    (s, d) => [X1 - s, Y0 - d], // south-west
    (s, d) => [X0 - d, Y0 + s], // north-west, toward the cube
  ]
  {
    const T = PZ + SQ, MID = PZ + SQ / 2, t = SQ / 6
    for (const at of sides) {
      const o = at(0, 1), c = at(0, 0), a = at(1, 0), out: V3 = [o[0] - c[0], o[1] - c[1], 0], al: V3 = [a[0] - c[0], a[1] - c[1], 0], back: V3 = [-al[0], -al[1], 0]
      const V = (s: number, d: number, h: number): V3 => [...at(s, d), h]
      const slope: V3 = [out[0], out[1], 1], up: V3 = [0, 0, 1]
      // the upper face, either side of its steps, and the lower one
      poly(gran, [V(-1.5, 0, T), V(RB, 0, T), V(RB, 0.75, MID), V(RA, 1.5, PZ), V(-3, 1.5, PZ)], slope)
      poly(gran, [V(RC, 0, T), V(RD, 0, T), V(RC, 0.75, MID)], slope)
      poly(gran, [V(RA, 3, PZ), V(RB, 3, PZ), V(RB, 2.25, MID)], slope)
      poly(gran, [V(RC, 2.25, MID), V(RD, 1.5, T), V(LS, 1.5, T), V(LS + 1.5, 3, PZ), V(RC, 3, PZ)], slope)
      // the ramp up to the landing, the landing, and on up to the top
      poly(gran, [V(RA, 1.5, PZ), V(RB, 0.75, MID), V(RB, 2.25, MID), V(RA, 3, PZ)], up)
      poly(gran, [V(RB, 0.5, MID), V(RC, 0.5, MID), V(RC, 2.25, MID), V(RB, 2.25, MID)], up)
      poly(gran, [V(RC, 0.75, MID), V(RD, 0, T), V(RD, 1.5, T), V(RC, 2.25, MID)], up)
      for (const [d0, z0] of [[2.75, PZ], [0.5, MID]]) for (let k = 0; k < 3; k++) {
        const d = d0 - 0.25 * k, z = z0 + t * k
        poly(gran, [V(RB, d, z), V(RC, d, z), V(RC, d, z + t), V(RB, d, z + t)], out)
        if (k < 2) poly(gran, [V(RB, d, z + t), V(RC, d, z + t), V(RC, d - 0.25, z + t), V(RB, d - 0.25, z + t)], up)
        // the cheeks: what the battered face stands over each step
        for (const [s, n] of [[RB, al], [RC, back]] as [number, V3][]) poly(gran, [V(s, d + 0.25, z), V(s, d, z), V(s, d, z + t)], n)
      }
    }
    cap(gran, sides.flatMap((at) => [at(RD, 0), at(RD, 1.5), at(LS, 1.5)]), [], T)
  }
  const moundFoot: XY[] = sides.flatMap((at) => [at(RA, 1.5), at(RA, 3), at(RB, 3), at(RB, 2.75), at(RC, 2.75), at(RC, 3), at(LS + 1.5, 3)])
  // the deck
  cap(gran, [[W0, -EY], [B1, -EY], [B1, -BY], [E0, -BY], [E0, BY], [B1, BY], [B1, EY], [W0, EY], [W0, BX], [W0 - OUT, BX], [W0 - OUT, -BX], [W0, -BX]], [moundFoot], PZ)
  // south-west and north-east sides (m = -1, 1): the upper plane to the stairs, the lower block beyond
  for (const m of [-1, 1]) {
    const hi: Side = { pl: plane([W0, m * EY, PZ], [B1, m * EY, PZ], [W0, m * (EY + RUN), 0]), at: (q, e) => [q, m * (EY + e)], foot: RUN, out: [0, m, 0] }
    const lo: Side = { pl: plane([B1, m * BY, PZ], [E0, m * BY, PZ], [B1, m * (BY + RUN), 0]), at: (q, e) => [q, m * (BY + e)], foot: RUN, out: [0, m, 0] }
    const S0 = -15.2, si = 6.2, so = 8.4 // the stairs' foot: x, and its edges out from EY
    const hiBays: [number, number, number][] = m > 0 ? [[-22.9, -19.1, 0.6]] : [[-20.9, -19.7, 1.2]]
    // two more points at the corner's foot: the map samples the lowest ground at the model's vertices
    on(gran, hi.pl, orient([[W0, m * EY], [B1, m * EY], hi.at(S0, si), hi.at(S0, RUN), ...footLine(hi, hiBays).reverse(), hi.at(W0 - RW + 4.2, RUN), hi.at(W0 - RW + 2.1, RUN), [W0 - RW, m * (EY + RUN)]], true))
    for (const [p, q, e] of hiBays) bay(hi, p, q, e, metal)
    const loBays: [number, number, number][] = [[-2.9, -1.5, 1.0], [1.3, 2.7, 1.0]]
    on(gran, lo.pl, orient([[B1, m * BY], [E0, m * BY], lo.at(E0, RUN), ...footLine(lo, loBays).reverse(), lo.at(S0, RUN), hi.at(S0, so)], true))
    for (const [p, q, e] of loBays) bay(lo, p, q, e, metal)
    // the lower block's north-west end
    const c0 = hi.at(S0, so), c1 = lo.at(S0, RUN)
    poly(gran, [[...c0, 0], [...c1, 0], [...c0, lo.pl(...c0)]] as V3[], [-1, 0, 0])
    stairs(hi, lo.pl, B1, S0, 0, si, BY - EY, so, m < 0 ? 0.64 : 0.46)
    // skylights: pairs of panes
    for (const q of [-41.5, -39.5, -37.5, -35.5, -33.5, -31.5, -29.5, -27.5, -25.5, -23.9, -17.6, -15.8, -14].filter((_, k) => k !== 9)) {
      const [e0, e1] = q < -25 ? (m < 0 ? [1.9, 4.0] : [0.8, 2.9]) : m < 0 ? [1.1, 3.2] : [0.5, 2.3], em = (e0 + e1) / 2
      pane(glass, hi, q, detail ? 0.9 : 1.1, e0, detail ? em - 0.1 : e1)
      if (detail) pane(glass, hi, q, 0.9, em + 0.1, e1)
    }
    // the long row of grilles on the south-west
    if (m < 0) for (let k = 0; k < 12; k++) pane(metal, lo, 3.9 + 2 * k, 1.1, 0.5, 1.8)
    // rails along the edge
    const e = 0.3
    rail([W0 + e, m * (EY - e), PZ], [B1 - 0.2, m * (EY - e), PZ])
    rail([B1 + 0.2, m * (BY - e), PZ], [40.5, m * (BY - e), PZ])
  }
  // north-west side: the middle block with the garage, stairs down both its flanks
  {
    const hi: Side = { pl: plane([W0, -EY, PZ], [W0, EY, PZ], [W0 - RW, 0, 0]), at: (q, e) => [W0 - e, q], foot: RW, out: [-1, 0, 0] }
    const lo: Side = { pl: plane([W0 - OUT, -EY, PZ], [W0 - OUT, EY, PZ], [W0 - OUT - RW, 0, 0]), at: (q, e) => [W0 - OUT - e, q], foot: RW, out: [-1, 0, 0] }
    const F0 = 13.5, si = 5.9
    for (const m of [-1, 1]) {
      on(gran, hi.pl, orient([hi.at(m * BX, 0), hi.at(m * F0, si), hi.at(m * F0, RW), [W0 - RW, m * (EY + RUN)], [W0, m * EY]], true))
      stairs(hi, lo.pl, m * BX, m * F0, 0, si, OUT, si + OUT, m < 0 ? 0.76 : 0.65)
      const c = lo.at(m * F0, si), d = lo.at(m * F0, RW)
      poly(gran, [[...c, 0], [...d, 0], [...c, lo.pl(...c)]] as V3[], [0, m, 0])
      for (const q of [14.9, 17, 19.1, 21.2]) {
        pane(glass, hi, m * q, 1.0, 1.4, detail ? 2.3 : 3.4)
        if (detail) pane(glass, hi, m * q, 1.0, 2.5, 3.4)
      }
      for (const q of [5.4, 6.7]) pane(metal, lo, m * q, 1.0, 2.7, 3.8)
      rail([W0 + 0.3, m * (BX + 0.2), PZ], [W0 + 0.3, m * (EY - 0.3), PZ])
    }
    const gar: [number, number, number][] = [[-4.4, -0.35, 2.0], [0.35, 4.4, 2.0]]
    on(gran, lo.pl, orient([lo.at(-BX, 0), lo.at(-F0, si), lo.at(-F0, RW), ...footLine(lo, gar), lo.at(F0, RW), lo.at(F0, si), lo.at(BX, 0)], true))
    for (const [p, q, e] of gar) bay(lo, p, q, e, metal)
    rail([W0 - OUT + 0.3, -BX, PZ], [W0 - OUT + 0.3, BX, PZ])
  }
  // the south-east end, toward the Kunsthalle
  poly(gran, [[E0, -BY, 0], [E0, BY, 0], [E0, BY, PZ], [E0, -BY, PZ]], [1, 0, 0])
  for (const m of [-1, 1]) poly(gran, [[E0, m * BY, PZ], [E0, m * (BY + RUN), 0], [E0, m * BY, 0]], [1, 0, 0])

  // ---------------------------------------------------------------------------
  // THE CUBE.
  const cube: XY[] = [[CX0, CY0], [CX1, CY0], [CX1, CY1], [CX0, CY1]]
  walls(clad, cube, PZ, CT)
  // the cornice: a thin dark band proud of the top
  band(metal, cube, 0, 0.18, CT - 0.4, CT, { top: metal })
  // the parapet: the roof lies inside it, hidden from the ground
  const PI: XY[] = offset(cube, -0.3)
  walls(clad, [...PI].reverse(), RG, CT)
  cap(metal, cube, [orient(PI, false)], CT)
  // the roof: the glass ring (a low ridge round it), the grey terrace, the lantern
  {
    const ridge: XY[] = PI.map((p, i): XY => [(p[0] + IN[i][0]) / 2, (p[1] + IN[i][1]) / 2])
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      const o = (p: XY): V3 => [p[0], p[1], RG]
      const r = (p: XY): V3 => [p[0], p[1], RG + 0.8]
      const mid: XY = [(cube[i][0] + cube[j][0]) / 2 - -21.05, (cube[i][1] + cube[j][1]) / 2 - -0.25]
      poly(glass, [o(PI[i]), o(PI[j]), r(ridge[j]), r(ridge[i])], [mid[0], mid[1], 20])
      poly(glass, [r(ridge[i]), r(ridge[j]), o(IN[j]), o(IN[i])], [-mid[0], -mid[1], 20])
      if (detail) {
        // the glazing bars across the ring, every 2.4 m
        const n = Math.round(Math.hypot(cube[j][0] - cube[i][0], cube[j][1] - cube[i][1]) / 2.4)
        for (let k = 1; k < n; k++) {
          const t = k / n
          const lerp = (p: XY, q: XY): XY => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
          const A = lerp(PI[i], PI[j]), B = lerp(ridge[i], ridge[j]), C = lerp(IN[i], IN[j])
          const tg: XY = [(cube[j][0] - cube[i][0]) / Math.hypot(cube[j][0] - cube[i][0], cube[j][1] - cube[i][1]), (cube[j][1] - cube[i][1]) / Math.hypot(cube[j][0] - cube[i][0], cube[j][1] - cube[i][1])]
          const bar = (p: XY, q: XY, zp: number, zq: number) => {
            const h = 0.08
            const pts: V3[] = [[p[0] - tg[0] * h, p[1] - tg[1] * h, zp + 0.08], [p[0] + tg[0] * h, p[1] + tg[1] * h, zp + 0.08], [q[0] + tg[0] * h, q[1] + tg[1] * h, zq + 0.08], [q[0] - tg[0] * h, q[1] - tg[1] * h, zq + 0.08]]
            poly(metal, pts, [0, 0, 1])
          }
          bar(A, B, RG, RG + 0.8)
          bar(B, C, RG + 0.8, RG)
        }
      }
    }
    // the terrace inside the ring, a little lower, and its low walls
    const TZ = RG - 0.4
    walls(clad, orient(IN, false), TZ, RG)
    cap(metal, IN, [orient(LN, false)], TZ)
    prism(glass, LN, TZ, CT - 0.2, null)
    // the lantern's low gable, its ridge along x (the orthophoto's shadow)
    gable(glass, glass, LN, CT - 0.2, 1.3)
    if (detail) {
      // its grid: posts on the walls, ribs over the top
      for (let i = 0; i < 4; i++) {
        const f = F(LN[i], LN[(i + 1) % 4])
        for (let k = 0; k <= 6; k++) f.block(metal, Math.min(f.L - 0.06, Math.max(0.06, (f.L * k) / 6)), 0.12, TZ, CT - 0.2, 0.06)
        f.block(metal, f.L / 2, f.L, CT - 0.9, CT - 0.8, 0.06)
      }
      // the round vents on the terrace
      for (const p of [[-28.6, -7.8], [-13.2, -7.8], [-28.6, 7.4], [-13.2, 7.4]] as XY[]) cyl(metal, p, 0.6, 0.6, TZ, TZ + 0.8, 10)
    }
  }

  // The faces: two rows of nine gridded windows at the foot, and the strip.
  const faces: { a: XY; b: XY; strip: number; door: number }[] = [
    { a: [CX0, CY0], b: [CX1, CY0], strip: -1, door: 4 }, // south-west, from the west corner: no strip
    { a: [CX1, CY0], b: [CX1, CY1], strip: 4, door: 4 }, // south-east, toward the Kunsthalle
    { a: [CX1, CY1], b: [CX0, CY1], strip: 4, door: -1 }, // north-east (no photo: strip centred)
    { a: [CX0, CY1], b: [CX0, CY0], strip: 4, door: 4 }, // north-west, over its door
  ]
  for (const fc of faces) {
    const f = F(fc.a, fc.b), pitch = f.L / 9
    const gridWin = (s: number, w: number, z0: number, z1: number, nx: number, ny: number) => {
      f.quad(win, s, w, z0, z1, 0.06)
      if (detail) {
        // frames and bars, dark metal
        for (let k = 1; k < nx; k++) f.block(metal, s - w / 2 + (w * k) / nx, 0.1, z0, z1, 0.12, metal, false, 0.06)
        for (let k = 1; k < ny; k++) f.block(metal, s, w, z0 + ((z1 - z0) * k) / ny - 0.05, z0 + ((z1 - z0) * k) / ny + 0.05, 0.12, metal, true, 0.06)
        // reveal: a cladding frame proud of the wall
        f.block(clad, s, w + 0.5, z1, z1 + 0.25, 0.2, clad, true)
        f.block(clad, s, w + 0.5, z0 - 0.25, z0, 0.2, clad, true)
        f.block(clad, s - w / 2 - 0.125, 0.25, z0, z1, 0.2, clad, false)
        f.block(clad, s + w / 2 + 0.125, 0.25, z0, z1, 0.2, clad, false)
      } else {
        // the low model: the bars as flat strips on the glass
        for (let k = 1; k < nx; k++) f.quad(metal, s - w / 2 + (w * k) / nx, 0.12, z0, z1, 0.12)
        for (let k = 1; k < ny; k++) f.quad(metal, s, w, z0 + ((z1 - z0) * k) / ny - 0.06, z0 + ((z1 - z0) * k) / ny + 0.06, 0.18)
      }
    }
    for (let k = 0; k < 9; k++) {
      const s = pitch * (k + 0.5)
      const door = () => {
        f.quad(win, s, 2.0, PZ, PZ + 3.6, 0.06)
        f.block(metal, s, 2.6, PZ + 3.6, PZ + 3.9, 0.16)
      }
      if (k === fc.strip) {
        // the strip: the door or a window, then three tall windows
        if (k === fc.door) door()
        else gridWin(s, 2.7, PZ + 0.35, PZ + 4.0, 3, 3)
        gridWin(s, 2.7, PZ + 4.8, PZ + 8.7, 3, 3)
        gridWin(s, 2.7, PZ + 9.7, PZ + 13.6, 3, 3)
        gridWin(s, 2.7, PZ + 14.7, PZ + 17.6, 3, 2)
      } else {
        if (k === fc.door) door()
        else gridWin(s, 2.7, PZ + 0.35, PZ + 4.0, 3, 3)
        gridWin(s, 2.7, PZ + 4.7, PZ + 6.9, 3, 2)
      }
    }
    if (detail) {
      // a plinth course of granite at the cube's foot
      f.block(gran, f.L / 2, f.L, PZ, PZ + 0.2, 0.12, gran, false)
    }
  }
  // The café awning along the south-west walk: a long beam on posts at the
  // deck's edge, red cloth falling from it to both sides.
  {
    const x0 = -36.6, x1 = -3.7, yb = -21.2, n = detail ? 6 : 1, gap = detail ? 0.16 : 0, w = (x1 - x0) / n
    const zb = PZ + 3.0
    for (let k = 0; k < n; k++) {
      const a = x0 + w * k + gap / 2, b = x0 + w * (k + 1) - gap / 2
      for (const [y0, y1] of [[yb + 0.2, -19.9], [yb - 0.2, -23.3]]) {
        const s = Math.sign(y1 - y0), zo = zb - 0.35
        poly(awn, [[a, y0, zb], [b, y0, zb], [b, y1, zo], [a, y1, zo]], [0, s * 0.2, 1])
        poly(awn, [[a, y0, zb - 0.1], [b, y0, zb - 0.1], [b, y1, zo - 0.1], [a, y1, zo - 0.1]], [0, -s * 0.2, -1])
        poly(awn, [[a, y1, zo - 0.1], [b, y1, zo - 0.1], [b, y1, zo], [a, y1, zo]], [0, s, 0])
        for (const [x, e] of [[a, -1], [b, 1]]) poly(awn, [[x, y0, zb - 0.1], [x, y1, zo - 0.1], [x, y1, zo], [x, y0, zb]], [e, 0, 0])
      }
    }
    prism(metal, [[x0, yb - 0.2], [x1, yb - 0.2], [x1, yb + 0.2], [x0, yb + 0.2]], zb - 0.18, zb + 0.08, metal, true)
    const m = detail ? 6 : 3
    for (let k = 0; k <= m; k++) {
      const x = x0 + 0.2 + ((x1 - x0 - 0.4) * k) / m
      prism(metal, [[x - 0.07, yb - 0.07], [x + 0.07, yb - 0.07], [x + 0.07, yb + 0.07], [x - 0.07, yb + 0.07]], PZ - 0.1, zb - 0.18, null)
    }
  }

  return { clad, gran, win, glass, metal, awn }
}

// ===== Materials ==============================================================
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.clad, material: { ...finish('gdg-cladding', 0xe2d9c8) } as MaterialSpec },
      { part: m.gran, material: { ...finish('gdg-granite', 0x9b817a) } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.glass, material: { ...PALETTE.glass } },
      { part: m.metal, material: { ...finish('gdg-metal', 0x7d8084) } as MaterialSpec },
      { part: m.awn, material: { ...finish('gdg-awning', 0xc8503c) } as MaterialSpec },
    ]
    const name = detail ? 'hamburg-galerie-der-gegenwart.detail' : 'hamburg-galerie-der-gegenwart'
    const glb = writeGlb('hamburg-galerie-der-gegenwart', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
