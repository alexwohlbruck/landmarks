/**
 * Seven Dwarfs Mine Train, Fantasyland, Magic Kingdom, Florida: procedural, CC0-1.0.
 * bun generators/wdw-seven-dwarfs-mine-train.ts [low|detail]
 * Writes models/wdw-seven-dwarfs-mine-train.glb and .detail.glb. The rock's mesher is dlr-big-thunder-rock.ts
 * and the track's drawing mine-train-track.ts, both shared with the two Big Thunder Mountains.
 *
 * A mine train of 28 May 2014 through a grassy hill of round boulders. Made by Vekoma (RCDB, Wikipedia),
 * designed by Walt Disney Imagineering under creative director Dave Minichiello (WESH, 2014); RCDB names
 * Peter Clerx as the coaster's designer.
 * TODAY: Wikipedia lists it as open. The newest open photographs are of January 2023 (train, track, station
 * mouth, cottage) and show what those of 2014 to 2017 show.
 * Frame: x east, y north, z up, metres about the catalog's anchor, 111,319.49 m to a degree of latitude;
 * bearing 0. Heights in the data are NAVD88; DATUM is y = 0.
 *
 * MEASURED in USGS 3DEP lidar (public domain), FL_Peninsular_FDEM_Orange_2018, flown 7 February 2019, 8
 * returns per m2, the newest there is:
 * - the hill, its lower shoulders and the loops' banks, 0.5 m apart (RELIEF): the top 50.6 m, 17 m over the
 *   paths. The lowest returns see between the branches of the made trees to the rock;
 * - the open track every 2.5 m: plan to about 0.3 m, height to about 0.2 m, bank more roughly;
 * - the cottage's ridges and eaves, the shelters' roofs, the entrance lodge, the hoist's tower. Plans are OSM's.
 * What is grass and what is rock (COVER) is read from the USGS NAIP aerial (public domain).
 * PUBLISHED: 2,000 ft (610 m), 34 mph (55 km/h), drops of 39 to 41 ft, two chain lifts, 5 cars of 2 rows of 2,
 * 2 min 50 s. The model has 582 m (OSM's line: 590 m), 44 to 48 km/h, a drop of 9.6 m (32 ft) from the second
 * lift and 8 m from the first, and a loop of 2 min 20 s.
 *
 * ESTIMATED
 * - EVERY HEIGHT OF HIDDEN TRACK, a quarter of the ride: the station, the way out of it, the tunnel under the
 *   first loop, and the second lift with its crest, drawn evenly between the measured mouths.
 * - The boulders: the surface they stand on is measured, but the place and size of each stone is invented.
 * - The bridge's bays, struts and brackets, the falls' and the pool's place and size, the hoist's mast, the
 *   lookout's place, after photographs without a solved camera. The south struts are shifted along the bridge to
 *   clear the trains below. The sign's place at the lodge, and which way it hangs.
 *
 * PHOTOS: Wikimedia Commons (C), Flickr (F)
 *   C "Seven Dwarfs Mine Train (22798615834).jpg", "(23058883139).jpg", "(23426902225).jpg" and others, Theme
 *     Park Tourist, 2015, CC BY 2.0; "(14004242576).jpg", "(14024173001).jpg", "(14027806414).jpg" and others,
 *     Josh Hallett, 2014, CC BY-SA 2.0: bridge, falls, drop, steps, rails, first lift; by night
 *   C "(16423406727).jpg", "(16629618021).jpg", "(16629612241).jpg", "(16008537794).jpg", "(16443704050).jpg",
 *     Jennifer Lynn, 2015, CC BY 2.0: the train, the lift and hoist, the sign and lodge, the hill from the south
 *   F 35301998564, Jared Lee, 2017, CC BY-SA 2.0; F 29141636810, Jared, 2016, CC BY 2.0: bridge and falls
 *   F 14062748348, 14062750188, 14062762329, 14246109711, HarshLight, 2014, CC BY 2.0: lift, shelters, hoist, lookout
 *   F 18683849136, Steven Miller, 2015; F 52635445502, 52636228719, 52636228839, 52636400980, Jeremy Thompson,
 *     2023, CC BY 2.0: the cottage from the front and behind, the station's mouth, the track as it is now
 *
 * SIGN (beyond STYLE.md "Famous signs", as the coaster rework asks): the entrance board, in its own uncial letters.
 * NIGHT: the crown of the hill is floodlit in blue and violet, the gorge in amber; the map's one floodlight is
 * white, so only the crown carries it. Lanterns on the bridge, the mouths and the sign; the cottage's windows.
 * NOTHING HERE is bare metal: rails are painted brown.
 * LEFT OUT: all trees and shrubs, the hill's made conifers too, fences, queue lanterns, water effects; the
 * vultures on the hoist, and the figures of Snow White, the Dwarfs and the Witch, which stand inside the
 * cottage or behind it and are seen only from the train.
 *
 * THE OPENING: the track runs in channels one to three metres deep that the map's coarser ground closes over,
 * deepest in the first loop. A map that opens its ground there draws the close-up model, whose own banks and
 * gravel line the channels. On closed ground some 40 m of the first loop stay hidden.
 *
 * The close-up model moves (STYLE.md, "Animation"): five cars, twenty seats, run the whole track empty, tunnels
 * included. Speeds come from the energy check; lifts, brakes and stop are paced by estimate. The real tubs
 * swing from side to side on their logs; these do not. Cars from the photographs of 2015.
 */
import { heights, paint, rockMesh, worn, type Bed, type Relief, type RockOptions } from './dlr-big-thunder-rock'
import { box, dir, frame, pitch, post, sheet, type Set } from './dlr-big-thunder-mountain'
import { inflateSync } from 'node:zlib'
import { measured, report } from './carowinds-fury-325'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { add, mul, poly, slab, tube, unit, type P2 } from './heidepark-krake'
import { strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { mineTrack } from './mine-train-track'
import { finish } from './palette'

/** NAVD88 height of the model's y = 0. The map stands that at 28.2 m, 0.3 m under the lowest ground it has here (a dip under the first lift); 0.3 m more keeps the rails clear of its coarse terrain where it cannot open the ground. */
const DATUM = 27.9
const z = (navd: number) => navd - DATUM

/** The track every 2.5 m in ride order from the mine's west mouth: x, y, height of the rails (NAVD88), bank (+ leans left), ground beside, 1 where it is open to the sky. */
const ROWS = [
  -13.45, 7.26, 33.68, 7.4, 33.4, 0, -11.34, 5.93, 33.52, 6.1, 33.2, 0, -9.21, 4.63, 33.43, 3.9, 33.1, 0, -7.06, 3.35, 33.41, 1.7, 33.1, 0,
  -4.91, 2.08, 33.4, 0.4, 33.1, 0, -2.76, 0.8, 33.4, 0.1, 33.1, 0, -0.61, -0.48, 33.4, 0, 33.1, 0, 1.54, -1.75, 33.4, 0, 33.1, 0, 3.68, -3.03, 33.4, 0, 33.1, 0,
  5.83, -4.31, 33.4, -0, 33.1, 0, 7.98, -5.58, 33.4, -0, 33.1, 0, 10.13, -6.86, 33.4, -0, 33.1, 0, 12.28, -8.14, 33.4, -0, 33.1, 0, 14.43, -9.41, 33.36, -0, 33.1, 0,
  16.58, -10.69, 33.24, -0, 32.9, 0, 18.72, -11.97, 33.03, -0.2, 32.7, 0, 20.85, -13.25, 32.78, -0.4, 32.5, 0, 22.93, -14.59, 32.48, -0.9, 32.2, 0,
  24.85, -16.14, 32.09, -1.3, 31.8, 0, 26.24, -18.14, 31.6, -1.3, 31.3, 0, 26.86, -20.49, 31.09, -0.1, 30.8, 0, 26.72, -22.93, 30.65, 3, 30.3, 0,
  26.02, -25.3, 30.31, 7.1, 30, 1, 24.89, -27.52, 30.11, 10.5, 29.7, 1, 23.58, -29.65, 30.05, 12.8, 29.7, 1, 22.31, -31.8, 30.09, 14.5, 29.7, 1,
  21.31, -34.09, 30.11, 15.8, 29.7, 1, 20.88, -36.54, 30.14, 16.6, 29.8, 1, 21.18, -39.01, 30.18, 16.8, 29.9, 1, 22.22, -41.26, 30.18, 16.5, 29.9, 1,
  23.88, -43.11, 30.17, 15.8, 29.9, 1, 26.07, -44.28, 30.17, 14.9, 29.9, 1, 28.52, -44.71, 30.18, 13.9, 29.9, 1, 30.97, -44.32, 30.2, 12.8, 29.9, 1,
  33.15, -43.13, 30.22, 11.7, 29.9, 1, 34.71, -41.21, 30.25, 10.2, 30, 1, 35.56, -38.87, 30.29, 8.4, 30, 1, 35.8, -36.39, 30.34, 6.3, 30, 1,
  35.75, -33.89, 30.44, 4.2, 30.1, 1, 35.57, -31.4, 30.62, 2.6, 30.3, 1, 35.36, -28.92, 30.73, 2.1, 30.4, 1, 35.12, -26.43, 30.82, 2.4, 30.5, 1,
  34.89, -23.96, 31.11, 2.6, 30.8, 1, 34.66, -21.56, 31.75, 1.8, 31.5, 1, 34.43, -19.26, 32.7, 0.8, 32.4, 1, 34.19, -17.04, 33.83, 0.2, 33.2, 1,
  33.94, -14.87, 35.04, 0, 34.2, 1, 33.68, -12.72, 36.29, -0, 35.4, 1, 33.44, -10.56, 37.52, -0.1, 36.6, 1, 33.21, -8.33, 38.63, -0.4, 37.6, 1,
  32.98, -5.97, 39.39, -1.6, 38.7, 1, 32.74, -3.49, 39.45, -4.2, 38.9, 1, 32.48, -1.09, 38.83, -7.9, 37.8, 1, 32.25, 1.21, 37.88, -11.6, 37.1, 1,
  32.21, 3.54, 36.99, -15, 36.6, 1, 32.69, 5.9, 36.39, -18.2, 36.1, 1, 33.87, 8.08, 36.13, -21.2, 35.8, 1, 35.69, 9.76, 36.15, -23.4, 35.6, 1,
  37.95, 10.78, 36.33, -24.6, 34.8, 1, 40.41, 10.99, 36.59, -24.9, 34.5, 1, 42.83, 10.48, 36.88, -24.5, 35.4, 1, 44.99, 9.27, 37.04, -22.8, 36.6, 1,
  46.71, 7.49, 36.87, -19.6, 36.6, 1, 47.97, 5.41, 36.32, -15, 35.7, 1, 49, 3.28, 35.52, -10.1, 35, 1, 50, 1.19, 34.59, -6.8, 34, 1, 51.06, -0.87, 33.65, -6, 33, 1,
  52.14, -2.98, 32.85, -7.2, 32.3, 1, 53.12, -5.2, 32.28, -9.3, 31.8, 1, 53.8, -7.58, 32, -10.8, 31.7, 1, 53.95, -10.07, 31.99, -11.2, 31.7, 1,
  53.48, -12.5, 32.23, -11.2, 31.9, 1, 52.49, -14.76, 32.62, -11.2, 32.2, 1, 51.17, -16.82, 33.09, -10.8, 32.7, 1, 49.67, -18.78, 33.51, -8.7, 33.2, 1,
  48.07, -20.68, 33.73, -4.9, 33.4, 1, 46.41, -22.55, 33.69, -0.1, 33.4, 1, 44.76, -24.4, 33.41, 4.6, 33, 1, 43.17, -26.27, 32.92, 9, 32.5, 1,
  41.71, -28.2, 32.31, 13, 31.6, 1, 40.49, -30.3, 31.72, 16, 31.1, 1, 39.73, -32.63, 31.32, 17.1, 30.9, 1, 39.64, -35.11, 31.15, 16.7, 30.8, 1,
  40.37, -37.47, 31.23, 16, 30.9, 1, 41.87, -39.42, 31.53, 15.1, 31.1, 1, 43.99, -40.65, 31.97, 13.6, 31.4, 1, 46.39, -41.12, 32.42, 11.6, 32, 1,
  48.84, -40.93, 32.81, 10.2, 32.5, 1, 51.15, -40.05, 32.98, 10.2, 32.7, 1, 53.04, -38.45, 32.86, 11.2, 32.6, 1, 54.32, -36.35, 32.51, 11.7, 32.2, 1,
  54.97, -33.99, 32.08, 10.7, 31.8, 1, 55.09, -31.53, 31.69, 7.8, 31.4, 1, 54.85, -29.05, 31.46, 3, 31.2, 1, 54.44, -26.59, 31.49, -3, 31.2, 1,
  54.06, -24.14, 31.78, -9.4, 31.4, 1, 53.89, -21.69, 32.24, -14.9, 31.8, 1, 54.09, -19.24, 32.69, -18.1, 32.2, 1, 54.83, -16.89, 32.96, -18.5, 32.6, 1,
  56.18, -14.8, 32.97, -16.5, 32.6, 1, 57.93, -13.04, 32.71, -12.7, 32.3, 1, 59.85, -11.5, 32.27, -7.3, 31.9, 1, 61.81, -10.04, 31.74, -1.2, 31.3, 1,
  63.77, -8.57, 31.22, 4.4, 30.9, 1, 65.67, -7, 30.9, 8.5, 30.6, 1, 67.4, -5.2, 30.91, 12.1, 30.6, 1, 68.71, -3.11, 31.22, 16.1, 30.9, 1,
  69.38, -0.77, 31.71, 20.5, 31.3, 1, 69.26, 1.65, 32.25, 24, 31.7, 1, 68.29, 3.89, 32.67, 25.7, 32.2, 1, 66.53, 5.61, 32.92, 25.7, 32.3, 1,
  64.28, 6.65, 32.99, 24.6, 32.4, 1, 61.84, 7.17, 32.9, 23.2, 32.5, 1, 59.35, 7.41, 32.8, 21.9, 32.5, 1, 56.86, 7.53, 32.73, 20, 32.4, 1,
  54.36, 7.62, 32.67, 16, 32.4, 0, 51.86, 7.7, 32.62, 9.9, 32.3, 0, 49.37, 7.79, 32.59, 4.6, 32.3, 0, 46.87, 7.89, 32.57, 3.1, 32.3, 0, 44.37, 7.97, 32.55, 5.3, 32.3, 0,
  41.87, 7.97, 32.54, 9.4, 32.2, 0, 39.39, 7.71, 32.53, 12.5, 32.2, 0, 37.08, 6.81, 32.52, 12.9, 32.2, 0, 35.39, 5.01, 32.54, 9, 32.2, 0,
  34.26, 2.78, 32.57, 0.6, 32.3, 0, 33.09, 0.58, 32.61, -8.2, 32.3, 0, 31.46, -1.29, 32.68, -12.8, 32.4, 0, 29.24, -2.38, 32.79, -13.2, 32.5, 0,
  26.77, -2.47, 32.98, -10.4, 32.7, 0, 24.35, -1.94, 33.28, -5.4, 33, 0, 22.06, -1.1, 33.79, -1.6, 33.5, 0, 19.85, -0.13, 34.44, -0.3, 34.1, 0,
  17.7, 0.89, 35.2, -0.1, 34.9, 0, 15.56, 1.9, 36.01, -0, 35.7, 0, 13.44, 2.92, 36.85, -0, 36.5, 0, 11.31, 3.94, 37.68, -0, 37.4, 0, 9.18, 4.95, 38.52, -0, 38.2, 0,
  7.06, 5.97, 39.35, -0, 39.1, 0, 4.93, 6.99, 40.18, -0, 39.9, 0, 2.79, 8.02, 40.95, -0, 40.6, 0, 0.59, 9.07, 41.52, -0, 41.2, 0, -1.65, 10.14, 41.8, 0, 41.5, 0,
  -3.89, 11.22, 41.78, 0.1, 41.2, 0, -6.12, 12.31, 41.47, 0.1, 40.9, 0, -8.34, 13.4, 41.07, -0.3, 40.7, 1, -10.52, 14.49, 40.54, -1.6, 40.1, 1,
  -12.65, 15.55, 39.78, -3.7, 38.9, 1, -14.68, 16.57, 38.75, -6.4, 37.6, 1, -16.62, 17.59, 37.53, -9.6, 36.4, 1, -18.47, 18.69, 36.27, -13.2, 35.1, 1,
  -20.24, 19.95, 35.04, -16.9, 34, 1, -21.97, 21.43, 34.01, -20.1, 33.4, 1, -23.62, 23.15, 33.28, -22.5, 32.8, 1, -25.08, 25.12, 32.81, -24.1, 32.3, 1,
  -26.29, 27.3, 32.68, -24.9, 32.1, 1, -27.2, 29.61, 32.86, -24.4, 32, 1, -27.66, 32.05, 33.14, -22.3, 32.1, 1, -27.59, 34.52, 33.46, -19.3, 32.4, 1,
  -27.03, 36.92, 33.83, -15.9, 32.6, 1, -26.02, 39.17, 34.24, -11.9, 32.8, 1, -24.56, 41.15, 34.63, -7.1, 33.1, 1, -22.75, 42.83, 34.98, -3.5, 33.4, 1,
  -20.64, 44.1, 35.32, -2, 33.9, 1, -18.29, 44.88, 35.63, -2.1, 34.2, 1, -15.82, 45.08, 35.91, -3.5, 34.4, 1, -13.38, 44.68, 36.19, -6.5, 34.9, 1,
  -11.11, 43.7, 36.47, -10.9, 35.2, 1, -9.17, 42.17, 36.75, -15, 35.6, 1, -7.81, 40.1, 36.93, -17.3, 35.9, 1, -7.14, 37.71, 36.96, -18.2, 36.1, 1,
  -7.19, 35.22, 36.99, -18.2, 36.4, 1, -7.88, 32.84, 37.18, -17.3, 36.7, 1, -9.21, 30.76, 37.47, -16, 37, 1, -11.01, 29.07, 37.77, -14.7, 37.4, 1,
  -13.15, 27.82, 38.06, -12.7, 37.7, 1, -15.47, 26.91, 38.23, -9.5, 37.9, 1, -17.87, 26.22, 38.26, -5.4, 37.6, 1, -20.3, 25.63, 38.22, -1.6, 33.1, 1,
  -22.73, 25.07, 38.13, 0.9, 32.6, 1, -25.17, 24.53, 38.02, 2.2, 32.4, 1, -27.61, 24.03, 37.87, 2.3, 33.2, 1, -30.07, 23.6, 37.75, 1.7, 34.1, 1,
  -32.56, 23.3, 37.68, 1.8, 37.4, 1, -35.04, 23.1, 37.53, 3.3, 37, 1, -37.51, 22.85, 37.19, 5.9, 36.5, 1, -39.9, 22.36, 36.68, 8.8, 35.8, 1,
  -42.13, 21.4, 36.11, 11.6, 35.4, 1, -44.05, 19.93, 35.5, 13.8, 34.9, 1, -45.49, 18.03, 34.81, 14.5, 33.9, 1, -46.36, 15.83, 34.04, 12.5, 33.1, 1,
  -46.66, 13.45, 33.33, 7.3, 33, 1, -46.6, 11.01, 32.81, 0.6, 32.5, 1, -46.42, 8.55, 32.42, -5.5, 32.1, 1, -46.4, 6.07, 32.14, -9.2, 31.8, 1,
  -46.8, 3.61, 31.99, -9.8, 31.7, 1, -47.64, 1.27, 32, -7.6, 31.7, 1, -48.89, -0.89, 32.14, -3.2, 31.8, 1, -50.38, -2.89, 32.35, 2.4, 32, 1,
  -51.92, -4.84, 32.62, 8.4, 32.3, 1, -53.19, -6.97, 32.92, 13.5, 32.5, 1, -53.97, -9.32, 33.2, 16.6, 32.8, 1, -54.13, -11.78, 33.48, 17.7, 33.1, 1,
  -53.48, -14.16, 33.73, 17, 33.4, 1, -52, -16.14, 33.92, 14.8, 33.6, 1, -49.87, -17.4, 34.05, 11.8, 33.7, 1, -47.44, -17.91, 34.24, 8.8, 33.9, 1,
  -44.99, -17.6, 34.45, 6.7, 34.1, 1, -42.74, -16.56, 34.63, 5.8, 34.3, 1, -40.95, -14.85, 34.78, 5.8, 34.5, 1, -39.83, -12.64, 34.91, 6, 34.6, 1,
  -39.46, -10.18, 34.99, 6.1, 34.7, 1, -39.51, -7.68, 35, 6.4, 34.7, 1, -39.76, -5.2, 34.94, 6.9, 34.6, 1, -40.06, -2.72, 34.79, 6.8, 34.5, 1,
  -40.33, -0.24, 34.61, 5.8, 34.3, 1, -40.55, 2.25, 34.48, 4.2, 34.2, 1, -40.72, 4.74, 34.38, 2.4, 34.1, 1, -40.85, 7.23, 34.29, 0.1, 34, 1,
  -40.92, 9.73, 34.19, -2.7, 33.9, 1, -40.88, 12.23, 34.09, -5.7, 33.8, 1, -40.53, 14.69, 33.99, -8.1, 33.7, 1, -39.51, 16.95, 33.85, -9.4, 33.6, 1,
  -37.6, 18.51, 33.73, -9.5, 33.4, 1, -35.19, 19.06, 33.62, -8.3, 33.3, 1, -32.74, 18.7, 33.49, -6.4, 33.2, 1, -30.4, 17.82, 33.39, -4.4, 33.1, 1,
  -28.17, 16.7, 33.39, -3, 33.1, 1, -25.98, 15.49, 33.47, -1.6, 33.2, 1, -23.84, 14.2, 33.55, 0.9, 33.3, 1, -21.74, 12.84, 33.64, 4, 33.3, 1,
  -19.67, 11.45, 33.73, 6.3, 33.4, 1, -17.61, 10.04, 33.79, 7.4, 33.5, 1, -15.54, 8.63, 33.78, 7.7, 33.5, 1,
]

/** The hill's measured surface with the loops' banks and gravel, 0.5 m apart. */
const RELIEF: Relief = {
  x0: -63.75, y0: -49.75, step: 0.5, nx: 276, ny: 204, base: 29, q: 0.085,
  b64: [
    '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',
  ].join(''),
}
/** What covers it, 1 m apart from the aerial: 0 rock, 1 grass, 2 the gravel under the track. */
const COVER = { x0: -63.5, y0: -49.5, nx: 138, ny: 102, b64: [
    'eNq1m+t24zAIhEHv/9Ddkzo2ghkYuWf9q02z0RfEZUBa9/jYv8fnx+7n/nl/GTx+9Kj/5nrXtn4mydAvQDSjVAM5scB7m/gbO4KdWJ/n5ae+ebAzrOeJBnznNOckjkA+ZnHJa8jrIjn87LUYShcVLM70KJpALpT7',
    'txFk/7u2n/hLPMub3z9SIw0kmmfh98TF7Lt0s1+t63eO9bxK3rKt9Yvia52hdOFASByTYKd5jLTmMkLNVJdnu8dIdiv1ZSSWtB0O51MXSOwOGZ9QplL6fHv7EwlyJDsBSaVWiKx9XUBid5CXzJG9BaJUn5ZIULhg',
    'm8B0OcqdLtkA/2QkY+IWhFeX9sLCRknsUGl0JFtOjskmrBxIkstmF2lB9vrWkSRaTLIIiYFg6GO0lAOeqJ8S+Euyp5C1kZiNftFIFlIwd5L1eT2QLEgyeGWf570BCSL28/qlSCKKRqJJAChmYhb4SqKbxLNmmkjm',
    'JsdBSkoO7g/A94ctopJwO27Uur+DhHiBZJJVgxgldX9L4jQ1hzK8on6zLpcJonX4IyMBStIE5disRjvS61eQF5CozWUHcLTae9osKxk57U4sh2vOATIL6UssyTsk17Jc6UAElEmCQxIsV1qQExRerGMQNyjYR8yO',
    'SGzqIkv7Wb8rmXZYqhFHcga8pzbCGQWXLA8or8YVUL4lWyUURPJEp4Ci5aEsRXaSxXbnWUInGfJMCp1YgNa2DYjET0j8jCS0O7FXZiT+JxIXSWJxxspzaqLnOWUJFAPx5BCFNG59BURSFntsrk9l4NWhQJJN4+Ip',
    'FCExQrKnsdqjEBJYZoyrBkJioONoUKBJ3ugaIFnhKKGSLKWFzil+GBskY6IRxgKesiQSVXquIp5rWILtcZVEV8EliAGJFZTAu6axQqo8PUld1lqSKAckkn3yg6OnqjMwyEck/pbESTctmKQ6yudTIsmLE6ZHT2IS',
    'QyS1JIek8keSZ+KQcoehswxMYjLJMC71nqQcjuk2od1NGoa50xITZxm5k7COhIiRONSdw3gBsXH7YwJx1FDDxjWdIW1TQC2hMBBoZkiSQNaBatqHJvf3hy2eSNL27+wkEbSW21daTRQwkvKvUWML9QwCma8rxJll',
    '+sxwDm2uhvnhCALMDCtJOGHVOudoJLHpByNdQxP/bcB6RnJ+HE9I4g0BU02tHzd3HgvU91Utj6ZOJ3tRUeIMpYwYLKdnacG5bnUo8GbAZh3T7kDAesXbgyrbrLuhoJ/27++bz69All3VI+Ag6FB1DySpsJPJX86R',
    '/5kkH5cVH8nzVmGQfYBSDpkWe+qmj7Fi8gMj23qU2VFwM2+wi2XH1PSCT6mmNlw4Gk0CJAXdM0KkkbS3E74/p41mR5LcQP0QVHOG3OqTI+stge5T9DvN0lQu+CU4nuJjb0OtkVQAhxjhGcSZ7dB9BbMBhfgFcQLy',
    'K/HE1AjkJqYzRwwk6+4tQBLvSFA/1exLD8JLMRHqYFk2JCUmEROLN5mm9PINCr+hoNyBgjbIb0AXbjUSU8OJFVVCUlD0IzCtFuP7qJnEwPaYOonkGR/bpt8eMBszRSLj0eDgLT2JDcFDb3iNZvLqLbpRDkiQ18Db',
    'SbAbQFex1pDaJE8N1ifXB4cbUAu1p/6C5DKBt2JEuIuVz8yggLX5KhTWAENOMTiPidW5SGkkYh2rWIVkRMnLGmBy4SblTNKjlOloiY29kJy2GUM3319i6bpiqQY0VwSE0z4JBEpY1vbRK5fjf+lQJb440OluKygk',
    'mmiq17zc0XlM/71EEKpY3Z1lNPEam+QCWvM3kfwA3S8tEg==',
  ].join('') }

// --------------------------------------------------------------- track ----
const SUB = 5, N = ROWS.length / 6, row = (i: number) => ROWS.slice((i % N) * 6, (i % N) * 6 + 6)
const F = measured(Array.from({ length: N }, (_, i) => row(i).slice(0, 4)).flat(), [0, 0, DATUM], SUB)
const open = F.map((_, k) => row(Math.floor(k / SUB))[5] === 1 && row(Math.ceil(k / SUB))[5] === 1)
const total = F[F.length - 1].s + Math.hypot(...sub(F[0].p, F[F.length - 1].p))
const at = (s: number) => F.reduce((b, f, i) => (Math.abs(f.s - s) < Math.abs(F[b].s - s) ? i : b), 0)
/** Places along the track, m. */
const PLACE = { start: 17, lift1: 99, crest1: 129, tunnel: 287, lift2: 324, crest2: 358, bridge0: 437.5, bridge1: 457, brakes: 562 }
/** Head lost per metre: a + b x head. */
const LOSSES: P2 = [0.012, 0.0012]
const groundAt = F.map((f, k) => { const u = (k % SUB) / SUB, i = Math.floor(k / SUB); return f.s > PLACE.bridge0 - 2 && f.s < PLACE.bridge1 + 2 ? f.p[2] : row(i)[4] * (1 - u) + row(i + 1)[4] * u - DATUM })
const { on, runs, thin, strip, fineTrack, lowTrack, trestles, way } = mineTrack(F, open, groundAt)
const flat = (f: TrackFrame): V3 => unit([f.left[0], f.left[1], 0])
const span = (s0: number, s1: number) => F.flatMap((f, i) => (f.s >= s0 && f.s <= s1 ? [i] : []))

/** The steps beside the two steep stretches: from, to, which side of the riders, and how wide. */
const STEPS = [{ from: 101, to: 131, side: -1, w: 1.25 }, { from: 362, to: 384, side: -1, w: 1.0 }]
function steps(p: Part, wood: Part, fine: boolean) {
  for (const d of STEPS) {
    const run = span(d.from, d.to), a = d.side * 1.15, b = d.side * (1.15 + d.w)
    const lift = (f: TrackFrame, l: number, u: number): V3 => add(f.p, add(mul(flat(f), l), [0, 0, u]))
    let far = 9, last = F[run[0]]
    for (const i of run) {
      const f = F[i]
      far += i === run[0] ? 0 : Math.hypot(...sub(f.p, F[i - 1].p))
      if (far < (fine ? 0.62 : 3.2) && i !== run[run.length - 1]) continue
      far = 0
      if (f !== last) {
        const lo = f.p[2] < last.p[2] ? f : last, h = Math.max(f.p[2], last.p[2]) - 0.2 - lo.p[2]
        if (fine) {
          // One step: its tread level at the upper end, its riser at the lower.
          poly(p, [lift(last, a, h + lo.p[2] - last.p[2]), lift(last, b, h + lo.p[2] - last.p[2]), lift(f, b, h + lo.p[2] - f.p[2]), lift(f, a, h + lo.p[2] - f.p[2])], [0, 0, 1])
          const t = lo === last ? -1 : 1
          poly(p, [lift(lo, a, h), lift(lo, b, h), lift(lo, b, -0.25), lift(lo, a, -0.25)], mul(f.t, t))
          for (const [l, s] of [[a, -d.side], [b, d.side]]) poly(p, [lift(last, l, h + lo.p[2] - last.p[2]), lift(f, l, h + lo.p[2] - f.p[2]), lift(f, l, -0.9), lift(last, l, -0.9)], mul(flat(f), s))
        } else { poly(p, [lift(last, a, -0.1), lift(last, b, -0.1), lift(f, b, -0.1), lift(f, a, -0.1)], [0, 0, 1]); poly(p, [lift(last, b, -0.1), lift(f, b, -0.1), lift(f, b, -0.9), lift(last, b, -0.9)], mul(flat(f), d.side)) }
      }
      last = f
    }
    if (!fine) continue
    const K = thin(run, 7, 9)
    tube(wood, K.map((f) => lift(f, b, 0.85)), K.map(() => 0.05), 3)
    for (const f of thin(run, 2.4, 40)) tube(wood, [lift(f, b, -0.6), lift(f, b, 0.88)], [0.06, 0.06], 3)
  }
}

/** The great bridge over the gorge: a log deck, rails with pointed arches between posts, and crossed struts with bent brackets below. */
function bridge(P: Paints, fine: boolean) {
  const { timber } = P, run = span(PLACE.bridge0, PLACE.bridge1), L = PLACE.bridge1 - PLACE.bridge0, bays = 9, w = 1.62
  const f = (u: number) => F[at(PLACE.bridge0 + L * u)], g = (u: number, l: number, h: number): V3 => { const k = f(u); return [k.p[0] + flat(k)[0] * l, k.p[1] + flat(k)[1] * l, k.p[2] + h] }
  const r = fine ? 0.13 : 0.2, us = Array.from({ length: fine ? bays + 1 : 4 }, (_, i) => i / (fine ? bays : 3)), K = thin(run, 6, 8)
  for (const s of [1, -1]) {
    // Two logs under the deck's edge, the hand rail, and the posts.
    if (fine) tube(timber, K.map((k) => add(k.p, add(mul(flat(k), s * (w - 0.05)), [0, 0, -0.62]))), K.map(() => 0.26), 6, 'both')
    else strip(timber, K, [s * w, -0.1], [s * w, -0.9], [s, 0])
    tube(timber, us.map((u) => g(u, s * w, 1.28)), us.map(() => (fine ? 0.11 : 0.17)), fine ? 5 : 3, 'both')
    us.forEach((u, i) => {
      const tall = fine ? i === 2 || i === 5 || i === 9 : i === 1 || i === 2
      tube(timber, [g(u, s * w, tall ? -1.5 : -0.95), g(u, s * w, tall ? 1.72 : 1.3)], tall ? [r * 1.7, r * 1.6] : [r, r], fine ? 5 : 3, true)
      if (tall && fine) lantern(P, g(u, s * w, 1.76))
    })
    if (fine) for (let i = 0; i < bays; i++) {
      const u0 = i / bays, d = 1 / bays, arch = ([[0.03, -0.25], [0.12, 0.5], [0.3, 0.98], [0.5, 1.2], [0.7, 0.98], [0.88, 0.5], [0.97, -0.25]] as P2[]).map(([a, h]) => g(u0 + a * d, s * w, h))
      tube(timber, arch, arch.map(() => 0.07), 4)
    } else strip(timber, K, [s * w, 0.45], [s * w, 0.62], [s, 0])
    // From the middle post two struts reach down to either wall of the gorge; bent brackets carry the thirds.
    const mid = s > 0 ? 0.37 : 0.54, knee = (u0: number, u1: number, h1: number) => tube(timber, [g(u0, s * w, -0.95), g(u1, s * (w + 0.1), h1)], fine ? [0.3, 0.33] : [0.32, 0.32], fine ? 5 : 3)
    knee(mid, mid - 0.34, -5.9); knee(mid, mid + 0.34, -5.7)
    if (fine) for (const [u0, u1, um] of [[mid - 0.26, mid - 0.16, mid - 0.175], [mid + 0.26, mid + 0.16, mid + 0.175]]) tube(timber, [g(u0, s * w, -0.95), g(um - (um - u0) * 0.25, s * w, -1.7), g(u1, s * w, -2.6)], [0.2, 0.19, 0.17], 5)
  }
  // The deck's log ends.
  if (fine) for (let i = 0; i < 36; i++) { const u = (i + 0.5) / 36, k = f(u); tube(timber, [g(u, w + 0.12, -0.42), g(u, -w - 0.12, -0.42)], [0.17, 0.17], 5, 'both'); void k }
  else strip(timber, K, [w, -0.1], [-w, -0.1], [0, 1])
  strip(timber, K, [w, -0.7], [-w, -0.7], [0, -1])
}

// ---------------------------------------------------------------- rock ----
/** The rock lies in boulders and has no strata. */
const BEDS: Bed[] = [[60, 0, 0], [60, 0, 0]]
const cover = inflateSync(Buffer.from(COVER.b64, 'base64'))
const covers = (x: number, y: number) => cover[Math.max(0, Math.min(COVER.nx - 1, Math.round(x - COVER.x0))) + Math.max(0, Math.min(COVER.ny - 1, Math.round(y - COVER.y0))) * COVER.nx]
const rnd = (i: number, k: number) => { const s = Math.sin(i * 91.7 + k * 37.3) * 43758.5453; return s - Math.floor(s) }
/**
 * The boulders the rock is piled from: round stones of many sizes set into every steep or bare face of the
 * measured surface, so that a third of each stands out and the clefts lie between them. Their places are invented.
 */
function boulders(H: Float32Array, gap: number, size: P2, sink: number) {
  const { nx, ny, step, x0, y0 } = RELIEF, B: { c: V3; r: V3 }[] = [], cell = new Map<string, number[]>(), key = (x: number, y: number) => `${Math.floor(x / 4)},${Math.floor(y / 4)}`
  const put = (x: number, y: number, h: number, n: V3, id: number) => {
    const r = size[0] + (size[1] - size[0]) * rnd(id, 1) ** 1.5, c: V3 = [x - n[0] * r * sink, y - n[1] * r * sink, h - n[2] * r * sink]
    for (let p = -1; p <= 1; p++) for (let q = -1; q <= 1; q++) for (const i of cell.get(key(c[0] + p * 4, c[1] + q * 4)) ?? []) if (Math.hypot(...sub(B[i].c, c)) < gap * 0.5 * (r + B[i].r[0])) return
    const k = key(c[0], c[1]); cell.set(k, [...(cell.get(k) ?? []), B.length])
    B.push({ c, r: [r, r * (0.8 + 0.35 * rnd(id, 2)), r * (0.72 + 0.3 * rnd(id, 3))] })
  }
  const order = Array.from({ length: nx * ny }, (_, i) => i).sort((a, b) => rnd(a, 7) - rnd(b, 7))
  for (const i of order) {
    const a = i % nx, b = Math.floor(i / nx), h = H[i]
    if (h < z(34.6) || a < 2 || b < 2 || a > nx - 3 || b > ny - 3) continue
    // Off the rock's edge the ground goes on at the path's height.
    const G = (k: number) => Math.max(H[k], z(33.6)), gx = (G(i + 2) - G(i - 2)) / (4 * step), gy = (G(i + 2 * nx) - G(i - 2 * nx)) / (4 * step), steep = Math.hypot(gx, gy), x = x0 + a * step, y = y0 + b * step
    if (steep < 0.75 && covers(x, y) !== 0) continue
    const l = Math.hypot(gx, gy, 1), n: V3 = [-gx / l, -gy / l, 1 / l], low = Math.max(z(33.6), Math.min(...[-1, 1, -nx, nx].map((k) => G(i + k))))
    for (let q = h; q > low - 0.1; q -= 1.6) put(x, y, q - 0.2, n, i + q)
  }
  return B
}
/** The signed distance to the boulders. */
function pile(B: ReturnType<typeof boulders>) {
  const S = 2, grid = new Map<string, number[]>()
  B.forEach(({ c, r }, i) => { const R = Math.max(...r) + 0.6; for (let p = Math.floor((c[0] - R) / S); p <= Math.floor((c[0] + R) / S); p++) for (let q = Math.floor((c[1] - R) / S); q <= Math.floor((c[1] + R) / S); q++) { const k = `${p},${q}`, g = grid.get(k); if (g) g.push(i); else grid.set(k, [i]) } })
  return (x: number, y: number, h: number) => {
    let d = 9
    for (const i of grid.get(`${Math.floor(x / S)},${Math.floor(y / S)}`) ?? []) {
      const { c, r } = B[i], t = rnd(i, 5) * 3.14, dx = x - c[0], dy = y - c[1], u = dx * Math.cos(t) + dy * Math.sin(t), v = dy * Math.cos(t) - dx * Math.sin(t), k = Math.hypot(u / r[0], v / r[1], (h - c[2]) / r[2])
      d = Math.min(d, (k - 1) * Math.min(...r))
    }
    return d
  }
}
function rock(fine: boolean, P: Paints) {
  const clear = way(7, 1.62, 2.75, 0.45), H = heights(RELIEF, DATUM)
  const B = boulders(H, fine ? 1.02 : 1.15, fine ? [1.1, 2.7] : [2, 3.4], fine ? 0.5 : 0.62), stones = pile(B)
  const o: RockOptions = {
    columns: stones,
    foot: 0.5, top: z(50.7), h: fine ? 0.45 : 0.6, hz: fine ? 0.4 : 0.5, beds: BEDS, smooth: fine ? 1 : 2, strength: 0, column: 4.6, block: fine ? 4.6 : 7, cut: 0.25, knob: 3.8, swell: 0.2, rise: [90, 99], faces: fine ? 19000 : 3300,
    bore: (x, y, h) => clear(x, y, h).d,
    weight: (p) => (p[2] > z(35.5) ? 1.6 : 1) * (covers(p[0], p[1]) === 1 && p[2] < z(35.5) ? 0.5 : 1),
  }
  const deep = (i: number) => (fine ? [-2, 0, 2] : [0]).every((k) => !open[(i + k + F.length) % F.length])
  paint(rockMesh(RELIEF, H, o), (c, n) => {
    const w = clear(...c)
    if (w.near >= 0 && Math.abs(w.d) < 0.4 && deep(w.near)) return P.dark
    const k = covers(c[0], c[1])
    if (k === 2 && n[2] > 0.72 && w.near >= 0 && c[2] < F[w.near].p[2] + 0.1) return P.stone
    if (k === 1 && n[2] > (c[2] > z(36) ? 0.72 : 0.6)) return P.grass
    return fine && stones(c[0] - n[0] * 0.25, c[1] - n[1] * 0.25, c[2] - n[2] * 0.25) > 0.12 || !fine && n[2] < 0.1 && worn(o, ...c) > 0.1 || c[2] < z(32.2) ? P.shade : P.rock
  }, fine ? 38 : 34)
}

// ----------------------------------------------------------- buildings ----
interface Paints { rock: Part; shade: Part; grass: Part; stone: Part; rail: Part; timber: Part; thatch: Part; dark: Part; gold: Part; water: Part; window: Part; lamp: Part }
/** A mine lantern: a lit body under a dark cap, on whatever carries it. */
const lantern = (P: Paints, p: V3) => { tube(P.lamp, [p, add(p, [0, 0, 0.34])], [0.14, 0.17], 5); tube(P.dark, [add(p, [0, 0, 0.33]), add(p, [0, 0, 0.56])], [0.25, 0.03], 5); tube(P.dark, [add(p, [0, 0, -0.06]), p], [0.17, 0.17], 5) }

/** A tunnel's timber mouth: two trunks and a great crooked beam. */
function mouths(P: Paints, fine: boolean) {
  for (const [s, side, tilt, dark] of [[0.5, 1, -0.3, 2.6], [55.6, -1, 0.15, 50.5], [PLACE.tunnel - 0.6, 1, 0.1, PLACE.tunnel + 4], [359, -1, 0.12, 354.5]]) {
    const f = F[at(s)], t = unit([f.t[0], f.t[1], 0]), q = (l: number, h: number, x = 0): V3 => add(f.p, add(add(mul(flat(f), l), mul(t, x * side * -1)), [0, 0, h]))
    const r = fine ? 0.34 : 0.4
    for (const l of [1.85, -1.85]) tube(P.timber, [q(l, -0.8), q(l * 0.98, 1.4), q(l * 0.95, 2.75 + (l > 0 ? tilt : -tilt))], [r * 1.2, r, r * 0.95], fine ? 7 : 4)
    const a = q(2.6, 2.95 + tilt), b = q(-2.6, 2.95 - tilt)
    slab(P.timber, mul(add(a, b), 0.5), mul(sub(a, b), 0.5), mul(t, 0.42), [0, 0, 0.36])
    if (fine) for (const l of [1.85, -1.85]) lantern(P, q(l * 0.92, 1.3, 0.55))
    // Darkness a little way in.
    const e = F[at(dark)], d = unit([e.t[0], e.t[1], 0]), c = (l: number, h: number): V3 => add(e.p, add(mul(flat(e), l), [0, 0, h]))
    poly(P.dark, [c(-2.1, -0.9), c(2.1, -0.9), c(2.1, 3.1), c(-2.1, 3.1)], mul(d, -side))
  }
}

/** The cottage: steep thatch that sags between two gables, half timber over plaster, and a stone chimney. */
function cottage(P: Paints, fine: boolean) {
  const { thatch, stone, timber, dark } = P, g = z(33.7)
  /** A thatched roof: its ridge from u0 to u1 with a height at each of a few places, falling away in two flights either side. */
  const thatched = (S: Set, ridge: P2[], half: [number, number], eave: number, bend = 0.55) => {
    for (const s of [1, -1]) {
      const v = half[s > 0 ? 0 : 1], line = (k: number, d: number) => ridge.map(([u, h]) => { const e = eave + 0.12 * Math.sin(u * 1.7 + s); return [S(u, 0, h), S(u, s * v * bend, h - (h - e) * 0.68), S(u, s * v, e)][k].map((c, i) => (i === 2 ? c - d : c)) as V3 })
      for (let i = 0; i + 1 < ridge.length; i++) {
        for (const k of [0, 1]) { const A = line(k, 0), B = line(k + 1, 0); poly(thatch, [A[i], A[i + 1], B[i + 1], B[i]], dir(S, 0, s, 1)) }
        const E = line(2, 0), D = line(2, 0.38); poly(thatch, [E[i], E[i + 1], D[i + 1], D[i]], dir(S, 0, s, 0))
        if (fine) { const M = line(1, 0.4); poly(thatch, [D[i], D[i + 1], M[i + 1], M[i]], dir(S, 0, -s, -1)) }
      }
      for (const e of [0, ridge.length - 1]) { const n = dir(S, e ? 1 : -1, 0, 0), T = [0, 1, 2].map((k) => line(k, 0)[e]), D = [0, 1, 2].map((k) => line(k, 0.4)[e]); for (const k of [0, 1]) poly(thatch, [T[k], T[k + 1], D[k + 1], D[k]], n) }
    }
  }
  const W = frame([-29.3, 8.9], [0.2, 0.98]), E = frame([-28, 8.9], [0.94, -0.34]), eave = z(36)
  thatched(W, fine ? [[-5.9, z(40.5)], [-4, z(39.95)], [-1.5, z(39.55)], [2, z(39.35)], [5.6, z(39.25)]] : [[-5.9, z(40.5)], [-1, z(39.5)], [5.6, z(39.25)]], [3.1, 3.1], eave)
  thatched(E, fine ? [[0, z(39.2)], [3, z(38.75)], [6, z(38.55)], [9.3, z(38.7)]] : [[0, z(39.2)], [4.5, z(38.6)], [9.3, z(38.7)]], [3.4, 3.7], z(35.7))
  // Walls, and gables over them.
  box(stone, W, -5.1, 4.9, -2.45, 2.45, g, z(36.2), 'ud'); box(stone, E, 0.5, 8.6, -3.05, 2.75, g, z(35.9), 'ud')
  for (const [u, h] of [[-5.1, 39.5], [4.9, 38.6]]) poly(stone, [W(u, -2.45, z(36.2)), W(u, 2.45, z(36.2)), W(u, 1.45, z(37)), W(u, 0, z(h)), W(u, -1.45, z(37))], dir(W, u, 0, 0))
  poly(stone, [E(8.6, -3.05, z(35.9)), E(8.6, 2.75, z(35.9)), E(8.6, 1.5, z(36.5)), E(8.6, 0, z(38.1)), E(8.6, -1.7, z(36.5))], dir(E, 1, 0, 0))
  // The door under its own thatched gable, in the south front.
  const D = frame([E(4.1, -2.6, 0)[0], E(4.1, -2.6, 0)[1]], [-0.34, -0.94])
  thatched(D, [[-0.6, z(37.35)], [1.75, z(37.25)]], [1.9, 2.5], z(35.55), 0.5)
  box(stone, D, -0.3, 1.2, -1.75, 1.35, g, z(35.7), 'ud0'); poly(stone, [D(1.2, -1.75, z(35.7)), D(1.2, 1.35, z(35.7)), D(1.2, 0, z(36.8))], dir(D, 1, 0, 0))
  // The chimney at the east end.
  box(stone, E, 8.5, 9.6, -0.2, 0.9, g, z(39.5)); box(P.shade, E, 8.4, 9.7, -0.3, 1, z(39.5), z(39.7), '')
  const front = frame([W(-5.12, 0, 0)[0], W(-5.12, 0, 0)[1]], [0.98, -0.2]), south = frame([E(0, -3.07, 0)[0], E(0, -3.07, 0)[1]], [0.94, -0.34])
  const back = frame([E(8.6, 2.77, 0)[0], E(8.6, 2.77, 0)[1]], [-0.94, 0.34]), door = frame([D(1.22, 0, 0)[0], D(1.22, 0, 0)[1]], [0.94, -0.34])
  const pane = (S: Set, u: number, w: number, z0: number, z1: number) => { if (fine) box(timber, S, u - w - 0.1, u + w + 0.1, -0.06, 0, z(z0) - 0.1, z(z1) + 0.1, 'd3'); sheet(P.window, [S(u - w, -0.08, z(z0)), S(u + w, -0.08, z(z0)), S(u + w, -0.08, z(z1)), S(u - w, -0.08, z(z1))]) }
  // The leaves of the door, then the windows; the wide one behind looks on the last of the ride.
  poly(dark, [door(-0.55, -0.02, g), door(0.55, -0.02, g), door(0.55, -0.02, z(35.1)), door(0.3, -0.02, z(35.45)), door(0, -0.02, z(35.55)), door(-0.3, -0.02, z(35.45)), door(-0.55, -0.02, z(35.1))], dir(door, 0, -1, 0))
  pane(front, -0.2, 0.42, 37.5, 38.2); pane(front, 0, 0.55, 34.6, 35.4); pane(south, 7.3, 0.55, 34.6, 35.3); pane(back, 2.4, 1.15, 34.45, 35.6); pane(back, 4.6, 0.5, 34.5, 35.5)
  if (!fine) { box(timber, front, -2.7, 2.7, -0.12, 0, z(36.1), z(36.45), 'd3'); return }
  // The great gable's half timber.
  box(timber, front, -2.7, 2.7, -0.3, 0, z(36.1), z(36.38), '3'); box(timber, front, -1.3, 1.3, -0.12, 0, z(37.2), z(37.38), '3')
  for (const u of [-1.8, -0.75, 0.75, 1.8]) box(timber, front, u - 0.1, u + 0.1, -0.1, 0, z(36.38), z(Math.abs(u) > 1 ? 36.75 : 38.2), '3')
  for (const s of [1, -1]) { tube(timber, [front(s * 1.75, -0.06, z(36.4)), front(s * 0.8, -0.06, z(37.2))], [0.08, 0.08], 4); tube(timber, [front(s * 2.4, -0.2, z(36.6)), front(s * 1.4, -0.2, z(37.15)), front(0, -0.2, z(39.35))], [0.1, 0.1, 0.1], 4) }
  for (const u of [-1.6, 0, 1.6]) box(timber, front, u - 0.13, u + 0.13, -0.45, 0, z(35.85), z(36.1), '3')
  tube(timber, [door(-1.6, -0.1, g), door(-1.55, -0.1, z(35.6))], [0.13, 0.11], 5); tube(timber, [door(1.3, -0.1, g), door(1.25, -0.1, z(35.7))], [0.13, 0.11], 5); box(timber, door, -1.7, 1.45, -0.18, 0, z(35.7), z(35.9), '3')
}

/** The shelters of the queue against the hill's south foot: shingled roofs on posts, open to the south. */
function shelters(P: Paints, fine: boolean) {
  const shingle = P.timber, timber = P.rail, g = z(33.8), r = fine ? 0.16 : 0.22
  const A = frame([13.6, -33.6], [0.23, 0.97]), B = frame([2.6, -25.7], [0.77, 0.63])
  pitch(shingle, A, 0, 12, 3.9, z(36.75), 0, z(39.1)); pitch(shingle, A, 0, 12, -3.7, z(36.9), 0, z(39.1))
  pitch(shingle, B, -0.4, 8.2, 3.1, z(36.45), 0, z(38.3)); pitch(shingle, B, -0.4, 8.2, -3.2, z(36.6), 0, z(38.3))
  pitch(shingle, frame([9.2, -27.4], [0.23, 0.97]), 0, 6, 1.8, z(37.35), -1, z(37.0))
  for (const u of fine ? [0.4, 3.2, 6, 8.8, 11.4] : [0.4, 11.4]) for (const v of [3.4, -3.2]) post(timber, A, u, v, g, z(37.1), r)
  for (const u of fine ? [0, 2.7, 5.4, 8] : [0, 8]) for (const v of [2.7, -2.8]) post(timber, B, u, v, g, z(36.8), r)
  for (const [S, us, h] of [[A, [0.1, 11.9], 39], [B, [-0.3, 8.1], 38.2]] as [Set, number[], number][]) for (const u of us) poly(timber, [S(u, 2.6, z(37.1)), S(u, -2.5, z(37.1)), S(u, 0, z(h - 0.1))], dir(S, u < 4 ? -1 : 1, 0, 0), true)
}

/** The hoist on the mound beside the first lift: a crate tower, a mast, and a boom with its bucket. */
function hoist(P: Paints, fine: boolean) {
  const { timber } = P, S = frame([35.5, -4.4], [0.8, 0.6]), g = z(38.2)
  box(timber, S, -1.3, 1.3, -1.1, 1.1, g - 0.6, z(40.4), 'd'); box(fine ? P.thatch : timber, S, 0.1, 1.2, -0.6, 0.5, z(40.4), z(41.55), 'd')
  if (fine) for (const s of [1, -1]) { box(timber, S, 0.05, 1.25, s > 0 ? 0.5 : -0.68, s > 0 ? 0.58 : -0.6, z(40.4), z(40.55), 'd'); box(timber, S, 0.05, 1.25, s > 0 ? 0.5 : -0.68, s > 0 ? 0.58 : -0.6, z(41.4), z(41.55), 'd'); tube(timber, [S(0.15, s * 0.58, z(40.5)), S(1.15, s * 0.58, z(41.45))], [0.06, 0.06], 3) }
  const top = S(-0.9, 0, z(45.2)), tip = S(1.15, 0, z(45.3)), n = fine ? 6 : 3
  tube(timber, [S(-0.9, 0, g), top], [0.2, 0.15], n, true); tube(timber, [S(-0.9, 0, z(42.6)), tip], [0.16, 0.11], n, true)
  if (!fine) return
  tube(timber, [S(-0.9, 0, z(44.8)), S(0, 0, z(44.6)), S(0.95, 0, z(45.05))], [0.04, 0.04, 0.04], 3); tube(timber, [S(0.9, 0, z(45)), S(0.65, 0, z(41.9))], [0.04, 0.04], 3); tube(P.stone, [S(0.65, 0, z(41.55)), S(0.65, 0, z(42.1))], [0.3, 0.36], 7, true)
  // The great wheel of the winch on the mast.
  const c = S(-0.9, 0.35, z(41.9)), w = (a: number, k: number): V3 => add(c, add(mul(dir(S, 1, 0, 0), Math.cos(a) * k), [0, 0, Math.sin(a) * k]))
  tube(timber, Array.from({ length: 11 }, (_, i) => w((i * Math.PI) / 5, 0.5)), Array(11).fill(0.07), 4)
  for (let i = 0; i < 4; i++) tube(timber, [w((i * Math.PI) / 4, 0.95), w((i * Math.PI) / 4 + Math.PI, 0.95)], [0.045, 0.045], 3)
}

/** The falls: from a spout of rock under the bridge's east end into the pool beside the drop; and a thread of the same stream higher up. */
function falls(P: Paints, fine: boolean) {
  const { water } = P, sheetOf = (L: V3[], w: number, out: P2) => { const n = unit([out[0], out[1], 0.2]), side = unit([-out[1], out[0], 0]); for (let i = 0; i + 1 < L.length; i++) poly(water, [add(L[i], mul(side, w * (0.7 + 0.25 * i))), add(L[i], mul(side, -w * (0.7 + 0.25 * i))), add(L[i + 1], mul(side, -w * (0.95 + 0.25 * i))), add(L[i + 1], mul(side, w * (0.95 + 0.25 * i)))], n) }
  for (const f of FALLS) sheetOf(fine ? f.line : [f.line[0], f.line[f.line.length - 1]], f.w, f.out)
  poly(water, POOL.map(([x, y]): V3 => [x, y, z(32.45)]), [0, 0, 1])
}
const FALLS: { line: V3[]; w: number; out: P2 }[] = [
  { line: [[-19.2, 29.9, z(36.3)], [-19.9, 30, z(36.15)], [-20.5, 30.1, z(34.6)], [-20.8, 30.15, z(32.4)]], w: 0.85, out: [-1, 0.1] },
  { line: [[-19.3, 31.6, z(35.9)], [-20, 31.7, z(35.7)], [-20.7, 31.8, z(34.2)], [-21, 31.8, z(32.4)]], w: 0.6, out: [-1, 0.1] },
]
const POOL: P2[] = [[-20.2, 28.6], [-20, 31], [-20.5, 33], [-22.6, 34.2], [-24.8, 33.5], [-25.4, 31], [-24.9, 28.6], [-22.8, 27.6]]

const a7 = (cx: number, cy: number, rx: number, ry: number, a: number, b: number, n = 6): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)] })
/** The sign's letters, drawn after its photo: broad uncials with round E, D and W. Width, then strokes in a square of height 1. */
const GLYPH: Record<string, [number, Pt[][]]> = {
  S: [0.72, [[...a7(0.36, 0.72, 0.23, 0.21, 35, 250), ...a7(0.36, 0.28, 0.24, 0.21, 80, -145)]]],
  E: [0.72, [a7(0.42, 0.5, 0.3, 0.43, 50, 310, 8), [[0.14, 0.52], [0.6, 0.55]]]],
  V: [0.78, [[[0.12, 0.93], [0.22, 0.86], [0.4, 0.08], [0.62, 0.86], [0.7, 0.93]]]],
  N: [0.84, [[[0.18, 0.07], [0.18, 0.93]], [[0.18, 0.8], [0.42, 0.93], [0.64, 0.8], [0.66, 0.2], [0.76, 0.07]]]],
  D: [0.8, [[[0.18, 0.07], [0.18, 0.93], ...a7(0.32, 0.5, 0.34, 0.43, 90, -90, 7), [0.18, 0.07]]]],
  W: [1.1, [[[0.1, 0.93], [0.2, 0.8], [0.34, 0.08], [0.56, 0.86]], [[0.56, 0.86], [0.74, 0.08], [0.92, 0.8], [1.0, 0.93]]]],
  A: [0.84, [[[0.1, 0.07], [0.42, 0.93], [0.72, 0.07]], [[0.24, 0.36], [0.6, 0.36]]]],
  R: [0.8, [[[0.18, 0.07], [0.18, 0.93], ...a7(0.38, 0.71, 0.22, 0.22, 90, -90, 5), [0.18, 0.49]], [[0.42, 0.49], [0.58, 0.14], [0.74, 0.07]]]],
  F: [0.66, [[[0.2, 0.07], [0.2, 0.93], [0.6, 0.9]], [[0.2, 0.52], [0.5, 0.52]]]],
  M: [0.96, [[[0.14, 0.07], [0.2, 0.93], [0.48, 0.3], [0.76, 0.93], [0.82, 0.07]]]],
  I: [0.36, [[[0.18, 0.07], [0.18, 0.93]]]],
  T: [0.72, [[[0.06, 0.93], [0.66, 0.93]], [[0.36, 0.93], [0.36, 0.07]]]],
}
function word(p: Part, S: Set, text: string, width: number, z0: number, h: number, v: number, weight: number) {
  const units = [...text].reduce((s, c) => s + (c === ' ' ? 0.4 : GLYPH[c][0]), 0), k = width / units
  let x = -units / 2
  for (const c of text) { const x0 = x; if (c !== ' ') strokes(p, GLYPH[c][1], { width: weight, depth: 1, flat: true, place: (a, b) => S((x0 + a) * k, v, z0 + b * h) }); x += c === ' ' ? 0.4 : GLYPH[c][0] }
}
/** The way in: a small shingled lodge on trunks, and the ride's sign on an iron bracket from its corner. */
function entrance(P: Paints, fine: boolean) {
  const S = frame([-39.6, -29.4], [0.2, 0.98]), g = z(33.8), { timber } = P
  pitch(timber, S, -0.3, 4.4, 2, z(36.25), 0, z(37.4)); pitch(timber, S, -0.3, 4.4, -2.1, z(36.15), 0, z(37.4))
  for (const u of [0.1, 3.9]) for (const v of [-1.3, 1.3]) tube(timber, [S(u, v, g), S(u, v, z(36.6))], fine ? [0.24, 0.17] : [0.24, 0.24], fine ? 6 : 3)
  for (const u of [0, 4]) poly(timber, [S(u, 1.6, z(36.4)), S(u, -1.6, z(36.4)), S(u, 0, z(37.25))], dir(S, u < 1 ? -1 : 1, 0, 0), true)
  const Q = frame([S(0.1, 2.9, 0)[0], S(0.1, 2.9, 0)[1]], [0.98, -0.2]), ring: P2[] = [[-0.86, 35.05], [-0.7, 34.75], [-0.3, 34.7], [0, 34.62], [0.3, 34.7], [0.7, 34.75], [0.86, 35.05], [0.8, 35.45], [0.55, 35.65], [0.3, 35.82], [-0.3, 35.82], [-0.55, 35.65], [-0.8, 35.45]]
  for (const s of [1, -1]) poly(timber, ring.map(([u, h]) => Q(u, s * 0.06, z(h))), dir(Q, 0, s, 0))
  ring.forEach(([u, h], i) => { const [b, k] = ring[(i + 1) % ring.length]; poly(timber, [Q(u, 0.06, z(h)), Q(b, 0.06, z(k)), Q(b, -0.06, z(k)), Q(u, -0.06, z(h))], sub(Q((u + b) / 2, 0, (h + k) / 2), Q(0, 0, 35.2))) })
  if (!fine) return
  // Read from both sides.
  for (const T of [Q, frame([Q(0, 0, 0)[0], Q(0, 0, 0)[1]], [-0.98, 0.2])]) { word(P.gold, T, 'SEVEN', 0.98, z(35.38), 0.27, -0.075, 0.2); word(P.gold, T, 'DWARFS', 1.24, z(35.08), 0.28, -0.075, 0.2); word(P.stone, T, 'MINE TRAIN', 1.02, z(34.86), 0.16, -0.075, 0.17) }
  tube(P.dark, [Q(-1, 0, z(36.25)), Q(1.75, 0, z(36.25))], [0.045, 0.045], 4, 'both'); for (const u of [-0.5, 0.5]) tube(P.dark, [Q(u, 0, z(36.25)), Q(u, 0, z(35.65))], [0.035, 0.035], 3)
  tube(P.dark, [Q(0.35, 0, z(36.28)), Q(0.8, 0, z(36.75)), Q(1.3, 0, z(36.6)), Q(1.7, 0, z(36.85))], [0.035, 0.035, 0.035, 0.035], 4); lantern(P, Q(0, 0, z(36.25)))
}

/** The lookout: an old working in the crag over the first lift's foot, with a beam across it. */
function lookout(P: Paints, fine: boolean) {
  const S = frame([26.9, -21.2], [0.75, 0.66])
  if (!fine) return
  poly(P.dark, [S(-1.2, -0.05, z(39.7)), S(1.2, -0.05, z(39.7)), S(1.15, -0.05, z(41.3)), S(-1.15, -0.05, z(41.3))], dir(S, 0, -1, 0))
  box(P.dark, S, -1.2, 1.2, 0, 2.2, z(39.6), z(41.35), 'd2'); for (const u of [-1.25, 1.25]) tube(P.timber, [S(u, -0.15, z(39.4)), S(u * 0.96, -0.15, z(41.4))], [0.26, 0.22], 6)
  slab(P.timber, S(0, -0.2, z(41.55)), mul(dir(S, 1, 0, 0), 1.75), mul(dir(S, 0, 1, 0), 0.3), [0, 0, 0.24]); for (const u of [-1.2, 1.2]) lantern(P, S(u, -0.55, z(40.6)))
}

// --------------------------------------------------------------- write ----
/** By night the crown of the hill is washed with light from below. */
const floodlight = (p: V3, n: V3) => (p[2] < z(38.5) || Math.hypot(p[0] - 3, p[1] - 9) > 24 ? 0 : Math.min(1, (p[2] - z(38.5)) / 5) * (0.35 + 0.5 * Math.max(0, 1 - Math.abs(n[2]))))
const COLOUR = {
  rock: { ...finish('dwarfs-rock', 0xd3b18a), floodlight }, shade: { ...finish('dwarfs-rock-shade', 0xb8946f), floodlight }, grass: { ...finish('dwarfs-grass', 0x84965c), floodlight }, stone: finish('dwarfs-gravel', 0xcdc1ac),
  rail: finish('dwarfs-rail', 0x7d4f3d), timber: finish('dwarfs-timber', 0x75604e), thatch: finish('dwarfs-thatch', 0xbda77c), dark: finish('dwarfs-shadow', 0x3f3833),
  gold: finish('dwarfs-gold', 0xe0b04a), water: finish('dwarfs-falls', 0xd2e2e2), window: { ...finish('window', 0x5d7486), panes: true }, lamp: finish('neon-lantern', 0xf3cf90),
}
function build(fine: boolean) {
  const p = Object.fromEntries(Object.keys(COLOUR).map((k) => [k, new Part()])) as Record<keyof typeof COLOUR, Part>
  // The low model has six colours: rails and shingles are its timber's, water its gravel's, shadow its darkest rock's.
  const P: Paints = fine ? p : { ...p, rail: p.timber, dark: p.timber, gold: p.stone, water: p.stone, window: p.timber, lamp: p.stone }
  const count = () => Object.values(p).reduce((s, q) => s + q.triangles, 0), log: string[] = [], step = (name: string, f: () => void) => { const n = count(); f(); log.push(`${name} ${count() - n}`) }
  step('rock', () => rock(fine, P))
  step('track', () => {
    if (!fine) { lowTrack(P.stone, P.timber); return }
    // Steel cross ties in the loops, timber sleepers on the lifts, the great drop and the bridge.
    const ties = new Part()
    fineTrack(p.rail, ties, 1.25)
    for (let t = 0; t < ties.pos.length; t += 9) {
      const m = [0, 1, 2].map((k) => (ties.pos[t + k] + ties.pos[t + 3 + k] + ties.pos[t + 6 + k]) / 3), c: V3 = [m[0], -m[2], m[1]], s = F.reduce((b, f) => { const d = Math.hypot(...sub(f.p, c)); return d < b[0] ? [d, f.s] : b }, [9e9, 0])[1]
      const q = (s > 97 && s < 134) || (s > 355 && s < 460) ? p.timber : p.rail
      q.pos.push(...ties.pos.slice(t, t + 9)); q.nrm.push(...ties.nrm.slice(t, t + 9)); q.uv.push(...ties.uv.slice((t / 9) * 6, (t / 9) * 6 + 6))
    }
  })
  // The first lift's footing stands in the lowest ground of the map, in both models, so that both are set at one height.
  tube(P.timber, [[35.36, -28.92, 0], [35.36, -28.92, z(30.3)]], [0.25, 0.25], 3)
  step('trestles', () => { const t = trestles(P.timber, fine); log.push(`(${t.bents} bents, ${t.missed} out of true)`) })
  step('bridge', () => bridge(P, fine)); step('steps', () => steps(P.stone, P.timber, fine)); step('mouths', () => mouths(P, fine)); step('falls', () => falls(P, fine))
  step('cottage', () => cottage(P, fine)); step('shelters', () => shelters(P, fine)); step('hoist', () => hoist(P, fine)); step('entrance', () => entrance(P, fine)); step('lookout', () => lookout(P, fine))
  console.log(log.join(', '))
  return (Object.keys(COLOUR) as (keyof typeof COLOUR)[]).filter((k) => p[k].triangles).map((k) => ({ part: p[k], material: COLOUR[k] as MaterialSpec }))
}
/** Five cars, two rows of two: a barrel sawn open, hooped with iron, on two logs with wheels of sliced timber. A bell hangs on the first. */
function cars(): CarParts[] {
  const make = (lead: boolean): CarParts => {
    const wood = new Part(), iron = new Part(), log = new Part(), S: Set = (u, v, w) => [u, v, w]
    // The tub's section, from one rim under the floor to the other.
    const half: P2[] = [[0.66, 1.02], [0.72, 0.72], [0.58, 0.42], [0.25, 0.3]], ring = [...half, ...half.map(([v, h]): P2 => [-v, h]).reverse()]
    const us = [-1.3, 0, 1.3], fat = [0.9, 1, 0.9], pt = (i: number, k: number): V3 => [us[i], ring[k][0] * fat[i], ring[k][1]]
    for (let i = 0; i < 2; i++) for (let k = 0; k + 1 < ring.length; k++) { const m = mul(add(pt(i, k), pt(i + 1, k + 1)), 0.5); poly(wood, [pt(i, k), pt(i + 1, k), pt(i + 1, k + 1), pt(i, k + 1)], [0, m[1], m[2] - 0.75]); if (k < 2 || k > 4) poly(iron, [pt(i, k), pt(i + 1, k), pt(i + 1, k + 1), pt(i, k + 1)].map((q): V3 => [q[0], q[1] * 0.93, q[2] + 0.02]), [0, -m[1], 0]) }
    for (const i of [0, 2]) { const e = ring.map((_, k) => pt(i, k)), top: V3[] = [[us[i], -0.35, 1.28], [us[i], 0.35, 1.28]]; poly(wood, [...e, ...top], [i ? 1 : -1, 0, 0], true) }
    for (const u of [-1.0, -0.05, 0.9]) for (let k = 0; k + 1 < ring.length; k++) { const g = 1.03 * (1 - 0.1 * Math.abs(u) / 1.3), a = ring[k], b = ring[k + 1]; if (k !== 3) poly(iron, [[u - 0.06, a[0] * g, a[1]], [u + 0.06, a[0] * g, a[1]], [u + 0.06, b[0] * g, b[1]], [u - 0.06, b[0] * g, b[1]]], [0, a[0] + b[0], (a[1] + b[1]) / 2 - 0.75]) }
    box(iron, S, -1.2, 1.2, -0.55, 0.55, 0.5, 0.55, 'd0123'); for (const u of [-0.95, 0.15]) box(iron, S, u - 0.12, u + 0.02, -0.5, 0.5, 0.55, 1.2, 'd')
    for (const s of [1, -1]) { tube(log, [[-1.45, s * 0.5, 0.24], [1.45, s * 0.5, 0.24]], [0.12, 0.12], 5, 'both'); for (const u of [-0.95, 0.95]) tube(log, [[u, s * 0.6, 0.24], [u, s * 0.74, 0.24]], [0.25, 0.25], 8, true) }
    if (lead) { tube(iron, [[1.3, 0, 1.2], [1.6, 0, 1.42], [1.72, 0, 1.2]], [0.05, 0.05, 0.04], 4); tube(iron, [[1.72, 0, 1.22], [1.72, 0, 0.95]], [0.07, 0.17], 7, true) }
    return [{ part: wood, material: COLOUR.rail }, { part: iron, material: COLOUR.dark }, { part: log, material: COLOUR.timber }]
  }
  const car = make(false)
  return [make(true), car, car, car, car]
}

if (import.meta.main) {
  const name = 'Seven Dwarfs Mine Train', extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 22.7 }
  if (process.env.REPORT) { report(F, at(PLACE.crest1), at(PLACE.lift2), LOSSES); report(F, at(PLACE.crest2), at(PLACE.brakes), LOSSES); console.log(`closed length ${total.toFixed(0)} m, runs ${runs(0).map((r) => `${F[r[0]].s.toFixed(0)}-${F[r[r.length - 1]].s.toFixed(0)}`).join(' ')}`) }
  for (const level of ['low', 'detail']) {
    if (process.argv[2] && process.argv[2] !== level) continue
    const fine = level !== 'low', parts = build(fine), triangles = parts.reduce((s, q) => s + q.part.triangles, 0)
    const run = fine ? train(F, cars(), {
      start: PLACE.start, lift: PLACE.lift1, crest: PLACE.crest1, brake: PLACE.brakes, creep: 2.4, chain: 2.2, losses: LOSSES, dwell: 12,
      drives: [{ from: PLACE.lift2, to: PLACE.lift2 + 4, speed: 1.9 }, { from: PLACE.lift2 + 4, to: PLACE.crest2, speed: 1.9 }],
    }, { pitch: 3.15, base: 1.9, off: 0.05, twist: 1.5, name: 'mine train' }) : undefined
    if (run) console.log(run.report)
    const out = new URL(`../models/wdw-seven-dwarfs-mine-train${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    const glb = writeGlb(name, parts, { ...extras, triangles }, run ? { nodes: run.nodes, animation: run.animation } : {})
    await Bun.write(out, glb)
    console.log(`${level}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', ')}`)
  }
}
