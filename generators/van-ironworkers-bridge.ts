/**
 * Ironworkers Memorial Second Narrows Crossing, Vancouver – North Vancouver
 * (1960; Swan, Wooster and Partners) — procedural, CC0-1.0.
 * bun generators/van-ironworkers-bridge.ts
 *
 * The whole structure inside the OSM outline: the steel cantilever deck
 * truss of the main span, its bottom chord sweeping up from the two main
 * piers into an arch under the deck, with the anchor arms south to the
 * Vancouver bluff and north to the first approach pier; the long approach
 * of deck trusses on paired concrete columns across the north half of the
 * Second Narrows and the North Shore flats; the main piers in the water; an
 * abutment at each end. The deck falls the whole way from the bluff to the
 * North Shore, the "humpback" OSM records.
 *
 * Frame: x across (+x east of the axis), y along the bridge toward the
 * North Shore, z up, metres; origin on the axis at the middle of the OSM
 * outline, on the water. Placed at bearing 358.83°, the outline's principal
 * axis. The map owns the roadways; the trusses stand under them, and
 * nothing here is a slab across them.
 *
 * OSM: outline way/378869560 (man_made=bridge, bridge:structure=humpback,
 * Q1477359), y = -659…+659; the road ways (way/23795563, 48608388,
 * 1059700345, 1275279652, highway=motorway, bridge=cantilever) and the two
 * cycleways run on it. No supports or buildings are mapped under it.
 *
 * Published (Wikipedia "Ironworkers Memorial Second Narrows Crossing",
 * Structurae): steel truss cantilever bridge, length 1,292 m, centre span
 * 335 m; opened 1960. No open lidar reaches it (outside the City's 2009
 * footprints; Canada), so all heights are ESTIMATED from photos and the
 * map's terrain, and no ele is tagged.
 *
 * Layout and heights (estimated):
 * - main piers at y = -505 (at the south shore; Mapterhorn's water begins at
 *   y = -520) and y = -170, 335 m apart (published centre span); the north
 *   anchor arm to a pier at y = -30; approach piers every ~49 m from there
 *   to the North Shore (photos 2 and 5; their stations are not measured).
 * - roadway: 48 m at the south end where it meets the bluff (Mapterhorn
 *   47.5–48.5 there); falling gently over the main span (47.5 at the south
 *   pier, 45 at midspan, 40.5 at the north pier, as photo 3's deck line
 *   slopes) and then at 3.1 % to 15.5 m at the north end (y = +659), on the
 *   North Shore fill (Mapterhorn 15 m on the axis there).
 * - main span: the bottom chord springs 6 m over the water at both main
 *   piers and rises in a parabola to meet the deck truss 5 m under the road
 *   at midspan; the anchor arms' bottom chords rise from the piers to the
 *   bluff and to the north anchor pier. Approach deck trusses 5.5 m deep.
 * - Mapterhorn terrain (tools/terrain.ts, 5 m grids on the bluff and the
 *   North Shore) under everything on land: S_GROUND and N_GROUND below.
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * 1. "Ironworkers Memorial Bridge Vancouver BC.jpg", Webgeer (photo-tips.ca),
 *    CC BY-SA 2.5, 2005: the main
 *    span and the south anchor arm from the south bank.
 * 2. "Second Narrows Bridge1.jpg", Kyle Pearce, CC BY-SA 2.0: the arch from
 *    the south bank, the approach piers beyond.
 * 3. "Second Narrows Bridge2.jpg", Kyle Pearce, CC BY-SA 2.0: from the south
 *    bluff: the arch springing at both main piers, the deck falling north.
 * 4. "2nd-narrows-bridge-1.jpg" and "-2.jpg", EdwardFIrvine, CC BY-SA 4.0
 *    (construction, late 1950s): the approach deck trusses on paired
 *    concrete columns.
 * Colour: the trusses' ochre-gold paint, from photos 1–3, pulled to the
 * palette's lightness; pale concrete piers.
 *
 * Doubts: every height and the approach piers' stations are photo-scaled;
 * the anchor arms' exact geometry, the main piers' size and the north
 * abutment's form are estimated; the lattice is drawn with one diagonal per
 * panel and no lateral bracing.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { band, chamferedRect, footedLoft, groundAt, merged, piecewise, stations, truss, type GroundGrid } from './bridge-kit'
import { box, type Skin } from './sf-golden-gate-bridge'
import { finish } from './palette'

const S_GROUND: GroundGrid = { y0: -680, x0: -30, step: 5, z: [
  [42.4, 45.4, 46.4, 46.4, 46.8, 47.2, 47.5, 47.8, 48.3, 49.3, 51.6, 53.7, 54.8], [41.7, 44.8, 46.5, 46.6, 47, 47.4, 47.6, 48, 48.5, 48.8, 50.7, 52.8, 54.3], [40.8, 44.1, 46.5, 46.9, 47.2, 47.6, 47.8, 48.1, 48.5, 48.6, 50, 51.7, 53.4],
  [39.8, 43.3, 46.2, 47, 47.4, 47.7, 48, 48.3, 48.6, 48.7, 49.7, 50.7, 52.1], [38.5, 41.9, 44.7, 46, 46.7, 47.2, 47.6, 47.9, 47.5, 48.6, 49.6, 50.4, 51.3], [37.1, 40, 42.1, 43, 44, 44.7, 45.5, 46.1, 46.1, 47.6, 48.8, 49.8, 50.7],
  [35.7, 37.8, 39.4, 40.2, 41.1, 42, 43, 43.9, 44.6, 45.7, 46.8, 47.7, 48.6], [34.4, 35.7, 37.2, 38.1, 39.1, 40, 40.8, 41.7, 42.4, 43.2, 44.8, 46.1, 46.7], [33.1, 34.1, 35.8, 37, 37.7, 38.4, 39.1, 39.6, 40.2, 40.8, 42.9, 45.1, 45.6],
  [31.1, 32.6, 34.3, 35.8, 36.3, 36.7, 37, 37.4, 37.8, 38.5, 41.2, 44.2, 44.7], [26.8, 28.8, 30.9, 32.8, 34, 34.3, 34.7, 35, 35.5, 36.6, 39.6, 43.1, 43.9], [21.8, 23.7, 25.8, 27.8, 30.1, 30.9, 31.6, 32.2, 33.1, 34.7, 38.7, 41.8, 42.8],
  [19.5, 20.7, 22, 23.7, 25.5, 26.8, 28.2, 29.8, 31.5, 33.6, 38.6, 40.7, 41.4], [17.9, 19.3, 20.1, 21.1, 22.4, 24.2, 26.1, 28.1, 30, 32.2, 36.1, 38.2, 39.9], [15.9, 17.8, 19.3, 20, 20.9, 22.5, 24.2, 25.8, 27.5, 29.4, 30.8, 33, 35.7],
  [14, 16.5, 18.3, 19.5, 20.5, 21.6, 22.7, 23.8, 25, 26.1, 27, 28, 29.4], [12.2, 15.1, 17.1, 18.7, 20.2, 20.9, 21.5, 22.2, 22.7, 23.5, 24.5, 25.3, 25.9], [9.9, 12.2, 14.9, 16.7, 18.3, 19, 19.7, 20.5, 21.3, 22.1, 22.8, 23.3, 23.8],
  [9.1, 9.4, 10.8, 12.9, 14.9, 16.2, 17.5, 18.9, 20.4, 21.4, 21.9, 22.2, 22.6], [9.1, 9.1, 9.1, 9.8, 11.4, 13.3, 15, 16.8, 18.6, 20.6, 21.6, 22, 22.2], [8.9, 9, 9, 9, 9.7, 11.2, 12.8, 14.3, 16.3, 19, 20.7, 21.6, 21.9],
  [8.8, 8.9, 9, 9, 9.2, 10, 11, 12, 13.3, 15.6, 18, 19.7, 21], [8.5, 8.8, 8.9, 8.9, 9, 9.1, 9.4, 9.6, 10, 11.7, 14, 16.2, 18.4], [7, 8.1, 8.7, 8.8, 8.8, 8.8, 8.9, 8.9, 8.9, 9.2, 10.3, 12, 14.3],
  [4.5, 6.2, 7.6, 8.1, 8.6, 8.7, 8.8, 8.8, 8.8, 8.8, 8.9, 9.5, 10.9], [2.9, 3.8, 5, 6.4, 7.8, 8.3, 8.4, 8.6, 8.7, 8.8, 8.8, 8.8, 9], [1.6, 2.4, 3.4, 4.4, 6.1, 7.3, 7.7, 8, 8.5, 8.6, 8.7, 8.7, 8.7],
  [0.6, 1.3, 2.2, 3, 4.2, 5.8, 6.9, 7.3, 7.7, 8.1, 8.4, 8.6, 8.6], [0.1, 0.6, 1.1, 1.7, 2.6, 4.1, 5.3, 5.4, 5.9, 6.5, 7.6, 8.1, 8.4], [0.1, 0.2, 0.4, 0.8, 1.3, 2.4, 3.1, 3.6, 4.1, 4.5, 5.6, 6.7, 7.5],
  [0.1, 0.1, 0.1, 0.3, 0.7, 1.3, 1.8, 2.5, 3.1, 3.5, 4, 4.7, 5.5], [0.1, 0.1, 0.1, 0.1, 0.3, 0.8, 1.2, 1.6, 2.4, 3.2, 3.6, 3.7, 3.9], [0.1, 0.1, 0.1, 0.1, 0.2, 0.4, 0.6, 1, 1.6, 2.4, 3.1, 3.4, 3.4],
  [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.2, 0.5, 0.8, 1.4, 2.5, 3.2, 3.4], [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.2, 0.4, 0.8, 1.4, 2.7, 3.3], [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.3, 0.5, 1.5, 2.7],
  [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.4, 1.7], [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.6], [0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1],
] }
const N_GROUND: GroundGrid = { y0: 180, x0: -30, step: 5, z: [
  [0, 0.1, 0.2, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.2, 0.5], [0.1, 0.2, 0.3, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.2, 0.5], [0.4, 1.2, 1.6, 0.8, 0.2, 0.1, 0.1, 0.1, 0.1, 0.1, 0.2, 0.2, 0.6],
  [2.2, 2.6, 2.6, 2.1, 1.4, 0.8, 0.4, 0.3, 0.2, 0.2, 0.2, 0.6, 1.1], [3, 2.9, 2.8, 2.6, 2.4, 2.1, 1.6, 1.1, 0.8, 0.7, 0.9, 1.7, 2.3], [3.2, 3, 2.9, 2.8, 2.7, 2.6, 2.4, 2.3, 2.2, 2.2, 2.4, 2.6, 2.8],
  [3.4, 3.2, 3.1, 2.9, 2.8, 2.8, 2.7, 2.6, 2.5, 2.6, 2.6, 2.7, 2.8], [3.4, 3.3, 3.2, 3, 2.9, 2.8, 2.8, 2.7, 2.7, 2.7, 2.7, 2.8, 2.8], [3.3, 3.3, 3.3, 3.1, 2.9, 2.8, 2.8, 2.8, 2.7, 2.8, 2.8, 2.8, 2.8],
  [3.3, 3.3, 3.3, 3.1, 2.9, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8], [3.2, 3.3, 3.3, 3.1, 2.9, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8, 2.8], [3.1, 3.3, 3.3, 3.1, 3, 2.9, 2.9, 2.9, 2.8, 2.8, 2.9, 2.9, 2.8],
  [3.1, 3.3, 3.3, 3.2, 3.1, 3, 3, 2.9, 2.9, 2.9, 2.9, 2.9, 2.8], [3.1, 3.3, 3.3, 3.2, 3.3, 3.3, 3.2, 3.1, 3.1, 3, 2.9, 2.9, 2.8], [3.1, 3.3, 3.3, 3.2, 3.4, 3.6, 3.4, 3.3, 3.3, 3.1, 2.9, 2.9, 2.8],
  [3, 3.3, 3.3, 3.2, 3.2, 3.3, 3.2, 3.2, 3.2, 3.1, 3.1, 3, 2.8], [2.9, 3.2, 3.3, 3.3, 3.1, 3.1, 3.1, 3.1, 3.2, 3.4, 3.3, 3, 2.8], [2.9, 3.2, 3.3, 3.3, 3.1, 3.1, 3.2, 3.2, 3.4, 3.8, 3.4, 3.2, 3],
  [2.9, 3.1, 3.3, 3.3, 3.2, 3.1, 3.2, 3.3, 3.7, 3.9, 3.5, 3.3, 3.2], [2.8, 3.1, 3.3, 3.3, 3.2, 3.2, 3.3, 3.5, 3.6, 3.5, 3.4, 3.4, 3], [2.4, 3.1, 3.2, 3.2, 3.2, 3.2, 3.3, 3.4, 3.4, 3.4, 3.3, 3.3, 3],
  [2.1, 3.1, 3.2, 3.2, 3.1, 3.2, 3.4, 3.6, 3.8, 3.6, 3.2, 3.1, 3], [2.1, 3.1, 3.2, 3.2, 3.1, 3.2, 3.7, 4.1, 4.3, 3.8, 3.2, 2.9, 2.9], [2.1, 3.1, 3.2, 3.2, 3.1, 3.2, 3.8, 4.4, 4.8, 4.2, 3.4, 2.9, 2.9],
  [2.5, 3.2, 3.2, 3.2, 3.1, 3.2, 3.7, 4.2, 4.6, 4.4, 3.7, 2.9, 3], [2.6, 3.2, 3.1, 3.1, 3, 3.1, 3.3, 3.7, 4, 3.9, 3.3, 2.9, 3.1], [2.3, 3.1, 3.1, 3.1, 3, 3, 3.1, 3.2, 3.3, 3.2, 2.9, 2.9, 3.1],
  [2.3, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 2.9, 3, 3.3], [2.5, 3.2, 3.2, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.3], [2.7, 3.1, 3.1, 3.1, 3.1, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.1, 3.3],
  [2.8, 3, 3.1, 3.1, 3.2, 3.4, 3.4, 3.4, 3.4, 3.3, 3.2, 3.2, 3.2], [2.9, 3, 3.1, 3.1, 3.2, 3.4, 3.4, 3.4, 3.5, 3.4, 3.4, 3.2, 3.2], [3, 3.1, 3.2, 3.2, 3.2, 3.3, 3.4, 3.4, 3.5, 3.4, 3.5, 3.4, 3.3],
  [3.1, 3.2, 3.2, 3.2, 3.3, 3.3, 3.4, 3.4, 3.4, 3.4, 3.5, 3.6, 3.6], [3.1, 3.2, 3.2, 3.2, 3.3, 3.4, 3.4, 3.4, 3.4, 3.4, 3.5, 3.7, 3.7], [3, 3.1, 3.1, 3.2, 3.3, 3.4, 3.4, 3.4, 3.4, 3.3, 3.4, 3.5, 3.3],
  [3, 3.1, 3.2, 3.2, 3.3, 3.4, 3.4, 3.4, 3.4, 3.3, 3.3, 3.3, 3.1], [3, 3.1, 3.2, 3.2, 3.3, 3.3, 3.4, 3.4, 3.4, 3.3, 3.2, 3.2, 3.1], [3, 3.2, 3.2, 3.1, 3.2, 3.3, 3.4, 3.4, 3.4, 3.2, 3.2, 3.2, 3],
  [3, 3.2, 3.3, 3.1, 3.1, 3.1, 3.2, 3.3, 3.3, 3.1, 3.1, 3.1, 3], [3, 3.2, 3.3, 3.1, 2.9, 2.9, 3, 3, 3.1, 3, 3, 3.1, 3.1], [2.9, 3.2, 3.2, 3, 2.9, 2.8, 2.9, 2.9, 3, 3, 3, 3.1, 3],
  [2.9, 3.2, 3.1, 3, 2.9, 2.8, 2.9, 2.9, 3, 2.9, 3.1, 3, 2.9], [2.9, 3.2, 3.1, 3.1, 3, 3, 3, 3, 2.9, 2.9, 3, 2.9, 2.8], [2.8, 3.2, 3.2, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3, 3, 3, 2.8],
  [2.9, 3.1, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.1, 3.1, 3.1, 2.8], [2.9, 3.1, 3.2, 3.2, 3.2, 3.3, 3.3, 3.3, 3.4, 3.1, 3.1, 3.2, 2.8], [2.8, 3.1, 3.2, 3.2, 3.2, 3.3, 3.4, 3.5, 3.5, 3.2, 3.3, 3.3, 2.8],
  [2.7, 3.1, 3.1, 3.2, 3.2, 3.3, 3.4, 3.4, 3.4, 3.2, 3.3, 3.2, 2.8], [2.7, 3.1, 3.1, 3.1, 3.2, 3.2, 3.3, 3.4, 3.4, 3.3, 3.5, 3.7, 3.1], [2.8, 3, 3.1, 3.1, 3.1, 3.2, 3.3, 3.3, 3.4, 3.4, 3.6, 4.1, 3.6],
  [2.8, 3, 3, 3, 3.1, 3.3, 3.4, 3.4, 3.5, 3.5, 3.7, 3.6, 3], [2.9, 2.9, 3, 3.1, 3.2, 3.4, 3.5, 3.6, 3.6, 3.8, 4.2, 3.8, 2.9], [2.9, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.6, 3.9, 4.3, 4.7, 4, 3.2],
  [2.9, 3, 3, 3.1, 3.1, 3.2, 3.5, 3.9, 4.3, 4.9, 4.8, 4, 4], [2.9, 3, 3, 3.1, 3.1, 3.2, 3.7, 4.4, 5.1, 5.8, 5.6, 3.9, 4.8], [3, 3, 3, 3, 3.1, 3.2, 3.9, 4.9, 5.9, 6.6, 6.1, 4.9, 6.7],
  [3, 3, 3, 3, 3.1, 3.4, 4, 5.1, 6.1, 6.9, 7.3, 7.3, 8.3], [3.1, 3, 3, 3.1, 3.1, 3.4, 4.2, 5.1, 6, 7, 8.2, 8.4, 8.6], [3.1, 3, 3.1, 3.1, 3.1, 3.5, 4.5, 5.5, 6.5, 7.6, 8.6, 8.6, 8.6],
  [3, 3.1, 3.1, 3, 3.1, 3.5, 4.6, 5.9, 7.2, 8.4, 8.6, 8.6, 8.6], [3, 3.1, 3.1, 3.1, 3.3, 3.9, 5, 6.1, 7.4, 8.4, 8.5, 8.6, 8.6], [3.1, 3.1, 3.2, 3.3, 4.3, 5.5, 6.3, 6.9, 7.7, 8.4, 8.3, 8.4, 8.6],
  [3.2, 3.2, 3.4, 4.5, 6.4, 7.5, 7.8, 7.9, 8.2, 8.3, 7.9, 8.3, 8.5], [3.3, 3.6, 4.6, 6.6, 7.9, 8.2, 8.2, 8.3, 8.2, 7.9, 7.4, 8.3, 8.6], [3.9, 5, 6.8, 8, 8.3, 8.2, 7.9, 7.6, 7.2, 6.8, 7.5, 8.5, 8.6],
  [5.1, 7, 8.1, 8.3, 8.3, 7.3, 6.9, 6.7, 6.6, 6.8, 8.2, 8.6, 8.5], [6.9, 8.1, 8.3, 8.2, 7.6, 6.6, 6.8, 7.1, 7.5, 8, 8.5, 8.5, 8.4], [8, 8.2, 8.2, 7.7, 7, 6.7, 7, 7.4, 8, 8.4, 8.4, 8.5, 8],
  [8.2, 8.3, 8.1, 7.8, 7.5, 7.2, 7.4, 7.7, 8, 8.3, 8.4, 8.4, 6.7], [8.2, 8.2, 8.1, 7.8, 7.6, 8, 8.1, 8, 8, 8, 8.1, 7.7, 5.1], [8, 8.1, 8.1, 7.9, 8.2, 8.3, 8.1, 7.9, 7.6, 7.5, 7.5, 6.1, 4],
  [8, 8.1, 8.2, 8.3, 8.3, 8.2, 7.9, 7.6, 7.3, 6.9, 6, 4.4, 3.8], [8.2, 8.3, 8.3, 8.1, 7.8, 7.6, 7.1, 6.7, 6.1, 5.4, 4.4, 3.9, 3.7], [8.3, 8.2, 8, 6.5, 5.4, 5.3, 5.2, 5, 4.7, 4.3, 4, 3.8, 3.7],
  [8.1, 7.7, 6.8, 4.8, 4.4, 4.8, 4.7, 4.5, 4.3, 4, 3.9, 3.8, 3.5], [7, 6.1, 5.1, 4.6, 4.5, 4.6, 4.5, 4.3, 4.1, 4, 3.9, 3.6, 3.4], [5.1, 4.7, 4.4, 4.4, 4.3, 4.4, 4.4, 4.3, 4.1, 4, 3.8, 3.5, 3.3],
  [4.3, 4.3, 4.2, 4.2, 4.1, 4.3, 4.3, 4.3, 4.3, 4, 3.6, 3.4, 3.3], [4.2, 4.2, 4.1, 4.1, 4.1, 4.1, 4.1, 4.1, 4, 3.8, 3.4, 3.3, 3.3], [4.3, 4.2, 4.1, 4.1, 4.1, 4, 3.9, 3.8, 3.8, 3.6, 3.4, 3.3, 3.3],
  [4.3, 4.2, 4.1, 4, 4, 3.9, 3.8, 3.8, 3.7, 3.6, 3.5, 3.5, 3.3], [4.4, 4.3, 4.1, 3.8, 3.8, 3.8, 3.8, 3.8, 3.7, 3.6, 3.9, 4, 3.4], [4.4, 4.3, 4.1, 3.7, 3.8, 3.8, 3.9, 4.1, 4.2, 4.2, 4.6, 4.4, 3.7],
  [4.5, 4.4, 4, 3.7, 3.8, 3.9, 3.9, 4, 4.2, 4.2, 4.6, 4.3, 4], [4.4, 4.4, 4, 3.7, 3.7, 3.8, 3.8, 3.7, 3.7, 3.7, 3.7, 3.7, 4.3], [4.4, 4.3, 3.8, 3.5, 3.5, 3.6, 3.7, 3.7, 3.7, 3, 2.8, 3.2, 3.9],
  [4.4, 4, 3, 2.4, 2.6, 3, 3.3, 3.5, 3.6, 3.2, 3.1, 3.3, 3.9], [3.8, 2.9, 2.1, 2.4, 2.6, 2.8, 3, 3.3, 3.5, 3.7, 3.9, 3.9, 4.4], [2.7, 2.4, 2.6, 2.9, 3, 3.1, 3.2, 3.3, 3.3, 3.6, 3.9, 4.1, 4.6],
  [3.2, 3.1, 3.2, 3.3, 3.3, 3.4, 3.5, 3.5, 3.6, 3.7, 3.8, 4.1, 4.4], [4.3, 4.1, 4.2, 4.3, 4.3, 4.2, 4.2, 4.3, 4.3, 4.3, 4.1, 3.9, 3.9], [4.5, 4.6, 4.7, 4.8, 4.8, 4.8, 4.8, 4.8, 4.8, 4.6, 4.5, 4.3, 4.1],
  [5.2, 6.1, 6.4, 6.4, 6.2, 5.9, 5.8, 5.5, 5.2, 4.9, 4.7, 4.7, 4.5], [7.4, 9.1, 9.6, 9.5, 9.3, 8.9, 8.6, 8.2, 7.4, 6.1, 5.2, 4.9, 4.7], [9.5, 12, 12.9, 12.8, 12.7, 12.4, 12.1, 11.8, 10.5, 8.2, 6.1, 5.1, 4.3],
  [11.2, 14.1, 15.2, 15.2, 15.3, 15.3, 15.2, 14.9, 12.3, 9.3, 6.7, 5.1, 3.6], [12.3, 15, 15.5, 15.6, 15.7, 15.8, 15.9, 15.6, 12.5, 9.3, 6.6, 4.7, 3.2], [13, 15.1, 15.2, 15.3, 15.5, 15.6, 15.7, 15.4, 12.2, 8.5, 5.7, 4.2, 3.1],
  [13.8, 15, 15, 15.1, 15.2, 15.4, 15.5, 15, 11.5, 7.8, 5.3, 4.2, 3], [14.4, 14.7, 14.7, 14.9, 15, 15.1, 15.2, 14.2, 10.4, 7.6, 5.6, 4.3, 3],
] }
const ground = (x: number, y: number): number => {
  const g = y <= -490 ? groundAt(S_GROUND, x, y) : y >= 180 ? groundAt(N_GROUND, x, y) : 0
  return Math.max(0, g - 0.1)
}

const S_END = -659, N_END = 659
const SP = -505, NP = -170, MID = (SP + NP) / 2, HALF = (NP - SP) / 2, NA = -30
/** The roadway (estimated), metres above the water. */
const road = piecewise([[S_END, 48.0], [SP, 47.5], [MID, 45.0], [NP, 40.5], [N_END, 15.5]])
const X = 11.0                     // truss planes
const EDGE = 13.0

const steel = new Part(), web = new Part(), shade = new Part(), concrete = new Part()
const S: Skin = (n) => (n[2] < -0.5 ? shade : steel)
const C: Skin = () => concrete

/** The cantilever's bottom chord, metres above the water. */
function cantileverBottom(y: number): number {
  if (y >= SP && y <= NP) return 6 + (road(MID) - 5 - 6) * (1 - ((y - MID) / HALF) ** 2)
  if (y < SP) return Math.max(ground(0, y) + 1.0, 6 + ((road(y) - 4 - 6) * (SP - y)) / (SP - (S_END + 20)))
  return 6 + ((road(NA) - 5.5 - 6) * (y - NP)) / (NA - NP)
}

// ---- The cantilever: anchor arms and main span ----------------------------------------------
{
  const top = (y: number) => road(y) - 0.4
  const bot = (y: number) => Math.min(top(y) - 2.5, cantileverBottom(y))
  const ys = stations(S_END + 3, NA, 11)
  for (const s of [-1, 1]) truss(steel, web, s * X, ys, top, bot, { chordW: 0.9, topD: 1.2, botD: 1.4, member: 0.7, post: 0.6, minWeb: 1.0, curve: stations(S_END + 3, NA, 14) })
  // Floor beams' underside between the planes, the deck's edge fascias.
  band(shade, -X, X, stations(S_END + 3, NA, 30), (y) => road(y) - 0.6, (y) => road(y) - 1.6, { bottom: true })
  for (const s of [-1, 1]) band(steel, s * (X + 0.45), s * EDGE, stations(S_END + 3, N_END - 3, 40), (y) => road(y) - 0.25, (y) => road(y) - 1.4, { out: true, bottom: true, top: true })
}

// ---- The main piers in the water ---------------------------------------------------------------
for (const yc of [SP, NP]) {
  const plan = chamferedRect(-15, 15, yc - 7, yc + 7, 2)
  footedLoft(concrete, ground, [{ plan, z: 'ground' }, { plan, z: 6.0 }], 4)
}

// ---- The approach: deck trusses on paired columns ------------------------------------------------
const APPROACH_PIERS = stations(NA, N_END - 3, 49)
{
  const D = 5.5, top = (y: number) => road(y) - 0.4, bot = (y: number) => road(y) - D
  const ys = stations(NA, N_END - 3, 12.2)
  for (const s of [-1, 1]) truss(steel, web, s * X, ys, top, bot, { chordW: 0.8, topD: 0.9, botD: 1.0, member: 0.6, post: 0.5, curve: [NA, N_END - 3] })
  band(shade, -X, X, stations(NA, N_END - 3, 1e4), (y) => road(y) - 0.6, (y) => road(y) - 1.6, { bottom: true })
  for (const yc of APPROACH_PIERS.slice(0, -1)) {
    const capTop = bot(yc), capBot = capTop - 1.6
    for (const s of [-1, 1]) {
      const x = s * 8.5, plan = chamferedRect(x - 1.6, x + 1.6, yc - 1.6, yc + 1.6, 0.3)
      footedLoft(concrete, ground, [{ plan, z: 'ground' }, { plan, z: capBot + 0.05 }], 2, false)
    }
    box(C, -12, 12, yc - 1.8, yc + 1.8, capBot, capTop, { r: 0.3 })
  }
}

// ---- Abutments -------------------------------------------------------------------------------------
for (const [y0, y1] of [[S_END, S_END + 3], [N_END - 3, N_END]]) {
  const plan = chamferedRect(-EDGE, EDGE, y0, y1, 0)
  footedLoft(concrete, ground, [{ plan, z: 'ground' }, { plan, z: road((y0 + y1) / 2) - 0.4 }], 3)
}

const parts = [
  { part: merged(steel, web), material: { ...finish('ironworkers-gold', 0xd6b36a), doubleSided: true } },
  { part: shade, material: finish('ironworkers-gold-shade', 0xa68a52) },
  { part: concrete, material: finish('concrete', 0xd6d3cb) },
]
const tris = parts.reduce((n, p) => n + p.part.triangles, 0)
if (tris > 6500) throw new Error(`${tris} triangles, over 6500`)
const glb = writeGlb('Ironworkers Memorial Second Narrows Crossing', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin on the axis at the outline middle, on the water',
  bearing: 358.83, elevation: 0, ends: [S_END, N_END], roadwayEnds: [road(S_END), road(N_END)], mainPiers: [SP, NP],
})
if (glb.length > 250 * 1024) throw new Error(`${glb.length} bytes, over 250 KB`)
await Bun.write(new URL('../models/van-ironworkers-bridge.glb', import.meta.url), glb)
console.log(`van-ironworkers-bridge.glb: ${tris} triangles, ${glb.length} bytes`)
