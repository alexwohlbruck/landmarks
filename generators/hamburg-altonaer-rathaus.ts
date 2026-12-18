/**
 * Altonaer Rathaus (Rathaus Altona), Platz der Republik 1, Hamburg-Altona:
 * the district town hall, made 1896-98 by Joseph Brix and Emil Brandt out of
 * the station building of 1844 (the terminus of the Christian VIII.
 * Ostseebahn to Kiel), parts of which survive in the south wing. A white
 * rendered neo-Renaissance block of four wings round a courtyard, three
 * storeys over a rusticated ground floor: original procedural geometry,
 * CC0-1.0.
 * bun generators/hamburg-altonaer-rathaus.ts
 * Writes models/hamburg-altonaer-rathaus.glb (Low) and
 * models/hamburg-altonaer-rathaus.detail.glb (High).
 *
 * Model frame: x east, y north, z up, metres, turned to the catalog bearing
 * 0.5 (the OSM edges run at 0.5 / 90.5 deg). Origin = the area centroid of
 * the OSM multipolygon relation/1161366 (outer way/75744844 less the
 * courtyard way/75744851): 9.935406 E, 53.547007 N.
 *
 * Identity. The assignment named OSM relation/8543214; that is the HVV bus
 * stop area "Rathaus Altona". The building is relation/1161366 (wikidata
 * Q444036, building=public, 3 levels, start_date 1898), and its anchor lies
 * about 60 m west of the assignment's point. The equestrian Kaiser-Wilhelm-
 * Denkmal (Gustav Eberlein, 1898) stands on the plaza in front of the north
 * portico, outside the outline: it is not part of this model (it could be
 * a landmark of its own). The north pediment carries no rider: its relief
 * is the genius leading the "Stadtschiff" by Karl Garbers and Ernst Barlach
 * (the plaque in "Das Rathaus von Altona"). There is no tower or cupola:
 * two attic pavilions with three small arched windows each flank the
 * pediment.
 *
 * What makes it the Altonaer Rathaus, and how each is drawn
 * 1. The north front on the Platz der Republik: a raised central block
 *    (34.4 m wide) with a giant Corinthian portico of four column pairs over
 *    a rusticated podium with three round-arched portals, three tall arched
 *    windows with balconies between the pairs and twin windows above, the
 *    entablature and a broad pediment with the relief, white sculpture
 *    groups at its ends, and the two attic pavilions rising over the main
 *    cornice.
 * 2. Long white three-storey wings: rusticated ground floor with arched
 *    windows, arched first-floor windows with aedicule hoods, rectangular
 *    second-floor windows, a frieze and a strong cornice with a thin
 *    verdigris coping (orthophoto), slightly projecting corner pavilions.
 * 3. The east front on Max-Brauer-Allee: a central risalit with giant
 *    pilasters and half columns, paired arched windows above, and a
 *    pediment with the arms between two lions and three statues on it.
 * 4. The south front: an 11-bay risalit whose middle is an open loggia of
 *    four columns under a lower attic storey with five twin windows.
 * 5. Low dark roofs over the four wings round the courtyard, the stair
 *    block projecting into the courtyard from the north wing.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: relation/1161366 with the
 *   outer way/75744844 and the courtyard way/75744851 (plan, risalits,
 *   corner pavilions, courtyard). No other building way lies inside it.
 *   OSM tags roof:shape=gabled: the orthophoto shows low hipped roofs, near
 *   flat, ridged along each wing (bright west and dark east slopes), which
 *   no street photo shows over the cornice; drawn as such.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm, "DOP Zeitreihe belaubt"),
 *   Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung
 *   2.0 (dl-de/by-2-0): the raised north block (34 x 14 m, flat roof), the
 *   courtyard and its stair block, the loggia's lower roof (12.8 x 3 m) on
 *   the south front, the verdigris coping on every cornice and on the east
 *   pediment, the hip lines, the roof colour. The east front's shadow on
 *   Max-Brauer-Allee gives eaves / (pediment + statue) = 0.77, which the
 *   heights below match. The LoD2-DE service (api.hamburg.de) answered 502
 *   or timed out on six tries, so no LoD2 height was used.
 * - Map terrain: Mapterhorn z15 via tools/terrain.ts (see Ground).
 * - Published (https://de.wikipedia.org/wiki/Altonaer_Rathaus and the
 *   plaque in front of it): 1896-98 by Joseph Brix and Emil Brandt, a
 *   conversion of the 1844 station; four-wing plan; pediment relief by
 *   Garbers and Barlach; badly damaged in the war, rebuilt.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Altonaer Rathaus am Platz der Republik", Pauli-Pirat, CC BY-SA 4.0 (north, far)
 *     https://commons.wikimedia.org/wiki/File:Altonaer_Rathaus_am_Platz_der_Republik.jpg
 *   "Hamburg Altona DS333n", "DS335n", "DS329n", AltSylt, CC BY-SA 4.0 (north; east front from the south-east)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Altona_DS333n.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Altona_DS335n.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Altona_DS329n.jpg
 *   "2020-12-30-Altonaer-Rathaus-Klopstockstr-Bezirksamt-Hamburg-Altona", Gunnar Klack, CC BY-SA 4.0 (south, frontal)
 *     https://commons.wikimedia.org/wiki/File:2020-12-30-Altonaer-Rathaus-Klopstockstr-Bezirksamt-Hamburg-Altona.jpg
 *   "Altonaer Rathaus 1", Kevin Kurek, CC BY-SA 4.0 (north-east, close)
 *     https://commons.wikimedia.org/wiki/File:Altonaer_Rathaus_1.jpg
 *   "Hamburg ratusz Altony", Andrzej Otrębski, CC BY-SA 4.0 (north-east)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_ratusz_Altony.jpg
 *   "Das Rathaus von Altona", Nico505Hamburg, CC BY-SA 4.0 (north frontal, 2017)
 *     https://commons.wikimedia.org/wiki/File:Das_Rathaus_von_Altona.jpg
 *   "Altonaer Rathaus", Dennis Mielke, CC BY-SA 4.0 (portico, close)
 *     https://commons.wikimedia.org/wiki/File:Altonaer_Rathaus.jpg
 *   "Rathaus Altona", Pauli-Pirat, CC BY-SA 4.0 (east risalit and pediment)
 *     https://commons.wikimedia.org/wiki/File:Rathaus_Altona.jpg
 *   "Hamburg Altona Rathaus E Pediment 8523 201802", Matthias Nonnenmacher, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Altona_Rathaus_E_Pediment_8523_201802.jpg
 *   "Hh-AltonaRathaus", Staro1, CC BY-SA 3.0 (north-east, 2006)
 *     https://commons.wikimedia.org/wiki/File:Hh-AltonaRathaus.jpg
 *   "Hamburg - Altona (15350319400)", Ştefan Jurcă, CC BY 2.0 (north, close)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Altona_(15350319400).jpg
 *   "Rathaus - panoramio (54)", hh oldman, CC BY 3.0 (south-east, night)
 *     https://commons.wikimedia.org/wiki/File:Rathaus_-_panoramio_(54).jpg
 * - Photos (Flickr via Openverse):
 *   "Altona Rathaus", HamburgerJung, CC BY-SA 2.0 (north front floodlit at night)
 *     https://www.flickr.com/photos/83248192@N00/113464971
 *   "Altonaer Rathaus zu Altonale", www.sommer-in-hamburg.de, CC BY 2.0 (courtyard, north side)
 *     https://www.flickr.com/photos/85574751@N00/19405658446
 * - Look-only (CC BY-NC-ND, not relied on for shape or colour):
 *   "ALTONA RATHAUS Parkseite", Reinhard_Schuldt, Flickr
 *     https://www.flickr.com/photos/47530140@N02/4447057385
 *   It is the only photo of the west (park) front found. The west front is
 *   therefore drawn plain from OSM and the orthophoto: the same storeys and
 *   bay rhythm as the east wings, its central risalit without the east's
 *   giant order or pediment (the orthophoto shows only a thin coping there,
 *   where the east risalit shows its copper-covered pediment roof).
 *
 * Measured / published / estimated
 * - Plan: OSM, checked on the orthophoto, lightly cleaned (jogs under
 *   0.5 m dropped). The loggia's lower roof and the stair block from the
 *   orthophoto.
 * - Heights, estimated from the frontal north photos "Das Rathaus von
 *   Altona" (camera about 68 m away, scaled by the central block's OSM width
 *   34.4 m, eye height 1.6 m) and "DS333n" (from about 120 m): main cornice
 *   (wings and central block) 18.0 m, attic pavilions 22.7 m, north
 *   pediment apex 23.0 m; the block's middle between the pavilions, behind
 *   the pediment, 20.9 m (estimated: the north-east photos show the
 *   pavilions as cubes standing clear of the pediment's back), the portico's podium
 *   7.0 m, entablature 16.2-17.8 m. Storeys: plinth to 0.9, ground floor
 *   windows 1.7-4.65, string course 6.0-6.45, first floor windows
 *   7.2-10.15, sill band 11.0-11.3, second floor windows 11.8-14.3, frieze
 *   15.0-16.4, cornice 16.8-17.9. The east pediment rises 3.3 m (same pitch
 *   as the north one; with its 1.8 m statue this gives the orthophoto's
 *   shadow ratio). The frontal south photo, scaled by the risalit's OSM
 *   width, reads the cornice about 1.5 m higher; it is probably a stitched
 *   panorama, and the north value was kept for all fronts (a doubt).
 * - Bays and windows from the photos of the north, east and south fronts;
 *   the column pairs' spacing from "Das Rathaus von Altona" (pairs 6.2 m
 *   apart). The west front and the courtyard (but for its north side) are
 *   in no evidence photo: regular bays, plain windows.
 * - Colours from the daylight photos: cool white render and brighter white
 *   trim (the building is white; the contrast comes from the windows, the
 *   grey-brown roof sampled from the orthophoto, the pale verdigris coping
 *   and the dark doors).
 * - Sculpture (relief, statues) as bold masses after the photos; their
 *   poses are simplified.
 * - Ground: the map's terrain is a surface model here: a hump of up to 8 m
 *   over the building and the park trees, falling to its lowest along the
 *   east wall (Max-Brauer-Allee), about 3 m under the north plaza, where
 *   the photos show level streets round the building. The map stands y = 0
 *   on the lowest ground under the plan (the east side), so the facades are
 *   built from a street datum LIFT = 3.0 m above y = 0 and the walls and
 *   plinth run down to y = 0 (see LIFT). terrain.ts check: the base ok; the
 *   west plinth's top buried by up to 0.46 m under the drawn park ground.
 *   Elevation 0.
 * - Night: "Altona Rathaus" (HamburgerJung) shows the north front floodlit
 *   from below; it carries _FLOODLIGHT, brightest at the portals. Windows
 *   glow; the doors are `entrance`.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Heights (above the street datum) ======================================
const E = 18.0 // main cornice top / roof edge
const TOP = 22.7 // the attic pavilions' roof
const TOPC = 20.9 // the central block's roof between them, behind the pediment
const PED = 23.0 // north pediment apex
const PODIUM = 7.0 // top of the portico's podium (the balconies)
const ENT0 = 16.2, ENT1 = 17.8 // portico entablature
const E2 = 16.7 // the south loggia's attic top
const LG0 = 6.45, LG1 = 11.0 // the south loggia's floor and ceiling
const ANNEX = 11.0 // the stair block in the courtyard
const RISE = 1.3 // the low hipped roofs over the wings
/**
 * The street datum over y = 0. The map's terrain (filled, as the map draws
 * it) stands 0 to 0.3 m over the lowest point along the east wall, about
 * 3.0-3.3 m at the north portals and up to 4.4 m along the middle of the
 * west front (park trees in a surface model). Every point above the ground
 * is lifted by this and the walls and plinth stretch down to y = 0, so the
 * portals meet the plaza; the east front stands on a 3 m plain base and the
 * west plinth's top is buried by up to 0.46 m (terrain.ts check).
 */
const LIFT = 3.0

// Floors of the fronts.
const F = { gf: [1.7, 3.9], f1: [7.2, 9.4], f2: [11.8, 14.3] }

// ===== Plan (model frame, OSM) ===============================================
// The outer wall ring, clockwise as OSM draws it; the portico (y 35.5-37.5)
// and the loggia (x -6.1..6.7 on y = -38.2) included.
const PORTICO: XY[] = [[-11.2, 35.5], [-11.2, 37.5], [9.9, 37.5], [9.9, 35.5]]
const EAST: XY[] = [
  [16.5, 35.5], [16.5, 31.4], [30.3, 31.4], [30.3, 30.2], [31.9, 30.2], [31.9, 21.7], [29.9, 21.7],
  [29.9, 5.4], [32.7, 5.4], [32.7, -8.7], [30.4, -8.7],
  [30.4, -24.9], [32.3, -24.9], [32.3, -33.0], [31.3, -33.0], [31.3, -34.1], [20.7, -34.1], [20.7, -38.2],
]
const LOGGIA_X0 = -6.1, LOGGIA_X1 = 6.7, LOGGIA_DEPTH = 3.0
const WEST: XY[] = [
  [-20.1, -38.2], [-20.1, -34.5], [-30.7, -34.5], [-30.7, -33.2], [-32.0, -33.2], [-32.0, -25.4], [-30.2, -25.4],
  [-30.2, -8.8], [-33.0, -8.8], [-33.0, 4.5], [-30.7, 4.5],
  [-30.7, 21.3], [-32.9, 21.3], [-32.9, 30.3], [-29.5, 30.3], [-29.5, 30.7], [-17.9, 30.7], [-17.9, 35.5],
]
const area = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const orient = (r: XY[], ccw: boolean) => ((area(r) > 0) === ccw ? r : [...r].reverse())
/** Walls below the podium top: the portico included. */
const RING_LOW = orient([...PORTICO, ...EAST, [LOGGIA_X1, -38.2], [LOGGIA_X0, -38.2], ...WEST], true)
/** Walls and bands above the podium: the central block's front straight. */
const RING_MID = orient([...EAST, [LOGGIA_X1, -38.2], [LOGGIA_X0, -38.2], ...WEST], true)
/** The roof edge: the loggia's lower attic cut out. */
const RING_TOP = orient([...EAST, [LOGGIA_X1, -38.2], [LOGGIA_X1, -38.2 + LOGGIA_DEPTH], [LOGGIA_X0, -38.2 + LOGGIA_DEPTH], [LOGGIA_X0, -38.2], ...WEST], true)
/** The courtyard, clockwise, so its walls face into it. Its north side runs behind the stair block. */
const HOLE = orient([
  [-13.3, -20.2], [-13.3, 12.6], [-20.0, 12.6], [-20.0, 16.8], [18.6, 16.8], [18.6, 12.7], [12.2, 12.7], [12.2, -19.8],
  [19.3, -19.8], [19.3, -21.5], [16.1, -21.5], [16.1, -24.3], [-19.4, -24.3], [-19.4, -20.2],
], false)
/** The raised central block of the north front. */
const BLOCK = { x0: -17.9, x1: 16.5, y0: 21.5, y1: 35.5 }
const AX = -0.65 // the portico's axis
const PED_HALF = 11.1 // the pediment's half span
/** The stair block projecting into the courtyard. */
const STAIR = { x0: -8.5, x1: 7.2, y0: 9.6, y1: 16.8 }

// ===== Geometry helpers ======================================================
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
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
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

function build(detail: boolean) {
  const wall = new Part(), trim = new Part(), roof = new Part(), cu = new Part(), win = new Part(), door = new Part()
  const ARC = detail ? 8 : 4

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
  /** Walls along a ring from z0 to z1 (a number or one per edge), facing out (right of travel). */
  function walls(part: Part, ring: XY[], z0: number, z1: number | ((i: number) => number | null)) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      const top = typeof z1 === 'number' ? z1 : z1(i)
      if (top === null || top <= z0) return
      poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], top], [a[0], a[1], top]], [b[1] - a[1], a[0] - b[0], 0])
    })
  }
  /** A band round a ring: from offset o0 to o1 (out of the wall), z0 to z1; front, top and underside. */
  function band(part: Part, ring: XY[], o0: number, o1: number, z0: number, z1: number, opts: { top?: Part | null; bottom?: boolean; back?: boolean } = {}) {
    const A = offset(ring, o0), B = offset(ring, o1), n = ring.length
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = ring[i], b = ring[j]
      const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
      poly(part, [[B[i][0], B[i][1], z0], [B[j][0], B[j][1], z0], [B[j][0], B[j][1], z1], [B[i][0], B[i][1], z1]], out)
      if (opts.back) poly(part, [[A[i][0], A[i][1], z0], [A[j][0], A[j][1], z0], [A[j][0], A[j][1], z1], [A[i][0], A[i][1], z1]], [-out[0], -out[1], 0])
      const tp = opts.top === undefined ? part : opts.top
      if (tp) poly(tp, [[A[i][0], A[i][1], z1], [A[j][0], A[j][1], z1], [B[j][0], B[j][1], z1], [B[i][0], B[i][1], z1]], [0, 0, 1])
      if (opts.bottom !== false) poly(part, [[A[i][0], A[i][1], z0], [A[j][0], A[j][1], z0], [B[j][0], B[j][1], z0], [B[i][0], B[i][1], z0]], [0, 0, -1])
    }
  }
  /** An axis-aligned box; `skip` names faces left out ('t','b','n','s','e','w'). */
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
    const c = (x: number, y: number, z: number): V3 => [x, y, z]
    if (!skip.includes('t')) poly(part, [c(x0, y0, z1), c(x1, y0, z1), c(x1, y1, z1), c(x0, y1, z1)], [0, 0, 1])
    if (!skip.includes('b')) poly(part, [c(x0, y0, z0), c(x1, y0, z0), c(x1, y1, z0), c(x0, y1, z0)], [0, 0, -1])
    if (!skip.includes('s')) poly(part, [c(x0, y0, z0), c(x1, y0, z0), c(x1, y0, z1), c(x0, y0, z1)], [0, -1, 0])
    if (!skip.includes('n')) poly(part, [c(x0, y1, z0), c(x1, y1, z0), c(x1, y1, z1), c(x0, y1, z1)], [0, 1, 0])
    if (!skip.includes('w')) poly(part, [c(x0, y0, z0), c(x0, y1, z0), c(x0, y1, z1), c(x0, y0, z1)], [-1, 0, 0])
    if (!skip.includes('e')) poly(part, [c(x1, y0, z0), c(x1, y1, z0), c(x1, y1, z1), c(x1, y0, z1)], [1, 0, 0])
  }
  /** A vertical cylinder from z0 to z1 (optionally tapering), n sides, with a top cap. */
  function cyl(part: Part, cx: number, cy: number, r0: number, r1: number, z0: number, z1: number, n: number, topCap = true, ph = Math.PI / n) {
    const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(ph + 2 * Math.PI * i / n), cy + r * Math.sin(ph + 2 * Math.PI * i / n), z])
    part.loft([ring(r0, z0), ring(r1, z1)])
    if (topCap) poly(part, ring(r1, z1), [0, 0, 1])
  }

  /** A wall face from a to b; s runs along it, d out of it. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
    const N: V3 = [o[0], o[1], 0]
    /** s of a point given by its x (for an east-west face) or y. */
    const at = (c: number) => (Math.abs(t[0]) > 0.5 ? (c - a[0]) / t[0] : (c - a[1]) / t[1])
    const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.06) =>
      poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
    const arch = (s: number, w: number, h0: number, spring: number, d: number, n = ARC): V3[] => {
      const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
      for (let i = 0; i <= n; i++) pts.push(P(s + (w / 2) * Math.cos(Math.PI * i / n), spring + (w / 2) * Math.sin(Math.PI * i / n), d))
      return pts
    }
    const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.06, n?: number) => poly(part, arch(s, w, h0, spring, d, n), N)
    /** An archivolt round a round head, R wide, d proud. */
    const archBand = (part: Part, s: number, w: number, spring: number, R: number, d: number, n = ARC) => {
      const o2 = arch(s, w + 2 * R, spring, spring, d, n).slice(2), i2 = arch(s, w, spring, spring, d, n).slice(2)
      for (let k = 0; k < o2.length - 1; k++) poly(part, [o2[k], o2[k + 1], i2[k + 1], i2[k]], N)
      // The band's outer edge, so it reads as a moulding.
      for (let k = 0; k < o2.length - 1; k++) {
        const q0 = o2[k], q1 = o2[k + 1]
        const back0: V3 = [q0[0] - N[0] * d, q0[1] - N[1] * d, q0[2]], back1: V3 = [q1[0] - N[0] * d, q1[1] - N[1] * d, q1[2]]
        const mid: V3 = [(q0[0] + q1[0]) / 2 - P(s, 0, 0)[0], (q0[1] + q1[1]) / 2 - P(s, 0, 0)[1], (q0[2] + q1[2]) / 2 - spring]
        poly(part, [back0, back1, q1, q0], mid)
      }
    }
    /** A box proud of the face: front, ends, top and underside. */
    const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, top: Part | null = part, bottom = true) => {
      const [p, q] = [s - w / 2, s + w / 2]
      poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
      poly(part, [P(p, h0, 0), P(p, h0, d), P(p, h1, d), P(p, h1, 0)], [-t[0], -t[1], 0])
      poly(part, [P(q, h0, 0), P(q, h0, d), P(q, h1, d), P(q, h1, 0)], [t[0], t[1], 0])
      if (top) poly(top, [P(p, h1, 0), P(q, h1, 0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
      if (bottom) poly(part, [P(p, h0, 0), P(q, h0, 0), P(q, h0, d), P(p, h0, d)], [0, 0, -1])
    }
    /** A triangular pediment hood over a window, proud of the face. */
    const hood = (part: Part, s: number, w: number, h0: number, rise: number, d: number) => {
      block(part, s, w, h0, h0 + 0.16, d)
      const tri: V3[] = [P(s - w / 2, h0 + 0.16, d), P(s + w / 2, h0 + 0.16, d), P(s, h0 + 0.16 + rise, d)]
      poly(part, tri, N)
      const T: V3[] = [P(s - w / 2, h0 + 0.16, 0), P(s, h0 + 0.16 + rise, 0), P(s + w / 2, h0 + 0.16, 0)]
      poly(part, [T[0], T[1], tri[2], tri[0]], [-t[0] * rise, -t[1] * rise, w / 2])
      poly(part, [T[1], T[2], tri[1], tri[2]], [t[0] * rise, t[1] * rise, w / 2])
    }
    return { a, b, L, t, o, P, N, at, quad, arch, arched, archBand, block, hood }
  }
  type Face = ReturnType<typeof face>
  /** The face of the ring edge between two corners given in any order, facing `out`. */
  const faceOut = (p: XY, q: XY, out: XY) => {
    const f = face(p, q)
    return f.o[0] * out[0] + f.o[1] * out[1] > 0 ? f : face(q, p)
  }

  // ===== Windows ===============================================================
  /** Ground floor: an arched window in the rustication. */
  function gfArch(f: Face, s: number, w = 1.5) {
    f.arched(win, s, w, F.gf[0], F.gf[1])
    if (detail) {
      f.archBand(trim, s, w, F.gf[1], 0.22, 0.12)
      f.block(trim, s, 0.34, F.gf[1] + w / 2, F.gf[1] + w / 2 + 0.42, 0.16)
      f.block(trim, s, w + 0.3, F.gf[0] - 0.2, F.gf[0], 0.12)
    }
  }
  /** First floor: an arched window, its archivolt and, where the photos show it, an aedicule hood. */
  function f1Arch(f: Face, s: number, w = 1.5, aedicule = true) {
    f.arched(win, s, w, F.f1[0], F.f1[1])
    if (detail) {
      f.archBand(trim, s, w, F.f1[1], 0.16, 0.1)
      f.block(trim, s, w + 0.5, F.f1[0] - 0.22, F.f1[0], 0.14)
      if (aedicule) {
        for (const sg of [-1, 1]) f.block(trim, s + sg * (w / 2 + 0.28), 0.22, F.f1[0], F.f1[1] + w / 2, 0.12)
        f.hood(trim, s, w + 1.0, F.f1[1] + w / 2 + 0.22, 0.42, 0.2)
      }
    } else if (aedicule) f.quad(trim, s, w + 0.7, F.f1[1] + w / 2 + 0.25, F.f1[1] + w / 2 + 0.55, 0.12)
  }
  /** First floor: a rectangular window with a pediment hood. */
  function f1Rect(f: Face, s: number, w = 1.4) {
    f.quad(win, s, w, F.f1[0] + 0.2, F.f1[1] + 0.65)
    if (detail) {
      f.block(trim, s, w + 0.5, F.f1[0] - 0.02, F.f1[0] + 0.2, 0.14)
      for (const sg of [-1, 1]) f.block(trim, s + sg * (w / 2 + 0.12), 0.2, F.f1[0] + 0.2, F.f1[1] + 0.65, 0.1)
      f.hood(trim, s, w + 0.8, F.f1[1] + 0.75, 0.38, 0.2)
    } else f.quad(trim, s, w + 0.6, F.f1[1] + 0.8, F.f1[1] + 1.1, 0.12)
  }
  /** Second floor: a rectangular window with a sill and a straight hood. */
  function f2Rect(f: Face, s: number, w = 1.4) {
    f.quad(win, s, w, F.f2[0], F.f2[1])
    if (detail) {
      f.block(trim, s, w + 0.4, F.f2[0] - 0.2, F.f2[0], 0.12)
      for (const sg of [-1, 1]) f.block(trim, s + sg * (w / 2 + 0.1), 0.16, F.f2[0], F.f2[1], 0.09)
      f.block(trim, s, w + 0.6, F.f2[1] + 0.08, F.f2[1] + 0.3, 0.18)
    }
  }
  function f2Arch(f: Face, s: number, w = 1.4) {
    f.arched(win, s, w, F.f2[0], F.f2[1] - w / 2)
    if (detail) {
      f.archBand(trim, s, w, F.f2[1] - w / 2, 0.14, 0.1)
      f.block(trim, s, w + 0.4, F.f2[0] - 0.2, F.f2[0], 0.12)
    }
  }
  /** Second floor: twin round-headed windows. */
  function f2Twin(f: Face, s: number, w = 0.8, gap = 0.3) {
    for (const sg of [-1, 1]) {
      const c = s + sg * (w + gap) / 2
      f.arched(win, c, w, F.f2[0], F.f2[1] - w / 2)
      if (detail) f.archBand(trim, c, w, F.f2[1] - w / 2, 0.12, 0.1)
    }
    if (detail) f.block(trim, s, 2 * w + gap + 0.4, F.f2[0] - 0.2, F.f2[0], 0.12)
  }
  type Kind = ((f: Face, s: number) => void) | null
  /** A front's bays at the given x or y positions, one window kind per floor. */
  function bays(f: Face, at: number[], gf: Kind, f1: Kind, f2: Kind) {
    for (const c of at) {
      const s = f.at(c)
      if (gf) gf(f, s)
      if (f1) f1(f, s)
      if (f2) f2(f, s)
    }
  }
  /** Rustication: horizontal joints over the ground floor, broken at the openings. */
  function rustication(f: Face, openings: [number, number, number][], s0 = 0, s1 = f.L) {
    if (!detail) return
    for (let h = 1.35; h < 5.8; h += 0.62) {
      let cuts = openings.filter(([, , top]) => h + 0.1 > F.gf[0] - 0.25 && h < top + 0.1).map(([s, w]): [number, number] => [s - w / 2 - 0.25, s + w / 2 + 0.25]).sort((p, q) => p[0] - q[0])
      let x = s0 + 0.05
      cuts = cuts.filter(([p, q]) => q > s0 && p < s1)
      for (const [p, q] of [...cuts, [s1 - 0.05, s1] as [number, number]]) {
        if (p - x > 0.3) f.block(trim, (x + p) / 2, p - x, h, h + 0.1, 0.08, trim, true)
        x = Math.max(x, q)
      }
    }
  }

  // ===== Body ==================================================================
  // Outer walls: the portico edges only up to the podium; the loggia drawn apart.
  const isPortico = (a: XY, b: XY) => a[1] >= 35.5 - 1e-6 && b[1] >= 35.5 - 1e-6 && Math.min(a[0], b[0]) >= -11.2 - 1e-6 && Math.max(a[0], b[0]) <= 9.9 + 1e-6
  const isLoggia = (a: XY, b: XY) => Math.abs(a[1] + 38.2) < 1e-6 && Math.abs(b[1] + 38.2) < 1e-6 && Math.min(a[0], b[0]) >= LOGGIA_X0 - 1e-6 && Math.max(a[0], b[0]) <= LOGGIA_X1 + 1e-6
  walls(wall, RING_LOW, 0, (i) => {
    const a = RING_LOW[i], b = RING_LOW[(i + 1) % RING_LOW.length]
    if (isLoggia(a, b)) return null
    return isPortico(a, b) ? PODIUM : E
  })
  // The central block's front behind the portico, from the podium to the main cornice.
  poly(wall, [[-11.2, 35.5, PODIUM], [9.9, 35.5, PODIUM], [9.9, 35.5, E], [-11.2, 35.5, E]], [0, 1, 0])
  // Courtyard walls.
  walls(wall, HOLE, 0, E)
  // The main roof edge, flat at the eaves, with the courtyard open.
  cap(roof, RING_TOP, [HOLE], E)

  // Bands: plinth and the ground floor's string course round the podium too;
  // the sill band and the frieze above it; the cornice and its coping on the roof edge.
  band(wall, RING_LOW, 0, 0.14, 0, 0.9, { bottom: false })
  band(trim, RING_LOW, 0, 0.2, 6.0, 6.45)
  band(trim, RING_MID, 0, 0.1, 11.0, 11.3)
  band(trim, RING_MID, 0, 0.06, 15.0, 16.4)
  if (detail) {
    // The frieze's garlands, a swag every 1.9 m round the outer fronts, and
    // the small square vents over the windows.
    RING_MID.forEach((a, i) => {
      const b = RING_MID[(i + 1) % RING_MID.length], f = face(a, b)
      const n = Math.floor((f.L - 0.6) / 1.9)
      for (let k = 0; k < n; k++) {
        const s = (f.L - (n - 1) * 1.9) / 2 + k * 1.9
        f.block(trim, s, 1.1, 15.45, 15.8, 0.16)
        f.block(trim, s, 0.5, 15.25, 15.45, 0.14)
      }
    })
  }
  band(trim, RING_TOP, 0, 0.5, 16.8, 17.9, { top: null })
  band(cu, RING_TOP, -0.4, 0.58, 17.9, E + 0.14, { bottom: false, back: true })
  // The coping's overhang underside, outside the cornice.
  {
    const A = offset(RING_TOP, 0.5), B = offset(RING_TOP, 0.58)
    RING_TOP.forEach((_, i) => {
      const j = (i + 1) % RING_TOP.length
      poly(cu, [[A[i][0], A[i][1], 17.9], [A[j][0], A[j][1], 17.9], [B[j][0], B[j][1], 17.9], [B[i][0], B[i][1], 17.9]], [0, 0, -1])
    })
  }
  // Courtyard bands, lighter.
  band(trim, HOLE, 0, 0.15, 6.0, 6.35)
  band(trim, HOLE, 0, 0.3, 17.0, 17.9, { top: null })
  band(cu, HOLE, -0.4, 0.38, 17.9, E + 0.14, { bottom: false, back: true })
  {
    const A = offset(HOLE, 0.3), B = offset(HOLE, 0.38)
    HOLE.forEach((_, i) => {
      const j = (i + 1) % HOLE.length
      poly(cu, [[A[i][0], A[i][1], 17.9], [A[j][0], A[j][1], 17.9], [B[j][0], B[j][1], 17.9], [B[i][0], B[i][1], 17.9]], [0, 0, -1])
    })
  }

  // ===== The low hipped roofs over the wings ===================================
  /** A hipped roof over a rectangle at the eaves, ridge along its long side. */
  function hipped(x0: number, x1: number, y0: number, y1: number, rise: number) {
    const w = x1 - x0, h = y1 - y0, z0 = E, z1 = E + rise
    if (w >= h) {
      const r = h / 2, ym = (y0 + y1) / 2
      const a: V3 = [x0 + r, ym, z1], b: V3 = [x1 - r, ym, z1]
      poly(roof, [[x0, y0, z0], [x1, y0, z0], b, a], [0, -1, 2 * r / rise])
      poly(roof, [[x1, y1, z0], [x0, y1, z0], a, b], [0, 1, 2 * r / rise])
      poly(roof, [[x0, y1, z0], [x0, y0, z0], a], [-1, 0, 2 * r / rise])
      poly(roof, [[x1, y0, z0], [x1, y1, z0], b], [1, 0, 2 * r / rise])
    } else {
      const r = w / 2, xm = (x0 + x1) / 2
      const a: V3 = [xm, y0 + r, z1], b: V3 = [xm, y1 - r, z1]
      poly(roof, [[x0, y0, z0], [x1, y0, z0], a], [0, -1, 2 * r / rise])
      poly(roof, [[x1, y1, z0], [x0, y1, z0], b], [0, 1, 2 * r / rise])
      poly(roof, [[x0, y1, z0], [x0, y0, z0], a, b], [-1, 0, 2 * r / rise])
      poly(roof, [[x1, y0, z0], [x1, y1, z0], b, a], [1, 0, 2 * r / rise])
    }
  }
  const IN = 0.9
  hipped(-30.2 + IN, -13.3 - IN, -34.5 + IN, 30.3 - IN, RISE) // west wing
  hipped(12.2 + IN, 30.4 - IN, -34.1 + IN, 31.0 - IN, RISE) // east wing
  hipped(-13.3 - IN + 0.6, 12.2 + IN - 0.6, -34.3 + IN, -24.3 - IN, RISE * 0.7) // south wing between them

  // ===== The central block and the portico =====================================
  {
    // The two attic pavilions run the block's full depth (the orthophoto's
    // roof seams); the middle between them, behind the pediment, is lower.
    const { x0, x1, y0, y1 } = BLOCK
    const mid = orient(rect(-11.2, 9.9, y0, y1), true)
    walls(wall, mid, E, TOPC)
    cap(roof, mid, [], TOPC)
    band(cu, mid, -0.35, 0.18, TOPC - 0.1, TOPC + 0.12, { bottom: false, back: true })
    for (const [tx0, tx1] of [[x0, -11.2], [9.9, x1]]) {
      const ring = orient(rect(tx0, tx1, y0, y1), true)
      walls(wall, ring, E, TOP)
      cap(roof, ring, [], TOP)
      band(trim, ring, 0, 0.42, 20.95, 21.65)
      band(trim, ring, 0, 0.06, 21.65, TOP - 0.1, { top: null, bottom: false })
      band(cu, ring, -0.35, 0.18, TOP - 0.1, TOP + 0.12, { bottom: false, back: true })
    }
    if (detail) band(trim, orient(rect(x0, x1, y0, y1), true), 0, 0.12, E, E + 0.3)
  }
  // The podium's balcony floor.
  cap(wall, rect(-11.2, 9.9, 35.5, 37.5), [], PODIUM)
  // The entablature over the columns (its top lies under the pediment).
  box(trim, -11.45, 10.15, 35.5, 37.75, ENT0, ENT1, 'ts')
  // Eight Corinthian columns in four pairs.
  const pairs = [-9.05, -3.0, 3.0, 9.05]
  for (const pc of pairs) for (const sg of [-1, 1]) {
    const cx = AX + pc + sg * 0.75, cy = 36.75, n = detail ? 12 : 8
    if (detail) {
      cyl(trim, cx, cy, 0.78, 0.78, PODIUM, PODIUM + 0.28, n, true)
      cyl(trim, cx, cy, 0.66, 0.66, PODIUM + 0.28, PODIUM + 0.5, n, true)
      cyl(trim, cx, cy, 0.6, 0.52, PODIUM + 0.5, ENT0 - 1.1, n, false)
      // The capital: a flaring bell and the abacus.
      cyl(trim, cx, cy, 0.52, 0.74, ENT0 - 1.1, ENT0 - 0.22, n, false)
      box(trim, cx - 0.8, cx + 0.8, cy - 0.75, cy + 0.75, ENT0 - 0.22, ENT0, 't')
    } else cyl(trim, cx, cy, 0.6, 0.55, PODIUM, ENT0, n, false)
  }
  // Pilasters on the wall behind the outer column pairs.
  for (const pc of [-9.05, 9.05]) {
    const f = face([-11.2, 35.5], [9.9, 35.5])
    const ff = f.o[1] > 0 ? f : face([9.9, 35.5], [-11.2, 35.5])
    ff.block(trim, ff.at(AX + pc), 1.6, PODIUM, ENT0, 0.25, null, false)
  }
  {
    // Portico: three portals in the podium, three tall arched windows and twin windows behind the columns.
    const fp = faceOut([-11.2, 37.5], [9.9, 37.5], [0, 1])
    const fw = faceOut([-11.2, 35.5], [9.9, 35.5], [0, 1])
    for (const k of [-6.05, 0, 6.05]) {
      const s = fp.at(AX + k)
      fp.quad(door, s, 2.6, 0, 3.5, 0.06)
      fp.arched(win, s, 2.6, 3.5, 3.5, 0.06)
      fp.archBand(trim, s, 2.6, 3.5, 0.35, 0.16)
      if (detail) {
        // Keystone mask and the spandrel cartouches.
        fp.block(trim, s, 0.6, 4.8, 5.6, 0.24)
        for (const sg of [-1, 1]) fp.block(trim, s + sg * 2.0, 0.9, 4.4, 5.6, 0.1)
      }
      const sw = fw.at(AX + k)
      fw.arched(win, sw, 2.4, 7.4, 9.6)
      fw.archBand(trim, sw, 2.4, 9.6, 0.25, 0.14)
      for (const sg of [-1, 1]) fw.quad(win, sw + sg * 0.6, 0.9, 12.9, 14.8)
      if (detail) {
        fw.block(trim, sw, 3.0, 12.55, 12.8, 0.14)
        fw.block(trim, sw, 0.22, 12.9, 14.8, 0.1, null, false)
        // The balcony's balustrade between the column pairs.
        const fb = faceOut([-11.2, 37.5], [9.9, 37.5], [0, 1])
        const sb = fb.at(AX + k), bw = 3.4
        fb.block(trim, sb, bw, PODIUM + 0.85, PODIUM + 1.0, 0.14 - 0.6, trim)
        for (let i = 0; i < 9; i++) cyl(trim, AX + k - bw / 2 + 0.2 + (bw - 0.4) * i / 8, 37.5 - 0.5 + 0.07, 0.07, 0.07, PODIUM, PODIUM + 0.85, 4, false)
      }
    }
    rustication(fp, [-6.05, 0, 6.05].map((k): [number, number, number] => [fp.at(AX + k), 2.6 + 0.7, 5.2]))
  }
  // The pediment: a triangular prism from the block wall to the front, its
  // raking tops in copper, the tympanum recessed in the detail model.
  {
    const W = PED_HALF, y0 = 35.5, y1 = 38.05, base = ENT1, cx = AX
    const L: V3 = [cx - W, 0, base], R: V3 = [cx + W, 0, base], T: V3 = [cx, 0, PED]
    const at = (p: V3, y: number): V3 => [p[0], y, p[2]]
    const yf = detail ? 37.55 : 37.85
    poly(trim, [at(L, yf), at(R, yf), at(T, yf)], [0, 1, 0])
    // Raking cornices: slabs 0.55 thick along the slopes, front at y1.
    const thick = 0.55, sl = (PED - base) / W
    const up = 1 / Math.sqrt(1 + sl * sl)
    for (const sg of [-1, 1]) {
      const e: V3 = sg < 0 ? L : R
      const nx = sg * sl * up, nz = up
      const o0 = at(e, y0), o1 = at(T, y0), o2 = at(T, y1), o3 = at(e, y1)
      const lift = (p: V3): V3 => [p[0] + nx * 0.02, p[1], p[2] + nz * 0.02]
      // Copper top face.
      poly(cu, [lift([o0[0], o0[1], o0[2] + thick / up]), lift([o1[0], o1[1], o1[2] + thick / up]), lift([o2[0], o2[1], o2[2] + thick / up]), lift([o3[0], o3[1], o3[2] + thick / up])], [nx, 0, nz])
      // Front face of the raking cornice.
      poly(trim, [o3, [o3[0], o3[1], o3[2] + thick / up], [o2[0], o2[1], o2[2] + thick / up], o2], [0, 1, 0])
      // The cornice's underside, between the tympanum and the front.
      if (detail) poly(trim, [at(e, yf), at(T, yf), o2, o3], [-nx, 0, -nz])
    }
    // The pediment's back, seen over the lower middle roof from the south.
    {
      const h = thick / up
      poly(trim, [at(L, y0), at(R, y0), [R[0], y0, R[2] + h], [T[0], y0, T[2] + h], [L[0], y0, L[2] + h]], [0, -1, 0])
    }
    // The end of each raking cornice, standing on the entablature.
    for (const sg of [-1, 1]) {
      const x = cx + sg * W
      poly(trim, [[x, y0, base], [x, y1, base], [x, y1, base + thick / up], [x, y0, base + thick / up]], [sg, 0, 0])
    }
    // The horizontal cornice under the tympanum, the pediment's bottom over the overhang.
    box(trim, cx - W, cx + W, y0, y1, base - 0.01, base + 0.25, 'b')
    poly(trim, [[cx - W, y0, base - 0.01], [cx + W, y0, base - 0.01], [cx + W, y1, base - 0.01], [cx - W, y1, base - 0.01]], [0, 0, -1])
    // A small acroterion block at the apex.
    box(trim, cx - 0.45, cx + 0.45, y0 + 0.4, y1 - 0.4, PED + 0.25, PED + 0.95)
    // The relief: the genius over the city ship, as bold masses.
    const rf = yf + 0.04
    if (detail) {
      const ry = (x: number, z: number, w: number, h: number, d: number) => box(trim, x - w / 2, x + w / 2, rf, rf + d, z, z + h, 'bs')
      ry(cx, base + 0.3, 6.2, 0.9, 0.35) // the ship's hull
      ry(cx - 0.4, base + 1.2, 1.2, 2.4, 0.4) // its mast and sail
      ry(cx + 0.9, base + 1.4, 1.5, 1.5, 0.45) // the genius
      ry(cx + 0.9, base + 2.9, 0.55, 0.55, 0.4)
      ry(cx + 2.4, base + 2.2, 2.2, 0.5, 0.3) // its wing
      for (const sg of [-1, 1]) {
        ry(cx + sg * 5.2, base + 0.3, 2.6, 0.75, 0.35) // reclining figures toward the corners
        ry(cx + sg * 8.0, base + 0.3, 1.8, 0.45, 0.3)
      }
    } else {
      box(trim, cx - 3.1, cx + 3.1, rf, rf + 0.3, base + 0.3, base + 1.3, 'bs')
      box(trim, cx - 0.2, cx + 1.6, rf, rf + 0.35, base + 1.3, base + 3.0, 'bs')
    }
  }
  // Sculpture groups on the ends of the pediment's raking cornices.
  {
    const sl = (PED - ENT1) / PED_HALF, up = 1 / Math.sqrt(1 + sl * sl)
    for (const sg of [-1, 1]) {
      const cx = AX + sg * 9.7, cy = 36.75
      const zc = ENT1 + (PED_HALF - 9.7) * sl + 0.55 / up // the raking cornice's top here
      const z0 = zc + 0.25
      box(trim, cx - 0.75, cx + 0.75, cy - 0.65, cy + 0.65, ENT1 + 0.25, z0, '')
      if (detail) {
        box(trim, cx - 0.55, cx + 0.55, cy - 0.4, cy + 0.4, z0, z0 + 0.9) // seated body
        box(trim, cx - 0.32, cx + 0.32, cy - 0.25, cy + 0.25, z0 + 0.9, z0 + 1.75) // torso
        box(trim, cx - 0.19, cx + 0.19, cy - 0.19, cy + 0.19, z0 + 1.75, z0 + 2.15) // head
        box(trim, cx + sg * 0.05 - 0.11, cx + sg * 0.05 + 0.11, cy - 0.11, cy + 0.11, z0 + 1.6, z0 + 2.5) // raised arm
        box(trim, cx - sg * 0.32 - sg * 0.85, cx - sg * 0.32, cy - 0.06, cy + 0.06, z0 + 0.9, z0 + 2.2) // wing
        box(trim, cx + sg * 0.62 - 0.28, cx + sg * 0.62 + 0.28, cy - 0.3, cy + 0.3, z0, z0 + 0.65) // companion figure
      } else {
        box(trim, cx - 0.55, cx + 0.55, cy - 0.4, cy + 0.4, z0, z0 + 1.2)
        box(trim, cx - 0.3, cx + 0.3, cy - 0.25, cy + 0.25, z0 + 1.2, z0 + 2.15)
      }
    }
  }
  {
    // The attic pavilions: three arched windows each, and the tower bays below.
    for (const [xa, xb] of [[-17.9, -11.2], [9.9, 16.5]]) {
      const f = faceOut([xa, 35.5], [xb, 35.5], [0, 1])
      const c = (xa + xb) / 2, s = f.at(c)
      for (const k of [-1.45, 0, 1.45]) {
        f.arched(win, f.at(c + k), 0.9, 18.75, 20.0)
        if (detail) f.archBand(trim, f.at(c + k), 0.9, 20.0, 0.12, 0.1)
      }
      if (detail) f.block(trim, s, 4.8, 18.5, 18.75, 0.12)
      gfArch(f, s, 1.6)
      f1Rect(f, s)
      f2Rect(f, s)
      // Corner pilasters of the pavilion bay.
      for (const e of [0.35, f.L - 0.35]) f.block(trim, e, 0.7, 6.45, 16.8, 0.22, null, false)
      rustication(f, [[s, 1.6, F.gf[1] + 0.8]])
    }
  }

  // ===== North wings ===========================================================
  {
    const fW = faceOut([-29.5, 30.7], [-17.9, 30.7], [0, 1]), fE = faceOut([16.5, 31.4], [30.3, 31.4], [0, 1])
    const xsW = [-19.7, -23.4, -27.2], xsE = xsW.map((x) => 2 * AX - x)
    bays(fW, xsW, gfArch, f1Arch, f2Rect)
    bays(fE, xsE, gfArch, f1Arch, f2Rect)
    rustication(fW, xsW.map((x): [number, number, number] => [fW.at(x), 1.5, F.gf[1] + 0.75]))
    rustication(fE, xsE.map((x): [number, number, number] => [fE.at(x), 1.5, F.gf[1] + 0.75]))
    // Corner pavilions: pilaster strips.
    for (const [p, q] of [[[-32.9, 30.3], [-29.5, 30.3]], [[30.3, 30.2], [31.9, 30.2]]] as [XY, XY][]) {
      const f = faceOut(p, q, [0, 1])
      if (f.L > 1.2) f.block(trim, f.L / 2, f.L - 0.4, 6.45, 16.8, 0.16, null, false)
    }
  }

  // ===== East front ============================================================
  const narrow = (k: (f: Face, s: number, w?: number) => void) => (f: Face, s: number) => k(f, s, 1.1)
  {
    const fNE = faceOut([31.9, 21.7], [31.9, 30.2], [1, 0])
    bays(fNE, [24.0, 27.9], narrow(gfArch), (f, s) => f1Arch(f, s, 1.1, false), narrow(f2Arch))
    const fN = faceOut([29.9, 5.4], [29.9, 21.7], [1, 0])
    const ysN = [8.15, 11.75, 15.35, 18.95]
    bays(fN, ysN, gfArch, f1Arch, f2Rect)
    rustication(fN, ysN.map((y): [number, number, number] => [fN.at(y), 1.5, F.gf[1] + 0.75]))
    const fS = faceOut([30.4, -24.9], [30.4, -8.7], [1, 0])
    const ysS = [-11.4, -15.0, -18.6, -22.2]
    bays(fS, ysS, gfArch, f1Arch, f2Rect)
    rustication(fS, ysS.map((y): [number, number, number] => [fS.at(y), 1.5, F.gf[1] + 0.75]))
    const fSE = faceOut([32.3, -33.0], [32.3, -24.9], [1, 0])
    bays(fSE, [-26.9, -31.0], narrow(gfArch), (f, s) => f1Arch(f, s, 1.1, false), narrow(f2Arch))

    // The risalit: giant pilasters and half columns, three bays, the pediment with the arms.
    const fR = faceOut([32.7, -8.7], [32.7, 5.4], [1, 0])
    const yc = -1.65, ysR = [yc - 4.15, yc, yc + 4.15]
    bays(fR, ysR, (f, s) => gfArch(f, s, 1.6), (f, s) => f1Arch(f, s, 1.6, true), (f, s) => f2Twin(f, s))
    rustication(fR, ysR.map((y): [number, number, number] => [fR.at(y), 1.6, F.gf[1] + 0.8]))
    // Giant pilasters at the corners, half columns inside, Corinthian capitals under the frieze.
    for (const k of [-6.2, 6.2]) {
      fR.block(trim, fR.at(yc + k), 1.1, 6.45, 15.0, 0.36, null, false)
      fR.block(trim, fR.at(yc + k), 1.4, 14.35, 15.0, 0.5, trim)
    }
    for (const k of [-2.05, 2.05]) {
      const p = fR.P(fR.at(yc + k), 0, 0)
      if (detail) {
        cyl(trim, p[0], p[1], 0.62, 0.62, 6.45, 6.95, 12, true)
        cyl(trim, p[0], p[1], 0.55, 0.48, 6.95, 14.3, 12, false)
        cyl(trim, p[0], p[1], 0.48, 0.66, 14.3, 15.0, 12, true)
      } else {
        fR.block(trim, fR.at(yc + k), 1.0, 6.45, 15.0, 0.5, null, false)
        fR.block(trim, fR.at(yc + k), 1.4, 14.35, 15.0, 0.62, trim)
      }
    }
    // The pediment over the risalit, from its front back 2.5 m, copper-roofed.
    const x0 = 30.2, x1 = 32.7 + 0.5, half = 7.05 + 0.3, rise = 3.3, zb = E + 0.2
    const A0: V3 = [x1, yc - half, zb], B0: V3 = [x1, yc + half, zb], C0: V3 = [x1, yc, zb + rise]
    const A1: V3 = [x0, yc - half, zb], B1: V3 = [x0, yc + half, zb], C1: V3 = [x0, yc, zb + rise]
    poly(trim, [A0, B0, C0], [1, 0, 0])
    poly(trim, [A1, C1, B1], [-1, 0, 0])
    const lift = (p: V3, sg: number): V3 => [p[0], p[1] + sg * 0.03, p[2] + 0.06]
    poly(cu, [lift(A0, -1), lift(C0, -1), lift(C1, -1), lift(A1, -1)], [0, -rise, half])
    poly(cu, [lift(C0, 1), lift(B0, 1), lift(B1, 1), lift(C1, 1)], [0, rise, half])
    poly(cu, [lift(A0, -1), lift(A1, -1), A1, A0], [0, -1, 0])
    poly(cu, [lift(B1, 1), lift(B0, 1), B0, B1], [0, 1, 0])
    // The arms between two lions, and the three statues on the pediment.
    const xr = x1 + 0.04
    if (detail) {
      box(trim, xr, xr + 0.3, yc - 0.65, yc + 0.65, zb + 0.35, zb + 2.0, 'w') // shield
      box(trim, xr, xr + 0.25, yc - 0.45, yc + 0.45, zb + 2.0, zb + 2.6, 'w') // mural crown
      for (const sg of [-1, 1]) {
        box(trim, xr, xr + 0.35, yc + sg * 1.1 - 0.55 + sg * 0.55, yc + sg * 2.2 + sg * 0.55, zb + 0.3, zb + 1.05, 'w') // lion body
        box(trim, xr, xr + 0.4, yc + sg * 1.0 - 0.3, yc + sg * 1.0 + 0.3, zb + 1.0, zb + 1.7, 'w') // lion head
      }
    } else box(trim, xr, xr + 0.25, yc - 2.4, yc + 2.4, zb + 0.35, zb + 1.5, 'w')
    for (const [yy, zz] of [[yc, zb + rise], [yc - half + 0.5, zb], [yc + half - 0.5, zb]]) {
      const cx = x1 - 0.45
      box(trim, cx - 0.4, cx + 0.4, yy - 0.4, yy + 0.4, zz + 0.07, zz + 0.6)
      if (detail) {
        box(trim, cx - 0.28, cx + 0.28, yy - 0.3, yy + 0.3, zz + 0.6, zz + 1.6)
        box(trim, cx - 0.16, cx + 0.16, yy - 0.16, yy + 0.16, zz + 1.6, zz + 1.95)
        box(trim, cx - 0.1, cx + 0.1, yy + 0.25, yy + 0.45, zz + 1.2, zz + 2.1)
      } else box(trim, cx - 0.28, cx + 0.28, yy - 0.3, yy + 0.3, zz + 0.6, zz + 1.9)
    }
  }

  // ===== South front ===========================================================
  {
    const fE = faceOut([20.7, -34.1], [31.3, -34.1], [0, -1])
    const xsE = [22.7, 26.0, 29.3]
    bays(fE, xsE, gfArch, (f, s) => f1Arch(f, s, 1.5, false), f2Arch)
    rustication(fE, xsE.map((x): [number, number, number] => [fE.at(x), 1.5, F.gf[1] + 0.75]))
    const fW = faceOut([-30.7, -34.5], [-20.1, -34.5], [0, -1])
    const xsW = [-28.7, -25.4, -22.1]
    bays(fW, xsW, gfArch, (f, s) => f1Arch(f, s, 1.5, false), f2Arch)
    rustication(fW, xsW.map((x): [number, number, number] => [fW.at(x), 1.5, F.gf[1] + 0.75]))
    // The risalit's two pavilions, four bays each.
    for (const [xa, xb] of [[-20.1, LOGGIA_X0], [LOGGIA_X1, 20.7]]) {
      const f = faceOut([xa, -38.2], [xb, -38.2], [0, -1]), c = (xa + xb) / 2
      const xs = [c - 4.35, c - 1.45, c + 1.45, c + 4.35]
      bays(f, xs, (g, s) => gfArch(g, s, 1.4), (g, s) => f1Arch(g, s, 1.4, false), (g, s) => f2Arch(g, s, 1.3))
      rustication(f, xs.map((x): [number, number, number] => [f.at(x), 1.4, F.gf[1] + 0.7]))
      for (const e of [0.4, f.L - 0.4]) f.block(trim, e, 0.8, 6.45, 16.8, 0.18, null, false)
    }
    // The loggia: ground floor wall, an open first floor with four columns
    // before a recessed wall, and the lower attic with five twin windows.
    const yF = -38.2, yB = -38.2 + 2.2
    const fL = faceOut([LOGGIA_X0, yF], [LOGGIA_X1, yF], [0, -1])
    poly(wall, [[LOGGIA_X0, yF, 0], [LOGGIA_X1, yF, 0], [LOGGIA_X1, yF, LG0], [LOGGIA_X0, yF, LG0]], [0, -1, 0])
    poly(wall, [[LOGGIA_X0, yF, LG1], [LOGGIA_X1, yF, LG1], [LOGGIA_X1, yF, E2], [LOGGIA_X0, yF, E2]], [0, -1, 0])
    poly(wall, [[LOGGIA_X0, yB, LG0], [LOGGIA_X1, yB, LG0], [LOGGIA_X1, yB, LG1], [LOGGIA_X0, yB, LG1]], [0, -1, 0])
    poly(wall, [[LOGGIA_X0, yF, LG0], [LOGGIA_X0, yB, LG0], [LOGGIA_X0, yB, LG1], [LOGGIA_X0, yF, LG1]], [1, 0, 0])
    poly(wall, [[LOGGIA_X1, yF, LG0], [LOGGIA_X1, yB, LG0], [LOGGIA_X1, yB, LG1], [LOGGIA_X1, yF, LG1]], [-1, 0, 0])
    poly(wall, [[LOGGIA_X0, yF, LG0], [LOGGIA_X1, yF, LG0], [LOGGIA_X1, yB, LG0], [LOGGIA_X0, yB, LG0]], [0, 0, 1])
    poly(wall, [[LOGGIA_X0, yF, LG1], [LOGGIA_X1, yF, LG1], [LOGGIA_X1, yB, LG1], [LOGGIA_X0, yB, LG1]], [0, 0, -1])
    // The lower attic's roof, its cornice and coping, and the step up to the main roof behind.
    const yN = -38.2 + LOGGIA_DEPTH
    cap(roof, rect(LOGGIA_X0, LOGGIA_X1, yF, yN), [], E2)
    poly(wall, [[LOGGIA_X0, yN, E2], [LOGGIA_X1, yN, E2], [LOGGIA_X1, yN, E], [LOGGIA_X0, yN, E]], [0, -1, 0])
    poly(wall, [[LOGGIA_X0, yF, E2], [LOGGIA_X0, yN, E2], [LOGGIA_X0, yN, E], [LOGGIA_X0, yF, E]], [1, 0, 0])
    poly(wall, [[LOGGIA_X1, yF, E2], [LOGGIA_X1, yN, E2], [LOGGIA_X1, yN, E], [LOGGIA_X1, yF, E]], [-1, 0, 0])
    fL.block(trim, fL.L / 2, fL.L, E2 - 0.75, E2 - 0.12, 0.4, null)
    fL.block(cu, fL.L / 2, fL.L, E2 - 0.12, E2 + 0.1, 0.48, cu, false)
    poly(cu, [fL.P(0, E2, 0), fL.P(fL.L, E2, 0), fL.P(fL.L, E2 + 0.1, 0), fL.P(0, E2 + 0.1, 0)], [-fL.N[0], -fL.N[1], 0])
    fL.block(trim, fL.L / 2, fL.L, 10.55, 11.0, 0.3, trim)
    const cxL = (LOGGIA_X0 + LOGGIA_X1) / 2
    for (const k of [-4.35, -1.45, 1.45, 4.35]) {
      const cx = cxL + k, cy = yF + 0.45
      cyl(trim, cx, cy, 0.36, 0.32, LG0, 10.55, detail ? 12 : 8, false)
      if (detail) {
        cyl(trim, cx, cy, 0.46, 0.46, LG0, LG0 + 0.25, 12, true)
        box(trim, cx - 0.45, cx + 0.45, cy - 0.45, cy + 0.45, 10.25, 10.55, 't')
      }
    }
    const fB = faceOut([LOGGIA_X0, yB], [LOGGIA_X1, yB], [0, -1])
    for (const k of [-2.9, 0, 2.9]) {
      fB.arched(win, fB.at(cxL + k), 1.4, LG0 + 0.6, 9.4)
      if (detail) fB.archBand(trim, fB.at(cxL + k), 1.4, 9.4, 0.15, 0.1)
      // The ground floor's three arched doors under the loggia.
      fL.quad(door, fL.at(cxL + k), 1.7, 0, 3.6, 0.06)
      fL.arched(win, fL.at(cxL + k), 1.7, 3.6, 3.6, 0.06)
      fL.archBand(trim, fL.at(cxL + k), 1.7, 3.6, 0.25, 0.14)
    }
    if (detail) {
      for (const k of [-2.9, 0, 2.9]) {
        const cx = cxL + k
        box(trim, cx - 1.15, cx + 1.15, yF + 0.2, yF + 0.36, LG0 + 0.85, LG0 + 1.0)
        for (let i = 0; i < 7; i++) cyl(trim, cx - 1.0 + 2.0 * i / 6, yF + 0.28, 0.06, 0.06, LG0, LG0 + 0.85, 4, false)
      }
    }
    for (const k of [-4.8, -2.4, 0, 2.4, 4.8]) {
      for (const sg of [-1, 1]) fL.quad(win, fL.at(cxL + k + sg * 0.48), 0.8, 12.0, 14.5)
      if (detail) fL.block(trim, fL.at(cxL + k), 2.1, 11.75, 12.0, 0.12)
    }
    rustication(fL, [-2.9, 0, 2.9].map((k): [number, number, number] => [fL.at(cxL + k), 1.7 + 0.5, 4.6]))
  }

  // ===== West front (plain: see the header) ====================================
  {
    const fs: [XY, XY, number[], boolean][] = [
      [[-32.0, -33.2], [-32.0, -25.4], [-27.4, -31.2], true],
      [[-30.2, -25.4], [-30.2, -8.8], [-11.7, -15.3, -18.9, -22.5], false],
      [[-33.0, -8.8], [-33.0, 4.5], [-6.3, -2.15, 2.0], false],
      [[-30.7, 4.5], [-30.7, 21.3], [7.5, 11.1, 14.7, 18.3], false],
      [[-32.9, 21.3], [-32.9, 30.3], [23.8, 27.8], true],
    ]
    for (const [p, q, ys, nar] of fs) {
      const f = faceOut(p, q, [-1, 0])
      if (nar) bays(f, ys, narrow(gfArch), (g, s) => f1Arch(g, s, 1.1, false), narrow(f2Arch))
      else bays(f, ys, gfArch, (g, s) => f1Arch(g, s, 1.5, false), f2Rect)
      rustication(f, ys.map((y): [number, number, number] => [f.at(y), nar ? 1.1 : 1.5, F.gf[1] + 0.75]))
    }
  }

  // ===== Courtyard =============================================================
  {
    const behindStair = (f: Face, s: number) => {
      const p = f.P(s, 0, 0.5)
      return p[0] > STAIR.x0 - 0.8 && p[0] < STAIR.x1 + 0.8 && p[1] < STAIR.y1 + 1 && p[1] > STAIR.y0
    }
    HOLE.forEach((a, i) => {
      const b = HOLE[(i + 1) % HOLE.length], f = face(a, b)
      const n = Math.floor((f.L - 1.2) / 3.7)
      if (n < 1) return
      const step = f.L / n
      for (let k = 0; k < n; k++) {
        const s = step * (k + 0.5)
        const hidden = behindStair(f, s)
        if (!hidden) {
          f.quad(win, s, 1.3, 1.9, 4.3)
          f.arched(win, s, 1.3, F.f1[0], F.f1[1])
        }
        f.quad(win, s, 1.3, F.f2[0], F.f2[1])
        if (detail) {
          if (!hidden) f.block(trim, s, 1.7, F.f1[0] - 0.2, F.f1[0], 0.12)
          f.block(trim, s, 1.7, F.f2[0] - 0.2, F.f2[0], 0.12)
        }
      }
    })
    // The stair block: arched windows to the courtyard, a flat copper-edged roof.
    const { x0, x1, y0, y1 } = STAIR
    box(wall, x0, x1, y0, y1, 0, ANNEX, 'tn')
    cap(roof, rect(x0, x1, y0, y1), [], ANNEX)
    // Bands round its three free sides (as faces, the north end abuts the wing).
    for (const [p, q] of [[[x0, y1], [x0, y0]], [[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]]] as [XY, XY][]) {
      const f = face(p, q)
      f.block(trim, f.L / 2, f.L, 10.2, 10.85, 0.3, null)
      f.block(cu, f.L / 2, f.L, 10.85, ANNEX + 0.12, 0.36, cu, false)
      poly(cu, [f.P(0, ANNEX, 0), f.P(f.L, ANNEX, 0), f.P(f.L, ANNEX + 0.12, 0), f.P(0, ANNEX + 0.12, 0)], [-f.N[0], -f.N[1], 0])
      f.block(trim, f.L / 2, f.L, 6.0, 6.35, 0.15)
    }
    const fS = faceOut([x0, y0], [x1, y0], [0, -1])
    for (let k = 0; k < 5; k++) {
      const s = fS.L * (k + 0.5) / 5
      fS.arched(win, s, 1.5, 7.0, 8.9)
      fS.arched(win, s, 1.4, 1.9, 3.8)
      if (detail) fS.archBand(trim, s, 1.5, 8.9, 0.15, 0.1)
    }
    for (const [p, q] of [[[x0, y1], [x0, y0]], [[x1, y0], [x1, y1]]] as [XY, XY][]) {
      const f = face(p, q)
      f.arched(win, f.L / 2, 1.4, 7.0, 8.9)
    }
    // The block's rear wall over the north wing's roof: the top storey's paired windows.
    const fR = faceOut([BLOCK.x0, BLOCK.y0], [BLOCK.x1, BLOCK.y0], [0, -1])
    for (let k = 0; k < 6; k++) {
      const s = fR.L * (k + 0.5) / 6
      for (const sg of [-1, 1]) fR.quad(win, s + sg * 0.5, 0.75, 18.8, 20.5)
    }
  }

  // Stand everything on the street datum: every point above the ground goes
  // up by LIFT, so the walls and the plinth run down to y = 0 (see Ground).
  for (const part of [wall, trim, roof, cu, win, door]) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 1e-4) part.pos[i] += LIFT
  return { wall, trim, roof, cu, win, door }
}

// ===== Materials ==============================================================
/** The floodlights stand on the plaza before the north front: its faces, fading upward. */
const north = (p: V3, n: V3) => (n[1] > 0.5 && p[1] > 30 ? Math.max(0.35, 1 - 0.028 * (p[2] - LIFT)) : n[2] > 0.6 ? 0 : 0)
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.wall, material: { ...finish('altona-render', 0xe7e5df), floodlight: north } as MaterialSpec },
      { part: m.trim, material: { ...finish('altona-trim', 0xf7f5ef), floodlight: north } as MaterialSpec },
      { part: m.roof, material: { ...finish('altona-roof', 0x99958f) } },
      { part: m.cu, material: { ...finish('altona-copper', 0x9dbcae) } },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.door, material: { ...PALETTE.entrance, color: 0x5c4f45 } },
    ]
    const name = detail ? 'hamburg-altonaer-rathaus.detail' : 'hamburg-altonaer-rathaus'
    const glb = writeGlb('hamburg-altonaer-rathaus', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
