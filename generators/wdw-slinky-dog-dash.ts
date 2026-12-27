/**
 * Slinky Dog Dash, Toy Story Land, Disney's Hollywood Studios, Florida: procedural, CC0-1.0.
 * bun generators/wdw-slinky-dog-dash.ts [low|detail]
 * Writes models/wdw-slinky-dog-dash.glb and .detail.glb.
 *
 * A Mack launch coaster (opened 30 June 2018, designed by Walt Disney Imagineering): Slinky Dog runs round Andy's backyard on a toy coaster
 * kit, past Jessie and Rex hanging fairy lights on towers of blocks, through four GO! rings, and home to Wheezy singing.
 * Frame: x east, y north, z up, metres about the catalog's anchor, 111,319.49 m to a degree of latitude; bearing 0. Heights in the data
 * are NAVD88; DATUM is y = 0.
 *
 * MEASURED in USGS 3DEP lidar (public domain), FL_Peninsular_FDEM_Orange_2018, flown 7 February 2019, 28 returns per m2:
 * - the open track's plan and height, to about 0.2 m, with the four trains that stood on it taken out; 850 m round. Its banking too, steadied
 *   by what speed and curve ask for;
 * - where the supports stand (every 6 m) and to which side the tall ones are braced;
 * - the towers of blocks, Jessie, Rex, the gates over the track, the rings' places, the sign's two trusses, the walls of blocks beside the
 *   second launch, every roof of the station, the queue's terrace at 34.5 m.
 * The highest rails are 46.4 m, 14 m over the ground beside them (published 50 ft, 15.2 m).
 * The old model followed OSM and an aerial, with estimated heights: its helix, east loop and hills were up to 5 m wrong.
 * AERIAL: USGS NAIP (public domain): colours of roofs and walkways, the queue's sunshade of 2019 (its height is from a photo).
 * OSM: the buildings, the track inside the station, the retaining wall.
 * PUBLISHED: 50 ft, 40 mph (64 km/h; the model's train reaches 64), two launches, five cars, 18 riders (Wikipedia, Coasterpedia); Mack Rides
 * (RCDB 13377). No source gives a length.
 *
 * GROUND. The map's terrain here is older than the land: flat at 30 to 31 m, where the real ground runs from 29.5 m under the second launch to
 * 34.9 m at the station. The model keeps its true heights; posts, walls and blocks run down to the map's ground. So the terrace and the path
 * over the launch stand 3.5 m over the map, on walls that are partly real, and the path ends in the air.
 *
 * ESTIMATED: the track inside the station; how far the braces lean; the blocks' order lower down and on the sides no photo shows; the two gates of
 * blocks over the track (heights and spans measured, colours and shapes guessed); the back and sides of the building (plain tan); the plinths.
 *
 * PHOTOS: Wikimedia Commons (C), Flickr (F)
 *   C "Slinky Dog Dash (43084239172)", "(29262616398)", "(29262621908)", "(28264943197)", "(42415734074)", "(42415750424)", "(43084268832)", "(43134483081)",
 *     "(28264907177)", elisfkc, July 2018, CC BY-SA 2.0: train, rings, truss, towers, launches, entrance
 *   C "Slinky Dog Dash.jpg", Freddo, 2018, CC BY-SA 4.0: the rings and the hill above them; C "Slinky Dog Dash 1.jpg", ~Ealasaid~, 2021, CC BY 2.0: Wheezy
 *     and the kit's box; C "Slinky Dog Dash May 2023 (2)", "(Orlando) May 2023", Benoit Prieur, CC0: his face, the supports, Jessie and Rex
 *   F 54410978959, 54409926077, 54408792446, 54407923257, Ken Lund, 24 March 2025, CC BY-SA 2.0: the towers, the supports, the sign, the lights by night
 *   F 54164351104, 54164318368, 54164045681, 52671286510, Jeremy Thompson, 2024 and 2023, CC BY 2.0: the train in the station, the west loop, the sunshade, night
 *   F 46303605301, Jaimie Michaels, 2018, CC BY 2.0: the train on the turn; F 52216861212, Eden, Janine and Jim, 2022, CC BY 2.0: Rex
 *   C "Slinky Dog Dash logo.svg", public domain: the letterforms
 *
 * STATE: as photographed on 24 March 2025. The ride runs (Wikipedia, December 2026; no repaint or rebuilding reported).
 * SIGN (beyond STYLE.md "Famous signs", as the coaster rework asks): the crayoned "Slinky Dog" and DASH in the logo's own shapes, on notepaper and board
 * over the entrance; GO! on the rings; "Dash & Dodge Mega Coaster Kit" on the station. The small print and Jenga's stamps are left out.
 * COLOURS: twelve finishes for more real ones. The crimson track shares its red with the red blocks, the supports their yellow with the yellow
 * ones, the sky blue of plinths and rails the blue of the blocks, his cream paws the wood of the blocks, the spring's grey the roofs' and the paper's.
 * NIGHT: rings, fairy lights and flames glow; floodlit blocks and track lights show as a wash. The lamps on the track change colour and are left out.
 * NOTHING HERE is bare metal or glass: every surface is painted.
 * LEFT OUT: bamboo and planting, fences, umbrellas, the other Tinkertoy lamp posts of the land, Woody at its entrance, the storage tracks,
 * the wooden fence behind, Alien Swirling Saucers and Toy Story Mania.
 *
 * The close-up model moves (STYLE.md, "Animation"): one empty train. It leaves the station, takes the first launch rolling, stops before the first
 * ring, rolls back a little as riders describe, and is launched through the rings. Speeds come from the energy check; the pace of station,
 * stops and brakes is estimated. Frame 0 stands in the station, under the roof.
 */
import { clip, cutout, measured, report } from './carowinds-fury-325'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts, type Journey } from './coaster-train'
import { add, clearOf, dot, mul, openWalls, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type GlbOptions, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

/** NAVD88 height of the model's y = 0. */
const DATUM = 29.78
const Z = (navd: number) => navd - DATUM
/** Where the map's own, older ground lies under the ride (NAVD88): it rises gently from west to east. Everything stands on it, sunk a little. */
const mapGround = (x: number) => 30.2 + 0.0125 * (x + 50)
const base = (x: number) => Math.max(0, Z(mapGround(x) - 0.35))

/** The rails' tops every 2 m, from the final brakes through the station: x, y, NAVD88 height, bank (degrees, positive leans left). */
const ROWS = [
  -40.98,15,34.89,0, -40.61,16.96,34.77,0, -40.25,18.93,34.69,0, -39.86,20.89,34.65,0, -39.37,22.83,34.62,0, -38.76,24.74,34.59,0,
  -38.03,26.6,34.57,0, -37.18,28.41,34.54,0, -36.25,30.18,34.51,0, -35.26,31.92,34.48,0, -34.24,33.64,34.46,0, -33.22,35.36,34.43,0,
  -32.2,37.08,34.4,0, -31.17,38.8,34.37,0, -30.15,40.51,34.34,0, -29.12,42.23,34.32,0, -28.1,43.95,34.29,0, -27.08,45.67,34.26,0,
  -26.05,47.39,34.23,0, -25.03,49.11,34.2,0, -24.01,50.83,34.18,0, -22.99,52.55,34.15,0, -21.96,54.26,34.12,0.1, -20.93,55.98,34.09,0.4,
  -19.9,57.69,34.06,0.9, -18.85,59.39,34.01,1.8, -17.72,61.04,33.97,2.9, -16.45,62.59,34.05,4.2, -15.06,64.03,34.21,5.2, -13.59,65.39,34.32,5.8,
  -12.09,66.71,34.26,6, -10.5,67.92,33.96,5.8, -8.74,68.86,33.45,5.5, -6.82,69.4,32.82,4.9, -4.82,69.5,32.27,3.7, -2.84,69.22,31.97,1.8,
  -0.92,68.68,31.94,-0.7, 0.93,67.92,32.11,-3.2, 2.64,66.89,32.38,-5.1, 4.16,65.59,32.65,-6, 5.52,64.13,32.89,-5.8, 6.85,62.63,33.12,-4.7,
  8.2,61.15,33.36,-3.3, 9.55,59.68,33.61,-2, 10.9,58.21,33.85,-1.1, 12.24,56.72,34.08,-0.5, 13.57,55.23,34.31,-0.1, 14.9,53.73,34.51,0.1,
  16.24,52.24,34.68,0.3, 17.57,50.75,34.85,0.5, 18.92,49.27,35.07,0.6, 20.27,47.8,35.32,0.7, 21.63,46.33,35.58,0.7, 23.01,44.88,35.86,0.7,
  24.39,43.44,36.17,0.7, 25.78,41.99,36.47,1, 27.16,40.55,36.73,1.5, 28.54,39.1,36.98,2.2, 29.93,37.66,37.23,2.9, 31.33,36.23,37.45,3,
  32.78,34.85,37.57,2.2, 34.29,33.54,37.67,0.3, 35.82,32.26,37.87,-2.4, 37.34,30.95,38.15,-5.3, 38.79,29.57,38.42,-7.9, 40.16,28.12,38.72,-9.9,
  41.45,26.59,39.03,-11.1, 42.62,24.97,39.38,-11.6, 43.62,23.24,39.76,-11.3, 44.46,21.42,40.13,-10.3, 45.13,19.54,40.5,-8.5, 45.64,17.6,40.9,-6.2,
  45.98,15.63,41.34,-3.4, 46.23,13.65,41.79,-0.2, 46.47,11.66,42.31,2.8, 46.79,9.69,42.92,5.5, 47.29,7.75,43.59,7.4, 48.06,5.91,44.26,8.4,
  49.16,4.24,44.95,8.6, 50.57,2.83,45.67,8.4, 52.26,1.77,46.21,8.1, 54.15,1.13,46.38,8, 56.14,0.95,46.24,8.1, 58.11,1.24,45.76,8.5,
  59.95,2.01,44.96,9.2, 61.54,3.21,43.91,10.3, 62.78,4.78,42.53,11.9, 63.66,6.57,40.91,13.4, 64.2,8.5,39.16,14.4, 64.47,10.48,37.44,14.2,
  64.53,12.47,35.91,12.5, 64.48,14.47,34.62,9.8, 64.38,16.47,33.59,6.7, 64.3,18.47,32.83,3.8, 64.21,20.47,32.32,1.8, 64.12,22.47,32.03,0.6,
  64.04,24.47,31.95,0.1, 63.98,26.47,32.03,-0.1, 63.92,28.47,32.26,-0.1, 63.84,30.46,32.59,-0.1, 63.77,32.46,33,0, 63.72,34.46,33.47,0,
  63.66,36.46,33.95,-0.1, 63.57,38.46,34.38,-0.1, 63.51,40.46,34.73,-0.1, 63.47,42.46,34.99,0.1, 63.43,44.46,35.14,0.6, 63.37,46.46,35.15,1.6,
  63.33,48.46,35.03,3, 63.29,50.46,34.78,5, 63.25,52.46,34.45,7.4, 63.19,54.46,34.05,10.2, 63.09,56.46,33.64,13.3, 62.93,58.45,33.26,16.5,
  62.67,60.43,32.95,19.6, 62.29,62.4,32.72,22.6, 61.77,64.33,32.57,25.4, 61.07,66.2,32.51,27.8, 60.15,67.98,32.51,29.8, 59.04,69.63,32.56,31.4,
  57.71,71.13,32.66,32.5, 56.18,72.42,32.8,33.1, 54.46,73.43,32.95,33.2, 52.59,74.14,33.08,33, 50.64,74.55,33.21,32.7, 48.64,74.69,33.39,32.4,
  46.65,74.56,33.59,32.4, 44.7,74.14,33.81,32.4, 42.83,73.42,34.04,32.5, 41.12,72.39,34.21,32.3, 39.64,71.05,34.3,32, 38.42,69.47,34.38,31.4,
  37.5,67.7,34.49,30.8, 36.82,65.81,34.61,30.5, 36.42,63.86,34.76,30.2, 36.34,61.86,34.94,30.1, 36.63,59.89,35.11,29.9, 37.26,57.99,35.25,29.6,
  38.19,56.22,35.4,29.3, 39.39,54.63,35.58,29.1, 40.84,53.24,35.77,29, 42.5,52.13,35.93,28.9, 44.34,51.36,36.1,28.8, 46.29,50.95,36.27,28.5,
  48.29,50.93,36.41,28.1, 50.25,51.32,36.52,27.6, 52.09,52.09,36.68,27.2, 53.76,53.18,36.88,27.1, 55.23,54.53,37.06,27.3, 56.42,56.14,37.18,27.8,
  57.24,57.96,37.28,28.2, 57.6,59.92,37.38,28.1, 57.55,61.91,37.5,27.6, 57.17,63.87,37.63,26.7, 56.47,65.75,37.81,25.6, 55.42,67.45,37.98,24.1,
  54.04,68.89,38.11,22, 52.4,70.03,38.18,19, 50.61,70.92,38.18,15.3, 48.75,71.66,38.13,11.3, 46.86,72.31,38.01,7.5, 44.97,72.96,37.74,4.3,
  43.09,73.64,37.3,2.1, 41.23,74.38,36.78,0.9, 39.37,75.13,36.33,0.3, 37.52,75.87,36.02,0.2, 35.65,76.59,35.82,0.3, 33.78,77.3,35.61,0.4,
  31.92,78.03,35.29,0.6, 30.06,78.77,34.81,0.7, 28.2,79.51,34.21,0.9, 26.35,80.26,33.54,1, 24.49,81.01,32.86,1.2, 22.63,81.75,32.29,1.8,
  20.77,82.48,31.91,3.1, 18.91,83.21,31.76,5.2, 17.05,83.94,31.84,8.1, 15.16,84.62,32.14,11.6, 13.25,85.21,32.6,15.4, 11.31,85.67,33.2,18.9,
  9.33,85.94,33.91,21.8, 7.33,85.93,34.7,23.6, 5.36,85.6,35.49,24.2, 3.48,84.91,36.28,23.7, 1.79,83.86,36.97,22.5, 0.39,82.44,37.34,21,
  -0.59,80.7,37.48,20.1, -1.14,78.78,37.62,20.2, -1.28,76.79,37.55,21.1, -0.93,74.83,37.01,22.5, -0.06,73.03,36.08,23.6, 1.16,71.45,35.06,23.9,
  2.58,70.05,34.14,23.1, 4.17,68.84,33.39,21.1, 5.9,67.84,32.93,18.1, 7.72,67.01,32.78,14.6, 9.6,66.32,32.88,10.9, 11.51,65.72,33.13,7.3,
  13.45,65.23,33.45,4, 15.4,64.8,33.74,0.8, 17.36,64.4,33.92,-2.4, 19.32,63.98,33.93,-5.5, 21.27,63.55,33.79,-8.8, 23.22,63.09,33.53,-12.1,
  25.15,62.58,33.22,-15.5, 27.06,61.97,32.92,-18.9, 28.91,61.23,32.68,-22.2, 30.68,60.3,32.49,-25.2, 32.32,59.16,32.36,-27.9, 33.8,57.81,32.28,-30.2,
  35.04,56.25,32.26,-31.8, 35.97,54.48,32.26,-32.6, 36.48,52.55,32.26,-32.4, 36.57,50.55,32.23,-30.9, 36.25,48.58,32.19,-28.4, 35.61,46.69,32.17,-24.8,
  34.74,44.89,32.19,-20.6, 33.73,43.17,32.22,-16.2, 32.62,41.5,32.24,-11.7, 31.44,39.89,32.21,-7.7, 30.2,38.32,32.16,-4.4, 28.93,36.77,32.17,-2.1,
  27.69,35.2,32.24,-0.8, 26.48,33.61,32.28,-0.3, 25.3,31.99,32.25,-0.1, 24.14,30.36,32.18,0, 22.98,28.73,32.12,0, 21.82,27.1,32.06,0,
  20.66,25.47,32,0, 19.5,23.84,31.93,0, 18.34,22.21,31.86,0, 17.18,20.58,31.78,0, 16.03,18.95,31.67,0, 14.87,17.32,31.54,0,
  13.73,15.68,31.41,0, 12.59,14.03,31.3,0, 11.46,12.38,31.24,0, 10.35,10.72,31.25,0, 9.25,9.05,31.29,0, 8.14,7.38,31.33,0,
  7.04,5.71,31.36,0, 5.94,4.04,31.41,0, 4.85,2.37,31.5,0, 3.75,0.69,31.61,0, 2.65,-0.98,31.71,0, 1.55,-2.65,31.81,0,
  0.45,-4.32,31.93,0, -0.65,-5.99,32.09,0, -1.75,-7.66,32.27,0, -2.85,-9.33,32.46,0, -3.95,-11,32.63,0, -5.05,-12.68,32.76,0,
  -6.15,-14.35,32.84,0, -7.25,-16.02,32.87,0, -8.35,-17.69,32.85,0, -9.45,-19.36,32.8,0, -10.55,-21.03,32.79,0, -11.65,-22.7,32.85,0,
  -12.76,-24.36,32.96,0, -13.87,-26.02,33.07,0, -14.99,-27.68,33.17,0, -16.11,-29.34,33.3,0, -17.23,-31,33.44,0, -18.35,-32.66,33.56,0,
  -19.46,-34.32,33.65,0, -20.59,-35.98,33.77,0, -21.72,-37.62,33.92,0, -22.88,-39.25,34.13,0, -24.08,-40.85,34.46,0.3, -25.3,-42.44,35.05,0.7,
  -26.5,-44.04,36,1.2, -27.66,-45.67,37.27,1.6, -28.79,-47.32,38.8,1.7, -29.93,-48.96,40.41,1.4, -31.08,-50.6,42.03,0.8, -32.23,-52.24,43.53,0.2,
  -33.37,-53.88,44.73,0, -34.51,-55.52,45.53,0, -35.64,-57.17,45.89,0.4, -36.77,-58.82,45.79,1.2, -37.91,-60.47,45.25,2.6, -39.05,-62.11,44.31,4.7,
  -40.2,-63.75,43.12,7.7, -41.33,-65.4,41.87,11.4, -42.4,-67.09,40.64,15.6, -43.35,-68.85,39.49,19.8, -44.09,-70.71,38.51,23.5, -44.57,-72.65,37.74,26.3,
  -44.73,-74.64,37.16,28.2, -44.59,-76.63,36.76,29.3, -44.15,-78.58,36.54,30, -43.43,-80.44,36.49,30.6, -42.44,-82.18,36.58,30.9, -41.2,-83.75,36.77,31.1,
  -39.72,-85.09,37.06,31.1, -38.04,-86.18,37.45,31, -36.23,-87.01,37.92,30.8, -34.31,-87.58,38.47,30.6, -32.33,-87.86,39.07,30.3, -30.34,-87.83,39.68,29.9,
  -28.37,-87.46,40.29,29.2, -26.49,-86.79,40.86,28.1, -24.73,-85.85,41.39,26.7, -23.14,-84.63,41.85,24.7, -21.76,-83.19,42.21,22.2, -20.63,-81.55,42.44,19,
  -19.77,-79.74,42.48,15.1, -19.18,-77.83,42.29,11.1, -18.75,-75.88,41.86,7.3, -18.33,-73.92,41.27,4.2, -17.89,-71.97,40.72,2, -17.42,-70.02,40.46,0.8,
  -16.93,-68.08,40.59,0.2, -16.45,-66.14,40.97,0, -15.97,-64.2,41.33,-0.1, -15.51,-62.25,41.49,-0.2, -15.05,-60.31,41.36,-0.2, -14.59,-58.36,40.95,-0.1,
  -14.12,-56.42,40.36,0, -13.65,-54.47,39.79,0.2, -13.16,-52.53,39.51,0.6, -12.68,-50.59,39.62,1.1, -12.2,-48.65,39.99,1.6, -11.71,-46.71,40.36,2.1,
  -11.23,-44.77,40.57,2.3, -10.77,-42.82,40.48,2.3, -10.32,-40.87,40.1,2.1, -9.86,-38.93,39.52,1.9, -9.39,-36.98,38.95,1.5, -8.92,-35.04,38.62,1,
  -8.45,-33.09,38.68,0.5, -7.98,-31.15,39.03,0, -7.51,-29.2,39.42,-0.4, -7.05,-27.26,39.64,-0.5, -6.59,-25.31,39.58,-0.5, -6.12,-23.36,39.24,-0.1,
  -5.65,-21.42,38.71,0.4, -5.17,-19.48,38.2,1.3, -4.68,-17.54,37.91,2.8, -4.22,-15.59,37.92,5.1, -3.78,-13.64,38.17,8.3, -3.37,-11.68,38.5,12.4,
  -3,-9.72,38.76,17, -2.78,-7.73,38.84,21.7, -2.79,-5.73,38.69,25.7, -3.07,-3.75,38.28,28.9, -3.64,-1.84,37.66,31.1, -4.51,-0.04,36.92,32.5,
  -5.65,1.6,36.14,33.5, -7.03,3.05,35.4,34.2, -8.61,4.26,34.75,34.8, -10.38,5.2,34.17,35.2, -12.27,5.84,33.68,35.5, -14.24,6.16,33.28,35.8,
  -16.24,6.18,32.96,35.9, -18.21,5.87,32.7,36, -20.11,5.23,32.47,36, -21.87,4.29,32.29,36, -23.46,3.08,32.16,35.9, -24.82,1.62,32.05,35.8,
  -25.91,-0.06,31.9,35.6, -26.72,-1.89,31.75,35, -27.28,-3.8,31.6,34.2, -27.6,-5.78,31.52,32.8, -27.72,-7.77,31.49,30.8, -27.65,-9.77,31.46,28,
  -27.43,-11.76,31.42,24, -27.06,-13.73,31.42,18.5, -26.56,-15.66,31.45,11.7, -25.97,-17.57,31.5,4, -25.39,-19.49,31.59,-3.9, -24.89,-21.42,31.7,-11.3,
  -24.49,-23.38,31.8,-17.8, -24.22,-25.36,31.91,-23.2, -24.11,-27.36,32.04,-27.5, -24.18,-29.36,32.16,-30.7, -24.48,-31.34,32.26,-33, -25.03,-33.26,32.37,-34.5,
  -25.85,-35.08,32.49,-35.3, -26.94,-36.76,32.62,-35.7, -28.28,-38.24,32.78,-35.9, -29.83,-39.49,32.97,-35.9, -31.58,-40.47,33.23,-35.7, -33.46,-41.13,33.51,-35.3,
  -35.44,-41.42,33.82,-34.5, -37.43,-41.34,34.14,-33.3, -39.38,-40.9,34.48,-31.8, -41.23,-40.13,34.86,-30.1, -42.92,-39.07,35.26,-28.6, -44.39,-37.72,35.66,-27.2,
  -45.61,-36.14,36.05,-26, -46.54,-34.37,36.43,-24.4, -47.15,-32.46,36.75,-21.9, -47.46,-30.49,36.98,-18, -47.53,-28.49,37.08,-13, -47.43,-26.49,37.04,-8,
  -47.23,-24.5,36.92,-4.1, -47,-22.52,36.85,-1.7, -46.79,-20.53,36.86,-0.6, -46.57,-18.54,36.86,-0.1, -46.34,-16.55,36.8,0, -46.08,-14.57,36.69,0,
  -45.8,-12.59,36.58,0, -45.5,-10.61,36.47,0, -45.19,-8.63,36.35,0, -44.88,-6.66,36.23,0, -44.57,-4.68,36.11,0, -44.24,-2.71,35.99,0,
  -43.91,-0.74,35.88,0, -43.56,1.23,35.76,0, -43.21,3.2,35.64,0, -42.84,5.17,35.52,0, -42.47,7.14,35.4,0, -42.11,9.1,35.27,0,
  -41.73,11.07,35.14,0, -41.36,13.03,35.02,0,
]
const F = measured(ROWS, [0, 0, DATUM]), N = F.length
/** The frame `m` metres along the plan (rows are 2 m apart, four frames to a row). */
const fr = (m: number) => F[((Math.round(m * 2) % N) + N) % N]
const stretch = (a: number, b: number) => F.slice(Math.round(a * 2), Math.round(b * 2) + 1)

// ------------------------------------------------------------- colours ----
type Key = 'red' | 'yellow' | 'orange' | 'blue' | 'green' | 'wood' | 'purple' | 'dog' | 'pale' | 'dark' | 'glow' | 'lime'
type Kit = Record<Key, Part> & { fine: boolean }
/** Floodlights stand among the blocks, and small lamps run along the track: both wash what is near them. */
const lit = (k: number, rest = 0.06) => (p: V3) => (p[0] > 40 && p[1] > 50 ? k : rest)
const COLOUR: Record<Key, MaterialSpec> = {
  red: { ...finish('slinky-red', 0xb4283f), floodlight: lit(0.6, 0.3) },
  yellow: { ...finish('slinky-yellow', 0xf0b22e), floodlight: lit(0.4) },
  orange: { ...finish('slinky-orange', 0xe4663a), floodlight: lit(0.7) },
  blue: { ...finish('slinky-blue', 0x2a78c2), floodlight: lit(0.6) },
  green: { ...finish('slinky-green', 0x217a53), floodlight: lit(0.6) },
  wood: { ...finish('slinky-wood', 0xe9cc97), floodlight: lit(0.7) },
  purple: finish('slinky-purple', 0x5f53ad),
  dog: finish('slinky-dog', 0xe2933a),
  pale: finish('slinky-pale', 0xd8dbdc),
  dark: finish('slinky-black', 0x36353b),
  glow: finish('neon-slinky-yellow', 0xf2c23a),
  lime: finish('neon-slinky-lime', 0x5db53a),
}
/** The low model may have six colours and a lantern: orange blocks turn red, dark green ones lime, the rings' black faces purple. */
const LOW: Partial<Record<Key, Key>> = { orange: 'red', dog: 'yellow', dark: 'purple', glow: 'yellow', green: 'lime' }
function kit(fine: boolean): Kit {
  const k = { fine } as Kit
  for (const c of Object.keys(COLOUR) as Key[]) if (fine || !LOW[c]) k[c] = new Part()
  if (!fine) for (const [a, b] of Object.entries(LOW) as [Key, Key][]) k[a] = k[b]
  return k
}

// --------------------------------------------------------------- forms ----
/** An upright frame: `u` runs along `deg` (counter-clockwise from east), `v` to its left, z is NAVD88. */
interface At { x: number; y: number; deg: number }
const dirs = (a: At): [V3, V3] => { const r = (a.deg * Math.PI) / 180; return [[Math.cos(r), Math.sin(r), 0], [-Math.sin(r), Math.cos(r), 0]] }
const put = (a: At, u: number, v: number, z: number): V3 => { const [U, V] = dirs(a); return [a.x + U[0] * u + V[0] * v, a.y + U[1] * u + V[1] * v, z < 1e-6 && z > -1e-6 ? 0 : z] }
const UP: V3 = [0, 0, 1]
type Span = [u0: number, u1: number, z0: number, z1: number]
/** A toy block standing in frame `a`, `d` deep. The underside is left out where it cannot be seen. */
function block(p: Part, a: At, [u0, u1, z0, z1]: Span, d: number, under = false) {
  const [U, V] = dirs(a), c = put(a, (u0 + u1) / 2, 0, Z((z0 + z1) / 2))
  slab(p, c, mul(U, (u1 - u0) / 2), mul(V, d / 2), [0, 0, (z1 - z0) / 2], under ? '' : 'd')
}
/** A gable block: a triangle along `u`. */
function gable(p: Part, a: At, [u0, u1, z0, z1]: Span, d: number) {
  const [U, V] = dirs(a), m = (u0 + u1) / 2, q = (u: number, v: number, z: number) => put(a, u, v, Z(z))
  for (const s of [1, -1]) poly(p, [q(u0, (s * d) / 2, z0), q(u1, (s * d) / 2, z0), q(m, (s * d) / 2, z1)], mul(V, s))
  poly(p, [q(u0, -d / 2, z0), q(u0, d / 2, z0), q(m, d / 2, z1), q(m, -d / 2, z1)], add(mul(U, -1), UP)); poly(p, [q(u1, -d / 2, z0), q(u1, d / 2, z0), q(m, d / 2, z1), q(m, -d / 2, z1)], add(U, UP))
}
/** A half disc standing on its flat side. */
function dome(p: Part, a: At, [u0, u1, z0]: number[], d: number, fine: boolean) {
  const [U, V] = dirs(a), m = (u0 + u1) / 2, r = (u1 - u0) / 2, n = fine ? 8 : 3, P = Array.from({ length: n + 1 }, (_, k): P2 => [m + r * Math.cos((k / n) * Math.PI), z0 + r * Math.sin((k / n) * Math.PI)])
  for (const s of [1, -1]) poly(p, P.map(([u, z]) => put(a, u, (s * d) / 2, Z(z))), mul(V, s))
  for (let k = 0; k < n; k++) { const [e, f] = [P[k], P[k + 1]]; poly(p, [put(a, e[0], -d / 2, Z(e[1])), put(a, e[0], d / 2, Z(e[1])), put(a, f[0], d / 2, Z(f[1])), put(a, f[0], -d / 2, Z(f[1]))], add(mul(U, (e[0] + f[0]) / 2 - m), [0, 0, (e[1] + f[1]) / 2 - z0])) }
}
/** A block with a half-round arch cut in its underside. */
function arch(p: Part, a: At, [u0, u1, z0, z1]: Span, d: number, fine: boolean) {
  const [U, V] = dirs(a), m = (u0 + u1) / 2, r = Math.min((u1 - u0) * 0.33, (z1 - z0) * 0.72), n = fine ? 6 : 3
  const A = Array.from({ length: n + 1 }, (_, k): P2 => [m - r * Math.cos((k / n) * Math.PI), z0 + r * Math.sin((k / n) * Math.PI)]), q = (u: number, v: number, z: number) => put(a, u, v, Z(z))
  for (const s of [1, -1]) {
    const v = (s * d) / 2, o = mul(V, s)
    poly(p, [q(u0, v, z0), q(A[0][0], v, z0), q(A[0][0], v, z1), q(u0, v, z1)], o); poly(p, [q(A[n][0], v, z0), q(u1, v, z0), q(u1, v, z1), q(A[n][0], v, z1)], o)
    for (let k = 0; k < n; k++) poly(p, [q(A[k][0], v, A[k][1]), q(A[k + 1][0], v, A[k + 1][1]), q(A[k + 1][0], v, z1), q(A[k][0], v, z1)], o)
  }
  for (let k = 0; k < n; k++) poly(p, [q(A[k][0], -d / 2, A[k][1]), q(A[k][0], d / 2, A[k][1]), q(A[k + 1][0], d / 2, A[k + 1][1]), q(A[k + 1][0], -d / 2, A[k + 1][1])], add(mul(U, m - (A[k][0] + A[k + 1][0]) / 2), [0, 0, z0 - (A[k][1] + A[k + 1][1]) / 2]))
  for (const [u, s] of [[u0, -1], [u1, 1]]) poly(p, [q(u, -d / 2, z0), q(u, d / 2, z0), q(u, d / 2, z1), q(u, -d / 2, z1)], mul(U, s))
  poly(p, [q(u0, -d / 2, z1), q(u1, -d / 2, z1), q(u1, d / 2, z1), q(u0, d / 2, z1)], UP)
}
/** An upright drum. */
const drum = (p: Part, a: At, u: number, r: number, z0: number, z1: number, fine: boolean, v = 0) => tube(p, [put(a, u, v, Z(z0)), put(a, u, v, Z(z1))], [r, r], fine ? 10 : 5, true)
/** A smooth ball, stretched along three axes. */
function ball(p: Part, c: V3, x: V3, y: V3, z: V3, nu: number, nv: number) {
  const P = (i: number, j: number) => { const a = (i / nu) * 2 * Math.PI, b = (j / nv - 0.5) * Math.PI, k = [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)]; return { p: add(c, add(mul(x, k[0]), add(mul(y, k[1]), mul(z, k[2])))), n: unit(add(mul(x, k[0] / dot(x, x)), add(mul(y, k[1] / dot(y, y)), mul(z, k[2] / dot(z, z))))) } }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const A = P(i, j), B = P(i + 1, j), C = P(i + 1, j + 1), D = P(i, j + 1)
    if (j) p.tri(A.p, B.p, C.p, undefined, undefined, undefined, [A.n, B.n, C.n])
    if (j < nv - 1) p.tri(A.p, C.p, D.p, undefined, undefined, undefined, [A.n, C.n, D.n])
  }
}
/** A polygon with a hole in it, as one outline: cut open along the shortest line between the two. */
function holed(P: Pt[], H: Pt[]): Pt[] {
  let best = [0, 0], d0 = Infinity
  P.forEach((a, i) => H.forEach((b, j) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d < d0) { d0 = d; best = [i, j] } }))
  const area = (Q: Pt[]) => Q.reduce((s, q, i) => s + q[0] * Q[(i + 1) % Q.length][1] - Q[(i + 1) % Q.length][0] * q[1], 0), h = area(P) * area(H) > 0 ? [...H].reverse() : H
  const j = h.indexOf(H[best[1]]), a = P[best[0]], b = h[j], n: Pt = [((b[1] - a[1]) / d0) * 0.04, (-(b[0] - a[0]) / d0) * 0.04], e = area(P) > 0 ? -1 : 1
  return [...P.slice(0, best[0]), a, ...h.slice(j), ...h.slice(0, j), [b[0] + n[0] * e, b[1] + n[1] * e], [a[0] + n[0] * e, a[1] + n[1] * e], ...P.slice(best[0] + 1)]
}

// --------------------------------------------------------------- track ----
const GAUGE = 1.1, DEEP = 1.12
/**
 * Mack's triangular track: two round rails over one square box, with a zigzag
 * of bars down to it on either side and a tie across at every joint.
 */
function truss(p: Part, T: TrackFrame[], closed: boolean, step = 2.1) {
  const at = (f: TrackFrame, l: number, u: number) => add(f.p, add(mul(f.left, l), mul(f.up, u))), keep = [T[0]]
  for (const f of T) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > 7 || dot(f.t, l.t) < Math.cos(0.125) || dot(f.up, l.up) < Math.cos(0.14)) keep.push(f) }
  keep.push(closed ? T[0] : T[T.length - 1])
  const R = Array.from({ length: 4 }, (_, k) => (k / 4) * 2 * Math.PI + Math.PI / 4), w = 0.17
  for (let i = 0; i + 1 < keep.length; i++) {
    const a = keep[i], b = keep[i + 1]
    if (a === b) continue
    for (const s of [1, -1]) R.forEach((x, k) => {
      const y = R[(k + 1) % 4], n = (f: TrackFrame, g: number) => add(mul(f.left, Math.cos(g)), mul(f.up, Math.sin(g))), q = (f: TrackFrame, g: number) => add(at(f, (s * GAUGE) / 2, -0.09), mul(n(f, g), 0.09))
      p.tri(q(a, x), q(a, y), q(b, y), undefined, undefined, undefined, [n(a, x), n(a, y), n(b, y)]); p.tri(q(a, x), q(b, y), q(b, x), undefined, undefined, undefined, [n(a, x), n(b, y), n(b, x)])
    })
    const sec = (f: TrackFrame) => [at(f, w, -DEEP + 0.3), at(f, -w, -DEEP + 0.3), at(f, -w, -DEEP), at(f, w, -DEEP)], nn = (f: TrackFrame): V3[] => [f.up, mul(f.left, -1), mul(f.up, -1), f.left], A = sec(a), B = sec(b), M = nn(a), O = nn(b)
    for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; p.tri(A[k], A[j], B[j], undefined, undefined, undefined, [M[k], M[k], O[k]]); p.tri(A[k], B[j], B[k], undefined, undefined, undefined, [M[k], O[k], O[k]]) }
  }
  let run = 0, last = T[0], low = false
  for (let i = 1; i < T.length; i++) {
    run += Math.hypot(...sub(T[i].p, T[i - 1].p))
    if (run < step / 2) continue
    const f = T[i]
    for (const s of [1, -1]) tube(p, low ? [at(last, s * 0.1, -DEEP + 0.25), at(f, (s * GAUGE) / 2, -0.12)] : [at(last, (s * GAUGE) / 2, -0.12), at(f, s * 0.1, -DEEP + 0.25)], [0.055, 0.055], 3)
    if (low) tube(p, [at(f, GAUGE / 2, -0.12), at(f, -GAUGE / 2, -0.12)], [0.05, 0.05], 3)
    run = 0; last = f; low = !low
  }
}
/** The low model's track: a broad band on a keel. */
function band(p: Part, T: TrackFrame[], deg: number) {
  const keep = [T[0]], c = Math.cos((deg * Math.PI) / 180)
  for (const f of T) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > 24 || dot(f.t, l.t) < c || dot(f.up, l.up) < c) keep.push(f) }
  keep.push(T[0])
  const at = (f: TrackFrame, l: number, u: number) => add(f.p, add(mul(f.left, l), mul(f.up, u))), sec = (f: TrackFrame) => [at(f, 0.75, 0), at(f, -0.75, 0), at(f, 0, -1.25)], nor = (f: TrackFrame): V3[] => [f.up, unit(add(mul(f.left, -1), mul(f.up, -0.6))), unit(add(f.left, mul(f.up, -0.6)))]
  for (let i = 0; i + 1 < keep.length; i++) { const A = sec(keep[i]), B = sec(keep[i + 1]), M = nor(keep[i]), O = nor(keep[i + 1]); for (let k = 0; k < 3; k++) { const j = (k + 1) % 3; p.tri(A[k], A[j], B[j], undefined, undefined, undefined, [M[k], M[k], O[k]]); p.tri(A[k], B[j], B[k], undefined, undefined, undefined, [M[k], O[k], O[k]]) } }
}
/** Walkways beside the track, `off` from its middle, with a rail on posts in the close-up model. */
function walk(p: Part, a: number, b: number, sides: number[], fine: boolean, off = 0.95, w = 1.05) {
  const T = stretch(a, b), keep = [T[0]]
  for (const f of T) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > (fine ? 3.6 : 14) || dot(f.t, l.t) < Math.cos(fine ? 0.2 : 0.35)) keep.push(f) }
  if (keep[keep.length - 1] !== T[T.length - 1]) keep.push(T[T.length - 1])
  for (const s of sides) {
    const at = (f: TrackFrame, l: number, u: number): V3 => { const h = unit([f.left[0], f.left[1], 0]); return add(f.p, [h[0] * s * l, h[1] * s * l, u]) }, sec = (f: TrackFrame) => [at(f, off, -0.12), at(f, off + w, -0.12), at(f, off + w, -0.42), at(f, off, -0.42)]
    for (let i = 0; i + 1 < keep.length; i++) {
      const f = keep[i], g = keep[i + 1], A = sec(f), B = sec(g), o = mul(f.left, s), M: V3[] = [UP, o, mul(UP, -1), mul(o, -1)]
      for (let k = 0; k < 4; k++) if (fine || k < 2) poly(p, [A[k], A[(k + 1) % 4], B[(k + 1) % 4], B[k]], M[k])
      if (fine) { for (const u of [0.4, 0.95]) tube(p, [at(f, off + w - 0.05, u), at(g, off + w - 0.05, u)], [0.05, 0.05], 3); tube(p, [at(f, off + w - 0.05, -0.12), at(f, off + w - 0.05, 0.95)], [0.06, 0.06], 3) }
    }
    poly(p, sec(keep[0]), mul(keep[0].t, -1)); poly(p, sec(keep[keep.length - 1]), keep[keep.length - 1].t)
  }
}

/** The trains' own way, for everything that stands beside the track. */
const free = clearOf(F, { hw: 0.98, hi: 2.45, w: 1.2, depth: 1.1 })
/**
 * Supports read off the lidar, metres along the plan. A tall one is an upright
 * column with a brace slanting out to one side (1 left, -1 right); a low one
 * is a single post.
 */
const BRACED: [m: number, side: number][] = [
  [125.5, 1], [130, 1], [135.5, 1], [141, 1], [147.5, -1], [154.5, -1], [161.3, -1], [166.7, -1], [172.2, -1], [177.2, -1], [182.5, -1],
  [277.5, -1], [283.5, -1], [289, -1], [294, -1], [299.3, -1], [303.3, -1], [307.4, -1], [313.3, -1], [319.2, -1], [325, -1], [331, 1], [340, 1], [360.6, -1], [366, -1], [371, -1], [377, -1], [381.7, -1],
  [552.6, 1], [559.7, 1], [567, 1], [573.5, -1], [586, -1], [592, -1], [598, -1], [603.7, -1], [609.3, -1], [615, -1], [621.6, 1], [628.3, 1], [634.4, 1], [641.6, 1], [648.2, 1], [654.5, 1], [661.5, 1], [667.3, 1], [672.3, 1], [693.3, -1], [699, -1],
]
const POSTS = [190, 196.5, 203, 209.5, 222.5, 229, 235, 241, 254, 260, 266, 271.5, 346, 355.8, 386, 391.5, 400, 406, 412.5, 419, 425, 431, 580, 705, 711, 717, 723, 729, 735, 741, 747, 753, 759, 765, 771, 777, 783, 789, 795.5, 802, 808.5, 822, 62, 68, 74, 80, 86, 92, 98, 104]
function supports(K: Kit) {
  const p = K.yellow, n = K.fine ? 7 : 3, r = K.fine ? 0.23 : 0.3, lost: number[] = []
  const collar = (a: V3, b: V3) => { if (K.fine) { const d = unit(sub(b, a)); tube(K.orange, [sub(b, mul(d, 0.55)), b], [r + 0.03, r + 0.05], n) } }
  const post = (m: number): V3 | undefined => {
    // A column that would stand in another stretch's way moves along the track until it does not.
    for (const d of [0, 1, -1, 2, -2, 3, -3, 4, -4]) { const i = ((Math.round((m + d) * 2) % N) + N) % N, f = F[i], top = add(f.p, mul(f.up, -DEEP + 0.04)), foot: V3 = [top[0], top[1], base(top[0])]; if (top[2] - foot[2] > 0.3 && free([foot, top], r, i)) { tube(p, [foot, top], [r, r], n); collar(foot, top); return top } }
    lost.push(m); return undefined
  }
  for (const [i, m] of POSTS.entries()) if (K.fine || i % 3 === 0) post(m)
  for (const [m, side] of BRACED) {
    const top = post(m)
    if (!top) continue
    const i = ((Math.round(m * 2) % N) + N) % N, f = F[i], h = unit([f.left[0], f.left[1], 0]), H = top[2] - base(top[0]), from = add(top, [0, 0, -0.9])
    let done = H < 3
    for (const k of [0.38, 0.3, 0.46, 0.22]) for (const s of [side, -side]) for (const lean of [0, 0.25, -0.25]) {
      if (done) continue
      const x = top[0] + (h[0] * s * k + f.t[0] * lean) * H, y = top[1] + (h[1] * s * k + f.t[1] * lean) * H, foot: V3 = [x, y, base(x)]
      if (free([foot, from], r, i, 4)) { tube(p, [foot, from], [r * 0.85, r * 0.85], n); if (K.fine) slab(K.blue, [x, y, base(x) + 0.28], [0.55, 0, 0], [0, 0.55, 0], [0, 0, 0.28], 'd'); done = true }
    }
    if (!done) lost.push(-m)
  }
  // Where the returning track crosses the rings, it stands on the first of them.
  { const f = F.slice(1340, 1400).reduce((a, q) => (Math.hypot(q.p[0] + 2.79, q.p[1] + 9.33) < Math.hypot(a.p[0] + 2.79, a.p[1] + 9.33) ? q : a)), t = add(f.p, mul(f.up, -DEEP)); tube(K.orange, [[t[0], t[1], Z(37.1)], t], [r + 0.03, r + 0.05], n) }
  // The first launch crosses the second on a gantry; the great hill's long back stay runs along the track.
  for (const m of [114, 122]) {
    const f = fr(m), h = unit([f.left[0], f.left[1], 0]), y = f.p[2] - DEEP, P = [2.1, -2.1].map((l): V3 => [f.p[0] + h[0] * l, f.p[1] + h[1] * l, y - 0.1]); tube(p, P, [r, r], n, 'both')
    P.forEach((q, k) => { for (const out of [1.6, 0.6, 2.6]) { const s = k ? -1 : 1, x = q[0] + h[0] * s * out + f.t[0] * (m === 114 ? -1.5 : 1.5), foot: V3 = [x, q[1] + h[1] * s * out + f.t[1] * (m === 114 ? -1.5 : 1.5), base(x)]; if (free([foot, q], r, Math.round(m * 2))) { tube(p, [foot, q], [r, r], n); return } } lost.push(m) })
  }
  { const a = fr(546), b = fr(552), top = add(a.p, mul(a.up, -DEEP)); tube(p, [[b.p[0], b.p[1], base(b.p[0])], top], [r, r], n); collar([b.p[0], b.p[1], 0], top) }
  // The second launch runs low, on pairs of short purple posts.
  if (K.fine) for (let m = 442; m < 539; m += 6) { if (m > 464 && m < 479) continue; const f = fr(m); for (const s of [1, -1]) { const q = add(f.p, mul(f.left, s * 1.35)), z = base(q[0]); if (q[2] - 0.42 > z + 0.1) tube(K.purple, [[q[0], q[1], z], [q[0], q[1], q[2] - 0.42]], [0.14, 0.14], K.fine ? 4 : 3) } }
  if (K.fine && lost.length) console.log('no clear way for supports at', lost.join(' '))
}

// -------------------------------------------------------- the launches ----
const RINGS: [x: number, y: number, top: number, r: number, c: Key][] = [[-2.79, -9.33, 37.2, 3.4, 'lime'], [-5.95, -14.1, 37.2, 3.4, 'glow'], [-9.2, -19.05, 37.2, 3.4, 'orange'], [-12.66, -24.1, 37.2, 3.4, 'red']]
const GO: Pt[][] = [[[1.5, 2.45], [0.95, 2.9], [0.35, 2.6], [0.1, 1.5], [0.35, 0.4], [0.95, 0.1], [1.5, 0.45], [1.5, 1.35], [0.95, 1.35]], [[3.1, 2.9], [2.5, 2.5], [2.3, 1.5], [2.5, 0.5], [3.1, 0.1], [3.7, 0.5], [3.9, 1.5], [3.7, 2.5], [3.1, 2.9]], [[5.0, 2.9], [4.85, 1.1]], [[4.75, 0.35], [4.75, 0]]]
function launches(K: Kit) {
  const fine = K.fine
  walk(K.red, 60, 105, fine ? [1, -1] : [1], fine); walk(K.blue, 105.5, 121, [1, -1], fine)
  walk(K.purple, 438, 465, [1, -1], fine); walk(K.purple, 478, 490, [1, -1], fine); walk(K.red, 490, 519, [1, -1], fine); walk(K.purple, 519, 540, [1, -1], fine)
  walk(K.purple, 788, 812, [1, -1], fine); walk(K.red, 818, 832, [1, -1], fine)
  // The white fins of the linear motors stand between the rails.
  for (const [a, b] of fine ? [[82, 118], [440, 465], [479, 537], [792, 829]] : []) for (let m = a; m < b; m += 4) { const f = fr(m), g = fr(Math.min(b, m + 4)), c = mul(add(f.p, g.p), 0.5); slab(K.pale, add(c, mul(f.up, -0.12)), mul(sub(g.p, f.p), 0.49), mul(f.left, 0.1), mul(f.up, 0.2), 'dA') }
  for (const [x, y, top, R, colour] of RINGS) {
    const f = F.slice(960, 1080).reduce((a, b) => (Math.hypot(b.p[0] - x, b.p[1] - y) < Math.hypot(a.p[0] - x, a.p[1] - y) ? b : a)), t = unit([f.t[0], f.t[1], 0]), l: V3 = [-t[1], t[0], 0], z = Z(top) - R
    const n = fine ? 18 : 8, a0 = -0.62, q = (g: number, r: number, w: number): V3 => [f.p[0] + l[0] * Math.cos(g) * r + t[0] * w, f.p[1] + l[1] * Math.cos(g) * r + t[1] * w, z + Math.sin(g) * r], r = R - 0.95, D = 0.65
    for (let k = 0; k < n; k++) {
      const g = a0 + (k / n) * (Math.PI - 2 * a0), h = a0 + ((k + 1) / n) * (Math.PI - 2 * a0), m = (g + h) / 2, out: V3 = [l[0] * Math.cos(m), l[1] * Math.cos(m), Math.sin(m)]
      poly(K.blue, [q(g, R, -D), q(h, R, -D), q(h, R, D), q(g, R, D)], out); poly(K.blue, [q(g, r, -D), q(h, r, -D), q(h, r, D), q(g, r, D)], mul(out, -1))
      for (const s of [1, -1]) {
        poly(K.dark, [q(g, R, s * D), q(h, R, s * D), q(h, r, s * D), q(g, r, s * D)], mul(t, s))
        // Yellow piping round both edges.
        if (fine) for (const [e, i] of [[R + 0.05, R - 0.1], [r + 0.1, r - 0.05]]) poly(K.yellow, [q(g, e, s * (D + 0.05)), q(h, e, s * (D + 0.05)), q(h, i, s * (D + 0.05)), q(g, i, s * (D + 0.05))], mul(t, s))
      }
      if (fine && k % 3 === 1 && k > 3 && k < n - 3) { const c = q(m, R + 0.08, 0); slab(K.orange, c, mul(out, 0.1), mul(cross(out, t), 0.35), mul(t, 0.35), 'a') }
    }
    // GO! and the arrows face the waiting train; they light up one ring after another.
    const face = (u: number, v: number, w: number): V3 => { const c = q(0, 0, -D - 0.07 - w); return add(c, add(mul(l, u), [0, 0, v])) }, rm = (R + r) / 2
    const chevrons = fine ? 5 : 3
    for (const s of [1, -1]) for (let k = 0; k < chevrons; k++) {
      const g = -0.35 + (k * 1.5) / (chevrons - 1), w = fine ? 0.33 : 0.42, P = (dr: number, da: number): Pt => { const rr = rm + dr, aa = g + da / rm; return [s * Math.cos(aa) * rr, Math.sin(aa) * rr] }
      const V: Pt[] = [P(-w, -0.3), P(0, 0.02), P(w, -0.3), P(w, 0.12), P(0, 0.44), P(-w, 0.12)]
      for (const T of [[0, 1, 4, 5], [1, 2, 3, 4]]) poly(K[colour], T.map((i) => face(V[i][0], V[i][1], 0)), mul(t, -1))
    }
    // Seen by the waiting riders, right is the far side of `l`.
    strokes(K[colour], fine ? GO : [GO[0].filter((_, i) => i % 2 === 0), GO[1].filter((_, i) => i % 2 === 0), GO[2]], { width: fine ? 0.62 : 0.8, depth: 0.02, flat: true, place: (u, v, w) => face(-(u - 2.5) * 0.245, rm - 0.33 + v * 0.235, w) })
    // Stepped blue plinths either side, with a black motor on the outer one.
    for (const s of [1, -1]) {
      const a: At = { x: f.p[0], y: f.p[1], deg: (Math.atan2(l[1], l[0]) * 180) / Math.PI }, g = base(x) + DATUM
      const u0 = s > 0 ? 2.25 : -4.5, u1 = s > 0 ? 4.5 : -2.25
      block(K.blue, a, [u0, u1, g, top - R - 0.95], 2.6)
      const b: At = { ...a, x: a.x + t[0] * 3, y: a.y + t[1] * 3 }
      if (fine) { block(K.blue, b, [u0 + 0.25, u1 - 0.25, g, top - R - 1.5], 3.4); drum(K.dark, b, s * 3.4, 0.5, top - R - 1.5, top - R + 0.55, true) }
    }
  }
  // A black board of arrows runs along the far side of the track, green at first and then yellow.
  if (fine) for (let m = 491; m < 518; m += 1.5) { const f = fr(m), g = fr(m + 1.5), s = unit([f.left[0], f.left[1], 0]), at = (u: number, v: number, w: number): V3 => { const c = add(f.p, mul(sub(g.p, f.p), u)); return [c[0] - s[0] * (1.98 - w), c[1] - s[1] * (1.98 - w), c[2] + v] }; for (const e of [1, -1]) poly(K.dark, [at(0, 0, e * 0.02), at(1, 0, e * 0.02), at(1, 0.85, e * 0.02), at(0, 0.85, e * 0.02)], mul(s, e)); for (const [a, b] of [[0.06, 0.42], [0.8, 0.42]]) poly(K[m < 500 ? 'lime' : m < 508 ? 'glow' : 'orange'], [at(0.1, a, 0.04), at(0.5, a, 0.04), at(0.9, b, 0.04), at(0.5, b, 0.04)], s) }
  // Two yellow boxes of painted flames, on black burners, before the first ring; they spin and glow.
  for (const s of [1, -1]) {
    const f = fr(491.5), a: At = { x: f.p[0] + f.left[0] * s * 3.75, y: f.p[1] + f.left[1] * s * 3.75, deg: (Math.atan2(f.left[1], f.left[0]) * 180) / Math.PI }, g = base(a.x) + DATUM
    block(K.dark, a, [-1.3, 1.3, g, 32.4], 2.6); drum(K.dark, a, 0, 0.75, 32.4, 32.8, fine)
    if (!fine) { block(K.yellow, a, [-0.55, 0.55, 32.8, 34.7], 1.1); continue }
    for (const b of [a, { ...a, deg: a.deg + 90 }]) {
      block(K.yellow, b, [-0.72, 0.72, 32.8, 34.75], 0.12)
      for (const e of [1, -1]) { const [, V] = dirs(b); cutout(K.glow, [[-0.5, 0.15], [0.5, 0.15], [0.42, 0.75], [0.3, 0.55], [0.18, 1.2], [0.05, 0.85], [-0.08, 1.65], [-0.25, 0.9], [-0.38, 1.15]], (u, v, w) => add(put(b, u, 0, Z(32.8) + v), mul(V, e * (0.07 + w))), 0.01); cutout(K.orange, [[-0.6, 0.05], [0.6, 0.05], [0.5, 1], [0.38, 0.8], [0.2, 1.5], [0.08, 1.15], [-0.08, 1.88], [-0.32, 1.15], [-0.5, 1.4]], (u, v, w) => add(put(b, u, 0, Z(32.8) + v), mul(V, e * (0.065 + w))), 0) }
    }
  }
  // Chequered flags on yellow masts along the first launch.
  if (fine) for (let m = 82; m <= 117; m += 7) for (const s of [1, -1]) {
    const f = fr(m), h = unit([f.left[0], f.left[1], 0]), x = f.p[0] + h[0] * s * 2.5, y = f.p[1] + h[1] * s * 2.5, z = f.p[2], a: At = { x, y, deg: (Math.atan2(f.t[1], f.t[0]) * 180) / Math.PI }, c = (m / 7) % 2 > 1 ? K.blue : K.green
    if (!free([[x, y, base(x)], [x, y, z + 3]], 0.3, -99999)) continue
    tube(K.yellow, [[x, y, base(x)], [x, y, z + 0.6]], [0.16, 0.16], 5); block(K.blue, a, [-0.28, 0.28, z + 0.5 + DATUM, z + 1.15 + DATUM], 0.5); tube(K.orange, [[x, y, z + 1.1], [x, y, z + 3]], [0.06, 0.06], 4)
    block(K.yellow, a, [0.06, 0.96, z + 2.05 + DATUM, z + 2.95 + DATUM], 0.06, true)
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2 === 0) for (const e of [1, -1]) { const [, V] = dirs(a), q = (u: number, v: number) => add(put(a, 0.06 + u * 0.3, 0, z + 2.05 + v * 0.3), mul(V, e * 0.04)); poly(c, [q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)], mul(V, e)) }
  }
}

// ------------------------------------------------- the towers of blocks ----
function towers(K: Kit) {
  const fine = K.fine, g = 30.6
  // Rows of [colour, form, u0, u1, z0, z1], from the top; u runs to the right as seen from the plaza.
  type Row = [Key, 'box' | 'drum' | 'gable' | 'arch' | 'dome', number, number, number, number]
  const stack = (a: At, d: number, rows: Row[]) => {
    for (const [c, form, u0, u1, z0, z1] of rows) {
      if (form === 'box') block(K[c], a, [u0, u1, z0, z1], d, u1 - u0 > 2.4)
      else if (form === 'drum') drum(K[c], a, (u0 + u1) / 2, (u1 - u0) / 2, z0, z1, fine)
      else if (form === 'gable') gable(K[c], a, [u0, u1, z0, z1], d)
      else if (form === 'arch') fine || z0 > 42 ? arch(K[c], a, [u0, u1, z0, z1], d, fine) : block(K[c], a, [u0, u1, z0, z1], d)
      else dome(K[c], a, [u0, u1, z0], d, fine)
    }
  }
  // The tallest, north of Rex.
  stack({ x: 48.05, y: 65.35, deg: 113 }, 1.45, [
    ['orange', 'gable', -0.95, 0.95, 44.55, 45.5], ['orange', 'arch', -0.95, 0.95, 43.5, 44.55], ['wood', 'box', -1.4, 1.4, 42.95, 43.5], ['red', 'box', -0.95, 0.1, 41.2, 42.95], ['green', 'drum', 0.15, 1.1, 41.2, 42.95], ['blue', 'box', -1.5, 1.5, 40.5, 41.2],
    ['yellow', 'drum', -1.2, -0.2, 38.65, 40.5], ['red', 'box', 0.1, 1.2, 38.65, 40.5], ['orange', 'box', -1.9, 1.9, 38.05, 38.65], ['yellow', 'drum', -1.55, -0.5, 36.1, 38.05], ['red', 'box', 0.5, 1.7, 37.1, 38.05], ['blue', 'box', 0.45, 1.75, 35.2, 37.1], ['wood', 'box', -1.8, -0.3, 34.9, 36.1], ['yellow', 'drum', 0.55, 1.65, 34.2, 35.2], ['wood', 'drum', 0.6, 1.6, 33.2, 34.2],
    ['red', 'box', -1.65, -0.45, 33.1, 34.9], ['green', 'box', 0.4, 1.75, g, 33.2], ['yellow', 'box', -1.75, -0.3, g, 33.1],
  ])
  // Behind it, with a red gable.
  stack({ x: 42.8, y: 67.8, deg: 90 }, 1.4, [
    ['red', 'gable', -0.95, 0.95, 41.4, 42.3], ['wood', 'drum', -0.5, 0.5, 39.3, 41.4], ['yellow', 'box', -1.6, 1.6, 38.7, 39.3], ['green', 'drum', -1.2, -0.2, 36.5, 38.7], ['wood', 'box', 0.2, 1.2, 36.5, 38.7], ['red', 'box', -1.65, 1.65, 35.95, 36.5], ['orange', 'arch', -1.1, 1.1, 34.9, 35.95], ['wood', 'box', -1.65, 1.65, 34.35, 34.9], ['blue', 'box', -1.5, 0, g, 34.35], ['yellow', 'box', 0.1, 1.5, g, 34.35],
  ])
  // South of Rex, with a blue gable.
  stack({ x: 51.3, y: 57.4, deg: 105 }, 1.6, [
    ['blue', 'gable', 0, 1.3, 40.45, 41], ['orange', 'box', 0.05, 1.2, 39.5, 40.45], ['wood', 'box', -1.15, 0, 38.1, 39.9], ['green', 'drum', 0.1, 1.1, 38.1, 39.5], ['blue', 'box', -1.35, 1.35, 37.5, 38.1], ['green', 'drum', -0.95, -0.05, 36.75, 37.5], ['red', 'box', 0.15, 1.05, 36.75, 37.5], ['wood', 'box', -1.3, 1.3, 36.15, 36.75], ['yellow', 'box', -1.15, 0, 34.4, 36.15], ['orange', 'box', 0.1, 1.2, 34.4, 36.15], ['blue', 'box', -1.2, 0.05, g, 34.4], ['red', 'box', 0.15, 1.2, g, 34.4],
  ])
  // In front of Rex: the tilted arch.
  { const a: At = { x: 51.85, y: 61.6, deg: 107 }
    stack(a, 1.4, [['green', 'box', 0.35, 1.55, 36.1, 37.4], ['orange', 'gable', -0.35, 0.35, 36.1, 37.2], ['yellow', 'box', -1.65, 1.65, 35.5, 36.1], ['orange', 'drum', -1.3, -0.2, 33.5, 35.5], ['blue', 'drum', 0.2, 1.3, 33.5, 35.5], ['red', 'box', -1.45, -0.1, g, 33.5], ['blue', 'box', 0.1, 1.45, g, 33.5]])
    const [U, V] = dirs(a), c = put(a, -1.25, 0, Z(37)), t = 0.45, along = add(mul(U, Math.cos(t)), [0, 0, Math.sin(t)]), up = add(mul(U, -Math.sin(t)), [0, 0, Math.cos(t)])
    slab(K.red, add(c, mul(up, 0.35)), mul(along, 0.95), mul(V, 0.7), mul(up, 0.3)); slab(K.red, add(c, mul(along, -0.65)), mul(along, 0.3), mul(V, 0.7), mul(up, 0.6)); slab(K.red, add(c, mul(along, 0.65)), mul(along, 0.3), mul(V, 0.7), mul(up, 0.6)) }
  if (fine) stack({ x: 44.45, y: 62.2, deg: 63 }, 1.1, [['orange', 'gable', -0.6, 0.6, 37.1, 37.8], ['yellow', 'drum', -0.45, 0.45, 36, 37.1], ['green', 'box', -1.5, 0, 34.9, 36], ['blue', 'box', 0, 1.5, 34.9, 36], ['wood', 'box', -1.5, 1.5, 34.3, 34.9], ['red', 'box', -1.4, 1.4, g, 34.3]])
  if (fine) stack({ x: 53.9, y: 63.3, deg: 105 }, 1.2, [['red', 'dome', -0.75, 0.75, 33.75, 0], ['yellow', 'box', -0.65, 0.65, g, 33.75]])
  // An arch of leaning blocks over the first, low lap of the helix.
  { const a: At = { x: 52.75, y: 73.9, deg: 53 }, [, V] = dirs(a), limb = (c: Key, u0: number, z0: number, u1: number, z1: number, w: number) => { const A = put(a, u0, 0, Z(z0)), B = put(a, u1, 0, Z(z1)), t = unit(sub(B, A)); slab(K[c], mul(add(A, B), 0.5), mul(sub(B, A), 0.5), mul(V, 0.55), mul(cross(t, V), w)) }
    dome(K.wood, a, [-0.75, 0.75, 38.45], 1.2, fine); drum(K.yellow, a, 0, 0.5, 37.2, 38.45, fine)
    limb('blue', -2.95, 33.9, -1.65, 35.75, 0.5); limb('orange', -1.65, 35.75, -1.2, 36.4, 0.5); limb('wood', -1.2, 36.4, -0.55, 37.3, 0.45); limb('blue', -0.6, 37.25, 0.45, 37.35, 0.35); limb('green', 0.45, 37.3, 1.6, 35.95, 0.45); limb('red', 1.6, 35.95, 2, 35.45, 0.48); limb('yellow', 2, 35.45, 2.95, 34.3, 0.55)
    gable(K.wood, a, [2.2, 4, 33.4, 34.4], 1.1); block(K.red, a, [2.4, 3.9, 30.3, 33.4], 1.1); block(K.red, a, [-3.6, -2.4, 30.3, 33.9], 1.1) }
  // Two gates of blocks: over the leg beside the plaza, and over the way to the north loop.
  const gate = (a: At, d: number, h: number, top: number, L: [Key, Key], C: [Key, Key, Key, Key]) => {
    const w = 1.1
    for (const s of [1, -1]) { const u0 = s > 0 ? h - w : -h, u1 = s > 0 ? h : -h + w; block(K[C[s > 0 ? 0 : 1]], a, [u0, u1, g - 0.3, top - 3.2], d); drum(K[C[s > 0 ? 2 : 3]], a, (u0 + u1) / 2, 0.5, top - 3.2, top - 0.6, fine) }
    block(K[L[0]], a, [-h - 0.2, 0, top - 0.6, top], d, true); block(K[L[1]], a, [0, h + 0.2, top - 0.6, top], d, true)
  }
  gate({ x: 63.4, y: 46.3, deg: 0 }, 1.3, 3, 39.6, ['wood', 'red'], ['yellow', 'blue', 'red', 'green'])
  { const a: At = { x: 33.95, y: 76.85, deg: 72 }; gate(a, 1.2, 3.9, 39.6, ['red', 'green'], ['red', 'yellow', 'wood', 'blue']); drum(K.yellow, a, 2.3, 0.5, 39.6, 40.5, fine); dome(K.red, a, [1.65, 2.95, 40.5], 1.1, fine); block(K.wood, a, [-2.9, -1.7, 39.6, 40.5], 1.1) }
  // A small pile in the west loop, and one by the walk.
  stack({ x: -22.6, y: -22.3, deg: 60 }, 1.2, [['red', 'dome', -1.05, 0.15, 34.75, 0], ['pale', 'box', -0.95, 0.05, 33.7, 34.75], ['green', 'box', 0.05, 1.05, 33.5, 34.5], ['wood', 'box', -1, 0, 32.6, 33.7], ['orange', 'box', 0.05, 1.05, 32.9, 33.5], ['blue', 'drum', 0.1, 1, 31.7, 32.9], ['red', 'box', -0.95, 0, 31.4, 32.6], ['wood', 'box', -1.05, 1.05, 29.9, 31.4]])
  stack({ x: 10.1, y: -4.3, deg: 60 }, 1.2, [['red', 'box', -0.2, 1.2, 33.4, 34.6], ['yellow', 'box', -1.2, 0.9, 32.2, 33.4], ['wood', 'box', -1.7, 0.4, g, 32.2]])
  // Jenga, brick by brick.
  { const c: P2 = [47.35, 60.2], n = fine ? 23 : 6, h = (43 - 30.7) / n, jolt = (i: number) => Math.sin(i * 12.9898) * 0.5
    for (let i = 0; i < n; i++) {
      const z0 = 30.7 + i * h, a: At = { x: c[0] + jolt(i) * 0.25, y: c[1] + jolt(i + 40) * 0.25, deg: 57 + (i % 2) * 90 + jolt(i + 7) * 8 }
      if (!fine) { block(K.wood, a, [-1.12, 1.12, z0, z0 + h], 2.1, i > 0); continue }
      const top = i > n - 3
      for (const v of [-0.74, 0, 0.74]) { if ((!v && i % 3 === 1) || (top && v > 0)) continue; const [, V] = dirs(a); block(K.wood, { ...a, x: a.x + V[0] * v, y: a.y + V[1] * v }, [-1.12 + jolt(i * 3 + v) * 0.5, 1.12 + jolt(i * 3 + v) * 0.5, z0, z0 + h - 0.05], 0.68, true) }
    } }
  // The walls of blocks along both sides of the second launch.
  const wall = (A: P2, B: P2, tops: number[], first: number) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = fine ? Math.round(L / 1.35) : Math.round(L / 4), deg = (Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / Math.PI, C: Key[] = ['yellow', 'blue', 'wood', 'red', 'green', 'orange']
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, a: At = { x: A[0] + (B[0] - A[0]) * u, y: A[1] + (B[1] - A[1]) * u, deg }, w = L / n / 2, t = tops[Math.min(tops.length - 1, Math.floor(u * tops.length))], q = base(a.x) + DATUM, m = Math.max(q + 0.6, t - 1.35)
      block(K[C[(i + first) % 6]], a, [-w, w, m, t + (i % 3 === 1 ? 0.18 : 0)], 1.35); block(K[C[(i * 5 + first + 2) % 6]], a, [-w, w, q, m], 1.25)
      if (fine && (i === 1 || i === n - 2)) { const e = t + (i % 3 === 1 ? 0.18 : 0); gable(K[C[(i + first + 2) % 6]], a, [-w, w, e, e + 1.05], 1.33) }
    } }
  wall([19.9, 15.2], [29.3, 29], [34.6, 34.4, 33.9, 33.7, 33.4, 32.7], 0); wall([14, 6.1], [11.2, 1.7], [34.8, 35, 34.9], 3); wall([11.1, 1.2], [10, -2.8], [34.3], 1)
}

// ------------------------------------------------------------- figures ----
function figures(K: Kit) {
  const fine = K.fine, n = fine ? 7 : 4, limb = (p: Part, P: V3[], r: number[]) => tube(p, P, r, n, fine ? 'both' : false)
  // Jessie strides from one block to the next, pulling the string of lights to Rex.
  { const d = unit([-0.76, 0.65, 0]), l: V3 = [-d[1], d[0], 0], o: V3 = [58.55, 53.05, 0], q = (f: number, z: number, s = 0): V3 => [o[0] + d[0] * f + l[0] * s, o[1] + d[1] * f + l[1] * s, Z(z)], a: At = { x: o[0], y: o[1], deg: (Math.atan2(d[1], d[0]) * 180) / Math.PI }, g = 30.6
    block(K.green, a, [-1.35, 0.75, 37.15, 38.1], 1.4, true); drum(K.wood, a, -0.85, 0.48, 34.9, 37.15, fine); block(K.red, a, [-0.25, 0.7, 34.9, 37.15], 0.95); block(K.blue, a, [-1.35, -0.35, g, 34.9], 1.1); block(K.yellow, a, [-0.25, 0.75, g, 34.9], 1.1)
    gable(K.red, a, [1.05, 2.25, 37.95, 38.6], 1); fine ? arch(K.orange, a, [1.05, 2.25, 36.6, 37.95], 1, true) : block(K.orange, a, [1.05, 2.25, 36.6, 37.95], 1); drum(K.blue, a, 1.65, 0.5, 34.4, 36.6, fine); block(K.wood, a, [1.1, 2.2, g, 34.4], 1)
    // Chaps and jeans, boots, the spotted chaps left plain.
    limb(K.pale, [q(0.42, 39.75, 0.14), q(-0.2, 39, 0.16), q(-0.62, 38.35, 0.16)], [0.17, 0.18, 0.24]); limb(K.pale, [q(0.42, 39.75, -0.14), q(1.22, 39.7, -0.16), q(1.4, 38.75, -0.16)], [0.18, 0.18, 0.22])
    limb(K.red, [q(-0.68, 38.4, 0.16), q(-0.66, 38.18, 0.16), q(-0.3, 38.15, 0.16)], [0.12, 0.13, 0.1]); limb(K.red, [q(1.4, 38.8, -0.16), q(1.45, 38.6, -0.16), q(1.78, 38.4, -0.16)], [0.12, 0.13, 0.1])
    limb(K.blue, [q(0.36, 40.05), q(0.42, 39.62)], [0.24, 0.27]); limb(K.pale, [q(0.2, 40.75), q(0.36, 40.05)], [0.24, 0.21]); limb(K.yellow, [q(0.18, 40.85), q(0.24, 40.55)], [0.25, 0.27])
    for (const [s, h] of [[1, 0.95], [-1, 1.62]]) { limb(K.pale, [q(0.2, 40.72, s * 0.26), q(0.5, 40.35, s * 0.32), q(h - 0.15, 40.3, s * 0.14)], [0.1, 0.1, 0.09]); limb(K.yellow, [q(h - 0.32, 40.3, s * 0.17), q(h - 0.1, 40.3, s * 0.13)], [0.12, 0.14]); ball(K.wood, q(h, 40.3, s * 0.1), mul(d, 0.12), mul(l, 0.1), [0, 0, 0.1], fine ? 6 : 4, 3) }
    // Her head is turned to the people on the plaza.
    const hd = unit([0.42, 0.9, 0]), hl: V3 = [-hd[1], hd[0], 0], hc = q(0.05, 41.22), e = (f: number, z: number, s = 0): V3 => [hc[0] + hd[0] * f + hl[0] * s, hc[1] + hd[1] * f + hl[1] * s, hc[2] + z]
    ball(K.wood, hc, mul(hd, 0.42), mul(hl, 0.39), [0, 0, 0.46], fine ? 10 : 5, fine ? 7 : 3); ball(K.red, e(-0.12, 0.08), mul(hd, 0.4), mul(hl, 0.45), [0, 0, 0.45], fine ? 10 : 5, fine ? 7 : 3)
    limb(K.red, [e(-0.3, -0.2), e(-0.46, -0.6), e(-0.44, -1)], [0.15, 0.16, 0.07])
    if (fine) { for (const s of [1, -1]) { ball(K.pale, e(0.36, 0.08, s * 0.15), mul(hd, 0.07), mul(hl, 0.1), [0, 0, 0.13], 6, 4); ball(K.green, e(0.42, 0.07, s * 0.14), mul(hd, 0.03), mul(hl, 0.045), [0, 0, 0.06], 5, 3) } ball(K.dark, e(0.36, -0.22), mul(hd, 0.05), mul(hl, 0.14), [0, 0, 0.08], 6, 3); limb(K.yellow, [e(-0.45, -0.75, 0.16), e(-0.45, -0.75, -0.16)], [0.1, 0.1]); for (const [f, z, s] of [[0, 39.3, 0.32], [-0.35, 38.8, 0.34], [0.85, 39.72, -0.35], [1.3, 39.2, -0.36], [-0.3, 38.9, -0.02], [1.32, 39.4, 0.04]]) ball(K.dark, q(f, z, s), mul(d, 0.09), mul(l, 0.03), [0, 0, 0.13], 5, 3) }
    // The hat hangs back off her head, its brim laced in white.
    const c = e(-0.2, 0.2), m = unit(add(mul(hd, -0.75), [0, 0, 0.66])), x = unit(cross(m, hl)), k = fine ? 18 : 7
    const rim = (r: number, h: number) => Array.from({ length: k }, (_, i): V3 => { const w = (i / k) * 2 * Math.PI; return add(c, add(mul(hl, Math.cos(w) * r), add(mul(x, Math.sin(w) * r), mul(m, h - 0.07 * Math.cos(2 * w))))) }), A = rim(1.02, 0.02), B = rim(0.42, -0.03), C = rim(0.33, 0.32)
    for (let i = 0; i < k; i++) { const j = (i + 1) % k; poly(K.red, [A[i], A[j], B[j], B[i]], m, true); poly(K.red, [B[i], B[j], C[j], C[i]], sub(mul(add(B[i], B[j]), 0.5), c)); if (fine && i % 2) tube(K.pale, [A[i], A[j]], [0.04, 0.04], 3) }
    poly(K.red, C, m) }
  // Rex, on top of the Jenga tower.
  { const d: V3 = [Math.cos(0.995), Math.sin(0.995), 0], l: V3 = [-d[1], d[0], 0], B = 1.18, q = (f: number, z: number, s = 0): V3 => [47.4 + (d[0] * f + l[0] * s) * B, 60.25 + (d[1] * f + l[1] * s) * B, Z(43) + z * B], G = K.lime, k = fine ? 9 : 5
    tube(G, [q(-2.25, 1.68), q(-2.02, 1.3), q(-1.55, 1.06), q(-0.95, 1), q(-0.35, 1), q(0.2, 1), q(0.62, 1.12), q(0.88, 1.42), q(1.02, 1.62)], [0.03, 0.14, 0.24, 0.36, 0.5, 0.52, 0.4, 0.28, 0.26], k, 'both')
    // The open mouth: the skull and upper jaw over the lower one.
    ball(G, q(1.08, 1.72), mul(d, 0.354), mul(l, 0.26), [0, 0, 0.236], fine ? 8 : 4, fine ? 6 : 3); ball(G, q(1.38, 1.68), mul(d, 0.33), mul(l, 0.201), [0, 0, 0.142], fine ? 8 : 5, 4); ball(G, q(1.22, 1.38), add(mul(d, 0.319), [0, 0, -0.08]), mul(l, 0.177), [0, 0, 0.0944], fine ? 8 : 4, 3)
    if (fine) { ball(K.dark, q(1.2, 1.52), mul(d, 0.283), mul(l, 0.153), [0, 0, 0.118], 6, 4); for (const s of [1, -1]) { ball(K.pale, q(1.13, 1.88, s * 0.13), mul(d, 0.0826), mul(l, 0.059), [0, 0, 0.0826], 5, 4); tube(K.pale, [q(1.14, 1.55, s * 0.15), q(1.46, 1.56, s * 0.12)], [0.03, 0.03], 3) } ball(K.wood, q(0.32, 0.88), mul(d, 0.496), mul(l, 0.378), [0, 0, 0.425], 7, 5) }
    for (const s of [1, -1]) { tube(G, [q(-0.35, 1.15, s * 0.3), q(-0.15 + s * 0.1, 0.62, s * 0.4), q(-0.05 + s * 0.12, 0.15, s * 0.38)], [0.36, 0.28, 0.2], n, true); ball(G, q(0.1 + s * 0.12, 0.1, s * 0.38), mul(d, 0.378), mul(l, 0.201), [0, 0, 0.142], fine ? 7 : 4, 3); tube(G, [q(0.6, 1.05, s * 0.26), q(0.78, 0.82, s * 0.32), q(0.98, 0.9, s * 0.28)], [0.09, 0.07, 0.05], fine ? 5 : 3, true) } }
  // Christmas lights from her hand to his, and on to the tall tower.
  const string = (A: V3, B: V3, sag: number, count: number) => {
    const at = (u: number): V3 => add(add(A, mul(sub(B, A), u)), [0, 0, -4 * sag * u * (1 - u)]), m = fine ? 14 : 5, C: Key[] = ['pale', 'glow', 'red', 'orange', 'blue', 'lime']
    if (fine) for (let i = 0; i < m; i++) tube(K.green, [at(i / m), at((i + 1) / m)], [0.05, 0.05], 3)
    for (let i = 0; i < count; i++) { const c = at((i + 0.7) / (count + 0.4)); if (fine) { tube(K.green, [c, add(c, [0, 0, -0.26])], [0.08, 0.1], 5); tube(K[C[i % 6]], [add(c, [0, 0, -0.24]), add(c, [0, 0, -0.42]), add(c, [0, 0, -0.78])], [0.1, 0.17, 0.02], 6) } else tube(K[C[i % 6]], [add(c, [0, 0, -0.05]), add(c, [0, 0, -0.75])], [0.24, 0.02], 3) }
  }
  string([57.35, 54.15, Z(40.3)], [48.2, 61.35, Z(43.85)], 0.75, fine ? 11 : 6); string([47.95, 61, Z(43.9)], [48.4, 64.6, Z(42.6)], 0.45, fine ? 4 : 2)
}

// ------------------------------------------------------------- station ----
/** The bold slanted capitals on the kit's box, 0 to 1 high. */
const CAPS: Record<string, Pt[][]> = {
  D: [[[0, 0], [0, 1], [0.32, 1], [0.58, 0.78], [0.58, 0.22], [0.32, 0], [0, 0]]], O: [[[0.3, 0], [0.04, 0.25], [0.04, 0.75], [0.3, 1], [0.56, 0.75], [0.56, 0.25], [0.3, 0]]], G: [[[0.56, 0.8], [0.32, 1], [0.04, 0.75], [0.04, 0.25], [0.32, 0], [0.56, 0.2], [0.56, 0.48], [0.34, 0.48]]], E: [[[0.52, 1], [0, 1], [0, 0], [0.52, 0]], [[0, 0.52], [0.42, 0.52]]],
  A: [[[0, 0], [0.3, 1], [0.6, 0]], [[0.12, 0.33], [0.48, 0.33]]], S: [[[0.54, 0.84], [0.3, 1], [0.05, 0.8], [0.12, 0.58], [0.48, 0.42], [0.55, 0.2], [0.3, 0], [0.04, 0.16]]], H: [[[0, 0], [0, 1]], [[0.56, 0], [0.56, 1]], [[0, 0.52], [0.56, 0.52]]], '&': [[[0.6, 0], [0.12, 0.72], [0.28, 1], [0.44, 0.76], [0.06, 0.3], [0.24, 0], [0.58, 0.4]]],
  M: [[[0, 0], [0.04, 1], [0.35, 0.3], [0.66, 1], [0.7, 0]]], C: [[[0.54, 0.82], [0.3, 1], [0.04, 0.75], [0.04, 0.25], [0.3, 0], [0.54, 0.18]]], T: [[[0, 1], [0.56, 1]], [[0.28, 1], [0.28, 0]]], R: [[[0, 0], [0, 1], [0.4, 1], [0.54, 0.76], [0.4, 0.5], [0, 0.5]], [[0.28, 0.5], [0.56, 0]]], K: [[[0, 0], [0, 1]], [[0.54, 1], [0.03, 0.45]], [[0.16, 0.6], [0.56, 0]]], I: [[[0, 0], [0, 1]]],
}
const text = (s: string): { paths: Pt[][]; width: number } => { let x = 0; const paths: Pt[][] = []; for (const c of s) { if (c === ' ') { x += 0.45; continue } const g = CAPS[c]; paths.push(...g.map((q) => q.map(([u, v]): Pt => [x + u + v * 0.22, v]))); x += Math.max(...g.flat().map((q) => q[0])) + 0.24 } return { paths, width: x - 0.24 } }

const HALL: P2[] = [[-61.3, 37.2], [-50.9, 31.1], [-30.4, 66.8], [-40.7, 72.8]], HIGH: P2[] = [[-31.4, 42.9], [-22.2, 37.2], [-20, 38], [-10.4, 55.2], [-21, 61.3]], KITBOX: P2[] = [[-42.6, 23.7], [-33.9, 19.5], [-26.6, 28.4], [-22.2, 37.2], [-31.4, 42.9]], DOGBOX: P2[] = [[-20, 38], [-19.2, 34.8], [-0.8, 38.6], [-0.9, 42.6], [-5, 57], [-10.4, 55.2]], SHOP: P2[] = [[-10, 36.2], [8.3, 32.7], [9.3, 41.4], [1, 42.9], [-0.9, 42.6]]
const LOWROOF: P2[] = [[-58.6, 34.4], [-61.6, 29.2], [-54.8, 25.2], [-57.1, 21.2], [-48.2, 16], [-46.8, 16.7], [-44.9, 17.7], [-42.6, 23.7], [-31.4, 42.9], [-21, 61.3], [-33.2, 68.8], [-50.9, 31.1]]
const flat = (p: Part, P: P2[], z: number, up = true) => { for (const t of clip(P as Pt[])) poly(p, t.map(([x, y]): V3 => [x, y, z]), up ? UP : [0, 0, -1]) }
function station(K: Kit) {
  const fine = K.fine, g = 30, wallsOf = (p: Part, P: P2[], z1: number) => walls(p, P, Z(g), Z(z1))
  const lip = (p: Part, P: P2[], z: number) => { if (!fine) return; const n = P.length, area = P.reduce((s, a, i) => s + a[0] * P[(i + 1) % n][1] - P[(i + 1) % n][0] * a[1], 0), inn = P.map((b, i): P2 => { const a = P[(i + n - 1) % n], c = P[(i + 1) % n], u = unit([b[0] - a[0], b[1] - a[1], 0]), v = unit([c[0] - b[0], c[1] - b[1], 0]), m = unit([-(u[1] + v[1]), u[0] + v[0], 0]), k = (0.35 * Math.sign(area)) / Math.max(0.5, m[0] * -u[1] + m[1] * u[0]); return [b[0] + m[0] * k, b[1] + m[1] * k] }); walls(p, inn, Z(z - 0.4), Z(z), false); P.forEach((a, i) => { const j = (i + 1) % n; poly(p, [[a[0], a[1], Z(z)], [P[j][0], P[j][1], Z(z)], [inn[j][0], inn[j][1], Z(z)], [inn[i][0], inn[i][1], Z(z)]], UP) }) }
  wallsOf(K.wood, HALL, 42); flat(K.pale, HALL, Z(fine ? 41.6 : 42)); lip(K.wood, HALL, 42)
  wallsOf(K.wood, LOWROOF, 35.6); flat(K.pale, LOWROOF, Z(35.6))
  openWalls(K.wood, K.dark, HIGH, Z(g), Z(41.3), F.slice(80, 110)); flat(K.pale, HIGH, Z(fine ? 40.9 : 41.3)); lip(K.wood, HIGH, 41.3)
  wallsOf(K.wood, DOGBOX, 40.1); flat(K.pale, DOGBOX, Z(40.1))
  wallsOf(K.wood, SHOP.slice(1), 40); walls(K.wood, SHOP.slice(0, 2), Z(g), Z(41.8)); flat(K.pale, SHOP, Z(39))
  // The end of the building is the box of the "Dash & Dodge Mega Coaster Kit"; the trains run in through its open front.
  { const [a, b] = KITBOX, L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], out: V3 = [t[1], -t[0], 0], q = (u: number, w: number, z: number): V3 => [a[0] + t[0] * u + out[0] * w, a[1] + t[1] * u + out[1] * w, Z(z)], x0 = 0.5, x1 = 7.9, z0 = 34, z1 = 38.4, D = -7
    walls(K.purple, KITBOX.slice(1), Z(g), Z(40.6)); flat(K.pale, KITBOX, Z(40.6))
    for (const [u, v, y, z] of [[0, x0, g, 40.6], [x1, L, g, 40.6], [x0, x1, g, z0], [x0, x1, z1, 40.6]]) poly(K.purple, [q(u, 0, y), q(v, 0, y), q(v, 0, z), q(u, 0, z)], out)
    poly(K.dark, [q(x0, D, z0), q(x1, D, z0), q(x1, D, z1), q(x0, D, z1)], out); poly(K.pale, [q(x0, 0, z1), q(x1, 0, z1), q(x1, D, z1), q(x0, D, z1)], [0, 0, -1]); poly(K.blue, [q(x0, 0, z0), q(x1, 0, z0), q(x1, D, z0), q(x0, D, z0)], UP)
    for (const [u, s] of [[x0, 1], [x1, -1]]) poly(K.purple, [q(u, 0, z0), q(u, D, z0), q(u, D, z1), q(u, 0, z1)], mul(t, s))
    const e = text('DASH&DODGE'), k = 6.6 / e.width
    if (fine) { cutout(K.red, [[0.6, 38.75], [7.9, 38.6], [8.7, 39.2], [8.2, 40.35], [1.6, 40.4], [0.9, 40], [1.2, 39.5]], (u, v, w) => q(u, w + 0.04, v), 0); strokes(K.pale, e.paths, { width: 0.27, depth: 0.03, flat: true, place: (u, v, w) => q(1.05 + u * k, 0.07 + w, 39.35 + v * 0.8) }); const m = text('MEGA COASTER KIT'), j = 5.2 / m.width; strokes(K.pale, m.paths, { width: 0.2, depth: 0.03, flat: true, place: (u, v, w) => q(2.2 + u * j, 0.07 + w, 38.78 + v * 0.36) }) }
    else { poly(K.red, [q(1, 0.06, 38.9), q(8, 0.06, 38.8), q(8.2, 0.06, 40.2), q(1.2, 0.06, 40.2)], out) } }
  // Slinky himself, drawn along the toy's own box over the entrance to the queue.
  { const [a, b] = SHOP, L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], out: V3 = [t[1], -t[0], 0], P = (u: number, v: number, w: number): V3 => [a[0] + t[0] * u + out[0] * (w + 0.05), a[1] + t[1] * u + out[1] * (w + 0.05), Z(34.5) + v]
    const door: Pt[] = Array.from({ length: 9 }, (_, i): Pt => [9.4 - 4.1 * Math.cos((i / 8) * Math.PI), 1.7 + 1.2 * Math.sin((i / 8) * Math.PI)]); cutout(K.dark, [[5.3, 0], [13.5, 0], ...door.reverse()], P, 0)
    const round = (x: number, y: number, r: number, s: number, m = 10): Pt[] => Array.from({ length: m }, (_, i): Pt => [x + r * Math.cos((i / m) * 2 * Math.PI), y + s * Math.sin((i / m) * 2 * Math.PI)])
    cutout(K.dog, round(4.4, 4.6, 1.15, 1.05, fine ? 14 : 7), P, 0.02); cutout(K.dog, round(14.6, 4.3, 1.35, 1.1, fine ? 14 : 7), P, 0.02)
    if (fine) { for (let i = 0; i < 13; i++) strokes(K.blue, [[...round(5.4 + i * 0.66, 4.5, 0.42, 1.1, 9), [5.4 + i * 0.66 + 0.42, 4.5]]], { width: 0.09, depth: 0.03, flat: true, place: P }); cutout(K.dog, round(2.5, 5.7, 0.85, 0.75, 12), P, 0.03); cutout(K.red, [[3.2, 6.3], [4.2, 6], [4.4, 5], [3.8, 4.7], [3.2, 5.4]], P, 0.04); cutout(K.pale, round(2.2, 6, 0.27, 0.33), P, 0.05); cutout(K.dark, round(2.1, 5.95, 0.1, 0.12, 6), P, 0.06); cutout(K.dark, round(0.95, 5.6, 0.25, 0.18, 8), P, 0.05); cutout(K.yellow, [[2.6, 5.4], [1.1, 5.75], [0.8, 5.4], [1.4, 5], [2.4, 4.9]], P, 0.04); cutout(K.yellow, [[15.4, 3.6], [16.6, 2.9], [17.3, 3.3], [17, 3.9], [15.8, 4.3]], P, 0.04) } else cutout(K.blue, [[5.3, 3.7], [13.4, 3.5], [13.4, 5.4], [5.3, 5.5]], P, 0.02) }
}
/** Wheezy sings beside the final brakes, before an open song book, with the counting toy on a cube next to him. */
function finale(K: Kit) {
  const fine = K.fine, a: At = { x: -35.6, y: 16.2, deg: 10 }, [U, V] = dirs(a)
  // The two pages, open towards the brakes and the south.
  for (const [u0, v0, u1, v1] of [[-2.1, 0.9, 0.4, 1.7], [0.4, 1.7, 2.1, -0.6]]) { const A = put(a, u0, v0, Z(30.2)), B = put(a, u1, v1, Z(30.2)), t = unit(sub(B, A)), n = cross(t, UP), h = Z(39.7) - Z(30.2); slab(K.pale, add(mul(add(A, B), 0.5), [0, 0, h / 2]), mul(sub(B, A), 0.5), mul(n, 0.12), [0, 0, h / 2], 'd') }
  block(K.orange, a, [-1.9, 0.9, 30.2, 36], 1.5); block(K.yellow, { ...a, x: a.x + V[0] * 0.3, y: a.y + V[1] * 0.3 }, [-2.3, 1.6, 39.7, 40.1], 2.6, true)
  for (const [k, c] of [[-1.35, 'green'], [-0.4, 'yellow'], [0.55, 'red']] as [number, Key][]) { const b = { ...a, x: a.x + U[0] * k, y: a.y + U[1] * k }; block(K.wood, b, [-0.4, 0.4, 36, 36.8], 0.8); if (fine) block(K[c], b, [-0.3, 0.3, 36.1, 36.7], 0.86) }
  { const c = put(a, -0.1, 0.05, Z(37.75)), f = unit(add(mul(V, -0.85), mul(U, -0.5))), l = cross(UP, f), m = fine ? 10 : 5
    ball(K.dark, c, mul(f, 0.62), mul(l, 0.66), [0, 0, 0.95], m, fine ? 8 : 3); ball(K.pale, add(c, add(mul(f, 0.17), [0, 0, -0.08])), mul(f, 0.52), mul(l, 0.5), [0, 0, 0.72], m, fine ? 7 : 3); ball(K.dark, add(c, [0, 0, 0.95]), mul(f, 0.42), mul(l, 0.42), [0, 0, 0.45], m, fine ? 7 : 3)
    ball(K.yellow, add(c, add(mul(f, 0.5), [0, 0, 0.82])), mul(f, 0.3), mul(l, 0.2), [0, 0, 0.12], 6, 3)
    for (const s of [1, -1]) tube(K.dark, [add(c, add(mul(l, s * 0.55), [0, 0, 0.45])), add(c, add(mul(l, s * 0.95), add(mul(f, s < 0 ? 0.5 : 0), [0, 0, s < 0 ? 0.25 : -0.3])))], [0.17, 0.06], fine ? 6 : 3, true)
    if (fine) { for (const s of [1, -1]) { ball(K.pale, add(c, add(mul(f, 0.36), add(mul(l, s * 0.15), [0, 0, 1.08]))), mul(f, 0.08), mul(l, 0.12), [0, 0, 0.15], 6, 4); ball(K.dark, add(c, add(mul(f, 0.43), add(mul(l, s * 0.13), [0, 0, 1.06]))), mul(f, 0.03), mul(l, 0.05), [0, 0, 0.06], 5, 3); poly(K.red, [add(c, add(mul(f, 0.63), [0, 0, 0.35])), add(c, add(mul(f, 0.62), add(mul(l, s * 0.24), [0, 0, 0.47]))), add(c, add(mul(f, 0.62), add(mul(l, s * 0.24), [0, 0, 0.23])))], f) } const h = add(c, add(mul(l, -0.95), add(mul(f, 0.55), [0, 0, 0.3]))); tube(K.pale, [add(h, [0, 0, -0.4]), add(h, [0, 0, 0.15])], [0.06, 0.09], 6); ball(K.red, add(h, [0, 0, 0.25]), mul(f, 0.15), mul(l, 0.15), [0, 0, 0.15], 7, 5) } }
  // The counting toy, on a puzzle cube and a green block.
  { const b: At = { x: -33.3, y: 13.2, deg: 14 }, [, W] = dirs(b), face = (u: number, z: number, w: number) => add(put(b, u, 0, Z(z)), mul(W, -w))
    block(K.green, b, [-0.95, 0.95, 30.2, 34.4], 1.9); block(K.dark, b, [-0.95, 0.95, 34.4, 36.3], 1.9)
    if (fine) { const C: Key[] = ['orange', 'green', 'red', 'yellow', 'blue', 'glow', 'red', 'blue', 'green']; for (let i = 0; i < 9; i++) { const u = -0.9 + (i % 3) * 0.6, z = 34.45 + Math.floor(i / 3) * 0.6; poly(K[C[i]], [face(u + 0.04, z + 0.04, 0.97), face(u + 0.56, z + 0.04, 0.97), face(u + 0.56, z + 0.56, 0.97), face(u + 0.04, z + 0.56, 0.97)], mul(W, -1)) } }
    block(K.yellow, b, [-1.3, 1.3, 36.3, 38.5], 0.8, true); poly(K.blue, [face(-1.05, 36.5, 0.42), face(1.05, 36.5, 0.42), face(0.95, 38.3, 0.42), face(-0.95, 38.3, 0.42)], mul(W, -1))
    if (fine) { poly(K.dark, [face(-0.85, 37.75, 0.45), face(0.85, 37.75, 0.45), face(0.85, 38.15, 0.45), face(-0.85, 38.15, 0.45)], mul(W, -1)); for (let i = 0; i < 3; i++) poly(K.pale, [face(-0.85, 36.7 + i * 0.32, 0.45), face(0.85, 36.7 + i * 0.32, 0.45), face(0.85, 36.94 + i * 0.32, 0.45), face(-0.85, 36.94 + i * 0.32, 0.45)], mul(W, -1)); tube(K.red, [face(-1, 38.45, 0), face(-0.8, 39.1, 0), face(0.8, 39.1, 0), face(1, 38.45, 0)], [0.13, 0.13, 0.13, 0.13], 6) } }
  // The blue gate over the final brakes.
  { const f = fr(815), b: At = { x: f.p[0], y: f.p[1], deg: (Math.atan2(f.left[1], f.left[0]) * 180) / Math.PI }
    for (const s of [1, -1]) { const A = put(b, s * 3, 0, Z(30.1)), B = put(b, s * 2.35, 0, Z(38.9)), [L, T] = dirs(b); slab(K.blue, mul(add(A, B), 0.5), mul(sub(B, A), 0.5), mul(L, 0.4), mul(T, 0.75), 'a'); if (fine) for (const e of [1, -1]) slab(K.blue, put(b, s * 2.75, e * 0.85, Z(36.6)), mul(L, 0.3), mul(T, 0.2), [0, 0, 0.5]) }
    block(K.blue, b, [-2.8, 2.8, 38.7, 39.9], 1.5, true); gable(K.blue, b, [-2.8, 2.8, 39.9, 40.8], 1.5); drum(K.red, b, 0, 0.32, 40.55, 41.2, fine); if (fine) for (const e of [1, -1]) { const [, T] = dirs(b); poly(K.orange, [[-1.6, 38.95], [1.6, 38.95], [1.6, 39.7], [-1.6, 39.7]].map(([u, z]) => add(put(b, u, 0, Z(z)), mul(T, e * 0.78))), mul(T, e)) } }
}

// ------------------------------------------ the entrance over the launch ----
/** The outlines of DASH and its board, traced from the ride's logo (units of the drawing, y down). */
const BOARD: Pt[] = [[153.2, 47.1], [212.9, 44.6], [275, 40.7], [282.4, 49.5], [273.9, 80.2], [155.2, 87.6], [143.4, 77.7]]
const FLAME: Pt[] = [[270.3, 47.6], [260.7, 49.4], [257.8, 48.1], [248.4, 49.6], [236.9, 48.9], [230.8, 50.6], [225, 54.2], [222.3, 50.6], [208.7, 50.2], [205.5, 52.7], [195.9, 54.5], [183, 51.4], [164.2, 52.2], [161.1, 55.7], [156.8, 56], [154.2, 60.4], [155.8, 64.1], [151.7, 64.5], [149.3, 69], [151.8, 72.3], [150.5, 76.7], [154.1, 80.7], [166.9, 81], [180.9, 79.8], [190.3, 77.1], [193.6, 79.2], [269, 73.8], [274.5, 52.7]]
const DASH: Pt[][] = [
  holed([[177.1, 54.7], [165.2, 55.5], [153.6, 76.1], [163.1, 76.3], [172.3, 75.9], [182, 74.4], [190.5, 71.3], [196, 66.2], [197.1, 61.9], [195.8, 58.7], [192.5, 56.6], [187.9, 55.4]], [[177.9, 60.2], [181.7, 61], [182.2, 63.4], [179, 67.6], [176.7, 69], [170.9, 70.4], [176.5, 60.3]]),
  holed([[220.2, 53.1], [209.4, 53.6], [192, 74.4], [201.8, 74], [202.7, 72.7], [211.4, 72.3], [211.6, 73.6], [223.2, 73.1], [221.2, 63.2]], [[209.9, 63.9], [210.5, 68.3], [206.2, 68.5]]),
  [[226, 67], [223.8, 73.1], [232.5, 73], [237, 72.2], [240.9, 70.8], [243.2, 68.3], [243.9, 65.5], [243.4, 63.4], [239.9, 59.4], [239.8, 58.2], [241.3, 57.2], [244.7, 57.2], [246.5, 52], [238.4, 52.2], [234.3, 53], [230.7, 54.6], [228.5, 57.3], [228.4, 59.2], [229.3, 60.8], [233.2, 64.9], [233.2, 66], [232.2, 67.1], [230.7, 67.5]],
  [[250, 51.9], [244.3, 72.2], [252.2, 71.9], [254.3, 64], [258.9, 64], [256.9, 71.7], [265.1, 71.3], [270.4, 51], [262.7, 51.3], [260.8, 58.3], [256.2, 58.3], [258, 51.5]],
]
/** The crayoned words, the middle of each stroke, from the same drawing. */
const SLINKY: Pt[][] = [
  [[15.6, 29], [12, 26.6], [6.5, 26.6], [3.2, 29.6], [3, 34.5], [6.6, 39.2], [12, 41], [19, 42.2], [24.6, 45], [27, 49], [26.2, 53.4], [22, 57.2], [15.4, 59.4], [7.5, 58.8]], [[28.2, 17.4], [32.6, 33.4], [38.2, 52.8]], [[43.4, 27], [45, 38], [47.6, 49.6]], [[39.2, 17.6], [40.4, 18.6]],
  [[53, 21.6], [57, 32], [61.4, 44]], [[54.4, 26], [58.6, 20.2], [64.6, 18.8], [68.4, 24.4], [75, 37.6]], [[70.4, 3.4], [76.8, 19], [84.2, 36]], [[84.8, 10.4], [77.4, 19.6], [92.6, 27.6]], [[94.2, 7.4], [100, 14.2], [105, 19.4]], [[107.8, 6.4], [108.2, 18], [104.8, 29.6], [96.4, 37.4]],
]
const DOG: Pt[][] = [
  [[67, 51.4], [71.4, 66], [76.8, 82.6], [85.6, 73.4], [90, 62], [84.2, 53.4], [75.6, 49.4], [67, 51.4]], [[103, 48.6], [98.4, 51.4], [96.2, 58], [98.4, 64.8], [103.4, 67], [108.4, 63.6], [110, 57.4], [108, 51.4], [103, 48.6]],
  [[121, 40.8], [116.4, 43], [115, 48.4], [117, 53.6], [121, 55], [125.4, 52], [126.6, 47.2], [125, 42.6], [121, 40.8]], [[127.6, 37.4], [131, 50], [134.4, 64], [134, 74.4], [128, 78.6], [120.4, 77], [117, 74]],
]
function entrance(K: Kit) {
  const fine = K.fine, o = fr(471), e2 = unit([-o.t[0], -o.t[1], 0]), e1: V3 = [e2[1], -e2[0], 0], P = (u: number, v: number, z: number): V3 => [o.p[0] + e1[0] * u + e2[0] * v, o.p[1] + e1[1] * u + e2[1] * v, Z(z)]
  const TOP = 34.45, v1 = 4.05, v0 = -3.85, G = 30.1, open = 2.6, end = 7.2
  // The terrace of the queue on its retaining wall, and the path that bridges the launch.
  const ring: P2[] = [[-33.8, 19.4], [-26.5, 14.6], [-13.5, 13.1], ...([[-6.5, v0], [-open, v0], [-open, v1], [-3, v1]] as P2[]).map(([u, v]): P2 => { const q = P(u, v, 0); return [q[0], q[1]] }), [13.6, 24.5], [13.3, 44.2], [-1.6, 57.1], [-7.7, 61.2], [-11, 55.6], [-20, 38.4], [-26.6, 28.2]]
  walls(K.wood, ring, Z(G), Z(TOP)); flat(K.wood, ring, Z(TOP))
  const quad = (p: Part, A: [number, number, number][], n: V3) => poly(p, A.map(([u, v, z]) => P(u, v, z)), n)
  quad(K.wood, [[-open, v0, TOP], [open, v0, TOP], [open, v1, TOP], [-open, v1, TOP]], UP); quad(K.dark, [[-open, v0, 33.95], [open, v0, 33.95], [open, v1, 33.95], [-open, v1, 33.95]], [0, 0, -1])
  for (const [v, s] of [[v0, -1], [v1, 1]]) quad(K.blue, [[-open, v, 33.95], [open, v, 33.95], [open, v, TOP], [-open, v, TOP]], mul(e2, s))
  { const a: P2[] = ([[open, v0], [end, v0], [end, v1], [open, v1]] as P2[]).map(([u, v]): P2 => { const q = P(u, v, 0); return [q[0], q[1]] }); walls(K.wood, a, Z(G), Z(TOP)); flat(K.wood, a, Z(TOP)) }
  // Toy blocks for parapets, a blue rail along them.
  const C: Key[] = ['yellow', 'red', 'blue', 'green', 'orange', 'wood'], n = fine ? 9 : 4
  for (const [k, v] of [v0, v1].entries()) for (let i = 0; i < n; i++) { const w = (end + 5.4) / n, c = P(-5.5 + (i + 0.5) * w, v, 0); block(K[C[(i * 5 + k * 2) % 6]], { x: c[0], y: c[1], deg: (Math.atan2(e1[1], e1[0]) * 180) / Math.PI }, [-w / 2, w / 2, TOP - (Math.abs(-5.5 + (i + 0.5) * w) < open ? 0.4 : 1.2), TOP + 0.95], 0.7, true) }
  // Two lengths of the coaster's own track stand across the path as a gateway; the front one carries the sign.
  const piece = (u: number, a: number, b: number, z: number): TrackFrame[] => Array.from({ length: 14 }, (_, i) => ({ p: P(u, a + ((b - a) * i) / 13, z), t: e2, left: mul(e1, -1), up: UP, s: ((b - a) * i) / 13 }))
  for (const [u, a, b] of [[4.35, -4.3, 4.6], [0.6, -4, 4.3]]) {
    const T = piece(u, a, b, 40.05); if (fine) truss(K.red, T, false, 1.7); else for (const s of [0, 1]) slab(K.red, P(u, (a + b) / 2, 39.95 - s * 1.05), mul(e2, (b - a) / 2), mul(e1, s ? 0.2 : 0.55), [0, 0, 0.12])
    for (const v of [v0 + 0.1, v1 - 0.1]) { const wood = u > 4 && v < 0, q = (z: number) => P(u, v, z); tube(wood ? K.blue : K.yellow, [q(TOP), q(39)], [0.27, 0.27], fine ? 8 : 4); if (fine && !wood) tube(K.orange, [q(38.3), q(39)], [0.33, 0.33], 8, 'both') }
  }
  // The post on the left is a giant Tinkertoy: spools, sticks and a big wheel.
  { const q = (du: number, dv: number, z: number) => P(4.35 + du, v0 + 0.1 + dv, z), m = fine ? 14 : 7
    tube(K.wood, [q(0.1, 0, 37.2), q(0.1, 0, 39.6)], [0.42, 0.42], fine ? 10 : 5, 'both'); tube(K.wood, [q(0.62, 0, 41.9), q(0.12, 0, 41.9)], [1.05, 1.05], m, 'both'); tube(K.orange, [q(0.35, 0, 39.6), q(0.35, 0, 41)], [0.18, 0.18], fine ? 6 : 3)
    if (fine) { tube(K.dark, [q(0.6, 0, 41.9), q(0.64, 0, 41.9)], [0.17, 0.17], 8, true); tube(K.wood, [q(1.05, 0, 40.3), q(-0.4, 0, 40.05)], [0.36, 0.36], 9, 'both'); tube(K.dark, [q(1.05, 0, 40.3), q(1.07, 0, 40.3)], [0.18, 0.18], 7, true); tube(K.blue, [q(0.35, -0.2, 42.8), q(0.35, -1, 44.1)], [0.15, 0.15], 6); tube(K.wood, [q(0.35, -1.7, 43.75), q(0.35, -0.35, 44.55)], [0.3, 0.3], 8, 'both'); tube(K.green, [q(0.6, 0.1, 38.1), q(1.0, 0.1, 38.1)], [0.17, 0.17], 7, true) }
    const b = P(4.7, v0 + 0.15, 0), a: At = { x: b[0], y: b[1], deg: (Math.atan2(e2[1], e2[0]) * 180) / Math.PI }; block(K.green, a, [-0.2, 1, TOP, 36.2], 1.1); block(K.yellow, a, [-1.2, -0.2, TOP, 36.2], 1.1); gable(K.red, a, [-1.1, 1, 36.2, 37.1], 1) }
  // The sign: a torn sheet of notepaper with the crayoned name, and DASH taped over its corner. It faces the plaza.
  const X = 4.35 + 0.72, tilt = 0.055, at = (u0: number, z0: number, s: number, x: number) => (u: number, v: number, w: number): V3 => { const a = u * s, b = v * s; return P(x + w, u0 + a * Math.cos(tilt) - b * Math.sin(tilt), z0 + a * Math.sin(tilt) + b * Math.cos(tilt)) }
  const paper = at(-1.55, 39.5, 1, X), holes = fine ? 9 : 0, edge: Pt[] = [[4.35, -0.05], [4.35, 1.9], [4.15, 2.25], [0, 2.3]]
  for (let i = 0; i < holes; i++) { const y = 2.2 - i * 0.245; edge.push([0, y - 0.07], [0.13, y - 0.09], [0.13, y - 0.17], [0, y - 0.19]) }
  edge.push([0, 0], [1.2, 0.07], [2.4, 0]); cutout(K.pale, edge, paper, 0.08, 0)
  // Letters run left to right for someone on the plaza, that is along the truss from south-west to north-east.
  const S = 0.0228, crayon = (u: number, v: number, w: number) => paper(0.36 + u * S, 2.2 - v * S * 0.98, 0.09 + w), cut = (Q: Pt[][]) => (fine ? Q : Q.map((q) => q.filter((_, i) => i % 2 === 0 || i === q.length - 1)))
  if (fine) for (let i = 0; i < 6; i++) poly(K.blue, [paper(0.2, 0.32 + i * 0.31, 0.085), paper(4.2, 0.32 + i * 0.31, 0.085), paper(4.2, 0.335 + i * 0.31, 0.085), paper(0.2, 0.335 + i * 0.31, 0.085)], e1)
  strokes(K.red, cut(SLINKY), { width: fine ? 5.2 : 6.4, depth: 0.02, flat: true, place: crayon }); strokes(K.blue, cut(DOG), { width: fine ? 5.2 : 6.4, depth: 0.02, flat: true, place: crayon })
  // His crayoned head and ears at the paper's right.
  if (fine) {
    const o = (x: number, y: number, a: number, c: number, turn = 0): Pt[] => Array.from({ length: 10 }, (_, i): Pt => { const g = (i / 10) * 2 * Math.PI, p = a * Math.cos(g), q = c * Math.sin(g); return [x + p * Math.cos(turn) - q * Math.sin(turn), y + p * Math.sin(turn) + q * Math.cos(turn)] })
    cutout(K.red, o(3.36, 2, 0.24, 0.1, 2.1), paper, 0.1); cutout(K.red, o(3.18, 1.78, 0.26, 0.1, 2.9), paper, 0.1); cutout(K.dog, o(3.55, 1.68, 0.23, 0.2), paper, 0.11); cutout(K.dog, [[3.62, 1.84], [4.1, 1.8], [4.14, 1.7], [3.95, 1.6], [3.62, 1.5]], paper, 0.105); cutout(K.dark, o(4.12, 1.76, 0.06, 0.05), paper, 0.12)
    cutout(K.pale, o(3.6, 1.76, 0.07, 0.08), paper, 0.12); cutout(K.dark, o(3.61, 1.75, 0.03, 0.035), paper, 0.125); cutout(K.dog, [[3.55, 1.4], [3.95, 1.42], [4.02, 1.02], [3.62, 0.98]], paper, 0.1); cutout(K.green, [[3.52, 1.46], [3.74, 1.48], [3.74, 1.4], [3.52, 1.38]], paper, 0.115)
  }
  const D = 0.0158, sign = (u: number, v: number, w: number): V3 => at(1.55, 38.75, 1, X + 0.12)((u - 143.4) * D, (87.6 - v) * D * 1.05, w)
  cutout(K.blue, BOARD, sign, 0.09, 0); cutout(K.red, fine ? FLAME : [[156, 54], [224, 50], [272, 49], [270, 74], [192, 78], [152, 80]], sign, 0.1)
  if (fine) { for (const g of DASH) cutout(K.yellow, g, sign, 0.12); cutout(K.wood, [[176, 24], [220, 20], [224, 47], [180, 50]], sign, 0.13, 0.02) } else for (const g of [[[153.6, 76.1], [165.2, 55.5], [187.9, 55.4], [197.1, 61.9], [190.5, 71.3], [172.3, 75.9]], [[192, 74.4], [209.4, 53.6], [220.2, 53.1], [223.2, 73.1]], DASH[2].filter((_, i) => i % 2 === 0), DASH[3]] as Pt[][]) cutout(K.yellow, g, sign, 0.12)
  // The queue's own tags: a dog's medal and a toy wristwatch.
  if (fine) { tube(K.yellow, [P(X, -1.15, 38.1), P(X + 0.12, -1.15, 38.1)], [0.62, 0.62], 16, true); tube(K.yellow, [P(X, -1.15, 38.85), P(X + 0.1, -1.15, 38.85)], [0.2, 0.2], 8, true); cutout(K.dark, [[-0.35, -0.32], [0.35, -0.32], [0.35, -0.02], [-0.35, -0.02]], (u, v, w) => P(X + 0.13 + w, -1.15 + u, 38.1 + v), 0.01); cutout(K.blue, [[-0.4, -1], [0.4, -1], [0.5, -0.7], [0.72, -0.55], [0.72, 0.45], [0.5, 0.65], [-0.5, 0.65], [-0.72, 0.45], [-0.72, -0.55], [-0.5, -0.7]], (u, v, w) => P(X + 0.1 + w, 2.3 + u, 38.05 + v), 0.12, 0); cutout(K.lime, [[-0.5, -0.4], [0.5, -0.4], [0.5, 0.35], [-0.5, 0.35]], (u, v, w) => P(X + 0.23 + w, 2.3 + u, 38.05 + v), 0.01) }
}
/** The queue's sunshade of 2019, coloured triangles on thin posts; its plan is from the aerial, which leans it about a metre. */
function shade(K: Kit) {
  const fine = K.fine, z = 38.4, q = (x: number, y: number): V3 => [x / 8 - 80 + 0.9, 95 - y / 8 + 0.6, Z(z) + 0.35 * Math.sin(x * 0.05) * Math.cos(y * 0.04)]
  const T: [Key, number[]][] = [
    ['yellow', [470, 482, 515, 480, 505, 506]], ['blue', [470, 482, 505, 506, 462, 520]], ['green', [515, 480, 552, 540, 505, 506]], ['red', [460, 520, 505, 506, 520, 528]], ['yellow', [548, 486, 590, 484, 602, 512, 562, 516]], ['blue', [562, 516, 602, 512, 608, 528, 572, 532]], ['blue', [516, 508, 550, 540, 548, 558, 526, 528]],
    ['yellow', [436, 545, 494, 522, 496, 545, 472, 570]], ['green', [494, 522, 528, 528, 496, 545]], ['red', [528, 528, 546, 560, 504, 556]], ['blue', [434, 548, 472, 570, 486, 595, 436, 580]], ['red', [472, 570, 524, 560, 530, 608, 486, 595]], ['green', [524, 562, 548, 572, 505, 604]], ['yellow', [530, 575, 580, 575, 548, 598]], ['blue', [548, 598, 580, 575, 594, 606]], ['red', [580, 575, 598, 560, 598, 604]],
    ['yellow', [538, 532, 575, 535, 560, 566, 534, 565]], ['green', [575, 535, 600, 552, 562, 566]], ['red', [578, 530, 611, 530, 602, 552]],
  ]
  for (const [c, v] of T) { const P: V3[] = []; for (let i = 0; i < v.length; i += 2) P.push(q(v[i], v[i + 1])); poly(K[c], P, UP, true) }
  if (fine) for (const [x, y] of [[470, 486], [512, 484], [505, 508], [548, 540], [594, 488], [570, 530], [608, 528], [440, 548], [436, 578], [474, 568], [522, 566], [528, 604], [594, 602], [578, 576]]) { const t = q(x, y); tube(x % 4 ? K.orange : K.red, [[t[0], t[1], Z(34.4)], t], [0.09, 0.09], 5) }
}

// --------------------------------------------------------------- train ----
const PITCH = 2.72
/** Slinky Dog: his head and paws, four cars of two rows wrapped in the coil, and the last car, one row, with his back paws and the spring of a tail. */
function dogTrain(): CarParts[] {
  const make = (draw: (k: Record<'dog' | 'pale' | 'dark' | 'red' | 'wood' | 'green', Part>) => void): CarParts => { const k = { dog: new Part(), pale: new Part(), dark: new Part(), red: new Part(), wood: new Part(), green: new Part() }; draw(k); return (Object.keys(k) as (keyof typeof k)[]).filter((c) => k[c].triangles).map((c) => ({ part: k[c], material: { ...COLOUR[c], floodlight: undefined } })) }
  const X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0], C = 1.02
  const chassis = (p: Part, a: number, b: number, wheels: number[]) => { slab(p, [(a + b) / 2, 0, 0.24], [(b - a) / 2, 0, 0], [0, 0.34, 0], [0, 0, 0.13]); for (const x of wheels) for (const s of [1, -1]) { slab(p, [x, s * 0.66, 0.08], [0.42, 0, 0], [0, 0.11, 0], [0, 0, 0.2]); slab(p, [x, s * 0.66, -0.24], [0.26, 0, 0], [0, 0.09, 0], [0, 0, 0.09]) } }
  /** A length of the barrel: the arc from `g0` to `g1` (degrees from the left side, over the top), closed at the ends where `cap`. */
  const shell = (p: Part, x0: number, x1: number, r0: number, r1: number, g0: number, g1: number, n: number, cap = '', both = false) => {
    const q = (x: number, r: number, k: number): V3 => { const g = ((g0 + ((g1 - g0) * k) / n) * Math.PI) / 180; return [x, Math.cos(g) * r, C + Math.sin(g) * r * 0.96] }, m = (k: number, s = 1): V3 => { const g = ((g0 + ((g1 - g0) * k) / n) * Math.PI) / 180; return [0, s * Math.cos(g), s * Math.sin(g)] }
    for (let k = 0; k < n; k++) for (const s of both ? [1, -1] : [1]) { p.tri(q(x0, r0, k), q(x0, r0, k + 1), q(x1, r1, k + 1), undefined, undefined, undefined, [m(k, s), m(k + 1, s), m(k + 1, s)]); p.tri(q(x0, r0, k), q(x1, r1, k + 1), q(x1, r1, k), undefined, undefined, undefined, [m(k, s), m(k + 1, s), m(k, s)]) }
    if (cap.includes('f')) poly(p, Array.from({ length: n + 1 }, (_, k) => q(x1, r1, k)), X); if (cap.includes('b')) poly(p, Array.from({ length: n + 1 }, (_, k) => q(x0, r0, k)), mul(X, -1))
  }
  /** One turn of the spring over the car: a flat grey hoop. */
  const hoop = (p: Part, x: number, r = 0.93) => { const n = 8, q = (k: number, e: number, w: number): V3 => { const g = ((-22 + (224 * k) / n) * Math.PI) / 180; return [x + w, Math.cos(g) * (r + e), C + Math.sin(g) * (r + e)] }; for (let k = 0; k < n; k++) { const m = sub(mul(add(q(k, 0, 0), q(k + 1, 0, 0)), 0.5), [x, 0, C]); poly(p, [q(k, 0.05, -0.06), q(k + 1, 0.05, -0.06), q(k + 1, 0.05, 0.06), q(k, 0.05, 0.06)], m); poly(p, [q(k, -0.05, 0), q(k + 1, -0.05, 0), q(k + 1, 0.05, 0.06), q(k, 0.05, 0.06)], X); poly(p, [q(k, -0.05, 0), q(k + 1, -0.05, 0), q(k + 1, 0.05, -0.06), q(k, 0.05, -0.06)], mul(X, -1)) } }
  const seat = (k: { red: Part }, x: number) => { slab(k.red, [x, 0, 0.78], [0.3, 0, 0], [0, 0.6, 0], [0, 0, 0.08], 'd'); slab(k.red, [x - 0.3, 0, 1.12], [0.07, 0, 0], [0, 0.6, 0], [0, 0, 0.36], 'dA') }
  const car = make((k) => {
    chassis(k.dark, -1.3, 1.3, [1.05])
    shell(k.dog, -1.22, 1.22, 0.8, 0.8, 176, 364, 8, '', true)
    // Three humps with the openings of the two rows between them.
    shell(k.dog, 0.92, 1.22, 0.8, 0.62, 0, 180, 6, 'fb'); shell(k.dog, -0.22, 0.12, 0.8, 0.8, 0, 180, 6, 'fb'); shell(k.dog, -1.22, -0.86, 0.68, 0.8, 0, 180, 6, 'fb')
    seat(k, 0.45); seat(k, -0.52); for (const x of [1.02, 0.02, -1.02]) hoop(k.pale, x)
  })
  const paw = (k: { wood: Part }, x: number, s: number, z: number, d: V3, r = 1) => { const l = unit(d); ball(k.wood, add([x, s * 0.72, z], mul(l, 0.1)), mul(l, 0.4 * r), mul(Y, 0.24 * r), mul(unit(cross(l, Y)), 0.17 * r), 8, 5); for (const e of [-1, 0, 1]) ball(k.wood, add([x, s * 0.72 + e * 0.15 * r, z], mul(l, 0.46 * r)), mul(l, 0.15 * r), mul(Y, 0.1 * r), mul(unit(cross(l, Y)), 0.13 * r), 6, 4) }
  const head = make((k) => {
    chassis(k.dark, -1.3, 1.6, [1.05, -0.9]); for (const x of [-1.12, -0.85, -0.58]) hoop(k.pale, x, 0.88)
    ball(k.dog, [0.05, 0, 1], mul(X, 0.95), mul(Y, 0.66), [0, 0, 0.62], 12, 8); ball(k.green, [0.72, 0, 1.38], [0.2, 0, 0.16], mul(Y, 0.46), [-0.12, 0, 0.18], 10, 5)
    ball(k.dog, [0.85, 0, 1.92], mul(X, 0.56), mul(Y, 0.55), [0, 0, 0.58], 14, 9)
    // The long muzzle, its nose and the open mouth.
    ball(k.wood, [1.42, 0, 1.78], [0.62, 0, -0.1], mul(Y, 0.34), [0.04, 0, 0.2], 12, 7); ball(k.red, [1.34, 0, 1.6], [0.44, 0, -0.06], mul(Y, 0.28), [0, 0, 0.12], 8, 5); ball(k.wood, [1.24, 0, 1.46], [0.46, 0, -0.04], mul(Y, 0.27), [0, 0, 0.1], 9, 5); ball(k.dark, [1.98, 0, 1.8], mul(X, 0.13), mul(Y, 0.17), [0, 0, 0.12], 9, 6)
    for (const s of [1, -1]) {
      ball(k.pale, [1.18, s * 0.2, 2.12], [0.13, s * 0.04, 0], [-0.05, 0.17, 0], [-0.05, 0, 0.23], 9, 7); ball(k.dark, [1.31, s * 0.17, 2.1], mul(X, 0.04), mul(Y, 0.055), [0, 0, 0.08], 7, 5)
      // Ears hang from the crown and stream back; front paws reach out over the wheels.
      const E: V3[] = [[0.72, s * 0.4, 2.38], [0.5, s * 0.6, 2.36], [0.15, s * 0.72, 2.02], [-0.25, s * 0.76, 1.72], [-0.45, s * 0.74, 1.74]], w = [0.08, 0.14, 0.26, 0.28, 0.08]
      for (let i = 0; i < 4; i++) { const a = E[i], b = E[i + 1], u = (q: V3, r: number, e: number): V3 => [q[0] + r * 0.45 * e, q[1], q[2] + r * 0.9 * e], n: V3 = [0, s, 0.25]; poly(k.red, [u(a, w[i], 1), u(a, w[i], -1), u(b, w[i + 1], -1), u(b, w[i + 1], 1)], n, true) }
      tube(k.red, [[0.15, s * 0.58, 1.05], [0.5, s * 0.72, 0.86], [0.86, s * 0.72, 0.98]], [0.16, 0.16, 0.14], 7); paw(k, 1.05, s, 1.08, [1, 0, 0.45])
    }
  })
  const tail = make((k) => {
    chassis(k.dark, -0.9, 1.3, [1.05, -0.6]); shell(k.dog, 0.1, 1.22, 0.8, 0.8, 176, 364, 8, '', true); shell(k.dog, 0.92, 1.22, 0.8, 0.62, 0, 180, 6, 'fb'); seat(k, 0.45); hoop(k.pale, 1.02); for (const x of [0, -0.2, -0.4]) hoop(k.pale, x, 0.88)
    ball(k.dog, [-0.35, 0, 1.04], mul(X, 0.88), mul(Y, 0.78), [0, 0, 0.76], 12, 8)
    for (const s of [1, -1]) { ball(k.dog, [-0.75, s * 0.62, 0.72], mul(X, 0.36), mul(Y, 0.2), [0, 0, 0.24], 8, 5); tube(k.red, [[-0.95, s * 0.68, 0.62], [-1.25, s * 0.72, 0.52]], [0.13, 0.12], 7); paw(k, -1.3, s, 0.55, [-1, 0, 0.12], 1.05) }
    // The tail: a thin spring with a brown tip.
    const T = Array.from({ length: 25 }, (_, i): V3 => { const u = i / 24, g = u * 2 * Math.PI * 5; return [-0.92 - 0.42 * Math.sin(u * 1.4), Math.cos(g) * 0.09, 1.5 + u * 0.72 + Math.sin(g) * 0.05] }); tube(k.pale, T, T.map(() => 0.032), 3); ball(k.red, [-1.36, 0, 2.34], mul(X, 0.12), mul(Y, 0.12), [0, 0, 0.18], 8, 6)
  })
  return [head, car, car, car, car, tail]
}
function run(raise: number): GlbOptions {
  // One lap laid out as an open line, from 12 m before the train's place in the station to 12 m past it.
  const START = 22, A = (START - 12) * 2, line = [...F.slice(A), ...F.slice(0, (START + 12) * 2 + 1)]
  let s = 0
  const L = line.map((f, i) => { if (i) s += Math.hypot(...sub(f.p, line[i - 1].p)); return { ...f, s } }), at = (m: number) => L[Math.round((m - START + 12) * 2)].s, HOLD = at(490.2)
  const ride: Journey = {
    legs: [
      // Out of the station, the rolling first launch, home as far as the first ring.
      { F: L, from: at(START), runs: [{ to: at(56), speed: 2.5 }, { to: at(84), speed: 4 }, { to: at(118), speed: 14.3, by: 2.8 }, { to: at(440) }, { to: at(462), speed: 3, by: 4 }, { to: HOLD, speed: 3 }], hold: 1.5 },
      // Slinky winds himself up: a short roll back.
      { F: L, runs: [{ to: HOLD - 1.6, speed: 1.4, by: 1.5 }], hold: 1.8 },
      { F: L, runs: [{ to: at(536), speed: 17.7, by: 3.55 }, { to: at(793) }, { to: at(812), speed: 3, by: 5 }, { to: at(N / 2 + START), speed: 2.5 }], hold: 0 },
    ],
    losses: [0.008, 0.0009], dwell: 7,
  }
  const t = train(L, dogTrain(), ride, { pitch: PITCH, base: 2.1, off: 0.06, twist: 1.6, raise, name: 'Slinky Dog' })
  console.log(t.report); const { report: _, ...rest } = t; return rest
}

// --------------------------------------------------------------- build ----
export function build(fine: boolean) {
  const K = kit(fine)
  if (fine) truss(K.red, F, true); else band(K.red, F, 17)
  supports(K); launches(K); towers(K); figures(K); station(K); finale(K); entrance(K); shade(K)
  const keys = (Object.keys(COLOUR) as Key[]).filter((c) => (fine || !LOW[c]) && K[c].triangles)
  const low: Partial<Record<Key, MaterialSpec>> = { lime: { ...COLOUR.lime, name: 'neon-lantern-slinky-lime' } }
  return keys.map((c) => ({ part: K[c], material: (!fine && low[c]) || COLOUR[c] }))
}
if (import.meta.main) {
  const only = process.argv[2], crest = (a: number, b: number) => { let i = a * 2; for (let k = i; k < b * 2; k++) if (F[k].p[2] > F[i].p[2]) i = k; return i }
  report(F, crest(140, 180), 440 * 2, [0.008, 0.0009]); report(F, crest(540, 570), 793 * 2, [0.008, 0.0009])
  for (const fine of [false, true]) {
    if (only && (only === 'detail') !== fine) continue
    const parts = build(fine), name = 'Slinky Dog Dash', glb = writeGlb(name, parts, { height: 16.7, trackLength: 851, source: 'generators/wdw-slinky-dog-dash.ts' }, fine ? run(0) : undefined)
    const file = `../models/wdw-slinky-dog-dash${fine ? '.detail' : ''}.glb`
    await Bun.write(new URL(file, import.meta.url), glb)
    console.log(file, parts.reduce((s, q) => s + q.part.triangles, 0), 'triangles', (glb.length / 1024).toFixed(0), 'KB', parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', '))
  }
}
