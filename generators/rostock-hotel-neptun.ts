/**
 * Hotel Neptun, Seestraße 19, Warnemünde (Rostock): original procedural
 * geometry, CC0-1.0, no textures.  bun generators/rostock-hotel-neptun.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-hotel-neptun.glb, the low model: every room's balcony as a
 *   solid ledge with its window behind, the glazed top floor, the south
 *   end's stack and stair, all the letters, the podium with its gallery;
 * - models/rostock-hotel-neptun.detail.glb: thin balcony parapets and slabs
 *   with handrails and divided windows, the storey joints of the blank south
 *   end, the stack's rings, flues and cage, the roof's aerials, plant and
 *   sign posts, the louvres, the podium's mullions and railings, the spiral
 *   stair to the promenade, the canopy's lettering.
 *
 * Frame: x east, y north, z up, metres, turned to bearing 349 (+y runs
 * along the slab toward the sea). Anchor lng 12.077533, lat 54.178837, the
 * centroid of OSM way/34329576. The plan is laid out about 12.07760,
 * 54.17887 (the point the batch plan gave) and moved 5.02 m west and
 * 2.74 m south onto the anchor at the end of build().
 *
 * One building: the hotel by Fritz Jaenecke and Sten Samuelson (Malmö),
 * built 1969-1971 with the Swedish firm SIAB, a slab of hotel rooms on a
 * two-storey podium on the dune behind the beach. The car park deck to the south (way/34329570, 6 m)
 * abuts the podium but is its own building and is left to the map. The round
 * shape north of the outline (way/204837291) is the gallery's spiral stair
 * (q11), drawn in the detail model.
 *
 * Identity, in order: the tall white slab whose long sides are a sawtooth
 * of balconies, every room's front turned toward the sea, so it reads as a
 * dense window grid from the beach and as blank white party walls from the
 * south; the gold HOTEL NEPTUN letters standing on rails on the roof, one
 * row facing west and one facing east; the north end's blank shaft with
 * Neptune's trident between two stacks of balconies; the blank south end
 * with its red-brown stack, round stair and upright NEPTUN; the glazed
 * Sky-Bar floor under a zigzag white fascia; the teal louvred storey under
 * the rooms; the podium's gallery on columns and its glass storeys with
 * teal frames under dark, far-reaching roof edges.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/34329576, building=hotel,
 *    name Hotel Neptun, height 63.03 m, 18 levels, wikidata Q874013, and its
 *    parts: the slab (way/204837286, its sawtooth sides traced tooth by
 *    tooth) and its core (way/204837290); the podium (way/204837278,
 *    way/204837279); the glass restaurant storey (way/204837285) and the
 *    east upper storey (way/204837289); the rooftop plant room
 *    (way/204906892), flue (way/204906894) and stair (way/204906902); the
 *    glass pyramids (way/204906888, way/204906889) and skylight
 *    (way/204837283); the drive's canopy (way/204837288, way/204837282).
 *    The plan comes from these outlines: the slab 50.6 x 22.8 m over its
 *    balconies. OSM traces the teeth 1.2 m deep; they are drawn 1.5 m, to
 *    the parapets' outer face. The bearing is the slab's long sides.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). All heights below come
 *    from it. Its roofs agree with the OSM plan for the podium; the slab's
 *    roof sits about 4 m west and 3 m north of the OSM slab, the same lean
 *    the orthophoto shows, so the plan follows OSM and only the heights
 *    follow the surface model.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the plan, the pyramids
 *    on the restaurant (its green sedum roof is drawn in roof grey, to free a
 *    material for the restaurant's darker glass), the pale slab roof and the letters.
 *  - Photos (Wikimedia Commons), all daylight:
 *    W. Bulach, "00 2635 Hotel Neptun, Ostseebad Warnemünde.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:00_2635_Hotel_Neptun,_Ostseebad_Warnem%C3%BCnde.jpg
 *      (p01: the west side from the beach: 14 room rows and the glazed top
 *      floor, the letters, which were traced from it, the restaurant);
 *    Siegfried von Brilon, "Warnemünde Hotel Neptun 2.JPG", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Hotel_Neptun_2.JPG
 *      (p09: the east side nearly square on: the window grid, the north end
 *      with the trident, the teal storey under the north half, the letters
 *      from the east and the far row's back);
 *    PantheraLeo1359531, "Hotel Neptun 20170827 03.jpg" and "... 04.jpg",
 *      CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Hotel_Neptun_20170827_03.jpg
 *      (p03, p04: the north end from below: the shaft, the trident, the
 *      balcony stacks, the teal louvres, the podium's canopy on columns);
 *    Lukas Beck, "Hotel Neptun Rostock.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Hotel_Neptun_Rostock.jpg
 *      (p05: from the north-east: the sawtooth of balconies, the podium);
 *    TrainSimFan, "Hotel Neptun Warnemünde, balconies.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Hotel_Neptun_Warnem%C3%BCnde,_balconies.jpg
 *      (p06: the balconies close up);
 *    Silvio John, "Warnemünde Westmole Strand Hotel Neptun SJ Eda
 *      2025-04-26 IMG 0594/0595/0599/0631.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Westmole_Strand_Hotel_Neptun_SJ_Eda_2025-04-26_IMG_0595.jpg
 *      (p12-p15: from the west mole: the slab's proportions);
 *    JoachimKohler-HB, "Strand von Warnemünde mit Hotel Neptun.jpg", CC
 *      BY-SA 4.0 (p08, from the sea); Dirk Vorderstraße, "Strand von
 *      Warnemünde in der Abenddämmerung (10579650193).jpg", CC BY 2.0 (p07,
 *      dusk); Jürgen Sindermann, Bundesarchiv Bild 183-1988-0704-010, CC
 *      BY-SA 3.0 de (p02, 1988, from above).
 *    Dansch79, "Warnemuende Hotel Neptun 2017.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Warnemuende_Hotel_Neptun_2017.jpg
 *      (q15: the whole west side from the square: the bay without balconies
 *      and its window slits, the closed bays of the top floor, the podium's
 *      two window bands, the restaurant under its wide dark roof);
 *    Tmv23, "Hotel Neptun Warnemünde.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Hotel_Neptun_Warnem%C3%BCnde.jpg
 *      (q11: the north side from the beach: the two-storey gallery on
 *      columns, the spiral stair, the glass under the teal storey);
 *    Bundesarchiv, CC BY-SA 3.0 de: Bild 183-K0709-0003-005, -006 and -010
 *      (1971, photographer not named: the east front from the car park, the
 *      canopy with HOTEL RESTAURANT, the balconies), Bild 183-1987-0901-009
 *      (Jürgen Sindermann, from the south-east: the south end), Bild
 *      183-1983-0912-022 (Mellahn), all on Wikimedia Commons.
 *  - Street-level photos: Panoramax (https://panoramax.openstreetmap.fr),
 *    contributor "!i!", CC BY-SA 4.0: 1 September 2025, pictures 57928321-b559-45f6-b678-ae5a8d4103b7,
 *    d62b5116-7375-47a0-a837-27d6ce35221b, d629d145-45ff-437e-b767-05461130ba02,
 *    20aff508-d4ee-4c04-9fd1-2bd3b63514e1; and 0a498e69-12e5-445e-9f0e-4fb13caef6c9
 *    (from Kurhausstraße: the blank south end, the stack with its cage, the
 *    round stair, the NEPTUN letters, the east upper storey).
 *  - Published: de.wikipedia.org/wiki/Hotel_Neptun: opened June 1971, 19
 *    storeys, 64 m (68 m "neu gemessen"), every room with at least a side
 *    view of the sea; the Sky-Bar on the 19th floor (the glazed top floor).
 *
 * Base and elevation: elevation 0. z = 0 is the lowest ground under the
 * outline, a dip at its south-west corner; the promenade along the north
 * and the drive on the east are 3.6 m above it (DGM, and the map's
 * terrain: bun tools/terrain.ts check prints ok twice).
 *
 * Heights (z, from the surface model unless said):
 *  - the slab's parapet 59.7 (OSM's 63.03 and the published 64 m reach the
 *    plant room and the letters; the 68 m figure is not borne out by the
 *    surface model), the plant room 63.6;
 *  - the podium's terrace 12.6 (12.3-13.3 measured; 9 m over the
 *    promenade), the restaurant and east upper storeys 17.3
 *    (drawn 16.9, clear of the slab's soffit);
 *  - the room floors: 14, from 17.3 to 55.3 (2.71 m each, counted in p01
 *    and p09 and fitted between the measured roofs), the glazed top floor to
 *    58.3; the teal storey from the terrace to the slab's soffit at 17.0,
 *    set back 1.1 m (photos);
 *  - estimated from the photos: the letters 3.0 m high on a 0.3 m rail and
 *    0.4 m posts (p01: a little over a storey), running from 3 m to 30 m
 *    from the slab's south end (p01 and p09), 1.8 m in from either long
 *    side; the trident 4.4 m high, two thirds up the north end (p09); the
 *    north end's shaft 6.8 m wide (p03); the podium's window bands, the
 *    canopy's 4.3 m clearance (surface model), the pyramids' 1 m rise.
 *
 * Doubts: the podium's south wall is seen only in part, its window bands
 * carried round from the west side; the stone relief on the north-east
 * ground floor is drawn plain; the upright NEPTUN letters' size is read from
 * a distant photo; the stack's and the round stair's depth, the posts and rails
 * under the sign and the plant on the roof are estimated. The teeth are
 * drawn 14 to a side at 3.23 m, from the window columns counted in p01 and
 * p09; OSM's trace has about 20 shallower teeth.
 * In p01 the west side looks narrower against its height (1.07) than the
 * east side in p09 (0.83). p01 is perspective-corrected and stretched
 * upward: on the same facade, its storey pitch is 0.97 of its bay pitch,
 * against 0.83 in p09 and 0.84 from the plan (3.23 m bays) and the surface
 * model's height (2.71 m storeys), so p01 is about 1.17 too tall. Divided
 * out, the remaining gap (0.92 against 0.81) is within the reading of a
 * far camera that p01 doesn't pin down. The slab's 20 m roof and 50 m length in
 * the surface model match the plan, so the plan and heights stand. The roof letters are a
 * plain geometric sans traced from p01. The flags, the sun-lounge furniture
 * and the steel stair at the podium's south-west corner are left out. The sign is lit at night (dusk
 * photo p07), drawn as neon; the windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods } from './rostock-rathaus'
import { cap, inset, rect, walls, type XY } from './chi-aon-center'
import { along, face } from './phl-independence-hall'
import { Pen, strokes, type Pt } from './lettering'
import type { MaterialSpec } from './mesh'

type Layer = { part: Part; material: MaterialSpec }

// ---------------------------------------------------------------- heights (z = 0: the lowest
// ground under the outline, the dip at its south-west corner; see the header)
const PROM = 3.6 // the promenade and Seestraße along the north and east fronts
const Z_POD = 12.6 // the lower podium's roof (terrace)
const Z_UP = 16.9 // (measured 17.3 with their edge; kept clear of the slab's soffit at 17.0)  the upper podium storeys' roofs
const Z_ROOM0 = 17.3 // the slab's first room floor
const FL = 2.714 // room floor to floor
const NFL = 14 // room floors
const Z_TOP0 = Z_ROOM0 + NFL * FL // 55.3, the top (bar) floor
const Z_TOP1 = 58.3
const Z_ROOF = 59.7
const Z_BOX = 63.6

// ---------------------------------------------------------------- the slab's plan
const XW = -9.4, XE = 11.0 // the slab's walls behind the balconies
const XWO = -10.9, XEO = 12.5 // the balcony teeth's outer corners: 1.5 m out, the balcony slabs' edge (OSM traces 1.2 m)
const YS = -28.6, YN = 21.4
const TEETH = 14, TY0 = -27.6, TY1 = 17.6, TP = (TY1 - TY0) / TEETH
const CX = 0.8 // the slab's centre line
const SHIFT: XY = [5.02, 2.74] // from the layout's origin to the anchor (the outline's centroid)
const SHAFT0 = CX - 3.4, SHAFT1 = CX + 3.4 // the north end's blank shaft

const XWI = -10.2, XEI = 11.8 // the window wall at the foot of each tooth's return, 0.7 m behind the parapet
const YNO = 22.0 // the north end's balcony line
const BLANK_W = 3 // the west side's fourth bay from the south has no balcony, only two window slits a storey (p01)

// ---------------------------------------------------------------- the podium (OSM way/34329576 and its parts, in the model's frame)
const PODIUM: XY[] = [
  [-35.1, -29.1], [-7.9, -28.7], [11.1, -28.4], [11.2, -36.4], [21.5, -36.2], [21.2, -8.7], [21.4, -2.5],
  [21.4, 1.9], [23.7, 1.9], [23.4, 28.8], [-9.5, 25.8], [-36.1, 23.7], [-35.3, 5.3],
]
const UP_W: XY[] = rect(-30.7, -27.7, -8.9, 15.3) // the glass restaurant storey (way/204837285)
const UP_E: XY[] = rect(10.4, -36.2, 21.5, -0.2) // the east upper storey (way/204837289)
const CANOPY = { x0: 21.4, x1: 35.3, y0: -8.6, y1: -2.4, z0: 7.0, z1: 7.7 } // the drive's canopy (way/204837288)

const dirOf = (a: XY, b: XY) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] as XY }

function prism(p: Part, r: XY[], z0: number, z1: number, top = true, bottom = false) {
  walls(p, r, z0, z1)
  if (top) cap(p, r, z1)
  if (bottom) cap(p, r, z0, false)
}

/** A panel on wall a→b (outward to its right), s0..s1 along it. */
function panel(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, out = 0.05) {
  const { P, n } = along(a, b)
  face(p, [P(s0, z0, out), P(s1, z0, out), P(s1, z1, out), P(s0, z1, out)], [n[0], n[1], 0])
}

/** A relief block on wall a→b: s0..s1, z0..z1, from d0 to d1 out of it. */
function relief(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = 0, top = true, bottom = true) {
  const { P, n, u } = along(a, b)
  face(p, [P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1)], [n[0], n[1], 0])
  face(p, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], [-u[0], -u[1], 0])
  face(p, [P(s1, z0, d1), P(s1, z0, d0), P(s1, z1, d0), P(s1, z1, d1)], [u[0], u[1], 0])
  if (top) face(p, [P(s0, z1, d0), P(s0, z1, d1), P(s1, z1, d1), P(s1, z1, d0)], [0, 0, 1])
  if (bottom) face(p, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], [0, 0, -1])
  // a block standing off the wall (a balcony's parapet) is closed at its back too
  if (Math.abs(d0) > 1e-6) face(p, [P(s1, z0, d0), P(s0, z0, d0), P(s0, z1, d0), P(s1, z1, d0)], [-n[0], -n[1], 0])
}

/** A balcony's parapet runs from just under its floor to 0.95 m over it. */
const PAR0 = -0.28, PAR1 = 0.95

/** A horizontal polygon (counter-clockwise) at height z, facing up or down. */
const flat = (p: Part, r: XY[], z: number, up = true) => face(p, r.map(([x, y]) => [x, y, z] as V3), [0, 0, up ? 1 : -1])
/** A vertical wall a→b, outward to its right. */
const wallOn = (p: Part, a: XY, b: XY, z0: number, z1: number) => face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [...along(a, b).n, 0] as V3)

/**
 * One balcony on a convex plan (counter-clockwise); `front` lists its open edges. The low model draws it as a
 * solid ledge as high as its parapet, the detail model as a floor, a thin parapet and a handrail.
 */
function balcony(wall: Part, rail: Part, r: XY[], front: number[], z: number, detail: boolean, bottom = z + PAR0) {
  if (bottom !== Z_ROOM0 - 0.3) flat(wall, r, bottom, false) // (the lowest ones lie on the slab's soffit)
  const n = r.length
  if (!detail) {
    for (const i of front) wallOn(wall, r[i], r[(i + 1) % n], bottom, z + PAR1)
    flat(wall, r, z + PAR1)
    return
  }
  flat(wall, r, z)
  for (const i of front) {
    const a = r[i], b = r[(i + 1) % n], { P, n: m } = along(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = 0.12
    wallOn(wall, a, b, bottom, z + PAR1)
    face(wall, [P(0, z + PAR1, 0), P(L, z + PAR1, 0), P(L, z + PAR1, -t), P(0, z + PAR1, -t)], [0, 0, 1])
    face(wall, [P(0, z, -t), P(L, z, -t), P(L, z + PAR1, -t), P(0, z + PAR1, -t)], [-m[0], -m[1], 0])
    // the handrail over the parapet
    const z0 = z + PAR1 + 0.16, z1 = z0 + 0.07
    face(rail, [P(0, z0, -0.02), P(L, z0, -0.02), P(L, z1, -0.02), P(0, z1, -0.02)], [m[0], m[1], 0])
    face(rail, [P(0, z0, -0.1), P(L, z0, -0.1), P(L, z1, -0.1), P(0, z1, -0.1)], [-m[0], -m[1], 0])
    for (const [zr, up] of [[z1, 1], [z0, -1]]) face(rail, [P(0, zr, -0.02), P(L, zr, -0.02), P(L, zr, -0.1), P(0, zr, -0.1)], [0, 0, up])
    // both closed at their ends
    for (const [s, e] of [[0, -1], [L, 1]]) {
      const out: V3 = [((b[0] - a[0]) * e) / L, ((b[1] - a[1]) * e) / L, 0]
      face(wall, [P(s, z, 0), P(s, z, -t), P(s, z + PAR1, -t), P(s, z + PAR1, 0)], out)
      face(rail, [P(s, z0, -0.02), P(s, z0, -0.1), P(s, z1, -0.1), P(s, z1, -0.02)], out)
    }
  }
}

// ---------------------------------------------------------------- the rooftop sign: HOTEL NEPTUN, twice
// Channel letters in a plain geometric sans (photos p01, p09): centre-lines in cap-height units.
const GLYPHS: Record<string, { w: number; draw: (p: Pen) => void }> = {
  H: { w: 0.6, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.6, 0]).lineTo([0.6, 1]); p.moveTo([0, 0.52]).lineTo([0.6, 0.52]) } },
  O: { w: 0.74, draw: (p) => { p.circle([0.37, 0.5], 0.37, 0.5, ARC) } },
  T: { w: 0.62, draw: (p) => { p.moveTo([0, 1]).lineTo([0.62, 1]); p.moveTo([0.31, 1]).lineTo([0.31, 0]) } },
  E: { w: 0.48, draw: (p) => { p.moveTo([0.48, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.48, 0]); p.moveTo([0, 0.52]).lineTo([0.4, 0.52]) } },
  L: { w: 0.44, draw: (p) => { p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.44, 0]) } },
  N: { w: 0.6, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.6, 0]).lineTo([0.6, 1]) } },
  P: { w: 0.52, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.26, 1]).arc([0.26, 0.73], -Math.PI, ARC / 2).lineTo([0, 0.46]) } },
  R: { w: 0.52, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.26, 1]).arc([0.26, 0.74], -Math.PI, 6).lineTo([0, 0.48]); p.moveTo([0.22, 0.48]).lineTo([0.54, 0]) } },
  A: { w: 0.66, draw: (p) => { p.moveTo([0, 0]).lineTo([0.33, 1]).lineTo([0.66, 0]); p.moveTo([0.13, 0.36]).lineTo([0.53, 0.36]) } },
  S: { w: 0.52, draw: (p) => { p.moveTo([0.5, 0.86]).cubicTo([0.4, 1.02], [0.02, 1.02], [0.02, 0.76], 5).cubicTo([0.02, 0.5], [0.52, 0.52], [0.52, 0.25], 6).cubicTo([0.52, -0.02], [0.1, -0.02], [0, 0.13], 5) } },
  U: { w: 0.6, draw: (p) => { p.moveTo([0, 1]).lineTo([0, 0.3]).arc([0.3, 0.3], Math.PI, ARC / 2).lineTo([0.6, 1]) } },
}
let ARC = 16 // segments of a full circle in the letters; the low model uses half
const STROKE = 0.17, GAP = 0.12, WORD = 0.3
function word(text: string): { pen: Pen; len: number } {
  const pen = new Pen()
  let u = STROKE / 2
  for (const ch of text) {
    if (ch === ' ') { u += WORD; continue }
    const g = GLYPHS[ch], one = new Pen()
    g.draw(one)
    pen.add(one, u, 0)
    u += g.w + STROKE + GAP
  }
  return { pen, len: u - GAP - STROKE / 2 }
}
const SIGN = { cap: 3.0, z0: 60.4, y0: -25.3, y1: 1.6, xw: -7.4, xe: 9.4, depth: 0.32 }

function sign(gold: Part, frame: Part, detail: boolean) {
  const { pen, len } = word('HOTEL NEPTUN')
  const k = (SIGN.y1 - SIGN.y0) / (len * SIGN.cap) // fit the run, keeping the letters' proportions
  const s = SIGN.cap
  const paths = pen.paths.map((path) => path.map(([u, v]) => [u * k, v] as Pt))
  // west sign: read from the west, so the reader's right is south
  strokes(gold, paths, { width: STROKE, depth: SIGN.depth / s, back: true, place: (u, v, w) => [SIGN.xw - w * s, SIGN.y1 - u * s, SIGN.z0 + v * s] })
  // east sign: read from the east, the reader's right is north
  strokes(gold, paths, { width: STROKE, depth: SIGN.depth / s, back: true, place: (u, v, w) => [SIGN.xe + w * s, SIGN.y0 + u * s, SIGN.z0 + v * s] })
  // the steel frame behind each row: two rails the letters are bolted to, on posts down to the roof
  for (const [x0, x1] of [[SIGN.xw, SIGN.xw + 0.16], [SIGN.xe - 0.16, SIGN.xe]]) {
    for (const z of [SIGN.z0 + 0.12, SIGN.z0 + s - 0.5]) prism(frame, rect(x0, SIGN.y0 - 0.1, x1, SIGN.y1 + 0.1), z, z + 0.2, true, true)
    const n = detail ? 12 : 2, xp = x0 === SIGN.xw ? x1 : x0 - 0.16
    for (let i = 0; i <= n; i++) { const y = SIGN.y0 + 0.1 + ((SIGN.y1 - SIGN.y0 - 0.36) * i) / n; prism(frame, rect(xp, y, xp + 0.16, y + 0.16), Z_ROOF - 0.5, SIGN.z0 + s - 0.4) }
  }
}

/** NEPTUN in serif capitals one under another on the blank south end, left of the stair (b4, c1-c3). */
function southSign(p: Part, detail: boolean) {
  const cap = 2.1, pitch = 2.6, z1 = Z_ROOF - 4.6, xc = -3.0
  const serif: Record<string, XY[]> = { N: [[0, 0], [0, 1], [0.6, 0], [0.6, 1]], E: [[0, 0], [0, 1]], P: [[0, 0]], T: [[0.31, 0]], U: [[0, 1], [0.6, 1]] }
  ;[...'NEPTUN'].forEach((ch, i) => {
    const g = GLYPHS[ch], pen = new Pen()
    g.draw(pen)
    if (detail) for (const [u, v] of serif[ch] ?? []) pen.moveTo([u - 0.14, v]).lineTo([u + 0.14, v])
    const zb = z1 - i * pitch - cap
    strokes(p, pen.paths, { width: detail ? 0.15 : 0.2, depth: 0.04, place: (u, v, w) => [xc + (u - g.w / 2) * cap, YS - 0.07 - w * cap, zb + v * cap] })
  })
}

/** Neptune's trident, the hotel's emblem, flush on the north end's shaft. */
function trident(p: Part) {
  const pen = new Pen()
  pen.moveTo([0, -0.55]).lineTo([0, 0.95]) // shaft and middle prong
  pen.moveTo([-0.36, 0.95]).lineTo([-0.36, 0.55]).quadTo([-0.3, 0.28], [0, 0.28], ARC / 4).quadTo([0.3, 0.28], [0.36, 0.55], ARC / 4).lineTo([0.36, 0.95])
  pen.moveTo([-0.42, -0.25]).quadTo([-0.2, -0.05], [0, -0.25], ARC / 4).quadTo([0.2, -0.45], [0.42, -0.25], ARC / 4) // the wave
  const s = 2.9, zc = 49.6, y = YNO + 0.1 + 0.07
  strokes(p, pen.paths, { width: 0.21, depth: 0.03, place: (u, v, w) => [CX - u * s, y + w * s, zc + v * s] })
}

function build(detail: boolean): Layer[] {
  ARC = detail ? 16 : 8
  const wall = new Part(), win = new Part(), teal = new Part(), roof = new Part(), rust = new Part(), gold = new Part()

  // ------------------------------------------------------------ podium: a ground storey, a white parapet band, the
  // first floor's window band, and the deep white roof fascia (b2, p05)
  const Z_G = 6.9, Z_B = 8.0, Z_F = 10.6
  // along the promenade and round the north-east corner both floors stand 2 m back behind a gallery on columns (q11, p05)
  const REC: XY[] = PODIUM.map(([x, y]) => [x, y] as XY)
  REC[8] = [21.9, 1.9]; REC[9] = [21.5, 26.6]; REC[10] = [-9.4, 23.8]; REC[11] = [-36.0, 21.7]
  const isRec = (i: number) => i === 8 || i === 9 || i === 10
  prism(wall, REC, 0, Z_G, false)
  prism(wall, PODIUM, Z_G, Z_B, true, true)
  prism(wall, REC, Z_B, Z_F, false)
  prism(wall, PODIUM, Z_F, Z_POD, false, true)
  cap(roof, PODIUM, Z_POD) // the terrace
  for (let i = 0; i < PODIUM.length; i++) {
    const j = (i + 1) % PODIUM.length
    const L = Math.hypot(PODIUM[j][0] - PODIUM[i][0], PODIUM[j][1] - PODIUM[i][1])
    if (L < 3 || i === 1) continue // not along the slab's south end
    const stone = i === 8 // the north-east front's ground floor is a closed stone relief up to the glazed corner (p05)
    for (const [ring, z0, z1, from] of [[REC, PROM + 0.4, Z_G - 0.3, stone ? L - 8 : 0.6], [REC, Z_B + 0.12, Z_F - 0.35, 0.6]] as [XY[], number, number, number][]) {
      const a = ring[i], b = ring[j], len = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = detail ? Math.max(1, Math.round((len - from - 0.6) / 2.6)) : 1, w = (len - from - 0.6) / n, g = detail ? 0.08 : 0
      for (let k = 0; k < n; k++) panel(win, a, b, from + k * w + g, from + (k + 1) * w - g, z0, z1, 0.07)
    }
    if (stone) {
      panel(roof, REC[i], REC[j], 1, L - 8.6, PROM - 0.2, Z_G - 0.1, 0.07)
      if (detail) for (let k = 0; k < 9; k++) { const s = 1.6 + k * 1.7; relief(roof, REC[i], REC[j], s, s + (k % 3 === 1 ? 1.4 : 0.5), PROM + 0.5 + (k % 2) * 0.9, PROM + 2.0 + ((k * 7) % 3) * 0.4, 0.16, 0.07) }
    }
    if (isRec(i)) {
      const { P } = along(PODIUM[i], PODIUM[j]), n = Math.round(L / (detail ? 10.5 : 21))
      for (let k = i === 8 ? 1 : 0; k < n; k++) {
        const [x, y] = P(0.5 + ((L - 1.0) * k) / n, 0, -0.5), ring: XY[] = [], m = detail ? 10 : 4
        for (let q = 0; q < m; q++) ring.push([x + 0.3 * Math.cos((q / m) * 2 * Math.PI), y + 0.3 * Math.sin((q / m) * 2 * Math.PI)])
        prism(wall, ring, 0, Z_F, false)
      }
      if (detail) relief(roof, PODIUM[i], PODIUM[j], 0.1, L - 0.1, Z_B + 0.25, Z_B + 0.33, -0.1, -0.18) // the gallery's handrail
      if (detail) for (let s = 0.6; s < L - 0.2; s += 2.4) relief(roof, PODIUM[i], PODIUM[j], s, s + 0.07, Z_B, Z_B + 0.27, -0.1, -0.18, false, false)
    }
  }
  if (detail) {
    // the white spiral stair from the gallery down to the promenade (q11, OSM way/204837291)
    const cx = -12.0, cy = 30.1, r = 1.9, n = 16, a0 = -Math.PI / 2, sweep = -1.75 * Math.PI, z1 = Z_G + 0.2
    const at = (k: number, q: number): XY => { const a = a0 + (sweep * k) / n; return [cx + q * Math.cos(a), cy + q * Math.sin(a)] }
    const pole: XY[] = []
    for (let q = 0; q < 8; q++) pole.push([cx + 0.22 * Math.cos((q * Math.PI) / 4), cy + 0.22 * Math.sin((q * Math.PI) / 4)])
    prism(wall, pole, 0, z1 + 2.4)
    for (let k = 0; k < n; k++) {
      const z = z1 - ((z1 - PROM) * k) / n, a = at(k, r), b = at(k + 1, r), c = at(k + 1, 0.2), d = at(k, 0.2)
      const tread: XY[] = [b, a, d, c] // counter-clockwise: the stair winds down clockwise
      flat(wall, tread, z); flat(wall, tread, z - 0.35, false)
      const zt = z + 1.0, zb = z - 0.35
      wallOn(wall, b, a, zb, zt); wallOn(wall, a, b, zb, zt)
      wallOn(wall, d, a, zb - 0.1, z); wallOn(wall, a, d, zb - 0.1, z); wallOn(wall, c, b, zb, z); wallOn(wall, b, c, zb, z)
    }
    // its landing on the gallery
    prism(wall, rect(cx - 0.9, 25.4, cx + 0.9, cy - 0.3), z1 - 0.3, z1, true, true)
    for (const x of [cx - 0.9, cx + 0.78]) prism(wall, rect(x, 25.7, x + 0.12, cy - r), z1, z1 + 1.0)
  }
  // the hotel's glazed entrance under the drive's canopy (b2)
  panel(roof, PODIUM[4], PODIUM[5], 23.6, 27.3, PROM + 0.3, PROM + 3.1, 0.14)
  for (let k = 0; k < (detail ? 3 : 1); k++) panel(win, PODIUM[4], PODIUM[5], 23.75 + k * 1.18, 23.75 + k * 1.18 + (detail ? 1.04 : 3.4), PROM + 0.45, PROM + 2.95, 0.21)

  // the upper storeys: glass under a fascia
  for (const [r, fasciaPart, open] of [[UP_W, roof, [0, 2, 3]], [UP_E, roof, [0, 1, 2]]] as [XY[], Part, number[]][]) {
    prism(win, r, Z_POD, Z_UP - 0.7, false)
    if (r === UP_E) flat(roof, r, Z_POD, false) // it reaches past the podium's walls
    // the roof slab and fascia overhang the glass by 0.6 m
    const o = inset(r, -0.6)
    if (r === UP_W) { o[0][0] -= 1.0; o[3][0] -= 1.0 } // it reaches further out towards the beach (q15)
    prism(fasciaPart, o, Z_UP - 0.7, Z_UP, false, true)
    cap(roof, o, Z_UP)
    if (detail) {
      // teal mullions every 2.5 m, a sill and a transom on the open sides
      for (const i of open) {
        const a = r[i], b = r[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        const n = Math.round(L / 2.5)
        for (let k = 0; k <= n; k++) { const s = 0.1 + ((L - 0.2) * k) / n; relief(teal, a, b, s - 0.08, s + 0.08, Z_POD, Z_UP - 0.7, 0.12, 0, false, false) }
        for (const z of [Z_POD + 0.9, Z_UP - 1.75]) relief(teal, a, b, 0, L, z, z + 0.1, 0.1, 0, true, true)
      }
    }
  }
  // the terrace's glass-and-steel railing along the beach side, a rail on posts
  if (detail) for (const i of [10, 11, 12]) {
    const a = PODIUM[i], b = PODIUM[(i + 1) % PODIUM.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    relief(roof, a, b, 0.2, L - 0.2, Z_POD + 1.0, Z_POD + 1.08, -0.2, -0.28)
    for (let s = 0.4; s < L - 0.3; s += 2.6) relief(roof, a, b, s, s + 0.07, Z_POD, Z_POD + 1.02, -0.2, -0.28, false, false)
  }
  // the two glass pyramids on the restaurant's roof and the skylight on the east one
  for (const [x0, y0, x1, y1] of [[-22.2, 0.4, -19.7, 3.5], [-19.1, 0.6, -16.6, 3.7]]) {
    const cxp = (x0 + x1) / 2, cyp = (y0 + y1) / 2
    const ring = rect(x0, y0, x1, y1)
    for (let i = 0; i < 4; i++) teal.tri([ring[i][0], ring[i][1], Z_UP], [ring[(i + 1) % 4][0], ring[(i + 1) % 4][1], Z_UP], [cxp, cyp, Z_UP + 1.0])
  }
  {
    const x0 = 13.4, x1 = 18.9, y0 = -15.8, y1 = -5.4, xm = (x0 + x1) / 2, zr = Z_UP + 1.0
    face(teal, [[x0, y0, Z_UP], [x0, y1, Z_UP], [xm, y1, zr], [xm, y0, zr]], [-1, 0, 2.75])
    face(teal, [[x1, y1, Z_UP], [x1, y0, Z_UP], [xm, y0, zr], [xm, y1, zr]], [1, 0, 2.75])
    face(teal, [[x0, y0, Z_UP], [xm, y0, zr], [x1, y0, Z_UP]], [0, -1, 0])
    face(teal, [[x1, y1, Z_UP], [xm, y1, zr], [x0, y1, Z_UP]], [0, 1, 0])
  }
  // the drive's canopy on the east front, on four posts
  {
    const c = CANOPY
    prism(roof, rect(c.x0, c.y0, c.x1, c.y1), c.z0, c.z1, true, true)
    if (detail) {
      // RESTAURANT in gold on the canopy's north edge, towards the promenade (p05)
      const { pen, len } = word('RESTAURANT'), k = 0.46, u0 = c.x1 - 1.2
      strokes(gold, pen.paths, { width: 0.16, depth: 0.1, back: true, place: (u, v, w) => [u0 - (u * k) - (9 - len * k) / 2, c.y1 + 0.02 + w * k, c.z0 + 0.12 + v * k] })
    }
    for (const x of [27.5, 34.6]) for (const y of [c.y0 + 0.5, c.y1 - 0.5]) prism(wall, rect(x - 0.25, y - 0.25, x + 0.25, y + 0.25), 0, c.z0, false)
  }

  // ------------------------------------------------------------ the slab
  // the louvred technical storey under the rooms, hung over the terrace's set-back glass and two white piers (p03, q11)
  const tealRing = inset([[XW, YS], [XE, YS], [XE, TY1], [XE - 1.3, YNO], [XW + 1.3, YNO], [XW, TY1]], 1.1)
  prism(teal, tealRing, Z_POD + 1.3, Z_ROOM0 - 0.3, false, true)
  prism(win, inset(tealRing, 1.0), Z_POD, Z_POD + 1.3, false)
  if (detail) for (const x of [-4.4, 5.4]) prism(wall, rect(x - 0.8, 18.6, x + 0.8, 20.5), Z_POD, Z_POD + 1.3, false)
  if (detail) for (let i = 1; i < tealRing.length; i++) {
    // its louvres, as ledges
    const a = tealRing[i], b = tealRing[(i + 1) % tealRing.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    for (let k = 0; k < 6; k++) relief(teal, a, b, 0, L, Z_POD + 1.35 + k * 0.52, Z_POD + 1.6 + k * 0.52, 0.14)
  }

  const Z0 = Z_ROOM0 - 0.3
  const step = (i: number) => TY0 + i * TP
  // soffit, and the roof inside its parapet
  const under: XY[][] = [[[XWO, TY0], [-6.0, YS], [7.6, YS], [XEO, TY0]], [[XW, TY1], [XE, TY1], [XE - 1.3, YNO], [XW + 1.3, YNO]]]
  for (let i = 0; i < TEETH; i++) under.push([[XWO, step(i)], [XEO, step(i)], [XE, step(i + 1)], [XW, step(i + 1)]])
  for (const r of under) flat(wall, r, Z0, false)
  {
    const lip = inset([[XW, YS + 0.4], [XE, YS + 0.4], [XE, TY1], [XE - 1.3, YNO], [XW + 1.3, YNO], [XW, TY1]], 0.45)
    cap(roof, lip, Z_ROOF - 0.5)
    walls(wall, [...lip].reverse(), Z_ROOF - 0.5, Z_ROOF)
    // the parapet's top, from the lip out to the zigzag edge
    const south: XY[] = [[XWO, TY0], [-6.0, YS], [7.6, YS], [XEO, TY0]]
    face(wall, [[...south[0], Z_ROOF], [...south[1], Z_ROOF], [...lip[0], Z_ROOF], [lip[0][0], TY0, Z_ROOF]] as V3[], [0, 0, 1])
    face(wall, [[...south[1], Z_ROOF], [...south[2], Z_ROOF], [...lip[1], Z_ROOF], [...lip[0], Z_ROOF]] as V3[], [0, 0, 1])
    face(wall, [[...south[2], Z_ROOF], [...south[3], Z_ROOF], [lip[1][0], TY0, Z_ROOF], [...lip[1], Z_ROOF]] as V3[], [0, 0, 1])
    const N: XY[] = [[XE, TY1], [XE - 1.3, YNO], [XW + 1.3, YNO], [XW, TY1]], M = [lip[2], lip[3], lip[4], lip[5]]
    for (let k = 0; k < 3; k++) face(wall, [[...N[k], Z_ROOF], [...N[k + 1], Z_ROOF], [...M[k + 1], Z_ROOF], [...M[k], Z_ROOF]] as V3[], [0, 0, 1])
    for (let i = 0; i < TEETH; i++) {
      const ys = step(i), yn = step(i + 1), l0 = Math.min(ys, lip[2][1]), l1 = i === TEETH - 1 ? lip[2][1] : yn
      flat(wall, [[XWO, ys], [lip[5][0], l0], [lip[5][0], l1], [XW, yn]], Z_ROOF)
      flat(wall, [[lip[2][0], l0], [XEO, ys], [XE, yn], [lip[2][0], l1]], Z_ROOF)
    }
  }

  // the long sides: each room's front is turned toward the sea (north) behind its balcony; the party walls between
  // the rooms stand out to the parapets and close each bay towards the town, so from the south only white walls and
  // the balconies' ends show (b2, c1, c2)
  for (const side of [1, -1]) for (let i = 0; i < TEETH; i++) {
    const ys = step(i), yn = step(i + 1)
    // everything is written for the east side and mirrored about the slab's centre line for the west
    const xi = side > 0 ? XEI : XWI, xo = side > 0 ? XEO : XWO, xc = side > 0 ? XE : XW
    const bay: XY[] = side > 0 ? [[xi, ys], [xo, ys], [xc, yn], [xi - 1.5, yn]] : [[xo, ys], [xi, ys], [xi + 1.5, yn], [xc, yn]]
    const front = side > 0 ? 1 : 3
    const ww = side > 0 ? [bay[0], bay[3]] : [bay[2], bay[1]] // the room's window wall, outward normal to the right of a→b
    const a = ww[0], b = ww[1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const solid = side < 0 && i === BLANK_W
    // the party wall: its south face is a blank white strip, its front edge, its north face inside the next balcony
    const t = detail ? 0.22 : 0, zf = Z_TOP0 + PAR1, zn = i ? zf : Z_TOP1 // the southernmost closes the top floor's end
    const fx0 = Math.min(xi - side * 1.5, xo), fx1 = Math.max(xi - side * 1.5, xo)
    if (i > 0) wallOn(wall, [fx0, ys], [fx1, ys], Z0, zf)
    if (i > 0) wallOn(wall, side > 0 ? [xi - 1.5, ys] : [xi, ys], side > 0 ? [xi, ys] : [xi + 1.5, ys], zf, Z_TOP1) // the top floor's jog
    const e0: XY = [xo, ys], e1: XY = [xo - side * (detail ? 0.1 : 0), ys + t]
    if (detail) if (side > 0) wallOn(wall, e0, e1, Z0, zn); else wallOn(wall, e1, e0, Z0, zn)
    if (side > 0) wallOn(wall, e1, [xi - 0.15, ys + t], Z0, zn); else wallOn(wall, [xi + 0.15, ys + t], e1, Z0, zn)
    if (detail && i > 0) flat(wall, rect(Math.min(xi, xo), ys, Math.max(xi, xo), ys + t), zf)
    if (solid) {
      const f0 = bay[3], f1 = bay[0]
      wallOn(wall, f0, f1, Z0, Z_ROOF)
      const Lf = Math.hypot(f1[0] - f0[0], f1[1] - f0[1])
      for (let k = 0; k <= NFL; k++) for (const [u, w] of detail ? [[0.95, 0.75], [2.1, 0.75]] : [[1.1, 1.6]]) panel(win, f0, f1, u, u + w, Z_ROOM0 + k * FL + 0.7, Z_ROOM0 + k * FL + 2.1, 0.07)
      if (detail) for (let k = 1; k <= NFL; k++) panel(roof, f0, f1, 0, Lf, Z_ROOM0 + k * FL - 0.35, Z_ROOM0 + k * FL - 0.28, 0.07)
      continue
    }
    // the window wall: glass over its full height in the low model (the ledges divide it), a window and a door per room in the detail model
    const topSolid = side < 0 && i < BLANK_W // the top floor's south end is closed on the west (p01)
    if (detail) {
      wallOn(wall, a, b, Z0, Z_TOP1 + 0.05)
      for (let k = 0; k <= NFL; k++) {
        if (k === NFL && topSolid) continue
        const z = Z_ROOM0 + k * FL
        panel(win, a, b, 0.1, 1.0, z + 0.08, z + 2.4, 0.07)
        panel(win, a, b, 1.1, L - 0.1, z + 0.3, z + 2.4, 0.07)
      }
    } else {
      wallOn(win, a, b, Z0, topSolid ? Z_TOP0 : Z_TOP1 + 0.05)
      if (topSolid) wallOn(wall, a, b, Z_TOP0, Z_TOP1 + 0.05)
    }
    for (let k = 0; k <= NFL; k++) balcony(wall, roof, bay, [front], Z_ROOM0 + k * FL, detail, k === 0 ? Z0 : undefined)
    // the top floor: open under the roof's zigzag fascia, which stands on a slim post at each tooth
    // (its step back to the next tooth reaches past the window wall's foot to the slab's edge)
    wallOn(wall, bay[front], bay[(front + 1) % 4], Z_TOP1, Z_ROOF)
    wallOn(wall, [side > 0 ? xc : xo, ys], [side > 0 ? xo : xc, ys], Z_TOP1, Z_ROOF)
    flat(wall, bay, Z_TOP1, false)
    const px = xo - side * 0.55
    if (detail) prism(wall, rect(px - 0.1, ys + 0.2, px + 0.1, ys + 0.4), Z_TOP0, Z_TOP1, false)

  }
  // the solid bay's neighbour sees its north flank at the open top floor
  wallOn(wall, [XWI + 1.5, step(BLANK_W + 1)], [XW, step(BLANK_W + 1)], Z_TOP0, Z_ROOF)
  wallOn(wall, [XWO, step(BLANK_W)], [XW, step(BLANK_W)], Z_TOP0, Z_ROOF)

  // the north end: the blank shaft with the trident between two stacks of balconies that run round the cut corners (p03, p05)
  {
    const yi = 20.6
    // (its back lies inside the slab; beside the balconies its sides run back to the rooms' wall, under the roof's fascia)
    wallOn(wall, [SHAFT1, YNO + 0.1], [SHAFT0, YNO + 0.1], Z0, Z_ROOF)
    for (const [ya, z0, z1] of [[yi, Z0, Z_TOP1], [YNO, Z_TOP1, Z_ROOF]]) {
      wallOn(wall, [SHAFT1, ya], [SHAFT1, YNO + 0.1], z0, z1)
      wallOn(wall, [SHAFT0, YNO + 0.1], [SHAFT0, ya], z0, z1)
    }
    flat(wall, rect(SHAFT0, YNO - 0.1, SHAFT1, YNO + 0.1), Z_ROOF)
    flat(wall, rect(SHAFT0, YNO, SHAFT1, YNO + 0.1), Z0, false)
    trident(roof)
    if (detail) for (let k = 1; k <= NFL; k++) panel(roof, [SHAFT1, YNO + 0.1], [SHAFT0, YNO + 0.1], 0, SHAFT1 - SHAFT0, Z_ROOM0 + k * FL - 0.35, Z_ROOM0 + k * FL - 0.28, 0.07)
    for (const side of [1, -1]) {
      const m = (x: number) => (side > 0 ? x : 2 * CX - x)
      const ring: XY[] = [[m(XE), TY1], [m(XE - 1.3), YNO], [m(SHAFT1), YNO], [m(SHAFT1), yi], [m(8.5), yi], [m(9.9), TY1]]
      const cc = (r: XY[]) => (side > 0 ? r : [...r].reverse())
      // two convex pieces: round the corner, and along the north front; the reversed ring's edges count from its end
      const corner: XY[] = [ring[0], ring[1], ring[4], ring[5]], north: XY[] = [ring[1], ring[2], ring[3], ring[4]]
      const e = side > 0 ? 0 : 2
      for (let k = 0; k <= NFL; k++) {
        const z = Z_ROOM0 + k * FL, bt = k === 0 ? Z0 : undefined
        balcony(wall, roof, cc(corner), [e], z, detail, bt)
        balcony(wall, roof, cc(north), [e], z, detail, bt)
      }
      for (const r of [corner, north]) { const q = cc(r); wallOn(wall, q[e], q[e + 1], Z_TOP1, Z_ROOF); flat(wall, q, Z_TOP1, false) }
      // the party wall closing the last bay to the south of the corner balcony, and the rooms' wall behind
      const xe = XE - 0.16 // (behind the balcony's parapet and rail)
      const f = cc([[m(9.9), TY1], [m(xe), TY1]])
      wallOn(wall, f[0], f[1], Z0, Z_TOP1)
      const g: XY[] = cc([ring[5], ring[4]]), h: XY[] = cc([ring[4], ring[3]])
      // closed at its back and its outer edge
      const xb = xe - (1.3 * 0.2) / (YNO - TY1)
      const back: XY[] = cc([[m(9.9), TY1 + 0.2], [m(xb), TY1 + 0.2]]).reverse() as XY[]
      wallOn(wall, back[0], back[1], Z0, Z_TOP1)
      const edge = cc([[m(xe), TY1], [m(xb), TY1 + 0.2]])
      wallOn(wall, edge[0], edge[1], Z0, Z_TOP1)
      if (detail) {
        wallOn(wall, g[0], g[1], Z0, Z_TOP1); wallOn(wall, h[0], h[1], Z0, Z_TOP1)
        const Lh = Math.hypot(h[1][0] - h[0][0], h[1][1] - h[0][1]), Lg = Math.hypot(g[1][0] - g[0][0], g[1][1] - g[0][1])
        for (let k = 0; k <= NFL; k++) {
          const z = Z_ROOM0 + k * FL
          panel(win, g[0], g[1], 0.3, Lg - 0.1, z + 0.35, z + 2.3, 0.07)
          if (side > 0) panel(win, h[0], h[1], 0.1, 1.8, z + 0.35, z + 2.3, 0.07); else panel(win, h[0], h[1], Lh - 1.8, Lh - 0.1, z + 0.35, z + 2.3, 0.07)
        }
      } else {
        const c: XY = [m(6.4), yi]
        wallOn(win, g[0], g[1], Z0, Z_TOP1)
        if (side > 0) { wallOn(win, h[0], c, Z0, Z_TOP1); wallOn(wall, c, h[1], Z0, Z_TOP1) } else { wallOn(wall, h[0], c, Z0, Z_TOP1); wallOn(win, c, h[1], Z0, Z_TOP1) }
      }
    }
  }
  // the south end: blank white cladding in storey-high panels, the round stair, and the red-brown stack beside it (b4, c1-c3)
  {
    const e: XY[] = [[XWO, TY0], [-6.0, YS], [7.6, YS], [XEO, TY0]]
    for (let i = 0; i < 3; i++) {
      wallOn(wall, e[i], e[i + 1], Z0, Z_ROOF)
      if (detail) {
        const L = Math.hypot(e[i + 1][0] - e[i][0], e[i + 1][1] - e[i][1])
        for (let k = 1; k <= NFL; k++) {
          const z = Z_ROOM0 + k * FL
          for (const [s0, s1] of i === 1 ? [[0, 4.9], [7.7, L]] : [[0, L]]) panel(roof, e[i], e[i + 1], s0, s1, z - 0.35, z - 0.28, 0.07)
        }
      }
    }
    southSign(rust, detail)
    const seg = detail ? 10 : 4, cx = 0.2, r = 1.5
    const half: XY[] = [[cx + r, YS + 0.05]]
    for (let k = 1; k < seg; k++) { const t = (k / seg) * Math.PI; half.push([cx + r * Math.cos(t), YS - r * Math.sin(t)]) }
    half.push([cx - r, YS + 0.05])
    prism(wall, [...half].reverse(), Z_POD, Z_ROOF + 0.7, true, true) // it and the stack reach past the podium: closed below
    const st = rect(1.8, -30.5, 3.9, YS + 0.05)
    prism(rust, st, Z_POD, Z_ROOF + 2.6, true, true)
    if (detail) {
      // its storey-high segments, and the pale flue pipes in a cage on top
      for (let k = 0; k <= NFL + 2; k++) { const z = Z_POD + 1.6 + k * FL; if (z < Z_ROOF + 2.4) prism(rust, rect(1.72, -30.58, 3.98, YS + 0.02), z, z + 0.12, true, true) }
      for (const x of [2.3, 2.85, 3.4]) for (const y of [-30.0, -29.3]) prism(wall, rect(x - 0.15, y - 0.15, x + 0.15, y + 0.15), Z_ROOF + 2.6, Z_ROOF + 3.3)
      for (const [x, y] of [[1.85, -30.45], [3.85, -30.45], [1.85, -28.65], [3.85, -28.65]]) prism(roof, rect(x - 0.05, y - 0.05, x + 0.05, y + 0.05), Z_ROOF + 2.6, Z_ROOF + 4.1)
      for (const z of [Z_ROOF + 3.3, Z_ROOF + 4.0]) {
        for (const y of [-30.45, -28.65]) prism(roof, rect(1.8, y - 0.05, 3.9, y + 0.05), z, z + 0.1, true, true)
        for (const x of [1.85, 3.85]) prism(roof, rect(x - 0.05, -30.4, x + 0.05, -28.7), z, z + 0.1, true, true)
      }
    }
  }
  // the rooftop plant room (way/204906892)
  {
    const r = rect(-5.5, -26.0, 5.4, -10.6)
    prism(wall, r, Z_ROOF - 0.5, Z_BOX - 0.6, false)
    prism(roof, inset(r, -0.2), Z_BOX - 0.6, Z_BOX, true, true)
    if (detail) {
      // the two aerial masts (p01) and the low plant on the roof's north half (orthophoto)
      for (const [x, y, h] of [[-2.0, -20.5, 6.6], [-4.0, -12.0, 3.4]]) {
        prism(roof, rect(x - 0.1, y - 0.1, x + 0.1, y + 0.1), Z_BOX, Z_BOX + h)
        if (h > 5) for (const z of [2.2, 3.6]) prism(roof, rect(x - 0.35, y - 0.35, x + 0.35, y + 0.35), Z_BOX + z, Z_BOX + z + 1.0, true, true)
      }
      prism(roof, rect(-4.6, -6.6, -2.4, -4.2), Z_ROOF - 0.5, Z_ROOF + 0.9)
      prism(roof, rect(1.2, 9.6, 4.0, 10.6), Z_ROOF - 0.5, Z_ROOF + 0.4)
    }
  }
  sign(gold, roof, detail)

  // The plan above is laid out about 12.07760, 54.17887; the anchor is the outline's centroid,
  // 5.02 m west and 2.74 m south of it in this frame, so move everything onto it.
  for (const p of [wall, win, teal, roof, rust, gold]) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] += SHIFT[0]; p.pos[i + 2] -= SHIFT[1] }
  return [
    { part: wall, material: finish('neptun-white', 0xe8e6e0) },
    { part: win, material: PALETTE.window },
    { part: teal, material: finish('neptun-teal', 0x3d8a90) },
    { part: roof, material: finish('neptun-roof', 0x66727a) },
    { part: rust, material: finish('neptun-rust', 0xa4583f) },
    { part: gold, material: finish('neon-neptun-gold', 0xd2ae68) },
  ]
}

if (import.meta.main) {
  await saveLods('rostock-hotel-neptun', 'Hotel Neptun', build(false), build(true), {
    frame: 'x east, y north, z up; metres; bearing 349; origin on the lowest ground under the outline',
    anchor: [54.178837, 12.077533],
    bearing: 349,
  }, 6500)
}
