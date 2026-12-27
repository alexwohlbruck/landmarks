/**
 * American Legion Memorial Stadium, Elizabeth, Charlotte: opened 1936 (WPA),
 * rebuilt 2019-21 by Jenkins·Peer Architects; 10,500 places. Beside Central
 * Piedmont Community College. Procedural, CC0-1.0.
 *   bun generators/clt-memorial-stadium.ts
 *
 * Frame: turned to bearing 308°, so the pitch runs along y, the open end with
 * the video board is north and 7th Street's gates are south. Anchor: the
 * pitch centre, -80.828209, 35.218231. z = 0 is the lowest ground at the open
 * end, where the map puts it (the code's heights are 0.4 m above that and
 * are lowered on writing); the pitch edge is about z = 0.8. The bowl is the old
 * one, and the map's terrain has its pit, so elevation is 0.
 *
 * Identity: a single low U of seats round the curved fieldstone wall kept
 * from 1936; navy chairbacks at midfield, blue-backed aluminium benches on the
 * rest of the sides, bare aluminium round the south end; white Art Deco concourse buildings in a ring
 * above the back row; two gates with stepped white ticket booths and flat
 * black canopies; the big board at the open end.
 *
 * Evidence
 * - OSM: relation/12487656 (stand), way/922508199 (concourse outline), the
 *   buildings way/1231602133 to …160, canopies …191 and …192, press box
 *   way/1328260974, video wall way/1326288995. They match NAIP within 1 m.
 * - Planting, OSM: the seven lawn beds behind the south end (way/1231602176 to
 *   …182), the tree pits (way/1411361951 to …979) and the trees standing in
 *   them, 37 on the concourse. The map draws the trees; the model only lays
 *   the ground they stand on.
 * - NAIP (USGS, after the rebuild): plan, seat colours, stair aisles, mast
 *   shadows.
 * - Photos (Wikimedia Commons): Bobby Brandon,
 *   "AmericanLegionMemorialStadiumMay2021.jpg" (CC BY-SA 4.0; the whole bowl
 *   from its north-west corner); City Dweller 2, "American Legion Memorial
 *   Stadium April 2022.jpg" (CC BY-SA 4.0; Gate 2, booth and canopy, the
 *   beds flush with the paving behind it).
 * - Mapillary, September 2022 (CC BY-SA 4.0): images 195114163080889 and
 *   118106397558185 (Gate 3, whose paving runs level from the street under the
 *   canopy), 181909644334874 (the Armory Drive side: the fence on a plain
 *   retaining wall, evergreens at the foot of the buildings outside it),
 *   465148802163339 (the west side, its fence at the road's level).
 * - Published: 40 x 60 ft video board (charlotteindependence.com); the wall
 *   recycled and the Art Deco booths recreated (AIA North Carolina awards).
 * - Ground: Mapterhorn. The 2016 lidar predates the rebuild and still has the
 *   old upper stands, so no building height is taken from it.
 * Measured from the terrain: the back row and concourse, level at 8.4 m, the
 * height of the old bowl's walkway, which runs level down both sides; the
 * 2021 photo shows the new back row level too. Measured
 * from the terrain too: the ground as the map draws it at the two gates, 6.0 and 7.4 to 7.8 m, which
 * the concourse and the paving under the canopies come down to. Estimated: where
 * it starts to fall; building heights 3.8 m,
 * from doors in the 2021 photo; press box 4.4 m; masts 30 m over the
 * concourse, scaled from the 28 m parking deck behind them; the west masts'
 * places, mirrored from the east. The concourse deck is drawn, unlike other
 * paving, because the terrain there is still the mound of the old stands;
 * a buried plate under the pitch's edge does the same for the old front rows.
 * terrain.ts check still reports about 400 m2 of the lowest rows buried, up to
 * 1.5 m, mostly in the south-west corner: the terrain there is the old bowl,
 * whose field was about 9 m narrower a side (2016 lidar against NAIP). The
 * model is kept to the present wall.
 * Doubts: no open photo shows the press box, the board's face or the west
 * buildings close up.
 */
import clipping, { type MultiPolygon } from 'polygon-clipping'
import { ShapeUtils, Vector2 } from 'three'
import { Part, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { block, endWall, mast, panel, prism, quad, railing, rake, wall, writeLod, type Pair, type XY } from './clt-stadium-kit'

// The concourse: level round the bowl, easing down to the ground at the
// Charlottetowne Avenue gates. A grid of heights, straight between its lines, so
// that paving, beds and walls cut along the lines meet without a crack.
const LEVEL = 8.8, RAMP = -64, SILL = -94, GATE = -99.3
const GX = [-68, -57, -48, -40, -34, -22, -9, 8.5, 22, 27, 34, 40, 48, 58, 68]
const GY = [RAMP, -70, -76, -82, -88, SILL, GATE]
/** Where each grid line starts to fall (clear of the back row), and its height at the sill and at the gate. */
const FALL: [number, number, number][] = [
  [-64, 8.8, 8.55], [-64, 8.75, 8.5], [-64, 8.4, 8.24], [-76, 8.05, 7.86], [-76, 7.85, 7.58], [-82, 7.65, 7.65], [-82, 7.5, 7.5], [-82, 7.4, 7.4],
  [-82, 7, 7], [-82, 6.85, 6.85], [-76, 6.6, 6.36], [-76, 6.65, 6.47], [-64, 6.8, 6.68], [-64, 6.9, 6.75], [-64, 6.9, 6.75],
]
const node = (i: number, j: number) => {
  const [from, sill, gate] = FALL[i], y = GY[j]
  return y <= GATE ? gate : LEVEL - (LEVEL - sill) * Math.max(0, Math.min(1, (from - y) / (from - SILL)))
}
const deck = (p: XY): number => {
  if (p[1] >= RAMP) return LEVEL
  const i = Math.max(0, Math.min(GX.length - 2, GX.findLastIndex((x) => x <= p[0]))), j = Math.min(GY.length - 2, GY.findLastIndex((y) => y >= p[1]))
  const u = Math.max(0, Math.min(1, (p[0] - GX[i]) / (GX[i + 1] - GX[i]))), v = Math.min(1, (p[1] - GY[j]) / (GY[j + 1] - GY[j]))
  return (node(i, j) * (1 - u) + node(i + 1, j) * u) * (1 - v) + (node(i, j + 1) * (1 - u) + node(i + 1, j + 1) * u) * v
}
const WALL = 2.3, PLATE = 7
// From the north-west end, round the south, to the north-east end.
const PAIRS: Pair[] = ([
  [-31.1, 61.2, -37.3, 71.1], [-35.9, 57.2, -47, 63.9], [-39.1, 49.5, -51.9, 52.6], [-40.8, 38.6, -53.6, 40.2], [-42.1, 28, -55, 28.5], [-42.6, 16, -55.7, 16.4], [-42.7, 5.4, -55.8, 5.4], [-42.8, -5.4, -55.8, -5.4], [-42.8, -16, -55.8, -16.2],
  [-42.5, -27.1, -55.5, -28], [-41.4, -37.7, -55.1, -39.5], [-39.8, -49.4, -53.7, -50.5], [-36.8, -56.5, -50.5, -60.5], [-31.6, -61.1, -43, -69.2], [-20, -64.4, -23.5, -77.3], [-10.6, -65.7, -12, -79.1], [1.4, -66.4, 1.6, -79.4], [11.9, -65.8, 13.5, -79.2],
  [22.4, -64.2, 26.5, -77.5], [31.7, -61.2, 39.2, -73], [36.8, -56.8, 48, -65], [39.7, -49.3, 52.5, -56], [41.4, -38.6, 55.6, -41], [42.6, -27.9, 56.9, -28], [43.2, -16, 57.3, -16], [43.4, -5.4, 57.5, -5.4], [43.6, 5.4, 57.6, 5.4], [43.6, 16, 57.2, 16],
  [43, 26.5, 56.5, 28], [42, 37.7, 55.6, 38], [40.7, 48.5, 54.1, 49], [37.5, 56.2, 51, 58], [32.5, 60.6, 39, 70.6],
] as [number, number, number, number][]).map(([a, b, c, d]) => ({ f: [a, b], b: [c, d] }))
// The concourse's outer edge, OSM, from the north-east corner clockwise.
const EDGE: XY[] = [[36, 76.2], [47.5, 83.8], [54.3, 73.1], [58.8, 66], [60.2, 56.5], [61.9, 43.6], [65.5, 44], [66.7, 34.2], [66, 9.7], [65.7, -11.1], [65, -43], [63.5, -53.2], [60.4, -74], [58.1, -94], [34.4, -94], [21.7, -94], [8.5, -91.4], [-8.8, -91.3], [-22.8, -93.5], [-36.6, -93.2], [-56.9, -94.7], [-59, -89.1], [-58.6, -71.6], [-62.1, -56.4], [-65.4, -28.2], [-67.4, -10.7], [-67.8, 11.7], [-65.2, 36.1], [-63.9, 45.5], [-59.9, 68.9], [-56.5, 77.2], [-52.7, 75.5], [-50.9, 79.9], [-44.3, 84.3], [-35.5, 78]]
type B = { p: XY[]; face: [XY, XY]; n: number }
// Concourse buildings, OSM; `face` is the wall toward the field, `n` its openings.
const BUILDINGS: B[] = [
  { p: [[61.9, 43.5], [66, 44], [63.6, 61.2], [62.8, 67.3], [57.7, 75.2], [54.3, 73.1], [58.8, 66], [60.2, 56.5]], face: [[60.2, 56.5], [61.9, 43.5]], n: 2 },
  { p: [[62.5, 9.7], [66.7, 9.7], [66.7, 34.1], [62.6, 34.2]], face: [[62.6, 34.2], [62.5, 9.7]], n: 4 },
  { p: [[66.1, -11.2], [62, -11.1], [61.4, -42.9], [65.5, -43]], face: [[62, -11.1], [61.4, -42.9]], n: 5 },
  { p: [[58.1, -90], [60.2, -89.9], [60.4, -74], [64, -53.3], [59.9, -52.4], [56.4, -73.2], [56.3, -90]], face: [[59.9, -52.4], [56.4, -73.2]], n: 3 },
  { p: [[-59, -89.1], [-55, -89.1], [-54.6, -70.7], [-58.2, -55.5], [-62.2, -56.3], [-58.7, -71.6]], face: [[-54.6, -70.7], [-58.2, -55.5]], n: 2 },
  { p: [[-65.3, -28.2], [-61.2, -27.8], [-63.3, -10.3], [-67.4, -10.8]], face: [[-61.2, -27.8], [-63.3, -10.3]], n: 3 },
  { p: [[-67.7, 11.7], [-63.6, 11.2], [-61, 35.6], [-65.2, 36]], face: [[-63.6, 11.2], [-61, 35.6]], n: 4 },
  { p: [[-63.9, 45.5], [-59.8, 44.8], [-55.9, 68], [-52.6, 75.5], [-56.6, 77.1], [-59.9, 68.9]], face: [[-59.8, 44.8], [-55.9, 68]], n: 4 },
  { p: [[8.5, -91.5], [7.2, -99.8], [20.6, -101.6], [34.3, -101.9], [34.5, -93.6], [21.7, -94]], face: [[34.5, -93.6], [21.7, -94]], n: 2 },
  { p: [[-36.6, -101.6], [-22.7, -101.7], [-7.6, -99.6], [-8.9, -91.3], [-22.7, -93.5], [-36.6, -93.2]], face: [[-22.7, -93.5], [-36.6, -93.2]], n: 2 },
]

// The lawn beds behind the south end and the tree pits round the concourse, OSM
// (way/1231602176 to …182, way/1411361951 to …979). The map stands its own trees in them.
const BEDS: XY[][] = [
  [[39.4, -74.5], [30.3, -78.1], [32, -84.3], [35.1, -84.2], [41.2, -78.9]],
  [[28.7, -78.4], [18.5, -80.1], [19.2, -84.5], [29.1, -84.3]],
  [[16.9, -80.2], [6.7, -81.2], [7.3, -85.5], [11.8, -85.2], [14.5, -82.2], [17, -82.2]],
  [[4.9, -81.3], [5, -84.1], [-5.3, -84], [-5.3, -81.4]],
  [[-7, -81.2], [-7.9, -85.1], [-12.2, -85.2], [-14.9, -82], [-17.3, -81.8], [-17.2, -79.9]],
  [[-19.1, -79.7], [-19.1, -81.9], [-19.7, -84], [-29.5, -83.6], [-29.4, -79.9], [-29, -77.7]],
  [[-30.7, -77.4], [-31.5, -79.5], [-33.3, -83.6], [-35.3, -83.8], [-41.5, -77.9], [-40.3, -75.6], [-39.6, -73.8]],
]
const PITS: XY[][] = [
  [[-42.4, 75], [-43.6, 74.2], [-42.8, 73.1], [-41.6, 73.8]], [[-50.3, 65.7], [-51, 64.5], [-49.8, 63.8], [-49.1, 65]], [[-57.6, 57.4], [-57.9, 56], [-56.6, 55.8], [-56.3, 57.2]],
  [[-59.1, 48.8], [-59.3, 47.4], [-58, 47.2], [-57.8, 48.6]], [[-61.3, 32.8], [-59.9, 32.6], [-60.8, 25.4], [-62.1, 25.6]], [[-63.2, 14.6], [-62.2, 14.5], [-62.4, 12.9], [-63.4, 13]],
  [[-67.4, 4.1], [-67.3, 2.7], [-66, 2.7], [-66, 4.1]], [[-67.2, -2], [-67.2, -3.4], [-65.8, -3.4], [-65.8, -2]], [[-61.7, -23.9], [-60.5, -23.8], [-60.3, -25.3], [-61.5, -25.5]],
  [[-57.6, -57.7], [-56.3, -57.4], [-56, -58.8], [-57.3, -59.1]], [[-54.8, -80.7], [-53.4, -80.7], [-53.4, -82.1], [-54.8, -82]], [[-50, -83.3], [-49.9, -84.8], [-48.6, -84.7], [-48.6, -83.3]],
  [[-51.4, -90.1], [-51.4, -91.5], [-50, -91.5], [-50, -90.1]], [[-45.3, -89.2], [-45.3, -90.6], [-43.9, -90.6], [-43.9, -89.2]], [[-48.9, -69.3], [-48.8, -70.7], [-47.5, -70.7], [-47.5, -69.3]],
  [[44.4, 72], [45.3, 70.8], [46.4, 71.6], [45.6, 72.8]], [[51.5, 63.7], [51.9, 62.4], [53.3, 62.8], [52.8, 64.2]], [[60.1, 56.5], [58.5, 56.2], [58.8, 54.6], [60.4, 54.9]],
  [[61.4, 47.4], [59.8, 47.2], [60, 45.7], [61.6, 46]], [[62.5, 31.4], [61, 31.4], [61, 24.3], [62.5, 24.3]], [[62.4, 13.7], [60.8, 13.7], [60.9, 12.1], [62.4, 12.1]],
  [[61.9, -13.4], [60.7, -13.4], [60.7, -14.9], [61.9, -14.9]], [[61.6, -31], [60.2, -31], [60.1, -32.5], [61.6, -32.5]], [[59.8, -53], [58.4, -52.8], [58.2, -54.1], [59.6, -54.3]],
  [[56.3, -79], [55.1, -79], [55.1, -80.3], [56.4, -80.3]], [[49.1, -84], [47.6, -84], [47.7, -85.5], [49.1, -85.5]], [[53.2, -90], [51.8, -90], [51.8, -91.5], [53.3, -91.5]],
  [[43.6, -88.2], [42.2, -88.3], [42.2, -89.7], [43.7, -89.7]], [[49.2, -70], [47.8, -70], [47.8, -71.5], [49.3, -71.5]],
]
// The paving under the two gate canopies, out to the street's pavement.
const GATES: XY[][] = [[[-50, GATE], [-36.6, GATE], [-36.6, -92], [-50, -92]], [[34.3, GATE], [51.4, GATE], [51.4, -92], [34.3, -92]]]
/**
 * Paving left out of `path`. The map stands a tree on the nearest lawn or
 * walkway within 6 m, so where trees grow in the ground below the concourse (the
 * evergreens along Armory Drive's wall, one on the north-west slope) the
 * walkway stops short of its edge: a strip along the side buildings (APRON),
 * and the ends of the concourse between them, outside the building line.
 */
const APRON = 2
const PLAIN: XY[][] = [[[61.6, -12], [70, -12], [70, 45], [61.6, 45]], [[54.2, -95], [62, -95], [62, -72], [54.2, -72]], [[-41.4, 74.5], [-34, 74.5], [-34, 86], [-41.4, 86]]]

const multi = (polys: XY[][]): MultiPolygon => polys.length ? clipping.union(...(polys.map((p) => [p]) as [[XY[]], ...[XY[]][]])) : []
/** A building's outline grown by `r`, square at the corners. */
const grown = (poly: XY[], r: number): XY[][] => poly.map((a, i) => {
  const b = poly[(i + 1) % poly.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [((b[0] - a[0]) / L) * r, ((b[1] - a[1]) / L) * r]
  return [[a[0] - u[0] + u[1], a[1] - u[1] - u[0]], [b[0] + u[0] + u[1], b[1] + u[1] - u[0]], [b[0] + u[0] - u[1], b[1] + u[1] + u[0]], [a[0] - u[0] - u[1], a[1] - u[1] + u[0]]] as XY[]
})
/** Lay a plan area on the deck, cut along the deck's grid where it falls. */
function lay(part: Part, area: MultiPolygon) {
  const cells: XY[][] = [[[-90, RAMP], [90, RAMP], [90, 120], [-90, 120]]]
  for (let i = 0; i < GX.length - 1; i++) for (let j = 0; j < GY.length - 1; j++) cells.push([[GX[i], GY[j + 1]], [GX[i + 1], GY[j + 1]], [GX[i + 1], GY[j]], [GX[i], GY[j]]])
  for (const cell of cells) for (const poly of clipping.intersection(area, [cell])) {
    const rings = poly.map((r) => r.slice(0, -1).map(([x, y]) => new Vector2(x, y))), pts = rings.flat()
    for (const [a, b, c] of ShapeUtils.triangulateShape(rings[0], rings.slice(1))) {
      const [p, q, r] = [a, b, c].map((k): V3 => [pts[k].x, pts[k].y, deck([pts[k].x, pts[k].y])])
      const up = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
      if (Math.abs(up) > 1e-4) up > 0 ? part.tri(p, q, r) : part.tri(p, r, q)
    }
  }
}
/** A line with a point wherever it crosses the deck's grid, so what stands on it follows the deck. */
const along = (line: XY[]): XY[] => line.flatMap((a, i) => {
  const b = line[i + 1]
  if (!b) return [a]
  const at = [...GX.map((x) => (x - a[0]) / (b[0] - a[0])), ...GY.map((y) => (y - a[1]) / (b[1] - a[1]))].filter((t) => t > 1e-3 && t < 1 - 1e-3).sort((p, q) => p - q)
  return Math.min(a[1], b[1]) >= RAMP ? [a] : [a, ...at.map((t): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])]
})
/** A low kerb just inside a bed's outline. */
function kerb(part: Part, poly: XY[], w: number, h: number) {
  const s = Math.sign(poly.reduce((t, a, i) => { const b = poly[(i + 1) % poly.length]; return t + a[0] * b[1] - b[0] * a[1] }, 0))
  const line = along([...poly, poly[0]])
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(-(b[1] - a[1]) / L) * s, ((b[0] - a[0]) / L) * s]
    const at = (p: XY, k: number, up: number): V3 => [p[0] + n[0] * k, p[1] + n[1] * k, deck(p) + up]
    quad(part, [at(a, 0, h), at(b, 0, h), at(b, w, h), at(a, w, h)], [0, 0, 1])
    quad(part, [at(a, 0, 0), at(b, 0, 0), at(b, 0, h), at(a, 0, h)], [-n[0], -n[1], 0])
    quad(part, [at(a, w, 0), at(b, w, 0), at(b, w, h), at(a, w, h)], [n[0], n[1], 0])
  }
}

async function build(D: boolean) {
  const white = new Part(), conc = new Part(), navy = new Part(), stone = new Part(), dark = new Part(), win = new Part(), lamp = new Part()
  const walk = new Part(), lawn = new Part(), casing = new Part()
  const N = PAIRS.length
  // ---- the U: navy sides, bare aluminium round the south end, chairbacks at midfield
  const midY = (i: number) => (PAIRS[i].b[1] + PAIRS[i + 1].b[1]) / 2
  const seat = (i: number) => (Math.abs(midY(i)) < 16.5 ? navy : conc), riser = (i: number) => (midY(i) > -52 ? navy : conc)
  rake(PAIRS, WALL, deck, seat, D ? 15 : 6, white, (i) => i > 0 && i < N - 1, 1.4, riser)
  wall(stone, PAIRS.map((p) => p.f), 0, () => WALL + 0.1, -1)
  if (D) { // the wall's pale coping
    for (let i = 0; i < N - 1; i++) { const a = PAIRS[i], b = PAIRS[i + 1], m = (q: Pair): V3 => [q.f[0] + (q.b[0] - q.f[0]) * 0.03, q.f[1] + (q.b[1] - q.f[1]) * 0.03, WALL + 0.12]; quad(white, [[...a.f, WALL + 0.12], [...b.f, WALL + 0.12], m(b), m(a)], [0, 0, 1]) }
  }
  endWall(stone, PAIRS[0], 0, WALL, deck(PAIRS[0].b), [0.8, 0.6, 0]); endWall(stone, PAIRS[N - 1], 0, WALL, deck(PAIRS[N - 1].b), [-0.8, 0.6, 0])

  // a footing plate under the pitch's edge, below the turf: the terrain there is
  // still the old, narrower bowl, and the map only takes that out under a model
  for (let i = 0; i < N - 1; i++) {
    const [a, b] = [PAIRS[i], PAIRS[i + 1]], m = (q: Pair): V3 => { const L = Math.hypot(q.b[0] - q.f[0], q.b[1] - q.f[1]); return [q.f[0] - ((q.b[0] - q.f[0]) / L) * PLATE, q.f[1] - ((q.b[1] - q.f[1]) / L) * PLATE, 0] }
    quad(conc, [[...a.f, 0], [...b.f, 0], m(b), m(a)], [0, 0, 1])
  }

  // ---- the concourse deck round it
  // `path` where people walk, `grass` in the beds and pits: the map paints both and
  // stands its trees on them. None runs in under a building.
  const ring = clipping.union([[...EDGE, ...PAIRS.map((p) => p.b)]], ...GATES.map((g): [XY[]] => [g]))
  const floor = clipping.difference(ring, multi(BUILDINGS.map((b) => b.p)))
  const green = clipping.intersection(floor, multi([...BEDS, ...PITS])), paved = clipping.difference(floor, green)
  const plain = clipping.intersection(paved, multi([...PLAIN, ...BUILDINGS.slice(0, 8).flatMap((b) => grown(b.p, APRON))]))
  lay(lawn, green); lay(conc, plain); lay(walk, clipping.difference(paved, plain))
  for (const bed of BEDS) kerb(casing, bed, 0.3, 0.15)
  if (D) for (const pit of PITS) kerb(casing, pit, 0.15, 0.08)
  // Its sides: a plain retaining wall under the fence.
  wall(casing, along([PAIRS[N - 1].b, ...EDGE, PAIRS[0].b]), 0, deck, -1)
  for (const g of GATES) wall(casing, along([[g[0][0], SILL], g[0], g[1], [g[1][0], SILL]]), 0, deck, 1)
  // a low white parapet behind the last row at the corners, a rail elsewhere
  if (D) railing(dark, PAIRS.map((p) => p.b), deck, 5)

  // ---- white concourse buildings
  for (const { p, face, n } of BUILDINGS) {
    const z = Math.min(deck(face[0]), deck(face[1])), zs = z + 3.8
    prism(p, z - 2.5, zs - 0.35, white, null); prism(p, zs - 0.35, zs, white, conc)
    const L = Math.hypot(face[1][0] - face[0][0], face[1][1] - face[0][1])
    // openings toward the field: serving hatches and square doorways by turns
    const k = D ? n : Math.max(1, n - 1)
    for (let i = 0; i < k; i++) { const c = (L * (i + 0.5)) / k, w = i % 2 ? 1.1 : 2.1, f = deck([face[0][0] + ((face[1][0] - face[0][0]) * c) / L, face[0][1] + ((face[1][1] - face[0][1]) * c) / L]); panel(win, ...face, c - w, c + w, f + (i % 2 ? 0.05 : 1), f + 2.7) }
    if (D) for (const h of [1.3, 2.9]) panel(conc, ...face, 0, L, z + h, z + h + 0.08, 0.03) // the render's joints
  }

  // ---- the gates: a stepped booth, a black canopy, the building beside it
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -58 : 48.4, x1 = x0 + 9.6, c = x0 + 4.8, y0 = -101.2, y1 = SILL, z = deck([s < 0 ? -45 : 42, GATE])
    block(white, x0, y0, x1, y1, z - 2, z + 3.4, conc)
    block(white, c - 3, y0 - 0.3, c + 3, y1, z - 2, z + 4.1, conc)
    block(white, c - 1.7, y0 - 0.6, c + 1.7, y1, z - 2, z + 4.9, conc)
    panel(dark, [c - 1.7, y0 - 0.6], [c + 1.7, y0 - 0.6], 0.5, 2.9, z + 0.8, z + 3.9, 0.05, true)
    for (const d of [-2.35, 2.35]) panel(win, [c - 3, y0 - 0.3], [c + 3, y0 - 0.3], 3 + d - 0.35, 3 + d + 0.35, z + 0.9, z + 2.9, 0.05, true)
    const g0 = s < 0 ? -48.4 : 34.3, g1 = s < 0 ? -36.6 : 48.4
    block(dark, g0, -99.6, g1, -95.2, z + 3.3, z + 3.75, dark, true)
    for (const x of [g0 + 1.6, (g0 + g1) / 2, g1 - 1.6]) block(dark, x - 0.25, -98, x + 0.25, -97.5, z - 1, z + 3.3)
    if (D) railing(dark, [[g0, -96], [g1, -96]], () => z, 1.2, 2.2)
  }
  // kiosks at the ends of the U
  block(white, 28.6, 76.1, 36, 79.1, 0, 7.6, conc); block(white, -35.6, 73.6, -30.8, 76.8, 0, 7.9, conc)

  // ---- press box over the west side's back rows
  {
    const z = 8.9, x0 = -58.4, x1 = -53
    block(white, x0, -9.6, x1, 10.7, z - 2.2, z + 1.2, conc)
    block(win, x0 + 0.1, -9.5, x1 - 0.1, 10.6, z + 1.2, z + 3.5)
    block(white, x0 - 0.2, -9.9, x1 + 0.7, 11, z + 3.5, z + 4.4, conc, true)
    const k = D ? 9 : 5
    for (let i = 0; i <= k; i++) panel(white, [x1 - 0.1, -9.5], [x1 - 0.1, 10.6], Math.max(0, (20.1 * i) / k - 0.13), Math.min(20.1, (20.1 * i) / k + 0.13), z + 1.2, z + 3.5, 0.05)
  }

  // ---- the video board, 60 x 40 ft, facing the field
  block(dark, -8.2, 75.2, 10.2, 76.6, 4.4, 17.2, dark, true)
  panel(win, [-8.2, 75.2], [10.2, 75.2], 0.5, 17.9, 5, 16.7)
  for (const x of [-5, 7]) block(dark, x - 0.5, 75.5, x + 0.5, 76.4, 0, 4.4)

  // ---- masts
  for (const [x, y] of [[62.3, 38.5], [61.6, -46], [55, -76], [-61.5, 40.5], [-61.5, -46], [-52, -79]] as XY[]) mast(conc, lamp, [x, y], [0, y * 0.4], 5, deck([x, y]) + 30, D)

  if (!D) navy.take(dark) // the low model's six materials: the board's dark frame shares the navy
  await writeLod('clt-memorial-stadium', 'American Legion Memorial Stadium', [
    { part: white, material: finish('memorial-white', 0xf5f2ec) },
    { part: conc, material: finish('memorial-concrete', 0xc9c9c4) },
    { part: navy, material: finish('memorial-navy', 0x56679a) },
    { part: stone, material: finish('memorial-fieldstone', 0xb9a58b) },
    { part: dark, material: finish('memorial-black', 0x4a4f57) },
    { part: win, material: PALETTE.window },
    { part: lamp, material: FLOODLIGHT },
    { part: walk, material: finish('path', 0xe8e4dc) },
    { part: lawn, material: finish('grass', 0x95a273) },
    { part: casing, material: finish('path-casing', 0xb9b6ae) },
  ], { bearing: 308, osm: 'relation/12495038', height: 38.4 }, D, -0.4)
}
if (import.meta.main) { await build(false); await build(true) }
