/**
 * Kosciuszko Bridge (2017 and 2019; HNTB, lead designer of the first span)
 * over Newtown Creek, between Brooklyn and Queens — procedural, CC0-1.0, no
 * textures.
 * bun generators/nyc-kosciuszko-bridge.ts
 *
 * The whole bridge as one placement, over the whole of its OSM outline: two
 * cable-stayed spans side by side, the curving concrete viaducts at both ends,
 * and the walled approach in Queens with the two streets that pass under it.
 *
 * What makes it the Kosciuszko Bridge: it is not a pair of two-tower bridges.
 * Each span hangs from a single tower of two free-standing legs, and the two
 * towers stand on opposite banks: the eastbound's in Brooklyn, the westbound's
 * in Queens, so the two fans cross. The top five stays of every fan are red,
 * the nine below them pale.
 *
 * Dates (Wikipedia, "Kosciuszko Bridge"; NYSDOT press release 2019-08-28): the
 * eastbound span opened on 27 April 2017; the 1939 truss bridge's main span was
 * lowered on 26 July 2017; the westbound span, with the cycle and foot path,
 * opened on 29 August 2019.
 *
 * Frame: x across the bridge (+x to the right of Queens-bound traffic, south-
 * east), y along it toward Queens, z up, metres as the map scales a model;
 * origin midway between the eastbound tower's legs. Placed at bearing 41.575,
 * the line of the eastbound stay planes in the lidar.
 *
 * Height. z is NAVD88 + 1.63: z = 0 is the creek as the map lays it. Both
 * towers stand on the banks, so the lowest vertex is a foot about 4 m up. All
 * feet run down to the map's terrain (Mapterhorn, sampled every 10 m).
 *
 * Measured (NOAA Digital Coast 9306, "2017 NYC Topobathy Lidar", flown 4 to 16
 * May 2017, a week or two after the eastbound span opened, public domain,
 * https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/laz/geoid18/9306/index.html):
 * the eastbound deck's edges, heights and cross fall every 20 m (`EB`); its
 * legs, tops 92.7 m NAVD88, 31.2 m apart; all 56 stays, by where they meet the
 * leg and the deck (`MAIN`, `BACK`); its tower's pedestals. USGS's
 * NY_NewYorkCity point cloud was flown here on 6 April 2014 by its own GPS
 * times and shows only the old bridge: none of it is used. The old bridge also
 * stands in the 2017 cloud, beside the eastbound span; none of it is used.
 *
 * Supports (New York State orthophotos, orthos.its.ny.gov, within about 1 m):
 * the eastbound's piers and abutments from the girders' ends in 2016, before the
 * deck was cast; the westbound's from its footings and piles in 2018; the walls
 * of 54th Road and 54th Avenue from 2016 to 2022, aslant as the streets are, each
 * street and its sidewalks in one opening. Two piers stand along 56th Road, not
 * square to the deck. The columns' places on a pier are from park photos.
 * A column of the westbound stands in the sidewalk of Cherry Street (y = -148)
 * and the eastbound tower at the edge of the park's paving: both as built.
 *
 * Westbound span: newer than every public lidar survey. Its plan is from the
 * New York State orthophotos of 2020, 2022 and 2024 (orthos.its.ny.gov) and the
 * OSM outline, which lies about 2 m off beside its tower and is straightened
 * there: tower at y = 119.3, deck joints at y = -68 and 223. Its size agrees
 * with the published 952 ft. ESTIMATED: its deck's height, taken as the
 * eastbound's plane carried on across the gap (it meets the old road's 2017
 * height at both ends, and photos show the two decks level); its legs' height
 * and its stays' places, the eastbound's scaled to its own spans. The roadway
 * profile lists its ways as unsurveyed.
 *
 * Published: eastbound spans 624 and 377 ft, 1,001 ft together (the joints in
 * the orthophoto: 306 m); towers 287 ft; 56 stays a span (HNTB; Wikipedia;
 * NYSDOT); path 20 ft wide.
 *
 * OSM: outline relation/14974754, the paved median between the decks in Queens
 * (way/1119677951, way/1119677952), and the streets the piers stand clear of.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>):
 * - "Kosciuszko Bridge 2025a.jpg", "... 2025b.jpg", "... 2025c.jpg", "...
 *   2025d.jpg", Antony-22, CC BY-SA 4.0: both spans from the south-east; stays,
 *   leg grooves, fascia, stay anchors past the girder;
 * - "Calvary Cemetery Queens Section 45 2025.jpg" and "... Section 6B
 *   2025c.jpg", Antony-22, CC BY-SA 4.0: from the north-west; the Queens
 *   approach, its wall, and the path's ramp;
 * - "K-bridge south pylons jeh.jpg" and "Koscuiuszko walkway & cables jeh.jpg",
 *   Jim.henderson, CC BY-SA 4.0: leg tops, the path, its fence and lamps;
 * - "Kosciuszko Bridge July 2022.jpg", "Kosciuszko Bridge November 2022.jpg",
 *   "Under the K Bridge Park 047.jpg", "... 048.jpg", "... 084.jpg", "... 099.jpg",
 *   "... 105.jpg", "... 113.jpg", Kidfly182, CC BY-SA 4.0, and "Under the
 *   K Bridge Park 146.jpg", Kidfly182, CC BY 4.0: piers, girders, floor beams;
 * - "BklynQns Expy Kosciuszko 01.jpg", Tdorante10, CC BY-SA 4.0: stay sleeves,
 *   the floodlights on the legs;
 * - "Kosciusko Bridge illuminated at night.jpg", Edom31, CC BY-SA 4.0, and
 *   "Kosciuszko Bridge.jpg", Mike Sinko, CC BY 2.0: the bridge lit at night.
 *
 * Night: the legs and stays are washed in light whose colours change. A model
 * can't change colour, so both are floodlit in their own: pale legs, red and
 * white stays, one of the schemes photographed. The street lamps are lit.
 *
 * Estimated besides: the westbound pier at y = 437 and the path ramp's own piers;
 * girder depths; the path ramp's grade between its surveyed ends.
 * Left out: sign gantries, the median lamps, drain pipes, inspection rails.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, FLOODLIGHT, type Swatch } from './palette'
import { bead, face, groundAt, merged, piecewise, rod, stations, strip, type GroundGrid } from './bridge-kit'
import { box, countParts, loftSolid } from './nyc-manhattan-bridge'

const DATUM = 1.63 // the map's creek, -1.63 m NAVD88, is z = 0
const H = (navd: number) => navd + DATUM

/** A section across a deck: its left (north-west) edge and its right one, each [x, y, roadway height in NAVD88]. */
type Row = [number, number, number, number, number, number]
const EB_PLAIN: Row[] = [
  [-103.2, -406, 24.34, -75.5, -422.6, 24.92], [-93.2, -388.7, 24.75, -65.6, -405, 25.79], [-83.9, -372, 25.09, -55.9, -387.2, 26.57],
  [-75.1, -355, 25.39, -46.6, -369.2, 27.15], [-66.5, -337.6, 25.68, -37.9, -351, 27.53], [-59, -320.6, 25.96, -29.7, -332.5, 27.8],
  [-51.9, -302.4, 26.25, -22.1, -313.7, 28.09], [-44.7, -283.2, 26.54, -15.1, -294.8, 28.37], [-39.4, -266.5, 26.82, -9.1, -275.5, 28.66],
  [-34.3, -247.7, 27.09, -4.1, -255.9, 28.93], [-29.6, -228.9, 27.39, 0.4, -236.1, 29.2], [-25.4, -211, 27.71, 4.3, -216.3, 29.48],
  [-21.5, -189.4, 28.02, 7.5, -196.3, 29.75], [-19, -172.1, 28.33, 10.1, -176.3, 30.03], [-16.6, -153.7, 28.61, 12.3, -156.2, 30.34],
  [-15.3, -135, 28.97, 13.4, -136, 30.59], [-15.1, -115, 29.38, 14.2, -115.8, 30.75], [-14.5, -94.5, 29.88, 14.7, -95.5, 30.86],
  [-13.4, -72.7, 30.32, 15, -75.3, 31.02], [-14, -56.4, 30.68, 15.1, -55.1, 31.26], [-14.7, -35.1, 30.94, 15, -34.8, 31.54],
  [-14.8, -15, 31.19, 14.9, -14.6, 31.79], [-14.9, 5, 31.36, 14.8, 5.6, 31.96], [-14.9, 26.1, 31.45, 14.7, 25.8, 32.02],
  [-15, 46.1, 31.46, 14.6, 46.1, 32.02], [-15.1, 66.2, 31.39, 14.5, 66.3, 31.96], [-15.2, 86.2, 31.23, 14.4, 86.5, 31.82],
  [-15.2, 106.3, 30.97, 14.3, 106.8, 31.57], [-15.3, 127.3, 30.62, 14.2, 127, 31.21], [-15.4, 147.4, 30.12, 14.1, 147.2, 30.81],
  [-15.5, 167.4, 29.47, 14, 167.4, 30.38], [-15.5, 187.5, 28.75, 13.7, 187.7, 29.93], [-16.5, 206.6, 28.09, 12.9, 207.9, 29.44],
  [-17.6, 225.8, 27.49, 11.7, 228.1, 28.92], [-19.4, 245.2, 26.91, 10.2, 248.3, 28.33], [-21.2, 264.6, 26.31, 8.2, 268.4, 27.76],
  [-23.9, 284.8, 25.77, 5.8, 288.5, 27.15], [-26.6, 303.9, 25.26, 2.6, 308.4, 26.51], [-29.8, 322.8, 24.74, -0.9, 328.4, 25.86],
  [-33.8, 342.8, 24.17, -4.9, 348.2, 25.26], [-37.5, 360.8, 23.57, -9.7, 367.8, 24.65], [-42.6, 380.4, 23.01, -14.6, 387.5, 24.11],
  [-47.7, 400, 22.63, -19.4, 407.1, 23.61], [-52.7, 419.6, 22.49, -24.3, 426.7, 23.25], [-57.6, 439.2, 22.42, -29.1, 446.4, 23],
  [-62.6, 458.8, 22.33, -34, 466, 22.9], [-67.5, 478.4, 22.22, -38.9, 485.7, 22.81], [-72.6, 497.8, 22.14, -43.7, 505.3, 22.77],
  [-77.8, 517.2, 22.17, -48.6, 524.9, 22.81], [-83, 536.7, 22.38, -53.4, 544.6, 23.02], [-88.1, 556.1, 22.71, -58.3, 564.2, 23.33],
  [-93.3, 575.5, 23.1, -63.1, 583.9, 23.6], [-98.5, 595.1, 23.52, -68, 603.5, 23.75], [-103.6, 614.6, 23.95, -72.8, 623.1, 23.84],
  [-109, 635.1, 24.3, -77.7, 642.8, 23.84], [-114.1, 654.6, 24.61, -82.6, 662.4, 23.73], [-119.2, 674.1, 24.87, -87.4, 682, 23.62],
  [-122.5, 686.8, 25.12, -92.3, 701.7, 23.62],
]
const WB_PLAIN: Row[] = [
  [-131.7, -389.1, 23.95, -108.3, -401.9, 24.43], [-121.8, -371.7, 23.96, -98.8, -384.8, 24.82], [-112.3, -354.9, 23.94, -89.4, -367.6, 25.16],
  [-103.4, -338.9, 24.04, -80.2, -350.3, 25.47], [-95.1, -321.6, 24.23, -71.7, -332.7, 25.76], [-87.3, -304.2, 24.53, -63.6, -314.9, 26.05],
  [-80.4, -287.3, 24.83, -56.1, -296.8, 26.34], [-74, -269.8, 25.13, -49.5, -278.3, 26.62], [-67.7, -251.2, 25.38, -43, -259.9, 26.91],
  [-62.8, -233.5, 25.68, -38.1, -241, 27.2], [-58.8, -216.7, 26, -33.5, -221.9, 27.52], [-54.8, -197.7, 26.29, -29, -202.9, 27.83],
  [-51.6, -179.6, 26.63, -26, -183.5, 28.13], [-49.1, -160.8, 26.93, -23.1, -164.2, 28.45], [-47.4, -142.8, 27.22, -21.1, -144.7, 28.79],
  [-46.2, -124.7, 27.68, -19.8, -125.2, 29.17], [-45.9, -105.2, 28.37, -19.3, -105.6, 29.61], [-47.3, -86.9, 29.16, -19, -86, 30.05],
  [-48.7, -67.7, 29.78, -19, -66.4, 30.46], [-49, -48.4, 30.2, -19.2, -46.9, 30.79], [-49.2, -28.1, 30.41, -19.4, -27.4, 31.03],
  [-49.4, -8, 30.62, -19.6, -7.8, 31.25], [-49.6, 11.2, 30.77, -19.8, 11.8, 31.39], [-49.8, 31.2, 30.86, -20, 31.4, 31.45],
  [-50.1, 51.3, 30.88, -20.2, 50.9, 31.44], [-50.3, 70.3, 30.79, -20.5, 70.5, 31.36], [-50.5, 90.4, 30.6, -20.7, 90.1, 31.18],
  [-50.7, 109.5, 30.34, -20.9, 109.7, 30.92], [-50.9, 129.5, 30.01, -21.1, 129.3, 30.57], [-51.1, 148.6, 29.42, -21.3, 148.8, 30.07],
  [-51.3, 168.6, 28.59, -21.5, 168.4, 29.44], [-51.6, 187.8, 27.62, -21.8, 188, 28.73], [-51.8, 207, 26.81, -22, 207.6, 28.06],
  [-51.8, 226.2, 26.15, -22.3, 227.1, 27.45], [-51.4, 245.6, 25.61, -23.7, 246.6, 26.87], [-51.8, 263.1, 25.04, -26.8, 266.1, 26.27],
  [-53.8, 283.1, 24.61, -29.1, 285.6, 25.75], [-56.2, 300.7, 24.19, -31.6, 305, 25.23], [-59.6, 319.9, 23.74, -35, 324.3, 24.7],
  [-63.2, 338.8, 23.22, -38.8, 343.5, 24.15], [-67, 356.7, 22.58, -42.9, 362.6, 23.52], [-71.7, 375.4, 22.03, -47.4, 381.7, 22.98],
  [-76.8, 393.9, 21.75, -52, 400.7, 22.62], [-82.1, 412.3, 21.81, -57.1, 419.6, 22.49], [-87.7, 431.6, 21.9, -62.1, 438.6, 22.42],
  [-93, 449.9, 21.82, -67.1, 457.5, 22.34], [-98.6, 469.3, 21.69, -72.1, 476.4, 22.23], [-103.9, 487.6, 21.58, -77.2, 495.3, 22.15],
  [-109.3, 506, 21.57, -82.3, 514.2, 22.17], [-114.8, 525.3, 21.75, -87.4, 533.2, 22.34], [-119.9, 544.7, 22.06, -92.4, 552.1, 22.64],
  [-124.9, 564.2, 22.56, -97.5, 571, 23.01], [-129.7, 582.7, 23.21, -102.6, 589.9, 23.41], [-134.7, 602.2, 23.91, -107.7, 608.8, 23.82],
  [-139.5, 620.7, 24.58, -112.7, 627.7, 24.18], [-144.5, 640.2, 25.24, -117.8, 646.7, 24.49], [-149.3, 658.7, 25.81, -122.7, 665.6, 24.76],
  [-153.1, 673.3, 26.35, -126.9, 684.7, 25.08],
]
const MID = [-105, -105, -105, -103, -98, -92, -87, -82, -76, -71, -67, -62, -58, -54, -50, -47, -44, -40, -38, -35, -33, -30, -28, -26, -24, -23, -21, -20, -19, -18, -18, -17, -17, -17, -17, -16, -16, -16, -17, -17, -17, -17, -17, -17, -17, -17, -17, -18, -18, -18, -18, -18, -18, -18, -18, -18, -18, -18, -18, -18, -19, -19, -19, -19, -19, -20, -20, -21, -22, -23, -25, -26, -27, -29, -30, -32, -34, -36, -38, -40, -42, -45, -47, -50, -52, -55, -58, -60, -63, -65, -68, -70, -73, -76, -79, -81, -84, -87, -89, -92, -95, -97, -100, -103, -105, -108, -110, -113, -116, -118, -121, -123, -125, -125, -125]
const GROUND: GroundGrid = { y0: -430, x0: -40, step: 10, z: [
  [12, 11.9, 11.6, 11.9, 14.7, 14.5, 14.4, 14.4, 14.2], [11.9, 11.9, 11.7, 11.5, 14, 13.6, 13.8, 13.7, 13.6], [11.8, 11.8, 11.7, 11, 11.1, 13.3, 13.4, 13.4, 13.2],
  [11.6, 11.5, 11.2, 11, 10.7, 13.2, 13.7, 13.4, 13], [11.3, 11.1, 11, 10.7, 10.3, 12.6, 13, 10.7, 10.9], [11.1, 10.9, 10.6, 10.2, 9.9, 10, 10.3, 10.6, 10.8],
  [10.7, 10.5, 9.8, 9.7, 9.5, 9.7, 10.1, 10.1, 10], [9.8, 9.7, 9.5, 9.5, 9.2, 9.1, 9.3, 9.1, 9], [9.6, 9.6, 9.6, 9.2, 8.9, 8.9, 8.9, 8.7, 8.6],
  [9.7, 9.5, 9.4, 9, 8.6, 8.5, 8.5, 8.6, 8.5], [9.6, 9.5, 9.2, 8.9, 8.4, 8.3, 8.3, 8.5, 8.5], [9.6, 9.5, 9.3, 8.8, 8.2, 8.1, 8.2, 8, 8.2],
  [10.3, 9.1, 8.8, 8.7, 8, 7.9, 8, 8, 7.9], [8.7, 8.7, 8.7, 8.7, 7.8, 7.7, 7.6, 7.6, 7.4], [8.4, 8.5, 8.5, 8.5, 7.8, 7.5, 7.4, 7.1, 6.9],
  [8.2, 8.3, 8.2, 8.2, 7.9, 7.3, 7.2, 7, 6.8], [8, 7.9, 7.9, 7.8, 7.7, 7.1, 6.9, 6.9, 6.8], [7.8, 7.7, 7.5, 7.5, 7.4, 6.8, 6.6, 6.6, 6.8],
  [7.4, 7.3, 7.2, 7.2, 7.1, 6.6, 6.6, 6.8, 7], [7.3, 7, 6.9, 6.8, 6.6, 6.6, 6.6, 6.9, 7.1], [6.6, 6.5, 6.7, 6.8, 6.8, 6.8, 6.6, 6.8, 7],
  [6.4, 6.7, 6.8, 6.8, 6.8, 6.8, 6.8, 6.8, 6.8], [6.7, 6.6, 6.6, 6.6, 6.8, 6.8, 6.7, 6.5, 6.6], [6.3, 6.4, 6.6, 6.7, 6.6, 6.3, 6, 6.4, 6.2],
  [6.2, 6.1, 6.2, 6.3, 6.5, 6.3, 6.2, 6.2, 6], [5.8, 6.1, 6.2, 6, 6.4, 6, 6, 6, 5.9], [5.4, 5.6, 5.6, 5.6, 5.7, 5.8, 5.7, 6, 5.8],
  [5.1, 5.6, 5.4, 5.4, 5.4, 5.5, 5.4, 5.5, 5.4], [5.1, 5, 5.1, 5.4, 5.3, 5.4, 5.4, 5.3, 5.2], [5.1, 4.9, 5.1, 5.2, 5.3, 5.3, 5.2, 5.1, 5.1],
  [5.2, 4.9, 5, 5.1, 5.3, 5.3, 5.4, 5, 5], [5.1, 4.9, 5, 5.2, 5.3, 5.3, 5.4, 5, 5.2], [5.1, 4.8, 4.9, 5, 5.2, 5.2, 5.3, 5.4, 5.2],
  [5, 4.9, 4.9, 4.8, 5, 5.1, 5.2, 5.2, 5.2], [5.1, 4.8, 4.8, 4.8, 4.8, 4.9, 4.8, 4.7, 5.1], [4.7, 4.7, 4.9, 5.1, 4.9, 4.7, 4.2, 4.9, 4.9],
  [4.7, 4.8, 4.9, 5, 5, 4.6, 4.7, 4.8, 4.8], [4.8, 5.2, 5.2, 5.3, 5.2, 4.9, 4.5, 4.6, 4.9], [4.4, 5, 5.2, 5.3, 5.1, 5.1, 5.1, 4.6, 4.4],
  [4.1, 4.9, 5, 5.1, 5.1, 5.2, 5.1, 4.7, 4.5], [4.4, 4.9, 5, 5.1, 5.1, 5.2, 5.2, 5.2, 4.5], [7.4, 4.9, 5.1, 5.2, 5.2, 5.2, 5.2, 5.1, 4.9],
  [7.1, 4.9, 5.1, 5.2, 5.3, 5.2, 5.1, 5.1, 5.2], [6.1, 4.9, 5, 5.1, 5.2, 5.1, 5, 5.1, 5], [-0.2, 3.7, 2.5, 2.5, 3.4, 4.5, 4.2, 4.6, 3.6],
  [-1.6, -1.6, -1.6, -1.4, -0.1, -1.6, -1.6, -1.6, -1.6], [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6], [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6], [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6], [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6], [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.2], [-0.9, -0.8, -0.8, -0.5, 0.8, -1.3, 1.9, 1.7, 2],
  [1.2, 2.3, 2.2, 2.7, 3.2, 2.1, 2.6, 2.6, 3.2], [3.8, 3.6, 3.8, 3.9, 4, 3.2, 3.2, 2.3, 2.8], [3.8, 3.6, 3.8, 3.9, 4, 3.6, 2.4, 3, 4.1],
  [4, 3.9, 4, 4.1, 4.1, 3.2, 2.6, 3.7, 3.9], [4, 3.8, 3.8, 3.6, 3.4, 2.8, 2.7, 2.6, 2.9], [3.9, 5.4, 4.7, 4.3, 4, 3.8, 3.4, 2.6, 2.6],
  [4, 5, 5.1, 5, 4.8, 4.1, 4, 3.9, 3.3], [4.2, 4.9, 5.1, 5.1, 5.2, 5.1, 4.8, 4.1, 4.1], [4.1, 4.8, 4.9, 5, 5.1, 5.1, 4.2, 3.8, 3.7],
  [4.1, 4.7, 4.8, 4.9, 4.9, 5, 3.7, 3.5, 3.5], [4.1, 4.6, 4.7, 4.7, 4.8, 4.5, 3.4, 3.8, 3.4], [4.3, 4.5, 4.5, 4.6, 4.6, 3.4, 3.4, 3.4, 3.4],
  [4.3, 4.4, 4.4, 4.3, 4.3, 3.4, 3.4, 3.4, 3.5], [4.1, 4.3, 4.2, 4.1, 4.1, 3.8, 3.8, 3.8, 3.5], [4.1, 4, 4, 4.2, 4.1, 3.7, 3.6, 3.6, 3.7],
  [4.3, 3.9, 3.9, 3.8, 3.7, 3.7, 3.6, 3.6, 3.7], [4.8, 4.6, 4.2, 3.9, 3.7, 3.6, 3.5, 3.6, 3.5], [5.1, 5, 4.8, 4.5, 4.1, 3.5, 3.3, 3.3, 3.4],
  [5.4, 5.5, 5.4, 5.2, 4.9, 3.9, 3.6, 3.1, 3.1], [5.2, 5.8, 5.7, 5.6, 5.4, 3.9, 3.7, 3.8, 3.6], [5.3, 5.9, 5.9, 5.7, 5.6, 3.8, 3.8, 3.8, 4.4],
  [5, 6, 6.2, 6.1, 6.1, 5.8, 5.3, 4.3, 5.3], [5.1, 6.1, 6.3, 6.4, 6.4, 6, 5.8, 5.8, 6.1], [5.4, 5.9, 6.9, 6.9, 6.9, 6.3, 5.9, 5.7, 6.1],
  [5.6, 6.5, 6.7, 6.7, 6.8, 6.8, 6.4, 6.2, 6.6], [5.9, 6.6, 6.9, 7, 7.1, 7.4, 7.3, 7.1, 7.3], [6.2, 6.5, 7.4, 7.5, 7.5, 8.2, 8, 7.7, 7.9],
  [6.5, 6.5, 7.4, 7.7, 7.9, 9.3, 8.9, 8.3, 8.2], [6.9, 6.9, 7.8, 8.1, 8.3, 10, 9.7, 9.3, 9.2], [7.3, 7.2, 8.2, 8.4, 8.7, 10.2, 10.2, 10, 10.1],
  [7.6, 7.6, 8.6, 8.9, 9, 10.5, 10.6, 10.6, 10.6], [8, 7.9, 8.9, 9.1, 9.4, 10.5, 10.7, 10.8, 10.7], [8.4, 8.2, 9.1, 9.8, 10.1, 10.6, 10.9, 10.8, 10.9],
  [8.7, 8.6, 9.5, 9.9, 10.4, 10.6, 10.8, 11.1, 11], [9, 8.9, 9.8, 10.4, 11.1, 11.1, 10.7, 11.2, 11.3], [9.4, 9.3, 10.3, 10.6, 11, 13, 11, 11.2, 11.7],
  [9.9, 9.7, 10.5, 10.9, 11.4, 15.3, 15.7, 14, 12.1], [10.3, 10.2, 11.1, 11.9, 12.4, 15.7, 15.6, 15.4, 14.8], [10.7, 10.6, 11.4, 12.5, 13.6, 16, 15.6, 15.4, 15.2],
  [11.1, 11, 11.7, 12.4, 12.9, 15.9, 15.8, 15.7, 15.5], [11.6, 11.4, 12.5, 13.3, 14.1, 16.3, 17.4, 17, 15.9], [12.1, 11.9, 13, 14.5, 16, 19.2, 19.1, 18.6, 17.6],
  [12.6, 12.4, 13.1, 14.1, 15.3, 18.7, 19.2, 19, 18.9], [13.1, 12.9, 13.6, 14.3, 15.1, 19.3, 19.6, 19.5, 18.9], [13.6, 13.5, 14, 14.8, 15.5, 19.6, 19.6, 20, 19.3],
  [14.1, 13.9, 14.3, 14.8, 15.5, 19.4, 19.8, 20.9, 20], [14.6, 14.4, 14.5, 14.8, 15.5, 15.1, 17.9, 20, 20.3], [15, 14.8, 15.1, 15.4, 15.2, 15.4, 17.1, 18.7, 19.2],
  [15.5, 15.2, 15.3, 15.3, 15.4, 15.7, 16.4, 17.4, 18.1], [16, 16.2, 15.7, 16.3, 17, 16.7, 16.3, 16.7, 17.2], [16.4, 16.5, 16.6, 16.7, 16.8, 17.1, 17.3, 17.2, 17],
  [16.7, 16.8, 16.9, 16.9, 16.9, 17, 17.7, 17.7, 17.5], [16.9, 17, 17.2, 17.4, 17.4, 17.5, 18.3, 18.4, 17.7], [17, 17.2, 17.4, 17.5, 17.6, 18, 18.7, 18.9, 18.3],
  [17.2, 17.4, 17.6, 17.7, 17.8, 18.1, 18.4, 18.9, 18.5], [17.2, 17.3, 17.6, 17.8, 18, 18.2, 18.3, 18.3, 18.5], [17.3, 17.9, 17.7, 18, 18.2, 18, 18.2, 18.5, 18.3],
  [17.3, 18.3, 18.5, 18.3, 18.4, 18.5, 18.1, 18.1, 18.2], [17.4, 20.1, 22.4, 22.2, 21.9, 21.4, 20.7, 18.7, 18.3], [17.6, 25.2, 25.4, 25, 24.6, 24.3, 23.5, 20.3, 18.6],
  [18.5, 25.1, 25.4, 25.1, 24.7, 24.4, 24, 21.2, 18.8],
] }

const midLine = piecewise(MID.map((x, i) => [-430 + 10 * i, x] as [number, number]))
const ground = (x: number, y: number) => Math.max(0, H(groundAt(GROUND, x - midLine(y), y)))

// ---- Decks as rows of sections --------------------------------------------------

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const rowAt = (R: Row[], s: number): Row => {
  const i = Math.min(R.length - 2, Math.max(0, Math.floor(s))), t = s - i
  return R[i].map((v, k) => lerp(v, R[i + 1][k], t)) as Row
}
const yOf = (r: Row) => (r[1] + r[4]) / 2
/** The section whose middle lies at y. */
function sAt(R: Row[], y: number) {
  for (let i = 1; i < R.length; i++) if (yOf(R[i]) >= y || i === R.length - 1)
    return Math.min(R.length - 1, Math.max(0, i - 1 + (y - yOf(R[i - 1])) / (yOf(R[i]) - yOf(R[i - 1]))))
  return 0
}
/** Sections from y0 to y1, on the table's own rows between, every `each`-th of them. */
function span(R: Row[], y0: number, y1: number, each = 1): number[] {
  const a = sAt(R, y0), b = sAt(R, y1), out = [a]
  for (let i = Math.ceil(a + 0.3); i < b - 0.3; i++) if (i % each === 0) out.push(i)
  return [...out, b]
}
/** A point on a section: `d` metres in from the left edge, or from the right one when negative; `dz` over the roadway. */
type At = [d: number, dz: number]
function point(r: Row, [d, dz]: At): V3 {
  const w = Math.hypot(r[3] - r[0], r[4] - r[1]), t = d >= 0 && !Object.is(d, -0) ? d / w : 1 + d / w
  return [lerp(r[0], r[3], t), lerp(r[1], r[4], t), H(lerp(r[2], r[5], t)) + dz]
}
const RIGHT = -0 // the right edge itself
/** The unit vector across a section, left to right. */
const across = (r: Row): V3 => { const w = Math.hypot(r[3] - r[0], r[4] - r[1]); return [(r[3] - r[0]) / w, (r[4] - r[1]) / w, 0] }
/** A face along a deck between two lines of its section, turned to `side` (+1 right, -1 left) and `up`. */
function sheet(p: Part, R: Row[], ss: number[], a: At, b: At, side: number, up: number) {
  for (let i = 1; i < ss.length; i++) {
    const [q, r] = [rowAt(R, ss[i - 1]), rowAt(R, ss[i])], n = across(q)
    face(p, point(q, a), point(q, b), point(r, b), point(r, a), [n[0] * side, n[1] * side, up])
  }
}
/** The eight-cornered block between two sections' worth of corners. */
function block(p: Part, bottom: V3[], top: V3[], caps = [true, true]) { loftSolid(p, [bottom, top], caps) }

/** A wall or pier line crossing the decks aslant, in plan: through two points [x, y]. */
type Line = [[number, number], [number, number]]
const lineY = ([[xa, ya], [xb, yb]]: Line) => (x: number) => ya + ((yb - ya) * (x - xa)) / (xb - xa)
/** The section of a deck along a line: each edge where the line crosses it. */
function cut(R: Row[], line: Line): Row {
  const y = lineY(line), hit = (k: 0 | 3): number => {
    let lo = 0, hi = R.length - 1
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, q = rowAt(R, m); if (q[k + 1] < y(q[k])) lo = m; else hi = m }
    return (lo + hi) / 2
  }
  const [a, b] = [rowAt(R, hit(0)), rowAt(R, hit(3))]
  return [a[0], a[1], a[2], b[3], b[4], b[5]]
}
/** A deck with sections along the lines set in, and the plain ones too near them left out. */
function withCuts(R: Row[], lines: Line[]): Row[] {
  const cuts = lines.map((l) => cut(R, l))
  const plain = R.filter((q, i) => i === 0 || i === R.length - 1 || cuts.every((c) => { const [a, b] = [q[1] - c[1], q[4] - c[4]]; return a * b > 0 && Math.min(Math.abs(a), Math.abs(b)) > 5 }))
  return [...plain, ...cuts].sort((a, b) => yOf(a) - yOf(b))
}

/** The walls of the two streets under the Queens approach, west and east of each (orthophotos of 2016, 2018 and 2022). */
const EB_WALLS: Line[] = [[[-97.7, 585.6], [-64.5, 599.7]], [[-101.2, 600.4], [-70, 615.6]], [[-119.5, 662.8], [-85.9, 677.25]], [[-150, 672.4], [-88, 696]]]
const WB_WALLS: Line[] = [[[-117.8, 577.3], [-99.5, 585.7]], [[-123, 591.2], [-103.4, 600.3]], [[-150, 653.3], [-120, 663.9]], [[-150, 672.4], [-88, 696]]]
/** The two eastbound piers beside 56th Road, which stand along it (their girders' ends, orthophoto of 2016). */
const EB_SKEW: Line[] = [[[-19, 254.2], [7.5, 267.2]], [[-22.5, 291.5], [2, 303]]]
const EB = withCuts(EB_PLAIN, [...EB_SKEW, ...EB_WALLS]), WB = withCuts(WB_PLAIN, WB_WALLS)
const middle = (R: Row[], l: Line) => yOf(cut(R, l))

/** The westbound road past y = 290, where the path leaves it, and the path's own ramp. */
const SPLIT = 290, PATH_END = 562, PATH_W = 7
const pathOffset = piecewise([[SPLIT, PATH_W], [PATH_END, 6.3], [672, 0]])
function inset(r: Row, d: number): Row { const p = point(r, [d, 0]); return [p[0], p[1], p[2] - DATUM, r[3], r[4], r[5]] }
const sSplit = sAt(WB, SPLIT)
const WB_ROAD: Row[] = [sSplit, ...WB.map((_, i) => i).filter((i) => i > sSplit + 0.2)].map((s) => { const r = rowAt(WB, s); return inset(r, Math.max(0.01, pathOffset(r[1]))) })
/** The ramp's outer wall keeps clear of the sidewalk along Laurel Hill Boulevard, which runs at its foot. */
const rampWall = piecewise([[478, 0], [496, 0.7]])
const PATH: Row[] = (() => {
  const from = rowAt(WB_PLAIN, sAt(WB_PLAIN, SPLIT))[2], end = 14.35 // the street's level where it lands (Mapterhorn)
  const z = piecewise([[SPLIT, from], [SPLIT + 20, from - 0.45], [PATH_END - 20, end + 0.55], [PATH_END, end]])
  return stations(sAt(WB_PLAIN, SPLIT), sAt(WB_PLAIN, PATH_END + 4), 1).map((s) => {
    const r = rowAt(WB_PLAIN, s), a = point(r, [Math.max(0.001, rampWall(r[1])), 0]), q = point(r, [6.6, 0]), h = z(r[1])
    return [a[0], a[1], h, q[0], q[1], h]
  })
})()

const E0 = -116, E1 = 190          // the eastbound cable-stayed unit's joints
const W0 = -68, W1 = 223           // the westbound's
const EB_WALL = 481, WB_WALL = 476 // the abutments in Queens, where the walls begin
const EB_FILL = -404, WB_FILL = -385 // and in Brooklyn
const first = (R: Row[]) => yOf(R[0]), last = (R: Row[]) => yOf(R[R.length - 1])

type Parts = Record<'concrete' | 'shade' | 'steel' | 'red' | 'pale' | 'path' | 'lamp' | 'rail' | 'lens', Part>

/** A deck's two parapets, inside its edges. */
function parapets(P: Parts, R: Row[], ss: number[], down: number, detail: boolean, sides = [-1, 1]) {
  for (const s of sides) {
    const e = (d: number) => (s < 0 ? d : d === 0 ? RIGHT : -d)
    sheet(P.concrete, R, ss, [e(0), -down], [e(0), 1.07], s, 0)
    sheet(P.concrete, R, ss, [e(0), 1.07], [e(0.45), 1.07], 0, 1)
    sheet(P.concrete, R, ss, [e(0.45), 1.07], [e(0.45), detail ? 0 : -0.3], -s, 0)
  }
}

/** A viaduct of concrete girders: parapets, slab edge, girders, underside. */
function viaduct(P: Parts, R: Row[], y0: number, y1: number, detail: boolean, depth = 2.3) {
  const ss = span(R, y0, y1, detail ? 1 : 2)
  parapets(P, R, ss, detail ? 0.5 : depth, detail)
  if (!detail) { sheet(P.concrete, R, ss, [0, -depth], [RIGHT, -depth], 0, -1); return }
  sheet(P.shade, R, ss, [0, -0.5], [RIGHT, -0.5], 0, -1)
  const w = Math.hypot(R[1][3] - R[1][0], R[1][4] - R[1][1]), n = Math.max(2, Math.round(w / 4))
  for (let i = 0; i < n; i++) {
    const c = 1.5 + ((w - 3) * i) / (n - 1), d = (k: number) => (c + k > w - 5 ? c + k - w : c + k) // the last ones keep to the right edge
    const g = i === 0 || i === n - 1 ? P.concrete : P.shade
    sheet(g, R, ss, [d(-0.4), -0.5], [d(-0.4), -depth], -1, 0)
    sheet(g, R, ss, [d(0.4), -0.5], [d(0.4), -depth], 1, 0)
    sheet(g, R, ss, [d(-0.4), -depth], [d(0.4), -depth], 0, -1)
  }
}

/** The roadway's steel floor in the cable-stayed unit: edge girders, floor beams, underside. */
function stayedDeck(P: Parts, R: Row[], y0: number, y1: number, detail: boolean) {
  const ss = span(R, y0, y1, detail ? 1 : 2), D = 2.35
  parapets(P, R, ss, 0.35, detail)
  for (const s of [-1, 1]) {
    const e = (d: number) => (s < 0 ? d : d === 0 ? RIGHT : -d)
    sheet(P.steel, R, ss, [e(0), -0.35], [e(0), -D], s, 0)
    if (!detail) continue
    sheet(P.steel, R, ss, [e(0), -D], [e(0.7), -D], 0, -1)
    sheet(P.steel, R, ss, [e(0.7), -D], [e(0.7), -0.6], -s, 0)
  }
  if (!detail) { sheet(P.steel, R, ss, [0, -D], [RIGHT, -D], 0, -1); return }
  sheet(P.shade, R, ss, [0.7, -0.6], [-0.7, -0.6], 0, -1)
  // Floor beams every 4.1 m, three to a stay, and three stringers under them.
  for (const y of stations(y0 + 2, y1 - 2, 4.15)) {
    const r = rowAt(R, sAt(R, y)), a = point(r, [0.7, -2]), b = point(r, [-0.7, -2]), n: V3 = [-across(r)[1], across(r)[0], 0]
    const up = (q: V3): V3 => [q[0], q[1], q[2] + 1.4]
    face(P.steel, a, b, up(b), up(a), n) // one web, double-sided
    strip(P.steel, a, b, 0.45, [0, 0, 1])
  }
  for (const d of [8, 15, -8]) sheet(P.steel, R, ss, [d, -2.35], [d, -2], 1, 0)
}

/** A pier across a deck at y: a cap beam on two round columns, footed on the ground. */
function pier(P: Parts, R: Row[], y: number, detail: boolean, depth = 2.3, cols = [0.2, 0.8], half = 1.15) {
  const r = rowAt(R, sAt(R, y)), u = across(r), v: V3 = [-u[1], u[0], 0], w = Math.hypot(r[3] - r[0], r[4] - r[1])
  const corner = (d: number, k: number, dz: number): V3 => { const p = point(r, [d, dz]); return [p[0] + v[0] * k, p[1] + v[1] * k, p[2]] }
  const ring = (dz: number, inn = 0): V3[] => [corner(0.7 + inn, -half, dz), corner(-0.7 - inn, -half, dz), corner(-0.7 - inn, half, dz), corner(0.7 + inn, half, dz)]
  const capD = w > 10 ? 1.9 : 1.2
  if (detail) block(P.concrete, ring(-depth - capD), ring(-depth))
  else loftSolid(P.concrete, [ring(-depth - capD), ring(-depth)], [true, false])
  const n = detail ? 14 : 5, rad = w > 10 ? 1.1 : 0.85
  for (const t of cols) {
    const c = point(r, [t * w, -depth - capD]), g = Math.min(...[-1, 1].flatMap((i) => [-1, 1].map((j) => ground(c[0] + i * rad, c[1] + j * rad))))
    const circle = (z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n; return [c[0] + rad * Math.cos(a), c[1] + rad * Math.sin(a), z] })
    tubeOf(P.concrete, circle(g - 0.1), circle(c[2] + 0.35))
  }
}
/** The smooth side of a round column between two rings. */
function tubeOf(p: Part, a: V3[], b: V3[]) {
  const n = a.length, c: V3 = [a.reduce((s, q) => s + q[0], 0) / n, a.reduce((s, q) => s + q[1], 0) / n, 0]
  const N = (q: V3): V3 => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [(q[0] - c[0]) / l, (q[1] - c[1]) / l, 0] }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    p.tri(a[i], a[j], b[j], undefined, undefined, undefined, [N(a[i]), N(a[j]), N(b[j])])
    p.tri(a[i], b[j], b[i], undefined, undefined, undefined, [N(a[i]), N(b[j]), N(b[i])])
  }
}

/** A walled fill from y0 to y1: parapets, side walls to the ground, and an abutment at each end asked for. */
function walled(P: Parts, R: Row[], y0: number, y1: number, detail: boolean, ends = [true, true]) {
  const ss = span(R, y0, y1)
  parapets(P, R, detail ? ss : span(R, y0, y1, 2), 0.3, detail)
  const foot = (r: Row, d: number): V3 => { const p = point(r, [d, 0]); return [p[0], p[1], Math.min(p[2] - 0.3, ground(p[0], p[1]) - 0.5)] }
  for (const s of [-1, 1]) for (let i = 1; i < ss.length; i++) {
    const [q, r] = [rowAt(R, ss[i - 1]), rowAt(R, ss[i])], d = s < 0 ? 0 : RIGHT, n = across(q)
    face(P.concrete, foot(q, d), foot(r, d), point(r, [d, -0.3]), point(q, [d, -0.3]), [n[0] * s, n[1] * s, 0])
  }
  ends.forEach((on, k) => {
    if (!on) return
    const r = rowAt(R, ss[k ? ss.length - 1 : 0]), u = across(r), s = k ? 1 : -1, w = Math.hypot(r[3] - r[0], r[4] - r[1])
    const ds = detail ? stations(0, w, 7) : [0, w]
    for (let i = 1; i < ds.length; i++) face(P.concrete, foot(r, ds[i - 1]), foot(r, ds[i]), point(r, [ds[i], -0.3]), point(r, [ds[i - 1], -0.3]), [-u[1] * s, u[0] * s, 0])
  })
}

// ---- The towers and their stays ----------------------------------------------------

/** The eastbound stays from the tower out (lidar): where each crosses 30 m NAVD88, y from the tower, and its height on the tower's middle. */
const MAIN: [number, number][] = [[13.2, 69.9], [25.6, 71.4], [38, 72.6], [50.6, 74], [63, 75.4], [75.4, 76.8], [87.5, 78.3], [99.7, 79.7], [111.6, 81.2], [123, 82.8], [134.7, 84.2], [146.6, 85.8], [159.6, 87.1], [172.8, 88.6]]
const BACK: [number, number][] = [[13.6, 67.9], [22.7, 69.5], [31.9, 71.2], [41.1, 72.8], [50.3, 74.5], [59.4, 76.1], [68.4, 77.6], [77.7, 79.1], [86.7, 80.7], [95.2, 82.3], [98.6, 83.7], [101.2, 85.4], [104.4, 86.9], [107.7, 88.2]]
const PLANE = 15.6 // the legs' and stays' planes from the deck's middle
/** Half a leg's width and half its depth at its foot and its head: orthophotos at the head, lidar and the photos below. */
const FOOT = [1.75, 3.5], HEAD = [1.6, 2.6]
/** The legs stand a little outside their stays (lidar: 14.4 to 18 m from the middle). */
const LEAN = 0.55

type Tower = { R: Row[]; y: number; main: 1 | -1; scale: [number, number]; pedestal: number; skew: number; xc: number }
const TOWERS: Tower[] = [
  { R: EB, y: 0.2, main: 1, scale: [1, 1], pedestal: H(8.4), skew: 0, xc: 0 },
  { R: WB, y: 119.3, main: -1, scale: [0.985, 0.9], pedestal: 0, skew: -0.011, xc: -35.9 },
]

function tower(P: Parts, t: Tower, detail: boolean) {
  const at = (x: number, y: number, z: number): V3 => [t.xc + x + t.skew * (y - t.y), y, z] // the unit's own line
  const deck = (y: number) => rowAt(t.R, sAt(t.R, y))
  for (const s of [-1, 1]) {
    const x = s * PLANE, base = Math.max(...[-1, 1].flatMap((a) => [-1, 1].map((b) => ground(t.xc + x + a * 3, t.y + b * 5))))
    const foot = t.pedestal || base + 1.2
    // The eastbound's reach from 14 to 22 m out (lidar), so the park's path passes inside them.
    const [px, py] = t.pedestal ? [4, 7] : [2.7, 4.8], pc = s * (t.pedestal ? 18 : PLANE + LEAN)
    // The pedestal, footed on the bank.
    const ped = (z: (x: number, y: number) => number): V3[] => [[-px, -py], [px, -py], [px, py], [-px, py]].map(([a, b]) => { const q = at(pc + a, t.y + b, 0); return [q[0], q[1], z(q[0], q[1])] })
    loftSolid(P.concrete, [ped((a, b) => ground(a, b) - 0.1), ped(() => foot)], [false, true])
    // The leg: tapering along the bridge, its top sloping up to the roadway's side.
    const top = H(92.7), ring = (hy: number, hx: number, z: (dx: number) => number): V3[] => {
      const c = detail ? 0.3 : 0, pts: [number, number][] = c
        ? [[-hx + c, -hy], [hx - c, -hy], [hx, -hy + c], [hx, hy - c], [hx - c, hy], [-hx + c, hy], [-hx, hy - c], [-hx, -hy + c]]
        : [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]]
      return pts.map(([a, b]) => at(x + s * LEAN + a, t.y + b, z(a)))
    }
    loftSolid(P.concrete, [ring(FOOT[1], FOOT[0], () => foot), ring(HEAD[1], HEAD[0], (a) => top - (a * s + HEAD[0]) * 0.55)], [false, true])
    const hy = (z: number) => lerp(FOOT[1], HEAD[1], (z - foot) / (top - foot))
    // The stays, anchored below the edge girder outside it.
    for (const [list, dir, k] of [[MAIN, t.main, t.scale[0]], [BACK, -t.main, t.scale[1]]] as [[number, number][], number, number][])
      list.forEach(([a, z0], i) => {
        if (!detail && i < 9 && i % 2 === 1) return
        const out = a * k, low = H(30), slope = (z0 - 30) / out
        // Down the line from the leg's face to 2.2 m under the roadway at the anchor.
        const line = (d: number): V3 => at(x, t.y + dir * d, H(z0) - slope * d)
        const r = deck(t.y + dir * out), road = H(s < 0 ? r[2] : r[5])
        const end = out + (low - (road - 2.2)) / slope, start = hy(H(z0)) - 0.2
        const p = i < 9 ? P.pale : P.red
        rod(p, line(start), line(end), detail ? 0.17 : 0.3, detail ? 4 : 3)
        if (detail) { // the steel sleeve at the deck, and the wider pipe above it
          const l = Math.hypot(1, slope)
          rod(P.steel, line(end - 5.5 / l), line(end), 0.34, 6)
          rod(p, line(end - 13 / l), line(end - 5.4 / l), 0.25, 5)
        }
      })
    if (!detail) continue
    // Three grooves up each broad face, stepping off in turn.
    for (const f of [-1, 1]) [-0.9, 0, 0.9].forEach((o, i) => {
      const z1 = lerp(foot, top, [0.62, 0.95, 0.78][i]), hx = (z: number) => lerp(FOOT[0], HEAD[0], (z - foot) / (top - foot)) + 0.02
      const q = (b: number, z: number) => at(x + s * LEAN + f * hx(z), t.y + b, z)
      face(P.shade, q(o - 0.09, foot), q(o + 0.09, foot), q(o + 0.09, z1), q(o - 0.09, z1), [f, 0, 0])
    })
    // The racks of floodlights over the deck, on the faces toward the stays.
    for (const f of [-1, 1]) for (let i = 0; i < 4; i++) {
      const z = H(35.6) + i * 1.05, y = t.y + f * (hy(z) + 0.35), c = at(x, y, z)
      box(P.rail, c[0] - 0.45, c[0] + 0.45, y - 0.35, y + 0.35, z - 0.25, z + 0.25, { r: 0 })
      P.lens.lens([c[0] - 0.4, y, z + 0.27], [c[0] + 0.4, y, z + 0.27], 0.6, [0, 0, 1])
    }
  }
}

// ---- The path ------------------------------------------------------------------------

/** The path's surface along a deck's left edge, its barrier, and the fence outside it. */
function path(P: Parts, R: Row[], y0: number, y1: number, detail: boolean, barrier: boolean) {
  const ss = span(R, y0, y1, detail ? 1 : 2), w = barrier ? 6.6 : 6.15
  sheet(P.path, R, ss, [0.45, 0.02], [w, 0.02], 0, 1)
  if (barrier) {
    sheet(P.concrete, R, ss, [w, 0], [w, 1.07], -1, 0)
    sheet(P.concrete, R, ss, [w, 1.07], [w + 0.4, 1.07], 0, 1)
    sheet(P.concrete, R, ss, [w + 0.4, 1.07], [w + 0.4, -0.2], 1, 0)
  }
  if (!detail) return
  for (const dz of [1.35, 1.95, 2.7]) sheet(P.rail, R, ss, [0.2, dz - 0.09], [0.2, dz + 0.09], -1, 0)
  for (const y of stations(y0 + 1, y1 - 1, 3.6)) {
    const r = rowAt(R, sAt(R, y)), u = across(r), a = point(r, [0.2, 1.07])
    strip(P.rail, a, [a[0], a[1], a[2] + 1.75], 0.18, u)
  }
}

// ---- Street lamps ----------------------------------------------------------------------

/** Lamps along a line `d` in from a deck's edge, on 10 m poles, reaching toward the road. */
function lamps(P: Parts, R: Row[], y0: number, y1: number, d: number, reach: number, detail: boolean) {
  for (const y of stations(y0, y1, 45)) {
    const r = rowAt(R, sAt(R, y)), a = point(r, [d, 0.9]), u = across(r), top: V3 = [a[0], a[1], a[2] + 9.6]
    const head: V3 = [top[0] + u[0] * reach, top[1] + u[1] * reach, top[2] + 0.3]
    if (!detail) { bead(P.lamp, head, 0.75, true); continue }
    rod(P.rail, a, top, 0.11, 4)
    rod(P.rail, top, head, 0.08, 3)
    bead(P.lamp, [head[0], head[1], head[2] - 0.1], 0.36)
  }
}

/** The point of a deck's edge at y, just under its roadway. */
function seek(R: Row[], d: number, y: number): V3 {
  let lo = 0, hi = R.length - 1
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (point(rowAt(R, m), [d, 0])[1] < y) lo = m; else hi = m }
  return point(rowAt(R, lo), [d, -0.15])
}

// ---- Everything ---------------------------------------------------------------------------

/** Piers, by the middle of the deck. Eastbound: the girders' ends in the orthophoto of 2016, before the deck was cast; westbound: the footings in that of 2018. */
const EB_PIERS = [-363.6, -328.8, -297, -267.3, -228.7, -189.6, -151.7, 225.8, ...EB_SKEW.map((l) => middle(EB_PLAIN, l)), 332.7, 370.6, 407.6, 444.4]
const WB_PIERS = [-353, -321.5, -288.5, -255, -220.5, -184.5, -148, -106.5, 247, 281.5]
const WB_ROAD_PIERS = [317, 357.5, 398, 437]
const PATH_PIERS = [317, 357.5, 398, 437, 476]
/** Where the two columns stand across the deck: photos from the park, and the footings' places. */
const EB_COLS = [0.18, 0.84], WB_COLS = [0.22, 0.83]
/** The decks' depth over the two streets: 54th Avenue lies 5.5 m under the roadway (lidar) and lets trucks through. */
const UNDERPASS = 1.1

function build(detail: boolean): Parts {
  const names = ['concrete', 'shade', 'steel', 'red', 'pale', 'path', 'lamp', 'rail', 'lens'] as const
  const P = Object.fromEntries(names.map((n) => [n, new Part()])) as Parts
  // Eastbound.
  walled(P, EB, first(EB), EB_FILL, detail)
  viaduct(P, EB, EB_FILL, E0, detail)
  stayedDeck(P, EB, E0, E1, detail)
  viaduct(P, EB, E1, EB_WALL, detail)
  // Westbound.
  walled(P, WB, first(WB), WB_FILL, detail)
  viaduct(P, WB, WB_FILL, W0, detail)
  stayedDeck(P, WB, W0, W1, detail)
  viaduct(P, WB, W1, SPLIT, detail)
  viaduct(P, WB_ROAD, SPLIT, WB_WALL, detail)
  viaduct(P, PATH, SPLIT, 500, detail, 1.5)
  walled(P, PATH, 500, last(PATH), detail, [true, false])
  for (const [R, start, streets] of [[EB, EB_WALL, EB_WALLS], [WB_ROAD, WB_WALL, WB_WALLS]] as [Row[], number, Line[]][]) {
    let y = start
    const [a0, b0, a1, b1] = streets.map((l) => middle(R, l))
    for (const [a, b] of [[a0, b0], [a1, b1]]) { walled(P, R, y, a, detail); viaduct(P, R, a, b, detail, UNDERPASS); y = b }
    walled(P, R, y, last(R), detail, [true, true])
  }
  // The median paved between the two fills, on either side of 54th Road.
  const ends: [Line | number, Line | number][] = [[WB_WALL + 3, WB_WALLS[0]], [WB_WALLS[1], WB_WALLS[2]]]
  for (const [from, to] of ends) {
    const edge = (l: Line | number): [V3, V3] => typeof l === 'number' ? [seek(WB, RIGHT, l), seek(EB, 0, l)] : [point(cut(WB, l), [RIGHT, -0.15]), point(cut(EB, l), [0, -0.15])]
    const [a, b] = [edge(from), edge(to)], ys = [0, 1, 2, 3, 4].map((k) => k / 4)
    const rows = ys.map((t): [V3, V3] => t === 0 ? a : t === 1 ? b : [seek(WB, RIGHT, lerp(a[0][1], b[0][1], t)), seek(EB, 0, lerp(a[1][1], b[1][1], t))])
    for (let i = 1; i < rows.length; i++) { const [q, r] = [rows[i - 1], rows[i]]; face(P.concrete, q[0], q[1], r[1], r[0], [0, 0, 1]) }
  }
  path(P, WB, first(WB), SPLIT, detail, true)
  path(P, PATH, SPLIT, last(PATH), detail, false)

  for (const y of EB_PIERS) pier(P, EB, y, detail, 2.3, EB_COLS)
  for (const y of WB_PIERS) pier(P, WB, y, detail, 2.3, y === -106.5 ? [0.25, 0.86] : WB_COLS)
  for (const y of WB_ROAD_PIERS) pier(P, WB_ROAD, y, detail)
  for (const y of PATH_PIERS) pier(P, PATH, y, detail, 1.5, [0.5], 0.8)
  for (const [R, y] of [[EB, E0], [EB, E1], [WB, W0], [WB, W1]] as [Row[], number][]) pier(P, R, y, detail, 2.35, [0.2, 0.8], 1.9) // the joints' broader piers

  for (const t of TOWERS) tower(P, t, detail)

  lamps(P, EB, -385, 660, -0.25, -2.2, detail)
  lamps(P, WB, -365, SPLIT - 10, 6.8, 2.4, detail)
  lamps(P, WB_ROAD, SPLIT + 25, 640, 0.25, 2.4, detail)
  return P
}

if (import.meta.main) {
  // By night floodlights at the deck and the feet wash the legs, and small ones the stays.
  const onLeg = (p: V3) => TOWERS.some((t) => Math.abs(p[1] - t.y) < 3.7 && Math.abs(Math.abs(p[0] - t.xc) - PLANE - LEAN) < 1.95)
  const CONCRETE = { ...finish('concrete', 0xd9d5c9), floodlight: (p: V3, n: V3) => (onLeg(p) && n[2] < 0.3 ? 0.95 : 0) }
  const STEEL: Swatch = finish('edge-girder', 0x7f8b95)
  const SHADE: Swatch = finish('concrete-shade', 0xaaa79f)
  const RED = { ...finish('stay-red', 0xc05a45), floodlight: () => 0.9 }
  const PALE = { ...finish('stay-pale', 0xe6e2d6), floodlight: () => 0.8 }
  const PATH_TOP: Swatch = finish('path', 0xcfcbc2)
  const RAIL: Swatch = finish('fence', 0x8b9096)
  const LAMP: Swatch = { name: 'lamp', color: 0xb9bcbd }
  const two = { doubleSided: true }

  const low = build(false), high = build(true)
  const lists = {
    'nyc-kosciuszko-bridge.glb': [
      { part: merged(low.concrete, low.shade), material: CONCRETE }, { part: low.steel, material: STEEL },
      { part: low.red, material: RED }, { part: low.pale, material: PALE }, { part: low.path, material: PATH_TOP }, { part: low.lamp, material: LAMP },
    ],
    'nyc-kosciuszko-bridge.detail.glb': [
      { part: high.concrete, material: CONCRETE }, { part: high.shade, material: SHADE }, { part: high.steel, material: { ...STEEL, ...two } },
      { part: high.red, material: RED }, { part: high.pale, material: PALE }, { part: high.path, material: PATH_TOP },
      { part: high.rail, material: { ...RAIL, ...two } }, { part: high.lamp, material: LAMP }, { part: high.lens, material: FLOODLIGHT },
    ],
  }
  const limits: Record<string, [number, number]> = {
    'nyc-kosciuszko-bridge.glb': [6500, 250 * 1024],
    'nyc-kosciuszko-bridge.detail.glb': [40000, 1536 * 1024],
  }
  const extras = {
    license: 'CC0-1.0', frame: "Y up, -Z north, +X east, metres; origin midway between the eastbound tower's legs, on the creek",
    height: H(92.7), bearing: 41.575, elevation: 0, towers: TOWERS.map((t) => t.y),
  }
  for (const [file, list] of Object.entries(lists)) {
    const [maxTris, maxBytes] = limits[file], tris = countParts(list)
    const glb = writeGlb('Kosciuszko Bridge', list, extras)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes`, list.map((l) => `${l.material.name} ${l.part.triangles}`).join(', '))
    if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
    if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
  }
}
