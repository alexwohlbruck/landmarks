/**
 * University College, University of Toronto (1859, Cumberland & Storm)
 * — original procedural geometry, CC0-1.0.
 * bun generators/tor-university-college.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground. Bearing 343.5 (the campus grid): the -y face is the south
 * front on King's College Circle, facing the Front Campus. Anchor = centroid
 * of OSM way/8032167: -79.395782, 43.662902. Elevation 0.
 *
 * Identity (photos below):
 *  1. The square Norman tower in the middle of the south front: the gabled
 *     round-arched porch with its two pinnacles, a pair of round windows
 *     over it, the triple belfry arcade, the corbelled parapet with its
 *     corner pinnacles and the tall conical stair turret on the north-east
 *     corner.                                                 (bw, gog1)
 *  2. The long two-storey ranges of paired round-arched windows under
 *     steep slate hip roofs with gabled dormers.               (bw, gog1)
 *  3. The two steep mansard pavilions with iron cresting at the ends of the
 *     front range, and the conical turret at the south-east corner.
 *  4. The quadrangle behind: east, west and north ranges round an open
 *     court, the tall pyramid-roofed east tower, and the round Croft
 *     Chapter House with its conical roof at the south-west.
 *
 * Plan: OSM way/8032167 and its parts way/1039490545-589, turned into the
 * frame (scratch ring.py); each block below is drawn on its part's
 * rectangle (within about 0.5 m).
 * Heights: OSM part heights (ranges 12-19, pavilions 23, tower walls 31-32,
 * corner pinnacles 34, stair turret 40, east tower 33, SE turret 24,
 * chapter house 13-15), checked against the City of Toronto 3D Massing
 * 2025 (tower 40.1, east tower 35.5, SE turret 24.4) and photo-scaled from
 * bw (the tower's 31 m walls): front range eaves 13.5, ridges 20; pavilions
 * eaves 15, mansard tops 23.5 (OSM 23) with cresting to 25.
 * The east tower (way/1039490552, pyramidal, OSM 33, massing 35.5) is
 * drawn as a short tower under a steep pyramid to 34.5, as the photos
 * show a tall slender roof there.
 * Estimated: the eave heights of the rear ranges (OSM's heights taken as
 * ridges), the court faces and the north side, which no photo here shows.
 * Colour: the buff-grey Ohio sandstone #b4ab9b with paler dressings
 * #d6cfbf (bw, daylight); slate roofs #8f8c94 (grey with a purple cast:
 * the purple bands are left out); cresting in the roof colour.
 *
 * Night: the south front is floodlit (`_FLOODLIGHT`); windows `window`,
 * the porch doors `entrance`.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  bw    "University College, University of Toronto, Canada.jpg",
 *        BeautifulWaters, CC BY-SA 4.0 (south-east, daylight)
 *  gog1  "Toronto University College 1.jpg", GoginkLobabi, CC BY-SA 4.0
 *        (south-east, far)
 *  luo   "University College Toronto by Louie Luo.jpg", Louie Luo,
 *        CC BY-SA 4.0 (south, dusk)
 * Massing: City of Toronto, 3D Massing 2025,
 * https://open.toronto.ca/dataset/3d-massing/ (Open Government Licence –
 * Toronto). No look-only sources. No commercial imagery.
 *
 * Doubts: only the south front and the south-east are photographed; the
 * north and court sides follow OSM's plan with the front's window rhythm.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, gableRoof, hipRoof, onWall, pyramid, rectShape, revolve } from './atl-tech-tower'
import { at, box, capPoly, circle, cornice, prism, save, smoothWall, type XY } from './atl-flatiron-building'

const stone = new Part(), dress = new Part(), roof = new Part(), win = new Part(), door = new Part()

type Rect = [number, number, number, number]
type Side = 'S' | 'E' | 'N' | 'W'
const ring = ([x0, x1, y0, y1]: Rect): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
function face([x0, x1, y0, y1]: Rect, s: Side): [XY, XY] {
  return s === 'S' ? [[x0, y0], [x1, y0]] : s === 'E' ? [[x1, y0], [x1, y1]] : s === 'N' ? [[x1, y1], [x0, y1]] : [[x0, y1], [x0, y0]]
}
const len2 = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])

type Row = { z0: number; z1: number; w: number; bay: number; pair?: boolean }
/** Round-arched windows along a face, one (or a pair) per bay. */
function windows(a: XY, b: XY, rows: Row[], margin = 1.5, s0 = 0, s1 = len2(a, b)) {
  for (const r of rows) {
    const L = s1 - s0 - 2 * margin
    if (L < r.w * 2) continue
    const n = Math.max(1, Math.round(L / r.bay)), step = L / n
    for (let k = 0; k < n; k++) {
      const s = s0 + margin + step * (k + 0.5)
      for (const d of r.pair ? [-0.42, 0.42] : [0]) onWall(win, a, b, archShape(s + d * (r.w + 0.25), r.w, r.z0, r.z1 - r.w / 2, 4), 0.06)
    }
  }
}
const ROWS: Row[] = [
  { z0: 3.0, z1: 6.6, w: 1.0, bay: 3.8, pair: true },
  { z0: 8.0, z1: 11.6, w: 1.0, bay: 3.8, pair: true },
]
const LOW: Row[] = [{ z0: 1.8, z1: 4.6, w: 1.0, bay: 3.6 }, { z0: 5.6, z1: 8.0, w: 1.0, bay: 3.6 }]

/** A stone block with its plinth and cornice. */
function block(r: Rect, eave: number) {
  prism(stone, ring(r), 0, eave, null, 0)
  prism(dress, ring([r[0] - 0.06, r[1] + 0.06, r[2] - 0.06, r[3] + 0.06]), 0, 1.0, null, 0)
  cornice(dress, ring(r), eave - 0.6, 0.6, 0.3, null)
}
/** A mansard: steep sides from the eaves to a flat top inset by d, with cresting round the top. */
function mansard(r: Rect, z0: number, z1: number, d: number) {
  const o = ring([r[0] - 0.3, r[1] + 0.3, r[2] - 0.3, r[3] + 0.3]), i = ring([r[0] + d, r[1] - d, r[2] + d, r[3] - d])
  roof.loft([at(o, z0), at(i, z1)])
  capPoly(roof, i, z1, true)
  capPoly(roof, o, z0, false)
  // iron cresting: a thin rail with posts
  const [x0, x1, y0, y1] = [r[0] + d, r[1] - d, r[2] + d, r[3] - d]
  box(roof, x0, x1, y0, y0 + 0.12, z1, z1 + 0.9, roof, 0.02)
  box(roof, x0, x1, y1 - 0.12, y1, z1, z1 + 0.9, roof, 0.02)
  box(roof, x0, x0 + 0.12, y0, y1, z1, z1 + 0.9, roof, 0.02)
  box(roof, x1 - 0.12, x1, y0, y1, z1, z1 + 0.9, roof, 0.02)
  for (const [x, y] of i) pyramid(roof, [x, y], 0.2, z1, z1 + 1.8)
}
/** A gabled dormer standing on face a→b at its eave z. */
function dormer(a: XY, b: XY, s: number, z: number, W = 1.3, D = 2.6) {
  const L = len2(a, b), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const c: XY = [a[0] + t[0] * s, a[1] + t[1] * s]
  const p1: XY = [c[0] - t[0] * W + n[0] * 0.1, c[1] - t[1] * W + n[1] * 0.1], p2: XY = [c[0] + t[0] * W - n[0] * D, c[1] + t[1] * W - n[1] * D]
  const x0 = Math.min(p1[0], p2[0]), x1 = Math.max(p1[0], p2[0]), y0 = Math.min(p1[1], p2[1]), y1 = Math.max(p1[1], p2[1])
  box(stone, x0, x1, y0, y1, z - 0.8, z + 2.0, null, 0)
  gableRoof(roof, stone, x0, x1, y0, y1, z + 2.0, z + 3.6, Math.abs(t[0]) > 0.5 ? 'y' : 'x', 0.25, 0.2)
  onWall(win, a, b, archShape(s, 0.9, z - 0.3, z + 1.3, 4), 0.16)
}
/** A range: block, hip roof, windows on the listed faces. */
function range(r: Rect, eave: number, ridge: number, faces: Side[], rows = ROWS, margin = 1.5) {
  block(r, eave)
  hipRoof(roof, ...r, eave, ridge, 0.4)
  for (const s of faces) windows(...face(r, s), rows, margin)
}

// ── The front range ──
const FR: Rect = [-12.9, 34.1, -39.6, -25.6]
range(FR, 13.5, 20, ['N'])
{
  // the south face, either side of the tower and its flanking bays
  const [a, b] = face(FR, 'S')
  windows(a, b, ROWS, 1.0, 0, 13.6)
  windows(a, b, ROWS, 1.0, 33.8, 47.0)
  for (const s of [3.5, 8.5, 38.0, 43.0]) dormer(a, b, s, 13.5)
}
// the bays flanking the tower, and the block behind it
for (const r of [[1.0, 5.8, -42.5, -33.9], [15.8, 20.6, -42.4, -35.3]] as Rect[]) {
  block(r, 13.5)
  hipRoof(roof, ...r, 13.5, 18, 0.3)
  windows(...face(r, 'S'), [{ z0: 3.0, z1: 6.6, w: 1.0, bay: 3.5 }, { z0: 8.0, z1: 11.6, w: 1.0, bay: 3.5 }], 0.6)
}
range([1.5, 19.8, -25.7, -20.3], 13.5, 17, ['N'])

// ── The end pavilions of the front, with their mansards ──
for (const r of [[-22.6, -12.9, -39.5, -25.8], [34.1, 43.8, -39.5, -25.6]] as Rect[]) {
  block(r, 15)
  mansard(r, 15, 23.5, 2.6)
  for (const s of ['S', 'N'] as Side[]) {
    const [a, b] = face(r, s)
    windows(a, b, [...ROWS, { z0: 12.4, z1: 14.4, w: 1.0, bay: 3.2, pair: true }], 1.2)
  }
  const [a, b] = face(r, 'S'), L = len2(a, b)
  dormer(a, b, L / 2, 15, 1.4, 3.2)
  // chimney stacks at the back corners
  for (const x of [r[0] + 1.4, r[1] - 1.4]) box(dress, x - 0.7, x + 0.7, r[3] - 2.4, r[3] - 1.0, 19, 25.5, dress, 0.15)
}

// ── The east end and the south-east turret ──
range([43.7, 56.2, -43.3, -25.8], 13.5, 20, ['S', 'E'])
{
  const c: XY = [55.0, -29.0]
  smoothWall(stone, circle(c, 3.2, 14), 0, 15)
  revolve(dress, c, [[3.5, 14.4], [3.5, 15.2]], 14)
  revolve(roof, c, [[3.6, 15.2], [0, 24.4]], 14)
  for (const d of [0, 1]) for (const ang of [-30, 30]) {
    const a2 = (ang * Math.PI) / 180, p: XY = [c[0] + 3.2 * Math.cos(a2), c[1] + 3.2 * Math.sin(a2)], t: XY = [-Math.sin(a2), Math.cos(a2)]
    onWall(win, [p[0] - t[0] * 2, p[1] - t[1] * 2], [p[0] + t[0] * 2, p[1] + t[1] * 2], archShape(2, 0.9, 2.2 + d * 4.6, 4.8 + d * 4.6, 4), 0.08)
  }
}

// ── The west wing, the low link and the Croft Chapter House ──
range([-36.3, -21.2, -43.4, -16.5], 9.5, 14, ['S', 'W'], LOW)
{
  const c: XY = [-35.6, -44.0]
  smoothWall(stone, circle(c, 1.8, 10), 0, 16)
  revolve(roof, c, [[2.0, 16], [0, 22]], 10)
}
range([-52.0, -36.3, -38.0, -28.0], 4.8, 7.2, ['S', 'N'], [{ z0: 1.4, z1: 3.8, w: 0.9, bay: 3 }])
range([-44.2, -36.3, -45.6, -38.0], 4.8, 7.2, ['S'], [{ z0: 1.4, z1: 3.8, w: 0.9, bay: 3 }], 0.8)
{
  const c: XY = [-52.2, -45.7]
  smoothWall(stone, circle(c, 8.0, 16, Math.PI / 16), 0, 8.0)
  revolve(dress, c, [[8.3, 7.5], [8.3, 8.1]], 16, Math.PI / 16)
  revolve(roof, c, [[8.4, 8.1], [4.4, 11.2], [4.0, 11.2]], 16, Math.PI / 16, false, false)
  smoothWall(stone, circle(c, 4.0, 16, Math.PI / 16), 11.2, 12.4)
  revolve(roof, c, [[4.3, 12.4], [0, 15]], 16, Math.PI / 16)
  for (let k = 0; k < 16; k++) {
    if (k >= 1 && k <= 3) continue // where the link meets it
    const a2 = (k / 16) * Math.PI * 2 + Math.PI / 16 + Math.PI / 16, p: XY = [c[0] + 7.95 * Math.cos(a2), c[1] + 7.95 * Math.sin(a2)], t: XY = [-Math.sin(a2), Math.cos(a2)]
    onWall(win, [p[0] - t[0] * 1.5, p[1] - t[1] * 1.5], [p[0] + t[0] * 1.5, p[1] + t[1] * 1.5], archShape(1.5, 1.1, 2.4, 6.0, 4), 0.08)
  }
}

// ── The west, north-west and north ranges ──
range([-38.0, -26.9, -16.6, 28.9], 8.5, 13, ['W', 'E'], LOW)
range([-49.0, -23.8, 28.8, 41.1], 10, 15, ['N', 'W', 'S'], LOW, 1.2)
{
  box(stone, -27.8, -23.8, 28.9, 32.9, 0, 17, null, 0)
  cornice(dress, ring([-27.8, -23.8, 28.9, 32.9]), 16.4, 0.6, 0.3, null)
  pyramid(roof, [-25.8, 30.9], 2.3, 17, 22)
}
box(stone, -48.8, -38.9, 41.1, 42.6, 0, 6, roof, 0.2) // the low strip on the north side (way/1039490557)
range([-68.4, -49.0, 32.9, 49.3], 3.6, 5.6, ['N', 'W', 'S'], [{ z0: 1.2, z1: 3.0, w: 0.9, bay: 3 }])
range([-19.9, 38.6, 20.4, 42.4], 10, 15, ['N', 'S'], LOW)

// ── The east ranges and the east tower ──
range([33.9, 51.6, 9.4, 34.7], 11, 17, ['E', 'W', 'N'], LOW)
range([36.4, 53.7, -25.6, 9.4], 10.5, 16, ['E', 'W'], LOW)
{
  const r: Rect = [46.8, 53.7, 0.8, 7.7]
  // a short tower under a tall, steep pyramid (it reads as a cone in bw and gog1)
  block(r, 18)
  pyramid(roof, [(r[0] + r[1]) / 2, (r[2] + r[3]) / 2], (r[1] - r[0]) / 2 + 0.3, 18, 34.5)
  for (const s of ['E', 'N', 'S'] as Side[]) {
    const [a, b] = face(r, s), L = len2(a, b)
    for (const d of [-1.1, 1.1]) onWall(win, a, b, archShape(L / 2 + d, 1.1, 12.6, 16.0, 4), 0.06)
  }
}

// ── The tower ──
{
  const T: Rect = [5.8, 15.8, -44.1, -33.8], WALL = 31
  block(T, WALL)
  // the corbelled parapet, projecting
  prism(dress, ring([T[0] - 0.35, T[1] + 0.35, T[2] - 0.35, T[3] + 0.35]), WALL - 1.2, WALL + 1.2, dress, 0.1)
  // the corner pinnacles: square shafts with short pyramids (OSM 34)
  for (const [x, y] of [[T[0], T[2]], [T[1], T[2]], [T[0], T[3]]] as XY[]) {
    box(dress, x - 0.9, x + 0.9, y - 0.9, y + 0.9, WALL - 1.2, WALL + 2.0, null, 0.1)
    pyramid(dress, [x, y], 1.0, WALL + 2.0, 35)
  }
  // the stair turret on the north-east corner: round shaft and tall cone (OSM 40)
  const st: XY = [15.4, -34.4]
  smoothWall(stone, circle(st, 1.75, 12), WALL, 34.0)
  revolve(dress, st, [[1.95, 33.6], [1.95, 34.2]], 12)
  revolve(roof, st, [[2.0, 34.2], [0, 40.1]], 12)
  // openings on the outward faces: the round windows over the porch, the belfry arcade
  for (const s of ['S', 'E', 'W'] as Side[]) {
    const [a, b] = face(T, s), L = len2(a, b)
    if (s === 'S') for (const d of [-1.2, 1.2]) {
      onWall(dress, a, b, archShape(L / 2 + d, 1.9, 12.6, 15.6, 8), 0.04)
      onWall(win, a, b, archShape(L / 2 + d, 1.4, 12.9, 15.6, 8), 0.08)
    }
    if (s === 'S') {
      onWall(dress, a, b, archShape(L / 2, 5.6, 11.8, 16.4, 10), 0.02)
      for (const d of [-2.2, 2.2]) onWall(win, a, b, archShape(L / 2 + d, 0.8, 18.4, 20.4, 4), 0.06)
    } else windows(a, b, [{ z0: 13, z1: 16, w: 1.0, bay: 3 }], 3)
    for (const d of [-2.2, 0, 2.2]) {
      onWall(dress, a, b, archShape(L / 2 + d, 1.9, 22.6, 26.4, 8), 0.04)
      onWall(win, a, b, archShape(L / 2 + d, 1.4, 22.9, 26.4, 8), 0.08)
    }
    // the corbel table under the parapet
    for (let k = 0; k < 9; k++) onWall(dress, a, b, archShape(1 + (k * (L - 2)) / 8, 0.5, 29.1, 29.5, 3), 0.06)
  }
  for (const z of [11.2, 21.6]) prism(dress, ring([T[0] - 0.1, T[1] + 0.1, T[2] - 0.1, T[3] + 0.1]), z, z + 0.4, null, 0)
}

// ── The porch: a gabled mass with its pinnacles and the round portal ──
{
  const P: Rect = [5.6, 16.0, -46.0, -44.1]
  block(P, 7.2)
  gableRoof(roof, dress, P[0], P[1], P[2], P[3], 7.2, 10.6, 'y', 0.15, 0.25)
  const [a, b] = face(P, 'S'), L = len2(a, b)
  onWall(dress, a, b, archShape(L / 2, 4.4, 0.8, 4.4, 10), 0.04)
  onWall(door, a, b, archShape(L / 2, 2.6, 0.8, 3.6, 10), 0.08)
  for (const x of [P[0] + 0.4, P[1] - 0.4]) {
    box(dress, x - 0.55, x + 0.55, P[2], P[2] + 1.1, 0, 8.6, null, 0.1)
    pyramid(dress, [x, P[2] + 0.55], 0.6, 8.6, 11.2)
  }
}

if (process.env.DBG) console.log({ stone: stone.triangles, dress: dress.triangles, roof: roof.triangles, win: win.triangles, door: door.triangles })
const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : p[1] < -30 && n[1] < -0.5 ? 0.75 : p[1] < -30 ? 0.5 : 0.25)
await save('tor-university-college', 'University College', [
  { part: stone, material: { ...finish('uc-sandstone', 0xb4ab9b), floodlight: lit } },
  { part: dress, material: { ...finish('uc-dressing', 0xd6cfbf), floodlight: lit } },
  { part: roof, material: finish('uc-slate', 0x8f8c94) },
  { part: win, material: PALETTE.window },
  { part: door, material: PALETTE.entrance },
], { height: 40.1, anchor: [43.662902, -79.395782], bearing: 343.5 }, 6500)
