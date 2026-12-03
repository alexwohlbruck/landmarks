/**
 * San Francisco International Airport (SFO): Terminal 2 with Boarding
 * Area D — the 1954 central terminal rebuilt inside its shell by Gensler
 * and reopened in 2011 — procedural, CC0-1.0, no textures.
 *
 *   bun generators/sf-sfo-terminal-2.ts
 *
 * Writes models/sf-sfo-terminal-2.glb (low) and .detail.glb (mullions,
 * transoms, jet-bridge legs with rotundas and cabs). Built with the SFO kit
 * in sf-sfo-terminal-1.ts.
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor -122.38268,
 * 37.61716 (the outline's area centroid, -122.38268, 37.61716).
 *
 * y = 0 is the ground (flat within a metre; terrain check ok).
 *
 * The south end of OSM's outline (way/60500080, south of y = -60 here,
 * about lat 37.6166) is the 2016 control tower's base block. The tower's
 * model replaces only the shaft and cab (way/462265110, 554547693), so
 * this model draws that block as a plain 14.5 m mass (lidar 13-16) and
 * leaves a 13 m circle round the shaft open for the tower.
 *
 * Identity (photos, aerials): the pale headhouse on the departures road —
 * glass below a broad band of white horizontal panel — with Boarding Area
 * D reaching east from it, a long dark-roofed pier ending in a hub with a
 * pale raised skylit roof and two round gate rotundas; jet bridges all
 * round the hub.
 *
 * Evidence
 * - OSM: way/60500080 (Terminal 2, height 20, 4 levels; its south end
 *   reaches the tower), building:parts way/550704745 (height 40),
 *   550704746, 550704747 (25) and 550704748 (30) inside the headhouse: the
 *   lidar shows nothing over 24 m there (the 1954 tower block on T2's roof
 *   is gone), so those heights are stale and the parts are replaced at the
 *   lidar's; 14 aeroway=jet_bridge ways (drawn, not replaced).
 * - Lidar: USGS 3DEP CA_CaliforniaGaps_3_B23 (2023 work unit), 1 m grid:
 *   the headhouse 20-22 m with plant to 24; the north-west landside wing
 *   13-16; D's pier 10-11 with a 16-18 raised middle; the hub's raised
 *   roof 14-19; the two rotundas 16 (circles of radius about 11 m, also in
 *   NAIP).
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   SFO_Terminal_2_from_AirTrain.jpg, Grendelkhan, CC BY-SA 3.0 (2013,
 *     from the west: the road front, glass under the white panel band, the
 *     glass canopy; the old tower block behind has since gone);
 *   KSFO3.jpg and KSFO4.jpg, Vmzp85, CC BY-SA 4.0 (2014, airside from D:
 *     pale panel walls, glass, silver jet bridges);
 *   San_Francisco_International_Airport_aerial_view,_Sept._2026_-_01.jpg,
 *     SounderBruce, CC BY-SA 4.0 (D's dark roof, the pale hub roof and the
 *     two round rotundas);
 *   Terminal_2_AirTrain_station_and_control_tower,_August_2018.JPG,
 *     Pi.1415926535, CC BY-SA 3.0.
 *   USGS NAIP for the plan and roof colours.
 *
 * Estimated: the front: dark finned glass 0.8-12.8 m, canopy at 5.6 m,
 *   white horizontal-panel band 13.6-20.6 m (scaled from Grendelkhan's
 *   photo); airside glazing; jet-bridge floor 4.6 m, bridges 4 m wide with a
 *   cab box.
 * Left out: the AirTrain station, the pedestrian bridges to it and the
 *   garage (way/933656603, 933656604, 1165569776), the office block
 *   way/987221399, the C-T2 connector way/550704743 past the tower.
 * Doubts: the hub's raised roof is drawn as one flat pale slab over the
 *   lidar's 14-19 m area; the rotundas' roofs are drawn flat.
 */
import { newParts, materials, level, clipConvex, subtract, canopy, along, plant, glassWall, jetBridges, orient, writeModel, type XY } from './sf-sfo-terminal-1'
import { lathe } from './clt-terminal'
import { bandRow } from './la-lax-tom-bradley-terminal'
import { windowVariant } from './palette'
import { finish } from './palette'

export const ANCHOR = { lng: -122.38268, lat: 37.61716 }
export const BEARING = 0

/** T2 */
export const T2_T2: XY[] = [[-51.5, -74.2], [-50.1, -78.8], [-26.8, -79.7], [-26, -67.5], [-26.5, -65.6], [-27, -63.9], [-27.3, -63], [-29.4, -56.1], [-28.3, -55.7], [-33.1, -40.3], [-27.1, -38.4], [-24.7, -37.7], [-24.7, -39.9], [-22, -39], [-19.8, -38.3], [-19.9, -36.1], [-18, -35.5], [-17.9, -35.4], [-6.9, -32.3], [10, -27.1], [14.8, -21.9], [17, -19.5], [29.7, -6], [31.5, -5.5], [35.9, -4.2], [36.5, -6.3], [37.2, -8.4], [42.4, -6.8], [41.7, -4.7], [41, -2.3], [72.2, 7.1], [74.2, 6], [88.8, -1.6], [85.8, -7.1], [88.1, -8.3], [90.8, -9.8], [91.9, -7.8], [92.9, -5.9], [93.9, -3.9], [114.8, -15], [111.8, -20.7], [114.4, -22], [117, -23.4], [117.9, -21.6], [118.8, -19.7], [119.8, -17.8], [138.4, -27.5], [135.4, -33.1], [144.5, -37.6], [146.8, -38.8], [147.8, -37], [149, -34.8], [161.6, -11], [164.2, -5.8], [161.2, 5.1], [150.3, 24.6], [153, 25.9], [154.9, 26.8], [156, 27.3], [154.9, 29.6], [153.6, 32.2], [148.6, 30.1], [143.4, 45.4], [139.3, 57.5], [135.5, 68.5], [134.2, 80.4], [140.7, 81.3], [140.4, 83.8], [140.1, 86.9], [138.2, 86.6], [136.1, 86.4], [133.5, 86.1], [132.2, 97.7], [128.5, 109.2], [125.4, 110.8], [104.5, 122.1], [95.1, 127.1], [86.7, 111.1], [85.6, 108.9], [87.8, 107.7], [89.6, 106.7], [91.2, 105.9], [80.2, 85.3], [75.1, 87.9], [73.6, 85.2], [72.4, 82.8], [74.1, 82], [76.1, 81], [77.5, 80.3], [64.8, 55.7], [60.7, 48.1], [28.8, 37.9], [28.1, 39.9], [27.5, 42], [26.9, 43.8], [24.3, 42.9], [21.6, 42.1], [23.4, 36.2], [14.4, 33.4], [-10.2, 39.2], [-35.8, 31.7], [-39.3, 30.5], [-40.1, 30.3], [-44.5, 28.8], [-47, 28], [-53.9, 25.9], [-55.4, 30.5], [-55.8, 31.7], [-56.7, 34.3], [-58.9, 40.7], [-59.7, 40.5], [-64.1, 52.4], [-69.5, 59.3], [-71.1, 61.4], [-81.4, 53.8], [-88.6, 48.2], [-87, 43.4], [-88.4, 42.7], [-104.6, 52], [-142.4, 71.5], [-154, 49.2], [-155, 47.1], [-155.4, 46.5], [-156.7, 43.8], [-158.7, 40], [-135.9, 28.2], [-133.7, 27.1], [-131.6, 26], [-121.8, 20.9], [-118.2, 19.1], [-116, 12.5], [-115.4, 12.6], [-114.1, 8.4], [-113.4, 6.2], [-112.7, 3.9], [-108.2, -10.6], [-107.5, -12.9], [-106.8, -15.2], [-104.9, -21.8], [-103.7, -25.6], [-102.5, -29.7], [-100.4, -36.3], [-99.7, -38.5], [-99, -40.8], [-94.4, -55.4], [-93.7, -57.7], [-93, -59.9], [-91.6, -64.2], [-92.1, -64.3], [-90.2, -70.5], [-92.3, -74.5], [-97.6, -84.4], [-98.7, -86.5], [-99.8, -88.6], [-102.3, -93.1], [-112, -110.8], [-107.5, -113.1], [-131.4, -158.4], [-103.5, -172.4], [-77.9, -122.3], [-52.6, -74.2]]
/** conn */
export const T2_CONN: XY[] = [[-24.7, -37.7], [-24.7, -39.9], [-24.3, -62.1], [-27.3, -63], [-27, -63.9], [-26.5, -65.6], [-24.3, -64.9], [-24, -79.7], [-37.9, -88.5], [-47.1, -94.3], [-49.9, -96.1], [-55.9, -92.9], [-61, -103.2], [-64, -105], [-74.4, -125], [-77.9, -122.3], [-103.5, -172.4], [-90.2, -179], [-91.6, -167.5], [-64.8, -117.8], [-59.9, -108.5], [-55.3, -105.6], [-49.7, -108.5], [-44.6, -98.7], [-42.3, -97.3], [-18.7, -82.6], [-19.8, -38.3], [-19.9, -36.1]]
/** p745 */
export const T2_P745: XY[] = [[-77.7, 13.9], [-75.5, 7.1], [-70.8, -8.2], [-72.7, -8.8], [-68.4, -23], [-65.9, -22.2], [-61.1, -38], [-59.3, -43.7], [-54, -42], [-40.8, -38], [-59.5, 19.7], [-68.1, 17], [-72.7, 15.5]]
/** p746 */
export const T2_P746: XY[] = [[-54, -42], [-48.1, -61.9], [-46.3, -68.1], [-32.9, -64], [-40.8, -38]]
/** p747 */
export const T2_P747: XY[] = [[-59.5, 19.7], [-63.9, 34], [-67.4, 45.5], [-80.6, 41.6], [-78.7, 35.3], [-74.5, 21.3], [-74.2, 20.5], [-74, 19.8], [-73.8, 19.1], [-73.6, 18.4], [-72.7, 15.5], [-68.1, 17]]
/** p748 */
export const T2_P748: XY[] = [[-75.5, 7.1], [-110, 10.7], [-112.9, 8.1], [-92.1, -59.9], [-88.3, -60.3], [-61.1, -38], [-65.9, -22.2], [-68.4, -23], [-72.7, -8.8], [-70.8, -8.2]]
/** tower */
export const T2_TOWER: XY[] = [[-94.7, -131.5], [-97.1, -129.6], [-100.1, -128.4], [-104, -128.4], [-107.2, -129.6], [-110.2, -132.4], [-111.7, -135.7], [-111.8, -139.6], [-110.7, -142.7], [-108.6, -145.3], [-106, -146.9], [-102.8, -147.7], [-99.6, -147.5], [-96.4, -146], [-93.7, -143.2], [-92.2, -138.9], [-92.7, -134.9]]
/** office */
export const T2_OFFICE: XY[] = [[-186.1, 95.4], [-197.5, 72.9], [-198, 72.1], [-198.3, 71.5], [-198.8, 70.5], [-199.8, 68.7], [-203.4, 61.1], [-164, 40.6], [-161.1, 46.1], [-159.1, 45.1], [-156.7, 43.8], [-155.4, 46.5], [-155, 47.1], [-154, 49.2], [-158.1, 51.4], [-146.5, 73.6], [-142.9, 80.4], [-142.3, 81.6], [-179.7, 101.2], [-180.4, 99.9], [-183, 101.3]]
/** br604 */
export const T2_BR604: XY[] = [[-146.5, 73.6], [-142.4, 71.5], [-104.6, 52], [-88.6, 48.2], [-81.4, 53.8], [-85.3, 55.7], [-117.9, 67.1], [-131, 74.1], [-142.9, 80.4]]
/** br776 */
export const T2_BR776: XY[] = [[-159.1, -47.4], [-102.5, -29.7], [-104.9, -21.8], [-161.7, -39.2]]
/** br603 */
export const T2_BR603: XY[] = [[-36.5, 34], [-55.9, 41.6], [-58.9, 40.7], [-56.7, 34.3], [-55.8, 31.7], [-55.4, 30.5], [-52.7, 31.3], [-53.3, 28.8], [-49.6, 27.7], [-49, 29.7], [-47.3, 29.1], [-47, 28], [-44.5, 28.8], [-40.1, 30.3], [-39.3, 30.5], [-35.8, 31.7]]
export const T2_JB: XY[][] = [[[144.5, -37.6], [143.7, -39.3], [157.9, -74.4]], [[114.4, -22], [113.4, -23.7], [119.1, -58.5]], [[88.1, -8.3], [83.8, -23.2]], [[17, -19.5], [18.5, -23.1], [9.8, -29.2], [1.3, -32.7], [-1.3, -48.2]], [[149, -34.8], [167.5, -45.6]], [[161.6, -11], [163.6, -11.7], [193.6, -10.4]], [[154.9, 29.6], [160.4, 32.8], [187.7, 33.3]], [[143.4, 45.4], [145.6, 46.5], [170.7, 69.5]], [[125.4, 110.8], [133.4, 136.2]], [[104.5, 122.1], [106.7, 126.7], [100.2, 152.3]], [[86.7, 111.1], [74.1, 127.1]], [[73.6, 85.2], [52.9, 94.8]], [[140.4, 83.8], [142.5, 83.7], [156.9, 111.6]], [[24.3, 42.9], [23.8, 44.5], [-1.5, 61.5], [-4.5, 59.3]]]

const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** The south end of the outline (y < -60) is the control tower's base: left to that model. */
const CUT = rect(-400, -60, 400, 400)

export function build(detail: boolean) {
  const P = newParts()
  const O = clipConvex(T2_T2, CUT)
  const FRONT = T2_T2.slice(129, 148), front = along(FRONT)
  // the D pier and hub, east of the headhouse, roofed dark grey (aerials)
  const D = rect(-44, -60, 400, 400)
  level(P, { pieces: O, z0: 0, z1: 6, glaze: null, fascia: 0 }, detail)
  level(P, { pieces: O.flatMap((o) => clipConvex(o, D)), z0: 6, z1: 11, roof: 'solar' }, detail)
  level(P, { pieces: subtract(O, [D]), z0: 6, z1: 11, skip: front }, detail)
  // the north-west landside wing (lidar 13-16)
  level(P, { pieces: O.flatMap((o) => clipConvex(o, rect(-170, 16, -104, 80))), z0: 11, z1: 14.5, glaze: null }, detail)
  // the headhouse (lidar 20-22): glass on the departures road below a band of white panel
  const HH = [rect(-125, -60, -42, 12), rect(-78, 12, -46, 45)]
  level(P, { pieces: O.flatMap((o) => HH.flatMap((h) => clipConvex(o, h))), z0: 11, z1: 21, skip: front, glaze: [11.8, 19.6] }, detail)
  // the road front (Grendelkhan's photo): a tall dark glass band at the curb
  // under the canopy, a white horizontal-panel band above it to the roof
  glassWall(P, FRONT, 0.8, 12.8, detail, 7.5)
  canopy(P, FRONT, 5, 5.6, detail, 0.6, false)
  for (let i = 0; i < FRONT.length - 1; i++) {
    bandRow(P.trim, FRONT[i], FRONT[i + 1], 13.6, 20.6, 0.14)
    if (detail) for (const z of [15.4, 17.2, 19.0]) bandRow(P.wall, FRONT[i], FRONT[i + 1], z, z + 0.12, 0.2)
  }
  plant(P, rect(-64, -44, -52, -32), 21, 24)
  plant(P, rect(-98, -20, -86, -6), 21, 23)
  // the pier's raised middle (lidar 16-18) and the hub's pale skylit roof (14-19)
  level(P, { pieces: O.flatMap((o) => clipConvex(o, rect(-34, -6, 26, 36))), z0: 11, z1: 17, roof: 'solar' }, detail)
  level(P, { pieces: O.flatMap((o) => clipConvex(o, [[56, 14], [122, 6], [124, 52], [76, 56]])), z0: 11, z1: 17.5, roof: 'trim' }, detail)
  // the hub's two round gate rotundas (lidar 16; circles in NAIP and the lidar)
  const seg = detail ? 32 : 16
  for (const [cx, cy] of [[96, 82], [128, -2]]) {
    lathe(P.wall, cx, cy, [[11, 11], [11, 12]], seg)
    lathe(P.win, cx, cy, [[11.06, 12], [11.06, 15.4]], seg)
    lathe(P.wall, cx, cy, [[11, 15.4], [11, 16.5]], seg)
    lathe(P.trim, cx, cy, [[11.15, 15.9], [11.15, 16.6], [0.01, 16.6]], seg)
  }
  // the outline's south end: the tower's base block (lidar 13-16), drawn
  // plain round the tower's own footprint, which is left open for
  // sf-sfo-control-tower (OSM way/462265110, way/554547693)
  const TOWER: XY[] = Array.from({ length: 12 }, (_, i) => [-96 + 13 * Math.cos((i * Math.PI) / 6), -140 + 13 * Math.sin((i * Math.PI) / 6)] as XY)
  const TIP = subtract(clipConvex(T2_T2, rect(-400, -400, 400, -60)), [TOWER])
  level(P, { pieces: TIP, z0: 0, z1: 6, glaze: null, fascia: 0 }, detail)
  level(P, { pieces: TIP, z0: 6, z1: 14.5, glaze: [8.6, 12.4], bay: 18 }, detail)
  jetBridges(P.trim, orient(T2_JB, O), 4.6, detail)
  return materials(P, { solar: finish('sfo-t2-roof-dark', 0x777d82), front: windowVariant(3, 0x4f6475) })
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 24 }
  await writeModel('sf-sfo-terminal-2.glb', 'Terminal 2', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('sf-sfo-terminal-2.detail.glb', 'Terminal 2', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
