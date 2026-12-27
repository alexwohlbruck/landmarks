/**
 * New Texas Giant, Six Flags Over Texas, Arlington: procedural, CC0-1.0.
 * bun generators/dal-new-texas-giant.ts
 * Writes models/dal-new-texas-giant.glb and models/dal-new-texas-giant.detail.glb.
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * catalog's anchor, unchanged from the first model.
 *
 * What it is: the Texas Giant, a wooden coaster by Curtis D. Summers and the
 * Dinn Corporation (1990), rebuilt by Rocky Mountain Construction to Alan
 * Schilke's design: steel I-beam rails on the old timber frame, the first of
 * their kind, opened on 22 April 2011. RCDB and the park's own page list it as
 * open, under this name, in December 2026.
 *
 * MEASURED, lidar: USGS 3DEP TX_Pecos_Dallas_B3_2018 (public domain, flown 16
 * March 2019, 4 returns a square metre, the ride in class 1). The track's
 * centre, height and bank, by fitting its section to the returns every metre;
 * the three sheds, the covered brakes and the station's roofs; the ground; the
 * spacing of the bents (3.2 m on the lift, 2.75 m on the laps) and of the ledgers
 * (1.83 m); the lift towers' steps, 4.5 and 9.8 m out; the raking legs inside
 * the turns; the girders over Johnson Creek; the deck by the middle brakes; the shade over
 * the queue. The middle of each shed's roof lies within 0.1 m of the fitted track.
 * No shift against the map: the station's OSM outline agrees to 1 m.
 *
 * The ride in order, rails over the ground: the lift, 45.9; the first drop, 77
 * degrees, to 1.3; up to a level 15, then the 90 degree overbanked turn (north-east),
 * 30; 8.5; the 95 degree turn (north-west), 26; 2; the 115 degree turn
 * (south-west), 25; 2; a hill, 7.5; the middle brakes on the north side, 22;
 * down to 1; a hill, 13; under the lift, 14; a hill, 10.5; round the south turn,
 * 2.5; north by two hills of 10, a hill of 6, then the last lap, the other way round and
 * low, through the three sheds; the covered brakes and the station, 4 to 5.
 * PUBLISHED (RCDB 11662): 4,200 ft (1,280 m), 153 ft (46.6 m), 147 ft (44.8 m)
 * drop, 79 degrees, 65 mph (105 km/h). The model has 1,363 m, 45.9 m, 44.7 m,
 * 77 degrees and 106 km/h from the energy it has.
 *
 * WRONG in the first model: it went round the north loop twice, as OSM draws
 * it; the ride goes round three times, which was the 250 m it was short. The
 * middle brakes stood by the station, the hills after the drop were guesses, one shed was
 * missing, and the station was a closed box.
 *
 * ESTIMATED: the track inside the sheds (3.2 m under their roofs), the covered brakes and the station;
 * its place in the overbanked turns, where the lidar sees only the beams above it (their
 * banks are the published ones); the height of the station's floor; the
 * floodlights' places; the logo's size. SIMPLIFIED: every second bent and ledger, one diagonal
 * to every second panel, the timber thicker than it is (half again close up, about four times in the low model), so that it
 * reads as beams (the user's wish). A few posts move or stop where another lap is in the way.
 * Left out: fences, planting, the queue's railings, cameras, the
 * steel uprights on the turns, the ride's gate on the midway (its place is
 * not known) and the advertisement on the north-east shed.
 *
 * SIGN (beyond STYLE.md "Famous signs", as the coaster rework asks): the
 * logo on the station's south gable, traced from the same logo on the gate
 * (19), over the long horns bound with the Texas flag (22).
 *
 * NIGHT: white floodlights on the ground light the timber, most of all the
 * lift and the first drop (N1, N2).
 *
 * The close-up model moves (STYLE.md, "Animation"): one train runs the measured track in a
 * loop of about 161 s, empty, at the speed its energy gives; chain, brakes and the wait in the
 * station are paced by estimate. Frame 0 stands in the station. The train is Gerstlauer's, one of three
 * (red, blue, black): six cars of two rows of two (RCDB, Wikipedia), dressed as a
 * 1961 Cadillac, red, with the grille, twin headlamps, bumper and long horns on the bonnet and
 * a finned boot behind. From C1 to C4; the boot is seen only from far off and in part. Left out:
 * the clear screens beside the seats, the lettering on the bonnet (8 cm high), the lap bars.
 *
 * Photos (Wikimedia Commons, then Flickr; the numbers are this work's own):
 *   06, 07, 09 "New Texas Giant 05.jpg", "06.jpg", "08.jpg"; 18 "New Texas Giant lift hill.jpg"; 22 "New Texas
 *      Giant station and lift hill.jpg"; 23 "New Texas Giant track.jpg", Martin Lewison, 2013, CC BY-SA 2.0
 *   14 "New Texas Giant 2025 1.jpg", Martin Lewison, 2025, CC BY 4.0
 *   19 "New Texas Giant logo.jpg", Freddo, 2023, CC0
 *   24 "SFOT Giant 2 Edit.jpg", Cstrs101, 2017, CC BY-SA 4.0; 26 "The NEW Texas Giant.jpg", SFOTPR, 2011, CC BY-SA 3.0
 *   F1 "Six Flags Over Texas", flickr.com/photos/rollercoasterphilosophy/51765669042 (the station from the east);
 *   N1, N2 the same, 51766481411, 51766475806 (night), Jeremy Thompson, 2021, CC BY 2.0
 *   C1, C2 the same, 52900772617, 52901505024 (the red train in the station), 2023; C3 51767406350 (the black one),
 *      C4 51765701057 (the blue one on an overbanked turn, for the cars' spacing), 2021, CC BY 2.0
 *   F2 "Airtime!", flickr.com/photos/coastermatt/7771226888, Matthew Nelson, 2012, CC BY 2.0
 */
import type { TrackFrame } from './coaster-kit'
import { cutout, measured, report } from './carowinds-fury-325'
import { shell } from './carowinds-vortex'
import { train, type CarParts } from './coaster-train'
import { add, clearOf, dot, mul, poly, slab, tube, unit, type P2 } from './heidepark-krake'
import type { Pt } from './lettering'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { FLOODLIGHT, finish } from './palette'

/** NAVD88 height of the model's y = 0. Heights in the data are over 155.5 m. */
const DATUM = 155.8
const Z = (h: number) => h + 155.5 - DATUM

// The rail tops every 4 m from the foot of the lift, in the direction of travel: x, y, height (over 155.5 m), bank in degrees (positive leans the riders to the left).
const ROWS = [
  -33.98,-83.25,5.97,-1.4, -32.92,-79.97,7.98,-0.1, -31.81,-76.71,10.02,0, -30.58,-73.51,12.08,0, -29.36,-70.29,14.1,0, -28.3,-67.01,16.13,0, -27.15,-63.76,18.16,0,
  -26.1,-60.5,20.23,0, -24.92,-57.3,22.31,0, -23.79,-54.06,24.37,0, -22.72,-50.79,26.4,0, -21.47,-47.57,28.42,0, -20.38,-44.31,30.46,0, -19.37,-41.05,32.55,0,
  -18.24,-37.82,34.61,0, -16.97,-34.62,36.64,0, -15.69,-31.42,38.67,0, -14.53,-28.2,40.75,0, -13.51,-24.94,42.82,0, -12.4,-21.67,44.84,0, -11.26,-18.3,46.67,0,
  -10.01,-14.68,47.77,0, -8.69,-10.93,47.61,0, -7.5,-7.42,46.16,0, -6.28,-4.59,43.65,0, -5.61,-2.64,40.24,0, -5.25,-1.27,36.5,0.2, -4.8,-0.28,32.65,0.3,
  -4.36,0.53,28.76,0.4, -3.99,1.37,24.87,0.6, -3.45,2.36,21.04,0.7, -2.53,3.86,17.45,0.9, -1.2,5.88,14.27,1, 0.2,8.38,11.49,1.2, 1.82,11.15,9.1,1.3,
  3.75,14.14,7.3,1.5, 5.44,17.33,5.59,1.6, 7.36,20.58,4.3,1.8, 9.53,23.85,3.54,1.9, 11.49,27.31,3.18,2, 13.38,30.84,3.33,2.2, 15.44,34.2,3.95,2.3,
  17.39,37.5,5.09,2.5, 19.23,40.72,6.59,2.6, 21.05,43.76,8.43,2.8, 22.85,46.73,10.41,2.9, 24.69,49.71,12.35,3, 26.57,52.74,14.15,3.2, 28.49,55.97,15.52,3.3,
  30.44,59.34,16.41,3.5, 32.58,62.69,16.85,3.6, 34.67,66.09,16.89,3.8, 36.69,69.54,16.7,4.6, 38.69,73,16.63,10.4, 40.8,76.38,16.97,20.4, 42.5,79.91,17.73,25.9,
  43.25,83.66,18.84,24, 43.31,87.31,20.46,28.5, 43.04,90.74,22.5,40.4, 42.7,94.04,24.74,53.5, 41.85,97.25,26.95,68.6, 40.18,100.22,29.02,82.8, 37.59,102.75,30.69,89.3,
  34.24,104.62,31.77,89.6, 30.41,105.65,32.06,84.1, 26.49,106.19,31.5,70.1, 22.8,106.84,30.13,54.1, 19.47,107.7,28.1,40.3, 16.4,108.3,25.62,28.7, 13.56,108.23,22.81,18,
  10.72,107.82,20.02,9.7, 7.68,107.33,17.48,6.4, 4.33,107.15,15.3,6, 0.76,107.02,13.52,6.1, -3,106.75,12.19,7.2, -6.93,106.52,11.54,10.8, -10.92,106.25,11.53,15.6,
  -14.85,105.72,12.03,20.3, -18.59,104.73,13.02,24.1, -22.05,103.4,14.51,28.7, -25.2,101.85,16.41,35.7, -28.05,100.04,18.56,43, -30.65,97.94,20.75,51.7, -33.17,95.64,22.83,66.7,
  -35.35,93.08,24.99,83.7, -36.74,89.96,27.04,93.4, -37.35,86.35,28.63,93.7, -37.69,82.43,29.23,82.9, -37.85,78.58,28.29,61.6, -37.64,75.19,26.19,41.4, -37.2,72.24,23.54,24.7,
  -36.87,69.64,20.52,11.5, -36.9,67.08,17.45,7, -37.24,64.31,14.59,8.4, -37.45,61.36,11.9,5.9, -37.48,58.27,9.37,0.2, -37.72,54.71,7.57,3.1, -37.77,50.94,6.24,5.5,
  -37.93,47.05,5.35,6, -38.28,43.09,5.02,6.8, -38.26,39.09,5.04,12.1, -38.18,35.14,5.62,18.1, -37.84,31.26,6.53,23.1, -37.07,27.54,7.76,29.1, -36.02,24.06,9.42,38.5,
  -34.58,20.94,11.46,50.5, -32.99,18.17,13.86,63.9, -31.29,15.65,16.46,76.5, -29.31,13.28,18.99,87.8, -26.82,11.4,21.48,98.6, -23.78,10.34,23.84,108.8, -20.31,9.83,25.73,113,
  -16.47,9.36,26.69,105.4, -12.52,8.91,26.4,91, -8.91,9.04,24.76,75.7, -6.15,10.14,22.11,61.8, -4.09,11.81,19.13,50.5, -2.17,13.63,16.13,40.2, -0.13,15.57,13.29,29.5,
  1.77,17.91,10.67,18.1, 3.66,20.75,8.6,8.7, 5.38,23.91,6.85,6.1, 7.33,27.09,5.41,6, 9.47,30.33,4.49,6, 11.5,33.75,4.06,6, 13.46,37.23,4.14,6,
  15.63,40.52,4.78,6, 17.59,43.84,5.84,6, 19.57,47.05,7.16,6, 21.63,50.29,8.29,6, 23.8,53.57,9.02,6, 26.02,56.87,9.25,5.9, 27.94,60.35,8.82,5,
  29.82,63.75,7.89,5.6, 32.04,66.92,6.87,10.6, 34.09,70.22,5.96,15.7, 35.85,73.77,5.41,18.1, 37.39,77.45,5.44,20.2, 38.7,81.18,6.05,19.9, 39.16,84.97,7.18,11.9,
  39.18,88.51,9.02,6.7, 38.68,91.84,11.18,7, 37.61,94.84,13.59,11.8, 35.96,97.41,16.15,16.7, 33.57,99.38,18.67,13.6, 30.84,101.15,20.98,4.6, 27.31,102.28,22.45,0.9,
  23.54,103.09,23.51,3.1, 19.61,103.64,23.89,5.2, 15.62,103.83,23.85,3.5, 11.63,103.53,23.76,0.7, 7.68,102.95,23.59,0, 3.7,102.58,23.44,0, -0.28,102.28,23.29,0,
  -4.27,102.23,23.16,0.4, -8.27,102.18,23.02,3.2, -12.27,102.07,22.97,10.8, -16.19,101.49,22.56,21, -19.86,100.4,21.42,30.2, -23.13,99.02,19.59,40.9, -25.89,97.3,17.28,45.8,
  -28.26,95.36,14.7,39.7, -30.15,93.19,11.94,28.9, -31.67,90.6,9.3,17.8, -32.89,87.5,7.12,12.6, -33.57,83.93,5.45,12.6, -34.08,80.11,4.39,13.6, -34.29,76.15,3.99,12.4,
  -34.25,72.16,4.22,9.2, -34.36,68.25,5.04,4.8, -34.45,64.47,6.34,0.3, -34.55,60.86,8.04,-1.1, -34.62,57.42,10.08,3.4, -34.67,53.98,12.12,7.2, -34.68,50.39,13.87,10.6,
  -35.07,46.6,15.07,14.3, -35.44,42.66,15.63,18.5, -35.36,38.69,15.33,17.1, -34.91,34.83,14.38,13, -34.29,31.08,13.16,12, -33.14,27.44,11.97,12, -31.71,23.79,11.17,12,
  -29.82,20.29,10.9,12.7, -27.5,17.06,11.29,14.1, -24.9,14.18,12.22,9.3, -22.37,11.39,13.54,1.3, -20.3,8.23,14.85,-2.4, -17.92,5.13,15.66,-5.2, -15.28,2.15,15.47,-6,
  -12.55,-0.51,14.29,-6, -10.05,-2.96,12.36,-6.3, -7.66,-5.29,10.16,-8.4, -5.36,-7.75,8.02,-10.1, -3.35,-10.68,6.18,-8, -1.53,-13.96,4.83,-6.2, -0.14,-17.62,4.03,-6,
  0.91,-21.47,3.88,-6, 1.46,-25.4,4.32,-6, 1.54,-29.24,5.4,-5.1, 0.99,-32.86,6.99,-3.1, -0.11,-36.26,8.79,-4, -1.39,-39.62,10.54,-6.5, -2.87,-43.04,11.96,-9.6,
  -4.51,-46.58,12.81,-11.7, -6.19,-50.2,12.84,-12, -7.9,-53.72,12.03,-12.3, -9.8,-56.95,10.64,-15.1, -12.15,-59.79,9.1,-22.7, -14.99,-62.35,7.96,-33.6, -18.42,-64.15,7.04,-43.5,
  -22.24,-64.77,6.1,-47.4, -26.13,-64.28,5.39,-47.1, -29.83,-62.84,4.93,-44.8, -33.12,-60.61,4.62,-45.1, -35.64,-57.53,4.43,-47.3, -37.34,-53.92,4.36,-45.8, -38.2,-50.04,4.62,-38.5,
  -37.89,-46.09,5.11,-28, -37.17,-42.26,5.97,-17.6, -36.39,-38.52,7.16,-9.6, -35.61,-34.87,8.59,-6.3, -34.84,-31.22,10.02,-6, -34.08,-27.48,11.22,-5.7, -33.31,-23.61,11.84,-3.8,
  -32.54,-19.7,11.61,-0.9, -31.9,-15.87,10.66,-0.5, -31.27,-12.11,9.47,-1.4, -30.41,-8.34,8.46,0.6, -29.69,-4.45,7.94,4.4, -29.51,-0.46,7.99,5.9, -29.82,3.47,8.64,6,
  -30.66,7.23,9.7,6, -31.88,10.88,10.77,4.6, -33.51,14.48,11.29,-2.8, -35.65,17.82,10.87,-16.3, -37.8,21.01,9.8,-26.8, -39.42,24.36,8.33,-29.3, -40.44,27.92,6.84,-26,
  -40.8,31.71,5.65,-17.9, -40.6,35.65,4.98,-10, -40.53,39.64,5.03,-6.5, -40.4,43.58,5.68,-6, -40.22,47.43,6.74,-6, -40.23,51.24,7.95,-6, -40.1,55.09,9,-6.1,
  -40.2,59.06,9.43,-7, -40.24,63.02,8.95,-7.9, -40.15,66.8,7.65,-8, -39.99,70.57,6.35,-8, -39.71,74.4,5.23,-8, -39.31,78.31,4.47,-8, -38.79,82.25,4.11,-8,
  -38.09,86.17,4.41,-8, -37.1,89.99,5.03,-8, -35.65,93.64,5.78,-8, -33.62,97.04,6.27,-8, -30.92,99.96,6.58,-8, -27.62,102.21,6.48,-7.6, -24.07,103.93,5.86,-6.4,
  -20.49,105.51,5.05,-6.4, -16.76,106.62,4.12,-8.8, -12.85,107.35,3.83,-11.4, -8.92,107.93,4.22,-12, -5,108.33,4.9,-12, -1.11,108.65,5.79,-12, 2.82,109,6.43,-12,
  6.77,109.34,6.89,-12, 10.76,109.6,7.09,-11.8, 14.76,109.69,7.15,-10.2, 18.75,109.55,7.19,-7.2, 22.74,109.27,7.17,-6.4, 26.69,108.67,7.13,-8.1, 30.53,107.57,7,-10.4,
  34.17,105.93,6.84,-12.4, 37.34,103.52,6.61,-14.1, 39.98,100.53,6.36,-15.8, 42.18,97.23,5.93,-17.1, 43.91,93.66,5.4,-17, 45.09,89.9,4.81,-15.9, 45.4,85.96,4.21,-14.5,
  45.04,82.01,3.74,-12.7, 44.03,78.15,3.7,-10.3, 42.47,74.49,4.07,-7.8, 40.72,70.98,4.82,-5.2, 38.89,67.52,5.65,-2.4, 36.94,64.07,6.2,0.4, 34.85,60.67,6.23,3.2,
  32.66,57.41,5.49,5.9, 30.5,54.15,4.67,8.5, 28.54,50.76,3.85,10.3, 26.77,47.2,3.49,12, 25.15,43.56,3.78,14.2, 23.6,39.95,4.52,16, 22.34,36.27,5.42,17.5,
  21.54,32.39,5.9,15.3, 21.1,28.44,5.53,9.5, 20.62,24.56,4.7,6.3, 19.96,20.67,4.07,4.7, 19.41,16.71,4.13,1.8, 18.88,12.85,5,0.2, 18.31,9.09,6.22,0,
  17.9,5.2,7.03,0, 17.42,1.24,7.32,0, 16.69,-2.69,7.37,0, 15.72,-6.57,7.31,0, 14.49,-10.37,7.26,0, 13.18,-14.15,7.23,0, 11.85,-17.92,7.2,0,
  10.58,-21.71,7.17,0, 9.3,-25.5,7.15,0, 8.02,-29.29,7.12,0, 6.73,-33.08,7.1,0, 5.43,-36.86,7.07,0, 4.12,-40.64,7.04,0, 2.78,-44.41,7.02,0,
  1.42,-48.17,6.99,0, 0.04,-51.92,6.97,0, -1.42,-55.64,6.94,0, -3.03,-59.3,6.91,0, -4.6,-62.98,6.88,0, -6.11,-66.68,6.83,0, -7.63,-70.38,6.79,0,
  -9.17,-74.07,6.74,0, -10.74,-77.75,6.7,0, -12.36,-81.4,6.65,0, -13.97,-85.06,6.62,0, -15.5,-88.76,6.59,0, -16.92,-92.49,6.5,0, -18.32,-96.24,6.38,0,
  -19.88,-99.92,6.31,0, -21.65,-103.5,6.18,0, -24.07,-106.64,5.79,-0.6, -27.25,-108.76,4.73,-3.1, -31.1,-109.29,3.97,-4.9, -34.84,-108.06,3.56,-2.3, -37.73,-105.35,3.26,2.2,
  -39.33,-101.73,3.11,2.1, -39.2,-97.76,3.03,0.1, -38.01,-93.94,3.07,-1.5, -36.43,-90.28,3.28,-4.1, -35.06,-86.64,4.21,-3.9,
]
// Median ground (lidar class 2, over 155.5 m), 8 m cells, rows from y = -108 north, columns from x = -60 east.
const GROUND = [
  [3, 3.1, 2.8, 2.7, 2.4, 3, 3.1, 4.5, 3.4, 2.4, 1.7, 2.3, 2.8, 3.7, 3.3, 3.6],
  [2.7, 2.8, 2.5, 2.1, 2.2, 2.6, 3.1, 4.2, 4.4, 2.8, 1.7, 2, 2.2, 2.2, 1.8, 3.2],
  [1.4, 2.4, 2.2, 2.1, 2.1, 2.3, 2.7, 2.8, 4.4, 2.9, 1.6, 1.6, 1.6, 1.6, 1.7, 2],
  [2.2, 2.2, 2, 2, 2.1, 2.2, 2.6, 2.5, 4.2, 2.4, 1.9, 1.6, 1.6, 1.6, 1.6, 1.6],
  [2.3, 1.6, 2, 2, 2.2, 2.2, 1, 3.4, 4.1, 3.6, 2.8, 2.9, 2.9, 1.6, 1.6, 1.6],
  [1.8, 2.3, 2.1, 2.1, 2.2, 2.3, 2.5, 3.9, 4.3, 4.5, 4, 3.1, 3.1, 3.4, 3.6, 3.8],
  [2.4, 2.3, 2.2, 2.1, 2.2, 2.3, 2.5, 3, 4.6, 4.7, 4.6, 4.6, 4.7, 4.5, 4.5, 4.5],
  [2.4, 2.4, 2.3, 2, 2.1, 2.3, 2.5, 2.8, 4.3, 4.6, 4.8, 4.7, 4.9, 4.7, 4.7, 4.7],
  [2.5, 2.4, 2.3, 1.9, 2.2, 2.2, 2.4, 2.7, 3.7, 4.5, 4.9, 4.9, 4.9, 4.8, 4.7, 4.7],
  [2.6, 2.4, 2.3, 1.9, 2, 2.2, 2.3, 2.5, 3, 4.5, 4.6, 5, 4.9, 4.9, 5, 4.7],
  [2.6, 2.5, 2.3, 2, 2, 2.1, 2.3, 2.3, 2.8, 4.3, 4.7, 4.9, 5, 5, 5, 5.1],
  [2.6, 2.5, 2.2, 2.2, 1.9, 2, 2.1, 2.1, 2.6, 3.8, 4.6, 4.9, 5, 5, 5, 4.3],
  [0.9, 2.3, 2.2, 2.1, 1.9, 1.8, 1.9, 2, 2.3, 2.7, 4.5, 4.9, 4.9, 3.6, 2.2, 2.1],
  [1.4, 0.7, 1.9, 1.9, 1.8, 1.8, 1.8, 1.9, 2.1, 2.5, 4.3, 4.6, 4.2, 2.3, 2.2, 2.1],
  [2.3, 0.5, 1.3, 1.6, 1.5, 1.7, 1.7, 1.9, 2, 2.3, 4, 4.6, 3.4, 2.3, 2.3, 2.2],
  [2.7, 2.5, 0.5, 1, 1.1, 1.4, 1.6, 1.8, 1.9, 2.1, 2.6, 4.6, 3.8, 2.3, 2.3, 1.6],
  [2.9, 2.6, 2.4, 1, 0.6, 1.4, 1.5, 1.6, 1.8, 2, 2, 3.7, 4.4, 2.6, 2.2, 1.6],
  [3.3, 2.8, 2.5, 1.5, 1, 0.7, 1.5, 1.6, 1.7, 1.9, 1.9, 2.3, 3.6, 2.5, 2.2, 1.6],
  [3.6, 3.2, 2.9, 2.4, 2.1, 0.5, 0.9, 1.5, 1.6, 1.8, 1.8, 1.8, 2.1, 2.1, 2.1, 1.6],
  [3.8, 3.4, 3.2, 2.5, 2.3, 1.3, 1, 1, 1.5, 1.8, 1.8, 1.8, 1.8, 1.8, 2, 2],
  [3.8, 3.5, 3.4, 2.7, 2.7, 2.6, 1.7, 1, 1.5, 1.7, 1.8, 1.8, 1.7, 1.8, 2, 2.1],
  [3.8, 3.6, 3.5, 3, 2.8, 2.8, 2.7, 1.3, 0.5, 1.6, 1.7, 1.5, 1.7, 1.8, 2, 2.1],
  [4, 3.5, 3.5, 3, 2.9, 2.8, 2.7, 2.6, 0.5, 0.5, 1.7, 1.6, 1.6, 2.2, 2.7, 2.1],
  [4.1, 3.5, 3.4, 3.1, 2.9, 1.8, 1.7, 2.6, 2.3, 1, 2.1, 2, 1.8, 3.4, 4.5, 2.1],
  [4.1, 3.5, 3.2, 3.1, 3, 2.9, 2.7, 2.3, 1.8, 1, 1.5, 2.2, 1.9, 2.1, 4.4, 2.9],
  [4.1, 3.6, 3.3, 3.2, 3.2, 3.2, 2.9, 2.6, 2.4, 1, 1, 2, 1.9, 2.1, 2.8, 4.2],
  [4, 3.8, 3.5, 3.5, 3.3, 3.2, 3.1, 2.9, 2.4, 0.9, 0.5, 1.4, 1.8, 2, 2.1, 3.3],
  [3.6, 4, 3.9, 3.6, 3.4, 3.4, 3.4, 3.4, 2.9, 2.7, 0.9, 1.3, 1.4, 1.9, 2.1, 2.2],
  [3.5, 4.3, 4.2, 3.8, 3.6, 3.5, 3.5, 3.5, 3.5, 3.4, 3, 0.5, 0.7, 1.6, 2.2, 2.2],
  [4.4, 4.4, 4.3, 1, 1, 1, 4.2, 3.6, 3.6, 3.6, 3.5, 2.8, 0.9, 1, 2, 2.3],
]
/** Ground at a point, in the model's heights. */
function ground(x: number, y: number) {
  const u = Math.min(14.99, Math.max(0, (x + 60) / 8)), v = Math.min(GROUND.length - 1.01, Math.max(0, (y + 108) / 8)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j
  return Z((GROUND[j][i] * (1 - a) + GROUND[j][i + 1] * a) * (1 - b) + (GROUND[j + 1][i] * (1 - a) + GROUND[j + 1][i + 1] * a) * b)
}
/** How far every foot runs on into the ground. */
const SUNK = 0.4
/** Where the map's ground lies lower than the lidar's (tools/terrain.ts): by the creek's banks and round the south turn; x, y, reach. */
const LOW: [number, number, number][] = [[-38, -99, 13], [15, 107, 7], [32, 109, 7], [41, 76, 6], [-20.6, 22.3, 6], [-12.5, 106, 5], [24, 94, 5], [-37.3, 26.8, 4], [9, 103, 5], [21.6, 23, 4]]
const footing = (x: number, y: number) => Math.max(0, ground(x, y) - SUNK - (LOW.some((l) => Math.hypot(x - l[0], y - l[1]) < l[2]) ? 0.9 : 0))

const F: TrackFrame[] = measured(ROWS, [0, 0, DATUM - 155.5]), N = F.length
const LENGTH = F[N - 1].s + Math.hypot(...sub(F[0].p, F[N - 1].p))
const wrap = (i: number) => ((Math.round(i) % N) + N) % N
/** The frame `s` metres from the foot of the lift. */
const fr = (s: number) => wrap((s / LENGTH) * N)
const at = (i: number) => (i / N) * LENGTH
const on = (i: number, l: number, u: number): V3 => add(F[i].p, add(mul(F[i].left, l), mul(F[i].up, u)))
const level = F.map((f): V3 => { const h = Math.hypot(f.t[0], f.t[1]); return [-f.t[1] / h, f.t[0] / h, 0] })
const ahead = level.map((l): V3 => [l[1], -l[0], 0])
const bank = F.map((f, i) => (Math.atan2(-dot(f.up, level[i]), dot(cross(f.t, level[i]), f.up)) * -180) / Math.PI)
/** A point `l` m to the left of frame i, level, at height z. */
const beside = (i: number, l: number, z: number): V3 => [F[i].p[0] + level[i][0] * l, F[i].p[1] + level[i][1] * l, z]

// Where things begin and end, metres from the foot of the lift. For a train: it stands in STATION, is hauled up LIFT to CREST, and is slowed in MID_BRAKES and FINAL_BRAKES.
const LIFT: P2 = [0, 82], CREST = 85.5, MID_BRAKES: P2 = [586, 630], FINAL_BRAKES: P2 = [1224, 1278], STATION: P2 = [1278, 1302]
/** The steel sheds over the last lap: north-west, north, north-east. */
const TUNNELS: P2[] = [[986, 1030], [1048, 1089], [1126, 1161]]
/** Beams arch over the track at the three overbanked turns. */
const OVERBANKS: P2[] = [[241, 264], [335, 353], [435, 456]]
const within = (s: number, [a, b]: P2) => s >= a && s <= b

// ------------------------------------------------------------- shapes ------
type Corner = { o: V3; n: V3 }
function prism(p: Part, a: V3, b: V3, c: Corner[]) {
  for (let k = 0; k < c.length; k++) {
    const x = c[k], y = c[(k + 1) % c.length], A = add(a, x.o), B = add(a, y.o), C = add(b, y.o), D = add(b, x.o)
    p.tri(A, B, C, undefined, undefined, undefined, [x.n, y.n, y.n]); p.tri(A, C, D, undefined, undefined, undefined, [x.n, y.n, x.n])
  }
}
/** A square beam, `w` across `side`, `h` the other way. */
function beam(p: Part, a: V3, b: V3, side: V3, w: number, h = w, ends = false) {
  const ax = unit(sub(b, a)), u = unit(sub(side, mul(ax, dot(side, ax)))), v = cross(ax, u)
  const c = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => ({ o: add(mul(u, (i * w) / 2), mul(v, (j * h) / 2)), n: unit(add(mul(u, i), mul(v, j))) }))
  prism(p, a, b, c)
  if (ends) for (const [q, s] of [[a, -1], [b, 1]] as const) poly(p, c.map((k) => add(q, k.o)), mul(ax, s))
}
/** A three-sided beam: most of the timber. */
function rod(p: Part, a: V3, b: V3, w: number) {
  const ax = unit(sub(b, a)), u = unit(cross(ax, Math.abs(ax[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), v = cross(ax, u)
  prism(p, a, b, [0, 1, 2].map((k) => { const g = (k * 2 * Math.PI) / 3 + Math.PI / 6, n = add(mul(u, Math.cos(g)), mul(v, Math.sin(g))); return { o: mul(n, w * 0.58), n } }))
}
/** Frames where the track has turned, pitched or rolled by `deg`, or run `far` m, from s = a to b. */
function sections(deg: number, far: number, a: number, b: number) {
  const i0 = Math.round((a / LENGTH) * N), i1 = Math.round((b / LENGTH) * N), out = [i0], c = Math.cos((deg * Math.PI) / 180), cr = Math.cos((1.7 * deg * Math.PI) / 180)
  for (let i = i0 + 1; i < i1; i++) { const k = out[out.length - 1], f = F[wrap(k)], g = F[wrap(i)]; if (i - k >= far || dot(f.t, g.t) < c || dot(f.up, g.up) < cr) out.push(i) }
  return [...out, i1].map(wrap)
}
/** Sweeps a section along the track, each edge into its own part; it runs left over the top to the right and back underneath. */
function sweep(keep: number[], ring: P2[], parts: (Part | null)[], place: (i: number, q: P2) => V3 = (i, q) => on(i, ...q)) {
  for (let k = 0; k + 1 < keep.length; k++) {
    const i = keep[k], j = keep[k + 1]
    parts.forEach((p, e) => {
      if (!p) return
      const g = (e + 1) % ring.length, nrm = (m: number) => unit(cross(sub(place(m, ring[g]), place(m, ring[e])), F[m].t))
      const A = place(i, ring[e]), B = place(i, ring[g]), C = place(j, ring[g]), D = place(j, ring[e]), n = nrm(i), m = nrm(j)
      p.tri(A, B, C, undefined, undefined, undefined, [n, n, m]); p.tri(A, C, D, undefined, undefined, undefined, [n, m, m])
    })
  }
}

type Key = 'red' | 'wood' | 'steel' | 'roof' | 'dark' | 'yellow' | 'blue' | 'navy' | 'silver' | 'flood'
type Parts = Record<Key, Part>

// ----------------------------------------------------------- the track -----
/** Walkways of planks with a handrail: from, to, side (left is 1). */
const WALKS: [number, number, number][] = [
  [1, 96, -1], [76, 94, 1], [122, 150, 1], [477, 500, 1], [584, 632, 1], [584, 632, -1], [1166, 1222, 1], [1166, 1222, -1], [1304, 1346, 1], [1304, 1346, -1],
]
function track(P: Parts, fine: boolean) {
  const { red: r, steel: g, wood: w } = P
  if (fine) {
    const keep = sections(6.5, 8, 0, LENGTH)
    // Two I-beam rails, 0.5 m deep, 1.2 m apart.
    for (const c of [0.6, -0.6]) sweep(keep, [[c + 0.17, 0], [c - 0.17, 0], [c - 0.17, -0.46], [c + 0.17, -0.46]], [r, r, r, r])
    // The steel cross members between the bents.
    for (let i = 1; i < N; i += 4) rod(g, on(i, 0.45, -0.36), on(i, -0.45, -0.36), 0.2)
    // The lift's chain trough.
    sweep(sections(6, 14, 1, CREST), [[0.14, -0.12], [-0.14, -0.12]], [P.dark])
  } else sweep(sections(17, 20, 0, LENGTH), [[1.2, 0], [0.3, 0], [-0.3, 0], [-1.2, 0], [-1.2, -0.55], [1.2, -0.55]], [r, g, r, r, r, r])
  for (const [a, b, sd] of WALKS) {
    if (!fine && b - a < 40) continue
    const keep = sections(fine ? 8 : 14, fine ? 9 : 16, a, b), A = 0.86, B = 1.72, q = (x: number, y: number): P2 => [sd * x, y]
    // Level across, whatever the bank.
    const lev = (i: number, [l, u]: P2) => add(beside(i, l, F[i].p[2]), mul(F[i].up, u))
    sweep(keep, sd > 0 ? [q(B, -0.12), q(A, -0.12), q(A, -0.32), q(B, -0.32)] : [q(A, -0.12), q(B, -0.12), q(B, -0.32), q(A, -0.32)], [w, fine ? w : null, w, w], lev)
    if (!fine) continue
    const rail = (i: number, h: number) => add(beside(i, sd * (B - 0.05), F[i].p[2] - 0.2), [0, 0, h])
    for (let k = 0; k + 1 < keep.length; k++) {
      rod(w, rail(keep[k], 1.15), rail(keep[k + 1], 1.15), 0.13); rod(w, rail(keep[k], 0.65), rail(keep[k + 1], 0.65), 0.1)
      const [i, j] = [keep[k], keep[k + 1]], n = Math.max(1, Math.round((((j - i + N) % N)) / 3))
      for (let m = 0; m < n; m++) { const e = wrap(i + (((j - i + N) % N) * m) / n); rod(w, rail(e, 0), rail(e, 1.18), 0.13) }
    }
  }
}

// ----------------------------------------------------------- the timber ----
/** Johnson Creek's channel, where the frame stands on steel girders instead of the ground. */
const CREEK: P2[] = [[-47, 12], [-38, 17.5], [-31, 21.5], [-20, 36], [-8, 50], [5, 68], [14, 85], [19, 98], [22, 108], [30, 120]], GIRDER = Z(6.35)
const overCreek = (x: number, y: number) => CREEK.some((a, k) => { const b = CREEK[k + 1]; if (!b) return false; const d: P2 = [b[0] - a[0], b[1] - a[1]], t = Math.min(1, Math.max(0, ((x - a[0]) * d[0] + (y - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); return Math.hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t) < 5.4 })
/** Room no timber may stand in: the sheds, the covered brakes and the station hall. */
const ROOMS = F.map((_, i) => i).filter((i) => i % 2 === 0 && (TUNNELS.some((t) => within(at(i), [t[0] - 1, t[1] + 1])) || within(at(i), [FINAL_BRAKES[0], STATION[1]])))
const roomed = (q: V3) => ROOMS.some((i) => { if (Math.abs(q[0] - F[i].p[0]) > 2.6 || Math.abs(q[1] - F[i].p[1]) > 2.6) return false; const d = sub(q, F[i].p), hall = at(i) > FINAL_BRAKES[0] - 5; return Math.abs(dot(d, ahead[i])) < 1.2 && Math.abs(dot(d, level[i])) < (hall ? 2.1 : 1.6) && d[2] < (hall ? 5 : 3.7) && d[2] > (hall ? -0.5 : -9) })

interface Column { x: number; y: number; lo: number; hi: number }
interface Bent { i: number; s: number; d: V3; cols: { o: number; c: Column }[] }
function timber(P: Parts, fine: boolean) {
  const p = P.wood, LV = fine ? 3.66 : 9.15, W = fine ? { post: 0.3, ledger: 0.27, brace: 0.24 } : { post: 0.85, ledger: 0.72, brace: 0.62 }
  const free = clearOf(F, { hw: 0.75, hi: 1.9, w: fine ? 1.7 : 2.2, depth: 0.5 })
  const clear = (a: V3, b: V3, own: number, r = 0.1) => {
    if (!free([a, b], r, own, 4)) return false
    const n = Math.ceil(Math.hypot(...sub(b, a)) / 0.8)
    for (let k = 0; k <= n; k++) if (roomed(add(a, mul(sub(b, a), k / n)))) return false
    return true
  }
  const spots: number[] = []
  // Every second real bent: they stand 3.2 m apart on the lift, 2.75 m on the laps.
  for (let s = 3; s < LENGTH - 3; ) { spots.push(s); s += (s < 150 ? 6.4 : 5.5) * (fine ? 1 : s < 150 ? 1.75 : 2.3) }
  const order = spots.map((s) => ({ s, i: fr(s) })).sort((a, b) => F[b.i].p[2] - F[a.i].p[2])
  const cols: Column[] = [], bents: Bent[] = [], lost: string[] = []
  for (const { s, i } of order) {
    const f = F[i], l = level[i], d = ahead[i], b: Bent = { i, s, d, cols: [] }, h = f.p[2], g0 = ground(f.p[0], f.p[1]), over = OVERBANKS.some((o) => within(s, o))
    if (h - g0 < 0.55 || TUNNELS.some((t) => within(s, t))) continue
    const floorAt = (q: V3) => (overCreek(q[0], q[1]) ? GIRDER : footing(q[0], q[1]))
    /** A post at offset o up to z, if it can stand; one that is already there will do. */
    const column = (o: number, z: number, reuse = true): Column | null => {
      const q = beside(i, o, 0), lo = floorAt(q)
      if (z - lo < 0.5) return null
      const have = reuse && cols.find((c) => c.hi > z - 0.4 && Math.abs((c.x - q[0]) * l[0] + (c.y - q[1]) * l[1]) < 0.55 && Math.abs((c.x - q[0]) * d[0] + (c.y - q[1]) * d[1]) < (fine ? 1.5 : 2.8))
      if (have) { b.cols.push({ o, c: have }); return have }
      if (!clear([q[0], q[1], lo], [q[0], q[1], z], i, W.post * 0.6)) return null
      const c = { x: q[0], y: q[1], lo, hi: z }
      rod(p, [q[0], q[1], lo], [q[0], q[1], z], W.post)
      cols.push(c); b.cols.push({ o, c })
      return c
    }
    const slope = f.left[2] / Math.max(0.35, Math.hypot(f.left[0], f.left[1])), under = (o: number) => h + slope * o - 0.62 / Math.max(0.5, f.up[2]) - (fine ? 0 : 0.05)
    const steel = (a: V3, c: V3, w = 0.3) => (fine ? beam(P.steel, a, c, [0, 0, 1], w, 0.24, true) : rod(P.steel, a, c, 0.4))
    if (over) {
      // The track hangs inside a frame here: tall posts behind it, others past the riders' heads, and beams across the top.
      const top = h + 1.6, sg = bank[i] > 0 ? 1 : -1, back = -sg * 1.55
      let near: Column | null = null, far: Column | null = null, on1 = 0, of1 = 0
      for (const e of [0, 0.4, 0.9, 1.5, 2.1, 2.8, 3.5]) if (!near) { near = column(back - sg * e, top); on1 = back - sg * e }
      for (const e of [3.3, 3.7, 4.2, 4.8, 5.5, 6.3, 7.1]) if (!far) { far = column(sg * e, top); of1 = sg * e }
      if (near && far) steel(beside(i, on1 - sg * 0.4, top), beside(i, of1 + sg * 0.4, top), 0.34); else lost.push(`${s.toFixed(0)}over`)
      if (near) for (const u of [0.6, -0.6]) { const a = on(i, u, -0.5), e = beside(i, on1, a[2]); if (fine) steel(a, e, 0.24) }
    } else {
      const tops: V3[] = []
      for (const sg of [1, -1]) {
        let ok = false
        for (const e of [0, -0.4, 0.35, -0.8, 0.8, 1.3, 1.9, 2.5, 3.2, 4]) {
          const o = sg * (1.3 + e), z = under(sg * 1.3)
          if (e > 0 && !clear(beside(i, sg * 1.2, z - 0.1), beside(i, o, z - 0.1), i, 0.12)) break
          if (z - floorAt(beside(i, o, 0)) < 0.5) { ok = true; tops.push(beside(i, sg * 1.3, z)); break }
          if (column(o, z)) { ok = true; tops.push(beside(i, e > 0 ? o + sg * 0.2 : sg * 1.3, z)); break }
        }
        if (!ok) { lost.push(`${s.toFixed(0)}${sg > 0 ? 'L' : 'R'}@${h.toFixed(0)}`); tops.push(beside(i, sg * 1.3, under(sg * 1.3))) }
      }
      // The galvanised cross beam the rails are bolted to.
      if (fine) steel(tops[0], tops[1], 0.3)
      else if (tops.some((t) => Math.abs(dot(sub(t, f.p), l)) > 1.6)) steel(tops[0], tops[1])
    }
    // The towers of the lift and the first drop widen in steps: posts 4.5 m out, then 9.8 m, with raking legs between.
    const z = h + DATUM - 155.5 // back to heights over 155.5 m
    const rake = (a: V3, c: V3) => { if (clear(a, c, i, 0.15)) rod(p, a, c, W.post) }
    if (s > 30 && s < 134) for (const sg of [1, -1]) {
      const down = s > 98, top = Z(down ? Math.min(z + 1, 31) : z - 7)
      if (s > 88 && s < 98 && sg < 0) continue
      const inner = top > g0 + 6 && column(sg * 4.5, top)
      if (inner && !down) rake(beside(i, sg * 4.5, top), beside(i, sg * 1.4, h - 1.6))
      const wide = down ? sg < 0 : z > 36
      if (wide) { const t = Z(down ? 14 : 15.5); if (column(sg * 9.8, t) && inner) rake(beside(i, sg * 9.8, t), beside(i, sg * 4.5, Math.min(top, Z(26)))) }
      else if (inner && !down && s > 36) rake(beside(i, sg * 9.3, footing(...(beside(i, sg * 9.3, 0).slice(0, 2) as P2))), beside(i, sg * 4.5, Math.min(top - 1, Z(12))))
    }
    // Raking legs inside the turns (lidar): height at the frame, distance out at the ground.
    for (const [r, sg, o, zt, out] of RAKES) if (within(s, r)) {
      const a = beside(i, sg * out, 0), t = Math.min(Z(zt), h - 1.4)
      if (!overCreek(a[0], a[1])) rake([a[0], a[1], footing(a[0], a[1])], beside(i, sg * o, t))
    }
    b.cols.sort((x, y) => x.o - y.o); bents.push(b)
  }
  bents.sort((a, b) => a.s - b.s)
  // Ledgers and diagonals: every pair of posts is tied once.
  const id = new Map(cols.map((c, k) => [c, k])), done = new Set<string>()
  const pair = (a: Column, b: Column, own: number, flip: boolean, across: boolean) => {
    if (a === b) return
    const key = [id.get(a)!, id.get(b)!].sort((x, y) => x - y).join('-')
    if (done.has(key)) return
    done.add(key)
    const lo = Math.max(a.lo, b.lo), hi = Math.min(a.hi, b.hi), pt = (c: Column, z: number): V3 => [c.x, c.y, z], tie = (z: number, w: number, q = p) => { if (clear(pt(a, z), pt(b, z), own, w / 2)) rod(q, pt(a, z), pt(b, z), w) }
    if (a.lo === GIRDER || b.lo === GIRDER) tie(GIRDER, fine ? 0.45 : 0.6, P.steel)
    if (across && !fine) return
    const marks = [lo]
    for (let z = Z(5.1); z < hi - 0.6; z += LV) if (z > lo + 0.8) { tie(z, W.ledger); marks.push(z) }
    marks.push(hi)
    for (let k = 0; k + 1 < marks.length; k++) {
      const [z0, z1] = [marks[k], marks[k + 1]]
      if (z1 - z0 < (fine ? 1.5 : 5) || (k % 2 === 0) !== flip) continue
      const [q, r] = k % 4 < 2 ? [pt(a, z0), pt(b, z1)] : [pt(a, z1), pt(b, z0)]
      if (clear(q, r, own, 0.12)) rod(p, q, r, W.brace)
    }
  }
  bents.forEach((b, k) => {
    for (let j = 0; j + 1 < b.cols.length; j++) pair(b.cols[j].c, b.cols[j + 1].c, b.i, k % 2 === 0, true)
    const n = bents[k + 1]
    if (!n || n.s - b.s > 14) return
    for (const x of b.cols) { const y = n.cols.reduce<{ o: number; c: Column } | null>((m, e) => (Math.abs(e.o - x.o) < Math.abs((m?.o ?? 99) - x.o) ? e : m), null); if (y && Math.abs(y.o - x.o) < 1.6) pair(x.c, y.c, b.i, k % 2 === 0, false) }
  })
  if (lost.length) console.log('no footing found for', lost.join(' '))
  console.log(`${fine ? 'detail' : 'low'}: ${bents.length} bents, ${cols.length} posts`)
}
/** Ranges of raking legs: from and to, side, offset and height at the top, distance out at the foot. */
const RAKES: [P2, number, number, number, number][] = [[[238, 268], 1, 3.3, 20, 12.5], [[334, 362], 1, 3.3, 19, 11], [[430, 462], 1, 3.3, 17, 11.5], [[608, 640], 1, 1.5, 21, 10.5]]

// ----------------------------------------------------- sheds and station ---
/** The corrugated steel sheds over the last lap, open at both ends. */
function sheds(P: Parts, fine: boolean) {
  const S = P.steel
  for (const t of TUNNELS) {
    const keep = sections(fine ? 9 : 16, fine ? 9 : 15, ...t), W = 1.75, eave = 2.75, ridge = 3.35
    const foot = (i: number, o: number) => { const q = beside(i, o, 0), g = footing(q[0], q[1]); return g }
    const wet = (i: number) => [W, -W].some((o) => { const q = beside(i, o, 0); return overCreek(q[0], q[1]) })
    const e = (i: number, o: number, u: number) => beside(i, o, F[i].p[2] + u)
    for (let k = 0; k + 1 < keep.length; k++) {
      const [i, j] = [keep[k], keep[k + 1]], up = wet(i) || wet(j), low = (m: number, o: number) => (up ? F[m].p[2] - 1.2 : foot(m, o))
      for (const s of [1, -1]) {
        poly(S, [beside(i, s * W, low(i, s * W)), beside(j, s * W, low(j, s * W)), e(j, s * W, eave), e(i, s * W, eave)], mul(level[i], s))
        poly(P.dark, [beside(i, s * (W - 0.08), low(i, s * W)), beside(j, s * (W - 0.08), low(j, s * W)), e(j, s * (W - 0.08), eave), e(i, s * (W - 0.08), eave)], mul(level[i], -s))
        poly(P.roof, [e(i, s * (W + 0.15), eave - 0.05), e(j, s * (W + 0.15), eave - 0.05), e(j, 0, ridge), e(i, 0, ridge)], add(mul(level[i], s), [0, 0, 3]))
        poly(P.dark, [e(i, s * W, eave - 0.1), e(j, s * W, eave - 0.1), e(j, 0, ridge - 0.08), e(i, 0, ridge - 0.08)], [0, 0, -1])
      }
    }
    for (const [i, s] of [[keep[0], -1], [keep[keep.length - 1], 1]] as const) {
      const n = mul(ahead[i], s), end = (m: number, o: number) => (wet(m) ? F[m].p[2] - 1.2 : foot(m, o))
      poly(S, [e(i, W, eave), e(i, W, eave - 0.45), e(i, -W, eave - 0.45), e(i, -W, eave), e(i, 0, ridge)], n)
      for (const o of [1, -1]) poly(S, [beside(i, o * W, end(i, o * W)), beside(i, o * (W - 0.3), end(i, o * W)), e(i, o * (W - 0.3), eave), e(i, o * W, eave)], n)
    }
  }
}

// The station's own axes, from the lidar: u runs with the track (about south), v to its left (east); the ridge of the hall is v = 0.
const HALL_O: P2 = [-7.41, -69.87], HALL_U: V3 = [-0.3959, -0.9183, 0], HALL_V: V3 = [0.9183, -0.3959, 0]
const H = (u: number, v: number, z: number): V3 => [HALL_O[0] + HALL_U[0] * u + HALL_V[0] * v, HALL_O[1] + HALL_U[1] * u + HALL_V[1] * v, Z(z)]
const FLOOR = 6.45, RIDGE = 12.6
const roofZ = (v: number) => (v > 0 ? RIDGE - v * 0.53 : RIDGE + v * 0.46)
function station(P: Parts, fine: boolean) {
  const { roof, dark, yellow, blue, red, wood, steel } = P
  const quad = (p: Part, q: [number, number, number][], n: V3) => poly(p, q.map((a) => H(...a)), n)
  const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1], nU = (s: number) => mul(HALL_U, s), nV = (s: number) => mul(HALL_V, s)
  // The covered brakes: a long, low-pitched roof on blue posts, over a boarded deck with red panels.
  const keep = sections(12, fine ? 6.8 : 19, FINAL_BRAKES[0], FINAL_BRAKES[1] - 9.5), rz = (i: number) => Z(12.25 - ((at(i) - 1224) / 54) * 1.4)
  for (let k = 0; k < keep.length; k++) {
    const i = keep[k], j = keep[k + 1], fl = (m: number) => F[m].p[2] - 0.62
    for (const s of [1, -1]) {
      const q = beside(i, s * 1.8, 0), g = footing(q[0], q[1])
      if (fine) beam(blue, [q[0], q[1], g], [q[0], q[1], rz(i) - 0.1], level[i], 0.26); else rod(blue, [q[0], q[1], g], [q[0], q[1], rz(i) - 0.1], 0.4)
      if (j === undefined) continue
      const w = (m: number, z: number, o = 1.92) => beside(m, s * o, z)
      poly(red, [w(i, fl(i) - 0.25), w(j, fl(j) - 0.25), w(j, fl(j) + 1.6), w(i, fl(i) + 1.6)], mul(level[i], s)); poly(red, [w(i, fl(i), 1.86), w(j, fl(j), 1.86), w(j, fl(j) + 1.6, 1.86), w(i, fl(i) + 1.6, 1.86)], mul(level[i], -s))
      poly(yellow, [w(i, rz(i) - 0.3, 2.05), w(j, rz(j) - 0.3, 2.05), w(j, rz(j), 2.05), w(i, rz(i), 2.05)], mul(level[i], s))
      poly(roof, [w(i, rz(i), 2.05), w(j, rz(j), 2.05), beside(j, 0, rz(j) + 0.3), beside(i, 0, rz(i) + 0.3)], add(mul(level[i], s), [0, 0, 6]))
    }
    if (j === undefined) continue
    poly(dark, [beside(i, 2.05, rz(i) - 0.2), beside(j, 2.05, rz(j) - 0.2), beside(j, -2.05, rz(j) - 0.2), beside(i, -2.05, rz(i) - 0.2)], DN)
    poly(wood, [beside(i, 1.9, fl(i)), beside(j, 1.9, fl(j)), beside(j, -1.9, fl(j)), beside(i, -1.9, fl(i))], UP, true)
  }
  for (const [i, s] of [[keep[0], -1], [keep[keep.length - 1], 1]] as const) poly(yellow, [beside(i, 2.05, rz(i) - 0.3), beside(i, 2.05, rz(i)), beside(i, 0, rz(i) + 0.3), beside(i, -2.05, rz(i)), beside(i, -2.05, rz(i) - 0.3)], mul(ahead[i], s))

  // The hall's gabled roof; its east eaves step in at both ends.
  const E: [number, number, number][] = [[-9, -0.5, 4.2], [-0.5, 11, 5.8], [11, 15.2, 4.6]], Wv = -3.3, top = 11.1
  for (const [a, b, v] of E) {
    quad(roof, [[a, 0, RIDGE], [b, 0, RIDGE], [b, v, roofZ(v)], [a, v, roofZ(v)]], add(HALL_V, [0, 0, 2])); quad(dark, [[a, 0, RIDGE - 0.25], [b, 0, RIDGE - 0.25], [b, v, roofZ(v) - 0.25], [a, v, roofZ(v) - 0.25]], DN)
    quad(yellow, [[a, v, roofZ(v) - 0.35], [b, v, roofZ(v) - 0.35], [b, v, roofZ(v)], [a, v, roofZ(v)]], HALL_V)
  }
  for (const [u, s, v0, v1] of [[-0.5, -1, 4.2, 5.8], [11, 1, 4.6, 5.8]]) quad(yellow, [[u, v0, roofZ(v0)], [u, v1, roofZ(v1)], [u, v1, roofZ(v1) - 0.35], [u, v0, roofZ(v0) - 0.35]], nU(s))
  const W0 = -4.8
  quad(roof, [[-9, 0, RIDGE], [15.2, 0, RIDGE], [15.2, Wv, top], [-9, Wv, top]], add(mul(HALL_V, -1), [0, 0, 2])); quad(roof, [[-9, Wv, top], [0.8, Wv, top], [0.8, W0, 10.4], [-9, W0, 10.4]], add(mul(HALL_V, -1), [0, 0, 2]))
  quad(dark, [[-9, 0, RIDGE - 0.25], [15.2, 0, RIDGE - 0.25], [15.2, Wv, top - 0.25], [-9, Wv, top - 0.25]], DN); quad(dark, [[-9, Wv, top - 0.25], [0.8, Wv, top - 0.25], [0.8, W0, 10.15], [-9, W0, 10.15]], DN)
  quad(yellow, [[-9, W0, 10.05], [0.8, W0, 10.05], [0.8, W0, 10.4], [-9, W0, 10.4]], nV(-1))
  // The flat-roofed wing where the spare trains stand.
  const [u0, u1, v0, v1] = [0.8, 17.6, -13.3, Wv], wz = 11.25
  quad(roof, [[u0, v0, wz], [u1, v0, wz], [u1, v1, wz - 0.1], [u0, v1, wz - 0.1]], UP); quad(dark, [[u0, v0, wz - 0.35], [u1, v0, wz - 0.35], [u1, v1, wz - 0.35], [u0, v1, wz - 0.35]], DN)
  quad(yellow, [[u0, v0, wz - 0.4], [u1, v0, wz - 0.4], [u1, v0, wz], [u0, v0, wz]], nV(-1)); quad(yellow, [[u1, v0, wz - 0.4], [u1, v1, wz - 0.4], [u1, v1, wz], [u1, v0, wz]], nU(1)); quad(yellow, [[u0, v0, wz - 0.4], [u0, W0, wz - 0.4], [u0, W0, wz], [u0, v0, wz]], nU(-1)); quad(yellow, [[15.2, v1, wz - 0.4], [u1, v1, wz - 0.4], [u1, v1, wz], [15.2, v1, wz]], HALL_V)
  // Gable ends: charcoal boards over the track, a yellow bargeboard with the blue edge of the roof.
  for (const [u, s, e] of [[15.2, 1, 4.6], [-9, -1, 4.2]]) {
    const w = s > 0 ? Wv : W0, wt = s > 0 ? top : 10.4, bot = 9.75
    quad(dark, [[u, e, roofZ(e) - 0.1], [u, 0, RIDGE], [u, Wv, top], [u, w, wt - 0.1], [u, w, Math.min(bot, wt - 0.4)], [u, e, Math.min(bot, roofZ(e) - 0.4)]], nU(s))
    for (const [a, za, b, zb] of [[e, roofZ(e), 0, RIDGE], [0, RIDGE, Wv, top], ...(s < 0 ? [[Wv, top, W0, 10.4]] : [])]) {
      quad(yellow, [[u + s * 0.08, a, za - 0.42], [u + s * 0.08, b, zb - 0.42], [u + s * 0.08, b, zb - 0.06], [u + s * 0.08, a, za - 0.06]], nU(s))
      if (fine) beam(blue, H(u + s * 0.05, a, za), H(u + s * 0.05, b, zb), HALL_U, 0.26, 0.14, true)
    }
  }
  // The floors, open under: decks either side of the track, red panels with a yellow cap round the edge.
  const slot = 1.05
  // The wing's deck is cut back at its north-west corner, where the south turn passes under the roof.
  for (const [n, z, p] of [[UP, FLOOR, wood], [DN, FLOOR - 0.35, dark]] as [V3, number, Part][]) quad(p, [[0.8, -11.2, z], [3.6, -13.3, z], [17.6, -13.3, z], [17.6, -slot, z], [0.8, -slot, z]], n)
  quad(wood, [[0.8, -slot, FLOOR - 0.35], [17.6, -slot, FLOOR - 0.35], [17.6, -slot, FLOOR], [0.8, -slot, FLOOR]], HALL_V)
  for (const [a, b, c, d] of [[-9, 15.2, slot, 4.2], [-9, 0.8, W0, -slot]]) {
    quad(wood, [[a, c, FLOOR], [b, c, FLOOR], [b, d, FLOOR], [a, d, FLOOR]], UP); quad(dark, [[a, c, FLOOR - 0.35], [b, c, FLOOR - 0.35], [b, d, FLOOR - 0.35], [a, d, FLOOR - 0.35]], DN)
    quad(wood, [[a, c === slot ? c : d, FLOOR - 0.35], [b, c === slot ? c : d, FLOOR - 0.35], [b, c === slot ? c : d, FLOOR], [a, c === slot ? c : d, FLOOR]], nV(c === slot ? -1 : 1))
  }
  const panels: [number, number, number, number, V3][] = [[-9, 4.2, 15.2, 4.2, HALL_V], [15.2, slot, 15.2, 4.2, HALL_U], [-9, slot, -9, 4.2, nU(-1)], [-9, W0, -9, -slot, nU(-1)], [-9, W0, 0.8, W0, nV(-1)], [0.8, -11.2, 0.8, W0, nU(-1)], [0.8, -11.2, 3.6, -13.3, add(nU(-0.6), nV(-0.8))], [3.6, -13.3, 17.6, -13.3, nV(-1)], [17.6, -13.3, 17.6, -slot, HALL_U]]
  for (const [a, c, b, d, n] of panels) {
    quad(red, [[a, c, FLOOR - 0.45], [b, d, FLOOR - 0.45], [b, d, FLOOR + 1.1], [a, c, FLOOR + 1.1]], n); quad(red, [[a, c, FLOOR], [b, d, FLOOR], [b, d, FLOOR + 1.1], [a, c, FLOOR + 1.1]], mul(n, -1))
    if (fine) beam(yellow, H(a, c, FLOOR + 1.14), H(b, d, FLOOR + 1.14), UP, 0.1, 0.18)
  }
  // The wing's black screens, set back behind its posts.
  for (const [a, c, b, d, n] of [[4, -12.7, 17, -12.7, nV(-1)], [1.4, -10.8, 4, -12.7, add(nU(-0.6), nV(-0.8))], [17, -12.7, 17, -3.6, HALL_U], [1.4, -10.8, 1.4, W0, nU(-1)]] as [number, number, number, number, V3][]) quad(dark, [[a, c, FLOOR], [b, d, FLOOR], [b, d, wz - 0.35], [a, c, wz - 0.35]], n)
  // Blue posts from the ground to the eaves.
  const posts: [number, number, number][] = [[-9, 4.2, 10.1], [-9, W0, 10.2], [0.8, -11.2, 10.9], [3.6, -13.3, 10.9], [7.8, -13.3, 10.9], [12, -13.3, 10.9], [17.6, -13.3, 10.9], [17.6, -8.3, 10.9], [17.6, -3.3, 10.9], [15.2, 4.6, 9.9]]
  for (let u = -4.5; u < 15; u += fine ? 4.9 : 9.8) posts.push([u, u > -0.5 && u < 11 ? 5.7 : 4.25, u > -0.5 && u < 11 ? 9.4 : 10.1])
  if (fine) posts.push([0.8, -8.5, 10.9], [-4.1, W0, 10.2])
  for (const [u, v, z] of posts) { const q = H(u, v, z), a: V3 = [q[0], q[1], footing(q[0], q[1])]; if (fine) beam(blue, a, q, HALL_U, 0.28); else rod(blue, a, q, 0.45) }
  // What carries the floor: steel columns and timber.
  const free = clearOf(F, { hw: 0.75, hi: 1.9, w: 1.7, depth: 0.5 })
  if (fine) for (const v of [-9, -5.2, -1.6, 2]) for (const u of [-6, -1, 4, 9, 14]) { if (v < W0 && u < 1) continue; const q = H(u, v, FLOOR - 0.3), a: V3 = [q[0], q[1], footing(q[0], q[1])]; if (free([a, q], 0.2, fr(1290), 0)) rod(v < -4 ? steel : wood, a, q, 0.4) }
  // The open steel frame of the transfer tracks, south of the wing.
  for (const u of fine ? [20.8, 23.2, 25.6, 28] : [21.5, 27.5]) {
    beam(steel, H(u, -13, 5.75), H(u, -1.4, 5.75), UP, 0.36, 0.3, true)
    for (const v of fine ? [-12.6, -9, -5.4, -1.8] : [-12.6, -5.4]) { const q = H(u, v, 5.7), a: V3 = [q[0], q[1], footing(q[0], q[1])]; if (free([a, q], 0.2, fr(1310), 0)) rod(steel, a, q, 0.36) }
  }
  if (fine) for (const v of [-10.6, -9.4, -6.6, -5.4]) beam(red, H(17.7, v, 6.1), H(28.4, v, 6.1), UP, 0.36, 0.26, true)
}

// ------------------------------------------------------------- signs -------
// The ride's logo, traced from photo 19 (pixels of a crop, y down).
const LOGO: Record<'plate' | 'horn' | 'band', Pt[]> & { letters: Pt[][] } = {
  plate: [[640, 55], [1125, 25], [1135, 230], [1350, 330], [1380, 490], [1440, 640], [1430, 700], [1490, 700], [1610, 930], [1600, 990], [1550, 985], [1720, 1330], [1785, 1370], [1780, 1420], [1750, 1440], [1230, 1440], [1210, 1420], [1185, 1445], [380, 1450], [330, 1460], [280, 1440], [160, 1478], [75, 1440], [30, 1370], [30, 1270], [90, 1080], [200, 870], [340, 740], [330, 720], [400, 690], [420, 560], [375, 540], [430, 350], [640, 240]],
  horn: [[302, 225], [430, 248], [640, 252], [780, 238], [990, 225], [1250, 215], [1420, 195], [1505, 165], [1430, 265], [1330, 325], [1000, 345], [430, 345], [360, 300]],
  band: [[780, 236], [990, 223], [998, 347], [775, 347]],
  letters: [
    [[650, 55], [712, 55], [750, 165], [740, 70], [725, 55], [785, 52], [780, 65], [768, 75], [745, 230], [725, 230], [680, 110], [665, 205], [690, 225], [685, 235], [622, 235], [625, 222], [648, 205], [665, 75]],
    [[790, 50], [905, 45], [900, 105], [885, 105], [850, 65], [840, 125], [865, 118], [860, 165], [835, 145], [825, 205], [870, 205], [900, 155], [915, 155], [908, 222], [780, 225], [800, 205], [820, 70]],
    [[915, 42], [972, 40], [965, 55], [985, 150], [1018, 38], [1050, 36], [1072, 150], [1085, 50], [1070, 35], [1112, 30], [1110, 48], [1095, 215], [1060, 220], [1030, 100], [1000, 215], [975, 215], [935, 60]],
    [[430, 375], [608, 367], [590, 490], [572, 480], [540, 405], [528, 420], [490, 660], [510, 690], [500, 708], [385, 705], [380, 690], [425, 665], [470, 410], [450, 405], [420, 490], [398, 488]],
    [[615, 372], [778, 368], [770, 480], [755, 485], [745, 410], [700, 402], [682, 505], [712, 475], [725, 480], [712, 585], [695, 580], [668, 550], [640, 655], [700, 655], [745, 575], [758, 580], [745, 690], [555, 695], [550, 680], [590, 650], [640, 410], [615, 392]],
    [[790, 365], [885, 362], [882, 380], [868, 400], [885, 465], [925, 395], [900, 375], [902, 360], [1000, 355], [1000, 370], [960, 400], [912, 500], [985, 655], [1018, 672], [1012, 690], [880, 690], [880, 675], [910, 650], [880, 570], [840, 655], [868, 675], [862, 690], [762, 692], [760, 675], [795, 650], [862, 500], [825, 405], [792, 385]],
    [[1062, 352], [1082, 351], [1085, 470], [1065, 572], [1060, 605], [1060, 650], [1090, 670], [1085, 688], [1020, 688], [1022, 665], [1030, 640], [1055, 400]],
    [[1082, 351], [1100, 350], [1190, 645], [1228, 665], [1222, 685], [1110, 688], [1110, 665], [1135, 650], [1125, 605], [1110, 570], [1085, 470]],
    [[1065, 572], [1110, 570], [1125, 605], [1060, 605]],
    [[1305, 340], [1342, 470], [1328, 488], [1290, 410], [1250, 365], [1230, 380], [1235, 420], [1370, 560], [1395, 620], [1385, 670], [1340, 695], [1290, 690], [1262, 672], [1245, 685], [1218, 555], [1235, 550], [1275, 625], [1320, 655], [1345, 635], [1335, 590], [1200, 445], [1182, 400], [1195, 355], [1240, 340], [1285, 352]],
    [[530, 735], [470, 985], [440, 965], [425, 800], [400, 790], [370, 815], [330, 880], [270, 1010], [210, 1180], [180, 1290], [180, 1340], [205, 1358], [245, 1340], [275, 1270], [330, 1105], [305, 1085], [305, 1060], [470, 1047], [487, 1070], [425, 1105], [330, 1410], [270, 1375], [210, 1405], [150, 1410], [90, 1370], [60, 1300], [65, 1200], [120, 1060], [210, 890], [300, 780], [375, 740], [420, 738], [480, 765]],
    [[555, 735], [690, 732], [695, 755], [645, 800], [540, 1300], [545, 1345], [572, 1370], [565, 1392], [380, 1392], [385, 1370], [445, 1330], [575, 800], [580, 770], [555, 750]],
    [[795, 725], [822, 726], [798, 900], [735, 1120], [728, 1170], [690, 1330], [742, 1365], [738, 1390], [585, 1390], [580, 1370], [640, 1320], [790, 770]],
    [[822, 726], [850, 728], [940, 1310], [990, 1365], [985, 1390], [815, 1390], [810, 1365], [850, 1320], [838, 1170], [832, 1120], [798, 900]],
    [[735, 1120], [832, 1120], [838, 1170], [728, 1170]],
    [[945, 718], [1055, 712], [1200, 1075], [1155, 775], [1092, 735], [1095, 712], [1215, 710], [1215, 745], [1358, 1350], [1350, 1388], [1262, 1388], [1045, 850], [1112, 1320], [1178, 1368], [1172, 1390], [1002, 1390], [998, 1365], [1040, 1330], [985, 770], [945, 740]],
    [[1222, 712], [1455, 700], [1580, 935], [1562, 955], [1410, 745], [1380, 745], [1640, 1320], [1720, 1360], [1715, 1388], [1485, 1388], [1482, 1360], [1530, 1320], [1320, 750], [1290, 755], [1303, 930], [1285, 955], [1222, 740]],
  ],
}
const star = (x: number, y: number, r: number): Pt[] => Array.from({ length: 10 }, (_, k) => { const g = -Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? r * 0.4 : r; return [x + q * Math.cos(g), y + q * Math.sin(g)] })
function signs(P: Parts, fine: boolean) {
  const { red, silver, navy } = P
  // On the hall's south gable, facing the trains' way out: right is east.
  const G = (u: number, v: number, w: number): V3 => H(15.3 + w, u, v), K = fine ? 1.8 / 1450 : 2.1 / 1450, y0 = fine ? 10.6 : 10.35
  const px = (q: Pt[]): Pt[] => q.map(([x, y]) => [(x - 907) * K, y0 + (1478 - y) * K])
  cutout(red, px(LOGO.plate), G, 0.08, fine ? 0 : undefined)
  LOGO.letters.forEach((l, k) => { if (fine || k > 2) cutout(silver, px(l), G, 0.14, fine && k > 9 ? 0.08 : undefined) })
  cutout(silver, px(LOGO.horn), G, 0.17, fine ? 0.08 : undefined); cutout(navy, px(LOGO.band), G, 0.19)
  if (fine) cutout(silver, px(star(885, 282, 52)), G, 0.21)
  // The long horns below it, bound with the Texas flag.
  const mid = 10.22, r = 0.13
  for (const s of [1, -1]) {
    const c: [number, number, number][] = [[0.72, 0.02, 1], [1.4, 0.04, 0.95], [2.1, -0.04, 0.8], [2.7, 0.02, 0.5], [3.2, 0.24, 0.06]]
    for (let k = 0; k + 1 < c.length; k++) { const [a, za, ra] = c[k], [b, zb, rb] = c[k + 1]; const q: Pt[] = [[s * a, mid + za - r * ra], [s * b, mid + zb - r * rb], [s * b, mid + zb + r * rb], [s * a, mid + za + r * ra]]; cutout(silver, q, G, 0.2, fine ? 0.02 : undefined) }
  }
  const R = r * 1.25
  cutout(navy, [[-0.75, mid - R], [-0.25, mid - R], [-0.25, mid + R], [-0.75, mid + R]], G, 0.24, 0.02); cutout(silver, [[-0.25, mid], [0.75, mid], [0.75, mid + R], [-0.25, mid + R]], G, 0.24, 0.02); cutout(red, [[-0.25, mid - R], [0.75, mid - R], [0.75, mid], [-0.25, mid]], G, 0.24, 0.02)
  if (fine) cutout(silver, star(-0.5, 0, 0.13).map(([x, y]): Pt => [x, mid - y]), G, 0.26)
}

/** The timber gallows over the lift's crest, the maintenance deck by the middle brakes, and the floodlights. */
function extras(P: Parts, fine: boolean) {
  const w = P.wood, i = fr(CREST + 1), z = F[i].p[2], q = (o: number, u: number, d = 0) => add(beside(i, o, z + u), mul(ahead[i], d)), T = fine ? 0.34 : 0.5
  for (const s of [1, -1]) beam(w, q(s * 1.75, -1.6), q(s * 1.75, 4.6), level[i], T, T, true)
  for (const u of [3, 3.55]) beam(w, q(2.5, u), q(-2.5, u), [0, 0, 1], T, T * 0.8, true)
  if (fine) for (const s of [1, -1]) rod(w, q(s * 1.75, 2.2), q(s * 0.95, 3), 0.2)
  // The steel pedestals of the low south turn (photo 18).
  for (let s = 1331; s < LENGTH + 1; s += fine ? 3 : 4.4) for (const l of fine ? [0.6, -0.6] : [0]) { const a = on(fr(s % LENGTH), l, -0.45); rod(P.steel, [a[0], a[1], footing(a[0], a[1])], a, fine ? 0.3 : 0.4) }
  // The deck beside the middle brakes.
  const [x0, x1, y0, y1, d] = [-1.2, 3.8, 95.4, 101.4, Z(20.2)], c = (x: number, y: number, h: number): V3 => [x, y, h]
  poly(w, [c(x0, y0, d), c(x1, y0, d), c(x1, y1, d), c(x0, y1, d)], [0, 0, 1]); poly(w, [c(x0, y0, d - 0.3), c(x1, y0, d - 0.3), c(x1, y1, d - 0.3), c(x0, y1, d - 0.3)], [0, 0, -1])
  const ring: P2[] = [[x0, y1], [x0, y0], [x1, y0], [x1, y1]]
  ring.forEach(([x, y], k) => {
    const n = ring[(k + 1) % 4], o: V3 = [n[1] - y, x - n[0], 0]
    poly(w, [c(x, y, d - 0.3), c(...n, d - 0.3), c(...n, d), c(x, y, d)], mul(o, -1))
    rod(w, [x, y, footing(x, y)], [x, y, d + (fine ? 1.1 : 0)], fine ? 0.3 : 0.45)
    if (k < 3 && fine) for (const h of [0.6, 1.1]) rod(w, c(x, y, d + h), c(...n, d + h), 0.12)
  })
  if (fine) for (const h of [Z(8.8), Z(14.3)]) ring.forEach(([x, y], k) => { const n = ring[(k + 1) % 4]; rod(w, c(x, y, h), c(...n, h), 0.27) })
  if (!fine) return
  // The blue shade over the queue, on timber posts (lidar: 2.9 m over the path).
  const A: P2 = [24.3, 10.5], B: P2 = [20.8, -11.5], sh = Z(7.25), e: V3 = unit([B[1] - A[1], A[0] - B[0], 0]), n = 6
  const pt = (t: number, o: number, h: number): V3 => [A[0] + (B[0] - A[0]) * t + e[0] * o, A[1] + (B[1] - A[1]) * t + e[1] * o, h]
  poly(P.blue, [pt(0, 1.4, sh), pt(1, 1.4, sh), pt(1, -1.4, sh), pt(0, -1.4, sh)], [0, 0, 1], true)
  for (let k = 0; k <= n; k++) {
    for (const o of [1.25, -1.25]) { const a = pt(k / n, o, 0); rod(w, [a[0], a[1], footing(a[0], a[1])], pt(k / n, o, sh - 0.05), 0.22) }
    rod(w, pt(k / n, 1.5, sh - 0.12), pt(k / n, -1.5, sh - 0.12), 0.2)
  }
  // Floodlights: a pair before the lift, and a row beside the queue lighting the first drop.
  const lamp = (x: number, y: number, h: number, aim: V3) => {
    const g = footing(x, y), a = unit(aim), o: V3 = [x, y, g + h], u = unit(cross(a, [0, 0, 1])), v = cross(u, a), R = [0, 1, 2, 3, 4, 5].map((k) => add(mul(u, Math.cos((k * Math.PI) / 3)), mul(v, Math.sin((k * Math.PI) / 3))))
    rod(P.dark, [x, y, g], o, 0.12)
    const front = R.map((e) => add(add(o, mul(a, 0.5)), mul(e, 0.36))), back = add(o, mul(a, -0.1))
    poly(P.flood, front, a); front.forEach((e, k) => { const n = front[(k + 1) % 6]; poly(P.silver, [e, n, back], sub(mul(add(e, n), 0.5), add(o, mul(a, 0.3)))) })
  }
  for (const s of [-1, 1]) lamp(-31.2 + s * 1.1, -85.6 - s * 0.4, 2.5, [0.35, 1, 0.5])
  for (let k = 0; k < 5; k++) lamp(18.2 + k * 0.16, -6 + k * 0.85, 2.6, [-1, 0.35, 0.75])
}

// --------------------------------------------------------------- build -----
/** The trestle is lit from the ground after dark, brightest at the lift and the first drop (2021 night photos). */
const lit = ([x, y, z]: V3) => { const d = Math.hypot(x + 6, (y + 8) * 0.55); return Math.max(0.1, 0.62 - Math.max(0, d - 14) * 0.02) * (1 - 0.35 * Math.min(1, z / 48)) }
const MATS = {
  red: { ...finish('ntg-red', 0xb23542), floodlight: (p: V3) => lit(p) * 0.6 }, wood: { ...finish('ntg-timber', 0x9f8f78), floodlight: lit }, steel: finish('ntg-steel', 0x99a1a4), roof: finish('ntg-roof', 0xa9c3d6), dark: finish('ntg-charcoal', 0x54555b),
  yellow: finish('ntg-yellow', 0xdfae4e), blue: finish('ntg-blue', 0x4580b8), navy: finish('ntg-navy', 0x2f4488), silver: finish('ntg-silver', 0xd3d7da), flood: FLOODLIGHT,
}
/** The low model keeps six colours: trims join the nearest of them. */
const FAR: Partial<Record<Key, Key>> = { blue: 'roof', navy: 'dark', silver: 'steel' }
const PITCH = 2.4, CAR = finish('ntg-cadillac', 0xb3262b, 0.45), SEAT = finish('ntg-seat', 0xb8734a)
/** The train: six cars of two rows of two, the first with a Cadillac's bonnet, the last with its boot; x forward, y left, z up from the rails. */
function trainCars(): CarParts[] {
  const make = (nose: boolean, tail: boolean): CarParts => {
    const red = new Part(), seat = new Part(), dark = new Part(), silver = new Part(), steel = new Part(), amber = new Part()
    const disc = (p: Part, x: number, y: number, z: number, r: number) => poly(p, [0, 1, 2, 3, 4, 5].map((k): V3 => [x, y + r * Math.cos((k * Math.PI) / 3), z + r * Math.sin((k * Math.PI) / 3)]), [1, 0, 0])
    slab(dark, [0, 0, 0.32], [1.14, 0, 0], [0, 0.55, 0], [0, 0, 0.08])
    for (const s of [1, -1]) {
      slab(red, [0, s * 0.74, 0.46], [1.17, 0, 0], [0, 0.05, 0], [0, 0, 0.08])
      for (const x of [0.78, -0.78]) slab(dark, [x, s * 0.6, 0.17], [0.18, 0, 0], [0, 0.07, 0], [0, 0, 0.17], 'D')
    }
    for (const x of [0.6, -0.6]) for (const s of [1, -1]) {
      poly(red, [[x - 0.44, s * 0.78, 0.5], [x + 0.2, s * 0.78, 0.5], [x + 0.12, s * 0.78, 1.02], [x - 0.02, s * 0.78, 1.2], [x - 0.48, s * 0.78, 1.24]], [0, s, 0], true)
      slab(seat, [x - 0.36, s * 0.35, 0.98], [0.06, 0, 0], [0, 0.29, 0], [-0.07, 0, 0.42], 'd')
      slab(seat, [x - 0.06, s * 0.35, 0.58], [0.26, 0, 0.03], [0, 0.29, 0], [0, 0, 0.08], 'da')
    }
    if (nose) {
      shell(red, [[1.16, 0.4], [2.14, 0.4], [2.2, 1.02], [1.7, 1.15], [1.16, 1.2]], 0.77)
      poly(steel, [[2.215, 0.78, 0.76], [2.215, -0.78, 0.76], [2.215, -0.78, 0.97], [2.215, 0.78, 0.97]], [1, 0, 0])
      shell(silver, [[2.06, 0.38], [2.26, 0.38], [2.36, 0.6], [2.32, 0.76], [2.06, 0.76]], 0.81)
      for (const s of [1, -1]) {
        for (const y of [0.49, 0.68]) disc(silver, 2.23, s * y, 0.865, 0.088)
        disc(amber, 2.37, s * 0.6, 0.56, 0.075)
        slab(silver, [1.72, s * 0.785, 0.72], [0.36, 0, 0], [0, 0.02, 0], [0, 0, 0.035], 'a')
      }
      tube(silver, [[1.86, -0.52, 1.34], [1.88, -0.34, 1.21], [1.9, 0, 1.17], [1.88, 0.34, 1.21], [1.86, 0.52, 1.34]], [0.01, 0.05, 0.065, 0.05, 0.01], 5)
    }
    if (tail) {
      shell(red, [[-1.16, 0.4], [-1.16, 1.16], [-2.08, 1.02], [-2.2, 0.7], [-2.1, 0.4]], 0.8)
      for (const s of [1, -1]) poly(red, [[-1.3, s * 0.79, 1.1], [-2.3, s * 0.79, 1.2], [-2.2, s * 0.79, 0.7]], [0, s, 0], true)
      shell(silver, [[-2.05, 0.4], [-2.05, 0.66], [-2.3, 0.62], [-2.24, 0.4]], 0.81)
    }
    return [{ part: red, material: CAR }, { part: seat, material: SEAT }, { part: dark, material: MATS.dark }, { part: silver, material: MATS.silver }, { part: steel, material: MATS.steel }, { part: amber, material: MATS.yellow }]
  }
  const first = make(true, false), rest = make(false, false), last = make(false, true)
  return [first, rest, rest, rest, rest, last]
}
/** The brakes half way are drawn slowing the train to a walk, as they do; the rest is its own energy. */
const ride = () => train(F, trainCars(), { start: STATION[0] + 13, lift: LENGTH + LIFT[0], crest: CREST, brake: FINAL_BRAKES[0], creep: 3, chain: 2.6, losses: [0.012, 0.0002], dwell: 12, drives: [{ from: MID_BRAKES[0], to: MID_BRAKES[1], speed: 5 }] }, { pitch: PITCH, base: 1.56, off: 0.05, twist: 1.5 })

async function build(file: string, fine: boolean, tris: number, bytes: number) {
  const keys = Object.keys(MATS) as Key[], P = Object.fromEntries(keys.map((k) => [k, new Part()])) as Parts
  if (!fine) for (const [a, b] of Object.entries(FAR) as [Key, Key][]) P[a] = P[b]
  const count = () => keys.filter((k) => fine || !FAR[k]).reduce((s, k) => s + P[k].triangles, 0), log: string[] = []
  let was = 0
  for (const [name, f] of [['track', track], ['timber', timber], ['sheds', sheds], ['station', station], ['signs', signs], ['extras', extras]] as [string, (P: Parts, fine: boolean) => void][]) { f(P, fine); log.push(`${name} ${count() - was}`); was = count() }
  const used = keys.filter((k) => (fine || !FAR[k]) && P[k].triangles)
  if (used.some((k) => P[k].pos.some((v) => !Number.isFinite(v)))) throw new Error(`${file}: a vertex is not a number`)
  for (const k of used) for (let i = 1; i < P[k].pos.length; i += 3) P[k].pos[i] = Math.max(0, P[k].pos[i])
  const parts = used.map((k) => ({ part: P[k], material: MATS[k] }))
  const run = fine ? ride() : undefined
  if (run) { console.log(run.report); was += run.nodes!.flatMap((q) => q.parts).reduce((s, q) => s + q.part.triangles, 0) }
  const glb = writeGlb('New Texas Giant', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 46, trackLength: Math.round(LENGTH) }, run)
  console.log(`${file}: ${was} triangles, ${glb.length} bytes; ${log.join(', ')}; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
  if (was > tris || glb.length > bytes) throw new Error(`${file}: over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
}
report(F, fr(CREST), fr(MID_BRAKES[0]), [0.012, 0.0002])
report(F, fr(MID_BRAKES[1]), fr(FINAL_BRAKES[0]), [0.006, 0.0002])
await build('dal-new-texas-giant.glb', false, 6500, 250_000)
await build('dal-new-texas-giant.detail.glb', true, 40_000, 1_500_000)
