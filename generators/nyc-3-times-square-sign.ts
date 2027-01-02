/**
 * The signs of 3 Times Square (the former Reuters, later Thomson Reuters,
 * building of 2001), on Seventh Avenue between 42nd and 43rd Streets, Times
 * Square, Manhattan, as in May 2026. Procedural, CC0-1.0.
 *   bun generators/nyc-3-times-square-sign.ts   (writes the low and the detail GLB)
 *
 * Signage only: replaces nothing. The building stays the map's OSM extrusion,
 * way/266034080 and its parts: the stone drum at 42nd Street way/1549214955
 * (radius 13.1 m, 37.5 m high), the stone front at 43rd Street
 * way/1549214951 (95.3 m) and the glass tower between.
 *
 * THE STATE. The model used to show only the drum, in its colours of 2021. The
 * newest open photo (t26, 18 May 2026) shows, from north to south:
 * - at 43rd Street the tall blade screen on the corner, a balcony under it, and
 *   one big screen folded round the corner in three faces, which has replaced
 *   the old Reuters screen and its row of small ones (u166, 2021);
 * - the building's name, 3 TIMES SQUARE, up a brushed metal pier beside the
 *   lobby (new: in u160, 2021, the pier was stone with a light in it);
 * - on the drum a printed board lit by lamps over a curved LED screen, Chase's
 *   letters and octagons over its windows (ck25, u74, t26) and the ring of
 *   street screens (ck25, August 2025).
 * No Reuters or Thomson Reuters name is left on this front in t26.
 *
 * Lettering: STYLE.md letters only famous signs. The exception the user asked
 * for in the sign sweep of December 2026: the building's own name, and in the
 * detail model the bank's name on the drum, there since 2004. Screens and the
 * printed board carry passing adverts and are plain blocks; the small signs
 * of AT&T and Touro University at the doors are left out.
 *
 * Frame: the origin is the centre of the drum's arc (-73.9870797,
 * 40.7563699), bearing 0: x east, y north, z up, metres; 0 is the street.
 *
 * Measured with a camera fit of t26 to the building (OSM corners, lidar
 * NY_NewYorkCity of 2014; residuals 1 to 9 px at 3840 px wide):
 * - the corner screen 6.7-34.8 m, faces 7.3, 8.7 and 7.3 m wide; the middle one
 *   looks to bearing 63, where OSM's corner looks to 75, so the screen is
 *   set 0.9 m further out to clear the map's corner;
 * - the blade 42.4 m to 95.5 m (lidar 95.5) and 5 m wide; Wikipedia gives 13 x
 *   169 ft (4.0 x 51.5 m); drawn 43.6-95.5 m and 4.6 m wide between the two;
 * - the balcony 36.5-38.4 m, its glass rail to 39.8 m;
 * - the name pier: 2.25 m wide, 16.0 m high, looking to bearing 58 (its top
 *   edge is level only then), the letters 0.74 m high from 2.9 to 15.0 m;
 * - the drum's LED screen 14.6-21.8 m in a cabinet from 13.5 m (12.0-21.6 with
 *   a ticker), the board 22.3-37.4 m, their north end at bearing 85 (92).
 * From ck25, scaled by the eye level: the street screens 3.0-5.1 m
 * (4.2-6.4), five in view, 33 degrees each; Chase's boards 27 degrees
 *   apart with letters 0.9 m high at 6.8 m, names and octagons in pairs.
 * Estimated: cabinet depths, the pier's depth (2.6 m; lidar shows about 3),
 * the drum signs' west end (as before), the number of lamps (one in 18
 * degrees; u74 shows seven or eight across the visible half).
 *
 * Bare metal: the name pier, `metal: 1`, brushed: c. 16 m of plain sheet that
 * shows soft vertical glints in t26. The cabinets are painted.
 * Night: the screens and the bank's signs glow (ck25: a blue drum, white
 * letters, blue octagons); the printed board is washed by its lamps. No open
 * night photo shows the name pier or the corner since 2022, so the name is
 * left unlit.
 *
 * Photos (EVIDENCE):
 * - t26 "3 Times Square (55283615431).jpg", Ajay Suresh, CC BY 4.0.
 *   https://commons.wikimedia.org/wiki/File:3_Times_Square_(55283615431).jpg
 * - ck25 "Chase Bank Times Square (August 2025).jpg", Busition, CC BY 4.0.
 *   https://commons.wikimedia.org/wiki/File:Chase_Bank_Times_Square_(August_2025).jpg
 * - u74, u85, u160, u166 "Times Sq Sep 2021 74.jpg" (85, 160, 166),
 *   Epicgenius, CC BY-SA 4.0.
 *   https://commons.wikimedia.org/wiki/File:Times_Sq_Sep_2021_74.jpg (etc.)
 *
 * Doubts: the pictures change, so the colours are stand-ins (blue on the drum in
 * ck25 and t26, pale on the corner in t26). The 43rd Street face of the corner
 * screen is seen only at a slant.
 */
import { Part, type V3 } from './mesh'
import { finish, FLOODLIGHT, PALETTE } from './palette'
import { Pen, strokes } from './lettering'
import { outlines, type Pt } from './outline-letters'
import { box, face, flat, on, save, screen, strut, wall, type Wall } from './nyc-two-times-square-signs'

const rad = (d: number) => (d * Math.PI) / 180
/** A point at bearing b (degrees), radius r, height z. */
const at = (b: number, r: number, z: number): V3 => [r * Math.sin(rad(b)), r * Math.cos(rad(b)), z]
const flat2 = (b: number, r: number): Pt => [r * Math.sin(rad(b)), r * Math.cos(rad(b))]
/** Points of an arc in plan from bearing b0 down to b1: left to right for a reader outside. */
const arcPath = (r: number, b0: number, b1: number, n: number): Pt[] => Array.from({ length: n + 1 }, (_, i) => flat2(b0 + ((b1 - b0) * i) / n, r))
/** The reader's wall touching the drum at bearing b. */
const tangent = (b: number, r: number): Wall => { const [x, y] = flat2(b, r), u: Pt = [-Math.cos(rad(b)), Math.sin(rad(b))]; return wall([x, y], [x + u[0], y + u[1]]) }

const RB = 13.65 // the cabinets' back: OSM's arc bulges up to 0.33 m past its fitted circle

/** Plain capitals one high, centre-lines (the pier's letters, t26). Width, then the strokes. */
const CAP: Record<string, [number, (p: Pen) => unknown]> = {
  3: [0.62, (p) => p.moveTo([0.04, 0.84]).cubicTo([0.18, 1.06], [0.58, 1.04], [0.58, 0.76], 5).cubicTo([0.58, 0.56], [0.4, 0.53], [0.24, 0.53], 4).cubicTo([0.44, 0.53], [0.62, 0.48], [0.62, 0.27], 4).cubicTo([0.62, -0.06], [0.14, -0.08], [0, 0.17], 5)],
  T: [0.62, (p) => { p.moveTo([0, 1]).lineTo([0.62, 1]); p.moveTo([0.31, 1]).lineTo([0.31, 0]) }],
  I: [0, (p) => p.moveTo([0, 0]).lineTo([0, 1])],
  M: [1.05, (p) => p.moveTo([0, 0]).lineTo([0.14, 1]).lineTo([0.525, 0.1]).lineTo([0.91, 1]).lineTo([1.05, 0])],
  E: [0.54, (p) => { p.moveTo([0.54, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.54, 0]); p.moveTo([0, 0.52]).lineTo([0.48, 0.52]) }],
  S: [0.62, (p) => p.moveTo([0.58, 0.82]).cubicTo([0.46, 1.08], [0.04, 1.08], [0.04, 0.75], 5).cubicTo([0.04, 0.45], [0.62, 0.56], [0.62, 0.26], 5).cubicTo([0.62, -0.08], [0.1, -0.08], [0, 0.18], 5)],
  Q: [1.05, (p) => { p.circle([0.51, 0.5], 0.51, 0.5, 14); p.moveTo([0.6, 0.26]).lineTo([1.02, -0.06]) }],
  U: [0.7, (p) => p.moveTo([0, 1]).lineTo([0, 0.35]).cubicTo([0, -0.12], [0.7, -0.12], [0.7, 0.35], 8).lineTo([0.7, 1])],
  A: [0.96, (p) => { p.moveTo([0, 0]).lineTo([0.48, 1]).lineTo([0.96, 0]); p.moveTo([0.17, 0.33]).lineTo([0.79, 0.33]) }],
  R: [0.62, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).cubicTo([0.66, 1], [0.66, 0.46], [0.3, 0.46], 6).lineTo([0, 0.46]); p.moveTo([0.3, 0.46]).lineTo([0.62, 0]) }],
}
/** The name up the pier: each letter's foot, measured on t26. */
const NAME: [string, number][] = [['3', 2.88], ['T', 4.4], ['I', 5.27], ['M', 5.74], ['E', 6.95], ['S', 7.76], ['S', 9.76], ['Q', 10.55], ['U', 11.7], ['A', 12.44], ['R', 13.58], ['E', 14.45]]
/** Chase's wide capitals, one high (ck25). */
const CHASE: [number, (p: Pen) => unknown][] = [
  [0, (p) => p.moveTo([1, 1]).lineTo([0.22, 1]).lineTo([0, 0.78]).lineTo([0, 0.22]).lineTo([0.22, 0]).lineTo([1, 0])],
  [1.42, (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([1, 0]).lineTo([1, 1]); p.moveTo([0, 0.5]).lineTo([1, 0.5]) }],
  [2.75, (p) => { p.moveTo([0, 0]).lineTo([0.56, 1]).lineTo([1.12, 0]); p.moveTo([0.26, 0.28]).lineTo([1, 0.28]) }],
  [4.2, (p) => p.moveTo([0.98, 1]).lineTo([0.15, 1]).lineTo([0, 0.85]).lineTo([0, 0.64]).lineTo([0.12, 0.52]).lineTo([0.86, 0.5]).lineTo([1, 0.36]).lineTo([1, 0.14]).lineTo([0.86, 0]).lineTo([0, 0])],
  [5.6, (p) => { p.moveTo([1, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([1, 0]); p.moveTo([0, 0.5]).lineTo([0.92, 0.5]) }],
]
/** The bank's octagon: four pieces turning round a square, one across. */
const OCTAGON: Pt[][] = [0, 1, 2, 3].map((k) => ([[-0.19, 0.5], [0.2, 0.5], [0.5, 0.2], [-0.19, 0.2]] as Pt[]).map(([x, y]) => { for (let i = 0; i < k; i++) [x, y] = [y, -x]; return [x, y] as Pt }))

export function build(det: boolean) {
  const frame = new Part(), blue = new Part(), sky = new Part(), vinyl = new Part(), pier = new Part(), pale = new Part()
  const lamp = new Part(), white = new Part(), glass = new Part()

  // ---- 43rd Street: the screen folded round the corner
  screen(sky, frame, [[31.34, 26.92], [34.9, 34.0], [31.2, 41.6], [23.6, 44.1]], [[29.55, 27.0], [33.45, 34.1], [32.2, 38.75], [23.1, 43.6]], 6.7, 34.8, 0.3)
  // the blade and, under it, the balcony, on one upright plane
  const c: Pt = [33.5, 38.1], u: Pt = [-0.447, 0.895], B = wall(c, [c[0] + u[0], c[1] + u[1]])
  flat(sky, frame, B, -2.3, 2.3, 43.6, 95.5, -1.5, 0, 0.18)
  box(pale, B, -1.95, 1.4, 36.5, 38.4, -1.4, -0.1, 'b')
  if (det) {
    box(glass, B, -1.9, 1.35, 38.4, 39.8, -0.25, -0.15)
    box(glass, B, -1.9, -1.8, 38.4, 39.8, -1.4, -0.25, 'fb'); box(glass, B, 1.25, 1.35, 38.4, 39.8, -1.4, -0.25, 'fb')
  }

  // ---- the name pier
  {
    const b = 58, p: Pt = [16.9, 3.3], P = wall(p, [p[0] - Math.cos(rad(b)), p[1] + Math.sin(rad(b))])
    box(pier, P, -1.125, 1.125, 0, 16, -2.6, 0, 'b')
    const H = 0.74
    for (const [ch, z] of NAME) {
      const [, draw] = CAP[ch], pen = new Pen()
      draw(pen)
      // the word reads upward: a letter's right is up, its head to the reader's left
      strokes(pale, pen.paths, { width: det ? 0.17 : 0.21, depth: 0.09 / H, flat: !det, place: (x, y, w) => on(P, 0.37 - y * H, z + 0.06 + x * H * 0.93, 0.04 + w * H) })
    }
    if (det) for (let z = 1.07; z < 16; z += 1.07) box(frame, P, -1.13, 1.13, z - 0.015, z + 0.015, -2.6, 0.012, 'btu') // the sheets' joints
  }

  // ---- the drum
  const n = det ? 30 : 18, W0 = 246, E0 = 85
  screen(blue, frame, arcPath(14.75, W0, E0, n), arcPath(RB, W0, E0, n), 13.5, 22.0, 0.2)
  { // the lip under the screen's picture is a metre deep, not a border
    const q = arcPath(14.79, W0, E0, n)
    for (let i = 0; i < n; i++) face(frame, [[...q[i], 13.5], [...q[i + 1], 13.5], [...q[i + 1], 14.6], [...q[i], 14.6]], at(W0 + ((E0 - W0) * (i + 0.5)) / n, 1, 0))
    for (let i = 0; i < n; i++) face(frame, [[...q[i], 14.6], [...q[i + 1], 14.6], [...flat2(W0 + ((E0 - W0) * (i + 1)) / n, 14.75), 14.6], [...flat2(W0 + ((E0 - W0) * i) / n, 14.75), 14.6]], [0, 0, 1])
  }
  screen(vinyl, frame, arcPath(14.1, W0, E0, n), arcPath(RB, W0, E0, n), 22.3, 37.4, 0.12)
  if (det) for (let i = 0; i < 9; i++) { // the lamps on their arms, turned up at the board
    const b = 93 + 18 * i, w = tangent(b, 0), p = (s: number, z: number, d: number) => on(w, s, z, d)
    strut(frame, p(0, 22.35, 14.1), p(0, 23.2, 15.5), 0.05)
    const lens: V3[] = [p(-0.45, 23.32, 15.75), p(0.45, 23.32, 15.75), p(0.45, 23.62, 15.4), p(-0.45, 23.62, 15.4)]
    const back = lens.map((q): V3 => { const [x, y] = flat2(b, 1); return [q[0] + 0.14 * x, q[1] + 0.14 * y, q[2] - 0.16] })
    const [ox, oy] = flat2(b, 1), up: V3 = [-ox, -oy, 1]
    face(lamp, lens, up)
    face(frame, back, [ox, oy, -1])
    for (let k = 0; k < 4; k++) { const j = (k + 1) % 4, m = lens.reduce((s, q) => [s[0] + q[0] / 4, s[1] + q[1] / 4, s[2] + q[2] / 4] as V3, [0, 0, 0] as V3); face(frame, [lens[k], lens[j], back[j], back[k]], [lens[k][0] + lens[j][0] - 2 * m[0], lens[k][1] + lens[j][1] - 2 * m[1], lens[k][2] + lens[j][2] - 2 * m[2]]) }
  }
  // the ring of street screens
  for (const [b0, b1] of [[246, 213.2], [212.8, 180.2], [179.8, 147.2], [146.8, 114]]) screen(sky, frame, arcPath(RB + 0.35, b0, b1, det ? 6 : 4), arcPath(RB, b0, b1, det ? 6 : 4), 2.95, 5.15, 0.1)
  // the bank's boards over the windows
  if (det) for (const [k, b] of [100, 127, 154, 181, 208, 235].entries()) {
    const w = tangent(b, 13.5), H = 0.86, name = k === 0 || k === 2 || k === 3
    box(frame, w, -2.6, 2.6, 6.45, 7.95, 0, 0.45, 'b')
    if (name) for (const [x, draw] of CHASE) {
      const pen = new Pen()
      draw(pen)
      strokes(white, pen.paths, { width: 0.22, depth: 0.12, place: (s, y, d) => on(w, -2.45 + (x + s) * 0.742, 6.77 + y * H, 0.46 + d) })
    } else outlines(blue, OCTAGON.map((r) => ({ ring: r })), { depth: 0.2, place: (s, y, d) => on(w, s * 1.7, 7.2 + y * 1.7, 0.46 + d) })
  }
  return { frame, blue, sky, vinyl, pier, pale, lamp, white, glass }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save('nyc-3-times-square-sign', '3 Times Square signs', det, [
    { part: m.blue, material: finish('neon-3ts-blue', 0x3a5bd8) },
    { part: m.sky, material: finish('neon-3ts-sky', 0xa9cde6) },
    { part: m.frame, material: finish('sign-frame', 0x4a4f57) },
    {
      part: m.vinyl,
      // printed vinyl, not a screen: unlit by name, washed by its lamps
      material: { ...finish('billboard-vinyl', 0xcfc6b6), floodlight: (p: V3, n: V3) => (Math.abs(n[2]) < 0.5 ? Math.max(0.35, 1 - 0.05 * (p[2] - 22.3)) : 0) },
    },
    { part: m.pier, material: finish('pier-steel', 0xc3c7cc, 0.42, 1) },
    { part: m.pale, material: finish('sign-white', 0xeef0ee) },
    { part: m.white, material: finish('neon-chase-white', 0xf3f5f7) },
    { part: m.lamp, material: FLOODLIGHT },
    { part: m.glass, material: PALETTE.glass },
  ], 0)
}
