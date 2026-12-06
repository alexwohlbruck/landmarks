/**
 * Honolulu Museum of Art (the Honolulu Academy of Arts), 900 South
 * Beretania Street, Honolulu (Bertram Goodhue Associates / Hardie
 * Phillip, 1927) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-honolulu-museum-of-art.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 21.5: the building's own
 * grid, model +y about NNE (mauka, towards Kinau Street), +x about ESE.
 * The front, on Beretania Street, faces -y. Anchor = the middle of the
 * plan: -157.848514, 21.30419.
 *
 * What makes it recognisable: a low, white-plastered courtyard complex of
 * one-storey ranges under broad hipped roofs of weathered grey-brown
 * tile with deep eaves; on Beretania Street a long front range whose roof
 * sweeps down over an open lanai of square pale piers with the
 * name along the wall above them; inside, a string of courtyards.
 *
 * Evidence
 * - OSM: the multipolygon relation/14355002, outer way/62602962 and five
 *   courtyards, way/1078776873 to /1078776877, used as drawn (they fit the
 *   lidar within about 2 m).
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 1 m grid, read in the
 *   model frame. The ground rises from about 2.2 m over ground_min on the
 *   front lawn to 3.4 m in the courtyards and 4.5-5.5 m along the north
 *   side. The drawn terrain puts its lowest point under the plan at the
 *   south-east corner, the front lawn 1.3 m above that and the north side
 *   4.5-5.8 m above; y = 0 is that lowest point. Roof ridges, where trees don't
 *   cover them, 12.5-14.5 m over the front lawn (the 13 m west range
 *   peaks at 12.5 m); the big
 *   monkeypod trees in front and in the courtyards hide much of the rest.
 * - Estimated from the photos against those heights: the floor 1.2 m over
 *   the front lawn, the eaves 5.8 m above the floor (1.5 m higher on the
 *   north ranges, which stand on the rising ground), overhanging 0.8 m; the
 *   roofs hipped at about 34 degrees, as the LFL16 photo shows them, which
 *   with those eaves meets the lidar ridges within about 1 m; the front
 *   range's eave lower, on a lintel 3.6 m over the lanai floor; the lanai
 *   3.8 m deep with twelve piers about 1 m square; the lower,
 *   flatter roofs over the passage and the north-west galleries.
 * - Colours from the photos: white plaster, weathered grey-brown tile with a
 *   warm cast and paler ridge and hip rolls, pale stone paving, dark windows
 *   and lattice grilles.
 * - The courtyards (OSM ways) are paved at the drawn ground; the main
 *   courtyard's arcades and fountain follow the HABS courtyard photo.
 * - Two roofs the OSM plan implies but the earlier model missed: the
 *   gallery in the crook of the main courtyard's L and the entrance hall
 *   behind the lanai.
 *
 * Photos (all evidence):
 *  - SOUTHEAST (FRONT) ELEVATION - Academy of Fine Arts ... HABS
 *    HI,2-HONLU,2-1.tif, Historic American Buildings Survey, public domain
 *    https://commons.wikimedia.org/wiki/File:SOUTHEAST_(FRONT)_ELEVATION_-_Academy_of_Fine_Arts,_900_South_Beretania_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,2-1.tif
 *  - SOUTH END ELEVATION ... HABS HI,2-HONLU,2-3.tif, HABS, public domain
 *    https://commons.wikimedia.org/wiki/File:SOUTH_END_ELEVATION_-_Academy_of_Fine_Arts,_900_South_Beretania_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,2-3.tif
 *  - COURTYARD, SHOWING TILE ROOFS ... HABS HI,2-HONLU,2-8.tif, HABS,
 *    public domain
 *    https://commons.wikimedia.org/wiki/File:COURTYARD,_SHOWING_TILE_ROOFS_-_Academy_of_Fine_Arts,_900_South_Beretania_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,2-8.tif
 *  - Honolulu Academy of Arts.jpg, LFL16, CC BY-SA 2.0 (2007)
 *    https://commons.wikimedia.org/wiki/File:Honolulu_Academy_of_Arts.jpg
 *  - Honolulu Museum of Art - entrance veranda.JPG, Wmpearl, CC0 (2013)
 *    https://commons.wikimedia.org/wiki/File:Honolulu_Museum_of_Art_-_entrance_veranda.JPG
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0. The ground rises about 3 m from the front to the back, so
 * every wall runs down to y = 0 and the back walls stand in the slope.
 *
 * Low model: each range as a plastered block under its own hipped roof of
 * weathered tile at 34 degrees with deep eaves, lighter ridge and hip rolls
 * on every roof; a dark base course; sparse windows on the free outer walls
 * (about one per 11 m, most of the plaster blank); the courtyards paved;
 * the Beretania lanai: twelve square white piers framing eleven bays, the
 * central entrance bay wider with a step and the open stair hall behind,
 * the white lintel with a pale name band, the shaded back wall and ceiling
 * (which glow softly at night); the main courtyard's tiled lean-to arcades
 * on posts on three sides, their back walls in shade (also glowing), and
 * its round fountain.
 * Detail model adds: the name's letters, lattice grille panels and benches
 * in the lanai, lattice grilles between the windows, the windows' deep
 * plaster sills, closer arcade posts, the fountain's bowl.
 *
 * Left out: the later Luce Pavilion and the art school across the street,
 * the trees and planting.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'

const ID = 'hnl-honolulu-museum-of-art'
const ANCHOR: [number, number] = [21.30419, -157.848514]
const BEARING = 21.5

// y = 0 is the lowest drawn ground under the plan (the south-east corner);
// the front lawn is 1.3 m above it
const LAWN = 1.3, FLOOR = LAWN + 1.2, EAVE = FLOOR + 5.8, NORTH = EAVE + 1.5, OV = 0.8
// the roof pitch, from the LFL16 photo (m6): about 34 degrees
const PITCH = Math.tan((34 * Math.PI) / 180)
// ranges: x0, x1, y0, y1, eave, cap on the roof's rise
type R = [number, number, number, number, number, number]
const RANGES: R[] = [
  [-26, 20.7, -46.8, -36.7, EAVE - 1.2, 9], // front range, its roof swept down over the lanai
  [-53.6, -24.6, -36.8, -28, EAVE, 9], // south-west
  [20.7, 48.6, -34.9, -27.8, EAVE, 9], // south-east
  [-24.6, -7.7, -36.7, -17.3, EAVE, 9], // between the south courts
  [9.4, 28.3, -36.7, -17.4, EAVE, 9],
  [35.6, 48.6, -34.7, -17.5, EAVE, 9],
  [-53.6, -39.1, -36.8, -17.3, EAVE, 9],
  [-53.6, 48.6, -19.0, -7.0, EAVE, 9], // the long cross range
  [48.6, 63.5, -18.9, -1.9, EAVE, 9], // east block
  [-66.7, -53.6, -7.4, 27.2, EAVE, 9], // west range
  [-53.6, -24.1, -7.4, 14.0, EAVE - 0.8, 4], // north-west galleries, lower
  [-12.5, -8.5, -7.0, 8.0, FLOOR + 3.6, 1.6], // passage between the courts
  [-8.5, 13.6, -7.0, 1.1, EAVE, 9], // the gallery in the crook of the main courtyard's L
  [-7.7, 9.4, -36.7, -30.2, EAVE, 9], // the entrance hall behind the lanai
  [42.5, 49.2, -7.0, 16.0, EAVE, 9], // east strip
  [-36.4, -15.9, 8.0, 21.7, NORTH, 9], // the north ranges stand on the higher ground
  [-66.7, -36.4, 14.0, 27.4, NORTH, 9],
  [-15.9, 64.6, 8.0, 26.6, NORTH, 9], // north range
]
const LANAI = { x0: -26, x1: 20.7, y0: -46.8, y1: -43.0 }

type M = { wall: Part; roof: Part; cap: Part; glass: Part; shade: Part; pave: Part }

// courtyards: paving rectangles [x0, x1, y0, y1, top]; the top sits just over the drawn ground
const COURTS: [number, number, number, number, number][] = [
  [-8.5, 42.5, 1.1, 8.0, 4.3], // the main courtyard: its north strip
  [13.6, 42.5, -7.0, 1.1, 4.3], //   and its square, with the fountain
  [28.3, 35.6, -19.0, -17.5 - 10.3, 3.25],
  [-39.1, -24.6, -19.0, -28.0, 3.25],
  [-7.7, 9.4, -19.0, -30.2, 3.35],
  [-24.1, -12.5, -7.0, 8.0, 3.85],
]
const FOUNTAIN: [number, number] = [28, -2.5]

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') {
  if (!skip.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  if (!skip.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (!skip.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (!skip.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}
/** A ridge or hip roll: a low tent of width w along a roof line, standing h proud of it. */
function roll(p: Part, a: V3, b: V3, w = 0.55, h = 0.16) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, px = (-dy / l) * (w / 2), py = (dx / l) * (w / 2)
  // the roll's feet sit just under the roof planes, its crest h above the line
  const A0: V3 = [a[0] + px, a[1] + py, a[2] - 0.05], A1: V3 = [a[0] - px, a[1] - py, a[2] - 0.05], AT: V3 = [a[0], a[1], a[2] + h]
  const B0: V3 = [b[0] + px, b[1] + py, b[2] - 0.05], B1: V3 = [b[0] - px, b[1] - py, b[2] - 0.05], BT: V3 = [b[0], b[1], b[2] + h]
  face(p, [A0, B0, BT, AT], [px, py, 1])
  face(p, [A1, AT, BT, B1], [-px, -py, 1])
}
/** A hipped roof over x0..x1, y0..y1 from z (eaves) rising at PITCH, rise capped; rolls on its hips and ridge. */
function hip(m: M, x0: number, x1: number, y0: number, y1: number, z: number, cap: number) {
  const w = Math.min(x1 - x0, y1 - y0), h = Math.min((w / 2) * PITCH, cap), t = h / ((w / 2) * PITCH) // fraction of the half-width the slopes climb
  const along = x1 - x0 >= y1 - y0, inset = (w / 2) * t
  const A: V3 = [x0, y0, z], B: V3 = [x1, y0, z], C: V3 = [x1, y1, z], D: V3 = [x0, y1, z]
  if (t >= 0.999) {
    const R0: V3 = along ? [x0 + w / 2, (y0 + y1) / 2, z + h] : [(x0 + x1) / 2, y0 + w / 2, z + h]
    const R1: V3 = along ? [x1 - w / 2, (y0 + y1) / 2, z + h] : [(x0 + x1) / 2, y1 - w / 2, z + h]
    if (along) {
      face(m.roof, [A, B, R1, R0], [0, -1, 1]); face(m.roof, [C, D, R0, R1], [0, 1, 1])
      face(m.roof, [D, A, R0], [-1, 0, 1]); face(m.roof, [B, C, R1], [1, 0, 1])
      roll(m.cap, A, R0); roll(m.cap, D, R0); roll(m.cap, B, R1); roll(m.cap, C, R1)
    } else {
      face(m.roof, [B, C, R1, R0], [1, 0, 1]); face(m.roof, [D, A, R0, R1], [-1, 0, 1])
      face(m.roof, [A, B, R0], [0, -1, 1]); face(m.roof, [C, D, R1], [0, 1, 1])
      roll(m.cap, A, R0); roll(m.cap, B, R0); roll(m.cap, C, R1); roll(m.cap, D, R1)
    }
    if (Math.hypot(R1[0] - R0[0], R1[1] - R0[1]) > 0.1) roll(m.cap, R0, R1)
  } else {
    // the rise is capped: slopes stop at a flat top
    const T: V3[] = [[x0 + inset, y0 + inset, z + h], [x1 - inset, y0 + inset, z + h], [x1 - inset, y1 - inset, z + h], [x0 + inset, y1 - inset, z + h]]
    face(m.roof, [A, B, T[1], T[0]], [0, -1, 1]); face(m.roof, [B, C, T[2], T[1]], [1, 0, 1])
    face(m.roof, [C, D, T[3], T[2]], [0, 1, 1]); face(m.roof, [D, A, T[0], T[3]], [-1, 0, 1])
    face(m.roof, T, [0, 0, 1])
    roll(m.cap, A, T[0]); roll(m.cap, B, T[1]); roll(m.cap, C, T[2]); roll(m.cap, D, T[3])
  }
  // the eave soffit
  face(m.wall, [A, B, C, D], [0, 0, -1])
}
const inRect = (x: number, y: number, r: R) => x > r[0] && x < r[1] && y > r[2] && y < r[3]
/** Roughly the drawn ground under a wall, for the base course: it rises to the north and to the west. */
const ground = (x: number, y: number) => LAWN + 0.8 + Math.max(0, (y + 30) / 55) * 2.2 + Math.max(0, (-40 - x) / 27) * 1.2

function build(det: boolean): M {
  const m: M = { wall: new Part(), roof: new Part(), cap: new Part(), glass: new Part(), shade: new Part(), pave: new Part() }
  RANGES.forEach(([x0, x1, y0, y1, z, cap], i) => {
    const lanai = y0 === LANAI.y0
    box(m.wall, x0, x1, lanai ? LANAI.y1 : y0, y1, 0, z, lanai ? 'bts' : 'bt')
    // the back wall of the lanai, in deep shade (it glows softly at night)
    if (lanai) face(m.shade, [[x0, LANAI.y1, 0], [x1, LANAI.y1, 0], [x1, LANAI.y1, z], [x0, LANAI.y1, z]], [0, -1, 0])
    // each range's eave a little different, so overlapping roofs never share a plane
    hip(m, x0 - OV, x1 + OV, y0 - OV, y1 + OV, z - 0.2 - (i % 4) * 0.09, cap)
  })

  // ---- the front lanai: a stone floor and step, twelve square piers, the white lintel
  {
    const { x0, x1, y0, y1 } = LANAI, zl = EAVE - 2.0
    box(m.pave, x0, x1, y0, y1, 0, FLOOR, 'b')
    // piers: twelve, framing eleven bays, five each side of a wider central entrance bay
    const xc = (x0 + x1) / 2, cb = 6.4, side = (x1 - x0 - cb) / 2
    const piers: number[] = []
    for (let i = 0; i <= 5; i++) piers.push(x0 + (side * i) / 5, xc + cb / 2 + (side * i) / 5)
    for (const x of piers) {
      const wide = Math.abs(Math.abs(x - xc) - cb / 2) < 0.1 ? 0.7 : 0.5
      const px0 = Math.max(x0, x - wide), px1 = Math.min(x1, x + wide)
      box(m.wall, px0, px1, y0 + 0.05, y0 + 1.25, FLOOR, zl, 'bt')
    }
    // the lintel and its name band (a pale stone band, the letters dark in detail)
    box(m.wall, x0, x1, y0 + 0.05, y0 + 1.25, zl, EAVE - 1.4, 't')
    face(m.pave, [[xc - 11, y0 + 0.01, zl + 0.2], [xc + 11, y0 + 0.01, zl + 0.2], [xc + 11, y0 + 0.01, zl + 0.62], [xc - 11, y0 + 0.01, zl + 0.62]], [0, -1, 0])
    if (det) for (let x = xc - 10.3; x < xc + 10.2; x += 0.95) face(m.roof, [[x, y0 - 0.01, zl + 0.28], [x + 0.5, y0 - 0.01, zl + 0.28], [x + 0.5, y0 - 0.01, zl + 0.54], [x, y0 - 0.01, zl + 0.54]], [0, -1, 0])
    // the ceiling over the lanai, in shade, under the roof's soffit
    face(m.shade, [[x0, y0 + 1.25, zl], [x1, y0 + 1.25, zl], [x1, y1, zl], [x0, y1, zl]], [0, 0, -1])
    // closed ends of the lanai
    for (const x of [x0, x1]) face(m.wall, [[x, y0, FLOOR], [x, y1, FLOOR], [x, y1, zl], [x, y0, zl]], [x === x0 ? -1 : 1, 0, 0])
    // steps up to the central bay
    box(m.pave, xc - cb / 2, xc + cb / 2, y0 - 1.0, y0, 0, FLOOR - 0.2)
    // the entrance: the open stair hall behind the central bay, and doors either side
    face(m.glass, [[xc - 2.2, y1 - 0.04, FLOOR], [xc + 2.2, y1 - 0.04, FLOOR], [xc + 2.2, y1 - 0.04, FLOOR + 3.6], [xc - 2.2, y1 - 0.04, FLOOR + 3.6]], [0, -1, 0])
    if (det) {
      // lattice grille panels in the back wall: pale panels with a dark lattice
      for (const x of [x0 + 4.5, xc - 8.5, xc + 7.5, x1 - 5.5]) {
        face(m.wall, [[x, y1 - 0.03, FLOOR + 1.8], [x + 1.3, y1 - 0.03, FLOOR + 1.8], [x + 1.3, y1 - 0.03, FLOOR + 3.1], [x, y1 - 0.03, FLOOR + 3.1]], [0, -1, 0])
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
          const gx = x + 0.15 + i * 0.4, gz = FLOOR + 1.95 + j * 0.4
          face(m.roof, [[gx, y1 - 0.05, gz], [gx + 0.22, y1 - 0.05, gz], [gx + 0.22, y1 - 0.05, gz + 0.22], [gx, y1 - 0.05, gz + 0.22]], [0, -1, 0])
        }
      }
      // benches along the back wall
      for (const x of [x0 + 2, xc - 12, xc + 9, x1 - 4]) box(m.pave, x, x + 2.4, y1 - 0.6, y1 - 0.1, FLOOR, FLOOR + 0.45)
    }
  }

  // ---- courtyards: paving, the main court's tiled lean-to arcades and its round fountain
  for (const [x0, x1, ya, yb, top] of COURTS) face(m.pave, [[x0, Math.min(ya, yb), top], [x1, Math.min(ya, yb), top], [x1, Math.max(ya, yb), top], [x0, Math.max(ya, yb), top]], [0, 0, 1])
  {
    const zc = COURTS[0][4], d = 3.0, zt = EAVE - 1.4, zl = zc + 2.9
    // [axis of the wall, u0, u1 along it, the wall's coordinate, direction into the court]
    const arcades: ['x' | 'y', number, number, number, number][] = [['y', -8.5, 42.5, 8.0, -1], ['y', 13.6, 42.5, -7.0, 1], ['x', -7.0, 8.0, 42.5, -1]]
    const P = (ax: 'x' | 'y', u: number, w: number, z: number): V3 => (ax === 'y' ? [u, w, z] : [w, u, z])
    for (const [ax, u0, u1, w0, s] of arcades) {
      const w1 = w0 + s * d, nrm = (k: number, zz: number): V3 => (ax === 'y' ? [0, k, zz] : [k, 0, zz])
      face(m.roof, [P(ax, u0, w0, zt), P(ax, u1, w0, zt), P(ax, u1, w1, zl), P(ax, u0, w1, zl)], nrm(s, 1))
      face(m.shade, [P(ax, u0, w0, zt - 0.15), P(ax, u1, w0, zt - 0.15), P(ax, u1, w1, zl - 0.15), P(ax, u0, w1, zl - 0.15)], nrm(-s, -1))
      // the wall at the back of the arcade, in shade
      face(m.shade, [P(ax, u0, w0 + s * 0.03, zc), P(ax, u1, w0 + s * 0.03, zc), P(ax, u1, w0 + s * 0.03, zl), P(ax, u0, w0 + s * 0.03, zl)], nrm(s, 0))
      roll(m.cap, P(ax, u0, w1, zl), P(ax, u1, w1, zl), 0.4, 0.1)
      for (let u = u0 + 1.8; u < u1 - 0.5; u += det ? 3.0 : 4.5) {
        const c = P(ax, u, w1 - s * 0.25, 0)
        box(m.wall, c[0] - 0.22, c[0] + 0.22, c[1] - 0.22, c[1] + 0.22, zc, zl - 0.15, 'bt')
      }
    }
    // the fountain: a round basin with a low rim and a pedestal bowl
    const [fx, fy] = FOUNTAIN, n = det ? 16 : 10, ring = (r: number) => Array.from({ length: n }, (_, i) => [fx + r * Math.cos((2 * Math.PI * i) / n), fy + r * Math.sin((2 * Math.PI * i) / n)] as [number, number])
    const O = ring(2.2), I = ring(1.9)
    for (let i = 0; i < n; i++) {
      const a = O[i], b = O[(i + 1) % n], c = I[i], e = I[(i + 1) % n]
      face(m.wall, [[a[0], a[1], zc], [b[0], b[1], zc], [b[0], b[1], zc + 0.5], [a[0], a[1], zc + 0.5]], [a[0] + b[0] - 2 * fx, a[1] + b[1] - 2 * fy, 0])
      face(m.wall, [[a[0], a[1], zc + 0.5], [b[0], b[1], zc + 0.5], [e[0], e[1], zc + 0.5], [c[0], c[1], zc + 0.5]], [0, 0, 1])
      face(m.shade, [[fx, fy, zc + 0.35], [c[0], c[1], zc + 0.35], [e[0], e[1], zc + 0.35]], [0, 0, 1])
    }
    box(m.wall, fx - 0.3, fx + 0.3, fy - 0.3, fy + 0.3, zc + 0.35, zc + 1.2, 'b')
    if (det) box(m.wall, fx - 0.7, fx + 0.7, fy - 0.7, fy + 0.7, zc + 1.2, zc + 1.45, 'b')
  }

  // ---- walls: mostly blank white plaster, an occasional deep-set window or grille, a dark base course
  RANGES.forEach((r, i) => {
    const [x0, x1, y0, y1, z] = r
    if (z < EAVE - 1) return
    const others = RANGES.filter((_, j) => j !== i)
    const outside = (x: number, y: number) => !others.some((o) => inRect(x, y, o))
    const sides: [V3, V3, V3][] = [[[x0, y0, 0], [x1, y0, 0], [0, -1, 0]], [[x1, y1, 0], [x0, y1, 0], [0, 1, 0]], [[x1, y0, 0], [x1, y1, 0], [1, 0, 0]], [[x0, y1, 0], [x0, y0, 0], [-1, 0, 0]]]
    for (const [a, b, n] of sides) {
      if (y0 === LANAI.y0 && n[1] < 0) continue
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ex = (b[0] - a[0]) / L, ey = (b[1] - a[1]) / L
      const at = (u: number, o: number): [number, number] => [a[0] + ex * u + n[0] * o, a[1] + ey * u + n[1] * o]
      // base course, in runs where the wall stands free
      for (let u = 0; u < L - 0.01; u += 4) {
        const u1 = Math.min(L, u + 4), [mx, my] = at((u + u1) / 2, 0.6)
        if (!outside(mx, my)) continue
        const g = ground(mx, my), [p0x, p0y] = at(u, 0.04), [p1x, p1y] = at(u1, 0.04)
        face(m.roof, [[p0x, p0y, g - 0.4], [p1x, p1y, g - 0.4], [p1x, p1y, g + 0.45], [p0x, p0y, g + 0.45]], n)
      }
      // windows every 11 m or so, alternating with lattice grilles in detail
      let k = 0
      for (let u = 5; u < L - 3; u += 11, k++) {
        const [mx, my] = at(u, 0.6)
        if (!outside(mx, my)) continue
        const g = ground(mx, my), zb = g + 1.1, top = Math.min(z - 0.6, zb + 2.0)
        if (top - zb < 1.0) continue
        const [p0x, p0y] = at(u - 0.7, 0.04), [p1x, p1y] = at(u + 0.7, 0.04)
        if (k % 2 === 0 || !det) {
          face(m.glass, [[p0x, p0y, zb], [p1x, p1y, zb], [p1x, p1y, top], [p0x, p0y, top]], n)
          if (det) {
            // the deep reveal: plaster jambs and a sill standing out round the glass
            const [q0x, q0y] = at(u - 0.95, 0), [q1x, q1y] = at(u + 0.95, 0), [r0x, r0y] = at(u - 0.95, 0.3), [r1x, r1y] = at(u + 0.95, 0.3)
            face(m.wall, [[q0x, q0y, zb - 0.25], [q1x, q1y, zb - 0.25], [r1x, r1y, zb - 0.25], [r0x, r0y, zb - 0.25]], [0, 0, -1])
            face(m.wall, [[q0x, q0y, zb], [q1x, q1y, zb], [r1x, r1y, zb], [r0x, r0y, zb]], [0, 0, 1])
            face(m.wall, [[r0x, r0y, zb - 0.25], [r1x, r1y, zb - 0.25], [r1x, r1y, zb], [r0x, r0y, zb]], n)
          }
        } else {
          for (let ii = 0; ii < 3; ii++) for (let j = 0; j < 3; j++) {
            const [gx0, gy0] = at(u - 0.6 + ii * 0.42, 0.04), [gx1, gy1] = at(u - 0.6 + ii * 0.42 + 0.26, 0.04), gz = zb + 0.3 + j * 0.42
            face(m.roof, [[gx0, gy0, gz], [gx1, gy1, gz], [gx1, gy1, gz + 0.26], [gx0, gy0, gz + 0.26]], n)
          }
        }
      }
    }
  })
  return m
}

const MAXH = NORTH + 7
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: finish('plaster-white', 0xf2eee4) },
    { part: m.roof, material: finish('tile-weathered', 0x8d7a6b) },
    { part: m.cap, material: finish('tile-ridge', 0xc2b5a3) },
    { part: m.glass, material: PALETTE.window },
    { part: m.shade, material: windowVariant(2, 0x6c665d) },
    { part: m.pave, material: finish('stone-paving', 0xd8d0c0) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Honolulu Museum of Art', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
