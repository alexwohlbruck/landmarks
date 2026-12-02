/**
 * Seattle–Tacoma International Airport (SEA): the 2004 Air Traffic Control
 * Tower north of the terminal, with its two-storey base building —
 * procedural, CC0-1.0, no textures.
 *
 *   bun generators/sea-seatac-control-tower.ts
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor = centroid of
 * the OSM tower part way/1199936807 (-122.3013674, 47.4557205). y = 0 is the
 * ground at the base, 131.5 m NAVD88 (lidar ground; flat within 0.4 m).
 *
 * Identity (photos): a silver-panelled shaft with a lens-shaped plan that
 * narrows a little a third of the way up and then swells, like a vase, into
 * the wide cab level: a silver drum with a strip of windows, a dark skirt
 * stepping in, the cab's dark glass under a white roof ring, antennas. A vertical
 * slot of small windows runs down the shaft's south face. Floodlit at night.
 *
 * Evidence
 * - OSM: way/53199557 (the outline of tower and base, height 71),
 *   way/1199936807 (the tower, height 71: its lens-shaped plan, 18 x 20 m,
 *   is the cab level's), way/1199936806 (the base building, two levels).
 * - Lidar: USGS 3DEP WA_KingCo_1_2021, 0.5 m grid: cab roof eave 68.9-69.8
 *   at the plan's edge, the upper level and its equipment 75.7-79.8; base
 *   building roof 8.8-10.0.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Sea-Tac_Airport_control_tower_with_Link_train_passing.jpg, Steve Morgan,
 *   CC BY-SA 4.0 (from the south-east: the shaft's swell, the slot);
 *   KSEA_Tower_Exterior.jpg, Jelson25, CC BY 3.0 (close, from the base: the
 *   panels, the cab glass);
 *   Control_Tower_8260.JPG, Walter Siegmund, CC BY-SA 3.0, and
 *   SEA_Control_Tower_07742.JPG, Walter Siegmund, CC BY 2.5 (from the
 *   airfield, west);
 *   SeaTac_Tower_(4808191140).jpg, Atomic Taco, CC BY-SA 2.0 (floodlit at
 *   night).
 * - Published: opened 2004, 233 ft (71 m) to the cab roof (FAA; Wikipedia,
 *   "Seattle–Tacoma International Airport"); the lidar agrees (69-70).
 * Estimated: the shaft's section at each height as a fraction of the cab
 *   plan (0.64 at the foot, 0.60 at 22 m, 0.66 at 48 m, full at 62.5 m, from
 *   the side photos t4 and Morgan), the cab at 0.72-0.77 of the plan, the drum and cab-glass band heights, the slot.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish, windowVariant } from './palette'
import { type XY } from './clt-terminal'
import { solid, band, writeModel } from './dc-iad-main-terminal'

export const ANCHOR = { lng: -122.3013674, lat: 47.4557205 }
export const BEARING = 0

/** way/1199936807 in this frame (counter-clockwise from the south-west). */
const PLAN: XY[] = [[-6.2, -8.9], [2.0, -9.8], [5.0, -7.3], [7.0, -3.7], [8.8, 3.1], [8.3, 6.9], [5.4, 9.8], [0.4, 9.9], [-3.6, 7.8], [-7.3, 3.6], [-9.1, -1.2], [-8.6, -5.8]]
const C: XY = [PLAN.reduce((s, p) => s + p[0], 0) / PLAN.length, PLAN.reduce((s, p) => s + p[1], 0) / PLAN.length]
const ring = (k: number, z: number): V3[] => PLAN.map(([x, y]) => [C[0] + (x - C[0]) * k, C[1] + (y - C[1]) * k, z])
/** way/1199936806, the base building. */
const BASE: XY[] = [[2.0, -9.8], [-6.2, -8.9], [-40.2, -8.8], [-40.1, -31.0], [-31.4, -30.9], [-30.7, -32.8], [-27.8, -32.7], [-27.7, -30.9], [4.8, -30.6], [3.4, -21.1], [2.2, -21.1]]

export function build() {
  const P = { shaft: new Part(), white: new Part(), win: new Part(), base: new Part(), roof: new Part() }
  // --- the shaft: a vase swelling into the cab level
  const prof: [number, number][] = [[0, 0.64], [10, 0.62], [22, 0.6], [38, 0.61], [48, 0.66], [55, 0.76], [60, 0.9], [62.5, 1.0]]
  P.shaft.loft(prof.map(([z, k]) => ring(k, z)))
  // the silver drum over the swell with its strip of windows, the dark
  // skirt stepping in, and the cab: dark glass under a white roof ring
  P.shaft.loft([ring(1.0, 62.5), ring(1.0, 68.6)])
  P.win.loft([ring(1.005, 65.3), ring(1.005, 66.7)])
  P.roof.loft([ring(1.04, 68.6), ring(1.04, 69.2), ring(0.74, 70.4)])
  P.roof.cap(ring(1.04, 68.6), false)
  P.white.loft([ring(0.72, 70.4), ring(0.72, 71.0)])
  P.win.loft([ring(0.72, 71.0), ring(0.77, 74.4)])
  P.white.loft([ring(0.79, 74.4), ring(0.79, 75.6)])
  P.white.cap(ring(0.79, 74.4), false)
  P.white.cap(ring(0.79, 75.6), true)
  for (const [x, y] of [[-0.6, 1.2], [1.4, -0.4]] as XY[]) solid(P.white, P.white, [[x - 0.2, y - 0.2], [x + 0.2, y - 0.2], [x + 0.2, y + 0.2], [x - 0.2, y + 0.2]], 75.6, 79.6)
  // the slot of small windows down the south face
  const s0 = PLAN[0], s1 = PLAN[1]
  for (let z = 36; z < 53; z += 4.2) {
    const k = z < 48 ? 0.61 + (0.05 * (z - 38)) / 10 : 0.66 + (0.1 * (z - 48)) / 7
    const a: XY = [C[0] + (s0[0] - C[0]) * k, C[1] + (s0[1] - C[1]) * k], b: XY = [C[0] + (s1[0] - C[0]) * k, C[1] + (s1[1] - C[1]) * k]
    const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u: XY = [(b[0] - a[0]), (b[1] - a[1])], L = Math.hypot(u[0], u[1])
    band(P.win, [m[0] - (u[0] / L) * 0.6, m[1] - (u[1] / L) * 0.6], [m[0] + (u[0] / L) * 0.6, m[1] + (u[1] / L) * 0.6], z, z + 2.2, { bay: 2, gap: 0.2, out: 0.08 })
  }
  // --- the base building, two storeys (lidar 9.5)
  solid(P.base, P.roof, BASE, 0, 9.5)
  for (let i = 0; i < BASE.length; i++) { const a = BASE[i], b = BASE[(i + 1) % BASE.length]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 8) { band(P.win, a, b, 1.2, 3.6, { bay: 8, gap: 1.2 }); band(P.win, a, b, 5.4, 7.8, { bay: 8, gap: 1.2 }) } }
  // floodlit from the base: strongest low on the shaft, fading toward the cab
  const flood = (p: V3, n: V3) => (n[2] > 0.6 ? 0 : Math.max(0.25, 1 - p[2] / 90))
  const shaft: MaterialSpec = { ...finish('sea-tower-silver', 0xcbcac5, 0.6), floodlight: flood }
  return [
    { part: P.shaft, material: shaft },
    { part: P.white, material: finish('sea-tower-white', 0xeef0f1) },
    { part: P.win, material: windowVariant(2, 0x5b6c78) },
    { part: P.base, material: finish('sea-tower-base', 0xdcdad3) },
    { part: P.roof, material: finish('sea-tower-dark', 0x6a7075) },
  ]
}

if (import.meta.main) {
  await writeModel('sea-seatac-control-tower.glb', 'Sea-Tac Air Traffic Control Tower', build(), { bearing: BEARING, height: 79, maxTris: 5000, maxBytes: 250_000 })
}
