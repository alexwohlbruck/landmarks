/**
 * Carolina Goldrusher, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-carolina-goldrusher.ts
 * Writes models/carowinds-carolina-goldrusher.glb, .detail.glb and .below.glb.
 *
 * Arrow mine train of 1973, one of the park's first rides, open under its first
 * name. Frame: x east, y north, z up, metres; bearing 0. Park frame about
 * 80.943 W, 35.103 N (carowinds-fury-325.ts); heights in the data are NAVD88
 * metres, DATUM is the model's y = 0.
 *
 * MEASURED in USGS 3DEP lidar (public domain): USGS_LPC_SC_Northern_D24, flown
 * 9 December 2024 with the leaves down, 21 returns per m2, and
 * USGS_LPC_NC_Phase4_Mecklenburg_2016 laid over it.
 * - Both rails, 0.92 m apart, and so the plan, height and bank, every 2 m by
 *   fitting two rails to the returns, on all but the last 100 m.
 * - The bents: one every 3 m, every 1.5 m on the banked curves; two battered
 *   posts, a cap 0.5 m under the rails, ledgers 3.1 m apart, zigzag braces.
 * - Helix 1 runs in a trench 4 m wide and 3 m deep, with a timber across it
 *   every 1.5 m; the way out climbs from it and crosses over those timbers. The
 *   first model had this helix above the ground.
 * - The walkways, the crest platforms, the transfer deck, the station's roofs, the
 *   tin roof over the climb to the station, the exit ramp, the queue shelter, the
 *   sign's place, height and tilt.
 * The lidar lies 0.55 m south of OSM and the state aerials: ANCHOR is that much
 * south of the catalog's place.
 * PUBLISHED (RCDB 83, Wikipedia "Carolina Goldrusher"): 43 ft (13.1 m) high,
 * 2,397 ft (731 m) long, two chain lifts, 30 mph (48 km/h). The model has 12.8 m
 * from the ground to the rails at the second crest and 732 m.
 * AERIALS: NC OneMap orthoimagery (2016 and latest), NC OneMap terms: free and
 * unrestricted use: the station's roof plan, the rust, the transfer table.
 *
 * THE TUNNEL: after the last hill the track drops through a portal, runs under
 * the ground and climbs under a long tin roof into the station. Portal, cutting
 * (floor 193.7) and roof are measured; the track in it, 3 m under the roof's line,
 * is estimated, as nothing shows it. The map's ground hides the cutting, so a map
 * that opens its ground (`opening`, docs/reference.md) draws the .below.glb, the
 * detail model with cutting and tunnel. The trench of helix 1 needs none: the map's
 * ground shows it.
 *
 * PHOTOS: Wikimedia Commons (C) and Flickr (F)
 *   C "Carolina Goldrusher 1.jpg", Jeremy Thompson, 2023, CC BY 2.0: track, ties,
 *     caps, posts, the tin station, its glass shaft
 *   C "Carolina Goldrusher entrance sign.jpg", Martin Lewison, 2012, CC BY-SA 2.0
 *   C "Carowinds 041 (3145104660).jpg", Jeremy Thompson, 2008, CC BY 2.0: walkway,
 *     handrails and braces of the turn after lift 1
 *   C "Carowinds 010 (3144205065).jpg", Jeremy Thompson, 2008, CC BY 2.0: station
 *   F 3731302211 and 3731302653, Martin Lewison, 2009, CC BY-SA 2.0: transfer table
 *   F 4187449908, Martin Lewison, 2009, CC BY-SA 2.0: the sign, traced
 *   F 53006854889, 53006854769, 53007069920, 53006686441, 53007070145, Jeremy
 *     Thompson, 2023, CC BY 2.0: sign, engine and headframe, transfer, station
 *
 * TIMBER is drawn about half as thick again as it is, as the coaster rework asks.
 * SIGN (beyond STYLE.md "Famous signs", likewise): the big postcard over the entry,
 * GOLDRUSHER traced; the small line under it, the pictures in the letters and the
 * train's lines are left out.
 * ESTIMATED: the headframe's height (6.5 m) and exact spot, from one photo; the
 * engine's spot from low returns under the cedars; which side of the tin roof is
 * boarded where no photo shows it; walls no photo shows (west and south of the station).
 * LEFT OUT: fences, queue rails on the ground, the ride photo shed, plants.
 * NIGHT: no photo after dark. The sign has two shade lamps on it, so it is lit.
 *
 * The close-up models move (STYLE.md, "Animation"): the red one of the ride's trains, a
 * locomotive car of two rows and four cars of three, 28 seats, runs the measured track
 * empty, up both lifts and through the tunnel. Its speed is the energy check's; lifts,
 * the brake after the second one, station and brakes are paced by estimate. Frame 0 has
 * it standing in the station, its nose at the north door as in F 53006686441. Its form
 * is from C "Carolina Goldrusher 1.jpg" and F 53007070145 (both 2023); rows and cars as
 * Wikipedia counts them.
 */
import { measured, report, toPark } from './carowinds-fury-325'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { add, clearOf, dot, mul, poly, ribbon, slab, tube, unit, type P2 } from './heidepark-krake'
import { strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

/** The catalog's place in the lidar's frame, 0.55 m south of OSM's. */
const ANCHOR: P2 = (([x, y]) => [x, y - 0.55] as P2)(toPark([-80.9422424, 35.1029548]))
/** The foot of the trench's boards at its lowest, under the floor the map draws there. */
const DATUM = 192
const O: V3 = [...ANCHOR, DATUM]

/** Rail tops, every 2.5 m from the station's north door: x, y, z and the bank in degrees, positive to the left. */
const ROWS = [
  14.52, 34.32, 197.85, -3.9, 14.36, 36.8, 197.65, -6.7, 14.86, 39.22, 197.48, -8.3, 16.1, 41.38, 197.37, -7.8, 17.81, 43.19, 197.27, -5.9,
  19.77, 44.73, 197.18, -3.9, 21.8, 46.18, 197.07, -2.3, 23.8, 47.68, 196.97, -1.5, 25.74, 49.24, 196.89, -1.6, 27.63, 50.87, 196.83, -2.6,
  29.5, 52.53, 196.77, -4.3, 31.36, 54.2, 196.72, -6.3, 33.2, 55.88, 196.67, -8.4, 35.03, 57.58, 196.64, -10.4, 36.89, 59.25, 196.61, -12.5,
  38.92, 60.7, 196.6, -14.6, 41.2, 61.68, 196.6, -16.7, 43.68, 61.89, 196.58, -18.9, 46.08, 61.29, 196.51, -21.3, 48.17, 59.95, 196.38, -23.6,
  49.79, 58.07, 196.25, -25.6, 50.69, 55.76, 196.16, -26.9, 50.62, 53.29, 196.13, -27.1, 49.52, 51.08, 196.2, -25.8, 47.84, 49.24, 196.34, -23.5,
  45.96, 47.61, 196.51, -20.1, 44.04, 46.02, 196.63, -16.2, 42.12, 44.42, 196.63, -12, 40.18, 42.86, 196.52, -7.7, 38.18, 41.36, 196.38, -3.6,
  36.16, 39.9, 196.28, 0, 34.12, 38.45, 196.26, 3, 32.12, 36.96, 196.29, 5.4, 30.21, 35.36, 196.29, 7.3, 28.43, 33.61, 196.24, 8.9,
  26.94, 31.61, 196.12, 10.4, 25.97, 29.33, 195.95, 12, 25.73, 26.86, 195.84, 13.5, 26.15, 24.41, 195.79, 14.6, 27.14, 22.13, 195.8, 15.1,
  28.63, 20.14, 195.8, 14.5, 30.64, 18.69, 195.77, 12.6, 33.02, 18.01, 195.73, 9.7, 35.49, 18.27, 195.67, 6.4, 37.76, 19.27, 195.6, 3.6,
  39.76, 20.75, 195.52, 1.7, 41.59, 22.45, 195.47, 0.6, 43.33, 24.23, 195.54, 0.2, 45.08, 26, 195.8, 0, 46.84, 27.7, 196.29, 0,
  48.61, 29.32, 196.98, 0, 50.35, 30.91, 197.8, 0, 52.08, 32.49, 198.67, 0, 53.8, 34.08, 199.52, 0, 55.53, 35.67, 200.37, 0, 57.25, 37.25, 201.26, 0,
  58.96, 38.82, 202.18, 0, 60.68, 40.41, 203.04, 0, 62.45, 42.04, 203.7, 0, 64.28, 43.72, 203.91, 0, 66.09, 45.39, 203.58, 0, 67.86, 47.02, 202.92, 0,
  69.64, 48.66, 202.29, 0, 71.46, 50.33, 201.96, 0, 73.3, 52.02, 201.83, 0, 75.13, 53.71, 201.75, 0, 76.97, 55.4, 201.63, -0.2,
  78.8, 57.09, 201.51, -1, 80.62, 58.81, 201.41, -2.8, 82.42, 60.53, 201.3, -5.9, 84.3, 62.17, 201.18, -9.8, 86.38, 63.53, 201.04, -13.8,
  88.72, 64.36, 200.92, -17, 91.2, 64.5, 200.85, -18.9, 93.63, 63.98, 200.74, -19.7, 95.85, 62.87, 200.53, -20, 97.8, 61.35, 200.17, -20.3,
  99.41, 59.52, 199.66, -21, 100.7, 57.47, 199.09, -22, 101.67, 55.24, 198.54, -23.2, 102.33, 52.87, 198.09, -24.5, 102.61, 50.41, 197.79, -25.7,
  102.46, 47.93, 197.63, -26.7, 101.85, 45.52, 197.52, -27.3, 100.84, 43.24, 197.42, -27.1, 99.46, 41.17, 197.3, -25.9, 97.75, 39.35, 197.18, -23.8,
  95.77, 37.85, 197.06, -21.1, 93.6, 36.61, 196.94, -18.1, 91.33, 35.58, 196.82, -15, 89.01, 34.68, 196.7, -11.8, 86.65, 33.86, 196.53, -8.9,
  84.3, 33.06, 196.33, -6.5, 81.94, 32.25, 196.11, -5, 79.6, 31.43, 195.91, -4.2, 77.25, 30.6, 195.74, -3.8, 74.89, 29.78, 195.59, -3.1,
  72.53, 28.97, 195.46, -1.7, 70.17, 28.17, 195.33, 0.4, 67.81, 27.38, 195.18, 3, 65.44, 26.58, 195.04, 5.4, 63.1, 25.73, 194.92, 7.2,
  60.82, 24.72, 194.85, 8.7, 58.63, 23.51, 194.8, 10.2, 56.47, 22.27, 194.74, 12.1, 54.2, 21.23, 194.64, 14.4, 51.83, 20.46, 194.5, 16.9,
  49.42, 19.82, 194.36, 19.5, 47.05, 19.05, 194.23, 22.1, 44.79, 18.01, 194.11, 24.5, 42.68, 16.68, 193.99, 26.3, 40.75, 15.1, 193.86, 27.4,
  39.02, 13.31, 193.72, 27.9, 37.5, 11.34, 193.58, 28.1, 36.21, 9.2, 193.48, 28.5, 35.17, 6.94, 193.38, 29.3, 34.37, 4.57, 193.27, 30.4,
  33.83, 2.14, 193.16, 31.3, 33.56, -0.34, 193.07, 31.8, 33.57, -2.83, 193, 31.9, 33.85, -5.31, 192.93, 31.9, 34.43, -7.74, 192.88, 31.6,
  35.33, -10.06, 192.87, 30.9, 36.59, -12.21, 192.89, 29.9, 38.21, -14.11, 192.95, 28.9, 40.15, -15.68, 193.01, 28.3, 42.36, -16.82, 193.07, 28.1,
  44.76, -17.46, 193.1, 28, 47.25, -17.59, 193.1, 28, 49.7, -17.16, 193.1, 28, 51.98, -16.16, 193.09, 28, 53.96, -14.65, 193.09, 28,
  55.55, -12.74, 193.08, 28.1, 56.65, -10.5, 193.06, 28.4, 57.19, -8.08, 193.03, 29.1, 57.15, -5.59, 193, 30.1, 56.6, -3.16, 193.01, 31.1,
  55.55, -0.91, 193.13, 31.7, 53.96, 0.99, 193.41, 31.8, 51.91, 2.31, 193.84, 31.5, 49.58, 3, 194.36, 30.9, 47.14, 3.11, 194.88, 30.2,
  44.73, 2.74, 195.36, 29.4, 42.42, 1.9, 195.8, 28.7, 40.34, 0.59, 196.17, 28.3, 38.63, -1.19, 196.43, 28.1, 37.41, -3.36, 196.54, 28,
  36.82, -5.77, 196.55, 27.6, 36.9, -8.26, 196.53, 26.7, 37.64, -10.63, 196.51, 24.6, 38.94, -12.75, 196.52, 21.2, 40.64, -14.58, 196.53, 16.9,
  42.56, -16.18, 196.53, 12.2, 44.6, -17.61, 196.53, 7.7, 46.74, -18.91, 196.51, 4.1, 48.93, -20.09, 196.49, 1.7, 51.15, -21.23, 196.54, 0.5,
  53.35, -22.39, 196.79, 0.1, 55.5, -23.55, 197.31, 0, 57.61, -24.65, 198.06, 0, 59.71, -25.68, 198.92, 0, 61.83, -26.69, 199.78, 0,
  63.95, -27.7, 200.63, 0, 66.07, -28.72, 201.48, 0, 68.18, -29.74, 202.33, 0, 70.3, -30.76, 203.16, 0, 72.43, -31.77, 204, 0,
  74.54, -32.79, 204.84, 0, 76.65, -33.8, 205.74, 0, 78.74, -34.81, 206.65, 0, 80.91, -35.84, 207.32, 0, 83.14, -36.92, 207.42, 0,
  85.34, -37.97, 206.9, 0, 87.5, -39.01, 206.18, 0, 89.7, -40.07, 205.68, 0, 91.94, -41.14, 205.49, 0, 94.19, -42.22, 205.46, 0,
  96.45, -43.3, 205.44, 0, 98.7, -44.38, 205.41, 0, 100.95, -45.46, 205.38, 0, 103.2, -46.54, 205.33, 0, 105.45, -47.63, 205.27, 0,
  107.7, -48.71, 205.22, 0, 109.95, -49.79, 205.19, 0, 112.2, -50.87, 205.17, 0, 114.45, -51.95, 205.17, -0.2, 116.71, -53.03, 205.16, -0.8,
  118.97, -54.08, 205.14, -2.3, 121.24, -55.12, 205.11, -5.1, 123.45, -56.27, 205.09, -9, 125.46, -57.75, 205.03, -13.7,
  127.01, -59.68, 204.85, -18.4, 127.94, -61.95, 204.45, -22.6, 128.34, -64.33, 203.84, -25.5, 128.37, -66.71, 203.1, -27.2,
  128.08, -69.07, 202.33, -28, 127.32, -71.3, 201.55, -28.8, 125.97, -73.24, 200.77, -29.7, 124.09, -74.7, 200.06, -30.8,
  121.86, -75.68, 199.52, -31.5, 119.44, -76.16, 199.18, -31.9, 116.96, -76.1, 198.98, -32, 114.56, -75.46, 198.85, -32, 112.39, -74.26, 198.75, -32,
  110.57, -72.56, 198.65, -31.9, 109.2, -70.49, 198.51, -31.6, 108.38, -68.15, 198.3, -30.8, 108.19, -65.69, 198, -29.8,
  108.71, -63.29, 197.67, -28.9, 109.81, -61.07, 197.41, -28.1, 111.37, -59.13, 197.26, -27.3, 113.26, -57.51, 197.16, -26,
  115.45, -56.34, 197.01, -24.3, 117.86, -55.77, 196.84, -23, 120.33, -55.95, 196.72, -22.8, 122.66, -56.83, 196.71, -23.8,
  124.69, -58.26, 196.74, -25.5, 126.37, -60.1, 196.74, -27.2, 127.6, -62.27, 196.71, -28.7, 128.31, -64.65, 196.71, -29.8,
  128.44, -67.14, 196.75, -30.3, 128.03, -69.59, 196.79, -30, 127.05, -71.87, 196.81, -29.2, 125.56, -73.87, 196.82, -28.5,
  123.7, -75.53, 196.77, -28.1, 121.66, -76.96, 196.61, -28, 119.49, -78.17, 196.37, -28, 117.18, -79.08, 196.11, -28, 114.74, -79.53, 195.89, -28,
  112.26, -79.67, 195.69, -28, 109.77, -79.65, 195.48, -27.9, 107.29, -79.53, 195.24, -27.7, 104.84, -79.14, 195.02, -27,
  102.45, -78.42, 194.93, -25.6, 100.18, -77.39, 195.02, -23.5, 98.03, -76.15, 195.29, -20.9, 95.95, -74.84, 195.7, -18.6, 93.87, -73.55, 196.2, -17,
  91.82, -72.26, 196.8, -16, 89.85, -70.86, 197.44, -15, 88.02, -69.27, 198.02, -13.1, 86.29, -67.53, 198.46, -10.2, 84.56, -65.74, 198.66, -6.7,
  82.77, -63.99, 198.66, -3.5, 80.92, -62.33, 198.5, -1.4, 79.04, -60.71, 198.21, -0.4, 77.2, -59.09, 197.73, -0.1, 75.4, -57.5, 197.06, 0,
  73.61, -55.95, 196.26, 0, 71.8, -54.41, 195.49, 0, 69.96, -52.86, 194.82, -0.1, 68.13, -51.27, 194.23, -0.3, 66.31, -49.64, 193.73, -0.5,
  64.49, -47.99, 193.3, -0.7, 62.66, -46.32, 192.97, -1, 60.82, -44.64, 192.71, -1.3, 58.99, -42.96, 192.51, -1.6, 57.14, -41.29, 192.37, -1.9,
  55.26, -39.64, 192.28, -2.1, 53.35, -38.03, 192.24, -2.4, 51.42, -36.46, 192.23, -2.7, 49.46, -34.9, 192.28, -3, 47.51, -33.35, 192.44, -3.3,
  45.57, -31.82, 192.79, -3.5, 43.69, -30.31, 193.43, -3.8, 41.89, -28.82, 194.29, -4.1, 40.19, -27.24, 195.23, -4.4, 38.66, -25.5, 196.15, -4.6,
  37.37, -23.54, 196.99, -4.8, 36.31, -21.39, 197.7, -4.6, 35.41, -19.11, 198.17, -3.7, 34.56, -16.78, 198.42, -2.3, 33.71, -14.43, 198.5, -1.1,
  32.86, -12.09, 198.49, -0.3, 32, -9.74, 198.46, 0, 31.14, -7.4, 198.42, 0, 30.28, -5.05, 198.37, 0, 29.42, -2.71, 198.33, 0,
  28.57, -0.36, 198.29, 0, 27.72, 1.99, 198.25, 0, 26.86, 4.33, 198.21, 0, 25.95, 6.66, 198.19, 0, 24.98, 8.96, 198.17, 0, 23.95, 11.23, 198.15, 0,
  22.88, 13.49, 198.13, 0, 21.82, 15.75, 198.11, 0, 20.78, 18.02, 198.1, 0, 19.79, 20.31, 198.09, 0, 18.86, 22.63, 198.08, 0, 17.96, 24.96, 198.07, 0,
  17.04, 27.28, 198.07, 0, 16.09, 29.59, 198.06, -0.3, 15.19, 31.92, 198, -1.5,
]
/** The bents: metres along the track, the ground at the left and the right foot. */
const BENTS: [number, number, number][] = [
  [0.6, 194.6, 194.7], [3.4, 194.5, 194.5], [6.4, 194.3, 194.5], [9.4, 194.1, 194.3], [12.4, 194, 194.2], [15.4, 193.9, 194], [18.4, 193.9, 193.9],
  [21.4, 193.9, 193.8], [24.4, 193.8, 193.6], [27.4, 193.9, 193.6], [30.4, 193.8, 193.5], [33.4, 193.8, 193.5], [36.4, 194.1, 193.5],
  [39.4, 194, 193.6], [42.4, 193.6, 193.5], [45.4, 193.1, 193.1], [48.4, 192.9, 193], [51.4, 193.2, 193.1], [54.4, 193.3, 193.2], [60, 193.4, 193.2],
  [62.6, 193.3, 193.3], [65.2, 193.4, 193.4], [67.8, 193.4, 193.4], [70.4, 193.5, 193.5], [73, 193.6, 193.6], [75.6, 193.6, 193.6],
  [78, 193.6, 193.7], [81, 193.6, 193.6], [84, 193.6, 193.6], [87, 193.6, 193.8], [90, 193.7, 193.9], [93, 193.9, 194.2], [96, 194.3, 194.6],
  [99, 194.1, 194.6], [102, 194, 194.6], [105, 194.1, 194.4], [108, 194.2, 194.6], [111, 194.1, 194.4], [114, 194.1, 194.4], [117, 194.1, 194.3],
  [121.4, 194, 194], [124.4, 193.8, 194.1], [127.4, 193.9, 194.1], [130.5, 193.8, 194], [133.5, 193.7, 193.9], [136.5, 193.7, 193.9],
  [139.5, 193.7, 193.8], [142.5, 193.7, 193.8], [145.6, 193.6, 193.7], [149.3, 193.7, 193.7], [152.3, 193.6, 193.7], [155.3, 193.6, 193.7],
  [158.6, 193.6, 193.6], [161.6, 193.6, 193.6], [164.6, 193.5, 193.2], [167.6, 193.5, 192.9], [170.6, 193.5, 193], [173.6, 193.6, 193.4],
  [176.5, 193.7, 193.7], [179.5, 193.8, 194.1], [182.5, 193.9, 194.1], [185.5, 193.6, 194.1], [188.5, 193.7, 194.2], [189.9, 193.6, 194.4],
  [191.4, 194.1, 194.4], [192.9, 194.1, 194.4], [194.4, 194.4, 194.5], [195.9, 194.5, 194.4], [197.4, 194.5, 194.5], [198.9, 194.5, 194.5],
  [200.4, 194.5, 194.5], [201.9, 194.5, 194.4], [203.4, 194.4, 194.4], [204.9, 194.4, 194.4], [206.4, 194.4, 194.3], [207.9, 194.4, 194.4],
  [209.4, 194.4, 194.3], [210.9, 194.4, 194.3], [212.4, 194.4, 194.3], [213.9, 194.3, 194.2], [217, 194.4, 194.2], [220, 194.4, 194.2],
  [223, 194.5, 194.2], [226, 194.8, 194.4], [229, 194.5, 194.4], [232, 194.6, 194.4], [235, 194.6, 194.3], [238, 194.9, 194.6], [241, 194.7, 194.1],
  [244, 194.4, 194.1], [247, 194.4, 193.9], [250, 194.2, 194.1], [253, 194.2, 194], [256, 194.2, 194.1], [357.5, 194.9, 194.9], [360.5, 194.8, 194.8],
  [363.5, 194.8, 194.7], [366.5, 195.7, 195.7], [369.5, 195.7, 195.7], [372.5, 195.7, 195.7], [375.5, 195.7, 195.7], [378.5, 195.7, 195.7],
  [381.5, 195.7, 195.7], [384.5, 195.7, 195.7], [388.6, 194.5, 194.4], [391.7, 194.5, 194.6], [394.7, 194.6, 194.5], [397.8, 194.7, 194.7],
  [400.8, 194.8, 194.6], [403.9, 194.9, 194.8], [406.9, 194.8, 194.7], [410, 194.8, 194.8], [412.9, 194.8, 194.8], [416, 194.7, 194.8],
  [419.2, 194.6, 194.8], [422.3, 194.6, 194.7], [425.4, 194.7, 194.8], [428.5, 194.7, 194.8], [431.7, 194.8, 194.8], [434.8, 194.8, 194.8],
  [437.9, 194.8, 194.8], [441.1, 194.9, 194.7], [444.1, 194.9, 194.6], [447.2, 194.9, 194.7], [450.2, 194.8, 194.7], [453.3, 194.9, 194.7],
  [456.3, 194.9, 194.6], [459.3, 194.9, 194.8], [462.4, 195, 194.7], [465.4, 195.1, 194.8], [468.5, 194.9, 194.9], [471.5, 195.1, 194.7],
  [476.6, 194.8, 194.5], [478.1, 194.6, 194.5], [479.6, 194.8, 194.6], [481.1, 194.7, 194.6], [482.6, 194.6, 194.6], [484.1, 194.6, 194.6],
  [485.6, 194.6, 194.6], [487.1, 194.7, 194.6], [488.6, 194.5, 194.4], [490.1, 194.4, 194.4], [491.6, 194.5, 194.4], [493.1, 194.5, 194.4],
  [494.6, 194.7, 194.6], [496.1, 194.6, 194.6], [497.6, 194.7, 194.7], [499.1, 194.7, 194.7], [500.6, 194.7, 194.7], [502.1, 194.7, 194.7],
  [503.6, 194.7, 194.7], [505.1, 194.9, 194.8], [506.6, 194.7, 194.7], [509.9, 194.6, 194.4], [511.4, 194.5, 194.4], [512.9, 194.7, 194.5],
  [514.4, 194.7, 194.5], [515.9, 194.6, 194.5], [517.4, 194.6, 194.6], [518.9, 194.6, 194.6], [520.4, 194.7, 194.4], [521.9, 194.6, 194.3],
  [523.4, 194.4, 194.3], [524.9, 194.5, 194.6], [526.4, 194.5, 194.6], [528.5, 194.7, 194.7], [531.5, 194.8, 194.8], [534.5, 194.7, 194.9],
  [537.5, 194.7, 194.7], [540.5, 194.6, 194.5], [543.5, 194.5, 194.5], [546.5, 194.5, 194.6], [549.5, 194.5, 194.6], [552.5, 194.5, 194.6],
  [555.5, 194.4, 194.4], [558.5, 194.6, 194.6], [563, 194.7, 194.7], [566, 194.7, 194.7], [569, 194.8, 194.7], [572, 194.7, 194.8],
  [575, 194.6, 194.5], [578, 194.5, 194.3], [581, 194.1, 194.1], [584, 194.3, 194.2], [587, 194.6, 194.5], [590, 195, 194.7], [593, 195.2, 195],
  [596, 195.3, 195], [599, 195.2, 194.9], [602, 195.1, 194.9], [605, 195, 194.9], [608, 194.9, 194.9], [611, 195, 194.8], [614, 194.9, 194.8],
  [617, 194.8, 194.7], [620, 194.8, 194.6], [623, 194.8, 193.7],
]

const F = measured(ROWS, O), STEP = F[F.length - 1].s / (F.length - 1), Z: V3 = [0, 0, 1]
/** The frame `s` metres along. */
const near = (s: number) => { const n = F.length; let i = ((Math.round(s / STEP) % n) + n) % n; while (F[i].s < s - 0.4 && i < n - 1) i++; while (F[i].s > s + 0.4 && i > 0) i--; return i }
const heading = (f: TrackFrame) => unit([f.t[0], f.t[1], 0])
const across = (f: TrackFrame) => { const h = heading(f); return [-h[1], h[0], 0] as V3 }
/** A point beside the track, level: `l` to the left, `u` over the rails. */
const by = (f: TrackFrame, l: number, u: number) => add(f.p, add(mul(across(f), l), [0, 0, u]))
/** A point in the track's own, banked section. */
const on = (f: TrackFrame, l: number, u: number) => add(f.p, add(mul(f.left, l), mul(f.up, u)))
const M = (x: number, y: number, z: number): V3 => [x - O[0], y - O[1], z - DATUM]
const lerp = (rows: P2[], s: number) => { let i = 1; while (i < rows.length - 1 && s > rows[i][0]) i++; const [a, u] = rows[i - 1], [b, w] = rows[i]; return u + (w - u) * Math.max(0, Math.min(1, (s - a) / (b - a))) }

/** A square timber from a to b, shaded round so that its corners are shared; `side` is one of its faces' directions, `ends` closes it. */
/** Set while the low model is drawn: from afar three sides and no end faces read the same. */
let afar = false
function beam(p: Part, a: V3, b: V3, side: V3, w: number, h = w, ends = false) {
  if (afar) return tube(p, [a, b], [Math.sqrt(w * h) * 0.64, Math.sqrt(w * h) * 0.64], 3)
  const t = unit(sub(b, a)), u = unit(sub(side, mul(t, dot(side, t)))), v = cross(t, u)
  const n = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => ({ o: add(mul(u, (i * w) / 2), mul(v, (j * h) / 2)), n: unit(add(mul(u, i), mul(v, j))) }))
  for (let e = 0; e < 4; e++) {
    const x = n[e], y = n[(e + 1) % 4], P = add(a, x.o), Q = add(a, y.o), R = add(b, y.o), S = add(b, x.o)
    p.tri(P, Q, R, undefined, undefined, undefined, [x.n, y.n, y.n]); p.tri(P, R, S, undefined, undefined, undefined, [x.n, y.n, x.n])
  }
  if (ends) for (const [c, s] of [[a, -1], [b, 1]] as [V3, number][]) poly(p, n.map((q) => add(c, q.o)), mul(t, s))
}
/** A three-sided one, for braces and girts. */
const rod = (p: Part, a: V3, b: V3, w: number) => tube(p, [a, b], [w * 0.58, w * 0.58], 3)
/** Frames from s0 to s1, thinned: none further than `far` from the last, none turned more than `turn` radians. */
function thin(s0: number, s1: number, far: number, turn: number) {
  const out: TrackFrame[] = [], i0 = near(s0), i1 = near(s1)
  for (let i = i0; i <= i1; i++) { const f = F[i], l = out[out.length - 1]; if (!l || i === i1 || f.s - l.s > far || dot(f.t, l.t) < Math.cos(turn) || dot(f.up, l.up) < Math.cos(turn)) out.push(f) }
  return out
}
type Fn = (s: number) => number
const k = (v: number): Fn => () => v
/** A strip along the track between two level offsets, `z` over the rails or, with `flat`, at a height; closed on all sides but the ends. */
function strip(p: Part, fr: TrackFrame[], from: Fn, to: Fn, z: Fn, thick: number, flat = false) {
  // Left edge last, whichever way round they come, so that the sides face out.
  const l0: Fn = (s) => Math.min(from(s), to(s)), l1: Fn = (s) => Math.max(from(s), to(s))
  const q = (f: TrackFrame, l: number, dz: number): V3 => { const c = by(f, l, 0); return [c[0], c[1], (flat ? z(f.s) - DATUM : f.p[2] + z(f.s)) + dz] }
  for (let i = 0; i + 1 < fr.length; i++) {
    const a = fr[i], b = fr[i + 1], A = [q(a, l0(a.s), 0), q(a, l1(a.s), 0), q(a, l1(a.s), -thick), q(a, l0(a.s), -thick)], B = [q(b, l0(b.s), 0), q(b, l1(b.s), 0), q(b, l1(b.s), -thick), q(b, l0(b.s), -thick)], n = [Z, across(a), mul(Z, -1), mul(across(a), -1)]
    for (let e = 0; e < 4; e++) { const j = (e + 1) % 4; const m = e % 2 ? mul(across(b), e === 1 ? 1 : -1) : n[e]; p.tri(A[e], A[j], B[j], undefined, undefined, undefined, [n[e], n[e], m]); p.tri(A[e], B[j], B[e], undefined, undefined, undefined, [n[e], m, m]) }
  }
  for (const [f, s] of [[fr[0], -1], [fr[fr.length - 1], 1]] as [TrackFrame, number][]) poly(p, [q(f, l0(f.s), 0), q(f, l1(f.s), 0), q(f, l1(f.s), -thick), q(f, l0(f.s), -thick)], mul(heading(f), s))
}
/** A wall along the track, seen from both sides, from z0 to z1 (NAVD88). */
function fence(p: Part, fr: TrackFrame[], l: number, z0: Fn, z1: Fn, w = 0.12) {
  for (let i = 0; i + 1 < fr.length; i++) {
    const [a, b] = [fr[i], fr[i + 1]], q = (f: TrackFrame, dl: number, z: number): V3 => { const c = by(f, l + dl, 0); return [c[0], c[1], z - DATUM] }
    for (const s of [1, -1]) { const [A, B, C, D] = [q(a, (s * w) / 2, z0(a.s)), q(b, (s * w) / 2, z0(b.s)), q(b, (s * w) / 2, z1(b.s)), q(a, (s * w) / 2, z1(a.s))], n = mul(across(a), s), m = mul(across(b), s); p.tri(A, B, C, undefined, undefined, undefined, [n, m, m]); p.tri(A, C, D, undefined, undefined, undefined, [n, m, n]) }
    poly(p, [q(a, w / 2, z1(a.s)), q(b, w / 2, z1(b.s)), q(b, -w / 2, z1(b.s)), q(a, -w / 2, z1(a.s))], Z)
  }
  for (const [f, s] of [[fr[0], -1], [fr[fr.length - 1], 1]] as [TrackFrame, number][]) { const q = (dl: number, z: number): V3 => { const c = by(f, l + dl, 0); return [c[0], c[1], z - DATUM] }; poly(p, [q(w / 2, z0(f.s)), q(-w / 2, z0(f.s)), q(-w / 2, z1(f.s)), q(w / 2, z1(f.s))], mul(heading(f), s)) }
}
/** A handrail along the track, `u` from the rails to its foot: two rails on posts. */
function handrail(p: Part, s0: number, s1: number, l: number, u: Fn, high = 1.05) {
  const fr = thin(s0, s1, 7, 0.16)
  for (const h of [high, high / 2]) tube(p, fr.map((f) => by(f, l, u(f.s) + h)), fr.map(() => 0.045), 3, 'both')
  for (let s = s0; s <= s1; s += 3) { const f = F[near(s)]; rod(p, by(f, l, u(s) - 0.05), by(f, l, u(s) + high), 0.09) }
}

const PARTS = ['sage', 'timber', 'plank', 'tin', 'rust', 'cream', 'indigo', 'mustard', 'glass', 'lamp'] as const
type Key = (typeof PARTS)[number]
type Parts = Record<Key, Part>

// --------------------------------------------------------------- track -----
/** Under the ground between these, out of sight: only the opened model draws a part of it. */
const DARK: P2 = [629, 663], GAUGE = 0.92, LIFTS: P2[] = [[118, 147], [389, 426]]
function track(P: Parts, fine: boolean, below: boolean) {
  const runs: P2[] = [[0, below ? 641 : DARK[0]], [DARK[1], F[F.length - 1].s]], joined = (a: number, b: number, far: number, turn: number) => (a > 0 ? [...thin(a, b, far, turn), F[0]] : thin(a, b, far, turn))
  if (!fine) {
    // The kit's ribbon closes what it is given into a ring, so sweep it here.
    for (const [a, b] of runs) {
      const fr = joined(a, b, 18, 0.24), sec = (f: TrackFrame) => [on(f, 0.75, 0), on(f, -0.75, 0), on(f, -0.6, -0.42), on(f, 0.6, -0.42)]
      for (let i = 0; i + 1 < fr.length; i++) { const A = sec(fr[i]), B = sec(fr[i + 1]), f = fr[i], n = [f.up, mul(f.left, -1), mul(f.up, -1), f.left]; for (let e = 0; e < 4; e++) { const j = (e + 1) % 4; const g = fr[i + 1], m = [g.up, mul(g.left, -1), mul(g.up, -1), g.left][e]; P.sage.tri(A[e], A[j], B[j], undefined, undefined, undefined, [n[e], n[e], m]); P.sage.tri(A[e], B[j], B[e], undefined, undefined, undefined, [n[e], m, m]) } }
      poly(P.sage, sec(fr[0]), mul(fr[0].t, -1)); poly(P.sage, sec(fr[fr.length - 1]), fr[fr.length - 1].t)
    }
    return
  }
  const rail = (fr: TrackFrame[], shift = 0) => { for (const sg of [1, -1]) tube(P.sage, fr.map((f) => on(f, shift + (sg * GAUGE) / 2, -0.07)), fr.map(() => 0.075), 4, 'both') }
  // Each tie is a flat bar under the rails with a bracket up to each: no spine on this track.
  const tie = (f: TrackFrame, shift = 0) => {
    beam(P.sage, on(f, shift - 0.56, -0.38), on(f, shift + 0.56, -0.38), f.up, 0.1, 0.14)
    for (const sg of [1, -1]) for (const e of [0.05, -0.05]) poly(P.sage, [[0.56, -0.42], [0.4, -0.42], [0.42, -0.06], [0.52, -0.06]].map(([l, u]) => add(on(f, shift + sg * l, u), mul(f.t, e))), mul(f.t, e))
  }
  for (const [a, b] of runs) { rail(joined(a, b, 9, 0.085)); for (let s = a + 0.7; s < b; s += 1.8) tie(F[near(s)]) }
  // The storage track beside the transfer table, straight on where the ride's own curves off.
  const m = F[near(72)], d = m.t, store = (q: number): TrackFrame => ({ ...m, p: add(m.p, mul(d, q)), up: unit(cross(d, across(m))), left: across(m) })
  rail([store(-10.5), store(15.5)], -2.1)
  for (let q = -10; q < 15.5; q += 1.8) tie(store(q), -2.1)
  // The lift chains' troughs.
  for (const [a, b] of LIFTS) { const fr = thin(a, b, 12, 0.12); for (let i = 0; i + 1 < fr.length; i++) beam(P.plank, on(fr[i], 0, -0.2), on(fr[i + 1], 0, -0.2), fr[i].up, 0.12, 0.22) }
}

// -------------------------------------------------------------- timber -----
const free = clearOf(F, { hw: 0.75, hi: 1.75, w: 1.2, depth: 0.5 })
/** Half the width between the posts under the cap, and how fast each leg spreads: the inner legs of helix 2 rake far out. */
const HALF = 1.05
const batter = (s: number, sg: number) => (sg < 0 && s > 470 && s < 495 ? 0.27 : sg < 0 && s >= 495 && s < 520 ? 0.17 : 0.125)
/** The caps lie level, clear of the lower rail. */
const capDrop = (f: TrackFrame) => 0.46 + Math.abs(f.left[2]) * 0.62
function bents(P: Parts, fine: boolean) {
  const w = fine ? 0.3 : 0.45, lw = fine ? 0.27 : 0.42, dw = fine ? 0.24 : 0.38, cw = fine ? 0.32 : 0.45, lost: string[] = []
  let last = -99, prev: { s: number; at: (sg: number, z: number) => V3; ledge: number[]; foot: number } | undefined, bay = 0
  BENTS.forEach(([s, gl, gr]) => {
    if (!fine && s - last < (s > 214 ? 5.9 : 5.6)) return
    last = s
    const i = near(s), f = F[i], L = across(f), h = heading(f), top = f.p[2] - capDrop(f) - cw / 2, over = s > 366 && s < 386, wide = s >= 59 && s < 86
    const g = [gl, gr].map((z) => z - DATUM - 0.4)
    const put = (sg: number, z: number, k_ = 1): V3 => { const c = by(f, 0, 0), l = sg * (HALF + batter(s, sg) * k_ * Math.max(0, top - z)); return [c[0] + L[0] * l, c[1] + L[1] * l, z] }
    // Caps run on under the walkways and, at the transfer table, under both tracks.
    const reach = (sg: number) => (wide ? (sg > 0 ? 1.5 : 3.2) : 1.55)
    const cap = (l: number, r: number) => beam(P.timber, by(f, l, top - f.p[2]), by(f, -r, top - f.p[2]), Z, cw, cw, true)
    if (over) { cap(reach(1), reach(-1)); prev = undefined; return }
    // A leg that would stand in a train's way is stood straighter.
    const spread = [1, -1].map((sg, e) => [1, 0.6, 1.4, 0.2, 1.8, 2.4, 3.1, 3.8, 4.6, 5.4, 6.5, 7.5, 8.5, -0.2].find((q) => free([put(sg, g[e], q), put(sg, top, q)], w * 0.6, i, 5)))
    // Where another track passes just there, an upright post stands beyond it under a longer cap, as the lidar shows at the end of helix 2.
    const beyond = [1, -1].map((sg, e) => (spread[e] !== undefined ? undefined : [2, 2.3, 2.6, 2.9, 3.2, 3.5, 3.8].find((l) => { const c = by(f, sg * l, 0); return free([[c[0], c[1], g[e]], [c[0], c[1], top]], w * 0.6, i, 5) })))
    cap(beyond[0] ? beyond[0] + 0.25 : reach(1), beyond[1] ? beyond[1] + 0.25 : reach(-1))
    beyond.forEach((l, e) => { if (l) { const c = by(f, (e ? -1 : 1) * l, 0); beam(P.timber, [c[0], c[1], g[e]], [c[0], c[1], top], L, w) } })
    spread.forEach((q, e) => { if (q === undefined && !beyond[e] && top - g[e] > 0.1) lost.push(`${s}${e ? 'R' : 'L'}`) })
    const at = (sg: number, z: number) => put(sg, z, spread[sg > 0 ? 0 : 1] ?? 1)
    for (const [e, sg] of [1, -1].entries()) if (spread[e] !== undefined && top - g[e] > 0.1) beam(P.timber, at(sg, g[e]), at(sg, top), L, w)
    if (wide) { const c = by(f, -2.95, 0); beam(P.timber, [c[0], c[1], g[1]], [c[0], c[1], top], L, w) }
    const foot = Math.max(...g) + 0.4, tall = top - foot, ledge: number[] = []
    if (tall > (fine ? 2.6 : 4.5)) {
      for (let z = top - (fine ? 2.55 : 3.4); z > foot + 0.9; z -= fine ? 3.1 : 4.2) ledge.push(z)
      if (fine) ledge.push(foot + 0.45)
      for (const z of ledge) { const a = add(at(1, z), mul(L, 0.2)), b = sub(at(-1, z), mul(L, 0.2)); if (free([a, b], lw * 0.6, i, 5)) beam(P.timber, a, b, Z, lw) }
      let z1 = top - 0.1, side = Math.round(s) % 2 ? 1 : -1
      for (const z of ledge) { if (z1 - z > 1) { const a = at(side, z), b = at(-side, z1); if (free([a, b], dw * 0.6, i, 5)) rod(P.timber, a, b, dw); side = -side } z1 = z }
    }
    // Girts along both sides, and a cross of braces in every third bay.
    if (fine && prev && tall > 4 && s - prev.s < 3.4 && prev.ledge.length) {
      const m = Math.min(ledge.length, prev.ledge.length), q = Math.max(0, m - 2)
      for (const sg of [1, -1]) {
        const a = prev.at(sg, prev.ledge[q]), b = at(sg, ledge[q])
        if (free([a, b], 0.16, i, 5)) rod(P.timber, a, b, 0.22)
        if (bay % 3 === 0 && s - prev.s > 2.5) for (const [u, v] of [[prev.ledge[q], top]]) { const c = prev.at(sg, u), d = at(sg, v - 0.3); if (free([c, d], 0.15, i, 5)) rod(P.timber, c, d, 0.2) }
      }
      bay++
    }
    prev = { s, at, ledge, foot }
  })
  if (fine && lost.length) console.log('bents with a leg left out for clearance:', lost.join(' '))
}

// ---------------------------------------------------- helix 1's trench -----
const FLOOR: P2[] = [[258, 194.3], [268, 193.45], [274, 193.2], [280, 192.85], [286, 192.5], [292, 192.2], [300, 191.9], [341, 191.9], [346, 192.65], [352, 194.25]]
const TIMBERS: P2[] = [[265, 197.3], [273, 196.9], [280, 196.4], [286, 196.1], [292, 195.85], [300, 195.65], [343, 195.65], [348, 196.1], [354, 197.2]]
const RIM: P2[] = [[258, 194.6], [268, 194.7], [280, 194.85], [300, 194.9], [340, 194.8], [352, 194.7]]
function trench(P: Parts, fine: boolean) {
  const fr = thin(263, 350, 12, fine ? 0.16 : 0.42)
  // Boarded sides, which stand a hand over the ground; the map draws the floor, a little over the real one.
  for (const l of [-1.45, 2.5]) fence(P.plank, fr, l, (s) => Math.max(DATUM, lerp(FLOOR, s) - 0.6), (s) => lerp(RIM, s) + 0.12, 0.2)
  const w = fine ? 0.27 : 0.42
  for (let s = 265; s < 354; s += fine ? 1.5 : 4.5) {
    // Where the track climbs out, the close-up model's timbers keep 1.9 m over the rails for the engine's chimney.
    const f = F[near(s)], z = Math.max(lerp(TIMBERS, s) - DATUM - w / 2, fine && s > 344 ? f.p[2] + 1.9 + w / 2 : 0), end = (l: number): V3 => { const c = by(f, l, 0); return [c[0], c[1], z] }, rim = lerp(RIM, s) - DATUM
    beam(P.timber, end(3.1), end(-2.05), Z, w, w, true)
    // Where the timbers stand clear of the ground they are on posts.
    if (fine && z - rim > 0.35) for (const l of [2.75, -1.7]) { const c = end(l); beam(P.timber, [c[0], c[1], rim - 0.4], c, across(f), w) }
  }
  // Short sleepers carry the track off the floor.
  if (fine) for (let s = 259; s < 356; s += 3) { const f = F[near(s)], g = lerp(FLOOR, s) - DATUM - 0.4; for (const l of [0.42, -0.42]) { const a = on(f, l, -0.44); if (a[2] - g > 0.3) beam(P.timber, [a[0], a[1], g], a, across(f), 0.22) } }
}

// ------------------------------------------------------------ walkways -----
const CREST: [number, number, number][] = [[146, 156.5, 201.6], [425, 438, 205.12]]
function walkways(P: Parts, fine: boolean) {
  const far = fine ? 7 : 12, turn = fine ? 0.16 : 0.4, lay = (a: number, b: number, l0: number, l1: number, u: number) => strip(P.plank, thin(a, b, far, turn), k(l0), k(l1), k(u), 0.12)
  // Lift 1 between two walkways, lift 2 with one on its right.
  lay(118, 146, 0.62, 1.7, -0.1); lay(118, 146, -1.7, -0.62, -0.1); lay(389, 425, -1.75, -0.62, -0.1)
  for (const [a, b, z] of CREST) for (const [l0, l1] of [[1, 2.4], [-2.4, -1]]) strip(P.plank, thin(a, b, 14, 0.3), k(l0), k(l1), k(z), 0.16, true)
  // The outside of the way round after each.
  lay(156.5, 207, 0.62, 1.55, -0.45); lay(438, 474, 0.62, 1.55, -0.45); lay(474, 526, 0.62, 1.7, -0.2)
  lay(0, 5, -1.3, 1.3, -0.52); lay(729.6, 731.6, -1.3, 1.3, -0.52); lay(12, 21, -1.3, 1.3, -0.52)
  if (!fine) return
  handrail(P.sage, 118, 146, -1.65, k(-0.1)); handrail(P.sage, 118, 146, 1.65, k(-0.1), 0.8); handrail(P.sage, 389, 425, -1.7, k(-0.1))
  for (const [a, b, z] of CREST) for (const l of [2.35, -2.35]) { const u: Fn = (s) => z - DATUM - F[near(s)].p[2]; handrail(P.sage, a, b, l, u) }
  handrail(P.sage, 157, 207, 1.5, k(-0.45)); handrail(P.sage, 439, 474, 1.5, k(-0.45)); handrail(P.sage, 474, 526, 1.65, k(-0.2))
  handrail(P.timber, 1, 57, 1.3, k(-0.5))
}
/** The transfer table: gratings along both tracks and the steel beams it slides on, empty on the left. */
function transfer(P: Parts, fine: boolean) {
  const fr = thin(59, 75, 20, 0.5)
  for (const [l0, l1] of [[0.62, 1.25], [-1.48, -0.62], [-3.4, -2.75]]) strip(P.plank, fr, k(l0), k(l1), k(-0.4), 0.1)
  strip(P.plank, thin(71, 74.5, 9, 1), k(-2.7), k(1.3), k(-0.62), 0.14)
  const w = fine ? 0.24 : 0.36
  for (let s = 59.5; s < 75.5; s += fine ? 2.6 : 7.8) { const f = F[near(s)]; beam(P.sage, by(f, 1.2, -0.62), by(f, 4.9, -0.62), Z, w, w, true) }
  for (const s of [59.5, 67.3, 75]) { const f = F[near(s)], a = by(f, 4.6, -0.75); beam(P.timber, a, [a[0], a[1], 193.6 - DATUM - 0.4], across(f), fine ? 0.3 : 0.45) }
  { const a = by(F[near(59.5)], 4.6, -0.85), b = by(F[near(75)], 4.6, -0.85); beam(P.timber, a, b, Z, fine ? 0.3 : 0.45, fine ? 0.3 : 0.45, true) }
  if (fine) { handrail(P.sage, 59, 75, 1.2, k(-0.4)); handrail(P.sage, 59, 75, -3.35, k(-0.4)) }
}

// ----------------------------------------------- the tunnel and its roof --
const RISE = 2.95, GROUND: P2[] = [[624, 194.8], [630, 194.8], [636, 195.1], [648, 195], [660, 194.9], [666, 194.7], [672, 194.85], [684, 195], [696, 195.1], [702, 195.8], [708, 195.5], [716, 195]]
function tunnel(P: Parts, fine: boolean, below: boolean) {
  const far = 14, turn = fine ? 0.12 : 0.25, roof: Fn = (s) => F[near(s)].p[2] + RISE, g: Fn = (s) => lerp(GROUND, s) - 0.4, W = 2.05
  // Tin at the foot of the climb and by the station, rusted between.
  for (const [a, b, p] of [[656.5, 674.5, P.tin], [674.5, 697, P.rust], [697, 715, P.tin]] as [number, number, Part][]) strip(p, thin(a, b, far, turn), k(W), k(-W), k(RISE), 0.16)
  // Boarded to the ground on the west side, and on both while it is low.
  const top: Fn = (s) => roof(s) + DATUM - 0.1
  // By the station that side is sheeted with tin over the boards.
  const sheet: Fn = (s) => F[near(s)].p[2] + DATUM + 0.9
  fence(P.plank, thin(657, 690, far, turn), W - 0.15, g, top); fence(P.plank, thin(690, 715, far, turn), W - 0.15, g, sheet); fence(P.tin, thin(690, 715, far, turn), W - 0.15, sheet, top)
  fence(P.plank, thin(657, 670, far, turn), 0.15 - W, g, top)
  if (fine) fence(P.plank, thin(670, 715, far, turn), 0.15 - W, (s) => F[near(s)].p[2] + DATUM - 0.75, (s) => F[near(s)].p[2] + DATUM + 0.5)
  const w = fine ? 0.28 : 0.42
  for (let s = 670.5; s < 715; s += fine ? 3 : 6) {
    const f = F[near(s)], z0 = g(s) - DATUM
    for (const l of [W - 0.3, 0.15 - W]) { if (l > 0) continue; const a = by(f, l, RISE - 0.1); beam(P.timber, [a[0], a[1], z0], a, across(f), w) }
    if (fine) beam(P.timber, by(f, W - 0.2, -0.6), by(f, 0.2 - W, -0.6), Z, w)
  }
  // The portal: a roof slab that sinks into the ground behind it, boarded sides, dark inside.
  const PR: P2[] = [[626.2, 197.65], [632, 196.25], [638, 195.3]], fr = thin(626.2, 638, 3, 0.2), pz: Fn = (s) => lerp(PR, s)
  strip(P.plank, fr, k(1.95), k(-1.95), pz, 0.3, true)
  for (const l of [1.8, -1.8]) fence(P.plank, fr, l, (s) => Math.min(g(s), pz(s) - 0.4), (s) => pz(s) - 0.2, 0.25)
  const f0 = F[near(626.3)], c = (l: number, z: number): V3 => { const q = by(f0, l, 0); return [q[0], q[1], z - DATUM] }, b = fine ? 0.34 : 0.45
  for (const l of [1.8, -1.8]) beam(P.timber, c(l, 193.4), c(l, 197.5), across(f0), b)
  beam(P.timber, c(2.2, 197.45), c(-2.2, 197.45), Z, b, b, true)
  // The dark end stands where the train is already under the ground, and only over the ground; the below model's tunnel runs on.
  if (below) return
  const sb = fine ? 634 : 628.8, back = F[near(sb)], q = (l: number, z: number): V3 => { const v = by(back, l, 0); return [v[0], v[1], z - DATUM] }
  const [z0, z1] = [fine ? 194.8 : 194.4, pz(sb) - 0.2]
  poly(P.plank, [q(1.8, z0), q(-1.8, z0), q(-1.8, z1), q(1.8, z1)], mul(heading(back), -1))
}
/** The cutting in front of the portal: metres along the track and to the left, corner by corner. */
const PIT: P2[] = [[622.6, 1.9], [622.6, -1.9], [626, -1.9], [629.5, -1.9], [629.5, 1.9], [626, 1.9]]
function pit(P: Parts) {
  const bed: Fn = (s) => (s < 626.5 ? 193.7 : F[near(s)].p[2] + DATUM - 0.8), fr = thin(622.6, 657, 2.5, 0.2)
  strip(P.timber, thin(622.6, 662, 2.5, 0.2), k(1.9), k(-1.9), bed, 0.1, true)
  for (const l of [1.95, -1.95]) fence(P.plank, fr, l, (s) => bed(s) - 0.1, (s) => (s < 626.5 ? lerp(GROUND, s) + 0.05 : Math.max(lerp(GROUND, s), 195)), 0.1)
  // The end the track comes in over, and the dark lid of the tunnel.
  const a = F[near(622.6)], q = (l: number, z: number): V3 => { const v = by(a, l, 0); return [v[0], v[1], z - DATUM] }
  poly(P.plank, [q(1.9, 193.6), q(-1.9, 193.6), q(-1.9, 194.85), q(1.9, 194.85)], heading(a))
  strip(P.plank, thin(632.5, 657, 3, 0.2), k(1.9), k(-1.9), (s) => Math.min(195.2, F[near(s)].p[2] + DATUM + 2.6), 0.1, true)
}

// ------------------------------------------------------------- station -----
/** The station's own plan: `a` north along its east eave, `c` west of it, from that eave's south end. */
const A: P2 = [-0.379, 0.925], C: P2 = [-0.925, -0.379]
const st = (a: number, c: number, z: number) => M(21.9 + A[0] * a + C[0] * c, 20.45 + A[1] * a + C[1] * c, z)
const dirA: V3 = [...A, 0], dirC: V3 = [...C, 0]
function station(P: Parts, fine: boolean) {
  const G0 = 194.2
  /** A wall from one plan corner to the next with the heights of its top at both, and openings [from, to, bottom, top] in metres along it. */
  const wall = (p: Part, [a0, c0]: P2, [a1, c1]: P2, z0: number, t0: number, t1: number, out: V3, holes: [number, number, number, number][] = []) => {
    const L = Math.hypot(a1 - a0, c1 - c0), at = (x: number, z: number) => st(a0 + ((a1 - a0) * x) / L, c0 + ((c1 - c0) * x) / L, z), top = (x: number) => t0 + ((t1 - t0) * x) / L
    let x = 0
    const face = (u: number, v: number, b0: number, b1: number, t = b0, s = b1) => { if (v - u > 0.01) for (const n of [out, mul(out, -1)]) poly(p, [u, v].flatMap((e, i) => (i ? [at(e, t === b0 ? b0 : t), at(e, s)] : [at(e, b1), at(e, b0)])), n) }
    for (const [u, v, b, h] of holes) { face(x, u, z0, top(x), z0, top(u)); face(u, v, z0, b); face(u, v, h, top(u), h, top(v)); x = v }
    face(x, L, z0, top(x), z0, top(L))
  }
  const E = mul(dirC, -1), W = dirC, N = dirA, S = mul(dirA, -1)
  /** Where the track goes through a wall across it: metres from the east eave. */
  const door = (a: number) => { let best = 0, d = 9; F.forEach((f) => { const q = sub(f.p, st(a, 0, 0)), u = dot(q, dirA), c = dot(q, dirC); if (Math.abs(u) < d && c > 0 && c < 5) { d = Math.abs(u); best = c } }); return best }
  const dn = door(13.3), ds = door(0), H = 1.05
  // East: boards to the waist, open to the eave; the north shed is tin.
  wall(P.plank, [0, 0], [10.2, 0], G0, 199.75, 199.75, E)
  /** Tin above, boards below `z`. */
  const clad = (a: P2, b: P2, z: number, t0: number, t1: number, out: V3, hole: [number, number, number, number][] = []) => { wall(P.plank, a, b, G0, z, z, out, hole.map(([u, v, h]): [number, number, number, number] => [u, v, h, z])); wall(P.tin, a, b, z, t0, t1, out, hole.map(([u, v, , t]): [number, number, number, number] => [u, v, z, t])) }
  clad([10.2, 0], [13.3, 0], 197.5, 202.85, 201.4, E)
  clad([13.3, 0], [13.3, 5.7], 197.5, 201.4, 201.4, N, [[dn - H, dn + H, 197, 200.75]])
  clad([12.2, 5.7], [13.3, 5.7], 198.9, 201.9, 201.4, W)
  clad([12.2, 5.7], [12.2, 10.9], 198.9, 201.95, 200.8, N)
  // West and south: old boards, with the way in from the queue.
  wall(P.plank, [7, 10.9], [12.2, 10.9], G0, 200.8, 200.8, W, [[1.3, 3.2, 194.6, 197.4]])
  wall(P.plank, [7, 10.9], [7, 12.6], G0, 200.8, 200.5, N)
  wall(P.plank, [-3.1, 12.6], [7, 12.6], G0, 200.6, 200.6, W, [[2, 4, 195.6, 198.3], [6, 8, 199.2, 200.2]])
  wall(P.plank, [-3.1, 4.8], [-3.1, 6.6], G0, 201.75, 202.7, S); wall(P.plank, [-3.1, 6.6], [-3.1, 12.6], G0, 202.7, 200.6, S)
  wall(P.plank, [-3.1, 4.8], [0, 4.8], G0, 201.75, 201.75, E)
  wall(P.plank, [0, 0], [0, 4.8], G0, 201.4, 201.7, S, [[ds - H, ds + H, 197.2, 200.6]])
  // Roofs of corrugated tin, each with its edge.
  const sheet = (q: [number, number, number][], n: V3 = Z) => { const T = q.map((v) => st(...v)), B = T.map((v): V3 => [v[0], v[1], v[2] - 0.16]), m = mul(T.reduce((a, b) => add(a, b)), 1 / T.length); poly(P.tin, T, n); poly(P.tin, B, mul(n, -1)); T.forEach((v, i) => { const j = (i + 1) % T.length, o = cross(sub(T[j], v), Z); poly(P.tin, [v, T[j], B[j], B[i]], dot(o, sub(v, m)) > 0 ? o : mul(o, -1)) }) }
  sheet([[-0.35, -0.35, 201.5], [10.3, -0.35, 201.5], [10.3, 5.7, 202], [-0.35, 5.7, 201.95]])
  sheet([[10.1, -0.3, 203], [10.1, 5.9, 203], [13.65, 5.9, 201.45], [13.65, -0.3, 201.45]])
  wall(P.tin, [10.15, 0], [10.15, 5.8], 201.4, 202.9, 202.9, S)
  sheet([[7, 5.7, 202.1], [12.4, 5.7, 202.1], [12.4, 11.2, 200.9], [7, 11.2, 200.9]])
  sheet([[-3.4, 6.6, 202.85], [7.05, 6.6, 202.85], [7.05, 12.95, 200.65], [-3.4, 12.95, 200.65]])
  sheet([[-3.4, 4.5, 201.75], [7.05, 4.5, 201.75], [7.05, 6.6, 202.85], [-3.4, 6.6, 202.85]])
  wall(P.plank, [7, 5.2], [7, 6.6], 201.7, 202, 202.7, N); wall(P.plank, [7, 6.6], [7, 12.6], 200.5, 202.7, 200.6, N)
  // The platforms, with their yellow edges, and the posts along the open side.
  const plat = (c0: number, c1: number) => { const z = 198.75; slab(P.plank, st(6.6, (c0 + c1) / 2, z - 0.15), mul(dirA, 6.55), mul(dirC, (c1 - c0) / 2), [0, 0, 0.15]) }
  plat(0.05, ds - 0.8); plat(ds + 0.8, 4.7)
  if (fine) for (const c of [ds - 0.95, ds + 0.95]) slab(P.mustard, st(6.6, c, 198.76), mul(dirA, 6.5), mul(dirC, 0.13), [0, 0, 0.02], 'd')
  const w = fine ? 0.28 : 0.42
  for (const a of [0.15, 3.4, 6.8, 10.1]) beam(P.timber, st(a, 0.05, 194.2), st(a, 0.05, 201.4), dirC, w)
  beam(P.timber, st(0, 0.02, 199.8), st(10.1, 0.02, 199.8), Z, fine ? 0.2 : 0.3)
  if (fine) {
    for (const a of [0.15, 3.4, 6.8, 10.1]) for (const s of [1, -1]) if ((a > 1 || s > 0) && (a < 10 || s < 0)) beam(P.timber, st(a, 0.05, 200.5), st(a + s * 0.85, 0.05, 201.35), dirC, 0.18)
    // The doorway's heavy frame, with its corner braces.
    for (const s of [1, -1]) { beam(P.timber, st(13.35, dn + s * 1.15, 194.4), st(13.35, dn + s * 1.15, 201), dirC, 0.26); beam(P.timber, st(13.36, dn + s * 1.05, 199.95), st(13.36, dn + s * 0.4, 200.65), dirA, 0.2) }
    beam(P.timber, st(13.36, dn - 1.3, 200.75), st(13.36, dn + 1.3, 200.75), Z, 0.26, 0.26, true)
  }
  // The dark glass shaft at the north-east corner: five storeys in a brown frame.
  const sa = [11.75, 13.25], sc = [-1.75, -0.1], z0 = 194, z1 = 201.35, box = (p: Part, m: number, a: number, b: number) => slab(p, st((sa[0] + sa[1]) / 2, (sc[0] + sc[1]) / 2, (a + b) / 2), mul(dirA, (sa[1] - sa[0]) / 2 - m), mul(dirC, (sc[1] - sc[0]) / 2 - m), [0, 0, (b - a) / 2])
  box(fine ? P.glass : P.plank, 0.06, z0, z1 - 0.1)
  const e = fine ? 0.14 : 0.24
  for (const a of sa) for (const c of sc) beam(P.plank, st(a, c, z0), st(a, c, z1), dirC, e)
  for (const z of fine ? [195.8, 197.2, 198.6, 200, z1 - 0.07] : [197.2, z1 - 0.1]) for (const [p, q] of [[[sa[0], sc[0]], [sa[1], sc[0]]], [[sa[1], sc[0]], [sa[1], sc[1]]], [[sa[0], sc[0]], [sa[0], sc[1]]]] as [P2, P2][]) beam(P.plank, st(...p, z), st(...q, z), Z, e)
  box(P.plank, -0.05, z1 - 0.05, z1 + 0.08)
}
/** The timber ramp from the platform down to the queue's level, and the shelter in the loop. */
function ramps(P: Parts, fine: boolean) {
  const R: [number, number, number][] = [[23.3, 20.6, 198.7], [20.65, 31.4, 197.35], [21.4, 32.6, 197.2], [27.9, 40.2, 196.2], [27, 41.2, 196.1], [25.9, 41, 196], [19.6, 35.9, 194.6]], w = 0.95
  const side = R.map((q, i) => { const a = R[Math.max(0, i - 1)], b = R[Math.min(R.length - 1, i + 1)], d = unit([b[0] - a[0], b[1] - a[1], 0]); return [-d[1], d[0], 0] as V3 })
  for (let i = 0; i + 1 < R.length; i++) {
    const a = M(...R[i]), b = M(...R[i + 1]), l = side[i], m = side[i + 1], q = (p: V3, n: V3, s: number, z: number) => add(add(p, mul(n, s * w)), [0, 0, z])
    poly(P.plank, [q(a, l, 1, 0), q(a, l, -1, 0), q(b, m, -1, 0)], Z); poly(P.plank, [q(a, l, 1, 0), q(b, m, -1, 0), q(b, m, 1, 0)], Z)
    poly(P.plank, [q(a, l, 1, -0.2), q(a, l, -1, -0.2), q(b, m, -1, -0.2)], [0, 0, -1]); poly(P.plank, [q(a, l, 1, -0.2), q(b, m, -1, -0.2), q(b, m, 1, -0.2)], [0, 0, -1])
    // Boarded balustrades with a pale rail, as in the photo.
    for (const s of [1, -1]) { for (const n of [1, -1]) poly(P.plank, [q(a, l, s, -0.25), q(b, m, s, -0.25), q(b, m, s, 0.95), q(a, l, s, 0.95)], mul(l, n)); beam(P.timber, q(a, l, s, 1), q(b, m, s, 1), Z, fine ? 0.16 : 0.26) }
    const n = Math.max(1, Math.round(Math.hypot(...sub(b, a)) / (fine ? 3 : 6)))
    for (let e = 0; e < n; e++) for (const s of [1, -1]) { const c = add(mul(a, 1 - e / n), mul(b, e / n)), v = add(c, mul(l, s * w * 0.9)), g = (R[i][1] > 34 ? 193.6 : 194.3) - DATUM - 0.2; if (v[2] - g > 1) beam(P.timber, [v[0], v[1], g], v, l, fine ? 0.24 : 0.4) }
  }
  // A square shelter with a hipped tin roof.
  const c = M(29.5, 46.1, 0), u: V3 = [0.79, 0.61, 0], v: V3 = [-0.61, 0.79, 0], K = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => add(mul(u, a), mul(v, b))), apex: V3 = [c[0], c[1], 197.35 - DATUM]
  K.forEach((q, i) => { const n = K[(i + 1) % 4], e = (d: V3, r: number, z: number): V3 => [c[0] + d[0] * r, c[1] + d[1] * r, z - DATUM]; poly(P.tin, [e(q, 2, 196.35), e(n, 2, 196.35), apex], add(add(q, n), [0, 0, 1.5])); poly(P.plank, [e(q, 2, 196.35), e(n, 2, 196.35), [c[0], c[1], 196.35 - DATUM]], [0, 0, -1]); beam(P.timber, e(q, 1.7, 193.5), e(q, 1.7, 196.35), u, fine ? 0.22 : 0.36) })
}

// ---------------------------------------------- the entry: sign, engine ----
/** The board in the photo's pixels (F 4187449908, cropped and doubled): its corners, clockwise from the top left. */
const BOARD: P2[] = [[45, 15], [1400, 35], [1370, 870], [10, 835]], WIDE = 3.15, HIGH = 1.92, SIGN: V3 = [3.95, 27.95, 197.95]
const GOLD: P2[][] = [
  [[185, 385], [190, 338], [152, 342], [112, 388], [102, 612], [124, 618], [180, 562], [184, 482], [150, 500]],
  [[250, 302], [296, 272], [315, 300], [308, 455], [262, 505], [243, 480], [250, 302]],
  [[385, 235], [372, 445], [432, 424]],
  [[485, 208], [525, 210], [530, 240], [520, 360], [474, 398], [485, 208]],
  [[590, 378], [600, 182], [648, 175], [662, 200], [655, 262], [597, 282]], [[638, 272], [655, 362]],
  [[715, 165], [712, 318], [745, 342], [776, 316], [778, 150]],
  [[880, 162], [868, 142], [836, 152], [825, 192], [870, 260], [872, 310], [850, 335], [815, 336]],
  [[938, 140], [935, 332]], [[1015, 134], [1015, 332]], [[938, 238], [1015, 236]],
  [[1132, 135], [1080, 135], [1080, 326], [1132, 326]], [[1080, 230], [1122, 230]],
  [[1190, 328], [1190, 135], [1244, 138], [1262, 166], [1256, 215], [1190, 238]], [[1236, 234], [1256, 328]],
]
const CAPS: Record<string, P2[][]> = {
  S: [[[1, 0.9], [0.5, 1], [0.1, 0.78], [0.85, 0.35], [0.5, 0], [0, 0.1]]], E: [[[1, 1], [0, 1], [0, 0], [1, 0]], [[0, 0.5], [0.8, 0.5]]], T: [[[0, 1], [1, 1]], [[0.5, 1], [0.5, 0]]], H: [[[0, 1], [0, 0]], [[1, 1], [1, 0]], [[0, 0.5], [1, 0.5]]],
  C: [[[1, 0.85], [0.6, 1], [0.1, 0.8], [0, 0.4], [0.3, 0.03], [1, 0.1]]], A: [[[0, 0], [0.5, 1], [1, 0]], [[0.2, 0.33], [0.8, 0.33]]], R: [[[0, 0], [0, 1], [0.7, 1], [0.95, 0.75], [0.7, 0.45], [0, 0.45]], [[0.55, 0.45], [1, 0]]],
  O: [[[0.5, 1], [0.05, 0.75], [0.05, 0.25], [0.5, 0], [0.95, 0.25], [0.95, 0.75], [0.5, 1]]], L: [[[0, 1], [0, 0], [1, 0]]], I: [[[0.5, 1], [0.5, 0]]], N: [[[0, 0], [0, 1], [1, 0], [1, 1]]],
}
function sign(P: Parts, fine: boolean) {
  // The reader's right is west by south-west; the board hangs a little askew.
  const r = unit([-0.905, -0.425, -0.05]), n = unit(cross(r, Z)), out: V3 = n[1] > 0 ? n : mul(n, -1), v = unit(cross(out, r)), up: V3 = v[2] > 0 ? v : mul(v, -1), c = M(...SIGN)
  const at = (u: number, h: number, w: number) => add(c, add(add(mul(r, u), mul(up, h)), mul(out, w)))
  /** A pixel of the photo on the board, 0..1 across and up. */
  const px = ([x, y]: P2): Pt => {
    let a = 0.5, b = 0.5
    for (let i = 0; i < 6; i++) { const [p, q, s, t] = BOARD, e = [0, 1].map((m) => (1 - a) * (1 - b) * p[m] + a * (1 - b) * q[m] + a * b * s[m] + (1 - a) * b * t[m]); a += (x - e[0]) / 1355; b += (y - e[1]) / 828 }
    return [(a - 0.5) * WIDE, (0.5 - b) * HIGH]
  }
  const face = (p: Part, q: P2[], w: number) => poly(p, q.map(px).map(([a, b]) => at(a, b, w)), out)
  slab(P.cream, at(0, 0, 0), mul(r, WIDE / 2), mul(up, HIGH / 2), mul(out, 0.07))
  face(P.indigo, [[78, 55], [1362, 74], [1348, 480], [52, 470]], 0.08); face(fine ? P.mustard : P.timber, [[50, 480], [1348, 480], [1332, 832], [26, 790]], 0.08)
  // The sun, and the orange streamliner below on the right.
  const SUN = Array.from({ length: 9 }, (_, i): P2 => [530 + 330 * Math.cos((Math.PI * i) / 8), 480 - 365 * Math.sin((Math.PI * i) / 8)])
  face(P.rust, SUN, 0.084)
  if (fine) { face(P.mustard, [[240, 480], [860, 400], [860, 482], [240, 482]], 0.088); face(P.rust, [[510, 740], [905, 455], [1060, 425], [1210, 455], [1310, 580], [1332, 832], [900, 818], [480, 802]], 0.084) }
  const word = (p: Part, width: number, w: number, dx = 0, dy = 0) => strokes(p, GOLD.map((q) => q.map(([x, y]) => px([x + dx, y + dy]))), { width, depth: 0.012, place: (a, b, d) => at(a, b, w + d), flat: true })
  const U = WIDE / 1355
  if (fine) { word(P.rust, 50 * U, 0.09, 26, 38); word(P.plank, 48 * U, 0.095, 30, 12) }
  word(P.cream, (fine ? 40 : 46) * U, 0.105)
  if (fine) {
    const Q: P2[][] = []
    let x = 332
    for (const ch of 'SEE THE CAROLINAS') { if (ch === ' ') { x += 30; continue } const w = ch === 'I' ? 14 : 40, y = 610 + ((x - 330) * 22) / 940; for (const p of CAPS[ch]) Q.push(p.map(([a, b]) => [x + a * w, y - b * 58])); x += w + 20.5 }
    strokes(P.indigo, Q.map((p) => p.map(px)), { width: 13 * U, depth: 0.012, place: (a, b, d) => at(a, b, 0.09 + d), flat: true })
    // "Ride the", in script.
    const S: P2[][] = [[[108, 215], [165, 105]], [[80, 150], [150, 100], [195, 110], [180, 145], [130, 160], [180, 190], [200, 170]], [[208, 145], [195, 180], [215, 180]], [[245, 140], [220, 160], [235, 175], [275, 75], [250, 165], [262, 165]], [[270, 150], [300, 115], [275, 120], [270, 150], [305, 135]], [[245, 175], [215, 250]], [[215, 205], [260, 195]], [[270, 180], [240, 245], [270, 210], [268, 240]], [[285, 225], [305, 195], [285, 205], [285, 230], [320, 215]]]
    strokes(P.cream, S.map((p) => p.map(px)), { width: 10 * U, depth: 0.012, place: (a, b, d) => at(a, b, 0.09 + d), flat: true })
  }
  // Two old posts lashed to two beams.
  const w = fine ? 0.3 : 0.42, flat = unit([r[0], r[1], 0])
  for (const s of [-1, 1]) {
    const q = add(c, mul(flat, s * 2.55)), g = (s < 0 ? 195 : 194.7) - DATUM - 0.4
    beam(P.timber, [q[0], q[1], g], [q[0], q[1], 198.75 - DATUM], flat, w, w, true)
    // A shade lamp on each side of the board.
    const l = add(add(c, mul(flat, s * 2)), add(mul(out, 0.35), [0, 0, 0.35]))
    if (fine) { tube(P.plank, [add(l, [0, 0, 0.42]), l, sub(l, [0, 0, 0.16])], [0.06, 0.1, 0.3], 8, true); slab(P.lamp, sub(l, [0, 0, 0.21]), [0.1, 0, 0], [0, 0.1, 0], [0, 0, 0.05]) }
  }
  for (const h of [0.55, -0.55]) beam(P.timber, add(add(c, mul(out, -0.18)), add(mul(flat, -2.85), [0, 0, h])), add(add(c, mul(out, -0.18)), add(mul(flat, 2.85), [0, 0, h])), Z, fine ? 0.2 : 0.3, fine ? 0.2 : 0.3, true)
}
/** The old Case portable steam engine and the mine's headframe on the bank south of the station. */
function mine(P: Parts, fine: boolean) {
  const d = unit([0.4, 0.92, 0]), l: V3 = [-d[1], d[0], 0], c = M(12.2, 10.7, 197.7), at = (a: number, b: number, z: number) => add(c, add(add(mul(d, a), mul(l, b)), [0, 0, z])), n = fine ? 10 : 6
  const disc = (a: number, b: number, z: number, r: number, w: number) => {
    // A spoked iron wheel: a rim, seen from both sides, and its spokes.
    if (!fine) { tube(P.rust, [at(a, b - w / 2, z), at(a, b + w / 2, z)], [r, r], 8, 'both'); return }
    const N = 12, q = (i: number, e: number, s: number) => at(a + Math.cos((2 * Math.PI * i) / N) * e, b + (s * w) / 2, z + Math.sin((2 * Math.PI * i) / N) * e), i0 = r - 0.09
    for (let i = 0; i < N; i++) {
      const m = sub(q(i + 0.5, r, 0), at(a, b, z))
      poly(P.rust, [q(i, r, 1), q(i + 1, r, 1), q(i + 1, r, -1), q(i, r, -1)], m); poly(P.rust, [q(i, i0, 1), q(i + 1, i0, 1), q(i + 1, i0, -1), q(i, i0, -1)], mul(m, -1))
      for (const s of [1, -1]) poly(P.rust, [q(i, r, s), q(i + 1, r, s), q(i + 1, i0, s), q(i, i0, s)], mul(l, s))
    }
    for (let i = 0; i < 4; i++) { const t = (Math.PI * i) / 4, v = add(mul(d, Math.cos(t) * i0), [0, 0, Math.sin(t) * i0]); rod(P.rust, sub(at(a, b, z), v), add(at(a, b, z), v), 0.09) }
  }
  slab(P.tin, at(-1.5, 0, 1.25), mul(d, 0.45), mul(l, 0.55), [0, 0, 0.85])
  slab(P.plank, at(-1.6, 0, 0.1), mul(d, 0.4), mul(l, 0.42), [0, 0, 0.42])
  tube(P.tin, [at(-1.1, 0, 1.45), at(1.6, 0, 1.45)], [0.45, 0.45], n, true); tube(P.tin, [at(1.55, 0, 1.45), at(2.15, 0, 1.45)], [0.52, 0.52], n, 'both')
  tube(P.tin, [at(1.85, 0, 1.9), at(1.85, 0, 2.95)], [0.17, 0.24], n, true)
  slab(P.sage, at(-1.1, 0, 2.2), mul(d, 0.85), mul(l, 0.42), [0, 0, 0.13]); tube(P.sage, [at(-0.3, 0.3, 2.15), at(0.8, 0.3, 2.15)], [0.16, 0.16], 6, 'both')
  disc(-1.1, 0.62, 2.35, 0.55, 0.14)
  if (fine) for (const [a, b] of [[-1.4, 0.85], [-1.4, -0.85], [1.7, 0.75], [1.7, -0.75]]) slab(P.timber, at(a, b, -0.42), mul(d, 0.3), mul(l, 0.2), [0, 0, 0.4], 'd')
  for (const s of [1, -1]) { disc(-1.4, s * 0.85, 0.75, 0.85, 0.26); disc(1.7, s * 0.75, 0.42, 0.55, 0.2) }
  // The headframe: four leaning posts, girts and crosses.
  const h = unit([0.33, 0.94, 0]), e: V3 = [-h[1], h[0], 0], q = M(9.6, 11.2, 197.2), w = fine ? 0.27 : 0.42, K: P2[] = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
  const leg = ([a, b]: P2, z: number) => { const r = 1.2 - 0.05 * z; return add(q, add(add(mul(h, a * r), mul(e, b * r)), [0, 0, z])) }
  K.forEach((a, i) => {
    const b = K[(i + 1) % 4]
    beam(P.timber, leg(a, -0.6), leg(a, 6.5), h, w, w, true)
    for (const z of fine ? [2.2, 4.3, 6.3] : [3.2, 6.2]) beam(P.timber, leg(a, z), leg(b, z), Z, w * 0.85)
    for (const [z0, z1] of fine ? [[0.2, 2.1], [2.3, 4.2], [4.4, 6.2]] : [[0.3, 3]]) { beam(P.timber, leg(a, z0), leg(b, z1), h, w * 0.7); if (fine) rod(P.timber, leg(b, z0), leg(a, z1), w * 0.7) }
  })
  if (fine) tube(P.plank, [add(q, add(mul(e, -0.12), [0, 0, 6.75])), add(q, add(mul(e, 0.12), [0, 0, 6.75]))], [0.6, 0.6], 12, 'both')
}

// --------------------------------------------------------------- build -----
/** Only the sign, west of everything else, is lit, not the platforms' yellow edges. */
const lit = { floodlight: (p: V3) => (p[0] < -60 ? 0.7 : 0) }
const MATS = {
  sage: finish('goldrusher-sage', 0x9ba690), timber: finish('goldrusher-timber', 0x9c8a73), plank: finish('goldrusher-plank', 0x6e5c4e), tin: finish('goldrusher-tin', 0xc6cacb), rust: finish('goldrusher-rust', 0xb56a4d),
  cream: { ...finish('goldrusher-cream', 0xf3ecd2), ...lit }, indigo: { ...finish('goldrusher-indigo', 0x5f69a6), ...lit }, mustard: { ...finish('goldrusher-mustard', 0xc9bd47), ...lit }, glass: finish('glass', 0x4a4348), lamp: finish('lamp', 0x5b5148),
}
const RED = finish('goldrusher-red', 0xc4302b), IRON = finish('goldrusher-iron', 0x2c2b2d)
/** Metres from one car to the next. */
const PITCH = 3.15
/**
 * The train: a locomotive with two rows behind its cab, then cars of three rows:
 * red boards edged in black between the rows, dark wood along their tops,
 * yellow lap bars. x forward, y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const make = (engine: boolean): CarParts => {
    const red = new Part(), iron = new Part(), wood = new Part(), brass = new Part(), end = engine ? 2 : 1.45
    slab(iron, [(end - 1.48) / 2, 0, 0.38], [(end + 1.48) / 2, 0, 0], [0, 0.52, 0], [0, 0, 0.12])
    for (const x of [1, -1]) for (const s of [1, -1]) slab(iron, [x, s * (GAUGE / 2 + 0.02), 0.13], [0.17, 0, 0], [0, 0.05, 0], [0, 0, 0.14], 'dD')
    // The tub, its benches, and a board behind and before every row.
    slab(red, [engine ? -0.47 : -0.05, 0, 0.67], [engine ? 0.98 : 1.4, 0, 0], [0, 0.56, 0], [0, 0, 0.17], 'd')
    slab(iron, [engine ? -0.47 : -0.05, 0, 0.85], [engine ? 0.9 : 1.32, 0, 0], [0, 0.46, 0], [0, 0, 0.03], 'd')
    for (const [x, w] of (engine ? [[-1.26, 0.18], [-0.42, 0.18], [0.42, 0.18]] : [[-1.26, 0.18], [-0.42, 0.18], [0.42, 0.18], [1.18, 0.26]]) as P2[]) {
      slab(red, [x - 0.02, 0, 1.1], [w, 0, 0], [0, 0.57, 0], [-0.05, 0, 0.27], 'dD')
      slab(x === 0.42 && engine ? iron : wood, [x - 0.08, 0, 1.42], [w + 0.02, 0, 0], [0, 0.59, 0], [0, 0, 0.05])
      if (x > -1) tube(brass, [[x - w - 0.12, 0.42, 1.06], [x - w - 0.12, -0.42, 1.06]], [0.045, 0.045], 3)
    }
    if (engine) {
      slab(iron, [1.3, 0, 0.6], [0.7, 0, 0], [0, 0.4, 0], [0, 0, 0.1], 'd')
      tube(red, [[0.6, 0, 1.06], [1.72, 0, 1.06]], [0.41, 0.41], 10)
      for (const x of [0.95, 1.68]) tube(iron, [[x, 0, 1.06], [x + 0.09, 0, 1.06]], [0.445, 0.445], 10, 'both')
      tube(red, [[1.7, 0, 1.06], [1.82, 0, 1.06]], [0.32, 0.27], 8, true)
      tube(brass, [[1.8, 0, 1.06], [1.86, 0, 1.06]], [0.11, 0.11], 6, true)
      tube(red, [[1.4, 0, 1.4], [1.4, 0, 1.56], [1.4, 0, 1.64], [1.4, 0, 1.72]], [0.15, 0.11, 0.38, 0.17], 8, true)
      tube(brass, [[1.62, 0, 1.52], [1.86, 0, 1.52]], [0.12, 0.14], 7, true)
      slab(iron, [2.05, 0, 0.32], [0.1, 0, 0], [0, 0.5, 0], [-0.05, 0, 0.17])
    }
    return [{ part: red, material: RED }, { part: iron, material: IRON }, { part: wood, material: MATS.plank }, { part: brass, material: MATS.mustard }]
  }
  const car = make(false)
  return [make(true), car, car, car, car]
}

if (import.meta.main) {
  report(F, near(427), near(118), [0.012, 0.0004]); report(F, near(148), near(389), [0.012, 0.0004])
  const top = F.reduce((a, b) => (b.p[2] > a.p[2] ? b : a))
  console.log(`crest ${(top.p[2] + DATUM).toFixed(2)} NAVD88 at s ${top.s.toFixed(0)}`)
  for (const level of ['', '.detail', '.below']) {
    const fine = level !== '', below = level === '.below', P = Object.fromEntries(PARTS.map((q) => [q, new Part()])) as Parts
    afar = !fine
    track(P, fine, below); bents(P, fine); trench(P, fine); walkways(P, fine); transfer(P, fine); tunnel(P, fine, below); station(P, fine); ramps(P, fine); sign(P, fine); mine(P, fine)
    if (below) pit(P)
    const parts = PARTS.filter((q) => P[q].triangles).map((q) => ({ part: P[q], material: MATS[q] }))
    for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = Math.max(0, part.pos[i])
    const run = fine ? train(F, trainCars(), {
      start: 719.6, lift: LIFTS[0][0], crest: 150, brake: 684, creep: 3.6, chain: 2.5, losses: [0.016, 0.0004], dwell: 10,
      drives: [{ from: 389, to: 393, speed: 2.5 }, { from: 393, to: 428, speed: 2.5 }, { from: 440, to: 460, speed: 3 }],
    }, { pitch: PITCH, base: 2, off: 0.05, twist: 1.5 }) : undefined
    if (run) console.log(run.report)
    const glb = writeGlb('Carolina Goldrusher', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 12.8, trackLength: 732 }, run)
    console.log(`${level || 'low'}: ${parts.reduce((s, q) => s + q.part.triangles, 0)} triangles, ${glb.length} bytes; ${parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', ')}`)
    await Bun.write(new URL(`../models/carowinds-carolina-goldrusher${level}.glb`, import.meta.url).pathname, glb)
  }
  console.log('opening', JSON.stringify([PIT.map(([s, l]) => { const q = by(F[near(s)], l, 0); return [q[0], -q[1]].map((v) => Math.round(v * 100) / 100) })]))
}
