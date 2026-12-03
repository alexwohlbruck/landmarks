/**
 * San Francisco International Airport (SFO): Terminal 3 with Boarding
 * Areas E and F — the curved 1981 headhouse on the loop road, F reaching
 * north-east and E's long pier north-west from its octagonal hub (E
 * renovated 2014) — procedural, CC0-1.0, no textures.
 *
 *   bun generators/sf-sfo-terminal-3.ts
 *
 * Writes models/sf-sfo-terminal-3.glb (low) and .detail.glb (mullions,
 * transoms, jet-bridge legs with rotundas and cabs). Built with the SFO kit
 * in sf-sfo-terminal-1.ts.
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor -122.38691,
 * 37.61904 (the outline's area centroid).
 *
 * y = 0 is the ground (flat within a metre; terrain check ok).
 *
 * Identity (photos, aerials): the arc of the headhouse along the loop road,
 * its roof striped with curved rows of solar panels and a raised hall roof
 * near the east end; F's pier with its dark roof; the long stem north to
 * E's octagonal hub with a round lantern, E's long north-west pier and its
 * short north-east arm; glazed gate rooms and jet bridges on every pier.
 *
 * Evidence
 * - OSM: way/23654700 (Terminal 3, height 20: one outline for the
 *   headhouse, F, the stem, the hub and both arms of E); 31
 *   aeroway=jet_bridge ways (drawn, not replaced). way/1339740182 and
 *   way/1339740188 (layer 1, no height) lie outside it and show nothing
 *   in the lidar; not drawn.
 * - Lidar: USGS 3DEP CA_CaliforniaGaps_3_B23 (2023 work unit), 1 m grid:
 *   the arc 15-16 m with a 22.5 m raised hall roof and plant to 22; F and
 *   E 11 at the edges, 15 along the middle; the stem 10 on its west half,
 *   16-19 on its east; the hub 16; E's north-east arm 11.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   San_Francisco_International_Airport_aerial_view,_Sept._2026_-_01.jpg,
 *     SounderBruce, CC BY-SA 4.0 (from the north, high: F's dark roof,
 *     the arc's solar rows, the hub's round lantern);
 *   Aerial_view_of_San_Francisco_International_Airport_dllu.jpg, Daniel
 *     L. Lu, CC BY-SA 4.0 (2018, from the west: the arc and its blue-grey
 *     panels, E and F);
 *   Terminal_3_AirTrain_station_from_Terminal_1,_August_2018.JPG,
 *     Pi.1415926535, CC BY-SA 3.0 (the landside across the loop).
 *   USGS NAIP for the plan, the panels and the hub's lantern.
 *
 * Estimated: the road front: curb glass to 6 m, canopy at 6.4 m, a finned
 *   glass wall 7.6-15.2 m; the stem's skylight lanterns and plant boxes,
 *   placed from the aerials and the lidar's 16-19 m bumps
 *   (from the headhouse height; no close licensed photo of T3's front);
 *   the hub lantern's radius (12 m, NAIP) and height (lidar 19-21 m peak
 *   read as a low drum with a shallow cap); airside glazing bands;
 *   jet-bridge floor 4.6 m.
 * Left out: the AirTrain, the elevated roads, the T3-International
 *   airside connector (way/550704742).
 * Doubts: few licensed close photos of T3's walls; facades are generic
 *   glazed bands from aerials.
 */
import { lathe } from './clt-terminal'
import { finish } from './palette'
import { newParts, materials, level, clipConvex, subtract, canopy, along, plant, glassWall, curbGlass, strip, solarPath, frame, jetBridges, orient, writeModel, type XY } from './sf-sfo-terminal-1'

export const ANCHOR = { lng: -122.38691, lat: 37.61904 }
export const BEARING = 0

/** T3 */
export const T3_T3: XY[] = [[-97.6, -188.8], [-104.7, -202.2], [-115.6, -223.3], [-115.3, -224.3], [-114.7, -226.2], [-114.1, -228], [-113.5, -229.9], [-112.9, -231.8], [-112.5, -233.2], [-104.6, -237], [-105.7, -239.3], [-104.5, -239.9], [-102.9, -238.8], [-92.3, -217.4], [-91.8, -216.3], [-86.8, -218.9], [-82.9, -211.7], [-87.8, -209], [-88.2, -208.9], [-87.1, -206.8], [-82.3, -197.1], [-81.2, -197.7], [-80.2, -198.2], [-73.6, -185.9], [-65.7, -175.8], [-57.1, -165], [-48.4, -155.1], [-39.5, -147], [-37.7, -145.5], [-26.8, -137.2], [-17.3, -131.5], [-14.8, -132], [-2.3, -123.6], [7, -120.1], [11.6, -118.4], [19.4, -116.4], [25.3, -114.9], [39.4, -112.4], [42.3, -112.3], [44.4, -112.2], [54.2, -111.8], [59.7, -111.9], [68.9, -112.2], [75.2, -113.3], [87.6, -115.5], [97.1, -118.2], [110, -121.8], [113.5, -123.7], [117.3, -125.8], [127.5, -131], [140.5, -137.6], [143, -139], [147.8, -141.5], [166.7, -151.9], [169.6, -146.7], [173.1, -139.2], [174.2, -137.3], [174.6, -136.4], [175, -135.7], [175.5, -135], [186.9, -112.5], [190, -106.6], [190.6, -105.3], [191.5, -103.4], [188.4, -101.5], [190.2, -98.2], [190.7, -97.2], [207.8, -63.6], [214.1, -63.8], [215.4, -61.3], [216.5, -59.1], [211.5, -56.4], [214.6, -50.3], [220.3, -39.4], [222, -36], [231.3, -36.2], [234.4, -37.8], [242, -22.8], [238.8, -21.1], [239.5, -19.8], [253.2, 6.5], [258.9, 6.5], [259.5, 7.7], [260.3, 9.1], [261.4, 11.4], [256.9, 13.8], [270, 39], [266.8, 39.4], [262.9, 39.7], [263.2, 40.5], [265.1, 44.7], [237.8, 58.9], [235.5, 54.8], [235.1, 54.1], [232.3, 57.6], [231.3, 58.8], [224.8, 46.5], [222.9, 47.4], [223.1, 47.7], [223.8, 49], [221.5, 50.2], [220.9, 48.9], [220.7, 48.6], [218.7, 49.6], [217.4, 47.1], [216.2, 44.8], [220.2, 39.4], [210.5, 20.9], [210, 19.9], [186.9, -23.4], [184.6, -27.5], [179.3, -24.8], [178.1, -27.1], [177.1, -29.1], [176.5, -30.3], [180.3, -35.4], [180.1, -35.9], [172.3, -50.6], [175.5, -55.1], [177, -57.2], [176.3, -58.5], [174.3, -62.2], [174, -62.9], [170.5, -69.2], [156, -61.9], [143.8, -55.8], [142, -54.9], [132.7, -51.1], [130.2, -50.1], [128.8, -49.5], [109.2, -43.2], [92.8, -40], [79.9, -38.4], [77.1, -38], [57.6, -36.7], [44.9, -37], [34.9, -37.5], [26.8, -38.6], [16, -40.2], [12.1, -41], [-0.7, -43.8], [-12.9, -5.8], [0.5, 19.3], [5, 27.9], [-6.3, 68], [-9.9, 78.9], [-14.8, 92.1], [-17.8, 101.8], [-17.9, 102.3], [-23, 118.9], [-25.1, 125.4], [-26.4, 126.2], [-18, 142.5], [-15.5, 146.9], [-3.8, 140.8], [-2.8, 142.7], [-14.5, 148.9], [-3.9, 168.3], [4.4, 183.4], [11.3, 196.7], [12.6, 199.4], [11.8, 202.1], [14.9, 203.1], [13.7, 206.7], [10.6, 205.6], [1.3, 210.3], [-4.5, 208.7], [-10.1, 198.5], [-15, 188.8], [-16.3, 186.2], [-21.6, 188.8], [-23.3, 188.4], [-28.3, 178.8], [-41.3, 154], [-44, 148.9], [-46.8, 143.5], [-49.6, 138.3], [-51.6, 139.3], [-57.8, 137.4], [-71.7, 133.1], [-75.5, 131.9], [-80.8, 134.8], [-109.2, 149.9], [-117.8, 154.5], [-141.8, 167.4], [-146.1, 169.5], [-148.8, 170.9], [-152.7, 173], [-154.4, 173.9], [-159.7, 176.6], [-165.3, 179.5], [-190.7, 192.9], [-199.2, 197.3], [-201.4, 198.4], [-228.9, 212.8], [-237.1, 217.1], [-261.1, 229.6], [-259.6, 232.5], [-253.2, 244.8], [-254.2, 245.3], [-256.4, 246.4], [-257.2, 245], [-262.8, 234.1], [-263.6, 232.6], [-264.3, 231.2], [-264.8, 231.5], [-273.4, 236], [-281.1, 240], [-288, 237.9], [-292.7, 236.4], [-297.7, 226.9], [-302.6, 217.5], [-300.4, 210.3], [-299, 205.9], [-273.4, 192.4], [-269.7, 190.4], [-219.5, 164.1], [-215.4, 161.9], [-206.2, 157], [-199.5, 153.5], [-192.3, 149.8], [-189.9, 148.5], [-185.7, 146.3], [-181, 143.9], [-176, 141.2], [-170.6, 138.4], [-148.8, 126.9], [-137.2, 120.8], [-120.5, 112], [-103, 102.8], [-102, 102.3], [-100, 101.3], [-96.5, 99.4], [-93.8, 98], [-90.8, 87.8], [-87, 74.5], [-59.3, 60.1], [-54.2, 61.6], [-52, 54.7], [-39.1, 13.6], [-18.6, -52.2], [-23.8, -54.5], [-22.6, -57.5], [-17.4, -70.4], [-25.7, -74.3], [-34.2, -78.2], [-49.8, -86.5], [-64.5, -96.3], [-79.8, -108.7], [-93, -122.3], [-106, -137.8], [-116.5, -153.8], [-126.4, -172], [-118, -176.4], [-118.6, -177.7], [-117.6, -178.1]]
/** b182 */
export const T3_B182: XY[] = [[-6.3, 68], [11.3, 58.2], [18.7, 35.2], [14.5, 27], [34.9, -37.5], [44.9, -37], [24.4, 26.4], [27.2, 34.9], [18, 64.3], [-9.9, 78.9]]
/** b188 */
export const T3_B188: XY[] = [[-182.7, -177.5], [-179.7, -177.6], [-183.8, -165.3], [-166, -72.3], [-125.7, 4.5], [-110.6, 22.4], [-86, 69.2], [-94, 95.3], [-97.5, 97.2], [-96.5, 99.4], [-100, 101.3], [-102, 102.3], [-105.3, 95.5], [-103.4, 94.5], [-98.3, 91.7], [-91.4, 69.6], [-114.7, 25.8], [-130, 7.2], [-170.8, -70.2], [-189, -165.6], [-185.2, -177.5]]
export const T3_JB: XY[][] = [[[266.8, 39.4], [267, 40.8], [285.8, 43]], [[253.1, 45.7], [254.4, 71.1]], [[232.3, 57.6], [233.8, 58.5], [231.4, 61.9], [218.8, 86], [215.9, 92.4]], [[217.4, 47.1], [198.6, 67.4]], [[210, 19.9], [185.9, 28.8]], [[178.1, -27.1], [176.8, -26.5], [165.1, -31.7]], [[128.8, -49.5], [129, -47.8], [103.1, -26]], [[79.9, -38.4], [79.8, -36.2], [60.9, -0.3]], [[-18, 142.5], [-16.1, 141.5], [-4.2, 136.1], [8.9, 130.2]], [[-3.9, 168.3], [-2.2, 167.8], [26.7, 164.4]], [[4.4, 183.4], [6, 182.7], [36.5, 184.4]], [[-15, 188.8], [-16.3, 189.3], [-11.7, 211.5]], [[-80.8, 134.8], [-73.7, 148.5], [-77.1, 150.2], [-74.4, 175.9]], [[11.3, 196.7], [24.4, 191.7]], [[-17.9, 102.3], [-13, 99.4], [-9, 107.5]], [[260.3, 9.1], [261.6, 8.6], [278.2, 16.3]], [[239.5, -19.8], [258.8, -21.2], [261.1, -18]], [[215.4, -61.3], [236.8, -65.4], [239.3, -62.1]], [[190.7, -97.2], [210.4, -107.4], [224.8, -89.8], [222.9, -87.4]], [[-141.8, 167.4], [-134.4, 180.7], [-124.4, 198.8], [-135.4, 216.3]], [[-201.4, 198.4], [-194.4, 211.6], [-192.8, 214.6], [-204.2, 227.7]], [[-254.2, 245.3], [-253.5, 246.7], [-264.4, 259.4]], [[-257.2, 245], [-273.8, 252.9]], [[-288, 237.9], [-294.3, 258.3], [-304.5, 255.5]], [[-297.7, 226.9], [-316.9, 236.8], [-320.5, 229.7]], [[-300.4, 210.3], [-310.7, 207.2], [-321.1, 204], [-318.1, 194.4]], [[-269.7, 190.4], [-279.7, 170.9], [-269.7, 166.1]], [[-219.5, 164.1], [-229.6, 144.6], [-219.4, 139.4]], [[-170.6, 138.4], [-180.7, 118.7], [-170.8, 114.1]], [[-120.5, 112], [-130.4, 92.8], [-119.6, 87.1]], [[-273.4, 192.4], [-277.1, 185.5]]]

const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** Boarding Area E's long north-west arm: its south wall, tip to hub. */
const E = frame([-269.7, 190.4], [-93.8, 98])
/** Boarding Area F: its east wall, root to tip. */
const F = frame([207.8, -63.6], [270, 39])

export function build(detail: boolean) {
  const P = newParts()
  const O = T3_T3
  // the glass front on the departures road: the landside face of the arc
  const FRONT = O.slice(23, 54), front = along(FRONT)
  level(P, { pieces: [O], z0: 0, z1: 6, glaze: null, fascia: 0 }, detail)
  // F's roofs are dark charcoal in the aerials, the rest pale membrane
  const FALL = F.quad(25, 140, -10, 50)
  level(P, { pieces: subtract([O], [FALL]), z0: 6, z1: 11, skip: front }, detail)
  level(P, { pieces: clipConvex(O, FALL), z0: 6, z1: 11, roof: 'solar' }, detail)
  // the arc's main roof (lidar 15-16), F's and E's raised middles (15), the
  // stem's east half (16-19) and E's octagonal hub (16)
  const Fq = F.quad(25, 140, -5, 45)
  level(P, { pieces: subtract(clipConvex(O, rect(-150, -260, 300, -40)), [Fq]), z0: 11, z1: 16, skip: front }, detail)
  level(P, { pieces: clipConvex(O, F.quad(-30, 125, 6, 33)), z0: 11, z1: 15, roof: 'solar' }, detail)
  level(P, { pieces: clipConvex(O, E.quad(-40, 175, 6, 33)), z0: 11, z1: 15, roof: 'wall' }, detail)
  level(P, { pieces: clipConvex(O, [[-24, -40], [-1, -40], [6, 27], [-8, 62], [-28, 62]]), z0: 11, z1: 16.5 }, detail)
  level(P, { pieces: clipConvex(O, [[-108, 100], [-90, 64], [-6, 64], [-18, 140], [-80, 142]]), z0: 11, z1: 16 }, detail)
  // the arc's road front: glazed curb level, the canopy, then a tall glass
  // wall in broad finned panels to the roof (the aerials' dark glazed face)
  curbGlass(P, FRONT, 0.6, 6.0, detail)
  canopy(P, FRONT, 5.5, 6.4, detail, 0.8, false)
  glassWall(P, FRONT, 7.6, 15.2, detail, 9)
  // the arc's raised hall roof (lidar 22.5) and plant rooms
  level(P, { pieces: [[[75, -96], [138, -100], [140, -74], [75, -68]]], z0: 16, z1: 22.5 }, detail)
  plant(P, rect(-84, -150, -72, -128), 16, 22)
  plant(P, rect(-18, 44, -8, 60), 16.5, 19.5)
  // the stem's roof: a line of skylight lanterns and plant boxes down its
  // raised east half (lidar 16-19, aerials), the west half darker
  for (let k = 0; k < 5; k++) {
    const y = -30 + k * 15, x = -13 + (y + 40) * 0.08
    plant(P, strip([x, y - 4], [x, y + 4], 9), 16.5, 18.6, k % 2 ? 'roof' : 'trim')
  }
  // plant rooms along E's and F's roofs
  for (const s0 of [20, 70, 120]) plant(P, E.quad(s0, s0 + 12, 12, 26), 15, 17.6)
  for (const s0 of [10, 60]) plant(P, F.quad(s0, s0 + 10, 12, 26), 15, 17.4)
  // solar arrays: rows along the arc and down F (aerials)
  for (const d of [13, 27, 48, 62]) solarPath(P, FRONT, d, 12.5, 16, O, { len: 30, gap: 1.6, margin: 2 })
  // E's hub: the round lantern at its centre (NAIP, aerials)
  lathe(P.wall, -51, 103, [[12, 16], [12, 17]], detail ? 32 : 16)
  lathe(P.win, -51, 103, [[12.06, 17], [12.06, 19]], detail ? 32 : 16)
  lathe(P.trim, -51, 103, [[12.2, 19], [12.2, 19.6], [7, 20.6], [0.01, 21.2]], detail ? 32 : 16)
  jetBridges(P.trim, orient(T3_JB, [O]), 4.6, detail)
  return materials(P, { solar: finish('sfo-t3-roof-dark', 0x5d646b) })
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 23 }
  await writeModel('sf-sfo-terminal-3.glb', 'Terminal 3', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('sf-sfo-terminal-3.detail.glb', 'Terminal 3', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
