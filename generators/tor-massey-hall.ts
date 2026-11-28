/**
 * Massey Hall, Toronto (1894, Sidney Badgley; restored 2018-2021 by
 * KPMB) — original procedural geometry, CC0-1.0.
 * bun generators/tor-massey-hall.ts
 * Uses the `face` helper exported from tor-st-michaels-cathedral.ts.
 *
 * Frame: x east-north-east +, y north-north-west +, z up, metres; origin
 * at the anchor on the ground. Bearing 343.3 (the street grid). Anchor =
 * area centroid of OSM way/62004062: -79.3789824, 43.6539686. The
 * pedimented front faces Shuter Street to the north (+y); Victoria Street
 * runs along the east side (+x).
 *
 * Scope: only the 1894 hall, OSM way/62004062. The Allied Music Centre
 * (2021) that wraps the hall's south end is a separate building in the
 * City massing (a 62 m "Site Plan" tier south of the hall) and is not
 * part of this model.
 *
 * Identity (from the photos):
 *  1. The red-brick temple front on Shuter Street: a central block under a
 *     pale stone pediment, brick pilasters, tall round-arched windows,
 *     red doors, the red MASSEY HALL sign over the entrances.   (p1, p3)
 *  2. The black iron fire escapes zig-zagging across the front and along
 *     both sides.                                               (p1, p3)
 *  3. The four-storey red-brick side walls: a rusticated buff sandstone
 *     base, punched windows, paired arched windows under a pale cornice,
 *     low wings either side of the taller pedimented centre.   (p1, p3)
 *
 * Plan: OSM way/62004062 turned into this frame and squared up:
 * x -18.2..18.2, y -23.8..23.2, with the front centre bay x -9.4..9.6
 * projecting to y 24.3.
 * Heights (no lidar in Canada):
 *  - OSM: 3 levels plus a roof level, gabled along the long axis.
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    the hall's tier averages 20.7 m, top 28.3 m (36.8 x 40.4 m).
 *  - estimated from p1 and p3 (storey counts against the 2.1 m doors):
 *    side cornices 19 m, the centre block's eaves 21 m, the pediment's
 *    apex 27 m (inside the massing's 28.3 m top); the sandstone base 0-4 m; fire-escape landings 8.4 m
 *    (front sides), 12 m (front centre) and 8.6 m (side balconies).
 *  - ground: Mapterhorn z15 0.1-1.2 m across the site, lowest at the
 *    north-east corner; elevation 0.
 *
 * Colours: the red-brown brick (OSM building:colour #803539; p3 in
 * daylight) pulled to the palette's lightness; the buff sandstone base and
 * the pale cornices; the dark grey roof; the fire escapes charcoal; the
 * red doors and the red sign as `entrance` (both lit at night).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  p1 "Massey Hall August 2017 02.jpg", Arild Vågen, CC BY-SA 4.0 —
 *     north-west: the front and the west side.
 *     https://commons.wikimedia.org/wiki/File:Massey_Hall_August_2017_02.jpg
 *  p2 "South facade of Massey Hall, 2017 08 04 -a (35686026623).jpg",
 *     booledozer, CC0 — the rear wall during the works.
 *     https://commons.wikimedia.org/wiki/File:South_facade_of_Massey_Hall,_2017_08_04_-a_(35686026623).jpg
 *  p3 "Massey Hall 2011.JPG", Secondarywaltz, CC0 — north-east: the front
 *     and the Victoria Street side in daylight.
 *     https://commons.wikimedia.org/wiki/File:Massey_Hall_2011.JPG
 * Massing: City of Toronto, 3D Massing 2025 (Open Government Licence – Toronto).
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the rear (south) wall is buff brick in p2 and now meets the
 * Allied Music Centre; it is drawn plain in the body brick. Window counts
 * on the sides are from p1/p3 at an angle; the sign is a plain box.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { archShape, onWall, rectShape } from './atl-tech-tower'
import { box, cornice, prism, save, type XY } from './atl-flatiron-building'
import { face } from './tor-st-michaels-cathedral'

const brick = new Part(), stone = new Part(), roof = new Part(), win = new Part(), iron = new Part(), door = new Part()
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A tilted slab (a stair flight or a landing) from a to b, `w` wide toward `side`, `t` thick. */
function beam(p: Part, a: V3, b: V3, side: XY, w: number, t: number) {
  const o = (q: V3, s: number, dz: number): V3 => [q[0] + side[0] * s, q[1] + side[1] * s, q[2] + dz]
  const c = [a, b].flatMap((q) => [o(q, 0, -t / 2), o(q, w, -t / 2), o(q, w, t / 2), o(q, 0, t / 2)])
  const ctr = c.reduce((s, q) => [s[0] + q[0] / 8, s[1] + q[1] / 8, s[2] + q[2] / 8] as V3, [0, 0, 0] as V3)
  const quads = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]
  for (const q of quads) {
    const pts = q.map((i) => c[i])
    const m = pts.reduce((s, v) => [s[0] + v[0] / 4, s[1] + v[1] / 4, s[2] + v[2] / 4] as V3, [0, 0, 0] as V3)
    face(p, pts, [m[0] - ctr[0], m[1] - ctr[1], m[2] - ctr[2]])
  }
}

const X = 18.2, Y0 = -23.8, Y1 = 23.2, CX = 9.5, FY = 24.3
const WING = 19, CE = 21, APEX = 27, BASE = 4

// ── Massing: the wings, the taller centre block, the front bay ──
for (const sg of [-1, 1]) {
  const x0 = sg < 0 ? -X : CX - 0.05, x1 = sg < 0 ? -CX + 0.05 : X
  prism(brick, rect(x0, x1, Y0, Y1), BASE, WING - 0.8, null, 0)
  prism(stone, rect(x0 - (sg < 0 ? 0.12 : 0), x1 + (sg > 0 ? 0.12 : 0), Y0 - 0.12, Y1 + 0.12), 0, BASE, null, 0)
  cornice(stone, rect(x0, x1, Y0, Y1), WING - 0.8, 0.8, 0.45, null)
  // a low lean-to roof from the wing cornice up against the centre block
  const xo = sg * X, xi = sg * CX
  face(roof, [[xo, Y0, WING], [xo, Y1, WING], [xi, Y1, CE - 0.3], [xi, Y0, CE - 0.3]], [0, 0, 1])
  face(brick, [[xo, Y1, WING], [xi, Y1, WING], [xi, Y1, CE - 0.3]], [0, 1, 0])
  face(brick, [[xo, Y0, WING], [xi, Y0, WING], [xi, Y0, CE - 0.3]], [0, -1, 0])
}
prism(brick, rect(-CX, CX, Y0, FY), BASE, CE - 0.9, null, 0)
prism(stone, rect(-CX, CX, Y0 - 0.12, FY + 0.12), 0, BASE, null, 0)
cornice(stone, rect(-CX, CX, Y0, FY), CE - 0.9, 0.9, 0.5, null)
// the centre block's gable roof, its pediment on the front
{
  const o = 0.5, z0 = CE, z1 = APEX
  const A: V3 = [-CX - o, FY + 0.6, z0 - 0.2], B: V3 = [0, FY + 0.6, z1], C: V3 = [CX + o, FY + 0.6, z0 - 0.2]
  const A2: V3 = [-CX - o, Y0 - 0.3, z0 - 0.2], B2: V3 = [0, Y0 - 0.3, z1], C2: V3 = [CX + o, Y0 - 0.3, z0 - 0.2]
  face(roof, [A2, A, B, B2], [-1, 0, 2]); face(roof, [C, C2, B2, B], [1, 0, 2]); face(roof, [A, A2, C2, C], [0, 0, -1])
  // the tympanum and its raking cornice in pale stone
  face(stone, [[-CX, FY + 0.05, z0], [CX, FY + 0.05, z0], [0, FY + 0.05, z1 - 0.5]], [0, 1, 0])
  face(stone, [A, C, B], [0, 1, 0])
  face(brick, [[-CX, Y0, z0], [CX, Y0, z0], [0, Y0, z1 - 0.5]], [0, -1, 0])
  face(stone, [A2, C2, B2], [0, -1, 0])
}

// ── The front on Shuter Street ──
{
  const a: XY = [CX, FY], b: XY = [-CX, FY] // outside (+y) to the right of a→b
  const s = (x: number) => CX - x
  // pilasters between the three bays and at the corners
  for (const x of [-CX + 0.5, -3.2, 3.2, CX - 0.5]) box(brick, x - 0.5, x + 0.5, FY, FY + 0.35, BASE, CE - 0.9, null, 0.1)
  // the sign band and the entrance doors in the stone base
  onWall(door, a, b, rectShape(s(3.0), s(-3.0), 4.4, 5.6), 0.12)
  for (const x of [-6.2, -1.3, 1.3, 6.2]) onWall(door, a, b, rectShape(s(x + 0.9), s(x - 0.9), 0.6, 3.2), 0.18)
  for (const x of [-1.3, 1.3]) onWall(win, a, b, rectShape(s(x + 0.9), s(x - 0.9), 3.3, 3.9), 0.18)
  // the centre bay: a fire-escape door and the tall arched windows above
  for (const x of [-1.2, 1.2]) {
    onWall(win, a, b, archShape(s(x), 1.5, 14.0, 17.2), 0.06)
    onWall(win, a, b, rectShape(s(x + 0.7), s(x - 0.7), 6.3, 9.6), 0.06)
  }
  onWall(door, a, b, rectShape(s(0.6), s(-0.6), 12.1, 14.0), 0.07)
  // the side bays: arched windows high up, a door onto each landing
  for (const x of [-6.3, 6.3]) {
    onWall(win, a, b, archShape(s(x), 1.5, 13.6, 16.6), 0.06)
    onWall(win, a, b, rectShape(s(x + 0.75), s(x - 0.75), 10.6, 12.6), 0.06)
    onWall(door, a, b, rectShape(s(x + 0.6), s(x - 0.6), 8.6, 10.6), 0.07)
  }
  // the wings' fronts (set back to y 23.2): two arched windows a floor
  for (const sg of [-1, 1]) {
    const wa: XY = sg < 0 ? [-CX, Y1] : [X, Y1], wb: XY = sg < 0 ? [-X, Y1] : [CX, Y1]
    const L = X - CX
    for (const f of [0.3, 0.7]) {
      onWall(win, wa, wb, archShape(L * f, 1.3, 14.2, 16.6), 0.06)
      onWall(win, wa, wb, rectShape(L * f - 0.65, L * f + 0.65, 10.0, 12.6), 0.06)
      onWall(win, wa, wb, rectShape(L * f - 0.65, L * f + 0.65, 5.6, 8.2), 0.06)
    }
  }
  // fire escapes: landings at the side bays and the centre, flights between
  const fy = FY + 0.4, side: XY = [0, 1]
  beam(iron, [-7.6, fy, 8.4], [-5.0, fy, 8.4], side, 1.3, 0.3)
  beam(iron, [5.0, fy, 8.4], [7.6, fy, 8.4], side, 1.3, 0.3)
  beam(iron, [-1.2, fy, 12.0], [1.2, fy, 12.0], side, 1.3, 0.3)
  beam(iron, [-5.0, fy, 8.4], [-1.2, fy, 12.0], side, 1.0, 0.3)
  beam(iron, [5.0, fy, 8.4], [1.2, fy, 12.0], side, 1.0, 0.3)
  beam(iron, [-7.6, fy, 8.4], [-9.3, fy, 4.2], side, 1.0, 0.3)
  beam(iron, [7.6, fy, 8.4], [9.3, fy, 4.2], side, 1.0, 0.3)
  // the sign over the doors (lit red)
  box(door, -3.0, -1.4, FY + 0.3, FY + 1.6, 4.3, 6.2, door, 0.05)
}

// ── The long sides (east on Victoria Street, west): mirrored ──
for (const sg of [-1, 1]) {
  const a: XY = sg < 0 ? [-X, Y1] : [X, Y0], b: XY = sg < 0 ? [-X, Y0] : [X, Y1]
  const s = (y: number) => (sg < 0 ? Y1 - y : y - Y0)
  const n = 8, step = (Y1 - Y0) / n
  for (let k = 1; k < n; k++) {
    const y = Y0 + step * k, xo = sg * X
    box(brick, Math.min(xo, xo + sg * 0.3), Math.max(xo, xo + sg * 0.3), y - 0.45, y + 0.45, BASE, WING - 0.8, null, 0.1)
  }
  for (let k = 0; k < n; k++) {
    const yc = Y0 + step * (k + 0.5)
    onWall(win, a, b, rectShape(s(yc) - 0.7, s(yc) + 0.7, 1.4, 3.2), 0.18)
    onWall(win, a, b, rectShape(s(yc) - 0.75, s(yc) + 0.75, 5.4, 8.0), 0.06)
    onWall(win, a, b, rectShape(s(yc) - 0.75, s(yc) + 0.75, 9.6, 12.2), 0.06)
    for (const d of [-0.9, 0.9]) onWall(win, a, b, archShape(s(yc) + d, 1.1, 13.6, 16.0), 0.06)
  }
  // the fire escape: a balcony at the third floor and a flight down to the south
  const fx = sg * (X + 0.35), side: XY = [sg, 0]
  beam(iron, [fx, 9.0, 8.6], [fx, 21.5, 8.6], side, 1.3, 0.3)
  beam(iron, [fx, 9.0, 8.6], [fx, -1.5, 3.9], side, 1.0, 0.3)
  onWall(door, a, b, rectShape(s(20.4) - 0.6, s(20.4) + 0.6, 8.8, 10.9), 0.07)
}
// the plain rear wall
onWall(win, [-X, Y0], [X, Y0], rectShape(X - 1.0, X + 1.0, 1.0, 3.2), 0.18)

const lit = (p: V3, n: V3) => (n[2] > 0.75 ? 0.05 : n[1] > 0.5 ? 0.6 : 0.2)
await save('tor-massey-hall', 'Massey Hall', [
  { part: brick, material: { ...finish('mh-brick', 0xa45f52), floodlight: lit } },
  { part: stone, material: { ...finish('mh-sandstone', 0xc9b693), floodlight: lit } },
  { part: roof, material: finish('mh-roof', 0x868e96) },
  { part: win, material: PALETTE.window },
  { part: iron, material: finish('mh-iron', 0x4a4f57) },
  { part: door, material: { ...PALETTE.entrance, color: 0xb2483e } },
], { anchor: [43.6539686, -79.3789824], bearing: 343.3 })
