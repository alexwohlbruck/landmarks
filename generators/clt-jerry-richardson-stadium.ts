/**
 * Jerry Richardson Stadium (McColl-Richardson Field), UNC Charlotte, 2012.
 * Jenkins·Peer Architects with DLR Group; 15,314 seats. Procedural, CC0-1.0.
 *   bun generators/clt-jerry-richardson-stadium.ts
 *
 * Frame: turned to bearing 310°, so the field runs along y, the brick
 * football center (Judy W. Rose Football Center) closes the south end and
 * the press box stands on the west side. Anchor: OSM centre of
 * way/1205686572. z = 0 is 0.3 m under the field, the lowest ground, as the
 * map stands it; the concourse is z = 8. The bowl is dug into the hill and
 * the map's terrain already has the pit (7.7 m), so elevation is 0.
 *
 * Identity: a horseshoe of silver bleachers sunk below a level concourse;
 * the red-brick football center with its three hipped roofs, portico and
 * terrace closing the open end; the big video board over it; the glass-faced
 * press box with a brick arcade behind; eight floodlight masts.
 *
 * Evidence
 * - OSM: every outline (way/1054116847 stand, …848 to …852 and …859 to …865
 *   buildings), within about 1 m of NAIP.
 * - Lidar, USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019 (flown 2016), 1 m:
 *   the rake (1.5 to 8 m), press box 13.6 m with its ridge at 15.8, football
 *   center terrace 7.9, roofs 13.5 and ridges 15.8, outbuildings 12.5, tall
 *   masts 49.8, corner masts 33.8, gate piers 13.2 and 10.8.
 * - NAIP (USGS): plan, the block of green chairbacks before the press box.
 * - Photos (Wikimedia Commons): Alex G., "Jerry Richardson Stadium.jpg"
 *   (CC BY 2.0); Ken Lund, four views (CC BY-SA 2.0); Stanton49, "JRS
 *   Entrance 3.jpg", "NewScoreboard.jpg", "Judy Rose Center.JPG", "SC State
 *   vs. Charlotte … pano-2023.jpg" (CC BY-SA 3.0/4.0); Ml92399, "JRS
 *   uncc.jpg" (CC BY-SA 4.0; aerial from the east).
 * - Wikipedia: dates, architects, capacity.
 * Estimated: the size of the present video board (after the 2016 flight; its
 * proportions from NewScoreboard.jpg, its width a little over the old 22 m);
 * window sizes. Left out: the field, tents, lettering, the temporary upper
 * bleachers in "JRS uncc.jpg" (absent from NAIP and the 2023 photo), the
 * miner statue. Doubt: no photo shows the outbuildings' street sides closely.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { block, building, endWall, hip, mast, panel, panels, prism, quad, railing, rake, subdivide, wall, writeLod, type Pair, type XY } from './clt-stadium-kit'

const CON = 8 // concourse
const PAIRS: Pair[] = ([
  [35.8, -55.3, 50.6, -66.3], [37.3, -53.4, 54.8, -60.7], [39.5, -41.1, 57.8, -42.7], [40, 49.9, 58.8, 51.1], [38.5, 62.1, 56.2, 69.3], [35, 66.9, 47.3, 81.6], [29.7, 69.7, 34.5, 88.3],
  [-27, 70.3, -31.4, 89.4], [-32.2, 67.6, -44.9, 82.8], [-35.6, 63.3, -53.9, 70.7], [-37.7, 51, -56.9, 52.9], [-38.7, -40.2, -57.6, -41.5], [-37, -52.4, -54.9, -59.5], [-34.3, -55.8, -49.6, -66.8],
] as [number, number, number, number][]).map(([a, b, c, d]) => ({ f: [a, b], b: [c, d] }))

// Outbuildings, OSM.
const OUT: XY[][] = [
  [[-99.9, 74.6], [-81.5, 71.4], [-82.5, 65.4], [-84.5, 65.7], [-86.1, 55.9], [-86.1, 18.3], [-84.2, 18.2], [-84.3, 12.1], [-98.3, 12.6], [-98.2, 18.7], [-93.6, 18.5], [-93.4, 56.7], [-91.7, 66.9], [-95.5, 67.5], [-95.8, 65.8], [-101.2, 66.8]],
  [[-101.3, -61.8], [-82.8, -59.3], [-83.6, -53.1], [-85.6, -53.4], [-87, -43.6], [-86.1, -6], [-84.1, -6], [-84.1, 0], [-98.1, 0.2], [-98.1, -5.8], [-93.5, -5.9], [-94.3, -44.1], [-92.9, -54.3], [-96.6, -54.9], [-96.9, -53.1], [-102.4, -53.8]],
  [[89.3, -73.5], [82.5, -72.2], [87, -45.4], [87.3, -7.6], [85.7, -7.6], [85.8, -2], [98.7, -2.2], [98.6, -7.6], [94.1, -7.6], [93.8, -46]],
  [[101.4, 72.8], [83, 70.2], [83.9, 64], [85.8, 64.3], [87.3, 54.5], [86.5, 17], [84.7, 17], [84.6, 10.8], [98.6, 10.8], [98.6, 16.9], [94, 16.8], [94.6, 55.1], [93.1, 65.3], [96.8, 65.8], [97.1, 64.1], [102.6, 64.8]],
  [[108.3, 89.4], [110.2, 76.7], [86.2, 73.2], [84.3, 86]],
  [[75.9, -40.4], [72.6, -59.4], [65.7, -58.3], [69, -39.2]],
  [[-64, 68.7], [-66.1, 56], [-72.7, 57.2], [-70.6, 69.8]],
  [[-68.2, -37.6], [-65.4, -56.8], [-71.8, -57.7], [-74.7, -38.5]],
  [[-75.5, -77.7], [-73.2, -81], [-82.6, -87.7], [-84.9, -84.4]],
]

async function build(D: boolean) {
  const brick = new Part(), pale = new Part(), silver = new Part(), green = new Part(), steel = new Part(), win = new Part(), lamp = new Part()

  // ---- the horseshoe
  const P = subdivide(PAIRS, D ? 11 : 15)
  const chair = (i: number) => { const y = (P[i].f[1] + P[i + 1].f[1]) / 2, x = P[i].f[0]; return x < 0 && y > -24 && y < 32 }
  rake(P, 1.5, () => CON, (i) => (chair(i) ? green : silver), D ? 18 : 6, pale, (i) => i > 0 && i < P.length - 1, 1.3, () => green)
  wall(pale, P.map((p) => p.f), 0, () => 1.7, -1)
  wall(pale, P.map((p) => p.b), 4, () => CON, 1)
  quadTop(P, pale)
  endWall(pale, P[0], 0, 1.7, CON, [-0.6, -0.8, 0])
  endWall(pale, P[P.length - 1], 0, 1.7, CON, [0.6, -0.8, 0])
  if (D) railing(steel, P.map((p) => p.b), () => CON, 5)

  // ---- press box: glass-faced front, hipped brick arcade behind
  block(brick, -68.3, -19.6, -61.7, 32.4, 6, 10, pale)
  block(win, -68.3, -19.4, -61.9, 32.2, 10, 13.1)
  block(pale, -68.3, -19.6, -61.6, 32.4, 13.1, 13.7, pale, true)
  const nm = D ? 17 : 8
  for (let k = 0; k <= nm; k++) { const s = (51.6 * k) / nm; panel(pale, [-61.9, -19.4], [-61.9, 32.2], Math.max(0, s - 0.12), Math.min(51.6, s + 0.12), 10, 13.1, 0.06) }
  if (D) panel(pale, [-61.9, -19.4], [-61.9, 32.2], 0, 51.6, 11.95, 12.1, 0.08)
  block(brick, -74.8, -20.1, -68.3, 32.7, 6, 14.1)
  hip(steel, -75.3, -20.6, -67.8, 33.2, 14.1, 15.9)
  panel(pale, [-74.8, 32.7], [-74.8, -20.1], 0, 52.8, 13.5, 14.1)
  panels(win, [-74.8, 32.7], [-74.8, -20.1], 7, 45.8, 9, 3, CON, 12.6, true)
  panels(win, [-74.8, 32.7], [-74.8, -20.1], 1.5, 5.5, 1, 1.8, CON, 12, true)
  panels(win, [-74.8, 32.7], [-74.8, -20.1], 47.3, 51.3, 1, 1.8, CON, 12, true)

  // ---- outbuildings
  for (const [i, o] of OUT.entries()) {
    building(o, 4.5, i === 8 ? 11.8 : 12.6, brick, pale, pale)
    if (D) prism(o.map(([x, y]) => [x * 1.0004, y * 1.0004] as XY), 9.4, 9.6, pale, null)
  }
  const serve = (a: XY, b: XY, n: number, w = 3.4) => panels(win, a, b, 2, Math.hypot(b[0] - a[0], b[1] - a[1]) - 2, D ? n : Math.ceil(n / 2), D ? w : w * 1.7, CON + 1, CON + 3)
  serve([-86.1, 18.3], [-86.1, 55.9], 6); serve([-87, -43.6], [-86.1, -6], 6)
  serve([87.3, -7.6], [87, -45.4], 6); serve([87.3, 54.5], [86.5, 17], 6)
  serve([69, -39.2], [65.7, -58.3], 3); serve([-66.1, 56], [-64, 68.7], 2); serve([-65.4, -56.8], [-68.2, -37.6], 3)

  // ---- the football center: field-level storey and terrace
  const C = -0.6
  const low: XY[] = [[-34.8, -76], [33.7, -76], [33.7, -64.9], [24.5, -64.8], [24.5, -61.6], [9.6, -61.5], [9.6, -60.2], [-10, -60.1], [-10, -61.4], [-25.1, -61.4], [-25.1, -64.3], [-34.7, -64.3]]
  prism(low, 0, 7.4, brick, null)
  prism(low, 7.4, 7.9, pale, pale)
  // terrace parapet, brick with a pale cap
  const edge: XY[] = [[33.7, -64.9], [24.5, -64.8], [24.5, -61.6], [9.6, -61.5], [9.6, -60.2], [-10, -60.1], [-10, -61.4], [-25.1, -61.4], [-25.1, -64.3], [-34.7, -64.3]]
  for (let i = 0; i < edge.length - 1; i++) {
    const [a, b] = [edge[i], edge[i + 1]], x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y1 = Math.max(a[1], b[1]), y0 = Math.min(a[1], b[1])
    block(brick, x0, x1 - x0 > 1 ? y1 - 0.4 : y0, x1 - x0 > 1 ? x1 : x0 + 0.4, y1, 7.9, 8.75, pale)
  }
  const F = (x0: number, x1: number, y: number): [XY, XY] => [[x1, y], [x0, y]] // a north-facing wall
  panel(win, ...F(-10, 9.6, -60.05), 8.2, 11.4, 0.3, 5.2, 0.12, true) // the tunnel
  panels(win, ...F(-10, 9.6, -60.05), 2, 6, 1, 3.2, 1.6, 5, true); panels(win, ...F(-10, 9.6, -60.05), 13.6, 17.6, 1, 3.2, 1.6, 5, true)
  for (const [x0, x1, y] of [[-25.1, -10, -61.36], [9.6, 24.5, -61.5]] as const) panels(win, ...F(x0, x1, y), 0.8, x1 - x0 - 0.8, 3, 3.1, 1.8, 4.6)
  for (const [x0, x1, y] of [[-34.7, -25.1, -64.25], [24.5, 33.7, -64.8]] as const) panels(win, ...F(x0, x1, y), 0.8, x1 - x0 - 0.8, 2, 2.3, 1.8, 4.6)
  // upper storey
  block(brick, -24.7, -99, 22.7, -76.2, 0, 13.0); block(pale, -24.9, -99.2, 22.9, -76, 13.0, 13.6)
  for (const [x0, x1] of [[-34.9, -23.6], [22.6, 33.7]] as const) {
    block(brick, x0, -100, x1, -75.4, 0, 13.4); block(pale, x0 - 0.15, -100.15, x1 + 0.15, -75.25, 13.4, 14)
    hip(steel, x0 - 0.5, -100.5, x1 + 0.5, -74.9, 14, 15.9)
    panels(win, ...F(x0, x1, -75.4), 0.6, x1 - x0 - 0.6, 3, 2.5, 9, 12.3)
    panels(win, [x0, -100], [x1, -100], 0.6, x1 - x0 - 0.6, 3, 2.5, 9, 12.3)
  }
  panels(win, [33.7, -100], [33.7, -75.4], 1.5, 23, D ? 6 : 4, D ? 2.4 : 3.4, 9, 12.3)
  panels(win, [33.7, -100], [33.7, -75.4], 1.5, 23, D ? 6 : 4, D ? 2.4 : 3.4, 2, 5.6)
  panels(win, [-34.9, -75.4], [-34.9, -100], 1.5, 23, D ? 6 : 4, D ? 2.4 : 3.4, 9, 12.3)
  for (const [x0, x1] of [[-23.6, -9.7], [8.3, 22.6]] as const) {
    panels(win, ...F(x0, x1, -76.2), 0.6, x1 - x0 - 0.6, D ? 4 : 3, D ? 2.4 : 3.4, 9, 11.6)
    panels(win, [x0, -99], [x1, -99], 0.6, x1 - x0 - 0.6, D ? 4 : 3, D ? 2.4 : 3.4, 9, 11.6)
  }
  // the portico: a hipped centre block with three arches between paired columns
  block(brick, -9.7, -104.4, 8.3, -73.4, 0, 13.2); block(pale, -9.9, -104.6, 8.5, -71.2, 13.2, 14, pale, true)
  hip(steel, -10.3, -86, 8.9, -70.8, 14, 15.9)
  for (const x of [-9.7, 6.9]) block(brick, x, -73.4, x + 1.4, -71.5, 7.9, 13.2)
  panels(win, ...F(-7.6, 6.4, -73.4), 0.4, 13.6, 3, 3, 7.9, 12.4, true)
  for (const x of [-7.2, -2.7, 1.5, 6]) for (const dx of D ? [-0.55, 0.55] : [0]) block(pale, x + dx - (D ? 0.3 : 0.6), -72.2, x + dx + (D ? 0.3 : 0.6), -71.6, 7.9, 13.2)
  panels(win, [-9.7, -104.4], [8.3, -104.4], 1, 17, 3, 3.2, 8.6, 12.2, true)
  // walkways from the terrace to the concourse on both sides
  block(pale, -56, -76, -34.8, -67.5, 6.7, 7.9, pale, true); block(brick, -50, -67.8, -34.8, -67.4, 7.9, 8.8, pale)
  block(pale, 33.7, -78.5, 60, -74.5, 6.7, 7.9, pale, true); block(brick, 33.7, -74.9, 58, -74.5, 7.9, 8.8, pale)
  block(pale, 50, -78, 52, -75, 1, 6.7)

  // ---- the video board
  {
    const y = -88, x0 = C - 13, x1 = C + 13
    block(green, x0, y - 1.3, x1, y + 1.2, 18, 28.6, green, true)
    block(steel, x0 + 3.6, y - 1.1, x1 - 3.6, y + 1.0, 28.6, 31.2, green)
    block(steel, x0 + 3, y - 1, x1 - 3, y + 1.0, 16.2, 18, green, true)
    panel(win, ...F(x0, x1, y + 1.2), 4.9, 21.1, 18.5, 28.1, 0.08) // the screen
    for (const s of [0.4, 21.7]) panel(steel, ...F(x0, x1, y + 1.2), s, s + 3.9, 18.5, 28.1, 0.08)
    if (D) panel(pale, ...F(x0, x1, y + 1.0), 5, 21, 16.7, 17.5, 0.08)
    // the C plaque breaking the top edge
    prism([[C - 1.4, y + 1.25], [C + 1.4, y + 1.25], [C + 1.4, y + 1.7], [C - 1.4, y + 1.7]], 27.4, 31.8, pale, pale)
    for (const x of [-8.5, 0, 8.5]) {
      block(pale, C + x - 0.45, y - 0.5, C + x + 0.45, y + 0.4, 13.5, 18)
      quad(pale, [[C + x - 0.4, y - 0.5, 18], [C + x + 0.4, y - 0.5, 18], [C + x + 0.4, y - 5, 13.6], [C + x - 0.4, y - 5, 13.6]], [0, -1, 1] as V3)
    }
  }

  // ---- gate 3 on the campus axis: tall brick piers, lower ones either side
  for (const x of [-5.3, -0.4, 4.2, 9.2]) block(brick, x - 0.9, 102.2, x + 0.9, 104, 7, 12.8, pale)
  for (const x of [-20, -15.5, 14.5, 19]) block(brick, x - 0.6, 102.4, x + 0.6, 103.6, 7, 10.8, pale)
  if (D) { railing(steel, [[-20, 103], [-6, 103]], () => 8.2, 1, 1.9); railing(steel, [[10, 103], [19, 103]], () => 8.2, 1, 1.9) }

  // ---- floodlight masts (lidar)
  for (const [x, y] of [[-96.5, -26.5], [-96, 36], [101, -28], [101, 34.5]] as XY[]) mast(silver, lamp, [x, y], [0, y * 0.4], 6, 49.8, D, 8)
  for (const [x, y] of [[-61, 91], [-60, -80.5], [62.5, -80.5], [64, 90]] as XY[]) mast(silver, lamp, [x, y], [0, 0], 6, 33.7, D, 6.4)

  if (!D) silver.take(steel) // the low model's six materials: the two metals share one
  await writeLod('clt-jerry-richardson-stadium', 'Jerry Richardson Stadium', [
    { part: brick, material: finish('jrs-brick', 0xb5695a) },
    { part: pale, material: finish('jrs-concrete', 0xe3dccf) },
    { part: silver, material: finish('jrs-aluminium', 0xb9bfc2) },
    { part: green, material: finish('jrs-green', 0x4a7a68) },
    { part: steel, material: finish('jrs-metal-roof', 0x7d858b) },
    { part: win, material: PALETTE.window },
    { part: lamp, material: FLOODLIGHT },
  ], { bearing: 310, osm: 'way/1205686572', height: 50 }, D)
}
/** A narrow cap along the stand's back edge, level with the concourse. */
function quadTop(P: Pair[], part: Part) {
  for (let i = 0; i < P.length - 1; i++) {
    const o = (p: Pair): V3 => { const d = Math.hypot(p.b[0] - p.f[0], p.b[1] - p.f[1]); return [p.b[0] + ((p.b[0] - p.f[0]) / d) * 0.8, p.b[1] + ((p.b[1] - p.f[1]) / d) * 0.8, CON + 0.05] }
    quad(part, [[...P[i].b, CON + 0.05], [...P[i + 1].b, CON + 0.05], o(P[i + 1]), o(P[i])], [0, 0, 1])
  }
}
if (import.meta.main) { await build(false); await build(true) }
