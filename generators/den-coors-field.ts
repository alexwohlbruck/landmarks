/**
 * Coors Field, Denver (MLB, Colorado Rockies; opened 1995, HOK Sport) —
 * procedural, CC0-1.0, no textures.  bun generators/den-coors-field.ts
 * writes the low model and, from zoom 16 up, the detail model.
 *
 * Map frame: x across the park (first-base side +x), y from home plate
 * toward centre field, z up, metres. Bearing 4°: the home plate – second
 * base line in the USGS NAIP orthophoto. Anchor: the area centroid of the
 * stadium multipolygon (relation/4423251, outer way/25654485 less the field,
 * inner way/318760843).
 *
 * The stands only: grass, warning track, the bullpens' ground and the
 * centre-field garden (trees, rocks, water) are the map's. z = 0 is the
 * playing field (1578.9 m in the lidar).
 *
 * Elevation: 0. The field is sunk below 20th and Blake Streets, which stand
 * about 7.6 m above it; Wynkoop Street is 1 to 2 m above it, the viaduct side
 * 2 to 6.6 m. The map's Mapterhorn terrain already carries that pit, so the
 * walls run down to the field on every side. The map's ground covers the
 * first rows by up to 1 m here and there; they stand at their real height.
 *
 * How it is built: one line U, the front edge of the upper deck, is the plan
 * of the grandstand: straights and the arc of 40.5 m behind home plate,
 * measured in the lidar. Every tier is a closed solid swept along the aisle
 * lines that cross U, d metres outward from it:
 *   - lower bowl, from the field wall (OSM inner way) up to the main
 *     concourse at 7.7 m, level with Blake Street;
 *   - club deck, 10.4 to 14.4 m, dark glass behind; press box behind home
 *     plate, a glazed club in the right-field corner;
 *   - upper deck, 20.7 m at the rail, the walk at 24 m, then the long rake to
 *     33.3 m; its 20th row, one mile above the sea, is purple;
 *   - in right field two party decks (24 and 28.7 m) with bars and the glass
 *     Rooftop tower in place of the rake;
 *   - a pale canopy, 39.2 m at its front, on paired braced columns;
 *   - brick street walls to 22.3 and 24 m on the street grid, five towers of
 *     28 to 30.6 m, ramps, metal roofs and open wells behind them;
 *   - the rounded front at 20th and Blake: shaft with the clock under a steel
 *     hood (crown 32.7 m, flagpole 39.2 m), COORS / FIELD on two pergolas;
 *   - the First Base gate on Blake Street under a barrel roof of 34.3 m, its
 *     arched steel canopy, and the third-base gate building (35.2 m) on 20th;
 *   - the outfield: bleachers, the club deck over the bullpens, the green
 *     batter's eye wall, the Rockpile (14.6 to 25.3 m) on steel columns
 *     between two open stair towers, low buildings along Wynkoop Street;
 *   - the scoreboard cut to a mountain line, 39 m at its peak, its light tower
 *     to 55.6 m, and three light racks on the canopy, 53.6 m.
 * All plans and heights above are measured (USGS CO_DRCOG_2_2020).
 *
 * The detail model adds: seat rows (two or three real rows to a step) cut at
 * the aisles, stair wells, ribbon boards, the trusses and bracing of canopy,
 * racks and towers, window bars, stone courses with the crossed brick pattern,
 * awnings and steel eaves, the open joists, the clock's figures, the truss of
 * the First Base canopy, garage doors on Wynkoop Street, flagpoles over the
 * Rockpile, and the lettering that belongs to the park: COORS FIELD three
 * times (photos of 2015, 2022, 2023, 2025), HOME PLATE and FIRST BASE, ROCKIES
 * over the board, THE ROOFTOP, C-O-L-O-R-A-D-O on the stair heads and the
 * retired numbers 42, KSM, 17, 33 in right field (2 August 2022).
 *
 * Left out: all sponsor names (their plain frames stay), statues, street
 * trees, banners, the fountains in the garden (none could be seen in a usable
 * photo). No lettering in the seats: none is seen in the panoramas of 2012 and
 * 2022, the night views of February 2016 and April 2026 or the orthophoto.
 *
 * Evidence
 * - OSM: relation/4423251 (Q1129916) and its building:part ways.
 * - USGS lidar CO_DRCOG_2_2020 (plan and heights); USGS NAIP orthophoto
 *   (plan, home-plate line, roof colours); Mapterhorn terrain.
 * - Published: the 20th row of the upper deck is purple, 5,280 ft above the
 *   sea (Wikipedia, "Coors Field").
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   "Coors Field panorama 2022.jpg" and "Coors Field exterior 2022.jpg",
 *   Troutfarm27, CC BY-SA 4.0 (2 August 2022: the board, right field, the
 *   clock and rounded front); "Denver, Colorado (2025) - 118.jpg" and
 *   "- 119.jpg" (the same corner and the 20th Street wall, 2025); "Coors
 *   Field 1 2023-04-24.jpeg" (the gate on the viaduct side); "Coors Field
 *   (23305954114).jpg" and "Coors Field (23307824413).jpg", Paul Sableman,
 *   CC BY 2.0 (18 December 2015: Blake Street wall, First Base canopy);
 *   "Coors Field, Denver, Colorado, US.jpg" (First Base gate, 2007); "Coors
 *   field aerial 1.JPG", John Maushammer, CC BY-SA 3.0 (17 May 2007, before
 *   the right-field decks and the present board); "Coors Field one-mile
 *   elevation point.jpg" (the purple row); "Coors Field July 2015.jpg" and
 *   "Coors Field stitched panorama - June 10, 2012 - panoramio.jpg" (bowl);
 *   three views by Matt Boulton, CC BY-SA 2.0 (February 2016); "Colorado
 *   Rockies vs Los Angeles Dodgers (April 17, 2026) 04.jpg" and "08.jpg",
 *   SDudley, CC BY 4.0 (the newest views).
 * Estimated: the last rows of the upper deck, partly hidden from the lidar by
 * the canopy; the ground-floor openings; the third-base gate building's front
 * and the restaurant block's windows, seen in no usable photo; the Wynkoop
 * Street doors; the low building east of the Rockpile (about 11.6 m); the
 * steelwork behind the scoreboard.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { box, prism, quad, rayHit, triangulate, type XY } from './dc-nationals-park'

const add2 = (a: XY, b: XY, k = 1): XY => [a[0] + b[0] * k, a[1] + b[1] * k]
const sub2 = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]]
const len2 = (a: XY) => Math.hypot(a[0], a[1])
const mix = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** Left normal of a → b turned outward (away from the field; L runs left field → home → right field). */
const outN = (a: XY, b: XY): XY => { const e = sub2(b, a), l = len2(e); return [e[1] / l, -e[0] / l] }
const at3 = (p: XY, z: number): V3 => [p[0], p[1], z]

/** One aisle line of the stand: p on U, m the step outward per metre of d. */
type St = { p: XY; m: XY; dw: number; dB: number }
const on = (s: St, d: number): XY => add2(s.p, s.m, d)

type DZ = { d: number; z: number; part: Part }
/**
 * A closed solid swept along the aisle lines: `sec` gives its outline at one
 * line, each point carrying the finish of the edge to the next. Ends capped.
 */
function sweep(run: St[], sec: (s: St, i: number) => DZ[], cap: Part) {
  const S = run.map(sec), N = S[0].length
  const area = S[0].reduce((a, p, i) => { const q = S[0][(i + 1) % N]; return a + p.d * q.z - q.d * p.z }, 0)
  const sg = area > 0 ? 1 : -1
  // the normal of every face; where the stand bends gently the light runs round the bend
  const face = (i: number, k: number): V3 => {
    const a = S[i][k], b = S[i][(k + 1) % N], c = S[i + 1][(k + 1) % N], e = S[i + 1][k]
    const dd = b.d - a.d || c.d - e.d, dz = b.z - a.z || c.z - e.z, m = run[i].m
    const A = at3(on(run[i], a.d), a.z), B = at3(on(run[i], b.d), b.z), C = at3(on(run[i + 1], c.d), c.z), E = at3(on(run[i + 1], e.d), e.z), p = V(C, A, -1), q = V(E, B, -1)
    const g: V3 = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...g) || 1
    const s = g[0] * m[0] * dz * sg + g[1] * m[1] * dz * sg - g[2] * dd * sg < 0 ? -1 : 1
    return [(g[0] / l) * s, (g[1] / l) * s, (g[2] / l) * s]
  }
  const F = run.slice(0, -1).map((_, i) => S[0].map((_, k) => face(i, k)))
  const soft = (i: number, j: number, k: number): V3 => { const a = F[i][k], b = F[j]?.[k]; return b && a[0] * b[0] + a[1] * b[1] + a[2] * b[2] > 0.9 ? V(a, b) : a }
  for (let i = 0; i < run.length - 1; i++) for (let k = 0; k < N; k++) {
    const a = S[i][k], b = S[i][(k + 1) % N], c = S[i + 1][(k + 1) % N], e = S[i + 1][k]
    if (a.z === 0 && b.z === 0) continue // on the ground
    const n0 = soft(i, i - 1, k), n1 = soft(i, i + 1, k)
    quad(a.part, [at3(on(run[i], a.d), a.z), at3(on(run[i], b.d), b.z), at3(on(run[i + 1], c.d), c.z), at3(on(run[i + 1], e.d), e.z)], F[i][k], [n0, n0, n1, n1])
  }
  for (const end of [0, run.length - 1]) {
    const s = run[end], pts = S[end].map((p) => [p.d, p.z] as XY)
    const t = sub2(run[end ? end - 1 : 1].p, s.p)
    for (const [i, j, k] of triangulate(pts)) quad(cap, [i, j, k, k].map((q) => at3(on(s, pts[q][0]), pts[q][1])), [-t[0], -t[1], 0])
  }
}

/** A horizontal slab of any plan with all its faces. */
function slab(poly: XY[], z0: number, z1: number, side: Part, top: Part = side, under: Part = side) {
  prism(poly, z0, z1, side, top)
  const ccw = poly.reduce((a, p, i) => { const q = poly[(i + 1) % poly.length]; return a + p[0] * q[1] - q[0] * p[1] }, 0) > 0 ? poly : [...poly].reverse()
  for (const [i, j, k] of triangulate(ccw)) under.tri(at3(ccw[i], z0), at3(ccw[k], z0), at3(ccw[j], z0))
}
const V = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
/**
 * A thin closed box whose corners share one normal each: a third of the bytes
 * of a flat-shaded box, and on members under a metre nobody sees the difference.
 * `ends` false leaves out the two end faces, for members whose ends sit inside others.
 */
function rod(p: Part, c: V3, ax: [V3, V3, V3], h: [number, number, number], ends = true) {
  const F = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]
  // the longest axis carries no normal, so long faces stay evenly lit
  const long = h.indexOf(Math.max(...h)), pt = (s: number[]): V3 => V(V(V(c, ax[0], s[0] * h[0]), ax[1], s[1] * h[1]), ax[2], s[2] * h[2])
  const nm = (s: number[]): V3 => V(V(V([0, 0, 0], ax[0], s[0] * (long === 0 ? 0.15 : 1)), ax[1], s[1] * (long === 1 ? 0.15 : 1)), ax[2], s[2] * (long === 2 ? 0.15 : 1))
  if (!ends && h.every((v, i) => i === long || v <= 0.16)) { // thin braces and rails are three-sided
    const i = (long + 1) % 3, j = (long + 2) % 3, C = [[0, 1.15], [-1.1, -0.75], [1.1, -0.75]]
    for (let k = 0; k < 3; k++) {
      const [a, b] = [C[k], C[(k + 1) % 3]], S = (c: number[], l: number) => { const s = [0, 0, 0]; s[i] = c[0]; s[j] = c[1]; s[long] = l; return s }, m = S([a[0] + b[0], a[1] + b[1]], 0)
      const N = (s: number[]) => V(V(V([0, 0, 0], ax[0], long ? s[0] : 0), ax[1], long === 1 ? 0 : s[1]), ax[2], long === 2 ? 0 : s[2]), q = [S(a, -1), S(a, 1), S(b, 1), S(b, -1)]
      quad(p, q.map(pt), N(m), q.map(N))
    }
    return
  }
  for (const f of F) {
    const k = f.findIndex((v) => v !== 0)
    if (!ends && k === long) continue
    const i = (k + 1) % 3, j = (k + 2) % 3
    const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const s = [0, 0, 0]; s[k] = f[k]; s[i] = a; s[j] = b; return s })
    quad(p, C.map(pt), V(V(V([0, 0, 0], ax[0], f[0]), ax[1], f[1]), ax[2], f[2]), C.map(nm))
  }
}
/** A closed block: flat-shaded when it is large, with shared corners when it is a thin trim. */
const block = (p: Part, c: V3, ax: [V3, V3, V3], h: [number, number, number]) => { if (Math.min(...h) < 0.27) rod(p, c, ax, h); else box(p, c, ax, h, true) }
/** A square bar between two points, w wide (across) and h high, closed. */
function bar(p: Part, a: V3, b: V3, w: number, h = w, side: V3 = [0, 0, 1], ends = true) {
  const e = V(b, a, -1), l = Math.hypot(...e), t: V3 = [e[0] / l, e[1] / l, e[2] / l]
  let x: V3 = [t[1] * side[2] - t[2] * side[1], t[2] * side[0] - t[0] * side[2], t[0] * side[1] - t[1] * side[0]]
  const xl = Math.hypot(...x)
  if (!(xl > 1e-6)) throw new Error(`bar: side parallel or no length ${a} ${b}`)
  x = [x[0] / xl, x[1] / xl, x[2] / xl]
  const y: V3 = [x[1] * t[2] - x[2] * t[1], x[2] * t[0] - x[0] * t[2], x[0] * t[1] - x[1] * t[0]]
  rod(p, V(V([0, 0, 0], a, 0.5), b, 0.5), [t, x, y], [l / 2, w / 2, h / 2], ends)
}
const post = (p: Part, a: XY, z0: number, z1: number, w: number, dir: XY, h = w, ends = false) =>
  rod(p, [a[0], a[1], (z0 + z1) / 2], [[dir[0], dir[1], 0], [-dir[1], dir[0], 0], [0, 0, 1]], [w / 2, h / 2, (z1 - z0) / 2], ends)

/** A block standing out of a wall: `ax[1]` points out of it, the face inside the wall is left out, and the corners share a normal. */
function relief(p: Part, c: V3, ax: [V3, V3, V3], h: [number, number, number]) {
  const P = (u: number, v: number, w: number) => V(V(V(c, ax[0], u * h[0]), ax[1], v * h[1]), ax[2], w * h[2]), O: V3 = [0, 0, 0], side = (u: number, w: number) => V(V(O, ax[0], u), ax[2], w)
  const Q = (a: number[][], n: V3) => quad(p, a.map(([u, v, w]) => P(u, v, w)), n, a.map(([u, v, w]) => (v > 0 ? ax[1] : side(u, w))))
  Q([[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]], ax[1])
  for (const s of [-1, 1]) { Q([[s, -1, -1], [s, 1, -1], [s, 1, 1], [s, -1, 1]], V(O, ax[0], s)); Q([[-1, -1, s], [1, -1, s], [1, 1, s], [-1, 1, s]], V(O, ax[2], s)) }
}

type Hole = { u0: number; u1: number; z0: number; z1: number; arch?: boolean; plain?: boolean }
/**
 * A street wall from p to q (outside on `n`), its openings cut through and
 * set back 0.9 m to dark glass; round heads are real semicircles.
 */
function wall(P: Parts, p: XY, q: XY, n: XY, z0: number, z1: number, holes: Hole[], detail: boolean, skin: Part = P.brick) {
  const L = len2(sub2(q, p)), e: XY = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], N3: V3 = [n[0], n[1], 0]
  const W = (u: number, z: number, o = 0): V3 => [p[0] + e[0] * u + n[0] * o, p[1] + e[1] * u + n[1] * o, z]
  const face = (part: Part, u0: number, u1: number, a: number, b: number, o = 0) => { if (u1 - u0 > 1e-4 && b - a > 1e-4) quad(part, [W(u0, a, o), W(u1, a, o), W(u1, b, o), W(u0, b, o)], N3) }
  const R = -0.8
  const f = holes[0], row = holes.length > 1 && holes.every((h) => h.z0 === f.z0 && h.z1 === f.z1)
  if (row) { face(skin, 0, L, z0, f.z0); face(skin, 0, L, f.z1, z1) } // one strip under and one over a row of openings
  const y0 = row ? f.z0 : z0, y1 = row ? f.z1 : z1
  let u = 0
  for (const h of [...holes].sort((a, b) => a.u0 - b.u0)) {
    face(skin, u, h.u0, y0, y1)
    if (!row) { face(skin, h.u0, h.u1, z0, h.z0); face(skin, h.u0, h.u1, h.z1, z1) }
    const w = h.u1 - h.u0, zs = h.arch ? h.z1 - w / 2 : h.z1
    // reveals and the glass behind
    quad(skin, [W(h.u0, h.z0), W(h.u0, zs), W(h.u0, zs, R), W(h.u0, h.z0, R)], [e[0], e[1], 0])
    quad(skin, [W(h.u1, h.z0), W(h.u1, zs), W(h.u1, zs, R), W(h.u1, h.z0, R)], [-e[0], -e[1], 0])
    quad(P.stone, [W(h.u0, h.z0), W(h.u1, h.z0), W(h.u1, h.z0, R), W(h.u0, h.z0, R)], [0, 0, 1])
    face(P.window, h.u0, h.u1, h.z0, h.z1, R) // full height: the spandrels cover its corners
    if (h.arch) {
      const M = detail ? 10 : 4, c = (h.u0 + h.u1) / 2, r = w / 2, a = (i: number): XY => [c - r * Math.cos((Math.PI * i) / M), zs + r * Math.sin((Math.PI * i) / M)]
      for (let i = 0; i < M; i++) {
        const A = a(i), B = a(i + 1), corner = i < M / 2 ? h.u0 : h.u1
        quad(skin, [W(corner, h.z1), W(A[0], A[1]), W(B[0], B[1]), W(B[0], B[1])], N3)
        quad(skin, [W(A[0], A[1]), W(B[0], B[1]), W(B[0], B[1], R), W(A[0], A[1], R)], [e[0] * (c - (A[0] + B[0]) / 2), e[1] * (c - (A[0] + B[0]) / 2), -1])
      }
      // the two triangles between the crown and the wall above
      quad(skin, [W(h.u0, h.z1), W(c, h.z1), W(c, h.z1), W(h.u0, h.z1)], N3)
    } else quad(skin, [W(h.u0, h.z1), W(h.u1, h.z1), W(h.u1, h.z1, R), W(h.u0, h.z1, R)], [0, 0, -1])
    if (detail && !h.plain) {
      const mid = (h.u0 + h.u1) / 2, hh = h.z1 - h.z0
      const B = (u0: number, u1: number, a: number, b: number, d = 0.55) => rod(P.green, W((u0 + u1) / 2, (a + b) / 2, R + d / 2 - 0.02), [[e[0], e[1], 0], N3, [0, 0, 1]], [(u1 - u0) / 2, d / 2, (b - a) / 2], false)
      if (w > 5.5) B(mid - 0.22, mid + 0.22, h.z0, h.z1 - 0.02)
      const floors = h.arch ? [0.36, 0.72] : hh > 15 ? [0.28, 0.52, 0.76] : [0.5]
      for (const f of floors) if (h.z0 + hh * f < zs) B(h.u0 + 0.01, h.u1 - 0.01, h.z0 + hh * f - 0.16, h.z0 + hh * f + 0.16, 0.3)
    }
    u = h.u1
  }
  face(skin, u, L, y0, y1)
}

/** One step of seats: front, sloping top and its two ends; the corners are shared, the top stays evenly lit. */
function seat(p: Part, f0: V3, f1: V3, u0: V3, u1: V3, k0: V3, k1: V3, front: V3) {
  const up: V3 = [0, 0, 1], e = V(f1, f0, -1)
  // each end faces away along the row; its share in the corner normal keeps its winding right
  const end = (f: V3, k: V3, s: number): V3 => { const l = Math.hypot(k[0] - f[0], k[1] - f[1]), g: V3 = [(k[1] - f[1]) / l, -(k[0] - f[0]) / l, 0], t = (g[0] * e[0] + g[1] * e[1]) * s < 0 ? -1 : 1; return [g[0] * t, g[1] * t, 0] }
  const lf = Math.hypot(...front), F: V3 = [front[0] / lf, front[1] / lf, 0], g0 = end(f0, k0, -1), g1 = end(f1, k1, 1), c = (g: V3) => Math.max(0.3, 0.3 - g[0] * F[0] - g[1] * F[1])
  const n0 = V(F, g0, c(g0)), n1 = V(F, g1, c(g1))
  quad(p, [f0, f1, u1, u0], front, [n0, n1, up, up]); quad(p, [u0, u1, k1, k0], up, [up, up, up, up])
  quad(p, [f0, u0, k0, k0], g0, [n0, up, up, up]); quad(p, [f1, u1, k1, k1], g1, [n1, up, up, up])
}

/** Takes a sign's strokes: faces toward the reader go to `front`, sides and back to `side`. */
class TwoTone extends Part {
  constructor(private front: Part, private side: Part, private n: V3) { super() }
  override tri(a: V3, b: V3, c: V3, ua?: number[], ub?: number[], uc?: number[], ns?: V3[]) {
    const p = V(b, a, -1), q = V(c, a, -1), g: V3 = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]
    ;(g[0] * this.n[0] + g[1] * this.n[1] + g[2] * this.n[2] > 0.9 * Math.hypot(...g) ? this.front : this.side).tri(a, b, c, ua, ub, uc, ns)
  }
}

/** A free-standing wall along a line, 0.5 m thick, closed. */
function fence(p: Part, pts: XY[], z0: number, z1: number, t = 0.5) {
  for (let i = 0; i < pts.length - 1; i++) { const n = outN(pts[i], pts[i + 1]); slab([pts[i], pts[i + 1], add2(pts[i + 1], n, t), add2(pts[i], n, t)], z0, z1, p) }
}

type Parts = { brick: Part; stone: Part; roof: Part; green: Part; window: Part; lamp: Part; purple: Part }

// ---------------------------------------------------------------------------
// Plan, measured (lidar 2020): U is the front edge of the upper deck, the line
// every tier runs parallel to; d is the distance outward from it.
const K1: XY = [-98.26, 18.53], K2: XY = [-75.6, -21.6], K3: XY = [93.1, 7.9], K4: XY = [91.05, 36.1], K5: XY = [12.7, 103.9]
/** The bend behind home plate, radius 40.5 m. */
const ARC: XY[] = [[-42, -63.7], [-38, -68.2], [-32.5, -72.9], [-26, -76.7], [-19, -80], [-12, -81.7], [-5, -82.2], [2, -81.5], [9, -79.3], [16, -75.8], [22.5, -71.9], [28, -67.1]]
/** The left-field end of the stand is cut along the street grid, not square to the deck. */
const E1: XY = [-0.667, -0.745]
/** Right field: along the stand toward the corner, and outward from it. */
const RT: XY = [0.7558, -0.6548], RN: XY = [0.6548, 0.7558]
const rf = (t: number, d: number): XY => add2(add2(K5, RT, t), RN, d)
/** Field ring: OSM inner way/318760843. */
const FIELD: XY[] = [[44.7, 64.0], [70.3, 42.3], [71.4, 33.7], [56.7, 19.3], [56.7, 17.1], [44.4, -3.5], [41.3, -8.0], [27.8, -23.4], [30.3, -25.5], [10.4, -48.4], [5.0, -43.9], [0.6, -47.5], [-4.0, -49.1], [-7.6, -49.2], [-11.1, -48.4], [-14.4, -46.8], [-17.3, -44.2], [-22.5, -48.5], [-42.1, -24.1], [-39.5, -21.9], [-52.4, -6.1], [-70.9, 26.9], [-81.5, 37.8], [-78.9, 40.9], [-94.5, 54.0], [-91.2, 57.8], [-75.7, 44.6], [-38.2, 88.1], [-16.7, 89.7], [-17.4, 98.8], [-14.3, 99.0], [-15.3, 111.6], [6.9, 113.3], [13.8, 107.7], [11.5, 105.2], [50.9, 71.2]]

const SLOPE = 0.215 // the lower bowl, all round (lidar)
const WALK = 7.7 // main concourse, level with Blake Street
const T = 24 // upper concourse and the terraces on the street side
const bowlZ = (s: St, d: number) => Math.min(WALK, Math.max(0.5, WALK - (s.dB - d) * SLOPE))

/** Aisle lines round the bowl; the low model keeps the corners and a few between. */
function stations(detail: boolean) {
  const arc = detail ? ARC : [0, 1, 3, 5, 7, 9, 11].map((i) => ARC[i])
  const D = (a: number, b: number) => (detail ? a : b)
  const legs: [XY, number][] = [[K1, D(5, 1)], [K2, D(6, 1)], ...arc.slice(0, -1).map((p): [XY, number] => [p, 1]), [arc[arc.length - 1], D(11, 2)], [K3, D(3, 1)], [K4, D(9, 1)], [K5, 0]]
  const pts: XY[] = []
  legs.forEach(([p, n], k) => { pts.push(p); for (let i = 1; i < n; i++) pts.push(mix(p, legs[k + 1][0], i / n)) })
  const out: St[] = pts.map((p, i) => {
    let m: XY
    if (i === 0) { const n = outN(p, pts[1]), k = E1[0] * n[0] + E1[1] * n[1]; m = [E1[0] / k, E1[1] / k] }
    else if (i === pts.length - 1) m = outN(pts[i - 1], p)
    else {
      const a = outN(pts[i - 1], p), b = outN(p, pts[i + 1]), s: XY = [a[0] + b[0], a[1] + b[1]], l = len2(s), k = (a[0] * s[0] + a[1] * s[1]) / l
      m = [s[0] / l / k, s[1] / l / k]
    }
    return { p, m, dw: 0, dB: 8.3 }
  })
  const at = (o: XY) => pts.indexOf(o)
  // on a straight the aisles fan evenly between its two corner lines
  const fan = (a: XY, b: XY) => {
    const i = at(a), j = at(b), F = 30, A = add2(a, out[i].m, -F), B = add2(b, out[j].m, -F)
    for (let k = i + 1; k < j; k++) { const t = len2(sub2(pts[k], a)) / len2(sub2(b, a)), q = mix(A, B, t); out[k].m = [(pts[k][0] - q[0]) / F, (pts[k][1] - q[1]) / F] }
  }
  fan(K1, K2); fan(K2, arc[0]); fan(arc[arc.length - 1], K3); fan(K3, K4)
  const i4 = at(K4)
  for (let k = i4 + 1; k < out.length; k++) out[k].m = RN
  for (const s of out.slice(0, i4 + 1)) {
    const l = len2(s.m), hit = rayHit(FIELD, add2(s.p, s.m, 3 / l), [-s.m[0] / l, -s.m[1] / l])
    s.dw = -(hit - 3) / l
    // toward the right-field corner the bowl climbs earlier (lidar)
    s.dB = s.p[0] < 68 ? 8.3 : s.p[1] < 7.8 ? lerp(8.3, 2.4, (s.p[0] - 68) / 25) : lerp(2.4, -0.6, (s.p[1] - 7.9) / 28.2)
  }
  return { all: out, i3: at(K3), i4, pA: at(ARC[3]), pB: at(ARC[9]) }
}

type S = ReturnType<typeof stations>
function build(detail: boolean) {
  const P: Parts = { brick: new Part(), stone: new Part(), roof: new Part(), green: new Part(), window: new Part(), lamp: new Part(), purple: new Part() }
  const { brick, stone, roof, green, window, purple } = P
  const s = stations(detail), { all, i3, i4, pA, pB } = s
  const deck = detail ? stone : green // the low model paints a whole tier in its seats
  const bowl = all.slice(0, i4 + 1), right = all.slice(i4)

  // ---- lower bowl: concrete steps from the field wall to the main concourse ----
  sweep(bowl, (q) => {
    const zf = bowlZ(q, q.dw), b = Math.max(q.dw + 1, q.dB - (WALK - zf) / SLOPE)
    return [
      { d: q.dw + 0.35, z: 0, part: green }, { d: q.dw + 0.35, z: zf, part: deck }, { d: b, z: zf, part: deck },
      { d: q.dB, z: WALK, part: stone }, { d: 8.8, z: WALK, part: stone }, { d: 8.8, z: 0, part: stone },
    ]
  }, green)
  sweep(bowl, (q) => { const z = bowlZ(q, q.dw) + 0.75; return [{ d: q.dw, z: 0, part: green }, { d: q.dw, z, part: green }, { d: q.dw + 0.35, z, part: green }, { d: q.dw + 0.35, z: 0, part: green }] }, green)

  // ---- club deck, 10.4 m at its rail; press box behind home plate; glazed club in the corner ----
  const club = (d0: number) => (): DZ[] => detail ? [
    { d: d0, z: 9.3, part: green }, { d: d0, z: 10.9, part: green }, { d: d0 + 0.3, z: 10.9, part: green }, { d: d0 + 0.3, z: 10.4, part: deck },
    { d: 7.2, z: 14.4, part: stone }, { d: 8.8, z: 14.5, part: stone }, { d: 8.8, z: 13.3, part: stone }, { d: d0 + 1.4, z: 9.3, part: stone },
  ] : [{ d: d0, z: 9.3, part: green }, { d: d0, z: 10.8, part: green }, { d: 8.8, z: 14.6, part: stone }, { d: 8.8, z: 13.3, part: stone }, { d: d0 + 1.4, z: 9.3, part: stone }]
  sweep(all.slice(0, pA + 1), club(-5), stone); sweep(all.slice(pB, i3 + 1), club(-5), stone); sweep(right, club(-0.4), stone)
  const flat = (run: St[], d0: number, d1: number, z0: number, z1: number, p: Part, cap = p) => sweep(run, () => [{ d: d0, z: z0, part: p }, { d: d0, z: z1, part: p }, { d: d1, z: z1, part: p }, { d: d1, z: z0, part: p }], cap)
  const press = all.slice(pA, pB + 1), corner = all.slice(i3, i4 + 1)
  // press box: two glass storeys between pale bands
  flat(press, 0.9, 8.86, 9.5, 19.5, window, stone)
  for (const [a, b, d, p] of [[9.1, 10.4, 0.2, stone], [13, 14.5, 0.1, green], [18.4, 19.45, 0.3, stone]] as [number, number, number, Part][]) flat(press, d, 1.2, a, b, p, stone)
  // corner club: a board under a pale band, a tall glass front above
  flat(corner, 0.7, 8.86, 7.75, 19.5, window, stone)
  flat(corner, -0.9, 0.9, 8.4, 11.4, detail ? green : window, stone); flat(corner, -0.5, 1, 11.4, 12.9, stone); flat(corner, 0.1, 1, 18.4, 19.45, stone)
  if (detail) {
    flat(corner, -1.02, -0.8, 8.8, 11, window, stone); flat(corner, 0.45, 0.7, 15.6, 15.85, green)
    for (const [run, zs, d, ks] of [[press, [[10.3, 13.1], [14.4, 18.5]], 0.72, [0.02, 0.25, 0.5, 0.75]], [corner, [[12.8, 18.5]], 0.5, [0.01, 0.2, 0.4, 0.6, 0.8]]] as [St[], [number, number][], number, number[]][])
      for (let i = 0; i < run.length - 1; i++) { const e = sub2(run[i + 1].p, run[i].p), l = len2(e); for (const k of ks) for (const [a, b] of zs) post(green, mix(on(run[i], d), on(run[i + 1], d), k), a, b, 0.2, [e[0] / l, e[1] / l], 0.35) }
  }
  // concourse walls behind the tiers
  const back = (run: St[], z0: number, z1: number, part: Part) => {
    for (let i = 0; i < run.length - 1; i++) quad(part, [at3(on(run[i], 8.8), z0), at3(on(run[i + 1], 8.8), z0), at3(on(run[i + 1], 8.8), z1), at3(on(run[i], 8.8), z1)], [-run[i].m[0], -run[i].m[1], 0])
  }
  for (const run of [all.slice(0, pA + 1), all.slice(pB, i3 + 1)]) { back(run, WALK, 13.3, brick); back(run, 14.5, 22.9, window) }
  back(right, WALK, 13.3, window); back(right, 14.5, 22.9, window); back(press, WALK, 9.5, brick); back(press, 19.5, 22.9, brick); back(corner, 19.5, 22.9, brick)

  // ---- upper deck: a few rows, the walk at 24 m, then the long rake ----------
  sweep(all, () => detail ? [
    { d: 0, z: 19.4, part: green }, { d: 0, z: 21.2, part: green }, { d: 0.3, z: 21.2, part: green }, { d: 0.3, z: 20.7, part: deck }, { d: 4.8, z: 23.5, part: stone }, { d: 4.8, z: T, part: stone },
    { d: 8.8, z: T, part: stone }, { d: 8.8, z: 22.9, part: stone }, { d: 5.4, z: 22.9, part: stone }, { d: 1.2, z: 19.4, part: stone },
  ] : [{ d: 0, z: 19.4, part: green }, { d: 0, z: 21, part: green }, { d: 4.8, z: T, part: stone }, { d: 8.8, z: T, part: stone }, { d: 8.8, z: 22.9, part: stone }, { d: 5.4, z: 22.9, part: stone }, { d: 1.2, z: 19.4, part: stone }], stone)
  const rz = (d: number) => 26 + (d - 8.8) * 0.615 // the 20th row of the deck stands 5,280 ft above the sea
  sweep(bowl, () => detail ? [
    { d: 8.8, z: T - 0.05, part: stone }, { d: 8.8, z: 26, part: deck }, { d: 20.8, z: rz(20.8), part: stone }, { d: 21.1, z: rz(20.8), part: stone }, { d: 21.1, z: rz(20.8) - 1.1, part: stone }, { d: 14.2, z: 28.1, part: brick }, { d: 14.2, z: T - 0.05, part: brick },
  ] : [
    { d: 8.8, z: T - 0.05, part: stone }, { d: 8.8, z: 26, part: green }, { d: 15.6, z: rz(15.6), part: purple }, { d: 16.7, z: rz(16.7), part: green }, { d: 21.1, z: rz(20.8), part: stone }, { d: 21.1, z: rz(20.8) - 1.1, part: stone }, { d: 14.2, z: 28.1, part: brick }, { d: 14.2, z: T - 0.05, part: brick },
  ], brick)

  // ---- canopy: pale metal, 39.2 m at the front, falling to a gutter ------------
  sweep(all, () => [{ d: 13.8, z: 38.3, part: green }, { d: 13.8, z: 39.2, part: roof }, { d: 23.6, z: 37.9, part: green }, { d: 23.6, z: 37.1, part: green }], green)
  frames(P, all, detail)
  if (detail) seating(P, s, rz)

  rightField(P, detail)
  shell(P, all, detail)
  rotunda(P, detail)
  gates(P, detail)
  outfield(P, all, i4, detail)
  board(P, detail)
  lights(P, detail)
  if (!detail) P.stone.take(P.roof) // the low model's six materials: the two pale tones share one
  return P
}

/** Column pairs under the canopy, cross-braced, with raking arms and the truss that joins them. */
function frames(P: Parts, all: St[], detail: boolean) {
  const { green } = P, D = 22.3
  const pts = all.map((q) => on(q, D)), cum = [0]
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + len2(sub2(pts[i], pts[i - 1])))
  const L = cum[cum.length - 1], n = Math.round(L / (detail ? 13.2 : 30)), step = (L - 4) / n
  const where = (l: number): [XY, XY] => { let i = 1; while (i < pts.length - 1 && cum[i] < l) i++; return [mix(pts[i - 1], pts[i], (l - cum[i - 1]) / (cum[i] - cum[i - 1])), outN(pts[i - 1], pts[i])] }
  for (let k = 0; k <= n; k++) {
    const c = 2 + k * step, legs = (detail ? [-1.3, 1.3] : [0]).map((o) => where(c + o))
    for (const [p, m] of legs) {
      post(green, p, T - 0.1, 37.4, detail ? 0.55 : 0.8, m, undefined, detail)
      bar(green, at3(add2(p, m, 0.1), 34.6), at3(add2(p, m, -7.8), 38.4), detail ? 0.3 : 0.45, 0.4, [0, 0, 1], false)
    }
    if (!detail) continue
    for (const [a, b] of [[24.3, 28.4], [28.4, 24.3], [28.5, 32.8], [32.8, 28.5]]) bar(green, at3(legs[0][0], a), at3(legs[1][0], b), 0.22, 0.22, [0, 0, 1], false)
    for (const z of [28.45]) bar(green, at3(legs[0][0], z), at3(legs[1][0], z), 0.3, 0.3, [0, 0, 1], false)
    if (k < n) { // truss between the pairs, over the back rail
      const M = 4, a = where(c + 1.3)[0], b = where(c + step - 1.3)[0], X = (i: number, z: number) => at3(mix(a, b, i / M), z)
      bar(green, X(0, 34.6), X(M, 34.6), 0.3, 0.35, [0, 0, 1], false)
      for (let i = 0; i < M; i++) bar(green, X(i, i % 2 ? 37.3 : 34.6), X(i + 1, i % 2 ? 34.6 : 37.3), 0.2, 0.2, [0, 0, 1], false)
    }
  }
}

/** A hand rail: two bars on posts. */
function rail(P: Parts, a: XY, b: XY, z: number, n: number) {
  const e = sub2(b, a), l = len2(e), t: XY = [e[0] / l, e[1] / l]
  for (const h of [0.55, 1.05]) bar(P.green, at3(a, z + h), at3(b, z + h), 0.1, 0.1, [0, 0, 1], false)
  n = Math.max(1, Math.round(n * 0.6))
  for (let i = 0; i <= n; i++) post(P.green, mix(a, b, i / n), z - 0.04, z + 1.05, 0.09, t)
}

/** Seats: two rows to a step, green wedges on the concrete, cut at the aisles; the purple mile-high row; stair wells; boards. */
function seating(P: Parts, s: S, rz: (d: number) => number) {
  const { stone, green, window, purple } = P, { all, i3, i4, pA, pB } = s
  type Z = (q: St, d: number) => number
  const wedge = (part: Part, a: St, b: St, d0: number, dep: number, h: number, z: Z, t0 = 0, t1 = 1) => {
    const A = on(a, d0), B = on(b, d0), L = len2(sub2(B, A)), g = 0.5 / L
    const s0 = Math.max(t0, g), s1 = Math.min(t1, 1 - g)
    if ((s1 - s0) * L < 1.2) return
    const A2 = on(a, d0 + dep), B2 = on(b, d0 + dep), F = [mix(A, B, s0), mix(A, B, s1)], K = [mix(A2, B2, s0), mix(A2, B2, s1)]
    const zz = (d: number, t: number) => lerp(z(a, d), z(b, d), t)
    const f0 = at3(F[0], zz(d0, s0) - 0.2), f1 = at3(F[1], zz(d0, s1) - 0.2), u0 = at3(F[0], zz(d0, s0) + h), u1 = at3(F[1], zz(d0, s1) + h), k0 = at3(K[0], zz(d0 + dep, s0) - 0.06), k1 = at3(K[1], zz(d0 + dep, s1) - 0.06)
    seat(part, f0, f1, u0, u1, k0, k1, [-a.m[0], -a.m[1], 0])
  }
  // lower bowl, cut off where the field wall crosses the rows
  for (let i = 0; i < i4; i++) {
    const a = all[i], b = all[i + 1], lim = (q: St) => q.dw + 0.7
    for (let k = 0; k < 26; k++) {
      const d0 = Math.min(a.dB, b.dB) - 2.25 - k * 2.55
      if (d0 < lim(a) && d0 < lim(b)) break
      let t0 = 0, t1 = 1
      const x = (d0 - lim(a)) / (lim(b) - lim(a))
      if (d0 < lim(a)) t0 = Math.min(1, x + 0.02)
      if (d0 < lim(b)) t1 = Math.max(0, x - 0.02)
      wedge(green, a, b, d0, 2.12, 0.5, bowlZ, t0, t1)
    }
  }
  const rows = (run: St[], from: number, to: number, pitch: number, dep: number, h: number, z: Z, part = green) => { for (let i = 0; i < run.length - 1; i++) for (let d = from; d + dep < to; d += pitch) wedge(part, run[i], run[i + 1], d, dep, h, z) }
  const cz = (d0: number): Z => (_, d) => 10.4 + ((d - d0 - 0.3) * 4) / (6.9 - d0)
  rows(all.slice(0, pA + 1), -4.1, 7.3, 2.25, 1.9, 0.66, cz(-5)); rows(all.slice(pB, i3 + 1), -4.1, 7.3, 2.25, 1.9, 0.66, cz(-5)); rows(all.slice(i4), 0.6, 7.4, 2.2, 1.85, 0.72, cz(-0.4))
  rows(all, 0.9, 4.95, 2, 1.7, 0.75, (_, d) => 20.7 + (d - 0.3) * 0.622)
  const bowl = all.slice(0, i4 + 1), top: Z = (_, d) => rz(d)
  rows(bowl, 9.3, 15.9, 2.17, 1.75, 0.85, top); rows(bowl, 15.95, 17.1, 9, 0.75, 0.5, top, purple); rows(bowl, 17.1, 20.95, 1.8, 1.4, 0.85, top)
  // stair wells from the walk at 24 m: concrete cheeks and a dark door
  for (let i = 0; i < i4; i += 2) {
    const A = on(all[i], 8.8), B = on(all[i + 1], 8.8), e = sub2(B, A), l = len2(e), t: XY = [e[0] / l, e[1] / l], n = outN(A, B), c = mix(A, B, 0.5)
    const ax: [V3, V3, V3] = [[t[0], t[1], 0], [n[0], n[1], 0], [0, 0, 1]], m = add2(c, n, -0.35), f = add2(c, n, -0.75)
    box(stone, [m[0], m[1], 25.3], ax, [1.5, 0.4, 1.35]); box(window, [f[0], f[1], 25.05], ax, [0.85, 0.08, 1.05])
  }
  for (let i = 0; i < i4; i++) bar(green, at3(on(all[i], 20.95), 34.4), at3(on(all[i + 1], 20.95), 34.4), 0.12, 0.12, [0, 0, 1], false)
  all.slice(0, i4 + 1).forEach((q) => post(green, on(q, 20.95), 33.3, 34.4, 0.12, [1, 0]))
  // ribbon boards on the deck fronts (photos 2018, 2022)
  const ribbon = (run: St[], d: number, z0: number, z1: number) => sweep(run, () => [{ d: d - 0.14, z: z0, part: window }, { d: d - 0.14, z: z1, part: window }, { d: d + 0.05, z: z1, part: green }, { d: d + 0.05, z: z0, part: green }], stone)
  ribbon(all.slice(2, pA), -5, 9.5, 10.7); ribbon(all.slice(pB + 1, i3), -5, 9.5, 10.7); ribbon(all.slice(i4 + 4), 0, 19.6, 21)
  // columns between the club deck and the one above
  all.forEach((q, i) => { if (i % 2 && (i < pA || (i > pB && i < i3) || (i > i4 && i < all.length - 1))) post(green, on(q, 6.4), 14, 23.1, 0.45, [1, 0]) })
  // C O L O R A D O on the stair heads of the right-field club deck (photo 2 Aug 2022)
  const R = all.slice(i4)
  ;[...'COLORADO'].forEach((ch, k) => {
    const c = on(R[8 - k], 1.9), ax: [V3, V3, V3] = [[RT[0], RT[1], 0], [RN[0], RN[1], 0], [0, 0, 1]]
    box(purple, [c[0], c[1], 11.7], ax, [0.62, 0.3, 1.05])
    strokes(stone, GLYPH[ch][1], { width: 0.17, depth: 0.08, place: (u, v, w) => at3(add2(add2(c, RT, (u / GLYPH[ch][0]) * 0.66 - 0.33), RN, -0.29 - w), 11.4 + v * 0.95) })
  })
  // retired numbers on the same front
  ;['42', 'KSM', '17', '33'].forEach((txt, i) => {
    const X = (u: number, v: number, w: number): V3 => at3(rf(2.6 + i * 2.5 + u, -0.4 - w), 10.05 + v), M = 10, r = 0.85, q = (j: number, w: number) => X(r * Math.cos((2 * Math.PI * j) / M), r * Math.sin((2 * Math.PI * j) / M), w)
    for (let j = 0; j < M; j++) {
      const a = (2 * Math.PI * (j + 0.5)) / M
      quad(stone, [X(0, 0, 0.16), q(j, 0.16), q(j + 1, 0.16), q(j + 1, 0.16)], [-RN[0], -RN[1], 0]); quad(stone, [q(j, -0.02), q(j + 1, -0.02), q(j + 1, 0.16), q(j, 0.16)], [RT[0] * Math.cos(a), RT[1] * Math.cos(a), Math.sin(a)])
    }
    const w = txt.length === 3 ? 0.36 : 0.46, gap = w + 0.13
    ;[...txt].forEach((ch, k) => strokes(purple, GLYPH[ch][1], { width: 0.12, depth: 0.07, place: (u, v, o) => X((k - (txt.length - 1) / 2) * gap - w / 2 + (u / GLYPH[ch][0]) * w, v * 0.78 - 0.39, 0.15 + o) }))
  })
}

/** Right field: party decks where the long rake used to be (rebuilt before the 2014 season), on the 24 m walk. */
function rightField(P: Parts, detail: boolean) {
  const { brick, stone, roof, green, window, purple } = P
  const ax: [V3, V3, V3] = [[RT[0], RT[1], 0], [RN[0], RN[1], 0], [0, 0, 1]]
  const B = (p: Part, t0: number, t1: number, d0: number, d1: number, z0: number, z1: number) => { const c = rf((t0 + t1) / 2, (d0 + d1) / 2); const h: [number, number, number] = [(t1 - t0) / 2, (d1 - d0) / 2, (z1 - z0) / 2]; block(p, [c[0], c[1], (z0 + z1) / 2], ax, h) }
  const end = 98.6
  B(brick, 0.6, end, 13.4, 15.4, T - 0.05, 28.2) // kiosks along the walk
  for (const [a, b] of [[1.5, 12.5], [50.6, 65.6], [85.5, end]]) { // brick bars with grey louvred plant on top
    B(brick, a, b, 6, 13.5, T - 0.05, 28.25)
    B(roof, a + 0.3, b - 0.3, 8.4, 13.2, 28.65, 31.6)
    if (!detail) continue
    for (const k of [0.25, 0.5, 0.75]) B(green, a + 0.22, b - 0.22, 8.3, 8.45, 28.7 + 2.9 * k, 28.85 + 2.9 * k)
    B(window, a + 1.4, b - 1.4, 5.88, 6.1, 24.9, 27.2); B(green, a + 0.6, b - 0.6, 6.4, 6.8, 28.65, 30.6); B(window, a + 0.9, b - 0.9, 6.28, 6.5, 28.95, 30.4)
    for (const u of [a + 1, (a + b) / 2, b - 1]) B(green, u - 0.1, u + 0.1, 5.6, 8.6, 31.72, 31.97)
    for (const d of [5.6, 7.2]) B(green, a + 0.4, b - 0.4, d - 0.12, d + 0.12, 31.6, 31.78)
    for (const u of [a + 1, b - 1]) B(green, u - 0.1, u + 0.1, 7.1, 7.3, 28.6, 31.65)
  }
  B(stone, 1, end - 0.2, 5.6, 14, 28.2, 28.7) // the deck on them
  // the Rooftop: a glass tower through both floors
  B(window, 23, 40, 5, 13.45, T - 0.12, 33.6); B(roof, 22.6, 40.4, 4.4, 13.8, 33.6, 34)
  if (detail) {
    for (let i = 0; i <= 8; i++) { const u = lerp(23.05, 39.95, i / 8); B(green, u - 0.09, u + 0.09, 4.82, 5.1, T, 33.7) }
    for (const z of [26.3, 31]) B(green, 22.9, 40.1, 4.78, 5.1, z - 0.13, z + 0.13)
    B(green, 23.5, 39.5, 3.6, 5.1, 28.1, 28.5); rail(P, rf(23.6, 3.7), rf(39.4, 3.7), 28.45, 8)
    const w = word('THE ROOFTOP', 0.3), k = 13.6 / w.w // over the glass (photo 2 Aug 2022)
    strokes(purple, w.paths, { width: 0.2, depth: 0.33, place: (u, v, o) => at3(rf(24.58 + u * k, 4.9 - o), 31.85 + v * 1.35) })
    rail(P, rf(1.2, 5.7), rf(22.4, 5.7), 28.65, 8); rail(P, rf(40.6, 5.7), rf(end - 0.4, 5.7), 28.65, 9)
    rail(P, rf(0.6, 4.95), rf(end, 4.95), T, 13)
    for (const u of [68, 73, 78, 83]) for (const d of [7.4, 12.4]) B(green, u - 0.14, u + 0.14, d - 0.14, d + 0.14, 28.6, 31.85) // the open bar
    for (const d of [7.4, 12.4]) B(green, 67, 84, d - 0.12, d + 0.12, 31.8, 32.1)
    for (let u = 67.3; u <= 84; u += 2.75) B(green, u - 0.06, u + 0.06, 6.8, 13, 32.05, 32.28)
    for (const u of [14.5, 18, 43, 47, 69, 74, 79, 83.5]) B(green, u - 0.18, u + 0.18, 6.2, 6.6, T - 0.05, 28.25)
  } else { B(green, 67, 84, 7, 12.6, 31.7, 32.1); for (const u of [68, 83]) B(green, u - 0.2, u + 0.2, 9.6, 10, 28.6, 31.8); for (const u of [18, 45, 75]) B(green, u - 0.3, u + 0.3, 6.2, 6.8, T - 0.05, 28.25) }
}

// ---------------------------------------------------------------------------
// The street side. Corners from the OSM outline, tops from the lidar.
const TW: [XY[], number, boolean][] = [ // plan, top, louvred head
  [[[30.5, 123.7], [37.5, 131.8], [45.4, 125], [38.4, 116.9]], 30.6, true],
  [[[75.1, 98], [82.9, 91.3], [75.9, 83.2], [68.1, 89.9]], 30.6, true],
  [[[125.4, 54.9], [133.2, 48.2], [126.3, 40.2], [118.5, 46.9]], 30.6, true],
  [[[124, -3.8], [131.2, -10], [124.2, -18.1], [117, -11.9]], 28, false],
  [[[-57.6, -98.5], [-66.3, -91], [-59.4, -83], [-50.7, -90.5]], 28.1, false],
]
/** The rotunda's outer line at 20th and Blake. */
const ROT: XY[] = [[29.6, -124.2], [19.6, -136.2], [17.2, -138.1], [10.1, -141.5], [5.4, -141.7], [-2.5, -139.5], [-5.1, -138], [-16.4, -127.7]]
/** Outer edge of everything at 24 m, clockwise from the right-field end. */
const EDGE: XY[] = [
  rf(0, 23.4), [30.6, 123.8], [37.9, 124.4], [43.1, 122.5], [73.6, 96.3], [75.5, 90.6], [76.4, 83.6], [118.9, 47.3], [125.8, 47.6], [126.3, 40.2], [128.7, 38.1], [122, 30], [121, 4.5], [127.5, 0.3], [124, -3.8], [124, -11],
  [116.9, -11.6], [80.5, -53.6], [81.5, -54.6], [75.9, -60.9], [72, -69], [64.4, -73.5], [58.2, -80.4], [59.1, -81.1], [25.1, -120.3],
  [28.4, -123.3], [18.9, -135.3], [16.8, -137], [9.9, -140.3], [5.6, -140.5], [-2.1, -138.5], [-4.6, -137.1], [-15.7, -127],
  [-12.2, -122.8], [-49.3, -91], [-58.3, -91], [-59.2, -80.2], [-74.9, -66.7], [-74.6, -66.3], [-103.4, -39.2], [-101.5, -36.8], [-115.2, -13.1], [-119.5, -13.5],
]
const area = (o: XY[]) => o.reduce((a, p, i) => { const q = o[(i + 1) % o.length]; return a + p[0] * q[1] - q[0] * p[1] }, 0)
/** The normal of a wall line that points away from the field. */
const away = (a: XY, b: XY): XY => { const n = outN(a, b), m = mix(a, b, 0.5); return n[0] * (m[0] + 6) + n[1] * (m[1] - 5) < 0 ? [-n[0], -n[1]] : n }
/** A plan grown by k metres about its centre. */
const grown = (p: XY[], k: number): XY[] => { const c: XY = [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length]; return p.map((q) => { const d = sub2(q, c); return add2(c, d, 1 + (k * 1.3) / len2(d)) }) }

type Row = { m: number; k: number; z0: number; z1: number; mar: number }
/** Openings: m of them between the margins, each k of its share of the length. */
const holesOf = (L: number, rows: Row[], u = 0): Hole[] => rows.flatMap(({ m, k, z0, z1, mar }) => Array.from({ length: m }, (_, i) => { const w = (L - 2 * mar) / m; return { u0: u + mar + (i + (1 - k) / 2) * w, u1: u + mar + (i + (1 + k) / 2) * w, z0, z1 } }))

/**
 * A street wall 0.95 m thick with its coping: rows of openings at different
 * heights stand on each other as separate strips, split at `cuts`.
 */
function street(P: Parts, a: XY, b: XY, n: XY, top: number, holes: Hole[], detail: boolean, cuts = [13.05]) {
  const { brick, stone } = P, L = len2(sub2(b, a)), e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], zt = top - 0.5
  const zs = [0, ...cuts, zt]
  if (!detail) { // the low model lays its glass on the brick
    wall(P, a, b, n, 0, zt, [], false)
    for (const h of holes) { const c = add2(a, e, (h.u0 + h.u1) / 2); relief(P.window, [c[0], c[1], (h.z0 + h.z1) / 2], [[e[0], e[1], 0], [n[0], n[1], 0], [0, 0, 1]], [(h.u1 - h.u0) / 2, 0.14, (h.z1 - h.z0) / 2]) }
  } else for (let i = 0; i < zs.length - 1; i++) wall(P, a, b, n, zs[i], zs[i + 1], holes.filter((h) => h.z0 >= zs[i] && h.z1 <= zs[i + 1]).map((h) => ({ ...h, plain: h.z1 < 13 })), detail)
  const s4 = (p: number, q: number): XY[] => [add2(add2(a, e, -0.07), n, p), add2(add2(b, e, 0.07), n, p), add2(add2(b, e, 0.07), n, q), add2(add2(a, e, -0.07), n, q)]
  slab(s4(0.22, -1), zt, top, stone)
  quad(brick, [at3(add2(a, n, -0.95), 0), at3(add2(b, n, -0.95), 0), at3(add2(b, n, -0.95), zt), at3(add2(a, n, -0.95), zt)], [-n[0], -n[1], 0])
  for (const [c, k] of [[a, -1], [b, 1]] as [XY, number][]) quad(brick, [at3(c, 0), at3(add2(c, n, -0.95), 0), at3(add2(c, n, -0.95), zt), at3(c, zt)], [e[0] * k, e[1] * k, 0])
  for (const [z, h] of detail ? [[12.6, 0.42], [14.3, 0.4]] : []) slab(s4(0.18, -0.1), z, z + h, stone)
  return { L, e, at: (u: number, o = 0): XY => add2(add2(a, e, u), n, o), ax: [[e[0], e[1], 0], [n[0], n[1], 0], [0, 0, 1]] as [V3, V3, V3] }
}
/** The patterned brick band between the two stone courses: pale crossed diagonals. */
function diamonds(P: Parts, at: (u: number, o: number) => XY, n: XY, u0: number, u1: number) {
  const m = Math.max(1, Math.round((u1 - u0) / 4.6)), w = (u1 - u0) / m
  const strip = (a: number, b: number, za: number, zb: number, o: number) => { // a flat bar with its two long edges, its foot inside the brick
    const F = (u: number, z: number, d: number) => at3(at(u, d), z), k = 0.09, N3: V3 = [n[0], n[1], 0]
    quad(P.stone, [F(a, za - k, o), F(b, zb - k, o), F(b, zb + k, o), F(a, za + k, o)], N3)
    for (const s of [-k, k]) quad(P.stone, [F(a, za + s, -0.02), F(b, zb + s, -0.02), F(b, zb + s, o), F(a, za + s, o)], [0, 0, s])
  }
  for (let i = 0; i < m; i++) { const a = u0 + i * w; strip(a, a + w, 13.1, 14.24, 0.07); strip(a, a + w, 14.24, 13.1, 0.14) }
}
/** Three tall windows to a bay between brick piers, a green awning and doors below, a steel eave on top. */
function bays(P: Parts, a: XY, b: XY, piers: number[], ground: number, top: number, awn: boolean, detail: boolean, pw = 3.1, end = 1e9) {
  const { brick, stone, green } = P, n = away(a, b), L = len2(sub2(b, a)), spans: [number, number][] = []
  let u = 0
  for (const p of piers) { if (p - pw / 2 - u > 5) spans.push([u, p - pw / 2]); u = p + pw / 2 }
  if (Math.min(L, end) - u > 5) spans.push([u, Math.min(L, end)]) // the wall may run on into a tower
  const holes = spans.flatMap(([x, y]) => holesOf(y - x, [{ m: detail ? 3 : 2, k: 0.72, z0: 15, z1: awn ? 21.3 : 21.8, mar: 0.9 }, ...(detail ? [{ m: 3, k: 0.78, z0: ground + 0.4, z1: 11.6, mar: 0.7 }] : [])], x))
  const { e, at, ax } = street(P, a, b, n, top, holes, detail)
  for (const p of piers) { // the piers stand forward and rise above the bays
    const c = at(p, -0.25), f = at(p, 0.62)
    prism([at(p - pw / 2, -1.1), at(p + pw / 2, -1.1), at(p + pw / 2, 0.6), at(p - pw / 2, 0.6)], 0, 23.75, brick, null); block(stone, [c[0], c[1], 24.05], ax, [pw / 2 + 0.12, 0.97, 0.35])
    if (detail) { for (const [z, h] of [[12.8, 0.24], [ground + 0.9, 1]]) relief(stone, [f[0], f[1], z], ax, [pw / 2 + 0.05, 0.1, h]); relief(stone, [f[0], f[1], 21.9], ax, [0.55, 0.08, 1.15]) }
  }
  const prof = (part: Part, x: number, y: number, pr: [number, number][]) => { // a bar of any section along the wall
    const X = (v: number, i: number): V3 => at3(at(v, pr[i % pr.length][0]), pr[i % pr.length][1])
    const mo = pr.reduce((s, q) => s + q[0], 0) / pr.length, mz = pr.reduce((s, q) => s + q[1], 0) / pr.length
    for (let i = 0; i < pr.length; i++) { const p = pr[i], q = pr[(i + 1) % pr.length]; let g = [q[1] - p[1], p[0] - q[0]]; if (g[0] * ((p[0] + q[0]) / 2 - mo) + g[1] * ((p[1] + q[1]) / 2 - mz) < 0) g = [-g[0], -g[1]]; quad(part, [X(x, i), X(y, i), X(y, i + 1), X(x, i + 1)], [n[0] * g[0], n[1] * g[0], g[1]]) }
    for (const [v, k] of [[x, -1], [y, 1]]) quad(part, [X(v, 0), X(v, 1), X(v, 2), X(v, 3)], [e[0] * k, e[1] * k, 0])
  }
  for (const [x, y] of spans) {
    if (awn && !detail) { const c = at((x + y) / 2, 0.8); relief(green, [c[0], c[1], 12.25], ax, [(y - x) / 2 - 0.15, 0.9, 0.3]) }
    if (awn && detail) {
      prof(green, x + 0.15, y - 0.15, [[-0.05, 12.55], [1.7, 12.25], [1.7, 12], [-0.05, 12]])
      prof(green, x + 0.05, y - 0.05, [[0.7, 22.75], [0.7, 23.05], [-1.5, 23.75], [-1.5, 23.45]])
      for (const v of [0.05, 0.95]) post(green, at(lerp(x, y, v), -0.4), top - 0.05, 23.2, 0.22, e)
    }
    if (detail) diamonds(P, at, n, x + 0.2, y - 0.2)
  }
}

function shell(P: Parts, all: St[], detail: boolean) {
  const { brick, stone, roof, green } = P
  // the 24 m level
  const ring = all.map((q) => on(q, 8.8)), poly: XY[] = [...ring, ...EDGE, on(all[0], 17.5)]
  const ccw = area(poly) > 0, o = ccw ? poly : [...poly].reverse(), N = poly.length
  for (const [i, j, k] of triangulate(o)) stone.tri(at3(o[i], T), at3(o[j], T), at3(o[k], T))
  for (let i = ring.length - 1; i < N; i++) { const a = poly[i], b = poly[(i + 1) % N], n = outN(a, b), s = ccw ? 1 : -1; quad(brick, [at3(a, 0), at3(b, 0), at3(b, T), at3(a, T)], [n[0] * s, n[1] * s, 0]) }

  // towers: brick with stone bands; three have a grey louvred head
  for (const [p, top, head] of TW) {
    const c = mix(p[0], p[2], 0.5), zc = head ? top - 3.2 : top - 0.8
    prism(p, 0, zc, brick, head ? green : null)
    if (head) { slab(grown(p, -0.25), zc - 0.01, top - 0.5, roof); slab(grown(p, 0.4), top - 0.5, top, green, stone); if (detail) slab(grown(p, 0.12), zc - 0.35, zc, green) } else slab(grown(p, 0.35), zc, top, stone, roof)
    if (!detail) continue
    for (const z of [12.6, 14.3, 22.8]) slab(grown(p, 0.14), z, z + 0.4, stone)
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4], l = len2(sub2(b, a)), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], m = mix(a, b, 0.5), d = outN(a, b), n: XY = d[0] * (c[0] - m[0]) + d[1] * (c[1] - m[1]) > 0 ? [-d[0], -d[1]] : d
      relief(brick, [m[0], m[1], 18.7], [[t[0], t[1], 0], [n[0], n[1], 0], [0, 0, 1]], [1.7, 0.24, 3.45])
      if (head) for (let k = 0; k < 4; k++) post(green, add2(add2(a, t, 0.35 + ((l - 0.7) * k) / 4), n, -0.1), zc - 0.05, top - 0.45, 0.16, t, 0.3)
    }
  }

  // ---- the walls: Blake Street on both sides of the First Base gate, 20th Street, the viaduct side
  const A1: XY = [29.6, -124.2], A2: XY = [63.6, -85], B1: XY = [85.6, -58.1], B2: XY = [122, -16.1], C1: XY = [-16.4, -127.7], C2: XY = [-55.4, -94.3], D1: XY = [-80.1, -72.8], D2: XY = [-62.1, -88.3], F1: XY = [-124, -35.1], G1: XY = [43.7, 123.2], G2: XY = [74.2, 97], H1: XY = [82.1, 90.3], H2: XY = [124.6, 54]
  bays(P, A1, A2, [11.6, 24.9, 37.6, 50.3], 7.6, 22.3, true, detail)
  bays(P, B1, B2, [1.6, 14.9, 28.1, 41.3, 53.5], 7.7, 22.3, true, detail)
  bays(P, C1, C2, [9.8, 23.3, 36.8], 7.6, 22.3, true, detail, 3.1, 48.6)
  bays(P, G1, G2, [1.4, 13.6, 26.6, 38.7], 2.6, 24, false, detail, 2.6)
  bays(P, H1, H2, [1.4, 14.6, 28, 41.3, 54.5], 6.6, 24, false, detail, 2.6)
  { // the centre-field gate toward the viaduct: a steel canopy and its letters (photo 24 Apr 2023)
    const n = away(G1, G2), L = len2(sub2(G2, G1)), t: XY = [(G2[0] - G1[0]) / L, (G2[1] - G1[1]) / L], q = (u: number, o: number): XY => add2(add2(G1, t, u), n, o)
    slab([q(14.6, 0), q(25.6, 0), q(25.6, 3.4), q(14.6, 3.4)], 12.7, 13.3, green, roof)
    if (detail) {
      for (const u of [15, 25.2]) bar(green, at3(q(u, -0.1), 17.2), at3(q(u, 3.1), 13.2), 0.16, 0.16, [0, 0, 1], false)
      const w = word('COORS FIELD', 0.3), k = 9.8 / w.w // read from outside, so they run from the far end back
      strokes(new TwoTone(stone, P.purple, [n[0], n[1], 0]), w.paths, { width: 0.24, depth: 0.25, back: true, place: (u, v, o) => at3(q(25 - u * k, 2.9 + o), 13.45 + v * 1.25) })
    }
  }
  street(P, D1, D2, away(D1, D2), 22.3, holesOf(20.7, [{ m: 2, k: 0.7, z0: 15, z1: 20.6, mar: 1 }]), detail)
  street(P, F1, D1, away(F1, D1), T, holesOf(57.9, [{ m: 5, k: 0.66, z0: 15, z1: 20.8, mar: 1 }]), detail)
  for (const [a, b, n, top] of [[F1, [-117.1, -27.1], [-0.757, 0.653], T], [[-117.1, -27.1], [-102.6, -39.4], [0.65, 0.76], T], [[81.5, -54.6], B1, [-0.649, -0.76], 22.3], [[58.2, -80.4], A2, [0.648, 0.761], 22.3]] as [XY, XY, XY, number][]) street(P, a, b, n, top, [], detail)

  // glass and open gateways either side of the First Base gate (photos 2007, 2015)
  if (detail) for (const [a, b] of [[[80.5, -53.6], [75.9, -60.9]], [[64.4, -73.5], [58.2, -80.4]]] as [XY, XY][]) {
    const n: XY = [0.749, -0.662], d = outN(a, b), m: XY = d[0] * n[0] + d[1] * n[1] < 0 ? [-d[0], -d[1]] : d, L = len2(sub2(b, a)), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], c = mix(a, b, 0.5), ax: [V3, V3, V3] = [[t[0], t[1], 0], [m[0], m[1], 0], [0, 0, 1]]
    for (const [z0, z1] of [[7.9, 12.2], [14.8, 21.2]]) {
      relief(P.window, [c[0], c[1], (z0 + z1) / 2], ax, [L * 0.36, 0.12, (z1 - z0) / 2])
      for (const u of [-0.36, -0.12, 0.12, 0.36]) relief(green, at3(add2(c, t, u * L), (z0 + z1) / 2), ax, [0.12, 0.24, (z1 - z0) / 2 + 0.1])
      for (const z of [z0, z1]) relief(green, at3(c, z), ax, [L * 0.36 + 0.1, 0.3, 0.14])
    }
  }

  // ---- strips between the walls and the 24 m level: ramps, metal roofs, open wells -----
  const strip = (a: XY, b: XY, d0: number, d1: number, s0: number, s1: number): XY[] => { const L = len2(sub2(b, a)), e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = away(a, b), q = (s: number, d: number) => add2(add2(a, e, s), n, d); return [q(s0, d0), q(s1, d0), q(s1, d1), q(s0, d1)] }
  const floor = (a: XY, b: XY, d0: number, d1: number, s0: number, s1: number, z0: number, z1 = z0) => { const q = strip(a, b, d0, d1, s0, s1); quad(stone, [at3(q[0], z0), at3(q[1], z1), at3(q[2], z1), at3(q[3], z0)], [0, 0, 1]); return q }
  slab(strip(A1, A2, -0.9, -6.2, -0.5, 22), 14.4, 22, roof); floor(A1, A2, -0.9, -6.4, 22, 51.9, 14.5)
  floor(B1, B2, -0.9, -7.2, 0, 57, 14.5)
  slab(strip(C1, C2, -0.9, -6.9, -0.5, 32), 14.4, 22, roof); floor(C1, C2, -0.9, -6.9, 32, 50.6, 14.5)
  slab(strip(D1, D2, -0.9, -8.2, -0.7, 23.4), 14.4, 21.9, roof)
  floor(D1, F1, -0.9, -10.9, 0, 57, 20, 23.6) // the ramp behind 20th Street climbs to the gate building
  floor(H1, H2, -0.9, -5.4, 0, 56, 21, T); { const q = floor(H1, H2, -5.4, -9, 0, 56, 21, 18); quad(stone, [at3(q[0], 21), at3(q[1], 18), at3(q[1], T), at3(q[0], 21.02)], [-RN[0], -RN[1], 0]); if (detail) quad(stone, [at3(q[0], 21), at3(q[1], 18), at3(q[1], T), at3(q[0], 21.02)], [RN[0], RN[1], 0]) }
  // joists across the open wells
  for (const [a, b, d, s0, s1] of [[A1, A2, -6.3, 23.4, 47.8], [B1, B2, -7.1, 4.3, 51.5], [C1, C2, -6.8, 33, 48]] as [XY, XY, number, number, number][]) {
    const k = Math.round((s1 - s0) / (detail ? 4.6 : 16))
    for (let i = 0; i <= k; i++) { const v = lerp(s0, s1, i / k), q = strip(a, b, -0.9, d, v, v); bar(green, at3(q[0], 21.2), at3(q[3], 23), 0.25, detail ? 0.35 : 0.5, [0, 0, 1], false) }
  }
  if (detail) for (const [a, b, d, s0, s1, k] of [[B1, B2, -7.4, 0.5, 55, 9], [A1, A2, -6.7, 22, 50, 5], [C1, C2, -7.1, 32, 48, 3], [H1, H2, -9.2, 1, 54, 9], [G1, G2, -1.35, 3.1, 36.9, 6]] as [XY, XY, number, number, number, number][]) { const q = strip(a, b, d, d, s0, s1); rail(P, q[0], q[1], T, k) }

  // ---- on the terraces (lidar) -----------------------------------------------
  const lid = (q: XY[], z0: number, z1: number, top = roof) => { prism(q, z0, z1 - 0.4, brick, null); slab(grown(q, 0.3), z1 - 0.4, z1, stone, top) }
  // two halves of the club over the main gate, their plant rooms behind
  lid([[-17, -112.5], [-13, -108.3], [4.6, -108.5], [5, -136], [0.4, -134.2], [-3.6, -128.5], [-4.6, -121.8], [-9, -121.5]], T - 0.05, 27.9)
  lid([[8.6, -109], [11, -104], [24, -101.8], [28.3, -109.8], [19.4, -120.3], [17.8, -129.5], [14, -134.6], [9.4, -136]], T - 0.05, 27.9)
  if (detail) slab([[-7, -114.6], [1, -114.6], [1, -109], [-7, -109]], 27.85, 30, brick, roof); if (detail) slab([[11.6, -111], [19.6, -110.6], [19, -104.6], [11.8, -105]], 27.85, 30, brick, roof)
  lid([[33.6, -102.6], [42.4, -92.4], [46.25, -95.65], [37.45, -105.85]], T - 0.05, 27.9)
  lid(strip(G1, G2, -2, -8.2, 12, 28), T - 0.05, 28.1, green)

  // the restaurant block on Blake Street, 25.6 m, and its corner tower
  const R: XY[] = [[124.3, 33], [152.2, 9.1], [137.2, -8], [127.5, 0.3], [121.6, 3.4], [118.3, 7], [118.2, 30.4]]
  prism(R, 0, 25.1, brick, null); slab(grown(R, 0.35), 25.1, 25.7, stone, roof)
  lid([[137.3, -7.2], [141.8, -2], [136.3, 2.8], [131.8, -2.4]], 25.6, 29.8)
  if (detail) slab([[129.6, 8.4], [135.4, 3.8], [141.4, 10.2], [135.6, 15.4]], 25.6, 27.5, roof)
  for (const [a, b, m] of [[R[0], R[1], detail ? 6 : 4], [R[2], R[1], detail ? 4 : 3]] as [XY, XY, number][]) {
    const n = away(a, b), L = len2(sub2(b, a)), e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], w = (L - 1.5) / m
    for (let i = 0; i < m; i++) for (const [z0, z1] of detail ? [[8.3, 12], [14.9, 17.6], [19.6, 22.6]] : [[14.9, 22.4]]) {
      const c = add2(a, e, 0.75 + (i + 0.5) * w)
      if (detail) frame(P, c, e, n, w * 0.34, z0, z1); else relief(P.window, [c[0], c[1], (z0 + z1) / 2], [[e[0], e[1], 0], [n[0], n[1], 0], [0, 0, 1]], [w * 0.34, 0.12, (z1 - z0) / 2])
    }
    for (const z of detail ? [12.8, 18.4] : [12.8]) { const x = add2(a, e, -0.1), y = add2(b, e, 0.1); slab([add2(x, n, 0.16), add2(y, n, 0.16), add2(y, n, -0.1), add2(x, n, -0.1)], z, z + 0.45, stone) }
  }
}
/** A window on a solid wall between a stone sill and lintel. */
function frame(P: Parts, c: XY, e: XY, n: XY, hw: number, z0: number, z1: number) {
  const ax: [V3, V3, V3] = [[e[0], e[1], 0], [n[0], n[1], 0], [0, 0, 1]], zm = (z0 + z1) / 2, hh = (z1 - z0) / 2
  const B = (p: Part, u: number, z: number, a: number, b: number, out: number) => relief(p, at3(add2(add2(c, e, u), n, (out - 0.1) / 2), z), ax, [a, (out + 0.1) / 2, b])
  B(P.window, 0, zm, hw, hh, 0.07);
  for (const k of [-1, 1]) B(P.stone, 0, zm + k * (hh + 0.12), hw + 0.2, 0.2, 0.22)
}

/** Block capitals, pale in front and purple round the edges, as on the gates; in the low model a plain bar of strokes. */
function signFace(P: Parts, txt: string, at: (u: number, z: number, w: number) => V3, len: number, z: number, h: number, detail: boolean) {
  if (!detail) { const a = at(0.3, 0, -0.3), b = at(len - 0.3, 0, -0.3); bar(P.purple, at3([a[0], a[1]], z + h / 2), at3([b[0], b[1]], z + h / 2), 0.35, h * 0.72); return }
  const w = word(txt, 0.3), k = len / w.w, place = (o0: number) => (u: number, v: number, o: number) => at(u * k, z + 0.12 * h + v * h * 0.76, o0 + o)
  const p = at(0, 0, 0), q = at(0, 0, 1)
  strokes(new TwoTone(P.stone, P.purple, V(q, p, -1)), w.paths, { width: 0.27, depth: 0.4, back: true, place: place(-0.3) })
}

/** The main gate at 20th and Blake: rounded brick front, clock, pergolas, COORS FIELD. */
function rotunda(P: Parts, detail: boolean) {
  const { brick, stone, green, window, purple } = P
  const [e1, e2, p1, s1, s0, q1, q2, w2] = ROT
  const piece = (a: XY, b: XY, m: number, gate: boolean) => {
    const n = away(a, b), L = len2(sub2(b, a))
    const { at, ax } = street(P, a, b, n, 24.4, holesOf(L, [...(gate ? [{ m: 1, k: 0.96, z0: 7.7, z1: 11.9, mar: 0.4 }] : detail ? [{ m: 3, k: 0.68, z0: 7.7, z1: 11.9, mar: 0.9 }] : []), ...(detail ? [{ m, k: 0.62, z0: 14.9, z1: 17.6, mar: 0.6 }, { m, k: 0.62, z0: 18.45, z1: 21.6, mar: 0.6 }] : [{ m: gate ? 2 : 3, k: 0.62, z0: 14.9, z1: 21.6, mar: 0.6 }])]), detail, detail ? [13.05, 17.9] : [13.05])
    if (!detail) return
    diamonds(P, at, n, 0.3, L - 0.3)
    slab([at(-0.07, 0.18), at(L + 0.07, 0.18), at(L + 0.07, -0.1), at(-0.07, -0.1)], 17.95, 18.25, stone)
    const k = 2 * Math.round(L / 3.4)
    for (let i = 0; i < k; i++) { const c = at((L * (i + 0.5)) / k, 0.03); rod(brick, at3(c, i % 2 ? 22.6 : 22.95), ax, [L / (2 * k), 0.13, 0.17]) } // the stepped brick frieze
    rail(P, at(0.4, -0.7), at(L - 0.4, -0.7), 24.35, 5)
  }
  piece(e1, e2, 5, false); piece(p1, s1, 3, true); piece(s0, q1, 3, true); piece(q2, w2, 5, false)
  for (const [a, b] of [[e2, p1], [q1, q2]] as [XY, XY][]) { // tall piers either side, 27.3 m
    const n = away(a, b), L = len2(sub2(b, a)), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], c = add2(mix(a, b, 0.5), n, -0.8), f = add2(c, n, 1.45), ax: [V3, V3, V3] = [[t[0], t[1], 0], [n[0], n[1], 0], [0, 0, 1]]
    block(brick, [c[0], c[1], 13.4], ax, [L / 2 + 0.35, 1.45, 13.4]); box(stone, [c[0], c[1], 27.05], ax, [L / 2 + 0.5, 1.6, 0.27], true)
    if (detail) { for (const [z, h] of [[12.8, 0.24], [14.5, 0.24], [8.6, 1]]) block(stone, [c[0], c[1], z], ax, [L / 2 + 0.42, 1.53, h]); block(stone, [f[0], f[1], 23.6], ax, [0.6, 0.09, 1.3]) }
  }
  // the clock shaft: 6 m wide, 5 m above 27.6 m; the reader's right is +x, o is toward the reader
  const cx = 7.75, y0 = -142.2, X = (u: number, z: number, o = 0): V3 => [cx + u, y0 - o, z]
  const B = (p: Part, u0: number, u1: number, o0: number, o1: number, z0: number, z1: number) => block(p, [cx + (u0 + u1) / 2, y0 - (o0 + o1) / 2, (z0 + z1) / 2], [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [(u1 - u0) / 2, (o1 - o0) / 2, (z1 - z0) / 2])
  if (detail) {
    B(brick, -3, -0.95, -5, 0, 0, 27.4); B(brick, 0.95, 3, -5, 0, 0, 27.4); B(brick, -1.06, 1.06, -4.9, -0.45, 0, 27.4)
    for (const [a, b] of [[7.8, 11.8], [14.9, 17.7], [18.5, 21.6]]) { B(window, -1, 1, -0.5, -0.36, a, b); B(green, -0.06, 0.06, -0.42, -0.26, a + 0.07, b - 0.07); B(green, -1, 1, -0.42, -0.26, (a + b) / 2 - 0.06, (a + b) / 2 + 0.06) }
    for (const [a, h] of [[12.6, 0.42], [14.3, 0.4], [23.95, 0.35], [27.3, 0.5]]) { for (const k of [-1, 1]) B(stone, k < 0 ? -3.12 : 0.86, k < 0 ? -0.86 : 3.12, -4.8, 0.12, a, a + h); B(stone, -1, 1, -4.7, -0.33, a, a + h) }
    for (const k of [-1, 1]) B(stone, k < 0 ? -3.1 : 0.86, k < 0 ? -0.86 : 3.1, -4.8, 0.1, 7.6, 9.6)
  } else { B(brick, -3, 3, -5, 0, 0, 27.4); B(stone, -3.12, 3.12, -4.9, 0.12, 27.3, 27.8); B(window, -0.95, 0.95, -0.1, 0.08, 14.9, 21.6) }
  B(brick, -2.5, 2.5, -4.5, -0.2, 27.6, 30.05)
  { // steel hood: half a barrel, crown 32.7 m, open to the front over the clock
    const M = detail ? 8 : 5, r = 2.7, z0 = 30, p = (k: number, rr: number, o: number): V3 => { const a = (Math.PI * k) / M; return X(-rr * Math.cos(a), z0 + rr * Math.sin(a), o) }
    for (let k = 0; k < M; k++) {
      const a = (Math.PI * (k + 0.5)) / M, up: V3 = [-Math.cos(a), 0, Math.sin(a)]
      quad(green, [p(k, r, 0.5), p(k + 1, r, 0.5), p(k + 1, r, -4.4), p(k, r, -4.4)], up); quad(green, [p(k, r - 0.3, 0.5), p(k + 1, r - 0.3, 0.5), p(k + 1, r - 0.3, -4.4), p(k, r - 0.3, -4.4)], [-up[0], 0, -up[2]])
      for (const [o, s] of [[0.5, -1], [-4.4, 1]]) quad(green, [p(k, r - 0.3, o), p(k + 1, r - 0.3, o), p(k + 1, r, o), p(k, r, o)], [0, s, 0])
      for (const [o, s] of [[-1.1, -1], [-4.2, 1]]) quad(green, [X(0, z0, o), p(k, r - 0.28, o), p(k + 1, r - 0.28, o), p(k + 1, r - 0.28, o)], [0, s, 0])
    }
    for (const k of [-1, 1]) B(green, k * 2.55 - 0.15, k * 2.55 + 0.15, -4.4, 0.5, 29.7, 30.14)
    if (detail) for (const a of [30, 60, 90, 120, 150]) { const t = (a * Math.PI) / 180; bar(green, X(-1.72 * Math.cos(t), z0 + 1.72 * Math.sin(t), 0.2), X(-2.5 * Math.cos(t), z0 + 2.5 * Math.sin(t), 0.2), 0.12, 0.3, [0, 1, 0]) }
  }
  { // the clock, 3.4 m across, purple figures (photo 2 Aug 2022)
    const z0 = 30, M = detail ? 18 : 10
    const disc = (part: Part, r: number, o0: number, o1: number, bk: boolean) => { const q = (k: number, o: number): V3 => { const a = (2 * Math.PI * k) / M; return X(r * Math.cos(a), z0 + r * Math.sin(a), o) }; for (let i = 0; i < M; i++) { const a = (2 * Math.PI * (i + 0.5)) / M; quad(part, [X(0, z0, o1), q(i, o1), q(i + 1, o1), q(i + 1, o1)], [0, -1, 0]); quad(part, [q(i, o0), q(i + 1, o0), q(i + 1, o1), q(i, o1)], [Math.cos(a), 0, Math.sin(a)]); if (bk) quad(part, [X(0, z0, o0), q(i, o0), q(i + 1, o0), q(i + 1, o0)], [0, 1, 0]) } }
    disc(purple, 1.75, -0.3, 0.12, true); disc(stone, 1.62, 0.1, 0.22, false)
    const hand = (deg: number, l: number, w: number) => { const a = (deg * Math.PI) / 180, t: V3 = [Math.sin(a), 0, Math.cos(a)]; rod(purple, V(X(0, z0, 0.29), t, l / 2 - 0.1), [t, [t[2], 0, -t[0]], [0, 1, 0]], [l / 2 + 0.1, w / 2, 0.06]) }
    hand(45, 0.95, 0.16); hand(180, 1.05, 0.12)
    if (detail) for (let h = 1; h <= 12; h++) {
      const a = (h * Math.PI) / 6, txt = String(h), w = 0.17
      ;[...txt].forEach((ch, k) => strokes(purple, DIGIT[ch], { width: 0.13, depth: 0.05, place: (u, v, o) => X(1.36 * Math.sin(a) + (k - (txt.length - 1) / 2) * 0.24 - w / 2 + (u / 0.5) * w, z0 + 1.36 * Math.cos(a) - 0.14 + v * 0.28, 0.215 + o) }))
    }
  }
  if (detail) bar(stone, X(0, 32.6, -2.2), X(0, 39.2, -2.2), 0.16, 0.16, [1, 0, 0])
  for (const k of [-1, 1]) { // pergolas between the shaft and the piers, and the letters on them
    const l = k < 0 ? q1 : add2(s1, [0.6, -0.2]), r = k < 0 ? add2(s0, [-0.6, -0.2]) : p1, n = away(l, r), L = len2(sub2(r, l)), t: XY = [(r[0] - l[0]) / L, (r[1] - l[1]) / L], Q = (u: number, o: number): XY => add2(add2(l, t, u), n, o)
    if (detail) {
      for (const f of [0.12, 0.48, 0.86]) for (const d of [-1.3, -3.5]) post(green, Q(f * L, d), T - 0.05, 26.75, 0.32, t)
      for (const d of [-1.3, -3.5]) bar(green, at3(Q(0.2, d), 26.75), at3(Q(L - 0.2, d), 26.75), 0.3, 0.35)
      for (let i = 0; i <= 8; i++) { const u = lerp(0.25, L - 0.25, i / 8); bar(green, at3(Q(u, 0.1), 27.05), at3(Q(u, -4.2), 27.05), 0.14, 0.28) }
      bar(green, at3(Q(0.5, -0.74), 27.6), at3(Q(L - 0.5, -0.74), 27.6), 0.16); for (const f of [0.1, 0.5, 0.9]) bar(green, at3(Q(L * f, -0.77), 27.1), at3(Q(L * f, -0.77), 29.4), 0.14, 0.14, [t[0], t[1], 0])
      const w = word('HOME PLATE', 0.35), kk = (L - 2) / w.w // under the stone band, over each opening
      bar(green, at3(Q(0.5, 0.35), 11.98), at3(Q(L - 0.5, 0.35), 11.98), 0.5, 0.95); strokes(stone, w.paths, { width: 0.17, depth: 0.08, place: (u, v, o) => at3(Q(1 + u * kk, 0.59 + o), 11.72 + v * 0.55) })
    } else { for (const f of [0.15, 0.85]) post(green, Q(f * L, -1.8), T - 0.05, 26.75, 0.45, t); slab([Q(0.2, 0.1), Q(L - 0.2, 0.1), Q(L - 0.2, -4), Q(0.2, -4)], 26.7, 27.15, green) }
    signFace(P, k < 0 ? 'COORS' : 'FIELD', (u, z, w) => at3(Q(0.7 + u, -0.35 + w), z), L - 1.4, detail ? 27.35 : 26.85, detail ? 2.5 : 3, detail)
  }
}

/** First Base gate on Blake Street, and the third-base gate building. */
function gates(P: Parts, detail: boolean) {
  const { brick, stone, green, window, roof } = P
  type Loc = (u: number, z: number, o: number) => V3
  const M = detail ? 12 : 6
  const seg = (h: number, z0: number, z1: number) => { const r = z1 - z0, R = (h * h + r * r) / (2 * r); return { R, zc: z1 - R, A: Math.asin(h / R) } }
  /** A segmental steel barrel: half width h, springing z0, crown z1, from o0 back to o1. */
  const barrel = (X: Loc, h: number, z0: number, z1: number, o0: number, o1: number, th: number, top: Part, part = green) => {
    const { R, zc, A } = seg(h, z0, z1), p = (k: number, d: number, o: number): V3 => { const a = -A + (2 * A * k) / M; return X((R - d) * Math.sin(a), zc + (R - d) * Math.cos(a), o) }
    const nx = V(X(1, 0, 0), X(0, 0, 0), -1), nn = V(X(0, 0, 1), X(0, 0, 0), -1), O: V3 = [0, 0, 0]
    for (let k = 0; k < M; k++) {
      const a = -A + (2 * A * (k + 0.5)) / M, up = V([0, 0, Math.cos(a)], nx, Math.sin(a))
      quad(top, [p(k, 0, o0), p(k + 1, 0, o0), p(k + 1, 0, o1), p(k, 0, o1)], up); quad(part, [p(k, th, o0), p(k + 1, th, o0), p(k + 1, th, o1), p(k, th, o1)], V(O, up, -1))
      for (const [o, s] of [[o0, 1], [o1, -1]]) quad(part, [p(k, 0, o), p(k + 1, 0, o), p(k + 1, th, o), p(k, th, o)], V(O, nn, s))
    }
    for (const [k, s] of [[0, -1], [M, 1]]) quad(part, [p(k, 0, o0), p(k, th, o0), p(k, th, o1), p(k, 0, o1)], V(O, nx, s))
  }
  /** Brick gable under a barrel. */
  const gable = (X: Loc, h: number, z0: number, z1: number, o: number, s: number, zb: number) => {
    const { R, zc, A } = seg(h, z0, z1), nn = V([0, 0, 0], V(X(0, 0, 1), X(0, 0, 0), -1), s), f = (j: number): [number, number] => { const a = -A + (2 * A * j) / M; return [(R - 0.2) * Math.sin(a), zc + (R - 0.2) * Math.cos(a)] }
    for (let k = 0; k < M; k++) { const a = f(k), b = f(k + 1); quad(brick, [X(a[0], zb, o), X(b[0], zb, o), X(b[0], b[1], o), X(a[0], a[1], o)], nn) }
  }
  const local = (f: XY, t: XY, n: XY) => {
    const X: Loc = (u, z, o) => at3(add2(add2(f, t, u), n, o), z), ax: [V3, V3, V3] = [[t[0], t[1], 0], [n[0], n[1], 0], [0, 0, 1]]
    const B = (p: Part, u0: number, u1: number, o0: number, o1: number, z0: number, z1: number) => block(p, X((u0 + u1) / 2, (z0 + z1) / 2, (o0 + o1) / 2), ax, [(u1 - u0) / 2, (o1 - o0) / 2, (z1 - z0) / 2])
    return { X, B, Q: (u: number, o: number): XY => add2(add2(f, t, u), n, o) }
  }
  { // ---- First Base: brick block, open arcade under a barrel roof, arched steel canopy
    const t: XY = [0.662, 0.749], n: XY = [0.749, -0.662], { X, B, Q } = local([79, -75.05], t, n), H = 6.9, W0 = 8.3, G = 6.4
    const lo = Q(-G, 0), hi = Q(G, 0)
    wall(P, lo, hi, n, 0, 14.6, detail ? [{ u0: 0.9, u1: 4.2, z0: 7.7, z1: 13 }, { u0: 4.9, u1: 7.9, z0: 7.7, z1: 13.4 }, { u0: 8.6, u1: 11.9, z0: 7.7, z1: 13 }] : [], false)
    wall(P, lo, hi, n, 14.6, 30.1, [{ u0: 1.2, u1: 4, z0: 22.4, z1: 28 }, { u0: 4.9, u1: 7.9, z0: 22.4, z1: 29.4 }, { u0: 8.8, u1: 11.6, z0: 22.4, z1: 28 }], false)
    B(brick, -G, G, -14.5, -0.85, 0, 30.3)
    for (const k of [-1, 1]) { const S = (p: Part, a: number, b: number, o0: number, o1: number, z0: number, z1: number) => B(p, k > 0 ? a : -b, k > 0 ? b : -a, o0, o1, z0, z1); S(brick, G, G + 0.3, -14.4, 0, 0, 30.3); S(brick, G - 0.05, W0, -6.5, 0.5, 0, 26.8); S(stone, G - 0.15, W0 + 0.12, -6.62, 0.62, 26.8, 27.3); S(brick, G, W0 - 0.1, -12, -6.4, 0, 23.95)
      if (detail) { for (const [z, h] of [[7.6, 1.9], [14.3, 0.4], [21.6, 0.4]]) S(stone, G - 0.1, W0 + 0.1, -6.6, 0.6, z, z + h); S(stone, 6.75, 7.95, 0.4, 0.6, 22.6, 25.2) } }
    barrel(X, H, 30.5, 34.3, 1.3, -15.6, 0.35, roof); gable(X, H, 30.5, 34.3, -0.02, 1, 30.05); gable(X, H, 30.5, 34.3, -14.45, -1, 30.05)
    if (detail) { // the doorway's flat arch: brick corners in the outer openings and a stone rim
      for (const k of [-1, 1]) {
        quad(brick, [X(k * 5.5, 13, 0), X(k * 2.2, 13, 0), X(k * 5.5, 11.2, 0), X(k * 5.5, 11.2, 0)], [n[0], n[1], 0]); quad(brick, [X(k * 2.2, 13, 0), X(k * 5.5, 11.2, 0), X(k * 5.5, 11.2, -0.8), X(k * 2.2, 13, -0.8)], [0, 0, -1])
        bar(stone, X(k * 5.8, 11.33, 0), X(k * 2.1, 13.35, 0), 0.4, 0.35); bar(stone, X(k * 2.15, 13.34, 0), X(0, 13.7, 0), 0.4, 0.35)
      }
      B(green, -5.4, 5.4, -0.78, -0.55, 10.5, 10.75)
    }
    if (detail) { // truss ring on the front of the roof
      const { R, zc, A } = seg(H, 30.5, 34.3), q = (k: number, d: number) => { const a = -A + (2 * A * k) / 10; return X((R - d) * Math.sin(a), zc + (R - d) * Math.cos(a), 1.05) }
      for (let k = 0; k < 10; k++) { bar(green, q(k, 1.3), q(k + 1, 1.3), 0.25, 0.25); bar(green, q(k + (k % 2), 0.2), q(k + 1 - (k % 2), 1.3), 0.16, 0.16, [n[0], n[1], 0]) }
      B(stone, -G, G, -0.1, 0.3, 21.5, 21.95); B(stone, -G, G, -0.1, 0.12, 14, 14.4); rail(P, Q(-5.8, 0.15), Q(5.8, 0.15), 21.9, 8)
    }
    // the arched canopy over the pavement, crown 18.7 m, with its steel fan
    const h = 8.4, { R, zc, A } = seg(h, 14.5, 18.7), m2 = detail ? 10 : 4
    barrel(X, h, 14.5, 18.7, 4.3, 0.55, 0.3, green)
    const under = (k: number): V3 => { const u = lerp(-6.3, 6.3, k / m2); return X(u, 12.9 + 1.9 * (1 - (u / 6.3) ** 2), 3.9) }, over = (k: number): V3 => { const a = lerp(-0.96, 0.96, k / m2) * A; return X((R - 0.32) * Math.sin(a), zc + (R - 0.32) * Math.cos(a), 3.9) }
    for (let k = 0; k <= m2; k++) { bar(green, under(k), over(k), 0.28, 0.28, [n[0], n[1], 0], false); if (k < m2) { bar(green, under(k), under(k + 1), 0.4, detail ? 0.35 : 0.7, [0, 0, 1], false); if (detail) bar(green, under(k + (k < 5 ? 0 : 1)), over(k + (k < 5 ? 1 : 0)), 0.2, 0.2, [n[0], n[1], 0], false) } }
    for (const k of [-1, 1]) { bar(green, X(k * 6.9, 11.2, 0.4), X(k * 6.5, 13, 3.9), 0.6, 0.5, [t[0], t[1], 0]); bar(green, X(k * 8.05, 14.4, 0.5), X(k * 8.05, 14.4, 4.2), 0.35) }
    // COORS FIELD standing on the arch, letter by letter
    ;[...'COORS FIELD'].forEach((ch, i) => {
      if (ch === ' ' || !detail) return
      const a = lerp(-0.86, 0.86, i / 10) * A, c = Math.cos(a), s = Math.sin(a), g = GLYPH[ch], Y: Loc = (u, v, o) => X((R + 0.5 + v) * s + u * c, zc + (R + 0.5 + v) * c - u * s, o)
      const pl = (o0: number) => (u: number, v: number, o: number) => Y((u / g[0] - 0.5) * 0.85, v * 1.35, o0 + o)
      strokes(new TwoTone(stone, P.purple, [n[0], n[1], 0]), g[1], { width: 0.24, depth: 0.3, back: true, place: pl(3.6) })
      bar(green, Y(0, -0.7, 3.7), Y(0, 0.15, 3.7), 0.12, 0.12, [n[0], n[1], 0], false)
    })
    if (detail) { const w = word('FIRST BASE', 0.35), k = 5.4 / w.w; bar(green, X(-3, 15.05, 4.05), X(3, 15.05, 4.05), 0.12, 0.12); strokes(stone, w.paths, { width: 0.17, depth: 0.08, back: true, place: (u, v, o) => X(-2.7 + u * k, 15.18 + v * 0.62, 4.02 + o) }) } else barrel(X, 7, 17.3, 20.2, 3.9, 3.6, 1.1, stone, stone)
  }
  { // ---- third-base gate building on 20th Street
    const t: XY = [0.753, -0.658], n: XY = [-0.658, -0.753], { X, B, Q } = local([-138.15, -22.1], t, n), c0 = 1.1, H = 6.6, Y: Loc = (u, z, o) => X(u + c0, z, o)
    for (const [a, b] of [[-11, c0 - 6.35], [c0 + 6.35, 11.3]]) { // two shoulders, a louvred head on each
      B(brick, a, b, -14.6, 0, 0, 27.4); B(roof, a + 0.2, b - 0.2, -14.4, -0.2, 27.35, 29.85); B(green, a - 0.25, b + 0.25, -14.85, 0.25, 29.8, 30.3)
      if (detail) { for (const z of [12.6, 14.3, 22.6, 27.05]) B(stone, a - 0.12, b + 0.12, -14.72, 0.12, z, z + 0.4); for (let i = 0; i <= 6; i++) { const u = lerp(a + 0.42, b - 0.42, i / 6); B(green, u - 0.08, u + 0.08, -0.3, -0.05, 27.3, 30) } }
    }
    B(brick, c0 - 6.4, c0 + 6.4, -15.6, -0.5, 0, 31.6); B(window, c0 - 2.4, c0 + 2.4, -15.75, -15.5, 24.05, 28.6)
    barrel(Y, H, 31.8, 35.2, 0.8, -16.6, 0.35, roof); gable(Y, H, 31.8, 35.2, -0.5, 1, 31.55); gable(Y, H, 31.8, 35.2, -15.6, -1, 31.55)
    if (detail) { for (const k of [-3.6, 0, 3.6]) frame(P, Q(c0 + k, -0.5), t, n, 1.2, 15.2, 21.4); for (const z of [12.6, 23.4]) B(stone, c0 - 6.3, c0 + 6.3, -0.6, -0.3, z, z + 0.42) } else B(window, c0 - 4.4, c0 + 4.4, -0.6, -0.36, 15.2, 21.4)
    // open decks between this building and the end of the stand
    const D: XY[] = [[-114.6, 0.2], [-121, 0], [-126.4, -3.4], [-129.6, -5.4], [-121.4, -14.4], [-119.2, -13.2], [-110.2, -4.4]]
    for (const z of detail ? [14.5, 18.2, T - 0.02] : [16.4, T - 0.02]) { slab(D, z - 0.6, z, green, stone); if (detail) for (const [a, b, k] of [[0, 1, 3], [1, 2, 3]]) { const I = grown(D, -0.3); rail(P, I[a], I[b], z, k) } }
    for (const p of detail ? [[-114.9, -0.4], [-120.8, -0.6], [-126, -3.8]] : [[-114.9, -0.4], [-120.8, -0.6]]) post(green, p as XY, 0, 23.5, 0.55, [1, 0])
  }
}

/** Rows of seats on a four-cornered rake, front a → b, back d → c; optionally its body down to z0. */
function rake(P: Parts, a: XY, b: XY, c: XY, d: XY, zf: [number, number], zb: [number, number], aisles: number, detail: boolean, z0: number | null, side: Part, first = 0.14) {
  const { stone, green } = P, up: V3 = [0, 0, 1]
  if (z0 !== null) { const turn = area([a, b, c, d]) < 0 ? -1 : 1; for (const [p, q, y, x] of [[a, b, zf[0], zf[1]], [b, c, zf[1], zb[1]], [c, d, zb[1], zb[0]], [d, a, zb[0], zf[0]]] as [XY, XY, number, number][]) { const n = outN(p, q), s = turn; quad(side, [at3(p, z0), at3(q, z0), at3(q, x), at3(p, y)], [n[0] * s, n[1] * s, 0]) } }
  const Z = (u: number, t: number) => lerp(lerp(zf[0], zf[1], u), lerp(zb[0], zb[1], u), t), X = (u: number, t: number): XY => mix(mix(a, b, u), mix(d, c, u), t)
  if (!detail) { const A = at3(a, zf[0]), C = at3(c, zb[1]); for (const q of [at3(b, zf[1]), at3(d, zb[0])]) quad(green, [A, q, C, C], up); return }
  const depth = (len2(sub2(d, a)) + len2(sub2(c, b))) / 2, n = Math.max(2, Math.round(depth / 2.5)), h = 0.55
  for (let i = 0; i < n; i++) quad(stone, [[0, i], [1, i], [1, i + 1], [0, i + 1]].map(([u, k]) => at3(X(u, k / n), Z(u, k / n))), up)
  for (let i = 0; i < n; i++) for (let k = 0; k < aisles; k++) {
    const t0 = (i + (i ? 0.14 : first)) / n, t1 = (i + 0.95) / n, L = len2(sub2(X(1, t0), X(0, t0))), g = 0.5 / L, u0 = k / aisles + g, u1 = (k + 1) / aisles - g
    if ((u1 - u0) * L < 1) continue
    const f0 = X(u0, t0), f1 = X(u1, t0), k0 = at3(X(u0, t1), Z(u0, t1) - 0.06), k1 = at3(X(u1, t1), Z(u1, t1) - 0.06), z = (u: number, o: number) => Z(u, t0) + o, bk = sub2(X(0.5, t1), X(0.5, t0))
    seat(green, at3(f0, z(u0, -0.15)), at3(f1, z(u1, -0.15)), at3(f0, z(u0, h)), at3(f1, z(u1, h)), k0, k1, [-bk[0], -bk[1], 0])
  }
}

function outfield(P: Parts, all: St[], i4: number, detail: boolean) {
  const { brick, stone, roof, green, window, purple } = P
  const s0 = all[0], s4 = all[i4]
  // the outfield fence, 2.4 m, and the manual scoreboard in right field, 4.9 m
  fence(green, [[-75.7, 44.6], [-38.2, 88.1], [-16.7, 89.7], [19.5, 90], [44.7, 64]], 0, 2.4, -0.4)
  fence(green, [[44.7, 64], [70.3, 42.3]], 0, 4.95, -0.5); fence(green, [[70.3, 42.3], [71.4, 33.7], on(s4, s4.dw + 0.3)], 0, 4.1, -0.4)
  { const c = add2(on(s4, s4.dw + 0.2), [0.3, 0.25]), u: XY = [0.62, 0.78], v: XY = [0.78, -0.952]; slab([add2(add2(c, u, -0.95), v, -0.95), add2(add2(c, u, -0.95), v, 0.95), add2(add2(c, u, 0.95), v, 0.95), add2(add2(c, u, 0.95), v, -0.95)], 0, 4.1, green) } // the pier where it meets the stand
  { // its dark panels in two rows, as frames only
    const a: XY = [44.7, 64], b: XY = [70.3, 42.3], L = len2(sub2(b, a)), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]], ax: [V3, V3, V3] = [[t[0], t[1], 0], [n[0], n[1], 0], [0, 0, 1]], k = detail ? 7 : 1, w = (L - 7) / k
    for (let i = 0; i < k; i++) { const c = add2(add2(a, t, 3.5 + (i + 0.5) * w), n, 0.02); block(window, [c[0], c[1], 3.5], ax, [w / 2 - 0.15, 0.14, 1]) }
    if (detail) for (const z of [2.95, 3.5, 4.05]) { const c = add2(add2(a, t, L / 2), n, 0.1); rod(stone, [c[0], c[1], z], ax, [L / 2 - 3.6, 0.1, 0.04]) }
  }
  // left-field corner of the bowl, the bleachers either side of the bullpen gate, right-field corner
  const f0 = on(s0, s0.dw + 0.35), b0 = on(s0, 8.3), zc = bowlZ(s0, s0.dw)
  const c1: XY = [-100.5, 25], c2: XY = [-99.5, 37], c3: XY = [-93.9, 53.5]
  const f1: XY = [-81.9, 38.1], f2: XY = [-80.6, 39.7] // the rows fan round the corner
  rake(P, f0, f1, c1, b0, [zc, 1], [7.7, 7.7], 1, detail, 0, green); rake(P, f1, f2, c2, c1, [1, 1], [7.7, 7.7], 1, detail, 0, green); rake(P, f2, [-79.2, 41.2], c3, c2, [1, 1], [7.7, 7.7], 1, detail, 0, green)
  fence(green, [f0, [-81.6, 37.9], [-78.9, 40.9]], 0, 1.7, -0.3)
  const g1: XY = [-91.1, 57.9], g2: XY = [-70.2, 82], g3: XY = [-47.6, 106.2]
  rake(P, [-75.9, 45], [-57.3, 66.6], g2, g1, [2.1, 2.1], [7.7, 7.7], 3, detail, 0, green); rake(P, [-57.3, 66.6], [-38.3, 88.6], g3, g2, [2.1, 2.1], [7.7, 7.7], 3, detail, 0, green)
  rake(P, [-38.3, 88.6], [-17, 90.2], [-17, 107.8], g3, [2.1, 2.1], [7.7, 7.7], 2, detail, 0, green)
  rake(P, [45.2, 64.5], [70.3, 43], [82, 43.4], rf(50.5, -0.8), [4.5, 4.5], [5.9, 5.9], 3, detail, 0, green)
  rake(P, [70.6, 42.4], [71.7, 34], on(s4, -0.5), [82, 43.4], [3.3, 3.3], [5.9, 7.6], 1, detail, 0, green)
  // bullpen back wall under the club deck: plain panels where the advertising hangs
  const wallAt = (t: number, d: number, z: number) => at3(rf(t, d), z), axR: [V3, V3, V3] = [[RT[0], RT[1], 0], [RN[0], RN[1], 0], [0, 0, 1]]
  slab([rf(0, 0.4), on(s4, 0.4), on(s4, 8.8), rf(0, 8.8)], 0, WALK, green, stone)
  for (let i = 0; i < (detail ? 7 : 0); i++) block(window, wallAt(5 + i * 6.6, 0.36, 5), axR, [3, 0.12, 1.5])

  // ---- main concourse round the outfield, 7.7 m --------------------------------
  const C: XY[] = [b0, c1, c2, c3, [-94.6, 54.1], [-91.4, 57.7], g1, g2, g3, [-17, 107.8], [-15.3, 111.6], [6.9, 113.3], [13.6, 107.9], rf(0, 8.7), rf(0, 23.4), [30.5, 123.7], [16.2, 135.9], [18.1, 138.1], [9.6, 145.5], [2.2, 137.3], [-6.5, 141.5], [-12.4, 143], [-17.8, 143.4], [-21.5, 143], [-27.7, 141], [-31.5, 139.2], [-39.8, 133.4], [-48.6, 141.2], [-55.7, 133.2], [-53.4, 131.1], [-126, 48.7], [-118.2, 41.9], [-139.3, 18.1], [-121.8, 3.1], [-126.8, -2.9], [-131.9, 1.6], [-131.5, -4], [-121, -14.5], on(s0, 17.6)]
  prism(C, 0, WALK, brick, stone)
  if (detail) { // garage doors and stone base on the Wynkoop side, rails on the edge
    const W = (a: XY, b: XY, us: [number, number, number, number][]) => { const L = len2(sub2(b, a)), e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = away(a, b), ax: [V3, V3, V3] = [[e[0], e[1], 0], [n[0], n[1], 0], [0, 0, 1]]; const x = add2(a, e, -0.08), y = add2(b, e, 0.08); slab([add2(x, n, 0.14), add2(y, n, 0.14), add2(y, n, -0.1), add2(x, n, -0.1)], 6.9, 7.3, stone); for (const [u, w, z0, z1] of us) { const c = add2(a, e, u); block(window, [c[0], c[1], (z0 + z1) / 2], ax, [w / 2, 0.1, (z1 - z0) / 2]); block(stone, [c[0], c[1], z1 + 0.2], ax, [w / 2 + 0.25, 0.22, 0.22]) } }
    W([-139.3, 18.1], [-118.2, 41.9], [[5, 4.5, 2, 6.2], [11.5, 4.5, 2, 6.2], [18, 4.5, 2, 6.2], [25.5, 5, 2, 6.2]]); W([-126, 48.7], [-53.4, 131.1], [[12, 4, 3, 5], [28, 6, 1.4, 6], [44, 3, 3, 5], [58, 3, 3, 5], [72, 7, 1.2, 6.2], [83, 7, 1.2, 6.2], [97, 3, 3, 5]])
    rail(P, [-138.6, 18.1], [-118.6, 40.8], WALK, 10); rail(P, [-138.4, 17.8], [-122.3, 4], WALK, 7)
  }
  const lid = (q: XY[], z1: number, top = stone, z0 = WALK - 0.05) => { prism(q, z0, z1 - 0.45, brick, null); slab(grown(q, 0.22), z1 - 0.45, z1, stone, top) }
  // low buildings along the left-field edge (lidar)
  lid([[-98.6, 79.6], [-90.8, 73.3], [-97, 66.3], [-104.6, 73]], 15.2); lid([[-102.6, 69.2], [-97.6, 64.6], [-102.6, 60], [-107.5, 64.4]], 11.9)
  lid([[-111, 65.2], [-103.6, 58.6], [-118.4, 42.4], [-125.7, 48.9]], 11.5); lid([[-126, 28.2], [-119.6, 22], [-128, 12.4], [-134.8, 18.8]], 11.8)
  lid([[-94.6, 84.1], [-88.7, 78.7], [-48.5, 124.8], [-54, 130.1]], 11.7); lid([[16.4, 135], [27.6, 125], [21.5, 118.6], [10.8, 128.2]], 11.6)
  if (detail) for (const [c, t, hw, hd, z0, z1] of [[[-97.5, 73], [0.755, -0.655], 4.4, 4.2, 15.15, 18], [[-111.5, 50.2], [0.655, 0.755], 4.6, 2.6, 11.45, 14.9]] as [XY, XY, number, number, number, number][]) { // steel shelters
    const n: XY = [-t[1], t[0]], q = (u: number, v: number): XY => add2(add2(c, t, u), n, v)
    for (const u of [-1, 1]) for (const v of [-1, 1]) post(green, q(u * (hw - 0.4), v * (hd - 0.4)), z0, z1 - 0.4, 0.35, t)
    slab([q(-hw, -hd), q(hw, -hd), q(hw, hd), q(-hw, hd)], z1 - 0.5, z1, green, roof)
  }

  // ---- the Rockpile, 14.6 → 25.3 m, a rake on steel over the concourse ----------
  const bk: [number, number, number][] = [[-39.5, 133.5, 23.4], [-31.5, 139.1, 25], [-24.6, 142, 25.2], [-17.8, 143.2, 25.3], [-11, 142.5, 25.1], [-4, 140.2, 25], [4, 136.4, 23.9]]
  const N = bk.length - 1, fx = (i: number) => lerp(-39.5, 4, i / N), yf = 115.8, zf = 14.6
  for (let i = 0; i < N; i++) {
    const a: XY = [fx(i), yf], b: XY = [fx(i + 1), yf], [x0, y0, z0] = bk[i], [x1, y1, z1] = bk[i + 1], n = outN([x0, y0], [x1, y1])
    rake(P, a, b, [x1, y1], [x0, y0], [zf, zf], [z0, z1], 1, detail, null, green)
    quad(green, [at3(a, zf - 1.3), at3(b, zf - 1.3), at3([x1, y1], z1 - 1.4), at3([x0, y0], z0 - 1.4)], [0, 0, -1])
    const o = n[1] < 0 ? -1 : 1; slab([[x0, y0], [x1, y1], [x1 + n[0] * o * 0.25, y1 + n[1] * o * 0.25], [x0 + n[0] * o * 0.25, y0 + n[1] * o * 0.25]], Math.min(z0, z1) - 1.5, Math.max(z0, z1) + 1, green)
  }
  for (const [i, s] of [[0, -1], [N, 1]]) { const f: XY = [fx(i), yf], [x, y, z] = bk[i]; quad(green, [at3(f, zf - 1.3), at3([x, y], z - 1.4), at3([x, y], z), at3(f, zf)], [s, 0, 0]) }
  slab([[-39.5, 113.2], [4, 113.2], [4, yf], [-39.5, yf]], zf - 1.3, zf, green, stone); slab([[-39.5, 113], [4, 113], [4, 113.2], [-39.5, 113.2]], zf - 1.3, zf + 1.1, green)
  if (detail) { slab([[-31, 112.86], [-4, 112.86], [-4, 113.02], [-31, 113.02]], 13.55, 14.6, window); for (const x of [-29, -6.5]) box(window, [x, 131.4, 22.6], [[1, 0, 0], [0, 0.9, 0.42], [0, -0.42, 0.9]], [0.9, 1.3, 0.25], true) }
  for (let i = 0; i <= N; i += detail ? 1 : 3) { // steel legs and, in detail, the raking braces and the flag poles of the league
    const [x, y, z] = bk[i], k = i === 0 ? 0.6 : i === N ? -0.6 : 0
    for (const f of detail ? [0.06, 0.5, 0.95] : [0.1, 0.92]) { const p = mix([fx(i) + k, yf], [x + k, y], f); post(green, p, WALK - 0.05, lerp(zf, z, f) - 1.2, 0.5, [1, 0]) }
    if (detail) { const p = mix([fx(i) + k, yf], [x + k, y], 0.5), q = mix([fx(i) + k, yf], [x + k, y], 0.95); bar(green, at3(p, 8), at3(q, z - 3.5), 0.3) }
  }
  if (detail) for (let i = 0; i < 14; i++) { const f = ((i + 0.5) / 14) * N, k = Math.floor(f), p = mix([bk[k][0], bk[k][1]], [bk[k + 1][0], bk[k + 1][1]], f - k); bar(stone, at3([p[0], p[1] + 0.12], 25.3), at3([p[0], p[1] + 0.12], 29.6), 0.12, 0.12, [1, 0, 0]) }
  // curved pale podium behind it and the ivy wall behind the centre-field garden
  slab([[-15.3, 111.7], [6.9, 111.7], [6.9, 112.8], [-15.3, 112.8]], 0, 14.3, green)
  // two steel stair towers, 25.5 m, on brick
  for (const [c, lift] of [[[-47.75, 133.35], false], [[10.15, 137.75], true]] as [XY, boolean][]) {
    const t: XY = [0.755, -0.655], n: XY = [0.655, 0.755], q = (u: number, v: number): XY => add2(add2(c, t, u), n, v), h = 5.35, cs: XY[] = [q(-h, -h), q(h, -h), q(h, h), q(-h, h)]
    slab(cs.map((p) => add2(c, sub2(p, c), 1.02)), 0, 8.6, brick, stone)
    slab([q(-h - 0.3, -h - 0.3), q(h + 0.3, -h - 0.3), q(h + 0.3, h + 0.3), q(-h - 0.3, h + 0.3)], 24.7, 25.5, green, roof)
    for (let i = 0; i < 4; i++) {
      const a = mix(cs[i], c, 0.04), b = mix(cs[(i + 1) % 4], c, 0.04), m = mix(a, b, 0.5)
      post(green, a, 8.5, 24.8, 0.55, t)
      if (!detail) continue
      post(green, m, 8.5, 24.8, 0.35, t)
      for (const z of [13.6, 18.4, 22.4]) bar(green, at3(a, z), at3(b, z), 0.35, 0.4, [0, 0, 1], false)
      for (const [p, r] of [[a, m], [b, m]] as [XY, XY][]) for (const [z0, z1] of [[8.7, 13.6], [18.4, 13.6], [18.4, 22.4]]) bar(green, at3(p, z0), at3(r, z1), 0.22, 0.22, [0, 0, 1], false)
    }
    if (lift) slab([q(-0.5, -1.6), q(3.6, -1.6), q(3.6, 2.6), q(-0.5, 2.6)], 8.5, detail ? 22 : 24.8, green)
    if (detail) { slab([q(-h + 0.4, -h + 0.5), q(-1.2, -h + 0.5), q(-1.2, h - 0.5), q(-h + 0.4, h - 0.5)], 13.2, 13.6, stone); bar(stone, at3(q(-2.8, -4.4), 8.8), at3(q(-2.8, 3), 13.3), 1.6, 0.3) }
  }
  // foul poles, dugout roofs
  if (detail) { bar(stone, [-76.3, 44.4, 0], [-76.3, 44.4, 25], 0.35, 0.35, [1, 0, 0]); bar(stone, [70.9, 42, 0], [70.9, 42, 25], 0.35, 0.35, [1, 0, 0]) }
  for (const [p, q, top] of [[[-41.6, -24.6], [-23, -47.9], stone], [[11, -47.7], [29.8, -26.1], purple]] as [XY, XY, Part][]) {
    const n = away(p, q), l = len2(sub2(q, p)), t: XY = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], at = (u: number, o: number): XY => add2(add2(p, t, u), n, o), R = (u0: number, u1: number, a: number, b: number): XY[] => [at(u0, a), at(u1, a), at(u1, b), at(u0, b)]
    slab(R(0, l, -0.15, -3.6), detail ? 1.6 : 0, 1.9, green, top) // the roof over the bench, open to the field
    if (detail) for (const u of [0.15, l - 0.15]) slab(R(u - 0.15, u + 0.15, -0.15, -3.4), 0, 1.62, green)
    if (detail) for (let i = 1; i < 6; i++) post(green, at((l * i) / 6, -3.3), 0, 1.65, 0.16, t)
  }
}

/** Upright block letters and figures: width and centre-lines, cap height 1. */
const GLYPH: Record<string, [number, Pt[][]]> = {
  A: [0.62, [[[0, 0], [0.31, 1], [0.62, 0]], [[0.13, 0.34], [0.49, 0.34]]]], B: [0.58, [[[0, 0], [0, 1], [0.42, 1], [0.55, 0.77], [0.42, 0.53], [0, 0.53]], [[0.42, 0.53], [0.58, 0.28], [0.42, 0], [0, 0]]]],
  C: [0.58, [[[0.58, 0.72], [0.44, 1], [0.14, 1], [0, 0.8], [0, 0.2], [0.14, 0], [0.44, 0], [0.58, 0.28]]]], D: [0.6, [[[0, 0], [0, 1], [0.4, 1], [0.6, 0.76], [0.6, 0.24], [0.4, 0], [0, 0]]]],
  E: [0.54, [[[0.54, 1], [0, 1], [0, 0], [0.54, 0]], [[0, 0.52], [0.42, 0.52]]]], F: [0.54, [[[0.54, 1], [0, 1], [0, 0]], [[0, 0.5], [0.42, 0.5]]]], H: [0.58, [[[0, 0], [0, 1]], [[0.58, 0], [0.58, 1]], [[0, 0.5], [0.58, 0.5]]]],
  I: [0.3, [[[0.15, 0], [0.15, 1]], [[0, 0], [0.3, 0]], [[0, 1], [0.3, 1]]]], K: [0.6, [[[0, 0], [0, 1]], [[0.58, 1], [0, 0.42]], [[0.2, 0.62], [0.6, 0]]]], L: [0.52, [[[0, 1], [0, 0], [0.52, 0]]]],
  M: [0.74, [[[0, 0], [0, 1], [0.37, 0.35], [0.74, 1], [0.74, 0]]]], O: [0.6, [[[0.16, 0], [0, 0.2], [0, 0.8], [0.16, 1], [0.44, 1], [0.6, 0.8], [0.6, 0.2], [0.44, 0], [0.16, 0]]]], P: [0.56, [[[0, 0], [0, 1], [0.4, 1], [0.56, 0.75], [0.4, 0.48], [0, 0.48]]]],
  R: [0.6, [[[0, 0], [0, 1], [0.42, 1], [0.58, 0.76], [0.42, 0.5], [0, 0.5]], [[0.34, 0.5], [0.6, 0]]]], S: [0.56, [[[0.56, 0.8], [0.42, 1], [0.14, 1], [0, 0.78], [0.12, 0.56], [0.44, 0.44], [0.56, 0.22], [0.42, 0], [0.14, 0], [0, 0.2]]]], T: [0.6, [[[0, 1], [0.6, 1]], [[0.3, 1], [0.3, 0]]]],
  '0': [0.55, [[[0.15, 0], [0, 0.25], [0, 0.75], [0.15, 1], [0.4, 1], [0.55, 0.75], [0.55, 0.25], [0.4, 0], [0.15, 0]]]], '1': [0.4, [[[0, 0.8], [0.2, 1], [0.2, 0]]]], '2': [0.55, [[[0, 0.75], [0.14, 1], [0.42, 1], [0.55, 0.75], [0, 0], [0.55, 0]]]],
  '3': [0.55, [[[0, 0.85], [0.15, 1], [0.42, 1], [0.55, 0.76], [0.3, 0.54], [0.55, 0.28], [0.42, 0], [0.12, 0], [0, 0.16]]]], '4': [0.58, [[[0.42, 0], [0.42, 1], [0, 0.3], [0.58, 0.3]]]], '5': [0.55, [[[0.52, 1], [0.05, 1], [0.03, 0.56], [0.4, 0.6], [0.55, 0.32], [0.4, 0], [0, 0.08]]]],
  '6': [0.55, [[[0.48, 0.95], [0.2, 0.95], [0, 0.6], [0, 0.22], [0.15, 0], [0.42, 0], [0.55, 0.28], [0.4, 0.54], [0.03, 0.42]]]], '7': [0.55, [[[0, 1], [0.55, 1], [0.2, 0]]]],
  '8': [0.55, [[[0.15, 0.53], [0.02, 0.76], [0.15, 1], [0.4, 1], [0.53, 0.76], [0.4, 0.53], [0.55, 0.26], [0.4, 0], [0.15, 0], [0, 0.26], [0.15, 0.53]]]], '9': [0.55, [[[0.07, 0.05], [0.35, 0.05], [0.55, 0.4], [0.55, 0.78], [0.4, 1], [0.13, 1], [0, 0.72], [0.15, 0.46], [0.52, 0.58]]]],
}
/** The clock's figures, 0.5 wide, in as few strokes as they read with. */
const DIGIT: Record<string, Pt[][]> = {
  '0': [[[0, 0], [0, 1], [0.5, 1], [0.5, 0], [0, 0]]], '1': [[[0.25, 1], [0.25, 0]]], '2': [[[0, 1], [0.5, 1], [0.5, 0.6], [0, 0], [0.5, 0]]], '3': [[[0, 1], [0.5, 1], [0.5, 0], [0, 0]], [[0.12, 0.5], [0.5, 0.5]]],
  '4': [[[0.38, 0], [0.38, 1], [0, 0.32], [0.55, 0.32]]], '5': [[[0.5, 1], [0, 1], [0, 0.55], [0.5, 0.55], [0.5, 0], [0, 0]]], '6': [[[0.45, 1], [0, 0.6], [0, 0], [0.5, 0], [0.5, 0.5], [0, 0.5]]], '7': [[[0, 1], [0.5, 1], [0.15, 0]]],
  '8': [[[0, 0], [0, 1], [0.5, 1], [0.5, 0], [0, 0]], [[0, 0.5], [0.5, 0.5]]], '9': [[[0.05, 0], [0.5, 0.4], [0.5, 1], [0, 1], [0, 0.5], [0.5, 0.5]]],
}
/** A line of letters: their centre-lines and the whole width, cap height 1. */
function word(txt: string, gap: number) {
  let u = 0; const paths: Pt[][] = []
  for (const ch of txt) { if (ch === ' ') { u += 0.45; continue } const [w, p] = GLYPH[ch]; for (const q of p) paths.push(q.map(([a, b]) => [a + u, b] as Pt)); u += w + gap }
  return { paths, w: u - gap }
}

/**
 * The left-field scoreboard as rebuilt after 2016 (photo 2 Aug 2022): one screen cut to the line
 * of the mountains, traced from the panorama of 2 August 2022, ROCKIES on an
 * arch over it and the light tower behind. Only plain frames for the
 * advertising panels either side.
 */
function board(P: Parts, detail: boolean) {
  const { stone, green, window, lamp, purple } = P
  const o: XY = [-68, 100], e: XY = [0.655, 0.7556], f: XY = [0.7556, -0.655] // along the board to the reader's right, toward the field
  const X = (s: number, r: number, z: number): V3 => at3(add2(add2(o, e, s), f, r), z), ax: [V3, V3, V3] = [[e[0], e[1], 0], [f[0], f[1], 0], [0, 0, 1]]
  const B = (p: Part, s0: number, s1: number, r0: number, r1: number, z0: number, z1: number) => block(p, X((s0 + s1) / 2, (r0 + r1) / 2, (z0 + z1) / 2), ax, [(s1 - s0) / 2, (r1 - r0) / 2, (z1 - z0) / 2])
  const px = (q: number[][]): XY[] => q.map(([x, y]) => [(x - 730) * 0.0537 - 0.5, 10 + (960 - y) / 21])
  const plate = (part: Part, q: XY[], r0: number, r1: number) => {
    const c = area(q) > 0 ? q : [...q].reverse()
    for (const [i, j, k] of triangulate(c)) for (const [r, s] of [[r1, 1], [r0, -1]]) quad(part, [i, j, k, k].map((n) => X(c[n][0], r, c[n][1])), [f[0] * s, f[1] * s, 0])
    c.forEach((p, i) => { const g = c[(i + 1) % c.length]; quad(part, [X(p[0], r0, p[1]), X(g[0], r0, g[1]), X(g[0], r1, g[1]), X(p[0], r1, p[1])], [e[0] * (g[1] - p[1]), e[1] * (g[1] - p[1]), -(g[0] - p[0])]) })
  }
  const rim = [[395, 960], [395, 560], [420, 507], [462, 507], [478, 517], [535, 493], [590, 500], [607, 517], [640, 470], [665, 440], [700, 395], [745, 350], [765, 380], [800, 365], [815, 390], [805, 430], [820, 445], [840, 490], [870, 520], [925, 545], [955, 535], [970, 560], [1000, 555], [1035, 580], [1042, 572], [1065, 615], [1065, 960]]
  const pane = [[411, 946], [411, 566], [430, 524], [457, 523], [476, 535], [537, 510], [585, 517], [613, 536], [655, 480], [713, 407], [746, 374], [762, 399], [795, 385], [798, 392], [788, 433], [806, 456], [825, 500], [862, 534], [922, 562], [948, 553], [962, 577], [995, 571], [1032, 598], [1050, 626], [1050, 946]]
  const few = (q: number[][], keep: number[]) => (detail ? q : keep.map((i) => q[i]))
  plate(green, px(few(rim, [0, 1, 2, 7, 11, 13, 17, 25, 26])), -0.7, 0)
  plate(window, px(few(pane, [0, 1, 2, 7, 10, 12, 16, 23, 24])), -0.1, 0.14)
  // steel behind and beside it, standing on the concourse
  const legs = detail ? [-19.4, -12, -5.6, 4.6, 12, 18.4] : [-19.2, 18.2]
  for (const s of legs) {
    const top = Math.abs(s) > 18 ? 30.3 : 29
    for (const r of detail ? [-1.1, -4.3] : [-2.6]) bar(green, X(s, r, WALK - 0.05), X(s, r, top), 0.5, detail ? 0.5 : 1.2, ax[0])
    if (detail) for (let z = 9.5; z < top - 6; z += 6.6) { bar(green, X(s, -1.1, z), X(s, -4.3, z + 6.5), 0.22, 0.22, ax[0], false); bar(green, X(s, -1.1, z), X(s, -4.3, z), 0.25, 0.25, ax[0], false) }
  }
  for (const z of detail ? [12, 18, 24, 29] : [24]) bar(green, X(-19.4, -4.3, z), X(18.4, -4.3, z), 0.35)
  B(green, -18.4, 17.4, -4.4, -0.6, 28.9, 29.1)
  // the light tower: two shafts, the letters between them, the rack on top
  for (const [s0, s1] of [[-8.4, -5.8], [4.6, 7]]) {
    for (const s of detail ? [s0, s1] : [(s0 + s1) / 2]) for (const r of detail ? [-1.1, -3.4] : [-2.2]) bar(green, X(s, r, 28.9), X(s, r, 45.2), detail ? 0.35 : 0.8, detail ? 0.35 : 0.8, ax[0])
    if (detail) for (let z = 29.4; z < 44; z += 3.9) { bar(green, X(s0, -1.1, z), X(s1, -1.1, z + 3.8), 0.2, 0.2, ax[1], false); bar(green, X(s0, -1.1, z), X(s1, -1.1, z), 0.25, 0.25, ax[1], false); bar(green, X(s0, -3.4, z), X(s0, -1.1, z), 0.2, 0.2, [0, 0, 1], false); bar(green, X(s1, -3.4, z), X(s1, -1.1, z), 0.2, 0.2, [0, 0, 1], false) }
  }
  B(green, -8.6, 7.2, -3.5, -0.9, 45, 45.3)
  for (const s of detail ? [-5.8, -0.4, 5] : [-5.4, 4.6]) bar(green, X(s, -2, 45.2), X(s, -2, 55.6), 0.32, 0.32, ax[0])
  if (detail) for (let i = 0; i < 5; i++) { const z = 47.9 + i * 1.62; B(green, -5.9, 5.1, -1.95, -1.2, z - 0.12, z + 0.08); B(lamp, -5.7, 4.9, -1.5, -0.95, z + 0.2, z + 1.05) } else { B(green, -5.9, 5.1, -2.2, -1.3, 47.6, 55.4); B(lamp, -5.6, 4.8, -1.35, -1.1, 47.9, 55.1) }
  if (detail) { bar(green, X(-5.8, -2, 45.3), X(-0.4, -2, 47.8), 0.18); bar(green, X(-0.4, -2, 45.3), X(5, -2, 47.8), 0.18) }
  { // ROCKIES, the first and last letters larger, on a rising arch
    const w = [2.7, 1.9, 1.9, 1.95, 0.9, 1.75, 2.3], gap = 0.33; let s = -7.9
    if (!detail) strokes(purple, [[[-7.9, 39.6], [-3.6, 40.6], [2.6, 40.6], [6.9, 39.6]]], { width: 2.4, depth: 0.4, back: true, place: (u, v, d) => X(u, -0.75 + d, v) })
    else [...'ROCKIES'].forEach((ch, i) => {
      const big = i === 0 || i === 6, g = GLYPH[ch], c = s + w[i] / 2, lift = 1.5 * (1 - (c / 8) ** 2), z0 = big ? 38 : 38.3 + lift, h = big ? 4 : 2.35, s0 = s
      strokes(purple, g[1], { width: big ? 0.24 : 0.26, depth: 0.45, back: true, place: (u, v, d) => X(s0 + 0.25 + (u / g[0]) * (w[i] - 0.5), -0.75 + d, z0 + 0.15 + v * (h - 0.3)) })
      s += w[i] + gap
    })
    for (const z of detail ? [38.6, 42.7] : []) bar(green, X(-8.4, -1.05, z), X(7, -1.05, z), 0.25)
  }
  // plain advertising frames either side
  for (const [a, b] of [[-31.4, -20.6], [20.2, 30.6]]) {
    for (const [z0, z1] of detail ? [[14.2, 18.6], [19, 23.6]] : [[14.2, 23.6]]) { B(green, a, b, -0.5, 0, z0, z1); B(window, a + 0.35, b - 0.35, -0.1, 0.12, z0 + 0.35, z1 - 0.35) }
    for (const s of detail ? [a + 0.3, (a + b) / 2, b - 0.3] : [a + 0.4, b - 0.4]) { bar(green, X(s, -0.7, WALK - 0.05), X(s, -0.7, 23.6), 0.4, 0.4, ax[0]); if (detail) { bar(green, X(s, -3.2, WALK + 3.9), X(s, -0.8, 21.5), 0.28, 0.28, ax[0]) } }
  }
  void stone
}

/** The three light racks on the canopy's back edge, 53.6 m (lidar). */
function lights(P: Parts, detail: boolean) {
  const { green, lamp } = P
  const R: [XY, XY, number][] = [[[-95.8, -38.8], [-56.2, -85.1], 6], [[41.7, -82.5], [82.3, -35.7], 6], [[35.5, 112.9], [65.1, 87.3], 4]]
  for (const [a, b, n] of R) {
    const L = len2(sub2(b, a)), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], w = away(a, b), N: XY = [-w[0], -w[1]], ax: [V3, V3, V3] = [[t[0], t[1], 0], [N[0], N[1], 0], [0, 0, 1]]
    const X = (u: number, o: number, z: number): V3 => at3(add2(add2(a, t, u), N, o), z)
    for (let i = 0; i < n; i++) {
      const c = lerp(1.1, L - 1.1, i / (n - 1))
      for (const o of detail ? [-1, 1] : [0]) rod(green, X(c + o, 0, 45.2), ax, [detail ? 0.26 : 0.55, 0.32, 8.2])
      if (detail) for (let k = 0; k < 3; k++) { const z = 39 + k * 3.8; bar(green, X(c - 1, 0, z + (k % 2 ? 3.7 : 0)), X(c + 1, 0, z + (k % 2 ? 0 : 3.7)), 0.18, 0.18, [0, 0, 1], false); rod(green, X(c, 0, z + 3.75), ax, [0.8, 0.14, 0.12], false) }
    }
    for (const z of detail ? [50.6, 53.4] : []) { rod(green, X(L / 2, 0, z), ax, [L / 2, 0.3, 0.2]); if (detail) rod(green, X(L / 2, 1.5, z), ax, [L / 2, 0.16, 0.12]) }
    if (detail) {
      const k = Math.round(L / 5.4)
      for (let i = 0; i < k; i++) { const u = lerp(0.2, L - 0.2, i / k), v = lerp(0.2, L - 0.2, (i + 1) / k); bar(green, X(u, 0, i % 2 ? 53.4 : 50.6), X(v, 0, i % 2 ? 50.6 : 53.4), 0.16, 0.16, [0, 0, 1], false) }
      for (let i = 0; i <= n; i++) for (const z of [50.6, 53.4]) bar(green, X(lerp(0.3, L - 0.3, i / n), 0.2, z), X(lerp(0.3, L - 0.3, i / n), 1.45, z), 0.14, 0.14, [0, 0, 1], false)
      for (const z of [51.4, 52.6]) { rod(lamp, X(L / 2, 1.75, z), ax, [L / 2 - 0.5, 0.16, 0.36]); rod(green, X(L / 2, 1.5, z), ax, [L / 2 - 0.4, 0.12, 0.45]) }
      rod(green, X(L / 2, 0.75, 54.2), ax, [L / 6, 0.7, 0.12]); for (const s of [-1, 1]) for (const o of [0.1, 1.4]) rod(green, X(L / 2 + (s * L) / 6.4, o, 53.8), ax, [0.12, 0.12, 0.45])
    } else { rod(green, X(L / 2, 0.7, 52), ax, [L / 2 - 0.4, 0.25, 1.3]); rod(lamp, X(L / 2, 1.05, 52), ax, [L / 2 - 0.7, 0.14, 1]) }
  }
}

// ---------------------------------------------------------------------------
// Night: the brick is washed with light from below the copings; glass, the
// screens and the lamp racks glow.
const floodBrick = (p: V3, n: V3) => (Math.abs(n[2]) > 0.5 ? 0 : p[2] < 25 ? 0.5 : 0.25)
const materials = (P: Parts) => [
  { part: P.brick, material: { ...finish('coors-brick', 0xb87561), floodlight: floodBrick } },
  { part: P.stone, material: PALETTE.stone },
  { part: P.roof, material: PALETTE.roof },
  { part: P.green, material: finish('coors-green', 0x5c756c) },
  { part: P.window, material: PALETTE.window },
  { part: P.lamp, material: FLOODLIGHT },
  { part: P.purple, material: finish('coors-purple', 0x7d6aa8) },
]
if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = materials(build(detail)), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    console.log(detail ? 'detail' : 'low', parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
    const glb = writeGlb('Coors Field', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 4, osm: 'relation/4423251', height: 55.6,
    })
    const out = new URL(`../models/den-coors-field${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    writeFileSync(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1500000 : 250000)) if (!process.env.OVER) throw new Error('Budget exceeded')
  }
}
