/**
 * Hart House, University of Toronto (1919, Sproatt & Rolph)
 * — original procedural geometry, CC0-1.0.
 * bun generators/tor-hart-house.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground. Bearing 343.5 (the campus grid). Anchor = centroid of the
 * outer ring of OSM relation/1989: -79.3944905, 43.6639253. Elevation 0.
 *
 * Identity (photos below):
 *  1. A Collegiate Gothic quadrangle of grey-buff rubble with pale
 *     dressings under steep grey-green slate roofs, round an open court.
 *  2. The Great Hall on the east side, the tallest roof, with its tall
 *     pointed windows and parapet gable to the south.     (massing, wlad)
 *  3. The south front on Hart House Circle: three storeys over the sunken
 *     ground, two parapet-gabled pavilions, the clustered chimney stacks
 *     on the ridges.                                              (wlad)
 *  4. The west range seen from the Back Campus: two storeys with gabled
 *     dormers and arched doorways, joined at its south end to Soldiers'
 *     Tower (a separate model).                     (backcampus, mutovkin)
 *  5. The two square stair towers with crenellated tops on the north side.
 *
 * Plan: the outer and inner rings of OSM relation/1989 (outer ways 7948422,
 * 1236717403/405/407/408, inner 8166915) turned into the frame (scratch
 * ring printout in notes.md): the court x -36.5..22.9, y -12.5..8.5; each
 * block below follows the outline's steps to within about 0.5 m. OSM has
 * no building:parts here.
 * Ground: Mapterhorn lies about 0.8 m over the base along the south front
 * (the sunken area by Hart House Circle) and 3-4 m over it in the court
 * and to the north and west, so the base is at the south front, the north,
 * west and court faces start their openings 3 m up, and the heights below
 * are over the base.
 * Heights: City of Toronto 3D Massing 2025 (lidar-derived): the Great Hall
 * to 23.3 m over its ground (drawn 25.3 over the base), the north-east
 * strip 22.6 (the north-east tower, drawn 24.5), the rest averaging 10.6
 * over the ground; photo-scaled from backcampus (Soldiers' Tower 12 m wide
 * = 150 px): the west range eaves 9.5 and ridge 16 over its ground; from
 * wlad the south front three storeys, eaves about 13.5.
 * Estimated: the north and east faces (no photo here), the chimney stacks'
 * places (wlad shows two clusters on the south range).
 * Colour: grey-buff rubble #b0a998, pale limestone dressings #d9d0bc, the
 * slate a grey-green #8f9a96 (wlad, backcampus).
 *
 * Night: the stone is lightly floodlit (`_FLOODLIGHT`); windows `window`,
 * the doors `entrance`.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  wlad       "Toronto - ON - Hart House.jpg", Wladyslaw, CC BY-SA 3.0
 *             (south front from the south-east)
 *  backcampus "A view from the Back Campus of the University of
 *             Toronto.jpg", Maksim Sokolov, CC BY-SA 4.0 (west)
 *  mutovkin   "The Soldiers' Tower and Hart House, UofT (2001)
 *             (50945688457).jpg", Sergei Mutovkin, CC BY 2.0 (west)
 * Massing: City of Toronto, 3D Massing 2025,
 * https://open.toronto.ca/dataset/3d-massing/ (Open Government Licence –
 * Toronto). No look-only sources. No commercial imagery.
 *
 * Soldiers' Tower (way/28822997) is its own model, tor-soldiers-tower; this
 * one stops at the link wall that meets the tower's east face.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { gableRoof, hipRoof, onWall, pyramid, rectShape } from './atl-tech-tower'
import { box, cornice, prism, save, type XY } from './atl-flatiron-building'

const stone = new Part(), dress = new Part(), roof = new Part(), win = new Part(), door = new Part()

type Rect = [number, number, number, number]
type Side = 'S' | 'E' | 'N' | 'W'
const ring = ([x0, x1, y0, y1]: Rect): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
function face([x0, x1, y0, y1]: Rect, s: Side): [XY, XY] {
  return s === 'S' ? [[x0, y0], [x1, y0]] : s === 'E' ? [[x1, y0], [x1, y1]] : s === 'N' ? [[x1, y1], [x0, y1]] : [[x0, y1], [x0, y0]]
}
const len2 = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])

const G = 3.0 // the ground of the court, north and west over the base
/** Rows of mullioned windows: a panel per window with a pale surround. */
function windows(a: XY, b: XY, rows: [number, number][], bay = 3.6, w = 1.7, margin = 1.5, s0 = 0, s1 = len2(a, b)) {
  const L = s1 - s0 - 2 * margin
  if (L < w * 1.5) return
  const n = Math.max(1, Math.round(L / bay)), step = L / n
  for (let k = 0; k < n; k++) {
    const s = s0 + margin + step * (k + 0.5)
    for (const [z0, z1] of rows) {
      onWall(dress, a, b, rectShape(s - w / 2 - 0.18, s + w / 2 + 0.18, z0 - 0.18, z1 + 0.18), 0.04)
      onWall(win, a, b, rectShape(s - w / 2, s + w / 2, z0, z1), 0.08)
    }
  }
}
const UP: [number, number][] = [[G + 1.0, G + 3.2], [G + 4.4, G + 6.6]]
const SOUTH: [number, number][] = [[1.4, 3.6], [4.8, 7.2], [8.6, 11.0]]

/** A range: walls, a plinth, a pale coping, and a gabled roof along `axis`. */
function range(r: Rect, eave: number, ridge: number, axis: 'x' | 'y', faces: [Side, [number, number][]][] = []) {
  prism(stone, ring(r), 0, eave, null, 0)
  cornice(dress, ring(r), eave - 0.5, 0.5, 0.25, null)
  gableRoof(roof, stone, ...r, eave, ridge, axis, 0.35, 0.3)
  for (const [s, rows] of faces) windows(...face(r, s), rows)
}
/** A cluster of chimney flues on a ridge. */
function chimneys(c: XY, z0: number, z1: number, n: number, along: 'x' | 'y') {
  for (let k = 0; k < n; k++) {
    const d = (k - (n - 1) / 2) * 1.15
    const x = c[0] + (along === 'x' ? d : 0), y = c[1] + (along === 'y' ? d : 0)
    box(dress, x - 0.52, x + 0.52, y - 0.52, y + 0.52, z0, z1, dress, 0.08)
  }
}
/** A square stair tower with a crenellated top. */
function tower(r: Rect, top: number, faces: Side[]) {
  prism(stone, ring(r), 0, top, null, 0)
  prism(dress, ring([r[0] - 0.15, r[1] + 0.15, r[2] - 0.15, r[3] + 0.15]), top - 0.6, top, dress, 0.05)
  const [x0, x1, y0, y1] = r
  for (const [a, b] of [face(r, 'S'), face(r, 'N'), face(r, 'E'), face(r, 'W')]) {
    const L = len2(a, b), n = Math.max(2, Math.round(L / 1.6))
    for (let k = 0; k <= n; k += 2) {
      const t = (k / n), p: XY = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      box(dress, Math.max(x0 - 0.15, p[0] - 0.4), Math.min(x1 + 0.15, p[0] + 0.4), Math.max(y0 - 0.15, p[1] - 0.4), Math.min(y1 + 0.15, p[1] + 0.4), top, top + 1.0, dress, 0.05)
    }
  }
  for (const s of faces) {
    const [a, b] = face(r, s), L = len2(a, b)
    for (const z of [G + 1.5, G + 5.5, G + 9.5]) if (z + 2.4 < top - 1) onWall(win, a, b, rectShape(L / 2 - 0.5, L / 2 + 0.5, z, z + 2.4), 0.06)
  }
}
/** A parapet gable on face a→b: a pale-coped triangle standing over the eave, with a window. */
function parapetGable(a: XY, b: XY, eave: number, peak: number, win2?: [number, number, number]) {
  const L = len2(a, b)
  onWall(stone, a, b, [[0, eave - 0.01], [L, eave - 0.01], [L / 2, peak]], 0.03)
  onWall(dress, a, b, [[0, eave - 0.3], [0.7, eave - 0.3], [L / 2, peak - 0.6], [L / 2, peak + 0.4]], 0.05)
  onWall(dress, a, b, [[L - 0.7, eave - 0.3], [L, eave - 0.3], [L / 2, peak + 0.4], [L / 2, peak - 0.6]], 0.05)
  if (win2) {
    const [w, z0, z1] = win2
    onWall(dress, a, b, [[L / 2 - w / 2 - 0.3, z0 - 0.3], [L / 2 + w / 2 + 0.3, z0 - 0.3], [L / 2 + w / 2 + 0.3, z1], [L / 2, z1 + w * 0.6 + 0.4], [L / 2 - w / 2 - 0.3, z1]], 0.04)
    onWall(win, a, b, [[L / 2 - w / 2, z0], [L / 2 + w / 2, z0], [L / 2 + w / 2, z1], [L / 2, z1 + w * 0.6], [L / 2 - w / 2, z1]], 0.08)
  }
}

// ── The west range (from the Back Campus) and its link to Soldiers' Tower ──
const WR: Rect = [-54.0, -36.5, -25.3, 28.7]
range(WR, 12.5, 19.5, 'y', [['W', UP], ['E', UP], ['S', SOUTH], ['N', UP]])
for (const y of [-12, 0, 12, 22]) {
  // gabled dormers on the west face
  const r: Rect = [-54.2, -51.0, y - 2.2, y + 2.2]
  box(stone, ...r, 11.5, 14.6, null, 0)
  gableRoof(roof, stone, ...r, 14.6, 16.8, 'x', 0.25, 0.25)
  onWall(win, [-54.2, y + 2.2], [-54.2, y - 2.2], rectShape(1.3, 3.1, 12.0, 14.0), 0.06)
}
for (const y of [-6, 6]) onWall(door, [-54.0, y + 2], [-54.0, y - 2], [[1.0, G], [3.0, G], [3.0, G + 2.2], [2.0, G + 3.2], [1.0, G + 2.2]], 0.08)
chimneys([-45.2, 4], 18.5, 24, 3, 'y')
range([-63.2, -54.0, -25.2, -20.6], 6.5, 8.5, 'x', [['N', [[G + 1, G + 2.6]]]])

// ── The south ranges ──
const S2: Rect = [-37.0, -28.7, -33.2, -12.5], S3: Rect = [-28.7, 8.4, -31.0, -12.5], S4: Rect = [8.4, 17.7, -33.5, -12.5], S5: Rect = [17.6, 28.0, -26.0, -12.5]
range(S3, 13.5, 20, 'x', [['S', SOUTH], ['N', UP]])
for (const r of [S2, S4]) {
  range(r, 14, 21, 'y', [['E', SOUTH], ['W', SOUTH]])
  const [a, b] = face(r, 'S')
  parapetGable(a, b, 14, 21.6)
  windows(a, b, SOUTH.slice(0, 2), 3.2, 1.8, 1.2)
  // an oriel-like bay in the gable (wlad)
  const L = len2(a, b)
  onWall(dress, a, b, rectShape(L / 2 - 1.8, L / 2 + 1.8, 8.2, 13.4), 0.04)
  onWall(win, a, b, rectShape(L / 2 - 1.4, L / 2 + 1.4, 8.6, 12.6), 0.08)
}
range(S5, 13, 19, 'x', [['S', SOUTH], ['N', UP]])
chimneys([-19, -21.8], 19, 25, 4, 'x')
chimneys([-2, -21.8], 19, 25, 3, 'x')
for (const r of [S2, S4]) chimneys([(r[0] + r[1]) / 2, r[2] + 1.6], 20, 26, 4, 'x')
// the main door on the south front, under the east pavilion
{
  const [a, b] = face(S3, 'S'), L = len2(a, b)
  onWall(dress, a, b, [[L - 4.6, 0.8], [L - 1.4, 0.8], [L - 1.4, 3.6], [L - 3.0, 5.0], [L - 4.6, 3.6]], 0.04)
  onWall(door, a, b, [[L - 4.1, 0.8], [L - 1.9, 0.8], [L - 1.9, 3.3], [L - 3.0, 4.4], [L - 4.1, 3.3]], 0.08)
}

// ── The Great Hall and the east block ──
const GH: Rect = [28.0, 42.0, -28.0, 9.0]
range(GH, 16, 25.3, 'y')
{
  const [a, b] = face(GH, 'S')
  parapetGable(a, b, 16, 26.0, [3.6, 5.0, 12.2])
  windows(a, b, [[1.4, 3.6]], 3.4, 1.8, 1.4)
  for (const s of ['E', 'W'] as Side[]) {
    const [fa, fb] = face(GH, s), L = len2(fa, fb)
    for (let k = 0; k < 6; k++) {
      const m = 4.5 + k * ((L - 9) / 5)
      onWall(dress, fa, fb, [[m - 1.15, 12.6], [m + 1.15, 12.6], [m + 1.15, 14.6], [m, 15.6], [m - 1.15, 14.6]], 0.04)
      onWall(win, fa, fb, [[m - 0.85, 12.9], [m + 0.85, 12.9], [m + 0.85, 14.6], [m, 15.3], [m - 0.85, 14.6]], 0.08)
    }
  }
  // a small flèche on the ridge
  pyramid(roof, [35, -8], 0.9, 25.0, 28.5)
}
range([22.9, 28.0, -12.5, 9.0], 12, 14.5, 'y', [['W', UP]])
const EB: Rect = [42.0, 57.4, -26.0, 11.9]
range(EB, 12.5, 18.5, 'y', [['E', [[1.6, 3.8], [5.2, 7.4], [8.6, 10.8]]], ['S', SOUTH]])
chimneys([49.7, -6], 18, 21.5, 2, 'y')

// ── The north range, the north-east block and the two stair towers ──
const NR: Rect = [-54.0, 22.9, 8.5, 28.5]
range(NR, 13, 20, 'x', [['N', UP], ['S', UP]])
chimneys([-30, 18.5], 19.5, 24.5, 3, 'x')
chimneys([0, 18.5], 19.5, 24.5, 3, 'x')
range([22.9, 54.0, 9.0, 28.3], 12.5, 18.5, 'x', [['N', UP], ['E', [[G + 1, G + 3.2], [G + 4.4, G + 6.6]]]])
tower([22.4, 28.9, 20.0, 34.8], 24.5, ['N', 'E', 'W'])
tower([-49.0, -42.8, 24.0, 35.1], 17.0, ['N', 'W', 'E'])
// the small north bay
range([-13.1, -7.3, 26.5, 29.3], 12, 15.5, 'y', [['N', UP]])
// court-side doors
for (const [a, b] of [[[-36.5, -2], [-36.5, 2]], [[-10, -12.5], [-14, -12.5]]] as [XY, XY][]) onWall(door, a, b, [[0.9, G], [3.1, G], [3.1, G + 2.4], [2.0, G + 3.3], [0.9, G + 2.4]], 0.08)

if (process.env.DBG) console.log({ stone: stone.triangles, dress: dress.triangles, roof: roof.triangles, win: win.triangles, door: door.triangles })
const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : p[1] < -24 ? 0.55 : 0.25)
await save('tor-hart-house', 'Hart House', [
  { part: stone, material: { ...finish('hh-rubble', 0xb0a998), floodlight: lit } },
  { part: dress, material: { ...finish('hh-dressing', 0xd9d0bc), floodlight: lit } },
  { part: roof, material: finish('hh-slate', 0x8f9a96) },
  { part: win, material: PALETTE.window },
  { part: door, material: PALETTE.entrance },
], { height: 28.5, anchor: [43.6639253, -79.3944905], bearing: 343.5 }, 6500)
