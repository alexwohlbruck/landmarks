/**
 * Globe Life Field (Texas Rangers, 2020, HKS), Arlington, Texas:
 * procedural, CC0-1.0.
 * bun generators/dal-globe-life-field.ts
 * Writes models/dal-globe-life-field.glb and .detail.glb.
 *
 * What makes it Globe Life Field: the huge pale sliding roof, a gable with
 * near-vertical end walls and a clear stripe along its flat top; the long
 * brick wing on the north side, 21 tall piers on limestone feet with dark
 * glass between them, one great arch at its east end, and the open steel
 * truss and canopy on its roof that carry the north rail out past the
 * building; the south rail on open steel legs; limestone blocks east and
 * west; the glass band under the fixed roof's edge on the east. The roof is
 * drawn closed, so the bowl is hidden and left out.
 *
 * Frame: bearing 0, built north-up (x east, y north). The anchor is the area
 * centroid of OSM way/704674261, -97.084199 32.747465.
 *
 * Ground: y = 0 is the field. Published: "the playing surface is anywhere
 * from 50' to 75' below street level", because the ground round it slopes
 * (Joe Mock, baseballparks.com, "Globe Life Field", 2018); Walter P Moore
 * gives 70 ft and a site falling 40 ft. Catalog `elevation` is 0: the map's
 * terrain was flown during the dig and already shows it, a flat floor with the
 * ground at the walls 9 to 22 m above it, so y = 0 stands on that floor. The earlier
 * -15.2 counted the dig twice and buried the facades. The walls run down to
 * y = 0, out of sight behind the slopes of the dig.
 *
 * Heights are measured from photos, not surveyed: the building is newer than
 * the only lidar here (TX_Pecos_Dallas_B3_2018, flown during the dig). Two
 * photos, the 2026 view from the west and the 2020 drone view from the
 * north-east, were solved together for their cameras against the OSM and NAIP
 * plan, with the published roof top, 278 ft (84.7 m) above the field, as the
 * anchor. Fit error: 1-3 px at most points; in the west view 8-15 px (up to
 * 3 m) at the roof's folds and south eave and 20 px (about 4 m along the wall)
 * at the building's south-west corner. A third photo (Barera, June 2020),
 * solved afterwards against those results, agrees to 5-28 px of 3840, about
 * 0.3-1.3 m at its distance. The roof's south-east corner is the weakest:
 * the photos put its eave up to 5 m further out than the aerial does.
 *  - the sliding roof (NAIP, tall parts shifted back by their lean): 121 m
 *    wide, both ends skewed 12 degrees, eaves at y = 102 and -103, folds at
 *    y = 38.8 and -17.2; heights 56.3 m at the north eave, 82 and 84.7 m at
 *    the folds, 52 m at the south eave; the clear stripe lies between the folds;
 *  - the fixed roof 48 m on the west, from 58.6 m at the sliding roof's foot
 *    down to 43.4-46 m over the glass on the east;
 *  - the north wing: x = -222 to 122, brick to 42.6 m, cornice to 45.5 m,
 *    limestone feet to 22 m, piers 16.4 m apart, the canopy at 53.6 m;
 *  - the south rail's truss 34-42.2 m; the limestone walls to 33 m; the
 *    skylight cushions behind the west wall 35.4-39.4 m.
 * The plan meets the OSM outline on the west wall, the east front, the north
 * wing and both rails.
 * Published besides: the rail trusses 675 ft long and 650 ft apart
 * (baseballparks.com); the stripe 650 by 180 ft (walterpmoore.com).
 *
 * Photos (Wikimedia Commons), compared against the renders:
 * - "Dallas, Texas (55309000077).jpg" (2026), DHSgov, public domain: the west
 *   https://commons.wikimedia.org/wiki/File:Dallas,_Texas_(55309000077).jpg
 * - "Globelifefield june2020.jpg", Drone To Fly, CC BY 3.0: the north-east
 *   corner from above the street
 *   https://commons.wikimedia.org/wiki/File:Globelifefield_june2020.jpg
 * - "Arlington June 2020 5 (Globe Life Field).jpg", Michael Barera,
 *   CC BY-SA 4.0: the whole east front, the north wing's piers and truss
 *   https://commons.wikimedia.org/wiki/File:Arlington_June_2020_5_(Globe_Life_Field).jpg
 * - "Globe Life Field exterior 2025.jpg", BullDawg2021, CC BY 4.0: the
 *   north-east corner
 *   https://commons.wikimedia.org/wiki/File:Globe_Life_Field_exterior_2025.jpg
 * - "Globe Life Field Exterior 2024.jpg", Brycenrichter, CC0: the north
 *   entrance at night, the lit canopy
 *   https://commons.wikimedia.org/wiki/File:Globe_Life_Field_Exterior_2024.jpg
 * - Plan: USGS NAIP orthophoto (public domain) and OSM.
 *
 * Colours: pale grey roof, white cushions, red-brown brick, limestone, dark
 * steel. The big T on the east end is drawn in the brick's red on white with
 * a dark shadow; the name signs over the east and north entrances in white.
 * Estimated: the whole south wall and the south-east pavilion (no photo; plan
 * from OSM, the pavilion's height from the 2020 photo's skyline), the depth of
 * the portico beside the south rail and its piers, the joints and bars.
 * Left out: the bowl (hidden), banners and advertising, the name painted flat
 * on the two roof slopes, plazas and stairs, the plant building on the south
 * side (OSM way/704674260, the map's own).
 * Night: the glass glows; the canopy over the north wing is lit from below.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { finishGlb, writeModel, triangulate, ccw, type XY } from './sea-tacoma-union-station'
import { quad, prism } from './dc-nationals-park'
import { beam, block, mix, solid } from './phl-lincoln-financial-field'
import { Pen, strokes, type Pt } from './lettering'

type Parts = { roof: Part; white: Part; brick: Part; stone: Part; win: Part; steel: Part }
type YZ = [number, number]

// ---------------------------------------------------------------- the measured lines
// The sliding roof: a gable over a parallelogram, its two ends skewed 12 degrees.
const WX = (y: number) => -45 - 0.22 * y // its west end wall
const EX = (y: number) => 76.4 - 0.22 * y // its east end wall
const TOP: YZ[] = [[102, 56.3], [38.8, 82], [-17.2, 84.7], [-103, 52]] // eave, two folds, eave (y, height)
const at = (l: YZ[], y: number) => { for (let i = 0; i < l.length - 1; i++) if (y >= l[i + 1][0] - 1e-9) { const t = (l[i][0] - y) / (l[i][0] - l[i + 1][0]); return mix(l[i][1], l[i + 1][1], t) } return l[l.length - 1][1] }
const top = (y: number) => at(TOP, y)
const SOFFIT_N = 54.2, SOFFIT_S = 50.6
const FOOT: YZ[] = [[90, 50.4], [37.5, 58.1], [-20, 58.6], [-50, 54.4], [-79, 50.3]] // where the east end wall meets the fixed roof
const WY = (y: number) => -120 + (92 - y) * 0.123 // the west wall (OSM)
const E0: XY = [112, 88], EU: XY = [0.2393, -0.9709], EN: XY = [0.9709, 0.2393] // the east front (OSM): along it to the south, out of it
const EP = (s: number, o = 0): XY => [E0[0] + EU[0] * s + EN[0] * o, E0[1] + EU[1] * s + EN[1] * o]
const NA: XY = [-222, 107], NB: XY = [122, 105] // the north wing's front (OSM)
const NY = (x: number) => mix(NA[1], NB[1], (x - NA[0]) / (NB[0] - NA[0]))
const NS = (x: number) => (x < -120 ? 93 : mix(93, 88, (x + 120) / 242)) // its rear
const WALL = 33, UP = 48, CORN0 = 42.6, CORN = 45.5, STONE = 22

/** A face over a polygon in a vertical plane (or any plane), triangulated through its (u, v) outline. */
function plate(p: Part, uv: XY[], f: (u: number, v: number) => V3, hint: V3) {
  const q = ccw(uv)
  for (const [i, j, k] of triangulate(q)) quad(p, [f(...q[i]), f(...q[j]), f(...q[k]), f(...q[k])], hint)
}
const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]
const wall = (p: Part, a: XY, b: XY, z0: number, z1: number, n: XY) => quad(p, [v3(a, z0), v3(b, z0), v3(b, z1), v3(a, z1)], [n[0], n[1], 0])

function build(D: boolean): Parts {
  const p: Parts = { roof: new Part(), white: new Part(), brick: new Part(), stone: new Part(), win: new Part(), steel: new Part() }
  slidingRoof(p, D)
  fixedBody(p, D)
  west(p, D)
  east(p, D)
  northWing(p, D)
  south(p, D)
  if (D) signs(p)
  return p
}

// ---------------------------------------------------------------- the sliding roof
function slidingRoof(p: Parts, D: boolean) {
  const { roof, white, steel } = p
  for (let i = 0; i < 3; i++) {
    const [ya, za] = TOP[i], [yb, zb] = TOP[i + 1], strip = i === 1
    // the clear stripe: a row of cushions, each a low barrel (NAIP: about 40)
    const n = strip && D ? 40 : 1, f = (y: number, t: number) => mix(WX(y), EX(y), t)
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n, tm = (t0 + t1) / 2, up = n > 1 ? 0.45 : 0
      const P = (y: number, z: number, t: number, h = 0): V3 => [f(y, t), y, z + h]
      if (!up) quad(strip ? white : roof, [P(ya, za, t0), P(ya, za, t1), P(yb, zb, t1), P(yb, zb, t0)], [0, 0, 1])
      else {
        const y0 = ya - 0.6, y1 = yb + 0.6, z0 = top(y0), z1 = top(y1)
        for (const [a, ha, b, hb] of [[t0, 0, tm, up], [tm, up, t1, 0]]) quad(white, [P(y0, z0, a, ha), P(y0, z0, b, hb), P(y1, z1, b, hb), P(y1, z1, a, ha)], [0, 0, 1])
        for (const [y, z, yo, zo, s] of [[y0, z0, ya, za, 1], [y1, z1, yb, zb, -1]]) quad(white, [P(yo, zo, t0), P(yo, zo, t1), P(y, z, tm, up), P(y, z, tm, up)], [0, s, 1]), quad(white, [P(yo, zo, t0), P(y, z, tm, up), P(y, z, t0), P(y, z, t0)], [0, s, 1]), quad(white, [P(yo, zo, t1), P(y, z, tm, up), P(y, z, t1), P(y, z, t1)], [0, s, 1])
      }
    }
  }
  // the eaves: a fascia and a soffit back to the rails
  for (const [y, z0, yi] of [[102, SOFFIT_N, 88], [-103, SOFFIT_S, -99]]) {
    const s = Math.sign(y), a: XY = [WX(y), y], b: XY = [EX(y), y], c: XY = [EX(yi), yi], d: XY = [WX(yi), yi]
    wall(roof, a, b, z0, top(y), [0, s])
    quad(roof, [v3(a, z0), v3(b, z0), v3(c, z0), v3(d, z0)], [0, 0, -1])
    wall(steel, d, c, s > 0 ? CORN - 0.7 : UP - 0.5, z0, [0, s])
    // the bogies the roof runs on
    if (D) for (let k = 0; k < 9; k++) { const x = mix(a[0], b[0], (k + 0.5) / 9); block(steel, [x + 0.22 * (y - (s > 0 ? 97 : -101)), s > 0 ? 97 : -101], [1, 0], 2.2, 1, s > 0 ? 53.5 : 47.9, z0 + 0.05) }
  }
  // the two end walls; under a band along the top the cladding steps back (photos)
  for (const [X, s] of [[EX, 1], [WX, -1]] as const) {
    const n: V3 = [s, 0.22 * s, 0], bot = (y: number) => (y > 88 ? SOFFIT_N : y < -99 ? SOFFIT_S : s > 0 && y < 90 && y > -79 ? at(FOOT, y) - 1.5 : UP - 0.5)
    const T = TOP.map(([y, z]): XY => [y, z])
    const low: XY[] = s > 0
      ? [[-103, SOFFIT_S], [-99, SOFFIT_S], [-99, 43], [-79, 43], [-79, 48.8], ...[...FOOT].reverse().slice(1, 4).map(([y, z]): XY => [y, z - 1.5]), [88, 48.9], [88, SOFFIT_N], [102, SOFFIT_N]]
      : [[-103, SOFFIT_S], [-99, SOFFIT_S], [-99, UP - 0.5], [88, UP - 0.5], [88, SOFFIT_N], [102, SOFFIT_N]]
    void bot
    plate(roof, [...T, ...low], (y, z) => [X(y), y, z], n)
    if (!D) continue
    // the band: proud of the wall, 6.4 m deep on the east, down to a kinked seam on the west
    const seam: YZ[] = s > 0 ? [[101.5, 54.3], [81.4, 57.9], [38.2, 76.2], [-19.5, 77.9], [-102.5, 50.7]] : [[101.5, 54.3], [72.3, 56.9], [36.4, 63], [-17.7, 63.8], [-93.3, 49.1], [-98.8, 48.1]]
    const o = 0.55, F = (y: number, z: number, d: number): V3 => [X(y) + s * d, y + 0.22 * s * d, z], ys = [...new Set([...TOP, ...seam].map(([y]) => y))].filter((y) => y <= seam[0][0] && y >= seam[seam.length - 1][0]).sort((a, b) => b - a)
    const tO = (y: number) => top(y + 0.22 * s * o) // its outer edge, on the roof's slope
    for (let i = 0; i < ys.length - 1; i++) {
      const a = ys[i], b = ys[i + 1], za = at(seam, a), zb = at(seam, b)
      quad(roof, [F(a, za, o), F(b, zb, o), F(b, tO(b), o), F(a, tO(a), o)], n)
      quad(steel, [F(a, za, 0), F(b, zb, 0), F(b, zb, o), F(a, za, o)], [0, 0, -1])
      quad(roof, [F(a, top(a), 0), F(b, top(b), 0), F(b, tO(b), o), F(a, tO(a), o)], [0, 0, 1])
      // the dark joint under the band
      beam(steel, F(a, za - 0.25, 0.08), F(b, zb - 0.25, 0.08), 0.3, 0.26)
    }
    for (const [y, k] of [[ys[0], 1], [ys[ys.length - 1], -1]]) quad(roof, [F(y, at(seam, y), 0), F(y, at(seam, y), o), F(y, tO(y), o), F(y, top(y), 0)], [0, k, 0])
    if (s > 0) {
      // cushions: vertical ribs, 3.6 m apart, on the band and on the wall
      for (let y = 96; y > -101; y -= 3.6) {
        const zs = at(seam, y), zt = top(y); if (zt - zs > 1) beam(white, F(y, zs + 0.1, o), F(y, zt - 0.1, o), 0.22, 0.22)
        const zf = y > -79 && y < 88 ? at(FOOT, y) - 0.3 : NaN; if (zs - 0.6 - zf > 1.2) beam(white, F(y, zf, 0), F(y, zs - 0.5, 0), 0.22, 0.22)
      }
    } else for (const z of [57, 69.5, 76]) { // the pale joints between the panels
      const c = TOP.map(([y, h], i) => [y, h, TOP[i + 1]] as const), hit: number[] = []
      for (const [y, h, nx] of c) if (nx && (h - z) * (nx[1] - z) < 0) hit.push(mix(y, nx[0], (z - h) / (nx[1] - h)))
      if (z > 60) beam(white, F(hit[0] - 0.8, z, o), F(hit[1] + 0.8, z, o), 0.18, 0.18)
      else { beam(white, F(60, z, 0), F(-46, z, 0), 0.18, 0.18) }
    }
  }
  if (!D) return
  // seams over the two opaque slopes, and the raised edges beside the stripe
  for (const [i, m] of [[0, 4], [2, 6]]) for (let k = 1; k < m; k++) { const y = mix(TOP[i][0], TOP[i + 1][0], k / m), z = top(y) + 0.02; beam(white, [WX(y) + 0.3, y, z], [EX(y) - 0.3, y, z], 0.3, 0.2) }
  for (const i of [1, 2]) { const [y, z] = TOP[i]; beam(roof, [WX(y), y, z + 0.1], [EX(y), y, z + 0.1], 0.9, 0.7) }
  for (const [x, y] of [[8, 11], [-40, -4]]) beam(steel, [x, y, 82], [x, y, 91], 0.22, 0.22)
}

// ---------------------------------------------------------------- the fixed building under it
const UW: XY[] = [[WY(92.8) + 20, 92.8], [WY(-91) + 20, -91], [-48, -104]] // the blank upper wall, set back
function fixedBody(p: Parts, D: boolean) {
  const { roof, white } = p
  // closed up to the fixed roof west of the sliding one
  const S0: XY = [EX(-104) - 0.1, -104], S1: XY = [EX(-79) - 0.1, -79]
  wall(roof, UW[0], UW[1], WALL, UP, [-1, 0]); wall(roof, UW[1], UW[2], WALL, UP, [-1, -1]); wall(roof, UW[2], S0, WALL, UP, [0, -1])
  wall(roof, S0, S1, 0, UP, [1, 0])
  wall(roof, UW[0], [WX(92) + 1.5, 92], WALL, UP, [0, 1])
  // the strip between the north rail's wall and the brick wing's roof
  wall(roof, [WX(92) + 1.5, 92], [WX(88) + 1.5, 87.95], WALL, UP, [1, 0])
  quad(roof, [[WX(88) + 1, 87.94, CORN - 0.6], [EX(88) + 0.2, 87.94, CORN - 0.6], [EX(88) + 0.2, NS(EX(88) + 0.2), CORN - 0.6], [WX(88) + 1, NS(WX(88) + 1), CORN - 0.6]], [0, 0, 1])
  quad(roof, [[EX(90) - 0.4, 90, CORN0], [EX(87.95) - 0.4, 87.95, CORN0], [EX(87.95) - 0.4, 87.95, 50.7], [EX(90) - 0.4, 90, 50.4]], [-1, 0, 0])
  plate(white, [...UW, [WX(-104) + 1.5, -104], [WX(92) + 1.5, 92]], (x, y) => [x, y, UP], [0, 0, 1])
  plate(roof, [[WX(-104) + 1.5, -104], [EX(-104), -104], [EX(-79), -79], [WX(-79) + 1.5, -79]], (x, y) => [x, y, UP], [0, 0, 1])
  if (D) {
    // the parapet, and the machines behind it
    beam(white, [UW[0][0] - 0.1, UW[0][1], UP], [UW[1][0] - 0.1, UW[1][1], UP], 0.7, 0.5); beam(white, v3(UW[1], UP), v3(UW[2], UP), 0.7, 0.5)
    for (const [y, w] of [[21, 4.5], [-33, 4], [-54, 3]]) block(white, [WY(y) + 25, y], [0.12, -1], w, 2, UP - 0.1, UP + 3)
    // the louvred opening at its north end
    const u: XY = [0.123, -0.992], c = (y: number): XY => [WY(y) + 20, y]
    block(p.steel, c(72.6), u, 5.8, 0.12, 40.4, 45.3)
  }
}

// ---------------------------------------------------------------- the west front (the 2026 view)
function west(p: Parts, D: boolean) {
  const { roof, white, stone, win, steel } = p, u: XY = [0.122, -0.9925], n: XY = [-0.9925, -0.122]
  const W = (y: number, o = 0): XY => [WY(y) + n[0] * o, y + n[1] * o]
  const y0 = 92.5, y1 = -91, gN = 21, gS = -27
  // limestone, the glazed middle, limestone
  wall(stone, W(y0), W(gN), 0, WALL, n); wall(win, W(gN), W(gS), 0, WALL, n); wall(stone, W(gS), W(y1), 0, WALL, n)
  // on past the south truss
  const SW: XY = [-97, -103]
  wall(stone, W(y1), SW, 0, WALL, [-1, 0])
  // the terrace over it and the cushions along its back
  plate(roof, [W(y0), W(y1), SW, [-57, -103], [-57, -99.5], UW[1], UW[0]], (x, y) => [x, y, WALL + 1], [0, 0, 1])
  for (const [a, b] of [[W(y0, 0.15), W(y1, 0.15)], [W(y1, 0.15), [SW[0] - 0.15, SW[1]]]] as [XY, XY][]) beam(steel, v3(a, WALL + 0.7), v3(b, WALL + 0.7), 0.7, 1.4)
  const cy = (k: number) => 84 - k * 3.2, N = 52, C = (y: number, d: number, z: number): V3 => [WY(y) + d, y, z]
  if (!D) {
    quad(white, [C(84, 13, 35.4), C(-82.4, 13, 35.4), C(-82.4, 20, 39.4), C(84, 20, 39.4)], [-0.5, 0, 1])
    quad(roof, [C(84, 13, WALL + 1), C(-82.4, 13, WALL + 1), C(-82.4, 13, 35.4), C(84, 13, 35.4)], [-1, 0, 0])
    for (const [y, s] of [[84, 1], [-82.4, -1]]) quad(roof, [C(y, 13, WALL + 1), C(y, 20, WALL + 1), C(y, 20, 39.4), C(y, 13, 35.4)], [0, s, 0])
  } else {
    quad(roof, [C(cy(0), 13, WALL + 1), C(cy(N), 13, WALL + 1), C(cy(N), 13, 35.4), C(cy(0), 13, 35.4)], [-1, 0, 0])
    for (const [y, s] of [[cy(0), 1], [cy(N), -1]]) quad(roof, [C(y, 13, WALL + 1), C(y, 20.2, WALL + 1), C(y, 20.2, 39.2), C(y, 13, 35.4)], [0, s, 0])
    const arc = [0, 0.75, 1, 0.75, 0]
    for (let k = 0; k < N; k++) for (let i = 0; i < 4; i++) {
      const a = mix(cy(k), cy(k + 1), i / 4), b = mix(cy(k), cy(k + 1), (i + 1) / 4), ha = arc[i] * 1.3, hb = arc[i + 1] * 1.3
      quad(white, [C(a, 13, 35.4 + ha), C(b, 13, 35.4 + hb), C(b, 20.2, 39.2 + ha * 0 + hb * 0.6), C(a, 20.2, 39.2 + ha * 0.6)], [-0.5, 0, 1])
      quad(white, [C(a, 13, 35.4), C(b, 13, 35.4), C(b, 13, 35.4 + hb), C(a, 13, 35.4 + ha)], [-1, 0, 0])
    }
  }
  // the steel frames before the glazed middle, standing up past the roof's edge
  for (const [a, b] of [[18.6, 0.7], [-8.6, -26.8]]) {
    const m = (a + b) / 2, hw = 0.35
    for (const y of [a, m, b]) for (const o of [3, 0.45]) if (D || o === 3) block(steel, W(y, o), u, hw, 0.35, 0, 37.9)
    for (const z of D ? [37.6, 33.2, 21.2] : [37.6, 21.2]) {
      beam(steel, v3(W(a + 0.35, 3), z), v3(W(b - 0.35, 3), z), 0.6, 0.6)
      if (z > 30) for (const y of [a, b]) beam(steel, v3(W(y, 3), z), v3(W(y, 0.1), z), 0.5, 0.5)
    }
    if (D) for (let k = 1; k < 20; k++) if (k !== 10) { const y = mix(a, b, k / 20); block(steel, W(y, 3), u, 0.13, 0.28, 21.2, 37.4) }
  }
  if (!D) { for (const [a, b] of [[73.4, 40.1], [-51.2, -86.4]]) { const c = W((a + b) / 2, 0); block(steel, c, u, (a - b) / 2, 0.12, 23.8, 28.5) } return }
  // glazing bars of the middle
  for (let k = 1; k < 10; k++) block(steel, W(mix(gN, gS, k / 10), 0.05), u, 0.09, 0.12, 8, WALL)
  for (const z of [17.5, 25.5, 29.5]) beam(steel, v3(W(gN, 0.05), z), v3(W(gS, 0.05), z), 0.22, 0.22)
  // louvres, tall windows, the canopies over the doors
  for (const [a, b] of [[73.4, 66.4], [64.8, 57.6], [56, 48.9], [47.2, 40.1], [-51.2, -58.6], [-60.3, -67.5], [-69.6, -77], [-78.8, -86.4]]) {
    block(steel, W((a + b) / 2), u, (a - b) / 2, 0.14, 23.7, 28.5)
    for (const t of [1 / 3, 2 / 3]) block(stone, W(mix(a, b, t), 0.1), u, 0.07, 0.14, 23.8, 28.4)
  }
  for (const [a, b, c0, c1] of [[37.8, 32.1, 45.3, 30.7], [-33.9, -39.6, -32, -46.6]]) {
    block(win, W((a + b) / 2), u, (a - b) / 2, 0.1, 19.7, 31.5)
    for (const z of [22.6, 25.6, 28.6]) beam(steel, v3(W(a + 0.05, 0.1), z), v3(W(b - 0.05, 0.1), z), 0.16, 0.16)
    for (const y of [a, (a + b) / 2, b]) block(steel, W(y, 0.08), u, 0.1, 0.12, 13.5, 31.6)
    block(win, W((a + b) / 2), u, (a - b) / 2, 0.1, 0, 17.8)
    block(steel, W((c0 + c1) / 2, 1.6), u, (c0 - c1) / 2, 1.7, 17.9, 19.5, true)
  }
  // the joints between the limestone panels
  for (const [a, b] of [[y0 - 1, 38.2], [31.7, gN + 0.3], [gS - 0.3, -33.5], [-40, y1]]) for (const z of [23.1, 29.1]) beam(roof, v3(W(a, 0.02), z), v3(W(b, 0.02), z), 0.16, 0.12)
}

// ---------------------------------------------------------------- the east front
const GL: XY[] = [[106.6, 88.7], [114.2, 51], [127.5, -4], [135.3, -35], [104.5, -78]] // the glass under the fixed roof's edge
const GZ = [43.5, 46, 46, 43.4, 43.6]
function east(p: Parts, D: boolean) {
  const { roof, white, brick, stone, win, steel } = p
  // the fixed roof from the sliding one's foot down to the edge over the glass
  const inn = FOOT.map(([y, z]): V3 => [EX(y) - 0.4, y, z]), out = GL.map((g, i) => v3(g, GZ[i]))
  for (let i = 0; i < 4; i++) { quad(white, [inn[i], inn[i + 1], out[i + 1], out[i + 1]], [0, 0, 1]); quad(white, [inn[i], out[i], out[i + 1], out[i + 1]], [0, 0, 1]) }
  quad(roof, [inn[0], out[0], v3(GL[0], CORN0), v3([inn[0][0], inn[0][1]], CORN0)], [0, 1, 0])
  quad(roof, [inn[4], out[4], v3(GL[4], 0), v3([inn[4][0], inn[4][1]], 0)], [0, -1, 0])
  for (let i = 0; i < 4; i++) {
    const a = GL[i], b = GL[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n: XY = [-u[1], u[0]]
    const z = (t: number) => mix(GZ[i], GZ[i + 1], t), G = (t: number, o: number): XY => [a[0] + u[0] * l * t + n[0] * o, a[1] + u[1] * l * t + n[1] * o]
    quad(win, [v3(a, 0), v3(b, 0), v3(b, z(1) - 0.1), v3(a, z(0) - 0.1)], [n[0], n[1], 0])
    beam(steel, v3(G(0, 0.3), z(0) - 0.6), v3(G(1, 0.3), z(1) - 0.6), 0.9, 1.4)
    if (!D) continue
    const m = Math.round(l / 3), z0 = i === 0 ? 8 : 34
    for (let k = i ? 0 : 1; k <= m - (i === 3 ? 1 : 0); k++) { const t = k / m; block(steel, G(t, 0.04), u, 0.08, 0.13, z0, z(t) - 1.2) }
    for (const h of i === 0 ? [21, 25, 29, 33, 38, 41] : [38, 41]) beam(steel, v3(G(0, 0.05), h), v3(G(1, 0.05), h), 0.16, 0.16)
  }
  // the limestone block in front (s runs south along the front): walls, a dark edge, a pale floor set back on top
  const s0 = 59.3, s1 = 147, back: XY = [104, -78]
  wall(stone, EP(s0), EP(s1), 0, WALL + 0.5, EN)
  wall(stone, EP(s0), EP(s0, -8), 0, WALL + 0.5, [-EU[0], -EU[1]])
  const c1 = EP(s1)
  wall(stone, c1, [133, -57], 0, WALL + 0.5, [-0.2, -1]); wall(stone, [133, -57], [119, -52], 0, WALL + 0.5, [-0.4, -1]); wall(stone, [119, -52], back, 0, WALL + 0.5, [0.8, -0.6])
  plate(roof, [EP(s0), c1, [133, -57], [119, -52], back, EP(s0, -13)], (x, y) => [x, y, WALL + 1], [0, 0, 1])
  for (const [a, b] of [[EP(s0 - 0.3, 0.15), EP(s1 + 0.3, 0.15)], [EP(s0, -0.1), EP(s0, -7.4)], [c1, [133, -57]], [[133, -57], [119, -52]], [[119, -52], back]] as [XY, XY][]) beam(steel, v3(a, WALL + 0.9), v3(b, WALL + 0.9), 0.7, 1.3)
  const bx = (a: number, b: number, o0: number, o1: number, z0: number, z1: number, s: Part, t: Part) => prism([EP(a, o0), EP(b, o0), EP(b, o1), EP(a, o1)], z0, z1, s, t)
  bx(50, 130, -8, -2.2, WALL + 0.9, 37.1, roof, roof)
  quad(roof, [v3(EP(50, -8), WALL + 0.9), v3(EP(s0 + 0.1, -8), WALL + 0.9), v3(EP(s0 + 0.1, -2.2), WALL + 0.9), v3(EP(50, -2.2), WALL + 0.9)], [0, 0, -1])
  if (D) bx(56, 84, -7.6, -2.6, 37, 39, roof, roof)
  // the dark recess with its terrace beside the entrance
  bx(43, s0, -8.5, -2.5, 0, 29.6, steel, roof)
  // the entrance canopy on brick columns
  const k0 = 3, k1 = 47.5
  solid([EP(k0, -7), EP(k1, -7), EP(k1, 9), EP(k0, 9)], 34.5, 35.6, steel, steel)
  const col = (s: number, o: number) => { const c = EP(s, o); block(stone, c, EU, 1.2, 1.2, 0, 23); block(brick, c, EU, 0.95, 0.95, 23, 34.6) }
  for (const s of [10.6, 18.8, 27, 35.2]) { col(s, 7.2); if (D) col(s, -1) }
  if (D) {
    for (let k = 0; k <= 16; k++) beam(steel, v3(EP(mix(k0 + 0.3, k1 - 0.3, k / 16), 8.6), 35.3), v3(EP(mix(k0 + 0.3, k1 - 0.3, k / 16), 10.8), 35.5), 0.18, 0.5)
    beam(steel, v3(EP(43.2, -2.6), 30.6), v3(EP(s0, -2.6), 30.6), 0.12, 0.12); for (let k = 0; k < 6; k++) block(steel, EP(43.3 + k * 3.1, -2.6), EU, 0.05, 0.05, 29.5, 30.6)
    // windows and louvres of the limestone block
    for (const [a, b, z0, z1] of [[85.7, 92.6, 24, 32.4], [107.7, 142.3, 22.8, 32]]) {
      block(win, EP((a + b) / 2), EU, (b - a) / 2, 0.1, z0, z1)
      const m = Math.round((b - a) / 2.4)
      for (let k = 0; k <= m; k++) block(steel, EP(mix(a, b, k / m), 0.08), EU, 0.08, 0.12, z0 - 0.15, z1 + 0.15, true)
      for (let z = z0; z < z1 + 0.1; z += (z1 - z0) / 4) beam(steel, v3(EP(a - 0.05, 0.08), z), v3(EP(b + 0.05, 0.08), z), 0.16, 0.18)
    }
    block(steel, EP(75.5), EU, 4.4, 0.14, 24.4, 28.8); for (const s of [74, 77]) block(stone, EP(s, 0.1), EU, 0.07, 0.14, 24.5, 28.7)
    block(steel, EP(101, 1.65), EU, 11, 1.7, 23, 23.9, true)
    for (const z of [23.1, 28.4]) for (const [a, b] of z > 25 ? [[s0 + 0.3, 71], [80, 85.4], [92.9, 107.4], [142.6, s1]] : [[s0 + 0.3, 89.7], [142.6, s1]]) beam(roof, v3(EP(a, 0.02), z), v3(EP(b, 0.02), z), 0.16, 0.12)
  }
  // the low pavilion at the south-east corner (OSM; its height from the aerial)
  prism([[126, -76], [134, -63], [151, -74], [127, -111], [110, -100], [118, -87]], 0, WALL, stone, null)
  plate(roof, [[126, -76], [134, -63], [151, -74], [127, -111], [110, -100], [118, -87]], (x, y) => [x, y, WALL], [0, 0, 1])
  prism([[127, -75.5], [134, -64.5], [146, -76], [126, -108], [112, -99.5], [119.5, -87.5]], WALL - 0.1, 42, steel, roof)
  prism([[102, -77], [118, -87], [110, -100], [94, -89]], 0, WALL + 0.8, win, roof)
}

// ---------------------------------------------------------------- the north wing under the roof's rail
function northWing(p: Parts, D: boolean) {
  const { roof, brick, stone, win, steel } = p
  const u: XY = [1, (NB[1] - NA[1]) / 344], N = (x: number, o = 0): XY => [x, NY(x) + o]
  const S = (x: number, o = 0): XY => [x, NS(x) - o]
  // the glass between the piers, the rear wall, the roof
  const x0 = -217.5, x1 = 120
  wall(win, N(x0, -2.1), N(x1, -2.1), 0, CORN0, [0, 1])
  const rear: XY[] = [S(x0), S(-120), S(x1)]
  for (let i = 0; i < 2; i++) wall(i ? roof : win, i ? rear[1] : [rear[0][0], rear[0][1] + 0.5], i ? rear[2] : [rear[1][0], rear[1][1] + 0.5], 0, CORN - 0.6, [0, -1])
  wall(roof, [-120, 92.99], [-120, 93.51], 0, CORN - 0.6, [-1, 0])
  plate(steel, [N(-221.5, -0.6), N(121.5, -0.6), S(121.5), S(-120), S(-221.5)], (x, y) => [x, y, CORN - 0.6], [0, 0, 1])
  // the cornice's underside, out over the recessed glass
  quad(steel, [v3(N(-222, -3.2), CORN0 + 0.04), v3(N(122, -3.2), CORN0 + 0.04), v3(N(122, -0.4), CORN0 + 0.04), v3(N(-222, -0.4), CORN0 + 0.04)], [0, 0, -1])
  quad(steel, [[-221.7, 92.95, CORN0 + 0.04], [-217, 92.95, CORN0 + 0.04], [-217, 104.2, CORN0 + 0.04], [-221.7, 104.2, CORN0 + 0.04]], [0, 0, -1])
  for (const o of [-1, 1]) wall(steel, [119.8, 88 + (o > 0 ? 0.06 : 0)], [121.7, 88 + (o > 0 ? 0.06 : 0)], CORN0, CORN - 0.6, [0, o])
  quad(steel, [[118, 88.3, CORN0 + 0.04], [120.4, 88.3, CORN0 + 0.04], [120.4, 102, CORN0 + 0.04], [118, 102, CORN0 + 0.04]], [0, 0, -1])
  // the west end: two brick piers, the floors between them open
  wall(win, N(x0, -2.1), S(x0), 0, CORN0, [-1, 0])
  // piers on limestone feet, 16.4 m apart (the 2020 photos)
  const nP = 21, px = (k: number) => 108.2 - (k * 327.7) / 20
  const pier = (x: number, y: number, hx: number, hy: number) => { block(stone, [x, y], u, hx + 0.2, hy + 0.2, 0, STONE); block(brick, [x, y], u, hx, hy, STONE - 0.05, CORN0) }
  for (let k = 0; k < nP; k++) {
    const x = px(k)
    pier(x, NY(x) - 1.1, 2.5, 1.1)
    if (x < -122 && (D || k === nP - 1)) pier(x, NS(x) + 1.1, 2.5, 1.1)
    if (D) { block(steel, [x, NY(x) - 1.0], u, 2.55, 1.27, CORN0 - 0.05, CORN + 0.3, true); block(steel, [x, NY(x) - 1.1], u, 2.6, 1.2, STONE - 0.25, STONE + 0.35, true) }
  }
  // the dark cornice round it
  const corn: [XY, XY][] = [[N(-222, -1.2), N(122, -1.2)], [N(121, 0), S(121)], [N(-221, 0), S(-221)], [S(-222, -0.6), S(-120, -0.6)], [S(-120, -0.6), S(60, -0.6)]]
  for (const [a, b] of corn) beam(steel, v3(a, (CORN0 + CORN) / 2), v3(b, (CORN0 + CORN) / 2), 1.6, CORN - CORN0)
  // the east end: a brick front 17 m wide with one great arch (2020)
  {
    const X = 122, y0 = 88, y1 = 105, c = 96.2, r = 3.9, zs = 35.8, g: XY[] = [[y0, STONE], [c - r, STONE], [c - r, zs]], m = D ? 14 : 8
    for (let k = 1; k < m; k++) { const t = Math.PI * (1 - k / m); g.push([c + r * Math.cos(t), zs + r * Math.sin(t)]) }
    g.push([c + r, zs], [c + r, STONE], [y1, STONE], [y1, CORN0], [y0, CORN0])
    const d = 2, F = (x: number) => (y: number, z: number): V3 => [x, y, z]
    plate(brick, g, F(X), [1, 0, 0]); plate(brick, g, F(X - d), [-1, 0, 0])
    for (let i = 1; i < g.length - 4; i++) quad(brick, [F(X)(...g[i]), F(X)(...g[i + 1]), F(X - d)(...g[i + 1]), F(X - d)(...g[i])], [0, c - (g[i][0] + g[i + 1][0]) / 2, zs - (g[i][1] + g[i + 1][1]) / 2])
    for (const [y, s] of [[y0, -1], [y1, 1]]) quad(brick, [F(X)(y, STONE), F(X)(y, CORN0), F(X - d)(y, CORN0), F(X - d)(y, STONE)], [0, s, 0])
    quad(brick, [[X, y0, CORN0], [X, y1, CORN0], [X - d, y1, CORN0], [X - d, y0, CORN0]], [0, 0, 1])
    for (const [a, b] of [[y0 - 0.15, c - r], [c + r, y1 + 0.15]]) block(stone, [X - d / 2, (a + b) / 2], [0, 1], (b - a) / 2, d / 2 + 0.2, 0, STONE)
    wall(win, [X - d + 0.4, c - r - 1], [X - d + 0.4, c + r + 1], 0, zs + r + 0.6, [1, 0])
    if (D) {
      // the arch's ring, glazing bars, the ribs of the cornice
      const R = r + 0.55, ring = Array.from({ length: 13 }, (_, k): Pt => [c + R * Math.cos((k / 12) * Math.PI), zs + R * Math.sin((k / 12) * Math.PI)])
      strokes(brick, [ring], { width: 0.7, depth: 0.14, place: (a, b, w) => [X + w, a, b] })
      for (const y of [c - 1.95, c, c + 1.95]) block(steel, [X - 1.5, y], [0, 1], 0.08, 0.12, 8, zs + Math.sqrt(r * r - (y - c) ** 2))
      for (let z = 19.5; z < 37; z += 3.3) beam(steel, [X - 1.5, c - r, z], [X - 1.5, c + r, z], 0.16, 0.16)
      for (let k = 0; k <= 4; k++) block(steel, [X - 0.1, mix(y0 + 0.4, y1 - 0.4, k / 4)], [0, 1], 0.15, 0.25, CORN0, CORN + 0.1, true)
    }
  }
  // the truss that carries the rail, with its canopy
  const T0 = -224, T1 = 74, ZB = 46, ZT = 51.8
  solid([[T0 - 2, NY(T0) - 3], [T1, NY(T1) - 2], [T1, 88.6], [WX(90) - 0, 90], [T0 - 2, 90]], 52.4, 53.6, steel, roof)
  const lines: [number, (x: number) => number][] = [[0, (x) => NY(x) - 4.5], [1, (x) => NS(x) + 1.4]]
  if (!D) for (const [s, y] of lines) {
    const q = [T0, T1].map((x): XY => [x, y(x)])
    for (const o of [1, -1]) quad(steel, [v3([q[0][0], q[0][1] + o * 0.3], CORN - 0.6), v3([q[1][0], q[1][1] + o * 0.3], CORN - 0.6), v3([q[1][0], q[1][1] + o * 0.3], 52.5), v3([q[0][0], q[0][1] + o * 0.3], 52.5)], [0, o, 0])
    void s
  }
  if (!D) for (const [x, s] of [[T0, -1], [T1, 1]]) for (const o of [0, 0.6]) wall(steel, [x - s * o, NY(x) - 4.2], [x - s * o, NS(x) + 1.1], CORN - 0.6, 52.5, [o ? -s : s, 0])
  if (!D) quad(steel, [[T0, 94.12, CORN - 0.6], [-221.7, 94.12, CORN - 0.6], [-221.7, 102.78, CORN - 0.6], [T0, 102.78, CORN - 0.6]], [0, 0, -1])
  if (D) for (const [, y] of lines) {
    const m = 36, X = (k: number) => mix(T0, T1, k / m)
    for (const z of [ZB, ZT]) beam(steel, [T0, y(T0), z], [T1, y(T1), z], 0.6, 0.7)
    for (let k = 0; k <= m; k++) beam(steel, [X(k), y(X(k)), ZB], [X(k), y(X(k)), ZT], 0.35, 0.35)
    for (let k = 0; k < m; k++) { const a = k % 2 ? ZT : ZB; beam(steel, [X(k), y(X(k)), a], [X(k + 1), y(X(k + 1)), ZT + ZB - a], 0.28, 0.28) }
  }
  if (D) for (let k = 0; k <= 18; k++) { const x = mix(T0, T1, k / 18); beam(steel, [x, NY(x) - 4.5, ZT + 0.35], [x, NS(x) + 1.4, ZT + 0.35], 0.4, 0.6); block(steel, [x, NY(x) - 4.5], [1, 0], 0.35, 0.35, CORN - 0.7, ZB, true); block(steel, [x, NS(x) + 1.4], [1, 0], 0.35, 0.35, CORN - 0.7, ZB, true) }
  // the raking legs at the west end
  for (const [ya, yb] of [[104.3, 102.8], [95.7, 93.4]]) beam(steel, [T0 + 0.6, ya, 35], [T0 - 0.8, yb, 52.5], 0.6, 0.6)
  if (D) {
    // bracing and floors between the piers of the west end
    const z = [35.5, 38, 41, 45]
    for (let i = 0; i < 3; i++) { const a = i % 2 ? 95.8 : 104, b = i % 2 ? 104 : 95.8; beam(steel, [-222.3, a, z[i]], [-222.3, b, z[i + 1]], 0.35, 0.35); beam(steel, [-222.3, 95.8, z[i]], [-222.3, 104, z[i]], 0.35, 0.35) }
    for (const h of [24.5, 28.5, 35]) block(steel, [-219, 99.9], [1, 0], 2.6, 3.9, h - 0.5, h, true)
    // the glazing's bars
    for (let k = 0; k <= 20; k++) {
      const a = k === 0 ? 119.5 : px(k - 1) - 2.6, b = px(k) + 2.6, m = k === 0 ? 3 : 4
      for (let i = 1; i < m; i++) { const x = mix(a, b, i / m); block(steel, N(x, -2.05), u, 0.09, 0.14, 8, CORN0) }
      for (const h of [20.5, 25, 29.6, 34, 38.4]) beam(steel, v3(N(a, -2.05), h), v3(N(b, -2.05), h), h === 29.6 ? 0.5 : 0.18, h === 29.6 ? 0.7 : 0.18)
    }
    // the balcony and the canopy over the north entrance
    solid([N(40.3, -1), N(-21.7, -1), N(-21.7, 2.2), N(40.3, 2.2)], 28.6, 29.5, steel, steel)
    beam(steel, v3(N(-21.6, 2.1), 30.5), v3(N(40.2, 2.1), 30.5), 0.1, 0.1); for (let k = 0; k <= 20; k++) block(steel, N(mix(-21.5, 40.1, k / 20), 2.1), u, 0.05, 0.05, 29.4, 30.5)
    solid([N(42, -1), N(-26, -1), N(-26, 5), N(42, 5)], 21, 21.8, steel, steel)
  }
  // the awning: a slope of louvres on tapering brackets over the entrance bays
  const A0 = -44, A1 = 58, aw = (x: number, y: number, z: number): V3 => [x, y, z]
  const yi = 102.6, yo = 111.5, zi = 53.6, zo = 54.1, th = 0.35
  quad(steel, [aw(A0, yi, zi), aw(A1, yi, zi), aw(A1, yo, zo), aw(A0, yo, zo)], [0, 0, 1]); quad(steel, [aw(A0, yi, zi - th - 0.9), aw(A1, yi, zi - th - 0.9), aw(A1, yo, zo - th), aw(A0, yo, zo - th)], [0, 0, -1])
  quad(steel, [aw(A0, yo, zo - th), aw(A1, yo, zo - th), aw(A1, yo, zo), aw(A0, yo, zo)], [0, 1, 0]); quad(steel, [aw(A0, yi, zi - th - 0.9), aw(A1, yi, zi - th - 0.9), aw(A1, yi, zi), aw(A0, yi, zi)], [0, -1, 0])
  for (const [x, s] of [[A0, -1], [A1, 1]]) quad(steel, [aw(x, yi, zi - th - 0.9), aw(x, yo, zo - th), aw(x, yo, zo), aw(x, yi, zi)], [s, 0, 0])
  if (D) for (let k = 0; k <= 13; k++) { const x = mix(A0 + 0.4, A1 - 0.4, k / 13); beam(steel, [x, yi, zi + 0.1], [x, yo + 2, zo + 0.35], 0.3, 0.7) }
}

// ---------------------------------------------------------------- the south rail, the portico, the south wall
function south(p: Parts, D: boolean) {
  const { roof, brick, stone, steel } = p
  const X0 = -174, X1 = -47, ZT = 42.2, ZB = 34
  solid([[X0, -104.2], [X1, -104.2], [X1, -91], [X0, -91]], ZT, ZT + 0.9, steel, roof)
  for (const y of [-103, -92.4]) {
    const m = 14, X = (k: number) => mix(X0 + 9.5, X1 - 1, k / m)
    if (!D) { for (const o of [-1, 1]) quad(steel, [[X(0), y + o * 0.35, ZB], [X(m), y + o * 0.35, ZB], [X(m), y + o * 0.35, ZT + 0.1], [X(0) - 8, y + o * 0.35, ZT + 0.1]], [0, o, 0]); quad(steel, [[X(0), y - 0.35, ZB], [X(0), y + 0.35, ZB], [X(0) - 8, y + 0.35, ZT + 0.1], [X(0) - 8, y - 0.35, ZT + 0.1]], [-1, 0, -1]); quad(steel, [[X(0), y - 0.35, ZB], [X(0), y + 0.35, ZB], [X(m), y + 0.35, ZB], [X(m), y - 0.35, ZB]], [0, 0, -1]) }
    else {
      beam(steel, [X(0), y, ZB], [X(m), y, ZB], 0.7, 0.8); beam(steel, [X0 + 0.5, y, ZT - 0.3], [X(m), y, ZT - 0.3], 0.7, 0.8)
      beam(steel, [X(0), y, ZB], [X0 + 1, y, ZT - 0.3], 0.5, 0.5)
      for (let k = 0; k <= m; k++) { beam(steel, [X(k), y, ZB], [X(k), y, ZT - 0.3], 0.4, 0.4); if (k < m) { const xm = (X(k) + X(k + 1)) / 2; beam(steel, [X(k), y, ZB + 0.2], [xm, y, ZT - 0.5], 0.3, 0.3); beam(steel, [xm, y, ZT - 0.5], [X(k + 1), y, ZB + 0.2], 0.3, 0.3) } }
    }
    // its legs, cross-braced
    const L = [-164.5, -147, -128, -110]
    for (const x of L) block(steel, [x, y], [1, 0], 0.55, 0.55, 0, ZB)
    if (D) for (let i = 0; i < 3; i++) for (const [a, b] of [[ZB - 0.6, 15], [15, ZB - 0.6]]) beam(steel, [L[i] + 0.4, y, a], [L[i + 1] - 0.4, y, b], 0.35, 0.35)
  }
  if (D) for (let k = 0; k <= 8; k++) { const x = mix(X0 + 9.5, X1 - 1, k / 8); beam(steel, [x, -103, ZT - 0.3], [x, -92.4, ZT - 0.3], 0.4, 0.5); beam(steel, [x, -103, ZB], [x, -92.4, ZB], 0.4, 0.4) }
  // the open portico south of it: a roof on brick piers (the 2026 view, NAIP)
  const q: XY[] = [[-113, -104.6], [-57.5, -104.6], [-57.5, -124], [-113, -124]]
  solid(q, 39.8, ZT, steel, roof)
  for (const [x, y] of [[-111, -106.6], [-111, -112.6], [-111, -122], [-93.5, -122], [-76.5, -122], [-59.5, -122]]) { block(stone, [x, y], [1, 0], 1.9, 1.9, 0, STONE); block(brick, [x, y], [1, 0], 1.7, 1.7, STONE - 0.05, 39.9) }
  if (D) for (const [a, b] of [[[-111, -122], [-59.5, -122]], [[-111, -106.3], [-111, -122]], [[-59.5, -122], [-59.5, -105]]] as [XY, XY][]) { beam(steel, v3(a, 34), v3(b, 34), 0.6, 0.7); const l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(l / 5.5); for (let k = 0; k < m; k++) { const P = (t: number, z: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), z]; beam(steel, P(k / m, k % 2 ? 39.7 : 34), P((k + 1) / m, k % 2 ? 34 : 39.7), 0.3, 0.3) } }
  // the south wall (no photo: limestone as on the other sides)
  const s: XY[] = [[-97, -103], [-57, -103.01], [-57, -109], [110, -109], [110, -100]]
  for (let i = 0; i < 4; i++) wall(stone, s[i], s[i + 1], 0, WALL, i === 1 ? [-1, 0] : i === 3 ? [1, 0] : [0, -1])
  plate(roof, [[-57, -109], [110, -109], [110, -100], [110.4, -99.6], [94, -88.4], [94, -103], [-48, -103], [-57, -99.5]], (x, y) => [x, y, WALL + 1], [0, 0, 1])
  for (let i = 0; i < 4; i++) beam(steel, v3(s[i], WALL + 0.7), v3(s[i + 1], WALL + 0.7), 0.7, 1.4)
  void X1
}

// ---------------------------------------------------------------- the signs
const GLYPH: Record<string, [number, (p: Pen) => void]> = {
  G: [0.8, (p) => p.moveTo([0.68, 0.8]).cubicTo([0.45, 1.05], [0.09, 0.9], [0.09, 0.5], 6).cubicTo([0.09, 0.05], [0.5, -0.03], [0.68, 0.18], 6).lineTo([0.68, 0.47]).lineTo([0.44, 0.47])],
  l: [0.26, (p) => p.moveTo([0.12, 0]).lineTo([0.12, 1])],
  o: [0.66, (p) => p.circle([0.32, 0.34], 0.23, 0.26, 10)],
  b: [0.68, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.1, 0.34]).circle([0.34, 0.34], 0.23, 0.26, 10)],
  e: [0.66, (p) => p.moveTo([0.1, 0.36]).lineTo([0.56, 0.36]).cubicTo([0.55, 0.7], [0.09, 0.72], [0.09, 0.34], 6).cubicTo([0.09, 0.02], [0.42, 0], [0.55, 0.14], 5)],
  L: [0.62, (p) => p.moveTo([0.1, 1]).lineTo([0.1, 0.08]).lineTo([0.56, 0.08])],
  i: [0.26, (p) => p.moveTo([0.12, 0]).lineTo([0.12, 0.66]).moveTo([0.12, 0.82]).lineTo([0.12, 0.98])],
  f: [0.42, (p) => p.moveTo([0.16, 0]).lineTo([0.16, 0.74]).quadTo([0.16, 0.95], [0.38, 0.92], 3).moveTo([0.02, 0.6]).lineTo([0.36, 0.6])],
  F: [0.62, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.92]).lineTo([0.58, 0.92]).moveTo([0.1, 0.5]).lineTo([0.5, 0.5])],
  d: [0.68, (p) => p.moveTo([0.56, 0]).lineTo([0.56, 1]).moveTo([0.32, 0.34]).circle([0.32, 0.34], 0.23, 0.26, 10)],
}
function signs(p: Parts) {
  const { white, brick, steel } = p
  // "Globe Life Field" with its globe: width w to the reader's right from `o` along u, cap height h
  const name = (o: V3, u: XY, n: XY, w: number, h: number, back: number) => {
    const pen = new Pen(); let x = 1.35
    for (const c of 'Globe Life Field') { if (c === ' ') { x += 0.34; continue } const [a, f] = GLYPH[c], q = new Pen(); f(q); for (const path of q.paths) pen.paths.push(path.map(([s, t]): Pt => [x + s, t])); x += a }
    const k = w / x, place = (s: number, t: number, d: number): V3 => [o[0] + u[0] * s * k + n[0] * d, o[1] + u[1] * s * k + n[1] * d, o[2] + t * h]
    strokes(white, pen.paths, { width: 0.17, depth: 0.3, place, back: true })
    const ring = new Pen(); ring.circle([0.55, 0.5], 0.5, (0.5 * k) / h, 14); strokes(white, ring.paths, { width: 0.12, depth: 0.3, place, back: true })
    const arc = new Pen(); arc.moveTo([0.3, 0.8]).cubicTo([0.6, 0.65], [0.4, 0.4], [0.75, 0.25], 6); strokes(white, arc.paths, { width: 0.2, depth: 0.28, place, back: true })
    void back
  }
  // on the entrance canopy's edge, facing east (the reader's right is north)
  name(v3(EP(34.8, 8.6), 35.75), [-EU[0], -EU[1]], EN, 20.2, 1.75, 0)
  for (let k = 0; k < 8; k++) block(steel, EP(34 - k * 2.7, 8.4), EU, 0.08, 0.08, 35.5, 37)
  // in the truss over the north entrance (the reader's right is west)
  name([31.5, NY(31.5) - 1.1, 47.3], [-1, -0.006], [0, 1], 34, 2.6, 0)
  beam(steel, [32, NY(32) - 1.4, 47.1], [-3, NY(-3) - 1.4, 47.1], 0.4, 0.4); beam(steel, [32, NY(32) - 1.4, 50.2], [-3, NY(-3) - 1.4, 50.2], 0.3, 0.3)
  for (const x of [32, 14, -3]) { beam(steel, [x, NY(x) - 1.4, 45], [x, NY(x) - 1.4, 50.2], 0.35, 0.35); beam(steel, [x, NY(x) - 1.4, 50], [x, NY(x) - 4.4, 50], 0.3, 0.3) }
  // the big T on the east end wall: the club's serifed letter with its shadow
  const c = 8.1, H = 14.6, z0 = 60.1, half: XY[] = [[0.17, 0], [0.17, 0.05], [0.115, 0.1], [0.115, 0.42], [0.165, 0.5], [0.115, 0.58], [0.115, 0.83], [0.2, 0.83], [0.25, 0.78], [0.27, 0.68], [0.43, 0.68], [0.43, 1]]
  const T = (g: number): XY[] => { // the outline, grown by g
    const q = [...half, ...[...half].reverse().map(([a, b]): XY => [-a, b])], r = ccw(q)
    return r.map((v, i) => { const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], e = (s: XY, t: XY): XY => { const l = Math.hypot(t[0] - s[0], t[1] - s[1]); return [(t[1] - s[1]) / l, -(t[0] - s[0]) / l] }, m = e(a, v), n = e(v, b), k = 1 + m[0] * n[0] + m[1] * n[1]; return [v[0] + ((m[0] + n[0]) / k) * g, v[1] + ((m[1] + n[1]) / k) * g] })
  }
  const slab = (pt: Part, g: number, d0: number, d1: number, dx: number, dz: number) => {
    const q = T(g), P = ([a, b]: XY, d: number): V3 => { const y = c + a * H + dx; return [EX(y) + d, y + 0.22 * d, z0 + b * H + dz] }
    for (const [i, j, k] of triangulate(q)) quad(pt, [P(q[i], d1), P(q[j], d1), P(q[k], d1), P(q[k], d1)], [1, 0.22, 0])
    for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; quad(pt, [P(a, d0), P(b, d0), P(b, d1), P(a, d1)], [0, b[1] - a[1], -(b[0] - a[0])]) }
  }
  slab(steel, 0.02, -0.05, 0.3, 0.9, -0.8); slab(white, 0.018, 0.2, 0.55, 0, 0); slab(brick, 0, 0.5, 0.75, 0, 0)
}

const NAME = 'Globe Life Field', EXTRAS = { bearing: 0, elevation: 0, osm: 'way/704674261' }
const materials = (p: Parts) => [
  { part: p.roof, material: finish('glf-roof', 0xd3d8dc) },
  { part: p.white, material: finish('glf-etfe', 0xf6f7f5) },
  { part: p.brick, material: finish('glf-brick', 0xa9604c) },
  { part: p.stone, material: PALETTE.stone },
  { part: p.win, material: PALETTE.window },
  { part: p.steel, material: { ...finish('glf-steel', 0x5b6169), floodlight: (q: V3, n: V3) => (q[1] > 94 && q[1] < 112 && q[2] > CORN && q[2] < 54 && n[2] < -0.5 ? 0.8 : 0) } },
]
if (import.meta.main) {
  const id = 'dal-globe-life-field'
  await writeModel(id, finishGlb(NAME, materials(build(false)), EXTRAS, 5000))
  const parts = materials(build(true)), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
  for (const { part, material } of parts) console.log(material.name.padEnd(16), part.triangles)
  const glb = writeGlb(NAME, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', ...EXTRAS })
  const out = new URL(`../models/${id}.detail.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
  if (tris > 40000 || glb.length > 1_500_000) throw new Error('Detail budget exceeded')
}
