/**
 * Woodward's Building (the 1903+ department store block at Hastings and
 * Abbott) and its "W" sign, Vancouver — procedural, CC0-1.0.
 * bun generators/van-woodwards.ts
 *
 * The restored heritage block on the corner: six storeys of red-brown brick
 * with paired dark-framed windows, a pale cornice and its corbel table; the
 * set-back storey on its roof; the tower box carrying the steel lattice
 * tower; and on top the big red "W" (a 2010 replica of the 1927 sign),
 * lit red at night. Only the heritage block: the 2010 Woodward's towers and
 * the rest of the redevelopment (way/139571559, 241745566, 360670337 …) are
 * separate buildings left to the map.
 *
 * Frame: x east, y north, z up, metres (bearing 0). Origin at the area
 * centroid of the OSM outline way/241745565 (lng -123.1073570,
 * lat 49.2823270); z = 0 the lowest ground, at
 * the Abbott Street (east) side (Mapterhorn: about 1.3 m higher on the west).
 *
 * Evidence
 *  - OSM: way/241745565 (building=yes, brick, height 24; the block at the
 *    north-west corner of Hastings and Abbott) and its parts way/363410808
 *    (24 m, the whole), way/360670340 (the set-back storey, 24–28),
 *    way/360670341 (the tower box, 28–38), way/363410806 (a 38–42 cap)
 *    and way/363410807 (the lattice tower, 42–51, pyramidal).
 *  - Heights: City of Vancouver building footprints 2009 (City 2009 lidar;
 *    Contains information licensed under the Open Government Licence –
 *    Vancouver), building 145980: the roof 24.3 m over a base of 7.27, the
 *    set-back storey to 28.6 (pitched). MEASURED. The tower box and lattice
 *    follow the OSM parts; the 2009 flight is from before the sign was
 *    reinstated; the lattice is drawn to 54 m, taller than the OSM part's 51,
 *    as photo 3 shows it 1.5 times the box. The W: 4.8 m tall, 6 m wide,
 *    its strokes 1.3 m, on a platform at 54 m,
 *    ESTIMATED from photos 2 and 3 against the tower box's 10 m.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    1. "Vancouver (BC, Canada), Woodward's 43 -- 2022 -- 1909.jpg", Dietmar
 *       Rabich, CC BY-SA 4.0: the heritage block's brick, windows, cornice.
 *    2. "Woodward's Building Sign Hastings St. Vancouver.jpg", Adam Jones, CC
 *       BY-SA 3.0: the W on its lattice tower and platform: the letter traced
 *       from it (a bold block W, the middle apex at 0.78 of the height, the
 *       outer strokes slanting in), its frame of bulbs.
 *    3. "Vancouver Woodward's 2005.jpg", Zhatt, public domain: the tower box
 *       and the lattice tower on the roof before the redevelopment.
 *  Elevation 0.
 *
 * Doubts: the tower box is drawn white as in photo 3 (2005); its present
 * finish is not photographed in an open photo; the window rhythm is
 * simplified to paired windows two storeys a panel; the W is drawn facing
 * Hastings Street (south) and is double-faced (the real sign turns).
 *
 * Night: the W is `neon-woodwards-red`; windows are `window`.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { prism } from './berlin-chancellery'
import { ccw, ringOffset, type XY } from './berlin-kit'
import { Pen, strokes } from './lettering'
import { box, beam, type Skin } from './sf-golden-gate-bridge'
import { PALETTE, finish } from './palette'

const OUTLINE: XY[] = [[-14.7, -16.2], [-2.2, -19.9], [4.2, -21.8], [14.8, 16.4], [8.4, 18.1], [-4.4, 21.5], [-10.0, 1.0]]
const SETBACK: XY[] = [[-4.4, 21.5], [8.4, 18.1], [3.8, 1.7], [1.2, -7.7], [-2.2, -19.9], [-14.7, -16.2], [-10.0, 1.0]]
const TOWER: XY[] = [[3.8, 1.7], [-6.0, 4.3], [-8.4, -5.1], [1.2, -7.7]]

const brick = new Part(), trim = new Part(), white = new Part(), steel = new Part(), win = new Part(), roofP = new Part(), neon = new Part()
const S: Skin = () => steel
const ROOF = 24.3
const ring = ccw(OUTLINE)
const walls = (p: Part, r: XY[], z0: number, z1: number) => {
  for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]) }
}
walls(brick, ring, 0, ROOF - 1.4)
// The pale cornice and its corbel band.
{ const o = ringOffset(ring, 0.5); walls(trim, ring, ROOF - 1.4, ROOF - 0.9); walls(trim, o, ROOF - 0.9, ROOF)
  for (let i = 0; i < ring.length; i++) { const j = (i + 1) % ring.length; trim.quad([ring[i][0], ring[i][1], ROOF - 0.9], [ring[j][0], ring[j][1], ROOF - 0.9], [o[j][0], o[j][1], ROOF - 0.9], [o[i][0], o[i][1], ROOF - 0.9]) }
  prism(roofP, roofP, o, ROOF - 0.02, ROOF) }
// Windows: paired windows per bay, panels of two storeys; shopfronts at the street.
for (let i = 0; i < ring.length; i++) {
  const a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 4) continue
  const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
  const P = (s: number, z: number): V3 => [a[0] + ux * s + uy * 0.05, a[1] + uy * s - ux * 0.05, z]
  const n = Math.max(1, Math.round(L / 4.4)), w = L / n
  for (let k = 0; k < n; k++) {
    const s0 = k * w + 1.1, s1 = (k + 1) * w - 1.1
    win.quad(P(s0, 0.6), P(s1, 0.6), P(s1, 3.8), P(s0, 3.8))
    for (const [z0, z1] of [[5.0, 11.4], [12.6, 19.0]]) win.quad(P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1))
    win.quad(P(s0, 20.0), P(s1, 20.0), P(s1, 22.2), P(s0, 22.2))
  }
}
// The set-back storey and the tower box.
prism(white, roofP, ringOffset(ccw(SETBACK), -1.2), ROOF, 28.4)
prism(white, roofP, TOWER, ROOF, 38.0)
prism(white, roofP, ringOffset(ccw(TOWER), -0.6), 38.0, 39.0)
{
  // Slit windows in the box (photo 3).
  const c = ccw(TOWER)
  for (let i = 0; i < c.length; i++) {
    const a = c[i], b = c[(i + 1) % c.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
    const P = (s: number, z: number): V3 => [a[0] + ux * s + uy * 0.05, a[1] + uy * s - ux * 0.05, z]
    for (const s of [L * 0.3, L * 0.7]) win.quad(P(s - 0.4, 31.0), P(s + 0.4, 31.0), P(s + 0.4, 36.5), P(s - 0.4, 36.5))
  }
}

// ---- The lattice tower, platform and the W ----------------------------------------------------
const TC: XY = [-2.35, -1.7], T0 = 39.0, T1 = 54.0, B0 = 2.4, B1 = 0.9
const leg = (sx: number, sy: number, z: number): V3 => {
  const h = B0 + ((B1 - B0) * (z - T0)) / (T1 - T0)
  return [TC[0] + sx * h, TC[1] + sy * h, z]
}
const corners: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
for (const [sx, sy] of corners) beam(S, leg(sx, sy, T0), leg(sx, sy, T1), 0.45, 0.45, [1, 0, 0])
const levels = [T0, 42, 45, 48, 51, T1]
for (let k = 0; k + 1 < levels.length; k++) for (let c = 0; c < 4; c++) {
  const [ax, ay] = corners[c], [bx, by] = corners[(c + 1) % 4]
  beam(S, leg(ax, ay, levels[k]), leg(bx, by, levels[k + 1]), 0.22, 0.22, [0, 0, 1])
  beam(S, leg(bx, by, levels[k]), leg(ax, ay, levels[k + 1]), 0.22, 0.22, [0, 0, 1])
  beam(S, leg(ax, ay, levels[k + 1]), leg(bx, by, levels[k + 1]), 0.25, 0.25, [0, 0, 1])
}
// The platform under the sign, with its rail.
box(S, TC[0] - 2.4, TC[0] + 2.4, TC[1] - 1.6, TC[1] + 1.6, T1, T1 + 0.25, { r: 0 })
// The W: a bold block letter traced from photo 2, cap height H, facing south (-y), lit both sides.
const H = 4.8, W = 6.0, SW = 1.3
const pen = new Pen()
pen.moveTo([0.0, 1]).lineTo([0.27, 0]).lineTo([0.5, 0.78]).lineTo([0.73, 0]).lineTo([1.0, 1])
const place = (u: number, v: number, w: number): V3 => [TC[0] - W / 2 + u * W, TC[1] + 0.2 - w * H, T1 + 0.6 + v * (H - 0.6)]
strokes(neon, pen.paths, { width: SW / H, depth: 0.12, place, back: true })
// The sign's back frame: two posts from the platform.
for (const u of [0.27, 0.73]) box(S, TC[0] - W / 2 + u * W - 0.15, TC[0] - W / 2 + u * W + 0.15, TC[1] + 0.35, TC[1] + 0.65, T1 + 0.25, T1 + 1.0, { r: 0 })

const parts = [
  { part: brick, material: finish('woodwards-brick', 0x9a5a4a) },
  { part: trim, material: PALETTE.trim },
  { part: white, material: finish('woodwards-white', 0xe8e5de) },
  { part: win, material: PALETTE.window },
  { part: neon, material: finish('neon-woodwards-red', 0xd8382e) },
  // The lattice steel is grey like the roofs; one material keeps the model to six.
  { part: merged(roofP, steel), material: PALETTE.roof },
]
function merged(...ps: Part[]) { const o = new Part(); for (const q of ps) for (const k of ['pos', 'nrm', 'uv'] as const) o[k].push(...q[k]); return o }
const tris = parts.reduce((s, p) => s + p.part.triangles, 0)
const glb = writeGlb("Woodward's Building", parts, { license: 'CC0-1.0', bearing: 0, elevation: 0 })
await Bun.write(new URL('../models/van-woodwards.glb', import.meta.url), glb)
console.log(`van-woodwards.glb: ${tris} triangles, ${glb.length} bytes`)
