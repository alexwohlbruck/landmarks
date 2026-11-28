/**
 * Osgoode Hall, Toronto (1829-1860; the Queen Street front by Cumberland &
 * Storm, 1857). Original procedural geometry, CC0-1.0.
 * bun generators/tor-osgoode-hall.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground. Bearing 343.5: square to Toronto's grid; the Queen Street
 * front faces -y. Anchor = centroid of OSM relation/37964's outer way
 * (way/397845460): -79.385544, 43.652132. Elevation 0.
 *
 * Identity (from the photos below):
 *  1. The Palladian Queen Street front in pale limestone: a centre block
 *     with a six-column upper portico and pediment over a rusticated
 *     three-arched base, balustraded roofline.                  (siu)
 *  2. The two end pavilions standing forward, each with its own columned
 *     portico on an arcaded base under a pediment; their sides in red
 *     brick.                                                (thomas10)
 *  3. Low hipped roofs, chimneys, and the long rear wings in buff stone
 *     and red brick.                                            (tq)
 *
 * Plan: OSM's outline (way/397845460) is drawn as a 13 m base mass; the
 * higher blocks are drawn on the bounding rectangles of their OSM parts
 * (way/964161965-964162075), each under a low hipped roof: the centre
 * block (964162060), the pavilions (964162020-023, 964162027-031), the
 * porticoes (964162024/025/032/033/061 and their columns), the rear wings
 * (964161979, 964161984/985, 964161992, 964161998, 964162003, 964162004,
 * 964162015).
 * Heights: OSM's part heights (marked estimated in OSM), checked against
 * City of Toronto 3D Massing 2025 (lidar-derived): the centre block's tier
 * 20.1 m, the west pavilion's 18.0, the whole 16.1 on average. Eaves are
 * drawn 2-3 m under OSM's heights, the hips rising to them.
 * Estimated: window rows and sizes (siu, thomas10, tq), the chimneys.
 * Left out: the iron fence and gates, urns, the balustrade's balusters,
 * the courtyard (way/27778541, covered over by the base's roof here).
 *
 * Night: the front is floodlit; windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  siu       "Osgoode Hall 2018.jpg", Kevin P. Siu, CC BY-SA 4.0 (the
 *            centre block from Queen Street)
 *            https://commons.wikimedia.org/wiki/File:Osgoode_Hall_2018.jpg
 *  thomas10  "2020-09-10 Osgoode Hall 010.jpg", Thomas1313, CC BY-SA 4.0
 *            (the east pavilion from the south-east)
 *            https://commons.wikimedia.org/wiki/File:2020-09-10_Osgoode_Hall_010.jpg
 *  tq        "Three Quarter view Osgoode Hall HDR.jpg", Oaktree b,
 *            CC BY-SA 4.0 (the rear wings across the lawn)
 *            https://commons.wikimedia.org/wiki/File:Three_Quarter_view_Osgoode_Hall_HDR.jpg
 * Massing: City of Toronto, 3D Massing 2025,
 * https://open.toronto.ca/dataset/3d-massing/ (Open Government Licence –
 * Toronto). No commercial imagery.
 *
 * Doubts: OSM's heights are estimates; the rear wings' roofs are simplified
 * to one hip each; the courtyard is roofed over.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, gableRoof, hipRoof, onWall, rectShape } from './atl-tech-tower'
import { box, ccw, cornice, prism, save, type XY } from './atl-flatiron-building'

const stone = new Part(), brick = new Part(), roof = new Part(), win = new Part(), door = new Part(), trim = new Part()

const OUT: XY[] = ccw([[11.0, -15.1], [18.4, -15.0], [18.4, 9.9], [21.6, 9.9], [21.6, 13.8], [16.6, 13.8], [16.3, 46.0], [47.0, 46.1], [47.0, 42.6], [53.2, 42.6], [53.6, 9.1], [51.8, 9.1], [51.8, 6.7], [52.6, 6.7], [52.6, -0.3], [51.7, -0.3], [51.7, -2.8], [55.0, -2.9], [55.4, -38.4], [34.3, -38.5], [34.3, -37.9], [29.2, -37.9], [29.2, -49.0], [7.8, -49.0], [7.9, -37.6], [-0.9, -37.5], [-16.0, -37.7], [-25.0, -37.8], [-24.9, -49.3], [-46.8, -49.5], [-47.0, -19.8], [-51.8, -19.7], [-51.6, -5.0], [-48.7, -5.1], [-48.8, 6.5], [-51.3, 6.4], [-51.4, 12.4], [-54.0, 12.4], [-53.9, 30.5], [-50.6, 30.5], [-50.7, 33.5], [-52.7, 33.6], [-52.7, 46.4], [-14.8, 46.0], [-14.8, 48.4], [0.4, 48.4], [0.4, 46.2], [11.0, 46.1]])

type Rect = [number, number, number, number]
const faces = ([x0, x1, y0, y1]: Rect): [XY, XY][] => [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]]
const ring = ([x0, x1, y0, y1]: Rect): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

const offsetR = ([x0, x1, y0, y1]: Rect, d: number): XY[] => [[x0 - d, y0 - d], [x1 + d, y0 - d], [x1 + d, y1 + d], [x0 - d, y1 + d]]
type Row = { z0: number; z1: number; w: number; bay: number; arch?: boolean }
function windows(a: XY, b: XY, rows: Row[], margin = 1.6) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (const r of rows) {
    if (L - 2 * margin < r.w + 0.5) continue
    const n = Math.max(1, Math.round((L - 2 * margin) / r.bay)), step = (L - 2 * margin) / n
    for (let k = 0; k < n; k++) {
      const s = margin + step * (k + 0.5)
      onWall(win, a, b, r.arch ? archShape(s, r.w, r.z0, r.z1 - r.w / 2, 4) : rectShape(s - r.w / 2, s + r.w / 2, r.z0, r.z1), 0.14)
    }
  }
}
const ROWS: Row[] = [{ z0: 1.8, z1: 4.6, w: 1.4, bay: 3.8 }, { z0: 7.2, z1: 11.4, w: 1.6, bay: 3.8, arch: true }]

/** A block on a rectangle: walls to the eave, a cornice, a low hip roof, windows on every face. */
function block(p: Part, r: Rect, eave: number, ridge: number, rows: Row[] = ROWS) {
  prism(p, offsetR(r, p === brick ? 0.08 : 0), 0, eave, null, 0) // brick stands just proud of the stone base so it shows
  cornice(trim, ring(r), eave - 0.8, 0.8, 0.35, null)
  hipRoof(roof, r[0], r[1], r[2], r[3], eave, ridge, 0.3)
  for (const [a, b] of faces(r)) windows(a, b, rows)
}

// ── The base mass over the whole outline ──
prism(stone, OUT, 0, 12.5, roof, 0.3)
cornice(trim, OUT, 11.8, 0.7, 0.3, roof)
for (let i = 0; i < OUT.length; i++) windows(OUT[i], OUT[(i + 1) % OUT.length], ROWS)

// ── The rear wings (tq) ──
block(brick, [18.0, 39.0, -35.0, 9.5], 16.5, 19)
block(brick, [16.6, 42.0, 9.5, 41.0], 17.5, 20)
block(brick, [34.3, 52.0, -36.0, 40.0], 12.5, 14.5)
block(stone, [-49.0, -20.0, 19.0, 42.0], 15, 17)
block(stone, [-18.0, 4.0, 14.0, 40.0], 15.5, 18)
block(stone, [-52.5, 10.8, 40.2, 46.2], 15.5, 18)
block(stone, [-5.0, 10.8, 0.0, 14.0], 17, 20)
block(stone, [-51.5, -40.0, -19.7, -5.1], 14, 16)
for (const [x, y] of [[22, -30], [35, -30], [22, 5], [30, 35], [-40, 38], [-10, 38], [-30, 22], [4, 7]] as XY[]) box(trim, x - 0.7, x + 0.7, y - 1.2, y + 1.2, 15, 21.5, trim, 0.15)

// ── The Queen Street front ──
// centre block (964162060), stone, low hip behind a balustraded parapet
const CEN: Rect = [-25.0, 7.9, -37.7, -24.0]
prism(stone, ring(CEN), 0, 18.5, null, 0)
cornice(trim, ring(CEN), 16.6, 0.9, 0.4, null)
box(trim, CEN[0], CEN[1], CEN[2], CEN[3], 17.5, 18.8, null, 0.1) // the balustrade, as a band
hipRoof(roof, CEN[0] + 0.6, CEN[1] - 0.6, CEN[2] + 0.6, CEN[3] - 0.6, 18.8, 20.6, 0)
box(trim, -25.0, 7.9, -37.9, -37.7, 0, 5.6, null, 0) // the rusticated ground storey, as a skin
windows([-25.0, -37.75], [-16.2, -37.75], [{ z0: 1.6, z1: 4.6, w: 1.6, bay: 3.2, arch: true }, { z0: 7.4, z1: 12.4, w: 1.7, bay: 3.2, arch: true }], 1.0)
windows([-0.8, -37.75], [7.9, -37.75], [{ z0: 1.6, z1: 4.6, w: 1.6, bay: 3.2, arch: true }, { z0: 7.4, z1: 12.4, w: 1.7, bay: 3.2, arch: true }], 1.0)

/** A portico: arcaded base, columns, entablature and pediment, on the rectangle r facing -y. */
function portico(r: Rect, base: number, cols: number, arches: number) {
  const [x0, x1, y0, y1] = r
  box(stone, x0, x1, y0, y1, 0, base, trim, 0.2)
  for (let k = 0; k < arches; k++) {
    const s = ((x1 - x0) * (k + 0.5)) / arches
    onWall(door, [x0, y0], [x1, y0], archShape(s, Math.min(2.6, (x1 - x0) / arches - 1.2), 0, base - 2.4, 8), 0.06)
  }
  for (let k = 0; k < cols; k++) {
    const x = x0 + 0.7 + ((x1 - x0 - 1.4) * k) / (cols - 1), y = y0 + 0.75
    const c: XY[] = Array.from({ length: 10 }, (_, i) => [x + 0.5 * Math.cos((i * Math.PI) / 5), y + 0.5 * Math.sin((i * Math.PI) / 5)] as XY)
    prism(stone, c, base, 13, null, 0)
  }
  box(trim, x0 - 0.2, x1 + 0.2, y0 - 0.2, y1, 13, 14.2, null, 0.2, true)
  gableRoof(roof, trim, x0 - 0.2, x1 + 0.2, y0 - 0.2, y1, 14.2, 17, 'y', 0.25, 0.25)
}
portico([-16.0, -0.9, -40.3, -37.7], 6.5, 6, 3)

// the end pavilions (964162020-023 east, 964162027-031 west): brick sides, stone fronts, porticoes
for (const [r, pr] of [[[7.8, 29.2, -49.0, -36.0], [12.2, 25.1, -53.7, -49.0]], [[-46.8, -24.9, -49.4, -30.0], [-42.3, -29.4, -53.8, -49.4]]] as [Rect, Rect][]) {
  prism(brick, offsetR(r, 0.08), 0, 16, null, 0)
  cornice(trim, ring(r), 15.2, 0.8, 0.4, null)
  hipRoof(roof, r[0], r[1], r[2], r[3], 16, 18, 0.3)
  // the stone front face, its rusticated base and windows either side of the portico
  onWall(stone, [r[0], r[2]], [r[1], r[2]], rectShape(-0.1, r[1] - r[0] + 0.1, 0, 15.2), 0.1)
  windows([r[0], r[2] - 0.05], [pr[0], r[2] - 0.05], [{ z0: 1.8, z1: 4.6, w: 1.4, bay: 3.6 }, { z0: 7.2, z1: 12, w: 1.6, bay: 3.6 }], 1.0)
  windows([pr[1], r[2] - 0.05], [r[1], r[2] - 0.05], [{ z0: 1.8, z1: 4.6, w: 1.4, bay: 3.6 }, { z0: 7.2, z1: 12, w: 1.6, bay: 3.6 }], 1.0)
  for (const [a, b] of faces(r).slice(1)) windows(a, b, [{ z0: 1.8, z1: 4.6, w: 1.4, bay: 3.6 }, { z0: 7.2, z1: 12, w: 1.6, bay: 3.6 }])
  windows([pr[0], r[2] - 0.05], [pr[1], r[2] - 0.05], [{ z0: 7.4, z1: 12, w: 1.6, bay: 3.2 }], 1.2)
  portico(pr, 6.5, 4, 3)
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.05 : n[1] < -0.5 && p[1] < -30 ? 0.75 : 0.2)
await save('tor-osgoode-hall', 'Osgoode Hall', [
  { part: stone, material: { ...finish('osg-limestone', 0xe2d6bd), floodlight: lit } },
  { part: brick, material: finish('osg-brick', 0xb0705c) },
  { part: trim, material: { ...PALETTE.trim, floodlight: lit } },
  { part: roof, material: PALETTE.roof },
  { part: win, material: PALETTE.window },
  { part: door, material: PALETTE.entrance },
], { height: 21.5, anchor: [43.652132, -79.385544], bearing: 343.5 }, 6500)
