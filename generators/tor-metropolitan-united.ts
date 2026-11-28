/**
 * Metropolitan United Church, Toronto (1872, Henry Langley; rebuilt
 * inside the original walls and tower after the 1928 fire) — original
 * procedural geometry, CC0-1.0.
 * bun generators/tor-metropolitan-united.ts
 * Uses the church helpers exported from tor-st-michaels-cathedral.ts.
 *
 * Frame: x east-north-east +, y north-north-west +, z up, metres; origin
 * at the anchor on the ground. Bearing 343.3 (the street grid; the nave
 * runs along y). Anchor = area centroid of OSM way/34007361:
 * -79.3767134, 43.6539296. The tower and porch face Queen Street East at
 * the south (-y); the park wraps the church on three sides.
 *
 * Identity (from the photos):
 *  1. The big square south tower in buff brick: clasping corner turrets
 *     that rise into four tall green-copper spirelets, smaller copper
 *     pinnacles between them, two tall louvred belfry lancets a face under
 *     gablets, a pierced parapet, and string courses below.   (p2, p3)
 *  2. The pale limestone gabled porch with its deep pointed arch, rose and
 *     twin doors at the tower's foot.                               (p1)
 *  3. The long Gothic body: tall lancets between pinnacled buttresses in
 *     the aisle walls under a pale pierced parapet, the steep dark slate
 *     nave roof, the gabled transepts.                          (p2, p3)
 *
 * Plan: OSM way/34007361 and its parts, turned into this frame:
 * tower way/965692632 x -4.4..4.5, y -37.4..-28.7 (39 m); its corner
 * pinnacles way/965692616-18, 965692633 (39-51 m, copper); the porch and
 * its steps way/965692628-31; nave way/965692626-27 (26 m); aisles
 * way/965692622-23 (14 m); transepts way/965692624-25 (16 m, gabled);
 * front wings way/965692619-20 (12 m, gabled); rear block way/965692621
 * (14 m).
 * Heights (no lidar in Canada):
 *  - OSM parts as above; nave eaves 15 m estimated from p2 (the roof
 *    rises straight from behind the aisle parapet).
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    one polygon, average 17.6 m, top 52.5 m (the spirelets' tips).
 *  - measured in p2 against the 39 m tower (18.3 px/m): belfry lancets
 *    28.6-37.5 m, string courses 16.4, 24, 29.2 m, a blind arcade
 *    24.6-27.9, an oculus about 21 m, paired lancets 13.7-19.4.
 *  - ground: Mapterhorn z15 0.9-1.6 m across the site; elevation 0.
 *
 * Colours: the cleaned pale buff brick (p2), pulled to the palette's
 * lightness and a step darker than the limestone dressings; the
 * spirelets light green copper (p2); the roofs dark slate (p2, p3),
 * pulled lighter.
 * Night: the tower floodlit; the lancets glow; the doors `entrance`
 * (named so they glow, coloured the dark red oak of the doors in p1).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  p1 "Metropolitan United Church, Toronto, Ontario, 2025-08-25 01.jpg",
 *     Chris Woodrich, CC BY-SA 4.0 — the south porch close.
 *     https://commons.wikimedia.org/wiki/File:Metropolitan_United_Church,_Toronto,_Ontario,_2025-08-25_01.jpg
 *  p2 "Metropolitan United Church DSCF5336.jpg", R Prazeres, CC BY-SA 4.0 —
 *     the east side and the tower in sun (2018).
 *     https://commons.wikimedia.org/wiki/File:Metropolitan_United_Church_DSCF5336.jpg
 *  p3 "Met United.jpg", Robert Taylor, CC BY 2.0 — from a tower to the
 *     south-west (1976, before cleaning): plan, roofs, tower top.
 *     https://commons.wikimedia.org/wiki/File:Met_United.jpg
 * Massing: City of Toronto, 3D Massing 2025 (Open Government Licence – Toronto).
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the west side mirrors the east; the rear (north) block is drawn
 * plain from the plan and p3; the parapet's piercing is a plain band.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { gableRoof, onWall, pyramid } from './atl-tech-tower'
import { box, ccw, circle, cornice, prism, save, type XY } from './atl-flatiron-building'
import { face, lancet, pinnacle, rose } from './tor-st-michaels-cathedral'

const brick = new Part(), stone = new Part(), slate = new Part(), cu = new Part(), win = new Part(), door = new Part()
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** The wall a→b of a rectangle's side, outside to the right. */
const side = (x0: number, x1: number, y0: number, y1: number, s: 'S' | 'E' | 'N' | 'W'): [XY, XY] =>
  s === 'S' ? [[x0, y0], [x1, y0]] : s === 'E' ? [[x1, y0], [x1, y1]] : s === 'N' ? [[x1, y1], [x0, y1]] : [[x0, y1], [x0, y0]]

// ── Nave with its steep slate roof ──
const NX = 8.2, NY0 = -29.4, NY1 = 23.3, NE = 15, NR = 26
prism(brick, rect(-NX, NX, NY0, NY1), 0, NE, null, 0)
gableRoof(slate, brick, -NX, NX, NY0, NY1, NE, NR, 'y', 0.35, 0.3)

// ── Aisles: lancets between pinnacled buttresses, a pale parapet ──
const AX = 11.1, AY1 = 0.8, AH = 12.6
for (const sg of [-1, 1]) {
  const x0 = sg < 0 ? -AX : NX - 0.1, x1 = sg < 0 ? -NX + 0.1 : AX
  prism(brick, rect(x0, x1, NY0, AY1), 0, AH, slate, 0)
  cornice(stone, rect(x0, x1, NY0, AY1), AH, 1.3, 0.25, stone)
  const [a, b] = side(x0, x1, NY0, AY1, sg < 0 ? 'W' : 'E')
  const xo = sg * AX, n = 5, step = (AY1 - NY0) / n
  for (let k = 0; k < n; k++) {
    const yc = NY0 + step * (k + 0.5), s = sg < 0 ? AY1 - yc : yc - NY0
    onWall(win, a, b, lancet(s, 2.6, 3.0, 9.6), 0.06)
  }
  for (let k = 1; k < n; k++) {
    const y = NY0 + step * k
    box(brick, Math.min(xo, xo + sg * 0.9), Math.max(xo, xo + sg * 0.9), y - 0.4, y + 0.4, 0, 12.2, stone, 0.15)
    pinnacle(stone, [xo + sg * 0.3, y], 0.4, 12.2, 14.6, 16.6)
  }
  // the aisle's south front beside the tower
  onWall(win, [sg < 0 ? -AX : 4.5, NY0], [sg < 0 ? -4.5 : AX, NY0], lancet(3.3, 1.9, 3.5, 8.6), 0.06)
}

// ── Transepts, gabled east and west ──
const TY0 = 0.8, TY1 = 8.7, TXo = 16.8
for (const sg of [-1, 1]) {
  const x0 = sg < 0 ? -TXo : NX - 0.1, x1 = sg < 0 ? -NX + 0.1 : TXo
  prism(brick, rect(x0, x1, TY0, TY1), 0, 11.5, null, 0)
  gableRoof(slate, brick, x0, x1, TY0, TY1, 11.5, 16.5, 'x', 0.3, 0.3)
  const [a, b] = side(x0, x1, TY0, TY1, sg < 0 ? 'W' : 'E')
  onWall(win, a, b, lancet((TY1 - TY0) / 2, 3.4, 3.0, 10.4), 0.06)
  for (const y of [TY0, TY1]) {
    box(brick, sg < 0 ? -TXo - 0.6 : TXo - 0.6, sg < 0 ? -TXo + 0.6 : TXo + 0.6, y - 0.6, y + 0.6, 0, 14, stone, 0.2)
    pyramid(stone, [sg * TXo, y], 0.6, 14, 17.5, 4)
  }
}

// ── The rear (north) block: lower, flat-roofed behind a parapet ──
{
  const ring = ccw([[-12, 8.7], [12, 8.7], [12, 26.1], [10.5, 26.1], [10.5, 34.1], [4.6, 34.1], [4.6, 35.6], [-4.7, 35.6], [-4.7, 34], [-10.5, 34], [-10.5, 26], [-12, 26]])
  prism(brick, ring, 0, 12.8, slate, 0)
  cornice(stone, ring, 12.8, 1.0, 0.2, stone)
  for (const sg of [-1, 1]) {
    const [a, b] = side(sg < 0 ? -12 : -12, sg < 0 ? 12 : 12, 8.7, 26, sg < 0 ? 'W' : 'E')
    for (const s of [3.4, 8.7, 14.0]) onWall(win, a, b, lancet(s, 2.2, 3.2, 8.8), 0.06)
  }
  onWall(win, [4.6, 35.6], [-4.7, 35.6], lancet(4.65, 3.2, 3.5, 9.6), 0.06)
}

// ── The front wings either side of the tower ──
for (const sg of [-1, 1]) {
  const x0 = sg < 0 ? -15.6 : 11.1, x1 = sg < 0 ? -11.1 : 15.6, y0 = -29.0, y1 = -23.6
  prism(brick, rect(x0, x1, y0, y1), 0, 8.5, null, 0)
  gableRoof(slate, brick, x0, x1, y0, y1, 8.5, 12, 'y', 0.25, 0.2)
  onWall(door, [x0, y0], [x1, y0], lancet((x1 - x0) / 2, 1.6, 1.4, 4.4), 0.06)
  onWall(win, [x0, y0], [x1, y0], lancet((x1 - x0) / 2, 1.0, 6.0, 8.2, 2), 0.06)
}

// ── The tower ──
const TC: XY = [0.05, -33.05], H = 4.45, TOP = 39
const T0 = TC[0] - H, T1 = TC[0] + H, U0 = TC[1] - H, U1 = TC[1] + H
const TR = rect(T0, T1, U0, U1)
prism(brick, TR, 0, TOP, slate, 0)
for (const z of [16.4, 24, 29.2]) cornice(stone, TR, z, 0.45, 0.22, null)
cornice(stone, TR, 37.6, 0.6, 0.25, null)
// the pierced parapet with merlons
cornice(stone, TR, TOP - 0.4, 1.2, 0.2, stone)
for (const [i, [a, b]] of ([side(T0, T1, U0, U1, 'S'), side(T0, T1, U0, U1, 'E'), side(T0, T1, U0, U1, 'N'), side(T0, T1, U0, U1, 'W')] as [XY, XY][]).entries()) {
  const L = 2 * H
  for (const d of [-1.3, 1.3]) {
    onWall(win, a, b, lancet(H + d, 1.6, 29.8, 35.6), 0.06)
    // the gablet over each belfry lancet, rising through the parapet
    const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], nn: XY = [t[1], -t[0]]
    const P = (s: number, z: number): V3 => [a[0] + t[0] * s + nn[0] * 0.3, a[1] + t[1] * s + nn[1] * 0.3, z]
    face(stone, [P(H + d - 1.15, 37.2), P(H + d + 1.15, 37.2), P(H + d, 40.9)], [nn[0], nn[1], 0])
  }
  for (let k = 0; k < 4; k++) onWall(stone, a, b, lancet(1.9 + k * 1.7, 0.9, 24.8, 26.9, 2), 0.05)
  if (i === 0) onWall(win, a, b, lancet(H, 3.4, 10.4, 15.6), 0.06) // the great south window over the porch
  else { onWall(win, a, b, lancet(H - 0.9, 1.1, 13.9, 17.8), 0.06); onWall(win, a, b, lancet(H + 0.9, 1.1, 13.9, 17.8), 0.06) }
  rose(win, a, b, H, 21, 0.8)
}
// the clasping corner turrets, carried up into the copper spirelets
for (const [cx, cy] of [[T0, U0], [T1, U0], [T1, U1], [T0, U1]] as XY[]) {
  const c: XY = [cx + Math.sign(TC[0] - cx) * 0.25, cy + Math.sign(TC[1] - cy) * 0.25]
  prism(brick, ccw(circle(c, 1.05, 8, Math.PI / 8)), 0, TOP + 0.8, stone, 0.2)
  cu.loft([ccw(circle(c, 0.95, 8, Math.PI / 8)).map(([x, y]) => [x, y, TOP + 0.8] as V3), ccw(circle(c, 0.04, 8, Math.PI / 8)).map(([x, y]) => [x, y, 51] as V3)])
  cu.cap(ccw(circle(c, 0.95, 8, Math.PI / 8)).map(([x, y]) => [x, y, TOP + 0.8] as V3), false)
}
// the smaller copper pinnacles mid-face and a low central lantern
for (const [x, y] of [[TC[0], U0 + 0.3], [T1 - 0.3, TC[1]], [TC[0], U1 - 0.3], [T0 + 0.3, TC[1]]] as XY[]) pyramid(cu, [x, y], 0.45, TOP + 0.8, 45.5, 4)
pyramid(cu, TC, 1.6, TOP, 44, 4)
// the south porch in pale limestone
{
  const x0 = -3.6, x1 = 3.9, y0 = -41.4, y1 = U0 + 0.2
  prism(stone, rect(x0, x1, y0, y1), 0, 8.6, null, 0)
  gableRoof(slate, stone, x0, x1, y0, y1, 8.6, 13.4, 'y', 0.2, 0.25)
  const a: XY = [x0, y0], b: XY = [x1, y0], L = x1 - x0
  for (const z of [11.8]) pinnacle(stone, [(x0 + x1) / 2, y0 - 0.1], 0.25, 12.6, 13.3, z + 3)
  onWall(win, a, b, lancet(L / 2, 1.0, 9.6, 10.6, 2), 0.05)
  rose(stone, a, b, L / 2, 6.6, 1.15, 0.08)
  rose(win, a, b, L / 2, 6.6, 0.85, 0.1)
  for (const d of [-0.9, 0.9]) onWall(door, a, b, [[L / 2 + d - 0.65, 1.0], [L / 2 + d + 0.65, 1.0], [L / 2 + d + 0.65, 4.6], [L / 2 + d - 0.65, 4.6]], 0.1)
  for (const x of [x0, x1]) pinnacle(stone, [x, y0 + 0.4], 0.45, 0, 9.5, 12)
}

const lit = (p: V3, n: V3) => (n[2] > 0.75 ? 0.05 : p[1] < -28 ? 0.8 : 0.25)
await save('tor-metropolitan-united', 'Metropolitan United Church', [
  { part: brick, material: { ...finish('mu-brick', 0xdccb9f), floodlight: lit } },
  { part: stone, material: { ...PALETTE.trim, floodlight: lit } },
  { part: slate, material: finish('mu-slate', 0x737a82) },
  { part: cu, material: { ...PALETTE.copper, floodlight: () => 0.5 } },
  { part: win, material: PALETTE.window },
  { part: door, material: { ...PALETTE.entrance, color: 0x8a5e4c } },
], { anchor: [43.6539296, -79.3767134], bearing: 343.3 })
