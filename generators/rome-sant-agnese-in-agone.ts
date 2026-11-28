/**
 * Sant'Agnese in Agone, Piazza Navona, Rome: procedural, CC0-1.0, no
 * textures.
 *   bun generators/rome-sant-agnese-in-agone.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 266.2: the
 * model's x runs along the facade (OSM edges at 356.2 degrees), -y faces
 * Piazza Navona (east). Origin: the centroid of the OSM outline
 * way/52333460, 12.472570, 41.898716.
 *
 * Modelled: Borromini's front (1653-57, finished by Rainaldi): the central
 * bay standing forward with four giant Corinthian columns, the portal and
 * the pediment, the concave wings curving back to the towers with their
 * columns, side doors and oval windows, the entablature, attic and
 * balustrade, the papal arms; the two bell towers rising from the facade's
 * ends (square belfry stage with arched openings and corner columns, the
 * round upper stage ringed by columns, lead caps, balls, crosses); the
 * tall drum with eight bold buttresses of paired columns and pedimented windows;
 * the raised dome with eight pale ribs; the lantern ringed by columns, its
 * cap and cross; the church and its wings under a terracotta deck.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: the outline way/52333460
 *   (building=church), the parts way/60575536 (dome: the drum 27.5 m across
 *   its buttresses), way/125988156 (cupola: the lantern's place),
 *   way/125988173, and the towers way/125988197 and way/661996989; no
 *   heights.
 * - Published: it.wikipedia and en.wikipedia "Sant'Agnese in Agone"
 *   (Borromini 1653-57, Rainaldi; towers by G. M. Baratta); the dome's
 *   height is given as 61 m (romatoday.it) or ~45 m (romainfo.org), so the
 *   heights come from the photos (below).
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Wolfgang Moroder, "Piazza Navona Sant'Agnese in Agone fontana dei
 *     Fiumi Roma.jpg", CC BY-SA 3.0 (the front and towers from the
 *     north-east; 16 px/m on the 6.3 m towers: entablature 14, attic 18,
 *     towers to ~41);
 *     https://commons.wikimedia.org/wiki/File:Piazza_Navona_Sant%27Agnese_in_Agone_fontana_dei_Fiumi_Roma.jpg
 *   2 Jebulon, "Sant'Agnese in Agone facade, Rome, Italy.jpg", CC0 (the
 *     facade's order, wings, portal, towers' stages);
 *     https://commons.wikimedia.org/wiki/File:Sant%27Agnese_in_Agone_facade,_Rome,_Italy.jpg
 *   3 Krzysztof Golik, "Sant'Agnese in Agone from Gianicolo Hill (3).jpg",
 *     CC BY-SA 4.0 (the drum and dome from the west, telephoto: 12.5 px/m
 *     on the 27.5 m drum; dome base 23 m, rise 14.8 m, lantern ~7.5 m);
 *     https://commons.wikimedia.org/wiki/File:Sant%27Agnese_in_Agone_from_Gianicolo_Hill_(3).jpg
 *   4 Jebulon, "Church Sant'Agnese in Agone, Dome and towers, Rome,
 *     Italy.jpg", CC BY-SA 3.0, and Alvesgaspar, "Sant'Agnese in Agone May
 *     2022-1.jpg", CC BY-SA 4.0 (dome, ribs, lantern, towers close up).
 *
 * Numbers
 * - From OSM: the plan, the towers, the drum's centre. The OSM dome part
 *   (27.5 m) is wider than the photos allow: photo 1 gives ~22 m across
 *   the buttresses (19 m drum) against the 6.3 m towers, so that is used.
 * - Measured on the photos: entablature 14, attic 18, body 19, drum to
 *   32.5, dome 33.5-45.7 (rise 1.38 of the base radius, photo 3), lantern
 *   to 51.9, cross ~58 (published 61 m or ~45 m); towers: clock stage to
 *   23, first open stage to 31, round open stage to 37.5, spire, ball and
 *   cross to 46 (photos 1, 2: the towers reach about the drum's cornice).
 * - Lead review (2026-11-28): the concave wings now curve back ~3 m behind
 *   the central bay (photo 2; OSM draws them shallower), each with a giant
 *   column at its ends; the drum's paired columns are bold piers; the
 *   dome's lead a lighter warm grey with white ribs.
 * - Estimated: the drum's height above the roofs (photo 3 shows its top
 *   13 m only), the rear (not photographed square on), the roof deck.
 *
 * Night: the facade, towers and dome are floodlit.
 */

// The church's outline (OSM way/52333460) in the model frame.
const BODY_RING: XY[] = [[31.59, -5.57], [26.5, -5.68], [26.52, 3.7], [26.84, 16.73], [-20.0, 18.13], [-23.89, 18.18], [-27.12, 18.27], [-27.23, 10.17], [-27.43, -2.76], [-27.66, -18.61], [-9.62, -18.61], [-9.53, -16.45], [-7.5, -13.6], [-4.5, -12.6], [-1.5, -13.6], [0.5, -15.7], [6.5, -15.7], [12.5, -15.7], [14.5, -13.6], [17.6, -12.6], [20.6, -13.6], [22.69, -16.54], [22.76, -18.6], [31.5, -18.61]]
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { extrude, prism, rect, smooth, type XY } from './dc-wwii-memorial'

const TAU = Math.PI * 2

const stone = new Part() // travertine
const trim = new Part() // columns, cornices, balustrades, pediments, the dome's ribs
const tiles = new Part() // terracotta roofs
const lead = new Part() // the dome and the towers' caps
const glazing = new Part() // windows, belfry openings, doors

function tri(p: Part, a: V3, b: V3, c: V3, dir: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) { tri(p, a, b, c, dir); tri(p, a, c, d, dir) }
function lathe(p: Part, cx: number, cy: number, prof: Array<[number, number]>, n: number, phase = 0, crease = 100) {
  smooth(p, m => m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
    const a = phase + (TAU * i) / n
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
  }))), crease)
}
/** A flat opening on a vertical plane at(u, z) facing dir; round-headed if `round`. */
function opening(p: Part, at: (u: number, z: number) => V3, dir: V3, cu: number, w: number, z0: number, z1: number, round: boolean) {
  const h = w / 2, spring = round ? z1 - h : z1
  quad(p, at(cu - h, z0), at(cu + h, z0), at(cu + h, spring), at(cu - h, spring), dir)
  if (round) for (let k = 0; k < 6; k++) {
    const a0 = (Math.PI * k) / 6, a1 = (Math.PI * (k + 1)) / 6
    tri(p, at(cu, spring), at(cu + h * Math.cos(a0), spring + h * Math.sin(a0)), at(cu + h * Math.cos(a1), spring + h * Math.sin(a1)), dir)
  }
}
/** A triangular pediment slab on a plane at(u, z, w) (w outward), d thick. */
function pediment(p: Part, at: (u: number, z: number, w: number) => V3, u0: number, u1: number, z0: number, rise: number, d: number) {
  extrude(p, [[u0, z0], [u1, z0], [(u0 + u1) / 2, z0 + rise]], 0, d, (u, v, w) => at(u, v, w))
}
/** A column on its own axis: pedestal-less shaft and a square capital. */
function column(x: number, y: number, z0: number, z1: number, r: number) {
  lathe(trim, x, y, [[r, z0], [r * 0.9, z1 - r * 0.9]], 8)
  prism(trim, rect(x, y, r * 1.25, r * 1.25), z1 - r * 0.9, z1, 0.08)
}

// ---------------------------------------------------------------- levels (header)

const ENT = 14.0, ATTIC = 18.0, BODY = 19.0
const AX = 6.2 // the facade's and dome's axis (x)
const DC: XY = [5.5, 0.6] // the dome's centre (OSM dome and lantern parts)
const DRUM0 = BODY, DRUM1 = 32.5, DRUMR = 9.5, BUT = 11.4
const DOME0 = 33.5, DOME1 = 45.7, LANT1 = 51.9

// ---------------------------------------------------------------- the body

// The church and its wings to the attic, as OSM draws them, with a cornice
// and a terracotta roof deck over the Greek cross.
extrude(stone, BODY_RING, 0, BODY, undefined, { caps: [false, true] })
prism(tiles, [[-9.0, -12.5], [22.0, -12.5], [22.0, 16.0], [-9.0, 16.0]], BODY, BODY + 1.4, 1.0)

// ---------------------------------------------------------------- the facade

// The giant Corinthian order: the central bay standing forward with four
// columns, the portal and the pediment; the concave wings with a column
// and a pilaster each, side doors and oval windows; the attic and its
// balustrade following the curve; the papal arms over the pediment.
const FY = -15.7 // the central bay's face
for (const x of [AX - 4.7, AX - 2.9, AX + 2.9, AX + 4.7]) {
  prism(stone, rect(x, FY - 0.85, 0.8, 0.8), 0, 1.0, 0.08)
  column(x, FY - 0.85, 1.0, ENT - 1.4, 0.62)
}
prism(trim, rect(AX, FY - 0.9, 6.2, 0.9), ENT - 1.4, ENT, 0.15) // entablature over the columns
const front = (u: number, z: number): V3 => [u, FY - 0.05, z]
opening(glazing, front, [0, -1, 0], AX, 2.8, 0, 6.2, false)
prism(trim, rect(AX, FY - 0.15, 2.0, 0.15), 6.2, 7.4, 0.05)
pediment(trim, (u, z, w) => [u, FY - 0.05 - w, z], 0.5, 12.0, ENT, 3.4, 1.4)
// the concave wings: segments of a curve from the central bay back to the
// towers (OSM), each with a pilaster pair, a side door and an oval window
const WING_L: XY[] = [[0.5, -15.7], [-1.5, -13.6], [-4.5, -12.6], [-7.5, -13.6], [-9.6, -16.5]]
const WING_R: XY[] = [[12.5, -15.7], [14.5, -13.6], [17.6, -12.6], [20.6, -13.6], [22.7, -16.5]]
for (const W of [WING_L, WING_R]) {
  const mid = W[2], s = W === WING_L ? -1 : 1
  const at = (u: number, z: number): V3 => [mid[0] + u, mid[1] - 0.06, z]
  opening(glazing, at, [0, -1, 0], 0, 1.8, 0, 4.6, false)
  for (let k = 0; k < 10; k++) {
    const a0 = (TAU * k) / 10, a1 = (TAU * (k + 1)) / 10
    tri(glazing, at(0, 7.2), at(0.6 * Math.cos(a0), 7.2 + 0.8 * Math.sin(a0)), at(0.6 * Math.cos(a1), 7.2 + 0.8 * Math.sin(a1)), [0, -1, 0])
  }
  for (const q of [W[1], W[3]]) column(q[0], q[1] - 0.75, 1.0, ENT - 1.4, 0.62)
  // the curved entablature and attic with its balustrade over the wing
  const pts = W.map(([x, y]) => [x, y - 0.4] as XY)
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]]
    const n: V3 = [-(b[1] - a[1]) * s, (b[0] - a[0]) * s, 0]
    const dir: V3 = n[1] > 0 ? [-n[0], -n[1], 0] : n
    quad(trim, [a[0], a[1], ENT - 1.4], [b[0], b[1], ENT - 1.4], [b[0], b[1], ENT], [a[0], a[1], ENT], dir)
    quad(trim, [a[0], a[1], ENT - 1.4], [b[0], b[1], ENT - 1.4], [b[0], b[1] + 0.4, ENT - 1.4], [a[0], a[1] + 0.4, ENT - 1.4], [0, 0, -1])
    quad(trim, [a[0], a[1], ENT], [b[0], b[1], ENT], [b[0], b[1] + 0.4, ENT], [a[0], a[1] + 0.4, ENT], [0, 0, 1])
    quad(trim, [a[0], a[1] + 0.3, ATTIC], [b[0], b[1] + 0.3, ATTIC], [b[0], b[1] + 0.3, ATTIC + 1.0], [a[0], a[1] + 0.3, ATTIC + 1.0], dir)
  }
}
// the attic over the central bay, the balustrade, the arms
prism(stone, rect(AX, FY + 0.4, 6.0, 0.4), ENT, ATTIC, 0)
prism(trim, rect(AX, FY + 0.4, 6.2, 0.55), ATTIC - 0.5, ATTIC, 0.1)
prism(trim, rect(AX, FY + 0.5, 5.8, 0.25), ATTIC, ATTIC + 1.0, 0.05)
prism(trim, rect(AX, FY + 0.3, 1.0, 0.4), ATTIC, ATTIC + 2.6, 0.3)
lathe(trim, AX, FY + 0.3, [[0.9, ATTIC + 2.6], [0.6, ATTIC + 3.4], [0.01, ATTIC + 3.8]], 6)
// pilasters on the towers' fronts and the wings beyond, cornice everywhere
for (const x of [-17.0, -10.2, 23.4, 30.2, -27.2, -18.4]) prism(trim, rect(x, -18.75, 0.5, 0.2), 0, ENT - 1.4, 0.04)
prism(trim, [[-27.9, -19.1], [31.8, -19.1], [31.8, -14.2], [-27.9, -14.2]], ENT - 1.4, ENT - 0.6, 0.15)
for (const x of [-24.5, -21.0]) {
  const at = (u: number, z: number): V3 => [u, -18.66, z]
  opening(glazing, at, [0, -1, 0], x, 1.6, 2.0, 5.4, true)
  opening(glazing, at, [0, -1, 0], x, 1.5, 8.2, 11.4, false)
  opening(glazing, at, [0, -1, 0], x, 1.3, 15.0, 17.2, false)
}

// ---------------------------------------------------------------- the bell towers

// Rising from the facade's ends (OSM), measured on photos 1 and 2: a
// square stage to the attic, the clock stage, the first open belfry stage
// with a great arched opening on each face and columns at its corners, the
// round second open stage ringed by eight columns, and the lantern spire
// (a concave lead cap, a little lantern, ball and cross), ~46 m in all.
for (const [cx, cy] of [[-13.6, -14.85], [26.8, -14.4]] as XY[]) {
  prism(stone, rect(cx, cy, 3.6, 3.1, 0, 0.9), 0, BODY + 0.6, 0)
  prism(trim, rect(cx, cy, 3.85, 3.35, 0, 1.0), BODY + 0.1, BODY + 0.8, 0.15)
  prism(stone, rect(cx, cy, 3.2, 3.0, 0, 0.8), BODY + 0.8, 23.0, 0)
  prism(trim, rect(cx, cy, 3.4, 3.2, 0, 0.9), 23.0, 23.6, 0.12)
  for (let k = 0; k < 12; k++) { // the clock
    const a0 = (TAU * k) / 12, a1 = (TAU * (k + 1)) / 12
    tri(trim, [cx, cy - 3.05, 21.4], [cx + 1.0 * Math.cos(a0), cy - 3.05, 21.4 + 1.0 * Math.sin(a0)], [cx + 1.0 * Math.cos(a1), cy - 3.05, 21.4 + 1.0 * Math.sin(a1)], [0, -1, 0])
  }
  const h = 2.9
  prism(stone, rect(cx, cy, h, h, 0, 0.8), 23.6, 31.0, 0)
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    const at = (u: number, z: number): V3 => (dy ? [cx + u, cy + dy * (h + 0.05), z] : [cx + dx * (h + 0.05), cy + u, z])
    opening(glazing, at, [dx, dy, 0], 0, 2.6, 24.2, 30.2, true)
  }
  for (const [ox, oy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) column(cx + ox * 2.55, cy + oy * 2.55, 23.6, 30.9, 0.45)
  prism(trim, rect(cx, cy, h + 0.45, h + 0.45, 0, 1.0), 30.9, 31.8, 0.15)
  lathe(stone, cx, cy, [[2.3, 31.8], [2.3, 37.5]], 10)
  for (let k = 0; k < 8; k++) { const a = (TAU * k) / 8 + TAU / 16; column(cx + 2.65 * Math.cos(a), cy + 2.65 * Math.sin(a), 31.8, 37.5, 0.32) }
  for (let k = 0; k < 4; k++) {
    const a = (TAU * k) / 4
    opening(glazing, (u, z) => [cx + 2.33 * Math.cos(a) - u * Math.sin(a), cy + 2.33 * Math.sin(a) + u * Math.cos(a), z], [Math.cos(a), Math.sin(a), 0], 0, 1.4, 32.4, 36.9, true)
  }
  lathe(trim, cx, cy, [[3.15, 37.5], [3.15, 38.1], [2.3, 38.3]], 10)
  lathe(lead, cx, cy, [[2.3, 38.3], [1.4, 39.4], [0.85, 41.2], [0.7, 42.6]], 10)
  lathe(trim, cx, cy, [[0.75, 42.6], [0.6, 43.8], [0.75, 44.0], [0.01, 44.4]], 8)
  lathe(lead, cx, cy, [[0.01, 44.3], [0.35, 44.6], [0.01, 44.95]], 6)
  prism(lead, rect(cx, cy, 0.08, 0.08), 44.9, 46.3, 0)
  prism(lead, rect(cx, cy, 0.45, 0.08), 45.6, 45.8, 0)
}

// ---------------------------------------------------------------- the drum and dome

// The drum (OSM dome part, 27 m across its buttresses): a cylinder with
// eight buttresses of paired columns, a pedimented window between each
// pair, the entablature and a low attic; the raised dome (photos 3 and 4:
// it rises 14.8 m over a 23 m base) with eight ribs; the lantern ringed by
// columns, its cap, ball and cross.
lathe(stone, DC[0], DC[1], [[DRUMR, DRUM0], [DRUMR, DRUM1]], 16, TAU / 32)
for (let k = 0; k < 8; k++) {
  const a = (TAU * k) / 8, ca = Math.cos(a), sa = Math.sin(a)
  const bx = DC[0] + (DRUMR + 0.9) * ca, by = DC[1] + (DRUMR + 0.9) * sa
  prism(stone, rect(bx, by, 1.4, 2.6, a), DRUM0, DRUM1, 0.1)
  for (const s of [-1, 1]) column(DC[0] + (BUT - 0.7) * ca - s * 1.5 * sa, DC[1] + (BUT - 0.7) * sa + s * 1.5 * ca, DRUM0 + 0.6, DRUM1 - 0.4, 0.7)
  const b = a + TAU / 16, cb = Math.cos(b), sb = Math.sin(b)
  const at = (u: number, z: number): V3 => [DC[0] + (DRUMR + 0.06) * cb - u * sb, DC[1] + (DRUMR + 0.06) * sb + u * cb, z]
  opening(glazing, at, [cb, sb, 0], 0, 2.2, DRUM0 + 2.0, DRUM1 - 2.4, false)
  pediment(trim, (u, z, w) => [DC[0] + (DRUMR + w) * cb - u * sb, DC[1] + (DRUMR + w) * sb + u * cb, z], -1.6, 1.6, DRUM1 - 2.1, 1.1, 0.4)
}
lathe(trim, DC[0], DC[1], [[BUT + 0.1, DRUM1 - 0.4], [BUT + 0.1, DRUM1 + 0.4], [DRUMR + 0.2, DRUM1 + 0.4]], 16, TAU / 32)
lathe(stone, DC[0], DC[1], [[DRUMR + 0.2, DRUM1 + 0.4], [DRUMR + 0.2, DOME0]], 16, TAU / 32)
const DOME: Array<[number, number]> = [[DRUMR, DOME0], [9.27, DOME0 + 2.5], [8.53, DOME0 + 5.25], [7.13, DOME0 + 7.7], [5.17, DOME0 + 9.9], [2.95, DOME0 + 11.5], [1.9, DOME1]]
lathe(lead, DC[0], DC[1], DOME, 16, TAU / 32)
// the ribs: bold pale bands over the lead
for (let k = 0; k < 8; k++) {
  const a = (TAU * k) / 8 + TAU / 16, ca = Math.cos(a), sa = Math.sin(a)
  for (let j = 0; j < DOME.length - 1; j++) {
    const [r0, z0] = DOME[j], [r1, z1] = DOME[j + 1]
    const P = (r: number, z: number, s: number): V3 => [DC[0] + (r + 0.12) * ca - s * sa, DC[1] + (r + 0.12) * sa + s * ca, z]
    const w0 = 0.45, w1 = 0.45 * Math.max(0.4, r1 / DRUMR)
    quad(trim, P(r0, z0, -w0), P(r0, z0, w0), P(r1, z1, w1), P(r1, z1, -w1), [ca, sa, (r0 - r1) / Math.max(0.1, z1 - z0)])
  }
}
lathe(trim, DC[0], DC[1], [[2.15, DOME1], [2.15, DOME1 + 0.5], [1.8, DOME1 + 0.6]], 12)
lathe(stone, DC[0], DC[1], [[1.65, DOME1 + 0.6], [1.65, LANT1 - 0.6]], 12)
for (let k = 0; k < 8; k++) { const a = (TAU * k) / 8; column(DC[0] + 1.95 * Math.cos(a), DC[1] + 1.95 * Math.sin(a), DOME1 + 0.6, LANT1 - 0.6, 0.22) }
for (let k = 0; k < 4; k++) {
  const a = (TAU * k) / 4 + TAU / 16
  opening(glazing, (u, z) => [DC[0] + 1.68 * Math.cos(a) - u * Math.sin(a), DC[1] + 1.68 * Math.sin(a) + u * Math.cos(a), z], [Math.cos(a), Math.sin(a), 0], 0, 0.85, DOME1 + 1.4, LANT1 - 1.6, true)
}
lathe(trim, DC[0], DC[1], [[2.3, LANT1 - 0.6], [2.3, LANT1], [1.65, LANT1 + 0.3]], 12)
lathe(lead, DC[0], DC[1], [[1.65, LANT1 + 0.3], [1.1, LANT1 + 1.4], [0.35, LANT1 + 2.4], [0.5, LANT1 + 2.9], [0.01, LANT1 + 3.4]], 10)
prism(lead, rect(DC[0], DC[1], 0.1, 0.1), LANT1 + 3.4, LANT1 + 6.4, 0)
prism(lead, rect(DC[0], DC[1], 0.7, 0.1), LANT1 + 5.3, LANT1 + 5.55, 0)

// ---------------------------------------------------------------- write

const lit = (k: number) => (p: V3, n: V3) => (p[1] < -14 || p[2] > 27 ? 1 : k) * (n[2] > 0.7 ? 0.4 : 1)
const PARTS_OUT = [
  // Colours from photos 1-3, pulled to the palette's lightness: cream
  // travertine, whiter columns and cornices, the dome's grey lead.
  { part: stone, material: { ...finish('travertine', 0xebe2d1), floodlight: lit(0.3) } },
  { part: trim, material: { ...PALETTE.trim, floodlight: lit(0.3) } },
  { part: tiles, material: PALETTE.terracotta },
  { part: lead, material: { ...finish('lead', 0xbab4aa), floodlight: lit(0.6) } },
  { part: glazing, material: PALETTE.window },
]
const triangles = PARTS_OUT.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb("Sant'Agnese in Agone", PARTS_OUT, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 266.2, osm: 'way/52333460',
})
console.log(PARTS_OUT.map(({ part, material }) => `${material.name}: ${part.triangles}t`).join(', '))
console.log(`${triangles} triangles, ${glb.length} bytes`)
if (triangles > 6500) throw new Error(`triangle budget exceeded: ${triangles}`)
if (glb.length > 250 * 1024) throw new Error(`file budget exceeded: ${glb.length}`)
await Bun.write(new URL('../models/rome-sant-agnese-in-agone.glb', import.meta.url).pathname, glb)
