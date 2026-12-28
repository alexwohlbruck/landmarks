/**
 * Bank of America Stadium, Charlotte (Carolina Panthers, Charlotte FC) —
 * procedural, CC0-1.0, no textures.  bun generators/bank-of-america-stadium.ts
 * writes the low model and the detail model from the same measurements.
 *
 * Map frame: x across the field, y along it, z up, metres. Placed at bearing
 * 320, the field's long axis (OSM pitch way/187011790), so +y points up the
 * field to the north-west end ("north" below) and +x to the north-east
 * sideline ("east"). The anchor is the area centroid of the outline
 * (way/180768146, the outer ring of building=stadium relation/12346952). The
 * bowl's middle lies at C = (-0.25, 7.1) from it. z = 0 is the lowest ground
 * at the outline, at the north end; the field lies about 1 m above it, the
 * streets on both sidelines and at the south end 6 to 7 m, so the lowest
 * metres of the walls there are under the pavement.
 *
 * What makes it read as itself: the white arcade of round arches round the
 * whole bowl, set back under the raked, ribbed underside of the upper deck;
 * six black towers under glazed domes of pale green glass, in pairs, with a
 * vaulted gate hall between each pair; two video boards with black wings
 * under open arched trusses, their grey backs carrying the stadium's name,
 * the bank's flag marks and the panther's head; four lamp bars on white arms
 * over the corners; blue seats with a silver club tier; silver vaulted
 * canopies over the podium; black piers between the podium's tall windows.
 *
 * Measured
 * - Lidar, USGS 3DEP NC Phase 4 Mecklenburg 2016 (public domain), 0.5 m, all
 *   four quadrants (they agree within about 0.5 m, so one table of radii per
 *   ring serves all): the field wall, walkway, club front, upper deck's front
 *   and rim every 5 degrees; walkway 7.4, club tier 9.3 to 12.9, upper walkway
 *   24, rows rising 0.61 in 1 from 25.1 to a rim of 46 m on the sidelines and
 *   37 to 38 m at the ends; boards' tops 58.7, trusses 64.4; domes 38.8;
 *   parapets 33; gate halls 29.2 to 31.6; canopies 30.5; plaza decks 24.2;
 *   white-roofed blocks 27.5; lamp bars 52.2 to 53.7 and their arms.
 * - OSM (ODbL): the plan of the podium's parts (way/1306253435 to 467,
 *   way/1306254408, way/1306254409); the north side is not a mirror of itself.
 * - USGS NAIP orthophoto (public domain): the twelve aisle lines of a quarter,
 *   the extent of the silver seats, the domes' plan. East and west aisles are
 *   really about 3.5 m out of step; here both sides share one line.
 * - Heights the lidar cannot see, from one photo whose camera was solved on
 *   seven lidar points (residuals up to 9 px of 2048): arches springing at 30
 *   with their crown at 32.7, the arcade's plane 20.5 m behind the deck's
 *   front, the facade's window bands, the name's place on the board.
 * Published (Wikipedia): opened 1996, HOK Sport with Wagner Murray; "arches
 * that connect column supports on the upper deck"; light domes over the main
 * entrances; boards 200 x 56 ft since 2014. A renovation is approved to start
 * in 2026; no open photo shows any of it, so the model shows July 2025.
 *
 * Photos (Wikimedia Commons)
 * - Quintin Soloviev, "Aerial view of Bank of America Stadium in Charlotte"
 *   and "Bank of America Stadium in 2025" (CC BY 4.0, 31 July 2025): the south
 *   end, gates, domes, canopies, trusses, seat colours, suites on the north
 *   field wall. The club tier is silver along the sidelines and round the
 *   corners, blue behind both ends. No lettering or pattern in the seats.
 * - Carlos.dkfi, "Bank of america stadium 2023" (CC0, dated February 2024):
 *   the north end, arcade, facade, stair block, the board's back; domes blue
 *   at night.
 * - Capt. Wayne Capps, "Bank of America Stadium" (public domain, 2006): the
 *   south gate's arched window, before the boards of today.
 * - HangingCurve, "BofACLTFCConfig" (CC BY-SA 4.0, 2022) and "BofAStadium2015"
 *   (CC BY-SA 4.0); redlegsfan21, "Bank of America Stadium (16144560926)"
 *   (CC BY-SA 2.0, 2012): the bowl; no seat lettering then either.
 * - Ken Lund, "Bank of America Stadium, Charlotte, North Carolina"
 *   (47490942382, 47543695591; CC BY-SA 2.0): the podium from the street.
 * - City Dweller 2, "Bank of America Stadium Skyline View February 2024"
 *   (CC BY-SA 4.0); B. J. Gardner, "2021 Duke's Mayo Bowl stadium skyline"
 *   (CC0): lamp bars.
 *
 * Estimated: the dark openings under the podium's windows, the number of bars
 * in all windows, the gates below the bridge (photographed from above and far
 * off only), the east and west gate halls after the south one, the open
 * stairs' landings, the canopies' posts, the field suites' roofs, the
 * concourse's depth behind the arches. Simplified: 4, 2 and 9 steps for the
 * rows of the three tiers; the flag marks in blue and white, their red left
 * out for want of a seventh material. Left out: advertising and event banners
 * (towers, boards, gates), flags, roof machines beyond a few boxes, the
 * panther statues and the Sam Mills statue, which stand free some 10 m off.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import type { XY } from './dc-nationals-park'
import { Pen, strokes, type Pt } from './lettering'
import { Z, add, aisle, at, beam, blk, box, crs, cut, flight, glazed, lerp, loft, meet, on, plate, prism, quad, ringAt, skin, stBox, sub, uni, type P2, type St } from './bos-gillette-stadium'

// ---------------------------------------------------------------------------
// The bowl's measured rings: distance from the bowl's middle by the angle
// from the field's long axis in steps of 5 degrees, 0 = the ends, 90 = the
// sidelines. All four quadrants of the lidar share them.
const C: XY = [-0.25, 7.1]
const WALL = [59.9, 60.7, 61.3, 62.6, 64.3, 66.3, 67.2, 66.4, 62.2, 58, 54, 50.6, 47.8, 45.7, 44.25, 42.9, 42.25, 41.8, 41.75]
const CLUB = [78.5, 79, 79.8, 81.6, 84, 85.4, 85.6, 85, 83.8, 80.8, 77.4, 73.4, 69.9, 67.2, 64.3, 62.6, 61.6, 60.7, 60.5]
const DECK = [91.6, 92, 93, 95, 97, 98.2, 98.6, 98.1, 96.9, 94.75, 91.8, 88.25, 84.5, 81.1, 78.1, 76.1, 74.6, 73.9, 73.4]
const RIM = [113.5, 114, 115.2, 118.5, 122.2, 125, 127.6, 129.4, 129.8, 128.7, 126.8, 124, 120.3, 116.9, 114.1, 110.9, 109.3, 108.4, 107.8]
/** The twelve aisle lines of a quarter, end to sideline: at the upper deck's front and at its rim (NAIP). */
const LINES: [number, number, number, number][] = [
  [0, 91.6, 0, 113.5], [12.3, 91.8, 12.8, 113.6], [24.4, 92.2, 26.8, 114], [36.3, 92, 41.5, 113.4], [47.3, 88.6, 57, 110.5], [57, 83.6, 72, 104], [65, 76.8, 85.6, 93.6],
  [71, 66.4, 97, 78.6], [75, 53, 104.6, 61], [77.2, 39.6, 107.6, 43], [75.4, 26.4, 108.6, 27.4], [73.9, 13.1, 108, 13.3], [73.4, 0, 107.8, 0],
]
type Mark = { S: St; aisle: boolean; k: number }
const line = (k: number, f = 0): St => {
  const one = (i: number): number[] => {
    i = ((i % 48) + 48) % 48
    const q = Math.floor(i / 12), j = i % 12, l = LINES[q % 2 ? 12 - j : j], su = q < 2 ? 1 : -1, sv = q === 0 || q === 3 ? 1 : -1
    return [l[0] * su, l[1] * sv, ...((): XY => { const S = cut([0, 0], [(l[2] - l[0]) * su, (l[3] - l[1]) * sv]); return S.d })()]
  }
  const a = one(k), b = one(k + 1), m = a.map((x, i) => lerp(x, b[i], f)), S = cut([m[0], m[1]], [m[2], m[3]])
  return { p: on(S, meet(S, DECK)), d: S.d }
}

/** The bowl's solids are written from the field outwards and over the top; `loft` wants them the other way round. */
const over = (line: St[], prof: (S: St) => P2[], paint: (e: number, bay: number) => Part | null) => {
  const n = prof(line[0]).length
  loft(line, (S) => prof(S).reverse(), (e, bay) => paint((2 * n - 2 - e) % n, bay))
}
type Parts = Record<'seat' | 'conc' | 'silver' | 'char' | 'win' | 'dome', Part>
const RISE = 0.61, zU = (s: number) => 29.6 + RISE * (s - 10) // the rows of the upper deck
const ARC = 20.5 // the arcade stands this far behind the upper deck's front

// ---------------------------------------------------------------------------
// Letters of the bank's name, as centre lines in capital heights.
const GLYPH: Record<string, [number, (p: Pen) => void]> = {
  B: [0.66, (p) => p.moveTo([0.1, 0.5]).lineTo([0.1, 0.92]).lineTo([0.3, 0.92]).cubicTo([0.54, 0.92], [0.54, 0.54], [0.3, 0.52], 3).cubicTo([0.6, 0.52], [0.6, 0.08], [0.3, 0.08], 3).lineTo([0.1, 0.08]).lineTo([0.1, 0.5]).lineTo([0.3, 0.51])],
  a: [0.54, (p) => p.moveTo([0.1, 0.6]).cubicTo([0.2, 0.72], [0.41, 0.7], [0.41, 0.5], 3).lineTo([0.41, 0]).moveTo([0.41, 0.38]).cubicTo([0.02, 0.4], [0.02, 0.02], [0.24, 0.07], 3).lineTo([0.41, 0.18])],
  n: [0.56, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.7]).moveTo([0.1, 0.5]).cubicTo([0.2, 0.7], [0.44, 0.7], [0.44, 0.46], 3).lineTo([0.44, 0])],
  k: [0.54, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.42, 0.68]).lineTo([0.14, 0.36]).moveTo([0.2, 0.42]).lineTo([0.46, 0])],
  o: [0.56, (p) => p.moveTo([0.1, 0.35]).cubicTo([0.1, 0.74], [0.45, 0.74], [0.45, 0.35], 4).cubicTo([0.45, -0.04], [0.1, -0.04], [0.1, 0.35], 4)],
  f: [0.36, (p) => p.moveTo([0.34, 0.95]).cubicTo([0.18, 0.98], [0.14, 0.9], [0.14, 0.74], 3).lineTo([0.14, 0]).moveTo([0, 0.63]).lineTo([0.32, 0.63])],
  A: [0.76, (p) => p.moveTo([0.05, 0]).lineTo([0.36, 0.95]).lineTo([0.67, 0]).moveTo([0.17, 0.27]).lineTo([0.55, 0.27])],
  m: [0.86, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.7]).moveTo([0.1, 0.5]).cubicTo([0.18, 0.7], [0.42, 0.7], [0.42, 0.46], 3).lineTo([0.42, 0]).moveTo([0.42, 0.5]).cubicTo([0.5, 0.7], [0.74, 0.7], [0.74, 0.46], 3).lineTo([0.74, 0])],
  e: [0.54, (p) => p.moveTo([0.12, 0.36]).lineTo([0.43, 0.36]).cubicTo([0.43, 0.74], [0.1, 0.74], [0.1, 0.34], 3).cubicTo([0.1, 0], [0.32, 0], [0.43, 0.12], 3)],
  r: [0.38, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.7]).moveTo([0.1, 0.46]).lineTo([0.2, 0.62]).lineTo([0.35, 0.63])],
  i: [0.24, (p) => p.moveTo([0.11, 0]).lineTo([0.11, 0.68]).moveTo([0.11, 0.82]).lineTo([0.11, 0.98])],
  c: [0.48, (p) => p.moveTo([0.41, 0.57]).cubicTo([0.26, 0.76], [0.1, 0.62], [0.1, 0.35], 3).cubicTo([0.1, 0.06], [0.26, -0.04], [0.41, 0.12], 3)],
  S: [0.62, (p) => p.moveTo([0.52, 0.82]).cubicTo([0.36, 0.98], [0.08, 0.94], [0.1, 0.7], 3).cubicTo([0.14, 0.48], [0.52, 0.52], [0.52, 0.27], 3).cubicTo([0.48, 0], [0.18, 0.02], [0.08, 0.16], 3)],
  t: [0.36, (p) => p.moveTo([0.14, 0.9]).lineTo([0.14, 0.18]).lineTo([0.2, 0.07]).lineTo([0.33, 0.08]).moveTo([0.01, 0.63]).lineTo([0.32, 0.63])],
  d: [0.56, (p) => p.moveTo([0.43, 0]).lineTo([0.43, 1]).moveTo([0.43, 0.58]).cubicTo([0.24, 0.74], [0.1, 0.6], [0.1, 0.35], 3).cubicTo([0.1, 0.06], [0.24, -0.02], [0.43, 0.14], 3)],
  u: [0.56, (p) => p.moveTo([0.1, 0.68]).lineTo([0.1, 0.24]).cubicTo([0.1, 0], [0.34, 0], [0.44, 0.2], 3).moveTo([0.44, 0.68]).lineTo([0.44, 0])],
  ' ': [0.22, () => {}],
}
function word(t: string, coarse = false): { paths: Pt[][]; w: number } {
  const pen = new Pen()
  let x = 0
  for (const c of t) { const g = new Pen(); GLYPH[c][1](g); pen.add(g, x); x += GLYPH[c][0] }
  return { paths: coarse ? pen.paths.map((p) => p.filter((_, i) => p.length < 4 || i === p.length - 1 || i % 2 === 0)) : pen.paths, w: x }
}
/** The bank's flag mark: a rhombus of furrows, its near ones blue. Unit height, centred. */
const FLAG: [Pt[], 0 | 1][] = [
  [[[-0.86, 0.02], [-0.58, 0.26], [-0.47, 0.2], [-0.74, -0.05]], 0], [[[-0.65, -0.12], [-0.38, 0.14], [-0.26, 0.08], [-0.52, -0.2]], 0],
  [[[-0.44, 0.36], [-0.2, 0.5], [0.12, 0.31], [-0.1, 0.16]], 1],
  [[[-0.42, -0.27], [-0.02, 0.08], [0.24, 0.28], [0.42, 0.18], [0.12, -0.04], [-0.24, -0.4]], 1], [[[-0.14, -0.47], [0.22, -0.12], [0.52, 0.12], [0.78, -0.02], [0.44, -0.24], [0.12, -0.5]], 1],
]

export function build(detail: boolean): Parts {
  const g: Parts = { seat: new Part(), conc: new Part(), silver: new Part(), char: new Part(), win: new Part(), dome: new Part() }
  const D = detail
  const marks: Mark[] = []
  for (let k = 0; k < 48; k++) {
    marks.push({ S: line(k), aisle: true, k })
    const j = k % 12, bend = (k % 24 < 12 ? j : 11 - j)
    if (D && bend >= 5 && bend <= 8) marks.push({ S: line(k, 0.5), aisle: false, k })
  }
  const round = [...marks, marks[0]], ring = round.map((m) => m.S), posts = marks.filter((m) => m.aisle)
  const W = (S: St) => meet(S, WALL), B = (S: St) => meet(S, CLUB), R = (S: St) => meet(S, RIM)
  const deg = (S: St) => (Math.atan2(Math.abs(S.p[0]), Math.abs(S.p[1])) * 180) / Math.PI

  // --- the lower bowl: field stand, walkway, club stand --------------------
  const nl = D ? 4 : 1, nc = D ? 2 : 1, nu = D ? 9 : 1
  const e1 = nl > 1 ? 2 * nl : 1, e2 = nc > 1 ? 2 * nc : 1, e3 = nu > 1 ? 2 * nu : 1
  const bowl = D ? round : round.filter((m) => m.k % 2 === 0), mid2 = (i: number) => (deg(bowl[i].S) + deg(bowl[i + 1].S)) / 2, end = D ? 1.9 : 1.8
  over(bowl.map((m) => m.S), (S) => {
    const w = W(S), b = B(S)
    return [[w, 0], [w, 2.6], ...flight(w + 0.4, 2.6, b - 2.1, 7.4, nl), [b, 7.4], [b, 9.3], ...flight(b + 0.4, 9.3, end, 12.9, nc), [end, 0]]
  }, (e, bay) => (e === 0 ? g.char : e === 1 ? g.conc : e < 2 + e1 ? g.seat : e < 5 + e1 ? g.conc : e < 5 + e1 + e2 ? (mid2(bay) < 29.5 ? g.seat : g.silver) : null))
  for (const { S, k } of posts) if (D || k % 4 === 0) { const w = W(S), b = B(S); aisle(g.conc, S, w + 0.4, 2.6, b - 2.1, 7.4, nl); aisle(g.conc, S, b + 0.4, 9.3, end, 12.9, nc) }
  // the ways out through the club stand, at every second aisle
  if (D) for (const { S, k } of posts) if (k % 2 === 0) {
    const b = B(S), z = (s: number) => 9.3 + (3.6 * (s - b - 0.4)) / (1.5 - b)
    stBox(g.conc, S, b + 2.2, b + 6, z(b + 1.6), 11.5, 2.8, 2.2, [4])
    stBox(g.char, S, b + 1.95, b + 5.4, z(b + 1.6), 11.65, 2.2, 2.2, [4])
  }
  // the field-level suites at the north end: dark flat roofs over pale seats
  for (const [a, b] of [[-27.75, -10.25], [-8.25, 7.25], [9.75, 27.25]]) {
    blk(g.char, a, b, 65.6, D ? 69.3 : 69.6, D ? 6.15 : 4, 6.55, D ? [] : [4])
    if (D) blk(g.char, a, b, 68.2, 69.25, 2.4, 6.15, [4, 5])
    if (D) { blk(g.silver, a, b, 61.2, 65.2, 2.4, 3.5, [4]); for (const u of [a + 0.4, (a + b) / 2 + 2, b - 0.4]) blk(g.char, u - 0.12, u + 0.12, 65.7, 65.94, 2.5, 6.2, [4, 5]) }
  }

  // --- the upper deck, the suites under its front, the shadowed concourse --
  const BACK = ARC - 0.95 // the low model's arches stand right before their dark back
  const soffit = (S: St) => { const r = R(S); return { r, top: zU(r) + 1.3, low: Math.max(34.3, zU(r) - 1.5) } }
  const nsf = 1, e4 = nsf > 1 ? 2 * nsf : 1
  over(ring, (S) => {
    const { r, top, low } = soffit(S)
    const under = flight(19.75, 33.9, r - 0.4, low, nsf)
    return D ? [[1.6, 12.6], [1.6, 17.3], [1.35, 17.3], [1.35, 18.8], [1.6, 18.8], [1.6, 22], [0, 22], [0, 24.4], [0.4, 24.4], [0.4, 24], [2.6, 24], ...flight(2.6, 25.1, r - 0.6, zU(r - 0.6), nu), [r - 0.6, top], [r, top], [r, low], ...under.reverse(), [14, 30.2], [14, 27], [14, 23.9]]
      : [[0, 11.8], [0, 22], [0, 24.2], [2.6, 25.1], [r - 0.6, zU(r - 0.6)], [r - 0.6, top], [r, top], [r, low], [BACK, 33.9], [BACK, 23.9]]
  }, D ? (f) => { const e = f - 4; return f === 0 || f === 4 ? g.win : e < 3 ? g.char : e < 7 ? g.conc : e < 7 + e3 ? g.seat : e < 11 + e3 + e4 ? g.conc : e < 13 + e3 + e4 ? g.char : e === 13 + e3 + e4 ? g.silver : null }
    : (e) => (e === 0 ? g.win : e === 1 ? g.char : e === 2 ? g.conc : e === 3 ? g.seat : e < 8 ? g.conc : e === 8 ? g.char : null))
  for (const { S, k } of posts) if (D || k % 3 === 0) {
    const e = R(S) - 0.6, f = D ? 1 / nu : 0 // the stair mouth takes the first step
    aisle(g.conc, S, lerp(2.6, e, f), lerp(25.1, zU(e), f), e, zU(e), D ? nu - 1 : 1, 1.2, 0.6)
  }
  if (D) {
    for (const { S } of posts) stBox(g.conc, S, 1.3, 1.75, 12.7, 22.1, 0.3, 0, [1, 4, 5])
    for (const { S } of posts) { // stair mouths behind the walkway
      const e = lerp(2.6, R(S) - 0.6, 1 / nu), z = lerp(25.1, zU(R(S) - 0.6), 1 / nu)
      stBox(g.char, S, 2.45, e, 24, z + 0.1, 2.3, 0, [1, 4])
      for (const o of [-1, 1]) stBox(g.conc, S, 2.3, e + 0.3, 24, z + 0.85, 0.32, o * 1.31, [4])
    }
  }
  // the camera booth on the west rim
  blk(g.silver, -107.7, -102.9, -8.6, 6.6, 42.6, 47.8)

  // --- the arcade: round arches between piers, ribs up the raked soffit ----
  const NA = D ? 6 : 4
  // the arcade's head runs a little way up into the raked soffit
  const head = (S: St, s: number) => { const { r, low } = soffit(S), r0 = D ? 19.75 : BACK, r1 = D ? r - 0.4 : r; return 34.15 + (low - 33.9) * Math.max(0, (s - r0) / (r1 - r0)) }
  posts.forEach(({ S }, i) => {
    const T = posts[(i + 1) % posts.length].S
    const L = Math.hypot(...sub(at(T, [ARC, 0]), at(S, [ARC, 0]))), hw = 0.85
    const P = (x: number, z: number, s: number): V3 => { const a = on(S, s), b = on(T, s); return [lerp(a[0], b[0], x / L), lerp(a[1], b[1], x / L), z] }
    const out: V3 = [S.d[0] + T.d[0], S.d[1] + T.d[1], 0], back: V3 = [-out[0], -out[1], 0], half = L / 2 - hw
    const arc = Array.from({ length: NA + 1 }, (_, j): P2 => { const w = Math.PI * (1 - j / NA); return [L / 2 + Math.cos(w) * half, 30 + 2.75 * Math.sin(w)] })
    for (let j = 0; j < NA; j++) {
      const [a, b] = [arc[j], arc[j + 1]]
      for (const [s, n] of (D ? [[ARC, out], [ARC - 1, back]] : [[ARC, out]]) as [number, V3][]) quad(g.conc, P(a[0], a[1], s), P(b[0], b[1], s), P(b[0], lerp(head(S, s), head(T, s), b[0] / L), s), P(a[0], lerp(head(S, s), head(T, s), a[0] / L), s), n)
      quad(g.conc, P(a[0], a[1], ARC), P(b[0], b[1], ARC), P(b[0], b[1], ARC - 1), P(a[0], a[1], ARC - 1), [0, 0, -1])
    }
    const r = R(S), { top, low } = soffit(S)
    stBox(g.conc, S, ARC - 1.15, ARC + 0.2, 24, head(S, ARC + 0.2), 2 * hw + 0.1, 0, D ? [4, 5] : [0, 4, 5])
    // the raking rib, its head on the rim, and the light mast on it
    if (D) beam(g.conc, at(S, [ARC - 0.6, 33.4]), at(S, [r + 0.35, low - 0.2]), 0.9, 1.7, [0])
    if (D) {
      if (Math.abs(S.p[1]) < 88 || Math.abs(S.p[0]) > 40) {
        stBox(g.conc, S, r + 0.02, r + 0.3, low + 0.3, top + 7.4, 0.28)
      }
    }
  })

  // --- everything outside stands in the placement's own frame ---------------
  const mv = (q: XY[]): XY[] => q.map(([x, y]) => [x - C[0], y - C[1]])
  // the concourse deck round the whole bowl, its wall open to the north
  const edge = (S: St) => { const a = deg(S), r = R(S); return S.p[1] > 0 && a < 24 ? r + 0.9 : r - 1.6 }
  loft(D ? ring : bowl.map((m) => m.S), (S) => [[13.8, 0], [edge(S), 0], [edge(S), 24], [D ? 13.8 : BACK - 0.2, 24]], (e) => (e === 1 ? g.silver : e === 2 ? g.conc : null))
  const E = (q: XY[]): XY[] => q.map(([x, y]) => [-x - 0.5, y]) // west to east about the bowl's axis
  const wN: XY[] = [[-106, 38.2], [-105.1, 62.2], [-101.7, 77.9], [-96.2, 91.2], [-102.7, 94.1], [-107.5, 82.4], [-112.6, 62], [-114.6, 37.9]]
  const wS: XY[] = [[-105.6, -22.3], [-104.8, -42.3], [-102, -60.2], [-96.5, -74.1], [-106.1, -71.3], [-114, -75.4], [-120.9, -50.3], [-122.1, -30.6], [-114.4, -30.4], [-114.4, -22.3]]
  const sW: XY[] = [[-74.5, -96.5], [-80.7, -104.7], [-75.5, -108.3], [-80.1, -115.3], [-71.1, -121.7], [-54, -128.7], [-42.4, -131.2], [-34.9, -126.2], [-30.6, -126.2], [-30.6, -104], [-50.4, -105]]
  for (const q of [wN, wS, sW]) for (const p of [q, E(q)]) prism(mv(p), 0, 24.15, g.silver, g.conc)
  prism(mv([[-31, -104], [-31, -116], [31, -116], [31, -104]]), 0, 24.15, g.silver, g.conc)
  // blocks a storey higher under white roofs
  const nW: XY[] = [[-46.3, 121], [-59.2, 118.5], [-72.3, 113.5], [-90, 98], [-91, 99.3], [-85.1, 107], [-74.4, 116.9], [-63.6, 124.7], [-48, 129.9]]
  const nE: XY[] = [[61.1, 118.5], [74.6, 112.4], [87.6, 102], [88.4, 103.4], [76.4, 115.8], [63.6, 124.6]]
  const cW: XY[] = [[-96.5, -74.1], [-103.1, -77.5], [-94.2, -91.5], [-80.7, -104.7], [-74.5, -96.5], [-87.2, -87.4]]
  for (const q of [nW, nE, cW, E(cW)]) { prism(mv(q), 0, 27.5, g.silver, g.conc) }
  prism(mv([[46, 121], [47.6, 130], [63.6, 124.7], [61, 118.6]]), 0, 24.15, g.silver, g.conc)

  // the facade: black piers between bays of dark glass in two tiers
  const facade = (chain: XY[], top: number, z0 = 0, glassTop = 24) => {
    const q = mv(chain), up = D ? 0.5 : -0.2, pier = (p: XY, n: XY) => { const e: V3 = [n[1], -n[0], 0], N: V3 = [n[0], n[1], 0]; box(g.char, [p[0] + n[0] * 0.45, p[1] + n[1] * 0.45, (z0 + top + up) / 2], e, N, Z, [0.65, 0.75, (top + up - z0) / 2], D || glassTop > 26 ? [4] : [2, 4]) }
    for (let i = 0; i + 1 < q.length; i++) {
      const a = q[i], b = q[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(l / 8.85)), e: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      let n: XY = [e[1], -e[0]]
      if (n[0] * (a[0] + b[0]) + n[1] * (a[1] + b[1]) < 0) n = [-n[0], -n[1]]
      for (let j = 0; j < m; j++) {
        const at2 = (t: number): XY => [a[0] + e[0] * t, a[1] + e[1] * t], x0 = (l * j) / m, x1 = (l * (j + 1)) / m
        if (D || j === 0) pier(at2(j || i ? x0 : 0.7), n)
        const c = at2((x0 + x1) / 2), U: V3 = [e[0], e[1], 0], N: V3 = [n[0], n[1], 0], w = (x1 - x0) / 2 - 0.9
        if (D) {
          // the glass runs from pier to pier, its bars' ends hidden in them
          const G = (t: number, z: number): V3 => [...at2((x0 + x1) / 2 + t * (w + 0.35)), z].map((v, k) => v + N[k] * 0.1) as V3, B = (t: number, z: number): V3 => add(G(t, z), N, 0.02)
          quad(g.win, G(-1, 13.2), G(1, 13.2), G(1, glassTop), G(-1, glassTop), N)
          for (let k = 0; k <= 4; k++) { const z = lerp(13.2, glassTop, k / 4); box(g.silver, add(B(0, z), N, 0.02), U, N, Z, [w + 0.35, 0.14, k % 4 ? 0.1 : 0.16], [0, 1, 2]) }
          for (const t of [-0.34, 0.34]) box(g.silver, B(t, (13.2 + glassTop) / 2), U, N, Z, [0.1, 0.11, (glassTop - 13.2) / 2], [2, 4, 5])
          for (const [du, z] of [[0, lerp(13.2, glassTop, 0.5)]]) box(g.conc, [c[0] + e[0] * w * du + n[0] * 0.3, c[1] + e[1] * w * du + n[1] * 0.3, z], U, N, Z, [0.6, 0.12, 0.6], [2])
          if (top > 27) box(g.win, [c[0] + n[0] * 0.05, c[1] + n[1] * 0.05, 25.9], U, N, Z, [0.5, 0.1, 0.8], [2])
          box(g.char, [c[0], c[1], 9.3], U, N, Z, [w - 0.3, 0.12, 1.5], [2])
        } else if (j === 0) { const q0 = at2(0.9), q1 = at2(l - 0.9), d = at2(l / 2); box(g.win, [d[0], d[1], (13.2 + glassTop) / 2], U, N, Z, [Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) / 2, 0.15, (glassTop - 13.2) / 2], glassTop > 26 ? [] : [2]) }
      }
      // under the canopies the glazed wall stands above the deck
      if (D && glassTop > 26) { const c: XY = [(a[0] + b[0]) / 2 - n[0] * 0.21, (a[1] + b[1]) / 2 - n[1] * 0.21]; box(g.silver, [c[0], c[1], (24 + top) / 2], [e[0], e[1], 0], [n[0], n[1], 0], Z, [l / 2, 0.2, (top - 24) / 2], [4]) }
      if (i === q.length - 2) pier([b[0] - e[0] * 0.7, b[1] - e[1] * 0.7], n)
    }
  }
  facade([[-91, 99.3], [-85.1, 107], [-74.4, 116.9], [-63.6, 124.7], [-48.6, 129.7]], 27.5, 0, 23.6)
  facade([[88.4, 103.4], [76.4, 115.8], [63.6, 124.6]], 27.5, 0, 23.6)
  for (const m of [(q: XY[]) => q, E]) {
    facade(m([[-102.9, 93.6], [-107.5, 82.4], [-112.6, 62], [-114.5, 39.4]]), 24.15, 0, 23.4)
    facade(m([[-122.1, -31], [-120.9, -50.3], [-114.3, -74.4]]), 28.4, 0, 28)
    facade(m([[-102.8, -78], [-94.2, -91.5], [-81.2, -104.2]]), 27.5, 0, 23.6)
    facade(m([[-79.4, -115.8], [-71.1, -121.7], [-54, -128.7], [-43, -131.1]]), 28.4, 0, 28)
  }

  // --- the vaulted silver canopies ------------------------------------------
  const vault = (inn: XY[], out: XY[]) => {
    const I = mv(inn), O = mv(out), n = I.length, f = D ? [0, 0.2, 0.4, 0.6, 0.8, 1] : [0, 0.5, 1], h = (t: number) => 29.9 + 2.2 * t * (1 - t) - 0.5 * t * t
    const P = (i: number, t: number, dz: number): V3 => { const q: XY = [lerp(I[i][0], O[i][0], t), lerp(I[i][1], O[i][1], t)]; return [q[0], q[1], h(t) + dz] }
    for (let i = 0; i + 1 < n; i++) {
      for (let j = 0; j + 1 < f.length; j++) for (const [dz, z] of [[0, 1], [-0.45, -1]]) quad(g.silver, P(i, f[j], dz), P(i + 1, f[j], dz), P(i + 1, f[j + 1], dz), P(i, f[j + 1], dz), [0, 0, z])
      for (const t of [0, 1]) { const a = P(i, t, 0), b = P(i, 1 - t, 0); quad(g.silver, P(i, t, -0.45), P(i + 1, t, -0.45), P(i + 1, t, 0), P(i, t, 0), sub(a, b));  }
    }
    for (const [i, k] of [[0, 1], [n - 1, n - 2]]) for (let j = 0; j + 1 < f.length; j++) quad(g.silver, P(i, f[j], -0.45), P(i, f[j + 1], -0.45), P(i, f[j + 1], 0), P(i, f[j], 0), sub(P(i, 0.5, 0), P(k, 0.5, 0)))
    if (D) for (let i = 0; i + 1 < n; i++) for (const t of [0.5]) { // standing seams
      const Q = (u: number, dz: number): V3 => add(P(i, u, dz), sub(P(i + 1, u, dz), P(i, u, dz)), t)
      for (let j = 0; j + 1 < f.length; j++) beam(g.silver, Q(f[j], 0), Q(f[j + 1], 0), 0.34, 0.24, j && j + 2 < f.length ? [0, 1, 4] : j ? [0, 4] : [1, 4])
    }
    // posts inside, piers' heads and glass outside
    for (let i = 0; i < n; i++) {
      const k = i === 0 ? 0.03 : i === n - 1 ? -0.03 : 0, j = k < 0 ? i - 1 : Math.min(n - 1, i + 1)
      for (const t of D ? [0.08] : i % 3 ? [] : [0.08]) { const a = P(i, t, 0), b = P(j, t, 0), q = add(a, sub(b, a), Math.abs(k)); blk(g.char, q[0] - 0.3, q[0] + 0.3, q[1] - 0.3, q[1] + 0.3, 24.05, h(t) - 0.3, [4, 5]) }
    }
  }
  const vW: [XY[], XY[]] = [[[-113.6, -30.4], [-112.5, -46.3], [-109.5, -60.4], [-105.7, -71.3]], [[-123.2, -30.4], [-122, -50], [-119.2, -63.5], [-114.8, -76]]]
  const vS: [XY[], XY[]] = [[[-75.2, -107.4], [-65.6, -113.4], [-53.4, -118.2], [-41.6, -121]], [[-81, -116.2], [-71, -123], [-56, -129.4], [-42.6, -132.3]]]
  for (const [a, b] of [vW, vS]) { vault(a, b); vault(E(a), E(b)) }

  // --- six black towers under glass domes, and the gate halls between ------
  const tower = (x: number, y: number) => {
    const u = x - C[0], v = y - C[1], NS = D ? 12 : 8
    blk(g.char, u - 7.4, u + 7.4, v - 7.4, v + 7.4, 0, D ? 30.2 : 32.4, [4])
    // the parapet's stepped corners round the drum
    const oct: XY[] = [[4.4, -7.2], [4.4, -4.9], [7.2, -4.4], [7.2, 4.4], [4.4, 4.9], [4.4, 7.2], [-4.4, 7.2], [-4.4, 4.9], [-7.2, 4.4], [-7.2, -4.4], [-4.4, -4.9], [-4.4, -7.2]]
    if (D) prism(oct.map(([a, b]) => [u + a, v + b]), 30.1, 33, g.char, g.conc)
    const c = (r: number, z: number): V3[] => Array.from({ length: NS }, (_, i) => { const w = (2 * Math.PI * (i + 0.5)) / NS; return [u + r * Math.cos(w), v + r * Math.sin(w), z] })
    const rings: [number, number][] = D ? [[6.5, 32.9], [6.6, 36.2], [4.9, 37.6], [2.6, 38.5], [0.9, 38.8]] : [[6.5, 32.3], [6.6, 36.2], [2.6, 38.6]]
    for (let k = 0; k + 1 < rings.length; k++) skin(c(...rings[k]), c(...rings[k + 1]), () => g.dome, k + 2 === rings.length ? g.conc : null, null)
    if (D) {
      // the eaves ring, mitred and let into the glass
      const e = [c(6.4, 35.95), c(6.85, 35.95), c(6.85, 36.33), c(6.35, 36.33)]
      for (let i = 0; i < NS; i++) {
        const j = (i + 1) % NS, w = (2 * Math.PI * (i + 1)) / NS
        ;([[0, -1, 0], [1, 0, 1], [2, 1, 0]] as const).forEach(([k, up, out]) => quad(g.silver, e[k][i], e[k][j], e[k + 1][j], e[k + 1][i], [out * Math.cos(w), out * Math.sin(w), up]))
      }
      for (let k = 0; k < 4; k++) { const a = c(...rings[k]), b = c(...rings[k + 1]); if (k && k < 3) for (let i = 0; i < NS; i++) beam(g.silver, add(a[i], Z, 0.04), add(b[i], Z, 0.04), 0.16, 0.2, k > 1 ? [0, 4] : [0, 1, 4]) }
    }
  }
  for (const [x, y] of [[-113.6, 31.3], [-113.4, -14.9], [113.6, 31.8], [113.6, -14.6], [-23.2, -123.4], [23.2, -123.4]]) tower(x, y)
  /** A gate hall: c the middle of its front in plan, o outwards; half length hl, depth back to the flat roof. */
  const gate = (cx: number, cy: number, o: XY, hl: number, back: number) => {
    const c: XY = [cx - C[0], cy - C[1]], r: V3 = [-o[1], o[0], 0], N: V3 = [o[0], o[1], 0], n = D ? 10 : 4
    const P = (x: number, z: number, w: number): V3 => [c[0] + r[0] * x + o[0] * w, c[1] + r[1] * x + o[1] * w, z]
    const rise = (x: number, a: number, b: number, l: number) => a + (b - a) * (1 - (x / l) ** 2)
    // the arched roof with its front edge, over a black portal
    for (let i = 0; i < n; i++) {
      const x0 = -hl + (2 * hl * i) / n, x1 = -hl + (2 * hl * (i + 1)) / n, zt = (x: number) => rise(x, 29.2, 31.6, hl)
      quad(g.conc, P(x0, zt(x0), 0.3), P(x1, zt(x1), 0.3), P(x1, zt(x1), -6.4), P(x0, zt(x0), -6.4), Z)
      quad(g.conc, P(x0, zt(x0) - 0.7, 0.3), P(x1, zt(x1) - 0.7, 0.3), P(x1, zt(x1), 0.3), P(x0, zt(x0), 0.3), N)
      quad(g.conc, P(x0, zt(x0) - 0.7, 0.3), P(x1, zt(x1) - 0.7, 0.3), P(x1, zt(x1) - 0.7, -0.4), P(x0, zt(x0) - 0.7, -0.4), [0, 0, -1])
      quad(g.conc, P(x0, 27, -6.4), P(x1, 27, -6.4), P(x1, zt(x1), -6.4), P(x0, zt(x0), -6.4), [-N[0], -N[1], 0])
      // the portal's lintel follows the roof; the glass stands behind it
      const xl = hl - 2
      const X0 = -xl + (2 * xl * i) / n, X1 = -xl + (2 * xl * (i + 1)) / n
      const lin = (x: number) => rise(x, 22, 28.2, xl)
      quad(g.char, P(X0, lin(X0), -0.4), P(X1, lin(X1), -0.4), P(X1, zt(X1) - 0.6, -0.4), P(X0, zt(X0) - 0.6, -0.4), N)
      quad(g.char, P(X0, lin(X0), -0.4), P(X1, lin(X1), -0.4), P(X1, lin(X1), -2), P(X0, lin(X0), -2), [0, 0, -1])
      quad(g.win, P(X0, 12.4, -2), P(X1, 12.4, -2), P(X1, lin(X1) + 0.1, -2), P(X0, lin(X0) + 0.1, -2), N)
      if (D) {
        beam(g.silver, P(X0 || 0, 12.6, -1.95), P(X0 || 0, lin(X0) + 0.05, -1.95), 0.22, 0.22, [0, 1])
        const a = (x: number, w: number): V3 => P(x, zt(x) + 0.12, w)
        if (i && i < n - 1) for (const w of [-1.1, -2.9, -4.7]) quad(g.char, a(x0 + 0.12, w + 0.8), a(x1 - 0.12, w + 0.8), a(x1 - 0.12, w - 0.8), a(x0 + 0.12, w - 0.8), Z)
      }
    }
    for (const s of [-1, 1]) { // jambs, their inner cheeks
      const e: V3 = [r[0] * s, r[1] * s, 0]
      quad(g.conc, P(s * hl, 28.5, 0.3), P(s * hl, 28.5, -6.4), P(s * hl, 29.2, -6.4), P(s * hl, 29.2, 0.3), e)
      box(g.char, P(s * (hl - 1), 14.6, -1.2), e, N, Z, [1, 0.8, 14.6], [1, 4])
    }
    if (D) for (const z of [15, 17.6, 20.2, 22.8, 25.4]) { const xl = hl - 2, x = z <= 22 ? xl : xl * Math.sqrt(1 - (z - 22) / 6.2); beam(g.silver, P(-x, z, -1.95), P(x, z, -1.95), 0.2, 0.2, [0, 1]) }
    // the grey bridge over the gate, its two black posts, the dark way in
    box(g.silver, P(0, 11.4, -1.1), r, N, Z, [hl - 2, 1, 1.1])
    for (const x of [-hl * 0.36, hl * 0.36]) box(g.char, P(x, 6.9, -0.75), r, N, Z, [0.65, 1.1, 6.9], [4])
    quad(g.char, P(-hl, 0, -3.4), P(hl, 0, -3.4), P(hl, 12.5, -3.4), P(-hl, 12.5, -3.4), N)
    quad(g.char, P(-hl, 12.45, -3.4), P(hl, 12.45, -3.4), P(hl, 12.45, -2), P(-hl, 12.45, -2), [0, 0, -1])
    // the flat roof behind
    box(g.silver, [...((): XY => { const q = P(0, 0, -6.4 - back / 2); return [q[0], q[1]] })(), 13.8], r, N, Z, [hl, back / 2, 13.8], back < 10 ? [0, 1, 4, 5] : [4, 5])
    const q = (x: number, w: number) => P(x, 27.6, w)
    quad(g.conc, q(-hl, -6.35), q(hl, -6.35), q(hl, -6.4 - back), q(-hl, -6.4 - back), Z)
    if (D) for (const [x, w, a, b, h] of [[-4, -8.4, 1.5, 0.9, 1], [2.5, -9, 1, 1, 1.4], [6.5, -8.2, 1.2, 0.8, 0.9]]) box(g.silver, P(x, 27.6 + h / 2, w), r, N, Z, [a, b, h / 2], [4])
  }
  gate(-120.9, 8.2, [-1, 0], 15.9, 8.2)
  gate(120.9, 8.6, [1, 0], 15.8, 8.2)
  gate(0, -131.2, [0, -1], 15.9, 11)

  // --- the stair block in the middle of the north end -----------------------
  {
    const b = (x0: number, x1: number, y0: number, y1: number, z: number, side = g.silver) => prism(mv([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]), 0, z, side, g.conc)
    b(-9, 8.5, 120.5, 126.6, 27.7); prism(mv([[-9, 126.6], [8.5, 126.6], [8.5, 136], [3.6, 137], [-4.2, 137], [-9, 136]]), 0, 32.3, g.silver, g.conc)
    if (D) { b(-12.4, -9, 120.5, 135.4, 22.2); b(8.5, 11.8, 120.5, 135.4, 22.2) }
    b(-21, D ? -12.4 : -9, 120.5, 132.8, 27.6); b(D ? 11.8 : 8.5, 20.4, 120.5, 132.8, 27.6)
    const y = 137 - C[1], x = -0.3 - C[0]
    blk(g.dome, x - 0.9, x + 0.9, y - 0.05, y + 0.2, 13, 27, [2])
    if (D) for (let z = 14.4; z < 27; z += 1.6) blk(g.char, x - 0.95, x + 0.95, y + 0.1, y + 0.3, z - 0.07, z + 0.07, [2])
    if (D) glazed(g, g.silver, [x + 3.4, y], [x - 3.4, y], [0, 1], 1.4, 9.4, 5, 5, 0.26); else blk(g.win, x - 3.4, x + 3.4, y - 0.05, y + 0.2, 1.4, 9.4, [2])
    blk(g.silver, x - 3.9, x + 3.9, y - 0.1, y + 1.1, 10, 11.2, [2])
    // open stairs either side: dark slots with their landings
    if (D) for (const s of [-1, 1]) {
      const xs = x + s * 10.5, ys = 135.4 - C[1]
      blk(g.char, xs - 1.5, xs + 1.5, ys - 0.05, ys + 0.08, 2.2, 21.2, [2])
      for (let z = 4; z < 21; z += 3.4) blk(g.conc, xs - 1.65, xs + 1.65, ys - 0.05, ys + 0.75, z, z + 1, [2])
    }
  }
  // glazed bays of the bowl's own wall beside it, black piers between
  for (const s of [-1, 1]) {
    const L = (t: number): XY => { if (!D) { const a = line(s > 0 ? 2 : 46), b = line(s > 0 ? 4 : 44), p = on(a, edge(a)), q = on(b, edge(b)); return [lerp(p[0], q[0], (t - 2) / 2), lerp(p[1], q[1], (t - 2) / 2)] }
      const k = Math.floor(t), S = s > 0 ? line(k, t - k) : line(47 - k, 1 - (t - k)); return on(S, edge(S)) }
    const stops = [1.86, 2, 3, 3.3]
    for (let i = 1; i < 3; i++) {
      const p = L(stops[i]), q = L(stops[i + 1]), l = Math.hypot(q[0] - p[0], q[1] - p[1]), e: XY = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n: XY = [-e[1] * s, e[0] * s], M = (t: number): XY => [p[0] + e[0] * t, p[1] + e[1] * t]
      const m = i === 1 ? 2 : 1
      for (let j = 0; j < m; j++) {
        const a = M((l * j) / m + 0.8), b = M((l * (j + 1)) / m - (i === 2 ? 0 : 0.8)), c: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        if (D) glazed(g, g.silver, a, b, n, 13.2, 22.4, 4, 4, 0.26); else box(g.win, [c[0], c[1], 17.8], [e[0], e[1], 0], [n[0], n[1], 0], Z, [Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 0.15, 4.6], [2])
        const o = M((l * j) / m)
        box(g.char, [o[0] + n[0] * 0.3, o[1] + n[1] * 0.3, 12.2], [e[0], e[1], 0], [n[0], n[1], 0], Z, [0.6, 0.6, 12.2], [4])
      }
    }
  }
  // the open stairs between the blocks: dark slots with their landings
  const stairs = (p: XY, q: XY, z0: number, z1: number) => {
    const [a, b] = mv([p, q]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), e: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], c: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    let N: V3 = [e[1], -e[0], 0]
    if (N[0] * c[0] + N[1] * c[1] < 0) N = [-N[0], -N[1], 0]
    box(g.char, [c[0], c[1], (z0 + z1) / 2], e, N, Z, [l / 2 - 0.7, 0.1, (z1 - z0) / 2], [2])
    if (D) for (let z = z0 + 1.6; z < z1 - 1; z += 4.4) box(g.silver, [c[0] + N[0] * 0.35, c[1] + N[1] * 0.35, z + 0.55], e, N, Z, [l / 2 - 0.5, 0.45, 0.55], [2])
  }
  for (const m of [(q: XY): XY => q, (q: XY): XY => E([q])[0]]) {
    if (D) stairs(m([-42.4, -131.2]), m([-34.9, -126.2]), 7.5, 23)
    if (D) stairs(m([-96.2, 91.2]), m([-102.7, 94.1]), 3, 23)
    stairs(m([-114.4, -22.4]), m([-114.4, -30.3]), 7, 23)
  }

  // --- the two video boards under their arched trusses ----------------------
  const board = (sv: number, v0: number, v1: number) => {
    // x to the reader's right outside, w outwards from the back's face
    const o = sv > 0 ? -1 : 1, face = sv * v1, dep = v1 - v0
    const P = (x: number, z: number, w: number): V3 => [o * x, face + sv * w, z], N: V3 = [0, sv, 0], r: V3 = [o, 0, 0]
    const slab = (p: Part, x0: number, x1: number, z0: number, z1: number, w0: number, w1: number, open: number[] = []) => box(p, P((x0 + x1) / 2, (z0 + z1) / 2, (w0 + w1) / 2), r, N, Z, [(x1 - x0) / 2, (w1 - w0) / 2, (z1 - z0) / 2], open)
    slab(g.char, -31.3, 31.3, 37.8, 58.7, -dep, 0)
    for (const s of [-1, 1]) slab(g.char, Math.min(s * 31.2, s * 38.2), Math.max(s * 31.2, s * 38.2), 40.9, 58.6, -dep + 0.05, -0.05)
    slab(g.silver, -30.9, 30.9, 40.3, 58.4, -0.1, 0.12, [2])
    slab(g.win, -30.4, 30.4, 39.9, 57.2, -dep - 0.16, -dep + 0.1, [3])
    if (D) slab(g.conc, -38, 38, 58.55, 58.85, -dep + 0.3, -0.3, [4])
    if (D) {
      for (const s of [-1, 1]) slab(g.seat, s * 34.6 - 2.3, s * 34.6 + 2.3, 53.4, 57.9, -dep - 0.12, -dep + 0.2, [3])
      for (const x of [-30.7, 30.7]) slab(g.char, x - 0.25, x + 0.25, 39.4, 57.6, -dep - 0.3, -dep + 0.1, [3])
      for (const z of [39.6, 57.4]) slab(g.char, -30.45, 30.45, z - 0.22, z + 0.22, -dep - 0.3, -dep + 0.1, [0, 1, 3])
    }
    // legs down to the arcade's piers
    for (const k of D ? [-2, -1, 0, 1, 2] : []) { const S = line((sv > 0 ? 0 : 24) + k), s = R(S) + 0.1; stBox(g.conc, S, s - 0.6, s + 0.5, 34, 38.2, 1.1, 0, [5]) }
    // the open truss: two planes, chords, posts and diagonals
    const xs = D ? [-32.3, -26, -19.5, -13, -6.2, 0, 6.2, 13, 19.5, 26, 32.3] : [-32.3, -19.5, -6.2, 6.2, 19.5, 32.3], hz = (x: number) => (Math.abs(x) <= 6.2 ? 64.4 : 64.4 - 4.5 * ((Math.abs(x) - 6.2) / 26.1) ** 1.35)
    for (const w of D ? [-0.35, -dep + 0.35] : [-dep / 2]) {
      const t = D ? 0.34 : 0.8
      for (let i = 0; i + 1 < xs.length; i++) {
        beam(g.char, P(xs[i], hz(xs[i]), w), P(xs[i + 1], hz(xs[i + 1]), w), t + 0.1, t + 0.1, i && i + 2 < xs.length ? [0, 1] : i ? [0] : [1])
        if (D && w === -0.35) { const up = i % 2 ? [xs[i], xs[i + 1]] : [xs[i + 1], xs[i]]; beam(g.char, P(up[0], 59.2, w), P(up[1], hz(up[1]) - 0.1, w), 0.26, 0.26, [0, 1]) }
      }
      for (const [i, x] of xs.entries()) if (!D || w === -0.35 || i % 2 === 0) beam(g.char, P(x, 58.6, w), P(x, hz(x), w), t, t, i && i + 1 < xs.length ? [0, 1] : [0])
      if (D && w === -0.35) beam(g.char, P(-32.3, 59.3, w), P(32.3, 59.3, w), 0.3, 0.4)
    }
    if (D) for (const [i, x] of xs.entries()) if (i % 2 === 0) beam(g.char, P(x, hz(x), -0.35), P(x, hz(x), -dep + 0.35), 0.3, 0.3, [0, 1])
    // the stadium's name with the bank's mark on the back, the panther above
    const text = (t: string, h: number, len: number, x: number, z: number, w: number, p: Part, dir = 1) => {
      const { paths, w: tw } = word(t, h < 3), k = len / tw
      strokes(p, paths, { width: 0.165, depth: 0.2, place: (a, b, c) => P(dir * (x + (a - tw / 2) * k), z + b * h, w + dir * c) })
    }
    const flag = (x: number, z: number, h: number, w: number, dir: number) => { for (const [poly, c] of FLAG) plate(c ? g.conc : g.seat, poly.map(([a, b]) => [a, b] as Pt), (a, b, d) => P(dir * (x + a * h * 0.92), z + b * h, w + dir * d), 0, c ? 0.22 : 0.3, null) }
    if (D) {
      text('Bank of America', 3.9, 26.5, 0, 48.9, 0.1, g.seat); text('Stadium', 3.9, 13.6, 0, 43.4, 0.1, g.seat)
      flag(-18.6, 50.6, 5.6, 0.1, 1); flag(18.6, 50.6, 5.6, 0.1, 1)
      // on the truss towards the field
      slab(g.char, -13, 7.5, 59.6, 62.6, -dep - 0.1, -dep + 0.2)
      text('Bank of America', 2.1, 14.4, -2.2 + 5, 60, -dep - 0.08, g.conc, -1); flag(12 - 1.2, 61.1, 2.4, -dep - 0.08, -1)
    } else {
      slab(g.seat, -13.2, 13.2, 49.2, 52, 0, 0.24, [2]); slab(g.seat, -6.8, 6.8, 43.7, 46.5, 0, 0.24, [2])
      for (const x of [-18.6, 18.6]) plate(g.conc, [[-0.86, 0.02], [-0.2, 0.5], [0.78, -0.02], [0.12, -0.5]], (a, b, d) => P(x + a * 5.2, 50.6 + b * 5.6, 0.1 + d), 0, 0.2, null)
    }
    const px = ([a, b]: number[]): Pt => [(a - 735) * 0.041, 58.7 + (235 - b) * 0.0317]
    const head = (D ? [[585, 283], [612, 235], [650, 180], [700, 135], [690, 110], [715, 92], [760, 83], [810, 80], [865, 92], [862, 125], [880, 150], [850, 180], [832, 215], [830, 270], [812, 288], [822, 330], [770, 320], [715, 295], [660, 277], [610, 275]] : [[585, 283], [700, 135], [760, 83], [865, 92], [850, 180], [830, 270], [822, 330], [715, 295]]).map(px)
    const F = (a: number, b: number, w: number): V3 => P(a, b, w)
    plate(g.char, head, F, 0.14, 0.4, g.char)
    const mane: Pt[] = [[590, 278], [616, 238], [652, 184], [698, 142]].map(px)
    strokes(g.seat, D ? [mane, [[668, 272], [682, 240], [700, 212]].map(px), [[694, 112], [716, 97], [760, 88], [810, 86], [858, 96]].map(px), [[716, 190], [726, 222], [752, 240]].map(px), [[784, 246], [800, 280], [822, 262], [828, 214], [846, 178]].map(px), [[722, 150], [772, 156]].map(px)] : [mane], { width: 0.62, depth: 0.16, place: (a, b, c) => P(a, b, 0.5 + c), back: true })
    if (D) { plate(g.conc, [[788, 176], [824, 172], [818, 200], [812, 246], [796, 248], [800, 210]].map(px), F, 0.5, 0.2, null); plate(g.conc, [[764, 116], [790, 124], [770, 126]].map(px), F, 0.5, 0.2, null) }
  }
  board(1, 112.7, 118.3)
  board(-1, 111.1, 115.3)

  // --- the four corner lamp bars on their white arms ------------------------
  for (const su of [1, -1]) for (const sv of [1, -1]) {
    const m = (x: number, v: number, z: number): V3 => [su * x, sv * v, z], a = m(78, 80.4, 52.9), b = m(91, 44.4, 52.9), T = (t: number, z = 0): V3 => add(add(a, sub(b, a), t), Z, z)
    const inward = uni(crs(Z, sub(b, a))), f = inward[0] * -su > 0 ? inward : ([-inward[0], -inward[1], 0] as V3), dir = uni(sub(b, a))
    if (D) {
      for (const [w, z] of [[-0.8, -0.7], [0.8, -0.7], [-0.8, 0.8], [0.8, 0.8]]) beam(g.conc, add(T(0, z), f, w), add(T(1, z), f, w), 0.22, 0.22)
      for (let i = 0; i <= 6; i++) for (const w of [-0.8, 0.8]) beam(g.conc, add(T(i / 6, -0.7), f, w), add(T(i / 6, 0.8), f, w), 0.16, 0.16, [0, 1])
      box(g.conc, T(0.5, -0.72), dir, f, Z, [19, 0.75, 0.06])
      for (const z of [-0.2, 0.75]) { box(g.char, add(T(0.5, z), f, 1.05), dir, f, Z, [19, 0.2, 0.3]); for (let i = 0; i < 11; i++) box(g.dome, add(T((i + 0.5) / 11, z), f, 1.35), dir, f, Z, [1.05, 0.14, 0.22], [2]) }
    } else { box(g.char, T(0.5), dir, f, Z, [19.1, 0.8, 0.75]); box(g.dome, add(T(0.5, 0.1), f, 0.8), dir, f, Z, [18.6, 0.15, 0.55], [2]) }
    for (const [t, x, v] of [[0.14, 97.8, 82.9], [0.5, 105, 67.9], [0.84, 107.2, 53.9]]) {
      const S = cut([0, 0], [x, v]), rr = ringAt(RIM, [x, v]), base = on(S, rr + 0.35), k = m(base[0], base[1], 48.2), e = add(T(t, -0.55), f, 0.3)
      beam(g.conc, D ? k : m(base[0], base[1], 45), e, 0.9, 1.1); if (D) beam(g.conc, m(on(S, rr - 0.1)[0], on(S, rr - 0.1)[1], 43.4), k, 0.9, 0.9)
    }
  }
  return g
}

function materials(g: Parts) {
  return [
    { part: g.seat, material: finish('boa-seats', 0x5b96cc) },
    { part: g.conc, material: finish('boa-precast', 0xdcd8ce) },
    { part: g.silver, material: finish('boa-silver', 0xaeb1b4) },
    { part: g.char, material: finish('boa-charcoal', 0x3d4147) },
    { part: g.win, material: { ...windowVariant(2, 0x587082), name: 'window' } },
    { part: g.dome, material: finish('neon-boa-dome', 0xb4d9d0) },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = materials(build(detail))
    // the bowl's middle lies at C from the anchor
    for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] += C[0]; part.pos[i + 2] -= C[1] }
    let low = 1e9
    for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) low = Math.min(low, part.pos[i])
    if (low < -0.001) console.error('below the ground', low)
    const tris = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Bank of America Stadium', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 320, osm: 'relation/12346952', height: 64.6 })
    const out = `models/bank-of-america-stadium${detail ? '.detail' : ''}.glb`
    console.log(out, tris, 'triangles', glb.length, 'bytes', parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
    if (tris > (detail ? 40000 : 6500) || glb.length > (detail ? 1500000 : 250000)) console.error('OVER BUDGET')
    await Bun.write(new URL(`../${out}`, import.meta.url).pathname, glb)
  }
}
