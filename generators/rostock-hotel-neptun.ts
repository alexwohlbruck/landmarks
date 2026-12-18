/**
 * Hotel Neptun, Seestraße 19, Warnemünde (Rostock): original procedural
 * geometry, CC0-1.0, no textures.  bun generators/rostock-hotel-neptun.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-hotel-neptun.glb, the low model: a window band per
 *   storey on each balcony tooth's facet and the balcony's shadowed opening
 *   on its return, with the white floor slab between, so all 14 room
 *   storeys read from every side;
 * - models/rostock-hotel-neptun.detail.glb: a panel per storey with each
 *   balcony's parapet standing proud, the north end's balcony slabs and
 *   parapets, the podium's glazing bay by bay with mullions, and the posts
 *   under the rooftop letters.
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
 * abuts the podium but is its own building, and the round pavilion north
 * of the outline (way/204837291) stands apart; both are left to the map.
 *
 * Identity, in order: the tall white slab whose long sides are a sawtooth
 * of balconies, every room's front turned toward the sea, so it reads as a
 * dense window grid from the beach and as white balcony backs from the
 * town; the gold HOTEL NEPTUN letters standing on the roof, one row facing
 * west and one facing east; the north end's blank shaft with Neptune's
 * trident between two stacks of deep balconies; the teal louvred storey
 * under the rooms; the glazed top floor under a white parapet; the podium
 * with the dark glass restaurant storey on its terrace.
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
 *    balconies. OSM traces the teeth 1.2 m deep; they are drawn 1.5 m to
 *    the balcony slabs' edge, which overhangs the traced wall. The bearing is the slab's long sides.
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
 *    promenade), the restaurant and east upper storeys 17.3;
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
 * Doubts: no licensed photo shows the south end or the podium's south and
 * west sides; their windows are in the slab's rhythm and the podium's bands
 * by guess. The teeth are drawn 14 to a side at 3.23 m, from the window
 * columns counted in p01 and p09; OSM's trace has about 20 shallower teeth.
 * In p01 the west side looks narrower against its height (1.07) than the
 * east side in p09 (0.83). p01 is perspective-corrected and stretched
 * upward: on the same facade, its storey pitch is 0.97 of its bay pitch,
 * against 0.83 in p09 and 0.84 from the plan (3.23 m bays) and the surface
 * model's height (2.71 m storeys), so p01 is about 1.17 too tall. Divided
 * out, the remaining gap (0.92 against 0.81) is within the reading of a
 * far camera that p01 doesn't pin down. The slab's 20 m roof and 50 m length in
 * the surface model match the plan, so the plan and heights stand. The letters are a plain geometric
 * sans traced from p01; their neon tubes, the balcony railings, aerials and
 * flags are left out. The sign is lit at night (dusk photo p07), drawn as
 * neon; the windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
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
const Z_UP = 17.3 // the upper podium storeys' roofs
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

/** The slab's core ring, counter-clockwise, with the north corners cut. */
const CORE: XY[] = [[XW, YS], [XE, YS], [XE, TY1], [XE - 1.6, YN], [XW + 1.6, YN], [XW, TY1]]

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
  if (d0 > 1e-6) face(p, [P(s1, z0, d0), P(s0, z0, d0), P(s0, z1, d0), P(s1, z1, d0)], [-n[0], -n[1], 0])
}

/** The window rows, one per storey in both models: the white floor slab and parapet between them reads as a band. */
function rows(detail: boolean): [number, number][] {
  const out: [number, number][] = []
  for (let k = 0; k < NFL; k++) out.push(detail ? [Z_ROOM0 + k * FL + 1.0, Z_ROOM0 + (k + 1) * FL - 0.2] : [Z_ROOM0 + k * FL + 0.75, Z_ROOM0 + (k + 1) * FL - 0.15])
  return out
}

// ---------------------------------------------------------------- the rooftop sign: HOTEL NEPTUN, twice
// Channel letters in a plain geometric sans (photos p01, p09): centre-lines in cap-height units.
const GLYPHS: Record<string, { w: number; draw: (p: Pen) => void }> = {
  H: { w: 0.6, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.6, 0]).lineTo([0.6, 1]); p.moveTo([0, 0.52]).lineTo([0.6, 0.52]) } },
  O: { w: 0.74, draw: (p) => { p.circle([0.37, 0.5], 0.37, 0.5, 16) } },
  T: { w: 0.62, draw: (p) => { p.moveTo([0, 1]).lineTo([0.62, 1]); p.moveTo([0.31, 1]).lineTo([0.31, 0]) } },
  E: { w: 0.48, draw: (p) => { p.moveTo([0.48, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.48, 0]); p.moveTo([0, 0.52]).lineTo([0.4, 0.52]) } },
  L: { w: 0.44, draw: (p) => { p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.44, 0]) } },
  N: { w: 0.6, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.6, 0]).lineTo([0.6, 1]) } },
  P: { w: 0.52, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.26, 1]).arc([0.26, 0.73], -Math.PI, 8).lineTo([0, 0.46]) } },
  U: { w: 0.6, draw: (p) => { p.moveTo([0, 1]).lineTo([0, 0.3]).arc([0.3, 0.3], Math.PI, 8).lineTo([0.6, 1]) } },
}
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
  // the frames they stand on: a low steel rail (and posts in the detail model)
  for (const x of [SIGN.xw - SIGN.depth / 2, SIGN.xe + SIGN.depth / 2]) {
    prism(frame, rect(x - 0.2, SIGN.y0 - 0.3, x + 0.2, SIGN.y1 + 0.3), Z_ROOF, Z_ROOF + 0.3)
    if (detail) for (let y = SIGN.y0; y <= SIGN.y1 + 0.01; y += (SIGN.y1 - SIGN.y0) / 12) prism(frame, rect(x - 0.08, y - 0.08, x + 0.08, y + 0.08), Z_ROOF + 0.3, SIGN.z0 + 0.2)
  }
}

/** Neptune's trident, the hotel's emblem, flush on the north end's shaft. */
function trident(p: Part) {
  const pen = new Pen()
  pen.moveTo([0, -0.55]).lineTo([0, 0.95]) // shaft and middle prong
  pen.moveTo([-0.36, 0.95]).lineTo([-0.36, 0.55]).quadTo([-0.3, 0.28], [0, 0.28], 4).quadTo([0.3, 0.28], [0.36, 0.55], 4).lineTo([0.36, 0.95])
  pen.moveTo([-0.42, -0.25]).quadTo([-0.2, -0.05], [0, -0.25], 4).quadTo([0.2, -0.45], [0.42, -0.25], 4) // the wave
  const s = 2.9, zc = 48.4, y = YN + 0.6 + 0.02
  strokes(p, pen.paths, { width: 0.21, depth: 0.03, place: (u, v, w) => [CX - u * s, y + w * s, zc + v * s] })
}

function build(detail: boolean): Layer[] {
  const wall = new Part(), win = new Part(), teal = new Part(), roof = new Part(), glass = new Part(), gold = new Part()
  const R = rows(detail)

  // ------------------------------------------------------------ podium
  prism(wall, PODIUM, 0, Z_POD, false)
  // the terrace roof around the upper storeys and the slab
  cap(roof, PODIUM, Z_POD)
  // its windows: ground floor and first floor bands on the outer walls (not along the slab's south end)
  for (let i = 0; i < PODIUM.length; i++) {
    const a = PODIUM[i], b = PODIUM[(i + 1) % PODIUM.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 3 || (a[0] === -7.9 && b[0] === 11.1)) continue
    const bands: [number, number][] = [[PROM + 0.4, PROM + 3.9], [PROM + 5.0, PROM + 7.9]]
    for (const [z0, z1] of bands) {
      if (detail) {
        const n = Math.max(1, Math.round((L - 1.2) / 2.6))
        const w = (L - 1.2) / n
        for (let k = 0; k < n; k++) panel(win, a, b, 0.6 + k * w + 0.09, 0.6 + (k + 1) * w - 0.09, z0, z1)
      } else panel(win, a, b, 0.6, L - 0.6, z0, z1)
    }
  }
  // the upper storeys: glass under a fascia
  for (const [r, fasciaPart, open] of [[UP_W, teal, [0, 2, 3]], [UP_E, wall, [0, 1, 2]]] as [XY[], Part, number[]][]) {
    prism(glass, r, Z_POD, Z_UP - 1.0, false)
    // the roof slab and fascia overhang the glass by 0.6 m
    const o = inset(r, -0.6)
    prism(fasciaPart, o, Z_UP - 1.0, Z_UP, false, true)
    cap(roof, o, Z_UP)
    if (detail) {
      // mullions every 2.5 m on the open sides
      for (const i of open) {
        const a = r[i], b = r[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        const n = Math.round(L / 2.5)
        for (let k = 1; k < n; k++) relief(wall, a, b, (k * L) / n - 0.07, (k * L) / n + 0.07, Z_POD, Z_UP - 1.0, 0.1)
      }
    }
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
    for (const x of [27.5, 34.6]) for (const y of [c.y0 + 0.5, c.y1 - 0.5]) prism(wall, rect(x - 0.25, y - 0.25, x + 0.25, y + 0.25), PROM - 1.8, c.z0, false)
  }

  // ------------------------------------------------------------ the slab
  // the louvred technical storey under the rooms, set back under the slab's soffit
  const tealRing = inset(CORE, 1.1)
  prism(teal, tealRing, Z_POD, Z_ROOM0 - 0.3, false)
  // the room floors: the core, its soffit, and the roof with a low parapet
  walls(wall, CORE, Z_ROOM0 - 0.3, Z_ROOF)
  cap(wall, CORE, Z_ROOM0 - 0.3, false)
  {
    const lip = inset(CORE, 0.45)
    for (let k = 0; k < CORE.length; k++) {
      const l = (k + 1) % CORE.length
      wall.quad([CORE[k][0], CORE[k][1], Z_ROOF], [CORE[l][0], CORE[l][1], Z_ROOF], [lip[l][0], lip[l][1], Z_ROOF], [lip[k][0], lip[k][1], Z_ROOF])
    }
    walls(wall, [...lip].reverse(), Z_ROOF - 0.5, Z_ROOF)
    cap(roof, lip, Z_ROOF - 0.5)
  }

  // the balcony teeth on both long sides: each room's front is turned toward the sea (north)
  for (let i = 0; i < TEETH; i++) {
    const ys = TY0 + i * TP, yn = ys + TP
    const west: XY[] = [[XW, yn], [XWO, ys], [XW, ys]]
    const east: XY[] = [[XE, ys], [XEO, ys], [XE, yn]]
    for (const t of [west, east]) {
      // the facet (long side) and the return (short side), then the cap
      const [fa, fb] = t === west ? [t[0], t[1]] : [t[1], t[2]]
      const [ra, rb] = t === west ? [t[1], t[2]] : [t[0], t[1]]
      const z0 = Z_ROOM0 - 0.3
      face(wall, [[fa[0], fa[1], z0], [fb[0], fb[1], z0], [fb[0], fb[1], Z_ROOF], [fa[0], fa[1], Z_ROOF]], [...along(fa, fb).n, 0] as V3)
      face(wall, [[ra[0], ra[1], z0], [rb[0], rb[1], z0], [rb[0], rb[1], Z_ROOF], [ra[0], ra[1], Z_ROOF]], [...along(ra, rb).n, 0] as V3)
      face(wall, t.map(([x, y]) => [x, y, Z_ROOF] as V3), [0, 0, 1])
      face(wall, t.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
      // windows on the facet
      const L = Math.hypot(fb[0] - fa[0], fb[1] - fa[1])
      for (const [z1, z2] of R) panel(win, fa, fb, 0.32, L - 0.32, z1, z2)
      panel(win, fa, fb, 0.22, L - 0.22, Z_TOP0 + 0.35, Z_TOP1 - 0.15)
      // the balcony's shadowed opening on the return, one per storey, so the storeys read from the south too
      const Lr = Math.hypot(rb[0] - ra[0], rb[1] - ra[1])
      for (const [z1, z2] of R) panel(win, ra, rb, 0.12, Lr - 0.12, z1 + (detail ? 0 : 0.25), z2)
      if (detail) {
        // each storey's balcony parapet stands a little proud of the facet
        for (let k = 0; k < NFL; k++) relief(wall, fa, fb, 0.12, L - 0.12, Z_ROOM0 + k * FL + 0.02, Z_ROOM0 + k * FL + 1.0, 0.14)
        relief(wall, fa, fb, 0.12, L - 0.12, Z_TOP0 + 0.02, Z_TOP0 + 0.35, 0.14)
      }
    }
  }

  // the north end: the blank shaft with the trident between two balcony stacks
  {
    const a: XY = [XE - 1.6, YN], b: XY = [XW + 1.6, YN] // north wall, east → west (outward north)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const s0 = a[0] - SHAFT1, s1 = a[0] - SHAFT0
    relief(wall, a, b, s0, s1, Z_ROOM0 - 0.3, Z_ROOF, 0.6, 0, true, true)
    trident(teal)
    // the stacks either side, and round the cut corners
    const stacks: [XY, XY, number, number][] = [[a, b, 0.3, s0 - 0.3], [a, b, s1 + 0.3, L - 0.3], [[XE, TY1], a, 0.3, Math.hypot(1.6, YN - TY1) - 0.3], [b, [XW, TY1], 0.3, Math.hypot(1.6, YN - TY1) - 0.3]]
    for (const [p, q, t0, t1] of stacks) {
      for (const [z1, z2] of R) panel(win, p, q, t0, t1, z1, z2)
      panel(win, p, q, t0, t1, Z_TOP0 + 0.35, Z_TOP1 - 0.15)
      if (detail) {
        for (let k = 0; k <= NFL; k++) {
          const z = Z_ROOM0 + k * FL
          relief(wall, p, q, t0 - 0.2, t1 + 0.2, z - 0.18, z + 0.02, 1.1, 0.05) // the balcony slab
          if (k < NFL) relief(wall, p, q, t0 - 0.2, t1 + 0.2, z + 0.02, z + 0.95, 1.1, 0.95, true, false) // its parapet
        }
      }
    }
  }
  // the south end: two columns of windows either side of the round stair and the flue
  {
    const a: XY = [XW, YS], b: XY = [XE, YS] // west → east, outward south
    for (const [t0, t1] of [[1.0, 7.6], [12.8, 19.4]]) {
      for (const [z1, z2] of R) panel(win, a, b, t0, t1, z1, z2)
      panel(win, a, b, t0, t1, Z_TOP0 + 0.35, Z_TOP1 - 0.15)
    }
    // the stair: a half round on the end wall (OSM way/204906902), and the flue beside it (way/204906894)
    const seg = detail ? 10 : 6, cx = 0.15, r = 1.5
    const half: XY[] = [[cx + r, YS + 0.05]]
    for (let k = 1; k < seg; k++) { const t = (k / seg) * Math.PI; half.push([cx + r * Math.cos(t), YS - r * Math.sin(t)]) }
    half.push([cx - r, YS + 0.05])
    // ring counter-clockwise: from west end along the arc's south side to the east end
    const ring = [...half].reverse()
    prism(wall, ring, Z_POD, Z_ROOF + 0.4)
    prism(roof, rect(1.8, -30.4, 3.9, YS + 0.05), Z_POD, Z_ROOF + 1.0)
  }
  // the rooftop plant room (way/204906892)
  {
    const r = rect(-5.5, -26.0, 5.4, -10.6)
    prism(wall, r, Z_ROOF - 0.5, Z_BOX - 0.6, false)
    prism(roof, inset(r, -0.2), Z_BOX - 0.6, Z_BOX, true, true)
  }
  sign(gold, roof, detail)

  // The plan above is laid out about 12.07760, 54.17887; the anchor is the outline's centroid,
  // 5.02 m west and 2.74 m south of it in this frame, so move everything onto it.
  for (const p of [wall, win, teal, roof, glass, gold]) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] += SHIFT[0]; p.pos[i + 2] -= SHIFT[1] }
  return [
    { part: wall, material: finish('neptun-white', 0xe8e6e0) },
    { part: win, material: PALETTE.window },
    { part: teal, material: finish('neptun-teal', 0x3d8a90) },
    { part: roof, material: PALETTE.roof },
    { part: glass, material: windowVariant(2, 0x34444f) },
    { part: gold, material: finish('neon-neptun-gold', 0xd2ae68) },
  ]
}

if (import.meta.main) {
  await saveLods('rostock-hotel-neptun', 'Hotel Neptun', build(false), build(true), {
    frame: 'x east, y north, z up; metres; bearing 349; origin on the lowest ground under the outline',
    anchor: [54.178837, 12.077533],
    bearing: 349,
  })
}
