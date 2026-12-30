/**
 * Single Sisters' House, Old Salem, Winston-Salem (1785, with the 1819 addition
 * at its south end), now part of Salem College: procedural, CC0-1.0.
 * bun generators/wsnc-single-sisters-house.ts  (writes the low and detail GLBs)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -8.9, the axis
 * of OSM way/384413743. Origin: that outline's centroid (-80.241067, 36.086867).
 * It stands alone: photos show open gaps to Main Hall on the north and to the
 * dormitory (way/384413744) on the south. Elevation 0.
 *
 * Heights are measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017)
 * at 0.5 m. Z() takes lidar metres above 247.81 m and subtracts B = 2.5, the
 * lowest ground at the walls (the south-east corner). Church Street, on the
 * west, falls from 4.2 at the north corner to 2.8 at the south one, so the
 * whitewashed base shows only towards the south. Eaves 10.85, ridge 16.6,
 * stacks 18.1 at y 16.6, 7.6, -7.4 and -17. The lidar roof sits about 0.4 m
 * west and 0.6 m south of the OSM outline; the model keeps to OSM. Dormers:
 * lidar and the state orthophoto agree on six to the west, five to the east.
 *
 * Measured from photos (projective fits to the corners, stacks and dormers):
 * the twelve window bays, about 0.4 m either way; the window heights, 0.15 m;
 * the north gable's openings.
 *
 * Photos (evidence, all https://commons.wikimedia.org/wiki/File:...):
 *  Salem_College,_Old_Salem,_Winston-Salem,_NC_(49030560248).jpg (west front),
 *  ..._(49031064641).jpg (the 1819 addition), ..._(49031063896).jpg (south-west),
 *  ..._(49031282437).jpg (south-west), ..._(49031281287).jpg (north gable),
 *  Warren LeMay, CC0
 *  Single_Sisters'_House,_Old_Salem,_2025-03-01.jpg, Cbaile19, CC0 (north-west)
 *  HABS NC,34-WINSA,8B, EAST ELEVATION, Thomas T. Waterman, 1940, public domain:
 *  the only photo of the east side, used for its windows, door and dormers
 * Roof plan: NC OneMap state orthophotos (terms: free and unrestricted use).
 * Look-only: none.
 *
 * Estimated: the east side south of its fourth bay repeats the west front's
 * rhythm (the HABS photo shows the north end only, and in 1940); the hooded
 * door there is drawn as a plain one. No photo shows the south gable, so it is
 * left plain. Left out: the ramp and railings, shutters' panels, glazing bars
 * beyond a few, signs, benches, the areaway wall at the north end.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, flatShape, extrudeShape, arc } from './sea-tacoma-union-station'
import { box } from './nash-tennessee-state-capitol'
import { prismX, prismY } from './ral-holy-name-of-jesus-cathedral'
import { bar, sash, writePair } from './wsnc-home-moravian-church'

// ============================================================ shared with wsnc-salem-tavern
/** A segmental brick arch over an opening `w` wide whose head is at z. */
export function segArch(p: Part, f: Face, s: number, w: number, z: number, rise: number, t: number, n: number, d = 0.04) {
  const h = w / 2, r = (h * h + rise * rise) / (2 * rise), a = (Math.asin(Math.min(1, h / r)) * 180) / Math.PI, zc = z + rise - r
  extrudeShape(p, f, [...arc(s, zc, r, 90 - a, 90 + a, n), ...arc(s, zc, r + t, 90 + a, 90 - a, n)], 0, d)
}
export type DormerParts = { wall: Part; roof: Part; win: Part }
/**
 * A gabled dormer facing east (sg 1) or west (-1): its front at x = xf, base z0,
 * apex z1, running back to x = xb, where its ridge dies into the main roof.
 */
export function dormer(p: DormerParts, sg: number, y: number, xf: number, xb: number, w: number, z0: number, z1: number, detail: boolean) {
  const h = w / 2, ze = z1 - h * 0.95, lo = Math.min(xf, xb), hi = Math.max(xf, xb)
  prismX(p.wall, lo, hi, [[y - h, z0], [y + h, z0], [y + h, ze], [y, z1 - 0.06], [y - h, ze]])
  const o = 0.14, k = 0.95
  const roof: XY[] = [[y - h - o, ze - o * k], [y, z1], [y + h + o, ze - o * k], [y + h + o, ze - o * k + 0.1], [y, z1 + 0.1], [y - h - o, ze - o * k + 0.1]]
  const f = xf + sg * 0.14
  prismX(p.roof, Math.min(f, xb), Math.max(f, xb), roof)
  const F: Face = { o: [xf, 0, 0], n: [sg, 0] }, s = sg * y, a = w * 0.3
  flatShape(p.win, F, bar(s - a, z0 + 0.2, s + a, ze - 0.02), 0.03)
  if (detail) {
    flatShape(p.wall, F, bar(s - a, (z0 + ze) / 2 + 0.05, s + a, (z0 + ze) / 2 + 0.13), 0.055)
    flatShape(p.wall, F, bar(s - 0.035, z0 + 0.2, s + 0.035, ze - 0.02), 0.055)
  }
}

// ============================================================ dimensions
const B = 2.5 // lidar metres (above 247.81) of the model's y = 0
const Z = (l: number) => l - B
const X = 7.12, Y = 17.7 // half the plan
const RIDGE = 16.6, K = 0.9 // the roof's slope
/** Lidar height of the roof at x, above the kick at the eaves. */
const roofAt = (x: number) => RIDGE - K * Math.abs(x)
const xAt = (z: number) => (RIDGE - z) / K

/** The window bays along the west front, north to south; doors stand in bays 3, 7 and 10. */
const BAYS = [15.6, 13.0, 9.5, 6.9, 4.35, 1.8, -0.4, -3.2, -5.5, -9.8, -13.3, -15.8]
const PIPES = [Y - 0.35, 5.35, -7.85, -Y + 0.2]

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), trim = new Part(), win = new Part(), wood = new Part(), stone = new Part()
  const E: Face = { o: [X, 0, 0], n: [1, 0] }, W: Face = { o: [-X, 0, 0], n: [-1, 0] } // s = y, s = -y
  const N: Face = { o: [0, Y, 0], n: [0, 1] } // s = -x
  const window = (f: Face, s: number, z0: number, z1: number, w = 0.9, arch = true) => {
    sash(trim, win, f, s, w, Z(z0), Z(z1), detail)
    if (detail && arch) segArch(tile, f, s, w + 0.5, Z(z1 + 0.2), 0.2, 0.24, 6)
  }

  // ============================================================ walls and roof
  prismY(brick, -Y, Y, [[-X, 0], [X, 0], [X, Z(10.95)], [5.7, Z(11.35)], [0, Z(RIDGE - 0.12)], [-5.7, Z(11.35)], [-X, Z(10.95)]])
  const top: XY[] = [[-7.7, Z(10.85)], [-5.7, Z(roofAt(5.7))], [0, Z(RIDGE)], [5.7, Z(roofAt(5.7))], [7.7, Z(10.85)]]
  prismY(tile, -Y - 0.2, Y + 0.2, [...top, [7.7, Z(10.67)], [5.7, Z(roofAt(5.7) - 0.2)], [0, Z(RIDGE - 0.2)], [-5.7, Z(roofAt(5.7) - 0.2)], [-7.7, Z(10.67)]])
  // white coved eaves, barge boards and the short boards at the gables' feet
  for (const sg of [-1, 1]) {
    prismY(trim, -Y - 0.12, Y + 0.12, [[sg * X, Z(10.5)], [sg * (X + 0.08), Z(10.5)], [sg * 7.6, Z(10.56)], [sg * 7.6, Z(10.68)], [sg * X, Z(10.9)]])
    for (const f of [N, { o: [0, -Y, 0], n: [0, -1] } as Face]) {
      const line: XY[] = [[0, RIDGE - 0.2], [5.7, roofAt(5.7) - 0.2], [7.6, 10.7]]
      for (let i = 0; i < 2; i++) extrudeShape(trim, f, [[sg * line[i][0], Z(line[i][1])], [sg * line[i + 1][0], Z(line[i + 1][1])], [sg * line[i + 1][0], Z(line[i + 1][1] - 0.28)], [sg * line[i][0], Z(line[i][1] - 0.28)]], 0, 0.13)
      extrudeShape(trim, f, bar(Math.min(sg * 5.6, sg * X), Z(10.2), Math.max(sg * 5.6, sg * X), Z(10.6)), 0, 0.08)
    }
  }
  // four brick stacks on the ridge
  for (const y of [16.9, 7.6, -7.4, -16.9]) {
    box(brick, -0.55, y - 0.52, 0.55, y + 0.52, Z(15.7), Z(18.1))
    if (y > 10) box(brick, -0.63, y - 0.6, 0.63, y + 0.6, Z(17.72), Z(17.98))
    if (detail) box(trim, -0.6, y - 0.57, 0.6, y + 0.57, Z(15.9), Z(16.36))
  }
  // the base, whitewashed and lined out as blocks: it comes out of the ground south of the first door
  box(trim, -X - 0.06, -Y - 0.06, X + 0.06, 8.4, 0, Z(4.05))

  // ============================================================ dormers
  const parts = { wall: trim, roof: tile, win }
  const big = (sg: number, y: number) => dormer(parts, sg, y, sg * 6.0, sg * (xAt(13.4) - 0.1), 1.3, Z(11.1), Z(13.4), detail)
  const small = (sg: number, y: number) => dormer(parts, sg, y, sg * 2.6, sg * (xAt(15.85) - 0.1), 1.15, Z(14.15), Z(15.85), detail)
  for (const y of [8.6, -1.2, -12.8]) { big(-1, y); small(-1, y) }
  for (const y of [6, -13.4]) big(1, y)
  for (const y of [10, 3, -13]) small(1, y)

  // ============================================================ the long fronts
  for (const [f, sg, shut] of [[W, -1, true], [E, 1, false]] as [Face, number, boolean][]) {
    BAYS.forEach((y, i) => {
      const s = sg * y
      window(f, s, 8.5, 9.85)
      const isDoor = i === 2 || i === 6 || (i === 9 && shut)
      if (!isDoor) {
        window(f, s, 5.1, 6.6)
        // one shutter each, folded back on the right, in the 1785 part only
        if (shut && i < 9) extrudeShape(wood, f, bar(s + 0.68, Z(5.05), s + 1.38, Z(6.65)), 0, 0.07)
        return
      }
      // a door under a round-headed brick arch: a white frame, a panelled leaf, and a fanlight in two of the three
      const zd = 4.1, zs = 6.5, h = 0.72, head = (r: number, q: number): XY[] => arc(s, Z(zs) - 0.18, r, q, 180 - q, detail ? 10 : 6)
      extrudeShape(trim, f, [[s - h, Z(zd)], [s + h, Z(zd)], ...head(h, 14)], 0, 0.04)
      extrudeShape(wood, f, bar(s - 0.54, Z(zd + 0.02), s + 0.54, Z(6.2)), 0.04, 0.06)
      if (i === 6) flatShape(brick, f, head(h, 14), 0.055)
      else flatShape(win, f, head(h - 0.14, 14), 0.055)
      if (detail) extrudeShape(tile, f, [...head(h + 0.02, 0), ...head(h + 0.3, 0).reverse()], 0, 0.05)
    })
    // white downpipes
    for (const y of detail ? PIPES : PIPES.slice(1, 3)) box(trim, sg > 0 ? X : -X - 0.16, y - 0.09, sg > 0 ? X + 0.16 : -X, y + 0.09, Z(sg > 0 ? 2.5 : 2.8), Z(10.6))
  }
  // cellar openings in the base of the addition
  const base: Face = { o: [-X - 0.06, 0, 0], n: [-1, 0] }
  for (const y of [-13.3, -15.8]) {
    flatShape(stone, base, [[-y - 0.5, Z(3.0)], [-y + 0.5, Z(3.0)], [-y + 0.5, Z(3.62)], ...arc(-y, Z(3.28), 0.61, 34, 146, 6), [-y - 0.5, Z(3.62)]], 0.03)
  }
  // stone steps: five up to the addition's door, two to the middle one
  for (let k = 0; k < 5; k++) box(stone, -X - 1.75 + 0.3 * k, -9.8 - 0.85, -X, -9.8 + 0.85, 0, Z(3.0 + 0.24 * (k + 1)))
  for (let k = 0; k < 2; k++) box(stone, -X - 0.85 + 0.4 * k, -0.4 - 0.95, -X, -0.4 + 0.95, 0, Z(3.72 + 0.2 * k))

  // ============================================================ the north gable
  for (const s of [-3.4, 3.4]) window(N, s, 7.85, 9.25)
  for (const s of [-1.2, 1.2]) window(N, s, 11.35, 12.8)
  for (const s of [-3.95, 3.95]) window(N, s, 11.35, 12.25, 0.55, false)
  for (const s of [-1.0, 1.0]) window(N, s, 14.3, 14.95, 0.5, false)
  window(N, -3.6, 4.75, 6.1, 0.8)

  return [
    { part: brick, material: finish('salem-brick', 0xbb866b) },
    { part: tile, material: finish('salem-tile', 0xa9644f) },
    { part: trim, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
    { part: wood, material: finish('shutter-plum', 0x8a6260) },
    { part: stone, material: finish('foundation-stone', 0xbdb5a8) },
  ]
}

if (import.meta.main) await writePair('wsnc-single-sisters-house', "Single Sisters' House", build, { bearing: -8.9, height: Z(18.1), replaces: ['way/384413743'] })
