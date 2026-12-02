/**
 * Washington Dulles International Airport (IAD): the 2007 Air Traffic
 * Control Tower (FAA, 99 m) on the south side of the midfield, with its
 * two-storey base building — procedural, CC0-1.0, no textures.
 *
 *   bun generators/dc-iad-control-tower.ts
 *
 * Not the 1962 Saarinen tower on the Main Terminal's airside block, which
 * is part of dc-iad-main-terminal.
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor = centroid of
 * the OSM tower outline way/1112600056 (-77.4487053, 38.9390913). y = 0 is
 * the ground at the base, 90.3 m NAVD88 (lidar ground; the site is flat
 * within 0.3 m).
 *
 * Identity (photos): a tall pale shaft, square at the foot and turning
 * octagonal as it rises, tapering slightly, then flaring into a wide octagonal
 * two-storey junction level with two bands of windows; a grey pyramidal
 * skirt steps in to the octagonal cab, its glass leaning out, and
 * a dark cab roof with antennas.
 *
 * Evidence
 * - OSM: way/1112600056 (the tower outline: an octagon 23 m across, the
 *   junction level), building:parts way/1112600059 (the shaft, a square set
 *   at 45 degrees, 8.8 m a side, height 80), way/1112600060 (80 to 92,
 *   pyramidal roof), way/1112600058 (the cab, an octagon 13 m across, 92 to
 *   99); way/1112600057 (the two-storey base building south of it).
 * - Lidar: USGS 3DEP VA_NorthernVA_1_B22 (2022), 0.5 m grid: the skirt's
 *   eave 87.5 at the octagon's edge rising to 90.0 at r = 4; cab roof eave
 *   95.9, its peak 99.8; base building roof 9.4. The shaft is hidden under
 *   the junction level in the lidar; its section is OSM's.
 * - Photos (Wikimedia Commons, EVIDENCE): Washington_IAD.jpg, Ad Meskens,
 *   CC BY-SA 3.0 (the whole tower from the south-west, far: shaft, the
 *   facet where the square foot turns octagonal, the junction level, cab);
 *   2017-12-23_11_12_56_View_up_towards_the_top_of_the_Air_Traffic_Control_
 *   Tower_at_Washington_Dulles_International_Airport.jpg and
 *   2017-12-23_11_13_16_Sign_and_flagpole_for_the_Air_Traffic_Control_Tower
 *   ...jpg, Famartin, CC BY-SA 4.0 (the shaft's panelled faces, the flare,
 *   the base building's dark sloped corner).
 * - Published: 325 ft (99 m), opened 2007 (FAA; Wikipedia, "Washington
 *   Dulles International Airport").
 * Base building walls dark charcoal (Famartin sign photo), a pale coping.
 * Estimated: the shaft's foot (13.6 m across, square) and taper, the height of
 *   the square-to-octagon facets (from 24 to 44 m, from the photo),
 *   the flare's start (66 m), the junction level's window band, the cab
 *   glass's lean.
 * Doubts: only one open photo shows the whole tower, from far; the north
 *   and east faces are assumed the same (the tower is symmetric in plan).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { type XY } from './clt-terminal'
import { solid, band, writeModel } from './dc-iad-main-terminal'

export const ANCHOR = { lng: -77.4487053, lat: 38.9390913 }
export const BEARING = 0

const MAT = {
  shaft: finish('iad-tower-panel', 0xcfc9bd),
  white: PALETTE.trim,
  dark: finish('iad-tower-dark', 0x5c6064),
  window: windowVariant(2, 0x5f7380),
  roof: PALETTE.roof,
}

/** An octagon of circumradius r at height z, first corner at angle a0 (radians), counter-clockwise. */
const oct = (r: number, z: number, a0: number, cx = 0, cy = 0): V3[] => Array.from({ length: 8 }, (_, i) => { const a = a0 + (i * Math.PI) / 4; return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3 })
/** The square foot drawn as an octagon with alternate corners on the square's edges, so it lofts into the octagon. */
const footSq = (h: number, z: number, a0: number): V3[] => Array.from({ length: 8 }, (_, i) => {
  const a = a0 + (i * Math.PI) / 4
  // corners at even i on the square's corners (r = h * sqrt2), odd i on its edge midpoints (r = h)
  const r = i % 2 === 0 ? h * Math.SQRT2 : h
  return [r * Math.cos(a), r * Math.sin(a), z] as V3
})

/** OSM outline angle: the junction octagon's first corner (way/1112600056) and the shaft square's corner (way/1112600059). */
const A_OCT = Math.atan2(-10.2, -6.2)
const A_SQ = Math.atan2(-6.3, -0.3)
const A_CAB = Math.atan2(-0.9, -6.5)

export function build(detail: boolean) {
  const P = { shaft: new Part(), white: new Part(), dark: new Part(), win: new Part(), roof: new Part() }
  // --- the shaft: square foot (corners on OSM's diamond), octagonal from a third up, flaring under the junction
  const foot = footSq(6.8, 0, A_SQ)
  const turn = oct(6.3 / Math.cos(Math.PI / 8), 44, A_SQ)
  const rings: V3[][] = [foot, footSq(6.6, 24, A_SQ), turn, oct(6.0 / Math.cos(Math.PI / 8), 66, A_SQ)]
  const nf = detail ? 4 : 2
  for (let i = 1; i <= nf; i++) { const t = i / nf; rings.push(oct(6.5 + 5.2 * t ** 1.3, 66 + 11 * t, A_SQ + (A_OCT - A_SQ) * t)) }
  P.shaft.loft(rings)
  // the panel joints on the shaft (detail): pale horizontal lines every 6 m
  if (detail) for (let z = 6; z < 66; z += 6) {
    const r = z < 14 ? 6.75 : z < 30 ? 6.6 - (0.2 * (z - 14)) / 16 : (6.4 - (0.4 * (z - 30)) / 36) / Math.cos(Math.PI / 8) * Math.cos(Math.PI / 8)
    const ring = z < 30 ? footSq(r + 0.05, z, A_SQ) : oct(r / Math.cos(Math.PI / 8) + 0.05, z, A_SQ)
    P.white.loft([ring, ring.map(([x, y]) => [x, y, z + 0.25] as V3)])
  }
  // --- the junction level: a white octagonal drum with a window band
  const R = 11.75
  P.white.loft([oct(R, 77, A_OCT), oct(R, 86.6, A_OCT)])
  P.white.cap(oct(R, 77, A_OCT), false)
  const o = oct(R + 0.05, 0, A_OCT)
  for (let i = 0; i < 8; i++) { const a = o[i], b = o[(i + 1) % 8]; band(P.win, [a[0], a[1]], [b[0], b[1]], 83.2, 85.6, { bay: detail ? 3 : 20, gap: 0.3, out: 0.02 }); band(P.win, [a[0], a[1]], [b[0], b[1]], 78.6, 79.8, { bay: detail ? 3 : 20, gap: 0.3, out: 0.02 }) }
  // the dark pyramidal skirt from the eave in to the cab
  P.roof.loft([oct(R + 0.6, 86.6, A_OCT), oct(R + 0.6, 87.5, A_OCT), oct(6.2, 89.6, A_OCT)])
  P.roof.cap(oct(R + 0.6, 86.6, A_OCT), false)
  // --- the cab: a short dark plinth, glass leaning out, the dark roof
  P.dark.loft([oct(6.0, 89.6, A_CAB), oct(6.0, 90.4, A_CAB)])
  P.win.loft([oct(6.0, 90.4, A_CAB), oct(6.9, 95.6, A_CAB)])
  P.dark.loft([oct(7.2, 95.6, A_CAB), oct(7.2, 96.2, A_CAB), oct(2.2, 98.4, A_CAB)])
  P.dark.cap(oct(7.2, 95.6, A_CAB), false)
  P.dark.cap(oct(2.2, 98.4, A_CAB), true)
  // antennas on the roof
  for (const [x, y] of [[1.2, 0.6], [-1.0, -0.8]] as XY[]) solid(P.dark, P.dark, [[x - 0.15, y - 0.15], [x + 0.15, y - 0.15], [x + 0.15, y + 0.15], [x - 0.15, y + 0.15]], 98.3, 99.8)
  // --- the base building (way/1112600057), two storeys, lidar 9.4
  const base: XY[] = [[-13.4, -12.7], [-13.8, -53.4], [5.3, -53.7], [5.7, -13.0]]
  solid(P.dark, P.roof, base, 0, 9.4) // dark charcoal cladding (Famartin's sign photo)
  for (let i = 0; i < 4; i++) { const a = base[i], b = base[(i + 1) % 4]; band(P.white, a, b, 8.4, 9.4, { bay: 99, gap: 0, out: 0.03 }); band(P.win, a, b, 5.0, 7.4, { bay: detail ? 4 : 9, gap: 1.0 }) }
  return [
    { part: P.shaft, material: MAT.shaft },
    { part: P.white, material: MAT.white },
    { part: P.dark, material: MAT.dark },
    { part: P.win, material: MAT.window },
    { part: P.roof, material: MAT.roof },
  ]
}

if (import.meta.main) {
  await writeModel('dc-iad-control-tower.glb', 'Washington Dulles Air Traffic Control Tower', build(false), { bearing: BEARING, height: 99.8, maxTris: 5000, maxBytes: 250_000 })
}
