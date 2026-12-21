/**
 * Stadtmauer, Treptower Tor to Friedländer Tor, Neubrandenburg: procedural, CC0-1.0.
 * bun generators/neubrandenburg-stadtmauer-nord.ts
 *
 * The longest stretch of the medieval town wall, round the north of the old
 * town: the Fangelturm (Mönchenturm) with its crenellated top and copper
 * spire, the gateway under a stepped gable beside it, ten half-timbered
 * Wiekhäuser, two brick ones rebuilt as they may have stood in the Middle
 * Ages (1. Ringstraße 8 and 6) and two roofless square
 * Wieken. The gap towards the Bahnhof is the real street opening.
 *
 * Frame: x east, y north, z up, metres, about the middle of the section's
 * bounding box (13.26, 53.558664), bearing 0. The tables are in metres east
 * and north of 53.5570, 13.2605, and `origin` is the anchor in them; the kit
 * (walls, houses, stones) comes from neubrandenburg-stadtmauer-ost.ts, whose
 * header explains it. The wall runs clockwise round the town, so the field is
 * on its left; a house's `north` gable is the one the wall arrives at and
 * `south` the one it leaves by, whatever the compass says.
 *
 * Ground: y = 0 is the lowest map terrain under the footprint (15.94 m a.s.l.).
 * Wall tops, doors and steps follow the terrain at each vertex, baked from
 * tools/terrain.ts; everything runs plain down to 0 and the map sets the
 * model 0.3 m down (SINK).
 *
 * Sources:
 * - OpenStreetMap (ODbL): walls way/495069499 480832498 480831956 542482147
 *   542482149 542482152 267092469 267092470 110536631 1050422451 39810444
 *   39810153 495225864 467051459; tower way/110536632; houses (2. Ringstraße
 *   22 to 11, then 8, 6 and 5) way/495069500 480832499 480831957 542482148
 *   542482150 542482151 267092454 267092453 1050422452 363983797 495225861
 *   311402127. The official data put the wall 1.5 to 2.5 m further east on the
 *   west side and the DOM1 about 1 m further north on the north side; it stays
 *   on OSM, so that it meets the map's streets, except for its first 35 m,
 *   which stand 1.2 m west, where the DOM1 has them beside the Treptower Tor.
 * - © GeoBasis-DE/M-V: DOM1 surface model, DGM bare earth and the 20 cm
 *   orthophoto (https://www.geodaten-mv.de/dienste/), read in December 2026.
 * - Photos from Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>).
 *   The tower and its gateway: "20030708320DR Neubrandenburg Fangelturm.jpg",
 *   Jörg Blobelt, CC BY-SA 4.0; "Neubrandenburg Fangelturm 2012.JPG", LasseG,
 *   CC0; "NB-Fangelturm-26-VIII-2007-32.jpg", Botaurus stellaris, CC BY-SA
 *   3.0; "Neubrandenburg Mönchenturm.JPG", Anaconda74, CC0 (field side, house
 *   11 behind it). House 22: "Neubrandenburg, Wiekhaus.jpg", Dguendel, CC BY
 *   3.0, matched by its geotag. Houses 16 to 12: "Die Neubrandenburger
 *   Stadtmauer mit Wiekhäusern und Fangelturm.jpg", Accessfalk, CC BY-SA 3.0,
 *   and Bundesarchiv 183-1986-0521-010 and 183-1984-1228-020, Benno Bartocha,
 *   CC BY-SA 3.0 de, counted back from the tower. House 11: "Neubrandenburg,
 *   Stadtmauer mit Wiekhaus.jpg", Dguendel, CC BY 3.0, and Bundesarchiv
 *   183-Z0210-017 and 183-K0507-0002-001, Benno Bartocha, CC BY-SA 3.0 de.
 *   House 8: "Neubrandenburg Wiekhaus.JPG", Anaconda74, CC0; "NB - Rekonstruierte
 *   Wiekhäuser 2024-08-01.jpg", Botaurus-stellaris, CC BY-SA 3.0 (also 6, 5
 *   and the first Wieke); "NB-Wieckhaus-Rekonstruktionsversuch-19-Jh-26-VIII-
 *   2007-30.jpg", Botaurus, public domain. House 6 from the field:
 *   "Neubrandenburg Wiekhaus Wall.JPG", Anaconda74, CC0. The gateway beside the
 *   Treptower Tor: "19 Neubrandenburg 027.jpg", Tilman2007, CC BY-SA 3.0.
 *
 * Measured: the plan (OSM); ridge heights and directions of the timber-framed
 * houses (DOM1); the tower's walk, parapet and lower spire (DOM1, 18.7 and
 * 20.1 m over the lane; its highest cell is 23.9 m). OSM gives the tower 25 m;
 * the 2003 photo, scaled by the shaft's width, puts the tip of its cross
 * flower 26 m over the lane, with
 * the copper ending at 24.6 m, and the model follows them. Wall height, fitted
 * by eye to the DOM1, whose 1 m cells read a thin wall low, and to the photos:
 * 5.3 to 6.2 m over the lane with the coping, 6.2 to 6.7 m between house 8 and
 * the second Wieke, 5 m at the Friedländer Tor.
 * Estimated from photos: the tower's openings and frieze, the gateways (3 m
 * wide and 3.9 m high beside the tower, 2 m and 4 m beside the Treptower Tor),
 * the stepped gable, jetties, storeys, eaves, timber patterns, windows, doors;
 * all heights of houses 8 and 6 (trees hide both in the DOM1).
 * Typical, not photographed: all of houses 21 and 18; the far gable of 22; the
 * field sides of every timber-framed house but 11 (there the window is a
 * guess); the lane fronts of 16 to 12, whose photos look along the wall, in the
 * number and place of their windows; lane detail of 5, seen from 110 m; the
 * field side of 8; the second Wieke.
 *
 * The wall ends plainly 7 to 9 m short of the Friedländer Tor: the orthophoto
 * and the DOM1 show a path through the gap. At the Treptower Tor the short
 * jamb of the open gateway ends just inside the tower's battered face.
 *
 * Detail model: the fieldstones as packed, flat, irregular cushions in the
 * wall's own colour, about three times their real size, on the whole lane
 * side, on the bastions and on the field side of the first 35 m, beside the
 * Fangelturm and from there to x -15. The rest of the field side is left
 * plain to keep the file small, though it is fieldstone too and a footpath
 * runs along the moat below it. Also the tower's frieze, the tracery of the
 * gable, glazing bars, every rail, laps in the tile. Left out: street lamps on
 * the wall, gutters, signs, the roof lights of house 22, the low brick door
 * blocked up at the tower's foot.
 */
import type { V3 } from './mesh'
import { boulders, level, portal, save, type Face, type House, type Kit, type Mat, type Node, type Section, type XY } from './neubrandenburg-stadtmauer-ost'

/** The pedestrian gateway beside the Treptower Tor, and the high one under the stepped gable beside the Fangelturm. */
const TREPTOWER: [Node, Node] = [[-358.6, 5.75, 17.01, 5.5, 0.6, 17.01, 17.0], [-358.6, 7.75, 16.99, 5.5, 0.6, 16.99, 17.0]]
const FANGEL: [Node, Node] = [[-59.683, 343.719, 17.23, 5.07, 0.6, 17.23, 17.25], [-56.938, 344.93, 17.22, 5.1, 0.6, 17.22, 17.24]]
/** [x, y, terrain at the lane foot, height over it, half thickness, terrain at the inner and the outer foot] */
const RUNS: Node[][] = [
  [[-358.6, 5.2, 17.03, 5.5, 0.6, 17.03, 17.0], TREPTOWER[0]], // the jamb at the Treptower Tor
  [ // the west side and round to the Fangelturm
    TREPTOWER[1], [-358.6, 22, 16.94, 5.61, 0.6, 16.94, 16.88], [-358.2, 34, 16.94, 5.69, 0.6, 16.94, 16.84], [-357.1, 52, 16.71, 5.86, 0.6, 16.71, 16.51],
    [-355.1, 71.5, 16.94, 5.59, 0.6, 16.94, 16.77], [-349.9, 93.5, 16.76, 5.38, 0.6, 16.76, 16.64], [-346.4, 104.2, 17.04, 5.15, 0.6, 17.04, 17.08],
    [-343, 113.4, 16.86, 5.34, 0.6, 16.86, 16.68], [-338.1, 128.6, 17.13, 5.2, 0.6, 17.13, 16.89], [-333.2, 137.2, 17.05, 5.18, 0.6, 17.05, 16.92],
    [-325.8, 149.4, 16.7, 5.59, 0.6, 16.7, 16.21], [-317.3, 161.1, 17.28, 5.09, 0.6, 17.28, 17.22], [-306.6, 172.8, 16.66, 5.58, 0.6, 16.66, 16.19],
    [-295.9, 184.5, 16.92, 5.17, 0.6, 16.92, 16.63], [-286, 194.3, 16.67, 5.24, 0.6, 16.67, 16.37], [-276.8, 203.3, 16.66, 5.09, 0.6, 16.66, 16.63],
    [-267.9, 211.8, 16.62, 5.13, 0.6, 16.62, 16.5], [-252.5, 226.3, 16.67, 5.4, 0.6, 16.67, 16.16], [-240.8, 235.5, 17.15, 5.27, 0.6, 17.15, 16.76],
    [-229.2, 244.6, 16.97, 5.61, 0.6, 16.97, 16.36], [-212.7, 255.4, 17.33, 5.37, 0.6, 17.33, 16.97], [-205.2, 260.2, 17.36, 5.36, 0.6, 17.36, 16.95],
    [-194.1, 267.2, 17.04, 5.63, 0.6, 17.04, 16.24], [-183.1, 274.1, 17.32, 5.16, 0.6, 17.32, 16.83], [-176.4, 278.4, 17.28, 4.86, 0.6, 17.28, 16.83],
    [-165.6, 285.3, 16.9, 4.96, 0.6, 16.9, 16.12], [-154.1, 292.5, 17.19, 4.86, 0.6, 17.19, 16.78], [-147.4, 296.6, 17.05, 5.11, 0.6, 17.05, 16.58],
    [-138, 302.9, 16.67, 5.67, 0.6, 16.67, 16.01], [-126.3, 309.6, 17.17, 5.24, 0.6, 17.17, 16.69], [-120.1, 313.3, 17.03, 5.42, 0.6, 17.03, 16.65],
    [-109, 319.4, 16.8, 5.74, 0.6, 16.8, 16.17], [-98.1, 325.4, 16.99, 5.67, 0.6, 16.99, 16.88], [-91.1, 329.3, 17.06, 5.67, 0.6, 17.06, 17.06],
    [-79.9, 335.5, 16.84, 5.9, 0.6, 16.84, 16.49], [-67.2, 341.3, 17.25, 5.67, 0.6, 17.25, 17.24],
  ],
  [[-61.879, 342.751, 17.25, 5.02, 0.6, 17.25, 17.28], FANGEL[0]], // between the Fangelturm and its gateway
  [ // to the Bahnhof
    FANGEL[1], [-48, 348.871, 17.12, 5.73, 0.6, 17.12, 16.79], [-40, 352.4, 17.13, 5.86, 0.6, 17.13, 16.56], [-33.5, 355.3, 17.24, 5.75, 0.6, 17.24, 16.93],
    [-30, 356.9, 16.96, 6.04, 0.6, 16.96, 16.66], [-14.9, 361.8, 16.74, 6.04, 0.6, 16.74, 16.1], [-2.7, 364.6, 17.6, 5.83, 0.6, 17.6, 17.17],
    [14.7, 365.2, 17.85, 5.74, 0.6, 17.85, 17.87],
  ],
  [[93.2, 357.6, 17.81, 6.31, 0.6, 17.81, 17.57], [104.5, 356.2, 17.76, 6.38, 0.6, 17.76, 17.19], [115.5, 354.9, 18.0, 6.16, 0.6, 18.0, 17.9]],
  [ // the first square Wieke, its back lower than the wall
    [115.2, 354.6, 18.0, 3.85, 0.45, 18.0, 17.89], [115.6, 358.43, 17.77, 3.98, 0.45, 18.0, 16.84], [122.4, 357.7, 17.7, 4.05, 0.45, 18.0, 17.0], [122.05, 354.0, 18.06, 3.72, 0.45, 18.06, 18.13],
  ],
  [
    [122, 354.2, 18.12, 5.94, 0.6, 18.12, 18.07], [136, 352.8, 18.17, 6.12, 0.6, 18.17, 17.46], [149.8, 351.4, 18.1, 6.14, 0.6, 18.1, 17.52],
    [157, 349.1, 18.06, 6.31, 0.6, 18.06, 18.08], [168.2, 345.1, 17.84, 6.57, 0.6, 17.84, 17.32], [179.2, 340.5, 17.69, 6.35, 0.6, 17.69, 17.41],
    [184.5, 337.4, 17.64, 6.23, 0.6, 17.64, 17.62], [190.7, 333.3, 17.51, 6.21, 0.6, 17.51, 17.5], [205.7, 323.5, 17.25, 6.3, 0.6, 17.25, 17.01],
    [215.7, 316.3, 17.51, 6.15, 0.6, 17.51, 17.91], [225.8, 309, 17.47, 6.21, 0.6, 17.47, 17.11], [237.6, 298.7, 17.53, 5.72, 0.6, 17.53, 17.46],
  ],
  [ // the second one
    [237.3, 298.4, 17.56, 4.39, 0.45, 17.56, 17.52], [240.6, 301.8, 17.25, 4.61, 0.45, 17.5, 16.73], [245.1, 297.4, 17.23, 4.55, 0.45, 17.5, 17.07], [241.9, 294.1, 17.57, 4.39, 0.45, 17.57, 17.51],
  ],
  [ // to the Friedländer Tor's forecourt
    [242.1, 294.3, 17.54, 5.6, 0.6, 17.54, 17.57], [252.6, 282.8, 17.62, 5.37, 0.6, 17.62, 17.02], [264.8, 265.3, 17.88, 4.95, 0.6, 17.88, 17.62],
    [277.1, 247.8, 18.01, 4.82, 0.6, 18.01, 17.81], [283.8, 235.4, 18.15, 4.68, 0.6, 18.15, 18.12], [288.6, 226.8, 18.33, 4.53, 0.6, 18.33, 18.38],
  ],
]

const HOUSES: House[] = [
  { // "Neubrandenburg, Wiekhaus.jpg", from the lane to the south of it
    way: 495069500, c: [-344.56, 109.28], dir: [3.1, 8.2], ground: 16.98, L: 8.2, vi: -1.9, vo: 3.8, fall: 0.3,
    jetty: 2.6, base: 3.4, eave: 7.2, eaveLane: 6.3, ridgeAt: 1.3, ridge: 10.4, rails: [3.55, 5.0, 7.9, 9.1],
    lane: { posts: [-4.1, -1.9, 1.9, 4.1], windows: [[-0.9, 3.75, 1.15, 1.1, 2], [0.95, 3.75, 1.15, 1.1, 2]] },
    field: { posts: [-4.1, -1.4, 1.4, 4.1], braces: [[3.85, 3.6, 2.8, 6.9], [-3.85, 3.6, -2.8, 6.9]], windows: [[0, 4.6, 1.0, 0.9, 2]] },
    north: { posts: [-1.9, -0.85], braces: [[-1.0, 2.85, -1.7, 4.9]] }, south: { posts: [-1.9, 0.4, 2.1, 3.8], windows: [[1.25, 8.05, 0.7, 0.75]] },
    shop: { u0: -2.6, u1: 2.6, door: 1.5, windows: [[-0.9, 1.3, 1.1, 0.95]] }, mason: { side: 'north', from: -0.65 },
  },
  { // 2. Ringstraße 21
    way: 480832499, c: [-335.68, 132.85], dir: [4.9, 8.6], ground: 17.12, L: 9.6, vi: -1.6, vo: 5.2, fall: 0.8,
    jetty: 2.7, base: 3.9, eave: 7.2, ridge: 11.4, rails: [4.7, 5.5, 8.5, 9.8],
    lane: { posts: [-4.8, -3.2, -1.6, 0, 1.6, 3.2, 4.8], windows: [[-2.4, 3.3, 0.8, 1.1], [0.8, 3.3, 0.8, 1.1], [-2.4, 5.7, 0.8, 1.0], [0.8, 5.7, 0.8, 1.0]] },
    field: { posts: [-4.8, -1.6, 1.6, 4.8], braces: [[4.55, 4.1, 3.4, 6.9], [-4.55, 4.1, -3.4, 6.9]], windows: [[0, 5.1, 1.0, 0.9, 2]] },
    north: { posts: [-1.6, 0.6, 2.9, 5.2], windows: [[1.75, 7.45, 0.75, 0.8]] }, south: { posts: [-1.6, 0.6, 2.9, 5.2], windows: [[1.75, 7.45, 0.75, 0.8]] },
    shop: { u0: -2.8, u1: 2.8, door: 0.4, windows: [[-1.5, 1.3, 0.7, 0.95]] },
  },
  { // 2. Ringstraße 18
    way: 480831957, c: [-270.63, 209.22], dir: [5.5, 5.2], ground: 16.7, L: 7.2, vi: -1.4, vo: 4.2, fall: 0.3,
    jetty: 2.6, base: 3.8, eave: 7.1, ridge: 11.2, rails: [4.6, 5.4, 8.3, 9.5],
    lane: { posts: [-3.6, -2.0, -0.7, 0.7, 2.0, 3.6], windows: [[-1.35, 3.2, 0.7, 1.05], [1.35, 3.2, 0.7, 1.05], [-1.35, 5.6, 0.7, 1.0], [1.35, 5.6, 0.7, 1.0]] },
    field: { posts: [-3.6, -1.3, 1.3, 3.6], braces: [[3.35, 4.0, 2.4, 6.8], [-3.35, 4.0, -2.4, 6.8]], windows: [[0, 5.0, 1.0, 0.9, 2]] },
    north: { posts: [-1.4, 0.4, 2.3, 4.2], windows: [[1.35, 7.35, 0.7, 0.75]] }, south: { posts: [-1.4, 0.4, 2.3, 4.2], windows: [[1.35, 7.35, 0.7, 0.75]] },
    shop: { u0: -2.5, u1: 2.5, door: -0.3, windows: [[1.45, 1.3, 0.65, 0.95]] },
  },
  { // "Die Neubrandenburger Stadtmauer mit Wiekhäusern und Fangelturm.jpg", the near house
    way: 542482148, c: [-208.92, 257.82], dir: [7.5, 4.8], ground: 17.5, L: 8.4, vi: -1.56, vo: 4.7, fall: 1.5,
    jetty: 2.75, base: 4.0, eave: 7.5, ridge: 11.2, rails: [5.75, 8.8],
    lane: { posts: [-4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2], windows: [[-2.1, 3.5, 0.75, 1.1], [0.7, 3.5, 0.75, 1.1], [-2.1, 6.0, 0.75, 1.0], [0.7, 6.0, 0.75, 1.0]] },
    field: { posts: [-4.2, -1.4, 1.4, 4.2], braces: [[3.95, 4.2, 2.9, 7.2], [-3.95, 4.2, -2.9, 7.2]], windows: [[0, 5.3, 1.0, 0.9, 2]] },
    north: { posts: [-1.56, 0.35, 2.6, 4.7], braces: [[-0.95, 2.95, -0.2, 5.6], [0.55, 5.95, 1.15, 8.6]] }, south: { posts: [-1.56, 0.35, 2.6, 4.7], windows: [[1.5, 7.6, 0.7, 0.75]] },
    shop: { u0: -2.6, u1: 2.6, door: -1.4, windows: [[0.4, 1.35, 0.7, 0.95], [1.7, 1.35, 0.7, 0.95]] },
  },
  { // Bundesarchiv 183-1984-1228-020, the near house; 183-1986-0521-010, the first
    way: 542482150, c: [-179.78, 276.23], dir: [6.7, 4.3], ground: 17.54, L: 7.4, vi: -1.5, vo: 3.9, fall: 1.5,
    jetty: 2.5, base: 3.2, eave: 5.35, ridge: 8.95, rails: [3.5, 6.1, 7.3],
    lane: { posts: [-3.7, -2.2, -1.4, -0.6, 0.6, 1.8, 3.7], braces: [[3.45, 2.8, 2.9, 5.0]], windows: [[-2.95, 3.65, 0.85, 1.1, 2], [1.2, 3.75, 0.7, 0.95]] },
    field: { posts: [-3.7, -1.3, 1.3, 3.7], braces: [[3.45, 3.4, 2.5, 5.0], [-3.45, 3.4, -2.5, 5.0]], windows: [[0, 4.0, 1.0, 0.8, 2]] },
    north: { posts: [-1.5, 0.0, 2.0, 3.9], braces: [[0.2, 3.6, 0.6, 5.1]], windows: [[-1.14, 3.65, 0.42, 1.1], [1.25, 6.2, 0.6, 0.8]] }, south: { posts: [-1.5, 0.2, 2.0, 3.9], windows: [[1.2, 5.6, 0.65, 0.75]] },
    shop: { u0: -2.7, u1: 2.5, door: 0.2, windows: [[-1.5, 1.35, 0.8, 0.95]] },
    arch: { side: 'north', off: 0.95 },
  },
  { // 183-1986-0521-010, the second house
    way: 542482151, c: [-150.74, 294.56], dir: [6.7, 4.1], ground: 17.44, L: 7.2, vi: -1.5, vo: 3.8, fall: 1.4,
    jetty: 2.6, base: 3.3, eave: 5.6, ridge: 9.7, rails: [3.75, 6.8, 8.1],
    lane: { posts: [-3.6, -2.4, 0.3, 1.5, 3.6], braces: [[3.35, 2.9, 2.6, 5.3]], windows: [[-1.05, 3.95, 2.1, 1.15, 3]] },
    field: { posts: [-3.6, -1.2, 1.2, 3.6], braces: [[3.35, 3.5, 2.4, 5.3], [-3.35, 3.5, -2.4, 5.3]], windows: [[0, 4.2, 1.0, 0.8, 2]] },
    north: { posts: [-1.5, 0.2, 1.9, 3.8], braces: [[-1.0, 3.9, -0.65, 5.4]] }, south: { posts: [-1.5, 0.2, 1.9, 3.8], windows: [[1.1, 5.85, 0.7, 0.8]] },
    shop: { u0: -2.5, u1: 2.5, door: -0.6, windows: [[1.2, 1.35, 0.75, 0.95]] },
  },
  { // 183-1986-0521-010, the third house
    way: 267092454, c: [-123.19, 311.46], dir: [6.2, 3.7], ground: 17.26, L: 6.7, vi: -1.55, vo: 3.7, fall: 1.4,
    jetty: 2.7, base: 4.0, eave: 7.8, ridge: 11.8, rails: [4.9, 5.6, 9.0, 10.3],
    lane: { posts: [-3.35, -2.0, -0.7, 0.7, 2.0, 3.35], windows: [[-1.35, 3.35, 0.7, 1.15], [1.35, 3.35, 0.7, 1.15], [-1.35, 5.95, 0.7, 1.15], [1.35, 5.95, 0.7, 1.15]] },
    field: { posts: [-3.35, -1.2, 1.2, 3.35], braces: [[3.1, 4.2, 2.2, 7.5], [-3.1, 4.2, -2.2, 7.5]], windows: [[0, 5.4, 1.0, 0.9, 2]] },
    north: { posts: [-1.55, 0.2, 1.9, 3.7], windows: [[-1.17, 3.35, 0.44, 1.15], [-1.12, 5.95, 0.5, 1.15]] }, south: { posts: [-1.55, 0.2, 1.9, 3.7], windows: [[1.05, 8.1, 0.65, 0.7]] },
    shop: { u0: -2.4, u1: 2.4, door: -0.4, windows: [[1.35, 1.35, 0.65, 0.95]] },
  },
  { // 183-1986-0521-010, the fourth house, beside the Fangelturm
    way: 267092453, c: [-94.58, 327.36], dir: [7, 3.9], ground: 17.01, L: 7.4, vi: -1.5, vo: 3.9, fall: 0.5,
    jetty: 2.6, base: 3.8, eave: 7.6, ridge: 11.8, rails: [4.7, 5.4, 8.9, 10.2],
    lane: { posts: [-3.7, -2.3, -0.8, 0.8, 2.3, 3.7], windows: [[-1.55, 3.25, 0.75, 1.1], [1.55, 3.25, 0.75, 1.1], [-1.55, 5.75, 0.75, 1.1], [1.55, 5.75, 0.75, 1.1]] },
    field: { posts: [-3.7, -1.3, 1.3, 3.7], braces: [[3.45, 4.0, 2.5, 7.3], [-3.45, 4.0, -2.5, 7.3]], windows: [[0, 5.1, 1.0, 0.9, 2]] },
    north: { posts: [-1.5, 0.35, 2.1, 3.9], windows: [[-1.15, 3.3, 0.4, 0.95], [-1.08, 5.8, 0.45, 0.95]] }, south: { posts: [-1.5, 0.35, 2.1, 3.9], windows: [[1.2, 7.9, 0.7, 0.7]] },
    shop: { u0: -2.6, u1: 2.6, door: 0.3, windows: [[-1.5, 1.35, 0.7, 0.95]] },
  },
  { // "Neubrandenburg, Stadtmauer mit Wiekhaus.jpg", Bundesarchiv 183-Z0210-017 and 183-K0507-0002-001, from the east; "Neubrandenburg Mönchenturm.JPG" for the field side
    way: 1050422452, c: [-36.73, 353.86], dir: [6.5, 2.9], ground: 17.41, L: 6.6, vi: -2.0, vo: 3.6, fall: 1.4,
    jetty: 2.5, base: 3.2, eave: 5.6, eaveLane: 5.5, ridgeAt: 0.7, ridge: 8.9, rails: [4.0, 5.55, 6.6, 7.75],
    lane: { posts: [-3.3, -1.9, 0.9, 3.3], windows: [[-0.5, 3.75, 2.1, 1.25, 3]] },
    field: { posts: [-3.3, -1.2, 1.2, 3.3], braces: [[3.05, 3.4, 2.2, 5.3], [-3.05, 3.4, -2.2, 5.3]], windows: [[0, 4.1, 1.0, 0.85, 2]] }, slits: [[1.2, 1.5, 1]],
    north: { posts: [-2.0, 0.3, 1.9, 3.6], windows: [[1.1, 5.9, 0.65, 0.7]] }, south: { posts: [-2.0, 2.0, 3.6], braces: [[-1.6, 5.4, -0.9, 2.7]], windows: [[0.55, 6.75, 0.6, 0.85]] },
    shop: { u0: -2.2, u1: 2.6, door: -0.3, windows: [[1.4, 1.3, 1.0, 0.95]] },
  },
  { // "NB - Rekonstruierte Wiekhäuser 2024-08-01.jpg", the timber-framed house at the far right
    way: 311402127, c: [187.6, 335.35], dir: [6.2, -4.1], ground: 17.57, L: 6.9, vi: -1.35, vo: 3.8, fall: 0.2,
    jetty: 2.5, base: 3.2, eave: 5.35, ridge: 9.2, rails: [3.6, 6.5, 7.8],
    lane: { posts: [-3.45, -2.1, -0.7, 0.7, 2.1, 3.45], windows: [[-1.4, 3.8, 0.75, 1.0], [1.4, 3.8, 0.75, 1.0]] },
    field: { posts: [-3.45, -1.2, 1.2, 3.45], braces: [[3.2, 3.4, 2.3, 5.1], [-3.2, 3.4, -2.3, 5.1]], windows: [[0, 4.0, 1.0, 0.8, 2]] },
    north: { posts: [-1.35, 0.35, 2.0, 3.8], braces: [[-1.1, 2.7, -0.2, 5.1]], windows: [[1.2, 5.6, 0.65, 0.75]] }, south: { posts: [-1.35, 0.35, 2.0, 3.8], windows: [[1.2, 5.6, 0.65, 0.75]] },
    shop: { u0: -2.4, u1: 2.4, door: 0.3, windows: [[-1.4, 1.3, 0.65, 0.95]] },
  },
]

// ------------------------------------------------------------- what is its own

const neg = (a: V3): V3 => [-a[0], -a[1], -a[2]]
/** A local frame on the wall: u along it, v to the field, z over `ground`; z <= -50 means y = 0. */
type Spot = { at: (u: number, v: number, z: number) => V3; E: V3; O: V3; g: number }
function spot(s: Section, c: XY, dir: XY, ground: number): Spot {
  const L = Math.hypot(...dir), e: XY = [dir[0] / L, dir[1] / L], x = c[0] - s.origin[0], y = c[1] - s.origin[1], g = level(s, ground)
  return { at: (u: number, v: number, z: number): V3 => [x + e[0] * u - e[1] * v, y + e[1] * u + e[0] * v, z <= -50 ? 0 : g + z], E: [e[0], e[1], 0], O: [-e[1], e[0], 0], g }
}
/** An upright box; `open` lists the faces left out: n(orth, -u), s(outh, +u), l(ane), f(ield), t(op); b adds its underside. */
function box(k: Kit, p: Spot, m: Mat, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, open = '') {
  const q = (a: XY, b: XY, n: V3) => k.quad(m, p.at(...a, z0), p.at(...b, z0), p.at(...b, z1), p.at(...a, z1), n)
  if (!open.includes('l')) q([u0, v0], [u1, v0], neg(p.O))
  if (!open.includes('f')) q([u0, v1], [u1, v1], p.O)
  if (!open.includes('n')) q([u0, v0], [u0, v1], neg(p.E))
  if (!open.includes('s')) q([u1, v0], [u1, v1], p.E)
  if (!open.includes('t')) k.quad(m, p.at(u0, v0, z1), p.at(u1, v0, z1), p.at(u1, v1, z1), p.at(u0, v1, z1), [0, 0, 1])
  if (open.includes('b')) k.quad(m, p.at(u0, v0, z0), p.at(u1, v0, z0), p.at(u1, v1, z0), p.at(u0, v1, z0), [0, 0, -1])
}
/** A flat board on a face: in the low model its front alone. */
const pane = (k: Kit, m: Mat, f: Face, s0: number, s1: number, z0: number, z1: number, d: number) => (k.flat ? k.front(m, f, s0, s1, z0, z1, d) : k.rect(m, f, s0, s1, z0, z1, d))
/** A board's edges are a few centimetres; the low model leaves them out. */
const edges = (k: Kit) => (k.flat ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [])
/** A pointed opening's outline, from its sill, half width w. */
const pointed = (c: number, w: number, z0: number, zs: number, z1: number, n: number): XY[] => {
  const h = z1 - zs, r = (h * h + w * w) / 2 / w, right = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const x = w * (1 - i / n); return [c + x, zs + Math.sqrt(Math.max(0, r * r - (r - w + x) ** 2))] })
  return [[c - w, z0], [c + w, z0], ...right, ...right.slice(0, -1).reverse().map(([x, z]: XY): XY => [2 * c - x, z])]
}
/** A blind or dark pointed opening: its filling on the wall's face, in the detail model within a surround of brick. Both reach `deep` behind the face, for a round wall or one seen from its end. */
function niche(k: Kit, f: Face, m: Mat, c: number, w: number, z0: number, zs: number, z1: number, rim = 0.12, deep = 0) {
  const n = k.detail ? 5 : 3
  if (rim && k.detail) k.board('brick', f, pointed(c, w + rim, z0 - rim, zs, z1 + rim, n), 0.08, -deep)
  k.board(m, f, pointed(c, w, z0, zs, z1, n), rim && k.detail ? 0.16 : 0.08, -deep, deep ? [] : edges(k))
}

/** The Fangelturm: centre, ground, and the profile of its shaft, radius and height over the ground. */
const TOWER = { c: [-64.8, 343.3] as XY, ground: 17.1, foot: 3.42, R: 3.3, top: 3.2 }
function fangelturm(k: Kit, s: Section) {
  const T = TOWER, N = k.detail ? 32 : 24, g = level(s, T.ground), C: XY = [T.c[0] - s.origin[0], T.c[1] - s.origin[1]]
  const dir = (i: number, n = N): XY => [Math.sin((2 * Math.PI * i) / n), Math.cos((2 * Math.PI * i) / n)]
  const at = ([x, y]: XY, r: number, z: number): V3 => [C[0] + x * r, C[1] + y * r, z]
  /** A turned surface between two circles; `side` -1 looks inwards. */
  const turn = (m: Mat, r0: number, z0: number, r1: number, z1: number, side = 1) => {
    const dr = r1 - r0, dz = z1 - z0, L = Math.hypot(dr, dz)
    const n = (d: XY): V3 => Math.abs(dz) < 1e-6 ? [0, 0, side] : [(d[0] * dz * side) / L, (d[1] * dz * side) / L, (-dr * side) / L]
    for (let i = 0; i < N; i++) {
      const a = dir(i), b = dir(i + 1), A = at(a, r0, z0), B = at(b, r0, z0), D = at(a, r1, z1), E = at(b, r1, z1), na = n(a), nb = n(b), out = side * (Math.abs(dz) < 1e-6 ? (dr > 0 ? -1 : 1) : 1) > 0
      const put = (p: V3, q: V3, r: V3, u: V3, v: V3, w: V3) => (out ? k.P[m].tri(p, r, q, undefined, undefined, undefined, [u, w, v]) : k.P[m].tri(p, q, r, undefined, undefined, undefined, [u, v, w]))
      if (r0 > 1e-6) put(A, E, B, na, nb, nb)
      if (r1 > 1e-6) put(A, D, E, na, na, nb)
    }
  }
  const plinth = g + 0.55, roll = g + 17.6, walk = g + 18.75, parapet = g + 19.15, merlon = g + 20.0
  turn('stone', T.foot, 0, T.foot, plinth); turn('stone', T.foot, plinth, T.R, plinth)
  turn('brick', T.R, plinth, T.top, roll)
  // The roll under the parapet, then the parapet, its inside and the walk behind it.
  turn('brick', T.top, roll, 3.52, roll + 0.2); turn('brick', 3.52, roll + 0.2, 3.48, parapet)
  turn('brick', 3.48, parapet, 3.04, parapet); turn('brick', 3.04, walk, 3.04, parapet, -1); turn('stone', 3.04, walk, 1.4, walk)
  // Eighteen merlons.
  const M = 18
  for (let i = 0; i < M; i++) {
    const a = ((i + 0.5) * 2 * Math.PI) / M, d: XY = [Math.sin(a), Math.cos(a)], t: XY = [d[1], -d[0]], h = 0.27
    const p = (r: number, w: number, z: number): V3 => [C[0] + d[0] * r + t[0] * w, C[1] + d[1] * r + t[1] * w, z]
    const D: V3 = [d[0], d[1], 0], W: V3 = [t[0], t[1], 0], r0 = 3.06, r1 = 3.45, z = parapet - 0.04
    k.quad('brick', p(r1, -h, z), p(r1, h, z), p(r1, h, merlon), p(r1, -h, merlon), D)
    k.quad('brick', p(r0, -h, z), p(r0, h, z), p(r0, h, merlon), p(r0, -h, merlon), neg(D))
    for (const q of [-1, 1]) k.quad('brick', p(r0, q * h, z), p(r1, q * h, z), p(r1, q * h, merlon), p(r0, q * h, merlon), [W[0] * q, W[1] * q, 0])
    k.quad('brick', p(r0, -h, merlon), p(r1, -h, merlon), p(r1, h, merlon), p(r0, h, merlon), [0, 0, 1])
  }
  // The copper spire, its brick neck and the cross flower.
  turn('timber', 1.85, walk, 1.15, g + 21.4); turn('timber', 1.15, g + 21.4, 0.32, g + 24.6)
  turn('brick', 0.42, g + 24.6, 0.42, g + 24.75); turn('brick', 0.42, g + 24.75, 0.28, g + 24.75); turn('brick', 0.28, g + 24.75, 0.28, g + 25.25); turn('timber', 0.42, g + 24.6, 0.28, g + 24.6, -1)
  turn('brick', 0.28, g + 25.25, 0, g + 25.35)
  const p = spot(s, T.c, [0.91505, 0.40357], T.ground)
  box(k, p, 'oak', -0.09, 0.09, -0.09, 0.09, 25.2, 26.1)
  box(k, p, 'oak', -0.36, 0.36, -0.1, 0.1, 25.58, 25.76, 'b')
  if (k.detail) box(k, p, 'oak', -0.1, 0.1, -0.36, 0.36, 25.56, 25.78, 'b')

  /** A face on the shaft at a compass bearing. */
  const face = (deg: number, z: number): Face => {
    const a = (deg * Math.PI) / 180, d: XY = [Math.sin(a), Math.cos(a)], t: XY = [-d[1], d[0]], r = T.R + ((T.top - T.R) * (z - 0.55)) / 17.05
    return { at: (u: number, q: number, e: number): V3 => [C[0] + d[0] * (r + e) + t[0] * u, C[1] + d[1] * (r + e) + t[1] * u, g + q], s: [t[0], t[1], 0], n: [d[0], d[1], 0] }
  }
  // The arched door over the lane, the low one behind it, and the loopholes.
  niche(k, face(135, 6.8), 'timber', 0, 0.42, 5.6, 7.1, 7.6, 0.2, 0.12)
  niche(k, face(94, 1.7), 'timber', 0, 0.32, 0.6, 2.5, 2.75, 0.18, 0.12)
  for (const [deg, z0, z1] of [[151, 13.9, 15.2], [311, 14.2, 15.3], [296, 10.9, 12.0], [308, 6.9, 8.2]]) {
    const f = face(deg, z0)
    if (k.detail) k.rect('brick', f, -0.24, 0.24, z0 - 0.16, z1 + 0.16, 0.08, -0.04)
    k.rect('timber', f, -0.1, 0.1, z0, z1, k.detail ? 0.16 : 0.08, -0.04)
  }
  // The frieze: a row of small arched openings between two thin courses.
  if (!k.detail) { turn('timber', T.top + 0.1, g + 16.86, T.top + 0.1, g + 17.04); return }
  for (const z of [16.72, 17.16]) { const r = T.top + 0.07; turn('brick', r, g + z, r, g + z + 0.1); turn('brick', r, g + z + 0.1, T.top, g + z + 0.1); turn('brick', r, g + z, T.top, g + z, -1) }
  const J = 36
  for (let i = 0; i < J; i++) { const f = face(((i + 0.5) * 360) / J, 17); k.board('timber', f, [[-0.13, 16.82], [0.13, 16.82], [0.13, 17.02], [0, 17.14], [-0.13, 17.02]], 0.035, -0.04) }
}

/** The stepped brick gable over the gateway beside the Fangelturm, three blind arches in it on either side. */
function gable(k: Kit, s: Section) {
  const p = spot(s, [-59.5 + 0.91505 * 1.2, 343.8 + 0.40357 * 1.2], [0.91505, 0.40357], 17.22), z0 = 4.55, z1 = 5.75, t = 0.68, v = 0.4
  box(k, p, 'brick', -2.2, 2.2, -t, t, z0, z1, 'b')
  const steps: XY[] = [[0.72, 8.75], [1.55, 7.75], [2.1, 6.55]]
  let a = 0
  for (const [b, top] of steps) {
    for (const m of a ? [-1, 1] : [1]) {
      const u0 = a ? Math.min(m * a, m * b) : -b, u1 = a ? Math.max(m * a, m * b) : b
      for (const q of [-1, 1]) k.quad('brick', p.at(u0, q * v, z1), p.at(u1, q * v, z1), p.at(u1, q * v, top), p.at(u0, q * v, top), [p.O[0] * q, p.O[1] * q, 0])
      for (const q of a ? [m] : [-1, 1]) k.quad('brick', p.at(q * b, -v, z1), p.at(q * b, v, z1), p.at(q * b, v, top), p.at(q * b, -v, top), [p.E[0] * q, p.E[1] * q, 0])
      // Its saddle of tiles.
      const c0 = u0 - (a && m > 0 ? 0.04 : 0.1), c1 = u1 + (a && m < 0 ? 0.04 : 0.1), r = v + 0.12
      for (const q of [-1, 1]) {
        k.quad('brick', p.at(c0, q * r, top), p.at(c1, q * r, top), p.at(c1, 0, top + 0.4), p.at(c0, 0, top + 0.4), [p.O[0] * q, p.O[1] * q, 1.3])
        k.tri('brick', p.at(q > 0 ? c1 : c0, -r, top), p.at(q > 0 ? c1 : c0, r, top), p.at(q > 0 ? c1 : c0, 0, top + 0.4), [p.E[0] * q, p.E[1] * q, 0])
      }
      k.quad('brick', p.at(c0, -r, top), p.at(c1, -r, top), p.at(c1, r, top), p.at(c0, r, top), [0, 0, -1])
    }
    a = b
  }
  for (const q of [-1, 1]) {
    const f: Face = { at: (u: number, z: number, d: number) => p.at(u, q * (v + d), z), s: p.E, n: [p.O[0] * q, p.O[1] * q, 0] }
    niche(k, f, 'plaster', -1.08, 0.24, 5.95, 7.05, 7.4, 0.12, 0.02); niche(k, f, 'plaster', 1.08, 0.24, 5.95, 7.05, 7.4, 0.12, 0.02)
    niche(k, f, 'plaster', 0, 0.28, 6.0, 7.85, 8.3, 0.12, 0.02)
    if (k.detail) for (const [c, z] of [[-1.08, 6.85], [1.08, 6.85], [0, 7.7]]) for (const m of [-1, 1]) k.board('brick', f, [[c - 0.2, z - m * 0.24 - 0.05], [c + 0.2, z + m * 0.24 - 0.05], [c + 0.2, z + m * 0.24 + 0.05], [c - 0.2, z - m * 0.24 + 0.05]], 0.23, 0.12)
  }
}

/** A hipped roof of tiles over u0..u1, v0..v1, its ridge of half length h, closed below. */
function hipped(k: Kit, p: Spot, u0: number, u1: number, v0: number, v1: number, z: number, top: number, h: number) {
  const c = (u0 + u1) / 2, m = (v0 + v1) / 2, t = 0.14, A = p.at(c - h, m, top), B = p.at(c + h, m, top)
  box(k, p, 'timber', u0, u1, v0, v1, z, z + t, 'tb')
  const q = (u: number, v: number) => p.at(u, v, z + t), up = (n: V3, w: number): V3 => [n[0], n[1], w]
  k.quad('brick', q(u0, v0), q(u1, v0), B, A, up(neg(p.O), 1)); k.quad('brick', q(u0, v1), q(u1, v1), B, A, up(p.O, 1))
  k.tri('brick', q(u0, v0), q(u0, v1), A, up(neg(p.E), 1)); k.tri('brick', q(u1, v0), q(u1, v1), B, up(p.E, 1))
  if (!k.detail) return
  // The ridge and hip tiles.
  const cap = (a: [number, number, number], b: [number, number, number]) => {
    const du = b[0] - a[0], dv = b[1] - a[1], L = Math.hypot(du, dv), x = (-dv / L) * 0.14, y = (du / L) * 0.14, P = (o: [number, number, number], s2: number, dz: number) => p.at(o[0] + x * s2, o[1] + y * s2, o[2] + dz)
    const n: V3 = [p.E[0] * x + p.O[0] * y, p.E[1] * x + p.O[1] * y, 0]
    for (const s2 of [-1, 1]) k.quad('brick', P(a, s2, -0.2), P(b, s2, -0.2), P(b, 0, 0.14), P(a, 0, 0.14), [n[0] * s2 * 7, n[1] * s2 * 7, 1])
    for (const [o, d] of [[a, -1], [b, 1]] as [[number, number, number], number][]) k.tri('brick', P(o, -1, -0.2), P(o, 1, -0.2), P(o, 0, 0.14), [(p.E[0] * du + p.O[0] * dv) * d, (p.E[1] * du + p.O[1] * dv) * d, 0])
  }
  cap([c - h, m, top], [c + h, m, top])
  for (const [u, v, r] of [[u0, v0, c - h], [u0, v1, c - h], [u1, v0, c + h], [u1, v1, c + h]]) cap([u + (r - u) * 0.07, v + (m - v) * 0.07, z + t + (top - z - t) * 0.07], [r, m, top])
}

/** 1. Ringstraße 8: the Wiekhaus rebuilt as it may have stood in the Middle Ages, open to the lane in a tall arch, with a gallery under a hipped roof. */
function gallery(k: Kit, s: Section) {
  const p = spot(s, [90.66, 357.95], [6.6, -0.9], 17.8), H = 3.3, F = -0.74, V = 3.9, foot = 4.2
  const lane: Face = { at: (u: number, z: number, d: number) => p.at(u, F - d, z), s: p.E, n: neg(p.O) }
  // The arch: from u -1.2 to 2.2, springing at 3.7, its crown at 5.7; behind it a deep niche of fieldstone.
  const a0 = -1.2, a1 = 2.2, zs = 3.7, crown = 5.7, depth = 2.6, N = k.detail ? 14 : 8, w = (a1 - a0) / 2, c = (a0 + a1) / 2, top = 8.0, hi = 10.3
  const right = pointed(c, w, -0.5, zs, crown, N / 2).slice(2), arc = [...right].reverse() // from the left springing over the crown
  k.quad('brick', p.at(-H, F, -99), p.at(a0, F, -99), p.at(a0, F, top), p.at(-H, F, top), lane.n)
  k.quad('stone', p.at(a1, F, -99), p.at(H, F, -99), p.at(H, F, 0.6), p.at(a1, F, 0.6), lane.n)
  k.quad('brick', p.at(a1, F, 0.6), p.at(H, F, 0.6), p.at(H, F, top), p.at(a1, F, top), lane.n)
  for (let i = 0; i + 1 < arc.length; i++) {
    const [x, y] = [arc[i], arc[i + 1]]
    k.quad('brick', p.at(x[0], F, x[1]), p.at(y[0], F, y[1]), p.at(y[0], F, top), p.at(x[0], F, top), lane.n)
    k.quad('brick', p.at(x[0], F - 0.1, x[1]), p.at(y[0], F - 0.1, y[1]), p.at(y[0], F + depth, y[1]), p.at(x[0], F + depth, x[1]), [p.E[0] * (c - (x[0] + y[0]) / 2), p.E[1] * (c - (x[0] + y[0]) / 2), -1])
    // The ring of brick round it.
    const out = ([u, z]: XY): XY => { const d = Math.hypot(u - c, z - zs + 0.6); return [u + ((u - c) / d) * 0.32, z + ((z - zs + 0.6) / d) * 0.32] }
    k.board('brick', lane, [x, y, out(y), out(x)], 0.1, 0, [0, ...(i ? [3] : []), ...(i + 2 < arc.length ? [1] : [])])
    k.tri('stone', p.at(c, F + depth, zs), p.at(x[0], F + depth, x[1]), p.at(y[0], F + depth, y[1]), neg(p.O))
  }
  k.quad('stone', p.at(a0, F + depth, -99), p.at(a1, F + depth, -99), p.at(a1, F + depth, zs), p.at(a0, F + depth, zs), neg(p.O))
  for (const [u, q] of [[a0, 1], [a1, -1]]) k.quad('stone', p.at(u, F, -99), p.at(u, F + depth, -99), p.at(u, F + depth, zs), p.at(u, F, zs), [p.E[0] * q, p.E[1] * q, 0])
  // Sides and back: fieldstone, then brick, a little battered.
  const b = 0.22
  for (const [u, q] of [[-H, -1], [H, 1]]) {
    const n: V3 = [p.E[0] * q, p.E[1] * q, 0]
    k.quad('stone', p.at(u + q * b, F, -99), p.at(u + q * b, V + b, -99), p.at(u + q * 0.1, V + 0.1, foot), p.at(u + q * 0.1, F, foot), n)
    k.quad('stone', p.at(u + q * 0.1, F, foot), p.at(u + q * 0.1, V + 0.1, foot), p.at(u, V, foot + 0.1), p.at(u, F, foot + 0.1), [n[0], n[1], 1])
    k.quad('brick', p.at(u, F, foot + 0.1), p.at(u, V, foot + 0.1), p.at(u, V, hi), p.at(u, F, hi), n)
    k.quad('stone', p.at(u, F, -99), p.at(u + q * b, F, -99), p.at(u + q * 0.1, F, foot), p.at(u, F, foot + 0.1), lane.n)
    const side: Face = { at: (v: number, z: number, d: number) => p.at(u + q * d, v, z), s: p.O, n }
    pane(k, 'timber', side, 1.1, 1.75, 9.1, 9.8, 0.08)
    pane(k, 'timber', side, 1.35, 1.5, 4.6, 5.5, 0.08)
    const base: Face = { at: (v: number, z: number, d: number) => p.at(u + q * (0.1 + (b - 0.1) * Math.max(0, 1 - z / (p.g + foot)) + d), v, z - p.g), s: p.O, n }
    boulders(k, base, 0.75 * 1, V + 0.05, p.g - 0.2, () => p.g + foot, 900 + q)
  }
  k.quad('stone', p.at(-H - b, V + b, -99), p.at(H + b, V + b, -99), p.at(H + 0.1, V + 0.1, foot), p.at(-H - 0.1, V + 0.1, foot), p.O)
  k.quad('stone', p.at(-H - 0.1, V + 0.1, foot), p.at(H + 0.1, V + 0.1, foot), p.at(H, V, foot + 0.1), p.at(-H, V, foot + 0.1), [p.O[0], p.O[1], 1])
  k.quad('brick', p.at(-H, V, foot + 0.1), p.at(H, V, foot + 0.1), p.at(H, V, hi), p.at(-H, V, hi), p.O)
  const field: Face = { at: (u: number, z: number, d: number) => p.at(u, V + d, z), s: p.E, n: p.O }
  for (const u of [-1.6, 0, 1.6]) pane(k, 'timber', field, u - 0.12, u + 0.12, 6.2, 7.5, 0.08)
  // Four small pointed openings over the arch, and the boarded hatch in the pier.
  for (const u of [-1.35, -0.25, 0.85, 1.95]) {
    k.board('brick', lane, pointed(u, 0.4, 6.15, 7.0, 7.7, k.detail ? 5 : 3), 0.08, 0, edges(k))
    k.board('timber', lane, pointed(u, 0.16, 6.3, 6.85, 7.15, 2), 0.16, 0, edges(k))
  }
  pane(k, 'brick', lane, -2.8, -1.85, 0.3, 3.1, 0.08)
  pane(k, 'timber', lane, -2.62, -2.03, 0.45, 2.92, 0.16)
  // The gallery between its two corner piers.
  const g0 = -2.35, g1 = 2.65, D = F + 1.7
  box(k, p, 'brick', -H, g0, F, D, top, hi, 'nt'); box(k, p, 'brick', g1, H, F, D, top, hi, 'st')
  k.quad('oak', p.at(g0, F, top), p.at(g1, F, top), p.at(g1, D, top), p.at(g0, D, top), [0, 0, 1])
  k.quad('timber', p.at(g0, D, top), p.at(g1, D, top), p.at(g1, D, hi), p.at(g0, D, hi), neg(p.O))
  box(k, p, 'timber', 0.02, 0.28, F + 0.04, F + 0.3, top, hi, 't')
  box(k, p, 'timber', g0, g1, F - 0.06, F + 0.1, top - 0.16, top + 0.08, 'b')
  box(k, p, 'timber', g0, g1, F + 0.1, F + 0.22, 8.85, 9.01, 'nsb')
  if (k.detail) {
    box(k, p, 'timber', g0, g1, F + 0.12, F + 0.2, 8.46, 8.56, 'nsb')
    for (const u of [-1.75, -1.15, -0.55, 0.85, 1.45, 2.05]) box(k, p, 'timber', u - 0.05, u + 0.05, F + 0.11, F + 0.21, top, 8.87, 't')
  }
  hipped(k, p, -H - 0.35, H + 0.35, F - 0.35, V + 0.35, hi, 13.2, 1.5)
}

/** 1. Ringstraße 6: the second one, closed on the lane, with a row of tall slots under its hipped roof. */
function tower6(k: Kit, s: Section) {
  const p = spot(s, [153.43, 350.24], [7.2, -2.3], 18.06), H = 3.65, F = -0.8, V = 3.85, foot = 5.4, hi = 9.2
  box(k, p, 'stone', -H - 0.1, H + 0.1, F, V + 0.1, -99, foot)
  box(k, p, 'brick', -H, H, F + 0.06, V, foot, hi, 't')
  const lane: Face = { at: (u: number, z: number, d: number) => p.at(u, F + 0.06 - d, z), s: p.E, n: neg(p.O) }, field: Face = { at: (u: number, z: number, d: number) => p.at(u, V + d, z), s: p.E, n: p.O }
  const low: Face = { at: (u: number, z: number, d: number) => p.at(u, F - d, z - p.g), s: p.E, n: neg(p.O) }, out: Face = { at: (u: number, z: number, d: number) => p.at(u, V + 0.1 + d, z - p.g), s: p.E, n: p.O }
  boulders(k, low, -H, H, p.g + 0.05, () => p.g + foot, 931); boulders(k, out, -H, H, p.g - 1.2, () => p.g + foot, 932)
  for (const u of [-2.5, -1.25, 0, 1.25, 2.5]) niche(k, lane, 'timber', u, 0.2, 6.9, 8.4, 8.75, 0.13)
  for (const u of [-2.1, -0.7, 0.7, 2.1]) pane(k, 'timber', field, u - 0.22, u + 0.22, 7.3, 8.85, 0.08)
  pane(k, 'timber', out, -0.1, 0.1, p.g + 2.6, p.g + 3.6, 0.24)
  // A loophole in either flank, framed in brick.
  for (const [u, q] of [[-H, -1], [H, 1]]) { const f: Face = { at: (v: number, z: number, d: number) => p.at(u + q * (0.1 + d), v, z), s: p.O, n: [p.E[0] * q, p.E[1] * q, 0] }; pane(k, 'brick', f, 1.6, 2.2, 2.9, 4.2, 0.2); pane(k, 'timber', f, 1.81, 1.99, 3.05, 4.05, 0.28) }
  hipped(k, p, -H - 0.45, H + 0.45, F - 0.4, V + 0.45, hi, 12.2, 1.3)
}

/** House 22's window in its brick gable, and the chimney of house 11. */
function trims(k: Kit, s: Section) {
  const a = HOUSES.find((h: House) => h.way === 495069500)!, b = HOUSES.find((h: House) => h.way === 1050422452)!, p = spot(s, a.c, a.dir, a.ground), q = spot(s, b.c, b.dir, b.ground)
  pane(k, 'timber', { at: (v: number, z: number, d: number) => p.at(-a.L / 2 - d, v, z), s: p.O, n: neg(p.E) }, 0.15, 0.95, 6.6, 7.3, 0.27)
  box(k, q, 'brick', 1.9, 2.6, 1.0, 1.7, 8.2, 10.0)
}

/** The brick-framed tall slot in the wall east of it, and the blind arch in the back of the first square Wieke. */
function slots(k: Kit, s: Section) {
  const a = spot(s, [102.2, 356.49], [11.3, -1.4], 17.77), b = spot(s, [119, 358.06], [6.8, -0.73], 18)
  const f: Face = { at: (u: number, z: number, d: number) => a.at(u, -0.64 - d, z), s: a.E, n: neg(a.O) }, h: Face = { at: (u: number, z: number, d: number) => b.at(u, -0.5 - d, z), s: b.E, n: neg(b.O) }
  niche(k, f, 'timber', 0, 0.22, 3.6, 5.3, 5.6, 0.3)
  niche(k, h, 'timber', -1.2, 0.5, 1.6, 2.3, 2.8, 0.2)
}

/** Where the drawn stones stop: most of the field side, to keep the file small, but for the stretches beside the Treptower Tor and the Fangelturm and the first one east of the Bahnhof gap. */
const bare = (run: number, i: number, sign: number) => sign > 0 && ((run === 1 && i > 2 && i < 36) || (run === 3 && i > 4) || run > 5)

export const SECTION: Section = {
  origin: [-33.03, 185.03], datum: 15.944, runs: RUNS, houses: HOUSES, band: 0.7, stone: [1.54, 1.15, 5], lean: true, bare,
  extras: (k: Kit, s: Section) => { portal(k, s, ...TREPTOWER, 2.6, 4.0); portal(k, s, ...FANGEL, 1.9, 3.9); gable(k, s); fangelturm(k, s); gallery(k, s); tower6(k, s); trims(k, s); slots(k, s) },
}

if (import.meta.main) await save('neubrandenburg-stadtmauer-nord', 'Stadtmauer, Treptower Tor to Friedländer Tor', SECTION)
