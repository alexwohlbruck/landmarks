/**
 * Cameron Art Museum, 3201 South 17th Street, Wilmington, NC (Charles
 * Gwathmey of Gwathmey Siegel, opened April 2002). Low and detail models,
 * procedural, CC0-1.0.
 *   bun generators/ilm-cameron-art-museum.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 24.5.
 * Origin -77.915730, 34.184156. The code uses the lidar's own offsets and
 * heights; DX, DY and LIFT move them to the anchor and to y = 0, the lowest
 * ground, along the south side. The north side stands 2.4 m higher.
 *
 * IDENTITY. OSM way/978831370, "Cameron Art Museum".
 *
 * MEASURED: USGS lidar NC_HurricaneFlorence_2_2020 (flown 2020), 0.5 m grid:
 * the long zinc hall (roof 11.4, edge 11.85) with its canopy over the east
 * entrance; the gallery wing with three pyramid skylights (10.3, pyramids to
 * 14.6) and the lower strip beside it (9.5); the small block in the court
 * (8.6); the east wing (10.3 and 9.4); the south wing (10.5) with its bowed
 * west side and the terrace round it (deck 6.5, wall 7.5). Heights are over
 * ground_min. The lidar's walls stand 2 degrees off the OSM outline's.
 * SCALED from p1 to p6: the corner window, the round window, the seven
 * clerestory windows, the pyramids' curbs and bars, the pipes in the wall joints, the
 * entrance glass, doors, soffit and column.
 * ESTIMATED: how far the entrance is recessed under the canopy; the terrace
 * doors at both ends of the bowed wall; the pyramids' apex (0.3 m over the
 * highest return).
 * DOUBTS: no open photo shows the court side of the wings, their north ends
 * or the south wing's east side and end: all are plain.
 * LEFT OUT: the banner on the west wall (it changes), lettering, the zinc's
 * seams, outdoor sculpture, signs and planting, the trailer south of the hall.
 *
 * Photos (evidence, all Wikimedia Commons):
 *  p1 "Cameron Art Museum.jpg", Starjelly3201, CC BY-SA 4.0: the entrance, east
 *  p2 "Cameron Art Museum Front.jpg", Edward Orde, CC BY-SA 4.0: west
 *  p3 "Cameron Art Museum Rear.jpg", Edward Orde, CC BY-SA 4.0: east
 *  p4 "Cameron Art Museum in November 2022.jpg", DiscoA340, CC BY-SA 4.0: west, dusk
 *  p5 "South 17th Street, Wilmington (October 2023) 05.jpg", DiscoA340, CC BY-SA 4.0: south-west
 *  p6 "Independence Boulevard, Wilmington (October 2023) 01.jpg", DiscoA340, CC BY-SA 4.0: west
 * and USGS NAIP (public domain) for the roofs.
 * Night: windows glow, as at dusk in p4; the pyramids were dark then and stay
 * dark. The small wall lights in p4 are left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, arc, capRing, flatShape, lathe, prism, rect } from './sea-tacoma-union-station'
import { box, panel, quadO, triO } from './nash-tennessee-state-capitol'
import { writeLod, slab, edgeFace } from './ilm-federal-courthouse'
import { block, band, sheet } from './ilm-skyline-center'

const DX = -14, DY = 3, LIFT = -1.2

function build(D: boolean) {
  const zinc = new Part(), tile = new Part(), roof = new Part(), win = new Part(), glass = new Part(), trim = new Part()

  // ---------------------------------------------------------------- the long hall
  const HALL: XY[] = [[-18.4, -11.4], [46.9, -11.4], [46.9, -4], [44, -4], [44, 5.3], [-3.3, 5.3], [-3.3, 3.4], [-18.4, 3.4]]
  const TOP: XY[] = [[-18.4, -11.4], [46.9, -11.4], [46.9, -4], [49.5, -4], [49.5, 5.3], [-3.3, 5.3], [-3.3, 3.4], [-18.4, 3.4]]
  const SOFFIT = 9.6
  prism(zinc, null, HALL, 0, SOFFIT)
  block(zinc, roof, TOP, SOFFIT, 11.4, 11.85, 0.35)
  capRing(tile, rect(44, -4, 49.5, 5.3), SOFFIT - 0.02, false) // the canopy's dark soffit
  // west front: the window at the north corner, turning it, and the round one (p2, p5)
  {
    const w = edgeFace([-18.4, 3.4], [-18.4, -11.4]), n = edgeFace([-3.3, 3.4], [-18.4, 3.4])
    panel(win, w, 1.1, 2.1, 3.7, 6.95)
    panel(win, n, 14.35, 1.4, 3.7, 6.95)
    slab(zinc, w, 0, 2.2, 3.5, 3.7, 0, 0.12)
    const bars = D ? [4.5, 5.3, 6.1] : [4.8, 5.9]
    for (const z of bars) { slab(trim, w, 0.05, 2.15, z - 0.05, z + 0.05, 0.05, 0.14); if (D) slab(trim, n, 13.65, 15.05, z - 0.05, z + 0.05, 0.05, 0.14) }
    const segs = D ? 24 : 16
    flatShape(trim, w, arc(10.45, 7.05, 0.98, 0, 360, segs).slice(0, segs), 0.05)
    flatShape(win, w, arc(10.45, 7.05, 0.82, 0, 360, segs).slice(0, segs), 0.09)
  }
  // roof plant (lidar, NAIP)
  if (D) {
    box(roof, 2, -9.3, 5.4, -5.6, 11.4, 12.3)
    for (const [x, y] of [[7.5, -2], [18.5, -2], [22.5, -2], [27.5, -1.5], [32.5, -2], [35.5, -2], [14, -4]] as XY[]) box(roof, x - 0.6, y - 0.6, x + 0.6, y + 0.6, 11.4, 12.2)
  }

  // ---------------------------------------------------------------- the entrance under the canopy (p1, p3)
  {
    const Z0 = 3.5, bow: XY[] = [[47.9, -3], [47.95, -1.9], [47.75, -0.9], [47.2, -0.1], [46.3, 0.3]]
    const room: XY[] = [[43.9, -4], [46.9, -4], [46.9, -3], ...bow, [46.3, 4.9], [43.9, 4.9]]
    prism(zinc, null, room, 0, SOFFIT)
    sheet(win, bow, Z0 + 0.35, SOFFIT - 0.1, 0.05)
    const rows = D ? 7 : 3
    for (let i = 0; i <= rows; i++) {
      const z = Z0 + 0.35 + ((SOFFIT - 0.45 - Z0 - 0.1) * i) / rows
      band(trim, bow, z - 0.05, z + 0.05, 0.05, 0.13)
    }
    for (const [x, y] of D ? [bow[0], bow[2], bow[4]] : [bow[0], bow[4]]) box(trim, x - 0.07, y - 0.07, x + 0.13, y + 0.07, Z0 + 0.3, SOFFIT)
    const f = edgeFace([46.3, 0.3], [46.3, 4.9]) // s runs north
    panel(win, f, 2.3, 4.1, Z0, SOFFIT - 0.1)
    slab(trim, f, 0.25, 4.35, Z0 + 2.4, Z0 + 2.75, 0.05, 0.14)
    for (const s of D ? [0.25, 1.32, 3.28, 4.35] : [0.25, 4.35]) slab(trim, f, s - 0.06, s + 0.06, Z0, SOFFIT, 0.05, 0.14)
    if (D) {
      slab(trim, f, 2.26, 2.34, Z0, Z0 + 2.4, 0.05, 0.14)
      for (const z of [7.2, 8.0, 8.8]) slab(trim, f, 0.25, 4.35, z - 0.04, z + 0.04, 0.05, 0.13)
    }
    lathe(trim, 48.7, 4.4, [[0.36, 0], [0.36, SOFFIT]], D ? 16 : 10)
  }

  // ---------------------------------------------------------------- the tile-clad wings
  /** The slim metal rainwater pipes in the joints of a tile wall, at distances along it (p2, p3, p5). */
  const joints = (a: XY, b: XY, at: number[], z1: number) => {
    if (D) for (const s of at) slab(zinc, edgeFace(a, b), s - 0.06, s + 0.06, 0, z1 - 0.5, 0, 0.1)
  }
  block(tile, roof, rect(-10.3, 6.2, 1.3, 34.3), 0, 10.3, 10.7, 0.35)
  box(tile, -3.3, 5.2, 1.3, 6.3, 0, 10.3, roof)
  block(tile, roof, rect(1.3, 5.2, 5.6, 35.7), 0, 9.5, 9.9, 0.35)
  joints([-10.3, 34.3], [-10.3, 6.2], [6.1, 16.6, 26], 10.7)
  // three pyramid skylights: a curb, four glazed slopes and their bars (p2, p5)
  for (const y of [10.5, 19.9, 29.5]) {
    const x = -4.7, r = 2.2, z0 = 11.45, apex: V3 = [x, y, 14.6]
    const lo = rect(x - 2.4, y - 2.4, x + 2.4, y + 2.4).map(([a, b]): V3 => [a, b, 10.3]), hi = rect(x - 2.25, y - 2.25, x + 2.25, y + 2.25).map(([a, b]): V3 => [a, b, z0])
    zinc.loft([lo, hi]); zinc.cap(hi, true) // the sloping metal curb
    const c: XY[] = rect(x - r, y - r, x + r, y + r)
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4], n: XY = [(a[0] + b[0]) / 2 - x, (a[1] + b[1]) / 2 - y], out: V3 = [n[0] / r * 3.15, n[1] / r * 3.15, 2.2]
      triO(glass, [...a, z0], [...b, z0], apex, out)
      const on = (s: number, t: number, d: number): V3 => { // s along the side, t up it, d off it
        const p = [0, 1].map((k) => (a[k] + (b[k] - a[k]) * s) * (1 - t) + apex[k] * t), l = Math.hypot(...out)
        return [p[0] + (out[0] / l) * d, p[1] + (out[1] / l) * d, z0 + 3.15 * t + (out[2] / l) * d]
      }
      const bar = (s0: number, t0: number, s1: number, t1: number, s2: number, t2: number, s3: number, t3: number) =>
        quadO(trim, on(s0, t0, 0.05), on(s1, t1, 0.05), on(s2, t2, 0.05), on(s3, t3, 0.05), out)
      // hips, then the level bars and the upright ones
      const w = D ? 0.03 : 0.045
      bar(0, 0, w, 0, w * 2, 0.93, 0, 0.93); bar(1 - w, 0, 1, 0, 1, 0.93, 1 - w * 2, 0.93)
      for (const t of D ? [0.02, 0.34, 0.66] : [0.02, 0.45]) bar(0, t, 1, t, 1, t + 0.035, 0, t + 0.035)
      // upright bars run square up the slope: s spreads as the side narrows
      if (D) for (const u of [-0.5, 0, 0.5]) {
        const top = 0.97 - Math.abs(u), at = (o: number, t: number) => 0.5 + (u / 2 + o) / (1 - t)
        bar(at(-0.013, 0), 0, at(0.013, 0), 0, at(0.013, top), top, at(-0.013, top), top)
      }
    }
  }
  // the small block in the court, and the east wing with its two roofs
  block(tile, roof, rect(10.8, 5.2, 21.4, 13), 0, 8.55, 8.9, 0.35)
  block(tile, roof, rect(23.5, 5.2, 32.3, 33.5), 0, 10.3, 10.7, 0.35)
  block(tile, roof, [[32.3, 5.2], [41, 5.2], [41, 6.7], [47.4, 6.7], [47.4, 35.2], [32.3, 35.2]], 0, 9.4, 9.9, 0.35)
  joints([47.4, 6.7], [47.4, 35.2], [3.8, 11.4, 19.5], 9.9) // p3
  panel(win, edgeFace([41, 6.7], [47.4, 6.7]), 1.4, 1.2, 3.5, 5.9) // the glazed door in the corner (p1)

  // ---------------------------------------------------------------- the south wing, its bowed side and the terrace
  block(tile, roof, rect(-3, -41.3, 10.7, -11.3), 0, 10.5, 11.1, 0.35)
  const TRACE: XY[] = [[-6.2, -14.4], [-7.1, -17], [-7.9, -20], [-8.35, -23], [-8.5, -26], [-8.25, -29], [-7.6, -32], [-6.8, -35], [-6.1, -37]] // lidar
  /** The bow in seven equal facets, one to a window. */
  const BOW = Array.from({ length: 8 }, (_, k): XY => {
    const y = -14.4 - (22.6 * k) / 7, i = Math.min(TRACE.length - 2, TRACE.findIndex((_, n) => n + 1 >= TRACE.length || TRACE[n + 1][1] <= y + 1e-9))
    const [a, b] = [TRACE[i], TRACE[i + 1]]
    return [a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]), y]
  })
  block(zinc, roof, [[-2.9, -14.4], ...BOW, [-2.9, -37]], 6.4, 10.5, 10.75, 0.3)
  {
    const T: XY[] = [[-10.5, -11.3], [-10.5, -40], [-3, -40], [-3, -11.3]]
    block(tile, roof, T, 0, 6.5, 7.5, 0.35)
    joints([-10.5, -11.3], [-10.5, -40], [7.4, 15, 22.8], 7.5) // p2
    if (D) {
      for (const [a, b] of [[[-10.4, -11.4], [-10.4, -39.9]], [[-10.4, -39.9], [-3, -39.9]]] as [XY, XY][]) {
        const f = edgeFace(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 2.4)
        slab(trim, f, 0, L, 7.86, 7.94, -0.18, -0.1)
        for (let i = 0; i <= n; i++) slab(trim, f, Math.min(L - 0.06, (L * i) / n), Math.min(L, (L * i) / n + 0.06), 7.5, 7.86, -0.17, -0.11)
      }
    }
    panel(zinc, edgeFace([-10.5, -11.3], [-10.5, -40]), 0.75, 1.1, 1.9, 4.1, 0.05) // the pale door beside the hall (p5)
  }
  // seven windows round the bow, and the terrace doors at its two ends (p2, p6)
  {
    for (let i = 0; i < 7; i++) {
      const [a, b] = [BOW[i], BOW[i + 1]]
      panel(win, edgeFace(a, b), Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 1.2, 7.7, 8.85)
    }
    const w = edgeFace([-3, -11.4], [-3, -41.3])
    panel(win, w, 1.6, 2, 6.6, 8.9)
    panel(win, w, 27.1, 1.6, 6.6, 8.9)
  }

  for (const p of [zinc, tile, roof, win, glass, trim]) for (let i = 0; i < p.pos.length; i += 3) {
    p.pos[i] += DX; p.pos[i + 1] = Math.max(0, p.pos[i + 1] + LIFT); p.pos[i + 2] -= DY
  }
  return writeLod('ilm-cameron-art-museum', 'Cameron Art Museum', [
    { part: zinc, material: finish('cameron-zinc', 0x98a1a9, 0.6) },
    { part: tile, material: finish('cameron-tile', 0x646873) },
    { part: roof, material: finish('cameron-roof', 0xb2b5b7) },
    { part: win, material: PALETTE.window },
    { part: glass, material: PALETTE.glass },
    { part: trim, material: finish('cameron-frames', 0xe3e7ea) },
  ], { bearing: 24.5, height: 13.4, replaces: ['way/978831370'] }, D)
}
if (import.meta.main) { await build(false); await build(true) }
