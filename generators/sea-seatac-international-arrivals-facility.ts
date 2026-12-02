/**
 * Seattle–Tacoma International Airport (SEA): the International Arrivals
 * Facility (opened 2022), east of Concourse A, and its aerial walkway, which
 * carries arriving passengers from the South Satellite 26 m over the taxiway
 * to the IAF between two white stair-and-lift towers — procedural, CC0-1.0,
 * no textures.
 *
 *   bun generators/sea-seatac-international-arrivals-facility.ts
 *
 * Writes models/sea-seatac-international-arrivals-facility.glb (low) and
 * .detail.glb (the walkway's glazing mullions, finer window bays).
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor = centroid of
 * the IAF outline way/734002404 (-122.297840, 47.440336). y = 0 is the lowest
 * ground under the parts, 114.9 m NAVD88 (lidar ground on the apron by the
 * South Satellite; the same datum as sea-seatac-central-terminal).
 *
 * Identity (photos): a long white bridge-box with a teal-green glass band
 * along both sides and a flat white roof, 240 m long and 26 m over the
 * taxiway, on an inclined leg at its west end and a V of legs at its east
 * end; tall plain white towers at both ends, the west one with a glazed box
 * cantilevered from its top; behind Concourse A, the IAF hall itself, a
 * long white block stepping up toward its rounded south end.
 *
 * Evidence
 * - OSM: way/734002404 (International Arrivals Facility, opening_date
 *   2022-04-19), way/869951038 (the walkway, layer 2, min_height 25.908,
 *   height 33.5), way/734002402 and way/734002403 (the towers, height 33.5).
 * - Lidar: USGS 3DEP WA_KingCo_1_2021, 1 m grids (flown before the IAF
 *   opened; the shell and the walkway, lifted into place in 2020, are in
 *   it): IAF strip along Concourse A 13; the hall 16-19, rising south of
 *   y = -33 to 20-22 and 24-26 at the south end; walkway roof 33-36, towers 34-38.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   IAF_Pedestrian_Walkway.jpg, Sea Cow, CC BY-SA 4.0 (the walkway from the
 *     apron: the white box, glass band, the inclined leg, the V legs, the
 *     towers and the west tower's glazed box);
 *   Sea-Tac_Airport_South_Satellite_Terminal_Aerial_(53275547945).jpg,
 *     formulanone, CC BY-SA 2.0 (the walkway from the south-west, above,
 *     rising from the South Satellite to the A end);
 *   Sea-Tac_Airport_Terminals_A_and_B_Aerial_(53275357898).jpg, formulanone,
 *     CC BY-SA 2.0 (the east tower and the walkway beyond Concourse A).
 *   Seattle–Tacoma_International_Airport,_Washington,_October_7,_2023.jpg,
 *     USGS, public domain (orthophoto: plan and white roofs).
 * - Published: 780 ft (238 m) long, 85 ft (26 m) over the taxiway, opened
 *   2022 (Port of Seattle; Wikipedia, "Seattle–Tacoma International
 *   Airport").
 * Estimated: the legs' positions and sections (from the walkway photo,
 *   scaled on the bridge's length), the glass band (29.0-31.6 m, just under the roof), the west
 *   tower's glazed box, the hall's window bands.
 * Doubts: no open photo shows the IAF hall's landside face (toward the
 *   garage drive); it is drawn plain. Which tower is in front in the
 *   walkway photo is read from the aerials (the west tower stands at the
 *   South Satellite).
 */
import { Part, type V3 } from './mesh'
import { walls, cap, clean, area, type XY } from './clt-terminal'
import { writeModel } from './la-lax-tom-bradley-terminal'
import { band } from './dc-iad-main-terminal'
import { SEA, clipConvex, glaze } from './sea-seatac-central-terminal'

export const ANCHOR = { lng: -122.29784, lat: 47.440336 }
export const BEARING = 0

/** way/734002404, the IAF outline, in this frame (counter-clockwise). */
const IAF: XY[] = [[41.5, -134.4], [41.3, -144.9], [64.7, -144.8], [64.7, -134.9], [57.5, -134.8], [57.5, -127.5], [73.6, -127.6], [74.8, -36.8], [73.8, -27.3], [71.7, -17.8], [68.5, -9.5], [63.9, -0.4], [57.6, 8.6], [52.4, 13.7], [47.7, 17.6], [43.2, 21.3], [17.5, 40.5], [-118.1, 141.3], [-130.0, 129.4], [-129.1, 128.5], [-134.6, 123.3], [-139.4, 128.1], [-141.0, 126.1], [-141.4, 125.4], [-137.1, 120.6], [-139.6, 118.1], [-125.7, 104.2], [-114.9, 93.7], [-109.7, 98.5], [-20.5, 8.0], [-16.0, 12.5], [12.7, -16.7], [22.0, -26.1], [12.1, -36.3], [20.1, -54.0], [22.5, -54.1], [21.7, -134.1]]
/** way/869951038, the aerial walkway (min_height 25.9, height 33.5). */
const WALK: XY[] = [[-247.8, -166.0], [-245.7, -175.2], [-241.0, -174.1], [-242.1, -168.7], [-216.6, -164.0], [-190.1, -160.4], [-125.2, -148.9], [-71.0, -138.2], [-12.4, -125.3], [-12.4, -121.3], [-12.2, -117.1], [-13.6, -117.5], [-34.1, -121.4], [-74.2, -128.1], [-163.0, -143.5], [-202.2, -151.5], [-248.7, -161.9]]
/** way/734002403 (east tower, by Concourse A) and way/734002402 (west tower, by the South Satellite). */
const TOWER_E: XY[] = [[-34.1, -121.4], [-13.6, -117.5], [-15.1, -109.7], [-35.6, -113.6]]
const TOWER_W: XY[] = [[-240.6, -176.5], [-215.1, -171.8], [-216.6, -164.0], [-242.1, -168.7], [-241.0, -174.1]]

type Parts = { wall: Part; roof: Part; win: Part; glass: Part; trim: Part }

function mass(P: Parts, r0: XY[], z0: number, z1: number, coping = true) {
  const r = clean(area(r0) < 0 ? r0.slice().reverse() : r0, 0.3)
  if (r.length < 3 || Math.abs(area(r)) < 20) return r
  walls(P.wall, r, z0, coping ? z1 - 0.8 : z1)
  if (coping) walls(P.trim, r, z1 - 0.8, z1)
  cap(P.roof, r, z1)
  return r
}

/** A straight leg of section w (across the bridge) by t (along it), from foot A to head B. */
function leg(p: Part, A: V3, B: V3, across: XY, w: number, t: number) {
  const ux = B[0] - A[0], uy = B[1] - A[1], L = Math.hypot(ux, uy) || 1
  const al: XY = [(ux / L) * t / 2, (uy / L) * t / 2], ac: XY = [(across[0] * w) / 2, (across[1] * w) / 2]
  const sq = (c: V3): V3[] => [[c[0] - al[0] - ac[0], c[1] - al[1] - ac[1], c[2]], [c[0] + al[0] - ac[0], c[1] + al[1] - ac[1], c[2]], [c[0] + al[0] + ac[0], c[1] + al[1] + ac[1], c[2]], [c[0] - al[0] + ac[0], c[1] - al[1] + ac[1], c[2]]]
  p.loft([sq(A), sq(B)])
}

export function build(detail: boolean) {
  const P: Parts = { wall: new Part(), roof: new Part(), win: new Part(), glass: new Part(), trim: new Part() }
  // --- the IAF hall: the outline to the strip's height, then the hall's steps
  const iaf = clean(IAF, 0.3)
  walls(P.wall, iaf, 0, 13.2)
  cap(P.roof, iaf, 13.2)
  glaze(P.win, iaf, 4.4, 9.0, detail ? 7 : 22, 10)
  // the strip along Concourse A (lidar 13) stays low: the hall starts 12 m in from that edge
  const sw: XY = [-139.4, 118.0], se: XY = [-20.4, 8.0], u: XY = [(se[0] - sw[0]) / 162.0, (se[1] - sw[1]) / 162.0], nrm: XY = [-u[1], u[0]]
  const off = (p: XY, d: number): XY => [p[0] + nrm[0] * d, p[1] + nrm[1] * d]
  const inHall: XY[] = [off([sw[0] - u[0] * 60, sw[1] - u[1] * 60], 12), off([se[0] + u[0] * 200, se[1] + u[1] * 200], 12), off([se[0] + u[0] * 200, se[1] + u[1] * 200], 200), off([sw[0] - u[0] * 60, sw[1] - u[1] * 60], 200)]
  const hall = clipConvex(iaf, inHall)
  const h = mass(P, hall, 13.2, 18.0)
  glaze(P.win, h, 14.0, 16.8, detail ? 6 : 20, 10)
  const mid = mass(P, clipConvex(hall, [[17.6, -73], [100, -73], [100, -33], [17.6, -33]]), 18.0, 21.4)
  glaze(P.win, mid, 18.8, 20.4, detail ? 6 : 20, 8)
  // the tall south end runs down to the base roof (it reaches past the hall's step)
  const south = mass(P, clipConvex(iaf, [[17.6, -150], [100, -150], [100, -73], [17.6, -73]]), 13.2, 25.2)
  glaze(P.win, south, 18.8, 23.6, detail ? 6 : 16, 8)
  // --- the walkway: a white box 25.9-33.5 m with a glass band on both sides
  const walk = clean(WALK, 0.3)
  walls(P.wall, walk, 25.9, 32.7)
  walls(P.trim, walk, 32.7, 33.5)
  cap(P.roof, walk, 33.5)
  cap(P.wall, walk, 25.9, false)
  for (let i = 0; i < walk.length; i++) {
    const a = walk[i], b = walk[(i + 1) % walk.length]
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 20) band(P.win, a, b, 29.0, 31.6, { bay: detail ? 8 : 300, gap: detail ? 0.4 : 0 })
  }
  // the legs: an inclined leg at the west end, a V at the east end (photo, scaled on the span)
  const W0: XY = [-229, -168.5], E0: XY = [-24, -121.5], L = Math.hypot(E0[0] - W0[0], E0[1] - W0[1])
  const ax: XY = [(E0[0] - W0[0]) / L, (E0[1] - W0[1]) / L], ac: XY = [-ax[1], ax[0]]
  const at = (s: number, z: number): V3 => [W0[0] + ax[0] * s, W0[1] + ax[1] * s, z]
  leg(P.wall, at(16, 3.7), at(62, 25.9), ac, 6.5, 7.0)
  leg(P.wall, at(184, 4.3), at(156, 25.9), ac, 6.0, 4.5)
  leg(P.wall, at(184, 4.3), at(192, 25.9), ac, 6.0, 4.5)
  // --- the towers: white boxes to the lidar's 36 m, the west one with its glazed box
  mass(P, TOWER_E, 0, 36.2)
  mass(P, TOWER_W, 0, 37.4)
  const tw = clean(TOWER_W, 0.3)
  // the glazed box cantilevered from the west tower's south-west face, near the top
  const a = tw[0], b = tw[1], tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.hypot(tx, ty), n: XY = [ty / tl, -tx / tl]
  const c0: XY = [a[0] + (tx / tl) * 4, a[1] + (ty / tl) * 4], c1: XY = [a[0] + (tx / tl) * 12, a[1] + (ty / tl) * 12]
  const box: XY[] = [c0, [c0[0] + n[0] * 5, c0[1] + n[1] * 5], [c1[0] + n[0] * 5, c1[1] + n[1] * 5], c1]
  const bx = area(box) > 0 ? box : box.slice().reverse()
  walls(P.glass, bx, 28.6, 32.2)
  walls(P.wall, bx, 32.2, 33.4)
  cap(P.roof, bx, 33.4)
  cap(P.wall, bx, 28.6, false)
  return [
    { part: P.wall, material: SEA.wall },
    { part: P.roof, material: SEA.roof },
    { part: P.win, material: SEA.window },
    { part: P.glass, material: SEA.glass },
    { part: P.trim, material: SEA.trim },
  ]
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 37.4 }
  await writeModel('sea-seatac-international-arrivals-facility.glb', 'Sea-Tac International Arrivals Facility', build(false), { ...o, maxTris: 5000, maxBytes: 250_000 })
  await writeModel('sea-seatac-international-arrivals-facility.detail.glb', 'Sea-Tac International Arrivals Facility', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
