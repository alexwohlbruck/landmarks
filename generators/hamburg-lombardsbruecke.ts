/**
 * Lombardsbrücke (Johann Hermann Maack, 1865-68; widened 1902 from 32 to
 * 48 m for the rail), the stone arch bridge between the Binnenalster and the
 * Außenalster, Hamburg — procedural, CC0-1.0, no textures.
 * bun generators/hamburg-lombardsbruecke.ts
 *
 * Writes models/hamburg-lombardsbruecke.glb (low) and
 * models/hamburg-lombardsbruecke.detail.glb (detail: every baluster, the
 * cornice's modillions, the cast-iron candelabra with arms and five globes
 * each, the mesh fences on the rail walls, finer arch curves).
 *
 * The whole masonry bridge as one placement inside its OSM outline
 * way/370478529 (man_made=bridge, bridge:structure=arch, 60.6 x 48.6 m),
 * plus the abutment face walls, which run 3.7 m past the outline's ends on
 * both faces (68 m in all; published 69 m). Not drawn: the Kennedybrücke
 * (1953) about 50 m north, a separate plain bridge; the overhead line masts
 * and signals of the railway; the embankment wing walls and stairs beyond
 * y = ±34 (with the waiting room's doorway); the small pavilion at the north-east corner (no photo shows it
 * clearly).
 *
 * Frame: y along the bridge (BEARING 114.15, the outline's long sides; +y to
 * the east-south-east, St. Georg), x across (+x to the south-south-west, the
 * Binnenalster face that carries the road and the candelabra; -x the north
 * face of the 1902 rail widening), z up, metres. Anchor 9.997368, 53.556997,
 * the outline's area centroid. Outline faces at x = +24.34 and -24.27, ends
 * at y = ±30.3.
 *
 * Heights. Those below and in the code are over the waterline in Spekking's
 * near-orthographic south elevation, from which the masonry was scaled (by
 * the 20.0 m pier pitch measured on the orthophoto). That line is PHOTO =
 * 2.6 m NHN: Hamburg's DOM1 surface model (2022, 1 m) reads the walkway at
 * the south balustrade at 8.9-9.0 m NHN, the balustrades at 9.6-9.9 and
 * their pedestals at 10.2, which are 6.3, 7.35 and 7.65 m in the photo.
 * The roadways are the survey's own, in catalog/roadways/<id>.json: the road
 * crowns gently, 8.55 m NHN at the ends of the model and 8.82 at midspan;
 * the tracks fall from 9.55 in the west to 9.3 in the east; the north footway
 * is level at 8.83. The walkways beside the road stand a 0.12 m kerb over it,
 * within 0.1 m of the survey. The deck under the road is level at 8.25 m, at
 * least 0.3 m under it. OSM has no height or ele on the bridge.
 *
 * Ground. The map stands y = 0 at ZERO = 3.6 m NHN, so the model is built with
 * its roadways at their real heights over that: 5.0-5.2 m for the road. The
 * map's terrain is wrong here. Mapterhorn draws no water (about 3.0 m NHN)
 * under the bridge but a slope across it: from 0.3-1.9 m over y = 0 along the
 * south face (Binnenalster) up to 5.7-6.6 m along the north face
 * (Außenalster). On closed ground that leaves
 * - the south arches open from the drawn ground to their crowns, 2.8, 2.2 and
 *   1.7 m high from east to west, of 3.2 m;
 * - the north arches, piers and cornice wholly underground, and the north
 *   footway with them, up to 1.2 m deep: only the top of the north balustrade
 *   and the wall and fence beside the tracks show there;
 * - the road 1.7 m (west) and 3.1 m (east) over the drawn ground at the ends,
 *   closed by a plain wall (in reality the embankment's fill, with the street
 *   level with the deck; its coping is made up).
 * An earlier version stood 5 m higher to show the north arches, which put the
 * road 5 m over the real one. The arches can't be raised within the
 * bridge: their crowns are already as close under the deck as the real ones.
 * No `opening` is given either: to show the north arches it would have to cut a
 * basin 6-7 m deep into the false slope, with walls and a floor that don't
 * exist.
 *
 * Sources:
 * - OSM (ODbL): the outline way/370478529 (wikidata Q1868756); the road
 *   way/142770548 (primary, 5 lanes, x = 12.2), the four tracks
 *   way/22755635, 107828124 (main line, x = -1.7, -5.8) and 22755644,
 *   107828125 (S-Bahn, x = -11.2, -15.2), the footway way/24852489 along the
 *   north face (x = -21.6), the paths way/164247492 (between road and rail,
 *   x = 2.4) and way/370478532 (south sidewalk, x = 22.3). No building or
 *   building:part under the outline.
 * - LGV Hamburg DOM1 2022 (1 m surface model, dl-de/by-2-0): the heights
 *   above, and where the levels change across the bridge: the middle path from
 *   x = 1.2 to 4.4, the south sidewalk from 20.3, the tracks' bed from -17.8,
 *   the north footway outside it. The eastern half of both faces
 *   (y > 5) reads a flat 11.4-12.2 m, a temporary cover (scaffolding, it
 *   seems), and gives no heights.
 * - LGV Hamburg orthophoto 2024 (DOP, 20 cm; Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0, dl-de/by-2-0): the
 *   balustrade pedestals on both faces at 0, 20.0, 40.3 and 59.9 m from the
 *   west end (south) and the same pitch north, so piers at y = ±10 and end
 *   pilasters at y = ±30; the abutment faces continuing about 11 m past the
 *   ends; the cross section (sidewalk, road, middle path, rail walls, four
 *   tracks, north footway). LGV's LoD2 service (502) has no bridges anyway.
 * - Published (de.wikipedia "Lombardsbrücke"): stone bridge by Maack built
 *   1865 with the Verbindungsbahn; widened 1902 from 32 to 48 m; 69 m long;
 *   three segmental arches on two piers; four (of originally eight)
 *   cast-iron candelabra with four arms and five glass globes, cast
 *   1869-70 by the Carlshütte Delligsen to Carl Börner's design; a former
 *   steamer waiting room under the bridge.
 * - Photos (Wikimedia Commons, all evidence):
 *   - "S-Bahn auf der Lombardsbrücke, Hamburg-9090.jpg", Raimond Spekking,
 *     CC BY-SA 4.0 (2025): the whole south face square on; the heights
 *     scaled from it (51 px/m in a 4x crop): pier plinths to 1.2 m,
 *     springing 1.2, intrados crown 4.4, voussoir ring 0.9 m deep, frieze
 *     5.85, cornice top 6.3, balustrade top 7.35, pedestals 7.65,
 *     candelabra to 12.4; clear spans 18.0 m, pilasters 2.0 m; the
 *     abutments with oculus, small window and doorway; balustrade posts
 *     four to a span.
 *     https://commons.wikimedia.org/wiki/File:S-Bahn_auf_der_Lombardsbr%C3%BCcke,_Hamburg-9090.jpg
 *   - "Hamburg - Lombardsbrücke 01.jpg", Llez, CC BY-SA 3.0 (2026): the
 *     cleaned south face close up; colours (buff granite rings, pilasters
 *     and balustrade, rosy sandstone ashlar); the medallions beside the
 *     piers; the keystone plaque; candelabra over the piers and the end
 *     pilasters.
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Lombardsbr%C3%BCcke_01.jpg
 *   - "Hamburg 20260815 St. Petri Aussicht 08.jpg", NutzerAusBerlin, CC0
 *     (2026): the south face and the deck from above; four candelabra on
 *     the south face only.
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_St._Petri_Aussicht_08.jpg
 *   - "Hamburg - Lombardsbrücke - Kandelaber 01.jpg", Llez, CC BY-SA 3.0
 *     (2026): a candelabrum: stone pedestal, cast-iron base with putti,
 *     fluted column, four scrolled arms, five globes with dark caps.
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Lombardsbr%C3%BCcke_-_Kandelaber_01.jpg
 *   - "Lombardsbrücke Nordseite (1).jpg" and "(3).jpg", Pauli-Pirat, CC BY-SA
 *     4.0 (2018): the north face (pedestals without lamps, the rounded pier
 *     plinths, the cornice's modillion band), the north footway and the
 *     rail fence on its concrete wall.
 *     https://commons.wikimedia.org/wiki/File:Lombardsbr%C3%BCcke_Nordseite_(1).jpg
 *     https://commons.wikimedia.org/wiki/File:Lombardsbr%C3%BCcke_Nordseite_(3).jpg
 *   - "Lombardsbrücke nach der Sanierung (2).jpg", Pauli-Pirat, CC BY-SA 4.0
 *     (2016): the road, the south candelabra, the rail wall and fence.
 *     https://commons.wikimedia.org/wiki/File:Lombardsbr%C3%BCcke_nach_der_Sanierung_(2).jpg
 *   - "Lombardsbrücke (Hamburg).jpg", Bernhard Diener, CC BY-SA 4.0 (2018):
 *     the north-west corner, the arch ring and pier from the bank.
 *     https://commons.wikimedia.org/wiki/File:Lombardsbr%C3%BCcke_(Hamburg).jpg
 *   - "Hamburg Lombardsbrücke DS454.jpg" and "DS481.jpg", AltSylt, CC BY-SA
 *     4.0 (2015): both faces from the banks before cleaning (form only).
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Lombardsbr%C3%BCcke_DS454.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Lombardsbr%C3%BCcke_DS481.jpg
 *   - "Hh-lombardsbruecke.jpg", Staro1, CC BY-SA 3.0 (2006): the north face,
 *     three equal arches.
 *     https://commons.wikimedia.org/wiki/File:Hh-lombardsbruecke.jpg
 * - Look-only references: none.
 *
 * Estimated (from the photos above, scaled by the orthophoto's pitch):
 * - arches: 18.0 m clear, springing 1.2 m, crown 4.4 m, drawn as
 *   half-ellipses (Wikipedia calls them segmental arches, but Spekking's
 *   square-on photo shows the intrados rising near-vertically from the
 *   pier plinths: at 1.2, 3.1 and 5.1 m from the springing it reads 2.55,
 *   3.82 and 4.31 m, which a half-ellipse fits within 0.3 m and a circular
 *   segment misses by 0.6 m); voussoir ring 0.9 m deep, 0.15 m proud;
 *   keystone 0.9 m wide;
 * - piers: pilasters 2.0 m wide, 0.3 m proud, to the frieze; plinths
 *   3.0 m wide, 1.0 m proud, to 1.2 m with rounded corners (the rounded
 *   pier bases in the Nordseite photos);
 * - medallions 1.0 m across at 4.6 m beside each pilaster;
 * - balustrade 1.05 m on the walkways, posts 0.6 m at 3.6 m, pedestals
 *   2.0 m wide to 7.65 m over every pilaster on both faces;
 * - candelabra: cast base 1.0 m square to 8.9 m, column to 11.1 m, four
 *   arms to globes at 0.62 m, the centre globe higher, top 12.5 m;
 * - abutments: the body runs square to y = ±34 (3.7 m past the
 *   outline; the real walls run on to about ±42 with the old waiting
 *   room's doorway at ±37.6, left out to keep the model near the outline
 *   and the published 69 m), oculus at 32.6 m (south face);
 * - cross section: rail walls 0.5 m thick, 0.9 m over the walkways, fences
 *   to 2.3-2.6 m over them (detail only).
 * - colours, sampled across the photos and pulled to the palette:
 *   south face as cleaned after 2016 (Spekking 2025, St. Petri 2026: piers
 *   #b9ae9d, spandrels #aca091; Llez 2026 close up #c8ae94 / #b28f7b),
 *   drawn a mid warm grey granite #b5aa9a and a dull rose-grey sandstone
 *   #a68f82. The north face is sooty (Nordseite 2018, Staro1 2006, Diener
 *   2018), but its spandrels show the same red sandstone and its arch rings a
 *   paler grey than its piers: sandstone, granite rings, and piers, cornice
 *   and balustrade in a weathered tone #6b625a. The soffits and the piers'
 *   inner sides are in that dark tone so the openings read as arches. The
 *   walkways are in the granite.
 *
 * Surfaces. The map draws the road. The model draws the walkways (the south
 * sidewalk, the path between road and rail, the north footway) in the granite
 * and the rail corridor's track bed (rails in the detail model), as STYLE.md
 * and docs/reference.md "Bridges" have it (the model owns walkways and tracks; the map leaves a rail deck out
 * within the model's reach); the batch lead confirmed this.
 *
 * Night: the candelabra's globes carry `lamp` caps (in the iron's paint),
 * which the map lights as warm points; the stone is not floodlit. The
 * globes themselves are drawn in the granite (opal glass by day).
 *
 * Doubts: the map's terrain (above); the north abutments' openings; the soffit's real finish
 * (yellow brick with a diamond pattern), drawn in the stone.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { triangulate } from './chi-aon-center'
import { box, beam, countParts, loftSolid, one, type Skin } from './sf-golden-gate-bridge'

export const ID = 'hamburg-lombardsbruecke'
export const BEARING = 114.15

type XY = [number, number]

// ---- Frame and evidence ---------------------------------------------------------------

const XS = 24.34, XN = -24.27       // the outline's faces
const PHOTO = 2.6                   // the photo's waterline, m NHN: heights here are over it
const ZERO = 3.6                    // where the map stands y = 0, m NHN (the roadway file's `zero`)
const DECK = 8.25 - PHOTO           // deck top under road and rail
const WALK = 6.3                    // cornice top
/** Surfaces along the bridge, m NHN at the places YS (survey, see "Heights"). */
const YS = [-34, -17, 0, 17, 34]
const ROAD = [8.55, 8.74, 8.82, 8.76, 8.58]
const KERBED = ROAD.map((h) => h + 0.12)     // the walkways beside the road
const NORTH = YS.map(() => 8.83)             // the north footway
const TRACK = [9.55, 9.48, 9.42, 9.37, 9.32] // the track bed's ballast
const SPRING = 1.2, CROWN = 4.4     // intrados: springing and crown
const HALF = 9.0                    // half the clear span
const RISE = CROWN - SPRING         // the arch is a half-ellipse, HALF by RISE
const RING = 0.9
const ARCHES = [-20, 0, 20]
const PIERS = [-10, 10]
const ENDS = [-30, 30]
const PIL = 1.0                     // half a pilaster's width
const ABUT = 34                     // the body and its abutment walls run to ±ABUT, 3.7 m past the outline
/** From heights over the photo's waterline to heights over y = 0. */
const LIFT = PHOTO - ZERO
const G = -LIFT                     // y = 0, in heights over the photo's waterline
const LAMPS = [-30, -10, 10, 30]    // candelabra, south face only
const TRACKS = [-1.7, -5.8, -11.2, -15.2]   // OSM track centre lines

// ---- Parts ----------------------------------------------------------------------------

const granite = new Part(), sandstone = new Part(), weathered = new Part(), iron = new Part(), ballast = new Part(), lamp = new Part()
const IR = one(iron), LA = one(lamp)
/** The face being drawn: sandstone panels on both, dressings in clean granite on the south face, in weathered stone on the north one; the arch rings are granite on both. */
let stone = granite, sand = sandstone, ST = one(granite), SA = one(sandstone)
function useFace(sg: number) {
  stone = sg > 0 ? granite : weathered; sand = sandstone
  ST = one(stone); SA = one(sand)
}
const PATH: Skin = () => granite

const ftri = (p: Part, a: V3, b: V3, c: V3, n: V3) => p.tri(a, b, c, undefined, undefined, undefined, [n, n, n])
const area2 = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2

/** Per-edge treatment of an extruded outline: its part, and smooth (y, z) normals at its two ends. */
type Edge = { part: Part | null; n?: [XY, XY] }

/**
 * A closed solid: an outline in (y, z), counter-clockwise, extruded across
 * x from x0 to x1. Caps in `cap0` (at x0) and `cap1` (at x1); edge i (from
 * vertex i to i+1) in edges[i].part, skipped when null.
 */
function extrudeX(poly: XY[], x0: number, x1: number, cap0: Part | null, cap1: Part | null, edges: Edge[]) {
  if (area2(poly) <= 0) throw new Error('outline must be counter-clockwise')
  const tris = triangulate(poly)
  for (const [a, b, c] of tris) {
    if (cap1) ftri(cap1, [x1, ...poly[a]], [x1, ...poly[b]], [x1, ...poly[c]], [1, 0, 0])
    if (cap0) ftri(cap0, [x0, ...poly[a]], [x0, ...poly[b]], [x0, ...poly[c]], [-1, 0, 0])
  }
  for (let i = 0; i < poly.length; i++) {
    const e = edges[i]
    if (!e.part) continue
    const a = poly[i], b = poly[(i + 1) % poly.length]
    const es = b[0] - a[0], ez = b[1] - a[1], L = Math.hypot(es, ez)
    const flat: V3 = [0, ez / L, -es / L]
    const na: V3 = e.n ? [0, e.n[0][0], e.n[0][1]] : flat, nb: V3 = e.n ? [0, e.n[1][0], e.n[1][1]] : flat
    const A0: V3 = [x0, a[0], a[1]], A1: V3 = [x1, a[0], a[1]], B0: V3 = [x0, b[0], b[1]], B1: V3 = [x1, b[0], b[1]]
    e.part.tri(A0, A1, B1, undefined, undefined, undefined, [na, na, nb])
    e.part.tri(A0, B1, B0, undefined, undefined, undefined, [na, nb, nb])
  }
}

/** x range of something on face sg (+1 south, -1 north): `proud` outside the face, `inside` behind it. */
const fx = (sg: number, proud: number, inside = 0): [number, number] =>
  sg > 0 ? [XS - inside, XS + proud] : [XN - proud, XN + inside]

/** An upright box on face sg. */
function fbox(skin: Skin, sg: number, y0: number, y1: number, z0: number, z1: number, proud: number, inside = 0, r = 0, top = 0) {
  const [x0, x1] = fx(sg, proud, inside)
  box(skin, x0, x1, y0, y1, z0, z1, { r, top, bottom: z0 > G })
}

/** A disc lying in face sg's plane: an n-gon of radius r at (y, z), proud of the face. */
function disc(p: Part, sg: number, y: number, z: number, r: number, proud: number, n: number, from = 0) {
  const poly: XY[] = Array.from({ length: n }, (_, i) => {
    const t = (2 * Math.PI * (i + 0.5)) / n
    return [y + r * Math.cos(t), z + r * Math.sin(t)]
  })
  const [x0, x1] = fx(sg, proud, -from)
  extrudeX(poly, x0, x1, sg < 0 ? p : null, sg > 0 ? p : null, poly.map(() => ({ part: p })))
}

// ---- The core: spandrels, piers and soffits as one solid --------------------------------

function core(seg: number) {
  const poly: XY[] = [], edges: Edge[] = []
  const push = (q: XY, e: Edge) => { poly.push(q); edges.push(e) }
  push([-ABUT, G], { part: stone })                 // bottom to the first arch
  for (const c of ARCHES) {
    push([c - HALF, G], { part: weathered })             // pier side up to the springing
    const pts = arch(c, seg)
    pts.forEach(([q, n], i) => push(q, i < seg ? { part: weathered, n: [[-n[0], -n[1]], [-pts[i + 1][1][0], -pts[i + 1][1][1]]] } : { part: weathered }))
    push([c + HALF, G], { part: stone })                 // bottom under the next pier
  }
  push([ABUT, G], { part: sandstone })              // east end
  push([ABUT, DECK], { part: stone })               // deck top
  push([-ABUT, DECK], { part: sandstone })          // west end
  // The springing points sit at c ± HALF; the polygon steps straight up to them.
  extrudeX(poly, XN, XS, sandstone, sandstone, edges)
}

/** The intrados of arch c, left springing to right, with its outward (away from the opening's centre) normals. */
function arch(c: number, seg: number): [XY, XY][] {
  return Array.from({ length: seg + 1 }, (_, i) => {
    const t = Math.PI - (Math.PI * i) / seg
    const q: XY = [c + HALF * Math.cos(t), SPRING + RISE * Math.sin(t)]
    const nx = RISE * Math.cos(t), nz = HALF * Math.sin(t), l = Math.hypot(nx, nz)
    return [q, [nx / l, nz / l]] as [XY, XY]
  })
}

/** A voussoir ring on face sg: an annular sector round arch c. */
function ring(sg: number, c: number, seg: number) {
  const poly: XY[] = [], edges: Edge[] = [] // its two feet are open: they stand on the pilaster plinths
  const pts = arch(c, seg)
  const outer = pts.map(([q, n]) => [[q[0] + RING * n[0], q[1] + RING * n[1]], n] as [XY, XY]).reverse()
  outer.forEach(([q, n], i) => { poly.push(q); edges.push(i < seg ? { part: granite, n: [n, outer[i + 1][1]] } : { part: null }) })
  pts.forEach(([q, n], i) => { poly.push(q); edges.push(i < seg ? { part: granite, n: [[-n[0], -n[1]], [-pts[i + 1][1][0], -pts[i + 1][1][1]]] } : { part: null }) })
  const [x0, x1] = fx(sg, 0.15)
  extrudeX(poly, x0, x1, sg < 0 ? granite : null, sg > 0 ? granite : null, edges)
}

// ---- Faces --------------------------------------------------------------------------------

function face(sg: number, detail: boolean) {
  const seg = detail ? 22 : 12
  for (const c of ARCHES) {
    ring(sg, c, seg)
    // keystone with its plaque
    fbox(PATH, sg, c - 0.45, c + 0.45, CROWN - 0.1, CROWN + RING + 0.15, 0.27, 0, 0.05)
  }
  // Pilasters and their plinths, on the piers and at the ends.
  for (const c of [...PIERS, ...ENDS]) {
    fbox(ST, sg, c - PIL, c + PIL, 1.2, 5.85, 0.3, 0, detail ? 0.08 : 0)
    fbox(ST, sg, c - PIL - 0.5, c + PIL + 0.5, G, 1.2, 1.0, 0.8, 0.7, detail ? 0.12 : 0)
  }
  // Medallions beside each pilaster, above the rings.
  for (const c of [...PIERS, ...ENDS]) for (const d of [-1, 1]) {
    const y = c + d * (PIL + 0.6)
    if (Math.abs(y) > 30) continue
    disc(stone, sg, y, 4.6, 0.5, 0.12, detail ? 12 : 8)
    if (detail) disc(sand, sg, y, 4.6, 0.3, 0.19, 10)
  }
  // Abutment walls past the ends.
  for (const e of [-1, 1]) {
    if (sg > 0) {
      // oculus with its small window under it
      const yo = e * 32.6
      disc(stone, sg, yo, 4.6, 0.55, 0.12, detail ? 14 : 10)
      disc(iron, sg, yo, 4.6, 0.36, 0.19, detail ? 14 : 10)
      fbox(ST, sg, yo - 0.4, yo + 0.4, 2.2, 3.2, 0.1)
      fbox(IR, sg, yo - 0.25, yo + 0.25, 2.35, 3.05, 0.17, -0.06)
    }
  }
  // Frieze and cornice, the whole length.
  fbox(ST, sg, -ABUT, ABUT, 5.85, 6.05, 0.18)
  fbox(ST, sg, -ABUT, ABUT, 6.05, WALK, 0.32, 0, 0, 0.06)
  if (detail) {
    // modillions under the cornice
    for (let y = -ABUT + 0.5; y < ABUT - 0.3; y += 0.7) fbox(ST, sg, y - 0.12, y + 0.12, 5.88, 6.05, 0.3)
  }
  balustrade(sg, detail)
}

/** Posts (half-width 0.3) and pedestals (half-width 1.0) along a face. */
function posts(): [number, number, boolean][] {
  const out: [number, number, boolean][] = []
  for (const c of [...PIERS, ...ENDS]) out.push([c - PIL, c + PIL, true])
  for (const c of ARCHES) for (let k = 1; k <= 4; k++) { const y = c - 9 + 3.6 * k; out.push([y - 0.3, y + 0.3, false]) }
  for (const e of [-1, 1]) {
    out.push(e < 0 ? [-ABUT, -ABUT + 1.0, true] : [ABUT - 1.0, ABUT, true])
  }
  return out.sort((a, b) => a[0] - b[0])
}

function balustrade(sg: number, detail: boolean) {
  const P = detail ? posts() : posts().filter((p) => p[2])
  if (!detail) {
    // The low model: plinth, a set-back screen for the balusters and the
    // handrail, continuous; only the pedestals break them.
    fbox(ST, sg, -ABUT, ABUT, WALK, 6.5, 0.1, 0.5)
    fbox(ST, sg, -ABUT, ABUT, 6.5, 7.1, -0.04, 0.4)
    fbox(ST, sg, -ABUT, ABUT, 7.1, 7.35, 0.1, 0.5)
  }
  for (const [y0, y1, ped] of P) {
    if (ped) {
      fbox(ST, sg, y0, y1, WALK, 7.5, 0.3, 0.6, 0.06)
      fbox(ST, sg, y0 - 0.08, y1 + 0.08, 7.5, 7.65, 0.38, 0.68, 0.05)
    } else fbox(ST, sg, y0, y1, WALK, 7.4, 0.15, 0.55, 0.04)
  }
  for (let i = 0; detail && i + 1 < P.length; i++) {
    const y0 = P[i][1], y1 = P[i + 1][0]
    if (y1 - y0 < 0.2) continue
    fbox(ST, sg, y0, y1, WALK, 6.5, 0.1, 0.5)            // plinth
    fbox(ST, sg, y0, y1, 7.1, 7.35, 0.1, 0.5, 0, 0.04)   // handrail
    const n = Math.max(1, Math.round((y1 - y0 - 0.1) / 0.32))
    const step = (y1 - y0) / n
    const xc = sg > 0 ? XS - 0.2 : XN + 0.2
    for (let k = 0; k < n; k++) baluster(xc, y0 + step * (k + 0.5))
  }
}

/** One baluster: a square-section vase from the plinth to the handrail, sides only. */
function baluster(x: number, y: number) {
  const prof: [number, number][] = [[6.5, 0.085], [6.62, 0.085], [6.8, 0.11], [6.98, 0.05], [7.1, 0.08]]
  const rings = prof.map(([z, h]) => [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z]] as V3[])
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    stone.quad(rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i])
  }
}

// ---- Deck, walkways, rail walls --------------------------------------------------------------

/** A surface along the whole bridge from x0 to x1, its top at heights `top` (m NHN) at YS, standing on the deck: top, sides and ends. */
function strip(skin: Skin, x0: number, x1: number, top: number[], z0 = DECK, inset = 0) {
  const q = (n: V3, a: V3, b: V3, c: V3, d: V3) => { const p = skin(n); ftri(p, a, b, c, n); ftri(p, a, c, d, n) }
  const z = top.map((h) => h - PHOTO), last = YS.length - 1
  const ys = YS.map((y) => y - Math.sign(y) * inset)
  for (let i = 0; i < last; i++) {
    const [a, b] = [ys[i], ys[i + 1]]
    q([0, 0, 1], [x0, a, z[i]], [x1, a, z[i]], [x1, b, z[i + 1]], [x0, b, z[i + 1]])
    q([1, 0, 0], [x1, a, z0], [x1, b, z0], [x1, b, z[i + 1]], [x1, a, z[i]])
    q([-1, 0, 0], [x0, b, z0], [x0, a, z0], [x0, a, z[i]], [x0, b, z[i + 1]])
  }
  q([0, -1, 0], [x0, ys[0], z0], [x1, ys[0], z0], [x1, ys[0], z[0]], [x0, ys[0], z[0]])
  q([0, 1, 0], [x1, ys[last], z0], [x0, ys[last], z0], [x0, ys[last], z[last]], [x1, ys[last], z[last]])
}

function deck(detail: boolean) {
  // walkways: south sidewalk, the path between road and rail, the north
  // footway; the outer ones' sides carry the spandrels on up to the frieze
  strip((n) => (n[0] > 0.7 ? sandstone : granite), 20.3, XS, KERBED)
  strip(PATH, 1.2, 4.4, KERBED)
  strip((n) => (n[0] < -0.7 ? sandstone : granite), XN, -18.3, NORTH)
  // The closed ends: a coping under the deck, so the end walls read as abutments.
  for (const e of [-1, 1]) {
    const [y0, y1] = e < 0 ? [-ABUT - 0.18, -ABUT] : [ABUT, ABUT + 0.18]
    box(PATH, XN - 0.18, XS + 0.18, y0, y1, 5.25, DECK, { r: 0, bottom: true })
  }
  // The track bed between the rail walls, and in the detail model the four
  // tracks' rails as bold bars at OSM's positions.
  strip(one(ballast), -17.8, 0.7, TRACK)
  if (detail) for (const xt of TRACKS) for (const d of [-0.75, 0.75])
    strip(IR, xt + d - 0.05, xt + d + 0.05, TRACK.map((h) => h + 0.16), 9.25 - PHOTO, 0.1)
  // concrete walls each side of the tracks, with their mesh fences (detail)
  const wall = 9.75 - PHOTO
  for (const [x0, x1, fence] of [[0.7, 1.2, 8.55], [-18.3, -17.8, 8.8]] as [number, number, number][]) {
    box(ST, x0, x1, -ABUT, ABUT, DECK, wall, { r: 0, bottom: false, top: 0.05 })
    if (!detail) continue
    const xc = (x0 + x1) / 2
    for (let y = -ABUT + 0.4; y <= ABUT - 0.3; y += (2 * ABUT - 0.8) / 24)
      box(IR, xc - 0.05, xc + 0.05, y - 0.05, y + 0.05, wall, fence, { r: 0, bottom: false })
    for (const z of [wall + 0.25, fence - 0.1]) beam(IR, [xc, -ABUT + 0.4, z], [xc, ABUT - 0.4, z], 0.08, 0.08, [1, 0, 0])
  }
}

// ---- Candelabra ----------------------------------------------------------------------------------

const ringAt = (x: number, y: number, r: number, n: number, z: number): V3[] =>
  Array.from({ length: n }, (_, i) => { const t = (2 * Math.PI * (i + 0.5)) / n; return [x + r * Math.cos(t), y + r * Math.sin(t), z] as V3 })

function lantern(x: number, y: number, z0: number, detail: boolean) {
  const n = detail ? 10 : 5
  const prof: [number, number][] = detail
    ? [[0, 0.07], [0.1, 0.19], [0.26, 0.25], [0.44, 0.22], [0.56, 0.13]]
    : [[0, 0.1], [0.22, 0.28], [0.5, 0.14]]
  loftSolid(ST, prof.map(([dz, r]) => ringAt(x, y, r, n, z0 + dz)))
  const top = z0 + prof[prof.length - 1][0]
  // the dark cap: a `lamp` bead, lit at night
  const m = detail ? 8 : 3
  loftSolid(LA, [ringAt(x, y, 0.16, m, top - 0.02), ringAt(x, y, 0.1, m, top + 0.12), ringAt(x, y, 0.03, m, top + 0.2)])
}

function candelabrum(y: number, detail: boolean) {
  const x = XS - 0.15, b = 7.65
  const n = detail ? 12 : 6
  // the cast base with the putti, stepped
  box(IR, x - 0.55, x + 0.55, y - 0.55, y + 0.55, b, b + 0.3, { r: detail ? 0.08 : 0, bottom: false })
  loftSolid(IR, detail
    ? [ringAt(x, y, 0.62, 8, b + 0.3), ringAt(x, y, 0.62, 8, b + 0.75), ringAt(x, y, 0.36, 8, b + 1.05), ringAt(x, y, 0.3, 8, b + 1.3)]
    : [ringAt(x, y, 0.62, 6, b + 0.3), ringAt(x, y, 0.55, 6, b + 0.8), ringAt(x, y, 0.28, 6, b + 1.3)], [false, true])
  // the column, with a collar
  loftSolid(IR, detail
    ? [ringAt(x, y, 0.2, n, b + 1.3), ringAt(x, y, 0.15, n, b + 2.1), ringAt(x, y, 0.2, n, b + 2.25), ringAt(x, y, 0.13, n, b + 2.45), ringAt(x, y, 0.1, n, 11.2)]
    : [ringAt(x, y, 0.2, n, b + 1.3), ringAt(x, y, 0.14, n, b + 2.3), ringAt(x, y, 0.11, n, 11.2)], [false, true])
  // four arms to four globes, the fifth on top
  const za = 11.05, ra = 0.62, zg = 11.35
  for (let k = 0; k < 4; k++) {
    const t = Math.PI / 4 + (k * Math.PI) / 2, gx = x + ra * Math.cos(t), gy = y + ra * Math.sin(t)
    const mx = x + ra * 0.55 * Math.cos(t), my = y + ra * 0.55 * Math.sin(t)
    if (detail) {
      beam(IR, [x, y, za - 0.12], [mx, my, za - 0.05], 0.09, 0.09, [0, 0, 1])
      beam(IR, [mx, my, za - 0.05], [gx, gy, zg + 0.02], 0.09, 0.09, [0, 0, 1])
    } else beam(IR, [x, y, za - 0.1], [gx, gy, zg + 0.02], 0.13, 0.13, [0, 0, 1])
    lantern(gx, gy, zg, detail)
  }
  loftSolid(IR, [ringAt(x, y, 0.1, 6, 11.18), ringAt(x, y, 0.06, 6, 11.7)], [false, false])
  lantern(x, y, 11.68, detail)
}

// ---- Build ----------------------------------------------------------------------------------------

function build(detail: boolean) {
  for (const p of [granite, sandstone, weathered, iron, ballast, lamp]) { p.pos.length = 0; p.nrm.length = 0; p.uv.length = 0 }
  core(detail ? 22 : 12)
  for (const sg of [-1, 1]) { useFace(sg); face(sg, detail) }
  useFace(1)
  deck(detail)
  for (const y of LAMPS) candelabrum(y, detail)
  for (const p of [granite, sandstone, weathered, iron, ballast, lamp])
    for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
}

const STONE = finish('granite', 0xb5aa9a)
const SAND = finish('sandstone', 0xa68f82)
const WEATHERED = finish('weathered-stone', 0x6b625a)
const IRON = finish('cast-iron', 0x4a4f57, 0.6)
const BALLAST = finish('track-bed', 0xa08a78, 0.95)
const LAMP = finish('lamp', 0x3d4046, 0.6)

const extras = {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the outline centroid, on the lowest drawn ground',
  bearing: BEARING, elevation: 0, roadway: Number((ROAD[2] - ZERO).toFixed(2)),
}

if (import.meta.main) {
  const out: [string, number, number][] = []
  for (const detail of [false, true]) {
    build(detail)
    const list = [
      { part: granite, material: STONE }, { part: sandstone, material: SAND }, { part: weathered, material: WEATHERED }, { part: iron, material: IRON },
      { part: ballast, material: BALLAST }, { part: lamp, material: LAMP },
    ]
    const file = detail ? `${ID}.detail.glb` : `${ID}.glb`
    const [maxTris, maxBytes] = detail ? [40000, 1536 * 1024] : [5000, 250 * 1024]
    const tris = countParts(list)
    const glb = writeGlb('Lombardsbrücke', list, extras)
    if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
    if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    out.push([file, tris, glb.length])
  }
  for (const [f, t, b] of out) console.log(`${f}: ${t} triangles, ${b} bytes`)
}
