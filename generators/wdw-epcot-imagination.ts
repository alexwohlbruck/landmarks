/**
 * Imagination! pavilion, EPCOT (Walt Disney World): procedural, CC0-1.0.
 * bun generators/wdw-epcot-imagination.ts
 *
 * Two cut-off glass pyramids that run into each other, on a base of folded
 * orange planters and sloped, colour-banded walls, in front of a big pale show
 * building. Opened with the park in October 1982 (Wikipedia), its ride in March 1983.
 * An overhaul was announced in August 2026 and a permit filed in December 2026,
 * with no closing date yet: this is the pavilion as it stands before that work.
 *
 * Frame: x runs along the north front, y out of it; the placement's bearing is
 * 9.85 degrees. The origin is -81.55154, 28.37265. Heights in the code are above
 * the lidar's lowest return (29.59 m); G takes them to y = 0, the ground at the
 * west wall. The plaza in front is 0.6 to 2.2 m higher and runs into the base.
 *
 * Measured, from USGS 3DEP lidar (FL_Peninsular_FDEM_Orange_2018, public domain):
 *   - All eight glass faces, by plane fits (0.19 m rms): slope 1.36 to 1.40, about
 *     54.5 degrees. The cut that takes each top off falls east at 24 degrees.
 *     Tops 29.6 and 24.5 m; eaves 9.8 and 8.8 m (0.9 m less above y = 0).
 *   - Every roof step, the peaked monitor on the east side, the blue mass behind
 *     the small pyramid, the planters' tops and the batter of the corner blocks.
 * Plan: OpenStreetMap way/322542375 (ODbL), which the lidar agrees with to about
 *   0.5 m, and USGS NAIP (public domain) for the white roofs, the blue north walls
 *   and the red beams on the curved wing.
 * Measured on photos, through cameras fitted to the glass (errors 0.1 to 0.3 m):
 *   the glazed band under the eaves, the blue wall, the planters' folds, the colour
 *   bands, doors, both banners. The space frame is counted: 13 rows of 1.63 m.
 *
 * Photos. Commons = commons.wikimedia.org/wiki/File:
 *   "Epcot - 54163889191.jpg", Jeremy Thompson, CC BY 2.0, 18 Nov 2024 (north-east, dusk)
 *   "Batiment de Journey Into Imagination (Epcot) en janvier 2022.JPG", Benoit Prieur, CC0, 31 Jan 2022 (east)
 *   "Journey into Imagination.jpg", HAL333, CC BY-SA 4.0, 1 Sep 2019 (north)
 *   "Journey Into Imagination entrance.jpg", Michael Rivera, CC BY-SA 4.0, 18 Mar 2017 (north-east)
 *   "Epcot FlowerandGarden 2016 4 (25541814020).jpg", Jennifer Lynn, CC BY 2.0, 11 Mar 2016 (north)
 *   "Imagination Pavilion (29392468285).jpg", Theme Park Tourist, CC BY 2.0, 31 Aug 2016 (south-east)
 *   "Imagination! pavilion at Epcot.jpg", Benjamin D. Esham, CC BY-SA 4.0, 8 Jan 2005 (north-east)
 *   flickr.com/photos/kathika/2541223067 and /2541219799, Michael Gray, CC BY-SA 2.0, 23 May 2008 (east; north planter)
 *
 * Lettering. Both banners are the pavilion's own names, so they are lettered
 * (beyond "Famous signs" in STYLE.md, as the owner asked), each from its newest open
 * photo: "Journey into Imagination" from November 2024, "ImageWorks" from January
 * 2022. Either may go with the overhaul. Left off: "with Figment", the stars and the
 * figure, too small. The round sign out on the plaza stands apart, and its newest
 * photo is of 2019.
 *
 * Bars on the glass are drawn in the low model too, at half their number: the
 * triangle lattice is what the pavilion is known by, like a great window's tracery.
 *
 * Estimated: the height of the red beams (aerial only); the depth behind the
 * planters. Not photographed: the west and south walls of the show building, kept
 * plain and pale. No source names an architect; Wikipedia gives WED Enterprises, now
 * Walt Disney Imagineering, as designer.
 *
 * Night: the wash on the orange front follows the November 2024 photo. The pyramids
 * and the band under them stay dark, as they are there but for a few inside lights.
 */
import { Part, type MaterialSpec, type V3, sub, cross } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { writeBoth } from './wdw-dolphin'

type XY = [number, number]
/** The model's y = 0 in the lidar's heights above its lowest return (29.59 m): the ground at the west wall. */
const G = 0.9
const at = (u: number, v: number, z: number): V3 => [u, v, Math.max(0, z - G)]

// ---------------------------------------------------------- helpers ----
const area = (p: XY[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
/** Cut a counter-clockwise polygon into triangles. */
function ears(p: XY[]): [XY, XY, XY][] {
  const q = [...p], out: [XY, XY, XY][] = []
  const cr = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  while (q.length > 3) {
    const i = q.findIndex((b, k) => {
      const a = q[(k + q.length - 1) % q.length], c = q[(k + 1) % q.length]
      return cr(a, b, c) > 1e-9 && !q.some((x) => x !== a && x !== b && x !== c && cr(a, b, x) > -1e-9 && cr(b, c, x) > -1e-9 && cr(c, a, x) > -1e-9)
    })
    if (i < 0) throw new Error('polygon does not cut')
    out.push([q[(i + q.length - 1) % q.length], q[i], q[(i + 1) % q.length]]); q.splice(i, 1)
  }
  return [...out, q as [XY, XY, XY]]
}
/** A flat polygon in space, turned to face `want`. */
function face(part: Part, p: V3[], want: V3) {
  const n: V3 = [0, 0, 0]
  for (let i = 1; i < p.length - 1; i++) { const c = cross(sub(p[i], p[0]), sub(p[i + 1], p[0])); for (let k = 0; k < 3; k++) n[k] += c[k] }
  const q = n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0 ? [...p].reverse() : p
  for (let i = 1; i < q.length - 1; i++) {
    const c = cross(sub(q[i], q[0]), sub(q[i + 1], q[0]))
    if (Math.hypot(...c) > 1e-6) part.tri(q[0], q[i], q[i + 1])
  }
}
/** Keep the part of a convex polygon where `side` is not negative. */
function clip(p: V3[], side: (q: V3) => number): V3[] {
  const out: V3[] = []
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length], s = side(a), t = side(b)
    if (s >= 0) out.push(a)
    if ((s > 0 && t < 0) || (s < 0 && t > 0)) { const k = s / (s - t); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]) }
  })
  return out
}

// ------------------------------------------------------- pyramids ----
/** Slope of every glass face: lidar plane fits give 1.36 to 1.40 (54.5 degrees), all eight alike. */
const S = 1.4
/** Eave rectangle, eave height, ridge height, and the sloping cut that takes the top off, falling east at 24 degrees. */
type Pyramid = { u: XY; v: XY; eave: number; ridge: XY; cutEast: number; foot: number; inset: number }
const BIG: Pyramid = { u: [6.25, 38.5], v: [7.1, 35.5], eave: 9.75, ridge: [20.4, 29.6], cutEast: 27.05, foot: 8.15, inset: 1.05 }
const SMALL: Pyramid = { u: [-5.45, 20.9], v: [19.25, 41.95], eave: 8.75, ridge: [5.8, 24.5], cutEast: 21.87, foot: 7.2, inset: 1 }

type GlassFace = { ring: V3[]; n: V3; dir: V3; from: V3 }
function faces(p: Pyramid): Record<'N' | 'E' | 'S' | 'W' | 'top', GlassFace> {
  const [u0, u1] = p.u, [v0, v1] = p.v, r = (z: number) => (z - p.eave) / S
  const sw = at(u0, v0, p.eave), se = at(u1, v0, p.eave), ne = at(u1, v1, p.eave), nw = at(u0, v1, p.eave)
  const tip = at(p.ridge[0], (v0 + v1) / 2, p.ridge[1])
  const e = r(p.cutEast), tn = at(u1 - e, v1 - e, p.cutEast), ts = at(u1 - e, v0 + e, p.cutEast)
  const k = 1 / Math.hypot(1, S), up = (a: number, b: number): V3 => [a * S * k, b * S * k, k]
  const t = cross(sub(ts, tip), sub(tn, tip)), l = Math.hypot(...t)
  return {
    N: { ring: [ne, nw, tip, tn], n: up(0, 1), dir: [1, 0, 0], from: nw },
    E: { ring: [se, ne, tn, ts], n: up(1, 0), dir: [0, 1, 0], from: se },
    S: { ring: [sw, se, ts, tip], n: up(0, -1), dir: [1, 0, 0], from: sw },
    W: { ring: [nw, sw, tip], n: up(-1, 0), dir: [0, 1, 0], from: sw },
    top: { ring: [tip, ts, tn], n: [t[0] / l, t[1] / l, t[2] / l], dir: [0, 1, 0], from: ts },
  }
}
/**
 * The space frame on one face: level bars and two families of 60-degree bars,
 * each cut to what shows of the face, and its edges. Flat strips: the depth of a bar never shows.
 */
function lattice(part: Part, f: GlassFace, ring: V3[], row: number, w: number, edge: number) {
  if (ring.length < 3) return
  const e = f.dir, s0 = cross(f.n, e), s: V3 = s0[2] < 0 ? [-s0[0], -s0[1], -s0[2]] : s0
  const to = (p: V3): XY => { const d = sub(p, f.from); return [d[0] * e[0] + d[1] * e[1] + d[2] * e[2], d[0] * s[0] + d[1] * s[1] + d[2] * s[2]] }
  const back = (a: number, b: number, o: number): V3 => [0, 1, 2].map((k) => f.from[k] + e[k] * a + s[k] * b + f.n[k] * o) as V3
  const flat = ring.map(to), poly = area(flat) < 0 ? flat.reverse() : flat
  const strip = (a: XY, b: XY, wide: number, o: number) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.3) return
    const x = -(b[1] - a[1]) / l * wide / 2, y = (b[0] - a[0]) / l * wide / 2
    face(part, [back(a[0] - x, a[1] - y, o), back(b[0] - x, b[1] - y, o), back(b[0] + x, b[1] + y, o), back(a[0] + x, a[1] + y, o)], f.n)
  }
  /** The stretch of the line a + t d inside the face. */
  const line = (a: XY, d: XY) => {
    let t0 = -1e3, t1 = 1e3
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length], nx = -(q[1] - p[1]), ny = q[0] - p[0], den = nx * d[0] + ny * d[1], num = nx * (p[0] - a[0]) + ny * (p[1] - a[1])
      if (Math.abs(den) < 1e-9) { if (num > 0) t1 = -1e4 } else if (den > 0) t0 = Math.max(t0, num / den); else t1 = Math.min(t1, num / den)
    })
    if (t1 > t0) strip([a[0] + d[0] * t0, a[1] + d[1] * t0], [a[0] + d[0] * t1, a[1] + d[1] * t1], w, 0.05)
  }
  const side = row * 2 / Math.sqrt(3), top = Math.max(...poly.map((p) => p[1])), wide = Math.max(...poly.map((p) => p[0]))
  for (let k = 1; k * row < top; k++) line([0, k * row], [1, 0])
  for (let x = -Math.ceil(top / side); x * side < wide + top; x++) { line([x * side, 0], [0.5, Math.sqrt(3) / 2]); line([x * side, 0], [-0.5, Math.sqrt(3) / 2]) }
  const c: XY = [poly.reduce((a, p) => a + p[0], 0) / poly.length, poly.reduce((a, p) => a + p[1], 0) / poly.length]
  if (edge) poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = -(b[1] - a[1]) / l * edge / 2, y = (b[0] - a[0]) / l * edge / 2
    const sgn = (c[0] - a[0]) * x + (c[1] - a[1]) * y > 0 ? 1 : -1
    strip([a[0] + x * sgn, a[1] + y * sgn], [b[0] + x * sgn, b[1] + y * sgn], edge, 0.07)
  })
}

// ----------------------------------------------------------- signs ----
/** Condensed capitals of the "Journey into Imagination" banner: height 1, centre-lines, and each letter's width. */
const GLYPHS: Record<string, [number, (p: Pen) => void]> = {
  J: [0.36, (p) => p.moveTo([0.3, 1]).lineTo([0.3, 0.2]).quadTo([0.29, 0.02], [0.14, 0.02], 3).lineTo([0, 0.06])],
  O: [0.36, (p) => p.moveTo([0, 0.2]).lineTo([0, 0.8]).quadTo([0.02, 1], [0.16, 1], 3).quadTo([0.32, 1], [0.32, 0.8], 3).lineTo([0.32, 0.2]).quadTo([0.32, 0], [0.16, 0], 3).quadTo([0.02, 0], [0, 0.2], 3)],
  U: [0.36, (p) => p.moveTo([0, 1]).lineTo([0, 0.2]).quadTo([0.02, 0], [0.16, 0], 3).quadTo([0.32, 0], [0.32, 0.2], 3).lineTo([0.32, 1])],
  R: [0.36, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.16, 1]).quadTo([0.32, 1], [0.32, 0.76], 3).quadTo([0.32, 0.5], [0.16, 0.5], 3).lineTo([0, 0.5]); p.moveTo([0.18, 0.5]).lineTo([0.33, 0]) }],
  N: [0.38, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.34, 0]).lineTo([0.34, 1])],
  E: [0.3, (p) => { p.moveTo([0.28, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.28, 0]); p.moveTo([0, 0.52]).lineTo([0.24, 0.52]) }],
  Y: [0.4, (p) => { p.moveTo([0, 1]).lineTo([0.18, 0.45]).lineTo([0.36, 1]); p.moveTo([0.18, 0.45]).lineTo([0.18, 0]) }],
  I: [0.06, (p) => p.moveTo([0.02, 0]).lineTo([0.02, 1])],
  T: [0.36, (p) => { p.moveTo([-0.02, 1]).lineTo([0.34, 1]); p.moveTo([0.16, 1]).lineTo([0.16, 0]) }],
  M: [0.48, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.22, 0.1]).lineTo([0.44, 1]).lineTo([0.44, 0])],
  A: [0.4, (p) => { p.moveTo([0, 0]).lineTo([0.18, 1]).lineTo([0.36, 0]); p.moveTo([0.06, 0.3]).lineTo([0.3, 0.3]) }],
  G: [0.36, (p) => p.moveTo([0.32, 0.75]).quadTo([0.32, 1], [0.16, 1], 3).quadTo([0, 1], [0, 0.8], 3).lineTo([0, 0.2]).quadTo([0, 0], [0.16, 0], 3).quadTo([0.32, 0], [0.32, 0.2], 3).lineTo([0.32, 0.48]).lineTo([0.18, 0.48])],
}

/** The two-ended banner, its place triangulated from the 2024 and the older front photo. It hangs across the way in, facing east, and reads from south to north. */
const BANNER = { left: [29, 37.75] as XY, right: [26.1, 44.6] as XY, zLeft: 6.05, zRight: 6.6, high: 1.4 }

function banner(P: Parts) {
  const { left: a, right: b, zLeft, zRight, high } = BANNER, l = Math.hypot(b[0] - a[0], b[1] - a[1])
  const n: XY = [-(b[1] - a[1]) / l * -1, (b[0] - a[0]) / l * -1], tilt = (zRight - zLeft)
  /** t along (0 to 1), h in banner heights, o toward the reader. */
  const pt = (t: number, h: number, o: number): V3 => at(a[0] + (b[0] - a[0]) * t + n[0] * o, a[1] + (b[1] - a[1]) * t + n[1] * o, zLeft + tilt * t + h * high)
  const front: V3 = [n[0], n[1], 0], rear: V3 = [-n[0], -n[1], 0]
  const sheet = (part: Part, t0: number, t1: number, low: [number, number], up: [number, number], o: number) => {
    const p = [pt(t0, low[0], o), pt(t1, low[1], o), pt(t1, up[1], o), pt(t0, up[0], o)]
    face(part, p, front)
    face(part, p.map((q) => [q[0] - n[0] * 0.05, q[1] - n[1] * 0.05, q[2]] as V3), rear)
  }
  sheet(P.purple, -0.01, 0.62, [-0.75, -1.08], [0, -0.3], 0)
  sheet(P.red, -0.025, 0.8, [-0.28, -0.62], [0.6, 0.2], 0.1)
  // The sheet runs from crimson through orange to yellow.
  sheet(P.red, 0, 0.42, [0, 0], [1, 1], 0.2); sheet(P.orange, 0.42, 0.6, [0, 0], [1, 1], 0.2); sheet(P.amber, 0.6, 1, [0, 0], [1, 1], 0.2)
  // The wires it hangs from. `beam` takes heights above the lidar's zero.
  const wire = (p: V3, q: V3) => beam(P.frame, [p[0], p[1], p[2] + G], [q[0], q[1], q[2] + G], 0.08, 0.08)
  wire(pt(0, 0.9, 0.2), at(33, 36.4, 7)); wire(pt(1, 0.9, 0.2), at(22.6, 43.4, 6.6))
  const word = (text: string, t0: number, t1: number, h0: number, h1: number) => {
    const cap = (h1 - h0) * high, adv = [...text].map((c) => GLYPHS[c][0]), gap = 0.17, w = adv.reduce((s, x) => s + x, 0) + gap * (text.length - 1)
    const k = text === 'I' ? 0.6 : ((t1 - t0) * l) / w   // metres per letter unit along the banner
    let x = 0
    ;[...text].forEach((c, i) => {
      const pen = new Pen(); GLYPHS[c][1](pen); pen.translate(x + 0.04)
      strokes(P.frame, pen.paths, { width: 0.15, depth: 0.03, flat: true, place: (u, v, o) => { const q = pt(t0 + u * k / l, h0, 0.22 + o); return [q[0], q[1], q[2] + v * cap] } })
      x += adv[i] + gap
    })
  }
  word('J', 0.06, 0.105, 0.13, 0.74); word('OURNEY', 0.12, 0.385, 0.24, 0.7); word('INTO', 0.43, 0.575, 0.25, 0.7)
  word('I', 0.608, 0.628, 0.18, 0.76); word('MAGINATION', 0.642, 0.965, 0.26, 0.7)
}

/** ImageWorks' banner over the east doors, traced from the January 2022 photo; reads from south to north. */
function imageworks(P: Parts) {
  const v0 = 20.35, v1 = 25.2, z0 = 4.85, z1 = 5.75, u = 40.62, K = (v1 - v0) / 1455
  face(P.amber, [at(u, v0, z0), at(u, v1, z0), at(u, v1, z1), at(u, v0, z1)], [1, 0, 0])
  face(P.amber, [at(u - 0.05, v0, z0), at(u - 0.05, v1, z0), at(u - 0.05, v1, z1), at(u - 0.05, v0, z1)], [-1, 0, 0])
  const pen = new Pen(), L = (...p: Pt[]) => { pen.moveTo(p[0]); p.slice(1).forEach((q) => pen.lineTo(q)) }, O = (x: number, y: number, r: number, n = 8) => pen.circle([x, y], r, r, n)
  L([288, 165], [288, 270]); L([260, 272], [314, 272]); L([264, 163], [310, 163]); O(285, 130, 18)
  L([345, 250], [345, 155], [382, 215], [418, 155], [418, 222]); O(346, 232, 18); O(416, 238, 15)
  pen.moveTo([470, 240]).lineTo([470, 182]).quadTo([472, 152], [500, 152], 3).quadTo([530, 152], [530, 182], 3).lineTo([530, 240]); L([470, 202], [530, 202])
  pen.moveTo([632, 162]).quadTo([605, 138], [578, 160], 3).quadTo([552, 190], [578, 228], 3).quadTo([610, 255], [640, 225], 3).lineTo([648, 196]).lineTo([608, 196])
  L([682, 146], [736, 146]); L([736, 190], [684, 190], [684, 240], [736, 240])
  L([772, 146], [782, 245], [815, 188], [848, 245], [858, 108]); O(772, 130, 16); O(858, 136, 28)
  O(942, 195, 50, 14); O(942, 195, 31, 10); O(942, 195, 9, 6)
  pen.moveTo([1022, 240]).lineTo([1022, 172]).quadTo([1026, 140], [1056, 140], 3).quadTo([1086, 142], [1084, 168], 3).quadTo([1080, 194], [1022, 196], 3); L([1056, 196], [1108, 266]); O(1120, 282, 20)
  L([1133, 156], [1138, 226]); O(1132, 142, 14); L([1196, 130], [1140, 186], [1200, 230])
  pen.moveTo([1292, 136]).quadTo([1268, 104], [1236, 120], 3).quadTo([1212, 146], [1244, 170], 3).quadTo([1300, 190], [1290, 222], 3).quadTo([1262, 262], [1222, 226], 4)
  strokes(P.purple, pen.paths, { width: 11, depth: 0.03, flat: true, place: (x, y, o) => at(u + 0.03 + o, v0 + (x - 70) * K, z1 - 0.02 - (y - 88) * K) })
}

// -------------------------------------------------------- the base ----
type Name = 'glass' | 'band' | 'window' | 'frame' | 'wall' | 'blue' | 'amber' | 'orange' | 'red' | 'maroon' | 'foliage' | 'purple'
type Parts = Record<Name, Part>

function build(detail: boolean) {
  const mk = () => new Part()
  const glass = mk(), band = mk(), wall = mk(), blue = mk(), orange = mk(), red = mk()
  // Six colours far off: the bars share the pale wall, the four oranges and reds become two, the doors join the dark glass.
  const P: Parts = detail
    ? { glass, band, window: mk(), wall, blue, orange, red, frame: mk(), amber: mk(), maroon: mk(), foliage: mk(), purple: mk() }
    : { glass, band, window: band, wall, blue, orange, red, frame: wall, amber: orange, maroon: red, foliage: mk(), purple: mk() }
  const north = (a: XY, b: XY) => Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) && b[0] < a[0]
  /** A walled block with a flat roof, and close up a parapet with a back to it. North walls are blue, the rest pale. */
  const block = (p: XY[], z0: number, z: number, lip: number, paint?: (a: XY, b: XY) => Part) => {
    const top = z + lip
    p.forEach((a, i) => { const b = p[(i + 1) % p.length]; face(paint ? paint(a, b) : north(a, b) ? P.blue : P.wall, [at(...a, z0), at(...b, z0), at(...b, top), at(...a, top)], [b[1] - a[1], a[0] - b[0], 0]) })
    const roofZ = detail ? z : top
    for (const t of ears(p)) face(P.frame, t.map((q) => at(...q, roofZ)), [0, 0, 1])
    if (!detail) return
    const w = 0.35, inner = p.map((q, i): XY => {
      const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length]
      const d = (x: XY, y: XY): XY => { const l = Math.hypot(y[0] - x[0], y[1] - x[1]); return [-(y[1] - x[1]) / l, (y[0] - x[0]) / l] }
      const m = d(a, q), n = d(q, b), k = w / (1 + m[0] * n[0] + m[1] * n[1])
      return [q[0] + (m[0] + n[0]) * k, q[1] + (m[1] + n[1]) * k]
    })
    p.forEach((a, i) => {
      const j = (i + 1) % p.length, b = p[j], c = inner[i], d = inner[j]
      face(P.frame, [at(...a, top), at(...b, top), at(...d, top), at(...c, top)], [0, 0, 1])
      face(P.wall, [at(...c, roofZ), at(...d, roofZ), at(...d, top), at(...c, top)], [a[1] - b[1], b[0] - a[0], 0])
    })
  }

  // The white show building, in two steps, and the low curved wing to the theatre next door.
  block([[-51.9, -38.5], [27, -38.7], [38.3, -28.8], [38.3, 4.8], [30, 12], [5, 27.7], [-51.9, 27.7]], 0, 10.9, 0.4)
  block([[-38.4, -22.1], [2.7, -22.1], [2.7, -6.5], [38.3, -6.5], [38.3, 6.2], [35.3, 6.2], [35.3, 10.5], [34, 12], [10, 12], [10, 25], [6, 27.5], [-20.8, 27.5], [-20.8, 14.9], [-38.4, 14.9]], 10.5, 13.7, 0.5)
  const curve: XY[] = detail ? [[57.4, -20.6], [54.2, -19.6], [52, -16.6], [50.2, -12.6], [49, -8.4], [48.2, -4], [47.6, 0.4], [47.2, 5]] : [[57.4, -20.6], [52, -16.6], [49, -8.4], [47.2, 5]]
  block([[38.3, -38.7], [64.7, -38.8], [51.9, -26.9], ...curve, [38.3, 5]], 0, 7.4, 0.25, (a, b) => (a[1] > -21 && a[0] < 58 && b[1] > a[1] - 1 ? P.blue : P.wall))
  if (detail) for (let i = 1; i < curve.length - 1; i++) for (const t of [0, 0.5]) {
    // The red beams that stand out over the planting, seen from above only: their height is an estimate.
    const a = curve[i], b = curve[i + 1], x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
    beam(P.red, [x - n[0] * 0.1, y - n[1] * 0.1, 6.5], [x + n[0] * 1.9, y + n[1] * 1.9, 6.5], 0.22, 0.3)
  }
  // The peaked monitor along the east side, hipped at its south end.
  {
    const a = at(28.9, 12.5, 13.7), b = at(28.9, -3.4, 13.7), c = at(36.2, -3.4, 13.7), d = at(35.5, 9.8, 13.7), r0 = at(32.7, 12.5, 17.7), r1 = at(32.7, -0.6, 17.7)
    face(P.wall, [a, b, r1, r0], [-1, 0, 1]); face(P.wall, [c, d, r0, r1], [1, 0, 1]); face(P.wall, [b, c, r1], [0, -1, 1])
  }
  // The blue mass behind the small pyramid, its west end sloped like the glass.
  {
    const s: XY[] = [[-14.4, 6.6], [-7.3, 17.15], [2, 17.15]], n = 30.5, f = 26.9
    face(P.blue, [at(-14.4, n, 0), at(2, n, 0), at(2, n, 17.15), at(-7.3, n, 17.15), at(-14.4, n, 6.6)], [0, 1, 0])
    face(P.wall, [at(-14.4, f, 6.6), at(2, f, 6.6), at(2, f, 17.15), at(-7.3, f, 17.15)], [0, -1, 0])
    face(P.blue, [at(-14.4, f, 0), at(-14.4, n, 0), at(-14.4, n, 6.6), at(-14.4, f, 6.6)], [-1, 0, 0])
    face(P.blue, [at(s[0][0], f, s[0][1]), at(s[0][0], n, s[0][1]), at(s[1][0], n, s[1][1]), at(s[1][0], f, s[1][1])], [-1, 0, 1])
    face(P.frame, [at(-7.3, f, 17.15), at(2, f, 17.15), at(2, n, 17.15), at(-7.3, n, 17.15)], [0, 0, 1])
  }
  if (detail) box(P.wall, P.frame, [-9.5, -19.6], [-4.5, -16.4], 13.7, 15.1)

  // Glass, its frame, and the leaning glazed band under each eave.
  const row = detail ? 1.63 : 3.26, bar = detail ? 0.11 : 0.27, edge = detail ? 0.2 : 0.4
  const F = faces(BIG), H = faces(SMALL)
  for (const f of [...Object.values(F), ...Object.values(H)]) face(P.glass, f.ring, f.n)
  const z = (q: V3) => q[2] + G, roofline = (q: V3) => z(q) - 13.7
  const smallE = (q: V3) => z(q) - (SMALL.eave + S * (SMALL.u[1] - q[0])), smallS = (q: V3) => z(q) - (SMALL.eave + S * (q[1] - SMALL.v[0]))
  const bigN = (q: V3) => z(q) - (BIG.eave + S * (BIG.v[1] - q[1])), bigW = (q: V3) => z(q) - (BIG.eave + S * (q[0] - BIG.u[0]))
  // Each frame is cut to what shows outside the other pyramid and over the roofs.
  for (const [f, ...cuts] of [[F.N, smallE], [F.E], [F.S], [F.W, smallS, roofline], [F.top], [H.N], [H.E, bigN], [H.S, bigW, roofline], [H.W], [H.top]] as [GlassFace, ...((q: V3) => number)[]][])
    lattice(P.frame, f, cuts.reduce(clip, f.ring), row, bar, edge)
  // Beside the valley a sliver of each face looks out past the other pyramid's next face too.
  for (const [f, ...cuts] of [[F.W, smallE, (q: V3) => -smallS(q), roofline], [H.E, bigW, (q: V3) => -bigN(q)]] as [GlassFace, ...((q: V3) => number)[]][])
    lattice(P.frame, f, cuts.reduce(clip, f.ring), row, bar, 0)
  let pane = 0
  const glaze = (window: Part, p: V3[], n: V3, count: number) => { const a = pane % 250, r = Math.floor(pane / 250); pane += count; const c = cross(sub(p[1], p[0]), sub(p[2], p[0])), uv = [[a, r], [a + count, r], [a + count, r + 1], [a, r + 1]]; if (c[0] * n[0] + c[1] * n[1] + c[2] * n[2] > 0) window.quad(p[0], p[1], p[2], p[3], uv); else window.quad(p[1], p[0], p[3], p[2], [uv[1], uv[0], uv[3], uv[2]]) }
  for (const [p, sides] of [[BIG, 'NES'], [SMALL, 'NEW']] as const) for (const side of sides) {
    const [u0, u1] = p.u, [v0, v1] = p.v, i = p.inset
    const [a, b, c, d]: [XY, XY, XY, XY] = side === 'N' ? [[u1, v1], [u0, v1], [u1 - i, v1 - i], [u0 + i, v1 - i]] : side === 'E' ? [[u1, v0], [u1, v1], [u1 - i, v0 + i], [u1 - i, v1 - i]]
      : side === 'S' ? [[u0, v0], [u1, v0], [u0 + i, v0 + i], [u1 - i, v0 + i]] : [[u0, v1], [u0, v0], [u0 + i, v1 - i], [u0 + i, v0 + i]]
    const n: V3 = side === 'N' ? [0, 1, -0.6] : side === 'E' ? [1, 0, -0.6] : side === 'S' ? [0, -1, -0.6] : [-1, 0, -0.6], l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.round(l / 1.88)
    const low = p.eave - 0.25
    glaze(P.band, [at(...c, p.foot), at(...d, p.foot), at(...b, low), at(...a, low)], n, k)
    face(P.frame, [at(...a, low), at(...b, low), at(...b, p.eave), at(...a, p.eave)], [n[0], n[1], 0])
    if (detail && side !== 'S') {
      const o = 0.06, out = (q: XY, h: number): V3 => at(q[0] + n[0] * o, q[1] + n[1] * o, h), mix = (s: XY, t: XY, f: number): XY => [s[0] + (t[0] - s[0]) * f, s[1] + (t[1] - s[1]) * f]
      const bars = (s: V3, t: V3) => { const e: V3 = Math.abs(n[0]) > 0.5 ? [0, 0.07, 0] : [0.07, 0, 0]; face(P.frame, [[s[0] - e[0], s[1] - e[1], s[2]], [s[0] + e[0], s[1] + e[1], s[2]], [t[0] + e[0], t[1] + e[1], t[2]], [t[0] - e[0], t[1] - e[1], t[2]]], n) }
      for (let j = 0; j < k; j++) { bars(out(mix(a, b, j / k), low), out(mix(c, d, (j + 0.5) / k), p.foot)); bars(out(mix(a, b, (j + 1) / k), low), out(mix(c, d, (j + 0.5) / k), p.foot)) }
      face(P.frame, [out(c, p.foot - 0.08), out(d, p.foot - 0.08), out(d, p.foot + 0.1), out(c, p.foot + 0.1)], n)
    }
  }
  // The blue wall under the big pyramid, and the dark one under the small.
  const skirt = (part: Part, p: Pyramid, z0: number, list: string) => {
    const u0 = p.u[0] + p.inset, u1 = p.u[1] - p.inset, v0 = p.v[0] + p.inset, v1 = p.v[1] - p.inset
    if (list.includes('N')) face(part, [at(u1, v1, z0), at(u0, v1, z0), at(u0, v1, p.foot), at(u1, v1, p.foot)], [0, 1, 0])
    if (list.includes('E')) face(part, [at(u1, v0, z0), at(u1, v1, z0), at(u1, v1, p.foot), at(u1, v0, p.foot)], [1, 0, 0])
    if (list.includes('W')) face(part, [at(u0, v1, z0), at(u0, v0, z0), at(u0, v0, p.foot), at(u0, v1, p.foot)], [-1, 0, 0])
  }
  skirt(P.blue, BIG, 4.7, 'NE'); skirt(detail ? P.red : P.maroon, SMALL, 0, 'NEW')
  const e = BIG.u[1] - BIG.inset, nn = BIG.v[1] - BIG.inset
  face(P.maroon, [at(e, 8, 0), at(e, nn, 0), at(e, nn, 4.7), at(e, 8, 4.7)], [1, 0, 0]); face(P.maroon, [at(e, nn, 0), at(18, nn, 0), at(18, nn, 4.7), at(e, nn, 4.7)], [0, 1, 0])

  // Doors: the ride's in the corner between the pyramids, ImageWorks' in the east front.
  const doors = (a: XY, b: XY, n: XY, z0: number, z1: number, k: number) => {
    const m: XY = [n[0] * 0.05, n[1] * 0.05], g = (q: XY, h: number, o = 1): V3 => at(q[0] + m[0] * o, q[1] + m[1] * o, h)
    glaze(P.window, [g(a, z0), g(b, z0), g(b, z1), g(a, z1)], [n[0], n[1], 0], k)
    if (!detail) return
    for (let i = 0; i <= k; i++) { const c: XY = [a[0] + (b[0] - a[0]) * i / k, a[1] + (b[1] - a[1]) * i / k], t: XY = [Math.abs(n[1]) * 0.07, Math.abs(n[0]) * 0.07]; face(P.frame, [g([c[0] - t[0], c[1] - t[1]], z0, 2), g([c[0] + t[0], c[1] + t[1]], z0, 2), g([c[0] + t[0], c[1] + t[1]], z1, 2), g([c[0] - t[0], c[1] - t[1]], z1, 2)], [n[0], n[1], 0]) }
    const zt = z0 + (z1 - z0) * 0.72; face(P.frame, [g(a, zt, 2), g(b, zt, 2), g(b, zt + 0.16, 2), g(a, zt + 0.16, 2)], [n[0], n[1], 0])
  }
  doors([28, nn], [20.4, nn], [0, 1], 1.6, 4.7, 6); doors([e, 18.4], [e, 25], [1, 0], 1.7, 4.3, 5)

  /** Which orange a height gets: the paint darkens downward in level bands. */
  const BANDS: [number, Part][] = detail ? [[4.05, P.maroon], [5.1, P.red], [6.2, P.orange], [99, P.amber]] : [[4.6, P.red], [99, P.orange]]
  const banded = (p: V3[], want: V3) => { let z0 = -9; for (const [z1, part] of BANDS) { const a = z0, q = clip(clip(p, (x) => x[2] + G - a), (x) => z1 - x[2] - G); if (q.length > 2) face(part, q, want); z0 = z1 } }
  /** A battered block: foot and top rectangles [u0, v0, u1, v1]. */
  type Rect = [number, number, number, number]
  const ring = (r: Rect, h: number): V3[] => [at(r[0], r[1], h), at(r[2], r[1], h), at(r[2], r[3], h), at(r[0], r[3], h)]
  const batter = (foot: Rect, z0: number, top: Rect, z1: number, open = '', cap = P.amber) => {
    const a = ring(foot, z0), b = ring(top, z1), n: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
    ;['S', 'E', 'N', 'W'].forEach((s, i) => { if (!open.includes(s)) banded([a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]], n[i]) })
    face(cap, b, [0, 0, 1])
    // Below the plaza the walls go straight down to y = 0, into the ground the map draws.
    if (z0 > G) { const c = ring(foot, 0); ['S', 'E', 'N', 'W'].forEach((s, i) => { if (!open.includes(s)) face(P.maroon, [c[i], c[(i + 1) % 4], a[(i + 1) % 4], a[i]], n[i]) }) }
  }
  /** A planter box hung on a front: top, fold and foot rectangles, and its bed. */
  const planter = (top: Rect, zt: number, fold: Rect, zf: number, foot: Rect, z0: number, open = '') => {
    const r = [ring(foot, z0), ring(fold, zf), ring(top, zt)], n: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
    ;['S', 'E', 'N', 'W'].forEach((s, i) => {
      if (open.includes(s)) return
      const j = (i + 1) % 4
      face(P.orange, [r[1][i], r[1][j], r[2][j], r[2][i]], n[i]); face(P.red, [r[0][i], r[0][j], r[1][j], r[1][i]], [n[i][0], n[i][1], -0.5])
    })
    face(P.red, r[0], [0, 0, -1]); face(P.orange, r[2], [0, 0, 1])
    if (detail) hedge([[top[0] + 0.35, top[1] + 0.35], [top[2] - 0.35, top[1] + 0.35], [top[2] - 0.35, top[3] - 0.35], [top[0] + 0.35, top[3] - 0.35]], zt)
  }
  /** A bed of bougainvillea: uneven top, soft edge. */
  const hedge = (q: [XY, XY, XY, XY], z0: number) => {
    const [a, b, c, d] = q, along = Math.hypot(b[0] - a[0], b[1] - a[1]), deep = Math.hypot(d[0] - a[0], d[1] - a[1])
    if (deep > along) return hedge([b, c, d, a], z0)
    const n = Math.max(2, Math.round(along / 1.3)), mix = (s: XY, t: XY, f: number): XY => [s[0] + (t[0] - s[0]) * f, s[1] + (t[1] - s[1]) * f]
    const rows = Array.from({ length: n + 1 }, (_, i) => {
      const f = i / n, l = mix(a, b, f), r = mix(d, c, f), end = i === 0 || i === n ? 0.35 : 1, h = (0.85 + 0.25 * Math.sin(i * 2.4 + a[0]) + 0.1 * Math.sin(i * 5.1)) * end
      return [at(...l, z0), at(...mix(l, r, 0.22), z0 + h), at(...mix(l, r, 0.78), z0 + h * 0.9), at(...r, z0)]
    })
    const mid: V3 = at((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, z0 - 1.5)
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const p = [rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1]]; const m = p[0].map((_, k) => (p[0][k] + p[2][k]) / 2) as V3; for (const t of [[p[0], p[1], p[2]], [p[0], p[2], p[3]]]) face(P.foliage, t, [(m[0] - mid[0]) * 0.2, m[1] - mid[1], m[2] - mid[2]]) }
    for (const i of [0, n]) face(P.foliage, rows[i], sub(rows[i][0], mid))
  }
  /** The long folded canopy, swept along its outer edge (building on the left hand): lip, planting, soffit. */
  const canopy = (line: XY[], beds: number[], top = 6.65, fold = 5.45, foot = 4.75) => {
    const off = (d: number): XY[] => line.map((q, i) => {
      const dir = (x: XY, y: XY): XY => { const l = Math.hypot(y[0] - x[0], y[1] - x[1]); return [-(y[1] - x[1]) / l, (y[0] - x[0]) / l] }
      const m = i ? dir(line[i - 1], q) : dir(q, line[1]), n = i < line.length - 1 ? dir(q, line[i + 1]) : m, k = d / (1 + m[0] * n[0] + m[1] * n[1])
      return [q[0] + (m[0] + n[0]) * k, q[1] + (m[1] + n[1]) * k]
    })
    const o0 = off(0), o1 = off(0.8), o2 = off(2.9), o3 = off(0.45)
    for (let i = 0; i < line.length - 1; i++) {
      const j = i + 1, out: V3 = [line[j][1] - line[i][1], line[i][0] - line[j][0], 0]
      face(P.orange, [at(...o0[i], fold), at(...o0[j], fold), at(...o1[j], top), at(...o1[i], top)], out)
      face(P.red, [at(...o3[i], foot), at(...o3[j], foot), at(...o0[j], fold), at(...o0[i], fold)], out)
      face(P.maroon, [at(...o3[i], foot), at(...o3[j], foot), at(...o2[j], foot), at(...o2[i], foot)], [0, 0, -1])
      face(P.orange, [at(...o1[i], top), at(...o1[j], top), at(...o2[j], top), at(...o2[i], top)], [0, 0, 1])
      if (detail && beds.includes(i)) { const a = off(1.05), b = off(2.6); hedge([a[i], a[j], b[j], b[i]], top) }
    }
    for (const i of [0, line.length - 1]) { const j = i ? i - 1 : 1; face(P.orange, [at(...o3[i], foot), at(...o0[i], fold), at(...o1[i], top), at(...o2[i], top), at(...o2[i], foot)], [line[i][0] - line[j][0], line[i][1] - line[j][1], 0]) }
  }

  // North front, west to east: the wing, the great sloped pylon, the canopy with its struts, the corner over the doors.
  planter([-13.1, 38.2, -6, 41.6], 6.7, [-13.9, 37.4, -6, 42.4], 5.45, [-13.4, 37.9, -6, 41.9], 4.75, 'E')
  { const r: Rect = [-12.2, 38.8, -6, 40.6]; const a = ring(r, 0), b = ring(r, 4.75); for (const [i, n] of [[0, [0, -1, 0]], [2, [0, 1, 0]], [3, [-1, 0, 0]]] as [number, V3][]) face(P.maroon, [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]], n) }
  batter([-10.9, 38, 5.3, 47.9], 1.5, [-6.7, 38, 1.1, 43.5], 7.45)
  if (detail) hedge([[-6.2, 41.8], [0.6, 41.8], [0.6, 43.2], [-6.2, 43.2]], 7.45)
  canopy([[31.5, 37.5], [23.2, 37.5], [23.2, 44.4], [1.5, 44.4]], [2])
  canopy([[-7.3, 41], [-7.3, 30.6]], [])
  // The low sloped wall in the shade of the canopy.
  face(P.maroon, [at(21.6, 43.7, 1.4), at(3, 43.7, 1.4), at(3, 42.2, 3.5), at(20.4, 42.2, 3.5)], [0, 1, 1]); face(P.maroon, [at(21.6, 43.7, 1.4), at(21.6, 38, 1.4), at(20.4, 38, 3.5), at(20.4, 42.2, 3.5)], [1, 0, 1])
  face(P.maroon, [at(21.6, 43.7, 0), at(3, 43.7, 0), at(3, 43.7, 1.4), at(21.6, 43.7, 1.4)], [0, 1, 0]); face(P.maroon, [at(21.6, 38, 0), at(21.6, 43.7, 0), at(21.6, 43.7, 1.4), at(21.6, 38, 1.4)], [1, 0, 0])
  face(P.maroon, [at(3, 42.2, 3.5), at(20.4, 42.2, 3.5), at(19.9, 40.95, 3.5), at(3, 40.95, 3.5)], [0, 0, 1])
  if (detail) for (const u of [20, 16.7, 13.4, 10.1, 6.8]) {
    const f = (du: number): V3[] => [at(u + du, 43.7, 4.8), at(u + du, 41.6, 4.8), at(u + du, 41.6, 3.4), at(u + du, 42.3, 3.3)], a = f(-0.16), b = f(0.16)
    face(P.maroon, a, [-1, 0, 0]); face(P.maroon, b, [1, 0, 0]); face(P.maroon, [a[0], b[0], b[3], a[3]], [0, 1, -1])
  }
  // The north-east corner block with its two hanging planters.
  batter([29.3, 27, 44.2, 41.5], 1.5, [33.5, 31.2, 40, 37.3], 7.4)
  planter([34.4, 37, 39.6, 40.2], 6.4, [32.9, 37, 40.9, 41.2], 5.35, [33.6, 37, 40.2, 40.7], 4.75, 'S')
  planter([39.5, 31.4, 42.5, 36.2], 6.5, [39.5, 30.4, 43.4, 37.2], 5.6, [39.5, 31, 42.8, 36.6], 4.95, 'W')
  // East front: canopy, and the pylon at its south end.
  canopy([[40.4, 14], [40.4, 29.5]], [0], 6.2, 5.35, 4.7)
  batter([37.3, 4.9, 40.6, 17.4], 0, [37.3, 4.9, 40.6, 12.8], 8.2, 'SW', P.frame)
  face(P.wall, [at(37.3, 4.9, 7), at(40.6, 4.9, 7), at(40.6, 4.9, 8.2), at(37.3, 4.9, 8.2)], [0, -1, 0])
  if (detail) { banner(P); imageworks(P) }

  // Fittings at the foot of the north front wash its paint from below; the photos of November 2024 show it.
  const wash = (p: V3, n: V3) => (p[1] < 26 || n[2] > 0.9 ? 0 : (0.95 - 0.07 * p[2]) * (n[1] > 0.2 || n[0] > 0.2 ? 1 : 0.4))
  const M: Record<Name, MaterialSpec> = {
    glass: { ...PALETTE.glass, color: 0x6d95b2 }, band: { ...PALETTE.glass, name: 'glass-2', color: 0x414a54 }, window: { ...PALETTE.window, color: 0x4f5a66 },
    frame: finish('imagination-frame', 0xe7ebec), wall: finish('imagination-wall', 0xd2dfe6),
    blue: finish('imagination-blue', 0x3f9cdb),
    amber: { ...finish('imagination-amber', 0xecb45c), floodlight: wash }, orange: { ...finish('imagination-orange', 0xe58543), floodlight: wash },
    red: { ...finish('imagination-red', 0xcf5638), floodlight: wash }, maroon: { ...finish('imagination-crimson', 0xa93a39), floodlight: wash },
    foliage: finish('foliage-bougainvillea', 0x6f8f57), purple: finish('imagination-purple', 0x4b3f86),
  }
  const seen = new Set<Part>()
  return (Object.keys(P) as Name[]).filter((k) => P[k].triangles && !seen.has(P[k]) && seen.add(P[k])).map((k) => ({ part: P[k], material: M[k] }))
}
/** A bar between two points, w wide and h deep. */
function beam(part: Part, a: V3, b: V3, w: number, h: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [-(b[1] - a[1]) / l * w / 2, (b[0] - a[0]) / l * w / 2]
  const c = (p: V3, s: number, d: number): V3 => at(p[0] + n[0] * s, p[1] + n[1] * s, p[2] - d)
  face(part, [c(a, -1, 0), c(b, -1, 0), c(b, 1, 0), c(a, 1, 0)], [0, 0, 1]); face(part, [c(a, -1, h), c(b, -1, h), c(b, 1, h), c(a, 1, h)], [0, 0, -1])
  for (const s of [-1, 1]) face(part, [c(a, s, 0), c(b, s, 0), c(b, s, h), c(a, s, h)], [n[0] * s, n[1] * s, 0])
  face(part, [c(b, -1, 0), c(b, 1, 0), c(b, 1, h), c(b, -1, h)], [b[0] - a[0], b[1] - a[1], 0])
}
function box(side: Part, top: Part, a: XY, b: XY, z0: number, z1: number) {
  const p: XY[] = [a, [b[0], a[1]], b, [a[0], b[1]]]
  p.forEach((q, i) => { const r = p[(i + 1) % 4]; face(side, [at(...q, z0), at(...r, z0), at(...r, z1), at(...q, z1)], [r[1] - q[1], q[0] - r[0], 0]) })
  face(top, p.map((q) => at(...q, z1)), [0, 0, 1])
}

if (import.meta.main) await writeBoth('wdw-epcot-imagination', 'Imagination! Pavilion', build)
