/**
 * Convocation Hall, University of Toronto (1907, Darling & Pearson)
 * — original procedural geometry, CC0-1.0.
 * bun generators/tor-convocation-hall.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground. Bearing 343.5 (the campus grid, as the Legislative
 * Building): built in that turned frame, +x is the east front on King's
 * College Circle. Anchor = centroid of OSM way/330718925: -79.3954477,
 * 43.6607846. Elevation 0.
 *
 * Identity (photos below):
 *  1. The round hall under a broad, shallow green copper dome on a short
 *     copper drum ring, with a white cornice between.  (raysonho, uctower)
 *  2. The curved Ionic colonnade wrapping the east half in two quarters,
 *     pale sandstone columns under a deep curved entablature with a white
 *     cornice.                                          (raysonho, toronto)
 *  3. Three square pavilions (north, east, south) breaking the colonnade,
 *     each with a round bay with two tall windows and a raised attic block
 *     carrying a cartouche.                                      (raysonho)
 *  4. The round attic over the colonnade with its row of oculi in
 *     cartouches; the grey-buff brick walls on a pale rusticated base.
 *
 * Plan: OSM way/330718925 and its parts way/1013942047-1013942077 turned
 * into the frame (scratch ring.py). The body wall is an arc of radius 20
 * about C = (-1, -0.8) (way/1013942074); the pavilions and bays are drawn
 * on that part's rectangles and the bays' arcs (radius 4); the columns
 * stand on OSM's twelve column parts (radius 24 about C, every 11 degrees
 * from 17.5 to 72.5 each side); the entablature reaches the outline (r 25);
 * the west service block (parts 1013942047/053/054) follows the outline.
 * Heights: photo-scaled from raysonho (the east bay, about 31 px/m at its
 * base, the columns about 10 m against the doors) and the City of Toronto
 * 3D Massing 2025 top of 26.4 m (lidar-derived): columns to 10.3, the
 * entablature's cornice 13.5, the round attic to 17.4, the pavilions'
 * attic blocks 18.2, the dome's copper ring 17.4-19.8 with its small
 * windows, the dome to 25.3 and its little lantern cap to 26.4.
 * OSM's column (9) and body (14) heights agree within a metre; the west
 * block uses OSM's 10-11.
 * Estimated: the dome's curve between ring and top (uctower), the west
 * block's details (no close photo of the west side).
 * Colour: grey-buff weathered brick #988f7d, buff sandstone #d8c8a8 for the
 * base, columns and pavilion piers, cream trim for the cornices, a teal
 * green copper dome #6f9e90 (all pulled from raysonho and falardeau).
 *
 * Night: the stone is lightly floodlit (`_FLOODLIGHT`); windows `window`,
 * doors `entrance`.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  raysonho  "UofTConvocationHall.jpg", Raysonho, CC0 (east)
 *  toronto   "Convocation Hall in Toronto.jpg", Flickr user "from Toronto",
 *            CC BY 2.0
 *  uctower   "Convocation Hall, viewed from UC Tower, University of Toronto,
 *            1987 - panoramio.jpg", A J Butler, CC BY 3.0 (north, high)
 *  sokolov   "CN Tower and Convocation Hall of the University of Toronto
 *            (March 2019).jpg", Maksim Sokolov, CC BY-SA 4.0 (north-east)
 *  falardeau "Convocation Hall September 2010 Toronto.jpg", marc falardeau,
 *            CC BY 2.0 (colours)
 * Massing: City of Toronto, 3D Massing 2025,
 * https://open.toronto.ca/dataset/3d-massing/ (Open Government Licence –
 * Toronto). No look-only sources. No commercial imagery.
 *
 * Doubts: the west side (joined to Simcoe Hall) has no close photo; the
 * dome's curve is read from one high photo.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, onWall, rectShape, revolve } from './atl-tech-tower'
import { box, capPoly, circle, cornice, prism, save, smoothWall, type XY } from './atl-flatiron-building'

const brick = new Part(), stone = new Part(), trim = new Part(), copper = new Part(), win = new Part(), door = new Part()

const C: XY = [-1, -0.8]
const D = Math.PI / 180
const pol = (r: number, deg: number, c: XY = C): XY => [c[0] + r * Math.cos(deg * D), c[1] + r * Math.sin(deg * D)]
/** An annular sector from a0 to a1 degrees between radii r0 and r1, counter-clockwise. */
function sector(r0: number, r1: number, a0: number, a1: number, n: number): XY[] {
  const o: XY[] = [], i: XY[] = []
  for (let k = 0; k <= n; k++) { const a = a0 + ((a1 - a0) * k) / n; o.push(pol(r1, a)); i.push(pol(r0, a)) }
  return [...o, ...i.reverse()]
}
/** A shape on a round wall of radius r about c at angle deg (degrees), facing out. */
function onRound(p: Part, c: XY, r: number, deg: number, shape: (s: number) => [number, number][], out = 0.07) {
  const m = pol(r, deg, c), t: XY = [-Math.sin(deg * D), Math.cos(deg * D)]
  const a: XY = [m[0] - t[0] * 5, m[1] - t[1] * 5], b: XY = [m[0] + t[0] * 5, m[1] + t[1] * 5]
  onWall(p, a, b, shape(5), out)
}

const BASE = 3.6 // the pale rusticated base
const CORN = 13.5, ATTIC = 17.4, PAV = 18.2, COL = 10.3

// ── The round hall: brick drum on a stone base, the attic and its cornice ──
const R = 20
smoothWall(stone, circle(C, R + 0.08, 48), 0, BASE)
smoothWall(brick, circle(C, R, 48), BASE, ATTIC - 0.7)
cornice(trim, circle(C, R, 48), ATTIC - 0.7, 0.9, 0.45, null)
capPoly(brick, circle(C, R + 0.2, 48), ATTIC + 0.2, true)
// the attic's oculi in their cartouches, all round except behind the pavilions' attics
for (let a = 6; a < 360; a += 12) {
  if ([0, 90, 270, 360].some((q) => Math.abs(a - q) < 22)) continue
  onRound(stone, C, R, a, (s) => circle([s, 15.3], 0.95, 10) as [number, number][], 0.05)
  onRound(win, C, R, a, (s) => circle([s, 15.3], 0.55, 10) as [number, number][], 0.09)
}

// ── The dome: a copper ring, a white cornice, the shallow dome and its cap ──
revolve(copper, C, [[16.2, ATTIC], [16.2, 19.8]], 32, 0, false, false)
// the ring's band of small windows (uctower: it reads as a dark band)
for (let k = 0; k < 32; k++) onRound(win, C, 16.2, (k + 0.5) * 11.25, (m) => rectShape(m - 0.9, m + 0.9, 18.1, 19.3), 0.06)
revolve(trim, C, [[16.2, 19.8], [16.75, 20.0], [16.75, 20.35], [16.2, 20.45]], 32, 0, false, false)
revolve(copper, C, [[16.2, 20.45], [15.3, 21.6], [13.2, 22.9], [10.0, 24.1], [6.2, 24.9], [2.6, 25.3], [2.4, 25.3], [2.4, 26.0], [0, 26.4]], 32)

// ── The colonnade: floor, columns, the curved entablature and its cornice ──
for (const s of [1, -1]) {
  const a0 = s > 0 ? 15 : -75, a1 = s > 0 ? 75 : -15
  prism(stone, sector(R, 25, a0, a1, 12), 0, 0.6, stone, 0.1)
  for (let k = 0; k < 6; k++) {
    const p = pol(24, s * (17.5 + 11 * k))
    box(stone, p[0] - 0.65, p[0] + 0.65, p[1] - 0.65, p[1] + 0.65, 0.6, 1.3, stone, 0.1)
    smoothWall(stone, circle(p, 0.62, 10), 1.3, COL - 0.5)
    box(trim, p[0] - 0.7, p[0] + 0.7, p[1] - 0.7, p[1] + 0.7, COL - 0.5, COL, null, 0)
  }
  const ent = sector(R, 24.7, a0, a1, 12)
  prism(stone, ent, COL, CORN - 0.9, null, 0, true)
  cornice(trim, ent, CORN - 0.9, 0.9, 0.35, brick)
  // doors at the ground between the columns, windows over them
  for (let k = 0; k < 5; k++) {
    const a = s * (23 + 11 * k)
    onRound(stone, C, R + 0.08, a, (m) => archShape(m, 2.6, 0.6, 3.6, 8), 0.04)
    onRound(door, C, R + 0.08, a, (m) => archShape(m, 1.8, 0.6, 3.1, 8), 0.08)
    onRound(win, C, R, a, (m) => rectShape(m - 0.6, m + 0.6, 5.6, 7.6), 0.07)
  }
}

// ── The three pavilions: piers, the round bay, and the raised attic block ──
type Pav = { r: [number, number, number, number]; bay: XY; deg: number }
const PAVS: Pav[] = [
  { r: [18.3, 24.1, -6.7, 5.3], bay: [24.3, -0.6], deg: 0 },
  { r: [-7.1, 5.0, 18.1, 24.0], bay: [-1.0, 24.1], deg: 90 },
  { r: [-6.8, 5.3, -25.5, -19.5], bay: [-0.9, -25.6], deg: -90 },
]
for (const { r, bay, deg } of PAVS) {
  const [x0, x1, y0, y1] = r
  // run the block back into the drum
  const back = 3.5, bx0 = deg === 0 ? x0 - back : x0, bx1 = x1, by0 = deg === -90 ? y0 : deg === 90 ? y0 - back : y0, by1 = deg === -90 ? y1 + back : y1
  box(stone, bx0, bx1, by0, by1, 0, BASE, null, 0)
  box(brick, bx0 + 0.05, bx1 - 0.05, by0 + 0.05, by1 - 0.05, BASE, CORN - 0.9, null, 0)
  cornice(trim, [[bx0, by0], [bx1, by0], [bx1, by1], [bx0, by1]], CORN - 0.9, 0.9, 0.4, brick)
  // the attic block over the pavilion, set back a little
  box(brick, bx0 + 0.6, bx1 - 0.6, by0 + 0.6, by1 - 0.6, CORN, PAV - 0.8, null, 0)
  cornice(trim, [[bx0 + 0.6, by0 + 0.6], [bx1 - 0.6, by0 + 0.6], [bx1 - 0.6, by1 - 0.6], [bx0 + 0.6, by1 - 0.6]], PAV - 0.8, 0.8, 0.35, brick)
  // the round bay: stone base, brick shaft, its cornice and a low cap
  smoothWall(stone, circle(bay, 4.08, 16), 0, BASE + 0.3)
  smoothWall(brick, circle(bay, 4.0, 16), BASE + 0.3, CORN - 0.9)
  cornice(trim, circle(bay, 4.0, 16), CORN - 0.9, 0.9, 0.4, null)
  revolve(brick, bay, [[4.25, CORN], [3.2, CORN + 0.6], [0, CORN + 0.8]], 16)
  // its two tall windows, framed in stone, and the cartouche on the attic
  onRound(stone, bay, 4.0, deg, (m) => rectShape(m - 1.2, m + 1.2, 4.0, 11.0), 0.04)
  onRound(win, bay, 4.0, deg, (m) => rectShape(m - 0.85, m + 0.85, 4.3, 7.4), 0.08)
  onRound(win, bay, 4.0, deg, (m) => rectShape(m - 0.85, m + 0.85, 8.6, 10.6), 0.08)
  for (const d of [-38, 38]) onRound(win, bay, 4.0, deg + d, (m) => rectShape(m - 0.6, m + 0.6, 5.2, 7.4), 0.08)
  const cx = deg === 0 ? x1 - 0.6 : (x0 + x1) / 2, cy = deg === 0 ? (y0 + y1) / 2 : deg === 90 ? y1 - 0.6 : y0 + 0.6
  const n: XY = deg === 0 ? [1, 0] : deg === 90 ? [0, 1] : [0, -1], t: XY = [-n[1], n[0]]
  onWall(stone, [cx - t[0] * 3, cy - t[1] * 3], [cx + t[0] * 3, cy + t[1] * 3], rectShape(2.0, 4.0, 14.6, 17.0), 0.05)
  // the flat piers beside the bay: a window each
  for (const sd of [-1, 1]) {
    const px = deg === 0 ? x1 : (x0 + x1) / 2 + sd * 4.7, py = deg === 0 ? (y0 + y1) / 2 + sd * 4.7 : deg === 90 ? y1 : y0
    onWall(win, [px - t[0] * 1, py - t[1] * 1], [px + t[0] * 1, py + t[1] * 1], rectShape(0.55, 1.45, 5.4, 7.6), 0.07)
  }
}

// ── The west service block, joined to Simcoe Hall ──
{
  const W: XY[] = [[-21.9, -23.1], [-16.2, -23.1], [-16.2, -16.4], [-12.9, -16.4], [-10.0, -18.4], [-7.4, -19.5], [-7.4, -8], [-7.4, 18.1], [-7.1, 23.9], [-17.5, 23.9], [-21.5, 24.0]]
  prism(stone, W, 0, BASE, null, 0)
  prism(brick, W, BASE, 10.4, null, 0)
  cornice(trim, W, 10.4, 0.6, 0.3, brick)
  // the outward faces' windows: south and north ends
  for (const [a, b] of [[[-21.9, -23.1], [-16.2, -23.1]], [[-7.1, 23.9], [-17.5, 23.9]]] as [XY, XY][]) {
    for (const s of [1.6, 3.6]) onWall(win, a, b, rectShape(s - 0.5, s + 0.5, 4.8, 7.4), 0.07)
  }
}

if (process.env.DBG) console.log({ brick: brick.triangles, stone: stone.triangles, trim: trim.triangles, copper: copper.triangles, win: win.triangles, door: door.triangles })
const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : p[0] > 0 ? 0.5 : 0.3)
await save('tor-convocation-hall', 'Convocation Hall', [
  { part: brick, material: { ...finish('ch-brick', 0x988f7d), floodlight: lit } },
  { part: stone, material: { ...finish('ch-sandstone', 0xd8c8a8), floodlight: lit } },
  { part: trim, material: PALETTE.trim },
  { part: copper, material: finish('ch-copper', 0x6f9e90) },
  { part: win, material: PALETTE.window },
  { part: door, material: PALETTE.entrance },
], { height: 26.4, anchor: [43.6607846, -79.3954477], bearing: 343.5 }, 5000)
