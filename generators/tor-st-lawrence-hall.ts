/**
 * St. Lawrence Hall, Toronto (1850, William Thomas) — original procedural
 * geometry, CC0-1.0.
 * bun generators/tor-st-lawrence-hall.ts
 *
 * Frame: x east-north-east +, y north-north-west +, z up, metres; origin
 * at the anchor on the ground. Bearing 343.3 (the Toronto street grid; the
 * King Street front runs true in it). Anchor = area centroid of OSM
 * way/24626954: -79.3721838, 43.6501694. King Street is the +y (north)
 * front, Jarvis Street the west side.
 *
 * Identity (from the photos):
 *  1. A three-storey Renaissance Revival block in buff stone: shopfronts in
 *     the ground storey, two storeys of tall windows, a heavy cornice, and
 *     a low slate hip roof with round dormers.               (david, swan)
 *  2. The King Street frontispiece: five bays of two-storey Corinthian
 *     columns over a three-arch arcade, under a pediment.           (david)
 *  3. The great hall's higher block behind it, its gable to King Street
 *     topped with finials.                                    (david, swan)
 *  4. The cupola: a plinth, a ring of columns round a dark drum, a cornice,
 *     a green copper dome with four clock faces, a small lantern.   (david)
 *
 * Plan: OSM way/24626954 and its parts (turned into this frame): the
 * frontispiece way/1290821203, the wings way/1291192978/79 (walls, 14 m)
 * and 1291192980/82 (hipped roofs to 19 m), the hall block way/1290821213, the cupola's
 * parts way/1290821214, 1290821226/1227, 1291192967, 1290821228,
 * 304463254 and 1290821212 (centred at (0.05, 2.55)).
 * Heights (no lidar in Canada):
 *  - OSM: the frontispiece 17 m to its pediment's apex (3 m roof), the hall
 *    block 23 m (3 m gable), the cupola's plinth 21-24 m, columns 24-29,
 *    cornice 29-30, dome 30-34, lantern to 38 (with the flagpole; the
 *    lantern's finial drawn to 37.6).
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    average 18.3 m, top 38.7 m (the lantern), lidar-derived.
 *  - estimated from david and swan (scaled on OSM's pediment): the wings'
 *    cornice 15 m, their low hip roof to 18.2 m; storeys 0-4.6 (shops), 5.4-9.2,
 *    9.8-13.6; the frontispiece columns 5-14.2.
 *  - ground: Mapterhorn z15 near flat (0.3-1.0 m); elevation 0.
 *
 * Colours: the buff stone pulled to the palette's lightness (david); the
 * columns, cornices and pediment in trim; the slate roof grey; the dome
 * and the cupola's caps green copper (patina).
 *
 * Night: the stone is floodlit, strongest on King Street and the cupola;
 * windows glow; the arcade's arches are `entrance`.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  david  "St Lawrence Hall, Toronto (exterior).jpg", DavidArthur, CC BY-SA 4.0 —
 *         from King and Jarvis (north-west), the two street fronts and cupola.
 *         https://commons.wikimedia.org/wiki/File:St_Lawrence_Hall,_Toronto_(exterior).jpg
 *  swan   "St Lawrence Hall, Jarvis, 2023 04 17 (52825491804).jpg", Geo Swan, CC0 —
 *         the same corner from farther, the whole roofline.
 *         https://commons.wikimedia.org/wiki/File:St_Lawrence_Hall,_Jarvis,_2023_04_17_(52825491804).jpg
 * Massing: City of Toronto, 3D Massing 2025 (Open Government Licence – Toronto).
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the south and east sides and the rear wing are drawn plain (not
 * photographed); the wings' cornice and roof heights are photo-scaled;
 * the ground storey's shopfronts are simplified to panels.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, gableRoof, hipRoof, onWall, rectShape, revolve } from './atl-tech-tower'
import { box, ccw, circle, column, cornice, prism, save, type XY } from './atl-flatiron-building'

const stone = new Part(), trim = new Part(), roof = new Part(), cu = new Part(), win = new Part(), door = new Part()

const COR = 15, HIP = 18.2, HALL = 20, GABLE = 23
const X0 = -22.0, X1 = 22.0, Y0 = -10.4, Y1 = 13.4 // the main block
const FX0 = -7.0, FX1 = 6.8, FY = 14.1 // the frontispiece
const CC: XY = [0.05, 2.55]

// ── The main block, the rear wing and the frontispiece ──
const MAIN: XY[] = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]
prism(stone, MAIN, 0, COR, null, 0)
cornice(trim, MAIN, COR - 1.1, 1.1, 0.6, null)
cornice(trim, MAIN, 4.6, 0.6, 0.2, null) // the shopfront fascia
hipRoof(roof, X0, X1, Y0, Y1, COR, HIP, 0.5)
// The great hall's block, from the rear wing through the roof, gabled to King Street.
prism(stone, [[FX0, -18.8], [FX1 + 0.1, -18.8], [FX1 + 0.1, Y1 - 0.2], [FX0, Y1 - 0.2]], 0, HALL, null, 0)
cornice(trim, [[FX0, -18.8], [FX1 + 0.1, -18.8], [FX1 + 0.1, Y1 - 0.2], [FX0, Y1 - 0.2]], HALL - 0.8, 0.8, 0.4, null)
gableRoof(roof, stone, FX0, FX1 + 0.1, -18.8, Y1 - 0.2, HALL, GABLE, 'y', 0.4, 0.3)
for (const x of [FX0 + 0.3, FX1 - 0.2]) box(trim, x - 0.45, x + 0.45, Y1 - 1.0, Y1 - 0.1, HALL - 0.5, HALL + 2.6, trim, 0.2)
box(trim, -0.5, 0.4, Y1 - 1.0, Y1 - 0.1, GABLE - 0.5, GABLE + 1.6, trim, 0.2)
// The frontispiece: a shallow projection with its pediment.
prism(stone, [[FX0, Y1 - 0.1], [FX1, Y1 - 0.1], [FX1, FY], [FX0, FY]], 0, COR, null, 0)
cornice(trim, [[FX0, Y1 - 0.1], [FX1, Y1 - 0.1], [FX1, FY], [FX0, FY]], COR - 1.1, 1.1, 0.6, null)
gableRoof(roof, trim, FX0 - 0.3, FX1 + 0.3, Y1 - 3.0, FY + 0.4, COR, 17.4, 'y', 0.3, 0.3)
// Five bays of two-storey Corinthian columns over the arcade storey (engaged,
// so they stay within half a metre of the face).
for (let k = 0; k <= 5; k++) {
  const x = FX0 + 0.9 + ((FX1 - FX0 - 1.8) * k) / 5
  column(trim, [x, FY + 0.15], 0.42, 5.0, COR - 1.3, 10)
  box(trim, x - 0.55, x + 0.55, FY - 0.1, FY + 0.6, COR - 1.6, COR - 1.1, null, 0)
}
// the balcony ledge the columns stand on
box(trim, FX0 - 0.2, FX1 + 0.2, FY - 0.1, FY + 0.65, 4.6, 5.0, trim, 0.1)

// ── Windows ──
type Row = { z0: number; z1: number; w: number }
const ROWS: Row[] = [{ z0: 5.4, z1: 9.2, w: 1.5 }, { z0: 9.8, z1: 13.6, w: 1.5 }]
/** Window rows and shopfronts along a face a→b (outside to the right), skipping [skip0, skip1] in s. */
function facade(a: XY, b: XY, bay: number, margin: number, skip: [number, number] | null = null, shops = true) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round((L - 2 * margin) / bay)), step = (L - 2 * margin) / n
  for (let k = 0; k < n; k++) {
    const s = margin + step * (k + 0.5)
    if (skip && s > skip[0] && s < skip[1]) continue
    for (const r of ROWS) onWall(win, a, b, rectShape(s - r.w / 2, s + r.w / 2, r.z0, r.z1), 0.06)
    if (shops) onWall(win, a, b, rectShape(s - step / 2 + 0.45, s + step / 2 - 0.45, 0.6, 4.0), 0.06)
  }
}
// King Street: the wings either side of the frontispiece.
facade([X1, Y1], [FX1, Y1], 3.6, 1.0)
facade([FX0, Y1], [X0, Y1], 3.6, 1.0)
// The frontispiece: windows between the columns, the three-arch arcade below.
{
  const a: XY = [FX1, FY], b: XY = [FX0, FY], W = FX1 - FX0, step = (W - 1.8) / 5
  for (let k = 0; k < 5; k++) {
    const s = 0.9 + step * (k + 0.5) - 0.1
    for (const r of ROWS) onWall(win, a, b, rectShape(s - 0.65, s + 0.65, r.z0, r.z1), 0.06)
  }
  for (const [s, w] of [[W / 2 - 4.3, 2.6], [W / 2, 3.2], [W / 2 + 4.3, 2.6]]) onWall(door, a, b, archShape(s, w, 0.2, 4.2 - w / 2, 8), 0.06)
}
// Jarvis Street (west) and the east side; the rear plain but for windows.
facade([X0, Y1], [X0, Y0], 3.6, 1.0)
facade([X1, Y0], [X1, Y1], 3.6, 1.0, null, false)
facade([FX0, Y0], [X0, Y0], 3.6, 1.0, null, false)
facade([X1, Y0], [FX1, Y0], 3.6, 1.0, null, false)

// ── Round dormers in the slate roof, over every other bay ──
function dormer(c: XY, n: XY) {
  const t: XY = [-n[1], n[0]], w = 0.9, z0 = COR + 0.8, z1 = COR + 2.4
  const P = (s: number, d: number, z: number): V3 => [c[0] + t[0] * s + n[0] * d, c[1] + t[1] * s + n[1] * d, z]
  stone.quad(P(-w, 0, z0), P(w, 0, z0), P(w, 0, z1), P(-w, 0, z1))
  stone.quad(P(w, 0, z0), P(w, -1.4, z0 + 1.3), P(w, -1.4, z1), P(w, 0, z1))
  stone.quad(P(-w, -1.4, z0 + 1.3), P(-w, 0, z0), P(-w, 0, z1), P(-w, -1.4, z1))
  // a half-round lead hood
  const seg = 6
  for (let i = 0; i < seg; i++) {
    const a0 = Math.PI * (i / seg), a1 = Math.PI * ((i + 1) / seg)
    const p0 = (d: number): V3 => P(w * Math.cos(a0), d, z1 + w * Math.sin(a0)), p1 = (d: number): V3 => P(w * Math.cos(a1), d, z1 + w * Math.sin(a1))
    roof.quad(p0(0.1), p1(0.1), p1(-1.5), p0(-1.5))
  }
  const ring: [number, number][] = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return [0.5 * Math.cos(a), z1 - 0.2 + 0.5 * Math.sin(a)] })
  for (let i = 1; i < 9; i++) win.tri(P(ring[0][0], 0.03, ring[0][1]), P(ring[i + 1][0], 0.03, ring[i + 1][1]), P(ring[i][0], 0.03, ring[i][1]))
}
for (const x of [-19.3, -15.7, -12.1, 8.6, 12.2, 15.8, 19.4]) dormer([x, Y1 - 1.3], [0, 1])
for (const y of [-6.8, -0.4, 6.0]) { dormer([X0 + 1.3, y], [-1, 0]); dormer([X1 - 1.3, y], [1, 0]) }

// ── The cupola ──
{
  const oct = ccw(circle(CC, 3.75, 8, Math.PI / 8))
  prism(stone, oct, HIP - 1.0, 23.4, null, 0.2)
  cornice(cu, oct, 23.2, 0.8, 0.3, cu)
  // the columned stage round a dark drum
  revolve(win, CC, [[1.75, 24], [1.75, 29]], 12, 0, false, false)
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    column(trim, [CC[0] + 2.45 * Math.cos(a), CC[1] + 2.45 * Math.sin(a)], 0.24, 24, 29, 6)
  }
  revolve(trim, CC, [[2.75, 28.9], [2.95, 29.5], [2.85, 30.1], [2.35, 30.2]], 16)
  // the green dome with its clock faces, and the lantern
  revolve(cu, CC, [[2.35, 30.1], [2.35, 30.8], [2.15, 32.0], [1.6, 33.2], [0.8, 33.9], [0.55, 34.0]], 16)
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 2 * i + Math.PI / 2 - (343.3 - 343.3) // faces to the four streets
    const n: XY = [Math.cos(a), Math.sin(a)], t: XY = [-n[1], n[0]], c: XY = [CC[0] + n[0] * 2.32, CC[1] + n[1] * 2.32]
    const pts: V3[] = Array.from({ length: 10 }, (_, k) => { const b = (k / 10) * Math.PI * 2; return [c[0] + t[0] * 0.7 * Math.cos(b) + n[0] * 0.05, c[1] + t[1] * 0.7 * Math.cos(b) + n[1] * 0.05, 31.2 + 0.7 * Math.sin(b)] })
    for (let k = 1; k < 9; k++) trim.tri(pts[0], pts[k], pts[k + 1])
  }
  revolve(cu, CC, [[0.65, 33.9], [0.65, 35.0], [0.8, 35.2], [0.5, 36.0], [0.15, 36.7], [0.06, 37.6]], 10)
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.05 : p[2] > 20 ? 0.8 : n[1] > 0.6 ? 0.7 : 0.4)
await save('tor-st-lawrence-hall', 'St. Lawrence Hall', [
  { part: stone, material: { ...finish('slh-stone', 0xe0d3b8), floodlight: lit } },
  { part: trim, material: { ...PALETTE.trim, floodlight: lit } },
  { part: roof, material: { ...PALETTE.roof, color: 0x8e959b } },
  { part: cu, material: PALETTE.patina },
  { part: win, material: PALETTE.window },
  { part: door, material: PALETTE.entrance },
], { anchor: [43.6501694, -79.3721838], bearing: 343.3 })
