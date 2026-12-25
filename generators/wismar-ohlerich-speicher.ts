/**
 * Ohlerich-Speicher, Stockholmer Straße 20, Alter Hafen, Wismar: the 34 m
 * brick grain silo of 1938, turned into holiday flats by 2019 (architects
 * Angelis & Partner) with balconies, stepped glass penthouses and a glazed
 * restaurant: original procedural geometry, CC0-1.0.
 * bun generators/wismar-ohlerich-speicher.ts
 * Writes models/wismar-ohlerich-speicher.glb (Low) and .detail.glb (High).
 *
 * Model frame: y along the long side to the north-east, x to the south-east
 * (the restaurant), z up, metres; bearing 48.4 (OSM outline and cadastre
 * agree). Origin = the centroid of the OSM outline, 11.4586125 E, 53.8990026 N.
 * z = 0 is 2.1 m a.s.l., the ground at the north-west side, the lowest under
 * the house; the raised terrace at the south-west doors lies 1.05 m above it.
 * The map's coarser terrain shows only about half of that, so doors, shop
 * glass and dock doors run on down to z = 0 and meet the ground at any height.
 *
 * What makes it the Ohlerich-Speicher, and how each is drawn
 * 1. The plain brick block with the elevator tower standing half a metre
 *    proud of its harbour end, a stage set back on top, broad zinc cornices.
 * 2. The tower front: seven rows of three small windows, the round-headed
 *    group, a pair, then three arched doorways on a pale string course.
 * 3. The conversion: stepped olive and glass penthouses on the roof.
 * 4. Stacks of steel balconies and tall windows on both long sides.
 * 5. The glazed restaurant along the south-east side, its roof a terrace.
 * Detail model only: railings with their bars, window frames, penthouse
 * mullions, downpipes, arch bricks, the steel stair, the basement arches.
 * Left out: restaurant awnings and parasols (movable), the steps and walls of
 * the square (ground), the faded "VEB Kombinat Getreidewirtschaft" sign on the
 * north-west wall (worn paint cut through by the new windows; no material
 * left for it), roof plant.
 *
 * Night: no night photo found; flats, penthouses and restaurant glow as
 * windows, nothing is floodlit.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/89530288.
 * - (c) GeoBasis-DE/M-V: ALKIS cadastral map,
 *   https://www.geodaten-mv.de/dienste/alkis_wms; DOM1 surface model,
 *   https://www.geodaten-mv.de/dienste/dom_wcs; DGM bare earth,
 *   https://www.geodaten-mv.de/dienste/dgm_wcs; digital orthophoto 20 cm,
 *   https://www.geodaten-mv.de/dienste/adv_dop (all three after the conversion).
 * - History, height 34 m, conversion 2019:
 *   https://de.wikipedia.org/wiki/Ohlerich-Speicher_(Wismar)
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Wismar Alter Hafen Ohlerich Speicher 05" (2019, from the south; tower, balconies, penthouses), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Alter_Hafen_Ohlerich_Speicher_05.jpg
 *   "Wismar Alter Hafen Ohlerich Speicher 06" (2019, square on to the harbour end), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Alter_Hafen_Ohlerich_Speicher_06.jpg
 *   "Wismar Alter Hafen Baumhaus Ohlerich Speicher 09" (2019, the south-east side whole), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Alter_Hafen_Baumhaus_Ohlerich_Speicher_09.jpg
 *   "Wismar-2026-09-msu-1-9044" (2026, the north-west side), Matthias Süßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar-2026-09-msu-1-9044.jpg
 *   "Wismar Kutterpuller 2023-06 a" (2023, sunlit, from the west; colours), Mussklprozz, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Kutterpuller_2023-06_a.jpg
 *   "Wismar Ostsee (49837514307)" (2020, aerial from the north-west; roofs), Federal Waterways Engineering and Research Institute, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Ostsee_(49837514307).jpg
 *   "Wismar Ostsee (49837214706)" (2019, aerial from the north-east; that side whole), Federal Waterways Engineering and Research Institute, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Ostsee_(49837214706).jpg
 *   "Wismar Ostsee (49837518162)" (2019, aerial from the north), Federal Waterways Engineering and Research Institute, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Ostsee_(49837518162).jpg
 *   "Wismar Ostsee (49836673948)" (2020, aerial from the north), Federal Waterways Engineering and Research Institute, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Ostsee_(49836673948).jpg
 *   "Wismar AmAltenHafen Ohlerich" (2012, before the conversion; the basement arches), Autobahnmeister, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_AmAltenHafen_Ohlerich.JPG
 *
 * Measured / estimated
 * - Plan: ALKIS: block 18.4 x 28.0 m, tower 8.2 m wide and 0.53 m proud,
 *   restaurant 3.3 m deep, loading dock 9.2 x 1.5 m. OSM's one outline covers
 *   block and restaurant but not the dock.
 * - Heights: DOM1: cornice 25.75, penthouse roofs 28.7 and 34.5, lift room
 *   36.2, tower 37.0, restaurant roof 7.35 m a.s.l.
 * - Penthouse plan: orthophoto and the 2019-2026 photos.
 * - Windows and balconies: scaled from the photos of the south-west and
 *   south-east sides (2019) and the north-west side (2023, 2026).
 * - North-east side: aerials of 2019 only, so its window columns are right and
 *   their exact sizes estimated; the dock under its canopy is estimated too.
 */
import { type MaterialSpec, Part, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { type Face, face, type Op, poly, prism, rect, save, type XY } from './wismar-alter-schwede'

const X0 = -10.13, X1 = 8.27, Y0 = -14.89, Y1 = 13.15 // the brick block
const T0 = -4.98, T1 = 3.24, TY = -15.42, TB = -6.6 // the tower
const A0 = -5.2, A1 = 3.4 // the attic over the middle of the north-east side
const XR = 11.55, DECK = 5.25 // the restaurant
const EAVE = 22.9, ROOF = 23.65
/** The heads of the openings on the five regular floors. */
const F = [20.3, 17.18, 14.05, 10.88, 7.7]
/** The six window columns of both long sides. */
const COL = [-10.85, -6.48, -2.24, 2.04, 6.33, 10.6]

/** A moulding along an open or closed path (outward on its left), mitred at the corners. */
function mould(part: Part, path: XY[], prof: XY[], closed = false) {
  const n = path.length, dir = (i: number): XY => { const a = path[(i + n) % n], b = path[(i + 1 + n) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  const off = (i: number, o: number): XY => {
    const first = !closed && i === 0, last = !closed && i === n - 1
    const p = first ? dir(0) : dir(i - 1), q = last ? p : dir(i), N: XY = [-p[1], p[0]], M: XY = [-q[1], q[0]], k = 1 + N[0] * M[0] + N[1] * M[1]
    return [path[i][0] + ((N[0] + M[0]) * o) / k, path[i][1] + ((N[1] + M[1]) * o) / k]
  }
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n, t = dir(i), N: XY = [-t[1], t[0]]
    for (let k = 0; k < prof.length - 1; k++) {
      const [o0, z0] = prof[k], [o1, z1] = prof[k + 1], a = off(i, o0), b = off(j, o0), c = off(j, o1), d = off(i, o1)
      poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [c[0], c[1], z1], [d[0], d[1], z1]], [N[0] * (z1 - z0), N[1] * (z1 - z0), o0 - o1])
    }
  }
  if (!closed) for (const i of [0, n - 1]) {
    const t = dir(i ? n - 2 : 0), s = i ? 1 : -1, z = prof[prof.length - 1][1]
    poly(part, [[path[i][0], path[i][1], z], ...prof.map(([o, h]: XY): V3 => { const p = off(i, o); return [p[0], p[1], h] })], [t[0] * s, t[1] * s, 0])
  }
}

function build(detail: boolean): Array<{ part: Part; material: MaterialSpec }> {
  const brick = new Part(), olive = new Part(), zinc = new Part(), pale = new Part(), win = new Part(), glass = new Part()
  const hi = <X>(a: X, b: X): X => (detail ? a : b)
  const SE = face([X1, Y0], [X1, Y1]), NE = face([X1, Y1], [X0, Y1]), NW = face([X0, Y1], [X0, Y0]), SW = face([X0, Y0], [X1, Y0])
  const TS = face([T0, TY], [T1, TY]), TE = face([T1, TY], [T1, TB]), TW = face([T0, TB], [T0, TY])

  // ----- brick: block, attic, tower -------------------------------------------------
  for (const f of [SE, NE, NW]) f.quad(brick, 0, f.L, 0, EAVE, 0)
  SW.quad(brick, 0, T0 - X0, 0, EAVE, 0); SW.quad(brick, T1 - X0, SW.L, 0, EAVE, 0)
  poly(brick, rect(X0, X1, Y0, Y1).map((p: XY): V3 => [p[0], p[1], 0]), [0, 0, -1])
  poly(brick, rect(T0, T1, TY, Y0).map((p: XY): V3 => [p[0], p[1], 0]), [0, 0, -1])
  prism(brick, rect(A0, A1, 8, Y1), EAVE, 26.3, '')
  for (const f of [TS, TE, TW]) f.quad(brick, 0, f.L, 0, 32.1, 0)
  const S = 0.45 // the top stage's setback
  prism(brick, rect(T0 + S, T1 - S, TY + S, TB - 0.65), 32.9, 34.4, '')

  // ----- cornices and flat roofs ------------------------------------------------------
  const ring: XY[] = [[A1, Y1], [X1, Y1], [X1, Y0], [X0, Y0], [X0, Y1], [A0, Y1]]
  mould(pale, ring, [[0, EAVE], [0.1, EAVE], [0.1, 23.02], [0.34, 23.26]])
  mould(zinc, ring, [[0.34, 23.26], [0.44, 23.3], [0.44, ROOF], [0, ROOF]])
  poly(zinc, rect(X0, X1, Y0, Y1).map((p: XY): V3 => [p[0], p[1], ROOF]), [0, 0, 1])
  const tw: XY[] = [[T1, TB], [T1, TY], [T0, TY], [T0, TB]]
  mould(zinc, tw, [[0, 32.05], [0.14, 32.05], [0.16, 32.3], [0.46, 32.62], [0.5, 32.62], [0.5, 32.92], [-S - 0.05, 33.0]])
  prism(zinc, rect(T0 + 0.1, T1 - 0.1, TB - 1.2, TB), 32.2, 32.9, 't') // the strip behind the top stage
  {
    const t: XY[] = rect(T0 + S, T1 - S, TY + S, TB - 0.65).reverse()
    mould(zinc, t, [[0, 34.3], [0.1, 34.3], [0.12, 34.45], [0.34, 34.62], [0.4, 34.62], [0.4, 34.86]], true)
    const e = rect(T0 + S - 0.4, T1 - S + 0.4, TY + S - 0.4, TB - 0.25), c: V3 = [(T0 + T1) / 2, (TY + TB - 0.2) / 2, 35.15]
    e.forEach((p: XY, i: number) => { const q = e[(i + 1) % 4]; poly(zinc, [[p[0], p[1], 34.86], [q[0], q[1], 34.86], c], [0, 0, 1]) })
  }

  // ----- the penthouses: olive boxes, glass strips, thin roofs --------------------------------
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, o: number, th = 0.3) => {
    prism(olive, rect(x0, x1, y0, y1), z0, z1 - th, '')
    prism(zinc, rect(x0 - o, x1 + o, y0 - o, y1 + o), z1 - th, z1)
  }
  box(-9.9, 8.04, -11.05, 8.95, ROOF, 26.6, 0.3)
  prism(zinc, rect(A0 - 0.1, A1 + 0.1, 9.25, Y1 + 0.3), 26.3, 26.6)
  box(-5.5, 3.5, TB, 3.15, 26.6, 32.4, 0.3)
  prism(olive, rect(-4.7, -0.7, TB - 0.65, -1.65), 32.4, 34.05, ''); prism(zinc, rect(-4.85, -0.55, TB - 0.65, -1.5), 34.05, 34.2)
  /** A glass strip with its mullions. */
  const strip = (f: Face, s0: number, s1: number, z0: number, z1: number, n: number, part = glass, d = 0) => {
    f.quad(part, s0, s1, z0, z1, d + 0.06)
    const k = hi(n, Math.max(1, Math.round(n / 3))), w = hi(0.045, 0.07)
    for (let i = 1; i < k; i++) { const s = s0 + ((s1 - s0) * i) / k; f.block(olive, s - w, s + w, z0, z1, d + 0.13, hi('kb', 'ktb'), d + 0.06) }
  }
  {
    const E = face([8.04, 0], [8.04, 10]), Wf = face([-9.9, 0], [-9.9, -10]) // s = y and -y
    for (const [a, b, n] of [[-8.75, -0.45, 9], [0.1, 6.15, 6]]) { strip(E, a, b, 23.85, 26.1, n); strip(Wf, -b, -a, 23.85, 26.1, n) }
    const N = face([0, 8.95], [-10, 8.95]), So = face([0, -11.05], [10, -11.05]) // s = -x and x
    strip(N, -7.7, -3.7, 23.85, 26.1, 4); strip(N, 5.5, 9.5, 23.85, 26.1, 4)
    strip(So, -9.5, -5.4, 23.85, 26.1, 4); strip(So, 3.7, 7.7, 23.85, 26.1, 4)
    const E2 = face([3.5, 0], [3.5, 10]), W2 = face([-5.5, 0], [-5.5, -10]), N2 = face([0, 3.15], [-10, 3.15])
    for (const [z0, z1] of [[26.75, 29.1], [29.6, 31.95]]) { strip(E2, -5.9, 2.65, z0, z1, 8); strip(W2, -2.65, 3.75, z0, z1, 6); strip(N2, -3.05, 5.05, z0, z1, 6) }
  }

  // ----- the restaurant ----------------------------------------------------------------------------
  {
    const f = face([XR, Y0], [XR, Y1]), g = face([X1, Y0], [XR, Y0]), h = face([XR, Y1], [X1, Y1])
    for (const q of [f, g, h]) { q.quad(olive, 0, q.L, 0, DECK, 0); q.block(olive, 0, q.L, 4.55, DECK, 0.1, 'klrb') }
    mould(olive, [[X1, Y1], [XR, Y1], [XR, Y0], [X1, Y0]], [[0, 4.55], [0.1, 4.55], [0.1, DECK], [0, DECK]])
    poly(zinc, rect(X1, XR, Y0, Y1).map((p: XY): V3 => [p[0], p[1], DECK]), [0, 0, 1])
    poly(olive, rect(X1, XR, Y0, Y1).map((p: XY): V3 => [p[0], p[1], 0]), [0, 0, -1])
    const n = hi(14, 7), w = f.L / n, b = hi(0.11, 0.16)
    for (let i = 0; i < n; i++) f.quad(win, i * w + b, (i + 1) * w - b, 0, 4.4, 0.06)
    for (const q of [g, h]) for (const i of [0, 1]) q.quad(win, 0.2 + i * 1.5, 1.55 + i * 1.5, 0, 4.4, 0.06)
    if (detail) { f.block(olive, 0.1, f.L - 0.1, 3.72, 3.8, 0.13, 'klr', 0.06); for (const q of [g, h]) q.block(olive, 0.15, 3.1, 3.72, 3.8, 0.13, 'klr', 0.06) }
  }

  // ----- openings in the brick ----------------------------------------------------------------------
  /** A window: the pane, and in the detail model its olive steel frame, `n` lights wide. */
  const pane = (f: Face, c: number, w: number, z1: number, h: number, n = 2) => {
    const z0 = z1 - h
    f.quad(win, c - w, c + w, z0, z1, 0.06)
    if (!detail) { // a bold middle bar, and a transom in the tall ones
      if (w > 0.45) f.block(olive, c - 0.06, c + 0.06, z0, z1, 0.13, 'ktb', 0.06)
      f.block(olive, c - w - 0.06, c + w + 0.06, z0 - 0.14, z0, 0.14, 'k')
      return
    }
    const b = 0.07, e = 0.13
    for (const [p, q, r, s] of [[c - w, c - w + b, z0, z1], [c + w - b, c + w, z0, z1], [c - w + b, c + w - b, z0, z0 + b], [c - w + b, c + w - b, z1 - b, z1]]) f.block(olive, p, q, r, s, e)
    for (let i = 1; i < n; i++) { const s = c - w + (2 * w * i) / n; f.block(olive, s - 0.03, s + 0.03, z0 + b, z1 - b, e, 'ktb', 0.06) }
    if (h < 1.5) f.block(olive, c - w + b, c + w - b, z0 + h * 0.5 - 0.025, z0 + h * 0.5 + 0.025, e - 0.02, 'klr', 0.06)
    else f.block(olive, c - w + b, c + w - b, z0 + 0.98, z0 + 1.04, e - 0.02, 'klr', 0.06)
  }
  /** A railing on a run of points: rails, posts and bars. */
  const railing = (pts: XY[], z: number, step = 0.4, bar = 0.018) => {
    if (!detail) return
    for (let i = 0; i < pts.length - 1; i++) {
      const f = face(pts[i], pts[i + 1]), n = Math.max(2, Math.round(f.L / step))
      f.block(olive, -0.03, f.L + 0.03, z + 0.98, z + 1.04, 0.03, '', -0.03); f.block(olive, 0, f.L, z + 0.12, z + 0.17, 0.02, 'lr', -0.02)
      for (let k = i ? 1 : 0; k <= n; k++) { const s = (f.L * k) / n, w = k % 3 ? bar : Math.max(bar, 0.03); f.block(olive, s - w, s + w, k % 3 ? z + 0.17 : z, z + 0.98, w, 'tb', -w) }
    }
  }
  const balcony = (f: Face, c: number, z: number) => {
    const s0 = c - 1.1, s1 = c + 1.15, D = 1.3
    if (!detail) { f.block(olive, s0, s1, z - 0.2, z + 0.95, D); return }
    f.block(olive, s0, s1, z - 0.2, z, D)
    const p = (s: number, d: number): XY => { const q = f.P(s, 0, d); return [q[0], q[1]] }
    railing([p(s0 + 0.04, 0.03), p(s0 + 0.04, D - 0.04), p(s1 - 0.04, D - 0.04), p(s1 - 0.04, 0.03)], z, 0.24, 0.04)
  }
  const TALL = 2.5, SMALL = 0.95
  /** A column on a long side: `top` the attic row, then the five floors: t tall, s small, b balcony door. */
  const column = (f: Face, s: number, top: 's' | 'm', floors: string) => {
    if (top === 's') pane(f, s, 0.66, 22.5, 0.9); else pane(f, s, 0.64, 22.5, 1.58)
    ;[...floors].forEach((k: string, i: number) => {
      if (k === 's') pane(f, s, 0.66, F[i], SMALL); else pane(f, s, 0.64, F[i], i === 4 && f === SE ? F[4] - DECK - 0.1 : TALL)
      if (k === 'b') balcony(f, s, F[i] - TALL)
    })
  }
  const east: ['s' | 'm', string][] = [['m', 'ttsss'], ['s', 'bbbbt'], ['m', 'ttttt'], ['s', 'bbbbt'], ['m', 'bbbbt'], ['s', 'ssstt']]
  const west: ['s' | 'm', string][] = [['s', 'ttttt'], ['m', 'bbbbb'], ['s', 'ttttt'], ['m', 'bbbbb'], ['s', 'ttttt'], ['m', 'bbbbb']]
  COL.forEach((y: number, i: number) => { column(SE, y - Y0, ...east[i]); column(NW, Y1 - y, ...west[i]) })

  // the north-east side (s from the east corner)
  const ne = (x: number) => X1 - x
  for (const x of [6.43, 4.63]) { pane(NE, ne(x), 0.5, 22.4, SMALL); for (const z of [...F, 4.55]) pane(NE, ne(x), 0.5, z, SMALL) }
  pane(NE, ne(-2.33), 0.98, 22.4, SMALL, 3); for (const z of F) pane(NE, ne(-2.33), 0.98, z, 2.0, 3); pane(NE, ne(-2.33), 0.98, 4.55, SMALL, 3)
  for (const x of [-6.27, -7.75]) pane(NE, ne(x), 0.5, 22.4, SMALL)
  F.forEach((z: number) => pane(NE, ne(-6.27), 0.5, z, 2.3)); pane(NE, ne(-6.27), 0.5, 4.55, SMALL)
  for (const x of [1.7, 0.1, -1.6, -3.3]) pane(NE, ne(x), 0.5, 25.6, SMALL)
  NE.block(brick, ne(-0.93), NE.L, 0, 1.45, 1.5); NE.block(pale, ne(-0.93), NE.L, 2.95, 3.22, 1.5)
  for (const x of [-2.4, -5.4, -8.4]) NE.quad(olive, ne(x) - 0.8, ne(x) + 0.8, 0, 2.95, 0.06)

  // the harbour end: wings
  for (const c of [X0 + 1.95, X0 + 3.75, X1 - 1.95, X1 - 3.75]) for (const z of [22.3, 20.1, 17.0, 13.9, 10.8, 7.6]) pane(SW, c - X0, 0.55, z, z === 10.8 ? 1.05 : 1.0)
  // the tower front
  const m = TS.L / 2
  for (const [z, h] of [[31.5, 1.25], [29.0, 1.4], [25.9, 1.35], [23.35, 1.4], [20.1, 1.35], [16.9, 1.35], [13.7, 1.35]]) for (const s of [-1.38, 0, 1.38]) pane(TS, m + s, 0.4, z, h, 1)
  for (const s of [-1.38, 1.38]) pane(TS, m + s, 0.4, 10.3, 1.3, 1)
  for (const s of [-1.13, 1.13]) pane(TS, m + s, 0.62, 7.2, 1.0)
  for (const s of [-2.8, 2.65]) pane(TS, m + s, 0.33, 2.95, 0.65, 1)
  {
    const o: Op = { c: m, w: 0.4, z0: 9.0, zs: 10.75, za: 11.15, n: hi(5, 3), round: true }
    TS.fill(win, o, 0.06); TS.hood(brick, o, 0.42, 0.1, { inner: false })
    TS.block(brick, m - 1.95, m + 1.95, 8.74, 8.94, 0.21)
    if (detail) TS.block(olive, m - 0.4, m + 0.4, 9.65, 9.7, 0.11, 'klr', 0.06)
  }
  // oculi, stair windows, the top stage's windows
  for (const [f, at] of [[TE, (y: number) => y - TY], [TW, (y: number) => TB - y]] as [Face, (y: number) => number][]) {
    const n = hi(16, 12), disc = (r: number): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => [at(-13.75) + r * Math.cos((2 * Math.PI * i) / n), 30.95 + r * Math.sin((2 * Math.PI * i) / n)])
    f.plate(brick, disc(0.66), 0.06); f.flat(win, disc(0.44), 0.12)
    if (detail) { f.block(olive, at(-13.75) - 0.03, at(-13.75) + 0.03, 30.55, 31.35, 0.18, 'k', 0.12); f.block(olive, at(-13.75) - 0.4, at(-13.75) + 0.4, 30.92, 30.98, 0.18, 'k', 0.12) }
    pane(f, at(-7.95), 0.4, 31.55, 1.2, 1); pane(f, at(-7.95), 0.4, 27.95, 1.2, 1)
  }
  for (const s of [-1.95, -0.65, 0.65, 1.95]) pane(face([T0, TY + S], [T1, TY + S]), m + s, 0.43, 34.05, 0.82)
  for (const y of [-13.05, -11.65, -10.25, -8.85]) { pane(face([T1 - S, TY], [T1 - S, TB]), y - TY, 0.43, 34.05, 0.82); pane(face([T0 + S, TB], [T0 + S, TY]), TB - y, 0.43, 34.05, 0.82) }
  // the three arched doorways on the pale string course
  const door = (f: Face, c: number, open: boolean) => {
    const o: Op = { c, w: 1.12, z0: 3.5, zs: 3.5, za: 4.62, n: hi(6, 4), round: true }
    f.hood(brick, o, 0.5, 0.12, { inner: true })
    if (open) { // glazed doors under a fanlight
      f.fill(win, o, 0.06); f.quad(win, c - 1.0, c + 1.0, 0, 3.16, 0.06)
      for (const s of [-1.0, 0, 1.0]) f.block(olive, c + s - 0.07, c + s + 0.07, 0, 3.16, 0.13, 'kb')
      if (detail) { f.block(olive, c - 1.0, c + 1.0, 2.75, 2.82, 0.12, 'k', 0.06); for (const s of [-0.4, 0.4]) f.block(olive, c + s - 0.03, c + s + 0.03, 3.5, 4.4, 0.12, 'kb', 0.06) }
    } else { f.block(olive, c - 0.02, c + 0.9, 0, 3.16, 0.07, 'kb'); pane(f, c - 0.6, 0.28, 2.85, 0.6, 1) }
  }
  door(SW, 2.85, false); door(TS, m, true); door(SW, 5.37 - X0, true)
  for (const [f, a, b] of [[SW, 0, T0 - X0], [TS, 0, TS.L], [SW, T1 - X0, SW.L]] as [Face, number, number][]) f.block(pale, a, b, 3.24, 3.46, 0.16, 'k')

  if (detail) {
    // railings of the roof terraces
    const r = 0.12
    railing([[3.6, Y0 - 0.2], [X1 + r, Y0 - 0.2], [X1 + r, -11.1]], ROOF); railing([[X0 - r, -11.1], [X0 - r, Y0 - 0.2], [T0 - 0.3, Y0 - 0.2]], ROOF)
    railing([[X1 + r, 9.0], [X1 + r, Y1 + r], [A1 + 0.1, Y1 + r]], ROOF); railing([[A0 - 0.1, Y1 + r], [X0 - r, Y1 + r], [X0 - r, 9.0]], ROOF)
    railing([[X1 + 0.1, Y0 + 0.05], [XR, Y0 + 0.05], [XR, Y1 - 0.05], [X1 + 0.1, Y1 - 0.05]], DECK)
    railing([[-0.5, -1.55], [3.45, -1.55], [3.45, TB + 0.3]].reverse() as XY[], 32.4); railing([[3.2, 3.6], [3.2, 6.2], [-2.5, 6.2], [-2.5, 3.6]], 26.6)
    // downpipes
    for (const [f, s, z0, z1] of [[SE, 0.35, DECK, EAVE], [SE, SE.L - 0.35, DECK, EAVE], [NW, 0.35, 0, EAVE], [NW, NW.L - 0.35, 0, EAVE], [TE, TE.L - 0.2, 26.6, 32.05], [TW, 0.2, 26.6, 32.05]] as [Face, number, number, number][]) f.block(zinc, s - 0.07, s + 0.07, z0, z1, 0.18, 'ktb', 0.06)
    // the basement's segmental arches, the side door and its steel stair
    for (const y of COL.slice(1)) NW.hood(brick, { c: Y1 - y, w: 0.95, z0: 0, zs: 1.15, za: 1.6, n: 4, round: true }, 0.35, 0.08)
    const c = Y1 - COL[2]
    NW.block(olive, c - 0.5, c + 0.5, 2.3, 4.4, 0.08, 'k'); NW.block(olive, c - 0.7, c + 0.8, 2.1, 2.3, 1.15)
    for (const d of [0.12, 1.07]) NW.plate(olive, [[c + 0.8, 2.08], [c + 4.1, 0], [c + 4.45, 0], [c + 0.8, 2.3]], d + 0.06, d, true)
    for (let i = 0; i < 9; i++) NW.block(olive, c + 0.85 + i * 0.37, c + 1.18 + i * 0.37, 1.98 - i * 0.23, 2.04 - i * 0.23, 1.07, '', 0.18)
    for (const [s, z] of [[c - 0.65, 2.3], [c + 0.8, 2.3], [c + 2.6, 1.15], [c + 4.3, 0.05]]) NW.block(olive, s - 0.03, s + 0.03, z, z + 1.0, 1.15, '', 1.09)
    NW.plate(olive, [[c + 0.8, 3.25], [c + 4.3, 1.0], [c + 4.3, 1.07], [c + 0.8, 3.32]], 1.15, 1.09, true); NW.block(olive, c - 0.65, c + 0.8, 3.25, 3.31, 1.15, '', 1.09)
  }

  return [
    { part: brick, material: finish('ohlerich-brick', 0xa36f58) },
    { part: olive, material: finish('ohlerich-olive', 0x5f665a) },
    { part: zinc, material: finish('ohlerich-zinc', 0x8a9398) },
    { part: pale, material: finish('ohlerich-render', 0xd9cdb9) },
    { part: win, material: PALETTE.window },
    { part: glass, material: windowVariant(2, 0x9db9ba) },
  ]
}

if (import.meta.main) save('wismar-ohlerich-speicher', 'Ohlerich-Speicher, Wismar', build)
