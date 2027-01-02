/**
 * Kings Theatre (Loew's Kings), 1027 Flatbush Avenue, Brooklyn (Rapp & Rapp,
 * 1929; restored and reopened in 2015) — procedural,
 * CC0-1.0, no textures.
 * bun generators/nyc-kings-theatre.ts
 *
 * A movie palace: a cream terracotta front on Flatbush Avenue under a broken
 * segmental crest, with a tall round-headed panel of orange terracotta on
 * black; the bronze-brown marquee of 2015 with its neon and gilt cresting; a
 * lobby wing; a low foyer; and behind them the big brick auditorium.
 *
 * Map frame: x east, y north, z up, metres, turned to the street grid
 * (bearing 357.1). Anchor: area centroid of OSM way/250132955 (-73.9573208,
 * 40.6459848). The map stands y = 0 at 7.2 m NAVD88, 0.3 m under its lowest
 * ground at the outline (a dip behind the auditorium); Flatbush Avenue is 3.7
 * m above that (FG). Heights below and in the code are over the pavement; the
 * walls run on down to y = 0. The first model stood the front on y = 0, so
 * the map buried its doors.
 *
 * The sign. Exception to "no lettering": the marquee's own name, KINGS
 * THEATRE in front and KINGS on each end, in channel letters with one white
 * neon tube along each stroke, traced from two rectified photos. The changing
 * programme below it is left out: the boards are blank. The first model had
 * a plain box with two invented blade signs.
 *
 * Changed from the first model, whose massing the lidar contradicts:
 * - The auditorium's walls stand 18.4 to 25 m high under a flat-topped roof
 *   at 24.6 m that slopes gently to two sides; they were 15 m under a tent
 *   with its peak at 24.8 m.
 * - The foyer between lobby and auditorium is a separate low roof, 14 to
 *   17.5 m, with an 11.1 m block beside it.
 * - The stage house is the 22.4 m strip along the north-east side, with a
 *   24.8 m box on it; it was a 21 × 23 m tower of 25.8 m.
 * - The front stands at x -54.0, 15.4 m wide, its panel 3.6 m wide; the
 *   first model set it 1.5 m back and drew the panel 7.6 m wide, with two
 *   windows in the pylons that do not exist.
 *
 * Evidence
 * - OSM: way/250132955 (height 25.2). The only building replaced.
 * - Lidar: USGS 3DEP NY_NewYorkCity (flown 2014), 0.5 m grid in the model's
 *   frame, over the pavement at 11.0 m NAVD88: every roof height above, the
 *   crest 20.6 m, the wings of the front 15.7 to 15.9 m.
 * - New York State orthophoto, 2024 (public): the plan of the auditorium,
 *   foyer, stage house and low blocks.
 * - Cameras fitted to "Kings Theatre Exterior 01" (2 to 10 px at 1920) and
 *   "Kings Theatre Flatbush finished jeh" (9 to 40 px at 1920, a copy whose
 *   perspective its author has corrected), then both rectified: every
 *   dimension of the front and the marquee. The two agree on the marquee to
 *   0.4 m; the values here are the mean.
 * - Photos (Wikimedia Commons):
 *   - "Kings Theatre Exterior 01.jpg", Alexandra Silversmith, CC BY-SA 4.0
 *     (October 2015): the front and the letters
 *   - "Kings Theatre Flatbush finished jeh.jpg", Jim.henderson, CC BY 3.0
 *     (June 2015): the marquee's end, its depth, the soffit's bulbs, the doors
 *   - "Loew's Kings Theater 1027 Flatbush Avenue.jpg", Beyond My Ken, CC
 *     BY-SA 4.0 (2012): the depth of the front, the buff brick behind it
 *   - used for the first model and not seen again for this one: "Lowes Kings
 *     Flatbush front jeh.JPG", Jim.henderson, public domain; "Kings Brooklyn
 *     Oct2014.jpg", Keith, CC BY 3.0; "Kings Theater (16318457690).jpg",
 *     Maxim Pierre, CC BY 2.0
 *
 * Estimated: the foot of the orange panel below 9 m (behind the marquee), the
 * marquee's north end (the same as its south end), the doors. No open photo
 * shows the auditorium's walls; they are plain. No open night photo was
 * found: the white tubes are seen lit by day, and the front is left dark.
 */
import { ShapeUtils, Vector2 } from 'three'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { type Pt, outlines } from './outline-letters'
import { type At, type XY, arcPts, band, bar, disc, raised, rect, rod, save, shape } from './coney-kit'

// ---- Plan, from the 2024 orthophoto (model frame).
const AUD: XY[] = [[11.7, 33.38], [6.51, 29.71], [-1.48, 27.25], [-10.24, 23.76], [-22.27, 12.21], [-22.16, 7.2], [-18.37, 4.51], [-14.77, -2.11], [-0.8, -15.69], [6.5, -20], [7.13, -28.61], [16.98, -29.11], [17.95, -19.86], [26.21, -12.06], [29.1, -4.34], [31.68, 4.12], [31.72, 11.98]]
const FOYER: XY[] = [[-22.16, 7.2], [-23.47, -4.53], [-30.77, -11.67], [-12.59, -29.76], [7.13, -28.61], [6.5, -20], [-0.8, -15.69], [-14.77, -2.11], [-18.37, 4.51]]
const X0 = -54.0, YC = -4.8 // the front's face and its middle
const FG = 3.7 // the pavement over y = 0

/** Stands the building on its pavement: everything up by FG, the walls' feet left at y = 0 (parts are y-up). */
function lift(p: Part) { for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.001) p.pos[i] += FG }
const LOBBY = 14.0
/** The auditorium's roof: flat along a north-east axis, sloping to both sides. */
const across = ([x, y]: XY) => 0.72 * x - 0.694 * y
const C0 = -7.5, C1 = 11
const audRoof = (p: XY) => { const c = across(p); return c < C0 ? 24.6 + (c - C0) * 0.36 : c > C1 ? 24.6 - (c - C1) * 0.4 : 24.6 }
const foyerRoof = ([x, y]: XY) => Math.max(14, 0.131 * x + 0.13 * y + 19.7)

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())
/** Keeps the part of a ring where across() is at least (or, with sg -1, at most) c. */
function clip(r: XY[], c: number, sg: 1 | -1): XY[] {
  const out: XY[] = []
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length], u = sg * (across(a) - c), v = sg * (across(b) - c)
    if (u >= 0) out.push(a)
    if ((u > 0 && v < 0) || (u < 0 && v > 0)) { const t = u / (u - v); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
  })
  return out
}
function lid(p: Part, ring: XY[], z: (q: XY) => number) {
  const r = ccw(ring)
  for (const [a, b, c] of ShapeUtils.triangulateShape(r.map(([x, y]) => new Vector2(x, y)), [])) p.tri(...([a, b, c].map((i) => [...r[i], z(r[i])] as V3) as [V3, V3, V3]))
}
/** Walls up to a parapet over a roof of any slope; `foot` lets a wall start on a lower roof. */
function block(wall: Part, roof: Part, ring: XY[], z: (q: XY) => number, par: number, foot: (a: XY, b: XY) => number = () => 0, breaks: number[] = []) {
  let r = ccw(ring)
  for (const c of breaks) r = r.flatMap((a, i) => { const b = r[(i + 1) % r.length], u = across(a) - c, v = across(b) - c, t = u / (u - v); return u * v < 0 ? [a, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] as XY] : [a] })
  const T = 0.4, n = r.length
  const inner = r.map((q, i) => { // mitred inwards
    const a = r[(i + n - 1) % n], b = r[(i + 1) % n], u = Math.hypot(q[0] - a[0], q[1] - a[1]), v = Math.hypot(b[0] - q[0], b[1] - q[1])
    const m: XY = [-(q[1] - a[1]) / u - (b[1] - q[1]) / v, (q[0] - a[0]) / u + (b[0] - q[0]) / v], k = (2 * T) / Math.max(0.6, m[0] ** 2 + m[1] ** 2)
    return [q[0] + m[0] * k, q[1] + m[1] * k] as XY
  })
  r.forEach((a, i) => {
    const j = (i + 1) % n, b = r[j], f = foot(a, b), ia = inner[i], ib = inner[j], za = z(a) + par, zb = z(b) + par
    wall.quad([...a, f], [...b, f], [...b, zb], [...a, za])
    wall.quad([...a, za], [...b, zb], [...ib, zb], [...ia, za])
    wall.quad([...ib, z(b)], [...ia, z(a)], [...ia, za], [...ib, zb])
  })
  if (breaks.length) for (const s of [clip(r, C0, -1), clip(clip(r, C0, 1), C1, -1), clip(r, C1, 1)]) lid(roof, s, z)
  else lid(roof, r, z)
}

// ---- The front, facing west: s to the reader's right (south), d out of it.
const F: At = (s, z, d = 0) => [X0 - d, YC - s, z]
const mirror = (r: Pt[]): Pt[] => r.map(([s, z]) => [-s, z] as Pt)
const HALF = 7.65, SHOULDER = 18.3, R = 7.07, ZC = 20.75 - R

// ---- The marquee's outlines, in its front's own elevation.
const MH = 7.9, MD = 3.35, SOFFIT = 4.55
const under = (s: number) => SOFFIT + 0.45 * (1 + Math.cos(Math.PI * Math.min(1, Math.abs(s) / 6.6)))
const over = (s: number) => {
  const a = Math.abs(s)
  return a <= 4.65 ? 7.42 + 0.83 * (1 - (a / 4.65) ** 2) : a <= 5.35 ? 6.42 + ((5.35 - a) / 0.7) ** 2 : 6.2 + 0.22 * (1 - (a - 5.35) / (MH - 5.35))
}
/** The end's crest, t from its middle. */
const endTop = (t: number) => { const a = Math.abs(t); return a <= 1 ? 7.02 + 0.28 * (1 - a * a) : a <= 1.45 ? 6.22 + 0.8 * ((1.45 - a) / 0.45) ** 2 : 6.2 }
const END = 1.6 // the middle of each end sign, out from the front

/** Centre-lines of the marquee's letters, in a unit box. */
function glyph(ch: string, n: number): Pt[][] {
  const p = new Pen()
  if (ch === 'K') p.moveTo([0, 0]).lineTo([0, 1]).moveTo([1, 1]).lineTo([0.04, 0.36]).moveTo([0.36, 0.58]).lineTo([1, 0])
  if (ch === 'I') p.moveTo([0.5, 0]).lineTo([0.5, 1])
  if (ch === 'N') p.moveTo([0, 0]).lineTo([0, 1]).lineTo([1, 0]).lineTo([1, 1])
  if (ch === 'G') p.moveTo([0.93, 0.84]).quadTo([0.78, 1], [0.52, 1], n).quadTo([0, 1], [0, 0.5], n).quadTo([0, 0], [0.5, 0], n).quadTo([0.94, 0], [0.96, 0.44], n).lineTo([0.6, 0.44])
  if (ch === 'S') p.moveTo([0.93, 0.85]).quadTo([0.75, 1], [0.48, 1], n).quadTo([0.06, 1], [0.06, 0.75], n).quadTo([0.06, 0.56], [0.5, 0.5], n).quadTo([0.98, 0.43], [0.98, 0.24], n).quadTo([0.96, 0], [0.5, 0], n).quadTo([0.18, 0], [0, 0.17], n)
  if (ch === 'T') p.moveTo([0, 1]).lineTo([1, 1]).moveTo([0.5, 1]).lineTo([0.5, 0])
  if (ch === 'H') p.moveTo([0, 0]).lineTo([0, 1]).moveTo([1, 0]).lineTo([1, 1]).moveTo([0, 0.52]).lineTo([1, 0.52])
  if (ch === 'E') p.moveTo([1, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([1, 0]).moveTo([0, 0.52]).lineTo([0.76, 0.52])
  if (ch === 'A') p.moveTo([0, 0]).lineTo([0.5, 1]).lineTo([1, 0]).moveTo([0.15, 0.27]).lineTo([0.85, 0.27])
  if (ch === 'R') p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.6, 1]).quadTo([0.98, 1], [0.98, 0.74], n).quadTo([0.98, 0.48], [0.6, 0.48], n).lineTo([0, 0.48]).moveTo([0.5, 0.48]).lineTo([1, 0])
  return p.paths
}
/** Left and right edge of each letter of KINGS THEATRE, measured along the front. */
const NAME: [string, number, number][] = [['K', -4.02, -3.52], ['I', -3.4, -3.26], ['N', -3.06, -2.52], ['G', -2.36, -1.76], ['S', -1.58, -1.04], ['T', -0.5, 0.06], ['H', 0.22, 0.74], ['E', 0.9, 1.42], ['A', 1.6, 2.16], ['T', 2.3, 2.86], ['R', 3.04, 3.56], ['E', 3.72, 4.22]]
const KINGS: [string, number, number][] = [['K', 0.96, 1.22], ['I', 1.32, 1.4], ['N', 1.51, 1.79], ['G', 1.92, 2.19], ['S', 2.3, 2.55]]

function build(det: boolean) {
  const P = () => new Part(), terra = P(), orange = P(), brown = P(), brick = P(), roof = P(), neon = P()
  const black = det ? P() : brown, buff = det ? P() : terra, bronze = P(), gilt = det ? P() : orange, door = det ? P() : brown, lamp = P()
  const n = det ? 12 : 8

  // ------------------------------------------------------------- The house
  const wing: XY[] = [[-50, YC + 7.35], [-50, YC - 7.35], [-30.77, -11.67], [-23.47, -4.53], [-22.16, 7.2], [-36.25, 7.2], [-36.49, 2.56]]
  block(brick, roof, wing, () => LOBBY, 0.85)
  block(brick, roof, AUD, audRoof, 0.7, (a, b) => { const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; return m[1] > -24 && m[0] < 6.9 && m[1] < 7 ? 13 : 0 }, [C0, C1])
  block(brick, roof, FOYER, foyerRoof, 0.5)
  block(brick, roof, [[-30.77, -11.67], [-30.86, -30.26], [-12.59, -29.76]], () => 11.1, 0.5)
  block(brick, roof, [[19.01, 39.23], [11.7, 33.38], [31.72, 11.98], [36.03, 12.48], [36.5, 21.75]], () => 22.4, 0.6)
  block(brick, roof, [[25.24, 32.34], [21.1, 28.25], [28.49, 18.94], [32.71, 24.45]], () => 24.6, 0.25, () => 22)
  // The low blocks behind: north-east, south-east, east.
  for (const [r, z] of [[[[19.01, 39.23], [36.5, 21.75], [36.3, 29.2], [27.5, 37.7]], 11.9], [[[17.95, -19.86], [17.4, -28], [35.5, -28.94], [34.4, -20.02]], 4.5], [[[31.7, 4.12], [36.2, 3.9], [36.2, 11.1], [31.7, 11.3]], 12.7]] as [XY[], number][]) block(brick, roof, r, () => z, 0.3)

  // ------------------------------------------------- The terracotta front
  // Its body: a cream face 1.6 m deep, buff brick behind it.
  const arcOf = (r: number, a0: number, a1: number, k: number): Pt[] => Array.from({ length: k + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / k; return [r * Math.sin(a), ZC + r * Math.cos(a)] as Pt })
  const A1 = Math.asin(5.3 / R), body: Pt[] = [[-5.3, 0], [5.3, 0], ...arcOf(R - 0.1, A1, -A1, det ? 16 : 10)]
  const B: At = (s, z, d = 0) => [X0 + 4.2 + d, YC + s, z] // the back, facing east
  raised(terra, F, body, -1.6, 0); raised(buff, F, body, -4.2, -1.6); shape(buff, B, body, 0)
  for (const q of [-1, 1]) {
    const a = q > 0 ? 5.3 : -HALF, b = q > 0 ? HALF : -5.3, out = q > 0 ? 'tr' : 'tl'
    bar(terra, F, a, b, 0, 15.9, -1.6, 0, out); bar(buff, F, a, b, 0, 15.75, -4.2, -1.6, out)
    rect(buff, B, q > 0 ? -HALF : 5.3, q > 0 ? -5.3 : HALF, 0, 15.75, 0)
    const at: At = (s, z, d = 0) => F(q * s, z, d)
    const box = (p: Part, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, faces = 'tblr') => bar(p, F, Math.min(q * s0, q * s1), Math.max(q * s0, q * s1), z0, z1, d0, d1, faces)
    // Outer pilaster, its capital and the urn on it.
    box(terra, 6.4, 7.7, 0, 15.6, -1.4, 0.35, 'lr')
    box(terra, 6.3, 7.85, 15.6, 16.05, -1.55, 0.55)
    if (det) box(terra, 6.33, 7.8, 14.25, 14.65, -1.5, 0.5)
    const urn: [number, number][] = [[0.5, 16.05], [0.5, 16.3], [0.36, 16.35], [0.42, 16.6], [0.64, 17.1], [0.66, 17.32], [0.56, 17.36], [0.4, 18.05]]
    const ring = (h: number, z: number): V3[] => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => { const c = F(q * 7.0, z, -0.45); return [c[0] + a, c[1] + b, z] as V3 })
    const rings = (det ? urn : [urn[0], urn[1], urn[2], urn[5], urn[7]]).map(([h, z]) => ring(h, z))
    terra.loft(rings); terra.cap(rings[rings.length - 1], true)
    // Inner pilaster, its capital, and the cornice the crest springs from.
    box(terra, 3.2, 4.75, 4, 15.6, 0, 0.3, 'lr')
    if (det) box(terra, 3.1, 4.85, 15.6, 16.05, 0, 0.45)
    box(terra, 3.2, 4.75, 15.6, 17.4, 0, 0.3, 'lr')
    if (det) box(terra, 3.1, 5.3, 17.4, 17.75, -1.6, 0.45, 'lrb')
    box(terra, 3.0, 5.5, 17.75, SHOULDER, -1.7, 0.75)
    // The scroll beside it, over the wing.
    const scroll: Pt[] = [[4.75, 15.9], [6.2, 15.95], [6.28, 16.4], [6.05, 16.85], [5.6, 17.0], [5.2, 17.15], [5.3, 17.7], [4.75, 17.7]]
    raised(terra, F, q > 0 ? scroll : mirror(scroll), -0.7, 0.15)
    // Half of the broken crest.
    const a0 = Math.asin(1.33 / R), crest: Pt[] = [...arcOf(R, a0, Math.asin(5.45 / R), det ? 9 : 5), ...arcOf(R - 0.5, Math.asin(5.3 / R), a0, det ? 9 : 5)]
    raised(terra, F, q > 0 ? crest : mirror(crest), -0.2, 0.75)
    if (!det) continue
    // Entablature of the wing, its rusticated blocks, and the panels.
    box(terra, 4.75, 6.4, 14.35, 14.65, 0, 0.15, 'tb'); box(terra, 4.75, 6.4, 15.5, 15.9, 0, 0.25, 'tb')
    rect(buff, F, Math.min(q * 4.78, q * 6.38), Math.max(q * 4.78, q * 6.38), 6, 14.35, 0.02)
    for (let k = 0; k < 17; k++) { const z = 6.15 + k * 0.48, m = k % 2 ? 5.25 : 5.9; box(terra, 4.8, m - 0.03, z, z + 0.42, 0.02, 0.09, 'tb'); box(terra, m + 0.03, 6.36, z, z + 0.42, 0.02, 0.09, 'tb') }
    const field = (s0: number, s1: number, z0: number, z1: number, d: number) => rect(buff, F, Math.min(q * s0, q * s1), Math.max(q * s0, q * s1), z0, z1, d)
    field(3.42, 4.53, 6, 15.5, 0.32); field(3.4, 4.55, 16.15, 17.3, 0.32); field(6.62, 7.48, 6, 14.1, 0.37); field(6.6, 7.5, 14.75, 15.5, 0.37); field(4.9, 6.25, 14.75, 15.4, 0.02)
    const put = (r: Pt[], c: number, z: number, d: number) => { const g = r.map(([u, v]) => [q * (c + u), z + v] as Pt); shape(terra, F, g, d) }
    const vase: Pt[] = [[-0.2, 0], [0.2, 0], [0.12, 0.12], [0.36, 0.55], [0.38, 0.82], [0.28, 0.95], [-0.28, 0.95], [-0.38, 0.82], [-0.36, 0.55], [-0.12, 0.12]]
    for (let k = 0; k < 7; k++) put(vase, 7.05, 6.2 + k * 1.12, 0.42)
    // Mask, vases and the oval with its lily up the inner pilaster.
    put(disc(0, 0, 0.44, 0.44, 14), 3.97, 14.75, 0.38); shape(buff, F, disc(q * 3.97, 14.75, 0.33, 0.33, 12), 0.4); shape(terra, F, disc(q * 3.97, 14.72, 0.22, 0.28, 10), 0.44)
    put(vase, 3.97, 12.95, 0.38); put(disc(0, 0, 0.4, 0.55, 14), 3.97, 11.6, 0.38); shape(buff, F, disc(q * 3.97, 11.6, 0.3, 0.44, 12), 0.4); put([[-0.05, -0.3], [0.05, -0.3], [0.08, -0.05], [0.2, 0.1], [0.08, 0.1], [0, 0.32], [-0.08, 0.1], [-0.2, 0.1], [-0.08, -0.05]], 3.97, 11.6, 0.44)
    for (const z of [9.6, 8.3, 7]) put(vase, 3.97, z, 0.38)
    for (const [c, z] of [[3.97, 16.35], [5.57, 14.78], [7.05, 14.78]]) put(vase.map(([u, v]) => [u * 1.1, v * (z > 16 ? 0.85 : 0.62)] as Pt), c, z, 0.42)
    for (const [c, z, r] of [[5.72, 16.4, 0.33], [2.35, 17.95, 0.27]] as [number, number, number][]) { const d = c > 5 ? 0.17 : 0.03; shape(buff, F, disc(q * c, z, r, r, 12), d); shape(terra, F, disc(q * c, z, r * 0.62, r * 0.62, 8), d + 0.04) }
    // Foliage in the crest: two curling stems a side.
    strokes(buff, [
      new Pen().moveTo([0.85, 18.72]).quadTo([1.75, 19.35], [2.05, 18.85], 5).quadTo([2.1, 18.5], [1.7, 18.55], 4),
      new Pen().moveTo([1.05, 19.75]).quadTo([1.9, 20.1], [2.6, 19.55], 5).quadTo([3.0, 18.95], [2.6, 18.85], 4).quadTo([2.25, 18.9], [2.45, 19.2], 4),
      new Pen().moveTo([1.0, 19.35]).quadTo([1.35, 18.95], [1.6, 19.35], 4).quadTo([1.55, 19.65], [1.3, 19.5], 3),
      new Pen().moveTo([2.95, 18.5]).quadTo([3.4, 19.25], [4.3, 18.5], 6),
    ].flatMap((e) => e.paths).map((l) => l.map(([s, z]) => [q * s, z] as Pt)), { width: 0.12, depth: 0, flat: true, place: (u, v, w) => F(u, v, 0.03 + w) })
    // Brackets under the crest's moulding, and the marquee's hanger.
    for (let k = 0; k < 11; k++) { const g = 0.23 + k * 0.05, [s, z] = [(R - 0.62) * Math.sin(g), ZC + (R - 0.62) * Math.cos(g)]; box(terra, s - 0.09, s + 0.09, z - 0.09, z + 0.12, 0, 0.35, 'lrb') }
    rod(black, at(5.55, 11.4, 0.1), at(6.35, 6.15, 2.95), 0.06)
  }
  // The arch round the panel, and the shield that breaks the crest.
  const SP = 15.85, PF = 6.4
  const outer: Pt[] = [[1.85, PF], [2.65, PF], ...arcPts(0, SP, 2.65, 2.65, n)], inner: Pt[] = [...arcPts(0, SP, 1.85, 1.85, n)].reverse()
  raised(terra, F, [...outer, [-2.65, PF], [-1.85, PF], ...inner], 0, 0.3)
  if (det) { band(buff, F, arcPts(0, SP, 1.95, 1.95, n), arcPts(0, SP, 2.15, 2.15, n), 0.33); for (const q of [-1, 1]) rect(buff, F, Math.min(q * 1.95, q * 2.15), Math.max(q * 1.95, q * 2.15), PF, SP, 0.33) }
  const shield: Pt[] = [[0, 18.55], [0.5, 18.8], [0.75, 19.3], [0.72, 20.1], [0.95, 20.4], [0.6, 20.75], [0.42, 21.0], [0, 21.2]]
  raised(terra, F, [...shield, ...mirror(shield).reverse().slice(1, -1)], -0.6, 0.8)
  if (det) { shape(buff, F, disc(0, 19.75, 0.48, 0.68, 14), 0.83); shape(terra, F, disc(0, 19.75, 0.36, 0.55, 14), 0.87); for (const k of [-2, -1, 0, 1, 2]) strokes(buff, [[[k * 0.05, 20.72], [k * 0.17, 21.08 - Math.abs(k) * 0.05]]], { width: 0.035, depth: 0, flat: true, place: (u, v) => F(u, v, 0.83) }) }

  // ------------------------------------ The orange terracotta on its black
  shape(black, F, [[-1.85, PF], [1.85, PF], ...arcPts(0, SP, 1.85, 1.85, n)], 0.04)
  {
    const D = 0.09, one = (r: Pt[], d = D, p = orange) => shape(p, F, r, d), two = (r: Pt[], d = D, p = orange) => { one(r, d, p); one(mirror(r), d, p) }
    const line = (l: Pt[], w: number, both = true, p = orange, d = D) => { for (const q of both ? [1, -1] : [1]) strokes(p, [l.map(([s, z]) => [q * s, z] as Pt)], { width: p === orange && w > 0.08 ? w * 1.22 : w, depth: 0, flat: true, place: (u, v) => F(u, v, d) }) }
    const bend = (a: Pt, c: Pt, b: Pt): Pt[] => new Pen().moveTo(a).quadTo(c, b, det ? 5 : 3).paths[0]
    // Shell and ribbed dome over the canopy, the wings beside it.
    one(arcPts(0, 17.02, 0.34, 0.45, det ? 8 : 5))
    if (det) { band(orange, F, arcPts(0, 16.42, 0.42, 0.44, 10), arcPts(0, 16.42, 0.52, 0.55, 10), D); for (const s of [-0.26, -0.09, 0.09, 0.26]) line([[s, 16.42], [s * 0.6, 16.88]], 0.07, false) }
    else one(arcPts(0, 16.42, 0.52, 0.55, 5))
    two([[0.78, 17.1], [1.12, 17.16], [1.5, 16.75], [1.74, 16.15], [1.35, 16.12], [1.08, 16.42]])
    one(disc(0, 16.1, 0.97, 0.3, det ? 16 : 10))
    if (det) for (const k of [-3, -2, -1, 0, 1, 2, 3]) for (const q of [-1, 1]) line([[k * 0.22 - q * 0.13, 15.93], [k * 0.22 + q * 0.13, 16.27]], 0.035, false, black, D + 0.02)
    two([[0.95, 15.9], [1.8, 15.9], [1.8, 16.0], [0.95, 16.0]])
    one([[-0.92, 15.74], [-0.5, 15.62], [0.5, 15.62], [0.92, 15.74], [0.92, 15.6], [0.5, 15.48], [-0.5, 15.48], [-0.92, 15.6]])
    if (det) for (const s of [0.42, 0.62, 0.84]) two([[s - 0.06, 15.2], [s + 0.06, 15.2], [s + 0.06, 15.6], [s - 0.06, 15.6]])
    // The laughing mask.
    one(disc(0, 14.72, 0.42, 0.5, det ? 14 : 8)); one([[-0.44, 15.0], [0.44, 15.0], [0.36, 15.36], [-0.36, 15.36]])
    if (det) { two(disc(0.15, 14.86, 0.07, 0.035, 6), D + 0.02, black); one([[-0.2, 14.56], [0, 14.42], [0.2, 14.56], [0, 14.5]], D + 0.02, black); for (const z of [15.08, 15.22]) line([[-0.36, z], [0.36, z]], 0.03, false, black, D + 0.02) }
    // The cup on its pedestal, with dolphins and branches either side.
    one([[-0.14, 13.45], [0.14, 13.45], [0.36, 14.15], [-0.36, 14.15]]); if (det) one([[-0.09, 13.55], [0.09, 13.55], [0.25, 14.07], [-0.25, 14.07]], D + 0.02, black)
    one([[-0.42, 12.98], [0.42, 12.98], [0.42, 13.1], [-0.42, 13.1]]); one([[-0.33, 12.2], [0.33, 12.2], [0.33, 12.98], [-0.33, 12.98]]); one([[-0.1, 13.1], [0.1, 13.1], [0.1, 13.45], [-0.1, 13.45]])
    line([...bend([1.2, 15.0], [1.35, 14.4], [1.6, 14.15]), ...bend([1.6, 14.15], [1.85, 13.5], [1.4, 13.3]), ...bend([1.4, 13.3], [1.0, 13.2], [1.05, 13.6])], 0.19)
    line(bend([0.5, 13.35], [0.85, 14.0], [0.55, 14.1]), 0.15); line(bend([0.45, 12.5], [0.75, 13.1], [1.15, 12.95]), 0.17)
    if (det) { line([[1.7, 15.72], [1.1, 15.62], [1.62, 15.38], [1.15, 15.22], [1.6, 15.05]], 0.07); line(bend([0.6, 12.6], [1.2, 12.3], [1.65, 12.75]), 0.1) }
    const leaf: Pt[] = [[0, -0.2], [0.07, -0.08], [0.2, -0.1], [0.14, 0.04], [0.19, 0.17], [0.06, 0.13], [0, 0.25], [-0.06, 0.13], [-0.19, 0.17], [-0.14, 0.04], [-0.2, -0.1], [-0.07, -0.08]]
    if (det) for (const [s, z] of [[0.68, 14.32], [1.5, 14.8], [1.6, 13.05], [0.72, 12.72], [1.35, 12.5], [0.95, 13.85], [0.4, 17.35], [0.72, 17.3], [1.5, 15.3], [0.62, 13.72], [1.62, 12.05], [0.78, 11.95], [1.62, 9.95], [1.1, 14.6]]) two(leaf.map(([u, v]) => [s + u * 1.2, z + v * 1.2] as Pt))
    // The trefoil frame with its crossed instruments, plumes around it.
    line([...bend([0.95, 10.1], [1.1, 11.4], [0.6, 11.45]), ...bend([0.55, 11.5], [0.42, 12.02], [0, 12.03])], 0.18)
    line([...bend([0.95, 10.1], [0.6, 9.75], [0, 9.85])], 0.18)
    line([[-0.42, 10.4], [0.4, 11.35]], 0.1, false); one(disc(-0.22, 10.62, 0.22, 0.26, det ? 10 : 6))
    if (det) { line([[0.42, 10.45], [-0.36, 11.3]], 0.07, false); line([[0, 11.5], [0.28, 11.68], [0.24, 11.5], [0, 11.5]], 0.06) }
    line(bend([1.02, 10.5], [1.05, 11.5], [1.55, 11.95]), 0.24); line(bend([1.1, 10.8], [1.45, 11.4], [1.7, 11.0]), 0.18); line(bend([1.08, 10.3], [1.4, 10.65], [1.66, 10.35]), 0.16)
    // Below it a shell between two great scrolls, and strapwork.
    one(arcPts(0, 9.1, 0.42, 0.55, det ? 8 : 5)); if (det) for (const k of [-1, 0, 1]) line([[k * 0.05, 9.14], [k * 0.2, 9.5]], 0.035, false, black, D + 0.02)
    line([...bend([0.2, 8.95], [0.9, 8.3], [1.45, 8.75]), ...bend([1.45, 8.75], [1.75, 9.4], [1.25, 9.55]), ...bend([1.25, 9.55], [0.9, 9.5], [1.0, 9.15])], 0.22)
    line([[0.25, 7.2], [0.25, 8.3], [0.85, 8.3], [0.85, 7.6], [1.5, 7.9]], 0.13)
  }

  // ------------------------------------------------------------ The doors
  bar(brown, F, -6.3, 6.3, 0, 5.5, 0, 0.42, 'lr')
  if (det) {
    for (let k = -3; k < 3; k++) { const s = (k + 0.5) * 1.62; rect(door, F, s - 0.7, s - 0.03, 0.1, 2.4, 0.46); rect(door, F, s + 0.03, s + 0.7, 0.1, 2.4, 0.46); rect(door, F, s - 0.7, s + 0.7, 2.6, 3.7 + 0.35 * (1 - (s / 5) ** 2), 0.46) }
    for (const s of [-5.65, 5.65]) rect(black, F, s - 0.42, s + 0.42, 0.8, 3.2, 0.46)
  }

  // ---------------------------------------------------------- The marquee
  const M: At = (s, z, d = 0) => F(s, z, MD + d)
  const knots = (det ? [0, 0.55, 1.1, 1.65, 2.2, 2.75, 3.3, 3.95, 4.65, 4.8, 5, 5.35, 6, 6.6, 7.25, MH] : [0, 1.1, 2.2, 3.3, 4.65, 4.95, 5.35, 6.6, MH])
  const S = [...knots.slice(1).reverse().map((s) => -s), ...knots], ROOF = 6.0, TH = 0.55
  const strip = (p: Part, lo: (s: number) => number, hi: (s: number) => number, d: number, max = 99) => { for (let i = 0; i < S.length - 1; i++) { const a = S[i], b = S[i + 1]; if (Math.max(Math.abs(a), Math.abs(b)) <= max) p.quad(M(a, lo(a), d), M(b, lo(b), d), M(b, hi(b), d), M(a, hi(a), d)) } }
  strip(brown, under, over, 0)
  for (let i = 0; i < S.length - 1; i++) {
    const a = S[i], b = S[i + 1], q = (s: number, z: number, d: number) => F(s, z, d)
    brown.quad(q(a, under(a), 0), q(b, under(b), 0), q(b, under(b), MD), q(a, under(a), MD)) // soffit
    brown.quad(q(a, over(a), MD), q(b, over(b), MD), q(b, over(b), MD - TH), q(a, over(a), MD - TH)) // top of the crest
    brown.quad(q(b, ROOF, MD - TH), q(a, ROOF, MD - TH), q(a, over(a), MD - TH), q(b, over(b), MD - TH)) // its back
  }
  brown.quad(F(-MH, ROOF, MD - TH), F(MH, ROOF, MD - TH), F(MH, ROOF, 0), F(-MH, ROOF, 0))
  // Each end: a to the reader's right, e out of it.
  const ends: At[] = [(a, z, e = 0) => [X0 - (MD - a), YC - MH - e, z], (a, z, e = 0) => [X0 - a, YC + MH + e, z]]
  const T = det ? [0, 0.15, 0.4, 0.6, 0.8, 1.0, 1.4, 1.75, 2.1, 2.45, 2.75, 2.9, 3.05, 3.2, MD] : [0, 0.3, 0.75, 1.25, 1.75, 2.25, 2.75, 3.2, MD]
  ends.forEach((at, side) => {
    const t = side ? T.map((v) => MD - v).reverse() : T, mid = side ? END : MD - END, top = (a: number) => endTop(a - mid)
    for (let i = 0; i < t.length - 1; i++) {
      const a = t[i], b = t[i + 1]
      brown.quad(at(a, SOFFIT), at(b, SOFFIT), at(b, top(b)), at(a, top(a)))
      brown.quad(at(a, top(a)), at(b, top(b)), at(b, top(b), -TH), at(a, top(a), -TH))
      brown.quad(at(b, ROOF, -TH), at(a, ROOF, -TH), at(a, top(a), -TH), at(b, top(b), -TH))
    }
    const lo = side ? 0.3 : 0.6, hi = side ? MD - 0.6 : MD - 0.3
    if (det) rect(black, at, lo, hi, SOFFIT + 0.3, 6.02, 0.03)
    const x = (a: number) => (side ? a - 0.13 : a)
    for (const [ch, l, r] of KINGS) {
      const paths = glyph(ch, det ? 4 : 2)
      if (det) { ink(bronze, paths, x(l), r - l, 6.2, 0.66, 0.1, at, 0, 0.1); ink(neon, paths, x(l), r - l, 6.2, 0.66, 0.045, at, 0.1, 0.03) }
      else ink(neon, paths, x(l), r - l, 6.2, 0.66, 0.11, at, 0.05, 0)
    }
    const edge = (f: (a: number) => number, w: number) => strokes(neon, [t.map((a) => [a, f(a)] as Pt)], { width: w, depth: 0.03, flat: true, place: (u, v, e) => at(Math.min(MD - 0.05, Math.max(0.05, u)), v, 0.03 + e) })
    edge((a) => top(a) - 0.1, det ? 0.045 : 0.09); edge(() => SOFFIT + 0.1, det ? 0.045 : 0.09)
    if (det) { edge((a) => top(a) - 0.2, 0.035); edge(() => SOFFIT + 0.2, 0.035) }
    // Gilt shell on the crest.
    crown(gilt, at, mid, 7.26, 0.62, -0.3, det)
  })
  /** Letter strokes scaled into a box, with even weight. */
  function ink(p: Part, paths: Pt[][], l: number, w: number, z: number, h: number, wt: number, at: At, d: number, depth: number, turn?: (u: number, v: number) => Pt) {
    strokes(p, paths.map((q) => q.map(([u, v]) => [u * w, v * h] as Pt)), { width: wt, depth, flat: !depth, place: (u, v, e) => { const [s, y] = turn ? turn(u, v) : [l + u, z + v]; return at(s, y, d + e) } })
  }
  /** A fan of gilt shell between two scrolls, seen from both sides. */
  function crown(p: Part, at: At, c: number, z: number, h: number, d: number, fine: boolean) {
    const plate = (r: Pt[]) => { raised(p, at, r, d, d + 0.22); outlines(p, [{ ring: r }], { depth: 0, place: (u, v, w) => at(u, v, d - w), flat: true }) }
    const k = fine ? 8 : 4, fan: Pt[] = [[c - h * 0.5, z], [c + h * 0.5, z]]
    for (let i = 0; i <= k * 2; i++) { const g = (Math.PI * i) / (k * 2), r = fine && i % 2 ? 0.84 : 1; fan.push([c + h * 0.85 * r * Math.cos(g), z + h * 0.35 + h * 0.65 * r * Math.sin(g)]) }
    plate(fan)
    for (const q of [-1, 1]) {
      const m = c + q * h * 1.15, y = z + h * 0.24
      plate(disc(m, y, h * 0.42, h * 0.36, fine ? 10 : 6))
      if (fine && h > 0.5) { shape(brown, at, disc(m, y, h * 0.27, h * 0.23, 10), d + 0.24); shape(p, at, disc(m, y, h * 0.17, h * 0.14, 8), d + 0.26) }
    }
    if (fine && h > 0.5) for (const g of [0.25, 0.4, 0.5, 0.6, 0.75]) strokes(brown, [[0.45, 0.9].map((t) => [c + h * 0.8 * t * Math.cos(Math.PI * g), z + h * 0.35 + h * 0.6 * t * Math.sin(Math.PI * g)] as Pt)], { width: h * 0.045, depth: 0, flat: true, place: (u, v) => at(u, v, d + 0.24) })
  }
  // The black programme board, blank, and the name over it.
  const board = (s: number) => { const a = Math.abs(s); return a < 5.35 ? 6.7 - 0.66 * (a / 5.35) ** 2 : over(s) - 0.28 }
  if (det) strip(black, (s) => under(s) + 0.3, board, 0.03, 7.25)
  for (const [ch, l0, r0] of NAME) {
    const l = (l0 - 0.1) * 0.96, w = (r0 - l0) * 0.96, m = l + w / 2, g = Math.atan(-0.052 * m), z = 7.03 - 0.026 * m * m, H = 0.82
    const turn = (u: number, v: number): Pt => [m + (u - w / 2) * Math.cos(g) - v * Math.sin(g), z + (u - w / 2) * Math.sin(g) + v * Math.cos(g)]
    const paths = glyph(ch, det ? 5 : 2)
    if (det) { ink(bronze, paths, 0, w, 0, H, 0.14, M, 0, 0.13, turn); ink(neon, paths, 0, w, 0, H, 0.055, M, 0.13, 0.03, turn) }
    else ink(neon, paths, 0, w, 0, H, 0.15, M, 0.05, 0, turn)
  }
  // White tubes along the edges.
  const tube = (f: (s: number) => number, w: number) => strokes(neon, [S.map((s) => [Math.max(-MH + 0.05, Math.min(MH - 0.05, s)), f(s)] as Pt)], { width: w, depth: 0.03, flat: true, place: (u, v, e) => M(u, v, 0.03 + e) })
  tube((s) => over(s) - 0.1, det ? 0.05 : 0.1); tube((s) => under(s) + 0.1, det ? 0.05 : 0.1)
  if (det) { tube((s) => over(s) - 0.21, 0.035); tube((s) => under(s) + 0.21, 0.035) }
  // Gilt cresting: shells along the low wings, a beaded strip up the arch,
  // the great shell over the middle, and the cartouches on the corner piers.
  crown(gilt, M, 0, 8.28, 0.95, -0.3, det)
  if (det) shape(brown, M, disc(0, 8.62, 0.2, 0.2, 12), -0.05)
  for (const q of [-1, 1]) {
    for (const s of det ? [5.65, 6.2, 6.75, 7.3] : [5.9, 7.0]) crown(gilt, M, q * s, over(s) - 0.02, det ? (s === 6.2 || s === 7.3 ? 0.42 : 0.3) : 0.55, -0.3, det)
    if (!det) continue
    const run = [0.75, 1.55, 2.35, 3.15, 3.9]
    raised(gilt, M, ([...run.map((s) => [q * s, over(s) - 0.02] as Pt), ...run.slice().reverse().map((s) => [q * s, over(s) + 0.13] as Pt)]), -0.35, -0.15)
    for (const s of run.slice(1)) raised(gilt, M, [[q * s - 0.14, over(s) + 0.05], [q * s + 0.14, over(s) + 0.05], [q * s, over(s) + 0.36]], -0.32, -0.18)
    raised(gilt, M, [[0, -0.55], [0.13, -0.3], [0.05, -0.08], [0.2, 0.15], [0.12, 0.42], [0, 0.55], [-0.12, 0.42], [-0.2, 0.15], [-0.05, -0.08], [-0.13, -0.3]].map(([u, v]) => [q * 7.6 + u, 5.4 + v] as Pt), 0, 0.07)
  }
  // Bulbs all over the soffit.
  if (det) for (let i = -14; i <= 14; i++) for (let j = 0; j < 5; j++) {
    const s = i * 0.53 + (j % 2) * 0.26, d = 0.7 + j * 0.56, z = under(s) - 0.01, r = 0.07
    if (Math.abs(s) > MH - 0.3) continue
    const c = [F(s - r, z, d), F(s, z, d + r), F(s + r, z, d), F(s, z, d - r)], tip = F(s, z - 0.11, d)
    for (let k = 0; k < 4; k++) lamp.tri(c[k], tip, c[(k + 1) % 4])
  }
  return { terra, orange, brown, brick, roof, neon, black, buff, bronze, gilt, door, lamp }
}

if (import.meta.main) for (const det of [false, true]) {
  const g = build(det)
  for (const p of new Set(Object.values(g))) lift(p) // the low model shares parts between names
  await save('Kings Theatre', 'nyc-kings-theatre', det, [
    { part: g.terra, material: finish('kings-terracotta', 0xe9dcc0) },
    { part: g.orange, material: finish('kings-ornament', 0xd99559) },
    { part: g.brown, material: finish('kings-marquee-brown', det ? 0x65493a : 0x55423a) },
    { part: g.brick, material: finish('kings-brick', 0xa9765f) },
    { part: g.roof, material: finish('kings-roof', 0xdad9d3) },
    { part: g.neon, material: finish('neon-white', 0xfff6e2) },
    ...(det ? [
      { part: g.black, material: finish('kings-black-glass', 0x34363d) },
      { part: g.buff, material: finish('kings-buff', 0xcdbb98) },
      { part: g.bronze, material: finish('kings-bronze', 0x8b6c4b) },
      { part: g.gilt, material: finish('kings-gilt', 0xe0ac4e, 0.3, 1) },
      { part: g.door, material: { ...PALETTE.entrance, color: 0x6d6157 } },
      { part: g.lamp, material: finish('lamp-bulbs', 0x8b6c4b) },
    ] : []),
  ], { bearing: 357.1, osm: 'way/250132955', height: FG + 25.3 })
}
