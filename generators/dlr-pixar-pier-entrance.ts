/**
 * The entrance of Pixar Pier, Disney California Adventure, Anaheim: procedural, CC0-1.0.
 * bun generators/dlr-pixar-pier-entrance.ts [low|detail]
 * Writes models/dlr-pixar-pier-entrance.glb and .detail.glb. Small shapes from dlr-tianas-bayou-kit.ts.
 *
 * The marquee of 2018 at the end of the bridge, PIXAR PIER between two posts with the desk lamp of Pixar's logo on top, the two
 * onion towers behind it, and the end of the pier they all stand on.
 *
 * Frame: x east, y north, z up, metres about the catalog's anchor, bearing 0. The sign faces north, over the bridge.
 *
 * MEASURED
 * - USGS 3DEP lidar (public domain), CA_CaliforniaGaps_B23, flown 10 November 2023: deck 43.6 m NAVD88 (5.5 m over the lagoon's
 *   level in the terrain), sign top 50.8, ledge of the posts 48.0, their finials 50.7 to 50.9, lamp 51.9, towers' knobs 57.1, onions
 *   4.7 m wide at 49.6, eaves 8.9 m wide at 47.1; the places of all of them, to about 0.2 m.
 * - OpenStreetMap (ODbL): the outline of the pier's end.
 * - Two photographs with a camera fitted to each: 1 to 4 pixels at 1000 wide from the west, up to 24 from the front; they confirm those heights.
 *   The profile of the towers between the lidar's points is read from the view from the west.
 * PUBLISHED: Pixar Pier opened on 23 June 2018, the lamp came that October (Wikipedia).
 *
 * LETTERING, which goes beyond "Famous signs" in STYLE.md: PIXAR PIER, traced stroke by stroke from "Pixar Pier sign.jpg" and set
 * upright by the plane's own perspective, solved from the sign's corners; so are the stars.
 *
 * ESTIMATED
 * - The back of the sign, in no photo: plain red like its edge. The entwined P's on the posts are simplified.
 * - Under the towers: eight columns each, after the west tower; the shop and bar walls behind them belong to the neighbours.
 * - The piles: their look from one photo, their number and places invented. The lamp moves; it is drawn looking out, a little down.
 * - The bulbs' spacing, and the string lights on the onions: their crossing lines from photos, their count reduced.
 * METAL AND GLASS: none. The gold is matte paint in the photos, the arcade's openings are painted blue.
 * LEFT OUT: the signs of Knick's Knacks and Lamplight Lounge (tenants), those buildings and the open gable roof between them, street lamps.
 * NIGHT: letters, stars, ball, the lamp's bulb and the bulbs of the border are lit; the string lights are lamps, seen only at
 *   night, in the close-up model, and a sparse set of pale lit beads in the low one.
 * TERRAIN: the map shows only the lagoon here, so the model brings its deck and stands on piles; y = 0 is NAVD88 38.13 m.
 * OVERLAP: the west tower stands on the corner of Lamplight Lounge (way/174875008), which the model does not draw and so does not replace.
 * A map that extrudes that outline whole, and not its parts, buries the columns and eaves of the tower.
 *
 * Photographs:
 * - Pixar Pier sign.jpg, Contributor19, 2025-02-03, CC BY 4.0: https://commons.wikimedia.org/wiki/File:Pixar_Pier_sign.jpg (letters, scrolls, lamp)
 * - Pixar Pier Entrance (Disney California Adventure Park) July 2023.JPG, Benoît Prieur, CC0: https://commons.wikimedia.org/wiki/File:Pixar_Pier_Entrance_(Disney_California_Adventure_Park)_July_2023.JPG (front)
 * - Pixar Pier Entrance (July 2022).JPG, Benoît Prieur, CC0: https://commons.wikimedia.org/wiki/File:Pixar_Pier_Entrance_(July_2022).JPG (front, posts)
 * - Pixar Pier entrance next to Lamplight Lounge.jpg, Jeremy Thompson, 2019-01-26, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Pixar_Pier_entrance_next_to_Lamplight_Lounge.jpg (from the west: towers, deck, piles)
 * - Disney California Adventure, Jeremy Thompson, 2019-01-26, CC BY 2.0: https://www.flickr.com/photos/rollercoasterphilosophy/46166162164/ and https://www.flickr.com/photos/rollercoasterphilosophy/31949703107/ (front)
 * - Disney California Adventure, Jeremy Thompson, 2020-02-26, CC BY 2.0: https://www.flickr.com/photos/rollercoasterphilosophy/49594592037/ (night)
 * - Pixarpiermarquee2019.jpg, Christopher Alexander, 2019-05-31, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Pixarpiermarquee2019.jpg (night)
 */
import { finish } from './palette'
import { Part, writeGlb, type V3 } from './mesh'
import { type Pt } from './lettering'
import { add, bar, face, plate, unit, type Place } from './dlr-tianas-bayou-kit'

const fine = (process.argv[2] ?? 'low') === 'detail'

/** In the code, places are metres east and north of -117.9203, 33.8065, and heights are NAVD88; the output moves to the anchor and to y = 0. */
const ANCHOR: Pt = [-48.5, -117], DATUM = 38.13, DECK = 43.6

const red = new Part(), blue = new Part(), cream = new Part(), gold = new Part(), path = new Part(), letters = new Part(), lantern = new Part()
const concrete = fine ? new Part() : path, stars = fine ? new Part() : gold, bulbs = fine ? new Part() : lantern, dark = fine ? new Part() : blue, ball = fine ? new Part() : gold

// ------------------------------------------------------------------------------------------------- shapes
/** A turned shape about an upright axis: `P` is [height, radius] from the bottom up. With `round` its sides are smooth, otherwise flat; `turn` is the bearing of its first corner, degrees. */
function lathe(p: Part, [x, y]: Pt, P: [number, number][], n: number, round = true, turn = 0) {
  const at = (h: number, r: number, a: number): V3 => [x + r * Math.sin(a), y + r * Math.cos(a), h], A = (i: number) => (turn * Math.PI) / 180 + (2 * Math.PI * i) / n
  // The slope of the profile at each of its points, for smooth normals.
  const N = P.map((_, k) => { const a = P[Math.max(0, k - 1)], b = P[Math.min(P.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (a[1] - b[1]) / l] })
  for (let k = 0; k + 1 < P.length; k++) for (let i = 0; i < n; i++) {
    const [z0, r0] = P[k], [z1, r1] = P[k + 1], a = A(i), b = A(i + 1), m = (a + b) / 2
    const norm = (j: number, q: number): V3 => { const t = round ? q : m; return unit([Math.sin(t) * N[j][0], Math.cos(t) * N[j][0], N[j][1]]) }
    const q: [V3, V3][] = [[at(z0, r0, a), norm(k, a)], [at(z0, r0, b), norm(k, b)], [at(z1, r1, b), norm(k + 1, b)], [at(z1, r1, a), norm(k + 1, a)]]
    for (const t of [[0, 1, 2], [0, 2, 3]]) if (!((r0 === 0 && t[1] === 1) || (r1 === 0 && t[1] === 2))) p.tri(q[t[0]][0], q[t[1]][0], q[t[2]][0], undefined, undefined, undefined, t.map((i) => q[i][1]))
  }
}
/** A flat ring or disc looking up or down. */
function disc(p: Part, [x, y]: Pt, z: number, r0: number, r1: number, n: number, up: boolean, turn = 0) {
  for (let i = 0; i < n; i++) {
    const c = [i, i + 1].map((k) => (turn * Math.PI) / 180 + (2 * Math.PI * k) / n), at = (r: number, a: number): V3 => [x + r * Math.sin(a), y + r * Math.cos(a), z]
    face(p, r0 ? [at(r0, c[0]), at(r1, c[0]), at(r1, c[1]), at(r0, c[1])] : [[x, y, z], at(r1, c[0]), at(r1, c[1])], [0, 0, up ? 1 : -1])
  }
}
/** An upright box, without its underside. */
function box(p: Part, [x, y]: Pt, hx: number, hy: number, z0: number, z1: number, under = false) {
  const c: Pt[] = [[x - hx, y - hy], [x + hx, y - hy], [x + hx, y + hy], [x - hx, y + hy]]
  for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [b[1] - a[1], a[0] - b[0], 0]) }
  face(p, c.map((q): V3 => [...q, z1]), [0, 0, 1]); if (under) face(p, c.map((q): V3 => [...q, z0]), [0, 0, -1])
}
/** A light bulb: a bead that only shows at night. */
function bulb(c: V3, r: number) {
  const o: V3[] = [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]]
  for (const k of [-1, 1]) for (let i = 0; i < 4; i++) face(bulbs, [add(c, o[i], r), add(c, o[(i + 1) % 4], r), add(c, [0, 0, k], r)], add(add(o[i], o[(i + 1) % 4]), [0, 0, k]))
}
/** A bulb on the face of the sign: pale by day, lit at night. */
function spot(at: Place, u: number, v: number, w: number, r: number) {
  const c = [[r, 0], [0, r], [-r, 0], [0, -r]].map(([a, b]) => at(u + a, v + b, w)), t = at(u, v, w + (fine ? r * 0.8 : 0)), o = at(0, 0, 1), z = at(0, 0, 0), n: V3 = [o[0] - z[0], o[1] - z[1], o[2] - z[2]]
  if (fine) for (let i = 0; i < 4; i++) face(lantern, [c[i], c[(i + 1) % 4], t], n); else face(lantern, c, n)
}
/** A path drawn as a flat band in the plane of `at`, from w0 to w1. */
function band(p: Part, P: Pt[], half: number, w0: number, w1: number, at: Place, solid: boolean) {
  const L: Pt[] = [], R: Pt[] = []
  P.forEach((q, i) => {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n: Pt = [(a[1] - b[1]) / l, (b[0] - a[0]) / l]
    L.push([q[0] + n[0] * half, q[1] + n[1] * half]); R.push([q[0] - n[0] * half, q[1] - n[1] * half])
  })
  const O = at(0, 0, 0), out = (u: number, v: number, w: number) => { const q = at(u, v, w); return [q[0] - O[0], q[1] - O[1], q[2] - O[2]] as V3 }
  for (let i = 0; i + 1 < P.length; i++) {
    face(p, [at(...L[i], w1), at(...R[i], w1), at(...R[i + 1], w1), at(...L[i + 1], w1)], out(0, 0, 1))
    if (!solid) continue
    face(p, [at(...L[i], w0), at(...R[i], w0), at(...R[i + 1], w0), at(...L[i + 1], w0)], out(0, 0, -1))
    for (const [S, k] of [[L, 1], [R, -1]] as [Pt[], number][]) { const d: Pt = [S[i][1] - S[i + 1][1], S[i + 1][0] - S[i][0]]; face(p, [at(...S[i], w0), at(...S[i + 1], w0), at(...S[i + 1], w1), at(...S[i], w1)], out(d[0] * k, d[1] * k, 0)) }
  }
}
const star = (c: Pt, r: number, turn = 0): Pt[] => Array.from({ length: 10 }, (_, i) => { const a = turn + (Math.PI * i) / 5, q = i % 2 ? r * 0.42 : r; return [c[0] + q * Math.sin(a), c[1] + q * Math.cos(a)] })

// ---------------------------------------------------------------------------------------- the pier's end
{
  const P: Pt[] = [[-54.3, -109.6], [-62.6, -118.8], [-65, -121.1], [-65, -126.7], [-43.2, -126.7], [-40.5, -125.9], [-38.2, -125.9], [-35.1, -122.5], [-35.2, -121.2], [-30.8, -121.1], [-31.1, -119.3], [-41.4, -109.8]]
  const O: Place = (u, v, w) => [u, v, w]
  plate(path, P, DECK - 0.9, DECK, O, fine, false)
  P.forEach((a, i) => { const b = P[(i + 1) % P.length]; face(concrete, [[...a, DECK - 0.9], [...b, DECK - 0.9], [...b, DECK], [...a, DECK]], [b[1] - a[1], a[0] - b[0], 0]) })
  // Its piles stand in the lagoon.
  const piles: Pt[] = [[-54.6, -110.6], [-58.4, -114.9], [-62.2, -119.1], [-64.3, -122.6], [-64.3, -126], [-41.5, -110.6], [-38, -113.8], [-34.6, -117], [-31.6, -119.9], [-36, -122.2], [-48.5, -110.4], ...(fine ? ([[-48.5, -118], [-57.4, -120.5], [-40, -119], [-52, -125.8], [-44, -125.8]] as Pt[]) : [])]
  for (const q of piles) lathe(concrete, q, [[DATUM, 0.42], [DECK - 0.9, 0.42]], fine ? 8 : 5)
  // The railing along the water.
  if (fine) for (const E of [[P[0], P[1], P[2], P[3]], [P[9], P[10], P[11]]]) for (let i = 0; i + 1 < E.length; i++) {
    const a = E[i], b = E[i + 1], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.6), at = (t: number, z: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, DECK + z]
    bar(cream, at(0, 1.1), at(1, 1.1), 0.09); bar(cream, at(0, 0.2), at(1, 0.2), 0.07)
    for (let k = 0; k <= n; k++) bar(cream, at(k / n, 0), at(k / n, 1.2), 0.11)
    for (let k = 0; k < n * 3; k++) if (k % 3) bar(cream, at(k / n / 3, 0.2), at(k / n / 3, 1.1), 0.05, 0.05, false)
  }
}

// ------------------------------------------------------------------------------------- the onion towers
function tower(c: Pt, flag: Part) {
  const n = 8, t = 22.5, N = fine ? 16 : 8
  // Eight columns with painted capitals carry a flared octagonal roof.
  for (let i = 0; i < 8; i++) {
    const a = ((t + 45 * i) * Math.PI) / 180, q: Pt = [c[0] + 3.7 * Math.sin(a), c[1] + 3.7 * Math.cos(a)]
    lathe(cream, q, [[DECK, 0.17], [45.95, 0.15]], fine ? 8 : 4)
    if (fine) { lathe(red, q, [[DECK, 0.24], [DECK + 0.75, 0.2], [DECK + 0.76, 0.15]], 8); lathe(red, q, [[45.85, 0.16], [45.95, 0.24], [46.0, 0.24]], 8) }
    lathe(blue, q, [[45.95, 0.17], [46.3, 0.24], [46.62, 0.42]], fine ? 8 : 4)
  }
  disc(cream, c, 46.6, 0, 4.25, n, false, t)
  lathe(blue, c, [[46.6, 4.25], [46.72, 4.25], [46.72, 4.45], [47.1, 4.45]], n, false, t)
  if (fine) lathe(cream, c, [[46.8, 4.47], [46.9, 4.47]], n, false, t)
  lathe(blue, c, [[47.1, 4.45], [47.3, 3.6], [47.65, 2.5], [47.98, 1.86]], n, false, t)
  lathe(blue, c, [[47.98, 1.8], [48.5, 1.8]], n, false, t)
  lathe(gold, c, [[47.95, 1.9], [48.07, 1.9], [48.08, 1.8]], n, false, t); lathe(gold, c, [[48.47, 1.8], [48.48, 1.9], [48.62, 1.92], [48.63, 1.5]], n, false, t)
  // The great onion: eight gores, each flat across and curved up, as its edges in the photos show.
  const O: [number, number][] = fine ? [[48.6, 1.86], [48.85, 2.08], [49.2, 2.26], [49.55, 2.35], [49.9, 2.34], [50.25, 2.22], [50.6, 2.02], [51, 1.75], [51.4, 1.47], [51.8, 1.2], [52.2, 0.98], [52.6, 0.8], [53.1, 0.62]] : [[48.6, 1.86], [49.1, 2.24], [49.75, 2.36], [50.4, 2.12], [51.1, 1.68], [52, 1.08], [53.1, 0.62]]
  gores(red, c, O, n, t)
  // The lantern: gold footing, an arcade, a flared cornice.
  lathe(gold, c, [[53.05, 0.66], [53.08, 0.78], [53.26, 0.78], [53.27, 0.6]], n, false, t)
  lathe(cream, c, [[53.26, 0.62], [53.86, 0.62], [54, 0.68], [54.38, 0.88]], n, false, t)
  if (fine) {
    lathe(gold, c, [[53.86, 0.63], [53.88, 0.72], [53.98, 0.72], [54, 0.68]], n, false, t)
    for (let i = 0; i < 8; i++) {
      const a = ((45 * i) * Math.PI) / 180, s = Math.sin(a), k = Math.cos(a), r = 0.62 * Math.cos(Math.PI / 8), at: Place = (u, v, w) => [c[0] + s * (r + w) + k * u, c[1] + k * (r + w) - s * u, v]
      const arch = (h: number, z0: number, z1: number): Pt[] => [[-h, z0], [h, z0], [h, z1], ...[1, 2, 3, 4, 5].map((j): Pt => [h * Math.cos((Math.PI * j) / 6), z1 + h * Math.sin((Math.PI * j) / 6)]), [-h, z1]]
      plate(gold, arch(0.15, 53.32, 53.62), 0, 0.012, at, false, false); plate(dark, arch(0.1, 53.36, 53.62), 0, 0.024, at, false, false)
      const f: Place = (u, v, w) => [c[0] + s * (0.63 + (v - 54) * 0.48 + w) + k * u, c[1] + k * (0.63 + (v - 54) * 0.48 + w) - s * u, v]
      plate(dark, [[-0.12, 54.04], [0.12, 54.04], [0.09, 54.2], [0, 54.34], [-0.09, 54.2]], 0, 0.02, f, false, false)
    }
  }
  lathe(blue, c, [[54.38, 0.9], [54.42, 0.97], [54.52, 0.97], [54.53, 0.7]], n, false, t)
  lathe(red, c, fine ? [[54.5, 0.76], [54.7, 0.88], [54.95, 0.93], [55.2, 0.88], [55.45, 0.74], [55.7, 0.5], [55.9, 0.3], [56, 0.22]] : [[54.5, 0.76], [54.95, 0.94], [55.35, 0.8], [55.75, 0.45], [56, 0.22]], N)
  lathe(blue, c, [[55.98, 0.27], [56.12, 0.16], [56.38, 0.14], [56.44, 0.2]], fine ? 10 : 5)
  lathe(gold, c, [[56.44, 0.2], [56.5, 0.31], [56.56, 0.2]], fine ? 10 : 5)
  if (fine) lathe(cream, c, [[56.54, 0.24], [56.62, 0.2], [56.7, 0.15]], 10)
  lathe(gold, c, fine ? [[56.68, 0.1], [56.76, 0.18], [56.88, 0.22], [57, 0.18], [57.09, 0.04]] : [[56.56, 0.14], [56.88, 0.24], [57.1, 0]], fine ? 10 : 5)
  // The flag and its pole.
  lathe(gold, c, [[57, 0.035], [58.8, 0.03]], 4); if (fine) lathe(gold, c, [[58.78, 0.02], [58.84, 0.07], [58.9, 0]], 6)
  const P: Pt[] = [[0, 58.68], [0.55, 58.6], [1.05, 58.55], [1.4, 58.6], [1.85, 58.42], [1.4, 58.42], [1.05, 58.28], [0.55, 58.16], [0, 58.02]]
  const wave = (u: number) => 0.1 * Math.sin(u * 3.4)
  for (const k of [-1, 1]) for (let i = 0; i < 4; i++) { const q = (i === 3 ? [P[3], P[4], P[5], P[5]] : [P[i], P[i + 1], P[7 - i], P[8 - i]]).map(([u, v]): V3 => [c[0] - u, c[1] + wave(u) + k * 0.012, v]); face(flag, i === 3 ? q.slice(0, 3) : q, [0, k, 0]) }
  // Strings of bulbs cross over the gores: they show at night.
  const R = (z: number) => { let i = 0; while (i + 2 < O.length && O[i + 1][0] < z) i++; const [a, b] = [O[i], O[i + 1]]; return a[1] + ((b[1] - a[1]) * (z - a[0])) / (b[0] - a[0]) }
  const step = fine ? 11 : 6
  for (let s = 0; s < 8; s++) for (const k of [-1, 1]) for (let i = 0; i <= step; i++) { const z = 48.9 + (4 * i) / step, a = ((t + 45 * s + (k * 90 * i) / step) * Math.PI) / 180, r = R(z) * 0.955 + 0.05; if (fine || s % 2 === 0) bulb([c[0] + r * Math.sin(a), c[1] + r * Math.cos(a), z], fine ? 0.045 : 0.07) }
  if (fine) for (let s = 0; s < 8; s++) for (let i = 0; i < 6; i++) { const a = (45 * s * Math.PI) / 180, z = 54.62 + i * 0.2, r = [0.86, 0.94, 0.95, 0.87, 0.75, 0.55][i]; bulb([c[0] + r * Math.sin(a), c[1] + r * Math.cos(a), z], 0.04) }
  if (fine) for (let s = 0; s < 8; s++) for (let i = 0; i < 7; i++) { const a = ((t + 45 * s) * Math.PI) / 180, b = ((t + 45 * s + 45) * Math.PI) / 180, k = (i + 0.5) / 7; bulb([c[0] + 4.5 * (Math.sin(a) * (1 - k) + Math.sin(b) * k), c[1] + 4.5 * (Math.cos(a) * (1 - k) + Math.cos(b) * k), 47.02], 0.05) }
}
/** Gores: flat from side to side, smooth up and down. */
function gores(p: Part, [x, y]: Pt, P: [number, number][], n: number, turn: number) {
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((k) => (turn * Math.PI) / 180 + (2 * Math.PI * k) / n), m = (a + b) / 2
    const N = P.map((_, k) => { const s = P[Math.max(0, k - 1)], e = P[Math.min(P.length - 1, k + 1)]; return unit([Math.sin(m) * (e[0] - s[0]), Math.cos(m) * (e[0] - s[0]), s[1] - e[1]]) })
    const at = (k: number, q: number): V3 => [x + P[k][1] * Math.sin(q), y + P[k][1] * Math.cos(q), P[k][0]]
    for (let k = 0; k + 1 < P.length; k++) { p.tri(at(k, a), at(k, b), at(k + 1, b), undefined, undefined, undefined, [N[k], N[k], N[k + 1]]); p.tri(at(k, a), at(k + 1, b), at(k + 1, a), undefined, undefined, undefined, [N[k], N[k + 1], N[k + 1]]) }
  }
}
tower([-39.82, -121.56], blue)
tower([-57.45, -122.7], gold)

// -------------------------------------------------------------------------------------------- the posts
const HALF = 4.8, MID = -48.5, Y = -111.95
/** The front of the sign, from the bridge: u to the reader's right, v up, w toward the reader. */
const front: Place = (u, v, w) => [MID - u, Y + w, v]
/** A panel's outline with its corners cut in, as on the posts. */
const panel = (h: number, z0: number, z1: number, c: number): Pt[] => [[-h + c, z0], [h - c, z0], [h - c, z0 + c * 0.6], [h, z0 + c], [h, z1 - c], [h - c, z1 - c * 0.6], [h - c, z1], [-h + c, z1], [-h + c, z1 - c * 0.6], [-h, z1 - c], [-h, z0 + c], [-h + c, z0 + c * 0.6]]
for (const k of [-1, 1]) {
  const c: Pt = [MID + k * HALF, Y]
  box(cream, c, 0.46, 0.46, DECK, 47.55); box(blue, c, 0.52, 0.52, DECK, 44.45)
  box(blue, c, 0.52, 0.52, 47.45, 47.72, true); box(blue, c, 0.66, 0.66, 47.72, 48, true)
  box(cream, c, 0.53, 0.53, 48, 49.3); box(blue, c, 0.64, 0.64, 49.3, 49.48, true); box(blue, c, 0.5, 0.5, 49.48, 49.56)
  for (const side of [0, 1, 2, 3]) {
    const a = (side * Math.PI) / 2, s = Math.sin(a), q = Math.cos(a), at = (d: number): Place => (u, v, w) => [c[0] + s * (d + w) - q * u, c[1] + q * (d + w) + s * u, v]
    // The sign's end covers the inner side of the box.
    const inner = (side === 1 && k < 0) || (side === 3 && k > 0)
    if (fine) {
      for (const [h, z0, z1, d] of [[0.36, 44.7, 47.25, 0.46], ...(inner ? [] : [[0.43, 48.1, 49.2, 0.53]])]) { plate(blue, panel(h, z0, z1, 0.1), 0, 0.012, at(d), false, false); plate(cream, panel(h - 0.035, z0 + 0.035, z1 - 0.035, 0.1), 0, 0.022, at(d), false, false) }
      if (!inner) {
        for (const [a, b] of [[[-0.3, 48.16], [0.1, 49.14]], [[-0.1, 48.16], [0.3, 49.14]], [[0.3, 48.16], [-0.1, 49.14]], [[0.1, 48.16], [-0.3, 49.14]]] as [Pt, Pt][]) band(gold, [a, b], 0.012, 0, 0.026, at(0.53), false)
        // The entwined P's: a heart of two bowls on two short stems.
        const w = at(0.53), H = 48.72
        for (const m of [-1, 1]) {
          band(gold, [[m * 0.06, H - 0.28], [m * 0.05, H + 0.02], [m * 0.09, H + 0.16], [m * 0.2, H + 0.2], [m * 0.3, H + 0.12], [m * 0.29, H - 0.02], [m * 0.2, H - 0.09], [m * 0.07, H - 0.13]], 0.05, 0.02, 0.08, w, true)
          band(gold, [[m * 0.02, H - 0.27], [m * 0.18, H - 0.25]], 0.03, 0.02, 0.08, w, true)
        }
      }
    } else if (!inner) {
      // From afar the emblem is a bronze heart.
      plate(gold, [[0, 48.4], [0.16, 48.5], [0.32, 48.78], [0.2, 48.95], [0, 48.88], [-0.2, 48.95], [-0.32, 48.78], [-0.16, 48.5]], 0, 0.03, at(0.53), false, false)
      band(blue, [[0, 44.7], [0, 47.25]], 0.24, 0, 0.012, at(0.46), false); band(cream, [[0, 44.78], [0, 47.17]], 0.18, 0, 0.024, at(0.46), false)
    }
    if (fine) for (let i = 0; i < 6; i++) bulb(at(0.68)(-0.6 + i * 0.24, 47.95, 0), 0.04)
  }
  const n = fine ? 14 : 8
  lathe(blue, c, [[49.55, 0.3], [49.62, 0.28]], n)
  lathe(red, c, fine ? [[49.6, 0.26], [49.7, 0.37], [49.86, 0.42], [50, 0.38], [50.14, 0.27], [50.24, 0.17]] : [[49.6, 0.28], [49.86, 0.43], [50.05, 0.35], [50.24, 0.17]], n)
  lathe(blue, c, [[50.22, 0.16], [50.25, 0.24], [50.32, 0.24], [50.36, 0.16]], n); if (fine) lathe(cream, c, [[50.3, 0.19], [50.4, 0.19]], n)
  lathe(blue, c, [[50.38, 0.16], [50.4, 0.23], [50.45, 0.17]], n)
  lathe(red, c, fine ? [[50.43, 0.16], [50.5, 0.22], [50.57, 0.22], [50.66, 0.13]] : [[50.43, 0.17], [50.55, 0.23], [50.67, 0.12]], n)
  lathe(blue, c, [[50.66, 0.12], [50.68, 0.16], [50.72, 0.1]], n)
  lathe(cream, c, [[50.7, 0.1], [50.82, 0.06]], n); lathe(gold, c, [[50.81, 0.05], [50.86, 0.08], [50.93, 0]], fine ? 8 : 5)
}

// --------------------------------------------------------------------------------------------- the sign
const W0 = -0.62, W1 = 0.62
/** Half of the sign's outline, from the middle of its top round to the middle of its foot. */
const n1 = fine ? 5 : 2, curve = (a: Pt, c: Pt, b: Pt): Pt[] => Array.from({ length: n1 }, (_, i) => { const t = (i + 1) / n1, s = 1 - t; return [s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]] })
const TOP: Pt[] = [[0, 50.78], ...(fine ? ([[0.7, 50.77]] as Pt[]) : []), [1.36, 50.72], [1.38, 50.6], ...(fine ? ([[2.3, 50.4]] as Pt[]) : []), [3.12, 50.12], [3.12, 50.02], ...curve([3.12, 50.02], [3.14, 49.86], [3.36, 49.8]), [3.38, 49.62], ...curve([3.38, 49.62], [3.48, 49.18], [3.95, 48.98]), [4.27, 48.88], [4.27, 48.04]]
const FOOT: Pt[] = (fine ? [3.4, 2.5, 1.6, 0.8, 0] : [2.6, 1.3, 0]).map((u): Pt => [u, 48.78 - 0.74 * (u / 4.27) ** 2])
const halfRing = [...TOP, ...FOOT], RING: Pt[] = [...halfRing, ...halfRing.slice(1, -1).reverse().map(([u, v]): Pt => [-u, v])].reverse()
/** The outline drawn in by d. */
const inset = (P: Pt[], d: number): Pt[] => {
  const area = P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0), k = area > 0 ? d : -d
  return P.map((p, i) => {
    const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length], u = [p[0] - a[0], p[1] - a[1]], w = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u) || 1, lw = Math.hypot(...w) || 1
    const m = [-u[1] / lu - w[1] / lw, u[0] / lu + w[0] / lw], l = m[0] ** 2 + m[1] ** 2, s = Math.min(3, 2 / Math.max(l, 0.5))
    return [p[0] + m[0] * k * s, p[1] + m[1] * k * s]
  })
}
plate(blue, RING, W1 - 0.1, W1, front); plate(red, RING, W0, W1 - 0.1, front, true)
plate(gold, inset(RING, 0.17), W1, W1 + 0.012, front, false, false)
const field = inset(RING, fine ? 0.21 : 0.22); plate(cream, field, W1, W1 + 0.024, front, false, false)
const inside = (q: Pt, P = field) => { let r = false; P.forEach(([a, b], i) => { const [c, d] = P[(i + 1) % P.length]; if (b > q[1] !== d > q[1] && q[0] < ((c - a) * (q[1] - b)) / (d - b) + a) r = !r }); return r }
{
  // Bulbs run round the blue border.
  const C = inset(RING, 0.085), gap = fine ? 0.14 : 0.27
  let s = 0
  C.forEach((a, i) => { const b = C[(i + 1) % C.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (; s < l; s += gap) spot(front, a[0] + ((b[0] - a[0]) * s) / l, a[1] + ((b[1] - a[1]) * s) / l, W1 + 0.02, fine ? 0.045 : 0.065); s -= l })
}
if (fine) {
  // The lattice of gold lines, each clipped to the field.
  for (const k of [-1, 1]) for (let c = -5.6; c <= 5.6; c += 0.62) {
    const P: Pt[] = []; for (let v = 48; v <= 50.8; v += 0.02) { const q: Pt = [c + k * (v - 49.4) * 0.5, v]; if (inside(q)) P.push(q) }
    if (P.length > 3) band(gold, [P[0], P[P.length - 1]], 0.014, 0, W1 + 0.034, front, false)
  }
}
/** Places on the photo "Pixar Pier sign.jpg" to places on the sign, by the plane's own perspective, solved from its corners. */
const toSign: (x: number, y: number) => Pt = (() => {
  const C: [number, number, number, number][] = [[672, 397, -1.38, 50.62], [1203, 366, 1.38, 50.62], [343, 487, -3.12, 50.12], [1559, 414, 3.12, 50.12], [108, 926, -4.27, 48.04], [1816, 872, 4.27, 48.04], [950, 737, 0, 48.78], [297, 548, -3.38, 49.75], [1613, 470, 3.38, 49.75]]
  const A: number[][] = [], S = (x: number) => (x - 960) / 960, T = (y: number) => (y - 640) / 960
  for (const [x, y, u, v0] of C) { const a = S(x), b = T(y), v = v0 - 49.4; A.push([a, b, 1, 0, 0, 0, -u * a, -u * b, u], [0, 0, 0, a, b, 1, -v * a, -v * b, v]) }
  const M = Array.from({ length: 8 }, (_, i) => Array.from({ length: 9 }, (_, j) => A.reduce((s, r) => s + r[i] * r[j], 0)))
  for (let i = 0; i < 8; i++) { let p = i; for (let r = i; r < 8; r++) if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r; [M[i], M[p]] = [M[p], M[i]]; for (let r = 0; r < 8; r++) if (r !== i) { const f = M[r][i] / M[i][i]; for (let c = i; c < 9; c++) M[r][c] -= f * M[i][c] } }
  const h = M.map((r, i) => r[8] / r[i])
  return (x, y) => { const a = S(x), b = T(y), w = h[6] * a + h[7] * b + 1; return [(h[0] * a + h[1] * b + h[2]) / w, 49.4 + (h[3] * a + h[4] * b + h[5]) / w] }
})()
/** The letters' strokes as flat shapes that overlap, traced at twice the photo's size from 330, 400 (PIXAR) and 1000, 400 (PIER). */
const PIXAR = [
  [150, 440, 120, 462, 85, 445, 65, 400, 75, 340, 120, 268, 180, 225, 250, 205, 320, 222, 365, 262, 383, 320, 375, 385, 340, 430, 290, 465, 238, 488, 240, 430, 275, 395, 297, 345, 293, 305, 270, 285, 235, 278, 190, 290, 155, 318, 137, 355, 138, 385, 155, 400, 160, 425],
  [165, 350, 200, 335, 235, 300, 262, 290, 255, 330, 240, 430, 235, 500, 232, 605, 240, 628, 205, 645, 175, 690, 130, 700, 95, 690, 130, 660, 155, 600, 163, 540, 163, 480],
  [168, 480, 125, 500, 105, 530, 103, 552, 118, 565, 135, 540, 168, 520],
  [402, 250, 505, 240, 512, 262, 490, 285, 470, 535, 482, 555, 378, 570, 385, 550, 400, 535, 412, 285, 405, 268],
  [530, 235, 622, 222, 632, 250, 690, 380, 728, 485, 742, 503, 640, 522, 645, 500, 600, 400, 560, 260],
  [655, 215, 752, 202, 765, 215, 735, 245, 690, 340, 640, 430, 600, 505, 608, 525, 508, 545, 525, 520, 580, 420, 650, 290, 668, 235],
  [835, 185, 890, 180, 878, 260, 865, 420, 855, 470, 862, 485, 770, 500, 785, 475, 800, 440, 850, 240],
  [880, 180, 945, 172, 975, 320, 1000, 445, 1018, 468, 918, 485, 922, 460, 900, 330],
  [858, 362, 912, 365, 916, 420, 858, 410],
  [860, 362, 790, 360, 770, 345, 778, 320, 803, 325, 805, 295, 770, 284, 732, 305, 718, 345, 735, 385, 775, 402, 862, 410],
  [1048, 168, 1130, 158, 1128, 440, 1140, 468, 1045, 478, 1058, 450, 1065, 190],
  [1122, 157, 1190, 158, 1240, 180, 1263, 225, 1258, 275, 1225, 320, 1165, 345, 1122, 348, 1122, 302, 1165, 290, 1187, 262, 1185, 235, 1165, 222, 1122, 222],
  [1150, 340, 1218, 318, 1230, 365, 1255, 395, 1285, 412, 1305, 402, 1328, 425, 1318, 465, 1285, 485, 1240, 478, 1205, 450, 1175, 400],
], PIER = [
  [170, 270, 145, 290, 105, 285, 78, 245, 75, 190, 100, 125, 150, 85, 215, 65, 290, 68, 350, 95, 395, 140, 412, 200, 400, 265, 360, 320, 310, 350, 268, 368, 272, 290, 310, 255, 325, 205, 315, 160, 285, 135, 235, 130, 190, 140, 158, 170, 148, 210, 170, 238],
  [180, 190, 225, 175, 280, 152, 287, 170, 272, 290, 272, 480, 288, 495, 240, 515, 200, 550, 155, 552, 130, 528, 165, 500, 187, 440, 190, 310],
  [195, 315, 155, 325, 130, 350, 128, 385, 150, 400, 165, 375, 195, 365],
  [432, 152, 535, 158, 540, 180, 522, 200, 525, 450, 540, 470, 432, 468, 442, 445, 445, 190],
  [582, 165, 660, 168, 668, 480, 580, 472, 595, 445, 600, 195],
  [640, 166, 770, 172, 785, 270, 765, 258, 740, 235, 640, 232], [640, 292, 700, 290, 735, 272, 742, 385, 700, 352, 640, 350], [640, 420, 700, 425, 760, 420, 785, 430, 780, 495, 640, 478],
  [820, 185, 900, 185, 905, 480, 918, 510, 825, 505, 835, 470, 838, 205],
  [890, 185, 960, 192, 1020, 225, 1050, 280, 1045, 330, 1010, 370, 960, 392, 890, 400, 890, 340, 940, 335, 968, 300, 960, 265, 930, 250, 890, 250],
  [915, 392, 985, 372, 1005, 430, 1040, 490, 1090, 525, 1130, 520, 1155, 550, 1152, 590, 1110, 620, 1055, 610, 1000, 570, 960, 500],
]
for (const [L, x0] of [[PIXAR, 330], [PIER, 1000]] as [number[][], number][]) for (const s of L) {
  let P = Array.from({ length: s.length / 2 }, (_, i) => toSign(x0 + s[i * 2] / 2, 400 + s[i * 2 + 1] / 2))
  // From afar every other point of a long curve is enough.
  if (!fine && P.length > 14) P = P.filter((_, i) => i % 2 === 0 || i === P.length - 1)
  if (fine) { plate(gold, inset(P, -0.03), W1 + 0.02, W1 + 0.13, front); plate(letters, P, W1, W1 + 0.142, front, false, false) } else plate(letters, inset(P, -0.02), W1, W1 + 0.1, front, false, false)
}
// The stars round the words, at their places on the photo.
const STARS: [number, number, number][] = [[230, 790, 34], [320, 687, 25], [255, 722, 14], [330, 775, 14], [367, 715, 13], [353, 570, 13], [512, 737, 24], [582, 716, 14], [690, 714, 14], [824, 694, 13], [874, 679, 14], [1013, 660, 24], [533, 497, 14], [631, 488, 24], [702, 460, 15], [768, 468, 23], [877, 460, 14], [990, 462, 34], [1195, 437, 15], [1287, 461, 14], [1364, 460, 24], [1462, 478, 15], [1545, 516, 15], [1567, 599, 26], [1597, 648, 15], [1232, 681, 25], [1351, 710, 14], [1413, 697, 14], [1682, 713, 38], [1596, 745, 14], [1742, 760, 14]]
for (const [x, y, r] of STARS) if (fine || r > 20) { const c = toSign(x, y), q = toSign(x + r, y); plate(stars, star(c, Math.hypot(q[0] - c[0], q[1] - c[1]) * 1.05, fine ? (x % 7) * 0.1 - 0.3 : 0), W1, W1 + (fine ? 0.07 : 0.05), front, false, fine) }

// ------------------------------------------------------------------------- under the sign: scrolls, the ball
{
  const c: Pt = [0, 48.27], r = 0.29, circle = (k: number, m: number): Pt[] => Array.from({ length: m }, (_, i) => [c[0] + k * Math.cos((2 * Math.PI * i) / m), c[1] + k * Math.sin((2 * Math.PI * i) / m)])
  plate(fine ? blue : ball, circle(r, fine ? 24 : 12), 0.28, 0.46, front, true); if (fine) plate(ball, circle(r - 0.02, 24), 0.3, 0.472, front, false, false)
  plate(red, star(c, 0.2), 0.3, 0.49, front, false, false); bar(blue, front(0, 48.5, 0.37), front(0, 48.8, 0.37), 0.05)
  // Four waves a side: each a stem that ends in a curl, smaller outwards.
  const curl = (m: Pt, r: number, from: number, turns: number, k: number): Pt[] => { const N = Math.round((fine ? 12 : 6) * turns); return Array.from({ length: N + 1 }, (_, i) => { const a = from + (2 * Math.PI * turns * i) / N * k, q = r * (1 - (0.72 * i) / N); return [m[0] + q * Math.cos(a), m[1] + q * Math.sin(a)] }) }
  for (const s of [-1, 1]) {
    const S: Pt[][] = [
      curl([0.72, 48.38], 0.3, Math.PI * 0.95, 1.35, -1),
      [...curl([1.5, 48.25], 0.24, Math.PI * 1.9, 1.15, -1).reverse(), [1.72, 48.36], [1.5, 48.56], [1.15, 48.62], [0.9, 48.66]].slice(0, 99) as Pt[],
      [[1.42, 48.02], [1.75, 48.02], [2.1, 48.2], [2.5, 48.3], [2.85, 48.22]], curl([2.05, 48.38], 0.15, Math.PI * 1.5, 1, 1),
      [...curl([3.0, 48.07], 0.16, Math.PI * 0.5, 1.1, 1).reverse(), [3.3, 48.12], [3.6, 48.1], [3.78, 47.96]], curl([3.72, 47.96], 0.1, 0.4, 0.8, 1),
    ]
    for (const P of S) {
      const Q = P.map(([u, v]): Pt => [u * s, v]); band(blue, Q, 0.085, 0.24, 0.46, front, fine)
      if (fine) for (let i = 0; i + 1 < Q.length; i++) { const l = Math.hypot(Q[i + 1][0] - Q[i][0], Q[i + 1][1] - Q[i][1]), m = Math.max(1, Math.round(l / 0.13)); for (let j = 0; j < m; j++) spot(front, Q[i][0] + ((Q[i + 1][0] - Q[i][0]) * j) / m, Q[i][1] + ((Q[i + 1][1] - Q[i][1]) * j) / m, 0.465, 0.03) }
    }
  }
}

// ------------------------------------------------------------------------------------------ the desk lamp
{
  const at = (u: number, v: number, w = 0): V3 => front(u, v, w), t = fine ? 0.045 : 0.09
  lathe(cream, [MID, Y], [[50.76, 0.32], [50.84, 0.28], [50.86, 0]], fine ? 16 : 8)
  const A = at(0, 50.84), B = at(-0.24, 51.22, -0.04), C = at(0.1, 51.62, 0.02)
  if (fine) {
    for (const d of [-0.06, 0.06]) { const o = (p: V3): V3 => [p[0], p[1] + d, p[2]]; bar(cream, o(A), o(B), t); bar(cream, o(B), o(C), t); bar(cream, add(o(A), [-0.13, 0, 0.06]), add(o(B), [-0.1, 0, 0.05]), t * 0.8); bar(cream, add(o(B), [-0.09, 0, 0.1]), add(o(C), [-0.1, 0, -0.02]), t * 0.8) }
    for (const p of [A, B, C]) bar(cream, [p[0], p[1] - 0.09, p[2]], [p[0], p[1] + 0.09, p[2]], 0.08)
  } else { bar(cream, A, B, t); bar(cream, B, C, t) }
  // The shade looks out over the bridge, a little down.
  const d = unit([0.12, 0.96, -0.12]), x = unit([d[1], -d[0], 0]), y = unit([x[1] * d[2] - x[2] * d[1], x[2] * d[0] - x[0] * d[2], x[0] * d[1] - x[1] * d[0]]), O = add(C, [0, -0.1, 0.16]), n = fine ? 20 : 10
  const ring = (s: number, r: number, i: number): V3 => { const a = (2 * Math.PI * i) / n; return add(add(add(O, d, s), x, r * Math.cos(a)), y, r * Math.sin(a)) }, S: [number, number][] = [[-0.12, 0], [-0.12, 0.11], [0.06, 0.13], [0.16, 0.24], [0.38, 0.34]]
  for (let i = 0; i < n; i++) {
    const mid = (s: number) => add(ring(s, 1, i), ring(s, 1, i + 1)), out = (s: number) => add(mid(s), add(O, d, s), -2)
    for (let k = 0; k + 1 < S.length; k++) { const q = [ring(...S[k], i), ring(...S[k], i + 1), ring(...S[k + 1], i + 1), ring(...S[k + 1], i)]; face(cream, k ? q : q.slice(1), k ? add(out(S[k][0]), d, -0.9) : add([0, 0, 0], d, -1)); if (k > 1) face(cream, q, add(add([0, 0, 0], out(S[k][0]), -1), d, 0.9)) }
    face(cream, [ring(0.07, 0, i), ring(0.07, 0.13, i), ring(0.07, 0.13, i + 1)], d)
  }
  const G = add(O, d, 0.2), R = 0.14, m = fine ? 5 : 3
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const p = (a: number, k: number): V3 => { const b = (2 * Math.PI * k) / n, c = (a * Math.PI) / m; return add(add(add(G, d, R * Math.cos(c)), x, R * Math.sin(c) * Math.cos(b)), y, R * Math.sin(c) * Math.sin(b)) }, q = [p(j, i), p(j, i + 1), p(j + 1, i + 1), p(j + 1, i)]; face(lantern, j ? q : q.slice(1), add(add(q[0], q[2]), G, -2)) }
}

// ------------------------------------------------------------------------------------------------ writing
const all = [red, blue, cream, gold, path, letters, lantern, ...(fine ? [concrete, stars, bulbs, dark, ball] : [])]
for (const p of all) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ANCHOR[0]; p.pos[i + 1] -= DATUM; p.pos[i + 2] += ANCHOR[1] }
/** The faces of the sign and the onions stand in the light of their own bulbs. */
const glow = (k: number) => (p: V3) => (p[2] > 47.4 - DATUM ? k : 0)
const id = 'dlr-pixar-pier-entrance', glb = writeGlb(id, [
  { part: red, material: { ...finish('onion-red', 0xb5434c, 0.7), floodlight: glow(0.3) } },
  { part: blue, material: { ...finish('pier-blue', 0x3a83a8, 0.75), floodlight: glow(0.15) } },
  { part: cream, material: { ...finish('pier-cream', 0xeee6d3), floodlight: glow(0.18) } },
  { part: gold, material: finish('pier-gold', 0xc99a58, 0.7) },
  { part: path, material: finish('path', 0xb9b2a6) },
  { part: letters, material: finish('neon-pier-letters', 0x93283d, 0.6) },
  { part: lantern, material: finish('neon-lantern', 0xf1ece0, 0.5) },
  ...(fine ? [
    { part: concrete, material: finish('pier-concrete', 0xb3a893) },
    { part: stars, material: finish('neon-star', 0xeadb8c, 0.6) },
    { part: bulbs, material: finish('lamp', 0xe9c9b4, 0.6) },
    { part: dark, material: finish('arcade-blue', 0x376781) },
    { part: ball, material: finish('neon-ball', 0xefc62f, 0.6) },
  ] : []),
])
const file = `models/${id}${fine ? '.detail' : ''}.glb`
await Bun.write(new URL(`../${file}`, import.meta.url), glb)
console.log(file, all.reduce((s, p) => s + p.triangles, 0), 'triangles', glb.length, 'bytes', all.map((p) => p.triangles).join(' '))
