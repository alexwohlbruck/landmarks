/**
 * Sant'Andrea della Valle, Corso Vittorio Emanuele II, Rome: procedural,
 * CC0-1.0, no textures.
 *   bun generators/rome-sant-andrea-della-valle.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 359.9 (the
 * OSM edges). The facade faces north (+y) onto Piazza Sant'Andrea della
 * Valle, the apse south. Origin: the centroid of the OSM outline
 * way/25625603, 12.474330, 41.896034.
 *
 * Modelled: the Latin-cross church as OSM draws it: the nave between lower
 * side chapels, the transept, the choir and the apse, under terracotta
 * roofs with the nave's and transept's windows; Rainaldi's travertine
 * facade (1655-65) with its two orders of paired Corinthian columns, the
 * central door with its arched pediment, four statue niches, the great
 * window over the balcony, the upper blind windows, the triangular pediment
 * with the arms and angels, the low wings with finials and the single angel
 * on the west; Maderno's dome (1622): the drum with eight bold piers of
 * paired columns and pedimented windows, the entablature and attic, the
 * lead dome with sixteen white ribs, the lantern with its columns, cap,
 * ball and cross.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: the church way/25625603
 *   (building=church), the dome part way/60578699 (24.6 m across: the drum
 *   with its piers' bases; centre used); no heights.
 * - Published: the dome 71.76 m from the floor to the cross, internal
 *   diameter 16.61 m, the nave 30.78 m high inside (estateromana.com,
 *   quoting the basilica's page; other sites give 80 m); facade by Carlo
 *   Rainaldi 1655-65 (en.wikipedia "Sant'Andrea della Valle").
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Martin Falbisoner, "Sant'Andrea della Valle Front.JPG", CC BY-SA 3.0
 *     (the facade square on, 30.1 px/m over its 36.4 m: lower cornice
 *     19.3, upper order 23.3-36.5, pediment apex 44.7, cross 47.3; the
 *     columns' positions, door, niches, windows);
 *     https://commons.wikimedia.org/wiki/File:Sant%E2%80%99Andrea_della_Valle_Front.JPG
 *   2 Krzysztof Golik, "Sant'Andrea della Valle in Rome from Gianicolo Hill
 *     (4).jpg", CC BY-SA 4.0 (the drum and dome from the west, telephoto:
 *     their proportions, fitted to the published 71.76 m).
 *     https://commons.wikimedia.org/wiki/File:Sant%27Andrea_della_Valle_in_Rome_from_Gianicolo_Hill_(4).jpg
 *
 * Numbers
 * - From OSM: the plan; the dome's centre.
 * - Measured on photo 1: the facade's heights and bays (above).
 * - From photo 2 scaled to the published total: the drum ~20 m across
 *   (19.2 m wall, piers to 22 m), its cornice 46.3 (10.3 m over the roofs'
 *   ridge at 36), attic 48.8, dome 48.8-59.8 (18 m across its base),
 *   lantern to 64.8, cross 71.76.
 * - Estimated: the nave's eaves (31) and ridge (36) from the published
 *   inside height; the chapels (19); the windows; the apse's roof.
 * - Doubt: the dome's height is published as 71.76 m (the basilica) and as
 *   80 m elsewhere; the model follows the basilica.
 *
 * Night: the facade and the dome are floodlit.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { extrude, prism, rect, smooth, type XY } from './dc-wwii-memorial'

const TAU = Math.PI * 2

const stone = new Part() // travertine and stucco walls
const trim = new Part() // columns, cornices, pediments, the drum's piers, the dome's ribs
const tiles = new Part() // terracotta roofs
const lead = new Part() // the dome, the lantern's cap
const glazing = new Part() // windows and doors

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
function opening(p: Part, at: (u: number, z: number) => V3, dir: V3, cu: number, w: number, z0: number, z1: number, round: boolean) {
  const h = w / 2, spring = round ? z1 - h : z1
  quad(p, at(cu - h, z0), at(cu + h, z0), at(cu + h, spring), at(cu - h, spring), dir)
  if (round) for (let k = 0; k < 6; k++) {
    const a0 = (Math.PI * k) / 6, a1 = (Math.PI * (k + 1)) / 6
    tri(p, at(cu, spring), at(cu + h * Math.cos(a0), spring + h * Math.sin(a0)), at(cu + h * Math.cos(a1), spring + h * Math.sin(a1)), dir)
  }
}
function pediment(p: Part, at: (u: number, z: number, w: number) => V3, u0: number, u1: number, z0: number, rise: number, d: number) {
  extrude(p, [[u0, z0], [u1, z0], [(u0 + u1) / 2, z0 + rise]], 0, d, (u, v, w) => at(u, v, w))
}
function column(x: number, y: number, z0: number, z1: number, r: number) {
  lathe(trim, x, y, [[r, z0], [r * 0.9, z1 - r * 0.9]], 8)
  prism(trim, rect(x, y, r * 1.25, r * 1.25), z1 - r * 0.9, z1, 0.08)
}
/** A gable roof over a rectangle, ridge along x (alongX) or y. */
function gable(x0: number, x1: number, y0: number, y1: number, eaves: number, ridge: number, alongX: boolean, endWalls = true) {
  if (alongX) {
    const ym = (y0 + y1) / 2
    quad(tiles, [x0, y0, eaves], [x1, y0, eaves], [x1, ym, ridge], [x0, ym, ridge], [0, -1, 1])
    quad(tiles, [x0, y1, eaves], [x1, y1, eaves], [x1, ym, ridge], [x0, ym, ridge], [0, 1, 1])
    if (endWalls) for (const [x, s] of [[x0, -1], [x1, 1]] as const) tri(stone, [x, y0, eaves], [x, y1, eaves], [x, ym, ridge], [s, 0, 0])
  } else {
    const xm = (x0 + x1) / 2
    quad(tiles, [x0, y0, eaves], [x0, y1, eaves], [xm, y1, ridge], [xm, y0, ridge], [-1, 0, 1])
    quad(tiles, [x1, y0, eaves], [x1, y1, eaves], [xm, y1, ridge], [xm, y0, ridge], [1, 0, 1])
    if (endWalls) for (const [y, s] of [[y0, -1], [y1, 1]] as const) tri(stone, [x0, y, eaves], [x1, y, eaves], [xm, y, ridge], [0, s, 0])
  }
}

// Geometry is written in OSM metres east and north of 12.47436, 41.89591
// and moved onto the anchor (the outline's centroid) here.
const OX = 2.45, OY = -13.72
const X = (x: number) => x + OX, Y = (y: number) => y + OY

// ---------------------------------------------------------------- levels (header)

const AX = X(-2.5) // the church's axis
const EAVES = 31.0, RIDGE = 36.0, CHAPELS = 19.0
const DC: XY = [X(-2.4), Y(-0.6)], DR = 9.6, PIER = 11.0
const DRUM1 = 46.3, ATT = 48.8, DOME1 = 59.8, LANT1 = 64.8
const FY = Y(53.6) // the facade's plane
const L1 = 19.3, U0 = 23.3, U1 = 36.5, APEX = 44.7

// ---------------------------------------------------------------- the church

// The nave between its chapels, the transept, the choir and apse (OSM),
// under terracotta roofs; the chapels lower, with a lean-to deck.
prism(stone, [[X(-20.8), Y(12.5)], [X(15.6), Y(12.5)], [X(15.6), FY - 2.6], [X(-20.8), FY - 2.6]], 0, CHAPELS, 0)
prism(tiles, [[X(-20.8), Y(12.5)], [X(15.6), Y(12.5)], [X(15.6), FY - 2.6], [X(-20.8), FY - 2.6]], CHAPELS, CHAPELS + 1.0, 1.0)
prism(stone, [[AX - 9.3, Y(12.5)], [AX + 9.3, Y(12.5)], [AX + 9.3, FY - 2.6], [AX - 9.3, FY - 2.6]], CHAPELS, EAVES, 0)
gable(AX - 9.6, AX + 9.6, Y(10.0), FY - 2.6, EAVES, RIDGE, false, false)
prism(stone, [[X(-25.4), Y(-11.2)], [X(20.8), Y(-11.2)], [X(20.8), Y(12.5)], [X(-25.4), Y(12.5)]], 0, EAVES, 0)
gable(X(-25.6), X(21.0), Y(-11.4), Y(12.7), EAVES, RIDGE, true)
prism(stone, [[X(-13.3), Y(-21.1)], [X(8.6), Y(-21.1)], [X(8.6), Y(-11.2)], [X(-13.3), Y(-11.2)]], 0, EAVES, 0)
gable(X(-13.5), X(8.8), Y(-21.1), Y(-11.2), EAVES, RIDGE, false, false)
lathe(stone, AX + 0.1, Y(-21.1), [[10.95, 0], [10.95, EAVES]], 16, Math.PI, 30)
lathe(tiles, AX + 0.1, Y(-21.1), [[11.1, EAVES], [8.0, EAVES + 2.6], [3.0, RIDGE - 0.4], [0.01, RIDGE - 0.4]], 16, Math.PI, 30)
prism(trim, [[X(-25.6), Y(-11.4)], [X(21.0), Y(-11.4)], [X(21.0), Y(12.7)], [X(-25.6), Y(12.7)]], EAVES - 0.8, EAVES, 0.15)
// the nave's and transept's windows
for (const s of [-1, 1]) {
  for (let y = 18; y < 48; y += 7.5) opening(glazing, (u, z) => [AX + s * 9.35, Y(y) + u, z], [s, 0, 0], 0, 2.4, CHAPELS + 3.5, CHAPELS + 9.0, true)
  opening(glazing, (u, z) => [s < 0 ? X(-25.45) : X(20.85), Y(0.6) + u, z], [s, 0, 0], 0, 3.4, 18.0, 26.0, true)
}

// ---------------------------------------------------------------- the facade

// Rainaldi's travertine front (1655-65), two orders of paired Corinthian
// columns, the central door with its arched pediment, niches with statues,
// the great window over the balcony, the triangular pediment with the
// angels and arms, the low wings with their finials and the one angel.
prism(stone, [[X(-20.8), FY - 2.6], [X(15.6), FY - 2.6], [X(15.6), FY], [X(-20.8), FY]], 0, L1 - 1.0, 0)
prism(trim, [[X(-21.1), FY - 2.6], [X(15.9), FY - 2.6], [X(15.9), FY + 1.1], [X(-21.1), FY + 1.1]], L1 - 1.6, L1, 0.2)
prism(stone, [[AX - 14.0, FY - 2.6], [AX + 14.0, FY - 2.6], [AX + 14.0, FY], [AX - 14.0, FY]], L1, U1 - 1.2, 0)
prism(trim, [[AX - 14.3, FY - 2.6], [AX + 14.3, FY - 2.6], [AX + 14.3, FY + 0.9], [AX - 14.3, FY + 0.9]], U1 - 1.8, U1, 0.2)
pediment(trim, (u, z, w) => [AX + u, FY + 0.9 - w, z], -14.3, 14.3, U1, APEX - U1, 3.5)
prism(trim, rect(AX, FY - 0.5, 0.12, 0.12), APEX, APEX + 2.6, 0)
prism(trim, rect(AX, FY - 0.5, 0.75, 0.12), APEX + 1.8, APEX + 2.0, 0)
// the arms and angels in the pediment, the angels on the outer bays
prism(trim, rect(AX, FY + 0.95, 1.4, 0.3), U1 + 1.2, U1 + 4.6, 0.3)
for (const s of [-1, 1]) prism(trim, rect(AX + s * 2.5, FY + 1.0, 0.9, 0.3, s * 0.4), U1 + 0.8, U1 + 3.4, 0.25)
// the side wings' low attics and finials; the single angel (west side)
for (const s of [-1, 1]) {
  const xa = s < 0 ? X(-20.8) : X(15.6), xb = AX + s * 14.0
  prism(stone, [[Math.min(xa, xb), FY - 2.6], [Math.max(xa, xb), FY - 2.6], [Math.max(xa, xb), FY], [Math.min(xa, xb), FY]], L1, L1 + 3.2, 0)
  lathe(trim, xa - s * 0.9, FY - 0.6, [[0.6, L1 + 3.2], [0.35, L1 + 4.6], [0.01, L1 + 5.6]], 4, Math.PI / 4)
}
lathe(trim, X(-20.8) + 2.7, FY - 0.6, [[0.6, L1 + 3.2], [0.55, L1 + 5.2], [0.3, L1 + 5.5], [0.35, L1 + 6.0], [0.01, L1 + 6.4]], 6)
prism(trim, rect(X(-20.8) + 2.7, FY - 0.3, 1.2, 0.15, 0.3), L1 + 4.6, L1 + 6.6, 0) // its wings
// columns of both orders (photo 1)
for (const o of [-13.0, -11.0, -6.2, -4.2, 3.9, 5.9, 10.7, 12.7]) {
  prism(stone, rect(AX + o, FY + 0.55, 1.0, 0.55), 0, 1.4, 0.08)
  column(AX + o, FY + 0.55, 1.4, L1 - 1.6, 0.78)
  if (Math.abs(o) < 13.5) column(AX + o * 0.99, FY + 0.45, U0, U1 - 1.8, 0.68)
}
for (const o of [-16.9, 16.9]) prism(trim, rect(AX + o, FY + 0.2, 0.75, 0.2), 0, L1 - 1.6, 0.04)
prism(trim, [[AX - 14.2, FY], [AX + 14.2, FY], [AX + 14.2, FY + 0.6], [AX - 14.2, FY + 0.6]], L1, U0, 0.1) // the upper order's podium
const front = (u: number, z: number): V3 => [u, FY + 0.06, z]
opening(glazing, front, [0, 1, 0], AX, 3.8, 0, 9.3, false)
prism(trim, rect(AX, FY + 0.15, 2.6, 0.15), 9.3, 10.0, 0.04)
lathe(trim, AX, FY, [[3.0, 10.0], [3.0, 10.6]], 12, 0, 30)
for (const o of [-15.3, -8.4, 8.3, 15.2]) {
  quad(lead, [AX + o - 1.1, FY + 0.05, 5.2], [AX + o + 1.1, FY + 0.05, 5.2], [AX + o + 1.1, FY + 0.05, 9.8], [AX + o - 1.1, FY + 0.05, 9.8], [0, 1, 0])
  lathe(trim, AX + o, FY + 0.5, [[0.5, 5.3], [0.55, 7.2], [0.35, 8.3], [0.3, 8.8], [0.01, 9.4]], 6)
  pediment(trim, (u, z, w) => [AX + u, FY + w, z], o - 1.5, o + 1.5, 10.2, 1.0, 0.4)
}
opening(glazing, front, [0, 1, 0], AX, 3.2, U0 + 0.4, 29.6, false)
pediment(trim, (u, z, w) => [AX + u, FY + w, z], -2.4, 2.4, 30.4, 1.4, 0.5)
prism(trim, rect(AX, FY + 0.4, 2.0, 0.4), U0 - 0.4, U0 + 0.6, 0.06) // the balcony
for (const o of [-8.3, 8.3]) {
  quad(trim, [AX + o - 1.3, FY + 0.1, 25.0], [AX + o + 1.3, FY + 0.1, 25.0], [AX + o + 1.3, FY + 0.1, 30.0], [AX + o - 1.3, FY + 0.1, 30.0], [0, 1, 0])
  lathe(trim, AX + o, FY, [[1.5, 30.0], [1.5, 30.6]], 10, 0, 30)
}

// ---------------------------------------------------------------- the drum and dome

// Maderno's drum (1608-22): 16 bays of paired columns as bold piers, a
// window in every other bay, the entablature and attic; the dome with
// sixteen ribs and its dormer oculi; the lantern, cap, ball and cross
// (71.76 m to the cross: the basilica's own figure).
lathe(stone, DC[0], DC[1], [[DR, EAVES], [DR, DRUM1]], 16, TAU / 32)
for (let k = 0; k < 8; k++) {
  const a = (TAU * k) / 8, ca = Math.cos(a), sa = Math.sin(a)
  prism(stone, rect(DC[0] + (DR + 0.5) * ca, DC[1] + (DR + 0.5) * sa, 1.0, 2.3, a), RIDGE - 3, DRUM1, 0.1)
  for (const s of [-1, 1]) column(DC[0] + (PIER - 0.6) * ca - s * 1.35 * sa, DC[1] + (PIER - 0.6) * sa + s * 1.35 * ca, RIDGE - 3, DRUM1 - 0.4, 0.55)
  const b = a + TAU / 16, cb = Math.cos(b), sb = Math.sin(b)
  const at = (u: number, z: number): V3 => [DC[0] + (DR + 0.06) * cb - u * sb, DC[1] + (DR + 0.06) * sb + u * cb, z]
  opening(glazing, at, [cb, sb, 0], 0, 2.0, RIDGE + 1.0, DRUM1 - 2.6, false)
  pediment(trim, (u, z, w) => [DC[0] + (DR + w) * cb - u * sb, DC[1] + (DR + w) * sb + u * cb, z], -1.5, 1.5, DRUM1 - 2.3, 1.0, 0.4)
}
lathe(trim, DC[0], DC[1], [[PIER + 0.2, DRUM1 - 0.5], [PIER + 0.2, DRUM1 + 0.3], [DR + 0.3, DRUM1 + 0.3]], 16, TAU / 32)
lathe(stone, DC[0], DC[1], [[DR + 0.3, DRUM1 + 0.3], [DR + 0.3, ATT - 0.4]], 16, TAU / 32)
lathe(trim, DC[0], DC[1], [[DR + 0.5, ATT - 0.4], [DR + 0.5, ATT], [9.0, ATT]], 16, TAU / 32)
const DOME: Array<[number, number]> = [[9.0, ATT], [8.8, ATT + 2.0], [8.1, ATT + 4.4], [6.8, ATT + 6.7], [4.9, ATT + 8.7], [2.6, ATT + 10.3], [1.9, DOME1]]
lathe(lead, DC[0], DC[1], DOME, 16, TAU / 32)
for (let k = 0; k < 16; k++) {
  const a = (TAU * k) / 16, ca = Math.cos(a), sa = Math.sin(a)
  for (let j = 0; j < DOME.length - 1; j++) {
    const [r0, z0] = DOME[j], [r1, z1] = DOME[j + 1]
    const P = (r: number, z: number, s: number): V3 => [DC[0] + (r + 0.1) * ca - s * sa, DC[1] + (r + 0.1) * sa + s * ca, z]
    const w0 = 0.32 * Math.max(0.4, r0 / 9), w1 = 0.32 * Math.max(0.4, r1 / 9)
    quad(trim, P(r0, z0, -w0), P(r0, z0, w0), P(r1, z1, w1), P(r1, z1, -w1), [ca, sa, (r0 - r1) / Math.max(0.1, z1 - z0)])
  }
}
lathe(trim, DC[0], DC[1], [[2.3, DOME1], [2.3, DOME1 + 0.4], [1.9, DOME1 + 0.5]], 12)
lathe(stone, DC[0], DC[1], [[1.75, DOME1 + 0.5], [1.75, LANT1 - 0.5]], 12)
for (let k = 0; k < 8; k++) { const a = (TAU * k) / 8; column(DC[0] + 2.0 * Math.cos(a), DC[1] + 2.0 * Math.sin(a), DOME1 + 0.5, LANT1 - 0.5, 0.22) }
for (let k = 0; k < 4; k++) {
  const a = (TAU * k) / 4 + TAU / 16
  opening(glazing, (u, z) => [DC[0] + 1.78 * Math.cos(a) - u * Math.sin(a), DC[1] + 1.78 * Math.sin(a) + u * Math.cos(a), z], [Math.cos(a), Math.sin(a), 0], 0, 0.85, DOME1 + 1.2, LANT1 - 1.2, true)
}
lathe(trim, DC[0], DC[1], [[2.4, LANT1 - 0.5], [2.4, LANT1], [1.8, LANT1 + 0.3]], 12)
lathe(lead, DC[0], DC[1], [[1.8, LANT1 + 0.3], [1.1, LANT1 + 1.4], [0.35, LANT1 + 2.2], [0.5, LANT1 + 2.6], [0.01, LANT1 + 3.0]], 10)
prism(lead, rect(DC[0], DC[1], 0.1, 0.1), LANT1 + 2.9, 71.76, 0)
prism(lead, rect(DC[0], DC[1], 0.65, 0.1), 70.4, 70.65, 0)

// ---------------------------------------------------------------- write

const lit = (k: number) => (p: V3, n: V3) => (n[1] > 0.5 || p[2] > RIDGE ? 1 : k) * (n[2] > 0.7 ? 0.4 : 1)
const PARTS_OUT = [
  // Colours from photos 1 and 2, pulled to the palette's lightness: warm
  // travertine, whiter columns and cornices, terracotta roofs, the dome's
  // weathered grey lead.
  { part: stone, material: { ...finish('travertine', 0xe7ddcb), floodlight: lit(0.25) } },
  { part: trim, material: { ...PALETTE.trim, floodlight: lit(0.25) } },
  { part: tiles, material: PALETTE.terracotta },
  { part: lead, material: { ...finish('lead', 0xb3b1ab), floodlight: lit(0.5) } },
  { part: glazing, material: PALETTE.window },
]
const triangles = PARTS_OUT.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb("Sant'Andrea della Valle", PARTS_OUT, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 359.9, osm: 'way/25625603',
})
console.log(PARTS_OUT.map(({ part, material }) => `${material.name}: ${part.triangles}t`).join(', '))
console.log(`${triangles} triangles, ${glb.length} bytes`)
if (triangles > 6500) throw new Error(`triangle budget exceeded: ${triangles}`)
if (glb.length > 250 * 1024) throw new Error(`file budget exceeded: ${glb.length}`)
await Bun.write(new URL('../models/rome-sant-andrea-della-valle.glb', import.meta.url).pathname, glb)
