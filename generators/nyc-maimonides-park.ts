/**
 * Maimonides Park, the Brooklyn Cyclones' ballpark at Coney Island (Jack L.
 * Gordon Architects, 2001, as KeySpan Park; MCU Park from 2010; Maimonides
 * Park since May 2021) — procedural, CC0-1.0, no textures.
 * bun generators/nyc-maimonides-park.ts
 *
 * Map frame: x = east, y = north, z up, metres, bearing 0. Anchor: area
 * centroid of the leisure=stadium way/266063817 (-73.9840245, 40.5743533).
 * Home plate is at (-28, 24); the field opens to the south-east.
 *
 * The field, its lines and the paving are the map's (STYLE.md). Drawn: the
 * stands, the press box and suites, the blocks on the concourse, the
 * sunshades, the lobby and the west gate, the eight ringed light towers, the
 * outfield walls, the foul poles and the scoreboard.
 *
 * Signs. The user asked for the signs on this batch's buildings to be
 * lettered, so they are, as an exception to STYLE.md's famous signs only:
 * - the name: the park's own mark, a ribbon with "Maimonides" over
 *   "P · A · R · K" and the hospital's striped diamond at each end, on the two
 *   press-box boards (Surf Avenue and the west lot) and on the scoreboard's
 *   crest. Traced from the copy on the outfield wall, nearly square on, in
 *   the MTA's photo 51208175484 of 27 May 2021, nine days after the renaming;
 *   the same photo shows it on the scoreboard, 51208477215 the end of both
 *   boards. The letters' finer shapes come from the hospital's wordmark on
 *   the wall in Hameltion's photo of August 2026. That the west board carries
 *   the whole mark is inferred: only its end is seen. The MCU Park and
 *   KeySpan Park signs of the older photos are gone and not drawn. What the
 *   arch over the west gate says today no open photo shows, so the arch is
 *   left out.
 * - "HOME OF THE" and the club's badge on the wall by the west stairs, and
 *   the badge on the scoreboard: traced from the rectified MTA photo.
 * - BROOKLYN on the scoreboard's roller-coaster cars; TICKETS in neon over
 *   the two ticket windows; TEAMSTORE on the glass lobby.
 * Tenants' signs, wall adverts and player banners are left out; the screens
 * are blank.
 *
 * Measured
 * - Lidar, USGS 3DEP NY_NewYorkCity (2014), 0.5 m grid, less 0.5 m for the
 *   street: field 0.9; seats 1.6 at the wall to 5.0; concourse 6.0; blocks
 *   9.3 to 9.9; suites' floors 10.6 and 13.8, roof 17.6; lift tower 19.6 and the
 *   open stair frame beside it 22.7 (their size and place too); sunshades 11 to 13; light towers 33.4 to
 *   37.2; left-field wall 6.3, right-field wall 3.6, batter's eye 13.2;
 *   scoreboard 12.6 with a crest of 18.3.
 * - New York State orthophoto 2024 (5 cm): the plan of all of it, the aisles,
 *   the sunshades' stripes (yellow on the first-base side; blue with four
 *   yellow panels on the third-base side), brown gravel roofs, the rings,
 *   8.8 m across (checked in 51208175484). The first model's were 7 m, its stands 3 to 5 m too
 *   shallow, its sunshades flat and in even stripes.
 * - Photos:
 *   - "Chairman Foye and Employees Have a Ball at MTA Night with Brooklyn
 *     Cyclones", MTA, CC BY 2.0, May 2021 (Flickr 51208543475 stands and
 *     suites; 51207613488 suites; 51208477215 west wall and tower;
 *     51208175484 scoreboard and towers; 51206764232 Surf Avenue)
 *   - "Brooklyn Cyclones Game in 2021.jpg", Lolcow33, CC0: the towers' lit
 *     rings (gold, red, blue), the scoreboard, the batter's eye
 *   - "Brooklyn FC vs DC Power FC (Aug 2026) 02.jpg", Hameltion, CC BY-SA 4.0
 *   - "Tickets", edenpictures, CC BY 2.0: the ticket sign lit
 *   - "Coney Island Surf Av 12 - MCU Park.jpg", "MCU Park td (2018-09-03)
 *     04.jpg", "Surf Av W 17th St td (2019-08-19) 01 - MCU Park.jpg",
 *     Tdorante10, CC BY-SA 4.0; "Кони-Айленд MCU парк.jpg", Multiplicitous,
 *     CC BY-SA 3.0: lobby, ticket windows, west side
 *   - "Coney Island Keyspan Park-1.jpg" and "-3 Exterior.jpg", Wally Gobetz,
 *     CC BY 2.0; "DSC06283.JPG", The_WB, CC BY-SA 2.0: rings, Surf Avenue
 *
 * Estimated: the lamps' count (three rows of six), the ring colours of the
 * five towers the 2021 photo leaves out (colours changed between 2001, 2013
 * and 2021), the concourse shops' fronts, the wall under the west deck, the
 * outer stairs' slope. Bare metal: none shines in the photos, all is painted
 * or galvanised.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE, FLOODLIGHT } from './palette'
import { prism, capPoly, area, circle, unit, type XY } from './nyc-570-lexington'
import { strokes } from './lettering'
import { arc, curve, type Pt } from './outline-letters'
import { type At, bar, bulb, along, disc, raised, rect, rod, save, shape, wall } from './coney-kit'

const KEYS = ['concrete', 'seats', 'buff', 'brick', 'roof', 'blue', 'yellow', 'win', 'lamp', 'red', 'cyan', 'gold'] as const
type G = Record<(typeof KEYS)[number], Part>

// ---------------------------------------------------------------- helpers
const at3 = (p: XY, z: number): V3 => [p[0], p[1], z]
const lerp2 = (p: XY, q: XY, t: number): XY => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())
/** Each point of a chain moved to its left by d(i), mitred. */
function offset(chain: XY[], d: (i: number) => number): XY[] {
  return chain.map((p, i) => {
    const left = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
    const n0 = i > 0 ? left(chain[i - 1], p) : left(p, chain[1]), n1 = i < chain.length - 1 ? left(p, chain[i + 1]) : n0
    const m = unit([n0[0] + n1[0], n0[1] + n1[1], 0]), k = m[0] * n0[0] + m[1] * n0[1]
    return [p[0] + (m[0] * d(i)) / k, p[1] + (m[1] * d(i)) / k]
  })
}
const solid = (w: Part, r: Part | null, ring: XY[], z0: number, z1: number) => prism({ wall: w, win: null, roof: r, ring: ccw(ring), z0, z1, facade: null, bevel: 0 })
/** A slab seen from below too. */
const slab = (w: Part, r: Part, ring: XY[], z0: number, z1: number) => { solid(w, r, ring, z0, z1); capPoly(w, ccw(ring), z0, false) }
const slope = (p: Part, a: V3, b: V3, c: V3, d: V3) => { p.quad(a, b, c, d); p.quad(d, c, b, a) }
/** A board following a line of points, read from its left-hand end. */
function along2(chain: XY[]): { L: number; runs: number[]; at: At } {
  const l = chain.slice(1).map((q, i) => Math.hypot(q[0] - chain[i][0], q[1] - chain[i][1])), L = l.reduce((a, b) => a + b, 0)
  return { L, runs: l, at: (s, z, d = 0) => {
    let i = 0, t = s
    while (i < l.length - 1 && t > l[i]) t -= l[i++]
    return wall(chain[i], chain[i + 1]).at(t, z, d)
  } }
}

// ------------------------------------------------------------ measurements
/** The seats' front edge, from the first-base end round home to the third-base end (OSM way/266063810). */
const INNER: XY[] = [[-22.4, -53.2], [-31.6, -25.4], [-45.2, 15.5], [-45.3, 20.7], [-44.1, 25.8], [-41.6, 30.6], [-37.8, 35.0], [-33.2, 37.9], [-27.4, 39.7], [37.0, 36.4]]
const BACK = offset(INNER, (i) => (i < 2 ? 16.3 : i > 7 ? 18.2 : 17.3))
const FRONT = 1.6, REAR = 5, DECK = 6
/** The press box: its roof's inner and outer edges, south end first; the last pair is the step to the lower wing. */
const PIN: XY[] = [[-63.5, 31.8], [-60.5, 37], [-57, 42], [-53.5, 46.8], [-50, 50.7], [-46, 54.3], [-42, 57.3], [-36.3, 60.3]]
const POUT: XY[] = [[-70.6, 35.2], [-68.5, 40], [-65.5, 46], [-61, 52], [-56, 57.2], [-50, 61.9], [-44, 65.2], [-37, 67.7]]
const WIN: XY[] = [[-36.3, 60.3], [-30, 61.9], [-23, 62.2], [-16.5, 61.6]]
const WOUT: XY[] = [[-37, 67.7], [-30, 69.4], [-23, 69.8], [-16.5, 69.3]]
type Tower = { p: XY; top: number; f: XY; ring: 'red' | 'cyan' | 'gold' }
const TOWERS: Tower[] = [
  { p: [38.4, 43.5], top: 34.1, f: [0, -1], ring: 'gold' }, { p: [70.4, 20.3], top: 33.7, f: [-1, 0], ring: 'red' }, { p: [74.9, -14], top: 33.5, f: [-1, 0], ring: 'cyan' },
  { p: [58.7, -74.7], top: 34.7, f: [-0.58, 0.81], ring: 'gold' }, { p: [15.4, -83.2], top: 34.5, f: [0, 1], ring: 'cyan' }, { p: [-27, -57], top: 34.1, f: [1, 0], ring: 'red' },
  { p: [-73.5, -3.3], top: 37.2, f: [1, 0], ring: 'cyan' }, { p: [-10.9, 70], top: 37.2, f: [0, -1], ring: 'red' },
]
const RING = 4.4

// ----------------------------------------------------------------- letters
/** The hospital's wordmark: units of a capital's height, from its own left edge. */
function wordmark(p: Part, at: At, s0: number, z0: number, h: number, det: boolean, d: number) {
  const k = 1.2, W = 0.25, X = 0.73, SER = 0.075, n = det ? 7 : 3
  let u = 0
  const poly = (ring: Pt[], holes?: Pt[][]) => shape(p, at, ring.map(([a, b]) => [s0 + (u + a) * h * k, z0 + b * h] as Pt), d, holes?.map((r) => r.map(([a, b]) => [s0 + (u + a) * h * k, z0 + b * h] as Pt)))
  const box = (a: number, b: number, c: number, e: number) => poly([[a, c], [b, c], [b, e], [a, e]])
  const stem = (x: number, top: number, foot = true) => { poly([[x, 0], [x + W, 0], [x + W, top], [x - 0.09, top - 0.05], [x - 0.09, top - 0.11], [x, top - 0.13]]); if (foot) box(x - 0.05, x + W + 0.05, 0, SER) }
  const hump = (x: number) => { // from a stem at x to the next, 0.4 on
    const o = arc([x + W + 0.2, X - 0.29], 0.2 + W, 0.31, 0, 150, n), i = arc([x + W + 0.1, X - 0.3], 0.1, 0.17, 160, 0, n)
    poly([...o, ...i])
    box(x + 0.4, x + 0.4 + W, 0, X - 0.29)
    box(x + 0.35, x + 0.45 + W, 0, SER)
  }
  const oval = (c: number, rx: number, ry: number, z = X / 2) => poly(arc([c, z], rx, ry, 0, 360, n * 2 + 2).slice(1), [arc([c, z], rx - W * 0.95, ry - 0.09, 0, 360, n * 2 + 2).slice(1)])
  const G: Record<string, [number, () => void]> = {
    M: [1.24, () => { poly([[0.06, 0], [0.2, 0], [0.27, 0.78], [0.22, 1], [0.06, 1], [0.13, 0.9]]); poly([[0.2, 1], [0.42, 1], [0.64, 0.42], [0.86, 1], [1.05, 1], [0.64, 0], [0.56, 0]]); poly([[0.86, 0], [1.1, 0], [1.07, 1], [0.88, 1]]); box(-0.02, 0.32, 0, SER); box(0.76, 1.2, 0, SER); box(0.04, 0.34, 1 - SER, 1); box(0.94, 1.18, 1 - SER, 1) }],
    a: [0.68, () => { poly([[0.36, 0], [0.62, 0], [0.62, SER], [0.57, 0.1], [0.57, 0.5], ...arc([0.33, 0.5], 0.24, 0.24, 0, 165, n), [0.1, 0.44], [0.24, 0.46], [0.24, 0.55], [0.3, 0.63], [0.37, 0.58], [0.37, 0.4]]); poly([[0.4, 0.46], ...arc([0.23, 0.21], 0.21, 0.22, 100, 290, n), [0.4, 0.12], [0.37, 0.18], ...arc([0.27, 0.22], 0.05, 0.1, 280, 100, Math.max(2, n - 3)), [0.4, 0.36]]) }],
    i: [0.45, () => { stem(0.1, X); poly(disc(0.2, 0.93, 0.115, 0.115, det ? 10 : 6)) }],
    m: [1.2, () => { stem(0.1, X); hump(0.1); hump(0.5) }],
    n: [0.81, () => { stem(0.1, X); hump(0.1) }],
    o: [0.73, () => oval(0.36, 0.34, 0.385)],
    d: [0.75, () => { oval(0.33, 0.3, 0.38); poly([[0.44, 0], [0.7, 0.02], [0.7, SER + 0.02], [0.65, 0.1], [0.65, 1.1], [0.36, 1.06], [0.36, 1], [0.44, 0.97]]) }],
    e: [0.64, () => { poly([[0.6, 0.36], ...arc([0.32, X / 2], 0.29, 0.385, 0, 322, n * 2), [0.5, 0.17], ...arc([0.35, 0.33], 0.12, 0.22, 310, 200, n), [0.22, 0.36]]); poly([[0.22, 0.43], [0.41, 0.43], [0.4, 0.56], [0.33, 0.65], [0.25, 0.58]].map(([a, b]) => [a, b] as Pt)) }],
    s: [0.56, () => strokes(p, [[[0.46, 0.55], [0.4, 0.65], [0.26, 0.66], [0.15, 0.56], [0.2, 0.44], [0.38, 0.33], [0.43, 0.19], [0.32, 0.075], [0.16, 0.08], [0.07, 0.2]].map(([a, b]) => [u + a, b] as Pt)], { width: 0.155, depth: 0, flat: true, place: (a, b) => at(s0 + a * h * k, z0 + b * h, d) })],
  }
  for (const c of 'Maimonides') { G[c][1](); u += G[c][0] }
}
const WORD = 7.51 * 1.2

/** The park's mark, 1395 units long: a folded ribbon, the name on two lines, a striped diamond at each end. */
function parkMark(g: G, at: At, c: number, z: number, width: number, det: boolean, d: number) {
  const k = width / 1395, to = (x: number, y: number): Pt => [c + x * k, z + y * k]
  const line = (pts: Pt[]) => strokes(g.yellow, [along(pts.map(([x, y]) => to(x, y)), det ? 1 : 3)], { width: Math.max(det ? 0.09 : 0.16, 15 * k), depth: 0, flat: true, place: (u, v) => at(u, v, d) })
  for (const q of [-1, 1]) {
    line([[0, 108], [q * 512, 108], [q * 482, 0], [q * 512, -108], [0, -108]])
    line([[q * 500, 80], [q * 697, 80], [q * 675, 0], [q * 697, -80], [q * 500, -80]])
    const r = 66, x = q * 588
    if (!det) { shape(g.concrete, at, [to(x, -r), to(x + r, 0), to(x, r), to(x - r, 0)], d); continue }
    for (let i = 0; i < 6; i++) { // stripes from corner to corner
      const a = -1 + i / 3 + 0.04, b = a + 0.24, P = (m: number, n: number): Pt => to(x + (r * (m + n)) / 2, (r * (m - n)) / 2)
      shape(g.concrete, at, [P(a, -1), P(b, -1), P(b, 1), P(a, 1)], d)
    }
  }
  const h = 93 * k
  wordmark(g.concrete, at, c - (WORD * h) / 2, z - 28 * k, h, det, d + 0.02)
  ;[...'PARK'].forEach((l, i) => {
    const e = 46 * k, w = CAPS[l][0] * 0.85
    caps(g.concrete, at, l, c + (-210 + i * 140) * k - (w * e) / 2, z - 90 * k, e, det ? 0.27 : 0.32, d + 0.02, 0, 0.85)
    if (det && i < 3) shape(g.concrete, at, disc(...to(-140 + i * 140, -66), 8 * k, 8 * k, 6), d + 0.02)
  })
}

/** The club's badge, in pixels of the rectified photo (1200 across the tips). */
function badge(g: G, at: At, c: number, z: number, width: number, det: boolean, d: number) {
  const k = width / 1200, put = (r: number[][]) => r.map(([x, y]) => [c + (x - 660) * k, z + (460 - y) * k] as Pt)
  const flat = (p: Part, r: number[][], e: number, holes?: number[][][]) => shape(p, at, put(r), d + e, holes?.map(put))
  const line = (p: Part, r: number[][], w: number, e: number) => strokes(p, [put(r)], { width: w * k, depth: 0, flat: true, place: (u, v) => at(u, v, d + e) })
  const n = det ? 6 : 3
  const edge = [[686, 28], [775, 95], ...curve([775, 95], [960, 60], [1110, 108], n).slice(1), ...curve([1110, 108], [1200, 150], [1200, 220], n).slice(1), [1190, 270], [1160, 312], [1183, 322], [1178, 412], [1260, 478], [1160, 545], [1147, 715], [1005, 650], [645, 895], [378, 708], ...curve([378, 708], [270, 728], [150, 698], 3).slice(1), [150, 555], [52, 482], [150, 412], [150, 323], [270, 322]]
  const inner = [[686, 82], [760, 128], ...curve([760, 128], [950, 95], [1100, 145], n).slice(1), [1165, 200], [1150, 275], [1110, 305], [1142, 345], [1135, 430], [1200, 478], [1125, 525], [1112, 655], [1000, 608], [645, 848], [400, 672], ...curve([400, 672], [280, 690], [190, 665], 3).slice(1), [190, 535], [128, 482], [190, 435], [190, 365], [285, 365]]
  flat(g.concrete, edge, 0)
  flat(g.yellow, edge.map(([x, y]) => [660 + (x - 660) * 0.967, 460 + (y - 460) * 0.955]), 0.02)
  flat(g.blue, inner, 0.04)
  // CYCLONES: the letters' strokes, orange behind and yellow in front.
  const word: number[][][] = [
    [[318, 460], [318, 428], [300, 428], [248, 428], [246, 618], [312, 618], [312, 582]],
    [[355, 440], [355, 520], [418, 520], [418, 435]], [[387, 520], [387, 618]],
    [[538, 455], [538, 405], [480, 418], [470, 590], [540, 568], [540, 525]],
    [[592, 360], [586, 545], [645, 528]],
    [[690, 350], [682, 512], [742, 505], [750, 345], [690, 350]],
    [[798, 518], [802, 342], [866, 342], [862, 518]],
    [[985, 350], [928, 345], [918, 508], [975, 520]], [[922, 432], [970, 438]],
    [[1085, 428], [1088, 388], [1028, 372], [1020, 455], [1080, 500], [1074, 572], [1008, 552], [1010, 522]],
  ]
  const w = det ? 40 : 46
  if (det) for (const s of word) line(g.brick, s.map(([x, y]) => [x + 7, y + 7]), w + 10, 0.055)
  for (const s of word) line(g.yellow, s, w, 0.07)
  // The trestle under the name.
  const truss = [[[430, 690], [560, 625], [690, 588], [830, 575], [950, 580]], [[440, 703], [890, 703]], [[565, 625], [565, 790]], [[690, 590], [690, 820]], [[815, 578], [815, 735]], [[450, 700], [530, 640], [690, 810]], [[510, 755], [690, 600], [835, 735]], [[590, 800], [815, 590], [905, 670]], [[590, 625], [745, 775]], [[690, 810], [940, 600]]]
  for (const s of det ? truss : [truss[0], truss[1], truss[6], truss[7]]) line(g.concrete, s, det ? 13 : 22, 0.06)
  flat(g.concrete, disc(1092, 225, 84, 84, det ? 16 : 8), 0.06)
  if (!det) return
  line(g.concrete, [[372, 390], [470, 355], [600, 300], [760, 272], [900, 275], [1130, 330]], 16, 0.06)
  for (const s of [[[1025, 205], [1075, 190], [1100, 150]], [[1050, 295], [1085, 230], [1165, 212]]]) line(g.brick, s, 9, 0.08)
  // BROOKLYN over it, in the brick's red: painted, so not neon.
  const small: number[][][][] = [
    [[[0, 0], [0, 60], [26, 52], [26, 32], [0, 30], [28, 28], [28, 2], [0, 0]]], [[[0, 0], [0, 60], [28, 56], [28, 32], [0, 30], [28, 0]]], [[[2, 0], [2, 60], [30, 60], [30, 0], [2, 0]]], [[[2, 0], [2, 60], [30, 60], [30, 0], [2, 0]]],
    [[[2, 0], [2, 60]], [[32, 60], [4, 28], [34, 0]]], [[[2, 60], [2, 0], [28, 0]]], [[[0, 60], [16, 30], [32, 60]], [[16, 30], [16, 0]]], [[[2, 0], [2, 60], [32, 0], [32, 60]]],
  ]
  const base = [[500, 308], [565, 282], [628, 262], [698, 248], [762, 242], [828, 242], [880, 245], [942, 252]]
  small.forEach((s, i) => { for (const l of s) line(g.brick, l.map(([x, y]) => [base[i][0] + x * 1.15, base[i][1] - y]), 12, 0.07) })
}

/** Plain condensed capitals of even stroke, 1 high: only the letters these signs use. */
const CAPS: Record<string, [number, number[][][]]> = {
  A: [0.5, [[[0, 0], [0.18, 1], [0.32, 1], [0.5, 0]], [[0.08, 0.3], [0.42, 0.3]]]], B: [0.45, [[[0, 0], [0, 1], [0.35, 1], [0.42, 0.9], [0.42, 0.62], [0.32, 0.53], [0, 0.53], [0.35, 0.53], [0.45, 0.42], [0.45, 0.1], [0.35, 0], [0, 0]]]],
  C: [0.42, [[[0.42, 0.72], [0.42, 0.9], [0.32, 1], [0.1, 1], [0, 0.9], [0, 0.1], [0.1, 0], [0.32, 0], [0.42, 0.1], [0.42, 0.28]]]], E: [0.36, [[[0.36, 1], [0, 1], [0, 0], [0.36, 0]], [[0, 0.52], [0.3, 0.52]]]],
  F: [0.36, [[[0.36, 1], [0, 1], [0, 0]], [[0, 0.5], [0.3, 0.5]]]], H: [0.44, [[[0, 0], [0, 1]], [[0.44, 0], [0.44, 1]], [[0, 0.52], [0.44, 0.52]]]], I: [0, [[[0, 0], [0, 1]]]],
  K: [0.44, [[[0, 0], [0, 1]], [[0.42, 1], [0.03, 0.48], [0.44, 0]]]], L: [0.36, [[[0, 1], [0, 0], [0.36, 0]]]], M: [0.6, [[[0, 0], [0, 1], [0.3, 0.35], [0.6, 1], [0.6, 0]]]], N: [0.46, [[[0, 0], [0, 1], [0.46, 0], [0.46, 1]]]],
  O: [0.44, [[[0.1, 0], [0, 0.1], [0, 0.9], [0.1, 1], [0.34, 1], [0.44, 0.9], [0.44, 0.1], [0.34, 0], [0.1, 0]]]], P: [0.44, [[[0, 0], [0, 1], [0.34, 1], [0.44, 0.9], [0.44, 0.57], [0.34, 0.47], [0, 0.47]]]], R: [0.45, [[[0, 0], [0, 1], [0.33, 1], [0.43, 0.9], [0.43, 0.6], [0.33, 0.5], [0, 0.5], [0.24, 0.5], [0.45, 0]]]],
  S: [0.43, [[[0.42, 0.74], [0.42, 0.9], [0.32, 1], [0.1, 1], [0, 0.9], [0, 0.63], [0.43, 0.4], [0.43, 0.1], [0.33, 0], [0.1, 0], [0, 0.1], [0, 0.26]]]], T: [0.46, [[[0, 1], [0.46, 1]], [[0.23, 1], [0.23, 0]]]], Y: [0.48, [[[0, 1], [0.24, 0.5], [0.48, 1]], [[0.24, 0.5], [0.24, 0]]]],
}
/** Sets a word from s0, h high; returns its length. */
function caps(p: Part, at: At, text: string, s0: number, z0: number, h: number, w: number, d: number, gap = 0.26, wide = 1) {
  let u = 0
  for (const c of text) {
    if (c === ' ') { u += 0.35; continue }
    const [a, lines] = CAPS[c]
    if (h > 0) strokes(p, lines.map((l) => l.map(([x, y]) => [u + x * wide, y] as Pt)), { width: w, depth: 0, flat: true, place: (x, y) => at(s0 + x * h, z0 + y * h, d) })
    u += a * wide + gap
  }
  return (u - gap) * (h || 1)
}

// --------------------------------------------------------------- the stands
function stands(g: G, det: boolean) {
  const rows = det ? 10 : 1
  for (let i = 0; i < INNER.length - 1; i++) {
    const a = INNER[i], b = INNER[i + 1], c = BACK[i + 1], d = BACK[i], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = Math.max(1, Math.round(L / 9.3)), w = 0.62 / L, cuts: [number, number, boolean][] = []
    let t = 0
    for (let k = 0; k < n; k++) { const m = (k + 0.5) / n; cuts.push([t, m - w, false], [m - w, m + w, true]); t = m + w }
    cuts.push([t, 1, false])
    const P = (u: number, v: number, z: number): V3 => at3(lerp2(lerp2(a, b, u), lerp2(d, c, u), v), z)
    for (const [t0, t1, aisle] of cuts) {
      const p = aisle ? g.concrete : g.seats
      for (let r = 0; r < rows; r++) {
        const v0 = r / rows, v1 = (r + 1) / rows, z0 = FRONT + (REAR - FRONT) * v0, z1 = FRONT + (REAR - FRONT) * v1
        if (!det) { p.quad(P(t0, 0, z0), P(t1, 0, z0), P(t1, 1, z1), P(t0, 1, z1)); continue }
        p.quad(P(t0, v0, z1), P(t1, v0, z1), P(t1, v1, z1), P(t0, v1, z1))
        p.quad(P(t0, v0, z0), P(t1, v0, z0), P(t1, v0, z1), P(t0, v0, z1))
      }
    }
    g.seats.quad(at3(a, 0), at3(b, 0), at3(b, FRONT), at3(a, FRONT)) // the padded wall
    g.concrete.quad(at3(d, REAR), at3(c, REAR), at3(c, DECK), at3(d, DECK))
    if (det) { // the rail along the concourse
      const m = Math.max(1, Math.round(L / 6))
      rod(g.blue, at3(d, DECK + 1), at3(c, DECK + 1), 0.1)
      for (let k = 0; k < m; k++) { const q = lerp2(d, c, k / m); rod(g.blue, at3(q, DECK), at3(q, DECK + 1), 0.1) }
    }
  }
  const n = INNER.length - 1
  for (const [i, s] of [[0, 1], [n, -1]] as const) {
    for (let r = 0; r < rows; r++) { // the ends follow the steps
      const a = lerp2(INNER[i], BACK[i], r / rows), b = lerp2(INNER[i], BACK[i], (r + 1) / rows), z1 = FRONT + ((REAR - FRONT) * (r + 1)) / rows, z0 = det ? z1 : FRONT
      if (s > 0) g.concrete.quad(at3(b, 0), at3(a, 0), at3(a, z0), at3(b, z1))
      else g.concrete.quad(at3(b, z1), at3(a, z0), at3(a, 0), at3(b, 0))
    }
  }
  // The dugouts, let into the front of the seats.
  for (const [i, s0, s1] of [[1, 9.5, 33.5], [8, 10.3, 35]] as const) {
    const w = wall(INNER[i], INNER[i + 1]), ring: XY[] = [w.xy(s0, 0.1), w.xy(s1, 0.1), w.xy(s1, -3.8), w.xy(s0, -3.8)]
    solid(g.concrete, g.blue, ring, 0, 2.9)
    rect(g.brick, w.at, s0 + 0.5, s1 - 0.5, 0.9, 2.45, 0.14)
  }
}

// ------------------------------------------- the concourse and its buildings
const N0: XY = [40.2, 82.3], N1: XY = [-54, 69.8]
function concourse(g: G, det: boolean) {
  const S = wall(N0, N1) // Surf Avenue, read from its left (east) end
  const west: XY[] = [[-54, 62.6], [-56.5, 61.8], [-87.7, 50.4], [-59.8, -26.6], [-57.5, -25.8], [-52.2, -44.5], [-45.8, -61.2], [-40.3, -59.3]]
  const arcade = 53.5
  const e0 = BACK[BACK.length - 1], ek = 1 - 2.8 / ((N0[1] - e0[1]) * 0.991), e1 = lerp2(e0, N0, ek), es = (N0[0] - e1[0]) * 0.991 + (N0[1] - e1[1]) * 0.131
  const low: XY[] = [...BACK, e1, S.xy(arcade, -2.8), S.xy(arcade), N1, ...west]
  const top: XY[] = [...BACK, N0, N1, ...west]
  solid(g.buff, null, low, 0, 4.2)
  solid(g.concrete, g.concrete, top, 4.2, DECK)
  capPoly(g.concrete, ccw([N0, S.xy(arcade), S.xy(arcade, -2.8), e1]), 4.2, false)
  const back = wall(e1, S.xy(arcade, -2.8))
  rect(g.win, back.at, 0.6, back.L - 0.4, 0.3, 3.7, 0.05)
  for (let k = 0; k <= 7; k++) {
    const c = S.xy(0.6 + (k * (arcade - 1.4)) / 7, -0.6)
    g.concrete.loft([0, 4.2].map((z) => circle(c[0], c[1], 0.42, det ? 10 : 6).map((q) => at3(q, z))))
    if (det && k < 7) for (const u of [2.5, 5]) bar(g.concrete, back.at, 0.6 + k * 7.44 + u, 0.75 + k * 7.44 + u, 0.3, 3.7, 0.05, 0.14, 'lr')
  }
  // Blocks on the deck: buff over a band of brick, white eaves, gravel roofs.
  const block = (r: XY[], z1: number, z0 = DECK) => {
    const ring = ccw(r), c: XY = [ring.reduce((a, p) => a + p[0], 0) / ring.length, ring.reduce((a, p) => a + p[1], 0) / ring.length]
    const grow = (p: XY, k: number): XY => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); return [p[0] + ((p[0] - c[0]) * k) / l, p[1] + ((p[1] - c[1]) * k) / l] }
    solid(g.buff, null, ring, z0, z1 - 0.4)
    if (det) for (let i = 0; i < ring.length; i++) { const w = wall(ring[i], ring[(i + 1) % ring.length]); if (w.L > 2) { rect(g.brick, w.at, 0, w.L, DECK + 0.1, DECK + 0.9, 0.04); if (w.L > 5) rect(g.win, w.at, w.L * 0.3, w.L * 0.7, DECK + 1.2, DECK + 2.4, 0.05) } }
    slab(g.concrete, g.roof, ring.map((p) => grow(p, 0.4)), z1 - 0.4, z1)
  }
  block([[24, 66], [36.5, 66], [36.5, 80.2], [24, 78.6]], 9.4)
  block([[-9, 65.5], [2.5, 65.5], [2.5, 73.6], [-1, 75], [-9, 74.4]], 9.5)
  block([[-83, 44], [-76.5, 46.5], [-71, 34.5], [-79.8, 33.2]], 9.7)
  block([[-79.3, 32], [-74, 33.4], [-69.5, 22], [-75.2, 20.2]], 9.4)
  block([[-64, -28.2], [-57.6, -25.8], [-51.9, -42], [-58, -44.4]], 9.3, 0)
  // The wall beside the west stairs, with the club's badge.
  const wedge: XY[] = [[-56.5, 61.65], [-80.4, 52.95], [-79, 47], [-66, 50], [-59, 58]]
  solid(g.buff, null, wedge, DECK, 9.9)
  slab(g.concrete, g.roof, wedge, 9.9, 10.2)
  const m = wall([-56.5, 61.8], [-87.7, 50.4])
  // The mural's foot rises over the stairs' door; its ground is a blue photograph.
  shape(g.blue, m.at, [[1.2, 4.4], [9, 3.4], [16.6, 3], [16.6, 9.8], [1.2, 9.8]], 0.08)
  solid(g.buff, g.concrete, [m.xy(16.7, 0.9), m.xy(m.L, 0.9), m.xy(m.L, -3), m.xy(16.7, -3)], 0, 9.9)
  for (const [z0, z1] of [[0.1, 2.4], [9, 9.9]]) rect(g.brick, m.at, 16.7, m.L, z0, z1, 0.94)
  if (det) {
    const l = caps(g.yellow, m.at, 'HOME OF THE', 0, 0, 0, 0, 0)
    caps(g.brick, m.at, 'HOME OF THE', 1.96, 5.76, 6.1 / l, 0.21, 0.11)
    caps(g.yellow, m.at, 'HOME OF THE', 1.9, 5.82, 6.1 / l, 0.17, 0.13)
  }
  badge(g, m.at, 12.6, 6.7, 7.2, det, 0.13)
  // Brick and buff bands on the long west wall.
  const lot = wall([-87.7, 50.4], [-59.8, -26.6])
  rect(g.brick, lot.at, 0, lot.L, 0.1, 1.3, 0.05)
  if (det) {
    rect(g.brick, lot.at, 0, lot.L, 3, 3.5, 0.05)
    for (let s = 5; s < lot.L - 4; s += 7.2) rect(g.win, lot.at, s, s + 1.8, 1.5, 2.8, 0.06)
  }
  // The broad stairs up from the west gate to the concourse.
  const st: [XY, XY][] = [[[-71, 63.9], [-71, 68.2]], [[-54, 65.6], [-54, 69.8]]], k = det ? 14 : 1
  for (let i = 0; i < k; i++) {
    const L = (t: number, s: 0 | 1) => lerp2(st[0][s], st[1][s], t), a = L(i / k, 0), b = L((i + 1) / k, 0), c = L((i + 1) / k, 1), d = L(i / k, 1), z0 = 0.4 + (5.6 * i) / k, z1 = 0.4 + (5.6 * (i + 1)) / k
    if (det) { g.concrete.quad(at3(a, z1), at3(b, z1), at3(c, z1), at3(d, z1)); g.concrete.quad(at3(d, z0), at3(a, z0), at3(a, z1), at3(d, z1)) } else g.concrete.quad(at3(a, z0), at3(b, z1), at3(c, z1), at3(d, z0))
    for (const [p, q] of [[b, a], [d, c]] as [XY, XY][]) { const e = p === b; g.buff.quad(at3(q, 0), at3(p, 0), at3(p, (e ? z1 : z0) + 0.9), at3(q, (e ? z0 : z1) + 0.9)); g.buff.quad(at3(p, 0), at3(q, 0), at3(q, (e ? z0 : z1) + 0.9), at3(p, (e ? z1 : z0) + 0.9)) }
  }
  // The west gate: a ring of blue fence round the plaza.
  const F: XY[] = [[-80.6, 54.2], [-84.6, 58.6], [-86.9, 64], [-86.2, 69.6], [-83.2, 74], [-78.4, 76.7], [-72.6, 76.4], [-67.4, 74.2], [-63.4, 72.8]]
  for (let i = 0; i < F.length - 1; i++) {
    const w = wall(F[i], F[i + 1])
    if (!det) { slope(g.blue, w.at(0, 0), w.at(w.L, 0), w.at(w.L, 3), w.at(0, 3)); continue }
    for (const z of [0.3, 1.6, 3]) rod(g.blue, w.at(0, z), w.at(w.L, z), 0.12)
    for (let s = 0; s < w.L; s += 0.55) rod(g.blue, w.at(s, 0), w.at(s, 3), s === 0 ? 0.3 : 0.07)
    if (i > 0 && i < 4) slab(g.blue, g.blue, [w.xy(0.2, 0.9), w.xy(w.L - 0.2, 0.9), w.xy(w.L - 0.2, -0.9), w.xy(0.2, -0.9)], 3, 3.45)
  }

  // Surf Avenue: the brick ticket front, then the glass lobby.
  const t0 = arcade, t1 = 68.6, t2 = 82.4
  rect(g.brick, S.at, t0, t1, 0, 3.6, 0.1)
  solid(g.buff, g.concrete, [S.xy(t0, 0.12), S.xy(t1, 0.12), S.xy(t1, -0.6), S.xy(t0, -0.6)], 3.6, 6.9)
  for (const c of [t0 + 4.3, t0 + 11]) {
    rect(g.win, S.at, c - 1.6, c + 1.6, 1.1, 2.5, 0.14)
    ticketSign(g, S.at, c, 3.3, det)
  }
  const lobby: XY[] = [S.xy(t1, 3.4), S.xy(t2, 3.4), S.xy(t2, -1.2), S.xy(t1, -1.2)]
  solid(g.win, null, lobby, 0, 8)
  solid(g.blue, g.roof, lobby, 8, 9.5)
  for (let i = 0; i < 3; i++) {
    const w = wall(lobby[(i + 3) % 4], lobby[(i + 4) % 4]), n = Math.round(w.L / (det ? 1.55 : 4.6))
    for (let j = 0; j <= n; j++) bar(g.blue, w.at, Math.max(0, (j * w.L) / n - 0.08), Math.min(w.L, (j * w.L) / n + 0.08), 0, 8, 0, 0.1, 'lr')
    if (det) for (const z of [2.6, 5.3]) bar(g.blue, w.at, 0, w.L, z, z + 0.14, 0, 0.12, 'tb')
  }
  if (det) { const f = wall(lobby[0], lobby[1]), l = caps(g.concrete, f.at, 'TEAMSTORE', 0, 0, 0, 0, 0, 0.6, 1.3); caps(g.concrete, f.at, 'TEAMSTORE', (f.L - l * 0.72) / 2, 8.4, 0.72, 0.17, 0.05, 0.6, 1.3) }
}

/** A ticket window's sign: a blue scrolled board with bulbs, a sunburst, a ball and TICKETS in neon. */
function ticketSign(g: G, at: At, c: number, z: number, det: boolean) {
  const half = [...curve([0, 2.35], [0.8, 2.3], [1.35, 1.65], 4), ...curve([1.35, 1.65], [1.8, 1.05], [2.7, 0.95], 3).slice(1)]
  const top = [...half.map(([u, v]) => [-u, v] as Pt).reverse(), ...half.slice(1)], to = (r: Pt[]) => r.map(([u, v]) => [c + u, z + v] as Pt)
  const ring = to([[-2.7, 0], [2.7, 0], ...[...top].reverse()])
  if (!det) { shape(g.blue, at, ring, 0.2); return }
  raised(g.blue, at, ring, 0.1, 0.35)
  strokes(g.red, [to(top)], { width: 0.2, depth: 0, flat: true, place: (u, v) => at(u, v, 0.38) })
  for (const [u, v] of along(to(top), 0.3)) bulb(g.gold, at, u, v, 0.38, 0.06)
  for (let i = 0; i <= 14; i++) { // the rays, blue and gold in turn
    const a = ((8 + (164 * i) / 14) * Math.PI) / 180, C = Math.cos(a), Sn = Math.sin(a), r1 = Math.min(1.75, 1.3 / Math.max(0.3, Sn) * 1.0)
    strokes(i % 2 ? g.gold : g.cyan, [to([[C * 0.55, 0.78 + Sn * 0.55], [C * r1, 0.78 + Sn * r1 * 0.9]])], { width: 0.06, depth: 0, flat: true, place: (u, v) => at(u, v, 0.39) })
  }
  shape(g.lamp, at, disc(c, z + 0.8, 0.47, 0.47, 14), 0.4) // the ball is lit from inside
  for (const s of [[[-0.42, 0.78], [0, 1.0], [0.3, 1.16]], [[0, 0.42], [0.2, 0.75], [0.46, 0.82]]]) strokes(g.red, [to(s as Pt[])], { width: 0.035, depth: 0, flat: true, place: (u, v) => at(u, v, 0.42) })
  const l = caps(g.gold, at, 'TICKETS', 0, 0, 0, 0, 0), h = 0.78
  caps(g.red, at, 'TICKETS', c - (l * h) / 2, z + 0.12, h, 0.21, 0.5)
  caps(g.gold, at, 'TICKETS', c - (l * h) / 2, z + 0.12, h, 0.09, 0.53)
}

// ------------------------------------------------ the press box and suites
function pressBox(g: G, det: boolean) {
  const F1 = 10.6, F2 = 13.8, ROOF = 17.6, all = [...PIN, ...WIN.slice(1)], out = [...POUT, ...WOUT.slice(1)]
  const between = (a: XY[], b: XY[], u: number) => a.map((p, i) => lerp2(p, b[i], u))
  const ring = (a: XY[], b: XY[]) => [...a, ...[...b].reverse()]
  // Floors: the balconies reach past the glass toward the field.
  const over = (a: XY[], d: number) => offset(a, () => -d)
  slab(g.blue, g.concrete, ring(over(all, 3.4), out), F1 - 0.7, F1)
  slab(g.blue, g.concrete, ring(over(all, 1.6), out), F2 - 0.5, F2)
  // Glass to the field, buff walls behind.
  const face = between(all, out, 0.09), rear = between(all, out, 0.86)
  const storey = (n0: number, z0: number, z1: number) => {
    const f = face.slice(0, n0), r = rear.slice(0, n0)
    for (let i = 0; i < f.length - 1; i++) {
      const a = wall(f[i], f[i + 1]), b = wall(r[i + 1], r[i])
      rect(g.win, a.at, 0, a.L, z0, z1, 0)
      const m = det ? Math.max(2, Math.round(a.L / 1.5)) : 1
      for (let k = 0; k < m; k++) { const main = k === 0, h = main ? 0.3 : 0.06; bar(main ? g.concrete : g.blue, a.at, Math.max(0, (k * a.L) / m - h), (k * a.L) / m + h, z0, z1, 0, main ? 0.14 : 0.08, 'lr') }
      rect(g.buff, b.at, 0, b.L, z0, z1, 0)
    }
    const s = wall(r[0], f[0]), e = wall(f[f.length - 1], r[r.length - 1])
    rect(g.buff, s.at, 0, s.L, z0, z1, 0)
    rect(g.buff, e.at, 0, e.L, z0, z1, 0)
  }
  storey(all.length, F1, F2 - 0.5)
  storey(PIN.length, F2, ROOF - 0.5)
  slab(g.concrete, g.roof, ring(over(PIN, 0.9), offset(POUT, () => 0.3)), ROOF - 0.5, ROOF)
  // Under the suites: the shops, and the drum columns at the front.
  const shop0 = between(all, out, 0.42), shop1 = between(all, out, 0.8)
  for (let i = 0; i < all.length - 1; i++) {
    const a = wall(shop0[i], shop0[i + 1]), b = wall(shop1[i + 1], shop1[i])
    rect(g.buff, b.at, 0, b.L, DECK, F1 - 0.7, 0)
    rect(g.buff, a.at, 0, a.L, DECK, F1 - 0.7, 0)
    if (det) { rect(g.win, a.at, a.L * 0.08, a.L * 0.92, DECK + 0.2, DECK + 2.5, 0.05); rect(g.blue, a.at, a.L * 0.08, a.L * 0.92, DECK + 2.6, DECK + 3.5, 0.05) }
  }
  for (const [i, k] of [[0, 1], [all.length - 1, -1]] as const) { const e = k > 0 ? wall(shop1[i], shop0[i]) : wall(shop0[i], shop1[i]); rect(g.buff, e.at, 0, e.L, DECK, F1 - 0.7, 0) }
  const chain = over(all, 1.2), line = along2(chain)
  for (let k = 0; k <= 7; k++) {
    const p = line.at(1.2 + (k * (line.L - 2.4)) / 7, 0)
    g.concrete.loft([DECK, F1 - 0.7].map((z) => circle(p[0], p[1], 0.5, det ? 10 : 6).map((q) => at3(q, z))))
  }
  // The concourse's coloured light tubes, red, yellow and blue by turns.
  if (det) for (let k = 0; k < 24; k++) for (const [r, inn] of [[0, 2.6], [1, 0.9], [2, -0.8]]) {
    const l2 = along2(over(all, inn)), s = (k / 24) * l2.L + 0.4, a = l2.at(s, F1 - 0.8), b = l2.at(s + 1.15, F1 - 0.8)
    rod([g.red, g.gold, g.cyan][(k + r) % 3], a, b, 0.13)
  }
  // Balcony rails toward the field, and round the terrace.
  if (det) for (const [c, z] of [[over(all, 3.3), F1], [over(all, 1.5), F2]] as [XY[], number][]) for (let i = 0; i < c.length - 1; i++) {
    rod(g.blue, at3(c[i], z + 1), at3(c[i + 1], z + 1), 0.09)
    const w = wall(c[i], c[i + 1]), m = Math.round(w.L / 2.2)
    for (let k = 0; k < m; k++) rod(g.blue, w.at((k * w.L) / m, z), w.at((k * w.L) / m, z + 1), 0.07)
  }
  if (det) for (let i = 0; i < WOUT.length - 1; i++) rod(g.blue, at3(WOUT[i], F2 + 1), at3(WOUT[i + 1], F2 + 1), 0.09)
  // The name: on the lower wing over Surf Avenue and round the west side.
  const b1 = along2([[-22.4, 70.4], [-30, 70.1], [-37, 68.6], [-42.4, 66.7]]), b2 = along2(offset(POUT.slice(0, 4), () => 0.35).reverse())
  for (const [b, z0, z1] of [[b1, 10.1, 14.1], [b2, 13.3, 17.1]] as const) {
    let s = 0
    for (const l of b.runs) {
      bar(g.blue, b.at, s + 0.001, s + l - 0.001, z0, z1, -0.12, 0.08, 'tb')
      g.blue.quad(b.at(s + l - 0.001, z0, -0.12), b.at(s + 0.001, z0, -0.12), b.at(s + 0.001, z1, -0.12), b.at(s + l - 0.001, z1, -0.12))
      s += l
    }
    parkMark(g, b.at, b.L / 2, (z0 + z1) / 2, b.L * 0.93, det, 0.14)
  }
  // The lift tower, clad in ribbed panels, and north-east of it the open blue stair frame with its curved head.
  const spin = (c: XY, a: number, b: number): XY => [c[0] + a * 0.94 - b * 0.34, c[1] + a * 0.34 + b * 0.94]
  const L0: XY = [-53.9, 61], box: XY[] = [spin(L0, -2.7, -1.2), spin(L0, 2.7, -1.2), spin(L0, 2.7, 1.2), spin(L0, -2.7, 1.2)]
  solid(g.concrete, g.roof, box, DECK, 19.6)
  if (det) for (let i = 0; i < 4; i++) { const w = wall(box[i], box[(i + 1) % 4]); for (let z = 7.2; z < 19.5; z += 1.25) bar(g.concrete, w.at, 0, w.L, z, z + 0.1, 0, 0.05, 'tb') }
  const S0: XY = [-50.9, 63.8], w = det ? 0.24 : 0.4, fr = (a: number, b: number, z: number): V3 => at3(spin(S0, a, b), z)
  for (const b of [-1.2, 1.2]) {
    rod(g.blue, fr(2.3, b, DECK), fr(2.3, b, 22.7), w)
    rod(g.blue, fr(-2.3, b, DECK), fr(-2.3, b, 21.2), w)
    const head = arc([2.3, 21.2], 4.6, 1.5, 180, 90, det ? 6 : 2)
    for (let i = 0; i < head.length - 1; i++) rod(g.blue, fr(head[i][0], b, head[i][1]), fr(head[i + 1][0], b, head[i + 1][1]), w)
    for (let z = 8; z < 21; z += det ? 1.65 : 6) rod(g.blue, fr(-2.3, b, z), fr(2.3, b, z), det ? 0.15 : 0.3)
    if (det) rod(g.blue, fr(0, b, DECK), fr(0, b, 22.2), 0.15)
  }
  if (det) for (let z = 8; z < 21; z += 1.65) for (const a of [-2.3, 2.3]) rod(g.blue, fr(a, -1.2, z), fr(a, 1.2, z), 0.15)
  if (det) for (const a of [-2.3, -1, 0.4, 2.3]) { const z = 21.2 + 1.5 * Math.sqrt(1 - ((a - 2.3) / 4.6) ** 2); rod(g.blue, fr(a, -1.2, z), fr(a, 1.2, z), 0.15) }
  // Blue outside stairs at the two ends. The upper flight's sides run on past
  // the terrace, as photo 51208543475 shows.
  for (const [a, b] of [[[-15.4, 60.5], [-15.4, 69.3]], [[-63.2, 29.6], [-72, 33.4]]] as [XY, XY][]) {
    const l = wall(a, b), W = 0.9
    for (const [s0, z0, s1, z1] of [[l.L, DECK, 1, F1], [1, F1, l.L - 0.6, 15.6]]) {
      const q = [-W, W].flatMap((d) => [l.at(s0, z0, d), l.at(s1, z1, d)])
      slope(g.blue, q[0], q[1], q[3], q[2])
      for (const j of [0, 2]) { const p = q[j], r = q[j + 1]; slope(g.blue, p, r, [r[0], r[1], r[2] + 1], [p[0], p[1], p[2] + 1]) }
    }
    rod(g.blue, l.at(l.L - 0.4, DECK), l.at(l.L - 0.4, 15.6), 0.35)
  }
}

// --------------------------------------------------------------- sunshades
/** Striped awnings, the back edge to the left of f0 to f1, that dip in the middle: `dip` lists [place along, front height]. */
function shade(g: G, f0: XY, f1: XY, b1: XY, b0: XY, dip: [number, number][], stripes: [number, 'blue' | 'yellow'][], det: boolean) {
  const zAt = (t: number) => { const i = Math.max(1, dip.findIndex(([u]) => u >= t - 1e-9)), [a, z0] = dip[i - 1], [b, z1] = dip[i]; return z0 + ((z1 - z0) * (t - a)) / (b - a) }
  let t0 = 0
  for (const [end, c] of stripes) {
    const cuts = [t0, ...dip.map(([u]) => u).filter((u) => u > t0 + 1e-6 && u < end - 1e-6), end]
    for (let i = 0; i < cuts.length - 1; i++) {
      const [a, b] = [cuts[i], cuts[i + 1]], F = [at3(lerp2(f0, f1, a), zAt(a)), at3(lerp2(f0, f1, b), zAt(b))], B = [at3(lerp2(b0, b1, a), zAt(a) - 1.2), at3(lerp2(b0, b1, b), zAt(b) - 1.2)]
      const dn = (v: V3): V3 => [v[0], v[1], v[2] - 0.35]
      g[c].quad(F[0], F[1], B[1], B[0])
      g[c].quad(dn(B[0]), dn(B[1]), dn(F[1]), dn(F[0]))
      g.blue.quad(dn(F[0]), dn(F[1]), F[1], F[0])
      g.blue.quad(dn(B[1]), dn(B[0]), B[0], B[1])
    }
    t0 = end
  }
  for (const [t, s] of [[0, 1], [1, -1]]) { const f = at3(lerp2(f0, f1, t), zAt(t)), b = at3(lerp2(b0, b1, t), zAt(t) - 1.2), d = (v: V3): V3 => [v[0], v[1], v[2] - 0.35]; if (s > 0) g.blue.quad(d(b), d(f), f, b); else g.blue.quad(b, f, d(f), d(b)) }
  const L = Math.hypot(f1[0] - f0[0], f1[1] - f0[1]), n = Math.max(2, Math.round(L / 10.5))
  for (let k = 0; k < n; k++) {
    const t = (k + 0.5) / n, p = lerp2(lerp2(b0, b1, t), lerp2(f0, f1, t), 0.22), z = zAt(t) - 1.2
    rod(g.concrete, at3(p, DECK - 0.9), at3(p, z), 0.5)
    if (!det) continue
    const q = (v: number) => at3(lerp2(lerp2(b0, b1, t), lerp2(f0, f1, t), v), z - 0.45 + 1.2 * v)
    rod(g.blue, q(0.02), q(0.98), 0.3)
    rod(g.concrete, at3(p, 9.6), q(0.7), 0.28)
  }
}
function shades(g: G, det: boolean) {
  const W: [number, 'blue' | 'yellow'][] = [[0.035, 'blue']]
  for (let k = 0; k < 8; k++) W.push([0.035 + ((k + 0.78) * 0.965) / 8, 'yellow'], [k === 7 ? 1 : 0.035 + ((k + 1) * 0.965) / 8, 'blue'])
  shade(g, [-41.7, -45], [-54.8, -2.3], [-62.2, -4.6], [-48.8, -48], [[0, 12.9], [0.24, 11.3], [0.5, 12.6], [0.7, 11.3], [1, 13.2]], W, det)
  shade(g, [-11.5, 54.4], [9.8, 53.9], [9.8, 61.6], [-11.5, 62.4], [[0, 13.1], [0.5, 11.9], [1, 12.7]], [[0.202, 'blue'], [0.413, 'yellow'], [0.64, 'blue'], [0.718, 'yellow'], [1, 'blue']], det)
  shade(g, [14.6, 53.6], [34.3, 52.9], [34.3, 60.6], [14.6, 61.6], [[0, 12.6], [0.45, 11.6], [1, 12.8]], [[0.218, 'blue'], [0.305, 'yellow'], [0.543, 'blue'], [0.782, 'yellow'], [1, 'blue']], det)
}

// ------------------------------------------------------------ light towers
function towers(g: G, det: boolean) {
  for (const { p, top, f, ring } of TOWERS) {
    const c = top - RING, s: XY = [-f[1], f[0]], n = det ? 24 : 12
    const at = (a: number, z: number, o: number): V3 => [p[0] + s[0] * a + f[0] * o, p[1] + s[1] * a + f[1] * o, z]
    const pole = (r: number, z: number) => circle(p[0], p[1], r, det ? 8 : 6).map((q) => at3(q, z))
    g.concrete.loft([pole(0.62, 0), pole(0.4, c), pole(0.24, top)])
    // The steel ring, its cross-bar, and the neon tube round it.
    const R = (k: number, r: number, o: number): V3 => at(r * Math.cos((2 * Math.PI * k) / n), c + r * Math.sin((2 * Math.PI * k) / n), o)
    for (let k = 0; k < n; k++) {
      if (det) rod(g.concrete, R(k, RING - 0.19, 0.35), R(k + 1, RING - 0.19, 0.35), 0.18)
      rod(g[ring], R(k, RING, 0.35), R(k + 1, RING, 0.35), det ? 0.18 : 0.34)
    }
    rod(g.concrete, at(-RING, c, 0.35), at(RING, c, 0.35), det ? 0.2 : 0.3)
    // The lamps: three rows over the cross-bar, tipped down to the field.
    const tip: V3 = [f[0], f[1], -0.45]
    if (!det) { g.lamp.lens(at(-2.6, c + 1.9, 0.8), at(2.6, c + 1.9, 0.8), 2.9, [f[0], f[1], -0.2], 0.1); slope(g.concrete, at(-2.6, c + 0.45, 0.6), at(2.6, c + 0.45, 0.6), at(2.6, c + 3.35, 0.6), at(-2.6, c + 3.35, 0.6)); continue }
    for (let r = 0; r < 3; r++) {
      const z = c + 0.95 + r
      rod(g.concrete, at(-2.6, z, 0.4), at(2.6, z, 0.4), 0.12)
      for (let k = 0; k < 6; k++) { const a = -2.35 + k * 0.94; rod(g.concrete, at(a, z, 0.4), at(a, z - 0.22, 0.85), 0.58); g.lamp.lens(at(a - 0.35, z - 0.22, 0.87), at(a + 0.35, z - 0.22, 0.87), 0.7, tip, 0.04) }
    }
  }
}

// --------------------------------------------- the outfield and scoreboard
function outfield(g: G, det: boolean) {
  const run = (pts: XY[], z: number, p: Part) => { for (let i = 0; i < pts.length - 1; i++) { const w = wall(pts[i], pts[i + 1]); solid(p, g.concrete, [w.xy(0), w.xy(w.L), w.xy(w.L, -0.5), w.xy(0, -0.5)], 0, z) } }
  // Clockwise round the field, so each wall's face is to the field.
  run([[68.3, 34.6], [70.4, 11], [78.2, -42.5]], 6.3, g.blue)
  run([[63.2, -62], [45, -77.4], [-19, -76.6]], 3.6, g.seats)
  const eye = wall([78.2, -46], [65.6, -59.8]) // the batter's eye
  solid(g.seats, g.seats, [eye.xy(0), eye.xy(eye.L), eye.xy(eye.L, -1.2), eye.xy(0, -1.2)], 0, 13.2)
  for (const [x, y] of [[68.2, 35.2], [-15, -76.2]]) { rod(g.yellow, [x, y, 0], [x, y, 14.6], 0.35); if (det) { rod(g.yellow, [x + 0.55, y + 0.2, 4], [x + 0.55, y + 0.2, 14.4], 0.12); for (let z = 4; z < 14.6; z += 1.7) rod(g.yellow, [x, y, z], [x + 0.55, y + 0.2, z], 0.1) } }

  const w = wall([70.9, 10.4], [73.6, -9.2]), at = w.at, B0 = 6.7, B1 = 12.6, L = w.L
  solid(g.concrete, g.concrete, [w.xy(0), w.xy(L), w.xy(L, -1.3), w.xy(0, -1.3)], B0, B1)
  for (const s of [3, 8, 13, 17.5]) rod(g.concrete, at(s, 0, -0.7), at(s, B0, -0.7), 0.5)
  rect(g.seats, at, 0.2, 9.1, B0 + 0.2, B1 - 0.2, 0.06) // the screens, blank
  rect(g.seats, at, 9.4, L - 0.2, B0 + 2.3, B1 - 0.2, 0.06)
  rect(g.seats, at, 9.4, L - 0.2, B0 + 0.2, B0 + 2, 0.06)
  // Over it the profile of a wooden coaster: a hill, a dip and a rise.
  const T: Pt[] = [[0.2, 12.6], [0.6, 14.7], [1.3, 16.2], [2.6, 17.4], [4.4, 18.1], [6.4, 18.3], [8.4, 17.9], [10.4, 16.7], [12.4, 15], [14.4, 14], [16.4, 14.2], [18.4, 15.1], [19.6, 15.9]]
  const zT = (s: number) => { const i = Math.max(1, T.findIndex(([u]) => u >= s)), [a, b] = [T[i - 1], T[i]]; return b[1] - ((b[1] - a[1]) * (b[0] - s)) / (b[0] - a[0]) }
  for (let i = 0; i < T.length - 1; i++) {
    rod(g.concrete, at(...T[i], -0.4), at(...T[i + 1], -0.4), det ? 0.26 : 0.4)
    if (det) rod(g.concrete, at(T[i][0], T[i][1] - 0.7, -0.4), at(T[i + 1][0], T[i + 1][1] - 0.7, -0.4), 0.14)
  }
  const posts = det ? [2, 4.2, 6.4, 8.6, 10.8, 13, 15.2, 17.4, 19.4] : [4.2, 8.6, 13, 17.4]
  posts.forEach((s, i) => { rod(g.concrete, at(s, B1, -0.4), at(s, zT(s), -0.4), det ? 0.16 : 0.26); if (det && i < posts.length - 1) rod(g.concrete, at(s, zT(s) - 0.6, -0.4), at(posts[i + 1], B1, -0.4), 0.1) })
  // The name on a blue strip, and the badge above it.
  rect(g.blue, at, 2.8, 14.9, B1 + 0.05, B1 + 1.75, 0.1)
  g.blue.quad(at(14.9, B1 + 0.05, 0), at(2.8, B1 + 0.05, 0), at(2.8, B1 + 1.75, 0), at(14.9, B1 + 1.75, 0))
  if (det) parkMark(g, at, 8.6, B1 + 0.9, 8.4, det, 0.14)
  badge(g, at, 7.6, 16.05, det ? 3.6 : 4, det, 0.12)
  slope(g.blue, at(6.7, 15.5, 0), at(8.5, 15.5, 0), at(8.5, 16.5, 0), at(6.7, 16.5, 0))
  // BROOKLYN, a letter to a car, a rider's round head in each.
  const heads = [g.blue, g.brick, g.concrete, g.yellow, g.brick, g.blue, g.roof, g.yellow]
  ;[...'BROOKLYN'].forEach((c, i) => {
    const s = [0.62, 1.25, 2.1, 3.1, 4.05, 4.95, 5.85, 6.85][i], z = zT(s), a = Math.max(0, ((62 - i * 10.5) * Math.PI) / 180), C = Math.cos(a), S = Math.sin(a)
    const car: At = (u, v, d = 0) => at(s + u * C - v * S * 0.9, z + u * S + v * C, d)
    if (!det) { if (i % 2) return; shape(g.blue, car, [[-0.6, -0.35], [0.6, -0.35], [0.6, 0.6], [-0.6, 0.6]], 0.1); shape(heads[i], car, disc(0, 1, 0.32, 0.32, 6), 0.1); return }
    raised(g.blue, car, [[-0.34, -0.45], [0.34, -0.45], [0.42, 0.35], [-0.42, 0.35]], -0.2, 0.1)
    const l = CAPS[c][0]; caps(g.yellow, car, c, (-l * 0.55) / 2, -0.33, 0.55, 0.22, 0.13)
    raised(heads[i], car, disc(0, 0.72, 0.22, 0.22, 8), -0.05, 0.1)
    if (i === 1 || i === 7) for (const q of [-1, 1]) strokes(heads[i], [[[q * 0.12, 0.8], [q * 0.4, 1.35]]], { width: 0.08, depth: 0.05, flat: true, place: (u, v, d) => car(u, v, d) })
  })
}

async function build(det: boolean) {
  const g = Object.fromEntries(KEYS.map((k) => [k, new Part()])) as G
  // The low model has one pale masonry colour and one colour of neon.
  if (!det) { g.buff = g.concrete; g.brick = g.concrete; g.roof = g.concrete; g.red = g.cyan; g.gold = g.cyan }
  stands(g, det)
  concourse(g, det)
  pressBox(g, det)
  shades(g, det)
  towers(g, det)
  outfield(g, det)
  const own = (k: keyof G) => g[k]
  await save('Maimonides Park', 'nyc-maimonides-park', det, [
    { part: own('concrete'), material: det ? finish('ballpark-concrete', 0xd2d0ca) : finish('ballpark-masonry', 0xd6cdbc) },
    { part: own('seats'), material: finish('ballpark-seats', 0x3f6b5f) },
    ...(det ? [
      { part: own('buff'), material: finish('ballpark-buff', 0xe3d6bb) },
      { part: own('brick'), material: finish('ballpark-brick', 0xb27c78) },
      { part: own('roof'), material: finish('ballpark-gravel', 0xa8937f) },
    ] : []),
    { part: own('blue'), material: finish('ballpark-blue', 0x4f83bd) },
    { part: own('yellow'), material: finish('ballpark-yellow', 0xf0cf5a) },
    { part: own('win'), material: PALETTE.window },
    { part: own('lamp'), material: FLOODLIGHT },
    { part: own('cyan'), material: finish('neon-ring-blue', 0x86cbe2) },
    ...(det ? [
      { part: own('red'), material: finish('neon-ring-red', 0xdf665a) },
      { part: own('gold'), material: finish('neon-ring-gold', 0xf3c35c) },
    ] : []),
  ], { bearing: 0, osm: 'way/266063810', height: 37.2 }, 6500)
}
await build(false)
await build(true)
