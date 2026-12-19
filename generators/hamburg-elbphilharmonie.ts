/**
 * Elbphilharmonie, Hamburg (Herzog & de Meuron, 2007-2016, on Werner
 * Kallmorgen's Kaispeicher A of 1963): original procedural geometry, CC0-1.0.
 * bun generators/hamburg-elbphilharmonie.ts
 * Writes models/hamburg-elbphilharmonie.glb (Low) and
 * models/hamburg-elbphilharmonie.detail.glb (High: every pane joint and
 * storey line, swelling panes, rounder shapes and a finer roof).
 *
 * Model frame: x east, y north, z up, metres, bearing 0. Origin = 9.98421 E,
 * 53.54129 N. z is the height above German sea level (NHN): y = 0 is the
 * water round the quay, the lowest ground under the footprint. The quay the
 * brick stands on is about 8.5 m up, so below it the walls are a plain
 * concrete plinth.
 *
 * What makes it the Elbphilharmonie, and how each is drawn
 * 1. The wave roof: eight concave bowls between sharp ridges, rising to
 *    points on the walls from 109 m at the western tip to about 80 m, white,
 *    with the three roof openings and a thin dark rim along the glass.
 * 2. The glass: silvery, printed panes with a clear, darker oval left free
 *    over one to three of them; beside some joints a pane swells out and
 *    bends the joint or opens it into a dark almond slit; and U-shaped
 *    loggias with a pale rim and ceiling, a dark window and a belly of glass.
 *    South and north are read pane by pane off two photos flattened with the
 *    surveyed corners and roof peaks (0.1 to 0.4 m off at the check points);
 *    the east wall is read off the same north photo at a slant, the west wall
 *    off a dusk photo. The print's soft edge is one paler ring, not a dot
 *    grid. Low has flat ovals, the loggias as a pale strip over a dark bowl,
 *    and slits only where they are tall or on the east wall.
 * 3. The red brick Kaispeicher below, with its grid of small square windows,
 *    the slots with their concrete landings and the big window on the west end.
 * 4. The recessed Plaza gap between brick and glass.
 * 5. The two arches that open the Plaza into the glass: the broad shallow
 *    vault on the Elbe side with its columns and the tall rounded one towards
 *    the city, both smooth white shells running down to the Plaza floor,
 *    framed in dark.
 *
 * Sources
 * - OSM way/24981342 (outline) and building:part ways 525401027, 527238886,
 *   527238887, (c) OpenStreetMap contributors, ODbL: the four corners, and
 *   527238886 as the line of the recessed Plaza walls.
 * - Digitales Hoehenmodell Hamburg, bDOM (surface model, 1 m, 2022),
 *   (c) Freie und Hansestadt Hamburg, LGV, dl-de/by-2-0, tile
 *   dom1_32_565_5932: the roof's bowls and ridges.
 *   https://suche.transparenz.hamburg.de/dataset/digitales-hoehenmodell-hamburg-bdom
 * - DOP orthophoto 2025, same publisher and licence
 *   (https://geodienste.hamburg.de/wms_dop_zeitreihe_unbelaubt): the roof's
 *   ridges and openings.
 * - Published (https://de.wikipedia.org/wiki/Elbphilharmonie,
 *   https://en.wikipedia.org/wiki/Elbphilharmonie): about 110 m high, the
 *   eastern side about 30 m lower, the Plaza at 37 m, 26 floors.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Elbphilharmonie from south, 2024", Tdn70, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_from_south,_2024.jpg
 *   "Elbphilharmonie from north, 2024", Tdn70, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_from_north,_2024.jpg
 *   "Elbphilharmonie from south-2025-msu-4907-", Matthias Suessen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_from_south-2025-msu-4907-.jpg
 *   "Elbphilharmonie msu 2018 N-7526", Matthias Suessen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_msu_2018_N-7526.jpg
 *   "Elbphilharmonie Hamburg August 2023", Niels Johannes, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_Hamburg_August_2023.jpg
 *   "Hubschrauberflug Hamburg", Mario Lang, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Hubschrauberflug_Hamburg.jpg
 *   "\"Cap San Diego\" & Elbphilharmonie elbseitig (Hamburg, 2019)",
 *     JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:%22Cap_San_Diego%22_%26_Elbphilharmonie_elbseitig_(Hamburg,_2019).jpg
 *   "Hamburg, Elbphilharmonie -- 2023 -- 6565" and "-- 6568", Dietmar Rabich,
 *     CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Elbphilharmonie_--_2023_--_6565.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Elbphilharmonie_--_2023_--_6568.jpg
 *   "Elbphilharmonie Hamburg" (2016, under construction), Thomas Wolf,
 *     www.foto-tw.de, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_Hamburg.jpg
 *   "Elbphilharmonie South facade 2017", sophiabrandenburg, CC0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_South_facade_2017.jpg
 *   "Hamburg, Elbphilharmonie -- 2023 -- 6569" and "-- 6602", Dietmar
 *     Rabich, CC BY-SA 4.0 (the loggias, slits and swelling panes close up)
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Elbphilharmonie_--_2023_--_6569.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Elbphilharmonie_--_2023_--_6602.jpg
 *   "Elbphilharmonie, Februar 2015-4962", Raimond Spekking, CC BY-SA 4.0
 *     (the pane grid and almond slits)
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie,_Februar_2015-4962.jpg
 *   "Elbphilharmonie - Hamburg 03", H. Zell, CC BY-SA 3.0 (the Elbe arch)
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie_-_Hamburg_03.jpg
 *   "Elbphilharmonie-Nacht-(Hamburg)-msu-2021-4955-", Matthias Suessen,
 *     CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Elbphilharmonie-Nacht-(Hamburg)-msu-2021-4955-.jpg
 *
 * Measured / published / estimated
 * - Measured on the surface model: the ridge lines, and each bowl's depth and
 *   curve (fitted, 0.3 to 0.7 m rms). The west wall's roofline.
 * - Measured by fitting a camera to roof corners and peaks in "from south,
 *   2024", "from south-2025" and "from north, 2024" (4-6 px rms) and
 *   flattening each wall: the other three rooflines, brick top 36 m, glass
 *   from 39.3 m, quay 8-9 m, the slots, brick windows, arches and loggias, to
 *   about 1 m; which panes carry a slit and which are lit at night (south and west).
 * - Estimated: the pane size (about 2.15 by 3.35 m, from the photos' joints),
 *   how far panes swell and loggias reach back, which way each slit opens,
 *   the slits behind the cranes, the lit rooms of the north and east walls, the east wall's
 *   windows and entrance (one oblique photo, half hidden), the depth of both
 *   arch vaults, the north plinth's posts.
 * - Left out: the three harbour cranes on the quay (separate structures), the
 *   quay itself and its stairs, the roof's round aluminium discs, railings.
 * - Night: the lit panes of the south and west walls follow "from
 *   south-2025", as do the lit slot landings; the Plaza band and arches glow
 *   and the brick is washed from its foot. The north and east walls' lit
 *   rooms are invented.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

type XY = [number, number]
type UZ = [number, number]

const QUAY = 8.5, BRICK = 36, GLASS = 39.3

// ===== Plan: the four corners (OSM way/24981342) ============================
const SW: XY = [-62.6, 7.6], SE: XY = [50.1, -46], NE: XY = [43.5, 36.9], NW: XY = [-63.9, 28.6]
/** The recessed Plaza walls (OSM way/527238886), one corner per outline corner. */
const iSW: XY = [-53.1, 5.3], iSE: XY = [47.1, -42.8], iE: XY = [41.7, 11.7], iNE: XY = [41.5, 34], iNW: XY = [-59.1, 26.5]

/** A wall's frame: u runs left to right seen from outside; d is out of the wall. */
function wallFrame(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const N: V3 = [t[1], -t[0], 0]
  const P = (u: number, z: number, d = 0): V3 => [a[0] + t[0] * u + N[0] * d, a[1] + t[1] * u + N[1] * d, z]
  return { L, N, P }
}
type Wall = ReturnType<typeof wallFrame> & { top: UZ[] }

// ===== Roof data (surface model) ============================================
/**
 * The roofline along each wall as [u, height], u from the wall's left end:
 * traced against the sky on the flattened photos (west: surface model), with a
 * sharp point wherever two of its curves meet.
 */
const TOP_S: UZ[] = [[0, 109.1], [1.4, 107.3], [3, 106.4], [5.1, 105.1], [7.7, 103.1], [10.9, 100.4], [14.5, 97.8], [18.5, 96], [22.7, 94.9], [26.7, 94.6], [30.3, 94.9], [33.5, 95.6], [36.1, 96.6], [38.2, 97.6], [39.8, 98.5], [41.2, 99.8], [42.6, 97.8], [44.2, 95.9], [46.1, 93.6], [48.5, 90.9], [51.4, 88.2], [54.8, 85.6], [58.6, 83.2], [62.7, 81.4], [66.8, 80.5], [70.9, 80.2], [74.7, 80.8], [78.1, 81.8], [81, 83], [83.4, 84.2], [85.3, 85.6], [86.9, 86.6], [88.3, 87.9], [89.6, 86.6], [91.2, 85.8], [93.3, 84.4], [95.9, 82.9], [99.1, 81.4], [102.7, 79.9], [106.5, 78.6], [110.4, 77.9], [114, 77.8], [117.2, 78.1], [119.8, 78.8], [121.9, 79.6], [123.5, 80.5], [124.8, 81.6]]
const TOP_E: UZ[] = [[0, 81.6], [2.9, 80.6], [4.8, 79.9], [7.2, 79.4], [10.1, 79], [13.5, 78.9], [17.2, 79], [21.1, 79.6], [25.1, 80.4], [28.8, 81.5], [32.2, 82.7], [35.1, 83.8], [37.5, 84.8], [39.4, 85.6], [41, 86.4], [42.3, 87.2], [43.7, 86], [45.3, 85.2], [47.4, 84.2], [49.9, 82.7], [53.1, 81], [56.7, 79.2], [60.7, 78.5], [64.8, 78.5], [68.7, 78.9], [72.4, 79.8], [75.5, 80.8], [78.1, 81.8], [80.1, 82.7], [81.8, 83.2], [83.16, 83.1]]
const TOP_N: UZ[] = [[0, 83.1], [1.4, 81.8], [3.3, 81.4], [5.9, 80.9], [9.2, 80.5], [13.1, 80.5], [17.3, 81.1], [21.2, 82.3], [24.5, 83.8], [27.1, 85.4], [29, 86.6], [30.4, 87.9], [31.8, 86.6], [33.3, 85.9], [35.1, 85], [37.3, 84.1], [40, 83.2], [43.1, 82.4], [46.7, 82], [50.5, 82], [54.5, 82.5], [58.5, 83.7], [62.3, 86.1], [65.9, 88.7], [69, 91.3], [71.7, 93.4], [73.9, 95.4], [75.7, 97.1], [77.2, 98.3], [78.6, 99.9], [80, 98.2], [81.8, 97.2], [84.2, 96.1], [87.4, 94.9], [91.2, 94.4], [95.1, 94.6], [98.9, 95.6], [102.1, 97], [104.5, 98.4], [106.3, 99.5], [107.72, 100.9]]
const TOP_W: UZ[] = [[0, 100.9], [4.3, 99], [6.5, 98.9], [9.1, 99.4], [14.1, 102.3], [16.1, 104], [18.5, 106.4], [21.04, 109.1]]

const south: Wall = { ...wallFrame(SW, SE), top: TOP_S }
const east: Wall = { ...wallFrame(SE, NE), top: TOP_E }
const north: Wall = { ...wallFrame(NE, NW), top: TOP_N }
const west: Wall = { ...wallFrame(NW, SW), top: TOP_W }
// End each profile exactly on its corner, so neighbouring walls meet.
for (const w of [south, east, north, west]) w.top[w.top.length - 1][0] = w.L

function interp(line: UZ[], u: number) {
  if (u <= line[0][0]) return line[0][1]
  for (let i = 1; i < line.length; i++) {
    const [u0, z0] = line[i - 1], [u1, z1] = line[i]
    if (u <= u1) return z0 + (z1 - z0) * (u - u0) / (u1 - u0)
  }
  return line[line.length - 1][1]
}

/**
 * The two arches in the glass: the bottom edge of the wall rises along them.
 * The Elbe one is broad and shallow (u 57.3-85, 5.45 m high, its top off
 * centre), the city one a tall half ellipse (u 27.5-37.2, 15.1 m high).
 */
let ARCH_S: UZ[] = [], ARCH_N: UZ[] = []
function setArches(n: number) {
  const half = (i: number) => -Math.cos(Math.PI * i / n)
  ARCH_S = Array.from({ length: n + 1 }, (_, i): UZ => {
    const x = half(i)
    return [70 + x * (x < 0 ? 12.7 : 15), GLASS + 5.45 * Math.max(0, 1 - x * x) ** 0.8]
  })
  ARCH_N = Array.from({ length: n + 1 }, (_, i): UZ => {
    const x = half(i)
    return [32.35 + 4.85 * x, GLASS + 15.1 * Math.sqrt(Math.max(0, 1 - x * x)) ** 0.9]
  })
}
const archOf = (w: Wall) => (w === south ? ARCH_S : w === north ? ARCH_N : undefined)
function bottomOf(w: Wall, u: number) {
  const a = archOf(w)
  return a && u > a[0][0] && u < a[a.length - 1][0] ? interp(a, u) : GLASS
}

// Interior ridge lines [x, y, z], from the surface model.
const R: Record<string, V3[]> = {
  SWN1: [[-58.3, 10.5, 106.2], [-54.3, 13.9, 103.5], [-50.3, 17.2, 101.6], [-46.3, 20.5, 100.3], [-42.3, 23.9, 99.6], [-38.1, 27, 99.6]],
  N1S2: [[-32.8, 26, 98.6], [-32, 20.8, 97.2], [-31.9, 15.5, 96.2], [-31.5, 10.3, 95.8], [-30, 5.3, 95.7], [-28.1, 0.4, 96.8], [-27.1, -4.7, 98.1]],
  N1X: [[-30.2, 27.9, 97.1], [-26.3, 24.3, 94.1], [-22, 21, 91.8], [-18.1, 17.4, 90.7], [-14, 14, 90.8], [-10.1, 10.4, 92.1]],
  XS1: [[-3.9, 2.6, 90.9], [-1.5, -1.7, 88.7], [1, -5.8, 86.9], [3.6, -9.9, 85.7], [5.9, -14.2, 85.1], [8.5, -18.3, 85.3], [11, -22.5, 85.9], [13.6, -26.6, 87.2]],
  N2X: [[10.7, 30.6, 86.6], [8, 26.6, 85.5], [5, 22.8, 85.3], [1.9, 19.1, 86.2], [-0.9, 15.2, 87.9], [-4, 11.5, 90.7]],
  XS2: [[-10.3, 4, 91], [-14.2, 0.5, 89.8], [-18, -3.1, 91.1], [-21.8, -6.6, 94.5]],
  N2E1: [[17.2, 30.5, 86.6], [20.4, 26.8, 85.1], [23.7, 23.1, 84], [26.9, 19.4, 83.4], [30.6, 16, 82.6], [33.5, 12, 83.2], [36.9, 8.5, 83.6], [40.2, 4.8, 84.5], [42.5, 0.2, 85.6]],
  E1S1: [[42.6, -6, 85.5], [39, -9.5, 84.1], [35.4, -13.1, 83.3], [31.9, -16.7, 83.1], [28.2, -20.1, 83.5], [24.5, -23.5, 84.6], [21, -27.1, 86.3]],
}
const SADDLE: V3 = [-6.6, 7, 93]

// ===== Geometry helpers =====================================================
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crossV = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

/** A flat triangle wound to face the side `out` points to; slivers dropped. */
function tri(part: Part, a: V3, b: V3, c: V3, out: V3) {
  let n = crossV(sub(b, a), sub(c, a))
  const l = Math.hypot(...n)
  if (l < 1e-3) return
  if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) { [b, c] = [c, b]; n = [-n[0], -n[1], -n[2]] }
  part.tri(a, b, c)
}
/** A planar convex polygon facing `out`. */
function poly(part: Part, pts: V3[], out: V3) {
  for (let i = 1; i < pts.length - 1; i++) tri(part, pts[0], pts[i], pts[i + 1], out)
}

/** A repeatable pseudo-random number in 0..1 for a bay. */
const hash = (a: number, b: number, c = 0) => {
  const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453
  return s - Math.floor(s)
}

// ===== The glass, read pane by pane off the flattened photos ================
/**
 * The joints between the panes, metres from each wall's left end. South and
 * north: detected on the photos, flattened at 16 px/m. East: from the same
 * photo as the north wall, seen at a slant. West: from the dusk photo.
 */
const px16 = (list: number[]) => list.map((x) => x / 16)
const JOINTS = new Map<Wall, number[]>([
  [south, px16([27, 63, 98, 134, 169, 205, 240, 276, 310, 346, 381, 416, 451, 486, 521, 555, 590, 625, 660, 695, 729, 764, 798, 833, 867, 902, 936, 971, 1005, 1039, 1073, 1108, 1142, 1176, 1210, 1244, 1278, 1312, 1346, 1380, 1413, 1447, 1481, 1514, 1548, 1582, 1615, 1648, 1682, 1715, 1748, 1781, 1814, 1847, 1880, 1918, 1958])],
  [north, px16([36, 75, 109, 144, 179, 214, 249, 284, 319, 354, 390, 425, 460, 495, 530, 566, 601, 636, 671, 707, 741, 777, 811, 846, 881, 916, 950, 985, 1019, 1054, 1088, 1122, 1156, 1190, 1224, 1258, 1292, 1326, 1360, 1393, 1427, 1460, 1493, 1526, 1559, 1592, 1625, 1658, 1696])],
  [east, px16([22, 55, 88, 121, 156, 192, 229, 266, 303, 341, 380, 419, 457, 495, 534, 574, 613, 652, 691, 731, 770, 810, 849, 889, 929, 970, 1010, 1050, 1090, 1131, 1171, 1211, 1251, 1291])],
  [west, [2, 4.1, 6.26, 8.5, 10.9, 13.4, 15.9, 18.3]],
])
/** The storey lines: 3.38 m apart, but 5.08 m in front of the concert hall. */
const STOREY = [GLASS, ...Array.from({ length: 20 }, (_, i) => 43 + 3.38 * i)]
const HALL = [49.76, 54.83, 59.9, 64.97, 70.04]
/**
 * Each wall's panes, storey by storey from the bottom. Positions count joints
 * from the left end (0 is the corner, 2.5 the middle of the third pane):
 *   o3-5  a clear oval from 3 to 5;  o7 one centred on joint 7
 *   s     the same, only faintly clear;  p43 a narrow one in the pane after 43
 *   v7    an oval whose joint 7 opens into a slit between two swelling panes
 *   w7    an oval in which only one pane swells, so its joint bends
 *   L7    a loggia at joint 7;  B a large one, two floors of the foyer
 * A block is [first joint, last joint, storey lines, rows].
 */
type Block = [number, number, number[], string[]]
const E_ROWS = ['.vw.vvvwvwvvwvvwv', '..vwwvvvwwwvvwwvv', '.wwvvwvvwvwvvvvvw', '.wwvwvwvwwvwwwwvw', 'w.wvwvwwvwwwwvvwv', '.vvwwwvwwvvwvwwwv', 'v.wwvwvwvwvvwvwvv', '.vvwwvvwvvvwvwvww', 'vwvvwwwvwvvvwwwvw', '.vwwvvwvwwvvwvvww', 'w.vwwwvwwwvwvwwwv', '........wv.......']
const FACADE = new Map<Wall, Block[]>([
  [south, [
    [0, 58, STOREY.slice(0, 4), [
      's0-1.6 s2.4-3.8 s4.2-5.7 s6.6-8.6 s9.4-11.4 s12-13.5 o15-16.8 s17.6-19.8 o20.5-22.6 s23-25.2 v40 p41 p42 w44 v46 p47 p48 w50 v52 p53 p54 w56',
      'v2 w4 s6 v8 s10 v12 s14 s16 w18 s20 w22 s24 v26 o26.9-27.9 s36 w38 L39.8 v42 p43 p44 w46 v48 p49 p50 v52 w54 o55-57',
      's2 v4 v6 w8 v10 v12 s14 w16 s18 w20 s22 s24 w26 s28 w30 s32 v34 s36 v38 w40 v42 v44 w46 p47 p48 v50 v52 p53 p54 w56 p57']],
    [0, 11, STOREY.slice(3, 6), ['s0-2.2 L3.7 s6 w8 s10', 's0-2.2 L4 o6.1-8.8 L10']],
    [11, 15, HALL.slice(0, 2), ['w12 s14']],
    [11, 15, HALL.slice(1, 3), ['o11.4-14.6']],
    [0, 11, STOREY.slice(5, 7), ['L1.7 s4 s6 L7.7 s10']],
    [0, 15, STOREY.slice(6, 10), ['s0-2.2 L4 s6 L8 s10 s12 w14', 's0-2.4 L3.7 L6 s8 s10 L11.7 s14', 'L1.9 s4 L5.7 s8 L10 s12 L13.7']],
    [15, 41, HALL, [
      'v16 o17.2-19.8 w22 v24 w26 v28 B31.35 s34 v36 o38 w40',
      'o15.1-16.8 s17.1-18.8 w20 s22 v24 o26.3-28.8 w30 o31.3-34.7 B36.3 o38.4-40.8',
      'o15.1-17 o17.2-20.8 s22 o23.1-26.8 s28 o29.2-31.6 w34 o35.1-36.8 v38 v40',
      'o15.1-17.9 s18.1-19.7 s20.2-21.8 s22-23.6 s24.2-25.7 s26.1-27.7 s28.2-29.8 o30.2-33.5 o33.9-35.8 B37.2 o39.1-40.8']],
    [41, 58, STOREY.slice(3, 10), [
      'w42 w44 w46 p47 w50 v52 p53 p54 v56', 'v42 p43 p44 w46 w48 p49 p50 v52 v54 o55.6-57.9', 'w42 v44 v46 p47 p48 v50 v52 p53 p54 w56 p57',
      'v42 p43 p44 v46 v48 p49 p50 w52 w54 o55.2-56.8 p57', 'w42 p43 p44 w46 w48 p49 p50 w52 v54 v56', 'w42 w44 v46 p47 p48 w50 v52 p53 p54 o55-57 p57']],
    [0, 58, STOREY.slice(9), [
      's0-2.4 L3.7 s6 L7.7 s10 s12 s13.2-16.2 s17.4-19.6 s20.2-21.9 o22.1-26 o26.1-28.9 s29.4-30.9 s31.1-32.6 w34 p35 p36 w38 w40 w42 p43 p44 w46 v48 p49 p50 v52 w54 v56',
      's0-2.5 L4 s6 L8 s10 s12 o13.3-15.9 s16.5-18.8 s19.1-22.1 s23.3-24.8 o25-26.9 v28 o29.9-31 w32 v34 p35 o36.1-37 v38 v40 v42 p43 p44 w46 v48 p49 p50 w52 L54 o55.1-57.9',
      'L1.7 s4 L5.8 s7.2-11 L12 s14 L15.7 s18 s19.4-20.9 s21.1-22.8 s23.7-26.8 o27.2-30 o30.3-32.1 o33.2-34.7 w36 s37-38.6 w40 o41.2-42.8 v44 o46.2-48.8 s49.4-51 o56.3-57.8',
      's0-2.5 L3.7 o5.5-8.9 L10 s12 o13.2-16.5 L17.9 o19.1-20.9 s21-23.1 o24.2-26.9 o37.2-38.8 o39.1-40.8 o41.2-44.7',
      'L2 s4 L6 s7.2-10.8 L11.7 o13.3-16.8 L17.7 s19.6-21.8 s22.2-24.1 o39.1-40.7 o41.4-42.8',
      's0-2.4 L4 s6 L7.7 s10 L12 L14 o15.1-18.8 L19.8 s21.1-22.7', 'L1.6 s4 L5.8 s8 L10 o11.1-12.9 o13.1-14.8 L15.8 o17.2-20.7',
      's0-2.7 L3.7 s6 s7.4-8.8 s15.2-16.6 o17.3-19.4', 's0-2.7 s3.2-4.7', 's0-1 o1.3-2.7', 's0-0.9']],
  ]],
  [north, [
    [0, 50, STOREY.slice(0, 4), [
      'v1 v3 w5 o5.9-7 v9 v11 s18.6-20.8 s21.1-22.7 o23.1-24.9 s25.2-26.8 o27.2-28.9 s29.2-30.7 s31.1-32.7 o33-34.9 s35.1-36.7 o37-38.9 s39.1-40.6 o41-42.8 s43-44.6 o45-46.9 s47.2-48.7',
      'v1 w3 w5 v7 s9 v11 s19 v21 s23 v25 w27 o29 w31 s33 v35 o37 w39 s41 v43 o45 v47 s49',
      'w1 v3 v5 s7 w9 o10.2-12.5 w19 s20.5-22.8 s23-25.1 o26.1-27.9 v29 o30.2-31.9 v33 s35 v37 w39 w41 v43 o45 L46.8 s48.8']],
    [0, 6, STOREY.slice(3, 10), ['w1 w3 s5', 'w1 w3 v5', 'v1 v3 w5', 'v1 v3 s5', 'w1 w3 v5', 'v1 w3 w5']],
    [6, 38, HALL, [
      'w7 v9 w11 o11.9-12.9 v19 o17.1-18 s21 w23 s25 v27 s29 v31 w33 v35 v37',
      'v7 w9 s11 v13 o14.2-17.8 s19 w21 s23 o24.1-27.7 w29 o30.1-33.8 B35.4 p37',
      'w7 s9 v11 o12.1-13.9 B15.35 o17.1-19.9 s20.5-22.8 o23.1-26.9 s27.2-28.8 o29.1-31.5 w33 s35 w37',
      'v7 w9 o10.1-12.8 o13-15.5 s16.3-17.9 o18.2-21.1 o21.3-23.4 o23.6-25.9 s26.1-27.7 o28.1-31 B32.4 o34.1-37.9']],
    [38, 50, STOREY.slice(3, 10), ['v39 v41 v43 s45 L47 s49', 'o39 w41 s43 L45.2 s47', 'L39.2 o41 L43 s45 o46-48.8', 's39 L41.2 o43 L45.2 o46.2-49.8', 's39 L40.9 L43.2 o44.2-48.8', 'L39.2 o41 L42.9 s45 o46.1-49']],
    [0, 50, STOREY.slice(9), [
      'v1 s3 v5 w7 p8 p9 v11 s13 o14.2-17.8 s18.6-21.8 s22.2-23.9 o24.2-27.7 s28-30.1 s31.3-32.8 s33-35.3 o37 o39 L41.2 o43 L44.9 s47 s49',
      'w1 p2 p3 v5 v7 p8 p9 v11 o12.1-14.9 s15.5-17.8 o18.3-20.9 s21.1-24.1 s25.5-27.8 s28.2-29.9 s30.5-32.8 o33-35.8 s36.3-37.9 o39 L40.9 L43.2 s45 s46-48.8',
      'o0.5-2.9 p3 s5 s7 w9 o11 o12.1-13.9 o14.1-17.6 s18.4-19.8 s20.6-22.8 s23-25.1 o26.3-29.7 s30.4-31.8 s32.5-34.8 o35.3-37.9 L39.2 s41 L42.9 o44.2-48.6',
      's10.6-12.6 o13.3-15.8 s16.1-17.8 s27.6-28.8 o29.2-31.7 L32.9 s35 L36.9 s39 L40.9 s43 L45.2 o46.2-47.9 s48.2-49.6',
      's13.4-14.8 s30.5-31.9 o32.1-33.8 L35.2 o37 L38.9 o41 L42.9 o44.2-48.8', 'o32.2-35.5 L37.2 s39 L40.9 s43 L45.2 o46-49.1',
      'o34-35.9 L36.9 L39.1 o41 o43 o44.3-48.6', 'o35.2-37.5 s47.2-49.2']],
  ]],
  [east, [[0, 35, STOREY.slice(0, 13), E_ROWS.map((r) => [...r].map((c, i) => `${c === '.' ? 's' : c}${2 * i + 2}`).join(' '))]]],
  [west, [[0, 9, STOREY, [
    's0-0.9 s1.1-2.7 s3.1-5.8 s6.2-7.6 s7.8-9', 's0-1.6 o2-3.9 o4.2-5.8 w7 o7.9-9', 's0-1 s2-3.6 L4.8 s6-7.6 s8-9', 's0.2-1.6 s2.4-3.8 L5.1 o6.1-8.8',
    's0-1 L3.1 s4.1-5.8 L7.1 s8-9', 'L1.1 s2.1-3.4 L5.1 s6-9', 's0-1.8 L2.8 o4-5.9 L6.9 o8-9', 'o0-1.8 L3 L4.8 s6-7.8 s8-9', 'L0.9 s2.1-3.8 L5.1 s6-9',
    's0-1.8 L3.1 s4.1-5.9 L7.1 s8-9', 'L1.1 o2-3.9 L5 s6.2-7.8 s8.1-9', 'L0.9 s2.1-3.9 L5.1 s6.3-9', 's0-1.7 L2.8 s4.1-5.8 L6.8 s8.1-9', 'L1.1 s2-3.4 L4.8 s6-9',
    's0.1-1 L2.8 s4.1-5.8 L7.1 s8-9', 'o0-1.9 o2-3.9 L5.1 s6.4-8.9', 'o0-1.9 o2-3.9 L4.8 s6.2-8.7', 's5.3-7.7 s8.1-9', 's7.5-9', 's8.2-9']]]],
])
/**
 * The panes lit at night (1), read off the flattened night photo of the south
 * and west walls; the other two walls' rooms are scattered by chance.
 */
const ROOMS = new Map<Wall, string>([
  [south, '0000000000000000000000000001111111111000000000000000001 00010100000111111110000001111001100111111001000111 000100000001011111111111111111111111111110001 00011111111111111111111110011111111111111 000101000000010000000000000111111101011111110001000001001 0000000000011111111111111111111111011111110001010000001 0100000000011111111111111111111111111111111000010011 000000000000000111110111111111111111101110001100000001 00000001001000011111111111111111111111111 000000000000000000000000000000000000000000010000001 000000000000000001000000000110000000110110000001000001111 0000000000000000000000000001100000011101111111111 000000000000000000100000000000000000000001111 000000000000000000000000000000000000000001 0 0 0 0 00001 0 0 0'],
  [west, '0 001 0 0 0 0 0000110101 0011 0 0 01111 0 0 0 0 1111 1111 1 0 0 0 0'],
])
/** A pane's height, and about its width. */
const PH = 3.35, PANE = 2.15

/** The roof openings seen on the orthophoto, in plan. */
const OPENINGS: { pts: XY[]; glass?: boolean }[] = [
  { pts: [[21.2, 13.5], [22.8, -13.6], [32, -13.2], [30.3, 14.2]] },
  { pts: [[-29.5, 18.2], [-28.5, 6.8], [-20.2, 3.2], [-25, 18.5]] },
  { pts: [[29.5, -29.5], [41.8, -39.2], [45.5, -33.2], [37, -33.5]], glass: true },
  ...([[16, 22.8, 2.6], [18, 18.2, 3], [16, 1.6, 3.2], [-17.5, 12, 3]] as number[][])
    .map(([x, y, s]) => ({ pts: [[x - s / 2, y - s / 2], [x + s / 2, y - s / 2], [x + s / 2, y + s / 2], [x - s / 2, y + s / 2]] as XY[] })),
]

/** The part of triangle `t` inside the convex, counter-clockwise polygon `clip`. */
function clipTo(t: XY[], clip: XY[]) {
  let out = t
  for (let i = 0; i < clip.length && out.length; i++) {
    const a = clip[i], b = clip[(i + 1) % clip.length]
    const side = (p: XY) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
    const next: XY[] = []
    out.forEach((p, k) => {
      const q = out[(k + 1) % out.length], sp = side(p), sq = side(q)
      if (sp >= 0) next.push(p)
      if (sp * sq < 0) next.push([p[0] + (q[0] - p[0]) * sp / (sp - sq), p[1] + (q[1] - p[1]) * sp / (sp - sq)])
    })
    out = next
  }
  return out
}
const ccw = (p: XY[]) => {
  const area = p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  return area > 0 ? p : [...p].reverse()
}

/**
 * The model at one level of detail. `detail` adds every pane joint,
 * the swelling panes, a finer roof and rounder ovals, loggias and arches.
 */
function build(detail: boolean) {
const glass = new Part()  // the printed, silvery glass
const haze = new Part()   // where the print thins out round an oval; plinth, Plaza floor
const clear = new Part()  // the clear ovals and swelling panes
const dark = new Part()   // joints, slits, slots, brick windows, roof openings
const lit = new Part()    // bays and windows that are lit at night, the Plaza band
const brick = new Part()  // the Kaispeicher
const white = new Part()  // the roof, loggia rims and ceilings, arch vaults, soffits
setArches(detail ? 18 : 10)

const walls = [south, east, north, west]

// ----- The glass body -------------------------------------------------------
const samples = (w: Wall) => {
  // The low model takes every other point of the roofline, keeping the peaks.
  const line = detail || w === west ? w.top : w.top.filter(([, z], i) => i % 2 === 0 || i === w.top.length - 1 || (z > w.top[i - 1][1] && z > w.top[i + 1][1]))
  const us = [...line.map((p) => p[0]), ...(archOf(w) ?? []).map((p) => p[0])].sort((a, b) => a - b)
  return us.filter((u, i) => !i || u - us[i - 1] > 0.05)
}
// ----- The roof: eight bowls between the ridges -----------------------------
/** The stretch of a wall's top between two u, as roof edge points. */
const edge = (w: Wall, u0: number, u1: number): V3[] =>
  [u0, ...samples(w).filter((u) => u > u0 + 0.6 && u < u1 - 0.6), u1].map((u) => w.P(u, interp(w.top, u)))
const at = (w: Wall, u: number) => w.P(u, interp(w.top, u))
const vSW = at(south, 0), N1 = at(north, 78.6), N2 = at(north, 30.4), E1 = at(east, 42.3), S1 = at(south, 88.3), S2 = at(south, 41.2)
const ridge = (name: string, a: V3, b: V3): V3[] => [a, ...R[name], b]
const rSWN1 = ridge('SWN1', vSW, N1), rN1S2 = ridge('N1S2', N1, S2), rN1X = ridge('N1X', N1, SADDLE), rXS1 = ridge('XS1', SADDLE, S1)
const rN2X = ridge('N2X', N2, SADDLE), rXS2 = ridge('XS2', SADDLE, S2), rN2E1 = ridge('N2E1', N2, E1), rE1S1 = ridge('E1S1', E1, S1)
const back = (r: V3[]) => [...r].reverse()
// Each bowl's rim, counter-clockwise from above, as runs that end on the next run's start.
const bowls: V3[][][] = [
  [rSWN1, edge(north, 78.6, north.L), edge(west, 0, west.L)],
  [edge(south, 0, 41.2), back(rN1S2), back(rSWN1)],
  [rN1S2, back(rXS2), back(rN1X)],
  [edge(north, 30.4, 78.6), rN1X, back(rN2X)],
  [edge(south, 41.2, 88.3), back(rXS1), rXS2],
  [rXS1, back(rE1S1), back(rN2E1), rN2X],
  [rN2E1, edge(east, 42.3, east.L), edge(north, 0, 30.4)],
  [edge(south, 88.3, south.L), edge(east, 0, 42.3), rE1S1],
]
const roofTris: V3[][] = []
/**
 * Each bowl's lowest height and how sharply it rises to its rim, fitted to the
 * surface model (0.3 to 0.7 m rms): the height a fraction t of the way from the
 * middle to the rim point p is low + (p - low) * t ^ power.
 */
const FIT = [[96.2, 1.1], [95.4, 1.4], [90.3, 1.0], [82.1, 1.4], [81.8, 1.6], [79.2, 1.9], [79.7, 1.4], [80.4, 1.6]]
for (const [bowl, runs] of bowls.entries()) {
  const [low, power] = FIT[bowl]
  const rim = runs.flatMap((r) => r.slice(0, -1))
  // The area centroid, the bowl's middle.
  let A = 0, cx = 0, cy = 0
  rim.forEach((p, i) => {
    const q = rim[(i + 1) % rim.length], k = p[0] * q[1] - q[0] * p[1]
    A += k; cx += (p[0] + q[0]) * k; cy += (p[1] + q[1]) * k
  })
  cx /= 3 * A; cy /= 3 * A
  const steps = detail ? [1, 0.7, 0.35] : [1, 0.5]
  const rings = steps.map((t) => rim.map((p): V3 => t === 1 ? p
    : [cx + (p[0] - cx) * t, cy + (p[1] - cy) * t, low + (p[2] - low) * t ** power]))
  const centre: V3 = [cx, cy, low]
  const verts: V3[] = [...rings.flat(), centre], faces: number[][] = []
  const n = rim.length
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = k * n + i, b = k * n + j, c = a + n, d = b + n
    faces.push([a, b, d], [a, d, c])
  }
  for (let i = 0; i < n; i++) faces.push([(rings.length - 1) * n + i, (rings.length - 1) * n + (i + 1) % n, verts.length - 1])
  // Smooth within the bowl, so only the ridges between bowls stay crisp.
  const sum = verts.map((): V3 => [0, 0, 0])
  const kept = faces.filter((f) => {
    const [a, b, c] = f.map((i) => verts[i])
    let m = crossV(sub(b, a), sub(c, a))
    if (Math.hypot(...m) < 1e-3) return false
    if (m[2] < 0) { m = [-m[0], -m[1], -m[2]]; [f[1], f[2]] = [f[2], f[1]] }
    for (const i of f) for (let q = 0; q < 3; q++) sum[i][q] += m[q]
    return true
  })
  const normals = sum.map((s): V3 => { const l = Math.hypot(...s) || 1; return [s[0] / l, s[1] / l, s[2] / l] })
  for (const f of kept) {
    const [a, b, c] = f.map((i) => verts[i])
    // Wound counter-clockwise from above, which is what the map keeps.
    white.tri(a, b, c, undefined, undefined, undefined, undefined)
    roofTris.push([a, b, c])
    const base = white.nrm.length - 9
    f.forEach((i, q) => { const m = normals[i]; white.nrm.splice(base + q * 3, 3, m[0], m[2], -m[1]) })
  }
}

// The openings, laid just over the roof they are cut into.
for (const o of OPENINGS) {
  const clip = ccw(o.pts)
  const minX = Math.min(...clip.map((p) => p[0])), maxX = Math.max(...clip.map((p) => p[0]))
  const minY = Math.min(...clip.map((p) => p[1])), maxY = Math.max(...clip.map((p) => p[1]))
  for (const t of roofTris) {
    if (Math.max(t[0][0], t[1][0], t[2][0]) < minX || Math.min(t[0][0], t[1][0], t[2][0]) > maxX) continue
    if (Math.max(t[0][1], t[1][1], t[2][1]) < minY || Math.min(t[0][1], t[1][1], t[2][1]) > maxY) continue
    const cut = clipTo(t.map((p): XY => [p[0], p[1]]), clip)
    if (cut.length < 3) continue
    const [a, b, c] = t
    const m = crossV(sub(b, a), sub(c, a))
    const lift = ([x, y]: XY): V3 => [x, y, a[2] - (m[0] * (x - a[0]) + m[1] * (y - a[1])) / m[2] + 0.12]
    // Shaded as one flat pane, not facet by facet.
    const part = o.glass ? clear : dark, q = cut.map(lift), level: V3 = [0, 0, 1]
    for (let i = 1; i < q.length - 1; i++) {
      const n = crossV(sub(q[i], q[0]), sub(q[i + 1], q[0]))
      if (Math.hypot(...n) > 1e-3) part.tri(q[0], q[i], q[i + 1], undefined, undefined, undefined, [level, level, level])
    }
  }
}

// ----- The facade: panes, curved glass and loggias --------------------------
/** The part of a wall between two u and two heights, cut by roof and arches. */
function strip(part: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d = 0) {
  const lo = (u: number) => Math.max(z0, bottomOf(w, u)), hi = (u: number) => Math.min(z1, interp(w.top, u))
  let us = [u0, ...samples(w).filter((u) => u > u0 + 0.02 && u < u1 - 0.02), u1]
  // Where the roof or an arch crosses the pane's own edges, cut there too.
  const cuts: number[] = []
  for (let i = 0; i < us.length - 1; i++) for (const [f, z] of [[(u: number) => interp(w.top, u), z1], [(u: number) => interp(w.top, u), z0], [(u: number) => bottomOf(w, u), z0], [(u: number) => bottomOf(w, u), z1]] as [(u: number) => number, number][]) {
    const a = f(us[i]) - z, b = f(us[i + 1]) - z
    if (a * b < 0) cuts.push(us[i] + (us[i + 1] - us[i]) * a / (a - b))
  }
  us = [...us, ...cuts].sort((a, b) => a - b)
  for (let i = 0; i < us.length - 1; i++) {
    const a = us[i], b = us[i + 1], la = lo(a), lb = lo(b), ha = Math.max(la, hi(a)), hb = Math.max(lb, hi(b))
    tri(part, w.P(a, la, d), w.P(b, lb, d), w.P(b, hb, d), w.N)
    tri(part, w.P(a, la, d), w.P(b, hb, d), w.P(a, ha, d), w.N)
  }
}
/** A smooth-shaded sheet through a grid of points, facing `out`. */
function sheet(part: Part, grid: V3[][], out: V3 | ((centre: V3) => V3), flat?: (row: number, column: number) => boolean) {
  const rows = grid.length, n = grid[0].length, v = grid.flat(), sum = v.map((): V3 => [0, 0, 0])
  const faces: number[][] = []
  for (let r = 0; r < rows - 1; r++) for (let i = 0; i < n - 1; i++) {
    const a = r * n + i
    faces.push([a, a + 1, a + n + 1], [a, a + n + 1, a + n])
  }
  const kept = faces.filter((f) => {
    let m = crossV(sub(v[f[1]], v[f[0]]), sub(v[f[2]], v[f[0]]))
    if (Math.hypot(...m) < 1e-3) return false
    const o = typeof out === 'function' ? out([0, 1, 2].map((q) => (v[f[0]][q] + v[f[1]][q] + v[f[2]][q]) / 3) as V3) : out
    if (m[0] * o[0] + m[1] * o[1] + m[2] * o[2] < 0) { m = [-m[0], -m[1], -m[2]]; [f[1], f[2]] = [f[2], f[1]] }
    for (const i of f) for (let q = 0; q < 3; q++) sum[i][q] += m[q]
    return true
  })
  const normals = sum.map((s, i): V3 => {
    if (flat?.(Math.floor(i / n), i % n)) return out as V3
    const l = Math.hypot(...s) || 1
    return [s[0] / l, s[1] / l, s[2] / l]
  })
  for (const [a, b, c] of kept) part.tri(v[a], v[b], v[c], undefined, undefined, undefined, [normals[a], normals[b], normals[c]])
}

/** A line along a wall at one height, broken where the roof or an arch cuts it. */
function floorLine(part: Part, w: Wall, z: number, half: number, from: number, to: number, d: number) {
  let start: number | null = null
  for (let u = from; u <= to + 0.4; u += 0.4) {
    const open = u <= to && z + 0.6 < interp(w.top, u) && z > bottomOf(w, u)
    if (open && start === null) start = u
    if (!open && start !== null) {
      const end = Math.min(to, u - 0.4)
      if (end - start > 0.5) poly(part, [w.P(start, z - half, d), w.P(end, z - half, d), w.P(end, z + half, d), w.P(start, z + half, d)], w.N)
      start = null
    }
    if (u < to && u + 0.4 > to) u = to - 0.4
  }
}
// ----- The facade: printed glass, clear ovals, swelling panes, loggias ------
const clampTop = (w: Wall, u: number, z: number) => Math.max(bottomOf(w, u) + (bottomOf(w, u) > GLASS + 0.05 ? 0.65 : 0.4), Math.min(interp(w.top, u) - 0.75, z))
/** How far in front of the glass each layer sits. */
const D_OVAL = 0.07, D_LINE = 0.14
/** How far a swelling pane's free edge stands out, and gives way sideways. */
const OUT = 0.42, WAY = 0.27
for (const w of walls) {
  // The printed, silvery glass: one sheet, with everything else on it.
  const us = samples(w)
  for (let n = 0; n < us.length - 1; n++) strip(glass, w, us[n], us[n + 1], GLASS, 112)

  const joints = [0, ...JOINTS.get(w)!, w.L]
  const uAt = (p: number) => { const i = Math.min(joints.length - 2, Math.floor(p)); return joints[i] + (joints[i + 1] - joints[i]) * (p - i) }
  const rooms = ROOMS.get(w)?.split(' '), cols = Math.round(w.L / PANE), seed = walls.indexOf(w)
  /** Whether the room behind a point is lit: from the photo, or in short runs. */
  const on = (u: number, z: number) => {
    const i = Math.min(cols - 1, Math.floor(u / w.L * cols)), j = Math.floor((z - GLASS) / PH)
    return rooms ? rooms[j]?.[i] === '1' : hash(Math.floor((i + j * 2) / 3), j, seed + 40) < 0.2 && hash(i, j, seed + 41) < 0.85
  }
  /** Joints are drawn except where one opens or a loggia takes its place. */
  const breaks = joints.map((): [number, number][] => [])
  const cut = (u: number, reach: number, z0: number, z1: number) => joints.forEach((q, i) => { if (Math.abs(q - u) < reach) breaks[i].push([z0, z1]) })

  /** The edge of a rounded, nearly rectangular oval, counter-clockwise. */
  const outline = (u0: number, u1: number, z0: number, z1: number, n: number): UZ[] => Array.from({ length: n }, (_, i) => {
    const a = ((i + 0.5) / n) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), e = 0.62
    const u = (u0 + u1) / 2 + (u1 - u0) / 2 * Math.sign(c) * Math.abs(c) ** e, z = (z0 + z1) / 2 + (z1 - z0) / 2 * Math.sign(s) * Math.abs(s) ** e
    return [u, clampTop(w, u, z)]
  })
  const fan = (part: Part, ring: UZ[], d: number) => {
    const c: UZ = [ring.reduce((s, p) => s + p[0], 0) / ring.length, ring.reduce((s, p) => s + p[1], 0) / ring.length]
    ring.forEach((p, i) => tri(part, w.P(c[0], c[1], d), w.P(...p, d), w.P(...ring[(i + 1) % ring.length], d), w.N))
  }
  const disc = (part: Part, ring: UZ[], d: number) => poly(part, ring.map((p) => w.P(...p, d)), w.N)
  const clipped = (u0: number, u1: number, z0: number, z1: number) => [u0, (u0 + u1) / 2, u1].some((u) => clampTop(w, u, z0) !== z0 || clampTop(w, u, z1) !== z1)
  const room = (u0: number, u1: number, z0: number, z1: number) => [u0, (u0 + u1) / 2, u1].every((u) => clampTop(w, u, z1) - clampTop(w, u, z0) > 1)

  /** A clear oval: its middle, and round it the ring where the print thins out. */
  const oval = (u0: number, u1: number, z0: number, z1: number, faint: boolean) => {
    if (!room(u0, u1, z0, z1)) return
    const warm = on((u0 + u1) / 2, (z0 + z1) / 2), face = clipped(u0, u1, z0, z1) ? fan : disc
    if (!detail) { disc(warm ? lit : faint ? haze : clear, faint && !clipped(u0, u1, z0, z1) ? [[u0 + 0.2, z0 + 0.15], [u1 - 0.2, z0 + 0.15], [u1 - 0.2, z1 - 0.15], [u0 + 0.2, z1 - 0.15]] : outline(u0, u1, z0, z1, 6), D_OVAL); return }
    const n = u1 - u0 > 6.2 ? 12 : u1 - u0 < 2 ? 8 : 10
    // Faint ones, and those the roof or an arch cuts into, are one tone.
    if (faint || face === fan) { face(warm ? lit : faint ? haze : clear, outline(u0 + 0.12, u1 - 0.12, z0 + 0.12, z1 - 0.12, faint ? 8 : n), D_OVAL); return }
    const rim = Math.min(0.34, (u1 - u0) * 0.16)
    const a = outline(u0, u1, z0, z1, n), b = outline(u0 + rim, u1 - rim, z0 + rim, z1 - rim, n)
    a.forEach((p, i) => {
      const k = (i + 1) % n
      tri(haze, w.P(...p, D_OVAL), w.P(...a[k], D_OVAL), w.P(...b[k], D_OVAL), w.N)
      tri(haze, w.P(...p, D_OVAL), w.P(...b[k], D_OVAL), w.P(...b[i], D_OVAL), w.N)
    })
    face(warm ? lit : clear, b, D_OVAL)
  }

  /** An oval across a joint at which one pane (w) or both (v) swell out. */
  const swelling = (u: number, reach: number, z0: number, z1: number, both: boolean) => {
    if (clipped(u - reach, u + reach, z0, z1)) { oval(u - reach, u + reach, z0, z1, false); return }
    if (!detail) {
      oval(u - reach, u + reach, z0, z1, false)
      // From afar only the tall slits count, and the east wall's regular ones.
      if (both && (z1 - z0 > 3 || w === east)) poly(dark, [w.P(u, z0 + 0.2, D_LINE), w.P(u + 0.3, (z0 + z1) / 2, D_LINE), w.P(u, z1 - 0.2, D_LINE), w.P(u - 0.3, (z0 + z1) / 2, D_LINE)], w.N)
      return
    }
    const part = on(u, (z0 + z1) / 2) ? lit : clear, ts = [0, 0.18, 0.5, 0.82, 1], h = z1 - z0
    const bow = (t: number) => Math.sin(Math.PI * t), side = (t: number, r: number) => r * (0.58 + 0.42 * Math.max(0, 1 - Math.abs(2 * t - 1) ** 2.4) ** 0.5)
    cut(u, 0.3, z0, z1)
    const one = hash(u, z0, seed) < 0.5 ? 1 : -1, rim = 0.3
    const edges: V3[][] = []
    for (const dir of [-1, 1]) {
      const swells = both || dir === one
      const free = (t: number) => w.P(u + (swells ? dir * (both ? WAY : 0.13) * bow(t) : 0), z0 + h * t, D_OVAL + (swells ? OUT * bow(t) : 0))
      const outer = (t: number) => w.P(u + dir * side(t, reach - rim), z0 + h * t, D_OVAL)
      const sh = ts.map((t) => {
        if (!swells) return [free(t), outer(t)]
        const r = side(t, reach - rim)
        return [free(t), w.P(u + dir * (WAY * bow(t) + (r - WAY * bow(t)) * 0.42), z0 + h * t, D_OVAL + OUT * 0.42 * bow(t)), outer(t)]
      })
      if (swells) sheet(part, sh, w.N)
      else poly(part, [w.P(u, z0, D_OVAL), ...ts.map(outer), w.P(u, z1, D_OVAL)], w.N)
      edges.push(ts.map(free))
      // The ring where the print thins out.
      const ring = (t: number): UZ => [u + dir * side(t, reach), z0 - 0.16 + (h + 0.32) * t]
      const around = [w.P(u, z0 - 0.16, D_OVAL), ...ts.map((t) => w.P(...ring(t), D_OVAL)), w.P(u, z1 + 0.16, D_OVAL)]
      const within = [w.P(u, z0, D_OVAL), ...ts.map(outer), w.P(u, z1, D_OVAL)]
      for (let n = 0; n < around.length - 1; n++) {
        tri(haze, around[n], around[n + 1], within[n + 1], w.N)
        tri(haze, around[n], within[n + 1], within[n], w.N)
      }
    }
    // The slit: dark from each free edge back to the joint.
    const along = sub(w.P(1, 0), w.P(0, 0)), back = ts.map((t) => w.P(u, z0 + h * t, D_OVAL))
    for (const [k, dir] of [[0, -1], [1, 1]]) {
      if (!both && dir !== one) continue
      const hint: V3 = [w.N[0] * 0.4 - along[0] * dir, w.N[1] * 0.4 - along[1] * dir, 0]
      for (let n = 0; n < ts.length - 1; n++) {
        tri(dark, back[n], edges[k][n], edges[k][n + 1], hint)
        tri(dark, back[n], edges[k][n + 1], back[n + 1], hint)
      }
    }
  }

  /** A loggia: a U in the glass, its belly swelling out below a pale rim. */
  const loggia = (u: number, r: number, z0: number, z1: number) => {
    if (clipped(u - r, u + r, z0, z1)) return
    const top = z1 - 0.12, h = Math.min(z1 - z0 - 0.75, r * 1.75), cz = top - h * 0.42, ry = h * 0.58
    const n = 6
    const U = (grow: number, d: (s: number) => number): V3[] => [w.P(u - r - grow, top, d(0)),
      ...Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 + i / n), s = -Math.sin(a); return w.P(u + (r + grow) * Math.cos(a), cz + (ry + grow * 1.1) * Math.sin(a), d(s)) }),
      w.P(u + r + grow, top, d(0))]
    if (!detail) {
      // The pale ceiling over a dark bowl, side by side rather than stacked.
      const at = (f: number, z: number) => w.P(u + r * f, z, D_OVAL)
      poly(white, [at(-1, cz + 0.1), at(1, cz + 0.1), at(1, top), at(-1, top)], w.N)
      poly(dark, [at(-1, cz + 0.1), at(-0.6, cz - ry), at(0.6, cz - ry), at(1, cz + 0.1)], w.N)
      return
    }
    cut(u, r + 0.3, top - h - 0.5, z1)
    const rim = U(0, (s) => 0.1 + 0.55 * s), inner = U(-0.13, (s) => 0.12 + 0.55 * s), foot = U(0.42, () => 0.01), rear = U(-0.16, () => D_OVAL)
    sheet(clear, [rim, foot], w.N)
    const heart = w.P(u, cz, 0.3)
    for (let i = 0; i < rim.length - 1; i++) {
      for (const [a, b, c] of [[rim[i], rim[i + 1], inner[i + 1]], [rim[i], inner[i + 1], inner[i]]]) tri(white, a, b, c, w.N)
      const hint = sub(heart, inner[i])
      for (const [a, b, c] of [[inner[i], inner[i + 1], rear[i + 1]], [inner[i], rear[i + 1], rear[i]]]) tri(white, a, b, c, hint)
    }
    // Behind the opening: the pale ceiling running back, and the window.
    const q = 0.16, sill = cz + h * 0.02, L = (f: number, z: number) => w.P(u + (r - q) * f, z, D_OVAL)
    poly(white, [L(-1, sill), L(-0.82, sill), L(0.82, sill), L(1, sill), L(1, top), L(-1, top)], w.N)
    poly(dark, [L(-1, sill), ...U(-q, () => D_OVAL).slice(1, -1).filter((p) => p[2] < sill - 0.02), L(1, sill)], w.N)
  }

  for (const [from, to, lines, rows] of FACADE.get(w)!) rows.forEach((row, j) => {
    const z0 = lines[j], z1 = lines[j + 1] ?? lines[j] + 3.38, h = z1 - z0, low = z0 + h * 0.13, high = z1 - h * 0.13
    for (const word of row.split(' ').filter(Boolean)) {
      const kind = word[0], [a, b] = word.slice(1).split('-').map(Number)
      if (kind === 'L') { loggia(uAt(a), 1.28, z0, z1); continue }
      if (kind === 'B') { loggia(uAt(a), 2.3, z0, z1); continue }
      const pane = joints[Math.min(joints.length - 1, Math.floor(a) + 1)] - joints[Math.floor(a)]
      if (kind === 'v' || kind === 'w') { swelling(uAt(a), pane * 0.84, low, high, kind === 'v'); continue }
      const [p, q] = kind === 'p' ? [a + 0.16, a + 0.84] : b === undefined ? [a - 0.84, a + 0.84] : [a, b]
      if (!detail && kind === 'p') continue
      oval(Math.max(0.2, uAt(p)), Math.min(w.L - 0.2, uAt(q)), low, high, kind === 's')
    }
    // The storey line above, between this block's joints.
    if (j < rows.length && (detail || j % 2 === 1)) floorLine(dark, w, z1, detail ? 0.05 : 0.07, uAt(from), uAt(to), detail ? D_LINE : D_LINE + 0.07)
  })
  // The joints, from the bottom edge to the roof.
  joints.slice(1, -1).forEach((u, i) => {
    if (!detail && i % 4 !== 3) return
    const half = detail ? 0.05 : 0.07, d = detail ? D_LINE : D_LINE + 0.07
    let z = bottomOf(w, u)
    const end = Math.min(interp(w.top, u - half), interp(w.top, u + half)) - 0.5
    for (const [a, b] of [...breaks[i + 1].sort((p, q) => p[0] - q[0]), [end, end]]) {
      if (a - z > 0.15) poly(dark, [w.P(u - half, z, d), w.P(u + half, z, d), w.P(u + half, Math.min(a, end), d), w.P(u - half, Math.min(a, end), d)], w.N)
      z = Math.max(z, b)
    }
  })
}
// The thin dark rim along the top of the glass, which draws the wave.
for (const w of walls) {
  const us = samples(w)
  for (let n = 0; n < us.length - 1; n++) {
    const a = us[n], b = us[n + 1], za = interp(w.top, a), zb = interp(w.top, b)
    poly(dark, [w.P(a, za - 0.55, 0.22), w.P(b, zb - 0.55, 0.22), w.P(b, zb, 0.22), w.P(a, za, 0.22)], w.N)
    // Closed back to the roof, so it never shows as a loose edge from above.
    poly(dark, [w.P(a, za, 0.22), w.P(b, zb, 0.22), w.P(b, zb, 0), w.P(a, za, 0)], [0, 0, 1])
  }
}

// ----- The Plaza ------------------------------------------------------------
/**
 * How deep each vault reaches, and how much narrower and lower it is at the
 * back, where it has come down almost to the floor.
 */
const VAULT = new Map<Wall, { deep: number; narrow: number; low: number }>([
  [south, { deep: 6.5, narrow: 0.72, low: 0.04 }],
  [north, { deep: 7.5, narrow: 0.24, low: 0.03 }],
])
const inner: [XY, XY, Wall][] = [
  [iSW, iSE, south], [iSE, iE, east], [iE, iNE, east], [iNE, iNW, north], [iNW, iSW, west],
]
/** The point on a Plaza wall straight behind the point u of the wall in front. */
function behind(w: Wall, a: XY, b: XY, u: number, z: number): V3 {
  const side = (p: V3) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
  const s0 = side(w.P(u, z)), s1 = side(w.P(u, z, -1))
  return w.P(u, z, -s0 / (s0 - s1))
}
for (const [a, b, w] of inner) {
  // The Plaza's glazing, in the shadow of the glass above it; a vault opens it.
  const f = wallFrame(a, b), arch = archOf(w), head = BRICK + 1.3
  const along = (p: V3) => ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / f.L
  const spans: [number, number][] = arch
    ? [[0, along(behind(w, a, b, arch[0][0], BRICK))], [along(behind(w, a, b, arch[arch.length - 1][0], BRICK)), f.L]]
    : [[0, f.L]]
  for (const [from, to] of spans) {
    const n = Math.max(1, Math.round((to - from) / (detail ? 4.6 : 8))), step = (to - from) / n
    const quad = (part: Part, u0: number, u1: number, z0: number, z1: number, d = 0) => poly(part, [f.P(u0, z0, d), f.P(u1, z0, d), f.P(u1, z1, d), f.P(u0, z1, d)], f.N)
    quad(lit, from, to, BRICK, head)
    quad(dark, from, to, head, GLASS)
    for (let i = 1; detail && i < n; i++) quad(dark, from + i * step - 0.12, from + i * step + 0.12, BRICK, head, 0.07)
  }
}
const up = (p: XY, z: number): V3 => [p[0], p[1], z]
const ringPairs: [XY, XY, XY, XY][] = [[SW, SE, iSE, iSW], [SE, NE, iNE, iSE], [NE, NW, iNW, iNE], [NW, SW, iSW, iNW]]
for (const [a, b, ib, ia] of ringPairs) {
  // The floor on the brick's roof and the soffit under the glass.
  const w = a === SW ? south : a === SE ? east : a === NE ? north : west
  if (w === east) { // its inner line has a bend in it
    for (const [part, z, face] of [[haze, BRICK, 1], [white, GLASS, -1]] as [Part, number, number][]) {
      poly(part, [up(SE, z), up(NE, z), up(iNE, z), up(iE, z)], [0, 0, face])
      tri(part, up(SE, z), up(iE, z), up(iSE, z), [0, 0, face])
    }
    continue
  }
  poly(haze, [a, b, ib, ia].map((p) => up(p, BRICK)), [0, 0, 1])
  const arch = archOf(w)
  if (!arch) { poly(white, [a, b, ib, ia].map((p) => up(p, GLASS)), [0, 0, -1]); continue }
  // ---- A vault: a smooth shell from the arch in the glass back and down to
  // the Plaza floor.
  const { deep, narrow, low } = VAULT.get(w)!
  const u0 = arch[0][0], u1 = arch[arch.length - 1][0], mid = (u0 + u1) / 2
  const ts = detail ? [0, 0.14, 0.3, 0.48, 0.66, 0.83, 1] : [0, 0.3, 0.62, 1]
  const ringAt = (t: number) => arch.map(([u, z]): [number, number, number] => [
    u + (mid + (u - mid) * narrow - u) * t ** 1.6,
    z + (BRICK + (z - GLASS) * low - z) * t ** 1.2,
    -deep * t,
  ])
  const rings = ts.map((t) => ringAt(t).map(([u, z, d]) => w.P(u, z, d)))
  const axis = w.P(mid, BRICK + 0.5, 0), depthOf = (p: V3) => (p[0] - axis[0]) * w.N[0] + (p[1] - axis[1]) * w.N[1]
  sheet(white, rings, (c) => {
    const to = w.P(mid, BRICK + 0.5, depthOf(c))
    return sub(to, c)
  })
  // Where the shell dips below the glass it is seen from the walkway too.
  for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < arch.length - 1; i++) {
    const q = [rings[r][i], rings[r][i + 1], rings[r + 1][i + 1], rings[r + 1][i]]
    if (Math.min(...q.map((p) => p[2])) > GLASS - 0.05) continue
    for (const [a, b, c] of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) {
      const centre = [0, 1, 2].map((k) => (a[k] + b[k] + c[k]) / 3) as V3
      tri(dark, a, b, c, sub(centre, w.P(mid, BRICK + 0.5, depthOf(centre))))
    }
  }
  // The soffit either side stops where the Plaza wall meets the vault.
  const c0 = behind(w, ia, ib, u0, GLASS), c1 = behind(w, ia, ib, u1, GLASS)
  poly(white, [w.P(0, GLASS), w.P(u0, GLASS), c0, up(ia, GLASS)], [0, 0, -1])
  poly(white, [w.P(u1, GLASS), w.P(w.L, GLASS), up(ib, GLASS), c1], [0, 0, -1])
  // The shadowed Plaza under the shell's two lower edges.
  for (const [k, c, towards] of [[0, c0, 1], [arch.length - 1, c1, -1]] as [number, V3, number][]) {
    const t = sub(w.P(towards, 0), w.P(0, 0)), hint: V3 = [t[0] + w.N[0] * 0.3, t[1] + w.N[1] * 0.3, 0]
    const edge = rings.map((r) => r[k])
    // Seen from the vault and from the walkway beside it, so both sides.
    for (const face of [hint, [-hint[0], -hint[1], 0] as V3]) {
      for (let i = 0; i < edge.length - 1; i++) tri(dark, c, edge[i], edge[i + 1], face)
      tri(dark, c, edge[edge.length - 1], [c[0], c[1], BRICK], face)
    }
  }
  // The floor carries on to the back, and the back wall closes the vault.
  const rear = ringAt(1).map(([u, z]) => w.P(u, z, -deep))
  poly(haze, [[c0[0], c0[1], BRICK], [c1[0], c1[1], BRICK], rear[rear.length - 1], rear[0]], [0, 0, 1])
  poly(white, rear, w.N)
  // The dark frame round the opening, square to the curve.
  const lip = arch.map(([u, z], i): UZ => {
    const [pu, pz] = arch[Math.max(0, i - 1)], [nu, nz] = arch[Math.min(arch.length - 1, i + 1)]
    const l = Math.hypot(nu - pu, nz - pz) || 1
    return [u - (nz - pz) / l * 0.4, Math.max(GLASS, z + (nu - pu) / l * 0.4)]
  })
  for (let i = 0; i < arch.length - 1; i++)
    poly(dark, [w.P(...arch[i], 0.07), w.P(...arch[i + 1], 0.07), w.P(...lip[i + 1], 0.07), w.P(...lip[i], 0.07)], w.N)
  if (w === south) {
    // The two white columns standing under the Elbe arch, up into the shell.
    const depth = 1.6, ring = ringAt(depth / deep).map(([u, z]): UZ => [u, z])
    for (const [u, lean] of [[64.5, -0.9], [76, 0.9]]) {
      const foot = w.P(u, BRICK, -depth), head = w.P(u + lean, interp(ring, u + lean) + 0.25, -depth)
      const circle = (p: V3): V3[] => Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * 2 * Math.PI
        return [p[0] + 0.55 * Math.cos(a), p[1] + 0.55 * Math.sin(a), p[2]]
      })
      white.loft([circle(foot), circle(head)])
    }
  }
}

// ----- The Kaispeicher ------------------------------------------------------
for (const w of walls) {
  const q = w === north ? 9 : QUAY
  poly(haze, [w.P(0, 0), w.P(w.L, 0), w.P(w.L, q), w.P(0, q)], w.N)
  // In bands, so the night's wash from the foot has vertices to fade over.
  const bands = [q, 12, 17, 24, BRICK]
  for (let i = 0; i < bands.length - 1; i++)
    poly(brick, [w.P(0, bands[i]), w.P(w.L, bands[i]), w.P(w.L, bands[i + 1]), w.P(0, bands[i + 1])], w.N)
}
const panel = (part: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d = 0.06) =>
  poly(part, [w.P(u0, z0, d), w.P(u1, z0, d), w.P(u1, z1, d), w.P(u0, z1, d)], w.N)
/** A small box standing out of a wall, for the slots' landings. */
function ledge(w: Wall, u0: number, u1: number, z: number, h = 1.1, d = 1.3) {
  panel(dark, w, u0, u1, z, z + h, d)
  poly(dark, [w.P(u0, z + h, 0), w.P(u1, z + h, 0), w.P(u1, z + h, d), w.P(u0, z + h, d)], [0, 0, 1])
  poly(dark, [w.P(u0, z, 0), w.P(u1, z, 0), w.P(u1, z, d), w.P(u0, z, d)], [0, 0, -1])
  for (const [u, s] of [[u0, -1], [u1, 1]]) {
    const t = w.P(s, 0), o = w.P(0, 0)
    poly(dark, [w.P(u, z, 0), w.P(u, z, d), w.P(u, z + h, d), w.P(u, z + h, 0)], [t[0] - o[0], t[1] - o[1], 0])
  }
}
/** Rows of small square windows across the brick between `from` and `to`. */
function windows(w: Wall, from: number, to: number, rows: number[], step: number, wide = 1.05, high = 1.15) {
  const n = Math.max(1, Math.round((to - from) / step)), s = (to - from) / n
  rows.forEach((z, j) => {
    for (let i = 0; i < n; i++) {
      const u = from + (i + 0.5) * s
      panel(hash(i, j, from) < 0.07 ? lit : dark, w, u - wide / 2, u + wide / 2, z - high / 2, z + high / 2)
    }
  })
}
const SLOTS_S = [[12.4, 17.4], [43, 48], [73.3, 78.3], [103, 108]]
const SLOTS_N = [[13.6, 16.8], [43.8, 47], [74, 77.2]]
for (const [w, slots, foot] of [[south, SLOTS_S, QUAY], [north, SLOTS_N, 4]] as [Wall, number[][], number][]) {
  for (const [u0, u1] of slots) {
    panel(dark, w, u0, u1, foot, BRICK - 0.4, w === north && foot < 9 ? 0.08 : 0.06)
  }
  const edges = [0.8, ...slots.flat(), w.L - 0.8]
  const rows = !detail ? [14, 23.5, 33] : w === south ? [12.4, 16.6, 20.8, 25, 29.2, 33.4] : [13.6, 17.6, 21.6, 25.6, 29.6, 33.4]
  for (let i = 0; i < edges.length; i += 2) windows(w, edges[i], edges[i + 1], rows, (w === south ? 4.15 : 4.3) * (detail ? 1 : 1.4))
}
// The landings lit at night on the Elbe side.
for (const [slot, floors] of [[0, [29, 33.2]], [1, [16.6, 20.8]], [2, [16.6, 20.8, 25, 29.2, 33.2]]] as [number, number[]][])
  for (const z of floors) panel(lit, south, SLOTS_S[slot][0] + 0.4, SLOTS_S[slot][1] - 0.4, z + 0.35, z + 0.95, 0.12)
ledge(south, 8.6, 17.4, 25.6)
ledge(south, 40, 45.5, 13.4)
ledge(south, 71, 78.3, 28.6)
ledge(south, 101, 108, 31)
panel(dark, south, 20, 31.6, QUAY, 11.6)
// East: a close top row, four open rows, the ribbon and the main entrance.
windows(east, 3.5, 79.5, [33.2], detail ? 2.25 : 4.5, 0.9, 1.1)
windows(east, 5, 78, detail ? [29, 25, 21.4] : [27, 21.4], 5.6)
windows(east, 25, 62, [16.6], 2.1, 1.1, 2.6)
windows(east, 6, 78, [13], 6)
for (let u = 14; u < 70; u += 8.3) {
  panel(lit, east, u, u + 5.6, QUAY, 11.4)
  panel(dark, east, u + 5.6, u + 8.3, QUAY, 11.4)
}
// West: the big window and a column of small ones.
panel(lit, west, 4.4, 12, 26.2, 31.8)
// Its frame and bars.
for (const u of [4.4, 6.9, 9.5, 11.75]) panel(dark, west, u, u + 0.25, 26.2, 31.8, 0.13)
for (const z of [26.2, 28.9, 31.55]) panel(dark, west, 4.4, 12, z, z + 0.25, 0.13)
windows(west, 15.2, 20.4, [16.6, 20.8, 25, 29.2, 33.4], 2.4, 0.9, 1)
// The plinth's piles on the water side.
for (let u = 5; u < north.L - 3; u += 6.6) panel(dark, north, u, u + 0.8, 0, 6.8, 0.1)

return { glass, haze, clear, dark, lit, brick, white }
}

// ===== Materials ============================================================
/** Dark openings, and the glazing that glows at night: by day the glow
 * material sits close to the curtain wall's own colour. */
const DARK = 0x39434d, CLEAR = 0x8199aa
/** Warm light washing the brick from its foot. */
const brickWash = (p: V3, n: V3) => Math.abs(n[2]) > 0.5 ? 0 : 0.35 + 0.6 * Math.max(0, 1 - (p[2] - QUAY) / 12)
/** The lit arch vaults; the balcony hoods' pale rims catch a little light. */
const whiteGlow = (p: V3, n: V3) => n[2] > 0.25 && p[2] > 55 ? 0 : p[2] < 55 ? 1 : p[2] < 101 ? 0.35 : 0

for (const detail of [false, true]) {
  const m = build(detail)
  // Seven materials, one over the usual six: the glass needs its three tones
  // (print, soft edge, clear) to read as ovals at all, and one that can glow.
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.glass, material: { ...finish('glass', 0xc9d1d5, 0.4) } },
    { part: m.haze, material: { ...finish('glass-2', 0xa8b2b8, 0.4) } },
    { part: m.clear, material: { ...finish('glass-3', CLEAR, 0.3) } },
    { part: m.dark, material: { ...finish('glass-4', DARK, 0.3) } },
    { part: m.lit, material: { ...finish('window', CLEAR, 0.35) } },
    { part: m.brick, material: { ...finish('elphi-brick', 0xad654d), floodlight: brickWash } },
    { part: m.white, material: { ...finish('elphi-white', 0xe6e6e2, 0.7), floodlight: whiteGlow } },
  ]
  const name = detail ? 'hamburg-elbphilharmonie.detail' : 'hamburg-elbphilharmonie'
  const glb = writeGlb('hamburg-elbphilharmonie', parts)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
