/**
 * The signs of Two Times Square (the Renaissance New York Times Square hotel,
 * 714 Seventh Avenue), at the north end of Times Square behind the TKTS
 * stairs, with the Coca-Cola sign. Procedural, CC0-1.0.
 *   bun generators/nyc-two-times-square-signs.ts   (writes the low and the detail GLB)
 *
 * Signage only: replaces nothing. The host stays the map's OSM extrusion:
 * building way/266149351 with the tower way/258619249 (94.5 m), the podium in
 * front way/258619245 (18 m) and the base behind way/258619251 (18 m).
 *
 * Lettering: STYLE.md letters only famous signs. The Coca-Cola script is one.
 * The hotel's own name is the exception the user asked for in the sign sweep
 * of December 2026: the big "R" and RENAISSANCE on Seventh Avenue and on the
 * ends of the entrance canopy, there in 2018 (n4) and in May 2026 (a1). The
 * screens' pictures and tenants change, so screens are plain colour blocks,
 * as on every other sign model of the square: no advert is lettered, nor is
 * the brand on the third screen, which is part of its picture.
 *
 * Map frame: x east, y north, z up, metres, built in the turned frame: +y is
 * the tower's long axis, bearing 22.0, so the stack faces -y straight down
 * the square. The origin (-73.9847453, 40.7594686) is the middle of the
 * tower's south face, which is y = 0 from x = -9.1 to 9.2.
 *
 * Measured in 2026 with a joint camera fit of n1, c8 and c9 (three dated
 * photos from 95 to 185 m; 3 to 24 px rms), tied to OSM and to the billboards of
 * 1600 Broadway behind, whose place the lidar gives (old values in brackets):
 * - the top sign 86.9-98.8 m (85.7-98.4), its rail to 100.5;
 * - the upper screen 64.5-84.5 m, 12.9 m wide (63.6-83.8, 12.2);
 * - the third screen 43.5-63.1 m, 12.1 m wide (42.3-62.3, 11.6), whose ends
 *   are rounded and lit (c5, c8, n1);
 * - the Coca-Cola sign 21.6-41.8 m, 12.6 m wide (20.0-40.7, 12.8; Wikipedia
 *   gives 68 x 42 ft, 20.7 x 12.8 m);
 * - the two podium screens 14.3-19.1 m and up to 11.2 m (12.8-17.9 and
 *   10.0). Both run on round the corner into Seventh Avenue (c2, c3, n1, and
 *   the lidar's 19.5 m edge up to y = -2.3), which is why they look wider
 *   than the podium's front from close by.
 * Triangulated from c8, c9 and n1 (rays meet within 0.5 m):
 * - the LED screen on the base's roof along Broadway, 21.5-31.4 m, 18.6 m
 *   long (n1, c8, c9);
 * - the theatre billboard round the base's Broadway corner, 13.3-19.0 m
 *   (Book of Mormon in c8, c9, g6), printed and lit by lamps below it.
 * From n4 alone, by the vanishing points of its two walls and the 18 m base:
 * the hotel's framed panel, 16.4 x 8.6 m, its letters, and the canopy,
 * 16.4 m long and 4.2 m deep, 3.7-5.5 m up.
 * Estimated: the cabinets' depth, the lower podium screen's bottom (4.4 m,
 * behind the TKTS stairs in every photo), the service platforms, struts and
 * lamp arms, and the canopy's south end, taken as the north end's mirror.
 *
 * The script is the outline of the real letters, traced by computer from c5
 * (7827 px wide, white on plain red) after squaring up the sign's face, not
 * strokes of even width as before. The "R" is traced the same way from n4,
 * where the thin tip of its leg is in shade and is drawn by eye. The small
 * RENAISSANCE letters are drawn to n4's proportions.
 *
 * Colours: the screens are lit blocks, `neon-*`, in the colours the
 * neighbours use. The hotel's panel is black glass, `glass-black`, over the
 * map's pale walls, or its white letters would not be seen; it reflects the
 * sky by day and stays dark at night, as in a1. No surface here is bare
 * metal: frames and arms are painted, the panel's gold frame is satin paint.
 *
 * Photos (all EVIDENCE):
 * - c1 "2017 Coke Sign.jpg", Primary686, CC BY-SA 3.0.
 *   https://commons.wikimedia.org/wiki/File:2017_Coke_Sign.jpg
 * - c2 "Times Square New York City November 25, 2018.jpg", Jaggerhornik,
 *   CC BY-SA 4.0: the stack at night.
 *   https://commons.wikimedia.org/wiki/File:Times_Square_New_York_City_November_25,_2018.jpg
 * - c3 "Times Square, New York 2019 11.jpg", dconvertini, CC BY-SA 2.0.
 *   https://commons.wikimedia.org/wiki/File:Times_Square,_New_York_2019_11.jpg
 * - c5 "New York, 2019 (48621790642).jpg", Sergiy Galyonkin, CC BY-SA 2.0:
 *   the script's trace.
 *   https://commons.wikimedia.org/wiki/File:New_York,_2019_(48621790642).jpg
 * - c8 "2025-10-19 02.41.42 Choi Kwang-mo Nongshim Shin Ramyun Light Ups
 *   New York Times Square with KPop Demon Hunters.jpg", Choikwangmo25, CC0.
 *   https://commons.wikimedia.org/wiki/File:2025-10-19_02.41.42_Choi_Kwang-mo_Nongshim_Shin_Ramyun_Light_Ups_New_York_Times_Square_with_KPop_Demon_Hunters.jpg
 * - c9 "Times Square, New York City, 20231003 1238 1922.jpg", Jakub Hałun,
 *   CC BY 4.0.
 *   https://commons.wikimedia.org/wiki/File:Times_Square,_New_York_City,_20231003_1238_1922.jpg
 * - n1 "2024-06-17 10 18 23 View north-northeast from near the intersection
 *   of 7th Avenue, Broadway and 45th Street [...].jpg", Famartin, CC BY-SA 4.0.
 *   https://commons.wikimedia.org/wiki/File:2024-06-17_10_18_23_View_north-northeast_from_near_the_intersection_of_7th_Avenue,_Broadway_and_45th_Street_in_Times_Square,_Manhattan,_New_York_City,_New_York.jpg
 * - n4 "W 48th St 7th Av 03 - Two Times Square.jpg", Tdorante10, CC BY-SA
 *   4.0, March 2018: the hotel's sign and canopy.
 *   https://commons.wikimedia.org/wiki/File:W_48th_St_7th_Av_03_-_Two_Times_Square.jpg
 * - a1 "Mapillary (Satsuka Osaka) 2026-05-17 02H34M01S000 [...].jpg",
 *   CC BY-SA 4.0: the same, lit, in May 2026.
 *   https://commons.wikimedia.org/wiki/File:Mapillary_(Satsuka_Osaka)_2026-05-17_02H34M01S000_(1011417441226281_at_d4YbJUKBnRXSo3WwuqECZa).jpg
 * - g6 "Times Square Ferris Wheel 001.jpg", Kidfly182, CC BY-SA 4.0, 2021:
 *   the theatre billboard and the lamps under it.
 *   https://commons.wikimedia.org/wiki/File:Times_Square_Ferris_Wheel_001.jpg
 *
 * Doubts: the pictures change, so the colours are stand-ins. The tower's
 * shoulders are lower than its middle bay in every photo (about 75 m), but
 * the host is the map's. The restaurant's small vertical sign on Broadway is
 * a tenant's and is left out.
 */
import { Part, writeGlb, type V3, cross, sub } from './mesh'
import { finish } from './palette'
import { Pen, strokes } from './lettering'
import { outlines, type Glyph, type Pt } from './outline-letters'

// ------------------------------------------------------------ helpers, shared with nyc-1600-broadway-signs.ts
/** A quad wound to face along `want`. */
export function face(p: Part, q: V3[], want: V3) {
  const n = cross(sub(q[1], q[0]), sub(q[2], q[0]))
  if (n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0) q = [...q].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** An upright wall seen from outside: origin, and the direction to the reader's right. */
export type Wall = { o: Pt; u: Pt }
export const wall = (from: Pt, to: Pt): Wall => {
  const l = Math.hypot(to[0] - from[0], to[1] - from[1])
  return { o: from, u: [(to[0] - from[0]) / l, (to[1] - from[1]) / l] }
}
/** s along the wall, z up, d out of it. */
export const on = (w: Wall, s: number, z: number, d: number): V3 => [w.o[0] + w.u[0] * s + w.u[1] * d, w.o[1] + w.u[1] * s - w.u[0] * d, z]
/** A box on a wall; `skip` leaves out hidden faces: b(ack), f(ront), t(op), u(nderside), l(eft), r(ight). */
export function box(p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  const n: V3 = [w.u[1], -w.u[0], 0], u: V3 = [w.u[0], w.u[1], 0], neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
  const c = (s: number, z: number, d: number) => on(w, s, z, d)
  if (!skip.includes('f')) face(p, [c(s0, z0, d1), c(s1, z0, d1), c(s1, z1, d1), c(s0, z1, d1)], n)
  if (!skip.includes('b')) face(p, [c(s0, z0, d0), c(s1, z0, d0), c(s1, z1, d0), c(s0, z1, d0)], neg(n))
  if (!skip.includes('t')) face(p, [c(s0, z1, d0), c(s1, z1, d0), c(s1, z1, d1), c(s0, z1, d1)], [0, 0, 1])
  if (!skip.includes('u')) face(p, [c(s0, z0, d0), c(s1, z0, d0), c(s1, z0, d1), c(s0, z0, d1)], [0, 0, -1])
  if (!skip.includes('r')) face(p, [c(s1, z0, d0), c(s1, z1, d0), c(s1, z1, d1), c(s1, z0, d1)], u)
  if (!skip.includes('l')) face(p, [c(s0, z0, d0), c(s0, z1, d0), c(s0, z1, d1), c(s0, z0, d1)], neg(u))
}
/**
 * A screen in its cabinet along a path in plan, read from left to right:
 * `out` is the lit face's line, `back` the cabinet's, point for point. The lit
 * face sits in a border `b` wide, flush with it, and turns the corners.
 */
export function screen(lit: Part, cabinet: Part, out: Pt[], back: Pt[], z0: number, z1: number, b = 0.3, sides = cabinet) {
  const n = out.length, P = (q: Pt, z: number): V3 => [q[0], q[1], z]
  const cut = (a: Pt, c: Pt): Pt => { const l = Math.hypot(c[0] - a[0], c[1] - a[1]); return [a[0] + (c[0] - a[0]) * b / l, a[1] + (c[1] - a[1]) * b / l] }
  const L = cut(out[0], out[1]), R = cut(out[n - 1], out[n - 2])
  for (let i = 0; i < n - 1; i++) {
    const a = out[i], c = out[i + 1], w: V3 = [c[1] - a[1], a[0] - c[0], 0], la = i ? a : L, lc = i < n - 2 ? c : R
    face(lit, [P(la, z0 + b), P(lc, z0 + b), P(lc, z1 - b), P(la, z1 - b)], w)
    face(cabinet, [P(a, z0), P(c, z0), P(lc, z0 + b), P(la, z0 + b)], w)
    face(cabinet, [P(a, z1), P(c, z1), P(lc, z1 - b), P(la, z1 - b)], w)
    const e = back[i], f = back[i + 1]
    face(cabinet, [P(e, z0), P(f, z0), P(f, z1), P(e, z1)], [-w[0], -w[1], 0])
    face(cabinet, [P(a, z1), P(c, z1), P(f, z1), P(e, z1)], [0, 0, 1])
    face(cabinet, [P(a, z0), P(c, z0), P(f, z0), P(e, z0)], [0, 0, -1])
  }
  for (const [k, a, c, l, e] of [[1, out[0], out[1], L, back[0]], [-1, out[n - 1], out[n - 2], R, back[n - 1]]] as [number, Pt, Pt, Pt, Pt][]) {
    face(cabinet, [P(a, z0), P(l, z0 + b), P(l, z1 - b), P(a, z1)], [k * (c[1] - a[1]), k * (a[0] - c[0]), 0])
    face(sides, [P(a, z0), P(a, z1), P(e, z1), P(e, z0)], [a[0] - c[0], a[1] - c[1], 0])
  }
}
/** A flat screen on a wall. */
export const flat = (lit: Part, cabinet: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, b = 0.3, sides = cabinet) => {
  const p = (s: number, d: number): Pt => { const q = on(w, s, 0, d); return [q[0], q[1]] }
  screen(lit, cabinet, [p(s0, d1), p(s1, d1)], [p(s0, d0), p(s1, d0)], z0, z1, b, sides)
}
/** A square bar from A to B, 2h across, with its ends closed. */
export function strut(p: Part, A: V3, B: V3, h: number) {
  const d = sub(B, A), ref: V3 = Math.abs(d[2]) < 0.9 * Math.hypot(...d) ? [0, 0, 1] : [1, 0, 0]
  const unit = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
  const s = unit(cross(d, ref)), t = unit(cross(d, s))
  const ring = (P: V3) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => P.map((v, i) => v + (s[i] * a + t[i] * b) * h) as V3)
  const a = ring(A), b = ring(B)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, m = [0, 1, 2].map((k) => a[i][k] + a[j][k] - 2 * A[k]) as V3
    face(p, [a[i], a[j], b[j], b[i]], m)
  }
  face(p, a, sub(A, B)); face(p, b, d)
}
/** A small octahedral lamp. */
export function bead(p: Part, c: V3, r: number) {
  const v = (x: number, y: number, z: number): V3 => [c[0] + x * r, c[1] + y * r, c[2] + z * r]
  for (const x of [1, -1]) for (const y of [1, -1]) for (const z of [1, -1]) face(p, [v(x, 0, 0), v(0, y, 0), v(0, 0, z)], [x, y, z])
}
/** Write one GLB inside its budget. */
export async function save(id: string, title: string, det: boolean, parts: Parameters<typeof writeGlb>[1], bearing: number) {
  const used = parts.filter((x) => x.part.triangles), triangles = used.reduce((s, x) => s + x.part.triangles, 0)
  let top = 0
  for (const { part } of used) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb(title, used, { license: 'CC0-1.0', bearing, elevation: 0, height: top, frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', replaces: [] })
  console.log(`${id}${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes; ${used.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${id}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}

// ------------------------------------------------------------ the lettering
/** The Coca-Cola script, in metres on the sign's face: u from its middle, v from its foot (c5). */
const SCRIPT: Glyph[] = [
  { ring: [[-2.42,20.39],[-2.26,20.4],[-2.15,20.34],[-2.08,20.23],[-2.13,20.04],[-2.26,19.91],[-2.34,19.9],[-2.36,20.02],[-2.29,20.12],[-2.19,20.17],[-2.18,20.23],[-2.23,20.27],[-2.44,20.24],[-2.69,20.07],[-3.12,19.61],[-3.26,19.39],[-3.5,18.89],[-3.55,18.69],[-3.55,18.41],[-3.47,18.23],[-3.38,18.13],[-3.19,18.05],[-2.89,18.05],[-1.77,18.32],[-1.34,18.33],[-1.01,18.24],[-0.62,17.99],[-0.59,17.92],[-0.82,18.01],[-1.06,18.04],[-1.41,17.93],[-1.76,18.13],[-2.34,18.12],[-2.99,17.95],[-3.29,17.93],[-3.59,17.99],[-3.82,18.19],[-3.9,18.48],[-3.88,18.77],[-3.79,19.09],[-3.51,19.59],[-3.02,20.08],[-2.76,20.28]] },
  { ring: [[-1.39,19.79],[-1.32,19.79],[-1.22,19.71],[-1.18,19.64],[-1.21,19.52],[-1.32,19.36],[-1.43,19.34],[-1.47,19.41],[-1.43,19.49],[-1.28,19.61],[-1.31,19.67],[-1.43,19.64],[-1.7,19.36],[-1.88,19.04],[-1.93,18.84],[-1.86,18.72],[-1.74,18.73],[-1.57,18.83],[-1.03,19.51],[-0.81,19.71],[-0.59,19.8],[-0.47,19.74],[-0.39,19.78],[-0.21,19.76],[-0.7,18.88],[-0.7,18.81],[-0.66,18.79],[-0.33,19.16],[-0.28,19.16],[-0.26,19.12],[-0.38,18.94],[-0.69,18.63],[-0.84,18.56],[-0.93,18.55],[-0.98,18.59],[-1.04,18.72],[-1.18,18.58],[-1.36,18.55],[-1.47,18.66],[-1.48,18.82],[-1.81,18.57],[-1.91,18.53],[-2.08,18.54],[-2.17,18.61],[-2.2,18.68],[-2.2,18.89],[-2.06,19.23],[-2.09,19.25],[-2.2,19.19],[-2.38,18.91],[-2.71,18.61],[-2.92,18.53],[-3.05,18.62],[-3.08,18.76],[-3.07,18.88],[-2.96,19.14],[-2.76,19.43],[-2.48,19.68],[-2.26,19.78],[-2.17,19.78],[-2.09,19.73],[-2.03,19.61],[-2.1,19.36],[-2.08,19.32],[-1.91,19.42],[-1.64,19.67]], holes: [[[-0.62,19.68],[-0.82,19.48],[-1.04,19.14],[-1.18,18.84],[-1.12,18.77],[-1.05,18.79],[-0.95,18.89],[-0.61,19.44],[-0.51,19.64],[-0.56,19.68]],[[-2.28,19.66],[-2.42,19.46],[-2.34,19.35],[-2.24,19.32],[-2.18,19.36],[-2.13,19.62],[-2.19,19.67]],[[-2.52,19.38],[-2.75,18.98],[-2.75,18.84],[-2.69,18.78],[-2.59,18.81],[-2.41,18.99],[-2.27,19.23],[-2.41,19.3],[-2.48,19.38]]] },
  { ring: [[1.48,20.39],[1.54,20.4],[1.71,20.32],[2.01,20.4],[2.21,20.38],[2.62,20.16],[2.77,20.05],[2.77,20.01],[2.61,19.87],[2.09,20.2],[1.96,20.25],[1.77,20.25],[1.69,19.91],[1.55,19.66],[1.38,19.48],[1.18,19.4],[1.09,19.43],[1.03,19.51],[1.07,19.71],[1.27,19.99],[1.61,20.27],[1.56,20.31],[1.29,20.22],[0.83,19.82],[0.49,19.39],[0.22,18.94],[0.1,18.62],[0.07,18.32],[0.14,18.18],[0.29,18.12],[0.51,18.2],[0.83,18.56],[0.93,18.77],[0.97,18.98],[0.93,19.05],[0.81,19.03],[0.68,18.89],[0.59,18.66],[0.31,18.46],[0.27,18.49],[0.36,18.76],[0.46,18.93],[0.6,19.07],[0.79,19.17],[0.94,19.17],[1.03,19.02],[1.03,18.88],[0.82,18.41],[0.56,18.13],[0.29,17.97],[-0.01,17.97],[-0.12,18.02],[-0.22,18.14],[-0.27,18.32],[-0.25,18.57],[-0.16,18.86],[0.17,19.41],[0.38,19.69],[0.79,20.07],[1.12,20.29],[1.36,20.38]], holes: [[[1.63,20.19],[1.44,20.05],[1.16,19.73],[1.12,19.57],[1.14,19.49],[1.27,19.51],[1.51,19.72],[1.67,20.06],[1.68,20.18]]] },
  { ring: [[0.03,19.74],[0.2,19.74],[0.17,19.62],[0.09,19.52],[-0.09,19.52],[-0.11,19.56]] },
  { ring: [[3.36,20.38],[3.42,20.38],[3.5,20.32],[3.43,20.07],[3.39,20.05],[3.37,20.07],[3.42,20.26],[3.36,20.28],[2.88,19.84],[2.59,19.44],[2.3,18.91],[2.33,18.89],[2.4,18.94],[2.65,19.16],[3.11,19.68],[3.16,19.71],[3.18,19.68],[3.07,19.51],[2.67,19.1],[2.19,18.71],[2.05,18.36],[2.07,18.18],[2.11,18.16],[2.19,18.22],[2.63,18.82],[2.98,19.14],[3.19,19.17],[3.29,19.11],[3.36,19.15],[3.52,19.15],[3.53,19.07],[3.03,18.24],[3.05,18.19],[3.11,18.19],[3.32,18.39],[3.44,18.57],[3.49,18.57],[3.49,18.52],[3.14,18.1],[2.91,17.97],[2.79,17.98],[2.71,18.11],[2.56,17.99],[2.36,17.96],[2.3,18.01],[2.24,18.16],[2.02,17.98],[1.81,17.99],[1.77,18.06],[1.77,18.29],[1.87,18.57],[1.84,18.61],[1.71,18.57],[1.54,18.29],[1.31,18.06],[1.11,17.95],[0.99,17.95],[0.92,18.01],[0.88,18.21],[0.97,18.48],[1.16,18.77],[1.43,19.05],[1.66,19.18],[1.82,19.15],[1.87,19.09],[1.88,18.94],[1.8,18.69],[1.91,18.69],[2.36,19.48],[2.63,19.81],[2.96,20.13],[3.17,20.29]], holes: [[[1.7,19.07],[1.6,19.02],[1.53,18.93],[1.54,18.79],[1.61,18.72],[1.69,18.68],[1.77,18.82],[1.8,18.96],[1.77,19.06]],[[3.12,19.04],[3.02,18.98],[2.84,18.77],[2.62,18.41],[2.58,18.27],[2.49,18.2],[2.38,18.2],[2.36,18.17],[2.54,18.15],[2.76,18.24],[3.21,18.98],[3.2,19.04]],[[1.43,18.77],[1.22,18.44],[1.2,18.23],[1.26,18.17],[1.36,18.22],[1.52,18.38],[1.64,18.59]]] },
  { ring: [[3.91,20.24],[3.94,20.24],[3.92,20.19],[3.76,20.02],[3.46,19.82],[3.26,19.75],[2.96,19.77],[2.97,19.82],[3.09,19.94],[3.39,19.97],[3.54,20.02]] },
] as Glyph[]
/** The hotel's R, one high, from the left end of its foot (n4). */
const BIG_R = { ring: [[0.222,0.998],[0.499,1.0],[0.62,0.989],[0.775,0.947],[0.855,0.887],[0.894,0.804],[0.9,0.743],[0.874,0.649],[0.85,0.61],[0.753,0.529],[0.572,0.472],[0.698,0.416],[0.736,0.387],[0.791,0.323],[0.889,0.141],[0.963,0.081],[1.065,0.051],[1.152,0.081],[1.165,0.064],[1.065,0.014],[0.919,0.011],[0.831,0.042],[0.77,0.087],[0.695,0.174],[0.587,0.39],[0.544,0.445],[0.477,0.481],[0.372,0.481],[0.321,0.461],[0.308,0.434],[0.292,0.124],[0.306,0.08],[0.328,0.061],[0.377,0.038],[0.438,0.03],[0.444,0.012],[0.25,0.0],[0.0,0.008],[0.007,0.024],[0.068,0.033],[0.098,0.052],[0.126,0.124],[0.137,0.213],[0.176,0.909],[0.156,0.965],[0.101,0.962],[0.074,0.975],[0.101,0.989]], holes: [[[0.413,0.959],[0.377,0.952],[0.358,0.931],[0.33,0.528],[0.361,0.497],[0.537,0.503],[0.643,0.558],[0.697,0.616],[0.734,0.721],[0.728,0.821],[0.69,0.892],[0.632,0.936],[0.516,0.962]]] } as Glyph
/** Roman capitals one high, as on the hotel's panel (n4). */
const arcs = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => { const t = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)] })
const S_LINE: Pt[] = [[0.56, 0.72], [0.52, 0.97], [0.3, 1.02], [0.08, 0.9], [0.06, 0.68], [0.2, 0.52], [0.44, 0.38], [0.44, 0.16], [0.28, 0.06], [0.1, 0.1], [0.03, 0.3], [0, 0.3], [0.02, 0.03], [0.28, -0.02], [0.54, 0.08], [0.6, 0.32], [0.46, 0.5], [0.24, 0.64], [0.2, 0.82], [0.32, 0.93], [0.46, 0.88], [0.53, 0.72]]
const ROMAN: Record<string, [number, Glyph]> = {
  R: [0.84, { ring: BIG_R.ring.map(([u, v]) => [u * 0.72, v]), holes: BIG_R.holes!.map((h) => h.map(([u, v]) => [u * 0.72, v] as Pt)) }],
  E: [0.66, { ring: [[0, 0], [0.6, 0], [0.64, 0.24], [0.6, 0.24], [0.54, 0.08], [0.27, 0.07], [0.27, 0.47], [0.44, 0.47], [0.47, 0.37], [0.51, 0.37], [0.51, 0.65], [0.47, 0.65], [0.44, 0.55], [0.27, 0.55], [0.27, 0.93], [0.52, 0.92], [0.57, 0.77], [0.61, 0.77], [0.59, 1], [0, 1], [0, 0.95], [0.1, 0.92], [0.1, 0.08], [0, 0.05]] }],
  N: [0.9, { ring: [[0, 0], [0.28, 0], [0.28, 0.05], [0.18, 0.09], [0.18, 0.76], [0.71, -0.02], [0.78, -0.02], [0.78, 0.92], [0.88, 0.95], [0.88, 1], [0.6, 1], [0.6, 0.95], [0.7, 0.91], [0.7, 0.32], [0.25, 1], [0, 1], [0, 0.95], [0.1, 0.91], [0.1, 0.09], [0, 0.05]] }],
  A: [0.84, { ring: [[0, 0], [0.27, 0], [0.27, 0.05], [0.19, 0.08], [0.25, 0.27], [0.53, 0.27], [0.58, 0.08], [0.5, 0.05], [0.5, 0], [0.84, 0], [0.84, 0.05], [0.77, 0.08], [0.46, 1.01], [0.38, 1.01], [0.1, 0.08], [0, 0.05]], holes: [[[0.28, 0.35], [0.5, 0.35], [0.39, 0.72]]] }],
  I: [0.38, { ring: [[0, 0], [0.36, 0], [0.36, 0.05], [0.26, 0.08], [0.26, 0.92], [0.36, 0.95], [0.36, 1], [0, 1], [0, 0.95], [0.1, 0.92], [0.1, 0.08], [0, 0.05]] }],
  S: [0.62, { ring: S_LINE }],
  C: [0.78, { ring: [...arcs(0.42, 0.5, 0.42, 0.52, 62, 318, 14), [0.66, 0.2], ...arcs(0.47, 0.5, 0.29, 0.43, 312, 68, 11), [0.68, 0.7], [0.72, 0.7], [0.71, 0.96]] }],
}
/** The canopy's plain capitals, centre-lines one high. */
const PLAIN: Record<string, [number, (p: Pen) => unknown]> = {
  R: [0.6, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.32, 1]).quadTo([0.58, 1], [0.58, 0.74], 3).quadTo([0.58, 0.48], [0.32, 0.48], 3).lineTo([0, 0.48]); p.moveTo([0.32, 0.48]).lineTo([0.6, 0]) }],
  E: [0.52, (p) => { p.moveTo([0.52, 0]).lineTo([0, 0]).lineTo([0, 1]).lineTo([0.52, 1]); p.moveTo([0, 0.52]).lineTo([0.46, 0.52]) }],
  N: [0.62, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.62, 0]).lineTo([0.62, 1])],
  A: [0.74, (p) => { p.moveTo([0, 0]).lineTo([0.37, 1]).lineTo([0.74, 0]); p.moveTo([0.13, 0.32]).lineTo([0.61, 0.32]) }],
  I: [0, (p) => p.moveTo([0, 0]).lineTo([0, 1])],
  S: [0.54, (p) => p.moveTo([0.52, 0.8]).cubicTo([0.44, 1.08], [0.02, 1.08], [0.02, 0.75], 5).cubicTo([0.02, 0.45], [0.54, 0.56], [0.54, 0.26], 5).cubicTo([0.54, -0.08], [0.06, -0.08], [0, 0.2], 5)],
  C: [0.66, (p) => p.moveTo([0.64, 0.8]).cubicTo([0.5, 1.12], [0, 1.1], [0, 0.5], 6).cubicTo([0, -0.1], [0.5, -0.12], [0.66, 0.2], 6)],
}
const NAME = [...'RENAISSANCE']

// ------------------------------------------------------------ the model
const FACE = wall([0, 0], [1, 0]) // the tower's south face: s = x, d = -y
const SOUTH = wall([-7.68, -9.97], [3.79, -11.42]), SEVENTH = wall([3.79, -11.42], [5.79, 0.01])
const HOTEL = wall([9.21, 0.02], [12.71, 48.55]) // the base's Seventh Avenue wall, read from the avenue
const COKE0 = 21.6, COKE1 = 41.8, ROOF = 94.5

export function build(det: boolean) {
  const red = new Part(), white = new Part(), blue = new Part(), amber = new Part(), frame = new Part(), vinyl = new Part()
  const glass = new Part(), gold = new Part(), pale = new Part(), lamp = new Part()

  // ---- the tower's stack
  box(frame, FACE, -6.25, 6.35, COKE0, COKE1, 0.35, 0.6, 'f')
  box(red, FACE, -6.25, 6.35, COKE0, COKE1, 0.6, 1.55, 'b')
  outlines(white, SCRIPT, { depth: 0.45, flat: !det, place: (u, v, w) => on(FACE, u + 0.05, COKE0 + v, 1.6 + w) })
  { // the third screen: its lit face turns back round both ends
    const r = 0.95, n = det ? 5 : 3, out: Pt[] = [], back: Pt[] = [], x0 = -6.05, x1 = 6.05, y = -1.5
    const add = (p: Pt) => { out.push(p); back.push([Math.max(x0 + 0.1, Math.min(x1 - 0.1, p[0])), -0.35]) }
    add([x0, -0.36])
    for (let i = 0; i <= n; i++) { const t = Math.PI / 2 * i / n; add([x0 + r - r * Math.cos(t), y + r - r * Math.sin(t)]) }
    for (let i = 0; i <= n; i++) { const t = Math.PI / 2 * i / n; add([x1 - r + r * Math.sin(t), y + r - r * Math.cos(t)]) }
    add([x1, -0.36])
    screen(blue, frame, out, back, 43.5, 63.1, 0.12)
  }
  flat(amber, frame, FACE, -6.5, 6.4, 64.5, 84.5, 0.35, 1.35)
  flat(white, frame, FACE, -6.1, 5.7, 86.9, 98.8, 0.35, 1.25, 0.2)
  for (const x of det ? [-4.6, -1.7, 1.3, 4.2] : [-4.6, 4.2]) {
    box(frame, FACE, x - 0.18, x + 0.18, ROOF, 98.6, 0, 0.35, 'fu')
    strut(frame, on(FACE, x, 98, 0), on(FACE, x, ROOF, -4.6), 0.14)
  }
  // the service platforms at the upper screen's shoulders (c9, n1)
  for (const k of [-1, 1]) box(frame, FACE, Math.min(k * 6.6, k * 8.4), Math.max(k * 6.6, k * 8.4), 80.3, det ? 80.6 : 81.7, 0.3, 1.5)
  if (det) {
    for (const k of [-1, 1]) {
      for (const z of [81.15, 81.7]) box(frame, FACE, Math.min(k * 6.6, k * 8.4), Math.max(k * 6.6, k * 8.4), z, z + 0.1, 1.38, 1.48)
      for (const s of [6.65, 7.5, 8.3]) box(frame, FACE, k * s - 0.05, k * s + 0.05, 80.6, 81.8, 1.38, 1.48, 'tu')
    }
    // the white platform between the upper screen and the top sign, on two drums
    box(pale, FACE, -5.4, 5.4, 85.1, 85.35, 0.35, 1.5)
    for (const z of [85.8, 86.2]) box(pale, FACE, -5.4, 5.4, z, z + 0.09, 1.4, 1.5)
    for (let i = 0; i <= 8; i++) box(pale, FACE, -5.4 + i * 1.34, -5.31 + i * 1.34, 85.35, 86.29, 1.4, 1.49, 'tu')
    for (const x of [-5.9, 5.1]) box(pale, FACE, x, x + 0.8, 84.5, 86.1, 0.35, 1.2, 'u')
    // the goalpost over the top sign, and the lamps on arms at its sides
    for (const x of [-3, 2]) box(pale, FACE, x, x + 0.16, 98.8, 100.5, 0.7, 0.86, 'u')
    box(pale, FACE, -3.3, 2.5, 100.34, 100.5, 0.7, 0.86)
    for (const z of [88.6, 90.7, 92.8, 94.9, 97]) for (const k of [-1, 1]) {
      const x = k < 0 ? -6.1 : 5.7
      strut(frame, on(FACE, x, z, 0.8), on(FACE, x + k * 2.1, z + 0.1, 1.9), 0.05)
      bead(lamp, on(FACE, x + k * 2.15, z + 0.1, 1.95), 0.16)
    }
    // steel between the signs
    for (const [z0, z1] of [[41.8, 43.5], [63.1, 64.5]]) for (const x of [-4.8, -1.6, 1.6, 4.8]) box(frame, FACE, x - 0.12, x + 0.12, z0, z1, 0.35, 0.6, 'tu')
  } else box(frame, FACE, -3.1, 2.3, 98.8, 100.5, 0.7, 0.86, 'u')

  // ---- the podium's screens, round the corner into Seventh Avenue
  const line = (d: number, a: number, b: number): Pt[] => {
    const p = on(SOUTH, a, 0, d), q = on(SEVENTH, b, 0, d), x = SOUTH.u[0] * SEVENTH.u[1] - SOUTH.u[1] * SEVENTH.u[0]
    const t = ((q[0] - p[0]) * SEVENTH.u[1] - (q[1] - p[1]) * SEVENTH.u[0]) / x
    return [[p[0], p[1]], [p[0] + SOUTH.u[0] * t, p[1] + SOUTH.u[1] * t], [q[0], q[1]]]
  }
  screen(blue, frame, line(1.15, 0, 8.6), line(0.3, 0, 8.6), 14.3, 19.1)
  screen(blue, frame, line(1.15, 0, 8.6), line(0.3, 0, 8.6), 4.4, 11.2)
  for (const s of [0.05, 11.2]) box(frame, SOUTH, s, s + 0.4, 0, 4.4, 0.3, 0.8, 'tu')
  box(frame, SEVENTH, 8.1, 8.5, 0, 4.4, 0.3, 0.8, 'tu')
  { // the glazed storey between them
    const g = line(0.34, 0, 8.6), P = (q: Pt, z: number): V3 => [q[0], q[1], z]
    for (let i = 0; i < 2; i++) face(det ? glass : frame, [P(g[i], 11.2), P(g[i + 1], 11.2), P(g[i + 1], 14.3), P(g[i], 14.3)], [g[i + 1][1] - g[i][1], g[i][0] - g[i + 1][0], 0])
    if (det) {
      for (let i = 0; i <= 6; i++) box(frame, SOUTH, 0.05 + i * 1.86, 0.15 + i * 1.86, 11.2, 14.3, 0.34, 0.44, 'btu')
      for (const s of [0.6, 3.2, 5.8, 8.4]) box(frame, SEVENTH, s, s + 0.1, 11.2, 14.3, 0.34, 0.44, 'btu')
    }
  }

  // ---- Broadway: the screen on the base's roof, and the theatre billboard round the corner
  const LED = wall([-15.6, 42], [-10.9, 24]), len = 18.6
  flat(blue, frame, LED, 0, len, 21.5, 31.4, -0.9, 0)
  for (const s of det ? [4.5, 8, 11.5, 15, 18] : [5, 11.5, 18]) box(frame, LED, s - 0.2, s + 0.2, 18.02, 21.5, -0.9, -0.5, 'tu')
  if (det) for (const s of [4.5, 11.5, 18]) strut(frame, on(LED, s, 29.5, -0.9), on(LED, s, 18.05, -3.6), 0.12)
  const board: Pt[] = [[-12.9, 21.5], [-9.75, -0.6], [-7.8, -0.6]]
  screen(vinyl, frame, board, [[-12.4, 21.5], [-9.3, -0.2], [-7.8, -0.2]], 13.3, 19, 0.15)
  if (det) {
    const w = wall(board[0], board[1])
    for (let i = 0; i < 11; i++) {
      const s = 1.2 + i * 2
      strut(frame, on(w, s, 13.35, -0.2), on(w, s, 12.9, 1.1), 0.05)
      bead(lamp, on(w, s, 12.98, 1.15), 0.15)
    }
  }

  // ---- the hotel's sign on Seventh Avenue
  {
    const s0 = 18.2, s1 = 34.6, z0 = 5.6, z1 = 14.2, sheet = det ? glass : frame
    box(sheet, HOTEL, s0, s1, z0, z1, 0.05, 0.32, 'b')
    const k = 0.42, h = 3.02
    outlines(white, [BIG_R], { depth: det ? 0.45 : 0.1, flat: !det, place: (u, v, w) => on(HOTEL, s0 + 5.99 + u * h, 9.97 + v * h, k + w) })
    if (det) {
      const n = 0.75, c = (s: number, z: number, a: number): Pt[] => arcs(s, z, n, n, a, a - 90, 4)
      const path = [...c(s0, z0, 90), ...c(s1, z0, 180), ...c(s1, z1, 270), ...c(s0, z1, 360)]
      strokes(gold, [[...path, path[0]]], { width: 0.24, depth: 0.12, place: (u, v, w) => on(HOTEL, u, v, 0.33 + w) })
      for (let i = 0; i < 12; i++) { const z = 6.55 + i * 0.62; face(pale, [on(HOTEL, s0 + 0.2, z, 0.34), on(HOTEL, s1 - 0.2, z, 0.34), on(HOTEL, s1 - 0.2, z + 0.09, 0.34), on(HOTEL, s0 + 0.2, z + 0.09, 0.34)], [HOTEL.u[1], -HOTEL.u[0], 0]) }
      const cap = 0.76, gap = 0.1, total = NAME.reduce((t, c) => t + ROMAN[c][0] + gap, -gap), m = 7.95 / total
      let u0 = 0
      for (const ch of NAME) {
        const at = u0
        outlines(white, [ROMAN[ch][1]], { depth: 0.18, place: (u, v, w) => on(HOTEL, s0 + 3.95 + (at + u) * m, 8.78 + v * cap, k + w) })
        u0 += ROMAN[ch][0] + gap
      }
    }
    // the canopy: a screen along its front, the name on its dark ends, an R standing over each end
    const c0 = 3.7, c1 = 5.5, d = 4.2
    box(frame, HOTEL, s0, s1, c0, c1, 0.05, d, 'bf')
    const f = (s: number, z: number) => on(HOTEL, s, z, d), out: V3 = [HOTEL.u[1], -HOTEL.u[0], 0]
    face(blue, [f(s0, c0), f(s1, c0), f(s1, c1), f(s0, c1)], out)
    const p = (s: number, o: number): Pt => { const q = on(HOTEL, s, 0, o); return [q[0], q[1]] }
    for (const e of [wall(p(s1, d), p(s1, 0)), wall(p(s0, 0), p(s0, d))]) {
      const x = 2.1 - 1.17 * 2.5 / 2
      outlines(white, [BIG_R], { depth: 0.3, place: (u, v, w) => on(e, x + u * 2.5, c1 + v * 2.5, w - 0.4) })
      // their backs, seen from the canopy's other end
      outlines(white, [BIG_R], { depth: 0, flat: true, place: (u, v, w) => on(e, x + u * 2.5, c1 + v * 2.5, -0.4 - w) })
      if (det) {
        const gap = 0.3, cap = 0.5, total = NAME.reduce((t, c) => t + PLAIN[c][0] + gap, -gap), m = 3.6 / total
        let u0 = 0
        for (const ch of NAME) {
          const pen = new Pen(), at = u0
          PLAIN[ch][1](pen)
          strokes(white, pen.paths, { width: 0.17, depth: 0.08, place: (u, v, w) => on(e, 0.3 + (at + u) * m, 4.35 + v * cap, w + 0.01) })
          u0 += PLAIN[ch][0] + gap
        }
        strut(frame, on(e, 1.4, c1, -2.2), on(e, 1.4, c1 + 1.7, -0.45), 0.05)
      }
    }
    if (det) for (let i = 0; i < 6; i++) bead(lamp, on(HOTEL, s0 + 1.7 + i * 2.6, c0 - 0.08, 2.3), 0.16)
  }
  return { red, white, blue, amber, frame, vinyl, glass, gold, pale, lamp }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save('nyc-two-times-square-signs', 'Two Times Square signs', det, [
    { part: m.red, material: finish('neon-coke-red', 0xdc2f2f) },
    { part: m.white, material: finish('neon-coke-white', 0xf3efe9) },
    { part: m.blue, material: finish('neon-screen-blue', 0x3f68c8) },
    { part: m.amber, material: finish('neon-screen-amber', 0xe0a048) },
    { part: m.frame, material: finish('sign-frame', 0x4a4f57) },
    { part: m.vinyl, material: { ...finish('billboard-vinyl', 0xcfc6b6), floodlight: (p: V3, n: V3) => (Math.hypot(n[0], n[1]) > 0.5 ? 1 - 0.07 * (p[2] - 13.3) : 0) } },
    { part: m.glass, material: finish('glass-black', 0x3f454d, 0.24) },
    { part: m.gold, material: finish('hotel-gold', 0xb39468) },
    { part: m.pale, material: finish('sign-steel', 0xd9dcdc) },
    { part: m.lamp, material: finish('lamp-sign', 0x6a6d72) },
  ], 22)
}
