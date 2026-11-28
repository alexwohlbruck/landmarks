/**
 * The Wooden Roller Coaster ("The Coaster"), Playland, Hastings Park,
 * Vancouver (1958; Carl Phare and Walker LeRoy): procedural, CC0-1.0.
 * bun generators/van-playland-wooden-coaster.ts   (REPORT=1 for the element table and energy check)
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The park frame's
 * origin is the placement anchor, lon -123.035220, lat 49.282371, the area
 * centroid of the ride's OSM outline (way/89353401), and the model's origin
 * is that point too (anchor [0, 0]), on the lowest ground under the track.
 * Built with ./coaster-kit.ts; the timber lattice and the station walls are
 * drawn as sd-giant-dipper.ts draws them (the same code, copied here so each
 * generator stands alone), with bents every 3.4 m and ledgers every 3.4 m
 * of height to keep the file in budget.
 *
 * The ride: a wooden twister / out-and-back in a narrow strip (35 x
 * 150 m) along the west side of Playland. Published (Wikipedia "Wooden
 * Roller Coaster (Playland)", ACE): opened 1958, height 75 ft (22.9 m),
 * drop 67 ft (20.4 m), length 2,840 ft (866 m), 45 mph, chain lift, ACE
 * Coaster Classic and Landmark.
 *
 * Plan: the four OSM roller_coaster=track ways chained in ride order from
 * the station: way/743125013 (out of the station and round the south
 * turn), way/89353429 (bridge: the lift north up the west side, the top
 * turnaround, the first drop south down the east side), way/89353387 (the
 * second circuit) and way/89353376 (tunnel: back into the station); 791 m
 * in plan against 866 m of track (the climbs and drops make up the rest).
 * The station is way/89353424 (building=roof). The ways aren't oneway; the
 * direction is the one that puts the long straight (119 m) up the west side
 * straight out of the station, the only stretch long enough for a 23 m chain
 * lift, with the first drop following at the north end.
 *
 * Profile, polyline s (m) and heights above the ground: lift s 50-163 to the
 * published 22.9 m crest; the top turnaround falling to 20.5; the first drop
 * on the east side to 2.5 m (67 ft, published); then the hills and the
 * turnarounds of the second and third circuits, falling as the energy
 * allows (ESTIMATED, from the photos and the energy check); brakes into the
 * station. City of Vancouver 2009 footprints carry no row for the ride (an
 * open structure).
 *
 * Photos (EVIDENCE):
 *   "Wooden Roller Coaster.jpg", Ruth Hartnup (Commons), CC BY 2.0: the lift
 *     and the south fan beside it; the unpainted timber.
 *   "TheCoasterPlayland.JPG", ThePointblank (Commons), CC BY-SA 3.0: the lift
 *     and the fan from the midway.
 *   "Parks - Hastings Park - Giant Dipper Roller Coaster", SqueakyMarmot
 *     (Flickr 131038938), CC BY-SA 2.0: the first drop and the station.
 *   "coaster", tiffa130 (Flickr 3841956930), CC BY 2.0: the whole ride
 *     side-on from the east, the hills and turnarounds.
 * Look-only: Vancouver Public Library historic photos 44439A and 44440
 *   ("Roller coaster", no known restrictions but no stated licence).
 *
 * Ground: Mapterhorn (tools/terrain.ts), 2.5 m grid, about 2.5 m higher at the
 * south (station) end than at the north turnaround.
 *
 * Night: no lights are drawn; no open night photo shows bulb strings or
 * floodlighting on this ride.
 */
import { buildCoaster, type CoasterKit } from './coaster-kit'
import { Part, type MaterialSpec, type V3 } from './mesh'

const CHAIN: [number, number][] = [
  [9.8, -58.9], [10.1, -62.6], [8.4, -67.2], [6.2, -69.9], [3.6, -71.6], [-0.0, -73.0], [-3.9, -73.1], [-8.1, -71.7], [-11.6, -69.3], [-14.1, -65.7], [-14.7, -61.3], [-14.7, -54.9], [-15.2, 64.5], [-13.9, 69.2], [-10.2, 73.6], [-6.8, 75.6], [-1.7, 76.1], [3.8, 74.9], [9.4, 71.1], [12.2, 63.5], [13.2, 52.4], [12.9, -17.0], [12.2, -22.5], [9.4, -28.4], [5.1, -31.3], [-0.0, -32.1], [-4.7, -31.4], [-9.2, -28.8], [-11.5, -24.6], [-11.9, -18.0], [-12.5, -0.1], [-12.1, 18.0], [-11.5, 41.4], [-11.3, 61.5], [-10.3, 68.3], [-6.6, 71.1], [-1.8, 73.1], [3.7, 71.6], [7.2, 69.1], [9.6, 63.2], [9.2, 56.3], [3.1, 37.9], [0.5, 29.6], [0.2, 24.7], [3.2, 13.3], [5.9, 2.5], [8.9, -13.6], [9.9, -19.5], [7.7, -25.5], [4.5, -28.2], [0.6, -29.7], [-3.4, -29.3], [-7.4, -25.0], [-8.0, -22.4], [-8.6, -18.5], [-8.4, -11.7], [-8.6, 2.0], [-8.9, 37.0], [-8.9, 50.9], [-8.8, 56.1], [-8.7, 64.4], [-7.4, 67.2], [-4.9, 69.5], [-1.9, 70.5], [1.3, 70.3], [4.2, 68.7], [6.8, 63.7], [6.4, 58.1], [1.2, 40.2], [-6.0, 20.8], [-6.2, 17.2], [-5.6, 11.5], [-2.1, -6.7], [0.2, -19.1], [4.5, -36.3], [9.4, -57.2],
]
const STATION: [number, number][] = [[-0.3, -37.4], [4.5, -36.3], [8.9, -35.3], [14.1, -58.0], [9.8, -58.9], [4.9, -60.1]]
// Mapterhorn ground (metres above the lowest point in the grid, 34.4 m in the
// map's datum), 2.5 m apart: rows south to north from y = -80, columns x = -30…30.
const GROUND = [
  [4.3, 4.2, 4.1, 4, 3.9, 3.8, 3.8, 3.8, 3.7, 3.7, 3.6, 3.5, 3.5, 3.5, 3.4, 3.4, 3.3, 3.2, 3.2, 3.2, 3.1, 2.8, 2.1, 1.5, 1.4],
  [4.1, 4, 3.9, 3.9, 3.8, 3.8, 3.7, 3.7, 3.6, 3.4, 3.3, 3.2, 3.3, 3.4, 3.4, 3.4, 3.3, 3.2, 3.2, 3.2, 3.2, 2.8, 2.1, 1.5, 1.4],
  [3.9, 3.9, 3.8, 3.8, 3.7, 3.7, 3.6, 3.3, 3, 2.7, 2.7, 2.7, 2.8, 3.1, 3.2, 3.3, 3.3, 3.2, 3.2, 3.2, 3.2, 2.8, 2, 1.6, 1.4],
  [3.8, 3.8, 3.7, 3.7, 3.6, 3.6, 3.3, 2.7, 2.3, 2.2, 2.3, 2.4, 2.5, 2.7, 2.9, 3, 3.2, 3.2, 3.2, 3.2, 3.2, 2.7, 2, 1.6, 1.5],
  [3.7, 3.7, 3.6, 3.6, 3.6, 3.4, 2.6, 2, 2, 2.3, 2.6, 2.6, 2.5, 2.5, 2.5, 2.7, 3, 3.2, 3.2, 3.2, 3.2, 2.7, 2, 1.6, 1.5],
  [3.7, 3.6, 3.6, 3.5, 3.5, 2.9, 2.1, 2, 2.4, 2.8, 3, 3, 2.8, 2.6, 2.3, 2.4, 2.8, 3.2, 3.2, 3.2, 3.2, 2.7, 2, 1.6, 1.5],
  [3.6, 3.5, 3.5, 3.5, 3.3, 2.5, 1.9, 2.3, 2.9, 3.1, 3.3, 3.2, 3.1, 2.8, 2.4, 2.2, 2.6, 3, 3.2, 3.2, 3.2, 2.7, 2, 1.6, 1.5],
  [3.5, 3.5, 3.4, 3.4, 3.2, 2.3, 1.9, 2.6, 3.1, 3.3, 3.4, 3.3, 3.3, 3, 2.6, 2.2, 2.4, 2.9, 3.2, 3.2, 3.2, 2.7, 2, 1.6, 1.4],
  [3.4, 3.4, 3.4, 3.4, 3.1, 2.3, 2.1, 2.7, 3.1, 3.3, 3.4, 3.4, 3.3, 3.1, 2.7, 2.4, 2.5, 3, 3.2, 3.2, 3.2, 2.7, 2, 1.5, 1.4],
  [3.3, 3.3, 3.3, 3.3, 3.1, 2.4, 2.2, 2.7, 3.2, 3.3, 3.4, 3.4, 3.3, 3.1, 2.8, 2.7, 2.8, 3.1, 3.2, 3.2, 3.2, 2.7, 2, 1.5, 1.4],
  [3.2, 3.3, 3.3, 3.2, 3, 2.5, 2.3, 2.8, 3.2, 3.3, 3.4, 3.3, 3.2, 3.1, 3, 3, 3.1, 3.2, 3.2, 3.2, 3.1, 2.7, 1.9, 1.4, 1.3],
  [3.2, 3.2, 3.2, 3.2, 3, 2.6, 2.5, 2.9, 3.2, 3.3, 3.3, 3.3, 3.2, 3.1, 3.1, 3.1, 3.2, 3.2, 3.2, 3.2, 3.1, 2.6, 1.8, 1.2, 1.1],
  [3.1, 3.2, 3.1, 3.1, 3, 2.8, 2.7, 3, 3.2, 3.3, 3.3, 3.2, 3.1, 3.1, 3.1, 3.2, 3.2, 3.2, 3.2, 3.2, 3.1, 2.6, 1.6, 0.9, 0.7],
  [3.1, 3.1, 3.1, 3.1, 3, 2.9, 2.9, 3.1, 3.2, 3.2, 3.2, 3.2, 3.1, 3.1, 3.1, 3.2, 3.2, 3.2, 3.2, 3.2, 3.1, 2.6, 1.6, 0.7, 0.4],
  [3, 3, 3, 3.1, 3.1, 3.1, 3, 3.1, 3.2, 3.2, 3.2, 3.1, 3.1, 3.1, 3.1, 3.2, 3.2, 3.2, 3.2, 3.2, 3.1, 2.6, 1.6, 0.6, 0.2],
  [3, 3, 3, 3.1, 3.1, 3.1, 3.1, 3.2, 3.2, 3.2, 3.1, 3.1, 3, 3.1, 3.1, 3.2, 3.2, 3.2, 3.2, 3.1, 3.1, 2.6, 1.6, 0.6, 0.2],
  [3, 3, 3.1, 3.1, 3.1, 3.1, 3.1, 3.2, 3.2, 3.2, 3.1, 3.1, 3, 3.1, 3.1, 3.2, 3.2, 3.1, 3.1, 3.1, 3, 2.6, 1.5, 0.5, 0.2],
  [3, 3, 3.1, 3.1, 3, 3.1, 3.2, 3.2, 3.2, 3.2, 3.1, 3.1, 3, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3, 2.6, 1.5, 0.5, 0.2],
  [3, 3, 3, 3, 3, 3.1, 3.1, 3.2, 3.2, 3.1, 3.1, 3, 3, 3, 3.1, 3.1, 3.1, 3.1, 3.1, 3, 3, 2.5, 1.5, 0.5, 0.2],
  [2.9, 2.9, 3, 3, 3, 3, 3.1, 3.1, 3.1, 3, 3, 3, 3, 2.9, 3, 3, 3, 3, 3, 3, 3, 2.5, 1.5, 0.5, 0.2],
  [2.9, 2.9, 2.9, 2.9, 2.9, 3, 3.1, 3.1, 3.1, 3, 3, 3, 2.9, 2.9, 3, 3, 3, 3, 3, 3, 2.9, 2.5, 1.5, 0.5, 0.2],
  [2.8, 2.8, 2.8, 2.8, 2.8, 2.9, 3, 3, 3, 3, 3, 3, 2.9, 2.9, 2.9, 2.9, 3, 3, 3, 3, 2.9, 2.5, 1.5, 0.5, 0.2],
  [2.7, 2.7, 2.8, 2.8, 2.8, 2.9, 3, 2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 2.9, 2.5, 1.5, 0.5, 0.2],
  [2.7, 2.7, 2.7, 2.7, 2.8, 2.8, 2.9, 2.8, 2.8, 2.9, 2.9, 2.9, 2.9, 2.8, 2.8, 2.8, 2.8, 2.8, 2.9, 2.9, 2.8, 2.5, 1.5, 0.5, 0.2],
  [2.6, 2.7, 2.7, 2.7, 2.7, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.7, 2.7, 2.7, 2.8, 2.8, 2.8, 2.8, 2.4, 1.4, 0.5, 0.2],
  [2.6, 2.6, 2.6, 2.6, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.6, 2.6, 2.7, 2.7, 2.8, 2.8, 2.8, 2.4, 1.4, 0.5, 0.2],
  [2.5, 2.5, 2.5, 2.5, 2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.6, 2.7, 2.7, 2.7, 2.4, 1.4, 0.5, 0.2],
  [2.5, 2.5, 2.5, 2.5, 2.5, 2.6, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.6, 2.6, 2.7, 2.6, 2.3, 1.4, 0.5, 0.2],
  [2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.4, 2.4, 2.4, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.6, 2.6, 2.6, 2.3, 1.4, 0.5, 0.2],
  [2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.4, 2.4, 2.4, 2.4, 2.4, 2.5, 2.5, 2.5, 2.4, 2.5, 2.5, 2.5, 2.6, 2.6, 2.2, 1.4, 0.5, 0.2],
  [2.4, 2.5, 2.5, 2.5, 2.5, 2.5, 2.4, 2.3, 2.3, 2.3, 2.3, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.5, 2.5, 2.5, 2.2, 1.4, 0.5, 0.2],
  [2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.3, 2.3, 2.2, 2.2, 2.3, 2.3, 2.3, 2.3, 2.3, 2.4, 2.4, 2.5, 2.5, 2.5, 2.2, 1.4, 0.5, 0.2],
  [2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.3, 2.2, 2.2, 2.2, 2.2, 2.2, 2.3, 2.3, 2.3, 2.3, 2.3, 2.3, 2.4, 2.4, 2.4, 2.2, 1.4, 0.5, 0.2],
  [2.4, 2.4, 2.4, 2.4, 2.4, 2.3, 2.2, 2.2, 2.1, 2.1, 2.2, 2.2, 2.2, 2.2, 2.2, 2.2, 2.2, 2.3, 2.3, 2.4, 2.4, 2.1, 1.3, 0.5, 0.2],
  [2.3, 2.3, 2.4, 2.3, 2.3, 2.2, 2.2, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1, 2.2, 2.3, 2.3, 2.3, 2.1, 1.3, 0.5, 0.2],
  [2.3, 2.3, 2.3, 2.3, 2.2, 2.2, 2.1, 2.1, 2.1, 2.1, 2, 2, 2, 2, 2, 2.1, 2.1, 2.1, 2.2, 2.3, 2.3, 2, 1.2, 0.4, 0.2],
  [2.2, 2.2, 2.2, 2.2, 2.2, 2.1, 2.1, 2, 2, 2, 2, 1.9, 1.9, 1.9, 2, 2, 2.1, 2.1, 2.2, 2.2, 2.2, 1.8, 1, 0.3, 0.2],
  [2.2, 2.2, 2.2, 2.2, 2.1, 2.1, 2, 1.9, 1.9, 1.9, 1.9, 1.9, 1.9, 1.9, 2, 2, 2, 2.1, 2.2, 2.2, 2.1, 1.7, 0.8, 0.2, 0.2],
  [2.1, 2.1, 2.1, 2.1, 2, 2, 1.9, 1.8, 1.8, 1.8, 1.8, 1.9, 1.9, 1.9, 1.9, 2, 2, 2.1, 2.1, 2.2, 2, 1.6, 0.7, 0.2, 0.2],
  [2, 2, 2, 2, 2, 1.9, 1.8, 1.7, 1.7, 1.7, 1.7, 1.8, 1.8, 1.8, 1.9, 1.9, 2, 2, 2.1, 2.1, 2, 1.5, 0.7, 0.2, 0.2],
  [2, 2, 2, 2, 1.9, 1.8, 1.7, 1.7, 1.6, 1.7, 1.7, 1.7, 1.7, 1.8, 1.8, 1.9, 1.9, 1.9, 2, 2, 2, 1.5, 0.7, 0.3, 0.2],
  [1.9, 1.9, 1.9, 1.9, 1.8, 1.7, 1.6, 1.6, 1.5, 1.6, 1.6, 1.6, 1.7, 1.7, 1.8, 1.8, 1.8, 1.9, 2, 2, 2, 1.6, 0.9, 0.4, 0.2],
  [1.9, 1.9, 1.8, 1.8, 1.8, 1.7, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.6, 1.7, 1.7, 1.7, 1.7, 1.8, 1.9, 2, 2, 1.7, 1.1, 0.5, 0.2],
  [1.8, 1.8, 1.8, 1.7, 1.7, 1.6, 1.4, 1.4, 1.4, 1.5, 1.5, 1.5, 1.6, 1.6, 1.7, 1.7, 1.7, 1.7, 1.8, 1.9, 2, 1.8, 1.3, 0.5, 0.1],
  [1.8, 1.8, 1.7, 1.7, 1.6, 1.5, 1.4, 1.4, 1.4, 1.4, 1.5, 1.5, 1.5, 1.6, 1.6, 1.6, 1.6, 1.7, 1.8, 1.9, 1.9, 1.8, 1.2, 0.5, 0.1],
  [1.7, 1.7, 1.7, 1.6, 1.6, 1.5, 1.4, 1.4, 1.4, 1.4, 1.4, 1.5, 1.5, 1.6, 1.6, 1.6, 1.6, 1.7, 1.7, 1.8, 1.9, 1.8, 1.2, 0.5, 0.2],
  [1.7, 1.6, 1.6, 1.6, 1.5, 1.4, 1.3, 1.3, 1.3, 1.4, 1.4, 1.4, 1.5, 1.5, 1.5, 1.6, 1.6, 1.6, 1.7, 1.8, 1.8, 1.7, 1.3, 0.6, 0.3],
  [1.6, 1.6, 1.6, 1.6, 1.5, 1.4, 1.3, 1.2, 1.3, 1.3, 1.4, 1.4, 1.4, 1.5, 1.5, 1.5, 1.6, 1.6, 1.7, 1.8, 1.8, 1.7, 1.2, 0.6, 0.4],
  [1.6, 1.5, 1.5, 1.5, 1.4, 1.3, 1.2, 1.2, 1.2, 1.2, 1.3, 1.4, 1.4, 1.4, 1.5, 1.5, 1.6, 1.6, 1.7, 1.7, 1.7, 1.6, 1.2, 0.5, 0.4],
  [1.5, 1.5, 1.5, 1.5, 1.4, 1.2, 1.1, 1.1, 1.1, 1.1, 1.2, 1.3, 1.4, 1.4, 1.4, 1.5, 1.5, 1.6, 1.6, 1.7, 1.7, 1.5, 1.1, 0.5, 0.3],
  [1.5, 1.5, 1.5, 1.4, 1.4, 1.2, 1, 1, 1, 1.1, 1.1, 1.2, 1.3, 1.3, 1.4, 1.4, 1.5, 1.5, 1.6, 1.7, 1.6, 1.4, 1, 0.5, 0.3],
  [1.5, 1.4, 1.4, 1.4, 1.3, 1.1, 1, 1, 1, 1, 1.1, 1.2, 1.2, 1.3, 1.3, 1.4, 1.4, 1.5, 1.5, 1.6, 1.6, 1.4, 1, 0.7, 0.5],
  [1.4, 1.4, 1.4, 1.3, 1.2, 1.1, 1, 0.9, 0.9, 1, 1.1, 1.1, 1.2, 1.2, 1.3, 1.3, 1.3, 1.4, 1.5, 1.5, 1.5, 1.3, 1, 0.9, 0.7],
  [1.4, 1.4, 1.4, 1.3, 1.2, 1.1, 1, 0.9, 0.9, 0.9, 1, 1.1, 1.1, 1.1, 1.2, 1.2, 1.2, 1.3, 1.4, 1.5, 1.4, 1.3, 1.1, 1, 0.9],
  [1.3, 1.3, 1.3, 1.2, 1.2, 1.1, 1, 0.9, 0.9, 0.9, 1, 1, 1.1, 1.1, 1.1, 1.1, 1.2, 1.3, 1.4, 1.4, 1.4, 1.2, 1.1, 1.1, 0.9],
  [1.3, 1.3, 1.2, 1.2, 1.1, 1, 1, 0.9, 0.9, 0.9, 1, 1, 1, 1, 1, 1, 1.1, 1.2, 1.3, 1.4, 1.3, 1.2, 1.1, 1.1, 0.9],
  [1.2, 1.2, 1.2, 1.2, 1.1, 1, 1, 0.9, 0.9, 0.9, 0.9, 1, 1, 1, 1, 1, 1, 1.2, 1.3, 1.3, 1.3, 1.2, 1.1, 1.1, 0.9],
  [1.2, 1.2, 1.1, 1.1, 1, 1, 1, 0.9, 0.9, 0.9, 0.9, 1, 1, 1, 1, 1, 1, 1.1, 1.2, 1.2, 1.2, 1.1, 1.1, 1.1, 1],
  [1.1, 1.1, 1.1, 1, 1, 1, 1, 1, 0.9, 0.9, 0.9, 0.9, 1, 1, 0.9, 0.9, 1, 1.1, 1.2, 1.2, 1.1, 1.1, 1, 1.1, 1.1],
  [1.1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 1, 1.1, 1.1, 1.1, 1.1, 1, 1, 1.1, 1.2],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 1, 1, 1, 1, 1, 1, 1, 1.1, 1.2],
  [1, 1, 1, 1, 1, 0.9, 0.9, 1, 1, 1, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 1, 1, 0.9, 0.9, 0.9, 0.9, 1, 1.2],
  [0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 1, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.8, 0.8, 0.8, 1, 1.2],
  [0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 1, 0.9, 0.9, 0.9, 0.9, 0.9, 0.8, 0.8, 0.8, 0.8, 0.7, 0.7, 0.7, 0.9, 1.1],
  [0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.8, 0.8, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.8, 0.8, 0.8, 0.7, 0.7, 0.6, 0.6, 0.6, 0.8, 1],
  [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.7, 0.7, 0.7, 0.6, 0.6, 0.5, 0.5, 0.6, 0.8],
  [0.8, 0.8, 0.8, 0.8, 0.8, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.6, 0.6, 0.5, 0.4, 0.4, 0.4, 0.4, 0.5],
  [0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.6, 0.6, 0.6, 0.7, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.5, 0.5, 0.4, 0.4, 0.3, 0.3, 0.3, 0.2],
  [0.7, 0.7, 0.7, 0.6, 0.6, 0.6, 0.6, 0.5, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.5, 0.5, 0.5, 0.4, 0.4, 0.3, 0.2, 0.2, 0.2, 0],
]
const STATION_ROOF = 5.5
// The timber is unpainted and weathered grey-brown in every photo (the
// brief's "white" was corrected from them), pulled to the palette's lightness.
const WHITE: MaterialSpec = { name: 'coaster-timber', color: 0xb4a994, roughness: 0.9, doubleSided: true }
const BENT = 3.4, LEVEL = 3.4, POST_W = 0.75, LEDGER_H = 0.65, BRACE_W = 0.45
const LATTICE = new Part()
function lattice(kit: CoasterKit, length: number) {
  const p = LATTICE
  const D = kit.track.DEPTH
  // Dense centreline for "what is under me".
  const probe: { s: number; x: number; y: number; z: number }[] = []
  for (let s = 0; s < length; s += 1) { const q = kit.at(s); probe.push({ s, x: q.p[0], y: q.p[1], z: q.p[2] }) }
  type B = { x: number; y: number; n: [number, number]; t: [number, number]; top: number; floor: number }
  const bents: B[] = []
  for (let s = 0; s < length; s += BENT) {
    const q = kit.at(s)
    const ln = Math.hypot(q.left[0], q.left[1]) || 1, n: [number, number] = [q.left[0] / ln, q.left[1] / ln]
    const tl = Math.hypot(q.t[0], q.t[1]) || 1, t: [number, number] = [q.t[0] / tl, q.t[1] / tl]
    // The deck's underside where it is lowest across a banked track.
    const top = q.p[2] - D - Math.abs(q.left[2]) * kit.track.W / 2 + 0.1
    let floor = kit.ground(q.p[0], q.p[1])
    for (const o of probe) {
      const ds = Math.abs(o.s - s)
      if (Math.min(ds, length - ds) < 10 || o.z > top - 1.5) continue
      if (Math.hypot(o.x - q.p[0], o.y - q.p[1]) < kit.track.W * 0.7) floor = Math.max(floor, o.z)
    }
    bents.push({ x: q.p[0], y: q.p[1], n, t, top, floor })
  }
  /** A flat board in the wall plane through (x, y) with normal n: corners as [along, z] pairs from a and b. */
  const board = (n: [number, number], q: V3[]) => {
    // One face: the material is double-sided, so it shows from both sides.
    const N: V3 = [n[0], n[1], 0]
    p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [N, N, N])
    p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [N, N, N])
  }
  let tris = 0
  for (const b of bents) {
    if (b.top - b.floor < 0.6) continue
    const h = POST_W / 2
    board(b.n, [[b.x - b.t[0] * h, b.y - b.t[1] * h, b.floor], [b.x + b.t[0] * h, b.y + b.t[1] * h, b.floor], [b.x + b.t[0] * h, b.y + b.t[1] * h, b.top], [b.x - b.t[0] * h, b.y - b.t[1] * h, b.top]])
    tris += 2
  }
  for (let k = 0; k < bents.length; k++) {
    const a = bents[k], b = bents[(k + 1) % bents.length]
    if (Math.hypot(b.x - a.x, b.y - a.y) > BENT * 1.6) continue
    const n: [number, number] = [(a.n[0] + b.n[0]) / 2, (a.n[1] + b.n[1]) / 2]
    const lo = Math.max(a.floor, b.floor), hi = Math.min(a.top, b.top)
    const levels: number[] = []
    for (let z = Math.ceil((lo + 1.2) / LEVEL) * LEVEL; z < hi - 0.9; z += LEVEL) levels.push(z)
    // Ledgers.
    for (const z of levels) {
      board(n, [[a.x, a.y, z - LEDGER_H / 2], [b.x, b.y, z - LEDGER_H / 2], [b.x, b.y, z + LEDGER_H / 2], [a.x, a.y, z + LEDGER_H / 2]])
      tris += 2
    }
    // Braces in the bays between the floor, the ledgers and the deck.
    const marks = [lo + 0.2, ...levels, hi - 0.2]
    for (let i = 0; i + 1 < marks.length; i++) {
      const z0 = marks[i], z1 = marks[i + 1]
      if (z1 - z0 < 1.6) continue
      const up = (k + i) % 2 === 0
      const A: V3 = [a.x, a.y, up ? z0 : z1], Bv: V3 = [b.x, b.y, up ? z1 : z0]
      // Offset perpendicular to the brace, in the wall plane.
      const dx = Bv[0] - A[0], dy = Bv[1] - A[1], dz = Bv[2] - A[2], L = Math.hypot(dx, dy, dz) || 1
      const hor = Math.hypot(dx, dy) || 1
      const w = BRACE_W / 2, ox = (-dz / L) * (dx / hor) * w, oy = (-dz / L) * (dy / hor) * w, oz = (hor / L) * w
      board(n, [[A[0] - ox, A[1] - oy, A[2] - oz], [Bv[0] - ox, Bv[1] - oy, Bv[2] - oz], [Bv[0] + ox, Bv[1] + oy, Bv[2] + oz], [A[0] + ox, A[1] + oy, A[2] + oz]])
      tris += 2
    }
  }
  // Cross ties: neighbouring stretches of track (side by side on the
  // straights, concentric in the fans) are one structure, tied across by
  // ledgers at the same levels, so the fans read filled as in the photos.
  const done = new Set<string>()
  for (let k = 0; k < bents.length; k += 2) {
    const a = bents[k]
    let best = -1, bd = Infinity
    for (let j = 0; j < bents.length; j++) {
      const dk = Math.abs(j - k), dist = Math.min(dk, bents.length - dk) * BENT
      if (dist < 30) continue
      const d = Math.hypot(bents[j].x - a.x, bents[j].y - a.y)
      if (d > 2.4 && d < 8 && d < bd) { bd = d; best = j }
    }
    if (best < 0) continue
    const key = `${Math.min(k, best) >> 1}-${Math.max(k, best) >> 1}`
    if (done.has(key)) continue
    done.add(key)
    const b = bents[best], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy)
    const n: [number, number] = [-dy / l, dx / l]
    const lo = Math.max(a.floor, b.floor), hi = Math.min(a.top, b.top)
    for (let z = Math.ceil((lo + 1.2) / LEVEL) * LEVEL; z < hi - 0.9; z += LEVEL) {
      board(n, [[a.x, a.y, z - LEDGER_H / 2], [b.x, b.y, z - LEDGER_H / 2], [b.x, b.y, z + LEDGER_H / 2], [a.x, a.y, z + LEDGER_H / 2]])
      tris += 2
    }
  }
  console.log(`lattice: ${tris} triangles`)
}

/**
 * The station's walls: the kit draws its roof slab at roofZ; these are the
 * white walls under it, down to the ground, in the kit's station material.
 */
function stationWalls(kit: CoasterKit, ring: [number, number][], roofZ: number) {
  const p = kit.parts.stone
  const pts = ring.map((q) => kit.toModel(q))
  let area = 0
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1] }
  const r = area > 0 ? pts : [...pts].reverse()
  const z1 = roofZ - 0.9
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const N: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
    const l = Math.hypot(N[0], N[1]) || 1
    const nn: V3 = [N[0] / l, N[1] / l, 0]
    p.tri([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], z1], undefined, undefined, undefined, [nn, nn, nn])
    p.tri([a[0], a[1], 0], [b[0], b[1], z1], [a[0], a[1], z1], undefined, undefined, undefined, [nn, nn, nn])
  }
}

await buildCoaster({
  name: 'Wooden Roller Coaster',
  out: '../models/van-playland-wooden-coaster.glb',
  origin: [-123.03522, 49.282371],
  chain: CHAIN,
  anchor: [0, 0],
  ground: { x0: -30, y0: -80, step: 2.5, rows: GROUND, base: 0 },
  profile: [
    { name: 'station', s: 0, z: 2.4 },
    { name: 'south turn', s: 30, z: 2.4 },
    { name: 'foot of the lift', s: 50, z: 2.2, r: 18 },
    { name: 'lift crest (75 ft)', s: 163, z: 22.9, r: 14 },
    { name: 'top turnaround', s: 200, z: 20.8, r: 16, pitch: 45 },
    { name: 'first drop, foot (67 ft)', s: 250, z: 2.5, r: 24 },
    { name: 'south turnaround', s: 305, z: 15.5 },
    { name: 'valley', s: 355, z: 3.0 },
    { name: 'hill, west side', s: 385, z: 12.0 },
    { name: 'north turnaround', s: 428, z: 13.0 },
    { name: 'valley', s: 470, z: 3.0 },
    { name: 'hill, east side', s: 500, z: 10.0 },
    { name: 'south turnaround', s: 541, z: 10.5 },
    { name: 'valley', s: 590, z: 2.8 },
    { name: 'hill', s: 618, z: 7.5 },
    { name: 'north turnaround', s: 652, z: 7.5 },
    { name: 'valley', s: 690, z: 2.6 },
    { name: 'last hill', s: 715, z: 5.0 },
    { name: 'brakes', s: 745, z: 2.2, r: 16 },
  ],
  lift: [50, 163],
  brakes: [{ from: 745, to: 50, z: 2.4, head: 0.5 }],
  losses: [0.012, 0.0005],
  track: { W: 2.3, RAIL: 0.15, DEPTH: 0.7, SPINE: 2.0 },
  station: { ring: STATION, posts: [], roofZ: STATION_ROOF },
  supportEvery: 1e6,
  supportMinZ: 1e6,
  // Colours from the daylight photos: weathered grey-brown timber, the grey
  // track and its darker fascia, the station's white walls and grey roof.
  colours: {
    deck: ['coaster-deck', 0xa79f92], spine: ['coaster-fascia', 0x8f877a], supports: ['coaster-support', 0xb4a994],
    station: ['coaster-station', 0xf1ece4], stationRoof: ['coaster-roof', 0x8c9196],
  },
  supportR: [0.5, 0.6, 0.7],
  meta: { height: 22.9, trackLength: 866 },
  extras: (kit) => (lattice(kit, 791), stationWalls(kit, STATION, STATION_ROOF), [{ part: LATTICE, material: WHITE }]),
  sampleDeg: 12,
})
