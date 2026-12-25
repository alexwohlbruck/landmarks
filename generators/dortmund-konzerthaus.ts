/**
 * Konzerthaus Dortmund (2002), Brueckstrasse: a black hall with an arched
 * roof and a front that leans out, standing in a skin of pale green glass over
 * a glazed corner foyer. Low and detail models. Uses the drawing kit exported
 * by dortmund-opernhaus.ts.
 *
 * Frame while drawing: x across the hall, y along it to the back, z up,
 * metres, bearing 40.8. Origin 7.46658 E 51.51623 N. Heights are given above
 * sea level and lowered by DATUM (82.1 m).
 *
 * Scope: OSM way/1221515757 and the passage roof way/1221611509. The round
 * office building with the ticket shop (way/1221515756) is a separate house
 * with its own OSM outline and is left out, as are the houses on the south
 * and east; the walls towards them are plain party walls down to the ground.
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/1221515757, way/1221611509.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *    orthophoto, LoD2 solids. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Wikimedia Commons photos:
 *  - Dortmund - Konzerthaus Dortmund (1).jpg — Fred Romero, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Konzerthaus_Dortmund_(1).jpg
 *  - Dortmund - Konzerthaus Dortmund.jpg — Fred Romero, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Konzerthaus_Dortmund.jpg
 *  - Dortmund Konzerthaus02.JPG — JosefLehmkuhl, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Konzerthaus02.JPG
 *  - Konzerthaus Brückstraße Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Konzerthaus_Br%C3%BCckstra%C3%9Fe_Dortmund.jpg
 *  - Konzerthaus Dortmud Detail.jpg — Lucas Kaufmann, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Konzerthaus_Dortmud_Detail.jpg
 *  - Konzerthaus Dortmund (6).jpg — Immanuel Giel, CC0
 *    https://commons.wikimedia.org/wiki/File:Konzerthaus_Dortmund_(6).jpg
 *  - Konzerthaus Dortmund Außenansicht.jpg — Daniel Sumesgutner, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Konzerthaus_Dortmund_Au%C3%9Fenansicht.jpg
 *  - Konzerthaus Dortmund Eingang Stubengasse.jpg — Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Konzerthaus_Dortmund_Eingang_Stubengasse.jpg
 *  - Konzerthaus Dortmund Ticketshop (1).jpg — Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Konzerthaus_Dortmund_Ticketshop_(1).jpg
 *  - Konzerthaus Dortmund Ticketshop (2).jpg — Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Konzerthaus_Dortmund_Ticketshop_(2).jpg
 *  - Konzerthaus Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Konzerthaus_Dortmund.jpg
 *  - Konzerthaus Front.jpg — Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Konzerthaus_Front.jpg
 *  - Rwe tower 025.jpg — Matrixplay, Public domain
 *    https://commons.wikimedia.org/wiki/File:Rwe_tower_025.jpg
 *    ("Konzerthaus Dortmund Aussenansicht" is a strongly coloured dusk
 *    picture: used for shape and for what is lit, not for colour.)
 *
 * Measured: plan of every part; hall roof 111.3 to 112.55 (arc along the
 *    hall), glass box 102.4, white block 111.85, plant wing 105.3, low wing
 *    98.0, passage balcony 86.8; street 82.2 to 82.5 m; the solar panels,
 *    fans, chillers and rooflights (orthophoto).
 * Counted in photos: 18 panes on the long side, 16 on the front, a narrow one
 *    at the corner, rows of 3.05 m (four on the front, six at the far end);
 *    light tubes behind every second pane; five columns; seven raking poles.
 * Estimated: lean of the front (2.2 m), slant and ends of the lower glass
 *    edge, foyer set-back, line of the black wall in the recess, heights of the
 *    glass roofs, ground floor and steps under the white wall.
 * Not seen in any photo: the street face of the low east wing and the walls to
 *    the inner court; kept plain, no windows invented.
 * Left out: posters, sunshades, the rhino figures, the three light poles on the
 *    white wall (there in 2006, gone in 2016). The name on the balcony is pale
 *    on pale in reality and drawn dark so that it can be read.
 *
 * Party walls: the low east wing stops 1.2 m, the plant wing and the
 *    sloping white roof about 0.55 m short of
 *    the OSM outline, so that the map's 1.5 m grid does not hide the houses
 *    built against them (way/1227232293, way/108033301).
 *
 * Night: foyer, passage and upright glazed slots are lit, and the green tubes;
 *    the glass roofs are the skin's green and stay dark. Whether
 *    the tubes are still switched on today is not known.
 * Ground: y = 0 is the lowest map terrain under the house; the paving under
 *    the overhang lies at 83.0 m to clear the map's terrain (real 82.4 m).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { at, bar, block, box, earclip, face, flat, lettering, panel, poly, railing, roofed, type Face, type XY } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

// ===== Heights: metres above sea level, turned into model heights ===========
const DATUM = 82.1
const Z = (asl: number) => asl - DATUM
const FLOOR = Z(83.0) // paving under the overhang, just over the map's terrain
const TOP = Z(102.4), ROOF = Z(102.1) // glass box: parapet, terrace
const ROW = 3.05 // height of a row of glass panes

// ===== The glass skin =======================================================
const NW: XY = [-23, 10.9], CORNER: XY = [-23, -22.9], SE: XY = [5.3, -33.4]
const LOW = TOP - 6 * ROW, HIGH = TOP - 4 * ROW // its lower edge: far end, corner
const KINK = 2.6, FOOT = 26.7 // where the edge starts and stops falling, from the corner
const edge = (s: number) => (s <= KINK ? HIGH : s >= FOOT ? LOW : HIGH + ((LOW - HIGH) * (s - KINK)) / (FOOT - KINK))

// ===== The hall =============================================================
const HX0 = -19.2, HX1 = 5.6, HY0 = -23.6, HY1 = 27.2
const LEAN = 2.2 // the front leans out by this much over its height
const arc = (y: number) => Z(112.55) - 0.0018 * (y - 3) ** 2

export function build(detail: boolean) {
  const teal = new Part(), win = new Part(), dark = new Part(), pale = new Part(), roof = new Part(), neon = new Part()
  const down: V3 = [0, 0, -1], up: V3 = [0, 0, 1]

  // ----- hall: a black box with a gently arched roof and a front that leans out
  {
    const n = detail ? 12 : 6, zb = ROOF - 0.8
    const ys = Array.from({ length: n + 1 }, (_: unknown, i: number) => HY0 + ((HY1 - HY0) * i) / n)
    const base = (y: number) => (y === HY0 ? HY0 + LEAN : y)
    const rim = 0.32, h = 0.22, ri = (y: number) => (y === HY0 ? y + rim : y === HY1 ? y - rim : y)
    for (let i = 0; i < n; i++) {
      const [a, b] = [ys[i], ys[i + 1]], [ra, rb] = [ri(a), ri(b)]
      for (const [x, s] of [[HX0, -1], [HX1, 1]] as XY[]) {
        poly(dark, [[x, base(a), zb], [x, base(b), zb], [x, b, arc(b)], [x, a, arc(a)]], [s, 0, 0])
        poly(dark, [[x, a, arc(a)], [x, b, arc(b)], [x - s * rim, rb, arc(b)], [x - s * rim, ra, arc(a)]], up)
        poly(dark, [[x - s * rim, ra, arc(a)], [x - s * rim, rb, arc(b)], [x - s * rim, rb, arc(rb) - h], [x - s * rim, ra, arc(ra) - h]], [-s, 0, 0])
      }
      poly(roof, [[HX0 + rim, ra, arc(ra) - h], [HX1 - rim, ra, arc(ra) - h], [HX1 - rim, rb, arc(rb) - h], [HX0 + rim, rb, arc(rb) - h]], up)
    }
    for (const [y, s] of [[HY0, -1], [HY1, 1]] as XY[]) {
      poly(dark, [[HX0, base(y), zb], [HX1, base(y), zb], [HX1, y, arc(y)], [HX0, y, arc(y)]], [0, s, 0])
      poly(dark, [[HX0, y, arc(y)], [HX1, y, arc(y)], [HX1 - rim, ri(y), arc(y)], [HX0 + rim, ri(y), arc(y)]], up)
      poly(dark, [[HX0 + rim, ri(y), arc(y)], [HX1 - rim, ri(y), arc(y)], [HX1 - rim, ri(y), arc(ri(y)) - h], [HX0 + rim, ri(y), arc(ri(y)) - h]], [0, -s, 0])
    }
    // solar panels: rows across the roof, tipped to the front, with a gangway along the middle
    const cell = 1.67
    for (let k = 0; k < 19; k++) {
      const y = 23.0 - 2.35 * k, short = k === 6 || k === 7 || k === 12 || k === 11
      const runs: XY[] = k < 2 ? [[-14.5, -6.15], [-5.95, -2.6], [-1.0, 2.4]] : short ? [[-12.9, -6.15], [-5.95, -1.0]] : [[-16.2, -6.15], [-5.95, 2.4]]
      for (const [x0, x1] of runs) {
        const z = arc(y) - h, a = y - 0.62, b = y + 0.62
        const f = [[x0, a, z + 0.16], [x1, a, z + 0.16], [x1, b, z + 0.46], [x0, b, z + 0.46]] as V3[]
        poly(dark, f, [0, -0.2, 1])
        poly(dark, f.map((p: V3): V3 => [p[0], p[1], p[2] - 0.08]), [0, 0.2, -1])
        for (let i = 0; i < 4; i++) { const p = f[i], q = f[(i + 1) % 4]; poly(dark, [p, q, [q[0], q[1], q[2] - 0.08], [p[0], p[1], p[2] - 0.08]], [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][i] as V3) }
        const legs = detail ? Math.round((x1 - x0) / cell / 2) : 1
        for (let i = 0; i <= legs; i++) { const x = x0 + 0.1 + ((x1 - x0 - 0.2) * i) / legs; block(pale, x - 0.05, x + 0.05, b - 0.12, b - 0.04, z - 0.1, z + 0.4, 'b') }
        if (detail) for (let x = x0 + cell; x < x1 - 0.5; x += cell) poly(pale, [[x - 0.035, a + 0.02, z + 0.225], [x + 0.035, a + 0.02, z + 0.225], [x + 0.035, b - 0.02, z + 0.515], [x - 0.035, b - 0.02, z + 0.515]], [0, -0.2, 1])
      }
    }
    // four roof fans, a hatch
    for (const x of [-13.9, 0.3]) for (const y of [5.2, -5.6]) fan(pale, detail ? dark : null, x, y, arc(y) - h - 0.1, 0.62, 2.0, detail ? 12 : 8)
    block(pale, -18.1, -16.4, 21.9, 25.5, arc(25.5) - h - 0.1, arc(22) + 0.45, 'b')
    // seven raking struts from the terrace to the long wall
    for (let k = 0; k < 7; k++) {
      const y = 8.7 - 4.7 * k, w = detail ? 0.11 : 0.22
      const a: V3 = [HX0 - 0.45, y, ROOF - 0.05], b: V3 = [HX0 - 0.45, y - 1.66, ROOF + 7]
      bar(pale, a, b, w)
      bar(dark, b, [HX0 + 0.05, b[1], b[2] - 0.12], w * 0.8, false)
      if (detail) block(pale, a[0] - 0.2, a[0] + 0.2, y - 0.2, y + 0.2, ROOF - 0.05, ROOF + 0.22, 'b')
    }
    // door from the terrace into the hall
    if (detail) { const F = face([-3.4, HY0 + LEAN], [-2.0, HY0 + LEAN]); box(pale, F, 0, F.L, ROOF - 0.05, ROOF + 2.35, 0, 0.62, 'b'); panel(dark, F, { s0: 0.12, s1: F.L - 0.12, z0: ROOF + 0.02, z1: ROOF + 2.2 }, 0.68) }
  }

  // ----- glass box: the skin
  const W = face(NW, CORNER), S = face(CORNER, SE)
  {
    const cuts = [0, KINK, FOOT, W.L], T = 0.35
    for (let i = 0; i < 3; i++) poly(teal, [W.P(W.L - cuts[i], edge(cuts[i]), 0), W.P(W.L - cuts[i], TOP, 0), W.P(W.L - cuts[i + 1], TOP, 0), W.P(W.L - cuts[i + 1], edge(cuts[i + 1]), 0)], [-1, 0, 0])
    panel(teal, S, { s0: 0, s1: S.L, z0: HIGH, z1: TOP }, 0)
    // coping, inner side, terrace
    const o: XY[] = [NW, CORNER, SE, [SE[0], -21], [HX0 + 0.4, -21], [HX0 + 0.4, 10.9]]
    const q: XY[] = [[-23 + T, 10.9], [-23 + T, CORNER[1] + 0.24], [SE[0] - T, SE[1] + 0.5], [SE[0] - T, -21], [HX0 + 0.4, -21], [HX0 + 0.4, 10.9]]
    for (let i = 0; i < 3; i++) {
      const F = face(o[i], o[i + 1])
      poly(dark, [at(o[i], TOP), at(o[i + 1], TOP), at(q[i + 1], TOP), at(q[i], TOP)], up)
      poly(dark, [at(q[i], TOP), at(q[i + 1], TOP), at(q[i + 1], ROOF), at(q[i], ROOF)], [-F.n[0], -F.n[1], 0])
    }
    flat(roof, q, ROOF)
    // joints: fine dark lines between the panes, as on the facade; every second one far off
    const nW = 18, nS = 16
    const lines = (n: number, L: number) => Array.from({ length: n }, (_: unknown, i: number) => 0.6 + ((L - 0.6) * i) / n)
    const jw = detail ? 0.03 : 0.07, pr = 0.06
    const vW = lines(nW, W.L), vS = lines(nS, S.L), step = detail ? 1 : 2
    for (let i = detail ? 0 : 1; i < nW; i += step) box(dark, W, W.L - vW[i] - jw, W.L - vW[i] + jw, edge(vW[i] - jw) + 0.02, TOP, 0, pr, 'b')
    for (let i = detail ? 0 : 1; i < nS; i += step) box(dark, S, vS[i] - jw, vS[i] + jw, HIGH, TOP, 0, pr, 'b')
    for (let r = 1; r < 6; r++) {
      const z = TOP - r * ROW, end = r < 4 ? 0 : KINK + ((HIGH - z + jw) * (FOOT - KINK)) / (HIGH - LOW)
      box(dark, W, 0, W.L - end - (r < 4 ? 0 : 0.1), z - jw, z + jw, 0, pr - 0.005, 'r')
      if (r < 4) box(dark, S, 0, S.L, z - jw, z + jw, 0, pr - 0.005, 'l')
    }
    // the edge trim at the corner and round the slanted lower edge
    for (let i = 0; i < 3; i++) { const [a, b] = [cuts[i], cuts[i + 1]]; slat(dark, W, W.L - b, W.L - a, edge(b), edge(a), 0.12, pr + 0.02) }
    poly(dark, [W.P(0, LOW, 0), W.P(0, LOW, pr + 0.02), W.P(0, LOW + 0.12, pr + 0.02), W.P(0, LOW + 0.12, 0)], [0, 1, 0]) // the trim's far end
    box(dark, S, 0, S.L, HIGH, HIGH + 0.12, 0, pr + 0.02, 'l')
    // coloured light tubes behind every second pane, stepping by a pane from row to row
    const tw = detail ? 0.13 : 0.2
    const tube = (F: Face, s: number, z0: number, z1: number) => box(neon, F, s - tw, s + tw, z0 + 0.12, z1 - 0.12, 0, 0.065)
    for (let r = 0; r < 6; r++) {
      const z1 = TOP - r * ROW
      for (let i = r % 2; i < nW; i += 2) { const s = vW[i] + (W.L - 0.6) / nW / 2, z0 = Math.max(z1 - ROW, edge(s - tw) + 0.1); if (z1 - z0 > 0.8) tube(W, W.L - s, z0, z1) }
      if (r < 4) for (let i = r % 2; i < nS; i += 2) tube(S, vS[i] + (S.L - 0.6) / nS / 2, z1 - ROW, z1)
    }
    // clamps where the panes meet
    if (detail) for (let r = 1; r < 6; r++) {
      const z = TOP - r * ROW
      for (const s of vW) if (z > edge(s) + 0.3) box(pale, W, W.L - s - 0.09, W.L - s + 0.09, z - 0.09, z + 0.09, 0, 0.135)
      if (r < 4) for (const s of vS) box(pale, S, s - 0.09, s + 0.09, z - 0.09, z + 0.09, 0, 0.135)
    }
    // the box's narrow ends
    poly(dark, [at(SE, HIGH), at([SE[0], -30.3], HIGH), at([SE[0], -30.3], TOP), at(SE, TOP)], [1, 0, 0])
    poly(dark, [at(NW, LOW), at([-21.4, 10.9], LOW), at([-21.4, 10.9], TOP), at(NW, TOP)], [0, 1, 0])
    if (detail) for (let k = 1; k < 24; k++) block(dark, -22.95, -21.6, 10.9, 10.98, LOW + 0.75 * k, LOW + 0.75 * k + 0.12)
    block(dark, -22.7, HX0 + 0.2, 10.62, 10.895, ROOF - 0.05, TOP - 0.01, 'b')
    // terrace: railing, fan, ducts
    if (detail) {
      railing(pale, [[-20.4, 9.6], [-20.4, -21.6], [-19.0, -22.8], [4.2, -31.4]], ROOF, 1.0, 2.6, 1)
      box(dark, face([-9, -25.4], [-5, -25.4]), 0, 4, ROOF - 0.05, ROOF + 0.3, -1.3, 0, 'b')
      for (const [x, y] of [[1.2, -26], [3.2, -26]] as XY[]) block(pale, x - 0.25, x + 0.25, y - 0.25, y + 0.25, ROOF - 0.05, ROOF + 1.1, 'b')
    }
    fan(pale, detail ? dark : null, -2.8, -25.1, ROOF - 0.05, 0.6, 1.9, detail ? 12 : 8)
    fan(pale, detail ? dark : null, -21.4, 8.2, ROOF - 0.05, 0.6, 1.9, detail ? 12 : 8)
  }

  const GX = -21.55, GY = -22.07 // the foyer's glass corner
  // ----- under the glass box: dark soffit, glazed foyer, recessed entrance
  {
    const PX = -10.6, off = GY - CORNER[1] // the foyer's glass ends at the portal
    const ky = CORNER[1] + KINK, fy = CORNER[1] + FOOT
    poly(dark, [at(CORNER, HIGH), at(SE, HIGH), at([SE[0], GY], HIGH), at([GX, GY], HIGH)], down)
    poly(dark, [at(CORNER, HIGH), at([GX, GY], HIGH), at([GX, ky], HIGH), at([-23, ky], HIGH)], down)
    poly(dark, [at([-23, ky], HIGH), at([GX, ky], HIGH), at([GX, fy], LOW), at([-23, fy], LOW)], down)
    poly(dark, [at([-23, fy], LOW), at([GX, fy], LOW), at([GX, 10.9], LOW), at([-23, 10.9], LOW)], down)
    // paving
    flat(dark, [[GX, 10.9], [GX - 0.35, 10.9], [-22.35, -22.75], [SE[0], -33.0], [SE[0], GY], [GX, GY]], FLOOR)
    for (const [a, b] of [[[GX - 0.35, 10.9], [-22.35, -22.75]], [[-22.35, -22.75], [SE[0], -33.0]]] as [XY, XY][]) { const F = face(a, b); panel(dark, F, { s0: 0, s1: F.L, z0: 0, z1: FLOOR }, 0) }
    poly(dark, [at([GX, 10.9], 0), at([GX - 0.35, 10.9], 0), at([GX - 0.35, 10.9], FLOOR), at([GX, 10.9], FLOOR)], [0, 1, 0]) // its far end
    // long glass wall under the slanting edge
    const G = face([GX, 10.9], [GX, GY]) // s from the far end
    const zt = (s: number) => edge(G.L - s + off)
    const br = [0, 10.9 - fy, 10.9 - ky, G.L]
    for (let i = 0; i < 3; i++) poly(win, [G.P(br[i], FLOOR, 0), G.P(br[i + 1], FLOOR, 0), G.P(br[i + 1], i === 0 ? LOW : HIGH, 0), G.P(br[i], i === 2 ? HIGH : LOW, 0)], [-1, 0, 0])
    const E = face([GX, GY], [PX, GY])
    panel(win, E, { s0: 0, s1: E.L, z0: FLOOR, z1: HIGH }, 0)
    const p = detail ? 0.04 : 0.08, d = 0.07
    const nG = detail ? 14 : 7, nE = detail ? 5 : 3
    for (let i = 0; i <= nG; i++) { const s = (G.L * i) / nG, a = Math.max(0, s - p), b = Math.min(G.L, s + p), t = Math.min(zt(a), zt(b)); if (t > FLOOR + 0.5) box(pale, G, a, b, FLOOR, t, 0, d, 'b') }
    for (let i = 0; i <= nE; i++) { const s = (E.L * i) / nE; box(pale, E, Math.max(0, s - p), Math.min(E.L, s + p), FLOOR, HIGH, 0, d, 'bt') }
    const lev = detail ? [0.95, 1.85, 2.75, 5.05, 5.95, 6.8] : [2.3, 5.4]
    for (const h of lev) {
      const z = FLOOR + h, s0 = z < LOW - 0.2 ? 0 : G.L + off - (KINK + ((HIGH - z - 0.1) * (FOOT - KINK)) / (HIGH - LOW))
      box(pale, G, Math.max(0, s0), G.L, z - p, z + p, 0, d - 0.015); box(pale, E, 0, E.L, z - p, z + p, 0, d - 0.015)
    }
    // green enamelled band at the gallery floor
    { const z = FLOOR + 3.6, s0 = G.L + off - (KINK + ((HIGH - z - 0.45) * (FOOT - KINK)) / (HIGH - LOW)); box(teal, G, s0 + 0.13, G.L + 0.04, z, z + 0.62, 0, 0.06 + (detail ? 0.075 : 0.085)); box(teal, E, -0.04, E.L, z, z + 0.62, 0, 0.06 + (detail ? 0.075 : 0.085), 'r') }
    // door in the long side near the corner
    if (detail) { const s = G.L - 5.2; box(pale, G, s, s + 1.3, FLOOR, FLOOR + 2.65, 0, 0.17, 'b'); panel(win, G, { s0: s + 0.12, s1: s + 1.18, z0: FLOOR + 0.1, z1: FLOOR + 2.5 }, 0.235) }
    // stone portal
    const Q = face([PX, GY], [PX + 3.4, GY])
    box(pale, Q, 0, Q.L, FLOOR, FLOOR + 3.7, 0, 1.1, 'b')
    panel(win, Q, { s0: 0.4, s1: Q.L - 0.4, z0: FLOOR + 0.05, z1: FLOOR + 2.9 }, 1.17)
    for (const s of detail ? [0.4, 1.27, 2.13, 3.0] : [1.7]) box(pale, Q, s - 0.05, s + 0.05, FLOOR, FLOOR + 2.9, 1.1, 1.25, 'b')
    if (detail) lettering(dark, { ...Q, P: (s: number, z: number, d: number): V3 => Q.P(s, z, d + 1.1) }, 'KONZERTHAUS DORTMUND', { s0: 0.3, z: FLOOR + 3.15, width: Q.L - 0.6, cap: 0.26, stroke: 0.05, depth: 0.05 })
    // black wall over and beside the portal, turning out to the street as louvres
    const K = face([PX, GY], [-2, GY]), J = face([-2, GY], [4.4, -31.0]), M = face([4.4, -31.0], [SE[0], -31.0])
    for (const F of [K, J, M]) panel(dark, F, { s0: 0, s1: F.L, z0: FLOOR, z1: HIGH }, 0)
    block(dark, SE[0] - 0.25, SE[0] - 0.002, -33.2, -30.2, 0, HIGH, 'tb')
    const nl = detail ? 26 : 5
    for (let i = 1; i <= nl; i++) { const z = FLOOR + (7.3 * i) / (nl + 0.5); box(dark, J, 0.1, J.L - 0.05, z, z + (detail ? 0.12 : 0.4), 0, 0.14, 'l') }
    // five round concrete columns along the street
    for (let k = 0; k < 5; k++) { const c = S.P(5.2 + 4.75 * k, 0, -1.3); column(pale, c[0], c[1], FLOOR - 0.05, HIGH, 0.3, detail ? 12 : 6) }
  }

  // ----- white side wall towards the office building, over a recessed ground floor
  {
    const C: XY[] = [[-21.4, 10.9], [HX1, 10.9], [5.4, 32.4], [0.9, 28.6], [0.3, 29.1], [-0.9, 28], [-2.3, 29.5], [-4.6, 27.35], [-7.3, 27.35], [-9.7, 30.15], [-21.4, 30.15]]
    roofed(pale, roof, C, 0, TOP, { h: 0.35, skip: [0, 1, 10] })
    { const F = face(C[1], C[2]); const a = 23.4 - 10.9, b = 27.2 - 10.9, zw = Z(86.85)
      panel(dark, F, { s0: a - 0.5, s1: b, z0: 0, z1: TOP }, 0); panel(pale, F, { s0: b, s1: F.L, z0: 0, z1: TOP }, 0)
      box(win, F, b + 1.1, b + 2.9, zw + 0.02, TOP - 0.8, 0, 0.07, 'b')
      for (let i = 1; i < (detail ? 10 : 4); i++) { const z = zw + ((TOP - 0.8 - zw) * i) / (detail ? 10 : 4); box(pale, F, b + 1.1, b + 2.9, z - 0.04, z + 0.04, 0, 0.135, 'lr') }
      // the passage: shop window, menu case, emergency exit
      box(dark, F, a + 0.9, b + 0.6, 0, Z(85.9), 0, 0.16, 'tb'); box(win, F, a + 1.4, b - 0.7, Z(83.1), Z(85.3), 0.1, 0.23)
      box(dark, F, b + 1.2, b + 3.2, 0, Z(85.2), 0, 0.07, 'b') }
    const F = face([-21.4, 30.15], [-21.4, 10.9]), zu = Z(86.2)
    // pier, tall glazed slot, wall, dark slot
    panel(pale, F, { s0: 0, s1: 0.9, z0: 0, z1: TOP }, 0)
    panel(pale, F, { s0: 0.9, s1: 2.9, z0: TOP - 0.6, z1: TOP }, 0)
    panel(pale, F, { s0: 2.9, s1: 18.2, z0: zu, z1: TOP }, 0)
    panel(dark, F, { s0: 18.2, s1: F.L, z0: zu, z1: TOP }, 0)
    panel(win, F, { s0: 0.9, s1: 2.9, z0: 0, z1: TOP - 0.6 }, -0.35)
    poly(pale, [F.P(0.9, 0, 0), F.P(0.9, TOP - 0.6, 0), F.P(0.9, TOP - 0.6, -0.35), F.P(0.9, 0, -0.35)], [0, -1, 0])
    poly(pale, [F.P(2.9, zu, 0), F.P(2.9, TOP - 0.6, 0), F.P(2.9, TOP - 0.6, -0.35), F.P(2.9, zu, -0.35)], [0, 1, 0])
    poly(pale, [F.P(0.9, TOP - 0.6, 0), F.P(2.9, TOP - 0.6, 0), F.P(2.9, TOP - 0.6, -0.35), F.P(0.9, TOP - 0.6, -0.35)], down)
    const nb = detail ? 13 : 6
    for (let i = 1; i < nb; i++) { const z = ((TOP - 0.6) * i) / nb; box(pale, F, 0.9, 2.9, z - 0.05, z + 0.05, -0.35, -0.25, 'l') }
    if (detail) box(dark, F, 16.6, 17.5, Z(90), Z(91), 0, 0.07)
    // ground floor set back under it
    poly(dark, [F.P(2.9, zu, 0), F.P(F.L, zu, 0), F.P(F.L, zu, -1.9), F.P(2.9, zu, -1.9)], down)
    const R = { ...F, P: (s: number, z: number, d: number): V3 => F.P(s, z, d - 1.9) }
    panel(dark, R, { s0: 2.9, s1: F.L, z0: 0, z1: zu }, 0)
    poly(dark, [F.P(2.9, 0, -0.35), F.P(2.9, 0, -1.9), F.P(2.9, zu, -1.9), F.P(2.9, zu, -0.35)], [0, -1, 0])
    poly(win, [at([-21.4, 10.9], 0), at([-19.5, 10.9], 0), at([-19.5, 10.9], zu), at([-21.4, 10.9], zu)], [0, 1, 0]); poly(win, [at([GX, 10.9], 0), at([-21.4, 10.9], 0), at([-21.4, 10.9], LOW), at([GX, 10.9], LOW)], [0, 1, 0])
    for (const s of [4.2, 7.4, 10.6]) box(win, R, s, s + 2.6, FLOOR + 0.2, Z(85.6), 0, 0.07, 'b')
    // steps up to the side doors
    const st = detail ? 6 : 2
    for (let i = 0; i < st; i++) box(pale, R, 13.4 + (2.4 * i) / st, 17.6, i ? 0.35 + (1.3 * i) / st : 0, 0.35 + (1.3 * (i + 1)) / st, 0, 1.6, 'b')
    box(win, R, 15.9, 17.4, 1.65, 3.8, 0, 0.07, 'b')
    if (detail) { const y = 30.15; railing(pale, [[-21.2, y - 13.5], [-21.2, y - 17.5]], 1.65, 1.0, 1.4, 1) }
  }

  // ----- back of the house: glazed strips, white stair block, low wings
  const glaze = (x0: number, x1: number, y0: number, y1: number, z: number, n: number) => {
    poly(teal, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], up)
    const m = detail ? n : Math.round(n / 3)
    for (let i = 0; i <= m; i++) { const y = y0 + 0.06 + ((y1 - y0 - 0.12) * i) / m, w = detail ? 0.05 : 0.1; block(pale, x0, x1, y - w, y + w, z, z + 0.1, 'blr') }
  }
  glaze(HX1, 9.4, 3.4, 23.4, Z(102), 17)
  glaze(SE[0], 9.85, -30.3, -16.2, Z(102.0), 12)
  panel(dark, face([SE[0], -30.3], [SE[0], -21]), { s0: 0, s1: 9.3, z0: Z(101.9), z1: TOP }, 0)
  glaze(HX1, 10, -13.9, -4.2, Z(101.45), 9)
  const curtain = (F: Face, z0: number, z1: number, rows: number, cols: number) => {
    panel(win, F, { s0: 0, s1: F.L, z0, z1 }, 0)
    const w = detail ? 0.04 : 0.08
    for (let i = 1; i < rows; i++) { const z = z0 + ((z1 - z0) * i) / rows; box(pale, F, 0, F.L, z - w, z + w, 0, 0.07, 'lr') }
    for (let i = 1; i < cols; i++) { const s = (F.L * i) / cols; box(pale, F, s - w, s + w, z0, z1 - 0.02, 0, 0.085, 'b') }
    box(pale, F, 0, F.L, z1 - 0.12, z1 + 0.18, -0.05, 0.12, 'lr')
  }
  curtain(face([SE[0], -30.3], [9.2, -30.3]), 0, Z(102), detail ? 16 : 7, detail ? 3 : 2)

  // back entrance: passage under a balcony with the house's name on it
  {
    const B: XY[] = [[5.45, 23.4], [9.35, 23.4], [9.35, 27.5], [9.1, 29.7], [5.8, 33.2], [5.45, 32.4]]
    const zb = Z(85.9), zt = Z(86.85)
    curtain(face([9.4, 23.4], [HX1, 23.4]), zt, Z(102), detail ? 12 : 5, 1)
    flat(pale, B, zt); flat(dark, B, zb, false)
    for (const i of [2, 3, 4]) { const F = face(B[i], B[i + 1]); panel(pale, F, { s0: 0, s1: F.L, z0: zb, z1: zt }, 0) }
    { const F = face([9.4, 24.2], [HX1 - 0.15, 24.2]); panel(dark, F, { s0: 0, s1: F.L, z0: 0, z1: zb }, 0); box(win, F, 0.5, F.L - 0.5, Z(82.85), Z(85.2), 0, 0.07, 'b'); for (const k of detail ? [0.2, 0.4, 0.6, 0.8] : [0.5]) { const s = 0.5 + (F.L - 1) * k; box(pale, F, s - 0.05, s + 0.05, Z(82.85), Z(85.2), 0, 0.14, 'b') } }
    if (detail) {
      const F = face(B[3], B[4])
      lettering(dark, F, 'KONZERTHAUS DORTMUND', { s0: 0.4, z: zb + 0.28, width: F.L - 0.8, cap: 0.4, stroke: 0.09, depth: 0.08 })
      railing(pale, [[9.2, 27.6], [8.98, 29.62], [5.84, 32.96]], zt, 1.05, 1.5, 3)
    }
  }
  // white angled wall and the roof behind it
  const V: XY[] = [[9.4, 3.2], [15.3, 2.4], [14.1, 13], [12.3, 20], [9.95, 27.5], [9.4, 27.5]]
  roofed(pale, roof, V, 0, Z(103.1), { h: 0.9, w: 0.2, skip: [0] })
  // low wing along the back street
  const L: XY[] = [[15.0, 2.2], [22, 1.35], [25.4, 1.4], [28.67, -2.03], [33.48, 2.48], [12.4, 25], [11.0, 24.0], [12.1, 20], [13.9, 13]]
  roofed(pale, roof, L, 0, Z(98.45), { h: 0.45, skip: [6, 7, 8, 0] })
  { const F = face(L[4], L[5]); box(dark, F, 0.05, F.L - 0.05, 0, Z(83.1), 0, 0.06, 'b') }
  // louvres over the back entrance's inner corner
  { const F = face(L[5], L[6]), n = detail ? 40 : 8; panel(dark, F, { s0: 0.12, s1: F.L, z0: 0, z1: Z(97.6) }, 0.07); for (let i = detail ? 2 : 1; i < n; i++) { const z = (Z(97.6) * i) / n; box(dark, F, 0.12, F.L, z, z + 0.1, 0.07, 0.16) } }
  block(pale, 27.0, 28.1, 1.7, 2.8, Z(97.9), Z(98.9), 'b'); block(pale, 30.0, 30.8, 2.5, 3.2, Z(97.9), Z(98.7), 'b')
  // white tapering block across the back
  {
    const p: XY[] = [[HX1 - 0.2, -5.03], [22, -2.2], [22, 1.4], [HX1 - 0.2, 4.45]], z = Z(111.85)
    p.forEach((a: XY, i: number) => { if (i === 3) return; const F = face(a, p[(i + 1) % 4]); panel(pale, F, { s0: 0, s1: F.L, z0: 0, z1: z }, 0); box(dark, F, 0, F.L, z - 0.22, z + 0.02, 0, 0.1) })
    flat(pale, p, z)
    if (detail) for (const t of [0.5]) bar(dark, [HX1, -0.3, z + 0.02], [21.95, -0.4, z + 0.02], 0.12)
  }
  // plant wing
  {
    const Y: XY[] = [[9.8, -19.2], [13.5, -19.2], [15.54, -11.2], [26.15, -11.2], [26.15, -1.9], [22, -1.9], [21, -1.5], [9.8, -3.6]]
    roofed(pale, roof, Y, 0, Z(105.75), { h: 0.45, w: 0.3 })
    roofed(pale, roof, [[HX1 - 0.1, -16.2], [9.85, -16.2], [9.85, -13.9], [HX1 - 0.1, -13.9]], Z(100), Z(105.45), { h: 0.3, w: 0.25, skip: [1, 3] })
    const zr = Z(105.3)
    block(pale, 12.9, 20.4, -5.9, -5.2, zr - 0.1, Z(106.3), 'b'); block(pale, 19.7, 20.4, -5.2, -2.6, zr - 0.1, Z(106.3), 'b')
    for (const x of [17.7, 21.2]) block(pale, x, x + 2.6, -9.8, -8.3, zr - 0.1, zr + 0.65, 'b')
    block(pale, 10.5, 13.3, -15.3, -7.4, zr + 0.5, Z(108.1)); for (const x of [10.7, 12.9]) for (const y of [-14.8, -11.4, -8.1]) block(pale, x, x + 0.2, y, y + 0.2, zr - 0.05, zr + 0.55, 'bt')
    for (const x of [11.2, 12.6]) for (let i = 0; i < 6; i++) { const y = -14.6 + 1.29 * i, k = detail ? 10 : 6, r = 0.52; const ring = Array.from({ length: k }, (_: unknown, j: number): XY => [x + r * Math.cos((2 * Math.PI * j) / k), y + r * Math.sin((2 * Math.PI * j) / k)]); prism(dark, ring, Z(108.05), Z(108.1) + 0.12) }
  }
  // sloping white roof against the party wall
  {
    const a: XY = [9.2, -33.5], b: XY = [9.6, -33.6], c: XY = [16.1, -19.1], d: XY = [15.1, -12.6], e: XY = [9.2, -18.9], lo = Z(102.3), hi = Z(104.3)
    poly(pale, [at(a, lo), at(b, hi - 1.2), at(c, hi), at(e, lo)], up); poly(pale, [at(e, lo), at(c, hi), at(d, hi)], up)
    { const F = face(b, c); poly(pale, [F.P(0, 0, 0), F.P(F.L, 0, 0), F.P(F.L, hi, 0), F.P(0, hi - 1.2, 0)], [F.n[0], F.n[1], 0]) }
    { const F = face(c, d); panel(pale, F, { s0: 0, s1: F.L, z0: 0, z1: hi }, 0) }
    { const F = face(a, b); poly(pale, [F.P(0, 0, 0), F.P(F.L, 0, 0), F.P(F.L, hi - 1.2, 0), F.P(0, lo, 0)], [F.n[0], F.n[1], 0]) }
    poly(pale, [at(e, 0), at(a, 0), at(a, lo), at(e, lo)], [-1, 0, 0])
  }

  return [
    { part: teal, material: finish('konzerthaus-pane-green', 0xa9dccf) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('konzerthaus-black', 0x3b3e42) },
    { part: pale, material: finish('konzerthaus-white', 0xe6e6e1) },
    { part: roof, material: finish('konzerthaus-gravel', 0xc3b3a0) },
    { part: neon, material: finish('neon-konzerthaus-green', 0x92d0b4) },
  ] as { part: Part; material: MaterialSpec }[]
}

/** A strip along the slanting lower edge of the skin. */
function slat(part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, h: number, d: number) {
  poly(part, [F.P(s0, z0, d), F.P(s1, z1, d), F.P(s1, z1 + h, d), F.P(s0, z0 + h, d)], [F.n[0], F.n[1], 0])
  poly(part, [F.P(s0, z0 + h, 0), F.P(s1, z1 + h, 0), F.P(s1, z1 + h, d), F.P(s0, z0 + h, d)], [0, 0, 1])
  poly(part, [F.P(s0, z0, 0), F.P(s1, z1, 0), F.P(s1, z1, d), F.P(s0, z0, d)], [0, 0, -1])
}
function prism(part: Part, ring: XY[], z0: number, z1: number, cap = true) {
  ring.forEach((a: XY, i: number) => { const F = face(a, ring[(i + 1) % ring.length]); panel(part, F, { s0: 0, s1: F.L, z0, z1 }, 0) })
  if (cap) flat(part, ring, z1)
}
const circle = (x: number, y: number, r: number, n: number): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => [x + r * Math.cos((2 * Math.PI * (i + 0.5)) / n), y + r * Math.sin((2 * Math.PI * (i + 0.5)) / n)])
const column = (part: Part, x: number, y: number, z0: number, z1: number, r: number, n: number) => prism(part, circle(x, y, r, n), z0, z1, false)
/** A round roof fan: a drum, a dark gap and a wider cowl. */
function fan(part: Part, gap: Part | null, x: number, y: number, z: number, r: number, h: number, n: number) {
  if (!gap) { prism(part, circle(x, y, r, n), z, z + h); return }
  prism(part, circle(x, y, r * 0.85, n), z, z + h * 0.55)
  prism(gap, circle(x, y, r * 0.75, n), z + h * 0.5, z + h * 0.72, false)
  prism(part, circle(x, y, r, n), z + h * 0.7, z + h)
  for (const [a, b, c] of earclip(circle(x, y, r, n))) { const q = circle(x, y, r, n), w = z + h * 0.7; part.tri(at(q[a], w), at(q[c], w), at(q[b], w)) }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const file = `models/dortmund-konzerthaus${detail ? '.detail' : ''}.glb`
    const parts = build(detail)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb('dortmund-konzerthaus', parts, { license: 'CC0-1.0' }))
    console.log(file, parts.reduce((n: number, p) => n + p.part.triangles, 0), 'triangles', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
