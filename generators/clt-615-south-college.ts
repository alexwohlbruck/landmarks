/**
 * 615 South College (Regions 615, 2017, John Portman & Associates),
 * Charlotte — original procedural geometry, CC0-1.0.
 * bun generators/clt-615-south-college.ts writes the low model and .detail.glb.
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor (the
 * centroid of the OSM outline way/713125795) on the lowest ground. Placed at
 * bearing 49.3, square to Uptown's grid: -x faces north-west to South Tryon,
 * -y faces south-west to I-277, +y faces The Westin.
 *
 * Identity, in order:
 *  - a 19-storey box of blue glass in pale silver bands, strongly horizontal;
 *  - two notches cut into its corners: a low one at the west (-x, -y) corner
 *    and a high one at the south (+x, -y) corner, each a two-storey void;
 *  - a wide, thin, pale canopy floating over a glass screen storey;
 *  - the white REGIONS sign with its green pyramid on that screen.
 *
 * SIGN (December 2026 rework; lettered as the exception STYLE.md allows for
 * famous signs, at the owner's request). One sign, on the north-west screen at
 * its south-west end: the green pyramid with its white rays, then REGIONS in
 * white Roman capitals, a tall R and small capitals. Traced from City Dweller
 * 2's September 2025 photo, rectified on the fitted screen plane: 15.4 m over
 * all, the R 2.1 m tall, the small capitals 1.6 m. Regions renewed and
 * extended its lease in early 2026. No open night photo was found, so the sign
 * is left unlit.
 *
 * Evidence:
 *  - OSM: outline way/713125795 (91 m, 19 levels); parts way/1351490869 (the
 *    tower, 82 m, 43 x 55 m), way/1351490870 (12 m strip on the north-east
 *    side), way/1351490871 (10 m wing on the south-east side). Plan from these.
 *  - Published: 19 floors, 79.1 m to the roof (CTBUH,
 *    https://www.skyscrapercenter.com/building/615-south-college/29961).
 *  - Photos (Wikimedia Commons, daylight):
 *    "615 S College building.jpg" (Jt12081988, CC BY-SA 4.0,
 *    https://commons.wikimedia.org/wiki/File:615_S_College_building.jpg);
 *    "615 Regions viewed from South Tryon St bridge Mid-September 2025.jpg"
 *    (City Dweller 2, CC BY-SA 4.0,
 *    https://commons.wikimedia.org/wiki/File:615_Regions_viewed_from_South_Tryon_St_bridge_Mid-September_2025.jpg).
 *  - MEASURED by solving both cameras together against the plan (1 to 2 px):
 *    storeys 4.15 +- 0.05 m; the canopy's edge straight above the walls on all
 *    four sides (+- 0.2 m), 6.4 m above the last floor band, its soffit sloping
 *    down 1.1 m over 1.65 m; the screen set back 2 m on the north-west and 3 m
 *    on the south-west; the two top storeys set back 2 m along the northern
 *    half of the north-west face, over a terrace that also cuts 4.3 m off the
 *    north-east end; both notches (extent and storeys).
 *  - The total height is OSM's 82 m for the tower part: a 6 m lobby, 17 storeys
 *    of 4.1 m, and the crown. The lidar (2016) caught it half built; not used.
 *
 * Changed from the first model, all beside the sign or fixed by the same fit:
 * the canopy no longer overhangs the walls (was 2.5 m) and its edge is at 82.1 m
 * (was 81.5) over a 5.2 m screen (was 2.5); the notches moved to their
 * real storeys, 26.5-33.5 m (was 14-22) and 51.1-58.1 m (was 46-54), the low one
 * 20 x 24 m (was 24 x 8), the high one 20 m long (was 11).
 *
 * The low model draws one band to two storeys, the detail model every storey.
 * Doubts: the north-east and south-east faces are unphotographed and drawn
 * plain, and so is the high notch's depth on the south-east (8 m); the low
 * wing's facades are not photographed; the canopy's struts are left out.
 * OSM's parking deck way/1351490868 (5 m, a separate building) is drawn under
 * the 10 m wing; the model covers 36 % of it and does not replace it.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, inset, onWall, panel, rect, walls, type XY } from './chi-aon-center'
import { save } from './avl-city-hall'
import { extrudeRings, svgRings } from './clt-duke-energy-plaza'

const BEARING = 49.3
const ANCHOR: [number, number] = [35.221516, -80.8480876]

const X0 = -27.8, X1 = 15.5, Y0 = -28.5, Y1 = 26.7
const LOBBY = 6, STOREY = 4.1, FLOORS = 17
/** Top of the floor band `k` storeys below the crown's terrace. */
const level = (k: number) => LOBBY + STOREY * (FLOORS - k)
const Z0 = level(0), EDGE = Z0 + 6.4, SOFFIT = Z0 + 5.25
const BAND = 1.2

/** An ellipse as a closed path. */
const oval = (x: number, y: number, a: number, b: number) => {
  const p = a * 0.5523, q = b * 0.5523
  return `M${x + a},${y} C${x + a},${y + q} ${x + p},${y + b} ${x},${y + b} C${x - p},${y + b} ${x - a},${y + q} ${x - a},${y} C${x - a},${y - q} ${x - p},${y - b} ${x},${y - b} C${x + p},${y - b} ${x + a},${y - q} ${x + a},${y} Z`
}
/** REGIONS as outlines, centimetres on the sign, y up, traced from the 2025 photo. */
const LETTERS = [
  'M361,316 L361,308 C378,306 387,300 387,285 L387,138 C387,122 378,116 361,115 L361,107 L463,107 L463,115 C440,117 430,122 430,138 L430,200 L440,200 L505,107 L582,107 L582,115 C565,118 555,125 545,138 L488,212 C520,222 538,240 538,265 C538,298 510,316 455,316 Z M430,302 L450,302 C478,302 492,290 492,262 C492,232 475,215 445,214 L430,214 Z',
  'M600,270 L600,262 C614,261 620,256 620,246 L620,134 C620,124 614,119 600,118 L600,110 L718,110 L726,148 L717,148 C708,128 698,122 672,122 L661,122 L661,184 L675,184 C690,184 696,178 698,164 L706,164 L706,216 L698,216 C696,203 690,198 675,198 L661,198 L661,258 L680,258 C700,258 708,252 713,236 L722,236 L720,270 Z',
  'M902,232 L900,268 C880,274 862,278 842,278 C785,278 750,242 750,192 C750,140 786,107 842,107 C866,107 886,112 906,119 L906,166 C906,178 910,182 920,184 L920,191 L848,191 L848,184 C862,182 866,178 866,166 L866,128 C860,122 852,120 844,120 C812,120 794,146 794,194 C794,240 812,265 844,265 C868,265 884,254 893,232 Z',
  'M944,270 L944,262 C958,260 963,256 963,244 L963,136 C963,123 958,119 944,118 L944,110 L1024,110 L1024,118 C1010,119 1005,123 1005,136 L1005,244 C1005,256 1010,260 1024,262 L1024,270 Z',
  `${oval(1141, 192, 89, 86)} ${oval(1141, 192, 45, 73)}`,
  'M1255,270 L1255,262 C1268,260 1274,255 1274,245 L1274,136 C1274,122 1268,118 1254,117 L1254,110 L1310,110 L1310,117 C1296,118 1290,123 1290,136 L1290,222 L1390,107 L1404,107 L1404,245 C1404,256 1410,261 1424,262 L1424,270 L1368,270 L1368,262 C1382,261 1388,256 1388,245 L1388,170 L1306,270 Z',
  'M1537,234 L1535,270 C1520,275 1508,278 1496,278 C1466,278 1450,260 1450,236 C1450,212 1464,200 1490,188 C1512,177 1520,168 1520,150 C1520,131 1510,120 1494,120 C1476,120 1464,132 1458,154 L1449,154 L1450,116 C1466,110 1480,107 1498,107 C1532,107 1552,126 1552,156 C1552,182 1536,194 1508,207 C1488,216 1480,224 1480,240 C1480,256 1488,265 1500,265 C1514,265 1524,254 1529,234 Z',
]

function build(detail: boolean) {
  const band = new Part(), glass = new Part(), shade = new Part(), white = new Part(), green = new Part(), roof = new Part()

  /** A storey range k1..k0 of the tower: pale walls with ribbon windows. Walls in `dark` are a notch's glass. */
  const layer = (r: XY[], k1: number, k0: number, dark: number[] = []) => {
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], { L, P } = onWall(a, b), z0 = level(k1), z1 = level(k0)
      const p = dark.includes(i) ? shade : band
      p.quad(P(0, z0), P(L, z0), P(L, z1), P(0, z1))
      if (p === shade) { if (detail) panel(band, a, b, 0, L, level(k1 - 1) - BAND, level(k1 - 1), 0.05); continue }
      const step = detail ? 1 : 2
      if (L > 4) for (let k = k1; k > k0; k -= step) panel(glass, a, b, 0.3, L - 0.3, level(k), level(k - step) - BAND)
    }
  }
  const full: XY[] = rect(X0, Y0, X1, Y1)

  // --- The lobby, and the storeys between the notches.
  walls(band, full, 0, level(16))
  for (let i = 0; i < 4; i++) {
    const a = full[i], b = full[(i + 1) % 4], { L } = onWall(a, b)
    panel(glass, a, b, 0.6, L - 0.6, 0.6, LOBBY - BAND)
    panel(glass, a, b, 0.3, L - 0.3, LOBBY, level(16) - BAND)
  }
  layer(full, 16, 12)
  layer([[X0 + 20, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, Y0 + 24], [X0 + 3, Y0 + 24], [X0 + 3, Y0 + 2.2], [X0 + 20, Y0 + 2.2]], 12, 10, [4, 5, 6, 7])
  layer(full, 10, 6)
  layer([[X0, Y0], [-4.7, Y0], [-4.7, Y0 + 7], [X1 - 1.3, Y0 + 7], [X1 - 1.3, Y0 + 8], [X1, Y0 + 8], [X1, Y1], [X0, Y1]], 6, 4, [1, 2, 3, 4])
  layer(full, 4, 2)
  /** A notch's terrace, its soffit and the floor band that runs on along its outer edges. */
  const notch = (r: XY[], k1: number, k0: number, edges: [XY, XY][]) => {
    cap(roof, r, level(k1)); cap(band, r, level(k0) - BAND, false)
    for (const [a, b] of edges) panel(band, a, b, 0, onWall(a, b).L, level(k0) - BAND, level(k0), 0)
  }
  notch([[X0, Y0], [X0 + 20, Y0], [X0 + 20, Y0 + 2.2], [X0 + 3, Y0 + 2.2], [X0 + 3, Y0 + 24], [X0, Y0 + 24]], 12, 10, [[[X0, Y0 + 24], [X0, Y0]], [[X0, Y0], [X0 + 20, Y0]]])
  notch([[-4.7, Y0], [X1, Y0], [X1, Y0 + 8], [X1 - 1.3, Y0 + 8], [X1 - 1.3, Y0 + 7], [-4.7, Y0 + 7]], 6, 4, [[[-4.7, Y0], [X1, Y0]], [[X1, Y0], [X1, Y0 + 8]]])

  // --- The top two storeys: the tall glass bay stands back behind a terrace.
  const BY = -0.4, NE = 22.4, SX = X0 + 2
  const top: XY[] = [[X0, Y0], [X1, Y0], [X1, NE], [SX, NE], [SX, BY], [X0, BY]]
  layer(top, 2, 0)
  { // the bay is one sheet of glass up to the canopy, with a deep band across it
    const a: XY = [SX, NE], b: XY = [SX, BY], { L } = onWall(a, b)
    panel(glass, a, b, 0, L, level(2), Z0 + 0.1, 0.1)
    panel(band, a, b, 0, L, Z0 - 6.7, Z0 - 5.4, 0.16)
    if (detail) for (const z of [Z0 - 1.6, Z0 - 0.4]) panel(band, a, b, 0, L, z, z + 0.14, 0.16)
  }
  cap(roof, [[X0, BY], [SX, BY], [SX, NE], [X1, NE], [X1, Y1], [X0, Y1]], level(2))
  cap(roof, top, Z0)

  // --- The screen storey and the canopy over it.
  const S: XY[] = rect(SX, Y0 + 3, X1 - 5.8, NE)
  walls(glass, S, Z0, EDGE - 0.3)
  if (detail) for (let i = 0; i < 4; i++) {
    const a = S[i], b = S[(i + 1) % 4], { L } = onWall(a, b)
    panel(band, a, b, 0, L, Z0 + 1.35, Z0 + 1.47, 0.05)
    const n = Math.round(L / 3)
    for (let k = 1; k < n; k++) panel(shade, a, b, (k * L) / n - 0.05, (k * L) / n + 0.05, Z0, SOFFIT, 0.04)
  }
  const inner = inset(full, 1.65)
  walls(band, inner, SOFFIT, EDGE - 0.25, full) // the sloping soffit
  walls(band, full, EDGE - 0.25, EDGE)
  cap(band, inner, SOFFIT, false)
  cap(roof, full, EDGE)

  if (detail) { // rails round the terraces
    const rail = (a: XY, b: XY, z: number) => {
      const { L, P } = onWall(a, b), n = Math.max(1, Math.round(L / 2.4))
      const bar = (s0: number, s1: number, z0: number, z1: number) => { for (const [i, j] of [[s0, s1], [s1, s0]]) band.quad(P(i, z0, -0.2), P(j, z0, -0.2), P(j, z1, -0.2), P(i, z1, -0.2)) }
      bar(0, L, z + 1.0, z + 1.1)
      for (let k = 0; k <= n; k++) bar((k * L) / n - 0.04, (k * L) / n + 0.04, z, z + 1.0)
    }
    rail([X0, Y1], [X0, BY], level(2)); rail([X1, Y1], [X0, Y1], level(2)); rail([X1, NE], [X1, Y1], level(2))
    rail([-4.7, Y0], [X1, Y0], level(6)); rail([X1, Y0], [X1, Y0 + 8], level(6)); rail([X0, Y0], [X0 + 20, Y0], level(12)); rail([X0, Y0 + 24], [X0, Y0], level(12))
  }

  // --- REGIONS, standing 0.4 m off the north-west screen; the reader's right is -y.
  {
    const n = detail ? 5 : 2, out = 0.4, depth = detail ? 0.25 : 0
    const place = (x: number, y: number, w: number): V3 => [SX - out - w, -8 - x / 100, Z0 + 1 - y / 100]
    const flip = (r: XY[]): XY[] => r.map(([x, y]) => [x, -y])
    for (const d of LETTERS) extrudeRings(white, svgRings(d, n, detail ? 1 : 12).map(flip), depth, place, detail ? shade : null)
    extrudeRings(green, [flip([[13, 107], [300, 107], [147, 316]])], depth, place, detail ? shade : null)
    // the white rays fanning up from the middle of the base
    for (const [u0, u1, v] of [[122, 78, 200], [135, 112, 238], [147, 147, 256], [159, 182, 238], [172, 218, 200]])
      white.tri(place(u0 - 7, -107, depth + 0.05), place(u0 + 7, -107, depth + 0.05), place(u1, -v, depth + 0.05))
  }

  // --- Low parts: the 12 m strip (way/1351490870) and the 10 m wing (way/1351490871).
  for (const [r, h] of [
    [[[-23.0, 26.7], [15.6, 26.7], [15.4, 29.5], [13.1, 29.5], [13.1, 30.7], [-23.0, 30.8]] as XY[], 12],
    [[[15.5, -28.5], [29.1, -28.5], [29.0, 22.2], [15.5, 22.2]] as XY[], 10],
  ] as [XY[], number][]) {
    walls(band, r, 0, h)
    cap(roof, r, h)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], { L } = onWall(a, b)
      if (L < 6) continue
      panel(glass, a, b, 1.0, L - 1.0, 1.0, h - 1.6)
    }
  }
  return { band, glass, shade, white, green, roof }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const k = build(detail)
    await save('clt-615-south-college', '615 South College', ANCHOR, BEARING, [
      { part: k.band, material: finish('regions-615-band', 0xccd4d8) },
      { part: k.glass, material: { ...PALETTE.window, color: 0x7296b4 } },
      { part: k.shade, material: finish('regions-615-shade', 0x56687a) },
      { part: k.white, material: finish('regions-615-letters', 0xf6f7f5) },
      { part: k.green, material: finish('regions-615-green', 0x62b84a) },
      { part: k.roof, material: PALETTE.roof },
    ], detail)
  }
}
