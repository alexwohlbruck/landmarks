/**
 * Goethals Bridge (2017 and 2018; Parsons), the twin cable-stayed bridges over
 * the Arthur Kill that replaced the 1928 cantilever - procedural, CC0-1.0, no
 * textures. Low and detail models.
 * bun generators/nyc-goethals-bridge.ts
 *
 * One placement for everything inside OSM's man_made=bridge outline: both
 * bridges with their approach viaducts, 2.2 km. The Arthur Kill Vertical Lift
 * Bridge, about 150 m away at the nearest, is not part of it.
 *
 * Map frame: x across the bridges, y along them toward New Jersey, z up,
 * metres; origin at mid-span between the two, on the water. Bearing 304.98, the
 * line through the towers' tops in the map's mercator frame. Placed at
 * -74.197320349, 40.635448745. The eastbound deck is at -x, the westbound one,
 * with the walkway, at +x.
 *
 * Which survey shows today's bridge. The eastbound span opened on 10 June 2017,
 * the old bridge was taken down from January 2018 and the westbound span opened
 * in May 2018 (Wikipedia). NY_NewYorkCity's returns here carry GPS times of
 * March and April 2014, so it shows only the old bridge and is not used.
 * NJ_NE6County_B23, published in September 2026, was flown here on 24 March 2025
 * (GPS time); everything measured below comes from its tiles J7D5, J7D6 and
 * J7D10. It stops about 900 m from mid-span on Staten Island. Past that the
 * eastbound road is read from NOAA Digital Coast 9306, the 2017 NYC topobathy
 * lidar, flown here on 3 May and 6 July 2017 (GPS time), when that span stood
 * and the westbound one did not; where the two overlap they agree to 0.1 m.
 *
 * Heights are NAVD88 plus 1.25 m, which puts y = 0 on the water the map's
 * terrain draws.
 *
 * Measured (lidar 2025):
 * - towers 273.6 m apart (published 900 ft), tops at 81.8 m; each leg 3.5 m
 *   across and about 4 m along, leaning out 0.0866 a metre; the pile caps;
 * - the stays: nine to a fan, their slopes and heights fitted one by one, and
 *   the plane they lie in; 72 on each bridge, as published;
 * - both decks' lines, edges, banking and heights every 10 to 40 m: 47.0 m at
 *   the crest, 4.0 % grades; the girders' depth, 2.85 m under the road;
 * - the piers, from returns off both ends of their caps, to about 0.5 m: seven
 *   on the eastbound and five on the westbound deck are skewed. The eastbound ones at
 *   -922 to -1106 are from the 2017 survey; the sign gantries.
 * Seen in orthophotos taken while it was built (New York State 2016 and 2018,
 *   New Jersey 2017 and 2020; both public): two round columns to a pier, 10.8 m apart;
 *   over the New Jersey Turnpike rows of five in its medians (their footings
 *   in 2016, which the measured caps meet); the abutment at -1148.
 * Published (Parsons' Figg Medal submission; Wikipedia): 900 ft main span,
 *   prestressed girder approaches, D-shaped legs, 272 ft height limit,
 *   programmable lighting of the towers.
 * Estimated from photos: the round columns' diameter, the caps, the girders'
 *   number, stay anchors, the fence; lamps every 30.5 m, from the few the
 *   lidar catches.
 * Estimated: the westbound piers beyond -870, in line with the eastbound ones as
 *   the next is to 0.2 m; five columns to its Turnpike piers, as to the others;
 *   the westbound road there, laid level with the eastbound one.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...), all evidence:
 * - Goethals_Br_walkway_jeh.jpg, Goethals_Br_empty_walkway_jeh.jpg (2020),
 *   New_Goethals_Br_approach_jeh.jpg (2018), Jim.henderson, CC BY-SA 4.0: legs,
 *   stays, walkway and fence, piers, girders and stay anchors;
 * - New_Goethals_Bridge_from_airplane.jpg (2018), Siddharth Patil, CC0;
 * - Goethals_Bridge,_connecting_New_Jersey_to_Staten_Island,...tif (2017), Carol
 *   M. Highsmith, public domain: the approaches from the air;
 * - Goethals_Bridge_01_-_New_bridge.jpg and _05_ (2017), Tdorante10, CC BY-SA 4.0:
 *   parapets, gantries, lamps.
 *
 * Doubts:
 * - No licensed night photo was found. The towers are lit from the deck up on
 *   Parsons' word alone, in white; the real colours change.
 * - OSM's cycleway cuts inside the bend the walkway makes round the towers, so it
 *   passes through the model's fence and legs there.
 */
import { Part, sub, type V3 } from './mesh'
import { finish } from './palette'
import { stations } from './bridge-kit'
import { poly, save } from './nyc-hell-gate-bridge'
import { add, bar, barrier, lampPost, mul, plate, unit } from './nyc-bayonne-bridge'

type Kit = { concrete: Part; legs: Part; girder: Part; stays: Part; steel: Part; path: Part; lamp: Part; detail: boolean }

/** y = 0 is the Arthur Kill as the map's terrain draws it, -1.25 m NAVD88. */
const W = 1.25
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

// ---- The decks -------------------------------------------------------------------

/**
 * Station along a deck (metres from mid-span, toward New Jersey), its line's x
 * and y, the deck's left and right edges as offsets from the line, and the
 * road's height at the left, the middle and the right (NAVD88).
 */
type Row = [number, number, number, number, number, number, number, number]
const EASTBOUND: Row[] = [
  [-1157, 20.74, -1155.57, -10.4, 7.15, 7.82, 7.84, 7.88], [-1121, 17.42, -1119.73, -10.4, 7.15, 8.91, 8.99, 8.99],
  [-1085, 14.09, -1083.88, -10.4, 7.15, 10.02, 10.13, 10.11], [-1049, 10.77, -1048.04, -10.4, 7.15, 11.14, 11.27, 11.24],
  [-1013, 7.45, -1012.19, -10.4, 7.15, 12.27, 12.4, 12.38], [-977, 4.13, -976.34, -10.4, 7.15, 13.41, 13.53, 13.52],
  [-941, 0.8, -940.5, -10.4, 7.15, 14.56, 14.67, 14.66], [-905.25, -2.45, -904.89, -10.4, 7.15, 15.7, 15.81, 15.8],
  [-893.5, -3.46, -893.19, -10.33, 7.16, 16, 16.16, 16.11], [-881.75, -4.47, -881.48, -10.28, 7.18, 16.37, 16.52, 16.49],
  [-857, -6.31, -856.8, -10.25, 7.19, 17.15, 17.3, 17.26], [-818, -8.61, -817.87, -10.3, 7.15, 18.42, 18.57, 18.53],
  [-778.62, -10.81, -778.55, -10.23, 7.09, 19.78, 19.93, 19.89], [-752.38, -12.04, -752.33, -10.17, 7.18, 20.75, 20.9, 20.86],
  [-726.12, -13.04, -726.1, -10.12, 7.28, 21.75, 21.9, 21.86], [-700.17, -13.75, -700.16, -10.18, 7.15, 22.8, 22.95, 22.91],
  [-661.7, -14.65, -661.7, -10.19, 7.13, 24.34, 24.49, 24.45], [-635.05, -14.68, -635.05, -10.44, 7.15, 25.39, 25.55, 25.49],
  [-608.4, -14.91, -608.4, -10.39, 7.13, 26.47, 26.62, 26.57], [-568, -14.99, -568, -10.29, 7.11, 28.09, 28.24, 28.19],
  [-527, -15.02, -527, -10.24, 7.11, 29.72, 29.88, 29.85], [-486.5, -15.05, -486.5, -10.23, 7.13, 31.35, 31.5, 31.46],
  [-446.3, -15.07, -446.3, -10.24, 7.16, 32.96, 33.11, 33.07], [-409.43, -15.09, -409.43, -10.26, 7.21, 34.43, 34.58, 34.54],
  [-372.65, -15.12, -372.65, -10.27, 7.2, 35.89, 36.04, 35.99], [-335.05, -15.14, -335.05, -10.25, 7.19, 37.4, 37.55, 37.51],
  [-322.5, -15.15, -322.5, -10.3, 7.19, 37.89, 38.05, 38], [-281.27, -15.17, -281.27, -10.25, 7.15, 39.56, 39.73, 39.67],
  [-249, -15.19, -249, -10.25, 7.15, 40.88, 41.05, 41], [-220.97, -15.21, -220.97, -10.25, 7.15, 41.98, 42.15, 42.1],
  [-192.95, -15.22, -192.95, -10.25, 7.15, 43.05, 43.21, 43.15], [-164.93, -15.24, -164.92, -10.25, 7.15, 43.98, 44.15, 44.09],
  [-136.9, -15.26, -136.9, -10.25, 7.15, 44.76, 44.93, 44.87], [-109.52, -15.27, -109.52, -10.25, 7.15, 45.41, 45.58, 45.53],
  [-68.45, -15.3, -68.45, -10.25, 7.15, 46.14, 46.33, 46.29], [-41.07, -15.32, -41.07, -10.25, 7.15, 46.53, 46.72, 46.69],
  [-27.38, -15.32, -27.38, -10.25, 7.15, 46.67, 46.86, 46.84], [-13.69, -15.33, -13.69, -10.25, 7.15, 46.75, 46.96, 46.93],
  [13.69, -15.35, 13.69, -10.25, 7.15, 46.74, 46.96, 46.93], [27.38, -15.36, 27.38, -10.25, 7.15, 46.66, 46.87, 46.84],
  [54.76, -15.37, 54.76, -10.25, 7.15, 46.35, 46.53, 46.48], [82.14, -15.39, 82.14, -10.25, 7.15, 45.88, 46.06, 46.03],
  [123.21, -15.42, 123.21, -10.25, 7.15, 45.05, 45.21, 45.16], [150.91, -15.43, 150.91, -10.25, 7.15, 44.35, 44.52, 44.48],
  [164.93, -15.44, 164.92, -10.25, 7.15, 43.94, 44.12, 44.07], [192.95, -15.46, 192.95, -10.25, 7.15, 43.01, 43.17, 43.12],
  [220.97, -15.47, 220.97, -10.25, 7.15, 41.94, 42.1, 42.06], [262.48, -15.5, 262.47, -10.25, 7.15, 40.35, 40.53, 40.48],
  [275.95, -15.51, 275.95, -10.25, 7.15, 39.83, 40.01, 39.95], [302.9, -15.52, 302.9, -10.25, 7.15, 38.94, 38.97, 38.9],
  [317.32, -15.67, 317.32, -10.12, 7.29, 38.42, 38.42, 38.32], [331.75, -15.76, 331.75, -10.08, 7.29, 37.91, 37.87, 37.76],
  [360.6, -15.35, 360.6, -10.17, 7.26, 36.97, 36.8, 36.64], [373.95, -15.16, 373.94, -10.18, 7.24, 36.43, 36.27, 36.1],
  [400.65, -14.31, 400.63, -10.15, 7.29, 35.41, 35.25, 35.09], [427.43, -12.84, 427.36, -10.15, 7.25, 34.38, 34.23, 34.06],
  [454.27, -10.59, 454.12, -10.17, 7.16, 33.35, 33.19, 33.03], [467.7, -9.36, 467.49, -10.2, 7.12, 32.87, 32.69, 32.54],
  [481.27, -7.96, 480.99, -10.22, 7.16, 32.32, 32.15, 32], [494.85, -6.45, 494.48, -10.2, 7.17, 31.78, 31.63, 31.47],
  [522, -3.21, 521.44, -10.07, 7.3, 30.78, 30.62, 30.46], [548.95, 0.96, 548.06, -10.03, 7.28, 29.72, 29.56, 29.39],
  [562.42, 3.15, 561.36, -10.01, 7.31, 29.21, 29.04, 28.86], [575.9, 5.47, 574.63, -9.96, 7.35, 28.69, 28.53, 28.35],
  [589.3, 7.94, 587.8, -9.94, 7.36, 28.16, 28, 27.84], [602.7, 10.54, 600.95, -9.92, 7.36, 27.63, 27.49, 27.32],
  [616.1, 13.24, 614.07, -9.92, 7.35, 27.14, 26.98, 26.8], [629.5, 16.27, 627.12, -9.99, 7.3, 26.64, 26.47, 26.29],
  [656.75, 22.67, 653.61, -10.04, 7.28, 25.54, 25.4, 25.24], [670.38, 25.92, 666.84, -10.02, 7.46, 24.98, 24.88, 24.73],
  [695.92, 32.24, 691.6, -10.01, 8.5, 23.84, 23.84, 23.76], [719.78, 38.17, 714.7, -10, 9.41, 22.78, 22.87, 22.79],
  [744.15, 44.28, 738.3, -10.05, 10.37, 21.79, 21.96, 21.86], [756.6, 47.41, 750.35, -10.1, 10.72, 21.31, 21.48, 21.37],
  [769.05, 50.54, 762.39, -10.14, 10.86, 20.84, 21, 20.89], [805.75, 59.8, 797.91, -10.29, 10.79, 19.46, 19.63, 19.64],
  [830, 65.81, 821.4, -10.25, 10.81, 18.53, 18.68, 18.86], [842.02, 68.76, 833.06, -10.2, 10.86, 18.02, 18.2, 18.45],
  [854.05, 71.57, 844.75, -10.06, 10.95, 17.49, 17.74, 18.04], [878.1, 77.13, 868.15, -10.08, 11.26, 16.55, 16.82, 17.14],
  [900.5, 81.94, 890.03, -10.21, 11.42, 15.68, 15.95, 16.28], [922.9, 86.32, 911.99, -10.21, 11.67, 14.84, 15.11, 15.42],
  [933.3, 88.29, 922.2, -10.22, 11.72, 14.44, 14.72, 15.05], [954.1, 91.84, 942.7, -10.24, 11.9, 13.63, 13.9, 14.24],
  [964.5, 93.42, 952.98, -10.24, 12.13, 13.23, 13.49, 13.82], [974.12, 94.72, 962.51, -10.16, 12.37, 12.85, 13.11, 13.46],
  [1003, 98.76, 991.1, -10.2, 12.5, 11.68, 11.95, 12.33], [1022, 101.15, 1009.95, -10.26, 12.55, 10.94, 11.22, 11.6],
  [1041, 103.2, 1028.84, -10.32, 12.75, 10.18, 10.45, 10.84], [1063.5, 104.96, 1051.27, -10.3, 12.98, 9.37, 9.64, 10.03],
  [1074.75, 105.67, 1062.5, -10.26, 13.07, 9, 9.27, 9.66], [1086, 106.53, 1073.72, -10.26, 13.07, 8.61, 8.89, 9.27],
]
const WESTBOUND: Row[] = [
  [-1155, 44.62, -1153.94, -8.23, 12.73, 7.82, 7.85, 7.72], [-1119, 41.38, -1118.08, -8.23, 12.73, 8.96, 8.99, 8.86],
  [-1083, 38.05, -1082.24, -8.23, 12.73, 10.1, 10.13, 10], [-1047, 34.73, -1046.39, -8.23, 12.73, 11.24, 11.27, 11.14],
  [-1011, 31.44, -1010.54, -8.23, 12.73, 12.38, 12.41, 12.28], [-975, 28.38, -974.67, -8.23, 12.73, 13.52, 13.55, 13.42],
  [-951.25, 26.4, -951.01, -8.23, 12.73, 14.28, 14.31, 14.17], [-927.75, 24.73, -927.57, -8.23, 12.73, 15.02, 15.05, 14.92],
  [-892.2, 22.52, -892.08, -8.23, 12.73, 16.17, 16.2, 16.06], [-880.3, 21.85, -880.2, -8.23, 12.73, 16.57, 16.59, 16.46],
  [-842.55, 19.98, -842.5, -8.18, 12.69, 17.69, 17.73, 17.6], [-816.7, 19.03, -816.67, -8.21, 12.66, 18.55, 18.58, 18.45],
  [-790.85, 18.2, -790.83, -8.28, 12.64, 19.42, 19.46, 19.33], [-765, 17.41, -764.99, -8.16, 12.52, 20.37, 20.39, 20.27],
  [-739, 16.99, -739, -8.16, 12.56, 21.34, 21.37, 21.25], [-726, 16.78, -726, -8.16, 12.7, 21.84, 21.88, 21.76],
  [-700, 16.52, -700, -8.11, 12.72, 22.9, 22.93, 22.8], [-687, 16.49, -687, -8.11, 12.71, 23.42, 23.45, 23.31],
  [-661, 16.59, -661, -8.26, 12.61, 24.48, 24.5, 24.38], [-621.25, 16.58, -621.25, -8.26, 12.61, 26.06, 26.08, 25.96],
  [-581.25, 16.56, -581.25, -8.23, 12.58, 27.65, 27.67, 27.54], [-541.12, 16.54, -541.12, -8.22, 12.57, 29.27, 29.29, 29.17],
  [-501, 16.53, -501, -8.24, 12.56, 30.88, 30.9, 30.77], [-461.25, 16.51, -461.25, -8.21, 12.54, 32.47, 32.49, 32.35],
  [-422.75, 16.5, -422.75, -8.26, 12.61, 33.99, 34.01, 33.88], [-397.5, 16.49, -397.5, -8.26, 12.66, 35, 35.03, 34.9],
  [-359.62, 16.47, -359.62, -8.27, 12.62, 36.51, 36.53, 36.4], [-322.2, 16.45, -322.2, -8.23, 12.63, 38.01, 38.04, 37.91],
  [-281.27, 16.44, -281.27, -8.15, 12.6, 39.68, 39.72, 39.59], [-249, 16.42, -249, -8.15, 12.6, 41, 41.03, 40.9],
  [-220.97, 16.41, -220.97, -8.15, 12.6, 42.06, 42.09, 41.97], [-192.95, 16.4, -192.95, -8.15, 12.6, 43.13, 43.16, 43.04],
  [-178.94, 16.39, -178.94, -8.15, 12.6, 43.61, 43.65, 43.52], [-150.91, 16.38, -150.91, -8.15, 12.6, 44.47, 44.49, 44.36],
  [-136.9, 16.38, -136.9, -8.15, 12.6, 44.87, 44.89, 44.76], [-109.52, 16.37, -109.52, -8.15, 12.6, 45.52, 45.54, 45.39],
  [-82.14, 16.35, -82.14, -8.15, 12.6, 46, 46.02, 45.89], [-41.07, 16.34, -41.07, -8.15, 12.6, 46.64, 46.63, 46.47],
  [-27.38, 16.33, -27.38, -8.15, 12.6, 46.76, 46.75, 46.57], [-13.69, 16.33, -13.69, -8.15, 12.6, 46.82, 46.8, 46.63],
  [13.69, 16.31, 13.69, -8.15, 12.6, 46.76, 46.77, 46.61], [41.07, 16.29, 41.07, -8.15, 12.6, 46.59, 46.6, 46.44],
  [68.45, 16.26, 68.45, -8.15, 12.6, 46.23, 46.26, 46.11], [109.52, 16.22, 109.52, -8.15, 12.6, 45.5, 45.54, 45.41],
  [123.21, 16.21, 123.21, -8.15, 12.6, 45.21, 45.24, 45.11], [164.93, 16.17, 164.92, -8.15, 12.6, 44.06, 44.09, 43.94],
  [192.95, 16.15, 192.95, -8.15, 12.6, 43.12, 43.16, 43.02], [220.97, 16.12, 220.97, -8.15, 12.6, 42.05, 42.1, 41.98],
  [249, 16.09, 249, -8.15, 12.6, 41.02, 41.05, 40.93], [278, 16.07, 278, -8.15, 12.6, 39.86, 39.91, 39.79],
  [307, 15.91, 307, -8.11, 12.6, 38.76, 38.79, 38.66], [320.15, 15.89, 320.15, -7.95, 12.71, 38.28, 38.26, 38.14],
  [333.3, 15.93, 333.3, -7.95, 12.88, 37.82, 37.75, 37.63], [359.6, 15.92, 359.6, -8.01, 12.84, 36.91, 36.74, 36.54],
  [385.8, 16.35, 385.8, -8.05, 12.83, 35.89, 35.71, 35.49], [398.9, 16.74, 398.89, -8.02, 12.81, 35.39, 35.21, 34.99],
  [412, 17.26, 411.98, -8.05, 12.81, 34.89, 34.7, 34.49], [425.25, 17.95, 425.21, -8.03, 12.81, 34.37, 34.18, 33.97],
  [451.75, 19.62, 451.66, -8.04, 12.79, 33.35, 33.17, 32.95], [465, 20.69, 464.86, -7.92, 12.74, 32.84, 32.65, 32.43],
  [478.32, 21.86, 478.14, -7.89, 12.8, 32.31, 32.12, 31.91], [491.65, 23.18, 491.4, -7.89, 12.92, 31.77, 31.58, 31.36],
  [504.97, 24.68, 504.64, -7.9, 12.9, 31.24, 31.06, 30.85], [518.3, 26.29, 517.86, -7.96, 12.92, 30.72, 30.53, 30.32],
  [531.35, 28.08, 530.79, -7.97, 12.9, 30.18, 30, 29.78], [557.45, 31.91, 556.61, -7.88, 12.9, 29.14, 28.95, 28.74],
  [570.5, 33.9, 569.5, -7.8, 12.9, 28.62, 28.43, 28.22], [583.73, 36.16, 582.53, -7.76, 12.9, 28.07, 27.9, 27.69],
  [596.95, 38.6, 595.53, -7.77, 12.93, 27.54, 27.37, 27.16], [623.4, 43.93, 621.44, -7.89, 12.96, 26.49, 26.31, 26.1],
  [636.67, 46.78, 634.4, -7.93, 12.92, 25.96, 25.78, 25.57], [663.23, 52.87, 660.24, -7.97, 12.89, 24.89, 24.71, 24.5],
  [690, 59.47, 686.19, -7.98, 12.93, 23.75, 23.68, 23.54], [717, 66.17, 712.35, -7.99, 12.95, 22.55, 22.58, 22.45],
  [752.55, 75, 746.78, -7.96, 12.91, 21.14, 21.16, 21.03], [788.02, 83.81, 781.15, -7.93, 12.89, 19.73, 19.75, 19.62],
  [814.88, 90.48, 807.16, -7.93, 12.89, 18.65, 18.7, 18.58], [841.82, 97.23, 833.25, -8.02, 12.93, 17.58, 17.67, 17.66],
  [855.35, 100.65, 846.33, -8.04, 12.82, 17.03, 17.15, 17.19], [868.88, 104.05, 859.42, -8.04, 12.82, 16.47, 16.63, 16.73],
  [882.4, 107.27, 872.56, -8, 12.82, 15.92, 16.12, 16.26], [894.25, 110.07, 884.07, -7.98, 12.84, 15.44, 15.64, 15.78],
  [906.1, 112.67, 895.64, -7.98, 12.91, 14.97, 15.16, 15.3], [929.8, 117.77, 918.78, -8.05, 12.8, 14.03, 14.24, 14.4],
  [939.97, 119.89, 928.73, -8.11, 12.73, 13.62, 13.83, 13.98], [960.33, 123.75, 948.71, -8.14, 12.73, 12.81, 13.03, 13.17],
  [970.5, 125.58, 958.72, -8.14, 12.8, 12.41, 12.63, 12.78], [987.25, 128.26, 975.25, -8.1, 13.04, 11.74, 11.95, 12.09],
  [1013.88, 132.21, 1001.58, -7.99, 13.79, 10.69, 10.9, 11.02], [1023.75, 133.46, 1011.38, -7.94, 14.41, 10.3, 10.5, 10.62],
  [1033.62, 134.63, 1021.18, -7.93, 15.14, 9.9, 10.1, 10.19], [1043.5, 135.86, 1030.98, -7.93, 15.59, 9.51, 9.72, 9.75],
  [1055.88, 137.4, 1043.26, -8, 15.94, 8.99, 9.23, 9.19], [1080.62, 142.22, 1067.53, -8.15, 16.14, 8.08, 8.29, 8.11],
  [1093, 144.66, 1079.67, -8.15, 16.14, 7.6, 7.81, 7.62],
]
/** Piers: the stations at which each one's cap crosses the deck's left and right edges; they differ where the pier is skewed. */
type Pier = [number, number]
const PIERS_E: Pier[] = [[-1105.8, -1105.8], [-1067.2, -1067.2], [-1026.8, -1026.8], [-973.8, -973.8], [-922.3, -922.3], [-869.9, -869.9], [-818, -818], [-765.9, -765.9], [-713.7, -713.7], [-661.9, -661.9], [-608.4, -608.4], [-567.7, -567.7], [-527, -527], [-486.3, -486.3], [-433, -433], [-397.8, -397.8], [-347.5, -347.5], [-297.3, -297.3], [-249, -249], [248, 248], [306.9, 306.9], [360.7, 360.7], [413.9, 413.9], [467.7, 467.7], [522, 522], [575.6, 575.6], [630.1, 630.1], [684, 684], [731.7, 721.2], [781.5, 765.2], [813.7, 797.5], [838.5, 838.5], [878.2, 878.2], [915.4, 923.1], [957.8, 964.5], [995.4, 1001.6], [1040.7, 1047.1]]
const PIERS_W: Pier[] = [[-1103.2, -1103.2], [-1064.6, -1064.6], [-1024.2, -1024.2], [-971.2, -971.2], [-919.8, -919.8], [-868, -868], [-816.6, -816.6], [-764.6, -764.6], [-712.8, -712.8], [-661.2, -661.2], [-607.8, -607.8], [-554.5, -554.5], [-501.1, -501.1], [-448, -448], [-397.5, -397.5], [-347.1, -347.1], [-297.3, -297.3], [-249, -249], [248, 248], [307, 307], [360.3, 360.3], [412, 412], [465.2, 465.2], [518.2, 518.2], [570.7, 570.7], [623.7, 623.7], [676.4, 676.4], [730.6, 721.4], [774.7, 774.7], [828.3, 828.3], [882.4, 882.4], [921.8, 929], [964.2, 970.8], [1002.3, 1009.8], [1043.7, 1051.9]]
/** The decks' ends: station, and the ground at the left and the right (NAVD88, the map's terrain). */
type Ends = [[number, number, number], [number, number, number]]
const ENDS_E: Ends = [[-1157, 2.56, 4], [1086, 7.98, 2.92]], ENDS_W: Ends = [[-1155, 6.24, 6.27], [1093, 7.52, 3.5]]
/** The abutments' faces toward Staten Island: from here to the deck's end it lies on fill. */
const ABUT_E = -1148, ABUT_W = -1145.4
/** Over the New Jersey Turnpike each pier stands in a median, on a row of columns along it. */
const TURNPIKE = 900
/** The ground under each column, in order (NAVD88, the map's terrain). */
const FEET_E: number[] = [2.1, 2.07, 1.61, 1.75, 1.4, 1.33, 0.29, 0.52, 0.88, 1.51, 0.23, 0.88, 0.88, -0.28, -0.05, 0.82, 1.26, 1.82, 1.75, 1.75, 0.71, 0.63, 0.56, 0.86, 0.94, 0.98, 0.86, 0.78, 0.17, -0.26, 0.56, 0.72, 1.42, 2.04, 1.98, 2.12, 2, 1.91, -0.18, -0.76, 2.32, 2.23, 2.75, 2.69, 3, 2.88, 3.37, 3.48, 3.31, 3.34, 3.02, 2.79, 2.19, 2.45, 2.24, 2.26, 3, 2.88, 2.94, 2.94, 2.64, 2.5, 3.07, 3.17, 3.32, 3.25, 2.38, 2.38, 2.46, 2.56, 2.91, 2.87, 2.87, 2.93, 2.97, 3.05, 2.8, 2.83, 2.81, 2.81, 2.81, 2.77, 2.79, 2.68, 2.52, 2.37],
  FEET_W: number[] = [2.29, 2.37, 2.06, 2.13, 2.11, 2.27, 2.08, 1.97, 1.47, 1.17, 0.75, 0.82, 1, 0.94, 0.73, 0.5, 1.98, 1.68, 1.9, 1.81, 0.57, 0.51, 0.67, 0.7, 0.82, -0.09, 0.68, 0.57, 0.97, 1.18, 1.38, 1.29, 1.97, 1.27, 1.46, 0.9, -1.25, -1.25, -1.25, -1.25, 2.44, 2.37, 3.06, 3.12, 3.45, 3.43, 3.08, 2.75, 2.37, 2.19, 2.5, 2.38, 2.52, 2.64, 3.31, 3.53, 2.52, 2.63, 3.03, 3.19, 2.94, 3.05, 3.07, 2.98, 2.79, 2.59, 2.39, 2.87, 2.9, 2.93, 2.93, 2.73, 2.82, 2.88, 2.93, 2.88, 2.88, 2.3, 2.22, 2.2, 2.22, 2.21]
/** Sign gantries: lidar. */
const GANTRIES_E = [-766, -348, 360, 629.5], GANTRIES_W = [-765, -448.3, 360, 570.5, 971]

const CENTRE = 16.8               // the decks' and their towers' centre lines, |x|
const TOWER = 136.9               // the towers, |y|
const END = 249                   // the piers at the ends of the stayed spans, |y|
const DEPTH = 2.85                // road to the girders' bottoms

class Deck {
  constructor(readonly rows: Row[], readonly piers: Pier[], readonly ends: Ends, readonly abutment: number, readonly feet: number[], readonly gantries: number[], readonly walk: boolean) {}
  private find(s: number) { const R = this.rows; let i = 0; while (i < R.length - 2 && R[i + 1][0] < s) i++; return { i, u: (s - R[i][0]) / (R[i + 1][0] - R[i][0]) } }
  value(s: number, c: number) { const { i, u } = this.find(s), R = this.rows; return R[i][c] + (R[i + 1][c] - R[i][c]) * u }
  along(s: number): V3 {
    const R = this.rows, { i, u } = this.find(s)
    const d = (j: number) => { const a = R[Math.max(j - 1, 0)], b = R[Math.min(j + 1, R.length - 1)]; return unit([b[1] - a[1], b[2] - a[2], 0]) }
    const [a, b] = [d(i), d(i + 1)]
    return unit([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 0])
  }
  at(s: number, t: number, z: number, along = 0): V3 {
    const a = this.along(s)
    return [this.value(s, 1) + a[1] * t + a[0] * along, this.value(s, 2) - a[0] * t + a[1] * along, z]
  }
  /** How far the walkway has swung out round the towers and stays: 0 on the approaches, 1 along the stayed spans. */
  swing(s: number) { return this.walk ? Math.min(1, Math.max(0, (315 - Math.abs(s)) / 60)) : 0 }
  left(s: number) { return this.value(s, 3) }
  right(s: number) { return this.value(s, 4) + 2.3 * this.swing(s) }
  /** Where the walkway starts, or the right edge of a deck without one. */
  inner(s: number) { return this.walk ? this.value(s, 4) - 3.85 + 2.85 * this.swing(s) : this.right(s) }
  /** The right edge of the roadway: its barrier. */
  kerb(s: number) { return this.walk ? this.value(s, 4) - 4.05 + 0.35 * this.swing(s) : this.right(s) - 0.25 }
  /** The outer face of the right girder. */
  web(s: number) { return this.walk ? this.right(s) - 0.7 - 5.2 * this.swing(s) : this.right(s) - 0.6 }
  /** The road's height at an offset from the line. */
  road(s: number, t: number) {
    const [l, r, zl, zm, zr] = [3, 4, 5, 6, 7].map((c) => this.value(s, c)), e = this.walk ? r - 4 : r
    return W + (t < 0 ? zm + ((zl - zm) * t) / l : zm + ((zr - zm) * Math.min(t, e)) / e)
  }
  /** Stations to draw: every row in the detail model, enough of them to hold the line in the low one. */
  cut(detail: boolean): number[] {
    const R = this.rows
    if (detail) return R.map((r) => r[0])
    const keep = (a: number, b: number): number[] => {
      let worst = 0, k = -1
      for (let i = a + 1; i < b; i++) {
        const u = (R[i][0] - R[a][0]) / (R[b][0] - R[a][0]), e = (c: number) => Math.abs(R[i][c] - R[a][c] - (R[b][c] - R[a][c]) * u)
        const off = Math.max(e(1), e(2), e(4) * 0.6, e(6) * 2)
        if (off > worst) { worst = off; k = i }
      }
      return worst > 0.6 ? [...keep(a, k), ...keep(k, b)] : [a]
    }
    const must = [0, ...[-315, -255, 255, 315].map((s) => R.reduce((m, r, i) => Math.abs(r[0] - s) < Math.abs(R[m][0] - s) ? i : m, 0)), R.length - 1], out: number[] = []
    for (let i = 0; i + 1 < must.length; i++) out.push(...keep(must[i], must[i + 1]))
    return [...out, R.length - 1].map((i) => R[i][0])
  }
}

function deck(k: Kit, v: Deck) {
  const { concrete, girder, steel, path, lamp, detail } = k, ss = v.cut(detail), first = v.rows[0][0], last = v.rows[v.rows.length - 1][0]
  type F = (s: number) => number
  const L: F = (s) => v.left(s), R: F = (s) => v.right(s), c = (z: number): F => () => z
  const sheet = (p: Part, t0: F, z0: number, t1: F, z1: number, n: (s: number) => V3, st = ss) => {
    for (let i = 0; i + 1 < st.length; i++) {
      const [a, b] = [st[i], st[i + 1]], q = (s: number, t: F, z: number) => v.at(s, t(s), v.road(s, t(s)) + z)
      poly(p, [q(a, t0, z0), q(a, t1, z1), q(b, t1, z1), q(b, t0, z0)], n((a + b) / 2))
    }
  }
  const side = (d: number) => (s: number): V3 => { const a = v.along(s); return [a[1] * d, -a[0] * d, 0] }
  const up = () => UP, down = () => DOWN
  // The slab the map's roadway lies on, and the walkway.
  // Its last length in New Jersey lies on the fill, where the terrain is almost at the road.
  const near = ss.filter((s) => s <= 1060), landing = ss.filter((s) => s >= near[near.length - 1])
  for (const [st, z] of [[near, -0.3], [landing, -0.2]] as [number[], number][]) { sheet(concrete, L, z, c(0), z, up, st); sheet(concrete, c(0), z, (s) => v.inner(s), z, up, st) }
  if (v.walk) sheet(path, (s) => v.inner(s), 0.02, (s) => R(s) - 0.25, 0.02, up)
  // Slab edges and parapets.
  for (const [e, d, h] of [[L, -1, 1.05], [R, 1, v.walk ? 0.35 : 1.05]] as [F, number, number][]) {
    sheet(concrete, e, -0.5, e, h, side(d))
    if (detail) { const inner: F = (s) => e(s) - d * 0.42; sheet(concrete, e, h, inner, h, up); sheet(concrete, inner, -0.3, inner, h, side(-d)) }
  }
  if (v.walk) barrier(concrete, ss.map((s) => (t: number, z: number) => v.at(s, v.kerb(s) + t, v.road(s, v.kerb(s)) + z)), 0.45, detail)
  // The girders: the outer faces, and the underside.
  const G0: F = (s) => L(s) + 0.6, G1: F = (s) => v.web(s)
  sheet(girder, G0, -DEPTH, G0, -0.5, side(-1)); sheet(girder, G1, -DEPTH, G1, -0.5, side(1))
  sheet(concrete, L, -0.5, G0, -0.5, down); sheet(concrete, G1, -0.5, R, -0.5, down)
  if (!detail) sheet(girder, G0, -DEPTH, G1, -DEPTH, down)
  else {
    sheet(girder, G0, -0.55, G1, -0.55, down)
    // Bottom flanges and inner faces of the edge girders; three more girders between.
    for (const [g, d] of [[G0, 1], [G1, -1]] as [F, number][]) { const w: F = (s) => g(s) + d * 0.55; sheet(girder, g, -DEPTH, w, -DEPTH, down); sheet(girder, w, -DEPTH, w, -0.55, side(d)) }
    for (const f of [0.25, 0.5, 0.75]) for (let i = 0; i + 1 < ss.length; i++) {
      const q = (s: number) => { const t = G0(s) + (G1(s) - G0(s)) * f; return v.at(s, t, v.road(s, t) - 1.45) }
      bar(girder, q(ss[i]), q(ss[i + 1]), Math.abs(ss[i] + ss[i + 1]) / 2 < END ? 1 : 1.8, 0.4, side(1)((ss[i] + ss[i + 1]) / 2))
    }
    // Floor beams along the stayed spans.
    for (const s of stations(-END + 3.4, END - 3.4, 6.9)) bar(girder, v.at(s, G0(s) + 0.5, v.road(s, G0(s)) - 1.6), v.at(s, G1(s) - 0.5, v.road(s, G1(s)) - 1.6), 1.9, 0.4, v.along(s))
  }

  // Abutments: the end walls down to the ground, Staten Island's as long as its approach slab.
  v.ends.forEach(([s, gl, gr], i) => {
    const x = side(1)(s), n = v.along(s), out = i ? 1 : -1, back = i ? s - 1.2 : v.abutment
    const wall = (q: number, d: number, g: [number, number]) => { const [e, f] = [L(q), R(q)], top = (t: number) => v.road(q, t) - 0.5; poly(concrete, [v.at(q, e, g[0]), v.at(q, f, g[1]), v.at(q, f, top(f)), v.at(q, 0, top(0)), v.at(q, e, top(e))], mul(n, d)) }
    const near: [number, number] = [gl + W, gr + W]
    wall(s, out, near); wall(back, -out, near)
    for (const [t, d, g] of [[L, -1, near[0]], [R, 1, near[1]]] as [F, number, number][]) poly(concrete, [v.at(s, t(s), g), v.at(back, t(back), g), v.at(back, t(back), v.road(back, t(back)) - 0.5), v.at(s, t(s), v.road(s, t(s)) - 0.5)], mul(x, d))
  })
  // Piers: round columns under a square-ended cap, two of them, or a row of five in the Turnpike's medians.
  let foot = 0
  for (const [sl, sr] of v.piers) {
    const s = (sl + sr) / 2, [l, r] = [L(sl) + 0.3, R(sr) - 0.3], h = 1.25, d = 1.9
    // A point of the pier's line, by its offset, with its cap's top.
    const st = (t: number) => sl + ((sr - sl) * (t - l)) / (r - l), top = (t: number) => v.road(st(t), t) - DEPTH - 0.02
    const A = v.at(sl, l, 0), B = v.at(sr, r, 0), x = unit(sub(B, A)), n: V3 = [-x[1], x[0], 0]
    const q = (t: number, z: number, a: number): V3 => { const p = add(A, mul(sub(B, A), (t - l) / (r - l))); return [p[0] + n[0] * a, p[1] + n[1] * a, z] }
    for (const e of [-1, 1]) poly(concrete, [q(l, top(l) - d, e * h), q(r, top(r) - d, e * h), q(r, top(r), e * h), q(l, top(l), e * h)], mul(n, e))
    for (const [t, e] of [[l, -1], [r, 1]]) poly(concrete, [q(t, top(t) - d, -h), q(t, top(t) - d, h), q(t, top(t), h), q(t, top(t), -h)], mul(x, e))
    poly(concrete, [q(l, top(l) - d, -h), q(r, top(r) - d, -h), q(r, top(r) - d, h), q(l, top(l) - d, h)], DOWN)
    if (detail) poly(concrete, [q(l, top(l), -h), q(r, top(r), -h), q(r, top(r), h), q(l, top(l), h)], UP)
    const many = s > TURNPIKE, m = (l + r) / 2, big = many ? 0.75 : Math.abs(Math.abs(s) - END) < 2 ? 1.5 : 1.25
    for (const t of many ? [0, 1, 2, 3, 4].map((i) => l + 1.1 + ((r - l - 2.2) * i) / 4) : [m - 5.4, m + 5.4]) {
      const g = v.feet[foot++] ?? 0
      if (process.env.DUMP && !detail) console.log('COL', v.walk ? 'W' : 'E', s, ...q(t, 0, 0).slice(0, 2).map((w) => w.toFixed(2)))
      post(concrete, q(t, g + W, 0), q(t, top(t) - d + 0.05, 0), big, detail ? 10 : many ? 5 : 7)
    }
  }

  // Sign gantries.
  for (const s of v.gantries) {
    const [l, r] = [L(s) - 0.1, R(s) + 0.1], z = v.road(s, 0) + 7.2, n = v.along(s)
    for (const t of [l, r]) bar(steel, v.at(s, t, v.road(s, t) - 0.4), v.at(s, t, z + 2), 0.5, 0.5, n)
    if (!detail) { plate(steel, v.at(s, l, z + 1), v.at(s, r, z + 1), 1.4, n); continue }
    for (const a of [-0.7, 0.7]) for (const h of [0, 1.9]) bar(steel, v.at(s, l, z + h, a), v.at(s, r, z + h, a), 0.26, 0.26, UP)
    const ts = stations(l, r, 2.3)
    ts.forEach((t, i) => { if (i) for (const a of [-0.7, 0.7]) bar(steel, v.at(s, ts[i - 1], z + (i % 2 ? 0 : 1.9), a), v.at(s, t, z + (i % 2 ? 1.9 : 0), a), 0.17, 0.17, n) })
  }
  if (!detail) return
  // Lamps, one side and then the other.
  stations(first + 20, last - 20, 30.5).forEach((s, i) => {
    if (Math.abs(Math.abs(s) - TOWER) < 6) return
    const [t, d] = i % 2 ? [L(s) + 0.2, 1] : [v.kerb(s), -1]
    lampPost(steel, lamp, (a, z) => v.at(s, t + d * a, v.road(s, t) + z), v.along(s))
  })
  if (!v.walk) return
  // The walkway's fence, and the pipe rail on the roadway's barrier.
  const F0: F = (s) => R(s) - 0.2
  for (const h of [1.2, 2.75]) for (let i = 0; i + 1 < ss.length; i++) bar(steel, v.at(ss[i], F0(ss[i]), v.road(ss[i], F0(ss[i])) + h), v.at(ss[i + 1], F0(ss[i + 1]), v.road(ss[i + 1], F0(ss[i + 1])) + h), 0.14, 0.14, UP)
  for (const s of stations(first, last, 3.5)) plate(steel, v.at(s, F0(s), v.road(s, F0(s)) + 0.3), v.at(s, F0(s), v.road(s, F0(s)) + 2.8), 0.2, side(1)(s))
  for (let i = 0; i + 1 < ss.length; i++) bar(steel, v.at(ss[i], v.kerb(ss[i]), v.road(ss[i], v.kerb(ss[i])) + 1.35), v.at(ss[i + 1], v.kerb(ss[i + 1]), v.road(ss[i + 1], v.kerb(ss[i + 1])) + 1.35), 0.2, 0.2, UP)
}

/** A round column, smooth-shaded. */
function post(p: Part, a: V3, b: V3, r: number, sides: number) {
  for (let i = 0; i < sides; i++) {
    const [u, w] = [i, i + 1].map((j) => { const t = (2 * Math.PI * (j + 0.5)) / sides; return [Math.cos(t), Math.sin(t), 0] as V3 })
    const A = add(a, mul(u, r)), B = add(a, mul(w, r)), C = add(b, mul(w, r)), D = add(b, mul(u, r))
    p.tri(A, B, C, undefined, undefined, undefined, [u, w, w]); p.tri(A, C, D, undefined, undefined, undefined, [u, w, u])
  }
}

// ---- Towers and stays --------------------------------------------------------------

const TOP = 81.8 + W
/** A leg's outer face from its deck's centre line, by height: lidar at eight levels, on one line. */
const outer = (z: number) => 12.4 + 0.0866 * (z - W - 50)
const LEG = 3.5                   // the legs' width across the bridge, the same all the way up

/** The pile caps' tops, by their edge and their ridge: Staten Island's, New Jersey's (NAVD88). */
const CAPS: Record<number, [number, number]> = { [-1]: [3.3, 4.3], 1: [1.9, 2.8] }

/** The map's terrain at the caps' corners (NAVD88): left and right on the Staten Island side, then on the New Jersey side. */
const FEET: Record<string, number[]> = { 'E-1': [0.8, 0.8, -0.64, 0.6], 'W-1': [0.8, 0.12, 0.65, 0.4], E1: [-0.6, -W, -0.6, -W], W1: [-W, -W, -W, -W] }

function tower(k: Kit, cx: number, s: number) {
  const { legs, concrete, detail } = k, y = s * TOWER, [edge, ridge] = CAPS[s].map((z) => z + W)
  // The pile cap: a slab with a shallow ridge, from the ground or the water under each corner.
  const low = (xx: number, yy: number) => Math.max(0, (FEET[`${cx < 0 ? 'E' : 'W'}${s}`][(yy > y ? 2 : 0) + (xx > cx ? 1 : 0)] ?? 0) + W)
  const X = [cx - 10.9, cx + 10.9], Y = [y - 6.6, y + 6.6]
  for (const [yy, d] of [[Y[0], -1], [Y[1], 1]]) poly(concrete, [[X[0], yy, low(X[0], yy)], [X[1], yy, low(X[1], yy)], [X[1], yy, edge], [cx, yy, ridge], [X[0], yy, edge]], [0, d, 0])
  for (const [xx, d] of [[X[0], -1], [X[1], 1]]) {
    poly(concrete, [[xx, Y[0], low(xx, Y[0])], [xx, Y[1], low(xx, Y[1])], [xx, Y[1], edge], [xx, Y[0], edge]], [d, 0, 0])
    poly(concrete, [[xx, Y[0], edge], [xx, Y[1], edge], [cx, Y[1], ridge], [cx, Y[0], ridge]], UP)
  }
  for (const e of [-1, 1]) {
    // D-shaped: flat toward the road, rounded outside, a little narrower along the bridge at the top.
    const ring = (z: number): V3[] => {
      const o = cx + e * outer(z), i = o - e * LEG, h = 2.25 - 0.35 * ((z - edge) / (TOP - edge))
      const curve: [number, number][] = detail ? [[1, 0.42], [0.93, 0.72], [0.74, 0.94], [0.5, 1]] : [[1, 0.5], [0.62, 1]]
      const half = curve.map(([a, b]) => [i + (o - i) * a, b * h] as [number, number])
      return [[i, h], [i, -h], ...[...half].reverse().map(([x, v]) => [x, -v]), ...half].map(([x, v]) => [x, y + v, z] as V3)
    }
    const zs = detail ? [edge, 44 + W, 62 + W, TOP] : [edge, 44 + W, TOP]
    for (let j = 0; j + 1 < zs.length; j++) {
      const [A, B] = [ring(zs[j]), ring(zs[j + 1])]
      A.forEach((a, i) => { const n = (i + 1) % A.length, m = mul(add(add(a, A[n]), add(B[i], B[n])), 0.25), c = mul([...A, ...B].reduce((q, r) => add(q, r)), 1 / (2 * A.length)); poly(legs, [a, A[n], B[n], B[i]], [m[0] - c[0], m[1] - c[1], 0]) })
    }
    poly(legs, ring(TOP), UP)
    if (detail) {
      // The recessed cap that closes the top, and the bearing bracket under the deck.
      const t = ring(TOP).map(([x, v, z]) => [x + (cx + e * (outer(TOP) - LEG / 2) - x) * 0.18, v + (y - v) * 0.18, z + 0.35] as V3)
      ring(TOP).forEach((a, i, r) => { const n = (i + 1) % r.length; poly(legs, [a, r[n], t[n], t[i]], add(sub(mul(add(a, r[n]), 0.5), [cx + e * (outer(TOP) - LEG / 2), y, a[2]]), UP)) })
      poly(legs, t, UP)
      const zb = 44.8 + W - DEPTH
      bar(concrete, [cx + e * (outer(zb) - LEG - 1.3), y, zb - 0.9], [cx + e * (outer(zb) - LEG + 0.4), y, zb - 0.9], 1.6, 3, [0, 1, 0])
    }
  }
}

/**
 * The stays of a fan: the height at which each one's line meets the tower's
 * axis (NAVD88) and how far it falls for a metre along the bridge. Lines
 * fitted to the lidar's returns at 12 to 100 m from the tower.
 */
const MAIN: [number, number][] = [[65.7, 0.99], [67.6, 0.66], [69.5, 0.51], [71.5, 0.43], [73.4, 0.375], [75.2, 0.339], [77, 0.309], [78.8, 0.288], [80.6, 0.271]]
const BACK: [number, number][] = [[66.6, 1.02], [68.4, 0.706], [70.3, 0.567], [72.1, 0.485], [73.8, 0.427], [75.6, 0.392], [77.4, 0.364], [79.1, 0.357], [81, 0.365]]
/** A stay's distance from its deck's centre line, by height: lidar. */
const plane = (z: number) => 10.26 + 0.088 * (z - W - 50)

function stays(k: Kit, v: Deck, cx: number) {
  for (const s of [-1, 1]) for (const [fan, d] of [[MAIN, -s], [BACK, s]] as [[number, number][], number][])
    for (const e of [-1, 1]) for (const [z0, fall] of fan) {
      const z = (a: number) => z0 + W - fall * a, y = (a: number) => s * TOWER + d * a
      // Down to its anchor beside the edge girder.
      let far = 10
      while (z(far) > v.road(y(far), 0) - 1.3 && far < 126) far += 0.25
      const p = (a: number): V3 => [cx + e * plane(z(a)), y(a), z(a)]
      const round = k.detail ? 6 : 3
      tubeOf(k.stays, p(1.2), p(far), k.detail ? 0.24 : 0.34, round)
      if (k.detail) {
        const [a, b] = [p(far - 1.6), p(far + 0.4)]
        bar(k.girder, a, b, 0.8, 0.9, [1, 0, 0])
        bar(k.girder, [cx + e * 8, y(far), z(far) - 0.2], [cx + e * plane(z(far)), y(far), z(far) - 0.2], 0.7, 1.4, [0, 1, 0])
      }
    }
}

/** A stay: a tube open at its ends, smooth-shaded. */
function tubeOf(p: Part, a: V3, b: V3, r: number, sides: number) {
  const d = unit(sub(b, a)), u = unit([d[1], -d[0], 0]), w: V3 = [u[1] * d[2], -u[0] * d[2], u[0] * d[1] - u[1] * d[0]]
  const n = Array.from({ length: sides }, (_, i) => { const t = (2 * Math.PI * i) / sides; return add(mul(u, Math.cos(t)), mul(w, Math.sin(t))) })
  n.forEach((m, i) => {
    const q = n[(i + 1) % sides]
    p.tri(add(a, mul(m, r)), add(a, mul(q, r)), add(b, mul(q, r)), undefined, undefined, undefined, [m, q, q])
    p.tri(add(a, mul(m, r)), add(b, mul(q, r)), add(b, mul(m, r)), undefined, undefined, undefined, [m, q, m])
  })
}

if (import.meta.main) for (const detail of [false, true]) {
  const k: Kit = { concrete: new Part(), legs: new Part(), girder: new Part(), stays: new Part(), steel: new Part(), path: new Part(), lamp: new Part(), detail }
  const [east, west] = [new Deck(EASTBOUND, PIERS_E, ENDS_E, ABUT_E, FEET_E, GANTRIES_E, false), new Deck(WESTBOUND, PIERS_W, ENDS_W, ABUT_W, FEET_W, GANTRIES_W, true)]
  for (const [v, cx] of [[east, -CENTRE], [west, CENTRE]] as [Deck, number][]) {
    deck(k, v); stays(k, v, cx)
    for (const s of [-1, 1]) tower(k, cx, s)
  }
  if (process.env.COUNT) console.log(Object.entries(k).filter(([, p]) => p instanceof Part).map(([n, p]) => `${n} ${(p as Part).triangles}`).join(', '))
  // The towers are lit from the deck up.
  const lit = (p: V3, n: V3) => (p[2] < 46 + W ? 0 : n[2] > 0.5 ? 0.1 : 0.75 - 0.25 * ((p[2] - 46 - W) / 36))
  await save('nyc-goethals-bridge', 'Goethals Bridge', [
    { part: k.concrete, material: { ...finish('concrete', 0xcfcbc1), doubleSided: !detail } },
    { part: k.legs, material: { ...finish('tower-concrete', 0xe0ddd4), floodlight: lit } as never },
    { part: k.girder, material: { ...finish('girder-grey', 0xbcc1c1, 0.7), doubleSided: false } },
    { part: k.stays, material: finish('stay-white', 0xf1f2ef, 0.6) },
    { part: k.steel, material: { ...finish('galvanised-steel', 0x9ea7ac, 0.7), doubleSided: true } },
    { part: k.path, material: { name: 'path', color: 0xd9d4c8, roughness: 0.9 } },
    ...(detail ? [{ part: k.lamp, material: { name: 'lamp', color: 0xc3c8cb, roughness: 0.7 } }] : []),
  ], detail, { frame: 'Y up, -Z north, +X east, metres; origin at mid-span between the two bridges, on the water', bearing: 304.98, elevation: 0 })
}
