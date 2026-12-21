/**
 * Säulengebäude (Neues Gebäude), Schwerin (Am Markt 1): the classicist
 * market hall on the north side of the Markt, built 1783-85 by Johann
 * Joachim Busch: a long two-storey block behind a Doric colonnade of
 * fourteen columns (five in each wing, four in the projecting centre), a
 * plain entablature with a triglyph frieze, an attic with balustrade panels
 * over the centre, low hipped tile roofs over the wings and a taller hipped
 * roof with three dormers and a chimney over the centre.
 * Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-saeulengebaeude.ts
 * Writes models/schwerin-saeulengebaeude.glb (Low) and
 * models/schwerin-saeulengebaeude.detail.glb (High).
 *
 * Frame: x along the front from west to east, y from the front (south,
 * toward the Markt) to the back, z up, metres; bearing 21.6 (the long
 * axis runs at 111.6 deg true, so the front faces local south). Origin =
 * area centroid of OSM way/210196832, 11.4150303 E, 53.6291803 N.
 *
 * What makes it the Säulengebäude, and how each is drawn
 * 1. The colonnade: 14 Doric (Tuscan-profiled) columns, 0.9 m thick, on a
 *    stylobate three steps above the Markt, at the OSM column parts'
 *    centres; the centre's four stand 1.5 m further forward.
 * 2. The entablature all along: architrave, frieze (triglyphs over each
 *    column and between, detail), a projecting cornice, a tile coping.
 * 3. The centre's attic with three sunk panels (balusters in detail).
 * 4. The roofs: low hipped tile roofs over the wings, the centre's
 *    two-pitched hipped roof with three small pedimented dormers and the
 *    brick chimney.
 * 5. The back wall of the colonnade: a pilaster behind each column, per
 *    bay a tall French window and a window above, the door in the centre.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/210196832 (building,
 *   name Neues Gebäude, height 11) and its building:part ways 210201410
 *   (the two-storey body), 210201408 (the wing roofs), 210201427 (the
 *   centre roof), 210201411 (the entablature ring), 210201412-210201425
 *   (the fourteen columns).
 * - (c) GeoBasis-DE/M-V: DOM1 1 m surface model and DGM1 bare earth (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs, .../dgm_wcs) for the
 *   heights; 20 cm orthophoto (WMS https://www.geodaten-mv.de/dienste/adv_dop)
 *   for the roofs' plan.
 * - Map terrain: Mapterhorn via tools/terrain.ts (see Ground).
 * - Published: https://de.wikipedia.org/wiki/Säulengebäude_(Schwerin)
 *   (1783-85, J. J. Busch, market hall, the colonnade).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Säulengebäude (Schwerin) 2026", Thomas Dahlstrøm Nielsen, CC BY 4.0 (frontal: counts, the centre roof)
 *     https://commons.wikimedia.org/wiki/File:S%C3%A4ulengeb%C3%A4ude_(Schwerin)_2026.jpg
 *   "Schwerin, das Säulengebäude", Dguendel, CC BY 4.0 (frontal, scaled from the OSM front: every height)
 *     https://commons.wikimedia.org/wiki/File:Schwerin,_das_S%C3%A4ulengeb%C3%A4ude.jpg
 *   "Am Markt 1 in Schwerin (1)" and "(2)", Krzysztof Golik, CC BY-SA 4.0 (from the south-west and south-east)
 *   "2023 Schwerin, Markt, Säulenhalle, Dom" and "2023 Schwerin, Dom, Markt", Bärwinkel,Klaus, CC BY-SA 4.0
 *   "Schwerin - Neues Gebäude 1" and "2", Wolfgang Sauber, CC BY-SA 4.0 (the colonnade's back wall)
 *
 * Measured / estimated (model z; y = 0 is the lowest map ground under the
 * plan, about 45.3 m; DOM heights less 1.19)
 * - Plan: OSM (body, columns, the outline's front edges, the roof parts).
 * - From the DOM and the frontal photo: stylobate 1.15 above the lowest
 *   ground (the back is 0.6-1.0 higher than the front), three steps; columns to 7.0; architrave 7.0-7.7, frieze to
 *   8.5, cornice to 9.0, a low attic with tile coping to 9.6 over the
 *   wings (it hides their roofs from the Markt, as in the photos); the
 *   centre's attic to 10.5; wing roofs from 9.6 to 10.9 (the DOM gives
 *   about 11.3; drawn lower so they stay hidden from the street); the centre roof from 10.5, the
 *   steep lower band to 12.2, ridge 13.9; chimney to 15.8.
 * - Estimated: the back (north) facade and the end walls, never seen in
 *   the photos used (two rows of plain windows, a door in the west end);
 *   the windows' heights on the colonnade's back wall; the dormers' size.
 * - Colours: cream walls 0xeee3c8, paler columns and trim 0xf7f3e8,
 *   orange-red tile 0xb8694a, brick chimney, a red door.
 * - Ground: the Markt slopes about 0.6 m along the front; steps and the
 *   stylobate are built from the street; walls run plain to y = 0.
 * - Night: windows glow (a café and offices); no floodlight in the photos.
 * - Not drawn: the Löwendenkmal in front (a separate monument), the café's
 *   umbrellas and banners, the rosettes in the frieze.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, face, poly, type XY, type Face } from './schwerin-staatstheater'

// ===== Plan ==================================================================
const XW = -17.73, XE = 18.84 // the ends
const XC0 = -6.64, XC1 = 5.4 // the projecting centre
const YB = -2.92 // the colonnade's back wall (the body's front)
const YN = 3.8 // the body's back (north) wall
const Y_ENT = -5.9, Y_COR = -6.2 // wings: entablature face, cornice front
const YC_ENT = -7.35, YC_COR = -7.65 // the centre's
const COLS_W = [-16.7, -14.4, -11.9, -9.4, -7.0], COLS_C = [-4.9, -1.9, 1.2, 4.0], COLS_E = [5.9, 8.9, 11.9, 14.8, 17.6]
const Y_COL = -5.4, YC_COL = -6.9, R = 0.45
const O = 0.3 // the cornice's projection
const Z = { floor: 1.15, col: 7.0, arch: 7.7, frieze: 8.5, cor: 9.0, cope: 9.6, attic: 10.5, wingRidge: 10.9, band: 12.2, ridge: 13.9, chimney: 15.8 }
const ROOF_W = { x0: -15.7, x1: -5.5 }, ROOF_E = { x0: 4.4, x1: 16.7 }, ROOF_Y0 = -4.0
const CEN = { x0: -5.5, x1: 4.4, y0: -4.7, y1: YN } // the centre roof's base

export function buildSaeulen(detail: boolean) {
  const K = makeKit(detail)
  const { fbox, box, fpoly, column, cap } = K
  const wall = new Part(), trim = new Part(), tile = new Part(), win = new Part(), door = new Part(), brick = new Part()
  const REC = 0.2

  /** A wall face from s0..s1, h0..h1 with rectangular openings cut out (split into strips), each with reveals and a pane. */
  function wallRects(part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, holes: { s0: number; s1: number; h0: number; h1: number; kind?: 'win' | 'door' }[]) {
    const xs = [s0, s1, ...holes.flatMap((o) => [o.s0, o.s1])].sort((a, b) => a - b).filter((v, i, a) => i === 0 || v - a[i - 1] > 1e-6)
    for (let i = 0; i + 1 < xs.length; i++) {
      const a = xs[i], b = xs[i + 1], m = (a + b) / 2
      const cut = holes.filter((o) => o.s0 < m && o.s1 > m).map((o): [number, number] => [o.h0, o.h1]).sort((p, q) => p[0] - q[0])
      let h = h0
      for (const [c0, c1] of cut) { if (c0 > h + 1e-6) fbox(part, F, a, b, h, c0, 0, 0, 'kltrb'); h = Math.max(h, c1) }
      if (h1 > h + 1e-6) fbox(part, F, a, b, h, h1, 0, 0, 'kltrb')
    }
    for (const o of holes) {
      // reveals, facing into the opening
      const T: [number, number, number] = [F.t[0], F.t[1], 0]
      poly(trim, [F.P(o.s0, o.h0, 0), F.P(o.s0, o.h1, 0), F.P(o.s0, o.h1, -REC), F.P(o.s0, o.h0, -REC)], T)
      poly(trim, [F.P(o.s1, o.h0, 0), F.P(o.s1, o.h1, 0), F.P(o.s1, o.h1, -REC), F.P(o.s1, o.h0, -REC)], [-T[0], -T[1], 0])
      poly(trim, [F.P(o.s0, o.h0, 0), F.P(o.s1, o.h0, 0), F.P(o.s1, o.h0, -REC), F.P(o.s0, o.h0, -REC)], [0, 0, 1])
      poly(trim, [F.P(o.s0, o.h1, 0), F.P(o.s1, o.h1, 0), F.P(o.s1, o.h1, -REC), F.P(o.s0, o.h1, -REC)], [0, 0, -1])
      fpoly(o.kind === 'door' ? door : win, F, [[o.s0, o.h0], [o.s1, o.h0], [o.s1, o.h1], [o.s0, o.h1]], -REC)
      if (detail && o.kind !== 'door') {
        const c = (o.s0 + o.s1) / 2
        fbox(trim, F, c - 0.04, c + 0.04, o.h0, o.h1, -REC, -REC + 0.05, 'k')
        const tz = o.h0 + (o.h1 - o.h0) * 0.7
        fbox(trim, F, o.s0, o.s1, tz - 0.04, tz + 0.04, -REC, -REC + 0.05, 'klr')
      }
    }
  }
  // ----- the body --------------------------------------------------------------
  // walls to the coping height, a flat top (under the roofs; seen only at the ends)
  {
    const L = XE - XW
    // back (north) wall: two rows of windows (estimated)
    const Fn = face([XE, YN], [XW, YN]), holes: { s0: number; s1: number; h0: number; h1: number; kind?: 'win' | 'door' }[] = []
    const n = 13
    for (let k = 0; k < n; k++) {
      const c = (L * (k + 0.5)) / n
      holes.push({ s0: c - 0.55, s1: c + 0.55, h0: 1.6, h1: 3.6 }, { s0: c - 0.55, s1: c + 0.55, h0: 4.6, h1: 6.4 })
    }
    wallRects(wall, Fn, 0, L, 0, Z.cope, holes)
    fbox(trim, Fn, -O, L + O, Z.frieze, Z.cor, 0, O, 'k') // the back cornice
    // the end walls: west with a door, both with windows
    for (const [F, west] of [[face([XW, YN], [XW, YB]), true], [face([XE, YB], [XE, YN]), false]] as [Face, boolean][]) {
      const D = F.L, h: { s0: number; s1: number; h0: number; h1: number; kind?: 'win' | 'door' }[] = []
      for (const c of [D * 0.25, D * 0.75]) h.push({ s0: c - 0.55, s1: c + 0.55, h0: 4.6, h1: 6.4 })
      if (west) h.push({ s0: D * 0.25 - 0.6, s1: D * 0.25 + 0.6, h0: 0.6, h1: 3.4, kind: 'door' }, { s0: D * 0.75 - 0.55, s1: D * 0.75 + 0.55, h0: 1.6, h1: 3.6 })
      else for (const c of [D * 0.25, D * 0.75]) h.push({ s0: c - 0.55, s1: c + 0.55, h0: 1.6, h1: 3.6 })
      wallRects(wall, F, 0, D, 0, Z.cope, h)
    }
    cap(tile, [[XW, YB], [XE, YB], [XE, YN], [XW, YN]], [], Z.cope)
  }

  // ----- the stylobate and steps ------------------------------------------------
  {
    const segs: [number, number, number][] = [[XW, XC0, Y_COR], [XC0, XC1, YC_COR], [XC1, XE, Y_COR]]
    // the platform: front walls from 0 to the floor, and its top
    cap(trim, [[XW, Y_COR], [XC0, Y_COR], [XC0, YC_COR], [XC1, YC_COR], [XC1, Y_COR], [XE, Y_COR], [XE, YB], [XW, YB]], [], Z.floor)
    for (const [x0, x1, y] of segs) {
      for (let i = 0; i < 3; i++) {
        // three steps, each 0.33 deep, 0.15 high, the top one the platform's edge
        const d = 0.33 * (i + 1), zt = Z.floor - 0.15 * (i + 1) // 1.0, 0.85, 0.7
        const inner = (x0 === XW && x1 === XC0) ? 'r' : (x0 === XC1 && x1 === XE) ? 'l' : ''
        fbox(trim, face([x0, y], [x1, y]), 0, x1 - x0, 0, zt, d - 0.33, d, 'kb' + inner)
      }
      fbox(trim, face([x0, y], [x1, y]), 0, x1 - x0, 0, Z.floor, -0.01, 0, 'ktlrb') // the riser under the platform's edge
    }
    // the centre's side risers
    fbox(trim, face([XC0, Y_COR], [XC0, YC_COR]), 0, Y_COR - YC_COR, 0, Z.floor, -0.01, 0, 'ktlrb')
    fbox(trim, face([XC1, YC_COR], [XC1, Y_COR]), 0, Y_COR - YC_COR, 0, Z.floor, -0.01, 0, 'ktlrb')
    // the ends' risers
    fbox(trim, face([XW, YB], [XW, Y_COR]), 0, YB - Y_COR, 0, Z.floor, -0.01, 0, 'ktlrb')
    fbox(trim, face([XE, Y_COR], [XE, YB]), 0, YB - Y_COR, 0, Z.floor, -0.01, 0, 'ktlrb')
  }

  // ----- the colonnade's back wall ------------------------------------------------
  {
    const F = face([XW, YB], [XE, YB]), all = [...COLS_W, ...COLS_C, ...COLS_E]
    const holes: { s0: number; s1: number; h0: number; h1: number; kind?: 'win' | 'door' }[] = []
    const bays: [number, number][] = []
    for (const cs of [COLS_W, COLS_C, COLS_E]) for (let i = 0; i + 1 < cs.length; i++) bays.push([cs[i], cs[i + 1]])
    for (const [a, b] of bays) {
      const c = (a + b) / 2 - XW, centreDoor = Math.abs((a + b) / 2 + 0.35) < 0.5
      holes.push(centreDoor ? { s0: c - 0.75, s1: c + 0.75, h0: Z.floor, h1: 3.9, kind: 'door' } : { s0: c - 0.55, s1: c + 0.55, h0: Z.floor + 0.05, h1: 3.7 })
      holes.push({ s0: c - 0.5, s1: c + 0.5, h0: 4.6, h1: 6.3 })
    }
    wallRects(wall, F, 0, XE - XW, Z.floor, Z.col, holes)
    // pilasters behind the columns
    for (const x of all) fbox(trim, F, x - XW - 0.38, x - XW + 0.38, Z.floor, Z.col, 0, 0.1, 'kt')
    fbox(trim, F, 0, XE - XW, 4.1, 4.3, 0, 0.12, 'k') // the floor band between the storeys
  }

  // ----- columns ----------------------------------------------------------------
  for (const x of [...COLS_W, ...COLS_E]) column(trim, x, Y_COL, R, Z.floor, Z.col, 'tuscan')
  for (const x of COLS_C) column(trim, x, YC_COL, R, Z.floor, Z.col, 'tuscan')

  // ----- the entablature, the colonnade's ceiling and roof ---------------------------
  /** One run of entablature: a block from yEnt back to YB, z col..cor (its underside the ceiling), the cornice in front. */
  function entablature(x0: number, x1: number, yEnt: number, cols: number[], extL: boolean, extR: boolean, top: boolean) {
    const L = x1 - x0, F = face([x0, yEnt], [x1, yEnt]), D = YB - yEnt
    const e0 = extL ? -O : 0, e1 = extR ? L + O : L
    fbox(wall, F, 0, L, Z.col, Z.cor, -D, 0, 'k' + (top ? '' : 't') + (extL ? '' : 'l') + (extR ? '' : 'r'))
    fbox(trim, F, 0, L, Z.arch - 0.08, Z.arch, 0, 0.05, 'k' + (extL ? '' : 'l') + (extR ? '' : 'r'))
    fbox(trim, F, e0, e1, Z.frieze, Z.frieze + 0.12, 0, O * 0.5, 'k' + (extL ? '' : 'l') + (extR ? '' : 'r'))
    fbox(trim, F, e0, e1, Z.frieze + 0.12, Z.cor, 0, O, 'k' + (extL ? '' : 'l') + (extR ? '' : 'r'))
    if (detail) {
      const ts: number[] = []
      cols.forEach((c, i) => { ts.push(c - x0); if (i + 1 < cols.length) ts.push((c + cols[i + 1]) / 2 - x0) })
      for (const s of ts) {
        fbox(trim, F, s - 0.25, s + 0.25, Z.arch + 0.03, Z.frieze, 0, 0.05, 'kt')
        for (const g of [-0.09, 0.09]) fbox(wall, F, s + g - 0.03, s + g + 0.03, Z.arch + 0.1, Z.frieze - 0.05, 0.05, 0.08, 'kt')
      }
    }
  }
  entablature(XW, XC0, Y_ENT, COLS_W, true, false, false)
  entablature(XC0, XC1, YC_ENT, COLS_C, true, true, false)
  entablature(XC1, XE, Y_ENT, COLS_E, false, true, false)
  // the centre's sides where it stands forward of the wings: architrave fillet and cornice returned to the wings' cornice
  for (const F of [face([XC0, Y_COR], [XC0, YC_ENT]), face([XC1, YC_ENT], [XC1, Y_COR])]) {
    const L = F.L
    fbox(trim, F, 0, L, Z.arch - 0.08, Z.arch, 0, 0.05, 'klr')
    fbox(trim, F, 0, L, Z.frieze, Z.frieze + 0.12, 0, O * 0.5, 'klr')
    fbox(trim, F, 0, L, Z.frieze + 0.12, Z.cor, 0, O, 'klr')
  }
  // the cornice along the body's ends and back
  for (const F of [face([XW, YN], [XW, Y_ENT]), face([XE, Y_ENT], [XE, YN])]) {
    fbox(trim, F, 0, F.L, Z.frieze, Z.frieze + 0.12, 0, O * 0.5, 'klr')
    fbox(trim, F, 0, F.L, Z.frieze + 0.12, Z.cor, 0, O, 'klr')
  }
  // the wings' low attic over the cornice, with a tile coping; it hides the wing roofs from the Markt
  for (const [x0, x1, extL, extR] of [[XW, XC0, true, false], [XC1, XE, false, true]] as [number, number, boolean, boolean][]) {
    box(wall, x0, x1, Y_ENT, YB, Z.cor, Z.cope, 'bt' + (extL ? '' : 'w') + (extR ? '' : 'e'))
    const F = face([x0, Y_ENT], [x1, Y_ENT])
    fbox(tile, F, extL ? -0.08 : 0, F.L + (extR ? 0.08 : 0), Z.cope - 0.12, Z.cope, 0, 0.08, 'k' + (extL ? '' : 'l') + (extR ? '' : 'r'))
  }
  // the attic returned along the ends
  for (const F of [face([XW, YN], [XW, Y_ENT]), face([XE, Y_ENT], [XE, YN])]) fbox(tile, F, 0, F.L, Z.cope - 0.12, Z.cope, 0, 0.08, 'klr')
  // the flat strip between the centre's attic and its roof
  cap(tile, [[XC0, CEN.y0], [XC1, CEN.y0], [XC1, YB], [XC0, YB]], [], Z.cope)
  // the wings' roofs' flat foot between attic and body
  for (const [x0, x1] of [[XW, XC0], [XC1, XE]]) cap(tile, [[x0, Y_ENT], [x1, Y_ENT], [x1, YB], [x0, YB]], [], Z.cope)

  // ----- the centre's attic -------------------------------------------------------
  {
    const x0 = XC0, x1 = XC1, y0 = YC_ENT, y1 = CEN.y0
    box(wall, x0, x1, y0, y1, Z.cor, Z.attic, 'b')
    const F = face([x0, y0], [x1, y0]), L = x1 - x0
    fbox(trim, F, -0.08, L + 0.08, Z.attic - 0.18, Z.attic, 0, 0.12, 'k') // its cap
    fbox(trim, face([x0, y1], [x0, y0]), 0, y1 - y0, Z.attic - 0.18, Z.attic, 0, 0.12, 'kl')
    fbox(trim, face([x1, y0], [x1, y1]), 0, y1 - y0, Z.attic - 0.18, Z.attic, 0, 0.12, 'kr')
    // three sunk panels between pedestals, with balusters in detail
    const pw = 0.7, ps = [0, L / 3, (2 * L) / 3, L]
    for (let i = 0; i < 3; i++) {
      const a = ps[i] + (i === 0 ? pw : pw / 2), b = ps[i + 1] - (i === 2 ? pw : pw / 2)
      fbox(trim, F, a, b, Z.cor + 0.25, Z.cor + 0.37, 0, 0.06, 'k')
      fbox(trim, F, a, b, Z.attic - 0.42, Z.attic - 0.3, 0, 0.06, 'k')
      if (detail) {
        const n = Math.round((b - a) / 0.32)
        for (let j = 0; j < n; j++) {
          const c = a + ((j + 0.5) * (b - a)) / n
          fbox(trim, F, c - 0.07, c + 0.07, Z.cor + 0.37, Z.attic - 0.42, 0, 0.1, 'ktb')
        }
      }
    }
  }

  // ----- roofs ----------------------------------------------------------------------
  /** A hipped roof over a rectangle: base at zb, ridge at zr along the longer side. No underside. */
  function hip(part: Part, x0: number, x1: number, y0: number, y1: number, zb: number, zr: number) {
    const w = x1 - x0, d = y1 - y0
    if (w >= d) {
      const i = d / 2, ym = (y0 + y1) / 2, ra: [number, number, number] = [x0 + i, ym, zr], rb: [number, number, number] = [x1 - i, ym, zr]
      poly(part, [[x0, y0, zb], [x1, y0, zb], rb, ra], [0, -(zr - zb) / i, 1])
      poly(part, [[x1, y1, zb], [x0, y1, zb], ra, rb], [0, (zr - zb) / i, 1])
      poly(part, [[x0, y1, zb], [x0, y0, zb], ra], [-(zr - zb) / i, 0, 1])
      poly(part, [[x1, y0, zb], [x1, y1, zb], rb], [(zr - zb) / i, 0, 1])
    } else {
      const i = w / 2, xm = (x0 + x1) / 2, ra: [number, number, number] = [xm, y0 + i, zr], rb: [number, number, number] = [xm, y1 - i, zr]
      poly(part, [[x0, y0, zb], [x1, y0, zb], ra], [0, -(zr - zb) / i, 1])
      poly(part, [[x1, y1, zb], [x0, y1, zb], rb], [0, (zr - zb) / i, 1])
      poly(part, [[x0, y1, zb], [x0, y0, zb], ra, rb], [-(zr - zb) / i, 0, 1])
      poly(part, [[x1, y0, zb], [x1, y1, zb], rb, ra], [(zr - zb) / i, 0, 1])
    }
  }
  hip(tile, ROOF_W.x0, ROOF_W.x1, ROOF_Y0, YN, Z.cope, Z.wingRidge)
  hip(tile, ROOF_E.x0, ROOF_E.x1, ROOF_Y0, YN, Z.cope, Z.wingRidge)
  // the centre: walls from the coping up to the attic's height, a steep lower band, a hipped top
  {
    const { x0, x1, y0, y1 } = CEN
    for (const [a, b] of [[[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]] as [XY, XY][]) {
      const F = face(a, b)
      fbox(wall, F, 0, F.L, Z.cope, Z.attic, -0.01, 0, 'kltb')
      // the cap band, mitred round the back corners and stopped against the attic at the front
      fbox(trim, F, a[1] === y0 ? 0 : -0.12, b[1] === y0 ? F.L : F.L + 0.12, Z.attic - 0.18, Z.attic, 0, 0.12, 'k')
    }
    const ins = 0.9, a = [x0 + ins, x1 - ins, y0 + ins, y1 - ins]
    const B: [number, number, number][] = [[x0, y0, Z.attic], [x1, y0, Z.attic], [x1, y1, Z.attic], [x0, y1, Z.attic]]
    const T: [number, number, number][] = [[a[0], a[2], Z.band], [a[1], a[2], Z.band], [a[1], a[3], Z.band], [a[0], a[3], Z.band]]
    const k = (Z.band - Z.attic) / ins
    const nrm: [number, number, number][] = [[0, -k, 1], [k, 0, 1], [0, k, 1], [-k, 0, 1]]
    for (let i = 0; i < 4; i++) poly(tile, [B[i], B[(i + 1) % 4], T[(i + 1) % 4], T[i]], nrm[i])
    hip(tile, a[0], a[1], a[2], a[3], Z.band, Z.ridge)
    // the attic's top behind its cap, up to the roof (the strip between attic and roof's foot is flat)
    // three pedimented dormers on the front band
    const cx = (x0 + x1) / 2
    for (const dx of [-2.6, 0, 2.6]) {
      const c = cx + dx, w = 0.95, yf = y0 + 0.25, z0 = Z.attic + 0.25, z1 = Z.attic + 1.05
      const F = face([c - w / 2, yf], [c + w / 2, yf])
      wallRects(wall, F, 0, w, z0 - 0.02, z1, [{ s0: 0.2, s1: w - 0.2, h0: z0 + 0.1, h1: z1 - 0.1 }])
      fbox(wall, F, 0, w, z0 - 0.02, z1 + 0.05, -1.4, -0.0, 'ftb') // cheeks
      const pz = z1 + 0.4
      fpoly(trim, F, [[-0.05, z1], [w + 0.05, z1], [w / 2, pz]], 0.02)
      fbox(trim, F, -0.05, w + 0.05, z1 - 0.06, z1, 0, 0.06, 'k')
      const l: [number, number, number] = [c - w / 2 - 0.08, yf - 0.02, z1 - 0.02], r: [number, number, number] = [c + w / 2 + 0.08, yf - 0.02, z1 - 0.02], t: [number, number, number] = [c, yf - 0.02, pz + 0.04]
      const back = 1.6
      poly(tile, [l, t, [t[0], t[1] + back, t[2]], [l[0], l[1] + back, l[2]]], [-(pz - z1), 0, w / 2])
      poly(tile, [t, r, [r[0], r[1] + back, r[2]], [t[0], t[1] + back, t[2]]], [pz - z1, 0, w / 2])
    }
    // the chimney on the ridge
    box(brick, cx - 0.35, cx + 0.35, -0.6, 0.3, Z.band, Z.chimney, 'b')
    box(brick, cx - 0.45, cx + 0.45, -0.7, 0.4, Z.chimney - 0.3, Z.chimney - 0.15, 'b')
  }
  return { wall, trim, tile, win, door, brick }
}

if (import.meta.main) {
  const WALL = finish('cream-render', 0xeee3c8)
  const TRIM = finish('cream-trim', 0xf7f3e8)
  const TILE = finish('tile-red', 0xb8694a)
  const DOOR = finish('entrance', 0x8e3b2e)
  const BRICK = finish('brick', 0x8c5243)
  for (const detail of [false, true]) {
    const m = buildSaeulen(detail)
    writeModel(`models/schwerin-saeulengebaeude${detail ? '.detail' : ''}.glb`, 'schwerin-saeulengebaeude', [
      { part: m.wall, material: WALL },
      { part: m.trim, material: TRIM },
      { part: m.tile, material: TILE },
      { part: m.win, material: PALETTE.window },
      { part: m.door, material: DOOR },
      { part: m.brick, material: BRICK },
    ])
  }
}
