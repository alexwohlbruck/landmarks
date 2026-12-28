/**
 * Sprinkenhof, Hamburg (Hans and Oskar Gerson with Fritz Höger, 1927-1943):
 * original procedural geometry, CC0-1.0.
 * bun generators/hamburg-sprinkenhof.ts
 * Writes models/hamburg-sprinkenhof.glb (Low: one pane per window, plain
 * walls) and models/hamburg-sprinkenhof.detail.glb (High: pale window
 * frames, the cube's diamond net with its rosettes, the west block's brick
 * strips and gilt corbels, the sawtooth frieze, the gilt name, railings).
 * Polygon helpers come from hamburg-chilehaus.ts.
 *
 * Model frame: x east, y north, z up, metres, bearing 0. The plan is built
 * straight in the true-north frame from the OSM outlines. Origin = the area
 * centroid of the thirteen outlines, 10.0031730 E, 53.5488528 N.
 *
 * What makes it the Sprinkenhof, and how each is drawn
 * 1. The nine-storey central cube over the Springeltwiete: sheer brown
 *    clinker walls with a close grid of white windows, netted over with
 *    raised dark diamonds that cross beside and over every window, a
 *    rosette on the pier between. Detail: flat bands 15 cm wide, 7 cm off
 *    the wall, drawn only where brick shows; rosettes as four-sided bosses.
 * 2. Its pale green copper roof (DSCF0977, orthophoto): a wide house on the
 *    south and north wings, four stair houses at the court's corners, two
 *    dark cooler rows; the court's half-round stair on the south side.
 * 3. The two Springeltwiete passages through the cube's south and north
 *    wings, two storeys high, under flat canopies, pale below. They lie
 *    askew, parallel to the court's long walls, on the lanes OSM draws
 *    (way/649121670, 649121669, 649715790, 24409012), 8 m wide: so each
 *    ends in a corner of the court, as the paving in the orthophotos does.
 * 4. The east wing (Innenbehörde): a long quarter-round sweep from
 *    Burchardstrasse into Johanniswall, a storey lower; a round-headed
 *    window row, a ledge with a railing over it, and a set-back attic with
 *    round-headed windows under a deep eave. On Johanniswall the porch with
 *    three arches, on the roof two houses.
 * 5. The south-west wing on Burchardstrasse: both ends rounded, three
 *    setback storeys under rounded green copper eaves, a round stair tower
 *    where it meets the west block.
 * 6. The west block on Burchardplatz: two-storey shops, brick strips and
 *    gilt corbels between the windows, the gilt name over the first storey.
 * 7. Three courtyards. Only the west one has a glass roof, low over the
 *    ground storeys: ridges and gutters running north-south, 7 m from gutter
 *    to gutter, cross bars every 1.27 m (every 3.8 m in the low model), and
 *    along the west and south-west walls a strip of dark sheet metal. It is
 *    `glass`, dark at night. The middle court is crossed by the street, the
 *    east one open.
 * Left out: the glazing bars inside the window leaves, the toothed edge of
 * the brick bands, the fainter zigzag net on the east wing and the pattern
 * of the south-west wing, Kunstmann's figures, dishes and plant.
 *
 * LIFT = 4 m. The map's ground stands 5 to 6 m high on Johanniswall and only
 * 0.5 to 3 m on Burchardstrasse, so the house is built level from a street
 * datum 4 m above y = 0 and its walls run straight on down. The real street
 * climbs too, about 4 m from Burchardstrasse to the north-east corner (DGM1),
 * so the shop sills, door 6 and the porch's arches rise with it: 0.5 m over
 * the datum in the south, 2.2 m at the north-east corner. Nothing is under the
 * drawn ground, and the bare brick under the south shops is 3.5 m at its
 * worst. Two steps lead to a door here in the photo "3386" (number 6); at
 * Burchardstrasse 8 the drawn street lies 2.6 m under the door, so its steps
 * run on down to it: that length is the terrain's, not the building's. The
 * covered way in at the east wing runs down to the ground as well. All
 * heights below and in the code are above the street datum.
 *
 * Sources
 * - OSM (c) OpenStreetMap contributors, ODbL: the outlines way/59496121,
 *   59496122, 59496125, 59496128, 59496129, 59496130, 59496133, 59496134,
 *   59496136, 59496138, 59496139, 59496141, 59496142: every plan line, the
 *   courtyards. The buildings north of Steinstrasse (way/59496120
 *   Bartholomay-Haus, 59496127, 59496132) are separate and not modelled.
 * - Hamburg LoD2-DE building model, Freie und Hansestadt Hamburg, LGV,
 *   Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0),
 *   https://api.hamburg.de/datasets/v1/lod2_hamburg: measuredHeight of the
 *   three parts, 35.09 m (central cube, DEHHALKAJ00011px), 32.75 m (west
 *   part, DEHHALKAJ000122h), 35.32 m (east wing, DEHHALKAJ0000zFv). Only
 *   those numbers are used, not the model's shape.
 * - DGM1 Hamburg, LGV, dl-de/by-2-0: the real street heights.
 * - LGV Hamburg true orthophoto 2024, 20 cm (DOP Zeitreihe belaubt),
 *   dl-de/by-2-0: plan, roof colours, the setback line on the cube, the
 *   glass roof, the round tower and the half-round stair.
 * - LGV Hamburg orthophotos 2012-2026, 20 cm and finer (DOP Zeitreihe belaubt
 *   and unbelaubt), dl-de/by-2-0: the west court's roof. 2022 and 2025 show
 *   its folds, bars and metal strip best; the lines are traced from 2025.
 *   The same years show the middle and the east court without any glass roof.
 * - Published (https://de.wikipedia.org/wiki/Sprinkenhof): nine storeys,
 *   1927-1943 in three phases, three courtyards, the Springeltwiete through
 *   the middle courtyard in two parallel lanes, the diamond clinker pattern,
 *   the round east corner of the Innenbehörde wing.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "2013-06-08 Highflyer HP L4745", Alchemist-hp, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Highflyer_HP_L4745.JPG
 *   "2013-06-08 Highflyer HP L4746", Alchemist-hp, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Highflyer_HP_L4746.JPG
 *   "2013-06-08 Projekt Heißluftballon - Highflyer DSCF0977", Martina Nolte, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Fluftballon_-_Highflyer_DSCF0977.jpg
 *   "20230317 Sprinkenhof 01", Flocci Nivis, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:20230317_Sprinkenhof_01.jpg
 *   "20230317 Sprinkenhof 04", Flocci Nivis, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:20230317_Sprinkenhof_04.jpg
 *   "Altstädter Straße", Bernhard Diener, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altst%C3%A4dter_Stra%C3%9Fe.jpg
 *   "Burchardstraße", Bernhard Diener, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Burchardstra%C3%9Fe.jpg
 *   "Chilehaus und Sprinkenhof (Hamburg-Altstadt).2.29133.29135.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Chilehaus_und_Sprinkenhof_(Hamburg-Altstadt).2.29133.29135.ajb.jpg
 *   "Hamburg, Kontorhausviertel, Sprinkenhof -- 2016 -- 3386", Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Kontorhausviertel,_Sprinkenhof_--_2016_--_3386.jpg
 *   "Hamburg, am Johanniswall", Dguendel, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_am_Johanniswall.JPG
 *   "Hamburg.Sprinkenhof.Ecke.Johanniswall.wmt", Wolfgang Meinhart, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg.Sprinkenhof.Ecke.Johanniswall.wmt.jpg
 *   "Hamburg - Sprinkenhof (8)", Fred Romero from Paris, France, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Sprinkenhof_(8).jpg
 *   "Hamburg Sprinkenhof 14", J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Sprinkenhof_14.jpg
 *   "Hamburg Sprinkenhof west", Arnoldius, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Sprinkenhof_west.jpg
 *   "Johanniswall", Bernhard Diener, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Johanniswall.jpg
 *   "Phb dt 8256 Sprinkenhof", Dirtsc, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Phb_dt_8256_Sprinkenhof.jpg
 *   "Phb dt 8257 Sprinkenhof", Dirtsc, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Phb_dt_8257_Sprinkenhof.jpg
 *   "2013-06-08 Projekt Heißluftballon - Highflyer DSCF0970", Martina Nolte, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Fluftballon_-_Highflyer_DSCF0970.jpg
 *   "Hamburg, Sprinkenhof, Fassade", T meltzer, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Sprinkenhof,_Fassade.jpg
 *   "Sprinkenhof (Hamburg-Altstadt).Innenhof.2.29135.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Sprinkenhof_(Hamburg-Altstadt).Innenhof.2.29135.ajb.jpg
 * - No look-only sources were used.
 *
 * Measured / published / estimated
 * - Plan: OSM, checked against the 2024 orthophoto.
 * - Heights: central cube main cornice 31.6 m (ground storey 4.8 m and
 *   eight of 3.35 m, nine storeys as published), its roof houses to 35.0 m
 *   (LoD2 35.09). East wing: ledge 24.2 m, attic roof 27.4 m: on "Ecke
 *   Johanniswall", "Phb dt 8256" and "DSCF0977" its eave is about 4 m under
 *   the cube's. LoD2's 35.3 m for the east part is read as the dishes and
 *   plant on the Johanniswall stair house (house modelled to 32.0 m, they
 *   are not). West block 28 m, from "Sprinkenhof west" (face 38 m wide in
 *   OSM, 0.70 as high). South-west wing: main cornice 23.0 m, three setbacks
 *   of 2.7 m to 31.1 m, its stair tower 32.8 m (LoD2 32.75).
 * - Estimated: the setback depths (1.5 m a step on the south-west wing,
 *   1.3 m on the east wing), the roof houses' sizes (orthophoto, DSCF0977),
 *   the passages' height (7.6 m, two storeys), window bays (2.65, 2.4, 2.3
 *   and 2.1 m, counted on the photos), the porch's sizes.
 * - Glass roof: its plan is traced. Its height (about 7 m, over the shops)
 *   and the fold's 0.85 m are inferred: no photo found shows it from the
 *   side. That the thin pale lines are ridges and the broad dark ones gutters
 *   is read from the orthophotos' light.
 * - Invented or unseen: the courtyard fronts' window layout, the side walls
 *   in the passages.
 * - Night: windows and shops lit; no floodlighting seen in photos, so the
 *   pale eaves, frames and frieze stay dark, and so does the glass roof.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, area, earcut, ccw, pointIn, clip, offset, untangle, cap, wall, along, panel, archPanel, rib, poly, bays, stair } from './hamburg-chilehaus'

// ===== Plan (OSM, local metres) ==========================================
const OSM: Record<string, XY[]> = {
  '59496121': [[88.66, -13.71], [91.98, -10.25], [95.44, -6.38], [98.19, -2.39], [100.41, 1.94], [101.86, 7.02], [103.03, 12.55], [104.3, 21.33], [88.45, 23.6], [87.47, 15.87], [86.04, 8.78], [84.54, 5.27], [82.45, 1.94], [80.24, -0.31], [77.71, -2.33]],
  '59496122': [[10.41, 5.43], [8.77, 25.3], [-5.96, 24.21], [-4.17, 4.29]],
  '59496125': [[-42.85, 36.96], [-61.51, 35.99], [-58.51, -2.1], [-48.69, -1.24], [-40.6, 6.19], [-41.7, 21.58]],
  '59496128': [[16.53, -13.51], [12.25, -13.9], [-2.46, -15.58], [-0.99, -29.33], [-0.72, -31.67], [18.19, -29.82], [38.87, -27.88], [57.7, -25.68], [57.43, -23.17], [56.2, -12.43], [55.88, -9.52], [41.77, -11.15], [37.24, -11.57]],
  '59496129': [[54.37, 7.62], [52.84, 24.48], [52.37, 28.52], [37.8, 27.44], [39.89, 6.48]],
  '59496130': [[57.43, -23.17], [60.58, -23.0], [66.27, -22.36], [71.49, -21.8], [77.62, -20.05], [83.11, -17.66], [88.66, -13.71], [77.71, -2.33], [75.8, -3.62], [74.03, -4.57], [71.1, -5.65], [68.03, -6.27], [64.8, -6.68], [62.25, -6.9], [61.23, -7.56], [60.93, -8.5], [61.1, -11.97], [59.35, -12.16], [56.2, -12.43]],
  '59496133': [[55.88, -9.52], [54.37, 7.62], [39.89, 6.48], [41.77, -11.15]],
  '59496134': [[-53.82, -1.69], [-53.62, -3.86], [-52.7, -4.39], [-51.71, -4.97], [-50.51, -4.74], [-48.56, -7.87], [-41.74, -11.25], [-34.47, 2.75], [-40.6, 6.19], [-48.69, -1.24]],
  '59496136': [[-41.74, -11.25], [-29.67, -17.65], [-12.89, -26.94], [-10.16, -28.16], [-7.26, -28.93], [-4.05, -29.41], [-0.99, -29.33], [-2.46, -15.58], [-4.05, -15.4], [-5.56, -14.67], [-5.23, -13.86], [-5.37, -12.87], [-5.82, -12.22], [-6.85, -11.93], [-7.85, -12.25], [-11.3, -10.43], [-10.84, -9.53], [-22.3, -3.57], [-34.47, 2.75]],
  '59496138': [[-7.1, 39.6], [-5.96, 24.21], [8.77, 25.3], [13.02, 25.62], [33.24, 27.1], [37.8, 27.44], [52.37, 28.52], [51.23, 43.9], [31.63, 42.45], [11.17, 40.94]],
  '59496139': [[12.25, -13.9], [-2.46, -15.58], [-4.17, 4.29], [10.41, 5.43]],
  '59496141': [[51.23, 43.9], [65.2, 44.91], [79.22, 44.43], [92.62, 43.16], [103.33, 41.51], [102.97, 38.54], [107.08, 37.96], [106.47, 34.35], [104.3, 21.33], [88.45, 23.6], [79.29, 24.51], [70.57, 24.97], [52.84, 24.48], [52.37, 28.52]],
  '59496142': [[-7.1, 39.6], [-42.85, 36.96], [-41.7, 21.58], [-5.96, 24.21]],
}
/** The west courtyard, under its glass roof (the gap the outlines leave). */
const ATRIUM: XY[] = [[-41.7, 21.58], [-40.6, 6.19], [-34.47, 2.75], [-22.3, -3.57], [-10.84, -9.53], [-11.3, -10.43], [-7.85, -12.25], [-6.85, -11.93], [-5.82, -12.22], [-5.37, -12.87], [-5.23, -13.86], [-5.56, -14.67], [-4.05, -15.4], [-2.46, -15.58], [-4.17, 4.29], [-5.96, 24.21]]
const ATRIUM_ROOF = 7.0
/**
 * The glass roof's folds in the orthophotos, west to east: lines running
 * north-south, square to the court's north wall, at u = x + 0.078 (y - 22).
 * `up` is a ridge (a thin pale line), the others gutters (broad dark ones).
 * Along the west and south-west walls runs a strip of sheet metal instead.
 */
const FOLD = 0.078, GLASS_LOW = 6.35, GLASS_HIGH = 7.2, STRIP = 7.3
const FOLDS: { u: number; up: boolean }[] = [[-35, 1], [-31.4, 0], [-27.8, 1], [-24.25, 0], [-20.7, 1], [-17.25, 0], [-13.7, 1], [-10.1, 0], [-5.6, 1]].map(([u, up]) => ({ u, up: !!up }))
const STRIP_CORNER: XY = [-34.1, 10.5]   // where the strip turns from the west wall to the south-west
const STRIP_END: XY = [-11.9, -1.3]      // and where it ends

// ===== Heights, above the street datum ====================================
/**
 * The map's ground has a false hump here: 5 to 6 m on Johanniswall, 4 to
 * 4.7 m on Altstaedter Strasse, 1.5 to 4.5 m on Burchardplatz, 0.5 to 3 m on
 * Burchardstrasse, over its lowest point under the house. The house is built
 * from a level street datum LIFT metres above y = 0, and only its brick walls,
 * a stair and a gateway run on down to y = 0.
 */
const LIFT = 4
const BASE = 4.8                        // ground storey (shops)
const CUBE = 31.6, CUBE_TOP = 35.0      // central cube: cornice, roof houses
const EAST = [24.17, 27.4]              // east wing: its ledge, its attic's roof
const WEST = 28.0                       // west block, north wing
const SW = [23.0, 25.7, 28.4, 31.1]     // south-west wing and its setbacks
const PASS = 7.6                        // Springeltwiete passages, clear height
/**
 * The two passages lie askew, as OSM draws the Springeltwiete's lanes: the
 * x of each lane's middle at the street face and at the court face of the
 * south and the north wing, and half their width.
 */
const HALF = 4
const LANES: { south: XY; north: XY }[] = [{ south: [18.19, 16.53], north: [11.17, 13.02] }, { south: [38.87, 37.24], north: [31.63, 33.24] }]
/** The passages' openings, as x0..x1, in the wing face a wall a→c lies in. */
const openings = (a: XY, c: XY): [number, number][] => {
  const y = (a[1] + c[1]) / 2, face = y < -20 || y > 34 ? 0 : 1
  return LANES.map((l) => { const x = (y < 5 ? l.south : l.north)[face]; return [x - HALF, x + HALF] })
}
/** Where the pavement stands over the datum: it climbs to the north-east corner (DGM1: 3 m over the datum there, 1 to 2 m on Altstaedter Strasse). */
const pavement = (x: number, y: number) => Math.max(0.5, y > 36 ? 0.95 : 0, 2.35 - 0.04 * Math.hypot(x - 105, y - 40))

type Kind = 'street' | 'court' | 'inner'
type Block = {
  ring: XY[]
  levels: number[]          // tier tops
  steps: number[]           // inset of each tier on street edges
  pass?: boolean            // the two Springeltwiete passages run through it
  roof: 'copper' | 'tar'
  bay: number
  storeys: number[]         // storey bottoms over BASE in the main tier, for the windows
  arched?: boolean          // round-headed top row
  base: 'shops' | 'tall'    // ground storey: shop windows, or two-storey shops (west block)
  relief?: 'net' | 'blocks' // the cube's diamond net; the west block's gilt corbels
}

const storeys = (z0: number, z1: number, n: number) => Array.from({ length: n }, (_, i) => z0 + (z1 - z0) * i / n)

const blocks: Block[] = []
for (const id of ['59496128', '59496138', '59496122', '59496139', '59496129', '59496133'])
  blocks.push({ ring: ccw(OSM[id]), levels: [CUBE], steps: [0], roof: 'copper', bay: 2.65, storeys: storeys(BASE, CUBE, 8), base: 'shops', relief: 'net', pass: id === '59496128' || id === '59496138' })
for (const id of ['59496130', '59496121', '59496141']) blocks.push({ ring: ccw(OSM[id]), levels: EAST, steps: [0, 1.3], roof: 'tar', bay: 2.4, storeys: storeys(BASE, EAST[0], 6), arched: true, base: 'shops' })
for (const id of ['59496125', '59496142']) blocks.push({ ring: ccw(OSM[id]), levels: [WEST], steps: [0], roof: 'copper', bay: 2.1, storeys: storeys(7.0, WEST, 6), base: 'tall', relief: 'blocks' })
// the south-west wing (way/59496134 and 59496136 in one), its west end
// rounded into the west block as on "20230317 Sprinkenhof 01"
blocks.push({
  ring: ccw([[-52.6, -0.7], [-52.3, -2.9], [-51.2, -5.1], [-49.4, -7.0], [-47.0, -8.6], [-41.74, -11.25], [-29.67, -17.65], [-12.89, -26.94], [-10.16, -28.16], [-7.26, -28.93], [-4.05, -29.41], [-0.99, -29.33],
    [-2.46, -15.58], [-4.05, -15.4], [-5.56, -14.67], [-5.23, -13.86], [-5.37, -12.87], [-5.82, -12.22], [-6.85, -11.93], [-7.85, -12.25], [-11.3, -10.43], [-10.84, -9.53], [-22.3, -3.57], [-34.47, 2.75], [-40.6, 6.19], [-48.69, -1.24]]),
  levels: SW, steps: [0, 1.5, 3.0, 4.5], roof: 'copper', bay: 2.3, storeys: storeys(BASE, SW[0], 6), base: 'shops',
})

// ===== Edge kinds =========================================================
/** The y where a vertical line at x meets a ring's south (s < 0) or north face. */
function faceY(r: XY[], x: number, s: number) {
  const ys: number[] = []
  r.forEach((a, i) => {
    const c = r[(i + 1) % r.length]
    if ((a[0] - x) * (c[0] - x) <= 0 && a[0] !== c[0]) ys.push(a[1] + (c[1] - a[1]) * (x - a[0]) / (c[0] - a[0]))
  })
  return s < 0 ? Math.min(...ys) : Math.max(...ys)
}
const top = (b: Block) => b.levels[b.levels.length - 1]
function classify(b: Block): { kind: Kind[]; nb: (Block | undefined)[] } {
  const r = b.ring, kind: Kind[] = [], nb: (Block | undefined)[] = []
  r.forEach((a, i) => {
    const c = r[(i + 1) % r.length], { L, o } = along(a, c)
    let inner = 0, court = 0, who: Block | undefined
    for (const f of [0.25, 0.5, 0.75]) {
      const p: XY = [a[0] + (c[0] - a[0]) * f, a[1] + (c[1] - a[1]) * f]
      const probe: XY = [p[0] + o[0] * 0.6, p[1] + o[1] * 0.6]
      const q = blocks.find((q) => q !== b && pointIn(probe, q.ring))
      if (q) { inner++; who = q; continue }
      for (let d = 1.5; d < 50; d += 1) {
        const x: XY = [p[0] + o[0] * d, p[1] + o[1] * d]
        if (blocks.some((q) => pointIn(x, q.ring))) { court++; break }
      }
    }
    // inner only where the neighbour covers the whole edge; a partly
    // covered edge keeps its wall (the hidden part stands inside the neighbour)
    kind.push(L < 1e-3 || inner === 3 ? 'inner' : court + inner >= 2 ? 'court' : 'street')
    nb.push(inner === 3 ? who : undefined)
  })
  return { kind, nb }
}
const edges = new Map(blocks.map((b) => [b, classify(b)]))

/** Doors: front, place along it, width, height: Altstaedter Strasse 6, Burchardstrasse 8. */
const doors: [XY, XY, number, number, number][] = [ // Altstaedter Strasse 6, Burchardstrasse 8
  [[31.63, 42.45], [11.17, 40.94], 10.26, 2.2, 3.4],
  [[18.19, -29.82], [38.87, -27.88], 10.39, 2.2, 3.4],
]
/** The Innenbehoerde's porch on Johanniswall, and the covered way in where the east wing starts. */
const PORCH: [XY, XY] = [[104.3, 21.33], [106.47, 34.35]], PORCH_S = [2.2, 12.4]
const WAY: [XY, XY] = [[60.58, -23.0], [66.27, -22.36]]

/** The middle courtyard's half-round stair: its middle's x, radius, the middle's y. */
const STAIR = [26.4, 4.1, -12.5]

/** Panels this near to an outward corner are closed towards it. */
const CORNER = 0.62
/** Which edges of a panel are closed back to the wall: start, end, top. */
type Shut = [boolean, boolean, boolean]
function returns(part: Part, a: XY, c: XY, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, shut: Shut) {
  const { P, t } = along(a, c)
  if (shut[0]) poly(part, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], [-t[0], -t[1], 0])
  if (shut[1]) poly(part, [P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0)], [t[0], t[1], 0])
  if (shut[2]) poly(part, [P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1)], [0, 0, 1])
}

// ===== Build ==============================================================
function build(detail: boolean) {
  const brick = new Part(), win = new Part(), green = new Part(), gold = new Part()
  const roof = new Part()   // the east wing's dark roof, and in detail the dark clinker of the reliefs
  const pale = new Part()   // window frames and the cube's sawtooth frieze (detail), the glass roof's bars
  const glass = detail ? roof : new Part() // the west court's roof; see the materials below
  const dark = roof

  const joints: XY[] = []
  for (const b of blocks) {
    const { kind, nb } = edges.get(b)!
    let ring = b.ring, kinds = kind, nbs = nb
    for (let k = 0; k < b.levels.length; k++) {
      const z0 = k === 0 ? -LIFT : b.levels[k - 1], z1 = b.levels[k]
      if (k > 0) {
        // step back on the street
        const d = b.ring.map((_, i) => (kind[i] === 'street' ? b.steps[k] : 0))
        const r2 = untangle(offset(b.ring, d), kind.map((_, i) => i))
        ring = detail ? r2.map((p) => { const o = joints.find((o) => Math.hypot(o[0] - p[0], o[1] - p[1]) < 0.05); if (!o) joints.push(p); return o ?? p }) : [...r2] // neighbours' setbacks meet without a slit
        kinds = r2.tags!.map((i) => kind[i]); nbs = r2.tags!.map((i) => nb[i])
      }
      const n = ring.length
      // from what height each end of a wall is an open corner: beside a
      // neighbour that carries the wall on, only over its roof
      const corners = (i: number) => ([[i, (i + n - 1) % n], [(i + 1) % n, (i + 1) % n]]).map(([at, e]) =>
        !turns(ring, at) ? Infinity : kinds[e] === 'inner' && nbs[e] ? top(nbs[e]!) : -Infinity) as [number, number]
      ring.forEach((a, i) => {
        const c = ring[(i + 1) % n], q = nbs[i], kd = kinds[i]
        if (kd === 'inner' && q) {
          const nt = top(q)
          if (nt < z1 - 0.05) { // over a lower neighbour
            wall(brick, a, c, Math.max(z0, nt), z1)
            if (k === 0) windows(a, c, Math.max(z0, nt), z1, k, kd, corners(i))
          }
          // a stepped neighbour leaves this wall open in the notches its
          // setbacks cut at the ends of the shared edge
          if (q.levels.length > 1 && b.levels.length === 1 && nt > q.levels[0]) wall(brick, a, c, Math.max(z0, q.levels[0]), Math.min(z1, nt))
          return
        }
        if (b.pass && k === 0) { // open the two passages
          const { L, t } = along(a, c), cuts = openings(a, c).map(([x0, x1]) => [(x0 - a[0]) / t[0], (x1 - a[0]) / t[0]].sort((p, q) => p - q)).filter((v) => Math.abs(t[0]) > 0.5 && v[1] > 0 && v[0] < L).sort((p, q) => p[0] - q[0])
          wall(brick, a, c, PASS, z1)
          const at = (s: number): XY => [a[0] + t[0] * s, a[1] + t[1] * s]
          let s0 = 0
          for (const [u0, u1] of [...cuts, [L, L]]) { if (u0 > s0) wall(brick, at(s0), at(Math.min(u0, L)), z0, PASS); s0 = Math.max(s0, u1) }
        } else wall(brick, a, c, z0, z1)
        windows(a, c, Math.max(z0, 0), z1, k, kd, corners(i))
      })
      cap(b.roof === 'copper' ? green : roof, ring, z1)
      // the edge over each tier: rounded copper eaves on the south-west
      // wing, a dark ledge and roof lip on the east wing, a flat coping
      const open = kinds.map((kd, i) => kd !== 'inner' || !nbs[i])
      const last = k === b.levels.length - 1
      if (b.roof === 'copper' && b.levels.length > 1) edge(ring, kinds.map((kd) => kd === 'street'), z1, 0.7, 0.45, green, true)
      else if (b.roof === 'tar') edge(ring, kinds.map((kd) => kd === 'street'), z1, last ? 0.9 : 0.8, 0.3, roof, !last)
      else if (last) edge(ring, open.map((v, i) => v && kinds[i] === 'street'), z1, 0.14, 0.4, green, false)
    }
    if (b.pass) { // the passages' sides and soffits
      for (const l of LANES) {
        const [xs, xc] = b.ring[0][1] < 0 ? l.south : l.north, out = b.ring[0][1] < 0 ? -1 : 1 // street and court middle
        // the lane's two sides, each from the street face to the court face
        const sides = [-1, 1].map((q) => [[xs + q * HALF, faceY(b.ring, xs + q * HALF, out)], [xc + q * HALF, faceY(b.ring, xc + q * HALF, -out)]] as [XY, XY])
        let p = b.ring
        sides.forEach(([u, v], i) => {
          const d = Math.sign(v[1] - u[1]) * (i ? -1 : 1), n: XY = [(v[1] - u[1]) * d, (u[0] - v[0]) * d]
          p = clip(p, u, n)
          poly(brick, [[...u, -LIFT], [...v, -LIFT], [...v, PASS], [...u, PASS]], [n[0], n[1], 0])
        })
        cap(brick, p, PASS, false)
      }
    }

    /** A mitred edge band round the open sides of a tier, with a railing if asked. */
    function edge(r: XY[], on: boolean[], z: number, hang: number, h: number, part: Part, railed: boolean) {
      if (!on.some(Boolean)) return
      const at = (d: number) => offset(r, on.map((v) => (v ? d : 0)))
      const out = at(-hang), low = at(-hang * 0.35), inn = at(0.35), rail = at(-hang + 0.12), zt = z + 0.15, n = r.length
      const P = (p: XY, y: number): V3 => [p[0], p[1], y]
      const gentle = (e: number, f: number) => { const s = along(r[e], r[(e + 1) % n]).t, t = along(r[f], r[(f + 1) % n]).t; return on[e] && on[f] && s[0] * t[0] + s[1] * t[1] > 0.95 }
      for (let i = 0; i < n; i++) {
        if (!on[i]) continue
        const j = (i + 1) % n
        // rolled: upright face, then tucked in below
        if (!detail) { // low: one slanted face and a top sloping back to the roof
          part.quad(P(r[i], z - h), P(r[j], z - h), P(out[j], zt), P(out[i], zt))
          part.quad(P(inn[j], z), P(inn[i], z), P(out[i], zt), P(out[j], zt))
          for (const [e, f, prev] of [[i, j, (i + n - 1) % n], [j, i, j]]) if (!on[prev]) { // close an open end, clear of the wall in its plane
            const o: V3 = [r[e][0] - r[f][0], r[e][1] - r[f][1], 0]
            poly(part, [P(r[e], z), P(r[e], z - h), P(out[e], zt)], o)
            if (b.levels.length === 1) poly(part, [P(r[e], z), P(out[e], zt), P(inn[e], z)], o)
          }
          continue
        }
        part.quad(P(out[i], z - 0.12), P(out[j], z - 0.12), P(out[j], zt), P(out[i], zt))
        part.quad(P(low[i], z - h), P(low[j], z - h), P(out[j], z - 0.12), P(out[i], z - 0.12))
        const under = part === roof ? pale : part // the east wing's eaves are pale below
        under.quad(P(r[j], z - h), P(low[j], z - h), P(low[i], z - h), P(r[i], z - h))
        part.quad(P(inn[j], zt), P(inn[i], zt), P(out[i], zt), P(out[j], zt))
        // the inner lip; lower down the next storey stands close behind and hides it, but for the edges beside a corner or an end
        if (z === top(b) || !gentle((i + n - 1) % n, i) || !gentle(i, j)) part.quad(P(inn[j], z), P(inn[i], z), P(inn[i], zt), P(inn[j], zt))
        for (const [e, f, prev] of [[i, j, (i + n - 1) % n], [j, i, j]]) if (!on[prev]) { // close an open end
          const o: V3 = [r[e][0] - r[f][0], r[e][1] - r[f][1], 0] // clear of the wall in its plane
          poly(part, [P(r[e], z - h), P(low[e], z - h), P(out[e], z - 0.12), P(out[e], zt), P(r[e], zt)], o)
          poly(part, [P(r[e], z), P(r[e], zt), P(inn[e], zt), P(inn[e], z)], o)
        }
        if (!detail || !railed) continue
        const L = Math.hypot(rail[j][0] - rail[i][0], rail[j][1] - rail[i][1])
        if (L < 0.2) continue
        // the two bars run on round a gentle bend; their ends are closed only where they stop or turn sharply
        const f = along(rail[i], rail[j]), runsOn = (e: number) => {
          const g = along(rail[e], rail[(e + 1) % n])
          return on[e] && g.L >= 0.2 && g.t[0] * f.t[0] + g.t[1] * f.t[1] > 0.95
        }
        const goesOn = [runsOn((i + n - 1) % n), runsOn(j)]
        for (const [lo, hi, d] of [[zt + 0.78, zt + 0.9, 0.05], [zt + 0.4, zt + 0.46, 0.03]]) {
          const Q = (s: number, a: number, b: number, c: number, e: number): V3[] => [f.P(s, a, b), f.P(s, a, c), f.P(s, e, c), f.P(s, e, b)]
          for (const q of [-1, 1]) poly(part, [f.P(0, lo, q * d), f.P(L, lo, q * d), f.P(L, hi, q * d), f.P(0, hi, q * d)], [f.N[0] * q, f.N[1] * q, 0])
          poly(part, [f.P(0, hi, -d), f.P(L, hi, -d), f.P(L, hi, d), f.P(0, hi, d)], [0, 0, 1])
          poly(part, [f.P(0, lo, -d), f.P(L, lo, -d), f.P(L, lo, d), f.P(0, lo, d)], [0, 0, -1])
          if (!goesOn[0]) poly(part, Q(0, lo, -d, d, hi), [-f.t[0], -f.t[1], 0])
          if (!goesOn[1]) poly(part, Q(L, lo, -d, d, hi), [f.t[0], f.t[1], 0])
        }
        for (const m of bays(L, 1.5, 0.1)) rib(part, rail[i], rail[j], m - 0.04, m + 0.04, zt, zt + 0.78, -0.04, 0.04, false, true, false)
      }
    }

    /** Does the house turn outward at this corner, so that panels beside it are seen from the side? */
    function turns(r: XY[], i: number) {
      const p = r[(i + r.length - 1) % r.length], q = r[i], e = r[(i + 1) % r.length]
      return (q[0] - p[0]) * (e[1] - q[1]) - (q[1] - p[1]) * (e[0] - q[0]) > 0.2 * Math.hypot(q[0] - p[0], q[1] - p[1]) * Math.hypot(e[0] - q[0], e[1] - q[1])
    }

    /** One window: a pane in the low model; a pale frame and two panes in detail. */
    function window(a: XY, c: XY, s: number, w: number, lo: number, hi: number, arch: boolean, fine: boolean, shut: Shut = [false, false, false]) {
      if (!detail) return panel(win, a, c, s - w / 2, s + w / 2, lo, hi)
      const { P, N } = along(a, c), fr = 0.14, D = 0.12
      if (arch) {
        const R = w / 2, sp = hi - R, r = R - fr
        archPanel(pale, a, c, s, w, lo, sp, 0.06, 6)
        returns(pale, a, c, s - R, s + R, lo, sp, 0, 0.06, [shut[0], shut[1], false])
        returns(win, a, c, s - r, s + r, lo + fr, sp, 0.06, D, [shut[0], shut[1], false])
        for (const q of [-1, 1]) poly(win, [P(s + q * 0.06, lo + fr, D), P(s + q * r, lo + fr, D), P(s + q * r, sp, D), P(s + q * r * 0.68, sp + r * 0.72, D), P(s + q * 0.06, sp + r * 0.97, D)], N)
        return
      }
      panel(pale, a, c, s - w / 2, s + w / 2, lo, hi)
      const side = shut[0] || shut[1], over = side || shut[2] // at a corner both edges and the top are closed: the back of one is seen through the other
      returns(pale, a, c, s - w / 2, s + w / 2, lo, hi, 0, 0.06, [side, side, over])
      if (!fine) returns(win, a, c, s - w / 2 + fr, s + w / 2 - fr, lo + fr, hi - fr, 0.06, D, [side, side, over])
      else [[s - w / 2 + fr, s - 0.06], [s + 0.06, s + w / 2 - fr]].forEach(([u0, u1], q) => { if (shut[q]) returns(win, a, c, u0, u1, lo + fr, hi - fr, 0.06, D, [true, true, true]) }) // the pane by the corner
      if (!fine) return panel(win, a, c, s - w / 2 + fr, s + w / 2 - fr, lo + fr, hi - fr, D)
      panel(win, a, c, s - w / 2 + fr, s - 0.06, lo + fr, hi - fr, D)
      panel(win, a, c, s + 0.06, s + w / 2 - fr, lo + fr, hi - fr, D)
    }

    function windows(a: XY, c: XY, z0: number, z1: number, k: number, kd: Kind, turn: [number, number]) {
      const { L, P, N, t } = along(a, c)
      if (L < 1.6) return
      const street = kd === 'street'
      // low, courtyards (seen only from above): two bays and two storeys to a panel
      const pair = !detail && kd !== 'street' && L > 6
      const centres = bays(L, pair ? 2 * b.bay : b.bay, 0.4)
      const w = Math.min(pair ? 2 * b.bay - 1.6 : detail ? 1.45 : 1.5, L - 0.6)
      const s = b.storeys, h = s.length > 1 ? s[1] - s[0] : 3
      let rows: [number, number, boolean][] = []
      if (k === 0) {
        const fl = Math.max(z0, kd === 'court' && pointIn(probeOf(a, c), ATRIUM) ? ATRIUM_ROOF + 0.4 : 0)
        const st = s.map((z, i) => [z + 0.8, z + h - 0.5, !!b.arched && i === s.length - 1] as [number, number, boolean]).filter((q) => q[0] > fl)
        if (detail || street) rows = st
        else for (let i = 0; i < st.length; i += 2) {
          const g = st.slice(i, i + 2)
          rows.push([g[0][0] + 0.1, g[g.length - 1][1], false])
        }
      } else rows = [[z0 + 0.45, z1 - 0.45, !!b.arched]]
      // clear of the passages: no window in the first storey over an opening
      const passed = (u: number) => !!b.pass && openings(a, c).some(([x0, x1]) => { const x = P(u, 0)[0]; return x > x0 - 0.9 && x < x1 + 0.9 })
      for (const m of centres) for (const [r0, r1, arch] of rows) {
        if (k === 0 && PORCH[0][0] === a[0] && r0 < 8 && m + w / 2 > PORCH_S[0] - 0.7 && m - w / 2 < PORCH_S[1] + 0.7) continue
        if (detail && kd === 'court' && Math.abs(P(m, 0)[0] - STAIR[0]) < STAIR[1] - w / 2 - 0.1 && Math.abs(P(m, 0)[1] - STAIR[2]) < 1) continue // walled up inside the half-round stair
        if (r1 > z1 || r0 < z0 || (r0 < PASS && passed(m))) continue
        window(a, c, m, w, r0, r1, arch, street, [r1 > turn[0] && m - w / 2 < CORNER, r1 > turn[1] && L - m - w / 2 < CORNER, !street && r1 > z1 - 1 || turn.some((z) => Number.isFinite(z) && r1 > z)])
      }
      if (k !== 0 || !street) return
      if (detail && b.relief) relief(a, c, centres, w)
      // ground storey
      const shopTop = b.base === 'tall' ? 6.2 : BASE - 0.8
      const clear = openings(a, c).map(([x0, x1]) => [(x0 - a[0]) / t[0], (x1 - a[0]) / t[0]].sort((p, q) => p - q))
      const free: [number, number][] = []
      let u0 = 0
      for (const [p, q] of b.pass && Math.abs(t[0]) > 0.5 ? [...clear.sort((p, q) => p[0] - q[0]), [L, L]] : [[L, L]]) { if (Math.min(p, L) > u0 + 1) free.push([u0, Math.min(p, L)]); u0 = Math.max(u0, q) }
      for (const [f0, f1] of free) for (const [m, , all] of bays(f1 - f0, f1 - f0 < 13 ? 3.6 : detail ? 4.7 : 9.4, 0.5).map((m, i, all) => [m, i, all] as const)) {
        const sw = Math.min(f1 - f0 < 13 || detail ? 3.5 : 8.0, (f1 - f0) / all.length - 1.1) / 2, g0 = f0 + m - sw, g1 = f0 + m + sw
        // not across the two doors, nor behind the porch or the covered way in
        if (doors.some(([p, q, at, dw]) => p[0] === a[0] && q[0] === c[0] && g1 > at - dw / 2 && g0 < at + dw / 2)) continue
        if (PORCH[0][0] === a[0] && g1 > PORCH_S[0] - 0.4 && g0 < PORCH_S[1] + 0.4) continue
        if (WAY[0][0] === a[0] && g0 < 5.6) continue
        const sill = pavement(...P(f0 + m, 0).slice(0, 2) as XY)
        panel(win, a, c, g0, g1, sill, shopTop)
        const side = shopTop > turn[0] && g0 < CORNER || shopTop > turn[1] && L - g1 < CORNER // both edges: one is seen through the other
        if (detail) returns(win, a, c, g0, g1, sill, shopTop, 0, 0.06, [side, side, side])
        if (detail) { // dark bars: a transom and two mullions
          const zt = b.base === 'tall' ? 3.9 : 3.2
          panel(dark, a, c, g0, g1, zt, zt + (b.base === 'tall' ? 0.6 : 0.16), 0.12)
          for (const q of [-0.33, 0.33]) panel(dark, a, c, f0 + m + q * sw - 0.06, f0 + m + q * sw + 0.06, sill, zt, 0.12)
        }
      }
      if (detail && b.relief === 'net') for (const [f0, f1] of free) { // the pale sawtooth frieze over the shops
        const z = BASE - 0.75, m = Math.max(1, Math.round((f1 - f0) / 1.0)), tw = (f1 - f0) / m
        poly(pale, [P(f0, z, 0.06), P(f1, z, 0.06), P(f1, z + 0.22, 0.06), P(f0, z + 0.22, 0.06)], N)
        returns(pale, a, c, f0, f1, z, z + 0.22, 0, 0.06, [true, true, false])
        for (let u = 0; u < m; u++) poly(pale, [P(f0 + u * tw, z + 0.22, 0.06), P(f0 + (u + 1) * tw, z + 0.22, 0.06), P(f0 + (u + 0.5) * tw, z + 0.8, 0.06)], N)
      }

      /** The brick reliefs between the windows of the cube and of the west block. */
      function relief(a: XY, c: XY, at: number[], w: number) {
        const bw = L / at.length, bar = (u0: number, v0: number, u1: number, v1: number, t: number) =>
          poly(dark, [P(u0 - t / 2, v0, 0.07), P(u0 + t / 2, v0, 0.07), P(u1 + t / 2, v1, 0.07), P(u1 - t / 2, v1, 0.07)], N)
        const boss = (part: Part, u: number, v: number, r: number, d: number) => { // a four-sided boss on its corner
          const q = [P(u + r, v), P(u, v + r), P(u - r, v), P(u, v - r)], tip = P(u, v, d)
          q.forEach((p, i) => { const e = q[(i + 1) % 4]; poly(part, [p, e, tip], [p[0] + e[0] - 2 * P(u, v)[0] + N[0] * 0.1, p[1] + e[1] - 2 * P(u, v)[1] + N[1] * 0.1, p[2] + e[2] - 2 * v]) })
        }
        const hw = w / 2 + 0.08 // the bars' square ends stop just short of the frames
        for (let j = 0; j < s.length; j++) {
          const lo = s[j] + 0.8, hi = s[j] + h - 0.5, mid = (lo + hi) / 2, half = (hi - lo) / 2 + 0.06
          for (let p = 0; p <= at.length; p++) { // the piers between the windows
            const u = p * bw, gone = lo < PASS && passed(u)
            if (b.relief === 'net') {
              // the net's lines cross on the pier beside the windows and meet
              // again over the middle of each window; drawn where brick shows
              const k2 = h / bw, e = bw / 2 - hw // slope; pier's half width
              const lft = p > 0, rgt = p < at.length
              if (!gone && lft && rgt) { bar(u - e, mid - e * k2, u + e, mid + e * k2, 0.15); bar(u + e, mid - e * k2, u - e, mid + e * k2, 0.15) }
              else if (!gone) { const q = lft ? -1 : 1; bar(u + q * 0.08, mid + 0.08 * k2, u + q * e, mid + e * k2, 0.15); bar(u + q * 0.08, mid - 0.08 * k2, u + q * e, mid - e * k2, 0.15) }
              // the terracotta rosettes in the middle of each lozenge
              const v = s[j] + h + 0.15
              if (lft && rgt && v < CUBE - 0.4) boss(dark, u, v, 0.34, 0.3)
            } else if (p > 0 && p < at.length) {
              bar(u, s[j] + h - 0.35, u, s[j] + h + 0.65 > WEST - 0.5 ? WEST - 0.5 : s[j] + h + 0.65, 0.16)
              poly(dark, [P(u - bw / 2 + hw, mid - 0.08, 0.07), P(u + bw / 2 - hw, mid - 0.08, 0.07), P(u + bw / 2 - hw, mid + 0.08, 0.07), P(u - bw / 2 + hw, mid + 0.08, 0.07)], N)
            }
          }
          for (const u of at) {
            const gone = lo < PASS && passed(u), k2 = h / bw
            if (b.relief === 'net') {
              if (gone) continue
              // over the window: a peak; under it: a valley
              const x = bw / 2 - half / k2, up = mid + h / 2, dn = mid - h / 2
              if (up < CUBE - 0.4) { bar(u - x, mid + half, u, up, 0.15); bar(u + x, mid + half, u, up, 0.15) }
              if (j > 0) { bar(u - x, mid - half, u, dn, 0.15); bar(u + x, mid - half, u, dn, 0.15) }
            } else if (s[j] + h + 0.15 < WEST - 0.4 && !(j === 0 && a[0] === -61.51)) boss(gold, u + bw * 0.22, s[j] + h + 0.1, 0.24, 0.3)
          }
        }
      }
    }
    function probeOf(a: XY, c: XY): XY {
      const { o } = along(a, c)
      return [(a[0] + c[0]) / 2 + o[0] * 3, (a[1] + c[1]) / 2 + o[1] * 3]
    }
  }

  // ----- glass roof over the west courtyard: ridges and gutters, the bars
  // across the panes, and the sheet-metal strip along two walls
  {
    const U = (p: XY) => p[0] + FOLD * (p[1] - 22), V = (p: XY) => p[1] - FOLD * p[0]
    const nU: XY = [1, FOLD], nV: XY = [-FOLD, 1], neg = (n: XY): XY => [-n[0], -n[1]]
    const uAt = (u: number): XY => [u, 22], vAt = (v: number): XY => [0, v]
    const height = (p: XY) => {
      const u = U(p), i = Math.max(0, Math.min(FOLDS.length - 2, FOLDS.findIndex((f, j) => j + 1 === FOLDS.length - 1 || FOLDS[j + 1].u >= u)))
      const a = FOLDS[i], b = FOLDS[i + 1], t = Math.max(0, Math.min(1, (u - a.u) / (b.u - a.u))), z = (f: { up: boolean }) => (f.up ? GLASS_HIGH : GLASS_LOW)
      return z(a) + (z(b) - z(a)) * t
    }
    const sheet = (part: Part, r: XY[], z: (p: XY) => number) => {
      if (r.length < 3 || Math.abs(area(r)) < 0.02) return
      for (const t of earcut(ccw(r))) part.tri(...(t.map((p) => [p[0], p[1], z(p)]) as [V3, V3, V3]))
    }
    const end = FOLDS[6].u, along2: XY = [STRIP_END[0] - STRIP_CORNER[0], STRIP_END[1] - STRIP_CORNER[1]], up: XY = [-along2[1], along2[0]]
    const raise = !detail ? 0.07 : 0.06
    FOLDS.slice(1).forEach((f, i) => {
      const e = FOLDS[i]
      let pane = clip(clip(ATRIUM, uAt(e.u), nU), uAt(f.u), neg(nU))
      if (f.u <= end) pane = clip(pane, STRIP_CORNER, up)
      sheet(glass, pane, height)
      // thin bars across the panes, 1.27 m apart as in the orthophoto; every third in the low model
      const vs = pane.map(V), step = detail ? 1.27 : 3.81, w = detail ? 0.05 : 0.09
      for (let v = Math.ceil(Math.min(...vs) / step) * step; v < Math.max(...vs) - 0.2; v += step)
        if (v > Math.min(...vs) + 0.2) sheet(pale, clip(clip(pane, vAt(v - w), nV), vAt(v + w), neg(nV)), (p) => height(p) + raise)
      // half of the gutter or ridge cap on each side of a fold
      for (const [g, dir] of [[e, 1], [f, -1]] as [typeof e, number][]) {
        if (g === FOLDS[0] || g === FOLDS[FOLDS.length - 1]) continue
        const hw = g.up ? 0.12 : 0.26, half = clip(pane, uAt(g.u + dir * hw), dir > 0 ? neg(nU) : nU)
        sheet(g.up ? pale : brick, half, g.up ? (p) => height(p) + 0.13 : () => GLASS_LOW + 0.22)
      }
    })
    if (detail) sheet(glass, clip(ATRIUM, uAt(FOLDS[FOLDS.length - 1].u), nU), height) // the last ridge stands just off the wall: glass up to it
    cap(glass, ATRIUM, GLASS_LOW - 0.25, false) // a dark underside, for a view from down in the court
    // the strip, and its upstand towards the glass
    const west = clip(ATRIUM, uAt(FOLDS[0].u), neg(nU))
    const south = clip(clip(clip(ATRIUM, uAt(FOLDS[0].u), nU), uAt(end), neg(nU)), STRIP_CORNER, neg(up))
    for (const r of [west, south]) sheet(roof, r, () => STRIP)
    const on = (r: XY[], u: number) => r.filter((p) => Math.abs(U(p) - u) < 1e-3).sort((p, q) => q[1] - p[1])
    const line = [on(west, FOLDS[0].u)[0], on(south, FOLDS[0].u)[0], on(south, end)[0], on(south, end).at(-1)!]
    line.slice(1).forEach((p, i) => {
      const q = line[i], { o } = along(p, q), k = 0.3
      wall(brick, p, q, GLASS_LOW - 0.2, STRIP + 0.07)
      poly(brick, [[p[0], p[1], STRIP + 0.07], [q[0], q[1], STRIP + 0.07], [q[0] - o[0] * k, q[1] - o[1] * k, STRIP + 0.07], [p[0] - o[0] * k, p[1] - o[1] * k, STRIP + 0.07]], [0, 0, 1])
    })
  }

  // ----- the middle courtyard: the half-round stair on its south side; the rest
  // is open paving (orthophotos 2024, 2025)
  {
    const n = detail ? 12 : 6, [cx, R, cy] = STAIR, z1 = CUBE + 0.9
    const pts: XY[] = Array.from({ length: n + 1 }, (_, i) => [cx + R * Math.cos(Math.PI * i / n), cy + R * Math.sin(Math.PI * i / n)])
    const bot = (p: XY): XY => [p[0], cy - 1.2]
    const r: XY[] = [bot(pts[n]), bot(pts[0]), ...pts]
    r.forEach((a, i) => {
      const c = r[(i + 1) % r.length]
      wall(brick, a, c, i === 0 ? CUBE : -LIFT, z1)
      const { L } = along(a, c)
      if (i < 2 || i === r.length - 1 || !detail || i % 2) return
      for (let j = 0; j < 8; j++) { const z = BASE + 3.35 * j; panel(pale, a, c, 0.1, L - 0.1, z + 0.8, z + 2.85); returns(pale, a, c, 0.1, L - 0.1, z + 0.8, z + 2.85, 0, 0.06, [true, true, true]); returns(win, a, c, 0.22, L - 0.22, z + 0.92, z + 2.73, 0.06, 0.12, [true, true, true]); panel(win, a, c, 0.22, L - 0.22, z + 0.92, z + 2.73, 0.12) }
    })
    cap(green, r, z1)
  }

  // ----- round stair tower where the west block meets the south-west wing
  {
    const n = detail ? 20 : 10, R = 3.8, cx = -45.0, cy = 2.4, z1 = 32.7
    const ring = (q: number): XY[] => Array.from({ length: n }, (_, i) => [cx + q * Math.cos(2 * Math.PI * i / n), cy + q * Math.sin(2 * Math.PI * i / n)])
    const pts = ring(R), out = ring(R + 0.25)
    pts.forEach((a, i) => {
      const j = (i + 1) % n
      wall(brick, a, pts[j], WEST - 0.5, z1)
      green.quad([...pts[j], z1 - 0.3], [...out[j], z1 - 0.3], [...out[i], z1 - 0.3], [...a, z1 - 0.3])
      wall(green, out[i], out[j], z1 - 0.3, z1 + 0.1)
    })
    cap(green, out, z1 + 0.1)
  }

  // ----- roof houses on the cube (DSCF0977 and the orthophoto): a wide one on
  // the south and north wings, stairs at the court's corners, the coolers
  const turn = (x: number, y: number): XY => [x * 0.9965 - y * 0.0835 + 0, y * 0.9965 + x * 0.0835 - 2.6]
  const house = (x0: number, y0: number, x1: number, y1: number, z1: number, topPart = green, side = brick) => box(topPart, side, [turn(x0, y0), turn(x1, y0), turn(x1, y1), turn(x0, y1)], CUBE, z1)
  house(18, -24.5, 33, -15.5, CUBE_TOP)
  house(16, 33.5, 31, 41.0, CUBE_TOP - 0.4)
  for (const [x, y] of [[6, -13], [45, -14], [7, 31], [47, 31]]) house(x - 2, y - 1.8, x + 2, y + 1.8, CUBE + 2.4)
  house(2, -6, 5, 14, CUBE + 1.2, roof, roof)
  house(48, 1, 51, 19, CUBE + 1.2, roof, roof)

  // ----- the red stair house on the east wing, and the stair and lift house
  // on Johanniswall: with its dishes and plant the east part's highest (LoD2 35.3)
  box(roof, brick, [[61, -18.5], [69, -18], [69, -11], [61, -11.5]], EAST[1], EAST[1] + 3.4)
  box(roof, brick, [[90, 34], [98.5, 33.5], [99, 39], [90.5, 39.5]], EAST[1], EAST[1] + 4.6)

  // ----- passage canopies: flat slabs over the openings, pale below
  for (const l of LANES) {
    for (const [id, s] of [['59496128', -1], ['59496138', 1]] as [string, number][]) {
      const x0 = (s < 0 ? l.south : l.north)[0] - HALF, x1 = x0 + 2 * HALF
      let y0 = faceY(OSM[id], x0 - 0.6, s), y1 = faceY(OSM[id], x1 + 0.6, s)
      // where the front bends between the ends, set the slab out to clear it
      let pen = 0
      for (let x = x0 - 0.6; x <= x1 + 0.6; x += 0.1) pen = Math.max(pen, s * (faceY(OSM[id], x, s) - (y0 + (y1 - y0) * (x - x0 + 0.6) / (x1 - x0 + 1.2))))
      y0 += s * pen; y1 += s * pen
      const q: V3[] = [[x0 - 0.6, y0, 0], [x1 + 0.6, y1, 0], [x1 + 0.6, y1 + s * 2.4, 0], [x0 - 0.6, y0 + s * 2.4, 0]]
      const at = (z: number) => q.map((v) => [v[0], v[1], z] as V3)
      poly(roof, at(PASS + 0.35), [0, 0, 1])
      poly(detail ? pale : roof, at(PASS), [0, 0, -1])
      const lo = at(PASS), hi = at(PASS + 0.35)
      for (const [i, j, n] of [[1, 2, [1, 0, 0]], [2, 3, [0, s, 0]], [3, 0, [-1, 0, 0]]] as [number, number, V3][]) poly(roof, [lo[i], lo[j], hi[j], hi[i]], n)
    }
  }

  // ----- doors
  for (const [a, c, s, w, h] of doors) panel(dark, a, c, s - w / 2, s + w / 2, a[1] > 0 ? 0.8 : 0, h, 0.19)
  { // number 8's few steps run on down to the lower ground the map draws here
    const [a, c, s, w] = doors[1]
    stair(brick, a, c, s - w / 2 - 0.4, s + w / 2 + 0.4, 0, -2.88, detail ? 18 : 4, detail ? 0.28 : 1.26, 0.9, -LIFT)
  }
  // the way in under a flat canopy where the east wing starts
  {
    const [a, c] = WAY
    panel(dark, a, c, 0.5, 5.2, -LIFT, 4.1, 0.19)
    rib(roof, a, c, 0.2, 5.5, 4.15, 4.45, 0, 1.6)
  }
  // the Innenbehoerde's porch on Johanniswall: three round arches up a few steps, a window
  // row and a flat eave, standing 0.9 m out of the front
  {
    const [a, c] = PORCH, [s0, s1] = PORCH_S, d = 0.9, z = 8.2
    const { P } = along(a, c), f0: XY = [P(s0, 0, d)[0], P(s0, 0, d)[1]], f1: XY = [P(s1, 0, d)[0], P(s1, 0, d)[1]]
    rib(brick, a, c, s0, s1, -LIFT, z, 0, d, false)
    rib(roof, a, c, s0 - 0.5, s1 + 0.5, z, z + 0.3, 0, d + 0.6)
    const W = s1 - s0
    for (let i = 0; i < 3; i++) archPanel(dark, f0, f1, W * (i + 0.5) / 3, 2.3, 1.75, 3.5, 0.06, detail ? 8 : 5)
    if (detail) { // pale stone imposts between the arches, a corbel over the middle one
      for (let i = 0; i < 4; i++) { const m = i === 0 ? 0.26 : i === 3 ? W - 0.26 : W * i / 3, q = i % 3 ? 0.4 : 0.22; rib(pale, f0, f1, m - q, m + q, 3.05, 3.4, 0, 0.25) }
      rib(pale, f0, f1, W / 2 - 0.3, W / 2 + 0.3, 4.7, 4.95, 0, 0.45)
    }
    for (let i = 0; i < 5; i++) {
      const m = W * (i + 0.5) / 5
      if (detail) { panel(pale, f0, f1, m - 0.65, m + 0.65, 5.4, 7.9); panel(win, f0, f1, m - 0.51, m + 0.51, 5.54, 7.76, 0.12) }
      else panel(win, f0, f1, m - 0.6, m + 0.6, 5.4, 7.9)
    }
  }

  // ----- the gilt name: west block over the first storey, the cube between
  // the south passages and on the north side, the east corner (detail)
  if (detail) {
    const t = 0.2
    const G: Record<string, [number, number, number, number][]> = {
      S: [[0, 0, 1, t], [0, 0.4, 1, 0.4 + t], [0, 1 - t, 1, 1], [0, 0.4 + t, 0.24, 1 - t], [0.76, t, 1, 0.4]], P: [[0, 0, 0.24, 1], [0.24, 1 - t, 1, 1], [0.24, 0.4, 1, 0.4 + t], [0.76, 0.4 + t, 1, 1 - t]],
      R: [[0, 0, 0.24, 1], [0.24, 1 - t, 1, 1], [0.24, 0.4, 1, 0.4 + t], [0.76, 0.4 + t, 1, 1 - t], [0.6, 0, 0.84, 0.4]], I: [[0.38, 0, 0.62, 1]], N: [[0, 0, 0.24, 1], [0.76, 0, 1, 1], [0.24, 0.55, 0.5, 0.85], [0.5, 0.2, 0.76, 0.5]],
      K: [[0, 0, 0.24, 1], [0.24, 0.4, 0.5, 0.6], [0.5, 0.6, 0.95, 1], [0.5, 0, 0.95, 0.4]], E: [[0, 0, 0.24, 1], [0.24, 0, 1, t], [0.24, 0.4, 0.85, 0.4 + t], [0.24, 1 - t, 1, 1]],
      H: [[0, 0, 0.24, 1], [0.76, 0, 1, 1], [0.24, 0.4, 0.76, 0.4 + t]], O: [[0, 0, 0.24, 1], [0.76, 0, 1, 1], [0.24, 0, 0.76, t], [0.24, 1 - t, 0.76, 1]], F: [[0, 0, 0.24, 1], [0.24, 1 - t, 1, 1], [0.24, 0.4, 0.85, 0.4 + t]],
    }
    const name = 'SPRINKENHOF'
    const write = (a: XY, c: XY, mid: number, z: number, sp: number, h: number, from = 0, to = name.length) => {
      const { P, N } = along(a, c), w = h * 0.66
      for (let i = from; i < to; i++) for (const [u0, v0, u1, v1] of G[name[i]]) {
        const b = mid + (i - (name.length - 1) / 2) * sp - w / 2
        poly(gold, [P(b + u0 * w, z + v0 * h, 0.18), P(b + u1 * w, z + v0 * h, 0.18), P(b + u1 * w, z + v1 * h, 0.18), P(b + u0 * w, z + v1 * h, 0.18)], N)
      }
    }
    write([-61.51, 35.99], [-58.51, -2.1], 19.1, 10.0, 2.1, 0.75)
    write([18.19, -29.82], [38.87, -27.88], 10.39, 4.91, 0.86, 0.58)
    write([31.63, 42.45], [11.17, 40.94], 10.26, 4.91, 0.86, 0.58)
    // round the east corner, over the first storey: letters at even steps
    // along the facets, kept off the corners
    const bend: XY[] = [[91.98, -10.25], [95.44, -6.38], [98.19, -2.39], [100.41, 1.94], [101.86, 7.02]]
    const len = bend.slice(1).map((c, i) => along(bend[i], c).L)
    for (let i = 0; i < name.length; i++) {
      let u = 0.9 + i * 1.6, e = 0
      while (u > len[e]) u -= len[e++]
      const { P, N } = along(bend[e], bend[e + 1]), b = Math.min(len[e] - 0.75, Math.max(0.15, u - 0.3))
      for (const [u0, v0, u1, v1] of G[name[i]]) {
        const z = BASE + 6.46 - 0.4
        poly(gold, [P(b + u0 * 0.6, z + v0 * 0.85, 0.18), P(b + u1 * 0.6, z + v0 * 0.85, 0.18), P(b + u1 * 0.6, z + v1 * 0.85, 0.18), P(b + u0 * 0.6, z + v1 * 0.85, 0.18)], N)
      }
    }
  }

  for (const part of new Set([brick, win, green, roof, glass, gold, pale])) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return { brick, win, green, roof, glass, gold, pale }

  function box(topPart: Part, side: Part, r: XY[], z0: number, z1: number) {
    const rr = ccw(r)
    rr.forEach((a, i) => wall(side, a, rr[(i + 1) % rr.length], z0, z1))
    cap(topPart, rr, z1)
  }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts: { part: Part; material: MaterialSpec }[] = [
      { part: m.brick, material: finish('sprinkenhof-clinker', 0x6a5246, 0.9) },
      { part: m.win, material: { ...PALETTE.window, color: detail ? 0x66717a : 0xaeb2b0 } },
      { part: m.green, material: finish('sprinkenhof-copper', 0x93a39d) },
      // The detail model needs its six materials for the gilt and the frames,
      // so there the glass roof shares the dark grey of the tar roofs, the
      // doors and the clinker net. It carries the glass's name: both stay dark
      // at night.
      ...(detail
        ? [{ part: m.glass, material: { ...PALETTE.glass, color: 0x494b4e, roughness: 0.6 } }]
        : [{ part: m.roof, material: { ...PALETTE.roof, color: 0x4e4946 } }, { part: m.glass, material: { ...PALETTE.glass, color: 0x454e55, roughness: 0.6 } }]),
      { part: m.pale, material: { ...PALETTE.trim, color: 0xe0dccf } },
      { part: m.gold, material: finish('sprinkenhof-gilt', 0xc9a447, 0.4) },
    ].filter((p) => p.part.triangles > 0)
    const name = detail ? 'hamburg-sprinkenhof.detail' : 'hamburg-sprinkenhof'
    const glb = writeGlb('hamburg-sprinkenhof', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((s, p) => s + p.part.triangles, 0)} triangles, ${glb.length} bytes`, parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '))
  }
}
