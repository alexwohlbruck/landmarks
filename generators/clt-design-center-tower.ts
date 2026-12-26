/**
 * Design Center Tower (Lowe's Global Technology Center), 100 W. Worthington
 * Ave, South End, Charlotte — procedural, CC0-1.0.
 * bun generators/clt-design-center-tower.ts   (writes the low and the detail GLB)
 *
 * A 23-storey office tower (Rule Joy Trammell + Rubio; Shelco; 2019–21) on a
 * brick parking podium that runs on west as the garage (way/990903148).
 * What identifies it: the black steel corner frame with stacked X braces at
 * Camden Road, which stands on a low brick wing, frames an open terrace three
 * storeys high and carries the two big LOWE'S signs in its top stage; the
 * glass walls with a dark band every three floors; the tan stone grid on
 * Worthington, with a smaller LOWE'S sign on its parapet.
 *
 * The lettering is an exception to STYLE.md's "famous signs only": the user
 * asked for the name signs of these buildings. The gabled LOWE'S signs are in
 * both models; "LOWE'S TECH HUB" over the door is in the detail model only.
 * Left out: tenants' shop signs and the garage's PARK blade.
 *
 * Measured, December 2026: one camera fit through three photos (January 2024
 * from the north, November 2021 from Camden Road, September 2022 from the
 * south) on the OSM footprint, residuals mostly under 5 px at 2560 px. It
 * replaced the first model's guesses: podium 34.6 m (was 29.9), glass 103.0
 * and stone 103.4 (was 94.3), corner frame 16.5 x 15.7 m (was 11.7 x 11.8),
 * bands every three storeys of 4.5 m. The frame's top stays at the published
 * height. Checked against the state orthophoto for the roof plan: the terrace
 * on the north side, the penthouse, the roof inside the frame.
 *
 * Evidence:
 *  - OSM: way/990903147 (tower, height 109, 23 levels, Q106726569),
 *    way/990903148 (garage, 6 levels). No building:parts.
 *  - Published: 357 ft / 108.8 m, 23 floors, completed 2021 (Wikipedia, CTBUH).
 *  - Lidar (USGS 3DEP NC Phase 4, 2016) predates the tower: ground only. It
 *    rises ~2.5 m from Hawkins St (west) to Camden Rd (east); y = 0 is the
 *    lowest ground, at the garage's west end.
 *  - NC OneMap orthophoto 2020–2023 (NC OneMap terms: free and unrestricted use).
 *  - Photos, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:…):
 *    City Dweller 2, CC BY-SA 4.0: "Lowe's Global Technology Center January
 *    2024" and "Lowes Global Technology Center November 2021" (frame, signs),
 *    "Lowe's Global Technology Center main entrance on Worthington Mid-April
 *    2024" (door and its sign), "… at the corner of Worthington and Hawkins
 *    Mid-April 2024" (garage), "… first Floor retail along Camden Mid-April
 *    2024" (podium, the brick wing), "Design Center at the Corner of
 *    Worthington and Camden Mid-April 2024" (Worthington podium), "South End
 *    Rail Trail Lights on Tremont March 2022" (dusk: the stone's sign lit,
 *    white letters on glowing blue). SunDawn, CC BY-SA 4.0: "Lowes Building
 *    Charlotte North Carolina" (stone grid, small sign).
 *
 * Estimated: the podium windows on Worthington (seen at a slant), street-level
 * shopfronts, the west wall (seen only at its top edge), the garage's louvre
 * bays. The frame's own two signs are not in any open night photo; they are
 * taken to light like the one on the stone. The roof takes the stone's colour
 * (white in the orthophoto) to keep to six materials.
 *
 * Model frame: bearing 30 (model +y faces 30°, the long faces run 120°/300°;
 * +x is the Camden Road end); metres above the base.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { type XY, cap, quad, tri } from './clt-highland-park-mill-3'
import { type Pt, Pen, strokes } from './lettering'

const ID = 'clt-design-center-tower'
const BRICK = finish('dct-brick', 0xb06a56)
const STEEL = finish('dct-steel', 0x4a4f57)
const STONE = finish('dct-stone', 0xdccfb8)
const GLASS = windowVariant(2, 0x98bacb)
const SIGN_BLUE = finish('neon-lowes-blue', 0x2f5597)
const SIGN_WHITE = finish('neon-lowes-white', 0xf5f6f4)

/** Ground above base: rises east (+x) by ~2.5 m (lidar). */
const ground = (x: number) => 0.25 + 0.023 * (x + 55)

// Heights, metres above the base (camera fit; TOP published).
const P = 34.6, STOREY = 4.5
/** Tops of the dark bands: every three storeys from the first. */
const L = [43.5, 57, 70.4, 84, 97.5]
const ZT = 103, ZS = 103.4, PENT = 108.1, TOP = 110.7
const BASE = 13.6, GARAGE_BASE = 10.2, WING = 16.3, CORE = 106.4
// Plan: the tower's walls, the frame, and the glass that stands inside it.
const X0 = -4.85, X1 = 54.5, XS = 49.9, N = 18.8, S = -18.75, SE = -13.7
const F = { x0: 38.4, x1: 54.9, y0: 3.6, y1: 19.3 }
const C = { x0: 39.2, x1: 53.7, y0: 4.4, y1: 18.0 }

/** A wall along an axis: `t` is x (or y) itself, `d` metres proud of it. */
type Wall = { at: (t: number, z: number, d?: number) => V3; n: V3 }
const wallY = (y: number, s: 1 | -1): Wall => ({ at: (t, z, d = 0) => [t, y + s * d, z], n: [0, s, 0] })
const wallX = (x: number, s: 1 | -1): Wall => ({ at: (t, z, d = 0) => [x + s * d, t, z], n: [s, 0, 0] })
function panel(p: Part, w: Wall, a: number, b: number, z0: number, z1: number, d = 0.05) {
  quad(p, w.at(a, z0, d), w.at(b, z0, d), w.at(b, z1, d), w.at(a, z1, d), w.n)
}
/** A panel with its four edges back to the wall. */
function slab(p: Part, w: Wall, a: number, b: number, z0: number, z1: number, d: number, ends = true) {
  panel(p, w, a, b, z0, z1, d)
  quad(p, w.at(a, z1), w.at(b, z1), w.at(b, z1, d), w.at(a, z1, d), [0, 0, 1])
  quad(p, w.at(a, z0), w.at(b, z0), w.at(b, z0, d), w.at(a, z0, d), [0, 0, -1])
  if (!ends) return
  const along: V3 = [Math.abs(w.n[1]), Math.abs(w.n[0]), 0]
  quad(p, w.at(a, z0), w.at(a, z1), w.at(a, z1, d), w.at(a, z0, d), [-along[0], -along[1], 0])
  quad(p, w.at(b, z0), w.at(b, z1), w.at(b, z1, d), w.at(b, z0, d), along)
}
/** Four walls and a top, optionally a bottom. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p, bottom = false) {
  panel(p, wallY(y0, -1), x0, x1, z0, z1, 0); panel(p, wallY(y1, 1), x0, x1, z0, z1, 0)
  panel(p, wallX(x0, -1), y0, y1, z0, z1, 0); panel(p, wallX(x1, 1), y0, y1, z0, z1, 0)
  if (top) deck(top, x0, x1, y0, y1, z1)
  if (bottom) deck(p, x0, x1, y0, y1, z0, false)
}
function deck(p: Part, x0: number, x1: number, y0: number, y1: number, z: number, up = true) {
  quad(p, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [0, 0, up ? 1 : -1])
}
/** A square-ended bar between two points: `w` across the face, `d` deep along `n`. */
function bar(p: Part, a: V3, b: V3, w: number, d: number, n: V3, caps = false) {
  const t: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...t), T = t.map((v) => v / l) as V3
  const s: V3 = [n[1] * T[2] - n[2] * T[1], n[2] * T[0] - n[0] * T[2], n[0] * T[1] - n[1] * T[0]]
  const ring = (q: V3) => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([i, j]) => [0, 1, 2].map((k) => q[k] + s[k] * i * w / 2 + n[k] * j * d / 2) as V3)
  const A = ring(a), B = ring(b)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    quad(p, A[i], A[j], B[j], B[i], [0, 1, 2].map((k) => (A[i][k] + A[j][k]) / 2 - a[k]) as V3)
  }
  if (caps) { quad(p, A[0], A[1], A[2], A[3], T.map((v) => -v) as V3); quad(p, B[0], B[1], B[2], B[3], T) }
}

// ---------------------------------------------------------------------------
// The LOWE'S sign, traced from the Camden Road sign rectified square-on.
// Metres on the 10.5 m panel: u from its centre line, v up from its foot.

/** The panel: a body, stepped shoulders and the gable. */
const GABLE: Pt[] = [[-5.25, 0], [5.25, 0], [5.25, 3.25], [4.4, 3.25], [4.4, 3.7], [2.5, 3.7], [0, 4.85], [-2.5, 3.7], [-4.4, 3.7], [-4.4, 3.25], [-5.25, 3.25]]
const rectOf = (a: number, b: number, c: number, d: number): Pt[] => [[a, c], [b, c], [b, d], [a, d]]
/** Each letter as convex pieces that meet along whole edges. */
const LETTERS: Pt[][][] = [
  [rectOf(-4.05, -3.5, 0.5, 2.95), rectOf(-3.5, -2.75, 0.5, 1.15)],
  [[[-2.65, 0.68], [-2.47, 0.5], [-2.12, 1.15], [-2.12, 1.95], [-2.47, 2.55], [-2.65, 2.37]], [[-1.4, 0.5], [-1.22, 0.68], [-1.22, 2.37], [-1.4, 2.55], [-1.75, 1.95], [-1.75, 1.15]],
    [[-2.47, 0.5], [-1.4, 0.5], [-1.75, 1.15], [-2.12, 1.15]], [[-2.12, 1.95], [-1.75, 1.95], [-1.4, 2.55], [-2.47, 2.55]]],
  [[[-1.02, 0.68], [-0.84, 0.5], [0.82, 0.5], [1, 0.68], [1, 1.1], [-1.02, 1.1]], rectOf(-1.02, -0.47, 1.1, 2.55), rectOf(-0.24, 0.31, 1.1, 2.55), rectOf(0.54, 1, 1.1, 2.55)],
  [rectOf(1.2, 1.76, 0.5, 2.55), rectOf(1.76, 2.42, 0.5, 1.07), rectOf(1.76, 2.42, 1.25, 1.77), rectOf(1.76, 2.42, 1.95, 2.55)],
  [[[2.48, 2.2], [2.84, 2.2], [2.96, 2.92], [2.5, 2.92]]],
]
/** The S: pairs of points on its two edges, from the upper terminal down. */
const S_EDGES: [Pt, Pt][] = [
  [[4.08, 2.1], [4, 1.82]], [[3.85, 2.45], [3.8, 1.88]], [[3.5, 2.55], [3.45, 1.98]], [[3.1, 2.48], [3.36, 1.96]], [[2.84, 2.22], [3.32, 1.88]], [[2.78, 1.85], [3.36, 1.8]],
  [[2.95, 1.48], [3.45, 1.76]], [[3.45, 1.22], [3.9, 1.62]], [[3.58, 1.12], [4.12, 1.4]], [[3.6, 1.02], [4.18, 1.05]], [[3.52, 0.96], [4.1, 0.72]], [[3.4, 0.98], [3.8, 0.47]], [[2.86, 1.15], [3.4, 0.42]], [[2.86, 1.15], [2.86, 0.5]],
]

/** One gabled sign: `place` maps (u, v, out) to the model; `k` scales it. `thick` 0 gives faces only. */
function lowes(blue: Part, white: Part, place: (u: number, v: number, w: number) => V3, k: number, thick: number) {
  const at = ([u, v]: Pt, w: number) => place(u * k, v * k, w)
  const o = place(0, 0, 0), f = place(0, 0, 1), n: V3 = [f[0] - o[0], f[1] - o[1], f[2] - o[2]], back: V3 = [-n[0], -n[1], -n[2]]
  const side = (p: Part, a: Pt, b: Pt, w0: number, w1: number) => {
    const m = place(b[1] - a[1], a[0] - b[0], 0)
    quad(p, at(a, w0), at(b, w0), at(b, w1), at(a, w1), [m[0] - o[0], m[1] - o[1], m[2] - o[2]])
  }
  // The panel: front, back and edges, in three convex runs.
  for (const run of [[0, 1, 2, 10], [9, 3, 4, 8], [7, 5, 6]].map((r) => r.map((i) => GABLE[i]))) for (let i = 1; i < run.length - 1; i++) {
    tri(blue, at(run[0], 0.3), at(run[i], 0.3), at(run[i + 1], 0.3), n)
    if (k === 1) tri(blue, at(run[0], 0), at(run[i], 0), at(run[i + 1], 0), back)
  }
  GABLE.forEach((a, i) => side(blue, a, GABLE[(i + 1) % GABLE.length], 0, 0.3))
  const w0 = 0.3, w1 = 0.3 + (thick || 0.06)
  for (const pieces of LETTERS) for (const piece of pieces) {
    for (let i = 1; i < piece.length - 1; i++) tri(white, at(piece[0], w1), at(piece[i], w1), at(piece[i + 1], w1), n)
    if (!thick) continue
    // Sides, but for the stretches of an edge that another piece covers.
    const inPiece = (q: Pt) => pieces.some((o2) => o2 !== piece && o2.every((c, j) => { const e = o2[(j + 1) % o2.length]; return (e[0] - c[0]) * (q[1] - c[1]) - (e[1] - c[1]) * (q[0] - c[0]) >= 0 }))
    piece.forEach((a, i) => {
      const b = piece[(i + 1) % piece.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d: Pt = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      const cuts = [0, l]
      for (const c of pieces.flat()) { const t = (c[0] - a[0]) * d[0] + (c[1] - a[1]) * d[1]; if (t > 0.01 && t < l - 0.01 && Math.abs((c[0] - a[0]) * d[1] - (c[1] - a[1]) * d[0]) < 0.001 && !cuts.includes(t)) cuts.push(t) }
      cuts.sort((x, y) => x - y)
      const on = (t: number): Pt => [a[0] + d[0] * t, a[1] + d[1] * t]
      for (let k = 0; k < cuts.length - 1; k++) {
        const m = on((cuts[k] + cuts[k + 1]) / 2)
        if (!inPiece([m[0] + d[1] * 0.02, m[1] - d[0] * 0.02])) side(white, on(cuts[k]), on(cuts[k + 1]), w0, w1)
      }
    })
  }
  const e = thick ? S_EDGES : S_EDGES.filter((_, i) => ![1, 4, 8, 10].includes(i))
  for (let i = 0; i < e.length - 1; i++) {
    quad(white, at(e[i][0], w1), at(e[i][1], w1), at(e[i + 1][1], w1), at(e[i + 1][0], w1), n)
    if (thick) { side(white, e[i + 1][0], e[i][0], w0, w1); side(white, e[i][1], e[i + 1][1], w0, w1) }
  }
}

export function buildTower(det = false) {
  const brick = new Part(), steel = new Part(), glass = new Part(), stone = new Part(), blue = new Part(), white = new Part()

  // --- Podium and garage: dark brick base, red brick above, louvred bays.
  const south = wallY(S - 0.35, -1), north = wallY(N, 1), east = wallX(X1, 1)
  const podium: XY[] = [[-54.6, S - 0.35], [XS, S - 0.35], [XS, SE], [X1, SE], [X1, C.y0], [C.x0, C.y0], [C.x0, N], [-54.6, N]]
  const ring = (p: Part, Q: XY[], z0: number, z1: number) => Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length]; quad(p, [...a, z0], [...b, z0], [...b, z1], [...a, z1], [b[1] - a[1], a[0] - b[0], 0]) })
  ring(brick, podium, GARAGE_BASE - 0.3, P)
  ring(steel, [[-54.6, S - 0.4], [XS + 0.05, S - 0.4], [XS + 0.05, SE - 0.05], [X1 + 0.05, SE - 0.05], [X1 + 0.05, N + 0.05], [-54.6, N + 0.05]], -0.6, GARAGE_BASE)
  // Over the garage's lower base the tower's rises to a stone sill.
  for (const [w, a, b] of [[south, 20.2, XS + 0.05], [wallX(XS, 1), S - 0.4, SE], [wallY(SE, -1), XS, X1 + 0.05], [east, SE - 0.05, F.y0]] as [Wall, number, number][]) {
    panel(steel, w, a, b, GARAGE_BASE, BASE)
    slab(stone, w, a, b, BASE, BASE + 0.3, 0.15, false)
  }
  deck(stone, -54.6, X0, S - 0.35, N, P); deck(stone, X0, XS, S - 0.35, S, P)
  // Copings, over the garage and at the foot of the glass.
  for (const [w, a, b] of [[south, -54.6, XS], [wallX(-54.6, -1), S - 0.35, N], [north, -54.6, C.x0], [east, SE, C.y0]] as [Wall, number, number][]) slab(steel, w, a, b, P - 0.35, P + 0.1, 0.15, false)

  // The parking levels' tall louvred openings: steel, with stone heads.
  const louvre = (w: Wall, a: number, b: number, z0: number, z1: number) => {
    panel(steel, w, a, b, z0, z1)
    if (!det) return
    slab(stone, w, a - 0.1, b + 0.1, z1, z1 + 0.35, 0.1)
  }
  for (let i = 0; i < 4; i++) louvre(east, -12.3 + 4.5 * i, Math.min(-9.2 + 4.5 * i, 3.9), 20.3, 32.4)
  louvre(east, -12.3, -4.8, 14.1, 18.7); louvre(east, -3.4, 3.5, 14.1, 18.7)
  for (let i = 0; i < 9; i++) louvre(north, -2 + 4.5 * i, 1.1 + 4.5 * i, 20.3, 32.2)
  // Worthington: louvres but for one glazed pair, over the last shop.
  for (const [a, b] of [[-0.5, 2.6], [4, 7.1], [8.5, 11.6], [21, 24], [25.6, 29], [30.3, 33.4], [34.9, 38], [39.6, 43.5], [44.8, 49.1]]) louvre(south, a, b, 20.3, 32.3)
  for (const [a, b] of [[-0.5, 2.6], [4, 11.6], [21, 29], [30.3, 38], [39.6, 49.1]]) louvre(south, a, b, 14.1, 18.7)
  for (const [a, b, z0, z1, k] of [[30.3, 33.4, 20.3, 32.3, 3], [34.9, 38, 20.3, 32.3, 3], [30.3, 38, 14.1, 18.7, 1]]) for (let i = 0; i < (det ? k : 1); i++) {
    const h = (z1 - z0) / (det ? k : 1); panel(glass, south, a + 0.12, b - 0.12, z0 + h * i + 0.12, z0 + h * (i + 1) - 0.12, 0.09)
  }
  louvre(wallX(XS, 1), -17.4, -14.4, 20.3, 32.3); louvre(wallX(XS, 1), -17.4, -14.4, 14.1, 18.7)
  for (let i = 0; i < 10; i++) for (const w of [south, north]) louvre(w, -53.9 + 4.92 * i, -50.3 + 4.92 * i, GARAGE_BASE + 0.4, 33.2)
  for (let i = 0; i < 7; i++) louvre(wallX(-54.6, -1), -18.2 + 5.3 * i, -14.4 + 5.3 * i, GARAGE_BASE + 0.4, 33.2)
  // The glazed slot beside the entrance, from the pavement to the coping.
  panel(brick, south, X0, 20.2, 0.5, GARAGE_BASE, 0.07)
  panel(steel, south, 12.9, 19.5, 1.6, 32.5, 0.09)
  for (let i = 0; i < (det ? 7 : 1); i++) { const h = (32.4 - 2.4) / (det ? 7 : 1); panel(glass, south, 13, 19.4, 2.4 + h * i + 0.1, 2.4 + h * (i + 1) - 0.1, 0.12) }

  // Street level: shopfronts under pale timber boarding.
  const shop = (w: Wall, a: number, b: number, g: number, wood = true) => {
    panel(glass, w, a, b, g + 0.5, g + 4.2, 0.1)
    if (wood) panel(stone, w, a, b, g + 4.8, BASE - 3.2, 0.1)
  }
  shop(east, -12.6, -5.2, 2.7); shop(east, -4, 3.2, 2.7)
  shop(south, 31.5, 39.5, 2.3); shop(south, 40.7, 48.7, 2.5); shop(south, -3.8, 3, 1.4, false); shop(south, 4, 11.6, 1.6, false)
  for (let i = 0; i < 5; i++) shop(south, -53.8 + 9.8 * i, -45.8 + 9.8 * i, ground(-50 + 9.8 * i), false)
  for (const y of [-18, -5.6, 6.8]) shop(wallX(-54.65, -1), y, y + 11.2, 0.2, false)
  // The entrance on Worthington: glass over a canopy that carries the sign.
  {
    const g = ground(25), z = g + 4.25
    panel(glass, south, 20.7, 29.3, z + 1.4, z + 5.2, 0.1)
    panel(glass, south, 20.8, 29.2, g, z - 0.2, 0.1)
    const out = S - 0.4
    box(steel, 19.5, 30.5, out - 2, out, z, z + 0.3, steel, true)
    if (det) {
      for (let i = 1; i < 5; i++) panel(steel, south, 20.7 + 1.72 * i - 0.05, 20.7 + 1.72 * i + 0.05, z + 1.4, z + 5.2, 0.14)
      box(steel, 23.7, 26.3, out - 0.9, out, g, g + 2.8, steel)
      for (const [a, b] of [[23.85, 24.9], [25.1, 26.15]]) panel(glass, wallY(out - 0.9, -1), a, b, g + 0.1, g + 2.4)
      // LOWE'S TECH HUB, on the canopy's front edge. Cap height 0.33 m.
      const at = (u: number, v: number, w: number): V3 => [22.8 + u, out - 1.75 - w, z + 0.44 + v]
      const k = 0.158, dx = -4.05
      for (const pieces of LETTERS) for (const q of pieces) for (let i = 1; i < q.length - 1; i++)
        tri(white, ...([q[0], q[i], q[i + 1]].map(([u, v]) => at((u - dx) * k * 1.18, (v - 0.5) * k, 0.06)) as [V3, V3, V3]), [0, -1, 0])
      S_EDGES.slice(1).forEach(([a, b], i) => quad(white, ...([S_EDGES[i][0], S_EDGES[i][1], b, a].map(([u, v]) => at((u - dx) * k * 1.18, (v - 0.5) * k, 0.06)) as [V3, V3, V3, V3]), [0, -1, 0]))
      // TECH HUB: a bold round-shouldered sans, traced from the 2024 photo.
      const pen = new Pen()
      pen.moveTo([0, 0.89]).lineTo([0.76, 0.89]); pen.moveTo([0.38, 0.89]).lineTo([0.38, 0])
      pen.moveTo([1.6, 0.89]).lineTo([1.1, 0.89]).lineTo([1.1, 0.11]).lineTo([1.6, 0.11]); pen.moveTo([1.1, 0.5]).lineTo([1.53, 0.5])
      pen.moveTo([2.5, 0.78]).cubicTo([2.28, 1], [1.85, 0.92], [1.85, 0.5], 5).cubicTo([1.85, 0.08], [2.28, 0], [2.52, 0.2], 5)
      pen.moveTo([2.82, 0]).lineTo([2.82, 1]); pen.moveTo([3.48, 0]).lineTo([3.48, 1]); pen.moveTo([2.82, 0.5]).lineTo([3.48, 0.5])
      pen.moveTo([4.48, 0]).lineTo([4.48, 1]); pen.moveTo([5.13, 0]).lineTo([5.13, 1]); pen.moveTo([4.48, 0.5]).lineTo([5.13, 0.5])
      pen.moveTo([5.55, 1]).lineTo([5.55, 0.4]).cubicTo([5.55, 0], [6.21, 0], [6.21, 0.4], 5).lineTo([6.21, 1])
      pen.moveTo([6.65, 0.5]).lineTo([7.02, 0.5]).cubicTo([7.36, 0.5], [7.36, 0.11], [7.02, 0.11], 4).lineTo([6.65, 0.11]).lineTo([6.65, 0.89]).lineTo([6.98, 0.89]).cubicTo([7.28, 0.89], [7.28, 0.5], [6.98, 0.5], 4)
      strokes(white, pen.paths, { width: 0.22, depth: 0, flat: true, place: (u, v) => at(1.88 + u * 0.34, v * 0.33, 0.06) })
      for (const [a, b] of [[-0.06, 1.58], [1.86, 4.42]]) quad(white, at(a, -0.12, 0.06), at(b, -0.12, 0.06), at(b, -0.05, 0.06), at(a, -0.05, 0.06), [0, -1, 0])
      deck(steel, 22.7, 27.3, out - 1.76, out - 1.7, z + 0.94)
      panel(steel, wallY(out - 1.75, -1), 22.7, 27.3, z + 0.3, z + 0.94, 0)
      panel(steel, wallY(out - 1.7, 1), 22.7, 27.3, z + 0.3, z + 0.94, 0)
    }
  }

  // --- The shaft. Curtain walls: a dark wall, glass between its bands.
  /** Glass over a run of wall: bays split at `ts`, one group of storeys between bands. */
  const curtain = (w: Wall, ts: number[], z0: number, top: number) => {
    panel(steel, w, ts[0], ts[ts.length - 1], z0, top, 0)
    const levels = [z0, ...L.filter((z) => z > z0 && z < top), top]
    for (let r = 0; r < levels.length - 1; r++) {
      const last = levels[r + 1] === top && !L.includes(top), a = levels[r] + 0.25, b = levels[r + 1] - (last ? 0.25 : 1.8)
      const rows = det ? Math.max(1, Math.round((b - a) / STOREY + 0.2)) : 1
      for (let i = 0; i < ts.length - 1; i++) {
        const split = det ? Math.max(1, Math.round((ts[i + 1] - ts[i]) / 3)) : 1, g = det ? 0.22 : 0.18
        for (let j = 0; j < split; j++) for (let k = 0; k < rows; k++) {
          const l = (ts[i + 1] - ts[i] - 2 * g) / split, h = (b - a) / rows
          panel(glass, w, ts[i] + g + l * j + (j ? 0.05 : 0), ts[i] + g + l * (j + 1) - (j < split - 1 ? 0.05 : 0), a + h * k + (k ? 0.18 : 0), a + h * (k + 1))
        }
      }
      if (det && !last) slab(steel, w, ts[0], ts[ts.length - 1], levels[r + 1] - 0.25, levels[r + 1], 0.3)
    }
    if (det) for (const t of ts.slice(1, -1)) slab(steel, w, t - 0.15, t + 0.15, z0, top, 0.25, true)
  }
  const T = 10.5 // the terrace runs from here to the frame
  curtain(north, [X0, 2.1, T], P, ZT)
  curtain(north, [T, 19.8, 29, C.x0], P, L[4])
  curtain(east, [SE, -4.4, C.y0], P, ZT)
  curtain(wallX(X0, -1), [S + 7, -2.6, 8, N], P, ZT)
  curtain(wallY(SE, -1), [XS, X1], P, ZT)
  // The walls round the terrace.
  curtain(wallX(T, 1), [5.5, N], L[4], ZT)
  curtain(wallY(5.5, 1), [T, 19.8, 29, C.x0], L[4], ZT)

  // The stone grid: six bays of three-storey windows, the last round the corner.
  {
    const w = wallY(S, -1), side = wallX(XS, 1), west = wallX(X0, -1)
    panel(stone, w, X0, XS, P, ZS, 0); panel(stone, side, S, SE, P, ZS, 0); panel(stone, west, S, S + 7, P, ZS, 0)
    const pane = (f: Wall, a: number, b: number, z0: number, z1: number) => {
      if (!det) return panel(glass, f, a, b, z0, z1)
      panel(steel, f, a, b, z0, z1, 0.03)
      const n = Math.max(1, Math.round((b - a) / 3)), l = (b - a - 0.2) / n, h = (z1 - z0 - 0.2) / 3
      for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) panel(glass, f, a + 0.1 + l * i + 0.05, a + 0.1 + l * (i + 1) - 0.05, z0 + 0.1 + h * k + (k ? 0.2 : 0), z0 + 0.1 + h * (k + 1), 0.07)
    }
    for (let r = 0; r < 5; r++) {
      const z0 = 34.8 + 13.5 * r, z1 = z0 + 11.8
      for (const [a, b] of [[39.5, 48.8], [30.2, 38], [21, 28.7], [11.8, 19.5], [2.5, 10.3], [X0, 1]]) pane(w, a, b, z0, z1)
      pane(side, -17.4, -14.6, z0, z1); pane(west, S, S + 5.4, z0, z1)
    }
    // The parapet's back and top, then the small sign over the last bay.
    panel(stone, wallY(S + 0.5, 1), X0, XS, ZT, ZS, 0); deck(stone, X0, XS, S, S + 0.5, ZS)
    lowes(blue, white, (u, v, o) => [44.05 + u, S - o, 101.1 + v], 3.35 / 10.5, det ? 0.08 : 0)
  }
  // The parapet's returns on the end walls.
  for (const [w, y1] of [[wallX(X0 + 0.5, 1), S + 7], [wallX(XS - 0.5, -1), SE]] as [Wall, number][]) panel(stone, w, S, y1, ZT, ZS, 0)
  for (const [x0, y1] of [[X0, S + 7], [XS - 0.5, SE]]) { deck(stone, x0, x0 + 0.5, S + 0.5, y1, ZS); panel(stone, wallY(y1, 1), x0, x0 + 0.5, ZT, ZS, 0) }
  // Roofs: the high roof round the terrace, the terrace, the penthouse.
  deck(stone, X0, T, S, N, ZT); deck(stone, T, XS, S, 5.5, ZT); deck(stone, XS, X1, SE, C.y0, ZT); deck(stone, C.x0, XS, C.y0, 5.5, ZT)
  deck(stone, T, C.x0, 5.5, N, L[4])
  box(stone, 8, 38, -7, 5.5, ZT, PENT, stone)
  if (det) {
    deck(steel, 12.4, 19.2, -6.4, 4.9, PENT + 0.05) // the cooling plant's well
    // Glass balustrade on the terrace, and the canopy at its back.
    for (const s of [1, -1] as const) panel(glass, wallY(N - 0.15, s), T, C.x0, L[4], L[4] + 1.2, 0.02)
    box(stone, T, 29, 10.5, 14, L[4] + 3.6, L[4] + 4, stone, true)
    for (const x of [T + 0.4, 16.6, 22.7, 28.6]) bar(steel, [x, 13.6, L[4]], [x, 13.6, L[4] + 3.6], 0.3, 0.3, [0, 1, 0])
    // Copings on the glass walls.
    slab(steel, north, X0, T, ZT - 0.25, ZT + 0.2, 0.2); slab(steel, east, SE, C.y0, ZT - 0.25, ZT + 0.2, 0.2)
  }

  // --- The corner: the brick wing, the glass inside the frame, the terrace.
  box(brick, C.x0, F.x1, F.y0, F.y1, -0.6, WING - 0.6, null)
  box(stone, C.x0 - 0.1, F.x1 + 0.1, F.y0 - 0.1, F.y1 + 0.1, WING - 0.6, WING, stone)
  for (const w of [wallX(F.x1, 1), wallY(F.y1, 1)]) {
    const [a, b] = w.n[0] ? [5.8, 17.1] : [41, 52.4]
    louvre(w, a, b, 8, 12.6); panel(glass, w, a, b, 2.8, 7, 0.1)
  }
  // Two glass walls from the wing to the terrace; its back walls, floor and soffit.
  const coreN = wallY(C.y1, 1), coreE = wallX(C.x1, 1)
  for (const [w, a, b] of [[coreN, C.x0, C.x1], [coreE, C.y0, C.y1]] as [Wall, number, number][]) {
    panel(steel, w, a, b, WING, L[3], 0)
    for (const [z0, z1] of [[WING, P - 2], [P, L[0] - 1.8], [L[0], L[1] - 1.8], [L[1], L[2] - 1.8], [L[2], L[3] - 1.8]]) {
      const rows = det ? Math.round((z1 - z0) / STOREY) : 1, cols = det ? 5 : 1, h = (z1 - z0 - 0.3) / rows, l = (b - a - 0.4) / cols
      for (let i = 0; i < cols; i++) for (let k = 0; k < rows; k++) panel(glass, w, a + 0.2 + l * i + 0.05, a + 0.2 + l * (i + 1) - 0.05, z0 + 0.15 + h * k + (k ? 0.18 : 0), z0 + 0.15 + h * (k + 1))
    }
  }
  deck(stone, C.x0, C.x1, C.y0, C.y1, L[3])
  // Where the tower's walls turn back to the glass inside the frame.
  panel(steel, wallX(C.x0, 1), C.y1, N, WING, L[4], 0); panel(steel, wallY(C.y0, 1), C.x1, X1, WING, ZT, 0)
  panel(steel, wallX(C.x0, 1), C.y0, C.y1, L[3], L[4], 0); panel(steel, wallY(C.y0, 1), C.x0, C.x1, L[3], L[4], 0)
  for (const [w, a, b] of [[wallX(C.x0, 1), 6, 17.6], [wallY(C.y0, 1), 40.8, 52.4]] as [Wall, number, number][]) panel(glass, w, a, b, L[3] + 0.4, L[4] - 3)
  if (det) {
    for (const s of [1, -1] as const) { panel(glass, wallY(C.y1 - 0.1, s), C.x0, C.x1, L[3], L[3] + 1.2, 0.02); panel(glass, wallX(C.x1 - 0.1, s), C.y0, C.y1, L[3], L[3] + 1.2, 0.02) }
  }
  // The storey behind the signs.
  box(steel, C.x0, C.x1, C.y0, C.y1, L[4], CORE, stone, true)
  for (const [w, a, b] of [[coreN, C.x0, C.x1], [coreE, C.y0, C.y1]] as [Wall, number, number][])
    for (const [z0, z1] of [[L[4] + 0.6, 101.6], [102, CORE - 0.3]]) for (let i = 0; i < (det ? 5 : 1); i++) { const l = (b - a - 0.4) / (det ? 5 : 1); panel(glass, w, a + 0.2 + l * i + 0.05, a + 0.2 + l * (i + 1) - 0.05, z0, z1) }

  // --- The frame: two columns a side, ring beams, X braces between them.
  const D = 0.45 // the frame's centre line behind its outer face
  const sides: { at: (t: number, z: number) => V3; n: V3; ends: XY; cols: XY }[] = [
    { at: (t, z) => [F.x1 - D, t, z], n: [1, 0, 0], ends: [F.y0, F.y1], cols: [5.45, 17.6] },
    { at: (t, z) => [t, F.y1 - D, z], n: [0, 1, 0], ends: [F.x0, F.x1], cols: [39.7, 53.1] },
  ]
  for (const s of sides) {
    const [a, b] = s.cols
    for (const t of s.cols) bar(steel, s.at(t, WING), s.at(t, TOP - 0.1), 0.85, 0.8, s.n)
    const stops = [WING, L[0], L[2], L[4], TOP - 0.55]
    stops.forEach((z, i) => {
      if (!i) return
      bar(steel, s.at(s.ends[0], z), s.at(s.ends[1], z), 1, 0.9, s.n, true)
      const z0 = stops[i - 1] + (i > 1 ? 0.5 : 0), z1 = z - 0.5
      bar(steel, s.at(a, z0), s.at(b, z1), 0.55, 0.5, s.n); bar(steel, s.at(b, z0), s.at(a, z1), 0.55, 0.5, s.n)
    })
  }
  // Its back: two top beams and the inner column, over the roof.
  bar(steel, [F.x0, F.y0 + D, TOP - 0.55], [F.x1, F.y0 + D, TOP - 0.55], 1.1, 0.9, [0, 1, 0], true)
  bar(steel, [F.x0 + D, F.y0, TOP - 0.55], [F.x0 + D, F.y1, TOP - 0.55], 1.1, 0.9, [1, 0, 0], true)
  bar(steel, [F.x0 + D, F.y0 + D, ZT], [F.x0 + D, F.y0 + D, TOP - 0.1], 0.9, 0.9, [1, 0, 0])

  // The two big signs, in front of the top stage's braces.
  // The steep view they were traced from draws them a little tall: evened out
  // against the view from the north, a panel 10.9 m wide and 4.6 m to its peak.
  const FOOT = 102.6, SU = 1.038, SV = 0.94
  lowes(blue, white, (u, v, o) => [F.x1 + o, 11.45 + u * SU, FOOT + v * SV], 1, det ? 0.12 : 0)
  lowes(blue, white, (u, v, o) => [46.4 - u * SU, F.y1 + o, FOOT + v * SV], 1, det ? 0.12 : 0)

  return {
    id: ID, name: 'Design Center Tower', height: TOP,
    parts: [
      { part: glass, material: GLASS },
      { part: steel, material: STEEL },
      { part: brick, material: BRICK },
      { part: stone, material: STONE },
      { part: blue, material: SIGN_BLUE },
      { part: white, material: SIGN_WHITE },
    ],
  }
}

if (import.meta.main) for (const det of [false, true]) {
  const b = buildTower(det), n = b.parts.reduce((s, p) => s + p.part.triangles, 0)
  const glb = writeGlb(b.name, b.parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', height: b.height })
  await Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url), glb)
  console.log(det ? 'detail' : 'low', n, 'triangles', glb.length, 'bytes', b.parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
