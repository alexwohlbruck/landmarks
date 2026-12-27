/**
 * Atrium Health Carolinas Medical Center (1000 Blythe Blvd; the main
 * hospital, grown from the 1940 Charlotte Memorial Hospital through towers
 * and wings of the 1970s to 2000s, including the Rush S. Dickson Tower),
 * Charlotte — original procedural geometry, CC0-1.0.
 * bun generators/clt-carolinas-medical-center.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor (the
 * centroid of the OSM outline way/239256536) on the lowest ground. Placed at
 * bearing 330.6, square to the hospital's own grid (its wings run about 32
 * degrees off OSM's minimum rectangle): -y faces Blythe Boulevard's main
 * entrance drive and the curved glass front, +y the old hospital to the
 * north-north-west.
 *
 * Identity, in order:
 *  - a huge cluster of pale cream precast wings and towers of different
 *    heights, flat-roofed with plant, read as one campus;
 *  - the entrance front: Levine Children's Hospital (2007, Karlsberger), a
 *    curved wall of banded green glass between a white corner tower and the
 *    cross-shaped Rush S. Dickson Tower, with a blue canopy and a glass-roofed
 *    porte-cochere at their feet;
 *  - window bands on the cream walls.
 * The whole outline is modelled (OSM draws it as one way, so the model must
 * stand in for all of it): a podium along the outline to 14 m, and above it
 * blocks from the lidar, each an 8 m cell rounded to a 6 m height band and
 * merged into rectangles. The entrance front, south of y -28, is drawn by hand.
 *
 * Signs: none is drawn. The one sign an open photo shows is the green Tree of
 * Life high on the corner tower's east face, in the 2012 aerial; the hospital's
 * signs were replaced in April 2019
 * (https://atriumhealth.org/about-us/newsroom/news/2019/04/cmc-name) and no
 * open photo shows that wall since. Today's "Atrium Health | Carolinas Medical
 * Center" on the low granite wall in the entrance drive is only in the
 * hospital's own photos, and is not part of the building.
 *
 * Evidence:
 *  - OSM: outline way/239256536; parts way/239265600 (Rush S. Dickson
 *    Tower, 11 levels) and way/239265602 (the long diagonal wing); the
 *    multipolygon relation/6259021 (building=hospital, layer 1, wholly inside
 *    the outline, found by tools/overlap.ts) is replaced too. Plan and
 *    the curved front from the outline.
 *  - Lidar: USGS_LPC_NC_Phase4_Mecklenburg_2016 (flown 2016-17), 2 m grid,
 *    read in this frame. Ground falls from 15.5 m (west) to 5.0 m (east, the
 *    model's base) above the crop's lowest return. Measured above the base:
 *    the wings 15 to 55 m; the curved front 43; the white block behind it
 *    49.5 (plant 52); the corner tower 50.5 (plant 52); the Dickson Tower 45,
 *    its stem 47; the glass court roof 11.3; the blue canopy 7 to 10.
 *  - NC OneMap orthophoto (Orthoimagery_Latest; "free and unrestricted use
 *    policy", https://www.nconemap.gov/pages/terms): the plan of the entrance
 *    front, corner by corner; it agrees with the lidar. OSM's outline has the
 *    Dickson Tower about 6 m too far west, and takes in the canopy and court.
 *  - NAIP (tools/usgs.py naip, 160 m half-size, laid over OSM): the wings,
 *    the curved front, two helipads.
 *  - Photos (Wikimedia Commons): "Carolinas Medical Center.jpg" (Atrium
 *    Health, CC BY-SA 4.0, aerial from the south-east over the entrance:
 *    the curved green glass front, the white towers, the cream wings,
 *    https://commons.wikimedia.org/wiki/File:Carolinas_Medical_Center.jpg);
 *    "Carolinas Medical Center, Charlotte, NC - panoramio.jpg" (James
 *    Willamor, CC BY-SA 3.0, aerial from the south-west: the wings and
 *    towers behind the parking decks,
 *    https://commons.wikimedia.org/wiki/File:Carolinas_Medical_Center,_Charlotte,_NC_-_panoramio.jpg).
 *    No commercial imagery.
 *  - Architect of Levine Children's Hospital: Robins & Morton, the builder,
 *    https://www.robinsmorton.com/project/carolinas-medical-center-levine-childrens-hospital/
 *  - Look-only, no shape taken from them: the photos on that page and on the
 *    hospital's own page about its new signs.
 *  - Terrain (Mapterhorn): tools/terrain.ts check; elevation 0.
 *
 * Left out (separate OSM buildings, not part of the outline): Medical Center
 * Plaza (way/239151522) and its parking deck (way/239151508), Morehead
 * Medical Plaza (way/239151523), the Scott Employee Parking Deck
 * (way/48910227), the hospital buildings way/239151528 and way/239256537,
 * the building way/239256539, and the new tower under construction to the
 * south (way/1412653952).
 *
 * Reworked December 2026: the curved front stood 7 m too far out at its west
 * end, over the canopy's place, with a solid 14 m podium where the drive and
 * the court are, and the Dickson Tower was a heap of 8 m cells at 42 to 48 m.
 *
 * Estimated: the window bands (one 4 m band every 7.6 m, two storeys); the
 * rows of windows on the entrance front (two storeys a panel); the glass's
 * bands (eight storeys, counted in the 2012 aerial); posts. The glass-walled
 * opening high in the curved front is drawn flat. Doubts: the wings behind are
 * lidar blocks; lidar is 2016, and the aerial shows a white-roofed building
 * put up since in the angle west of the Dickson Tower, left out because
 * nothing open gives its height; the architects of the older wings are not
 * named in any source found.
 */
import { Part } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { area, cap, onWall, panel, save, walls, type XY } from './chi-aon-center'

const BEARING = 330.6
const ANCHOR: [number, number] = [35.2036952, -80.8385721]
const POD = 14, FRONT = 43

const cream = new Part(), win = new Part(), green = new Part(), white = new Part(), roof = new Part(), canopy = new Part()

const OUTLINE: XY[] = [[61.5, 46.0], [61.6, 72.8], [56.1, 72.7], [56.1, 77.9], [51.9, 82.6], [45.7, 88.2], [39.0, 93.2], [32.6, 97.2], [24.4, 101.2], [17.2, 103.8], [8.3, 105.4], [0.1, 105.5], [1.9, 73.0], [-0.9, 72.9], [-1.3, 83.9], [-8.2, 84.0], [-17.3, 84.0], [-17.0, 78.2], [-17.1, 72.5], [-39.4, 72.6], [-39.6, 77.6], [-52.9, 78.1], [-56.0, 78.2], [-56.3, 81.1], [-62.9, 81.4], [-65.4, 81.5], [-65.4, 86.1], [-75.2, 85.9], [-74.6, 61.4], [-79.4, 61.2], [-86.5, 61.1], [-86.3, 36.9], [-79.7, 36.8], [-74.1, 36.6], [-73.8, 14.5], [-46.7, 14.9], [-46.6, 7.6], [-22.3, 7.8], [-22.1, -10.0], [-76.9, -10.9], [-76.9, -0.6], [-106.5, -0.5], [-106.6, 3.5], [-125.1, 3.0], [-125.0, -35.2], [-74.6, -35.3], [-72.0, -35.3], [-68.4, -35.3], [-68.5, -48.3], [-71.7, -48.2], [-71.5, -86.0], [-65.3, -86.3], [-64.8, -62.4], [-39.8, -36.9], [-33.7, -36.9], [-33.8, -43.6], [-25.4, -45.5], [88.0, -45.5], [88.2, -36.4], [89.9, -36.4], [89.8, -27.5], [87.5, -27.5], [87.2, -16.8], [89.9, -16.8], [89.3, 46.1]]
/** x0, y0, x1, y1 and the roof's height. */
const BLOCKS: [number, number, number, number, number][] = [
  [-126.0, -36.0, -102.0, -28.0, 18.0],
  [-102.0, -36.0, -78.0, -28.0, 24.0],
  [-78.0, -36.0, -70.0, -12.0, 42.0],
  [-126.0, -28.0, -110.0, 4.0, 18.0],
  [-110.0, -28.0, -78.0, -4.0, 30.0],
  [-70.0, -28.0, -46.0, -12.0, 42.0],
  [-46.0, -28.0, -30.0, -20.0, 48.0],
  [10.0, -28.0, 26.0, -12.0, 48.0],
  [26.0, -28.0, 58.0, -12.0, 42.0],
  [58.0, -28.0, 66.0, 44.0, 48.0],
  [-46.0, -20.0, -38.0, -12.0, 42.0],
  [-38.0, -20.0, -30.0, -12.0, 48.0],
  [66.0, -20.0, 74.0, 44.0, 48.0],
  [74.0, -20.0, 82.0, 44.0, 42.0],
  [-14.0, -12.0, 2.0, 20.0, 48.0],
  [2.0, -12.0, 26.0, 20.0, 24.0],
  [26.0, -12.0, 34.0, -4.0, 42.0],
  [34.0, -12.0, 50.0, 20.0, 36.0],
  [50.0, -12.0, 58.0, 44.0, 48.0],
  [82.0, -12.0, 90.0, 44.0, 42.0],
  [26.0, -4.0, 34.0, 28.0, 36.0],
  [-70.0, 12.0, -62.0, 28.0, 24.0],
  [-62.0, 12.0, -38.0, 20.0, 18.0],
  [-22.0, 12.0, -14.0, 20.0, 48.0],
  [-62.0, 20.0, -54.0, 36.0, 24.0],
  [-54.0, 20.0, -38.0, 28.0, 18.0],
  [-38.0, 20.0, -6.0, 44.0, 42.0],
  [-6.0, 20.0, 2.0, 28.0, 48.0],
  [2.0, 20.0, 10.0, 44.0, 42.0],
  [10.0, 20.0, 18.0, 28.0, 24.0],
  [18.0, 20.0, 26.0, 28.0, 36.0],
  [34.0, 20.0, 42.0, 28.0, 36.0],
  [42.0, 20.0, 50.0, 36.0, 48.0],
  [-78.0, 28.0, -62.0, 44.0, 18.0],
  [-54.0, 28.0, -46.0, 60.0, 18.0],
  [-46.0, 28.0, -38.0, 44.0, 42.0],
  [-6.0, 28.0, 2.0, 52.0, 42.0],
  [10.0, 28.0, 42.0, 44.0, 42.0],
  [-86.0, 36.0, -78.0, 60.0, 18.0],
  [-62.0, 36.0, -54.0, 44.0, 18.0],
  [42.0, 36.0, 50.0, 84.0, 36.0],
  [-78.0, 44.0, -70.0, 84.0, 18.0],
  [-70.0, 44.0, -54.0, 52.0, 24.0],
  [-46.0, 44.0, -22.0, 52.0, 18.0],
  [-22.0, 44.0, -6.0, 60.0, 24.0],
  [2.0, 44.0, 26.0, 76.0, 30.0],
  [26.0, 44.0, 42.0, 52.0, 36.0],
  [50.0, 44.0, 58.0, 76.0, 36.0],
  [-70.0, 52.0, -62.0, 84.0, 18.0],
  [-62.0, 52.0, -54.0, 68.0, 24.0],
  [-46.0, 52.0, -38.0, 68.0, 24.0],
  [-38.0, 52.0, -22.0, 76.0, 18.0],
  [-6.0, 52.0, 2.0, 84.0, 18.0],
  [26.0, 52.0, 34.0, 60.0, 24.0],
  [34.0, 52.0, 42.0, 84.0, 36.0],
  [-54.0, 60.0, -46.0, 68.0, 24.0],
  [-22.0, 60.0, -6.0, 76.0, 18.0],
  [26.0, 60.0, 34.0, 100.0, 30.0],
  [-62.0, 68.0, -38.0, 76.0, 18.0],
  [-62.0, 76.0, -54.0, 84.0, 18.0],
  [-14.0, 76.0, -6.0, 84.0, 18.0],
  [2.0, 76.0, 10.0, 108.0, 24.0],
  [10.0, 76.0, 26.0, 100.0, 30.0],
  [34.0, 84.0, 42.0, 92.0, 30.0],
  [10.0, 100.0, 18.0, 108.0, 24.0],
  // round the entrance front, read from the lidar
  [-30.0, -28.0, -3.0, -12.0, 48.0],
  [-3.0, -28.0, 10.0, -12.0, 48.0],
  [-3.0, -45.5, 61.0, -28.0, 22.0],
]

const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)

/** Window bands on wall a→b between z0 and z1, two storeys each. */
function bands(a: XY, b: XY, z0: number, z1: number) {
  const { L } = onWall(a, b)
  if (L < 8 || z1 - z0 < 6) return
  for (let z = z0 + 2.4; z + 3 < z1 - 1; z += 7.6) panel(win, a, b, 1.2, L - 1.2, z, Math.min(z + 4, z1 - 1.2), 0.05)
}

// --- Podium along the outline, stopping behind the entrance front.
const O = ccw(OUTLINE)
walls(cream, O, 0, POD)
cap(roof, O, POD)
for (let i = 0; i < O.length; i++) bands(O[i], O[(i + 1) % O.length], 0, POD)

/** The lowest roof touching wall a→b from outside: what shows starts there. */
function showsFrom(a: XY, b: XY) {
  const { L, u, n } = onWall(a, b)
  let low = Infinity
  for (let s = 1; s < L; s += 2) {
    const x = a[0] + u[0] * s + n[0] * 0.5, y = a[1] + u[1] * s + n[1] * 0.5
    low = Math.min(low, Math.max(POD, ...BLOCKS.filter(([x0, y0, x1, y1]) => x > x0 && x < x1 && y > y0 && y < y1).map((q) => q[4])))
  }
  return low
}

// --- Lidar blocks above the podium; walls inside a taller neighbour are left out.
for (const [x0, y0, x1, y1, h] of BLOCKS) {
  const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  cap(roof, r, h)
  for (let i = 0; i < 4; i++) {
    const a = r[i], b = r[(i + 1) % 4], z = showsFrom(a, b)
    if (z >= h) continue
    panel(cream, a, b, 0, onWall(a, b).L, z, h, 0)
    bands(a, b, z, h)
  }
}

// --- The entrance front, from the aerial and the lidar.
/** A flat-roofed volume with a low parapet edge. */
function volume(r: XY[], z0: number, h: number) { walls(cream, r, z0, h); cap(roof, r, h) }
/** Columns of windows on wall a→b, two storeys a panel. */
function windows(a: XY, b: XY, n: number, z0: number, z1: number, wide = 1.7) {
  const { L } = onWall(a, b), rows = Math.round((z1 - z0) / 7.2), step = (z1 - z0) / rows
  for (let i = 0; i < n; i++) for (let k = 0; k < rows; k++) panel(win, a, b, ((i + 0.5) * L) / n - wide / 2, ((i + 0.5) * L) / n + wide / 2, z0 + k * step, z0 + (k + 1) * step - 1.6, 0.05)
}

{ // Rush S. Dickson Tower: a cross of wings with cut corners, and its stem
  const D: XY[] = [[-20.4, -100], [-5.4, -100], [-5.4, -78.4], [1.7, -72.2], [21.3, -72], [21.3, -57], [2, -57], [-2.3, -52], [-2.3, -28], [-25.4, -28], [-25.4, -55], [-27.5, -57.5], [-48.8, -57.5], [-48.8, -72], [-27, -72], [-20.4, -79]]
  volume(D, 0, 45)
  windows(D[1], D[2], 5, 13, 42); windows(D[3], D[4], 5, 13, 42)
  windows(D[14], D[15], 2, 13, 42); windows(D[13], D[14], 5, 13, 42); windows(D[15], D[0], 5, 13, 42)
  windows(D[4], D[5], 3, 13, 42); windows(D[5], D[6], 5, 13, 42); windows(D[7], D[8], 5, 24, 42); windows(D[9], D[10], 6, 16, 42)
  windows(D[11], D[12], 5, 13, 42)
  for (const [a, b] of [[D[0], D[1]], [D[12], D[13]]] as [XY, XY][]) panel(win, a, b, onWall(a, b).L / 2 - 0.7, onWall(a, b).L / 2 + 0.7, 13, 42, 0.05) // one slot up each end
  { const { L } = onWall(D[2], D[3]); panel(green, D[2], D[3], L / 2 - 1.8, L / 2 + 1.8, 11.3, 44, 0.06) } // the tall glass in the inner corner
}

{ // Levine Children's Hospital: the white block, the corner tower and the curved glass
  const W: XY[] = [[21.3, -73], [70, -73], [70, -47.5], [21.3, -47.5]]
  volume(W, 0, 49.5)
  windows([22, -73], [34, -73], 3, 13, 42, 2)
  const plant = [[31, -62.5, 57, -58.5, 52], [36.5, -47.5, 54, -40, 47.5]]
  for (const [x0, y0, x1, y1, h] of plant) volume([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], h > 50 ? 49.5 : 22, h)
  const T: XY[] = [[60.8, -38], [68.7, -38.4], [69.2, -50], [84.6, -50], [86.2, -45], [86.2, -36.3], [92, -36.3], [92, -27.1], [88.2, -27.1], [88.2, -16.7], [60.8, -16.7]]
  volume(T, 0, 50.5)
  volume([[71.5, -48], [79.5, -48], [79.5, -36], [71.5, -36]], 50.5, 53)
  windows(T[6], T[7], 1, 13, 42); windows(T[8], T[9], 2, 13, 42)

  const G: XY[] = [[35, -81.8], [46, -82.4], [57, -81.5], [64, -78], [70.5, -73.5], [77, -68], [82, -62], [86, -55], [88.3, -47], [88.5, -36.5]]
  const S: XY[] = [...G, [70, -36.5], [70, -72], [35, -72]]
  walls(green, S, 0, FRONT)
  cap(roof, S, FRONT)
  const storey = (FRONT - 5) / 8
  for (let i = 0; i < G.length - 1; i++) {
    const { L } = onWall(G[i], G[i + 1])
    for (let k = 0; k < 8; k++) panel(win, G[i], G[i + 1], 0, L, 5.6 + k * storey, 5.6 + k * storey + 1.7, 0.05)
    panel(white, G[i], G[i + 1], 0, L, FRONT - 0.7, FRONT, 0.1)
  }
  // the opening high between the middle fins: a white wall of windows behind the glass
  for (const [i, s0, s1] of [[2, 1.5, 7.8], [3, 0, 5]]) {
    panel(white, G[i], G[i + 1], s0, s1, 27, 40.5, 0.1)
    for (const z of [28.5, 33, 37.5]) panel(win, G[i], G[i + 1], s0 + 1, s1 - 1, z, z + 1.8, 0.14)
  }
  // four upright fins, the middle two a little taller
  for (const [i, top] of [[0, FRONT + 0.4], [2, FRONT + 1.4], [5, FRONT + 1.4], [7, FRONT + 0.4]]) {
    const { P } = onWall(G[i], G[i + 1]), z0 = i ? 0 : 12
    const q = [P(0, 0, 0), P(0, 0, 0.9), P(1, 0, 0.9), P(1, 0, 0)].map(([x, y]) => [x, y] as XY)
    walls(white, ccw(q), z0, top); cap(white, ccw(q), top)
  }
}

{ // the glass-roofed porte-cochere, and the blue canopy beside it
  const slab = (side: Part, top: Part, r: XY[], z0: number, z1: number) => { walls(side, r, z0, z1); cap(top, r, z1); cap(side, r, z0, false) }
  const post = (x: number, y: number, z: number) => walls(white, [[x - 0.45, y - 0.45], [x + 0.45, y - 0.45], [x + 0.45, y + 0.45], [x - 0.45, y + 0.45]], 0, z)
  slab(cream, win, [[-5.4, -93.8], [9.6, -93.8], [17.3, -85.9], [17.3, -72], [1.7, -72.2], [-5.4, -78.4]], 6.8, 11.3)
  slab(canopy, canopy, [[17.4, -81.7], [29.6, -85.9], [30.8, -89.6], [45, -85.9], [58, -81], [35, -81], [35, -72], [17.4, -72]], 6.4, 7.6)
  for (const [x, y] of [[19.5, -80], [28.5, -74.5], [36.5, -84.5]]) { // its raised ribs, falling to the front
    const w = 1.6, l = 7
    canopy.quad([x, y, 7.6], [x + w, y, 7.6], [x + w, y + l * 0.8, 10], [x, y + l * 0.8, 10])
    canopy.tri([x, y, 7.6], [x, y + l * 0.8, 10], [x, y + l * 0.8, 7.6])
    canopy.tri([x + w, y, 7.6], [x + w, y + l * 0.8, 7.6], [x + w, y + l * 0.8, 10])
    canopy.quad([x + w, y + l * 0.8, 7.6], [x, y + l * 0.8, 7.6], [x, y + l * 0.8, 10], [x + w, y + l * 0.8, 10])
  }
  post(-3.5, -92.5, 6.8); post(9, -92.5, 6.8); post(16, -85.5, 6.8); post(30.5, -87.5, 6.4); post(44, -84.8, 6.4)
}

if (import.meta.main) {
  await save('clt-carolinas-medical-center', 'Atrium Health Carolinas Medical Center', ANCHOR, BEARING, [
    { part: cream, material: finish('cmc-cream', 0xebe6da) },
    { part: win, material: PALETTE.window },
    { part: green, material: windowVariant(2, 0x3f7a6a) },
    { part: white, material: PALETTE.trim },
    { part: roof, material: PALETTE.roof },
    { part: canopy, material: finish('cmc-canopy-blue', 0x3f6fae) },
  ], 6500)
}
