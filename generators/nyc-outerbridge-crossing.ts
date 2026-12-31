/**
 * Outerbridge Crossing (1928; J. A. L. Waddell, engineer) over the Arthur Kill,
 * between Perth Amboy, New Jersey, and Staten Island — procedural, CC0-1.0, no
 * textures.
 * bun generators/nyc-outerbridge-crossing.ts
 *
 * The whole bridge as one placement, over the whole 2.7 km of its OSM outline:
 * the steel cantilever through truss on its six arched piers, the plate-girder
 * viaducts on arched concrete piers to the abutments on both sides, and the
 * walled approaches beyond them.
 *
 * What makes it the Outerbridge Crossing: a long, low Warren truss that peaks
 * twice in soft curves over the main piers, pale steel over tall tan piers,
 * each a pair of stepped shafts under a round arch.
 *
 * Frame: x across the bridge (+x south), y along it toward Staten Island, z up,
 * metres as the map scales a model; origin in the middle of the main span.
 * Placed at bearing 85.856, the line of the trusses in the lidar.
 *
 * Height. z is NAVD88 + 1.4: z = 0 is the Kill as the map lays it, where the
 * river piers stand. All other feet run down to the map's terrain (Mapterhorn,
 * sampled every 8 m along the viaducts).
 *
 * Measured (USGS 3DEP lidar: NJ_SdL5_2014 and NY_NewYorkCity, one flight in
 * March and April 2014; NOAA Digital Coast 9306, 2017 NYC Topobathy, May and
 * July 2017, on the Staten Island side): the roadway every 23 m on the trusses
 * and 30 m on the viaducts, within 0.01 m of a smooth line; all 55 joints of
 * the top chord, the two halves alike within 0.4 m and drawn as their mean;
 * towers 228.0 m apart; truss planes 14.4 m apart; walkways to 9.9 m either
 * side; viaduct deck 17.6 m wide; every tier of the river piers, their plinths
 * and tops; the viaduct piers near the water, 31.4 to 31.6 m apart; the
 * Staten Island abutment, where returns from the ground under the deck stop.
 *
 * Orthophotos: New Jersey 2020 (NJOGIS, img.nj.gov, no access constraints), in
 * which the pier feet show beside the leaning deck: 31.6 m apart to the
 * railway, 19.64 m apart from there toward the abutment; New York State 2020 to
 * 2024 (orthos.its.ny.gov): deck joints every fourth pier on Staten Island;
 * USGS NAIP. Twenty piers from the railway at Market Street west, where few
 * feet show, are estimated: a joint in the deck every fourth to sixth pier,
 * none in the way of the tracks, State Street or West Side Avenue.
 *
 * Published: spans 300, 375, 750, 375 and 300 ft; 62 ft wide at the truss and
 * 50 ft on the viaducts; 143 ft of clearance (Port Authority; nycroads.com);
 * rivet-connected Warren through truss (historicbridges.org); 74 deck girder
 * spans in all, as here; New Jersey viaduct 4,578 ft, which sets its abutment;
 * opened 29 June 1928 (Wikipedia).
 * https://www.panynj.gov/bridges-tunnels/en/Outerbridge-crossing/facts-info.html
 * https://en.wikipedia.org/wiki/Outerbridge_Crossing
 *
 * OSM: outline way/393391585, the piers way/1016687789 to 1016687794, and the
 * roads, ramp and railway the piers stand clear of.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>):
 * - "Outerbridge Crossing.jpg", Jason Eppink, CC BY 2.0: the piers' tiers and
 *   arches, girders, colours, from the Staten Island shore;
 * - "Outerbridge Crossing 4.jpg", Jason Eppink, CC BY 2.0, and "Outerbridge
 *   Crossing between New Jersey and New York.jpg", Bogdan Migulski, CC BY 2.0;
 * - "Outerbridge Crossing td (2024-06-16) 014c.jpg" and "... 027.jpg",
 *   Tdorante10, CC BY-SA 4.0: the bracing between the trusses, barriers, rails;
 * - "Southwest view of Outerbridge Crossing.tif" and HAER NY,43-,3-1 to 3-8, Jet
 *   Lowe, public domain: the whole bridge from the air, 1991;
 * - "The Outerbridge Crossing, at night.jpg", Xx surfer1dude xx, public domain:
 *   white lamps along both top chords, amber street lamps on the viaducts.
 *
 * Under the bridge: three tracks and West Side Avenue pass between the piers,
 * and Boggs Street through the fill west of the abutment, in an opening whose
 * walls are placed from the orthophotos. Lidar can't tell fill from viaduct
 * between the abutment and that street: the deck is too low to see under.
 *
 * Estimated: members' widths, drawn as plain boxes or plates for the real
 * latticed ones; the bottom chord's depth (2.4 m under the roadway); the
 * bracing's strut heights; the girders' depth; the arches' springings inland;
 * lamp spacing on the trusses (every joint).
 * Left out: gantries, the timber fenders and mooring cells in the Kill (OSM
 * maps them apart), maintenance ladders, and the ramps outside the outline.
 */
import { cross, Part, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { band, bead, face, merged, piecewise, rod, stations, strip } from './bridge-kit'
import { add, box, countParts, loftSolid, mul, norm } from './nyc-manhattan-bridge'

const DATUM = 1.4 // the map's Kill, -1.4 m NAVD88, is z = 0
const H = (navd: number) => navd + DATUM

/** A point on a viaduct's middle line: metres along it (as y, carried on past the trusses), x, y, roadway height in NAVD88. */
type Station = [s: number, x: number, y: number, z: number]
const WEST: Station[] = [
  [-1808, -284.15, -1766.16, 26.27], [-1780.46, -271.35, -1743.56, 26.41], [-1752.93, -257.8, -1719.59, 26.56], [-1725.39, -244.71, -1695.45, 26.7], [-1697.85, -233.06, -1670.31, 26.85],
  [-1670.31, -221.71, -1645.26, 26.97], [-1642.78, -210.81, -1620.08, 27.09], [-1615.24, -201.06, -1593.97, 27.2], [-1587.7, -192.75, -1567.87, 27.35], [-1560.17, -185.85, -1541.35, 27.54],
  [-1532.63, -179.67, -1514.32, 27.68], [-1505.09, -173.76, -1487.43, 27.82], [-1477.56, -167.85, -1460.53, 27.95], [-1450.02, -161.94, -1433.64, 28.08], [-1422.48, -156.02, -1406.74, 28.21],
  [-1394.94, -150.11, -1379.85, 28.34], [-1367.41, -144.2, -1352.95, 28.51], [-1339.87, -138.29, -1326.06, 28.66], [-1312.33, -132.38, -1299.16, 28.8], [-1284.8, -126.47, -1272.27, 28.9],
  [-1257.26, -120.56, -1245.37, 29.09], [-1229.72, -114.64, -1218.48, 29.2], [-1202.19, -108.73, -1191.58, 29.32], [-1174.65, -102.82, -1164.69, 29.45], [-1147.11, -96.91, -1137.79, 29.61],
  [-1119.57, -91, -1110.9, 29.75], [-1092.04, -85.09, -1084, 29.87], [-1064.5, -79.18, -1057.11, 30.02], [-1036.96, -73.27, -1030.21, 30.15], [-1009.43, -67.35, -1003.32, 30.29],
  [-981.89, -61.44, -976.42, 30.43], [-954.35, -55.53, -949.53, 30.56], [-926.81, -49.62, -922.63, 30.69], [-899.28, -43.71, -895.74, 30.83], [-871.74, -37.8, -868.84, 30.95],
  [-844.2, -31.91, -841.94, 31.11], [-816.67, -26.08, -815.02, 31.24], [-789.13, -20.48, -788.23, 31.37], [-761.59, -15.92, -760.72, 31.53], [-734.06, -11.93, -733.6, 31.66],
  [-706.52, -8.41, -706.47, 31.78], [-678.98, -5.41, -678.89, 31.9], [-651.44, -3.11, -651.68, 32.03], [-623.91, -1.3, -623.77, 32.19], [-596.37, -0.51, -596.38, 32.43],
  [-568.83, -0.21, -568.84, 32.76], [-541.3, -0.1, -541.21, 33.16], [-513.76, -0.04, -513.76, 33.7], [-486.22, 0.01, -486.22, 34.29], [-458.69, 0.05, -458.69, 34.96],
  [-431.15, 0.09, -431.15, 35.74], [-403.61, 0.13, -403.61, 36.62], [-376.07, 0.17, -376.08, 37.63], [-348.54, 0.21, -348.54, 38.67], [-321, 0.24, -323.3, 39.73],
]
const WEST_GROUND = { s0: -1816, step: 8, z: [
  [26.3, 26.3, 26.2], [25.2, 26.2, 26], [23, 24, 23.9], [22.4, 22.7, 23.1], [21.9, 22.4, 22.8], [21.7, 22, 22.3], [21.2, 21.4, 21.7], [20.8, 20.9, 20.9], [20.6, 20.8, 20.8], [20.5, 20.6, 20.7],
  [20.1, 20.2, 20.4], [19.6, 19.8, 20], [19.4, 19.6, 19.6], [19, 19.1, 19.1], [18.6, 18.6, 18.6], [18.2, 18.2, 18.2], [17.9, 17.9, 18], [17.5, 17.6, 17.8], [17.1, 17.1, 17.3], [16.6, 16.7, 16.9],
  [16.2, 16.3, 16.4], [15.6, 15.8, 16], [15.3, 15.3, 15.3], [15.4, 15.4, 15.5], [15.3, 15.5, 15.9], [14.1, 14.1, 14.2], [14.2, 14.3, 14.2], [14, 14, 14.1], [13.5, 13.4, 13.3], [12.4, 12.3, 12],
  [10.9, 11.1, 11.2], [11.6, 12.1, 12.6], [12.4, 12.5, 12.5], [12.4, 12.3, 12.3], [12.1, 12.1, 12], [11.8, 11.7, 11.5], [11.6, 11.4, 11.2], [11.2, 11.1, 11], [10.7, 10.7, 10.9], [10.3, 10.4, 10.5],
  [10.1, 10.1, 10.1], [9.8, 9.8, 9.8], [8.9, 9.1, 9.3], [8.5, 8.5, 8.6], [8.2, 8.3, 8.3], [7.9, 8, 8.1], [7.8, 7.8, 7.9], [7.7, 7.7, 7.9], [6.9, 7.3, 7.6], [5.5, 6, 6.7],
  [5.7, 5.7, 5.6], [5.5, 5.5, 5.6], [5.9, 5.9, 5.8], [6.2, 6.2, 6.1], [6.2, 6.1, 6], [6.1, 6.2, 6], [6.1, 6.1, 5.9], [6.1, 6.2, 6], [6.1, 6.2, 6], [6, 6.1, 5.9],
  [6, 6, 5.9], [5.8, 5.8, 5.7], [5.7, 5.7, 5.6], [5.6, 5.5, 5.4], [5.5, 5.3, 5.1], [5.3, 5.2, 5], [5.1, 5.1, 5], [5, 5, 4.9], [5, 4.9, 4.8], [4.9, 4.9, 4.8],
  [4.8, 4.8, 4.7], [4.8, 4.7, 4.5], [4.8, 4.7, 4.5], [4.9, 4.7, 4.6], [4.9, 4.8, 4.7], [5, 5, 4.9], [5.2, 5.2, 5.1], [5.3, 5.3, 5.2], [5.5, 5.4, 5.3], [5.5, 5.5, 5.4],
  [5.8, 5.7, 5.5], [5.8, 5.7, 5.7], [5.9, 5.8, 5.8], [6.1, 6, 5.9], [6.1, 6.1, 6], [6.2, 6.1, 6], [6.4, 6.3, 6.1], [6.4, 6.4, 6.3], [6.6, 6.4, 6.4], [6.5, 6.5, 6.4],
  [7.4, 7.2, 7.1], [7.7, 7.8, 7.8], [7.7, 7.7, 7.6], [7.6, 7.7, 7.7], [7.8, 7.7, 7.7], [7.7, 7.7, 7.6], [7.5, 7.6, 7.8], [7.6, 7.7, 7.9], [7.5, 7.5, 7.5], [7.4, 7.5, 7.6],
  [7.4, 7.5, 7.6], [7.5, 7.6, 7.6], [7.5, 7.6, 7.7], [7.5, 7.6, 7.7], [7.3, 7.5, 7.6], [7.2, 7.2, 7.2], [7.5, 7.5, 7.4], [7.8, 7.8, 7.8], [7.3, 7.5, 7.7], [7.3, 7.3, 7.3],
  [7.2, 7.3, 7.4], [7.2, 7.2, 7.2], [7.1, 7.3, 7.3], [7, 7.1, 7.1], [7.1, 7.1, 7.2], [7.1, 7.1, 7.1], [7, 7.1, 7.1], [7.1, 7.2, 7.1], [7.2, 7.2, 7.1], [7, 7.1, 7.3],
  [7.1, 7.1, 7.1], [7, 7, 7.1], [6.9, 7, 7.1], [7, 7, 6.9], [7.1, 7.1, 7], [6.9, 6.8, 6.8], [7, 6.9, 6.8], [7, 6.8, 6.9], [7.1, 7, 6.8], [6.9, 6.8, 6.7],
  [6.9, 6.8, 6.8], [7, 6.9, 6.8], [6.4, 6.7, 7.1], [5.7, 5.8, 5.8], [5.6, 5.6, 5.6], [5.6, 5.6, 5.6], [5.5, 5.5, 5.4], [5.4, 5.5, 5.6], [5.4, 5.5, 5.6], [5.5, 5.6, 5.6],
  [5.5, 5.8, 5.7], [5.3, 5.4, 5.5], [5.1, 5.4, 5.4], [4.8, 5.1, 5.3], [4.6, 4.9, 5.1], [4.5, 4.8, 5], [4.3, 4.4, 4.4], [4.2, 4.3, 4.3], [4.1, 4.2, 4.2], [4, 4, 4.1],
  [3.8, 3.9, 4], [3.5, 3.8, 4.1], [3.4, 3.5, 3.8], [3.3, 3.5, 3.7], [3.1, 3.2, 3.3], [2.9, 3, 3.1], [2.8, 2.8, 2.9], [2.4, 2.4, 2.5], [2.4, 2.4, 2.5], [2, 2.1, 2.1],
  [1.9, 1.8, 1.9], [2, 1.8, 1.6], [1.9, 1.2, 0.8], [1.6, 1.1, 0.6], [1.7, 1.7, 1.4], [1.6, 1.7, 1.7], [1.8, 1.7, 1.6], [1.8, 1.7, 1.6], [1.9, 1.6, 1.5], [2, 1.9, 1.7],
  [1.9, 1.9, 2.1], [2, 2.1, 2.2], [2, 2, 2.1], [2, 2, 2], [2, 1.9, 1.8], [1.9, 1.8, 1.9], [2, 1.9, 1.8], [1.8, 2, 2], [1.7, 1.8, 2], [1.8, 1.9, 2],
  [1.6, 1.5, 1.6], [1.6, 1.6, 1.5], [1.6, 1.5, 1.5], [1.7, 1.7, 1.6], [1.6, 1.6, 1.6], [1.4, 1.4, 1.5], [1.3, 1.3, 1.4], [1.5, 1.6, 1.6],
] }
const EAST: Station[] = [
  [321, -0.05, 323.29, 39.72], [348.32, -0.06, 348.32, 38.65], [375.64, -0.08, 375.64, 37.55], [402.95, -0.09, 402.95, 36.45], [430.27, -0.1, 430.27, 35.38],
  [457.59, -0.12, 457.59, 34.34], [484.91, -0.13, 484.91, 33.27], [512.23, -0.14, 512.23, 32.18], [539.55, -0.16, 539.55, 31.06], [566.86, -0.17, 566.86, 29.98],
  [594.18, -0.18, 594.18, 28.89], [621.5, -0.2, 621.5, 27.8], [648.82, -0.21, 648.82, 26.68], [676.14, -0.22, 676.14, 25.58], [703.45, -0.24, 703.45, 24.48],
  [730.77, -0.25, 730.77, 23.39], [758.09, -0.26, 758.09, 22.32], [785.41, -0.28, 785.41, 21.23], [812.73, -0.29, 812.73, 20.13], [840.05, -0.3, 840.05, 19],
  [867.36, -0.35, 867.18, 17.88], [894.68, -0.6, 894.74, 16.78], [922, -0.86, 919.8, 15.79],
]
const EAST_GROUND = { s0: 320, step: 8, z: [
  [-1.4, -1.4, -1.4], [-1.4, -1.4, -1.4], [-1.3, -1.3, -1.4], [-0.7, -0.7, -1], [0.1, 0.3, -0.6], [1.1, 1.5, 0.2], [1.7, 1.7, 1.3], [1.6, 1.7, 1.6], [1.9, 1.8, 1.7], [2, 1.8, 1.7],
  [2.3, 1.9, 1.7], [2.5, 2.1, 1.8], [3, 2.9, 2.2], [3.6, 3.5, 2.8], [4.1, 4.2, 3.8], [4.6, 4.5, 4.3], [5.1, 5.1, 4.8], [5.6, 5.5, 5.2], [5.8, 6, 5.8], [6.5, 6.5, 6.3],
  [7.1, 7.1, 6.8], [7.4, 7.6, 7.5], [7.7, 7.9, 8], [8.3, 8.5, 8.4], [8.6, 8.9, 8.8], [8.9, 9.2, 8.9], [9.4, 9.5, 9.2], [9.7, 9.9, 9.7], [10.1, 10.2, 10.3], [10.4, 10.5, 10.5],
  [10.6, 10.6, 10.6], [10.7, 10.9, 11], [10.8, 11, 11.1], [10.8, 11, 11.1], [10.9, 10.9, 11], [10.9, 10.8, 10.7], [10.9, 10.7, 10.6], [10.7, 10.6, 10.4], [10.6, 10.5, 10.5], [10.2, 10.2, 10.3],
  [9.9, 10, 10.2], [9.7, 9.8, 9.8], [9.6, 9.8, 9.8], [9.4, 9.7, 9.8], [9.5, 9.7, 9.8], [9.6, 9.7, 9.8], [9.9, 9.9, 9.7], [9.9, 9.9, 9.7], [10, 10, 9.8], [10.1, 9.8, 9.6],
  [10.1, 9.9, 9.7], [10.1, 9.9, 9.7], [10, 9.9, 9.6], [9.9, 9.7, 9.5], [9.8, 9.7, 9.6], [9.8, 9.6, 9.5], [10, 9.9, 9.7], [10, 9.9, 9.8], [10.1, 9.9, 9.8], [10.1, 10, 9.8],
  [10.2, 10.1, 10], [10.4, 10.3, 10.2], [10.3, 10.2, 10.1], [10.4, 10.3, 10.1], [10.3, 10.3, 10.1], [10.4, 10.3, 10.2], [10.4, 10.4, 10.3], [10.4, 10.4, 10.4], [10.4, 10.4, 10.4], [10.4, 10.4, 10.3],
  [10.5, 10.5, 10.5], [10.5, 10.5, 10.4], [10.5, 10.5, 10.4], [11, 11.8, 11.7], [13.1, 16.2, 15.3], [13.4, 15.9, 13.9], [13.3, 15.7, 15.1],
] }
const DECK: [number, number][] = [[-319.2, 39.8], [-296.4, 40.71], [-273.6, 41.61], [-250.8, 42.52], [-228, 43.33], [-205.2, 43.92], [-182.4, 44.37], [-159.6, 44.82], [-136.8, 45.27], [-114, 45.71], [-91.2, 46.13], [-68.4, 46.46], [-45.6, 46.59], [-22.8, 46.56], [0, 46.51], [22.8, 46.48], [45.6, 46.44], [68.4, 46.32], [91.2, 46.03], [114, 45.61], [136.8, 45.17], [159.6, 44.75], [182.4, 44.32], [205.2, 43.87], [228, 43.3], [250.8, 42.49], [273.6, 41.57], [296.4, 40.66], [319.2, 39.79]]

// ---- The viaducts' line -----------------------------------------------------------

type At = [o: number, dz: number]
/** A point `o` metres right of the middle line at s, `dz` over the roadway. */
function at(R: Station[], s: number, [o, dz]: At): V3 {
  let i = 1
  while (i < R.length - 1 && R[i][0] < s) i++
  const t = (s - R[i - 1][0]) / (R[i][0] - R[i - 1][0])
  const dir = (k: number): V3 => { const [a, b] = [R[Math.max(0, k - 1)], R[Math.min(R.length - 1, k + 1)]]; return norm([b[1] - a[1], b[2] - a[2], 0]) }
  const d0 = dir(i - 1), d1 = dir(i), d = norm([d0[0] + (d1[0] - d0[0]) * t, d0[1] + (d1[1] - d0[1]) * t, 0])
  const p = [1, 2, 3].map((k) => R[i - 1][k] + (R[i][k] - R[i - 1][k]) * t)
  return [p[0] + d[1] * o, p[1] - d[0] * o, H(p[2]) + dz]
}
const right = (R: Station[], s: number): V3 => { const a = at(R, s, [0, 0]), b = at(R, s, [1, 0]); return [b[0] - a[0], b[1] - a[1], 0] }
type Ground = { s0: number; step: number; z: number[][] }
function ground(G: Ground, s: number, o: number) {
  const f = Math.min(Math.max((s - G.s0) / G.step, 0), G.z.length - 1.001), i = Math.floor(f), t = f - i
  const row = (r: number[]) => (o < 0 ? r[1] + ((r[0] - r[1]) * -o) / 8 : r[1] + ((r[2] - r[1]) * o) / 8)
  return Math.max(0, H(row(G.z[i]) * (1 - t) + row(G.z[i + 1]) * t))
}
/** A face along a viaduct between two lines of its section, turned to `side` (+1 right, -1 left) and `up`. */
function sheet(p: Part, R: Station[], ss: number[], a: At, b: At, side: number, up: number) {
  for (let i = 1; i < ss.length; i++) {
    const n = right(R, (ss[i - 1] + ss[i]) / 2)
    face(p, at(R, ss[i - 1], a), at(R, ss[i - 1], b), at(R, ss[i], b), at(R, ss[i], a), [n[0] * side, n[1] * side, up])
  }
}

// ---- Joints of the truss -------------------------------------------------------------

const PANEL = 11.4 // 37.5 ft
/** The top chord's height over the joints from the middle of the main span out: 27 panels to the end posts, the same both ways. */
const TOP = [61.15, 61.05, 61.05, 61.1, 61.7, 62.6, 64.7, 66.8, 70.3, 73.9, 78.5, 73.75, 69.97, 66.23, 63.95, 61.6, 60.5, 59.4, 58.95, 58.4, 58.05, 57.45, 57.1, 56.65, 56.2, 55.6, 55.2, 54.75].map(H)
const N = TOP.length // the ends' own joint, on the end piers, is number 28
const TX = 7.2       // the truss planes
const END = 319.2
const road = piecewise(DECK.map(([y, z]) => [y, H(z)] as [number, number]))
const chord = (i: number) => road(i * PANEL) - 1.75 // the bottom chord's middle
const JOINTS = Array.from({ length: 2 * N - 1 }, (_, k) => k - N + 1)
const top = (i: number) => TOP[Math.abs(i)]
const topAt = piecewise(JOINTS.map((i) => [i * PANEL, top(i)] as [number, number]))

type Parts = Record<'steel' | 'dark' | 'pier' | 'concrete' | 'path' | 'rail' | 'lamp', Part>

/** A four-sided member from a to b, w across the bridge and t in the truss's plane, open at its ends. */
function bar(p: Part, a: V3, b: V3, w: number, t: number, side: V3 = [1, 0, 0]) {
  const d = norm(sub(b, a)), S = norm(sub(side, mul(d, side[0] * d[0] + side[1] * d[1] + side[2] * d[2]))), W = cross(S, d)
  const ring = (o: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => add(o, add(mul(W, (u * t) / 2), mul(S, (v * w) / 2))))
  loftSolid(p, [ring(a), ring(b)], [false, false])
}
const X1: V3 = [1, 0, 0], Y1: V3 = [0, 1, 0]
const order = (a: number, b: number): [number, number] => (a < b ? [a, b] : [b, a])

/** One truss: curved top chord, a post at every joint, and the Warren diagonals, heaviest at the piers. */
function truss(P: Parts, x: number, detail: boolean) {
  const ys = JOINTS.map((i) => i * PANEL), hw = detail ? 0.38 : 0.5
  band(P.steel, x - hw, x + hw, ys, topAt, (y) => topAt(y) - (detail ? 0.85 : 1.15), { out: true, in: true, top: true, bottom: detail })
  band(P.steel, x - hw, x + hw, detail ? stations(-END, END, 2 * PANEL) : stations(-END, END, 4 * PANEL), (y) => road(y) - 1.3, (y) => road(y) - 2.4, { out: true, in: detail, bottom: true, ends: true })
  const member = (a: V3, b: V3, t: number) => (detail ? bar(P.steel, a, b, 0.55, t) : strip(P.steel, a, b, t * 1.35, X1))
  for (const i of JOINTS) {
    const y = i * PANEL
    member([x, y, chord(i)], [x, y, top(i) - 0.4], Math.abs(i) === 10 ? 0.95 : 0.5)
    if (detail) box(P.steel, x - 0.46, x + 0.46, y - 0.8, y + 0.8, top(i) - 1.25, top(i) + 0.1, { r: 0 }) // the gusset
  }
  // Bottom joints are even, top ones odd; the end posts lean out to the end piers.
  for (let i = -N; i < N; i++) {
    const heavy = [9, 10, 19, 20, 27].includes(i < 0 ? -i - 1 : i)
    const [a, b] = i % 2 === 0 ? [i, i + 1] : [i + 1, i]
    member([x, a * PANEL, chord(a)], [x, b * PANEL, top(b) - 0.45], heavy ? 0.95 : 0.6)
  }
}

/** Between the trusses: struts at the joints, X-bracing in the plane of the top chords, sway frames down to 6.3 m over the road. */
function bracing(P: Parts, detail: boolean) {
  const w = TX - 0.3
  for (const i of JOINTS) {
    if (!detail && i % 2 === 0) continue
    const y = i * PANEL, zt = top(i) - 0.45, zs = road(y) + 6.3
    if (!detail) { strip(P.steel, [-w, y, zt], [w, y, zt], 0.9, Y1); if (zt - zs > 9) strip(P.steel, [-w, y, zs], [w, y, zs], 0.8, Y1); continue }
    bar(P.steel, [-w, y, zt], [w, y, zt], 0.45, 0.6, Y1)
    bar(P.steel, [-w, y, zs], [w, y, zs], 0.4, 0.5, Y1)
    // One X, or two over each other where the truss is tall.
    const tall = zt - zs > 14, zm = tall ? (zs + zt) / 2 : zt
    for (const [a, b] of tall ? [[zs, zm], [zm, zt]] : [[zs, zt]]) for (const s of [-1, 1]) strip(P.steel, [-s * w, y, a], [s * w, y, b], 0.4, Y1)
    if (tall) bar(P.steel, [-w, y, zm], [w, y, zm], 0.35, 0.45, Y1)
  }
  if (detail) for (let i = 1 - N; i < N - 1; i++) {
    const [ya, yb] = [i * PANEL, (i + 1) * PANEL], [za, zb] = [top(i) - 0.4, top(i + 1) - 0.4], up = norm([0, za - zb, PANEL])
    for (const s of [-1, 1]) strip(P.steel, [-s * w, ya, za], [s * w, yb, zb], 0.45, up)
  }
  // The portals, in the plane of the end posts.
  for (const e of [-1, 1]) {
    const y0 = e * END, z0 = chord(N), y1 = e * (N - 1) * PANEL, z1 = top(N - 1) - 0.45
    const q = (x: number, t: number): V3 => [x, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t], n = norm([0, e * (z1 - z0), Math.abs(y1 - y0)])
    const low = (road(y0) + 6.4 - z0) / (z1 - z0)
    if (detail) bar(P.steel, q(-w, low), q(w, low), 0.5, 0.7, n)
    else strip(P.steel, q(-w, low), q(w, low), 0.9, n)
    for (const s of [-1, 1]) strip(P.steel, q(-s * w, low), q(s * w, 1), detail ? 0.5 : 0.8, n)
  }
}

/** The floor between and outside the trusses: walkways with their rails, floor beams, underside, barriers. */
function floor(P: Parts, detail: boolean) {
  const ys = stations(-END, END, detail ? 2 * PANEL : 4 * PANEL)
  for (const s of [-1, 1]) {
    band(P.path, s * 7.75, s * 9.75, ys, (y) => road(y) + 0.3, road, { top: true })
    band(P.dark, s * 9.75, s * 9.95, ys, (y) => road(y) + (detail ? 0.35 : 0.5), (y) => road(y) - 0.7, { out: true, in: false, top: true, bottom: true, ends: true })
    if (!detail) continue
    band(P.concrete, s * 6.3, s * 6.75, ys, (y) => road(y) + 0.82, (y) => road(y) - 0.2, { out: true, in: true, top: true, ends: true })
    for (const h of [0.75, 1.15, 1.5]) band(P.rail, s * 9.8, s * 9.9, ys, (y) => road(y) + h + 0.07, (y) => road(y) + h - 0.07, { out: true, in: true, top: true })
    for (const y of stations(-END + 1, END - 1, PANEL / 3)) strip(P.rail, [s * 9.85, y, road(y) + 0.3], [s * 9.85, y, road(y) + 1.6], 0.2, X1)
  }
  band(P.dark, -9.75, 9.75, ys, () => 0, (y) => road(y) - 0.7, { bottom: true })
  if (!detail) return
  band(P.concrete, -0.3, 0.3, ys, (y) => road(y) + 0.85, (y) => road(y) - 0.2, { out: true, in: true, top: true, ends: true })
  for (let i = -N; i <= N; i++) { // floor beams, tapering out to the walkways' edges
    const y = i * PANEL, z = road(y) - 0.7, w = 9.7
    face(P.dark, [-TX, y, z - 1.6], [TX, y, z - 1.6], [TX, y, z], [-TX, y, z], Y1)
    for (const s of [-1, 1]) face(P.dark, [s * TX, y, z], [s * w, y, z], [s * w, y, z - 0.35], [s * TX, y, z - 1.6], Y1)
    strip(P.dark, [-TX, y, z - 1.6], [TX, y, z - 1.6], 0.5, [0, 0, 1])
    if (i < N) for (const s of [-1, 1]) strip(P.dark, [-s * TX, y, chord(i) - 0.3], [s * TX, y + PANEL, chord(i + 1) - 0.3], 0.4, [0, 0, 1])
  }
  for (const x of [-4.6, -1.6, 1.6, 4.6]) band(P.dark, x - 0.15, x + 0.15, ys, (y) => road(y) - 0.7, (y) => road(y) - 1.5, { out: true, in: true, bottom: true })
}

// ---- Piers -------------------------------------------------------------------------------

/** One tier of a pier's shafts, from its foot: [height, the shafts' outer face, half its depth along the bridge]. */
type Tier = [z: number, out: number, half: number]
/**
 * A pier: two shafts stepping in tier by tier, a wall between them over a round
 * arch. `place` puts (across, along, height) in the model.
 */
function pier(P: Part, place: (o: number, a: number, z: number) => V3, tiers: Tier[], ztop: number, inn: number, foot: (o: number) => number, crown: number, detail: boolean) {
  const last = tiers[tiers.length - 1], use = detail ? tiers : [tiers[0], last]
  for (const s of [-1, 1]) {
    const ring = (z: number | null, out: number, half: number): V3[] => {
      const [a, b] = order(s * inn, s * out)
      return ([[a, -half], [b, -half], [b, half], [a, half]] as [number, number][]).map(([o, l]) => place(o, l, z ?? foot(o)))
    }
    const rings: V3[][] = []
    if (detail) use.forEach(([, out, half], i) => { // each tier's foot and head, so every step is a ledge
      rings.push(ring(i ? use[i][0] : null, out, half), ring(i + 1 < use.length ? use[i + 1][0] : ztop, out, half))
    })
    else rings.push(ring(null, use[0][1], use[0][2]), ring(ztop, last[1], last[2]))
    loftSolid(P, rings, [false, detail]) // the low model's tops are hidden by the deck
  }
  // The wall between the shafts, a semicircle cut from it, or half an ellipse where there is no room for one.
  const h = last[2] * 0.82, base = Math.max(foot(-inn), foot(inn)), rise = Math.min(inn, Math.max(0.5, (crown - base) * 0.8)), spring = crown - rise, m = detail ? 12 : 3
  for (let i = 0; i < m; i++) {
    const q = (k: number): [number, number] => { const t = Math.PI - (Math.PI * k) / m; return [inn * Math.cos(t), spring + rise * Math.sin(t)] }
    const [oa, za] = q(i), [ob, zb] = q(i + 1)
    for (const s of [-1, 1]) {
      const [a, b, c, d] = [place(oa, s * h, za), place(ob, s * h, zb), place(ob, s * h, ztop), place(oa, s * h, ztop)]
      if (s < 0) P.quad(a, b, c, d); else P.quad(b, a, d, c)
    }
    // The soffit, smooth-shaded toward the arch's middle.
    const c = place(0, 0, spring), n = (o: number, z: number) => norm(sub(c, place(o, 0, z))), [na, nb] = [n(oa, za), n(ob, zb)]
    P.tri(place(oa, h, za), place(ob, h, zb), place(ob, -h, zb), undefined, undefined, undefined, [na, nb, nb])
    P.tri(place(oa, h, za), place(ob, -h, zb), place(oa, -h, za), undefined, undefined, undefined, [na, nb, na])
  }
  if (detail) P.quad(place(-inn, -h, ztop), place(inn, -h, ztop), place(inn, h, ztop), place(-inn, h, ztop))
}

/** The six piers under the trusses (lidar): plinth, tiers, top. */
const RIVER: { y: number; plinth: [number, number]; tiers: Tier[]; top: number; inn: number }[] = [-1, 1].flatMap((s) => [
  { y: s * 114, plinth: [11.4, 4.3], tiers: [[4, 11, 4], [15, 10.6, 3.6], [24, 10, 3.3], [30, 9.6, 2.7]] as Tier[], top: 41.6, inn: 5.4 },
  { y: s * 228, plinth: [10.6, 3.1], tiers: [[4, 10.3, 2.9], [14.3, 9.8, 2.5], [23, 9.3, 2.1], [27, 8.9, 1.8]] as Tier[], top: 39.4, inn: 6 },
  { y: s * END, plinth: [10.4, 2.9], tiers: [[4, 10.2, 2.6], [13.6, 9.8, 2.3], [21.2, 9.2, 1.9], [24, 8.8, 1.7]] as Tier[], top: 36.4, inn: 6 },
])
function riverPiers(P: Parts, detail: boolean) {
  for (const { y, plinth: [px, py], tiers, top: t, inn } of RIVER) {
    const g = y < -300 ? ground(WEST_GROUND, -END, 0) : 0
    box(P.concrete, -px, px, y - py, y + py, g, H(4), { r: 0, bottom: false })
    const zt = H(t), up = tiers.map(([z, o, h]) => [H(z), o, h] as Tier)
    pier(P.pier, (o, a, z) => [o, y + a, z], up, zt, inn, () => H(3.95), zt - 0.26 * (zt - H(4)), detail)
    // The shoes the trusses stand on.
    for (const s of [-1, 1]) box(P.dark, s * TX - 0.8, s * TX + 0.8, y - 1, y + 1, zt - 0.1, road(y) - 2.35, { r: 0, bottom: false })
  }
}

/** The abutments: New Jersey's at the published length of its viaduct, 4,578 ft from the trusses; Staten Island's from lidar. */
const NJ_WALL = -1714.6, SI_WALL = 846
/** Boggs Street passes through the fill behind the New Jersey abutment, between these walls (orthophotos). */
const BOGGS = [-1768, -1750]
const run = (from: number, step: number, n: number) => Array.from({ length: n }, (_, i) => from + step * i)
/** The viaducts' piers, metres along the line. */
const WEST_PIERS = [
  ...run(-351.6, -31.58, 23), -1062, -1084, ...run(-1100, -19.64, 16), -1426, -1446, -1466, -1486, -1502, -1519, -1539, -1558.5, -1578, -1597.5, -1624, -1646.5, -1664, -1681, -1698,
]
const EAST_PIERS = [...run(351, 31.45, 12), 726, 755, 784, 813]
const GIRDER = 2.9 // the plate girders' bottom under the roadway

function viaductPiers(P: Parts, detail: boolean) {
  for (const [R, G, list] of [[WEST, WEST_GROUND, WEST_PIERS], [EAST, EAST_GROUND, EAST_PIERS]] as [Station[], Ground, number[]][])
    for (const s of list) {
      const c = at(R, s, [0, 0]), u = right(R, s), v: V3 = [-u[1], u[0], 0], zt = c[2] - GIRDER - 0.45
      const place = (o: number, a: number, z: number): V3 => [c[0] + u[0] * o + v[0] * a, c[1] + u[1] * o + v[1] * a, z]
      const foot = (o: number) => ground(G, s, o) - 0.1, h = zt - foot(0)
      // The crown is 28% down, as the shore photo has it. Tiers step in at the same heights from the top on every pier: tall piers have three, short ones one.
      const tiers: Tier[] = [[0, 6.3, 1.2]]
      if (h > 14) { tiers[0][0] = zt - 12.3; tiers.unshift([0, 6.6, 1.5]) }
      if (h > 25) { tiers[1][0] = zt - 12.3; tiers[0][0] = zt - 22.7; tiers.unshift([0, 6.95, 1.85]) }
      pier(P.pier, place, tiers, zt, 4.5, foot, zt - Math.max(1.1, h * 0.28), detail)
      if (detail) for (const o of [-5.9, 5.9]) { // bearings
        const ring = (z: number): V3[] => [place(o - 0.4, -0.6, z), place(o + 0.4, -0.6, z), place(o + 0.4, 0.6, z), place(o - 0.4, 0.6, z)]
        loftSolid(P.dark, [ring(zt), ring(zt + 0.5)], [false, false])
      }
    }
}

// ---- Viaduct decks and the walled approaches ------------------------------------------------

const HALF = 8.8 // half the viaduct's deck
/** Sections from a to b: the table's own in the detail model, in the low one only as many as keep the deck within 0.15 m of them. */
function cuts(R: Station[], a: number, b: number, detail: boolean): number[] {
  const all = [a, ...R.map((r) => r[0]).filter((s) => s > a + 4 && s < b - 4), b]
  if (detail) return all
  const out = [a], p = (s: number) => at(R, s, [0, 0])
  const fits = (i: number, j: number) => all.slice(i + 1, j).every((s) => {
    const [q, u, v] = [p(s), p(all[i]), p(all[j])], t = (s - all[i]) / (all[j] - all[i])
    return Math.hypot(...[0, 1, 2].map((k) => q[k] - u[k] - (v[k] - u[k]) * t)) < 0.15
  })
  for (let i = 0; i < all.length - 1;) { let j = i + 1; while (j + 1 < all.length && fits(i, j + 1)) j++; out.push(all[j]); i = j }
  return out
}

function parapet(P: Parts, R: Station[], ss: number[], s: number, down: number, detail: boolean) {
  sheet(P.concrete, R, ss, [s * HALF, -down], [s * HALF, 1.05], s, 0)
  sheet(P.concrete, R, ss, [s * HALF, 1.05], [s * (HALF - 0.4), 1.05], 0, 1)
  sheet(P.concrete, R, ss, [s * (HALF - 0.4), 1.05], [s * (HALF - 0.4), detail ? 0 : -0.3], -s, 0)
}

function viaduct(P: Parts, R: Station[], a: number, b: number, detail: boolean, depth = GIRDER) {
  const ss = cuts(R, a, b, detail), G = 6.1
  for (const s of [-1, 1]) {
    parapet(P, R, ss, s, 0.55, detail)
    sheet(P.concrete, R, ss, [s * HALF, -0.55], [s * G, -0.55], 0, -1)
    sheet(P.steel, R, ss, [s * G, -0.55], [s * G, -depth], s, 0)
    if (!detail) continue
    sheet(P.steel, R, ss, [s * (G - 0.4), -depth], [s * (G + 0.2), -depth], 0, -1)
    sheet(P.steel, R, ss, [s * (G - 0.2), -0.55], [s * (G - 0.2), -depth], -s, 0)
  }
  if (!detail) { sheet(P.steel, R, ss, [-G, -depth], [G, -depth], 0, -1); return }
  sheet(P.concrete, R, ss, [-G, -0.55], [G, -0.55], 0, -1)
  for (const s of [-1, 1]) { sheet(P.concrete, R, ss, [0.28 * s, 0], [0.28 * s, 0.85], s, 0) }
  sheet(P.concrete, R, ss, [-0.28, 0.85], [0.28, 0.85], 0, 1)
  // Cross frames between the girders, and the brackets outside them that carry the slab.
  for (const s of stations(a + 3, b - 3, 6.3)) {
    const u = right(R, s), n: V3 = [-u[1], u[0], 0], q = (o: number, dz: number) => at(R, s, [o, dz])
    face(P.dark, q(-G, -0.6 * depth), q(G, -0.6 * depth), q(G, -0.55), q(-G, -0.55), n)
    for (const e of [-1, 1]) P.dark.tri(q(e * G, -0.55), q(e * (HALF - 0.3), -0.55), q(e * G, -0.76 * depth))
  }
}

/** A walled fill: its sides down to the ground, its parapets where `open` doesn't leave a side to a ramp, and the abutment. */
function walled(P: Parts, R: Station[], G: Ground, a: number, b: number, detail: boolean, abutments: number[], open: Record<number, number>) {
  const ss = cuts(R, a, b, detail)
  for (const s of [-1, 1]) {
    const mine = ss.filter((v) => v > (open[s] ?? -1e9)), line = open[s] ? [open[s], ...mine] : mine
    parapet(P, R, line, s, 0.3, detail)
    for (let i = 1; i < line.length; i++) {
      const foot = (v: number): V3 => { const p = at(R, v, [s * HALF, 0]); return [p[0], p[1], Math.min(p[2] - 0.4, ground(G, v, s * HALF) - 0.9)] }
      const n = right(R, line[i])
      face(P.concrete, foot(line[i - 1]), foot(line[i]), at(R, line[i], [s * HALF, -0.3]), at(R, line[i - 1], [s * HALF, -0.3]), [n[0] * s, n[1] * s, 0])
    }
  }
  for (const v of abutments) {
    const u = right(R, v), e = v === a ? -1 : 1, n: V3 = [-u[1] * e, u[0] * e, 0]
    const foot = (o: number): V3 => { const p = at(R, v, [o, 0]); return [p[0], p[1], ground(G, v, o) - 0.1] }
    face(P.concrete, foot(-HALF), foot(HALF), at(R, v, [HALF, -0.3]), at(R, v, [-HALF, -0.3]), n)
  }
}

function lamps(P: Parts, detail: boolean) {
  // White lamps on both top chords, one a joint.
  for (const i of JOINTS) if (detail || i % 4 === 0) for (const s of [-1, 1]) bead(P.lamp, [s * TX, i * PANEL, top(i) + (detail ? 0.85 : 0.6)], detail ? 0.5 : 0.85, !detail)
  // Street lamps on the viaducts, 63 m apart on either side in turn (orthophotos).
  for (const [R, a, b] of [[WEST, -1790, -340], [EAST, 340, 910]] as [Station[], number, number][])
    stations(a, b, detail ? 31.5 : 94.5).forEach((s, k) => {
      const e = k % 2 ? 1 : -1, p = at(R, s, [e * (HALF - 0.2), 1]), h = at(R, s, [e * (HALF - 2.3), 10.6])
      if (!detail) { bead(P.lamp, h, 0.75, true); return }
      const t: V3 = [p[0], p[1], p[2] + 9.2]
      rod(P.rail, p, t, 0.11, 4)
      rod(P.rail, t, h, 0.08, 3)
      bead(P.lamp, h, 0.34)
    })
}

function build(detail: boolean): Parts {
  const names = ['steel', 'dark', 'pier', 'concrete', 'path', 'rail', 'lamp'] as const
  const P = Object.fromEntries(names.map((n) => [n, new Part()])) as Parts
  for (const s of [-1, 1]) truss(P, s * TX, detail)
  bracing(P, detail)
  floor(P, detail)
  riverPiers(P, detail)
  viaductPiers(P, detail)
  viaduct(P, WEST, NJ_WALL, -END, detail)
  viaduct(P, EAST, END, SI_WALL, detail)
  walled(P, WEST, WEST_GROUND, BOGGS[1], NJ_WALL, detail, [BOGGS[1], NJ_WALL], {})
  viaduct(P, WEST, BOGGS[0], BOGGS[1], detail, 1.2)
  walled(P, WEST, WEST_GROUND, WEST[0][0], BOGGS[0], detail, [BOGGS[0]], { [-1]: BOGGS[0] - 1, 1: -1794 }) // ramps join on either side past here
  walled(P, EAST, EAST_GROUND, SI_WALL, EAST[EAST.length - 1][0], detail, [SI_WALL], {})
  lamps(P, detail)
  return P
}

if (import.meta.main) {
  const STEEL: Swatch = finish('bridge-steel', 0xccd3cf)
  const DARK: Swatch = finish('floor-steel', 0x9aa39f)
  const PIER: Swatch = finish('pier-concrete', 0xcbb490)
  const CONCRETE: Swatch = finish('concrete', 0xcfc7b7)
  const WALK: Swatch = finish('path', 0xc9c5bc)
  const RAIL: Swatch = finish('railing', 0x8e9793)
  const LAMP: Swatch = { name: 'lamp', color: 0xccd3cf }
  const two = { doubleSided: true }

  const low = build(false), high = build(true)
  const lists = {
    'nyc-outerbridge-crossing.glb': [
      { part: low.steel, material: { ...STEEL, ...two } }, { part: low.dark, material: DARK }, { part: low.pier, material: PIER },
      { part: low.concrete, material: CONCRETE }, { part: low.path, material: WALK }, { part: low.lamp, material: LAMP },
    ],
    'nyc-outerbridge-crossing.detail.glb': [
      { part: high.steel, material: { ...STEEL, ...two } }, { part: high.dark, material: { ...DARK, ...two } }, { part: high.pier, material: PIER },
      { part: high.concrete, material: CONCRETE }, { part: high.path, material: WALK }, { part: merged(high.rail), material: { ...RAIL, ...two } }, { part: high.lamp, material: LAMP },
    ],
  }
  const limits: Record<string, [number, number]> = {
    'nyc-outerbridge-crossing.glb': [6500, 250 * 1024],
    'nyc-outerbridge-crossing.detail.glb': [40000, 1536 * 1024],
  }
  const extras = {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin in the middle of the main span, on the Kill',
    height: TOP[10], bearing: 85.856, elevation: 0, roadwayMidspan: road(0), towers: [-114, 114],
  }
  for (const [file, list] of Object.entries(lists)) {
    const [maxTris, maxBytes] = limits[file], tris = countParts(list)
    const glb = writeGlb('Outerbridge Crossing', list, extras)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes`, list.map((l) => `${l.material.name} ${l.part.triangles}`).join(', '))
    if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
    if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
  }
}
