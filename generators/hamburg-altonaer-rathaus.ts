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
 *    entablature and a broad pediment, and the two attic pavilions rising
 *    over the main cornice. The pediment has a horizontal cornice level
 *    with the main cornice, two-step raking cornices with modillions, a
 *    tympanum set back 1.25 m with the ship relief as rounded masses, a
 *    stepped plinth on the apex and a winged seated figure with a staff on
 *    each slope's lower end.
 * 2. Long white three-storey wings: rusticated ground floor with arched
 *    windows, arched first-floor windows with aedicule hoods, rectangular
 *    second-floor windows, a frieze and a strong cornice with a thin
 *    verdigris coping (orthophoto), slightly projecting corner pavilions.
 * 3. The east front on Max-Brauer-Allee: a central risalit with giant
 *    pilasters and half columns, paired arched windows above, and a
 *    pediment on the main cornice: the arms under a mural crown between
 *    two lions in the recessed tympanum, a shell ornament on the apex and
 *    two putti bearing a crown at each end.
 * 4. The south front: an 11-bay risalit whose middle is an open loggia of
 *    four columns under a lower attic storey with five twin windows. It has
 *    no pediment (frontal photo by Gunnar Klack).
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
 *   the pediment, 21.6 m (estimated: the north photos show its coping a
 *   little below the pavilions'), the portico's podium 7.0 m, architrave
 *   and frieze 16.2-17.15, cornice to 17.9 m. Storeys: plinth to 0.9, ground floor
 *   windows 1.7-4.65, string course 6.0-6.45, first floor windows
 *   7.2-10.15, sill band 11.0-11.3, second floor windows 11.8-14.3, frieze
 *   15.0-16.4, cornice 16.8-17.9. The east pediment's apex is at 21.3 m (same pitch
 *   as the north one; with its 1.8 m ornament this gives the orthophoto's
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
 * - Sculpture (drawn with the tube and lump helpers of
 *   generators/sao-paulo-ipiranga-west-kit.ts) as bold masses after the photos: the main
 *   figures in their places, their poses simplified and the smaller ones
 *   merged; the Low model keeps three masses of the relief.
 * - Ground: the map's terrain is a surface model here: a hump of up to 8 m
 *   over the building and the park trees, falling to its lowest along the
 *   east wall (Max-Brauer-Allee), about 3 m under the north plaza, where
 *   the photos show level streets round the building. The map stands y = 0
 *   on the lowest ground under the plan (the east side), so the facades are
 *   built from a street datum LIFT = 3.3 m above y = 0 and the walls and
 *   plinth run down to y = 0. That frees the north portals (ground there
 *   up to 3.5 m) and leaves up to 3.3 m of plain base on the east. Still
 *   partly hidden: six courtyard windows, by 16-30 %, under the hump the
 *   surface model draws in the courtyard. Elevation 0.
 * - Night: "Altona Rathaus" (HamburgerJung) shows the north front floodlit
 *   from below; it carries _FLOODLIGHT, brightest at the portals. Windows
 *   glow; the doors are `entrance`.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { lump, tube, type Frame } from './sao-paulo-ipiranga-west-kit'

type XY = [number, number]

// ===== Heights (above the street datum) ======================================
const E = 18.0 // main cornice top / roof edge
const TOP = 22.7 // the attic pavilions' roof
const TOPC = 21.6 // the central block's roof between them, behind the pediment
const PED = 23.0 // north pediment apex (the roof edge)
const PEDE = 21.3 // east pediment apex
const PODIUM = 7.0 // top of the portico's podium (the balconies)
const ENT0 = 16.2, ENT1 = 17.15 // portico architrave and frieze
const BED = 17.45, GEI = 17.9 // every main cornice: modillions up to BED, the corona up to GEI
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
const LIFT = 3.3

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
const PED_HALF = 11.75 // the pediment's half span, cornice included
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
    /** A garland hanging between two points at height h: w wide, sagging by `sag`, d proud. */
    const swag = (part: Part, s: number, w: number, h: number, sag: number, d: number, n = 4) => {
      const up: V3[] = [], lo: V3[] = [], lb: V3[] = []
      for (let i = 0; i <= n; i++) {
        const u = (2 * i) / n - 1, c = 1 - u * u, x = s + (u * w) / 2
        up.push(P(x, h - (sag - 0.2) * c, d)); lo.push(P(x, h - 0.04 - sag * c, d)); lb.push(P(x, h - 0.2 - sag * c, 0))
      }
      for (let i = 0; i < n; i++) {
        poly(part, [lo[i], lo[i + 1], up[i + 1], up[i]], N)
        poly(part, [lb[i], lb[i + 1], lo[i + 1], lo[i]], [N[0], N[1], -1])
        poly(part, [P(s + (((2 * i) / n - 1) * w) / 2, up[i][2], 0), P(s + (((2 * i + 2) / n - 1) * w) / 2, up[i + 1][2], 0), up[i + 1], up[i]], [0, 0, 1])
      }
    }
    return { a, b, L, t, o, P, N, at, quad, arch, arched, archBand, block, hood, swag }
  }
  type Face = ReturnType<typeof face>
  /** The face of the ring edge between two corners given in any order, facing `out`. */
  const faceOut = (p: XY, q: XY, out: XY) => {
    const f = face(p, q)
    return f.o[0] * out[0] + f.o[1] * out[1] > 0 ? f : face(q, p)
  }

  /** On the north wall where the portico stands before it. */
  const behindPortico = (f: Face, s: number) => {
    const p = f.P(s, 0, 0)
    return Math.abs(p[1] - 35.5) < 0.01 && Math.abs(p[0] - AX) < PED_HALF
  }
  // ===== Pediments and their sculpture =========================================
  type Pediment = {
    /** A point u along the front (to the right, seen from outside), d out from the wall, z up. */
    P: (u: number, d: number, z: number) => V3
    half: number; apex: number; base: number; back: number; tymp: number; bed: number; corona: number
  }
  /**
   * A pediment on a horizontal cornice whose top is `base`: the tympanum set
   * back at depth `tymp` (render), raking cornices in two steps, a bed with
   * modillions at depth `bed` under a corona at depth `corona` (white), and
   * the copper on the slopes. Closed behind at depth `back`.
   */
  function pediment(o: Pediment) {
    const { P, half, apex, base, back, tymp, bed, corona } = o
    const zc = base + 0.46, sl = (apex - zc) / half, k = Math.hypot(1, sl)
    const top = (u: number) => apex - sl * Math.abs(u), c1 = 0.43 * k, c2 = 0.8 * k
    const u1 = Math.min(half, (apex - c1 - base) / sl), u2 = (apex - c2 - base) / sl
    const O = P(0, 0, 0), dir = (u: number, d: number, z: number): V3 => { const q = P(u, d, z); return [q[0] - O[0], q[1] - O[1], q[2] - O[2]] }
    const out = dir(0, 1, 0)
    poly(wall, [P(-u2, tymp, base), P(u2, tymp, base), P(0, tymp, apex - c2)], out)
    poly(trim, [P(-half, back, base), P(half, back, base), P(half, back, zc), P(0, back, apex), P(-half, back, zc)], dir(0, -1, 0))
    for (const g of [-1, 1]) {
      const h = g * half
      poly(trim, [P(h, corona, base), P(g * u1, corona, base), P(0, corona, apex - c1), P(0, corona, apex), P(h, corona, zc)], out)
      poly(wall, [P(g * u1, corona, base), P(g * u1, bed, base), P(0, bed, apex - c1), P(0, corona, apex - c1)], dir(-g * sl, 0, -1))
      poly(trim, [P(g * u1, bed, base), P(g * u2, bed, base), P(0, bed, apex - c2), P(0, bed, apex - c1)], out)
      poly(wall, [P(g * u2, bed, base), P(g * u2, tymp, base), P(0, tymp, apex - c2), P(0, bed, apex - c2)], dir(-g * sl, 0, -1))
      poly(cu, [P(h, back, zc), P(h, corona, zc), P(0, corona, apex), P(0, back, apex)], dir(g * sl, 0, 1))
      poly(trim, [P(h, back, base), P(h, corona, base), P(h, corona, zc), P(h, back, zc)], dir(g, 0, 0))
      if (detail) for (let u = 0.5; u < u1 - 0.9; u += 0.95) {
        // a modillion under the corona: front, two sides, underside
        const a = g * (u - 0.15), b = g * (u + 0.15), d = corona - 0.14, t = (v: number) => top(v) - c1, e = 0.27
        poly(trim, [P(a, d, t(a) - e), P(b, d, t(b) - e), P(b, d, t(b)), P(a, d, t(a))], out)
        for (const [v, q] of [[a, -g], [b, g]]) poly(trim, [P(v, bed, t(v) - e), P(v, d, t(v) - e), P(v, d, t(v)), P(v, bed, t(v))], dir(q, 0, 0))
        poly(trim, [P(a, bed, t(a) - e), P(b, bed, t(b) - e), P(b, d, t(b) - e), P(a, d, t(a) - e)], dir(0, 0, -1))
      }
    }
    return { top, inner: (u: number) => apex - c2 - sl * Math.abs(u) }
  }
  /** A local frame (u to the right, b into the wall, z up) at a point of a front, k its scale, `flat` the squeeze in depth. */
  const frameOn = (P: Pediment['P'], u: number, d: number, z: number, g = 1, flat = 1): Frame => {
    const o = P(u, d, z), a = P(u + g, d, z), b = P(u, d - flat * g, z)
    return { o, f: [a[0] - o[0], a[1] - o[1], 0], l: [b[0] - o[0], b[1] - o[1], 0], u: [0, 0, 1] }
  }
  const SIDES = detail ? 7 : 5
  /** A limb, drapery fold or wing in a relief: points [u, z] with a radius each, half sunk in the ground. */
  const limb = (F: Frame, pts: [number, number][], r: number[], n = SIDES) => tube(trim, F, pts.map(([u, z]): V3 => [u, 0, z]), r, n)
  const ball = (F: Frame, u: number, z: number, r: number) => lump(trim, F, [u, 0, z], r, SIDES)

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
    // The frieze's garlands, a swag every 1.9 m round the outer fronts; none
    // behind the portico, whose architrave hides the frieze.
    RING_MID.forEach((a, i) => {
      const b = RING_MID[(i + 1) % RING_MID.length], f = face(a, b)
      const n = Math.floor((f.L - 0.6) / 1.9)
      for (let k = 0; k < n; k++) {
        const s = (f.L - (n - 1) * 1.9) / 2 + k * 1.9
        if (!behindPortico(f, s)) f.swag(trim, s, 1.55, 16.15, 0.5, 0.16, 3)
      }
    })
  }
  // The main cornice: a bed moulding, modillions (detail) and the corona.
  band(trim, RING_TOP, 0, 0.16, 16.8, detail ? BED : 17.3, { top: null })
  band(trim, RING_TOP, 0, 0.62, detail ? BED : 17.3, GEI, { top: null })
  if (detail) RING_TOP.forEach((a, i) => {
    const f = face(a, RING_TOP[(i + 1) % RING_TOP.length]), n = Math.floor((f.L + 0.5) / 1.3)
    for (let k = 0; k < n; k++) {
      const s = f.L / 2 + (k - (n - 1) / 2) * 1.3
      if (!behindPortico(f, s)) f.block(trim, s, 0.3, 17.19, BED, 0.5, null)
    }
  })
  band(cu, RING_TOP, -0.4, 0.7, 17.9, E + 0.14, { bottom: false, back: true })
  // The coping's overhang underside, outside the cornice.
  {
    const A = offset(RING_TOP, 0.62), B = offset(RING_TOP, 0.7)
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
    band(trim, mid, 0, 0.14, TOPC - 0.75, TOPC - 0.1, { top: null })
    band(cu, mid, -0.35, 0.22, TOPC - 0.1, TOPC + 0.12, { back: true })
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
  box(trim, AX - 10.8, AX + 10.8, 35.5, 37.75, ENT0, ENT1, 'ts')
  if (detail) box(trim, AX - 10.88, AX + 10.88, 35.5, 37.83, 16.62, 16.74, 's')
  // The horizontal cornice under the pediment, level with the main cornice:
  // bed, modillions on the front and the two returns, corona.
  box(trim, AX - 10.95, AX + 10.95, 35.5, 37.9, ENT1, BED, 'ts')
  box(trim, AX - PED_HALF, AX + PED_HALF, 35.5, 38.5, BED, GEI, 's')
  if (detail) {
    for (let k = -11; k <= 11; k++) box(trim, AX + k * 0.95 - 0.15, AX + k * 0.95 + 0.15, 37.9, 38.36, BED - 0.26, BED, 'ts')
    for (const sg of [-1, 1]) for (const y of [36.65, 37.6]) {
      const x = AX + sg * 10.95
      box(trim, Math.min(x, x + sg * 0.66), Math.max(x, x + sg * 0.66), y - 0.15, y + 0.15, BED - 0.26, BED, sg > 0 ? 'tw' : 'te')
    }
  }
  // Eight Corinthian columns in four pairs.
  const pairs = [-9.05, -3.0, 3.0, 9.05]
  for (const pc of pairs) for (const sg of [-1, 1]) {
    const cx = AX + pc + sg * 0.75, cy = 36.75, n = detail ? 12 : 8
    if (detail) {
      cyl(trim, cx, cy, 0.78, 0.78, PODIUM, PODIUM + 0.28, n, true)
      cyl(trim, cx, cy, 0.66, 0.66, PODIUM + 0.28, PODIUM + 0.5, n, true)
      cyl(trim, cx, cy, 0.6, 0.52, PODIUM + 0.5, ENT0 - 1.1, n, false)
      // The ring at the top of the shaft's lower third (photos).
      cyl(trim, cx, cy, 0.66, 0.66, PODIUM + 2.75, PODIUM + 2.95, n, true)
      // The capital: a flaring bell, four corner volutes and the abacus.
      for (const a of [-1, 1]) for (const b of [-1, 1]) box(trim, cx + a * 0.56 - 0.17, cx + a * 0.56 + 0.17, cy + b * 0.52 - 0.17, cy + b * 0.52 + 0.17, ENT0 - 0.56, ENT0 - 0.22, 't')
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
      fp.quad(door, s, 2.6, 0.02, 3.5, 0.06)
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
  // The pediment (u runs to the viewer's right, so towards -x).
  {
    const P = (u: number, d: number, z: number): V3 => [AX - u, 35.5 + d, z]
    const { top, inner } = pediment({ P, half: PED_HALF, apex: PED, base: GEI, back: 0, tymp: 1.75, bed: 2.4, corona: 3.0 })
    // The stepped plinth on the apex, its top copper.
    for (const [w, z0, z1, d0, d1] of [[1.5, PED - 0.7, PED + 0.22, 0.7, 2.7], [0.85, PED + 0.22, PED + 0.62, 0.9, 2.5]]) {
      box(trim, AX - w, AX + w, 35.5 + d0, 35.5 + d1, z0, z1, 'tb')
      box(cu, AX - w, AX + w, 35.5 + d0, 35.5 + d1, z0, z1, 'bnsew')
    }
    // The relief (Garbers and Barlach): the genius leading the city ship, with
    // rowers and a helmsman, sea people and reclining figures in the corners.
    const Q = frameOn(P, 0, 1.8, GEI, 1, 0.62)
    if (detail) {
      // the sea under the ship
      limb(Q, [[-9.0, 0.06], [-6, 0.14], [-2, 0.16], [2, 0.14], [6, 0.12], [9.0, 0.06]], [0.1, 0.2, 0.24, 0.24, 0.2, 0.1])
      // the ship: hull, gunwale, the great curled prow
      limb(Q, [[-0.9, 0.75], [0.6, 0.5], [2.4, 0.5], [4.2, 0.85]], [0.42, 0.5, 0.46, 0.2])
      limb(Q, [[-1.2, 1.1], [0.8, 0.92], [2.6, 0.9], [4.5, 1.15]], [0.2, 0.16, 0.16, 0.12])
      limb(Q, [[-0.7, 0.5], [-1.35, 1.0], [-1.45, 1.7], [-0.95, 2.1], [-0.6, 1.75]], [0.34, 0.42, 0.36, 0.26, 0.14])
      // the genius over the prow: body and robe, arms forward, the wing sweeping back
      limb(Q, [[0.35, 1.35], [0.15, 2.0], [-0.02, 2.75], [-0.05, 3.15]], [0.46, 0.4, 0.34, 0.2])
      ball(Q, -0.12, 3.5, 0.27)
      limb(Q, [[-0.15, 3.0], [-0.9, 2.75], [-1.7, 2.55]], [0.17, 0.13, 0.1])
      limb(Q, [[0.1, 2.85], [0.9, 3.1], [1.9, 2.75], [2.9, 2.35]], [0.22, 0.34, 0.3, 0.08])
      limb(Q, [[0.2, 2.55], [1.1, 2.6], [2.2, 2.2]], [0.2, 0.26, 0.08])
      // three rowers
      for (const [u, z] of [[0.95, 1.85], [1.75, 1.8], [2.6, 1.6]]) { ball(Q, u, z, 0.2); limb(Q, [[u + 0.12, 1.0], [u + 0.05, z - 0.22]], [0.3, 0.2]) }
      // the helmsman leaning on his oar
      limb(Q, [[4.5, 0.85], [4.25, 1.4], [3.95, 1.85]], [0.34, 0.3, 0.18])
      ball(Q, 3.82, 2.12, 0.22)
      limb(Q, [[4.05, 1.7], [3.5, 1.5], [3.2, 1.65]], [0.13, 0.1, 0.09])
      limb(Q, [[2.75, 2.15], [4.9, 0.35]], [0.06, 0.1], 5)
      // sea people left of the prow: a bearded swimmer and the surf round him
      limb(Q, [[-2.2, 0.3], [-2.5, 1.0], [-2.75, 1.6]], [0.5, 0.42, 0.26])
      ball(Q, -2.85, 1.95, 0.25)
      limb(Q, [[-2.6, 1.4], [-3.4, 1.35], [-3.9, 0.9]], [0.17, 0.14, 0.1])
      limb(Q, [[-3.4, 0.35], [-3.2, 0.95], [-3.5, 1.35]], [0.32, 0.26, 0.1])
      // seated and reclining figures to the left corner
      limb(Q, [[-4.5, 0.35], [-4.7, 0.95], [-4.6, 1.35]], [0.38, 0.34, 0.2])
      ball(Q, -4.55, 1.68, 0.23)
      limb(Q, [[-4.6, 1.2], [-5.3, 1.0], [-5.9, 1.15]], [0.15, 0.12, 0.09])
      limb(Q, [[-4.8, 0.4], [-5.8, 0.65], [-6.5, 0.3]], [0.3, 0.24, 0.14])
      limb(Q, [[-6.4, 0.3], [-7.2, 0.5], [-7.6, 0.72]], [0.22, 0.26, 0.15])
      ball(Q, -7.75, 0.92, 0.18)
      limb(Q, [[-7.6, 0.25], [-8.6, 0.25], [-9.3, 0.12]], [0.18, 0.16, 0.07])
      // a winged sea creature and the crouching figures to the right corner
      limb(Q, [[5.4, 0.3], [5.75, 0.85], [6.35, 1.75]], [0.36, 0.3, 0.06])
      limb(Q, [[5.5, 0.7], [5.2, 1.25]], [0.3, 0.16])
      ball(Q, 5.12, 1.5, 0.2)
      limb(Q, [[7.0, 0.3], [6.8, 0.75], [6.95, 1.05]], [0.3, 0.26, 0.15])
      ball(Q, 7.05, 1.25, 0.17)
      limb(Q, [[7.1, 0.35], [8.0, 0.42], [9.2, 0.12]], [0.28, 0.2, 0.07])
    } else {
      limb(Q, [[-9.0, 0.1], [-5.5, 0.5], [-4.4, 0.6], [-2.2, 0.9], [-1.2, 1.6]], [0.06, 0.45, 0.6, 0.75, 0.05])
      limb(Q, [[-1.8, 0.8], [1.5, 0.6], [4.5, 1.0], [6.0, 0.6], [9.0, 0.1]], [0.05, 0.75, 0.75, 0.5, 0.06])
      limb(Q, [[0.4, 1.2], [0.0, 2.6], [-0.1, 3.5]], [0.55, 0.42, 0.16])
      limb(Q, [[0, 2.8], [1.4, 2.9], [2.9, 2.3]], [0.3, 0.36, 0.06])
    }
    // The winged seated figures on the slopes' lower ends, each on a plinth.
    for (const g of [-1, 1]) {
      const u = g * 9.75, z0 = top(u) + 0.42
      box(trim, AX - u - 0.85, AX - u + 0.85, 35.5 + 0.55, 35.5 + 2.1, inner(u) + 0.3, z0, 'b')
      const G = frameOn(P, u, 1.35, z0, g) // a runs outward from the axis, -b to the front (b changes side with g)
      const q = (a: number, d: number, z: number): V3 => [a, -d * g, z]
      const t = (pts: V3[], r: number[], n = SIDES) => tube(trim, G, pts, r, n)
      t([q(0.1, 0, 0), q(0.1, 0, 0.55)], [0.5, 0.42]) // the rock it sits on
      t([q(0.05, 0, 0.5), q(-0.08, 0.05, 1.05), q(-0.14, 0.08, 1.5)], [0.36, 0.33, 0.17])
      lump(trim, G, q(-0.2, 0.12, 1.83), 0.22, SIDES, 1.15)
      t([q(0.1, 0.1, 0.62), q(0.62, 0.3, 0.6), q(0.95, 0.3, 0.02)], [0.24, 0.18, 0.11]) // the outer leg down the slope
      if (detail) {
        t([q(0, 0.15, 0.62), q(0.1, 0.6, 0.6), q(0.05, 0.55, 0.02)], [0.24, 0.18, 0.11])
        t([q(-0.3, 0.1, 1.4), q(-0.6, 0.35, 1.3), q(-0.85, 0.3, 1.62)], [0.13, 0.11, 0.08]) // both hands on the staff
        t([q(0.1, 0.12, 1.4), q(-0.35, 0.45, 1.1), q(-0.82, 0.3, 1.15)], [0.13, 0.11, 0.08])
        t([q(-0.78, 0.3, 0.02), q(-0.9, 0.3, 2.35)], [0.07, 0.05], 6)
        lump(trim, G, q(-0.91, 0.3, 2.45), 0.13, 6)
      }
      for (const b of detail ? [-1, 1] : [1]) { // the wings, raised behind the shoulders
        t([q(0.0, -0.18, 1.25), q(0.35, -0.3 - b * 0.16, 1.95), q(0.62, -0.32 - b * 0.2, 1.75), q(0.85, -0.32 - b * 0.2, 0.7)], [0.12, 0.26, 0.26, 0.05])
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
      // the parapet's garlands between its corner blocks
      if (detail) {
        for (const k of [-1.55, 0, 1.55]) f.swag(trim, f.at(c + k), 1.4, 22.45, 0.35, 0.16)
        for (const e of [0.35, f.L - 0.35]) f.block(trim, e, 0.62, 21.65, TOP - 0.1, 0.16, null)
      }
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
    // The pediment over the risalit on the main cornice, its roof running 3 m back.
    const P = (u: number, d: number, z: number): V3 => [32.7 + d, yc + u, z]
    const zb = E + 0.14, half = 7.5
    const { top } = pediment({ P, half, apex: PEDE, base: zb, back: -2.6, tymp: -0.1, bed: 0.35, corona: 0.72 })
    // The arms of Altona under a mural crown between two lions.
    const Q = frameOn(P, 0, -0.06, zb, 1, 0.75)
    if (detail) {
      box(trim, 32.6, 32.98, yc - 0.55, yc + 0.55, zb + 0.35, zb + 1.5, 'w') // the shield
      limb(Q, [[0, 0.5], [0, 0.05]], [0.5, 0.1])
      for (const a of [-1, 1]) limb(Q, [[a * 0.65, 0.4], [a * 0.75, 1.0], [a * 0.6, 1.5]], [0.17, 0.2, 0.12]) // its scrolls
      limb(Q, [[0, 1.5], [0, 1.75], [0, 2.0]], [0.36, 0.3, 0.38]) // the crown
      for (const a of [-1, 1]) {
        limb(Q, [[a * 1.15, 0.4], [a * 1.6, 0.55], [a * 2.5, 0.42], [a * 3.1, 0.3]], [0.2, 0.36, 0.34, 0.22]) // the lion lying
        limb(Q, [[a * 1.75, 0.6], [a * 1.6, 1.25]], [0.42, 0.36]) // chest and mane
        ball(Q, a * 1.55, 1.5, 0.34)
        limb(Q, [[a * 1.5, 0.7], [a * 1.0, 0.35]], [0.17, 0.14])
        limb(Q, [[a * 3.1, 0.3], [a * 3.8, 0.2], [a * 4.4, 0.35]], [0.1, 0.07, 0.05], 6) // the tail
      }
    } else {
      limb(Q, [[0, 0.1], [0, 1.0], [0, 2.0]], [0.4, 0.75, 0.3])
      for (const a of [-1, 1]) limb(Q, [[a * 1.4, 1.7], [a * 1.7, 0.75], [a * 3.4, 0.25]], [0.2, 0.5, 0.15])
    }
    // On the slopes: the shell-crowned mask at the apex, putti bearing a mural
    // crown at both ends.
    for (const u of [0, -(half - 0.55), half - 0.55]) {
      const z0 = top(u) + (u ? 0.32 : 0.25), w = u ? 0.48 : 0.75
      box(trim, 32.7 - 0.55, 32.7 + 0.45, yc + u - w, yc + u + w, top(u) - 0.45, z0, 'b')
      const G = frameOn(P, u, -0.05, z0)
      if (!u) {
        tube(trim, G, [[-0.7, 0, 0.16], [0, 0, 0.3], [0.7, 0, 0.16]], [0.14, 0.3, 0.14], SIDES) // the foliage at its foot
        tube(trim, G, [[0, 0.16, 1.05], [0, -0.16, 1.05]], [0.66, 0.6], detail ? 12 : 8) // the shell
        if (detail) lump(trim, G, [0, -0.2, 0.9], 0.36, 8, 1.15)
      } else if (detail) {
        for (const a of [-1, 1]) {
          tube(trim, G, [[a * 0.26, 0, 0], [a * 0.28, 0, 0.5], [a * 0.18, 0, 0.95]], [0.12, 0.16, 0.15], 7)
          lump(trim, G, [a * 0.2, -0.05, 1.18], 0.15, 7)
          tube(trim, G, [[a * 0.2, 0, 0.95], [a * 0.42, 0, 1.2], [a * 0.22, 0, 1.48]], [0.07, 0.06, 0.05], 6)
        }
        tube(trim, G, [[0, 0, 1.35], [0, 0, 1.5], [0, 0, 1.78]], [0.22, 0.3, 0.36], 8)
      } else tube(trim, G, [[0, 0, 0], [0, 0, 0.9], [0, 0, 1.3], [0, 0, 1.75]], [0.36, 0.3, 0.2, 0.36], 6)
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
      fL.quad(door, fL.at(cxL + k), 1.7, 0.02, 3.6, 0.06)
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
