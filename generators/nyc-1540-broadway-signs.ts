/**
 * The signs of 1540 Broadway (the former Bertelsmann Building), Times Square:
 * the screens round the base between 45th and 46th Streets, the letters
 * 1540 BROADWAY on their rail, the boards on the podium's roof and the Disney
 * store's name. Procedural, CC0-1.0.
 *   bun generators/nyc-1540-broadway-signs.ts   (writes the low and the detail GLB)
 *
 * Signage only: replaces nothing. The host stays the map's OSM extrusion,
 * way/137716320, whose podium way/259064345 is 20 m high.
 *
 * Lettering: the exception the user asked for in the sign sweep of December
 * 2026. 1540 BROADWAY has stood on the rail between its two stars since
 * before 2014; the Disney store has been here since 2010. The screens show
 * passing pictures and stay plain blocks. Virgin and Forever 21 are gone; the
 * corner shop was fitting out for Pop Mart in May 2026 and is left blank.
 *
 * Map frame: x east, y north, z up, metres, turned by the bearing, 28.36: +y
 * runs north along Broadway. The origin (-73.9851818, 40.7581793) is the
 * middle of the Broadway front on the ground: x = 0 from y = -27.19 (45th
 * Street) to 27.19 (46th Street).
 *
 * Measured in 2026 with a camera fit of b1 (about 8 px rms), tied to OSM and
 * to the 2014 lidar's tops of the roof boards (old values in brackets):
 * - the band of screens is 11 m high (10) and runs 36 m along 45th Street
 *   (28); its two Broadway screens part at y = -15 (-1.6);
 * - the letters are 2.1 m high (2.4) at an even pitch of 3.5 m from y = 19.9
 *   to -18.6, between two stars at the ends of the rail (the old model spread
 *   them over the whole front and had no stars);
 * - the north board spans y = -0.8 to 20.7 (-2 to 18) and 22.0 to 34.4 m; it
 *   comes out at the 41 by 72 ft Wikipedia gives for the 2013 LED sign;
 * - the corner board spans y = -24.3 to -8.4 (-23.5 to -9), top 36.7 m, with
 *   a rounded corner and a dark side of 9.4 m to 45th Street.
 * - the store's name is 8.6 m wide, its top 7.3 m up.
 * Lidar: USGS 3DEP NY_NewYorkCity (flown 2014): board tops 34.5 and 36.6 m,
 * podium roof 18.3 m. The map's podium is 20 m, so the band keeps the first
 * model's top of 19.6 m (18 to 19 in the fits) and the letters clear the roof.
 * Estimated: cabinet depths, the corner board's foot (hidden by the rail),
 * the trusses behind the north board.
 *
 * Photos (EVIDENCE):
 * - b1 "1540 Broadway (55284019625).jpg", Ajay Suresh, CC BY 4.0, 18 May
 *   2026: https://commons.wikimedia.org/wiki/File:1540_Broadway_(55284019625).jpg
 * - n1 "Times Square, NYC at night - August 2025.jpg", Nielsoncaetanosalmeron,
 *   CC BY 4.0: from the north; both stars, the letters lit.
 *   https://commons.wikimedia.org/wiki/File:Times_Square,_NYC_at_night_-_August_2025.jpg
 * - d1 "Disney Store Times Square NYC.jpg", Nielsoncaetanosalmeron, CC BY 4.0,
 *   May 2026: the store's name, rectified and traced.
 *   https://commons.wikimedia.org/wiki/File:Disney_Store_Times_Square_NYC.jpg
 * - q6 "Times Square - New York, NY, USA - August 2015 05.jpg", Giorgio
 *   Galeotti, CC BY 4.0: the letterforms.
 *   https://commons.wikimedia.org/wiki/File:Times_Square_-_New_York,_NY,_USA_-_August_2015_05.jpg
 * - q3 "1540 Broadway (15747989925).jpg", Phil Dolby, CC BY 2.0, 2014.
 *   https://commons.wikimedia.org/wiki/File:1540_Broadway_(15747989925).jpg
 * - d33 "Times Sq Dec 2021 33.jpg", Epicgenius, CC BY-SA 4.0.
 *   https://commons.wikimedia.org/wiki/File:Times_Sq_Dec_2021_33.jpg
 *
 * Night: the screens, letters, stars and store name glow; the corner board's
 * side and all the steel stay dark (n1). The letters' faces are LEDs that run
 * through red, white and blue patterns (b1, n1); white is drawn.
 * Doubts: the pictures change, so the colour blocks are stand-ins.
 */
import { Part, type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'
import { Pen, strokes } from './lettering'
import { outlines, type Glyph } from './outline-letters'
import { box, face, on, save, screen, strut, wall } from './nyc-two-times-square-signs'
import { rounded, wrap } from './nyc-tsx-broadway-screen'

type P2 = [number, number]

/** The host outline in this frame (way/137716320). */
const HOST: P2[] = [[-0.01, 27.19], [0, -27.19], [56.47, -26.94], [56.29, -18.75], [56.29, -17.7], [56.32, -12.74], [56.41, 2.72], [67.37, 2.75], [67.41, 26.55], [67.34, 33.37], [63.02, 33.35], [31.54, 33.25], [31.54, 27.32]]
/** Broadway, read from the north; s = 27.19 - y. */
const BWAY = wall([0, 27.19], [0, -27.19]), sy = (y: number) => 27.19 - y

// ------------------------------------------------------------ the letters
// 1540 BROADWAY: cap height 1, centre-lines 0.1-0.9, u right.
const GLYPH: Record<string, [number, (p: Pen) => void]> = {
  '1': [0.62, (p) => p.moveTo([0.16, 0.7]).lineTo([0.44, 0.9]).lineTo([0.44, 0.1])],
  '5': [0.78, (p) => p.moveTo([0.68, 0.9]).lineTo([0.16, 0.9]).lineTo([0.13, 0.55])
    .cubicTo([0.3, 0.64], [0.7, 0.66], [0.7, 0.34], 6).cubicTo([0.7, 0.02], [0.24, 0.02], [0.1, 0.2], 6)],
  '4': [0.82, (p) => { p.moveTo([0.58, 0.1]).lineTo([0.58, 0.9]).lineTo([0.08, 0.32]).lineTo([0.76, 0.32]) }],
  '0': [0.76, (p) => p.circle([0.38, 0.5], 0.28, 0.4, 14)],
  'B': [0.82, (p) => {
    p.moveTo([0.12, 0.1]).lineTo([0.12, 0.9]).lineTo([0.44, 0.9]).cubicTo([0.68, 0.9], [0.68, 0.52], [0.44, 0.52], 5).lineTo([0.12, 0.52])
    p.moveTo([0.44, 0.52]).cubicTo([0.74, 0.52], [0.74, 0.1], [0.44, 0.1], 5).lineTo([0.12, 0.1])
  }],
  'R': [0.82, (p) => {
    p.moveTo([0.12, 0.1]).lineTo([0.12, 0.9]).lineTo([0.44, 0.9]).cubicTo([0.7, 0.9], [0.7, 0.5], [0.44, 0.5], 5).lineTo([0.12, 0.5])
    p.moveTo([0.42, 0.5]).lineTo([0.7, 0.1])
  }],
  'O': [0.86, (p) => p.circle([0.43, 0.5], 0.32, 0.4, 16)],
  'A': [0.88, (p) => { p.moveTo([0.08, 0.1]).lineTo([0.44, 0.9]).lineTo([0.8, 0.1]); p.moveTo([0.22, 0.36]).lineTo([0.66, 0.36]) }],
  'D': [0.86, (p) => p.moveTo([0.12, 0.9]).lineTo([0.38, 0.9]).cubicTo([0.82, 0.9], [0.82, 0.1], [0.38, 0.1], 7).lineTo([0.12, 0.1]).lineTo([0.12, 0.9])],
  'W': [1.2, (p) => p.moveTo([0.06, 0.9]).lineTo([0.32, 0.1]).lineTo([0.6, 0.78]).lineTo([0.88, 0.1]).lineTo([1.14, 0.9])],
  'Y': [0.86, (p) => { p.moveTo([0.08, 0.9]).lineTo([0.43, 0.48]).lineTo([0.78, 0.9]); p.moveTo([0.43, 0.48]).lineTo([0.43, 0.1]) }],
}
/** The Disney script, in metres on the shopfront (d1, rectified on its glazing bars). */
const DISNEY: Glyph[] = [
  {ring: [[0.76, 3.5], [1.23, 3.48], [1.99, 3.27], [2.6, 2.94], [3.19, 2.43], [3.47, 2.07], [3.65, 1.6], [3.65, 1.39], [3.6, 1.2], [3.43, 0.9], [3.31, 0.77], [3.01, 0.59], [2.68, 0.48], [2.19, 0.46], [1.81, 0.51], [1.74, 0.34], [1.54, 0.36], [1.45, 0.66], [0.92, 1.11], [0.73, 1.37], [0.68, 1.57], [0.8, 1.73], [0.94, 1.82], [1.49, 1.99], [1.53, 2.4], [1.6, 2.66], [1.76, 2.43], [1.79, 2.02], [2.18, 1.98], [2.51, 1.9], [2.71, 1.78], [2.85, 1.57], [2.77, 1.37], [2.65, 1.26], [2.56, 1.25], [2.44, 1.31], [2.58, 1.48], [2.49, 1.56], [2.1, 1.67], [1.79, 1.69], [1.77, 1.27], [1.8, 0.81], [2.02, 0.74], [2.36, 0.74], [2.71, 0.81], [2.94, 0.91], [3.15, 1.08], [3.25, 1.25], [3.29, 1.44], [3.27, 1.69], [3.12, 2.06], [2.89, 2.34], [2.58, 2.62], [2.02, 2.97], [1.42, 3.17], [0.95, 3.25], [0.47, 3.25], [0.34, 3.19], [0.44, 3.12], [0.45, 3.06], [0.25, 3.09], [0.22, 3.19], [0.31, 3.36], [0.51, 3.46]], holes: [[[1.4, 1.68], [0.96, 1.62], [0.82, 1.56], [0.78, 1.46], [0.85, 1.33], [1.1, 1.11], [1.42, 0.94], [1.46, 0.99], [1.48, 1.67]]]},
  {ring: [[4.07, 3.18], [4.23, 3.18], [4.38, 3.13], [4.48, 3.02], [4.66, 2.93], [4.72, 2.83], [4.71, 2.77], [4.51, 2.43], [4.3, 2.27], [4.04, 2.17], [3.79, 2.2], [3.69, 2.12], [3.62, 2.21], [3.58, 2.36], [3.5, 2.52], [3.52, 2.71], [3.71, 2.99], [3.87, 3.1]], holes: [[[3.92, 2.9], [3.72, 2.74], [3.68, 2.57], [3.96, 2.89]], [[4.41, 2.87], [4.17, 2.76], [3.96, 2.55], [3.89, 2.41], [4.05, 2.41], [4.26, 2.47], [4.41, 2.56], [4.52, 2.72], [4.5, 2.85]]]},
  {ring: [[3.86, 1.94], [3.99, 1.91], [4.06, 1.81], [4.13, 0.7], [4.08, 0.62], [4.01, 0.59], [3.85, 0.63], [3.77, 0.84], [3.78, 1.27]]},
  {ring: [[4.88, 1.98], [5.28, 1.94], [5.41, 1.88], [5.38, 1.79], [5.33, 1.76], [4.65, 1.69], [4.39, 1.61], [4.61, 1.53], [5.17, 1.45], [5.38, 1.27], [5.42, 1.02], [5.35, 0.85], [5.17, 0.71], [4.93, 0.66], [4.7, 0.69], [4.43, 0.82], [4.31, 0.96], [4.28, 1.03], [4.3, 1.18], [4.43, 1.28], [4.59, 1.3], [4.84, 1.26], [5.01, 1.2], [5.08, 1.15], [5.07, 1.12], [4.91, 1.04], [4.5, 1.15], [4.39, 1.12], [4.37, 1.02], [4.41, 0.98], [4.69, 0.94], [5.15, 1.07], [5.21, 1.13], [5.2, 1.21], [5.09, 1.28], [4.94, 1.33], [4.29, 1.4], [4.2, 1.49], [4.18, 1.57], [4.22, 1.74], [4.37, 1.87], [4.55, 1.94]]},
  {ring: [[6.09, 2.15], [6.24, 2.08], [6.31, 1.93], [6.34, 1.94], [6.34, 1.89], [6.38, 1.87], [6.46, 1.67], [6.53, 1.36], [6.54, 1.11], [6.48, 0.88], [6.34, 0.7], [6.24, 0.67], [6.17, 0.71], [6.05, 0.85], [5.8, 1.38], [5.75, 1.42], [5.69, 0.71], [5.64, 0.62], [5.55, 0.61], [5.46, 0.77], [5.46, 1.07], [5.51, 1.5], [5.65, 1.85], [5.72, 1.86], [5.79, 1.79], [6.23, 1.08], [6.26, 1.09], [6.24, 1.51], [6.06, 2.07]]},
  {ring: [[7.15, 1.93], [7.37, 1.93], [7.48, 1.87], [7.5, 1.88], [7.49, 1.84], [7.58, 1.72], [7.45, 1.64], [7.03, 1.59], [7.03, 1.42], [7.35, 1.4], [7.4, 1.35], [7.41, 1.25], [7.38, 1.2], [7.31, 1.18], [6.94, 1.17], [6.87, 0.91], [7.36, 0.96], [7.48, 0.84], [7.42, 0.76], [7.16, 0.58], [6.98, 0.52], [6.82, 0.52], [6.67, 0.6], [6.58, 0.81], [6.64, 1.16], [6.63, 1.34], [6.66, 1.4], [6.73, 1.43], [6.8, 1.61], [6.63, 1.76], [6.62, 1.84]]},
  {ring: [[7.97, 1.98], [8.03, 1.95], [8.05, 1.8], [7.89, 1.48], [7.83, 1.03], [7.88, 1.0], [7.98, 1.3], [8.25, 1.68], [8.45, 1.83], [8.6, 1.78], [8.73, 1.6], [8.77, 1.4], [8.75, 1.2], [8.63, 0.96], [8.44, 0.74], [8.23, 0.61], [7.95, 0.55], [7.9, 0.5], [7.64, -0.57], [7.55, -0.51], [7.46, -0.37], [7.46, -0.08], [7.52, 0.2], [7.6, 0.45], [7.67, 0.8], [7.64, 1.0], [7.67, 1.42], [7.82, 1.8]], holes: [[[8.53, 1.56], [8.32, 1.38], [8.13, 1.1], [8.07, 0.9], [8.38, 1.0], [8.55, 1.19], [8.61, 1.36], [8.57, 1.53]]]},
] as Glyph[]
const STARS = [26.4, -26.3]
/** Where each letter's middle stands on Broadway: one even pitch, with no gap for the space (b1, n1). */
const SPOTS = [...'1540BROADWAY'].map((ch, i): [string, number] => [ch, 19.9 - 3.5 * i])

function build(det: boolean) {
  const frame = new Part(), white = new Part(), amber = new Part(), blue = new Part(), teal = new Part(), red = new Part()
  const steel = new Part(), light = new Part()

  // ---- the band of screens, round the 45th Street corner
  const Z0 = 8.6, Z1 = 19.6, X = -1.3
  const line = rounded([[X, 27], [X, -28.49], [36, -28.33]], 1, 0.6, det ? 5 : 3)
  wrap(frame, line, HOST, Z0, Z1, [[amber, 0, 41.9], [white, 42.2, 99]], { b: 0.25, deep: 1 })
  // the dark clad piers of the corner and the north end, and the office entrance's canopy
  box(frame, BWAY, sy(-24.2), sy(-27.9), 0, Z0, 0.05, 0.7, 'bu')
  box(frame, wall([-0.7, -27.19], [10, -27.14]), 0.0, 4.2, 0, Z0, 0.05, 0.7, 'bul')
  box(frame, BWAY, sy(27.1), sy(25.2), 0, Z0, 0.05, 0.7, 'bu')
  box(det ? steel : frame, BWAY, sy(3.5), sy(-6.9), 3.2, 4.05, 0.05, 1.6, 'b')

  // ---- the rail, its lamps, and the letters and stars standing on it
  const ZR = Z1 + 0.25, H = 2.1, FRONT = 1.95
  box(frame, BWAY, sy(27), sy(-28.2), Z1, ZR, 0.3, 2.1)
  if (det) for (let i = 0; i < 20; i++) {
    const s = 1.4 + i * 2.76
    box(steel, BWAY, s, s + 1.1, Z1 + 0.02, Z1 + 0.14, 2.1, 3.0)
    face(light, [on(BWAY, s + 0.05, Z1 + 0.01, 2.15), on(BWAY, s + 1.05, Z1 + 0.01, 2.15), on(BWAY, s + 1.05, Z1 + 0.01, 2.95), on(BWAY, s + 0.05, Z1 + 0.01, 2.95)], [0, 0, -1])
  }
  const DEEP = 0.9
  for (const [ch, y] of SPOTS) {
    const [w, draw] = GLYPH[ch], pen = new Pen()
    draw(pen)
    const place = (u: number, v: number, d: number): V3 => on(BWAY, sy(y) + (u - w / 2) * H, ZR + v * H, FRONT - DEEP + d)
    // deep steel letters with lit faces
    if (det) strokes(steel, pen.paths, { width: 0.23, depth: DEEP - 0.03, back: true, place })
    strokes(white, pen.paths, { width: det ? 0.21 : 0.25, depth: DEEP, back: !det, flat: det, place })
  }
  const STAR: Glyph = { ring: Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.42 : 1; return [r * Math.cos(a), r * Math.sin(a)] as P2 }) }
  for (const y of STARS) {
    outlines(white, [STAR], { depth: DEEP, side: det ? steel : white, place: (u, v, d) => on(BWAY, sy(y) + u, ZR + 1.05 + v, FRONT - DEEP + d) })
    outlines(det ? steel : white, [STAR], { depth: 0, flat: true, place: (u, v, d) => on(BWAY, sy(y) - u, ZR + 1.05 + v, FRONT - DEEP - d) })
  }

  // ---- the podium's roof: the north board on its trusses
  screen(teal, frame, [[1.8, 20.7], [1.8, -0.8]], [[2.6, 20.7], [2.6, -0.8]], 22, 34.4, 0.3)
  for (const y of det ? [20, 15, 10, 5, 0] : [19.5, 0.5]) {
    box(frame, BWAY, sy(y) - 0.2, sy(y) + 0.2, 20, 22, -2.5, -1.9, 'tu')
    if (det) { strut(frame, [2.6, y, 33.6], [8, y, 20.1], 0.13); strut(frame, [2.6, y, 27.5], [5.3, y, 26.9], 0.1); strut(frame, [8, y, 20.1], [2.6, y, 22.4], 0.1) }
  }
  if (det) for (const [x, z] of [[4.55, 28.7], [6.6, 23.6]]) strut(frame, [x, 20.1, z], [x, -0.1, z], 0.1)

  // ---- the corner board: lit to Broadway, dark to 45th Street
  {
    const p = rounded([[2.9, -8.4], [2.9, -24.3], [12.3, -24.3]], 1, 2, det ? 8 : 4), q = rounded([[3.7, -8.4], [3.7, -23.5], [12.3, -23.5]], 1, 1.2, det ? 8 : 4)
    const n = p.length - 1
    screen(blue, frame, p.slice(0, n), q.slice(0, n), 20.4, 36.7, 0.25)
    screen(frame, frame, p.slice(n - 1), q.slice(n - 1), 20.4, 36.7, 0.25)
    if (det) {
      // the lamp rail that stands off its head
      const r = rounded([[1.9, -8.6], [1.9, -25.3], [12.2, -25.3]], 1, 3, 8)
      for (let i = 1; i < r.length; i++) strut(steel, [r[i - 1][0], r[i - 1][1], 37.3], [r[i][0], r[i][1], 37.3], 0.09)
      for (const [a, b] of [[[1.9, -9], [3.2, -9]], [[1.9, -15.5], [3.2, -15.5]], [[1.9, -22], [3.2, -22]], [[6, -25.3], [6, -23.9]], [[11.8, -25.3], [11.8, -23.9]]] as [P2, P2][]) strut(steel, [a[0], a[1], 37.3], [b[0], b[1], 36.6], 0.06)
    }
  }

  // ---- the Disney store's name on its glazed front
  outlines(red, DISNEY, { depth: det ? 0.3 : 0.05, flat: !det, side: steel, place: (u, v, d) => on(BWAY, sy(17.3) + u - 0.22, 3.9 + v * 0.98, 0.25 + d) })
  return { frame, white, amber, blue, teal, red, steel, light }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save('nyc-1540-broadway-signs', '1540 Broadway signs', det, [
    // the entrance canopy is the low model's only steel: it takes the frame's colour there
    { part: m.frame, material: finish('sign-frame', 0x4a4f57) },
    { part: m.white, material: finish('neon-1540-white', 0xf0f1f0) },
    { part: m.amber, material: finish('neon-screen-amber', 0xf08a2c) },
    { part: m.blue, material: finish('neon-screen-blue', 0x3a6fe0) },
    { part: m.teal, material: finish('neon-screen-teal', 0x34b5c6) },
    { part: m.red, material: finish('neon-disney-red', 0xe5352f) },
    { part: m.steel, material: finish('sign-steel', 0xa9aeb5) },
    { part: m.light, material: FLOODLIGHT },
  ], 28.36)
}
