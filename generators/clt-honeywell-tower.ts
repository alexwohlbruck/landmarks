/**
 * Honeywell Tower (Honeywell global headquarters, 700 S Mint St, Legacy
 * Union, 2021, Goettsch Partners / Childress Klein), Charlotte — original
 * procedural geometry, CC0-1.0.
 * bun generators/clt-honeywell-tower.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor (the
 * centroid of the OSM outline way/1046848108) on the lowest ground. Placed at
 * bearing 49.7, square to Uptown's grid: -x faces South Mint Street, +x the
 * Legacy Union parking deck, +y Bank of America Tower to the north-east.
 *
 * Identity, in order:
 *  - a broad 23-storey slab of red brick framing big glass bays, a modern
 *    take on a brick mill: brick piers full height, glass in seven-storey
 *    sheets, stone cornices at 15, 43 and 83 m over a pale stone foot;
 *  - its top in three steps: the main block's cornice, two brick end
 *    blocks a storey or two higher on each long face, then a glass top tier
 *    set in from the edges;
 *  - the four red "Honeywell" signs: two on the pale louvred screen (the long
 *    sides), two standing on rails off the glass tier (the short ends).
 *
 * Signs (the exception in STYLE.md "Famous signs": the user asked for the
 * buildings' own name signs to be lettered)
 *  - All four are up in December 2025 ("Honeywell Tower along South Mint St
 *    Mid-December 2025": south-west end and, foreshortened, the Mint Street
 *    side of the screen) or in July 2025 (the drone photos: south-east side);
 *    the north-east one is in the 2021, 2022 and 2023 photos. The company's
 *    2020 rezoning petition was also for four (Wikipedia, "Legacy Union").
 *  - Letterforms MEASURED on Soloviev's drone photo, rectified on the H and
 *    the last l: `WORD` is in cap heights. Length is 6.42 caps.
 *  - Size and place MEASURED: 15.7 m long on the screen (drone photo, against
 *    the screen's 35.4 m); 16.8 m long, 2.62 m caps, foot at 90 m on the
 *    glass tier (cameras fitted to the south-west and north-east photos give
 *    16.6-16.8 m and 89.6-90.1 to 92.5-92.7 m).
 *  - Lit red after dark, as they usually are (local knowledge, December 2026);
 *    "Legacy Union November 2022.jpg" caught them white. The low model draws
 *    the letters' faces only, with coarser curves.
 *
 * Evidence:
 *  - OSM: outline way/1046848108 (93 m, 23 levels); parts way/1351679677
 *    (main block, 83 m), way/1351679683-686 (brick end blocks, 89 m, thin L
 *    walls on the long faces' ends), way/1351679678 (glass top tier, 96 m,
 *    inset 2 m from the long faces and 6 m from the ends), way/1351679680
 *    (96 m) and way/1351679681-682 (the screen, 101 m). Plan and heights
 *    from these; OSM's 93 m on the outline is not used.
 *  - FAA Digital Obstacle File (public domain, currency 2026-12-24), obstacle
 *    37-155978: 334 ft (101.8 m) above ground, which agrees with the 101 m.
 *    https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/dof/
 *  - Bands MEASURED with a camera fitted to the December 2025 photo on the
 *    main block's and glass tier's corners: spandrel 61.3-62.8, stone cornice
 *    40.1-42.8, a single row of windows to 35.2, tall glass 34-15.6, stone
 *    cornice 13-15.2 (about +/-1.5 m, worse low down).
 *  - Lidar: USGS_LPC_NC_Phase4_Mecklenburg_2016 (flown 2016-17) predates the
 *    tower; not used.
 *  - Terrain (Mapterhorn): about 4 m of fall to the south-west; elevation 0.
 *  - Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *    "Honeywell Tower in Charlotte, NC, USA.jpg" and "Honeywell Global
 *    Headquarters in Charlotte.jpg" (Quintin Soloviev, CC BY 4.0, drone, July
 *    2025, the south-east long face);
 *    "Honeywell Tower along South Mint St Mid-December 2025.jpg", "Honeywell
 *    Tower Mid October 2022.jpg", "Honeywell Tower S Mint St.jpg", "Legacy
 *    Union April 2023.jpg" and "Legacy Union November 2022.jpg" (night) (City
 *    Dweller 2, CC BY-SA 4.0);
 *    "Honeywell-charlotte-hq-1.jpg" (Scott Ritchie, CC BY-SA 4.0, the
 *    north-east end and its sign);
 *    "Charlotte Skyline during the morning.jpg" (Bruce Emmerling, CC BY-SA
 *    4.0, the south-east side from the south).
 *    No commercial imagery. No look-only sources.
 *
 * Colours: roofs and terraces share the pale stone (white membrane in the drone
 * photos). The top tier is `glass`, dark at night as photographed, so that the
 * lit letters on it read.
 *
 * Estimated: the foot below 13 m (trees and cars hide it); the Mint Street
 * glass bay's 0.6 m projection; the depth of the letters (0.35 m) and their
 * stand-off. Left out: the blue edge lighting of the November 2022 night photo
 * (no way to light it at night without blue lines by day), the medallions,
 * terrace furniture, and the glass tier's 1.3 m eaves (the approved outline
 * is kept).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, onWall, panel, save, walls, type XY } from './chi-aon-center'

const BEARING = 49.7
const ANCHOR: [number, number] = [35.2242414, -80.8515522]

const X = 17.6, Y = 42.4
const MAIN = 83
const R: XY[] = [[-X, -Y], [X, -Y], [X, Y], [-X, Y]]
/** Stone cornices between the glass sheets, bottom and top. */
const BANDS: [number, number][] = [[12.9, 15.2], [40.2, 42.8]]
/** Glass sheets: ground storey, base, tall, single row, and two of seven storeys. */
const SHEETS: [number, number][] = [[0.4, 4.4], [5.8, 12], [16, 33.8], [35.4, 39.6], [43.6, 61.2], [62.8, 80.6]]

// ---------------------------------------------------------------------------
// The wordmark, in cap heights, as convex pieces that share their edges.

type Piece = XY[]
/** Quads between two edges of a stroke, `a` on its left and `b` on its right going along it. */
const strip = (a: XY[], b: XY[]): Piece[] => a.slice(1).map((p, i) => [a[i], b[i], b[i + 1], p])
const box = (x0: number, x1: number, y0: number, y1: number): Piece => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

function wordmark(detail: boolean): Piece[] {
  const n = detail ? 24 : 10
  const oval = (cx: number, cy: number, rx: number, ry: number, deg: number, k = 1): XY => {
    const t = deg * Math.PI / 180, c = Math.cos(t), s = Math.sin(t) // k < 1 squares the oval off
    return [cx + rx * Math.sign(c) * Math.abs(c) ** k, cy + ry * Math.sign(s) * Math.abs(s) ** k]
  }
  const turn = Array.from({ length: n + 1 }, (_, i) => (i * 360) / n)
  const e = (dx: number): Piece[] => {
    const inner: XY[] = [[3.0, 0.43], [3.0, 0.55], [2.97, 0.63], [2.905, 0.66], [2.84, 0.62], [2.81, 0.52], [2.81, 0.43], [2.81, 0.3], [2.81, 0.17], [2.86, 0.09], [2.95, 0.07], [3.06, 0.1], [3.14, 0.16], [3.17, 0.22]]
    const at = [10, 32, 60, 90, 120, 148, 170, 188, 212, 238, 262, 285, 310, 338]
    const keep = (_: unknown, i: number) => detail || i % 2 === 0 || i === at.length - 1
    const ring = strip(inner.filter(keep), at.filter(keep).map((d) => oval(2.905, 0.36, 0.39, 0.39, d)))
    return [...ring, box(2.81, 3.29, 0.3, 0.43)].map((q) => q.map(([x, y]) => [x + dx, y] as XY))
  }
  const ball = Array.from({ length: detail ? 14 : 8 }, (_, i): XY => { const p = oval(3.33, -0.1, 0.12, 0.12, (i * 360) / (detail ? 14 : 8)); return [p[0], Math.max(p[1], -0.22)] })
  return [
    box(0, 0.28, 0, 1), box(0.5, 0.79, 0, 1), box(0.28, 0.5, 0.45, 0.6), // H
    ...strip(turn.map((d) => oval(1.25, 0.36, 0.095, 0.29, d, 0.75)), turn.map((d) => oval(1.245, 0.36, 0.39, 0.39, d))), // o
    box(1.71, 1.98, 0, 0.73), // n
    ...strip([[1.98, 0.54], [2.02, 0.59], [2.08, 0.605], [2.14, 0.58], [2.16, 0.5], [2.16, 0]], [[1.98, 0.66], [2.07, 0.73], [2.2, 0.755], [2.36, 0.7], [2.43, 0.54], [2.43, 0]]),
    ...e(0),
    [[3.27, 0.73], [3.55, 0], [3.69, 0.385], [3.57, 0.73]], // y
    ...strip([[3.82, 0.73], [3.69, 0.385], [3.55, 0], [3.505, -0.13], [3.44, -0.15]], [[3.93, 0.73], [3.81, 0.385], [3.677, 0], [3.6, -0.22], [3.44, -0.22]]),
    ball,
    [[3.93, 0.73], [4.11, 0], [4.32, 0.385], [4.2, 0.73]], [[4.11, 0], [4.35, 0], [4.488, 0.4], [4.32, 0.385]], [[4.32, 0.385], [4.488, 0.4], [4.42, 0.73]], // w
    [[4.42, 0.73], [4.57, 0], [4.77, 0.39], [4.67, 0.73]], [[4.57, 0], [4.82, 0], [4.91, 0.39], [4.77, 0.39]], [[4.77, 0.39], [4.91, 0.39], [4.99, 0.73], [4.87, 0.73]],
    ...e(2.455),
    box(5.8, 6.07, 0, 1), box(6.14, 6.42, 0, 1), // ll
  ]
}
const WORD_LENGTH = 6.42

/** Extrude flat pieces: front, back and the sides no other piece shares. `place(u, v, w)` is right, up and out. */
function extrude(part: Part, pieces: Piece[], w0: number, w1: number, place: (u: number, v: number, w: number) => V3, sides = true) {
  const key = (p: XY, q: XY) => `${p.map((v) => v.toFixed(4))}|${q.map((v) => v.toFixed(4))}`
  const ccw = pieces.map((q) => (q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0 ? q : [...q].reverse()))
  const edges = new Set(ccw.flatMap((q) => q.map((a, i) => key(a, q[(i + 1) % q.length]))))
  for (const q of ccw) {
    for (let i = 1; i < q.length - 1; i++) {
      part.tri(place(...q[0], w1), place(...q[i], w1), place(...q[i + 1], w1))
      if (sides) part.tri(place(...q[0], w0), place(...q[i + 1], w0), place(...q[i], w0))
    }
    if (sides) q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-6 && !edges.has(key(b, a))) part.quad(place(...a, w0), place(...b, w0), place(...b, w1), place(...a, w1))
    })
  }
}

/** Write a detail GLB, held to the detail budget. */
export async function saveDetail(file: string, name: string, anchor: [number, number], bearing: number, parts: { part: Part; material: MaterialSpec }[]) {
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb(name, parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor, bearing })
  if (parts.length > 6 || triangles > 40_000 || glb.length > 1_500_000) throw new Error(`${name}: detail budget exceeded: ${parts.length} materials, ${triangles} triangles, ${glb.length} bytes`)
  await Bun.write(file, glb)
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
}

// ---------------------------------------------------------------------------

function build(detail: boolean) {
  const brick = new Part(), glass = new Part(), stone = new Part(), tier = new Part(), sign = new Part()

  // --- Main block: brick to the cornice, a pale stone foot, stepped-out cornices.
  walls(stone, R, 0, 5.2)
  walls(brick, R, 5.2, MAIN - 1.2)
  const band = (z0: number, z1: number, out: number) => {
    const C: XY[] = [[-X - out, -Y - out], [X + out, -Y - out], [X + out, Y + out], [-X - out, Y + out]]
    walls(stone, C, z0, z1)
    for (let i = 0; i < 4; i++) {
      const a = R[i], b = R[(i + 1) % 4], c = C[i], d = C[(i + 1) % 4]
      stone.quad([d[0], d[1], z0], [c[0], c[1], z0], [a[0], a[1], z0], [b[0], b[1], z0])
      stone.quad([c[0], c[1], z1], [d[0], d[1], z1], [b[0], b[1], z1], [a[0], a[1], z1])
    }
  }
  band(MAIN - 1.2, MAIN, 0.4)
  cap(stone, R, MAIN) // the roofs are white in the drone photos
  for (const [z0, z1] of BANDS) band(z0, z1, 0.3)

  /** Bays on wall a→b, `weights` their relative widths, `pier` of wall between; bars over the glass in the detail model. */
  const bays = (a: XY, b: XY, weights: number[], pier: number, rows: [number, number][], storey = 4.1) => {
    const { L } = onWall(a, b), unit = (L - (weights.length + 1) * pier) / weights.reduce((s, w) => s + w, 0)
    let s = pier
    for (const w of weights) {
      const wide = w * unit
      for (const [z0, z1] of rows) {
        panel(glass, a, b, s, s + wide, z0, z1, 0.05)
        if (!detail) continue
        const floors = Math.round((z1 - z0) / storey), panes = Math.max(1, Math.round(wide / 3))
        for (let k = 1; k < floors; k++) { const z = z0 + (k * (z1 - z0)) / floors; panel(stone, a, b, s, s + wide, z - 0.08, z + 0.08, 0.08) }
        for (let k = 1; k < panes; k++) { const t = s + (k * wide) / panes; panel(stone, a, b, t - 0.07, t + 0.07, z0, z1, 0.09) }
      }
      s += wide + pier
    }
  }
  const LONG = [0.6, 1, 1, 1, 1.6, 1, 1, 1, 0.6], SHORT = [1.35, 1, 1.15]
  for (let i = 0; i < 4; i++) bays(R[i], R[(i + 1) % 4], i % 2 ? LONG : i ? [...SHORT].reverse() : SHORT, 2.0, SHEETS)
  { // the Mint Street side's glass bay, up the middle
    const x0 = -X - 0.6, y = 4.2, z0 = 15.2, z1 = 73.5
    const B: XY[] = [[-X, -y], [-X, y], [x0, y], [x0, -y]]
    for (const i of [1, 2, 3]) {
      const a = B[i], b = B[(i + 1) % 4]
      panel(glass, a, b, 0, onWall(a, b).L, z0, z1, 0)
    }
    cap(stone, B, z1); cap(stone, B, z0, false)
    const n = detail ? 14 : 4
    for (let k = 0; k <= n; k++) { const z = z0 + 0.15 + (k * (z1 - z0 - 0.3)) / n; panel(stone, B[2], B[3], 0, 2 * y, z - 0.15, z + 0.15, 0.03) }
    for (const s of detail ? [0.12, 2.8, 5.6, 8.28] : [0.2, 8.2]) panel(stone, B[2], B[3], s - 0.12, s + 0.12, z0, z1, 0.04)
  }

  // --- Glass top tier (way/1351679678): x -15.8..15.2, y -36.6..35.5, 83 to 96.
  const T: XY[] = [[-15.8, -36.6], [15.2, -36.6], [15.2, 35.5], [-15.8, 35.5]]
  walls(tier, T, MAIN, 96)
  cap(stone, T, 96)
  for (let i = 0; i < 4; i++) {
    const a = T[i], b = T[(i + 1) % 4], { L } = onWall(a, b), n = Math.round(L / (detail ? 3.4 : 6)), w = detail ? 0.09 : 0.2
    for (let k = 0; k <= n; k++) panel(stone, a, b, Math.max(0, (k * L) / n - w), Math.min(L, (k * L) / n + w), MAIN, 96, 0.04)
    for (const z of detail ? [87.1, 90.3, 93.4] : [89.4]) panel(stone, a, b, 0, L, z - w, z + w, 0.05)
    panel(stone, a, b, 0, L, 94.8, 96, 0.06)
  }

  // --- Brick end blocks (way/1351679683-686): thin L walls to 89 at the long faces' ends.
  const ends: XY[][] = [
    [[9.4, -37.9], [17.6, -37.8], [17.6, -6.8], [15.1, -6.8], [15.1, -36.6], [9.4, -36.6]],
    [[15.2, 5.7], [17.6, 5.7], [17.6, 36.7], [9.3, 36.8], [9.3, 35.5], [15.2, 35.5]],
    [[-17.6, 5.8], [-15.8, 5.7], [-15.8, 35.5], [-9.2, 35.5], [-9.2, 36.9], [-17.6, 37.0]],
    [[-17.6, -37.6], [-9.3, -37.8], [-9.3, -36.6], [-15.7, -36.6], [-15.7, -6.6], [-17.6, -6.6]],
  ]
  for (const E of ends) {
    walls(brick, E, MAIN, 88.4)
    walls(stone, E, 88.4, 89)
    cap(stone, E, 89)
  }
  // their windows: three per block on the long faces, one on the end
  for (const [a, b] of [[[17.6, -37.8], [17.6, -6.8]], [[17.6, 5.7], [17.6, 36.7]], [[-17.6, 37.0], [-17.6, 5.8]], [[-17.6, -6.6], [-17.6, -37.6]]] as [XY, XY][]) {
    bays(a, b, [1, 1, 1], 1.6, [[MAIN + 0.8, 87.6]], 9)
  }
  for (const [a, b] of [[[9.4, -37.9], [17.6, -37.8]], [[17.6, 36.7], [9.3, 36.8]], [[-9.2, 36.9], [-17.6, 37.0]], [[-17.6, -37.6], [-9.3, -37.8]]] as [XY, XY][]) {
    bays(a, b, [1], 1.4, [[MAIN + 0.8, 87.6]], 9)
  }

  // --- The screen (way/1351679680-682): grey louvres, 96 to 101.
  const S: XY[] = [[-12.0, -18.3], [10.9, -18.3], [10.9, 17.1], [-11.9, 17.1]]
  walls(stone, S, 96, 101) // pale grey in the drone photo
  cap(stone, S, 101)
  for (let i = 0; i < 4; i++) {
    const a = S[i], b = S[(i + 1) % 4], { L } = onWall(a, b)
    for (const z of detail ? [96.3, 96.95, 97.6, 98.25, 98.9, 99.55, 100.2, 100.8] : [96.6, 100.6]) panel(tier, a, b, 0, L, z, z + (detail ? 0.14 : 0.2), 0.03)
  }

  // --- The four signs.
  const word = wordmark(detail)
  const letters = (a: XY, b: XY, cap_: number, z: number, off: number) => {
    const { L, P } = onWall(a, b), s0 = (L - WORD_LENGTH * cap_) / 2
    const place = (u: number, v: number, w: number) => P(s0 + u * cap_, z + v * cap_, w)
    extrude(sign, word, off, off + 0.35, place, detail)
    if (off < 0.3) return
    for (const v of [0.1, 0.62]) { // the rails they stand on, and their arms
      const z0 = z + v * cap_, s1 = s0 + WORD_LENGTH * cap_, o0 = off - 0.18, r = 0.09
      stone.quad(P(s0, z0 - r, off - 0.02), P(s1, z0 - r, off - 0.02), P(s1, z0 + r, off - 0.02), P(s0, z0 + r, off - 0.02))
      stone.quad(P(s0, z0 + r, off - 0.02), P(s1, z0 + r, off - 0.02), P(s1, z0 + r, o0), P(s0, z0 + r, o0))
      stone.quad(P(s0, z0 - r, o0), P(s1, z0 - r, o0), P(s1, z0 - r, off - 0.02), P(s0, z0 - r, off - 0.02))
      if (detail) for (let k = 0; k <= 5; k++) {
        const s = s0 + 0.3 + (k * (s1 - s0 - 0.6)) / 5
        stone.quad(P(s - r, z0 + r, off - 0.05), P(s + r, z0 + r, off - 0.05), P(s + r, z0 + r, 0), P(s - r, z0 + r, 0))
        stone.quad(P(s - r, z0 - r, 0), P(s + r, z0 - r, 0), P(s + r, z0 - r, off - 0.05), P(s - r, z0 - r, off - 0.05))
        for (const q of [-r, r]) { const e = [P(s + q, z0 - r, 0), P(s + q, z0 - r, off - 0.05), P(s + q, z0 + r, off - 0.05), P(s + q, z0 + r, 0)]; if (q < 0) stone.quad(e[0], e[1], e[2], e[3]); else stone.quad(e[3], e[2], e[1], e[0]) }
      }
    }
  }
  letters(S[1], S[2], 2.45, 97.65, 0.12)
  letters(S[3], S[0], 2.45, 97.65, 0.12)
  letters(T[0], T[1], 2.62, 90.0, 0.7)
  letters(T[2], T[3], 2.62, 90.0, 0.7)

  return [
    { part: brick, material: finish('honeywell-brick', 0xa95a43) },
    { part: glass, material: { ...PALETTE.window, color: 0x6d8fa3 } },
    { part: stone, material: PALETTE.stone },
    { part: tier, material: { ...PALETTE.glass, color: 0x86a9bb } },
    { part: sign, material: finish('neon-honeywell-red', 0xc0303a, 0.6) },
  ]
}

if (import.meta.main) {
  await save('clt-honeywell-tower', 'Honeywell Tower', ANCHOR, BEARING, build(false))
  const file = process.argv[2] ? process.argv[2].replace(/\.glb$/, '.detail.glb') : new URL('../models/clt-honeywell-tower.detail.glb', import.meta.url).pathname
  await saveDetail(file, 'Honeywell Tower', ANCHOR, BEARING, build(true))
}
