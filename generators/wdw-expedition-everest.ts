/**
 * Expedition Everest - Legend of the Forbidden Mountain, Disney's Animal Kingdom, Florida: procedural, CC0-1.0.
 * bun generators/wdw-expedition-everest.ts [low|detail]
 * Writes models/wdw-expedition-everest.glb and .detail.glb. The rock's mesher is dlr-matterhorn-rock.ts.
 *
 * A Vekoma coaster (2006, designer Peter Clerx) through a mountain built by Walt Disney Imagineering under Joe Rohde. The trains climb through a
 * ruined temple into the mountain, stop before torn-up track, run backwards down a dark helix, stop again and drop out of a cave.
 * Frame: x east, y north, z up, metres about the catalog's anchor, 111,319.49 m to a degree of
 * latitude; bearing 0. Heights in the data are NAVD88; DATUM is y = 0.
 *
 * MEASURED in USGS 3DEP lidar (public domain), FL_Peninsular_FDEM_Orange_2018, flown 7 February 2019, 13 returns per m2:
 * - the mountain's whole surface, 0.5 m apart (RELIEF): summit 88.7 m, 57 to 59 m over the ground beside it (published 199.5 ft, 60.8 m);
 * - the open track: its height to about 0.3 m, and its plan, OSM's shifted by up to 3 m (the torn track lies 2.2 m south-east of OSM's
 *   line, the drop's mouth 1.9 m north of it);
 * - the temple's masonry (MASONRY), the show building's two roofs, and the ridges and eaves of the station and the village.
 * The skylines of four photos fit the measured mountain to 0.5 to 0.7 % of their width; the waterfall was traced from one of them.
 * PLAN: OSM's track ways, buildings and platforms. AERIAL: USGS NAIP (public domain): where snow is painted, the village's roofs, and a
 * train on the loop before the lift, 22 m long.
 * PUBLISHED: RCDB (2389) gives 3,884.5 ft (1,184 m) of track, 112 ft (34.1 m), a drop of 80 ft (24.4 m), 50 mph (80 km/h), 2:50 min; Wikipedia
 * 4,112 ft and a lift of 118 ft; six cars, 17 rows of two. The model drops 24.4 m, reaches 83 km/h, and its lift crest stands 32.7 m over the
 * lowest open track (1.4 m under RCDB's figure, but as the lidar has it). It has 1,030 m of track, 150 m less than RCDB: the open two thirds
 * are measured, so the hidden helix is probably longer than OSM draws it, or track run over twice is counted twice.
 *
 * ESTIMATED
 * - ALL HIDDEN TRACK between the first switch and the drop, and from the outer turn to the yeti's cave: OSM's plan, heights from an even
 *   flow. Where the second switch and the stub behind it lie is a guess; the stub is long enough for a train and rises until one stops.
 * - Banking (about half of what speed and curve would balance).
 * - The rock's ledges and flutes: the lidar gives the surface, the small forms on it follow the photos and are not copied one by one.
 * - Snow on sheer faces, which the aerial cannot see: a rule fitted to photos of 2017 and 2024.
 * - The show building's walls, seen in no open photo: plain, in a neutral tan.
 * - The shapes of the torn rails: from riders' photos, to about half a metre. The village's doors, windows and lanterns; which wall carries which
 *   colour, but for the red house with its latticed bay (photo of 2024). The place of the rock with the ride's name.
 *
 * PHOTOS: Wikimedia Commons (C), Flickr (F)
 *   F 54164703578, 54164735834, 54164736549, 54163550047, 54164882320, 54164702533, 54164703303, Roller Coaster Philosophy, 23 November 2024, CC BY 2.0:
 *     from the west across the river, from the south-west, the drop, the red house, the train in the station and on the first hill, the name
 *   F 42563553694 and 42563557824, HarshLight, January 2017, CC BY 2.0: the peaks from the west and the south-west
 *   F 2225999601, bunmun; 143511160, meshmar2; 2512185935, Joe Shlabotnik; all CC BY 2.0: the torn track and its flags
 *   F 36675098325, Sam Howzit, June 2016, CC BY 2.0: the mountain by night
 *   C "Ee-train.jpg", WillMcC, 2006, CC BY-SA 3.0: a train leaving the cave, its engine; C "Everest-train.jpg", the same: the lift's truss
 *   C "Expedition Everest (16616714283).jpg" and the set around it, Jennifer Lynn, 2015, CC BY 2.0: the lift's wall and stair, the temple's gate
 *
 * STATE: as photographed on 23 November 2024, the latest open set. The ride runs (Wikipedia, December 2026); a new yeti, announced in
 * August 2026, will be inside.
 * SIGN (beyond STYLE.md "Famous signs", as the coaster rework asks): EXPEDITION EVEREST on the canvas roped to the entrance rock, its brushed capitals
 * drawn after the photos of 2010 and 2024. The banner over the entrance and the bazaar's sign are left out.
 * NIGHT: the mountain is floodlit, lanterns hang in the village. The lights were violet when photographed in 2016; the map can only light it white.
 * NOTHING HERE is bare metal or glass: rails and truss are painted or rusted, the village's windows are shuttered.
 * LEFT OUT: trees and bamboo, fences, the yeti's shadow, the storage track and its shed, shrines, the Himalayan stage by the river.
 * The waterfalls are still sheets.
 *
 * The close-up model moves (STYLE.md, "Animation"): one empty train runs the whole ride: forwards to the torn track, backwards into the
 * mountain to the second switch, forwards down the drop and home. The hidden parts are run as well, unseen. Speeds come from the
 * energy check; station, first hill, lift and brakes are paced by estimate, and it does not stop to unload.
 */
import { heights, noise, paint, type Relief } from './dlr-big-thunder-rock'
import { box, dir, frame, pitch, post, type Set } from './dlr-big-thunder-mountain'
import { alp, cutLine, surface, type AlpOptions } from './dlr-matterhorn-rock'
import { measured, report } from './carowinds-fury-325'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts, type Journey } from './coaster-train'
import { add, dot, mul, poly, slab, tube, unit, type P2 } from './heidepark-krake'
import { mineTrack } from './mine-train-track'
import { strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type GlbOptions, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { inflateSync } from 'node:zlib'

/** NAVD88 height of the model's y = 0: the lowest ground the map draws under the ride. */
const DATUM = 29.9
const z = (navd: number) => navd - DATUM

/**
 * The ride as one line, every 2 m: from the hidden second switch down the drop and home, through the station, up the lift
 * and out to the torn end. x, y, z of the rails' tops (NAVD88), bank (degrees, positive leans left), the ground beside,
 * and 1 where the track runs in the open (0: inside the rock, the temple or the station).
 */
const MAIN = [
  15.5, 20.5, 64.2, -0, 62.6, 0, 16.37, 18.76, 63.73, -0.9, 63.2, 0, 17.11, 16.96, 63.26, -1.7, 62.8, 0, 17.36, 15.05, 62.77, -2.3, 62.3, 0,
  17.02, 13.14, 62.29, -2.6, 61.8, 0, 16.21, 11.38, 61.82, -2.7, 61.3, 0, 14.99, 9.87, 61.35, -2.6, 60.9, 0, 13.54, 8.58, 60.92, -2.4, 60.4, 0,
  11.88, 7.55, 60.49, -2.1, 60, 0, 10.08, 6.78, 60.06, -1.9, 59.6, 0, 8.23, 6.16, 59.64, -1.8, 59.1, 0, 6.33, 5.7, 59.22, -1.8, 58.7, 0, 4.4, 5.37, 58.8, -1.9, 58.3, 0,
  2.46, 5.11, 58.39, -2.2, 57.9, 0, 0.5, 5, 58, -2.5, 57.5, 0, -1.46, 5.05, 57.62, -2.7, 57.1, 0, -3.41, 5.35, 57.31, -2.8, 56.8, 0, -5.31, 5.93, 57.07, -2.5, 56.6, 0,
  -7.16, 6.65, 56.86, -2, 56.4, 0, -8.98, 7.46, 56.65, -1.1, 56.1, 0, -10.77, 8.32, 56.42, -0, 55.9, 0, -12.56, 9.16, 56.15, 1.2, 55.7, 0,
  -14.36, 9.98, 55.82, 2.6, 55.3, 0, -16.12, 10.77, 55.31, 4, 54.8, 0, -17.81, 11.45, 54.49, 5.4, 54, 0, -19.44, 11.98, 53.45, 6.7, 53, 0,
  -21.03, 12.43, 52.33, 8, 51.8, 0, -22.63, 12.86, 51.22, 9, 50.7, 0, -24.26, 13.26, 50.12, 9.5, 49, 0, -25.91, 13.58, 49.04, 9.5, 48.3, 0,
  -27.58, 13.8, 47.95, 8.7, 46.9, 1, -29.24, 13.95, 46.85, 7.4, 45.6, 1, -30.88, 14.05, 45.71, 6, 44.6, 1, -32.49, 14.14, 44.53, 4.9, 43.2, 1,
  -34.08, 14.23, 43.32, 4.8, 41.9, 1, -35.67, 14.34, 42.11, 5.9, 40.1, 1, -37.26, 14.47, 40.91, 8.3, 36.9, 1, -38.88, 14.61, 39.73, 11.7, 36.6, 1,
  -40.53, 14.71, 38.61, 15.7, 34.8, 1, -42.21, 14.74, 37.53, 19.9, 34.4, 1, -43.94, 14.73, 36.53, 23.9, 33.9, 1, -45.71, 14.65, 35.6, 27.5, 33.6, 1,
  -47.52, 14.49, 34.76, 30.6, 33.2, 1, -49.36, 14.2, 34.04, 33.1, 33, 1, -51.21, 13.71, 33.44, 35, 32.7, 1, -52.96, 12.89, 32.98, 36.3, 32.2, 1,
  -54.57, 11.74, 32.63, 37, 31.7, 1, -56.1, 10.49, 32.34, 37.2, 31.4, 1, -57.53, 9.12, 32.07, 37.2, 30.9, 1, -58.64, 7.48, 31.82, 37.1, 30.7, 1,
  -59.45, 5.67, 31.59, 36.9, 30.3, 1, -60.16, 3.81, 31.43, 36.8, 30, 1, -60.82, 1.92, 31.36, 36.7, 30, 1, -61.28, -0.02, 31.34, 36.6, 30, 1,
  -61.41, -2.02, 31.39, 36.6, 30, 1, -61.24, -4, 31.48, 36.5, 30.1, 1, -60.86, -5.96, 31.65, 36.5, 30.2, 1, -60.41, -7.89, 31.93, 36.6, 30.8, 1,
  -59.9, -9.79, 32.31, 36.7, 31.3, 1, -59.05, -11.53, 32.76, 36.9, 31.8, 1, -57.76, -12.99, 33.21, 37, 32.2, 1, -56.3, -14.3, 33.62, 37, 32.6, 1,
  -54.82, -15.57, 34.02, 36.9, 33.3, 1, -53.2, -16.67, 34.41, 36.7, 33.8, 1, -51.39, -17.4, 34.85, 36.4, 34, 1, -49.54, -17.88, 35.44, 35.9, 34.5, 1,
  -47.74, -18.23, 36.22, 35.4, 35.1, 1, -45.97, -18.38, 37.14, 34.8, 36.1, 1, -44.23, -18.35, 38.13, 34.2, 36.9, 1, -42.51, -18.23, 39.14, 33.7, 37.1, 1,
  -40.81, -17.93, 40.15, 33.1, 37.2, 1, -39.15, -17.43, 41.15, 32.4, 39.8, 1, -37.55, -16.79, 42.16, 31.4, 41.2, 1, -36.03, -15.99, 43.18, 29.9, 41.7, 1,
  -34.62, -14.97, 44.16, 27.9, 42.1, 1, -33.28, -13.79, 45.08, 25.2, 43.2, 1, -32, -12.51, 45.92, 21.5, 45.1, 1, -30.89, -11.03, 46.67, 17, 46, 1,
  -29.99, -9.36, 47.3, 11.8, 46.8, 1, -29.14, -7.61, 47.76, 6.3, 47.3, 1, -28.26, -5.84, 48.07, 0.9, 47.6, 0, -27.36, -4.06, 48.23, -3.8, 47.8, 0,
  -26.41, -2.31, 48.31, -7.6, 47.8, 0, -25.29, -0.65, 48.32, -10.3, 47.8, 0, -24.01, 0.88, 48.24, -12.1, 47.7, 0, -22.68, 2.37, 48.06, -13.2, 47.6, 0,
  -21.31, 3.81, 47.85, -13.7, 47.3, 0, -19.84, 5.15, 47.62, -13.5, 47.1, 0, -18.26, 6.34, 47.36, -12.7, 46.9, 0, -16.57, 7.35, 47.01, -11.3, 46.5, 0,
  -14.83, 8.23, 46.57, -9.5, 46.1, 0, -13.08, 9.09, 46.1, -7.4, 45.6, 0, -11.33, 9.94, 45.62, -5.5, 45.1, 0, -9.57, 10.75, 45.14, -3.8, 44.6, 0,
  -7.8, 11.55, 44.66, -2.4, 44.2, 0, -6.03, 12.34, 44.18, -1.3, 43.7, 0, -4.26, 13.13, 43.69, -0.4, 43.2, 0, -2.49, 13.93, 43.2, 0.3, 42.7, 0,
  -0.73, 14.73, 42.7, 1, 42.2, 0, 1.03, 15.54, 42.2, 1.7, 41.7, 0, 2.79, 16.34, 41.69, 2.7, 41.2, 0, 4.56, 17.15, 41.19, 3.9, 40.7, 0, 6.32, 17.95, 40.69, 5.1, 40.2, 0,
  8.08, 18.76, 40.2, 6.3, 39.7, 0, 9.82, 19.64, 39.75, 7.5, 39.2, 0, 11.54, 20.58, 39.35, 8.7, 38.9, 0, 13.25, 21.55, 39, 10, 38.5, 0,
  14.97, 22.51, 38.65, 11.6, 38.2, 0, 16.68, 23.49, 38.31, 13.6, 37.8, 0, 18.36, 24.52, 37.98, 15.9, 37.5, 0, 19.99, 25.66, 37.71, 18.2, 37.2, 0,
  21.59, 26.84, 37.55, 20.5, 37, 0, 23.17, 28.06, 37.45, 22.7, 36.9, 0, 24.66, 29.39, 37.36, 24.5, 36.9, 0, 26, 30.88, 37.29, 26, 36.5, 0,
  27.25, 32.44, 37.23, 27.3, 36.7, 0, 28.46, 34.03, 37.28, 28.3, 36.8, 0, 29.5, 35.71, 37.56, 29.2, 37.1, 1, 30.32, 37.47, 38.01, 29.9, 37.4, 1,
  31, 39.29, 38.5, 30.5, 37.8, 1, 31.56, 41.15, 38.97, 31, 38.1, 1, 31.95, 43.06, 39.4, 31.3, 38.4, 1, 32.07, 45.02, 39.78, 31.4, 38.5, 1,
  31.91, 47, 40.06, 31.2, 38.7, 1, 31.56, 48.96, 40.23, 30.8, 38.8, 1, 30.99, 50.87, 40.23, 30.2, 38.7, 1, 30.2, 52.7, 40.09, 29.5, 38.5, 1,
  29.2, 54.41, 39.82, 28.8, 38.4, 1, 28.03, 55.99, 39.47, 28.4, 38.1, 1, 26.79, 57.52, 39.07, 28.4, 37.8, 1, 25.49, 58.97, 38.64, 28.9, 37.4, 1,
  24.05, 60.29, 38.21, 29.8, 37, 1, 22.52, 61.5, 37.76, 31, 36.4, 1, 20.9, 62.57, 37.3, 32.2, 36, 1, 19.15, 63.41, 36.82, 33.2, 35.6, 1,
  17.32, 64.05, 36.32, 34, 35.2, 1, 15.44, 64.49, 35.8, 34.4, 34.7, 1, 13.51, 64.62, 35.29, 34.6, 34.2, 1, 11.57, 64.52, 34.81, 34.5, 33.8, 1,
  9.64, 64.26, 34.38, 34.5, 33.4, 1, 7.72, 63.82, 34.02, 34.5, 33, 1, 5.85, 63.2, 33.72, 34.6, 32.5, 1, 4.04, 62.39, 33.5, 34.9, 32.4, 1,
  2.29, 61.42, 33.34, 35.2, 32.2, 1, 0.66, 60.26, 33.27, 35.5, 32.2, 1, -0.81, 58.91, 33.29, 35.7, 32.4, 1, -2.19, 57.46, 33.39, 35.7, 32.7, 1,
  -3.28, 55.8, 33.56, 35.5, 33, 1, -3.84, 53.9, 33.79, 35.1, 32.7, 1, -4.13, 51.94, 34.07, 34.7, 32.9, 1, -4.39, 50, 34.45, 34.5, 33.1, 1,
  -4.51, 48.05, 34.89, 34.5, 33.4, 1, -4.38, 46.12, 35.39, 34.6, 33.8, 1, -4.05, 44.21, 35.89, 34.7, 34.5, 1, -3.45, 42.38, 36.41, 34.8, 35.1, 1,
  -2.48, 40.71, 36.94, 34.8, 35.5, 1, -1.35, 39.16, 37.5, 34.7, 36.2, 1, -0.13, 37.67, 38.04, 34.6, 36.7, 1, 1.28, 36.34, 38.5, 34.4, 37.2, 1,
  2.92, 35.26, 38.87, 33.9, 37.6, 1, 4.75, 34.51, 39.14, 33.2, 37.9, 1, 6.72, 34.23, 39.31, 32.2, 38.2, 1, 8.72, 34.29, 39.4, 31.4, 38.5, 1,
  10.7, 34.5, 39.44, 30.9, 39, 1, 12.69, 34.77, 39.47, 30.9, 39, 1, 14.65, 35.16, 39.47, 31.4, 39, 1, 16.5, 35.91, 39.44, 32.1, 39, 1,
  18.14, 37.04, 39.38, 32.8, 38.9, 1, 19.67, 38.33, 39.28, 33.3, 38.8, 1, 21.01, 39.8, 39.09, 33.7, 38.6, 1, 21.93, 41.55, 38.82, 33.9, 38.2, 1,
  22.6, 43.41, 38.55, 34.1, 38, 1, 23.13, 45.33, 38.35, 34.4, 37.7, 1, 23.43, 47.3, 38.2, 34.8, 37.4, 1, 23.39, 49.29, 38.08, 35.3, 37.1, 1,
  22.98, 51.24, 37.98, 35.9, 36.8, 1, 22.27, 53.11, 37.87, 36.4, 36.6, 1, 21.25, 54.82, 37.77, 36.8, 36.3, 1, 19.94, 56.32, 37.66, 37.1, 36, 1,
  18.38, 57.57, 37.56, 37.3, 35.7, 1, 16.6, 58.46, 37.47, 37.3, 35.1, 1, 14.67, 58.97, 37.42, 37.2, 34.8, 1, 12.67, 58.96, 37.43, 37, 34.2, 1,
  10.71, 58.57, 37.52, 36.6, 33.8, 1, 8.78, 58.07, 37.68, 36.2, 33.4, 1, 7.03, 57.17, 37.93, 35.6, 33.4, 1, 5.73, 55.69, 38.27, 34.9, 33.6, 1,
  4.66, 54.05, 38.68, 34.1, 33.6, 1, 3.64, 52.4, 39.14, 33.1, 33.5, 1, 2.89, 50.62, 39.65, 32, 33.5, 1, 2.67, 48.71, 40.16, 30.6, 34, 1, 2.7, 46.77, 40.66, 28.8, 36, 1,
  2.83, 44.84, 41.18, 26.4, 36.7, 1, 3.27, 42.99, 41.76, 23.4, 37.3, 1, 4.06, 41.25, 42.35, 19.8, 37.6, 1, 5.06, 39.6, 42.91, 15.8, 37.9, 1,
  6.17, 38.02, 43.42, 11.8, 38.3, 1, 7.33, 36.47, 43.92, 8.1, 38.6, 1, 8.49, 34.92, 44.39, 4.9, 39.6, 1, 9.67, 33.34, 44.74, 2.2, 40.5, 1,
  10.85, 31.74, 44.97, -0.2, 41.8, 1, 12.04, 30.13, 45.1, -2.8, 43.3, 1, 13.26, 28.55, 45.14, -5.9, 43.8, 0, 14.51, 26.99, 45.09, -9.6, 43.7, 0,
  15.7, 25.39, 44.99, -13.8, 43.7, 0, 16.79, 23.72, 44.84, -18.3, 44.3, 0, 17.66, 21.93, 44.6, -22.5, 44.1, 0, 18.11, 20.03, 44.21, -26, 43.7, 0,
  17.99, 18.11, 43.72, -28.5, 43.2, 0, 17.27, 16.32, 43.21, -30.1, 42.7, 0, 16.09, 14.79, 42.71, -30.8, 42.2, 0, 14.59, 13.57, 42.22, -30.7, 41.7, 0,
  12.88, 12.66, 41.74, -30.3, 41.2, 0, 11.04, 12.03, 41.27, -29.5, 40.8, 0, 9.14, 11.67, 40.77, -28.7, 40.3, 0, 7.21, 11.56, 40.25, -27.7, 39.8, 0,
  5.29, 11.7, 39.72, -26.5, 39.2, 0, 3.4, 12.07, 39.19, -24.9, 38.7, 0, 1.56, 12.65, 38.67, -22.9, 38.2, 0, -0.23, 13.39, 38.15, -20.3, 37.6, 0,
  -1.95, 14.26, 37.63, -17.2, 37.1, 0, -3.64, 15.22, 37.15, -13.4, 36.6, 0, -5.29, 16.26, 36.7, -9, 36.2, 0, -6.91, 17.36, 36.3, -4.2, 35.8, 0,
  -8.5, 18.5, 35.9, 0.7, 35.4, 0, -10.1, 19.64, 35.51, 5.2, 35, 0, -11.73, 20.73, 35.11, 8.9, 34.6, 0, -13.41, 21.74, 34.72, 11.5, 34.2, 0,
  -15.14, 22.68, 34.35, 12.8, 33.9, 0, -16.92, 23.54, 34.05, 13, 33.5, 0, -18.74, 24.34, 33.84, 12.2, 33.3, 0, -20.59, 25.08, 33.67, 10.7, 31.9, 0,
  -22.46, 25.78, 33.53, 8.9, 31.9, 0, -24.34, 26.46, 33.39, 7, 32, 0, -26.22, 27.1, 33.27, 5.2, 32.8, 1, -28.13, 27.69, 33.2, 3.6, 32.7, 1,
  -30.07, 28.2, 33.14, 2.4, 32.7, 1, -32.03, 28.57, 33.1, 1.5, 32.6, 1, -34.01, 28.84, 33.06, 1, 32.6, 1, -36, 29.08, 33.02, 0.6, 32.6, 1,
  -37.99, 29.3, 32.97, 0.4, 32.5, 1, -39.98, 29.47, 32.93, 0.3, 32.5, 1, -41.97, 29.59, 32.86, 0.2, 32.4, 1, -43.97, 29.68, 32.77, 0.1, 32.1, 1,
  -45.97, 29.76, 32.65, -0.1, 32, 1, -47.96, 29.84, 32.54, -0.2, 31.5, 1, -49.96, 29.92, 32.42, -0.4, 31.5, 1, -51.95, 29.98, 32.31, -0.6, 31.4, 1,
  -53.95, 30.08, 32.22, -0.8, 31.2, 1, -55.93, 30.33, 32.17, -0.9, 31.2, 1, -57.87, 30.83, 32.13, -0.9, 31.2, 1, -59.71, 31.6, 32.11, -0.9, 31.3, 0,
  -61.47, 32.55, 32.1, -0.7, 31.7, 0, -63.19, 33.58, 32.1, -0.6, 31.6, 0, -64.89, 34.63, 32.1, -0.4, 31.6, 0, -66.59, 35.68, 32.1, -0.4, 31.6, 0,
  -68.29, 36.74, 32.1, -0.3, 31.6, 0, -69.99, 37.79, 32.1, -0.4, 31.6, 0, -71.69, 38.84, 32.1, -0.6, 31.6, 0, -73.41, 39.87, 32.1, -0.9, 31.6, 0,
  -75.12, 40.91, 32.1, -1.1, 31.6, 0, -76.74, 42.07, 32.1, -1.3, 31.6, 0, -78.09, 43.54, 32.1, -1.4, 31.6, 0, -79.1, 45.26, 32.1, -1.4, 31.6, 0,
  -79.93, 47.08, 32.1, -1.3, 31.6, 0, -80.61, 48.96, 32.1, -1.1, 31.6, 0, -81.09, 50.9, 32.1, -0.8, 31.6, 0, -81.47, 52.87, 32.1, -0.6, 31.6, 0,
  -81.84, 54.83, 32.1, -0.4, 31.6, 0, -82.22, 56.8, 32.1, -0.3, 31.6, 0, -82.6, 58.76, 32.1, -0.2, 31.6, 0, -82.99, 60.72, 32.1, -0.3, 31.6, 0,
  -83.37, 62.69, 32.1, -0.4, 31.6, 0, -83.76, 64.65, 32.1, -0.6, 31.6, 0, -84.17, 66.61, 32.1, -0.8, 31.6, 0, -84.56, 68.57, 32.1, -1, 31.6, 0,
  -84.77, 70.55, 32.08, -1.2, 31.6, 0, -84.54, 72.54, 32.05, -1.3, 31.4, 1, -83.95, 74.44, 32, -1.3, 31.1, 1, -83.2, 76.3, 31.91, -1.3, 31.1, 1,
  -82.4, 78.13, 31.8, -1.3, 31.1, 1, -81.53, 79.92, 31.65, -1.4, 31.1, 1, -80.59, 81.68, 31.48, -1.5, 31, 1, -79.58, 83.39, 31.29, -1.7, 30.8, 1,
  -78.38, 84.98, 31.1, -2, 30.6, 1, -76.85, 86.25, 30.94, -2.2, 30.5, 1, -75.06, 87.12, 30.82, -2.3, 30.4, 1, -73.17, 87.75, 30.72, -2.5, 30.3, 1,
  -71.22, 88.2, 30.65, -2.6, 30.2, 1, -69.23, 88.39, 30.61, -2.6, 30.2, 1, -67.26, 88.11, 30.59, -2.6, 30.1, 1, -65.45, 87.26, 30.58, -2.5, 30.1, 1,
  -63.89, 86.02, 30.57, -2.2, 30.1, 1, -62.57, 84.52, 30.56, -1.9, 30.1, 1, -61.47, 82.85, 30.56, -1.6, 30.1, 1, -60.52, 81.09, 30.57, -1.2, 30.1, 1,
  -59.69, 79.27, 30.61, -0.8, 30.2, 1, -58.92, 77.43, 30.69, -0.6, 30, 1, -58.17, 75.58, 30.83, -0.4, 30.3, 1, -57.42, 73.74, 31.04, -0.2, 30.3, 1,
  -56.67, 71.91, 31.34, -0.1, 30.2, 1, -55.93, 70.1, 31.77, -0.1, 30.6, 1, -55.2, 68.34, 32.37, -0, 31.1, 1, -54.51, 66.64, 33.16, -0, 31.6, 1,
  -53.83, 64.99, 34.07, -0, 32.2, 1, -53.16, 63.36, 35.02, 0, 33.4, 1, -52.49, 61.72, 35.94, 0, 34.3, 1, -51.8, 60.05, 36.8, 0, 35.1, 1, -51.1, 58.33, 37.55, 0, 36.3, 1,
  -50.37, 56.57, 38.15, 0, 37.1, 1, -49.63, 54.75, 38.52, 0.1, 37.5, 1, -48.87, 52.9, 38.59, 0.2, 37.8, 1, -48.12, 51.07, 38.34, 0.3, 37.4, 1,
  -47.39, 49.27, 37.84, 0.4, 35.3, 1, -46.67, 47.54, 37.16, 0.6, 35.2, 1, -45.88, 45.86, 36.42, 0.8, 35.2, 1, -45, 44.21, 35.7, 1, 34.9, 1,
  -44.04, 42.59, 35.03, 1.3, 34.2, 1, -42.97, 41.02, 34.4, 1.5, 33.5, 1, -41.74, 39.56, 33.83, 1.7, 33, 1, -40.29, 38.27, 33.34, 1.9, 32.6, 1,
  -38.61, 37.26, 32.96, 2, 32.4, 1, -36.76, 36.55, 32.71, 2, 32.2, 1, -34.81, 36.12, 32.58, 1.9, 32.1, 1, -32.82, 35.91, 32.57, 1.8, 32.1, 1,
  -30.83, 35.93, 32.67, 1.6, 32.2, 1, -28.87, 36.28, 32.85, 1.5, 32.3, 0, -27, 36.94, 33.08, 1.3, 32.5, 0, -25.17, 37.71, 33.32, 1.2, 32.9, 0,
  -23.32, 38.45, 33.55, 1.2, 33.1, 0, -21.46, 39.15, 33.78, 1.3, 33.3, 0, -19.66, 39.99, 33.99, 1.4, 33.5, 0, -18.03, 41.13, 34.15, 1.6, 33.7, 0,
  -16.57, 42.49, 34.26, 1.7, 33.8, 0, -15.21, 43.96, 34.3, 1.7, 33.9, 0, -14.05, 45.58, 34.28, 1.7, 33.8, 1, -13.22, 47.39, 34.12, 1.6, 33.7, 1,
  -12.75, 49.31, 33.83, 1.4, 33.4, 1, -12.5, 51.26, 33.45, 1.1, 33, 1, -12.36, 53.21, 33.03, 0.8, 32.5, 1, -12.28, 55.16, 32.57, 0.6, 32, 1,
  -12.22, 57.1, 32.12, 0.4, 31.5, 1, -12.16, 59.06, 31.72, 0.2, 31.1, 1, -12.09, 61.03, 31.39, 0.1, 30.9, 1, -12.01, 63.02, 31.14, 0.1, 30.7, 1,
  -11.94, 65.01, 30.97, 0, 30.5, 1, -11.87, 67, 30.87, 0, 30.4, 1, -11.8, 69, 30.84, 0, 30.4, 1, -11.72, 71, 30.85, -0, 30.4, 1, -11.65, 73, 30.93, -0, 30.5, 1,
  -11.58, 74.99, 31.08, 0, 30.5, 1, -11.51, 76.98, 31.29, 0, 30.7, 1, -11.43, 78.96, 31.57, 0, 30.9, 1, -11.36, 80.93, 31.93, 0.1, 31.2, 1,
  -11.29, 82.89, 32.31, 0.1, 31.6, 1, -11.22, 84.85, 32.69, 0.2, 32, 1, -11.15, 86.82, 33.05, 0.4, 32.4, 1, -11.06, 88.79, 33.36, 0.6, 32.9, 1,
  -10.98, 90.78, 33.59, 0.9, 33.1, 1, -10.95, 92.77, 33.73, 1.3, 33.3, 1, -11.12, 94.76, 33.79, 1.6, 33.3, 1, -11.56, 96.71, 33.76, 2, 33.2, 1,
  -12.3, 98.56, 33.63, 2.3, 33.1, 1, -13.37, 100.23, 33.39, 2.5, 32.8, 1, -14.74, 101.65, 33.09, 2.6, 32.5, 1, -16.35, 102.79, 32.77, 2.8, 32.1, 1,
  -18.16, 103.57, 32.46, 2.8, 31.9, 1, -20.1, 103.97, 32.19, 2.9, 31.5, 1, -22.08, 104.02, 31.97, 2.9, 31.2, 1, -24.05, 103.74, 31.81, 2.9, 31, 1,
  -25.91, 103.02, 31.69, 2.9, 30.9, 1, -27.5, 101.82, 31.6, 2.8, 30.8, 1, -28.82, 100.32, 31.55, 2.7, 30.8, 1, -29.96, 98.68, 31.52, 2.5, 30.7, 1,
  -30.8, 96.87, 31.49, 2.3, 30.8, 1, -31.15, 94.9, 31.46, 2, 30.8, 1, -31.06, 92.91, 31.43, 1.6, 30.9, 1, -30.73, 90.94, 31.41, 1.2, 30.9, 1,
  -30.33, 88.98, 31.38, 0.8, 30.9, 1, -29.95, 87.01, 31.36, 0.5, 30.9, 1, -29.57, 85.05, 31.34, 0.3, 30.9, 1, -29.2, 83.08, 31.32, 0.1, 30.9, 1,
  -28.82, 81.12, 31.32, 0, 30.9, 1, -28.45, 79.15, 31.33, -0, 30.9, 1, -28.09, 77.19, 31.37, -0, 30.9, 1, -27.75, 75.22, 31.44, -0, 30.9, 1,
  -27.44, 73.25, 31.57, -0, 30.9, 1, -27.14, 71.28, 31.79, 0, 31.1, 1, -26.84, 69.34, 32.15, 0, 31.3, 1, -26.54, 67.44, 32.69, 0.1, 31.6, 1,
  -26.21, 65.6, 33.4, 0.1, 32, 1, -25.87, 63.82, 34.26, 0.1, 33, 1, -25.52, 62.09, 35.21, 0.1, 34.4, 1, -25.18, 60.39, 36.19, 0.1, 35, 1,
  -24.84, 58.69, 37.2, 0.1, 35.9, 1, -24.51, 57, 38.21, 0.1, 36.5, 1, -24.17, 55.31, 39.22, 0.1, 37.5, 1, -23.83, 53.61, 40.23, 0.1, 38.6, 1,
  -23.48, 51.92, 41.23, 0.1, 39.7, 1, -23.1, 50.23, 42.23, 0.1, 41.1, 1, -22.68, 48.54, 43.22, 0.1, 41.9, 0, -22.25, 46.86, 44.22, 0.1, 42.4, 0,
  -21.82, 45.18, 45.22, 0, 44.7, 0, -21.39, 43.51, 46.22, -0, 33.9, 0, -20.96, 41.83, 47.22, -0.1, 33.8, 0, -20.53, 40.15, 48.22, -0.1, 33.9, 0,
  -20.11, 38.47, 49.22, -0.1, 33.9, 1, -19.71, 36.78, 50.22, -0.1, 34.2, 1, -19.34, 35.09, 51.22, -0.1, 34.6, 1, -19.02, 33.39, 52.22, -0.1, 34.7, 1,
  -18.7, 31.68, 53.22, -0.1, 34.9, 1, -18.39, 29.98, 54.22, -0.1, 35.4, 1, -18.08, 28.27, 55.21, -0, 38.9, 1, -17.76, 26.57, 56.21, -0, 43.2, 1,
  -17.45, 24.87, 57.21, -0, 46, 1, -17.14, 23.16, 58.21, 0, 48.9, 1, -16.82, 21.46, 59.21, 0, 52.1, 1, -16.51, 19.75, 60.2, 0, 56.2, 1, -16.18, 18.02, 61.16, 0, 60, 1,
  -15.85, 16.26, 62.04, 0, 61.6, 1, -15.49, 14.44, 62.78, 0, 62.2, 1, -15.12, 12.53, 63.25, 0, 62.8, 1, -14.74, 10.57, 63.35, 0, 62.9, 1,
  -14.36, 8.62, 63.13, -0, 62.7, 1, -13.98, 6.72, 62.66, -0, 62.2, 1, -13.61, 4.85, 62.03, 0, 61.4, 1, -13.24, 3.01, 61.36, 0.2, 60.7, 1,
  -12.87, 1.15, 60.72, 0.5, 60.2, 1, -12.5, -0.74, 60.16, 1, 59.7, 1, -12.14, -2.65, 59.71, 1.8, 59.3, 1, -11.79, -4.59, 59.37, 2.7, 58.9, 1,
  -11.43, -6.55, 59.15, 3.8, 58.7, 1, -11.02, -8.5, 59.03, 4.8, 58.6, 1, -10.48, -10.42, 58.97, 5.6, 58.5, 1, -9.68, -12.26, 58.96, 6.2, 58.5, 1,
  -8.55, -13.9, 58.95, 6.6, 58.4, 1, -7.05, -15.22, 58.95, 6.8, 58.5, 1, -5.26, -16.08, 58.95, 6.8, 58.5, 1, -3.3, -16.47, 58.95, 6.7, 58.5, 1,
  -1.31, -16.41, 58.96, 6.3, 58.5, 0, 0.6, -15.82, 58.97, 5.8, 58.5, 0, 2.27, -14.73, 59, 5, 58.6, 0, 3.73, -13.37, 59.04, 4.1, 58.6, 0,
  5.14, -11.94, 59.09, 3.1, 58.6, 0, 6.56, -10.54, 59.15, 2.1, 58.6, 0, 7.99, -9.14, 59.22, 1.4, 58.7, 0, 9.42, -7.75, 59.32, 0.9, 58.8, 0,
  10.86, -6.37, 59.45, 0.8, 59, 0, 12.29, -4.98, 59.59, 1, 59.1, 0, 13.73, -3.6, 59.74, 1.4, 59.2, 0, 15.17, -2.22, 59.9, 1.9, 59.4, 0, 16.6, -0.83, 60.08, 2.3, 59.4, 0,
  17.98, 0.6, 60.3, 2.5, 59.7, 0, 19.23, 2.14, 60.58, 2.5, 60, 1, 20.35, 3.74, 61, 2.1, 60.4, 1, 21.39, 5.35, 61.57, 1.7, 61, 1, 22.43, 6.93, 62.22, 1.2, 61.5, 1,
  23.47, 8.52, 62.85, 0.7, 62.1, 1, 24.53, 10.12, 63.42, 0.4, 62.8, 1, 25.59, 11.73, 63.92, 0.2, 63.2, 1, 26.67, 13.36, 64.37, 0.1, 63.7, 1,
  27.74, 15, 64.78, 0, 64.3, 1, 28.83, 16.64, 65.15, 0, 64.1, 1, 29.91, 18.28, 65.51, 0, 53.1, 1,
]
/** The way the trains run backwards, hidden: the second switch, the helix, the first switch and the torn end; x, y, z, bank. All of it but the last 24 m is an estimate. */
const BACK = [
  15.5, 20.5, 64.2, 0, 16.37, 18.76, 63.73, -0.6, 17.1, 16.96, 63.26, -1.2, 17.35, 15.04, 62.77, -1.7, 17.01, 13.13, 62.29, -2.1, 16.2, 11.37, 61.81, -2.3,
  14.98, 9.86, 61.35, -2.6, 13.51, 8.57, 60.91, -2.6, 11.85, 7.54, 60.48, -2.5, 10.05, 6.77, 60.06, -2.2, 8.2, 6.15, 59.64, -1.6, 6.29, 5.7, 59.21, -0.7,
  4.37, 5.34, 58.79, 0.4, 2.45, 4.85, 58.55, 1.6, 0.54, 4.31, 58.29, 2.8, -1.36, 3.75, 57.98, 4.1, -3.21, 3.13, 57.54, 5.5, -4.98, 2.37, 57.01, 7.3,
  -6.72, 1.54, 56.46, 9.8, -8.45, 0.7, 55.9, 13, -10.15, -0.2, 55.35, 17, -11.83, -1.14, 54.8, 21.3, -13.47, -2.15, 54.25, 25.5, -14.67, -3.61, 53.69, 29,
  -14.95, -5.54, 53.27, 31.7, -14.8, -7.51, 52.97, 33.6, -14.39, -9.46, 52.7, 34.8, -13.76, -11.33, 52.43, 35.6, -12.55, -12.88, 52.15, 36, -10.77, -13.72, 51.87, 36.3,
  -8.8, -13.83, 51.59, 36.5, -6.86, -13.43, 51.33, 36.6, -4.96, -12.85, 51.06, 36.6, -3.18, -11.99, 50.8, 36.7, -1.78, -10.61, 50.54, 36.8, -1.03, -8.77, 50.37, 36.7,
  -0.85, -6.78, 50.31, 36.6, -1.32, -4.84, 50.3, 36.5, -2.06, -2.98, 50.3, 36.4, -3, -1.22, 50.3, 36.5, -4.31, 0.3, 50.3, 36.7, -5.85, 1.57, 50.3, 37,
  -7.7, 2.31, 50.3, 37.2, -9.69, 2.46, 50.3, 37.2, -11.64, 2.07, 50.3, 37.1, -13.44, 1.18, 50.3, 36.6, -15.09, 0.06, 50.32, 36, -16.35, -1.48, 50.49, 35.1,
  -17.18, -3.25, 50.88, 34.1, -17.73, -5.1, 51.42, 33, -17.98, -7, 51.99, 32, -18.05, -8.92, 52.56, 31, -17.78, -10.81, 53.15, 30.1, -17.06, -12.58, 53.72, 29,
  -16.19, -14.29, 54.29, 27.7, -15.09, -15.85, 54.87, 26.1, -13.53, -16.98, 55.43, 24, -11.8, -17.84, 55.92, 21.6, -10.01, -18.61, 56.38, 18.8, -8.1, -19, 56.85, 15.8,
  -6.16, -18.99, 57.3, 12.7, -4.25, -18.6, 57.76, 9.7, -2.51, -17.71, 58.17, 7, -0.84, -16.65, 58.48, 4.8, 0.85, -15.59, 58.72, 3.1, 2.48, -14.46, 58.91, 1.9,
  3.98, -13.13, 59.03, 1.1, 5.39, -11.71, 59.09, 0.6, 6.8, -10.3, 59.15, 0.3, 8.24, -8.9, 59.23, 0.2, 9.68, -7.51, 59.33, 0.1, 11.11, -6.12, 59.46, 0.1,
  12.55, -4.73, 59.6, 0.1, 13.99, -3.35, 59.75, 0.1, 15.43, -1.97, 59.91, 0.1, 16.85, -0.58, 60.1, 0.1, 18.2, 0.88, 60.34, 0.1, 19.43, 2.43, 60.68, 0.1,
  20.54, 4.03, 61.15, 0.1, 21.59, 5.63, 61.73, 0.1, 22.62, 7.22, 62.37, 0, 23.67, 8.82, 62.98, 0, 24.73, 10.42, 63.54, 0, 25.8, 12.04, 64.03, 0, 26.87, 13.67, 64.47, 0,
  27.95, 15.31, 64.87, 0, 29.04, 16.95, 65.24, 0, 30.12, 18.6, 65.6, 0,
]
/** The mountain's measured surface, 0.5 m apart, rows from south to north, and where the aerial shows snow on it (1 m apart, 0 to 15). */
const RELIEF: Relief & { snow: string; snx: number; sny: number } = {
  x0: -43.75, y0: -38.75, step: 0.5, nx: 168, ny: 154, base: 30, q: 0.235, snx: 84, sny: 77,
  b64: [
    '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',
  ].join(''),
  snow: [
    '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',
  ].join(''),
}
/** The temple's measured top, NAVD88, in columns 1.8 m square: rows along the lift, uphill, each from west to east. */
const MASONRY = [
  [37.1, 36.7, 39.4, 40.8, 39.7, 40.2, 41.8, 38.6, 33],
  [36.5, 39.5, 42.9, 41.9, 41, 41.4, 42.5, 37.4, 33.1],
  [36.4, 44.8, 46.2, 48, 47.8, 47.2, 47.3, 41.3, 33.3],
  [36.1, 47.4, 48.6, 50.9, 50.9, 51.1, 49.6, 45.2, 33.6],
  [46.6, 51, 50.8, 52.1, 52.7, 52.7, 52.2, 47.2, 33.7],
  [47.3, 51.9, 53, 55.1, 55.3, 55.2, 55.3, 47.1, 34],
  [47.9, 53.7, 54.7, 56.3, 56.5, 57.3, 56, 47.5, 34.4],
  [48.9, 53.4, 55.8, 57.3, 57.9, 57.5, 54.1, 47.6, 34.7],
  [47.9, 54.5, 55.9, 58, 57.9, 57.8, 54.6, 47.8, 35.4],
  [41.6, 49.9, 54.5, 56.5, 56.5, 56.6, 51.5, 48.3, 35.9],
  [39, 33.5, 51.7, 51.6, 50.6, 51.5, 49.1, 36.7, 36.8],
]

// --------------------------------------------------------------- track ----
const SUB = 4
/** Frames along an open line of rows, `w` numbers each; its ends run straight on. */
function line(rows: number[], w: number): TrackFrame[] {
  const n = rows.length / w, row = (i: number) => rows.slice(i * w, i * w + 4), on = (a: number[], b: number[], k: number) => a.map((v, j) => v + (v - b[j]) * k)
  const A = [2, 1].flatMap((k) => on(row(0), row(1), k)), B = [1, 2, 3].flatMap((k) => on(row(n - 1), row(n - 2), k)), F = measured([...A, ...Array.from({ length: n }, (_, i) => row(i)).flat(), ...B], [0, 0, DATUM], SUB).slice(2 * SUB, (n + 1) * SUB + 1), s0 = F[0].s
  return F.map((f) => ({ ...f, s: f.s - s0 }))
}
const F = line(MAIN, 6), R = line(BACK, 4), row = (k: number, j: number) => MAIN[Math.min(MAIN.length / 6 - 1, k) * 6 + j]
const OPEN = F.map((_, k) => row(Math.floor(k / SUB), 5) === 1 && row(Math.ceil(k / SUB), 5) === 1)
const GROUND = F.map((_, k) => { const u = (k % SUB) / SUB, i = Math.floor(k / SUB); return z(row(i, 4) * (1 - u) + row(i + 1, 4) * u) })
const { on, runs: ring, thin, strip } = mineTrack(F, OPEN, GROUND)
/** The shared helper takes a closed circuit; this line has two ends, so nothing runs on from the torn end to the hidden start. */
const runs = (deep: number) => ring(deep).map((r) => { const k = r.findIndex((i, j) => j > 0 && i < r[j - 1]); return k < 0 ? r : r.slice(0, k) })
/** The trains' way through the rock; its last metres, before the torn end, hang in the open. */
const { way } = mineTrack(F, OPEN.map((o, k) => o && F[k].s < F[F.length - 1].s - 6.5), GROUND)
/** Places along the line, m: the cave mouth of the drop, the way home's brakes, the station's start, where the train loads, the lift's foot and crest, the temple's gate. */
const PLACE = { drop: 56, home: 473.7, station: 501.6, load: 539.1, lift: 771.7, crest: 843.3, gate: 795.1 }
const END = F[F.length - 1].s, AT = (s: number) => { let a = 0, b = F.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (F[m].s <= s) a = m; else b = m } return s - F[a].s < F[b].s - s ? a : b }
/** Head lost per metre: a + b x head. */
const LOSSES: P2 = [0.006, 0.0012]
const GAUGE = 1.1
const H = heights(RELIEF, DATUM), S0 = surface(RELIEF, H)

function rails(p: Kit, fine: boolean) {
  for (const run of runs(fine ? 3.5 : 2)) {
    const K = thin(run, fine ? 6 : 15, fine ? 7 : 17)
    if (!fine) {
      strip(p.dark, K, [1.1, -0.06], [-1.1, -0.06], [0, 1]); strip(p.dark, K, [1.1, -0.1], [-1.1, -0.1], [0, -1]); strip(p.rail, K, [0.66, 0.03], [-0.66, 0.03], [0, 1])
      for (let k = 0; k + 1 < K.length; k++) { const i = AT(K[k].s); if (F[i].p[2] - GROUND[i] > 1.2) for (const s of [1, -1]) strip(p.dark, [K[k], K[k + 1]], [s * 1.1, -0.06], [s * 0.9, -0.7], [s, -0.2]) }
      continue
    }
    for (const s of [1, -1]) {
      const c = (s * GAUGE) / 2, r = 0.1, Q: P2[] = [[c + r, -r], [c + 0.4 * r, 0], [c - 0.4 * r, 0], [c - r, -r], [c, -2 * r]]
      Q.slice(0, 4).forEach((q, k) => { const w = k === 3 ? Q[0] : Q[k + 1]; if (k === 3) return; strip(p.rail, K, q, w, [(q[0] + w[0]) / 2 - c, (q[1] + w[1]) / 2 + r]) })
    }
    let d = 0
    for (let k = 1; k < run.length; k++) {
      const f = F[run[k]]
      d += Math.hypot(...sub(f.p, F[run[k - 1]].p))
      if (d < 1) continue
      d = 0
      // Sleepers of old timber: no two quite as long as each other (photos of the drop).
      const e = noise(run[k] * 0.7, 3) - 0.5, w = 1.12 + 0.25 * e, m = 0.12 * e, h = 0.12, q = (l: number, u: number, x: number) => on(f, l + m, u, x)
      poly(p.dark, [q(w, -0.2, h), q(-w, -0.2, h), q(-w, -0.2, -h), q(w, -0.2, -h)], f.up)
      for (const s of [1, -1]) poly(p.dark, [q(w, -0.2, s * h), q(-w, -0.2, s * h), q(-w, -0.42, s * h), q(w, -0.42, s * h)], mul(f.t, s))
    }
  }
  // The chain, dark between the rails, on the lift.
  if (fine) strip(p.dark, thin(F.flatMap((f, i) => (f.s > PLACE.lift + 3 && f.s < PLACE.crest && OPEN[i] ? [i] : [])), 8, 6), [0.16, -0.14], [-0.16, -0.14], [0, 1])
}
/** The low model's bents: two legs every 9 m, where the track stands clear of the ground and nothing runs below. */
/** Bents stand under all open track but the lift's own span from the temple to the mountain. */
const BENTS = mineTrack(F, OPEN.map((o, i) => o && (F[i].s < 811.6 - 3 || F[i].s > 834.1 + 1)), GROUND)
function posts(p: Part) {
  let d = 9
  for (const run of BENTS.runs(0)) for (let k = 1; k < run.length; k++) {
    const i = run[k], f = F[i]; d += Math.hypot(...sub(f.p, F[run[k - 1]].p))
    if (d < 9 || f.p[2] - GROUND[i] < 1.4) continue
    const g = Math.max(0, GROUND[i] - 0.5), l = unit([f.left[0], f.left[1], 0]), legs = [1, -1].map((s): [V3, V3] => { const a = on(f, s * 0.8, -0.6); return [a, [a[0] + l[0] * s * 0.12 * (a[2] - g), a[1] + l[1] * s * 0.12 * (a[2] - g), g]] })
    if (!legs.every((q) => BENTS.free(q, 0.24, i, 4))) continue
    d = 0; for (const q of legs) tube(p, q, [0.24, 0.24], 3)
  }
}
/** The lift: a steel truss from the temple to the mountain, its webs crossed in curves, a stair on the west side and a stone wall beside that up the hill. */
function lift(p: Kit, fine: boolean) {
  const seg = (a: number, b: number, step: number) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => F[AT(a + ((b - a) * i) / n)]) }
  const a = 811.6, b = 834.1, K = seg(a, b, 2.2), T = seg(a, b, 30), r = 0.13
  for (const l of [1.12, -1.05]) {
    if (fine) {
      for (const u of [-0.55, -2.35]) tube(p.rail, [on(T[0], l, u), on(T[1], l, u)], [r, r], 4)
      for (let i = 0; i + 1 < K.length; i++) {
        const q = (u: number, k: number) => { const f = K[i], g = K[i + 1]; return add(mul(on(f, l, u), 1 - k), mul(on(g, l, u), k)) }
        // Two arcs back to back in each panel, as the photos of the lift show.
        for (const s of [1, -1]) tube(p.rail, [q(-0.55, s > 0 ? 0 : 1), q(-1.25, 0.5 - s * 0.1), q(-1.65, 0.5 - s * 0.1), q(-2.35, s > 0 ? 0 : 1)], [0.09, 0.09, 0.09, 0.09], 3)
        tube(p.rail, [q(-0.55, 0), q(-2.35, 0)], [0.09, 0.09], 3)
      }
    } else { strip(p.dark, T, [l, -0.45], [l, -0.95], [l, 0]); strip(p.dark, T, [l, -1.95], [l, -2.4], [l, 0]); for (let i = 0; i + 1 < K.length; i += 2) tube(p.dark, [on(K[i], l, -0.8), on(K[Math.min(i + 1, K.length - 1)], l, -2.2), on(K[Math.min(i + 2, K.length - 1)], l, -0.8)], [0.13, 0.13, 0.13], 3) }
  }
  if (!fine) strip(p.dark, T, [1.1, -2.4], [-1.05, -2.4], [0, -1])
  else for (const f of K) tube(p.rail, [on(f, 1.12, -2.35), on(f, -1.05, -2.35)], [0.08, 0.08], 3)
  // The stair: treads on the way up the hill, over the gap and down beside the curve at the top.
  for (const [s0, s1] of [[PLACE.lift + 4, 800.7], [a, 864.4]]) {
    if (!fine) { strip(p.stone, seg(s0, s1, 14), [2.25, -0.35], [1.15, -0.35], [0, 1]); continue }
    const Q = seg(s0, s1, 0.95)
    strip(p.dark, thin(Q.map((f) => AT(f.s)), 9, 8), [2.3, -0.62], [1.2, -0.62], [0, 1]); strip(p.dark, thin(Q.map((f) => AT(f.s)), 9, 8), [2.3, -0.72], [1.2, -0.72], [0, -1])
    for (const f of Q) { const c = on(f, 1.75, -0.42), l = unit([f.left[0], f.left[1], 0]), t = cross(l, [0, 0, 1]); slab(p.ochre, c, mul(l, 0.52), mul(t, 0.24), [0, 0, 0.05], 'dAa') }
    const post_ = Q.filter((_, i) => i % 3 === 0)
    for (const f of post_) tube(p.dark, [on(f, 2.32, -0.5), add(on(f, 2.32, -0.5), [0, 0, 1.35])], [0.04, 0.04], 3)
    tube(p.dark, thin(post_.map((f) => AT(f.s)), 8, 8).map((f) => add(on(f, 2.32, -0.5), [0, 0, 1.35])), post_.map(() => 0.04), 3)
  }
  // The stone wall on the hill, its top in broken steps.
  const W = seg(PLACE.lift - 2, 800.1, fine ? 1.9 : 6)
  for (let i = 0; i + 1 < W.length; i++) {
    const f = W[i], g = W[i + 1], up = 0.75 + (fine ? 0.5 * (noise(i * 1.3, 8) - 0.4) : 0), P = (q: TrackFrame, l: number, h: number): V3 => { const c = on(q, l, 0); return [c[0], c[1], h] }, top = f.p[2] + up, foot = Math.max(0, Math.min(GROUND[AT(f.s)], GROUND[AT(g.s)]) - 1.6)
    poly(p.stone, [P(f, 2.6, top), P(g, 2.6, top), P(g, 3.15, top), P(f, 3.15, top)], [0, 0, 1])
    for (const [l, s] of [[2.6, -1], [3.15, 1]]) poly(p.stone, [P(f, l, foot), P(g, l, foot), P(g, l, top), P(f, l, top)], mul(f.left, s))
    poly(p.stone, [P(f, 2.6, foot), P(f, 3.15, foot), P(f, 3.15, top), P(f, 2.6, top)], mul(f.t, -1)); if (i === W.length - 2) poly(p.stone, [P(g, 2.6, foot), P(g, 3.15, foot), P(g, 3.15, top), P(g, 2.6, top)], g.t)
  }
}
/** The torn end: both rails wrenched up and over to the right, with what is left of the sleepers. Drawn after photos of 2006 to 2010. */
function torn(p: Kit, fine: boolean) {
  const f = F[F.length - 1], f0 = unit([f.t[0], f.t[1], 0]), l0 = unit([f.left[0], f.left[1], 0]), P = (t: number, l: number, u: number): V3 => add(f.p, add(add(mul(f0, t), mul(l0, l)), [0, 0, u]))
  const L: V3[] = [P(0, 0.55, -0.1), P(1, 0.6, 0.9), P(1.6, 0.85, 2.2), P(1.9, 0.7, 3.5), P(1.95, 0.35, 4.4), P(1.9, -0.35, 4.75), P(1.85, -0.95, 4.65), P(1.8, -1.15, 4.8)]
  const Q: V3[] = [P(0, -0.55, -0.1), P(0.9, -0.5, 0.8), P(1.4, -0.35, 1.7), P(1.6, -0.55, 2.7), P(1.7, -1.1, 3.6), P(1.7, -1.9, 4.05), P(1.65, -2.6, 3.9), P(1.6, -2.85, 3.45)]
  const pick = (q: V3[]) => (fine ? q : q.filter((_, i) => i % 2 === 0 || i === 7)), r = fine ? 0.11 : 0.22
  for (const q of [pick(L), pick(Q)]) tube(fine ? p.rail : p.dark, q, q.map(() => r), fine ? 6 : 3, 'both')
  const plank = (a: V3, b: V3, w = fine ? 0.11 : 0.17) => { const d = sub(b, a), u = unit(d), s = unit(cross(u, f0)); slab(p.dark, mul(add(a, b), 0.5), mul(d, 0.5), mul(f0, w), mul(s, w * 0.8), fine ? '' : 'aA') }
  // Sleepers: whole between the rails at the foot, then broken ones hanging on one rail.
  const B: [V3, V3][] = [[P(0.5, 1.15, 0.45), P(0.5, -1.1, 0.35)], [P(1.05, 1.35, 1.15), P(1, -0.95, 0.95)], [P(1.4, 1.5, 1.7), P(1.4, 0.35, 1.75)], [P(1.65, 1.6, 2.35), P(1.65, -0.35, 2.3)], [P(1.8, 1.5, 3), P(1.8, 0.25, 3.05)], [P(1.95, 1.35, 3.75), P(1.95, 0.25, 3.95)], [P(1.95, 1, 4.75), P(1.95, -0.1, 4.2)], [P(1.5, 0.2, 2.7), P(1.5, -1.15, 1.95)], [P(1.7, -0.2, 3.5), P(1.7, -1.3, 3.05)], [P(1.7, -0.85, 4.35), P(1.7, -1.35, 3.4)], [P(1.7, -1.5, 4.7), P(1.7, -1.95, 3.55)]]
  B.forEach((q, i) => { if (fine || i % 2 === 0) plank(...q) })
}

// ---------------------------------------------------------------- rock ----
type Kit = { rock: Part; foot: Part; snow: Part; ice: Part; dark: Part; rail: Part; stone: Part; red: Part; ochre: Part; roof: Part; lamp: Part }
const ease = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t) }
const SNOW = inflateSync(Buffer.from(RELIEF.snow, 'base64'))
/** How snowy the aerial is at a place, 0 to 1. */
const seen = (x: number, y: number) => {
  const u = Math.max(0, Math.min(RELIEF.snx - 1.001, x - RELIEF.x0)), v = Math.max(0, Math.min(RELIEF.sny - 1.001, y - RELIEF.y0)), i = Math.floor(u), j = Math.floor(v), s = u - i, t = v - j, q = (a: number, b: number) => SNOW[b * RELIEF.snx + a] / 15
  return (q(i, j) * (1 - s) + q(i + 1, j) * s) * (1 - t) + (q(i, j + 1) * (1 - s) + q(i + 1, j + 1) * s) * t
}
/** Water and ice: points down each, the way it faces, half its width. The first is the waterfall beside the drop (traced from a photo), the second the ice in the north gully (aerial). */
const FALLS: { p: V3[]; out: P2; w: number }[] = [
  { p: [[-30.4, 18.6, z(49.4)], [-30.9, 18.8, z(44.8)]], out: [-0.95, 0.3], w: 0.45 }, { p: [[-31.4, 18.9, z(44.6)], [-34.3, 19, z(35)]], out: [-0.95, 0.3], w: 0.7 },
  { p: [[1.6, 21.5, z(56)], [-0.2, 26.4, z(40)]], out: [-0.25, 0.97], w: 0.9 },
]
function falls(x: number, y: number, h: number): { s: number; a: number; w: number } | undefined {
  let best: { s: number; a: number; w: number } | undefined
  for (const f of FALLS) {
    const [t, b] = f.p
    if (h > t[2] + 0.4 || h < b[2] - 0.2) continue
    const k = (t[2] - h) / (t[2] - b[2]), dx = x - t[0] - (b[0] - t[0]) * k, dy = y - t[1] - (b[1] - t[1]) * k, o = unit([...f.out, 0]), s = Math.abs(dx * -o[1] + dy * o[0]), a = dx * o[0] + dy * o[1]
    if (Math.abs(a) < 4 && s < 3 && (!best || s < best.s)) best = { s, a, w: f.w }
  }
  return best
}
/** The mouth the trains back into, off the open trench by the first switch. */
const SHUNT = R.filter((f) => f.s > R[R.length - 1].s - 62 && f.s < R[R.length - 1].s - 42)
const shunt = (x: number, y: number, h: number) => SHUNT.reduce((m, f) => { const n = Math.hypot(f.t[0], f.t[1]), dx = x - f.p[0], dy = y - f.p[1]; return Math.abs(dx * f.t[0] + dy * f.t[1]) / n > 0.6 ? m : Math.min(m, Math.max(Math.abs(dx * f.t[1] - dy * f.t[0]) / n - 1.6, h - f.p[2] - 2.6, f.p[2] - 0.7 - h)) }, 9)
function mountain(p: Kit, fine: boolean) {
  const clear = way(fine ? 6 : 3.5, fine ? 1.75 : 1.8, 3.3, fine ? 0.6 : 0.8)
  const groove = (x: number, y: number, h: number) => { const q = falls(x, y, h); return q ? Math.max(q.s - q.w - 0.2, -q.a - 0.45) : 9 }
  /** The cave over the drop is a broad vault, wider than the trains need (photos). */
  const M = F[AT(PLACE.drop + 1)], vault = (x: number, y: number, h: number) => { const t = unit([M.t[0], M.t[1], 0]), dx = x - M.p[0], dy = y - M.p[1], a = dx * t[0] + dy * t[1], s = dx * -t[1] + dy * t[0]; return a < -7 || a > 11 ? 9 : Math.max((Math.hypot(s / 3.1, Math.max(0, h - M.p[2] + 0.4 + a * 0.75) / 4.7) - 1) * 2.9, -(h - M.p[2] + 0.8 + a * 0.85), -a - 6) }
  const o: AlpOptions = {
    h: fine ? 0.5 : 0.7, hz: fine ? 0.5 : 0.7, smooth: 1, faces: fine ? 14200 : 2270, axis: [-4, 0], top: 58.3, rise: [22, 34],
    // Broken ledges on the peaks; tall flutes, folded like cloth, on the brown rock below.
    high: fine ? [3.4, 1.9, 0.85] : [6, 3.4, 0.7], low: fine ? [2.3, 8.5, 1.5] : [3.8, 11, 1.2],
    undercut: () => 0,
    bore: (x, y, h) => Math.min(clear(x, y, h).d, shunt(x, y, h), vault(x, y, h), groove(x, y, h)),
    weight: (q) => { const near = Math.min(Math.abs(clear(...q).d), Math.abs(vault(...q))) < 0.6; return near ? (fine ? 1.6 : 2) : q[2] > 38 ? (fine ? 1.8 : 4) : q[0] > 24 && q[1] < 2 ? 0.5 : q[2] < 4 ? 0.35 : 1 },
  }
  const { mesh, at } = alp(RELIEF, H, o), g = 0.6
  const lie = (x: number, y: number, h: number): V3 => { const n = [at(x + g, y, h) - at(x - g, y, h), at(x, y + g, h) - at(x, y - g, h), at(x, y, h + g) - at(x, y, h - g)], l = Math.hypot(...n) || 1; return [n[0] / l, n[1] / l, n[2] / l] }
  /** The two flat roofs behind the summit, unpainted grey. */
  const flat = (x: number, y: number, h: number) => x > 11 && x < 21 && ((h > z(64) && h < z(65.6) && y < 1.5) || (h > z(66) && h < z(67.6) && y > 7 && y < 19)) && S0(x + 1, y) - S0(x - 1, y) < 0.9 && lie(x, y, h)[2] > 0.85
  // Snow lies where the aerial shows it; on the sheer faces, which it cannot see, it follows the photos: nearly all of the peak, thin brown strata showing through, less and less down to a ragged line about 24 m up.
  const snow = (x: number, y: number, h: number) => {
    if (h < 17 || clear(x, y, h).d < 0.4 || vault(x, y, h) < 1) return -1
    const n = lie(x, y, h), blot = noise(x / 3.1 + h / 6 + 11, y / 3.1 + 3) - 0.5, seam = noise((x + y) / 9 + 5, h / 1.1 + (x - y) / 7) - 0.5, south = ease((-n[1] - 0.1) * 1.2), peak = ease((h - 37) / 9)
    // The southern cap, the small horn before it and the drop's own buttress keep more of their rock bare.
    const bare = 0.75 * ease(1.25 - Math.hypot((x - 6) / 6, (y + 14.5) / 7)) * ease((h - 33) / 3) + 0.4 * ease(1.2 - Math.hypot((x + 8) / 4, (y + 20) / 4)) + 0.4 * ease((-19 - x) / 5) * ease((33 - h) / 5) + 0.25 * ease((-24 - y) / 6)
    return 1.05 * (seen(x + n[0] * 0.6, y + n[1] * 0.6) - 0.45) + 0.62 * (n[2] - 0.45) + 0.32 * peak + 0.26 * ease((h - 21) / 10) - 0.26 + 0.6 * blot + 0.95 * seam * (1 - Math.max(0, n[2])) + 0.08 * south + 0.6 * ease((x - 14) / 4) * ease((y + 4) / 4) - bare - 1.5 * ease((0.55 - n[2]) / 0.3) * ease((noise((x - y) / 3.4 + 3, h / 1.25 + (x + y) / 9) - 0.6) / 0.12) - 0.5 * ease((noise(x / 4.5 + 21, y / 4.5 + h / 9) - 0.62) / 0.1) * ease((0.5 - n[2]) / 0.2)
  }
  /** The upper rock is a shade paler, and runs down the flutes in tongues. */
  const skin = (x: number, y: number, h: number) => h - 20 - 9 * (noise(x / 9, y / 9 + 2) - 0.5) - 17 * (noise(x / 2.8 + 7 + h / 30, y / 2.8 + h / 40) - 0.5)
  const a = cutLine(mesh, snow, fine ? 0.14 : 0.22), b = cutLine(a.mesh, skin, fine ? 0.22 : 0.34), Q = b.mesh, V = Q.v
  const key = (c: V3) => `${Math.round(c[0] * 200)},${Math.round(c[1] * 200)},${Math.round(c[2] * 200)}`, tone = new Map<string, Part>()
  for (let t = 0; t < Q.f.length; t += 3) {
    const c = [0, 1, 2].map((e) => (V[Q.f[t] * 3 + e] + V[Q.f[t + 1] * 3 + e] + V[Q.f[t + 2] * 3 + e]) / 3) as V3, w = clear(...c), f = falls(...c)
    const hid = (i: number) => { const n = F.length; return !OPEN[i] && !OPEN[Math.min(n - 1, i + 3)] && !OPEN[Math.max(0, i - 3)] }
    const inside = w.near >= 0 && Math.abs(w.d) < 1.1 && hid(w.near), deep = Math.abs(vault(...c)) < 0.8 && (c[0] - M.p[0]) * M.t[0] + (c[1] - M.p[1]) * M.t[1] < 0.6
    tone.set(key(c), inside || deep || Math.abs(shunt(...c)) < 0.9 ? p.dark : f && f.s < f.w + 0.3 && Math.abs(f.a) < 1.4 ? p.foot : flat(...c) ? p.roof : snow(...c) > 0 ? (lie(...c)[2] > 0.3 && c[2] > 24 && c[2] < 38 && noise(c[0] / 4 + 3, c[1] / 4 + 9) > 0.66 ? p.ice : p.snow) : skin(...c) > 0 ? p.rock : p.foot)
  }
  paint(Q, (c) => tone.get(key(c)) ?? p.rock, fine ? 30 : 36)
  for (const f of FALLS) {
    const [t, u] = f.p, n = unit([...f.out, 0]) as V3, c: P2 = [-n[1], n[0]], m = fine ? 5 : 2
    const E = Array.from({ length: m + 1 }, (_, k) => { const q = add(t, mul(sub(u, t), k / m)); let e = 2.4; while (e > -2 && at(q[0] + n[0] * e, q[1] + n[1] * e, q[2]) > 0) e -= 0.1; return add(q, mul(n, e + 0.24)) })
    for (let k = 1; k <= m; k++) { const back = dot(sub(E[k], E[k - 1]), n); if (back < 0) E[k] = sub(E[k], mul(n, back)) }
    for (let k = 0; k < m; k++) { const q = (j: number, s: number): V3 => { const w = f.w * (0.85 + (0.3 * j) / m) * (fine ? 1 : 1.3); return [E[j][0] + c[0] * w * s, E[j][1] + c[1] * w * s, E[j][2]] }; poly(p.ice, [q(k, 1), q(k, -1), q(k + 1, -1), q(k + 1, 1)], n) }
  }
}
/** The show building behind: two flat roofs at their measured heights over plain walls. */
function hall(p: Kit) {
  const block = (P: P2[], top: number, foot = z(31)) => {
    const area = P.reduce((s, q, i) => s + q[0] * P[(i + 1) % P.length][1] - P[(i + 1) % P.length][0] * q[1], 0), T = (q: P2, h: number): V3 => [q[0], q[1], h]
    P.forEach((a, i) => { const b = P[(i + 1) % P.length]; poly(p.ochre, [T(a, Math.max(0, foot)), T(b, Math.max(0, foot)), T(b, top + 0.5), T(a, top + 0.5)], mul([b[1] - a[1], a[0] - b[0], 0], Math.sign(area))); poly(p.ochre, [T(a, top), T(b, top), T(b, top + 0.5), T(a, top + 0.5)], mul([b[1] - a[1], a[0] - b[0], 0], -Math.sign(area))) })
    lid(p.roof, P, top)
  }
  block([[-3.4, -37.6], [8.1, -31.3], [28.2, -19.6], [28.4, -16], [23.4, -8.6], [21.4, -6], [12, -8], [6, -20], [2, -27.6], [-3.4, -29.6]], z(53.4)); block([[28.4, -16], [38, -5.6], [38.2, 8.4], [30, 3.4], [24, 0.6], [20, -3], [23.4, -8.6]], z(49.4))
}
function lid(p: Part, P: P2[], h: number, up = 1) {
  const q = [...P], cz = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  if (q.reduce((s, a, i) => s + cz([0, 0], a, q[(i + 1) % q.length]), 0) < 0) q.reverse()
  while (q.length > 2) {
    const i = q.findIndex((b, k) => { const a = q[(k + q.length - 1) % q.length], c = q[(k + 1) % q.length]; return cz(a, b, c) > 1e-9 && !q.some((e) => e !== a && e !== b && e !== c && cz(a, b, e) >= 0 && cz(b, c, e) >= 0 && cz(c, a, e) >= 0) })
    if (i < 0) break
    poly(p, [q[(i + q.length - 1) % q.length], q[i], q[(i + 1) % q.length]].map((e): V3 => [e[0], e[1], h]), [0, 0, up]); q.splice(i, 1)
  }
}

// -------------------------------------------------------------- temple ----
/** The ruined temple the lift climbs through: masonry in columns at the lidar's heights, crumbled at the top, open where the lift and, below it, the track to the lift pass. */
function temple(p: Kit, fine: boolean) {
  const O: P2 = [-21.35, 43.4], S = frame(O, [0.2425, -0.9702]), nu = MASONRY.length, nv = MASONRY[0].length
  type Cell = { u0: number; u1: number; v0: number; v1: number; pieces: [number, number][] }
  // Each measured column stands as four, broken off at different heights: the photos show narrow turrets.
  const split = fine ? 2 : 1, w = 1.8 / split
  const cells: (Cell | undefined)[][] = Array.from({ length: nu * split }, (_, i) => Array.from({ length: nv * split }, (_, j) => {
    const top = MASONRY[Math.floor(i / split)][Math.floor(j / split)], q = noise(i * 3.7 + 1, j * 5.3 + 2), e = noise(Math.floor(i / split) * 2.9 + 4, Math.floor(j / split) * 4.3 + 7), c = top > 46 ? 3.4 * (e - 0.55) + (q > 0.7 ? 1.5 : q < 0.3 ? -1.2 : 0) : q - 0.5
    if (top < 35.6) return undefined
    const u0 = i * w - 11.7, v0 = j * w - 8.1, T = z(top) + c, u = u0 + w / 2, v = v0 + w / 2, C = S(u, v, 0), hole: [number, number][] = []
    for (const f of F) if (Math.hypot(f.p[0] - C[0], f.p[1] - C[1]) < w * 0.5 + 1.95) { const d = Math.abs((C[0] - f.p[0]) * -f.t[1] + (C[1] - f.p[1]) * f.t[0]) / Math.hypot(f.t[0], f.t[1]); if (d < w * 0.5 + 1.55) hole.push([f.p[2] - 0.75, f.p[2] + 3.3]) }
    let P: [number, number][] = [[Math.max(0, z(31)), T]]
    for (const [a, b] of hole) P = P.flatMap(([x, y]): [number, number][] => (b <= x || a >= y ? [[x, y]] : [[x, a], [b, y]])).filter(([x, y]) => y - x > 0.3)
    return { u0, u1: u0 + w, v0, v1: v0 + w, pieces: P }
  }))
  const gaps = (a: [number, number], by: [number, number][]) => by.reduce((L: [number, number][], [x, y]) => L.flatMap(([c, d]): [number, number][] => (y <= c || x >= d ? [[c, d]] : [[c, x], [y, d]])).filter(([c, d]) => d - c > 0.05), [a])
  const low = z(44)
  for (let i = 0; i < cells.length; i++) for (let j = 0; j < cells[0].length; j++) {
    const c = cells[i][j]
    if (!c) continue
    const skin = (h: number) => (h < low ? p.foot : h < z(48.5) + 11 * (noise(i * 7.31, j * 5.77 + 5) - 0.5) - (i > 5 * split ? 0 : 3) ? p.red : p.stone)
    for (const [a, b] of c.pieces) {
      poly(b < low ? p.foot : p.stone, [S(c.u0, c.v0, b), S(c.u1, c.v0, b), S(c.u1, c.v1, b), S(c.u0, c.v1, b)], [0, 0, 1])
      if (a > 0.9) poly(p.dark, [S(c.u0, c.v0, a), S(c.u1, c.v0, a), S(c.u1, c.v1, a), S(c.u0, c.v1, a)], [0, 0, -1])
      const sides: [number, number, P2, P2, [number, number]][] = [[-1, 0, [c.u0, c.v0], [c.u0, c.v1], [-1, 0]], [1, 0, [c.u1, c.v0], [c.u1, c.v1], [1, 0]], [0, -1, [c.u0, c.v0], [c.u1, c.v0], [0, -1]], [0, 1, [c.u0, c.v1], [c.u1, c.v1], [0, 1]]]
      for (const [di, dj, A, B, n] of sides) for (const [x, y] of gaps([a, b], cells[i + di]?.[j + dj]?.pieces ?? [])) {
        const inside = cells[i + di]?.[j + dj] && cells[i + di]![j + dj]!.pieces.at(-1)![1] > y + 0.2
        const cut = !inside && x < low && y > low ? [[x, low], [low, y]] : [[x, y]]
        for (const [e, f] of cut) if (fine || !inside) poly(inside ? p.dark : skin((e + f) / 2), [S(...A, e), S(...B, e), S(...B, f), S(...A, f)], dir(S, n[0], n[1], 0))
      }
    }
  }
  if (!fine) return
  // The gate the trains climb in by: posts, a carved lintel and a cornice (photos from the train).
  const G = F[AT(PLACE.gate)], V = (u: number, v: number, h: number): V3 => { const t = unit([G.t[0], G.t[1], 0]); return [G.p[0] + t[0] * u - t[1] * v, G.p[1] + t[1] * u + t[0] * v, G.p[2] + h] }
  for (const s of [1, -1]) box(p.red, V, -0.5, 0.4, s * 2.1 - 0.35, s * 2.1 + 0.35, -1.6, 3.4, 'ud')
  box(p.stone, V, -0.6, 0.4, -2.9, 2.9, 3.4, 4.1, ''); box(p.ochre, V, -0.75, 0.4, -3.2, 3.2, 4.1, 4.4, ''); box(p.stone, V, -0.55, 0.4, -2.6, 2.6, 4.4, 5.5, 'd'); box(p.dark, V, -0.6, -0.55, -0.5, 0.5, 4.6, 5.2, '')
  // Slits in the tower's sides.
  for (const [i, j, h] of [[7, 0, 45.8], [8, 0, 45.6], [10, 2, 48.4], [10, 3, 48.6], [10, 5, 48.4]] as P3[]) {
    const c = cells[i * split]?.[j * split], e = cells[(i + 1) * split - 1]?.[j * split]
    if (!c || !e) continue
    if (j === 0) box(p.dark, S, c.u0 + 0.6, c.u0 + 1.2, c.v0 - 0.03, c.v0, z(h), z(h + 1.5), ''); else box(p.dark, S, e.u1, e.u1 + 0.03, c.v0 + 0.6, c.v0 + 1.2, z(h), z(h + 1.5), '')
  }
}
type P3 = [number, number, number]

// ------------------------------------------------------------- village ----
/** A flat-roofed block of the village on plan corners: battered plaster, a dark cornice and a parapet. */
function house(p: Kit, wall: Part, P: P2[], top: number, fine: boolean, foot = 31.6, cornice = true) {
  const c = P.reduce((s, q): P2 => [s[0] + q[0] / P.length, s[1] + q[1] / P.length], [0, 0] as P2), at = (q: P2, k: number, h: number): V3 => { const d = unit([q[0] - c[0], q[1] - c[1], 0]); return [q[0] + d[0] * k, q[1] + d[1] * k, z(h)] }
  P.forEach((a, i) => {
    const b = P[(i + 1) % P.length], n = sub(mul(add(at(a, 0, 0), at(b, 0, 0)), 0.5), [c[0], c[1], z(0)])
    poly(wall, [at(a, 0.35, foot), at(b, 0.35, foot), at(b, 0, top - 0.7), at(a, 0, top - 0.7)], n)
    if (!cornice || !fine) { poly(wall, [at(a, 0, top - 0.7), at(b, 0, top - 0.7), at(b, 0, top), at(a, 0, top)], n); return }
    poly(p.dark, [at(a, 0, top - 0.7), at(b, 0, top - 0.7), at(b, 0.3, top - 0.55), at(a, 0.3, top - 0.55)], [0, 0, -1]); poly(p.dark, [at(a, 0.3, top - 0.55), at(b, 0.3, top - 0.55), at(b, 0.3, top), at(a, 0.3, top)], n)
    poly(p.stone, [at(a, 0.3, top), at(b, 0.3, top), at(b, -0.35, top), at(a, -0.35, top)], [0, 0, 1]); poly(p.stone, [at(a, -0.35, top - 0.5), at(b, -0.35, top - 0.5), at(b, -0.35, top), at(a, -0.35, top)], mul(n, -1))
  })
  lid(p.roof, P.map((q): P2 => { const e = at(q, fine && cornice ? -0.3 : 0, 0); return [e[0], e[1]] }), z(fine && cornice ? top - 0.45 : top))
}
/** A window in the wall from a to b, `k` of the way along, its middle at h: dark timber round darker shutters. */
function shutter(p: Kit, a: P2, b: P2, k: number, h: number, w: number, tall: number) {
  const d = unit([b[0] - a[0], b[1] - a[1], 0]), S = frame([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], [d[0], d[1]])
  box(p.dark, S, -w / 2, w / 2, -0.42, -0.1, z(h - tall / 2), z(h + tall / 2), '3'); box(p.stone, S, -w / 2 - 0.15, w / 2 + 0.15, -0.5, -0.1, z(h + tall / 2), z(h + tall / 2 + 0.18), '3')
}
/** A hipped roof on a plan frame: eaves rectangle, ridge rectangle, and the soffit. */
function hip(p: Part, S: Set, e: number[], r: number[], ze: number, zr: number) {
  const A = [[e[0], e[2]], [e[1], e[2]], [e[1], e[3]], [e[0], e[3]]].map(([u, v]) => S(u, v, z(ze))), B = [[r[0], r[2]], [r[1], r[2]], [r[1], r[3]], [r[0], r[3]]].map(([u, v]) => S(u, v, z(zr))), N: P2[] = [[0, -1], [1, 0], [0, 1], [-1, 0]]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(p, [A[i], A[j], B[j], B[i]], add(dir(S, N[i][0], N[i][1], 0), [0, 0, 0.6])); poly(p, [A[i], A[j], add(A[j], [0, 0, -0.18]), add(A[i], [0, 0, -0.18])], dir(S, N[i][0], N[i][1], 0)) }
  poly(p, B, [0, 0, 1]); poly(p, A.map((q) => add(q, [0, 0, -0.18])), [0, 0, -1])
}
/** Prayer flags on a slack line from a to b: red, white, ochre and pale blue in turn. */
function flags(p: Kit, a: V3, b: V3, sag: number, size = 0.45) {
  const L = Math.hypot(...sub(b, a)), n = Math.round(L / (size * 1.9)), d = unit(sub(b, a)), at = (k: number): V3 => add(add(a, mul(sub(b, a), k)), [0, 0, -sag * 4 * k * (1 - k)]), K = [p.red, p.snow, p.ochre, p.ice], out = cross(d, [0, 0, 1])
  tube(p.dark, Array.from({ length: 7 }, (_, i) => at(i / 6)), Array(7).fill(0.025), 3)
  for (let i = 1; i < n; i++) { const q = at(i / n), e = mul(unit([d[0], d[1], 0]), size / 2), h = size * (1 + 0.4 * noise(i * 1.7, 4)); poly(K[i % 4], [add(q, e), sub(q, e), add(sub(q, e), [0, 0, -h]), add(add(q, e), [0, 0, -h])], out, true) }
}
/** The brushed, angular capitals of the ride's name: width and centre-lines, 1 high. */
const GLYPH: Record<string, [number, Pt[][]]> = {
  E: [0.62, [[[0.5, 0.95], [0.12, 1], [0.08, 0.5], [0.12, 0.02], [0.52, 0.05]], [[0.08, 0.52], [0.42, 0.55]]]], X: [0.68, [[[0.06, 1], [0.56, 0]], [[0.58, 1], [0.06, 0]]]],
  P: [0.6, [[[0.1, 0], [0.12, 1], [0.48, 0.84], [0.42, 0.55], [0.12, 0.44]]]], D: [0.68, [[[0.12, 0], [0.1, 1], [0.5, 0.78], [0.56, 0.35], [0.12, 0]]]],
  I: [0.3, [[[0.14, 1], [0.12, 0]]]], T: [0.62, [[[0.02, 0.95], [0.58, 1]], [[0.3, 0.97], [0.28, 0]]]],
  O: [0.7, [[[0.32, 1], [0.08, 0.5], [0.3, 0], [0.58, 0.48], [0.32, 1]]]], N: [0.72, [[[0.1, 0], [0.1, 1], [0.54, 0.05], [0.58, 1]]]],
  V: [0.66, [[[0.04, 1], [0.32, 0], [0.58, 1]]]], R: [0.64, [[[0.1, 0], [0.12, 1], [0.5, 0.82], [0.42, 0.56], [0.12, 0.48], [0.56, 0]]]], S: [0.56, [[[0.48, 0.92], [0.16, 0.98], [0.08, 0.68], [0.46, 0.4], [0.4, 0.06], [0.06, 0.08]]]],
}
function village(p: Kit, fine: boolean) {
  const r = fine ? 0.16 : 0.25
  // The two train sheds. Track and platforms run through them; the north one has a low ridge, the other slopes one way.
  const N = frame([-81, 48.2], [-0.143, 0.99]), Ln = 23.1, X = frame([-59.4, 31.2], [-0.826, 0.563]), Lx = 20.9
  for (const s of [1, -1]) pitch(p.roof, N, -0.3, Ln, s * 4.7, z(35.9), 0, z(37.95), 0.22)
  pitch(p.roof, X, -0.3, Lx, -3.7, z(36.75), 4.1, z(37.9), 0.22)
  poly(p.roof, [[-85.7, 47.9, z(36.3)], [-76.3, 48.5, z(36.5)], [-75, 45.8, z(36.6)], [-78.4, 40.2, z(37.2)], [-84.6, 41.6, z(36.6)]], [0, 0, 1], true)
  const side = (S: Set, u: number, v: number) => { const c = S(u, v, 0); return F.every((f) => f.s < PLACE.home || f.s > PLACE.lift || Math.hypot(f.p[0] - c[0], f.p[1] - c[1]) > 1.75) }
  for (const [S, L, vs, tops] of [[N, Ln, [-4.2, 4.2], [36.05, 36.05]], [X, Lx, [-3.3, 3.7], [36.7, 37.7]]] as [Set, number, number[], number[]][]) vs.forEach((v, e) => { const n = fine ? 6 : 3; for (let i = 0; i <= n; i++) { const u = 0.3 + ((L - 0.9) * i) / n; if (side(S, u, v)) post(p.stone, S, u, v, z(31.2), z(tops[e]), r + 0.06) } })
  // Walls behind the platforms, on the village's side, with their dark doors; platforms on either hand of the rails.
  box(p.ochre, N, 1, Ln - 1, 4.25, 4.45, z(31.2), z(36), 'ud'); box(p.ochre, X, 1, Lx - 1, 3.75, 3.95, z(31.2), z(37.7), 'ud')
  if (fine) { for (const u of [4, 9.5, 15, 19.5]) box(p.dark, N, u - 0.6, u + 0.6, 4.18, 4.25, z(32.5), z(34.6), '3'); for (const u of [4.5, 11, 16.5]) box(p.dark, X, u - 0.6, u + 0.6, 3.68, 3.75, z(32.5), z(34.6), '3') }
  const K = thin(F.flatMap((f, i) => (f.s > PLACE.station - 1 && f.s < PLACE.station + 50 ? [i] : [])), fine ? 4 : 12, 9)
  for (const s of [1, -1]) { strip(p.roof, K, [s * 1.35, 0.38], [s * (s > 0 ? 3.1 : 2.6), 0.38], [0, 1]); strip(p.dark, K, [s * 1.35, 0.38], [s * 1.35, -1], [-s, 0]); strip(p.stone, K, [s * (s > 0 ? 3.1 : 2.6), 0.38], [s * (s > 0 ? 3.1 : 2.6), -1], [s, 0]) }
  // The red house of the monastery, its latticed bay facing the drop.
  const E: P2[] = [[-68.5, 31.7], [-74.7, 23.5], [-69.4, 18.8], [-63.8, 27.9]]
  house(p, p.red, E, 41.6, fine)
  { const S = frame(E[2], [0.524, 0.852]), b = (q: Part, u0: number, u1: number, v0: number, v1: number, a: number, c: number, skip = '3') => box(q, S, u0, u1, v0, v1, z(a), z(c), skip)
    b(p.stone, 5.6, 9.2, -1.05, -0.05, 36.4, 40.3); b(p.dark, 5.4, 9.4, -1.25, 0, 40.3, 40.55); if (fine) { b(p.dark, 5.75, 9.05, -1.15, 0, 36.1, 36.4); for (let i = 0; i < 6; i++) for (const h of [37, 38.05, 39.1]) b(p.dark, 5.82 + i * 0.56, 6.18 + i * 0.56, -1.08, -1.05, h, h + 0.7, 'ud013'); for (const [u, h] of [[2.2, 45.5], [2.9, 46.4], [3.6, 44.4]]) tube(p.dark, [S(u, 0.6, z(41)), S(u, 0.6, z(h))], [0.05, 0.03], 3); for (const u of [0.3, 5, 10.3]) { b(p.dark, u - 0.2, u + 0.2, -0.1, 0.3, 41.6, 42.1, 'd'); b(p.dark, u - 0.09, u + 0.09, 0.01, 0.19, 42.1, 42.5, 'd') } } }
  // The bazaar beside it: stepped stone blocks.
  const A: P2[] = [[-92.8, 25.4], [-93.5, 34.8], [-88.6, 35.2], [-88, 24.2]], B: P2[] = [[-88.6, 36.4], [-79.4, 38.4], [-78.2, 26.9], [-79.9, 21.1], [-87.2, 23.2]]
  house(p, p.stone, A, 38, fine); house(p, p.stone, B, 39.7, fine); house(p, p.stone, [[-85.4, 23.8], [-85.6, 29], [-80.6, 29.2], [-80.8, 23.4]], 41, fine, 39)
  house(p, p.ochre, [[-79.2, 39], [-72.2, 34.2], [-74.9, 23.8], [-78.3, 27]], 37.8, fine, 31.6, false)
  if (fine) { for (const k of [0.28, 0.72]) shutter(p, A[0], A[1], k, 36, 1.5, 1.7); for (const k of [0.22, 0.5, 0.78]) { shutter(p, B[4], B[3], 1 - k, 37, 1.3, 1.7); shutter(p, B[4], B[3], 1 - k, 33.6, 1.5, 2.4) } for (const k of [0.3, 0.7]) shutter(p, E[1], E[2], k, 38.6, 1.2, 1.6) }
  // The queue's hall, under a broad hipped roof, its two wings and the small roofs towards the path.
  const Q = frame([-96.5, 61.5], [-0.143, 0.99])
  box(p.ochre, Q, -4.6, 6.6, -5.6, 5.8, z(31.6), z(37.3), 'ud'); hip(p.stone, Q, [-5.8, 7.6, -7, 7.2], [-1.2, 4.6, -2.4, 2.8], 37.2, 40.7)
  const W2 = frame([-92, 47.4], [-0.143, 0.99]); box(p.ochre, W2, 0.4, 8, -4.6, 4.4, z(31.6), z(36), 'ud'); pitch(p.stone, W2, 0, 8.6, 5, z(35.9), -4.9, z(37.6), 0.22); poly(p.ochre, [W2(0.4, -4.6, z(36)), W2(0.4, 4.4, z(36)), W2(0.4, -4.6, z(37.5))], dir(W2, -1, 0, 0))
  const W3 = frame([-107.4, 60.8], [-0.143, 0.99]); box(p.ochre, W3, -3, 4.2, -3.2, 3.2, z(31.6), z(36.4), 'ud'); pitch(p.stone, W3, -3.6, 4.8, 3.9, z(36), -3.9, z(37.5), 0.22)
  for (const [x, y, dx, dy, L, w] of [[-118.5, 52.4, 0.86, 0.5, 9, 3], [-111.5, 47.6, 0.8, 0.6, 7, 2.6]]) { const S = frame([x, y], [dx, dy]); box(p.red, S, 0.4, L - 0.4, -w + 0.7, w - 0.7, z(32.2), z(35.3), 'ud'); for (const s of [1, -1]) pitch(p.stone, S, 0, L, s * w, z(34.9), 0, z(37), 0.2); for (const [u, s] of [[0.4, -1], [L - 0.4, 1]]) poly(p.red, [S(u, -w + 0.7, z(35.2)), S(u, w - 0.7, z(35.2)), S(u, 0, z(36.8))], dir(S, s, 0, 0)) }
  // The pagoda at the entrance: a tiled skirt, and a second storey with its own roof.
  const T = frame([-108.7, 41.6], [0.76, -0.65])
  box(p.red, T, -4, 4, -4.1, 4.1, z(32.3), z(35.4), 'ud'); hip(p.roof, T, [-5.2, 5.2, -5.3, 5.3], [-3, 3, -3.1, 3.1], 35.3, 36.8); box(p.red, T, -2.8, 2.8, -2.9, 2.9, z(36.7), z(38), 'ud'); hip(p.roof, T, [-3.9, 3.9, -4, 4], [-1.6, 1.6, -1.7, 1.7], 37.8, 39)
  // The name, painted on canvas and roped to a standing rock before the entrance. The place is an estimate.
  const G = frame([-101.4, 29.8], [0.8, -0.6]), rock: [number, number, number, number, number][] = [[-3.1, 3, -1.5, 1.6, 32.3], [-2.9, 2.7, -1.3, 1.4, 34], [-1.7, 1.9, -0.9, 1.1, 36], [-1, 1, -0.6, 0.8, 38], [-0.45, 0.3, -0.3, 0.4, 39.3]]
  for (let i = 0; i + 1 < rock.length; i++) { const [a, b] = [rock[i], rock[i + 1]], q = ([u0, u1, v0, v1, h]: (typeof rock)[number]) => [G(u0, v0, z(h)), G(u1, v0 + 0.2, z(h)), G(u1 - 0.2, v1, z(h)), G(u0 + 0.3, v1, z(h))], A = q(a), B = q(b), n: P2[] = [[0, -1], [1, 0], [0, 1], [-1, 0]]; for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; poly(p.foot, [A[k], A[j], B[j], B[k]], add(dir(G, n[k][0], n[k][1], 0), [0, 0, 0.3])) } if (i === rock.length - 2) poly(p.foot, B, [0, 0, 1]) }
  const v = -1.62, board = (u: number, h: number) => G(u, v, z(h))
  poly(p.snow, [board(-2, 34.05), board(2.05, 34.2), board(2, 36.15), board(-1.95, 36)], dir(G, 0, -1, 0), true)
  const word = (t: string, u0: number, width: number, h0: number, h: number) => { const all = [...t].reduce((s, c) => s + GLYPH[c][0], 0), k = width / all; let x = 0; for (const c of t) { const x0 = x; strokes(p.dark, GLYPH[c][1], { width: fine ? 0.12 : 0.16, depth: 1, flat: true, place: (a, b, d) => G(u0 + (x0 + a) * k, v - 0.03 - d * 0.02, z(h0 + b * h + (x0 + a) * k * 0.035)) }); x += GLYPH[c][0] } }
  word('EXPEDITION', -1.85, 3.75, 35.18, 0.72); word('EVEREST', -1.55, 3.2, 34.22, 0.74)
  if (!fine) return
  for (const u of [-3.3, 3]) tube(p.stone, [G(u, -0.6, z(32)), G(u * 0.92, -0.6, z(38))], [0.14, 0.09], 4)
  flags(p, G(-3.05, -0.6, z(37.9)), G(-0.1, -0.3, z(39.1)), 0.5); flags(p, G(-0.1, -0.3, z(39.1)), G(2.78, -0.6, z(37.9)), 0.5)
  // Flag lines and lanterns in the village, over the lift's foot and across the gap at the torn track.
  const pole = (x: number, y: number, g: number, h: number): V3 => { tube(p.stone, [[x, y, z(g)], [x, y, z(h)]], [0.12, 0.07], 4); return [x, y, z(h - 0.15)] }
  const a = pole(-97.5, 27.5, 32, 39.4), b = pole(-77.5, 15.5, 31.5, 39.2), c = pole(-68, 13.5, 31.5, 38)
  flags(p, a, [-92.8, 25.3, z(37.9)], 0.5); flags(p, a, b, 2.2, 0.55); flags(p, b, c, 1, 0.55); flags(p, c, [-69.5, 18.9, z(41.4)], 0.6, 0.55)
  const e = pole(-15.9, 60.1, 33, 40), f = F[AT(PLACE.lift + 16)]
  flags(p, e, add(on(f, 2.9, 0), [0, 0, 1]), 0.9, 0.5)
  const t = F[AT(END - 6)], u = F[AT(END - 10)]
  for (const [q, s0, s1, h] of [[t, 5.2, -4, 5.2], [u, 4.6, -5, 3.6]] as [TrackFrame, number, number, number][]) { const S_ = (l: number): V3 => { const c = on(q, l, 0); return [c[0], c[1], Math.max(q.p[2] + h, S0(c[0], c[1]) + 0.4)] }; flags(p, S_(s0), S_(s1), 0.9, 0.42) }
  for (const [x, y, h] of [[-93.6, 30, 35], [-84, 21.8, 35], [-76.4, 25, 35], [-105.5, 37.6, 35], [-103.6, 53, 35]] as P3[]) { box(p.lamp, frame([x, y], [1, 0]), -0.16, 0.16, -0.16, 0.16, z(h), z(h + 0.36), ''); box(p.dark, frame([x, y], [1, 0]), -0.22, 0.22, -0.22, 0.22, z(h + 0.36), z(h + 0.46), ''); }
}

// --------------------------------------------------------------- train ----
/** The tea company's train, x forward and z over the rails' tops: five wagons of three rows, and at the back a wagon of two rows with a steam engine riding on it. */
function wagon(M: Record<'body' | 'seat' | 'dark' | 'red', MaterialSpec>, engine: boolean): CarParts {
  const body = new Part(), seat = new Part(), dark = new Part(), red = new Part(), S: Set = (u, v, w) => [u, v, w], L = 1.62, W = 0.86
  box(dark, S, -L - 0.05, L + 0.05, -W - 0.06, W + 0.06, 0.28, 0.42, ''); box(body, S, -L, L, W - 0.07, W, 0.42, 1.05, 'd'); box(body, S, -L, L, -W, -W + 0.07, 0.42, 1.05, 'd')
  for (const u of [-L, L - 0.07]) box(body, S, u, u + 0.07, -W + 0.07, W - 0.07, 0.42, 1.12, 'd23')
  poly(dark, [[-L, W - 0.07, 0.46], [L, W - 0.07, 0.46], [L, -W + 0.07, 0.46], [-L, -W + 0.07, 0.46]], [0, 0, 1])
  for (const u of engine ? [0.92, 0.0] : [0.62, -0.38, -1.38]) {
    box(seat, S, u - 0.1, u + 0.42, -0.76, 0.76, 0.46, 0.78, 'd0')
    for (const s of [1, -1]) box(seat, S, u - 0.12, u + 0.02, s * 0.38 - 0.29, s * 0.38 + 0.29, 0.78, 1.52, 'd')
    box(dark, S, u + 0.5, u + 0.57, -0.74, 0.74, 1.0, 1.07, '23')
  }
  tube(seat, [[L - 0.05, -0.7, 1.12], [L - 0.05, -0.7, 1.42], [L - 0.05, 0.7, 1.42], [L - 0.05, 0.7, 1.12]], [0.04, 0.04, 0.04, 0.04], 3)
  for (const u of [-1.05, 1.05]) for (const s of [1, -1]) tube(dark, [[u, s * 0.47, 0.17], [u, s * 0.66, 0.17]], [0.17, 0.17], 8, 'both')
  box(dark, S, -L - 0.32, -L, -0.07, 0.07, 0.25, 0.38, '')
  if (engine) {
    // An upright boiler with its chimney on the left, the cab with its round red roof on the right (photos of 2006 and 2024).
    tube(dark, [[-1.05, 0.38, 0.46], [-1.05, 0.38, 1.42], [-1.05, 0.38, 1.56]], [0.4, 0.4, 0.2], 10, true); tube(dark, [[-1.05, 0.38, 1.5], [-1.05, 0.38, 1.86], [-1.05, 0.38, 2.04]], [0.11, 0.11, 0.2], 8, true); tube(red, [[-1.05, 0.38, 1.22], [-1.05, 0.38, 1.32]], [0.42, 0.42], 10)
    box(body, S, -1.62, -0.72, -0.86, -0.06, 0.46, 1.85, 'd'); box(dark, S, -0.72, -0.7, -0.7, -0.22, 1.3, 1.7, '0'); box(dark, S, -1.4, -0.95, -0.88, -0.86, 1.3, 1.7, '3')
    const arc = Array.from({ length: 6 }, (_, i): P2 => [-0.46 - 0.5 * Math.cos((Math.PI * i) / 5), 1.83 + 0.34 * Math.sin((Math.PI * i) / 5)])
    for (let i = 0; i < 5; i++) poly(red, [[-1.72, ...arc[i]], [-0.6, ...arc[i]], [-0.6, ...arc[i + 1]], [-1.72, ...arc[i + 1]]] as V3[], [0, (arc[i][0] + arc[i + 1][0]) / 2 + 0.46, (arc[i][1] + arc[i + 1][1]) / 2 - 1.75])
    for (const [u, s] of [[-0.6, 1], [-1.72, -1]]) poly(red, arc.map(([a, b]): V3 => [u, a, b]), [s, 0, 0])
    poly(red, [[-1.72, -0.96, 1.83], [-0.6, -0.96, 1.83], [-0.6, 0.04, 1.83], [-1.72, 0.04, 1.83]], [0, 0, -1])
  }
  return [{ part: body, material: M.body }, { part: seat, material: M.seat }, { part: dark, material: M.dark }, ...(engine ? [{ part: red, material: M.red }] : [])]
}

// --------------------------------------------------------------- write ----
/** The mountain is floodlit after dark, in violet when it was photographed (2017): the light here is the map's own, kept low. */
const floodlight = (p: V3, n: V3) => 0.85 * Math.min(1, Math.max(0, (p[2] - 9) / 16)) * (0.3 + 0.35 * Math.max(0, 1 - Math.abs(n[2])))
const COLOUR = {
  rock: { ...finish('everest-rock', 0x8f776a), floodlight }, foot: { ...finish('everest-foot', 0x80655a), floodlight }, snow: { ...finish('everest-snow', 0xeef0ee), floodlight }, ice: { ...finish('everest-ice', 0xcbdfe0), floodlight },
  dark: finish('everest-timber', 0x4a4340), rail: finish('everest-rail', 0x74503f), stone: finish('everest-masonry', 0x9b8573), red: finish('everest-red', 0x975b51), ochre: finish('everest-plaster', 0xc2a67c), roof: finish('everest-roof', 0x8b8d8c), lamp: finish('neon-lantern', 0xf3cf86),
}
function build(fine: boolean) {
  const p = Object.fromEntries(Object.keys(COLOUR).map((k) => [k, new Part()])) as Record<keyof typeof COLOUR, Part>, log: string[] = []
  const step = (name: string, f: () => void) => { const n = Object.values(p).reduce((s, q) => s + q.triangles, 0); f(); log.push(`${name} ${Object.values(p).reduce((s, q) => s + q.triangles, 0) - n}`) }
  // The low model has six colours: ice is snow, the rails brown rock, plaster and red walls masonry.
  const P: Kit = fine ? p : { ...p, ice: p.snow, rail: p.foot, red: p.stone, ochre: p.stone, lamp: p.stone }
  step('mountain', () => mountain(P, fine)); step('hall', () => hall(P)); step('rails', () => rails(P, fine))
  step('trestles', () => (fine ? log.push(JSON.stringify(BENTS.trestles(P.dark, true))) : posts(P.dark))); step('lift', () => lift(P, fine)); step('torn end', () => torn(P, fine)); step('temple', () => temple(P, fine)); step('village', () => village(P, fine))
  console.log(log.join(', '))
  return (Object.keys(COLOUR) as (keyof typeof COLOUR)[]).filter((k) => p[k].triangles).map((k) => ({ part: p[k], material: COLOUR[k] as MaterialSpec }))
}
/** Up to the torn end, backwards down the helix to the second switch, and forwards down the drop and home. */
const PITCH = 3.66, CARS = 6, HALF = (PITCH * CARS) / 2
/** Where the train stands at the torn end, on the line it came by and on the one it leaves by. */
const STAND = END - HALF - 0.6, TURN = (() => { const q = F[AT(STAND)], d = (f: TrackFrame) => Math.hypot(...sub(f.p, q.p)), f = R.reduce((b, f) => (d(f) < d(b) ? f : b)); return f.s + dot(sub(q.p, f.p), f.t) + STAND - q.s })()
const JOURNEY: Journey = {
  losses: LOSSES, dwell: 12,
  legs: [
    { F, from: PLACE.load, hold: 4, runs: [{ to: PLACE.station + 95, speed: 4 }, { to: PLACE.station + 121, speed: 4 }, { to: PLACE.lift - 12 }, { to: PLACE.lift + 6, speed: 3, by: 5 }, { to: PLACE.crest, speed: 3 }, { to: END - HALF - 8 }, { to: STAND, speed: 1, by: 4 }] },
    { F: R, from: TURN, swing: 16, hold: 5, runs: [{ to: HALF + 0.05 }] },
    { F, hold: 0, runs: [{ to: PLACE.home - 4 }, { to: PLACE.station + 14, speed: 2.2, by: 6 }, { to: PLACE.load, speed: 2.2 }] },
  ],
}

if (import.meta.main) {
  const name = 'Expedition Everest', extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 58.2 }
  if (process.env.REPORT) report(F, AT(12), AT(PLACE.home), LOSSES, false)
  for (const level of ['low', 'detail']) {
    if (process.argv[2] && process.argv[2] !== level) continue
    const fine = level === 'detail', parts = build(fine), triangles = parts.reduce((s, q) => s + q.part.triangles, 0)
    let run: GlbOptions = {}, moving = 0
    if (fine) {
      const M = { body: COLOUR.rail, seat: COLOUR.stone, dark: COLOUR.dark, red: COLOUR.red }, car = wagon(M, false), q = train(F, [...Array(CARS - 1).fill(car), wagon(M, true)], JOURNEY, { pitch: PITCH, base: 2.1, off: 0.06, twist: 2, name: 'tea train' })
      console.log(q.report); run = q
      moving = q.nodes!.reduce((s, n) => s + n.parts.reduce((k, w) => k + w.part.triangles, 0), 0)
    }
    const glb = writeGlb(name, parts, extras, run)
    console.log(parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', '))
    if (triangles + moving > (fine ? 40000 : 6500) || glb.length > (fine ? 1.5e6 : 250000)) console.error(`OVER BUDGET: ${triangles + moving} triangles, ${glb.length} bytes`)
    const out = new URL(`../models/wdw-expedition-everest${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles + moving} triangles, ${glb.length} bytes`)
  }
}
