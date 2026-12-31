/**
 * Conservatory in the walled garden of the Biltmore Estate, Asheville, North
 * Carolina (Richard Morris Hunt, 1895). OSM way/225453281, which covers the
 * palm house, its two end pavilions, the three glasshouses behind, the links
 * between them and the later three-ridged glasshouse block on the east.
 * All of these adjoin above ground, so they are one model. The separate
 * buildings beside it (way/830190943, 1290143539) and the rubble garden walls
 * that run up to its ends are not in it.
 *
 * Frame: turned 15 degrees; local +y is the brick garden front. Lidar metres
 * less the garden court's level: y = 0 is that court. Lidar sits about 1.2 m
 * south of the OSM outline here, so the anchor is moved that far north.
 *
 * Measured, lidar NC_Phase5_Buncombe_2017 (USGS 3DEP, flown 2017) with the USGS
 * NAIP aerial: plan, eaves, ridges, lantern, chimney top, courtyards, links.
 * From photos, scaled by the lidar: the garden front (arches, rough-cast
 * panels, diamond frieze, piers, doors), glazing, chimney, south door; the
 * hipped ends and cresting of the south glasshouses (1890s).
 * Estimated: the links, and the glazing and base of the east block, which no
 * open ground photo shows; a gutter wall closes the gap to the pavilion,
 * under 2 m in the lidar and partly covered there.
 * Simplified: glazing bars at about half their number, the quatrefoils and
 * diamonds as plain lozenges, brick corbels, plants. The terrace outside the
 * east block's north end is about 3 m higher than the court.
 *
 * Night: glass roofs stay dark; the garden front's windows glow. No openly
 * licensed night photo was found.
 *
 * Photos (author, licence):
 * - Walled Garden Conservatory, Biltmore Estate, Asheville, NC (39762570353): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Walled_Garden_Conservatory,_Biltmore_Estate,_Asheville,_NC_(39762570353).jpg
 * - Walled Garden Conservatory, Biltmore Estate, Asheville, NC (45811942475): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Walled_Garden_Conservatory,_Biltmore_Estate,_Asheville,_NC_(45811942475).jpg
 * - Walled Garden Conservatory, Biltmore Estate, Asheville, NC (46674730942): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Walled_Garden_Conservatory,_Biltmore_Estate,_Asheville,_NC_(46674730942).jpg
 * - Walled Garden Conservatory, Biltmore Estate, Asheville, NC (46674732462): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Walled_Garden_Conservatory,_Biltmore_Estate,_Asheville,_NC_(46674732462).jpg
 * - Walled Garden Conservatory, Biltmore Estate, Asheville, NC (46727434251): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Walled_Garden_Conservatory,_Biltmore_Estate,_Asheville,_NC_(46727434251).jpg
 * - Walled Garden Conservatory, Biltmore Estate, Asheville, NC (46727438371): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Walled_Garden_Conservatory,_Biltmore_Estate,_Asheville,_NC_(46727438371).jpg
 * - Walled Garden Conservatory, Biltmore Estate, Asheville, NC (46727439871): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Walled_Garden_Conservatory,_Biltmore_Estate,_Asheville,_NC_(46727439871).jpg
 * - Walled Garden Conservatory, Biltmore Estate, Asheville, NC (46727441341): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Walled_Garden_Conservatory,_Biltmore_Estate,_Asheville,_NC_(46727441341).jpg
 * - Asheville - Biltmore Estate under construction: Unknown author, Public domain
 *   https://commons.wikimedia.org/wiki/File:Asheville_-_Biltmore_Estate_under_construction.jpg
 * - View from Glenn Road. LCCN2016650634: T. H. Lindsey (Library of Congress), Public domain
 *   https://commons.wikimedia.org/wiki/File:View_from_Glenn_Road._LCCN2016650634.jpg
 * No look-only source shaped the model.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { arc, archBand, at, away, block, box, east, face, ngon, north, panel, plate, rect, ring, south, west, write, type Frame, type P2 } from './avl-biltmore-stable'

function build(D: boolean) {
  const brick = new Part(), dash = new Part(), glass = new Part(), bar = new Part(), win = new Part(), plum = new Part()
  const SEG = D ? 12 : 8

  /**
   * A glazed plane from its foot a-b up to its head d-c, with glazing bars
   * running straight up it and stopping at the hips, and `rows` purlins.
   */
  const glaze = (a: V3, b: V3, c: V3, d: V3, from: V3, step: number, rows = 0, w = 0.07) => {
    away(glass, [a, b, c, d], from)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const sl = (d[0] - a[0]) * u[0] + (d[1] - a[1]) * u[1], sr = L - ((c[0] - a[0]) * u[0] + (c[1] - a[1]) * u[1])
    const up: V3 = [d[0] - a[0] - u[0] * sl, d[1] - a[1] - u[1] * sl, d[2] - a[2]]
    let nn: V3 = [u[1] * up[2], -u[0] * up[2], u[0] * up[1] - u[1] * up[0]]
    const nl = Math.hypot(...nn), side = nn[0] * (a[0] - from[0]) + nn[1] * (a[1] - from[1]) + nn[2] * (a[2] - from[2]) < 0 ? -1 : 1
    nn = [(nn[0] * side) / nl, (nn[1] * side) / nl, (nn[2] * side) / nl]
    const p = (s: number, t: number): V3 => [a[0] + u[0] * s + up[0] * t + nn[0] * 0.05, a[1] + u[1] * s + up[1] * t + nn[1] * 0.05, a[2] + up[2] * t + nn[2] * 0.05]
    const n = Math.max(1, Math.round(L / step))
    for (let i = 1; i < n; i++) {
      const s = (L * i) / n, t = Math.min(1, sl > 0.01 ? s / sl : 1, sr > 0.01 ? (L - s) / sr : 1)
      if (t > 0.08) face(bar, [p(s - w, 0), p(s + w, 0), p(s + w, t), p(s - w, t)], nn)
    }
    for (let k = 1; k <= rows; k++) {
      const t = k / (rows + 1), e = w / Math.hypot(...up)
      face(bar, [p(sl * t, t - e), p(L - sr * t, t - e), p(L - sr * t, t + e), p(sl * t, t + e)], nn)
    }
  }
  const STEP = D ? 1.05 : 3.2, W = D ? 0.05 : 0.11
  /** A frame member along a hip, ridge or eave. */
  const rib = (a: V3, b: V3, w = 0.13, t = 0.16) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, s: P2 = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]
    const p = (v: V3, k: number, z: number): V3 => [v[0] + s[0] * w * k, v[1] + s[1] * w * k, v[2] + z]
    const low: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2 - 1]
    for (const k of [-1, 1]) away(bar, [p(a, k, -0.03), p(b, k, -0.03), p(b, 0, t), p(a, 0, t)], low)
  }
  /** Iron cresting along a ridge. */
  const crest = (a: P2, b: P2, z: number, h: number, step = 0.8) => {
    const x = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]), t = 0.05
    const r = (c0: number, c1: number, z0: number, z1: number, e = t) => x ? box(bar, c0, c1, a[1] - e, a[1] + e, z0, z1, true) : box(bar, a[0] - e, a[0] + e, c0, c1, z0, z1, true)
    const [c0, c1] = x ? [a[0], b[0]] : [a[1], b[1]]
    if (!D) return r(c0, c1, z, z + h * 0.6)
    r(c0, c1, z + h * 0.55, z + h * 0.65)
    const n = Math.round((c1 - c0) / step)
    for (let i = 0; i <= n; i++) { const c = c0 + ((c1 - c0) * i) / n; r(c - 0.05, c + 0.05, z, z + (i % 2 ? h * 0.8 : h)) }
  }

  // --------------------------------------------------------- the glasshouses
  const BASE = 0.95, SILL = 3.1
  /** Upright glazing on a brick base round part of a plan; sides 0 S, 1 E, 2 N, 3 W. */
  const walls = (r: [number, number, number, number], z: number, sides: number[], rows = 0) => {
    const q = rect(...r), m: V3 = [(r[0] + r[1]) / 2, (r[2] + r[3]) / 2, z / 2]
    for (const i of sides) {
      const a = q[i], b = q[(i + 1) % 4]
      away(brick, [[...a, 0], [...b, 0], [...b, BASE], [...a, BASE]], m)
      glaze([...a, BASE], [...b, BASE], [...b, z], [...a, z], m, STEP, rows, W)
      if (D) { const o = 0.08, n: P2 = [[0, -1], [1, 0], [0, 1], [-1, 0]][i] as P2; away(brick, [[a[0], a[1], BASE + 0.05], [b[0], b[1], BASE + 0.05], [b[0] + n[0] * o, b[1] + n[1] * o, BASE - 0.06], [a[0] + n[0] * o, a[1] + n[1] * o, BASE - 0.06]], [m[0], m[1], -3]) }
    }
  }
  /** A long hipped glasshouse running south from the front range. */
  const long = (x0: number, x1: number, y0: number, y1: number, top: number) => {
    const c = (x0 + x1) / 2, m: V3 = [c, (y0 + y1) / 2, 0], hy = y0 + 4.2, e = 0.18
    walls([x0, x1, y0, y1], SILL, [0, 1, 3])
    const a: V3 = [x0 - e, y0 - e, SILL], b: V3 = [x1 + e, y0 - e, SILL], b1: V3 = [x1 + e, y1, SILL], a1: V3 = [x0 - e, y1, SILL], r0: V3 = [c, hy, top], r1: V3 = [c, y1, top]
    glaze(a, b, r0, r0, m, STEP, 0, W)
    glaze(b, b1, r1, r0, m, STEP, D ? 1 : 0, W)
    glaze(a1, a, r0, r1, m, STEP, D ? 1 : 0, W)
    rib(a, r0); rib(b, r0); rib(r0, r1); crest([c, hy], [c, y1 - 0.3], top + 0.1, 0.45)
    for (const [p, q] of [[a, b], [b, b1], [a1, a]]) rib(p, q, 0.12, 0.12)
  }
  long(-36.2, -28.5, -17.2, 3, 5.6)
  long(-21.6, -13.6, -17.3, 2.4, 5.6)
  long(-6.4, 1.7, -17.2, 3, 5.6)
  // Low links between them at the south end.
  for (const r of [[-28.5, -23.8, -17, -11.8], [-12.2, -6.4, -17, -8.3]] as [number, number, number, number][]) {
    walls(r, 2.6, [0, r[0] < -20 ? 1 : 3, 2])
    const q = rect(...r), c = (r[2] + r[3]) / 2, m: V3 = [(r[0] + r[1]) / 2, c, 0]
    for (const [y, i, j] of [[r[2], 0, 1], [r[3], 2, 3]]) glaze([q[i][0], y, 2.6], [q[j][0], y, 2.6], [q[j][0], c, 3.2], [q[i][0], c, 3.2], m, STEP, 0, W)
    for (const x of [r[0], r[1]]) away(glass, [[x, r[2], 2.6], [x, r[3], 2.6], [x, c, 3.2]], m)
    rib([r[0], c, 3.2], [r[1], c, 3.2])
  }
  // The later block of three gabled houses, east.
  const RY0 = -15.5, RY1 = 11.6, X0 = 2.3, X1 = 36.7, BAY = (X1 - X0) / 3
  walls([X0, X1, RY0, RY1], SILL, [0, 1, 2, 3])
  for (let i = 0; i < 3; i++) {
    const a = X0 + BAY * i, b = a + BAY, c = (a + b) / 2, m: V3 = [c, -2, 0]
    glaze([b, RY0, SILL], [b, RY1, SILL], [c, RY1, 5.8], [c, RY0, 5.8], m, STEP * 1.2, D ? 1 : 0, W)
    glaze([a, RY1, SILL], [a, RY0, SILL], [c, RY0, 5.8], [c, RY1, 5.8], m, STEP * 1.2, D ? 1 : 0, W)
    glaze([a, RY0, SILL], [b, RY0, SILL], [c, RY0, 5.8], [c, RY0, 5.8], m, STEP, 0, W)
    glaze([b, RY1, SILL], [a, RY1, SILL], [c, RY1, 5.8], [c, RY1, 5.8], m, STEP, 0, W)
    rib([c, RY0, 5.8], [c, RY1, 5.8])
    for (const y of [RY0, RY1]) { rib([a, y, SILL], [c, y, 5.8]); rib([b, y, SILL], [c, y, 5.8]) }
  }
  for (const x of [X0, X0 + BAY, X0 + 2 * BAY, X1]) rib([x, RY0, SILL], [x, RY1, SILL], 0.2, 0.12)

  box(bar, 1.65, X0 + 0.05, RY0 + 0.1, RY1, 0, SILL - 0.05) // the gutter wall against the pavilion

  // --------------------------------------------------------- the palm house
  const P: [number, number, number, number] = [-29.8, -4.7, 2, 12.1], FRONT = 12.4, EAVE = 9.4, CX = -17.25
  walls(P, EAVE, [0, 1, 3], 2)
  const roof = (e: P2[], top: P2[], z0: number, z1: number, rows: number, skip: number[] = []) => {
    const m: V3 = [(e[0][0] + e[1][0]) / 2, (e[0][1] + e[2][1]) / 2, z0 - 3]
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      if (skip.includes(i)) continue
      glaze([...e[i], z0], [...e[j], z0], [...top[j], z1], [...top[i], z1], m, STEP, rows, W)
    }
    for (let i = 0; i < 4; i++) if (!skip.includes(i) || !skip.includes((i + 3) % 4)) rib([...e[i], z0], [...top[i], z1])
    for (let i = 0; i < 4; i++) if (!skip.includes(i)) rib([...e[i], z0], [...e[(i + 1) % 4], z0], 0.15, 0.12)
  }
  {
    const e = rect(P[0] - 0.25, P[1] + 0.25, P[2] - 0.25, FRONT + 0.2), l = rect(-25.6, -8.9, 5.4, 8.7), z = 12
    roof(e, l, EAVE + 0.1, z, D ? 2 : 1)
    // the clerestory lantern, with its low cap and cresting
    const m: V3 = [CX, 7, z]
    for (let i = 0; i < 4; i++) glaze([...l[i], z - 0.05], [...l[(i + 1) % 4], z - 0.05], [...l[(i + 1) % 4], z + 1.4], [...l[i], z + 1.4], m, STEP, 0, W)
    roof(rect(-25.85, -8.65, 5.15, 8.95), rect(-24.6, -9.9, 7, 7.1), z + 1.4, z + 2.1, 0)
    crest([-24.6, 7.05], [-9.9, 7.05], z + 2.15, 0.75)
    for (const x of [-24.6, -9.9]) {
      box(bar, x - 0.07, x + 0.07, 6.98, 7.12, z + 2, z + 4, true)
      if (D) { box(bar, x - 0.3, x + 0.3, 7, 7.1, z + 3.3, z + 3.45, true); box(bar, x - 0.05, x + 0.45, 7.02, 7.08, z + 3.75, z + 4, true) }
    }
  }
  // The end pavilions, their hipped roofs climbing to the palm house.
  for (const s of [-1, 1]) {
    const X = (d: number) => CX + s * d, r = (a: number, b: number, y0: number, y1: number) => rect(Math.min(X(a), X(b)), Math.max(X(a), X(b)), y0, y1)
    const x = [X(12.55), X(18.95)].sort((a, b) => a - b), side = s < 0 ? 3 : 1, inner = s < 0 ? 1 : 3
    walls([x[0], x[1], 2.6, 12.1], 5.4, [0, side], 1)
    roof(r(12.55, 19.15, 2.4, FRONT + 0.2), r(12.55, 13.7, 7.1, 7.9), 5.45, 9, D ? 1 : 0, [inner])
    const cap = r(12.55, 13.95, 6.85, 8.15)
    bar.loft([ring(cap, 8.75), ring(cap, 9.15)]); bar.cap(ring(cap, 9.15), true)
    if (D) crest([Math.min(X(12.65), X(13.8)), 7.5], [Math.max(X(12.65), X(13.8)), 7.5], 9.15, 0.5, 0.4)
  }

  // ---------------------------------------------------------- the brick front
  const F = north(FRONT)
  /** Rough-cast filling, round arch rings and glazing laid on a brick wall. */
  const lozenge = (c: number, z: number, w: number, h: number) => panel(dash, F, [[c - w, z], [c, z - h], [c + w, z], [c, z + h]], 0.05)
  const head = (c: number, r: number, z: number, w: number) => {
    const a = arc(c, r, z, SEG), b = arc(c, r + w, z, SEG)
    archBand(brick, F, a, b, 0.12)
    if (!D) return
    for (let i = 0; i < SEG; i++) away(brick, [at(F, ...b[i], 0), at(F, ...b[i + 1], 0), at(F, ...b[i + 1], 0.12), at(F, ...b[i], 0.12)], at(F, c, z, 0.06))
  }
  box(brick, P[0], P[1], FRONT - 0.6, FRONT, 0, EAVE + 0.1)
  plate(dash, F, CX - 11.7, CX + 11.7, 5.65, 7.95, 0.03)
  const G = 1.45, SP = 5.65
  for (let i = -2; i <= 2; i++) {
    const c = CX + i * 4.53, a = arc(c, G, SP, SEG), door = i === 0, z0 = door ? 3.1 : 1.75
    panel(win, F, [[c - G, z0], [c + G, z0], ...[...a].reverse()], 0.06)
    head(c, G, SP, 0.55)
    // plum joinery: two mullions, a transom, the inner ring of the fanlight
    for (const s of [-0.48, 0.48]) plate(plum, F, c + s - 0.06, c + s + 0.06, z0, D ? SP : SP + 1.2, 0.09)
    plate(plum, F, c - G, c + G, SP - 0.1, SP + 0.06, 0.1)
    if (D) {
      for (const z of door ? [4.1] : [3.1, 4.4]) plate(plum, F, c - G, c + G, z - 0.05, z + 0.05, 0.095)
      archBand(plum, F, arc(c, 0.42, SP, SEG), arc(c, 0.54, SP, SEG), 0.1)
      archBand(plum, F, arc(c, 0.9, SP, SEG), arc(c, 0.99, SP, SEG), 0.1)
      for (const t of [30, 60, 90, 120, 150]) {
        const k = (t * Math.PI) / 180, q = (r: number, e: number): P2 => [c + r * Math.cos(k) - e * Math.sin(k), SP + r * Math.sin(k) + e * Math.cos(k)]
        panel(plum, F, [q(0.54, -0.04), q(1.45, -0.04), q(1.45, 0.04), q(0.54, 0.04)], 0.095)
      }
      archBand(plum, F, arc(c, G - 0.1, SP, SEG), a, 0.1)
      for (const s of [-1, 1]) plate(plum, F, c + s * (G - 0.05) - 0.05, c + s * (G - 0.05) + 0.05, z0, SP, 0.1)
    }
    if (door) {
      plate(plum, F, c - G, c + G, 0.1, 3.1, 0.08)
      if (D) for (const s of [-1, 1]) plate(win, F, c + s * 0.72 - 0.5, c + s * 0.72 + 0.5, 1.3, 2.8, 0.1)
    } else {
      block(dash, F, c - G - 0.1, c + G + 0.1, 1.58, 1.75, 0, 0.18)
      plate(dash, F, c - 1.35, c + 1.35, 0.4, 1.1, 0.03)
    }
  }
  for (const i of [-1.5, -0.5, 0.5, 1.5]) { // piers between the arches
    const c = CX + i * 4.53
    plate(dash, F, c - 0.34, c + 0.34, 2, 4.4, 0.03)
    if (D) { plate(dash, F, c - 0.34, c + 0.34, 0.4, 1.1, 0.03); lozenge(c, 5.05, 0.3, 0.2) }
  }
  for (const s of [-1, 1]) {
    plate(dash, F, CX + s * 11.55 - 0.45, CX + s * 11.55 + 0.45, 2, 4.4, 0.03)
    plate(dash, F, CX + s * 11.55 - 0.45, CX + s * 11.55 + 0.45, 0.4, 1.1, 0.03)
  }
  // The frieze of diamonds under the gutter.
  { const n = D ? 30 : 15; for (let i = 0; i < n; i++) lozenge(CX - 11.7 + (23.4 * (i + 0.5)) / n, 8.55, 11.7 / n * 0.8, D ? 0.24 : 0.3) }
  if (D) {
    block(brick, F, P[0], P[1], 7.98, 8.14, 0, 0.12); block(brick, F, P[0], P[1], 8.95, 9.15, 0, 0.16)
    for (const s of [-1, 1]) for (const i of [-2, -1, 0, 1, 2]) block(brick, F, CX + i * 4.53 + s * (G + 0.28) - 0.28, CX + i * 4.53 + s * (G + 0.28) + 0.28, 0, SP, 0, 0.12)
  }
  block(plum, F, P[0], P[1], EAVE - 0.05, EAVE + 0.25, -0.1, 0.3)
  /** A brick corner pier, corbelled out at its shoulder under a tiled gable cap. */
  const pier = (c: number, w: number, top: number) => {
    const x = [c - w / 2, c + w / 2], y = [FRONT - 0.75, FRONT + 0.3]
    box(brick, x[0], x[1], y[0], y[1], 0, top - 0.5)
    if (D) for (const [k, z] of [[0.08, 1.2], [0.16, 0.95]]) box(brick, x[0], x[1], y[0], y[1] + k, top - z, top - z + 0.7, true)
    // the tiled cap's ridge runs along the front, its gables face the ends
    const e = 0.1, a = [x[0] - e, x[1] + e], b = [y[0] - e, y[1] + 0.25], my = (b[0] + b[1]) / 2, m: V3 = [c, my, 0]
    for (const k of b) away(brick, [[a[0], k, top - 0.55], [a[1], k, top - 0.55], [a[1], my, top], [a[0], my, top]], m)
    for (const k of a) away(brick, [[k, b[0], top - 0.55], [k, b[1], top - 0.55], [k, my, top]], m)
  }
  for (const s of [-1, 1]) {
    const c0 = CX + s * 15.75, x = [CX + s * 12.55, CX + s * 18.95].sort((a, b) => a - b)
    pier(CX + s * 12.55, 0.95, 10.7)
    pier(CX + s * 18.7, 0.95, 6.8)
    box(brick, x[0], x[1], FRONT - 0.6, FRONT, 0, 5.45)
    plate(dash, F, c0 - 2.35, c0 + 2.35, 2, 4.25, 0.03)
    const R = 1.4, a = arc(c0, R, 1.75, SEG)
    panel(win, F, [[c0 - R, 1.2], [c0 + R, 1.2], ...[...a].reverse()], 0.06)
    head(c0, R, 1.75, 0.5)
    for (const e of [-1, 1]) {
      plate(brick, F, c0 + e * (R + 0.25) - 0.25, c0 + e * (R + 0.25) + 0.25, 0, 1.75, 0.12)
      plate(dash, F, c0 + e * 2.13 - 0.22, c0 + e * 2.13 + 0.22, 0.35, 0.95, 0.03)
    }
    plate(plum, F, c0 - R, c0 + R, 0.05, 1.25, 0.08)
    plate(plum, F, c0 - 0.1, c0 + 0.1, 1.2, 1.75 + R - 0.04, 0.09)
    if (D) {
      archBand(plum, F, arc(c0, R - 0.14, 1.75, SEG), a, 0.1)
      for (const e of [-0.72, 0.72]) plate(plum, F, c0 + e - 0.04, c0 + e + 0.04, 1.2, 2.85, 0.09)
      for (const z of [1.72, 2.3]) plate(plum, F, c0 - 1.2, c0 + 1.2, z - 0.04, z + 0.04, 0.095)
      block(brick, F, x[0], x[1], 4.32, 4.46, 0, 0.12)
    }
    { const n = D ? 8 : 5; for (let i = 0; i < n; i++) lozenge(c0 - 2.5 + (5 * (i + 0.5)) / n, 4.8, D ? 0.22 : 0.3, D ? 0.2 : 0.22) }
    block(plum, F, x[0], x[1], 5.3, 5.55, -0.1, 0.3)
  }

  // The boiler chimney against the south wall, tapering to a corbelled head.
  {
    const c: P2 = [-12.85, 0.95], q = (r: number) => rect(c[0] - r, c[0] + r, c[1] - r, c[1] + r)
    brick.loft([ring(q(1.6), 0), ring(q(1.12), 12.9)])
    brick.loft(D ? [ring(q(1.12), 12.9), ring(q(1.2), 13), ring(q(1.15), 13.1), ring(q(1.42), 13.65), ring(q(1.42), 14.3)] : [ring(q(1.12), 12.9), ring(q(1.42), 13.6), ring(q(1.42), 14.3)])
    brick.cap(ring(q(1.42), 14.3), true)
    plum.cap(ring(q(0.8), 14.32), true)
  }
  // The tall garden door in the south glass.
  {
    const f = south(P[2]), c = -8.9
    block(plum, f, c - 0.95, c + 0.95, 0, 4.7, 0, 0.1)
    for (const s of [-0.43, 0.43]) for (const [a, b] of [[1.3, 2.6], [2.95, 4.4]]) plate(win, f, c + s - 0.33, c + s + 0.33, a, b, 0.14)
  }

  return [
    { part: brick, material: finish('biltmore-brick', 0xb9654f) },
    { part: dash, material: finish('biltmore-roughcast', 0xcdc8bc) },
    { part: glass, material: { ...PALETTE.glass, color: 0xbacfd6 } },
    { part: bar, material: finish('biltmore-glasshouse-frame', 0xe3e6e4) },
    { part: win, material: PALETTE.window },
    { part: plum, material: finish('biltmore-plum-joinery', 0x6f5a66) },
  ]
}

if (import.meta.main) write('avl-biltmore-conservatory', build)
