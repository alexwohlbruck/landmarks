/**
 * Big Thunder Mountain Railroad, Magic Kingdom, Florida: procedural, CC0-1.0.
 * bun generators/wdw-big-thunder-mountain.ts [low|detail|below]
 * Writes models/wdw-big-thunder-mountain.glb, .detail.glb and .below.glb. The rock's mesher is
 * dlr-big-thunder-rock.ts and the track's drawing mine-train-track.ts, both shared with Disneyland's.
 *
 * Mine train of 15 November 1980 (Arrow Development), designed by Walt Disney Imagineering under Tony
 * Baxter, with ride engineer Bill Watkins. TODAY: closed 5 January 2025 (RCDB) for a long refurbishment,
 * open again since 3 May 2026 with all its track made anew on the old layout (Wikipedia names Vekoma as
 * the maker), repainted trains and rock, and a new Rainbow Caverns scene, which is indoors.
 * Frame: x east, y north, z up, metres about the catalog's anchor (OSM's peak node), 111,319.49 m to a
 * degree of latitude; bearing 0. Heights in the data are NAVD88; DATUM is y = 0.
 *
 * MEASURED in USGS 3DEP lidar (public domain), FL_Peninsular_FDEM_Orange_2018, flown 7 February 2019,
 * 11 returns per m2, BEFORE the new track, whose layout and heights are said to be the old ones:
 * - the rock's surface, 0.5 m apart (RELIEF): peak 60.1 m (30 m over the river), second butte 52.7,
 *   the lone butte in the helix 45.3. Cameras solved from these summits put them within 7 px of where
 *   four photographs show them;
 * - the open track every 2.5 m: plan to about 0.3 m, height to about 0.15 m, bank more roughly;
 * - the station's roofs and tower, the sheds, the saloon, the log flume at the entrance. Plans are OSM's.
 * PUBLISHED (RCDB 273): 2,780 ft (847 m), 36 mph (58 km/h), 3 chain lifts, 5 trains of 5 cars, 3 rows
 * each. The model has 868 m (OSM's line: 892 m) and 47 to 50 km/h.
 *
 * ESTIMATED
 * - EVERY HEIGHT OF HIDDEN TRACK, a third of the ride: the station, the first lift and the caverns, the
 *   third lift and the short tunnels, drawn evenly between the measured mouths.
 * - The rock's fine form: one slab to each measured summit, their sides, joints and tilt invented after
 *   the close-ups. Where rock was rebuilt in 2025-26 no open source shows the change.
 * - The trestles' spacing; the station's walls away from the visitors; the pipes' heights; the plan of the
 *   geysers' white basin (after the aerial); the second station track's height.
 *
 * PHOTOS: Wikimedia Commons (C), Flickr (F)
 *   C "Big Thunder Mountain Lightning Lane.jpg", TheWanderingTraders, 25 July 2026, CC BY-SA 4.0: the
 *     entrance sign as it is now, the only open photo from after the reopening
 *   C "Big Thunder Mountain Railroad 2.jpg", AmaryllisGardener, 2014, CC BY-SA 4.0; F 18530581530, Steven
 *     Miller, 2015, F 42404713525, HarshLight, 2017, F 16191564474, Jennifer Lynn, 2015, CC BY 2.0: the
 *     buttes from the station, the path and across the river, with solved cameras
 *   C "Big Thunder Mountain Railroad (29963904051).jpg" and "(29420442173).jpg", Theme Park Tourist, 2016,
 *     CC BY 2.0: where the entrance stands; the head house. C "MK BigThunder.JPG", Michael
 *     Lowin, CC BY-SA 3.0; F 8210438060 and 8209349217, Jeremy Thompson, 2012, CC BY 2.0: the signs
 *   F 24627454709, simon17964, 2016, F 8209350379 and 8209350185, Jeremy Thompson, 2012, CC BY 2.0: train,
 *     track, trestle and shed. F 6331096489, rickpilot_2000, 2011, F 9648649375, Rhys A., 2013, CC BY 2.0:
 *     Tumbleweed's saloon
 *   F 8209380285, Jeremy Thompson, 2012, F 49560215313, Eden, Janine and Jim, 2020, CC BY 2.0: by night
 * AERIAL: USGS NAIP (public domain).
 *
 * SIGNS (beyond STYLE.md "Famous signs", as the coaster rework asks): the entrance board with the BTM mark
 * and its two side boards, the station's board and the saloon's, in slab-serif capitals.
 * NIGHT: the buttes are floodlit; the colours change (amber in 2012, violet and red in 2020), which the
 * map's one white floodlight does not. Lanterns at the entrance and the porch.
 * NOTHING HERE is bare metal: tin roofs and pipes are rusted, rails painted brown. The saloon's three
 * windows are dull painted panes and share the shadow's colour, for want of a thirteenth material.
 * LEFT OUT: planting, fences, water, crates and wagons, animal figures, the train barn and its tracks.
 *
 * THE OPENING: at four tunnel mouths and under the dinosaur's wall the track runs in narrow cuttings,
 * which the map's coarser ground closes over. A map that opens its ground draws the .below.glb.
 *
 * The close-up models move (STYLE.md, "Animation"): an engine and five cars, thirty seats, run the whole
 * track empty, tunnels included. Speeds come from the energy check; lifts, brakes and stop are paced by
 * estimate. The cars are Disneyland's model, which the photos of 2012 to 2016 above match; their fresh
 * colours of 2026 are reported to be close to the old ones, but no open photo shows them.
 */
import { bedAt, cutBands, heights, pack, paint, rockMesh, type Bed, type Column, type Relief, type RockOptions } from './dlr-big-thunder-rock'
import { box, cars, dir, frame, gable, lantern, line, pitch, post, sheet, type Set } from './dlr-big-thunder-mountain'
import { measured, report } from './carowinds-fury-325'
import type { TrackFrame } from './coaster-kit'
import { train } from './coaster-train'
import { add, mul, poly, slab, tube, unit, type P2 } from './heidepark-krake'
import { Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { mineTrack } from './mine-train-track'
import { finish } from './palette'

/** NAVD88 height of the model's y = 0. The map puts that 0.3 m under the lowest ground of the site, 29.8 m by the river; 0.1 m more keeps the rails out of the map's coarser terrain. */
const DATUM = 29.4
const z = (navd: number) => navd - DATUM

/** The track every 2.5 m in ride order from the station's east end: x, y, height of the rails (NAVD88), bank (+ leans left), ground beside, 1 where it is open to the sky. */
const ROWS = [
  11.64, -61.4, 32.08, 1.2, 31.8, 0, 13.57, -59.84, 32.05, 1.4, 31.8, 0, 15.06, -57.85, 32.02, 1.5, 31.7, 0, 15.93, -55.52, 31.99, 1.3, 31.7, 0,
  16.2, -53.04, 31.96, 1.1, 31.7, 0, 15.92, -50.57, 31.94, 0.7, 31.6, 0, 15.35, -48.14, 31.94, 0.4, 31.6, 0, 14.66, -45.74, 31.94, 0.1, 31.6, 0,
  13.99, -43.33, 31.96, -0.1, 31.7, 0, 13.4, -40.91, 31.99, -0.1, 31.7, 0, 12.86, -38.47, 32.01, -0.1, 31.7, 0, 12.36, -36.02, 32.03, -0, 31.7, 0,
  11.85, -33.58, 32.06, -0, 31.8, 0, 11.35, -31.13, 32.08, -0, 31.8, 0, 10.85, -28.68, 32.1, -0, 31.8, 0, 10.34, -26.24, 32.13, -0, 31.8, 0,
  9.84, -23.79, 32.15, -0.1, 31.9, 0, 9.36, -21.34, 32.2, -0.1, 31.9, 0, 8.92, -18.89, 32.36, -0.1, 32.1, 0, 8.59, -16.45, 32.74, -0.1, 32.4, 0,
  8.32, -14.02, 33.27, -0.1, 33, 0, 8.08, -11.6, 33.85, -0, 33.5, 0, 7.85, -9.19, 34.42, -0, 34.1, 0, 7.61, -6.77, 35, -0, 34.7, 0, 7.38, -4.35, 35.57, -0, 35.3, 0,
  7.14, -1.92, 36.13, -0, 35.8, 0, 6.9, 0.5, 36.67, -0, 36.4, 0, 6.67, 2.93, 37.2, -0, 36.9, 0, 6.43, 5.36, 37.73, -0, 37.4, 0, 6.2, 7.79, 38.26, -0.1, 38, 0,
  5.96, 10.22, 38.79, -0.5, 38.5, 0, 5.72, 12.65, 39.28, -1.6, 39, 0, 5.48, 15.11, 39.63, -2.8, 39.3, 0, 5.2, 17.59, 39.64, -2.8, 39.3, 0,
  4.79, 20.04, 39.38, -1, 39.1, 1, 3.94, 22.34, 38.96, 2.2, 38.5, 1, 2.38, 24.21, 38.52, 5.8, 38.1, 1, 0.17, 25.22, 38.04, 9.3, 37.7, 1,
  -2.25, 25.33, 37.55, 12.5, 37.2, 1, -4.53, 24.52, 37.02, 15.2, 36.7, 1, -6.34, 22.92, 36.48, 16.4, 36.1, 1, -7.42, 20.75, 35.98, 15.1, 35.7, 1,
  -7.84, 18.34, 35.49, 11.8, 35.1, 1, -7.78, 15.9, 34.98, 7.7, 34.5, 1, -7.47, 13.47, 34.47, 4, 34, 1, -7.07, 11.05, 34.04, 1.4, 33.7, 1,
  -6.65, 8.6, 33.77, -0.2, 33.5, 1, -6.24, 6.14, 33.68, -0.9, 33.4, 0, -5.85, 3.68, 33.66, -1.7, 33.4, 0, -5.47, 1.21, 33.65, -3.6, 33.4, 0,
  -5.12, -1.26, 33.64, -6.4, 33.3, 0, -4.92, -3.75, 33.62, -7.9, 33.3, 0, -5.13, -6.23, 33.59, -7.7, 33.3, 0, -5.99, -8.56, 33.49, -7.2, 31.1, 1,
  -7.52, -10.51, 33.4, -7.1, 30.5, 1, -9.58, -11.9, 33.37, -7.2, 30.5, 1, -11.97, -12.52, 33.38, -7.6, 30.5, 1, -14.41, -12.12, 33.39, -9, 33.1, 1,
  -16.58, -10.9, 33.41, -11.5, 33.1, 1, -18.32, -9.14, 33.47, -14.2, 33.2, 1, -19.62, -7.01, 33.5, -15.3, 33.2, 0, -20.6, -4.71, 33.47, -13.1, 33.2, 0,
  -21.48, -2.38, 33.39, -7.9, 33.1, 0, -22.34, -0.04, 33.23, -3.1, 32.9, 0, -23.2, 2.29, 32.98, -0.6, 32.7, 0, -24.05, 4.62, 32.72, 0.1, 32.4, 0,
  -24.91, 6.96, 32.49, 0.2, 32.2, 0, -25.77, 9.3, 32.35, 0.1, 32, 1, -26.63, 11.64, 32.37, -0.2, 32.1, 1, -27.47, 13.98, 32.63, -0.5, 32.3, 1,
  -28.31, 16.28, 33.11, -0.5, 32.7, 1, -29.13, 18.57, 33.65, -0.1, 33.3, 1, -29.97, 20.89, 34.02, 0, 33.7, 1, -30.82, 23.24, 34.11, -0.6, 33.8, 1,
  -31.64, 25.59, 34.01, -2.4, 33.7, 1, -32.36, 27.98, 33.86, -5, 33.6, 1, -32.82, 30.42, 33.64, -7.3, 33.3, 1, -32.84, 32.9, 33.37, -8.2, 33.1, 1,
  -32.25, 35.3, 33.14, -7.4, 32.8, 1, -30.88, 37.35, 32.94, -5.7, 32.6, 1, -28.82, 38.7, 32.73, -3.9, 32.4, 1, -26.4, 39.17, 32.56, -2.7, 32.3, 1,
  -23.94, 38.85, 32.41, -2.4, 32.1, 1, -21.75, 37.71, 32.24, -3.1, 31.9, 1, -20.19, 35.8, 32.07, -4.7, 31.8, 1, -19.42, 33.45, 31.93, -6.7, 31.6, 1,
  -19.58, 30.98, 31.86, -8.6, 31.6, 1, -20.63, 28.74, 31.83, -10.5, 31.5, 0, -22.31, 26.91, 31.79, -11.6, 31.5, 0, -24.35, 25.47, 31.74, -10.8, 31.4, 0,
  -26.56, 24.3, 31.7, -7.7, 31.4, 0, -28.83, 23.28, 31.65, -4, 31.4, 0, -31.13, 22.31, 31.61, -0.8, 31.3, 0, -33.44, 21.35, 31.57, 2.3, 31.3, 0,
  -35.73, 20.36, 31.53, 6, 31.2, 0, -37.99, 19.29, 31.5, 9.8, 31.2, 0, -40.15, 18.04, 31.48, 12, 31.2, 0, -42.12, 16.51, 31.5, 12.1, 31.2, 0,
  -43.73, 14.62, 31.6, 10.8, 31.3, 1, -44.87, 12.41, 31.79, 9.2, 31.5, 1, -45.52, 10.02, 32.06, 7.7, 31.8, 1, -45.78, 7.56, 32.34, 6, 32, 1,
  -45.76, 5.07, 32.57, 3.7, 32.3, 1, -45.5, 2.59, 32.71, 0.9, 31.8, 1, -45.05, 0.14, 32.69, -2.4, 31.4, 1, -44.52, -2.29, 32.51, -5.7, 31.4, 1,
  -44.07, -4.74, 32.3, -8.1, 31.2, 1, -43.82, -7.22, 32.17, -8.8, 31.1, 1, -43.87, -9.71, 32.09, -7.5, 31.1, 1, -44.17, -12.19, 31.97, -5, 31.2, 1,
  -44.55, -14.64, 31.71, -2.4, 31.2, 1, -44.8, -17.1, 31.39, -0.5, 31.1, 1, -44.8, -19.59, 31.21, 0.4, 30.9, 1, -44.63, -22.08, 31.15, 0.6, 30.9, 1,
  -44.41, -24.57, 31.14, 0.6, 30.8, 1, -44.22, -27.06, 31.15, 0.4, 30.9, 0, -44.09, -29.55, 31.21, 0.4, 30.9, 0, -44, -32.05, 31.27, 1.1, 31, 0,
  -43.91, -34.54, 31.33, 3.5, 31, 0, -43.81, -37.04, 31.4, 7.5, 31.1, 0, -43.57, -39.52, 31.53, 10.4, 31.2, 0, -42.87, -41.89, 31.69, 10.3, 31.4, 0,
  -41.26, -43.73, 31.89, 9, 31.6, 0, -38.91, -44.4, 32.09, 8, 31.8, 0, -36.52, -43.83, 32.26, 7.3, 32, 1, -34.55, -42.33, 32.39, 6.3, 32.1, 1,
  -33.2, -40.25, 32.55, 4.7, 32.3, 1, -32.34, -37.93, 32.82, 3.1, 32.5, 1, -31.75, -35.54, 33.23, 1.7, 32.7, 1, -31.22, -33.12, 33.54, 0.7, 32.9, 1,
  -30.69, -30.68, 33.71, 0.2, 33.1, 1, -30.18, -28.25, 33.95, -0.3, 33.6, 0, -29.68, -25.84, 34.36, -2, 34.1, 0, -29.19, -23.44, 34.85, -5.3, 34.4, 0,
  -28.67, -21.06, 35.4, -9.2, 34.6, 1, -28.12, -18.72, 36.06, -11.7, 35.2, 1, -27.57, -16.39, 36.76, -12, 35.8, 1, -27.04, -14.08, 37.57, -10.7, 35.5, 1,
  -26.54, -11.82, 38.5, -8.6, 34.8, 1, -26.1, -9.55, 39.44, -6.4, 34.3, 1, -25.74, -7.25, 40.35, -4.5, 33.2, 1, -25.45, -4.93, 41.21, -2.8, 33, 1,
  -25.22, -2.54, 41.91, -1.3, 36.7, 1, -24.97, -0.09, 42.28, -0.4, 41.9, 1, -24.62, 2.38, 42.25, 0, 40.5, 1, -24.2, 4.82, 41.92, 0.1, 37.1, 1,
  -23.78, 7.24, 41.47, 0.2, 32.5, 1, -23.32, 9.65, 40.98, 0.8, 32.4, 1, -22.79, 12.04, 40.5, 1.9, 33.5, 1, -22.24, 14.43, 40.03, 3.1, 37.2, 1,
  -21.96, 16.86, 39.59, 4.5, 39.1, 1, -22.38, 19.26, 39.15, 6.9, 38.8, 1, -23.89, 21.15, 38.7, 10.1, 38.2, 1, -26.11, 22.12, 38.24, 12.6, 37, 1,
  -28.51, 21.99, 37.7, 12.3, 34.2, 1, -30.66, 20.9, 37.14, 10.3, 34.1, 1, -32.18, 19, 36.67, 8.6, 34.3, 1, -32.97, 16.69, 36.22, 7.9, 35.6, 1,
  -33.04, 14.25, 35.75, 7, 35.2, 1, -32.67, 11.82, 35.28, 4.7, 34.9, 1, -32.09, 9.44, 34.82, 1.3, 34.3, 1, -31.44, 7.08, 34.35, -1.6, 34, 1,
  -30.74, 4.72, 33.9, -3.2, 33.6, 1, -29.98, 2.38, 33.46, -3.1, 33.2, 1, -29.16, 0.05, 33.1, -1.9, 32.8, 1, -28.32, -2.29, 32.92, -0.6, 32.6, 1,
  -27.52, -4.65, 33.02, 0.2, 32.7, 1, -26.8, -6.99, 33.48, 0.3, 32.9, 1, -26.16, -9.3, 34.19, 0.1, 33.9, 1, -25.58, -11.63, 34.87, 0.1, 34.6, 1,
  -25.03, -13.97, 35.55, 0.4, 35.3, 1, -24.45, -16.33, 36.14, 1, 35.7, 1, -23.81, -18.72, 36.45, 2.4, 36.1, 1, -23.15, -21.12, 36.5, 4.9, 36.2, 1,
  -22.47, -23.52, 36.38, 8.3, 36.1, 1, -21.64, -25.87, 36.21, 11.8, 35.5, 1, -20.36, -27.99, 36.05, 15.1, 33.4, 1, -18.46, -29.58, 35.94, 18.4, 32.4, 1,
  -16.08, -30.24, 35.82, 21.8, 31.5, 1, -13.65, -29.82, 35.68, 24, 31.4, 1, -11.7, -28.34, 35.4, 23.7, 34.6, 1, -10.5, -26.21, 35.02, 21.2, 34.7, 1,
  -10.15, -23.78, 34.65, 17.9, 34.4, 1, -10.66, -21.37, 34.38, 14.9, 34.1, 1, -12.06, -19.35, 34.14, 12.9, 33.8, 1, -14.13, -18.01, 33.92, 11.9, 33.6, 1,
  -16.57, -17.66, 33.76, 11.5, 33.5, 1, -18.95, -18.31, 33.64, 11.2, 33.3, 0, -20.72, -20.02, 33.6, 10.5, 33.3, 0, -21.66, -22.31, 33.57, 9.1, 33.3, 0,
  -21.88, -24.79, 33.49, 8.7, 33.2, 0, -21.52, -27.24, 33.32, 11.4, 33, 1, -20.43, -29.45, 33.04, 16.2, 32.7, 1, -18.67, -31.16, 32.66, 20.7, 32, 1,
  -16.42, -32.17, 32.33, 23.3, 31.6, 1, -13.96, -32.47, 32.15, 23.1, 31.4, 1, -11.54, -31.96, 31.97, 19.6, 31.6, 0, -9.43, -30.68, 31.75, 15.8, 31.4, 0,
  -7.94, -28.72, 31.52, 14.2, 31.2, 0, -7.15, -26.37, 31.32, 14, 31, 0, -6.94, -23.9, 31.14, 13.6, 30.8, 0, -7.07, -21.41, 30.98, 12.1, 30.7, 0,
  -7.45, -18.95, 30.82, 9, 30.5, 0, -8, -16.52, 30.67, 5.7, 30.4, 0, -8.65, -14.11, 30.54, 4, 30.2, 0, -9.29, -11.7, 30.5, 3.8, 30.2, 1,
  -9.88, -9.28, 30.66, 4.1, 30.4, 1, -10.42, -6.87, 31.05, 4.3, 30.6, 1, -10.93, -4.5, 31.63, 3.8, 31.2, 1, -11.44, -2.13, 32.24, 2.7, 31.6, 1,
  -11.94, 0.28, 32.64, 1.3, 32.3, 1, -12.39, 2.73, 32.8, 0.3, 32.5, 1, -12.74, 5.2, 32.84, 0.1, 32.5, 1, -13.01, 7.68, 32.84, 0.9, 32.5, 1,
  -13.2, 10.17, 32.7, 2.2, 32.4, 1, -13.34, 12.63, 32.32, 3.5, 32, 1, -13.44, 15.07, 31.79, 4.1, 31.5, 1, -13.52, 17.53, 31.37, 3.6, 31.1, 0,
  -13.58, 20.01, 31.14, 2.7, 30.8, 0, -13.64, 22.51, 31.01, 3.2, 30.7, 0, -13.71, 25, 30.91, 6.4, 30.6, 0, -13.77, 27.5, 30.85, 10.5, 30.5, 0,
  -13.83, 29.99, 30.89, 12.2, 30.6, 0, -13.87, 32.48, 31.06, 10.3, 30.8, 1, -13.88, 34.97, 31.29, 5.5, 31, 1, -13.82, 37.45, 31.52, -0.5, 31.1, 1,
  -13.57, 39.93, 31.75, -6.1, 31.1, 1, -12.89, 42.31, 31.98, -10.2, 30.8, 1, -11.49, 44.33, 32.2, -12.5, 30.4, 1, -9.36, 45.57, 32.39, -13.2, 30.5, 1,
  -6.91, 45.8, 32.61, -13, 30.4, 1, -4.67, 44.88, 32.84, -12.1, 30.8, 1, -3.51, 42.73, 33.03, -10.1, 31.7, 0, -3.13, 40.27, 33.21, -7, 31.6, 0,
  -2.96, 37.79, 33.33, -3.5, 32.2, 0, -2.82, 35.29, 33.44, -1.1, 33.1, 0, -2.68, 32.8, 33.54, -0.2, 33.2, 0, -2.55, 30.31, 33.64, -0, 33.3, 0,
  -2.41, 27.82, 33.74, -0, 33.4, 0, -2.28, 25.33, 33.84, -0, 33.5, 0, -2.14, 22.84, 33.94, -0, 33.6, 0, -2.01, 20.35, 34.05, -0, 33.7, 0,
  -1.88, 17.85, 34.15, -0, 33.9, 0, -1.74, 15.36, 34.27, -0, 34, 0, -1.61, 12.87, 34.4, -0, 34.1, 0, -1.47, 10.38, 34.54, 0, 34.2, 0, -1.34, 7.89, 34.68, 0, 34.4, 0,
  -1.2, 5.4, 34.81, -0, 34.5, 0, -1.07, 2.91, 34.95, -0, 34.6, 0, -0.93, 0.43, 35.09, -0, 34.8, 0, -0.8, -2.06, 35.22, -0, 34.9, 0, -0.66, -4.55, 35.36, 0, 35.1, 0,
  -0.53, -7.04, 35.5, 0, 35.2, 0, -0.4, -9.53, 35.63, 0, 35.3, 0, -0.26, -12.02, 35.79, 0, 35.5, 0, -0.14, -14.51, 35.98, -0.1, 35.7, 0,
  -0.04, -16.99, 36.21, -0.4, 35.9, 1, 0, -19.47, 36.54, -1.2, 36.2, 1, 0.02, -21.92, 37.02, -2.1, 36.5, 1, 0.02, -24.38, 37.4, -2.6, 37.1, 1,
  0.02, -26.88, 37.47, -2.1, 37.2, 1, 0.06, -29.36, 37.26, 0.2, 37, 1, 0.18, -31.83, 36.92, 4.4, 36.6, 1, 0.53, -34.27, 36.52, 9.8, 35.9, 1,
  1.31, -36.59, 36.07, 14.3, 35.5, 1, 2.76, -38.54, 35.6, 15.5, 34.9, 1, 4.82, -39.8, 35.08, 13, 34.5, 1, 7.2, -40.26, 34.54, 9.2, 34.1, 1,
  9.61, -39.95, 34.04, 6.4, 33.7, 1, 11.87, -38.99, 33.6, 5.4, 33.3, 1, 13.85, -37.55, 33.15, 5.2, 32.8, 1, 15.54, -35.78, 32.7, 4.5, 32.3, 1,
  17.05, -33.84, 32.23, 3.2, 31.9, 1, 18.48, -31.85, 31.77, 1.9, 31.5, 1, 19.91, -29.85, 31.32, 1.3, 30.9, 1, 21.34, -27.83, 30.98, 1.3, 30.5, 1,
  22.8, -25.81, 30.8, 1.2, 30.4, 1, 24.27, -23.8, 30.8, 0.8, 30.3, 1, 25.78, -21.81, 30.92, 0.3, 30.2, 1, 27.31, -19.85, 31.1, 0.8, 30.3, 1,
  28.84, -17.88, 31.26, 3, 30.2, 1, 30.29, -15.85, 31.4, 6.8, 30, 1, 31.5, -13.68, 31.53, 11.2, 29.9, 1, 32.21, -11.29, 31.66, 14.9, 30.1, 1,
  32.19, -8.81, 31.7, 16.6, 30.9, 1, 31.32, -6.49, 31.69, 15.6, 31, 1, 29.67, -4.65, 31.82, 11.8, 31.2, 1, 27.43, -3.62, 32.06, 5.8, 31.4, 1,
  24.97, -3.55, 32.25, 0.2, 31.9, 1, 22.62, -4.34, 32.39, -2.2, 32.1, 0, 20.64, -5.82, 32.55, -0.8, 32.2, 0, 19.19, -7.83, 32.72, 3.1, 32.4, 0,
  18.31, -10.15, 32.92, 6.2, 32.6, 0, 17.97, -12.61, 33.16, 6.8, 32.9, 0, 18, -15.09, 33.42, 6.8, 33.1, 0, 18.22, -17.56, 33.71, 7.5, 33, 1,
  18.48, -20.02, 34.01, 8.6, 32.3, 1, 18.72, -22.5, 34.24, 9.8, 31.8, 1, 18.97, -24.98, 34.42, 10.6, 31.5, 1, 19.21, -27.46, 34.6, 11.2, 31.2, 1,
  19.45, -29.94, 34.75, 11.6, 31.1, 1, 19.7, -32.42, 34.83, 11.3, 30.9, 1, 19.96, -34.9, 34.71, 9.3, 31.2, 1, 20.28, -37.35, 34.39, 5.1, 31.2, 1,
  20.62, -39.79, 33.96, -0.8, 33.2, 1, 20.75, -42.25, 33.56, -6.6, 33, 1, 20.24, -44.65, 33.26, -10.7, 32.9, 1, 18.8, -46.64, 32.97, -12.8, 32.7, 1,
  16.73, -47.96, 32.65, -12.9, 32.2, 1, 14.34, -48.56, 32.32, -10.5, 31.8, 1, 11.88, -48.53, 31.93, -5.8, 31.5, 1, 9.47, -48.06, 31.52, -0.4, 31.2, 1,
  7.09, -47.41, 31.15, 3.3, 30.8, 1, 4.71, -46.69, 30.88, 4.5, 30.6, 1, 2.33, -45.95, 30.75, 4.1, 30.4, 1, -0.05, -45.19, 30.79, 3.7, 30.5, 1,
  -2.42, -44.45, 30.99, 4, 30.7, 1, -4.8, -43.75, 31.28, 4.9, 31, 1, -7.2, -43.12, 31.57, 6.1, 31.3, 1, -9.65, -42.76, 31.87, 8, 31.6, 1,
  -12.1, -43, 32.18, 10.1, 31.9, 1, -14.18, -44.27, 32.51, 11.9, 32.1, 1, -15.61, -46.28, 32.76, 12.6, 32.3, 1, -16.57, -48.57, 33.04, 11.4, 32.3, 1,
  -17.39, -50.89, 33.44, 8.1, 32.3, 1, -18.18, -53.25, 33.61, 4.4, 32.9, 1, -18.95, -55.63, 33.59, 3, 32.9, 1, -19.7, -58.01, 33.51, 5, 32.8, 1,
  -20.44, -60.39, 33.41, 8.2, 32.8, 1, -21.16, -62.78, 33.24, 9.7, 32.8, 1, -21.79, -65.18, 32.96, 8.8, 32.7, 1, -22.21, -67.62, 32.71, 6.1, 32.4, 1,
  -22.2, -70.11, 32.59, 3, 32.3, 1, -21.34, -72.43, 32.52, 0.3, 32.2, 1, -19.59, -74.16, 32.44, -1.4, 32.1, 1, -17.24, -74.89, 32.31, -1.7, 32, 1,
  -14.77, -74.71, 32.2, -0.5, 31.9, 1, -12.48, -73.74, 32.16, 2.3, 31.9, 1, -10.48, -72.25, 32.16, 5.3, 31.9, 1, -8.65, -70.55, 32.15, 7.5, 31.9, 1,
  -6.74, -68.95, 32.13, 7.9, 31.8, 0, -4.65, -67.58, 32.12, 6.2, 31.8, 0, -2.43, -66.43, 32.11, 3.2, 31.8, 0, -0.14, -65.45, 32.1, 0.9, 31.8, 0,
  2.19, -64.56, 32.1, 0, 31.8, 0, 4.57, -63.8, 32.1, 0, 31.8, 0, 6.99, -63.17, 32.1, 0.3, 31.8, 0, 9.38, -62.46, 32.09, 0.8, 31.8, 0,
]

/** The rock's measured surface, 0.5 m apart. */
const RELIEF: Relief = {
  x0: -51.75, y0: -79.75, step: 0.5, nx: 176, ny: 260, base: 29, q: 0.14,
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
const { on, runs, thin, strip, fineTrack, lowTrack, trestles, way, cuttings } = mineTrack(F, open, groundAt)
/** Lifts, crests, brakes and the stop, m along the track. */
const PLACE = { lift1: 45, crest1: 83, lift2: 322, crest2: 360, lift3: 580, crest3: 647, brakes: 822, start: 857 }
/** Head lost per metre: a + b x head. */
const LOSSES: P2 = [0.012, 0.0012]

/** The boarded walkways beside the track, with their railings: from, to, half width left and right. */
const DECKS = [{ from: 736, to: 768, l: 1.95, r: 1.95 }, { from: 334, to: 354, l: 1.9, r: 0 }, { from: 700, to: 722, l: 0, r: 1.75 }]
function decks(p: Part, fine: boolean) {
  for (const d of fine ? DECKS : DECKS.slice(0, 2)) {
    const run = F.flatMap((f, i) => (f.s >= d.from && f.s <= d.to ? [i] : [])), K = thin(run, fine ? 6 : 12, fine ? 7 : 14)
    for (const [side, w] of [[1, d.l], [-1, d.r]]) {
      if (!w) continue
      const a = side * 1.05, b = side * w
      strip(p, K, [a, -0.14], [b, -0.14], [0, 1]); strip(p, K, [b, -0.14], [b, -0.62], [side, 0])
      if (fine) { strip(p, K, [a, -0.62], [b, -0.62], [0, -1]); strip(p, K, [a, -0.14], [a, -0.62], [-side, 0]) }
      for (const u of fine ? [0.42, 1.0] : [0.95]) { const h = fine ? 0.05 : 0.09; strip(p, K, [b, u - h], [b, u + h], [side, 0]); strip(p, K, [b - side * 0.06, u - h], [b - side * 0.06, u + h], [-side, 0]); if (fine) strip(p, K, [b, u + h], [b - side * 0.06, u + h], [0, 1]) }
      let far = 9
      for (let k = 1; k < run.length; k++) {
        far += Math.hypot(...sub(F[run[k]].p, F[run[k - 1]].p))
        if (far < (fine ? 2.8 : 6)) continue
        far = 0
        tube(p, [on(F[run[k]], b, -0.6), on(F[run[k]], b, 1.1)], fine ? [0.09, 0.09] : [0.13, 0.13], 3)
      }
    }
  }
}

// ---------------------------------------------------------------- rock ----
/**
 * The strata from the ground up: thickness, how far each stands out, tone (0 orange-red, 1 deeper red, 2 paler).
 * From photographs with solved cameras: thin ledges under the buttes at 39.8 to 43.3 m, one pale band
 * through both buttes at 46 to 46.9 m, sun-bleached tops over 57.5 m.
 */
const BEDS: Bed[] = [[z(39.6), 0, 0], [1.1, -0.3, 1], [1.1, 0.3, 0], [1.3, -0.25, 1], [2.9, 0.1, 0], [0.95, 0.08, 2], [10.7, 0, 0], [40, 0, 2]]
const BOLD: Bed[] = [[z(39.8), 0, 0], [2.6, -0.2, 1], [3.4, 0, 0], [1.25, 0.1, 2], [40, 0, 0]]

const rnd = (i: number, k: number) => { const s = Math.sin(i * 91.7 + k * 37.3) * 43758.5453; return s - Math.floor(s) }
type Clear = ReturnType<typeof way>
/**
 * The columns: sharp many-sided slabs, not Disneyland's round knobs, so they are drawn as prisms and not
 * through the mesher. Each stands on a measured summit and is split by joints; every length between two
 * joints is shifted, turned and broadened a little, and its top edge is worn off.
 */
function slabs(C: Column[], skins: Part[], beds: Bed[], clear: Clear, ground: (x: number, y: number) => number, o: { long: number; spread: number; most: number; worn: number; fine: boolean }) {
  // The faces of each length and the half-spaces it fills, so that faces buried in a neighbour are left out.
  interface Length { x: number; y: number; r: number; z0: number; z1: number; n: [number, number, number][]; faces: [V3[], V3, Part][] }
  const all: Length[] = []
  let kept = 0
  C.forEach((c, i) => {
    const q = c.id * 977 + i * 0.01, sides = o.fine ? 5 + Math.floor(rnd(q, 1) * 2) : 5, turn = rnd(q, 2) * 6.28, lift = rnd(q, 7) * 6.28, tilt = 0.12 + 0.3 * rnd(q, 8), girth = 0.84 + 0.34 * rnd(q, 9)
    const rim = Array.from({ length: sides }, (_, e) => ({ a: turn + ((e + 0.55 * rnd(q, e + 80)) * 6.283) / sides, r: 0.84 + 0.32 * rnd(q, e + 100) }))
    const ring = (x: number, y: number, r: number, h: number, t = 0): V3[] => rim.map((e) => [x + Math.cos(e.a) * r * e.r, y + Math.sin(e.a) * r * e.r, h + t * (Math.cos(e.a - lift) - 1) * r])
    // A slab that would stand in the trains' way is moved up to 1.6 m aside or drawn slimmer, or is left out.
    let [cx, cy] = [c.x, c.y]
    // It stands on the lowest ground under its rim, and goes to the bottom where the rock ends beside it.
    let base = c.foot
    const fits = (r: number) => {
      base = Math.min(c.foot, ...[0, 1, 2, 3, 4, 5, 6, 7].map((e) => ground(cx + r * Math.cos(e * 0.785), cy + r * Math.sin(e * 0.785)) - 0.6))
      for (let h = base; h <= c.top; h += 0.7) for (let k = 0; k < 9; k++) { const l = k ? r * 1.16 : 0; if (clear(cx + l * Math.cos(k * 0.785), cy + l * Math.sin(k * 0.785), h).d < 0.12) return false }
      return true
    }
    let slim = 0
    search: for (const k of [1, 0.85, 0.7]) for (const far of [0, 0.5, 1, 1.6]) for (let e = 0; e < (far ? 8 : 1); e++) {
      cx = c.x + far * Math.cos(e * 0.785); cy = c.y + far * Math.sin(e * 0.785)
      if (fits(c.r * girth * k * 1.15)) { slim = k; break search }
    }
    if (!slim) return
    kept++
    const tone = (h: number) => skins[bedAt(beds, cx, cy, h).tone]
    for (let top = c.top, k = 3; top > base + 0.05 && k < 40; k++) {
      let z0 = top - o.long * (0.55 + 0.9 * rnd(q, k))
      if (z0 < base + 0.8) z0 = base
      const first = top === c.top, r = c.r * girth * slim * Math.min(o.most, 1 + o.spread * (c.top - top)) * (first ? 0.92 : 0.92 + 0.2 * rnd(q, k + 60)), t = first ? Math.min(tilt, (0.2 * (top - z0)) / r, 0.4 / r) : 0
      const j = first ? 0 : 0.36, x = cx + j * (rnd(q, k + 20) - 0.5), y = cy + j * (rnd(q, k + 40) - 0.5), edge = Math.min(o.worn * (first ? 1 : 0.6), 0.4 * r, 0.6 * (top - z0)), level = [z0]
      for (let h = z0 + 0.3; h < top - edge - 2 * t * r * 1.2 - 0.2; h += 0.1) if (tone(h) !== tone(h - 0.1)) level.push(h)
      level.push(top - edge)
      const cap = ring(x, y, r - edge * 0.8, top, t), last = ring(x, y, r, top - edge, t), loops = level.map((h, l) => (l === level.length - 1 ? last : ring(x, y, r * (1 + 0.012 * (top - h)), h)))
      const L: Length = { x, y, r: r * 1.2, z0, z1: top - edge - 2 * t * r, n: [], faces: [] }
      for (let e = 0; e < sides; e++) {
        const f = (e + 1) % sides, u = last[f][1] - last[e][1], v = last[e][0] - last[f][0], w = Math.hypot(u, v), out: V3 = [u / w, v / w, 0]
        L.n.push([out[0], out[1], out[0] * last[e][0] + out[1] * last[e][1]])
        for (let l = 0; l + 1 < loops.length; l++) L.faces.push([[loops[l][e], loops[l][f], loops[l + 1][f], loops[l + 1][e]], out, tone((level[l] + level[l + 1]) / 2)])
        if (edge) L.faces.push([[last[e], last[f], cap[f], cap[e]], [out[0], out[1], 0.8], tone(top - 0.1)])
      }
      L.faces.push([cap, [0, 0, 1], tone(top - 0.1)])
      all.push(L)
      top = z0
    }
  })
  const cell = new Map<string, Length[]>(), key = (x: number, y: number) => `${Math.floor(x / 4)},${Math.floor(y / 4)}`
  for (const L of all) for (let p = -1; p <= 1; p++) for (let q = -1; q <= 1; q++) { const k = key(L.x + p * 4, L.y + q * 4), g = cell.get(k); if (g) g.push(L); else cell.set(k, [L]) }
  const within = (L: Length, v: V3) => v[2] >= L.z0 - 0.02 && v[2] <= L.z1 && L.n.every(([a, b, d]) => a * v[0] + b * v[1] <= d - 0.01)
  for (const L of all) for (const [pts, out, part] of L.faces) if (!(cell.get(key(L.x, L.y)) ?? []).some((M) => M !== L && pts.every((v) => within(M, v)))) poly(part, pts, out)
  return kept
}
/** The boulders and walls lower down: broader slabs of the same kind, only where the measured surface is steep; the slopes of red earth stay smooth. */
function blocks(H: Float32Array, fine: boolean): Column[] {
  const { nx, ny } = RELIEF, wall = H.map((h, i) => {
    // Not on the path's edge in the south-east, where fences and lamps make it rough.
    if (h < z(33.4) || h > z(42.8) || (RELIEF.x0 + (i % nx) * 0.5 > 25 && i < 90 * nx)) return -99
    let lo = h, hi = h
    for (let q = -2; q <= 2; q++) for (let p = -2; p <= 2; p++) { const v = H[i + p + q * nx]; if (v > 0 && i % nx > 1 && i % nx < nx - 2 && i >= 2 * nx && i < (ny - 2) * nx) { lo = Math.min(lo, v); hi = Math.max(hi, v) } }
    return hi - lo > (fine ? 2.2 : 3) ? h : -99
  }), out = pack(RELIEF, wall, z(33.4), fine ? 3.6 : 8.5, fine ? 0.8 : 0.6)
  wall.forEach((h, i) => { if (h > 0) H[i] = Math.min(H[i], h) })
  return out
}
/** The white travertine basin of the geysers, between the last curve and the station. */
const BASIN: P2[] = [[-5.5, -49.5], [-5, -45.2], [-11, -44], [-15.8, -45.5], [-26, -50.5], [-28.5, -45], [-29.5, -36], [-24, -34], [-18.5, -36.5], [-16.5, -41.2], [-9, -40.4], [-4, -44], [-1, -49]]
const inside = (x: number, y: number, P: P2[]) => P.reduce((c, a, i) => { const b = P[(i + P.length - 1) % P.length]; return a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0] ? !c : c }, false)
function rock(fine: boolean, [orange, red, pale, lime]: Part[], dark: Part) {
  const H = heights(RELIEF, DATUM), beds = fine ? BEDS : BOLD, clear = way(fine ? 7 : 1.5, fine ? 1.78 : 1.9, fine ? 3.2 : 3, 0.7), skins = [orange, red, pale]
  const surface = H.slice()
  const high = pack(RELIEF, H, z(fine ? 42.9 : 43.2), fine ? 1.65 : 3, fine ? 0.9 : 1.2), low = blocks(H, fine)
  const under = (x: number, y: number) => { const h = H[Math.round((x - RELIEF.x0) / RELIEF.step) + Math.round((y - RELIEF.y0) / RELIEF.step) * RELIEF.nx] ?? 0; return h > z(fine ? 31.9 : 32.6) ? h : 0.6 }
  const n = slabs(high.map((c) => ({ ...c, r: c.r * (c.top > z(54) ? 0.9 : 1.04) })), skins, beds, clear, under, { long: fine ? 4.6 : 40, spread: 0.022, most: 1.2, worn: fine ? 0.26 : 0, fine }) + slabs(low, skins, beds, clear, under, { long: 40, spread: 0.03, most: 1.15, worn: fine ? 0.4 : 0, fine })
  // Where a tunnel's roof was lowered under the slabs, it goes back to its measured height.
  F.forEach((f, k) => {
    if (open[k]) return
    const R = RELIEF, a = Math.round((f.p[0] - R.x0) / R.step), b = Math.round((f.p[1] - R.y0) / R.step)
    for (let q = -5; q <= 5; q++) for (let e = -5; e <= 5; e++) { const c = a + e + (b + q) * R.nx; if (Math.hypot(e, q) <= 5 && surface[c] > f.p[2] + 3.4) H[c] = Math.max(H[c], Math.min(surface[c], f.p[2] + 4.6)) }
  })
  if (process.env.REPORT) console.log(`${high.length} columns and ${low.length} blocks, ${n} clear of the trains, ${skins.reduce((q, w) => q + w.triangles, 0)} triangles`)
  const o: RockOptions = {
    foot: z(fine ? 31.9 : 32.6), top: z(60.4), h: fine ? 0.4 : 0.6, hz: fine ? 0.4 : 0.5, beds, smooth: fine ? 1 : 2, strength: 1, column: 2.6, block: fine ? 3.6 : 6, cut: 0.35, knob: 3.2, swell: 0.12, rise: [z(40), z(44)], faces: fine ? 3000 : 440,
    bore: (x, y, h) => clear(x, y, h).d,
    weight: (p) => (Math.abs(clear(...p).d) < 0.6 ? (fine ? 40 : 4) : p[2] < z(32.4) ? 0.6 : p[2] > z(43.5) ? 0.6 : p[2] > z(39) ? 2.5 : 1),
  }
  // The bore is dark from a little way in, so the mouth keeps a rim of rock.
  const deep = (i: number) => (fine ? [-2, 0, 2] : [0]).every((k) => !open[(i + k + F.length) % F.length])
  const m = cutBands(rockMesh(RELIEF, H, o), fine ? beds.slice(0, 5) : beds.slice(0, 3), 9)
  paint(m, (c) => {
    const w = clear(...c)
    if (w.near >= 0 && Math.abs(w.d) < 0.4 && deep(w.near)) return dark
    if (c[2] < z(34.6) && inside(c[0], c[1], BASIN)) return lime
    // The tones lie in the strata and nowhere else.
    // Over the ledges the slabs carry the bands; what shows between them is plain.
    const b = c[2] > z(43.3) ? 0 : bedAt(beds, ...c).tone
    return b === 2 ? pale : b === 1 ? red : orange
  }, 30)
}
/** The dinosaur's ribs in the south wall, over the last curve. */
function fossil(p: Part) {
  for (const [i, x] of [-4.6, -3.7, -2.4, -1.5, -0.4, 0.4, 1.8, 2.6].entries()) {
    const h = z(34.4) - 0.25 * Math.abs(i - 5), y = -42.5 - 0.1 * x, k = i % 2 ? 1 : -1
    tube(p, [[x, y + 0.5, h - 0.35], [x + 0.1 * k, y - 0.25, h], [x + 0.3 * k, y - 0.55, h - 0.75], [x + 0.35 * k, y - 0.45, h - 1.7]], [0.09, 0.1, 0.09, 0.05], 4)
  }
  tube(p, [[-5.2, -41.6, z(34.9)], [-6.8, -41.3, z(35.6)], [-8.3, -41.2, z(35.9)]], [0.12, 0.11, 0.07], 5)
}

// ----------------------------------------------------------- buildings ----
interface Paints { wood: Part; board: Part; roof: Part; tin: Part; pale: Part; cream: Part; rail: Part; orange: Part; green: Part; red: Part; dark: Part; window: Part; lamp: Part }

/** The station: u runs along the platforms, east-north-east; v to the mountain. */
const STATION = frame([4, -66], [0.92, 0.392])
function station(P: Paints, fine: boolean) {
  const S = STATION, { wood, roof, tin, cream, dark } = P, r = fine ? 0.15 : 0.22, deck = z(35.4), g = z(32)
  // The hall over the tracks: a broad low gable. Its west end is open where both tracks come in.
  pitch(roof, S, -11.7, 1, -3.7, z(38.75), 3, z(39.85)); pitch(roof, S, -11.7, 1, 8.7, z(38.45), 3, z(39.85))
  box(wood, S, -11.3, 1, 8.2, 8.4, g - 1, z(36), 'd'); box(wood, S, -11.3, 1, 5.4, 8.2, z(34.7), z(34.9), '01'); for (const u of fine ? [-11.1, -8, -5, -2, 0.8] : [-11.1, -5, 0.8]) post(wood, S, u, 8.3, z(36), z(38.5), r)
  poly(wood, [S(-11.3, -3.4, z(38.6)), S(-11.3, 8.4, z(38.4)), S(-11.3, 3, z(39.7))], dir(S, -1, 0, 0))
  box(wood, S, -11.3, -11.1, 5.2, 8.4, g - 1, z(36), 'd'); box(wood, S, -11.3, -11.1, -0.6, 0.45, g - 1, z(38.7), 'ud')
  // The south wing, its ridge along the platforms.
  pitch(roof, S, -12, 0.6, -3.4, z(38.75), -6.4, z(39.6)); pitch(roof, S, -12, 0.6, -10.9, z(37.85), -6.4, z(39.6))
  box(wood, S, -11.5, 0.2, -10.3, -3.6, g - 1, z(38), 'ud')
  for (const u of [-11.5, 0.2]) poly(wood, [S(u, -10.3, z(38)), S(u, -3.6, z(38)), S(u, -3.6, z(38.7)), S(u, -6.4, z(39.5))], dir(S, u < -5 ? -1 : 1, 0, 0))
  // The head house: its tin roof climbs towards the visitors, over a wall with louvres, and a porch in front.
  pitch(tin, S, 0.6, 10.2, 6.6, z(38.75), -2.3, z(41)); pitch(tin, S, 0.6, 10.2, -4.4, z(40.35), -2.3, z(41))
  box(wood, S, 1, 9.8, -4, 6.2, deck, z(38.7), 'ud2')
  poly(cream, [S(1, -4, z(38.6)), S(9.8, -4, z(38.6)), S(9.8, -4, z(40.4)), S(1, -4, z(40.4))], dir(S, 0, -1, 0))
  for (const u of [1, 9.8]) poly(wood, [S(u, -4, z(38.7)), S(u, 6.2, z(38.7)), S(u, -2.3, z(40.85)), S(u, -4, z(40.3))], dir(S, u < 5 ? -1 : 1, 0, 0))
  box(wood, S, 1, 9.8, -4, 6.2, g - 1, deck, 'd'); poly(dark, [S(1, -3.9, deck), S(9.8, -3.9, deck), S(9.8, -3.9, z(38.6)), S(1, -3.9, z(38.6))], dir(S, 0, -1, 0))
  pitch(roof, S, 0.8, 10, -7.7, z(37.35), -4, z(38.8))
  box(wood, S, 0.8, 10.2, -7.6, -4, g - 1, deck, 'd3')
  for (const u of fine ? [1.2, 3.9, 6.8, 9.6] : []) post(wood, S, u, -7.2, deck, z(37.5), r)
  // The east house, its gable to the visitors, in pale worn boards.
  const E = frame([S(14, 0, 0)[0], S(14, 0, 0)[1]], [-0.392, 0.92])
  pitch(roof, E, -5, 5, -3.9, z(38.2), 0, z(39.95)); pitch(roof, E, -5, 5, 3.6, z(38.3), 0, z(39.95))
  box(cream, E, -4.4, 4.6, -3.4, 3.2, deck, z(38.4), 'ud'); box(wood, E, -4.5, 4.7, -3.5, 3.3, g - 1, deck, 'd')
  for (const u of [-4.4, 4.6]) poly(cream, [E(u, -3.4, z(38.4)), E(u, 3.2, z(38.4)), E(u, 0, z(39.85))], dir(E, u < 0 ? -1 : 1, 0, 0))
  // Doorways to the platforms and a louvred window over them.
  for (const [a, b] of [[0.7, 2.9], [-3, -0.8]]) poly(dark, [E(-4.46, a, deck + 0.05), E(-4.46, b, deck + 0.05), E(-4.46, b, deck + 2.2), E(-4.46, a, deck + 2.2)], dir(E, -1, 0, 0))
  poly(dark, [E(-4.47, -0.45, z(38.05)), E(-4.47, 0.45, z(38.05)), E(-4.47, 0.45, z(39.05)), E(-4.47, -0.45, z(39.05))], dir(E, -1, 0, 0))
  // The lookout tower at the head house's west corner.
  const T = frame([S(0.7, -3.7, 0)[0], S(0.7, -3.7, 0)[1]], [0.92, 0.392]), leg = (a: number, b: number, h: number) => T(a * (1.55 - 0.45 * Math.min(1, (h - deck) / 5.6)), b * (1.55 - 0.45 * Math.min(1, (h - deck) / 5.6)), h)
  for (const a of [1, -1]) for (const b of [1, -1]) tube(wood, [leg(a, b, g - 1), leg(a, b, z(43.2))], [r, r], fine ? 4 : 3)
  box(wood, T, -1.45, 1.45, -1.45, 1.45, z(41.05), z(41.25), '')
  for (const h of fine ? [41.75, 42.15] : [42]) for (const s of [1, -1]) { box(wood, T, -1.45, 1.45, s * 1.4 - 0.05, s * 1.4 + 0.05, z(h) - 0.06, z(h) + 0.06, '01'); box(wood, T, s * 1.4 - 0.05, s * 1.4 + 0.05, -1.45, 1.45, z(h) - 0.06, z(h) + 0.06, '23') }
  if (fine) for (const s of [1, -1]) for (const [q0, q1] of [[deck, z(38.2)], [z(38.2), z(41)]]) { tube(wood, [leg(s, 1, q0), leg(s, -1, q1)], [0.09, 0.09], 3); tube(wood, [leg(s, -1, q0), leg(s, 1, q1)], [0.09, 0.09], 3); tube(wood, [leg(1, s, q0), leg(-1, s, q1)], [0.09, 0.09], 3); tube(wood, [leg(-1, s, q0), leg(1, s, q1)], [0.09, 0.09], 3) }
  pitch(tin, T, -1.5, 1.5, -1.6, z(43.15), 0, z(44)); pitch(tin, T, -1.5, 1.5, 1.6, z(43.15), 0, z(44))
  // Two stove-pipes.
  tube(P.rail, [S(9.2, -1.6, z(40.7)), S(9.2, -1.6, z(44.3))], [0.2, 0.2], fine ? 8 : 4, true)
  tube(P.rail, [S(10, 0.6, z(39.6)), S(10, 0.6, z(42.4))], [0.13, 0.13], fine ? 6 : 3, true)
  // BIG THUNDER MOUNTAIN RAILROAD, gold on brown, in front of the louvres.
  box(P.board, S, 3, 8.8, -4.75, -4.6, z(38.95), z(39.85), 'd')
  line(P.orange, S, 'BIG THUNDER MOUNTAIN RAILROAD', 3.25, 5.3, z(39.16), 0.42, -4.75, fine ? 0.15 : 0.2, true, 1.25, 0, !fine)
  if (fine) {
    for (const u of [4.4, 7.4]) box(dark, S, u - 0.7, u + 0.7, -4.06, -4, z(39.9), z(40.25), '3')
    for (const [u, v] of [[2.6, -7.4], [8.2, -7.4]] as P2[]) lantern(P, S, u, v, z(36.6))
    for (const u of [1.2, 9.6]) for (const q of [0.5, 1]) box(wood, S, Math.min(u, u < 5 ? 3.9 : 6.8), Math.max(u, u < 5 ? 3.9 : 6.8), -7.25, -7.15, deck + q - 0.05, deck + q + 0.05, '01')
  }
  // The little house east of it, and the flat shade roof over the queue to the west.
  gable(wood, tin, frame([24.6, -60.8], [1, 0.02]), [0, 4.4, -1.3, 2.6], z(32), z(35.3), z(36.3), 0.3)
  const Q = frame([-12.6, -80.6], [0.96, 0.18])
  pitch(roof, Q, 0, 6.5, 0.2, z(35.4), 3.8, z(35.8)); for (const u of [0.3, 6.2]) for (const v of [0.5, 3.5]) post(wood, Q, u, v, g - 1, z(35.4), r)
}

/** The way in: a dry log flume on posts across the path, a board house at its west end, and the ride's sign on it. */
function gate(P: Paints, fine: boolean) {
  const S = frame([16.8, -93.2], [0.951, 0.309]), g = z(31.2), { wood } = P, r = fine ? 0.13 : 0.2
  box(wood, S, -6.6, 6.6, -0.75, -0.6, z(33.7), z(34.75), 'd'); box(wood, S, -6.6, 6.6, 0.6, 0.75, z(33.7), z(34.75), 'd'); box(wood, S, -6.6, 6.6, -0.6, 0.6, z(33.6), z(33.75), '')
  for (const u of fine ? [-5.6, -2, 2, 5.8] : [-5.6, 5.8]) for (const v of [-0.85, 0.85]) post(wood, S, u, v, g - 0.6, z(34.9), r)
  gable(P.cream, P.roof, frame([S(-7.8, 0, 0)[0], S(-7.8, 0, 0)[1]], [-0.309, 0.951]), [-1.2, 1.3, -1, 1], g - 0.6, z(36.1), z(36.9), 0.25)
  // Two tall posts, the beam and the board they carry.
  for (const u of [-1.12, 1.12]) post(wood, S, u, -1.05, g - 0.6, z(37.2), fine ? 0.13 : 0.18)
  box(wood, S, -1.75, 1.75, -1.18, -0.92, z(36.85), z(37.15), '')
  box(P.board, S, -1.6, 1.6, -1.36, -1.2, z(34.95), z(35.8), '')
  if (!fine) return
  line(P.orange, S, 'BIG THUNDER MOUNTAIN', -1.42, 2.84, z(35.41), 0.24, -1.36, 0.16, true, 1.25)
  line(P.orange, S, 'RAILROAD', -0.62, 1.24, z(35.07), 0.22, -1.36, 0.16, true, 1.25)
  for (const h of [34.99, 35.74]) box(P.orange, S, -1.55, 1.55, -1.38, -1.36, z(h), z(h) + 0.025, '013')
  // The company's mark: BTM in an iron ring under the beam.
  tube(P.dark, Array.from({ length: 13 }, (_, i): V3 => S(0.36 * Math.cos((i * Math.PI) / 6), -1.05, z(36.35) + 0.36 * Math.sin((i * Math.PI) / 6))), Array(13).fill(0.035), 4)
  line(P.dark, S, 'BTM', -0.25, 0.5, z(36.2), 0.3, -1.05, 0.16, false)
  // The two ways in; the right one says LIGHTNING LANE, with a clock.
  for (const [u, words] of [[-2.7, ['STAND BY', 'ENTRANCE']], [2.55, ['LIGHTNING', 'LANE']]] as [number, string[]][]) {
    box(P.red, S, u - 0.55, u + 0.55, -1.0, -0.9, z(34.5), z(35.2), '')
    words.forEach((w, i) => line(P.pale, S, w, u - (i && w.length < 6 ? 0.28 : 0.45), i && w.length < 6 ? 0.56 : 0.9, z(34.93 - 0.24 * i), 0.18, -1.0, 0.17, true, 1, 0, true))
  }
  tube(P.pale, [S(2.55, -1.0, z(34.5)), S(2.55, -1.06, z(34.5))], [0.19, 0.19], 12, true)
  post(wood, S, 3.4, -1.05, g - 0.6, z(36.85), 0.09)
  for (const u of [-1.55, 1.55, 3.4]) { tube(P.dark, [S(u, -1.05, z(36.7)), S(u, -1.45, z(36.75))], [0.04, 0.04], 4); lantern(P, S, u, -1.45, z(36.15)) }
}

/** Tumbleweed, drowned by its flood: the saloon with its porch, and the sheds over the track. */
function town(P: Paints, fine: boolean) {
  const { wood, roof, tin, green, dark } = P, S = frame([-40.8, -14.2], [0.213, 0.977]), g = 0.1
  box(green, S, -4.7, -1, -2.1, 2.1, g, z(35.3), 'ud'); box(roof, S, -4.8, -0.9, -2.2, 2.2, z(35.2), z(35.35), 'd')
  box(green, S, -1, -0.8, -2.2, 2.2, z(33.4), z(35.9), 'd'); box(P.pale, S, -1.05, -0.65, -2.3, 2.3, z(35.9), z(36.05), '')
  pitch(roof, S, -0.8, 1.5, -2.1, z(33.35), 2.1, z(33.35), 0.12); for (const v of [-1.9, 1.9]) post(wood, S, 1.35, v, g, z(33.3), fine ? 0.09 : 0.15)
  gable(wood, roof, S, [1.7, 4.6, -1.7, 1.5], g, z(33.1), z(33.9), 0.2)
  const E = frame([S(-0.8, 0, 0)[0], S(-0.8, 0, 0)[1]], [-0.977, 0.213])
  for (const u of [-1.35, 0, 1.35]) { const w = 0.42; if (fine) box(P.pale, E, u - w - 0.1, u + w + 0.1, -0.05, 0, z(34.05), z(35.55), '3'); sheet(fine ? P.window : dark, [E(u - w, -0.07, z(34.15)), E(u + w, -0.07, z(34.15)), E(u + w, -0.07, z(35.45)), E(u - w, -0.07, z(35.45))]) }
  if (fine) { box(P.pale, E, -1, 1, -0.6, -0.52, z(33.5), z(33.95), ''); line(P.red, E, 'SALOON', -0.85, 1.7, z(33.58), 0.29, -0.6, 0.17, true) }
  // The gabled shed on the last bridge: its ridge along the track.
  const B = frame([18.55, -16.4], [0, 1]), side = (Q: Set, u0: number, u1: number, v: number, z0: number, z1: number) => box(wood, Q, u0, u1, v - 0.08, v + 0.08, z0, z1, 'ud')
  pitch(roof, B, -0.3, 6.2, -3.1, z(35), 0, z(37.55)); pitch(roof, B, -0.3, 6.2, 3.1, z(35), 0, z(37.55))
  for (const v of [-2.45, 2.45]) side(B, 0, 5.9, v, z(31), z(35.5))
  poly(wood, [B(0, -1.3, z(36.5)), B(0, 1.3, z(36.5)), B(0, 0, z(37.45))], dir(B, -1, 0, 0), true)
  // The shed at the second lift's foot: a plain roof that climbs with the track.
  const L = frame([-31.9, -30.4], [0.2, 0.98])
  poly(roof, [L(-0.2, -2.7, z(36.85)), L(8.2, -2.7, z(38.35)), L(8.2, 2.7, z(38.35)), L(-0.2, 2.7, z(36.85))], [0, 0, 1]); poly(wood, [L(-0.2, -2.7, z(36.7)), L(8.2, -2.7, z(38.2)), L(8.2, 2.7, z(38.2)), L(-0.2, 2.7, z(36.7))], [0, 0, -1])
  for (const v of [-2.7, 2.7]) poly(wood, [L(-0.2, v, z(36.7)), L(8.2, v, z(38.2)), L(8.2, v, z(38.35)), L(-0.2, v, z(36.85))], dir(L, 0, v, 0)); for (const [u, q] of [[-0.2, 36.7], [8.2, 38.2]]) poly(wood, [L(u, -2.7, z(q)), L(u, 2.7, z(q)), L(u, 2.7, z(q + 0.15)), L(u, -2.7, z(q + 0.15))], dir(L, u < 1 ? -1 : 1, 0, 0))
  for (const u of fine ? [0.2, 4, 7.8] : [0.2, 7.8]) for (const v of [-2.45, 2.45]) post(wood, L, u, v, z(32), z(36.6 + u * 0.18), fine ? 0.14 : 0.2)
  // The shed over the third lift's mouth, with a tin roof.
  const N3 = frame([-2.4, 38.7], [0, 1])
  pitch(tin, N3, 0, 5.8, 4.4, z(36.2), 0.2, z(37.4)); pitch(roof, N3, 0, 5.8, -4.2, z(35), 0.2, z(37.4))
  for (const v of [4.1, -3.8]) side(N3, 0.1, 5.5, v, 0.2, z(v > 0 ? 36.2 : 35.1))
  poly(wood, [N3(5.5, -3.8, z(35.1)), N3(5.5, -1.7, z(35.1)), N3(5.5, 2, z(35.6)), N3(5.5, 4.1, z(35.6)), N3(5.5, 4.1, z(36.2)), N3(5.5, 0.2, z(37.3))], dir(N3, 1, 0, 0), true)
  if (!fine) return
  // The lookout at the river's edge.
  const G = frame([35.9, -27], [0.766, -0.643])
  pitch(roof, G, -0.2, 3.3, -1.7, z(33.4), 0, z(34.1)); pitch(roof, G, -0.2, 3.3, 1.7, z(33.4), 0, z(34.1)); for (const u of [0.1, 3]) for (const v of [-1.4, 1.4]) post(wood, G, u, v, 0, z(33.5), fine ? 0.1 : 0.16)
}

/** The second station track, south of the first: from the switch before the station to the switch after it. */
function siding(rail: Part, timber: Part, fine: boolean) {
  const K: TrackFrame[] = ([[-17.6, -74.8], [-13.8, -74.3], [-10.2, -73.6], [-7, -72.4], [-3.4, -70.9]] as P2[]).map(([x, y], i, P) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], t = unit([b[0] - a[0], b[1] - a[1], 0]); return { p: [x, y, z(32.2)], t, left: [-t[1], t[0], 0], up: [0, 0, 1], s: 0 } })
  if (fine) { for (const c of [0.5, -0.5]) for (const s of [1, -1]) strip(rail, K, [c + s * 0.075, -0.075], [c, 0], [s, 1]) } else strip(rail, K, [0.62, 0.03], [-0.62, 0.03], [0, 1])
  if (!fine) { strip(timber, K, [1.15, -0.05], [-1.15, -0.05], [0, 1]); return }
  for (const f of K.flatMap((k, i) => (i ? [0, 0.5].map((q) => add(k.p, mul(sub(K[i - 1].p, k.p), q))) : [])).map((q, i) => ({ q, k: K[1 + (i >> 1)] }))) slab(timber, add(f.q, [0, 0, -0.25]), mul(f.k.left, 0.98), mul(f.k.t, 0.11), [0, 0, 0.1], 'aAd')
}

// --------------------------------------------------------------- write ----
/** Where the track runs in a cutting that the map's coarser ground closes over: m along the track, and the ground beside it (NAVD88). */
const cut = cuttings([
  { from: 510, to: 521, ground: 31.7 }, // out of the short tunnel after the helix
  { from: 280, to: 289, ground: 32.3 }, // from Tumbleweed into the rock
  { from: 242, to: 250, ground: 32.8 }, // out of the tunnel above the town
  { from: 305, to: 311, ground: 33.2 }, // out of the rock before the second lift
  { from: 768, to: 781, ground: 32.5 }, // round the dinosaur's wall
], z)
export const outlines = cut.outlines
/** The buttes are floodlit from below: strongest on their sides, and on the lone butte in the helix. */
const floodlight = (p: V3, n: V3) => (p[2] < 8 || p[1] < -48 ? 0 : Math.min(1, (p[2] - 8) / 6) * (0.35 + 0.5 * Math.max(0, 1 - Math.abs(n[2]))) * (Math.hypot(p[0] - 1, p[1] - 5) < 17 || Math.hypot(p[0] + 15, p[1] + 23) < 7 ? 1 : 0.4))
const COLOUR = {
  rock: { ...finish('btm-florida-rock', 0xcb7f59), floodlight }, clay: { ...finish('btm-florida-red', 0xba6d4d), floodlight }, pale: { ...finish('btm-florida-pale', 0xd89875), floodlight }, lime: finish('btm-florida-travertine', 0xddd5c3),
  dark: finish('btm-florida-shadow', 0x4a403c), rail: finish('btm-florida-rail', 0x7b4b3f), timber: finish('btm-florida-timber', 0x77695d), roof: finish('btm-florida-shingle', 0x8d8377),
  orange: finish('btm-florida-ochre', 0xe0a03c), green: finish('btm-florida-green', 0x4e7a6c), red: finish('btm-florida-sign', 0xa8443a), lamp: finish('neon-lantern', 0xf3d9a4),
}
function build(fine: boolean, below = false) {
  const p = Object.fromEntries(Object.keys(COLOUR).map((k) => [k, new Part()])) as Record<keyof typeof COLOUR, Part>
  // What has no colour of its own borrows the nearest: worn boards are the pale sandstone's, brown sign boards the rails', tin roofs the red rock's.
  const P: Paints = fine ? { wood: p.timber, board: p.rail, roof: p.roof, tin: p.clay, pale: p.lime, cream: p.pale, rail: p.rail, orange: p.orange, green: p.green, red: p.red, dark: p.dark, window: p.dark, lamp: p.lamp } : { wood: p.timber, board: p.rail, roof: p.timber, tin: p.clay, pale: p.pale, cream: p.pale, rail: p.rail, orange: p.orange, green: p.timber, red: p.clay, dark: p.rail, window: p.rail, lamp: p.pale }
  const count = () => Object.values(p).reduce((s, q) => s + q.triangles, 0), log: string[] = [], step = (name: string, f: () => void) => { const n = count(); f(); log.push(`${name} ${count() - n}`) }
  step('rock', () => rock(fine, [p.rock, p.clay, p.pale, fine ? p.lime : p.pale], fine ? p.dark : p.rail))
  step('track', () => { if (fine) fineTrack(p.rail, p.timber, 1.9); else lowTrack(p.rail, p.timber); siding(p.rail, p.timber, fine) })
  step('trestles', () => { const t = trestles(p.timber, fine); log.push(`(${t.bents} bents, ${t.missed} tries out of true)`) })
  step('decks', () => decks(p.timber, fine)); step('station', () => station(P, fine)); step('gate', () => gate(P, fine)); step('town', () => town(P, fine))
  if (fine) step('fossil', () => fossil(p.lime))
  if (below) step('cuttings', () => cut.draw(p.clay))
  console.log(log.join(', '))
  return (Object.keys(COLOUR) as (keyof typeof COLOUR)[]).filter((k) => p[k].triangles).map((k) => ({ part: p[k], material: (!fine && k === 'clay' ? { ...COLOUR[k], floodlight: undefined } : COLOUR[k]) as MaterialSpec }))
}

if (import.meta.main) {
  const name = 'Big Thunder Mountain Railroad', extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 30.7 }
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
    if (triangles + moving > (fine ? 40000 : 6500) || glb.length > (fine ? 1.5e6 : 250000)) throw new Error(`OVER BUDGET: ${triangles + moving} triangles, ${glb.length} bytes`)
    const out = new URL(`../models/wdw-big-thunder-mountain${fine ? `.${level}` : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles + moving} triangles, ${glb.length} bytes`)
  }
}
