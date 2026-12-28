/**
 * Brookfield Place (the World Financial Center), Battery Park City, New York
 * (1985–88, César Pelli) — four office towers, the Winter Garden and the
 * West Street pavilion (2013) — original procedural geometry, CC0-1.0.
 * bun generators/nyc-brookfield-place.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * ground. Bearing 0: every plan is OSM's, turned into its tower's own grid
 * (16.3–16.5° for the two Liberty Street towers, 29° for the two on Vesey
 * Street and the Winter Garden). Anchor 40.7126, -74.0153, between 225
 * Liberty and the Winter Garden.
 *
 * Identity (photos below):
 *  1. Four granite-and-glass towers whose glass share grows with height:
 *     small square windows in pink-tan granite low down, a fine granite grid
 *     over the shaft, bare glass under the crown.
 *  2. The lower block's corner toward the river or the court steps up in
 *     four stages, letting the shaft's glassier corner run down between them.
 *  3. A crown on each, all different: 200 Liberty a truncated copper pyramid,
 *     225 Liberty a copper dome, 200 Vesey a copper pyramid (the tallest),
 *     250 Vesey a black stepped one.
 *  4. The Winter Garden: glass vaults stepping down from the river to a glass
 *     half-dome at the street end, palms inside.
 *  5. Copper domes over the Liberty towers' octagonal lobbies.
 *
 * SIGNS (lettered on the user's request, 2026-12-26, as an exception to
 * "famous signs only"): BROOKFIELD over PLACE in pale metal capitals, twice,
 * both as photographed in August 2024:
 *  - on the glass of the West Street pavilion, seen square-on from inside in
 *    "east"; placed by the 5 x 12 ft panes behind it: capitals 1.1 m, the
 *    longer word 9.1 m, the baselines 5.05 and 3.5 m up;
 *  - on the glass hall of 250 Vesey's front on the waterfront plaza ("river"),
 *    the same letters, four panes in from the hall's west end.
 * They replaced a mixed-case "Brookfield Place" of 2013 ("2016"). No open
 * night photo shows them, so they are not lit here. At 1.1 m they cannot be
 * read from afar, and only the detail model has them. The shops' signs are
 * left out.
 *
 * SHAPE, corrected in this rework (lidar: USGS NY_NewYorkCity, heights over
 * West Street; plans: OSM's building:parts):
 *  - podiums: the outer outlines are 17 m high, only the inner ones 40 m; the
 *    old model ran them all to 40 m;
 *  - the lower blocks' stepped corners: 28.5, 52, 75 and 98.5 m (200 Liberty
 *    52, 67.5, 83, 98.5 m), where the old model had plain 100 m boxes;
 *  - tops: 200 Vesey's granite ends at 197 m (was 191) and its pyramid springs
 *    at 205 m (was 198), as OSM's roof:height says too; 225 Liberty's glass
 *    ends at 177 m (was 182). The published heights at the top are kept: 176,
 *    197, 225.4 and 152 m;
 *  - the Winter Garden: four concentric half-round vaults and a half-dome, all
 *    springing at 20.5 m, their crowns at 36.2, 39.3, 36.2, 33.2 and 29.8 m,
 *    in a 21 m terrace; the old model had one 47 m barrel springing at 14 m;
 *  - the pavilion on West Street (OSM way/891074587) added, 16.7 m high
 *    (OSM's tag says 12);
 *  - the low barrel roof along 225 Liberty's south wing.
 *
 * Facade: 10 ft bays (3.05 m) and 3.89 m storeys, counted in "2026" against
 * the measured blocks. The detail model draws them all, as a sheet of glass
 * with granite piers and spandrels in front; the low model in groups of three bays and
 * four storeys.
 *
 * Simplified or estimated: the hall front's place along 250 Vesey (counted in
 * panes, within about 2 m); shop windows on the low podiums as plain large
 * panels; the pavilion's two lattice columns as twelve straight laths a way;
 * sixteen palms as in the photos, their exact places estimated; 200 Vesey's
 * lantern at the very top (lidar: to 230 m) left out.
 *
 * Bare metal: none. The copper is green, the vaults' steel is painted, and
 * the sign letters' brushed faces are too small to shine.
 *
 * Photos (evidence, Wikimedia Commons):
 *  2026    "2026-05-03 Hudson River - 220.jpg", Oleg Yunakov, CC BY-SA 4.0
 *  river   "Brookfield Place August 2024 003.jpg", Kidfly182, CC BY 4.0
 *  east    "Brookfield Place August 2024 001.jpg", Kidfly182, CC BY 4.0
 *  2016    "Brookfield Place (29443428321).jpg", Paul Sableman, CC BY 2.0
 *  plaza   "Brookfield Place New York August 2017 002.jpg", King of Hearts,
 *          CC BY-SA 4.0
 *  above   "Winter garden 2018.jpg", Mewwiii, CC BY-SA 4.0
 *  evening "World Financial Center Evening.jpg", WiNG, CC BY 3.0
 *  ferry   "View of Manhattan from Liberty Island ferry, NYC, 20231003 1627
 *          2026.jpg", Jakub Hałun, CC BY 4.0
 *  aerial  "World Trade Center photomontage, aerial view.jpg",
 *          CrossingLights, CC BY 4.0
 *  wg1     "Winter Garden Atrium January 2017 02.jpg", Arild Vågen,
 *          CC BY-SA 4.0
 *  NYS orthophotos 2022 and 2024 (NYS ITS Geospatial Services, public)
 */
import { Part, type V3, cross, sub } from './mesh'
import { PALETTE, finish } from './palette'
import { capPoly, ccw, wall, type XY } from './atl-flatiron-building'
import { save } from './avl-s-and-w-cafeteria'
import { arc, outlines, type Glyph, type Pt } from './outline-letters'

// ── OSM outlines about the anchor, metres ──
const ONE: XY[] = [[-32.2, -152.2], [-38.8, -166.8], [-33.3, -182.1], [-32.3, -182.4], [-35.4, -193.0], [-45.7, -189.9], [-63.0, -248.8], [-3.9, -266.5], [2.2, -246.0], [3.5, -246.4], [5.3, -243.3], [8.8, -228.4], [7.6, -228.0], [13.7, -207.4], [3.3, -204.3], [7.3, -190.9], [-4.1, -183.7], [2.8, -168.6], [-2.6, -153.4], [-17.2, -146.9]] // way/157389380
const ONE_ANNEX: XY[] = [[-58.7, -250.1], [-66.2, -275.2], [-56.3, -278.2], [-55.6, -275.8], [-51.1, -277.1], [-51.3, -277.6], [-29.4, -284.2], [-29.2, -283.6], [-24.7, -285.0], [-25.3, -287.2], [-15.4, -290.2], [-8.0, -265.3]] // way/274801265
const TWO_LOW: XY[] = [[-1.2, -86.0], [-8.4, -101.8], [-3.1, -117.1], [11.2, -123.5], [26.0, -118.1], [32.8, -103.7], [27.7, -88.5], [26.0, -88.0], [33.9, -60.3], [27.9, -55.4], [33.5, -35.5], [35.4, -36.1], [35.9, -34.3], [37.4, -34.7], [37.8, -33.4], [39.2, -33.8], [44.3, -15.8], [42.8, -15.4], [43.2, -14.0], [41.8, -13.6], [42.4, -11.5], [40.8, -11.0], [41.2, -9.4], [34.6, -6.0], [39.9, 12.9], [36.1, 20.2], [27.8, 24.3], [20.5, 20.7], [19.3, 16.5], [-40.1, 50.8], [-61.9, 10.3], [-62.5, 10.7], [-67.5, 1.8], [-49.0, -8.7], [-55.0, -29.8], [-54.4, -30.0], [-56.3, -36.8], [-29.7, -44.3], [-30.3, -46.3], [-10.2, -52.0], [-9.7, -50.1], [-5.6, -51.2], [-13.8, -80.3]] // way/75309461
const TWO: XY[] = [[26.0, -88.0], [33.9, -60.3], [27.9, -55.4], [33.5, -35.5], [35.4, -36.1], [35.9, -34.3], [37.4, -34.7], [37.8, -33.4], [39.2, -33.8], [44.3, -15.8], [42.8, -15.4], [43.2, -14.0], [41.8, -13.6], [42.4, -11.5], [40.8, -11.0], [41.2, -9.4], [34.6, -6.0], [39.9, 12.9], [36.1, 20.2], [27.8, 24.3], [20.5, 20.7], [19.3, 16.5], [-34.3, 32.2], [-50.6, -23.5], [-53.0, -22.7], [-55.0, -29.8], [-54.4, -30.0], [-56.3, -36.8], [-5.6, -51.2], [-0.7, -53.5], [-8.7, -82.6], [-1.2, -86.0], [-8.4, -101.8], [-3.1, -117.1], [11.2, -123.5], [26.0, -118.1], [32.8, -103.7], [27.7, -88.5]] // way/157405686
const THREE_LOW: XY[] = [[51.9, 148.1], [51.5, 147.3], [58.8, 143.2], [59.0, 143.6], [82.6, 128.8], [74.9, 102.7], [76.2, 102.3], [75.7, 100.8], [77.3, 100.4], [76.8, 98.6], [78.4, 98.2], [73.3, 80.2], [71.7, 80.7], [71.3, 79.2], [69.7, 79.6], [69.3, 77.9], [67.5, 78.4], [67.1, 77.1], [59.4, 77.6], [53.6, 58.5], [45.7, 54.0], [21.5, 65.0], [23.0, 67.6], [11.2, 74.2], [12.6, 76.6], [-11.8, 90.0], [16.2, 141.5], [11.7, 144.0], [10.8, 150.6], [15.0, 157.9], [22.5, 160.4], [25.9, 158.5], [27.7, 161.6]] // way/277919047
const THREE: XY[] = [[32.4, 71.9], [30.0, 67.4], [31.5, 60.4], [45.7, 54.0], [53.6, 58.5], [59.4, 77.6], [67.1, 77.1], [67.5, 78.4], [69.3, 77.9], [69.7, 79.6], [71.3, 79.2], [71.7, 80.7], [73.3, 80.2], [78.4, 98.2], [76.8, 98.6], [77.3, 100.4], [75.7, 100.8], [76.2, 102.3], [74.9, 102.7], [82.6, 128.8], [59.0, 143.6], [58.8, 143.2], [51.5, 147.3], [51.9, 148.1], [27.7, 161.6], [25.9, 158.5], [22.5, 160.4], [22.5, 152.7], [79.2, 121.8], [47.4, 63.6]] // way/289715364
const FOUR_LOW: XY[] = [[13.3, 155.0], [10.9, 156.2], [11.3, 156.9], [-7.9, 167.5], [-8.4, 166.9], [-10.6, 168.0], [-8.9, 171.0], [-11.1, 179.2], [-13.2, 180.5], [-11.0, 185.0], [-35.2, 199.9], [-35.7, 199.1], [-42.8, 203.2], [-42.3, 204.0], [-73.2, 222.3], [-114.2, 148.0], [-16.1, 93.6], [-16.8, 92.4], [-11.8, 90.0], [16.2, 141.5], [11.7, 144.0], [10.8, 150.6]] // way/793889288
const FOUR: XY[] = [[-84.9, 141.1], [-89.0, 134.0], [-114.2, 148.0], [-73.2, 222.3], [-42.3, 204.0], [-42.8, 203.2], [-35.7, 199.1], [-35.2, 199.9], [-11.0, 185.0], [-13.2, 180.5], [-11.1, 179.2], [-8.9, 171.0], [-12.5, 164.3], [-19.5, 163.5], [-24.2, 166.3], [-18.4, 176.8], [-74.1, 207.8], [-105.0, 152.3]] // way/289715363
const GARDEN_LOW: XY[] = [[36.1, 20.2], [27.8, 24.3], [20.5, 20.7], [19.3, 16.5], [-40.1, 50.8], [-16.8, 92.4], [12.6, 76.6], [11.2, 74.2], [23.0, 67.6], [21.5, 65.0], [45.7, 54.0]] // way/277919050
const PAVILION: XY[] = [[44.6, 50.3], [48.1, 49.1], [48.7, 50.5], [50.9, 51.2], [61.7, 50.5], [66.0, 48.7], [65.8, 42.4], [62.8, 28.8], [56.0, 17.1], [52.3, 17.8], [44.1, 21.9], [41.7, 24.1], [41.6, 25.9], [38.0, 26.9]] // way/891074587

const LOW = 17, HIGH = 40

type Corner = { su: 1 | -1; sv: 1 | -1; u: number[]; v: number[]; z: number[] }
type Tower = {
  c: XY; ang: number
  /** The lower block and the shaft: u0, u1, v0, v1 in the tower's grid. */
  outer: number[]; shaft: number[]
  /** The stepped corner: which one, and where each stage ends along u and v. */
  corner: Corner
  /** The shaft's corners are cut from `cut` up, leaving fronts this wide; granite to `stone`, then bare glass to `glass`. */
  nu: number[]; nv: number[]; inner: number[]; cut: number; stone: number; glass: number
}
const TOWERS: Record<string, Tower> = {
  one: { c: [-25.0, -228.3], ang: 16.3, outer: [-27.4, 27.9, -29.3, 27.0], shaft: [-22.4, 23.0, -24.4, 22.2], corner: { su: 1, sv: 1, u: [17.6, 7.9, -1.8], v: [17.0, 7.5, -2.3], z: [52, 67.5, 83, 98.5] }, nu: [-16.5, 17.3], nv: [-18.4, 16.4], inner: [-19.0, 19.6, -21.0, 18.8], cut: 145, stone: 154, glass: 160.5 },
  two: { c: [-11.7, -10.9], ang: 16.5, outer: [-33.7, 33.9, -35.1, 35.0], shaft: [-28.8, 28.9, -30.1, 30.0], corner: { su: -1, sv: 1, u: [-18.6, -8.7, 1.2], v: [19.5, 9.5, -0.4], z: [28.5, 52, 75, 98.5] }, nu: [-18.2, 18.2], nv: [-19.1, 19.3], inner: [-24.8, 24.9, -26.1, 25.9], cut: 157, stone: 171.5, glass: 177 },
  three: { c: [35.1, 107.3], ang: 28.9, outer: [-33.4, 31.4, -31.9, 34.4], shaft: [-29.1, 27.5, -28.3, 30.4], corner: { su: -1, sv: -1, u: [-24.5, -14.9, -5.3], v: [-24.0, -14.4, -4.9], z: [28.5, 52, 75, 98.5] }, nu: [-19.9, 19.3], nv: [-19.7, 22.0], inner: [-24.7, 24.2, -25.5, 26.4], cut: 184, stone: 197, glass: 203 },
  four: { c: [-61.7, 164.6], ang: 29.0, outer: [-32.3, 31.5, -31.0, 32.5], shaft: [-28.8, 28.0, -27.5, 29.1], corner: { su: 1, sv: -1, u: [25.1, 15.5, 6.0], v: [-24.7, -15.1, -5.6], z: [28.5, 52, 75, 98.5] }, nu: [-19.5, 18.6], nv: [-18.4, 20.0], inner: [-24.3, 23.5, -23.1, 24.5], cut: 122, stone: 132, glass: 138 },
}

/** The signs' geometric capitals, traced square-on from "east" (photo pixels; 161 = the cap height). */
const px = (ring: Pt[], y0: number): Pt[] => ring.map(([x, y]) => [(x - 118) / 161, (y0 - y) / 161])
const bar = (...p: Pt[]) => p
const SIGN: { ring: Pt[]; holes?: Pt[][]; y0: number }[] = [
  // BROOKFIELD, baseline 284
  { y0: 284, ring: [[120, 125], [186, 125], ...arc([188, 163], 40, 38, -90, 50, 5), ...arc([194, 240], 45, 44, -60, 90, 6), [120, 284]], holes: [[[153, 155], ...arc([184, 172], 17, 17, -90, 90, 4), [153, 189]], [[153, 217], ...arc([192, 236], 19, 19, -90, 90, 4), [153, 255]]] },
  { y0: 284, ring: [[255, 125], [312, 125], ...arc([312, 175], 50, 50, -90, 60, 7), [388, 284], [350, 284], [304, 225], [286, 225], [286, 284], [255, 284]], holes: [[[286, 155], ...arc([308, 175], 21, 20, -90, 90, 4), [286, 195]]] },
  { y0: 284, ring: arc([463, 203], 82, 83, 0, 342, 19), holes: [arc([463, 203], 49, 50, 0, 340, 17)] },
  { y0: 284, ring: arc([642, 203], 82, 83, 0, 342, 19), holes: [arc([642, 203], 49, 50, 0, 340, 17)] },
  { y0: 284, ring: bar([744, 124], [776, 124], [776, 190], [828, 124], [868, 124], [806, 199], [880, 283], [838, 283], [776, 212], [776, 283], [744, 283]) },
  { y0: 284, ring: bar([898, 123], [992, 123], [978, 153], [930, 153], [930, 183], [978, 183], [978, 212], [930, 212], [930, 283], [898, 283]) },
  { y0: 284, ring: bar([1012, 122], [1042, 122], [1042, 283], [1012, 283]) },
  { y0: 284, ring: bar([1078, 121], [1172, 121], [1172, 150], [1110, 150], [1110, 183], [1161, 183], [1161, 212], [1110, 212], [1110, 253], [1184, 253], [1184, 283], [1078, 283]) },
  { y0: 284, ring: bar([1201, 120], [1237, 120], [1237, 252], [1308, 252], [1298, 282], [1201, 282]) },
  { y0: 284, ring: [[1318, 118], [1384, 118], ...arc([1384, 199], 82, 81, -90, 90, 10), [1326, 280], [1318, 280]], holes: [[[1351, 149], ...arc([1384, 199], 49, 50, -90, 90, 8), [1351, 249]]] },
  // PLACE, baseline 518
  { y0: 518, ring: [[115, 353], [176, 353], ...arc([176, 404], 54, 51, -90, 90, 8), [148, 455], [148, 518], [115, 518]], holes: [[[148, 384], ...arc([172, 404], 24, 21, -90, 90, 4), [148, 425]]] },
  { y0: 518, ring: bar([250, 353], [284, 353], [284, 487], [347, 487], [340, 518], [250, 518]) },
  { y0: 518, ring: bar([428, 353], [460, 353], [526, 518], [488, 518], [474, 482], [414, 482], [400, 518], [365, 518]), holes: [bar([444, 402], [464, 455], [424, 455])] },
  { y0: 518, ring: [...arc([618, 435], 86, 85, 50, 312, 15), ...arc([618, 435], 53, 53, 306, 56, 12)] },
  { y0: 518, ring: bar([702, 353], [796, 353], [796, 382], [734, 382], [734, 416], [782, 416], [782, 445], [734, 445], [734, 487], [803, 487], [803, 517], [702, 517]) },
]
const CAP = 1.1, LINE = 1.55
const LETTERS: Glyph[] = SIGN.map((g) => {
  const drop = g.y0 > 300 ? -LINE / CAP : 0, at = (r: Pt[]) => px(r, g.y0).map(([u, v]): Pt => [u, v + drop])
  return { ring: at(g.ring), holes: g.holes?.map(at) }
})

function build(detail: boolean) {
  const granite = new Part(), base = new Part(), win = new Part(), copper = new Part(), dark = new Part(), glass = new Part(), steel = new Part(), sign = new Part(), palm = new Part(), wood = new Part(), brick = new Part()
  const paving = detail ? brick : granite
  const footing = detail ? base : granite
  const frame = (a: XY, b: XY) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
    return { len, P: (s: number, z: number, d = 0): V3 => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, z] }
  }
  const strip = (p: Part, P: (s: number, z: number, d?: number) => V3, s0: number, s1: number, z0: number, z1: number, d: number) => { if (s1 - s0 > 0.01 && z1 - z0 > 0.01) p.quad(P(s0, z0, d), P(s1, z0, d), P(s1, z1, d), P(s0, z1, d)) }

  type Kind = 'block' | 'shaft' | 'glass'
  const SHARE = { block: [0.56, 0.5], shaft: [0.77, 0.69], glass: [1, 1] } // the glass's part of a bay and of a storey
  /** A storeyed wall: one sheet of glass, with granite piers and spandrels in front. */
  function facade(a: XY, b: XY, z0: number, z1: number, kind: Kind, stone = granite) {
    const { len, P } = frame(a, b)
    if (len < 0.3) return
    if (len < (detail ? 2.2 : 6.5) && kind !== 'glass') { strip(stone, P, 0, len, z0, z1, 0); return }
    strip(win, P, 0, len, z0, z1, 0)
    if (!detail && len < 11 && kind === 'shaft') return // the shaft's glassy corner between the steps
    const bay = detail ? 3.05 : 9.15, floor = detail ? 3.89 : 15.56
    if (kind === 'glass') { // bare glass under the crown: steel lines only
      if (!detail) return
      const n = Math.round(len / 3.05), m = Math.max(1, Math.round((z1 - z0) / 3.2))
      for (let i = 0; i <= n; i++) { const s = Math.min(len - 0.08, Math.max(0.08, len * i / n)); strip(steel, P, s - 0.08, s + 0.08, z0, z1, 0.05) }
      for (let j = 1; j <= m; j++) { const z = z0 + (z1 - z0) * j / m; strip(steel, P, 0, len, z - 0.2, z, 0.06) }
      return
    }
    const [fw, fh] = SHARE[kind], n = Math.max(1, Math.round(len / bay)), m = Math.max(1, Math.round((z1 - z0) / floor)), w = len / n, h = (z1 - z0) / m
    const pier = w * (1 - fw) / 2, sp = h * (1 - fh)
    for (let i = 0; i <= n; i++) strip(stone, P, i ? w * i - pier : -0.1, i < n ? w * i + pier : len + 0.1, z0, z1, 0.1)
    for (let j = 0; j <= m; j++) strip(stone, P, 0, len, j ? z0 + h * j - sp * 0.45 : z0, j < m ? z0 + h * j + sp * 0.55 : z1, 0.08)
  }
  /** An outline without the notches too small for the low model. */
  const plain = (ring: XY[]): XY[] => {
    if (detail) return ccw(ring)
    const r = [...ccw(ring)], off = (i: number) => { const a = r[(i + r.length - 1) % r.length], b = r[i], c = r[(i + 1) % r.length]; return Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / (Math.hypot(c[0] - a[0], c[1] - a[1]) || 1) }
    for (;;) {
      const [d, i] = r.map((_, i) => [off(i), i]).reduce((m, x) => (x[0] < m[0] ? x : m))
      if (d > 3.6) return r
      r.splice(i, 1)
    }
  }
  /** Whether a wall's middle stands inside a tower's lower block, where nobody sees it. */
  const buried = (a: XY, b: XY) => Object.values(TOWERS).some((t) => {
    const q = t.ang * Math.PI / 180, x = (a[0] + b[0]) / 2 - t.c[0], y = (a[1] + b[1]) / 2 - t.c[1], u = x * Math.cos(q) - y * Math.sin(q), v = x * Math.sin(q) + y * Math.cos(q)
    return u > t.outer[0] - 1 && u < t.outer[1] + 1 && v > t.outer[2] - 1 && v < t.outer[3] + 1
  })
  const block = (ring: XY[], z0: number, z1: number, kind: Kind, top: Part | null = granite, stone = granite) => {
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; if (z0 >= HIGH || !buried(a, b)) facade(a, b, z0, z1, kind, stone) })
    if (top) capPoly(top, ring, z1, true)
  }

  // ── Podiums ──
  /** The low podium: base granite, big shop windows, and a row of square ones over them. */
  function low(ring: XY[], skip: (a: XY, b: XY) => boolean = () => false, cap = true) {
    ring = plain(ring)
    wall(footing, ring, 0, LOW)
    if (cap) capPoly(granite, ring, LOW, true)
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length], { len, P } = frame(a, b)
      if (len < 5 || skip(a, b)) return
      const n = Math.max(1, Math.round(len / (detail ? 7.32 : 9.15))), w = len / n
      for (let k = 0; k < n; k++) {
        strip(win, P, w * k + 1.2, w * (k + 1) - 1.2, 0.6, detail ? 10.5 : 14.5, 0.06)
        if (detail) for (const t of [0.25, 0.75]) strip(win, P, w * (k + t) - 0.95, w * (k + t) + 0.95, 13.2, 15.1, 0.06)
      }
      if (detail) strip(granite, P, 0, len, 11.6, 12.1, 0.08)
    })
  }
  const inPlaza = (a: XY, b: XY) => Math.hypot(a[0] + 114.2, a[1] - 148) < 1 && b[0] > -20 // 250 Vesey's plaza front, drawn below
  low(TWO_LOW); low(THREE_LOW); low(FOUR_LOW, inPlaza)
  for (const r of [ONE, TWO, THREE, FOUR]) {
    const ring = plain(r), from = r === ONE ? 0 : LOW
    if (!from) wall(footing, ring, 0, 5)
    block(ring, from || 5, HIGH, 'block', granite)
  }
  { const r = ccw(ONE_ANNEX); wall(footing, r, 0, 5); capPoly(granite, r, 5, true) }

  // ── Towers ──
  const local = (t: Tower) => {
    const b = t.ang * Math.PI / 180, U: XY = [Math.cos(b), -Math.sin(b)], V: XY = [Math.sin(b), Math.cos(b)]
    return ([u, v]: XY): XY => [t.c[0] + u * U[0] + v * V[0], t.c[1] + u * U[1] + v * V[1]]
  }
  const rect = ([u0, u1, v0, v1]: number[]): XY[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
  for (const t of Object.values(TOWERS)) {
    const to = local(t), K = t.corner
    const [ou0, ou1, ov0, ov1] = t.outer, [su0, su1, sv0, sv1] = t.shaft
    // The lower block, its stepped corner cut back a stage at a time to the shaft's corner.
    const OU = K.su > 0 ? ou1 : ou0, OV = K.sv > 0 ? ov1 : ov0, SU = K.su > 0 ? su1 : su0, SV = K.sv > 0 ? sv1 : sv0
    const FU = K.su > 0 ? ou0 : ou1, FV = K.sv > 0 ? ov0 : ov1
    let z = t.corner.z[0] > HIGH ? HIGH : LOW
    K.z.forEach((top, k) => {
      const ring = k === 0 ? rect(t.outer) : ccw([[FU, FV], [OU, FV], [OU, K.v[k - 1]], [SU, K.v[k - 1]], [SU, SV], [K.u[k - 1], SV], [K.u[k - 1], OV], [FU, OV]])
      ring.forEach((a, i) => {
        const b = ring[(i + 1) % ring.length], mu = (a[0] + b[0]) / 2, mv = (a[1] + b[1]) / 2
        const onShaft = k > 0 && (Math.abs(mu - SU) < 0.01 || Math.abs(mv - SV) < 0.01) && Math.hypot(b[0] - a[0], b[1] - a[1]) > 3
        if (k === 0 && z === LOW && (Math.abs(mu - FU) < 0.01 || Math.abs(mv - FV) < 0.01)) return // behind the 40 m podium
        facade(to(a), to(b), z, top, onShaft ? 'shaft' : 'block')
      })
      capPoly(granite, ring.map(to), top, true)
      z = top
    })
    block(rect(t.shaft).map(to), z, t.cut, 'shaft')
    // Over the cut the four fronts carry on in granite, and the glass box behind them shows at the corners.
    const [iu0, iu1, iv0, iv1] = t.inner
    for (const [a, b, c, d] of [[[t.nu[0], sv0], [t.nu[1], sv0], [t.nu[1], iv0], [t.nu[0], iv0]], [[su1, t.nv[0]], [su1, t.nv[1]], [iu1, t.nv[1]], [iu1, t.nv[0]]], [[t.nu[1], sv1], [t.nu[0], sv1], [t.nu[0], iv1], [t.nu[1], iv1]], [[su0, t.nv[1]], [su0, t.nv[0]], [iu0, t.nv[0]], [iu0, t.nv[1]]]] as XY[][]) {
      const q = [a, b, c, d].map(to)
      facade(q[0], q[1], t.cut, t.stone, 'shaft')
      for (const [m, n] of [[q[1], q[2]], [q[3], q[0]]]) strip(granite, frame(m, n).P, 0, frame(m, n).len, t.cut, t.stone, 0)
      capPoly(granite, q, t.stone, true)
    }
    block(rect([iu0, iu1, iv0, iv1]).map(to), t.cut, t.glass, 'glass')
  }

  // ── Crowns ──
  const at3 = (t: Tower, r: XY[], z: number) => r.map(local(t)).map(([x, y]): V3 => [x, y, z])
  { // 200 Liberty: a dark skirt and a truncated pyramid
    const t = TOWERS.one, r = rect([-16.6, 17.2, -18.5, 16.3])
    wall(copper, r.map(local(t)), t.glass, 166.5)
    const top = at3(t, rect([-8.2, 8.8, -10.1, 8.0]), 176)
    copper.loft([at3(t, r, 166.5), top]); copper.cap(top, true)
  }
  { // 225 Liberty: a dome over a recessed gallery
    const t = TOWERS.two, n = detail ? 32 : 16, to = local(t), z0 = 183, h = 14, r0 = 22.8, R = (r0 * r0 + h * h) / (2 * h), rows = detail ? 6 : 4, cv = 1.3, cu = 1.8
    const ring = (r: number) => Array.from({ length: n }, (_, i): XY => to([cu + r * Math.cos(i / n * 2 * Math.PI), cv + r * Math.sin(i / n * 2 * Math.PI)]))
    wall(steel, ring(20.6), t.glass, z0)
    const zAt = (r: number) => 197 - R + Math.sqrt(R * R - r * r), up = (r: number) => ring(r).map(([x, y]): V3 => [x, y, zAt(r)])
    copper.cap(ring(r0).map(([x, y]): V3 => [x, y, z0 - 0.6]), false)
    wall(copper, ring(r0), z0 - 0.6, z0)
    const c: V3 = [...to([cu, cv]), 197 - R], nrm = (p: V3): V3 => { const d = sub(p, c), l = Math.hypot(...d); return [d[0] / l, d[1] / l, d[2] / l] }
    for (let k = 0; k < rows; k++) {
      const lo = up(r0 * (1 - k / rows)), hi = k < rows - 1 ? up(r0 * (1 - (k + 1) / rows)) : null, tip: V3 = [c[0], c[1], 197]
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        if (!hi) { copper.tri(lo[i], lo[j], tip, undefined, undefined, undefined, [nrm(lo[i]), nrm(lo[j]), [0, 0, 1]]); continue }
        copper.tri(lo[i], lo[j], hi[j], undefined, undefined, undefined, [nrm(lo[i]), nrm(lo[j]), nrm(hi[j])])
        copper.tri(lo[i], hi[j], hi[i], undefined, undefined, undefined, [nrm(lo[i]), nrm(hi[j]), nrm(hi[i])])
      }
    }
  }
  { // 200 Vesey: the pyramid
    const t = TOWERS.three, r = rect([-21.7, 20.9, -21.8, 23.3])
    wall(steel, r.map(local(t)), t.glass, 205)
    const foot = at3(t, r, 205), apex = at3(t, [[-0.4, 0.75]], 225.4)[0]
    for (let i = 0; i < 4; i++) copper.tri(foot[i], foot[(i + 1) % 4], apex)
  }
  { // 250 Vesey: three black steps
    const t = TOWERS.four
    for (const [i, z0, z1] of [[0, 138, 144], [2.7, 144, 148], [5.1, 148, 152]]) {
      const r = rect([-21.4 + i, 20.5 - i, -20.1 + i, 21.6 - i]).map(local(t))
      wall(dark, r, z0, z1); capPoly(dark, r, z1, true)
    }
  }

  // The Liberty towers' copper-domed octagonal lobbies (OSM 274796775/274796776; lidar 40, 49 and 54.5 m).
  for (const [c, r, a] of [[[-17.6, -166.9], 15.0, 0], [[12.7, -102.6], 15.3, 0]] as [XY, number, number][]) {
    const n = detail ? 16 : 8, dome = [[r, 41.8], [r * 0.88, 45.6], [r * 0.7, 49.4], [r * 0.45, 52.6], [r * 0.2, 54.4]]
    const ring = (rr: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const q = a + (i / n) * Math.PI * 2; return [c[0] + rr * Math.cos(q), c[1] + rr * Math.sin(q), z] })
    copper.loft([ring(r, HIGH), ...dome.map(([q, z]) => ring(q, z))]); copper.cap(ring(r * 0.2, 54.4), true)
  }
  { // The barrel roof along 225 Liberty's south wing (lidar: crown 46 m).
    const to = local(TOWERS.two), n = detail ? 8 : 4, u = 45.8, r = 9.5
    const row = (v: number) => Array.from({ length: n + 1 }, (_, i): V3 => { const a = Math.PI * i / n; return [...to([u + r * Math.cos(a), v]), HIGH + 6 * Math.sin(a)] as V3 })
    const s = row(-67), e = row(-36.5)
    for (let i = 0; i < n; i++) copper.quad(s[i], e[i], e[i + 1], s[i + 1])
    for (let i = 1; i < n; i++) { copper.tri(e[0], e[i + 1], e[i]); copper.tri(s[0], s[i], s[i + 1]) }
  }

  // ── The Winter Garden ──
  // Its own grid: u toward West Street along the axis, v across it, 29.4° like the Vesey towers.
  {
    const b = 29.4 * Math.PI / 180, V0 = 45.9
    const Q = ([u, v]: XY): XY => [u * Math.cos(b) + (v + V0) * Math.sin(b), -u * Math.sin(b) + (v + V0) * Math.cos(b)]
    const P = (u: number, v: number, z: number): V3 => [...Q([u, v]), z] as V3
    const D = (u: number, v: number, z: number) => sub(P(u, v, z), P(0, 0, 0))
    const SPRING = 20.5, TERRACE = 21.2, n = detail ? 16 : 8
    const VAULTS = [{ u0: -60, u1: -52.2, r: 15.7 }, { u0: -52.2, u1: -37.6, r: 18.75 }, { u0: -37.6, u1: -23.2, r: 15.9 }, { u0: -23.2, u1: -10.2, r: 12.65 }]
    // Around it: the 17 m podium, and the brick terrace over it, open to the west where the front stands.
    const terrace: XY[] = [[-48.5, -24], [-26.5, -24], [-26.5, -21], [-14.5, -21], [-14.5, -17.5], [-1, -17.5], [4.5, -11.5], [7.6, -4], [8, 2], [6.6, 10], [2.5, 17], [0.5, 22.5], [-18.5, 22.5], [-18.5, 25.5], [-25.5, 25.5], [-25.5, 28.5], [-48.5, 28.5],
      [-48.5, 18.75], [-37.6, 18.75], [-37.6, 15.9], [-23.2, 15.9], [-23.2, 12.65], [-10.2, 12.65], ...arc([-10.2, 0], 9.3, 9.3, 90, -90, detail ? 10 : 6), [-10.2, -12.65], [-23.2, -12.65], [-23.2, -15.9], [-37.6, -15.9], [-37.6, -18.75], [-48.5, -18.75]]
    const T = ccw(terrace.map(Q))
    wall(footing, T, 0, TERRACE); capPoly(paving, T, TERRACE, true)
    for (const [v0, v1] of [[18.75, 26], [-23, -18.75]]) { const r = ccw(([[-58.5, v0], [-48.5, v0], [-48.5, v1], [-58.5, v1]] as XY[]).map(Q)); wall(footing, r, 0, 19.5); capPoly(paving, r, 19.5, true) }
    // The low podium outside the terrace; its inner edge runs hidden inside the terrace's wall.
    const inner: XY[] = [[-46, 24], [-24, 21], [-3, 19], [4.5, 9], [5.6, 1], [4.5, -6], [-3.5, -14.8], [-24, -18.5], [-46, -21.5]]
    const south = GARDEN_LOW.slice(0, 5), north = GARDEN_LOW.slice(5)
    const region = ccw([...south.slice().reverse(), ...north.slice().reverse(), ...inner.map(Q)])
    wall(footing, region, 0, LOW); capPoly(paving, region, LOW, true)

    const prof = (r: number, z0: number): XY[] => [[r, z0], ...arc([0, SPRING], r, r, 0, 180, n), [-r, z0]]
    VAULTS.forEach((v, k) => {
      const z0 = k ? 19 : 0, p = prof(v.r, z0)
      for (let i = 0; i < p.length - 1; i++) glass.quad(P(v.u1, p[i][0], p[i][1]), P(v.u0, p[i][0], p[i][1]), P(v.u0, p[i + 1][0], p[i + 1][1]), P(v.u1, p[i + 1][0], p[i + 1][1]))
      // the glazed ring or front between this vault and its neighbour
      const ring = (u: number, big: number, small: number, face: 1 | -1) => {
        const a = prof(big, 19), c = prof(small, 19)
        for (let i = 0; i < a.length - 1; i++) { const q = [P(u, a[i][0], a[i][1]), P(u, a[i + 1][0], a[i + 1][1]), P(u, c[i + 1][0], c[i + 1][1]), P(u, c[i][0], c[i][1])]; if (face < 0) q.reverse(); glass.quad(q[0], q[1], q[2], q[3]) }
      }
      if (k === 0) for (let i = 0; i < p.length - 1; i++) glass.tri(P(v.u0, 0, 0), P(v.u0, p[i + 1][0], p[i + 1][1]), P(v.u0, p[i][0], p[i][1]))
      if (k === 1) ring(v.u0, v.r, VAULTS[0].r, -1)
      ring(v.u1, v.r, k === 0 ? v.r : k === 3 ? 9.3 : VAULTS[k + 1].r, 1)
      // Painted steel: ribs round the vault, purlins along it.
      const arcAt = (u: number, r: number, w: number) => { const q = prof(r + 0.12, z0); for (let i = 0; i < q.length - 1; i++) steel.quad(P(u + w, q[i][0], q[i][1]), P(u - w, q[i][0], q[i][1]), P(u - w, q[i + 1][0], q[i + 1][1]), P(u + w, q[i + 1][0], q[i + 1][1])) }
      const w = detail ? 0.14 : 0.35, bays = detail ? Math.round((v.u1 - v.u0) / 2.9) : 1
      for (let j = 0; j <= (detail || k === 3 ? bays : 0); j++) arcAt(v.u0 + (v.u1 - v.u0) * j / bays + (j ? j === bays ? -w : 0 : w), v.r, w)
      const lines = detail ? n : 5
      for (let j = 0; j <= lines; j++) {
        const a = Math.PI * j / lines, d = detail ? 0.1 : 0.25, o = v.r + 0.14, q = ([-1, 1] as const).map((s): XY => [o * Math.cos(a) - s * d * Math.sin(a), SPRING + o * Math.sin(a) + s * d * Math.cos(a)])
        steel.quad(P(v.u1, q[0][0], q[0][1]), P(v.u0, q[0][0], q[0][1]), P(v.u0, q[1][0], q[1][1]), P(v.u1, q[1][0], q[1][1]))
      }
    })
    { // The glass half-dome at the street end.
      const r = 9.3, m = detail ? 12 : 6, rows = detail ? 5 : 3, C: V3 = P(-10.2, 0, SPRING)
      const S = (i: number, j: number, k = 1): V3 => { const a = -Math.PI / 2 + Math.PI * i / m, e = Math.PI / 2 * j / rows; return P(-10.2 + k * r * Math.cos(e) * Math.cos(a), k * r * Math.cos(e) * Math.sin(a), SPRING + k * r * Math.sin(e)) }
      for (let i = 0; i < m; i++) {
        for (let j = 0; j < rows; j++) {
          const q = [S(i, j), S(i + 1, j), S(i + 1, j + 1), S(i, j + 1)]
          glass.tri(q[0], q[1], q[2]); if (j < rows - 1) glass.tri(q[0], q[2], q[3])
          if (detail && j) { const h = 0.09, up = (p: V3, s: number): V3 => [p[0], p[1], p[2] + s]; steel.quad(up(S(i, j, 1.012), -h), up(S(i + 1, j, 1.012), -h), up(S(i + 1, j, 1.012), h), up(S(i, j, 1.012), h)) }
        }
        if (detail) for (let j = 0; j < rows; j++) { // meridians
          const p = S(i, j, 1.01), q = S(i, j + 1, 1.01), o = sub(p, C), l = Math.hypot(o[0], o[1]) || 1, s: V3 = [-o[1] / l * 0.09, o[0] / l * 0.09, 0], g = (x: V3, k: number): V3 => [x[0] + s[0] * k, x[1] + s[1] * k, x[2]]
          steel.quad(g(p, -1), g(p, 1), g(q, 1), g(q, -1))
        }
      }
    }
    { // The front on the river: a grid of glazing with a fan in the arch.
      const u = -60.15, r = VAULTS[0].r, w = detail ? 0.1 : 0.3, rib = (v0: number, z0: number, v1: number, z1: number) => {
        const l = Math.hypot(v1 - v0, z1 - z0), a = -(z1 - z0) / l * w, c = (v1 - v0) / l * w
        const q = [P(u, v0 + a, z0 + c), P(u, v1 + a, z1 + c), P(u, v1 - a, z1 - c), P(u, v0 - a, z0 - c)], nn = cross(sub(q[1], q[0]), sub(q[2], q[0])), f = D(-1, 0, 0)
        if (nn[0] * f[0] + nn[1] * f[1] < 0) q.reverse()
        steel.quad(q[0], q[1], q[2], q[3])
      }
      const cols = detail ? 10 : 4, rows = detail ? 8 : 3
      for (let i = 0; i <= cols; i++) rib(-r + 2 * r * i / cols, 0, -r + 2 * r * i / cols, SPRING)
      for (let j = 1; j <= rows; j++) rib(-r, SPRING * j / rows, r, SPRING * j / rows)
      const spokes = detail ? 12 : 6
      for (let i = 0; i <= spokes; i++) { const a = Math.PI * i / spokes, c = Math.cos(a), s = Math.sin(a), k = detail ? r / 3 : 0; if (i && i < spokes) rib(k * c, SPRING + k * s, r * c, SPRING + r * s) }
      for (const f of detail ? [1 / 3, 2 / 3, 1] : [1]) { const q = arc([0, SPRING], (r - w) * f, (r - w) * f, 0, 180, n); for (let i = 0; i < n; i++) rib(q[i][0], q[i][1], q[i + 1][0], q[i + 1][1]) }
    }
    // The palms: sixteen in the detail model.
    const leaf = detail ? palm : copper
    for (const v of detail ? [-9, -3, 3, 9] : [-7, 7]) for (let k = 0; k < (detail ? 4 : 2); k++) {
      const u = detail ? -49 + k * 6 : -46 + k * 12, t = 0.22, at = (z: number): V3[] => [P(u - t, v - t, z), P(u + t, v - t, z), P(u + t, v + t, z), P(u - t, v + t, z)], tip = P(u, v, 13.6)
      ;(detail ? wood : steel).loft([at(0), at(12)])
      const m = detail ? 7 : 4, crown = Array.from({ length: m }, (_, i) => P(u + 2.3 * Math.cos(i / m * 2 * Math.PI), v + 2.3 * Math.sin(i / m * 2 * Math.PI), 11))
      for (let i = 0; i < m; i++) { leaf.tri(crown[i], crown[(i + 1) % m], tip); leaf.tri(crown[(i + 1) % m], crown[i], P(u, v, 12)) }
    }
  }

  // ── The West Street pavilion ──
  {
    const ring = ccw(PAVILION), H = 16.7, ROOF = 15.6
    wall(glass, ring, 0, ROOF); wall(steel, ring, ROOF, H); capPoly(steel, ring, H, true); capPoly(steel, ring, ROOF, false)
    if (detail) ring.forEach((a, i) => { // 12 ft panes with fins behind the joints, 5 ft rows
      const { len, P } = frame(a, ring[(i + 1) % ring.length]), n = Math.max(1, Math.round(len / 3.66))
      for (let k = 0; k < n; k++) strip(steel, P, len * k / n - 0.05, len * k / n + 0.05, 0, ROOF, 0.03)
      for (let z = 1.75; z < ROOF; z += LINE) strip(steel, P, 0, len, z - 0.035, z + 0.035, 0.04)
    })
    // Two columns of woven laths, flaring to the roof.
    const F: [number, number][] = detail ? [[1.35, 0], [1.45, 4], [2.1, 8], [3.4, 12], [5.0, ROOF]] : [[1.4, 0], [2.0, 8], [4.8, ROOF]]
    for (const c of [[51.0, 27.6], [54.6, 43.6]] as XY[]) {
      if (!detail) { const m = 6; wood.loft(F.map(([r, z]) => Array.from({ length: m }, (_, i): V3 => [c[0] + r * Math.cos(i / m * 2 * Math.PI), c[1] + r * Math.sin(i / m * 2 * Math.PI), z]))); continue }
      for (const turn of [1, -1]) for (let i = 0; i < 12; i++) for (let k = 0; k < F.length - 1; k++) {
        const p = (j: number, s: number): V3 => { const a = (i / 12) * 2 * Math.PI + turn * F[j][1] * 0.055, r = F[j][0], w = 0.13 / r * s; return [c[0] + r * Math.cos(a + w), c[1] + r * Math.sin(a + w), F[j][1]] }
        const q = [p(k, -1), p(k, 1), p(k + 1, 1), p(k + 1, -1)]
        wood.quad(q[0], q[1], q[2], q[3]); wood.quad(q[3], q[2], q[1], q[0])
      }
    }
  }

  // ── 250 Vesey's front on the plaza: the glass hall, and the west sign ──
  {
    const { len, P } = frame([-114.2, 148.0], detail ? [-16.1, 93.6] : [-11.8, 90.0]), PANE = 3.66
    const s0 = 69.7, s1 = s0 + PANE * 10, top = 12
    strip(win, P, s0, s1, 0.3, top, 0.06)
    for (let k = 0; k < 6; k++) { const e = s0 - 1.6 - 10.4 * k; strip(win, P, e - 8.8, e, 0.6, top - 1.2, 0.06) }
    const nw = Math.floor((len - 6) / PANE)
    if (detail) {
      for (let k = 0; k < nw; k++) strip(win, P, 2 + PANE * k, 3.9 + PANE * k, 13.6, 15.5, 0.06)
      strip(granite, P, 0, len, 12.4, 12.8, 0.08)
      for (let k = 0; k <= 10; k++) strip(steel, P, s0 + PANE * k - 0.06, s0 + PANE * k + 0.06, 0.3, top, 0.1)
      for (let z = top; z > 4; z -= LINE) strip(steel, P, s0, s1, z - 0.05, z + 0.05, 0.1)
      strip(steel, P, s0 + PANE * 2, s0 + PANE * 4, 3.0, 3.4, 0.5) // the doors' head
      const left = s0 + PANE * 3.25, zTop = top - 3 * LINE
      outlines(sign, LETTERS, { depth: 0.12, side: steel, place: (u, v, w) => P(left + u * CAP, zTop - 1.35 + v * CAP, 0.14 + w) })
    } else for (let k = 0; k < Math.floor(nw / 3); k++) strip(win, P, 2.6 + 10.98 * k, 10.6 + 10.98 * k, 13.4, 15.6, 0.06)
  }

  // ── The east sign, following the pavilion's curved front ──
  if (detail) {
    const front: XY[] = [[56.0, 17.1], [62.8, 28.8], [65.8, 42.4], [66.0, 48.7]] // south to north
    const seg = front.slice(1).map((p, i) => Math.hypot(p[0] - front[i][0], p[1] - front[i][1])), mid = seg.reduce((s, x) => s + x) / 2
    const place = (u: number, v: number, w: number): V3 => {
      let s = mid - 3.1 + u * CAP, i = 0
      while (i < seg.length - 1 && s > seg[i]) s -= seg[i++]
      const p = frame(front[i], front[i + 1]).P(s, 5.05 + v * CAP, 0.1 + w)
      return p
    }
    outlines(sign, LETTERS, { depth: 0.12, place, side: steel })
  }
  return { granite, base, win, copper, dark, glass, steel, sign, palm, wood, brick }
}

if (import.meta.main) for (const detail of [false, true]) {
  const m = build(detail)
  if (!detail) { m.steel.pos.push(...m.wood.pos); m.steel.nrm.push(...m.wood.nrm); m.steel.uv.push(...m.wood.uv) }
  await save('nyc-brookfield-place', 'Brookfield Place', detail, [
    { part: m.granite, material: finish('bp-granite', 0xdcc6ad) },
    { part: m.win, material: PALETTE.window },
    { part: m.copper, material: { ...finish('copper', 0x8db5a0), floodlight: (p: V3, n: V3) => (p[2] > 160 && n[2] < 0.95 ? 0.6 : 0) } },
    { part: m.glass, material: { name: 'glass', color: 0x48706f, roughness: 0.24, opacity: 0.6, doubleSided: true } },
    { part: m.steel, material: finish('bp-steel', 0xc3cbc4) },
    { part: m.dark, material: finish('bp-black-crown', 0x4a4f57) },
    ...(detail ? [
      { part: m.base, material: finish('bp-base-granite', 0xa8937f) },
      { part: m.sign, material: finish('bp-sign', 0xeeeeea) },
      { part: m.palm, material: finish('bp-palm', 0x6f8f5e) },
      { part: m.brick, material: finish('bp-terrace-brick', 0xba8f7b) },
      { part: m.wood, material: finish('bp-lath', 0xcdb48f) },
    ] : []),
  ], { height: 225.4, anchor: [40.7126, -74.0153], bearing: 0 })
}
