/**
 * Bobbahn (formerly Schweizer Bobbahn), Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-bobbahn.ts
 * Writes models/heidepark-bobbahn.glb and its .detail.glb.
 *
 * Mack bobsled coaster, 1993: the cars run free in a steel half-pipe between
 * two lifts and two block brakes on rails; the station is in a castle. All
 * geometry is this file's own, with small helpers from ./heidepark-krake.ts,
 * which must be merged with or before it,
 * and the gabled roof from ./heidepark-wildwasserbahn.ts.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at ANCHOR. Heights are written in m NHN; y = 0
 * is DATUM. The ground falls 14 m from the castle to the low circle.
 *
 * Ride order: castle, lift east, right turn, left circle, dip and rise to the
 * first brakes, left circle, third circle, tunnel under the castle court (not
 * drawn), second brakes, right-hand loop, low circle, timber-roofed run and a
 * tunnel under the plaza (roofs drawn, tunnel not), second lift to the castle.
 *
 * Sources
 * - OpenStreetMap (ODbL): castle way/129108246, gallery way/1422513560; track
 *   way/129229890, 129229896, 129229899, 129229908, 129229912, 129229917,
 *   129229925, 129229929, 129229934, 129229941, 129229943, 129229944,
 *   129229946, 503628094, 503628095, 503628097, 503628098, 671599134 to
 *   671599137. Tagged very_inaccurate, so used for the ride order only.
 *   Footbridge way/38151567; path way/38151564, which runs over the timber
 *   tunnel and along the bank, so nothing is drawn for it.
 * - LGLN (2017), DOM1 and DGM1, flown 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : plan and height of the trough
 *   every 4 m, castle ridge, eaves, lanterns, balconies, timber roofs, ground.
 * - LGLN (2026), DOP20 aerial, 2026-05-02, CC BY 4.0: plan, where trough
 *   changes to rails, roof shapes, today's white trough and red tiles.
 * - Published (de.wikipedia.org "Heide Park Resort"): 27 m high, 826 m long,
 *   53 km/h, 1993. Other lists give 990 m.
 *
 * Photos (Wikimedia Commons), older than today's state, for shape
 * - "Bobbahn HP 1.JPG", "Bobbahn HP 2.JPG", YanCoasterman, CC BY-SA 3.0, 2012:
 *   trough, ribs, pipes, ladder columns, brakes, from the castle side.
 * - "Schweizer Bobbahn Heidepark.jpg", Coaster J, CC BY-SA 3.0, 2005: the
 *   whole ride and the castle's south and west sides, from the south.
 * - "Heidepark, Soltau - panoramio.jpg", frankenwagen, CC BY 3.0, 2006: the
 *   castle's south and east sides, from across the lake.
 *
 * Measured: plan, trough and roof heights. Estimated: trough section (1.5 m
 * radius, outer wall 2 m in turns, from photos and the height model), column
 * places, window places, where the trough leaves the court's tunnel (the slope
 * hides it in the aerials; drawn 4 m south so the map's ground clears it), track where trees cover the second lift. Invented:
 * the castle's north side, which no open photo shows, and the turrets' exact
 * form there. Left out: flags, flower boxes on small windows, planting,
 * the court's paving and walls, the platform under the second lift, and
 * whatever the Transsilvanien retheme added, which no open photo shows.
 *
 * Clearance (estimated): The doorway where the return run enters the castle.
 *
 * The close-up model moves (STYLE.md, "Animation"): a train of seven bobs, two riders one behind
 * the other in each, runs the measured trough in a loop of about 155 s (166 to 170 s published),
 * empty. Between the lifts and the block brakes it runs free, at the speed the height gives, 47
 * km/h at most (53 published), and leans up the outer wall of each bend as that speed asks.
 * The stretches that are not drawn, two tunnels and the station, are joined by estimated curves
 * under the ground and in the castle. Frame 0 has it standing in the station, so out of sight.
 * The bobs' form is from "Bobbahn HP 2.JPG" and "Bobbahn HP 1.JPG" (2012), the pace of the lifts
 * from "Heidepark-bobbahn.webm", pedder63, CC BY 3.0, 2011. The gold train in those photos was
 * repainted for the Transsilvanien area; no open photo shows today's six, so the colour, the
 * bordeaux of train 1, is as heide-park-world.de lists it, and its shade is a guess.
 * For the bobs the close-up model differs from the low one: the castle has a doorway in
 * its north wall where the first lift leaves it (no open photo shows that wall), the sheds
 * and tunnels are open, all joined by dark passages, and the eaves of the timber roof
 * beside the second lift stand 0.3 m higher. Two posts of that roof stood in the trough
 * and are moved 0.6 and 1.25 m east in both models.
 */
import type { TrackFrame } from './coaster-kit'
import { ORIGIN, add, bore, catwalk, dot, mul, openWalls, poly, slab, terrain, toLonLat, tube, unit, walls, type P2 } from './heidepark-krake'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { train, type CarParts, type Place } from './coaster-train'
import { gable } from './heidepark-wildwasserbahn'
import { cutout } from './carowinds-fury-325'
import { PALETTE, finish, type Swatch } from './palette'

/** DGM1, m NHN, medians: rows south to north from y 165, columns west to east from x 90. */
const GROUND = {
  x0: 90, y0: 165, step: 5, base: 0,
  rows: [
    [73.8, 73.3, 72.8, 72.6, 72.5, 72.8, 72.9, 73.2, 73.5, 73.4, 73.5, 73.6, 73.5, 73.5, 73.4, 73.4, 73.3, 73.2, 73.0, 72.9],
    [73.7, 73.2, 72.6, 72.4, 72.5, 72.8, 73.1, 73.3, 73.3, 73.4, 73.4, 73.4, 73.4, 73.5, 73.4, 73.4, 73.4, 73.3, 73.1, 73.1],
    [73.8, 72.9, 72.5, 72.4, 72.5, 72.7, 73.3, 73.5, 73.4, 73.3, 73.3, 73.4, 73.4, 73.4, 73.3, 73.3, 73.4, 73.3, 73.1, 73.1],
    [73.5, 72.7, 72.6, 72.6, 72.6, 72.9, 74.4, 74.0, 73.7, 73.2, 73.2, 73.3, 73.3, 73.3, 73.3, 73.3, 73.3, 73.3, 73.2, 73.2],
    [73.6, 72.6, 72.5, 72.6, 72.6, 74.4, 74.8, 74.2, 74.3, 73.5, 73.3, 72.5, 72.3, 72.8, 73.3, 73.3, 73.0, 73.3, 73.3, 73.3],
    [73.5, 72.6, 72.5, 72.6, 74.2, 74.3, 74.5, 74.3, 74.3, 73.7, 73.5, 72.1, 72.1, 72.1, 73.2, 73.2, 73.1, 73.5, 73.4, 73.6],
    [73.9, 72.5, 72.5, 72.6, 74.3, 74.3, 74.3, 74.3, 74.4, 74.1, 72.2, 72.1, 72.0, 72.1, 72.6, 73.0, 72.8, 73.6, 73.5, 73.7],
    [74.2, 72.4, 72.4, 72.5, 74.8, 74.4, 74.4, 74.3, 74.3, 74.4, 72.2, 72.2, 72.1, 72.1, 72.1, 71.8, 73.6, 73.7, 73.6, 73.9],
    [73.9, 72.4, 72.4, 72.5, 73.7, 74.5, 73.9, 74.1, 74.2, 74.3, 72.1, 72.2, 72.2, 71.9, 71.6, 71.5, 73.9, 73.9, 73.8, 74.1],
    [74.6, 71.4, 72.6, 72.8, 72.7, 73.0, 73.5, 74.1, 74.3, 74.2, 72.3, 72.1, 72.3, 72.1, 71.8, 71.3, 71.8, 74.2, 74.2, 74.4],
    [74.9, 72.6, 72.7, 72.7, 72.7, 73.1, 73.3, 74.0, 74.3, 74.2, 72.5, 72.5, 73.1, 72.7, 71.3, 71.2, 71.2, 74.2, 74.6, 74.8],
    [75.4, 72.7, 72.8, 72.7, 72.8, 73.1, 73.2, 75.0, 74.4, 74.3, 74.0, 73.2, 72.8, 71.5, 71.4, 71.3, 72.3, 74.2, 74.9, 75.1],
    [76.1, 74.9, 72.9, 72.8, 71.8, 74.1, 75.3, 75.4, 74.5, 74.3, 74.2, 73.7, 73.1, 72.4, 73.2, 73.6, 74.0, 74.3, 74.8, 75.5],
    [79.7, 78.3, 75.6, 75.4, 75.0, 75.3, 75.3, 75.3, 74.9, 74.4, 74.1, 74.0, 74.0, 74.1, 75.1, 77.5, 77.5, 75.1, 74.4, 75.8],
    [81.5, 80.4, 81.1, 81.7, 76.2, 76.8, 75.4, 75.4, 75.3, 74.5, 73.6, 74.3, 74.7, 76.6, 77.5, 77.5, 77.5, 76.1, 74.6, 76.1],
    [86.0, 84.6, 85.4, 83.4, 83.5, 83.4, 80.8, 79.2, 76.2, 75.2, 73.6, 74.8, 75.5, 77.5, 77.5, 77.5, 77.5, 77.5, 75.7, 76.5],
    [86.7, 86.6, 86.6, 86.5, 85.6, 83.8, 83.6, 83.7, 81.3, 75.3, 73.2, 74.7, 75.5, 77.5, 77.5, 77.5, 77.5, 77.5, 77.4, 77.1],
    [86.6, 86.6, 86.7, 86.7, 86.7, 84.0, 83.7, 83.7, 83.6, 75.8, 73.5, 76.7, 76.4, 77.1, 77.5, 77.5, 77.5, 77.5, 77.3, 77.4],
    [86.7, 86.6, 86.7, 86.7, 86.1, 85.4, 83.7, 83.7, 83.6, 82.1, 78.9, 77.5, 76.8, 76.5, 77.5, 76.3, 76.2, 76.7, 77.1, 77.9],
    [86.6, 86.5, 86.7, 86.4, 86.1, 85.8, 83.6, 83.6, 83.7, 79.3, 78.1, 77.2, 77.2, 76.4, 76.0, 75.3, 75.8, 76.3, 78.3, 78.3],
    [86.5, 86.5, 86.7, 86.4, 85.5, 83.9, 83.5, 83.6, 83.6, 79.1, 77.3, 77.2, 77.0, 76.9, 76.5, 76.0, 75.9, 75.8, 78.7, 78.7],
    [86.5, 86.5, 86.6, 85.9, 84.8, 83.8, 83.5, 83.5, 83.1, 78.4, 77.8, 77.5, 77.0, 76.8, 76.4, 76.2, 75.7, 75.5, 79.1, 79.0],
    [86.7, 86.6, 86.6, 85.9, 84.4, 83.6, 83.5, 83.5, 83.5, 79.5, 78.3, 77.3, 76.8, 76.4, 75.9, 75.7, 75.4, 75.6, 79.5, 79.3],
    [86.7, 86.6, 86.7, 86.4, 84.0, 83.6, 83.5, 83.5, 83.5, 81.5, 77.5, 77.3, 76.8, 76.8, 76.6, 76.6, 76.7, 80.1, 79.9, 79.7],
    [86.5, 86.6, 86.5, 86.3, 86.3, 86.1, 83.5, 83.5, 83.5, 82.4, 80.4, 80.1, 80.1, 80.3, 81.4, 81.0, 80.7, 80.3, 80.2, 79.9],
    [86.3, 86.5, 86.3, 86.0, 85.9, 85.8, 84.7, 83.9, 83.6, 83.4, 82.8, 82.5, 82.3, 81.9, 81.5, 81.2, 80.9, 80.7, 80.3, 78.7],
  ],
}
const gnd = terrain(GROUND)
/** y = 0, m NHN: 0.3 m under the lowest ground the map draws in the model's plan. */
const DATUM = 71.6
const ANCHOR: P2 = [128, 228]

/** Park x, y and m NHN of the trough's lowest line, or of the rails. */
const UPPER: V3[] = [
  // out of the castle, up the lift
  [107.4, 277.5, 86.2], [108.6, 280.4, 86.2], [111, 282.3, 86.2], [114.6, 282.6, 86.3], [118.7, 282.2, 86.9], [122.7, 281.8, 87.6], [126.7, 281.4, 88.7], [130.7, 280.9, 90.5], [134.6, 280.4, 92.6], [138.6, 280, 94.7], [142.6, 279.6, 96.4], [146.6, 279.2, 97.7], [150.6, 278.7, 98.5], [154.6, 278.3, 98.6], [158.5, 277.9, 98], [162.5, 277.4, 97], [166, 276.9, 96.1],
  // first turn, right, and across to the first circle, left
  [170, 275.7, 95.3], [173.4, 273.3, 95], [175.6, 270, 94.7], [175.9, 266.2, 94.4], [174.3, 262.9, 94], [171.2, 260.9, 93.7], [167.4, 260.6, 93.4], [163.8, 262.1, 93.1], [160.8, 264.8, 92.8], [158.4, 268, 92.5], [155.7, 270.9, 92.1], [152.3, 272.8, 91.7], [148.4, 273.2, 91.2], [144.9, 271.5, 90.7], [142.9, 268.2, 90.2], [142.8, 264.3, 89.7], [145, 261, 89.3], [148.7, 259.2, 88.9], [152.6, 259.2, 88.4], [156, 261, 88], [157.6, 264.6, 87.7], [156.9, 268.4, 87.4], [154.5, 271.3, 87.1], [151, 273, 86.8], [147.2, 272.7, 86.5], [143.8, 270.6, 86.2], [141.3, 267.4, 85.9],
  // dip and rise to the block brakes
  [138.9, 263.6, 85.5], [137, 259.4, 85.2], [135.3, 255.4, 85.2], [133.8, 251.6, 85.7], [132.4, 248, 86.5], [131, 244.3, 87.5], [129.5, 240.6, 88.5], [127.8, 237, 89.4], [126.1, 233.4, 90.2], [124.5, 229.8, 90.7], [122.9, 226.1, 90.9], [121.4, 222.5, 90.7], [119.9, 218.8, 90.4], [118.4, 215.2, 90.1], [116.9, 211.5, 89.8],
  // second circle, left
  [115.4, 207.7, 89.4], [113.8, 204, 88.9], [112.7, 200.2, 88.5], [112.2, 196.3, 88], [112.9, 192.3, 87.6], [115.4, 189.3, 87.2], [119.1, 188.3, 86.8], [122.2, 190.8, 86.4], [123.2, 194.7, 86], [121.7, 198.2, 85.7], [118.8, 200.8, 85.3], [115.3, 202.7, 85], [111.7, 204.5, 84.8], [108.6, 206.8, 84.5], [106.8, 210, 84.2], [107.3, 213.8, 83.9], [109.4, 217.1, 83.5], [112.3, 220, 83.1],
  // third circle, left, and into the hillside under the castle court
  [115.1, 222.9, 82.7], [116.8, 226.6, 82.3], [116.2, 230.5, 82], [113.2, 233, 81.8], [109.3, 233, 81.6], [106.1, 230.6, 81.3], [105.3, 226.8, 81], [106.7, 223.1, 80.7], [110, 221, 80.3], [113.8, 221.5, 79.9], [117, 224.2, 79.5], [118.7, 228, 79.1], [119, 232, 78.7], [118.8, 236.4, 78.3],
]
const LOWER: V3[] = [
  [138, 247.4, 75.2], [138.4, 245, 75], [138.6, 241, 74.8], [138.4, 237, 74.9], [137.7, 233, 75.4], [136.9, 229.4, 76.2], [136, 225.4, 76.9], [135.2, 221.4, 77.5], [134.4, 217.4, 78.2], [133.7, 213.4, 78.8], [133, 209.4, 79.3], [132.3, 205.4, 79.4], [131.6, 201.4, 79.3], [130.9, 197.4, 79.1], [130.2, 193.4, 78.9],
  [129.5, 189, 78.5], [129.1, 184.4, 78.1], [129.4, 180.4, 77.8], [131.2, 176.7, 77.5], [134.8, 174.6, 77.2], [138.6, 175.3, 76.9], [141.4, 178.2, 76.6], [142.6, 182, 76.3], [142.4, 186, 76], [141.6, 190, 75.7], [142.1, 194, 75.5], [144.6, 197.7, 75.2], [148.6, 199.6, 74.9], [152.8, 198.6, 74.6], [156, 195.3, 74.4], [157.1, 191.2, 74.1], [155.7, 187.3, 73.9], [152.7, 184.7, 73.6], [149, 184, 73.4], [145.2, 185.2, 73.2], [142.4, 188.3, 73.1], [140.9, 192.2, 73], [140.4, 196.4, 72.9], [140.3, 200.6, 72.9], [140.7, 205, 73], [141.2, 210, 73.2], [141.6, 215, 73.5], [142, 220, 73.9], [142.3, 226, 74.3], [142.5, 232, 74.5],
]
/** The second lift, out of the trees and back up to the castle. */
const RETURN: V3[] = [
  [168.5, 222.8, 74], [164.5, 222.5, 74.1], [160.5, 223, 74.5], [156.5, 224.4, 75.5], [152.5, 226, 76.9], [148.5, 227.6, 78.4], [144.5, 229.2, 79.9], [140.5, 230.9, 81.4], [136.5, 232.3, 82.9], [132.4, 233.5, 84.4], [128.4, 234.6, 85.7], [124.4, 235.8, 86.5], [120.4, 237, 86.7], [116.4, 238.2, 86.6], [112.4, 239.4, 86.5], [108.6, 240.6, 86.4], [105.8, 242.4, 86.3],
]

const WHITE = finish('bob-white', 0xe6e6e1, 0.7)
const GREEN = finish('bob-green', 0x6d8a74, 0.7)
const TILE = finish('castle-tile', 0xb47c6c)
const DARK = finish('castle-shingle', 0x635c5a)
const RUBBLE = finish('castle-rubble', 0xbca98d)
type Parts = Record<'white' | 'green' | 'tile' | 'dark' | 'rubble' | 'window', Part>
const MATS: [keyof Parts, Swatch][] = [['white', WHITE], ['green', GREEN], ['tile', TILE], ['dark', DARK], ['rubble', RUBBLE], ['window', PALETTE.window]]

const M = (x: number, y: number, z: number): V3 => [x - ANCHOR[0], y - ANCHOR[1], z - DATUM]
/** A plan point; heights are added after. */
const At = (x: number, y: number): V3 => [x - ANCHOR[0], y - ANCHOR[1], 0]
const G = (q: V3) => gnd(q[0] + ANCHOR[0], q[1] + ANCHOR[1]) - DATUM

/** Frames every half metre along points, level across; `k` is the curvature, + to the left, over ±3 m. */
type Frame = TrackFrame & { k: number }
function frames(pts: V3[]): Frame[] {
  const P = pts.map((q) => M(...q)), n = P.length, raw: V3[] = []
  for (let i = 0; i + 1 < n; i++) {
    const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n - 1, i + 2)], K = Math.ceil(Math.hypot(...sub(c, b)) / 0.5)
    for (let j = 0; j < K; j++) { const u = j / K; raw.push([0, 1, 2].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * u + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * u * u + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * u ** 3)) as V3) }
  }
  raw.push(P[n - 1])
  const N = raw.length, c = (i: number) => Math.max(0, Math.min(N - 1, i))
  let p = raw
  for (let pass = 0; pass < 3; pass++) p = p.map((_, i) => { const w = Math.min(3, i, N - 1 - i); let s: V3 = [0, 0, 0]; for (let j = -w; j <= w; j++) s = add(s, p[i + j]); return mul(s, 1 / (2 * w + 1)) })
  let s = 0
  const F = p.map((q, i): Frame => { if (i) s += Math.hypot(...sub(q, p[i - 1])); const t = unit(sub(p[c(i + 1)], p[c(i - 1)])), up = unit(sub([0, 0, 1], mul(t, t[2]))); return { p: q, t, up, left: cross(up, t), s, k: 0 } })
  F.forEach((f, i) => { const a = F[c(i - 6)], b = F[c(i + 6)], h = Math.atan2(b.t[1], b.t[0]) - Math.atan2(a.t[1], a.t[0]); f.k = Math.atan2(Math.sin(h), Math.cos(h)) / Math.max(1, b.s - a.s) })
  const k = F.map((f) => f.k)
  F.forEach((f, i) => { let q = 0; for (let j = -6; j <= 6; j++) q += k[c(i + j)]; f.k = q / 13 })
  return F
}
const at = (f: Frame, l: number, u: number): V3 => add(f.p, add(mul(f.left, l), [0, 0, u]))

/** Radius of the trough and how far its outer wall climbs, degrees, on the straight and in a turn. */
const R = 1.5, FLAT = 58, HIGH = 108, LOW = 42
/** Cross-section angles from the inside wall to the outside: the wall away from the bend rises with the curve. */
function arc(f: Frame, n: number) {
  const w = Math.max(-1, Math.min(1, f.k * 8.5)), a = Math.abs(w), hi = FLAT + (HIGH - FLAT) * a, lo = FLAT + (LOW - FLAT) * a
  // + is left; bending left (w > 0) the right wall is the high one.
  const l = w > 0 ? lo : hi, r = w > 0 ? hi : lo
  return Array.from({ length: n + 1 }, (_, i) => ((-r + ((l + r) * i) / n) * Math.PI) / 180)
}
const rim = (f: Frame, a: number, r: number): V3 => at(f, Math.sin(a) * r, R - Math.cos(a) * r)
const inward = (f: Frame, a: number): V3 => add(mul(f.left, -Math.sin(a)), [0, 0, Math.cos(a)])

function thin(F: Frame[], deg: number, far: number) {
  const keep = [F[0]]
  for (const f of F) { const l = keep[keep.length - 1]; if (f.s - l.s > far || dot(f.t, l.t) < Math.cos((deg * Math.PI) / 180) || Math.abs(f.k - l.k) > (deg > 10 ? 0.07 : 0.045)) keep.push(f) }
  if (F[F.length - 1].s - keep[keep.length - 1].s > 0.2) keep.push(F[F.length - 1])
  return keep
}
/** The half-pipe: a lens-shaped shell, open above, with the ribs, rim pipes and running pipes in the detail model. */
function trough(p: Part, F: Frame[], fine: boolean) {
  const K = thin(F, fine ? 9 : 18, fine ? 6 : 12), ni = fine ? 8 : 4, no = fine ? 7 : 3, T = 0.2
  const shell = (f: Frame) => {
    const I = arc(f, ni).map((a) => ({ P: rim(f, a, R), N: inward(f, a) }))
    const O = arc(f, no).map((a, i) => ({ P: i === 0 || i === no ? rim(f, a, R) : rim(f, a, R + T), N: mul(inward(f, a), -1) }))
    return [I, O]
  }
  for (let i = 0; i + 1 < K.length; i++) {
    const A = shell(K[i]), B = shell(K[i + 1])
    for (const m of [0, 1]) for (let j = 0; j + 1 < A[m].length; j++) {
      const a = A[m][j], b = A[m][j + 1], c = B[m][j + 1], d = B[m][j]
      p.tri(a.P, b.P, c.P, undefined, undefined, undefined, [a.N, b.N, c.N]); p.tri(a.P, c.P, d.P, undefined, undefined, undefined, [a.N, c.N, d.N])
    }
  }
  // Its two ends.
  for (const [f, s] of [[K[0], -1], [K[K.length - 1], 1]] as const) { const a = arc(f, no); for (let j = 0; j < no; j++) { const r = (i: number) => (i === 0 || i === no ? R : R + T); poly(p, [rim(f, a[j], R), rim(f, a[j + 1], R), rim(f, a[j + 1], r(j + 1)), rim(f, a[j], r(j))].slice(0, j ? 4 : 3).filter((_, k) => k !== 1 || j + 1 < no), mul(f.t, s)) } }
  if (!fine) return
  // Rim pipes, and the big pipe low on each flank.
  for (const e of [0, 1]) tube(p, K.map((f) => { const a = arc(f, 1)[e]; return rim(f, a, R + 0.04) }), K.map(() => 0.1), 4, 'both')
  for (const e of [-1, 1]) tube(p, K.map((f) => rim(f, (e * 33 * Math.PI) / 180, R + T + 0.1)), K.map(() => 0.14), 5, 'both')
  // Ribs every 1.9 m round the outside.
  const L = F[F.length - 1].s
  for (let s = F[0].s + 0.8, i = 0; s < L; s += 1.9) {
    while (F[i].s < s) i++
    if (F[i].s > L - 0.1) break // it would stand out past the end
    const f = F[i], a = arc(f, 5), h = mul(f.t, 0.07)
    for (let j = 0; j + 1 < a.length; j++) {
      const r = R + T + 0.09, c = (q: number, u: number) => rim(f, a[q], q === 0 || q === a.length - 1 ? u - 0.1 : u), x = c(j, r), y = c(j + 1, r), X = c(j, R + 0.08), Y = c(j + 1, R + 0.08), o = mul(inward(f, (a[j] + a[j + 1]) / 2), -1)
      poly(p, [sub(x, h), sub(y, h), add(y, h), add(x, h)], o)
      poly(p, [add(x, h), add(y, h), add(Y, h), add(X, h)], f.t); poly(p, [sub(x, h), sub(y, h), sub(Y, h), sub(X, h)], mul(f.t, -1))
      for (const [end, u, U, w] of [[j === 0, x, X, y], [j + 2 === a.length, y, Y, x]] as const) if (end) poly(p, [sub(u, h), add(u, h), add(U, h), sub(U, h)], sub(u, w))
    }
  }
}
/** Lift and brake track: two running pipes on a braced frame between walkways. */
function rails(P: Parts, F: Frame[], fine: boolean, sides = [1, -1]) {
  const K = thin(F, fine ? 6 : 9, 10)
  for (let i = 0; i + 1 < K.length; i++) {
    const a = K[i], b = K[i + 1], sec = (f: Frame) => [at(f, 0.7, 0.05), at(f, -0.7, 0.05), at(f, -0.5, -0.75), at(f, 0.5, -0.75)], A = sec(a), B = sec(b), N = [[0, 0, 1] as V3, mul(a.left, -1), [0, 0, -1] as V3, a.left]
    if (!fine) for (let j = 0; j < 4; j++) poly(P.white, [A[j], A[(j + 1) % 4], B[(j + 1) % 4], B[j]], N[j])
  }
  for (const e of [K[0], K[K.length - 1]]) if (!fine) poly(P.white, [at(e, 0.7, 0.05), at(e, -0.7, 0.05), at(e, -0.5, -0.75), at(e, 0.5, -0.75)], e === K[0] ? mul(e.t, -1) : e.t)
  if (fine) {
    for (const [l, u, r] of [[0.62, 0.1, 0.11], [-0.62, 0.1, 0.11], [0.62, -0.75, 0.08], [-0.62, -0.75, 0.08]]) tube(P.white, K.map((f) => at(f, l, u)), K.map(() => r), 5)
    let last = -9, n = 0
    let prev: Frame | undefined
    for (const f of F) if (f.s - last >= 1.6) {
      last = f.s; n++
      slab(P.white, at(f, 0, -0.05), mul(f.left, 0.62), mul(f.t, 0.08), [0, 0, 0.07])
      for (const l of [0.62, -0.62]) { tube(P.white, [at(f, l, 0.05), at(f, l, -0.75)], [0.05, 0.05], 3); if (prev) tube(P.white, [at(prev, l, n % 2 ? 0.05 : -0.75), at(f, l, n % 2 ? -0.75 : 0.05)], [0.045, 0.045], 3) }
      prev = f
    }
    // The chain and its trough, or the brake fins, down the middle.
    for (let i = 0; i + 1 < K.length; i++) { const q = (f: Frame, l: number, u: number) => at(f, l, u), a = K[i], b = K[i + 1]; poly(P.dark, [q(a, 0.16, 0.1), q(a, -0.16, 0.1), q(b, -0.16, 0.1), q(b, 0.16, 0.1)], [0, 0, 1]); for (const e of [1, -1]) poly(P.dark, [q(a, e * 0.16, 0.1), q(b, e * 0.16, 0.1), q(b, e * 0.16, -0.05), q(a, e * 0.16, -0.05)], mul(a.left, e)) }
  }
  catwalk(P.white, K, { off: 0.95, w: 0.65, dz: -0.05, sides, rail: fine ? P.white : undefined })
}

const box = (p: Part, c: V3, a: V3, b: V3, z0: number, z1: number, skip = '') => slab(p, [c[0], c[1], (z0 + z1) / 2], a, b, [0, 0, (z1 - z0) / 2], skip)
const lost: string[] = []
/** A ladder column across the track under frame i: two tapering legs joined by plates. */
function column(P: Parts, f: Frame, fine: boolean, depth: number) {
  const l: V3 = unit([f.left[0], f.left[1], 0]), t: V3 = [l[1], -l[0], 0], top = f.p[2] - depth, c: V3 = [f.p[0], f.p[1], 0], gz = G(f.p)
  const h = top - gz, wt = 0.5, wb = 0.5 + Math.min(0.85, h * 0.045), foot = Math.max(0, gz - 0.9)
  if (h < 0.4) return
  const X = (z: number) => wt + ((wb - wt) * (top - z)) / (top - foot)
  for (const e of [1, -1]) {
    const ring = (z: number, x: number, r: number): V3[] => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => add([c[0], c[1], z], add(mul(l, e * x + a * r), mul(t, b * 0.27)))) as V3[]
    const A = ring(foot, wb, 0.17), B = ring(top, wt, 0.17)
    for (let j = 0; j < 4; j++) { const k = (j + 1) % 4; poly(P.green, [A[j], A[k], B[k], B[j]], [l, t].flatMap((v) => [v, mul(v, -1)])[[2, 1, 3, 0][j]]) }
  }
  // Head under the track, plates between the legs.
  slab(P.green, [c[0], c[1], top - 0.2], mul(l, 0.95), mul(t, 0.32), [0, 0, 0.24], fine ? '' : 'D')
  const n = Math.max(1, Math.round(h / (fine ? 3.4 : 7)))
  for (let j = 1; j <= n; j++) { const z = top - (h * j) / (n + 0.6); slab(P.green, [c[0], c[1], z], mul(l, X(z) - 0.1), mul(t, 0.2), [0, 0, fine ? 0.22 : 0.3], fine ? '' : 'aA') }
  if (fine) for (const e of [1, -1]) box(P.rubble, add(c, mul(l, e * wb)), mul(l, 0.45), mul(t, 0.5), foot, Math.min(top - 0.5, Math.max(gz + 0.5, ...[[2, 0], [-2, 0], [0, 2], [0, -2]].map(([a, b]) => G(add(c, [a, b, 0])) + 0.2))), 'd')
}
/** Columns every `step` m, moved along where another stretch of the ride passes below. */
function columns(P: Parts, F: Frame[], all: Frame[], from: number, to: number, step: number, fine: boolean, depth: number) {
  const n = Math.max(1, Math.round((to - from) / step)), d = (to - from) / n
  for (let i = 0; i < n; i++) {
    const want = from + d * (i + 0.5)
    let ok: Frame | undefined
    for (const o of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) {
      const f = F.find((q) => q.s >= want + o)
      if (!f || f.s < from || f.s > to) continue
      if (all.every((q) => q.p[2] > f.p[2] - 1.8 || Math.hypot(q.p[0] - f.p[0], q.p[1] - f.p[1]) > 2.9)) { ok = f; break }
    }
    if (ok) column(P, ok, fine, depth); else lost.push(`${(F.find((q) => q.s >= want) ?? F[0]).p.map((v) => v.toFixed(0))}`)
  }
}

/** A round-headed window on a wall: centre of its sill, outward normal, width and full height. */
function window_(P: Parts, c: V3, n: V3, w: number, h: number, fine: boolean, box_ = false) {
  const r: V3 = [-n[1], n[0], 0], o = add(c, mul(n, 0.06)), k = fine ? 6 : 2, sp = h - w / 2, pts: V3[] = [add(o, mul(r, -w / 2)), add(o, mul(r, w / 2))]
  for (let i = 0; i <= k; i++) { const a = (i / k) * Math.PI; pts.push(add(o, add(mul(r, (w / 2) * Math.cos(a)), [0, 0, sp + (w / 2) * Math.sin(a)]))) }
  poly(P.window, pts, n)
  if (fine && box_) slab(P.dark, add(o, add(mul(n, 0.18), [0, 0, -0.05])), mul(r, w / 2 + 0.12), mul(n, 0.2), [0, 0, 0.16])
}

/**
 * The castle that holds the station (way/129108246). u runs north along the
 * ridge from the south gable, v west to east from the west wall.
 */
function castle(P: Parts, fine: boolean) {
  const U: V3 = unit([0.103, 0.995, 0]), V: V3 = [U[1], -U[0], 0], O = At(97, 244.9), L = 32.3, W = 13.2, RID = 98.6 - DATUM, EAV = 94.9 - DATUM
  const Q = (u: number, v: number, z: number): V3 => add([O[0], O[1], z], add(mul(U, u), mul(V, v))), H = (z: number) => z - DATUM
  const mU = mul(U, -1), mV = mul(V, -1), FLOOR = H(83)
  const quad = (p: Part, q: [number, number, number][], n: V3) => poly(p, q.map((a) => Q(...a)), n)
  // Walls: the house stands on the slope, a storey deeper to the east and south.
  walls(P.white, [Q(0, 0, 0), Q(L, 0, 0), Q(L, W, 0), Q(0, W, 0)].map((q): P2 => [q[0], q[1]]), FLOOR, EAV)
  // Main roof and the cross wing, both ridges at one height.
  const cu = 15.2, half = 6.6, e = 0.35, s = (RID - EAV) / (W / 2), ez = EAV - e * s
  const west = (u: number): [number, number, number] => [u, -e, ez], ridge = (u: number): [number, number, number] => [u, W / 2, RID], east = (u: number): [number, number, number] => [u, W + e, ez]
  const w0 = cu - half, w1 = cu + half
  for (const [eave, n, vx, out] of [[west, add(mV, [0, 0, 1.6]), -0.6, mV], [east, add(V, [0, 0, 1.6]), W + 0.6, V]] as [typeof west, V3, number, V3][]) {
    quad(P.tile, [eave(0), eave(w0 - e), ridge(cu)], n); quad(P.tile, [eave(0), ridge(cu), ridge(0)], n)
    quad(P.tile, [eave(L), eave(w1 + e), ridge(cu)], n); quad(P.tile, [eave(L), ridge(cu), ridge(L)], n)
    // Cross wing: two slopes out to its gable, the gable stepped above them.
    for (const [a, sg] of [[w0, -1], [w1, 1]]) quad(P.tile, [[cu, W / 2, RID], [cu, vx, RID], [a + sg * e, vx, ez], [a + sg * e, vx < 0 ? -e : W + e, ez]], add(mul(U, sg), [0, 0, 1.6]))
    for (const [a, sg] of [[w0, -1], [w1, 1]]) quad(P.white, [[a, vx, FLOOR], [a, vx < 0 ? 0 : W, FLOOR], [a, vx < 0 ? 0 : W, EAV], [a, vx, EAV]], mul(U, sg))
    steps((t, z) => Q(cu + t, vx, z), mul(out, 1), half, 0.7)
  }
  steps((t, z) => Q(0, W / 2 + t, z), mU, W / 2, 0.5); steps((t, z) => Q(L, W / 2 + t, z), U, W / 2, 0.5)
  /** A crow-stepped gable wall with dark copings; `half` its half width. */
  function steps(at_: (t: number, z: number) => V3, out: V3, hw: number, over: number) {
    const n = fine ? 6 : 5, dz = (RID + over - EAV) / n, r = unit(sub(at_(1, 0), at_(0, 0))), th = 0.35
    const back = mul(out, -th)
    for (let i = 0; i < n; i++) {
      const w = hw * (1 - i / n) + 0.35, z0 = i ? EAV + dz * i : FLOOR, z1 = EAV + dz * (i + 1), c = at_(0, 0)
      const S = (t: number, z: number, b: V3 = [0, 0, 0]) => add(add([c[0], c[1], z], mul(r, t)), b)
      poly(P.white, [S(-w, z0), S(w, z0), S(w, z1), S(-w, z1)], out)
      if (i) poly(P.white, [S(-w, z0, back), S(w, z0, back), S(w, z1, back), S(-w, z1, back)], mul(out, -1))
      else { // the gable stands proud of the house's corners, down to the ground
        poly(P.white, [S(-w, EAV - 1, back), S(w, EAV - 1, back), S(w, z1, back), S(-w, z1, back)], mul(out, -1))
        for (const g of [1, -1]) poly(P.white, [S(g * hw, z0, back), S(g * w, z0, back), S(g * w, EAV - 1, back), S(g * hw, EAV - 1, back)], mul(out, -1))
      }
      const inner = i === n - 1 ? 0 : hw * (1 - (i + 1) / n) + 0.35
      for (const g of [1, -1]) {
        poly(P.white, [S(g * w, z0), S(g * w, z1), S(g * w, z1, back), S(g * w, z0, back)], mul(r, g))
        // Coping of each step.
        if (inner || g > 0) slab(P.dark, add(S(inner ? (g * (w + inner)) / 2 : 0, z1 + 0.06), mul(back, 0.5)), mul(r, inner ? (w - inner) / 2 + 0.08 : w + 0.08), mul(out, th / 2 + 0.1), [0, 0, 0.09], fine ? 'd' : 'daA')
      }
    }
  }
  // Corner turrets: bartizans under tall flared cones.
  const sides = fine ? 16 : 8
  for (const [u, v, z0, top, r] of [[-1.2, 0.5, 90, 100.9, 2.15], [-0.7, W + 0.9, 90, 100.9, 2.15], [L + 1, 2.4, 87.5, 101, 1.9], [L + 0.9, W + 0.4, 84, 101.2, 2.1]]) {
    const c = Q(u, v, 0), T = (z: number): V3 => [c[0], c[1], H(z)], EZ = 94.6
    tube(P.white, [T(z0 - 1.1), T(z0), T(EZ)], [z0 > 85 ? 0.7 : r, r, r], sides)
    tube(P.dark, fine ? [T(EZ - 0.15), T(EZ + 1), T(EZ + 2.3), T(top - 0.5), T(top + 0.6)] : [T(EZ - 0.15), T(EZ + 1.2), T(top + 0.4)], fine ? [r + 0.55, r * 0.8, r * 0.5, 0.09, 0] : [r + 0.55, r * 0.75, 0], sides)
    const ring = Array.from({ length: sides }, (_, i): V3 => add(T(EZ - 0.15), [(r + 0.55) * Math.cos((i / sides) * 2 * Math.PI), (r + 0.55) * Math.sin((i / sides) * 2 * Math.PI), 0]))
    poly(P.dark, ring, [0, 0, -1])
    if (z0 > 85) poly(P.white, Array.from({ length: sides }, (_, i): V3 => add(T(z0 - 1.1), [0.7 * Math.cos((i / sides) * 2 * Math.PI), 0.7 * Math.sin((i / sides) * 2 * Math.PI), 0])), [0, 0, -1])
    const inn = Math.atan2(c[1] - Q(L / 2, W / 2, 0)[1], c[0] - Q(L / 2, W / 2, 0)[0]) + (Math.abs(u) < 5 ? 0.12 : -0.12) * (v < 5 ? -1 : 1)
    for (const d of [-1.0, -0.35, 0.35, 1.0]) { const a = inn + d, n: V3 = [Math.cos(a), Math.sin(a), 0], w = r * Math.cos(Math.PI / sides); window_(P, add(T(91.4), mul(n, r - (r - w) * 0.4)), n, 0.75, 1.75, fine, true) }
  }
  // Two lanterns astride the ridge.
  for (const u of [4.6, 26.6]) {
    const c = Q(u, W / 2, 0), z = H(100.2), r = 0.85
    box(P.white, c, mul(U, r), mul(V, r), RID - 0.9, z, 'dD')
    const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => add(mul(U, a), mul(V, b)))
    for (const [k0, z0, k1, z1] of [[r + 0.25, z, 0.42, z + 0.7], [0.42, z + 0.7, 0, z + 2.3]]) q.forEach((a, i) => { const b = q[(i + 1) % 4]; poly(P.dark, [add([c[0], c[1], z0], mul(a, k0)), add([c[0], c[1], z0], mul(b, k0)), add([c[0], c[1], z1], mul(b, k1)), add([c[0], c[1], z1], mul(a, k1))], add(add(a, b), [0, 0, 1])) })
    poly(P.dark, q.map((a) => add([c[0], c[1], z], mul(a, r + 0.25))), [0, 0, -1])
    if (fine) for (const n of [U, mU, V, mV]) window_(P, add([c[0], c[1], H(98.95)], mul(n, r)), n, 0.5, 0.85, true)
  }
  // South bay: a plain tower from the foot of the slope to a railed balcony.
  {
    const b0 = 4.3, b1 = 11, d = 5.2, top = H(94.6), foot = H(82.2), mid = (b0 + b1) / 2
    const plan = [Q(0, b0, 0), Q(-d, b0 + 0.5, 0), Q(-d, b1 - 1.5, 0), Q(-d + 1.5, b1, 0), Q(0, b1, 0)].map((q): P2 => [q[0], q[1]])
    walls(P.white, plan, foot, top); poly(P.white, plan.map(([x, y]): V3 => [x, y, top]), [0, 0, 1])
    // Balustrade.
    plan.slice(0, 4).forEach((a, i) => {
      const b = plan[i + 1], A: V3 = [a[0], a[1], 0], B: V3 = [b[0], b[1], 0], m = mul(add(A, B), 0.5), h = mul(sub(B, A), 0.5), n: V3 = unit([h[1], -h[0], 0])
      if (!fine) { slab(P.dark, add(m, [0, 0, top + 0.45]), h, mul(n, 0.1), [0, 0, 0.6]); return }
      for (const z of [0, 1]) slab(P.dark, add(m, [0, 0, top + z]), h, mul(n, 0.14), [0, 0, 0.1])
      const k = Math.max(2, Math.round((Math.hypot(...h) * 2) / 0.55)); for (let j = 0; j <= k; j++) slab(P.dark, add(add(A, mul(h, (2 * j) / k)), [0, 0, top + 0.5]), mul(unit(h), 0.08), mul(n, 0.08), [0, 0, 0.5], 'dD')
    })
    // Four rows of small windows between tan quoins.
    const v0 = b0 + 0.5, wv = b1 - 1.5 - v0
    for (const [z, n] of [[92.6, 4], [89.9, 4], [87, 3], [84, 2]]) for (let i = 0; i < n; i++) window_(P, Q(-d, v0 + 0.95 + ((wv - 1.9) * (4 - n + i)) / 3, H(z)), mU, 0.5, 1, fine)
    for (const v of [v0 + 0.02, b1 - 1.52]) for (let i = 0; i < (fine ? 14 : 1); i++) { const n = fine ? 14 : 1, z0 = H(83.4), dz = (H(94) - z0) / n, w = fine ? 0.24 + (i % 2) * 0.12 : 0.28; slab(P.rubble, Q(-d - 0.02, v + (v > 8 ? -w : w), z0 + dz * (i + 0.5)), mul(V, w), mul(U, 0.07), [0, 0, dz / 2 - (fine ? 0.05 : 0)]) }
    window_(P, Q(0, mid - 0.4, H(94.7)), mU, 1.1, 2.3, fine)
    for (const z of [92, 89.2]) window_(P, Q(0, 3.1, H(z)), mU, 1.2, 1.7, fine, true)
  }
  // Windows in the side walls.
  for (const [vx, vw, n, zs] of [[-0.6, 0, mV, [88.2, 91.6]], [W + 0.6, W, V, [91.6]]] as [number, number, V3, number[]][]) {
    for (const u of [cu - 1.5, cu + 1.5]) window_(P, Q(u, vx, H(95)), n, 1, 1.9, fine)
    for (const z of zs) for (const u of [3, 5.9, 24.2, 27, 29.8]) window_(P, Q(u, vw, H(z)), n, 0.85, 1.9, fine)
    if (n === V) for (const u of [cu - 4.4, cu - 1.5, cu + 1.5, cu + 4.4]) window_(P, Q(u, vx, H(91.4)), n, 1, 2, fine)
  }
  for (const v of [4, 6.6, 9.2]) window_(P, Q(L, v, H(91.6)), U, 0.85, 1.9, fine)
  // West: a dark timber oriel across the wing. East: the court arcade under a curved balcony.
  slab(P.dark, Q(cu, -1.6, H(90.3)), mul(U, 4.4), mul(V, 1), [0, 0, 1.35])
  for (const u of [-3, -1, 1, 3]) quad(P.window, [[cu + u - 0.7, -2.62, H(89.8)], [cu + u + 0.7, -2.62, H(89.8)], [cu + u + 0.7, -2.62, H(91.2)], [cu + u - 0.7, -2.62, H(91.2)]], mV)
  {
    const edge: [number, number][] = [[0.8, W + 0.9], [6, W + 1.4], [9, W + 3.4], [12, W + 5], [15, W + 5.4], [18, W + 4.6], [21.5, W + 2.7], [27, W + 1.9], [L - 1, W + 1.7]]
    const z = H(90.2), g = H(83.2)
    for (let i = 0; i + 1 < edge.length; i++) {
      const [a, b] = [edge[i], edge[i + 1]], n = unit(sub(Q(b[0], b[1], 0), Q(a[0], a[1], 0))), out: V3 = [n[1], -n[0], 0]
      quad(P.white, [[a[0], W, z], [a[0], a[1], z], [b[0], b[1], z], [b[0], W, z]], [0, 0, 1]); quad(P.white, [[a[0], W, z - 0.4], [a[0], a[1], z - 0.4], [b[0], b[1], z - 0.4], [b[0], W, z - 0.4]], [0, 0, -1])
      quad(P.white, [[a[0], a[1], z - 0.4], [b[0], b[1], z - 0.4], [b[0], b[1], z], [a[0], a[1], z]], out)
      const A = Q(a[0], a[1], 0), B = Q(b[0], b[1], 0), h = mul(sub(B, A), 0.5), m = mul(add(A, B), 0.5)
      if (fine) { for (const q of [0.55, 1.05]) slab(P.dark, add(m, [0, 0, z + q]), h, mul(out, 0.06), [0, 0, 0.05]); for (let j = 0; j < 5; j++) slab(P.dark, add(add(A, mul(h, j * 0.4)), [0, 0, z + 0.5]), mul(unit(h), 0.05), mul(out, 0.05), [0, 0, 0.5], 'dD') }
      else slab(P.dark, add(m, [0, 0, z + 0.55]), h, mul(out, 0.06), [0, 0, 0.5], 'd')
      if (i) box(P.white, add(A, mul(out, -0.35)), mul(unit(h), 0.3), mul(out, 0.3), g, z - 0.35, 'dD')
    }
    // Dark openings of the court floor.
    for (let i = 0; i < 6; i++) window_(P, Q(5 + i * 4.3, W + (Math.abs(5 + i * 4.3 - cu) < half ? 0.62 : 0.02), H(84)), V, 2, 3.6, fine)
  }
  // The queue's timber gallery along the south-west slope (way/1422513560), on a rubble wall.
  {
    const a = At(89.2, 239.2), b = At(101.3, 237.8), d = unit(sub(b, a)), n: V3 = [-d[1], d[0], 0], c = mul(add(a, b), 0.5), h = mul(d, 6.2)
    slab(P.rubble, add(c, [0, 0, H(83.4)]), h, mul(n, 1.6), [0, 0, 2.6], 'd'); slab(P.dark, add(c, [0, 0, H(86.6)]), h, mul(n, 1.75), [0, 0, 0.6])
    const E = 88.9, T = 90.2
    for (const s_ of [1, -1]) poly(P.dark, [[-1, s_, E], [1, s_, E], [1, 0, T], [-1, 0, T]].map(([x, y, z]) => add(add(c, mul(h, x * 1.03)), add(mul(n, y * 2.2), [0, 0, H(z)]))), add(mul(n, s_), [0, 0, 1.5]))
    for (const s_ of [1, -1]) poly(P.dark, [[-1, E], [1, E], [0, T]].map(([y, z]) => add(add(c, mul(h, s_ * 1.03)), add(mul(n, y * 2.2), [0, 0, H(z)]))), mul(d, s_))
    poly(P.dark, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => add(add(c, mul(h, x * 1.03)), add(mul(n, y * 2.2), [0, 0, H(E)]))), [0, 0, -1])
    for (let i = 0; i < 5; i++) for (const s_ of [1, -1]) { const q = add(add(c, mul(h, -0.95 + i * 0.475)), mul(n, s_ * 1.5)); box(P.dark, q, mul(d, 0.13), mul(n, 0.13), H(87), H(E + 0.3), 'dD') }
  }
  // Rubble pier the lift leaves from.
  { const c = At(118, 282); box(P.rubble, c, [3.6, -0.36, 0], [0.13, 1.35, 0], H(82.4), H(86)) }
}

/** The roofed timber footbridge over the run from the last circle (way/38151567). */
function footbridge(P: Parts, fine: boolean) {
  const H = (z: number) => z - DATUM, o = At(140.85, 202.95), u = unit([8.7, 5.3, 0]), v: V3 = [-u[1], u[0], 0], q = (i: number, j: number, z: number): V3 => add([o[0], o[1], H(z)], add(mul(u, i), mul(v, j)))
  const a = -7.4, b = 7.8, W = 1.3, z = 75.25, R = 5.1, posts = fine ? [-4.8, -1.6, 1.6, 4.8] : [-4.8, 4.8]
  // Deck on two beams, with railings.
  slab(P.rubble, q((a + b) / 2, 0, z - 0.1), mul(u, (b - a) / 2), mul(v, W - 0.07), [0, 0, 0.1])
  for (const s of [1, -1]) {
    slab(P.dark, q((a + b) / 2, s * (W - 0.1), z - 0.4), mul(u, (b - a) / 2), mul(v, 0.12), [0, 0, 0.22])
    if (fine) for (const h of [0.35, 0.7, 1.05]) slab(P.dark, q((a + b) / 2, s * (W - 0.08), z + h), mul(u, (b - a) / 2), mul(v, 0.05), [0, 0, 0.07])
    else slab(P.dark, q((a + b) / 2, s * (W - 0.08), z + 0.7), mul(u, (b - a) / 2), mul(v, 0.05), [0, 0, 0.4])
    for (const i of posts) {
      box(P.dark, q(i, s * (W + 0.02), 0), mul(u, 0.1), mul(v, 0.1), H(z - 0.5), H(77.45), 'dD')
      if (fine) for (const e of [1, -1]) if (Math.abs(i + e * 0.7) < R) tube(P.dark, [q(i, s * W, 76.8), q(i + e * 0.7, s * W, 77.4)], [0.06, 0.06], 4)
    }
    if (fine) for (const i of [a + 0.1, b - 0.1]) box(P.dark, q(i, s * (W - 0.08), 0), mul(u, 0.08), mul(v, 0.08), H(z), H(z + 1.12), 'd')
    if (fine) slab(P.dark, q(0, s * W, 77.42), mul(u, R), mul(v, 0.08), [0, 0, 0.08])
  }
  if (fine) for (const i of posts) slab(P.dark, q(i, 0, 77.42), mul(u, 0.08), mul(v, W), [0, 0, 0.08])
  // A pier each side of the trough.
  for (const i of [-4.8, 4.8]) for (const s of [1, -1]) box(P.dark, q(i, s * 0.95, 0), mul(u, 0.16), mul(v, 0.16), H(71.6), H(z - 0.5), 'dD')
  gable(P.dark, q(-R - 0.2, 0, 78.35), q(R + 0.2, 0, 78.35), [{ h: 1.95, dz: 1.05 }, { h: 1.95, dz: 1.05 }], 0.14, P.dark)
}

/** The timber roofs over the low track by the hillside, and the mouths of its two tunnels. Returns the walls the train goes through, in pairs. */
function sheds(P: Parts, all: Frame[], fine: boolean) {
  const H = (z: number) => z - DATUM, up: V3 = [0, 0, 1], shed: Gate[] = [], court: Gate[] = [], plaza: Gate[] = []
  /** A hipped roof on posts or walls over a rectangle (centre, half length, half width, bearing of the length). */
  const hip = (x: number, y: number, a: number, b: number, deg: number, e: number, t: number, base: number, wall: boolean) => {
    const c = At(x, y), u: V3 = [Math.sin((deg * Math.PI) / 180), Math.cos((deg * Math.PI) / 180), 0], v: V3 = [u[1], -u[0], 0], q = (i: number, j: number, z: number) => add([c[0], c[1], H(z)], add(mul(u, i), mul(v, j)))
    const r = Math.max(0, a - b), E = [q(-a, -b, e), q(a, -b, e), q(a, b, e), q(-a, b, e)], X = q(-r, 0, t), Y = q(r, 0, t)
    poly(P.dark, [E[0], E[1], Y, X], add(mul(v, -1), up)); poly(P.dark, [E[2], E[3], X, Y], add(v, up)); poly(P.dark, [E[1], E[2], Y], add(u, up)); poly(P.dark, [E[3], E[0], X], add(mul(u, -1), up)); poly(P.dark, E, [0, 0, -1])
    const ring = [q(-a + 0.4, -b + 0.4, 0), q(a - 0.4, -b + 0.4, 0), q(a - 0.4, b - 0.4, 0), q(-a + 0.4, b - 0.4, 0)].map((k): P2 => [k[0], k[1]])
    if (wall && fine) { walls(P.dark, ring, H(base), H(e)); shed.push({ o: q(-a + 0.4, 0, base), n: u }, { o: q(a - 0.4, 0, base), n: u }) }
    else if (wall) openWalls(P.dark, P.dark, ring, H(base), H(e), all)
    else for (const i of [-1, 1]) for (const j of [-1, 1]) box(P.dark, q(i * (a - 0.4) + (i > 0 ? 0 : j < 0 ? 1.25 : 0.6), j * (b - 0.4), 0), [0.16, 0, 0], [0, 0.16, 0], H(base), H(e), 'dD')
  }
  // Its two west posts stand clear of the trough.
  // The second lift climbs past the west end of this roof: its eaves stand 0.3 m higher in the close-up model.
  hip(141.6, 230.8, 3.6, 2.9, 97, fine ? 83.7 : 83.4, 84.9, 72.6, false)
  hip(141.8, 224.6, 3.6, 2.5, 2, 78.4, 79.3, 72.2, true)
  /** A low vaulted timber tunnel along a line: board walls under a shallow roof. */
  const cover = (line: P2[], w: number, e: number, t: number, base: number) => {
    const p = line.map(([x, y]) => At(x, y)), n = p.map((_, i) => { const d = unit(sub(p[Math.min(p.length - 1, i + 1)], p[Math.max(0, i - 1)])); return [-d[1], d[0], 0] as V3 })
    const k = (i: number, l: number, z: number) => add([p[i][0], p[i][1], H(z)], mul(n[i], l))
    const S: [number, number][] = [[w - 0.3, base], [w - 0.3, e], [w, e], [w * 0.45, t], [-w * 0.45, t], [-w, e], [-w + 0.3, e], [-w + 0.3, base]]
    for (let i = 0; i + 1 < p.length; i++) for (let j = 0; j + 1 < S.length; j++) {
      const a = S[j], b = S[j + 1], o = add(mul(n[i], b[1] - a[1]), [0, 0, a[0] - b[0]])
      poly(P.dark, [k(i, ...a), k(i, ...b), k(i + 1, ...b), k(i + 1, ...a)], a[1] === b[1] && a[1] === e ? [0, 0, -1] : o)
    }
    for (const [i, s] of [[0, -1], [p.length - 1, 1]]) for (const c of [[0, 1, 6, 7], [2, 3, 4, 5]]) poly(P.dark, c.map((j) => k(i, ...S[j])), [n[i][1] * s, -n[i][0] * s, 0])
    return [0, p.length - 1].map((i): Gate => ({ o: k(i, 0, base), n: [n[i][1], -n[i][0], 0] }))
  }
  const thinOut = (l: P2[]) => (fine ? l : l.filter((_, i) => i % 2 === 0 || i === l.length - 1))
  plaza.push(...cover(thinOut([[142.7, 233.6], [142.6, 236.5], [142.7, 239.5], [143.2, 242.5], [144.4, 245.4], [146.6, 248], [149.6, 249.8], [152.8, 250.4]]), 2.9, 77.4, 78.7, 72.4))
  plaza.push(...cover(thinOut([[172, 234.4], [173.4, 231.8], [174, 229], [173.4, 226.2], [171.8, 224.2], [169, 223]]), 2.6, 76.4, 77.6, 72.4))
  footbridge(P, fine)
  // Tunnel mouths: concrete frames in the slope.
  for (const [x, y, dx, dy, z] of [[118.8, 236.8, 0, 1, 78.3], [137.9, 247.7, -0.2, 0.98, 76.3]]) {
    const c = At(x, y), u: V3 = [dx, dy, 0], v: V3 = [dy, -dx, 0]
    // In the close-up model they reach back into the slope, over the passage.
    const [mid, deep] = fine ? [1.4, 1.6] : [0.6, 0.8]
    for (const s of [1, -1]) box(P.rubble, add(add(c, mul(v, s * 2.1)), mul(u, mid)), mul(v, 0.35), mul(u, deep), H(z - 1.6), H(z + 2.6), 'd')
    slab(P.rubble, add(add(c, mul(u, mid)), [0, 0, H(z + 2.9)]), mul(v, 2.45), mul(u, deep), [0, 0, 0.35])
    poly(P.dark, [[-1.8, -1.2], [1.8, -1.2], [1.8, 2.6], [-1.8, 2.6]].map(([a, b]) => add(add(c, mul(v, a)), add(mul(u, 0.7), [0, 0, H(z + b)]))), mul(u, -1), true)
    court.push({ o: add(add(c, mul(u, 0.7)), [0, 0, H(z)]), n: unit(court.length ? mul(u, -1) : u) })
  }
  return { shed, court, plaza }
}

/** Where the wheels meet the trough and, on the lifts and brakes, the running pipes: above the trough's lowest line. */
const WHEEL = 0.62, ON_PIPE = 0.21 - (R - Math.sqrt(R * R - WHEEL * WHEEL))
/** The drawn trough is faceted and lies up to 5 cm inside its own round, so the bobs run this much proud of it. */
const PROUD = 0.04
/** Head lost per metre in the trough: a + b x head. */
const LOSS: [number, number] = [0.014, 0.004]
/**
 * The whole lap as the train runs it, `p` its place and `up` its lean. In the trough
 * nothing but its own weight holds a car up, so it climbs the outer wall as far as its
 * speed and the bend push it; on the pipes of the lifts and brakes it stands level.
 * The stretches the model leaves out are joined here by smooth curves, all out of sight:
 * two under the court and the plaza, and the station in the castle.
 */
function lap(A: Frame[], B: Frame[], C: Frame[], on: { lift: number; b0: number; b1: number; c0: number; c1: number }): { F: Place[]; mark: Record<'lift' | 'crest' | 'b0' | 'b1' | 'c0' | 'c1' | 'foot' | 'top' | 'platform', number>; low: V3[]; court: P2; plaza: P2; hall: P2 } {
  type Bit = { p: V3; flat: boolean }
  const bits: Bit[] = [], take = (F: Frame[], rail: (i: number) => boolean) => F.forEach((f, i) => bits.push({ p: f.p, flat: rail(i) }))
  /** A curve from where the last bit ends through `via` to the start of `next`, leaving and arriving along the track. */
  const join = (from: Frame, via: V3[], next: Frame, flat: boolean) => {
    const P = [from.p, ...via, next.p], n = P.length
    const T = P.map((q, i): V3 => (i === 0 ? mul(from.t, Math.hypot(...sub(P[1], q))) : i === n - 1 ? mul(next.t, Math.hypot(...sub(q, P[i - 1]))) : mul(sub(P[i + 1], P[i - 1]), 0.5)))
    for (let i = 0; i + 1 < n; i++) {
      const L = Math.hypot(...sub(P[i + 1], P[i])), m = Math.ceil(L / 0.5)
      for (let j = i ? 0 : 1; j < m; j++) { const u = j / m, h = [2 * u ** 3 - 3 * u * u + 1, u ** 3 - 2 * u * u + u, 3 * u * u - 2 * u ** 3, u ** 3 - u * u]; bits.push({ p: add(add(mul(P[i], h[0]), mul(T[i], h[1])), add(mul(P[i + 1], h[2]), mul(T[i + 1], h[3]))), flat }) }
    }
  }
  take(A, (i) => i <= on.lift || (i >= on.b0 && i <= on.b1)); join(A[A.length - 1], [M(118.6, 244.5, 77.8), M(120.4, 252.5, 77.3), M(126.4, 258.2, 76.8), M(133.4, 257.6, 76.2), M(137, 252.4, 75.6)], B[0], false)
  const nB = bits.length
  take(B, (i) => i >= on.c0 && i <= on.c1); join(B[B.length - 1], [M(142.7, 238.5, 74.5), M(144.6, 245.4, 74.5), M(150.4, 249.8, 74.5), M(158, 250.4, 74.4), M(165.5, 246, 74.3), M(171, 237.5, 74.2), M(173.6, 230, 74.1), M(172.2, 224.8, 74)], C[0], false)
  const nC = bits.length
  take(C, () => true); const nS = bits.length
  join(C[C.length - 1], [M(103.4, 247, 86.2), M(102.9, 254, 86.2), M(103.1, 262, 86.2), M(103.6, 269, 86.2)], A[0], true)
  const N = bits.length, w = (i: number) => (i + N) % N, S: number[] = [0]
  for (let i = 1; i < N; i++) S.push(S[i - 1] + Math.hypot(...sub(bits[i].p, bits[i - 1].p)))
  const T = bits.map((_, i) => unit(sub(bits[w(i + 1)].p, bits[w(i - 1)].p)))
  // How hard each bend is, + to the left, over 3 m either way.
  const bend = bits.map((_, i) => { let L = 0; for (let j = -6; j < 6; j++) L += Math.hypot(...sub(bits[w(i + j + 1)].p, bits[w(i + j)].p)); const h = Math.atan2(T[w(i + 6)][1], T[w(i + 6)][0]) - Math.atan2(T[w(i - 6)][1], T[w(i - 6)][0]); return Math.atan2(Math.sin(h), Math.cos(h)) / L })
  // The lean the speed gives, on the way from the top of each lift or brake.
  let head = bits[on.lift].p[2] + 0.3
  const lean = bits.map((b, i) => {
    if (i < on.lift || i >= nC) return 0
    if (b.flat) { head = b.p[2] + (i < nB ? BLOCK[0] : BLOCK[1]) ** 2 / 19.62; return 0 }
    const e = Math.max(0.1, head - b.p[2]); head -= (LOSS[0] + LOSS[1] * e) * (S[i] - S[i - 1])
    return Math.max(-1.3, Math.min(1.3, Math.atan(2 * e * bend[i])))
  })
  /** Averaged over `r` half metres either way: a car takes a moment to climb the wall, and to settle on the pipes. */
  const soft = (a: number[], r: number) => a.map((_, i) => { let q = 0; for (let j = -r; j <= r; j++) q += a[w(i + j)]; return q / (2 * r + 1) })
  const th = soft(soft(lean, 3), 3), lift_ = soft(bits.map((b) => (b.flat ? ON_PIPE : PROUD)), 3)
  let s = 0
  const F: Place[] = bits.map((b, i) => {
    const t = T[i], l = unit(cross([0, 0, 1], t)), k = Math.abs(th[i]) < 0.002 ? 0 : th[i], v: V3 = add(mul(l, Math.sin(k)), [0, 0, Math.cos(k)])
    return { p: add(add(b.p, [0, 0, R]), mul(v, lift_[i] - R)), t, up: unit(sub(v, mul(t, dot(v, t)))), s: 0 }
  })
  F.forEach((f, i) => { if (i) s += Math.hypot(...sub(f.p, F[i - 1].p)); f.s = s })
  const at_ = (i: number) => F[i].s
  return { F, low: bits.map((b) => b.p), court: [A.length - 1, nB], plaza: [nB + B.length - 1, nC], hall: [nS - 1, N - 1], mark: { lift: at_(0), crest: at_(A.slice(0, on.lift).reduce((m, f, i) => (f.p[2] > A[m].p[2] ? i : m), 0)), b0: at_(on.b0), b1: at_(on.b1), c0: at_(nB + on.c0), c1: at_(nB + on.c1), foot: at_(nC), top: at_(nS - 24), platform: at_(Math.round((nS + N) / 2)) } }
}
/** Speeds the two sets of block brakes let the train go at, m/s. */
const BLOCK = [4, 5.5]

/** The lap, the same for the train and for the passages it needs. */
function course() {
  const A = frames(UPPER), B = frames(LOWER), C = frames(RETURN), near = (F: Frame[], q: V3) => { const m = M(...q); return F.reduce((k, f, i) => (Math.hypot(...sub(f.p, m)) < Math.hypot(...sub(F[k].p, m)) ? i : k), 0) }
  return lap(A, B, C, { lift: near(A, [166, 276.9, 96.1]), b0: near(A, [122.4, 224.9, 90.9]), b1: near(A, [116.6, 210.8, 89.8]), c0: near(B, [132.4, 206, 79.4]), c1: near(B, [129.9, 191.4, 78.7]) })
}
/** The train on its way round. */
function run() {
  const { F, mark: m } = course()
  return train(F, trainCars(), {
    start: m.platform, lift: m.lift, crest: m.crest, brake: m.top, creep: 2.5, chain: 2.5, losses: LOSS, dwell: 8,
    drives: [{ from: m.b0 + 3, to: m.b1, speed: BLOCK[0] }, { from: m.c0 + 3, to: m.c1, speed: BLOCK[1] }, { from: m.foot, to: m.foot + 5, speed: 2.1 }, { from: m.foot + 5, to: m.top, speed: 2.1 }],
  }, { pitch: PITCH, base: 1.3, off: 0.07, twist: 2 })
}
const BORDEAUX = finish('bob-bordeaux', 0x8a2f3c, 0.6), BLACK = finish('bob-black', 0x2e2e33)
/** Metres from one bob to the next. */
const PITCH = 2.1
/**
 * The train: seven bobs, two riders one behind the other in each. A deep shell with a
 * boxed nose and a round back that rises behind the second rider, a black tub with a grip
 * bar, and four free wheels out at the corners. x forward, y left, z up from the lowest
 * line of the trough. The track leaves 490 triangles of the 40,000 allowed, so a bob has 70:
 * the wheels are five-sided.
 */
function trainCars(): CarParts[] {
  const red = new Part(), black = new Part(), grey = new Part(), w = 0.42
  const flank: [number, number][] = [[-0.9, 0.22], [0.92, 0.22], [0.88, 0.66], [0.36, 0.8], [0.24, 0.64], [-0.3, 0.68], [-0.52, 0.92], [-0.72, 1.16], [-0.97, 1.08]]
  const tub: [number, number][] = [[0.3, 0.42], [0.24, 0.64], [-0.3, 0.68], [-0.52, 0.92], [-0.72, 1.16], [-0.6, 0.42]]
  const across = (p: Part, a: [number, number], b: [number, number], n: V3) => poly(p, [[a[0], w, a[1]], [a[0], -w, a[1]], [b[0], -w, b[1]], [b[0], w, b[1]]], n)
  for (const s of [1, -1]) {
    cutout(red, flank, (u, v, k) => [u, s * k, v], w)
    cutout(black, tub, (u, v, k) => [u, s * (w - 0.004) - s * k, v], 0)
  }
  across(red, flank[1], flank[2], [1, 0, 0]); across(red, flank[2], flank[3], [0.3, 0, 1]); across(red, flank[3], tub[0], [-1, 0, 0])
  across(red, flank[8], flank[0], [-1, 0, 0]); across(red, flank[7], flank[8], [-0.3, 0, 1]); across(black, tub[4], tub[5], [1, 0, 0.2]); across(black, tub[5], tub[0], [0, 0, 1])
  poly(grey, [[-0.06, 0.24, 0.84], [-0.06, -0.24, 0.84], [-0.12, -0.24, 0.86], [-0.12, 0.24, 0.86]], [0.3, 0, 1])
  // Each wheel leans so that it stands square on the round of the trough.
  for (const x of [0.68, -0.72]) for (const s of [1, -1]) {
    // Five-sided, flat side up: a face either way and the tread on top.
    const at = (k: number, e: number): V3 => { const a = Math.PI * (0.3 + 0.4 * k), z = 0.13 * Math.sin(a); return [x + 0.13 * Math.cos(a), s * (0.57 + e - 0.42 * z), 0.25 + z + 0.42 * e] }, K = [0, 1, 2, 3, 4], R = K.map((k) => at(k, 0.055)), L = K.map((k) => at(k, -0.055))
    poly(black, R, [0, s, 0]); poly(black, L, [0, -s, 0]); poly(black, [R[0], R[1], L[1], L[0]], [0, 0, 1])
  }
  const car: CarParts = [{ part: red, material: BORDEAUX }, { part: black, material: BLACK }, { part: grey, material: WHITE }]
  return Array.from({ length: 7 }, () => car)
}

/** A wall the train goes through, by a point on it and its normal along the way of travel. */
interface Gate { o: V3; n: V3 }
/**
 * Opens `walls` where the low line `Q` passes the gates `a` and `b`, and joins the two
 * openings by a dark passage, so that nothing stands in the train's way and nothing
 * shows through. `half`, `lo` and `hi` are its reach from the line. The search runs
 * from place `i` to place `j` of the line. Walls at the gates `through`, on the way, are opened too, and
 * inside, the passage is a little wider, for bobs that lean.
 */
function passage(dark: Part, walls: Part[], Q: V3[], i: number, j: number, a: Gate, b: Gate, half: number, lo: number, hi: number, through: Gate[] = []) {
  const N = Q.length, q = (k: number) => Q[((k % N) + N) % N], dir = (k: number) => { const d = sub(q(k + 1), q(k - 1)); return unit([d[0], d[1], 0]) }
  const side = (g: Gate, k: number) => dot(sub(q(k), g.o), g.n), cross_ = (g: Gate, from: number, to: number) => { for (let k = from; k < to; k++) if (side(g, k) <= 0 && side(g, k + 1) > 0 && Math.hypot(q(k)[0] - g.o[0], q(k)[1] - g.o[1]) < 12) return k; throw new Error('the track does not pass the gate') }
  const ka = cross_(a, i, j), kb = cross_(b, ka, j)
  const ring = (k: number, g?: Gate): V3[] => { const t = dir(k), l: V3 = [-t[1], t[0], 0], w = g ? 0 : 0.45, d = g ? 0 : 0.25; return [[-half - w, lo - d], [half + w, lo - d], [half + w, hi], [-half - w, hi]].map(([x, z]) => { const c = add(q(k), add(mul(l, x), [0, 0, z])); return g ? add(c, mul(t, dot(sub(g.o, c), g.n) / dot(t, g.n))) : c }) }
  const none = new Part()
  for (const [g, k] of [[a, ka], [b, kb], ...through.map((g) => [g, cross_(g, ka - 2, kb + 2)] as const)] as const) {
    // Inner walls make way for the wider passage.
    const w = g === a || g === b ? half : half + 0.5, t = dir(k), m = Math.ceil((0.4 + w * Math.sqrt(Math.max(0, 1 / dot(t, g.n) ** 2 - 1))) / 0.5)
    bore(walls, none, none, [k - m, k + m + 1].map((c) => ({ p: add(q(k), mul(t, (c - k) * 0.5)), left: [-t[1], t[0], 0] as V3 })), [[-w, lo - w + half], [w, lo - w + half], [w, hi], [-w, hi]], 0)
  }
  // Rings well clear of both gates, closer together where the way bends.
  const R = [ring(ka, a)]
  for (let k = ka + 1, last = ka; k < kb; k++) if (side(a, k) > half * 0.8 || k > ka + 12) { if (Math.hypot(...sub(q(k), q(kb))) < half * 0.8 + 0.6) break; if (last !== ka && dot(dir(k), dir(last)) > Math.cos(0.3) && k - last < 24) continue; R.push(ring(k)); last = k }
  R.push(ring(kb, b))
  for (let k = 0; k + 1 < R.length; k++) { const A = R[k], B = R[k + 1], m = mul([...A, ...B].reduce(add), 1 / 8); for (let e = 0; e < 4; e++) { const f = (e + 1) % 4, inn = sub(m, mul(add(add(A[e], A[f]), add(B[e], B[f])), 0.25)); poly(dark, [A[e], A[f], B[f], B[e]], inn) } }
}
const take = (to: Part, from: Part) => { to.pos.push(...from.pos); to.nrm.push(...from.nrm); to.uv.push(...from.uv) }

const make = (): Parts => ({ white: new Part(), green: new Part(), tile: new Part(), dark: new Part(), rubble: new Part(), window: new Part() })
function build(fine: boolean) {
  const P = make(), A = frames(UPPER), B = frames(LOWER), C = frames(RETURN), all = [...A, ...B, ...C]
  const near = (F: Frame[], x: number, y: number, z: number) => { const q = M(x, y, z); return F.reduce((m, f, i) => (Math.hypot(...sub(f.p, q)) < Math.hypot(...sub(F[m].p, q)) ? i : m), 0) }
  const lift = near(A, 166, 276.9, 96.1), b0 = near(A, 122.4, 224.9, 90.9), b1 = near(A, 116.6, 210.8, 89.8), c0 = near(B, 132.4, 206, 79.4), c1 = near(B, 129.9, 191.4, 78.7)
  const cut = (F: Frame[], i: number, j: number) => F.slice(i, j + 1)
  const step = fine ? 8.6 : 13.2
  for (const [F, i, j, kind] of [[A, 0, lift, 'r'], [A, lift, b0, 't'], [A, b0, b1, 'r'], [A, b1, A.length - 1, 't'], [B, 0, c0, 't'], [B, c0, c1, 'r'], [B, c1, B.length - 1, 't'], [C, 0, C.length - 1, 'r']] as [Frame[], number, number, string][]) {
    const S = cut(F, i, j)
    if (kind === 't') trough(P.white, S, fine); else rails(P, S, fine)
    const from = F === A && i === 0 ? F[near(A, 122, 281.9, 87.5)].s : S[0].s, to = F === C ? F[near(C, 111, 239.8, 86.5)].s : S[S.length - 1].s
    columns(P, F, all, from, to, kind === 'r' ? step + 0.9 : step, fine, kind === 'r' ? 0.75 : 0.24)
  }
  // Raked struts either side of the tall straight and the lift.
  for (const [F, i, j, back] of [[A, near(A, 160, 277.7, 97.6), 0, -9], [A, near(A, 140, 279.8, 95.3), 0, 8], [A, b0 - 2, 0, 9], [A, b1 + 2, 0, -8]] as [Frame[], number, number, number][]) {
    const f = F[i + j], t = unit([f.t[0], f.t[1], 0]), l: V3 = [-t[1], t[0], 0], h = f.p[2] - (F === A && i + j < lift ? 0.8 : 0.45)
    for (const s of [0.55, -0.55]) { const a = add([f.p[0], f.p[1], h], mul(l, s)), e = add(add(a, mul(t, -back * (h / 22 + 0.25))), mul(l, s * 0.8)); tube(P.green, [[e[0], e[1], Math.max(0, G(e) - 0.8)], a], [0.2, 0.2], fine ? 6 : 4, true) }
  }
  if (fine) {
    // Wind gauge at the crest, and the stair up to the brakes from the court.
    const f = A[near(A, 151, 278.7, 98.5)]; tube(P.white, [at(f, 1.5, 0), at(f, 1.5, 3.2)], [0.06, 0.05], 5); slab(P.white, at(f, 1.5, 3.2), [0.4, 0, 0], [0, 0.06, 0], [0, 0, 0.06])
    const g = A[b0], l = g.left, t = unit([g.t[0], g.t[1], 0])
    let q = at(g, 2.4, -0.1)
    for (let n = 0; n < 4; n++) {
      const dir = mul(t, n % 2 ? 1 : -1), e = add(add(q, mul(dir, 4.4)), [0, 0, -3.3])
      for (const s of [0.45, -0.45]) { const o = mul(l, s); tube(P.green, [add(q, o), add(e, o)], [0.09, 0.09], 4); tube(P.green, [add(add(q, o), [0, 0, 1]), add(add(e, o), [0, 0, 1])], [0.04, 0.04], 3) }
      for (let k = 1; k < 9; k++) slab(P.green, add(q, mul(sub(e, q), k / 9)), mul(l, 0.45), mul(t, 0.14), [0, 0, 0.03])
      slab(P.green, add(e, mul(l, 0.5)), mul(l, 1), mul(t, 0.55), [0, 0, 0.06])
      for (const s of [-0.5, 1.5]) { const b = add(add(e, mul(l, s)), mul(dir, 0.55)); tube(P.green, [[b[0], b[1], Math.max(0, G(b) - 0.5)], b], [0.12, 0.12], 5) }
      q = add(e, mul(l, n % 2 ? -1 : 1))
    }
  }
  // The close-up model's castle and sheds are built apart, to be opened for the train.
  const C1 = fine ? { ...P, white: new Part() } : P, S1 = fine ? { ...P, dark: new Part() } : P
  castle(C1, fine)
  const gates = sheds(S1, all, fine)
  // The run back goes into the castle by a doorway at the corner of its south bay.
  const last = C[C.length - 1].s, way = C.filter((f) => f.s >= last - 3.3)
  bore([C1.white], C1.white, P.dark, [way[0], way[Math.floor(way.length / 2)], way[way.length - 1]], [[-1.5, -1.1], [1.5, -1.1], [1.5, 2.2], [-1.5, 2.2]], 0.12, !fine)
  if (fine) {
    const { low, court, plaza, hall } = course(), end = way[way.length - 1], U: V3 = unit([0.103, 0.995, 0])
    // Through the castle to its north wall: the station itself is not modelled.
    passage(P.dark, [C1.white], low, hall[0] - 8, hall[1] + 12, { o: end.p, n: unit([end.t[0], end.t[1], 0]) }, { o: add(At(97, 244.9), mul(U, 32.3)), n: U }, 1.5, -1.1, 2.2, [{ o: At(97, 244.9), n: U }])
    // Under the court, through the shed, and under the plaza from one timber tunnel to the other.
    passage(P.dark, [S1.dark], low, court[0] - 8, court[1] + 12, gates.court[0], gates.court[1], 1.7, -0.4, 2)
    passage(P.dark, [S1.dark], low, court[1], plaza[0], gates.shed[0], gates.shed[1], 2, -0.5, 2.2)
    passage(P.dark, [S1.dark], low, plaza[0] - 8, plaza[1] + 12, gates.plaza[0], gates.plaza[3], 1.8, -0.4, 2, [gates.plaza[1], gates.plaza[2]])
    take(P.white, C1.white); take(P.dark, S1.dark)
  }
  // Nothing runs under the datum.
  for (const p of Object.values(P)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i])
  if (!fine) console.log(`drawn ${A[A.length - 1].s.toFixed(0)} + ${B[B.length - 1].s.toFixed(0)} + ${C[C.length - 1].s.toFixed(0)} m; crest ${(Math.max(...A.map((f) => f.p[2])) + DATUM).toFixed(1)} m NHN; no column at ${lost.join(' | ') || '-'}`)
  return P
}
const META = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 27 }

if (import.meta.main) {
  for (const fine of [false, true]) {
    const P = build(fine), ride = fine ? run() : undefined, glb = writeGlb('Bobbahn', MATS.map(([n, m]) => ({ part: P[n], material: m })), META, ride), n = Object.values(P).reduce((s, p) => s + p.triangles, 0)
    if (n > (fine ? 40000 : 6500)) console.error(`too many triangles: ${n}`)
    await Bun.write(new URL(`../models/heidepark-bobbahn${fine ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
    if (ride) console.log(ride.report)
    console.log(`${fine ? 'detail' : 'low'}: ${n} triangles, ${glb.length} bytes (${MATS.map(([k]) => `${k} ${P[k].triangles}`).join(', ')})`)
  }
  console.log('anchor', toLonLat(ANCHOR).map((v) => v.toFixed(7)).join(', '), 'park frame', ORIGIN.join(', '))
}
