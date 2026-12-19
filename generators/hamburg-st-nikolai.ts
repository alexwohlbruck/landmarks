/**
 * Mahnmal St. Nikolai, the former Hauptkirche St. Nikolai (George Gilbert
 * Scott, 1846-1874; bombed 1943, the ruin kept as a memorial): original
 * procedural geometry, CC0-1.0.
 * bun generators/hamburg-st-nikolai.ts
 * Writes models/hamburg-st-nikolai.glb (Low) and
 * models/hamburg-st-nikolai.detail.glb (High).
 *
 * Model frame: x along the old church's axis towards the east (the choir), y
 * to the north, z up, metres. Bearing 357.7, as the OSM outline runs. Origin
 * = the centroid of the ruin's outline (way/380562777), 9.991131 E,
 * 53.547511 N. Plan positions below are written in "survey" metres east and
 * north of 9.99068 E, 53.54748 N (the tower's OSM centre) and turned into
 * the model frame by S().
 *
 * Ground. The map's terrain (Mapterhorn) falls about 7 m from the tower
 * (west, about 10 m NN) to the choir (east, about 3.5 m NN), although the
 * real square is nearly level (LoD2 gives 5.8 m NN under the tower). Each
 * part here stands on the map's ground where it is (TERRAIN below, the
 * output of tools/terrain.ts grid at the anchor), measured from the lowest
 * ground under the footprint; every wall runs down to y = 0, so the walls
 * on the low side show a plain base. The tower rises its published 147.3 m
 * above the map's ground at the tower.
 *
 * What makes it St. Nikolai, and how each is drawn
 * 1. The 147.3 m neo-Gothic tower in dark, sooted sandstone: a square
 *    lower stage with stepped corner buttresses and the west portal under a
 *    gable, the upper square belfry with paired tall lancets under gables,
 *    the pierced gallery, the octagonal lantern with its lancets and gables,
 *    four big corner pinnacles, and the tall octagonal crocketed spire with
 *    a ring of pinnacles at its foot and a gilt cross.
 * 2. The tower's east face, open to the lost nave: the great pointed tower
 *    arch with the glass panorama lift (2005) and its steel shaft inside,
 *    the red brick gable scar of the nave roof above it.
 * 3. The roofless ruin: the two stair turrets and aisle-end walls beside
 *    the tower, the low wall stubs of the nave, and the choir: the south
 *    arcade of six empty pointed window arches with its solid bays, the
 *    polygonal apse wall and the north choir wall, in pale sandstone and
 *    yellow brick. The choir's south wall: a tall solid west bay, six empty
 *    window arches, a lower east bay with a red brick pier.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the tower parts way/110332499
 *   (square base), 313041226 and 313041227 (octagon, spire), the ruin's
 *   outline way/380562777, and the floor markings 380562775, 380563892.
 *   OSM's heights (40, 67, 147) were not followed except the total.
 * - LGV Hamburg orthophoto 2024 (DOP) and LoD2-DE heights, Freie und
 *   Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung 2.0
 *   (dl-de/by-2-0): the plan of the standing walls (their tops show pale in
 *   the orthophoto), wall heights from their shadows, the tower's ground
 *   (5.8 m NN). LoD2 measures the tower to 121.6 m only (its spire is cut).
 * - Published (https://de.wikipedia.org/wiki/Ehemalige_Hauptkirche_St._Nikolai_(Hamburg)):
 *   tower 147.3 m; viewing platform 76 m, reached by the glass lift inside
 *   the tower (2005); church 86 m long; yellow brick with sandstone.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hamburg 20260815 Elbphilharmonie Ausblick 19", NutzerAusBerlin, CC0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_Elbphilharmonie_Ausblick_19.jpg
 *   "Hamburg 20260815 St. Petri Aussicht 32", NutzerAusBerlin, CC0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_St._Petri_Aussicht_32.jpg
 *   "Tower of St. Nikolai, Hamburg", Yair-haklai, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Tower_of_St._Nikolai,_Hamburg.jpg
 *   "St. Nikolai (Hamburg-Altstadt).Turm.11858.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:St._Nikolai_(Hamburg-Altstadt).Turm.11858.ajb.jpg
 *   "Hamburg, St. Nikolai -- 2023 -- 6616", Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_St._Nikolai_--_2023_--_6616.jpg
 *   "Hamburg, Blick von der Elbphilharmonie zu den Tuermen von St. Nikolai und Rathaus", Dguendel, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Blick_von_der_Elbphilharmonie_zu_den_T%C3%BCrmen_von_St._Nikolai_und_Rathaus.jpg
 *   "Hamburg kosciol sw Mikolaja 1" and "5", Andrzej Otrebski, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_kosciol_sw_Mikolaja_1.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_kosciol_sw_Mikolaja_5.jpg
 *   "Hamburg Altstadt Ruine StNikolai w 8626 201802", Karlunun, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Altstadt_Ruine_StNikolai_w_8626_201802.jpg
 *   "Mahnmal St. Nikolai (Hamburg)", Raycer, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Mahnmal_St._Nikolai_(Hamburg).jpg
 *   "Hamburg - Mahnmal St. Nikolai (2)", Fred Romero, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Mahnmal_St._Nikolai_(2).jpg
 *   "Hamburg St Nikolai Chor", Uwe Rohwedder, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_St_Nikolai_Chor.jpg
 *   "Ruine St. Nikolai in Hamburg-Altstadt Fahrstuhlschacht", Pauli-Pirat, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Ruine_St._Nikolai_in_Hamburg-Altstadt_Fahrstuhlschacht.jpg
 *   "2013-06-08 Projekt Heissluftballon DSCF0792", Martina Nolte, CC BY-SA 3.0 de (aerial, tower in scaffolding)
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Fluftballon_DSCF0792.jpg
 *
 * Measured / published / estimated
 * - Tower stage heights measured on "Elbphilharmonie Ausblick 19" (a long
 *   telephoto from the south-west, so heights scale evenly), scaled to the
 *   published 147.3 m with the width of the square base (17.4 m, OSM) seen
 *   30 degrees off its face: lower stage to 42 m, upper square stage to
 *   73 m, gallery to 75.5 m (the published 76 m platform), octagon to 96 m,
 *   spire foot 96 m, tip 145.3 m, cross to 147.3 m. Checked against
 *   "Tower of St. Nikolai" (stage ratios) to within a few metres.
 * - Widths: base 17.4 m (OSM), upper stage 15.2 m, octagon 11.6 m across
 *   flats (OSM 11.6-12.3 m), spire foot 10 m (OSM 10.5 m): estimated from
 *   the photos.
 * - Ruin plan from OSM and the orthophoto; heights estimated from photos
 *   (people for scale) and orthophoto shadows: choir arcade 14 m with its
 *   tall west bay 15 m, apse wall 4.5 m, north choir wall 4.5 m with 6 m
 *   buttresses, aisle-end walls 12-14 m, stair turrets 22.5 m, nave wall
 *   stubs 1.2 m. The tower's axis sits 1.2 m west of OSM's tower centre,
 *   between OSM's octagon and the gilt cross seen in the orthophoto.
 * - Invented or unseen: the north choir wall's face (no photo shows it), the
 *   inside faces of the aisle-end walls, the exact tracery. Pinnacles and
 *   crockets are simple spikes.
 * - Colours sampled from the 2018-2026 daylight photos: dark brown-grey
 *   sooted sandstone for the tower, pale yellow sandstone for the choir
 *   ruin, the red brick of the repairs.
 * - Night: the tower and the choir walls are floodlit; openings stay dark.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

type XY = [number, number]
const TH = (2.3 * Math.PI) / 180
const AX = 29.853, AY = 3.481 // the anchor in survey metres
/** Survey metres (east, north of the tower's OSM centre) to the model frame. */
const S = (x: number, y: number): XY => {
  const dx = x - AX, dy = y - AY
  return [dx * Math.cos(TH) + dy * Math.sin(TH), -dx * Math.sin(TH) + dy * Math.cos(TH)]
}

// The map's terrain, metres above 2.56 m NN; rows z = -50..50 (south +),
// columns x = -50..50, step 5, in the model frame.
const TERRAIN = [
  [9.9, 10.0, 10.3, 10.7, 11.1, 11.5, 11.9, 12.2, 12.4, 12.5, 12.4, 12.1, 11.6, 11.0, 10.2, 9.4, 8.5, 7.6, 6.8, 6.0, 5.4],
  [9.2, 9.3, 9.5, 9.9, 10.3, 10.7, 11.1, 11.4, 11.6, 11.6, 11.6, 11.3, 10.9, 10.3, 9.6, 8.8, 8.0, 7.2, 6.4, 5.7, 5.2],
  [8.6, 8.7, 8.9, 9.2, 9.5, 9.9, 10.2, 10.5, 10.7, 10.7, 10.7, 10.5, 10.1, 9.5, 8.9, 8.1, 7.3, 6.6, 5.9, 5.4, 4.9],
  [8.2, 8.3, 8.4, 8.6, 8.9, 9.2, 9.4, 9.7, 9.8, 9.8, 9.8, 9.6, 9.2, 8.7, 8.0, 7.3, 6.6, 6.0, 5.4, 4.9, 4.6],
  [8.0, 8.0, 8.1, 8.2, 8.4, 8.5, 8.7, 8.9, 9.0, 9.0, 8.9, 8.7, 8.3, 7.8, 7.2, 6.5, 5.9, 5.3, 4.8, 4.4, 4.1],
  [7.9, 7.9, 7.9, 8.0, 8.0, 8.1, 8.1, 8.2, 8.2, 8.2, 8.0, 7.8, 7.4, 6.9, 6.3, 5.7, 5.1, 4.6, 4.1, 3.9, 3.7],
  [8.0, 8.0, 7.9, 7.9, 7.8, 7.8, 7.7, 7.6, 7.5, 7.4, 7.2, 6.9, 6.5, 6.0, 5.4, 4.8, 4.3, 3.8, 3.5, 3.3, 3.2],
  [8.2, 8.1, 8.0, 7.9, 7.7, 7.5, 7.3, 7.1, 6.9, 6.7, 6.4, 6.1, 5.7, 5.1, 4.6, 4.0, 3.5, 3.1, 2.8, 2.7, 2.7],
  [8.4, 8.3, 8.2, 7.9, 7.6, 7.3, 7.0, 6.7, 6.4, 6.1, 5.8, 5.4, 4.9, 4.3, 3.8, 3.2, 2.7, 2.4, 2.2, 2.2, 2.2],
  [8.6, 8.4, 8.2, 7.9, 7.5, 7.1, 6.7, 6.3, 5.9, 5.5, 5.1, 4.7, 4.2, 3.6, 3.1, 2.5, 2.1, 1.8, 1.6, 1.7, 1.7],
  [8.6, 8.4, 8.2, 7.8, 7.3, 6.8, 6.3, 5.9, 5.5, 5.1, 4.6, 4.1, 3.6, 3.0, 2.4, 2.0, 1.5, 1.3, 1.1, 1.2, 1.3],
  [8.5, 8.3, 8.0, 7.6, 7.1, 6.6, 6.0, 5.5, 5.1, 4.6, 4.2, 3.6, 3.1, 2.5, 2.0, 1.5, 1.1, 0.8, 0.8, 0.8, 0.9],
  [8.2, 8.0, 7.6, 7.2, 6.7, 6.2, 5.7, 5.2, 4.7, 4.3, 3.8, 3.3, 2.8, 2.2, 1.7, 1.2, 0.8, 0.6, 0.5, 0.5, 0.6],
  [7.8, 7.5, 7.2, 6.7, 6.3, 5.8, 5.3, 4.9, 4.4, 3.9, 3.5, 3.0, 2.5, 2.0, 1.5, 1.0, 0.6, 0.4, 0.2, 0.3, 0.3],
  [7.3, 7.0, 6.6, 6.2, 5.7, 5.3, 4.8, 4.4, 4.1, 3.6, 3.2, 2.8, 2.3, 1.8, 1.4, 0.9, 0.5, 0.3, 0.2, 0.1, 0.2],
  [6.7, 6.3, 5.9, 5.5, 5.2, 4.8, 4.4, 4.1, 3.7, 3.3, 3.0, 2.6, 2.2, 1.7, 1.3, 0.9, 0.5, 0.3, 0.1, 0.1, 0.0],
  [6.0, 5.5, 5.2, 4.8, 4.5, 4.1, 3.9, 3.6, 3.3, 3.0, 2.7, 2.4, 2.1, 1.7, 1.3, 0.9, 0.6, 0.3, 0.2, 0.1, 0.0],
  [5.2, 4.8, 4.3, 4.0, 3.7, 3.5, 3.2, 3.1, 2.9, 2.7, 2.5, 2.2, 1.9, 1.6, 1.3, 1.0, 0.7, 0.5, 0.3, 0.1, 0.0],
  [4.5, 4.0, 3.6, 3.2, 2.9, 2.8, 2.6, 2.5, 2.4, 2.3, 2.2, 2.0, 1.8, 1.6, 1.4, 1.1, 0.9, 0.6, 0.4, 0.3, 0.2],
  [3.7, 3.2, 2.8, 2.4, 2.2, 2.0, 1.9, 1.9, 1.9, 1.9, 1.9, 1.8, 1.7, 1.6, 1.4, 1.2, 1.0, 0.8, 0.7, 0.5, 0.4],
  [3.0, 2.5, 2.0, 1.7, 1.5, 1.4, 1.4, 1.4, 1.4, 1.5, 1.6, 1.6, 1.6, 1.6, 1.5, 1.4, 1.2, 1.1, 0.9, 0.8, 0.6],
]
function ground(x: number, y: number) {
  const fx = Math.min(19.999, Math.max(0, (x + 50) / 5)), fz = Math.min(19.999, Math.max(0, (-y + 50) / 5))
  const i = Math.floor(fz), j = Math.floor(fx), u = fz - i, v = fx - j
  const a = TERRAIN[i][j], b = TERRAIN[i][j + 1], c = TERRAIN[i + 1][j], d = TERRAIN[i + 1][j + 1]
  return (a * (1 - v) + b * v) * (1 - u) + (c * (1 - v) + d * v) * u
}
// The ruin's outline (OSM way/380562777) in survey metres: the lowest ground under it is y = 0.
const RUIN: XY[] = [[-8.8, 13.4], [-5.4, 13.5], [-5.3, 9.2], [-3.1, 9.3], [-3.2, 11.6], [-0.7, 11.6], [-0.7, 9.4], [1.5, 9.5], [1.4, 13.3], [3.7, 13.3], [3.6, 16.9], [5.1, 17.0], [5.1, 18.4], [4.4, 18.4], [4.4, 20.3], [5.5, 20.4], [5.5, 21.7], [4.2, 21.7], [4.2, 23.4], [5.1, 23.4], [5.1, 24.6], [6.6, 24.6], [6.7, 23.4], [8.3, 23.5], [10.6, 23.5], [10.5, 24.5], [12.2, 24.5], [12.2, 23.7], [13.1, 23.7], [13.1, 22.3], [12.3, 22.3], [12.3, 20.3], [13.3, 20.3], [13.4, 19.2], [12.7, 19.1], [12.8, 16.8], [16.6, 16.9], [16.5, 19.2], [18.2, 19.2], [18.3, 17.0], [22.7, 17.2], [22.6, 19.6], [24.2, 19.7], [24.3, 17.3], [28.7, 17.5], [28.5, 19.9], [30.3, 20.0], [30.4, 17.5], [36.8, 17.8], [53.3, 18.4], [53.2, 20.1], [54.7, 20.3], [54.8, 18.5], [56.3, 18.6], [56.3, 19.6], [57.6, 19.7], [57.6, 18.6], [58.9, 18.7], [58.8, 20.8], [60.2, 20.8], [60.3, 19.0], [60.8, 18.8], [60.7, 18.2], [62.1, 17.5], [62.6, 17.8], [63.0, 17.6], [64.4, 18.6], [65.1, 17.7], [63.5, 16.7], [63.3, 16.0], [63.0, 15.4], [62.7, 15.0], [62.9, 14.6], [63.6, 14.6], [64.9, 14.1], [64.9, 12.9], [67.5, 12.2], [69.0, 14.2], [70.4, 13.3], [68.9, 11.3], [70.7, 9.2], [72.9, 10.2], [73.5, 8.5], [73.0, 8.3], [71.2, 7.6], [71.4, 5.0], [73.3, 4.4], [73.8, 4.3], [73.4, 2.9], [70.9, 3.4], [69.3, 1.1], [70.9, -0.7], [69.9, -1.4], [68.2, 0.2], [67.0, -0.6], [67.1, -2.6], [65.9, -2.6], [65.9, -4.9], [67.4, -5.8], [66.8, -6.9], [65.3, -6.1], [62.9, -7.9], [62.9, -9.4], [61.8, -9.5], [61.8, -8.2], [57.4, -8.4], [57.5, -9.5], [56.4, -9.5], [56.4, -8.5], [51.9, -8.6], [52.2, -13.6], [50.5, -13.7], [48.4, -12.7], [46.7, -12.9], [45.7, -12.9], [43.8, -13.1], [41.8, -13.2], [38.1, -13.4], [38.2, -14.3], [37.4, -14.4], [32.3, -14.7], [32.1, -11.5], [26.1, -11.9], [26.1, -12.5], [24.1, -12.6], [23.9, -10.0], [19.7, -10.2], [19.8, -12.2], [17.9, -12.3], [17.7, -8.8], [14.0, -9.0], [14.2, -11.7], [12.3, -11.8], [12.2, -9.2], [9.2, -9.3], [9.2, -10.2], [7.1, -10.3], [7.3, -13.0], [5.4, -13.1], [3.7, -13.1], [3.7, -12.3], [2.1, -12.3], [2.1, -9.6], [-4.2, -9.7], [-4.2, -8.5], [-3.5, -8.5], [-3.5, -8.1], [-6.1, -8.2], [-6.1, -9.0], [-8.2, -9.1], [-8.3, -6.2], [-8.3, -5.2], [-8.8, -5.2], [-8.9, -4.7], [-13.0, -4.8], [-13.1, -1.7], [-11.3, -1.6], [-11.4, 1.8], [-11.5, 5.4], [-13.5, 5.3], [-13.6, 8.3], [-9.3, 8.4], [-9.3, 8.9], [-8.7, 8.9]]
const GMIN = Math.min(...RUIN.map(([x, y]) => ground(...S(x, y))))
/** The model height of the map's ground at a survey point. */
const G = (x: number, y: number) => ground(...S(x, y)) - GMIN

const TC = S(-1.2, 2.0) // the tower's axis: between OSM's octagon centre and the cross in the DOP
const GT = G(-1.2, 2.0)  // its ground in model height

function build(detail: boolean) {
  const stone = new Part()  // the tower's dark sandstone
  const pale = new Part()   // the ruin's pale sandstone and yellow brick
  const brick = new Part()  // red brick repairs and the nave's gable scar
  const win = new Part()    // the tower's lancets and doors
  const glass = new Part()  // the panorama lift's glass shaft
  const gold = new Part()   // the cross
  const seg = detail ? 16 : 12

  /** A planar polygon fanned from its first point, each triangle wound to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    for (let i = 1; i < q.length - 1; i++) {
      const a = q[0], b = q[i], c = q[i + 1]
      const n: V3 = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
      if (Math.hypot(...n) < 1e-6) continue
      if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) part.tri(a, c, b)
      else part.tri(a, b, c)
    }
  }
  /** A prism over a convex counter-clockwise ring, absolute heights. */
  function prism(part: Part, ring: XY[], z0: number, z1: number, top: Part | null = part, bottom = false) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
    })
    if (top) poly(top, ring.map(([x, y]): V3 => [x, y, z1]), [0, 0, 1])
    if (bottom) poly(part, ring.map(([x, y]): V3 => [x, y, z0]), [0, 0, -1])
  }
  const rect = (cx: number, cy: number, hx: number, hy: number): XY[] => [[cx - hx, cy - hy], [cx + hx, cy - hy], [cx + hx, cy + hy], [cx - hx, cy + hy]]
  const ngon = (cx: number, cy: number, r: number, n: number, phase = 0): XY[] =>
    Array.from({ length: n }, (_, i) => [cx + r * Math.cos(phase + 2 * Math.PI * i / n), cy + r * Math.sin(phase + 2 * Math.PI * i / n)] as XY)
  /** An octagon with flats facing the axes, `h` = half across flats. */
  const oct = (cx: number, cy: number, h: number) => ngon(cx, cy, h / Math.cos(Math.PI / 8), 8, Math.PI / 8)
  /** A tapering solid over rings of [radius-like ring maker, z], closed on top. */
  function stack(part: Part, rings: XY[][], zs: number[], top = true) {
    part.loft(rings.map((r, k) => r.map(([x, y]): V3 => [x, y, zs[k]])))
    const last = rings[rings.length - 1]
    if (top) poly(part, last.map(([x, y]): V3 => [x, y, zs[zs.length - 1]]), [0, 0, 1])
  }
  /** A pinnacle: a square shaft, then a pyramid. */
  function pinnacle(part: Part, x: number, y: number, z0: number, h: number, r: number) {
    const sq = (s: number) => rect(x, y, s, s)
    stack(part, [sq(r), sq(r), sq(r * 1.15), sq(0.02)], [z0, z0 + h * 0.45, z0 + h * 0.5, z0 + h], false)
  }

  /**
   * A wall's frame: s along it from `a` (left seen from outside), d out of
   * it, absolute z.
   */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], out: XY = [t[1], -t[0]]
    const P = (s: number, z: number, d = 0): V3 => [a[0] + t[0] * s + out[0] * d, a[1] + t[1] * s + out[1] * d, z]
    const N: V3 = [out[0], out[1], 0]
    /** A pointed (equilateral-ish) arch outline from the left springing to the right, as points. */
    const pointed = (s: number, w: number, spring: number, d: number, n: number, k = 1): V3[] => {
      // Two arcs of radius k*w centred on the opposite springing points.
      const R = k * w, pts: V3[] = []
      const cxL = s + w / 2 - R, cxR = s - w / 2 + R
      const apexH = Math.sqrt(R * R - (R - w / 2) ** 2)
      for (let i = 0; i <= n; i++) {
        const x = s - w / 2 + (w / 2) * i / n
        pts.push(P(x, spring + Math.sqrt(Math.max(0, R * R - (x - cxR) ** 2)), d))
      }
      for (let i = n - 1; i >= 0; i--) {
        const x = s + w / 2 - (w / 2) * i / n
        pts.push(P(x, spring + Math.sqrt(Math.max(0, R * R - (x - cxL) ** 2)), d))
      }
      void apexH
      return pts
    }
    /** A flat lancet panel: jambs to `spring`, pointed head. */
    const lancet = (part: Part, s: number, w: number, z0: number, spring: number, d = 0.06, n = detail ? 5 : 3) =>
      poly(part, [P(s - w / 2, z0, d), P(s + w / 2, z0, d), ...pointed(s, w, spring, d, n).reverse()], N)
    const box = (part: Part, s: number, w: number, z0: number, z1: number, d: number, d0 = 0, top: Part | null = part) => {
      const [p, q] = [s - w / 2, s + w / 2]
      poly(part, [P(p, z0, d), P(q, z0, d), P(q, z1, d), P(p, z1, d)], N)
      poly(part, [P(p, z0, d0), P(p, z0, d), P(p, z1, d), P(p, z1, d0)], [-t[0], -t[1], 0])
      poly(part, [P(q, z0, d0), P(q, z0, d), P(q, z1, d), P(q, z1, d0)], [t[0], t[1], 0])
      if (top) poly(top, [P(p, z1, d0), P(q, z1, d0), P(q, z1, d), P(p, z1, d)], [0, 0, 1])
    }
    /** A gable (wimperg) as a thin triangle standing proud of the wall. */
    const gable = (part: Part, s: number, w: number, z0: number, z1: number, d: number, depth = 0.4) => {
      poly(part, [P(s - w / 2, z0, d), P(s + w / 2, z0, d), P(s, z1, d)], N)
      const l = Math.hypot(w / 2, z1 - z0)
      for (const sg of [-1, 1]) {
        const n: V3 = [t[0] * sg * (z1 - z0) / l, t[1] * sg * (z1 - z0) / l, (w / 2) / l]
        poly(part, [P(s + sg * w / 2, z0, d - depth), P(s + sg * w / 2, z0, d), P(s, z1, d), P(s, z1, d - depth)], n)
      }
    }
    /**
     * A wall from `a` to `b`, `thick` deep behind the face line, from z0 to
     * z1, with open pointed arches cut through it (see-through).
     */
    const holedWall = (part: Part, z0: number, z1: number, thick: number, holes: { s: number; w: number; sill: number; spring: number }[], top = true) => {
      const hs = [...holes].sort((p, q) => p.s - q.s)
      let s0 = 0
      const solid = (p: number, q: number, za: number, zb: number) => {
        if (q - p > 0.01 && zb - za > 0.01) {
          box(part, (p + q) / 2, q - p, za, zb, 0, -thick, top ? part : null)
          poly(part, [P(p, za, -thick), P(q, za, -thick), P(q, zb, -thick), P(p, zb, -thick)], [-N[0], -N[1], 0]) // the wall's back face
        }
      }
      for (const h of hs) {
        solid(s0, h.s - h.w / 2, z0, z1)
        solid(h.s - h.w / 2, h.s + h.w / 2, z0, h.sill) // under the opening
        const n = detail ? 6 : 3
        for (const d of [0, -thick]) {
          const arc = pointed(h.s, h.w, h.spring, d, n)
          const mid = n
          const left = [P(h.s - h.w / 2, z1, d), ...arc.slice(0, mid + 1), P(h.s, z1, d)]
          const right = [P(h.s, z1, d), ...arc.slice(mid), P(h.s + h.w / 2, z1, d)]
          const nn: V3 = d === 0 ? N : [-N[0], -N[1], 0]
          poly(part, left, nn)
          poly(part, right, nn)
          // Jambs.
          if (d === 0) for (const sg of [-1, 1]) poly(part, [P(h.s + sg * h.w / 2, h.sill, 0), P(h.s + sg * h.w / 2, h.spring, 0), P(h.s + sg * h.w / 2, h.spring, -thick), P(h.s + sg * h.w / 2, h.sill, -thick)], [-t[0] * sg, -t[1] * sg, 0])
        }
        // Sill top and the soffit of the arch.
        poly(part, [P(h.s - h.w / 2, h.sill, 0), P(h.s + h.w / 2, h.sill, 0), P(h.s + h.w / 2, h.sill, -thick), P(h.s - h.w / 2, h.sill, -thick)], [0, 0, 1])
        const f = pointed(h.s, h.w, h.spring, 0, detail ? 6 : 3), bk = pointed(h.s, h.w, h.spring, -thick, detail ? 6 : 3)
        for (let i = 0; i < f.length - 1; i++) {
          const m: V3 = [(f[i][0] + f[i + 1][0]) / 2, (f[i][1] + f[i + 1][1]) / 2, (f[i][2] + f[i + 1][2]) / 2]
          const c = P(h.s, h.spring, -thick / 2)
          poly(part, [f[i], f[i + 1], bk[i + 1], bk[i]], [c[0] - m[0], c[1] - m[1], c[2] - m[2]])
        }
        // Over the top of the wall above the opening.
        if (top) poly(part, [P(h.s - h.w / 2, z1, 0), P(h.s + h.w / 2, z1, 0), P(h.s + h.w / 2, z1, -thick), P(h.s - h.w / 2, z1, -thick)], [0, 0, 1])
        s0 = h.s + h.w / 2
      }
      solid(s0, L, z0, z1)
    }
    return { L, t, out, P, N, lancet, box, gable, holedWall, pointed }
  }

  // ===== The tower ==========================================================
  const [tx, ty] = TC
  const z = (h: number) => GT + h // tower heights above its ground
  const B0 = 7.7, B1 = 7.2 // half widths: lower stage, upper stage
  prism(stone, rect(tx, ty, B0 + 0.25, B0 + 0.25), 0, z(1.5))
  {
    // The lower stage's walls; the east one is drawn round its arch below.
    const r = rect(tx, ty, B0, B0)
    r.forEach((p, k) => {
      if (k === 1) return
      const q = r[(k + 1) % 4]
      poly(stone, [[p[0], p[1], z(1.5)], [q[0], q[1], z(1.5)], [q[0], q[1], z(42)], [p[0], p[1], z(42)]], [q[1] - p[1], p[0] - q[0], 0])
    })
  }
  prism(stone, rect(tx, ty, B0 + 0.2, B0 + 0.2), z(41.2), z(42.4), stone)
  prism(stone, rect(tx, ty, B1, B1), z(42.4), z(73), null)
  // Corner buttresses: two per corner, stepping back as they rise.
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    for (const [z0, z1, p] of [[0, 16, 2.0], [16, 30, 1.5], [30, 42.4, 1.0]] as const) {
      const cx = tx + sx * (B0 - 1.0), cy = ty + sy * (B0 - 1.0)
      prism(stone, rect(cx + sx * p / 2, cy, 1.0 + p / 2, 1.0), z(z0), z(z1))
      prism(stone, rect(cx, cy + sy * p / 2, 1.0, 1.0 + p / 2), z(z0), z(z1))
    }
    // Upper corner turrets carrying the big pinnacles.
    const cx = tx + sx * (B1 - 0.6), cy = ty + sy * (B1 - 0.6)
    prism(stone, oct(cx, cy, 1.2), z(42.4), z(84), stone)
    pinnacle(stone, cx, cy, z(84), 17, 0.8)
    if (detail) for (const [ox, oy] of [[1, 0], [0, 1]]) pinnacle(stone, cx + sx * ox * 1.5, cy + sy * oy * 1.5, z(70), 8, 0.35)
  }
  // The gallery and its pierced parapet at the 76 m platform.
  prism(stone, rect(tx, ty, B1 + 0.5, B1 + 0.5), z(73), z(74.2), stone, true)
  {
    const o = rect(tx, ty, B1 + 0.45, B1 + 0.45), i = rect(tx, ty, B1 + 0.15, B1 + 0.15)
    prism(stone, o, z(74.2), z(75.6), null)
    prism(stone, [...i].reverse(), z(74.2), z(75.6), null)
    o.forEach((p, k) => {
      const q = o[(k + 1) % 4], pi = i[k], qi = i[(k + 1) % 4]
      poly(stone, [[p[0], p[1], z(75.6)], [q[0], q[1], z(75.6)], [qi[0], qi[1], z(75.6)], [pi[0], pi[1], z(75.6)]], [0, 0, 1])
    })
  }
  // The octagon.
  const OH = 5.8
  prism(stone, oct(tx, ty, OH), z(73), z(96), stone)
  prism(stone, oct(tx, ty, OH + 0.35), z(95), z(96.2), stone, true)
  // The spire, with crockets on its edges in the detail model.
  const SH = 4.2, TIP = 145.3
  stack(stone, [oct(tx, ty, SH + 0.6), oct(tx, ty, SH), oct(tx, ty, SH * 0.5), oct(tx, ty, 0.22)], [z(96.2), z(101), z(121), z(TIP)])
  const ringR = (h: number) => (h < 101 ? SH + 0.6 : h < 121 ? SH * (1 - 0.5 * (h - 101) / 20) : SH * 0.5 * (1 - (h - 121) / (TIP - 121) * 0.95)) / Math.cos(Math.PI / 8)
  for (let k = 0; k < 8; k++) {
    const u = Math.PI / 8 + 2 * Math.PI * k / 8
    // Pinnacles round the spire's foot, on the octagon's corners.
    const r = (OH + 0.1) / Math.cos(Math.PI / 8)
    pinnacle(stone, tx + r * Math.cos(u), ty + r * Math.sin(u), z(96.2), 8.5, 0.4)
    if (detail) for (let h = 100; h < TIP - 3; h += 2.6) {
      const rr = ringR(h) + 0.12
      const x = tx + rr * Math.cos(u), y = ty + rr * Math.sin(u)
      stack(stone, [rect(x, y, 0.22, 0.22), rect(x, y, 0.02, 0.02)], [z(h), z(h + 0.9)], false)
    }
  }
  // Lucarnes (small gabled openings) on the spire's faces.
  for (let k = 0; k < 8; k++) {
    const u = 2 * Math.PI * k / 8, c = Math.cos(u), s = Math.sin(u)
    const levels = detail ? [101, 113, 126] : [101]
    for (const h of levels) {
      const rr = ringR(h) * Math.cos(Math.PI / 8)
      const a: XY = [tx + rr * c + s * 1, ty + rr * s - c * 1], b: XY = [tx + rr * c - s * 1, ty + rr * s + c * 1]
      const f = face(a, b)
      const w = h < 105 ? 1.6 : 0.7, hh = h < 105 ? 1 : 0.6
      f.lancet(win, f.L / 2, w, z(h), z(h + 2.6 * hh), 0.19)
      f.gable(stone, f.L / 2, w + 0.4, z(h + 2.2 * hh), z(h + 5 * hh), 0.25, 0.35)
    }
  }
  turned(gold, tx, ty, [[0.12, z(TIP)], [0.1, z(147.3)]], 4)
  {
    const f = face([tx - 0.8, ty], [tx + 0.8, ty])
    f.box(gold, 0.8, 1.6, z(146.1), z(146.35), 0.06, -0.06)
  }

  /** A solid of revolution as [radius, z] steps. */
  function turned(part: Part, cx: number, cy: number, steps: [number, number][], n = seg) {
    stack(part, steps.map(([r]) => ngon(cx, cy, Math.max(r, 0.01), n)), steps.map(([, zz]) => zz))
  }

  // Tower faces: west portal, belfry lancets, octagon lancets, east arch.
  const corners: XY[] = rect(tx, ty, B0, B0)
  const faces = [0, 1, 2, 3].map((k) => [corners[k], corners[(k + 1) % 4]] as [XY, XY]) // south, east, north, west
  faces.forEach(([a, b], k) => {
    const f = face(a, b), c = f.L / 2
    // Upper square stage: two tall lancets under gables.
    const fu = face(S0(a, B1 / B0), S0(b, B1 / B0)), cu = fu.L / 2
    for (const sg of [-1, 1]) {
      fu.lancet(win, cu + sg * 2.6, 2.6, z(52), z(64.5), 0.06)
      fu.gable(stone, cu + sg * 2.6, 3.8, z(66), z(72.2), 0.5, 0.9)
      if (detail) {
        fu.box(stone, cu + sg * 2.6, 0.22, z(52), z(65.5), 0.12, 0, null) // mullion
        fu.box(stone, cu + sg * 2.6, 2.6, z(58), z(58.3), 0.12, 0, null)
      }
    }
    fu.box(stone, cu, 0.9, z(44), z(70), 0.5) // the central buttress between the lancets
    if (detail) for (let i = 0; i < 6; i++) fu.lancet(stone, cu - 5 + i * 2, 1.4, z(44), z(48.5), 0.15) // blind arcade
    // Octagon lancets, one per face, under gables.
    {
      const r = OH, u = [-Math.PI / 2, 0, Math.PI / 2, Math.PI][k]
      for (const du of [0, Math.PI / 4]) {
        const uu = u + du, cc = Math.cos(uu), ss = Math.sin(uu), hw = OH * Math.tan(Math.PI / 8)
        const fo = face([tx + r * cc + ss * hw, ty + r * ss - cc * hw], [tx + r * cc - ss * hw, ty + r * ss + cc * hw])
        fo.lancet(win, fo.L / 2, 2.0, z(79), z(90.5), 0.06)
        fo.gable(stone, fo.L / 2, 3.6, z(92), z(99), 0.35, 0.7)
        if (detail) fo.box(stone, fo.L / 2, 0.2, z(79), z(91.5), 0.12, 0, null)
      }
    }
    if (k === 3) {
      // West portal under its gable, the light brick patch above.
      f.box(stone, c, 9.0, 0, z(11), 1.6)
      f.gable(stone, c, 9.0, z(11), z(19), 1.6, 1.6)
      f.lancet(win, c, 4.2, z(1.5), z(7.5), 1.66)
      f.box(pale, c, 11.0, z(42.4), z(46.5), 0.06, -0.2, null)
      f.lancet(win, c - 3, 1.6, z(24), z(32), 0.06)
      f.lancet(win, c + 3, 1.6, z(24), z(32), 0.06)
      if (detail) for (const sg of [-1, 1]) pinnacle(stone, ...(f.P(c + sg * 4.6, 0, 1.0).slice(0, 2) as XY), z(11), 9, 0.4)
    } else if (k === 1) {
      // The east face: the great tower arch to the lost nave, the lift in it,
      // and the red brick of the nave's gable scar round its head.
      const AW = 9.4, SILL = 12, SPR = 27 // opening width, its floor, its springing
      const n = detail ? 7 : 4
      {
        const o = f.pointed(c, AW + 2.2, z(SPR), 0.06, n), m = Math.floor(o.length / 2), E = B0 - 0.6
        const q = AW / 2 + 1.1
        poly(brick, [f.P(c, z(42), 0.06), f.P(c - q, z(42), 0.06), ...o.slice(0, m + 1)], f.N)
        poly(brick, [f.P(c, z(42), 0.06), ...o.slice(m), f.P(c + q, z(42), 0.06)], f.N)
        for (const sg of [-1, 1]) f.box(brick, c + sg * (q + E) / 2, E - q, z(SILL), z(42), 0.06, 0, null)
      }
      for (let i = 0; i < 4; i++) f.lancet(win, c - 4.5 + i * 3, 1.9, z(1.5), z(7.5), 0.06)
      f.box(stone, c, 2 * B0 - 1, z(10.6), z(12), 0.4, 0) // the gallery under the arch
      const back = -3.5
      {
        // The east wall itself, round the arch.
        const ar = f.pointed(c, AW, z(SPR), 0, n), m = Math.floor(ar.length / 2)
        poly(stone, [f.P(0, z(1.5)), f.P(f.L, z(1.5)), f.P(f.L, z(SILL)), f.P(0, z(SILL))], f.N)
        poly(stone, [f.P(0, z(SILL)), f.P(c - AW / 2, z(SILL)), f.P(c - AW / 2, z(42)), f.P(0, z(42))], f.N)
        poly(stone, [f.P(c + AW / 2, z(SILL)), f.P(f.L, z(SILL)), f.P(f.L, z(42)), f.P(c + AW / 2, z(42))], f.N)
        poly(stone, [f.P(c, z(42)), f.P(c - AW / 2, z(42)), ...ar.slice(0, m + 1)], f.N)
        poly(stone, [f.P(c, z(42)), ...ar.slice(m), f.P(c + AW / 2, z(42))], f.N)
      }
      const shift = (q: V3, d: number): V3 => { const o = f.P(0, 0, d), o0 = f.P(0, 0, 0); return [q[0] + o[0] - o0[0], q[1] + o[1] - o0[1], q[2]] }
      poly(win, [f.P(c - AW / 2, z(SILL), back), f.P(c + AW / 2, z(SILL), back), ...f.pointed(c, AW, z(SPR), back, n).reverse()], f.N)
      for (const sg of [-1, 1]) poly(stone, [f.P(c + sg * AW / 2, z(SILL), 0), f.P(c + sg * AW / 2, z(SPR), 0), f.P(c + sg * AW / 2, z(SPR), back), f.P(c + sg * AW / 2, z(SILL), back)], [-f.t[0] * sg, -f.t[1] * sg, 0])
      poly(stone, [f.P(c - AW / 2, z(SILL), 0), f.P(c + AW / 2, z(SILL), 0), f.P(c + AW / 2, z(SILL), back), f.P(c - AW / 2, z(SILL), back)], [0, 0, 1])
      const arc = f.pointed(c, AW, z(SPR), 0, n), cc = f.P(c, z(SPR), 0)
      for (let i = 0; i < arc.length - 1; i++) poly(stone, [arc[i], arc[i + 1], shift(arc[i + 1], back), shift(arc[i], back)], [cc[0] - arc[i][0], cc[1] - arc[i][1], cc[2] - arc[i][2]])
      // The archivolt, proud of the brick.
      const outer = f.pointed(c, AW + 2.2, z(SPR), 0.3, n), inner = f.pointed(c, AW, z(SPR), 0.3, n)
      for (let i = 0; i < outer.length - 1; i++) poly(stone, [outer[i], outer[i + 1], inner[i + 1], inner[i]], f.N)
      for (const sg of [-1, 1]) f.box(stone, c + sg * (AW / 2 + 0.55), 1.1, z(SILL), z(SPR), 0.3, 0, null)
      // The glass lift shaft standing in the arch.
      const lc = f.P(c, 0, back + 1.5)
      prism(glass, rect(lc[0], lc[1], 1.25, 1.25), z(SILL), z(SPR + 7.5))
      if (detail) for (const [ox, oy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) prism(stone, rect(lc[0] + ox * 1.25, lc[1] + oy * 1.25, 0.1, 0.1), z(SILL), z(SPR + 6), null)
    } else {
      // The plain sides: two tall blind lancets in the lower stage.
      for (const sg of [-1, 1]) f.lancet(win, c + sg * 3, 1.6, z(26), z(34), 0.06)
    }
  })
  /** A corner moved toward the tower's axis by `k`. */
  function S0(p: XY, k: number): XY { return [tx + (p[0] - tx) * k, ty + (p[1] - ty) * k] }

  // ===== The ruin =============================================================
  /** A free-standing ruin wall between survey points, on the map's ground. */
  function ruinWall(part: Part, a: [number, number], b: [number, number], h: number, thick: number, holes: { s: number; w: number; sill: number; spring: number }[] = []) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (!holes.length && L > 6) {
      // A long plain wall on sloping ground: in pieces, each on its own ground.
      const k = Math.ceil(L / 5), at = (i: number): [number, number] => [a[0] + (b[0] - a[0]) * i / k, a[1] + (b[1] - a[1]) * i / k]
      let g = Infinity
      for (let i = 0; i < k; i++) g = Math.min(g, ruinWall(part, at(i), at(i + 1), h, thick))
      return g
    }
    const A = S(...a), Bp = S(...b), g = Math.min(G(...a), G(...b))
    face(A, Bp).holedWall(part, 0, g + h, thick, holes.map((o) => ({ ...o, sill: g + o.sill, spring: g + o.spring })))
    return g
  }
  // Stair turrets beside the tower's east face.
  for (const sy of [1, -1]) {
    const c = S(10.6, 1.5 + sy * 10.2), g = G(10.6, 1.5 + sy * 10.2)
    prism(stone, rect(c[0], c[1], 1.8, 1.8), 0, g + 22.5)
    for (const [ox, oy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) pinnacle(stone, c[0] + ox * 1.3, c[1] + oy * 1.3, g + 22.5, detail ? 5 : 4.5, 0.4)
  }
  // The red brick of the repairs: the turrets' lower storeys and the
  // aisle-end walls' lower parts (photoE, Karlunun; Otrebski 1).
  {
    const bp = (x0: number, x1: number, y0: number, y1: number, h: number) => {
      const ring = [S(x0, y0), S(x1, y0), S(x1, y1), S(x0, y1)]
      const g = Math.min(G(x0, y0), G(x1, y0), G(x1, y1), G(x0, y1))
      prism(brick, ring, 0, g + h)
    }
    bp(12.5, 13.7, 13.2, 16.6, 8.0)
    bp(12.5, 13.7, -13.1, -8.7, 8.5)
    for (const sy of [1, -1]) {
      const y = 1.5 + sy * 10.2
      bp(10.6 - 1.88, 10.6 + 1.88, y - 1.88, y + 1.88, 9.5)
    }
  }
  // The aisle-end walls north and south of the tower (dark, like the tower).
  ruinWall(stone, [12.6, 24.0], [12.6, 13.0], 14, 1.0, [{ s: 5.5, w: 3.2, sill: 4, spring: 9.5 }])
  ruinWall(stone, [4.0, 24.0], [12.6, 24.0], 14, 1.0, [{ s: 4.3, w: 3.2, sill: 4, spring: 9.5 }])
  ruinWall(stone, [4.0, 10.2], [4.0, 24.0], 12, 1.0)
  ruinWall(stone, [12.6, -8.6], [12.6, -13.2], 14, 1.0)
  ruinWall(stone, [12.6, -13.2], [2.0, -13.2], 14, 1.0, [{ s: 5.3, w: 3.2, sill: 4, spring: 9.5 }])
  ruinWall(stone, [2.0, -13.2], [2.0, -8.6], 12, 1.0)
  // The nave's low wall stubs and pier stumps.
  ruinWall(pale, [13.0, 18.0], [52.5, 18.4], 1.2, 0.8)
  ruinWall(pale, [37.5, -13.4], [12.6, -12.6], 1.2, 0.8)
  // The choir (DOP 2024 for the plan; Raycer, Romero, Rohwedder for the
  // faces). Its south wall stands to the wall head: a tall solid west bay
  // with a blind arch, then six empty window arches, then a lower bay with a
  // red brick pier where it meets the apse.
  const g0 = ruinWall(pale, [50.0, -7.0], [64.0, -7.0], 14, 1.1, [0, 1, 2, 3, 4, 5].map((i) => ({ s: 1.2 + i * 2.32, w: 1.75, sill: 3.2, spring: 8.0 })))
  {
    // The arcade is built from its south side; the piers' shafts stand on its inner (north) face.
    if (detail) for (let i = 0; i <= 6; i++) {
      const p = S(50.0 + 0.05 + i * 2.32, -7.0 + 0.2)
      prism(pale, ngon(p[0], p[1], 0.24, 6), g0 + 1.2, g0 + 8.0)
    }
    const wb = S(48.4, -9.6)
    prism(pale, rect(wb[0], wb[1], 1.6, 3.4), 0, G(48.4, -9.6) + 15) // the tall west bay
    const f = face(S(46.8, -6.2), S(50.0, -6.2))
    f.lancet(pale, 1.6, 2.6, G(48.4, -7) + 2.5, G(48.4, -7) + 10.5, 0.15) // its blind arch, on the inner face
  }
  ruinWall(pale, [64.0, -7.0], [65.0, -7.0], 10, 1.1)
  { const p = S(64.5, -7.5); prism(brick, rect(p[0], p[1], 0.55, 0.75), 0, G(64.5, -7.5) + 9.5) }
  ruinWall(pale, [65.0, -7.0], [65.0, 0.0], 4.5, 0.9)
  // The apse: half an octagon, its low wall carrying the memorial relief,
  // with buttresses.
  {
    const c: [number, number] = [64.0, 8.5], R = 8.5
    const pts = Array.from({ length: 5 }, (_, i) => -Math.PI / 2 + Math.PI * i / 4).map((u) => [c[0] + R * Math.cos(u), c[1] + R * Math.sin(u)] as [number, number])
    for (let i = 0; i < pts.length - 1; i++) ruinWall(pale, pts[i + 1], pts[i], 4.5, 0.9)
    for (const p of pts.slice(1, 4)) {
      const u = Math.atan2(p[1] - c[1], p[0] - c[0]), cs = Math.cos(u), sn = Math.sin(u)
      const f = face(S(p[0] - 0.55 * sn, p[1] + 0.55 * cs), S(p[0] + 0.55 * sn, p[1] - 0.55 * cs))
      f.box(pale, f.L / 2, 1.1, 0, G(...p) + 4.0, 1.5, 0)
    }
  }
  // The north choir wall, low, with its buttresses.
  ruinWall(pale, [64.0, 17.4], [51.0, 17.6], 4.5, 0.9)
  for (const x of [53, 56.5, 60]) {
    const p = S(x, 19.0)
    prism(pale, rect(p[0], p[1], 0.6, 1.2), 0, G(x, 19) + 6)
  }

  return { stone, pale, brick, win, glass, gold }
}

// ===== Materials ============================================================
const towerLight = (p: V3, n: V3) => (n[2] > 0.6 ? 0 : Math.hypot(p[0] - TC[0], p[1] - TC[1]) < 14 ? (p[2] < GT + 100 ? 1 : 0.6) : 0.7)
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.stone, material: { ...finish('nikolai-stone', 0x6b635b), floodlight: towerLight } as MaterialSpec },
      { part: m.pale, material: { ...finish('nikolai-sandstone', 0xcdbf9f), floodlight: (_p: V3, n: V3) => (n[2] > 0.6 ? 0 : 0.6) } as MaterialSpec },
      { part: m.brick, material: { ...finish('nikolai-brick', 0x9a5646) } },
      { part: m.win, material: { ...finish('nikolai-opening', 0x4a4f57) } },
      { part: m.glass, material: { ...finish('glass', 0x9fd0e0, 0.24), opacity: 0.75, doubleSided: true } },
      { part: m.gold, material: { ...finish('nikolai-gilt', 0xd9b55a, 0.5) } },
    ]
    const name = detail ? 'hamburg-st-nikolai.detail' : 'hamburg-st-nikolai'
    const glb = writeGlb('hamburg-st-nikolai', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
