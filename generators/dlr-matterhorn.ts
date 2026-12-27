/**
 * Matterhorn Bobsleds, Disneyland Park, Anaheim: procedural, CC0-1.0.
 * bun generators/dlr-matterhorn.ts [low|detail]
 * Writes models/dlr-matterhorn.glb and .detail.glb. The rock's mesher is dlr-matterhorn-rock.ts.
 *
 * The first tubular steel coaster (Arrow Development and WED Enterprises, 1959): two circuits wound
 * through and round a mountain about a hundredth of the real one's height. Track plan and bobsleds by Bob Gurr,
 * architect Vic Greene, models by Fred Joerger (Wikipedia). Open under its name; the trains date from 2012,
 * the rock's paint and its glittering snow from 2012, the entrance from 2018.
 * Frame: x east, y north, z up, metres about the catalog's anchor, 111,319.49 m to a degree of
 * latitude; bearing 0. Heights in the data are NAVD88; DATUM is y = 0.
 *
 * MEASURED in USGS 3DEP lidar (public domain), CA_CaliforniaGaps_B23, flown 10 November 2023, 14 returns per m2:
 * - the mountain's whole surface, 0.5 m apart (RELIEF): summit 85.3 m, 42.4 m over the station's paving
 *   (published 147 ft, 44.8 m; its lightning rods and the pools below the paving are not in the 42.4);
 * - the terraces the track runs on, and so the heights of the open track, to about 0.4 m;
 * - the chalet's roofs: ridges 46.4 m on the wings and 48.4 m on the loft.
 * The skylines of six photos fit this surface to 0.1 to 0.6 % of their width; caves and falls were then traced from the
 * same photos onto it. Four caves and three falls are seen in two photos each, which agree to 1 to 2 m.
 * PLAN of the track: OSM's ways, both circuits, shifted by up to 1.3 m where the terraces show it.
 * PUBLISHED (Wikipedia, RCDB 200): lifts 80 ft, tracks of 2,037 ft (621 m) and 2,134 ft (650 m), 27 mph (43 km/h), two
 * cars of three single seats. The model has 610 m and 658 m, and 41 and 43 km/h.
 *
 * ESTIMATED
 * - EVERY HEIGHT OF HIDDEN TRACK, more than half of both circuits: an even fall between the open stretches, more where
 *   one circuit crosses the other. The lifts' crest is drawn at 62.8 m, 20 m over the station and not the
 *   published 80 ft (24.4 m): over the crest as OSM has it the measured rock leaves no more room. Hidden bends are eased.
 * - Banking (half of what speed and curve would balance).
 * - The rock's slabs: the lidar gives the surface, the ledges on it follow the close-ups and are not copied one by one.
 *   The hook's undercut on the west face, about 1.5 m, is read off photos: lidar from above cannot see it.
 * - Snow patches: a rule fitted to photos of 2013 to 2024 (more to the north and east, almost none on the foot).
 * - The chalet's posts, its walls and the spire's height (from one photo). That the red entrance gable is the loft's north
 *   end is inferred: its width fits, and no photo shows both.
 *
 * PHOTOS: Wikimedia Commons (C), Flickr (F)
 *   C "Matterhorn (28382076595).jpg", HarshLight, 2016, CC BY 2.0: from the monorail station, east-south-east
 *   C "Matterhorndisney.jpg", Kingofthedead, 2016, CC BY-SA 4.0: from the south-west, the western fall and caves
 *   C "Matterhorn (27393492451).jpg", Sam Howzit, 2015, CC BY 2.0: from the north-north-west, the northern fall
 *   C "Disneyland-32 (31538435177).jpg", Rachelle Haun, December 2018, CC BY 2.0: from the north, the roof's name board
 *   C "Matterhorn Bobsleds 2012.jpg", HarshLight, CC BY 2.0: a train of the present kind, the chalet with its spire
 *   F 17353959876, Ken Lund, 2015, CC BY-SA 2.0: from the south-east, the twin caves and the southern fall
 *   F 24559355221, Jeremy Thompson, 2016, CC BY 2.0: from the south; F 11884546086, HarshLight, 2013, CC BY 2.0: the summit
 *   F 5375710674, Jeremy Thompson, 2011, CC BY 2.0: bobsleds on the western terrace under the fall
 *   F 53727958926, Jeremy Thompson, CC BY 2.0: the teal train by the platform, its seats and hoops
 *   F 54392201098, Jeremy Thompson, CC BY 2.0: the red train at the platform
 *   F 55319749506, daveynin, CC BY 4.0: the entrance's red gable and its two signs
 *   F 51732411571, Jeremy Thompson, CC BY 2.0: the blue train, its nose
 *   F 53727939836 (2024) and 52154492867 (2022), Jeremy Thompson, CC BY 2.0: the mountain by night
 *   F 55319967164, daveynin, April 2026, CC BY 4.0: red and teal trains at the platform: the ride as it is today
 * AERIAL: USGS NAIP (public domain): the open track on the terraces, the snow from above, the chalet's green roofs.
 *
 * SIGNS (beyond STYLE.md "Famous signs", as the coaster rework asks): MATTERHORN BOBSLEDS on the roof's board and on the
 * entrance's gable, blackletter and condensed capitals drawn after the photos. The roof's letters are really cream with a red
 * outline; here they are red strokes. The hanging sign with the alphorn player is left out.
 * NIGHT: the mountain is floodlit, brightest on the snow; lanterns at the chalet. The blue show light is not drawn.
 * NOTHING HERE is bare metal or glass: the rails are painted, the loft is open.
 * LEFT OUT: trees, fences, rustic railings, the masonry wall between platform and mountain, the pools (the map's own
 * water), the monorail, the lightning rods, Tinker Bell's wire.
 * The waterfalls are still sheets of water on stained rock.
 *
 * The close-up model moves (STYLE.md, "Animation"): one empty train on each circuit, red on the Tomorrowland side and teal on the
 * Fantasyland side (real trains of every colour run on both), hidden stretches included. Both rides share one clip, so the
 * shorter waits a little longer in the station. Speeds come from the energy check, whose losses stand for the
 * many trim brakes; lift, stop and splashdown are paced by estimate.
 */
import { heights, noise, paint, type Relief } from './dlr-big-thunder-rock'
import { box, dir, frame, gable, pitch, post, type Set } from './dlr-big-thunder-mountain'
import { alp, cutLine, type AlpOptions } from './dlr-matterhorn-rock'
import { measured, report } from './carowinds-fury-325'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { add, dot, mul, poly, slab, tube, unit, type P2 } from './heidepark-krake'
import { mineTrack } from './mine-train-track'
import { strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type GlbOptions, type MaterialSpec, type Quat, type V3 } from './mesh'
import { finish } from './palette'

/** NAVD88 height of the model's y = 0. The map puts that 0.3 m under the lowest ground at the mountain's foot, 42.35 m; 0.2 m more keeps the run-outs, which lie on the ground, out of the map's coarser terrain. */
const DATUM = 41.85
const z = (navd: number) => navd - DATUM

/** Both circuits every 2 m from the station: x, y, z of the rails' tops (NAVD88), bank (degrees, positive leans left), the ground beside, and 1 where the track runs in the open (0: inside the rock, estimated). */
const TOMORROWLAND = [
  6.73, 38.11, 43.08, 2.1, 42.7, 1, 5.85, 36.33, 43.21, 1.6, 42.8, 1, 5.56, 34.36, 43.33, 1, 42.9, 0, 5.42, 32.37, 43.5, 0.4, 43.1, 0, 4.94, 30.47, 43.85, 0.1, 43.5, 0,
  4.15, 28.74, 44.45, -0, 44, 0, 3.3, 27.09, 45.19, 0, 44.8, 0, 2.49, 25.44, 45.98, 0.2, 45.6, 0, 1.74, 23.77, 46.77, 0.3, 46.4, 0, 1.12, 22.05, 47.59, 0.4, 47.2, 0,
  0.75, 20.27, 48.4, 0.4, 48, 0, 0.49, 18.45, 49.2, 0.3, 48.8, 0, 0.25, 16.63, 49.99, 0.2, 49.6, 0, -0, 14.81, 50.78, 0.1, 50.4, 0, -0.26, 13, 51.57, 0.1, 51.2, 0,
  -0.51, 11.18, 52.37, 0, 52, 0, -0.76, 9.36, 53.16, 0, 52.8, 0, -1.01, 7.54, 53.95, 0, 53.5, 0, -1.26, 5.72, 54.74, 0, 54.3, 0, -1.51, 3.91, 55.53, 0, 55.1, 0,
  -1.77, 2.09, 56.33, 0, 55.9, 0, -2.02, 0.27, 57.12, 0, 56.7, 0, -2.27, -1.55, 57.91, 0.1, 57.5, 0, -2.52, -3.37, 58.7, 0.2, 58.3, 0, -2.77, -5.18, 59.49, 0.4, 59.1, 0,
  -3.02, -7, 60.28, 0.9, 59.9, 0, -3.28, -8.84, 61.02, 1.5, 60.6, 0, -3.53, -10.71, 61.68, 2.3, 61.3, 0, -3.49, -12.61, 62.29, 3.1, 61.9, 0,
  -2.71, -14.38, 62.69, 3.8, 62.3, 0, -1.08, -15.37, 62.67, 4.2, 62.3, 0, 0.85, -15.03, 62.53, 4.1, 62.1, 0, 2.39, -13.79, 62.41, 3.7, 62, 0,
  3.48, -12.12, 62.33, 3, 61.9, 0, 4.45, -10.38, 62.25, 2.3, 61.8, 0, 5.43, -8.63, 62.17, 1.9, 61.8, 0, 6.41, -6.89, 62.08, 1.8, 61.7, 0, 7.39, -5.16, 62, 2.1, 61.6, 0,
  8.33, -3.39, 61.91, 2.4, 61.5, 0, 8.88, -1.48, 61.83, 2.7, 61.4, 0, 8.9, 0.51, 61.74, 2.9, 61.3, 0, 8.78, 2.5, 61.65, 3.4, 61.3, 0, 8.66, 4.5, 61.57, 4.2, 61.2, 0,
  8.55, 6.49, 61.48, 5.6, 61.1, 0, 8.39, 8.48, 61.4, 7.3, 61, 0, 7.64, 10.3, 61.3, 8.7, 60.9, 0, 6.29, 11.75, 61.19, 9.7, 60.8, 0, 4.46, 12.46, 61.08, 10.1, 58.9, 0,
  2.49, 12.28, 60.97, 10.3, 58.7, 0, 0.53, 11.89, 60.86, 10.9, 58.5, 0, -1.38, 11.29, 60.75, 12.3, 58.4, 0, -3.28, 10.71, 60.64, 14.3, 58.4, 0,
  -4.98, 9.76, 60.51, 16.1, 59.8, 0, -5.58, 7.92, 60.4, 16.7, 60, 0, -4.98, 6.06, 60.29, 15.5, 59.9, 0, -3.48, 4.81, 60.2, 12.3, 59.8, 0,
  -1.58, 4.2, 60.12, 7.5, 59.7, 0, 0.35, 3.72, 60.04, 1.8, 59.6, 0, 2.29, 3.23, 59.96, -4.1, 59.6, 0, 4.19, 2.62, 59.88, -9.3, 59.5, 0, 5.92, 1.65, 59.8, -13.3, 59.4, 0,
  7.21, 0.15, 59.71, -15.8, 59.3, 0, 7.57, -1.77, 59.63, -16.9, 59.2, 0, 6.96, -3.65, 59.55, -17, 59.1, 0, 6, -5.41, 59.47, -16.6, 59.1, 0,
  4.86, -7.04, 59.39, -15.9, 59, 0, 3.29, -8.24, 59.3, -14.9, 58.9, 0, 1.37, -8.7, 59.22, -13.5, 58.8, 0, -0.63, -8.68, 59.14, -11.2, 58.7, 0,
  -2.62, -8.5, 59.06, -7.6, 58.7, 0, -4.55, -8.04, 58.98, -2.7, 58.6, 0, -6.28, -7.06, 58.9, 3.2, 58.5, 0, -7.83, -5.81, 58.81, 9.2, 58.4, 0,
  -9.66, -5.06, 58.69, 14.2, 58.3, 0, -11.61, -5.17, 58.54, 17.2, 56.9, 0, -12.92, -6.56, 58.39, 18.4, 57.1, 0, -13.32, -8.5, 58.28, 18.4, 56.7, 0,
  -13.7, -10.46, 58.21, 18.3, 55.6, 0, -14.06, -12.43, 58.15, 18.5, 55.7, 0, -14.04, -14.41, 58.08, 19.2, 56.3, 0, -13.42, -16.3, 58.01, 19.8, 54.7, 0,
  -12.08, -17.73, 57.92, 19.6, 56.6, 0, -10.21, -18.35, 57.83, 17.8, 56.5, 0, -8.23, -18.23, 57.75, 13.8, 56.5, 0, -6.39, -17.52, 57.68, 7.4, 56.4, 0,
  -4.92, -16.18, 57.61, -0.4, 57.2, 0, -3.54, -14.74, 57.54, -8.1, 57.1, 0, -1.81, -13.81, 57.47, -14.4, 57.1, 0, 0.14, -13.92, 57.4, -18.5, 57, 0,
  1.74, -15.05, 57.32, -20.7, 56.9, 0, 2.4, -16.87, 57.25, -21.5, 55.3, 0, 1.87, -18.74, 57.18, -21.6, 55.3, 0, 0.42, -20.05, 57.1, -21.2, 56.7, 0,
  -1.51, -20.43, 57.02, -20.2, 54, 0, -3.47, -20.11, 56.95, -18.6, 54.1, 0, -5.31, -19.33, 56.87, -16.3, 54.4, 0, -6.94, -18.2, 56.8, -13.9, 56.4, 0,
  -8.35, -16.78, 56.73, -12, 56.3, 0, -9.73, -15.34, 56.66, -11, 56.3, 0, -11.1, -13.89, 56.59, -11.1, 56.2, 0, -12.33, -12.32, 56.52, -12, 53.7, 0,
  -13.32, -10.59, 56.45, -13.6, 53.7, 0, -13.87, -8.68, 56.37, -15.4, 53.5, 0, -14.09, -6.7, 56.28, -17.3, 53.3, 0, -14.53, -4.76, 56.18, -19.1, 53.3, 0,
  -14.17, -2.85, 56.05, -20.3, 53.4, 0, -12.92, -1.33, 55.93, -20.9, 52.9, 0, -11.18, -0.38, 55.83, -20.5, 55.4, 0, -9.26, 0.13, 55.73, -19, 55.3, 0,
  -7.27, 0.08, 55.63, -16.2, 55.2, 0, -5.38, -0.53, 55.53, -11.8, 55.1, 0, -3.63, -1.49, 55.43, -6.2, 55, 0, -1.93, -2.53, 55.34, 0.1, 54.9, 0,
  -0.21, -3.55, 55.24, 6.2, 54.8, 0, 1.58, -4.41, 55.14, 11.5, 54.7, 0, 3.51, -4.91, 55.04, 15.6, 54.6, 0, 5.5, -5.07, 54.94, 18.5, 54.5, 0,
  7.48, -4.9, 54.84, 20.1, 54.4, 0, 9.29, -4.1, 54.74, 20.8, 54.3, 0, 10.74, -2.75, 54.64, 20.8, 54.2, 0, 11.91, -1.14, 54.54, 20, 54.1, 0,
  12.78, 0.66, 54.45, 18.7, 54, 0, 13.25, 2.59, 54.35, 17, 53.9, 0, 13.26, 4.58, 54.25, 15, 53.8, 0, 13.05, 6.56, 54.16, 13.3, 53.8, 0,
  12.76, 8.54, 54.08, 12.2, 53.7, 0, 12.28, 10.47, 54.02, 12.1, 53.6, 0, 11.63, 12.36, 53.98, 13.1, 53.6, 0, 10.95, 14.24, 53.91, 15, 53.5, 0,
  10.13, 16.06, 53.82, 17.1, 53.4, 0, 8.98, 17.67, 53.7, 18.8, 53.3, 1, 7.43, 18.92, 53.58, 19.7, 53.2, 1, 5.57, 19.59, 53.47, 19.5, 53.1, 1,
  3.59, 19.74, 53.38, 18.5, 53, 1, 1.59, 19.64, 53.32, 17.3, 52.9, 1, -0.39, 19.38, 53.29, 16.2, 52.9, 1, -2.3, 18.83, 53.28, 15.8, 52.9, 1,
  -4.13, 18.03, 53.26, 15.9, 52.8, 1, -5.92, 17.14, 53.22, 16.5, 50.4, 0, -7.61, 16.08, 53.16, 17.1, 50.6, 0, -8.92, 14.6, 53.09, 17.4, 50.8, 0,
  -9.83, 12.82, 53.02, 17.3, 50.8, 0, -10.6, 10.98, 52.94, 16.9, 52.5, 0, -11.22, 9.09, 52.85, 16.1, 52.1, 0, -11.49, 7.11, 52.76, 14.9, 51.8, 0,
  -11.34, 5.13, 52.67, 13, 52, 0, -10.87, 3.19, 52.58, 10.3, 52.2, 0, -10.25, 1.29, 52.5, 6.8, 52.1, 0, -9.6, -0.6, 52.41, 2.7, 52, 0,
  -8.95, -2.48, 52.32, -2.2, 51.9, 0, -8.19, -4.33, 52.23, -7.4, 51.8, 0, -7.33, -6.13, 52.14, -12.5, 51.7, 0, -6.63, -7.99, 52.05, -16.6, 51.7, 0,
  -6.66, -9.95, 51.96, -19.4, 51.6, 0, -7.6, -11.69, 51.86, -21, 51.5, 0, -9.02, -13.07, 51.77, -21.7, 51.4, 0, -10.78, -13.98, 51.68, -21.9, 51.3, 0,
  -12.73, -14.38, 51.6, -22, 51.2, 0, -14.72, -14.44, 51.53, -22, 51.1, 0, -16.69, -14.16, 51.46, -21.9, 50.7, 0, -18.42, -13.22, 51.4, -21.6, 49, 1,
  -19.66, -11.68, 51.31, -21.1, 48.6, 1, -20.26, -9.79, 51.21, -20, 48.4, 1, -20.43, -7.81, 51.09, -18.4, 48.4, 1, -20.45, -5.81, 50.96, -16.1, 49.1, 1,
  -20.21, -3.84, 50.82, -13.1, 49.2, 1, -19.65, -1.93, 50.66, -9.8, 50.1, 1, -18.97, -0.05, 50.5, -6.4, 49.8, 0, -18.22, 1.79, 50.34, -3.6, 49.9, 0,
  -17.42, 3.62, 50.2, -2.2, 49.8, 0, -16.74, 5.49, 50.12, -2.7, 49.7, 0, -16.18, 7.41, 50.07, -5.1, 49.7, 0, -15.71, 9.35, 50.04, -8.6, 49.6, 0,
  -15.2, 11.28, 50.01, -11.9, 49.6, 0, -14.26, 13.03, 50, -14.1, 49.6, 0, -12.91, 14.5, 49.98, -14.7, 49.6, 0, -11.43, 15.85, 49.96, -13.9, 49.6, 0,
  -9.84, 17.04, 49.95, -12.5, 49.5, 0, -8.1, 18.03, 49.93, -11.2, 49.5, 0, -6.31, 18.93, 49.91, -10.7, 49.5, 0, -4.53, 19.82, 49.89, -11.1, 49.5, 0,
  -2.73, 20.7, 49.86, -12.2, 49.5, 0, -0.85, 21.34, 49.82, -13.4, 49.4, 0, 1.13, 21.58, 49.78, -14.3, 49.4, 0, 3.13, 21.63, 49.75, -14.6, 49.4, 0,
  5.13, 21.56, 49.75, -14.3, 49.3, 0, 7.07, 21.14, 49.76, -13.4, 49.4, 0, 8.91, 20.37, 49.75, -12.2, 49.3, 0, 10.66, 19.4, 49.71, -11.4, 49.3, 0,
  12.37, 18.37, 49.65, -11.6, 49.2, 1, 14.09, 17.36, 49.57, -13, 49.2, 1, 15.78, 16.28, 49.5, -15.1, 49.1, 1, 17.33, 15.03, 49.48, -17.2, 49.1, 1,
  18.57, 13.48, 49.51, -18.1, 49.1, 1, 19.18, 11.6, 49.61, -17.4, 49.2, 1, 19.13, 9.62, 49.74, -14.9, 49.3, 1, 18.68, 7.68, 49.84, -11, 49.4, 1,
  18.05, 5.78, 49.86, -6.2, 49.5, 1, 17.39, 3.9, 49.74, -1.3, 49.3, 1, 16.75, 2.04, 49.42, 3, 49, 0, 16.17, 0.2, 48.88, 6, 48.5, 0, 15.75, -1.66, 48.31, 7.3, 47.9, 0,
  15.66, -3.61, 47.9, 6.7, 47.5, 0, 15.73, -5.59, 47.67, 4.3, 47.3, 1, 15.84, -7.59, 47.57, 0.6, 47.2, 1, 15.97, -9.58, 47.58, -3.7, 47.2, 1,
  16.1, -11.57, 47.66, -7.8, 47.3, 1, 16.14, -13.57, 47.81, -11.3, 47.4, 1, 15.88, -15.53, 47.98, -13.8, 47.6, 1, 15.26, -17.42, 48.14, -15.4, 47.7, 1,
  14.44, -19.24, 48.24, -16.5, 47.8, 1, 13.39, -20.94, 48.25, -17.2, 47.8, 1, 12.16, -22.51, 48.18, -17.5, 47.8, 1, 10.68, -23.84, 48.06, -17.3, 47.7, 1,
  8.93, -24.78, 47.93, -16.3, 47.5, 1, 7.02, -25.33, 47.78, -14.6, 47.4, 1, 5.06, -25.66, 47.59, -12.3, 47.2, 1, 3.08, -25.83, 47.38, -10, 47, 1,
  1.09, -25.89, 47.24, -8.2, 46.8, 1, -0.91, -25.94, 47.21, -7.1, 46.8, 1, -2.91, -25.89, 47.26, -6.8, 46.9, 1, -4.9, -25.74, 47.37, -7.2, 47, 1,
  -6.88, -25.56, 47.52, -8.1, 47.1, 1, -8.86, -25.32, 47.69, -9.2, 46.9, 1, -10.79, -24.86, 47.84, -10.1, 47.4, 1, -12.66, -24.16, 47.96, -10.7, 47.6, 1,
  -14.44, -23.26, 48.06, -10.8, 47.7, 1, -16.09, -22.14, 48.13, -10.6, 47.7, 1, -17.6, -20.83, 48.2, -10.4, 47.8, 1, -19, -19.41, 48.27, -10.2, 47.9, 1,
  -20.24, -17.85, 48.34, -10, 47.9, 1, -21.31, -16.16, 48.38, -9.9, 48, 1, -22.19, -14.36, 48.4, -9.5, 48, 1, -22.81, -12.47, 48.37, -8.8, 48, 1,
  -23.11, -10.49, 48.31, -7.6, 47.9, 1, -23.18, -8.5, 48.2, -6, 47.8, 1, -23.1, -6.51, 48.07, -4.3, 47.7, 1, -22.99, -4.52, 47.92, -2.8, 47.5, 1,
  -22.88, -2.53, 47.74, -1.9, 47.3, 1, -22.77, -0.54, 47.55, -1.7, 47.1, 1, -22.66, 1.44, 47.37, -2.3, 47, 1, -22.56, 3.44, 47.23, -3.6, 46.8, 1,
  -22.46, 5.43, 47.14, -5.6, 46.7, 1, -22.34, 7.42, 47.1, -7.8, 46.7, 1, -22.04, 9.4, 47.08, -9.8, 46.7, 1, -21.42, 11.3, 47.07, -11.3, 46.7, 1,
  -20.54, 13.09, 47.04, -12.1, 46.6, 1, -19.47, 14.77, 47.02, -11.8, 46.6, 1, -18.13, 16.25, 46.98, -10.4, 46.6, 1, -16.56, 17.49, 46.9, -7.7, 46.5, 1,
  -14.84, 18.5, 46.79, -4.1, 46.4, 1, -13.04, 19.35, 46.65, -0.1, 46.2, 1, -11.23, 20.19, 46.53, 3.3, 46.1, 1, -9.5, 21.18, 46.46, 5, 46.1, 1,
  -8.03, 22.52, 46.48, 4.7, 46.1, 1, -6.85, 24.13, 46.57, 2.6, 46.2, 1, -5.69, 25.75, 46.7, -0.6, 46.3, 1, -4.39, 27.26, 46.86, -4, 46.5, 1,
  -2.98, 28.66, 47.01, -6.8, 46.6, 1, -1.45, 29.94, 47.1, -9.1, 45.7, 1, 0.21, 31.05, 47.08, -10.8, 45.7, 1, 2.04, 31.82, 46.91, -12, 46.4, 1,
  3.96, 32.27, 46.59, -12.5, 46.2, 1, 5.91, 32.43, 46.19, -12.1, 45.8, 1, 7.84, 32.18, 45.76, -10.7, 45.3, 1, 9.7, 31.61, 45.33, -8.5, 44.7, 1,
  11.53, 30.9, 44.92, -5.9, 44.5, 1, 13.35, 30.16, 44.59, -3.6, 44.2, 1, 15.21, 29.45, 44.38, -1.9, 44, 1, 17.09, 28.78, 44.31, -1, 43.9, 1,
  18.98, 28.12, 44.33, -0.7, 43.9, 1, 20.87, 27.47, 44.35, -0.9, 43.9, 1, 22.76, 26.82, 44.33, -1.3, 43.9, 1, 24.58, 26.03, 44.32, -1.6, 43.9, 1,
  25.97, 24.61, 44.32, -1.6, 43.9, 1, 26.81, 22.81, 44.33, -1.1, 43.9, 1, 26.93, 20.83, 44.32, -0.3, 43.9, 1, 26.6, 18.86, 44.3, 0.9, 43.9, 1,
  26.29, 16.89, 44.26, 2.1, 43.9, 1, 26.54, 14.93, 44.23, 3, 43.8, 1, 27.85, 13.51, 44.21, 3.5, 43.8, 1, 29.77, 13.55, 44.19, 3.5, 43.8, 1,
  31.33, 14.78, 44.15, 3.1, 43.8, 1, 32.49, 16.4, 44.08, 2.5, 43.7, 1, 33.44, 18.15, 43.97, 1.9, 43.6, 1, 34.28, 19.97, 43.88, 1.5, 43.5, 1,
  34.98, 21.84, 43.83, 1.4, 43.4, 1, 35.4, 23.79, 43.81, 1.5, 43.4, 1, 35.61, 25.77, 43.78, 1.7, 43.4, 1, 35.92, 27.74, 43.75, 1.9, 43.3, 1,
  35.54, 29.68, 43.69, 2, 43.3, 1, 34.27, 31.19, 43.61, 1.9, 43.2, 1, 32.53, 32.15, 43.54, 1.5, 43.1, 1, 30.66, 32.86, 43.48, 1.1, 43.1, 1,
  28.78, 33.55, 43.45, 0.7, 43, 1, 26.91, 34.25, 43.44, 0.4, 43, 1, 25.04, 34.95, 43.46, 0.2, 43.1, 1, 23.17, 35.65, 43.51, 0.1, 43.1, 1,
  21.29, 36.35, 43.54, 0.1, 43.1, 1, 19.42, 37.04, 43.53, 0.2, 43.1, 1, 17.55, 37.74, 43.44, 0.4, 43, 1, 15.69, 38.46, 43.31, 0.8, 42.9, 1,
  13.84, 39.2, 43.17, 1.3, 42.8, 1, 11.97, 39.89, 43.06, 1.8, 42.7, 1, 10, 40.15, 43, 2.2, 42.6, 1, 8.12, 39.51, 43, 2.3, 42.6, 1,
]
const FANTASYLAND = [
  3.19, 38.2, 42.96, -2.9, 42.6, 1, 3.65, 36.26, 42.98, -2.7, 42.6, 1, 3.67, 34.27, 43.13, -2.2, 42.7, 0, 3.27, 32.34, 43.4, -1.6, 43, 0,
  2.48, 30.56, 43.85, -1, 43.5, 0, 1.61, 28.88, 44.5, -0.5, 44.1, 0, 0.75, 27.24, 45.25, -0.1, 44.9, 0, -0.09, 25.61, 46.03, 0.2, 45.5, 0,
  -0.86, 23.94, 46.82, 0.4, 45.1, 0, -1.39, 22.18, 47.59, 0.4, 46, 0, -1.7, 20.37, 48.38, 0.4, 48, 0, -1.94, 18.55, 49.17, 0.3, 48.8, 0,
  -2.2, 16.73, 49.96, 0.2, 49.6, 0, -2.45, 14.91, 50.75, 0.1, 50.4, 0, -2.71, 13.1, 51.54, 0, 51.1, 0, -2.96, 11.28, 52.33, 0, 51.9, 0, -3.22, 9.46, 53.13, 0, 52.7, 0,
  -3.47, 7.65, 53.92, 0, 53.5, 0, -3.73, 5.83, 54.71, 0, 54.3, 0, -3.98, 4.01, 55.5, 0, 55.1, 0, -4.24, 2.2, 56.29, 0, 55.9, 0, -4.49, 0.38, 57.08, -0, 56.7, 0,
  -4.75, -1.44, 57.88, -0.1, 57.5, 0, -5, -3.25, 58.67, -0.3, 58.3, 0, -5.22, -5.06, 59.49, -0.6, 59.1, 0, -5.41, -6.85, 60.36, -1.2, 60, 0,
  -5.62, -8.66, 61.18, -2, 60.8, 0, -5.87, -10.51, 61.89, -2.9, 61.5, 0, -6.63, -12.24, 62.49, -3.8, 62.1, 0, -8.15, -13.43, 62.71, -4.4, 62.3, 0,
  -9.96, -12.9, 62.58, -4.6, 61.2, 0, -11.01, -11.24, 62.42, -4.3, 61.2, 0, -11.33, -9.27, 62.31, -3.7, 61.2, 0, -11.59, -7.3, 62.2, -3.2, 60.6, 0,
  -12.01, -5.35, 62.09, -3.2, 60.8, 0, -12.71, -3.48, 61.99, -3.6, 60.6, 0, -12.99, -1.53, 61.88, -4.2, 61.5, 0, -12.5, 0.39, 61.77, -4.9, 57.6, 0,
  -11.64, 2.19, 61.66, -5.7, 53.1, 0, -10.61, 3.9, 61.55, -6.8, 61.2, 0, -9.42, 5.49, 61.44, -8.1, 60.9, 0, -8.04, 6.93, 61.33, -9.6, 60.8, 0,
  -6.4, 8.05, 61.22, -10.5, 60.6, 0, -4.47, 8.32, 61.12, -10.1, 60.7, 0, -2.75, 7.38, 61.03, -8, 60.6, 0, -1.47, 5.86, 60.96, -4.1, 60.6, 0,
  -0.39, 4.18, 60.89, 1, 60.5, 0, 0.64, 2.47, 60.82, 6.5, 60.4, 0, 1.9, 0.93, 60.74, 11.4, 60.3, 0, 3.65, 0.04, 60.67, 15.1, 60.3, 0, 5.57, 0.33, 60.59, 17.2, 60.2, 0,
  7, 1.67, 60.51, 17.9, 60.1, 0, 7.54, 3.57, 60.44, 17.6, 60, 0, 7.3, 5.53, 60.36, 17.1, 60, 0, 6.53, 7.37, 60.29, 16.8, 59.9, 0, 5.41, 9.02, 60.21, 17.1, 59.8, 0,
  3.87, 10.26, 60.13, 18.1, 58.9, 0, 1.98, 10.84, 60.03, 19.2, 58.6, 0, 0.01, 10.68, 59.94, 20.3, 58.5, 0, -1.64, 9.62, 59.84, 21, 58.4, 0,
  -2.4, 7.83, 59.73, 21.3, 59.3, 0, -1.87, 5.96, 59.63, 21, 59.2, 0, -0.43, 4.63, 59.54, 20.4, 59.1, 0, 1.49, 4.15, 59.47, 19.7, 59.1, 0, 3.48, 4.11, 59.4, 19.2, 59, 0,
  5.42, 4.54, 59.33, 19.1, 58.9, 0, 7.17, 5.48, 59.26, 19.5, 58.9, 0, 8.56, 6.9, 59.19, 20.1, 58.8, 0, 9.36, 8.7, 59.12, 20.7, 58.7, 0,
  9.29, 10.67, 59.05, 20.7, 58.6, 0, 8.35, 12.4, 58.98, 20, 53.5, 0, 6.71, 13.48, 58.91, 18.4, 55.1, 0, 4.75, 13.43, 58.84, 16.2, 58.4, 0,
  2.85, 12.82, 58.77, 13.8, 58.4, 0, 1.06, 11.95, 58.7, 12.1, 58.3, 0, -0.84, 11.36, 58.63, 11.3, 58.2, 0, -2.75, 10.81, 58.54, 11.1, 58.1, 0,
  -4.35, 9.65, 58.45, 10.7, 58, 0, -5.38, 7.96, 58.37, 9.4, 58, 0, -6.06, 6.08, 58.3, 7.3, 57.9, 0, -6.74, 4.2, 58.24, 5, 57.8, 0, -7.41, 2.32, 58.17, 3, 57.8, 0,
  -8.09, 0.44, 58.1, 1.7, 57.7, 0, -8.76, -1.43, 58.03, 1.4, 57.6, 0, -9.44, -3.31, 57.96, 2.1, 57.6, 0, -10.11, -5.19, 57.89, 3.9, 57.5, 0,
  -10.79, -7.07, 57.82, 6.9, 56.6, 0, -11.47, -8.95, 57.76, 10.6, 56.8, 0, -12.11, -10.84, 57.68, 14.3, 56.8, 0, -12.34, -12.8, 57.59, 17.1, 56.8, 0,
  -11.76, -14.68, 57.43, 18.1, 56.7, 0, -10.2, -15.74, 57.22, 16.5, 56.4, 0, -8.28, -15.45, 57.03, 12.3, 56.6, 0, -6.68, -14.29, 56.9, 5.6, 56.5, 0,
  -5.14, -13.02, 56.79, -2.3, 56.4, 0, -3.37, -12.14, 56.67, -9.7, 56.3, 0, -1.42, -11.77, 56.52, -15.4, 56.1, 0, 0.56, -11.89, 56.29, -19, 55.9, 0,
  2.41, -12.52, 55.98, -20.8, 55.6, 0, 3.95, -13.73, 55.64, -21.6, 55.2, 0, 4.93, -15.43, 55.38, -21.9, 55, 0, 5.31, -17.37, 55.23, -22, 54.8, 1,
  5.11, -19.34, 55.12, -22, 54.7, 1, 4.33, -21.16, 55.04, -22, 54.6, 1, 2.94, -22.56, 54.98, -21.9, 54.6, 0, 1.11, -23.33, 54.94, -21.7, 54.3, 0,
  -0.85, -23.68, 54.92, -21.1, 54.1, 0, -2.84, -23.77, 54.95, -19.8, 54.4, 1, -4.78, -23.36, 55.05, -17.7, 54.1, 1, -6.46, -22.32, 55.2, -14.8, 54, 1,
  -7.94, -20.98, 55.35, -11.6, 54.4, 1, -9.39, -19.62, 55.45, -8.8, 53.4, 0, -10.85, -18.25, 55.44, -6.9, 55, 0, -12.31, -16.89, 55.32, -6.5, 52.3, 0,
  -13.64, -15.41, 55.15, -7.4, 53.1, 0, -14.8, -13.8, 54.98, -9.5, 53.9, 0, -16.15, -12.34, 54.83, -12.3, 53.7, 0, -17.43, -10.86, 54.65, -15.2, 53.5, 1,
  -17.98, -8.96, 54.46, -17.6, 53.3, 1, -18.2, -6.98, 54.3, -19.4, 53.3, 1, -18.19, -4.99, 54.19, -20.5, 52.9, 1, -17.86, -3.03, 54.13, -21.1, 52.7, 1,
  -17.04, -1.22, 54.09, -21.3, 53.2, 0, -15.76, 0.3, 54.05, -21.1, 53.3, 0, -14.05, 1.29, 54.02, -20.3, 53.1, 0, -12.11, 1.77, 54, -18.7, 53.1, 0,
  -10.12, 1.92, 53.97, -16.2, 53.6, 0, -8.14, 1.74, 53.92, -12.7, 53.5, 0, -6.19, 1.31, 53.87, -8.2, 53.5, 0, -4.27, 0.75, 53.81, -2.6, 53.4, 0,
  -2.44, -0.03, 53.76, 3.6, 53.4, 0, -0.65, -0.92, 53.7, 9.7, 53.3, 0, 1.26, -1.47, 53.64, 14.7, 53.2, 0, 3.24, -1.48, 53.58, 18.2, 53.2, 0,
  5.15, -0.93, 53.52, 20, 53.1, 0, 6.87, 0.06, 53.47, 20.4, 53.1, 0, 8.2, 1.53, 53.41, 20, 53, 0, 9.08, 3.31, 53.35, 19.3, 52.9, 0, 9.75, 5.2, 53.29, 18.8, 52.9, 0,
  10.22, 7.13, 53.24, 18.8, 52.8, 0, 10.44, 9.12, 53.2, 19.4, 52.8, 0, 10.3, 11.1, 53.17, 20.1, 52.8, 0, 9.64, 12.98, 53.14, 20.8, 52.7, 0,
  8.6, 14.68, 53.12, 21, 52.7, 0, 7.16, 16.04, 53.1, 20.6, 52.7, 0, 5.38, 16.9, 53.07, 19.5, 52.7, 0, 3.41, 16.99, 53.05, 17.7, 52.7, 0,
  1.47, 16.54, 53.03, 15.8, 52.6, 0, -0.46, 16, 53, 14.3, 52.6, 0, -2.38, 15.47, 52.98, 13.4, 52.6, 0, -4.28, 14.84, 52.96, 12.9, 52.6, 0,
  -6.05, 13.94, 52.93, 11.9, 51, 0, -7.52, 12.61, 52.91, 9.4, 52.5, 0, -8.63, 10.95, 52.89, 5, 52.5, 0, -9.6, 9.2, 52.87, -0.8, 52.2, 0,
  -10.58, 7.46, 52.85, -7.1, 52, 0, -11.67, 5.79, 52.84, -12.8, 51.9, 0, -13.02, 4.33, 52.87, -17.1, 52.5, 0, -14.77, 3.44, 52.92, -19.8, 52.5, 0,
  -16.72, 3.54, 52.97, -21.1, 52.6, 0, -18.43, 4.52, 52.91, -21.7, 52.5, 1, -19.58, 6.1, 52.72, -21.8, 52.2, 1, -20.01, 8.01, 52.42, -21.5, 51.8, 1,
  -19.74, 9.94, 52.06, -20.7, 51.1, 1, -18.81, 11.64, 51.66, -19.2, 51.3, 1, -17.49, 13.09, 51.29, -16.7, 50.9, 1, -15.99, 14.38, 50.97, -13.3, 50.6, 1,
  -14.34, 15.47, 50.74, -9.4, 50.3, 1, -12.58, 16.4, 50.61, -5.9, 50.2, 0, -10.83, 17.36, 50.55, -3.5, 50.2, 0, -9.06, 18.3, 50.53, -3, 50.1, 0,
  -7.44, 19.45, 50.5, -4.5, 50.1, 0, -5.87, 20.69, 50.45, -7.5, 50.1, 0, -4.18, 21.75, 50.38, -10.8, 47.1, 0, -2.36, 22.55, 50.31, -13.6, 45.5, 0,
  -0.44, 23.13, 50.28, -15.3, 45.9, 0, 1.52, 23.48, 50.32, -15.4, 49.9, 0, 3.5, 23.39, 50.4, -14.4, 50, 0, 5.43, 22.89, 50.45, -12.5, 50, 0,
  7.32, 22.25, 50.41, -10.6, 49.9, 0, 9.2, 21.58, 50.31, -9.3, 49.7, 1, 11.05, 20.82, 50.17, -9.2, 49.8, 1, 12.87, 20.01, 50.01, -10.2, 49.6, 1,
  14.65, 19.13, 49.85, -12.1, 49.4, 1, 16.36, 18.11, 49.69, -14.5, 49.3, 1, 17.93, 16.89, 49.57, -16.8, 49.2, 1, 19.27, 15.41, 49.51, -18.6, 49.1, 1,
  20.38, 13.75, 49.51, -19.7, 49.1, 1, 21.17, 11.93, 49.58, -19.9, 49.2, 1, 21.49, 9.97, 49.71, -19.2, 49.3, 1, 21.38, 7.98, 49.86, -17.7, 49.5, 1,
  20.87, 6.06, 49.98, -15.7, 49.6, 1, 20.1, 4.22, 50.05, -13.7, 49.6, 1, 19.12, 2.48, 50.08, -12, 49.7, 1, 18.01, 0.82, 50.06, -10.6, 49.7, 0,
  16.96, -0.87, 49.97, -9.1, 49.6, 0, 15.64, -2.36, 49.84, -6.8, 49.4, 0, 14.11, -3.62, 49.73, -3.1, 47.8, 0, 12.38, -4.63, 49.68, 1.7, 47.9, 0,
  10.62, -5.57, 49.68, 6.7, 49.3, 0, 9.08, -6.82, 49.71, 10.5, 49.3, 0, 7.84, -8.39, 49.73, 12.3, 49.3, 0, 6.96, -10.17, 49.76, 11.8, 49.4, 0,
  6.53, -12.11, 49.78, 9.3, 49.4, 0, 6.32, -14.1, 49.79, 5.3, 49.4, 0, 6.17, -16.09, 49.8, 0.6, 49.4, 0, 6.04, -18.09, 49.78, -4.2, 49.4, 0,
  5.87, -20.08, 49.72, -8.7, 49.3, 0, 5.47, -22.02, 49.59, -12.5, 49.2, 0, 4.76, -23.87, 49.38, -15.4, 49, 0, 3.52, -25.41, 49.14, -17.4, 48.7, 0,
  2.11, -26.79, 48.86, -18.4, 48.5, 0, 0.57, -28.01, 48.58, -18.2, 48.2, 1, -1.31, -28.55, 48.29, -17.1, 47.7, 1, -3.29, -28.68, 48.01, -15.4, 47.3, 1,
  -5.26, -28.59, 47.73, -13.9, 47.2, 1, -7.23, -28.48, 47.43, -13.4, 46.9, 1, -9.21, -28.43, 47.15, -13.9, 46.7, 1, -11.18, -28.23, 46.91, -15, 46.2, 1,
  -13.1, -27.71, 46.72, -15.7, 45.9, 1, -14.9, -26.87, 46.57, -15.4, 44.1, 1, -16.5, -25.69, 46.47, -14.3, 43.6, 1, -17.96, -24.33, 46.37, -13.3, 43.6, 1,
  -19.4, -22.94, 46.26, -13.2, 45.2, 1, -20.86, -21.59, 46.17, -14.3, 44.5, 1, -22.32, -20.23, 46.09, -16.3, 45, 1, -23.62, -18.72, 46, -18.4, 43.9, 1,
  -24.42, -16.92, 45.86, -19.9, 44.1, 1, -24.63, -14.95, 45.69, -20.7, 44.3, 0, -24.78, -12.96, 45.52, -21, 45.1, 0, -24.74, -10.97, 45.41, -21.2, 45, 0,
  -24.37, -9.01, 45.35, -21.4, 45, 0, -23.71, -7.13, 45.3, -21.6, 44.9, 0, -22.77, -5.37, 45.25, -21.8, 44.9, 0, -21.44, -3.9, 45.21, -21.8, 44.8, 0,
  -19.77, -2.81, 45.19, -21.7, 44.8, 0, -17.88, -2.19, 45.17, -21.3, 44.8, 0, -15.91, -1.84, 45.16, -20.6, 44.8, 0, -13.93, -1.65, 45.14, -19.5, 44.7, 0,
  -11.95, -1.88, 45.13, -17.8, 44.7, 0, -10.04, -2.46, 45.12, -15.7, 44.7, 0, -8.17, -3.17, 45.1, -13.2, 44.7, 0, -6.38, -4.05, 45.09, -10.5, 44.7, 0,
  -4.66, -5.06, 45.08, -7.5, 44.7, 0, -2.97, -6.14, 45.06, -4.3, 44.7, 0, -1.33, -7.27, 45.05, -0.7, 44.6, 0, 0.28, -8.45, 45.04, 3.1, 44.6, 0,
  1.89, -9.63, 45.02, 6.8, 44.6, 0, 3.53, -10.78, 45.01, 9.9, 44.6, 0, 5.31, -11.67, 45.01, 12.1, 44.6, 0, 7.23, -12.21, 45.03, 13.4, 44.6, 0,
  9.19, -12.6, 45.07, 14.4, 44.7, 0, 11.16, -12.9, 45.14, 15.4, 44.7, 0, 13.16, -12.93, 45.24, 16.7, 44.8, 0, 15.15, -12.78, 45.34, 18.1, 44.9, 0,
  17.1, -12.42, 45.42, 19, 45, 0, 18.84, -11.49, 45.51, 19.1, 44.5, 1, 20.21, -10.04, 45.6, 17.9, 45.2, 1, 21.28, -8.36, 45.7, 15.6, 45.1, 1,
  21.99, -6.5, 45.8, 12.5, 45.3, 1, 22.36, -4.54, 45.87, 9.1, 45.5, 1, 22.65, -2.57, 45.87, 5.9, 45.4, 1, 22.95, -0.59, 45.82, 3.6, 45, 1,
  23.25, 1.38, 45.74, 2.3, 45.3, 1, 23.54, 3.36, 45.75, 2.3, 45.3, 0, 23.74, 5.35, 45.83, 3.5, 45.4, 0, 24.07, 7.31, 45.88, 5.7, 45.5, 0,
  24.67, 9.21, 45.9, 8.4, 45.5, 1, 24.74, 11.2, 45.9, 10.7, 45.5, 1, 24.36, 13.15, 45.9, 12.1, 44.6, 1, 23.67, 15.02, 45.89, 12.3, 44.8, 1,
  22.55, 16.67, 45.86, 11.6, 45, 1, 21.2, 18.15, 45.79, 10.1, 45.4, 1, 19.72, 19.47, 45.67, 8.1, 45.3, 1, 18.09, 20.62, 45.55, 5.8, 45.2, 1,
  16.38, 21.65, 45.46, 3.3, 45.1, 1, 14.62, 22.59, 45.4, 0.8, 45, 1, 12.85, 23.52, 45.37, -1.1, 45, 1, 11.1, 24.48, 45.35, -1.8, 45, 1, 9.42, 25.56, 45.35, -0.7, 45, 1,
  7.97, 26.93, 45.33, 2.2, 44.9, 1, 6.68, 28.45, 45.2, 6.6, 44.8, 1, 5.32, 29.88, 44.9, 11.3, 44.5, 1, 3.75, 30.99, 44.43, 15.1, 44, 1, 1.88, 31.43, 43.94, 17, 43.5, 1,
  -0.09, 31.41, 43.6, 16.6, 43.2, 1, -2.01, 30.96, 43.42, 14.2, 43, 1, -3.76, 30, 43.35, 10.5, 42.9, 1, -5.46, 28.95, 43.33, 6.7, 42.9, 1,
  -7.23, 28.02, 43.38, 3.7, 43, 1, -9.01, 27.13, 43.55, 1.8, 43.1, 1, -10.79, 26.25, 43.77, 1, 43.4, 1, -12.55, 25.33, 43.94, 0.9, 43.5, 1,
  -14.28, 24.33, 44, 1, 43.6, 1, -15.97, 23.26, 44.01, 1.1, 43.6, 1, -17.48, 21.97, 44.02, 1.1, 43.6, 1, -18.12, 20.12, 44.03, 0.9, 43.6, 1,
  -18.55, 18.18, 44.04, 0.5, 43.6, 1, -19.14, 16.27, 44.05, -0.2, 43.6, 1, -19.61, 14.33, 44.04, -1, 43.6, 1, -20.06, 12.38, 44, -1.9, 43.6, 1,
  -20.67, 10.48, 43.93, -2.8, 43.5, 1, -21.74, 8.82, 43.9, -3.5, 43.5, 1, -23.52, 8.12, 43.91, -3.8, 43.5, 1, -25.14, 9.14, 43.94, -3.6, 43.5, 1,
  -25.83, 11, 43.95, -3, 43.6, 1, -25.98, 12.99, 43.95, -2.1, 43.6, 1, -25.97, 14.99, 43.94, -1.4, 43.5, 1, -25.9, 16.98, 43.92, -0.8, 43.5, 1,
  -25.86, 18.98, 43.91, -0.5, 43.5, 1, -25.94, 20.98, 43.91, -0.6, 43.5, 1, -26.03, 22.97, 43.91, -0.8, 43.5, 1, -26.11, 24.97, 43.88, -1.1, 43.5, 1,
  -26.06, 26.96, 43.8, -1.5, 43.4, 1, -25.46, 28.85, 43.7, -1.6, 43.3, 1, -24.19, 30.37, 43.61, -1.6, 43.2, 1, -22.55, 31.51, 43.55, -1.4, 43.2, 1,
  -20.73, 32.33, 43.51, -1, 43.1, 1, -18.86, 33.03, 43.47, -0.7, 43.1, 1, -16.99, 33.72, 43.43, -0.4, 43, 1, -15.11, 34.4, 43.41, -0.2, 43, 1,
  -13.23, 35.08, 43.43, -0.1, 43, 1, -11.35, 35.76, 43.45, -0.1, 43.1, 1, -9.47, 36.44, 43.45, -0.2, 43, 1, -7.6, 37.12, 43.4, -0.4, 43, 1,
  -5.73, 37.82, 43.34, -0.7, 42.9, 1, -3.86, 38.54, 43.27, -1.3, 42.9, 1, -2, 39.27, 43.2, -1.9, 42.8, 1, -0.08, 39.81, 43.13, -2.5, 42.7, 1,
  1.87, 39.61, 43.04, -2.9, 42.6, 1,
]

/** The mountain's measured surface, 0.5 m apart, rows from south to north. */
const RELIEF: Relief = {
  x0: -29.75, y0: -36.75, step: 0.5, nx: 122, ny: 156, base: 41, q: 0.18,
  b64: [
    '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',
    'MR+fNf+x/7/tfwCimXEQ',
  ].join(''),
}

// --------------------------------------------------------------- track ----
const SUB = 4
/** One circuit: its frames, where it is open, and the code that draws it. `lift`, `crest`, `brake` and `start` are metres along it. */
function circuit(rows: number[], place: { start: number; lift: number; crest: number; brake: number }) {
  const N = rows.length / 6, row = (i: number) => rows.slice((i % N) * 6, (i % N) * 6 + 6)
  const F = measured(Array.from({ length: N }, (_, i) => row(i).slice(0, 4)).flat(), [0, 0, DATUM], SUB)
  const open = F.map((_, k) => row(Math.floor(k / SUB))[5] === 1 && row(Math.ceil(k / SUB))[5] === 1)
  const ground = F.map((_, k) => { const u = (k % SUB) / SUB, i = Math.floor(k / SUB); return z(row(i)[4] * (1 - u) + row(i + 1)[4] * u) })
  return { F, open, ground, place, ...mineTrack(F, open, ground) }
}
type Circuit = ReturnType<typeof circuit>
const TRACKS: Circuit[] = [circuit(TOMORROWLAND, { start: 597, lift: 9, crest: 60, brake: 541 }), circuit(FANTASYLAND, { start: 643, lift: 9, crest: 60, brake: 587 })]
/** Head lost per metre: a + b x head; the many trim brakes are in it. */
const LOSSES: P2 = [0.011, 0.0034]
const GAUGE = 0.76
/** Whether a place stands on the mountain's own rock. */
const H = heights(RELIEF, DATUM)
const onRock = ([x, y]: V3) => { const i = Math.round((x - RELIEF.x0) / RELIEF.step), j = Math.round((y - RELIEF.y0) / RELIEF.step); return i >= 0 && j >= 0 && i < RELIEF.nx && j < RELIEF.ny && H[j * RELIEF.nx + i] > -9 }

/** Two steel rails on cross ties; off the rock they lie between the low concrete kerbs of the photos. */
function drawTrack(t: Circuit, rail: Part, tie: Part, fine: boolean) {
  for (const run of t.runs(fine ? 3 : 2)) {
    const K = t.thin(run, fine ? 5 : 9, fine ? 8 : 15)
    if (fine) for (const s of [1, -1]) {
      const c = (s * GAUGE) / 2, r = 0.07, R: P2[] = [[c + r, -r], [c, 0], [c - r, -r], [c, -2 * r]]
      R.slice(0, 3).forEach((q, k) => { if (k < 2) t.strip(rail, K, q, R[k + 1], [k ? -1 : 1, 1]) })
      t.strip(rail, K, s > 0 ? R[0] : R[3], s > 0 ? R[3] : R[2], [s, -1])
    } else { t.strip(tie, K, [0.72, -0.05], [-0.72, -0.05], [0, 1]); t.strip(rail, K, [0.46, 0.02], [-0.46, 0.02], [0, 1]) }
    for (let i = 0; i + 1 < K.length; i++) if (!onRock(K[i].p) || !onRock(K[i + 1].p)) for (const s of [1, -1]) {
      const P = (f: TrackFrame, l: number, u: number) => t.on(f, l, u), low = (f: TrackFrame, l: number): V3 => { const q = P(f, l, -0.1); return [q[0], q[1], Math.max(0, Math.min(q[2] - 0.4, z(43.2) - 0.9))] }
      const [a, b] = [K[i], K[i + 1]], n = mul(a.left, s)
      poly(rail, [P(a, s * 0.62, -0.02), P(b, s * 0.62, -0.02), low(b, s * 0.62), low(a, s * 0.62)], n)
      if (fine) { poly(rail, [P(a, s * 0.62, -0.02), P(b, s * 0.62, -0.02), P(b, s * 0.5, -0.02), P(a, s * 0.5, -0.02)], a.up); poly(rail, [P(a, s * 0.5, -0.02), P(b, s * 0.5, -0.02), P(b, s * 0.5, -0.3), P(a, s * 0.5, -0.3)], mul(n, -1)) }
    }
    if (!fine) continue
    let d = 0
    for (let k = 1; k < run.length; k++) {
      const f = t.F[run[k]]
      d += Math.hypot(...sub(f.p, t.F[run[k - 1]].p))
      if (d < 1.2) continue
      d = 0
      const w = 0.52, h = 0.1, q = (l: number, u: number, x: number) => t.on(f, l, u, x)
      poly(tie, [q(w, -0.14, h), q(-w, -0.14, h), q(-w, -0.14, -h), q(w, -0.14, -h)], f.up)
      for (const s of [1, -1]) poly(tie, [q(w, -0.14, s * h), q(-w, -0.14, s * h), q(-w, -0.28, s * h), q(w, -0.28, s * h)], mul(f.t, s))
    }
  }
}
/** The second track beside each platform, from switch to switch (OSM). */
const SIDINGS: P2[][] = [
  [[11.5, 37.8], [15.3, 36.4], [30.4, 30.8], [33.2, 30.0], [34.1, 29.4], [34.5, 28.2], [33.7, 24.8], [32.9, 21.5]], // way/174883757
  [[-23.6, 16.8], [-23.9, 20.6], [-24.2, 26.8], [-23.5, 29.3], [-22.2, 30.4], [-18.5, 31.7], [-6.3, 36.1], [-3.8, 36.9]], // way/174883758
]
function sidings(t: Circuit, rail: Part, tie: Part, fine: boolean) {
  for (const line of SIDINGS) {
    const P = line.map(([x, y]): V3 => [x, y, z(43.25)]), K: TrackFrame[] = P.map((p, i) => { const d = unit(sub(P[Math.min(i + 1, P.length - 1)], P[Math.max(i - 1, 0)])), left = unit(cross([0, 0, 1], d)); return { p, t: d, left, up: [0, 0, 1], s: 0 } })
    if (!fine) { t.strip(rail, K, [0.46, 0.02], [-0.46, 0.02], [0, 1]); continue }
    for (const s of [1, -1]) { const c = (s * GAUGE) / 2; t.strip(rail, K, [c + 0.07, -0.07], [c, 0], [1, 1]); t.strip(rail, K, [c, 0], [c - 0.07, -0.07], [-1, 1]); t.strip(rail, K, [s * 0.62, -0.02], [s * 0.62, -1], [s, 0]) }
    for (let i = 0; i + 1 < P.length; i++) { const L = Math.hypot(...sub(P[i + 1], P[i])), m = Math.max(1, Math.round(L / 1.3)); for (let j = 0; j < m; j++) slab(tie, add(add(P[i], mul(sub(P[i + 1], P[i]), j / m)), [0, 0, -0.2]), mul(K[i].left, 0.52), mul(K[i].t, 0.1), [0, 0, 0.07], 'aAd') }
  }
}

// ---------------------------------------------------------------- rock ----
/** Caves and hollows, traced from photos onto the measured surface: the mouth's middle, the way in, half the width, half the height, the depth. */
const CAVES: { p: V3; into: P2; w: number; h: number; deep: number }[] = [
  // The twin caves over Tomorrowland, once the Skyway's way through, and the broad one under the ledge beside the fall.
  { p: [14.6, -5.9, z(56.7)], into: [-0.9, 0.35], w: 1.3, h: 2.3, deep: 4 }, { p: [12.1, -8.3, z(57.5)], into: [-0.8, 0.5], w: 0.85, h: 1.6, deep: 3 },
  { p: [9, -20.2, z(56.6)], into: [-0.75, 0.65], w: 1.9, h: 1.15, deep: 4 }, { p: [20, -4, z(53.3)], into: [-0.9, 0.4], w: 0.6, h: 0.7, deep: 2 },
  // Over the monorail, west: two tall ones above the ledge where the track shows.
  { p: [-14.9, -5, z(58.7)], into: [0.9, 0.3], w: 1.15, h: 1.7, deep: 3.5 }, { p: [-14.2, -8.3, z(60)], into: [0.9, 0.3], w: 0.6, h: 1.2, deep: 3 },
  // Under the lower ledge at the south-west foot, where the Fantasyland track passes.
  { p: [-24.6, -19.2, z(46.3)], into: [0.75, 0.65], w: 2.6, h: 1, deep: 2.4 },
  // The hollows on the north side.
  { p: [-9.3, 18.4, z(53)], into: [0.35, -0.9], w: 0.9, h: 0.8, deep: 2.6 }, { p: [-12.6, 17.2, z(52.8)], into: [0.4, -0.9], w: 0.6, h: 0.65, deep: 2 },
]
/** The waterfalls: points down each one, with a stained groove behind the water; `w` is half the water's width. */
const FALLS: { p: V3[]; out: P2; w: number }[] = [
  { p: [[8.4, -15, z(64)], [11.2, -15.1, z(58.4)]], out: [0.95, -0.3], w: 0.55 }, { p: [[11.2, -15.1, z(58.2)], [12.3, -15.1, z(50.4)]], out: [0.95, -0.3], w: 0.6 },
  { p: [[14.5, 13, z(60.8)], [15.9, 13.2, z(53)], [16, 13.4, z(50.3)]], out: [0.85, 0.5], w: 0.55 },
  { p: [[-15.5, -15.3, z(59.8)], [-17.9, -17, z(49.2)]], out: [-0.75, -0.66], w: 0.75 },
  { p: [[-3, 24.6, z(55)], [-3.2, 26.4, z(46.6)]], out: [-0.15, 0.98], w: 0.75 },
]
const ease = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t) }
const across = ([a, b]: P2): P2 => [-b, a]
function cave(x: number, y: number, h: number) {
  let d = 9
  for (const c of CAVES) {
    const dx = x - c.p[0], dy = y - c.p[1], l = Math.hypot(...c.into), a = (dx * c.into[0] + dy * c.into[1]) / l, s = (dx * -c.into[1] + dy * c.into[0]) / l
    if (a < -4 || a > c.deep + 1 || Math.abs(s) > c.w + 2) continue
    // An uneven mouth, narrower the deeper in.
    const k = 1 - 0.3 * Math.max(0, a / c.deep), q = Math.hypot(s / (c.w * k), (h - c.p[2] - 0.25 * Math.sin(s * 2.1 + c.p[0])) / (c.h * k)) - 1
    d = Math.min(d, Math.max(q * Math.min(c.w, c.h), a - c.deep, -a - 4))
  }
  return d
}
/** Where on a fall's face a place is: across it, and out from the line of the water; undefined above or below. */
function falls(x: number, y: number, h: number): { s: number; a: number; w: number } | undefined {
  let best: { s: number; a: number; w: number } | undefined
  for (const f of FALLS) for (let i = 0; i + 1 < f.p.length; i++) {
    const [t, b] = [f.p[i], f.p[i + 1]]
    if (h > t[2] + 0.4 || h < b[2] - 0.2) continue
    const k = (t[2] - h) / (t[2] - b[2]), dx = x - t[0] - (b[0] - t[0]) * k, dy = y - t[1] - (b[1] - t[1]) * k, o = unit([...f.out, 0]), c = across([o[0], o[1]]), s = Math.abs(dx * c[0] + dy * c[1]), a = dx * o[0] + dy * o[1]
    if (Math.abs(a) < 4 && s < 3 && (!best || s < best.s)) best = { s, a, w: f.w }
  }
  return best
}

type Rock = { rock: Part; foot: Part; snow: Part; dark: Part; rust: Part; water: Part }
function mountain(P: Rock, fine: boolean) {
  const ways = TRACKS.map((t) => t.way(fine ? 5 : 2.5, fine ? 1 : 1.05, 2.1, fine ? 0.34 : 0.5)), clear = (x: number, y: number, h: number) => ways.reduce((b, w) => { const q = w(x, y, h); return q.d < b.d ? q : b }, { d: 9, near: -1 })
  const groove = (x: number, y: number, h: number) => { const q = falls(x, y, h); return q ? Math.max(q.s - q.w - 0.15, -q.a - 0.4) : 9 }
  const o: AlpOptions = {
    h: fine ? 0.4 : 0.55, hz: fine ? 0.35 : 0.5, smooth: fine ? 2 : 1, faces: fine ? 17000 : 2600, axis: [-1, -3], top: 43.6, rise: [12, 21],
    high: fine ? [3, 1.55, 1.6] : [5, 3, 1.3], low: fine ? [2.7, 4.3, 2.1] : [4.6, 6, 1.2],
    // The summit's hook: the sheer west face runs in under the measured top.
    undercut: (x, y, h) => (h > 34 && h < 41 && x < -2 ? 1.5 * Math.sin((Math.PI * (h - 34)) / 7) * ease((-2 - x) / 1.4) * (1 - 0.6 * ease((y - 0.5) / 2)) : 0),
    bore: (x, y, h) => Math.min(clear(x, y, h).d, cave(x, y, h), groove(x, y, h)),
    weight: (p) => { const near = Math.min(Math.abs(cave(...p)), Math.abs(clear(...p).d)) < 0.5; return near ? (fine ? 2 : 3) : p[2] > 30 ? (fine ? 2 : 6) : p[2] > 18 ? 1.6 : p[2] < 1.5 ? 0.3 : 1 },
  }
  const { mesh, at } = alp(RELIEF, H, o), g = 0.55
  /** How the finished rock lies: 1 faces up, 0 is sheer. */
  const lie = (x: number, y: number, h: number): V3 => { const n = [at(x + g, y, h) - at(x - g, y, h), at(x, y + g, h) - at(x, y - g, h), at(x, y, h + g) - at(x, y, h - g)], l = Math.hypot(...n) || 1; return [n[0] / l, n[1] / l, n[2] / l] }
  // Snow (the look since 2012): deep over the peak, most of it to the north and east, in tongues down to about 58 m, caps on the ledges below, and none on the foot.
  const snow = (x: number, y: number, h: number) => {
    if (h < 11.8 || clear(x, y, h).d < 0.7) return -1
    const n = lie(x, y, h), blot = noise(x / 2.8 + h / 5 + 11, y / 2.8 + 3) - 0.5, tongue = noise(x / 1.7 + 5, y / 1.7 + h / 14) - 0.5, height = 0.42 * ease((h - 13) / 9) + 0.12 * ease((h - 24) / 14) + 0.1 * ease((h - 27) / 4) * ease(-n[0] * 2)
    return n[2] - 0.86 + height + 0.62 * blot + 0.4 * tongue + 0.16 * n[1] + 0.2 * n[0] - (falls(x, y, h) ? 0.3 : 0)
  }
  const skin = (x: number, y: number, h: number) => h - 13.5 - 5 * (noise(x / 7, y / 7 + 2) - 0.5) - 2.5 * (noise(x / 2.3 + 7, y / 2.3) - 0.5)
  const a = cutLine(mesh, snow, fine ? 0.14 : 0.2), b = cutLine(a.mesh, skin, fine ? 0.2 : 0.3), F = b.mesh, V = F.v
  const key = (c: V3) => `${Math.round(c[0] * 200)},${Math.round(c[1] * 200)},${Math.round(c[2] * 200)}`, tone = new Map<string, Part>()
  for (let t = 0; t < F.f.length; t += 3) {
    const c = [0, 1, 2].map((e) => (V[F.f[t] * 3 + e] + V[F.f[t + 1] * 3 + e] + V[F.f[t + 2] * 3 + e]) / 3) as V3, w = clear(...c), k = cave(...c), f = falls(...c)
    const inside = k < 0.35 && CAVES.some((q) => { const l = Math.hypot(...q.into); return ((c[0] - q.p[0]) * q.into[0] + (c[1] - q.p[1]) * q.into[1]) / l > (fine ? 0.5 : 0) && Math.hypot(c[0] - q.p[0], c[1] - q.p[1], c[2] - q.p[2]) < q.deep + q.w })
    const own = TRACKS.some((q, i) => { const e = ways[i](...c); return e.near >= 0 && Math.abs(e.d) < 0.9 && !q.open[e.near] && !q.open[(e.near + 2) % q.F.length] && !q.open[(e.near + q.F.length - 2) % q.F.length] })
    tone.set(key(c), inside || (own && Math.abs(w.d) < 0.9) ? P.dark : f && f.s < f.w + 0.3 && f.a < 0.9 && f.a > -1.6 && lie(...c)[2] < 0.6 ? P.rust : snow(...c) > 0 ? P.snow : skin(...c) > 0 ? P.rock : P.foot)
  }
  // North of the mountain the ground stands 0.9 m up: rock that lies lower than that there would only show through it.
  const sunk = new Part()
  paint(F, (c, n, q) => (c[1] > 27 && n[2] > 0.12 && Math.max(...q.map((v) => v[2])) < (c[1] > 33 ? 1.2 : 1.05) ? sunk : tone.get(key(c)) ?? P.rock), fine ? 30 : 34)
  // The water: a sheet just off the rock behind it, still, narrower where it leaves the lip.
  for (const f of FALLS) for (let i = 0; i + 1 < f.p.length; i++) {
    const [t, u] = [f.p[i], f.p[i + 1]], n = unit([...f.out, 0]) as V3, c = across([n[0], n[1]]), m = fine ? Math.max(2, Math.round((t[2] - u[2]) / 1.6)) : 2
    const edge = (k: number): V3 => {
      const q = add(t, mul(sub(u, t), k)); let e = 2.6
      while (e > -2 && at(q[0] + n[0] * e, q[1] + n[1] * e, q[2]) > 0) e -= 0.1
      return add(q, mul(n, e + 0.24))
    }
    const E = Array.from({ length: m + 1 }, (_, k) => edge(k / m))
    // Falling water does not go back in under a ledge.
    for (let k = 1; k <= m; k++) { const back = dot(sub(E[k], E[k - 1]), n); if (back < 0) E[k] = sub(E[k], mul(n, back)) }
    for (let k = 0; k < m; k++) { const w = (j: number) => f.w * (0.85 + 0.25 * (j / m)) * (fine ? 1 : 1.3), q = (j: number, s: number): V3 => [E[j][0] + c[0] * w(j) * s, E[j][1] + c[1] * w(j) * s, E[j][2]]; poly(P.water, [q(k, 1), q(k, -1), q(k + 1, -1), q(k + 1, 1)], n) }
  }
}

// ------------------------------------------------------------- station ----
/** "Matterhorn" in the sign's blackletter and "BOBSLEDS" in its condensed capitals: width and centre-lines, 1 high, x-height 0.62. */
const o0: Pt[] = [[0.1, 0.12], [0.1, 0.48], [0.24, 0.62], [0.38, 0.48], [0.38, 0.12], [0.24, 0], [0.1, 0.12]]
const GLYPH: Record<string, [number, Pt[][]]> = {
  M: [1.12, [[[0.3, 0.72], [0.12, 0.72], [0.04, 0.86], [0.14, 1], [0.32, 1], [0.42, 0.86], [0.42, 0.28], [0.3, 0.06], [0.1, 0], [0.02, 0.12]], [[0.42, 0.9], [0.56, 1], [0.7, 0.88], [0.7, 0.1]], [[0.7, 0.9], [0.84, 1], [0.98, 0.88], [0.98, 0.12], [1.1, 0]]]],
  a: [0.5, [[[0.1, 0.52], [0.24, 0.62], [0.36, 0.52], [0.36, 0.1], [0.46, 0]], [[0.36, 0.36], [0.12, 0.26], [0.12, 0.1], [0.22, 0], [0.36, 0.12]]]],
  t: [0.36, [[[0.17, 0.88], [0.17, 0.12], [0.28, 0], [0.36, 0.08]], [[0.02, 0.6], [0.34, 0.6]]]],
  e: [0.46, [[[0.12, 0.3], [0.38, 0.4], [0.36, 0.52], [0.24, 0.62], [0.1, 0.48], [0.1, 0.12], [0.22, 0], [0.4, 0.12]]]],
  r: [0.4, [[[0.02, 0.56], [0.12, 0.62], [0.12, 0]], [[0.12, 0.48], [0.26, 0.62], [0.38, 0.52]]]],
  h: [0.5, [[[0.1, 1], [0.1, 0]], [[0.1, 0.48], [0.26, 0.62], [0.38, 0.48], [0.38, 0.06], [0.26, -0.14]]]],
  o: [0.48, [o0]],
  n: [0.54, [[[0.02, 0.56], [0.12, 0.62], [0.12, 0]], [[0.12, 0.48], [0.28, 0.62], [0.4, 0.48], [0.4, 0.1], [0.5, 0]]]],
  B: [0.5, [[[0.1, 0], [0.1, 1], [0.32, 1], [0.4, 0.9], [0.4, 0.62], [0.32, 0.53], [0.1, 0.53]], [[0.32, 0.53], [0.42, 0.43], [0.42, 0.1], [0.32, 0], [0.1, 0]]]],
  O: [0.5, [[[0.1, 0.12], [0.1, 0.88], [0.18, 1], [0.32, 1], [0.4, 0.88], [0.4, 0.12], [0.32, 0], [0.18, 0], [0.1, 0.12]]]],
  S: [0.48, [[[0.4, 0.78], [0.4, 0.9], [0.32, 1], [0.18, 1], [0.1, 0.9], [0.1, 0.66], [0.4, 0.38], [0.4, 0.1], [0.32, 0], [0.18, 0], [0.1, 0.1], [0.1, 0.24]]]],
  L: [0.42, [[[0.1, 1], [0.1, 0], [0.38, 0]]]],
  E: [0.44, [[[0.4, 1], [0.1, 1], [0.1, 0], [0.4, 0]], [[0.1, 0.52], [0.34, 0.52]]]],
  D: [0.5, [[[0.1, 0], [0.1, 1], [0.28, 1], [0.4, 0.86], [0.4, 0.14], [0.28, 0], [0.1, 0]]]],
}
/** A word `width` long and `h` high, its foot at (u0, z0) on the face at v, read from the side the face looks to (`away`: v grows towards the reader). */
function word(p: Part, S: Set, text: string, u0: number, width: number, z0: number, h: number, v: number, weight: number, mirror = 1) {
  const all = [...text].reduce((s, c) => s + GLYPH[c][0], 0), k = width / all
  let x = 0
  for (const c of text) { const x0 = x; strokes(p, GLYPH[c][1], { width: weight, depth: 1, flat: true, place: (a, b, d) => { const e = (x0 + a) * k; return S(mirror > 0 ? u0 + e : u0 - e, v + (mirror > 0 ? -1 : 1) * (0.03 + d * 0.02), z0 + b * h) } }); x += GLYPH[c][0] }
}
type Kit = { roof: Part; timber: Part; pale: Part; red: Part; dark: Part; lamp: Part }
function lantern(P: Kit, S: Set, u: number, v: number, top: number) { box(P.lamp, S, u - 0.13, u + 0.13, v - 0.13, v + 0.13, top - 0.42, top - 0.08, ''); box(P.timber, S, u - 0.19, u + 0.19, v - 0.19, v + 0.19, top - 0.08, top, ''); box(P.timber, S, u - 0.15, u + 0.15, v - 0.15, v + 0.15, top - 0.48, top - 0.42, '') }
/** The chalet the bobsleds load at: two open wings under green shingles, a gabled loft between them with a belfry and spire. */
function station(P: Kit, fine: boolean) {
  const W = frame([-9.5, 40.4], [0.922, 0.388]), E = frame([7.3, 45.35], [0.934, -0.357]), C = frame([4.8, 42.4], [0, 1]), eave = z(45.62), top = z(46.42), g = z(42.5), r = fine ? 0.12 : 0.18
  for (const [S, L] of [[W, 12.3], [E, 12.8]] as [Set, number][]) {
    for (const s of [1, -1]) { pitch(P.roof, S, -0.35, L, s * 2.45, eave - 0.1, 0, top + 0.05, fine ? 0.18 : 0.25); if (fine) box(P.timber, S, 0, L, s * 2.05 - 0.09, s * 2.05 + 0.09, eave - 0.32, eave - 0.05, 'u') }
    const n = fine ? 4 : 2
    for (let i = 0; i <= n; i++) for (const s of [1, -1]) post(P.timber, S, 0.15 + ((L - 0.9) * i) / n, s * 2.05, 0, eave - 0.05, r)
    poly(P.timber, [S(-0.02, -2.1, eave - 0.05), S(-0.02, 2.1, eave - 0.05), S(-0.02, 0, top - 0.1)], dir(S, -1, 0, 0)); poly(P.timber, [S(L - 0.33, -2.1, eave - 0.05), S(L - 0.33, 2.1, eave - 0.05), S(L - 0.33, 0, top - 0.1)], dir(S, 1, 0, 0))
  }
  // The loft: u runs north. Its south end is open over a painted balustrade; the north end is the entrance's gable.
  const e = z(46.75), rz = z(48.4), k = (rz - e) / 3
  for (const s of [1, -1]) { pitch(P.roof, C, -0.5, 7.1, s * 3.5, e - k * 0.5, 0, rz + 0.08, fine ? 0.18 : 0.25); box(P.pale, C, 0.35, 6.3, s * 2.75 - 0.08, s * 2.75 + 0.08, z(45.6), e + 0.1, 'u') }
  box(P.timber, C, 0, 6.5, -2.85, 2.85, z(45.45), z(45.62), fine ? '' : '')
  poly(P.dark, [C(0.5, -2.7, z(45.6)), C(0.5, 2.7, z(45.6)), C(0.5, 2.7, e), C(0.5, 0, rz - 0.15), C(0.5, -2.7, e)], [0, -1, 0])
  box(P.pale, C, 0, 0.12, -2.85, 2.85, z(45.62), z(46.55), 'd')
  if (fine) { box(P.timber, C, -0.05, 0.17, -2.9, 2.9, z(46.55), z(46.66), ''); for (let i = -4; i <= 4; i++) box(i % 2 ? P.red : P.timber, C, -0.03, 0, i * 0.6 - 0.07, i * 0.6 + 0.07, z(45.8), z(46.38), '1') }
  for (const s of [1, -1]) for (const u of [0.1, 6.4]) post(P.timber, C, u, s * 2.7, 0, e + 0.15, fine ? 0.17 : 0.22)
  // The entrance (photo of April 2026): a red gable, MATTERHORN over BOBSLEDS, two lanterns.
  const f = 6.5
  poly(P.red, [C(f, -2.75, z(46.25)), C(f, 2.75, z(46.25)), C(f, 2.75, e), C(f, 0, rz - 0.12), C(f, -2.75, e)], [0, 1, 0])
  box(P.timber, C, f - 0.15, f + 0.12, -3, 3, z(45.75), z(46.27), '')
  if (fine) {
    word(P.timber, frame([4.8, 42.4 + f + 0.02], [-1, 0]), 'Matterhorn', -1.25, 2.5, z(46.42), 0.5, 0, 0.1)
    word(P.pale, frame([4.8, 42.4 + f + 0.14], [-1, 0]), 'BOBSLEDS', -0.85, 1.7, z(45.85), 0.34, 0, 0.09)
    box(P.timber, C, f, f + 0.1, -0.5, 0.5, z(47.2), z(47.8), '0'); box(P.dark, C, f + 0.1, f + 0.12, -0.38, 0.38, z(47.28), z(47.72), '0ud')
    for (const s of [1, -1]) lantern(P, C, f + 0.5, s * 2.3, z(46.6))
    for (const [S, L] of [[W, 12.3], [E, 12.8]] as [Set, number][]) for (const u of [1.8, 5.6, 9.4]) if (u < L) lantern(P, S, u, -2.3, z(45.4))
  }
  // The belfry over the loft's north half, its spire and flag.
  const B = frame([4.8, 46.8], [0, 1]), b0 = z(48.1)
  box(P.pale, B, -0.55, 0.55, -0.55, 0.55, b0, z(49), 'd')
  for (const u of [-0.45, 0.45]) for (const v of [-0.45, 0.45]) post(P.timber, B, u, v, z(49), z(49.75), fine ? 0.08 : 0.12)
  const cone = (r0: number, h0: number, r1: number, h1: number, p: Part) => { const q = (s: number, h: number) => [B(-s, -s, h), B(s, -s, h), B(s, s, h), B(-s, s, h)], [a, c] = [q(r0, h0), q(r1, h1)]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = mul(add(a[i], a[j]), 0.5); poly(p, r1 < 0.05 ? [a[i], a[j], B(0, 0, h1)] : [a[i], a[j], c[j], c[i]], [m[0] - 4.8, m[1] - 46.8, r0 - r1]) } }
  poly(P.timber, [B(-0.85, -0.85, z(49.72)), B(0.85, -0.85, z(49.72)), B(0.85, 0.85, z(49.72)), B(-0.85, 0.85, z(49.72))], [0, 0, -1])
  cone(0.85, z(49.72), 0.34, z(50.25), P.roof); cone(0.34, z(50.25), 0, z(53.9), P.timber)
  if (fine) { tube(P.timber, [B(0, 0, z(53.7)), B(0, 0, z(54.6))], [0.03, 0.03], 3); poly(P.red, [B(0, 0, z(54.55)), B(0, -0.75, z(54.5)), B(0, -0.75, z(54.15)), B(0, 0, z(54.2))], [1, 0, 0], true) }
  // The name board along the west wing's ridge, facing north.
  const u0 = 2.6, u1 = 8.2, N = 0.35, zb = z(46.15)
  box(P.pale, W, u0, u1, N - 0.08, N, zb, zb + 1.02, fine ? '' : 'd2')
  if (!fine) box(P.pale, W, u0, u1, N - 0.09, N - 0.08, zb, zb + 1.02, 'ud013')
  for (const u of [u0 - 0.1, u1 + 0.1]) box(P.timber, W, u - 0.1, u + 0.1, N - 0.16, N + 0.08, zb - 0.1, zb + 1.25, 'd')
  if (fine) box(P.timber, W, u0, u1, N - 0.1, N + 0.04, zb - 0.06, zb + 0.06, '')
  word(fine ? P.red : P.timber, W, 'Matterhorn', u1 - 0.3, 3.3, zb + 0.24, 0.66, N, fine ? 0.13 : 0.17, -1)
  word(P.red, W, 'BOBSLEDS', u1 - 3.75, 1.65, zb + 0.24, 0.5, N, fine ? 0.13 : 0.16, -1)
}

// -------------------------------------------------------------- trains ----
/** One bobsled of the 2012 trains, x forward, z over the rails' tops: a hull 3.1 m long and 0.95 m wide with three seats in a row, head rests on hoops, and a rounded nose. */
function sled(body: MaterialSpec, M: { pale: MaterialSpec; dark: MaterialSpec; grey: MaterialSpec }): CarParts {
  const hull = new Part(), belly = new Part(), dark = new Part(), grey = new Part()
  /** Half width, foot, waist and rim of the hull at each station from tail to nose. */
  const R: [number, number, number, number, number][] = [[-1.55, 0.4, 0.2, 0.42, 0.72], [-1.45, 0.47, 0.12, 0.4, 0.78], [0.75, 0.48, 0.12, 0.4, 0.72], [1.3, 0.42, 0.16, 0.42, 0.66], [1.62, 0.26, 0.3, 0.45, 0.58]]
  const ring = ([x, w, a, b, c]: (typeof R)[number], s: number): V3[] => [[x, s * w * 0.72, a], [x, s * w, b], [x, s * w * 0.94, c]]
  for (const s of [1, -1]) for (let i = 0; i + 1 < R.length; i++) { const a = ring(R[i], s), b = ring(R[i + 1], s); poly(belly, [a[0], b[0], b[1], a[1]], [0.1 * i, s, -0.3]); poly(hull, [a[1], b[1], b[2], a[2]], [0.1 * i, s, 0.1]) }
  const cap = (q: (typeof R)[number], n: number) => { const a = ring(q, 1), b = ring(q, -1); poly(hull, [a[1], a[2], b[2], b[1]], [n, 0, 0]); poly(belly, [a[0], a[1], b[1], b[0]], [n, 0, 0]) }
  cap(R[0], -1); cap(R[4], 1)
  // Decks fore and aft, the well with its seats between.
  const rim = (q: (typeof R)[number], s: number): V3 => ring(q, s)[2], e: (typeof R)[number] = [1.0, 0.45, 0.14, 0.41, 0.69]
  poly(hull, [rim(e, 1), rim(R[3], 1), rim(R[3], -1), rim(e, -1)], [0, 0, 1]); poly(hull, [rim(R[3], 1), rim(R[4], 1), rim(R[4], -1), rim(R[3], -1)], [0.2, 0, 1])
  poly(dark, [[-1.45, 0.43, 0.5], [1.0, 0.43, 0.5], [1.0, -0.43, 0.5], [-1.45, -0.43, 0.5]], [0, 0, 1]); poly(dark, [[1.0, 0.43, 0.5], [1.0, 0.43, 0.69], [1.0, -0.43, 0.69], [1.0, -0.43, 0.5]], [-1, 0, 0])
  const S: Set = (u, v, w) => [u, v, w]
  for (const u of [-1.35, -0.55, 0.25]) { box(dark, S, u, u + 0.14, -0.3, 0.3, 0.5, 1.02, 'd'); box(grey, S, u - 0.06, u + 0.12, -0.17, 0.17, 1.02, 1.2, ''); for (const s of [1, -1]) box(grey, S, u - 0.02, u + 0.06, s * 0.4 - 0.035, s * 0.4 + 0.035, 0.68, 1.05, 'd'); box(grey, S, u - 0.02, u + 0.06, -0.43, 0.43, 1.0, 1.08, 'd') }
  box(grey, S, 0.98, 1.05, -0.36, 0.36, 0.92, 0.99, ''); for (const s of [1, -1]) box(grey, S, 0.98, 1.05, s * 0.36 - 0.035, s * 0.36 + 0.035, 0.66, 0.99, 'ud')
  // Wheels and the draw-bar.
  for (const u of [-1, 1]) for (const s of [1, -1]) tube(dark, [[u, s * 0.33, 0.14], [u, s * 0.43, 0.14]], [0.14, 0.14], 7, true)
  box(dark, S, -1.9, -1.5, -0.06, 0.06, 0.18, 0.28, '')
  return [{ part: hull, material: body }, { part: belly, material: M.pale }, { part: dark, material: M.dark }, { part: grey, material: M.grey }]
}
const lerp4 = (a: number[], b: number[], k: number) => a.map((v, i) => v * (1 - k) + b[i] * k)
/** Puts two trains' clips of one length onto one timeline: each keeps its own way, sampled at the keys of both. */
function together(name: string, A: GlbOptions[]): GlbOptions {
  const times = [...new Set(A.flatMap((q) => q.animation!.times.map((t) => +t.toFixed(4))))].sort((a, b) => a - b), end = Math.min(...A.map((q) => q.animation!.times.at(-1)!)), nodes = A.flatMap((q) => q.nodes!)
  const T = times.filter((t) => t < end - 1e-3)
  T.push(end)
  let shift = 0
  const channels = A.flatMap((q) => {
    const base = shift, own = q.animation!.times
    shift += q.nodes!.length
    return q.animation!.channels.map((c) => {
      let i = 0
      const values = T.map((t) => { while (i < own.length - 2 && own[i + 1] <= t) i++; const v = lerp4(c.values[i] as number[], c.values[i + 1] as number[], Math.max(0, Math.min(1, (t - own[i]) / (own[i + 1] - own[i])))); if (c.path !== 'rotation') return v as V3; const l = Math.hypot(...v); return v.map((e) => e / l) as Quat })
      return { ...c, node: (c.node as number) + base, values } as typeof c
    })
  })
  return { nodes, animation: { name, times: T, channels } }
}

// --------------------------------------------------------------- write ----
/** Floodlit after dark, the snow brightest (photos of 2022 and 2024). */
const floodlight = (p: V3, n: V3) => Math.min(1, Math.max(0, (p[2] - 5) / 14)) * (0.3 + 0.35 * Math.max(0, 1 - Math.abs(n[2])))
const COLOUR = {
  rock: { ...finish('matterhorn-rock', 0x827a74), floodlight }, foot: { ...finish('matterhorn-foot', 0x8f8073), floodlight }, snow: { ...finish('matterhorn-snow', 0xf0f2f3), floodlight },
  dark: finish('matterhorn-cave', 0x4a4442), rust: finish('matterhorn-stained-rock', 0x7b6455), water: finish('matterhorn-falls', 0xdce8ec), pale: finish('matterhorn-cream', 0xe2dccb), timber: finish('matterhorn-timber', 0x5d5149),
  roof: finish('matterhorn-shingle', 0x4f8f74), red: finish('matterhorn-red', 0xb2343a), teal: finish('matterhorn-teal', 0x23948f), lamp: finish('neon-lantern', 0xf3cf86),
}
function build(fine: boolean) {
  const p = Object.fromEntries(Object.keys(COLOUR).map((k) => [k, new Part()])) as Record<keyof typeof COLOUR, Part>, log: string[] = []
  const step = (name: string, f: () => void) => { const n = Object.values(p).reduce((s, q) => s + q.triangles, 0); f(); log.push(`${name} ${Object.values(p).reduce((s, q) => s + q.triangles, 0) - n}`) }
  // The low model has six colours: stains and timber are dark, the water and the signs cream.
  const P = fine ? p : { ...p, rust: p.foot, water: p.snow, timber: p.dark, red: p.dark, lamp: p.pale }
  step('mountain', () => mountain(P, fine))
  step('track', () => { for (const t of TRACKS) drawTrack(t, P.pale, P.timber, fine); sidings(TRACKS[0], P.pale, P.timber, fine) })
  step('station', () => station(P, fine))
  console.log(log.join(', '))
  return (Object.keys(COLOUR) as (keyof typeof COLOUR)[]).filter((k) => p[k].triangles || (fine && k === 'teal')).map((k) => ({ part: p[k], material: (!fine && k === 'foot' ? { ...COLOUR[k], floodlight: undefined } : COLOUR[k]) as MaterialSpec })).filter((q) => q.part.triangles)
}

if (import.meta.main) {
  const name = 'Matterhorn Bobsleds', extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 43.4 }
  if (process.env.REPORT) for (const { F, place } of TRACKS) { const at = (s: number) => F.reduce((b, f, i) => (Math.abs(f.s - s) < Math.abs(F[b].s - s) ? i : b), 0); report(F, at(place.crest), at(place.brake), LOSSES) }
  for (const level of ['low', 'detail']) {
    if (process.argv[2] && process.argv[2] !== level) continue
    const fine = level === 'detail', parts = build(fine), triangles = parts.reduce((s, q) => s + q.part.triangles, 0)
    let run: GlbOptions = {}, moving = 0
    if (fine) {
      const M = { pale: COLOUR.pale, dark: COLOUR.dark, grey: COLOUR.rock }, ride = (t: Circuit, body: MaterialSpec, label: string, dwell: number) => { const car = sled(body, { ...M, grey: { ...M.grey, floodlight: undefined } }); return train(t.F, [car, car], { ...t.place, creep: 1.8, chain: 1.9, losses: LOSSES, dwell }, { pitch: 3.55, base: 2, off: 0.05, twist: 1.5, name: label }) }
      // Both rides last equally long, the shorter one waiting longer in the station, so that one clip holds both.
      const two = (d: number) => [ride(TRACKS[0], COLOUR.red, 'Tomorrowland bobsled', 14 + Math.max(0, d)), ride(TRACKS[1], COLOUR.teal, 'Fantasyland bobsled', 14 + Math.max(0, -d))], first = two(0), late = first[1].animation!.times.at(-1)! - first[0].animation!.times.at(-1)!
      const both = two(late)
      for (const q of both) console.log(q.report)
      run = together('bobsleds run', both)
      moving = run.nodes!.reduce((s, q) => s + q.parts.reduce((k, w) => k + w.part.triangles, 0), 0)
    }
    const glb = writeGlb(name, parts, extras, run)
    console.log(parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', '))
    if (triangles + moving > (fine ? 40000 : 6500) || glb.length > (fine ? 1.5e6 : 250000)) console.error(`OVER BUDGET: ${triangles + moving} triangles, ${glb.length} bytes`)
    const out = new URL(`../models/dlr-matterhorn${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles + moving} triangles, ${glb.length} bytes`)
  }
}
