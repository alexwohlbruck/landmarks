/**
 * Flug der Dämonen, Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-flug-der-daemonen.ts
 * Writes models/heidepark-flug-der-daemonen.glb and its .detail.glb.
 *
 * Bolliger & Mabillard wing coaster, opened 29 March 2014. Built with
 * ./coaster-kit.ts (plan, lift and brake profile, the ride as one `path`) and
 * the sweeping and support helpers exported by ./heidepark-krake.ts, which
 * must be merged with or before this file.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at ANCHOR. Height 0 is 71.3 m NHN, 1.1 m under
 * the kit's datum (72.4 m, the lowest ground on the grid) so that every foot
 * is sunk; the ground climbs to about 85 m at the north end. RIDE, HEAD and TAIL are in m NHN.
 *
 * Ride order: station, right turn, lift north, dive drop (half roll, half
 * loop), camelback back south, dip through the timber barn, Immelmann at the
 * road, up under the lift into the corkscrew, climbing left turn at the north
 * end, the Demonic Knot (two corkscrews round the south end), under the
 * brakes, last left turn, brakes, station. Five inversions.
 *
 * Sources
 * - OpenStreetMap (ODbL): track way/529747695 to way/529747704, station
 *   way/583342802, barn way/1422513559, brick house under the lift
 *   way/1422513562, queue hut way/1422513558. way/279477283 is Big Loop's track, not
 *   this ride's. The trace runs up to 4 m off, so the plan is redrawn.
 * - LGLN (2017), DOM1 and DGM1, flown 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : the track's plan and height
 *   about every 4 m, roofs, the heads of the columns.
 * - LGLN (2026), DOP20 aerial, 2026-05-02, CC BY 4.0: plan, roofs, colours.
 * - Published (de.wikipedia.org, "Flug der Dämonen"): 40 m high, 772 m long,
 *   39 m drop, 100 km/h, five inversions.
 *
 * Photos (Wikimedia Commons, category "Flug der Dämonen")
 * - "Flug der Dämonen (28354973062).jpg", "(28187767640)", "(28187848890)",
 *   "(27842949303)", "(28380547421)", "(28354535192)" and the rest of that
 *   set, Martin Lewison, CC BY-SA 2.0, 2016: station front, lift, supports.
 * - "Flug der Dämonen - Heide-Park - Camelback.jpg", Fritz Spitzkohl,
 *   CC BY-SA 3.0 de, 2014: lift head, dive drop, camelback, columns.
 * - "FlugDerDämonenImmelmann.jpg", "FlugDerDämonenImmelmann (1).jpg",
 *   YanCoasterman, CC BY-SA 3.0; "FlugDerDämonenZug.jpg", YanCoasterman,
 *   CC BY-SA 3.0 de; "WingCoasterHeideParkResort.jpg", YanCoasterman, CC BY 3.0.
 * - "Flug der Dämonen Layout.svg", Fritz Spitzkohl, CC BY-SA 3.0: elements.
 *
 * Lettering: the name on the station's front is the ride's sign, so the
 * detail model carries it, traced stroke by stroke from "(28354973062)".
 *
 * Measured: plan and rail heights, roof ridge and eaves, about half of the
 * column positions. Published: height, length. Estimated: the far side of the
 * dive drop's half loop and the Immelmann's (between measured points), the
 * other columns, the roll through each inversion (set from the element types,
 * eased), door and shutter sizes (scaled off the front photo).
 * Track drawn 775 m against 772 m published.
 * Terrain: feet stand at DGM1's ground (`gz`); a dozen beside steep banks are
 * moved 0.3 to 1.6 m to meet the map's coarser ground. `tools/terrain.ts` still
 * lists the underside of the track as floating at the pull-out of the drop
 * (y 246 to 252), the lift foot and the station turn, where it really does run
 * 0.3 to 1 m over the ground.
 *
 * Left out: fences, retaining walls, the net under the Immelmann,
 * and buildings that stand apart: the round half-timbered house with the
 * pointed tower in "(28380547421)", way/129220886, is the walk-through
 * "Dämonen Gruft" and has its own model, heidepark-daemonen-gruft; the slate
 * shelter at the viewpoint under the north turn, way/1422513560; the brick
 * house west of the camelback, way/1422513561; the hall beside the brakes,
 * way/583342800; the round entrance tower in "(28354535192)", not in OSM.
 * Doubts: which way the half roll of the dive drop turns (drawn to the
 * right); the barn is seen only behind the track in one photo, its roof from
 * the height model; the station's north, south and east sides are not
 * photographed: they repeat the front's plaster, shutters and boards, at
 * guessed places; the queue hut is known from OSM and its height only, the
 * queue roof from the 2026 aerial only (height guessed, 3 m).
 *
 * The close-up model moves (STYLE.md, "Animation"): one of the ride's two
 * trains, six cars of one row, two seats out on each side of the rails, runs
 * round the track, empty, at the speed the energy check gives; the paces of the
 * station, the chain and the brakes are estimates. Frame 0 stands in the
 * station. Form and colours are from "Flug der Dämonen (28438034506).jpg",
 * "(28429692666)" and "(28365260352)" (Martin Lewison, 2016),
 * "FlugDerDämonenZug.jpg" and "WingCoasterHeideParkResort.jpg"; about 5 m wide,
 * published; the cars' spacing is scaled off the last of these. The painting of
 * the masks is left out. In the close-up model the supports keep clear of the
 * wings, 2.5 m to either side: most lean or bend their heads on the same feet, two
 * feet stand 1 to 1.4 m off their estimated places, and the walk at the
 * crest ends 6.5 m sooner. The station's doors open on a dark passage.
 *
 * Clearance (estimated): Supports that met the track or a train's way are routed round it.
 */
import { buildCoaster, type CoasterKit, type TrackFrame } from './coaster-kit'
import {
  ORIGIN, add, allFrames, along, catwalk, clear, cutAtDatum, dot, fineTrack, legs, mul, poly, report, reroll, ribbon, slab, terrain, toLonLat, tube, unit, walls,
  type Leg, type P2, measured, nearest,
} from './heidepark-krake'
import { driveThrough } from './coaster-doorway'
import { train, type CarParts } from './coaster-train'
import { strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'

const GROUND = {
  x0: 25, y0: 115, step: 10, base: 0,
  rows: [
    [76.7, 73.3, 73.1, 72.1, 74.1, 75.5, 74.9, 73.5, 73.3, 73.4, 73.4, 73.5, 73.5, 73.7, 73.6, 73.4, 73.2],
    [76.8, 73.3, 72.8, 72.6, 73.2, 73.2, 73.3, 73.4, 73.5, 73.9, 74.3, 74.4, 74.2, 73.9, 73.7, 73.4, 73.2],
    [79.4, 74.2, 73.0, 72.8, 73.2, 73.9, 74.4, 74.9, 75.1, 74.9, 74.8, 74.4, 73.9, 73.7, 73.5, 73.2, 73.2],
    [79.5, 76.9, 75.1, 75.4, 75.9, 75.9, 75.7, 75.5, 75.2, 74.6, 73.9, 73.9, 73.8, 73.7, 73.5, 73.2, 73.0],
    [80.1, 77.0, 76.6, 76.4, 76.3, 75.9, 75.6, 74.4, 73.5, 73.3, 73.5, 73.7, 73.6, 73.4, 73.3, 73.2, 72.9],
    [77.0, 76.9, 76.9, 77.1, 76.7, 75.8, 74.4, 73.1, 72.6, 72.8, 73.4, 73.5, 73.6, 73.5, 73.4, 73.2, 72.9],
    [81.4, 81.2, 77.2, 76.4, 76.9, 76.9, 74.3, 72.8, 72.5, 72.8, 73.5, 73.3, 73.4, 73.4, 73.3, 73.3, 73.2],
    [81.7, 80.9, 77.8, 76.3, 76.1, 75.4, 74.2, 72.6, 72.6, 74.4, 74.2, 73.3, 72.4, 73.1, 73.2, 73.3, 73.4],
    [81.5, 80.5, 79.8, 78.0, 77.2, 76.6, 74.6, 72.5, 72.6, 74.3, 74.3, 74.1, 72.1, 72.2, 72.3, 73.5, 73.7],
    [81.5, 82.9, 80.1, 79.2, 78.8, 77.5, 74.9, 72.4, 73.1, 73.8, 74.2, 74.3, 72.2, 71.8, 71.5, 73.9, 74.1],
    [81.5, 83.3, 82.6, 80.1, 80.0, 78.8, 74.9, 72.6, 72.7, 73.2, 74.3, 74.2, 72.7, 72.5, 71.2, 74.5, 74.8],
    [83.0, 84.1, 83.5, 80.5, 80.1, 80.0, 78.3, 74.8, 72.8, 75.3, 75.3, 74.3, 73.6, 72.5, 73.7, 74.3, 75.5],
    [86.0, 85.2, 84.9, 79.1, 80.0, 80.7, 81.9, 80.4, 81.2, 76.7, 75.4, 74.4, 74.4, 77.2, 77.5, 75.8, 76.0],
    [87.0, 86.1, 85.8, 80.2, 79.2, 83.9, 86.5, 86.6, 86.7, 83.9, 83.7, 74.3, 74.9, 77.5, 77.5, 77.5, 77.0],
    [87.6, 87.1, 82.1, 82.3, 81.0, 84.8, 86.7, 86.7, 86.6, 85.1, 83.6, 81.7, 77.3, 76.6, 75.5, 76.7, 77.8],
    [88.2, 86.3, 84.2, 85.0, 85.0, 86.5, 86.4, 86.5, 86.4, 83.8, 83.6, 78.8, 77.2, 76.8, 76.0, 75.9, 78.7],
    [88.5, 88.1, 87.1, 87.2, 86.5, 86.6, 86.9, 86.6, 85.6, 83.5, 83.5, 79.3, 77.1, 76.3, 75.5, 76.1, 79.3],
  ],
}
const gnd = terrain(GROUND)

/** Station, turn and lift; then the brake run back, with rail heights in m NHN. */
const HEAD: V3[] = [
  [74.6, 163.7, 77.3], [67.5, 165.1, 77.3], [62.6, 167.4, 77.2], [59.3, 171.2, 77.0], [57.9, 176, 76.8], [58.0, 181, 76.8], [58.6, 188, 78.4], [59.1, 195, 84.4], [59.6, 202, 91.1], [60.3, 210, 99.3], [61.0, 218, 107.3], [61.5, 224, 111.2], [62.0, 229, 111.6],
]
const TAIL: V3[] = [
  [140.7, 152.0, 82.9], [134, 153.4, 81.9], [121, 155.8, 80.0], [111, 157.6, 78.8], [101.4, 159.3, 77.9], [92, 160.8, 77.3], [84, 162.1, 77.3],
]
/** Everything between the crest and the brakes, park x, y and rail height in m NHN. */
const RIDE: V3[] = [
  // dive drop: over the crest, rolled on its back, and down through a half loop
  [62.5, 233.5, 111.4], [63.1, 238, 110.9], [63.8, 243, 110.2], [64.4, 248, 109.3], [64.7, 252, 108.2], [65.0, 255.4, 106.4], [65.2, 259, 103.0], [65.3, 261.6, 98.8], [65.2, 262.7, 94.8], [64.6, 262.1, 91.0], [63.9, 260.3, 87.9], [63.3, 258, 85.2], [62.8, 255.6, 82.8], [62.2, 252.4, 80.6], [61.5, 249, 79.0], [60.8, 246, 78.3],
  // camelback beside the lift, and the dip through the barn
  [60.0, 242, 78.3], [58.4, 235.6, 80.0], [56.8, 228.5, 82.8], [55.3, 221.8, 86.2], [53.9, 215.6, 88.8], [52.2, 208.4, 89.7], [50.4, 202, 88.9], [48.5, 195.4, 86.2], [46.4, 188.8, 82.6], [44.2, 182.6, 79.8], [42.0, 177, 79.0], [39.8, 171.8, 79.7],
  // Immelmann
  [37.6, 166.6, 82.4], [35.9, 162, 87.2], [34.9, 159.2, 93], [34.4, 159.8, 98.2], [34.4, 163.4, 101.4], [34.7, 168, 102.3], [35.1, 173, 101.3], [35.7, 178, 98.6], [36.9, 182.6, 94.2], [38.5, 187, 89.4], [40.9, 191.5, 85.5], [44.3, 195.8, 82.9], [48.6, 199.8, 82.0],
  // up under the lift, corkscrew
  [53.6, 204, 83.3], [58.6, 207.8, 86.8], [63.4, 210.8, 91.4], [68.6, 212.8, 95.8], [74.2, 213.9, 98.5], [80, 214.6, 98.9], [85.6, 215.3, 97.3], [90.6, 216.6, 94.4],
  // round the north end, climbing
  [96, 219, 91.0], [101, 222.8, 88.8], [104.6, 227.4, 89.0], [105.7, 232, 91.4], [103.4, 236.4, 94.8], [98.9, 239.2, 97], [94, 240, 97.5], [89.2, 238.7, 96.9], [85.5, 235.5, 95.2], [83.6, 231.2, 92.4], [83.6, 226.6, 88.6], [85.1, 221.6, 83.8], [87.4, 216.6, 79.2], [89.8, 212, 76.4], [92.2, 207.4, 75.1], [94.8, 202.4, 75.7],
  // demonic knot: up into one corkscrew, round the south end, back over it in a second
  [97.4, 197.4, 78.4], [99.9, 192.4, 83.2], [102.4, 187.2, 88.8], [105, 181.6, 93.4], [107.6, 176.2, 95.0], [109.2, 171.4, 93.8], [108.7, 167.2, 90.2], [105.4, 164.9, 85.8], [101, 165.6, 81.6], [97, 168.4, 78.2], [93.6, 172.8, 76.0], [91.3, 178.2, 75.2], [90.5, 183.8, 76.6], [91.3, 188.8, 79.6], [93.6, 192.6, 83.4], [97.4, 194.7, 87.0], [101.6, 194.4, 89.6], [105.4, 191.6, 90.9], [108.4, 187, 90.8],
  [111.4, 181.8, 89.6], [114.6, 177, 86.6], [117.8, 172.8, 82.8], [121, 168.8, 79.4], [124.2, 164.6, 76.9], [127.2, 160.6, 75.4], [130, 156.6, 75.0], [132.8, 152.6, 76.1],
  // under the brakes and round the last turn
  [135.6, 148.6, 78.8], [138.4, 144.6, 82.4], [141.2, 140.6, 85.9], [144.2, 136.2, 88.4], [147.6, 132.2, 89.3], [151.6, 128.9, 88.4], [156.2, 127.3, 86.2], [161, 127.8, 83.9], [165, 130.6, 82.3], [167.4, 134.8, 81.4], [167.6, 139.4, 81.2], [165.6, 143.4, 81.8], [161.8, 146.3, 82.8], [157, 148.1, 83.7], [151.4, 149.6, 84.1], [146, 150.9, 83.7],
]
const CHAIN: P2[] = [...HEAD, ...RIDE, ...TAIL].map(([x, y]) => [x, y])
const line = along(CHAIN)
const sOf = (i: number) => line.S[i]
const sCrest = sOf(HEAD.length - 1), sEnd = sOf(HEAD.length + RIDE.length)
/** Height above the kit's terrain of a rail at `z` m NHN. */
const rel = (s: number, z: number) => { const [x, y] = line.at(s); return z - gnd(x, y) }

const WHITE = finish('daemonen-white', 0xe4e6e4, 0.6)
const GREEN = finish('daemonen-green', 0x46594f, 0.6)
const PLASTER = finish('station-plaster', 0xefe6d2)
const SLATE = finish('slate-blue', 0x78838c)
const TIMBER = finish('dark-timber', 0x554b46)
const BRICK = finish('ruin-brick', 0x966455)
const TRACK = { W: 1.9, RAIL: 0.35, DEPTH: 1.25, SPINE: 0.9 }

/** The way the train's wings need, the bolted flanges of the columns kept clear too. */
const WINGS = { hw: 2.62, hi: 1.6 }

/** Supports: the track point they carry, their feet, and the ground there (`gz`, DGM1), in m NHN. */
const LEGS: Leg[] = [
  // lift, and the head of the dive drop
  { to: [59.0, 193.6, 83], feet: [[60.9, 193.4], [57.1, 193.8]], gz: [75.3, 75.4], r: 0.35 },
  { to: [59.8, 204, 93], feet: [[62.6, 204], [57.2, 204.4]], gz: [78.7, 79.1], r: 0.4 },
  { to: [60.9, 216.6, 106], feet: [[66.0, 218.0], [57.4, 215.6]], gz: [80.0, 80.0], r: 0.45 },
  { to: [62.0, 230.6, 111], feet: [[72.4, 231.2], [53.2, 231.8]], gz: [80.2, 80.0], r: 0.5 },
  { to: [64.2, 247, 109], feet: [[71.2, 246], [54.6, 247.6]], gz: [82.1, 80.5], r: 0.5 },
  { to: [65.2, 262.7, 95], feet: [[70, 269], [60, 270.4]], gz: [86.5, 86.9], r: 0.45 },
  { to: [61.9, 250.6, 79.7], feet: [[61.9, 250.6]], gz: [77.6], r: 0.4 },
  // camelback
  { to: [54.2, 217, 88], feet: [[54.2, 217], [51.6, 222]], gz: [80.2, 80.6], r: 0.45 },
  { to: [50.0, 200.8, 88], feet: [[50.0, 200.8], [52.0, 194.6]], gz: [79.6, 78.5], r: 0.45 },
  // Immelmann
  { to: [34.7, 161, 100], feet: [[29.2, 160.6], [40.4, 157.4]], gz: [76.9, 76.7], r: 0.5 },
  { to: [35.4, 175.6, 100], feet: [[31.6, 178], [35.2, 171.4]], gz: [81.2, 80.2], r: 0.5 },
  { to: [41.2, 191.9, 85], feet: [[41.2, 191.9]], gz: [79.8], r: 0.4 },
  { to: [49.4, 200.4, 82], feet: [[49, 201.6]], gz: [79.6], r: 0.4 },
  // corkscrew and the north turn
  { to: [69.6, 213.1, 96], feet: [[68.4, 218.6], [69.6, 207.6]], gz: [79.9, 78.5], r: 0.45 },
  { to: [92, 217, 93], feet: [[97, 207.8], [88.6, 224.4]], gz: [72.4, 76.2], r: 0.45 },
  { to: [104.2, 226.8, 89], feet: [[104.2, 226.8], [100.4, 230.4]], gz: [73.1, 77.2], r: 0.4 },
  { to: [102.6, 237.2, 95.5], feet: [[104.4, 239.4], [98.6, 234]], gz: [83.4, 80.9], r: 0.4 },
  { to: [89.4, 238.7, 97], feet: [[87.8, 241.6], [91.6, 233.8]], gz: [86.0, 80.1], r: 0.4 },
  { to: [83.5, 228, 90], feet: [[80.4, 228.6], [87, 229.2]], gz: [80.3, 79.8], r: 0.4 },
  { to: [92.2, 207.4, 75.1], feet: [[92.2, 207.4]], gz: [71.6], r: 0.4 },
  // demonic knot
  { to: [101.4, 189.4, 86], feet: [[103.4, 190.4], [96, 181.4]], gz: [72.6, 72.3], r: 0.45 },
  { to: [108.8, 168, 91], feet: [[115.4, 160.8], [112.4, 171]], gz: [72.9, 72.8], r: 0.45 },
  { to: [97, 168.4, 78], feet: [[97, 168.4]], gz: [72.9], r: 0.35 },
  { to: [91.0, 187.4, 78.6], feet: [[91.0, 187.4]], gz: [73.0], r: 0.35 },
  { to: [101.2, 194.5, 89.5], feet: [[102.6, 204.4], [99.4, 199.6]], gz: [72.0, 72.4], r: 0.45 },
  { to: [113.4, 178.6, 88], feet: [[109.4, 173], [117.2, 181.6]], gz: [72.1, 74.4], r: 0.45 },
  { to: [122.4, 167, 78], feet: [[122.4, 167]], gz: [73.0], r: 0.35 },
  // last turn
  { to: [143.8, 136.8, 88], feet: [[146.6, 140], [138.8, 133.4]], gz: [73.8, 74.3], r: 0.45 },
  { to: [155.2, 127.6, 86.6], feet: [[155.8, 133], [154.4, 122.6]], gz: [73.7, 74.0], r: 0.4 },
  { to: [166.2, 131.8, 82], feet: [[166.2, 131.8]], gz: [73.6], r: 0.4 },
  { to: [165.6, 143.4, 82], feet: [[165.6, 143.4]], gz: [73.5], r: 0.4 },
  { to: [154.6, 148.8, 84], feet: [[156, 153], [153.4, 143.8]], gz: [73.4, 73.7], r: 0.4 },
  { to: [141, 151.9, 83], feet: [[141.45, 154.2], [140.55, 149.6]], gz: [73.7, 73.8], r: 0.35 },
  { to: [130.5, 154.1, 81.4], feet: [[130.95, 156.4], [130.05, 151.8]], gz: [73.5, 73.5], r: 0.35 },
  { to: [120, 156, 80], feet: [[120.45, 158.3], [119.55, 153.7]], gz: [73.0, 73.5], r: 0.35 },
  { to: [109.5, 157.9, 78.7], feet: [[109.95, 160.2], [109.05, 155.6]], gz: [73.2, 73.2], r: 0.35 },
  { to: [99, 159.7, 77.8], feet: [[99.45, 162.0], [98.55, 157.4]], gz: [72.8, 73.5], r: 0.35 },
]

/** Riders' up from what the train pushes on them (v² curvature and gravity), eased over ±9 m; the inversions are set in `rolled`. */
function forceUps(F: TrackFrame[], z0: number) {
  let e = z0
  const S = [0]
  for (let i = 1; i < F.length; i++) S.push(S[i - 1] + Math.hypot(...sub(F[i].p, F[i - 1].p)))
  const raw = F.map((f, i) => {
    if (i) e -= (S[i] - S[i - 1]) * 0.016
    const a = F[Math.max(0, i - 3)], b = F[Math.min(F.length - 1, i + 3)], d = Math.hypot(...sub(b.p, a.p)) || 1
    // Only the push to the side banks the track: over an airtime hill the riders float, but the rails stay level.
    const v2 = 2 * 9.81 * Math.max(1, e - f.p[2]), flat = unit(sub([0, 0, 1], mul(f.t, f.t[2]))), l = cross(flat, f.t)
    const side = dot(mul(sub(b.t, a.t), v2 / d), l), g = 9.81 * Math.max(0.35, Math.hypot(f.t[0], f.t[1]))
    return add(mul(flat, g), mul(l, Math.max(-3.2 * g, Math.min(3.2 * g, side))))
  })
  return F.map((f, i) => {
    let u: V3 = [0, 0, 0]
    for (let j = i; j >= 0 && S[i] - S[j] < 9; j--) u = add(u, mul(raw[j], 9 - (S[i] - S[j])))
    for (let j = i + 1; j < F.length && S[j] - S[i] < 9; j++) u = add(u, mul(raw[j], 9 - (S[j] - S[i])))
    u = unit(sub(u, mul(f.t, dot(u, f.t))))
    return { ...f, up: u, left: cross(u, f.t) }
  })
}

/** The kit's track line with the ride's real rolls: level on the lift and brakes, five inversions between. */
function rolled(k: CoasterKit, D: number) {
  const F = allFrames(k, line.total)
  const idx = (x: number, y: number, z: number) => { const [a, b] = k.toModel([x, y]); return F.reduce((m, f, i) => (Math.hypot(f.p[0] - a, f.p[1] - b, f.p[2] - (z - D)) < Math.hypot(F[m].p[0] - a, F[m].p[1] - b, F[m].p[2] - (z - D)) ? i : m), 0) }
  const i0 = idx(62, 229, 111.6), i1 = idx(140.7, 152, 82.9)
  const up = forceUps(F.slice(i0, i1 + 1), 112.6 - D)
  for (let i = i0; i <= i1; i++) F[i] = up[i - i0]
  const flat = (i: number, s = 1): V3 => { const t = F[i].t; return mul(unit(sub([0, 0, 1], mul(t, t[2]))), s) }
  // turn < 0 rolls to the riders' right, > 0 to their left
  const roll = (a: number, b: number, dir: number, end?: V3) => {
    const keep = F.slice(a, b + 1), ang = reroll(F, a, b, 0, end)
    if (dir && Math.sign(ang) !== dir) { keep.forEach((f, i) => (F[a + i] = f)); return reroll(F, a, b, dir, end) }
    return ang
  }
  const log: string[] = []
  const say = (n: string, ...a: number[]) => log.push(`${n} ${a.map((v) => v.toFixed(0)).join('/')}°`)
  // Dive drop: the half roll as the lift lets go, then no roll through the half loop.
  const d0 = idx(62.2, 231, 111.6), d1 = idx(64.5, 249.6, 108.9), d2 = idx(61.0, 247, 78.5)
  F[d0] = { ...F[d0], up: flat(d0), left: cross(flat(d0), F[d0].t) }
  for (let i = i0; i < d0; i++) F[i] = { ...F[i], up: flat(i), left: cross(flat(i), F[i].t) }
  say('dive drop', roll(d0, d1, -1, flat(d1, -1)), roll(d1, d2, 0, flat(d2)))
  // Immelmann: straight up and over, then the half roll out.
  const m0 = idx(41.0, 174.6, 79.2), m1 = idx(34.6, 167, 102.3), m2 = idx(39.6, 189.4, 87.2)
  say('Immelmann', roll(m0, m1, 0, flat(m1, -1)), roll(m1, m2, -1))
  // Corkscrew over the queue, into the left-hand turn.
  const c0 = idx(60.4, 209, 88.5), c1 = idx(79, 214.5, 98.9), c2 = idx(98.6, 220.8, 89.8)
  say('corkscrew', roll(c0, c1, 1, flat(c1, -1)), roll(c1, c2, 1))
  // Demonic knot: two corkscrews, both to the right.
  const k0 = idx(97.4, 197.4, 78.4), k1 = idx(107.4, 176.6, 95), k2 = idx(96, 169.4, 77.6), k3 = idx(91.6, 189.4, 80), k4 = idx(105.6, 191.4, 90.9), k5 = idx(119.4, 170.8, 81)
  say('knot', roll(k0, k1, -1, flat(k1, -1)), roll(k1, k2, -1), roll(k3, k4, 0, flat(k4, -1)), roll(k4, k5, -1))
  console.log(log.join(', '))
  // Ease the last turn's bank out onto the brakes.
  roll(idx(157, 148.1, 83.7), i1, 0, flat(i1))
  return F
}

type Parts = Record<'white' | 'green' | 'brick' | 'plaster' | 'slate' | 'timber', Part>
function theme(k: CoasterKit, F: TrackFrame[], D: number, fine: boolean, P: Parts) {
  const M = (x: number, y: number, z: number): V3 => { const [a, b] = k.toModel([x, y]); return [a, b, z - D] }
  legs(P.green, k, F, LEGS.map((l) => ({ ...l, gz: l.gz!.map((z) => z - D), to: [l.to[0], l.to[1], l.to[2] - D] as V3 })), TRACK.DEPTH, fine ? 10 : 6, fine ? P.plaster : undefined, -1.1, fine ? WINGS : undefined)
  const near = (x: number, y: number, z: number) => { const q = M(x, y, z); return F.reduce((m, f, i) => (Math.hypot(...sub(f.p, q)) < Math.hypot(...sub(F[m].p, q)) ? i : m), 0) }
  // The lift's wide stairs run on past the crest to the head of the drop; the brakes have a walk each side.
  catwalk(P.slate, F.slice(near(58.4, 186.5, 77.8), near(...(fine ? [62.4, 232.7, 111.5] : [63.2, 239, 110.8]) as V3) + 1).map((f) => { const up = unit(sub([0, 0, 1], mul(f.t, f.t[2]))); return { ...f, up, left: cross(up, f.t) } }), { off: 1.0, w: 2.7, dz: -0.55, rail: fine ? P.white : undefined })
  catwalk(P.slate, F.slice(near(140.7, 152, 82.9), near(84.6, 162, 77.3) + 1), { off: 1.0, w: 1.75, dz: -0.35, rail: fine ? P.white : undefined })
  if (fine) {
    // Cross beams that carry the lift's stairs, and the control boxes beside the crest.
    for (let i = near(58.8, 190, 80); i < near(62.4, 232.7, 111.5); i += 7) { const f = F[i], u = unit(sub([0, 0, 1], mul(f.t, f.t[2]))), l = cross(u, f.t); slab(P.white, add(f.p, mul(u, -1.05)), mul(l, 3.6), mul(f.t, 0.12), mul(u, 0.14)) }
    for (const sg of [1, -1]) { const f = F[near(62, 229, 111.6)]; slab(P.slate, add(f.p, add(mul(f.left, sg * 3.5), [0, 0, 0.7])), mul(f.t, 0.5), mul(f.left, 0.25), [0, 0, 0.5]) }
  }

  // ---- the station (way/583342802): cream plaster under a wide, low slate roof.
  // v runs north from its south-west corner, u east.
  const E: P2 = [0.979, -0.206], N: P2 = [0.206, 0.979]
  const Q = (u: number, v: number, z: number) => M(63.4 + E[0] * u + N[0] * v, 157.4 + E[1] * u + N[1] * v, z)
  const eu: V3 = [E[0], E[1], 0], nv: V3 = [N[0], N[1], 0], L = 19.4, B = 19.9, floor = 73.6
  const roof: [number, number][] = [[0, 79.7], [3.4, 82.1], [8.6, 83.0], [B, 80.9]]
  const door = { a: 4.6, b: 12.4, top: 80, sill: 73.6 }
  for (const [u, out] of [[0, mul(eu, -1)], [L, eu]] as [number, V3][]) {
    const g = (a: number, b: number, za: number) => {
      // A strip of the end wall from v = a to b, from za up to the roof line.
      const vs = [a, ...roof.map((r) => r[0]).filter((v) => v > a && v < b), b], zr = (v: number) => { let i = 0; while (i < roof.length - 2 && roof[i + 1][0] < v) i++; return roof[i][1] + ((roof[i + 1][1] - roof[i][1]) * (v - roof[i][0])) / (roof[i + 1][0] - roof[i][0]) }
      for (let i = 0; i + 1 < vs.length; i++) poly(P.plaster, [Q(u, vs[i], za), Q(u, vs[i + 1], za), Q(u, vs[i + 1], zr(vs[i + 1])), Q(u, vs[i], zr(vs[i]))], out)
    }
    g(0, door.a, floor); g(door.b, B, floor); g(door.a, door.b, door.top)
    // The dark of the hall behind the doors, and the beam over them.
    const inn = mul(out, -1.6)
    if (!fine) poly(P.timber, [Q(u, door.a, door.sill), Q(u, door.b, door.sill), Q(u, door.b, door.top), Q(u, door.a, door.top)].map((q) => add(q, inn)), out)
    for (const [v, s] of [[door.a, 1], [door.b, -1]]) poly(P.timber, [Q(u, v, door.sill), add(Q(u, v, door.sill), inn), add(Q(u, v, door.top), inn), Q(u, v, door.top)], mul(nv, s))
    slab(P.slate, add(Q(u, (door.a + door.b) / 2, door.top + 0.05), mul(out, 0.15)), mul(nv, (door.b - door.a) / 2 + 0.3), mul(out, 0.3), [0, 0, 0.28])
  }
  // The close-up model's train runs through: a dark passage from door to door, as wide as its wings need.
  if (fine) driveThrough(P.timber, P.timber, ([[1.6, door.a], [L - 1.6, door.a], [L - 1.6, door.b], [1.6, door.b]] as P2[]).map(([u, v]): P2 => { const q = Q(u, v, 0); return [q[0], q[1]] }), door.sill - D, door.top - D, F, { half: 2.7, under: 1.5, over: 1.8 })
  // Long walls and the roof, its verge standing 0.5 m out.
  poly(P.plaster, [Q(0, 0, floor), Q(L, 0, floor), Q(L, 0, 79.7), Q(0, 0, 79.7)], mul(nv, -1))
  poly(P.plaster, [Q(0, B, floor), Q(L, B, floor), Q(L, B, 80.9), Q(0, B, 80.9)], nv)
  const R: [number, number][] = [[-0.6, 79.4], [3.4, 82.25], [8.6, 83.15], [B + 0.6, 80.95]]
  for (let i = 0; i + 1 < R.length; i++) {
    const [a, za] = R[i], [b, zb] = R[i + 1]
    poly(P.slate, [Q(-0.6, a, za + 0.3), Q(L + 0.6, a, za + 0.3), Q(L + 0.6, b, zb + 0.3), Q(-0.6, b, zb + 0.3)], [0, 0, 1])
    for (const [u, s] of [[-0.6, -1], [L + 0.6, 1]]) { poly(P.slate, [Q(u, a, za - 0.1), Q(u, b, zb - 0.1), Q(u, b, zb + 0.3), Q(u, a, za + 0.3)], mul(eu, s)) }
    poly(P.slate, [Q(-0.6, a, za - 0.1), Q(L + 0.6, a, za - 0.1), Q(L + 0.6, b, zb - 0.1), Q(-0.6, b, zb - 0.1)], [0, 0, -1])
  }
  for (const [v, z, s] of [[-0.6, 79.4, -1], [B + 0.6, 80.95, 1]]) poly(P.slate, [Q(-0.6, v, z - 0.1), Q(L + 0.6, v, z - 0.1), Q(L + 0.6, v, z + 0.3), Q(-0.6, v, z + 0.3)], mul(nv, s))
  // The small hipped porch on the north-east corner.
  {
    const r = [Q(14.2, B - 1, 0), Q(L, B - 1, 0), Q(L, 23.4, 0), Q(14.2, 23.4, 0)], c = Q(16.8, 21.2, 82.6)
    walls(P.plaster, r.map((q) => [q[0], q[1]] as P2), floor - 0.6 - D, 80.6 - D)
    r.forEach((q, i) => { const w = r[(i + 1) % 4], o = (a: V3): V3 => [a[0] + (a[0] - c[0]) * 0.15, a[1] + (a[1] - c[1]) * 0.15, 80.6 - D], mid = mul(add(q, w), 0.5); poly(P.slate, [o(q), o(w), c], [mid[0] - c[0], mid[1] - c[1], 3]); poly(P.slate, [o(q), o(w), [q[0], q[1], 80.6 - D], ], [0, 0, -1]); poly(P.slate, [o(w), [w[0], w[1], 80.6 - D], [q[0], q[1], 80.6 - D]], [0, 0, -1]) })
  }
  // The west front: six round-headed shutters, a doorway each side, the ringed star and the name.
  const front = (v: number, z: number, w: number) => add(Q(0, v, z), mul(eu, -w))
  type Wall = { at: (v: number, z: number, w: number) => V3; along: V3; out: V3 }
  const WEST: Wall = { at: front, along: nv, out: mul(eu, -1) }
  const arched = (p: Part, v: number, z: number, w: number, h: number, d: number, W = WEST) => {
    const n = fine ? 8 : 5, pts: P2[] = [[-w, 0], [w, 0]]
    for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI; pts.push([Math.cos(a) * w, h - w + Math.sin(a) * w]) }
    poly(p, pts.map(([a, b]) => W.at(v + a, z + b, d)), W.out)
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; const mv = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2 - h / 2; poly(p, [W.at(v + a[0], z + a[1], d), W.at(v + b[0], z + b[1], d), W.at(v + b[0], z + b[1], 0), W.at(v + a[0], z + a[1], 0)], add(mul(W.along, mv), [0, 0, mz])) })
  }
  // The other three sides carry the front's shutters and dark eaves boards on the same plaster.
  const SOUTH: Wall = { at: (u, z, w) => add(Q(u, 0, z), mul(nv, -w)), along: eu, out: mul(nv, -1) }
  const NORTH: Wall = { at: (u, z, w) => add(Q(u, B, z), mul(nv, w)), along: eu, out: nv }
  const EAST: Wall = { at: (v, z, w) => add(Q(L, v, z), mul(eu, w)), along: nv, out: eu }
  const shutter = (v: number, z: number, W: Wall) => { arched(P.timber, v, z, 0.55, 1.7, 0.12, W); if (fine) for (const dz of [0.3, 1.1]) slab(P.slate, W.at(v, z + dz, 0.16), mul(W.along, 0.55), mul(W.out, 0.06), [0, 0, 0.05]) }
  for (let i = 0; i < 6; i++) shutter(2.4 + i * 2.9, 77.3, SOUTH)
  for (let i = 0; i < 4; i++) shutter(2.2 + i * 3.1, 78.3, NORTH)
  for (const v of [2.2, 14.6, 17]) shutter(v, 76.8, EAST)
  for (let i = 0; i < 6; i++) shutter(5.2 + i * 1.32, 79.85, EAST)
  slab(P.timber, SOUTH.at(L / 2, 79.45, 0.1), mul(eu, L / 2), mul(nv, 0.1), [0, 0, 0.25])
  slab(P.timber, NORTH.at(7.1, 80.6, 0.1), mul(eu, 7.1), mul(nv, 0.1), [0, 0, 0.3])
  for (let i = 0; i < 6; i++) {
    const v = 5.2 + i * 1.32
    arched(P.timber, v, 79.75, 0.47, 1.65, 0.12)
    if (fine) for (const z of [80.05, 80.85]) slab(P.slate, front(v, z, 0.16), mul(nv, 0.47), mul(eu, 0.06), [0, 0, 0.05])
  }
  arched(P.timber, 14.0, 76.2, 0.85, 2.2, 0.08); arched(P.timber, 3.6, 76.2, 0.55, 2.2, 0.08)
  if (fine) {
    const ring = (a: number, b: number) => (p: Part) => { for (let i = 0; i < 20; i++) { const q = (r: number, j: number) => front(16.6 + Math.cos((j / 20) * 2 * Math.PI) * r, 79.2 + Math.sin((j / 20) * 2 * Math.PI) * r, 0.08); poly(p, [q(a, i), q(b, i), q(b, i + 1), q(a, i + 1)], mul(eu, -1)) } }
    ring(1.3, 1.42)(P.timber)
    const star: Pt[] = [0, 1, 2, 3, 4, 5].map((i) => [Math.sin(i * 0.8 * Math.PI) * 1.28, Math.cos(i * 0.8 * Math.PI) * 1.28])
    strokes(P.timber, [star], { width: 0.12, depth: 0.08, place: (u, v, w) => front(16.6 - u, 79.2 + v, w) })
    // FLUG DER DÄMONEN, stroke by stroke off "Flug der Dämonen (28354973062).jpg" (px of a crop, about 230 px to the capital).
    const T: [number, number][][] = [
      [[62, 332], [65, 95]], [[40, 92], [130, 98], [124, 150]], [[65, 190], [125, 190]],
      [[165, 92], [178, 325], [225, 300], [243, 218]],
      [[320, 35], [285, 110], [275, 200], [300, 290], [368, 335]], [[325, 100], [345, 318]],
      [[430, 175], [455, 145], [452, 102], [388, 102]], [[415, 105], [385, 180], [396, 270], [460, 335], [455, 208], [432, 206]],
      [[560, 105], [580, 330]], [[565, 107], [620, 112], [640, 190], [625, 260], [580, 325]],
      [[675, 108], [688, 335]], [[675, 110], [730, 115], [722, 165]], [[685, 225], [726, 222]], [[688, 335], [722, 312], [728, 262]],
      [[762, 112], [775, 330]], [[762, 112], [835, 116], [830, 168], [780, 205], [815, 262], [822, 320], [802, 375]],
      [[935, 118], [945, 332]], [[938, 118], [990, 122], [1005, 200], [990, 262], [945, 330]],
      [[1096, 122], [1092, 330]], [[1040, 120], [1098, 122]], [[1062, 122], [1032, 200], [1042, 290], [1075, 368]], [[1036, 232], [1092, 229]], [[1056, 98], [1064, 98]], [[1084, 98], [1092, 98]],
      [[1122, 125], [1130, 335]], [[1122, 125], [1165, 290], [1200, 130], [1205, 375]],
      [[1245, 125], [1298, 125], [1303, 205], [1270, 308], [1242, 210], [1254, 130]],
      [[1335, 130], [1335, 322]], [[1337, 132], [1395, 335], [1416, 200], [1392, 62]],
      [[1455, 132], [1455, 345]], [[1455, 133], [1505, 136], [1498, 182]], [[1455, 235], [1500, 231]], [[1455, 345], [1493, 322], [1500, 264]],
      [[1545, 132], [1545, 336]], [[1547, 134], [1592, 335], [1616, 200], [1592, 62]],
    ]
    const s = 6.9 / 1580
    strokes(P.timber, T.map((q) => q.map(([x, y]) => [(x - 830) * s, (335 - y) * s + (x - 830) * s * 0.02] as Pt)), { width: 0.115, depth: 0.1, place: (u, v, w) => front(8.5 - u, 81.62 + v * 0.9, w) })
  }

  // ---- the brick and stone house under the lift (way/1422513562): brick
  // corners, bands and parapet round rubble panels, barred windows.
  {
    const R: P2[] = [[58.6, 214.7], [64.9, 212.2], [66.7, 216.7], [60.4, 219.2]], zb = 79.2, zt = 83.5
    const m = R.map(([x, y]) => { const q = M(x, y, 0); return [q[0], q[1]] as P2 })
    walls(P.slate, m, zb - D, zt - D)
    poly(P.slate, m.map((q) => [q[0], q[1], zt - 0.1 - D]), [0, 0, 1])
    m.forEach((a, i) => {
      const b = m[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], o: V3 = [t[1], -t[0], 0]
      const at = (u: number, z: number, w = 0): V3 => [a[0] + t[0] * u + o[0] * w, a[1] + t[1] * u + o[1] * w, z - D]
      for (const u of l > 5 ? [0.3, l / 2, l - 0.3] : [0.3, l - 0.3]) slab(P.brick, at(u, (zb + zt) / 2, 0.02), mul(t, 0.36), mul(o, 0.12), [0, 0, (zt - zb) / 2])
      slab(P.brick, at(l / 2, zt, 0.02), mul(t, l / 2 + 0.15), mul(o, 0.2), [0, 0, 0.35])
      if (fine) slab(P.brick, at(l / 2, 81.7, 0.02), mul(t, l / 2), mul(o, 0.1), [0, 0, 0.12])
      for (const u of l > 5 ? [l * 0.28, l * 0.72] : [l / 2]) {
        slab(P.timber, at(u, 82.35, 0), mul(t, 0.45), mul(o, 0.08), [0, 0, 0.45])
        if (fine) for (const du of [-0.55, 0.55]) slab(P.brick, at(u + du, 82.35, 0), mul(t, 0.1), mul(o, 0.1), [0, 0, 0.55])
      }
    })
  }
  // ---- the queue inside the knot: its hut (way/1422513558), and the roof put over the queue between September 2024 and May 2026.
  {
    const R: P2[] = [[102.8, 192.9], [106.2, 194.3], [107.3, 191.5], [104, 190.1]], m = R.map(([x, y]) => { const q = M(x, y, 0); return [q[0], q[1]] as P2 }), c: P2 = [(m[0][0] + m[2][0]) / 2, (m[0][1] + m[2][1]) / 2]
    walls(P.timber, m, 71.8 - D, 74.9 - D)
    const e = m.map(([x, y]) => [c[0] + (x - c[0]) * 1.18, c[1] + (y - c[1]) * 1.18] as P2)
    walls(P.slate, e, 74.9 - D, 75.1 - D); poly(P.slate, e.map((q) => [q[0], q[1], 75.1 - D]), [0, 0, 1]); poly(P.slate, e.map((q) => [q[0], q[1], 74.9 - D]), [0, 0, -1])
    const C: P2[] = [[95.4, 178.2], [102.2, 183.4], [108.2, 175.4], [101.8, 170.4]], cm = C.map(([x, y]) => M(x, y, 0)), top = 75.8 - D
    poly(P.slate, cm.map((q) => [q[0], q[1], top]), [0, 0, 1]); poly(P.slate, cm.map((q) => [q[0], q[1], top - 0.25]), [0, 0, -1]); walls(P.slate, cm.map((q) => [q[0], q[1]] as P2), top - 0.25, top)
    const cc = mul(add(cm[0], cm[2]), 0.5)
    for (let i = 0; i < 4; i++) for (const u of fine ? [0, 0.5] : [0]) { const q = add(mul(cm[i], 1 - u), mul(cm[(i + 1) % 4], u)), x = cc[0] + (q[0] - cc[0]) * 0.93, y = cc[1] + (q[1] - cc[1]) * 0.93; tube(P.timber, [[x, y, 72.0 - D], [x, y, top - 0.2]], [0.16, 0.16], fine ? 6 : 4) }
  }

  // ---- the timber barn the train dives through (way/1422513559), open at both ends.
  {
    const c: P2[] = [[35.8, 173.5], [39.4, 182.5], [49.0, 178.5], [45.4, 169.6]], g0 = 76.4
    const a: V3 = unit([3.6, 9, 0]), b: V3 = unit([9.6, -4, 0]), S0 = M(35.8, 173.5, 0), len = 9.7, wid = 10.4
    const W = (u: number, v: number, z: number): V3 => add([S0[0], S0[1], z - D], add(mul(a, u), mul(b, v)))
    void c
    const zw = 84.4, zr = 86.9, ze = 82.2, vr = 3.8
    for (const [v, z, o] of [[0, zw, mul(b, -1)], [wid, ze, b]] as [number, number, V3][]) { slab(P.timber, W(len / 2, v, (g0 + z) / 2), mul(a, len / 2 + 0.13), mul(o, 0.12), [0, 0, (z - g0) / 2]) }
    for (const [u, o] of [[0, mul(a, -1)], [len, a]] as [number, V3][]) {
      const zAt = (v: number) => (v < vr ? zw + ((zr - zw) * v) / vr : zr + ((ze - zr) * (v - vr)) / (wid - vr))
      // Boards over the opening and beside it, both faces.
      for (const [f, d] of [[o, 0.12], [mul(o, -1), 0]] as [V3, number][]) {
        const O = (v: number, z: number) => add(W(u, v, z), mul(o, d))
        poly(P.timber, [O(0, g0), O(0.7, g0), O(0.7, zAt(0.7)), O(0, zAt(0))], f)
        poly(P.timber, [O(8.2, g0), O(wid, g0), O(wid, zAt(wid)), O(8.2, zAt(8.2))], f)
        poly(P.timber, [O(0.7, 83), O(vr, 83), O(vr, zr), O(0.7, zAt(0.7))], f)
        poly(P.timber, [O(vr, 83), O(8.2, 83), O(8.2, zAt(8.2)), O(vr, zr)], f)
      }
      // The edges of the opening.
      const t = (v: number, z: number, d: number) => add(W(u, v, z), mul(o, d))
      for (const [v, s] of [[0.7, 1], [8.2, -1]]) poly(P.timber, [t(v, g0, 0), t(v, g0, 0.12), t(v, 83, 0.12), t(v, 83, 0)], mul(b, s))
      poly(P.timber, [t(0.7, 83, 0), t(8.2, 83, 0), t(8.2, 83, 0.12), t(0.7, 83, 0.12)], [0, 0, -1])
    }
    for (const [v0, z0, v1, z1] of [[-0.7, zw - 0.45, vr, zr], [wid + 0.7, ze - 0.5, vr, zr]]) {
      const q = [W(-0.6, v0, z0), W(len + 0.6, v0, z0), W(len + 0.6, v1, z1), W(-0.6, v1, z1)], T: V3 = [0, 0, 0.3]
      poly(P.slate, q.map((x) => add(x, T)), [0, 0, 1]); poly(P.slate, q, [0, 0, -1])
      poly(P.slate, [q[0], q[1], add(q[1], T), add(q[0], T)], mul(b, Math.sign(v0 - v1)))
      poly(P.slate, [q[0], q[3], add(q[3], T), add(q[0], T)], mul(a, -1)); poly(P.slate, [q[1], q[2], add(q[2], T), add(q[1], T)], a)
    }
  }
}

const SHELL = finish('daemonen-shell', 0x35383d), SEAT = finish('daemonen-seat', 0x1f2124), BONE = finish('daemonen-bone', 0xc8b48c)
/** Metres from one car to the next. */
const PITCH = 2.25
/**
 * The train: six cars of one row, two seats out on a wing at each side with
 * the riders' feet beside the rails; over the rails only the low demon's mask,
 * dark grey with bone fangs. White shoulder bars. x forward, y left, z up.
 */
function trainCars(): CarParts[] {
  const make = (first: boolean): CarParts => {
    const shell = new Part(), seat = new Part(), bone = new Part(), white = new Part()
    slab(seat, [-0.1, 0, 0.26], [0.85, 0, 0], [0, 0.5, 0], [0, 0, 0.12], 'D')
    for (const x of first ? [0.55, -0.6] : [-0.6]) for (const s of [1, -1]) slab(seat, [x, s * 0.82, 0.02], [0.33, 0, 0], [0, 0.09, 0], [0, 0, 0.24], s > 0 ? 'b' : 'B')
    // The mask: a brow either side of a ridge that runs down to the snout, and swept-back horns.
    const tip: V3 = [first ? 1.5 : 1.2, 0, 0.42], top: V3 = [0.1, 0, 1.0], back: V3 = [-0.95, 0, 0.92]
    for (const s of [1, -1]) {
      const cheek: V3 = [0.75, s * 0.62, 0.36], brow: V3 = [0.15, s * 0.66, 0.78], rear: V3 = [-0.95, s * 0.6, 0.5]
      poly(shell, [tip, top, brow], [0.5, s * 0.4, 1]); poly(shell, [tip, brow, cheek], [0.6, s, 0.2]); poly(shell, [top, back, rear], [0, s, 1]); poly(shell, [top, rear, brow], [0, s, 1]); poly(shell, [cheek, brow, rear], [0, s, 0.1])
      poly(shell, [[0.2, s * 0.5, 0.86], [-0.25, s * 0.95, 0.72], [-0.75, s * 0.85, 1.12]], [0.3, s * 0.4, 1], true)
      poly(bone, [[0.72, s * 0.34, 0.5], [0.72, s * 0.5, 0.42], [1.08, s * 0.4, 0.16]], [0.7, s * 0.5, 0.3], true)
      // The gold-edged brow of the mask.
      poly(bone, [[1.02, s * 0.03, 0.6], [0.3, s * 0.42, 0.93], [0.2, s * 0.3, 1.01], [0.62, s * 0.03, 0.81]], [0.5, s * 0.4, 1])
      // The wing and its two seats.
      slab(shell, [-0.15, s * 1.62, 0.24], [0.26, 0, 0], [0, 0.88, 0], [0, 0, 0.09])
      for (const y of [1.5, 2.17]) {
        slab(seat, [0.1, s * y, 0.4], [0.27, 0, 0.03], [0, 0.25, 0], [0, 0, 0.1], 'da')
        slab(seat, [-0.3, s * y, 0.93], [0.11, 0, 0], [0, 0.27, 0], [-0.12, 0, 0.52], 'd')
        for (const k of [1, -1]) poly(white, [[-0.3, s * y + k * 0.24, 1.42], [-0.3, s * y + k * 0.12, 1.5], [0.12, s * y + k * 0.12, 0.98], [0.12, s * y + k * 0.24, 0.94]], [1, 0, 0.8], true)
        slab(white, [0.12, s * y, 0.86], [0.05, 0, 0], [0, 0.2, 0], [0.03, 0, 0.1], 'da')
      }
    }
    poly(shell, [[-0.95, 0.6, 0.5], [-0.95, 0, 0.92], [-0.95, -0.6, 0.5]], [-1, 0, 0])
    return [{ part: shell, material: SHELL }, { part: seat, material: SEAT }, { part: bone, material: BONE }, { part: white, material: WHITE }]
  }
  const first = make(true), rest = make(false)
  return Array.from({ length: 6 }, (_, i) => (i ? rest : first))
}

const ANCHOR: P2 = [100, 195]
const MATS: [keyof Parts, Swatch][] = [['white', WHITE], ['green', GREEN], ['brick', BRICK], ['plaster', PLASTER], ['slate', SLATE], ['timber', TIMBER]]

if (import.meta.main) {
  const end = HEAD.length + RIDE.length
  await buildCoaster({
    name: 'Flug der Dämonen', out: '../models/heidepark-flug-der-daemonen.glb', chain: CHAIN, anchor: ANCHOR, ground: GROUND, origin: ORIGIN,
    profile: [
      { name: 'station', s: 0, z: rel(0, 77.3) },
      { name: 'lift foot', s: sOf(5), z: rel(sOf(5), 76.7), r: 14 },
      { name: 'lift crest', s: sCrest - 1, z: rel(sCrest - 1, 111.6), r: 11 },
      { name: '(window)', s: sCrest + 5, z: rel(sCrest + 5, 111.6) },
      { name: '(window)', s: sEnd - 4, z: rel(sEnd - 4, 83.1) },
      { name: 'brakes', s: sEnd, z: rel(sEnd, 82.9), r: 80 },
      { name: 'brake end', s: sOf(end + 5), z: rel(sOf(end + 5), 77.4), r: 60 },
      { name: 'platform', s: sOf(end + 6), z: rel(sOf(end + 6), 77.3) },
    ],
    lift: [1, sCrest], brakes: [{ from: sEnd, to: line.total - 1, z: rel(line.total - 1, 77.3), head: 0.6 }],
    inversions: [{ kind: 'path', name: 'dive drop to brakes', from: sCrest, to: sEnd, points: RIDE.map(([x, y, z]) => [x, y, z - gnd(x, y)]) }],
    bents: [{ from: 0, to: line.total - 0.5, at: [] }],
    losses: [0.012, 0.0004], track: TRACK,
    station: { ring: [[64, 158], [68, 176], [86, 176], [82, 154]], posts: [], roofZ: 5 },
    colours: { deck: ['daemonen-white', WHITE.color], spine: 'deck', supports: ['daemonen-green', GREEN.color], station: ['station-plaster', PLASTER.color], stationRoof: ['slate-blue', SLATE.color] },
    supportR: [0.35, 0.45, 0.5], meta: { height: 40, trackLength: 772 },
    extras: (k) => {
      const { deck, supports, stone, roof } = k.parts
      // The kit's own track, columns and flat canopy are replaced below.
      for (const p of [deck, supports, stone, roof]) clear(p)
      const [ax, ay] = k.toModel([100, 195]), D = gnd(100, 195) - k.ground(ax, ay)
      const F = rolled(k, D)
      report(F)
      const fine: Parts = { white: new Part(), green: new Part(), brick: new Part(), plaster: new Part(), slate: new Part(), timber: new Part() }
      fineTrack(fine.white, fine.white, F, { gauge: 1.5, r: 0.13, top: 0.4, depth: TRACK.DEPTH, width: 0.85, tie: 1.9 })
      theme(k, F, D, true, fine)
      cutAtDatum(Object.values(fine), 1.1)
      const L = measured(F), at = (x: number, y: number, z: number) => nearest(L, [x, y, z]).s
      const run = train(L, trainCars(), { start: 0, lift: at(-41.8, -9, 5.2), crest: at(-38.2, 32, 39.1), brake: at(40.7, -43, 10.5), creep: 3, chain: 3, losses: [0.012, 0.0004], dwell: 10 }, { pitch: PITCH, base: 1.2, off: 0.05, twist: 1.5, raise: 1.1 })
      console.log(run.report)
      const glb = writeGlb('Flug der Dämonen', MATS.map(([n, material]) => ({ part: fine[n], material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 40, trackLength: 772 }, run)
      Bun.write(new URL('../models/heidepark-flug-der-daemonen.detail.glb', import.meta.url).pathname, glb)
      console.log(`detail: ${Object.values(fine).reduce((s, p) => s + p.triangles, 0)} triangles, ${glb.length} bytes; datum ${D.toFixed(1)} m NHN`)
      const low: Parts = { white: deck, green: supports, brick: new Part(), plaster: stone, slate: roof, timber: new Part() }
      ribbon(deck, F, TRACK, 12)
      theme(k, F, D, false, low)
      cutAtDatum(Object.values(low), 1.1)
      return [{ part: low.brick, material: BRICK }, { part: low.timber, material: TIMBER }]
    },
  })
  console.log('anchor', toLonLat(ANCHOR).map((v) => v.toFixed(7)).join(', '))
}
