/**
 * John Vogler House, Old Salem, Winston-Salem (1819): procedural, CC0-1.0.
 * The silversmith's brick house on South Main Street, with a clock face in the
 * gable of its door hood.
 * bun generators/wsnc-vogler-house.ts  (writes the low and detail GLBs)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -7.5, the axis
 * of OSM way/427039160. Origin: that outline's centroid (-80.242075,
 * 36.0865186). Elevation 0.
 *
 * Heights are measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017)
 * at 0.5 m. Z() takes lidar metres above 244.80 m and subtracts B = 2.3, the
 * lowest ground at the walls (the rear north-west corner). Main Street, on the
 * east, is 1.4 m above that. Eaves 10.35, ridge 14.6, stacks 16.1, the rear
 * wing's parapet 9.35 and stack 10.6. The lidar house is 13.5 m long, the OSM
 * outline 12.5 m: the model keeps the outline's north wall, on Academy Street,
 * and the lidar's length, so it runs 1 m past the outline into the garden.
 *
 * Measured from photos (cameras fitted to the corners, eaves and stacks, about
 * 0.2-0.3 m either way): every opening on the east and north sides, the door
 * hood and its clock, the west side's windows and glazed door, the porch and
 * the cellar entrance.
 *
 * Photos (evidence, https://commons.wikimedia.org/wiki/File:...):
 *  Main_Street,_Old_Salem,_Winston-Salem,_NC_(49036346311).jpg (east front),
 *  ..._(49035851508).jpg (north gable), ..._(49035850078).jpg and
 *  ..._(49035849883).jpg (north-west), Warren LeMay, CC0
 *  https://www.flickr.com/photos/teemu08/7802003932, Teemu008, CC BY-SA 2.0 (east)
 * Roof plan and the south gable: NC OneMap state orthophotos (terms: free and
 * unrestricted use).
 * Look-only: none.
 *
 * Estimated: the south gable, seen only at a slant in the aerial. It shows two
 * columns of white-framed windows; the model repeats the north gable's attic
 * pair there and leaves the storeys below plain. The porch's south end.
 * Left out: brick arches over the windows, the lightning rod, benches, the
 * garden wall and the picket fence, the south gable's lower windows.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, flatShape, extrudeShape, arc } from './sea-tacoma-union-station'
import { box } from './nash-tennessee-state-capitol'
import { prismX, prismY } from './ral-holy-name-of-jesus-cathedral'
import { bar, sash, solid, writePair } from './wsnc-home-moravian-church'

const B = 2.3 // lidar metres (above 244.80) of the model's y = 0
const Z = (l: number) => l - B
const W = -2.9, E = 6.35, S = -7.6, N = 5.9 // the house's walls
const XR = (W + E) / 2 // ridge
const SW = -7.6, SS = 1.6 // the rear wing's west and south walls

function build(detail: boolean) {
  const brick = new Part(), shingle = new Part(), trim = new Part(), win = new Part(), green = new Part(), stone = new Part()
  const fe: Face = { o: [E, 0, 0], n: [1, 0] } // s = y
  const fw: Face = { o: [W, 0, 0], n: [-1, 0] } // s = -y
  const fn: Face = { o: [0, N, 0], n: [0, 1] } // s = -x
  const fs: Face = { o: [0, S, 0], n: [0, -1] } // s = x
  const window = (f: Face, s: number, z0: number, z1: number, w = 0.85) => sash(trim, win, f, s, w, Z(z0), Z(z1), detail)

  // ============================================================ the house
  const slope = (14.6 - 10.35) / (E + 0.3 - XR)
  const under = (x: number) => 14.45 - slope * Math.abs(x - XR)
  prismY(brick, S, N, [[W, 0.2], [E, 0.2], [E, Z(under(E))], [XR, Z(14.45)], [W, Z(under(W))]])
  prismY(shingle, S - 0.1, N + 0.1, [[W - 0.3, Z(10.35)], [XR, Z(14.62)], [E + 0.3, Z(10.35)], [E + 0.3, Z(10.2)], [XR, Z(14.45)], [W - 0.3, Z(10.2)]])
  // white barge boards on both gables
  for (const f of [fn, fs]) for (const sg of [-1, 1]) {
    const c = f === fn ? -XR : XR, h = E - XR + 0.28
    extrudeShape(trim, f, [[c, Z(14.44)], [c + sg * h, Z(14.44 - slope * h)], [c + sg * h, Z(14.14 - slope * h)], [c, Z(14.14)]], 0, 0.08)
  }
  // brick cornice under the eaves, a row of dentils close up
  for (const [x0, x1] of [[E, E + 0.14], [W - 0.14, W]]) {
    box(brick, x0, S, x1, N, Z(10.12), Z(10.32))
    if (detail) for (let y = S + 0.15; y < N; y += 0.45) box(brick, x0, y - 0.1, x1, y + 0.1, Z(9.98), Z(10.13), null)
  }
  // a stack at each gable
  for (const y of [N - 0.45, S + 0.45]) {
    box(brick, XR - 0.52, y - 0.42, XR + 0.52, y + 0.42, Z(13.9), Z(16.1))
    if (detail) box(brick, XR - 0.6, y - 0.5, XR + 0.6, y + 0.5, Z(15.7), Z(15.95))
  }

  // ============================================================ the rear wing: a tall north wall with a lean-to behind it
  prismX(brick, SW, W, [[SS, 0.2], [N, 0.2], [N, Z(9.25)], [N - 0.35, Z(9.25)], [N - 0.35, Z(9.0)], [SS, Z(5.85)]])
  prismX(shingle, SW + 0.1, W, [[N - 0.35, Z(9.15)], [SS - 0.2, Z(5.83)], [SS - 0.2, Z(5.69)], [N - 0.35, Z(8.98)]])
  box(trim, SW + 0.7, N - 0.4, W, N + 0.08, Z(9.13), Z(9.38))
  box(brick, SW, N - 1.05, SW + 0.7, N, Z(5), Z(10.55))
  // a barrel-shaped cap, its round end to the street
  prismY(shingle, N - 1.08, N + 0.03, arc(SW + 0.35, Z(10.55), 0.38, 180, 0, detail ? 10 : 6))
  const fsw: Face = { o: [SW, 0, 0], n: [-1, 0] }
  extrudeShape(trim, fsw, [[-(N - 1.05), Z(8.6)], [-(SS - 0.2), Z(5.86)], [-(SS - 0.2), Z(5.6)], [-(N - 1.05), Z(8.32)]], 0, 0.07)

  // ============================================================ foundations
  box(stone, W - 0.05, S - 0.05, E + 0.05, N + 0.06, 0, Z(3.75)); box(stone, SW - 0.05, SS - 0.05, W, N + 0.06, 0, Z(3.2))

  // ============================================================ windows
  const ey = [-5.9, -3.9, 1.25, 3.6], door = -1.3
  const shutters = (s: number, z0: number, z1: number) => {
    for (const k of [-1, 1]) {
      const a = s + k * 0.56, b = s + k * 0.91
      const p = bar(Math.min(a, b), Z(z0) - 0.06, Math.max(a, b), Z(z1) + 0.06)
      if (detail) extrudeShape(green, fe, p, 0, 0.09); else flatShape(green, fe, p, 0.045)
      if (detail) for (const [u, v] of [[0.08, 0.47], [0.53, 0.92]]) {
        // two sunk panels, drawn as a darker frame round them
        const m = (a + b) / 2, h = z1 - z0
        extrudeShape(green, fe, bar(m - 0.11, Z(z0 + u * h), m + 0.11, Z(z0 + v * h)), 0.09, 0.115)
      }
    }
  }
  for (const s of ey) { window(fe, s, 4.9, 6.5); shutters(s, 4.9, 6.5) }
  for (const s of [...ey, door]) { window(fe, s, 8.12, 9.65); shutters(s, 8.12, 9.65) }
  for (const x of [2.85, 0.2]) window(fn, -x, 11.1, 12.35)
  for (const x of [3.78, -1.25]) { window(fn, -x, 8.02, 9.72, 0.95); window(fn, -x, 4.78, 6.52, 0.95) }
  window(fn, 4.85, 4.2, 5.5, 0.82); window(fn, 4.8, 7.2, 7.75, 0.4)
  for (const x of [2.85, 0.2]) window(fs, x, 11.1, 12.35)
  for (const y of [-1.65, -4.55]) window(fw, -y, 8.08, 9.6)
  // the glazed door onto the porch
  extrudeShape(trim, fw, bar(4.0, Z(3.5), 5.1, Z(6.5)), 0, 0.07)
  flatShape(win, fw, bar(4.17, Z(4.5), 4.93, Z(6.35)), 0.088)
  if (detail) for (const z of [5.1, 5.75]) flatShape(trim, fw, bar(4.17, Z(z) - 0.03, 4.93, Z(z) + 0.03), 0.108)

  // ============================================================ the front door and its hood
  {
    extrudeShape(trim, fe, bar(door - 0.69, Z(3.95), door + 0.69, Z(6.72)), 0, 0.05)
    flatShape(win, fe, bar(door - 0.48, Z(6.3), door + 0.48, Z(6.58)), 0.068)
    if (detail) {
      for (const [a, b] of [[4.1, 5.2], [5.3, 6.15]]) for (const k of [-1, 1]) extrudeShape(trim, fe, bar(door + k * 0.24 - 0.19, Z(a), door + k * 0.24 + 0.19, Z(b)), 0.05, 0.075)
      for (const k of [-1.5, -0.5, 0.5, 1.5]) for (const q of [-1, 1]) {
        const c = door + k * 0.24
        flatShape(trim, fe, [[c - 0.12, Z(6.44 - q * 0.14)], [c - 0.08, Z(6.44 - q * 0.14)], [c + 0.12, Z(6.44 + q * 0.14)], [c + 0.08, Z(6.44 + q * 0.14)]], 0.08)
      }
    }
    box(stone, E, door - 0.85, E + 0.6, door + 0.85, 0, Z(3.95))
    // the gabled hood on two scrolled brackets
    const p = 0.95, hw = 1.2, ze = 7.02, za = 8.05
    solid(trim, fe, [[door - hw, Z(6.9)], [door + hw, Z(6.9)], [door + hw, Z(ze)], [door, Z(za)], [door - hw, Z(ze)]], 0, p)
    for (const k of [-1, 1]) solid(shingle, fe, [[door, Z(za + 0.12)], [door + k * (hw + 0.12), Z(ze + 0.02)], [door + k * (hw + 0.12), Z(ze - 0.09)], [door, Z(za)]], 0, p + 0.08)
    for (const k of [-1, 1]) {
      const y = door + k * 1.02
      prismY(trim, y - 0.07, y + 0.07, [[E, Z(6.25)], [E + 0.14, Z(6.3)], [E + 0.22, Z(6.62)], [E + 0.6, Z(6.8)], [E + 0.82, Z(6.9)], [E, Z(6.9)]])
    }
    // the clock over a half-round fan
    const g: Face = { o: [E + p, 0, 0], n: [1, 0] }, zc = Z(7.7), n = detail ? 20 : 12
    flatShape(green, g, arc(door, zc, 0.2, 0, 360 - 360 / n, n - 1), 0.02)
    flatShape(trim, g, arc(door, zc, 0.155, 0, 360 - 360 / n, n - 1), 0.035)
    flatShape(green, g, arc(door, Z(7.13), 0.31, 0, 180, detail ? 12 : 6), 0.02)
    if (detail) {
      // hands at about eleven, as in the photos
      for (const [a, l] of [[100, 0.12], [118, 0.09]]) {
        const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), t = 0.012
        flatShape(green, g, [[door + s * t, zc - c * t], [door + c * l + s * t, zc + s * l - c * t], [door + c * l - s * t, zc + s * l + c * t], [door - s * t, zc + c * t]], 0.05)
      }
      for (const a of [36, 72, 108, 144]) {
        const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), t = 0.014, z = Z(7.13)
        flatShape(trim, g, [[door + s * t, z - c * t], [door + 0.31 * c + s * t, z + 0.31 * s - c * t], [door + 0.31 * c - s * t, z + 0.31 * s + c * t], [door - s * t, z + c * t]], 0.035)
      }
    }
  }

  // ============================================================ the rear porch
  {
    const x0 = -6.0, y0 = -5.9, y1 = SS
    box(stone, x0 + 0.1, y0 + 0.1, W, y1, 0, Z(3.2)); box(trim, x0, y0, W, y1, Z(3.2), Z(3.5))
    prismY(shingle, y0 - 0.25, y1 - 0.02, [[x0 - 0.3, Z(6.42)], [W, Z(7.85)], [W, Z(7.7)], [x0 - 0.3, Z(6.28)]])
    prismY(trim, y0 - 0.15, y1 - 0.03, [[x0 - 0.2, Z(6.2)], [W, Z(6.2)], [W, Z(7.69)], [x0 - 0.2, Z(6.32)]])
    const ys = [y0 + 0.1, -2.35, y1 - 0.12]
    for (const y of ys) {
      box(trim, x0 + 0.02, y - 0.08, x0 + 0.18, y + 0.08, Z(4.5), Z(6.2))
      box(green, x0 - 0.02, y - 0.12, x0 + 0.22, y + 0.12, Z(3.5), Z(4.6))
    }
    const rail = (a: XY, b: XY) => {
      const h = Math.abs(a[0] - b[0]) > Math.abs(a[1] - b[1])
      const slab = (z0: number, z1: number, t: number, p: Part) => box(p, Math.min(a[0], b[0]) - (h ? 0 : t), Math.min(a[1], b[1]) - (h ? t : 0), Math.max(a[0], b[0]) + (h ? 0 : t), Math.max(a[1], b[1]) + (h ? t : 0), Z(z0), Z(z1))
      slab(4.4, 4.5, 0.05, green); slab(3.62, 3.7, 0.04, green)
      if (!detail) return
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.floor(L / 0.24)
      for (let i = 1; i < k; i++) {
        const x = a[0] + (b[0] - a[0]) * i / k, y = a[1] + (b[1] - a[1]) * i / k
        box(trim, x - 0.03, y - 0.03, x + 0.03, y + 0.03, Z(3.7), Z(4.4), null)
      }
    }
    rail([x0 + 0.1, ys[0]], [x0 + 0.1, ys[1]]); rail([x0 + 0.1, ys[1]], [x0 + 0.1, ys[2]]); rail([x0 + 0.1, ys[0]], [W, ys[0]])
  }

  // ============================================================ the cellar entrance, a small gabled brick hood
  {
    const x0 = -9.1, a = 2.7, b = 4.7, c = (a + b) / 2
    prismX(brick, x0, SW, [[a, 0], [b, 0], [b, Z(4.2)], [c, Z(4.92)], [a, Z(4.2)]])
    prismX(shingle, x0 - 0.12, SW, [[a - 0.2, Z(4.18)], [c, Z(5.06)], [b + 0.2, Z(4.18)], [b + 0.2, Z(4.06)], [c, Z(4.92)], [a - 0.2, Z(4.06)]])
    const f: Face = { o: [x0, 0, 0], n: [-1, 0] }
    for (const k of [-1, 1]) extrudeShape(trim, f, [[-c, Z(4.9)], [-c + k * 1.18, Z(4.05)], [-c + k * 1.18, Z(3.9)], [-c, Z(4.74)]], 0, 0.06)
    extrudeShape(trim, f, bar(-c - 0.45, 0.12, -c + 0.45, Z(3.5)), 0, 0.05)
  }

  // downpipes on the street front
  if (detail) for (const y of [S + 0.15, N - 0.2]) box(trim, E, y - 0.05, E + 0.1, y + 0.05, Z(3.7), Z(10.1))

  return [
    { part: brick, material: finish('salem-brick', 0xbb866b) },
    { part: shingle, material: finish('wood-shingle', 0x85807a) },
    { part: trim, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('shutter-green', 0x4d5f58) },
    { part: stone, material: finish('foundation-stone', 0xbdb5a8) },
  ]
}

if (import.meta.main) await writePair('wsnc-vogler-house', 'John Vogler House', build, { bearing: -7.5, height: Z(16.1), replaces: ['way/427039160'] })
