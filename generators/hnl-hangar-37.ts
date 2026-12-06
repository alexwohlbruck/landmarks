/**
 * Hangar 37, Pearl Harbor Aviation Museum, Ford Island, Pearl Harbor,
 * Honolulu (US Navy seaplane-era hangar, 1926 per OSM start_date; part of
 * the Pearl Harbor Naval Station National Historic Landmark, NRHP
 * 66000940; the museum's main hangar since 2006) — original procedural
 * geometry, CC0-1.0, no textures.
 * bun generators/hnl-hangar-37.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, built turned to the building: catalog
 * bearing 33.3, so model +y is the north-east door end (the museum
 * entrance, facing the control tower) and model +x the south-east side.
 * Anchor = centroid of OSM way/192370654: -157.9618151, 21.3597500.
 *
 * What makes it recognisable: a long, low cream steel hangar with two
 * shallow gables side by side (the ridges run end to end, so each door
 * end shows a flat "M"), wide sliding doors under a projecting door-track
 * hood at both ends, low white lean-tos down both long sides, and the
 * white entrance awning with its red-and-white checked valance on the
 * north-east end, near its south-east corner.
 *
 * Evidence
 * - OSM way/192370654 "Hangar 37", building=hangar, no height: 68.7 x
 *   47.4 m, long sides at 122.9 degrees. No building:part ways.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 1 m grid read in this
 *   frame, ground about 0.9 m above ground_min. Measured above the ground:
 *   eaves and the valley 10.7 m, the two ridges 11.8-11.9 m at x -17 and
 *   x +19 (valley at x +1); main block x -33.5 to +35.3, y -24.3 to +24.3
 *   (OSM outline 1 m to the north-west of the lidar block); lean-tos
 *   outside the OSM outline, north-west x -39.5 to -33.5, y -22 to +17.5,
 *   5.3 m at the wall to 4.0 m at the eave; south-east x +35.3 to +41.5,
 *   y -19.5 to +20.5, 5.1 to 3.9 m; door hoods at about 8.2 m projecting
 *   1.5-2 m over x -39 to +24 at both ends; the model stops them at the
 *   main wall (x -33.5), since past it nothing holds them up.
 * - Estimated from the photos against those heights: door panel widths,
 *   door height 7.6 m, awning size and slope, window bands on the
 *   lean-tos.
 * - Colours from the photos: cream corrugated steel walls and doors
 *   (#e2d8bd), light grey roof, white lean-tos and awning, red checks.
 *
 * Photos (all evidence):
 *  - Hangar 37 and Ford Island Control Tower, ... HI (.jpg, - 52267255307,
 *    - 52268487929, - 52268703935), w_lemay, CC BY-SA 2.0 (south-west door
 *    end and the north-west lean-to)
 *    https://commons.wikimedia.org/wiki/File:Hangar_37_and_Ford_Island_Control_Tower,_Ford_Island,_Pearl_Harbor,_Honolulu,_HI.jpg
 *    https://commons.wikimedia.org/wiki/File:Hangar_37_and_Ford_Island_Control_Tower,_Ford_Island,_Pearl_Harbor,_Honolulu,_HI_-_52268487929.jpg
 *  - Pearl Harbor Aviation Museum, Museum, Pearl Harbor, Honolulu, Oahu,
 *    Hawaii, USA 05, runarut, CC BY 2.0 (north-east end and entrance)
 *    https://commons.wikimedia.org/wiki/File:Pearl_Harbor_Aviation_Museum,_Museum,_Pearl_Harbor,_Honolulu,_Oahu,_Hawaii,_USA_05.jpg
 *  - RAAF F-111C in front of Hangar 37, Pacific Aviation Museum Pearl
 *    Harbor, CC BY 2.0 (north-east end from above)
 *    https://commons.wikimedia.org/wiki/File:RAAF_F-111C_in_front_of_Hangar_37.jpg
 *  - Pacific Aviation Museum - Hangar 37 (6182760240), Daniel Ramirez,
 *    CC BY 2.0 (interior: truss roof, clear span)
 *    https://commons.wikimedia.org/wiki/File:Pacific_Aviation_Museum_-_Hangar_37_(6182760240).jpg
 *  No look-only sources. No commercial imagery.
 *
 * Elevation: 0. The apron is flat; the lowest ground under the footprint is
 * the base.
 *
 * Low model: shell with the double-gable roof, door hoods, door panels,
 * lean-tos with window bands, the awning.
 * Detail model adds: door leaf seams and the door guide posts, corrugation
 * ribs as panel seams on the long walls, the awning's checked valance and
 * posts, the entrance glazing, roof vents along the ridges.
 *
 * Left out: the "PEARL HARBOR AVIATION MUSEUM" lettering and the "37"
 * number, the lattice mast by the south-west corner, lamps, the aircraft
 * on the apron.
 *
 * Doubts: which end carries the awning is read from the runarut and RAAF
 * photos (the end facing the control tower and the museum entrance
 * plaza); the lean-tos' window pattern on the south-east side is not seen
 * in any photo and repeats the north-west side.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'hnl-hangar-37'
const ANCHOR: [number, number] = [21.35975, -157.9618151]
const BEARING = 33.3

const X0 = -33.5, X1 = 35.3, Y0 = -24.3, Y1 = 24.3
const EAVE = 10.7, RIDGE = 11.85
const RX = [X0, -16.5, 1.0, 19.0, X1]
const RZ = [EAVE, RIDGE, EAVE, RIDGE, EAVE]
const top = (x: number) => {
  for (let i = 0; i < RX.length - 1; i++) if (x <= RX[i + 1]) return RZ[i] + ((RZ[i + 1] - RZ[i]) * (x - RX[i])) / (RX[i + 1] - RX[i])
  return EAVE
}
const DOOR = 7.6, HOOD0 = 7.9, HOOD1 = 8.5, DX0 = -33.5, DX1 = 24.0

type M = { wall: Part; roof: Part; white: Part; red: Part; win: Part; ent: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b', topP: Part = p) {
  if (!skip.includes('t')) face(topP, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  if (!skip.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (!skip.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (!skip.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}

/** A lean-to along a long side: x from the wall (xw) out to xo, shed roof. */
function leanTo(m: M, xw: number, xo: number, y0: number, y1: number, zw: number, zo: number, det: boolean) {
  const s = Math.sign(xo - xw)
  face(m.white, [[xo, y0, 0], [xo, y1, 0], [xo, y1, zo], [xo, y0, zo]], [s, 0, 0])
  for (const [y, ny] of [[y0, -1], [y1, 1]] as [number, number][]) face(m.white, [[xw, y, 0], [xo, y, 0], [xo, y, zo], [xw, y, zw]], [0, ny, 0])
  const o = 0.5
  const zoo = zo - ((zw - zo) * o) / Math.abs(xo - xw)
  face(m.roof, [[xw, y0 - o, zw], [xo + s * o, y0 - o, zoo], [xo + s * o, y1 + o, zoo], [xw, y1 + o, zw]], [0, 0, 1])
  face(m.roof, [[xw, y0 - o, zw - 0.15], [xo + s * o, y0 - o, zoo - 0.15], [xo + s * o, y1 + o, zoo - 0.15], [xw, y1 + o, zw - 0.15]], [0, 0, -1])
  // window band, in panels
  const n = Math.round((y1 - y0) / 4.5), e = s * 0.04
  for (let k = 0; k < n; k++) {
    const ya = y0 + ((y1 - y0) * k) / n + 0.6, yb = y0 + ((y1 - y0) * (k + 1)) / n - 0.6
    if (k === Math.floor(n / 2)) face(m.ent, [[xo + e, ya + 1, 0], [xo + e, yb - 1, 0], [xo + e, yb - 1, 2.4], [xo + e, ya + 1, 2.4]], [s, 0, 0])
    else face(m.win, [[xo + e, ya, 1.0], [xo + e, yb, 1.0], [xo + e, yb, 2.5], [xo + e, ya, 2.5]], [s, 0, 0])
  }
  if (det) for (let k = 0; k <= n; k++) {
    const y = y0 + ((y1 - y0) * k) / n
    box(m.white, xo - 0.12, xo + 0.12, y - 0.12, y + 0.12, 0, zo, 'tb')
  }
}

function build(det: boolean): M {
  const m: M = { wall: new Part(), roof: new Part(), white: new Part(), red: new Part(), win: new Part(), ent: new Part() }
  // long walls
  for (const [x, nx] of [[X0, -1], [X1, 1]] as [number, number][]) face(m.wall, [[x, Y0, 0], [x, Y1, 0], [x, Y1, EAVE], [x, Y0, EAVE]], [nx, 0, 0])
  // door ends: wall above the doors follows the M; the doors are panels
  for (const [y, ny] of [[Y0, -1], [Y1, 1]] as [number, number][]) {
    for (let i = 0; i < RX.length - 1; i++) {
      const xa = RX[i], xb = RX[i + 1]
      // above the hood
      face(m.wall, [[xa, y, HOOD1], [xb, y, HOOD1], [xb, y, RZ[i + 1]], [xa, y, RZ[i]]], [0, ny, 0])
    }
    face(m.wall, [[X0, y, DOOR], [X1, y, DOOR], [X1, y, HOOD1], [X0, y, HOOD1]], [0, ny, 0])
    const D1 = ny > 0 ? 10 : DX1
    face(m.wall, [[D1, y, 0], [X1, y, 0], [X1, y, DOOR], [D1, y, DOOR]], [0, ny, 0])
    // door panels, standing 0.25 proud
    const yd = y + ny * 0.25, nd = ny > 0 ? 7 : 9
    for (let k = 0; k < nd; k++) {
      const xa = DX0 + ((D1 - DX0) * k) / nd + (det ? 0.06 : 0), xb = DX0 + ((D1 - DX0) * (k + 1)) / nd - (det ? 0.06 : 0)
      if (det || k === 0) {
        const a = det ? xa : DX0, b = det ? xb : D1
        face(m.wall, [[a, yd, 0], [b, yd, 0], [b, yd, DOOR], [a, yd, DOOR]], [0, ny, 0])
        face(m.wall, [[a, y, DOOR], [b, y, DOOR], [b, yd, DOOR], [a, yd, DOOR]], [0, 0, 1])
        if (!det) {
          face(m.wall, [[a, y, 0], [a, yd, 0], [a, yd, DOOR], [a, y, DOOR]], [-1, 0, 0])
          face(m.wall, [[b, y, 0], [b, yd, 0], [b, yd, DOOR], [b, y, DOOR]], [1, 0, 0])
        }
      }
    }
    // the door-track hood
    const yh = y + ny * 1.7
    box(m.wall, X0, DX1, Math.min(y, yh), Math.max(y, yh), HOOD0, HOOD1, ny < 0 ? 'n' : 's', m.roof)
    if (det) for (const x of [DX0 - 0.2, D1 + 0.2, (DX0 + D1) / 2]) box(m.wall, x - 0.2, x + 0.2, Math.min(y, yh - ny * 0.2), Math.max(y, yh - ny * 0.2), 0, HOOD0, 'tb')
  }
  // roof: four shallow planes, 0.5 m eaves, with a thin edge
  const O = 0.5
  for (let i = 0; i < RX.length - 1; i++) {
    const xa = i === 0 ? X0 - O : RX[i], xb = i === RX.length - 2 ? X1 + O : RX[i + 1]
    const za = i === 0 ? EAVE - (O * (RIDGE - EAVE)) / (RX[1] - RX[0]) : RZ[i], zb = i === RX.length - 2 ? EAVE - (O * (RIDGE - EAVE)) / (RX[1] - RX[0]) : RZ[i + 1]
    const nz: V3 = [-(zb - za), 0, xb - xa]
    face(m.roof, [[xa, Y0 - O, za], [xb, Y0 - O, zb], [xb, Y1 + O, zb], [xa, Y1 + O, za]], nz)
    face(m.roof, [[xa, Y0 - O, za - 0.2], [xb, Y0 - O, zb - 0.2], [xb, Y1 + O, zb - 0.2], [xa, Y1 + O, za - 0.2]], [-nz[0], 0, -nz[2]])
    for (const [y, ny] of [[Y0 - O, -1], [Y1 + O, 1]] as [number, number][]) face(m.roof, [[xa, y, za - 0.2], [xb, y, zb - 0.2], [xb, y, zb], [xa, y, za]], [0, ny, 0])
  }
  for (const [x, nx, z] of [[X0 - O, -1, EAVE - (O * (RIDGE - EAVE)) / (RX[1] - RX[0])], [X1 + O, 1, EAVE - (O * (RIDGE - EAVE)) / (RX[1] - RX[0])]] as [number, number, number][])
    face(m.roof, [[x, Y0 - O, z - 0.2], [x, Y1 + O, z - 0.2], [x, Y1 + O, z], [x, Y0 - O, z]], [nx, 0, 0])
  if (det) {
    // ridge vents
    for (const rx of [RX[1], RX[3]]) for (let k = 0; k < 6; k++) {
      const y = -20 + k * 8
      box(m.roof, rx - 0.6, rx + 0.6, y - 1.2, y + 1.2, RIDGE - 0.05, RIDGE + 0.6)
    }
    // panel seams on the long walls
    for (const [x, s] of [[X0, -1], [X1, 1]] as [number, number][]) for (let k = 1; k < 12; k++) {
      const y = Y0 + ((Y1 - Y0) * k) / 12
      box(m.wall, x + (s < 0 ? -0.1 : 0), x + (s < 0 ? 0 : 0.1), y - 0.08, y + 0.08, 5.0, EAVE - 0.05, 'tb')
    }
  }
  // lean-tos
  leanTo(m, X0, -39.5, -22, 17.5, 5.3, 4.0, det)
  leanTo(m, X1, 41.5, -19.5, 20.5, 5.1, 3.9, det)
  // the entrance awning on the north-east end
  {
    const xa = 10.5, xb = 23.5, y = Y1 + 0.25, d = 4.2, z0 = 7.8, z1 = 4.9
    face(m.white, [[xa, y, z0], [xb, y, z0], [xb, y + d, z1], [xa, y + d, z1]], [0, 0.4, 1])
    face(m.white, [[xa, y, z0 - 0.1], [xb, y, z0 - 0.1], [xb, y + d, z1 - 0.1], [xa, y + d, z1 - 0.1]], [0, -0.4, -1])
    for (const x of [xa, xb]) face(m.white, [[x, y, z0], [x, y + d, z1], [x, y + d, z1 - 0.9]], [x === xa ? -1 : 1, 0, 0])
    const yv = y + d
    if (det) {
      const n = 15
      for (let k = 0; k < n; k++) for (let r = 0; r < 1; r++) {
        const a = xa + ((xb - xa) * k) / n, b = xa + ((xb - xa) * (k + 1)) / n
        const zt = z1 - r * 0.9, zb = zt - 0.9
        face((k + r) % 2 ? m.white : m.red, [[a, yv + 0.02, zb], [b, yv + 0.02, zb], [b, yv + 0.02, zt], [a, yv + 0.02, zt]], [0, 1, 0])
      }
      for (const x of [xa + 0.3, xb - 0.3]) for (const t of [0.0]) box(m.white, x - 0.06, x + 0.06, yv - 0.4 - t, yv - 0.3 - t, 0, z1 - 0.2, 'tb')
      face(m.ent, [[xa + 1.5, Y1 + 0.3, 0], [xb - 1.5, Y1 + 0.3, 0], [xb - 1.5, Y1 + 0.3, 3.2], [xa + 1.5, Y1 + 0.3, 3.2]], [0, 1, 0])
    } else {
      // the awning's two front posts, so it never reads as floating
      for (const x of [xa + 0.3, xb - 0.3]) box(m.white, x - 0.1, x + 0.1, yv - 0.45, yv - 0.25, 0, z1 - 0.2, 'tb')
      face(m.red, [[xa, yv + 0.02, z1 - 0.9], [xb, yv + 0.02, z1 - 0.9], [xb, yv + 0.02, z1], [xa, yv + 0.02, z1]], [0, 1, 0])
      face(m.ent, [[xa + 1.5, Y1 + 0.3, 0], [xb - 1.5, Y1 + 0.3, 0], [xb - 1.5, Y1 + 0.3, 3.2], [xa + 1.5, Y1 + 0.3, 3.2]], [0, 1, 0])
    }
  }
  return m
}

const MAXH = RIDGE + (0.6)
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: { ...finish('hangar-cream', 0xe2d8bd), floodlight: (p: V3, n: V3) => (n[2] > 0.8 ? 0 : 0.35) } },
    { part: m.roof, material: { ...PALETTE.roof, color: 0xb9bbb8 } },
    { part: m.white, material: finish('lean-to-white', 0xefede7) },
    { part: m.red, material: finish('awning-red', 0xc23b32) },
    { part: m.win, material: PALETTE.window },
    { part: m.ent, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Hangar 37', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
