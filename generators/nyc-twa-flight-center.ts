/**
 * TWA Flight Center (the TWA Hotel's lobby), JFK Airport, Queens — procedural, CC0-1.0, no textures.
 * bun generators/nyc-twa-flight-center.ts writes models/nyc-twa-flight-center.glb (low) and
 * .detail.glb (detail) from one builder.
 *
 * Built in the headhouse's own frame: u along its axis of symmetry (+u airside, to the east;
 * −u the drive, to the west), v to the north, z up from the apron, metres; `M` turns that into
 * the model frame. Anchor and bearing (−3.5°) as before: the area centroid of way/284907419.
 *
 * Identifying features: four thin white concrete shells, each creased down its middle and
 * folded up along the skylights between them; the raised lip round every edge; the front
 * shell's beak; the two wing tips; the Y-shaped buttresses with the open V under each
 * skylight; green glass leaning out under the shells; the oval flight tubes; the low wings
 * with a curved canopy that ends in a tall fin; the red TWA letters over the apron window and
 * the two TWA ovals at the drive.
 *
 * MEASURED
 * - Shells: USGS 3DEP lidar NY_NewYorkCity (flown 2014), 0.5 m cells, heights above the apron
 *   (3.7 m NAVD88). A mirror fit puts the axis 5.25° north of east through a point 7.0 m east,
 *   1.5 m north of 40.6457953, −73.7776656; the two halves then agree to 0.08 m on average, so
 *   they are averaged. FRONT, SIDE and BACK are sampled along lines that run from the hub to
 *   the traced edge: beside each skylight, along the fold next to it, along the crease. Hub
 *   12.5 m, side shells 16.4 m at the crown and 15.8 m at the tips, beak 4.6 m, apron edge
 *   11.2 m. Sections show the lip: the shell dips 2.5 m in from its edge and rises 0.5–0.8 m
 *   to it, and folds up 1–2.5 m to the skylights. (The model before this one read the same
 *   lidar on a polar grid, lost the lip, folds and creases, and stretched the tips to 18.5 m.)
 * - Low wings: roofs 4.9 m, canopy lip 3.2 m, fins 7.5 m (same lidar). Tubes: tops 5.9 to
 *   8.0 m (north) and 5.6 to 7.2 m (south).
 * - Plan: OSM way/284907419, 1556624966 and 1556624967; NYS orthophotos 2022 and 2024 for
 *   the skylights and the two sign pylons.
 * - Signs: the letterforms are traced from jag (roof) and checked on night1 and back2; the
 *   roof sign's 4.0 m width from the aerial's posts and back2. The ovals are about 3 m long in
 *   both aerials; their height and the pylon from the proportions in glenn.
 * - Ground: the map's terrain has the apron 1.35 m over the lowest ground, by Terminal 5, so all
 *   but the feet is raised to it (`APRON`). The model before this one sank by that much.
 * PUBLISHED: 1962, Eero Saarinen and Associates; hotel 2019 (Wikipedia, "TWA Flight Center").
 * ESTIMATED: the glass walls' lean (tops 2.4 m in from the edge, feet 5.6 m), the buttresses'
 * sections (ny3, fc17, fc61, tube), the shells' thickness (edge 0.8 m, from t5), the wings'
 * doors (count and size from ny1). No open photo shows the wings' apron walls square on: plain.
 *
 * Signs, an exception to STYLE.md's "famous signs only": the owner asked for buildings' own
 * name signs. Left out: the yellow door signs, the letters on the lawn, vans and banners.
 * Night: the ovals are lit from behind the letters (night1), so the white face glows and the
 * letters stay dark. No open night photo shows the roof letters: unlit. Lights on the apron
 * and along the glass shine up under the shells (back2, fc05): a soft floodlight there.
 *
 * Photos (Wikimedia Commons)
 *  fc01, fc05, fc09, fc13, fc17, fc61, fc64 "TWA Flight Center Dec 2025 01/05/09/13/17/61/64.jpg",
 *        Epicgenius, CC BY-SA 4.0
 *  ny1, ny3 "TWA Flight Center 2015 NY1/NY3.jpg", Acroterion, CC BY-SA 4.0
 *  bird  "Birdseye View.jpg", Rich Lemonie, CC BY-SA 4.0
 *  t5    "TWA Flight center from Terminal 5.jpg", Kathleen Gulley, CC BY-SA 4.0
 *  back  "TWA Flight Center Back.JPG", Rich Gallo, CC BY-SA 4.0
 *  glenn "TWA Flight Center (now the TWA Hotel) (48418745022).jpg", Glenn Beltz, CC BY 2.0
 *  jag   "Constellation Starliner Airplane at TWA Hotel JFK Airport, New York City
 *        20190521-jag9889.jpg", Jag9889, CC BY-SA 4.0
 *  back2, tube, pool "TWA Flight Center, … (48589270717).jpg", "Tube Exterior, … (48589148506).jpg",
 *        "View from Pool Deck, TWA Hotel, ….jpg", Warren LeMay, CC0
 *  night1 "TWA Hotel 205611.jpg", Jason Scott, CC BY 2.0
 */
import { ShapeUtils, Vector2 } from 'three'
import { type MaterialSpec, Part, type V3, cross, sub, writeGlb } from './mesh'
import { finish, materialLimit } from './palette'
import { type Glyph, outlines } from './outline-letters'

type XY = [number, number]

/** Write one level of a TWA model, within STYLE.md's budgets (a light may be a low model's seventh material). */
export async function saveTwa(id: string, name: string, anchor: [number, number], parts: { part: Part; material: MaterialSpec }[], detail: boolean, apron = 0) {
  // Lift everything but the feet at z = 0 to the apron's height over the lowest ground under the model.
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 0.01) part.pos[i] += apron
  const used = parts.filter((p) => p.part.triangles > 0), n = used.reduce((s, p) => s + p.part.triangles, 0)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', anchor, bearing: -3.5 })
  if (n > (detail ? 40_000 : 6_500) || glb.length > (detail ? 1_500_000 : 250_000) || used.length > materialLimit(used.map((p) => p.material.name), detail)) throw new Error(`${id}: ${n} triangles, ${glb.length} bytes, ${used.length} materials`)
  await Bun.write(new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(`${id}${detail ? '.detail' : ''}: ${n} triangles, ${glb.length} bytes; ${used.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
}

// ── The TWA sign letters, traced from jag: cap height 1, u to the right, v up ──
const px = (pts: XY[]): XY[] => pts.map(([x, y]) => [(x - 125) / 342, (488 - (y - 0.04 * (x - 155))) / 342])
export const TWA_SIGN: Glyph[] = [
  { ring: px([[155, 146], [413, 156], [390, 231], [298, 227], [220, 490], [133, 487], [210, 224], [125, 220]]) },
  { ring: px([[450, 158], [532, 161], [520, 335], [610, 164], [712, 168], [697, 338], [790, 171], [855, 174], [703, 510], [610, 506], [620, 305], [520, 502], [430, 499]]) },
  { ring: px([[945, 177], [1085, 183], [1063, 524], [980, 521], [988, 463], [890, 459], [862, 516], [790, 513]]), holes: [px([[1005, 227], [998, 376], [930, 373]])] },
]
export const TWA_SIGN_W = (1085 - 125) / 342

// ── Shells from lidar: [u, v, z] from the hub (first) to the edge (last), north half ──
const FRONT: V3[][] = [
  [[-0.6, 0.5, 12.5], [-6.6, 3.4, 12.7], [-12.7, 6.3, 12.1], [-18.8, 9.2, 11], [-24.8, 12.1, 9.3], [-27.1, 13.2, 8.2], [-28.5, 13.9, 7.6], [-29.5, 14.3, 7.5]],
  [[-0.7, 0.2, 12.5], [-7.1, 2.9, 12.4], [-13.5, 5.7, 10.8], [-19.9, 8.4, 9.3], [-26.3, 11.1, 6.9], [-28.6, 12.1, 6.3], [-30.1, 12.7, 6.6], [-31.1, 13.2, 6.8]],
  [[-0.6, 0.2, 12.5], [-7.4, 2.4, 11.5], [-14.1, 4.7, 10.5], [-20.9, 7, 9], [-27.6, 9.3, 6.4], [-30, 10.1, 6], [-31.5, 10.6, 6.3], [-32.5, 11, 6.4]],
  [[-0.6, 0.1, 12.5], [-7.9, 1.9, 11.5], [-15.1, 3.7, 10.7], [-22.4, 5.5, 9.2], [-29.7, 7.4, 6.7], [-32.1, 8, 5.9], [-33.6, 8.4, 6.1], [-34.7, 8.6, 6.1]],
  [[-0.6, 0.1, 12.5], [-8.4, 1.3, 11.6], [-16.2, 2.6, 10.9], [-24, 3.9, 9.4], [-31.7, 5.2, 6.7], [-34.2, 5.6, 5.7], [-35.8, 5.9, 5.7], [-36.9, 6, 5.7]],
  [[-0.6, 0, 12.5], [-8.8, 0.7, 11.7], [-17, 1.4, 11], [-25.2, 2, 9.6], [-33.4, 2.7, 6.9], [-35.9, 2.9, 5.7], [-37.5, 3, 5.2], [-38.6, 3.1, 5.1]],
  [[-0.6, 0, 12.5], [-9.2, 0, 11.7], [-17.9, 0, 11.2], [-26.5, 0, 9.6], [-35.2, 0, 6.6], [-37.7, 0, 5.3], [-39.3, 0, 4.6], [-40.4, 0, 4.6]],
]

const SIDE: V3[][] = [
  [[1.3, 1.9, 12.5], [3.7, 8.1, 12.6], [6.2, 14.2, 12], [8.6, 20.4, 10.9], [11, 26.6, 8.9], [11.9, 28.9, 8.3], [12.4, 30.4, 7.5], [12.8, 31.4, 7.3]],
  [[0.6, 2.2, 12.5], [2.8, 8.6, 12.4], [5.1, 15.1, 11.5], [7.4, 21.5, 10.2], [9.6, 28, 8.2], [10.4, 30.4, 7.4], [11, 31.9, 7.2], [11.3, 32.9, 7.5]],
  [[0.7, 1.7, 12.5], [2.3, 9, 12.4], [4.1, 16, 11.8], [5.9, 23, 10.5], [7.7, 30, 7.7], [8.3, 32.4, 7.7], [8.7, 34, 8.4], [9, 35, 8.5]],
  [[0.7, 1.7, 12.5], [1.5, 9.6, 12.7], [2.6, 17.3, 12.5], [3.7, 25, 11.6], [4.8, 32.7, 9.5], [5.1, 35.1, 9.1], [5.3, 36.7, 9.8], [5.5, 37.8, 9.9]],
  [[0.6, 1.7, 12.5], [0.6, 10.2, 13], [0.9, 18.5, 13.3], [1.1, 26.9, 12.8], [1.4, 35.3, 11.2], [1.5, 37.8, 10.6], [1.5, 39.4, 11.2], [1.6, 40.5, 11.4]],
  [[0.6, 1.7, 12.5], [-0.2, 10.6, 13.4], [-0.9, 19.5, 14], [-1.5, 28.4, 13.8], [-2.2, 37.3, 12.8], [-2.3, 39.8, 12.2], [-2.4, 41.4, 12.6], [-2.5, 42.5, 12.8]],
  [[0.6, 1.7, 12.5], [-1.2, 11.1, 13.7], [-2.9, 20.6, 14.7], [-4.5, 30, 14.9], [-6.2, 39.5, 14.1], [-6.6, 42, 13.6], [-6.9, 43.5, 14], [-7.1, 44.6, 14.1]],
  [[0.6, 1.7, 12.5], [-2.3, 11.5, 14.1], [-5.1, 21.3, 15.3], [-7.8, 31.2, 15.8], [-10.6, 41, 15.1], [-11.3, 43.4, 14.8], [-11.7, 45, 15.1], [-12, 46, 15.1]],
  [[0.5, 1.7, 12.5], [-3.4, 11.6, 14.3], [-7.3, 21.5, 15.9], [-11.2, 31.3, 16.4], [-15.1, 41.2, 15.9], [-16, 43.6, 15.6], [-16.6, 45, 15.6], [-17, 46.1, 15.8]],
  [[0.5, 1.7, 12.5], [-4.1, 10.7, 14.2], [-8.7, 19.7, 15.5], [-13.3, 28.7, 15.9], [-18, 37.7, 15.3], [-19.1, 39.9, 15], [-19.9, 41.3, 15], [-20.4, 42.3, 15]],
  [[0.5, 1.6, 12.5], [-4.6, 9.8, 13.9], [-9.7, 17.9, 15], [-14.8, 26, 15.3], [-20, 34, 14.4], [-21.3, 36.1, 14], [-22.2, 37.5, 13.9], [-22.8, 38.4, 14]],
  [[0.5, 1.6, 12.5], [-5, 8.9, 13.7], [-10.5, 16.1, 14.4], [-16, 23.2, 14.4], [-21.6, 30.4, 13.3], [-23.1, 32.4, 12.8], [-24.1, 33.6, 12.8], [-24.8, 34.5, 12.9]],
  [[0.4, 1.6, 12.5], [-5.2, 7.9, 13.4], [-10.9, 14.1, 13.8], [-16.7, 20.2, 13.5], [-22.4, 26.4, 12.2], [-24.1, 28.2, 11.6], [-25.2, 29.4, 11.5], [-26, 30.2, 11.5]],
  [[0.4, 1.6, 12.5], [-5.5, 7.1, 13], [-11.5, 12.4, 13.1], [-17.5, 17.6, 12.4], [-23.5, 22.9, 10.7], [-25.4, 24.5, 9.8], [-26.6, 25.5, 10.2], [-27.5, 26.3, 10.4]],
  [[0.4, 1.6, 12.5], [-5.8, 6.2, 12.8], [-11.9, 10.6, 12.4], [-18.1, 15, 11.4], [-24.3, 19.4, 8.9], [-26.3, 20.8, 8.4], [-27.6, 21.8, 9], [-28.5, 22.4, 9.1]],
  [[0.1, 1.9, 12.5], [-5.9, 5.1, 12.5], [-12, 8.4, 11.8], [-18.1, 11.6, 10.3], [-24.2, 14.8, 8.1], [-26.4, 16, 7.3], [-27.8, 16.7, 7.2], [-28.8, 17.3, 7.2]],
  [[-0.2, 1.3, 12.5], [-6.2, 4.3, 12.5], [-12.3, 7.3, 12], [-18.3, 10.2, 10.9], [-24.4, 13.2, 9.1], [-26.6, 14.3, 8.3], [-28, 15, 7.7], [-29, 15.5, 7.4]],
]

const BACK: V3[][] = [
  [[3, 0, 12.4], [7.6, 0, 13.2], [12.2, 0, 13.2], [16.9, 0, 12.8], [21.5, 0, 11.9], [24, 0, 11], [25.6, 0, 10.8], [26.7, 0, 11.3]],
  [[3, 0.1, 12.4], [7.5, 0.9, 13.1], [12, 1.6, 13.1], [16.6, 2.4, 12.6], [21.1, 3.1, 11.6], [23.5, 3.5, 10.7], [25.1, 3.8, 10.4], [26.2, 4, 10.6]],
  [[3, 0.3, 12.4], [7.3, 1.8, 13], [11.6, 3.2, 12.9], [15.9, 4.7, 12.3], [20.2, 6.1, 11.3], [22.6, 6.9, 10.4], [24.1, 7.4, 10.3], [25.1, 7.8, 10.4]],
  [[3, 0.4, 12.4], [7.1, 2.6, 12.8], [11.2, 4.8, 12.6], [15.3, 7, 11.9], [19.5, 9.2, 10.8], [21.7, 10.4, 9.9], [23.1, 11.1, 10.1], [24.1, 11.6, 10.2]],
  [[2.9, 0.5, 12.4], [6.8, 3.5, 12.6], [10.7, 6.5, 12.3], [14.6, 9.5, 11.4], [18.4, 12.4, 10.1], [20.4, 13.9, 9.3], [21.7, 14.9, 9.7], [22.6, 15.5, 9.8]],
  [[2.9, 0.7, 12.4], [6.5, 4.5, 12.4], [10.1, 8.3, 11.8], [13.6, 12, 10.8], [17.2, 15.8, 9.4], [18.9, 17.6, 8.8], [20, 18.8, 9.2], [20.8, 19.6, 9.4]],
  [[2.8, 0.8, 12.3], [6.1, 5.5, 12.2], [9.3, 10.2, 11.4], [12.4, 14.8, 10.1], [15.5, 19.4, 8.2], [16.9, 21.5, 8], [17.8, 22.8, 8.5], [18.4, 23.7, 8.7]],
  [[3.1, 1.2, 12.4], [5.7, 6.8, 11.8], [8.2, 12.5, 10.7], [10.8, 18.2, 9], [13.3, 23.8, 6.6], [14.3, 26.1, 7.1], [15, 27.6, 7.7], [15.4, 28.6, 7.8]],
  [[2.4, 1.5, 12.3], [4.8, 7.6, 11.9], [7.2, 13.6, 11.2], [9.6, 19.7, 10], [12, 25.8, 8.2], [12.9, 28.1, 7.5], [13.5, 29.6, 7.4], [13.9, 30.7, 7.4]],
]


// ── Frames ──
const D = Math.PI / 180, AX = 5.25 * D, BR = -3.5 * D
/** East and north of the lidar centre → the model frame. */
const enu = (e: number, n: number): XY => {
  const x = e + 6.757, y = n + 4.333
  return [x * Math.cos(BR) - y * Math.sin(BR), x * Math.sin(BR) + y * Math.cos(BR)]
}
/** The headhouse's frame → the model frame. */
const M = ([u, v, z]: V3): V3 => {
  const [x, y] = enu(7 + u * Math.cos(AX) - v * Math.sin(AX), 1.5 + u * Math.sin(AX) + v * Math.cos(AX))
  return [x, y, z]
}
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const HUB: V3 = [1.2, 0, 12.7]
/** The apron over y = 0, which the map puts 0.3 m under the lowest ground of the footprint (terrain.ts check). */
const APRON = 1.65

function build(detail: boolean) {
  const conc = new Part(), win = new Part(), red = new Part(), halo = new Part(), dark = new Part(), lead = new Part(), white = new Part()
  /** A flat polygon turned to face `want` (headhouse frame). */
  const face = (p: Part, pts: V3[], want: V3) => {
    const n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])), m = pts.length > 3 ? cross(sub(pts[2], pts[0]), sub(pts[3], pts[0])) : n
    const q = (n[0] + m[0]) * want[0] + (n[1] + m[1]) * want[1] + (n[2] + m[2]) * want[2] >= 0 ? pts : [...pts].reverse()
    for (let i = 1; i < q.length - 1; i++) p.tri(M(q[0]), M(q[i]), M(q[i + 1]))
  }
  /** A smooth sheet over a grid of points, facing up or down (`side` 1/−1), or away from `from`. */
  const sheet = (p: Part, g: V3[][], side: number, from?: V3) => {
    const J = g.length, K = g[0].length
    const nrm = g.map((l, j) => l.map((c, k) => {
      const n = unit(cross(sub(g[Math.min(j + 1, J - 1)][k], g[Math.max(j - 1, 0)][k]), sub(l[Math.min(k + 1, K - 1)], l[Math.max(k - 1, 0)])))
      const s = from ? Math.sign(n[0] * (c[0] - from[0]) + n[1] * (c[1] - from[1]) + n[2] * (c[2] - from[2])) || 1 : (Math.sign(n[2]) || 1) * side
      return [n[0] * s, n[1] * s, n[2] * s] as V3
    }))
    const o = M([0, 0, 0]), T = (n: V3): V3 => { const q = M(n); return [q[0] - o[0], q[1] - o[1], q[2]] }
    const tri = (a: [number, number], b: [number, number], c: [number, number]) => {
      const P = [a, b, c].map(([j, k]) => g[j][k])
      if (Math.hypot(...cross(sub(P[1], P[0]), sub(P[2], P[0]))) < 1e-4) return
      p.tri(M(P[0]), M(P[1]), M(P[2]), undefined, undefined, undefined, [a, b, c].map(([j, k]) => T(nrm[j][k])))
    }
    for (let j = 0; j < J - 1; j++) for (let k = 0; k < K - 1; k++) { tri([j, k], [j + 1, k], [j + 1, k + 1]); tri([j, k], [j + 1, k + 1], [j, k + 1]) }
  }

  // ── The four shells ──
  const EDGE = 0.8 // the edge's thickness
  const LV = detail ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 2, 4, 5, 7]
  /** The shell's underside at level k (0 hub … 7 edge). */
  const under = (p: V3, k: number): V3 => [p[0], p[1], p[2] - (k === 7 ? EDGE : k >= 5 ? 0.75 : 1.1)]
  const flip = (l: V3[]): V3[] => l.map(([u, v, z]) => [u, -v, z])
  // Which lines a level of detail draws; folds and creases always.
  const pick = (t: V3[][], keep: number[]) => detail ? t : keep.map((i) => t[i])
  const F = pick(FRONT, [0, 1, 3, 5, 6]), S = pick(SIDE, [0, 1, 3, 5, 7, 8, 9, 11, 13, 15, 16]), B = pick(BACK, [0, 2, 4, 6, 7, 8])
  const tip = S.indexOf(SIDE[8])
  const groups = (s: 1 | -1): V3[][][] => {
    const h = (t: V3[][]) => s > 0 ? t : t.map(flip)
    return [h(F.slice(0, 2)), h(F.slice(1)), h(S.slice(0, 2)), h(S.slice(1, tip + 1)), h(S.slice(tip, -1)), h(S.slice(-2)), h(B.slice(0, -1)), h(B.slice(-2))]
  }
  for (const s of [1, -1] as const) for (const g of groups(s)) {
    const top = g.map((l) => LV.map((k) => l[k]))
    sheet(conc, top, 1)
    const U = detail ? [0, 2, 4, 5, 7] : [0, 4, 7]
    sheet(conc, g.map((l) => U.map((k) => under(l[k], k))), -1)
    // the edge
    sheet(conc, g.map((l) => [l[7], under(l[7], 7)]), 1, HUB)
  }
  // Skylights: a strip of glass bridging the raised folds on either side, over an open slot.
  for (const s of [1, -1] as const) for (const [a, b] of [[FRONT[0], SIDE[16]], [SIDE[0], BACK[8]]]) {
    const P = LV.map((k) => {
      const [p, q] = [a[k], b[k]], z = Math.max(p[2], q[2]) + 0.12
      return [[p[0], s * p[1], z], [q[0], s * q[1], z]] as [V3, V3]
    })
    for (let i = 0; i < P.length - 1; i++) {
      const [p0, q0] = P[i], [p1, q1] = P[i + 1]
      face(win, [p0, p1, q1, q0], [0, 0, 1])
      // its curbs, down to the shells
      for (const [e0, e1, l] of [[p0, p1, a], [q0, q1, b]] as const) {
        const other = l === a ? q0 : p0, w: V3 = [e0[0] - other[0], e0[1] - other[1], 0]
        const base = (e: V3, k: number): V3 => [e[0], e[1], l[k][2] - 0.1]
        face(detail ? lead : conc, [e0, e1, base(e1, LV[i + 1]), base(e0, LV[i])], w)
      }
      if (detail) { // glazing bars, about 1.5 m apart
        const n = Math.max(1, Math.round(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 1.5))
        for (let j = 0; j < n; j++) {
          const t = (j + 0.5) / n, dt = 0.1 / Math.hypot(p1[0] - p0[0], p1[1] - p0[1])
          const up = (q: V3): V3 => [q[0], q[1], q[2] + 0.04]
          face(lead, [up(mix(p0, p1, t - dt / 2)), up(mix(p0, p1, t + dt / 2)), up(mix(q0, q1, t + dt / 2)), up(mix(q0, q1, t - dt / 2))], [0, 0, 1])
        }
      }
    }
    const [pe, qe] = P[P.length - 1]
    face(detail ? lead : conc, [pe, qe, [qe[0], qe[1], qe[2] - 0.9], [pe[0], pe[1], pe[2] - 0.9]], [pe[0] - 1.2, pe[1], 0])
  }
  { // the hub plate where the shells meet
    const ring: V3[] = [...B.map((l) => l[0]), ...S.map((l) => l[0]), ...[...F].map((l) => l[0])]
    const all = [...ring, ...[...ring].reverse().map(([u, v, z]): V3 => [u, -v, z])]
    for (let i = 0; i < all.length; i++) { const a = all[i], b = all[(i + 1) % all.length]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.01) face(conc, [HUB, a, b], [0, 0, 1]) }
  }

  // ── Glass walls: they lean out from the floor to the shells' undersides ──
  /** The point `d` metres in from the edge along a line, and the underside there. */
  const inset = (l: V3[], d: number): V3 => {
    const e = l[7], h = l[0], L = Math.hypot(e[0] - h[0], e[1] - h[1])
    let k = 6
    while (k > 0 && Math.hypot(l[k][0] - h[0], l[k][1] - h[1]) > L - d) k--
    const r = (p: V3) => Math.hypot(p[0] - h[0], p[1] - h[1]), t = Math.min(1, Math.max(0, (L - d - r(l[k])) / (r(l[k + 1]) - r(l[k]))))
    return mix(l[k], l[k + 1], t)
  }
  type Pane = { foot: V3; top: V3; sill: number; head: number }
  const glaze = (w: Pane[], s: 1 | -1, rows: number[]) => {
    const at = (p: Pane, z: number, out = 0): V3 => {
      const q = mix(p.foot, p.top, z / p.top[2]), d = unit([p.top[0] - 1.2, p.top[1], 0])
      return [q[0] + d[0] * out, s * (q[1] + d[1] * out), z]
    }
    for (let i = 0; i < w.length - 1; i++) {
      const a = w[i], b = w[i + 1], o: V3 = [(a.top[0] + b.top[0]) / 2 - 1.2, s * (a.top[1] + b.top[1]) / 2, 0]
      face(conc, [at(a, 0), at(b, 0), at(b, b.sill), at(a, a.sill)], o)
      if (a.head - a.sill > 0.05 || b.head - b.sill > 0.05) face(win, [at(a, a.sill), at(b, b.sill), at(b, b.head), at(a, a.head)], o)
      if (a.top[2] - a.head > 0.05 || b.top[2] - b.head > 0.05) face(conc, [at(a, a.head), at(b, b.head), at(b, b.top[2]), at(a, a.top[2])], o)
      if (!detail) continue
      // mullions on every line, transoms along the rows
      const N = 2
      for (let m = 0; m < N; m++) {
        const g = (z: 'sill' | 'head') => a[z] + (b[z] - a[z]) * (m / N)
        const c: Pane = { foot: mix(a.foot, b.foot, m / N), top: mix(a.top, b.top, m / N), sill: g('sill'), head: g('head') }
        const L = Math.hypot(b.top[0] - a.top[0], b.top[1] - a.top[1]), c2: Pane = { ...c, foot: mix(a.foot, b.foot, m / N + 0.14 / L), top: mix(a.top, b.top, m / N + 0.14 / L) }
        if (c.head - c.sill > 0.4) face(dark, [at(c, c.sill, 0.06), at(c2, c.sill, 0.06), at(c2, c.head, 0.06), at(c, c.head, 0.06)], o)
      }
      for (const z of rows) if (z > Math.max(a.sill, b.sill) + 0.3 && z < Math.min(a.head, b.head) - 0.3) face(dark, [at(a, z - 0.06, 0.06), at(b, z - 0.06, 0.06), at(b, z + 0.06, 0.06), at(a, z + 0.06, 0.06)], o)
    }
  }
  /** How open the glass is at fraction t (0–1) between two buttresses: full in the middle, closing on a curve. */
  const open = (t: number, r = 0.3) => { const e = Math.min(t, 1 - t) / r; return e >= 1 ? 1 : Math.sqrt(Math.max(0, 1 - (1 - e) ** 2)) }
  for (const s of [1, -1] as const) {
    // under the side shell, over the low wing's roof on the drive side and to the apron behind
    const sl = S.slice(1, -1)
    glaze(sl.map((l) => {
      const top = inset(l, 2.4), at = SIDE.indexOf(l), t = (at - 1) / 14, foot = inset(l, 5.8 + 3 * Math.max(0, 1 - Math.abs(at - 8) / 3))
      const sill = at <= 6 ? 3.9 : 4.95, z = top[2] - 0.75
      return { foot: [foot[0], foot[1], 0], top: [top[0], top[1], z], sill, head: sill + (z - sill) * open(t, 0.16) }
    }), s, [7.3, 10.2, 13])
    // the apron window, one long oval across the back
    const bl = B.slice(0, -1), m = bl.length - 1
    glaze(bl.map((l, i) => {
      const top = inset(l, 2.4), foot = inset(l, 5.4), t = i / m, z = top[2] - 0.75, e = open((1 - t) / 2 + 0.02, 0.36)
      const lo = 1.8 + 1.7 * (1 - e)
      return { foot: [foot[0], foot[1], 0], top: [top[0], top[1], z], sill: lo, head: lo + (z - lo) * e }
    }), s, [4.2, 7.2])
    // the entrance, set back behind the beak from buttress to buttress
    const fl = F.slice(1), q = fl.length - 1
    glaze(fl.map((l, i) => {
      const t = i / q, d = Math.abs(l[7][0]) - (27.4 + 1.2 * t)
      const top = inset(l, Math.max(2.4, d)), foot = inset(l, Math.max(4.2, d + 1.8))
      return { foot: [foot[0], foot[1], 0], top: [top[0], top[1], top[2] - 0.75], sill: 0.15, head: top[2] - 0.75 }
    }), s, [2.7, 5.2])
  }

  // ── The Y-shaped buttresses: a waisted stem, a flared foot, two arms up into the shells ──
  /** A lofted limb, smooth up its sides. */
  const solid = (dir: XY, s: number, rows: number[][]) => {
    // rows: [n0, n1, r0, r1, z at n0, z at n1]; n is across the corner, r out from the hub
    const P = (n: number, r: number, z: number): V3 => [1.2 + dir[0] * r - dir[1] * n, s * (dir[1] * r + dir[0] * n), z]
    if (rows[0][4] === 0) rows = [rows[0], [...rows[0].slice(0, 4), 0.02, 0.02], ...rows.slice(1)] // a footing below the apron
    const R = rows.map(([n0, n1, r0, r1, za, zb]) => [P(n0, r1, za), P(n1, r1, zb), P(n1, r0, zb), P(n0, r0, za)])
    for (let i = 0; i < 4; i++) {
      const g = [R.map((r) => r[i]), R.map((r) => r[(i + 1) % 4])]
      const mid = R[Math.floor(R.length / 2)], c = mid.reduce((q, p) => [q[0] + p[0] / 4, q[1] + p[1] / 4, q[2] + p[2] / 4] as V3, [0, 0, 0] as V3)
      // face away from the limb's own axis: compare at the middle row
      const o = mix(mid[i], mid[(i + 1) % 4], 0.5), out: V3 = [o[0] - c[0], o[1] - c[1], 0]
      const far: V3 = [c[0] - out[0] * 60, c[1] - out[1] * 60, c[2]]
      sheet(conc, g, 1, far)
    }
  }
  const fd: XY = [Math.cos(153.9 * D), Math.sin(153.9 * D)], bd: XY = [Math.cos(68.6 * D), Math.sin(68.6 * D)]
  const every = <T,>(r: T[]) => detail ? r : r.filter((_, i) => i % 2 === 0 || i === r.length - 1)
  for (const s of [1, -1]) {
    // n is positive toward the front shell at the front corners, toward the side shell at the back ones
    solid(fd, s, every([[-7.2, 2.6, 28.6, 33.2, 0, 0], [-4.6, 2.3, 28.7, 32.8, 0.7, 0.7], [-3.0, 2.0, 28.9, 32.4, 1.7, 1.7], [-2.4, 2.1, 29, 32.3, 2.8, 2.8], [-3.0, 2.8, 29, 32.5, 4.0, 4.0]]))
    solid(fd, s, every([[-3.0, -0.1, 30, 32.5, 4.0, 4.0], [-3.7, -0.9, 30.2, 32.7, 4.9, 4.4], [-5.0, -1.3, 30.4, 32.9, 5.9, 5.2], [-6.8, -1.4, 30, 33, 7.1, 6.2], [-9.4, -1.1, 29, 33, 8.5, 7.1]]))
    solid(fd, s, every([[0.1, 2.8, 30, 32.5, 4.0, 4.0], [0.9, 3.7, 30.2, 32.8, 4.4, 4.4], [1.3, 5.0, 30.4, 33, 5.0, 4.8], [1.4, 6.8, 30.4, 33.1, 5.9, 5.2], [1.1, 9.4, 30, 33.1, 6.9, 5.4]]))
    solid(bd, s, every([[-4.4, 4.4, 26.5, 37, 0, 0], [-3.1, 3.1, 27.2, 34.8, 1, 1], [-2.3, 2.3, 27.8, 33.1, 2.2, 2.2], [-2.1, 2.1, 28, 32.2, 3.4, 3.4], [-2.8, 2.8, 28, 32.3, 4.5, 4.5]]))
    for (const k of [1, -1]) solid(bd, s, every([[0.2, 2.8, 28, 32.3, 4.5, 4.5], [0.7, 3.8, 27.9, 32.5, 5.1, 5.1], [1.0, 5.2, 27.7, 32.7, 5.8, 5.7], [0.9, 7.0, 27.4, 32.8, 6.3, 6.4], [0.7, 9.0, 27, 32.6, 6.8, 7.7]].map((r) => k > 0 ? r : [-r[0], -r[1], r[2], r[3], r[4], r[5]])))
    // glass in the V, set back under the skylight
    for (const [d, zt, r] of [[fd, 7.3, 30.9], [bd, 7.1, 29.4]] as [XY, number, number][]) {
      const P = (n: number, z: number): V3 => [1.2 + d[0] * r - d[1] * n, s * (d[1] * r + d[0] * n), z]
      face(win, [P(-0.6, zt + 0.4), P(-1.4, zt - 1.2), P(-1.4, 5), P(-0.3, 4.05), P(0.3, 4.05), P(1.4, 5), P(1.4, zt - 1.2), P(0.6, zt + 0.4)], [d[0], s * d[1], 0])
    }
  }

  // ── The low wings: a flat roof, a canopy curving down to the drive, a fin at the end ──
  const wing = (street: XY[], apron: XY[], s: number) => {
    // street runs from the buttress to the tip; the inward side is +u
    const T = street[street.length - 1], len = street.map((p) => Math.hypot(p[0] - T[0], p[1] - T[1]))
    const norm = street.map((_, i): XY => {
      const a = street[Math.max(0, i - 1)], b = street[Math.min(street.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]
      return n[0] > 0 ? n : [-n[0], -n[1]]
    })
    const FIN = 7
    const prof = (i: number): V3[] => {
      const f = Math.max(0, 1 - len[i] / FIN), k = 1 - 0.92 * f, lip = 3.2 * Math.sqrt(1 - f * f), top = 4.9 + 2.6 * f ** 1.25
      const at = (d: number, z: number): V3 => [street[i][0] + norm[i][0] * d * k, street[i][1] + norm[i][1] * d * k, z]
      const rows: [number, number][] = detail ? [[0.5, -0.45], [0, -0.4], [0, 0], [0.9, 0.38], [2.2, 0.72], [4.4, 1]] : [[0, -0.4], [0, 0], [1.6, 0.6], [4.4, 1]]
      return rows.map(([d, q]) => at(d, q <= 0 ? Math.max(0.02, lip + q) : lip + (top - lip) * q))
    }
    const g = street.map((_, i) => prof(i))
    sheet(conc, g.map((r) => r.slice(-(detail ? 4 : 3))), 1)
    sheet(conc, g.map((r) => r.slice(0, detail ? 3 : 2)), 1, [T[0] + 60, T[1] - s * 30, 3])
    // the recessed wall and the canopy's underside
    const back = street.map((p, i): V3 => { const k = 1 - 0.95 * Math.max(0, 1 - len[i] / FIN); return [p[0] + norm[i][0] * 3 * k, p[1] + norm[i][1] * 3 * k, 0] })
    for (let i = 0; i < street.length - 1; i++) {
      const [a, b] = [back[i], back[i + 1]], za = g[i][0][2], zb = g[i + 1][0][2], o: V3 = [-norm[i][0], -norm[i][1], 0]
      if (za + zb < 0.3) continue
      face(conc, [a, b, [b[0], b[1], zb + 0.35], [a[0], a[1], za + 0.35]], o)
      face(conc, [g[i][0], g[i + 1][0], [b[0], b[1], zb + 0.35], [a[0], a[1], za + 0.35]], [0, 0, -1])
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (len[i + 1] > FIN && L > 4 && (!detail || i % 2)) { // a glazed door in each bay
        const w = 1.1 / L, off = (q: V3, z: number): V3 => [q[0] - norm[i][0] * 0.05, q[1] - norm[i][1] * 0.05, z]
        face(win, [off(mix(a, b, 0.5 - w), 0.05), off(mix(a, b, 0.5 + w), 0.05), off(mix(a, b, 0.5 + w), 2.4), off(mix(a, b, 0.5 - w), 2.4)], o)
      }
    }
    // the roof and the apron wall
    const inner = g.map((r) => r[r.length - 1])
    const roofRing: XY[] = [...inner.filter((_, i) => len[i] >= FIN).map((p): XY => [p[0], p[1]])]
    const cut = roofRing[roofRing.length - 1]
    // the fin's lead top runs down from the tip to the roof
    const ap = [...apron], finEnd = ap.findIndex((p) => Math.hypot(p[0] - T[0], p[1] - T[1]) > FIN)
    const wallTop = ap.map((p) => { const f = Math.max(0, 1 - Math.hypot(p[0] - T[0], p[1] - T[1]) / FIN); return 4.9 + 2.6 * f ** 1.25 })
    const flat: XY[] = [...roofRing, ...ap.slice(finEnd)]
    const tris = ShapeUtils.triangulateShape(flat.map(([x, y]) => new Vector2(x, y)), [])
    for (const t of tris) face(conc, t.map((i): V3 => [flat[i][0], flat[i][1], 4.9]), [0, 0, 1])
    const finIn = inner.filter((_, i) => len[i] < FIN), finA = ap.slice(0, finEnd + 1)
    const edgeA: V3[] = [[cut[0], cut[1], 4.9], ...finIn], edgeB: V3[] = [[T[0], T[1], 7.5], ...finA.map((p, i): V3 => [p[0], p[1], wallTop[i]])]
    const endFace: V3[] = [...g[g.length - 1], [T[0], T[1], 7.5]] // the fin's blunt end
    face(conc, endFace, [T[0] - cut[0], T[1] - cut[1], 0])
    const poly = [...edgeA, ...edgeB], tr = ShapeUtils.triangulateShape(poly.map((p) => new Vector2(p[0], p[1])), [])
    for (const t of tr) face(lead, t.map((i) => poly[i]), [0, 0, 1])
    const area = ShapeUtils.area(flat.map(([x, y]) => new Vector2(x, y)))
    const wallPts: V3[] = [[T[0], T[1], 7.5], ...ap.map((p, i): V3 => [p[0], p[1], wallTop[i]])]
    for (let i = 0; i < wallPts.length - 1; i++) {
      const a = wallPts[i], b = wallPts[i + 1], d: XY = [b[0] - a[0], b[1] - a[1]], w: V3 = area > 0 ? [d[1], -d[0], 0] : [-d[1], d[0], 0]
      if (Math.hypot(...d) > 0.01) face(conc, [[a[0], a[1], 0], [b[0], b[1], 0], b, a], w)
    }
  }
  const pick2 = <T,>(l: T[]) => detail ? l : l.filter((_, i) => i % 2 === 0 || i >= l.length - 3)
  wing(pick2<XY>([[-29.6, 18.5], [-31.0, 23], [-33.0, 26.5], [-34.4, 31], [-35.8, 35.5], [-37.5, 41.5], [-40.7, 48.9], [-43.3, 54.7], [-46.0, 59.6], [-48.9, 64.6], [-51.6, 68.7], [-53.6, 71.6], [-55.3, 74], [-56.9, 76]]),
    [[-56.0, 76.5], [-54.4, 77.0], [-50.2, 77.5], [-45.9, 77.2], [-41.1, 76.2], [-36.7, 75.0], [-31.6, 72.5], [-26.7, 69.9], [-22.4, 66.7], [-17.9, 62.9], [-13.7, 58.7], [-9.0, 53.4], [-4.6, 48.1], [0.6, 42.0], [2.7, 40.2], [8.2, 36.2], [12.6, 32.5], [9, 24], [-20, 16]], 1)
  wing(pick2<XY>([[-29.6, -18.5], [-31.0, -21.5], [-33.0, -26], [-34.4, -30.5], [-35.8, -35], [-37.5, -39.6], [-40.0, -45.9], [-43.5, -53.2], [-47.1, -60.2], [-49.4, -63.9], [-51.6, -67], [-53.8, -69.7], [-55.6, -72], [-57.1, -74.3]]),
    [[-55.8, -75.1], [-52.8, -75.8], [-49.1, -76.0], [-46.0, -75.6], [-42.0, -74.9], [-37.1, -72.4], [-30.6, -76.0], [-29.5, -73.8], [-24.4, -76.4], [-19.8, -69.4], [-16.3, -71.1], [-13.6, -66.5], [-8.4, -69.5], [-4.3, -67.4], [1.3, -64.3], [6.7, -60.2], [12.3, -55.2], [16.3, -51.0], [2.7, -38.8], [8.8, -33.7], [12.7, -31], [9, -24], [-20, -16]], -1)

  // ── The flight tubes: ovals on flared necks, rising to the far end ──
  const tube = (a: XY, b: XY, top0: number, top1: number) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], HW = 2.5, HH = 1.85, N = detail ? 20 : 12
    const cz = (r: number) => top0 + (top1 - top0) * (r / L) - HH
    const at = (r: number, side: number, z: number): V3 => [a[0] + d[0] * r - d[1] * side, a[1] + d[1] * r + d[0] * side, z]
    const hoop = (r: number, k: number): V3[] => Array.from({ length: N + 1 }, (_, i) => {
      const t = (2 * Math.PI * i) / N, c = Math.cos(t), s = Math.sin(t), pw = 0.8 // a little squarer than an ellipse
      return at(r, HW * k * Math.sign(c) * Math.abs(c) ** pw, cz(r) + HH * k * Math.sign(s) * Math.abs(s) ** pw)
    })
    const J = 17 // the joint, where the tube proper starts
    for (const [r0, r1, k] of [[6, J, 0.93], [J, L, 1]]) {
      const g = [hoop(r0, k), hoop(r1, k)]
      for (let i = 0; i < N; i++) {
        const c0 = at(r0, 0, cz(r0)), n = (h: number): V3 => { const q = g[0][h]; const v: V3 = [q[0] - c0[0], q[1] - c0[1], q[2] - c0[2]]; return unit([v[0] / HW, v[1] / HW, v[2] / HH]) }
        const o = M([0, 0, 0]), W = (v: V3): V3 => { const q = M(v); return [q[0] - o[0], q[1] - o[1], q[2]] }
        conc.tri(M(g[0][i]), M(g[1][i]), M(g[1][i + 1]), undefined, undefined, undefined, [W(n(i)), W(n(i)), W(n(i + 1))])
        conc.tri(M(g[0][i]), M(g[1][i + 1]), M(g[0][i + 1]), undefined, undefined, undefined, [W(n(i)), W(n(i + 1)), W(n(i + 1))])
      }
    }
    face(conc, hoop(J, 1).slice(0, N), [-d[0], -d[1], 0]); face(conc, hoop(L, 1).slice(0, N), [d[0], d[1], 0])
    for (let r = J + 9; r < L - 3; r += 14.5) {
      const zt = cz(r) - HH * 0.86, rows: [number, number, number][] = detail ? [[0.95, 0.8, 0], [0.9, 0.85, zt * 0.5], [1.1, 1.0, zt * 0.72], [1.7, 1.3, zt * 0.88], [3.0, 1.7, zt + 0.15]] : [[0.95, 0.8, 0], [1.1, 1, zt * 0.7], [3.0, 1.7, zt + 0.15]]
      const R = rows.map(([p, q, z]) => [at(r - p, -q, z), at(r + p, -q, z), at(r + p, q, z), at(r - p, q, z)])
      for (let i = 0; i < 4; i++) { const o = mix(R[0][i], R[0][(i + 1) % 4], 0.5), c = at(r, 0, 0); sheet(conc, [R.map((q) => q[i]), R.map((q) => q[(i + 1) % 4])], 1, [c[0] - (o[0] - c[0]) * 60, c[1] - (o[1] - c[1]) * 60, 1]) }
    }
  }
  tube([4.9, 16.9], [62.4, 59.3], 5.6, 8.0)
  tube([4.8, -20.1], [66.4, -77.0], 5.3, 7.3)

  // ── Signs ──
  { // TWA over the apron window: red faces, white returns, on posts from the edge
    const w = 4.0, h = w / TWA_SIGN_W, z0 = 11.75, U = 26.2
    const place = (u: number, v: number, d: number) => M([U + d, u * h - w / 2, z0 + v * h])
    outlines(red, TWA_SIGN, { depth: 0.4, place, side: white })
    outlines(white, TWA_SIGN, { depth: 0, flat: true, place: (u, v, d) => M([U - d, u * h - w / 2, z0 + v * h]) })
    for (const v of [-1.7, 0, 1.75]) for (const [du, dv, n] of [[0.06, 0, [1, 0, 0]], [-0.06, 0, [-1, 0, 0]]] as [number, number, V3][]) face(white, [[U + 0.15 + du, v - 0.08 + dv, 10.7], [U + 0.15 + du, v + 0.08, 10.7], [U + 0.15 + du, v + 0.08, z0 + 0.1], [U + 0.15 + du, v - 0.08, z0 + 0.1]], n)
    face(white, [[U + 0.3, -w / 2 + 0.05, z0 - 0.1], [U + 0.3, w / 2 - 0.05, z0 - 0.1], [U + 0.3, w / 2 - 0.05, z0], [U + 0.3, -w / 2 + 0.05, z0]], [1, 0, 0])
  }
  // The ovals at the drive: a white face lit round red letters, on a tapered concrete pylon.
  for (const [e, n] of [[-68, 47.1], [-80.4, -72.3]] as XY[]) {
    const [cx, cy] = enu(e, n), a = (90 - 7) * D + BR, t: XY = [Math.cos(a), Math.sin(a)], q: XY = [t[1], -t[0]]
    const P = (u: number, d: number, z: number): V3 => [cx + t[0] * u + q[0] * d, cy + t[1] * u + q[1] * d, z]
    const K = detail ? 10 : 5, top: XY[] = Array.from({ length: K + 1 }, (_, i) => { const x = -1 + (2 * i) / K; return [x * 1.55, 0.45 + 0.38 * (1 - x * x)] as XY })
    const oval: XY[] = [...top.map(([x, y]): XY => [x, -y]), ...[...top].reverse()], zc = 3.85, hd = 0.22
    for (const f of [1, -1]) {
      outlines(halo, [{ ring: oval }], { depth: 0, flat: true, place: (u, v, w) => P(u * f, f * (hd + w), zc + v) })
      outlines(red, TWA_SIGN, { depth: detail ? 0.07 : 0.05, flat: !detail, place: (u, v, w) => P(f * (u * 0.84 - (0.84 * TWA_SIGN_W) / 2), f * (hd + w), zc - 0.42 + v * 0.84) })
    }
    for (let i = 0; i < oval.length; i++) { const [x0, y0] = oval[i], [x1, y1] = oval[(i + 1) % oval.length]; lead.quad(P(x0, -hd, zc + y0), P(x1, -hd, zc + y1), P(x1, hd, zc + y1), P(x0, hd, zc + y0)) }
    const base = [P(-0.55, -0.35, 0), P(-0.55, 0.35, 0), P(0.55, 0.35, 0), P(0.55, -0.35, 0)], head = [P(-0.3, -0.24, 2.85), P(-0.3, 0.24, 2.85), P(0.3, 0.24, 2.85), P(0.3, -0.24, 2.85)]
    conc.loft([base, head]); conc.cap(head, true)
    lead.loft([[P(-0.09, -0.09, 2.85), P(-0.09, 0.09, 2.85), P(0.09, 0.09, 2.85), P(0.09, -0.09, 2.85)], [P(-0.09, -0.09, 3.15), P(-0.09, 0.09, 3.15), P(0.09, 0.09, 3.15), P(0.09, -0.09, 3.15)]])
  }
  return { conc, win, red, halo, dark, lead, white }
}

if (import.meta.main) for (const detail of [false, true]) {
  const k = build(detail)
  const under = (p: V3, n: V3) => p[2] > 3.4 + APRON && p[2] < 16 + APRON && Math.hypot(p[0] - 7, p[1] - 4) < 60 ? Math.max(0, -n[2]) * 0.55 : 0
  await saveTwa('nyc-twa-flight-center', 'TWA Flight Center', [40.6457561, -73.7777456], [
    { part: k.conc, material: { ...finish('twa-concrete', 0xf0ebe1), floodlight: under } },
    { part: k.win, material: finish('window', 0x5f8385) },
    { part: k.red, material: finish('twa-red', 0xb8202f) },
    { part: k.halo, material: finish('neon-twa-halo', 0xf7efd9) },
    { part: k.white, material: finish('twa-white', 0xf8f7f3) },
    { part: k.lead, material: finish('twa-lead', 0x9aa0a3) },
    { part: k.dark, material: finish('twa-mullion', 0x4a4f57) },
  ], detail, APRON)
}
