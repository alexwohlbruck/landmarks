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
 * (west) to the choir (east), although the real square is nearly level (LoD2
 * gives 5.8 m NN under all of it). The tower and the choir are separate
 * pieces 35 m apart, so each stands on its own level datum: GT = 6.6 m above
 * y = 0 for the tower with the aisle bays and the porch, GC = 2.9 m for the
 * choir. One datum for both would bury the west portal by half or put the
 * choir on a bare 5 m plinth. Every wall runs down to y = 0. What stays
 * hidden: the lowest 1.1 m of the west portal, and up to about 1 m of the
 * choir chapel's north foot (its windows are clear). The low nave walls step
 * down with the ground, at their buttresses. The tower rises its published
 * 147.3 m above GT.
 *
 * What makes it St. Nikolai, and how each is drawn
 * 1. The 147.3 m neo-Gothic tower in dark, sooted sandstone: a square
 *    lower stage with stepped corner buttresses and the west portal under a
 *    gable, the upper square belfry with paired tall lancets under gables,
 *    the pierced gallery, the octagonal lantern with its lancets and gables,
 *    four big corner pinnacles, and the tall octagonal crocketed spire with
 *    a ring of pinnacles at its foot and a gilt cross.
 * 2. The tower's east face, open to the lost nave: the great splayed arch
 *    with the carillon's rows of bells and the glass lift, open right
 *    through the tower to the west; the doors under a blind arcade; and the
 *    red brick that closes the old nave roof's gable above the arch.
 * 3. The aisles' west bays either side of it: a traceried window, the wall
 *    arch on its shafts, red brick repairs, the broken stair turrets with
 *    their last pinnacles, and the roofless north porch with its gable.
 * 4. The choir ruin: the south aisle's six tall window arches (four straight,
 *    two round its polygonal end) in dark sandstone under yellow brick,
 *    with the great bricked-up arch of its west stub and the red brick pier
 *    at its east end; the five-sided main apse walled to 5 m with its relief;
 *    the north chapel's low traceried windows under red brick with the taller
 *    stumps of its piers; buttresses all round outside.
 * 5. The nave's south wall to the sills with its buttresses, and the low
 *    brick wall with three buttress stumps on the north side.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the tower parts way/110332499
 *   (square base), 313041226 and 313041227 (octagon, spire), the ruin's
 *   outline way/380562777, and the floor markings 380562775, 380563892.
 *   OSM's heights (40, 67, 147) were not followed except the total.
 * - LGV Hamburg orthophoto 2024 (DOP) and LoD2-DE heights, Freie und
 *   Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung 2.0
 *   (dl-de/by-2-0): the plan of every standing wall, buttress and pier (their
 *   tops show pale; OSM's outline of the choir lies up to 2 m east of them),
 *   wall heights from their shadows, the ground (5.8 m NN). LoD2 measures the
 *   tower to 121.6 m only (its spire is cut) and the stair turrets at 22.3 m.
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
 *   "Memorial Nikolaikirche in Hamburg", Natalija19, CC BY-SA 3.0 (the six arches from inside)
 *     https://commons.wikimedia.org/wiki/File:Memorial_Nikolaikirche_in_Hamburg.JPG
 *   "Ruine St. Nikolai 02" and "07", Pauli-Pirat, CC BY-SA 4.0 (the north chapel, outside and inside)
 *     https://commons.wikimedia.org/wiki/File:Ruine_St._Nikolai_02.jpg
 *     https://commons.wikimedia.org/wiki/File:Ruine_St._Nikolai_07.jpg
 *   "Ruine St. Nikolai in Hamburg-Altstadt (3)", Pauli-Pirat, CC BY-SA 4.0 (the north porch and turret)
 *     https://commons.wikimedia.org/wiki/File:Ruine_St._Nikolai_in_Hamburg-Altstadt_(3).jpg
 *   "Hamburg - Mahnmal St. Nikolai", Fred Romero, CC BY 2.0 (the south side's buttresses)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Mahnmal_St._Nikolai.jpg
 *   "Hamburg Mahnmal St. Nikolai (Saint Nikolai Memorial)", JRodSilva, CC BY-SA 4.0 (the north aisle bay)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Mahnmal_St._Nikolai_(Saint_Nikolai_Memorial).jpg
 *   "St. Nikolai (Hamburg) 01", "09", "18" and "19", John Samuel, CC BY-SA 4.0 (chapel, west portal, east arch)
 *     https://commons.wikimedia.org/wiki/File:St._Nikolai_(Hamburg)_18.jpg
 *   "Hauptkirche St. Nikolai (Hamburg-Altstadt).Neue Burg.11858.12069.ajb", Ajepbah, CC BY-SA 3.0 de (the choir from the east)
 *     https://commons.wikimedia.org/wiki/File:Hauptkirche_St._Nikolai_(Hamburg-Altstadt).Neue_Burg.11858.12069.ajb.jpg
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
 * - East face, measured on "St Nikolai church Hamburg Germany 002" with the
 *   turrets' spacing (25.8 m, orthophoto) as scale: great arch 8.2 m wide to
 *   26.4 m, inner opening 4.4 m wide from 9.7 to 22.4 m, turrets 21.5 m, aisle
 *   bays 10 to 13 m.
 * - Choir heights above its floor, from people in the photos and shadows in
 *   the orthophoto (sun about 58 degrees up, scaled on the turrets): south
 *   arcade 13.2 m, sills 2.5 m, arch heads 9.7 m; apse 5.2 m; north chapel
 *   4.6 m with stumps to 6.6 m; nave south wall 2.7 m, north wall 1.3 m.
 * - The tower's axis sits between OSM's octagon and the gilt cross seen in
 *   the orthophoto.
 * - Invented or unseen: the hall's inside, the porch's east side, the exact
 *   tracery. Which of the choir's windows keep tracery follows the photos
 *   loosely. Pinnacles, crockets and bells are simple shapes.
 * - Colours from the 2018-2024 daylight photos: dark brown-grey sooted
 *   sandstone for the tower and all old masonry, pale yellow brick for the
 *   later infill and the apse's inside, the red brick of the repairs.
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
/** Lowest ground under the plan, which the map puts at y = 0. */
const GMIN = 0.3
/** The model height of the map's ground at a point of the model frame. */
const G = (x: number, y: number) => ground(x, y) - GMIN

const TC = S(-1.2, 2.0) // the tower's axis: between OSM's octagon centre and the cross in the DOP
/** Street datums above y = 0: the tower's and the choir's (see Ground). */
const GT = 6.6, GC = 2.9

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
      // Two arcs of radius k*w centred on the springing line, in even steps.
      const R = k * w, top = Math.acos((R - w / 2) / R), pts: V3[] = []
      for (let i = 0; i <= 2 * n; i++) {
        const u = (Math.min(i, 2 * n - i) / n) * top, sg = i <= n ? -1 : 1
        pts.push(P(s + sg * (w / 2 - R + R * Math.cos(u)), spring + R * Math.sin(u), d))
      }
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
    return { L, t, out, P, N, lancet, box, gable, pointed }
  }

  type Hole = { s: number; w: number; tracery?: boolean }
  type Skin = { low: Part; high: Part }
  /** A bar of `w` x `w` through the points, for tracery. */
  function bars(part: Part, pts: V3[], N: V3, w: number) {
    for (let i = 0; i < pts.length - 1; i++) { // low: a flat strip seen from both sides
      const a = pts[i], b = pts[i + 1], d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1
      const u: V3 = [(d[1] * N[2] - d[2] * N[1]) / l * w / 2, (d[2] * N[0] - d[0] * N[2]) / l * w / 2, (d[0] * N[1] - d[1] * N[0]) / l * w / 2], n: V3 = [N[0] * w / 2, N[1] * w / 2, N[2] * w / 2]
      const at = (p: V3, i0: number, j0: number): V3 => [p[0] + u[0] * i0 + n[0] * j0, p[1] + u[1] * i0 + n[1] * j0, p[2] + u[2] * i0 + n[2] * j0]
      const q: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
      for (let k = 0; k < 4; k += detail ? 1 : 2) {
        const [i0, j0] = q[k], [i1, j1] = q[(k + 1) % 4]
        poly(part, [at(a, i0, j0), at(a, i1, j1), at(b, i1, j1), at(b, i0, j0)], [u[0] * (i0 + i1) + n[0] * (j0 + j1), u[1] * (i0 + i1) + n[1] * (j0 + j1), u[2] * (i0 + i1) + n[2] * (j0 + j1)])
      }
    }
  }
  /**
   * A free-standing ruin wall. `a` to `b` is its outer face, seen from
   * outside from left to right; it is `t` thick inwards, from z0 to z1, with
   * open pointed windows (sill, spring). `out` and `inn` skin the two faces:
   * `low` up to the springing, `high` (the later brick) above it.
   */
  function wall(a: XY, b: XY, t: number, z0: number, z1: number, out: Skin, inn: Skin, holes: Hole[] = [], sill = 0, spring = 0, k = 1, ends = true) {
    const f = face(a, b), n = detail ? 6 : 3, xs = [0, ...holes.flatMap((h) => [h.s - h.w / 2, h.s + h.w / 2]), f.L]
    const back: V3 = [-f.N[0], -f.N[1], 0]
    const zs = holes.length ? spring : z1
    const zm = holes.length ? z1 : z1
    for (const [d, skin, nn] of [[0, out, f.N], [-t, inn, back]] as [number, Skin, V3][]) {
      const q = (part: Part, p: number, r: number, za: number, zb: number) => poly(part, [f.P(p, za, d), f.P(r, za, d), f.P(r, zb, d), f.P(p, zb, d)], nn)
      if (!holes.length) { q(skin.low, 0, f.L, z0, z1); continue }
      q(skin.low, 0, f.L, z0, sill)
      for (let i = 0; i < xs.length; i += 2) { q(skin.low, xs[i], xs[i + 1], sill, zs); q(skin.high, xs[i], xs[i + 1], zs, zm) }
      for (const h of holes) {
        const arc = f.pointed(h.s, h.w, spring, d, n, k)
        poly(skin.high, [f.P(h.s - h.w / 2, z1, d), ...arc.slice(0, n + 1), f.P(h.s, z1, d)], nn)
        poly(skin.high, [f.P(h.s + h.w / 2, z1, d), f.P(h.s, z1, d), ...arc.slice(n)], nn)
      }
    }
    for (const h of holes) {
      const c = f.P(h.s, (sill + spring) / 2 + 1, -t / 2)
      const fr = [f.P(h.s - h.w / 2, sill, 0), ...f.pointed(h.s, h.w, spring, 0, n, k), f.P(h.s + h.w / 2, sill, 0)], bk = [f.P(h.s - h.w / 2, sill, -t), ...f.pointed(h.s, h.w, spring, -t, n, k), f.P(h.s + h.w / 2, sill, -t)]
      fr.forEach((p, i) => { const j = (i + 1) % fr.length; poly(out.low, [p, fr[j], bk[j], bk[i]], [c[0] - p[0], c[1] - p[1], c[2] - (p[2] + fr[j][2]) / 2]) })
      if (h.tracery) {
        const m = -t / 2, w = detail ? 0.16 : 0.2, rise = Math.sqrt(k - 0.25) * h.w, half = h.w / 2
        bars(stone, [f.P(h.s, sill, m), f.P(h.s, spring + rise * 0.28, m)], f.N, w)
        if (detail) {
          for (const sg of [-1, 1]) bars(stone, [f.P(h.s + sg * half, spring, m), f.P(h.s + sg * half * 0.82, spring + rise * 0.22, m), f.P(h.s + sg * half * 0.5, spring + rise * 0.42, m), f.P(h.s, spring + rise * 0.28, m)], f.N, 0.14)
          const r = half * 0.36, zc = spring + rise * 0.62
          bars(stone, Array.from({ length: 9 }, (_, i) => f.P(h.s + r * Math.cos(Math.PI * i / 4), zc + r * Math.sin(Math.PI * i / 4), m)), f.N, 0.12)
        }
      }
    }
    poly(stone, [f.P(0, z1, 0), f.P(f.L, z1, 0), f.P(f.L, z1, -t), f.P(0, z1, -t)], [0, 0, 1])
    if (ends) for (const [s, sg] of [[0, -1], [f.L, 1]]) poly(out.low, [f.P(s, z0, 0), f.P(s, z0, -t), f.P(s, z1, -t), f.P(s, z1, 0)], [f.t[0] * sg, f.t[1] * sg, 0])
    return f
  }
  /** A prism over a side profile: `pr` = [depth, z] from the foot at depth `pr[0][0]`, `w` wide about `p`, running out along `dir`. */
  function buttress(part: Part, p: XY, dir: XY, w: number, pr: [number, number][]) {
    const l = Math.hypot(...dir), u: XY = [dir[0] / l, dir[1] / l], v: XY = [-u[1], u[0]]
    const at = (d: number, z: number, s: number): V3 => [p[0] + u[0] * d + v[0] * s * w / 2, p[1] + u[1] * d + v[1] * s * w / 2, z]
    for (const s of [-1, 1]) poly(part, pr.map(([d, zz]) => at(d, zz, s)), [v[0] * s, v[1] * s, 0])
    for (let i = 1; i < pr.length; i++) {
      const [d0, za] = pr[i - 1], [d1, zb] = pr[i]
      poly(part, [at(d0, za, -1), at(d0, za, 1), at(d1, zb, 1), at(d1, zb, -1)], [u[0] * (zb - za), u[1] * (zb - za), d0 - d1])
    }
  }
  /** The usual stepped buttress: `d1` deep to `zm`, then weathered back to `d2`, up to `z1`. */
  const stepped = (p: XY, dir: XY, w: number, d1: number, d2: number, zm: number, z1: number, part = stone) =>
    buttress(part, p, dir, w, [[-0.15, 0], [d1, 0], [d1, zm], [d2, zm + (d1 - d2) * 1.3], [d2, z1], [-0.15, z1 + 0.25]])
  /** A clustered wall shaft with its capital. */
  function shaft(x: number, y: number, r: number, z0: number, z1: number) {
    if (detail) stack(stone, [ngon(x, y, r, 6), ngon(x, y, r, 6), ngon(x, y, r * 1.6, 6), ngon(x, y, r * 1.6, 6)], [z0, z1 - 0.7, z1 - 0.15, z1])
    else prism(stone, ngon(x, y, r * 1.15, 4, Math.PI / 4), z0, z1)
  }
  /** A hood mould: a pointed ring standing proud of face `f` at depth `d`. */
  function hood(part: Part, f: ReturnType<typeof face>, s: number, w: number, rw: number, spring: number, d: number, dep: number, k = 1) {
    const n = detail ? 6 : 3, sg = Math.sign(dep), nn: V3 = [f.N[0] * sg, f.N[1] * sg, 0]
    const ko = (k * w + rw) / (w + 2 * rw) // the same centres, `rw` farther out
    const o = f.pointed(s, w + 2 * rw, spring, d + dep, n, ko), i = f.pointed(s, w, spring, d + dep, n, k), o0 = f.pointed(s, w + 2 * rw, spring, d, n, ko)
    const c = f.P(s, spring, d)
    for (let j = 0; j < o.length - 1; j++) {
      poly(part, [o[j], o[j + 1], i[j + 1], i[j]], nn)
      poly(part, [o[j], o[j + 1], o0[j + 1], o0[j]], [o[j][0] - c[0], o[j][1] - c[1], o[j][2] - c[2] + 0.2])
    }
  }
  /** Wall face from s0 to s1 and z0 to z1 round one pointed opening (width `w` at `c`, from `sill`). */
  function opened(part: Part, f: ReturnType<typeof face>, s0: number, s1: number, z0: number, z1: number, c: number, w: number, sill: number, spring: number, n: number, k: number) {
    const arc = f.pointed(c, w, spring, 0, n, k), l = c - w / 2, r = c + w / 2
    if (sill > z0) poly(part, [f.P(l, z0), f.P(r, z0), f.P(r, sill), f.P(l, sill)], f.N)
    poly(part, [f.P(s0, z0), f.P(l, z0), f.P(l, z1), f.P(s0, z1)], f.N)
    poly(part, [f.P(r, z0), f.P(s1, z0), f.P(s1, z1), f.P(r, z1)], f.N)
    poly(part, [f.P(l, z1), ...arc.slice(0, n + 1), f.P(c, z1)], f.N)
    poly(part, [f.P(r, z1), f.P(c, z1), ...arc.slice(n)], f.N)
  }
  /** The reveal between two pointed openings of face `f`, each [width, spring, depth, k], with its floor at `sill`. */
  function splay(part: Part, f: ReturnType<typeof face>, c: number, a: number[], b: number[], sill: number, n: number) {
    const ring = ([w, sp, d, k]: number[]) => [f.P(c - w / 2, sill, d), ...f.pointed(c, w, sp, d, n, k), f.P(c + w / 2, sill, d)]
    const p = ring(a), q = ring(b), m = f.P(c, (sill + a[1]) / 2 + 2, (a[2] + b[2]) / 2)
    p.forEach((v, i) => { const j = (i + 1) % p.length; poly(part, [v, p[j], q[j], q[i]], [m[0] - (v[0] + q[j][0]) / 2, m[1] - (v[1] + q[j][1]) / 2, m[2] - (v[2] + q[j][2]) / 2]) })
  }

  // ===== The tower ==========================================================
  const [tx, ty] = TC
  const z = (h: number) => GT + h // tower heights above its ground
  const B0 = 7.7, B1 = 7.2 // half widths: lower stage, upper stage
  prism(stone, rect(tx, ty, B0 + 0.25, B0 + 0.25), 0, z(1.5))
  // The lower stage. The tower hall is open from east to west above the
  // doors, so the sky shows through it behind the bells, as it does today.
  const n = detail ? 8 : 3, SILL = 9.7
  const OW = 8.2, OS = 20.4, OK = 0.77 // the great arch to the nave: width, springing, radius / width
  const E1 = [4.4, z(18.6), -2.3, 1], W1 = [4.4, z(22.6), -2.3, 1] // the hall's openings behind the splays
  {
    const r = rect(tx, ty, B0, B0)
    r.forEach((p, k) => {
      const q = r[(k + 1) % 4], f = face(p, q), m = f.L / 2
      if (k === 1) {
        opened(stone, f, 0, f.L, z(1.5), z(42), m, OW, z(SILL), z(OS), n, OK)
        splay(stone, f, m, [OW, z(OS), 0, OK], E1, z(SILL), n)
        // The hall's walls and vault, from the east opening to the west one.
        const ring = (g: ReturnType<typeof face>, [w, sp, d, kk]: number[]) => [g.P(m - w / 2, z(SILL), d), ...g.pointed(m, w, sp, d, n, kk), g.P(m + w / 2, z(SILL), d)]
        const A = ring(f, E1), B = ring(face(r[3], r[0]), W1).reverse()
        A.forEach((v, i) => { const j = (i + 1) % A.length; poly(stone, [v, A[j], B[j], B[i]], [0, ty - (v[1] + A[j][1]) / 2, z(SILL + 6) - (v[2] + A[j][2]) / 2]) })
      } else if (k === 3) {
        opened(stone, f, 0, f.L, z(1.5), z(42), m, 7.4, z(SILL), z(24.3), n, 0.8)
        splay(stone, f, m, [7.4, z(24.3), 0, 0.8], W1, z(SILL), n)
      } else poly(stone, [[p[0], p[1], z(1.5)], [q[0], q[1], z(1.5)], [q[0], q[1], z(42)], [p[0], p[1], z(42)]], [q[1] - p[1], p[0] - q[0], 0])
    })
  }
  prism(stone, rect(tx, ty, B0 + 0.2, B0 + 0.2), z(41.2), z(42.4), stone)
  prism(stone, rect(tx, ty, B1, B1), z(42.4), z(73), null)
  // Corner buttresses: two per corner, stepping back as they rise.
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    for (const [z0, z1, p] of [[0, 16, 2.0], [16, 30, 1.5], [30, 42.4, 1.0]] as const) {
      const cx = tx + sx * (B0 - 1.0), cy = ty + sy * (B0 - 1.0)
      const px = sx > 0 ? 0.35 : p // the nave walls were cut off on the east side
      prism(stone, rect(cx + sx * px / 2, cy, 1.0 + px / 2, 1.0), z0 ? z(z0) : 0, z(z1))
      prism(stone, rect(cx, cy + sy * p / 2, 1.0, 1.0 + p / 2), z0 ? z(z0) : 0, z(z1))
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
      // West: the portal porch under its gable, and above it the tall opening
      // of the tower hall under a second gable.
      const D = 1.6, PW = 6.4, PS = z(4.4), hp = z(11)
      const f1 = face([f.P(0, 0, D)[0], f.P(0, 0, D)[1]], [f.P(f.L, 0, D)[0], f.P(f.L, 0, D)[1]])
      opened(stone, f1, c - 4.5, c + 4.5, 0, hp, c, PW, 0, PS, n, 0.8)
      for (const sg of [-1, 1]) poly(stone, [f.P(c + sg * 4.5, 0, 0), f.P(c + sg * 4.5, 0, D), f.P(c + sg * 4.5, hp, D), f.P(c + sg * 4.5, hp, 0)], [f.t[0] * sg, f.t[1] * sg, 0])
      poly(stone, [f.P(c - 4.5, hp, 0), f.P(c + 4.5, hp, 0), f.P(c + 4.5, hp, D), f.P(c - 4.5, hp, D)], [0, 0, 1])
      // The portal's stepped reveal and its doors.
      splay(stone, f1, c, [PW, PS, 0, 0.8], [4.2, z(4.2), -1.4, 1], 0, n)
      poly(win, [f1.P(c - 2.1, 0, -1.4), f1.P(c + 2.1, 0, -1.4), ...f1.pointed(c, 4.2, z(4.2), -1.4, n).reverse()], f1.N)
      f1.box(stone, c, 0.45, 0, z(4.4), -1.2, -1.4)
      f1.box(stone, c, 4.2, z(4.0), z(4.4), -1.2, -1.4)
      hood(pale, f1, c, PW, 0.35, PS, 0, 0.14, 0.8)
      f.gable(stone, c, 8.4, hp, z(18.5), D - 0.02, D)
      f.box(stone, c, 2 * B0 - 2.2, z(13.2), z(14.4), 0.35) // the parapet over the porch
      f.gable(stone, c, 9.6, z(29.5), z(40.5), 0.5, 0.6)
      hood(pale, f, c, 7.4, 0.4, z(24.3), 0, 0.58, 0.8)
      f.box(pale, c, 11.0, z(42.4), z(46.5), 0.06, -0.2, null)
      for (const sg of [-1, 1]) f.box(win, c + sg * 4.6, 1.2, z(37), z(38.4), 0.06, 0, null)
      if (detail) for (const sg of [-1, 1]) pinnacle(stone, ...(f.P(c + sg * 4.6, 0, 1.0).slice(0, 2) as XY), hp, 8, 0.4)
    } else if (k === 1) {
      // East: the great tower arch towards the lost nave, splayed down to the
      // opening with the carillon; the doors under blind tracery below it, the
      // red brick that closed the nave roof's gable above.
      // Archivolt, pale and broken, then the brick over it.
      hood(pale, f, c, OW, 0.7, z(OS), 0, 0.3, OK)
      for (const sg of [-1, 1]) f.box(pale, c + sg * (OW / 2 + 0.35), 0.7, 0, z(OS), 0.3)
      {
        const o = f.pointed(c, OW + 1.0, z(OS), 0.08, n, (OK * OW + 0.5) / (OW + 1.0)).filter((p) => p[2] > z(24.6)), m = Math.floor(o.length / 2)
        poly(brick, [f.P(c - 5.7, z(28.8), 0.08), f.P(c - 5.7, z(24.6), 0.08), ...o.slice(0, m + 1)], f.N)
        poly(brick, [f.P(c + 5.7, z(28.8), 0.08), ...o.slice(m), f.P(c + 5.7, z(24.6), 0.08)], f.N)
        poly(brick, [f.P(c - 5.7, z(28.8), 0.08), o[m], f.P(c + 5.7, z(28.8), 0.08)], f.N)
        poly(brick, [f.P(c - 5.0, z(28.8), 0.08), f.P(c + 5.0, z(28.8), 0.08), f.P(c, z(38.5), 0.08)], f.N)
        f.box(stone, c, 11.8, z(28.6), z(28.9), 0.22)
      }
      // The doors and the blind arcade over them.
      f.box(win, c, 3.0, 0, z(2.9), 0.06, 0, null)
      f.box(stone, c, 0.3, 0, z(2.9), 0.14, 0, null)
      f.box(pale, c, 5.6, z(3.0), z(3.4), 0.2)
      for (let i = 0; i < 4; i++) f.lancet(pale, c - 2.7 + i * 1.8, 1.4, z(4.0), z(5.6), 0.1)
      // The platform in the arch, with its railing.
      f.box(stone, c, 6.6, z(SILL - 0.45), z(SILL), 0.9, 0)
      poly(stone, [f.P(c - 3.3, z(SILL - 0.45), 0), f.P(c + 3.3, z(SILL - 0.45), 0), f.P(c + 3.3, z(SILL - 0.45), 0.9), f.P(c - 3.3, z(SILL - 0.45), 0.9)], [0, 0, -1])
      if (detail) {
        bars(win, [f.P(c - 3.2, z(SILL + 1.1), 0.8), f.P(c + 3.2, z(SILL + 1.1), 0.8)], f.N, 0.12)
        for (let i = 0; i <= 8; i++) bars(win, [f.P(c - 3.2 + i * 0.8, z(SILL), 0.8), f.P(c - 3.2 + i * 0.8, z(SILL + 1.1), 0.8)], f.N, 0.08)
      }
      // The carillon: four rows of bells on a steel frame in the opening.
      const cd = -1.3, fw = 1.75
      for (const sg of [-1, 1]) bars(win, [f.P(c + sg * fw, z(SILL), cd), f.P(c + sg * fw, z(SILL + 9.6), cd)], f.N, 0.16)
      for (let r = 0; r < (detail ? 4 : 3); r++) {
        const zb = SILL + 4.1 + r * 1.8, nb = detail ? 4 - (r > 2 ? 0 : r === 0 ? 2 : 1) : 2, sz = [0.62, 0.5, 0.42, 0.34][r]
        bars(win, [f.P(c - fw - 0.3, z(zb), cd), f.P(c + fw + 0.3, z(zb), cd)], f.N, 0.16)
        for (let i = 0; i < nb; i++) {
          const p = f.P(c + (i - (nb - 1) / 2) * (2 * fw / nb), 0, cd)
          if (!detail) { prism(win, rect(p[0], p[1], sz * 0.75, sz * 0.75), z(zb - 0.08 - sz * 1.9), z(zb - 0.08), null); continue }
          stack(win, [ngon(p[0], p[1], sz, 6), ngon(p[0], p[1], sz * 0.62, 6), ngon(p[0], p[1], sz * 0.5, 6)], [z(zb - 0.08 - sz * 1.9), z(zb - 0.08 - sz * 0.9), z(zb - 0.08)])
          poly(win, ngon(p[0], p[1], sz, 6).map(([x, y]): V3 => [x, y, z(zb - 0.08 - sz * 1.9)]), [0, 0, -1])
        }
      }
      // The glass lift rising through the open tower hall.
      prism(glass, rect(tx, ty, 1.0, 1.0), z(SILL), z(23.8))
      for (const [ox, oy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) prism(stone, rect(tx + ox * 1.12, ty + oy * 1.12, 0.1, 0.1), z(SILL), z(23.8))
    } else {
      // The plain sides: two tall blind lancets in the lower stage.
      for (const sg of [-1, 1]) f.lancet(win, c + sg * 3, 1.6, z(26), z(34), 0.06)
    }
  })
  /** A corner moved toward the tower's axis by `k`. */
  function S0(p: XY, k: number): XY { return [tx + (p[0] - tx) * k, ty + (p[1] - ty) * k] }

  // ===== The ruin =============================================================
  const dark: Skin = { low: stone, high: stone }, yellow: Skin = { low: pale, high: pale }, inside: Skin = { low: stone, high: pale }, redIn: Skin = { low: pale, high: brick }

  // --- Beside the tower: the aisles' west bays ---------------------------------
  const YC = 0.35 // the church's axis here (between the two walls in the orthophoto)
  for (const sy of [1, -1]) {
    const y = (d: number) => YC + sy * d
    const X0 = -23.1, X1 = -17.0, Yi = 12.05, Yo = 13.55 // the outer aisle wall: inner and outer faces
    const oa: XY = sy > 0 ? [X1, y(Yo)] : [X0, y(Yo)], ob: XY = sy > 0 ? [X0, y(Yo)] : [X1, y(Yo)]
    // The outer wall's first bay: a tall window (south), the porch door under
    // a blind arch (north); the top is the red brick of the repairs.
    const H = z(10.2), s = sy > 0 ? 3.9 : 2.2
    if (sy < 0) wall(oa, ob, Yo - Yi, 0, H, dark, { low: pale, high: pale }, [{ s, w: 2.2, tracery: true }], z(2.6), z(6.2))
    else wall(oa, ob, Yo - Yi, 0, H, dark, { low: pale, high: pale }, [{ s, w: 2.2 }], 0, z(2.8))
    {
      const f = face(oa, ob), low = sy > 0 ? f.L : 0, high = f.L - low // which end meets the turret
      // Red brick over the bay, climbing from the turret to the free end.
      const e0 = low, e1 = high, z0 = H, za = z(10.6), zb = z(12.9), m = e0 + (e1 - e0) * 0.62
      for (const [d, part, nn] of [[0, stone, f.N], [-(Yo - Yi), brick, [-f.N[0], -f.N[1], 0]]] as [number, Part, V3][])
        poly(part, [f.P(e0, z0, d), f.P(e1, z0, d), f.P(e1, zb, d), f.P(m, zb, d), f.P(e0, za, d)], nn)
      for (const [p, q, zp, zq] of [[e0, m, za, zb], [m, e1, zb, zb]]) poly(stone, [f.P(p, zp, 0), f.P(q, zq, 0), f.P(q, zq, -(Yo - Yi)), f.P(p, zp, -(Yo - Yi))], [0, 0, 1])
      for (const [e, zt] of [[e0, za], [e1, zb]]) poly(pale, [f.P(e, z0, 0), f.P(e, z0, -(Yo - Yi)), f.P(e, zt, -(Yo - Yi)), f.P(e, zt, 0)], [f.t[0] * (e > 1 ? 1 : -1), f.t[1] * (e > 1 ? 1 : -1), 0])
      // The vault's wall arch on the inner face, and its shafts.
      hood(stone, f, s, 3.3, 0.35, z(6.0), -(Yo - Yi), -0.18)
      for (const sg of [-1, 1]) shaft(f.P(s + sg * 1.82, 0, 0)[0], y(Yi - 0.2), 0.28, 0, z(6.1))
    }
    // Its east end: the stump of the next buttress, yellow brick.
    {
      const d = sy > 0 ? 2.2 : 1.8, in0 = -(Yo - Yi) - 0.08
      buttress(pale, [X1 - 0.89, y(Yo)], [0, sy], 1.9, [[in0, 0], [d, 0], [d, z(7)], [1.3, z(8.2)], [1.3, z(12.7)], [0.3, z(13.0)], [in0, z(13.0)]])
    }
    // The aisle's west wall beside the tower, with a blind traceried window.
    {
      const a: XY = sy > 0 ? [X0, y(7.2)] : [X0, y(Yi)], b: XY = sy > 0 ? [X0, y(Yi)] : [X0, y(7.2)]
      const f = wall(a, b, 1.2, 0, z(9.6), { low: pale, high: pale }, dark, [], 0, 0)
      f.box(brick, f.L / 2, f.L, z(9.6), z(10.5), 0, -1.2, stone)
      poly(stone, [f.P(0, z(9.6), -1.2), f.P(f.L, z(9.6), -1.2), f.P(f.L, z(10.5), -1.2), f.P(0, z(10.5), -1.2)], [-1, 0, 0])
      f.lancet(stone, 2.6, 2.6, z(1.8), z(5.6), 0.06)
      hood(stone, f, 2.6, 3.0, 0.35, z(5.6), 0, 0.18)
      if (detail) {
        for (const ds of [-0.45, 0.45]) f.box(pale, 2.6 + ds, 0.16, z(1.8), z(6.6), 0.14, 0, null)
        f.lancet(pale, 2.6, 0.9, z(6.7), z(6.9), 0.14)
      }
    }
    // The stair turret: square, then an octagon with a broken head and one spire left on its outer corner.
    const tx0 = -25.0, ty0 = y(13.2)
    prism(stone, rect(tx0, ty0, 1.75, 1.75), 0, z(13), null)
    stack(stone, [rect(tx0, ty0, 1.75, 1.75), rect(tx0, ty0, 1.5, 1.5), rect(tx0, ty0, 1.5, 1.5)], [z(13), z(13.6), z(18.6)], true)
    stack(stone, [rect(tx0, ty0, 1.75, 1.75), rect(tx0, ty0, 1.75, 1.75), rect(tx0, ty0, 1.1, 1.1), rect(tx0, ty0, 1.1, 1.1)], [z(18.2), z(18.8), z(19.5), z(20.6)])
    prism(stone, rect(tx0 + 0.5, ty0 - sy * 0.5, 0.45, 0.45), z(20.6), z(21.5))
    for (const [ox, oy] of [[-1.75, 1], [0.6, 1.75], [-1.75, -1]]) pinnacle(stone, tx0 + ox, ty0 + sy * oy, z(12.4), oy > 1.5 ? 8.8 : 7.4, 0.42)
    for (const [ox, oy] of [[-1.75, 1], [0.6, 1.75], [-1.75, -1]]) stack(stone, [rect(tx0 + ox, ty0 + sy * oy, 0.05, 0.05), rect(tx0 + ox, ty0 + sy * oy, 0.46, 0.46)], [z(11.2), z(12.4)], false)
    face([tx0 - 1.75, ty0 + 1.75], [tx0 - 1.75, ty0 - 1.75]).lancet(win, 1.75, 0.5, z(8), z(9.6))
  }

  // --- The north porch, roofless, with its gable and corner pinnacles --------------
  {
    const x0 = -23.6, x1 = -17.3, y0 = YC + 13.4, y1 = 20.7, h = z(6.6)
    wall([x1, y0], [x1, y1], 0.8, 0, h, dark, { low: stone, high: brick }, [{ s: 3.9, w: 1.9, tracery: true }], z(1.6), z(3.6))
    wall([x0, y1], [x0, y0], 0.8, 0, h, dark, { low: stone, high: brick }, [{ s: 3.2, w: 1.9, tracery: true }], z(1.6), z(3.6))
    const f = wall([x1 - 0.8, y1], [x0 + 0.8, y1], 0.8, 0, h, dark, { low: stone, high: brick }, [{ s: 2.35, w: 2.6 }], 0, z(2.6), 1, false)
    hood(stone, f, 2.35, 2.8, 0.4, z(2.6), 0, 0.2)
    // The gable over the portal, with its cross.
    const gy = [0.02, -0.5], gw = 2.35
    for (const [d, part, sg] of [[gy[0], stone, 1], [gy[1], brick, -1]] as [number, Part, number][]) poly(part, [f.P(2.35 - gw, h, d), f.P(2.35 + gw, h, d), f.P(2.35, h + 3.4, d)], [f.N[0] * sg, f.N[1] * sg, 0])
    for (const sg of [-1, 1]) poly(stone, [f.P(2.35 + sg * gw, h, gy[0]), f.P(2.35, h + 3.4, gy[0]), f.P(2.35, h + 3.4, gy[1]), f.P(2.35 + sg * gw, h, gy[1])], [f.t[0] * sg, f.t[1] * sg, 0.7])
    if (detail) { f.box(stone, 2.35, 0.16, h + 3.2, h + 4.5, -0.16, -0.32); f.box(stone, 2.35, 0.7, h + 3.9, h + 4.06, -0.15, -0.33) }
    for (const x of [x0 + 0.2, x1 - 0.2]) {
      const sx = x < -20 ? -1 : 1
      stepped([x, y1], [0, 1], 0.95, 1.0, 0.7, z(3.4), z(6.8))
      stepped([x, y1 - 0.45], [sx, 0], 0.95, 1.2, 0.9, z(3.4), z(6.8))
      prism(stone, rect(x, y1 - 0.3, 0.8, 0.8), h - 0.2, z(8.6))
      pinnacle(stone, x, y1 - 0.3, z(8.6), 5.6, 0.55)
      if (detail) pinnacle(stone, x, y0 + 1.1, h, 3.6, 0.4) // the small ones where the parapet meets the aisle
    }
    if (detail) for (const x of [x0 + 0.2, x1 - 0.2]) { // pierced parapet
      const p = (yy: number, zz: number): V3 => [x, yy, zz]
      bars(stone, [p(y0 + 1.5, h + 0.95), p(y1 - 1.1, h + 0.95)], [1, 0, 0], 0.22)
      for (let i = 0; i < 4; i++) { const a = y0 + 1.5 + i * 1.07; bars(stone, [p(a, h + 0.05), p(a + 1.07, h + 0.9)], [1, 0, 0], 0.16); bars(stone, [p(a + 1.07, h + 0.05), p(a, h + 0.9)], [1, 0, 0], 0.16) }
    }
  }

  // --- The nave's outer walls, as they stand between the tower and the square -------
  // South: the aisle wall to the window sills, coped, with its buttresses; it
  // steps down at the buttresses as the map's ground falls.
  {
    const ys = -11.55, xs = [-16.3, -11.4, -5.6, 0.2, 6.6], t = 1.0
    for (let i = 0; i < 4; i++) {
      const top = G((xs[i] + xs[i + 1]) / 2, ys) + 2.7
      wall([xs[i], ys - t / 2], [xs[i + 1], ys - t / 2], t, 0, top, { low: pale, high: pale }, { low: pale, high: pale })
      prism(stone, rect((xs[i] + xs[i + 1]) / 2, ys, (xs[i + 1] - xs[i]) / 2 - 0.1, t / 2 + 0.12), top - 0.25, top + 0.12, stone, true)
      if (i) stepped([xs[i], ys - t / 2 + 0.1], [0, -1], 1.5, 2.3, 1.6, top - 0.6, top + 0.75)
      else continue
      prism(stone, rect(xs[i], ys, 0.75, t / 2 + 0.2), 0, top + 1.0)
    }
    prism(stone, rect(6.6, ys, 0.6, t / 2 + 0.2), 0, G(6, ys) + 2.9)
  }
  // North: the low wall in red brick with the stumps of three buttresses.
  {
    const yn = 14.3, xs = [-17.0, -11.8, -5.9, 0.0]
    for (let i = 0; i < 3; i++) {
      const top = G((xs[i] + xs[i + 1]) / 2, yn) + 1.3
      wall([xs[i + 1], yn + 0.5], [xs[i], yn + 0.5], 1.0, 0, top, { low: brick, high: brick }, { low: brick, high: brick })
      prism(stone, rect(xs[i + 1], yn + 1.25, 0.8, 1.55), 0, top + 0.5)
    }
  }

  // --- The choir --------------------------------------------------------------
  const c = (h: number) => GC + h // heights above its floor
  // The south choir aisle: four windows in the straight wall, one each in the
  // two sides of its polygonal end, yellow brick above, 13.4 m high.
  {
    const T = 1.3, SILL = c(2.5), SPR = c(8.2), BAND = c(13.2), W = 1.75
    const p0: XY = [18.6, -12.0], p1: XY = [30.4, -12.0], p2: XY = [33.9, -9.6], p3: XY = [33.9, -5.0]
    const walls: [XY, XY, Hole[]][] = [
      [p0, p1, [2.25, 5.0, 7.7, 10.4].map((s, i) => ({ s, w: W, tracery: i % 2 === 1 }))],
      [p1, p2, [{ s: Math.hypot(3.5, 2.4) / 2, w: W }]],
      [p2, p3, [{ s: 2.05, w: W, tracery: true }]],
    ]
    for (const [a, b, hs] of walls) {
      const f = wall(a, b, T, 0, BAND, dark, inside, hs, SILL, SPR)
      for (const h of hs) {
        hood(stone, f, h.s, W, 0.32, SPR, -T, -0.16)
        if (detail) hood(stone, f, h.s, W, 0.25, SPR, 0, 0.1)
      }
      // The coping and, under it on the outer side, the carved cornice.
      const j = 0.0
      f.box(stone, f.L / 2, f.L - j, BAND - 0.5, BAND + 0.15, 0.2, 0)
      poly(stone, [f.P(0, BAND + 0.15, 0.2), f.P(f.L, BAND + 0.15, 0.2), f.P(f.L, BAND + 0.15, -T), f.P(0, BAND + 0.15, -T)], [0, 0, 1])
      poly(stone, [f.P(0, BAND - 0.5, 0.2), f.P(f.L, BAND - 0.5, 0.2), f.P(f.L, BAND - 0.5, 0), f.P(0, BAND - 0.5, 0)], [0, 0, -1])
      poly(stone, [f.P(0, BAND, -T), f.P(f.L, BAND, -T), f.P(f.L, BAND + 0.15, -T), f.P(0, BAND + 0.15, -T)], [-f.N[0], -f.N[1], 0])
    }
    // The vault shafts between the windows, on the inner face.
    const yi = p0[1] + T + 0.18
    for (const x of [22.25, 25.0, 27.7, 29.7]) shaft(x, yi, 0.3, 0, c(7.9))
    shaft(32.5, -9.3, 0.3, 0, c(7.9))
    // Buttresses: full height at the bays, slimmer between the twin windows.
    for (const [x, big] of [[22.25, 0], [25.0, 1], [27.7, 0], [30.3, 1]]) stepped([x, p0[1]], [0, -1], big ? 1.4 : 0.8, big ? 1.9 : 1.1, big ? 1.35 : 0.7, c(big ? 6.6 : 6.0), c(big ? 13.1 : 12.0))
    stepped([33.8, -9.7], [1, -0.65], 1.1, 1.7, 1.1, c(6.6), c(13.1))
    // The west stub: the wall towards the lost nave, a great arch filled with yellow brick.
    const w = wall([18.1, -10.6], [18.1, -16.8], 1.9, 0, BAND, yellow, dark)
    poly(stone, [w.P(0, BAND, 0), w.P(w.L, BAND, 0), w.P(w.L, BAND + 0.15, 0), w.P(0, BAND + 0.15, 0)], w.N)
    prism(stone, rect(19.05, -13.75, 0.97, 3.07), BAND, BAND + 0.17)
    hood(stone, w, 3.0, 4.0, 0.4, c(6.8), 0, 0.2)
    for (const s of [0.85, 5.15]) w.box(stone, s, 0.36, 0, c(6.8), 0.2, 0)
    w.box(pale, 6.0, 0.7, 0, c(13.0), 0.5, 0)
    // The broken crossing pier on its north end.
    stack(stone, [ngon(19.0, -10.5, 0.95, 8), ngon(19.0, -10.5, 0.95, 8), ngon(19.0, -10.5, 1.3, 8), ngon(19.0, -10.5, 1.3, 8), ngon(19.0, -10.4, 0.6, 8)], [0, c(7.2), c(7.9), c(8.4), c(10.6)])
    // The pier where the aisle met the apse: yellow brick over red.
    prism(brick, rect(33.1, -5.0, 1.15, 1.0), 0, c(7.6), null)
    prism(pale, rect(33.1, -5.0, 1.15, 1.0), c(7.6), BAND, null)
    prism(stone, rect(33.1, -5.0, 1.25, 1.1), BAND, BAND + 0.17, stone, true)
    buttress(brick, [32.0, -4.6], [-1, 0.1], 0.9, [[-0.1, 0], [1.9, 0], [1.9, c(5.6)], [0.9, c(7.8)], [-0.1, c(7.8)]])
  }
  // The main apse: five sides, walled to 5 m over its floor, four radial buttresses.
  {
    const T = 1.4, H = c(5.2)
    const v: XY[] = [[34.3, -5.2], [37.5, -4.3], [40.2, -0.6], [40.2, 4.4], [37.5, 8.1], [33.0, 9.0]]
    for (let i = 0; i < v.length - 1; i++) {
      const f = wall(v[i], v[i + 1], T, 0, H, dark, yellow, [], 0, 0, 1, false)
      // The zinc-capped head, and the stone plinth outside.
      poly(stone, [f.P(0.02, H + 0.12, 0.15), f.P(f.L - 0.02, H + 0.12, 0.15), f.P(f.L - 0.4, H + 0.12, -T - 0.1), f.P(0.4, H + 0.12, -T - 0.1)], [0, 0, 1])
      poly(stone, [f.P(0.02, H - 0.3, 0.15), f.P(f.L - 0.02, H - 0.3, 0.15), f.P(f.L - 0.02, H + 0.12, 0.15), f.P(0.02, H + 0.12, 0.15)], f.N)
      poly(stone, [f.P(0.4, H - 0.12, -T - 0.1), f.P(f.L - 0.4, H - 0.12, -T - 0.1), f.P(f.L - 0.4, H + 0.12, -T - 0.1), f.P(0.4, H + 0.12, -T - 0.1)], [-f.N[0], -f.N[1], 0])
      // The memorial relief, "Ecce Homo", on the middle side.
      if (i === 2) for (const [w, z0, z1, d] of [[2.1, c(0.9), c(4.2), 0.08]]) {
        const g = face([40.2 - T, 1.9 + w / 2], [40.2 - T, 1.9 - w / 2])
        g.box(stone, w / 2, w, z0, z1, d, 0)
      }
    }
    const cx = 34.6, cy = 1.9
    for (const p of v.slice(1, 5)) {
      const d: XY = [p[0] - cx, p[1] - cy]
      stepped(p, d, 1.3, 2.1, 1.6, c(2.4), H + 0.35)
      const l = Math.hypot(...d), q = (l - T - 0.15) / l
      shaft(cx + d[0] * q, cy + d[1] * q, 0.2, 0, c(3.3))
    }
  }
  // The north choir chapel: low walls round a polygon, traceried windows,
  // red brick over the arches inside, and taller stumps of its piers.
  {
    const T = 1.2, H = c(4.6), SILL = c(1.2), SPR = c(2.5), W = 1.15
    const v: XY[] = [[34.0, 9.4], [33.6, 12.0], [30.0, 14.7], [23.1, 14.9]]
    const L = (i: number) => Math.hypot(v[i + 1][0] - v[i][0], v[i + 1][1] - v[i][1])
    const hs: Hole[][] = [[{ s: L(0) / 2 - 0.1, w: W, tracery: true }], [{ s: L(1) / 2, w: W, tracery: true }], [{ s: 2.15, w: W, tracery: true }, { s: 4.8, w: W, tracery: true }]]
    for (let i = 0; i < 3; i++) {
      const f = wall(v[i], v[i + 1], T, 0, H, dark, { low: stone, high: brick }, hs[i], SILL, SPR, 1, i === 2)
      for (const h of hs[i]) { hood(stone, f, h.s, 1.7, 0.28, SPR, -T, -0.15); if (detail) hood(stone, f, h.s, W, 0.24, SPR, 0, 0.1) }
      // The weathered coping outside.
      poly(stone, [f.P(0, H - 0.6, 0.18), f.P(f.L, H - 0.6, 0.18), f.P(f.L, H + 0.1, -0.5), f.P(0, H + 0.1, -0.5)], [f.N[0], f.N[1], 1])
      poly(stone, [f.P(0, H - 0.6, 0.18), f.P(f.L, H - 0.6, 0.18), f.P(f.L, H - 0.6, 0), f.P(0, H - 0.6, 0)], [0, 0, -1])
      poly(stone, [f.P(0, H, -0.5), f.P(f.L, H, -0.5), f.P(f.L, H + 0.1, -0.5), f.P(0, H + 0.1, -0.5)], [-f.N[0], -f.N[1], 0])
    }
    const st: [number, number, XY, number, number, number][] = [ // x, y, outward, width, depth, top
      [23.8, 14.8, [0, 1], 1.15, 1.9, c(6.6)], [26.5, 14.7, [0, 1], 0.85, 1.2, c(6.1)], [29.5, 14.6, [0, 1], 1.15, 2.0, c(6.2)], [33.1, 12.3, [1, 0.75], 1.15, 1.9, c(6.3)],
    ]
    for (const [x, y, d, w, dep, top] of st) {
      stepped([x, y], d, w, dep, dep * 0.72, c(2.6), top)
      const l = Math.hypot(...d), bx = x - d[0] / l * 1.2, by = y - d[1] / l * 1.2
      prism(stone, ngon(bx, by, 0.72, detail ? 8 : 6, Math.PI / 8), 0, top + 0.3) // the clustered pier inside it
    }
    // West end: the red brick cheek; south side: the block against the apse.
    prism(brick, rect(23.5, 13.4, 0.75, 0.75), 0, c(4.9))
    prism(stone, rect(33.0, 9.4, 1.5, 1.1), 0, c(7.2))
    buttress(brick, [31.7, 8.7], [-1, 0], 1.0, [[-0.1, 0], [2.0, 0], [2.0, c(2.6)], [0.3, c(4.9)], [-0.1, c(4.9)]])
  }

  return { stone, pale, brick, win, glass, gold }
}

// ===== Materials ============================================================
const towerLight = (p: V3, n: V3) => (n[2] > 0.6 ? 0 : Math.hypot(p[0] - TC[0], p[1] - TC[1]) < 14 ? (p[2] < GT + 100 ? 1 : 0.6) : 0.7)
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.stone, material: { ...finish('nikolai-stone', 0x746a5f), floodlight: towerLight } as MaterialSpec },
      { part: m.pale, material: { ...finish('nikolai-sandstone', 0xcdbf9f), floodlight: (_p: V3, n: V3) => (n[2] > 0.6 ? 0 : 0.6) } as MaterialSpec },
      { part: m.brick, material: { ...finish('nikolai-brick', 0x9a5646), floodlight: (_p: V3, n: V3) => (n[2] > 0.6 ? 0 : 0.5) } as MaterialSpec },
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
