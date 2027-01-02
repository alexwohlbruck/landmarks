/**
 * The Evening Muse, NoDa, Charlotte (listening room in a one-storey brick
 * corner shop at 3227 N Davidson St) — procedural, CC0-1.0.
 * bun generators/evening-muse.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres, placed at bearing 322°: the
 * model's +y runs back from North Davidson Street, so the Davidson front is
 * the model's south face and East 36th Street runs along its east face. The
 * anchor is the centroid of the OSM outline (way/1192512105, height 5), and
 * the walls follow that outline exactly, its clipped corner included: the
 * main entrance sits on that corner face, turned to the intersection.
 *
 * A small venue is its front and its paint: red-painted brick with a stepped
 * parapet (raised end piers and a raised block where the Davidson front turns
 * the corner), lavender metal awnings, white-framed shop windows over purple
 * kickplates, brown double doors on the corner, and over them the purple name
 * board with its crescent moon.
 *
 * Lettering is the exception to "no lettering" in STYLE.md that the owner
 * asked for in the sign rework of 2026-12: the venue's own name board is
 * lettered. "Eden Orion" is a small mosaic plaque with the building's name
 * over it, in the detail model only.
 *
 * Rework (2026-12, signs)
 * - The name board is drawn for the first time: "THE EVENING MUSE" in white
 *   small capitals, the curled MUSE larger, moon and three stars, traced from
 *   photo 1 squared up on the board.
 * - The board is measured on the corner wall in the same photo: 2.47 × 0.42 m,
 *   its foot 3.46 m above the sidewalk (was 2.65 × 0.58, foot 3.37).
 * - Windows, doors and kickplates moved to where photo 1 has them, with white
 *   frames; the awnings lose a valance they do not have.
 * - The purple-and-yellow mural on the 36th Street wall is taken off: Art
 *   Walks CLT (https://artwalksclt.com/archives-1) records it, by Stencil
 *   Spray and Jbird.the.vandal, 2020, as removed in August 2021. No later
 *   photo shows that wall, so it is plain red paint like the rest.
 * - The roof is white (NC OneMap latest orthophoto), not grey.
 *
 * Measured: the plan (OSM), the parapets (USGS 3DEP lidar, NC Phase 4
 * Mecklenburg 2016: roof about 4.5 m, parapets 5.2-5.6 m above the sidewalk,
 * within 0.4 m of the walls here), the fronts (photo 1). The DEM falls 0.3 m to
 * the rear, so the sidewalk sits at G above y = 0.
 * Doubts: no open night photo shows this board. It is a deep cabinet with a
 * power conduit running into its top and no lamps aimed at it, so it is drawn
 * lit from inside. The two small arched windows on 36th Street are kept from
 * the earlier model, which saw them in the venue's own photos. The Davidson
 * front's window is partly hidden by a pole in photo 1.
 *
 * Photos (evidence)
 *  1 City Dweller 2, "The Evening Muse Mid-April 2024", CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:The_Evening_Muse_Mid-April_2024.jpg
 *  2 James Willamor, "NoDa, Charlotte, NC, USA - panoramio (2)", 2007, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:NoDa,_Charlotte,_NC,_USA_-_panoramio_(2).jpg
 *  3 City Dweller 2, "Neighborhood Theatre along 36th St Mid-April 2024",
 *    CC BY-SA 4.0 (the front from across the junction)
 *    https://commons.wikimedia.org/wiki/File:Neighborhood_Theatre_along_36th_St_Mid-April_2024.jpg
 */
import { Pen, strokes, type Pt } from './lettering'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { flat as quad, facing as tri, rect, shape, type Face } from './venue-kit'

type XY = Pt
const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const UP: V3 = [0, 0, 1]

// ---------------------------------------------------------------------------
// The OSM outline in the model frame, anticlockwise from the party wall's
// front corner: the Davidson front, the clipped corner, 36th Street, the rear,
// and the party wall with Oldnews Vintage.
const P: XY[] = [[-4.53, -7.63], [0.91, -7.60], [5.00, -4.61], [4.85, 7.05], [-4.72, 7.00]]
const N = P.length
const T = 0.35                // parapet thickness
const B = 0.12                // parapet chamfer
const Z_ROOF = 4.4
const G = 0.25                // front sidewalk above the lowest ground

const edge = (i: number) => {
  const a = P[i], b = P[(i + 1) % N], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  return { a, b, L, d, n: [d[1], -d[0], 0] as V3 }
}
/** The outline's corners moved inward by t, mitred. */
function inset(t: number): XY[] {
  return P.map((_, i) => {
    const e0 = edge((i + N - 1) % N), e1 = edge(i)
    const bis: XY = [-(e0.n[0] + e1.n[0]), -(e0.n[1] + e1.n[1])]
    // Scale so the point sits t from both edges.
    const c = 1 + e0.n[0] * e1.n[0] + e0.n[1] * e1.n[1]
    return [P[i][0] + bis[0] * t / c, P[i][1] + bis[1] * t / c] as XY
  })
}
const IN = inset(T)
/** A point s metres along edge i, pushed out by `out` (negative goes in). */
function at(i: number, s: number, out = 0): XY {
  const e = edge(i)
  return [e.a[0] + e.d[0] * s + e.n[0] * out, e.a[1] + e.d[1] * s + e.n[1] * out]
}
const innerAt = (i: number, s: number): XY => {
  const e = edge(i)
  if (s <= 1e-6) return IN[i]
  if (s >= e.L - 1e-6) return IN[(i + 1) % N]
  return at(i, s, -T)
}

type Parts = { brick: Part; purple: Part; board: Part; yellow: Part; white: Part; win: Part }

// ---------------------------------------------------------------------------
// Walls: each edge is split into runs, each run its own parapet height, with
// a chamfered top. Steps between runs get end caps.

type Run = [number, number, number] // s0, s1, top
function walls(brick: Part, i: number, runs: Run[]) {
  const e = edge(i), n = e.n
  runs.forEach(([s0, s1, z1], k) => {
    const A = at(i, s0), Bp = at(i, s1), Ai = innerAt(i, s0), Bi = innerAt(i, s1)
    const f = B / T
    const Ab: XY = [A[0] + (Ai[0] - A[0]) * f, A[1] + (Ai[1] - A[1]) * f]
    const Bb: XY = [Bp[0] + (Bi[0] - Bp[0]) * f, Bp[1] + (Bi[1] - Bp[1]) * f]
    const zc = z1 - B
    quad(brick, [A[0], A[1], 0], [Bp[0], Bp[1], 0], [Bp[0], Bp[1], zc], [A[0], A[1], zc], n)
    quad(brick, [A[0], A[1], zc], [Bp[0], Bp[1], zc], [Bb[0], Bb[1], z1], [Ab[0], Ab[1], z1], unit([n[0], n[1], 1]))
    quad(brick, [Ab[0], Ab[1], z1], [Bb[0], Bb[1], z1], [Bi[0], Bi[1], z1], [Ai[0], Ai[1], z1], UP)
    quad(brick, [Ai[0], Ai[1], Z_ROOF], [Bi[0], Bi[1], Z_ROOF], [Bi[0], Bi[1], z1], [Ai[0], Ai[1], z1], [-n[0], -n[1], 0])
    // Steps to a lower neighbouring run on this edge.
    const cap = (S: XY, Sb: XY, Si: XY, zlo: number, dir: number) => {
      if (zlo >= z1 - 1e-6) return
      const cn: V3 = [e.d[0] * dir, e.d[1] * dir, 0]
      // The lower run's own chamfer leaves its outer edge B lower.
      quad(brick, [S[0], S[1], zlo - B], [Si[0], Si[1], zlo], [Si[0], Si[1], z1], [S[0], S[1], zc], cn)
      tri(brick, [S[0], S[1], zc], [Si[0], Si[1], z1], [Sb[0], Sb[1], z1], cn)
    }
    if (k > 0) cap(A, Ab, Ai, Math.max(runs[k - 1][2], Z_ROOF), -1)
    if (k < runs.length - 1) cap(Bp, Bb, Bi, Math.max(runs[k + 1][2], Z_ROOF), 1)
  })
}

const L = [0, 1, 2, 3, 4].map(i => edge(i).L)
const Z = 5.0                 // the main parapet, OSM's height
const ZP = 5.45               // raised piers and the corner blocks
const RUNS: Run[][] = [
  [[0, 0.6, ZP], [0.6, L[0] - 1.05, Z], [L[0] - 1.05, L[0], ZP]],
  [[0, 0.45, ZP], [0.45, L[1] - 1.15, Z + 0.1], [L[1] - 1.15, L[1], ZP + 0.1]],
  [[0, 0.6, ZP + 0.1], [0.6, 3.6, Z + 0.2], [3.6, L[2] - 0.6, 4.85], [L[2] - 0.6, L[2], 5.2]],
  [[0, 0.6, 5.2], [0.6, L[3], 4.85]],
  [[0, L[4] - 0.6, 4.85], [L[4] - 0.6, L[4], ZP]],
]

// ---------------------------------------------------------------------------
// The name board, traced on a 3.0 x 0.62 grid: u from its left end, v from its
// foot. Bars are [u0, u1, v0, v1]; the thin bars and serifs of the real
// letters are kept a little heavier than life.

const STEMS: [number, number, number, number][] = [
  [0.64, 0.692, 0.15, 0.455], [0.576, 0.745, 0.42, 0.455],                                                    // T
  [0.765, 0.805, 0.155, 0.39], [0.838, 0.878, 0.155, 0.39], [0.805, 0.838, 0.26, 0.29],                        // H
  [0.925, 0.967, 0.155, 0.39], [0.967, 1.012, 0.36, 0.39], [0.967, 0.998, 0.262, 0.29], [0.967, 1.022, 0.155, 0.187], // E
  [1.12, 1.172, 0.15, 0.455], [1.172, 1.245, 0.42, 0.455], [1.172, 1.225, 0.292, 0.326], [1.172, 1.262, 0.15, 0.188], // E
  [1.43, 1.472, 0.155, 0.39], [1.472, 1.525, 0.36, 0.39], [1.472, 1.51, 0.262, 0.29], [1.472, 1.54, 0.155, 0.187], // E
  [1.555, 1.583, 0.155, 0.39], [1.65, 1.678, 0.155, 0.39],                                                     // N
  [1.708, 1.75, 0.155, 0.39],                                                                                 // I
  [1.78, 1.808, 0.155, 0.39], [1.872, 1.9, 0.155, 0.39],                                                       // N
  [2.18, 2.225, 0.1, 0.5], [2.72, 2.756, 0.165, 0.42], [2.756, 2.8, 0.39, 0.42], [2.756, 2.782, 0.285, 0.312], // M, E
]
const SLANTS: Pt[][] = [
  [[1.27, 0.39], [1.318, 0.39], [1.352, 0.24], [1.345, 0.15]], [[1.385, 0.39], [1.41, 0.39], [1.345, 0.15], [1.33, 0.19]], // V
  [[1.555, 0.39], [1.6, 0.39], [1.678, 0.155], [1.645, 0.155]], [[1.78, 0.39], [1.825, 0.39], [1.9, 0.155], [1.867, 0.155]], // N, N
  [[2.18, 0.5], [2.228, 0.5], [2.302, 0.26], [2.285, 0.19]], [[2.34, 0.5], [2.365, 0.5], [2.302, 0.23], [2.285, 0.19]],     // M
]
// Slab serifs, detail model only: [u centre, v, half width].
const SERIFS: [number, number, number][] = [
  [0.666, 0.15, 0.05], [0.785, 0.155, 0.03], [0.785, 0.378, 0.03], [0.858, 0.155, 0.03], [0.858, 0.378, 0.03],
  [0.935, 0.155, 0.03], [0.935, 0.378, 0.03], [1.13, 0.15, 0.043], [1.13, 0.443, 0.043], [1.294, 0.378, 0.034], [1.398, 0.378, 0.027],
  [1.44, 0.155, 0.03], [1.44, 0.378, 0.03], [1.569, 0.155, 0.027], [1.56, 0.378, 0.025], [1.664, 0.378, 0.027],
  [1.729, 0.155, 0.031], [1.729, 0.378, 0.031], [1.794, 0.155, 0.027], [1.785, 0.378, 0.025], [1.886, 0.378, 0.027],
  [2.2, 0.095, 0.055], [2.368, 0.488, 0.057], [2.728, 0.165, 0.026], [2.728, 0.408, 0.026],
]
const curls = (n: number) => new Pen()
  .moveTo([2.052, 0.345]).cubicTo([2.02, 0.42], [1.932, 0.4], [1.932, 0.272], n).cubicTo([1.932, 0.135], [2.02, 0.14], [2.042, 0.19], n).lineTo([2.042, 0.265]).lineTo([2.0, 0.265]) // G
  .moveTo([2.2, 0.488]).cubicTo([2.13, 0.5], [2.095, 0.43], [2.125, 0.385], n).quadTo([2.165, 0.36], [2.168, 0.415], n)                    // M, its curl
  .moveTo([2.365, 0.49]).lineTo([2.35, 0.17]).cubicTo([2.35, 0.06], [2.43, 0.07], [2.425, 0.14], n).quadTo([2.4, 0.18], [2.385, 0.135], n) // M, its tail
  .moveTo([2.425, 0.355]).cubicTo([2.4, 0.42], [2.47, 0.43], [2.468, 0.36], n).lineTo([2.46, 0.25]).cubicTo([2.465, 0.15], [2.55, 0.15], [2.568, 0.23], n).lineTo([2.572, 0.41]) // U
  .moveTo([2.572, 0.24]).quadTo([2.575, 0.17], [2.615, 0.165], n)
  .moveTo([2.695, 0.375]).cubicTo([2.68, 0.45], [2.59, 0.43], [2.6, 0.35], n).cubicTo([2.62, 0.29], [2.7, 0.3], [2.69, 0.215], n).cubicTo([2.67, 0.14], [2.59, 0.17], [2.605, 0.225], n) // S
  .moveTo([2.745, 0.182]).lineTo([2.78, 0.182]).quadTo([2.83, 0.2], [2.808, 0.25], n)                                                      // E, its curl
  .paths
const MOON: Pt[] = [
  [0.4, 0.495], [0.345, 0.54], [0.275, 0.555], [0.2, 0.525], [0.14, 0.45], [0.107, 0.35], [0.11, 0.25], [0.15, 0.15], [0.2, 0.09], [0.275, 0.062],
  [0.232, 0.13], [0.212, 0.2], [0.21, 0.3], [0.24, 0.4], [0.3, 0.47],
]
const MOON_LOW = [0, 2, 4, 6, 8, 9, 11, 13].map((i) => MOON[i])

/** A face laid along an edge's wall: u from the edge's start, v above the sidewalk. */
const onEdge = (i: number): Face => (u, v, w) => { const p = at(i, u, w); return [p[0], p[1], G + v] }

function nameBoard({ purple, board, yellow, white }: Parts, detail: boolean) {
  const U0 = 1.285, V0 = 3.46, W = 2.47, H = 0.425, OUT = 0.22, e = onEdge(1)
  // Its frame and sides, then the lit purple face.
  shape(purple, e, rect(U0, U0 + W, V0, V0 + H), OUT, 0)
  const f: Face = (u, v, w) => e(U0 + u * W / 3, V0 + v * H / 0.62, OUT + w)
  shape(board, f, rect(0.045, 2.955, 0.05, 0.57), 0.012)
  const w = 0.026
  shape(yellow, f, detail ? MOON : MOON_LOW, w)
  for (const b of STEMS) shape(white, f, rect(...b), w)
  for (const p of SLANTS) shape(white, f, p, w)
  strokes(white, curls(detail ? 5 : 2), { width: detail ? 0.034 : 0.042, depth: w, flat: true, place: f })
  if (!detail) return
  for (const [u, v, h] of SERIFS) shape(white, f, rect(u - h, u + h, v, v + 0.013), w + 0.004)
  for (const [u, v] of [[0.36, 0.38], [0.43, 0.22], [0.305, 0.18]]) shape(yellow, f, [[u - 0.03, v], [u, v - 0.035], [u + 0.03, v], [u, v + 0.035]], w)
  // The Eden Orion mosaic over it, its letters 0.12 m high.
  const o: Face = (u, v, d) => e(1.95 + u, 4.03 + v, d)
  shape(purple, o, rect(0, 1, 0, 0.29), 0.02)
  const pen = new Pen(), a = 0.09, b = 0.2, m = 0.145
  const E = (u: number) => pen.moveTo([u + 0.055, b]).lineTo([u, b]).lineTo([u, a]).lineTo([u + 0.055, a]).moveTo([u, m]).lineTo([u + 0.05, m])
  const N = (u: number) => pen.moveTo([u, a]).lineTo([u, b]).lineTo([u + 0.065, a]).lineTo([u + 0.065, b])
  const O = (u: number) => pen.circle([u, m], 0.045, 0.055, 8)
  E(0.06); pen.moveTo([0.145, a]).lineTo([0.145, b]).quadTo([0.225, b], [0.22, m], 3).quadTo([0.225, a], [0.145, a], 3); E(0.25); N(0.33)
  O(0.63); pen.moveTo([0.705, a]).lineTo([0.705, b]).quadTo([0.775, 0.195], [0.765, 0.165], 2).lineTo([0.705, 0.14]).lineTo([0.77, a])
  pen.moveTo([0.8, a]).lineTo([0.8, b]); O(0.845); N(0.905)
  strokes(white, pen.paths, { width: 0.018, depth: 0.03, flat: true, place: o })
}

/** A sloped metal awning: from the wall at zt out by `dep`, down to zf. */
function awning(p: Part, i: number, s0: number, s1: number, zt: number, zf: number, dep: number) {
  const f = onEdge(i), n = edge(i).n
  const a = f(s0, zt, 0.02), b = f(s1, zt, 0.02), c = f(s1, zf, dep), d = f(s0, zf, dep)
  const up: V3 = [n[0] * (zt - zf), n[1] * (zt - zf), dep]
  quad(p, a, b, c, d, up)
  quad(p, a, b, c, d, [-up[0], -up[1], -up[2]])
}

/** A white-framed shop window over a purple kickplate. */
function shopWindow({ purple, white, win }: Parts, detail: boolean, i: number, s0: number, s1: number) {
  const f = onEdge(i)
  shape(white, f, rect(s0, s1, 0.24, 2.55), 0.03)
  const lights = detail ? [[s0 + 0.08, (s0 + s1) / 2 - 0.04], [(s0 + s1) / 2 + 0.04, s1 - 0.08]] : [[s0 + 0.08, s1 - 0.08]]
  for (const [a, b] of lights) shape(win, f, rect(a, b, 0.94, 2.5), 0.045)
  shape(purple, f, rect(s0 + 0.08, s1 - 0.08, 0.3, 0.86), 0.045)
  if (detail) for (const [a, b] of lights) shape(white, f, rect(a + 0.07, b - 0.07, 0.4, 0.78), 0.055)
}

function build(detail: boolean) {
  const parts: Parts = { brick: new Part(), purple: new Part(), board: new Part(), yellow: new Part(), white: new Part(), win: new Part() }
  const { brick, purple, white, win } = parts
  RUNS.forEach((r, i) => walls(brick, i, r))
  // The flat white roof inside the parapets (the outline is convex).
  for (let i = 1; i < N - 1; i++) tri(white, [...IN[0], Z_ROOF], [...IN[i], Z_ROOF], [...IN[i + 1], Z_ROOF], UP)

  // The Davidson front: a side door and a shop window, each under an awning.
  const front = onEdge(0)
  shape(white, front, rect(0.58, 1.42, 0, 2.55), 0.03)
  shape(win, front, rect(0.66, 1.34, 0.04, 2.05), 0.045)
  if (detail) shape(win, front, rect(0.66, 1.34, 2.17, 2.47), 0.045)
  shopWindow(parts, detail, 0, 2.15, 4.5)
  awning(purple, 0, 0.4, 1.6, 3.2, 2.45, 0.85)
  awning(purple, 0, 2.05, 4.55, 3.2, 2.45, 0.85)

  // The corner: shop windows either side of the double doors, one long awning.
  const corner = onEdge(1)
  shopWindow(parts, detail, 1, 0.1, 1.73)
  shopWindow(parts, detail, 1, 3.14, 4.85)
  shape(white, corner, rect(1.73, 3.14, 0, 2.55), 0.03)
  for (const [a, b] of [[1.82, 2.43], [2.45, 3.06]]) {
    shape(brick, corner, rect(a, b, 0.05, 2.5), 0.045)
    shape(win, corner, rect(a + 0.11, b - 0.11, 1.05, 2.35), 0.06)
  }
  awning(purple, 1, 0.05, 4.9, 3.25, 2.4, 1.05)
  nameBoard(parts, detail)

  // The 36th Street wall: two small arched windows high up.
  for (const [a, z] of [[2.8, 2.6], [6.45, 2.8]]) {
    const n = detail ? 6 : 4, r = 0.3
    shape(win, onEdge(2), [[a, z], [a + 2 * r, z], ...Array.from({ length: n + 1 }, (_, k): Pt => [a + r + r * Math.cos(Math.PI * k / n), z + 0.45 + r * Math.sin(Math.PI * k / n)])], 0.04)
  }

  const lit = (p: V3, n: V3) => (p[2] > G + 3.46 && p[2] < G + 3.89 && Math.abs(n[2]) < 0.5 ? 1 : 0)
  return [
    { part: brick, material: finish('red-brick', 0xb9594f) },
    { part: purple, material: finish('muse-awning', 0x8f93d2) },
    { part: parts.board, material: finish('neon-muse-purple', 0x6a56a8) },
    { part: parts.yellow, material: finish('neon-muse-yellow', 0xf2cf4a) },
    // The letters share the white of the frames and the roof; only they glow.
    { part: white, material: { ...finish('muse-white', 0xf1f0ea), floodlight: lit } },
    { part: win, material: PALETTE.window },
  ]
}

for (const [suffix, detail, limit] of [['', false, 1500], ['.detail', true, 5000]] as const) {
  const parts = build(detail)
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > limit) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('The Evening Muse', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 322, osm: 'way/1192512105', height: ZP + 0.1,
  })
  const out = new URL(`../models/evening-muse${suffix}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
}
