/**
 * Hotel Atlantic (Hotel Atlantic Kempinski), An der Alster 72-79, St. Georg,
 * Hamburg: the grand hotel of 1907-09 by Wellermann & Frölich on the east
 * shore of the Außenalster. A white plastered perimeter block with a long
 * lake front, pale verdigris copper mansards with hipped pavilion roofs, the
 * rounded corner on Holzdamm crowned by the curved ATLANTIC sign and a
 * sculpture group with a gilt globe, the raised centre with the ATLANTIC
 * letters, and the columned porticos on the lake front and on Holzdamm.
 * One building as OSM maps it (relation/15096387). Original procedural
 * geometry, CC0-1.0.
 *
 * bun generators/hamburg-hotel-atlantic.ts
 * Writes models/hamburg-hotel-atlantic.glb (Low) and
 * models/hamburg-hotel-atlantic.detail.glb (High).
 *
 * Model frame: x, y, z metres, z up, turned to the catalog bearing 56.7 (the
 * lake front's direction in OSM), so +y runs north-east along the lake
 * front, -x faces the Außenalster (north-west) and +x points inland
 * (south-east). Holzdamm runs along the south side at 73.6 degrees to the
 * lake front. Origin = the area centroid of the multipolygon (outer way
 * minus the courtyard): 10.004963 E, 53.557067 N.
 *
 * Identity: relation/15096387 is building=hotel, name "Atlantic",
 * architect "Wellermann & Frölich", start_date 1907, dsa Baudenkmal 29204,
 * wikidata Q873918; outer way/23774640, courtyard way/1128061621. No
 * building:part. The building=roof way/643496803 is the blue entrance canopy
 * under the Holzdamm portico and way/643496802 the canopy at the far end of
 * Holzdamm; both are drawn, so both are in `replaces`.
 * Note: the assignment's anchor (10.01043, 53.55740) lies on Lange Reihe,
 * 370 m east; the hotel is where OSM and the photos put it. The assignment
 * mentions a central dome or lantern: the photos show none. The green
 * copper spire with a lantern behind the roof in janssen09/10/12 and
 * dguendel moves against the roofline from photo to photo (parallax), so it
 * is a church tower far behind (St. Georg), not part of the hotel. The globe
 * stands on the rounded corner, not on the centre.
 *
 * What makes it the Atlantic, and how each is drawn
 * 1. The long white lake front: two end pavilions (three bays, the middle
 *    one blind) and a slightly raised centre, a two-storey base projecting
 *    under a terrace with a balustrade between the pavilions, three storeys
 *    above it with a string course under the top floor, a heavy cornice and
 *    attic balustrade.
 * 2. Pale verdigris copper roofs: a long mansard on the street sides, the
 *    pavilions' taller hipped roofs with triangular hips facing the lake and
 *    Holzdamm, and the centre's steep hipped roof with two finials.
 * 3. The rounded corner (An der Alster / Holzdamm): rusticated base with
 *    arched windows, giant columns on the second and third floors,
 *    balconies, the curved ATLANTIC sign on its attic, and on top two seated
 *    female figures with garlands beside a gilt globe with white ribs.
 * 4. The ATLANTIC letters on the raised centre of the lake front.
 * 5. The porticos: four giant Ionic columns before the main entrance on
 *    Holzdamm with the blue canopy and a balcony above, and four columns
 *    under the terrace at the lake front's centre.
 * Secondary: the brown-grey roofs round the courtyard, flat roofs and party
 *    walls at the back, urns on the terrace
 *    balustrade (detail), French balconies at the windows (detail).
 *
 * Famous-sign exception (STYLE.md): the two ATLANTIC signs are on every
 * photo of the hotel and are its night mark, so they are drawn as letters,
 * traced from "Hotel Atlantic Hamburg Germany Detail IMG 9487" and the lake
 * photos: a plain geometric sans, pointed A, square-ended strokes, about
 * 0.2 of the cap height thick, cap height 1.6 m, built with lettering.ts.
 * In daylight the letters read navy-blue (white faces with dark blue sides
 * and edges); the model gives them the navy so they show against the white
 * plaster, as `neon-atlantic`, which lights them at night as in the night
 * photo. "HOTEL ATLANTIC" on the porticos' friezes is too small and is left
 * out.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: relation/15096387 with
 *   way/23774640 and way/1128061621 (plan, pavilions, the base projection,
 *   the rounded corner's chamfer), the canopies way/643496803 and
 *   way/643496802. building:levels=4 + roof:levels=1 (the photos show five
 *   storeys and the mansard).
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm, "DOP Zeitreihe belaubt"),
 *   Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung
 *   2.0 (dl-de/by-2-0), https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt:
 *   the roof plan turned into this frame (with the 0.81 deg grid
 *   convergence): copper slopes about 7 m deep on the lake front, the north
 *   end and Holzdamm; the pavilions' hips; light grey flat roofs behind;
 *   the brown-grey roofs sloping to the courtyard (outer edge u -28.5..23.6,
 *   v -18.2..18.7, the light well's rim u -18.2..10.2, v -9.3..7.8, in the
 *   Holzdamm-aligned frame about (9.5, -2.3)); the flat grey top of the
 *   corner drum (radius about 4.5 visible); the two canopies.
 * - LGV Hamburg LoD2-DE (same licence), heights only: the building with
 *   measuredHeight 27.785 m, 5 storeys, ground 4.8 / top 32.8 m DHHN2016, in
 *   the query box round the hotel, is taken as the hotel (the only 5-storey
 *   building near 28 m there; the service would not return positions in
 *   several tries on 2026-12-18, so the match is by height and storeys, a
 *   doubt). Used for the roof's flat top at 28.0.
 * - Published (https://de.wikipedia.org/wiki/Hotel_Atlantic): opened 1909,
 *   built 1907-09 for the Hamburg-Amerika-Linie's passengers, architects
 *   Wellermann & Frölich; listed monument.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hotel Atlantic Kempinski Hamburg", Petra Kohlstädt, CC BY 2.0 (lake front, frontal telephoto)
 *     https://commons.wikimedia.org/wiki/File:Hotel_Atlantic_Kempinski_Hamburg.jpg
 *   "Hamburg Hotel Atlantic 09", "10", "11", "12", J.-H. Janßen, CC BY-SA 4.0 (lake front from the water)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Hotel_Atlantic_09.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Hotel_Atlantic_10.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Hotel_Atlantic_11.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Hotel_Atlantic_12.jpg
 *   "Hotel Atlantic.nnw", NordNordWest, CC BY-SA 3.0 de (across the lake)
 *     https://commons.wikimedia.org/wiki/File:Hotel_Atlantic.nnw.jpg
 *   "Hamburg Hotel Atlantic 10913zh", Pedelecs, CC BY-SA 3.0 (the corner and both fronts)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Hotel_Atlantic_10913zh.jpg
 *   "Hamburg Hotel Atlantic 1" and "2", Andrzej Otrębski, CC BY-SA 4.0 (lake front from An der Alster)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Hotel_Atlantic_1.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Hotel_Atlantic_2.jpg
 *   "Hotel Atlantic April 2016 - panoramio", Sören Kusch, CC BY-SA 3.0 (lake front)
 *     https://commons.wikimedia.org/wiki/File:Hotel_Atlantic_April_2016_-_panoramio.jpg
 *   "Hh-atlantic", Staro1, CC BY-SA 3.0 (lake front, the centre)
 *     https://commons.wikimedia.org/wiki/File:Hh-atlantic.jpg
 *   "St. Georg, Hamburg, Germany - panoramio (38)", hh oldman, CC BY 3.0 (the corner from Holzdamm)
 *     https://commons.wikimedia.org/wiki/File:St._Georg,_Hamburg,_Germany_-_panoramio_(38).jpg
 *   "Atlantic Hotel - panoramio", hh oldman, CC BY 3.0 (Holzdamm side)
 *     https://commons.wikimedia.org/wiki/File:Atlantic_Hotel_-_panoramio.jpg
 *   "Hamburg Holzdamm DS721nn" and "DS723n", AltSylt, CC BY-SA 4.0 (the Holzdamm portico)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Holzdamm_DS721nn.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Holzdamm_DS723n.jpg
 *   "Hotel Atlantic Hamburg Germany Detail IMG 9487", Quarterquest, CC BY-SA 3.0 (sign, figures, globe)
 *     https://commons.wikimedia.org/wiki/File:Hotel_Atlantic_Hamburg_Germany_Detail_IMG_9487.JPG
 *   "Hamburg, view across the Außenalster to the hotel Atlantic", Dguendel, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_view_across_the_Au%C3%9Fenalster_to_the_hotel_Atlantic.jpg
 *   "Hotel Atlantik, Hamburg, bei Nacht - 1000095", Gunnar Ries, CC BY-SA 2.5 (night)
 *     https://commons.wikimedia.org/wiki/File:Hotel_Atlantik,_Hamburg,_bei_Nacht_-_1000095.jpg
 * - Look-only: none used.
 *
 * Measured / published / estimated
 * - Plan: OSM, symmetrised about the lake front's axis y = 3.55 (the middle
 *   of OSM's pavilion corners): pavilions x -35.3, y 27.9..40.3 and
 *   -34.49..-20.8; the upper wall between them x -31.5 (the orthophoto's
 *   eave line), the two-storey base projecting to x -34.8 (OSM), the centre
 *   x -32.0, y -2.45..9.55 (the bays). OSM puts part of the north half's
 *   base flush with the upper wall; the photos show the terrace balustrade
 *   running the whole way, so it is drawn symmetric (a doubt). Holzdamm is
 *   the straight OSM edge; the rounded corner a fillet of radius 5.8 (OSM's
 *   chamfer points lie on it within 0.3 m). The north end (y 40.3..48.7)
 *   and the back follow OSM.
 * - Bays from the frontal telephoto (Kohlstädt, 14.8 px/m across the lake
 *   front): pavilions 3 bays (middle blind), then a narrow bay, four bays,
 *   the centre's three, mirrored; about 3.6 m apart. Holzdamm from the
 *   corner photos: a corner pavilion of three bays, the portico, then
 *   regular bays whose ground floor is an arcade, a square window under a
 *   tall arched one ("Atlantic Hotel - panoramio").
 * - Heights, estimated from the frontal telephoto scaled by the lake
 *   front's OSM widths, fitted to LoD2's 27.8 m: base and terrace 9.4,
 *   windows 1.0-4.5 (arched), 5.7-8.3, 10.75-13.25, 14.1-17.0, string
 *   course 17.35-17.8, top floor 18.65-21.6, cornice 21.9-22.4, attic to
 *   23.4 (the roof's foot); mansard to the flat top at 28.0 (LoD2); pavilion
 *   hips to 28.5 (the frontal photo: their tops level with the main roof's);
 *   the centre's hip to
 *   28.6 with finials to 30; the corner drum's attic 23.4-24.9 with the
 *   letters 23.15-24.75; sculpture plinth to 25.4; the globe 2.3 m across,
 *   centre 26.75 (its top level with the roof, as in the lake photos);
 *   courtyard eaves 24.5 (estimated); porticos to 9.4 / 9.6 with the
 *   balustrades above; canopies 4.0-4.6.
 * - Ground: y = 0 is An der Alster's pavement. The map's terrain
 *   (Mapterhorn, terrain.ts grid) rises from about 5.6 m at the lake
 *   front's north end to about 11 m along Holzdamm, level along Holzdamm,
 *   so `terrain.ts check` reports the Holzdamm plinth up to 7.3 m under the
 *   drawn ground. The photos disagree: Holzdamm falls gently towards the
 *   lake ("Atlantic Hotel - panoramio") and the lake front's ground storey
 *   and the Holzdamm portico stand at pavement level with a few steps.
 *   The terrain is too coarse for the lake's edge here, so the model is
 *   built as the photos show it (evidence.md, "terrain that is wrong for
 *   the site"); elevation 0.
 * - Colours from daylight photos, pulled to the palette's lightness:
 *   wall plaster cream #ece5d6 (sampled #decaab sunlit at evening, #afa59d
 *   in shade) and the white trim #fbfaf6 (window surrounds, pilasters,
 *   cornices, balustrades, columns, the sculpture);
 *   copper #93bea0 (sampled #a8c691 sunlit, #7b9380 shaded; the 2024
 *   orthophoto is the same pale green); roofs behind #8e8984 (orthophoto);
 *   letters navy #2f4f86. The globe is gilt (sampled #827145 in shade) but
 *   is drawn in the white trim: the six-material budget went to the
 *   cream/white split of the facades, and from the lake the globe reads
 *   pale.
 * - Windows (Kohlstädt close crop, 15 px/m): glass about 1.9-2.0 m wide on
 *   bays 3.6 m apart, white surrounds about 0.2 m, casements with a
 *   transom, low stone balcony rails on the first and second upper rows,
 *   white pilaster strips between the bays. The low model has the
 *   surround and the glass; the detail adds sills, mullions and transoms,
 *   the rails, a cornice over the first upper row and the pilasters.
 * - Mansard share, measured on the Kohlstädt photo (enlarged centre crop,
 *   scaled by the top storey's pitch, 67 px for 4.55 m): the copper from
 *   the attic balustrade to the roof's top line is about 4.5 m seen from
 *   the lake, and from the top floor's window heads to the roof's top
 *   6.25 m; the model seen the same way gives 4.5 m and 6.0 m, and for a
 *   camera low over the water the 7 m set-back top works out at 28.3 m.
 *   That is within LoD2's 28.0 m, so the top stays at 28.0 and the cornice
 *   is unchanged. That photo shows
 *   no dormers on the lake mansard, so none are drawn.
 * - Not in any photo: the back (the north-east wing and the rear, party
 *   walls against the neighbours) and the courtyard: plain walls, flat
 *   roofs. The north end's face (y 48.7) is drawn plain.
 *
 * Night: the lake front, the corner and Holzdamm are floodlit (night photo):
 * the plaster and trim on the street faces carry _FLOODLIGHT; windows glow;
 * the letters and the Holzdamm canopy are `neon-atlantic`. The string of lights along the roof
 * edges and the tree in the night photo are Christmas decorations, left out.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'

type XY = [number, number]

// ===== Plan ==================================================================
const XF = -35.3, XU = -31.5, XB = -34.8, XC = -32.0 // lake front: pavilions, upper wall, base, centre
const YAX = 3.55 // the lake front's axis
const PN0 = 27.9, PN1 = 40.3, PS0 = -20.8 // pavilions' inner edges and the north pavilion's end
const C0 = -2.45, C1 = 9.55 // the raised centre
const HEND: XY = [53.39, -16.14] // Holzdamm's far end (OSM)
const UH: XY = (() => { const d = [HEND[0] + 27.863, HEND[1] + 40.05], l = Math.hypot(d[0], d[1]); return [d[0] / l, d[1] / l] as XY })()
const VH: XY = [-UH[1], UH[0]] // into the building from Holzdamm
const RR = 5.8 // the rounded corner
const RC: XY = [XF + RR, 0] // its centre (y below)
RC[1] = HEND[1] + (RR - (RC[0] - HEND[0]) * VH[0]) / VH[1]
const T1: XY = [XF, RC[1]] // tangent on the lake front
const T2: XY = [RC[0] - RR * VH[0], RC[1] - RR * VH[1]] // tangent on Holzdamm
const A1 = Math.PI, A2 = Math.atan2(-VH[1], -VH[0]) + 2 * Math.PI // corner arc, ccw from T1 to T2
const AMID = (A1 + A2) / 2
// Courtyard frame (Holzdamm-aligned) and its rings
const OC: XY = [9.5, -2.3]
const UV = (u: number, v: number): XY => [OC[0] + u * UH[0] + v * VH[0], OC[1] + u * UH[1] + v * VH[1]]
const urect = (u0: number, u1: number, v0: number, v1: number): XY[] => [UV(u0, v0), UV(u1, v0), UV(u1, v1), UV(u0, v1)]
const HOLE = urect(-28.5, 23.6, -18.2, 18.7) // the brown roofs' outer edge
const RIM = urect(-18.2, 10.2, -9.3, 7.8) // the light well's rim
// Back of the block (OSM), from Holzdamm's end round to the lake wing's back
const BACK: XY[] = [[48.72, -0.2], [45.32, -1.16], [39.9, 15.69], [41.89, 16.53], [38.66, 30.83], [-8.05, 16.96], [-9.33, 19.82], [-14.53, 20.09], [-13.93, 36.26]]

// ===== Heights ===============================================================
const H_BASE = 9.4, H_STR = 17.35, H_COR = 22.4, H_EAVE = 23.4, H_TOP = 28.0, H_RIM = 24.5
const H_PAV = 28.5, H_DRUM = 24.9
const ROOF_IN = 7.0 // copper slopes' depth in plan
// window rows
const G0 = 1.0, G1 = 4.5, F10 = 5.7, F11 = 8.3, F20 = 10.75, F21 = 13.25, F30 = 14.1, F31 = 17.0, F40 = 18.65, F41 = 21.6

// ===== Geometry helpers (as in hamburg-laeiszhalle.ts) ========================
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const area = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const orient = (r: XY[], ccw: boolean) => ((area(r) > 0) === ccw ? r : [...r].reverse())
/** Ear clipping of a simple ring (points may repeat, as in a bridged ring with a hole). */
function triangulate(outer: XY[]): XY[][] {
  const ring = orient(outer, true).slice()
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const same = (p: XY, q: XY) => Math.abs(p[0] - q[0]) < 1e-7 && Math.abs(p[1] - q[1]) < 1e-7
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 50000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if (same(p, a) || same(p, b) || same(p, c)) continue
        if (inTri(p, a, b, c)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      // drop a collinear vertex, if any, and go on
      const k = idx.findIndex((_, k2) => Math.abs(crossP(ring[idx[(k2 + idx.length - 1) % idx.length]], ring[idx[k2]], ring[idx[(k2 + 1) % idx.length]])) <= 1e-9)
      if (k < 0) break
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3) tris.push(idx.map((i) => ring[i]))
  return tris
}
/** A ring with one hole, bridged into a single ring for ear clipping. */
function bridge(outer0: XY[], hole0: XY[]): XY[] {
  const outer = orient(outer0, true), hole = orient(hole0, false)
  const segX = (p: XY, q: XY, a: XY, b: XY) => {
    const d1 = crossP(p, q, a), d2 = crossP(p, q, b), d3 = crossP(a, b, p), d4 = crossP(a, b, q)
    return ((d1 > 1e-9 && d2 < -1e-9) || (d1 < -1e-9 && d2 > 1e-9)) && ((d3 > 1e-9 && d4 < -1e-9) || (d3 < -1e-9 && d4 > 1e-9))
  }
  let best: [number, number, number] | null = null
  for (let i = 0; i < hole.length; i++) for (let j = 0; j < outer.length; j++) {
    const h = hole[i], o = outer[j], d = Math.hypot(h[0] - o[0], h[1] - o[1])
    if (best && d >= best[2]) continue
    let ok = true
    for (const r of [outer, hole]) for (let k = 0; k < r.length && ok; k++) if (segX(h, o, r[k], r[(k + 1) % r.length])) ok = false
    if (ok) best = [i, j, d]
  }
  if (!best) throw new Error('bridge: no visible vertex')
  const [hi, oj] = best
  const out: XY[] = []
  for (let k = 0; k <= oj; k++) out.push(outer[k])
  for (let k = 0; k <= hole.length; k++) out.push(hole[(hi + k) % hole.length])
  for (let k = oj; k < outer.length; k++) out.push(outer[k])
  return out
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
/** A flat cap over a simple ring (or a bridged ring). */
function cap(part: Part, ring: XY[], z: number, up = true) {
  for (const t of triangulate(ring)) poly(part, t.map(([x, y]): V3 => [x, y, z]), [0, 0, up ? 1 : -1])
}
/** Walls along a ring from z0 to z1, facing right of the direction of travel (out of a ccw ring). */
function walls(part: Part, ring: XY[], z0: number, z1: number, closed = true) {
  const n = closed ? ring.length : ring.length - 1
  for (let i = 0; i < n; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
}
/** A closed prism over a ring (any winding). */
function prism(part: Part, ring0: XY[], z0: number, z1: number, top: Part | null = part, bottom = false) {
  const ring = orient(ring0, true)
  walls(part, ring, z0, z1)
  if (top) cap(top, ring, z1, true)
  if (bottom) cap(part, ring, z0, false)
}
/** A band along an open polyline (out = right): front at o1, top and bottom from o0, end caps. */
function strip(part: Part, pts: XY[], o0: number, o1: number, z0: number, z1: number, opts: { top?: Part | null; bottom?: boolean; back?: boolean; ends?: boolean } = {}) {
  const n = pts.length
  const nrm = (i: number): XY => { const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  const off = (o: number) => pts.map((p, i): XY => {
    if (i === 0) { const m = nrm(0); return [p[0] + m[0] * o, p[1] + m[1] * o] }
    if (i === n - 1) { const m = nrm(n - 2); return [p[0] + m[0] * o, p[1] + m[1] * o] }
    const m0 = nrm(i - 1), m1 = nrm(i), mx = m0[0] + m1[0], my = m0[1] + m1[1], k = (1 + m0[0] * m1[0] + m0[1] * m1[1]) || 1
    return [p[0] + (mx / k) * o, p[1] + (my / k) * o]
  })
  const A = off(o0), B = off(o1)
  for (let i = 0; i < n - 1; i++) {
    const m = nrm(i), out: V3 = [m[0], m[1], 0]
    poly(part, [[B[i][0], B[i][1], z0], [B[i + 1][0], B[i + 1][1], z0], [B[i + 1][0], B[i + 1][1], z1], [B[i][0], B[i][1], z1]], out)
    if (opts.back) poly(part, [[A[i][0], A[i][1], z0], [A[i + 1][0], A[i + 1][1], z0], [A[i + 1][0], A[i + 1][1], z1], [A[i][0], A[i][1], z1]], [-m[0], -m[1], 0])
    const tp = opts.top === undefined ? part : opts.top
    if (tp) poly(tp, [[A[i][0], A[i][1], z1], [A[i + 1][0], A[i + 1][1], z1], [B[i + 1][0], B[i + 1][1], z1], [B[i][0], B[i][1], z1]], [0, 0, 1])
    if (opts.bottom !== false) poly(part, [[A[i][0], A[i][1], z0], [A[i + 1][0], A[i + 1][1], z0], [B[i + 1][0], B[i + 1][1], z0], [B[i][0], B[i][1], z0]], [0, 0, -1])
  }
  if (opts.ends !== false) for (const [i, j] of [[0, 1], [n - 1, n - 2]]) {
    const d: V3 = [pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], 0]
    poly(part, [[A[i][0], A[i][1], z0], [B[i][0], B[i][1], z0], [B[i][0], B[i][1], z1], [A[i][0], A[i][1], z1]], d)
  }
}
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A hipped roof over a quadrilateral (ccw ring of 4), the ridge along the longer sides; no underside. */
function hip(part: Part, r: XY[], z0: number, rise: number, ridgeShorten = 0) {
  const [p0, p1, p2, p3] = orient(r, true)
  const l01 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), l12 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1])
  const c: XY = [(p0[0] + p1[0] + p2[0] + p3[0]) / 4, (p0[1] + p1[1] + p2[1] + p3[1]) / 4]
  const longAx: XY = l01 >= l12 ? [(p1[0] - p0[0]) / l01, (p1[1] - p0[1]) / l01] : [(p2[0] - p1[0]) / l12, (p2[1] - p1[1]) / l12]
  const half = Math.max(0, Math.abs(l01 - l12) / 2 - ridgeShorten)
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
/** A vertical cylinder (or frustum) of n sides; optional caps. */
function cyl(part: Part, c: XY, r0: number, r1: number, z0: number, z1: number, n: number, topCap: Part | null = part, ph = 0, bottom = false) {
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos(ph + (2 * Math.PI * i) / n), c[1] + r * Math.sin(ph + (2 * Math.PI * i) / n), z])
  part.loft([ring(r0, z0), ring(r1, z1)])
  if (topCap && r1 > 1e-6) poly(topCap, ring(r1, z1), [0, 0, 1])
  if (bottom && r0 > 1e-6) poly(part, ring(r0, z0), [0, 0, -1])
}
/** A sphere of n meridians and m parallels. */
function sphere(part: Part, c: V3, r: number, n: number, m: number) {
  const rings: V3[][] = []
  for (let j = 1; j < m; j++) {
    const ph = -Math.PI / 2 + (Math.PI * j) / m
    rings.push(Array.from({ length: n }, (_, i): V3 => [c[0] + r * Math.cos(ph) * Math.cos((2 * Math.PI * i) / n), c[1] + r * Math.cos(ph) * Math.sin((2 * Math.PI * i) / n), c[2] + r * Math.sin(ph)]))
  }
  part.loft(rings)
  const S: V3 = [c[0], c[1], c[2] - r], N: V3 = [c[0], c[1], c[2] + r]
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    poly(part, [rings[0][j], rings[0][i], S], [rings[0][i][0] - c[0], rings[0][i][1] - c[1], -r])
    const t = rings[rings.length - 1]
    poly(part, [t[i], t[j], N], [t[i][0] - c[0], t[i][1] - c[1], r])
  }
}
/** A box given by its centre, half sizes and a heading (radians, about z). */
function box(part: Part, c: V3, hx: number, hy: number, hz: number, th = 0, top: Part | null = part, bottom = true) {
  const ca = Math.cos(th), sa = Math.sin(th)
  const P = (x: number, y: number): XY => [c[0] + x * ca - y * sa, c[1] + x * sa + y * ca]
  const r = [P(-hx, -hy), P(hx, -hy), P(hx, hy), P(-hx, hy)]
  prism(part, r, c[2] - hz, c[2] + hz, top, bottom)
}

// ===== Faces =================================================================
/** A wall face from a to b (ccw ring order); s runs along it, d out of it. */
function face(a: XY, b: XY, ARC: number) {
  const Lf = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / Lf, (b[1] - a[1]) / Lf], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  const N: V3 = [o[0], o[1], 0]
  const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.06) =>
    poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
  const arch = (s: number, w: number, h0: number, spring: number, d: number): V3[] => {
    const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
    for (let i = 0; i <= ARC; i++) pts.push(P(s + (w / 2) * Math.cos((Math.PI * i) / ARC), spring + (w / 2) * Math.sin((Math.PI * i) / ARC), d))
    return pts
  }
  const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.06) => poly(part, arch(s, w, h0, spring, d), N)
  /** A box proud of the face: front, ends, top and underside. */
  const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, top: Part | null = part, bottom = true, d0 = 0, back = false) => {
    const [p, q] = [s - w / 2, s + w / 2]
    poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
    if (back) poly(part, [P(p, h0, d0), P(q, h0, d0), P(q, h1, d0), P(p, h1, d0)], [-N[0], -N[1], 0])
    poly(part, [P(p, h0, d0), P(p, h0, d), P(p, h1, d), P(p, h1, d0)], [-t[0], -t[1], 0])
    poly(part, [P(q, h0, d0), P(q, h0, d), P(q, h1, d), P(q, h1, d0)], [t[0], t[1], 0])
    if (top) poly(top, [P(p, h1, d0), P(q, h1, d0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
    if (bottom) poly(part, [P(p, h0, d0), P(q, h0, d0), P(q, h0, d), P(p, h0, d)], [0, 0, -1])
  }
  return { a, b, L: Lf, t, o, P, N, quad, arch, arched, block }
}
type Face = ReturnType<typeof face>

// ===== Lettering ==============================================================
/** "ATLANTIC" in a plain geometric sans, cap height 1; returns paths and the width. */
function atlantic(): { paths: Pt[][]; width: number } {
  const pen = new Pen(), sw = 0.2, gap = 0.2
  let x = 0
  const A = () => { const w = 0.95; pen.moveTo([x + sw / 2, sw / 2]).lineTo([x + w / 2, 1 - sw / 2]).lineTo([x + w - sw / 2, sw / 2]); pen.moveTo([x + 0.27, 0.36]).lineTo([x + w - 0.27, 0.36]); x += w + gap }
  const T = () => { const w = 0.8; pen.moveTo([x, 1 - sw / 2]).lineTo([x + w, 1 - sw / 2]); pen.moveTo([x + w / 2, 1 - sw / 2]).lineTo([x + w / 2, 0]); x += w + gap }
  const L = () => { const w = 0.62; pen.moveTo([x + sw / 2, 1]).lineTo([x + sw / 2, sw / 2]).lineTo([x + w, sw / 2]); x += w + gap }
  const N = () => { const w = 0.78; pen.moveTo([x + sw / 2, 0]).lineTo([x + sw / 2, 1 - sw / 2]).lineTo([x + w - sw / 2, sw / 2]).lineTo([x + w - sw / 2, 1]); x += w + gap }
  const I = () => { pen.moveTo([x + sw / 2, 0]).lineTo([x + sw / 2, 1]); x += sw + gap }
  const C = () => {
    const w = 0.86, c: Pt = [x + w / 2, 0.5], rx = w / 2 - sw / 2, ry = 0.5 - sw / 2, a0 = Math.PI / 4, a1 = 2 * Math.PI - Math.PI / 4, n = 10
    pen.moveTo([c[0] + rx * Math.cos(a0), c[1] + ry * Math.sin(a0)])
    for (let i = 1; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; pen.lineTo([c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)]) }
    x += w + gap
  }
  A(); T(); L(); A(); N(); T(); I(); C()
  return { paths: pen.paths, width: x - gap }
}

// ===== The model =============================================================
function build(detail: boolean) {
  const pl = new Part(), wl = new Part(), cu = new Part(), roof = new Part(), win = new Part(), sign = new Part()
  const ARC = detail ? 8 : 5
  const F = (a: XY, b: XY) => face(a, b, ARC)
  const CYL = detail ? 12 : 8

  // ---- the corner arc -------------------------------------------------------
  const NARC = detail ? 24 : 14
  const arcPts = (r: number, a0 = A1, a1 = A2, n = NARC): XY[] => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [RC[0] + r * Math.cos(a), RC[1] + r * Math.sin(a)] as XY })
  const arc = arcPts(RR)
  const AP = (a: number, h: number, d = 0): V3 => [RC[0] + (RR + d) * Math.cos(a), RC[1] + (RR + d) * Math.sin(a), h]
  /** A panel on the curved wall from angle a0 to a1, d proud. */
  function arcPanel(part: Part, a0: number, a1: number, h0: number, h1: number, d = 0.06, top?: (a: number) => number) {
    const step = (A2 - A1) / NARC, as: number[] = [a0]
    for (let k = Math.ceil((a0 - A1) / step + 1e-6); A1 + k * step < a1 - 1e-6; k++) as.push(A1 + k * step)
    as.push(a1)
    for (let i = 0; i < as.length - 1; i++) {
      const p = as[i], q = as[i + 1], m = (p + q) / 2
      const hp = top ? top(p) : h1, hq = top ? top(q) : h1
      poly(part, [AP(p, h0, d), AP(q, h0, d), AP(q, hq, d), AP(p, hp, d)], [Math.cos(m), Math.sin(m), 0])
    }
  }

  // the drum: the corner arc in front, the roof's arc behind, so their edges meet
  const R2a = Math.PI - Math.acos((XU - RC[0]) / -RR) // where the upper lake wall meets the corner circle
  const drumArc = arcPts(RR, R2a, A2 - 2 * Math.PI, detail ? 24 : 16) // round the back of the drum, clockwise
  const drumRing: XY[] = [...arc, ...[...drumArc].reverse().slice(1, -1), ...arcPts(RR, R2a, A1, 4).slice(0, -1)]

  // ---- the body ---------------------------------------------------------------
  // W: the outer walls, counter-clockwise, from the north end's back corner
  const W: XY[] = [
    [-14.34, 48.41], [-23.58, 48.72], [-33.6, 48.2], [-33.6, PN1], [XF, PN1], [XF, PN0], [XU, PN0],
    [XU, C1], [XC, C1], [XC, C0], [XU, C0], [XU, PS0], [XF, PS0],
    ...arc, HEND, ...BACK, [-14.13, 40.76],
  ]
  walls(wl, W, 0, H_EAVE)
  // the two-storey base before the middle, with its terrace
  {
    const f = F([XB, PN0], [XB, PS0])
    poly(wl, [f.P(0, 0), f.P(f.L, 0), f.P(f.L, H_BASE), f.P(0, H_BASE)], f.N)
    poly(roof, [[XB, PN0, H_BASE], [XB, PS0, H_BASE], [XU, PS0, H_BASE], [XU, PN0, H_BASE]], [0, 0, 1])
  }
  // the north end's flat copper roof
  cap(cu, [[-14.11, PN1], [-14.13, 40.76], [-14.34, 48.41], [-23.58, 48.72], [-33.6, 48.2], [-33.6, PN1]], H_EAVE)

  // ---- the main roof: copper slopes on the street sides, flat top, courtyard ----
  {
    // eave ring E (ccw) and the matching inset ring I at the flat top
    const E: XY[] = [[-14.11, PN1], [XU, PN1], ...drumArc, HEND, ...BACK]
    const din: number[] = E.map((_, i) => (i < 2 + drumArc.length ? ROOF_IN : 0)) // edge i: E[i] -> E[i+1]
    din[1 + drumArc.length] = ROOF_IN // the last arc point -> Holzdamm's end: Holzdamm
    // inset vertices: intersection of the offset lines of edges i-1 and i
    const n = E.length
    const line = (i: number) => {
      const a = E[i], b = E[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nl: XY = [-t[1], t[0]]
      return { p: [a[0] + nl[0] * din[i], a[1] + nl[1] * din[i]] as XY, t }
    }
    const meet = (i: number): XY => {
      const L0 = line((i + n - 1) % n), L1 = line(i)
      const d = L0.t[0] * L1.t[1] - L0.t[1] * L1.t[0]
      if (Math.abs(d) < 1e-9) return L1.p
      const s = ((L1.p[0] - L0.p[0]) * L1.t[1] - (L1.p[1] - L0.p[1]) * L1.t[0]) / d
      return [L0.p[0] + L0.t[0] * s, L0.p[1] + L0.t[1] * s]
    }
    const I: XY[] = E.map((_, i) => meet(i))
    // the drum's back: its offset circle (radius RR + ROOF_IN) between the lake and Holzdamm insets
    const RO = RR + ROOF_IN
    const lakeX = XU + ROOF_IN, aLake = Math.acos((lakeX - RC[0]) / RO)
    const vHz = (p: XY) => (p[0] - HEND[0]) * VH[0] + (p[1] - HEND[1]) * VH[1]
    const vC = vHz(RC), aOff = Math.asin((ROOF_IN - vC) / RO) // angle from UH of the Holzdamm inset's meeting point
    const aHz = Math.atan2(UH[1], UH[0]) + aOff
    const onC = (a: number): XY => [RC[0] + RO * Math.cos(a), RC[1] + RO * Math.sin(a)]
    for (let k = 0; k < drumArc.length; k++) {
      const a = Math.atan2(drumArc[k][1] - RC[1], drumArc[k][0] - RC[0])
      I[2 + k] = a >= aLake ? onC(aLake) : a <= aHz ? onC(aHz) : onC(a)
    }
    // slopes and walls between E (at the eave) and I (at the flat top)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const q: V3[] = [[E[i][0], E[i][1], H_EAVE], [E[j][0], E[j][1], H_EAVE], [I[j][0], I[j][1], H_TOP], [I[i][0], I[i][1], H_TOP]]
      const t: XY = [E[j][0] - E[i][0], E[j][1] - E[i][1]]
      const out: V3 = [t[1], -t[0], din[i] > 0 ? Math.hypot(t[0], t[1]) * (ROOF_IN / (H_TOP - H_EAVE)) : 0]
      // split into two triangles (the quad may be a triangle or slightly warped)
      poly(din[i] > 0 ? cu : pl, [q[0], q[1], q[2]], out)
      poly(din[i] > 0 ? cu : pl, [q[0], q[2], q[3]], out)
    }
    // the flat top with the courtyard roofs' opening
    const dedup = I.filter((p, i) => Math.hypot(p[0] - I[(i + n - 1) % n][0], p[1] - I[(i + n - 1) % n][1]) > 1e-4)
    cap(roof, bridge(dedup, HOLE), H_TOP)
    // the brown roofs falling to the light well, its walls
    for (let i = 0; i < 4; i++) {
      const a = HOLE[i], b = HOLE[(i + 1) % 4], c = RIM[(i + 1) % 4], d = RIM[i]
      const t: XY = [b[0] - a[0], b[1] - a[1]]
      poly(roof, [[a[0], a[1], H_TOP], [b[0], b[1], H_TOP], [c[0], c[1], H_RIM], [d[0], d[1], H_RIM]], [-t[1], t[0], 4])
    }
    walls(wl, [...RIM].reverse(), 0, H_RIM)
  }

  // ---- pavilion roofs ---------------------------------------------------------
  hip(cu, rect(XF, -19.7, PN0, PN1), H_EAVE, H_PAV - H_EAVE)
  hip(cu, rect(XF, -19.7, T1[1], PS0), H_EAVE, H_PAV - H_EAVE)
  {
    const q = (u: number, v: number): XY => [T2[0] + u * UH[0] + v * VH[0], T2[1] + u * UH[1] + v * VH[1]]
    hip(cu, [q(0, 0), q(13.7, 0), q(13.7, 15.6), q(0, 15.6)], H_EAVE, H_PAV - H_EAVE)
  }
  // the raised centre: the letters' pedestal and the steep hipped roof
  hip(cu, rect(XC + 1.4, -21.0, C0, C1), H_EAVE, 28.6 - H_EAVE)
  prism(pl, rect(XC, XC + 1.4, C0, C1), H_EAVE, 24.4)
  if (detail) {
    // the centre's attic: a coping under the letters, end piers, and sunk panels between the bays' axes
    const fa = F([XC, C1], [XC, C0])
    fa.block(pl, fa.L / 2, fa.L + 0.3, 24.15, 24.4, 0.22, pl, true, 0)
    for (const s0 of [0.35, fa.L - 0.35]) fa.block(pl, s0, 0.7, H_COR, 24.15, 0.16, pl, false, 0)
    for (const s0 of [2.4, 6.0, 9.6]) fa.block(pl, s0, 2.6, 22.75, 23.95, 0.08, pl, true, 0)
  }
  if (detail) for (const s of [-1, 1]) {
    const p: XY = [(XC + 1.4 - 21.0) / 2, YAX + s * 1.2]
    cyl(cu, p, 0.12, 0.08, 28.4, 29.8, 6, cu)
    sphere(cu, [p[0], p[1], 30.0], 0.22, 8, 5)
  }

  // ---- the corner drum: attic, sign, sculpture, globe --------------------------
  prism(pl, drumRing, H_EAVE, H_DRUM, roof)
  {
    // the sculpture group, on the corner's bisector
    const dir: XY = [Math.cos(AMID), Math.sin(AMID)], tan: XY = [-dir[1], dir[0]]
    const gc: XY = [RC[0] + dir[0] * 2.4, RC[1] + dir[1] * 2.4]
    const th = Math.atan2(tan[1], tan[0])
    box(pl, [gc[0], gc[1], H_DRUM + 0.25], 2.2, 0.95, 0.25, th, pl, false) // plinth
    cyl(pl, gc, 0.55, 0.75, H_DRUM + 0.5, 25.75, CYL, pl) // cradle
    sphere(pl, [gc[0], gc[1], 26.75], 1.15, detail ? 16 : 10, detail ? 10 : 7)
    if (detail) {
      // the globe's white ribs: meridians and parallels as thin rings
      const rr = 1.19
      for (let k = 0; k < 6; k++) {
        const az = (Math.PI * k) / 6
        const ring: V3[] = Array.from({ length: 16 }, (_, i) => { const ph = (2 * Math.PI * i) / 16; return [gc[0] + rr * Math.cos(ph) * Math.cos(az), gc[1] + rr * Math.cos(ph) * Math.sin(az), 26.75 + rr * Math.sin(ph)] as V3 })
        for (let i = 0; i < 16; i++) {
          const a = ring[i], b = ring[(i + 1) % 16], w: V3 = [-Math.sin(az) * 0.05, Math.cos(az) * 0.05, 0]
          poly(pl, [[a[0] - w[0], a[1] - w[1], a[2]], [b[0] - w[0], b[1] - w[1], b[2]], [b[0] + w[0], b[1] + w[1], b[2]], [a[0] + w[0], a[1] + w[1], a[2]]], [(a[0] + b[0]) / 2 - gc[0], (a[1] + b[1]) / 2 - gc[1], (a[2] + b[2]) / 2 - 26.75])
          poly(pl, [[a[0] - w[0], a[1] - w[1], a[2]], [b[0] - w[0], b[1] - w[1], b[2]], [b[0] + w[0], b[1] + w[1], b[2]], [a[0] + w[0], a[1] + w[1], a[2]]], [-((a[0] + b[0]) / 2 - gc[0]), -((a[1] + b[1]) / 2 - gc[1]), -((a[2] + b[2]) / 2 - 26.75)])
        }
      }
      for (const lat of [-0.55, 0, 0.55]) {
        const rz = 26.75 + rr * Math.sin(lat), rh = rr * Math.cos(lat)
        cyl(pl, gc, rh + 0.04, rh + 0.04, rz - 0.05, rz + 0.05, 16, null)
      }
    }
    // the two seated figures with garlands, facing out to the corner
    for (const s of [-1, 1]) {
      const fc: XY = [gc[0] + tan[0] * s * 1.45, gc[1] + tan[1] * s * 1.45]
      const P = (a: number, b: number): XY => [fc[0] + tan[0] * s * a + dir[0] * b, fc[1] + tan[1] * s * a + dir[1] * b]
      // lap and legs reaching outwards, torso, head
      const lap = P(0.35, 0.15)
      box(pl, [lap[0], lap[1], H_DRUM + 0.5 + 0.3], 0.7, 0.42, 0.3, th)
      const tor = P(-0.1, -0.05)
      box(pl, [tor[0], tor[1], H_DRUM + 0.5 + 0.6 + 0.45], 0.28, 0.24, 0.45, th)
      sphere(pl, [tor[0], tor[1], H_DRUM + 0.5 + 1.5 + 0.2], 0.2, detail ? 10 : 6, detail ? 6 : 4)
      if (detail) {
        const sh = P(-0.35, 0.05) // the arm towards the globe
        box(pl, [sh[0], sh[1], H_DRUM + 0.5 + 1.15], 0.28, 0.11, 0.12, th)
        const ft = P(1.0, 0.35) // the shins down the plinth's front
        box(pl, [ft[0], ft[1], H_DRUM + 0.5 + 0.2], 0.12, 0.35, 0.2, th)
        // the garland hanging over the plinth's front
        const g0 = P(0.2, 0.95)
        box(pl, [g0[0], g0[1], H_DRUM + 0.1], 0.45, 0.1, 0.22, th)
      }
    }
  }

  // ---- facades ------------------------------------------------------------------
  type Bay = { s: number; kind?: 'blind' | 'narrow' | 'door' | 'arcade' }
  const FR = 0.18 // the white surround's width
  /** A framed window: white surround 6 cm proud, glass 12 cm, (detail) sill, mullion and transom. */
  function wnd(f: Face, s: number, w: number, h0: number, h1: number, d0: number, arch = false, sill = true) {
    if (arch) {
      f.arched(pl, s, w + 2 * FR, h0 - FR, h1 - w / 2, d0 + 0.06)
      f.arched(win, s, w, h0, h1 - w / 2, d0 + 0.12)
    } else {
      f.quad(pl, s, w + 2 * FR, h0 - FR, h1 + FR, d0 + 0.06)
      f.quad(win, s, w, h0, h1, d0 + 0.12)
    }
    if (!detail) return
    const ht = arch ? h1 - w / 2 : h0 + (h1 - h0) * 0.68
    f.quad(pl, s, 0.08, h0, ht, d0 + 0.18)
    f.quad(pl, s, w, ht, ht + 0.08, d0 + 0.18)
    if (sill) f.block(pl, s, w + 2 * FR + 0.2, h0 - FR - 0.14, h0 - FR, d0 + 0.18, pl, true, d0)
  }
  /** (detail) A stone balcony rail before a window: slab, coping and five bars. */
  function rail(f: Face, s: number, w: number, z: number, d0: number) {
    const L = w + 0.5
    f.block(pl, s, L, z - 0.12, z, d0 + 0.42, pl, true, d0)
    f.block(pl, s, L, z + 0.68, z + 0.78, d0 + 0.42, pl, true, d0 + 0.18)
    for (let k = 0; k < 5; k++) f.block(pl, s - L / 2 + 0.1 + ((L - 0.2) * k) / 4, 0.08, z, z + 0.68, d0 + 0.36, null, false, d0 + 0.28, true)
  }
  /** Windows of one face: base rows (ground, first) and/or upper rows. */
  function bays(f: Face, list: Bay[], base: boolean, upper: boolean, d0 = 0) {
    for (const b of list) {
      const w = b.kind === 'narrow' ? 0.8 : 1.9
      if (base) {
        if (b.kind === 'door') {
          f.arched(pl, b.s, 2.6, 0, 4.9 - 1.3, d0 + 0.06)
          f.arched(win, b.s, 2.0, 0, 4.6 - 1.0, d0 + 0.12)
        } else if (b.kind === 'arcade') {
          // Holzdamm's ground floor: a square window under a tall arched one
          wnd(f, b.s, 1.8, 1.0, 4.2, d0)
          wnd(f, b.s, 2.2, 5.2, 8.6, d0, true, false)
        } else {
          const wg = b.kind === 'narrow' ? 0.8 : 1.8
          wnd(f, b.s, wg, G0, G1, d0, true, false)
        }
        if (b.kind !== 'blind' && b.kind !== 'arcade') wnd(f, b.s, w, F10, F11, d0)
      }
      if (upper && b.kind !== 'blind') {
        if (detail) {
          wnd(f, b.s, w, F20, F21, d0)
          wnd(f, b.s, w, F30, F31, d0)
        } else wnd(f, b.s, w, F20, F31, d0)
        wnd(f, b.s, w, F40, F41, d0)
        if (detail && b.kind !== 'narrow') for (const z of [F20, F30, F40]) rail(f, b.s, w, z, d0) // French balconies
        // (detail) a cornice over the first upper row
        if (detail) f.block(pl, b.s, w + 2 * FR + 0.3, F21 + FR, F21 + FR + 0.22, d0 + 0.22, pl, true, d0)
      }
    }
    // (detail) white pilaster strips between the upper bays, where the bays are wide enough
    if (detail && upper) {
      const ss = list.map((b) => b.s).sort((a, b) => a - b)
      for (let i = 0; i < ss.length - 1; i++) if (ss[i + 1] - ss[i] > 3.3) f.block(pl, (ss[i] + ss[i + 1]) / 2, 0.5, H_BASE + 0.6, 21.9, d0 + 0.08, null, false, d0)
    }
  }
  const sym = (d: number[]) => d.flatMap((x) => (x === 0 ? [0] : [x, -x]))
  const pavB: Bay[] = [{ s: 3.3 }, { s: 6.2, kind: 'blind' }, { s: 9.1 }]
  // lake front
  bays(F([XF, PN1], [XF, PN0]), pavB, true, true)
  bays(F([XF, PS0], [XF, T1[1]]), pavB, true, true)
  const midD = [8.3, 11.8, 15.4, 19.1]
  bays(F([XU, PN0], [XU, C1]), [...midD.map((d) => ({ s: 24.35 - d })), { s: 1.55, kind: 'narrow' as const }], false, true)
  bays(F([XU, C0], [XU, PS0]), [...midD.map((d) => ({ s: d - 6.0 })), { s: 16.8, kind: 'narrow' as const }], false, true)
  bays(F([XC, C1], [XC, C0]), [{ s: 2.4 }, { s: 6.0 }, { s: 9.6 }], false, true)
  {
    const fb = F([XB, PN0], [XB, PS0])
    const ds = sym([0, 3.6, ...midD])
    bays(fb, [...ds.map((d) => ({ s: 24.35 - d })), { s: 24.35 - 22.8, kind: 'narrow' as const }, { s: 24.35 + 22.8, kind: 'narrow' as const }], true, false)
  }
  // Holzdamm
  const fh = F(T2, HEND)
  {
    const list: Bay[] = [{ s: 3.95 }, { s: 6.85, kind: 'blind' }, { s: 9.75 }, { s: 16.3 }, { s: 20.1, kind: 'door' }, { s: 23.9 }]
    for (let k = 0; k < 15; k++) list.push({ s: 29.5 + 3.65 * k, kind: k === 10 ? 'door' : 'arcade' })
    bays(fh, list, true, true)
  }
  // the corner: three bays round the curve
  {
    const aw = (w: number) => w / 2 / RR
    for (const k of [-1, 0, 1]) {
      const a = AMID + k * 0.57
      const rg = 0.9 + FR
      arcPanel(pl, a - aw(2 * rg), a + aw(2 * rg), G0 - FR, G1 - 0.9, 0.06, (x) => G1 - 0.9 + Math.sqrt(Math.max(0, rg * rg - (RR * (x - a)) ** 2)))
      arcPanel(win, a - aw(1.8), a + aw(1.8), G0, G1 - 0.9, 0.12, (x) => G1 - 0.9 + Math.sqrt(Math.max(0, 0.81 - (RR * (x - a)) ** 2)))
      for (const [z0, z1] of detail ? [[F10, F11], [F20, F21], [F30, F31], [F40, F41]] : [[F10, F11], [F20, F31], [F40, F41]]) {
        arcPanel(pl, a - aw(1.5 + 2 * FR), a + aw(1.5 + 2 * FR), z0 - FR, z1 + FR, 0.06)
        arcPanel(win, a - aw(1.5), a + aw(1.5), z0, z1, 0.12)
      }
    }
    // giant columns on the second and third floors: pairs at the ends, singles between
    for (const a of [A1 + 0.1, A1 + 0.19, AMID - 0.285, AMID + 0.285, A2 - 0.19, A2 - 0.1]) {
      const p = AP(a, 0, 0.42)
      cyl(pl, [p[0], p[1]], 0.3, 0.27, 9.45, H_STR, CYL, null)
      if (detail) box(pl, [p[0], p[1], H_STR - 0.2], 0.4, 0.4, 0.2, a)
    }
  }
  // bands round the street faces
  const SUP: XY[] = [[-33.6, 48.2], [-33.6, PN1], [XF, PN1], [XF, PN0], [XU, PN0], [XU, C1], [XC, C1], [XC, C0], [XU, C0], [XU, PS0], [XF, PS0], ...arc, HEND]
  const SLO: XY[] = [[-33.6, 48.2], [-33.6, PN1], [XF, PN1], [XF, PN0], [XB, PN0], [XB, PS0], [XF, PS0], ...arc, HEND]
  strip(pl, SUP, 0, 0.5, 21.9, H_COR) // main cornice
  strip(pl, SUP, 0, 0.3, H_STR, H_STR + 0.45) // string course under the top floor (the corner's balcony)
  strip(pl, SLO, 0, 0.4, 8.95, 9.5) // the base's cornice, the corner's balcony
  strip(pl, SLO, 0, 0.12, 0, 0.7) // plinth
  if (detail) {
    strip(pl, SLO, 0, 0.15, 4.95, 5.25)
    // pedestals on the attic over the piers, and the balcony balustrade on the corner
    const ped = (f: Face, ss: number[]) => { for (const s of ss) f.block(pl, s, 0.6, H_COR, H_EAVE + 0.45, 0.32, pl, false) }
    ped(F([XU, PN0], [XU, C1]), [0.6, 3.4, 7.1, 10.7, 14.3, 17.75])
    ped(F([XU, C0], [XU, PS0]), [0.6, 4.05, 7.6, 11.25, 14.95, 17.75])
    ped(F([XF, PN1], [XF, PN0]), [0.3, 12.1])
    ped(F([XF, PS0], [XF, T1[1]]), [0.3])
    ped(fh, [13.7, ...Array.from({ length: 16 }, (_, k) => 27.68 + 3.65 * k)])
  }

  // ---- the terrace balustrade and the lake portico -----------------------------
  {
    const PX = -36.05
    const line: XY[] = [[XB, PN0], [XB, C1 + 0.2], [PX, C1 + 0.2], [PX, C0 - 0.2], [XB, C0 - 0.2], [XB, PS0]]
    if (!detail) strip(pl, line, -0.3, 0, H_BASE, H_BASE + 1.0, { back: true })
    else balusters(line, H_BASE, H_BASE + 1.0)
    // portico: entablature and four columns
    poly(roof, [[PX, C1 + 0.2, H_BASE], [PX, C0 - 0.2, H_BASE], [XB, C0 - 0.2, H_BASE], [XB, C1 + 0.2, H_BASE]], [0, 0, 1])
    const fp = F([PX, C1 + 0.2], [PX, C0 - 0.2])
    fp.block(pl, fp.L / 2, fp.L, 8.4, H_BASE, 0.0, null, true, -(XB - PX), false)
    for (const d of [-5.7, -1.9, 1.9, 5.7]) {
      cyl(pl, [PX + 0.55, YAX + d], 0.36, 0.32, 0.5, 8.4, CYL, null)
      box(pl, [PX + 0.55, YAX + d, 0.25], 0.45, 0.45, 0.25, 0, pl, false)
      if (detail) box(pl, [PX + 0.55, YAX + d, 8.25], 0.45, 0.45, 0.15)
    }
    if (detail) for (const d of [-22.8, -19.1, -15.4, -11.8, -8.3, 8.3, 11.8, 15.4, 19.1, 22.8, -5.7, 5.7]) {
      const x = Math.abs(d) < 6 ? PX + 0.15 : XB - 0.15
      cyl(pl, [x, YAX + d], 0.16, 0.24, H_BASE + 1.0, H_BASE + 1.55, 8, pl) // urns
      sphere(pl, [x, YAX + d, H_BASE + 1.75], 0.2, 8, 5)
    }
  }
  /** A balustrade along a polyline (out = right): plinth, coping, balusters (detail). */
  function balusters(line: XY[], z0: number, z1: number) {
    strip(pl, line, -0.3, 0, z0, z0 + 0.2, { back: true })
    strip(pl, line, -0.34, 0.04, z1 - 0.18, z1, { back: true })
    for (let i = 0; i < line.length - 1; i++) {
      const f = F(line[i], line[i + 1]), n = Math.max(2, Math.round(f.L / 0.45))
      for (let k = 0; k < n; k++) f.block(pl, (f.L * (k + 0.5)) / n, 0.16, z0 + 0.2, z1 - 0.18, -0.07, null, false, -0.23, true)
    }
  }

  // ---- the Holzdamm portico and canopies -----------------------------------------
  {
    const sc = 20.1, out = 2.9
    fh.block(pl, sc, 13.0, 8.6, 9.6, out, roof, true, 0)
    for (const ds of [-5.7, -1.9, 1.9, 5.7]) {
      const p = fh.P(sc + ds, 0, out - 0.55)
      fh.block(pl, sc + ds, 1.1, 0, 0.9, out - 0.0, pl, false, out - 1.1)
      cyl(pl, [p[0], p[1]], 0.46, 0.4, 0.9, 8.6, CYL, null)
      if (detail) { const q = fh.P(sc + ds, 0, out - 0.55); box(pl, [q[0], q[1], 8.42], 0.6, 0.6, 0.18, Math.atan2(UH[1], UH[0])) }
    }
    // the balcony's balustrade on top
    const bl: XY[] = [[fh.P(sc - 6.5, 0, 0)[0], fh.P(sc - 6.5, 0, 0)[1]], [fh.P(sc - 6.5, 0, out)[0], fh.P(sc - 6.5, 0, out)[1]], [fh.P(sc + 6.5, 0, out)[0], fh.P(sc + 6.5, 0, out)[1]], [fh.P(sc + 6.5, 0, 0)[0], fh.P(sc + 6.5, 0, 0)[1]]]
    if (detail) balusters(bl, 9.6, 10.6)
    else strip(pl, bl, -0.3, 0, 9.6, 10.6, { back: true })
    // the blue canopy over the doors (OSM way/643496803)
    fh.block(sign, sc, 6.6, 4.0, 4.6, 3.7, roof, true, 0)
    // the canopy at the far end (OSM way/643496802)
    fh.block(roof, 66.8, 7.0, 3.7, 4.1, 3.3, roof, true, 0)
    for (const ds of [-3.2, 3.2]) { const p = fh.P(66.8 + ds, 0, 3.1); cyl(roof, [p[0], p[1]], 0.08, 0.08, 0, 3.7, 6, null) }
  }

  // ---- the ATLANTIC letters ----------------------------------------------------
  {
    const { paths, width } = atlantic()
    const k = 1.6, depth = 0.25 / k
    // on the centre, standing free on the pedestal, facing the lake
    strokes(sign, paths, { width: 0.2, depth, back: true, place: (u, v, w) => [XC + 0.7 - (w - depth / 2) * k, YAX + (width / 2 - u) * k, 24.4 + v * k] })
    // round the corner drum's attic
    const Rl = RR - 0.04
    strokes(sign, paths, { width: 0.2, depth, place: (u, v, w) => { const a = AMID + ((u - width / 2) * k) / Rl; return [RC[0] + (Rl + w * k) * Math.cos(a), RC[1] + (Rl + w * k) * Math.sin(a), 23.15 + v * k] } })
  }

  // ---- detail-only roof furniture ------------------------------------------------
  if (detail) {
    // plant on the flat roofs
    box(pl, [-9.0, 19.5, H_TOP + 0.7], 2.6, 2.0, 0.7, Math.atan2(UH[1], UH[0]))
    box(pl, [41.5, -9.5, H_TOP + 0.7], 3.0, 2.2, 0.7, Math.atan2(UH[1], UH[0]))
    for (const p of [[2.0, 22.0], [20.0, 26.5], [44.0, 5.0]] as XY[]) box(roof, [p[0], p[1], H_TOP + 0.9], 0.45, 0.45, 0.9)
  }

  return { pl, wl, cu, roof, win, sign }
}

// ===== Materials ==============================================================
/** Floodlit street faces: the lake front, the corner and Holzdamm, not the back or the courtyard. */
const streetLight = (p: V3, n: V3) => {
  if (n[2] > 0.6) return 0
  const lake = -n[0], hz = -(n[0] * VH[0] + n[1] * VH[1])
  const vHz = (p[0] - HEND[0]) * VH[0] + (p[1] - HEND[1]) * VH[1]
  const nearFront = p[0] < XU + 1 || vHz < 1.5
  return nearFront && (lake > 0.3 || hz > 0.3) ? Math.max(0.45, 0.95 - 0.02 * p[2]) : 0
}
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.wl, material: { ...finish('atlantic-plaster', 0xece5d6), floodlight: streetLight } as MaterialSpec },
      { part: m.pl, material: { ...finish('atlantic-trim', 0xfbfaf6), floodlight: streetLight } as MaterialSpec },
      { part: m.cu, material: { ...finish('atlantic-copper', 0x93bea0) } },
      { part: m.roof, material: { ...finish('atlantic-roof', 0x8e8984) } },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.sign, material: { ...finish('neon-atlantic', 0x2f4f86) } },
    ]
    const name = detail ? 'hamburg-hotel-atlantic.detail' : 'hamburg-hotel-atlantic'
    const glb = writeGlb('hamburg-hotel-atlantic', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
