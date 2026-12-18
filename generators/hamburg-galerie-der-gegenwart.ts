/**
 * Galerie der Gegenwart, Glockengießerwall 2, Hamburg-Altstadt: the
 * Hamburger Kunsthalle's house for contemporary art by Oswald Mathias
 * Ungers, opened 1997. A pale stone-clad cube on a broad plinth of red-brown
 * granite whose sides fall in slopes to the streets, with rows of skylights
 * and stairs cut into them; the plinth's flat top runs south-east to the
 * Kunsthalle's west front as a paved plateau with a sunken square. The cube
 * and the Kunsthalle are joined only underground, so the Kunsthalle is its
 * own model (hamburg-kunsthalle). Original procedural geometry, CC0-1.0.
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
 * 2. The red-brown granite plinth, sloping to the streets on three sides,
 *    with rows of skylights and stairs in its slopes and railings along its
 *    edge.
 * 3. The plateau running to the Kunsthalle, with its sunken square.
 * 4. From above: the cube's ring of glass roofs round a grey terrace and the
 *    gridded glass lantern in the middle.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the outline and parts above
 *   (the cube's plan, the plinth's edges, the roofs). The parts' heights are
 *   tagged "height estimated" (cube 25, lantern 29): not used as
 *   measurements.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm, "DOP Zeitreihe belaubt"),
 *   Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung
 *   2.0 (dl-de/by-2-0), https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt:
 *   the roof's glass ring, terrace and lantern, the sunken square and its
 *   steps, the skylight rows and stairs in the slopes, the café awnings on
 *   the south-west walk, the granite's and roof's colours. The LoD2-DE
 *   service (api.hamburg.de) answered 502 or timed out on every try during
 *   this build, so no LoD2 height was used (a doubt).
 * - Published (https://de.wikipedia.org/wiki/Galerie_der_Gegenwart): O. M.
 *   Ungers, built 1993-1997, opened 1997.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Galerie der Gegenwart Hamburg msu 2022 9652" and "9663", Matthias Süßen, CC BY-SA 4.0 (south-east face, frontal from the plateau)
 *     https://commons.wikimedia.org/wiki/File:Galerie_der_Gegenwart_Hamburg_msu_2022_9652_.jpg
 *     https://commons.wikimedia.org/wiki/File:Galerie_der_Gegenwart_Hamburg_msu_2022_9663_.jpg
 *   "Galerie der Gegenwart msu 2022 9717", "9719", "9740", Matthias Süßen, CC BY-SA 4.0 (the sunken square's steps; the faces)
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
 *   "Klotz - panoramio", hh oldman, CC BY 3.0 (the north-east walk and railings)
 *     https://commons.wikimedia.org/wiki/File:Klotz_-_panoramio.jpg
 *
 * Measured / published / estimated
 * - Plan: OSM, the cube's corners squared.
 * - Heights, estimated from the frontal "msu 2022 9652" (scaled by the cube's
 *   OSM width 36.7 m, 11.9 px/m): the cube 18.3 m over the plateau, so its top
 *   at 22.3 (OSM's estimate 25); the two window rows 0.3-3.0 and 3.9-6.1 over
 *   the plateau; the strip's windows 4.0-7.9, 8.9-12.8 and 13.9-16.8; the
 *   cornice 0.4 m. The plateau 4.0 over the streets at the plinth's foot
 *   (OSM's skillions; "Hamburg 2023 043" and "Hh-galeriegw" agree to about a
 *   metre; the streets fall north-west, so the slopes are lower toward the
 *   Kunsthalle in truth). The sunken square 1.2 m deep (four steps in the
 *   "msu 9717" view). The roof's lantern rises no more than about 3.5 m:
 *   it does not show over the cube's edge in "Hh-galeriegw", taken from the
 *   street about 100 m off; drawn to 2.3 m.
 * - Which face has its window strip where: the south-east face centred,
 *   over the door ("msu 9652"); the north-west face in its second bay from
 *   the north corner ("Hh-galeriegw", "Dickow"); the south-west face has
 *   none, only a door in its middle ("panoramio (37)", "Dickow"); the
 *   north-east face is in no clear photo and is drawn with the strip centred
 *   (a doubt).
 * - Colours from the overcast photos, pulled to the palette's lightness:
 *   cladding #e2d9c8 (sampled #ddd3c2 in "msu 9652"), granite #97705f
 *   (sampled #6a4838 in shade), trim and terrace #7d8084, awnings #c8503c.
 * - Left out: the cladding's square panel joints (too fine for the detail
 *   model's step), the "I DON'T BELIEVE IN DINOSAURS" lettering on the roof's
 *   edge, the lamp masts.
 *
 * Ground. The map's terrain here is a surface model: a smooth hump of up to
 * 12 m over the Kunsthalle and the cube. The model keeps the photos' heights
 * over the streets at the plinth's foot. The terrain check passes for the
 * base but lists most of the plateau as buried up to 4.7 m under that hump
 * (it rises toward the Kunsthalle): the terrain is wrong for the site here.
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
const PZ = 4.0 // the plateau over the streets
const CT = 22.3 // the cube's top
const RG = CT - 1.0 // the roof's glass ring at the parapet
const CX0 = -39.4, CX1 = -2.7, CY0 = -18.8, CY1 = 18.3 // the cube
const IN: XY[] = [[-30.7, -10.1], [-11.0, -10.1], [-11.0, 9.7], [-30.7, 9.7]] // the glass ring's inner edge
const LN: XY[] = [[-26.2, -5.2], [-15.9, -5.2], [-15.9, 5.1], [-26.2, 5.1]] // the lantern

function build(detail: boolean) {
  const clad = new Part(), gran = new Part(), win = new Part(), glass = new Part(), metal = new Part(), awn = new Part()
  const F = (a: XY, b: XY) => face(a, b, 6)

  // ---------------------------------------------------------------------------
  // THE PLINTH. Inner ring (the plateau's edge) and outer ring (the slopes'
  // foot), matched vertex by vertex; the slopes are ruled between them.
  const inner: XY[] = [
    [-41.6, -21.0], [-15.5, -21.0], [-15.5, -21.0], [-1.9, -21.05], [-1.8, -24.3], [48.4, -24.3],
    [48.4, 24.1], [-2.2, 23.9], [-2.3, 20.8], [-15.6, 20.85], [-41.6, 20.9], [-41.6, 0.0],
  ]
  const outer: XY[] = [
    [-48.3, -27.5], [-15.6, -27.2], [-15.5, -29.4], [-1.9, -29.3], [-1.9, -29.3], [48.4, -28.8],
    [48.3, 28.6], [-2.2, 28.3], [-2.2, 28.3], [-15.6, 28.2], [-49.8, 28.4], [-49.0, 1.0],
  ]
  // slopes on the south-west (0..5), north-east (6..10) and north-west (10..11, 11..0)
  const skip = new Set([5]) // 5 -> 6 is the south-east end: a wall, not a slope
  for (let i = 0; i < inner.length; i++) {
    if (skip.has(i)) continue
    const j = (i + 1) % inner.length
    const a: V3 = [inner[i][0], inner[i][1], PZ], b: V3 = [inner[j][0], inner[j][1], PZ]
    const c: V3 = [outer[j][0], outer[j][1], 0], d: V3 = [outer[i][0], outer[i][1], 0]
    const mid: XY = [(outer[i][0] + outer[j][0]) / 2 - (inner[i][0] + inner[j][0]) / 2, (outer[i][1] + outer[j][1]) / 2 - (inner[i][1] + inner[j][1]) / 2]
    const out: V3 = [mid[0], mid[1], Math.hypot(mid[0], mid[1]) * 0.5]
    const same = (p: V3, q: V3) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-6
    if (same(a, b)) poly(gran, [a, c, d], out)
    else if (same(c, d)) poly(gran, [a, b, c], out)
    else { poly(gran, [a, b, c], out); poly(gran, [a, c, d], out) }
  }
  // the slopes' ends at the south-east, and the plateau's south-east wall
  poly(gran, [[48.4, -24.3, PZ], [48.4, -28.8, 0], [48.4, -24.3, 0]], [1, 0, 0])
  poly(gran, [[48.4, 24.1, PZ], [48.3, 28.6, 0], [48.4, 24.1, 0]], [1, 0, 0])
  poly(gran, [[48.4, -24.3, 0], [48.4, 24.1, 0], [48.4, 24.1, PZ], [48.4, -24.3, PZ]], [1, 0, 0])

  // The plateau, with the sunken square.
  const SQ = { x0: 4.5, x1: 44.0, y0: -19.8, y1: 19.6 }, steps = 4, tread = 0.6, rise = 0.3
  const sq = (k: number): XY[] => [[SQ.x0 + k * tread, SQ.y0 + k * tread], [SQ.x1 - k * tread, SQ.y0 + k * tread], [SQ.x1 - k * tread, SQ.y1 - k * tread], [SQ.x0 + k * tread, SQ.y1 - k * tread]]
  const plat = orient(inner.filter((_, i) => i !== 2), true)
  cap(gran, plat, [orient(sq(0), false)], PZ)
  for (let k = 0; k < steps; k++) {
    const z = PZ - rise * (k + 1)
    walls(gran, orient(sq(k), false), z, z + rise)
    if (k < steps - 1) cap(gran, sq(k), [orient(sq(k + 1), false)], z)
    else cap(gran, sq(k), [], z)
  }
  if (detail) {
    // the paving's joints in the sunken square: a light grid of granite strips is too fine; a border band instead
    const r = sq(steps)
    band(metal, orient([[r[0][0] + 0.6, r[0][1] + 0.6], [r[1][0] - 0.6, r[1][1] + 0.6], [r[2][0] - 0.6, r[2][1] - 0.6], [r[3][0] + 0.6, r[3][1] - 0.6]], true), -0.25, 0, PZ - steps * rise, PZ - steps * rise + 0.04, { bottom: false })
  }

  // Skylights in the slopes: rows of small glass panes lying on them.
  const onSlope = (i: number, t: number, w: number, d0: number, d1: number) => {
    // pane on slope segment i, centred at t (0..1 along it), w wide, from d0 to d1 (0 = top edge, 1 = foot)
    const j = (i + 1) % inner.length
    const at = (tt: number, dd: number): V3 => {
      const ix = inner[i][0] + (inner[j][0] - inner[i][0]) * tt, iy = inner[i][1] + (inner[j][1] - inner[i][1]) * tt
      const ox = outer[i][0] + (outer[j][0] - outer[i][0]) * tt, oy = outer[i][1] + (outer[j][1] - outer[i][1]) * tt
      return [ix + (ox - ix) * dd, iy + (oy - iy) * dd, PZ * (1 - dd)]
    }
    const L = Math.hypot(inner[j][0] - inner[i][0], inner[j][1] - inner[i][1])
    const dt = w / 2 / L
    // put each corner on the slope's own triangles (a twisted quad is split
    // along a -> c), then lift it 8 cm
    const A3: V3 = [inner[i][0], inner[i][1], PZ], B3: V3 = [inner[j][0], inner[j][1], PZ]
    const C3: V3 = [outer[j][0], outer[j][1], 0], D3: V3 = [outer[i][0], outer[i][1], 0]
    const onTri = (p: V3, t0: V3, t1: V3, t2: V3): number | null => {
      const det = (t1[0] - t0[0]) * (t2[1] - t0[1]) - (t2[0] - t0[0]) * (t1[1] - t0[1])
      const l1 = ((p[0] - t0[0]) * (t2[1] - t0[1]) - (t2[0] - t0[0]) * (p[1] - t0[1])) / det
      const l2 = ((t1[0] - t0[0]) * (p[1] - t0[1]) - (p[0] - t0[0]) * (t1[1] - t0[1])) / det
      if (l1 < -1e-6 || l2 < -1e-6 || l1 + l2 > 1 + 1e-6) return null
      return t0[2] + l1 * (t1[2] - t0[2]) + l2 * (t2[2] - t0[2])
    }
    const q = [at(t - dt, d0), at(t + dt, d0), at(t + dt, d1), at(t - dt, d1)].map((p): V3 => [p[0], p[1], onTri(p, A3, B3, C3) ?? onTri(p, A3, C3, D3) ?? p[2]])
    const ox = outer[i][0] - inner[i][0], oy = outer[i][1] - inner[i][1], h = Math.hypot(ox, oy)
    const n: V3 = [(ox / h) * PZ, (oy / h) * PZ, h]
    const nl = Math.hypot(n[0], n[1], n[2])
    // a low glazed frame: the glass 0.2 m proud of the slope, its sides granite running into it
    const up = (p: V3, d: number): V3 => [p[0] + (n[0] / nl) * d, p[1] + (n[1] / nl) * d, p[2] + (n[2] / nl) * d]
    const top = q.map((p) => up(p, 0.2)), foot = q.map((p) => up(p, -0.3))
    poly(glass, top, n)
    const c0: V3 = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2, (q[0][2] + q[2][2]) / 2]
    for (let k = 0; k < 4; k++) {
      const k1 = (k + 1) % 4
      const m: V3 = [(q[k][0] + q[k1][0]) / 2 - c0[0], (q[k][1] + q[k1][1]) / 2 - c0[1], (q[k][2] + q[k1][2]) / 2 - c0[2]]
      poly(gran, [foot[k], foot[k1], top[k1], top[k]], m)
    }
  }
  {
    // south-west, under the cube (segment 0 and 1) and along the plateau (segment 3..4)
    const row = (i: number, n: number, t0: number, t1: number, w: number, d0: number, d1: number) => {
      for (let k = 0; k < n; k++) onSlope(i, t0 + ((t1 - t0) * (k + 0.5)) / n, w, d0, d1)
    }
    row(0, detail ? 7 : 4, 0.08, 0.92, detail ? 1.6 : 2.6, 0.25, 0.55)
    row(4, detail ? 14 : 7, 0.05, 0.75, detail ? 1.5 : 3.0, 0.3, 0.6)
    row(10, detail ? 6 : 3, 0.1, 0.9, detail ? 1.6 : 2.6, 0.3, 0.6)
    row(11, detail ? 6 : 3, 0.1, 0.9, detail ? 1.6 : 2.6, 0.3, 0.6)
    row(9, detail ? 6 : 3, 0.1, 0.9, detail ? 1.6 : 2.6, 0.3, 0.6)
    if (detail) {
      row(0, 7, 0.08, 0.92, 1.6, 0.62, 0.85)
      row(10, 6, 0.1, 0.9, 1.6, 0.66, 0.88)
      row(11, 6, 0.1, 0.9, 1.6, 0.66, 0.88)
    }
  }
  // Stairs up the slopes: the south corner, the west corner's two flights, the north-east.
  {
    const flight = (i: number, t: number, w: number) => {
      const j = (i + 1) % inner.length
      const ix = inner[i][0] + (inner[j][0] - inner[i][0]) * t, iy = inner[i][1] + (inner[j][1] - inner[i][1]) * t
      const ox = outer[i][0] + (outer[j][0] - outer[i][0]) * t, oy = outer[i][1] + (outer[j][1] - outer[i][1]) * t
      const run = Math.hypot(ox - ix, oy - iy), u: XY = [(ox - ix) / run, (oy - iy) / run], s: XY = [-u[1], u[0]]
      const n = detail ? 14 : 4
      for (let k = 0; k < n; k++) {
        // step k: from distance a to b (from the foot inward), top at the slope's height at b
        const a = (run * k) / n, b = (run * (k + 1)) / n, top = (PZ * (k + 1)) / n
        const P = (d: number, q: number): XY => [ox - u[0] * d + s[0] * q, oy - u[1] * d + s[1] * q]
        const r: XY[] = [P(a, -w / 2), P(b, -w / 2), P(b, w / 2), P(a, w / 2)]
        prism(gran, r, Math.max(0, (PZ * a) / run - 0.3), top + 0.06)
      }
    }
    flight(4, 0.92, 3.2)
    flight(0, 0.04, 3.0)
    flight(11, 0.12, 3.0)
    flight(9, 0.75, 3.0)
    flight(7, 0.5, 3.2)
  }
  // Railings along the plateau's edge: a top rail and posts, dark metal.
  {
    const rail = (a: XY, b: XY, z: number) => {
      const f = F(a, b)
      if (f.L < 0.5) return
      const ring: XY[] = [f.P(0, 0, -0.35), f.P(f.L, 0, -0.35), f.P(f.L, 0, -0.29), f.P(0, 0, -0.29)].map((p): XY => [p[0], p[1]])
      prism(metal, orient(ring, true), z + 0.98, z + 1.05, metal, true)
      if (!detail) return
      prism(metal, orient(ring, true), z + 0.48, z + 0.52, metal, true)
      const n = Math.max(1, Math.round(f.L / 2.0))
      for (let k = 0; k <= n; k++) {
        const s = Math.min(f.L - 0.05, Math.max(0.05, (f.L * k) / n))
        const pr: XY[] = [f.P(s - 0.04, 0, -0.36), f.P(s + 0.04, 0, -0.36), f.P(s + 0.04, 0, -0.28), f.P(s - 0.04, 0, -0.28)].map((p): XY => [p[0], p[1]])
        prism(metal, orient(pr, true), z, z + 0.98, null)
      }
    }
    for (let i = 0; i < inner.length; i++) {
      if (i === 5) continue
      const j = (i + 1) % inner.length
      rail(inner[i], inner[j], PZ)
    }
    // the sunken square's rim
    const r0 = sq(0)
    for (let i = 0; i < 4; i++) {
      // only along the north-east and south-west sides, where photos show rails
      if (i === 0 || i === 2) rail(r0[(i + 1) % 4], r0[i], PZ)
    }
  }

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
    // the lantern's low pyramid
    hip(glass, LN, CT - 0.2, 0.6)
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
    { a: [CX0, CY1], b: [CX0, CY0], strip: 1, door: -1 }, // north-west, from the north corner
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
        f.quad(win, s, 2.0, PZ, PZ + 2.8, 0.06)
        f.block(metal, s, 2.6, PZ + 2.8, PZ + 3.1, 0.16)
      }
      if (k === fc.strip) {
        // the strip: the door or a window, then three tall windows
        if (k === fc.door) door()
        else gridWin(s, 2.7, PZ + 0.3, PZ + 3.0, 3, 2)
        gridWin(s, 2.7, PZ + 4.0, PZ + 7.9, 3, 3)
        gridWin(s, 2.7, PZ + 8.9, PZ + 12.8, 3, 3)
        gridWin(s, 2.7, PZ + 13.9, PZ + 16.8, 3, 2)
      } else {
        if (k === fc.door) door()
        else gridWin(s, 2.7, PZ + 0.3, PZ + 3.0, 3, 2)
        gridWin(s, 2.7, PZ + 3.9, PZ + 6.1, 3, 2)
      }
    }
    if (detail) {
      // a plinth course of granite at the cube's foot
      f.block(gran, f.L / 2, f.L, PZ, PZ + 0.2, 0.12, gran, false)
    }
  }
  // Café awnings along the south-west walk.
  {
    const ring: XY[] = [[-38.2, -21.0], [-16.0, -21.0], [-16.0, CY0], [-38.2, CY0]]
    // a slight fall outward: drawn as a thin slab with a sloped top
    const zIn = PZ + 3.2, zOut = PZ + 2.7
    const v = (p: XY, top: boolean): V3 => [p[0], p[1], (p[1] < CY0 - 0.01 ? zOut : zIn) + (top ? 0.15 : 0)]
    poly(awn, ring.map((p) => v(p, true)), [0, 0, 1])
    poly(awn, ring.map((p) => v(p, false)), [0, 0, -1])
    for (let i = 0; i < 4; i++) {
      const p = ring[i], q = ring[(i + 1) % 4]
      if (i === 2) continue // against the wall
      poly(awn, [v(p, false), v(q, false), v(q, true), v(p, true)], [q[1] - p[1], p[0] - q[0], 0])
    }
    // its posts
    for (let k = 0; k <= (detail ? 6 : 2); k++) {
      const x = -38.0 + (21.8 * k) / (detail ? 6 : 2)
      prism(metal, [[x - 0.06, -20.92], [x + 0.06, -20.92], [x + 0.06, -20.8], [x - 0.06, -20.8]], PZ, zOut, null)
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
      { part: m.gran, material: { ...finish('gdg-granite', 0x97705f) } as MaterialSpec },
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
