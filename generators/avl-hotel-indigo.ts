/**
 * Hotel Indigo Asheville Downtown, 151 Haywood Street, Asheville,
 * North Carolina — original procedural geometry, CC0-1.0.
 * bun generators/avl-hotel-indigo.ts writes models/avl-hotel-indigo.glb (low)
 * and .detail.glb (detail) from one builder. Uses `Face`, `settle` and `save`
 * from avl-city-hall.ts.
 *
 * Map frame: x along the hotel's long axis (N 62 E), y towards the
 * interstate, z up, metres. Anchor = middle of OSM way/339939138's bounds,
 * -82.558383 35.596698; bearing -27.8. y = 0 is the ground on the interstate
 * side. Elevation 0.
 *
 * Identity, in order: the thin pale roof slab that sweeps up to the north-east
 * over four storeys of green glass; the open corner balconies with their round
 * columns; the brown and yellow boxes those stand on, either side of the grey
 * wall; the yellow tower rising through the roof, with its pale window strip;
 * the vertical "hotel INDIGO" signs.
 *
 * Evidence
 * - OSM way/339939138 (building:levels 12, no height): the plan.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m; z in this
 *   code = NAVD88 - 669.18, lowered by `settle` to the map's ground. MEASURED:
 *   roof slab 57.9 rising to 59.5, west slab 58.3 to 58.6, tower parapet 60.1,
 *   lift core 61.6. The lidar sits 1.8 m south of OSM; the model follows OSM.
 * - MEASURED on the photos, by solving each camera against those heights and
 *   the plan (3 to 6 px): the 3.55 m hotel storeys and 4 m upper ones, every
 *   bay, the box tops at 42, the canopy at 11.3 to 12.4, the signs.
 * - Photos (Wikimedia Commons):
 *   "Hotel Indigo Asheville 1.jpg" and "Hotel Indigo Asheville.jpg"
 *   (Stilfehler, CC BY-SA 4.0): the north-east end;
 *   "Hotel Indigo, Asheville, NC (46690369872).jpg" (Warren LeMay, CC0): the
 *   Haywood Street side; "(46690371732).jpg" (Warren LeMay, CC0): the entrance;
 *   "Short Street, Montford, Asheville, NC (46017432654).jpg" (Warren LeMay,
 *   CC0): the interstate side and a sliver of the west end.
 * - Doubts: the west end is seen only at a glancing angle, so the split of its
 *   glass and yellow wall is approximate and it is left plain; a tree hides
 *   the lower half of the yellow box on the interstate side, left plain too.
 *   No night photo was found: the signs are left unlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { block, cap, circle, parapetRoof, rect, walls, type XY } from './chi-aon-center'
import { Face, save, settle } from './avl-city-hall'
import { Pen, strokes } from './lettering'

const BOX = 42 // the top of the brown and yellow boxes
const FLOOR = [42, 45.6, 49.5, 53.5] // the glass storeys
const ROW = (k: number) => 39.85 - 3.55 * k // window heads of the eight hotel storeys
const TALL = [56.9, 52.9, 48.9, 44.9] // window heads of the four upper ones
/** The map stands y = 0 at 674.56 m (tools/terrain.ts check). */
const SETTLE = -5.38
/** The top of the swept roof slab. */
const SWEEP: XY[] = [[-4.2, 57.9], [-1.7, 57.9], [3, 58.12], [8, 58.48], [14, 58.98], [20.7, 59.5]]
const DEPTH = 1.1
const roofZ = (x: number) => {
  const i = Math.max(1, SWEEP.findIndex(p => p[0] >= x)), a = SWEEP[i - 1], b = SWEEP[i]
  return a[1] + (Math.max(x, a[0]) - a[0]) * (b[1] - a[1]) / (b[0] - a[0])
}

/** "hotel INDIGO" with its shell, traced from the photo: u along the word, v up the letters, pixels. */
function word(detail: boolean) {
  const p = new Pen(), n = detail ? 12 : 8
  p.moveTo([54, 0]).lineTo([54, 105]); p.moveTo([54, 40]).quadTo([58, 64], [80, 64], 3).quadTo([102, 64], [102, 38], 3).lineTo([102, 0])
  p.circle([157, 32], 27, 32, n)
  p.moveTo([222, 95]).lineTo([222, 0]); p.moveTo([205, 66]).lineTo([243, 66])
  p.moveTo([262, 34]).lineTo([314, 34]).arc([288, 34], Math.PI * 1.75, n)
  p.moveTo([352, 0]).lineTo([352, 105])
  p.moveTo([530, 0]).lineTo([530, 105])
  p.moveTo([585, 0]).lineTo([585, 105]).lineTo([655, 0]).lineTo([655, 105])
  p.moveTo([704, 0]).lineTo([704, 105]).lineTo([722, 105]).quadTo([765, 100], [765, 52], 4).quadTo([765, 4], [722, 0], 4).lineTo([704, 0])
  p.moveTo([820, 0]).lineTo([820, 105])
  p.moveTo([938, 84]).arc([906, 52], Math.PI * 1.5, n).lineTo([938, 48]).lineTo([912, 48])
  p.circle([1032, 52], 43, 47, n + 2)
  return p.paths
}

function build(detail: boolean) {
  Face.lite = !detail
  const tan = new Part(), brown = new Part(), trim = new Part(), win = new Part(), grey = new Part(), dark = new Part()
  const S = -10.1, N = 9.4, NB = 10.6 // the long walls; the yellow box stands out on the north
  const south = (y: number) => new Face([0, y], [0, -1]) // t = x
  const north = (y: number) => new Face([0, y], [0, 1]) // t = -x
  const east = (x: number) => new Face([x, 0], [1, 0]) // t = y
  const west = (x: number) => new Face([x, 0], [-1, 0]) // t = -y

  /** A strip on a wall whose top follows `top(t)`. */
  const slope = (p: Part, f: Face, t0: number, t1: number, z0: number, top: (t: number) => number, out: number) =>
    p.quad(f.P(t0, z0, out), f.P(t1, z0, out), f.P(t1, top(t1), out), f.P(t0, top(t0), out))
  /** Glazing bars over a glass wall: uprights to a sloping head, transoms at `rows`. */
  const bars = (f: Face, t0: number, t1: number, z0: number, top: (t: number) => number, pane: number, rows: number[]) => {
    const n = Math.max(1, Math.round((t1 - t0) / (detail ? pane : pane * 3))), w = detail ? 0.05 : 0.09
    for (let i = 0; i <= n; i++) {
      const t = Math.min(t1 - w, Math.max(t0 + w, t0 + (i * (t1 - t0)) / n))
      slope(trim, f, t - w, t + w, z0, top, 0.05)
    }
    for (const z of rows) if (z < Math.min(top(t0), top(t1)) - 0.3) f.panel(trim, t0, t1, z - w, z + w, 0.05)
  }
  const ROWS = detail ? FLOOR.flatMap(z => [z + 0.12, z + 1.0, z + 3.0]) : FLOOR.map(z => z + 0.12)

  /** A hotel window: pale frame, a narrow light beside a wide one over a white panel. `flip` puts the narrow light on the right. */
  const room = (f: Face, t: number, w: number, z0: number, z1: number, out = 0, flip = false) => {
    f.panel(trim, t - w / 2, t + w / 2, z0, z1, out + 0.04)
    if (!detail) { f.panel(win, t - w / 2 + 0.14, t + w / 2 - 0.14, z0 + (z1 - z0) * 0.24, z1 - 0.14, out + 0.07); return }
    const g = 0.12, k = w * 0.32, s = flip ? -1 : 1, x = (a: number, b: number): [number, number] => (s > 0 ? [t + a, t + b] : [t - b, t - a])
    f.panel(win, ...x(-w / 2 + g, -w / 2 + k), z0 + g, z1 - g, out + 0.07)
    f.panel(win, ...x(-w / 2 + k + g, w / 2 - g), z0 + (z1 - z0) * 0.42, z1 - g, out + 0.07)
  }
  /** A fully glazed window, its bars in the detail model. */
  const pane = (f: Face, t: number, w: number, z0: number, z1: number, out = 0) => {
    f.panel(trim, t - w / 2, t + w / 2, z0, z1, out + 0.04)
    const g = 0.12, m = t - w / 2 + w * 0.34, h = z0 + (z1 - z0) * 0.42
    if (!detail) { f.panel(win, t - w / 2 + g, t + w / 2 - g, z0 + g, z1 - g, out + 0.07); return }
    f.panel(win, t - w / 2 + g, m - 0.05, z0 + g, z1 - g, out + 0.07)
    f.panel(win, m + 0.05, t + w / 2 - g, z0 + g, h - 0.05, out + 0.07); f.panel(win, m + 0.05, t + w / 2 - g, h + 0.05, z1 - g, out + 0.07)
  }
  /** The eight hotel storeys of one column; the low model pairs them. */
  const column = (draw: (z0: number, z1: number) => void, h: number, last = 7) => {
    for (let k = 0; k <= last; k += detail ? 1 : 2) draw(ROW(detail ? k : Math.min(k + 1, last)) - h, ROW(k))
  }
  /** The vertical sign: its board, and letters reading downwards. */
  const sign = (f: Face, t: number, z1: number, board: number) => {
    const s = 9 / 1050, z = (u: number) => z1 - (u - 30) * s
    f.box(tan, t - 0.68, t + 0.68, z1 - 9.3, z1 + 0.05, 0, board)
    const o = board + 0.02
    strokes(dark, word(detail), { width: detail ? 27 : 30, depth: 0.16, place: (u, v, w) => f.P(t - 0.42 + v * s, z(u), o + w) })
    const shell: XY[] = Array.from({ length: detail ? 14 : 8 }, (_, i, ) => { const a = (i / (detail ? 14 : 8)) * 2 * Math.PI; return [t + 0.02 + 0.47 * Math.cos(a), z(437) + 0.45 * Math.sin(a)] as XY })
    f.prism(dark, shell, o, o + 0.18)
    f.prism(dark, [[t + 0.1, z(437) - 0.45], [t + 0.6, z(480)], [t + 0.6, z(425)], [t + 0.3, z(437) + 0.2]], o, o + 0.15)
  }

  // --- the yellow tower and west end ----------------------------------------------
  const TW = -16.4, TE = -2.5, TN = -0.7 // the part that rises through the roof
  walls(tan, [[-20.3, S], [TE, S], [TE, N], [-20.3, N]], 0, BOX)
  cap(trim, rect(-20.3, S, TW + 0.1, N), BOX)
  const tower: XY[] = [[TW, S], [TE, S], [TE, 1], [TN, 1], [TN, N], [TW, N]]
  walls(tan, tower, BOX - 0.2, 60.1)
  parapetRoof(trim, trim, tower, 60.1, 0.35, 1.9)
  block(tan, trim, rect(-10, 1, -4, 4.6), 58, 61.6, detail ? 0.15 : 0)
  tan.quad([TN, N, 0], [TE, N, 0], [TE, N, BOX], [TN, N, BOX])

  // glass bays either side of the west end, hung a little proud, under their own slab
  for (const [y0, y1, x1] of [[S - 0.3, -4.8, -16.8], [4.6, N + 0.3, TW]] as [number, number, number][]) {
    const r = rect(-20.7, y0, x1, y1)
    walls(win, r, 41.3, 57.8); cap(trim, r, 41.3, false)
    const f = y0 < 0 ? south(y0) : north(y1), t0 = y0 < 0 ? -20.7 : -x1, t1 = y0 < 0 ? x1 : 20.7
    for (const [g, a, b] of [[f, t0, t1], [west(-20.7), -y1, -y0]] as [Face, number, number][]) {
      bars(g, a, b, 41.3, () => 57.6, 0.95, ROWS)
      g.panel(trim, a, b, 41.3, 41.6, 0.06)
    }
  }
  walls(tan, rect(-20.3, -4.9, TW + 0.1, 4.7), BOX, 57.8)
  const ws = rect(-21.5, S - 1.2, -15.9, N + 1.2)
  walls(trim, ws, 57.5, 58.55); cap(trim, ws, 58.55); cap(trim, ws, 57.5, false)

  { // Haywood Street: the sign bay and the pale strip of paired windows
    const f = south(S)
    f.panel(trim, -12.3, -7.1, 12.4, 57.6, 0.04)
    if (detail) f.panel(dark, -12.42, -12.3, 12.4, 60.1, 0.03)
    for (const t of [-11.0, -8.4]) {
      if (detail) for (const z of TALL) pane(f, t, 2.1, z - 3.1, z, 0.04)
      else for (const i of [0, 2]) pane(f, t, 2.1, TALL[i + 1] - 3.1, TALL[i], 0.04)
      column((a, b) => room(f, t, 2.0, a, b, 0.04), 2.65)
    }
    column((a, b) => room(f, -18.0, 1.5, a, b), 2.65)
    f.panel(win, -11.4, -8, 8.9, 11.2, 0.05)
    sign(f, -14.7, 57.6, 0.1)
  }
  { // the interstate side
    const f = north(N)
    f.panel(trim, 9.4, 12.15, 7, 57.3, 0.04)
    for (const [t, w] of [[11.05, 1.95], [7.5, 1.35]]) {
      if (detail) for (const z of TALL) pane(f, t, w, z - 3.1, z, 0.04)
      else for (const i of [0, 2]) pane(f, t, w, TALL[i + 1] - 3.1, TALL[i], 0.04)
    }
    column((a, b) => room(f, 11.05, 1.95, a, b, 0.04, true), 2.65)
    pane(f, 11.05, 1.95, 8.8, 12.4, 0.04)
    column((a, b) => room(f, 18.0, 1.5, a, b, 0, true), 2.65)
    f.panel(trim, 17.25, 18.75, 8.8, 12.25, 0.04); f.panel(grey, 17.35, 18.65, 8.9, 12.15, 0.07) // a louvre
    for (const z of TALL) { f.panel(trim, 4.4, 5.2, z - 2.95, z - 2.05, 0.04); f.panel(dark, 4.52, 5.08, z - 2.83, z - 2.17, 0.07) }
  }
  sign(west(-20.3), -6.0, 40.9, 0.1)

  // --- the boxes, and the grey wall between them --------------------------------------
  const yellow = rect(TN, 2.1, 19.3, NB)
  block(tan, trim, yellow, 0, BOX, 0)
  const brownBox = rect(-5.2, S - 0.3, 19.8, -3.7)
  walls(brown, brownBox, 12.2, BOX); cap(trim, brownBox, BOX)
  for (const r of [yellow, brownBox]) { // the coping
    const c: XY[] = [[r[0][0], r[0][1]], [r[1][0] + 0.12, r[1][1] - (r === yellow ? 0 : 0.12)], [r[2][0] + 0.12, r[2][1] + (r === yellow ? 0.12 : 0)], [r[3][0], r[3][1] + (r === yellow ? 0.12 : 0)]]
    if (r === brownBox) c[0][1] -= 0.12
    walls(trim, c, BOX - 0.25, BOX + 0.12); cap(trim, c, BOX + 0.12); cap(trim, c, BOX - 0.25, false)
  }
  walls(grey, rect(0, -3.8, 18.2, 2.2), 0, 57.6)
  { // the grey wall stands a little proud above the boxes, with its slits
    const f = east(18.2)
    f.box(grey, -3.2, 2.7, BOX, 58.05, 0, 0.35)
    f.panel(win, -3.7, -3.2, 12.4, BOX, 0.05)
    if (detail) for (let z = 13.6; z < BOX; z += 1.4) f.panel(trim, -3.7, -3.2, z, z + 0.08, 0.07)
    for (const z of TALL) { f.panel(trim, -0.76, 0.12, z - 3.12, z + 0.1, 0.38); f.panel(win, -0.66, 0.02, z - 3.02, z, 0.41) }
    if (detail) for (let z = 16; z < BOX; z += 3.55) f.panel(dark, -3.2, 2.1, z, z + 0.05, 0.02)
  }
  { // the boxes' windows
    const f = south(S - 0.3), e = east(19.8), y = east(19.3)
    for (const t of [-2.7, 2.1, 6.8, 11.5, 16.1]) column((a, b) => room(f, t, 2.65, a, b), 2.65)
    column((a, b) => pane(e, -7.6, 2.45, a, b), 2.45)
    column((a, b) => pane(y, 5.8, 2.45, a, b), 2.45)
    sign(y, 9.5, 41.6, 0.1)
    if (detail) { // the brown panels' joints
      for (let k = 0; k < 8; k++) { const z = ROW(k) + 0.42; f.panel(dark, -5.2, 19.8, z, z + 0.05, 0.02); e.panel(dark, S - 0.3, -3.7, z, z + 0.05, 0.02) }
    }
  }

  // --- four storeys of glass under the swept roof ----------------------------------------
  const GS = S + 0.2, GN = NB - 0.3, GE = 17.1, soffit = (x: number) => roofZ(x) - DEPTH
  const xs = [-2.5, 3, 8, 14, GE]
  const sf = south(GS), nf = north(GN), ns = [...xs.map(x => -Math.max(x, TN))].reverse()
  for (let i = 0; i < 4; i++) {
    slope(win, sf, xs[i], xs[i + 1], BOX, soffit, 0)
    slope(win, nf, ns[i], ns[i + 1], BOX, t => soffit(-t), 0)
  }
  // the glass runs out from the balconies' backs to the grey wall
  for (const [y0, y1, z] of [[GS, -4.7, GE], [-4.7, -3.2, 18.45], [2.7, 4.2, 18.45], [4.2, GN, GE]]) east(z).panel(win, y0, y1, BOX, soffit(z), 0)
  south(-4.7).panel(win, GE, 18.45, BOX, soffit(GE), 0); north(4.2).panel(win, -18.45, -GE, BOX, soffit(GE), 0)
  bars(sf, TE, GE, BOX, soffit, 1.15, ROWS); bars(nf, -GE, -TN, BOX, t => soffit(-t), 1.15, ROWS)
  for (const [a, b, x] of [[GS, -4.7, GE], [-4.7, -3.2, 18.45], [2.7, 4.2, 18.45], [4.2, GN, GE]]) bars(east(x), a, b, BOX, () => soffit(x), 0.9, ROWS)

  for (const z of FLOOR.slice(1)) { // the balcony slabs, running on as bands along both glass walls
    const s: XY[] = [[8.2, S - 0.6], [20.4, S - 0.6], [20.4, -4.5], [GE - 0.1, -4.5], [GE - 0.1, GS + 0.1], [8.2, GS + 0.1]]
    const n: XY[] = [[GE - 0.1, 4.0], [20.2, 4.0], [20.2, NB + 0.4], [7.7, NB + 0.4], [7.7, GN - 0.1], [GE - 0.1, GN - 0.1]]
    for (const r of [s, n]) { walls(trim, r, z - 1, z); cap(trim, r, z); cap(trim, r, z - 1, false) }
  }
  for (const [x, y] of [[19.4, S + 0.55], [19.2, NB - 0.65]]) walls(trim, circle(x, y, 0.42, detail ? 14 : 8), BOX, soffit(x) + 0.05)
  if (detail) for (const z of [BOX + 0.12, ...FLOOR.slice(1)]) { // balcony rails
    const e = z < 43 ? 0.35 : 0, X = 20.25 - e
    for (const [a, b] of [[[17.4, S - 0.45 + e], [X, S - 0.45 + e]], [[X, S - 0.45 + e], [X, -4.6]], [[X - 0.2 - e, 4.1], [X - 0.2 - e, NB + 0.25 - e]], [[X - 0.2 - e, NB + 0.25 - e], [17.4, NB + 0.25 - e]]] as [XY, XY][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), f = new Face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[1] - a[1]) / L, -(b[0] - a[0]) / L])
      f.box(grey, -L / 2, L / 2, z + 1.0, z + 1.08, -0.04, 0.04, true)
      f.box(grey, -L / 2, L / 2, z + 0.5, z + 0.55, -0.03, 0.03, true)
      const n = Math.max(2, Math.round(L / 1.4))
      for (let i = 0; i <= n; i++) f.box(grey, -L / 2 + (i * L) / n - 0.03, -L / 2 + (i * L) / n + 0.03, z, z + 1.0, -0.03, 0.03, true)
    }
  }

  { // the swept slab: its south half starts further west, in front of the tower
    const Y0 = S - 0.95, Y1 = NB + 0.9
    for (const [y0, y1, from] of [[Y0, 0, 0], [0, Y1, 1]]) {
      const pts = SWEEP.slice(from), P = (i: number, y: number, d: number): V3 => [pts[i][0], y, pts[i][1] - d]
      for (let i = 0; i < pts.length - 1; i++) {
        trim.quad(P(i, y0, 0), P(i + 1, y0, 0), P(i + 1, y1, 0), P(i, y1, 0))
        trim.quad(P(i, y1, DEPTH), P(i + 1, y1, DEPTH), P(i + 1, y0, DEPTH), P(i, y0, DEPTH))
        if (y0 < 0) trim.quad(P(i, y0, DEPTH), P(i + 1, y0, DEPTH), P(i + 1, y0, 0), P(i, y0, 0))
        else trim.quad(P(i + 1, y1, DEPTH), P(i, y1, DEPTH), P(i, y1, 0), P(i + 1, y1, 0))
      }
      const e = pts.length - 1
      trim.quad(P(e, y0, DEPTH), P(e, y1, DEPTH), P(e, y1, 0), P(e, y0, 0))
      trim.quad(P(0, y1, DEPTH), P(0, y0, DEPTH), P(0, y0, 0), P(0, y1, 0))
    }
  }

  // --- the ground storey: glass behind the canopy, and the entrance ------------------------
  const GY = S - 0.06, GX = 18.4
  walls(tan, rect(-5.2, GY, GX, 2.1), 0, 12.3)
  { // storefront along Haywood Street, and round the corner to the doors
    const f = south(GY), e = east(GX), head = () => 11.3
    f.panel(win, -4, 18.0, 8.9, 11.3, 0.05)
    bars(new Face([0, GY - 0.05], [0, -1]), -4, 18.0, 8.9, head, 1.4, [10.4])
    e.panel(win, -9.8, -2.0, 9.0, 11.3, 0.05)
    bars(new Face([GX + 0.05, 0], [1, 0]), -9.8, -2.0, 9.0, head, 1.4, [10.4])
    e.box(dark, -1.95, 2.1, 8.0, 11.3, 0, 0.35)
    e.panel(trim, -1.6, 1.9, 8.0, 10.5, 0.38)
    for (let i = 0; i < 4; i++) e.panel(win, -1.5 + i * 0.84, -0.76 + i * 0.84, 8.1, 10.35, 0.41)
    for (const y of [-9.4, -5.5]) walls(trim, circle(20.2, y, 0.38, detail ? 14 : 8), 0, 11.4)
  }
  const can: XY[] = [[-11.3, S - 1.5], [21.1, S - 1.5], [21.1, 10.4], [19.2, 10.4], [19.2, 2.0], [18.3, 2.0], [18.3, S + 0.2], [-11.3, S + 0.2]]
  walls(trim, can, 11.3, 12.4); cap(trim, can, 12.4); cap(trim, can, 11.3, false)
  const cw = rect(-21.2, S - 1.2, -16.8, S + 0.1)
  walls(trim, cw, 11.3, 12.2); cap(trim, cw, 12.2); cap(trim, cw, 11.3, false)

  if (detail) for (const [x, y, h] of [[-6.5, 3.6, 66.5], [-5.2, 2.2, 64]]) { walls(grey, rect(x - 0.07, y - 0.07, x + 0.07, y + 0.07), 61.5, h); cap(grey, rect(x - 0.07, y - 0.07, x + 0.07, y + 0.07), h) }

  return { tan, brown, trim, win, grey, dark }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const k = build(detail)
    const parts = [
      { part: k.tan, material: finish('avl-hi-yellow-brick', 0xe2bb80) },
      { part: k.brown, material: finish('avl-hi-brown-panel', 0xbf8e68) },
      { part: k.trim, material: PALETTE.trim },
      { part: k.win, material: windowVariant(2, 0x74a6a1) },
      { part: k.grey, material: finish('avl-hi-grey-wall', 0xa8a9a6) },
      { part: k.dark, material: finish('avl-hi-charcoal', 0x4a4f57) },
    ]
    settle(parts, SETTLE)
    await save('avl-hotel-indigo', 'Hotel Indigo Asheville Downtown', [35.596698, -82.558383], -27.8, parts, detail)
  }
}
