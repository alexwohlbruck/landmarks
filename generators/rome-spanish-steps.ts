/**
 * Spanish Steps (Scalinata di Trinità dei Monti), Rome: procedural,
 * CC0-1.0, no textures.
 *   bun generators/rome-spanish-steps.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 337.6: the
 * model's x runs up the steps' axis (from the Barcaccia to the obelisk,
 * 67.6 degrees), +y is its north side. Origin: the centroid of the OSM
 * area:highway=steps outline way/134400816, moved 0.5 m onto the axis,
 * 12.482784, 41.905999.
 *
 * Modelled: Francesco De Sanctis' travertine stair (1723-26) in its real
 * plan and levels: the broad lower flights from Piazza di Spagna in three
 * runs with two dividers; the first landing; the central flight to the
 * landing at the foot of the middle terrace, and the side flights climbing
 * round it; the middle terrace and its stucco-panelled wall with the
 * balustrade; the upper flights in three runs; the top landing; the two
 * curved flights embracing the obelisk terrace's wall (stucco panels
 * between travertine piers, cornice, balustrade, and its 2.5 m walk); solid
 * parapets with copings following every flight; ball finials on posts at
 * the foot and on the first landing; Pietro Bernini's Barcaccia in the
 * piazza (rim, raised prow and stern, central basin). The risers are a
 * shade darker than the treads so the flights read as steps.
 *
 * Not modelled: the piazza, the obelisk terrace's paving (both the map's),
 * the obelisk and the church (rome-trinita-dei-monti), lamps, the azaleas.
 * The Barcaccia's water is the map's (way/662008076, natural=water).
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: the outline way/134400816; the steps
 *   ways with their step_count (lower 4949649 = 40, central 54572042,
 *   north 24098531 = 76, south side 202110428 = 36, upper 54572037,
 *   190296539, 190296540 = 24 each, curved 24098442 and 190296546 = 36
 *   each); the retaining walls 53730925 (middle terrace) and 53730926
 *   (obelisk terrace); the Barcaccia way/662008076. No building or
 *   building:part lies under the model, so `replaces` is empty.
 * - Published: 135 steps (en.wikipedia "Spanish Steps"; 136 on some
 *   counts); 23 m from Piazza di Spagna to the forecourt of Trinità dei
 *   Monti (more-rome.com, "Scalinata di Trinità dei Monti e Piazza di
 *   Spagna", 2024), 29 m to the church (en.wikipedia), which agrees with
 *   the church's own 35 steps over the forecourt.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Hugo DK, "Scalinata della Trinità dei Monti.jpg", CC BY-SA 4.0 (from
 *     the piazza up the axis: the runs, dividers, finials, the two walls
 *     with their ochre panels and balustrades);
 *     https://commons.wikimedia.org/wiki/File:Scalinata_della_Trinit%C3%A0_dei_Monti.jpg
 *   2 Perituss, "Spanish Steps 2014.jpg", CC0 (the lower and middle
 *     flights from the south-west: parapets, the side flights, the obelisk
 *     terrace's wall);
 *     https://commons.wikimedia.org/wiki/File:Spanish_Steps_2014.jpg
 *   3 Giovanni Paolo Panini, "Scalinata della Trinità dei Monti" (MET
 *     1971.63.1), CC0 (the layout of the flights and terraces).
 *     https://commons.wikimedia.org/wiki/File:Scalinata_della_Trinit%C3%A0_dei_Monti_MET_dp1971.63.1.R.jpg
 *
 * Levels: 136 risers of 23/136 = 0.169 m, laid out along the OSM ways:
 * lower flights 40 (to 6.8 m) over x -39..-21; first landing to -17; the
 * central flight 12 (to 8.9) and its landing to the middle wall at x 0;
 * the side flights 36 (to 12.95) from -17 to 0; the middle terrace x 0..12;
 * the upper flights 24 (to 17.0) to x 24.3; the curved flights 36 (to 23.0)
 * along the obelisk wall. Parapets 1.0 m over the treads (estimated from
 * photos 1 and 2). The middle wall rises 4.1 m over its landing, the
 * obelisk wall 6 m over the top landing, as in photo 2.
 *
 * Terrain: Mapterhorn has only z13 here and smooths the Pincian slope to a
 * ~5 m rise over the steps (real: 23 m). Built to the real levels, as the
 * lead asked, the model stands proud of the drawn ground towards the top
 * (its sides are plain travertine walls there). Where the coarse ground
 * stands above the lowest steps at the foot, those steps ride up on it (by
 * up to ~0.6 m), so no tread is buried. Elevation 0.
 *
 * Night: the steps are lit by lamps and floodlights; the walls and
 * parapets carry _FLOODLIGHT.
 */

// ---------------------------------------------------------------- data (OSM, model frame)

// The steps' outline (area:highway=steps way/134400816) as its south and
// north edges, y as a function of x (simplified where it folds back).
const EDGE_S: XY[] = [[-39.1, -12.2], [-34.3, -12.9], [-15.6, -12.0], [-12.45, -13.9], [-8.83, -16.5], [-4.43, -18.2], [0.97, -18.8], [1.3, -21.2], [7.9, -21.0], [8.0, -18.4], [9.92, -17.68], [11.88, -16.5], [13.61, -14.18], [14.56, -10.98], [23.66, -7.36], [30.0, -7.0]]
const EDGE_N: XY[] = [[-39.1, 14.5], [-34.6, 14.5], [-33.66, 9.24], [-28.34, 8.0], [-25.39, 7.5], [-20.32, 6.99], [-15.86, 7.94], [-13.33, 10.82], [-9.57, 13.69], [-4.84, 16.01], [1.9, 19.0], [2.0, 20.8], [10.5, 20.7], [10.6, 18.3], [12.47, 18.3], [14.2, 17.12], [15.33, 15.44], [15.74, 13.2], [17.4, 12.15], [20.0, 11.08], [23.03, 10.02], [25.04, 9.78], [30.0, 9.6]]
// The obelisk terrace's retaining wall (way/53730926), split at the axis,
// and the outer edges of the two curved top flights (from the outline).
const ARM_S_IN: XY[] = [[29.87, -2.64], [30.25, -5.04], [31.42, -10.44], [33.63, -14.85], [38.25, -19.74]]
const ARM_S_OUT: XY[] = [[23.66, -7.36], [27.08, -15.18], [29.63, -18.79], [33.2, -22.48], [38.12, -25.54]]
const ARM_N_IN: XY[] = [[29.87, -2.64], [30.49, 6.2], [31.74, 11.12], [33.57, 15.26], [36.17, 18.93], [39.13, 22.12]]
const ARM_N_OUT: XY[] = [[25.04, 9.78], [26.54, 12.8], [29.84, 18.56], [33.87, 23.2], [38.74, 27.71]]
// The middle terrace's retaining wall (way/53730925).
const MID_WALL: XY[] = [[1.78, 12.35], [-2.06, 11.68], [-0.61, 9.77], [-0.24, 8.09], [-0.38, 5.6], [0.53, 5.49], [-0.09, -1.04], [0.75, -6.31], [0.04, -6.22], [0.03, -8.99], [-0.74, -11.55], [-1.72, -12.29], [2.2, -12.61]]
// Fontana della Barcaccia's basin (way/662008076).
const BARCACCIA: XY[] = [[-45.36, -3.34], [-45.67, -2.29], [-45.98, -1.52], [-46.33, -0.6], [-46.86, 0.52], [-47.61, 1.36], [-48.92, 2.43], [-49.93, 3.07], [-51.14, 3.16], [-52.38, 2.75], [-53.27, 1.6], [-53.81, 0.27], [-53.93, -1.34], [-53.72, -3.15], [-52.86, -5.96], [-52.41, -6.74], [-51.58, -7.71], [-50.75, -8.58], [-49.51, -9.26], [-48.25, -9.48], [-46.88, -8.96], [-46.29, -8.37], [-45.77, -7.72], [-45.48, -6.77], [-45.26, -5.09]]
// Mapterhorn z13 under the site (tools/terrain.ts grid, 4 m step): rows z = -y from -52 to 52, columns x from -52 to 52.
const GRID = [
  [1.6, 1.9, 2.3, 2.5, 2.8, 3.1, 3.5, 3.7, 4.0, 4.3, 4.7, 4.9, 5.2, 5.5, 5.9, 6.1, 6.4, 6.7, 7.0, 7.3, 7.6, 7.9, 8.2, 8.5, 8.8, 9.1, 9.4],
  [1.4, 1.7, 2.0, 2.3, 2.6, 2.9, 3.2, 3.5, 3.8, 4.0, 4.4, 4.7, 5.0, 5.2, 5.6, 5.9, 6.2, 6.4, 6.8, 7.1, 7.4, 7.6, 8.0, 8.3, 8.6, 8.8, 9.2],
  [1.2, 1.4, 1.8, 2.1, 2.4, 2.6, 3.0, 3.3, 3.6, 3.8, 4.2, 4.5, 4.8, 5.0, 5.4, 5.7, 6.0, 6.2, 6.6, 6.9, 7.2, 7.4, 7.7, 8.1, 8.4, 8.6, 8.9],
  [1.0, 1.2, 1.6, 1.9, 2.2, 2.4, 2.8, 3.1, 3.4, 3.7, 4.0, 4.3, 4.6, 4.8, 5.1, 5.4, 5.8, 6.0, 6.3, 6.6, 7.0, 7.2, 7.4, 7.8, 8.2, 8.4, 8.7],
  [0.7, 1.0, 1.4, 1.7, 1.9, 2.3, 2.6, 2.9, 3.1, 3.5, 3.8, 4.1, 4.4, 4.6, 4.8, 5.2, 5.6, 5.8, 6.1, 6.4, 6.8, 7.0, 7.3, 7.7, 8.0, 8.2, 8.5],
  [0.5, 0.8, 1.2, 1.5, 1.7, 2.0, 2.3, 2.7, 2.9, 3.2, 3.5, 3.9, 4.1, 4.4, 4.7, 5.1, 5.3, 5.6, 5.9, 6.3, 6.5, 6.8, 7.1, 7.5, 7.7, 8.0, 8.3],
  [0.4, 0.6, 0.9, 1.2, 1.5, 1.8, 2.1, 2.5, 2.7, 3.0, 3.3, 3.7, 3.9, 4.2, 4.5, 4.9, 5.1, 5.4, 5.7, 6.0, 6.3, 6.6, 6.9, 7.2, 7.5, 7.8, 8.1],
  [0.3, 0.5, 0.8, 1.1, 1.3, 1.6, 1.9, 2.2, 2.5, 2.8, 3.0, 3.4, 3.7, 4.0, 4.2, 4.6, 4.9, 5.2, 5.4, 5.8, 6.1, 6.4, 6.6, 6.9, 7.3, 7.6, 7.8],
  [0.3, 0.4, 0.6, 0.9, 1.1, 1.4, 1.6, 1.9, 2.3, 2.6, 2.8, 3.1, 3.5, 3.8, 4.0, 4.3, 4.7, 5.0, 5.2, 5.6, 5.9, 6.2, 6.4, 6.8, 7.1, 7.4, 7.6],
  [0.2, 0.3, 0.4, 0.7, 0.9, 1.1, 1.4, 1.7, 2.1, 2.3, 2.6, 3.0, 3.3, 3.5, 3.8, 4.2, 4.5, 4.7, 5.0, 5.4, 5.7, 6.0, 6.2, 6.6, 6.9, 7.2, 7.5],
  [0.1, 0.2, 0.2, 0.5, 0.7, 0.9, 1.2, 1.6, 1.9, 2.1, 2.4, 2.8, 3.1, 3.3, 3.6, 4.0, 4.3, 4.5, 4.8, 5.2, 5.5, 5.7, 6.0, 6.3, 6.7, 6.9, 7.2],
  [0.0, 0.2, 0.3, 0.4, 0.5, 0.7, 1.1, 1.4, 1.7, 1.9, 2.2, 2.5, 2.8, 3.1, 3.4, 3.7, 4.0, 4.3, 4.6, 4.9, 5.2, 5.5, 5.8, 6.1, 6.4, 6.7, 7.0],
  [0.1, 0.2, 0.2, 0.3, 0.4, 0.6, 0.9, 1.2, 1.5, 1.7, 2.0, 2.2, 2.6, 2.9, 3.2, 3.5, 3.8, 4.1, 4.4, 4.7, 5.0, 5.3, 5.6, 5.9, 6.2, 6.5, 6.8],
  [0.1, 0.2, 0.2, 0.3, 0.4, 0.6, 0.8, 1.0, 1.3, 1.5, 1.8, 2.1, 2.5, 2.7, 3.0, 3.2, 3.5, 3.9, 4.2, 4.4, 4.7, 5.1, 5.4, 5.6, 5.9, 6.3, 6.6],
  [0.1, 0.2, 0.2, 0.3, 0.5, 0.5, 0.7, 0.8, 1.1, 1.3, 1.6, 1.9, 2.3, 2.5, 2.7, 3.0, 3.3, 3.7, 3.9, 4.2, 4.5, 4.9, 5.1, 5.4, 5.7, 6.1, 6.3],
  [0.0, 0.1, 0.3, 0.4, 0.5, 0.5, 0.6, 0.8, 0.9, 1.1, 1.3, 1.6, 2.0, 2.3, 2.5, 2.8, 3.1, 3.5, 3.7, 4.0, 4.3, 4.7, 4.9, 5.2, 5.6, 5.9, 6.1],
  [0.1, 0.2, 0.3, 0.4, 0.5, 0.5, 0.6, 0.7, 0.9, 1.1, 1.2, 1.4, 1.8, 2.1, 2.3, 2.6, 2.9, 3.3, 3.5, 3.8, 4.1, 4.5, 4.7, 5.0, 5.3, 5.7, 5.9],
  [0.1, 0.2, 0.3, 0.4, 0.4, 0.5, 0.6, 0.7, 0.8, 1.0, 1.2, 1.4, 1.6, 1.9, 2.1, 2.4, 2.7, 3.0, 3.3, 3.6, 3.8, 4.2, 4.5, 4.8, 5.0, 5.4, 5.7],
  [0.2, 0.2, 0.2, 0.3, 0.4, 0.6, 0.7, 0.7, 0.7, 0.9, 1.1, 1.3, 1.5, 1.7, 1.9, 2.2, 2.4, 2.8, 3.1, 3.4, 3.6, 4.0, 4.3, 4.6, 4.9, 5.2, 5.5],
  [0.2, 0.2, 0.2, 0.4, 0.5, 0.6, 0.7, 0.7, 0.8, 0.9, 1.0, 1.2, 1.4, 1.6, 1.7, 1.9, 2.3, 2.6, 2.9, 3.1, 3.5, 3.8, 4.1, 4.3, 4.7, 5.1, 5.3],
  [0.1, 0.2, 0.3, 0.4, 0.5, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.3, 1.5, 1.7, 1.9, 2.1, 2.5, 2.7, 2.9, 3.3, 3.6, 3.9, 4.1, 4.5, 4.8, 5.1],
  [0.1, 0.2, 0.3, 0.5, 0.5, 0.5, 0.6, 0.7, 0.9, 1.0, 1.0, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 2.3, 2.5, 2.7, 3.0, 3.3, 3.7, 3.9, 4.2, 4.5, 4.9],
  [0.1, 0.2, 0.3, 0.4, 0.5, 0.5, 0.7, 0.8, 0.9, 1.0, 1.0, 1.1, 1.2, 1.3, 1.5, 1.7, 1.9, 2.1, 2.3, 2.5, 2.8, 3.1, 3.5, 3.7, 4.0, 4.3, 4.7],
  [0.2, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.6, 1.8, 1.9, 2.1, 2.3, 2.6, 2.8, 3.2, 3.5, 3.8, 4.0, 4.4],
  [0.2, 0.2, 0.2, 0.4, 0.5, 0.6, 0.7, 0.7, 0.8, 0.9, 1.0, 1.2, 1.2, 1.2, 1.4, 1.5, 1.7, 1.7, 1.9, 2.1, 2.4, 2.6, 2.9, 3.3, 3.5, 3.8, 4.2],
  [0.2, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.7, 0.8, 1.0, 1.1, 1.2, 1.2, 1.2, 1.4, 1.5, 1.6, 1.7, 1.8, 2.0, 2.3, 2.6, 2.8, 3.1, 3.3, 3.6, 4.0],
  [0.1, 0.2, 0.3, 0.5, 0.5, 0.5, 0.7, 0.7, 0.9, 1.0, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.7, 1.9, 2.2, 2.4, 2.6, 2.9, 3.1, 3.4, 3.8],
]
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { prism, rect, smooth, type XY } from './dc-wwii-memorial'

const TAU = Math.PI * 2

const stone = new Part() // the travertine flights, landings and walls
const trim = new Part() // parapets, balustrades, copings, ball finials, the Barcaccia
const ochre = new Part() // the stucco panels of the two terrace walls
const riser = new Part() // the steps' risers, a shade darker so the flights read as steps

function tri(p: Part, a: V3, b: V3, c: V3, dir: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) { tri(p, a, b, c, dir); tri(p, a, c, d, dir) }
function lathe(p: Part, cx: number, cy: number, prof: Array<[number, number]>, n: number, phase = 0, crease = 100) {
  smooth(p, m => m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
    const a = phase + (TAU * i) / n
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
  }))), crease)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** y on a piecewise-linear edge at x. */
function edge(E: XY[], x: number) {
  if (x <= E[0][0]) return E[0][1]
  for (let i = 0; i < E.length - 1; i++) if (x <= E[i + 1][0]) {
    const t = (x - E[i][0]) / Math.max(1e-6, E[i + 1][0] - E[i][0])
    return lerp(E[i][1], E[i + 1][1], t)
  }
  return E[E.length - 1][1]
}
/** The point a fraction t along a polyline's length. */
function along(P: XY[], t: number): XY {
  const L: number[] = [0]
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
  const s = t * L[L.length - 1]
  for (let i = 1; i < P.length; i++) if (s <= L[i] + 1e-9) {
    const u = (s - L[i - 1]) / Math.max(1e-9, L[i] - L[i - 1])
    return [lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u)]
  }
  return P[P.length - 1]
}
/** The map's ground under (x, y), above the lowest ground under the model. */
function ground(x: number, y: number) {
  const fx = Math.min(25.999, Math.max(0, (x + 52) / 4)), fz = Math.min(25.999, Math.max(0, (-y + 52) / 4))
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j
  return (GRID[j][i] * (1 - u) + GRID[j][i + 1] * u) * (1 - v) + (GRID[j + 1][i] * (1 - u) + GRID[j + 1][i + 1] * u) * v
}

/**
 * A solid four-cornered block from the ground (z = 0) to h: f0-f1 its
 * front (downhill) edge, b0-b1 its back edge, 0 the south side. Draws the
 * top, the front, both sides and (if asked) the back.
 */
function block(p: Part, f0: XY, f1: XY, b1: XY, b0: XY, h: number, back = false, z0 = 0, side = 0) {
  const c = [(f0[0] + f1[0] + b0[0] + b1[0]) / 4, (f0[1] + f1[1] + b0[1] + b1[1]) / 4]
  const U = (q: XY): V3 => [q[0], q[1], h], D = (q: XY, z = 0): V3 => [q[0], q[1], z]
  const out = (a: XY, b: XY): V3 => [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0]
  quad(p, U(f0), U(b0), U(b1), U(f1), [0, 0, 1])
  quad(z0 > 0 || p !== stone ? riser : p, D(f0, z0), D(f1, z0), U(f1), U(f0), out(f0, f1))
  // the sides only down to `side`: a flight's sides below its previous
  // tread are one sloped wall (see flight)
  quad(p, D(f0, side), D(b0, side), U(b0), U(f0), out(f0, b0))
  quad(p, D(f1, side), D(b1, side), U(b1), U(f1), out(f1, b1))
  if (back) quad(p, D(b0), D(b1), U(b1), U(b0), out(b0, b1))
}
/** A flight of n steps from h0 to h1: S(t), N(t) its south and north edges at fraction t. */
function flight(p: Part, n: number, h0: number, h1: number, S: (t: number) => XY, N: (t: number) => XY, back = false) {
  const hs: number[] = []
  for (let k = 0; k < n; k++) {
    const t0 = k / n, t1 = (k + 1) / n
    const f0 = S(t0), f1 = N(t0), b0 = S(t1), b1 = N(t1)
    // the lowest steps ride up where the map's coarse ground stands higher
    const g = Math.max(...[f0, f1, b0, b1].map(q => ground(q[0], q[1])))
    const h = Math.max(h0 + ((k + 1) * (h1 - h0)) / n, g - G0 + 0.3)
    hs.push(h)
    block(p, f0, f1, b1, b0, h, back && k === n - 1, hs[k - 1] ?? h0, k === 0 ? 0 : hs[k - 1])
  }
  // each side below the treads as one wall, its top along the tread line
  for (const [E, sgn] of [[S, 1], [N, -1]] as const) {
    const c: V3 = [0, 0, 0]
    for (let k = 1; k < n; k++) {
      const a = E(k / n), b = E((k + 1) / n), m = N(k / n), q = S(k / n)
      const dir: V3 = [(a[0] - (sgn > 0 ? m : q)[0]) * 1, (a[1] - (sgn > 0 ? m : q)[1]) * 1, 0]
      const lo = hs[k - 1], hi = hs[k]
      quad(p, [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], lo], [a[0], a[1], lo], dir)
    }
  }
}
/** A wall of width w along a polyline (offset to its left when w > 0) from the ground to top(i). */
function strip(p: Part, pts: XY[], w: number, top: (q: XY, i: number) => number, z0: number | ((t: number) => number) = 0) {
  const L = pts.length
  const nrm = pts.map((_, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(L - 1, i + 1)]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]
  })
  const inn = pts, out = pts.map((q, i) => [q[0] + nrm[i][0] * w, q[1] + nrm[i][1] * w] as XY)
  const tops = pts.map((q, i) => top(q, i))
  const bot = tops.map(t => (typeof z0 === 'number' ? z0 : z0(t)))
  for (let i = 0; i < L - 1; i++) {
    const I0: V3 = [inn[i][0], inn[i][1], tops[i]], I1: V3 = [inn[i + 1][0], inn[i + 1][1], tops[i + 1]]
    const O0: V3 = [out[i][0], out[i][1], tops[i]], O1: V3 = [out[i + 1][0], out[i + 1][1], tops[i + 1]]
    quad(p, I0, I1, O1, O0, [0, 0, 1])
    const s = Math.sign(w)
    quad(p, [out[i][0], out[i][1], bot[i]], [out[i + 1][0], out[i + 1][1], bot[i + 1]], O1, O0, [s * nrm[i][0], s * nrm[i][1], 0])
    quad(p, [inn[i][0], inn[i][1], bot[i]], [inn[i + 1][0], inn[i + 1][1], bot[i + 1]], I1, I0, [-s * nrm[i][0], -s * nrm[i][1], 0])
  }
  for (const [i, j] of [[0, 1], [L - 1, L - 2]]) {
    const dir: V3 = [pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], 0]
    quad(p, [inn[i][0], inn[i][1], bot[i]], [out[i][0], out[i][1], bot[i]], [out[i][0], out[i][1], tops[i]], [inn[i][0], inn[i][1], tops[i]], dir)
  }
}
/** Points along x from x0 to x1 (n segments) on y = f(x). */
const line = (x0: number, x1: number, n: number, f: (x: number) => number): XY[] =>
  Array.from({ length: n + 1 }, (_, i) => { const x = lerp(x0, x1, i / n); return [x, f(x)] as XY })
/** A ball finial on its post. */
function finial(x: number, y: number, z: number) {
  prism(trim, rect(x, y, 0.5, 0.5), 0, z + 1.4, 0.08)
  lathe(trim, x, y, [[0.2, z + 1.4], [0.45, z + 1.75], [0.42, z + 2.1], [0.01, z + 2.35]], 8)
}

// ---------------------------------------------------------------- levels

// 136 risers of 23/136 m (see the header): the lower flights (40), the
// central flight (12) or the side flights (36), the upper flights (24) and
// the two curved top flights (36).
const R = 23 / 136
const H1 = 40 * R, H2 = H1 + 12 * R, HT = H1 + 36 * R, H3 = HT + 24 * R, HTOP = H3 + 36 * R
const XA = -39, XL1 = -21, XB = -17, XB1 = -11.6, XT = 0, XD = 12, XD1 = 24.3
const yS = (x: number) => edge(EDGE_S, x), yN = (x: number) => edge(EDGE_N, x)
const inner = (x: number) => 6 + ((x - XB) / (XT - XB)) * 6.4 // the side flights' inner edge
let G0 = Infinity
for (let x = -54; x <= 41; x += 1) for (let y = -26; y <= 28; y += 1) G0 = Math.min(G0, ground(x, y))
// (the map stands the model on its lowest ground; the grid's own floor is G0)

// The lower flights, full width, and the first landing.
flight(stone, 40, 0, H1, t => { const x = lerp(XA, XL1, t); return [x, yS(x)] }, t => { const x = lerp(XA, XL1, t); return [x, yN(x)] })
block(stone, [XL1, yS(XL1)], [XL1, yN(XL1)], [XB, yN(XB)], [XB, yS(XB)], H1)
// The central flight to the landing at the foot of the middle terrace.
flight(stone, 12, H1, H2, t => { const x = lerp(XB, XB1, t); return [x, -inner(x)] }, t => { const x = lerp(XB, XB1, t); return [x, inner(x)] })
block(stone, [XB1, -inner(XB1)], [XB1, inner(XB1)], [XT, inner(XT)], [XT, -inner(XT)], H2)
// The side flights climbing round it to the terrace.
flight(stone, 36, H1, HT, t => { const x = lerp(XB, XT, t); return [x, yS(x)] }, t => { const x = lerp(XB, XT, t); return [x, -inner(x)] })
flight(stone, 36, H1, HT, t => { const x = lerp(XB, XT, t); return [x, inner(x)] }, t => { const x = lerp(XB, XT, t); return [x, yN(x)] })
// The middle terrace, with its stucco-panelled wall to the landing.
block(stone, [XT, yS(XT)], [XT, yN(XT)], [8, yN(8)], [8, -21.0], HT)
block(stone, [8, -18.4], [8, yN(8)], [XD, yN(XD)], [XD, yS(XD)], HT)
// The upper flights to the top landing.
flight(stone, 24, HT, H3, t => { const x = lerp(XD, XD1, t); return [x, yS(x)] }, t => { const x = lerp(XD, XD1, t); return [x, yN(x)] })
block(stone, [XD1, yS(XD1)], [XD1, yN(XD1)], [30.5, 9.6], [30.5, -7.0], H3, true)
// The two curved flights round the obelisk terrace's wall.
const armS = (t: number) => along(ARM_S_OUT, t), armSi = (t: number) => along(ARM_S_IN, t)
const armN = (t: number) => along(ARM_N_OUT, t), armNi = (t: number) => along(ARM_N_IN, t)
flight(stone, 36, H3, HTOP, armS, armSi, true)
flight(stone, 36, H3, HTOP, armNi, armN, true)

// ---------------------------------------------------------------- walls and parapets

// The obelisk terrace's wall: stucco panels between travertine piers, a
// cornice, and the balustrade along its top (a 2.5 m walk behind it).
const WALL: XY[] = [...[...ARM_S_IN].reverse(), ...ARM_N_IN.slice(1)]
strip(ochre, WALL, -2.5, () => HTOP - 0.8)
strip(trim, WALL, -2.7, () => HTOP, HTOP - 0.8)
strip(trim, WALL, -0.45, () => HTOP + 1.0, HTOP)
for (let t = 0.04; t < 1; t += 0.085) {
  const [x, y] = along(WALL, t), [x1, y1] = along(WALL, Math.min(1, t + 0.01))
  prism(trim, rect(x, y, 0.55, 0.55, Math.atan2(y1 - y, x1 - x)), 0, HTOP - 0.8, 0.06)
}
// The middle terrace's wall: stucco panels between piers, the balustrade.
for (let y = -12; y < 12; y += 4) quad(ochre, [-0.04, y + 0.6, H2 + 0.3], [-0.04, y + 3.4, H2 + 0.3], [-0.04, y + 3.4, HT - 0.6], [-0.04, y + 0.6, HT - 0.6], [-1, 0, 0])
prism(trim, rect(0.25, 0, 0.3, 12.4), HT - 0.5, HT + 1.0, 0.06)
for (const y of [-12.1, -6.3, 0, 6.3, 12.1]) prism(trim, rect(0.25, y, 0.45, 0.45), HT - 0.5, HT + 1.25, 0.08)

// Parapets with a coping along every outer edge and the dividers between
// the parallel flights, following each flight's slope, 1 m over the treads.
const hA = (x: number) => (x < XL1 ? Math.max(0, ((x - XA) / (XL1 - XA)) * H1) : H1) + 1.0
const hC = (x: number) => H1 + ((x - XB) / (XT - XB)) * (HT - H1) + 1.0
const hD = (x: number) => HT + ((x - XD) / (XD1 - XD)) * (H3 - HT) + 1.0
const pw = 0.55
strip(trim, line(XA + 0.6, XB, 12, x => yS(x)), pw, q => hA(q[0]), t => Math.max(0, t - 1.6))
strip(trim, line(XA + 0.6, XB, 12, x => yN(x)), -pw, q => hA(q[0]), t => Math.max(0, t - 1.6))
for (const y of [-4.5, 2.5]) strip(trim, line(XA + 0.6, XL1 - 0.5, 2, () => y), pw, q => hA(q[0]) - 0.1)
strip(trim, line(XB, XT, 6, x => yS(x)), pw, q => hC(q[0]), t => Math.max(0, t - 1.6))
strip(trim, line(XB, XT, 6, x => yN(x)), -pw, q => hC(q[0]), t => Math.max(0, t - 1.6))
strip(trim, line(XB, XT, 4, x => -inner(x)), -pw, q => hC(q[0]), t => Math.max(0, t - 1.6))
strip(trim, line(XB, XT, 4, x => inner(x)), pw, q => hC(q[0]), t => Math.max(0, t - 1.6))
strip(trim, [[XT, -21.0], [8, -21.0]], pw, () => HT + 1.0, t => Math.max(0, t - 1.6))
strip(trim, [[XT + 2, yN(XT + 2)], [10.5, 20.7]], -pw, () => HT + 1.0, t => Math.max(0, t - 1.6))
strip(trim, line(XD, XD1, 6, x => yS(x)), pw, q => hD(q[0]), t => Math.max(0, t - 1.6))
strip(trim, line(XD, XD1, 6, x => yN(x)), -pw, q => hD(q[0]), t => Math.max(0, t - 1.6))
strip(trim, [[XD + 0.3, -3.6], [XD1, -0.3]], pw / 2, q => hD(q[0]) - 0.1, t => Math.max(0, t - 1.6))
strip(trim, [[XD + 0.3, 4.85], [XD1, 4.05]], pw / 2, q => hD(q[0]) - 0.1, t => Math.max(0, t - 1.6))
const arm = (P: XY[]) => Array.from({ length: 9 }, (_, i) => along(P, i / 8))
strip(trim, arm(ARM_S_OUT), pw, (_, i) => H3 + (i / 8) * (HTOP - H3) + 1.0, t => Math.max(0, t - 1.6))
strip(trim, arm(ARM_N_OUT), -pw, (_, i) => H3 + (i / 8) * (HTOP - H3) + 1.0, t => Math.max(0, t - 1.6))
// ball finials at the foot of the parapets and dividers and on the first landing
for (const y of [yS(XA) + 0.5, -4.5, 2.5, yN(XA) - 0.5]) finial(XA + 0.6, y, 0.3)
for (const y of [-4.5, 2.5]) finial(XL1 - 0.5, y, H1)
for (const y of [-inner(XB) - 0.3, inner(XB) + 0.3]) finial(XB + 0.2, y, H1)

// ---------------------------------------------------------------- the Barcaccia

// Pietro Bernini's half-sunk boat in the piazza: its rim, the raised prow
// and stern, and the central basin.
{
  const ring = [...BARCACCIA, BARCACCIA[0]]
  strip(trim, ring, -0.45, q => ground(q[0], q[1]) - G0 + 0.5)
  for (const y of [2.6, -8.2]) prism(trim, rect(-49.6, y, 1.4, 0.8), 0, ground(-49.6, y) - G0 + 1.5, 0.25)
  const g = ground(-49.6, -2.7) - G0
  lathe(trim, -49.6, -2.7, [[0.5, 0], [0.4, g + 0.8], [1.1, g + 1.0], [1.0, g + 1.2], [0.01, g + 1.2]], 10)
}

// ---------------------------------------------------------------- write

const PARTS_OUT = [
  // Colours from photos 1 and 2, pulled to the palette's lightness: the
  // pale grey travertine of the flights, whiter copings and balustrades,
  // the walls' ochre stucco panels.
  { part: stone, material: { ...finish('travertine', 0xe4ddd0), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.3 : 0.7) } },
  { part: trim, material: { ...PALETTE.trim, floodlight: () => 0.8 } },
  { part: riser, material: { ...finish('travertine-riser', 0xc9c1b2), floodlight: () => 0.7 } },
  { part: ochre, material: { ...finish('ochre-stucco', 0xdcb985), floodlight: () => 0.8 } },
]
const triangles = PARTS_OUT.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb('Spanish Steps', PARTS_OUT, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 337.6, osm: 'way/134400816',
})
console.log(PARTS_OUT.map(({ part, material }) => `${material.name}: ${part.triangles}t`).join(', '))
console.log(`${triangles} triangles, ${glb.length} bytes; top ${HTOP.toFixed(2)} m`)
if (triangles > 6500) throw new Error(`triangle budget exceeded: ${triangles}`)
if (glb.length > 250 * 1024) throw new Error(`file budget exceeded: ${glb.length}`)
await Bun.write(new URL('../models/rome-spanish-steps.glb', import.meta.url).pathname, glb)
