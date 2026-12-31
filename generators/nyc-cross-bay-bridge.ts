/**
 * Cross Bay Veterans Memorial Bridge (1970) - procedural, CC0-1.0, no textures. Low
 * and detail models.
 * bun generators/nyc-cross-bay-bridge.ts
 *
 * The whole of its OSM outline as one placement: the six-lane girder bridge from Broad
 * Channel over Jamaica Bay, the channel span, and on the Rockaway side the fork into
 * two arms and the five ramps those split into, each as far as the outline runs.
 *
 * It is a plain bridge and is kept plain. What makes it itself: a long low hump; white
 * girders under pale parapets; tall blank concrete walls with hammerhead caps, two at
 * every pier; the girders deeper at the two channel piers, with splayed timber fenders;
 * the fork like a wishbone.
 *
 * Frame: x across (+x east), y along it towards Broad Channel, z up, metres; origin on
 * the water at the middle of the channel span. Bearing 348.25, the straight deck's edges
 * in the lidar, measured in the map's own mercator frame (src/roadways.ts, planFrame).
 *
 * Heights: z = NAVD88 + 1.63 (`nav`): the map lays the bay at -1.63 (the lidar reads it
 * at -0.83), and the model's feet follow its terrain (Mapterhorn). The map owns the
 * roads; the footway along the east side is the model's. Roadway built to (NAVD88): 20.05
 * over the channel, 7.1 at Broad Channel, 17.5 at the fork, and 4.6 to 6.8 at the ramps'
 * ends; `DECKS` holds left, middle and right heights at every row.
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014, every return within
 * 12 m of the outline): every deck's edges and heights; the footway, barriers and
 * parapets (0.95 m, 1.1 in the middle); lamps, 9.7 m tall, 32.2 m apart; gantries; the
 * fenders' height. Piers from the deck joints in USGS NAIP, 39.6 m apart; the fenders'
 * plan from the same image. The channel piers lie halfway along the fenders, 83.5 m
 * apart, with the hinges of the middle span at +-22 m.
 * The Rockaway end, from the state's orthophotos (orthos.its.ny.gov, 2010 to 2024), whose deck
 * joints mark the bents: `BENTS`, spans of 20 to 25 m over the shore and 10 to 14 on the ramp from
 * Beach Channel Drive; its abutment at the last joint, y = -379; the pier and abutment either side
 * of the slip road to Far Rockaway, askew along it (`SKEW`). The 2014 aerial photo, its camera fitted
 * to 17 surveyed points (19 px rms, about 1.5 m), shows the bents' feet at those joints, the pier by
 * the sign gantry, and both southbound branches on girders to the outline's end.
 * Scaled from photos against the lamps: girders 2.45 m under the road and 3.6 at the
 * channel piers; 1.1 m on the short spans (aerial, +-0.3); caps 2.2 m deep at the tips and
 * 3.8 at the wall.
 * Estimated: the walls' length and thickness.
 * The promenade, way/344149636, is drawn straight through the exit ramp's pier at the sea wall
 * (-58, -405). The pier is there, by joint and photo; the paving passes inland of it, 3 m from
 * OSM's line. The model keeps the pier.
 * Published (https://en.wikipedia.org/wiki/Cross_Bay_Veterans_Memorial_Bridge): the
 * present bridge opened 28 May 1970; main span 275 ft (83.8 m), 55 ft of clearance.
 *
 * Colour: white girders and pale concrete in every photo from 2011 to 2019.
 *
 * OSM: outline way/614125643. No towers, piers or buildings are mapped on it.
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence:
 * - "Cross Bay Bridge zoom jeh.jpg", Jim.henderson, CC0, 2011: the west side, caps,
 *   haunches and fenders;
 * - "Cross Bay Veterans Memorial (7263771652).jpg", Metropolitan Transportation
 *   Authority, CC BY 2.0: the same, with the parapet's rail;
 * - "Cross Bay Veterans Memorial Bridge Aerial.jpg", formulanone, CC BY-SA 2.0, 2014:
 *   the fork, the ramps, the footway;
 * - "NY Rockaway Beach Cross Bay Bridge IMG 1984.JPG", Bjoertvedt, CC BY-SA 3.0, 2012:
 *   the east side: two walls at a pier, one at each side of the channel;
 * - "From the Q53 SBS td (2019-06-04) 046 - Cross Bay Bridge, Beach Channel High
 *   School.jpg", Tdorante10, CC BY-SA 4.0: the rail.
 * No look-only source was used.
 *
 * Night: street lamps only; no open photo shows it lit.
 * Left out: the inspection ladders and cradles, small signs, the ramp the footway comes
 * down on, which is outside the outline.
 */
import { type V3 } from './mesh'
import { finish } from './palette'
import { add, beam, mul } from './nyc-manhattan-bridge'
import { bead, groundAt, piecewise, stations, strip, type GroundGrid } from './bridge-kit'
import { Deck, poly, solid, type Row } from './nyc-triborough-bridge'
import { footed, save, type Kit as Parts } from './nyc-roosevelt-island-bridge'
import type { Part } from './mesh'

type P2 = [number, number]
type Kit = Parts & { parapet: Part }
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

// ---- Surveyed --------------------------------------------------------------------------
// Each row: left edge x, y, right edge x, y, then the road's height at left, middle and right, NAVD88. Left and right are those of someone going south.
const DECKS: Record<string, Row[]> = {
  // the whole deck, from Broad Channel to the split
  M: [[15.45, 476, -15, 476, 6.94, 7.1, 6.99, 0, 0], [15.45, 456, -14.75, 456, 7.73, 7.91, 7.81, 0, 0],
    [15.45, 436, -14.75, 436, 8.51, 8.69, 8.57, 0, 0], [15.45, 416, -15, 416, 9.23, 9.4, 9.28, 0, 0], [15.45, 396, -15, 396, 9.91, 10.11, 9.96, 0, 0],
    [15.45, 376, -15, 376, 10.6, 10.79, 10.65, 0, 0], [15.45, 356, -15, 356, 11.32, 11.48, 11.33, 0, 0],
    [15.45, 336, -15, 336, 12.03, 12.2, 12.01, 0, 0], [15.25, 316, -15, 316, 12.73, 12.91, 12.71, 0, 0],
    [15.45, 296, -15, 296, 13.43, 13.61, 13.42, 0, 0], [15.45, 276, -15, 276, 14.12, 14.31, 14.13, 0, 0],
    [15.45, 256, -15, 256, 14.83, 15, 14.86, 0, 0], [15.45, 236, -15, 236, 15.53, 15.69, 15.57, 0, 0],
    [15.25, 216, -15, 216, 16.22, 16.38, 16.25, 0, 0], [15.25, 196, -15, 196, 16.88, 17.05, 16.9, 0, 0],
    [15.25, 176, -15, 176, 17.5, 17.66, 17.52, 0, 0], [15.45, 156, -15, 156, 18.05, 18.2, 18.07, 0, 0],
    [15.25, 136, -15.25, 136, 18.52, 18.67, 18.53, 0, 0], [15.25, 116, -15, 116, 18.92, 19.07, 18.94, 0, 0],
    [15.25, 96, -15, 96, 19.25, 19.4, 19.28, 0, 0], [15.25, 76, -15.25, 76, 19.51, 19.68, 19.55, 0, 0], [15.25, 56, -15, 56, 19.7, 19.88, 19.75, 0, 0],
    [15.25, 36, -15.25, 36, 19.8, 20.01, 19.86, 0, 0], [15.25, 16, -15.5, 16, 19.84, 20.05, 19.89, 0, 0],
    [15.25, -4, -15.25, -4, 19.85, 20.04, 19.88, 0, 0], [15.25, -24, -15.5, -24, 19.8, 19.98, 19.83, 0, 0],
    [15.45, -44, -15.5, -44, 19.6, 19.81, 19.7, 0, 0], [15.81, -64, -15.5, -64, 19.33, 19.55, 19.47, 0, 0],
    [17.61, -84, -15.5, -84, 19.02, 19.21, 19.12, 0, 0], [19.25, -104, -15.5, -104, 18.64, 18.84, 18.7, 0, 0],
    [20.5, -124, -15.5, -124, 18.2, 18.44, 18.23, 0, 0], [22, -144, -15.5, -144, 17.64, 17.98, 17.67, 0, 0],
    [24.5, -165.2, -15.5, -165.2, 16.97, 17.48, 16.96, 0, 0]],
  // the northbound side with the footway
  E: [[24.5, -165.2, 10.1, -165.2, 16.97, 17.15, 17.4, 0, 0], [26.04, -173.88, 8.28, -176.78, 16.64, 16.74, 17.09, 0, 0],
    [27.91, -186.9, 10.46, -190.14, 16.15, 16.3, 16.68, 0, 0], [30.32, -199.7, 13.01, -203.62, 15.59, 15.83, 16.22, 0, 0],
    [33.43, -212.4, 16.25, -216.88, 15.05, 15.31, 15.68, 0, 0], [36.93, -225.02, 19.9, -230, 14.5, 14.72, 15.07, 0, 0],
    [40.78, -237.55, 23.65, -243.08, 13.96, 14.13, 14.52, 0, 0], [44.99, -249.97, 27.78, -256.04, 13.43, 13.58, 13.99, 0, 0],
    [49.52, -262.32, 32.67, -268.68, 12.92, 13.06, 13.41, 0, 0], [54.47, -274.39, 37.87, -281.36, 12.4, 12.52, 12.79, 0, 0],
    [59.39, -286.5, 43.27, -293.91, 11.86, 11.97, 12.22, 0, 0], [65.23, -298.4, 48.49, -306.27, 11.34, 11.43, 11.7, 0, 0],
    [71.12, -310.27, 53.99, -318.5, 10.84, 10.91, 11.12, 0, 0], [76.92, -322.16, 59.66, -330.69, 10.32, 10.41, 10.52, 0, 0],
    [82.86, -334.02, 65.21, -342.87, 9.82, 9.9, 9.92, 0, 0], [88.07, -346.3, 70.28, -355.22, 9.36, 9.43, 9.35, 0, 0],
    [93.59, -358.43, 75.8, -367.34, 9.03, 9.09, 8.8, 0, 0], [97.18, -371.51, 81.54, -379.36, 8.73, 8.94, 8.55, 0, 0],
    [101.7, -380.46, 85.61, -388.55, 8.5, 8.35, 8, 0, 0]],
  // the ramp up from Beach Channel Drive
  W2: [[10.1, -165.2, 0.6, -165.2, 17.39, 17.58, 17.36, 0, 0], [5.96, -173.34, -3.54, -173.08, 17.17, 17.15, 17.24, 0, 0],
    [5.87, -185.64, -3.62, -185.25, 16.82, 16.7, 16.87, 0, 0], [5.2, -197.99, -4.27, -197.35, 16.37, 16.22, 16.3, 0, 0],
    [4.43, -210.35, -5.02, -209.44, 15.85, 15.68, 15.67, 0, 0], [3.1, -222.62, -6.34, -221.51, 15.2, 15.06, 15.03, 0, 0],
    [1.55, -234.81, -7.87, -233.6, 14.51, 14.41, 14.4, 0, 0], [-0.01, -246.94, -9.43, -245.73, 13.82, 13.76, 13.78, 0, 0],
    [-1.57, -259.07, -10.99, -257.86, 13.12, 13.11, 13.15, 0, 0], [-3.13, -271.2, -12.56, -269.98, 12.42, 12.46, 12.51, 0, 0],
    [-4.69, -283.32, -14.12, -282.11, 11.71, 11.77, 11.86, 0, 0], [-6.26, -295.45, -15.68, -294.24, 11.01, 11.06, 11.22, 0, 0],
    [-7.57, -307.61, -16.99, -306.4, 10.3, 10.37, 10.59, 0, 0], [-9.37, -319.69, -18.8, -318.51, 9.58, 9.69, 9.96, 0, 0],
    [-10.8, -331.42, -20.29, -330.95, 8.83, 9.01, 9.34, 0, 0], [-10.78, -343.22, -20.27, -343.43, 8.01, 8.21, 8.6, 0, 0],
    [-5.93, -356.74, -13.21, -362.79, 7.22, 7.34, 7.62, 0, 0], [0.64, -364.95, -4.48, -372.87, 6.48, 6.58, 6.75, 0, 0],
    [9.2, -370.92, 5.72, -379.8, 5.77, 5.92, 6.11, 0, 0], [19.24, -374.23, 17.91, -383.56, 5.08, 5.26, 5.45, 0, 0],
    [30.43, -374.42, 30.5, -383.93, 4.39, 4.59, 4.79, 0, 0]],
  // the southbound lanes with the exit to Riis Park
  W1: [[0.31, -165.14, -15.5, -165.2, 17.49, 17.22, 16.94, 0, 0], [-2.67, -170.8, -16.8, -171.43, 17.16, 16.93, 16.67, 0, 0],
    [-3.9, -182.59, -17.73, -183.29, 16.79, 16.55, 16.3, 0, 0], [-4.42, -194.48, -19.17, -194.99, 16.41, 16.11, 15.85, 0, 0],
    [-5.13, -206.38, -20.64, -206.73, 16, 15.68, 15.42, 0, 0], [-6.29, -218.28, -22.24, -218.53, 15.53, 15.23, 15.03, 0, 0],
    [-7.74, -230.17, -24.17, -230.32, 15.05, 14.78, 14.63, 0, 0], [-9.27, -242.09, -26.42, -242.1, 14.56, 14.32, 14.19, 0, 0],
    [-10.8, -254.03, -28.43, -253.94, 14.07, 13.85, 13.71, 0, 0], [-12.34, -265.97, -30.43, -265.78, 13.59, 13.38, 13.22, 0, 0],
    [-13.88, -277.92, -32.68, -277.59, 13.1, 12.94, 12.73, 0, 0], [-15.42, -289.88, -34.94, -289.39, 12.59, 12.71, 12.5, 0, 0],
    [-17.29, -301.77, -37.19, -301.2, 12.16, 12.1, 11.77, 0, 0]],
  // the exit to Riis Park
  Wa: [[-27.78, -301.43, -37.19, -301.2, 12.08, 11.91, 11.77, 0, 0], [-30.09, -312.96, -38.96, -311.41, 11.6, 11.45, 11.36, 0, 0],
    [-32.13, -324.62, -41, -323.07, 11.13, 10.98, 10.88, 0, 0], [-34.17, -336.28, -43.28, -334.69, 10.62, 10.48, 10.33, 0, 0],
    [-36.45, -347.9, -45.32, -346.35, 10.1, 9.96, 9.78, 0, 0], [-38.74, -359.51, -47.36, -358.01, 9.65, 9.44, 9.25, 0, 0],
    [-40.78, -371.2, -49.39, -369.65, 9.21, 8.97, 8.74, 0, 0], [-43.27, -383.13, -51.52, -381.07, 8.76, 8.52, 8.27, 0, 0],
    [-47.26, -394.94, -55.18, -391.85, 8.31, 8.05, 7.8, 0, 0], [-52.33, -406.38, -59.98, -402.15, 7.84, 7.56, 7.31, 0, 0],
    [-59.18, -416.95, -66.14, -411.65, 7.36, 7.06, 6.85, 0, 0], [-67.52, -426.35, -73.49, -420.3, 6.85, 6.56, 6.38, 0, 0],
    [-76.85, -434.75, -82.1, -427.75, 6.31, 6.06, 5.84, 0, 0], [-87.1, -441.38, -91.71, -434.24, 5.77, 5.52, 5.27, 0, 0]],
  // southbound to the Rockaways
  Wb: [[-17.29, -301.77, -27.59, -301.47, 12.16, 12.17, 12.08, 0, 0], [-18.96, -312.87, -28.96, -311.81, 11.8, 11.83, 11.89, 0, 0],
    [-20.12, -325.29, -30.27, -324, 11.45, 11.5, 11.61, 0, 0], [-21.55, -337.56, -31.79, -336.25, 11.09, 11.16, 11.28, 0, 0],
    [-22.89, -349.37, -33.06, -348.08, 10.72, 10.81, 10.97, 0, 0], [-24.72, -361.79, -34.64, -360.54, 10.36, 10.47, 10.65, 0, 0],
    [-26.3, -374.26, -35.97, -373.01, 10.03, 10.14, 10.33, 0, 0], [-27.91, -386.58, -37.6, -385.56, 9.69, 9.79, 10.04, 0, 0],
    [-29.12, -398.61, -38.87, -398.47, 9.31, 9.46, 9.72, 0, 0], [-28.76, -410.45, -37.93, -411.62, 8.97, 9.14, 9.37, 0, 0],
    [-26.63, -422.09, -35.51, -424.67, 8.63, 8.8, 9.01, 0, 0], [-22.42, -433.12, -31, -437.2, 8.27, 8.4, 8.61, 0, 0],
    [-16.77, -443.42, -24.27, -448.83, 7.81, 7.91, 8.13, 0, 0], [-8.53, -452.29, -15.83, -458.76, 7.32, 7.35, 7.58, 0, 0],
    [-0.13, -458.04, -7.02, -465.6, 6.92, 6.79, 7, 0, 0]],
  // the ramp up from Shore Front Parkway
  Ea: [[93.42, -384.66, 85.61, -388.55, 8.16, 7.96, 7.79, 0, 0], [96.11, -393.96, 87.37, -394.45, 7.68, 7.58, 7.49, 0, 0],
    [96.81, -406.95, 88.32, -406.47, 7.3, 7.11, 7.05, 0, 0], [94.91, -419.84, 85.29, -418.21, 6.94, 6.5, 6.62, 0, 0]],
  // northbound
  Eb: [[101.7, -380.46, 93.65, -384.5, 8.51, 8.34, 8.16, 0, 0], [104.52, -386.05, 95.7, -389.63, 8.29, 8.17, 8.03, 0, 0],
    [107.33, -392.66, 98.33, -395.18, 8.14, 8.02, 7.9, 0, 0], [109.44, -398.71, 100.42, -400.82, 8.06, 7.9, 7.78, 0, 0],
    [111.43, -412.2, 102.45, -412.68, 7.89, 7.75, 7.63, 0, 0], [111.33, -425.97, 102.47, -424.84, 7.58, 7.51, 7.41, 0, 0],
    [108.87, -439.25, 100.2, -437.24, 7.18, 7.14, 7.05, 0, 0], [105.58, -449.69, 97.26, -447.45, 6.71, 6.71, 6.64, 0, 0],
    [101.81, -459.43, 94.05, -457, 6.18, 6.22, 6.22, 0, 0]],
}
/** Places of the bents along each branch, from the deck joints in the state's orthophotos. */
const BENTS: Record<string, number[]> = { W1: [3.77, 7, 10.2], W2: [3.72, 6.88, 10.04, 13.23, 14.52, 15.48, 16.34, 17.54], Wb: [1.78, 5.04, 7.8, 9.97, 11.79, 13.14], Wa: [1.56, 5.13, 7.2, 9.16, 11.21], E: [3.38, 6.22, 9.23, 11.97, 15.12, 16.93], Ea: [1.23], Eb: [2.03] }
/** Street lamps on the branches: deck, place along it, and the side they stand on (1 left, -1 right). */
const LAMPS: [string, number, number][] = [['E', 1.77, 1], ['E', 4.15, 1], ['E', 6.5, 1], ['E', 9.07, 1], ['E', 11.56, 1], ['E', 13.84, 1],
  ['E', 16, 1], ['Ea', 0.81, 1], ['Eb', 0.79, 1], ['Eb', 3.71, 1], ['Eb', 6.88, 1], ['W1', 1.04, -1], ['W1', 3.74, -1], ['W1', 6.47, -1],
  ['W1', 8.99, -1], ['W1', 11.57, -1], ['W2', 3.32, 1], ['W2', 8.87, 1], ['W2', 11.86, 1], ['W2', 14.75, 1], ['W2', 17.48, 1], ['W2', 20, 1],
  ['Wa', 2.36, -1], ['Wa', 5.21, -1], ['Wa', 8.1, -1], ['Wa', 11.06, -1], ['Wb', 2.49, -1], ['Wb', 5.38, -1], ['Wb', 10.56, -1], ['Wb', 12.85, -1]]
/** The map's terrain (Mapterhorn), NAVD88, at Broad Channel and on the Rockaway shore. */
const NORTH: GroundGrid = { y0: 392, x0: -24, step: 8, z: [
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6], [-0.6, -0.9, -1.6, -1.6, -1.6, -1.6, -1.6], [-0, -0.7, -1.6, -1.6, -1.6, -1.6, -1.6], [0.3, -0.1, -1.1, -1.6, -1.6, -1.6, -1.6], [0.4, 0.3, -0.6, -1.6, -1.6, -1.6, -1.6], [0.6, 0.5, -0.3, -1.4, -1.6, -1.6, -1.6], [1.1, 0.8, -0, -1, -1.6, -1.6, -1.6], [1.6, 0.9, 0.1, -0.7, -1.5, -1.6, -1.6], [2, 1.1, 0.4, -0.3, -1, -1.6, -1.6], [1.5, 1.6, 1.4, 1.3, 1, 0.1, -1.6], [2.2, 2.3, 3.1, 3.1, 3.1, 2.4, 1], [5.2, 5.6, 5.5, 5.5, 5.3, 4.3, 2.5],
] }
const SHORE: GroundGrid = { y0: -480, x0: -112, step: 8, z: [
  [2.1, 2, 2, 2, 2.1, 2.1, 1.9, 1.9, 2.2, 2.2, 2.2, 2.1, 2.1, 2.1, 2, 3.9, 5.8, 5.7, 5.5, 5.3, 4.9, 4.5, 4.3, 4.2, 4.4, 5.3, 4, 2.1, 2.3, 2.3, 2.3, 2.4],
  [2.2, 2.1, 2.1, 2, 1.9, 1.9, 1.8, 2, 2.1, 2.1, 2.2, 2.1, 2, 2, 2.7, 6.1, 5.9, 5.5, 5.2, 4.9, 4.5, 4.2, 4.1, 4.3, 4.8, 5.8, 5.5, 2.2, 2.3, 2.2, 2.1, 2.2],
  [2, 2.1, 2.1, 2.2, 2.1, 2, 1.9, 1.9, 1.9, 2, 1.9, 1.8, 2, 2.3, 2.7, 4.7, 5, 4.4, 4.1, 4.2, 4.6, 4.6, 4, 3.5, 3.9, 5.6, 5.8, 2.2, 2.3, 2.2, 2.2, 2.1],
  [2.4, 2.2, 2.1, 2, 2.1, 2.1, 2, 2, 1.9, 1.8, 1.8, 1.8, 2, 2.1, 2.5, 2.6, 2.9, 3.2, 3.5, 3.8, 4.1, 4.5, 5, 4.2, 2.9, 3.5, 3.9, 2.4, 2.3, 2.3, 2.4, 2],
  [2.5, 2.4, 2.2, 2.2, 2.2, 2, 2, 2.1, 2, 1.9, 1.8, 1.7, 1.8, 1.8, 2.2, 2.7, 3, 3.3, 3.5, 3.8, 4.1, 4.7, 4.9, 5.3, 3.9, 2.5, 3.2, 2.8, 2.3, 2.4, 2, 2],
  [2.4, 2.3, 2.2, 2.1, 2.2, 2.2, 2.1, 1.9, 2, 2, 2.1, 2.1, 2, 2.2, 2.3, 2.4, 2.6, 2.9, 3.1, 3.4, 3.7, 4.3, 4.9, 5.4, 5.7, 2.9, 2.1, 2.5, 2.3, 2.4, 2.1, 2],
  [2.1, 2.2, 2.2, 2.1, 2.2, 2.3, 2.2, 2.2, 2.2, 2.1, 2.1, 2.2, 2.2, 2.1, 2.1, 2.2, 2.3, 2.5, 2.6, 3, 3.3, 3.9, 4.4, 5.1, 5.7, 5.8, 2, 2.1, 2.6, 2.3, 2.4, 2.1],
  [-0.9, 2.1, 2.1, 2.2, 2.3, 2.3, 2.3, 2.2, 2.1, 2.1, 2.2, 2.1, 2.1, 2.1, 2.2, 2.2, 2.1, 2.2, 2.2, 2.4, 2.7, 3.1, 3.8, 4.4, 5.4, 5.6, 2.7, 1.9, 2.5, 2.3, 2.3, 2.2],
  [-1.6, -1.6, -1.5, 1.9, 2.2, 2.3, 2.3, 2.3, 2.2, 2.1, 2.1, 2.2, 2.2, 2.2, 2.1, 2.1, 2.2, 2.2, 2.1, 2, 2.1, 2.3, 2.7, 3.2, 3.9, 4.1, 2.8, 2.4, 1.8, 2.4, 2.3, 2.3],
  [-1.6, -1.6, -1.6, -1.6, -1.6, 0.6, 2.3, 2.4, 2.3, 2.2, 2.1, 2.3, 2.4, 2.4, 2.4, 2.4, 2.2, 2.1, 2.1, 2.1, 2, 1.9, 2, 2.1, 2.5, 2.6, 2.5, 2.4, 1.9, 2.1, 2.1, 2.2],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.3, 2.2, 2.2, 2.2, 2.3, 2.5, 2.5, 2.4, 2.4, 2.4, 2.3, 2.1, 2, 2, 2, 2, 1.9, 1.9, 2, 2, 2.1, 2.2, 1.9, 2.2, 2.1],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.1, 0.7, 2.2, 2.4, 2.5, 2.4, 2.4, 2.4, 2.3, 2.3, 2.3, 2.1, 2, 1.9, 1.9, 2, 1.9, 1.9, 2, 2.1, 2.2, 1.9, 2.1],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, 2.1, 2.2, 2.2, 2.2, 2.4, 2.2, 2.4, 2.4, 2.4, 2.3, 2.1, 2.1, 2, 1.8, 1.8, 2, 2, 1.9, 2, 2.1, 2],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, 0.8, 2.1, 2.2, 2.2, 2.2, 2.4, 2.5, 3.6, 3.7, 3.3, 2.8, 2.4, 2.4, 2.1, 2, 1.9, 2.1, 2.1, 2, 2],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.5, 1, 2.1, 2.1, 2.2, 2.3, 2.4, 2.5, 2.8, 2.8, 2.5, 2.4, 2.2, 1.9, 1.9, 1.9, 2, 2.1, 2.1],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.4, 0.3, 1.9, 2.2, 2.1, 2.3, 2.4, 2.4, 2.4, 2.3, 2.2, 2, 1.9, 1.8, 1.8, 1.9],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.1, 1.8, 2.1, 2, 2.3, 2.4, 2.3, 2.3, 2.4, 2.2, 2, 1.9],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -0.9, -0.2, 2.2, 2.3, 2.3, 2.4, 2.4, 2.2, 2.5],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -0.9, 2.1, 2.1, 2.1, 2.2, 2.3, 2.2],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, 1.8, 2.2, 2.2, 2.1],
  [-1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, -1.6, 0.8, 2.4],
] }

// ---- The decks -----------------------------------------------------------------------

const D0 = -1.63                  // the map's water, NAVD88: y = 0
const nav = (h: number) => h - D0
const SITE = { e: 0, n: 0, d0: D0 }
const deck = (n: string) => new Deck(DECKS[n], SITE)
const CHANNEL = 41.75             // the channel piers, |y|
const EXIT = 14.7                 // where the footway leaves the northbound deck
const land = (x: number, y: number) => (y > 385 ? Math.max(0, nav(groundAt(NORTH, x, y))) : y > -320 ? 0 : Math.max(0, nav(groundAt(SHORE, x, y))))

/** The main girders' depth under the road: deeper towards the channel piers, from their hinge on one side and the next pier on the other. */
const haunch = piecewise([[-84, 2.45], [-CHANNEL, 3.6], [-22, 2.45], [22, 2.45], [CHANNEL, 3.6], [81.5, 2.45]])
/** The place along the main deck at y. */
const mainAt = (y: number) => { const r = DECKS.M; let i = 0; while (i < r.length - 2 && r[i + 1][1] > y) i++; return i + (r[i][1] - y) / (r[i][1] - r[i + 1][1]) }

type Side = 1 | -1
/** A stretch of deck: concrete parapets, white girders set back under them, and what lies between the girders. */
function viaduct(k: Kit, d: Deck, { from = 0, to = d.last, depth = (_y: number, _s: number): number => 2.45, extra = [] as number[], open = [] as [Side, number, number][] } = {}) {
  const near = (s: number, l: number[]) => l.some((q) => Math.abs(q - s) < 0.08)
  const ss = [from, ...d.stations(k.detail).filter((s) => s > from + 0.05 && s < to - 0.05 && !near(s, extra)), ...extra.filter((s) => s > from && s < to), to].sort((a, b) => a - b)
  const TOP = 0.95, EDGE = -0.4, IN = 0.5, det = k.detail
  for (let i = 0; i + 1 < ss.length; i++) {
    const a = d.at(ss[i] + 1e-6), b = d.at(ss[i + 1] - 1e-6), da = -depth(a.p(a.w / 2)[1], ss[i] + 1e-6), db = -depth(b.p(b.w / 2)[1], ss[i + 1] - 1e-6)
    for (const [f, g] of [[0, 0.5], [0.5, 1]]) poly(k.parapet, [a.p(a.w * f, EDGE), a.p(a.w * g, EDGE), b.p(b.w * g, EDGE), b.p(b.w * f, EDGE)], UP)
    const roof = det ? -0.95 : 0
    poly(k.shade, [a.p(IN, roof || da), a.p(-IN, roof || da), b.p(-IN, roof || db), b.p(IN, roof || db)], DOWN)
    for (const s of [1, -1] as Side[]) {
      const n = mul(a.across, -s), e = (q: typeof a, t: number, z: number) => q.p(s * (t || 1e-6), z)
      const m = (ss[i] + ss[i + 1]) / 2, up = open.some(([w, u, v]) => w === s && m > u && m < v) ? EDGE + 0.02 : TOP
      poly(k.parapet, [e(a, 0, up), e(b, 0, up), e(b, 0, EDGE), e(a, 0, EDGE)], n)
      if (up === TOP) {
        poly(k.parapet, [e(a, 0, TOP), e(b, 0, TOP), e(b, 0.42, TOP), e(a, 0.42, TOP)], UP)
        poly(k.parapet, [e(a, 0.42, TOP), e(b, 0.42, TOP), e(b, 0.42, EDGE), e(a, 0.42, EDGE)], mul(n, -1))
        strip(k.shade, e(a, 0.22, TOP + 0.42), e(b, 0.22, TOP + 0.42), det ? 0.16 : 0.24, n)
        if (det) { const L = d.length(ss[i], ss[i + 1]), c = Math.max(1, Math.round(L / 2.6)); for (let j = 0; j < c; j++) { const q = d.at(ss[i] + ((ss[i + 1] - ss[i]) * (j + 0.5)) / c); strip(k.shade, e(q, 0.22, TOP), e(q, 0.22, TOP + 0.4), 0.22, n) } }
      }
      poly(k.steel, [e(a, IN, EDGE), e(b, IN, EDGE), e(b, IN, db), e(a, IN, da)], n)
      poly(k.shade, [e(a, 0, EDGE), e(b, 0, EDGE), e(b, IN, EDGE), e(a, IN, EDGE)], DOWN)
      if (det) poly(k.steel, [e(a, IN - 0.05, da), e(b, IN - 0.05, db), e(b, IN + 0.6, db), e(a, IN + 0.6, da)], DOWN)
      if (det) poly(k.shade, [e(a, IN + 0.12, -0.95), e(b, IN + 0.12, -0.95), e(b, IN + 0.12, db), e(a, IN + 0.12, da)], mul(n, -1))
    }
    if (!det) continue
    const c = Math.max(2, Math.round((a.w + b.w) / 2 / 3.2))
    for (let j = 1; j < c; j++) {
      const f = (q: typeof a, o: number, z: number) => q.p(IN + ((q.w - 2 * IN) * j) / c + o, z)
      poly(k.shade, [f(a, 0, -0.95), f(b, 0, -0.95), f(b, 0, db), f(a, 0, da)], a.across)
      poly(k.steel, [f(a, -0.3, da), f(b, -0.3, db), f(b, 0.3, db), f(a, 0.3, da)], DOWN)
    }
  }
  // The deck's cut ends.
  for (const [s, e] of [[from, -1], [to, 1]]) { const q = d.at(Math.min(s + 1e-6, d.last - 1e-6)), z = -depth(q.p(q.w / 2)[1], s - e * 1e-6); poly(k.shade, [q.p(IN, EDGE), q.p(-IN, EDGE), q.p(-IN, z), q.p(IN, z)], mul(q.along, e)) }
}

/** The footway on the deck's left edge, and the barrier with the lamps between it and the traffic. */
function footway(k: Kit, d: Deck, from: number, to: number) {
  const ss = [from, ...d.stations(k.detail).filter((s) => s > from + 0.05 && s < to - 0.05), to]
  for (let i = 0; i + 1 < ss.length; i++) {
    const a = d.at(ss[i] + 1e-6), b = d.at(ss[i + 1] - 1e-6)
    poly(k.walk, [a.p(0.42, 0), a.p(BARRIER, 0), b.p(BARRIER, 0), b.p(0.42, 0)], UP)
    poly(k.parapet, [a.p(BARRIER, 0.95), a.p(BARRIER + 0.4, 0.95), b.p(BARRIER + 0.4, 0.95), b.p(BARRIER, 0.95)], UP)
    for (const [t, s] of [[BARRIER, -1], [BARRIER + 0.4, 1]]) poly(k.parapet, [a.p(t, 0.95), b.p(t, 0.95), b.p(t, -0.4), a.p(t, -0.4)], mul(a.across, s))
    if (k.detail) strip(k.shade, a.p(BARRIER + 0.2, 1.37), b.p(BARRIER + 0.2, 1.37), 0.14, a.across)
  }
}
const BARRIER = 3.45

// ---- What it stands on ------------------------------------------------------------------

/** A hammerhead: a concrete wall across the bridge with a cap that reaches out either side, between two places on the deck's width. */
function hammerhead(k: Kit, d: Deck, s: number, t0: number, t1: number, wall: number, depth: number, { thick = 0.85, foot = true } = {}) {
  const q = d.at(Math.min(s, d.last - 1e-6)), m = (t0 + t1) / 2
  const at = (t: number, z: number, along: number): V3 => { const c = q.p(t || 1e-6); return [c[0] + q.along[0] * along, c[1] + q.along[1] * along, z] }
  const under = (t: number) => q.p(t || 1e-6)[2] - depth
  const c = q.p(m), ground = Math.min(...[-1, 0, 1].flatMap((i) => [-1, 1].map((j) => { const v = at(m + (i * wall) / 2, 0, j * thick); return land(v[0], v[1]) })))
  const high = under(m) - ground, tip = Math.min(2.2, high * 0.28), full = Math.min(3.8, high * 0.5)
  // The cap, its underside sloping down from the tips to the wall.
  const cap = (e: number): V3[] => [at(t0, under(t0), e), at(t1, under(t1), e), at(t1, under(t1) - tip, e), at(m + wall / 2, under(m) - full, e), at(m - wall / 2, under(m) - full, e), at(t0, under(t0) - tip, e)]
  const [A, B] = [cap(-thick - 0.12), cap(thick + 0.12)]
  poly(k.stone, A, mul(q.along, -1)); poly(k.stone, B, q.along)
  // Its top is hidden under the girders.
  for (let i = 1; i < 6; i++) { const j = (i + 1) % 6; poly(k.stone, [A[i], A[j], B[j], B[i]], i === 1 ? q.across : i === 5 ? mul(q.across, -1) : [q.across[0] * (i === 2 ? 1 : i === 4 ? -1 : 0), q.across[1] * (i === 2 ? 1 : i === 4 ? -1 : 0), -1]) }
  const u: P2 = [q.across[0], q.across[1]], ring = (hx: number, hy: number): P2[] => [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]].map(([x, y]) => [c[0] + u[0] * x - u[1] * y, c[1] + u[1] * x + u[0] * y])
  footed(k.stone, ring(wall / 2, thick), land, under(m) - full + 0.02, false)
  if (foot && ground === 0) footed(k.stone, ring(wall / 2 + 0.9, thick + 0.9), () => 0, nav(0.1))
}

/** A concrete wall across the deck from place `l` on its left edge to `r` on its right, which may lie askew: an abutment, or a pier beside a road that passes under at an angle. */
function across(k: Kit, d: Deck, l: number, r: number, depth: number, thick = 0.6) {
  const a = d.at(Math.min(l, d.last - 1e-6)).p(0.6), b = d.at(Math.min(r, d.last - 1e-6)).p(-0.6), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: P2 = [((b[1] - a[1]) / L) * thick, (-(b[0] - a[0]) / L) * thick]
  const c: P2[] = [[a[0] - n[0], a[1] - n[1]], [a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]]], z = [a[2], a[2], b[2], b[2]].map((v) => v - depth + 0.03)
  // Its foot on the ground at every corner, its head sloping with the deck.
  solid(k.stone, c.map(([x, y]) => [x, y, land(x, y)] as V3), c.map(([x, y], i) => [x, y, z[i]] as V3), [false, true])
}

/** A walled ramp: the parapets run on down as concrete walls to the ground. `start` is where the walls begin, left and right, if that is before the girders end. */
function walls(k: Kit, d: Deck, from: number, to: number, start?: [number, number]) {
  const ss = [from, ...d.stations(true).filter((s) => s > from + 0.05 && s < to - 0.05), to]
  if (start) for (const [i, t] of [1e-6, -1e-6].entries()) {
    // Under the girders' end, only the wall below the parapet.
    const us = [start[i], ...d.stations(true).filter((s) => s > start[i] + 0.05 && s < from - 0.05), from]
    for (let j = 0; j + 1 < us.length; j++) { const [a, b] = [d.at(us[j]), d.at(us[j + 1] - 1e-6)], [p, q] = [a.p(t, -0.4), b.p(t, -0.4)]; poly(k.parapet, [p, q, [q[0], q[1], land(q[0], q[1])], [p[0], p[1], land(p[0], p[1])]], mul(a.across, -Math.sign(t))) }
  }
  for (let i = 0; i + 1 < ss.length; i++) {
    const a = d.at(ss[i] + 1e-6), b = d.at(ss[i + 1] - 1e-6), g = (v: V3): V3 => [v[0], v[1], Math.min(land(v[0], v[1]), v[2] - 0.2)]
    for (const s of [1, -1]) { const t = s * 1e-6, [p, q] = [a.p(t, 0.95), b.p(t, 0.95)]; poly(k.parapet, [p, q, g(q), g(p)], mul(a.across, -s)); poly(k.parapet, [p, q, b.p(s * 0.42, 0.95), a.p(s * 0.42, 0.95)], UP); poly(k.parapet, [a.p(s * 0.42, 0.95), b.p(s * 0.42, 0.95), b.p(s * 0.42, -0.4), a.p(s * 0.42, -0.4)], mul(a.across, s)) }
    for (const [f, h] of [[0, 0.5], [0.5, 1]]) poly(k.parapet, [a.p(a.w * f, -0.4), a.p(a.w * h, -0.4), b.p(b.w * h, -0.4), b.p(b.w * f, -0.4)], UP)
  }
  for (const [s, e] of [[from, -1], [to, 1]]) {
    const q = d.at(Math.min(s + 1e-6, d.last - 1e-6)), n = Math.ceil(q.w / 4)
    for (let i = 0; i < n; i++) { const [a, b] = [q.p((q.w * i) / n + 1e-6, -0.4), q.p((q.w * (i + 1)) / n - 1e-6, -0.4)], g = (v: V3): V3 => [v[0], v[1], Math.min(land(v[0], v[1]), v[2] - 0.2)]; poly(k.stone, [a, b, g(b), g(a)], mul(q.along, e)) }
  }
}

/** A timber fender: a wall of piles standing in the water. */
function fender(k: Kit, line: P2[]) {
  const top = nav(3.1), w = 1.7
  for (let i = 0; i + 1 < line.length; i++) {
    const [a, b] = [line[i], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: P2 = [((b[1] - a[1]) / l) * w, (-(b[0] - a[0]) / l) * w]
    const r = (z: number): V3[] => [[a[0] - n[0], a[1] - n[1], z], [b[0] - n[0], b[1] - n[1], z], [b[0] + n[0], b[1] + n[1], z], [a[0] + n[0], a[1] + n[1], z]]
    solid(k.shade, r(0), r(top), [false, true])
    if (!k.detail) continue
    for (const e of [-1, 1]) {
      const p = (t: number, z: number): V3 => [a[0] + (b[0] - a[0]) * t + n[0] * e, a[1] + (b[1] - a[1]) * t + n[1] * e, z]
      for (const z of [0.55, 1.1]) strip(k.stone, p(0, top + z), p(1, top + z), 0.12, [n[0], n[1], 0])
      for (const t of stations(0, 1, 2.5 / l)) strip(k.stone, p(t, top), p(t, top + 1.1), 0.14, [n[0], n[1], 0])
    }
  }
}

/** A street lamp `t` metres in from the deck's left edge (negative: from the right), its arm over the road. */
function lamp(k: Kit, d: Deck, s: number, t: number) {
  const q = d.at(Math.min(s + 1e-6, d.last - 1e-6)), g = Math.sign(t), at = (r: number, z: number) => q.p(t + g * r, z)
  if (k.detail) {
    beam(k.parapet, at(0, 0.9), at(0, 8.1), 0.22, 0.22, q.along)
    beam(k.parapet, at(0, 8), at(1.2, 9.25), 0.14, 0.14, q.along); beam(k.parapet, at(1.2, 9.2), at(2.9, 9.65), 0.14, 0.14, q.along)
    bead(k.lamp, at(2.9, 9.55), 0.32)
  } else { strip(k.parapet, at(0, 0.95), at(0, 8.1), 0.3, q.across); strip(k.parapet, at(0, 8.1), at(2.8, 9.6), 0.25, q.along); bead(k.lamp, at(2.8, 9.55), 0.45, true) }
}

/** A sign gantry over a carriageway, from t0 to t1 across the deck, its panels facing along it. */
function gantry(k: Kit, d: Deck, s: number, t0: number, t1: number, panels: number[][]) {
  if (!k.detail) return
  const q = d.at(s), at = (t: number, z: number, e = 0): V3 => add(q.p(t, z), mul(q.along, e))
  for (const t of [t0, t1]) for (const e of [-0.6, 0.6]) beam(k.shade, at(t, 0.9, e), at(t, 8.2, e), 0.26, 0.26, q.across)
  for (const z of [6.7, 8.1]) for (const e of [-0.6, 0.6]) beam(k.shade, at(t0, z, e), at(t1, z, e), 0.2, 0.2, UP)
  const c = stations(t0, t1, 1.7)
  for (let i = 0; i + 1 < c.length; i++) for (const e of [-0.6, 0.6]) strip(k.shade, at(c[i], i % 2 ? 8.1 : 6.7, e), at(c[i + 1], i % 2 ? 6.7 : 8.1, e), 0.13, q.along)
  for (const [a, b] of panels) solid(k.shade, [at(a, 5.9, -0.85), at(b, 5.9, -0.85), at(b, 8.7, -0.85), at(a, 8.7, -0.85)], [at(a, 5.9, -0.7), at(b, 5.9, -0.7), at(b, 8.7, -0.7), at(a, 8.7, -0.7)])
}

// ---- Build ---------------------------------------------------------------------------------

/** Where each branch leaves its girders for a walled ramp; null where the deck runs on into the next. */
const WALLED: Record<string, number | null> = { E: null, W1: null, W2: 18.89, Wa: null, Wb: null, Ea: 2.04, Eb: 6.06 }
/** The slip road to Far Rockaway passes under the northbound side at an angle, and the pier before it and the abutment after it stand along it: places on the deck's left and right edges. */
const SKEW: [number, number][] = [[3.49, 4.01], [4.67, 5.83]]
/** Where the short spans begin, over the shore: their girders are shallower. */
const SHORT: Record<string, number> = { W2: 13.23, Wa: 5.13, Wb: 7.8, E: 15.12, Ea: 0, Eb: 0 }
const SHALLOW = 1.1
/** Where a side has no parapet: at the noses, which stand a few metres past each fork, and where the footway leaves. */
const OPEN: Record<string, [Side, number, number][]> = { E: [[-1, 0, 0.35], [1, EXIT, EXIT + 0.55]], W2: [[-1, 0, 0.35]], W1: [[1, 0, 0.35]] }
const PIERS = [437.4, 397.8, 357.8, 318.4, 279.5, 239.5, 199.5, 159.9, 120.1, 81.5, -84, -124.8]
const NORTH_ABUTMENT = 467

function make(k: Kit) {
  const M = deck('M'), all = Object.fromEntries(Object.keys(DECKS).map((n) => [n, deck(n)]))
  viaduct(k, M, { from: mainAt(NORTH_ABUTMENT), depth: (y) => haunch(y), extra: [81.5, CHANNEL, 22, -22, -CHANNEL, -84].map(mainAt) })
  walls(k, M, 0, mainAt(NORTH_ABUTMENT))
  footway(k, M, 0, M.last)
  // The barrier between the carriageways.
  const ss = M.stations(k.detail), mid = (s: number, x: number, z: number): V3 => { const q = M.at(Math.min(s + 1e-6, M.last - 1e-6)); return q.p(q.w - 13.5 + x, z) }
  for (let i = 0; i + 1 < ss.length; i++) {
    const [a, b] = [ss[i], ss[i + 1]]
    poly(k.parapet, [mid(a, -0.15, 1.1), mid(a, 0.15, 1.1), mid(b, 0.15, 1.1), mid(b, -0.15, 1.1)], UP)
    for (const e of [-1, 1]) poly(k.parapet, [mid(a, e * 0.15, 1.1), mid(b, e * 0.15, 1.1), mid(b, e * 0.32, -0.4), mid(a, e * 0.32, -0.4)], [-e, 0, 0])
  }
  // Two hammerheads at every pier, and one broad wall at each side of the channel.
  for (const y of PIERS) {
    const s = mainAt(y), w = M.at(s).w
    for (const [a, b] of [[0.7, w / 2 - 0.5], [w / 2 + 0.5, w - 0.7]]) hammerhead(k, M, s, a, b, (b - a) * 0.56, 2.45)
  }
  for (const e of [-1, 1]) { const s = mainAt(e * CHANNEL), w = M.at(s).w; hammerhead(k, M, s, 0.7, w - 0.7, w - 9, 3.6, { thick: 1.4 }) }

  // The branches: each on its own deck, down to where its walls begin.
  for (const [n, end] of Object.entries(WALLED)) {
    const d = all[n], to = end ?? d.last
    const short = SHORT[n] ?? Infinity, deep = (s: number) => (s >= short ? SHALLOW : 2.45)
    viaduct(k, d, { to, depth: (_, s) => deep(s), open: OPEN[n], extra: [...(OPEN[n] ?? []).flatMap(([, a, b]) => [a, b]), short] })
    if (end) walls(k, d, end, d.last, n === 'Eb' ? SKEW[1] : undefined)
    if (n === 'Eb') { across(k, d, ...SKEW[0], SHALLOW, 0.5); across(k, d, ...SKEW[1], SHALLOW, 0.3) }
    // The southbound branches run on girders to the outline's end, where their abutments stand.
    if (n === 'Wa' || n === 'Wb') across(k, d, d.last - 0.05, d.last - 0.05, SHALLOW, 0.5)
    for (const s of BENTS[n]) if (s < to - 0.3) { const w = d.at(s).w; hammerhead(k, d, s, 0.6, w - 0.6, Math.max(3.6, w * 0.5), deep(s), { foot: k.detail }) }
  }
  footway(k, all.E, 0, EXIT)

  for (const y of stations(-138.5, 473.4, 32.2)) { const s = mainAt(y); lamp(k, M, s, -0.25); lamp(k, M, s, BARRIER + 0.2) }
  for (const [n, s, side] of LAMPS) lamp(k, all[n], s, n === 'E' && s < EXIT ? BARRIER + 0.2 : side * 0.25)
  gantry(k, M, mainAt(78.4), M.at(mainAt(78.4)).w - 13.5, M.at(mainAt(78.4)).w - 0.3, [[18, 23.6], [24.6, 28]])
  gantry(k, all.W1, 10.3, 0.3, all.W1.at(10.3).w - 0.3, [[3, 7.5], [10, 15]])
  gantry(k, all.Wb, 8, 0.3, all.Wb.at(8).w - 0.3, [[2, 8]])
  // The channel's fenders, splayed either way.
  fender(k, [[-35.4, 45.9], [-15, 38], [15, 38], [34.1, 61]])
  fender(k, [[-37.6, -62.6], [-17, -38], [15, -38], [31.4, -46.1]])
}

if (import.meta.main) await save('nyc-cross-bay-bridge', 'Cross Bay Veterans Memorial Bridge',
  { steel: finish('girder-white', 0xe8e8e2), second: finish('parapet-concrete', 0xd6d1c4), shade: finish('shade-grey', 0x86857f), stone: finish('pier-concrete', 0xb5b0a5) }, (k) => make({ ...k, parapet: k.second }), {
    frame: 'Y up, -Z north, +X east, metres; origin on the water at the middle of the channel span', bearing: 348.25, elevation: 0, datum: 'z = NAVD88 + 1.63',
  })
