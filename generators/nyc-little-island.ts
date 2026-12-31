/**
 * Little Island at Pier 55, Hudson River Park, New York City: procedural,
 * CC0-1.0.
 * bun generators/nyc-little-island.ts
 *
 * A 2.4-acre park (Heatherwick Studio with MNLA, opened May 2021) standing
 * in the Hudson off West 13th Street on 132 precast concrete "tulip" pots,
 * each on its own column, with an undulating landscaped deck on top, an
 * amphitheatre (The Amph, 687 seats) and two gangway bridges to the shore.
 *
 * Frame: the island's plan is close to a square turned to the Manhattan
 * street grid, so the model is built square to it: x runs along the grid's
 * east (compass 118.6°), y along its north (28.6°), z up, metres. The
 * placement bearing is 28.6, which turns the model's north to 28.6°.
 * Origin: the placement anchor (lon -74.0106105, lat 40.7420041), the OSM
 * centre of the island, on the water. z = 0 is the river surface, the lowest
 * ground under the footprint; the island is a structure over the water, so
 * the model owns the pots, columns, deck and gangways, and elevation stays
 * 0. Below, "SW", "SE", "NW", "NE" mean the model's (grid) corners: SW is
 * the island's westernmost point, NE the one nearest the shore.
 *
 * Plan: OSM. The island way/833335529 (man_made=pier, leisure=park): a
 * square of 97.2 m a side between its lobed corners, edges at 28.6° and
 * 118.6°, centred on the anchor. The gangways' outlines way/1169234796
 * (South Bridge, straight out from Little West 12th Street, landing on the
 * east edge 17 m south of centre) and way/1169234797 (North Bridge, out
 * from West 14th Street along a line 24 m north of the island, then turning
 * south onto the north edge 8 m east of centre). The Amph, way/963397721,
 * on the west edge north of centre, with its stage way/1234760723 at the
 * water's edge. Checked against USGS NAIP (public domain; a 2019 frame,
 * mid-construction, that shows the pots' grid and the bridges' plan).
 *
 * Published (Wikipedia, "Little Island at Pier 55", citing the NYT, ENR and
 * the Hudson River Park Trust): 132 pots; pot tops 15 to 62 ft (4.6 to
 * 18.9 m) above mean water; the largest support 30 ft (9.1 m); pot edges
 * 9 ± 3 in apart; 2.4 acres; The Amph 687 seats at the western end on the
 * north side of the tallest hill; overlooks at the NW, SW and SE corners;
 * trees to 35 ft (11 m).
 *
 * No lidar: the USGS 3DEP NYC flight (2017) predates the island, so every
 * height here is from the published range and the photos.
 *
 * Reworked December 2026 (second time): the pots, the edge's heights, the
 * South Bridge's passage and the ground.
 * Read off the photos, scaled by the island's 97 m width or a pot's:
 *   the rims round the edge (GROUND): the west edge 12.7 m at the NW corner,
 *     down to 4.6 under the Amph's stage, 8.6-9.4 south of it and up to the
 *     SW corner (Gross, about 10 px a metre; it gives 19 m there against the
 *     published 18.9); the north edge level at about 12 m, then a steep pair
 *     of pots down to 5.8 m at the North Bridge (Peel 050, 16 px a metre);
 *     the east edge 9.6 m at the SE corner, 11.5 over the South Bridge, 6.7
 *     at its lowest and 8.4 at the NE corner (Barnes 42 and 24, scale
 *     estimated from the bridge deck and a figure on it, so +/- 1 m);
 *   a pot's shape, over nine pots: Barnes 24 (px) widths 77, 98, 133, 167 with
 *     heads 97, 111, 100, 109 deep and columns 14, 17, 15, 18 across; Peel
 *     050 widths 99, 100, 152, 173 with heads 102, 103, 103, 98 and columns
 *     17; Gross's corner pot 60, 53 and 9. So a head's depth doesn't follow
 *     its own width: it is 0.8 of the mean pot width (8.2 m), 6.4 m at Peel's
 *     16 px a metre, a third of the tallest pots, half of a 12 m one and all
 *     of the shortest. The column is 0.13 of the mean width, 1.1 m. The
 *     upright lip is the top 0.25 of the head, 1.6 m; below it the bowl's
 *     half-width falls to 0.65 half-way down, 0.4 at 0.6, 0.2 at 0.75. Drawn:
 *     head 6.6 m, column 1.2 in the detail model; 7.4 and 1.7 in the low one;
 *   the plan: wide heads alternating with narrow ones, five-sided. A grid
 *     shifted by turns gives the published 132; which pot stands exactly
 *     where is not surveyed;
 *   the South Bridge runs in level, 3.9 m up, between two columns and under
 *     two pots that meet above it, into an open cutting (Barnes 42);
 *   the Amph's rows climb about 0.27 m a metre to 9.5 m (Gross).
 * Estimated: the south edge's sag (4.7 m, from an older reading of the New
 *   Jersey photo), every height inside the edge, the terraces at OSM's
 *   retaining walls (0.8 of OSM's height, or of 1.5 m where untagged), the
 *   lighting masts' places, the boardwalk's extent under the NW pots, the
 *   gangways' columns, the kiosks (3 m) and the booth behind the Amph (2.8 m).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *   "At New York City 2023 060 - Little Island at Pier 55.jpg", Mike Peel,
 *     CC BY-SA 4.0 (from the Pier 57 roof, north: the north edge, the
 *     North Bridge, the SW stilts)
 *     https://commons.wikimedia.org/wiki/File:At_New_York_City_2023_060_-_Little_Island_at_Pier_55.jpg
 *   "At New York City 2023 050.jpg", Mike Peel, CC BY-SA 4.0 (from the
 *     north at water level: the pots and columns, the edge rising west)
 *     https://commons.wikimedia.org/wiki/File:At_New_York_City_2023_050.jpg
 *   "At New York City 2023 056 - Little Island at Pier 55 seen from Pier
 *     57.jpg", Mike Peel, CC BY-SA 4.0 (the pots' heads and stems, the
 *     paths and stairs from the north)
 *     https://commons.wikimedia.org/wiki/File:At_New_York_City_2023_056_-_Little_Island_at_Pier_55_seen_from_Pier_57.jpg
 *   "At New York City 2023 055.jpg", Mike Peel, CC BY-SA 4.0 (from Pier 57)
 *     https://commons.wikimedia.org/wiki/File:At_New_York_City_2023_055.jpg
 *   "Little Island Pier 55 NYC.JPG", Dr. Bernd Gross, CC BY-SA 4.0 (from
 *     the river, west: The Amph in its dip, the high SW corner)
 *     https://commons.wikimedia.org/wiki/File:Little_Island_Pier_55_NYC.JPG
 *   "Little Island at Pier 55, New York City, 20231001 1017 0809.jpg",
 *     Jakub Hałun, CC BY-SA 4.0 (from New Jersey, south-west)
 *     https://commons.wikimedia.org/wiki/File:Little_Island_at_Pier_55,_New_York_City,_20231001_1017_0809.jpg
 *   "Little Island at Pier 55.jpg", Praneeth Thalla, CC BY-SA 4.0 (from
 *     Pier 57, the North Bridge and the island's north edge)
 *     https://commons.wikimedia.org/wiki/File:Little_Island_at_Pier_55.jpg
 *   "Little Island Pier 55 Aug 2021 07.jpg", Epicgenius, CC BY-SA 4.0
 *     (from the South Bridge, east)
 *     https://commons.wikimedia.org/wiki/File:Little_Island_Pier_55_Aug_2021_07.jpg
 *   "Little Island Amphitheater, New York City, 20231001 1824 1523.jpg",
 *     Jakub Hałun, CC BY-SA 4.0 (The Amph's seats)
 *     https://commons.wikimedia.org/wiki/File:Little_Island_Amphitheater,_New_York_City,_20231001_1824_1523.jpg
 *
 *   Elvert Barnes, June 2021, CC BY-SA 2.0, on Flickr: "24.LittleIsland.NYC.
 *     25June2021" (the east edge's pots, their lips, slats and planting)
 *     https://www.flickr.com/photos/95413346@N00/51321452404
 *     "42.LittleIsland.NYC.25June2021" (along the South Bridge, through the
 *     arch) https://www.flickr.com/photos/95413346@N00/51321805435
 *     "72a.LittleIsland.NYC.25June2021" (columns and necks close up)
 *     https://www.flickr.com/photos/95413346@N00/51321576061
 *     "12a.LittleIsland.HRP.NYC.24June2021" (dusk: the pots lit from below)
 *     https://www.flickr.com/photos/95413346@N00/51391186969
 *
 * Style: pale concrete pots whose stepped, tilted lips make the island's
 * rolling edge; the deck in grass to just inside the lips, with a
 * weathering-steel railing (a band in the low model, slats in the detail
 * one); the Amph's seats as stepped timber rows. The deck (`grass`) and the
 * paths and gangways (`path`) are map-painted, so they match the map, and
 * the map stands OSM's trees and shrubs on them; none are baked in. The low
 * model draws the edge pots in full and the next row in as plain columns.
 * Night: the pots are lit from below; nothing else glows.
 *
 * Doubts: no photo shows the south edge well, or the ground from above. The
 * paths are draped on the ground. The rock outcrops are OSM's bare_rock, as
 * low humps. OSM's stage runs 13 m inland; it is drawn only on the bowl's
 * floor, as Gross's photo shows. The white pot lips that hold up the hills
 * inside the park (Peel 060, Gross) are not drawn, as no photo places them.
 *
 * Landings: each gangway runs on past OSM's coastline onto a slab that
 * holds its height until the map's terrain is back up at the esplanade
 * (8 m in at the South Bridge, 16 m at the North) and then sinks half a
 * metre under it, so the map's paving closes over its end. The terrain
 * turns the seawall into a ramp, set 9-15 m inland at the North Bridge,
 * and a gangway ending on the coastline would
 * end over that dip. The rest of the esplanade's dip is the terrain's, not
 * this model's.
 */
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { qf, tf } from './dc-white-house'

const BEARING = 28.6
const S = 49 // half-size of the island square, to the pots' outer lips
const NU = 11, NV = 12 // 132 pots
const PU = (2 * S) / NU, PV = (2 * S) / NV
let XB = S - 1.7, YB = S - 1.7 // the planted deck's edge, inside the lips; further in in the low model

// OSM (metres east, north of the anchor) to the model's grid frame.
const rad = (BEARING * Math.PI) / 180
const toModel = (e: number, n: number): [number, number] => [
  e * Math.cos(rad) - n * Math.sin(rad),
  e * Math.sin(rad) + n * Math.cos(rad),
]

// ------------------------------------------------------------- heights ----
const smooth = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))
const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const S_LAND = toModel(35.2, -39.0) // where the South Bridge meets the east edge
/** The South Bridge's passage: its middle, half-width, floor, and where the pots stop roofing it. */
const PASS = { y: S_LAND[1], h: 4.0, z: 3.9, x: 39.5, end: 33 }
const AMPH: [number, number] = [-46, 17.3] // the middle of the Amph's chord on the west edge (OSM way/963397721)
const AMPH_Z = 5.2, AMPH_R0 = 5, AMPH_R1 = 21.5, AMPH_HALF = (80 * Math.PI) / 180
const amphZ = (d: number) => AMPH_Z + 0.27 * Math.max(0, d - AMPH_R0)

/**
 * The ground's height above the water at known places, [x, y, z]. Round the
 * edge these are the pots' rims, read off the photos (west: Gross; north:
 * Peel 050; east: Barnes 24 and 42; south: the older New Jersey photo).
 * Inside they are estimates: what the paths climb between, the photos'
 * skylines and the published range.
 */
const GROUND: Array<[number, number, number]> = [
  // west edge, from the north
  [-49, 49, 12.7], [-49, 38, 12.4], [-49, 32, 9.6], [-49, 26.5, 6.4], [-49, 21, 4.8], [-49, 13, 4.6], [-49, 7, 5.2], [-49, 1.5, 7.2], [-49, -5, 8.6], [-49, -13, 9.4], [-49, -19, 12.2], [-49, -27, 15.0], [-49, -36, 17.4], [-49, -49, 18.8],
  // north edge, from the west
  [-38, 49, 12.5], [-25, 49, 12.3], [-12, 49, 11.8], [-7, 49, 10.2], [-1, 49, 7.2], [4, 49, 5.9], [12, 49, 5.7], [22, 49, 6.4], [35, 49, 8.0], [49, 49, 8.4],
  // east edge, from the north
  [49, 38, 7.8], [49, 27, 6.7], [49, 18, 7.4], [49, 6, 9.2], [49, -6, 10.7], [49, -17, 11.5], [49, -30, 10.0], [49, -49, 9.6],
  // south edge, from the west
  [-38, -49, 17.6], [-26, -49, 14.6], [-13, -49, 10.6], [-1, -49, 7.0], [8, -49, 5.2], [15, -49, 4.7], [22, -49, 5.3], [33, -49, 7.6],
  // the south-west hill and its overlook
  [-40, -40, 18.9], [-31, -32, 18.4], [-21, -25, 15.4], [-28, -14, 13.6], [-12, -21, 11.8], [-38, -5, 10.6], [-14, -36, 12.6], [-10, -6, 8.6],
  // behind the Amph, up to the north-west overlook
  [-24, 17, 9.8], [-26, 2, 10.0], [-18, 31, 10.2], [-30, 39, 12.2], [-10, 20, 8.0],
  // the plaza and lawn: a valley between the two bridges
  [8, 40, 5.8], [15, 8, 5.6], [2, 12, 6.2], [25, 28, 5.8], [17, -5, 5.2], [0, -9, 7.4], [30, 6, 6.6], [38, 34, 6.8], [40, 5, 8.6],
  // the south-east hill, over the passage
  [38, -7, 9.6], [28, -8, 6.6], [36, -29, 10.4], [27, -34, 9.6], [18, -30, 7.6], [4, -34, 7.4],
]
/** A thin-plate spline through GROUND. */
const spline = (() => {
  const n = GROUND.length, U = (r2: number) => (r2 < 1e-9 ? 0 : 0.5 * r2 * Math.log(r2)), N = n + 3
  const A = Array.from({ length: N }, () => new Array<number>(N + 1).fill(0))
  GROUND.forEach(([x, y, z], i) => {
    GROUND.forEach(([u, v], j) => { A[i][j] = U((x - u) ** 2 + (y - v) ** 2) })
    A[i][i] += 12 // relaxed a little, so near points don't ripple
    ;[1, x, y].forEach((c, k) => { A[i][n + k] = c; A[n + k][i] = c })
    A[i][N] = z
  })
  for (let c = 0; c < N; c++) {
    let q = c
    for (let r = c + 1; r < N; r++) if (Math.abs(A[r][c]) > Math.abs(A[q][c])) q = r
    ;[A[c], A[q]] = [A[q], A[c]]
    for (let r = 0; r < N; r++) if (r !== c) {
      const f = A[r][c] / A[c][c]
      if (f) for (let k = c; k <= N; k++) A[r][k] -= f * A[c][k]
    }
  }
  const w = A.map((r, i) => r[N] / r[i])
  return (x: number, y: number) => GROUND.reduce((h, [u, v], i) => h + w[i] * U((x - u) ** 2 + (y - v) ** 2), w[n] + w[n + 1] * x + w[n + 2] * y)
})()
/** Pot-top height above the water, within the published 4.6 to 18.9 m. */
const H = (x: number, y: number) => Math.max(4.6, Math.min(18.9, spline(x, y)))
/** How far (x, y) is inside the Amph's seating fan: 1 inside, 0 beyond 3 m out. */
function inAmph(x: number, y: number) {
  const r = Math.hypot(x - AMPH[0], y - AMPH[1]), a = Math.abs(Math.atan2(y - AMPH[1], x - AMPH[0]))
  const out = Math.max(r - AMPH_R1, (a - AMPH_HALF) * r, 0)
  return 1 - smooth(out / 3)
}
/** The cutting the South Bridge runs into past the pots over it: 1 on its floor, 0 outside. */
function inPass(x: number, y: number) {
  if (x > PASS.x + 0.01) return 0
  const along = smooth((x - 20) / 12)
  return along * (1 - smooth((Math.abs(y - PASS.y) - 3.6) / 4.5))
}
/** The nearest point of a wall to (x, y): signed distance (left of its run positive), and whether it is abreast of it. */
function wallSide(x: number, y: number, pts: Array<[number, number]>) {
  let best = 1e9, side = 0
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], dx = bx - ax, dy = by - ay
    const t = clamp01(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))
    const d = Math.hypot(x - ax - t * dx, y - ay - t * dy)
    if (d < best) { best = d; side = Math.sign(dx * (y - ay) - dy * (x - ax)) }
  }
  return best * side
}
/** Which side of each wall is uphill: +1 left of its run. */
let uphill: number[] | null = null
/** The banks at the retaining walls: the ground stands higher behind each and lower before it. */
function terraces(x: number, y: number) {
  uphill ??= WALLS.map(([, , pts]) => {
    let up = 0
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay) || 1
      const mx = (ax + bx) / 2, my = (ay + by) / 2, nx = -(by - ay) / l, ny = (bx - ax) / l
      up += l * (spline(mx + 4 * nx, my + 4 * ny) - spline(mx - 4 * nx, my - 4 * ny))
    }
    return Math.sign(up) || 1
  })
  let h = 0
  WALLS.forEach(([, wh, pts], i) => {
    const d = wallSide(x, y, pts) * uphill![i], a = Math.abs(d)
    if (a < 7) h += (wh / 2) * 0.8 * Math.sign(d) * Math.min(1, a / 0.7) * (1 - a / 7) ** 2
  })
  return h
}
/** The planted surface: soil over the pots, the Amph's bowl and the South Bridge's cutting taken out of it. */
function Z(x: number, y: number) {
  const edge = smooth(Math.min(XB - Math.abs(x), YB - Math.abs(y)) / 7)
  let z = Math.max(4.4, spline(x, y) + 0.35 + edge * terraces(x, y))
  const a = inAmph(x, y)
  z = z * (1 - a) + (amphZ(Math.hypot(x - AMPH[0], y - AMPH[1])) - 0.8) * a
  const p = inPass(x, y)
  return z * (1 - p) + (PASS.z - 0.12) * p
}

// OSM footways and steps on the deck (way id, kind, width in m, points in the model frame). Widths estimated
// from the photos: 2.8 m for the long main paths, 2 m for the rest, 2.6 m for stairs, 1.6 m for boardwalks.
const PATHS: Array<[string, "path" | "wood" | "steps", number, Array<[number, number]>]> = [
  ['1023764870', 'path', 2.8, [[18.1, 6.3], [19.1, 8.4], [21.8, 11.9], [24.9, 14.5], [30.4, 18.0], [33.6, 20.7], [34.6, 23.5], [34.3, 26.2], [32.9, 29.1], [30.8, 32.7], [27.2, 35.6], [22.5, 36.6], [9.3, 34.5], [4.7, 33.6], [2.6, 33.2], [-2.3, 32.3]]],
  ['1023764871', 'path', 2.0, [[-17.8, 24.9], [-19.3, 24.2]]],
  ['1023764872', 'path', 2.0, [[-18.4, 30.5], [-18.6, 31.6]]],
  ['1023764874', 'path', 2.0, [[-5.7, 40.1], [-3.7, 40.0], [-2.6, 39.7], [-1.8, 39.3], [-0.5, 38.3], [0.7, 36.6], [2.6, 33.2]]],
  ['1023764875', 'path', 2.0, [[-32.0, 36.6], [-34.3, 36.1]]],
  ['1023764877', 'wood', 1.6, [[15.9, -19.6], [17.5, -19.8], [19.0, -19.7], [20.7, -18.8], [22.4, -17.6], [23.5, -16.2]]],
  ['1023825263', 'path', 2.0, [[-19.3, 24.2], [-22.5, 22.8], [-23.8, 22.2]]],
  ['1023825264', 'steps', 2.6, [[-17.8, 24.9], [-16.7, 25.4]]],
  ['1023876981', 'path', 2.0, [[14.8, -32.3], [16.2, -32.3], [17.5, -32.3]]],
  ['1023876982', 'path', 2.0, [[16.4, -37.1], [16.6, -38.2], [16.7, -39.2], [17.2, -40.0], [18.1, -41.0], [18.7, -42.5], [18.8, -44.0], [18.4, -45.5]]],
  ['1023876992', 'wood', 1.6, [[-5.5, -23.7], [-4.3, -21.9]]],
  ['1023876993', 'path', 2.0, [[-13.6, -31.0], [-12.3, -31.0]]],
  ['1023876994', 'path', 2.0, [[-34.3, 36.1], [-36.0, 35.7], [-37.0, 36.6]]],
  ['1023876995', 'path', 2.0, [[0.6, -32.4], [3.0, -31.9]]],
  ['1023876998', 'wood', 1.6, [[-43.8, -28.9], [-43.0, -28.4]]],
  ['1023876999', 'wood', 1.6, [[-43.5, -37.2], [-44.3, -36.4]]],
  ['1023877000', 'wood', 1.6, [[-9.9, -42.1], [-8.8, -41.4]]],
  ['1023877001', 'wood', 1.6, [[-23.8, -35.7], [-22.9, -36.1], [-22.2, -36.8], [-21.7, -37.9]]],
  ['1023877002', 'steps', 2.6, [[-23.8, 22.2], [-28.8, 20.4]]],
  ['1023877003', 'path', 2.0, [[-28.8, 20.4], [-28.9, 17.3], [-28.9, 14.1]]],
  ['1023877004', 'steps', 2.6, [[-28.9, 14.1], [-23.6, 12.3]]],
  ['1023877005', 'steps', 2.6, [[-28.9, 17.3], [-32.8, 17.2]]],
  ['1023877006', 'steps', 2.6, [[-32.2, 25.9], [-29.8, 29.6]]],
  ['1023877007', 'steps', 2.6, [[-31.8, 8.1], [-29.8, 4.9]]],
  ['1023877010', 'steps', 2.6, [[-44.3, 12.6], [-44.3, 4.1]]],
  ['1023877011', 'steps', 2.6, [[-44.2, 22.7], [-44.3, 30.5]]],
  ['1023877012', 'path', 2.0, [[-44.3, 30.5], [-44.2, 32.3], [-34.8, 32.4], [-31.7, 32.0], [-29.9, 31.3], [-29.0, 30.8], [-28.1, 30.4], [-26.3, 28.9], [-25.0, 27.3], [-23.7, 25.4], [-22.5, 22.8]]],
  ['1023877013', 'path', 2.0, [[-29.8, 29.6], [-29.0, 30.8]]],
  ['1023877014', 'path', 2.0, [[-44.3, 4.1], [-44.2, 2.0], [-34.7, 1.8], [-32.7, 2.0], [-30.7, 2.7], [-29.0, 3.5], [-29.8, 4.9]]],
  ['1023877015', 'path', 2.0, [[-29.0, 3.5], [-27.6, 1.4]]],
  ['1023877016', 'path', 2.0, [[-23.6, 12.3], [-19.3, 10.8]]],
  ['1023877019', 'path', 2.8, [[-5.7, 40.1], [-37.1, 40.2], [-39.2, 39.9], [-41.3, 39.3], [-43.6, 37.8], [-45.5, 35.6], [-46.9, 33.0], [-47.7, 30.5]]],
  ['1023877020', 'path', 2.0, [[-47.7, 30.5], [-47.7, 29.7], [-47.7, 22.6], [-47.7, 21.1], [-47.8, 13.3], [-47.8, 12.5], [-47.8, 4.9], [-47.8, 4.1]]],
  ['1023877022', 'path', 2.0, [[-47.8, 13.3], [-44.3, 13.3], [-37.9, 13.3], [-36.5, 13.2], [-35.5, 13.7], [-34.4, 14.7], [-33.6, 15.5], [-33.5, 17.2], [-33.6, 18.8], [-34.5, 19.9], [-35.5, 20.8], [-36.4, 21.2], [-37.7, 21.3], [-44.2, 21.2], [-47.7, 21.1]]],
  ['1023877023', 'path', 2.0, [[-32.8, 17.2], [-33.5, 17.2]]],
  ['1023877024', 'path', 2.0, [[-44.3, 12.6], [-44.3, 13.3]]],
  ['1023877025', 'path', 2.0, [[-44.2, 21.2], [-44.2, 22.7]]],
  ['1023877026', 'path', 2.0, [[-37.7, 21.3], [-37.7, 22.8]]],
  ['1023877027', 'path', 2.0, [[-37.9, 13.3], [-37.9, 12.7]]],
  ['1023877028', 'steps', 2.6, [[-37.9, 12.7], [-37.8, 7.9]]],
  ['1023877029', 'steps', 2.6, [[-37.7, 22.8], [-37.6, 26.3]]],
  ['1023877030', 'path', 2.0, [[-34.4, 14.7], [-31.0, 9.5]]],
  ['1023877031', 'path', 2.0, [[-34.5, 19.9], [-30.9, 24.9]]],
  ['1187697663', 'wood', 1.6, [[-43.5, -37.2], [-44.4, -38.1], [-45.2, -39.2], [-45.5, -40.5], [-45.4, -42.2], [-44.6, -44.2], [-43.2, -46.3]]],
  ['1234760704', 'path', 2.0, [[14.8, -32.3], [7.1, -31.9]]],
  ['833335532', 'path', 2.8, [[8.2, 47.2], [8.3, 40.4], [8.5, 38.3], [8.9, 36.2], [9.3, 34.5], [14.7, 10.0], [15.0, 7.4], [15.4, 4.9], [15.6, 2.2], [15.8, -0.9], [16.3, -3.7], [17.0, -6.4], [18.4, -9.7], [20.1, -12.6], [21.9, -15.0], [23.5, -16.2], [25.0, -16.9], [26.7, -17.3], [32.3, -17.4]]],
  ['975459588', 'path', 2.8, [[15.0, 7.4], [16.1, 7.4], [17.0, 7.0], [18.1, 6.3], [19.0, 4.8], [20.0, 2.5], [20.7, 0.8], [21.6, -1.0], [22.7, -2.5], [23.6, -3.4], [24.6, -3.8], [25.8, -3.9], [26.9, -3.3], [27.9, -2.5], [28.1, -1.3], [28.0, -0.3], [26.3, 2.8], [25.8, 4.0], [25.7, 5.3], [26.3, 6.9], [27.2, 8.0], [28.4, 9.2], [30.5, 10.8], [34.7, 13.4], [36.4, 14.4], [38.4, 15.3], [40.6, 15.9], [42.3, 15.8], [43.7, 15.1], [44.5, 13.9], [44.9, 12.7], [44.8, 11.6], [44.1, 10.3], [42.7, 9.2], [40.4, 8.5], [37.9, 8.3], [35.9, 8.3], [34.9, 8.0], [33.7, 7.3], [33.2, 6.5], [33.0, 5.4], [33.3, 4.2], [34.4, 3.1], [35.6, 2.6], [37.3, 2.9], [39.7, 3.7], [41.3, 4.1], [42.6, 4.3], [43.8, 3.8], [44.5, 2.8], [45.1, 1.4], [44.7, 0.0], [43.9, -0.8], [42.5, -1.3], [40.3, -1.3], [38.4, -1.0], [36.7, -1.2], [35.5, -1.7], [34.5, -2.6], [34.3, -3.7], [34.5, -5.0], [35.3, -6.1], [36.6, -6.7], [37.9, -6.6], [40.1, -5.8], [41.7, -5.5], [43.1, -5.6], [44.2, -6.3], [44.7, -7.2], [45.2, -8.7], [45.4, -10.2], [45.6, -18.2], [45.1, -21.2], [44.6, -22.5], [43.6, -23.7], [42.2, -24.9], [40.5, -26.0], [38.9, -26.6], [37.7, -26.4]]],
  ['975459589', 'steps', 2.6, [[18.5, -36.7], [22.4, -34.6], [22.8, -34.0], [26.1, -28.7], [31.7, -27.4], [34.8, -25.4], [37.7, -26.4]]],
  ['975459590', 'path', 2.8, [[15.0, 7.4], [10.7, 6.9], [9.6, 6.8], [7.9, 6.8], [6.2, 7.2], [5.2, 7.7], [4.3, 8.4], [3.5, 9.5], [2.2, 11.8], [1.0, 13.8], [0.0, 15.0], [-1.3, 15.6], [-2.9, 15.7], [-4.4, 15.1], [-5.6, 13.9], [-6.5, 12.3], [-6.6, 10.5], [-6.3, 8.8], [-5.5, 6.2], [-5.1, 3.1], [-5.2, 1.0], [-5.4, -0.1], [-6.1, -1.1], [-7.4, -2.4], [-9.2, -3.3], [-11.1, -3.5], [-13.2, -3.2], [-20.8, -1.6], [-24.2, -0.9], [-25.7, -0.3], [-27.0, 0.5], [-27.6, 1.4], [-31.3, -0.6], [-34.6, -2.0], [-38.9, -3.7], [-41.9, -4.7], [-42.8, -5.5], [-43.0, -6.6], [-42.7, -8.0], [-41.9, -9.1], [-40.8, -9.8], [-39.5, -9.9], [-37.5, -8.8], [-33.6, -6.7], [-31.5, -6.1], [-29.8, -6.1], [-28.0, -6.6], [-26.1, -7.9], [-18.2, -14.3], [-15.5, -16.2], [-12.2, -18.0], [-7.1, -20.4], [-4.3, -21.9], [-3.1, -23.3], [-2.2, -25.0], [-1.4, -26.7], [-0.8, -28.6], [0.6, -32.4], [1.1, -34.9], [1.5, -36.7], [1.3, -38.4], [0.7, -40.0], [-0.3, -41.2], [-2.0, -42.4], [-4.0, -43.1], [-5.8, -43.2], [-7.4, -42.6], [-8.8, -41.4], [-9.9, -39.6], [-10.9, -37.7], [-11.9, -35.6], [-12.8, -33.4], [-13.6, -31.0], [-14.6, -29.2], [-16.2, -27.5], [-17.9, -25.9], [-19.4, -24.7], [-22.3, -22.9], [-27.5, -19.5], [-30.5, -17.9], [-32.2, -17.1], [-33.6, -17.0], [-35.6, -17.1], [-37.3, -17.4], [-39.0, -17.9], [-40.3, -18.6], [-41.9, -19.6], [-43.3, -20.9], [-44.2, -22.3], [-44.3, -23.8], [-43.9, -25.5], [-43.4, -27.1], [-43.0, -28.4], [-40.7, -30.2], [-39.2, -30.7], [-30.5, -29.0], [-28.9, -28.8], [-27.8, -28.9], [-26.9, -29.3], [-26.1, -30.0], [-24.8, -32.4], [-24.0, -34.4], [-23.8, -35.7], [-24.9, -39.5], [-25.8, -41.2], [-27.3, -42.6], [-28.5, -43.2], [-30.4, -43.1], [-32.2, -42.3], [-38.1, -38.3], [-39.6, -37.3], [-41.0, -36.8], [-42.4, -36.8], [-43.5, -37.2]]],
  ['975459591', 'steps', 2.6, [[-9.9, -42.1], [-12.6, -44.2], [-15.8, -40.6], [-19.8, -43.6], [-21.7, -37.9]]],
  ['975459592', 'path', 2.0, [[-13.6, -31.0], [-18.1, -33.2], [-19.8, -30.3]]],
  ['975459593', 'steps', 2.6, [[-5.5, -23.7], [-7.6, -26.8], [-6.9, -30.6], [-12.3, -31.0]]],
  ['975459594', 'steps', 2.6, [[15.9, -19.6], [10.4, -18.3], [9.8, -20.8], [10.5, -21.0], [12.2, -21.5], [12.9, -21.6], [11.7, -25.5], [9.2, -24.8], [5.5, -31.3], [3.0, -31.9]]],
  ['975459595', 'path', 2.0, [[18.5, -36.7], [16.4, -37.1], [17.1, -33.4], [17.5, -32.3], [17.8, -31.5], [19.7, -28.2], [26.7, -17.3]]],
  ['975459597', 'path', 2.8, [[-27.6, 1.4], [-25.8, 2.7], [-23.5, 4.8], [-21.5, 7.0], [-19.8, 9.6], [-19.3, 10.8], [-18.5, 12.6], [-17.8, 16.1], [-17.8, 17.5], [-18.4, 21.1], [-19.3, 24.2], [-20.9, 27.3], [-22.4, 29.5], [-24.3, 31.4], [-26.6, 33.1], [-28.8, 34.4], [-30.9, 35.4], [-31.8, 36.1], [-32.0, 36.6], [-31.8, 36.9], [-31.3, 37.2], [-30.3, 37.5], [-27.1, 38.4], [-25.8, 38.4], [-24.5, 37.7], [-23.5, 37.0], [-22.8, 35.9], [-21.0, 33.4], [-19.8, 32.3], [-18.6, 31.6], [-17.6, 31.8], [-16.2, 32.4], [-15.0, 33.1], [-14.4, 34.2], [-14.5, 35.4], [-15.0, 36.7], [-15.9, 37.5], [-19.1, 39.2], [-20.2, 39.9], [-21.2, 40.8], [-22.6, 42.4], [-23.9, 43.6], [-25.1, 44.0], [-26.0, 44.0], [-27.7, 43.7], [-30.4, 42.9], [-32.7, 42.7], [-34.4, 43.2], [-43.6, 46.7], [-44.5, 44.4], [-42.1, 42.7]]],
  ['975459598', 'steps', 2.6, [[-37.0, 36.6], [-42.0, 36.7], [-41.2, 37.8], [-39.8, 39.9], [-39.3, 40.7], [-42.1, 42.7]]],
  ['975459599', 'steps', 2.6, [[-43.8, -28.9], [-45.7, -31.1], [-46.6, -33.6], [-44.3, -36.4]]],
  ['975459600', 'steps', 2.6, [[-2.3, 32.3], [-5.7, 31.8], [-8.6, 28.6], [-14.4, 27.7], [-15.0, 26.8], [-17.9, 28.2], [-18.4, 30.5]]],
  ['975459601', 'wood', 1.6, [[-15.0, 26.8], [-15.7, 25.9], [-16.7, 25.4]]],
]
// OSM barrier=retaining_wall (way id, height in m: OSM where tagged, else 1.5 estimated, points).
const WALLS: Array<[string, number, Array<[number, number]>]> = [
  ['1023764873', 4.0, [[-1.1, 36.8], [-2.5, 37.9], [-3.7, 38.5], [-5.0, 38.7], [-5.7, 38.7], [-5.7, 40.1], [-5.8, 41.5], [-3.9, 41.5], [-2.1, 41.0], [-1.0, 40.5], [-0.2, 39.8], [1.0, 38.4]]],
  ['1023876984', 2.0, [[26.1, -32.4], [29.9, -30.0], [32.7, -34.3], [35.9, -34.4]]],
  ['1023876985', 1.5, [[29.7, 5.5], [32.4, 0.2], [30.3, -4.6], [27.7, -8.7], [30.4, -12.9], [32.3, -17.4], [30.0, -21.7], [27.7, -26.0], [23.9, -26.1], [18.6, -33.8]]],
  ['1023876986', 2.0, [[4.1, -47.1], [6.4, -43.1], [10.5, -43.0]]],
  ['1023876987', 4.0, [[2.4, -45.4], [4.4, -42.1], [10.5, -39.0], [12.0, -36.8], [15.2, -35.4], [14.8, -32.3], [14.6, -31.2], [16.6, -29.4]]],
  ['1023876988', 2.0, [[-14.6, 29.9], [-11.6, 30.8], [-10.5, 33.9], [-5.6, 35.3], [-5.7, 38.7]]],
  ['1023876989', 2.0, [[36.0, 38.4], [38.1, 37.8], [39.7, 36.7], [40.7, 35.4], [41.2, 33.8], [41.6, 32.3]]],
  ['1023876996', 3.0, [[-14.2, -37.2], [-15.9, -34.4], [-19.8, -34.5], [-22.3, -30.4], [-24.4, -26.0], [-28.1, -25.9], [-30.9, -21.5], [-34.5, -23.2]]],
  ['1023876997', 3.0, [[-34.9, -10.6], [-39.4, -12.8], [-43.5, -15.3], [-47.5, -12.8], [-48.6, -13.2]]],
  ['1023877017', 1.5, [[-33.3, 14.3], [-30.5, 10.2], [-31.0, 9.5], [-31.3, 9.1], [-31.5, 8.8], [-34.4, 13.2]]],
  ['1023877018', 1.5, [[-34.0, 21.8], [-31.6, 25.4], [-31.5, 25.7], [-30.9, 24.9], [-30.4, 24.3], [-33.1, 20.4]]],
]
// OSM natural=bare_rock outcrops.
const ROCKS: Array<Array<[number, number]>> = [
  [[21.8, 2.3], [21.5, 3.2], [21.5, 4.3], [22.3, 5.7], [22.6, 5.4], [23.5, 4.2], [24.0, 3.3], [24.9, 3.6], [25.0, 2.8], [25.5, 1.6], [24.5, 1.0], [24.1, 1.1], [23.8, 1.6], [23.3, 2.6], [22.9, 2.5]], // way/1234760718
  [[-22.2, -20.9], [-20.3, -22.1], [-19.8, -21.9], [-18.8, -22.3], [-17.9, -21.4], [-18.2, -20.6], [-18.5, -19.7], [-18.8, -18.9], [-18.8, -18.2], [-18.0, -17.7], [-17.4, -17.3], [-16.7, -16.9], [-19.4, -14.8], [-20.2, -15.3], [-20.9, -15.8], [-21.4, -16.6], [-22.0, -17.7], [-22.3, -18.9]], // way/1234760727
  [[36.1, 12.8], [34.8, 12.1], [35.1, 11.1], [35.3, 10.4], [35.4, 9.7], [36.8, 9.9], [36.7, 11.1], [36.4, 12.2]], // way/1234760730
]
// OSM shop=kiosk buildings.
const KIOSKS: Array<Array<[number, number]>> = [
  [[39.1, 31.7], [40.0, 27.0], [42.3, 27.4], [41.4, 32.1]], // way/1234760719
  [[33.4, 37.6], [36.6, 34.3], [38.1, 35.7], [34.9, 39.1]], // way/1234760720
  [[22.2, 43.0], [22.3, 40.5], [27.3, 40.8], [27.2, 43.3]], // way/1234760721
]
// OSM building "FOH Ops", behind the top of the Amph.
const FOH: Array<Array<[number, number]>> = [
  [[-23.0, 20.6], [-23.0, 13.6], [-22.8, 13.3], [-22.5, 13.1], [-21.2, 13.1], [-20.4, 13.2], [-20.0, 13.5], [-19.6, 14.4], [-19.3, 16.1], [-19.3, 17.8], [-19.6, 19.5], [-19.9, 20.4], [-20.3, 20.8], [-20.8, 21.2], [-22.7, 21.0], [-22.9, 20.8]], // way/1023764876
]
// OSM leisure=bleachers: the Glade's seating.
const BLEACHERS: Array<Array<[number, number]>> = [
  [[18.3, -38.7], [20.1, -37.5], [21.9, -40.4], [22.2, -41.1], [22.3, -42.0], [22.1, -46.1], [19.2, -46.7], [19.8, -45.5], [20.1, -43.7], [20.1, -42.2], [19.7, -40.9], [19.0, -39.9]], // way/1023876983
]
// OSM amenity=stage: the Amph's stage.
const STAGE: Array<Array<[number, number]>> = [
  [[-43.4, 22.7], [-38.3, 22.8], [-37.7, 22.8], [-36.9, 22.8], [-35.5, 22.8], [-34.8, 22.5], [-34.0, 21.8], [-33.1, 20.4], [-32.7, 19.8], [-32.6, 17.9], [-32.6, 16.8], [-32.7, 15.3], [-33.3, 14.3], [-34.4, 13.2], [-35.3, 12.8], [-37.1, 12.7], [-37.9, 12.7], [-38.6, 12.7], [-43.5, 12.6], [-44.3, 12.6], [-45.1, 12.6], [-47.8, 12.5], [-49.8, 12.6], [-51.1, 17.6], [-49.7, 21.9], [-49.9, 22.5], [-47.7, 22.6], [-45.0, 22.6], [-44.2, 22.7]], // way/1234760723
]
// OSM The Amph (amenity=theatre).
const AMPH_OUTLINE: Array<Array<[number, number]>> = [
  [[-45.0, 30.5], [-44.3, 30.5], [-43.4, 30.6], [-42.8, 30.6], [-35.9, 30.8], [-34.3, 30.9], [-30.5, 29.8], [-29.8, 29.6], [-29.3, 29.1], [-25.0, 23.7], [-24.2, 22.7], [-23.8, 22.2], [-23.8, 21.7], [-23.6, 13.0], [-23.6, 12.3], [-24.0, 11.8], [-25.0, 10.6], [-29.1, 5.7], [-29.8, 4.9], [-30.3, 4.8], [-34.4, 4.1], [-42.9, 4.1], [-43.6, 4.0], [-44.3, 4.1], [-45.1, 4.0], [-45.1, 12.6], [-45.0, 22.6]], // way/963397721
]

/** Signed area in plan: positive counter-clockwise from above. */
const area2 = (pts: Array<[number, number]>) => pts.reduce((a, p, i) => { const q = pts[(i + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const ccw = (pts: Array<[number, number]>) => (area2(pts) >= 0 ? pts : [...pts].reverse())
const centroid = (pts: Array<[number, number]>): [number, number] => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length]
function inPoly(x: number, y: number, pts: Array<[number, number]>) {
  let c = false
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++)
    if ((pts[i][1] > y) !== (pts[j][1] > y) && x < ((pts[j][0] - pts[i][0]) * (y - pts[i][1])) / (pts[j][1] - pts[i][1]) + pts[i][0]) c = !c
  return c
}
/** A polyline resampled no more than `step` apart, keeping its corners. */
function densify(pts: Array<[number, number]>, step: number): Array<[number, number]> {
  const out: Array<[number, number]> = [pts[0]]
  for (let i = 1; i < pts.length; i++) {
    const [a, b] = [pts[i - 1], pts[i]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step))
    for (let k = 1; k <= n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n])
  }
  return out
}

// --------------------------------------------------------------- parts ----
type Mats = { pot: Part; plant: Part; steel: Part; amph: Part; walk: Part; rock: Part }

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** A round ring, counter-clockwise from above. */
function ring(cx: number, cy: number, r: number, z: number, seg: number): V3[] {
  return Array.from({ length: seg }, (_, k): V3 => {
    const a = (2 * Math.PI * (k + 0.5)) / seg
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
  })
}

/** OSM's outline scallops between about 47.5 and 50.2 m from the middle: a pot's lip bows out by BOW between its corners. */
const SI = S - 1.4, BOW = 2.5
type Pot = { cx: number; cy: number; edge: boolean; cell: Array<[number, number]> }
/**
 * The pots in plan. The real ones are five-sided tiles of a Cairo-like
 * pattern: along the edge a wide head with its column set back alternates
 * with a narrower one nearer the water. A 11 x 12 grid with its rows and
 * columns shifted by turns, and the ground split between the nearest
 * columns, gives that pattern and the published 132.
 */
const POTS: Pot[] = (() => {
  const rnd = rng(132), site: Array<{ x: number; y: number; edge: boolean }> = []
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) {
    const edge = i === 0 || i === NU - 1 || j === 0 || j === NV - 1
    let x = -S + PU * (i + 0.5) + 1.15 * (j % 2 ? 1 : -1) + (rnd() - 0.5) * 0.7
    let y = -S + PV * (j + 0.5) + 1.15 * (i % 2 ? 1 : -1) + (rnd() - 0.5) * 0.7
    // Two pots meet over the South Bridge, a column either side of it (Barnes 42).
    if (x > 28 && Math.abs(y - PASS.y) < 5) y = PASS.y + (y > PASS.y - 0.6 ? 4.7 : -4.7)
    site.push({ x, y, edge })
  }
  return site.map((p) => {
    let c: Array<[number, number]> = [[-SI, -SI], [SI, -SI], [SI, SI], [-SI, SI]]
    for (const q of site) {
      if (q === p || Math.hypot(q.x - p.x, q.y - p.y) > 26) continue
      const nx = q.x - p.x, ny = q.y - p.y, l = Math.hypot(nx, ny), d = (nx * (p.x + q.x)) / 2 + (ny * (p.y + q.y)) / 2 - 0.14 * l
      const out: Array<[number, number]> = []
      c.forEach((a, k) => {
        const b = c[(k + 1) % c.length], sa = nx * a[0] + ny * a[1] - d, sb = nx * b[0] + ny * b[1] - d
        if (sa <= 0) out.push(a)
        if (sa * sb < 0) { const t = sa / (sa - sb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
      })
      c = out
    }
    c = c.filter((a, k) => { const b = c[(k + 1) % c.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.5 })
    // Each lip on the water bows out a little, the scallops of OSM's outline.
    const cell: Array<[number, number]> = []
    c.forEach((a, k) => {
      const b = c[(k + 1) % c.length]
      cell.push(a)
      for (const ax of [0, 1]) if (Math.abs(a[ax]) > SI - 0.01 && Math.abs(a[ax] - b[ax]) < 0.01) {
        for (const f of [0.22, 0.5, 0.78]) {
          const m: [number, number] = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
          m[ax] += Math.sign(m[ax]) * BOW * (1 - (2 * f - 1) ** 2)
          cell.push(m)
        }
      }
    })
    return { cx: p.x, cy: p.y, edge: p.edge, cell }
  })
})()
/** `n` points round a cell, seen from the column, its corners rounded a little; all rings share the same bearings. */
function cellRing(q: Pot, n: number): Array<[number, number]> {
  const hit = (a: number) => {
    const dx = Math.cos(a), dy = Math.sin(a)
    let best = 1e9
    q.cell.forEach((p, k) => {
      const r = q.cell[(k + 1) % q.cell.length], ex = r[0] - p[0], ey = r[1] - p[1], det = dx * ey - dy * ex
      if (Math.abs(det) < 1e-9) return
      const t = ((p[0] - q.cx) * ey - (p[1] - q.cy) * ex) / det, u = ((p[0] - q.cx) * dy - (p[1] - q.cy) * dx) / det
      if (t > 0 && u >= -1e-6 && u <= 1 + 1e-6) best = Math.min(best, t)
    })
    return best
  }
  // The cell's own corners first, then the widest gaps halved until there are n.
  const an = q.cell.map((p) => Math.atan2(p[1] - q.cy, p[0] - q.cx)).sort((a, b) => a - b)
  while (an.length > n) {
    let k = 0, g = 9
    an.forEach((a, i) => { const d = (an[(i + 1) % an.length] - a + 2 * Math.PI) % (2 * Math.PI); if (d < g) { g = d; k = i } })
    an.splice(k, 1)
  }
  while (an.length < n) {
    let k = 0, g = 0
    an.forEach((a, i) => { const d = (an[(i + 1) % an.length] - a + 2 * Math.PI) % (2 * Math.PI); if (d > g) { g = d; k = i } })
    an.splice(k + 1, 0, an[k] + g / 2)
  }
  return an.map((a) => { const r = hit(a) * 0.985; return [Math.cos(a) * r, Math.sin(a) * r] })
}

/** `Part.loft`, smooth-shaded: each corner's normal from its ring and profile neighbours. */
function smoothLoft(p: Part, rings: V3[][], skip?: (k: number, i: number) => boolean) {
  const n = rings[0].length
  const N = rings.map((r, k) => r.map((_, i) => {
    const t = sub(r[(i + 1) % n], r[(i + n - 1) % n])
    const u = sub(rings[Math.min(k + 1, rings.length - 1)][i], rings[Math.max(k - 1, 0)][i])
    return cross(t, u)
  }))
  for (let k = 0; k < rings.length - 1; k++)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      if (skip?.(k, i)) continue
      const a = rings[k][i], b = rings[k][j], c = rings[k + 1][j], d = rings[k + 1][i]
      p.tri(a, b, c, [0, 0], [0, 0], [0, 0], [N[k][i], N[k][j], N[k + 1][j]])
      p.tri(a, c, d, [0, 0], [0, 0], [0, 0], [N[k][i], N[k + 1][j], N[k + 1][i]])
    }
}

/**
 * One tulip (Barnes 24 and 72, Peel 050): a round column that opens in one
 * curve into a deep bowl, and an upright lip whose rim is a tilted plane
 * following the ground, so that neighbours step up a hill. See the header
 * for the measured ratios. The low model's are bolder, to hold at 200 px.
 */
const SHAPE = {
  fine: { col: 0.6, head: 6.6, lip: 0.86 },
  low: { col: 0.85, head: 7.4, lip: 0.72 },
}
function pot(p: Part, q: Pot, seg: number, lod: keyof typeof SHAPE, jitter: number) {
  const { col: COL, head, lip } = SHAPE[lod], prof = HEAD[q.edge ? lod : 'inner']
  const e = 1.5, gx = (H(q.cx + e, q.cy) - H(q.cx - e, q.cy)) / (2 * e), gy = (H(q.cx, q.cy + e) - H(q.cx, q.cy - e)) / (2 * e)
  const pts = cellRing(q, seg)
  const g = Math.min(1, 0.75 / (Math.hypot(gx, gy) || 1)) * 0.9
  let top = H(q.cx, q.cy) + jitter
  const rim = pts.map(([x, y]) => g * (gx * x + gy * y))
  // Inside the island the rims stay under the soil.
  if (!q.edge) top = Math.min(top, ...pts.map(([x, y], k) => Z(q.cx + x * 0.95, q.cy + y * 0.95) - 0.5 - rim[k]))
  if (!q.edge && q.cx > 24 && Math.abs(q.cy - PASS.y) < 10) { rim.fill(0); top = Math.min(top, PASS.z - 0.8) } // under the cutting's floor
  top = Math.max(top, 2.2 - Math.min(...rim))
  const roof = (x: number) => (q.cx > PASS.x && Math.abs(q.cy - PASS.y) < 9 ? Math.max(x, PASS.x + 1) : x) // over the passage, not down into its cutting
  // An edge pot's inland side dips under the soil: only its lip on the water shows.
  const inland = pts.map(([x, y]) => Math.abs(q.cx + x) < XB - 0.3 && Math.abs(q.cy + y) < YB - 0.3)
  pts.forEach(([x, y], k) => { if (q.edge && inland[k]) rim[k] = Math.min(rim[k], ...[0.7, 0.85, 1].map((f) => Z(roof(q.cx + x * f), q.cy + y * f) - 0.9 - top)) })
  const D = Math.min(top - 0.3, head)
  const rings = prof.map(([t, f]) => pts.map(([x, y], k): V3 => {
    const l = Math.hypot(x, y), r = COL + (l - COL) * f, tilt = rim[k] * smooth(1 - t / 0.85)
    return [q.cx + (x / l) * r, q.cy + (y / l) * r, Math.max(0.05, top - D * t + tilt)]
  }))
  rings.unshift(pts.map(([x, y]): V3 => { const l = Math.hypot(x, y); return [q.cx + (x / l) * COL, q.cy + (y / l) * COL, 0] }))
  // Far off, the inland side of a bowl, behind the lip and under the soil, is left out.
  smoothLoft(p, rings, lod === 'low' ? (k, i) => k >= rings.length - 3 && inland[i] && inland[(i + 1) % seg] : undefined)
  if (!q.edge) return
  // The lip's top and its inner face, down into the soil.
  const out = rings[rings.length - 1], inn = out.map((v): V3 => [q.cx + (v[0] - q.cx) * lip, q.cy + (v[1] - q.cy) * lip, v[2]])
  for (let k = 0; k < seg; k++) {
    const j = (k + 1) % seg, m = out[k], face: V3 = [q.cx - m[0], q.cy - m[1], 0]
    if (inland[k] && inland[j]) continue
    qf(p, out[k], out[j], inn[j], inn[k], [0, 0, 1])
    if (lod === 'low') continue // the soil hides the inner face from far off
    const lo = (v: V3): V3 => [q.cx + (v[0] - q.cx) * (lip - 0.1), q.cy + (v[1] - q.cy) * (lip - 0.1), v[2] - 1.6]
    qf(p, inn[k], inn[j], lo(inn[j]), lo(inn[k]), [face[0], face[1], 6])
  }
}
/** Down the head from the rim: share of its depth, share of its half-width past the column's. */
const HEAD: Record<'low' | 'fine' | 'inner', Array<[number, number]>> = {
  low: [[1, 0], [0.74, 0.22], [0.52, 0.66], [0.27, 1], [0, 1]],
  fine: [[1, 0], [0.88, 0.07], [0.75, 0.2], [0.63, 0.4], [0.52, 0.64], [0.4, 0.86], [0.27, 0.98], [0, 1]],
  inner: [[1, 0], [0.75, 0.2], [0.52, 0.64], [0.27, 0.98], [0, 1]],
}

/** A deck slab along a straight leg, top rising from za to zb, with a column pair every `step`. */
function gangway(M: Mats, a: [number, number], b: [number, number], w: number, za: number, zb: number, detail: boolean) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy)
  const ux = dx / L, uy = dy / L, nx = -uy * (w / 2), ny = ux * (w / 2)
  const T = 1.0
  const P = (s: number, side: number, z: number): V3 => [a[0] + ux * s + nx * side, a[1] + uy * s + ny * side, z]
  const zt = (s: number) => za + ((zb - za) * s) / L
  // The walking surface is the map's path, so the gangway carries the
  // promenade's path out to the island in the map's own colour. Its edges
  // stay concrete: six materials is the budget.
  qf(M.walk, P(0, -1, zt(0)), P(L, -1, zt(L)), P(L, 1, zt(L)), P(0, 1, zt(0)), [0, 0, 1])
  qf(M.pot, P(0, -1, zt(0) - T), P(L, -1, zt(L) - T), P(L, 1, zt(L) - T), P(0, 1, zt(0) - T), [0, 0, -1])
  for (const side of [-1, 1]) {
    const o: V3 = [nx * side, ny * side, 0]
    qf(M.pot, P(0, side, zt(0) - T), P(L, side, zt(L) - T), P(L, side, zt(L)), P(0, side, zt(0)), o)
    // Railings: a solid pale band in the low model, as the glass-and-steel
    // balustrade reads from the river; the detail model adds the handrail line.
    const r0 = zt(0) + 1.1, r1 = zt(L) + 1.1
    const q = (s: number, z: number): V3 => P(s, side * 0.97, z)
    qf(M.pot, q(0, zt(0)), q(L, zt(L)), q(L, r1), q(0, r0), o)
    qf(M.pot, q(0, zt(0)), q(L, zt(L)), q(L, r1), q(0, r0), [-o[0], -o[1], 0])
    if (detail) {
      const h0 = r0 + 0.08, h1 = r1 + 0.08, t = 0.06
      const q2 = (s: number, z: number, d: number): V3 => P(s, side * (0.97 + d), z)
      qf(M.steel, q2(0, r0, -t), q2(L, r1, -t), q2(L, h1, t), q2(0, h0, t), [0, 0, 1])
    }
  }
  for (const end of [0, L]) qf(M.pot, P(end, -1, zt(end) - T), P(end, 1, zt(end) - T), P(end, 1, zt(end)), P(end, -1, zt(end)), [end ? ux : -ux, end ? uy : -uy, 0])
  const n = Math.max(1, Math.round(L / 11))
  for (let k = 1; k < n; k++) {
    const s = (k * L) / n
    for (const side of [-0.6, 0.6]) {
      const c = P(s, side, 0)
      const sq = (z: number) => ring(c[0], c[1], 0.45, z, 4)
      M.pot.loft([sq(0), sq(zt(s) - T)])
    }
  }
}

/**
 * A landing slab from a gangway's shore end (`from`), running on along +x
 * (both gangways meet the shore heading grid-east) at `width`, its top
 * following `profile` ([metres from the end, height]) down to the water.
 * The profile holds the gangway's height over the terrain's dip and then
 * sinks under the esplanade, so the map's own paving closes over its end.
 */
function landing(M: Mats, from: [number, number], width: number, profile: Array<[number, number]>) {
  const [x0, y0] = from, h = width / 2
  const c = (d: number, side: number, z: number): V3 => [x0 + d, y0 + side * h, z]
  for (let k = 1; k < profile.length; k++) {
    const [d0, z0] = profile[k - 1], [d1, z1] = profile[k]
    qf(M.walk, c(d0, -1, z0), c(d1, -1, z1), c(d1, 1, z1), c(d0, 1, z0), [0, 0, 1])
    for (const side of [-1, 1]) qf(M.pot, c(d0, side, 0), c(d1, side, 0), c(d1, side, z1), c(d0, side, z0), [0, side, 0])
  }
  const [dA, zA] = profile[0], [dB, zB] = profile[profile.length - 1]
  qf(M.pot, c(dA, -1, 0), c(dA, 1, 0), c(dA, 1, zA), c(dA, -1, zA), [-1, 0, 0])
  qf(M.pot, c(dB, -1, 0), c(dB, 1, 0), c(dB, 1, zB), c(dB, -1, zB), [1, 0, 0])
}

function build(detail: boolean): Mats {
  XB = YB = detail ? S - 1.7 : S - 2.5
  const M: Mats = { pot: new Part(), plant: new Part(), steel: new Part(), amph: new Part(), walk: new Part(), rock: new Part() }

  // ---- The pots. The low model draws the edge pots in full and the inner
  // ones, seen only as shadowed columns between them, as plain columns.
  const jit = rng(7)
  for (const q of POTS) {
    const j = (jit() - 0.5) * 0.7
    // The inner pots stand in the deck's shadow: a darker concrete, which
    // sets the edge pots off and leaves the gaps under their lips dark.
    if (detail) pot(q.edge ? M.pot : M.rock, q, q.edge ? 14 : 9, 'fine', j)
    else if (q.edge) pot(M.pot, q, 8, 'low', j)
    else {
      const top = Math.min(H(q.cx, q.cy), Z(q.cx, q.cy)) - 1
      if (Math.max(Math.abs(q.cx), Math.abs(q.cy)) > S - 2 * PU) M.rock.loft([ring(q.cx, q.cy, 0.85, 0, 3), ring(q.cx, q.cy, 1.5, top - 1, 3)])
    }
  }
  // The boardwalk under the north-west pots, behind the columns (Peel 050 and 060).
  {
    const c = (z: number): V3[] => [[-42, 28, z], [-3, 28, z], [-3, 42.5, z], [-42, 42.5, z]]
    M.rock.loft([c(2.9), c(3.7)])
    M.rock.cap(c(3.7), true)
    M.rock.cap(c(2.9), false)
  }

  // ---- The deck: a smooth planted surface over the pot grid, finer around
  // the Amph so the bowl keeps its shape.
  const stepG = detail ? 1.7 : 6
  const xs: number[] = [], ys: number[] = []
  for (let a = -XB; a <= XB + 0.01; a += (2 * XB) / Math.round((2 * XB) / stepG)) { xs.push(a); ys.push(a) }
  // The passage's own lines: its sides, and the drop where the pots stop roofing it.
  const keepX = [PASS.x, PASS.x + 1.2], keepY = [PASS.y - PASS.h, PASS.y + PASS.h]
  const near = (v: number[], keep: number[]) => [...v.filter((a) => keep.every((k) => Math.abs(a - k) > (detail ? 0.8 : 2))), ...keep]
  const X = near(xs, keepX).sort((a, b) => a - b), Y = near(ys, keepY).sort((a, b) => a - b)
  const nrm = (x: number, y: number): V3 => {
    const e = 0.5, gx = (Z(x + e, y) - Z(x - e, y)) / (2 * e), gy = (Z(x, y + e) - Z(x, y - e)) / (2 * e)
    return [-gx, -gy, 1]
  }
  const v = (x: number, y: number): V3 => [x, y, Z(x, y)]
  // The passage: floor, side walls, and the head wall over its mouth.
  {
    const y0 = keepY[0], y1 = keepY[1], xe = S - 1, x0 = PASS.x + 1.2, zf = PASS.z
    qf(M.walk, [PASS.end, PASS.y - 3.25, zf], [xe, PASS.y - 3.25, zf], [xe, PASS.y + 3.25, zf], [PASS.end, PASS.y + 3.25, zf], [0, 0, 1])
    const tops = Y.filter((q) => q >= y0 && q <= y1)
    for (let k = 1; k < tops.length; k++) {
      const a = tops[k - 1], b = tops[k]
      qf(M.pot, [x0, a, Z(x0, a) - 1.3], [x0, b, Z(x0, b) - 1.3], [x0, b, Z(x0, b)], [x0, a, Z(x0, a)], [-1, 0, 0])
    }
    for (const [y, d] of [[y0, 1], [y1, -1]] as Array<[number, number]>) for (const o of [1, -1]) // steel sides, from the mouth in to the cutting
      qf(M.steel, [PASS.x - 0.2, y, zf - 1], [x0 + 0.6, y, zf - 1], [x0 + 0.6, y, Z(x0, y)], [PASS.x - 0.2, y, Z(x0, y) + 0.4], [0, d * o, 0])
  }
  for (let i = 0; i < X.length - 1; i++)
    for (let j = 0; j < Y.length - 1; j++) {
      // the mouth of the passage under the pots stays open
      if (X[i] === PASS.x && Y[j] >= keepY[0] && Y[j + 1] <= keepY[1]) continue
      const a = v(X[i], Y[j]), b = v(X[i + 1], Y[j]), c = v(X[i + 1], Y[j + 1]), d = v(X[i], Y[j + 1])
      const na = nrm(a[0], a[1]), nb = nrm(b[0], b[1]), nc = nrm(c[0], c[1]), nd = nrm(d[0], d[1])
      M.plant.tri(a, b, c, [0, 0], [0, 0], [0, 0], [na, nb, nc])
      M.plant.tri(a, c, d, [0, 0], [0, 0], [0, 0], [na, nc, nd])
    }

  // ---- The edge: a weathering-steel band from the pot lips to the railing,
  // broken where the two gangways land.
  const [sbx, sby] = toModel(35.2, -39.0), [nbx, nby] = toModel(29.9, 37.4)
  const rail = detail ? 1.1 : 0.8
  const loop: [number, number][] = []
  for (const x of X) loop.push([x, -YB])
  for (const y of Y.slice(1)) loop.push([XB, y])
  for (const x of [...X].reverse().slice(1)) loop.push([x, YB])
  for (const y of [...Y].reverse().slice(1)) loop.push([-XB, y])
  for (let k = 0; k < loop.length - 1; k++) {
    const [x0, y0] = loop[k], [x1, y1] = loop[k + 1]
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2
    const open = Math.hypot(mx - nbx, my - nby) < 4.6 || (mx < 0 && Math.abs(mx) > XB - 0.1 && my > 12 && my < 23) // the North Bridge lands here; the Amph's stage looks over the river
    const out: V3 = [y1 - y0, -(x1 - x0), 0]
    const p0: V3 = [x0, y0, Z(x0, y0) - 1.3], p1: V3 = [x1, y1, Z(x1, y1) - 1.3]
    const t0: V3 = [x0, y0, Z(x0, y0) + rail], t1: V3 = [x1, y1, Z(x1, y1) + rail]
    // Soil from the lawn's edge out to the lips, so no gap shows between them.
    const lip = (x: number, y: number): V3 => [Math.abs(x) > XB - 0.01 ? Math.sign(x) * (S - 1.5) : x, Math.abs(y) > YB - 0.01 ? Math.sign(y) * (S - 1.5) : y, Z(x, y) - 0.8]
    if (Math.abs(my) < YB - 0.1 || Math.abs(mx - nbx) > 3.9 || my < 0) qf(M.plant, [x0, y0, Z(x0, y0) - 0.8], lip(x0, y0), lip(x1, y1), [x1, y1, Z(x1, y1) - 0.8], [0, 0, 1])
    const wall = (z: (v: V3, t: V3) => V3) => {
      const a = z(p0, t0), b = z(p1, t1)
      qf(M.steel, p0, p1, b, a, out)
      qf(M.steel, p0, p1, b, a, [-out[0], -out[1], 0])
    }
    // Far off, one rust band. Close up, a kerb and the railing's upright slats (Barnes 24 and 108).
    if (!detail) { wall((v, t) => [t[0], t[1], open ? t[2] - 1.1 : t[2] - 0.1]); continue }
    wall((v, t) => [t[0], t[1], t[2] - 0.95])
    if (open) continue
    const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 0.62)), o = [out[0] / L, out[1] / L]
    for (let i = 0; i < n; i++) {
      const at = (u: number, z: number): V3 => { const f = (i + u) / n; return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, t0[2] + (t1[2] - t0[2]) * f + z] }
      for (const d of [1, -1]) qf(M.steel, at(0.3, -0.95), at(0.65, -0.95), at(0.65, 0.05), at(0.3, 0.05), [d * o[0], d * o[1], 0])
    }
  }

  // ---- The Amph: stepped timber rows in a fan facing the stage at the
  // water's edge, inside OSM's outline and round OSM's stage.
  const rows = detail ? 12 : 5, aseg = detail ? 22 : 10
  const arcPt = (r: number, k: number, z: number): V3 => {
    const a = -AMPH_HALF + (2 * AMPH_HALF * k) / aseg
    return [AMPH[0] + r * Math.cos(a), AMPH[1] + r * Math.sin(a), z]
  }
  // OSM's stage runs 13 m inland, but Bernd Gross's photo shows a small stage at the water's edge with
  // the seats filling the bowl, so it is drawn only on the bowl's floor (within AMPH_R0 + 1 of the chord).
  const stage = STAGE[0].map(([x, y]): [number, number] => {
    const dx = x - AMPH[0], dy = y - AMPH[1], r = Math.hypot(dx, dy), k = Math.min(1, (AMPH_R0 + 1) / (r || 1))
    return [Math.max(AMPH[0] + dx * k, -S), AMPH[1] + dy * k]
  })
  for (let r = 0; r < rows; r++) {
    const ra = AMPH_R0 + ((AMPH_R1 - AMPH_R0) * r) / rows, rb = AMPH_R0 + ((AMPH_R1 - AMPH_R0) * (r + 1)) / rows
    const z = amphZ((ra + rb) / 2 + 0.6) + 0.05, zp = r === 0 ? AMPH_Z - 0.6 : amphZ((ra + (ra - (rb - ra))) / 2 + 0.6) + 0.05
    for (let k = 0; k < aseg; k++) {
      const c = arcPt((ra + rb) / 2, k + 0.5, 0)
      if (!inPoly(c[0], c[1], AMPH_OUTLINE[0])) continue
      tf(M.amph, arcPt(ra, k, z), arcPt(rb, k, z), arcPt(rb, k + 1, z), [0, 0, 1])
      tf(M.amph, arcPt(ra, k, z), arcPt(rb, k + 1, z), arcPt(ra, k + 1, z), [0, 0, 1])
      const m = arcPt(ra, k + 0.5, 0)
      qf(M.amph, arcPt(ra, k, zp), arcPt(ra, k + 1, zp), arcPt(ra, k + 1, z), arcPt(ra, k, z), [AMPH[0] - m[0], AMPH[1] - m[1], 0])
    }
  }
  // The stage, OSM's outline in timber at the foot of the seats, the pots under it.
  const st = AMPH_Z - 0.6, sc = centroid(stage)
  const stageRing = ccw(stage)
  for (let i = 0; i < stageRing.length; i++) {
    const [p0, p1] = [stageRing[i], stageRing[(i + 1) % stageRing.length]]
    tf(M.amph, [sc[0], sc[1], st], [p0[0], p0[1], st], [p1[0], p1[1], st], [0, 0, 1])
    qf(M.amph, [p0[0], p0[1], st - 0.6], [p1[0], p1[1], st - 0.6], [p1[0], p1[1], st], [p0[0], p0[1], st], [p1[1] - p0[1], p0[0] - p1[0], 0])
  }

  // ---- The paths: OSM's footways and steps, a ribbon on the deck in the
  // map's footway colour, so the island's paths are the map's paths. Left
  // out over the Amph, whose aisles are its seats, and off the deck.
  const lift = detail ? 0.12 : 0.25, step = detail ? 1.5 : 10
  for (const [, , w, pts] of PATHS) {
    // Far off, corners closer than 1.7 m to the last one kept are left out.
    const kept = detail ? pts : pts.filter(((last) => (q: [number, number], i: number) => {
      if (i && i < pts.length - 1 && Math.hypot(q[0] - last[0], q[1] - last[1]) < 1.7) return false
      last = q
      return true
    })(pts[0]))
    const line = densify(kept, step)
    const ok = (x: number, y: number) => Math.abs(x) < XB - 0.4 && Math.abs(y) < YB - 0.4 && inAmph(x, y) < 0.3
    let prev: [V3, V3] | null = null
    for (let i = 0; i < line.length; i++) {
      const x = line[i][0], y = Math.min(line[i][1], YB - 0.45) // the North Bridge's path runs to the deck's edge
      const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)]
      const dl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
      const nx = (-(b[1] - a[1]) / dl) * (w / 2), ny = ((b[0] - a[0]) / dl) * (w / 2)
      if (!ok(x, y)) { prev = null; continue }
      // As high as the ground under either edge, so a path across a slope isn't buried on its high side.
      const z = Math.max(Z(x + nx, y + ny), Z(x - nx, y - ny), Z(x, y)) + lift
      const cur: [V3, V3] = [[x - nx, y - ny, z], [x + nx, y + ny, z]]
      if (prev) {
        tf(M.walk, prev[0], cur[0], cur[1], [0, 0, 1])
        tf(M.walk, prev[0], cur[1], prev[1], [0, 0, 1])
        if (detail) for (const side of [0, 1] as const) {
          // A kerb down to the lawn, so a path on a slope doesn't float.
          const out: V3 = side ? [nx, ny, 0] : [-nx, -ny, 0]
          qf(M.walk, [prev[side][0], prev[side][1], prev[side][2] - 0.45], [cur[side][0], cur[side][1], cur[side][2] - 0.45], cur[side], prev[side], out)
        }
      }
      prev = cur
    }
  }

  // ---- The retaining walls: OSM's, in weathering steel, standing about
  // half their height out of the deck, as the lawn behind each is the deck's
  // own smooth surface rather than a terrace.
  for (const [, h, pts] of WALLS) {
    if (!detail && h < 2) continue // the low ones show only close up
    const line = detail ? densify(pts, 2) : pts, up = 0.25
    for (let i = 1; i < line.length; i++) {
      const [x0, y0] = line[i - 1], [x1, y1] = line[i]
      if (inAmph((x0 + x1) / 2, (y0 + y1) / 2) > 0.5 || inPass((x0 + x1) / 2, (y0 + y1) / 2) > 0.4) continue // open where the South Bridge's path runs through
      // From the ground before it to just over the ground behind it.
      const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l, ny = (x1 - x0) / l
      const ends = (x: number, y: number) => { const a = Z(x + nx * 1.4, y + ny * 1.4), b = Z(x - nx * 1.4, y - ny * 1.4); return [Math.min(a, b) - 0.4, Math.max(a, b, Z(x, y)) + up] }
      const [zb0, zt0] = ends(x0, y0), [zb1, zt1] = ends(x1, y1)
      const out: V3 = [y1 - y0, -(x1 - x0), 0]
      qf(M.steel, [x0, y0, zb0], [x1, y1, zb1], [x1, y1, zt1], [x0, y0, zt0], out)
      qf(M.steel, [x0, y0, zb0], [x1, y1, zb1], [x1, y1, zt1], [x0, y0, zt0], [-out[0], -out[1], 0])
    }
  }

  // ---- The rock outcrops: OSM's bare rock, low faceted humps.
  for (const outline of ROCKS) {
    const ring0 = ccw(outline), [cx, cy] = centroid(ring0)
    const base = ring0.map(([x, y]): V3 => [x, y, Z(x, y) - 0.2])
    const top: V3 = [cx, cy, Z(cx, cy) + 1.4]
    if (detail) {
      const mid = ring0.map(([x, y], i): V3 => [cx + (x - cx) * 0.6, cy + (y - cy) * 0.6, Z(cx, cy) + 0.8 + 0.25 * Math.sin(i * 2.3)])
      M.rock.loft([base, mid])
      for (let i = 0; i < mid.length; i++) M.rock.tri(mid[i], mid[(i + 1) % mid.length], top)
    } else for (let i = 0; i < base.length; i++) M.rock.tri(base[i], base[(i + 1) % base.length], top)
  }

  // ---- The small buildings: the kiosks and the FOH booth behind the Amph,
  // flat-roofed (heights estimated, 3 m), and the Glade's bleachers.
  const block = (part: Part, outline: Array<[number, number]>, height: number) => {
    const ring0 = ccw(outline), zs = ring0.map(([x, y]) => Z(x, y))
    const z0 = Math.min(...zs) - 0.3, z1 = Math.max(...zs) + height
    const bottom = ring0.map(([x, y]): V3 => [x, y, z0]), top = ring0.map(([x, y]): V3 => [x, y, z1])
    part.loft([bottom, top])
    const [cx, cy] = centroid(ring0)
    for (let i = 0; i < top.length; i++) part.tri([cx, cy, z1], top[i], top[(i + 1) % top.length])
  }
  for (const k of KIOSKS) block(M.steel, k, 3)
  block(M.steel, FOH[0], 2.8)
  block(M.amph, BLEACHERS[0], 0.9)

  // The Amph's lighting masts round its rim (Peel 060; places estimated).
  if (detail) for (const a of [-62, -30, 6, 38, 68]) {
    const t = (a * Math.PI) / 180, x = AMPH[0] + 22.6 * Math.cos(t), y = AMPH[1] + 22.6 * Math.sin(t), z = Z(x, y)
    M.steel.loft([ring(x, y, 0.2, z - 0.5, 5), ring(x, y, 0.16, z + 7.5, 5)])
    M.steel.cap(ring(x, y, 0.16, z + 7.5, 5), true)
  }

  // ---- No trees. OSM maps the island's trees (115 natural=tree nodes on
  // way/833335529, 2026), and the map draws them as its own, standing on the
  // deck's grass (see "Map-painted materials" in STYLE.md). Baked crowns would
  // stand in the same places twice and couldn't follow the map's style.

  // ---- The gangways, from OSM.
  // The South Bridge runs level into the island under the arch pot, to a
  // wall where the path turns up inside.
  const sShore = toModel(85.3, -66.3), sIsland: [number, number] = [S - 1, sby]
  gangway(M, sShore, sIsland, 6.5, 3.5, PASS.z, detail)
  const nShore = toModel(106.2, 24.4), nCorner = toModel(42.0, 59.5), nIsland: [number, number] = [nbx, YB - 0.4]
  const zCorner = 3.5 + (Z(nIsland[0], nIsland[1]) - 3.5) * 0.75
  gangway(M, nShore, [nCorner[0] + 3.75, nCorner[1]], 7.5, 3.5, zCorner, detail)
  gangway(M, [nCorner[0], nCorner[1] + 3.75], nIsland, 7.5, zCorner, Z(nIsland[0], nIsland[1]), detail)

  // ---- The landings: each gangway carried on past the bulkhead onto a
  // solid slab, as far as the map's terrain takes to come back up to the
  // esplanade. The terrain (Mapterhorn z15) turns the vertical seawall into
  // a ramp 3-6 m wide, and at the North Bridge sets it 9-15 m inland of
  // OSM's coastline, so a gangway ending on the coastline would end over a
  // dip. The slab's top is path; its sides are the seawall, to the water.
  // Heights from the terrain across each slab (bun tools/terrain.ts grid, 3 m): at the South Bridge
  // it is back at 3.2-3.3 m 6-9 m in and 3.4 by 12 m; at the North, 3.3-3.7 m by 15-18 m and 3.9 by 21 m.
  landing(M, sShore, 7.5, [[0, 3.5], [8, 3.45], [13, 2.9]])
  landing(M, nShore, 8.5, [[0, 3.5], [16, 3.6], [22, 3.3]])

  return M
}

// ------------------------------------------------------------- output ----
// Colours from the daylight photos, pulled to the palette's lightness: pale
// grey concrete pots and gangways; a muted green deck; the
// rust-brown weathering steel of the railings and retaining walls; The
// Amph's warm timber seats.
const underlit = (_p: V3, n: V3) => (n[2] < -0.15 ? 0.85 : n[2] < 0.3 ? 0.4 : 0)
function materials(M: Mats): Array<{ part: Part; material: MaterialSpec }> {
  return [
    { part: M.pot, material: { ...finish('little-island-concrete', 0xdcd9d1), floodlight: underlit } },
    { part: M.plant, material: finish('grass', 0x95a273) },
    { part: M.steel, material: finish('little-island-weathering-steel', 0x93694f) },
    { part: M.amph, material: finish('little-island-amph-timber', 0xb98f71) },
    { part: M.walk, material: finish('path', 0xe8e4dc) },
    { part: M.rock, material: { ...finish('little-island-shaded-concrete', 0x8b8984), floodlight: underlit } },
  ]
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (process.env.TRIS) console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Little Island', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: BEARING, elevation: 0,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

await write('nyc-little-island.glb', materials(build(false)), 6500, 250 * 1024)
await write('nyc-little-island.detail.glb', materials(build(true)), 40_000, 1536 * 1024)
