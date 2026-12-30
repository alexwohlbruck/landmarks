/**
 * Incredicoaster (California Screamin' until 2018), Pixar Pier, Disney
 * California Adventure, Anaheim: procedural, CC0-1.0.
 * bun generators/dlr-incredicoaster.ts   (REPORT=1 for counts and the energy check)
 * Writes models/dlr-incredicoaster.glb and .detail.glb.
 *
 * A launched steel looper by Intamin, designed by Werner Stengel, opened 8 February 2001 and
 * dressed as a wooden pier coaster; rethemed for Pixar Pier on 23 June 2018. The track is not built
 * from a list of elements but from its measured centreline (ROWS).
 *
 * Frame: x east, y north, z up, metres about the catalog's anchor, 111,319.49 m to a degree of
 * latitude; bearing 0. Heights in the data are NAVD88; DATUM is y = 0. The pier (39.6 m) and the lagoon
 * are the map's; every foot runs on under them.
 *
 * MEASURED in USGS 3DEP lidar (public domain), CA_CaliforniaGaps_B23, tile 11SMT414740, flown
 * 10 November 2023, 8 returns per m2:
 * - the rail tops every 3 m, plan to about 0.2 m and height to about 0.15 m, the bank to about 6 degrees;
 * - the three tubes (radius 2.42 m, their crowns 2.9 m over the rails) and where they begin and end;
 * - the vertical loop, its rails' top 23 m over the pier, the way out 3 m south of the way in, and its raking legs;
 * - the trestle: how far its two frames stand from the track (FRAMES), bents 10 ft and ledgers 12 ft apart;
 * - the plate behind the loop (radius 8.2 m), the station's roofs, the queue's shades, the canopy, the arch.
 * Crest of the lift: rails 36.5 m over the pier (published 120 ft, 36.6 m).
 * PUBLISHED (Wikipedia, RCDB 731): 6,072 ft (1,851 m), 55 mph, 108 ft drop, six cars of four.
 * The drop measures 32.7 m (108 ft). The measured circuit is 1,658 m long, a tenth less than published; it closes with
 * no stretch missing, and OSM's line agrees. What the published length counts besides is not known.
 *
 * ESTIMATED: the track under roofs (the station, the turn behind the maintenance shed) and the foot of the last
 * spiral, hidden in the frame of the turn above it: plan from OSM and the frame, heights drawn evenly between
 * what is seen. Where exactly the single columns over Midway Mania stand (every 11.5 m, after the photos; the
 * lidar shows only a few). Which frames the two crossing trestles share: members in a train's way are left out. The
 * platforms' height, the operators' booth, the inside of the station.
 *
 * PHOTOS: Wikimedia Commons (C), Flickr (F). Cameras of the first three were solved from the measured track.
 *   C "View of Incredicoaster and Pixar Pal-A-Round (Disney California Adventure Park) July 2023 (2).JPG", Benoit Prieur, CC0
 *   C "Pixar Pier (31653565838).jpg", Mignon Pelletier, 2018, CC BY-SA 2.0: the plate, the lift's cage
 *   C "Incredicoaster 1.jpg", Jeremy Thompson, 2020, CC BY 2.0: by night; the tubes' rings, the plate's lettering
 *   C "Incredicoaster Front Entrance.jpg", Jeremy Thompson, 2019, CC BY 2.0: the sign, traced from it
 *   C "Disney California Adventure (51240588787).jpg", Jeremy Thompson, 2021, CC BY 2.0: trestle, walkways, train
 *   C "IncrediCoaster.jpg", "IncrediCoaster station.jpg", Jeremy Thompson, 2021, CC BY 2.0: way out of the station, cars
 *   C "Incredicoaster 2 2023-06-03.jpeg", FASTILY, CC BY-SA 4.0: the launch, still blue
 *   C "Ride Loading Area.jpg", Fuquaboy, 2018, CC BY-SA 4.0: the station's roof
 *   F 46839083982, 31949681967, 46890981631, 46891002401, 33015721238 (2019) and 49594592482 (2020), Jeremy Thompson,
 *     CC BY 2.0: the arch; the train's nose; columns and gold blades; the platforms; the trestle; valance bulbs by night
 * AERIAL: USGS NAIP (public domain). OpenStreetMap (ODbL): order and direction of the track, roof outlines.
 * TODAY: the newest open photos of the ride are of July 2023. News (look-only) reports a routine closure in January
 * 2026 and no new theme; if it was repainted then, the colours here are the older ones.
 *
 * SIGNS (beyond STYLE.md "Famous signs", as the coaster rework asks): INCREDICOASTER with the family over it, the
 * baby on its second O, PIXAR PIER over its ball on the plate, the i on the arch. The small signs, the station's
 * mural and the faces painted on the arch are left out: the arch has only their broad colours.
 * NIGHT: a ring glows at every joint of the tubes, the plate is lit from its rim, bulbs run round it and along
 * the valances. The blue wash on part of the trestle is left out: the map's floodlight is white.
 * NOTHING HERE is bare metal: everything is painted. No glazing is large enough to draw.
 * LEFT OUT: the train shed and its sidings, planting, rocks, fences, water jets, lamp posts, string lights.
 *
 * The close-up model moves (STYLE.md, "Animation"): one of the ride's trains, six cars of four, runs the
 * measured track in a loop of about 3 min, empty. Launch, lift and the four block brakes are drives; between
 * them it follows the energy check. The stop, the brakes' and the lift's pace are estimates. Frame 0 has it in the station.
 */
import { clip, cutout, measured, report } from './carowinds-fury-325'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { add, clearOf, dot, mul, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

/** NAVD88 height of y = 0: 0.3 m under the lowest map ground of the site, the bed of the lagoon. */
const DATUM = 37.72
const M = (x: number, y: number, z: number): V3 => [x, y, z - DATUM]
/** The ground the ride stands on, in model metres; the feet run on SUNK under it: the map's ground is smoother, up to a metre lower beside the lagoon and in the bowl of the east turn. */
const GROUND = 39.6 - DATUM, SUNK = 1.4

// The rail tops every 3 m from the station's north end in the direction of travel: x, y, z (NAVD88), bank (positive leans left).
const ROWS = [
  122.66, .71, 39.6, 0, 124.04, 3.37, 39.6, 0, 125.08, 6.18, 39.6, 0, 125.9, 9.06, 39.6, 0, 126.26, 12.03, 39.6, 0, 125.73, 14.97, 39.6, 0, 124.01,
  17.38, 39.6, 0, 121.32, 18.63, 39.6, 0, 118.34, 18.78, 39.6, 0, 115.36, 18.43, 39.6, 0, 112.39, 18, 39.6, 0, 109.42, 17.64, 39.6, 0, 106.43, 17.31,
  39.6, 0, 103.45, 17, 39.6, 0, 100.47, 16.67, 39.6, 0, 97.5, 16.33, 39.6, 0, 94.52, 15.97, 39.6, 0, 91.54, 15.61, 39.6, 0, 88.57, 15.25, 39.6, 0,
  85.59, 14.89, 39.6, 0, 82.61, 14.53, 39.61, 0, 79.64, 14.17, 39.61, 0, 76.66, 13.81, 39.61, 0, 73.69, 13.45, 39.61, 0, 70.71, 13.09, 39.61, 0, 67.73,
  12.73, 39.61, 0, 64.76, 12.36, 39.61, 0, 61.78, 12, 39.61, 0, 58.8, 11.64, 39.61, 0, 55.83, 11.28, 39.61, 0, 52.85, 10.91, 39.61, 0, 49.88, 10.55,
  39.61, 0, 46.9, 10.19, 39.61, 0, 43.93, 9.82, 39.61, 0, 40.95, 9.46, 39.61, 0, 37.97, 9.1, 39.62, 0, 35, 8.74, 39.62, 0, 32.02, 8.38, 39.62, 0,
  29.04, 8.02, 39.62, 0, 26.07, 7.66, 39.62, 0, 23.09, 7.3, 39.61, 0, 20.12, 6.94, 39.6, 0, 17.14, 6.58, 39.63, 0, 14.17, 6.22, 39.74, 0, 11.2, 5.86,
  39.98, 0, 8.25, 5.49, 40.4, 0, 5.35, 5.12, 41.04, 0, 2.51, 4.75, 41.92, 0, -.25, 4.38, 43.03, 0, -2.9, 4.02, 44.38, 0, -5.47, 3.66, 45.89, 0, -7.99,
  3.31, 47.46, 0, -10.51, 2.97, 49.06, 0, -13.03, 2.66, 50.65, 0, -15.55, 2.34, 52.24, 0, -18.08, 2.04, 53.82, 0, -20.6, 1.75, 55.42, 0, -23.11, 1.46,
  57.04, 0, -25.62, 1.17, 58.65, 0, -28.13, .88, 60.26, 0, -30.65, .57, 61.86, 0, -33.22, .27, 63.37, 0, -35.91, -.05, 64.64, 0, -38.76, -.39, 65.51,
  0, -41.71, -.76, 65.79, 0, -44.66, -1.13, 65.4, 0, -47.47, -1.46, 64.44, 0, -50.13, -1.76, 63.09, 0, -52.66, -2.05, 61.51, 0, -55.12, -2.33, 59.82,
  0, -57.54, -2.62, 58.08, 0, -59.95, -2.91, 56.31, 0, -62.35, -3.17, 54.53, 0, -64.75, -3.4, 52.75, 0, -67.2, -3.63, 51.04, 0, -69.73, -3.92, 49.46,
  -2, -72.34, -4.26, 48.03, -4, -75.03, -4.6, 46.76, -8, -77.82, -4.87, 45.68, -11, -80.69, -5.03, 44.83, -13, -83.63, -5.04, 44.24, -15, -86.6, -4.85,
  43.91, -17, -89.56, -4.41, 43.85, -18, -92.47, -3.73, 44.08, -18, -95.29, -2.84, 44.56, -19, -97.99, -1.75, 45.27, -19, -100.52, -.46, 46.21, -19,
  -102.87, .99, 47.37, -19, -105.04, 2.54, 48.75, -20, -107.03, 4.18, 50.27, -20, -108.88, 5.91, 51.88, -20, -110.59, 7.74, 53.52, -21, -112.17, 9.71,
  55.14, -22, -113.59, 11.89, 56.63, -23, -114.84, 14.3, 57.88, -22, -115.91, 16.94, 58.82, -20, -116.78, 19.74, 59.42, -17, -117.44, 22.65, 59.71,
  -13, -118, 25.59, 59.73, -8, -118.51, 28.54, 59.63, -3, -118.97, 31.5, 59.52, 0, -119.41, 34.47, 59.42, 1, -119.96, 37.41, 59.31, 1, -120.66, 40.32,
  59.13, 1, -121.45, 43.21, 58.92, -1, -122.24, 46.09, 58.71, -4, -123.04, 48.98, 58.56, -8, -123.82, 51.87, 58.45, -12, -124.43, 54.8, 58.29, -15,
  -124.69, 57.77, 58, -18, -124.5, 60.73, 57.6, -20, -123.85, 63.62, 57.18, -22, -122.77, 66.39, 56.82, -23, -121.3, 68.99, 56.58, -24, -119.5, 71.38,
  56.45, -24, -117.38, 73.49, 56.37, -25, -114.98, 75.28, 56.31, -25, -112.34, 76.71, 56.26, -25, -109.53, 77.72, 56.21, -25, -106.59, 78.29, 56.15,
  -26, -103.6, 78.37, 56.08, -26, -100.63, 78, 56.02, -27, -97.74, 77.19, 55.96, -28, -95.01, 75.97, 55.92, -29, -92.48, 74.36, 55.88, -31, -90.23,
  72.4, 55.76, -32, -88.3, 70.12, 55.49, -34, -86.74, 67.6, 55.05, -35, -85.59, 64.92, 54.41, -35, -84.84, 62.13, 53.6, -35, -84.48, 59.3, 52.68, -34,
  -84.5, 56.47, 51.7, -32, -84.91, 53.67, 50.71, -29, -85.71, 50.95, 49.77, -24, -86.84, 48.31, 48.91, -19, -88.2, 45.73, 48.2, -13, -89.71, 43.2,
  47.66, -6, -91.28, 40.67, 47.32, 2, -92.84, 38.12, 47.16, 10, -94.3, 35.5, 47.1, 18, -95.57, 32.78, 47.1, 23, -96.58, 29.96, 47.11, 28, -97.3, 27.06,
  47.1, 31, -97.71, 24.09, 47, 33, -97.79, 21.11, 46.74, 35, -97.55, 18.15, 46.32, 36, -97, 15.27, 45.7, 36, -96.12, 12.53, 44.87, 36, -94.93, 9.97,
  43.89, 35, -93.49, 7.54, 42.88, 32, -91.88, 5.18, 41.95, 29, -90.07, 2.93, 41.17, 25, -87.96, .89, 40.56, 20, -85.56, -.84, 40.13, 15, -82.98, -2.34,
  39.88, 10, -80.33, -3.74, 39.78, 5, -77.65, -5.09, 39.85, 1, -74.97, -6.41, 40.1, 0, -72.33, -7.74, 40.54, 0, -69.75, -9.13, 41.21, 0, -67.26,
  -10.51, 42.14, 0, -64.83, -11.84, 43.27, 0, -62.44, -13.13, 44.55, 0, -60.06, -14.35, 45.91, 0, -57.66, -15.48, 47.3, 0, -55.22, -16.51, 48.7, 0,
  -52.79, -17.55, 50.11, 0, -50.4, -18.71, 51.51, 0, -48.07, -20, 52.88, 0, -45.75, -21.35, 54.22, 0, -43.43, -22.68, 55.57, 0, -41.08, -23.96, 56.92,
  0, -38.72, -25.23, 58.27, 0, -36.41, -26.58, 59.61, 0, -34.15, -28.02, 60.97, 0, -31.93, -29.47, 62.36, 0, -29.69, -30.89, 63.77, 0, -27.4, -32.25,
  65.14, 0, -25.05, -33.57, 66.44, 0, -22.67, -34.86, 67.74, 0, -20.31, -36.13, 69.08, 0, -17.97, -37.39, 70.47, 0, -15.65, -38.63, 71.9, 0, -13.32,
  -39.87, 73.33, 0, -10.95, -41.15, 74.64, 0, -8.46, -42.5, 75.61, 0, -5.86, -43.9, 76.09, 0, -3.22, -45.32, 76.07, 0, -.62, -46.72, 75.6, 0, 1.9,
  -48.08, 74.72, 0, 4.29, -49.37, 73.45, 0, 6.52, -50.55, 71.83, 0, 8.61, -51.6, 69.97, 0, 10.63, -52.53, 67.95, 0, 12.57, -53.41, 65.85, 0, 14.45,
  -54.24, 63.66, 0, 16.25, -55.02, 61.4, 0, 18.02, -55.71, 59.08, 1, 19.83, -56.24, 56.75, 2, 21.76, -56.63, 54.49, 4, 23.87, -56.94, 52.38, 7, 26.16,
  -57.2, 50.47, 11, 28.6, -57.31, 48.74, 13, 31.19, -57.24, 47.23, 14, 33.9, -56.99, 45.96, 15, 36.69, -56.57, 44.97, 15, 39.52, -55.93, 44.23, 15,
  42.35, -55.08, 43.73, 16, 45.14, -54.01, 43.51, 16, 47.87, -52.78, 43.56, 16, 50.51, -51.39, 43.89, 16, 53.02, -49.86, 44.45, 15, 55.39, -48.2,
  45.21, 14, 57.65, -46.45, 46.12, 11, 59.82, -44.62, 47.09, 5, 61.88, -42.68, 48.08, -2, 63.91, -40.71, 49.08, -10, 66.02, -38.83, 50.09, -18, 68.26,
  -37.13, 51.1, -25, 70.65, -35.59, 52.05, -31, 73.17, -34.19, 52.88, -34, 75.84, -32.99, 53.54, -35, 78.65, -32.09, 54.02, -36, 81.59, -31.58, 54.3,
  -36, 84.58, -31.48, 54.43, -36, 87.56, -31.76, 54.49, -36, 90.48, -32.42, 54.47, -36, 93.3, -33.44, 54.42, -36, 95.97, -34.79, 54.37, -35, 98.45,
  -36.47, 54.34, -35, 100.65, -38.5, 54.29, -34, 102.55, -40.82, 54.23, -33, 104.12, -43.37, 54.16, -33, 105.36, -46.09, 54.09, -32, 106.26, -48.95,
  54.03, -32, 106.81, -51.89, 53.99, -32, 106.99, -54.88, 53.94, -32, 106.79, -57.87, 53.84, -32, 106.28, -60.82, 53.73, -32, 105.52, -63.72, 53.66,
  -32, 104.52, -66.54, 53.62, -32, 103.22, -69.24, 53.57, -32, 101.61, -71.76, 53.48, -32, 99.7, -74.07, 53.39, -32, 97.54, -76.15, 53.33, -32, 95.14,
  -77.93, 53.29, -32, 92.52, -79.38, 53.26, -32, 89.74, -80.5, 53.25, -31, 86.83, -81.23, 53.25, -31, 83.86, -81.53, 53.21, -30, 80.87, -81.39, 53.12,
  -28, 77.92, -80.86, 53.02, -24, 75.04, -80.03, 52.94, -20, 72.23, -78.98, 52.88, -16, 69.48, -77.8, 52.84, -13, 66.77, -76.52, 52.81, -10, 64.08,
  -75.19, 52.76, -7, 61.42, -73.81, 52.71, -4, 58.79, -72.37, 52.64, -2, 56.18, -70.9, 52.58, 0, 53.56, -69.44, 52.52, 0, 50.94, -67.99, 52.46, 0,
  48.32, -66.54, 52.4, 0, 45.71, -65.06, 52.33, 0, 43.14, -63.52, 52.26, 0, 40.62, -61.9, 52.17, 0, 38.14, -60.22, 52.07, 0, 35.64, -58.57, 51.96, 0,
  33.08, -57.01, 51.85, 0, 30.48, -55.52, 51.7, 0, 27.88, -54.06, 51.45, 0, 25.29, -52.6, 51.05, 0, 22.74, -51.13, 50.49, 0, 20.21, -49.7, 49.77, 0,
  17.72, -48.3, 48.86, 0, 15.28, -46.93, 47.77, 0, 12.85, -45.58, 46.65, 0, 10.34, -44.23, 45.72, 0, 7.74, -42.84, 45.18, 0, 5.1, -41.44, 45.09, 0,
  2.48, -40.04, 45.43, 0, -.08, -38.71, 46.26, 0, -2.48, -37.5, 47.57, 0, -4.65, -36.46, 49.34, 0, -6.46, -35.66, 51.58, 0, -7.69, -35.25, 54.26, 0,
  -8.01, -35.37, 57.21, 0, -7.19, -36.1, 59.96, 0, -5.36, -37.35, 61.93, 0, -2.94, -38.87, 62.73, 0, -.46, -40.43, 62.26, 0, 1.58, -41.77, 60.59, 0,
  2.7, -42.66, 58, 0, 2.68, -42.94, 55.04, 0, 1.67, -42.63, 52.26, 0, -.01, -41.9, 49.9, 0, -2.08, -40.89, 47.99, 0, -4.41, -39.71, 46.53, 0, -6.92,
  -38.41, 45.55, 0, -9.54, -37.03, 45.12, 0, -12.17, -35.62, 45.29, 0, -14.75, -34.25, 45.95, 0, -17.22, -32.91, 46.99, 0, -19.6, -31.6, 48.26, 0,
  -21.89, -30.32, 49.71, 0, -24.14, -29.1, 51.27, 0, -26.35, -27.93, 52.92, 0, -28.55, -26.78, 54.6, 0, -30.77, -25.6, 56.24, 0, -33.03, -24.37, 57.78,
  0, -35.37, -23.07, 59.12, 0, -37.83, -21.71, 60.15, 0, -40.4, -20.33, 60.86, 0, -43.02, -18.98, 61.39, 0, -45.67, -17.67, 61.87, 0, -48.34, -16.34,
  62.14, 0, -50.94, -14.87, 61.97, 0, -53.44, -13.28, 61.47, 0, -55.93, -11.7, 60.97, 0, -58.51, -10.21, 60.65, 0, -61.18, -8.85, 60.48, 0, -63.87,
  -7.56, 60.27, 0, -66.55, -6.25, 59.9, -1, -69.15, -4.9, 59.28, -3, -71.66, -3.55, 58.36, -6, -74.06, -2.25, 57.12, -9, -76.33, -1, 55.61, -12,
  -78.48, .24, 53.93, -14, -80.53, 1.51, 52.15, -15, -82.46, 2.85, 50.3, -15, -84.31, 4.29, 48.42, -15, -86.12, 5.82, 46.59, -15, -87.94, 7.44, 44.84,
  -14, -89.83, 9.14, 43.25, -12, -91.79, 10.94, 41.89, -10, -93.81, 12.87, 40.81, -8, -95.85, 14.94, 40.06, -6, -97.85, 17.13, 39.67, -4, -99.86,
  19.35, 39.57, -2, -101.94, 21.51, 39.75, -1, -104.06, 23.56, 40.22, -1, -106.17, 25.56, 40.98, -2, -108.22, 27.53, 41.92, -4, -110.24, 29.47, 42.99,
  -5, -112.27, 31.36, 44.12, -6, -114.33, 33.2, 45.29, -8, -116.4, 35.02, 46.47, -11, -118.43, 36.92, 47.59, -15, -120.37, 38.95, 48.63, -18, -122.21,
  41.12, 49.57, -20, -123.94, 43.43, 50.4, -23, -125.5, 45.89, 51.07, -25, -126.82, 48.54, 51.54, -27, -127.85, 51.34, 51.77, -29, -128.54, 54.26,
  51.76, -30, -128.89, 57.22, 51.51, -30, -128.88, 60.18, 51.07, -29, -128.51, 63.11, 50.52, -27, -127.81, 65.96, 49.94, -25, -126.8, 68.73, 49.38,
  -24, -125.44, 71.35, 48.91, -22, -123.71, 73.77, 48.56, -21, -121.67, 75.95, 48.34, -21, -119.4, 77.9, 48.21, -23, -116.91, 79.56, 48.11, -24,
  -114.22, 80.88, 48.02, -26, -111.39, 81.86, 47.93, -28, -108.48, 82.52, 47.77, -30, -105.52, 82.85, 47.45, -31, -102.56, 82.85, 46.95, -31, -99.64,
  82.55, 46.35, -31, -96.78, 81.91, 45.74, -28, -94.04, 80.85, 45.18, -26, -91.43, 79.43, 44.77, -24, -88.97, 77.73, 44.56, -22, -86.72, 75.76, 44.57,
  -21, -84.74, 73.52, 44.81, -20, -83.06, 71.08, 45.23, -19, -81.75, 68.44, 45.77, -19, -80.83, 65.64, 46.32, -20, -80.23, 62.75, 46.81, -21, -79.88,
  59.8, 47.22, -20, -79.84, 56.82, 47.48, -18, -80.11, 53.84, 47.54, -14, -80.62, 50.88, 47.44, -7, -81.2, 47.95, 47.24, 1, -81.71, 45.01, 47, 8,
  -82.09, 42.04, 46.78, 12, -82.33, 39.06, 46.65, 14, -82.4, 36.06, 46.7, 16, -82.22, 33.08, 46.97, 17, -81.78, 30.16, 47.49, 18, -81.1, 27.35, 48.25,
  18, -80.21, 24.66, 49.22, 18, -79.11, 22.09, 50.31, 18, -77.79, 19.65, 51.45, 19, -76.2, 17.36, 52.54, 20, -74.28, 15.24, 53.42, 20, -72.05, 13.33,
  53.98, 18, -69.57, 11.66, 54.18, 14, -66.97, 10.17, 54.11, 9, -64.32, 8.78, 53.93, 5, -61.64, 7.44, 53.77, 0, -58.92, 6.18, 53.66, -4, -56.2, 4.94,
  53.58, -5, -53.52, 3.59, 53.44, -4, -50.94, 2.08, 53.26, -4, -48.4, .5, 53.06, -3, -45.83, -1.02, 52.78, -2, -43.25, -2.45, 52.26, -1, -40.73, -3.81,
  51.37, 0, -38.31, -5.12, 50.19, 0, -35.91, -6.38, 48.9, 0, -33.49, -7.66, 47.69, 0, -30.99, -9.02, 46.74, 0, -28.41, -10.44, 46.19, 0, -25.77,
  -11.85, 46.15, 0, -23.15, -13.21, 46.6, 0, -20.58, -14.54, 47.38, 0, -18.03, -15.86, 48.26, 0, -15.47, -17.22, 49, 0, -12.88, -18.66, 49.45, 0,
  -10.28, -20.14, 49.52, 0, -7.67, -21.57, 49.15, 0, -5.09, -22.9, 48.41, 0, -2.54, -24.19, 47.49, 0, -0, -25.54, 46.66, 0, 2.59, -26.97, 46.18, 0,
  5.21, -28.41, 46.22, 0, 7.82, -29.78, 46.75, 0, 10.38, -31.09, 47.6, 0, 12.92, -32.4, 48.51, 0, 15.48, -33.77, 49.22, 0, 18.08, -35.23, 49.54, 0,
  20.7, -36.67, 49.4, 0, 23.31, -38.04, 48.85, 0, 25.87, -39.34, 48.01, 0, 28.38, -40.72, 47.12, 0, 30.87, -42.23, 46.43, -1, 33.4, -43.82, 46.14, -2,
  35.92, -45.42, 46.32, -5, 38.36, -47.05, 46.93, -8, 40.67, -48.74, 47.81, -9, 42.88, -50.5, 48.81, -10, 44.98, -52.41, 49.77, -10, 46.94, -54.55,
  50.53, -7, 48.88, -56.79, 50.97, -3, 51, -58.9, 51.1, 0, 53.33, -60.79, 51.03, 1, 55.73, -62.58, 50.89, 3, 58.09, -64.41, 50.73, 5, 60.39, -66.33,
  50.53, 9, 62.67, -68.26, 50.3, 12, 65.04, -70.09, 50.12, 15, 67.51, -71.77, 49.97, 18, 70.05, -73.36, 49.82, 21, 72.63, -74.88, 49.58, 22, 75.28,
  -76.23, 49.2, 24, 78.04, -77.22, 48.62, 24, 80.86, -77.76, 47.79, 25, 83.66, -77.92, 46.73, 25, 86.41, -77.7, 45.55, 25, 89.08, -77.12, 44.34, 26,
  91.7, -76.23, 43.17, 27, 94.26, -75.08, 42.14, 29, 96.73, -73.61, 41.29, 30, 98.97, -71.74, 40.65, 32, 100.86, -69.45, 40.22, 32, 102.4, -66.89,
  39.95, 32, 103.72, -64.21, 39.79, 32, 104.86, -61.44, 39.7, 33, 105.67, -58.56, 39.66, 33, 106.04, -55.59, 39.62, 33, 105.95, -52.59, 39.58, 33,
  105.45, -49.64, 39.57, 33, 104.61, -46.77, 39.59, 33, 103.41, -44.02, 39.62, 33, 101.85, -41.46, 39.65, 34, 99.88, -39.22, 39.7, 34, 97.53, -37.36,
  39.81, 34, 95.01, -35.75, 40, 34, 92.47, -34.18, 40.31, 34, 89.88, -32.75, 40.75, 34, 87.12, -31.76, 41.35, 35, 84.22, -31.44, 42.03, 35, 81.31,
  -31.7, 42.68, 35, 78.45, -32.38, 43.25, 35, 75.66, -33.34, 43.77, 36, 72.96, -34.57, 44.21, 35, 70.42, -36.14, 44.44, 32, 68.14, -38.06, 44.32, 27,
  66.16, -40.27, 43.85, 21, 64.41, -42.61, 43.2, 14, 62.7, -44.98, 42.51, 8, 60.95, -47.31, 41.84, 5, 59.13, -49.6, 41.19, 6, 57.28, -51.89, 40.6, 8,
  55.44, -54.21, 40.13, 13, 53.65, -56.59, 39.83, 19, 51.99, -59.09, 39.71, 25, 50.65, -61.77, 39.73, 27, 49.84, -64.64, 39.79, 29, 49.63, -67.63,
  39.88, 31, 49.99, -70.59, 40.08, 32, 50.9, -73.43, 40.4, 33, 52.32, -76.03, 40.83, 32, 54.19, -78.31, 41.33, 30, 56.44, -80.22, 41.85, 27, 59.02,
  -81.65, 42.31, 22, 61.86, -82.52, 42.68, 16, 64.83, -82.84, 42.92, 11, 67.82, -82.78, 43.04, 7, 70.82, -82.6, 43.03, 3, 73.81, -82.47, 42.93, 1,
  76.8, -82.49, 42.82, 1, 79.8, -82.68, 42.74, 0, 82.78, -82.95, 42.7, 0, 85.77, -83.14, 42.61, 0, 88.77, -83.15, 42.47, 0, 91.76, -83.1, 42.29, 0,
  94.75, -83.12, 42.12, 0, 97.74, -83.17, 41.95, 0, 100.73, -83.01, 41.8, 0, 103.62, -82.28, 41.66, 0, 106.19, -80.75, 41.53, 0, 108.21, -78.55, 41.4,
  0, 109.6, -75.91, 41.26, 0, 110.34, -73.01, 41.12, 0, 110.61, -70.03, 40.98, 0, 110.64, -67.04, 40.85, 0, 110.61, -64.04, 40.75, 0, 110.58, -61.04,
  40.69, 0, 110.55, -58.05, 40.64, 0, 110.48, -55.05, 40.6, 0, 110.32, -52.06, 40.56, 0, 110.12, -49.07, 40.52, 0, 109.98, -46.07, 40.48, 0, 110.03,
  -43.08, 40.43, 0, 110.28, -40.09, 40.32, 0, 110.47, -37.1, 40.16, 0, 110.21, -34.13, 39.98, 0, 109.52, -31.22, 39.82, 0, 108.95, -28.28, 39.69, 0,
  109.06, -25.29, 39.62, 0, 109.8, -22.39, 39.6, 0, 110.78, -19.56, 39.59, 0, 111.77, -16.73, 39.6, 0, 112.7, -13.88, 39.6, 0, 113.65, -11.03, 39.6, 0,
  114.82, -8.28, 39.6, 0, 116.48, -5.79, 39.6, 0, 118.58, -3.65, 39.6, 0, 120.77, -1.61, 39.6, 0,
]
const LETTERS: number[][][] = [
  [[-521, 248, -535, 2, -511, 1, -498, 235]],
  [[-485, 220, -493, 1, -468, 1, -464, 113, -438, 2, -418, -1, -415, 0, -413, 38, -410, 182, -434, 192, -438, 96, -462, 207]],
  [[-357, 0, -343, 6, -335, 15, -343, 41, -357, 26, -367, 26, -376, 39, -375, 132, -369, 142, -359, 143, -351, 137, -343, 122, -334, 146, -352, 165, -375, 169, -391, 157, -400, 132, -402, 50, -396, 24, -387, 11, -375, 2]],
  [[-324, 158, -326, 0, -301, 0, -299, 48, -276, 0, -248, 1, -276, 51, -262, 63, -255, 84, -256, 114, -261, 129, -279, 146], [-300, 128, -289, 126, -283, 115, -283, 81, -289, 73, -300, 74]],
  [[-239, 142, -239, 0, -179, 1, -180, 25, -214, 24, -214, 55, -179, 54, -179, 62, -180, 77, -214, 78, -215, 108, -215, 115, -179, 113, -180, 136]],
  [[-166, 136, -167, 0, -117, 3, -101, 14, -90, 34, -87, 46, -90, 107, -95, 117, -114, 131], [-141, 111, -121, 106, -114, 89, -116, 39, -128, 25, -141, 25]],
  [[-70, 134, -71, 1, -43, 0, -43, 134]],
  [[24, 2, 37, 11, 38, 17, 29, 38, 17, 25, 7, 24, 0, 30, -6, 51, -7, 90, -4, 106, 5, 116, 18, 115, 27, 103, 35, 130, 18, 140, 0, 139, -15, 130, -26, 110, -29, 92, -26, 37, -17, 15, -8, 6, 5, 0]],
  [[80, 0, 95, 1, 109, 10, 118, 25, 123, 51, 122, 98, 115, 125, 101, 142, 84, 146, 69, 143, 54, 130, 47, 113, 44, 89, 45, 84, 56, 98, 64, 101, 81, 124, 95, 134, 103, 132, 101, 111, 112, 103, 116, 93, 115, 79, 106, 69, 109, 59, 99, 52, 106, 48, 107, 42, 95, 25, 77, 16, 66, 16, 61, 22, 52, 22, 63, 6]],
  [[96, 130, 88, 113, 72, 107, 62, 95, 63, 78, 73, 67, 59, 70, 67, 54, 63, 47, 54, 52, 58, 36, 79, 40, 90, 32, 100, 46, 97, 48, 89, 43, 89, 55, 102, 66, 88, 64, 88, 68, 107, 81, 109, 94, 103, 106, 95, 110]],
  [[180, 155, 160, 153, 122, 4, 146, 4, 152, 22, 176, 20, 180, 1, 202, 1], [166, 88, 173, 43, 155, 43]],
  [[254, 172, 241, 167, 221, 149, 213, 129, 214, 107, 239, 51, 237, 40, 231, 33, 212, 26, 222, 1, 236, 4, 251, 12, 261, 25, 266, 40, 263, 64, 239, 116, 243, 135, 264, 150]],
  [[327, 2, 321, 164, 343, 172, 341, 201, 270, 175, 271, 147, 296, 155, 301, 3]],
  [[420, 235, 356, 206, 359, 2, 421, 1, 421, 33, 386, 33, 385, 92, 420, 98, 420, 122, 419, 129, 385, 122, 383, 184, 421, 202]],
  [[470, 265, 434, 245, 446, 1, 472, 1, 469, 89, 499, 2, 529, 1, 492, 102, 508, 125, 512, 144, 508, 219, 493, 258, 484, 265], [465, 130, 460, 222, 475, 227, 482, 216, 485, 154, 480, 136]],
]
const FIGURES: number[][][] = [
  [[-326, 154, -325, 165, -333, 167, -345, 204, -341, 216, -332, 213, -332, 205, -322, 210, -329, 217, -325, 221, -334, 224, -326, 227, -339, 229, -356, 213, -354, 230, -335, 241, -382, 235, -388, 230, -392, 196, -365, 197, -373, 184, -378, 185, -379, 192, -384, 192, -386, 186, -374, 175, -364, 185, -358, 184, -356, 180, -366, 172, -347, 172, -329, 153]],
  [[414, 235, 408, 236, 361, 223, 334, 222, 265, 230, 236, 245, 215, 242, 193, 256, 204, 265, 223, 274, 249, 276, 279, 272, 288, 268, 288, 258, 291, 257, 298, 258, 300, 270, 259, 282, 221, 282, 183, 264, 180, 269, 189, 278, 191, 291, 187, 298, 176, 306, 153, 299, 142, 287, 141, 279, 148, 274, 150, 256, 167, 262, 172, 259, 158, 239, 138, 230, 119, 246, 122, 258, 119, 262, 115, 264, 107, 257, 99, 292, 88, 321, 83, 327, 69, 327, 36, 320, -24, 291, -31, 317, -42, 323, -44, 318, -55, 316, -62, 305, -58, 299, -68, 273, -68, 269, -49, 270, -50, 265, -59, 258, -87, 253, -96, 269, -97, 286, -96, 291, -85, 290, -75, 317, -101, 324, -105, 321, -121, 278, -136, 299, -154, 312, -180, 320, -213, 318, -243, 307, -274, 281, -296, 246, -302, 223, -302, 191, -296, 171, -286, 154, -275, 148, -274, 152, -290, 174, -296, 196, -296, 220, -289, 245, -283, 240, -288, 236, -285, 234, -236, 241, -220, 240, -221, 236, -257, 210, -276, 218, -268, 205, -255, 208, -216, 234, -200, 222, -199, 217, -230, 190, -245, 151, -254, 139, -244, 142, -245, 147, -227, 174, -225, 189, -200, 206, -200, 177, -155, 174, -143, 166, -156, 151, -175, 140, -172, 137, -153, 150, -133, 170, -117, 199, -113, 218, -95, 219, -38, 217, -2, 199, -4, 194, -48, 177, 2, 142, 15, 144, 28, 140, 14, 164, 15, 168, 19, 168, 42, 166, 66, 144, 87, 149, 109, 141, 158, 177, 128, 176, 126, 166, 97, 160, 91, 163, 79, 200, 62, 212, 52, 268, 66, 280, 88, 266, 73, 250, 85, 227, 109, 242, 109, 248, 112, 248, 133, 220, 154, 227, 170, 238, 177, 228, 209, 231, 178, 200, 173, 190, 222, 155, 227, 160, 213, 181, 193, 194, 228, 210, 297, 207, 355, 212, 371, 215], [-219, 259, -173, 263, -147, 275, -138, 283, -135, 292, -130, 288, -120, 273, -124, 222, -122, 218, -117, 219, -116, 213, -123, 194, -140, 169, -149, 177, -158, 175, -185, 184, -193, 182, -185, 223, -204, 247, -215, 251], [-151, 306, -161, 293, -178, 286, -220, 292, -234, 288, -244, 275, -244, 265, -237, 255, -231, 252, -224, 254, -221, 248, -278, 238, -286, 246, -284, 256, -267, 281, -245, 301, -229, 309, -204, 316, -183, 317], [-180, 282, -161, 290, -148, 302, -144, 302, -144, 298, -155, 288, -167, 282]],
  [[534, 262, 519, 269, 506, 268, 511, 275, 492, 265, 497, 258]],
]
/** Stretches, in metres along the track from the station's north end. */
const LAUNCH: P2 = [40, 128], TUBES: { from: number; to: number; cage?: number }[] = [{ from: 147, to: 208, cage: 219 }, { from: 527, to: 580, cage: 601 }, { from: 951, to: 997 }]
const LOOP: P2 = [823, 907], BRAKES: P2[] = [[299, 328], [929, 949], [1194, 1224], [1334, 1352]], FINAL: P2 = [1520, 1552]
/** The trestle: how far its two frames stand left and right of the track's middle, m along the track: left, right. */
const FRAMES: number[][][] = [
  [[146, 1.6, 1.55], [250, 1.6, 1.55], [262, 1.3, 1.85], [276, 1, 2.1], [286, 1, 2.1], [298, 1.5, 1.6], [312, 1.5, 1.6], [320, 1, 2.1], [334, 1, 2.35], [398, 1, 2.2], [408, 1.7, 1.7], [414, 2.1, 1.15], [432, 2.1, 1.05], [446, 1.7, 1.4]],
  [[484, 2, 2.5], [512, 1.9, 2.5], [524, 1.5, 1.8], [540, 1.5, 1.65], [640, 1.5, 1.6], [650, 1, 2.8], [724, 1, 2.75], [734, 1, 2.6], [796, 1, 2.5], [804, 1.3, 1.9], [822, 1.3, 1.9]],
  [[910, 1.55, 1.6], [950, 1.5, 1.55], [960, 1.8, 1.3], [972, 1.6, 1.55], [997, 1.5, 1.55]],
  [[1032, 1, 2.5], [1050, 1, 2.6], [1106, 1, 2.45], [1150, 1, 2.6], [1160, 1.5, 1.5], [1171, 1.4, 1.7]],
  [[1350, 2.3, 1.5], [1384, 2.4, 1.6]],
  [[1458, 1, 2.4], [1476, 1.2, 2.3]],
]
/** Where single columns carry the track, m along it. */
const COLUMNS = [1176, 1187, 1197.5, 1209, 1220.5, 1232, 1243.5, 1255, 1266.5, 1273, 1285, 1296, 1307.5, 1319, 1330, 1341]
/** Ledgers every 12 ft, bents every 10 ft. */
const LEDGE = 43.45 - DATUM, RISE = 3.66, BAY = 3.05
const GAUGE = 1.1, KEEL = 0.8

const COLOURS = {
  white: finish('incredi-white', 0xeeece6), deck: finish('walkway-grey', 0xb4b6b5), red: finish('incredi-red', 0xc4343a),
  dark: finish('cage-charcoal', 0x4a4a50), gold: finish('pier-gold', 0xc79a4a), neon: finish('neon-ring', 0xee6a52),
  face: finish('emblem-gold', 0xdcb273), blue: finish('launch-blue', 0x4a8fb8), orange: finish('hero-orange', 0xe08a3c), stone: finish('ledge-stone', 0xb3a693), lamp: finish('lamp', 0xf2e2c0), navy: finish('seat-navy', 0x4a5270),
}
type Name = keyof typeof COLOURS
type Parts = Record<Name, Part>

// ------------------------------------------------------------------ track ----
const F: TrackFrame[] = measured(ROWS, [0, 0, DATUM], 3), N = F.length
const ring = (i: number) => ((i % N) + N) % N
{
  // Through the loop the rails stay level across: the riders' left turns slowly from the way in to the way out.
  const a = LOOP[0], b = LOOP[1], flat = (f: TrackFrame) => unit([-f.t[1], f.t[0], 0]), la = flat(F[a]), lb = flat(F[b]), old = F.map((f) => f.up)
  for (let i = a; i <= b; i++) {
    const u = (i - a) / (b - a), l0 = add(mul(la, 1 - u), mul(lb, u)), l = unit(sub(l0, mul(F[i].t, dot(l0, F[i].t)))), up = cross(F[i].t, l)
    F[i] = { ...F[i], left: l, up }
  }
  for (const c of [a, b]) for (let i = c - 5; i <= c + 5; i++) { const w = (i - c + 5) / 10, o = c === a ? [old[i], F[a + 5].up] : [F[b - 5].up, old[i]], u0 = i > a && i < b ? F[i].up : unit(add(mul(o[0], 1 - w), mul(o[1], w))), up = unit(sub(u0, mul(F[i].t, dot(u0, F[i].t)))); F[i] = { ...F[i], up, left: cross(up, F[i].t) } }
}
const place = (s: number) => { let a = 0, b = N; while (b - a > 1) { const m = (a + b) >> 1; if (F[m].s <= s) a = m; else b = m } return a }
/** Offsets across the track, level: l to the left, h over the rails, as the frames and walkways lie. */
const level = (f: TrackFrame, l: number, h: number): V3 => { const n = unit([-f.t[1], f.t[0], 0]); return [f.p[0] + n[0] * l, f.p[1] + n[1] * l, f.p[2] + h] }
const on = (f: TrackFrame, l: number, h: number): V3 => add(f.p, add(mul(f.left, l), mul(f.up, h)))
const within = (s: number, r: P2) => s >= r[0] && s <= r[1]
/** Hidden in a tube, a few metres in from its mouths. */
const inTube = (s: number) => TUBES.some((t) => s > t.from + 6 && s < t.to - 5)
const offsets = (T: number[][], s: number): P2 => { let i = 0; while (i < T.length - 2 && T[i + 1][0] < s) i++; const [a, b] = [T[i], T[i + 1]], u = Math.max(0, Math.min(1, (s - a[0]) / (b[0] - a[0]))); return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u] }
/** The frames worth keeping between two places on the track. */
function thin(from: number, to: number, step: number, deg: number) {
  const list: TrackFrame[] = [], c = Math.cos((deg * Math.PI) / 180), e = Math.cos((1.5 * deg * Math.PI) / 180), a = place(from), n = Math.round(to - from)
  for (let k = 0; k <= n; k++) { const f = F[ring(a + k)], l = list[list.length - 1]; if (!l || k === n || Math.hypot(...sub(f.p, l.p)) > step || dot(f.t, l.t) < c || dot(f.up, l.up) < e) list.push(f) }
  return list
}
/** Sweeps flat strips along frames: each from (l, h) to (l, h), facing (l, h); `both` shows its back too. */
function sweep(K: TrackFrame[], strips: { p: Part; a: P2; b: P2; n?: P2; n2?: P2; both?: boolean }[], at = on) {
  for (let i = 0; i + 1 < K.length; i++) for (const q of strips) {
    const f = K[i], g = K[i + 1], A = at(f, ...q.a), B = at(f, ...q.b), C = at(g, ...q.b), D = at(g, ...q.a)
    if (!q.n) { poly(q.p, [A, B, C, D], cross(sub(B, A), sub(D, A)), true); continue }
    const d = (h: TrackFrame, n: P2) => unit(add(mul(h.left, n[0]), mul(h.up, n[1]))), m = q.n2 ?? q.n
    q.p.tri(A, B, C, undefined, undefined, undefined, [d(f, q.n), d(f, m), d(g, m)]); q.p.tri(A, C, D, undefined, undefined, undefined, [d(f, q.n), d(g, m), d(g, q.n)])
  }
}
/** Detail track: two rails, the flat keel under them and the ties; blue along the launch. */
function fineTrack(P: Parts) {
  const cuts = [0, LAUNCH[0], LAUNCH[1], ...TUBES.flatMap((t) => [t.from + 6, t.to - 5]), F[N - 1].s], r = 0.1, ringOf = [90, 210, 330].map((d) => (d * Math.PI) / 180)
  for (let c = 0; c + 1 < cuts.length; c++) {
    if (inTube((cuts[c] + cuts[c + 1]) / 2)) continue
    const K = thin(cuts[c], cuts[c + 1], 10, 7), launch = within((cuts[c] + cuts[c + 1]) / 2, LAUNCH), p = launch ? P.blue : P.white
    if (c + 2 === cuts.length) K.push(F[0])
    const rails = [1, -1].flatMap((sg) => ringOf.map((x, k) => { const y = ringOf[(k + 1) % 3], q = (g: number): P2 => [(sg * GAUGE) / 2 + Math.cos(g) * r, -r + Math.sin(g) * r]; return { p, a: q(x), b: q(y), n: [Math.cos(x), Math.sin(x)] as P2, n2: [Math.cos(y), Math.sin(y)] as P2 } }))
    sweep(K, [...rails, { p, a: [-0.3, -KEEL], b: [0.3, -KEEL], n: [0, -1] }, { p, a: [0.3, -KEEL], b: [0.5, -0.2], n: [1, -0.3] }, { p, a: [-0.3, -KEEL], b: [-0.5, -0.2], n: [-1, -0.3] }])
    // The motors' fins down the middle of the launch.
    if (launch) sweep(K, [{ p: P.white, a: [0.22, -0.12], b: [-0.22, -0.12], n: [0, 1] }, { p: P.white, a: [0.22, -0.12], b: [0.3, -0.6], n: [1, 0] }, { p: P.white, a: [-0.22, -0.12], b: [-0.3, -0.6], n: [-1, 0] }])
  }
  let d = 0
  for (let i = 1; i < N; i++) {
    d += F[i].s - F[i - 1].s
    if (d < 2.9 || inTube(F[i].s)) continue
    d = 0
    const f = F[i], t = mul(f.t, 0.12), p = within(f.s, LAUNCH) ? P.blue : P.white
    poly(p, [add(on(f, 0.52, -0.16), t), add(on(f, -0.52, -0.16), t), sub(on(f, -0.52, -0.16), t), sub(on(f, 0.52, -0.16), t)], f.up, true)
  }
}
/** Low track: a broad band on a keel. */
function broadTrack(P: Parts) {
  const cuts = [0, LAUNCH[0], LAUNCH[1], ...TUBES.flatMap((t) => [t.from + 2, t.to - 2]), F[N - 1].s]
  for (let c = 0; c + 1 < cuts.length; c++) {
    if (inTube((cuts[c] + cuts[c + 1]) / 2)) continue
    const K = thin(cuts[c], cuts[c + 1], 30, 15)
    if (c + 2 === cuts.length) K.push(F[0])
    sweep(K, [{ p: P.white, a: [0.95, 0], b: [-0.95, 0], n: [0, 1] }, { p: P.white, a: [0.95, 0], b: [0, -1], n: [1, -0.6] }, { p: P.white, a: [-0.95, 0], b: [0, -1], n: [-1, -0.6] }])
  }
}

// --------------------------------------------------------------- supports ----
const free = clearOf(F, { hw: 0.85, hi: 1.75, w: 1.2, depth: 0.7 })
const ribbon = (p: Part, a: V3, b: V3, w: number, out: V3) => { const t = unit(sub(b, a)), s = mul(unit(cross(out, t)), w / 2); poly(p, [add(a, s), add(b, s), sub(b, s), sub(a, s)], out, true) }
/** The wooden-looking steel trestle: two frames of posts, ledgers and crossed diagonals, bents across, a gold sunburst on the stars they make. */
function trestle(P: Parts, fine: boolean) {
  const W = P.white, every = fine ? 1 : 4, R = fine ? 0.17 : 0.3, lost = { posts: 0, bars: 0 }
  for (const T of FRAMES) {
    const s0 = T[0][0], n = Math.round((T[T.length - 1][0] - s0) / BAY), bents: { f: TrackFrame; i: number; top: number; q: [V3, V3]; ok: [boolean, boolean] }[] = []
    for (let k = 0; k <= n; k += every) {
      const s = s0 + k * BAY, i = place(s), f = F[i], [l, r] = offsets(T, s), top = f.p[2] - (inTube(s) || TUBES.some((t) => within(s, [t.from, t.to])) ? 1.6 : 1.2), q: [V3, V3] = [level(f, l, 0), level(f, -r, 0)]
      const ok = q.map((c) => free([[c[0], c[1], 0], [c[0], c[1], top]], R, i)) as [boolean, boolean]
      bents.push({ f, i, top, q, ok })
    }
    const post = (b: (typeof bents)[0], j: number, z: number): V3 => [b.q[j][0], b.q[j][1], z]
    const levels = (top: number) => { const L: number[] = []; for (let z = LEDGE; z < top - 0.5; z += RISE) L.push(z); return L }
    bents.forEach((b, k) => {
      for (const j of [0, 1]) {
        if (!b.ok[j]) { lost.posts++; continue }
        tube(W, [post(b, j, GROUND - SUNK), post(b, j, b.top)], [R, R], 3)
      }
      const across = (z: number) => free([post(b, 0, z), post(b, 1, z)], 0.14, b.i)
      if (across(b.top)) tube(W, [post(b, 0, b.top), post(b, 1, b.top)], fine ? [0.18, 0.18] : [0.34, 0.34], 3)
      if (fine && k % 2 === 0) {
        const L = [GROUND, ...levels(b.top)]
        for (const z of L.slice(1)) if (across(z)) tube(W, [post(b, 0, z), post(b, 1, z)], [0.13, 0.13], 3)
        if (k % 4 === 0) for (let m = 0; m + 1 < L.length; m++) { const a = post(b, m % 2, L[m]), c = post(b, 1 - (m % 2), L[m + 1]); if (free([a, c], 0.12, b.i)) ribbon(W, a, c, 0.24, b.f.t); else lost.bars++ }
      }
    })
    for (const j of [0, 1]) {
      const sg = j ? -1 : 1, out = (b: (typeof bents)[0]): V3 => unit([-b.f.t[1] * sg, b.f.t[0] * sg, 0]), cells = (k: number) => (k + 1 < bents.length ? levels(Math.min(bents[k].top, bents[k + 1].top)).length : 0)
      const span = fine ? 2 : 1
      const bar = (k: number, e: number, z: number) => { const a = post(bents[k], j, z), b = post(bents[e], j, z); if (free([a, b], 0.14, bents[k].i)) { tube(W, [a, b], fine ? [0.14, 0.14] : [0.21, 0.21], 3); return true } lost.bars++; return false }
      for (let k = 0; k + 1 < bents.length; k += span) {
        const e = Math.min(bents.length - 1, k + span), c = Math.min(cells(k), cells(e - 1))
        for (let m = 0; m < c; m++) if (fine || m % 3 === 1) bar(k, e, LEDGE + m * RISE)
        // A step that only one bay has.
        if (fine) for (let v = k; v < e; v++) for (let m = c; m < cells(v); m++) bar(v, v + 1, LEDGE + m * RISE)
        // The stringer under the track.
        if (fine) for (const [x, y] of free([post(bents[k], j, bents[k].top), post(bents[e], j, bents[e].top)], 0.16, bents[k].i) ? [[k, e]] : []) tube(W, [post(bents[x], j, bents[x].top), post(bents[y], j, bents[y].top)], [0.16, 0.16], 3)
      }
      // One diagonal in every cell, turned about from cell to cell, so that four meet in a star; they run on through two cells.
      const zAt = (m: number) => (m ? LEDGE + (m - 1) * RISE : GROUND), done = new Set<string>()
      if (fine) for (let k = 0; k + 1 < bents.length; k++) for (let m = 0; m < cells(k); m++) {
        if (done.has(`${k},${m}`)) continue
        const up = (k + m) % 2 === 0, m2 = up ? m + 1 : m - 1, two = k + 2 < bents.length && m2 >= 0 && m2 < cells(k + 1) && !done.has(`${k + 1},${m2}`)
        done.add(`${k},${m}`); if (two) done.add(`${k + 1},${m2}`)
        const e = k + (two ? 2 : 1), a = post(bents[k], j, up ? zAt(m) : zAt(m + 1)), b = post(bents[e], j, up ? zAt(two ? m + 2 : m + 1) : zAt(two ? m - 1 : m))
        if (free([a, b], 0.12, bents[k].i)) ribbon(W, a, b, 0.24, out(bents[k])); else lost.bars++
      }
      else for (let k = 0; k + 1 < bents.length; k++) {
        const c = cells(k), H = c > 0 ? LEDGE + (c - 1) * RISE : 0
        if (H) for (let z = GROUND, m = 0; z < H - 1; z += 3 * RISE, m++) { const z1 = Math.min(H, z + 3 * RISE), up = (k + m) % 2 === 0, a = post(bents[k], j, up ? z : z1), b = post(bents[k + 1], j, up ? z1 : z); if (free([a, b], 0.2, bents[k].i)) ribbon(W, a, b, 0.36, out(bents[k])) }
      }
      if (fine) bents.forEach((b, k) => { if (k % 2 === 0) levels(b.top).forEach((z, m) => { if (m % 2 === 1 && (k / 2 + (m - 1) / 2) % 2 === 0 && b.ok[j]) burst(P.gold, add(post(b, j, z), mul(out(b), 0.2)), out(b), 0.62) }) })
    }
  }
  if (process.env.REPORT) console.log('left out for clearance:', lost)
}
/** A gold sunburst: two squares turned against each other. */
function burst(p: Part, c: V3, n: V3, r: number) {
  const a = unit(cross([0, 0, 1], n)), b = cross(n, a)
  for (const [t, w] of [[0, 0], [Math.PI / 4, 0.03]]) poly(p, [0, 1, 2, 3].map((k) => { const g = t + (k * Math.PI) / 2; return add(add(c, mul(n, w)), add(mul(a, r * Math.cos(g)), mul(b, r * Math.sin(g)))) }), n)
}
/** Walkways beside the track, the handrail at their edge, and the lit valance along the outside of the bends. */
function walkways(P: Parts, fine: boolean) {
  for (const T of FRAMES) {
    const a = T[0][0], b = T[T.length - 1][0]
    for (const [x, y] of split(a, b)) {
      const K = thin(x, y, fine ? 9 : 26, fine ? 14 : 20)
      for (let i = 0; i + 1 < K.length; i++) {
        const f = K[i], g = K[i + 1], o = offsets(T, f.s), q = offsets(T, g.s)
        for (const j of [0, 1]) {
          const sg = j ? -1 : 1, h = -0.62
          if (o[j] > 1.35 && q[j] > 1.35) {
            const A = level(f, sg * 0.78, h), B = level(f, sg * (o[j] + 0.1), h), C = level(g, sg * (q[j] + 0.1), h), D = level(g, sg * 0.78, h)
            poly(P.deck, [A, B, C, D], [0, 0, 1], true)
            if (fine) tube(P.white, [level(f, sg * (o[j] + 0.1), 0.35), level(g, sg * (q[j] + 0.1), 0.35)], [0.08, 0.08], 3)
          } else if (fine) {
            const A = level(f, sg * (o[j] + 0.4), 0.3), B = level(f, sg * (o[j] + 0.4), -0.25), C = level(g, sg * (q[j] + 0.4), -0.25), D = level(g, sg * (q[j] + 0.4), 0.3)
            poly(P.gold, [A, B, C, D], sub(level(f, sg, 0), f.p), true)
          }
        }
      }
      if (!fine) continue
      // Bulbs along the valance.
      for (let s = x + 1; s < y; s += 8) { const f = F[place(s)], o = offsets(T, s); for (const j of [0, 1]) if (o[j] <= 1.35) bead(P.lamp, level(f, (j ? -1 : 1) * (o[j] + 0.48), 0.2), 0.16) }
    }
  }
}
/** What of a stretch lies outside the tubes. */
function split(a: number, b: number): P2[] { let L: P2[] = [[a, b]]; for (const t of TUBES) L = L.flatMap(([x, y]) => (t.to < x || t.from > y ? [[x, y]] : [[x, t.from], [t.to, y]]) as P2[]).filter(([x, y]) => y - x > 2); return L }
const bead = (p: Part, c: V3, r: number) => { const v: V3[] = [[r, 0, 0], [0, r, 0], [-r, 0, 0], [0, -r, 0]]; for (let i = 0; i < 4; i++) for (const z of [r, -r]) { const T: V3[] = [add(c, v[i]), add(c, v[(i + 1) % 4]), add(c, [0, 0, z])]; poly(p, T, add(v[i], add(v[(i + 1) % 4], [0, 0, z]))) } }

/** The white columns over Midway Mania, their spread heads, and the gold waves between them; the low stands under the rails near the ground. */
function columns(P: Parts, fine: boolean) {
  const sides = fine ? 8 : 4
  COLUMNS.forEach((s) => {
    for (const d of [0, 1.5, -1.5, 3, -3]) {
      const i = place(s + d), f = F[i], top = add(f.p, mul(f.up, -KEEL)), foot: V3 = [f.p[0], f.p[1], GROUND - SUNK]
      if (!free([foot, top], 0.5, i)) continue
      tube(P.white, [foot, sub(top, [0, 0, 0.3])], [0.5, 0.5], sides)
      if (fine) for (const g of [1, -1]) { const e = add(top, mul(f.t, 1.9 * g)); poly(P.white, [sub(top, [0, 0, 1.5]), top, e], f.left, true) }
      if (fine) for (const g of [1, -1]) burst(P.gold, level(f, g * 0.95, -0.75), unit(sub(level(f, g, 0), f.p)), 0.6)
      return
    }
    console.log('no clear way for the column at', s)
  })
  if (fine) for (let k = 0; k + 1 < COLUMNS.length; k++) if (COLUMNS[k] < 1226) for (const g of [1, -1]) {
    // One long gold blade from each column to its neighbour, broad in the middle.
    const a = F[place(COLUMNS[k])], b = F[place(COLUMNS[k + 1])], m = F[place((COLUMNS[k] + COLUMNS[k + 1]) / 2)], n = sub(level(m, g, 0), m.p)
    poly(P.gold, [level(a, g * 0.9, -0.95), level(m, g * 0.95, -0.35), level(b, g * 0.9, -0.95), level(m, g * 0.95, -1)], n, true)
  }
  const low: P2[] = [[2, 40], [449, 482], [999, 1031], [1387, 1457], [1477, 1518], [1553, 1656]]
  for (const [a, b] of low) for (let s = a; s < b; s += fine ? 6.5 : 18) {
    const i = place(s), f = F[i], z = f.p[2] - 0.75, g = pit(f.p) - SUNK
    if (z - g < 0.15) continue
    for (const sg of [1, -1]) { const c = level(f, sg * 0.4, 0); if (free([[c[0], c[1], g], [c[0], c[1], z]], 0.15, i)) tube(P.white, [[c[0], c[1], Math.max(0, g)], [c[0], c[1], z + 0.1]], [0.2, 0.2], 3) }
  }
  // The final brakes stand on a low deck; the launch on piles in the lagoon.
  for (let s = LAUNCH[0]; s <= 146; s += fine ? 6 : 14) { const f = F[place(s)]; for (const sg of [0.7, -0.7]) { const c = level(f, sg, 0); tube(P.stone, [[c[0], c[1], 0], [c[0], c[1], f.p[2] - 0.7]], [0.3, 0.3], fine ? 4 : 3) } }
  for (let s = FINAL[0]; s <= FINAL[1]; s += fine ? 5 : 12) { const i = place(s), f = F[i]; for (const sg of [0.6, -0.6]) { const c = level(f, sg, 0); tube(P.white, [[c[0], c[1], GROUND - SUNK], [c[0], c[1], f.p[2] - 0.7]], [0.2, 0.2], 3) } }
}
/** Ground under the low track: the bowl inside the east turn lies a metre lower. */
const pit = (p: V3) => { const d = Math.hypot(p[0] - 82, p[1] + 56); return GROUND - (d < 24 ? 1.1 : 0.7 * Math.max(0, 1 - Math.abs(d - 24) / 3)) }
/** The loop's four raking legs. u runs along the loop, v to its south. */
const LU: V3 = unit([-88, 47, 0]), LV: V3 = [-LU[1], LU[0], 0], loopAt = (u: number, v: number, z: number): V3 => add(add([22, -55, 0], add(mul(LU, u), mul(LV, v))), [0, 0, z - DATUM])
function loopLegs(P: Parts, fine: boolean) {
  for (const [u, v, u1, v1, z1, r] of [[13.6, -0.6, 21.2, -1.55, 56.4, 0.42], [14.2, -0.6, 23.9, -1.25, 51, 0.28], [43.2, -3.6, 37.1, -3.25, 56.8, 0.42], [42.4, -3.6, 34.9, -3.7, 51.4, 0.28]]) tube(P.white, [loopAt(u, v, 39.1), loopAt(u1, v1, z1)], [r * 1.1, r], fine ? 7 : 4, true)
}

// ------------------------------------------------------------------ tubes ----
/** The scream tubes of 2018: a red shell with a glowing ring at each joint; two end in a black cage with red ribs. */
function screamTubes(P: Parts, fine: boolean) {
  const n = fine ? 12 : 8, R = 2.45, UP = 0.48
  const loop = (f: TrackFrame, r: number) => Array.from({ length: n }, (_, k) => { const a = ((k + 0.5) / n) * 2 * Math.PI, d = add(mul(f.left, Math.cos(a)), mul(f.up, Math.sin(a))); return { p: add(add(f.p, mul(f.up, UP)), mul(d, r)), n: d } })
  type Ring = ReturnType<typeof loop>
  const shell = (p: Part, A: Ring, B: Ring, inside = false) => { const s = inside ? -1 : 1; for (let k = 0; k < n; k++) { const j = (k + 1) % n, q = [A[k], A[j], B[j], B[k]], m = q.map((c) => mul(c.n, s)); p.tri(q[0].p, q[1].p, q[2].p, undefined, undefined, undefined, [m[0], m[1], m[2]]); p.tri(q[0].p, q[2].p, q[3].p, undefined, undefined, undefined, [m[0], m[2], m[3]]) } }
  const over = (k: number) => Math.sin(((k + 1) / n) * 2 * Math.PI) > -0.72
  const lip = (p: Part, f: TrackFrame, a: number, b: number, s: number) => { const A = loop(f, a), B = loop(f, b); for (let k = 0; k < n; k++) { const j = (k + 1) % n; poly(p, [A[k].p, A[j].p, B[j].p, B[k].p], mul(f.t, s)) } }
  const band = (p: Part, s: number, w: number, r: number) => { const a = F[place(s)], b = { ...a, p: add(a.p, mul(a.t, w)) }; shell(p, loop(a, r), loop(b, r)); if (fine) { lip(p, a, r, R - 0.05, -1); lip(p, b, r, R - 0.05, 1) } }
  for (const t of TUBES) {
    const K = thin(t.from, t.to, fine ? 9 : 16, fine ? 6 : 13)
    for (let i = 0; i + 1 < K.length; i++) shell(P.red, loop(K[i], R), loop(K[i + 1], R))
    const mouths: [number, number, number][] = [[t.from, t.from + 6, -1]]; if (!t.cage) mouths.push([t.to, t.to - 5, 1])
    for (const [a, b, s] of mouths) { shell(P.dark, loop(F[place(a)], R - 0.12), loop(F[place(b)], R - 0.12), true); lip(P.red, F[place(a)], R, R - 0.12, s) }
    const m = Math.round((t.to - t.from) / (fine ? 7 : 10))
    for (let k = 1; k < m; k++) band(P.neon, t.from + (k * (t.to - t.from)) / m, fine ? 0.22 : 0.4, R + 0.07)
    if (t.cage) {
      const C = thin(t.to, t.cage, 5, 9)
      // The black panels wrap the top and sides; the cage is open below.
      for (let i = 0; i + 1 < C.length; i++) { const A = loop(C[i], R - 0.1), B = loop(C[i + 1], R - 0.1); for (let k = 0; k < n; k++) { const j = (k + 1) % n; if (over(k)) poly(P.dark, [A[k].p, A[j].p, B[j].p, B[k].p], A[k].n, true) } }
      const c = Math.round((t.cage - t.to) / (fine ? 2 : 4.5))
      for (let k = 1; k <= c; k++) { const a = F[place(t.to + (k * (t.cage - t.to)) / c - 0.2)], A = loop(a, R + 0.04), B = loop({ ...a, p: add(a.p, mul(a.t, fine ? 0.18 : 0.5)) }, R + 0.04); for (let q = 0; q < n; q++) if (over(q)) poly(P.red, [A[q].p, A[(q + 1) % n].p, B[(q + 1) % n].p, B[q].p], A[q].n, true) }
    }
  }
  // Two hatches on the lift's crest.
  if (fine) for (const [s, h] of [[561, 1], [565.5, 1], [189, 1], [193, 1]]) { const f = F[place(s)]; slab(P.red, on(f, 0, UP + R + 0.05), mul(f.t, 0.9), mul(f.left, 0.55), mul(f.up, 0.16 * h), 'd') }
}

// ----------------------------------------------------------------- emblem ----
/** The great gold plate behind the loop, lettered PIXAR PIER over the ball, facing the bay. */
function emblem(P: Parts, fine: boolean) {
  const C = loopAt(29, 1.3, 58.35), n = fine ? 40 : 20, out = mul(LV, -1), at = (r: number, a: number, w: number): V3 => add(add(C, mul(out, w)), add(mul(LU, r * Math.cos(a)), [0, 0, r * Math.sin(a)]))
  const place = (u: number, v: number, w: number): V3 => add(add(C, mul(out, w)), add(mul(LU, u), [0, 0, v]))
  for (let k = 0; k < n; k++) {
    const a = (k / n) * 2 * Math.PI, b = ((k + 1) / n) * 2 * Math.PI, m = (a + b) / 2, r: V3 = add(mul(LU, Math.cos(m)), [0, 0, Math.sin(m)])
    const band = (p: Part, r0: number, w0: number, r1: number, w1: number, d: V3) => poly(p, [at(r0, a, w0), at(r0, b, w0), at(r1, b, w1), at(r1, a, w1)], d)
    band(P.gold, 8.2, -0.5, 8.2, 0.7, r); band(P.gold, 8.2, 0.7, 7.8, 0.7, out); band(P.gold, 7.8, 0.7, 6.9, -0.1, add(out, mul(r, -0.8)))
    poly(fine ? P.face : P.gold, [at(0, 0, -0.1), at(6.9, a, -0.1), at(6.9, b, -0.1)], out)
    poly(P.gold, [at(0, 0, -0.5), at(8.2, a, -0.5), at(8.2, b, -0.5)], LV)
    if (fine) bead(P.lamp, at(8.05, a, 0.75), 0.16)
  }
  // The letters as on the plate: broad-footed show capitals, the P's and R's taller, blue behind red.
  const line = (word: [string, number, number, number][], y: number): Pt[][] => word.flatMap(([c, x, w, h]) => GLYPH[c].map((q) => q.map(([a, b]) => [x + a * w, y + (b - 0.5) * h] as Pt)))
  const paths = [...line([['P', -4, 1.75, 3.2], ['I', -1.95, 0.55, 2.5], ['X', -1.15, 1.5, 2.5], ['A', 0.5, 1.6, 2.5], ['R', 2.35, 1.75, 2.9]], 2.5), ...line([['P', -3.1, 1.75, 2.9], ['I', -1, 0.55, 2.4], ['E', -0.1, 1.25, 2.4], ['R', 1.5, 1.75, 2.9]], -0.75)]
  strokes(fine ? P.blue : P.red, paths, { width: fine ? 0.98 : 0.6, depth: 0.1, flat: true, place: (u, v, w) => place(u, v, w - 0.1 + (fine ? 0 : 0.1)) })
  if (fine) strokes(P.red, paths, { width: 0.52, depth: 0.12, flat: true, place: (u, v, w) => place(u, v, w + 0.02) })
  // The ball with its star.
  const disc = (p: Part, r: number, w: number, k = fine ? 18 : 10) => poly(p, Array.from({ length: k }, (_, i) => place(r * Math.cos((i / k) * 2 * Math.PI), -4.05 + r * Math.sin((i / k) * 2 * Math.PI), w)), out)
  if (fine) { disc(P.blue, 1.6, 0.02); disc(P.face, 1.3, 0.06); disc(P.orange, 1.28, 0.08) }
  const star = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 0.45 : 1.1, a = Math.PI / 2 + (i * Math.PI) / 5; return place(r * Math.cos(a), -4.05 + r * Math.sin(a), 0.14) }), mid = place(0, -4.05, 0.14)
  star.forEach((q, i) => poly(P.red, [mid, q, star[(i + 1) % 10]], out))
}
/** Centre-lines in a unit box, with the slab feet of the plate's letters. */
const GLYPH: Record<string, Pt[][]> = {
  P: [[[0.28, 0], [0.28, 1]], [[0.02, 0.98], [0.62, 1], [0.93, 0.88], [0.93, 0.6], [0.62, 0.46], [0.28, 0.46]], [[0.02, 0.98], [-0.06, 0.8]], [[0.05, 0], [0.52, 0]]],
  I: [[[0.5, 0], [0.5, 1]]],
  X: [[[0.05, 1], [0.95, 0]], [[0.95, 1], [0.05, 0]]],
  A: [[[0, 0], [0.5, 1], [1, 0]], [[0.2, 0.32], [0.8, 0.32]]],
  R: [[[0.15, 0.1], [0.15, 1], [0.6, 1], [0.86, 0.88], [0.86, 0.66], [0.6, 0.54], [0.15, 0.54]], [[0.5, 0.54], [0.86, 0.08], [1.1, 0.02], [1.2, 0.16]]],
  E: [[[1, 0.86], [0.95, 1], [0.15, 1], [0.15, 0], [0.95, 0], [1, 0.14]], [[0.15, 0.52], [0.75, 0.52]]],
}

// --------------------------------------------------------- station and signs ----
/** A roof sheet with its white fascia, dark below. */
function roof(P: Parts, faces: V3[][], edges: [V3, V3][], t: number, mid: V3) {
  for (const f of faces) { poly(P.red, f, [0, 0, 1]); poly(P.dark, f.map((q) => sub(q, [0, 0, t])), [0, 0, -1]) }
  for (const [a, b] of edges) { const n = unit([b[1] - a[1], a[0] - b[0], 0]), s = dot(n, sub(mul(add(a, b), 0.5), mid)) > 0 ? n : mul(n, -1); poly(P.white, [a, b, sub(b, [0, 0, t]), sub(a, [0, 0, t])], s) }
}
const SHADES: P2[] = [[94.1, -13.5], [99.4, -11.1], [96.7, -19.2], [95.4, -9.5], [100.6, -7], [102.2, -16.5], [98, -15.1], [100.8, -20.4], [103.5, -12.4], [91, -22.7], [92.7, -17.4], [94.9, -24]]
function station(P: Parts, fine: boolean) {
  const r0 = M(114.6, -27.9, 48.9), r1 = M(118.8, -14.5, 49.3), r2 = M(121.4, -6.5, 50.6), r3 = M(123.8, 3.2, 53.4)
  const e0 = M(121.3, -29.2, 46.9), e1 = M(124.8, -17.8, 46.4), e2 = M(126.6, -12.2, 47), e3 = M(125, -3, 51.8)
  const v0 = M(109.6, -27.7, 46.4), v1 = M(110.9, -14, 45.8), v2 = M(112.6, -6.7, 45.9), v3 = M(119.5, -0.3, 50.1)
  const w0 = M(105.6, -25.2, 46.8), w1 = M(107.6, -13, 46.6), w2 = M(110, -6.4, 46.6), x0 = M(102.8, -22.6, 46), x1 = M(105.6, -14, 46), x2 = M(108.3, -6.3, 46.1)
  roof(P, [[r0, e0, e1, r1], [r1, e1, e2, r2], [r2, e2, e3, r3], [r0, r1, v1, v0], [r1, r2, v2, v1], [r2, r3, v3, v2], [v0, v1, w1, w0], [v1, v2, w2, w1], [w0, w1, x1, x0], [w1, w2, x2, x1]],
    [[r0, e0], [e0, e1], [e1, e2], [e2, e3], [e3, r3], [r3, v3], [v3, v2], [v2, w2], [w2, x2], [x2, x1], [x1, x0], [x0, w0], [w0, v0], [v0, r0]], 0.55, M(114, -14, 47))
  const a = M(96.9, -28.3, 47.5), b = M(105.3, -31.1, 46.9), c = M(113.7, -33.7, 46.4), d = M(115.4, -28.3, 47), e = M(109.2, -26, 47.2), g = M(98.8, -22.6, 47.9)
  roof(P, [[a, b, e, g], [b, c, d, e]], [[a, b], [b, c], [c, d], [d, e], [e, g], [g, a]], 0.5, M(106, -28, 47))
  // Dark posts, wherever neither train passes.
  const posts: [number, number, number][] = [[112.9, -9, 45.4], [109.2, -17, 45.6], [107.8, -23.6, 45.8], [117.3, -10.8, 47.8], [115.2, -17.6, 47.9], [113, -24.6, 48], [121.6, -28, 46], [124.3, -18.2, 45.8], [125.9, -12.6, 46.2], [105.2, -22.4, 45.7], [107, -15.5, 45.7], [98.6, -27.4, 46.6], [105, -29.6, 46.2], [125.4, -1.6, 51]]
  for (const [x, y, z] of posts) { const q: V3[] = [[x, y, GROUND - SUNK], [x, y, z - DATUM]]; if (!free(q, 0.2, place(1640), 0)) { console.log('station post in the way at', x, y); continue } tube(P.dark, q, [0.24, 0.24], 4) }
  // The platforms, between and beside the two tracks, 0.45 m over the rails.
  const deck = (R: P2[], z = 40.05) => { walls(P.orange, R, GROUND - SUNK, z - DATUM); poly(P.deck, R.map(([x, y]) => M(x, y, z)), [0, 0, 1]) }
  if (fine) {
    // Travelling north: the entry platform is on the left, the island on the right; both follow the bend in the track.
    const S = [1624, 1627, 1630, 1634, 1640, 1645, 1648].map((q) => F[place(q)]), q = (f: TrackFrame, l: number): P2 => { const c = level(f, l, 0); return [c[0], c[1]] }
    for (const sg of [1, -1]) for (let i = sg > 0 ? 0 : 2; i + 1 < S.length; i++) {
      const w = (f: TrackFrame, k: number) => (sg > 0 ? 4.2 : 3.2 + k * 0.35), R: P2[] = [q(S[i], sg * 0.95), q(S[i + 1], sg * 0.95), q(S[i + 1], sg * w(S[i + 1], i + 1)), q(S[i], sg * w(S[i], i))], H = 40.05 - DATUM, G = GROUND - SUNK
      poly(P.deck, R.map(([x, y]): V3 => [x, y, H]), [0, 0, 1])
      const side = (a: P2, b: P2, n: V3) => poly(P.orange, [[...a, G], [...b, G], [...b, H], [...a, H]] as V3[], n)
      side(R[0], R[1], mul(S[i].left, -sg)); side(R[3], R[2], mul(S[i].left, sg))
      if (i === (sg > 0 ? 0 : 2)) side(R[0], R[3], mul(S[i].t, -1))
      if (i + 2 === S.length) side(R[1], R[2], S[i].t)
    }
    deck([[118.9, -28.6], [123.9, -12.4], [126.3, -13.2], [121.3, -29.3]])
    // The second loading track, level beside the first.
    const E: P2[] = [[110.1, -37.4], [111.6, -35.9], [113.3, -34.7], [117.2, -31], [118.5, -29.5], [124, -11.4], [124.4, -8.7], [124.1, -6.7], [123.1, -2], [123.1, 0.6]]
    for (let i = 0; i + 1 < E.length; i++) for (const sg of [0.5, -0.5]) { const [p, o] = [E[i], E[i + 1]], n = unit([p[1] - o[1], o[0] - p[0], 0]); tube(P.white, [M(p[0] + n[0] * sg, p[1] + n[1] * sg, 39.55), M(o[0] + n[0] * sg, o[1] + n[1] * sg, 39.55)], [0.1, 0.1], 3) }
    // The operators' booth in stone, with its band of glass left plain.
    const B: P2[] = [[118.3, -8.1], [118.8, -6.6], [120, -6.1], [121, -6.9], [120.7, -9.4]]
    walls(P.stone, B, GROUND - SUNK, 43.6 - DATUM); poly(P.stone, B.map(([x, y]) => M(x, y, 43.6)), [0, 0, 1])
  }
  // The queue's white funnel shades.
  const n = fine ? 9 : 4
  for (const [x, y] of SHADES) {
    const c = M(x, y, 0), rim = Array.from({ length: n }, (_, k): V3 => [x + 1.6 * Math.cos((k / n) * 2 * Math.PI), y + 1.6 * Math.sin((k / n) * 2 * Math.PI), 45 - DATUM]), low: V3 = [x, y, (fine ? 43.7 : 44) - DATUM]
    poly(P.white, rim, [0, 0, 1])
    rim.forEach((q, k) => poly(P.white, [q, rim[(k + 1) % n], low], sub(mul(add(q, rim[(k + 1) % n]), 0.5), [c[0], c[1], q[2] + 1.2])))
    if (fine) tube(P.white, [[x, y, GROUND - SUNK], low], [0.16, 0.16], 4)
  }
}
/** The entrance canopy with the ride's name and the running family over it. */
function entrance(P: Parts, fine: boolean) {
  const z = (x: number, y: number) => -0.02 * x + 0.125 * y + 47.495, ringOf: P2[] = [[79.2, -19.6], [80.3, -17.3], [81.8, -14], [83, -11.5], [83.7, -10], [84, -14.7], [83.9, -21.1]], R = ringOf.map(([x, y]) => M(x, y, z(x, y))), t = 0.75
  const centre: V3 = M(82.5, -15.5, 44)
  poly(P.white, R, [0, 0, 1]); poly(P.white, R.map((q) => sub(q, [0, 0, t])), [0, 0, -1])
  R.forEach((a, i) => { const b = R[(i + 1) % R.length], n0 = unit([b[1] - a[1], a[0] - b[0], 0]), n = dot(n0, sub(a, centre)) > 0 ? n0 : mul(n0, -1), h: V3 = [0, 0, -0.22]; poly(P.red, [a, b, add(b, h), add(a, h)], n); poly(P.white, [add(a, h), add(b, h), sub(b, [0, 0, t]), sub(a, [0, 0, t])], n) })
  for (const [x, y] of [[83.1, -12], [82.2, -14.8]] as P2[]) tube(P.white, [[x, y, GROUND - SUNK], [x, y, z(x, y) - DATUM - t]], [0.18, 0.18], fine ? 6 : 3)
  const S: P2[] = [[80.4, -20], [80.9, -17.8], [83.4, -18.6], [83.4, -20.6]]
  walls(P.stone, S, GROUND - SUNK, 42.9 - DATUM)
  // The letters stand along the west edge; one unit of the traced photo is 5 m.
  const a: V3 = M(82.7, -12.1, 0), b: V3 = M(80.5, -16.9, 0), d = unit([b[0] - a[0], b[1] - a[1], 0]), out: V3 = [d[1], -d[0], 0], K = 5
  const at = (u: number, v: number, w: number): V3 => { const c = add(mul(add(a, b), 0.5), add(mul(d, u * K), mul(out, w - 0.15))); return [c[0], c[1], z(c[0], c[1]) - DATUM + v * K + 0.02] }
  const pts = (q: number[]): Pt[] => Array.from({ length: q.length / 2 }, (_, i) => [q[2 * i] / 1000, q[2 * i + 1] / 1000] as Pt)
  // The second O is a plain oval behind the baby; its traced outline runs into the figure's shadow.
  const o2 = Array.from({ length: fine ? 12 : 6 }, (_, i): Pt => { const g = (i / (fine ? 12 : 6)) * 2 * Math.PI; return [0.0835 + 0.04 * Math.cos(g), 0.074 + 0.075 * Math.sin(g)] })
  LETTERS.forEach((L, k) => { if (k !== JACK) cutout(P.white, k === JACK - 1 ? o2 : slit(L.map(pts)), at, 0.3, fine ? -0.1 : undefined) })
  if (fine) cutout(P.stone, pts(LETTERS[JACK][0]), at, 0.36)
  for (const G of FIGURES) { const o = slit(fine ? G.map(pts) : [pts(G[0]).filter((_, i, l) => l.length < 20 || i % 4 === 0)]); cutout(P.red, o, at, 0.04); back(P.red, o, at) }
}
/** The baby drawn on the second O. */
const JACK = 9
/** The back of a flat figure. */
const back = (p: Part, o: Pt[], at: (u: number, v: number, w: number) => V3) => cutout(p, o, (u, v, w) => at(u, v, -w), 0.05)
/** An outline with its holes joined to it by slits, one ring for the ear clipper. */
function slit(L: Pt[][]): Pt[] {
  const area = (q: Pt[]) => q.reduce((s, p, i) => s + p[0] * q[(i + 1) % q.length][1] - q[(i + 1) % q.length][0] * p[1], 0)
  let o = area(L[0]) < 0 ? [...L[0]].reverse() : [...L[0]]
  for (const h0 of L.slice(1).sort((a, b) => Math.max(...b.map((q) => q[0])) - Math.max(...a.map((q) => q[0])))) {
    const h = area(h0) > 0 ? [...h0].reverse() : h0, edges = [o, h].flatMap((q) => q.map((p, i) => [p, q[(i + 1) % q.length]] as [Pt, Pt]))
    const side = (a: Pt, b: Pt, c: Pt) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))
    let best: [number, number, number] = [Infinity, 0, 0]
    o.forEach((p, i) => h.forEach((q, j) => { const l = Math.hypot(p[0] - q[0], p[1] - q[1]); if (l < best[0] && !edges.some(([a, b]) => ![a, b].includes(p) && ![a, b].includes(q) && side(p, q, a) !== side(p, q, b) && side(a, b, p) !== side(a, b, q))) best = [l, i, j] }))
    const [, i, j] = best
    o = [...o.slice(0, i + 1), ...h.slice(j), ...h.slice(0, j + 1), ...o.slice(i)]
  }
  return o
}
/** The painted arch on the pier with the family's emblem: two pairs of legs that meet overhead. */
function arch(P: Parts, fine: boolean) {
  const a: V3 = M(66.7, -10.95, 0), b: V3 = M(74.9, -9.4, 0), d = unit(sub(b, a)), n: V3 = [-d[1], d[0], 0], L = Math.hypot(...sub(b, a)), c = mul(add(a, b), 0.5), m = fine ? 12 : 6
  const spine = (k: number) => { const u = -1 + (2 * k) / m, x = (L / 2) * Math.sign(u) * Math.pow(Math.abs(u), 0.9), z = 46.7 - 7.1 * Math.pow(Math.abs(u), 2.2); return { p: add(c, add(mul(d, x), [0, 0, z])), u } }
  const G = GROUND - SUNK
  for (let k = 0; k < m; k++) {
    const A = spine(k), B = spine(k + 1), u = (A.u + B.u) / 2, paint = !fine ? P.red : [P.white, P.red, P.red, P.dark, P.orange, P.red][Math.min(5, Math.floor((1 - Math.abs(u)) * 7))]
    const w = (q: number) => 0.55 + 0.35 * Math.abs(q), t = 0.42, dir = unit(sub(B.p, A.p)), up = unit(cross(n, dir)[2] > 0 ? cross(n, dir) : mul(cross(n, dir), -1))
    const parts: [number, number][] = Math.abs(u) > 0.62 && fine ? [[0.3, 1], [-1, -0.3]] : [[-1, 1]]
    for (const [v0, v1] of parts) {
      const S = (q: typeof A, v: number, h: number): V3 => { const r = add(q.p, add(mul(n, v * w(q.u)), mul(up, h * t))); return [r[0], r[1], Math.max(G, r[2])] }
      poly(paint, [S(A, v0, 1), S(A, v1, 1), S(B, v1, 1), S(B, v0, 1)], up); poly(paint, [S(A, v0, -0.2), S(A, v1, -0.2), S(B, v1, -0.2), S(B, v0, -0.2)], mul(up, -1))
      poly(paint, [S(A, v1, 1), S(B, v1, 1), S(B, v1, -0.2), S(A, v1, -0.2)], n); poly(paint, [S(A, v0, 1), S(B, v0, 1), S(B, v0, -0.2), S(A, v0, -0.2)], mul(n, -1))
    }
  }
  // The emblem on both faces: an oval ring round a lower-case i.
  const e = add(c, [0, 0, 47.95]), k = fine ? 16 : 8, oval = (r: number, w: number): V3[] => Array.from({ length: k }, (_, i) => { const g = (i / k) * 2 * Math.PI; return add(e, add(mul(d, 1.25 * r * Math.cos(g)), add([0, 0, 0.85 * r * Math.sin(g)], mul(n, w)))) })
  const E0 = oval(1, 0.3), E1 = oval(1, -0.3)
  E0.forEach((q, i) => { const j = (i + 1) % k; poly(P.white, [q, E0[j], E1[j], E1[i]], sub(mul(add(q, E0[j]), 0.5), e)) })
  for (const s of [1, -1]) {
    const o = mul(n, s); poly(P.dark, oval(1, 0.3 * s), o)
    if (!fine) { poly(P.red, oval(0.8, 0.32 * s), o); continue }
    poly(P.orange, oval(0.88, 0.32 * s), o); poly(P.red, oval(0.84, 0.34 * s).map((q) => (q[2] < e[2] + 0.2 ? q : [q[0], q[1], e[2] + 0.2] as V3)), o); poly(P.dark, oval(0.62, 0.36 * s), o)
    const box = (x: number, y: number, hx: number, hy: number) => poly(P.orange, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => add(e, add(mul(d, x + p * hx), add([0, 0, y + q * hy], mul(n, 0.4 * s))))), o)
    box(0, -0.25, 0.15, 0.4); box(0, 0.5, 0.17, 0.17)
  }
}
/** The grated walkway and railing on the lagoon side of the launch. */
function launchWalk(P: Parts, fine: boolean) {
  const K = [F[place(47)], F[place(88)], F[place(130)]]
  for (let i = 0; i < 2; i++) {
    const a = K[i], b = K[i + 1], h = 0.35, q = (f: TrackFrame, l: number, z: number): V3 => { const c = level(f, -l, 0); return [c[0], c[1], 39.62 - DATUM + z] }
    poly(P.deck, [q(a, 1.3, h), q(a, 2.6, h), q(b, 2.6, h), q(b, 1.3, h)], [0, 0, 1], true); poly(P.deck, [q(a, 2.6, h), q(a, 2.6, h - 0.35), q(b, 2.6, h - 0.35), q(b, 2.6, h)], sub(q(a, 3, 0), q(a, 2, 0)))
    if (fine) for (const z of [0.95, 1.45]) tube(P.deck, [q(a, 2.6, z), q(b, 2.6, z)], [0.07, 0.07], 3)
  }
  if (fine) for (let s = 47; s <= 130; s += 4) { const c = level(F[place(s)], -2.6, 0); tube(P.deck, [[c[0], c[1], s % 8 === 7 ? 0 : 39.6 - DATUM], [c[0], c[1], 41.07 - DATUM]], [0.08, 0.08], 3) }
}

// ------------------------------------------------------------------ train ----
/** A car of two rows of two, its nose piece in front on the first. x forward, y left, z up from the rails' tops. */
function car(lead: boolean): CarParts {
  const red = new Part(), dark = new Part(), navy = new Part(), orange = new Part(), gold = new Part()
  // The body: a side outline drawn across; high behind each row, cut down where the riders climb in.
  const side: P2[] = [[1.26, 0.35], [1.26, 0.85], [0.95, 0.98], [0.42, 0.72], [0.2, 0.72], [0.05, 1.12], [-0.12, 1.12], [-0.72, 0.72], [-0.95, 0.72], [-1.1, 1.12], [-1.27, 1.12], [-1.27, 0.35]], w = 0.74
  const at = (y: number) => (q: P2): V3 => [q[0], y, q[1]]
  for (const s of [1, -1]) {
    for (const T of clip(side as Pt[])) poly(red, (T as P2[]).map(at(s * w)), [0, s, 0])
    poly(gold, ([[0.42, 0.6], [0.2, 0.6], [0.2, 0.45], [0.42, 0.45]] as P2[]).map(at(s * (w + 0.02))), [0, s, 0]); poly(navy, ([[-0.1, 0.62], [-0.85, 0.62], [-0.85, 0.4], [-0.1, 0.4]] as P2[]).map(at(s * (w + 0.02))), [0, s, 0])
    slab(dark, [0.8, s * 0.6, 0.02], [0.24, 0, 0], [0, 0.14, 0], [0, 0, 0.2]); slab(dark, [-0.8, s * 0.6, 0.02], [0.24, 0, 0], [0, 0.14, 0], [0, 0, 0.2])
  }
  side.forEach((a, i) => { const b = side[(i + 1) % side.length], n: V3 = [a[1] - b[1], 0, b[0] - a[0]], o = mul(n, -1); if (i === side.length - 1) { poly(dark, [at(w)(a), at(-w)(a), at(-w)(b), at(w)(b)], [0, 0, -1]); return } poly(red, [at(w)(a), at(-w)(a), at(-w)(b), at(w)(b)], o[2] < 0 && Math.abs(o[2]) > Math.abs(o[0]) ? n : o[0] === 0 ? [0, 0, 1] : [Math.sign(b[1] - a[1] || 1) * (a[0] > 1.2 || b[0] > 1.2 ? 1 : 0) || o[0], 0, Math.abs(o[2])]) })
  for (const x of [0.16, -1.0]) for (const s of [1, -1]) { slab(navy, [x - 0.02, s * 0.35, 1.22], [0.09, 0, 0], [0, 0.24, 0], [-0.04, 0, 0.3], 'd'); slab(dark, [x + 0.2, s * 0.35, 1.05], [0.05, 0, 0.02], [0, 0.17, 0], [-0.05, 0, 0.22], 'da') }
  if (lead) {
    const n0: V3[] = [[1.26, w, 0.85], [1.26, -w, 0.85], [2.05, -w * 0.72, 0.42], [2.05, w * 0.72, 0.42]], low = n0.map((q): V3 => [q[0], q[1], 0.28])
    poly(orange, n0, [0.5, 0, 1]); poly(dark, [n0[2], n0[3], low[3], low[2]], [1, 0, 0]); poly(red, [n0[0], n0[3], low[3], low[0]], [0, 1, 0]); poly(red, [n0[1], n0[2], low[2], low[1]], [0, -1, 0]); poly(dark, low, [0, 0, -1])
    const q = (u: number, y: number): V3 => [1.3 + u * 0.7, y, 0.845 - u * 0.38]
    poly(navy, [q(0.08, 0.5), q(0.08, -0.5), q(0.95, -0.42), q(0.95, 0.42)], [0.5, 0, 1]); poly(gold, [q(0.36, 0.13), q(0.36, -0.13), q(0.9, -0.13), q(0.9, 0.13)], [0.5, 0, 1]); poly(gold, [q(0.12, 0.12), q(0.12, -0.12), q(0.28, -0.12), q(0.28, 0.12)], [0.5, 0, 1])
  }
  const list: CarParts = [{ part: red, material: COLOURS.red }, { part: dark, material: COLOURS.dark }, { part: navy, material: COLOURS.navy }, { part: gold, material: COLOURS.gold }]
  if (lead) list.push({ part: orange, material: COLOURS.orange })
  // The plates on the nose lie on its paint.
  for (const p of [navy, gold]) if (lead) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i - 1] > 1.28) p.pos[i] += p === gold ? 0.05 : 0.025
  return list
}

// ------------------------------------------------------------------ build ----
/** By night the plate is lit from its rim. */
const lit: Partial<Record<Name, (p: V3, n: V3) => number>> = { face: () => 0.75 }
async function build(file: string, fine: boolean, tris: number, bytes: number) {
  const P = Object.fromEntries(Object.keys(COLOURS).map((k) => [k, new Part()])) as Parts
  // What the low model has no colour for.
  if (!fine) { P.stone = P.deck; P.orange = P.red; P.face = P.gold; P.blue = P.white; P.navy = P.dark }
  const count = (name: string, f: () => void) => { const n = () => [...new Set(Object.values(P))].reduce((s, q) => s + q.triangles, 0), a = n(); f(); if (process.env.REPORT) console.log(`  ${name} ${n() - a}`) }
  count('track', () => (fine ? fineTrack(P) : broadTrack(P))); count('trestle', () => trestle(P, fine)); count('walkways', () => walkways(P, fine)); count('columns', () => columns(P, fine)); count('loop legs', () => loopLegs(P, fine))
  count('tubes', () => screamTubes(P, fine)); count('emblem', () => emblem(P, fine)); count('station', () => station(P, fine)); count('entrance', () => entrance(P, fine)); count('arch', () => arch(P, fine)); count('launch walk', () => launchWalk(P, fine))
  const seen = new Set<Part>(), parts = (Object.keys(COLOURS) as Name[]).filter((k) => P[k].triangles && !seen.has(P[k]) && seen.add(P[k])).map((k) => ({ part: P[k], material: lit[k] ? { ...COLOURS[k], floodlight: lit[k] } : COLOURS[k] }))
  const run = fine ? ride() : undefined
  if (run) console.log(run.report)
  const n = parts.reduce((s, { part }) => s + part.triangles, 0) + (run?.nodes ?? []).reduce((s, q) => s + q.parts.reduce((k, c) => k + c.part.triangles, 0), 0)
  console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  const glb = writeGlb('Incredicoaster', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 41.7, trackLength: 1658 }, run)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  console.log(`${out}: ${n} triangles, ${glb.length} bytes`)
  if (!process.env.LOOSE && (n > tris || glb.length > bytes)) throw new Error(`${file}: over budget`)
  await Bun.write(out, glb)
}
/** Six cars once round: launched to 55 mph, driven up the lift, trimmed on four block brakes. */
const ride = () => { const lead = car(true), rest = car(false); return train(F, [lead, rest, rest, rest, rest, rest], { start: 1634, lift: LAUNCH[0], crest: LAUNCH[0], brake: FINAL[0], creep: 2.2, chain: 2.2, losses: LOSSES, dwell: 9, drives: [{ from: 41, to: 127, speed: 24.6 }, { from: 299, to: 328, speed: 7 }, { from: 478, to: 536, speed: 8 }, { from: 536, to: 558, speed: 5 }, { from: 929, to: 949, speed: 9 }, { from: 1194, to: 1224, speed: 7.5 }, { from: 1334, to: 1352, speed: 6 }] }, { pitch: 2.72, base: 1.6, off: 0.07, twist: 2.5 }) }
const LOSSES: P2 = [0.004, 0.0004]
if (import.meta.main) {
  report(F, place(560), place(FINAL[0]), LOSSES)
  await build('dlr-incredicoaster.glb', false, 6500, 250_000)
  await build('dlr-incredicoaster.detail.glb', true, 40_000, 1_500_000)
}
