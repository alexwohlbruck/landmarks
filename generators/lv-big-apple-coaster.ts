/**
 * Big Apple Coaster, New York-New York, Las Vegas: procedural, CC0-1.0.
 *   bun generators/lv-big-apple-coaster.ts
 * Writes models/lv-big-apple-coaster.glb and .detail.glb.
 *
 * TOGO looping coaster, opened 3 January 1997 as the Manhattan Express, later
 * The Roller Coaster, and the Big Apple Coaster today: operating in 2026, red
 * track on cream steel. The track is swept along its measured centreline
 * (ROWS), not built from a list of elements.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about 115.1745 W,
 * 36.1021 N (ORIGIN), scaled as the map scales. Heights in the data are metres
 * over 648 m NAVD88; the streets lie at 0.5 to 1.6 and DATUM is y = 0.
 *
 * Sources
 * - USGS 3DEP lidar NV_ClarkCo_2_B22 (flown 2022, 27 returns per m2) and
 *   USGS_LPC_NV_LasVegas_QL1_2016_LAS_2018 (18 per m2), public domain: path,
 *   rail height, bank, the track's section, frames, beams, decks, covered ramp.
 * - OpenStreetMap (ODbL), relation 19531865: ways and direction. Its order on
 *   the roof is muddled; the order here follows the lidar and the photos.
 * - USGS NAIP orthoimagery, public domain: colours, what stands today.
 * - Published (RCDB 139; Wikipedia "Big Apple Coaster"): 203 ft (62 m) high,
 *   144 ft drop at 55 degrees, 4,777 ft (1,456 m), 67 mph, two inversions.
 *   Measured: 62.0 m over the street, 55 degrees, 1,457 m with the station.
 *
 * Photos (Wikimedia Commons)
 * - "Big Apple Coaster 1" and "2", Jeremy Thompson, 2022, CC BY 2.0.
 * - "The Roller Coaster of New York New York and Excalibur", Supercarwaar,
 *   2015, CC BY-SA 4.0.
 * - "NYNY-TheRollerCoaster", Stefan Scheer, 2010, CC BY-SA 3.0.
 * - "2005-01-01 Manhattan Express Roller Coaster", Paul Arrington, CC BY 2.0:
 *   the track close up.
 * - "Nevada - Las Vegas NEW YORK - NEW YORK =- The Big Apple Coaster - a
 *   thrilling experience...", Reinhard Link, 2019, CC BY-SA 2.0.
 *
 * The hotel (lv-new-york-new-york) is a separate model and is not changed. Its
 * casino roof is drawn at 11 m, 3 m under the real one, so the steel on the
 * roof runs down to that. The ride meets the building twice. After the last
 * brakes it dives into its covered ramp on the roof, drawn here down to the
 * roof, with the track running into the dark mouth. From there to the station
 * it is indoors and not drawn. It comes out again through the north wall, where
 * the hotel model has no opening: the track simply starts inside that wall.
 * Nothing runs below ground (OSM's layer -1 is the indoor stretch).
 *
 * Measured: all of the above that the sources name. Estimated: which A-frames
 * have a lattice below them where trees hide it, braces, footings, the low
 * trestle at the north wall, the covered ramp's lower end, tube sizes.
 * Left out: the thin steel cables, stairs under the loop, and track
 * lights: no openly licensed photo shows the ride lit. The lamp posts on the
 * brake platform are photographed.
 *
 * The close-up model moves (STYLE.md, "Animation"): one train runs the measured
 * track in a loop of about 184 s, empty, at the speed its energy gives. The station
 * is inside the hotel and not drawn, and nor is the track to it. So that the train never crosses
 * that gap in view, it goes down inside the covered ramp, runs under the
 * casino's roof along HIDDEN, a path of this model's own, waits there while it
 * "loads", and comes out through the north wall. Frame 0 is the ride at rest: the train
 * stands hidden in the hotel and the track is empty. Without
 * the hotel's model beside it the hidden stretch can be seen.
 *
 * The train is today's, by Premier Rides (2021): three open cars of three rows of two (Wikipedia),
 * black, with chequered seat backs, a yellow taxi's bonnet on the first car and
 * a yellow tail on each. From "Big Apple Coaster 2" (2022) and "NYNY", Funnin,
 * August 2023, public domain mark, flickr.com/photos/funnin/51760239971. Both are small or
 * blurred: the bonnet's form, the seats' and the cars' lengths are estimated. The yellow
 * cabs of the older photos are the trains it replaced. Estimated too: chain, brakes and wait.
 */
import { clearOf, catwalk, poly, slab, tube, add, mul, unit, dot, type P2 } from './heidepark-krake'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { shell } from './carowinds-vortex'
import { finish, type Swatch } from './palette'

const MY = 111319.49, ORIGIN: P2 = [-115.1745, 36.1021], MX = MY * Math.cos((ORIGIN[1] * Math.PI) / 180)
const ANCHOR: P2 = [(-115.174878 - ORIGIN[0]) * MX, (36.1022266 - ORIGIN[1]) * MY]
/** y = 0, just under the lowest street a leg stands on. */
const DATUM = 0.2
/** Under the hotel model's casino roof (11 m over its own base) by enough for the two models to settle differently on the terrain. */
const ROOF = 10.4
/** The steel grid on the casino roof that carries the roof section. */
const GRID = 17.3
const M = (x: number, y: number, z: number): V3 => [x - ANCHOR[0], y - ANCHOR[1], z - DATUM]

// Rail tops every 3 m, from inside the north wall to inside the covered ramp: x, y, z, then the riders' up x 100.
// prettier-ignore
const ROWS = [
  19.25,115.03,8.40,0,0,100, 18.19,117.79,8.40,0,0,100, 16.15,119.87,8.40,0,0,100, 13.41,120.98,8.40,0,0,100, 10.42,121.32,8.40,0,0,100,
  7.40,121.32,8.40,0,0,100, 4.40,121.25,8.40,0,0,100, 1.40,121.20,8.40,0,0,100, -1.59,121.15,8.40,0,0,100, -4.59,121.09,8.40,0,0,100,
  -7.59,121.04,8.40,0,0,100, -10.59,121.04,8.40,0,0,100, -13.59,121.10,8.40,0,0,100, -16.59,121.14,8.40,0,0,100, -19.58,120.91,8.39,0,0,100,
  -22.48,120.19,8.44,2,1,100, -25.17,118.89,8.50,0,0,100, -27.52,117.03,8.46,-1,-1,100, -29.61,114.84,8.45,0,0,100, -31.72,112.72,8.38,-3,-3,100,
  -33.91,110.72,8.31,0,0,100, -36.07,108.71,8.37,2,2,100, -38.20,106.60,8.45,4,4,100, -40.25,104.46,8.90,19,20,96, -42.12,102.48,10.14,36,37,86,
  -43.88,100.71,11.83,40,41,82, -45.63,98.99,13.53,39,40,83, -47.38,97.22,15.20,39,39,83, -49.14,95.42,16.88,39,40,83, -50.89,93.66,18.55,39,40,83,
  -52.62,91.90,20.22,39,40,83, -54.38,90.13,21.89,39,40,83, -56.13,88.35,23.57,39,40,83, -57.88,86.58,25.25,39,40,83, -59.63,84.81,26.92,39,40,83,
  -61.32,83.10,28.54,39,40,83, -62.99,81.41,30.14,39,40,83, -64.71,79.66,31.79,39,40,83, -66.41,77.95,33.41,39,40,83, -68.03,76.31,34.97,39,40,83,
  -69.69,74.63,36.55,39,40,83, -71.39,72.91,38.18,39,40,83, -73.09,71.19,39.81,39,40,83, -74.82,69.44,41.47,39,40,83, -76.56,67.68,43.13,39,40,83,
  -78.28,65.94,44.78,39,40,83, -79.98,64.21,46.41,39,40,83, -81.74,62.44,48.09,39,40,83, -83.62,60.52,49.89,39,40,83, -85.54,58.65,51.72,40,40,83,
  -87.38,56.92,53.44,39,40,83, -89.15,55.17,55.06,38,38,84, -90.93,53.40,56.70,40,39,83, -92.70,51.70,58.42,42,41,81, -94.44,49.98,60.14,38,39,83,
  -96.21,48.08,61.65,30,32,90, -98.22,46.13,62.73,19,19,96, -100.18,44.07,63.26,7,9,99, -101.52,41.65,63.46,1,2,100, -103.04,39.46,63.36,-8,-6,100,
  -105.39,37.86,62.99,-12,-6,99, -107.74,36.05,62.68,-9,-1,100, -109.87,33.94,62.48,-12,-1,99, -112.00,31.86,62.05,-18,-10,98, -114.04,29.77,61.29,-25,-18,95,
  -116.02,27.75,60.24,-31,-25,92, -117.96,25.86,58.88,-37,-34,86, -119.73,24.08,57.21,-42,-43,80, -121.36,22.42,55.29,-47,-48,74, -122.89,20.91,53.19,-51,-52,69,
  -124.32,19.49,50.94,-53,-54,65, -125.69,18.13,48.65,-53,-55,64, -127.06,16.76,46.37,-50,-58,65, -128.42,15.37,44.09,-45,-61,65, -129.80,13.93,41.86,-40,-62,68,
  -131.24,12.39,39.77,-33,-60,73, -132.75,10.71,37.83,-24,-60,76, -134.27,8.89,36.01,-13,-62,78, -135.78,6.94,34.34,-2,-61,79, -137.31,4.88,32.83,11,-61,79,
  -138.66,2.64,31.45,24,-56,79, -139.82,0.19,30.22,32,-50,80, -140.85,-2.39,29.16,37,-44,82, -141.71,-5.10,28.25,40,-36,84, -142.35,-7.92,27.50,38,-27,88,
  -142.77,-10.82,26.93,33,-19,93, -143.03,-13.76,26.53,24,-12,96, -143.20,-16.73,26.31,16,-5,99, -143.26,-19.71,26.28,9,2,100, -143.27,-22.69,26.43,3,8,100,
  -143.25,-25.66,26.75,-1,14,99, -143.24,-28.61,27.24,-2,19,98, -143.25,-31.51,27.91,0,26,97, -143.23,-34.37,28.77,0,32,95, -143.21,-37.18,29.80,0,37,93,
  -143.22,-39.92,30.97,0,42,91, -143.23,-42.59,32.31,0,48,88, -143.24,-45.19,33.78,-1,50,87, -143.26,-47.79,35.29,-1,50,87, -143.26,-50.38,36.79,-1,50,86,
  -143.25,-52.97,38.29,-1,50,87, -143.23,-55.57,39.79,-1,50,87, -143.22,-58.18,41.27,-4,49,87, -143.22,-60.78,42.75,-6,50,87, -143.23,-63.36,44.25,-6,51,86,
  -143.21,-65.96,45.76,-4,49,87, -143.17,-68.60,47.20,4,46,89, -143.07,-71.28,48.55,12,44,89, -142.84,-74.00,49.82,21,42,89, -142.42,-76.76,50.95,29,38,88,
  -141.75,-79.56,51.89,35,36,86, -140.75,-82.32,52.60,39,36,85, -139.35,-84.95,53.08,40,37,84, -137.50,-87.35,53.28,40,39,83, -135.22,-89.34,53.24,35,43,83,
  -132.60,-90.85,53.07,27,43,86, -129.78,-91.93,52.78,24,37,90, -126.89,-92.65,52.26,26,28,92, -124.00,-93.07,51.48,31,20,93, -121.17,-93.29,50.48,37,11,92,
  -118.42,-93.40,49.26,44,4,90, -115.76,-93.44,47.84,50,-1,86, -113.21,-93.44,46.23,57,-2,82, -110.79,-93.47,44.45,62,-1,79, -108.47,-93.49,42.53,65,1,76,
  -106.24,-93.48,40.51,69,2,72, -104.11,-93.50,38.39,72,0,69, -102.09,-93.55,36.16,76,-3,65, -100.20,-93.57,33.84,79,0,62, -98.37,-93.51,31.45,80,2,60,
  -96.61,-93.42,29.02,82,-3,58, -94.89,-93.35,26.57,81,-10,57, -93.10,-93.38,24.19,77,-11,63, -91.12,-93.51,21.98,72,-2,70, -88.98,-93.57,19.91,67,8,74,
  -86.71,-93.54,17.99,61,12,78, -84.30,-93.49,16.25,55,9,83, -81.76,-93.46,14.71,49,4,87, -79.10,-93.45,13.36,42,0,91, -76.35,-93.44,12.23,34,-2,94,
  -73.52,-93.41,11.29,29,-1,96, -70.64,-93.39,10.53,22,1,97, -67.71,-93.36,9.96,15,2,99, -64.74,-93.33,9.59,9,3,100, -61.77,-93.34,9.40,3,3,100,
  -58.78,-93.38,9.38,-2,2,100, -55.80,-93.41,9.55,-9,2,100, -52.84,-93.41,9.91,-15,5,99, -49.90,-93.37,10.45,-21,7,98, -47.00,-93.32,11.15,-27,7,96,
  -44.15,-93.33,12.04,-33,4,94, -41.37,-93.35,13.09,-38,0,92, -38.64,-93.33,14.31,-43,-2,90, -35.98,-93.29,15.66,-48,-1,88, -33.38,-93.30,17.13,-50,1,87,
  -30.78,-93.36,18.63,-50,1,87, -28.19,-93.38,20.13,-50,2,87, -25.59,-93.36,21.63,-50,3,87, -22.99,-93.33,23.11,-50,1,87, -20.40,-93.30,24.61,-50,-3,86,
  -17.81,-93.28,26.12,-50,-5,86, -15.21,-93.29,27.61,-49,-2,87, -12.60,-93.27,29.08,-50,0,87, -10.01,-93.23,30.59,-51,1,86, -7.43,-93.20,32.12,-51,3,86,
  -4.85,-93.23,33.64,-50,5,86, -2.27,-93.28,35.15,-50,4,87, 0.33,-93.28,36.63,-50,1,87, 2.93,-93.26,38.13,-50,0,86, 5.53,-93.27,39.64,-49,-2,87,
  8.17,-93.28,41.06,-45,-1,89, 10.88,-93.25,42.35,-40,6,91, 13.66,-93.14,43.50,-36,17,92, 16.49,-92.89,44.50,-33,24,91, 19.34,-92.42,45.35,-30,23,92,
  22.18,-91.68,46.04,-26,17,95, 24.97,-90.72,46.60,-21,9,97, 27.73,-89.58,47.03,-15,5,99, 30.45,-88.32,47.29,-9,5,99, 33.18,-87.05,47.40,-5,9,100,
  35.90,-85.79,47.37,-5,16,99, 38.61,-84.48,47.26,-10,29,95, 41.22,-82.97,47.11,-20,43,88, 43.64,-81.20,46.76,-28,56,78, 45.82,-79.23,46.04,-33,64,69,
  47.76,-77.17,44.97,-36,68,63, 49.39,-75.04,43.60,-40,70,60, 50.72,-72.89,41.96,-43,70,57, 51.82,-70.76,40.14,-45,70,55, 52.75,-68.68,38.17,-44,72,54,
  53.49,-66.67,36.07,-37,73,58, 54.04,-64.60,33.99,-29,68,67, 54.48,-62.33,32.14,-22,59,78, 54.79,-59.84,30.62,-16,47,87, 54.96,-57.14,29.40,-10,36,93,
  55.09,-54.32,28.50,-5,25,97, 55.23,-51.41,27.87,-3,21,98, 55.38,-48.48,27.24,-1,18,98, 55.55,-45.56,26.96,0,-1,100, 55.73,-42.67,27.20,1,-12,99,
  55.87,-39.78,27.59,0,-15,99, 56.02,-36.88,28.17,-2,-25,97, 56.21,-34.06,29.11,-4,-39,92, 56.38,-31.45,30.47,-7,-53,84, 56.53,-29.12,32.27,-8,-67,74,
  56.65,-27.15,34.47,-3,-81,59, 56.75,-25.70,37.05,0,-93,37, 56.87,-25.10,39.87,0,-100,1, 57.05,-25.69,42.65,0,-91,-42, 57.26,-27.44,44.92,0,-64,-77,
  57.43,-29.99,46.25,0,-27,-96, 57.58,-32.88,46.45,0,13,-99, 57.70,-35.62,45.53,0,51,-86, 57.80,-37.74,43.58,0,82,-57, 57.85,-38.82,40.93,0,99,-17,
  57.89,-38.67,38.08,0,97,26, 58.04,-37.46,35.43,0,85,53, 58.23,-35.66,33.06,0,75,67, 58.36,-33.50,31.04,0,61,79, 58.49,-31.00,29.51,0,43,90,
  58.68,-28.24,28.46,1,28,96, 58.83,-25.35,27.79,0,17,99, 58.96,-22.40,27.43,-3,8,100, 59.11,-19.42,27.31,-4,1,100, 59.26,-16.43,27.32,-3,-1,100,
  59.39,-13.44,27.33,0,0,100, 59.52,-10.45,27.33,1,0,100, 59.65,-7.47,27.37,3,-3,100, 59.80,-4.48,27.51,2,-8,100, 59.99,-1.53,27.83,-3,-14,99,
  60.18,1.41,28.35,-6,-20,98, 60.31,4.32,29.00,-8,-23,97, 60.45,7.21,29.72,-8,-24,97, 60.63,10.11,30.46,-9,-24,97, 60.81,13.02,31.18,-8,-23,97,
  60.91,15.93,31.91,0,-25,97, 60.88,18.82,32.68,21,-25,95, 60.75,21.68,33.50,50,-23,83, 60.54,24.47,34.48,77,-17,61, 60.31,27.21,35.64,94,-10,33,
  60.31,29.82,37.02,100,-8,1, 60.65,32.36,38.38,95,-3,-32, 61.19,35.07,39.31,77,3,-64, 61.71,37.90,40.13,51,18,-84, 62.05,40.73,41.02,22,23,-95,
  62.23,43.60,41.41,3,-3,-100, 62.38,46.40,40.76,0,-42,-91, 62.50,48.74,39.07,0,-73,-68, 62.53,50.28,36.62,0,-93,-37, 62.50,50.84,33.77,0,-100,-1,
  62.49,50.32,30.95,0,-94,35, 62.51,48.89,28.40,0,-80,60, 62.42,46.87,26.25,1,-65,76, 62.23,44.48,24.56,2,-50,87, 62.10,41.83,23.36,2,-33,94,
  61.98,39.00,22.58,-1,-21,98, 61.82,36.07,22.12,-4,-11,99, 61.70,33.10,21.91,-5,-4,100, 61.58,30.13,21.85,-3,0,100, 61.41,27.15,21.87,-5,1,100,
  61.26,24.16,21.89,-13,1,99, 61.13,21.17,21.88,-22,1,98, 60.92,18.18,21.87,-26,2,96, 60.55,15.22,21.86,-25,3,97, 60.09,12.27,21.90,-20,7,98,
  59.54,9.35,22.09,-13,13,98, 58.94,6.48,22.53,-5,21,98, 58.38,3.66,23.27,2,30,95, 57.88,0.91,24.27,6,37,93, 57.37,-1.72,25.53,9,46,88,
  56.87,-4.22,27.04,10,54,84, 56.41,-6.62,28.77,11,59,80, 56.02,-8.98,30.57,10,60,80, 55.61,-11.32,32.39,8,60,79, 55.16,-13.67,34.21,6,60,80,
  54.68,-16.11,35.92,3,52,85, 54.11,-18.71,37.30,-1,41,91, 53.49,-21.46,38.35,-2,31,95, 52.92,-24.30,39.11,0,20,98, 52.37,-27.22,39.51,1,8,100,
  51.79,-30.17,39.60,0,-1,100, 51.28,-33.12,39.47,-1,-7,100, 50.95,-36.09,39.24,-1,-8,100, 50.71,-39.07,39.02,-1,-6,100, 50.35,-42.05,38.88,0,-3,100,
  49.83,-45.00,38.78,-1,-4,100, 49.16,-47.93,38.64,-1,-6,100, 48.34,-50.81,38.45,0,-6,100, 47.54,-53.69,38.27,3,-7,100, 46.95,-56.62,38.03,8,-11,99,
  46.60,-59.59,37.70,17,-12,98, 46.62,-62.57,37.37,31,-8,95, 47.14,-65.51,37.03,46,2,89, 48.25,-68.27,36.66,53,17,83, 50.02,-70.64,36.28,49,35,80,
  52.39,-72.42,36.03,33,53,78, 55.20,-73.46,36.04,11,68,73, 58.16,-73.64,36.23,-12,78,62, 61.04,-72.91,36.42,-37,82,43, 63.64,-71.41,36.60,-60,78,19,
  65.76,-69.31,36.73,-80,60,-2, 67.21,-66.70,36.66,-93,37,-1, 68.01,-63.84,36.16,-92,25,30, 68.31,-60.99,35.25,-68,28,68, 68.20,-58.21,34.06,-38,37,85,
  67.86,-55.58,32.62,-21,49,85, 67.46,-53.10,30.95,-16,56,81, 67.10,-50.74,29.12,-16,61,78, 66.77,-48.43,27.25,-15,58,80, 66.43,-45.97,25.64,-11,46,88,
  66.03,-43.28,24.49,-8,29,95, 65.60,-40.43,23.84,-6,13,99, 65.13,-37.51,23.67,-3,-4,100, 64.67,-34.61,24.03,0,-21,98, 64.27,-31.82,24.91,5,-37,93,
  63.88,-29.18,26.22,9,-47,88, 63.49,-26.61,27.71,10,-49,87, 63.09,-24.00,29.15,8,-45,89, 62.65,-21.32,30.45,6,-40,91, 62.22,-18.57,31.59,6,-34,94,
  61.80,-15.73,32.53,5,-27,96, 61.37,-12.84,33.25,2,-21,98, 60.93,-9.91,33.79,2,-15,99, 60.45,-6.96,34.14,2,-8,100, 59.95,-3.99,34.27,1,0,100,
  59.51,-1.01,34.19,0,6,100, 59.08,1.95,33.91,-1,13,99, 58.61,4.89,33.41,-4,19,98, 58.16,7.79,32.73,-9,25,97, 57.75,10.64,31.85,-14,31,94,
  57.33,13.42,30.77,-16,37,91, 56.93,16.12,29.51,-17,42,89, 56.54,18.74,28.08,-15,48,86, 56.13,21.28,26.52,-12,51,85, 55.73,23.80,24.94,-10,51,86,
  55.33,26.37,23.48,-8,45,89, 54.93,29.07,22.33,-4,31,95, 54.51,31.92,21.67,-1,13,99, 54.09,34.85,21.53,1,-4,100, 53.61,37.75,21.89,4,-20,98,
  53.03,40.52,22.69,8,-33,94, 52.58,43.14,23.83,10,-42,90, 52.31,45.74,25.15,18,-43,89, 51.97,48.43,26.44,28,-37,89, 51.76,51.19,27.62,39,-33,86,
  51.87,54.02,28.65,50,-32,80, 52.38,56.83,29.51,59,-36,72, 53.46,59.48,30.17,57,-48,67, 55.20,61.78,30.67,48,-60,64, 57.52,63.54,30.98,33,-70,64,
  60.28,64.54,31.13,13,-76,64, 63.25,64.66,31.11,-6,-76,64, 66.09,63.87,30.91,-27,-72,64, 68.53,62.25,30.54,-44,-64,63, 70.46,60.06,30.01,-54,-54,64,
  71.80,57.51,29.27,-56,-43,71, 72.57,54.76,28.35,-48,-38,79, 72.93,51.98,27.27,-36,-38,85, 73.01,49.23,26.05,-22,-41,89, 73.03,46.51,24.79,-13,-42,90,
  73.08,43.78,23.53,-10,-42,90, 73.09,41.07,22.26,-8,-43,90, 73.05,38.36,20.98,-5,-41,91, 73.07,35.59,19.90,-4,-30,95, 73.08,32.71,19.25,-4,-13,99,
  73.06,29.76,19.14,-2,5,100, 73.05,26.83,19.56,0,23,97, 73.07,24.01,20.47,0,37,93, 73.07,21.28,21.68,0,43,90, 73.03,18.57,22.96,0,42,91,
  72.99,15.78,24.12,1,35,94, 73.01,12.89,25.00,1,23,97, 73.04,9.91,25.48,2,9,100, 73.05,6.89,25.56,2,-4,100, 73.05,3.88,25.24,1,-17,98,
  73.05,0.95,24.52,-1,-30,96, 73.08,-1.88,23.48,-3,-39,92, 73.10,-4.62,22.23,-3,-44,90, 73.10,-7.31,20.93,-1,-41,91, 73.10,-10.07,19.85,-1,-30,95,
  73.12,-12.95,19.19,-1,-14,99, 73.13,-15.90,19.04,0,3,100, 73.11,-18.82,19.40,1,22,98, 73.10,-21.65,20.28,0,36,93, 73.11,-24.38,21.48,-2,42,91,
  73.12,-27.10,22.76,-3,42,91, 73.10,-29.86,23.95,-3,37,93, 73.10,-32.71,24.94,-3,29,96, 73.12,-35.62,25.69,-3,21,98, 73.12,-38.59,26.22,-2,13,99,
  73.11,-41.60,26.48,-1,4,100, 73.12,-44.61,26.46,-1,-4,100, 73.15,-47.61,26.29,-6,-7,100, 73.12,-50.60,26.06,-18,-7,98, 72.99,-53.58,25.83,-34,-4,94,
  72.61,-56.54,25.64,-51,4,86, 71.78,-59.39,25.43,-63,19,76, 70.36,-61.95,25.19,-63,40,66, 68.29,-64.00,24.97,-52,63,58, 65.71,-65.39,24.74,-34,78,52,
  62.89,-66.03,24.52,-10,87,48, 60.02,-65.81,24.34,18,88,45, 57.30,-64.77,24.13,40,82,41, 54.95,-63.07,23.83,63,69,35, 53.32,-60.77,23.60,85,41,33,
  52.50,-57.98,23.52,92,16,36, 52.41,-55.05,23.37,92,-7,38, 53.15,-52.26,23.13,86,-34,38, 54.68,-49.77,22.90,74,-57,36, 56.82,-47.82,22.71,54,-78,31,
  59.44,-46.62,22.52,28,-92,29, 62.33,-46.24,22.31,2,-95,31, 65.22,-46.65,22.11,-23,-90,38, 67.83,-47.88,21.89,-48,-76,44, 69.94,-49.87,21.68,-67,-57,47,
  71.39,-52.38,21.49,-80,-36,48, 72.09,-55.18,21.30,-87,-11,47, 71.94,-58.08,21.11,-88,14,45, 70.98,-60.82,20.88,-82,39,42, 69.25,-63.14,20.66,-67,64,39,
  66.91,-64.85,20.42,-47,80,37, 64.20,-65.80,19.97,-24,90,36, 61.33,-65.98,19.70,7,94,34, 58.48,-65.37,19.78,32,88,35, 55.94,-63.97,19.57,53,76,39,
  53.95,-61.87,19.26,69,52,49, 52.54,-59.27,19.22,70,30,65, 51.60,-56.42,19.14,57,19,80, 51.07,-53.48,18.91,41,12,90, 50.76,-50.51,18.76,26,5,97,
  50.53,-47.53,18.72,13,1,99, 50.36,-44.54,18.71,7,1,100, 50.28,-41.55,18.67,5,1,100, 50.28,-38.57,18.72,4,-5,100, 50.29,-35.62,19.04,3,-16,99,
  50.27,-32.69,19.61,1,-21,98, 50.26,-29.74,20.19,-2,-17,99, 50.24,-26.75,20.56,-2,-7,100, 50.22,-23.73,20.59,-1,4,100, 50.22,-20.73,20.30,-1,14,99,
  50.22,-17.76,19.79,-4,18,98, 50.24,-14.81,19.30,-6,12,99, 50.24,-11.86,19.16,-6,-5,100, 50.22,-8.95,19.59,-4,-24,97, 50.20,-6.11,20.50,-2,-33,94,
  50.21,-3.26,21.46,-1,-28,96, 50.18,-0.31,22.12,0,-15,99, 50.18,2.69,22.37,0,-2,100, 50.48,5.66,22.31,1,5,100, 50.86,8.61,22.10,1,8,100,
  50.93,11.59,21.84,0,9,100, 50.72,14.56,21.56,-1,10,100, 50.53,17.54,21.26,0,9,100, 50.52,20.52,21.01,0,8,100, 50.58,23.51,20.78,0,8,100,
  50.55,26.50,20.49,0,10,99, 50.49,29.47,20.19,0,9,100, 50.56,32.46,19.95,0,7,100, 50.64,35.45,19.72,0,9,100, 50.45,38.42,19.43,-1,9,100,
  49.74,41.30,19.21,-1,5,100, 48.50,44.02,19.09,-2,4,100, 46.93,46.55,18.85,-7,10,99,
]
const at = (i: number) => ROWS.slice(i * 6, i * 6 + 6)
const N = ROWS.length / 6, SUB = 3
/** Frames about every metre. */
const F: TrackFrame[] = (() => {
  const q: number[][] = []
  for (let i = 0; i + 1 < N; i++) for (let k = 0; k < SUB; k++) {
    const [a, b, c, d] = [at(Math.max(0, i - 1)), at(i), at(i + 1), at(Math.min(N - 1, i + 2))], u = k / SUB
    q.push(b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u ** 3)))
  }
  let s = 0
  return q.map((v, i) => {
    const p = M(v[0], v[1], v[2]), g = q[Math.max(0, i - 1)], h = q[Math.min(q.length - 1, i + 1)], t = unit([h[0] - g[0], h[1] - g[1], h[2] - g[2]]), w: V3 = [v[3], v[4], v[5]], up = unit(sub(w, mul(t, dot(w, t))))
    if (i) s += Math.hypot(v[0] - q[i - 1][0], v[1] - q[i - 1][1], v[2] - q[i - 1][2])
    return { p, t, up, left: cross(up, t), s }
  })
})()
const off = (f: TrackFrame, l: number, u: number): V3 => add(f.p, add(mul(f.left, l), mul(f.up, u)))
const xyz = (f: TrackFrame): V3 => [f.p[0] + ANCHOR[0], f.p[1] + ANCHOR[1], f.p[2] + DATUM]
/** The frame nearest a place in the park frame, `z` telling crossing tracks apart. */
const near = (x: number, y: number, z?: number) => F.reduce((b, f) => { const q = xyz(f), d = Math.hypot(q[0] - x, q[1] - y, z === undefined ? 0 : q[2] - z); return d < b.d ? { d, f } : b }, { d: 1e9, f: F[0] }).f
const span = (a: V3, b: V3) => { const i = F.indexOf(near(...a)), j = F.indexOf(near(...b)); return F.slice(Math.min(i, j), Math.max(i, j) + 1) }

// The TOGO track, from the lidar's stacked sections and the 2005 photo: two rails 1.24 m apart on
// brackets that stand up from one round spine.
const HALF = 0.62, SPINE = -0.72
function thin(step: number, deg: number) {
  const keep = [F[0]], c = Math.cos((deg * Math.PI) / 180), e = Math.cos((1.3 * deg * Math.PI) / 180)
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > step || dot(f.t, l.t) < c || dot(f.up, l.up) < e) keep.push(f) }
  return [...keep, F[F.length - 1]]
}
/** One round tube swept along the frames, `l` left of and `u` over the rail tops' middle. */
function pipe(p: Part, K: TrackFrame[], l: number, u: number, r: number, sides: number) {
  const g = Array.from({ length: sides }, (_, k) => ((k + 0.5) / sides) * 2 * Math.PI), n = (f: TrackFrame, a: number) => add(mul(f.left, Math.cos(a)), mul(f.up, Math.sin(a)))
  for (let i = 0; i + 1 < K.length; i++) g.forEach((a, k) => {
    const b = g[(k + 1) % sides], f = K[i], h = K[i + 1], P = (q: TrackFrame, x: number) => add(off(q, l, u), mul(n(q, x), r))
    p.tri(P(f, a), P(f, b), P(h, b), undefined, undefined, undefined, [n(f, a), n(f, b), n(h, b)])
    p.tri(P(f, a), P(h, b), P(h, a), undefined, undefined, undefined, [n(f, a), n(h, b), n(h, a)])
  })
}
function fineTrack(p: Part) {
  const K = thin(7, 7)
  for (const s of [1, -1]) pipe(p, K, s * HALF, -0.09, 0.1, 4)
  pipe(p, K, 0, SPINE, 0.29, 5)
  // The brackets: a flat arm out from the spine and up to each rail.
  let run = 0
  F.forEach((f, i) => {
    if (i) run += Math.hypot(...sub(f.p, F[i - 1].p))
    if (run < 2.3) return
    run = 0
    for (const s of [1, -1]) {
      const A = [[0.2, -0.5], [HALF - 0.1, -0.42], [HALF - 0.04, -0.15], [HALF + 0.08, -0.15], [HALF + 0.1, -0.58], [0.2, -0.74]].map(([l, u]) => off(f, s * l, u))
      for (const e of [1, -1]) { const h = mul(f.t, 0.08 * e); poly(p, [A[0], A[1], A[4], A[5]].map((q) => add(q, h)), mul(f.t, e)); poly(p, [A[1], A[2], A[3], A[4]].map((q) => add(q, h)), mul(f.t, e)) }
    }
  })
}
/** The low model's track: a band as wide as the rails, bolder than life, on a keel. */
function broadTrack(p: Part) {
  const K = thin(26, 15), S: P2[] = [[1.1, 0], [-1.1, 0], [-0.45, -1.15], [0.45, -1.15]], U: P2[] = [[0, 1], [-0.9, -0.45], [0, -1], [0.9, -0.45]]
  for (let i = 0; i + 1 < K.length; i++) for (let k = 0; k < 4; k++) {
    const j = (k + 1) % 4, f = K[i], h = K[i + 1], n = (q: TrackFrame) => add(mul(q.left, U[k][0]), mul(q.up, U[k][1])), a = off(f, ...S[k]), b = off(f, ...S[j]), c = off(h, ...S[j]), d = off(h, ...S[k])
    p.tri(a, b, c, undefined, undefined, undefined, [n(f), n(f), n(h)]); p.tri(a, c, d, undefined, undefined, undefined, [n(f), n(h), n(h)])
  }
}

// ------------------------------------------------------------ the steel ----
let fine = true
let steel = new Part()
const free = clearOf(F, { hw: 0.85, hi: 1.9, w: 1.5, depth: 1.05 })
const bad = new Set<string>()
/** A round member between two places (park x, y, height); in the way of a train it is reported. */
function rod(a: V3, b: V3, r: number, cap: boolean | 'both' = false) {
  const A = M(...a), B = M(...b), own = (q: V3) => F.reduce((m, f, i) => { const d = Math.hypot(...sub(f.p, q)); return d < m[0] ? [d, i] : m }, [1e9, 0])
  if (fine) { const p = own(A), q = own(B); if (!free([A, B], r, p[0] < q[0] ? p[1] : q[1], 6)) bad.add(`${a.map((v) => v.toFixed(1))} - ${b.map((v) => v.toFixed(1))}`) }
  tube(steel, [A, B], fine ? [r, r] : [r * 1.35, r * 1.35], fine ? 5 : 3, fine && cap)
}
/** A rolled steel beam, square in section. */
function beam(a: V3, b: V3, h = 0.4, w = 0.34) {
  const A = M(...a), B = M(...b), d = sub(B, A), t = unit(d), l = unit(cross([0, 0, 1], t)), u = cross(t, l)
  if (!fine) { tube(steel, [A, B], [h * 0.75, h * 0.75], 3); return }
  slab(steel, add(A, mul(d, 0.5)), mul(d, 0.5), mul(l, w / 2), mul(u, h / 2))
}
const LEG = 0.27, RUNG = 0.17, X = 0.12
/** The street under a place: the ground rises from Tropicana Avenue to the north-west. */
const street = (x: number, y: number) => (x < -90 && y > -80 ? 1.5 : Math.max(0.7, 0.75 - x * 0.0045))

/**
 * An A-frame across the track at (x, y): two legs from the spine to `half`
 * either side of `c` (metres to the riders' left) at height `base`, tied by
 * `rungs`; under `base`, where `ground` is set, the legs go on straight down
 * with `lattice` rungs and crosses between them.
 */
interface Tower { x: number; y: number; z?: number; base: number; half: number; c?: number; rungs?: number[]; lattice?: number[]; ground?: boolean }
function tower(o: Tower) {
  const f = near(o.x, o.y, o.z), p = xyz(f), l = unit([f.left[0], f.left[1], 0]), c = o.c ?? 0, top = add(p, mul(f.up, SPINE - 0.24))
  if (!fine && o.half < 1) return rod(top, [p[0], p[1], o.base], LEG)
  const W = (s: number, z: number): V3 => {
    const k = Math.min(1, Math.max(0, (top[2] - z) / (top[2] - o.base))), w = c * k + s * (0.28 + (o.half - 0.28) * k)
    return [top[0] + (p[0] - top[0]) * k + l[0] * w, top[1] + (p[1] - top[1]) * k + l[1] * w, z]
  }
  const foot = o.ground ? street(p[0], p[1]) - 0.5 : o.base
  for (const s of [1, -1]) { rod(W(s, top[2]), W(s, o.base), LEG); if (o.ground) rod(W(s, o.base), W(s, foot), LEG) }
  const R = [...(o.rungs ?? []), ...(o.base > 3 ? [o.base] : [])]
  for (const z of fine ? R : R.slice(-1)) rod(W(1, z), W(-1, z), z === o.base ? 0.22 : RUNG)
  if (!o.ground) return
  const L = [o.base, ...(o.lattice ?? []), foot + 0.8]
  for (let i = 0; i + 1 < L.length; i++) {
    if (fine && i) rod(W(1, L[i]), W(-1, L[i]), RUNG)
    if (fine) for (const s of [1, -1]) rod(W(s, L[i]), W(-s, L[i + 1]), X)
  }
}
/** Four legs under the track, spread `along` it as well as across: the first drop's middle and the valley by the car park. */
function pyramid(x: number, y: number, z: number, along: number, half: number, base: number, rungs: number[]) {
  const f = near(x, y, z), p = xyz(f), t = unit([f.t[0], f.t[1], 0]), l = unit([f.left[0], f.left[1], 0]), top = add(p, mul(f.up, SPINE - 0.24))
  const W = (a: number, s: number, h: number): V3 => { const k = (top[2] - h) / (top[2] - base); return [top[0] + (t[0] * a * along + l[0] * s * half) * k, top[1] + (t[1] * a * along + l[1] * s * half) * k, h] }
  for (const s of [1, -1]) { for (const a of [1, -1]) rod(top, W(a, s, base), LEG * 0.9); for (const h of fine ? rungs : []) rod(W(1, s, h), W(-1, s, h), RUNG) }
}
/** A level member on both sides of the track between two towers, `half` out. */
function rails(a: P2, b: P2, z: number, half: number, r = 0.2, ca = 0, cb = 0) {
  if (!fine && r < 0.2) return
  const e = ([x, y]: P2, s: number, c: number): V3 => { const f = near(x, y), q = xyz(f), l = unit([f.left[0], f.left[1], 0]); return [q[0] + l[0] * (c + s * half), q[1] + l[1] * (c + s * half), z] }
  for (const s of [1, -1]) rod(e(a, s, ca), e(b, s, cb), r)
}
const TOWERS: Tower[] = [
  // The lift, on a girder 11 m up, then on towers of its own.
  { x: -52, y: 92.5, base: 11.1, half: 2.6 }, { x: -58.6, y: 85.8, base: 11.1, half: 3.3, rungs: [17.5] }, { x: -65.1, y: 79.2, base: 11.1, half: 3.4, rungs: [24.1, 17.6] },
  { x: -71.7, y: 72.6, base: 17.5, half: 3.4, rungs: [24.1], lattice: [11.1], ground: true }, { x: -78.3, y: 65.9, base: 24.1, half: 3.4, rungs: [37.2, 30.6], lattice: [17.6, 11.1], ground: true },
  { x: -84.8, y: 59.4, base: 24.1, half: 3.4, rungs: [43.1, 37.1, 30.6], lattice: [17.6, 11.1, 5.7], ground: true },
  { x: -95.5, y: 48.9, base: 29.1, half: 3.7, c: 0.2, rungs: [50.2, 43.1, 36.2], lattice: [22.2, 15.2, 8.2], ground: true }, { x: -102.6, y: 40, base: 29.1, half: 3.6, c: -1.1, rungs: [50.2, 43.1, 36.2], lattice: [22.2, 15.2, 8.2], ground: true },
  { x: -116.2, y: 27.6, base: 29.1, half: 3.8, c: -0.2, rungs: [50.1, 43.1, 36.2], lattice: [22.2, 15.2, 8.2], ground: true }, { x: -120.1, y: 23.7, base: 29.1, half: 3.8, c: 1, rungs: [48.1, 43.1, 36.2], lattice: [23.7, 17.6, 8.9], ground: true },
  // The first drop and the run past the car park.
  { x: -130.8, y: 12.9, base: 17.6, half: 3.5, c: -1.3, rungs: [31.5, 23.7] },
  { x: -143.2, y: -31.7, base: 17.6, half: 2.7, rungs: [22.2], lattice: [8.9], ground: true },
  { x: -143.2, y: -41.6, base: 17.6, half: 2.7, rungs: [23.9], lattice: [8.9], ground: true }, { x: -143.3, y: -51.6, base: 22.1, half: 3, rungs: [29.2], lattice: [15.2, 8.9], ground: true },
  { x: -143.2, y: -61.6, base: 22.1, half: 3, rungs: [36.3, 29.2], lattice: [15.2, 8.2], ground: true }, { x: -143.1, y: -70.2, base: 22.1, half: 3, rungs: [36.2, 29.2], lattice: [15.2, 8.2], ground: true },
  { x: -142.4, y: -76.9, base: 22.1, half: 2.9, c: -0.7, rungs: [43.1, 36.1, 29.2], lattice: [15.2, 8.2], ground: true }, { x: -140.4, y: -83, base: 22.1, half: 3, c: -3.4, rungs: [46.6, 36.1, 29.2], lattice: [15.2, 8.2], ground: true },
  // The second drop and the big hill along Tropicana Avenue.
  { x: -131.5, y: -91.3, base: 22.1, half: 2.6, c: 2.9, rungs: [43.1, 36.1, 29.2], lattice: [17.6, 8.9], ground: true }, { x: -120.6, y: -93.3, base: 22.1, half: 2.6, c: 2.7, rungs: [43.1, 36.1, 29.2], lattice: [17.6, 8.9], ground: true },
  { x: -110.6, y: -93.5, base: 17.6, half: 3.5, c: 1.1, rungs: [36.2, 29.2, 22.1], lattice: [8.9], ground: true }, { x: -102.8, y: -93.5, base: 15.1, half: 3, rungs: [29.2, 22.1], lattice: [8.2], ground: true },
  { x: -94.7, y: -93.3, base: 0.3, half: 2.5, rungs: [15.2, 8.2] }, { x: -87, y: -93.4, base: 0.3, half: 2.1, rungs: [8.2] }, { x: -79.6, y: -93.4, base: 0.3, half: 1.7, rungs: [8.2] }, { x: -71.7, y: -93.4, base: 0.3, half: 1.5, rungs: [5.7] },
  { x: -64, y: -93.3, base: 0.3, half: 1.4, rungs: [5.7] }, { x: -56, y: -93.4, base: 0.3, half: 1.4, rungs: [5.7] }, { x: -48, y: -93.3, base: 0.3, half: 1.5, rungs: [5.7] }, { x: -40, y: -93.3, base: 0.3, half: 1.6, rungs: [7.1] },
  { x: -32.3, y: -93.3, base: 16.1, half: 3, lattice: [8.2], ground: true }, { x: -22.1, y: -93.3, base: 16.1, half: 2.7 }, { x: -12.1, y: -93.3, base: 16.1, half: 2.9, rungs: [22.1] },
  { x: -1.9, y: -93.3, base: 16.1, half: 3.1, rungs: [29.1, 22.1], lattice: [8.2], ground: true }, { x: 10.2, y: -93.3, base: 16.1, half: 3.4, c: -0.4, rungs: [36.1, 29.2, 22.1], lattice: [8.2], ground: true },
  { x: 22.6, y: -91.6, base: 16.1, half: 3.4, c: 1.4, rungs: [42.1, 36.1, 29.2, 22.1] }, { x: 34.3, y: -86.5, base: 16.1, half: 3.5, rungs: [42.2, 36.2, 29.2, 22.2], lattice: [8.2], ground: true },
  // On the casino roof.
  { x: 47.4, y: -77.6, base: GRID, half: 3.6, rungs: [38.1, 31.2, 24.1] }, { x: 50.4, y: -73.4, base: GRID, half: 2.6, c: -0.2, rungs: [38.2, 31.2, 24.2] },
  { x: 54.1, y: -18.3, z: 37, base: GRID, half: 2.4, c: 0.3, rungs: [30.6, 24.1] }, { x: 65.3, y: -38.6, z: 23.7, base: GRID, half: 1.3 }, { x: 64, y: -29.5, z: 25.7, base: GRID, half: 1.6 }, { x: 62.4, y: -19.5, z: 31, base: GRID, half: 2.2, rungs: [24.2] },
  { x: 52, y: 49.2, z: 26.8, base: GRID, half: 1.8, rungs: [23.1] }, { x: 53, y: 40.5, z: 22.3, base: GRID, half: 1.2 }, { x: 54.7, y: 29.5, z: 21.9, base: GRID, half: 1.2 },
  { x: 73.2, y: 44, z: 23.6, base: GRID, half: 1.4 }, ...[[-7.4, 22], [2, 21.9], [10.8, 21.8], [18.5, 21.2], [26.5, 20.5], [34.5, 19.8], [39, 19.4], [-15.5, 19], [-25, 20.6], [-35, 19.1], [-45, 18.6]].map(([y, z]) => ({ x: 50.3, y, z, base: GRID - 0.2, half: 0.6 })),
]
/** A post beside the track and a raking leg on its outer side: the turns and the run behind the Strip front. */
const RAKERS: [number, number, number, number, number[]][] = [
  // x, y, z, foot out to the riders' left, rungs
  [46.6, -62.4, 37.4, -4.4, [31.2, 24.1]], [50, -70.8, 36.2, -4.6, [31.2, 24.1]], [57.1, -73.7, 36.1, -4, [31.2, 24.1]], [65, -70.1, 36.7, -4, [31.2, 24.1]],
  [52.9, 58.6, 29.9, 3, [24.2]], [60.2, 64.7, 31.1, 4.6, [26.8, 23.8]], [68.5, 62.3, 30.5, 4.4, [26.8, 23.5]], [72.7, 53.9, 28, 3.4, [22.1]], [55.9, 22.9, 25.5, 1.6, []],
  [73.1, 34, 19.2, -2.4, []], [73.1, 24, 20.5, -2.4, []], [73.1, 13.9, 24.7, -2.7, []], [73.1, 3.9, 25.3, -2.7, []], [73.1, -6.4, 21.4, -2.6, []], [73.1, -16.5, 19, -2.2, []], [73.1, -26.5, 22.4, -2.4, []], [73.1, -36.3, 25.8, -2.6, []], [73.1, -45.8, 26.4, -2.6, []],
]
function raker([x, y, z, out, rungs]: (typeof RAKERS)[number]) {
  const f = near(x, y, z), p = xyz(f), l = unit([f.left[0], f.left[1], 0]), top = add(p, mul(f.up, SPINE - 0.24)), A: V3 = [p[0], p[1], GRID], B: V3 = [p[0] + l[0] * out, p[1] + l[1] * out, GRID], mix = (a: V3, b: V3, h: number) => add(a, mul(sub(b, a), (h - a[2]) / (b[2] - a[2])))
  rod(top, A, LEG); rod(top, B, LEG)
  if (fine) for (const h of rungs) rod(mix(top, A, h), mix(top, B, h), RUNG)
}
/** A portal across the roof: a post at each end and beams at the given heights; [z, from, to] is a beam over part of it (0 to 1). */
function portal(a: P2, b: P2, top: number, beams: (number | [number, number, number])[], cross_: [number, number][] = [], topB = top) {
  const W = (k: number, z: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, z]
  rod(W(0, top), W(0, GRID), LEG, 'both'); rod(W(1, topB), W(1, GRID), LEG, 'both')
  for (const q of beams) { const [z, u, v] = typeof q === 'number' ? [q, 0, 1] : q; beam(W(u, z - 0.2), W(v, z - 0.2)) }
  if (fine) for (const [z0, z1] of cross_) { rod(W(0, z0), W(1, z1), X); rod(W(1, z0), W(0, z1), X) }
}
/** Red hangers and stools between a beam and the track over or under it. */
function stool(p: Part, x: number, y: number, z: number, to: number) {
  const f = near(x, y, z), s = add(f.p, mul(f.up, SPINE))
  tube(p, [s, [s[0], s[1], to - DATUM]], fine ? [0.2, 0.2] : [0.3, 0.3], fine ? 5 : 3)
}

function roof(red: Part) {
  // The two towers of the dive loop, which hangs from their top beams.
  const D: [P2, P2, number, number[]][] = [[[59, 44], [65.3, 44], 42.8, [42.8, 37.8, 28.6, 22.9]], [[58.5, 36.4], [65, 36.3], 41, [41, 35.7, 25.7, 20.8]], [[58.3, 29.2], [64.7, 29.1], 39.2, [39.2, 34.1, 25.8, 20.5]], [[57.9, 21.9], [64.3, 21.8], 37.4, [37.4, 32.2, 25.8, 20.6]]]
  for (const [a, b, t, z] of D) portal(a, b, t, z, [[z[2], z[1]]])
  for (const s of [0, 1] as const) {
    for (let i = 0; i < 3; i++) beam([...D[i][s], D[i][2] - 0.2], [...D[i + 1][s], D[i + 1][2] - 0.2], 0.3, 0.26)
    for (const i of [0, 2]) {
      const A = D[i][s], B = D[i + 1][s]
      if (fine) for (const z of [35.6, 29.9, 23.4]) rod([...A, z], [...B, z], RUNG)
      else { rod([...A, 35.6], [...B, 23.4], X); rod([...B, 35.6], [...A, 23.4], X) }
      if (fine) for (const [u, v] of [[35.6, 29.9], [29.9, 23.4], [23.4, GRID]]) { rod([...A, u], [...B, v], X); rod([...B, u], [...A, v], X) }
    }
  }
  if (fine) for (const i of [0, 1, 2]) { rod([...D[i][0], D[i][2] - 0.4], [...D[i + 1][1], D[i + 1][2] - 0.4], X); rod([...D[i][1], D[i][2] - 0.4], [...D[i + 1][0], D[i + 1][2] - 0.4], X) }
  stool(red, 62.2, 44, 41.4, 42.5); stool(red, 61.4, 36.4, 39.6, 40.7); stool(red, 60.8, 21.9, 33.4, 32); stool(red, 61.8, 36.4, 22.1, 20.6); stool(red, 61.4, 29.2, 21.9, 20.3); stool(red, 61.2, 21.9, 21.9, 20.4); stool(red, 62.2, 44, 24.1, 22.7)
  // The dive loop's own A-frame on its north side.
  rod([62.1, 52.4, 33.6], [58.2, 52.8, GRID], LEG); rod([62.9, 52.4, 33.6], [66.8, 52.8, GRID], LEG); if (fine) { rod([60.4, 52.6, 26.6], [64.6, 52.6, 26.6], RUNG) }
  // Portals where three tracks cross.
  portal([54.9, 14.5], [63.1, 14.3], 29.1, [29, 25.3, 20.6]); stool(red, 57.2, 14.4, 30.4, 28.8); rod([60.7, 14.4, 30.3], [62.8, 14.4, 28.9], LEG); stool(red, 60.4, 14.4, 21.9, 20.4)
  portal([56.1, 6.4], [62.9, 6.3], 28.2, [28.1, 21.3]); rod([58, 6.1, 32.2], [56.4, 6.3, 28.1], LEG); stool(red, 60.4, 6.3, 29.5, 27.9); stool(red, 59, 6.4, 22.6, 21.1)
  portal([55.1, -1.5], [62.7, -1.6], 32.9, [32.9, 24.2]); stool(red, 59.6, -1.5, 34.2, 32.7); rod([60.2, -1.6, 26.9], [62.5, -1.6, 24.2], LEG); stool(red, 57.4, -1.6, 25.5, 24)
  portal([53.8, -11.5], [63.2, -10.9], 31.2, [[31.2, 0, 0.32], [32.3, 0.3, 1], 26.1], [[GRID, 26]], 32.3); stool(red, 61, -11, 33.6, 32.1); stool(red, 59.5, -11.2, 27.3, 25.9); stool(red, 55.6, -11.4, 32.4, 31)
  // The loop's four legs, and the deck under it.
  for (const [y, lx, h, foot] of [[-24, 57, 36.6, -22.9], [-39.6, 58, 38.4, -40.7]] as [number, number, number, number][]) {
    for (const [s, x] of [[-1, 52.5], [1, 62.1]]) { rod([lx + s * 0.35, y, h], [x, foot, 25.4], 0.34); rod([x, foot, 25.4], [x, foot, GRID], 0.3) }
    beam([52.5, foot, 25.4], [62.1, foot, 25.4])
    if (fine) { rod([52.5, foot, GRID], [57.4, foot, 25.2], X); rod([62.1, foot, GRID], [57.4, foot, 25.2], X) }
  }
  for (const x of [52.5, 62.1]) beam([x, -40.7, 25.4], [x, -22.9, 25.4])
  beam([52.5, -31.8, 25.4], [62.1, -31.8, 25.4])
  slab(steel, M(55.1, -34.9, 25.5), [2.5, 0, 0], [0, 12, 0], [0, 0, 0.12])
  // The brake platform's towers.
  const T: [P2, P2, number, number[]][] = [[[47.6, -25.1], [54.5, -26], 38.3, [31.2, 24.6]], [[47, -35.1], [54, -35.6], 38.2, [31.1, 23.9]], [[45, -44.5], [53, -45.6], 37.7, [31.2, 26]], [[43.9, -51.4], [49.3, -52.4], 37.4, [31.2, 24]]]
  for (const [a, b, t, z] of T) portal(a, b, t, [t, ...z], [[z[1], z[0]]])
  for (const s of [0, 1] as const) for (let i = 0; i < 3; i++) for (const z of fine ? [31, 23.9] : [31]) rod([...T[i][s], z], [...T[i + 1][s], z], RUNG)
  // Ties round the south turn, joining its posts.
  const ring: P2[] = [[43.9, -51.4], [46.6, -62.4], [50, -70.8], [57.1, -73.7], [65, -70.1]]
  for (const z of fine ? [31.1, 24.1] : [31.1]) for (let i = 0; i + 1 < ring.length; i++) rod([...ring[i], z], [...ring[i + 1], z], RUNG)
  // The helix stands in seven small portals, a beam under each turn; three carry the track above too.
  portal([49.7, -52.2], [56.2, -53.8], 27.2, [27.1, 22, [18, 0, 0.6]]); portal([57.1, -59.6], [52.4, -63.2], 30.2, [30.2, 22.5, 18.4])
  portal([62.1, -63.3], [62.1, -68.4], 23.3, [23.2, 18.6]); portal([67.2, -59.9], [71.6, -63.2], 23.9, [23.8, 19.2]); portal([65.2, -55.6], [73.8, -54.9], 24.5, [24.4, 20])
  portal([64.4, -51], [67, -45.5], 20.8, [20.7]); portal([58.9, -50.2], [56.6, -45.6], 21.4, [21.3])
  rod([65.2, -55.6, 24.4], [65.2, -55.6, 31], LEG); rod([69.3, -55.3, 24.4], [69.3, -55.3, 31], LEG); beam([65.2, -55.6, 30.9], [69.3, -55.3, 30.9])
  rod([67.3, -61.6, 23.8], [67.3, -61.6, 33.7], LEG); beam([67.2, -61.6, 33.6], [69.2, -61.8, 33.6])

  // The grid: beams across the roof under each frame, long ones between them, on short posts.
  const across = [60, 52, 44, 36.4, 29.1, 21.9, 14.4, 6.3, -1.6, -11.3, -18.5, -25.5, -35.3, -45, -53.5, -61.5, -70.5, -76.5]
  for (const y of across) {
    const x0 = y > 48 ? 49.5 : y < -40 ? 42 : 47.5, x1 = y < -74 ? 57 : 74
    beam([x0, y, GRID - 0.25], [x1, y, GRID - 0.25], 0.5, 0.4)
    for (const x of fine ? [x0 + 0.3, (x0 + x1) / 2, x1 - 0.3] : [x1 - 0.3]) rod([x, y, GRID - 0.3], [x, y, ROOF], 0.24)
  }
  for (const x of [50.3, 57, 63.5, 73.2]) beam([x, -76.5, GRID - 0.3], [x, x < 55 ? 40.5 : 60, GRID - 0.3], 0.46, 0.36)
  if (fine) for (const x of [44, 68.5]) beam([x, -76.5, GRID - 0.3], [x, x < 50 ? -35.3 : 60, GRID - 0.3], 0.4, 0.3)
  // Posts of the raking legs that stand outside it.
  for (const [a, b] of [[[42.2, -62.6], [46, -62]], [[45.6, -73.2], [49.5, -70.5]], [[57.2, -78], [57.2, -73]], [[68, -73], [65, -70.4]], [[59.6, 69.5], [60.2, 60]], [[71.4, 65.6], [68.4, 60]], [[72.7, 54], [77, 54]]] as [P2, P2][]) { beam([...a, GRID - 0.25], [...b, GRID - 0.25], 0.4, 0.34); rod([...a, GRID - 0.3], [...a, ROOF], 0.24) }
}

/** A straight flight or landing, `w` wide, with a handrail each side in the detail model. */
function flight(a: V3, b: V3, w: number) {
  const A = M(...a), B = M(...b), d = sub(B, A), l = mul(unit(cross([0, 0, 1], d)), w / 2)
  slab(steel, add(A, mul(d, 0.5)), mul(d, 0.5), l, [0, 0, 0.12])
  if (fine) for (const s of [1, -1]) {
    const q = (k: number, h: number) => add(add(A, mul(d, k)), add(mul(l, s), [0, 0, h] as V3)), n = Math.max(1, Math.round(Math.hypot(...d) / 3.5))
    tube(steel, [q(0, 1.1), q(1, 1.1)], [0.05, 0.05], 3)
    for (let i = 0; i <= n; i++) tube(steel, [q(i / n, 0), q(i / n, 1.1)], [0.05, 0.05], 3)
  }
}

/** The covered ramp the train dives into, tan sheet metal: open to the south, its roof falling with the track to the casino's. */
function ramp(p: Part, dark: Part) {
  const O: P2[] = [[52, 41], [52.2, 45.6], [31.2, 68.7]], I: P2[] = [[48, 41], [47, 44], [27.8, 64.6]], Z = [23, 22.9, 17], G = ROOF
  const m = (q: P2, z: number) => M(q[0], q[1], z), out = (a: P2, b: P2, s: number): V3 => [(b[1] - a[1]) * s, -(b[0] - a[0]) * s, 0]
  for (let i = 0; i < 2; i++) {
    poly(p, [m(O[i], G), m(O[i + 1], G), m(O[i + 1], Z[i + 1]), m(O[i], Z[i])], out(O[i], O[i + 1], 1)); poly(p, [m(I[i], G), m(I[i + 1], G), m(I[i + 1], Z[i + 1]), m(I[i], Z[i])], out(I[i], I[i + 1], -1))
    poly(p, [m(O[i], Z[i]), m(O[i + 1], Z[i + 1]), m(I[i + 1], Z[i + 1])], [0, 0, 1]); poly(p, [m(O[i], Z[i]), m(I[i + 1], Z[i + 1]), m(I[i], Z[i])], [0, 0, 1])
  }
  poly(p, [m(O[2], G), m(I[2], G), m(I[2], Z[2]), m(O[2], Z[2])], [-1, 1, 0])
  // The mouth: a frame round the opening, and the dark 2 m inside it.
  const face = (x0: number, x1: number, z0: number, z1: number, y = 41, q = p) => poly(q, [M(x0, y, z0), M(x1, y, z0), M(x1, y, z1), M(x0, y, z1)], [0, -1, 0])
  face(48, 52, G, 17.6); face(48, 48.3, 17.6, 23); face(51.7, 52, 17.6, 23); face(48.3, 51.7, 22.6, 23)
  face(48.3, 51.7, 17.6, 22.6, 43, dark)
  poly(dark, [M(48.3, 41, 17.6), M(48.3, 43, 17.6), M(48.3, 43, 22.6), M(48.3, 41, 22.6)], [1, 0, 0]); poly(dark, [M(51.7, 41, 17.6), M(51.7, 43, 17.6), M(51.7, 43, 22.6), M(51.7, 41, 22.6)], [-1, 0, 0])
  poly(dark, [M(48.3, 41, 17.6), M(51.7, 41, 17.6), M(51.7, 43, 17.6), M(48.3, 43, 17.6)], [0, 0, 1]); poly(dark, [M(48.3, 41, 22.6), M(51.7, 41, 22.6), M(51.7, 43, 22.6), M(48.3, 43, 22.6)], [0, 0, -1])
}

// ------------------------------------------------------------ the train ----
/** The rails' tops from the end of the drawn track, down inside the covered ramp and under the casino's roof (11.5 here) to the north wall: not drawn, only run on. */
const HIDDEN: V3[] = [[44.4, 49.6, 18], [39.6, 55.2, 15.2], [34.6, 60.9, 11.4], [30.2, 66.4, 8.2], [27.4, 72.6, 6.8], [25.8, 80, 6.5], [24.2, 89, 6.5], [22.6, 98, 6.5], [21, 107, 7.3]]
/** The whole round: the drawn track, then the hidden stretch. */
const ROUND: TrackFrame[] = (() => {
  const a = at(N - 2), b = at(N - 1), e = at(0), g = at(1), K = [a.slice(0, 3), b.slice(0, 3), ...HIDDEN, e.slice(0, 3), g.slice(0, 3)], out = [...F]
  for (let i = 1; i + 2 < K.length; i++) for (let k = i > 1 ? 0 : 1; k < 8; k++) {
    const u = k / 8, [o, p, q, r] = [K[i - 1], K[i], K[i + 1], K[i + 2]], c = [0, 1, 2].map((j) => 0.5 * (2 * p[j] + (q[j] - o[j]) * u + (2 * o[j] - 5 * p[j] + 4 * q[j] - r[j]) * u * u + (3 * p[j] - o[j] - 3 * q[j] + r[j]) * u ** 3))
    const l = out[out.length - 1], P = M(c[0], c[1], c[2]), d = sub(P, l.p), t = unit(d), v: V3 = i === 1 ? [b[3] * (1 - u), b[4] * (1 - u), 100] : [0, 0, 1], up = unit(sub(v, mul(t, dot(v, t))))
    out.push({ p: P, t, up, left: cross(up, t), s: l.s + Math.hypot(...d) })
  }
  return out
})()
const PITCH = 3.9, CAR_YELLOW = finish('bac-taxi', 0xf2b61f, 0.5), CAR_BLACK = finish('bac-black', 0x33363c, 0.6), CAR_WHITE = finish('bac-white', 0xeceae4)
/** Three open cars of three rows of two; x forward, y left, z up from the rails. */
function trainCars(): CarParts[] {
  const make = (first: boolean): CarParts => {
    const black = new Part(), white = new Part(), yellow = new Part()
    slab(black, [0, 0, 0.38], [1.72, 0, 0], [0, 0.5, 0], [0, 0, 0.1])
    for (const s of [1, -1]) {
      slab(black, [-0.05, s * 0.68, 0.56], [1.55, 0, 0], [0, 0.05, 0], [0, 0, 0.07])
      for (const x of [1.3, -1.3]) slab(black, [x, s * HALF, 0.17], [0.19, 0, 0], [0, 0.07, 0], [0, 0, 0.17], 'D')
    }
    for (const x of [1.02, 0, -1.02]) for (const s of [1, -1]) {
      const y = s * 0.33, lean = (z: number) => x - 0.3 - (z - 0.55) * 0.22
      slab(black, [lean(0.96) + 0.06, y, 0.96], [0.13, 0, 0], [0, 0.27, 0], [-0.1, 0, 0.45], 'd')
      slab(black, [x + 0.05, y, 0.58], [0.27, 0, 0.04], [0, 0.27, 0], [0, 0, 0.12], 'dA')
      // The chequers on the seat's back, three across and four up, and its white rim.
      for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) {
        const y0 = y - 0.26 + i * 0.173, z0 = 0.62 + j * 0.19, P = (a: number, z: number): V3 => [lean(z) - 0.082, a, z]
        poly(white, [P(y0, z0), P(y0 + 0.173, z0), P(y0 + 0.173, z0 + 0.19), P(y0, z0 + 0.19)], [-1, 0, -0.2])
      }
    }
    shell(yellow, [[-1.38, 0.52], [-1.38, 0.8], [-1.92, 0.62], [-1.92, 0.54]], 0.66)
    if (first) {
      shell(yellow, [[1.5, 0.5], [2.3, 0.46], [2.36, 0.7], [2.02, 0.9], [1.44, 1]], 0.68)
      slab(black, [2.36, 0, 0.42], [0.06, 0, 0], [0, 0.7, 0], [0, 0, 0.07])
      for (const s of [1, -1]) slab(white, [2.35, s * 0.48, 0.6], [0.02, 0, 0], [0, 0.12, 0], [0, 0, 0.055], 'a')
    }
    return [{ part: black, material: CAR_BLACK }, { part: white, material: CAR_WHITE }, { part: yellow, material: CAR_YELLOW }]
  }
  const first = make(true), rest = make(false)
  return [first, rest, rest]
}
function run() {
  const s = (x: number, y: number, z: number) => near(x, y, z).s, hall = M(...HIDDEN[6]), top = F.reduce((a, b) => (b.p[2] > a.p[2] ? b : a))
  return train(ROUND, trainCars(), {
    start: ROUND.reduce((a, b) => (Math.hypot(...sub(b.p, hall)) < Math.hypot(...sub(a.p, hall)) ? b : a)).s, lift: s(-40.3, 104.5, 8.9), crest: top.s, brake: s(50.6, 8, 22.2), creep: 3, chain: 2.6, losses: [0.012, 0.0004], dwell: 12,
    // The magnetic brakes on the platform behind the loop.
    drives: [{ from: s(52.9, -24.3, 39.1), to: s(47.5, -53.7, 38.3), speed: 9 }],
  }, { pitch: PITCH, base: 2.6, off: 0.05, twist: 1.5 })
}

function build(detail: boolean) {
  fine = detail
  steel = new Part()
  const red = new Part(), skin = new Part(), dark = new Part(), lamp = new Part(), rail = detail ? steel : undefined
  if (detail) fineTrack(red); else broadTrack(red)

  // Walkways: both sides of the lift, the low run to it, the two brake runs, the foot of the loop.
  const LIFT = span([-42, 102.5, 10], [-110.5, 33.7, 62]), out = detail ? 0.97 : 1.1
  catwalk(steel, LIFT, { off: out, w: 1.05, dz: -0.1, rail })
  catwalk(steel, span([13, 121, 8.4], [-41, 103.8, 9.2]), { off: out, w: 0.8, dz: -0.1, rail })
  const HIGH = span([53.4, -22, 38.4], [47.6, -53.3, 38.2])
  catwalk(steel, HIGH, { off: out, w: 1.7, dz: 0.25, sides: [-1], rail }); catwalk(steel, HIGH, { off: out, w: 0.7, dz: -0.1, sides: [1], rail })
  const LAST = span([50.6, 6, 22.3], [50.5, 40.2, 19.3])
  catwalk(steel, LAST, { off: out, w: 1.2, dz: 0.1, sides: [-1], rail }); catwalk(steel, LAST, { off: out, w: 0.5, dz: -0.1, sides: [1], rail })
  if (detail) catwalk(steel, span([55.5, -52, 27.6], [55.8, -41.5, 27.1]), { off: out, w: 0.8, dz: -0.4, rail })
  // Stairs down from the brake platform.
  flight([45, -51.4, 37.8], [43.4, -51.2, 37.8], 1.4); flight([43.4, -51, 37.8], [46.9, -26, 24.8], 1); flight([46.9, -25.6, 24.8], [45, -25.6, 24.8], 1); flight([45, -26, 24.8], [43.2, -39, GRID + 0.2], 1)

  // The low run from the north wall: pairs of short posts.
  for (const f of span([13, 121, 8.4], [-41, 103.8, 9.2]).filter((_, i) => i % 8 === 3)) {
    const q = xyz(f), l = unit([f.left[0], f.left[1], 0]), z = q[2] - 1.1
    for (const s of [1, -1]) rod([q[0] + l[0] * s * 1.3, q[1] + l[1] * s * 1.3, z], [q[0] + l[0] * s * 1.3, q[1] + l[1] * s * 1.3, 0.8], 0.2)
    rod([q[0] + l[0] * 1.6, q[1] + l[1] * 1.6, z - 0.1], [q[0] - l[0] * 1.6, q[1] - l[1] * 1.6, z - 0.1], 0.2)
  }
  for (const t of TOWERS) tower(t)
  for (const r of RAKERS) raker(r)
  pyramid(-125.4, 18.6, 48, 7.5, 2.6, 17.6, [39.9, 31.7]); pyramid(-139.8, 1, 29, 6, 2.5, 17.6, [23.2]); pyramid(-143, -11.5, 26.5, 6, 2.5, 17.6, [21.7]); pyramid(-143.3, -24.5, 26.5, 6, 2.5, 17.6, [21.7])
  // Posts under their girder.
  for (const [x, y] of [[-142, -5.2], [-143.3, -18]] as P2[]) for (const s of [1, -1]) rod([x + 2.6 * s, y, 17.6], [x + 2.6 * s, y, street(x, y) - 0.5], LEG)
  // The girders that carry A-frames between the braced towers, and the ties higher up.
  rails([-46, 98.5], [-78.3, 65.9], 11.1, 3.3, 0.26)
  for (const [x, y] of [[-46.5, 98], [-58.6, 85.8]] as P2[]) { const f = near(x, y), q = xyz(f), l = unit([f.left[0], f.left[1], 0]); for (const s of [1, -1]) rod([q[0] + l[0] * s * 3, q[1] + l[1] * s * 3, 11], [q[0] + l[0] * s * 0.5, q[1] + l[1] * s * 0.5, 0.9], LEG) }
  rails([-84.8, 59.4], [-95.5, 48.9], 37.1, 2.6, RUNG); rails([-95.5, 48.9], [-102.6, 40], 50.2, 1.7, 0.22, 0.1, -0.5); rails([-102.6, 40], [-116.2, 27.6], 50.2, 1.6, 0.22, -0.5, 0); rails([-120.1, 23.7], [-130.8, 12.9], 31.6, 2, RUNG, 0.6, -0.5)
  rails([-120.1, 23.7], [-137.9, 4.4], 17.6, 2.8, 0.26, 0.8, 0); rails([-137.9, 4.4], [-142.4, -7.2], 17.6, 2.6, 0.26); rails([-142.4, -7.2], [-143.2, -41.6], 17.6, 2.6, 0.26); rails([-143.1, -70.2], [-140.4, -83], 43.1, 1, RUNG, 0, -1.2); rails([-131.5, -91.3], [-110.6, -93.5], 29.2, 2, RUNG, 2, 0.6)
  rails([-32.3, -93.3], [-1.9, -93.3], 16.1, 3, 0.26); rails([-1.9, -93.3], [10.2, -93.3], 29.2, 1.6, RUNG); rails([10.2, -93.3], [22.6, -91.6], 16.1, 3.4, 0.26, -0.4, 1.4); rails([22.6, -91.6], [34.3, -86.5], 16.1, 3.4, 0.26, 1.4, 0); rails([10.2, -93.3], [34.3, -86.5], 29.2, 1.6, RUNG)
  // The lift motor's platform under the crest.
  flight([-102.8, 41.5, 58.3], [-117, 28.5, 58.3], 4.2)
  slab(steel, M(-107.4, 37.4, 59.5), mul([-0.74, -0.68, 0], 1.6), mul([0.68, -0.74, 0], 0.9), [0, 0, 1.1])
  for (const s of [1, -1]) for (const [x, y] of [[-102.6, 40], [-116.2, 27.6]]) rod([-109.4 + 1.2 * s, 33.8 - 1.3 * s, 58.1], [x + 1.2 * s, y - 1.3 * s, 50.2], RUNG)
  roof(red)
  ramp(skin, dark)
  // The two lamp posts on the brake platform.
  for (const y of [-36, -48]) {
    const f = near(51, y, 39), q = xyz(f), x = q[0] - 2.6
    rod([x, q[1], q[2] + 0.1], [x, q[1], q[2] + 5.4], detail ? 0.09 : 0.12, true); slab(steel, M(x + 0.35, q[1], q[2] + 5.5), [0.45, 0, 0], [0, 0.22, 0], [0, 0, 0.12])
    slab(lamp, M(x + 0.45, q[1], q[2] + 5.33), [0.3, 0, 0], [0, 0.18, 0], [0, 0, 0.07])
  }
  const parts: { part: Part; material: Swatch }[] = [
    { part: red, material: finish('bac-red', 0xc23a3c, 0.6) }, { part: steel, material: finish('bac-cream', 0xe6d6b2) }, { part: skin, material: finish('bac-ramp', 0xc9b88e) },
    { part: dark, material: finish('bac-dark', 0x4a4f57) }, { part: lamp, material: finish('lamp', 0xe6d6b2) },
  ]
  const ride = detail ? run() : undefined
  if (ride) console.log(ride.report)
  const glb = writeGlb('Big Apple Coaster', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 62, trackLength: 1456 }, ride)
  const file = `lv-big-apple-coaster${detail ? '.detail' : ''}.glb`, n = [...parts, ...(ride?.nodes ?? []).flatMap((q) => q.parts)].reduce((s, q) => s + q.part.triangles, 0)
  console.log(`${file}: ${n} triangles, ${glb.length} bytes; ${parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', ')}`)
  if (n > (detail ? 40000 : 6500) || glb.length > (detail ? 1.5e6 : 250e3)) console.log('OVER BUDGET')
  return Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
}
if (process.env.DUMP) await Bun.write(process.env.DUMP, JSON.stringify(F.map((f) => [...xyz(f), ...f.up])))
await build(true)
await build(false)
if (bad.size) console.log(`${bad.size} members in the train's way:\n  ${[...bad].join('\n  ')}`)
