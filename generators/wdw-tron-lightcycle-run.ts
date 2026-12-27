/**
 * TRON Lightcycle / Run, Magic Kingdom, Walt Disney World: procedural, CC0-1.0.
 * bun generators/wdw-tron-lightcycle-run.ts [low|detail]   (REPORT=1 for the track's figures)
 *
 * Map frame: x east, y north, z up, metres; bearing 0; origin at the catalog
 * anchor, -81.5771401, 28.4203863. Heights in the data are over 29.75 m NAVD88;
 * y = 0 is the lowest ground under the model, 27.65 m (LIFT).
 *
 * The Upload Conduit, the white cushioned canopy, with its panelled edge, the
 * steel net and glowing inner face under it; the track that sweeps beneath on
 * raking columns; the raised walk; the show building; the ride's sign, lettered
 * (this goes beyond STYLE.md's "Famous signs": it is the ride's own).
 *
 * Measured
 * - No lidar shows the ride: the newest flight, FL_Peninsular_FDEM_Orange_2018 of
 *   7 February 2019, caught a building site. It gives the ground only.
 * - Plan and heights of the canopy's edge: USGS/USDA NAIP orthophotos of 12
 *   January 2023 and 17 May 2025 (public domain, 0.3 m), which look at the ride
 *   from opposite sides, so a point z over the ground lies 0.69 z apart in them.
 *   That scale is from Space Mountain's collar, known from the lidar; shadows of
 *   the show building give 0.75, four photos with their own positions 0.67: so
 *   heights here are good to about 8 %. The edge was then fitted in one go to
 *   both flights (0.2 m left over) and to four photos.
 * - The cushions' seams: traced in the flights; their ends meet the fitted edge
 *   within 0.6 m. Skylines in the photos give the crowns.
 * - Track heights from x -53 to the loop's far side, from the same four photos
 *   over OSM's plan: 5.6 m at metre 78, a crest of 17 m, 10 m at metre 164.
 * - The building's blocks: corners in the two flights and shadows, to 1.5 m.
 * - The sign's planter: the 2025 flight.
 * OSM (ODbL): ways 1283031001 and 1283031000 (outdoor track), 804994339
 * (building), 1089770163 (canopy), 1351675219 and 1136888081 (the raised walk).
 * OSM's layers put the launch over the walk; photos show it coming out from
 * under it, as here.
 *
 * Published (RCDB 15286): Vekoma, designer Peter Clerx; 3,169.3 ft (966 m) long,
 * 78.1 ft (23.8 m) high, 59.3 mph (95 km/h), LSM launch, opened 4 April 2023.
 * Drawn: 238 m outdoors; crest about 14 m over the ground beside it; 95 km/h.
 * The outdoor track does not reach the published height, so that is probably
 * found indoors.
 *
 * Estimated: the skin between its edge and the crowns; the north arm's track
 * (over guests' heads, under the skin) and how it enters the building; the
 * launch's depth under the walk; the supports' places (counted in photos, spaced
 * by them) and feet; the white legs at the edge's low points; the lobby under the
 * east arch; the cladding of the sides away from the park, navy as the one
 * visible corner is; roof plant. Invented: the indoor track. It is not drawn, only
 * the train follows it, at a length that makes the whole 966 m.
 *
 * Photos (evidence)
 * - Udarian, Panoramax 5bd39ef9 and 2f0e48b4, 24 December 2025, CC BY-SA 4.0: the
 *   canopy, track, columns and sign as they stand today.
 * - Ken Lund, flickr 54409919292, 54411166835 (sign), 54411035718 (underneath),
 *   25 March 2025, CC BY-SA 2.0.
 * - Jeremy Thompson, flickr 54163327162, 54163327212, 54164472298, 54164505899,
 *   54164514594 (night, 2024) and Commons "Tron Lightcycle Power Run (Magic
 *   Kingdom) 6" and "7" (the lightcycles, 21 November 2024), CC BY 2.0.
 * - Carter Johnson, Commons "... (Magic Kingdom) 5", 11 March 2023, CC BY 2.0.
 * - BallofyaRn, "Guests riding TRON Lightcycle Run", 2024, CC0: track and train.
 * - Wacky Windjammer, Commons "... 3" and "4", July 2021, CC BY-SA 4.0: the
 *   building's cladding; the structure before it was covered.
 * - Paigeboyd02, "Tron Lightcycle Run", 2023, CC BY-SA 4.0.
 * - Letters: "TRON Lightcycle Run logo.svg", Commons, public domain.
 *
 * Night: photos show the whole skin lit from within, blue most of the time, also
 * teal, orange and red. A white skin cannot turn blue on the map, so the parts
 * that carry the light are blue by day too: the inner face, which daylight photos
 * show tinged with blue, and the seams, dark slate in reality. The fittings at
 * the net's knots, the hexagons, the walk's rail lights and the sign's outlines
 * are white light. For a few months to January 2026 the ride was lit red.
 *
 * Nothing here is bare metal: track and columns are painted, the skin is foil.
 *
 * The close-up model moves (STYLE.md, "Animation"): one of the ride's seven trains,
 * seven pairs of lightcycles, runs round the track, empty. It stands in the station
 * indoors, out of sight, is launched to the published speed under the walk and
 * runs on by the energy check's. Its spacing is scaled off the photos.
 *
 * Terrain: the map's ground still has a heap from the building site by the tunnel's
 * mouth, which buries a few square metres of its floor.
 *
 * Left out: the PeopleMover, the railway in its tunnel under the canopy, planting,
 * parasols, queue posts, the sponsor's plate, the nets beside the track, the
 * restroom block, guests' entrance doors (no open photo shows them).
 */
import { train, type CarParts, type Place } from './coaster-train'
import { triangulate, type XY } from './chi-aon-center'
import { add, dot, mul, openWalls, poly, slab, tube, unit, type P2 } from './heidepark-krake'
import type { TrackFrame } from './coaster-kit'
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

/** Heights in the data are over 29.75 m NAVD88; the lowest ground under the model lies LIFT below that. */
const LIFT = 2.1
const DECK = 3.9

// ------------------------------------------------------------- the canopy ----
/** The canopy's edge, its fascia's upper line, clockwise from the east tip: x, y, height. */
const RIM: V3[] = [[21.9,-45,10.7],[20.1,-49.9,11.4],[16.5,-50.5,12.3],[13.1,-50.6,11.5],[9.8,-50.5,11.3],[6.6,-50.3,11.6],[3.3,-49.9,12.2],[0.1,-49.3,12.8],[-3.2,-48.7,13.3],[-6.4,-48,13.6],[-9.6,-47.2,13.7],[-12.8,-46.5,13.5],[-15.9,-45.8,13],[-19.1,-45.2,12.2],[-22.6,-44.5,11.3],[-26.1,-43.8,10.2],[-29.6,-43.1,8.9],[-32.5,-42.5,7.5],[-35.4,-41.7,6.3],[-38.2,-40.6,5.6],[-41.7,-37.8,5.9],[-43.8,-35.3,6.9],[-46,-32.4,8.4],[-48.7,-29.6,9.8],[-50.5,-28,10.5],[-53,-26.9,10.9],[-55.8,-26.5,11.3],[-58.6,-26.4,12.3],[-61.4,-26.4,13.8],[-64.3,-26.4,15.8],[-68.4,-26.1,18.2],[-73,-24.7,20.9],[-77,-24.3,23.4],[-80.2,-26.4,24.9],[-80.6,-30.3,24.8],[-79,-34,23],[-77.1,-35.6,19.9],[-74.2,-36.9,15.9],[-70.8,-38.8,12.2],[-69.3,-41.3,11.7],[-68.6,-43.4,12.9],[-67.9,-45.7,14.2],[-66.6,-48.2,14.9],[-64.8,-50.4,14.8],[-61.4,-52,14.2],[-58.4,-51.9,13.2],[-55.6,-51.3,12],[-52.3,-50.4,10.8],[-48.6,-50.1,9.8],[-45.4,-50,8.9],[-42.3,-50.2,8.2],[-39.6,-50.7,7.6],[-37,-51.3,7.1],[-32.8,-53.3,6.6],[-30.6,-57.2,6],[-32.6,-59,5.3],[-34.8,-60,4.7],[-37,-60.5,4.3],[-39.9,-60.8,4.2],[-42.7,-61.1,4.2],[-45.7,-61.4,4.5],[-48.5,-62.2,5.1],[-50.9,-63.3,6.1],[-54.8,-65.5,6.9],[-58.4,-67.5,7.2],[-62.2,-68.9,7.6],[-66.7,-68.6,8.8],[-68.7,-68,10.4],[-70.9,-66.9,12.1],[-73.5,-65.5,14],[-76.6,-63.8,15.8],[-80,-61.8,16.8],[-83.4,-59.8,16.8],[-85.9,-58.3,16],[-88.4,-56.8,14.8],[-90.7,-55.5,13.1],[-93,-54.2,11],[-94.8,-52.8,8.4],[-95.8,-51.6,5.9],[-98.5,-49.3,4.4],[-100.3,-45.6,4.3],[-101,-42.4,5.5],[-101.2,-39.2,7.6],[-100.6,-35.9,10.1],[-99.3,-32.5,12.5],[-97.8,-28.6,14.4],[-95.8,-24.7,15.8],[-95.1,-22.5,17.3],[-94.5,-20.3,18.1],[-93.2,-16.3,18.4],[-92.5,-14.2,17.7],[-91.9,-12.1,16.4],[-90.6,-8.7,15.4],[-89.5,-6.4,13.9],[-88,-4.4,12.9],[-84.6,-2.6,12.3],[-81.5,-2.6,12.3],[-78.7,-3.1,12.6],[-76.2,-4,13.3],[-73.7,-4.8,14],[-71.1,-5.6,14.4],[-68.4,-6.4,14.3],[-65.8,-7,13.7],[-63.3,-7.4,12.9],[-59.4,-7.7,12],[-55.4,-7.6,11.4],[-52.2,-8,11.1],[-49.3,-8.5,11.3],[-46.7,-9.5,11.8],[-44.3,-10.5,12.4],[-42.1,-11.8,12.9],[-38.9,-14.5,13.3],[-37.1,-16.6,13.7],[-35.2,-18.3,14],[-32.7,-19.8,14.1],[-29.8,-20.4,13.7],[-26.7,-20.3,13.2],[-23.7,-19.6,12.5],[-21,-18.6,11.9],[-18.8,-17.4,11.5],[-16.5,-16.3,11.8],[-12.2,-14.9,12.9],[-8.7,-14.7,14.8],[-6.9,-16.2,17.2],[-4.7,-18.5,20],[-2.2,-20.6,22.6],[-0.2,-22.4,25],[1.7,-24.2,27.1],[3.9,-26.1,28.7],[6,-28.1,29.7],[8.5,-30.5,30.2],[11,-32.9,29.9],[13.4,-35.2,28.7],[15.5,-37.5,26.8],[17.4,-39.5,24.3],[19.1,-41.5,21.5],[20.6,-43.2,18.6]]
/** Seams of the cushions, from the east tip round to the south lobe's: where each starts on the outer edge and ends on the inner, as metres along RIM, and five points between. */
const SEAMS: [number, number, V3[]][] = [
  [434, 0, []],
  [429.8, 11.5, [[18.4, -43.1, 20.6], [17.7, -44.7, 18.9], [16.9, -46.3, 16.6], [16, -47.7, 14.5], [14.9, -49.1, 12.7]]],
  [421, 20.2, [[11.9, -37.6, 28.8], [10.6, -40.1, 27], [9.3, -42.6, 22.3], [7.8, -45.1, 17.3], [6.5, -47.5, 13.4]]],
  [412.9, 29.4, [[5.6, -32.6, 29.2], [3.8, -35.9, 26.5], [2, -39.1, 22.2], [0.2, -42.4, 17.7], [-1.7, -45.5, 14.4]]],
  [405.7, 37.3, [[-0.2, -28.2, 26.6], [-2.5, -31.9, 23.9], [-4.8, -35.6, 20.4], [-7, -39.3, 17], [-9.3, -43.1, 14.5]]],
  [399.4, 45.3, [[-5.4, -24.4, 21.9], [-8.2, -28.6, 19.9], [-10.9, -32.7, 17.4], [-13.6, -36.9, 15], [-16.4, -41.1, 13.2]]],
  [392.1, 53.9, [[-11.4, -19.9, 15.1], [-14.8, -24.6, 14.5], [-18.1, -29.3, 14], [-21.4, -33.9, 13.1], [-24.9, -38.5, 11.4]]],
  [385.7, 61.2, [[-18.2, -19.3, 11.9], [-22.3, -23.3, 12.7], [-26.2, -27.5, 13.6], [-30, -31.8, 13.6], [-33.5, -36.4, 10.6]]],
  [377.9, 69, [[-24.8, -21.5, 12.8], [-28.7, -24.4, 13.8], [-32.6, -27.1, 14.9], [-36.4, -30, 15], [-39.7, -33.5, 11]]],
  [370.3, 74.5, [[-31.7, -22.1, 14.1], [-35, -23.8, 14.9], [-38.2, -25.6, 15.6], [-41.3, -27.6, 15.3], [-43.7, -30.2, 12.5]]],
  [364.2, 82, [[-37.2, -20, 14.3], [-40.1, -21.1, 14.7], [-43, -22.4, 15], [-45.7, -24, 15.1], [-48.3, -25.8, 13.9]]],
  [359.5, 88.4, [[-41.1, -17.1, 13.8], [-44.5, -18.4, 14.4], [-47.8, -19.8, 15.3], [-51, -21.6, 15.4], [-53.9, -23.7, 13.5]]],
  [354.9, 97, [[-45.5, -14.2, 13.1], [-49.8, -15.9, 14.1], [-53.8, -18, 14.8], [-57.6, -20.6, 14.2], [-61.3, -23.4, 14.2]]],
  [349.2, 105.3, [[-50.8, -11.8, 12.1], [-55.5, -13.8, 13.1], [-60, -16.4, 14], [-64.3, -19.3, 15.5], [-68.5, -22.2, 18.1]]],
  [342.1, 109.7, [[-57.3, -10.1, 12], [-61.8, -12.4, 13.3], [-66.1, -15, 15.3], [-70.3, -17.8, 18.1], [-74.4, -20.7, 21.2]]],
  [334.8, 113.4, [[-64.5, -9.7, 13.5], [-68.8, -11.9, 15.3], [-72.8, -14.8, 17.9], [-76.4, -18, 21], [-79.4, -21.9, 23.5]]],
  [327.2, 119.5, [[-72.4, -9.5, 15.3], [-76.7, -13.1, 18.4], [-80.3, -17.6, 21.9], [-82.5, -22.7, 23.9], [-82.7, -28.4, 24.7]]],
  [320.2, 130, [[-79.6, -10.4, 17.6], [-83.5, -17.3, 22], [-84.9, -25, 23.9], [-83.4, -32.7, 24.1], [-78.8, -39.1, 20.8]]],
  [312.5, 136.8, [[-87.7, -10.5, 19.3], [-90, -20, 22], [-89.9, -29.8, 24.8], [-85.7, -38.8, 24.5], [-78.2, -44.9, 21.4]]],
  [305.7, 142.9, [[-92, -14.5, 17.9], [-93.1, -25.2, 20.6], [-91.4, -35.8, 23.4], [-85.5, -44.7, 24.1], [-76.1, -49.7, 22.2]]],
  [295.7, 147.5, [[-94.6, -24, 17.7], [-95.2, -34.8, 21.4], [-90.3, -44.5, 21.8], [-82.3, -51.8, 22.8], [-71.9, -54.9, 21.3]]],
  [283, 151, [[-97.3, -35.5, 17.6], [-93.3, -44.9, 19], [-86, -52.1, 21.4], [-77.2, -57.3, 21.4], [-67.1, -56.6, 20.1]]],
  [275, 156.3, [[-97.7, -43.3, 12.9], [-90.8, -51.6, 17.4], [-82, -57.7, 19.5], [-71.7, -60.5, 19.7], [-61.5, -57.1, 17.9]]],
  [249.4, 162, [[-84.7, -58.5, 16.5], [-77, -62.2, 17], [-68.7, -63.2, 17.5], [-60.9, -59.9, 16.6], [-53.7, -55.4, 14.6]]],
  [234.5, 166.8, [[-72.9, -65.3, 14], [-66.1, -65.4, 12.3], [-59.6, -62.7, 12.1], [-53.8, -58.6, 13.7], [-47.9, -54.7, 12]]],
  [219.2, 171.3, [[-60.9, -66, 8.7], [-56.3, -63.1, 9.2], [-51.6, -60.2, 9.7], [-46.9, -57.4, 10.3], [-42.3, -54.5, 10]]],
  [203.4, 175.6, [[-48.4, -61.5, 5.4], [-45.7, -59.6, 6.4], [-42.8, -57.7, 8.5], [-39.9, -56.1, 7.6], [-37, -54.4, 6.8]]],
  [180.8, 180.8, []],
]
const RL = RIM.reduce((s, q, i) => (s.push(s[i] + Math.hypot(q[0] - RIM[(i + 1) % RIM.length][0], q[1] - RIM[(i + 1) % RIM.length][1])), s), [0])
/** Catmull-Rom through equally spaced values. */
const spline = (v: V3[], t: number): V3 => {
  const i = Math.min(v.length - 2, Math.max(0, Math.floor(t))), u = t - i, a = v[i], b = v[i + 1], p = v[i - 1] ?? sub(mul(a, 2), b), q = v[i + 2] ?? sub(mul(b, 2), a)
  return [0, 1, 2].map((k) => 0.5 * (2 * a[k] + (b[k] - p[k]) * u + (2 * p[k] - 5 * a[k] + 4 * b[k] - q[k]) * u * u + (3 * a[k] - p[k] - 3 * b[k] + q[k]) * u ** 3)) as V3
}
const rimAt = (l: number): V3 => { const T = RL[RIM.length], m = Math.min(T - 1e-6, Math.max(0, (l / 434) * T)); let i = 0; while (RL[i + 1] < m) i++; const u = (m - RL[i]) / (RL[i + 1] - RL[i] || 1); return add(mul(RIM[i], 1 - u), mul(RIM[(i + 1) % RIM.length], u)) }
/** The seven points of the seam at `s` (0 to SEAMS.length - 1), from the outer edge to the inner. */
function seam(s: number): V3[] {
  const i = Math.min(SEAMS.length - 2, Math.floor(s)), u = s - i, A = SEAMS[i], B = SEAMS[i + 1], a = rimAt(A[0] + (B[0] - A[0]) * u), b = rimAt(A[1] + (B[1] - A[1]) * u)
  const row = (k: number) => SEAMS.map((q) => q[2][k] ?? mul(add(rimAt(q[0]), rimAt(q[1])), 0.5))
  return [a, ...[0, 1, 2, 3, 4].map((k) => spline(row(k), s)), b]
}
/** The skin: height data turned into points `z` over the model's ground, `down` under the skin along its normal. */
const skin = (s: number, u: number, down = 0): V3 => {
  const at = (x: number, y: number) => spline(seam(Math.max(0, Math.min(SEAMS.length - 1, x))), 6 * Math.max(0, Math.min(1, y)))
  const p = at(s, u)
  if (!down) return p
  const n = skinNormal(s, u)
  return add(p, mul(n, -down))
}
function skinNormal(s: number, u: number): V3 {
  const at = (x: number, y: number) => spline(seam(Math.max(0, Math.min(SEAMS.length - 1, x))), 6 * Math.max(0, Math.min(1, y))), e = 0.12, f = 0.04
  return unit(mul(cross(sub(at(s + e, u), at(s - e, u)), sub(at(s, u + f), at(s, u - f))), OUTWARD))
}

/** Seams run on in one sense, so their cross product points out of the skin everywhere or nowhere: which, one look at the arm's crown tells. */
const OUTWARD = (() => { const a = seam(9), b = seam(11), n = cross(sub(b[3], a[3]), sub(a[4], a[2])); return Math.sign(n[2]) })()

/** The fascia's lower edge under the rim: down, square to the edge, and a little in under the skin. */
const fold = (l: number, w = 1.45): V3 => {
  const p = rimAt(l), t = unit(sub(rimAt((l + 1.6) % 434), rimAt((l + 432.4) % 434))), h = Math.hypot(t[0], t[1]) || 1, inn: V3 = [t[1] / h, -t[0] / h, 0], d: V3 = add(mul(inn, INWARD * 0.5), [0, 0, -1])
  return add(p, mul(unit(sub(d, mul(t, dot(d, t)))), w))
}
// Which side of the edge the skin lies on: the ring's own turning tells.
const INWARD = RIM.reduce((s, q, i) => { const b = RIM[(i + 1) % RIM.length]; return s + q[0] * b[1] - b[0] * q[1] }, 0) < 0 ? 1 : -1

function canopy(P: Paints, fine: boolean) {
  const n = SEAMS.length - 1, each = 2, strips = n * each, M = fine ? 14 : 7, puff = fine ? 0.38 : 0.5
  const us = Array.from({ length: M + 1 }, (_, k) => 0.5 - 0.5 * Math.cos((Math.PI * k) / M) * (0.6 + 0.4 * Math.abs(Math.cos((Math.PI * k) / M))))
  // Each cushion bulges between two seams; the crease at a seam stays sharp.
  const cols = fine ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.5, 1]
  for (let i = 0; i < strips; i++) {
    const pt = (c: number, k: number): V3 => { const s = (i + c) / each, p = skin(s, us[k]), b = 4 * c * (1 - c) * puff * Math.min(1, 6 * us[k], 6 * (1 - us[k])); return b ? add(p, mul(skinNormal(s, us[k]), b)) : p }
    const G = cols.map((c) => us.map((_, k) => pt(c, k)))
    const N = G.map((g, c) => g.map((_, k) => {
      const a = sub(G[Math.min(cols.length - 1, c + 1)][k], G[Math.max(0, c - 1)][k]), b = sub(g[Math.min(M, k + 1)], g[Math.max(0, k - 1)]), m = cross(a, b)
      return Math.hypot(...m) < 1e-6 ? ([0, 0, 1] as V3) : unit(mul(m, OUTWARD))
    }))
    for (let c = 0; c + 1 < cols.length; c++) for (let k = 0; k < M; k++) quad(P.canopy, [G[c][k], G[c + 1][k], G[c + 1][k + 1], G[c][k + 1]], [N[c][k], N[c + 1][k], N[c + 1][k + 1], N[c][k + 1]])
  }
  // Underneath: the clear foil's inner face as a second skin, hung a truss's depth down and drawn in to the fascia's foot.
  const low = 0.7, UM = fine ? 14 : 6, wide = fine ? 1 : 2
  const under = (s: number, k: number): V3 => {
    const q = SEAMS[Math.min(n, Math.floor(s))], r = SEAMS[Math.min(n, Math.floor(s) + 1)], f = s - Math.floor(s)
    if (k === 0) return fold(q[0] + (r[0] - q[0]) * f)
    if (k === UM) return fold(q[1] + (r[1] - q[1]) * f)
    return skin(s, k / UM, low * Math.min(1, 5 * Math.min(k / UM, 1 - k / UM)))
  }
  const S = Array.from({ length: strips / wide + 1 }, (_, i) => Array.from({ length: UM + 1 }, (_, k) => under((i * wide) / each, k))), rows = strips / wide
  const UN = S.map((g, i) => g.map((_, k) => { const a = sub(S[Math.min(rows, i + 1)][k], S[Math.max(0, i - 1)][k]), b = sub(g[Math.min(UM, k + 1)], g[Math.max(0, k - 1)]), m = cross(a, b); return Math.hypot(...m) < 1e-6 ? ([0, 0, -1] as V3) : unit(mul(m, -OUTWARD)) }))
  for (let i = 0; i < rows; i++) for (let k = 0; k < UM; k++) quad(P.glow, [S[i][k], S[i + 1][k], S[i + 1][k + 1], S[i][k + 1]], [UN[i][k], UN[i + 1][k], UN[i + 1][k + 1], UN[i][k + 1]])
  // The fascia, a band of panels round the whole edge.
  const step = fine ? 1.7 : 434 / 96, E = Math.round(434 / step), gap = (i: number) => (i * 434) / E
  for (let i = 0; i < E; i++) {
    const a = rimAt(gap(i)), b = rimAt(gap(i + 1)), c = fold(gap(i + 1)), d = fold(gap(i)), up = 0.1, out = cross(sub(b, a), sub(d, a)), o = unit(mul(out, dot(out, sub(a, inside(gap(i)))) > 0 ? 1 : -1))
    poly(P.fascia, [add(a, [0, 0, up]), add(b, [0, 0, up]), c, d], o)
    if (fine) {
      // The lip over the first cushion and the dark joint between two panels.
      const e = (l: number) => add(rimAt(l), add(mul(unit(sub(inside(l), rimAt(l))), 0.55), [0, 0, 0.22]))
      poly(P.fascia, [add(a, [0, 0, up]), add(b, [0, 0, up]), e(gap(i + 1)), e(gap(i))], [0, 0, 1])
      const t = mul(unit(sub(b, a)), 0.05), w = mul(o, 0.02)
      poly(P.steel, [add(add(a, w), t), add(sub(a, t), w), add(sub(d, t), w), add(add(d, w), t)], o)
    }
  }
  // Seams on top, blue by night; in the close-up they are the narrow clamp lines between cushions.
  const w = fine ? 0.08 : 0.24
  for (let i = 1; i < strips; i++) {
    if (!fine && i % 2) continue
    const s = i / each, q = us.map((u) => skin(s, u, -0.03)), across = us.map((u) => { const d = sub(skin(s + 0.1, u), skin(s - 0.1, u)), t = sub(skin(s, Math.min(1, u + 0.03)), skin(s, Math.max(0, u - 0.03))), m = unit(t); return mul(unit(sub(d, mul(m, dot(d, m)))), w) }), N = us.map((u) => skinNormal(s, u))
    const pick = us.map((_, k) => k)
    const lift = (k: number, sg: number) => add(add(q[k], mul(across[k], sg)), mul(N[k], fine ? 0.05 : 0.1))
    for (let j = 0; j + 1 < pick.length; j++) { const k = pick[j], m = pick[j + 1]; quad(P.seam, [lift(k, 1), lift(m, 1), lift(m, -1), lift(k, -1)], [N[k], N[m], N[m], N[k]]) }
  }
  if (!fine) return
  // The steel net under the foil: triangles about 3.6 m on a side, a floodlight at each knot, and hexagons of white tube.
  const Q: V3[][] = Array.from({ length: 2 * n * each + 1 }, (_, i) => Array.from({ length: 25 }, (_, k) => skin(i / (2 * each), k / 24)))
  const over = (x: number, y: number): { p: V3; n: V3 } | undefined => {
    for (let i = 0; i + 1 < Q.length; i++) for (let k = 0; k < 24; k++) for (const [a, b, c] of [[Q[i][k], Q[i + 1][k], Q[i + 1][k + 1]], [Q[i][k], Q[i + 1][k + 1], Q[i][k + 1]]]) {
      const d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]), u = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / d, v = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / d
      if (u >= 0 && v >= 0 && u + v <= 1) { const m = unit(cross(sub(b, a), sub(c, a))); return { p: [x, y, a[2] * u + b[2] * v + c[2] * (1 - u - v)], n: m[2] < 0 ? mul(m, -1) : m } }
    }
  }
  const G = 3.6, near = (x: number, y: number) => Math.min(...RIM.map((q) => Math.hypot(q[0] - x, q[1] - y))), knots = new Map<string, { p: V3; n: V3 }>(), key = (i: number, j: number) => `${i},${j}`
  for (let j = -20; j <= 0; j++) for (let i = -32; i <= 18; i++) { const x = i * G + (j * G) / 2 + 36, y = j * G * 0.866, o = near(x, y) > 1.3 ? over(x, y) : undefined; if (o) knots.set(key(i, j), { p: add(o.p, mul(o.n, -1.35)), n: mul(o.n, -1) }) }
  const member = (p: Part, A: V3, B: V3, face: V3, r: number, drop = 0) => {
    const n = unit(face), s = mul(unit(cross(sub(B, A), n)), r), d = mul(n, 0.12 + drop)
    poly(p, [add(add(A, s), d), add(add(B, s), d), add(sub(B, s), d), add(sub(A, s), d)], n)
    if (!drop) for (const g of [1, -1]) poly(p, [add(add(A, mul(s, g)), d), add(add(B, mul(s, g)), d), add(B, mul(s, g)), add(A, mul(s, g))], mul(s, g))
  }
  const DIRS = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]], edge = Array.from({ length: 217 }, (_, i) => fold(i * 2, 1.2))
  for (const [id, a] of knots) {
    const [i, j] = id.split(',').map(Number)
    DIRS.forEach(([u, v], d) => {
      const b = knots.get(key(i + u, j + v))
      if (b) { if (d < 3 && Math.hypot(...sub(b.p, a.p)) < 9) member(P.fascia, a.p, b.p, add(a.n, b.n), 0.095); return }
      // Where a neighbour would lie outside, the member runs on to the edge.
      const to: V3 = [a.p[0] + (u + v / 2) * G, a.p[1] + v * 0.866 * G, 0], e = edge.reduce((m, q) => (Math.hypot(q[0] - to[0], q[1] - to[1]) < Math.hypot(m[0] - to[0], m[1] - to[1]) ? q : m)), L = Math.hypot(...sub(e, a.p))
      if (L > 0.8 && L < 6) member(P.fascia, a.p, e, a.n, 0.095)
    })
    const c = add(a.p, mul(a.n, 0.18)), x = unit(cross(a.n, [0.3, 1, 0.1])), y = cross(a.n, x); poly(P.light, [add(c, mul(x, 0.2)), add(c, mul(y, 0.2)), sub(c, mul(x, 0.2)), sub(c, mul(y, 0.2))], a.n)
  }
  for (const [x, y] of HEXES) {
    const [id] = [...knots].reduce((m, q) => (Math.hypot(q[1].p[0] - x, q[1].p[1] - y) < Math.hypot(m[1].p[0] - x, m[1].p[1] - y) ? q : m)), [i, j] = id.split(',').map(Number), ring = DIRS.map(([u, v]) => knots.get(key(i + u, j + v)))
    ring.forEach((a, k) => { const b = ring[(k + 1) % 6]; if (a && b) member(P.light, a.p, b.p, add(a.n, b.n), 0.09, 0.1) })
  }
}
/** The hexagons of light, by the place of their middles: they hang where photos show them, inside the west lobe and on along the north arm. */
const HEXES: P2[] = [[-92, -29], [-88, -17], [-80, -12], [-62, -16], [-47, -20], [-20, -28]]
const inside = (l: number): V3 => { const p = rimAt(l), t = sub(rimAt((l + 1.6) % 434), rimAt((l + 432.4) % 434)), h = Math.hypot(t[0], t[1]) || 1; return add(p, [(INWARD * t[1]) / h, (-INWARD * t[0]) / h, 0.35]) }
/** A quadrangle with smooth normals. */
function quad(p: Part, q: V3[], n: V3[]) {
  for (const [a, b, c] of [[0, 1, 2], [0, 2, 3]]) if (Math.hypot(...cross(sub(q[b], q[a]), sub(q[c], q[a]))) > 1e-5) p.tri(q[a], q[b], q[c], undefined, undefined, undefined, [n[a], n[b], n[c]])
}
/** White legs in pairs from the low points of the edge to the ground: where along the edge, and which way they lean out. */
const FEET: { l: number; to: P2[] }[] = [
  { l: 183.5, to: [[-29.5, -58.8], [-33.8, -57.2]] }, { l: 201, to: [[-43.2, -59.6], [-46.8, -60]] }, { l: 270, to: [[-99.2, -48.2], [-99.6, -44.6]] }, { l: 308.5, to: [[-88.6, 0.6], [-84.6, 1.6]] },
  { l: 376, to: [[-19.6, -16.2], [-23.4, -16.6]] }, { l: 5, to: [[23.6, -46.2], [20.6, -46.6]] }, { l: 67.5, to: [[-37.6, -36.4], [-40.6, -34.6]] }, { l: 137, to: [[-69, -39.6], [-71.4, -42.2]] }, { l: 344, to: [[-57.2, -5.6], [-53.4, -6.4]] },
]
function feet(P: Paints, fine: boolean) {
  for (const { l, to } of FEET) for (const [x, y] of to) tube(P.fascia, [[x, y, -LIFT], add(fold(l), [0, 0, 0.25])], fine ? [0.34, 0.26] : [0.36, 0.3], fine ? 8 : 4)
}

// -------------------------------------------------------------- the track ----
/** The outdoor run, OSM ways 1283031001 and 1283031000. */
const PLAN: P2[] = [[22.3, -35], [2.1, -40.7], [-18.1, -46.3], [-38.3, -52], [-44.5, -53.7], [-53.4, -55.4], [-61.1, -56.3], [-67.6, -56.3], [-74, -54.5], [-81.2, -51], [-86.3, -44.7], [-89.2, -37.2], [-90.1, -30.8], [-89.6, -25.3], [-87.2, -21.6], [-81.7, -18.8], [-76.2, -17.6], [-71.7, -17.6], [-64.8, -18], [-59.8, -19.2], [-53.9, -22.1], [-46.9, -26.3], [-41.1, -29.7], [-35.7, -32.2], [-30.3, -34.3], [-23.8, -35.7], [-16.2, -36], [-8.7, -35.1], [4.4, -31.3]]
/** Height of the rails' tops, at metres along PLAN. */
const RISE: P2[] = [[0, 0.3], [45, 0.3], [57, 1], [66, 2.9], [78, 5.6], [88, 9.3], [96, 12.1], [101, 14], [106, 15.7], [111, 16.7], [118, 17], [130, 16.2], [141, 15], [150, 13.1], [157, 11.4], [164, 10], [180, 8.4], [195, 7.7], [237, 7.5]]
/** The indoor run, invented: nobody can see it. It only gives the train its time away. */
const INDOORS: V3[] = (() => {
  const out: V3[] = [[17, -26.5, 7.2], [31, -17, 6.4]], laps = 5
  for (let k = 0; k <= laps * 8; k++) { const a = -0.55 + (k / 8) * 2 * Math.PI, r = 20.4 - 1.2 * (k / 8); out.push([17 + r * Math.cos(a) * 1.05, 17 + r * Math.sin(a) * 0.95, 6.5 + 4.5 * Math.sin((k / 8) * 2 * Math.PI * 1.5) * (1 - k / (laps * 9)) - k * 0.09]) }
  out.push([44, 14, 2.2], [56, 24, 2], [68, 23, 1.8], [77, 12, 1.4], [80, -4, 0.9], [74, -16, 0.5], [62, -23.2, 0.3], [42, -29.4, 0.3])
  return out
})()
const LOSSES: [number, number] = [0.01, 0.0009]
interface Line { F: TrackFrame[]; out: number }
/** The whole circuit in frames 0.5 m apart, banked for its speed; `out` is how many of them are outdoors. */
const LINE: Line = (() => {
  const PS = PLAN.reduce((s, q, i) => (i ? [...s, s[i - 1] + Math.hypot(q[0] - PLAN[i - 1][0], q[1] - PLAN[i - 1][1])] : [0]), [] as number[]), total = PS[PS.length - 1]
  const rise = (s: number) => { let i = 0; while (i < RISE.length - 2 && RISE[i + 1][0] < s) i++; const [a, b] = [RISE[i], RISE[i + 1]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (s - a[0]) / (b[0] - a[0]))) }
  const pts: V3[] = []
  for (let s = 0; s < total; s += 0.5) { let i = 0; while (i < PS.length - 2 && PS[i + 1] < s) i++; const u = (s - PS[i]) / (PS[i + 1] - PS[i]); pts.push([PLAN[i][0] + (PLAN[i + 1][0] - PLAN[i][0]) * u, PLAN[i][1] + (PLAN[i + 1][1] - PLAN[i][1]) * u, rise(s)]) }
  const out = pts.length, C: V3[] = [pts[out - 1], ...INDOORS, pts[0]]
  for (let i = 0; i + 1 < C.length; i++) { const n = Math.round(Math.hypot(...sub(C[i + 1], C[i])) / 0.5); for (let k = 1; k <= n && (i + 2 < C.length || k < n); k++) pts.push(spline([C[i - 1] ?? pts[out - 14], C[i], C[i + 1], C[i + 2] ?? pts[14]], 1 + k / n)) }
  // OSM's corners rounded off: a running mean over a few metres, twice.
  let q = pts
  const N = q.length, mean = (v: V3[], w: number) => v.map((_, i) => { let s: V3 = [0, 0, 0]; for (let k = -w; k <= w; k++) s = add(s, v[(i + k + N) % N]); return mul(s, 1 / (2 * w + 1)) })
  for (let k = 0; k < 3; k++) q = mean(q, 8)
  let s = 0
  const T = q.map((_, i) => unit(sub(q[(i + 1) % N], q[(i - 1 + N) % N]))), S = q.map((p, i) => (i ? (s += Math.hypot(...sub(p, q[i - 1]))) : 0))
  const v2 = q.map((p) => Math.max(60, 26.5 ** 2 - 19.62 * (p[2] - 0.3) * 1.04))
  let roll = q.map((_, i) => { const a = T[(i - 5 + N) % N], b = T[(i + 5) % N], turn = Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]) / Math.hypot(...sub(q[(i + 5) % N], q[(i - 5 + N) % N])); return Math.max(-1.02, Math.min(1.02, Math.atan((v2[i] * turn) / 9.81) * 0.86)) })
  for (let k = 0; k < 3; k++) roll = roll.map((_, i) => { let m = 0; for (let j = -8; j <= 8; j++) m += roll[(i + j + N) % N]; return m / 17 })
  return { out, F: q.map((p, i) => { const t = T[i], l0 = unit(cross([0, 0, 1], t)), u0 = cross(t, l0), up = add(mul(u0, Math.cos(roll[i])), mul(l0, Math.sin(roll[i]))); return { p, t, up, left: cross(up, t), s: S[i] } }) }
})()
export const F = LINE.F
/** Frames of the outdoor run that show: from the tunnel's mouth to the building's wall. */
const SEEN = F.slice(100, LINE.out + 6)

/** Sweeps a section (offset left, height over the rails) along frames, smooth round the section where `round`. */
function sweep(p: Part, G: TrackFrame[], sec: P2[], turn: number, long: number, round = true) {
  const keep = [G[0]]
  for (const f of G) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > long || dot(f.t, l.t) < Math.cos(turn) || dot(f.up, l.up) < Math.cos(turn * 1.4)) keep.push(f) }
  if (keep[keep.length - 1] !== G[G.length - 1]) keep.push(G[G.length - 1])
  const c = mul(sec.reduce((s, q): V3 => [s[0] + q[0], s[1] + q[1], 0], [0, 0, 0] as V3), 1 / sec.length), at = (f: TrackFrame, [l, u]: P2): V3 => add(f.p, add(mul(f.left, l), mul(f.up, u))), way = (f: TrackFrame, l: number, u: number) => unit(add(mul(f.left, l), mul(f.up, u)))
  for (let i = 0; i + 1 < keep.length; i++) sec.forEach((a, k) => {
    const b = sec[(k + 1) % sec.length], A = keep[i], B = keep[i + 1], m: P2 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1]], e: P2 = [b[1] - a[1], a[0] - b[0]], g = e[0] * m[0] + e[1] * m[1] < 0 ? -1 : 1
    const n = (f: TrackFrame, q: P2) => (round ? way(f, q[0] - c[0], q[1] - c[1]) : way(f, e[0] * g, e[1] * g))
    quad(p, [at(A, a), at(A, b), at(B, b), at(B, a)], [n(A, a), n(A, b), n(B, b), n(B, a)])
  })
}
const circle = (x: number, y: number, r: number, n: number): P2[] => Array.from({ length: n }, (_, k) => [x + r * Math.cos((2 * Math.PI * k) / n), y + r * Math.sin((2 * Math.PI * k) / n)])
const GAUGE = 1.1, SPINE = 0.98
function track(P: Paints, fine: boolean) {
  if (!fine) { sweep(P.steel, SEEN, [[0.72, 0], [-0.72, 0], [-0.6, -0.35], [-0.4, -1.3], [0.4, -1.3], [0.6, -0.35]], 0.2, 12, false); return }
  for (const g of [1, -1]) sweep(P.steel, SEEN, circle((g * GAUGE) / 2, -0.08, 0.085, 6), 0.09, 5)
  sweep(P.steel, SEEN, circle(0, -SPINE, 0.37, 10), 0.09, 5)
  for (let i = 1; i < SEEN.length; i += 2) {
    const f = SEEN[i], at = (l: number, u: number, t: number) => add(f.p, add(add(mul(f.left, l), mul(f.up, u)), mul(f.t, t)))
    for (const g of [1, -1]) {
      const T: P2[] = [[(g * GAUGE) / 2, -0.12], [(g * GAUGE) / 2, -0.26], [g * 0.2, -0.78], [0, -0.62], [0, -0.42]]
      for (const s of [1, -1]) poly(P.steel, T.map(([l, u]) => at(l, u, s * 0.06)), mul(f.t, s))
      poly(P.steel, [at(T[0][0], T[0][1], 0.06), at(T[0][0], T[0][1], -0.06), at(0, -0.42, -0.06), at(0, -0.42, 0.06)], f.up)
    }
  }
  // Bolted flanges where two lengths of spine meet.
  for (let i = 14; i < SEEN.length; i += 24) { const f = SEEN[i], c = add(f.p, mul(f.up, -SPINE)); tube(P.steel, [add(c, mul(f.t, -0.12)), add(c, mul(f.t, 0.12))], [0.47, 0.47], 10, 'both') }
}
/** Supports: metres along PLAN, and how far the raking leg's foot stands from the upright, along the ride and to its left. */
const BENTS: [number, number, number][] = [[80, 0, 0], [90, 1.2, 0], [101, 0, -3.4], [111, 0, -4], [121, 0, -4.2], [131, 0, -4], [141, 0, -3.8], [152, 0, -3.4], [164, 0, 3], [177, 0, 2.8], [191, 0, 2.6], [205, 0, 2.6], [220, 0, 2.4]]
function supports(P: Paints, fine: boolean) {
  for (const [s, a, l] of BENTS) {
    const f = F.slice(0, LINE.out).reduce((b, q) => (Math.abs(q.s - s) < Math.abs(b.s - s) ? q : b)), top = add(f.p, mul(f.up, -SPINE - 0.3)), t = unit([f.t[0], f.t[1], 0]), left: V3 = [-t[1], t[0], 0]
    // The upright stands where the spine's keel is, a little outside of a banked curve.
    const foot: V3 = [top[0], top[1], -LIFT], head = add(top, [0, 0, 0.1]), r = fine ? 0.4 : 0.45, sides = fine ? 10 : 5
    const legs: V3[][] = [[foot, head]]
    if (a || l) legs.push([add(foot, add(mul(t, a), mul(left, l))), add(head, [0, 0, -0.7])])
    for (const q of legs) {
      tube(P.steel, q, [r, r * 0.9], sides)
      if (fine) for (const k of [0.3, 0.62]) { const d = unit(sub(q[1], q[0])), c = add(q[0], mul(sub(q[1], q[0]), k)); tube(P.steel, [c, add(c, mul(d, 0.24))], [r * 1.28, r * 1.28], 10, 'both') }
    }
    if (fine) slab(P.steel, add(f.p, mul(f.up, -SPINE - 0.42)), mul(f.t, 0.45), mul(f.left, 0.34), mul(f.up, 0.12))
  }
}

// ------------------------------------------------------------ the building ----
type Skin = 'panel' | 'grey' | 'navy'
/** Blocks of the show building: outline counter-clockwise, height, and what its walls are clad in. */
const MAIN: P2[] = [[-20.5, 27], [5, -23], [57.3, 2.5], [32.3, 53.2]]
const LEDGE: P2[] = [[5, -23], [8.5, -30.5], [60.5, -4.5], [57.3, 2.5]]
const LOBBY: P2[] = [[5, -23], [6.4, -33.5], [9.5, -37.5], [20, -41], [28.5, -42.6], [35.5, -35.5], [35, -28], [33.4, -18.4], [8.5, -30.5]]
const BLOCKS: { ring: P2[]; z: number; wall: Skin; units?: [number, number, number, number, number][] }[] = [
  { ring: LEDGE, z: 28.2, wall: 'panel' },
  { ring: [[57.3, 2.5], [60.5, -4.5], [76, 32.5], [62.3, 59.7], [54.8, 56.2], [51.3, 62], [32.3, 53.2]], z: 14.2, wall: 'navy', units: [[48, 53, 9, 2.6, 2], [49, 47.5, 9, 2.6, 2], [64, 52, 3, 6, 2]] },
  { ring: [[57.3, 2.5], [60.5, -4.5], [62.5, -9.8], [91, 3.4], [76, 32.5], [53.6, 21.6]], z: 18.6, wall: 'navy', units: [[74, 14, 6, 2.4, 1.8], [66, 0, 2.6, 5, 1.8]] },
  { ring: [[62.3, 59.7], [76, 32.5], [90.5, 3.2], [101.4, 7], [80.7, 47.8], [76.6, 45.6], [68.2, 62.4]], z: 10.4, wall: 'navy' },
  { ring: [[90.5, 3.2], [88.2, -4], [92.6, -19.7], [101.2, -15.5], [105.9, -2.1], [101.4, 7]], z: 9, wall: 'navy' },
  { ring: [[62.5, -9.8], [57.2, -12.2], [59.6, -33.4], [71.7, -30.7], [92.6, -19.7], [88.2, -4], [91, 3.4]], z: 8.4, wall: 'navy', units: [[67, -17, 6, 5, 2.2], [77, -14, 5, 7, 2.6], [86, -10, 4, 9, 2.6]] },
  { ring: [[33.4, -18.4], [35, -28], [35.5, -35.5], [40.9, -41.2], [49.2, -38], [59.6, -33.4], [57.2, -12.2], [60.5, -4.5]], z: 10.6, wall: 'panel', units: [[45, -31.5, 9, 4, 2], [51, -24, 7, 2, 1.6]] },
  { ring: [[-20.5, 27], [32.3, 53.2], [28, 60.2], [-16.2, 37.9]], z: 6.8, wall: 'navy', units: [[-6, 38, 9, 2, 1.6], [16, 49.5, 5, 2, 1.6]] },
  { ring: [[32.3, 53.2], [51.3, 62], [54.8, 56.2], [62.3, 59.7], [55, 73.4], [28, 60.2]], z: 9, wall: 'navy' },
]
/** The bands of the two walls the park sees, from the west corner: where each ends along the wall, and its cladding. */
const WEST: [number, Skin][] = [[0.17, 'panel'], [0.62, 'grey'], [0.86, 'panel'], [1, 'grey']], NORTH: [number, Skin][] = [[0.17, 'panel'], [0.27, 'grey'], [0.4, 'panel'], [0.5, 'grey'], [0.63, 'panel'], [1, 'navy']]
const H = 25.8
function building(P: Paints, fine: boolean) {
  const area = (r: P2[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0), ccw = (r: P2[]) => (area(r) > 0 ? r : [...r].reverse())
  const wall = (p: Part, a: P2, b: P2, z: number, z0 = -LIFT) => poly(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z], [a[0], a[1], z]], [b[1] - a[1], a[0] - b[0], 0])
  const roof = (r: P2[], z: number) => {
    const q = ccw(r), rim = fine ? 0.9 : 0
    for (const [a, b, c] of triangulate(q as XY[])) P.concrete.tri([...q[a], z - rim] as V3, [...q[b], z - rim] as V3, [...q[c], z - rim] as V3)
    if (!fine) return
    // A parapet with a thickness and a back.
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: P2 = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], w = 0.45, d: P2 = [(b[0] - a[0]) / L * w, (b[1] - a[1]) / L * w]
      const c: P2 = [a[0] + n[0] * w + d[0], a[1] + n[1] * w + d[1]], e: P2 = [b[0] + n[0] * w - d[0], b[1] + n[1] * w - d[1]]
      poly(P.panel, [[...a, z], [...b, z], [...e, z], [...c, z]] as V3[], [0, 0, 1]); poly(P.panel, [[...c, z], [...e, z], [...e, z - rim], [...c, z - rim]] as V3[], [n[0], n[1], 0])
    })
  }
  // The main hall, clad in upright bands of white, grey and navy on the sides the park sees.
  const banded = (a: P2, b: P2, bands: [number, Skin][]) => { let u = 0; for (const [v, s] of bands) { const at = (k: number): P2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; const [x, y] = [at(u), at(v)]; const p = P[s], n: V3 = area(MAIN) > 0 ? [b[1] - a[1], a[0] - b[0], 0] : [a[1] - b[1], b[0] - a[0], 0], m = dot(n, [(a[0] + b[0]) / 2 - 18, (a[1] + b[1]) / 2 - 15, 0]) < 0 ? mul(n, -1) : n; poly(p, [[...x, -LIFT], [...y, -LIFT], [...y, H], [...x, H]] as V3[], m); u = v } }
  banded(MAIN[0], MAIN[1], WEST); banded(MAIN[0], MAIN[3], NORTH); banded(MAIN[2], MAIN[3], [[1, 'navy']]); roof(MAIN, H)
  for (const { ring, z, wall: w, units } of BLOCKS) {
    const q = ccw(ring)
    q.forEach((a, i) => wall(P[w], a, q[(i + 1) % q.length], z)); roof(ring, z)
    if (fine) for (const [x, y, dx, dy, h] of units ?? []) { const c = Math.cos(0.47), s = Math.sin(0.47); slab(P.grey, [x, y, z - 0.9 + h / 2], [(c * dx) / 2, (s * dx) / 2, 0], [(-s * dy) / 2, (c * dy) / 2, 0], [0, 0, h / 2], 'd') }
  }
  if (fine) for (const [x, y] of [[-3, 22], [16, 32], [34, 41], [6, -2], [24, 7], [43, 17]]) slab(P.grey, [x, y, H - 0.2], [1.1, 0.55, 0], [-1.2, 2.4, 0], [0, 0, 0.8], 'd')
  // The lobby under the east arch, with the way back in for the trains.
  openWalls(P.panel, P.navy, ccw(LOBBY), -LIFT, 10.6, F.slice(LINE.out - 40, LINE.out + 14), { half: 1.7, under: 1.7, over: 2.5 }); roof(LOBBY, 10.6)
}

/** The raised walk the guests cross under the canopy: the way in along the west, the arm to the building, and the plaza over the launch. */
const WALKS: P2[][] = [
  [[-83.6, -5], [-89.6, -11.3], [-94.1, -16.3], [-96.8, -23.2], [-98.1, -33.6], [-95.9, -43.6], [-90.4, -58.5], [-85.9, -61.6], [-79.9, -64.6], [-84.6, -51], [-88.4, -42.6], [-90.5, -35.9], [-90.3, -26.1], [-87.5, -20.6], [-84.9, -19.9], [-80.2, -26.6], [-69.4, -26.7], [-74.5, -16.7], [-62.4, -17.4], [-59.7, -10.6], [-61.2, -8], [-66.3, -8.2], [-70.8, -6.8], [-76.5, -4.7], [-81.3, -2.9]],
  [[-62.4, -17.4], [-49.8, -22.7], [-34.9, -31], [-16.3, -37.5], [-6, -39.5], [6.4, -33.4], [5.2, -27.5], [0.8, -31.5], [-12, -31.6], [-24, -28.7], [-35.1, -24], [-45, -17.5], [-59.7, -10.6]],
  [[-80.2, -26.6], [-78.7, -30], [-75.6, -34.2], [-72.2, -38], [-66.8, -41.9], [-62.9, -44.1], [-51.2, -47.4], [-34, -47.4], [-32.3, -53.4], [-14.6, -53.8], [-5.9, -53], [3, -51.3], [14, -48], [20, -41], [9.5, -37.5], [6.4, -33.4], [-6, -39.5], [-28, -43.6], [-45.8, -41.3], [-54.1, -38.7], [-61.7, -34.1], [-68.3, -28.3], [-69.4, -26.7]],
]
/** Railings: runs along the walks' open edges. */
const RAILS: P2[][] = [
  [[-94.1, -16.3], [-96.8, -23.2], [-98.1, -33.6], [-95.9, -43.6], [-90.4, -58.5], [-85.9, -61.6]], [[-79.9, -64.6], [-84.6, -51], [-88.4, -42.6], [-90.5, -35.9], [-90.3, -26.1], [-87.5, -20.6], [-84.9, -19.9], [-80.2, -26.6], [-78.7, -30], [-75.6, -34.2], [-72.2, -38], [-66.8, -41.9], [-62.9, -44.1], [-51.2, -47.4], [-34, -47.4], [-32.3, -53.4], [-14.6, -53.8], [-5.9, -53], [3, -51.3], [14, -48]],
  [[-69.4, -26.7], [-74.5, -16.7], [-62.4, -17.4], [-49.8, -22.7], [-34.9, -31], [-16.3, -37.5], [-6, -39.5], [-28, -43.6], [-45.8, -41.3], [-54.1, -38.7], [-61.7, -34.1], [-68.3, -28.3], [-69.4, -26.7]], [[0.8, -33], [-12, -31.6], [-24, -28.7], [-35.1, -24], [-45, -17.5], [-59.7, -10.6]],
]
function walks(P: Paints, fine: boolean) {
  for (const [w, ring] of WALKS.entries()) {
    const r = ring.reduce((s, a, i) => { const b = ring[(i + 1) % ring.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0 ? ring : [...ring].reverse()
    openWalls(P.concrete, P.navy, r, w ? -LIFT : 0, DECK, F.slice(70, 180), { half: 1.6, under: 1.75, over: 2.5 })
    for (const [a, b, c] of triangulate(r as XY[])) P.concrete.tri([...r[a], DECK] as V3, [...r[b], DECK] as V3, [...r[c], DECK] as V3)
  }
  if (!fine) return
  for (const run of RAILS) for (let i = 0; i + 1 < run.length; i++) {
    const [a, b] = [run[i], run[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 2.4)), at = (u: number, z: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, DECK + z], d = unit(sub(at(1, 0), at(0, 0))), m: V3 = [-d[1], d[0], 0]
    for (const z of [0.55, 1.1]) poly(P.steel, [at(0, z), at(1, z), at(1, z + 0.09), at(0, z + 0.09)], m, true)
    // Every other post carries an upright strip of white light, as the photos of the walk by night show.
    for (let k = 0; k < n; k++) { const c = at(k / n, 0), w = mul(d, 0.09); poly(k % 2 ? P.light : P.steel, [sub(c, w), add(c, w), add(add(c, w), [0, 0, 1.1]), add(sub(c, w), [0, 0, 1.1])], m, true) }
  }
}

// ---------------------------------------------------------------- the sign ----
// The letters of the ride's logo, in its own units, x to the right and y down.
const LETTERS: P2[][] = [
  [[65.3, 10.6], [64.7, 12.7], [60.3, 29.4], [62.1, 31.2], [87.8, 31.2], [90.6, 29.2], [95, 12.7], [95.5, 10.6]],
  [[122.9, 10.5], [116.4, 11.3], [110.2, 13.5], [104.7, 17], [99.9, 21.5], [96.2, 27], [93.7, 33.2], [80.2, 84.1], [79.6, 86.3], [99.1, 86.3], [102, 83.6], [115.1, 34.2], [118.7, 31.4], [224.6, 31.4], [224.6, 25.7], [223.1, 20.7], [220.3, 16.5], [216.4, 13.3], [211.5, 11.3], [205.8, 10.5]],
  [[142, 37.9], [141.3, 40.4], [129.7, 84.1], [129.1, 86.4], [148.5, 86.4], [151.6, 83.7], [163, 40.3], [163.7, 37.9]],
  [[167.7, 38], [167.1, 40.3], [163.5, 53.8], [185.6, 86.4], [209.5, 86.4], [210.5, 82.6], [193, 58.9], [199.8, 58.1], [205.7, 56.1], [211.2, 52.9], [216, 48.7], [220, 43.7], [222.9, 38]],
  [[392.9, 10.5], [392.1, 13.4], [384.5, 42.1], [368.9, 42.1], [366.4, 44], [363.5, 55.1], [382.9, 86.4], [391.8, 86.4], [394.7, 84.2], [413.5, 13.1], [414.2, 10.5]],
  [[334.3, 10.6], [333.7, 12.9], [314.9, 83.9], [314.2, 86.4], [333.1, 86.4], [336.3, 83.6], [343.9, 55], [359.5, 55], [362, 53.1], [364.9, 42], [345.6, 10.6]],
]
const FACES: P2[][] = [
  [[68.1, 14], [90.6, 14], [86.9, 27.8], [64.5, 27.8]],
  [[121.9, 14], [204.9, 14.1], [211.1, 15.1], [216.1, 17.9], [219.6, 22.3], [221.1, 27.9], [119.3, 27.9], [114.5, 29.8], [111.5, 34.1], [98.6, 82.8], [84.3, 82.8], [97.6, 33], [99.6, 27.8], [102.8, 23.3], [106.7, 19.5], [111.4, 16.5], [116.5, 14.7]],
  [[144.9, 41.4], [159.1, 41.4], [148.1, 82.8], [133.9, 82.8]],
  [[217.6, 41.3], [214, 46.1], [209.7, 50], [204.8, 53], [199.5, 54.8], [194, 55.4], [185.6, 55.4], [205.5, 82.8], [188.3, 82.8], [167.3, 53.3], [170.4, 41.3]],
  [[395.5, 13.9], [409.6, 13.9], [391.4, 82.9], [385.2, 82.9], [366.9, 53.9], [369.2, 45.3], [387.1, 45.3]],
  [[337.1, 13.9], [343.3, 13.9], [361.4, 43.1], [359.1, 51.8], [341.3, 51.8], [333.1, 82.6], [318.9, 82.6]],
]
const WORDS: P2[][] = [
  [[16.2, 126.3], [16.2, 130.4], [0, 130.4], [0, 114.1], [5, 114.1], [5, 126.3]],
  [[35.1, 130.4], [35.1, 114.1], [40, 114.1], [40, 130.4]],
  [[81.3, 121.2], [81.3, 124.6], [80.3, 129.1], [76.3, 130.5], [73.7, 130.6], [70.7, 130.5], [68.2, 130.5], [63.7, 130.1], [61.1, 128.5], [60.1, 124.5], [60.1, 122.5], [61.2, 115.9], [66.8, 114], [70.5, 114], [75.2, 114], [79.8, 115.1], [81.3, 119.4], [76.4, 119.7], [75.6, 118.1], [73.5, 117.9], [67.8, 117.8], [65.5, 118.7], [65.1, 121.6], [65.5, 125.6], [66.9, 126.5], [69.3, 126.7], [73.8, 126.7], [75.7, 126.3], [76.5, 124.7], [70.2, 124.3], [70.2, 121.2]],
  [[121.3, 114.1], [121.3, 130.4], [116.3, 130.4], [116.3, 124.1], [105, 124.1], [105, 130.4], [100.1, 130.4], [100.1, 114.1], [105, 114.1], [105, 120.1], [116.3, 120.1], [116.3, 114.1]],
  [[145.6, 130.4], [145.6, 118.2], [138.3, 118.2], [138.3, 114.1], [157.8, 114.1], [157.8, 118.2], [150.5, 118.2], [150.5, 130.4]],
  [[194.4, 124.9], [193.1, 129.4], [188.3, 130.5], [184.5, 130.6], [181.4, 130.5], [175.1, 129.2], [173.7, 125.2], [173.6, 121.8], [174.7, 116], [179.5, 114.1], [184.2, 114], [187.5, 114], [190.7, 114.2], [193.4, 115.9], [194.2, 119.8], [189.4, 119.8], [188.8, 118.4], [187.1, 118], [184.3, 117.9], [181.8, 118], [179.1, 118.8], [178.6, 122.2], [179.2, 125.7], [182.3, 126.5], [184.2, 126.6], [186.8, 126.6], [188.9, 126.1], [189.5, 124.2]],
  [[232.3, 114.1], [223.2, 124.7], [223.2, 130.4], [218.2, 130.4], [218.2, 124.7], [208.9, 114.1], [215.1, 114.1], [220.7, 120.8], [226.1, 114.1]],
  [[266.7, 124.9], [265.5, 129.4], [260.6, 130.5], [256.9, 130.6], [253.8, 130.5], [247.5, 129.2], [246.1, 125.2], [245.9, 121.8], [247.1, 116], [251.9, 114.1], [256.5, 114], [259.9, 114], [263.1, 114.2], [265.7, 115.9], [266.5, 119.8], [261.7, 119.8], [261.2, 118.4], [259.4, 118], [256.7, 117.9], [254.2, 118], [251.4, 118.8], [250.9, 122.2], [251.5, 125.7], [254.6, 126.5], [256.6, 126.6], [259.1, 126.6], [261.2, 126.1], [261.9, 124.2]],
  [[301.5, 126.3], [301.5, 130.4], [285.3, 130.4], [285.3, 114.1], [290.3, 114.1], [290.3, 126.3]],
  [[336.9, 114.1], [336.9, 117.8], [323.7, 117.8], [323.7, 120.6], [336, 120.6], [336, 123.8], [323.7, 123.8], [323.7, 126.7], [336.9, 126.7], [336.9, 130.4], [318.8, 130.4], [318.8, 114.1]],
  [[391.5, 114.1], [395.7, 115.3], [396.9, 119.3], [396.8, 121.1], [396.3, 122.5], [395.5, 123.4], [393.4, 124.1], [395.9, 125], [396.7, 127.3], [396.7, 130.4], [391.7, 130.4], [391.5, 126.9], [389.5, 126.2], [381.3, 126.2], [381.3, 130.4], [376.3, 130.4], [376.3, 114.1]],
  [[389.4, 122.3], [391.5, 121.8], [391.9, 120], [391.1, 118.3], [389.5, 118.1], [381.3, 118.1], [381.3, 122.3]],
  [[434.4, 123.4], [432.4, 129.4], [426.2, 130.6], [422.2, 130.6], [417.3, 130.2], [414.5, 128.5], [413.5, 124.1], [413.5, 114.1], [418.4, 114.1], [418.4, 122.7], [419, 125.8], [421.9, 126.6], [424.2, 126.6], [426.2, 126.6], [428.8, 125.9], [429.4, 123.4], [429.4, 114.1], [434.4, 114.1]],
  [[466, 130.4], [456.1, 118.2], [456.1, 130.4], [451.5, 130.4], [451.5, 114.1], [459.4, 114.1], [469.2, 126.3], [469.2, 114.1], [473.8, 114.1], [473.8, 130.4]],
  [[362.4, 107.2], [366.1, 103.9], [356.2, 135.8], [352.5, 139.3]],
  [[360.2, 109.2], [356.5, 112.5], [349, 136.9], [350.3, 141.1]],
]
/** The sign in its planter on the way in; it faces the guests who come from the south. */
function sign(P: Paints, fine: boolean) {
  const o: V3 = [-89, -89.2, 3.2], back: V3 = unit([0.25, 0.97, 0]), right: V3 = [back[1], -back[0], 0], S = (u: number, v: number, w: number): V3 => add(o, add(add(mul(right, u), mul(back, v)), [0, 0, w]))
  // The planter: a pointed oval of concrete, broad at the front.
  const oval: P2[] = [[-2.2, -0.4], [-1.9, -1.4], [-1, -2], [0, -2.15], [1, -2], [1.9, -1.4], [2.2, -0.4], [1.9, 2.4], [1.2, 5.4], [0.5, 6.7], [-0.5, 6.7], [-1.2, 5.4], [-1.9, 2.4]], Z = [-1.2, 0.35, 0.95], W = [1, 1, 0.86]
  oval.forEach((a, i) => { const b = oval[(i + 1) % oval.length], q = (c: P2, k: number) => S(c[0] * W[k], c[1] * W[k], Z[k]), n = sub(S((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 2, 0), S(0, 0, 0)); for (const k of [0, 1]) poly(P.concrete, [q(a, k), q(b, k), q(b, k + 1), q(a, k + 1)], add(n, [0, 0, k * 2])) })
  for (let i = 1; i + 1 < oval.length; i++) poly(P.green, [oval[0], oval[i], oval[i + 1]].map(([u, v]) => S(u * 0.86, v * 0.86, fine ? 0.7 : 0.95)), [0, 0, 1])
  if (fine) oval.forEach((a, i) => { const b = oval[(i + 1) % oval.length]; poly(P.concrete, [S(a[0] * 0.86, a[1] * 0.86, 0.95), S(b[0] * 0.86, b[1] * 0.86, 0.95), S(b[0] * 0.86, b[1] * 0.86, 0.7), S(a[0] * 0.86, a[1] * 0.86, 0.7)], [-(a[0] + b[0]), -(a[1] + b[1]), 0].reduce((s, x, k) => add(s, mul([right, back, [0, 0, 1] as V3][k], x)), [0, 0, 0] as V3)) })
  // The sign itself, a little smaller than its planter is broad.
  const T = (u: number, v: number, w: number) => S(u * 0.88, v * 0.88, 0.11 + w * 0.88)
  // The black case, narrowing downwards.
  const case_: [number, number, number][] = [[1.62, 0.3, 1.8], [1.62, 0.3, 1.47], [1.5, 0.3, 1.37], [1.05, 0.22, 0.95]]
  for (let k = 0; k + 1 < case_.length; k++) for (const [u0, v0, u1, v1, n] of [[-1, -1, 1, -1, [0, -1]], [1, -1, 1, 1, [1, 0]], [1, 1, -1, 1, [0, 1]], [-1, 1, -1, -1, [-1, 0]]] as [number, number, number, number, P2][]) { const q = (u: number, v: number, c: [number, number, number]) => T(u * c[0], v * c[1], c[2]); poly(P.black, [q(u0, v0, case_[k + 1]), q(u1, v1, case_[k + 1]), q(u1, v1, case_[k]), q(u0, v0, case_[k])], add(add(mul(right, n[0]), mul(back, n[1])), [0, 0, k ? -0.4 : 0])) }
  poly(P.black, [T(-1.62, -0.3, 1.8), T(1.62, -0.3, 1.8), T(1.62, 0.3, 1.8), T(-1.62, 0.3, 1.8)], [0, 0, 1]); slab(P.black, T(0, 0, 0.75), mul(right, 0.28), mul(back, 0.2), [0, 0, 0.25], 'dD')
  // The letters: blue bodies 0.25 m deep on short posts, their faces outlined in white tube that is lit at night.
  const k = 3.3 / 354, at = (x: number, y: number, v: number) => T((x - 237) * k, v, 1.93 + (96 - y) * k), front = mul(back, -1)
  const solid = (p: Part, q: P2[], v0: number, v1: number) => {
    const r = q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0 ? q : [...q].reverse()
    for (const t of triangulate(r as XY[])) { const T = t.map((i) => r[i]); poly(p, T.map(([x, y]) => at(x, y, v0)), front); if (v1 > v0) poly(p, T.map(([x, y]) => at(x, y, v1)), back) }
    if (fine && v1 > v0) r.forEach((a, i) => { const b = r[(i + 1) % r.length], n = add(mul(right, b[1] - a[1]), [0, 0, b[0] - a[0]]); poly(p, [at(...a, v0), at(...b, v0), at(...b, v1), at(...a, v1)], n) })
  }
  for (const q of LETTERS) solid(P.blue, q, -0.14, 0.12)
  const ring = (p: Part, r0: number, r1: number, v: number, n: number, dir = front) => { for (let i = 0; i < n; i++) { const c = (r: number, j: number): P2 => [272 + r * Math.sin((2 * Math.PI * j) / n), 48 - r * Math.cos((2 * Math.PI * j) / n)]; poly(p, [at(...c(r0, i), v), at(...c(r1, i), v), at(...c(r1, i + 1), v), at(...c(r0, i + 1), v)], dir) } }
  const n = fine ? 28 : 14
  ring(P.blue, 22, 47, -0.14, n); ring(P.blue, 22, 47, 0.12, n, back)
  if (fine) for (const [r, s] of [[47, 1], [22, -1]]) for (let i = 0; i < n; i++) { const c = (j: number): P2 => [272 + r * Math.sin((2 * Math.PI * j) / n), 48 - r * Math.cos((2 * Math.PI * j) / n)], a = c(i), b = c(i + 1); poly(P.blue, [at(...a, -0.14), at(...b, -0.14), at(...b, 0.12), at(...a, 0.12)], mul(add(mul(right, (a[0] + b[0]) / 2 - 272), [0, 0, 48 - (a[1] + b[1]) / 2]), s)) }
  for (const r of fine ? [43.8, 34.5, 23.2] : [43, 24]) ring(P.light, r, r + (fine ? 2 : 3), -0.17, n)
  const w = fine ? 1.1 : 1.6
  for (const q of FACES) q.forEach((a, i) => { const b = q[(i + 1) % q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, e: P2 = [((b[0] - a[0]) / L) * w, ((b[1] - a[1]) / L) * w]; poly(P.light, [at(a[0] - e[0] - e[1], a[1] - e[1] + e[0], -0.17), at(b[0] + e[0] - e[1], b[1] + e[1] + e[0], -0.17), at(b[0] + e[0] + e[1], b[1] + e[1] - e[0], -0.17), at(a[0] - e[0] + e[1], a[1] - e[1] - e[0], -0.17)], front) })
  if (!fine) { poly(P.light, [T(-1.5, -0.33, 1.57), T(1.5, -0.33, 1.57), T(1.5, -0.33, 1.7), T(-1.5, -0.33, 1.7)], front); return }
  for (const u of [-1.35, -0.35, 0.55, 1.35]) slab(P.black, T(u, 0, 1.9), mul(right, 0.045), mul(back, 0.045), [0, 0, 0.12], 'dD')
  // LIGHTCYCLE // RUN across the case, cut from the logo; the R's counter is laid back in black.
  const g = 3.1 / 474, put = (p: Part, c: P2[], v: number) => { const q = c.map(([x, y], i): P2 => [x + ((i * 7) % 5) * 0.012, y + ((i * 3) % 7) * 0.012]), r = q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0 ? q : [...q].reverse(); for (const t of triangulate(r as XY[])) poly(p, t.map((i) => T((r[i][0] - 237) * g, v, 1.635 - (r[i][1] - 122) * g)), front) }
  WORDS.forEach((q, i) => put(i === 11 ? P.black : P.light, q, i === 11 ? -0.33 : -0.32))
}

// --------------------------------------------------------------- the train ----
/** One pair of lightcycles side by side on their chassis: hubless wheels ringed with light, a hood, the rider's back pad and a tail. */
function cars(): CarParts[] {
  const black = new Part(), cyan = new Part(), steel = new Part(), box = (p: Part, x: number, y: number, z: number, a: number, b: number, c: number, skip = '') => slab(p, [x, y, z], [a, 0, 0], [0, b, 0], [0, 0, c], skip)
  box(black, 0, 0, 0.3, 1.45, 0.62, 0.12)
  for (const x of [-0.95, 0.95]) for (const s of [1, -1]) { box(steel, x, s * 0.62, 0, 0.24, 0.1, 0.18); }
  for (const s of [1, -1]) {
    const y = s * 0.52
    for (const x of [-0.98, 0.98]) {
      const n = 14, c = (r: number, k: number, v: number): V3 => [x + r * Math.cos((2 * Math.PI * k) / n), y + v, 0.88 + r * Math.sin((2 * Math.PI * k) / n)]
      for (let k = 0; k < n; k++) {
        const m = c(1, k + 0.5, 0), o: V3 = [m[0] - x, 0, m[2] - 0.88]
        poly(black, [c(0.46, k, -0.2), c(0.46, k + 1, -0.2), c(0.46, k + 1, 0.2), c(0.46, k, 0.2)], o)
        for (const g of [1, -1]) { poly(black, [c(0, k, g * 0.14), c(0.46, k, g * 0.2), c(0.46, k + 1, g * 0.2)], [0, g, 0]); poly(cyan, [c(0.3, k, g * 0.215), c(0.41, k, g * 0.215), c(0.41, k + 1, g * 0.215), c(0.3, k + 1, g * 0.215)], [0, g, 0]) }
      }
    }
    // The body from hood to tail, as a few sloped slabs, with the bright line that steps down to the footrest.
    const prof: P2[] = [[1.42, 0.95], [1.15, 1.32], [0.62, 1.42], [0.45, 1.12], [-0.25, 1.02], [-0.42, 1.5], [-0.62, 1.52], [-1.05, 1.36], [-1.45, 1.06], [-1.2, 0.72], [-0.5, 0.5], [0.5, 0.5], [1.2, 0.72]], w = 0.17
    const r = prof
    for (const g of [1, -1]) for (const t of triangulate(r as XY[])) poly(black, t.map((i): V3 => [r[i][0], y + g * w, r[i][1]]), [0, g, 0])
    prof.forEach((a, i) => { const b = prof[(i + 1) % prof.length]; poly(black, [[a[0], y - w, a[1]], [b[0], y - w, b[1]], [b[0], y + w, b[1]], [a[0], y + w, a[1]]], [-(b[1] - a[1]), 0, b[0] - a[0]].map((v) => -v) as V3) })
    for (const g of [1, -1]) for (const [a, b] of [[[0.5, 1], [0.32, 0.64]], [[0.32, 0.64], [-0.3, 0.62]], [[-0.3, 0.62], [-0.5, 0.86]]] as [P2, P2][]) { const d = unit([b[0] - a[0], 0, b[1] - a[1]]), n: V3 = [-d[2] * 0.03, 0, d[0] * 0.03], v = y + g * (w + 0.015); poly(cyan, [[a[0] + n[0], v, a[1] + n[2]], [b[0] + n[0], v, b[1] + n[2]], [b[0] - n[0], v, b[1] - n[2]], [a[0] - n[0], v, a[1] - n[2]]], [0, g, 0]) }
    // The round light on the back pad.
    { const q = (a: number): V3 => [-0.56 + 0.1 * Math.cos(a), y + 0.1 * Math.sin(a), 1.535]; poly(cyan, [0, 1, 2, 3, 4, 5].map((k) => q((k * Math.PI) / 3)), [0, 0, 1]) }
    box(steel, 0.5, y, 1.3, 0.05, 0.24, 0.03)
  }
  const car: CarParts = [{ part: black, material: COLOUR.black }, { part: cyan, material: COLOUR.cyan }, { part: steel, material: COLOUR.steel }]
  return Array.from({ length: 7 }, () => car)
}

// ---------------------------------------------------------------- colours ----
const COLOUR = {
  canopy: finish('tron-canopy', 0xeff1f2, 0.6), fascia: finish('tron-fascia', 0xdcdcd7), panel: finish('tron-panel', 0xdfe2e4), grey: finish('tron-panel-grey', 0xa3a9ad), navy: finish('tron-panel-navy', 0x47597b), steel: finish('tron-steel', 0x858d94),
  concrete: finish('tron-concrete', 0xc6c8c6), blue: finish('tron-sign-blue', 0x3a4da6), black: finish('tron-black', 0x33373d, 0.45), glow: finish('neon-tron-canopy', 0xb7c8ea), light: finish('neon-tron-tube', 0xe6f3f8), cyan: finish('neon-tron-cycle', 0x4fd0e0),
}
type Paints = Record<keyof typeof COLOUR | 'seam' | 'green', Part>
function build(fine: boolean) {
  const p = Object.fromEntries(Object.keys(COLOUR).map((k) => [k, new Part()])) as Record<keyof typeof COLOUR, Part>
  // The low model has six colours: the pale ones are one, and what is dark is navy.
  const P: Paints = fine ? { ...p, seam: p.glow, green: p.steel } : { ...p, panel: p.fascia, concrete: p.fascia, grey: p.steel, blue: p.navy, black: p.navy, seam: p.glow, green: p.steel }
  const count = () => Object.values(p).reduce((s, q) => s + q.triangles, 0), log: string[] = [], step = (name: string, f: () => void) => { const n = count(); f(); log.push(`${name} ${count() - n}`) }
  step('canopy', () => canopy(P, fine)); step('feet', () => feet(P, fine)); step('track', () => track(P, fine)); step('supports', () => supports(P, fine)); step('building', () => building(P, fine)); step('walks', () => walks(P, fine)); step('sign', () => sign(P, fine))
  for (const q of Object.values(p)) for (let i = 1; i < q.pos.length; i += 3) q.pos[i] = Math.max(0, q.pos[i] + LIFT)
  console.log(log.join(', '))
  return (Object.keys(COLOUR) as (keyof typeof COLOUR)[]).filter((k) => p[k].triangles || (fine && k === 'cyan')).map((k) => ({ part: p[k], material: COLOUR[k] as MaterialSpec }))
}

if (import.meta.main) {
  const name = 'TRON Lightcycle / Run', total = F[F.length - 1].s, places = F as Place[]
  if (process.env.REPORT) {
    const G = F.slice(0, LINE.out), top = G.reduce((a, b) => (b.p[2] > a.p[2] ? b : a)); let kink = 0
    for (let i = 4; i + 4 < G.length; i++) kink = Math.max(kink, Math.acos(Math.min(1, dot(G[i - 1].t, G[i + 1].t))) - 0) 
    console.log(`outdoors ${G[G.length - 1].s.toFixed(0)} m, whole ${total.toFixed(0)} m; crest ${top.p[2].toFixed(1)} at ${top.s.toFixed(0)}; steepest bank ${Math.max(...G.map((f) => (Math.acos(f.up[2]) * 180) / Math.PI)).toFixed(0)}; sharpest metre ${((kink * 180) / Math.PI).toFixed(1)} deg`)
  }
  for (const level of ['low', 'detail']) {
    if (process.argv[2] && process.argv[2] !== level) continue
    const fine = level !== 'low', parts = build(fine), triangles = parts.reduce((s, q) => s + q.part.triangles, 0)
    const run = fine ? train(places, cars(), { start: total - 72, lift: total - 40, crest: total - 39, brake: total - 150, creep: 3, chain: 3, losses: LOSSES, dwell: 8, drives: [{ from: total - 39, to: 50, speed: 26.5 }] }, { pitch: 3.35, base: 1.9, off: 0.05, twist: 1.5, raise: LIFT, name: 'lightcycles' }) : undefined
    if (run) console.log(run.report)
    const out = new URL(`../models/wdw-tron-lightcycle-run${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    const height = Math.max(...parts.map((q) => q.part.pos.reduce((m, v, i) => (i % 3 === 1 && v > m ? v : m), 0)))
    const glb = writeGlb(name, parts.filter((q) => q.part.triangles), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: Math.round(height * 10) / 10, triangles }, run ? { nodes: run.nodes, animation: run.animation } : {})
    await Bun.write(out, glb)
    console.log(`${level}: ${triangles} triangles, ${glb.length} bytes, ${height.toFixed(1)} m; ${parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', ')}`)
  }
}
