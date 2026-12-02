/**
 * Seattle–Tacoma International Airport (SEA): the South Satellite (1973),
 * the international gates, on the airfield south-west of the Main Terminal
 * — procedural, CC0-1.0, no textures.
 *
 *   bun generators/sea-seatac-south-satellite.ts
 *
 * Writes models/sea-seatac-south-satellite.glb (low) and .detail.glb (every
 * jet-bridge leg with its rotunda and cab, finer window bays, the drum in
 * finer steps).
 *
 * A freestanding building, joined to the Main Terminal by the underground
 * train and, since 2022, to the International Arrivals Facility by the
 * aerial walkway; the walkway and its tower at the north-east corner
 * (way/734002402) belong to sea-seatac-international-arrivals-facility and
 * are not drawn here.
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor = centroid of
 * way/23772637 (-122.302170, 47.438835). y = 0 is the lowest ground under
 * the outline, 114.9 m NAVD88 (lidar ground; the same datum as the Main
 * Terminal and the IAF). Every height below is lidar above that datum.
 *
 * Identity (aerial photos): a low white box with a dark window band under
 * its white fascia (gate numbers S1-S16), jet bridges radiating from every
 * side; a raised central block, its south half a grey roof deck, a round
 * drum on its north half; a taller block east of it.
 *
 * Evidence
 * - OSM: way/23772637 (Sea-Tac Airport South Satellite, S Concourse),
 *   way/688101298 (a room inside it mapped as building=yes), 29
 *   aeroway=jet_bridge ways.
 * - Lidar: USGS 3DEP WA_KingCo_1_2021, 1 m grid, read in this frame: the
 *   body 12-13 (drawn 12.4), the central block 16.5 (x -27..21,
 *   y -26..22), the east block 18.6 (x 21..45, y -8..16), the drum 19.5.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Sea-Tac_Airport_South_Satellite_Terminal_Aerial_(53275547945).jpg,
 *     formulanone, CC BY-SA 2.0 (from the south-west, above: plan, the drum,
 *     the grey central deck, white walls and window band, jet bridges);
 *   Sea-Tac_Airport_International_Terminal_(South_Satellite)_aerial_view,_
 *     2016.jpg, SounderBruce, CC BY-SA 4.0 (the same, before the walkway);
 *   SeaTac_-_South_Satellite_01.jpg and _02.jpg, Joe Mabel, CC BY 3.0 (the
 *     west and north faces from the apron).
 * Estimated: the grey deck's extent, the drum's radius (9 m, from the aerials), the window bands,
 *   the jet-bridge floor.
 * Doubts: the drum's height rests on a few lidar cells; the building has
 *   been renovated inside since 2017 without a change to its massing.
 */
import { Part } from './mesh'
import { walls, cap, clean, area, lathe, type XY } from './clt-terminal'
import { clipBox, orient, writeModel } from './la-lax-tom-bradley-terminal'
import { wallBridges } from './airport-jet-bridge'
import { SEA, glaze } from './sea-seatac-central-terminal'

export const ANCHOR = { lng: -122.30217, lat: 47.438835 }
export const BEARING = 0

/** aeroway=jet_bridge ways touching the outline (29). */
const JB: XY[][] = [[[-82.9, 4.0], [-98.8, 0.5], [-100.8, 0.1], [-111.1, 9.4]], [[-82.0, 0.4], [-98.0, -3.3], [-117.4, -7.7]], [[-72.5, -39.6], [-87.7, -43.4], [-89.8, -43.9], [-108.6, -41.8], [-133.2, -47.5]], [[-71.6, -43.4], [-86.8, -47.1], [-89.8, -47.8], [-97.4, -59.9]], [[-17.5, -32.5], [-13.6, -48.4], [-12.8, -51.9]], [[33.8, -20.7], [36.7, -33.2], [37.3, -35.6], [37.4, -40.4]], [[35.9, -20.2], [38.9, -32.8], [43.7, -35.4]], [[75.1, 12.7], [91.5, 16.8], [90.7, 19.9]], [[76.2, 8.8], [92.6, 12.7], [96.6, 13.7]], [[-50.9, 13.5], [-54.5, 29.1], [-55.5, 33.1]], [[75.7, -21.2], [75.0, -19.1], [80.9, -17.4], [80.2, -14.8], [45.8, -22.9], [44.6, -18.2]], [[41.5, 54.8], [42.3, 51.5], [45.9, 35.8]], [[11.1, 44.6], [14.5, 28.7]], [[38.3, 53.5], [38.9, 50.8], [42.5, 35.0]], [[38.3, 53.5], [34.0, 62.4], [28.0, 86.1]], [[11.1, 44.6], [3.2, 68.7]], [[11.1, 44.6], [9.4, 44.2], [7.7, 43.7], [7.0, 46.6], [-22.4, 58.6]], [[-98.4, -1.2], [-82.5, 2.4]], [[-54.5, 29.1], [-56.2, 28.7], [-57.9, 28.3], [-54.5, 12.7]], [[-56.2, 28.7], [-52.8, 13.2]], [[-87.3, -45.0], [-72.1, -41.5]], [[-13.6, -48.4], [-15.4, -48.9], [-17.2, -49.3], [-21.2, -33.3]], [[-15.4, -48.9], [-19.3, -32.9]], [[34.9, -20.4], [37.8, -33.0], [36.7, -33.2]], [[80.2, -14.8], [79.2, -10.1]], [[92.0, 15.0], [75.7, 10.8]], [[38.9, 50.8], [40.6, 51.2], [42.3, 51.5]], [[40.6, 51.2], [44.2, 35.4]], [[11.1, 27.9], [7.7, 43.7], [9.4, 44.2], [12.9, 28.4]]]
/** way/23772637, in this frame (counter-clockwise). */
const OUTLINE: XY[] = [[12.9, 28.4], [11.1, 27.9], [-50.9, 13.5], [-52.8, 13.2], [-54.5, 12.7], [-83.4, 6.0], [-82.9, 4.0], [-82.5, 2.4], [-82.0, 0.4], [-79.1, -11.6], [-76.5, -22.6], [-72.5, -39.6], [-72.1, -41.5], [-71.6, -43.4], [-71.3, -44.9], [-45.9, -39.0], [-44.3, -38.6], [-21.2, -33.3], [-19.3, -32.9], [-17.5, -32.5], [-2.6, -29.0], [21.3, -23.6], [33.8, -20.7], [34.9, -20.4], [35.9, -20.2], [44.6, -18.2], [79.2, -10.1], [80.4, -10.0], [80.4, -9.3], [78.2, -0.1], [77.3, 4.1], [76.2, 8.8], [75.7, 10.8], [75.1, 12.7], [68.6, 41.3], [45.9, 35.8], [44.2, 35.4], [42.5, 35.0], [41.1, 34.7], [37.5, 50.3], [13.7, 44.8], [17.3, 29.4], [14.5, 28.7]]

type Parts = { wall: Part; roof: Part; win: Part; bridge: Part; trim: Part }

function mass(wall: Part, trim: Part, top: Part, r0: XY[], z0: number, z1: number) {
  const r = clean(area(r0) < 0 ? r0.slice().reverse() : r0, 0.3)
  if (r.length < 3 || Math.abs(area(r)) < 20) return r
  walls(wall, r, z0, z1 - 0.9)
  walls(trim, r, z1 - 0.9, z1)
  cap(top, r, z1)
  return r
}

export function build(detail: boolean) {
  const P: Parts = { wall: new Part(), roof: new Part(), win: new Part(), bridge: new Part(), trim: new Part() }
  const o = clean(OUTLINE, 0.3)
  mass(P.wall, P.trim, P.roof, o, 0, 12.4)
  glaze(P.win, o, 4.6, 9.8, detail ? 7 : 20, 8)
  // the raised central block, the east block
  const c = mass(P.wall, P.trim, P.roof, clipBox(o, -27, -24, 21, 22), 12.4, 16.5)
  // the grey deck over the central block's south half, in front of the drum (aerials)
  const deck = clean(clipBox(o, -27, -24, 21, -4), 0.3)
  if (deck.length > 2) cap(P.bridge, // the deck shares the jet bridges' grey
     area(deck) < 0 ? deck.slice().reverse() : deck, 16.56)
  glaze(P.win, c, 13.2, 15.2, detail ? 6 : 16, 8)
  const e = mass(P.wall, P.trim, P.roof, clipBox(o, 21, -8, 45, 16), 12.4, 18.6)
  glaze(P.win, e, 13.4, 17.2, detail ? 6 : 14, 8)
  // the drum on the central block's north side
  lathe(P.wall, -9, 6, [[0.01, 16.5], [9.0, 16.5], [9.0, 18.7], [0.01, 18.7]], detail ? 24 : 14)
  lathe(P.trim, -9, 6, [[9.05, 18.7], [9.05, 19.5], [0.01, 19.5]], detail ? 24 : 14)
  // --- jet bridges, floor at the gate level
  wallBridges(P.bridge, orient(JB, [OUTLINE]), [OUTLINE], 5.4, detail)
  return [
    { part: P.wall, material: SEA.wall },
    { part: P.roof, material: SEA.roof },
    { part: P.win, material: SEA.window },
    { part: P.bridge, material: SEA.bridge },
    { part: P.trim, material: SEA.trim },
  ]
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 19.5 }
  await writeModel('sea-seatac-south-satellite.glb', 'Sea-Tac Airport South Satellite', build(false), { ...o, maxTris: 5000, maxBytes: 250_000 })
  await writeModel('sea-seatac-south-satellite.detail.glb', 'Sea-Tac Airport South Satellite', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
