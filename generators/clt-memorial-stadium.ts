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
 * - NAIP (USGS, after the rebuild): plan, seat colours, stair aisles, mast
 *   shadows.
 * - Photos (Wikimedia Commons): Bobby Brandon,
 *   "AmericanLegionMemorialStadiumMay2021.jpg" (CC BY-SA 4.0; the whole bowl
 *   from its north-west corner); City Dweller 2, "American Legion Memorial
 *   Stadium April 2022.jpg" (CC BY-SA 4.0; Gate 2, booth and canopy).
 * - Published: 40 x 60 ft video board (charlotteindependence.com); the wall
 *   recycled and the Art Deco booths recreated (AIA North Carolina awards).
 * - Ground: Mapterhorn. The 2016 lidar predates the rebuild and still has the
 *   old upper stands, so no building height is taken from it.
 * Measured from the terrain: the back row and concourse, level at 8.4 m, the
 * height of the old bowl's walkway, which runs level down both sides; the
 * 2021 photo shows the new back row level too. Estimated: its fall to the
 * gates' ground, about 7 m; building heights 3.8 m,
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
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, endWall, mast, panel, prism, quad, railing, rake, triangulate, wall, writeLod, type Pair, type XY } from './clt-stadium-kit'

// level round the bowl, easing down to the 7th Street gates
const deck = (p: XY) => 8.8 - 1.3 * Math.max(0, Math.min(1, (-80 - p[1]) / 14))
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

async function build(D: boolean) {
  const white = new Part(), conc = new Part(), navy = new Part(), stone = new Part(), dark = new Part(), win = new Part()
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
  const ring: XY[] = [...EDGE, ...PAIRS.map((p) => p.b)]
  for (const [i, j, k] of triangulate(ring)) white.tri([...ring[i], deck(ring[i])], [...ring[j], deck(ring[j])], [...ring[k], deck(ring[k])])
  wall(stone, [PAIRS[N - 1].b, ...EDGE, PAIRS[0].b], 0, deck, -1)
  // a low white parapet behind the last row at the corners, a rail elsewhere
  if (D) railing(dark, PAIRS.map((p) => p.b), deck, 5)

  // ---- white concourse buildings
  for (const { p, face, n } of BUILDINGS) {
    const z = deck(p[0]), zs = z + 3.8
    prism(p, z - 2.5, zs - 0.35, white, null); prism(p, zs - 0.35, zs, white, conc)
    const L = Math.hypot(face[1][0] - face[0][0], face[1][1] - face[0][1])
    // openings toward the field: serving hatches and square doorways by turns
    const k = D ? n : Math.max(1, n - 1)
    for (let i = 0; i < k; i++) { const c = (L * (i + 0.5)) / k, w = i % 2 ? 1.1 : 2.1; panel(win, ...face, c - w, c + w, z + (i % 2 ? 0.05 : 1), z + 2.7) }
    if (D) for (const h of [1.3, 2.9]) panel(conc, ...face, 0, L, z + h, z + h + 0.08, 0.03) // the render's joints
  }

  // ---- the gates: a stepped booth, a black canopy, the building beside it
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -58 : 48.4, x1 = x0 + 9.6, c = x0 + 4.8, y0 = -101.2, y1 = -95, z = 7.4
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
  for (const [x, y] of [[62.3, 38.5], [61.6, -46], [55, -76], [-61.5, 40.5], [-61.5, -46], [-52, -79]] as XY[]) mast(conc, win, [x, y], [0, y * 0.4], 5, deck([x, y]) + 30, D)

  await writeLod('clt-memorial-stadium', 'American Legion Memorial Stadium', [
    { part: white, material: finish('memorial-white', 0xf5f2ec) },
    { part: conc, material: finish('memorial-concrete', 0xc9c9c4) },
    { part: navy, material: finish('memorial-navy', 0x56679a) },
    { part: stone, material: finish('memorial-fieldstone', 0xb9a58b) },
    { part: dark, material: finish('memorial-black', 0x4a4f57) },
    { part: win, material: PALETTE.window },
  ], { bearing: 308, osm: 'relation/12495038', height: 38.4 }, D, -0.4)
}
if (import.meta.main) { await build(false); await build(true) }
