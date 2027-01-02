/**
 * Steinwache, Dortmund: the cell block of the former police prison north of
 *   the main station, today a memorial. Plain white plaster on a red ground
 *   floor, a low gabled roof, rows of small barred cell windows and tall
 *   staircase glass in the west gable. Low and detail models. Uses the drawing
 *   kit exported by dortmund-opernhaus.ts.
 *
 * Frame while drawing: x along the block to the east, y to the yard, z up,
 *   metres, bearing 10.8. Origin 7.46073 E 51.51962 N. Heights are given above
 *   sea level and lowered by DATUM (74.3 m).
 *
 * Scope: OSM way/256207493 with its parts way/1526563862 (block) and
 *   way/1526563861 (narrow strip on the east). The house on the street,
 *   Steinstrasse 48 (way/59039945), and its low grey yard wing
 *   (way/1224928022), which touches the block on the north, are mapped as
 *   another building and left out, with the yard wall and its gate. The photos
 *   named "Steinstrasse 48" and "Ehemalige Steinwache, Gefaengnis" show that
 *   house and were not used.
 *
 * Sources
 *
 * - OpenStreetMap, ODbL: the ways named above.
 *
 * - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *   orthophoto, LoD2 solids. https://www.opengeodata.nrw.de/produkte/geobasis/
 *
 * - Wikimedia Commons photos:
 *
 *   Mahn und gedenkstätte steinwache dortmund.jpg — Tbachner (assumed), Public domain
 *     https://commons.wikimedia.org/wiki/File:Mahn_und_gedenkst%C3%A4tte_steinwache_dortmund.jpg
 *   Nordausgang Dortmund HBF.JPG — DortmunderWestfront, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Nordausgang_Dortmund_HBF.JPG
 *   SteinwacheDortmundEingang.jpg — Helfmann, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:SteinwacheDortmundEingang.jpg
 *
 * Look-only sources: none used.
 *
 * Measured: plan, eaves 87.75 m, ridge 90.0 m, ground 74.3 to 74.7 m; the two
 *   chimneys (tops 91.05 m), two vents, pale verges and the grid over the east
 *   strip (orthophoto).
 *
 * Read off photos (2006 and 2011, by perspective from the known eaves and
 *   corners, about 0.15 m): three rows of eight cell windows on the south
 *   side, two wide, four narrow, two middling; two pairs in each row of the
 *   west gable; three by three staircase lights; the small gable window; top
 *   of the red base at 78.9 m; sill and lintel strips; pipes; six openings in
 *   the red ground floor on the south side, their tops at 78.4 m.
 *
 * Estimated: lower ends of the ground-floor openings (behind hedges), number
 *   and place of those in the west side (one is clear in the 2009 photo,
 *   others are shadows behind trees), depths, number of bars. On the north
 *   side only the windows next to the low wing are visible in a photo; the
 *   rest repeats the south side.
 *
 * Not seen in any photo: the ground floor towards the yard, with the door for
 *   visitors, kept plain, its red colour carried round from the west side by
 *   assumption; the end wall towards the cinema; the building after 2011. No
 *   door is shown in the photos of the south and west sides and none is drawn.
 *
 * Party walls: the north wall steps back 0.6 m where the low wing meets it,
 *   and the east strip ends 0.6 m short of the cinema (way/31310843).
 *
 * Night: no night photo; the windows follow the catalog's default, nothing is
 *   floodlit.
 *
 * Ground: y = 0 is the lowest map terrain under the house.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { at, bar, block, box, face, panel, poly, reveal, wall, type Face, type Rect, type XY } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

// ===== Heights: metres above sea level, turned into model heights ===========
const DATUM = 74.3
const Z = (asl: number) => asl - DATUM
const BASE = Z(78.9), EAVE = Z(87.75), RIDGE = Z(90), SOF = Z(87.5)

// ===== Plan: x along the block to the east, y to the yard ====================
const X0 = -11.9, X1 = 11.1, Y0 = -5.7, Y1 = 6.6 // walls
const YR = 0.45, YS = -6, YN = 6.9 // ridge and eaves
const XP = 6.2, YP = 5.95 // set back beside the low wing of Steinstrasse 48
const SX = 13.5, SY0 = -4.95, SY1 = 5.45 // narrow strip towards the cinema
/** Height of the roof over a line across the block. */
const zr = (y: number) => (y < YR ? EAVE + ((RIDGE - EAVE) * (y - YS)) / (YR - YS) : EAVE + ((RIDGE - EAVE) * (YN - y)) / (YN - YR))

/** Three storeys of cells, bottom and top of the openings. */
const ROWS: [number, number][] = [[Z(86.2), Z(87.2)], [Z(83.3), Z(84.3)], [Z(80.4), Z(81.4)]]
/** Openings along the south side, from the west corner: middle and width. */
const SOUTH: [number, number][] = [[5.9, 1], [8.65, 1], [11.5, 0.64], [13.1, 0.64], [14.75, 0.64], [16.4, 0.64], [18.9, 0.8], [21.2, 0.8]]
/** Openings of the red ground floor on the south side: fewer, wider and deeper. */
const GROUND: [number, number][] = [[6, 1.05], [8.9, 1.05], [12.4, 1.4], [16.1, 0.95], [19.45, 0.8], [21.7, 0.8]]
/** The pairs either side of the staircase glass in the west gable. */
const PAIRS: [number, number][] = [[1.6, 3.1], [9.2, 10.7]]
const SLOTS = [5.17, 6.15, 7.13]

export function build(D: boolean) {
  const white = new Part(), red = new Part(), roof = new Part(), dark = new Part(), win = new Part()
  const south = face([X0, Y0], [X1, Y0]), west = face([X0, Y1], [X0, Y0]), north = face([XP, Y1], [X0, Y1]), nook = face([X1, YP], [XP, YP]), step = face([XP, YP], [XP, Y1])
  const DEP = 0.26

  /** A cell window: dark pane, fixed slats seen edge on at one side, bars in front. */
  const cell = (F: Face, r: Rect, p = white, far = false) => {
    panel(win, F, r, -DEP); reveal(p, F, r, -DEP, 0)
    if (!D) return
    const w = r.s1 - r.s0, h = r.z1 - r.z0
    // slats: five steps standing out of the jamb
    for (let i = 0; i < 5; i++) { const z = r.z0 + (h * (i + 0.45)) / 5; far ? box(p, F, r.s1 - 0.13, r.s1, z, z + 0.07, -DEP, -0.08, 'r') : box(p, F, r.s0, r.s0 + 0.13, z, z + 0.07, -DEP, -0.08, 'l') }
    const n = w > 0.9 ? 4 : w > 0.7 ? 3 : 2
    for (let i = 1; i <= n; i++) { const s = r.s0 + (far ? 0 : 0.13) + ((w - 0.13) * i) / (n + 1); box(dark, F, s - 0.015, s + 0.015, r.z0, r.z1, -0.16, -0.12, 'tbK') }
    box(dark, F, r.s0 + (far ? 0 : 0.13), r.s1 - (far ? 0.13 : 0), r.z0 + h * 0.45 - 0.015, r.z0 + h * 0.45 + 0.015, -DEP, -0.16, 'lr')
  }
  /** Sill and lintel strips over a run of openings. */
  const strips = (F: Face, s0: number, s1: number, z0: number, z1: number, lintel: boolean) => {
    box(white, F, s0, s1, z0 - 0.13, z0, 0, 0.1); if (lintel) box(white, F, s0, s1, z1 + 0.14, z1 + 0.27, 0, 0.1)
  }

  // ===== South side =====
  const row = (cols: [number, number][], z0: number, z1: number): Rect[] => cols.map(([c, w]: [number, number]) => ({ s0: c - w / 2, s1: c + w / 2, z0, z1 }))
  const sw = ROWS.map(([a, b]: [number, number]) => row(SOUTH, a, b))
  wall(white, south, 0, south.L, BASE, SOF, sw.flat())
  for (const r of sw.flat()) cell(south, r, white, true)
  ROWS.forEach(([a, b]: [number, number], i: number) => strips(south, SOUTH[0][0] - 0.62, SOUTH[7][0] + 0.52, a, b, i > 0))

  // ===== North side: the same rhythm as far as the low wing =====
  const NORTH = SOUTH.slice(0, 6).map(([c, w]: [number, number]): [number, number] => [north.L - c, w])
  const nw = ROWS.map(([a, b]: [number, number]) => row(NORTH, a, b))
  wall(white, north, 0, north.L, BASE, SOF, nw.flat())
  for (const r of nw.flat()) cell(north, r)
  ROWS.forEach(([a, b]: [number, number], i: number) => strips(north, NORTH[5][0] - 0.44, NORTH[0][0] + 0.62, a, b, i > 0))
  panel(white, nook, { s0: 0, s1: nook.L, z0: 0, z1: zr(YP) - 0.02 }, 0); panel(white, step, { s0: 0, s1: step.L, z0: BASE, z1: SOF }, 0)

  // ===== West gable: pairs of cell windows, tall staircase glass between =====
  const gw = ROWS.flatMap(([a, b]: [number, number]) => PAIRS.flat().map((c: number): Rect => ({ s0: c - 0.5, s1: c + 0.5, z0: a, z1: b })))
  const tiers: [number, number][] = [[Z(84.95), Z(87.2)], [Z(82), Z(84.6)], [Z(79.15), Z(81.7)]]
  const gl = tiers.flatMap(([a, b]: [number, number]) => SLOTS.map((c: number): Rect => ({ s0: c - 0.4, s1: c + 0.4, z0: a, z1: b })))
  wall(white, west, 0, west.L, BASE, SOF, [...gw, ...gl])
  for (const r of gw) cell(west, r)
  ROWS.forEach(([a, b]: [number, number], i: number) => { for (const [c, d] of PAIRS) strips(west, c - 0.62, d + 0.62, a, b, i > 0) })
  for (const r of gl) {
    panel(win, west, r, -0.3); reveal(white, west, r, -0.3, 0)
    if (!D) continue
    const w = (r.s1 - r.s0) / 3, n = 6
    for (const k of [1, 2]) box(dark, west, r.s0 + w * k - 0.022, r.s0 + w * k + 0.022, r.z0, r.z1, -0.3, -0.2, 'tb')
    for (let i = 1; i < n; i++) { const z = r.z0 + ((r.z1 - r.z0) * i) / n; box(dark, west, r.s0, r.s1, z - 0.022, z + 0.022, -0.3, -0.24, 'lr') }
  }
  // pediment with a small window
  poly(white, [[X0, Y0, SOF], [X0, Y1, SOF], [X0, Y1, zr(Y1) - 0.02], [X0, YR, RIDGE - 0.02], [X0, Y0, zr(Y0) - 0.02]], [-1, 0, 0])
  const at0: Rect = { s0: 6.15 - 0.4, s1: 6.15 + 0.4, z0: Z(88.45), z1: Z(89) }
  panel(win, west, at0, 0.06); box(white, west, at0.s0 - 0.1, at0.s1 + 0.1, at0.z0 - 0.1, at0.z0, 0, 0.12)
  box(white, west, at0.s0 - 0.1, at0.s0, at0.z0, at0.z1 + 0.08, 0, 0.12); box(white, west, at0.s1, at0.s1 + 0.1, at0.z0, at0.z1 + 0.08, 0, 0.12); box(white, west, at0.s0, at0.s1, at0.z1, at0.z1 + 0.08, 0, 0.12, 'lr')

  // ===== Eaves and gable mouldings =====
  // frieze strip under the eaves, all round
  const f0 = Z(87.34)
  box(white, south, -0.1, south.L, f0, f0 + 0.08, 0, 0.1); box(white, west, 0, west.L, f0, f0 + 0.08, 0, 0.1); box(white, north, 0, north.L + 0.1, f0, f0 + 0.08, 0, 0.1)
  // horizontal cornice across the gable
  box(white, west, -0.3, west.L + 0.3, SOF, EAVE, 0, 0.3)
  // soffits and gutters along the sides
  poly(white, [at([X0, YS], SOF), at([X1, YS], SOF), at([X1, Y0], SOF), at([X0, Y0], SOF)], [0, 0, -1]); poly(white, [at([X0, Y1], SOF), at([XP, Y1], SOF), at([XP, YN], SOF), at([X0, YN], SOF)], [0, 0, -1])
  const gs = face([X0, YS], [X1, YS]), gn = face([XP, YN], [X0, YN])
  panel(dark, gs, { s0: 0.45, s1: gs.L - 0.65, z0: SOF, z1: EAVE }, 0); panel(dark, gn, { s0: 0, s1: gn.L - 0.45, z0: SOF, z1: EAVE }, 0)
  poly(white, [[X1, YS, SOF], [X1, Y0, SOF], [X1, Y0, zr(Y0)], [X1, YS, EAVE]], [1, 0, 0])
  poly(white, [[XP, YP, zr(YP)], [XP, Y1, zr(Y1)], [XP, YN, EAVE], [XP, YN, SOF], [XP, Y1, SOF], [XP, YP, SOF]], [1, 0, 0])

  // ===== Roof =====
  poly(roof, [[X0, YS, EAVE], [X1, YS, EAVE], [X1, YR, RIDGE], [X0, YR, RIDGE]], [0, -0.3, 1])
  poly(roof, [[X0, YR, RIDGE], [XP, YR, RIDGE], [XP, YN, EAVE], [X0, YN, EAVE]], [0, 0.3, 1]); poly(roof, [[XP, YR, RIDGE], [X1, YR, RIDGE], [X1, YP, zr(YP)], [XP, YP, zr(YP)]], [0, 0.3, 1])
  if (D) box(roof, face([X0 + 0.45, YR - 0.12], [X1 - 0.65, YR - 0.12]), 0, X1 - X0 - 1.1, RIDGE - 0.06, RIDGE + 0.08, -0.24, 0, 'K') // ridge roll
  /** Raised verge over a gable between two x lines; `out` is the outer side. */
  const verge = (xo: number, xi: number, out: number, yn: number) => {
    const T = 0.2
    for (const [a, b] of [[YS, YR], [yn, YR]] as XY[]) {
      const n = a < b ? -0.3 : 0.3
      poly(white, [[xo, a, zr(a) + T], [xi, a, zr(a) + T], [xi, b, RIDGE + T], [xo, b, RIDGE + T]], [0, n, 1])
      poly(white, [[xo, a, zr(a) - 0.1], [xo, b, RIDGE - 0.1], [xo, b, RIDGE + T], [xo, a, zr(a) + T]], [out, 0, 0])
      poly(white, [[xi, a, zr(a) - 0.05], [xi, b, RIDGE - 0.05], [xi, b, RIDGE + T], [xi, a, zr(a) + T]], [-out, 0, 0])
      const foot = a === YP ? zr(a) - 0.1 : SOF // closes the end of the eaves
      poly(white, [[xo, a, foot], [xi, a, foot], [xi, a, zr(a) + T], [xo, a, zr(a) + T]], [0, n, 0])
      poly(white, [[xo, a, zr(a) - 0.1], [xi, a, zr(a) - 0.1], [xi, b, RIDGE - 0.1], [xo, b, RIDGE - 0.1]], [0, -n, -1])
    }
  }
  verge(X0 - 0.3, X0 + 0.45, -1, YN); verge(X1 + 0.06, X1 - 0.65, 1, YP)
  // chimneys on the ridge, two vents on the south slope
  for (const x of [-4.4, 3.8]) {
    block(dark, x - 0.95, x + 0.95, 0.45, 1.75, zr(1.75) - 0.1, Z(91.05), 'b')
    if (D) { block(dark, x - 1.03, x + 1.03, 0.37, 1.83, Z(90.85), Z(90.97)); block(roof, x - 0.7, x + 0.7, 0.7, 1.5, Z(91.05), Z(91.12), 'b') }
  }
  if (D) { block(white, -3.1, -2.6, -1.9, -1.4, zr(-1.9) - 0.05, zr(-1.5) + 0.45, 'b'); block(dark, -1.25, -0.95, -1.6, -1.3, zr(-1.6) - 0.05, zr(-1.3) + 0.4, 'b') }

  // ===== Red base, a little proud, with barred openings =====
  const PR = 0.08, RB = 0.45
  const bs = face([X0 - PR, Y0 - PR], [X1 + PR, Y0 - PR]), bw = face([X0 - PR, Y1 + PR], [X0 - PR, Y0 - PR]), bn = face([XP, Y1 + PR], [X0 - PR, Y1 + PR])
  const bso = GROUND.map(([c, w]: [number, number]): Rect => ({ s0: c + PR - w / 2, s1: c + PR + w / 2, z0: Z(76.8), z1: Z(78.4) }))
  const bwo = [2.35, 6.15, 9.95].map((c: number): Rect => ({ s0: c + PR - 0.5, s1: c + PR + 0.5, z0: Z(76.7), z1: Z(78.3) }))
  for (const [F, h] of [[bs, bso], [bw, bwo], [bn, []]] as [Face, Rect[]][]) {
    wall(red, F, 0, F.L, 0, BASE, h)
    for (const r of h) {
      panel(win, F, r, -RB); reveal(red, F, r, -RB, 0)
      if (!D) continue
      const n = Math.round((r.s1 - r.s0) / 0.19)
      for (let i = 1; i <= n; i++) { const s = r.s0 + ((r.s1 - r.s0) * i) / (n + 1); box(dark, F, s - 0.02, s + 0.02, r.z0, r.z1, -0.33, -0.29, 'tbK') }
      for (let i = 1; i <= 4; i++) { const z = r.z0 + ((r.z1 - r.z0) * i) / 5; box(dark, F, r.s0, r.s1, z - 0.02, z + 0.02, -0.38, -0.33, 'lrK') }
      box(red, F, r.s0 - 0.08, r.s1 + 0.08, r.z0 - 0.1, r.z0, 0, 0.08)
    }
    // moulding along its top
    box(red, F, F === bn ? 0 : -0.12, F.L + (F === bw || F === bn ? 0.12 : 0), BASE - 0.02, BASE + 0.14, -PR, 0.12)
  }
  poly(red, [[X1 + PR, Y0 - PR, 0], [X1 + PR, SY0, 0], [X1 + PR, SY0, BASE], [X1 + PR, Y0 - PR, BASE]], [1, 0, 0])
  poly(red, [[XP, YP, 0], [XP, Y1 + PR, 0], [XP, Y1 + PR, BASE], [XP, YP, BASE]], [1, 0, 0])

  // ===== East gable and the narrow strip with a concrete grid for a roof =====
  poly(white, [[X1, Y0, 0], [X1, YP, 0], [X1, YP, zr(YP) - 0.02], [X1, YR, RIDGE - 0.02], [X1, Y0, zr(Y0) - 0.02]], [1, 0, 0])
  const lo = (y: number) => zr(y) - 0.35, hi = (y: number) => zr(y) - 0.12
  panel(white, face([X1, SY0], [SX, SY0]), { s0: 0, s1: SX - X1, z0: 0, z1: hi(SY0) }, 0); panel(white, face([SX, SY1], [X1, SY1]), { s0: 0, s1: SX - X1, z0: 0, z1: hi(SY1) }, 0)
  poly(white, [[SX, SY0, 0], [SX, SY1, 0], [SX, SY1, hi(SY1)], [SX, YR, hi(YR)], [SX, SY0, hi(SY0)]], [1, 0, 0])
  for (const [a, b] of [[SY0, YR], [SY1, YR]] as XY[]) {
    const n = a < b ? -0.3 : 0.3, sgn = Math.sign(b - a)
    poly(dark, [[X1, a, lo(a)], [SX, a, lo(a)], [SX, b, lo(b)], [X1, b, lo(b)]], [0, n, 1])
    // bars up the slope, then across; tops and sides only
    const nx = D ? 7 : 4, ny = D ? 10 : 4, w = D ? 0.13 : 0.22, L = Math.abs(b - a)
    for (let i = 0; i < nx; i++) {
      const x0 = X1 + 0.08 + ((SX - X1 - 0.08 - w) * i) / (nx - 1), x1 = x0 + w
      poly(white, [[x0, a, hi(a)], [x1, a, hi(a)], [x1, b, hi(b)], [x0, b, hi(b)]], [0, n, 1])
      for (const [x, o] of [[x0, -1], [x1, 1]]) poly(white, [[x, a, lo(a)], [x, b, lo(b)], [x, b, hi(b)], [x, a, hi(a)]], [o, 0, 0])
    }
    for (let i = 0; i <= ny; i++) {
      const y0 = a + sgn * ((L - w) * i) / ny, y1 = y0 + sgn * w, d = i === 0 ? 0 : 0.001 // the first closes the wall top
      for (let k = 0; k + 1 < nx; k++) {
        const g = (SX - X1 - 0.08 - w) / (nx - 1), x0 = X1 + 0.08 + g * k + w, x1 = X1 + 0.08 + g * (k + 1)
        poly(white, [[x0, y0, hi(y0) - d], [x1, y0, hi(y0) - d], [x1, y1, hi(y1) - d], [x0, y1, hi(y1) - d]], [0, n, 1])
        for (const [y, o] of [[y0, -sgn], [y1, sgn]]) poly(white, [[x0, y, lo(y)], [x1, y, lo(y)], [x1, y, hi(y)], [x0, y, hi(y)]], [0, o, 0])
      }
    }
    poly(white, [[X1, a, lo(a)], [X1 + 0.08, a, lo(a)], [X1 + 0.08, a, hi(a)], [X1, a, hi(a)]], [0, -sgn, 0])
  }
  block(roof, X1 + 0.5, SX - 0.3, 0.12, 1.34, hi(1.34) - 0.1, hi(YR) + 0.18, 'b')

  // ===== Rainwater pipes =====
  if (D) for (const [F, s] of [[south, 0.35], [south, south.L - 0.3], [north, north.L - 0.35]] as [Face, number][]) {
    box(roof, F, s - 0.05, s + 0.05, BASE + 0.14, f0 - 0.15, 0.05, 0.17, 'K')
    const q = (z: number, d: number): V3 => F.P(s, z, d)
    bar(roof, q(f0 - 0.17, 0.11), q(SOF + 0.02, 0.24), 0.11)
    box(roof, F, s - 0.05, s + 0.05, 0, BASE + 0.16, 0.13, 0.25, 'K')
  }
  return { white, red, roof, dark, win }
}

export function specs(D: boolean): { part: Part; material: MaterialSpec }[] {
  const P = build(D)
  return [
    { part: P.white, material: finish('steinwache-plaster', 0xe9e6dd) },
    { part: P.red, material: finish('steinwache-red-base', 0x9b4a41) },
    { part: P.roof, material: finish('steinwache-roof', 0x85888a) },
    { part: P.dark, material: finish('steinwache-dark', 0x565450) },
    { part: P.win, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const file = `models/dortmund-steinwache${D ? '.detail' : ''}.glb`, s = specs(D)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb('dortmund-steinwache', s, { license: 'CC0-1.0' }))
    console.log(file, s.reduce((n: number, p: { part: Part }) => n + p.part.triangles, 0), 'triangles', s.map((p: { part: Part; material: MaterialSpec }) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
