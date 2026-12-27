/**
 * St. Mark's Episcopal Church, 220 N. 6th Street / 601 Grace Street, Wilmington,
 * North Carolina (Emerson & Fehmer of Boston, cornerstone 1871, consecrated
 * 18 June 1875, additions 1897): procedural, CC0-1.0. Low and detail GLBs.
 * bun generators/ilm-st-marks-episcopal-church.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 354.6 (every OSM
 * edge). The gabled front faces west on N. 6th Street, the tower stands at the
 * Grace Street corner. Origin -77.94208, 34.23921. Heights in the code are
 * NAVD88; A() takes off BASE. The lowest terrain under the footprint is 15.1, at
 * the south-east; the map's terrain is 0.3 lower than the lidar ground at the
 * front, so BASE is 15.4, which sets the doors on the ground the map draws.
 *
 * MEASURED, lidar (USGS 3DEP NC_HurFlo_NOAA_14_2020, public domain); ground at
 * the front 16.3: nave ridge 30.65 (slope 1.65, roof x -11.6 to 8.95), chancel
 * ridge 25.45 (slope 0.95), north transept ridge 26.2 (slope 1.3), flat north
 * wing 21.4, south wing falling from 21.1 to 20.1, a stack at 23.2, porch ridge
 * 21.15, tower cornice about 24.3, spire tip 33.1, top of the cross 34.3.
 * The lidar walls agree with OSM on the south, west and east. OSM draws the
 * nave's north wall about 2.3 m too far south and the transept's west wall
 * 4.9 m too far east; both follow the lidar and p1 here.
 * PUBLISHED: brick, nave 61 by 35 ft (18.6 x 10.7 m), eaves 20 ft
 * (https://ncarchitects.lib.ncsu.edu/people/P000297). Its ridge of 41 ft is
 * lower than the 14.4 m the lidar measures. The brick is stuccoed (p1 to p3).
 * PHOTO-SCALED, by solving p1's camera on lidar points (residual 0.3 to 0.5 m)
 * and from p2 and p3: every opening, the buttresses, the tower's octagon, its
 * cornice and buttresses, the porch front, the relief cross.
 * ESTIMATED: the south side (no photo) carries on the north side's lancets and
 * buttresses at their 3.6 m spacing; the tower's east belfry opening repeats
 * the three seen. The south wing, the east end and the north wing's east part
 * are plain, since no photo shows them.
 *
 * Photos (evidence, Wikimedia Commons, all by Farragutful, CC BY-SA 4.0,
 * 18 January 2020), "St. Mark's Episcopal Church - Wilmington, North Carolina NN.jpg":
 *  p1 https://commons.wikimedia.org/wiki/File:St._Mark%27s_Episcopal_Church_-_Wilmington,_North_Carolina_01.jpg (north-west)
 *  p2 https://commons.wikimedia.org/wiki/File:St._Mark%27s_Episcopal_Church_-_Wilmington,_North_Carolina_02.jpg (tower from the south-west)
 *  p3 https://commons.wikimedia.org/wiki/File:St._Mark%27s_Episcopal_Church_-_Wilmington,_North_Carolina_03.jpg (porch, west)
 *  p4 https://commons.wikimedia.org/wiki/File:St._Mark%27s_Episcopal_Church_-_Wilmington,_North_Carolina_04.jpg (plaque)
 * Aerial: USGS NAIP (public domain): brown shingles, white flat roofs.
 * The hall east of the church is a separate building and is not drawn.
 *
 * Left out: signs, the plaque, planting, downpipes, the low garden wall along
 * the pavement, leaded glazing. Night: only the windows are lit;
 * no night photo was found, so nothing is floodlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, arc, flatShape, extrudeShape, lathe } from './sea-tacoma-union-station'
import { box, panel } from './nash-tennessee-state-capitol'
import { prismX, prismY, roofX, roofY, beam } from './ral-holy-name-of-jesus-cathedral'
import { pointedShape } from './ral-first-baptist-church'
import { writeLod, slab } from './ilm-federal-courthouse'

const BASE = 15.4
const A = (navd: number) => navd - BASE

// nave (ridge along x)
const NY = -0.15, NHW = 5.35, NK = 1.65, NR = A(30.65), NX0 = -11.15, NX1 = 8.6
// chancel (ridge along x), north transept (ridge along y)
const CK = 0.95, CR = A(25.45), CHW = 4.1, X1 = 15.5
const TX = 3.8, THW = 4.05, TK = 1.3, TR = A(26.2), TY1 = 9.05
// flat wings
const WN = A(21.4), SX0 = 6.1, SY0 = -10.95
// tower
const OX = -10.45, OY = 6.63, AP = 1.45
// porch
const PX = -12.75, PHW = 1.7, PR = A(21.15), PK = 1.65
const G = A(16.35) // the ground at the west front

async function build(detail: boolean) {
  const stucco = new Part(), shingle = new Part(), red = new Part(), win = new Part(), white = new Part(), iron = new Part()
  const SEG = detail ? 6 : 4

  /** Shingles on red rake and eaves boards, both running past the walls. */
  const roof = (along: 'x' | 'y', a0: number, a1: number, c: number, hw: number, k: number, zr: number, ov: number, t: number) => {
    const f = along === 'x' ? roofX : roofY, q = 0.07
    f(red, a0 + q, a1 - q, c, hw, zr - 0.14 - k * hw, zr - 0.14, ov - q, t)
    f(shingle, a0, a1, c, hw, zr - k * hw, zr, ov, 0.16)
  }
  /** A pointed light in its red frame, over a red or stucco sill. */
  const lancet = (f: Face, s: number, w: number, z0: number, zs: number, k = 0.85, sill = red) => {
    const e = detail ? 0.09 : 0.13
    extrudeShape(red, f, pointedShape(s, w + 2 * e, z0 - 0.04, zs, k, SEG), 0, 0.04)
    flatShape(win, f, pointedShape(s, w, z0, zs, k, SEG), 0.08)
    slab(sill, f, s - w / 2 - 0.2, s + w / 2 + 0.2, z0 - 0.2, z0 - 0.04, 0, 0.14)
  }
  /**
   * A two-stage buttress on a face, its set-offs sloping back to the wall:
   * the profile (distance out, height) runs from the foot to the top.
   */
  const buttress = (f: Face, s: number, w: number, d1: number, z1: number, d2: number, z2: number, slope = 0.35, foot = 0) => {
    const T: XY = [-f.n[1], f.n[0]]
    const prof: XY[] = [[-0.1, foot], [d1, foot], [d1, z1], [d2, z1 + slope], [d2, z2], [0, z2 + slope], [-0.1, z2 + slope]]
    const at = (g: number, [d, z]: XY): V3 => [f.o[0] + T[0] * (s + (g * w) / 2) + f.n[0] * d, f.o[1] + T[1] * (s + (g * w) / 2) + f.n[1] * d, z]
    // the back is inside the wall and is not drawn
    for (let i = 1; i + 1 < prof.length; i++) stucco.quad(at(-1, prof[i]), at(1, prof[i]), at(1, prof[i + 1]), at(-1, prof[i + 1]))
    for (const g of [-1, 1]) {
      const quad = (a: XY, b: XY, c: XY, d: XY) => { const q = [a, b, c, d].map((p) => at(g, p)); g > 0 ? stucco.quad(q[0], q[3], q[2], q[1]) : stucco.quad(q[0], q[1], q[2], q[3]) }
      quad([-0.1, foot], [d1, foot], [d1, z1], [-0.1, z1])
      quad([-0.1, z1], [d1, z1], [d2, z1 + slope], [-0.1, z1 + slope])
      quad([-0.1, z1 + slope], [d2, z1 + slope], [d2, z2], [-0.1, z2])
      quad([-0.1, z2], [d2, z2], [0, z2 + slope], [-0.1, z2 + slope])
    }
  }

  // ============================================================ masses
  const gable = (hw: number, c: number, ridge: number, k: number): XY[] => [[c - hw, 0], [c + hw, 0], [c + hw, ridge - k * hw - 0.2], [c, ridge - 0.2], [c - hw, ridge - k * hw - 0.2]]
  prismX(stucco, NX0, NX1, gable(NHW, NY, NR, NK))
  prismX(stucco, NX1 - 0.3, X1, gable(CHW, -0.1, CR, CK))
  prismY(stucco, 3, TY1, gable(THW, TX, TR, TK))
  roof('x', -11.6, 8.95, NY, NHW, NK, NR, 0.75, 0.42)
  roof('x', NX1 - 0.3, X1 + 0.12, -0.1, CHW, CK, CR, 0.02, 0.2)
  roof('y', 2.5, TY1 + 0.42, TX, THW, TK, TR, 0.42, 0.36)
  if (detail) { // the pale metal ridge caps
    beam(white, [-11.55, NY, NR], [8.9, NY, NR], 0.1, -0.1, 0.06)
    beam(white, [TX, 2.2, TR], [TX, TY1 + 0.37, TR], 0.1, -0.1, 0.06)
  }
  // north wing: a flat white roof behind a stucco parapet
  const WX = TX + THW
  box(stucco, WX - 0.2, 3.6, X1, 9.3, 0, WN - 0.25, null)
  box(white, WX - 0.2, 3.6, X1 - 0.3, 9.0, WN - 0.3, WN - 0.12)
  box(stucco, WX - 0.2, 9.0, X1, 9.3, WN - 0.25, WN + 0.05)
  box(stucco, X1 - 0.3, 3.6, X1, 9.0, WN - 0.25, WN + 0.05)
  // south wing: a white roof falling to the south
  prismX(stucco, SX0, X1, [[-3.6, 0], [SY0, 0], [SY0, A(20.0)], [-3.6, A(21.05)]])
  prismX(white, SX0 - 0.1, X1 + 0.1, [[-3.6, A(21.05)], [SY0 - 0.12, A(19.98)], [SY0 - 0.12, A(20.12)], [-3.6, A(21.2)]])
  box(stucco, X1 - 0.65, -4.6, X1 - 0.05, -3.3, A(20.5), A(23.2))

  // ============================================================ west front
  const W: Face = { o: [NX0, NY, 0], n: [-1, 0] } // s runs south
  for (const g of [-1, 1]) {
    lancet(W, g * 3.05, 0.76, A(17.1), A(19.0))
    buttress(W, g * (NHW - 0.35), 0.62, 1.0, A(18.3), 0.55, A(20.0), 0.35)
  }
  extrudeShape(stucco, W, arc(0, A(26.55), 0.56, 0, 360, detail ? 16 : 10).slice(0, -1), 0, 0.05)
  flatShape(red, W, arc(0, A(26.55), 0.42, 0, 360, detail ? 16 : 10).slice(0, -1), 0.09)
  if (detail) for (const z of [-0.2, 0, 0.2]) panel(iron, W, 0, 2 * Math.sqrt(0.42 ** 2 - z * z) - 0.06, A(26.55) + z - 0.025, A(26.55) + z + 0.025, 0.11)

  // the gabled porch and its pair of red doors
  prismX(stucco, PX, NX0 + 0.1, gable(PHW, NY, PR, PK))
  roof('x', PX - 0.28, NX0 + 0.1, NY, PHW, PK, PR, 0.2, 0.34)
  const P: Face = { o: [PX, NY, 0], n: [-1, 0] }
  {
    const zs = A(18.0), w = 1.5
    if (detail) extrudeShape(stucco, P, pointedShape(0, w + 0.3, G, zs, 0.9, SEG), 0, 0.07)
    flatShape(red, P, pointedShape(0, w, G, zs, 0.9, SEG), detail ? 0.11 : 0.05)
    if (detail) {
      panel(iron, P, 0, 0.04, G + 0.05, zs + 0.95, 0.13)
      extrudeShape(red, P, [[-w / 2, zs], [w / 2, zs], [w / 2, zs + 0.09], [-w / 2, zs + 0.09]], 0.11, 0.18)
      for (const g of [-1, 1]) for (const [a, b] of [[0.2, 0.95], [1.1, 1.5]]) extrudeShape(red, P, [[g * 0.38 - 0.24, G + a], [g * 0.38 + 0.24, G + a], [g * 0.38 + 0.24, G + b], [g * 0.38 - 0.24, G + b]], 0.11, 0.15)
    }
    for (const g of [-1, 1]) { // small weathered buttresses at the porch corners
      const f: Face = { o: [PX + 0.3, NY + g * PHW, 0], n: [0, g] }
      buttress(f, 0, 0.55, 0.32, G + 0.75, 0.02, G + 1.06, 0.3)
    }
  }
  if (detail) {
    // the walk's low walls, the iron rail on the south one, and the lanterns
    for (const g of [-1, 1]) box(stucco, PX - 1.3, NY + g * 1.65 - 0.15, PX, NY + g * 1.65 + 0.15, 0, G + 0.42)
    const y = NY - 1.65
    for (const x of [PX - 1.2, PX - 0.65, PX - 0.1]) box(iron, x - 0.03, y - 0.03, x + 0.03, y + 0.03, G + 0.4, G + 0.95)
    beam(iron, [PX - 1.23, y, G + 0.92], [PX - 0.07, y, G + 0.92], 0.035, -0.03, 0.04)
    for (const g of [-1, 1]) slab(iron, P, g * 1.06 - 0.09, g * 1.06 + 0.09, A(18.35), A(18.75), 0, 0.22)
  }

  // ============================================================ nave sides
  const N: Face = { o: [0, NY + NHW, 0], n: [0, 1] } // s runs west
  const S: Face = { o: [0, NY - NHW, 0], n: [0, -1] } // s runs east
  for (const x of [-5.7, -2.1]) lancet(N, -x, 0.76, A(16.95), A(18.85))
  buttress(N, 3.75, 0.55, 0.85, A(17.9), 0.4, A(19.7), 0.35)
  for (const x of [-9.3, -5.7, -2.1, 1.5, 5.1]) lancet(S, x, 0.76, A(16.95), A(18.85))
  for (const x of [-7.5, -3.9, -0.3, 3.3]) buttress(S, x, 0.55, 0.85, A(17.9), 0.4, A(19.7), 0.35)

  // ============================================================ transept and north wing
  const T: Face = { o: [TX, TY1, 0], n: [0, 1] }
  lancet(T, 0, 1.6, A(16.85), A(18.5), 0.85)
  slab(stucco, T, -0.1, 0.1, A(21.9), A(23.65), 0, 0.13)
  slab(stucco, T, -0.5, 0.5, A(22.95), A(23.17), 0, 0.13)
  {
    const D: Face = { o: [TX - THW, 6.95, 0], n: [-1, 0] } // the vestry door
    slab(iron, D, -0.48, 0.48, A(16.0), A(18.1), 0, 0.05)
    slab(white, D, -0.4, 0.4, A(16.0), A(18.02), 0, 0.08)
    if (detail) for (const [a, b] of [[16.45, 17.1], [17.2, 17.9]]) panel(win, D, 0, 0.62, A(a), A(b), 0.1)
  }
  const NW: Face = { o: [0, 9.3, 0], n: [0, 1] }
  for (const x of [9.0, 12.0]) lancet(NW, -x, 0.46, A(16.7), A(18.45), 1.1)

  // ============================================================ tower
  const Q = 1 / Math.cos(Math.PI / 8)
  const oct = (ap: number, z: number): V3[] => arc(OX, OY, ap * Q, 22.5, 337.5, 7).map(([x, y]): V3 => [x, y, z])
  const face = (deg: number, ap = AP): Face => { const a = (deg * Math.PI) / 180, n: XY = [Math.cos(a), Math.sin(a)]; return { o: [OX + n[0] * ap, OY + n[1] * ap, 0], n } }
  prism(stucco, null, oct(AP, 0).map((p): XY => [p[0], p[1]]), 0, A(23.15), 0)
  // the cornice: a roll, a deep flare and a leaning fascia
  const cornice: XY[] = detail ? [[AP, 23.0], [1.53, 23.06], [1.55, 23.18], [1.48, 23.3], [1.82, 23.78], [1.74, 24.16]] : [[AP, 23.1], [1.82, 23.75], [1.74, 24.16]]
  stucco.loft(cornice.map(([r, z]) => oct(r, A(z))))
  // white metal: the skirt, then the spire
  white.loft([oct(1.66, A(24.12)), oct(1.8, A(24.16)), oct(1.8, A(24.24)), oct(0.98, A(24.75)), oct(0.09, A(33.1))])
  lathe(white, OX, OY, [[0, A(33.0)], [0.15, A(33.08)], [0.15, A(33.2)], [0, A(33.28)]], detail ? 8 : 6)
  const t = detail ? 0.05 : 0.08
  box(white, OX - t, OY - t, OX + t, OY + t, A(33.1), A(34.35))
  box(white, OX - t, OY - 0.48, OX + t, OY + 0.48, A(33.85) - t, A(33.85) + t)
  // louvred belfry openings on the four sides
  for (const deg of [0, 90, 180, 270]) {
    const f = face(deg), zs = A(22.15), z0 = A(21.1), w = 0.62
    flatShape(red, f, pointedShape(0, w, z0, zs, 1, SEG), 0.05)
    slab(stucco, f, -0.45, 0.45, z0 - 0.2, z0, 0, 0.13)
    if (detail) for (let i = 0; i < 7; i++) panel(iron, f, 0, w - 0.08, z0 + 0.09 + i * 0.15, z0 + 0.14 + i * 0.15, 0.07)
  }
  // the small triangular-headed light to Grace Street, the red door to 6th Street
  flatShape(win, face(90), [[-0.2, A(17.2)], [0.2, A(17.2)], [0.2, A(18.2)], [0, A(18.75)], [-0.2, A(18.2)]], 0.05)
  slab(stucco, face(90), -0.42, 0.42, A(16.95), A(17.12), 0, 0.13)
  flatShape(red, face(180), pointedShape(0, 0.9, G - 0.1, A(17.7), 1, SEG), 0.05)
  if (detail) {
    for (const s of [-0.2, 0.2]) extrudeShape(red, face(180), [[s - 0.13, G + 0.1], [s + 0.13, G + 0.1], [s + 0.13, A(17.35)], [s - 0.13, A(17.35)]], 0.05, 0.09)
    panel(iron, face(180), 0, 0.03, G, A(18.3), 0.07)
  }
  for (const deg of [45, 135]) buttress(face(deg), 0, 0.46, 0.72, A(18.85), 0.36, A(22.45), 0.3)

  await writeLod('ilm-st-marks-episcopal-church', "St. Mark's Episcopal Church", [
    { part: stucco, material: finish('st-marks-stucco', 0xded8ca) },
    { part: shingle, material: finish('st-marks-shingle', 0x7a5753) },
    { part: red, material: finish('st-marks-red', 0x96484b) },
    { part: win, material: PALETTE.window },
    { part: white, material: finish('st-marks-white', 0xf1efe9) },
    { part: iron, material: finish('st-marks-iron', 0x5c5557) },
  ], { bearing: 354.6, height: A(34.35), replaces: ['way/1489949595'] }, detail)
}

if (import.meta.main) { await build(false); await build(true) }
