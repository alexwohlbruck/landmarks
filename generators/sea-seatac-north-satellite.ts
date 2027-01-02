/**
 * Seattle–Tacoma International Airport (SEA): the North Satellite (1973),
 * rebuilt and extended at both ends in the North Satellite Modernization
 * (finished 2021): a long white concourse under a raised central hall whose
 * roof arches across the building — procedural, CC0-1.0, no textures.
 *
 *   bun generators/sea-seatac-north-satellite.ts
 *
 * Writes models/sea-seatac-north-satellite.glb (low) and .detail.glb (every
 * jet-bridge leg with its rotunda and cab, the vault in finer steps, finer
 * window bays).
 *
 * A freestanding building on the airfield north of the Main Terminal,
 * joined to it only by the underground train.
 *
 * Map frame: x along the building (bearing 132), y across it, z up, metres,
 * turned to bearing 42. Anchor = centroid of way/23772636 (-122.302570,
 * 47.448612). y = 0 is the lowest ground under the outline, 121.6 m NAVD88
 * (lidar ground); the apron is flat within 0.5 m. Every height below is
 * lidar above that datum.
 *
 * Identity (photos, orthophoto, lidar): a long white two-level concourse,
 * its fascia carrying the gate numbers over a band of glass, jet bridges on
 * both long sides; a taller glazed central hall (23 m) whose roof rises in a
 * shallow arch across the building to 30 m; a raised block at the north-west
 * end, its upper floors a dark glass box; a roof monitor along the south-east wing.
 *
 * Evidence
 * - OSM: way/23772636 (Sea-Tac Airport North Satellite, its expanded
 *   outline), 21 aeroway=jet_bridge ways.
 * - Lidar: USGS 3DEP WA_KingCo_1_2021, 1 m grid (the expansion's shell is
 *   complete in it), read in this frame: wings 11.3; south-east wing's
 *   monitor 17.5 (y -3..9); north-west end 18.6; the hall's north-west
 *   block 23.2; central hall 22.8 with the arch rising to 30.3 over
 *   x -36..36, y -9..9.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Alaska_Airlines_planes_at_Sea-Tac_North_Satellite_Terminal.jpg and
 *     Alaska_Airlines_planes_at_Sea-Tac.jpg, SounderBruce, CC BY-SA 4.0 (the
 *     west face: white fascia with gate numbers, glass band, jet bridges);
 *   SeaTac_-_North_Satellite_01.jpg, Joe Mabel, CC BY 3.0, SeaTac_N_Gates_
 *     (10375218295).jpg and SeaTac_North_Satellite_(7105124093).jpg, Atomic
 *     Taco, CC BY-SA 2.0 (before the modernization: the original massing);
 *   Seattle–Tacoma_International_Airport,_Washington,_October_7,_2023.jpg,
 *     USGS, public domain (orthophoto: plan, white roofs, the arch's shadow).
 * Estimated: the arch's section (a circular segment fitted to the lidar),
 *   the hall's glazing (4-21 m), the wing window bands, the jet-bridge floor.
 * Doubts: no open close-up of the modernized building was found; the photos
 *   are from across the apron. The arch is drawn from the lidar and the
 *   orthophoto's shadow.
 */
import { Part, type V3 } from './mesh'
import { walls, cap, clean, area, type XY } from './clt-terminal'
import { clipBox, orient, writeModel } from './la-lax-tom-bradley-terminal'
import { wallBridges } from './airport-jet-bridge'
import { band } from './dc-iad-main-terminal'
import { SEA, glaze } from './sea-seatac-central-terminal'

export const ANCHOR = { lng: -122.30257, lat: 47.448612 }
export const BEARING = 42

/** aeroway=jet_bridge ways touching the outline (21). */
const JB: XY[][] = [[[47.7, -29.2], [73.4, -50.6]], [[96.4, -27.8], [96.4, -28.7], [110.6, -51.4]], [[110.5, -22.5], [113.0, -22.4], [113.0, -15.5], [116.2, -15.6], [116.1, -23.3]], [[110.3, -6.3], [111.6, -6.3], [138.5, 3.2]], [[-44.5, -60.9], [-52.8, -32.1]], [[-93.7, -62.4], [-92.3, -32.9]], [[-122.0, -55.0], [-108.9, -29.3]], [[-131.9, -32.7], [-114.0, -13.1]], [[-137.9, 31.0], [-110.3, 23.6]], [[-41.8, 57.6], [-40.9, 30.1]], [[41.4, 66.5], [46.0, 34.5], [46.1, 32.7]], [[-28.3, -37.1], [-28.2, -43.7]], [[24.2, -36.3], [24.4, -45.6]], [[109.6, 30.2], [113.7, 30.4], [113.9, 33.0]], [[94.8, 38.5], [94.9, 34.3]], [[32.7, 40.9], [33.0, 32.2]], [[-56.7, 40.5], [-54.4, 40.4], [-54.4, 29.6]], [[-95.0, 36.2], [-94.9, 28.2]], [[-117.7, 7.3], [-110.5, 7.6]], [[-114.0, -13.1], [-109.4, -13.1]], [[109.9, 14.1], [119.8, 14.5]]]
/** way/23772636, in this frame (counter-clockwise). */
const OUTLINE: XY[] = [[110.5, -22.5], [110.3, -6.3], [109.9, 14.1], [109.6, 30.2], [109.5, 34.8], [94.9, 34.3], [89.0, 34.1], [74.3, 33.6], [64.3, 33.3], [49.6, 32.8], [46.1, 32.7], [33.0, 32.2], [28.1, 32.1], [28.0, 37.2], [20.9, 37.0], [-27.1, 35.5], [-38.0, 35.2], [-38.1, 30.2], [-40.9, 30.1], [-55.9, 29.6], [-66.9, 29.2], [-74.4, 28.9], [-81.5, 28.7], [-87.8, 28.5], [-94.9, 28.2], [-110.3, 27.7], [-110.3, 23.6], [-109.6, 4.5], [-112.2, 4.4], [-111.9, -11.3], [-109.4, -11.2], [-109.4, -13.1], [-108.9, -29.3], [-108.8, -33.6], [-92.3, -32.9], [-86.4, -32.8], [-54.2, -32.1], [-52.8, -32.1], [-44.2, -31.8], [-44.4, -37.4], [-35.0, -37.2], [-33.3, -37.2], [-28.3, -37.1], [-26.3, -37.1], [-25.2, -37.1], [-9.6, -36.8], [20.5, -36.3], [38.5, -36.0], [38.2, -29.5], [47.7, -29.2], [51.0, -29.1], [54.7, -29.0], [68.8, -28.6], [77.9, -28.3], [90.3, -27.9], [96.4, -27.8], [110.6, -27.4]]

type Parts = { wall: Part; roof: Part; win: Part; glass: Part; bridge: Part; trim: Part }

function mass(P: Parts, r0: XY[], z0: number, z1: number, coping = true) {
  const r = clean(area(r0) < 0 ? r0.slice().reverse() : r0, 0.3)
  if (r.length < 3 || Math.abs(area(r)) < 20) return r
  walls(P.wall, r, z0, coping ? z1 - 0.8 : z1)
  if (coping) walls(P.trim, r, z1 - 0.8, z1)
  cap(P.roof, r, z1)
  return r
}

export function build(detail: boolean) {
  const P: Parts = { wall: new Part(), roof: new Part(), win: new Part(), glass: new Part(), bridge: new Part(), trim: new Part() }
  const o = clean(OUTLINE, 0.3)
  // the wings: white, the gate-level glass band under the fascia
  mass(P, o, 0, 11.3)
  glaze(P.win, o, 4.4, 9.6, detail ? 7 : 24, 10)
  // the north-west end and the hall's north-west block
  const nw = mass(P, clipBox(o, -115, -40, -77, 40), 11.3, 18.6)
  glaze(P.win, nw, 12.2, 17.2, detail ? 6 : 20, 8)
  const nwb = mass(P, clipBox(o, -77, -40, -38, 6), 11.3, 23.2)
  // its upper floors are a dark glass box (SounderBruce's photo)
  for (let i = 0; i < nwb.length; i++) { const a = nwb[i], b = nwb[(i + 1) % nwb.length]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 8) band(P.glass, a, b, 12.0, 21.8, { bay: detail ? 9 : 80, gap: detail ? 0.5 : 0 }) }
  // the monitor along the south-east wing
  const mon = mass(P, [[37, -3], [98, -3], [98, 9], [37, 9]], 11.3, 17.5)
  glaze(P.win, mon, 12.4, 16.4, detail ? 6 : 30, 8)
  // --- the central hall: glazed nearly full height, the arch across it
  const hall = clean(clipBox(o, -38, -40, 38, 40), 0.3)
  walls(P.wall, hall, 11.3, 22.0)
  walls(P.trim, hall, 22.0, 22.8)
  cap(P.roof, hall, 22.8)
  for (let i = 0; i < hall.length; i++) {
    const a = hall[i], b = hall[(i + 1) % hall.length]
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 12) band(P.glass, a, b, 4.0, 21.2, { bay: detail ? 9 : 80, gap: detail ? 0.5 : 0, out: 0.12 }) // over the wings' bands
  }
  // the arch: a circular segment across x, 72 m span, rising 7.5 m, 18 m deep
  const n = detail ? 16 : 8, X = 36, H = 7.5, R = (X * X + H * H) / (2 * H), Y0 = -9, Y1 = 9, z0 = 22.8
  const arc: XY[] = Array.from({ length: n + 1 }, (_, i) => { const x = -X + (2 * X * i) / n; return [x, z0 + Math.sqrt(R * R - x * x) - (R - H)] })
  for (let i = 0; i < n; i++) {
    const [xa, za] = arc[i], [xb, zb] = arc[i + 1]
    P.trim.quad([xa, Y0, za], [xb, Y0, zb], [xb, Y1, zb], [xa, Y1, za])
    // the glazed ends of the arch
    P.glass.quad([xa, Y0, z0], [xb, Y0, z0], [xb, Y0, zb], [xa, Y0, za])
    P.glass.quad([xb, Y1, z0], [xa, Y1, z0], [xa, Y1, za], [xb, Y1, zb])
  }
  // --- jet bridges, floor at the gate level
  wallBridges(P.bridge, orient(JB, [OUTLINE]), [OUTLINE], 5.4, detail)
  return [
    { part: P.wall, material: SEA.wall },
    { part: P.roof, material: SEA.roof },
    { part: P.win, material: SEA.window },
    { part: P.glass, material: SEA.glass },
    { part: P.bridge, material: SEA.bridge },
    { part: P.trim, material: SEA.trim },
  ]
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 30.3 }
  await writeModel('sea-seatac-north-satellite.glb', 'Sea-Tac Airport North Satellite', build(false), { ...o, maxTris: 5000, maxBytes: 250_000 })
  await writeModel('sea-seatac-north-satellite.detail.glb', 'Sea-Tac Airport North Satellite', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
