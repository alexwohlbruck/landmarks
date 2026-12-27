/**
 * Big Thunder Mountain Railroad, Disneyland Park, Anaheim: procedural, CC0-1.0.
 * bun generators/dlr-big-thunder-mountain.ts [low|detail|below]
 * Writes models/dlr-big-thunder-mountain.glb, .detail.glb and .below.glb. The rock's mesher is dlr-big-thunder-rock.ts.
 *
 * Mine train of 1979 (Arrow Development), its track made anew by Dynamic Structures / Dynamic
 * Attractions for the reopening of March 2014; open under its first name. Designed by Tony Baxter,
 * with Claude Coats and ride engineer Bill Watkins (Wikipedia, RCDB).
 * Frame: x east, y north, z up, metres about the catalog's anchor, 111,319.49 m to a degree of
 * latitude; bearing 0. Heights in the data are NAVD88; DATUM is y = 0.
 *
 * MEASURED in USGS 3DEP lidar (public domain), CA_CaliforniaGaps_B23, flown 10 November 2023,
 * 10 returns per m2 (CA_OrangeCo_2011 is older than the present track and was only compared):
 * - the rock's whole surface, 0.5 m apart (RELIEF): peak 72.2 m, about 31 m over the ground
 *   beside it (published 104 ft, 31.7 m); second peak 63.0, helix rock 54.3;
 * - the open track every 2.5 m: plan to about 0.3 m, height to about 0.15 m, bank more roughly;
 * - the station's roofs, the train shed, the headframe and huts, the tops of Rainbow Ridge.
 * The buildings' plans are OSM's. Lidar and OSM agree to within what five roofs can tell (0 to 1 m).
 * PUBLISHED (RCDB 202, Wikipedia): 2,671 ft (814 m), 28 mph (45 km/h), three chain lifts, two station
 * tracks, five cars of three rows. The model has 848 m (OSM's line: 861 m) and 45 km/h.
 *
 * ESTIMATED
 * - EVERY HEIGHT OF HIDDEN TRACK. Nothing shows the track in the tunnels: the turn after the station
 *   and the first lift, the cave, the third lift, the short tunnels. Their heights are drawn evenly
 *   between the measured mouths, except that the track after the station dips to 38.1 m, under the
 *   crossing seen above it. The hidden turn after the station is OSM's, eased to a radius of 5 m.
 * - Three short stretches (s 113, 463 and 507 m) are open in OSM, but the lidar has rock over them:
 *   they are drawn covered.
 * - The rock's fine form. The lidar gives the surface; the columns, their knobs, ledges and clefts are
 *   modelled after the close-ups, one column to each measured summit, not copied knob by knob.
 *   The heights of the coyote cave's roof are read under trees.
 * - The bents' spacing and rake; the houses' depths behind their fronts; the ground under Rainbow Ridge.
 *
 * PHOTOS: Wikimedia Commons (C), Flickr (F)
 *   C "Big Thunder Mountain at Disneyland IMG 3948.jpg", "... IMG 3946.jpg", deror_avi, 2010,
 *     CC BY-SA 3.0: the peak from the south; Rainbow Ridge's assay office and saloon
 *   C "Big Thunder Mountain Train at Disneyland.jpg", Tyler, CC BY-SA 2.0: engine, cars, the fossil
 *   C "BigThunderMountainRRStation.JPG", JeroenZ85, CC BY-SA 3.0: the station from the east
 *   C "Disneyland1-19-45 (39869019283).jpg", Rachelle Haun, 2019, CC BY 2.0: colours of the rock
 *   F 4526895541 (2010), 17296393561 (2015), 7506398642 (2012), 5623830924 (2011), HarshLight, CC BY 2.0:
 *     the peaks from the south-west and west; the cameras of three were solved from the measured summits
 *   F 6061357784 (2011), HarshLight, CC BY 2.0: the south wall and its fossil
 *   F 6061350788 and 7506407850, HarshLight, CC BY 2.0: the two name signs
 *   F 5623836140 and 5623352675 (2011), HarshLight, CC BY 2.0: Gold Nugget, Mercantile, hotel, Epitaph
 *   F 8085519936 (2012), HarshLight, CC BY 2.0: the peaks by night
 * AERIAL: USGS NAIP (public domain), where rock and open track lie.
 *
 * SIGNS (beyond STYLE.md "Famous signs", as the coaster rework asks): the station's board, the sign at
 * the queue, the fronts of Rainbow Ridge, in slab-serif capitals drawn after the photos. The small lines
 * under them, OSM's El Dorado Hotel and barber shop (no legible photo) and the windows' lettering are left out.
 * NIGHT: the peaks are lit amber from below (F 8085519936); lanterns at the station and lit windows.
 * NOTHING HERE is bare metal: the stove-pipes are weathered, the rails brown.
 * LEFT OUT: planting, fences, the waterfalls, the storage tracks, animal figures.
 *
 * THE OPENING: at three tunnel mouths the track runs in cuttings 2 to 3 m wide, which the map's coarser
 * ground closes over. A map that opens its ground draws the .below.glb, the detail model with their walls.
 *
 * The close-up models move (STYLE.md, "Animation"): an engine and five cars, thirty seats, run the
 * whole track empty, tunnels included. Speeds come from the energy check; lifts, brakes and stop
 * are paced by estimate. The train is drawn from the photos above, which show the cars from before 2014;
 * engine and car lengths are read off them.
 */
import { heights, bedAt, columnField, cutBands, pack, paint, rockMesh, worn, type Bed, type Relief, type RockOptions } from './dlr-big-thunder-rock'
import { measured, report } from './carowinds-fury-325'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { add, clearOf, dot, mul, poly, slab, tube, unit, type P2 } from './heidepark-krake'
import { strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

/**
 * NAVD88 height of the model's y = 0. The map puts that 0.3 m under the lowest ground of the site, 38.35 m;
 * 0.25 m more keeps the rails, which lie on the ground for long stretches, out of the map's coarser terrain.
 */
const DATUM = 38.1

/** The track every 2.5 m from the station's north-west end: x, y, z of the rails' tops (NAVD88), bank (degrees, positive leans left), the ground beside it, and 1 where it runs in the open (0: hidden in rock, heights estimated). */
const ROWS = [
  -17.4, -55.41, 40.89, -1.8, 40.6, 1, -19.54, -54.17, 40.59, -0.8, 40.3, 1, -21.2, -52.35, 40.22, -0.2, 39.9, 0, -21.99, -50.04, 39.79, -0.7, 39.5, 0,
  -21.71, -47.63, 39.33, -1.5, 39, 0, -20.24, -45.7, 38.92, -1.7, 38.6, 0, -18.08, -44.51, 38.58, -1.1, 38.3, 0, -15.68, -43.86, 38.34, -0.1, 38, 0,
  -13.29, -43.15, 38.19, 0.8, 37.9, 0, -11.12, -41.93, 38.12, 1.4, 37.8, 0, -9.42, -40.12, 38.09, 1.4, 37.8, 0, -8.41, -37.84, 38.09, 1.1, 37.8, 0,
  -7.93, -35.38, 38.13, 0.7, 37.8, 0, -7.62, -32.9, 38.18, 0.4, 37.9, 0, -7.33, -30.42, 38.24, 0.2, 37.9, 0, -7.18, -27.92, 38.38, 0.1, 38.1, 0,
  -7.06, -25.45, 38.73, 0.1, 38.4, 0, -6.95, -23.02, 39.33, 0, 39, 0, -6.83, -20.62, 40.04, 0, 39.7, 0, -6.72, -18.23, 40.79, 0, 40.5, 0,
  -6.61, -15.85, 41.54, 0, 41.2, 0, -6.5, -13.46, 42.3, 0, 42, 0, -6.39, -11.08, 43.06, 0, 42.8, 0, -6.28, -8.7, 43.81, 0, 43.5, 0, -6.17, -6.31, 44.57, 0, 44.3, 0,
  -6.06, -3.93, 45.32, 0, 45, 0, -5.95, -1.54, 46.08, 0, 45.8, 0, -5.83, 0.84, 46.83, 0, 46.5, 0, -5.72, 3.23, 47.59, 0, 47.3, 0, -5.61, 5.61, 48.34, 0, 48, 0,
  -5.5, 8.01, 49.05, 0, 48.7, 0, -5.39, 10.45, 49.59, 0.1, 49.3, 0, -5.27, 12.94, 49.85, 0.4, 49.6, 0, -5.17, 15.43, 49.77, 0.8, 49.5, 0,
  -5.06, 17.92, 49.46, 1.1, 49.2, 0, -4.76, 20.36, 49.02, 0.7, 48.7, 1, -3.96, 22.65, 48.48, -0.7, 48.2, 1, -2.4, 24.49, 47.87, -3.5, 47.5, 1,
  -0.25, 25.55, 47.27, -7.4, 46.9, 1, 2.16, 25.55, 46.72, -11, 46.4, 1, 4.37, 24.55, 46.22, -12.7, 45.8, 1, 5.98, 22.73, 45.71, -11.7, 45.2, 1,
  6.8, 20.45, 45.2, -9, 44.7, 1, 6.92, 18.01, 44.7, -6.3, 44.3, 1, 6.67, 15.57, 44.19, -4.5, 43.9, 1, 6.23, 13.16, 43.68, -3.4, 43.4, 1, 5.7, 10.74, 43.29, -2.3, 43, 1,
  5.2, 8.3, 43.12, -1, 42.8, 0, 4.74, 5.84, 43.13, 0.8, 42.8, 0, 4.35, 3.36, 43.13, 3.7, 42.8, 0, 4.14, 0.87, 43.06, 7, 42.8, 0, 4.2, -1.63, 42.99, 8.8, 42.7, 0,
  4.47, -4.11, 42.93, 8.7, 42.6, 1, 5.13, -6.52, 42.89, 7.5, 42.6, 1, 6.48, -8.61, 42.86, 6.2, 42.6, 1, 8.44, -10.15, 42.84, 5.3, 42.5, 1,
  10.77, -11, 42.83, 5.5, 42.5, 1, 13.25, -10.93, 42.84, 7.3, 42.5, 1, 15.6, -10.09, 42.91, 10.3, 42.6, 1, 17.66, -8.69, 43.12, 13.3, 42.8, 1,
  19.5, -7, 43.25, 15, 43, 1, 21.12, -5.09, 43.25, 14.7, 42.9, 0, 22.49, -3.01, 43.32, 12.7, 43, 0, 23.71, -0.82, 43.48, 10.1, 43.2, 0, 24.82, 1.41, 43.64, 8.8, 43.3, 0,
  25.81, 3.71, 43.7, 9.7, 43.4, 0, 26.66, 6.05, 43.51, 11.4, 43.1, 1, 27.34, 8.42, 43.08, 12.9, 42.8, 1, 27.71, 10.85, 42.63, 13.2, 42.3, 1,
  27.68, 13.33, 42.26, 11.6, 42, 1, 27.43, 15.81, 42.07, 7.8, 41.8, 1, 27.16, 18.3, 42.05, 2.7, 41.8, 1, 27.02, 20.8, 42.1, -1.5, 41.8, 1,
  27.21, 23.29, 42.13, -3.8, 41.8, 1, 27.84, 25.7, 42.15, -4.2, 41.9, 1, 29.05, 27.88, 42.14, -3.1, 41.8, 1, 30.71, 29.74, 42.1, -1.7, 41.8, 1,
  32.66, 31.31, 42.06, -1.6, 41.8, 1, 34.87, 32.46, 42.02, -3.2, 41.7, 1, 37.31, 32.92, 42, -5.6, 41.7, 1, 39.78, 32.58, 42, -8.1, 41.7, 1,
  41.99, 31.45, 42, -10.8, 41.7, 1, 43.57, 29.56, 41.97, -13.6, 41.7, 1, 44.25, 27.16, 41.93, -15.8, 41.6, 1, 44.3, 24.67, 41.93, -16.2, 41.6, 1,
  43.98, 22.19, 41.92, -14.2, 41.6, 1, 43.35, 19.77, 41.95, -10, 41.6, 1, 42.52, 17.4, 41.98, -4.6, 41.7, 1, 41.66, 15.05, 41.97, 0.3, 41.7, 1,
  40.85, 12.69, 41.81, 3.5, 41.5, 1, 40.07, 10.33, 41.49, 4.9, 41.2, 1, 39.3, 7.97, 41.14, 5.4, 40.8, 1, 38.54, 5.62, 40.78, 5.7, 40.5, 1,
  37.82, 3.24, 40.47, 6.3, 40.2, 1, 37.2, 0.82, 40.29, 7.2, 40, 1, 36.78, -1.65, 40.24, 8.1, 39.9, 1, 36.62, -4.14, 40.23, 8.1, 39.9, 0,
  36.71, -6.64, 40.24, 6.7, 39.9, 0, 36.94, -9.14, 40.26, 4.9, 40, 0, 37.2, -11.63, 40.28, 4.5, 40, 0, 37.47, -14.12, 40.3, 5.8, 40, 0, 37.88, -16.58, 40.32, 6.8, 40, 0,
  38.5, -19.01, 40.34, 6.1, 40, 0, 39.3, -21.38, 40.36, 3.6, 40.1, 0, 40.16, -23.73, 40.39, 0.3, 40.1, 0, 41.02, -26.08, 40.46, -3, 40.2, 0,
  41.83, -28.45, 40.6, -6.3, 40.3, 0, 42.49, -30.85, 40.78, -9.7, 40.5, 0, 42.95, -33.31, 40.96, -12.4, 40.7, 0, 43.09, -35.79, 41.16, -13.7, 40.9, 0,
  42.61, -38.22, 41.4, -14, 41.1, 0, 40.9, -39.9, 41.68, -14, 41.4, 0, 38.48, -39.95, 41.93, -14, 41.6, 0, 36.29, -38.79, 42.1, -13.8, 41.8, 0,
  34.61, -36.96, 42.22, -12.7, 41.9, 0, 33.45, -34.75, 42.33, -10.1, 42, 0, 32.63, -32.39, 42.44, -7, 42.1, 0, 31.98, -29.97, 42.53, -5, 42.2, 0,
  31.38, -27.55, 42.69, -3.8, 42.4, 1, 30.75, -25.16, 43.1, -2.4, 42.7, 1, 30.11, -22.8, 43.63, -0.5, 43.1, 1, 29.52, -20.42, 44.12, 0.9, 43.7, 1,
  28.99, -18.06, 44.77, 1.7, 44.5, 1, 28.49, -15.74, 45.58, 2.3, 44.9, 1, 27.98, -13.45, 46.45, 2.9, 45.3, 1, 27.45, -11.18, 47.36, 3.2, 44.2, 1,
  26.93, -8.91, 48.29, 3.2, 43.6, 1, 26.44, -6.63, 49.2, 3.2, 43.3, 1, 26, -4.33, 50.09, 3.2, 43, 1, 25.56, -2, 50.87, 2.7, 50.1, 1, 25.09, 0.4, 51.41, 1.1, 50.8, 1,
  24.56, 2.84, 51.56, -1.4, 50.8, 1, 24.01, 5.27, 51.39, -3.8, 51, 1, 23.47, 7.69, 51.04, -5, 50.6, 1, 22.95, 10.1, 50.62, -4.7, 50.2, 1,
  22.43, 12.51, 50.15, -3.8, 49.6, 1, 21.94, 14.91, 49.65, -3.8, 49.2, 1, 21.7, 17.34, 49.13, -5.3, 48.7, 1, 22.05, 19.76, 48.64, -7.5, 48.1, 1,
  23.16, 21.93, 48.16, -8.1, 47.5, 1, 24.95, 23.57, 47.69, -5.8, 44.4, 1, 27.24, 24.4, 47.2, -2.1, 43.2, 1, 29.66, 24.18, 46.74, 0.7, 46.4, 1,
  31.75, 22.9, 46.44, 1.7, 46, 1, 33.08, 20.84, 46.18, 1.3, 45.6, 1, 33.49, 18.42, 45.78, 0.2, 45.4, 1, 33.25, 15.98, 45.3, -1, 44.9, 1,
  32.62, 13.62, 44.77, -1.6, 44.4, 1, 31.82, 11.31, 44.23, -1.6, 43.6, 1, 31.02, 8.99, 43.71, -1.3, 43.2, 1, 30.27, 6.65, 43.23, -0.7, 42.9, 1,
  29.56, 4.29, 42.81, -0, 42.5, 1, 28.91, 1.89, 42.51, 0.6, 42.2, 1, 28.32, -0.54, 42.43, 0.9, 42.1, 1, 27.76, -2.98, 42.5, 0.7, 42.2, 1,
  27.23, -5.41, 42.76, 0.4, 42.5, 1, 26.73, -7.8, 43.3, 0, 43, 1, 26.21, -10.13, 44.07, -0.5, 43.6, 1, 25.62, -12.42, 44.89, -0.7, 44.3, 1,
  24.96, -14.74, 45.55, -0.3, 45.2, 1, 24.28, -17.12, 45.89, 0.4, 45.6, 1, 23.65, -19.54, 45.94, -0.3, 45.6, 1, 22.97, -21.95, 45.83, -3.6, 45.5, 1,
  22, -24.25, 45.67, -9.6, 43.1, 1, 20.51, -26.24, 45.47, -16.3, 42.3, 1, 18.48, -27.67, 45.29, -21.4, 41.8, 1, 16.07, -28.22, 45.18, -24.3, 41.4, 1,
  13.65, -27.72, 44.99, -25.7, 41.2, 1, 11.64, -26.28, 44.77, -26.5, 44.3, 1, 10.32, -24.19, 44.61, -27.1, 44.3, 1, 9.9, -21.75, 44.43, -27.6, 44.1, 1,
  10.46, -19.35, 44.28, -27.9, 43.9, 1, 11.9, -17.33, 44.21, -28, 43.7, 1, 14.01, -16.03, 44.1, -27.9, 43.5, 1, 16.45, -15.61, 43.95, -27.5, 43.4, 1,
  18.91, -16.02, 43.81, -25.6, 43.5, 0, 21.12, -17.14, 43.7, -21.9, 43.4, 0, 22.78, -18.97, 43.56, -17.6, 43.3, 0, 23.51, -21.33, 43.38, -15, 43.1, 0,
  23.39, -23.79, 43.07, -14.4, 42.8, 1, 22.69, -26.15, 42.62, -14.5, 42.3, 1, 21.44, -28.26, 42.21, -14, 41.9, 1, 19.57, -29.87, 41.92, -12.4, 41.6, 1,
  17.24, -30.68, 41.6, -9.8, 41.3, 1, 14.76, -30.73, 41.35, -7.4, 41, 1, 12.33, -30.22, 41.17, -5.8, 40.9, 1, 10.09, -29.14, 41.04, -5.4, 40.7, 0,
  8.42, -27.32, 40.91, -6.6, 40.6, 0, 7.55, -24.99, 40.77, -9.3, 40.5, 0, 7.3, -22.51, 40.64, -11.8, 40.3, 0, 7.44, -20.02, 40.52, -11.9, 40.2, 0,
  7.84, -17.55, 40.42, -9.3, 40.1, 0, 8.41, -15.11, 40.33, -5.8, 40, 0, 9.03, -12.69, 40.25, -3.6, 39.9, 0, 9.63, -10.26, 40.19, -3.1, 39.9, 0,
  10.13, -7.8, 40.25, -3.5, 39.9, 1, 10.49, -5.35, 40.58, -4, 40.3, 1, 10.79, -2.94, 41.17, -4.2, 40.7, 1, 11.13, -0.53, 41.77, -3.6, 41.3, 1,
  11.54, 1.91, 42.15, -2, 41.8, 1, 11.93, 4.38, 42.28, -0.3, 42, 1, 12.17, 6.87, 42.29, 0.6, 42, 1, 12.27, 9.37, 42.25, 0.4, 41.9, 1, 12.29, 11.86, 42.06, -0.4, 41.8, 1,
  12.3, 14.33, 41.64, -0.4, 41.3, 0, 12.37, 16.79, 41.2, 0.6, 40.9, 0, 12.5, 19.28, 40.93, 2.3, 40.6, 0, 12.59, 21.78, 40.75, 3.3, 40.5, 0,
  12.57, 24.27, 40.6, 2.7, 40.3, 0, 12.46, 26.77, 40.45, 1.5, 40.2, 0, 12.33, 29.27, 40.34, 1.1, 40, 0, 12.28, 31.77, 40.31, 1.5, 40, 1,
  12.36, 34.27, 40.43, 2.3, 40.1, 1, 12.6, 36.75, 40.67, 3.1, 40.4, 1, 12.78, 39.23, 40.96, 4.2, 40.7, 1, 12.48, 41.69, 41.23, 6, 40.9, 1,
  11.38, 43.9, 41.45, 8.7, 41, 1, 9.5, 45.51, 41.65, 11.4, 41, 1, 7.14, 46.23, 41.81, 13.2, 40.9, 1, 4.7, 45.87, 41.66, 12.7, 40.9, 1, 2.7, 44.47, 41.32, 9.4, 41, 1,
  1.48, 42.31, 41.14, 5.1, 40.8, 1, 0.95, 39.87, 41.11, 2.1, 40.8, 0, 0.74, 37.38, 41.16, 0.7, 40.9, 0, 0.62, 34.88, 41.31, 0.2, 41, 0, 0.54, 32.39, 41.54, 0.1, 41.2, 0,
  0.45, 29.9, 41.78, 0, 41.5, 0, 0.36, 27.41, 42.02, 0, 41.7, 0, 0.28, 24.92, 42.27, -0, 42, 0, 0.19, 22.43, 42.51, -0, 42.2, 0, 0.1, 19.94, 42.75, -0, 42.5, 0,
  0.01, 17.45, 43, -0, 42.7, 0, -0.08, 14.96, 43.24, 0, 42.9, 0, -0.18, 12.47, 43.48, 0, 43.2, 0, -0.27, 9.98, 43.73, 0, 43.4, 0, -0.36, 7.49, 43.97, 0, 43.7, 0,
  -0.43, 5, 44.21, -0.1, 43.9, 0, -0.48, 2.5, 44.46, -0.7, 44.2, 0, -0.53, 0.01, 44.7, -2.5, 44.4, 0, -0.57, -2.48, 44.94, -5, 44.6, 0, -0.57, -4.97, 45.17, -7, 44.9, 0,
  -0.49, -7.47, 45.32, -7.5, 45, 1, -0.33, -9.97, 45.34, -6.8, 45, 1, -0.17, -12.47, 45.32, -5.8, 44.8, 1, -0.07, -14.96, 45.41, -5.1, 44.8, 1,
  -0.03, -17.45, 45.69, -4.5, 45.2, 1, -0, -19.91, 46.15, -3.6, 45.5, 1, 0.02, -22.37, 46.64, -2.3, 46.1, 1, 0.06, -24.85, 46.91, -1.5, 46.6, 1,
  0.13, -27.35, 46.83, -1.9, 46.5, 1, 0.18, -29.83, 46.48, -4.6, 46, 1, 0.05, -32.28, 46.02, -9.5, 45.4, 1, -0.53, -34.66, 45.54, -14.9, 44.6, 1,
  -1.7, -36.8, 45.05, -18.9, 44.3, 1, -3.51, -38.44, 44.59, -21, 44, 1, -5.77, -39.43, 44.21, -22.3, 43.5, 1, -8.23, -39.66, 43.88, -22.6, 42.6, 1,
  -10.62, -39.11, 43.47, -20.3, 42.7, 1, -12.64, -37.76, 42.92, -15.5, 42.4, 1, -14.29, -35.98, 42.33, -9.8, 41.7, 1, -15.8, -34.06, 41.78, -5.3, 41.3, 1,
  -17.29, -32.11, 41.28, -2.3, 41, 1, -18.79, -30.16, 40.85, -0.6, 40.5, 1, -20.31, -28.19, 40.49, 0.4, 40.2, 1, -21.82, -26.21, 40.27, 0.6, 40, 1,
  -23.32, -24.21, 40.24, 0.4, 39.9, 1, -24.82, -22.21, 40.34, -0.2, 40, 1, -26.32, -20.21, 40.48, -1, 40.2, 1, -27.77, -18.17, 40.61, -2.3, 40.3, 1,
  -29.08, -16.04, 40.7, -3.9, 40.4, 1, -30.13, -13.77, 40.77, -4.8, 40.5, 1, -30.74, -11.35, 40.79, -3.4, 40.5, 1, -30.66, -8.87, 40.8, 1.3, 40.5, 1,
  -29.62, -6.62, 40.91, 7.2, 40.6, 1, -27.62, -5.2, 41.14, 9.8, 40.8, 0, -25.2, -4.79, 41.46, 6.2, 41.2, 0, -22.83, -5.42, 41.81, -1.5, 41.5, 0,
  -20.85, -6.89, 42.14, -6.6, 41.8, 0, -19.47, -8.94, 42.45, -6.1, 42.2, 0, -18.63, -11.27, 42.74, -3.4, 42.4, 0, -18.26, -13.73, 42.98, -1.5, 42.3, 0,
  -18.31, -16.22, 43.15, -0.6, 41.8, 1, -18.63, -18.7, 43.3, 0, 41.6, 1, -19.08, -21.16, 43.44, 0.7, 41.4, 1, -19.61, -23.6, 43.6, 1.8, 40.8, 1,
  -20.18, -26.03, 43.76, 3.1, 40.3, 1, -20.69, -28.48, 43.91, 4, 40.5, 1, -21.01, -30.96, 44.01, 3.9, 40.9, 1, -21.09, -33.46, 43.97, 2.8, 41.7, 1,
  -21, -35.95, 43.79, 1.6, 41.9, 1, -20.8, -38.43, 43.5, 1.7, 42.1, 1, -20.42, -40.88, 43.17, 3.8, 42.8, 1, -19.54, -43.18, 42.79, 7.6, 42.4, 1,
  -18, -45.09, 42.4, 12, 40.5, 1, -15.91, -46.37, 42, 15.1, 40.2, 1, -13.54, -47.07, 41.63, 15.4, 40, 1, -11.06, -47.19, 41.34, 12.4, 40, 1,
  -8.61, -46.84, 41.02, 7.5, 40, 1, -6.21, -46.2, 40.68, 2.8, 40.1, 1, -3.84, -45.45, 40.38, 0, 40.1, 1, -1.47, -44.66, 40.22, -0.9, 39.9, 1,
  0.89, -43.84, 40.25, -1, 40, 1, 3.23, -42.97, 40.48, -1.1, 40.2, 1, 5.56, -42.08, 40.74, -0.9, 40.4, 1, 7.92, -41.3, 40.98, -0.1, 40.7, 1,
  10.36, -40.81, 41.24, 1.1, 40.9, 1, 12.83, -40.91, 41.53, 2.4, 41.1, 1, 15.15, -41.75, 41.82, 3.5, 41.1, 1, 17.03, -43.36, 42.05, 4, 41.1, 1,
  18.37, -45.46, 42.21, 4.1, 41.3, 1, 19.17, -47.82, 42.27, 4.3, 41.1, 1, 19.67, -50.28, 42.26, 4.5, 40.9, 1, 20.1, -52.74, 42.23, 4.8, 41.3, 1,
  20.63, -55.19, 42.2, 5, 41.9, 1, 21.32, -57.59, 42.18, 5.2, 41.5, 1, 22.13, -59.96, 42.15, 5.8, 41.8, 1, 22.99, -62.31, 42.1, 6.6, 41.8, 1,
  23.76, -64.69, 42.04, 7.1, 41.7, 1, 24.2, -67.15, 41.98, 6.7, 41.7, 1, 24.02, -69.63, 41.87, 5.1, 41.6, 1, 22.99, -71.89, 41.72, 3.1, 41.4, 1,
  21.26, -73.67, 41.63, 1.9, 41.3, 1, 18.95, -74.53, 41.65, 1.3, 41.3, 1, 16.49, -74.25, 41.67, 0.9, 40, 1, 14.31, -73.05, 41.61, 0.2, 39.4, 1,
  12.51, -71.33, 41.57, -0.5, 39.6, 1, 11.04, -69.3, 41.55, -1, 39.9, 1, 9.58, -67.27, 41.54, -1, 41, 1, 7.76, -65.57, 41.68, -0.9, 41.2, 1,
  5.63, -64.28, 41.94, -1, 41.5, 1, 3.41, -63.14, 42.07, -1.3, 41.8, 1, 1.18, -62.01, 42.04, -1.7, 41.7, 1, -1.05, -60.86, 42, -1.3, 41.7, 1,
  -3.27, -59.71, 41.95, 1.2, 41.7, 1, -5.48, -58.53, 41.89, 5.4, 41.6, 1, -7.7, -57.37, 41.76, 8, 41.5, 1, -10.05, -56.56, 41.57, 5.7, 41.2, 1,
  -12.53, -56.32, 41.37, 1, 41.1, 1, -15, -56.07, 41.15, -1.7, 40.8, 1,
]

/** The rock's measured surface, 0.5 m apart, rows from south to north. */
const RELIEF: Relief = {
  x0: -37.75, y0: -59.75, step: 0.5, nx: 180, ny: 220, base: 38.5, q: 0.15,
  b64: [
    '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',
  ].join(''),
}

// --------------------------------------------------------------- track ----
const SUB = 5, N = ROWS.length / 6, row = (i: number) => ROWS.slice((i % N) * 6, (i % N) * 6 + 6)
const F = measured(Array.from({ length: N }, (_, i) => row(i).slice(0, 4)).flat(), [0, 0, DATUM], SUB)
const open = F.map((_, k) => row(Math.floor(k / SUB))[5] === 1 && row(Math.ceil(k / SUB))[5] === 1)
const groundAt = F.map((_, k) => { const u = (k % SUB) / SUB, i = Math.floor(k / SUB); return row(i)[4] * (1 - u) + row(i + 1)[4] * u - DATUM })
const total = F[F.length - 1].s + Math.hypot(...sub(F[0].p, F[F.length - 1].p))
const at = (s: number) => F.reduce((b, f, i) => (Math.abs(f.s - s) < Math.abs(F[b].s - s) ? i : b), 0)
const on = (f: TrackFrame, l: number, u: number, t = 0): V3 => add(f.p, add(add(mul(f.left, l), mul(f.up, u)), mul(f.t, t)))
/** Lifts, crests and brakes, m along the track. */
const PLACE = { lift1: 42, crest1: 80.5, lift2: 295.5, crest2: 326.5, lift3: 556, crest3: 621, brakes: 756, start: 835 }
/** Head lost per metre: a + b x head. */
const LOSSES: P2 = [0.012, 0.0012]

/** Runs of frames that are drawn: the open track, and `deep` metres of each tunnel behind its mouth. */
function runs(deep: number): number[][] {
  const n = F.length, show = F.map((_, i) => { for (let k = -Math.ceil(deep * 2); k <= deep * 2; k++) if (open[(i + k + n) % n]) return true; return false })
  const out: number[][] = [], from = show.indexOf(false)
  let run: number[] = []
  for (let k = 0; k <= n; k++) { const i = (from + k) % n; if (show[i] && k < n) run.push(i); else { if (run.length > 3) out.push(run); run = [] } }
  return out
}
/** Thins a run: a frame every `step` m, or where the track turns or rolls by `deg`. */
function thin(run: number[], step: number, deg: number): TrackFrame[] {
  const c = Math.cos((deg * Math.PI) / 180), keep = [F[run[0]]]
  for (const i of run) { const f = F[i], l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > step || dot(f.t, l.t) < c || dot(f.up, l.up) < c) keep.push(f) }
  const end = F[run[run.length - 1]]
  if (keep[keep.length - 1] !== end) keep.push(end)
  return keep
}
/** Sweeps a strip of the track's section: from (l0, u0) to (l1, u1), facing (nl, nu). */
function strip(p: Part, K: TrackFrame[], a: P2, b: P2, n: P2) {
  for (let i = 0; i + 1 < K.length; i++) {
    const f = K[i], g = K[i + 1], d = (q: TrackFrame) => unit(add(mul(q.left, n[0]), mul(q.up, n[1]))), A = on(f, ...a), B = on(f, ...b), C = on(g, ...b), D = on(g, ...a)
    p.tri(A, B, C, undefined, undefined, undefined, [d(f), d(f), d(g)]); p.tri(A, C, D, undefined, undefined, undefined, [d(f), d(g), d(g)])
  }
}
const free = clearOf(F, { hw: 0.95, hi: 2.35, w: 1.9, depth: 0.45 })

const GAUGE = 1.0
function fineTrack(rail: Part, timber: Part) {
  for (const run of runs(4)) {
    const K = thin(run, 6, 8)
    for (const sg of [1, -1]) {
      const c = (sg * GAUGE) / 2, r = 0.075, R: P2[] = [[c + r, -r], [c, 0], [c - r, -r], [c, -2 * r]]
      R.forEach((q, k) => { const w = R[(k + 1) % 4]; strip(rail, K, q, w, [(q[0] + w[0]) / 2 - c, (q[1] + w[1]) / 2 + r]) })
    }
    let d = 0
    for (let k = 1; k < run.length; k++) {
      const f = F[run[k]]
      d += Math.hypot(...sub(f.p, F[run[k - 1]].p))
      if (d < 1.1) continue
      d = 0
      const w = 0.98, h = 0.11, t = -0.15, b = -0.36, q = (l: number, u: number, x: number) => on(f, l, u, x)
      poly(timber, [q(w, t, h), q(-w, t, h), q(-w, t, -h), q(w, t, -h)], f.up)
      for (const s of [1, -1]) poly(timber, [q(w, t, s * h), q(-w, t, s * h), q(-w, b, s * h), q(w, b, s * h)], mul(f.t, s))
    }
  }
}
function lowTrack(rail: Part, timber: Part) {
  for (const run of runs(3)) {
    const K = thin(run, 16, 17)
    strip(timber, K, [1.15, -0.05], [-1.15, -0.05], [0, 1])
    strip(rail, K, [0.62, 0.03], [-0.62, 0.03], [0, 1])
    // Sides only where the track stands clear of the ground.
    for (let k = 0; k + 1 < K.length; k++) { const i = F.indexOf(K[k]); if (F[i].p[2] - groundAt[i] > 0.9) for (const s of [1, -1]) strip(timber, [K[k], K[k + 1]], [s * 1.15, -0.05], [s * 0.95, -0.6], [s, -0.2]) }
  }
}
/** The trestles: stringers under the ties, and battered bents down to the ground beside the track, each only where it stays out of the trains' way. */
function trestles(p: Part, fine: boolean) {
  let bents = 0, missed = 0
  const every = fine ? 3 : 6, r = fine ? 0.15 : 0.24, high = (i: number) => F[i].p[2] - groundAt[i]
  for (const run of runs(0)) {
    let part: number[] = []
    const parts: number[][] = []
    for (const i of run) if (high(i) > 1.1) part.push(i); else { if (part.length > 5) parts.push(part); part = [] }
    if (part.length > 5) parts.push(part)
    for (const span of parts) {
      if (fine) { const K = thin(span, 5, 7); for (const l of [0.62, -0.62]) { strip(p, K, [l + 0.14, -0.36], [l + 0.14, -0.58], [1, 0]); strip(p, K, [l - 0.14, -0.36], [l - 0.14, -0.58], [-1, 0]); strip(p, K, [l + 0.14, -0.58], [l - 0.14, -0.58], [0, -1]) } }
      let d = every
      for (let k = 1; k < span.length; k++) {
        const i = span[k], f = F[i]
        d += Math.hypot(...sub(f.p, F[span[k - 1]].p))
        if (d < every) continue
        const g = Math.max(0, groundAt[i] - 0.5), side = unit([f.left[0], f.left[1], 0]), tilt = unit([f.left[0], f.left[1], f.left[2]]), cap = on(f, 0, -0.72), h = cap[2] - g
        const feet = [1, -1].map((s) => { const a = add(cap, mul(tilt, s * 0.85)), b: V3 = [a[0] + side[0] * s * h * 0.12, a[1] + side[1] * s * h * 0.12, g]; return [a, b] as [V3, V3] })
        if (!feet.every((q) => free(q, r, i, 4))) { missed++; continue }
        d = 0; bents++
        const sides = fine ? 4 : 3
        for (const q of feet) tube(p, q, [r, r], sides)
        slab(p, cap, mul(tilt, 1.12), mul(f.t, r), mul(unit(cross(tilt, f.t)), 0.14), fine ? '' : 'aA')
        if (h > 2.2) { const [[a, b], [c, e]] = feet, m = (x: V3, y: V3, t: number) => add(x, mul(sub(y, x), t)); tube(p, [m(a, b, 0.06), m(c, e, 0.9)], [r * 0.7, r * 0.7], 3); if (fine) tube(p, [m(c, e, 0.06), m(a, b, 0.9)], [r * 0.7, r * 0.7], 3) }
      }
    }
  }
  return { bents, missed }
}

// ---------------------------------------------------------------- rock ----
/** The trains' way through the rock: its signed distance, negative inside; tunnels are cut `deep` metres in from their mouths. */
function way(deep: number, hw: number, hi: number, under: number) {
  const S = 3, grid = new Map<string, number[]>()
  for (const run of runs(deep)) for (const i of run) for (let p = -1; p <= 1; p++) for (let q = -1; q <= 1; q++) { const k = `${Math.floor(F[i].p[0] / S) + p},${Math.floor(F[i].p[1] / S) + q}`; const g = grid.get(k); if (g) g.push(i); else grid.set(k, [i]) }
  const each = (x: number, y: number, z: number) => {
    let d = 9, near = -1
    for (const i of grid.get(`${Math.floor(x / S)},${Math.floor(y / S)}`) ?? []) {
      const f = F[i], dx = x - f.p[0], dy = y - f.p[1], n = Math.hypot(f.t[0], f.t[1]), a = Math.abs(dx * f.t[0] + dy * f.t[1]) / n
      if (a > 0.75) continue
      const l = Math.abs(dx * f.t[1] - dy * f.t[0]) / n, u = z - f.p[2], v = Math.max(l - hw, u - hi + 0.35 * Math.max(0, l - hw * 0.55), -under - u)
      if (v < d) { d = v; near = i }
    }
    return { d, near }
  }
  return each
}
/** The beds of the broad lower rock, from the ground up: thickness, how far each stands out, tone (0 salmon, 1 red, 2 pale). The peaks above are columns. */
const BEDS: Bed[] = [[3.9, 0, 1], [3.1, 0.12, 0], [0.7, -0.3, 0], [0.9, 0.3, 2], [2.6, 0, 0], [0.6, -0.3, 0], [1.3, 0.25, 0], [40, 0, 0]]
/** The low model's beds: salmon rock, and on the peaks the ledges the photos show, bolder: a pale one standing out over a red one worn back. */
const BOLD: Bed[] = [[3.9, 0, 1], [13.2, 0.1, 0], [0.9, -0.3, 1], [1.2, 0.35, 2], [1.7, 0, 0], [0.9, -0.4, 1], [2.1, 0.55, 2], [4.2, 0, 0], [0.9, -0.3, 1], [40, 0.15, 2]]
/** Ledges that run through every column at one height (from the close-ups): foot and thickness. */
const LEDGES: [number, number][] = [[14.1, 0.8], [22.2, 0.9], [24, 0.9]]
/** The peak's own window: a hole through the thin fin on its north-west side. */
const WINDOW = { from: [-6, 1.8, 18.1] as V3, to: [4.5, 9.6, 18.1] as V3 }
function rock(fine: boolean, [salmon, red, pale]: Part[], dark: Part) {
  const H = heights(RELIEF, DATUM), C = pack(RELIEF, H, fine ? 11.9 : 12.9, fine ? 1.8 : 2.8, fine ? 0.9 : 2.2), style = fine ? { knob: 2.3, ledges: LEDGES, spread: [0.075, 1.7] as P2 } : { knob: 3.6, ledges: [] as P2[], spread: [0.035, 1.2] as P2 }
  const beds = fine ? BEDS : BOLD, field = columnField(C, style), clear = way(fine ? 7 : 1.5, fine ? 1.62 : 1.9, 3, fine ? 0.5 : 0.7), axis = unit(sub(WINDOW.to, WINDOW.from)), long = Math.hypot(...sub(WINDOW.to, WINDOW.from))
  const hole = (x: number, y: number, z: number) => { const q = sub([x, y, z], WINDOW.from), a = dot(q, axis), l = Math.abs(q[0] * axis[1] - q[1] * axis[0]); return Math.max(Math.hypot(l / 0.62, q[2] / 1.35) - 1, -a, a - long) }
  const o: RockOptions = {
    foot: 2.9, top: 34.5, h: fine ? 0.4 : 0.6, hz: fine ? 0.4 : 0.5, beds, smooth: fine ? 1 : 2, strength: 1, column: 3, block: fine ? 3.4 : 6, cut: fine ? 0.95 : 0.8, knob: 3, swell: 0.6, rise: [9, 14], faces: fine ? 12400 : 2300,
    bore: fine ? (x, y, z) => Math.min(clear(x, y, z).d, hole(x, y, z)) : (x, y, z) => clear(x, y, z).d, columns: fine ? field.d : (x, y, z) => field.d(x, y, z) - (z > 15.5 ? 0.9 * bedAt(BOLD, x, y, z).out : 0),
    weight: (p) => (!fine && Math.abs(clear(...p).d) < 0.6 ? 5 : p[2] < 3.6 ? 0.4 : p[2] > 17 ? (fine ? 7 : 26) : p[2] > 10 ? (fine ? 3.5 : 6) : fine ? 1 : 0.6),
  }
  // The bore is dark from a little way in, so the mouth keeps a rim of rock.
  const inside = (i: number) => (fine ? [-2, 0, 2] : [0]).every((k) => !open[(i + k + F.length) % F.length])
  let m = rockMesh(RELIEF, H, o)
  m = fine ? cutBands(m, BEDS.slice(0, 2), 3) : cutBands(m, BOLD, 15.5)
  paint(m, (c, n, P) => {
    const w = clear(...c)
    if (w.near >= 0 && Math.abs(w.d) < 0.4 && inside(w.near)) return dark
    if (!fine && c[2] > 16) { const b = bedAt(BOLD, ...c).tone; return b === 2 ? pale : b === 1 ? red : salmon }
    // Sun-bleached tops: only on the peaks, so that they stand out from the slopes.
    if (n[2] > 0.75) return c[2] > 17 ? pale : salmon
    const t = c[2] > 8.5 ? field.tone(...c) : undefined
    if (t !== undefined) return t === 2 ? (fine && c[2] > 13 ? pale : salmon) : t === 1 ? red : salmon
    if (P.reduce((s, v) => s + worn(o, ...v), 0) / 3 > 0.5 && n[2] < 0.7) return red
    const b = bedAt(BEDS, ...c).tone
    return b === 2 && fine ? pale : b === 1 ? red : salmon
  }, fine ? 52 : 115)
}

// ----------------------------------------------------------- buildings ----
/** A place set out along a wall: u along, v out to its left, z up. */
type Set = (u: number, v: number, z: number) => V3
const frame = (o: P2, a: P2): Set => { const l = Math.hypot(...a), x = a[0] / l, y = a[1] / l; return (u, v, z) => [o[0] + u * x - v * y, o[1] + u * y + v * x, z] }
const dir = (S: Set, u: number, v: number, z: number) => sub(S(u, v, z), S(0, 0, 0))
/** A box in a set-out; `skip` leaves out faces: d(own), u(p), and the ends 0, 1 (along u) and 2, 3 (along v). */
function box(p: Part, S: Set, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, skip = 'd') {
  const f = (q: V3[], n: V3) => poly(p, q, n), c = (u: number, v: number, z: number) => S(u, v, z)
  if (!skip.includes('u')) f([c(u0, v0, z1), c(u1, v0, z1), c(u1, v1, z1), c(u0, v1, z1)], [0, 0, 1])
  if (!skip.includes('d')) f([c(u0, v0, z0), c(u1, v0, z0), c(u1, v1, z0), c(u0, v1, z0)], [0, 0, -1])
  if (!skip.includes('0')) f([c(u0, v0, z0), c(u0, v1, z0), c(u0, v1, z1), c(u0, v0, z1)], dir(S, -1, 0, 0))
  if (!skip.includes('1')) f([c(u1, v0, z0), c(u1, v1, z0), c(u1, v1, z1), c(u1, v0, z1)], dir(S, 1, 0, 0))
  if (!skip.includes('2')) f([c(u0, v0, z0), c(u1, v0, z0), c(u1, v0, z1), c(u0, v0, z1)], dir(S, 0, -1, 0))
  if (!skip.includes('3')) f([c(u0, v1, z0), c(u1, v1, z0), c(u1, v1, z1), c(u0, v1, z1)], dir(S, 0, 1, 0))
}
/** One pitch of a roof, `t` thick, from (v0, z0) to (v1, z1) over u0..u1. */
function pitch(p: Part, S: Set, u0: number, u1: number, v0: number, z0: number, v1: number, z1: number, t = 0.16) {
  const q = (z: number) => [S(u0, v0, z0 + z), S(u1, v0, z0 + z), S(u1, v1, z1 + z), S(u0, v1, z1 + z)], T = q(0), B = q(-t), n = unit(cross(sub(T[1], T[0]), sub(T[3], T[0]))), up = n[2] > 0 ? n : mul(n, -1), mid = mul(add(T[0], T[2]), 0.5)
  poly(p, T, up); poly(p, B, mul(up, -1))
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(p, [T[i], T[j], B[j], B[i]], sub(mul(add(T[i], T[j]), 0.5), mid)) }
}
/** A gabled house: walls, gables and two pitches that run out `eave` past them; the ridge runs along u. */
function gable(wall: Part, roof: Part, S: Set, [u0, u1, v0, v1]: number[], z0: number, ze: number, zr: number, eave = 0.3) {
  const m = (v0 + v1) / 2, k = (zr - ze) / (m - v0)
  box(wall, S, u0, u1, v0, v1, z0, ze, 'ud')
  for (const [u, s] of [[u0, -1], [u1, 1]]) poly(wall, [S(u, v0, ze), S(u, v1, ze), S(u, m, zr)], dir(S, s, 0, 0))
  pitch(roof, S, u0 - eave, u1 + eave, v0 - eave, ze - k * eave + 0.12, m, zr + 0.12); pitch(roof, S, u0 - eave, u1 + eave, v1 + eave, ze - k * eave + 0.12, m, zr + 0.12)
}
/** A window of two lights, its panes numbered along the storey (STYLE.md, "Night"); corners counter-clockwise from outside. */
let panes = 0
const sheet = (p: Part, [a, b, c, d]: V3[]) => { const n = panes; panes += 2; p.quad(a, b, c, d, [[n, 0], [n + 2, 0], [n + 2, 1], [n, 1]]) }
const post = (p: Part, S: Set, u: number, v: number, z0: number, z1: number, r = 0.13) => box(p, S, u - r, u + r, v - r, v + r, z0, z1, 'ud')
const z = (navd: number) => navd - DATUM

/** Slab-serif capitals, 1 high: width and centre-lines; serifs are ticks at the stems' ends. */
const I0: Pt[][] = [[[0.17, 0], [0.17, 1]]], tick = (x: number, y: number, w = 0.15): Pt[] => [[x - w, y], [x + w, y]]
const bowl = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 7): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
const y0 = 0.07, y1 = 0.93
const GLYPH: Record<string, [number, Pt[][]]> = {
  A: [0.86, [[[0.14, y0], [0.43, y1], [0.72, y0]], [[0.27, 0.36], [0.59, 0.36]], tick(0.14, y0, 0.13), tick(0.72, y0, 0.13)]],
  B: [0.74, [[[0.17, y0], [0.17, y1]], [[0.05, y1], [0.4, y1], ...bowl(0.4, 0.72, 0.2, 0.21, 80, -90, 5), [0.17, 0.51]], [[0.4, 0.51], ...bowl(0.42, 0.29, 0.23, 0.22, 80, -90, 5), [0.05, y0]]]],
  C: [0.72, [bowl(0.4, 0.5, 0.3, 0.43, 48, 312)]],
  D: [0.78, [[[0.17, y0], [0.17, y1]], [[0.05, y1], [0.36, y1], ...bowl(0.36, 0.5, 0.32, 0.43, 85, -85, 7), [0.05, y0]]]],
  E: [0.68, [[[0.6, 0.76], [0.6, y1], [0.05, y1]], [[0.17, y1], [0.17, y0]], [[0.05, y0], [0.6, y0], [0.6, 0.26]], [[0.17, 0.51], [0.46, 0.51]]]],
  F: [0.64, [[[0.58, 0.76], [0.58, y1], [0.05, y1]], [[0.17, y1], [0.17, y0]], tick(0.17, y0), [[0.17, 0.51], [0.45, 0.51]]]],
  G: [0.78, [[...bowl(0.4, 0.5, 0.3, 0.43, 48, 330), [0.66, 0.42], [0.45, 0.42]]]],
  H: [0.86, [[[0.17, y0], [0.17, y1]], [[0.67, y0], [0.67, y1]], [[0.17, 0.5], [0.67, 0.5]], tick(0.17, y0, 0.13), tick(0.17, y1, 0.13), tick(0.67, y0, 0.13), tick(0.67, y1, 0.13)]],
  I: [0.36, [...I0.map((q) => q.map(([x, y]) => [x, y ? y1 : y0] as Pt)), tick(0.17, y0, 0.14), tick(0.17, y1, 0.14)]],
  L: [0.64, [[[0.17, y1], [0.17, y0]], tick(0.17, y1), [[0.05, y0], [0.57, y0], [0.57, 0.28]]]],
  M: [1.0, [[[0.17, y0], [0.17, y1], [0.5, 0.35], [0.82, y1], [0.82, y0]], tick(0.17, y0, 0.13), tick(0.82, y0, 0.13)]],
  N: [0.86, [[[0.17, y0], [0.17, y1], [0.67, y0], [0.67, y1]], tick(0.17, y0, 0.13), tick(0.67, y1, 0.13)]],
  O: [0.8, [[...bowl(0.4, 0.5, 0.31, 0.43, 0, 330, 11), [0.71, 0.5]]]],
  P: [0.7, [[[0.17, y0], [0.17, y1]], tick(0.17, y0), [[0.05, y1], [0.4, y1], ...bowl(0.4, 0.69, 0.22, 0.24, 80, -90, 5), [0.17, 0.45]]]],
  R: [0.8, [[[0.17, y0], [0.17, y1]], tick(0.17, y0, 0.12), [[0.05, y1], [0.4, y1], ...bowl(0.4, 0.71, 0.21, 0.22, 80, -90, 5), [0.17, 0.49]], [[0.42, 0.49], [0.62, y0], [0.76, y0]]]],
  S: [0.66, [[...bowl(0.33, 0.71, 0.24, 0.22, 35, 250, 6), ...bowl(0.33, 0.29, 0.25, 0.22, 80, -145, 6)]]],
  T: [0.74, [[[0.05, 0.74], [0.05, y1], [0.67, y1], [0.67, 0.74]], [[0.36, y1], [0.36, y0]], tick(0.36, y0)]],
  U: [0.82, [[[0.16, y1], [0.16, 0.35], ...bowl(0.4, 0.35, 0.24, 0.28, 180, 360, 6), [0.64, y1]], tick(0.16, y1, 0.13), tick(0.64, y1, 0.13)]],
  Y: [0.8, [[[0.13, y1], [0.4, 0.48], [0.67, y1]], [[0.4, 0.48], [0.4, y0]], tick(0.4, y0)]],
}
/** Letters a line set to `width`, its foot at (u, z), read from the side v runs away from; `first` is how much taller a word's first letter stands. */
function line(p: Part, S: Set, text: string, u0: number, width: number, z0: number, h: number, v: number, weight: number, flat: boolean, first = 1, arch = 0, coarse = false) {
  const words = text.split(' '), adv = (c: string, i: number) => GLYPH[c][0] * (i ? 1 : first), gap = 0.42
  const units = words.reduce((s, w) => s + [...w].reduce((a, c, i) => a + adv(c, i), 0), 0) + gap * (words.length - 1), k = width / units
  let x = 0
  for (const w of words) {
    ;[...w].forEach((c, i) => {
      const paths = coarse ? GLYPH[c][1].filter((l) => l.length > 2 || l[0][1] !== l[1][1] || (l[0][1] !== y0 && l[0][1] !== y1)).map((l) => (l.length > 6 ? l.filter((_, k) => k % 2 === 0 || k === l.length - 1) : l)) : GLYPH[c][1], q = i ? 1 : first, x0 = x
      strokes(p, paths, { width: weight, depth: 1, flat, place: (a, b, d) => { const u = u0 + (x0 + a * q) * k, m = (u - u0 - width / 2) / (width / 2); return S(u, v - 0.03 - d * 0.04, z0 + b * h * q - arch * m * m) } })
      x += adv(c, i)
    })
    x += gap
  }
}

export interface Paints { wood: Part; roof: Part; pale: Part; rail: Part; orange: Part; green: Part; red: Part; dark: Part; window: Part; lamp: Part }
const lantern = (P: Paints, S: Set, u: number, v: number, zz: number) => { box(P.lamp, S, u - 0.1, u + 0.1, v - 0.1, v + 0.1, zz, zz + 0.26, ''); box(P.dark, S, u - 0.14, u + 0.14, v - 0.14, v + 0.14, zz + 0.26, zz + 0.36, '') }

/** The station: its axes run along the platforms, south-east, from its west corner. */
const STATION = frame([-13.9, -59.5], [0.885, -0.466])
function station(P: Paints, fine: boolean) {
  const S = STATION, deck = z(42.35), { wood, roof } = P
  // The platform between the two tracks, and the ones outside them.
  box(wood, S, 0.3, 3.2, -0.9, 2.6, 0, deck, 'd1'); box(wood, S, 3.2, 21, -0.9, 3.6, 0, deck); box(wood, S, 4, 20.5, 5.9, 8.9, 0, deck); box(wood, S, 2, 21, -5.2, -2.95, 0, deck)
  // The company's house: a clerestory over a broad lower roof, the name board on its south-west side.
  gable(wood, roof, S, [4, 9.3, -0.9, 2.9], z(45.8), z(47.15), z(48.15), 0.35)
  pitch(roof, S, 3.6, 9.8, -4.6, z(44.55), -0.9, z(45.75)); pitch(roof, S, 3.6, 9.8, 5.3, z(44.5), 2.9, z(46.55))
  box(wood, S, 4.6, 9, 0.6, 2.4, deck, z(45.9), 'ud')
  // The west wing's roof climbs towards the house; the middle one is a low gable; the last house stands across, with a tin lean-to.
  pitch(roof, frame([S(-1.4, 0.2, 0)[0], S(-1.4, 0.2, 0)[1]], [0.466, 0.885]), 0, 4.2, -5, z(46.35), 0, z(45.1))
  pitch(roof, S, 9.8, 13.6, -1.6, z(44.75), 1.5, z(46.7)); pitch(roof, S, 9.8, 13.6, 4.6, z(45), 1.5, z(46.7))
  const E = frame([S(17, 0, 0)[0], S(17, 0, 0)[1]], [0.466, 0.885])
  gable(wood, roof, E, [-0.3, 3.4, -2.3, 2.3], z(44.3), z(44.55), z(46.45), 0.4)
  box(wood, E, 0.4, 3.3, -2.2, 0.6, deck, z(44.4), 'ud')
  pitch(P.rail, S, 19.3, 22.8, 0.3, z(43.85), 3.4, z(43.85), 0.1)
  // Roofs of the outer platforms.
  pitch(roof, S, 11, 15, 5.9, z(44.35), 8.7, z(44)); pitch(roof, S, 16.8, 20.4, -5.6, z(44.95), -2.9, z(44.6))
  const posts: P2[] = [[0.5, 0], [0.5, 2.2], [2.2, 2.7], [3.9, -4.2], [6.7, -4.2], [9.5, -4.2], [3.9, 3.4], [9.5, 3.4], [13.3, -0.7], [13.3, 3.4], [14.9, -0.1], [19.1, -0.1], [19.1, 3.4]]
  for (const [u, v] of fine ? posts : posts.filter((_, i) => i % 2)) post(wood, S, u, v, deck, z(v < -3 ? 44.35 : u < 1 ? 45 : 44.7), fine ? 0.14 : 0.2)
  for (const [u, v] of [[11.4, 8.3], [14.6, 8.3], [17.2, -5.2], [20, -5.2]] as P2[]) post(wood, S, u, v, deck, z(44.1), fine ? 0.14 : 0.2)
  if (fine) {
    for (const [u, v] of [[8.6, 3.2], [2.2, 3.1]] as P2[]) lantern(P, S, u, v, z(43.9))
    // Louvres in the gables, the skylight, the railings.
    box(P.dark, E, -0.36, -0.3, -0.4, 0.4, z(44.9), z(45.7), '1d')
    sheet(P.window, [E(1.6, 1.9, z(45.13)), E(1.6, 1.05, z(45.85)), E(2.9, 1.05, z(45.85)), E(2.9, 1.9, z(45.13))])
    for (const [u0, u1, v] of [[4.2, 20.3, 8.8], [2.2, 20.8, -5.1]]) { for (let u = u0; u <= u1; u += (u1 - u0) / 8) post(wood, S, u, v, deck, deck + 1.05, 0.07); for (const q of [0.55, 1]) box(wood, S, u0, u1, v - 0.05, v + 0.05, deck + q - 0.05, deck + q + 0.05, '01') }
  }
  // Two stove-pipes.
  tube(P.pale, [S(6.4, 1.4, z(48)), S(6.4, 1.4, z(50.6))], [0.17, 0.17], fine ? 7 : 4, true)
  tube(P.rail, [S(8.9, 1.2, z(47.9)), S(8.9, 1.2, z(49.9))], [0.13, 0.13], fine ? 6 : 3, true)
  // BIG THUNDER MOUNTAIN RAILROAD on its board.
  const vb = -1.35
  box(wood, S, 3.85, 9.55, vb, vb + 0.16, z(45.7), z(46.75), 'd3')
  line(fine ? P.orange : P.pale, S, 'BIG THUNDER MOUNTAIN RAILROAD', 4.1, 5.2, z(45.93), 0.44, vb, fine ? 0.15 : 0.2, true, 1.25, 0, !fine)
  if (fine) for (const u of [4.4, 6.5, 8.6]) lantern(P, S, u, vb - 0.35, z(45.62))
}

/** The gate of the queue: a roof on posts and, beside it, the sign on its beam. */
function gate(P: Paints, fine: boolean) {
  const S = frame([-10.6, -84.8], [0.92, -0.4]), g = 0
  for (const [u, v] of [[0.2, 0], [0.2, 3.6], [4.6, 0], [4.6, 3.6]] as P2[]) post(P.wood, S, u, v, g, z(44), fine ? 0.13 : 0.2)
  pitch(P.roof, S, -0.3, 5.1, -0.4, z(44), 1.8, z(44.6)); pitch(P.roof, S, -0.3, 5.1, 4, z(44), 1.8, z(44.6))
  const u0 = 5.6, u1 = 8.8, r = 0.13
  post(P.wood, S, u0 - 0.3, 0, g, z(44.3), 0.17); box(P.wood, S, u0 - 0.6, u1 + 0.4, -0.13, 0.13, z(43.9), z(44.25), '')
  post(P.wood, S, u1 + 0.3, 0, g, z(44.3), 0.17)
  box(P.dark, S, u0, u1, -0.3, -0.14, z(42.6), z(44.3), ''); if (fine) for (const q of [42.7, 44.15]) box(P.green, S, u0 + r, u1 - r, -0.34, -0.3, z(q), z(q) + 0.05, '3')
  line(P.pale, S, 'BIG THUNDER', u0 + 0.28, u1 - u0 - 0.56, z(43.42), 0.52, -0.3, 0.2, !fine, 1.25, 0, !fine)
  if (fine) line(P.pale, S, 'MOUNTAIN RAILROAD', u0 + 0.28, u1 - u0 - 0.56, z(42.88), 0.34, -0.3, 0.2, true, 1.15)
  if (fine) for (const u of [6.4, 8]) { tube(P.dark, [S(u, -0.2, z(44.3)), S(u, -0.2, z(44.95)), S(u, -0.5, z(45.15)), S(u, -0.75, z(44.95))], [0.04, 0.04, 0.04, 0.24], 5); box(P.lamp, S, u - 0.09, u + 0.09, -0.84, -0.66, z(44.86), z(44.95), '') }
}

/** Rainbow Ridge: each front's two ends as the visitor sees them (left, right), how deep the house is, its ground and its top. */
type House = { a: P2; b: P2; deep: number; g: number; top: number }
const HOUSE: Record<string, House> = {
  saloon: { a: [23.7, -52.8], b: [25.1, -55.2], deep: 3.1, g: 43.5, top: 47.9 }, assay: { a: [23.7, -50.2], b: [24.9, -52.3], deep: 2.2, g: 42.9, top: 46.9 },
  hotel: { a: [19.4, -41.6], b: [20.2, -43.4], deep: 1.6, g: 42.4, top: 46.1 }, epitaph: { a: [20.2, -43.5], b: [21.5, -44.7], deep: 1.3, g: 42.6, top: 45.4 },
  nugget: { a: [26.1, -61.1], b: [26.6, -63.6], deep: 1.6, g: 42.2, top: 45.7 }, store: { a: [26.4, -63.8], b: [28.2, -66.1], deep: 1.8, g: 42.1, top: 45 },
  barber: { a: [28.7, -57.3], b: [28.8, -59.2], deep: 1.9, g: 43.6, top: 46.2 }, dorado: { a: [28.8, -59.3], b: [29, -60.9], deep: 1.8, g: 43.5, top: 46.6 }, back: { a: [28.7, -61.7], b: [30.2, -63.5], deep: 1.9, g: 42.9, top: 45.9 },
}
function town(P: Paints, fine: boolean) {
  const small = (p: Part, S: Set, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, skip = 'd') => { if (fine) box(p, S, u0, u1, v0, v1, z0, z1, skip) }
  const face = P.orange, set = (h: House): [Set, number] => [frame(h.a, [h.b[0] - h.a[0], h.b[1] - h.a[1]]), Math.hypot(h.b[0] - h.a[0], h.b[1] - h.a[1])]
  // Fronts face v < 0, towards the track.
  const pane = (S: Set, u: number, w: number, z0: number, h: number, v = 0) => { if (fine) { sheet(P.window, [S(u, v - 0.05, z0), S(u + w, v - 0.05, z0), S(u + w, v - 0.05, z0 + h), S(u, v - 0.05, z0 + h)]); for (const [a, b, c, d] of [[u - 0.06, u + w + 0.06, z0 - 0.07, z0], [u - 0.06, u + w + 0.06, z0 + h, z0 + h + 0.08], [u + w / 2 - 0.03, u + w / 2 + 0.03, z0, z0 + h]]) box(P.wood, S, a, b, v - 0.1, v, c, d, '3') } }
  const front = (h: House, wall: Part, side: Part, roof = P.roof) => { const [S, w] = set(h), g = 0, t = z(h.top); box(wall, S, 0, w, -0.02, 0.16, g, t, fine ? 'd' : 'd013'); box(side, S, 0.08, w - 0.08, 0.16, h.deep, g, t - 1, 'ud2'); pitch(roof, S, 0, w, 0.1, t - 0.75, h.deep + 0.15, t - 1.15); return { S, w, g: z(h.g), t } }
  { const { S, w, g, t } = front(HOUSE.saloon, face, P.wood)
    small(P.wood, S, -0.1, w + 0.1, -0.16, 0, t, t + 0.2, ''); pane(S, 0.25, 0.6, g + 1, 1); pane(S, w - 0.85, 0.6, g + 1, 1); small(P.red, S, w / 2 - 0.32, w / 2 + 0.32, -0.05, 0, g + 0.7, g + 1.75, '3d')
    box(P.wood, S, 0.3, w + 0.6, -1.3, 0, 0, g + 0.25, 'd3')
    if (fine) { line(P.red, S, 'BIG THUNDER', 0.2, w - 0.4, t - 1.25, 0.62, 0, 0.2, true, 1.15, 0.14); line(P.red, S, 'SALOON', 0.7, w - 1.4, t - 1.62, 0.3, 0, 0.17, true); small(P.pale, S, 0.75, w - 0.75, -0.08, 0, g + 2.2, g + 2.55, '3') } }
  { const { S, w, g, t } = front(HOUSE.assay, P.pale, P.pale)
    // The curved gable over the balcony.
    const top: V3[] = [[0, 0], [0.12, 0.1], [0.28, 0.4], [0.5, 0.52], [0.72, 0.4], [0.88, 0.1], [1, 0]].map(([u, q]) => S(u * w, -0.02, t + q))
    for (const s of [0, 0.18]) poly(P.pale, top.map((q) => add(q, dir(S, 0, s, 0))), dir(S, 0, s ? 1 : -1, 0))
    if (fine) for (let i = 0; i + 1 < top.length; i++) poly(P.pale, [top[i], top[i + 1], add(top[i + 1], dir(S, 0, 0.18, 0)), add(top[i], dir(S, 0, 0.18, 0))], [0, 0, 1])
    pitch(P.roof, S, -0.05, w + 0.05, -0.85, t - 0.62, 0, t - 0.4, 0.08); box(P.green, S, 0, w, -0.8, 0, g + 1.75, g + 1.9, '3')
    for (const u of [0.08, w / 2, w - 0.08]) if (fine) post(P.green, S, u, -0.74, g + 1.9, t - 0.62, 0.06)
    for (const u of [0.4, w - 1.05]) small(P.green, S, u, u + 0.65, -0.05, 0, g, g + 1.5, '3d')
    pane(S, 0.4, 0.6, g + 2.2, 0.95); pane(S, w - 1, 0.6, g + 2.2, 0.95)
    if (fine) { small(P.green, S, 0, w, -0.8, -0.74, g + 2.35, g + 2.43, ''); for (let u = 0.25; u < w; u += 0.28) small(P.green, S, u - 0.03, u + 0.03, -0.8, -0.74, g + 1.9, g + 2.35, 'ud'); line(P.red, S, 'ASSAY OFFICE', 0.42, w - 0.84, t - 0.22, 0.3, 0, 0.18, true, 1, 0.05) } }
  { const { S, w, g, t } = front(HOUSE.hotel, P.pale, P.pale)
    small(P.wood, S, -0.1, w + 0.1, -0.14, 0.2, t, t + 0.16, ''); pitch(P.roof, S, -0.1, w + 0.1, -0.95, g + 2, 0, g + 2.15, 0.1)
    for (const u of [0.05, w - 0.05]) if (fine) post(P.wood, S, u, -0.85, 0, g + 2, 0.07)
    const arc: V3[] = Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (1 - i / 6); return S(w / 2 + (w / 2) * Math.cos(a), -0.97, g + 2.05 + 0.6 * Math.sin(a)) })
    poly(P.green, arc, dir(S, 0, -1, 0)); poly(P.green, arc, dir(S, 0, 1, 0))
    pane(S, 0.3, w - 0.6, g + 0.55, 1.05); pane(S, w / 2 - 0.27, 0.54, g + 2.75, 0.6)
    if (fine) line(P.pale, S, 'HOTEL', 0.55, w - 1.1, g + 2.12, 0.3, -0.96, 0.18, true) }
  { const { S, w, g, t } = front({ ...HOUSE.epitaph, top: HOUSE.epitaph.top - 0.9 }, face, face)
    pitch(P.roof, S, -0.1, w + 0.1, -0.25, t - 0.1, 0.8, t + 0.85); pitch(P.roof, S, -0.1, w + 0.1, 1.5, t - 0.1, 0.8, t + 0.85)
    pane(S, 0.15, 0.55, g + 0.6, 0.85); pane(S, w / 2 - 0.2, 0.4, g + 0.6, 0.85); pane(S, w - 0.7, 0.55, g + 0.6, 0.85)
    if (fine) gable(face, P.roof, frame([S(w / 2, -0.1, 0)[0], S(w / 2, -0.1, 0)[1]], [dir(S, 0, 1, 0)[0], dir(S, 0, 1, 0)[1]]), [0, 0.7, -0.3, 0.3], t + 0.05, t + 0.5, t + 0.8, 0.08) }
  { const { S, w, g, t } = front(HOUSE.nugget, P.wood, P.wood)
    for (const u of [0, w - 0.12]) small(P.red, S, u, u + 0.12, -0.12, 0, g, t, '3d'); small(P.red, S, -0.08, w + 0.08, -0.16, 0.05, t, t + 0.16, ''); box(P.red, S, 0, w, -0.12, 0, g + 1.5, g + 1.85, '3')
    pane(S, 0.25, 0.75, g + 0.55, 0.85); pane(S, w - 1, 0.75, g + 0.55, 0.85)
    if (fine) { line(P.pale, S, 'GOLD NUGGET', 0.2, w - 0.4, t - 0.72, 0.5, 0, 0.21, true, 1.1); line(P.pale, S, 'DANCE HALL', 0.3, w - 0.6, t - 1.3, 0.42, 0, 0.19, true) } }
  { const { S, w, g, t } = front(HOUSE.store, P.pale, P.pale)
    small(P.pale, S, w * 0.2, w * 0.8, -0.02, 0.16, t, t + 0.25, 'd'); small(P.pale, S, w * 0.34, w * 0.66, -0.02, 0.16, t + 0.25, t + 0.5, 'd')
    for (const u of [0.35, w - 1.05]) pane(S, u, 0.7, g + 0.6, 0.9); small(P.wood, S, w / 2 - 0.3, w / 2 + 0.3, -0.05, 0, g, g + 1.55, '3d')
    if (fine) { for (let i = 0; i < 8; i++) { const u = 0.2 + (i * (w - 0.4)) / 7; small(P.wood, S, u - 0.05, u + 0.05, -0.35, 0, t - 0.32, t - 0.22, '3') } line(P.roof, S, 'MERCANTILE', w * 0.2, w * 0.6, t - 0.15, 0.36, 0, 0.18, true, 1, 0.06) } }
  { const { S, w, g } = front(HOUSE.barber, face, face); pane(S, 0.2, 0.6, g + 0.6, 0.9); small(P.red, S, w - 0.8, w - 0.25, -0.05, 0, g, g + 1.5, '3d') }
  { const { S, w, g, t } = front(HOUSE.dorado, P.pale, P.pale); small(P.wood, S, -0.08, w + 0.08, -0.12, 0.2, t, t + 0.15, ''); pane(S, 0.25, 0.45, g + 1.7, 0.7); pane(S, w - 0.7, 0.45, g + 1.7, 0.7); small(P.wood, S, w / 2 - 0.3, w / 2 + 0.3, -0.05, 0, g, g + 1.4, '3d') }
  front(HOUSE.back, P.wood, P.wood)
}

/** The mine's own buildings: the headframe astride the second lift, the ore house beside it, two huts on the ridge, a hut by the pond, and the train shed. */
function mine(P: Paints, fine: boolean) {
  const { wood, roof } = P, k = F.reduce((b, f, i) => { const d = (q: TrackFrame) => Math.hypot(q.p[0] - 29.3, q.p[1] + 19.6, q.p[2] - z(45)); return d(f) < d(F[b]) ? i : b }, 0), f = F[k], S = frame([f.p[0], f.p[1]], [f.t[0], f.t[1]]), g = z(43.4), top = z(49.4), r = fine ? 0.16 : 0.24
  const leg = (u: number, v: number, q: number): V3 => { const t = (q - g) / (top - g); return S(u * (1.9 - 0.75 * t), v * (2.3 - 1.1 * t), q) }
  for (const u of [1, -1]) for (const v of [1, -1]) tube(wood, [leg(u, v, g - 0.6), leg(u, v, top)], [r, r], fine ? 4 : 3)
  const levels = [f.p[2] + 3.6, top - 0.1]
  for (const q of levels) for (const s of [1, -1]) { tube(wood, [leg(s, 1, q), leg(s, -1, q)], [r * 0.85, r * 0.85], fine ? 4 : 3); tube(wood, [leg(1, s, q), leg(-1, s, q)], [r * 0.85, r * 0.85], fine ? 4 : 3) }
  if (fine) for (const s of [1, -1]) { tube(wood, [leg(1, s, g), leg(-1, s, levels[0])], [0.1, 0.1], 3); tube(wood, [leg(-1, s, g), leg(1, s, levels[0])], [0.1, 0.1], 3); tube(wood, [leg(s, 1, levels[0]), leg(s, -1, top)], [0.1, 0.1], 3); tube(wood, [leg(s, -1, levels[0]), leg(s, 1, top)], [0.1, 0.1], 3) }
  box(wood, S, -1.5, 1.5, -1.6, 1.6, top, top + 0.16, '')
  for (const u of [0.85, -0.85]) for (const v of [0.85, -0.85]) post(wood, S, u, v, top + 0.16, z(50.7), fine ? 0.1 : 0.16)
  pitch(roof, S, -1.2, 1.2, -1.2, z(50.5), 0, z(51.45)); pitch(roof, S, -1.2, 1.2, 1.2, z(50.5), 0, z(51.45))
  gable(wood, roof, frame([34.1, -18.3], [0.9, -4.3]), [0.2, 4.2, -2.75, -0.1], 0, z(47.6), z(48.9))
  gable(wood, roof, frame([16.9, 21.9], [2, 3.1]), [0, 3.5, -1.9, 0.1], z(46.8), z(49.7), z(50.9), 0.25)
  gable(wood, roof, frame([19.4, 26.6], [1, 0.12]), [0, 2.7, 0, 1.7], z(47.2), z(49.5), z(50.5), 0.25)
  gable(wood, roof, frame([12.5, -56.5], [-0.9, -2.2]), [0.1, 2.3, 0, 2.3], 0, z(43.8), z(45.2), 0.3)
  // The shed: a flat roof over five tracks; its south-west end is open.
  const H = frame([61.8, -33.7], [-10.6, -18.9]), w = Math.hypot(10.6, 18.9), d = 11.6, zr = z(45.6)
  box(wood, H, 0, w, -d + 0.1, 0, 0, zr - 0.3, 'ud1'); box(roof, H, -0.2, w + 0.2, -d - 0.1, 0.2, zr - 0.3, zr, '')
  poly(P.dark, [H(w - 0.6, -0.2, 0), H(w - 0.6, -d + 0.3, 0), H(w - 0.6, -d + 0.3, zr - 0.3), H(w - 0.6, -0.2, zr - 0.3)], dir(H, 1, 0, 0))
  for (let i = 0; i <= 5; i += fine ? 1 : 5) post(wood, H, w - 0.1, -0.1 - (i * (d - 0.3)) / 5, 0, zr - 0.3, 0.15)
}
/** The tyrannosaur in the south wall: skull to the west, ribs, and the tail running down to the east. */
function fossil(p: Part) {
  const S = frame([-3.1, -42.6], [1, 0.16]), q = z(42), k = 0.6, at = (u: number, v: number, w: number) => S(u * k, v * k, q + w * k)
  poly(p, [at(0, -1.2, 1.1), at(1.5, -1.1, 1.7), at(2.4, -1, 1.5), at(2.2, -1, 1), at(0.2, -1.2, 0.75)], dir(S, 0, -1, 0), true)
  poly(p, [at(0.15, -1.2, 0.45), at(2.2, -1, 0.75), at(1.9, -1, 0.3), at(0.5, -1.2, 0.15)], dir(S, 0, -1, 0), true)
  for (let i = 0; i < 7; i++) { const u = 3 + i * 0.95, h = [1.9, 2.2, 1.5, 2.3, 2.2, 2, 1.7][i]; tube(p, [at(u, 0.1, 0.2), at(u - 0.05, -0.35, h * 0.6), at(u + 0.2, -0.45, h), at(u + 0.65, -0.15, h + 0.12)], [0.07, 0.07, 0.07, 0.05], 4) }
  tube(p, [at(2.4, 0.1, 0.9), at(5, 0.1, 0.35), at(9.4, 0.1, 0.5), at(12, 0.1, 0.1)], [0.1, 0.09, 0.08, 0.05], 5)
}

// --------------------------------------------------------------- train ----
/** The engine and a car, x forward, z over the rails' tops, from the photographs of 2007 to 2014: 1.35 m wide, the stack 2 m up. */
function cars(M: Record<string, MaterialSpec>): CarParts[] {
  const mk = () => ({ red: new Part(), green: new Part(), orange: new Part(), dark: new Part(), wood: new Part(), lamp: new Part() })
  const out = (q: ReturnType<typeof mk>): CarParts => (Object.keys(q) as (keyof typeof q)[]).filter((k) => q[k].triangles).map((k) => ({ part: q[k], material: M[k] }))
  const S: Set = (u, v, w) => [u, v, w], e = mk(), c = mk()
  box(e.dark, S, -1.75, 1.75, -0.45, 0.45, 0.22, 0.42, '')
  tube(e.red, [[-0.2, 0, 1.0], [1.05, 0, 1.0]], [0.36, 0.36], 10); tube(e.dark, [[1.05, 0, 1.0], [1.5, 0, 1.0]], [0.375, 0.375], 10, true)
  tube(e.red, [[0.45, 0, 1.3], [0.45, 0, 1.6]], [0.2, 0.16], 7, true); tube(e.dark, [[1.27, 0, 1.3], [1.27, 0, 1.85], [1.27, 0, 2.02]], [0.1, 0.12, 0.26], 7, true)
  box(e.green, S, -1.7, -0.2, -0.6, 0.6, 0.35, 1.05, 'd'); for (const u of [-1.64, -0.95, -0.26]) for (const v of [-0.55, 0.55]) box(e.green, S, u - 0.06, u + 0.06, v - 0.05, v + 0.05, 1.05, 1.72, 'ud')
  box(e.dark, S, -1.88, -0.05, -0.74, 0.74, 1.72, 1.84, '')
  for (const v of [-0.52, 0.52]) { const s = Math.sign(v); tube(e.red, [[0.75, v - s * 0.05, 0.36], [0.75, v + s * 0.05, 0.36]], [0.34, 0.34], 9, 'both'); tube(e.red, [[-1.1, v - s * 0.05, 0.2], [-1.1, v + s * 0.05, 0.2]], [0.19, 0.19], 7, 'both'); tube(e.red, [[1.2, v, 0.4], [1.72, v, 0.4]], [0.16, 0.16], 6, true) }
  box(e.red, S, 1.5, 1.72, -0.13, 0.13, 1.42, 1.72, ''); box(e.lamp, S, 1.72, 1.76, -0.1, 0.1, 1.46, 1.68, '0')
  // A car: a tub of planks with three low doorways a side, three benches.
  box(c.dark, S, -1.35, 1.35, -0.5, 0.5, 0.1, 0.3, ''); box(c.orange, S, -1.4, 1.4, -0.66, 0.66, 0.3, 0.42, 'u')
  for (const u of [-1.4, 1.34]) box(c.orange, S, u, u + 0.06, -0.66, 0.66, 0.42, 1.0, 'd')
  for (let i = 0; i < 3; i++) { const u = -1.34 + i * 0.89; for (const v of [-0.66, 0.6]) box(c.orange, S, u, u + 0.52, v, v + 0.06, 0.42, 0.92, 'd'); box(c.dark, S, u + 0.02, u + 0.12, -0.56, 0.56, 0.42, 1.08, 'd'); box(c.dark, S, u + 0.12, u + 0.5, -0.56, 0.56, 0.42, 0.6, 'd0') }
  const E = out(e), K = out(c)
  return [E, K, K, K, K, K]
}

// --------------------------------------------------------------- write ----
/** Where the track dives under the map's ground at a tunnel's mouth: from and to, m along the track, and the ground's height there (NAVD88). */
const PITS = [{ name: 'the canyon under the first drop', from: 479, to: 497, ground: 42.5 }, { name: 'the cave', from: 227, to: 242, ground: 42.8 }, { name: 'the third lift', from: 547, to: 560, ground: 42.8 }]
const pitFrames = (q: (typeof PITS)[number]) => thin(F.flatMap((f, i) => (f.s >= q.from && f.s <= q.to ? [i] : [])), 3, 10)
const HALF = 1.65, flat = (f: TrackFrame): V3 => unit([f.left[0], f.left[1], 0])
/** The cuttings' outlines for the catalog's `opening`: [x, z], z south. */
export const outlines = () => PITS.map((q) => { const K = pitFrames(q), side = (s: number) => K.map((f): P2 => [+(f.p[0] + s * HALF * flat(f)[0]).toFixed(2), +-(f.p[1] + s * HALF * flat(f)[1]).toFixed(2)]); return [...side(1), ...side(-1).reverse()] })
/** Their floors and walls, for a map that opens its ground. */
function pits(p: Part) {
  for (const q of PITS) {
    const K = pitFrames(q), top = z(q.ground) + 0.1, P = (f: TrackFrame, s: number, u: number): V3 => [f.p[0] + s * HALF * flat(f)[0], f.p[1] + s * HALF * flat(f)[1], u], floor = (f: TrackFrame) => f.p[2] - 0.5
    for (let i = 0; i + 1 < K.length; i++) {
      const a = K[i], b = K[i + 1]
      poly(p, [P(a, 1, floor(a)), P(a, -1, floor(a)), P(b, -1, floor(b)), P(b, 1, floor(b))], [0, 0, 1])
      for (const s of [1, -1]) poly(p, [P(a, s, floor(a)), P(b, s, floor(b)), P(b, s, top), P(a, s, top)], mul(flat(a), -s))
    }
    // Both ends stay open: one is the tunnel, at the other the track comes level with the ground. A low sill closes the floor there.
    for (const [f, s] of [[K[0], 1], [K[K.length - 1], -1]] as [TrackFrame, number][]) poly(p, [P(f, 1, floor(f)), P(f, -1, floor(f)), P(f, -1, floor(f) + 0.3), P(f, 1, floor(f) + 0.3)], mul(unit([f.t[0], f.t[1], 0]), s))
  }
}

/** The second station track, west of the platform: from the switch by the storage tracks to the switch before the tunnel. */
function siding(rail: Part, timber: Part, fine: boolean) {
  const P: V3[] = ([[12.9, -72.3, 41.75], [9.8, -72.9, 41.85], [6.5, -72.2, 41.95], [-3, -67.4, 42], [-12.4, -62.3, 41.95], [-14.6, -60.2, 41.7], [-16.2, -57.6, 41.4], [-17.2, -55.5, 41.1]] as V3[]).map(([x, y, q]) => [x, y, z(q)])
  const K: TrackFrame[] = P.map((p, i) => { const t = unit(sub(P[Math.min(i + 1, P.length - 1)], P[Math.max(i - 1, 0)])), left = unit(cross([0, 0, 1], t)); return { p, t, left, up: cross(t, left), s: 0 } })
  if (!fine) { strip(timber, K, [1.15, -0.05], [-1.15, -0.05], [0, 1]); strip(rail, K, [0.62, 0.03], [-0.62, 0.03], [0, 1]); return }
  for (const c of [0.5, -0.5]) for (const [a, b, n] of [[[c + 0.075, -0.075], [c, 0], [1, 1]], [[c, 0], [c - 0.075, -0.075], [-1, 1]], [[c + 0.075, -0.075], [c, -0.15], [1, -1]], [[c, -0.15], [c - 0.075, -0.075], [-1, -1]]] as [P2, P2, P2][]) strip(rail, K, a, b, n)
  for (let i = 0; i + 1 < K.length; i++) { const L = Math.hypot(...sub(P[i + 1], P[i])), m = Math.max(1, Math.round(L / 0.95)); for (let j = 0; j < m; j++) slab(timber, add(add(P[i], mul(sub(P[i + 1], P[i]), j / m)), [0, 0, -0.25]), mul(K[i].left, 0.98), mul(K[i].t, 0.11), [0, 0, 0.1], 'aAd') }
}

/** The mountain is floodlit in amber from below: strongest on the peaks' sides. */
const floodlight = (p: V3, n: V3) => (p[2] < 6 ? 0 : Math.min(1, (p[2] - 6) / 9) * (0.35 + 0.45 * Math.max(0, 1 - Math.abs(n[2]))) * (Math.hypot(p[0] + 1, p[1] - 5) < 16 ? 1 : 0.5))
const COLOUR = {
  rock: { ...finish('btm-anaheim-rock', 0xcf9470), floodlight }, clay: { ...finish('btm-anaheim-foot', 0xb87558), floodlight }, pale: { ...finish('btm-anaheim-sandstone', 0xe6c19c), floodlight },
  dark: finish('btm-anaheim-shadow', 0x4a413e), rail: finish('btm-anaheim-rail', 0x6d4a40), timber: finish('btm-anaheim-timber', 0x7d6552), roof: finish('btm-anaheim-shingle', 0x8b7f74),
  red: finish('btm-anaheim-red', 0xb8393a), green: finish('btm-anaheim-green', 0x3f7560), orange: finish('btm-anaheim-ochre', 0xdca24a), window: { ...finish('window', 0x64798a), panes: true }, lamp: finish('neon-lantern', 0xf3d9a4),
}
function build(fine: boolean, below = false) {
  panes = 0
  const p = Object.fromEntries(Object.keys(COLOUR).map((k) => [k, new Part()])) as Record<keyof typeof COLOUR, Part>
  // The low model has six colours: what is ochre, green, red, glass or dark in the close-up borrows the nearest.
  const P: Paints = fine ? { wood: p.timber, roof: p.roof, pale: p.pale, rail: p.rail, orange: p.orange, green: p.green, red: p.red, dark: p.dark, window: p.window, lamp: p.lamp } : { wood: p.timber, roof: p.roof, pale: p.pale, rail: p.rail, orange: p.pale, green: p.roof, red: p.clay, dark: p.timber, window: p.timber, lamp: p.pale }
  const count = () => Object.values(p).reduce((s, q) => s + q.triangles, 0), log: string[] = [], step = (name: string, f: () => void) => { const n = count(); f(); log.push(`${name} ${count() - n}`) }
  step('rock', () => rock(fine, [p.rock, p.clay, p.pale], fine ? p.dark : p.rail))
  step('track', () => { (fine ? fineTrack : lowTrack)(p.rail, p.timber); siding(p.rail, p.timber, fine) })
  step('trestles', () => { const t = trestles(p.timber, fine); log.push(`(${t.bents} bents, ${t.missed} tries out of true)`) })
  step('station', () => station(P, fine)); step('gate', () => gate(P, fine)); step('town', () => town(P, fine)); step('mine', () => mine(P, fine))
  if (fine) step('fossil', () => fossil(p.pale))
  if (below) step('pits', () => pits(p.clay))
  console.log(log.join(', '))
  // The far model's clefts stay dark at night, which also saves an attribute.
  return (Object.keys(COLOUR) as (keyof typeof COLOUR)[]).filter((k) => p[k].triangles).map((k) => ({ part: p[k], material: (!fine && k === 'clay' ? { ...COLOUR[k], floodlight: undefined } : COLOUR[k]) as MaterialSpec }))
}

if (import.meta.main) {
  const name = 'Big Thunder Mountain Railroad', extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 34.1 }
  if (process.env.REPORT) { report(F, at(PLACE.crest1), at(PLACE.lift2), LOSSES); report(F, at(PLACE.crest2), at(PLACE.lift3), LOSSES); report(F, at(PLACE.crest3), at(PLACE.brakes), LOSSES); console.log(`closed length ${total.toFixed(0)} m`); console.log(`opening ${JSON.stringify(outlines())}`) }
  for (const level of ['low', 'detail', 'below']) {
    if (process.argv[2] && process.argv[2] !== level) continue
    const fine = level !== 'low', parts = build(fine, level === 'below'), triangles = parts.reduce((s, q) => s + q.part.triangles, 0)
    let run: ReturnType<typeof train> | undefined, moving = 0
    if (fine) {
      run = train(F, cars({ red: COLOUR.red, green: COLOUR.green, orange: COLOUR.orange, dark: COLOUR.dark, wood: COLOUR.timber, lamp: COLOUR.lamp }), {
        start: PLACE.start, lift: PLACE.lift1, crest: PLACE.crest1, brake: PLACE.brakes, creep: 2.2, chain: 2.6, losses: LOSSES, dwell: 12,
        drives: [{ from: PLACE.lift2, to: PLACE.lift2 + 4, speed: 2.6 }, { from: PLACE.lift2 + 4, to: PLACE.crest2, speed: 2.6 }, { from: PLACE.lift3, to: PLACE.lift3 + 4, speed: 2.6 }, { from: PLACE.lift3 + 4, to: PLACE.crest3, speed: 2.6 }],
      }, { pitch: 3.05, base: 1.7, off: 0.05, twist: 1.5, name: 'mine train', ahead: [0.35, 0, 0, 0, 0, 0] })
      console.log(run.report)
      moving = run.nodes!.reduce((s, q) => s + q.parts.reduce((k, w) => k + w.part.triangles, 0), 0)
    }
    const glb = writeGlb(name, parts, extras, run ? { nodes: run.nodes, animation: run.animation } : {})
    console.log(parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', '))
    if (triangles + moving > (fine ? 40000 : 6500) || glb.length > (fine ? 1.5e6 : 250000)) console.error(`OVER BUDGET: ${triangles + moving} triangles, ${glb.length} bytes`)
    const out = new URL(`../models/dlr-big-thunder-mountain${fine ? `.${level}` : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles + moving} triangles, ${glb.length} bytes`)
  }
}
