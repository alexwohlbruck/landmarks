/**
 * First National Bank Field, Greensboro, North Carolina (Moser Mayer Phoenix
 * with Tetra Tech, 2004-05), home of the Greensboro Grasshoppers. Known as
 * First Horizon Park, NewBridge Bank Park and Yadkin Bank Park before 2017.
 * Procedural, CC0-1.0, no textures. bun generators/gso-ballpark.ts writes
 * both levels.
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor -79.79515,
 * 36.0765, just west of the pitcher's mound. In this file z = 0 is the FIELD at
 * home plate; the concourse is 4.9 above it and the Bellemeade Street pavement
 * 2.55. The GLB is raised by LIFT, so that its y = 0 is the lowest ground it
 * stands on, at the left-centre floodlight mast.
 *
 * What makes it read as itself: the red brick street front with its pale
 * coping, arcade and great arched gable over the three entrance arches; the
 * green roof bent round home plate over the glazed suites, with two steel
 * light frames standing through it; the green seating bowl; the scoreboard
 * with its arch.
 *
 * Evidence
 * - OSM way/133178249 (outline of the building, on the aerial to 0.5 m) and the
 *   seating, way/1337286509 and way/1337286510.
 * - Measured, NC OneMap state orthophotos ("free and unrestricted use"): the
 *   plan, from the tiles dated 2026-03-01 and 2018-02-03.
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 * - No usable lidar covers Greensboro. Heights rest on camera fits to that plan:
 *   - f2 and f5 (street front, two photos within 0.2 m of each other): coping
 *     8.15, gable eave 12.8, gable crown 15.8, entrance arches 6.0, concourse
 *     2.35 above the pavement, +-0.6. The west wall's shadow (sun 41 degrees
 *     up on 1 March 2026) makes the coping 7.4, so the front is drawn at 0.965.
 *   - b6 (from behind home plate): suite roof 15.8 at its front edge, glass
 *     9.9 to 12.7, balcony 8.45, light frames 29.8, scoreboard 14.7 and its
 *     arch 17.8, right-field mast 35.2, all +-0.5 above the field. Shadows give
 *     28.6 for the frames and 34.8 for the mast.
 * - Photos:
 *   f2, f5, f1, f0, f3: Charles Smith, "NewBridge Bank Park, Greensboro, North
 *     Carolina 100_0888 / 0889 / 0899 / 0915 / 0916.JPG", CC BY-SA 2.0
 *     https://www.flickr.com/photos/24415055@N00/5013470703/ (street front)
 *     https://www.flickr.com/photos/24415055@N00/5014076212/ (street front)
 *     https://www.flickr.com/photos/24415055@N00/5013467797/ (GREENSBORO)
 *     https://www.flickr.com/photos/24415055@N00/5013466979/ (scoreboard)
 *     https://www.flickr.com/photos/24415055@N00/5013467109/ (party deck)
 *   b6: Indy beetle, "Yadkin Bank Park.jpg", CC BY-SA 4.0 (2015)
 *     https://commons.wikimedia.org/wiki/File:Yadkin_Bank_Park.jpg
 *   b2: Wahkeenah, "First Horizon Park.JPG", public domain (2005)
 *     https://commons.wikimedia.org/wiki/File:First_Horizon_Park.JPG
 *   b1, b4: "Downtown Ballpark - panoramio.jpg" and "NewBridge Bank Park -
 *     GREENSBORO - panoramio.jpg", CC BY-SA 3.0 (2012, the east wall)
 *     https://commons.wikimedia.org/wiki/File:Downtown_Ballpark_-_panoramio.jpg
 *     https://commons.wikimedia.org/wiki/File:NewBridge_Bank_Park_-_GREENSBORO_-_panoramio.jpg
 * - GREENSBORO on the east wall is lettered after f1 and b4 (an exception to
 *   STYLE.md's "Famous signs": the user asked for real signs). Its letters are
 *   polished metal and mirror the sky in f1, so they are bare metal close up.
 * - Estimated: the roof's rear edge (13.4), the barrel roofs' heights, the
 *   arcade east of the fifth arch (seen only through the east gate in b1), the
 *   party deck's roof (9.6, from its shadow), the outfield masts (25, shadows).
 * - Left out: the giant baseballs and the fountain by the east wall, gone from
 *   the 2026 aerial, where an office tower stands on their plaza; the name on
 *   the gable and the scoreboard, changed in 2017 with no open photo of the new
 *   signs; adverts; the field and its fence; the lawn and playground.
 * - Doubt: the map's terrain here is a survey of June 2003, before the field
 *   was dug, and stands up to 3.5 m over the real field. The model keeps the
 *   real levels.
 */
import { Part, type V3 } from './mesh'
import { FLOODLIGHT, finish, PALETTE } from './palette'
import { box, prism, quad, triangulate, type XY } from './dc-nationals-park'
import { mix, railing, rake, wall, writeLod, type Pair } from './clt-stadium-kit'
import { strokes, type Pt } from './lettering'
import { word } from './dur-wallace-wade'

const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]

/** A vertical face seen from outside: s to the reader's right along a→b, z up, d out of the wall. */
export class Face {
  L: number; u: XY; n: V3
  constructor(public a: XY, public b: XY) {
    this.L = Math.hypot(b[0] - a[0], b[1] - a[1]); this.u = [(b[0] - a[0]) / this.L, (b[1] - a[1]) / this.L]; this.n = [this.u[1], -this.u[0], 0]
  }
  p(s: number, z: number, d = 0): V3 { return [this.a[0] + this.u[0] * s + this.n[0] * d, this.a[1] + this.u[1] * s + this.n[1] * d, z] }
  /** A flat panel. */
  flat(p: Part, s0: number, s1: number, z0: number, z1: number, d = 0) { quad(p, [this.p(s0, z0, d), this.p(s1, z0, d), this.p(s1, z1, d), this.p(s0, z1, d)], this.n) }
  /** A slab standing out of the wall from d0 to d1, with its top, ends and underside. */
  slab(p: Part, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) {
    this.flat(p, s0, s1, z0, z1, d1); const q = (P: V3[], h: V3) => quad(p, P, h), m: V3 = [-this.u[0], -this.u[1], 0]
    q([this.p(s0, z1, d0), this.p(s1, z1, d0), this.p(s1, z1, d1), this.p(s0, z1, d1)], UP); q([this.p(s0, z0, d0), this.p(s1, z0, d0), this.p(s1, z0, d1), this.p(s0, z0, d1)], DOWN)
    q([this.p(s0, z0, d0), this.p(s0, z0, d1), this.p(s0, z1, d1), this.p(s0, z1, d0)], m); q([this.p(s1, z0, d0), this.p(s1, z0, d1), this.p(s1, z1, d1), this.p(s1, z1, d0)], [this.u[0], this.u[1], 0])
  }
}
export type Opening = { c: number; w: number; sill: number; spring: number; rise: number }
/** The head of an opening as points from left to right: a flat, segmental or round arch, grown outward by `g`. */
export function head(o: Opening, n: number, g = 0): Pt[] {
  const r = o.w / 2; if (!o.rise) return [[o.c - r - g, o.spring + g], [o.c + r + g, o.spring + g]]
  const R = (r * r + o.rise * o.rise) / (2 * o.rise), a = Math.asin(Math.min(1, r / R)), z = o.spring + o.rise - R
  return Array.from({ length: n + 1 }, (_, i): Pt => { const t = -a + (2 * a * i) / n; return [o.c + (R + g) * Math.sin(t), z + (R + g) * Math.cos(t)] })
}
/** A wall from s0 to s1 with real openings: faces, reveals `depth` deep and a dark plane behind. */
export function pierced(face: Part, reveal: Part, dark: Part, W: Face, s0: number, s1: number, z0: number, z1: number, ops: Opening[], depth: number, n: number, d = 0) {
  let s = s0
  for (const o of [...ops].sort((a, b) => a.c - b.c)) {
    const l = o.c - o.w / 2, r = o.c + o.w / 2, H = head(o, n)
    if (l > s + 1e-6) W.flat(face, s, l, z0, z1, d)
    if (o.sill > z0) { W.flat(face, l, r, z0, o.sill, d); quad(reveal, [W.p(l, o.sill, d), W.p(r, o.sill, d), W.p(r, o.sill, d - depth), W.p(l, o.sill, d - depth)], UP) }
    for (let i = 0; i + 1 < H.length; i++) {
      const [a, b] = [H[i], H[i + 1]]
      quad(face, [W.p(a[0], a[1], d), W.p(b[0], b[1], d), W.p(b[0], z1, d), W.p(a[0], z1, d)], W.n)
      const c = W.p(o.c, o.spring, d), m = W.p((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, d)
      quad(reveal, [W.p(a[0], a[1], d), W.p(b[0], b[1], d), W.p(b[0], b[1], d - depth), W.p(a[0], a[1], d - depth)], o.rise ? [c[0] - m[0], c[1] - m[1], c[2] - m[2] - 0.01] : DOWN)
      quad(dark, [W.p(a[0], o.sill, d - depth), W.p(b[0], o.sill, d - depth), W.p(b[0], b[1], d - depth), W.p(a[0], a[1], d - depth)], W.n)
    }
    for (const [x, k] of [[l, 1], [r, -1]]) quad(reveal, [W.p(x, o.sill, d), W.p(x, o.spring, d), W.p(x, o.spring, d - depth), W.p(x, o.sill, d - depth)], [W.u[0] * k, W.u[1] * k, 0])
    s = r
  }
  if (s < s1 - 1e-6) W.flat(face, s, s1, z0, z1, d)
}
/** A flush band round an opening's head. */
export function archivolt(p: Part, W: Face, o: Opening, n: number, g: number, d: number) {
  const A = head(o, n), B = head(o, n, g)
  for (let i = 0; i + 1 < A.length; i++) quad(p, [W.p(...A[i], d), W.p(...A[i + 1], d), W.p(...B[i + 1], d), W.p(...B[i], d)], W.n)
}
/** Lettering faces for a wall, for `word`. */
export const onWall = (W: Face) => (u: number, v: number, d: number): V3 => W.p(u, v, d)

// ---- Levels above the field, and heights on the street front (local fit → field)
/** The lowest ground, at the left-centre mast, is this far under the field: y = 0 is there. */
const LIFT = 0.9
const DECK = 4.9, PAVE = 2.55
const st = (h: number) => PAVE + h * 0.965
const COPE = st(8.15), EAVE = st(12.85), CROWN = st(15.8)
const ROOF = 15.8, LIP = 15, REAR = 13.4

/** The bowl: front row and back row, from the left-field end round home plate to right field. */
const BOWL: Pair[] = ([
  [[0.4, 31], [-14.5, 37.4]], [[-2.4, 20.2], [-17.6, 24.9]], [[-5.5, 9], [-19, 12.4]], [[-8.9, -2], [-22, 1.2]], [[-11.8, -13.8], [-25, -10.4]], [[-13.3, -20], [-27.3, -20.4]],
  [[-12.2, -27.6], [-25.6, -31.5]], [[-9.8, -33.5], [-20.3, -41.8]], [[-4.5, -37.9], [-11.3, -49.3]], [[1.6, -39.3], [-0.5, -53.6]], [[9.5, -38.9], [9.5, -53]], [[20.5, -38.2], [21.5, -52]],
  [[32, -37.6], [32.5, -54.4]], [[45, -36.6], [45.5, -54.6]], [[56, -35.8], [58.4, -53]],
] as [XY, XY][]).map(([f, b]) => ({ f, b }))
/** The suite roof: front edge and rear edge. */
const RF: XY[] = [[-16.7, 20], [-27.3, -20.3], [-25.6, -31.5], [-20.3, -41.8], [-11.3, -49.3], [-0.5, -53.6], [27.5, -51.5]]
const RB: XY[] = [[-32.4, 24.3], [-42.7, -19.8], [-39.8, -36], [-31.8, -52], [-18.4, -63], [-1.5, -67.9], [28.3, -66]]
/** The brick ring behind the concourse: street line and inner line. */
const STREET: XY[] = [[-47.1, 24.5], [-52.3, -63], [-51.2, -68.4], [-47.5, -73], [-42.2, -75.4], [-15.9, -78.7], [4.1, -81.2], [47.1, -86.9], [49.8, -67.6]]
const INNER: XY[] = [[28.6, -65], [-1.5, -66.5], [-17.4, -61.3], [-30.3, -50.8], [-38.2, -35.6], [-41, -19.7], [-32.9, 23.8]]

async function build(D: boolean) {
  const brick = new Part(), cream = new Part(), green = new Part(), dark = new Part(), glass = new Part(), gravel = new Part(), lamp = new Part()
  // close-up colours fold into the low model's six
  const seat = D ? new Part() : dark, slab = D ? new Part() : cream, band = D ? new Part() : brick, steel = D ? new Part() : cream, pole = D ? new Part() : cream, timber = D ? band : cream
  const n = D ? 8 : 5
  const at = (i: number, r: number): XY => { const L = Math.hypot(RB[i][0] - RF[i][0], RB[i][1] - RF[i][1]); return mix(RF[i], RB[i], r / L) }
  const len = (i: number) => Math.hypot(RB[i][0] - RF[i][0], RB[i][1] - RF[i][1])
  const roofZ = (i: number, r: number) => ROOF + ((REAR - ROOF) * r) / len(i)

  // ---- the seating bowl
  rake(BOWL, 1, () => DECK, () => seat, D ? 13 : 0, slab, (i) => i > 0, 1.2)
  for (const [a, b, p] of [[0, 4, green], [4, 10, brick], [10, 14, green]] as [number, number, Part][]) wall(p, BOWL.slice(a, b + 1).map((q) => q.f), 0, () => 1.05, -1)
  if (D) wall(slab, BOWL.map((q) => q.f), 1, () => 1.05, 1)
  { const e = BOWL[14]; quad(green, [v3(e.f, 0), v3(e.b, 0), v3(e.b, DECK), v3(e.f, 1)], [1, 0.1, 0]) } // its right-field end
  // the dugouts, in the front rows
  for (const [a, b] of [[[-9.9, -15.3], [-5, 4]], [[27.6, -36.3], [8, -37.6]]] as [XY, XY][]) {
    const F = new Face(a, b), q = (s: number, d: number): XY => { const p = F.p(s, 0, d); return [p[0], p[1]] }
    prism([q(0, 0.2), q(F.L, 0.2), q(F.L, -3.2), q(0, -3.2)], 0, 2, green, green); F.flat(dark, 0.6, F.L - 0.6, 0.15, 1.6, 0.26)
  }
  // ---- the picnic terraces, the concourse and the party deck past third base
  const T: Pair[] = [{ f: [0.4, 31], b: [-14.5, 37.4] }, { f: [3, 35.5], b: [-16.7, 43] }, { f: [4, 47], b: [-11.6, 51.4] }, { f: [4.8, 59.4], b: [5.4, 60] }].map((q) => ({ f: q.f as XY, b: q.b as XY }))
  rake(T, 1.6, () => DECK, () => slab, D ? 5 : 3, null, () => false)
  wall(green, T.map((q) => q.f), 0, () => 1.6, -1)
  if (D) for (let i = 0; i < 2; i++) for (let r = 0; r < 5; r++) for (let k = 0; k < (i ? 4 : 2); k++) { // tables
    const K = i ? 4 : 2, s = (k + 0.5) / K, t = (r + 0.5) / 5, p = mix(mix(T[i].f, T[i + 1].f, s), mix(T[i].b, T[i + 1].b, s), t), z = 1.6 + (3.3 * (r + 1)) / 5
    box(cream, [p[0], p[1], z + 0.75], [[1, 0, 0], [0, 1, 0], UP], [0.55, 0.55, 0.05], true); box(dark, [p[0], p[1], z + 0.35], [[1, 0, 0], [0, 1, 0], UP], [0.08, 0.08, 0.35])
  }
  const NDECK: XY[] = [[-14.5, 37.4], [-17.6, 24.9], [-16.7, 20], [-32.9, 23.8], [-30.9, 32.8], [-30.4, 52.6], [6.8, 79.5], [13.3, 73.7], [11.8, 72.2], [10.6, 59.4], [5.4, 60], [-11.6, 51.4], [-16.7, 43]]
  prism(NDECK, 0, DECK, slab, slab)
  { // the green wall under the party deck, by the left-field pole, and the retaining walls' rail
    const F = new Face([10.6, 59.4], [11.8, 72.2]); F.flat(green, 0, F.L, 0, DECK + 1, 0.06); const G = new Face([5.4, 60], [10.6, 59.4]); G.flat(green, 0, G.L, 0, DECK + 1, 0.06)
    for (const W of [F, G]) W.slab(green, 0, W.L, DECK, DECK + 1, -0.2, 0.05)
    if (D) railing(dark, [[-30.9, 32.8], [-30.4, 52.6], [6.8, 79.5], [13.3, 73.7]], () => DECK, 3)
  }
  { // its roof: a shallow hip on timber posts
    const P: XY[] = [[-4.8, 69.3], [6.8, 79.2], [11.6, 74.6], [10.6, 64.6], [4.6, 60.3]], c: V3 = [4, 70, 10.3]
    P.forEach((a, i) => { const b = P[(i + 1) % 5], o: V3 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0]
      quad(green, [v3(a, 9.5), v3(b, 9.5), c, c], UP); quad(green, [v3(a, 9.1), v3(b, 9.1), v3(b, 9.5), v3(a, 9.5)], o)
      const e = mix(a, [c[0], c[1]], 0.12), m = mix(mix(a, b, 0.5), [c[0], c[1]], 0.1); for (const q of D ? [e, m] : [e]) box(timber, [q[0], q[1], 7], [[1, 0, 0], [0, 1, 0], UP], [0.16, 0.16, 2.15]) })
    for (const [i, j, k] of triangulate(P)) timber.tri(v3(P[k], 9.1), v3(P[j], 9.1), v3(P[i], 9.1))
  }
  // the concourse round the bowl, and past first base
  for (let i = 0; i < 6; i++) quad(slab, [v3(RF[i], DECK), v3(RF[i + 1], DECK), v3(RB[i + 1], DECK), v3(RB[i], DECK)], UP)
  { const E: XY[] = [[27.5, -51.5], [32.5, -54.4], [45.5, -54.6], [58.4, -53], [57.6, -60.8], [49.9, -61.4], [49.8, -67.6], [28.6, -65]]
    prism(E, 0, DECK, slab, slab); if (D) railing(dark, [[49.8, -61.4], [57.6, -60.8], [58.4, -53]], () => DECK, 3, 1.8) }

  // ---- the brick buildings along the streets
  for (let i = 0; i < 8; i++) {
    const W = new Face(STREET[i], STREET[i + 1])
    if (i === 5) continue // the entrance block
    if (i === 6) { // the arcade east of the entrance
      const ops: Opening[] = [{ c: 1.75, w: 2.4, sill: st(1.9), spring: st(4.95), rise: 0.6 }]
      for (let k = 0; k < 9; k++) ops.push({ c: 5.5 + 4.05 * k, w: 3.1, sill: st(1.9), spring: st(4.95), rise: 0.65 })
      pierced(brick, brick, dark, W, 0, W.L, 0, COPE - 0.75, ops, D ? 1.1 : 0.7, n)
      if (D) for (const o of ops) { archivolt(band, W, o, n, 0.4, 0.03); W.flat(green, o.c - 0.75, o.c + 0.75, o.sill - 0.75, o.sill + 0.1, 0.05); W.slab(green, o.c - o.w / 2, o.c + o.w / 2, o.sill + 0.05, o.sill + 0.17, -0.2, 0.06) }
      for (let k = 0; k < 10; k++) W.slab(brick, k ? 3.05 + 4.05 * (k - 1) : 0, k ? 3.85 + 4.05 * (k - 1) : 0.45, 0, st(4.55), 0, D ? 0.22 : 0.2)
    } else if (i === 7) { // the east wall: a gate, a belt course and GREENSBORO
      pierced(brick, brick, dark, W, 0, W.L, 0, COPE - 0.75, [{ c: 3, w: 3.6, sill: 0, spring: COPE - 2.9, rise: 0.75 }], 1, n)
      if (D) { archivolt(band, W, { c: 3, w: 3.6, sill: 0, spring: COPE - 2.9, rise: 0.75 }, n, 0.4, 0.03); W.slab(band, 5.2, W.L, COPE - 3.15, COPE - 2.85, 0, 0.04) }
      const cap = 0.92, z = COPE - 2.15, f = { stem: 0.19, thin: 0.075, serif: 0.05, over: 0.07 }, d = 0.12, m = D ? 5 : 3
      // the G is the alphabet's C with a spur
      word(steel, 'C', f, 7.4, 8.15, z, cap, onWall(W), d, m); strokes(steel, [[[7.99, z + 0.02], [7.99, z + 0.4]]], { width: 0.16, depth: 0, flat: true, place: (u, v) => W.p(u, v, d) }); strokes(steel, [[[7.8, z + 0.4], [8.2, z + 0.4]]], { width: 0.055, depth: 0, flat: true, place: (u, v) => W.p(u, v, d) })
      word(steel, 'REENSBORO', f, 8.45, 16.6, z, cap, onWall(W), d, m, 0.32)
    } else W.flat(brick, 0, W.L, 0, COPE - 0.75)
    if (i === 4) for (const s of [16.2, 20.4, 24.6]) { // windows west of the entrance, under blind arches
      const o = { c: s, w: 2.6, sill: st(2.6), spring: st(4.6), rise: 0 }
      W.flat(glass, o.c - 1.15, o.c + 1.15, o.sill, o.spring, 0.05)
      if (D) { for (const k of [-0.4, 0.4]) W.flat(dark, o.c + k - 0.04, o.c + k + 0.04, o.sill, o.spring, 0.08); archivolt(band, W, { ...o, spring: st(5), rise: 0.85 }, n, 0.25, 0.04) }
    }
    if (D) W.flat(band, 0, W.L, COPE - 1.05, COPE - 0.75, 0.05)
    // the coping: pale brick, oversailing the wall
    W.flat(cream, 0, W.L, COPE - 0.75, COPE, 0.12); quad(cream, [W.p(0, COPE - 0.75), W.p(W.L, COPE - 0.75), W.p(W.L, COPE - 0.75, 0.12), W.p(0, COPE - 0.75, 0.12)], DOWN)
    quad(cream, [W.p(0, COPE, 0.12), W.p(W.L, COPE, 0.12), W.p(W.L, COPE, -0.35), W.p(0, COPE, -0.35)], UP); quad(cream, [W.p(0, COPE, -0.35), W.p(W.L, COPE, -0.35), W.p(W.L, COPE - 0.6, -0.35), W.p(0, COPE - 0.6, -0.35)], [-W.n[0], -W.n[1], 0])
  }
  { // the flat roofs behind the coping, and the walls to the concourse
    const ring: XY[] = [...STREET, ...INNER], z = COPE - 0.55
    for (const [i, j, k] of triangulate(ring)) quad(gravel, [v3(ring[i], z), v3(ring[j], z), v3(ring[k], z), v3(ring[k], z)], UP)
    for (let i = 0; i + 1 < INNER.length; i++) { const V = new Face(INNER[i], INNER[i + 1]); V.flat(brick, 0, V.L, DECK, z); if (D) for (let s = 2.5; s + 2 < V.L; s += 5) V.flat(dark, s, s + 2.4, DECK + 0.9, DECK + 2.6, 0.05) }
    for (const [a, b] of [[STREET[8], INNER[0]], [INNER[6], STREET[0]]] as [XY, XY][]) { const W = new Face(a, b); W.flat(brick, 0, W.L, 0, COPE - 0.75); W.slab(cream, 0, W.L, COPE - 0.75, COPE, -0.35, 0.12) }
    if (D) for (const [x, y] of [[-45, 21], [-46.5, -2], [-45.5, -26], [-46, -35], [-43.5, -45], [-39, -53.5], [-36, -57], [-33, -61.5], [-44.5, -57.5], [-41, -52.5], [-27.8, -58.5], [9.5, -72], [25.5, -75]] as XY[]) box(cream, [x, y, z + 0.6], [[1, 0, 0], [0, 1, 0], UP], [0.9, 0.7, 0.6])
    box(gravel, [-44.8, -67, z + 0.8], [[0.8, -0.6, 0], [0.6, 0.8, 0], UP], [2, 1.2, 0.8])
  }
  { // the curved canopy at the corner of Edgeworth Street
    const o: XY[] = [[-54, -66], [-52.3, -70.2], [-48.8, -73.9], [-44.6, -76]], a: XY[] = [[-51.8, -65.6], [-51.2, -68.4], [-47.5, -73], [-43.6, -74.8]], z = PAVE + 3.6
    for (let i = 0; i < 3; i++) { quad(green, [v3(a[i], z + 0.7), v3(a[i + 1], z + 0.7), v3(o[i + 1], z), v3(o[i], z)], UP); quad(green, [v3(a[i], z + 0.5), v3(a[i + 1], z + 0.5), v3(o[i + 1], z - 0.2), v3(o[i], z - 0.2)], DOWN); quad(green, [v3(o[i], z - 0.2), v3(o[i + 1], z - 0.2), v3(o[i + 1], z), v3(o[i], z)], [o[i][0] + 40, o[i][1] + 60, 0]) }
  }

  // ---- the entrance block and its arched gable
  {
    const W = new Face(STREET[5], STREET[6]), w = W.L, c = w / 2, dep = 8.2, PR = 0.12
    const curve = head({ c, w, sill: 0, spring: EAVE, rise: CROWN - EAVE }, D ? 16 : 10)
    const doors: Opening[] = [-6.25, 0, 6.25].map((k) => ({ c: c + k, w: 4.9, sill: PAVE - 0.3, spring: st(4.95), rise: 0.95 }))
    pierced(brick, brick, dark, W, 0, w, 0, COPE - 0.75, doors, 2.2, n + 1, PR)
    for (const o of doors) { // the steps up to the concourse
      const m = D ? 6 : 1; for (let k = 0; k < m; k++) { const z = PAVE + ((DECK - PAVE) * (k + 1)) / (m + 1), d = -0.3 - 1.8 * (k / m); W.flat(slab, o.c - 2.45, o.c + 2.45, PAVE - 0.3, z, d); quad(slab, [W.p(o.c - 2.45, z, d), W.p(o.c + 2.45, z, d), W.p(o.c + 2.45, z, -2.05), W.p(o.c - 2.45, z, -2.05)], UP) }
      if (D) archivolt(band, W, o, n + 1, 0.45, PR + 0.03)
    }
    for (const [q, k] of [[0, -1], [w, 1]]) quad(brick, [W.p(q, 0), W.p(q, 0, PR), W.p(q, EAVE, PR), W.p(q, EAVE)], [W.u[0] * k, W.u[1] * k, 0])
    if (D) for (const q of [-9.3, -3.15, 3.15, 9.3]) { const P = (z: number, d: number) => W.p(c + q, z, d), ax: [V3, V3, V3] = [[W.u[0], W.u[1], 0], W.n, UP]; box(dark, P(st(5), 0.45), ax, [0.05, 0.4, 0.05], true); box(dark, P(st(4.75), 0.8), ax, [0.24, 0.24, 0.12], true); box(lamp, P(st(4.6), 0.8), ax, [0.12, 0.12, 0.07], true) }
    W.slab(cream, 0, w, COPE - 0.75, COPE, 0, PR + 0.14)
    // the gable wall, with its two rows of openings and the arched one in the middle
    const cols: [number, number][] = [[2.1, 0.45], [3.85, 0.5], [6, 1.02], [8.1, 0.55]], rows: [number, number][] = [[COPE + 0.12, st(10.4)], [st(11.15), st(12.3)]]
    for (let i = 0; i + 1 < curve.length; i++) quad(brick, [W.p(curve[i][0], EAVE, PR), W.p(curve[i + 1][0], EAVE, PR), W.p(...curve[i + 1], PR), W.p(...curve[i], PR)], W.n)
    const upper = (z0: number, z1: number): Opening[] => [...cols.flatMap(([o, h]) => [-1, 1].map((k) => ({ c: c + k * o, w: h * 2, sill: z0, spring: z1, rise: 0 }))), { c, w: 2, sill: z0, spring: z1, rise: 0 }]
    const mid = st(10.8)
    if (D) { pierced(brick, brick, dark, W, 0, w, COPE, mid, upper(...rows[0]), 0.7, 1, PR); pierced(brick, brick, dark, W, 0, w, mid, EAVE, upper(rows[1][0], rows[1][1]), 0.7, 1, PR); for (const [z] of rows) for (const o of upper(z, z + 1)) W.slab(cream, o.c - o.w / 2 - 0.05, o.c + o.w / 2 + 0.05, z - 0.1, z, PR, PR + 0.08) }
    else { W.flat(brick, 0, w, COPE, EAVE, PR); for (const [z0, z1] of rows) for (const o of upper(z0, z1)) W.flat(dark, o.c - o.w / 2, o.c + o.w / 2, z0, z1, PR + 0.05) }
    { const A = head({ c, w: 2, sill: 0, spring: st(12.5), rise: 0.95 }, 8); for (let i = 0; i < 8; i++) quad(dark, [W.p(c, st(12.5), PR + 0.05), W.p(...A[i], PR + 0.05), W.p(...A[i + 1], PR + 0.05), W.p(...A[i + 1], PR + 0.05)], W.n)
      if (D) archivolt(band, W, { c, w: 2, sill: 0, spring: st(12.5), rise: 0.95 }, 8, 0.3, PR + 0.06) }
    // the barrel roof, its pale verge, the side walls and the back
    const C2 = curve.map(([s, z]): Pt => [s, z + 0.35])
    for (let i = 0; i + 1 < curve.length; i++) {
      const [a, b, e, f] = [curve[i], curve[i + 1], C2[i], C2[i + 1]], o: V3 = [W.u[0] * (a[0] + b[0] - w) * 0.05, W.u[1] * (a[0] + b[0] - w) * 0.05, 1]
      quad(green, [W.p(...e, 0.45), W.p(...f, 0.45), W.p(...f, -dep - 0.3), W.p(...e, -dep - 0.3)], o)
      quad(cream, [W.p(...a, 0.45), W.p(...b, 0.45), W.p(...f, 0.45), W.p(...e, 0.45)], W.n); quad(cream, [W.p(...a, 0.45), W.p(...b, 0.45), W.p(...b, PR), W.p(...a, PR)], DOWN)
      quad(cream, [W.p(a[0], COPE - 0.6, -dep), W.p(b[0], COPE - 0.6, -dep), W.p(...f, -dep), W.p(...e, -dep)], [-W.n[0], -W.n[1], 0])
    }
    const P = (s: number, d: number): XY => { const q = W.p(s, 0, d); return [q[0], q[1]] }
    for (const [V, near] of [[new Face(P(w, PR), P(w, -dep)), true], [new Face(P(0, -dep), P(0, PR)), false]] as [Face, boolean][]) {
      V.flat(brick, 0, V.L, COPE - 0.6, EAVE); V.slab(cream, 0, V.L, EAVE, EAVE + 0.36, -0.1, 0.12)
      for (const [a, b] of [[1.4, 2.2], [3.2, 5.2], [5.9, 6.8]]) for (const [z0, z1] of rows) V.flat(dark, near ? a : V.L - b, near ? b : V.L - a, z0, z1 - 0.1, 0.05)
    }
    // the gabled roof joining it to the suites, with its cream end walls
    const R0: V3 = [-3.3, -57.8, 15], R1: V3 = [...P(c, -dep), 16.3] as V3, w0: V3 = [-14.4, -64.7, 13.4], w1: V3 = [...P(0.4, -dep), 14.5] as V3, e0: V3 = [5, -67.5, 13.4], e1: V3 = [...P(w, -dep), 14.5] as V3
    quad(green, [R0, R1, w1, w0], UP); quad(green, [R0, R1, e1, e0], UP)
    const low = (q: V3, z: number): V3 => [q[0], q[1], z]
    quad(cream, [w0, w1, low(w1, COPE - 0.6), low(w0, COPE - 0.6)], [-1, -0.2, 0]); quad(cream, [e0, e1, low(e1, COPE - 0.6), low(e0, COPE - 0.6)], [1, 0, 0])
  }

  // ---- the suites: balcony, glass, raking soffit and the green roof
  for (let i = 0; i < 6; i++) {
    const j = i + 1, out: V3 = [RF[i][0] + RF[j][0] - RB[i][0] - RB[j][0], RF[i][1] + RF[j][1] - RB[i][1] - RB[j][1], 0], back: V3 = [-out[0], -out[1], 0]
    const strip = (p: Part, r0: number, z0: number, r1: number, z1: number, h: V3) => quad(p, [v3(at(i, r0), z0), v3(at(j, r0), z0), v3(at(j, r1), z1), v3(at(i, r1), z1)], h)
    const E0 = len(i), E1 = len(j), rear = (p: Part, off: number, z0: number, z1: number, h: V3) => quad(p, [v3(at(i, E0 - off), z0), v3(at(j, E1 - off), z0), v3(at(j, E1 - off), z1), v3(at(i, E0 - off), z1)], h)
    quad(green, [v3(RF[i], ROOF), v3(RF[j], ROOF), v3(RB[j], REAR), v3(RB[i], REAR)], UP)
    strip(green, 0, LIP, 0, ROOF, out); rear(green, 0, REAR - 0.35, REAR, back)
    strip(cream, 0, LIP, 3.5, 12.85, [out[0], out[1], -40]); strip(cream, 3.5, 12.85, 3.85, 12.72, DOWN)
    strip(glass, 3.85, 9, 3.85, 12.72, out)
    strip(cream, 1, 8.45, 1, 9, out); strip(slab, 1, 9, 3.85, 9, UP); strip(dark, 1.3, 7.5, 1.3, 8.45, out); strip(dark, 1, 8.45, 1.3, 8.45, DOWN)
    quad(dark, [v3(at(i, 1.3), 7.5), v3(at(j, 1.3), 7.5), v3(at(j, E1 - 0.7), 7.5), v3(at(i, E0 - 0.7), 7.5)], DOWN)
    rear(cream, 0.7, COPE - 0.6, REAR - 0.1, back); quad(cream, [v3(at(i, E0 - 0.7), REAR - 0.35), v3(at(j, E1 - 0.7), REAR - 0.35), v3(RB[j], REAR - 0.35), v3(RB[i], REAR - 0.35)], DOWN)
    const a = at(i, 1.05), b = at(j, 1.05), W = new Face(at(j, 3.85), at(i, 3.85)), L = W.L
    if (D) {
      railing(dark, [a, b], () => 9, 1.6, 1.15); { const m = mix(a, b, 0.5), u: V3 = [(b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]), 0]; box(dark, [m[0], m[1], 9.5], [u, [-u[1], u[0], 0], UP], [Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 0.04, 0.05]) }
      const k = Math.round(L / 1.9); for (let q = 0; q <= k; q++) W.flat(cream, Math.max(0, (L * q) / k - 0.07), Math.min(L, (L * q) / k + 0.07), 9, 12.72, 0.05)
      W.flat(cream, 0, L, 11.55, 11.7, 0.06)
    } else { strip(dark, 1.05, 9, 1.05, 9.7, out); strip(dark, 1.05, 9, 1.05, 9.7, back); const k = Math.max(1, Math.round(L / 6)); for (let q = 0; q < k; q++) W.flat(cream, (L * (q + 0.5)) / k - 0.2, (L * (q + 0.5)) / k + 0.2, 9, 12.72, 0.05) }
    // columns from the concourse, brick to shoulder height
    const m = Math.max(1, Math.round(L / (D ? 7 : 14)))
    for (let q = 0; q < m; q++) for (const r of D ? [4.6, 10.5] : [4.6]) { const p = mix(at(i, r), at(j, r), (q + 0.5) / m), ax: [V3, V3, V3] = [[1, 0, 0], [0, 1, 0], UP]; box(brick, [p[0], p[1], DECK + 0.9], ax, [0.5, 0.5, 0.9]); box(cream, [p[0], p[1], 7.15], ax, [0.32, 0.32, 0.45]) }
  }
  for (const i of [0, 6]) { // the closed ends
    const j = i ? 5 : 1, h: V3 = [(RF[i][0] - RF[j][0]), (RF[i][1] - RF[j][1]), 0], e = len(i)
    const P: V3[] = [v3(at(i, 3.85), 9), v3(at(i, e - 0.7), 9), v3(at(i, e - 0.7), roofZ(i, e - 0.7)), v3(at(i, 3.85), roofZ(i, 3.85))]
    quad(cream, P, h); quad(cream, [v3(RF[i], LIP), v3(at(i, 3.85), 12.72), v3(at(i, 3.85), roofZ(i, 3.85)), v3(RF[i], ROOF)], h)
    quad(dark, [v3(at(i, 1.3), 7.5), v3(at(i, e - 0.7), 7.5), v3(at(i, e - 0.7), 9), v3(at(i, 1.3), 9)], h)
    quad(green, [v3(RF[i], ROOF - 0.25), v3(RB[i], REAR - 0.35), v3(RB[i], REAR), v3(RF[i], ROOF)], h)
  }
  // the three barrel roofs running into it, over the stairs
  for (const [a, b, r, z] of [[[-41.7, 6.6], [-26.5, 6.6], 3.3, 14.9], [[24.4, -73], [25.6, -57.4], 3.3, 14.8], [[-40, -42.3], [-34.2, -39.6], 1.6, 14.6]] as [XY, XY, number, number][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], s: XY = [-u[1], u[0]], m = D ? 10 : 6, sp = z - r * 0.8
    const P = (t: number, q: number, f = 1): V3 => { const k = Math.PI * q; return [a[0] + u[0] * t + s[0] * r * f * Math.cos(k), a[1] + u[1] * t + s[1] * r * f * Math.cos(k), sp + r * 0.8 * f * Math.sin(k)] }
    for (let i = 0; i < m; i++) {
      const [A, B] = [P(0, i / m), P(0, (i + 1) / m)], [E, F] = [P(L, i / m, 0.35), P(L, (i + 1) / m, 0.35)], lift = z - 0.4 - sp - r * 0.28
      const k = Math.PI * (i + 0.5) / m; quad(green, [A, B, [F[0], F[1], F[2] + lift], [E[0], E[1], E[2] + lift]], [s[0] * Math.cos(k), s[1] * Math.cos(k), Math.sin(k) + 0.05])
      quad(cream, [A, B, [B[0], B[1], sp], [A[0], A[1], sp]], [-u[0], -u[1], 0])
    }
    for (const f of [1, -1]) { const p: XY = [a[0] + s[0] * r * f, a[1] + s[1] * r * f], q: XY = [p[0] + u[0] * 8.5, p[1] + u[1] * 8.5]; quad(cream, [v3(p, COPE - 0.6), v3(q, COPE - 0.6), v3(q, sp), v3(p, sp)], [s[0] * f, s[1] * f, 0]) }
    quad(cream, [v3([a[0] + s[0] * r, a[1] + s[1] * r], COPE - 0.6), v3([a[0] - s[0] * r, a[1] - s[1] * r], COPE - 0.6), v3([a[0] - s[0] * r, a[1] - s[1] * r], sp), v3([a[0] + s[0] * r, a[1] + s[1] * r], sp)], [-u[0], -u[1], 0])
  }
  // ---- the two light frames standing through the roof
  for (const [a, b, h] of [[[-25.4, -2.2], [-23.1, 6.2], [1, -0.27, 0]], [[27, -54.7], [18.3, -55.4], [-0.08, 1, 0]]] as [XY, XY, V3][]) {
    const F = new Face(a, b), ax: [V3, V3, V3] = [[F.u[0], F.u[1], 0], F.n, UP], z0 = 14.6, face = F.n[0] * h[0] + F.n[1] * h[1] > 0 ? 1 : -1, t = D ? 0.22 : 0.32
    const bar = (s0: number, s1: number, z: number, w = t) => box(dark, F.p((s0 + s1) / 2, z), ax, [(s1 - s0) / 2, w, w], true)
    for (const s of [0, F.L]) box(dark, F.p(s, (z0 + 27.8) / 2), ax, [t, t, (27.8 - z0) / 2])
    bar(0, F.L, 27.7); bar(0, F.L, 20.6)
    if (D) { bar(0, F.L, 26.9, 0.12); box(dark, F.p(F.L / 2, 23.8), ax, [0.09, 0.09, 3.2]) }
    box(dark, F.p(F.L / 2, 28.6, 0), ax, [F.L / 2 + 0.3, 0.3, 0.95], true)
    if (D) for (const z of [28.15, 29.05]) for (let k = 0; k < 9; k++) box(lamp, F.p((F.L * (k + 0.5)) / 9, z, face * 0.36), ax, [0.36, 0.08, 0.34])
    else box(lamp, F.p(F.L / 2, 28.6, face * 0.36), ax, [F.L / 2 + 0.1, 0.08, 0.75])
  }
  // ---- the floodlight masts, two behind the stands and three beyond the outfield
  for (const [x, y, z0, z1] of [[-11.5, 61, DECK, 34], [82, -45, 0, 35], [66.5, 76, 0, 25], [105.6, 17.5, 0, 25], [105.6, -18.5, 0, 25]]) {
    const A = Math.atan2(5 - y, 35 - x), f: V3 = [Math.cos(A), Math.sin(A), 0], s: V3 = [-f[1], f[0], 0], ax: [V3, V3, V3] = [s, f, UP], m = D ? 8 : 4
    const ring = (r: number, z: number): V3[] => Array.from({ length: m }, (_, i) => { const a = (i / m) * 2 * Math.PI; return [x + r * Math.cos(a), y + r * Math.sin(a), z] })
    pole.loft([ring(D ? 0.42 : 0.5, z0), ring(0.24, z1 - 0.3)])
    const k = z1 > 30 ? 4 : 2, H = 1.05 * k
    if (!D) { box(dark, [x + f[0] * 0.35, y + f[1] * 0.35, z1 - H / 2], ax, [2.1, 0.22, H / 2], true); box(lamp, [x + f[0] * 0.62, y + f[1] * 0.62, z1 - H / 2], ax, [1.9, 0.06, H / 2 - 0.15]); continue }
    for (let r = 0; r < k; r++) { const z = z1 - 0.5 - 1.05 * r; box(pole, [x + f[0] * 0.35, y + f[1] * 0.35, z - 0.35], ax, [2.1, 0.1, 0.07], true)
      for (let q = 0; q < 6; q++) { const o = -1.75 + 0.7 * q, P = (d: number): V3 => [x + s[0] * o + f[0] * d, y + s[1] * o + f[1] * d, z]; box(dark, P(0.5), ax, [0.26, 0.16, 0.28], true); box(lamp, P(0.7), ax, [0.24, 0.05, 0.26]) } }
  }
  { // ---- the scoreboard beyond right field
    const W = new Face([105, 15], [105, -0.2]), w = W.L, B = -1.2, sd = (s: number, z0: number, z1: number, hs: number, hd: number) => box(dark, W.p(s, (z0 + z1) / 2, B / 2 + 0), [[W.u[0], W.u[1], 0], W.n, UP], [hs, hd, (z1 - z0) / 2], true)
    for (const s of [0.9, w - 0.9]) { sd(s, 0, 14.3, 0.5, 0.8); sd(s, 14.3, 14.7, 0.95, 1.1) }
    const G = new Face([104.6, 15], [104.6, -0.2]) // seen from the field, to the west
    box(dark, [105.2, 7.4, 7.9], [[0, 1, 0], [1, 0, 0], UP], [5.6, 0.5, 6.1], true)
    G.flat(gravel, w / 2 - 5, w / 2 + 5, 1.9, 3.6, 0.15)
    if (D) { G.flat(cream, w / 2 - 5, w / 2 + 5, 12.2, 13.5, 0.15); G.slab(dark, w / 2 - 5.05, w / 2 + 5.05, 4.4, 4.6, 0.1, 0.2) }
    const A = head({ c: w / 2, w: 9.4, sill: 0, spring: 14, rise: 2.9 }, D ? 12 : 8), O = head({ c: w / 2, w: 9.4, sill: 0, spring: 14, rise: 2.9 }, D ? 12 : 8, 1)
    for (let i = 0; i + 1 < A.length; i++) for (const d of [0.1, -0.7]) quad(dark, [G.p(...A[i], d), G.p(...A[i + 1], d), G.p(...O[i + 1], d), G.p(...O[i], d)], d > 0 ? G.n : [-G.n[0], 0, 0])
    for (const [Q, k] of [[A, -1], [O, 1]] as [Pt[], number][]) for (let i = 0; i + 1 < Q.length; i++) quad(dark, [G.p(...Q[i], 0.1), G.p(...Q[i + 1], 0.1), G.p(...Q[i + 1], -0.7), G.p(...Q[i], -0.7)], [0, ((Q[i][0] + Q[i + 1][0]) / 2 - w / 2) * k * G.u[1], (Q[i][1] - 12) * k])
    if (D) for (let i = 0; i < 12; i++) { const p = (q: number): V3 => G.p(w / 2 + Math.cos((q / 12) * 2 * Math.PI) * 0.95, 15.1 + Math.sin((q / 12) * 2 * Math.PI) * 0.95, 0), c = G.p(w / 2, 15.1, 0); quad(cream, [c, p(i), p(i + 1), p(i + 1)], G.n); quad(cream, [c, p(i), p(i + 1), p(i + 1)], [-G.n[0], 0, 0]) }
  }

  const M = (part: Part, material: { name: string; color: number; roughness?: number; metal?: number }) => ({ part, material })
  const mats = [
    M(brick, finish('gso-brick', 0xa65d4f)), M(cream, finish('pale-brick', 0xe6decb)), M(green, finish('green-roof', 0x628373)), M(dark, finish('green-black-steel', 0x4a5554)),
    M(glass, { ...PALETTE.window, color: 0x71889a }), M(gravel, finish('gravel-roof', 0xb3a99b)), M(lamp, FLOODLIGHT),
    ...(D ? [M(seat, finish('green-seats', 0x4c5f5a)), M(slab, finish('concrete', 0xd2ccbe)), M(band, finish('tan-brick', 0xc08a72)), M(steel, finish('bright-metal', 0xdfe3e6, 0.3, 1)), M(pole, finish('galvanised', 0xb4bbbd))] : []),
  ]
  await writeLod('gso-ballpark', 'First National Bank Field', mats, {}, D, LIFT)
  console.log(mats.map((m) => `${m.material.name} ${m.part.triangles}`).join(', '))
}
if (import.meta.main) { await build(false); await build(true) }
