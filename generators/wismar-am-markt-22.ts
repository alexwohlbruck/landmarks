/**
 * Am Markt 22, Wismar: the tall white stepped gable beside the Alter Schwede,
 * painted all over in the Jugendstil manner. "Hotel Altona" in older photo
 * titles, the restaurant "Seestern" until the 2010s, "An der Wasserkunst"
 * since: original procedural geometry, CC0-1.0.
 * bun generators/wismar-am-markt-22.ts
 * Writes models/wismar-am-markt-22.glb (Low) and .detail.glb (High).
 *
 * Model frame: that of wismar-alter-schwede (bearing 2.44, gable to -x, y to
 * the north, z up, metres), moved to this house's own anchor, so the party
 * wall of the two models is one line by construction. This front is turned
 * 1.25 degrees against the Alter Schwede's, as the cadastre draws it.
 *
 * Which building it is
 * OSM's way/88515013 "Alter Schwede" covers two houses; the cadastre (ALKIS)
 * draws the party wall between Nos. 20/21 (south, its own model) and 22
 * (north, this one). Both models list the way in `replaces`.
 * North of it, the party-wall neighbour Am Markt 23 (way/91845342) stays the
 * map's own.
 *
 * The seam: this model draws its south wall on the party line and nothing
 * beyond it but the eaves, 12.2 m up, over the Alter Schwede's gutter and
 * behind its arched brick wall (top 12.36 m). That wall, the gutter and the
 * downpipe belong to the other model.
 *
 * What makes it this house, and how each is drawn
 * 1. The stepped gable: three steps a side, corner piers, terracotta copings.
 * 2. The tall middle shaft with two zinc spirelets and a horseshoe crest with a ball.
 * 3. The green panel with two dancers over the first-floor window.
 * 4. White painted strips between grey-white lisenes: rosettes, green slots,
 *    stems with orange flowers; the green cartouches over the windows.
 * 5. Round-headed windows up the shaft, all in green frames; the green door on its steps.
 * 6. The tiled saddle roof, its ridge behind the shaft, five roof windows to
 *    the north, a white chimney behind the shaft, a brick stack at the rear.
 * Left out: the restaurant's name and menu boards, the ashlar joints of the
 * ground floor, the fine leaves and buds on the strips, the weather vane (gone
 * since 2018), wall lanterns, parasols, the hand rails, small vents on the south slope.
 *
 * Night: the photo of 2012 shows the pale front lit by the square's lamps,
 * brighter than its brick neighbour: a soft floodlight, strongest low, on the
 * front only, as on the Rathaus. Windows glow; in that photo the upper ones are dark.
 *
 * Sources
 * - (c) GeoBasis-DE/M-V: ALKIS cadastral map, https://www.geodaten-mv.de/dienste/alkis_wms;
 *   DOM1 surface model, https://www.geodaten-mv.de/dienste/dom_wcs; DGM bare
 *   earth, https://www.geodaten-mv.de/dienste/dgm_wcs; orthophoto 20 cm,
 *   https://www.geodaten-mv.de/dienste/adv_dop.
 * - Identity: https://www.wikidata.org/wiki/Q136432421; listed as "Gaststaette, Am
 *   Markt 22" in https://de.wikipedia.org/wiki/Liste_der_Baudenkmale_in_Wismar
 *   (its note "oldest town house" is the Alter Schwede's, repeated by mistake).
 * - Photos (Wikimedia Commons, category "Am Markt 22 (Wismar)"), opened and compared:
 *   "MKr14818 Am Markt 22 (Wismar)" (2022, square on: the gable's measures),
 *     Martin Kraft, CC BY-SA 4.0 https://commons.wikimedia.org/wiki/File:MKr14818_Am_Markt_22_(Wismar).jpg
 *   "Am Markt 22 (zur Wasserkunst) und 20 (Alter Schwede) in Wismar" (2018, sun)
 *     and the same "am Abend" (dusk; heights against the neighbour), JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Am_Markt_22_(zur_Wasserkunst)_und_20_(Alter_Schwede)_in_Wismar.jpg
 *     https://commons.wikimedia.org/wiki/File:Am_Markt_22_(zur_Wasserkunst)_und_20_(Alter_Schwede)_in_Wismar_am_Abend.jpg
 *   "WismarAmMarkt22" (2014; ground floor, the seam), Klabauter2, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:WismarAmMarkt22.JPG
 *   "Wismar, Am Markt 22 (2)" (2013), Malchen53, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar,_Am_Markt_22_(2).JPG
 *   "2012.02.26.11722 Hotel Altona Marktplatz Wismar" (from the south-west: roof,
 *     chimney, depth of the steps), Hermann Luyken, CC0
 *     https://commons.wikimedia.org/wiki/File:2012.02.26.11722_Hotel_Altona_Marktplatz_Wismar.jpg
 *   "Restaurant Alter Schwede" (2020, from the south-west: the roof), FrankBothe, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Restaurant_Alter_Schwede.jpg
 *   "Marktplatz Wismar" (2012, night), AnneKa86, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Marktplatz_Wismar.JPG
 *
 * Measured / estimated (z = 0 is the lowest ground, about 14.0 m a.s.l.)
 * - Plan: ALKIS; front 9.93 m, depth 18.8 m.
 * - Roof: DOM1 ridge 17.3-18.4 and slope about 1; drawn 17.3 rising to 17.8 at the
 *   wider rear, slope 0.95, under the steps as the photos show.
 * - Gable: pixels of the square-on photo, 0.0076 m across (from the front's
 *   width) and 0.0078 m up (from the dusk photo against the neighbour's 17.0 m).
 *   Shaft 18.3 m (DOM1 19 with its crest), spirelets 20.4 m; good to about 0.4 m.
 * - Estimated: the screen's thickness (0.7 m), the relief, the chimneys'
 *   heights and the rear stack's place (DOM1 shows a bump there, the photo of 2020 its top), the height of the door's steps (0.5 m; cars and chairs hide them).
 * - Doubts: no photo shows the rear or the north slope; the rear is plain.
 */
import { type MaterialSpec, Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { face, ngon, type Op, poly, prism, save, shaft, type XY } from './wismar-alter-schwede'

// ===== Placement: the neighbour's frame, moved to this anchor ================
export const ANCHOR = { lng: 11.467015, lat: 53.891407, bearing: 2.44 }
const NEIGHBOUR = { lng: 11.467027, lat: 53.891309 } // as catalogued
const OFF: XY = (() => {
  const R = 6378137 * (Math.PI / 180), b = (ANCHOR.bearing * Math.PI) / 180
  const e = (ANCHOR.lng - NEIGHBOUR.lng) * R * Math.cos((ANCHOR.lat * Math.PI) / 180), n = (ANCHOR.lat - NEIGHBOUR.lat) * R
  return [e * Math.cos(b) - n * Math.sin(b), e * Math.sin(b) + n * Math.cos(b)]
})()
const at = (x: number, y: number): XY => [x - OFF[0], y - OFF[1]]
/** The lot, its south side the Alter Schwede's north wall. */
const NW = at(-8.71, 15.96), SW = at(-8.93, 6.03), SE = at(9.86, 5.41), NE = at(10.02, 16.46)

const T = 0.7 // the gable screen's thickness
const EAVE = 12.6, SLOPE = 0.95
/** The square-on photo's pixels to metres: across from the middle, and up. */
const U = (px: number) => (px - 647) * 0.0076
const Z = (py: number) => 4.65 + (2077 - py) * 0.0078
const IN = 4.49, SH = 1.48 // inner edge of the corner piers, half the shaft

function build(detail: boolean) {
  const wall = new Part(), white = new Part(), green = new Part(), win = new Part(), roof = new Part(), terra = new Part()
  const hi = <T>(a: T, b: T): T => (detail ? a : b)
  const F = face(NW, SW), C = F.L / 2, arc = hi(4, 2)
  type Row = [number, number, number] // height, left, right

  /** A wall with openings, at depth d. */
  const row = (part: Part, u0: number, u1: number, z0: number, z1: number, ops: Op[], d: number) => {
    const cut = [u0, ...ops.slice(1).map((o: Op, i: number) => (o.c + ops[i].c) / 2 - C), u1]
    if (!ops.length) F.quad(part, C + u0, C + u1, z0, z1, d)
    ops.forEach((o: Op, i: number) => F.cell(part, C + cut[i], C + cut[i + 1], z0, z1, o, d))
  }
  /** A window in its opening: the pane 6 cm back, a green frame flush with the wall, bars, a tile sill. */
  const sash = (o: Op, d: number, bars: number[], transom: number | null, b = 0.08) => {
    const g = d - 0.06, inner: Op = { ...o, w: o.w - b, za: o.za - b * (o.round ? 1 : 1.25) }
    F.fill(win, o, g)
    F.hood(green, inner, b, d, { d0: g, inner: true, drop: o.zs - o.z0, ends: false })
    F.block(green, o.c - o.w + b, o.c + o.w - b, o.z0, o.z0 + b, d, 'klrb', g)
    const t = hi(0.07, 0.09)
    for (const k of bars) F.block(green, o.c + k * o.w - t / 2, o.c + k * o.w + t / 2, o.z0 + b, o.za - b - (k ? 0.03 : 0), d, 'ktb', g)
    if (transom !== null) F.block(green, o.c - o.w + b, o.c + o.w - b, transom - t / 2, transom + t / 2, d, 'klr', g)
  }
  const sill = (o: Op, d: number, e = 0.06) => F.block(terra, o.c - o.w - e, o.c + o.w + e, o.z0 - 0.12, o.z0 - 0.01, d + 0.12, 'k', d)
  /** A flat shape given row by row, standing from d0 to d1. */
  const rows = (part: Part, r: Row[], d1: number, d0: number) => {
    for (let i = 0; i < r.length - 1; i++) {
      const [z0, a0, b0] = r[i], [z1, a1, b1] = r[i + 1]
      F.flat(part, [[C + a0, z0], [C + b0, z0], [C + b1, z1], [C + a1, z1]], d1)
      for (const [p, q, k] of [[a0, a1, -1], [b0, b1, 1]] as [number, number, number][])
        poly(part, [F.P(C + p, z0, d0), F.P(C + q, z1, d0), F.P(C + q, z1, d1), F.P(C + p, z0, d1)], [F.t[0] * k, F.t[1] * k, 0])
    }
    for (const [q, k] of [[r[0], -1], [r[r.length - 1], 1]] as [Row, number][]) {
      const [z, a, b] = q, up = k * Math.sign(r[r.length - 1][0] - r[0][0])
      if (b - a > 1e-3) poly(part, [F.P(C + a, z, d0), F.P(C + b, z, d0), F.P(C + b, z, d1), F.P(C + a, z, d1)], [0, 0, up])
    }
  }
  const disc = (part: Part, u: number, z: number, r: number, n: number, d1: number, d0: number, turn = 0.5) =>
    F.plate(part, ngon(r, n, 0, turn).map(([p, q]: XY): XY => [C + u + p, z + q]), d1, d0)

  // ----- side and rear walls, the roof ---------------------------------------
  /** Where the two slopes meet between a point of the south and one of the north eaves. */
  const off = (p: XY, a: XY, b: XY) => Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1])
  const rise = (p: XY) => EAVE + SLOPE * Math.min(off(p, SW, SE), off(p, NW, NE))
  const ridge = (a: XY, b: XY): V3 => {
    let lo = 0, up = 1, p: XY = a
    for (let i = 0; i < 40; i++) {
      const t = (lo + up) / 2
      p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      if (off(p, SW, SE) < off(p, NW, NE)) lo = t; else up = t
    }
    return [p[0], p[1], rise(p)]
  }
  for (const [a, b] of [[SW, SE], [SE, NE], [NE, NW]] as [XY, XY][]) face(a, b).quad(wall, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), 0, EAVE, 0)
  poly(wall, [NW, SW, SE, NE].map((p: XY): V3 => [p[0], p[1], 0]), [0, 0, -1])
  const along = (a: XY, b: XY, d: number, inw: XY, w = 0, lift = 0): V3 => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [a[0] + ((b[0] - a[0]) * d) / L + inw[0] * w, a[1] + ((b[1] - a[1]) * d) / L + inw[1] * w, EAVE + SLOPE * w + lift]
  }
  const inS = face(SW, SE).o.map((v: number) => -v) as XY, inN = face(NE, NW).o.map((v: number) => -v) as XY
  const front = T - 0.1, r0 = ridge([SW[0] + front, SW[1]], [NW[0] + front, NW[1]]), r1 = ridge(SE, NE)
  {
    const LS = Math.hypot(SE[0] - SW[0], SE[1] - SW[1]), LN = Math.hypot(NE[0] - NW[0], NE[1] - NW[1])
    const upS: V3 = [inS[0] * -SLOPE, inS[1] * -SLOPE, 1], upN: V3 = [inN[0] * -SLOPE, inN[1] * -SLOPE, 1]
    poly(roof, [along(SW, SE, front, inS), along(SW, SE, LS, inS), r1, r0], upS)
    poly(roof, [along(NW, NE, front, inN), along(NW, NE, LN, inN), r1, r0], upN)
    poly(wall, [[SE[0], SE[1], EAVE], [NE[0], NE[1], EAVE], r1], [1, 0, 0])
    // the south eaves reach over the gutter, behind the neighbour's arched wall
    const e0 = 1.25, w = 0.3, th = 0.14
    const A = along(SW, SE, e0, inS), B = along(SW, SE, LS, inS), A1 = along(SW, SE, e0, inS, -w), B1 = along(SW, SE, LS, inS, -w)
    const low = (p: V3): V3 => [p[0], p[1], p[2] - th]
    poly(roof, [A, B, B1, A1], upS); poly(roof, [A1, B1, low(B1), low(A1)], [-inS[0], -inS[1], 0])
    poly(roof, [low(A), low(B), low(B1), low(A1)], [-upS[0], -upS[1], -1])
    poly(roof, [A, A1, low(A1), low(A)], [-1, 0, 0]); poly(roof, [B, B1, low(B1), low(B)], [1, 0, 0])
    if (detail) { // ridge tiles
      const k = 0.17, top = (p: V3): V3 => [p[0], p[1], p[2] + 0.14], side = (p: V3, s: number): V3 => [p[0], p[1] + s * k, p[2] - k * SLOPE + 0.06]
      for (const s of [-1, 1]) poly(roof, [top(r0), top(r1), side(r1, s), side(r0, s)], [0, s, 0.5])
      poly(roof, [top(r1), side(r1, 1), side(r1, -1)], [1, 0, 0])
    }
    // the five roof windows to the north
    for (const d of [3.9, 6.1, 8.35, 10.6, 12.85]) {
      const q = (lift: number): V3[] => [[-0.4, 1.8], [0.4, 1.8], [0.4, 2.6], [-0.4, 2.6]].map(([a, b]: number[]): V3 => along(NW, NE, d + a, inN, b, lift))
      const lo = q(-0.02), up = q(0.12), m: V3 = [(up[0][0] + up[2][0]) / 2, (up[0][1] + up[2][1]) / 2, up[0][2]]
      poly(win, up, upN)
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4
        poly(roof, [lo[i], lo[j], up[j], up[i]], [(up[i][0] + up[j][0]) / 2 - m[0], (up[i][1] + up[j][1]) / 2 - m[1], 0])
      }
    }
    const cx = r0[0] + 1.4, cy = r0[1]
    prism(wall, [[cx - 0.35, cy - 0.35], [cx + 0.35, cy - 0.35], [cx + 0.35, cy + 0.35], [cx - 0.35, cy + 0.35]], 16.6, 18.0, 't')
    prism(roof, [[cx - 0.41, cy - 0.41], [cx + 0.41, cy - 0.41], [cx + 0.41, cy + 0.41], [cx - 0.41, cy + 0.41]], 18.0, 18.12, 'tb')
    // the brick stack on the ridge at the rear
    const bx = r1[0] - 0.65, by = r1[1]
    prism(terra, [[bx - 0.5, by - 0.45], [bx + 0.5, by - 0.45], [bx + 0.5, by + 0.45], [bx - 0.5, by + 0.45]], 16.8, r1[2] + 0.7, 't')
  }

  // ----- the ground floor ----------------------------------------------------
  const G = -0.06, FLOOR = 4.65
  const win0 = (u: number): Op => ({ c: C + u, w: 0.51, z0: 0.95, zs: 3.17, za: 3.4, n: arc, round: true })
  const door: Op = { c: C, w: 0.82, z0: 0.5, zs: 3.1, za: 3.42, n: hi(5, 3), round: true }
  const g0 = [-3.68, -2.2, 2.2, 3.68].map(win0)
  row(wall, -IN, IN, 0, FLOOR, [g0[0], g0[1], door, g0[2], g0[3]], G)
  for (const o of g0) { sash(o, G, [0], 2.75); sill(o, G) }
  {
    const b = 0.1, g = G - 0.12, inner: Op = { ...door, w: door.w - b, za: door.za - b }
    F.reveal(wall, door, G, g)
    F.hood(green, inner, b, G - 0.04, { d0: g, inner: true, drop: door.zs - door.z0, ends: false })
    F.fill(win, door, g)
    // two leaves under a fanlight
    F.block(green, C - 0.72, C + 0.72, 0.5, 2.62, g + 0.07, 'klrb', g)
    if (detail) {
      for (const m of [-1, 1]) for (const [z0, z1] of [[0.62, 1.15], [1.3, 2.45]]) F.block(green, C + m * 0.37 - 0.24, C + m * 0.37 + 0.24, z0, z1, g + 0.13, 'k', g + 0.07)
      for (const u of [-0.4, 0, 0.4]) F.block(green, C + u - 0.03, C + u + 0.03, 2.62, door.za - 0.14, g + 0.07, 'ktb', g)
    }
    const n = hi(3, 2)
    for (let i = 0; i < n; i++) F.block(roof, C - 1.0 - i * 0.14, C + 1.0 + i * 0.14, 0, 0.5 - i * hi(0.11, 0.16), 0.35 + i * 0.32, 'kb', i ? 0.03 + i * 0.32 : G)
  }
  // the plinth's tile course and the cornice over the floor
  for (const m of [-1, 1]) { const a = m * 1.05, b = m * IN; F.block(terra, C + Math.min(a, b), C + Math.max(a, b), 0.5, 0.6, G + 0.08, 'k', G) }
  F.block(wall, C - IN, C + IN, 4.5, 4.75, 0.1, 'k', G)
  if (detail) F.block(wall, C - IN, C + IN, 4.28, 4.36, 0.02, 'k', G)

  // ----- the first floor -----------------------------------------------------
  const W1 = -0.12, CORN = Z(1590)
  const mid: Op = { c: C, w: 0.82, z0: Z(2035), zs: Z(1785), za: Z(1762), n: arc, round: true }
  const shaftWin: Op = { c: C, w: 0.5, z0: Z(1480), zs: Z(1252), za: Z(1187), n: hi(8, 4), round: true }
  shaftWin.za = shaftWin.zs + shaftWin.w
  for (const m of [-1, 1]) {
    const ops = (m < 0 ? [-3.69, -2.22] : [2.22, 3.69]).map((u: number): Op => ({ c: C + u, w: 0.52, z0: Z(2035), zs: Z(1783), za: Z(1760), n: arc, round: true }))
    row(white, m < 0 ? -IN : SH, m < 0 ? -SH : IN, 4.6, CORN, ops, W1)
    for (const o of ops) {
      sash(o, W1, [0], Z(1838)); sill(o, W1)
      // the green tendrils over the window and the cartouche
      F.hood(green, o, 0.09, W1 + 0.07, { d0: W1, inner: true, drop: 0.22, gap: 0.06 })
      const z0 = Z(1717), z1 = Z(1640), a = 0.54
      F.block(green, o.c - a, o.c + a, z0, z1, W1 + 0.07, 'k', W1)
      rows(white, [[z0 + 0.12, o.c - C - 0.3, o.c - C + 0.3], [z0 + 0.22, o.c - C - 0.44, o.c - C + 0.44], [z1 - 0.2, o.c - C - 0.44, o.c - C + 0.44], [z1 - 0.1, o.c - C - 0.36, o.c - C + 0.36]], W1 + 0.13, W1 + 0.07)
      if (detail) for (const k of [-1, 1]) {
        disc(terra, o.c - C + k * 0.32, z1 - 0.2, 0.06, 6, W1 + 0.19, W1 + 0.13)
        F.block(green, o.c + k * 0.63 - 0.03, o.c + k * 0.63 + 0.03, o.z0, o.zs - 0.22, W1 + 0.07, 'k', W1)
      }
    }
    if (detail) { // the flower between the cartouches
      const u = m * 2.955
      F.plate(green, [[C + u - 0.13, Z(1670)], [C + u, Z(1712)], [C + u + 0.13, Z(1670)], [C + u, Z(1645)]], W1 + 0.07, W1)
      disc(terra, u, Z(1678), 0.07, 6, W1 + 0.13, W1 + 0.07)
    }
    const c0 = m < 0 ? -IN : SH, c1 = m < 0 ? -SH : IN
    F.block(wall, C + c0, C + c1, Z(1635), CORN, 0.08, 'k', -0.3)
  }
  row(wall, -SH, SH, 4.6, Z(1500), [mid], 0)
  sash(mid, 0, [-0.34, 0.34], Z(1838)); sill(mid, 0)

  // ----- the gable's columns: lisenes, white strips, window bays -------------
  const LIS = -0.08, STRIP = -0.2
  type Col = { a: number; b: number; top: number; d: number; part: Part }
  const cols: Col[] = [
    { a: 4.19, b: IN, top: Z(868), d: LIS, part: wall }, { a: 3.57, b: 4.19, top: Z(887), d: STRIP, part: white },
    { a: 3.29, b: 3.57, top: Z(730), d: LIS, part: wall }, { a: 2.57, b: 3.29, top: Z(752), d: LIS, part: wall },
    { a: 2.29, b: 2.57, top: Z(605), d: LIS, part: wall }, { a: 1.73, b: 2.29, top: Z(627), d: STRIP, part: white },
    { a: SH, b: 1.73, top: Z(605), d: LIS, part: wall },
  ]
  for (const m of [-1, 1]) {
    const span = (a: number, b: number): XY => (m > 0 ? [C + a, C + b] : [C - b, C - a])
    for (const [i, c] of cols.entries()) {
      const [s0, s1] = span(c.a, c.b)
      if (i === 3) { // the bay with the window, its white panel above
        const o: Op = { c: C + m * 2.93, w: 0.36, z0: Z(1475), zs: Z(1243), za: Z(1226), n: arc, round: true }
        F.cell(wall, s0, s1, CORN, Z(1165), o, c.d)
        F.block(white, s0, s1, Z(1165), c.top, STRIP, 'k', -T)
        poly(wall, [F.P(s0, Z(1165), STRIP), F.P(s1, Z(1165), STRIP), F.P(s1, Z(1165), c.d), F.P(s0, Z(1165), c.d)], [0, 0, 1])
        F.quad(wall, s0, s1, EAVE, c.top, -T, true)
        F.block(terra, s0 + 0.02, s1 - 0.02, Z(1168), Z(1168) + 0.1, 0, 'k', STRIP)
        sash(o, c.d, [0], Z(1298), hi(0.07, 0.08)); sill(o, c.d)
        F.hood(white, o, 0.08, c.d + 0.06, { d0: c.d, inner: true, drop: 0.35, gap: 0.04 })
        if (detail) for (let k = 0; k < 4; k++) { const u = m * 2.93 - 0.3 + k * 0.2; F.block(white, C + u - 0.06, C + u + 0.06, Z(1575), Z(1507), c.d + 0.06, 'k', c.d) }
      } else {
        F.block(c.part, s0, s1, CORN, c.top, c.d, 'kb', -T)
        F.quad(wall, s0, s1, EAVE, c.top, -T, true)
      }
      F.block(terra, s0, s1, c.top, c.top + 0.1, c.d + 0.06, '', -T - 0.06)
    }
    // the painted strips: rosette, green slot, flower, stem
    for (const [a, b, dy, foot] of [[1.73, 2.29, 0, Z(1580)], [2.57, 3.29, 126, Z(1150)], [3.57, 4.19, 250, Z(1580)]] as [number, number, number, number][]) {
      const u = (m * (a + b)) / 2, d = STRIP, t = hi(0.1, 0.14), rz = Z(690 + dy)
      disc(terra, u, rz, hi(0.2, 0.22), hi(12, 8), d + 0.08, d)
      if (detail) { disc(white, u, rz, 0.145, 10, d + 0.14, d + 0.08); for (const [p, q] of [[0.11, 0.035], [0.035, 0.11]]) F.block(wall, C + u - p, C + u + p, rz - q, rz + q, d + 0.2, 'k', d + 0.14) }
      else disc(white, u, rz, 0.12, 6, d + 0.14, d + 0.08)
      F.block(green, C + u - t, C + u + t, Z(848 + dy), Z(750 + dy), d + 0.07, 'k', d)
      const fz = Z(945 + dy)
      F.block(green, C + u - t / 2, C + u + t / 2, foot, fz - 0.16, d + 0.07, 'k', d)
      disc(terra, u, fz, 0.13, 6, d + 0.13, d)
      F.plate(green, [[C + u - 0.24, fz + 0.16], [C + u, fz - 0.08], [C + u + 0.24, fz + 0.16], [C + u, fz + 0.4]], d + 0.07, d)
      if (detail) for (const k of [-1, 1]) {
        disc(terra, u + k * 0.16, Z(985 + dy), 0.07, 6, d + 0.13, d + 0.0)
        F.block(green, C + u + k * 0.2 - 0.025, C + u + k * 0.2 + 0.025, foot, Z(985 + dy) - 0.05, d + 0.07, 'k', d)
        for (let z = Z(1060 + dy); z > foot + 0.2; z -= 0.62) F.plate(green, [[C + u + k * 0.2 - 0.07, z], [C + u + k * 0.2, z - 0.08], [C + u + k * 0.2 + 0.07, z], [C + u + k * 0.2, z + 0.1]], d + 0.13, d + 0.07)
      }
    }
    // the corner pier, down to the ground
    const [p0, p1] = span(IN, C), top = Z(748), out = m > 0 ? 'r' : 'l'
    F.block(wall, p0, p1, 0, top, 0, 'kb' + out, -T)
    F.quad(wall, p0, p1, EAVE - 0.4, top, -T, true)
    const x = m > 0 ? p1 : p0
    poly(wall, [F.P(x, EAVE, 0), F.P(x, top, 0), F.P(x, top, -T), F.P(x, EAVE, -T)], [F.t[0] * m, F.t[1] * m, 0])
    F.block(terra, p0 - (m > 0 ? 0.05 : 0), p1 + (m > 0 ? 0 : 0.05), top, top + 0.16, 0.06, '', -T - 0.06)
  }

  // ----- the shaft -----------------------------------------------------------
  const REC = -0.1, TOP = Z(322), PIL = 0.93
  const niche: Op = { c: C, w: 0.8, z0: Z(1500), zs: Z(375) - 0.8, za: Z(375), n: hi(8, 5), round: true }
  F.cell(wall, C - SH, C + SH, Z(1500), TOP, niche, 0)
  F.reveal(wall, niche, 0, REC)
  {
    const twins = [-0.44, 0.44].map((u: number): Op => ({ c: C + u, w: 0.31, z0: Z(972), zs: Z(823) - 0.31, za: Z(823), n: hi(6, 3), round: true }))
    const slits = [-0.38, 0, 0.38].map((u: number): Op => ({ c: C + u, w: 0.12, z0: Z(690), zs: Z(585), za: Z(585), n: 0 }))
    row(white, -0.8, 0.8, Z(1500), Z(1020), [shaftWin], REC)
    row(white, -0.8, 0.8, Z(1020), Z(800), twins, REC)
    row(white, -0.8, 0.8, Z(800), Z(570), slits, REC)
    row(white, -0.8, 0.8, Z(570), niche.zs, [], REC)
    F.flat(white, [[C - 0.8, niche.zs], ...F.outline(niche).slice(2)], REC)
    sash(shaftWin, REC, [0], Z(1262)); F.block(terra, C - 0.82, C + 0.82, Z(1500) - 0.06, Z(1500) + 0.06, 0.1, 'k', REC)
    F.hood(wall, shaftWin, 0.1, REC + 0.07, { d0: REC, inner: true, drop: shaftWin.zs - shaftWin.z0 - 0.05, gap: 0.12 })
    for (const o of twins) { sash(o, REC, [0], hi(Z(905), null), 0.06); sill(o, REC, 0.04); F.hood(green, o, 0.05, REC + 0.06, { d0: REC, inner: true, gap: 0.03 }) }
    for (const o of slits) { F.reveal(green, o, REC, REC - 0.06); F.fill(win, o, REC - 0.06); F.block(green, o.c - 0.14, o.c + 0.14, o.za + 0.01, o.za + 0.2, REC + 0.06, 'k', REC); sill(o, REC, 0.02) }
    if (detail) { // the painted flutes over the round window
      for (let i = 0; i < 8; i++) {
        const u = -0.735 + i * 0.21, e = Math.abs(u), foot = e > 0.7 ? Z(1235) : e > 0.5 ? Z(1185) : Z(1140)
        F.block(green, C + u - 0.025, C + u + 0.025, foot, Z(1018), REC + 0.06, 'k', REC)
      }
    }
    // the star in its ring
    const sz = Z(760)
    disc(terra, 0, sz, 0.29, hi(14, 10), REC + 0.08, REC); disc(white, 0, sz, 0.205, hi(12, 8), REC + 0.14, REC + 0.08)
    disc(green, 0, sz, 0.17, 4, REC + 0.2, REC + 0.14, 0)
    // the quatrefoil
    const qz = Z(453), lobes: XY[] = [[0.2, 0], [-0.2, 0], [0, 0.2], [0, -0.2]]
    for (const [p, q] of lobes) disc(green, p, qz + q, 0.22, 8, REC + 0.07, REC)
    for (const [p, q] of lobes) disc(white, p, qz + q, 0.13, 8, REC + 0.13, REC + 0.07)
    F.block(white, C - 0.2, C + 0.2, qz - 0.2, qz + 0.2, REC + 0.13, 'k', REC + 0.07)
    if (detail) for (const k of [-1, 1]) {
      F.block(green, C + k * 0.12 - 0.025, C + k * 0.12 + 0.025, qz - 0.3, qz + 0.3, REC + 0.19, 'k', REC + 0.13)
      F.block(green, C - 0.3, C + 0.3, qz + k * 0.12 - 0.025, qz + k * 0.12 + 0.025, REC + 0.19, 'k', REC + 0.13)
    }
  }
  // its sides and back, its stepped shoulders
  for (const m of [-1, 1]) poly(wall, [F.P(C + m * SH, CORN, 0), F.P(C + m * SH, TOP, 0), F.P(C + m * SH, TOP, -T), F.P(C + m * SH, CORN, -T)], [F.t[0] * m, F.t[1] * m, 0])
  F.quad(wall, C - SH, C + SH, EAVE, TOP, -T, true)
  for (const m of [-1, 1]) {
    const span = (a: number, b: number): XY => (m > 0 ? [C + a, C + b] : [C - b, C - a])
    const [a0, a1] = span(0.42, 0.72), [b0, b1] = span(0.72, PIL), [c0, c1] = span(PIL, SH)
    F.block(wall, a0, a1, TOP, TOP + 0.12, 0, 'b', -T)
    F.block(terra, a0, a1, TOP + 0.12, TOP + 0.22, 0.06, '', -T - 0.06); F.block(terra, b0, b1, TOP, TOP + 0.1, 0.06, '', -T - 0.06)
    // a pillar and its zinc spirelet
    const ZC = Z(283) + 0.05, sq = (r: number): XY[] => ngon(r * Math.SQRT2, 4, -0.28), s = (c0 + c1) / 2
    F.block(wall, c0, c1, TOP, ZC, 0, 'b', -0.56)
    shaft(roof, F, s, sq(0.42), sq(0.32), ZC - 0.22, ZC + 0.3, { closed: true, bottom: true })
    shaft(roof, F, s, sq(0.36), sq(0.36), ZC + 0.3, ZC + 0.38, { closed: true, top: true, bottom: true })
    shaft(roof, F, s, sq(0.28), sq(0.07), ZC + 0.38, Z(105), { closed: true })
    const ball = hi(8, 6), o = (r: number): XY[] => ngon(r, ball, -0.28)
    shaft(roof, F, s, o(0.04), o(0.12), Z(105) - 0.02, Z(90), { closed: true, bottom: true }); shaft(roof, F, s, o(0.12), o(0.02), Z(90), Z(58), { closed: true, top: true })
  }
  { // the horseshoe crest, its metal hood and the ball
    const n = hi(12, 8), r = 0.52, cz = Z(190), a0 = -0.62
    const ring = (q: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = a0 + ((Math.PI - 2 * a0) * i) / n; return [C + q * Math.cos(t), cz + q * Math.sin(t)] })
    const A = ring(r), B = ring(r + 0.07)
    F.block(wall, C - 0.42, C + 0.42, TOP, A[0][1], 0, 'tb', -T)
    F.flat(wall, A, 0); F.flat(wall, A, -T, true)
    for (let i = 0; i < n; i++) {
      const u: V3 = [F.t[0] * ((A[i][0] + A[i + 1][0]) / 2 - C), F.t[1] * ((A[i][0] + A[i + 1][0]) / 2 - C), (A[i][1] + A[i + 1][1]) / 2 - cz]
      poly(wall, [F.P(...A[i], 0), F.P(...A[i + 1], 0), F.P(...A[i + 1], -T), F.P(...A[i], -T)], u)
      poly(roof, [F.P(...B[i], -0.12), F.P(...B[i + 1], -0.12), F.P(...B[i + 1], -T - 0.1), F.P(...B[i], -T - 0.1)], u)
      F.flat(roof, [A[i], B[i], B[i + 1], A[i + 1]], -0.12); F.flat(roof, [[C, cz], B[i], B[i + 1]], -T - 0.1, true)
    }
    for (const i of [0, n]) poly(roof, [F.P(...A[i], -0.12), F.P(...B[i], -0.12), F.P(...B[i], -T - 0.1), F.P(...A[i], -T - 0.1)], [0, 0, -1])
    poly(roof, [F.P(...B[0], -T - 0.1), F.P(...B[n], -T - 0.1), F.P(...B[n], -T), F.P(...B[0], -T)], [0, 0, -1])
    F.flat(roof, [[C, cz], B[n], B[0]], -T - 0.1, true)
    F.block(green, C - 0.1, C + 0.1, Z(285), Z(185), 0.06, 'k', 0)
    if (detail) F.block(white, C - 0.055, C + 0.055, Z(279), Z(191), 0.12, 'k', 0.06)
    const k = hi(8, 6), o = (q: number): XY[] => ngon(q, k, -0.35), z = cz + r + 0.04
    shaft(terra, F, C, o(0.07), o(0.15), z, z + 0.14, { closed: true }); shaft(terra, F, C, o(0.15), o(0.05), z + 0.14, z + 0.31, { closed: true, top: true })
  }

  // ----- the two dancers -----------------------------------------------------
  {
    const R = (a: number[][]): Row[] => a.map(([y, l, r]: number[]): Row => [Z(y), U(l), U(r)])
    const all = [[1512, 545, 750], [1535, 507, 788], [1580, 500, 797], [1622, 520, 776], [1660, 534, 764], [1700, 518, 782], [1735, 520, 780], [1752, 560, 740]]
    const pick = (a: number[][]) => (detail ? a : a.filter((_: number[], i: number) => i % 2 === 0 || i === a.length - 1))
    rows(white, R(pick(all)), 0.07, 0)
    rows(green, R(pick(all.map(([y, l, r]: number[], i: number) => [i === 0 ? y + 3 : i === 7 ? y - 8 : y, l + 14, r - 14]))), 0.13, 0.07)
    const f0 = 0.13, f1 = 0.19
    // he: hat, head, smock, legs, the raised arm
    if (detail) rows(wall, R([[1517, 575, 600], [1527, 572, 602], [1529, 553, 614], [1536, 553, 614]]), f1, f0)
    disc(white, U(587), Z(hi(1548, 1542)), 0.11, hi(8, 6), f1, f0)
    rows(white, R([[1561, 560, 608], [1600, 556, 612], [1664, 552, 616]]), f1, f0)
    for (const [a, b] of [[564, 580], [591, 607]]) rows(white, R([[1665, a, b], [1722, a, b]]), f1, f0)
    // she: head, bodice, the long dress
    disc(white, U(711), Z(1546), 0.11, hi(8, 6), f1, f0)
    rows(white, R([[1561, 694, 730], [1610, 694, 734], [1645, 690, 738], [1716, 682, 744]]), f1, f0)
    const arm = (p: number[][]) => F.plate(white, p.map(([x, y]: number[]): XY => [C + U(x), Z(y)]), f1, f0)
    arm([[608, 1588], [608, 1566], [654, 1545], [659, 1558]]); arm([[694, 1566], [694, 1588], [659, 1558], [661, 1545]])
    if (detail) { // the flowering stem between them
      F.block(white, C + U(647) - 0.02, C + U(647) + 0.02, Z(1728), Z(1605), f1, 'k', f0)
      for (const [x, y] of [[647, 1612], [630, 1640], [664, 1640], [628, 1690], [666, 1690]]) disc(white, U(x), Z(y), 0.06, 6, f1, f0)
      for (const k of [-1, 1]) for (const y of [1560, 1600, 1655, 1690]) disc(white, U(647) + k * (y < 1620 ? 0.9 : 0.74), Z(y), 0.045, 4, f1, f0, 0)
    }
  }

  const lit = (p: V3, n: V3) => (n[0] < -0.5 && p[0] < SW[0] + 1 ? 0.35 - 0.012 * p[2] : 0)
  return [
    { part: wall, material: { ...finish('markt22-render', 0xe9e0d3), floodlight: lit } },
    { part: white, material: { ...finish('markt22-white', 0xfbf5ea), floodlight: lit } },
    { part: green, material: { ...finish('markt22-green', 0x5c875a), floodlight: lit } },
    { part: win, material: PALETTE.window },
    { part: roof, material: finish('markt22-tile-and-zinc', 0x99928f) },
    { part: terra, material: finish('markt22-terracotta', 0xb0714f) },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

if (import.meta.main) save('wismar-am-markt-22', 'Am Markt 22, Wismar', build)
