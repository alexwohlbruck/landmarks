/**
 * The 20 Times Square screen (701 Seventh Avenue, the Times Square EDITION;
 * lit 2018-19): the LED wall round the north-east corner of Seventh Avenue
 * and 47th Street, with the hotel's name blade beside it. Procedural, CC0-1.0.
 *   bun generators/nyc-20-times-square-screen.ts
 *
 * Signage only: replaces nothing. The host stays the map's OSM extrusion,
 * way/266170795 "20 Times Square" (157 m, no parts), a rectangle of 30.2 m
 * on the avenue and 48.6 m on 47th Street.
 *
 * Lettering: EDITION on the blade is the hotel's standing name, there in
 * 2019, 2023 and May 2026 (l1, v1, e1), and is the exception the user asked
 * for in the sign sweep of December 2026. The wall and its end strips show
 * passing pictures and stay plain blocks.
 *
 * Map frame: x east, y north, z up, metres, turned by the bearing, 29.0: +y
 * runs up Seventh Avenue, +x along 47th Street. The origin is the corner of
 * the two streets, -73.984417, 40.759220, on the ground. y = 0 of the GLB is
 * the blade's foot, 8.1 m up, and `elevation` is 8.1.
 *
 * Published (Wikipedia, "20 Times Square"): 18,000 sq ft of screen along 200
 * linear feet: 61.0 m round and 27.4 m high.
 * Measured in 2026 with a joint camera fit of e1, v1 and l1 (about 5 px rms),
 * scaled to those sizes (old values in brackets): the wall runs 26.5 m along
 * the avenue and 37 m along 47th Street to where the two lines meet (33 and
 * 32), turning on a radius of about 6 m (8); its top corners are square
 * (rounded by 4 m); the end strips are 3.2 m wide; the blade is 4.3 m wide
 * and 27.3 m high, its head 1.5 m and its foot 1.4 m below the wall's.
 * Estimated: the wall's foot at 9.5 m, from the storeys under it (the fit
 * gives 8.2 before scaling); cabinet depths.
 * Colours: the wall is the pale pink of v1, the strips Hershey's red (v1, e1).
 * The blade was blue in 2023 and is black with white letters in 2026 (e1).
 *
 * Photos (EVIDENCE):
 * - e1 "20 Times Square - The Times Square EDITION (55283756778).jpg", Flickr
 *   83136374@N05, CC BY 4.0, 18 May 2026.
 *   https://commons.wikimedia.org/wiki/File:20_Times_Square_-_The_Times_Square_EDITION_(55283756778).jpg
 * - v1 "View of Times Square (May 2023).JPG", Benoît Prieur, CC0.
 *   https://commons.wikimedia.org/wiki/File:View_of_Times_Square_(May_2023).JPG
 * - l1 "Times Square, New York 2019 12.jpg", dconvertini, CC BY-SA 2.0: also
 *   the letterforms, their size and place on the blade.
 *   https://commons.wikimedia.org/wiki/File:Times_Square,_New_York_2019_12.jpg
 * - "Times Square, New York 2019 13.jpg" and "17.jpg", dconvertini, CC BY-SA
 *   2.0: the 47th Street wing.
 *   https://commons.wikimedia.org/wiki/File:Times_Square,_New_York_2019_13.jpg
 *   https://commons.wikimedia.org/wiki/File:Times_Square,_New_York_2019_17.jpg
 *
 * Night: the screens and letters glow; the blade's black field stays dark.
 * Doubts: the lettering on the blade moves (e1 shows it larger, twice over);
 * the still layout of l1 is drawn. The words THE TIMES SQUARE beside it are
 * under half a metre high and left out. The EDITION letters on the tower's
 * two crowns are left out too: the map's block has no setback tower for them
 * to stand on, so they would float.
 */
import { Part } from './mesh'
import { finish } from './palette'
import { arc, outlines, type Glyph, type Pt } from './outline-letters'
import { box, on, wall } from './nyc-two-times-square-signs'
import { hang, rounded, wrap, type XY } from './nyc-tsx-broadway-screen'

const HOST: XY[] = [[0, 0], [0.01, 30.18], [48.67, 30.22], [48.62, -0.05]]
const cabinet = new Part(), pink = new Part(), red = new Part(), white = new Part()

// ------------------------------------------------------------ the wall, read from 47th Street's end round to the avenue's
const OFF = 2.4, R = 6, Z0 = 9.5, Z1 = 36.9, STRIP = 3.2
const XE = 34.8, YN = 24.1
const line = rounded([[XE, -OFF], [-OFF, -OFF], [-OFF, YN]], 1, R, 12).reverse()
const L = (XE + OFF - R) + (YN + OFF - R) + Math.PI * R / 2
wrap(cabinet, line, HOST, Z0, Z1, [[red, 0, STRIP], [pink, STRIP, L - STRIP], [red, L - STRIP, L]], { b: 0.3 })

// ------------------------------------------------------------ the hotel's blade on 47th Street
/** The hotel's high-contrast roman, one high, hairlines thickened a little (l1): advance, outline. */
const I_RING: Pt[] = [[0, 0], [0.32, 0], [0.32, 0.05], [0.24, 0.06], [0.24, 0.94], [0.32, 0.95], [0.32, 1], [0, 1], [0, 0.95], [0.08, 0.94], [0.08, 0.06], [0, 0.05]]
const LETTERS: Record<string, [number, Glyph]> = {
  E: [0.68, { ring: [[0, 0], [0.6, 0], [0.63, 0.24], [0.58, 0.24], [0.5, 0.06], [0.24, 0.06], [0.24, 0.47], [0.4, 0.47], [0.42, 0.37], [0.47, 0.37], [0.47, 0.65], [0.42, 0.65], [0.4, 0.53], [0.24, 0.53], [0.24, 0.94], [0.49, 0.94], [0.56, 0.78], [0.61, 0.78], [0.59, 1], [0, 1], [0, 0.95], [0.08, 0.94], [0.08, 0.06], [0, 0.05]] }],
  D: [0.82, { ring: [[0, 0], ...arc([0.32, 0.5], 0.44, 0.5, -90, 90, 10), [0, 1], [0, 0.95], [0.08, 0.94], [0.08, 0.06], [0, 0.05]], holes: [[[0.24, 0.06], ...arc([0.31, 0.5], 0.28, 0.44, -90, 90, 10), [0.24, 0.94]]] }],
  I: [0.39, { ring: I_RING }],
  T: [0.64, { ring: [[0.14, 0], [0.44, 0], [0.44, 0.05], [0.37, 0.06], [0.37, 0.94], [0.47, 0.93], [0.54, 0.74], [0.58, 0.74], [0.57, 1], [0.01, 1], [0, 0.74], [0.04, 0.74], [0.11, 0.93], [0.21, 0.94], [0.21, 0.06], [0.14, 0.05]] }],
  O: [0.94, { ring: arc([0.43, 0.5], 0.43, 0.52, 0, 340, 17), holes: [arc([0.43, 0.5], 0.25, 0.46, 0, 337.5, 15)] }],
  N: [0.8, { ring: [[0, 0], [0.24, 0], [0.24, 0.05], [0.145, 0.06], [0.145, 0.78], [0.61, -0.02], [0.67, -0.02], [0.67, 0.94], [0.76, 0.95], [0.76, 1], [0.52, 1], [0.52, 0.95], [0.61, 0.94], [0.61, 0.32], [0.21, 1], [0, 1], [0, 0.95], [0.09, 0.92], [0.09, 0.06], [0, 0.05]] }],
}
const S47 = wall([0, 0], [48.62, -0.05]), S0 = XE + 0.3, W = 4.3, B0 = 8.1, B1 = 35.4, D = 2.2
box(cabinet, S47, S0, S0 + W, B0, B1, 0.3, D)
{
  // the word reads downwards, the letters' heads to the right
  const cap = 2.3, long = 10.1, word = [...'EDITION'], total = word.reduce((t, c) => t + LETTERS[c][0], -0.04), m = long / total
  let u0 = 0
  for (const ch of word) {
    const at = u0
    outlines(white, [LETTERS[ch][1]], { depth: 0.12, place: (u, v, w) => on(S47, S0 + 0.98 + v * cap, B1 - 6.4 - (at + u) * m, D + 0.01 + w) })
    u0 += LETTERS[ch][0]
  }
}

console.log(`the wall is ${L.toFixed(1)} m round`)
await hang('nyc-20-times-square-screen', '20 Times Square Screen', false, [
  { part: cabinet, material: finish('ts20-cabinet', 0x4a4f57) },
  { part: pink, material: finish('neon-20ts-pink', 0xebc8da) },
  { part: red, material: finish('neon-hershey-red', 0xd2322f) },
  { part: white, material: finish('neon-edition-white', 0xf4f2ee) },
], 29, 8.1)
