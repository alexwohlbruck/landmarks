/**
 * Munich Airport: the air traffic control tower (1991, 78 m), between
 * Terminal 1 and the MAC — procedural, CC0-1.0, no textures.
 *
 *   bun generators/munich-airport-control-tower.ts
 *
 * Map frame: x east, y north, metres (bearing 0; the tower is round).
 * Anchor = centroid of the OSM outline way/4447181 (11.785945, 48.3529887).
 * y = 0 is the ground.
 *
 * Identity (photos): a white round concrete shaft that flares like a
 * trumpet under the head; a glazed lower floor, then the big cab: a ring of
 * dark glass leaning outward under a white rim; a smaller, likewise leaning
 * upper cab under a white cap with radar and antennas; two dark slot
 * windows up the top of the shaft; an access ladder frame on one side.
 *
 * Evidence
 * - OSM: way/4447181 (building, man_made=tower, aircraft_control,
 *   height 78, start_date 1991; a 20 m circle, drawn as the white base
 *   drum round the shaft's foot).
 * - Published: 78 m (Munich Airport; Wikipedia "Flughafen München").
 * - No lidar or surface model (Bavaria's are not on the evidence list).
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Control_tower_of_Munich_Airport.JPG, High Contrast, CC BY 3.0 de (the
 *     whole tower square on, from the west: the profile below is scaled
 *     from it, 0.0605 m/px with 78 m at the antenna tips);
 *   Flughafen_M%C3%BCnchen_-_Tower_001.JPG to _003.JPG, DALIBRI, CC BY-SA
 *     3.0 (the head in low sun);
 *   M%C3%BCnchen,_Flughafen,_Turm_v_SW,_6.jpeg, Renardo la vulpo, CC BY-SA
 *     4.0 (from the south-west, with the MAC roof);
 *   Tower_Flughafen_M%C3%BCnchen.jpg, Lasse Fuss, CC BY-SA 3.0.
 * - Profile (photo-scaled): shaft 10.1 m across to 34 m, flaring to 14.8 m
 *   at 41 m; balcony ring 42 m; lower glazed floor 42.4-47.8 m (20.4 to
 *   21.6 m across); the big cab 49.3-60.5 m, 24.8 m across at the foot and
 *   30.2 m at the rim; its roof to 62.6 m; the upper cab 63-70.8 m, 16 to
 *   18.8 m across; cap to 72.3 m; antennas to 78 m. Base drum 5 m (OSM
 *   outline, photo).
 * - Colours: white concrete and rims, dark grey-blue glass, grey steel.
 * Terrain: the map's ground rises up to 5 m across the forecourt round the
 *   foot, so the base drum is 5 m (the low base building in the photos is
 *   about that), which keeps its top above the drawn ground.
 * Doubts: the ground line is hidden in the scaling photo (estimated from
 *   the base building); the plan is drawn round, the cabs are faceted in
 *   reality (16 facets drawn).
 */
import { Part, writeGlb } from './mesh'
import { finish } from './palette'
import { lathe, walls, type XY } from './clt-terminal'

export const ANCHOR = { lng: 11.785945, lat: 48.3529887 }
export const BEARING = 0

export function build() {
  const white = new Part(), glass = new Part(), rim = new Part(), steel = new Part()
  const S = 16
  // the base drum on the OSM circle, and the shaft with its trumpet flare
  lathe(white, 0, 0, [[0.01, 5], [9.9, 5], [9.9, 0]].reverse() as XY[], S)
  const flare: XY[] = [[5.05, 0], [5.05, 34]]
  for (let i = 1; i <= 5; i++) { const t = i / 5; flare.push([5.05 + 2.35 * t * t, 34 + 7.1 * t]) }
  lathe(white, 0, 0, flare, S)
  // the balcony ring and the lower glazed floor
  lathe(rim, 0, 0, [[7.4, 41.1], [8.2, 41.4], [8.2, 42.4], [0.01, 42.4]], S)
  lathe(glass, 0, 0, [[10.2, 42.4], [10.8, 47.8]], S)
  lathe(rim, 0, 0, [[0.01, 42.4], [10.2, 42.4]].reverse() as XY[], S)
  lathe(rim, 0, 0, [[10.8, 47.8], [11.2, 47.8], [12.4, 49.3], [0.01, 49.3]], S) // the soffit out to the big cab's foot
  // the big cab, leaning out, its white rim and sloping roof
  lathe(glass, 0, 0, [[12.4, 49.3], [15.1, 60.5]], S)
  lathe(rim, 0, 0, [[15.1, 60.5], [15.4, 60.5], [15.4, 61.4], [13.2, 62.6], [0.01, 62.6]], S)
  // the upper cab and its cap
  lathe(glass, 0, 0, [[8.0, 63], [9.4, 70.8]], S)
  lathe(rim, 0, 0, [[7.8, 62.6], [7.8, 63], [8.0, 63]], S)
  lathe(rim, 0, 0, [[9.4, 70.8], [9.6, 70.8], [9.6, 71.4], [7.6, 72.3], [0.01, 72.3]], S)
  // radar mast and antennas
  lathe(steel, 0, 0, [[1.4, 72.3], [1.4, 74.2], [0.01, 74.2]], 8)
  steel.quad([-2.6, -0.25, 74.2], [2.6, -0.25, 74.2], [2.6, -0.25, 74.8], [-2.6, -0.25, 74.8])
  steel.quad([2.6, 0.25, 74.2], [-2.6, 0.25, 74.2], [-2.6, 0.25, 74.8], [2.6, 0.25, 74.8])
  for (const [x, y] of [[-5.5, 2], [5.6, -1.5], [1, 6]] as XY[]) walls(steel, [[x - 0.12, y - 0.12], [x + 0.12, y - 0.12], [x + 0.12, y + 0.12], [x - 0.12, y + 0.12]], 72.2, 78)
  // four dark slot windows up the top of the shaft, on the diagonals
  for (const a of [45, 135, 225, 315]) {
    const t = (a * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t), r = 5.12, h = 0.45
    const A: [number, number, number] = [r * c + h * s, r * s - h * c, 22], B: [number, number, number] = [r * c - h * s, r * s + h * c, 22]
    glass.quad(A, B, [B[0], B[1], 37], [A[0], A[1], 37])
  }
  // the access ladder frame down the north-west side of the head
  const lad = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => {
    const w = 0.35
    steel.sweep([[[x0, y0, z0], [x0 + w, y0, z0], [x0 + w, y0 + w, z0], [x0, y0 + w, z0]], [[x1, y1, z1], [x1 + w, y1, z1], [x1 + w, y1 + w, z1], [x1, y1 + w, z1]]])
  }
  // along the big cab's lean, 0.4 m off the glass, from its rim down to the soffit
  const d: XY = [-12.5 / 15.7, 9.5 / 15.7]
  lad(15.5 * d[0] - 0.17, 15.5 * d[1] - 0.17, 60.5, 11.4 * d[0] - 0.17, 11.4 * d[1] - 0.17, 48.4)
  return [
    { part: white, material: finish('muc-tower-white', 0xeeeeea) },
    { part: glass, material: { name: 'window', color: 0x4f5f6e, roughness: 0.35 } },
    { part: rim, material: finish('muc-tower-rim-white', 0xf5f5f3) },
    { part: steel, material: finish('muc-tower-steel', 0x9ea5aa, 0.6) },
  ]
}

if (import.meta.main) {
  const parts = build().filter((p) => p.part.triangles > 0)
  const tris = parts.reduce((t, p) => t + p.part.triangles, 0)
  const glb = writeGlb('Munich Airport control tower', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: BEARING, elevation: 0, height: 78 })
  console.log(`munich-airport-control-tower.glb: ${tris} triangles, ${glb.length} bytes`)
  await Bun.write(new URL('../models/munich-airport-control-tower.glb', import.meta.url).pathname, glb)
}
