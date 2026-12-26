/**
 * Herz Jesu, Cologne (Zülpicher Platz). Neo-Gothic church by Friedrich von Schmidt, 1893-1900, tower 1906-09 by Wilhelm Hospelt. The tower and three
 * bays of the nave survived the war; in place of transept and choir stands a hall of concrete frames with brick and
 * glass, and on the lower walls of the old choir a chapel with a low hipped roof. The low sacristy wing and the
 * flat-roofed rooms beside the chapel are joined to it and belong to the model.
 *
 * Frame: x to the right of the nave seen from the tower (south-east), y along the nave to the chapel (north-east),
 * z up, metres. y = 0 of the model is 50.6 m above sea level, the pavement at the tower; the ground rises to about
 * 1.2 m at the sacristy, so walls run down to 0 there too.
 *
 * Measured
 * - Outlines: OSM ways 27610708, 1489103006 and 1489103007 (ODbL).
 * - Roofs: surface model of Geobasis NRW (Datenlizenz Deutschland Zero 2.0): ridge 26.4, eaves of the nave 21.3, side
 *   gables of the hall 24.5 with valleys at 23.5, stair turrets 26.9, chapel 11 to 14.3, sacristy ridge 5.9;
 *   the skylights and the flat rooms also from the orthophoto.
 * - Tower: camera pose fitted to the photo by Tohma against the plan and the roof heights: portal gable 13.6, lower
 *   gallery 21.3, clocks 31.35, upper gallery 33.2, gablets 53.6, foot of the spire 53.9. The surface model has
 *   points on the spire up to 77.9 and gives its slope; the top of the flower, 81.8, follows from both (about 1 m).
 * - North-west transept: pose fitted to photo (4) by Cmcmcm1 (about 0.5 m). Rows of the concrete frame: photo (4) and
 *   photo 02 by Hummel; one set of rows serves both brick walls and lies up to 0.8 m off the second photo.
 * Estimated
 * - Depths of reveals and buttresses, the side of the tower towards the nave, the end of the nave in raw brick
 *   beside the hall, windows and rooms of the sacristy, the position of the clock hands. The sills of the chapel and
 *   the step and doors of the hall are raised to clear the drawn terrain.
 * Simplified
 * - Statues and reliefs are plain shapes, the openwork screens of the hall have round holes instead of their
 *   leaves and grapes, the glass has no pattern. The statue in the garden stands apart and is left out.
 * - Only the windows glow at night: no licensed night photo was found.
 *
 * Photos (Wikimedia Commons)
 * - "Herz-Jesu-Kirche Cologne.jpg", Tohma, CC BY-SA 4.0
 * - "Herz-Jesu-Kirche Köln-0383.jpg", Raimond Spekking, CC BY-SA 4.0
 * - "Köln, Herz Jesu (Außenansicht) (1).jpg" to "(4).jpg", Cmcmcm1, CC BY-SA 4.0
 * - "Herz-Jesu-Kirche (Köln) 01.jpg" to "03.jpg", Thomas Hummel, CC BY-SA 4.0
 * - "Herz-Jesu, Zülpicher-Platz, Köln, Südost.jpg", Carolus Ludovicus, CC BY-SA 3.0 de
 * - "Herz-Jesu, Zülpicher-Platz, Köln, Südportal.jpg", Carolus Ludovicus, CC BY-SA 2.0 de
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { annulus, pierced, wall } from './cologne-st-severin'
import { archTop, buttress, drop, gothicKit, post } from './cologne-st-agnes'

const TX = 0.3, TY = -36 // the middle of the tower
const DEG = Math.PI / 180
const RIDGE = 26.4, SLOPE = 0.425 // the main roof; the side gables of the hall rise from a valley at VX to a ridge at SX
const VX = 7.9, SX = 11.1
const roofAt = (x: number) => { const a = Math.abs(x), v = RIDGE - SLOPE * VX; return a <= VX ? RIDGE - SLOPE * a : a <= SX ? v + 0.4 * (a - VX) : v + 0.4 * (SX - VX) - 0.43 * (a - SX) }

const naveAt = (x: number) => RIDGE - SLOPE * Math.abs(x)

/** A level facet: s is x, z is y, the depth is the height. */
const LEVEL = { w: 1, round: false, at: (s: number, z: number, d: number): V3 => [s, z, d], l: () => 0, r: () => 1, n: () => [0, 0, 1] } as unknown as Facet

export function build(hi: boolean) {
  const stone = new Part(), dark = new Part(), concrete = new Part(), brick = new Part(), white = new Part(), glass = new Part()
  const { S, tracery, win, pinnacle, flower, coping, chevron, rail, statue, canopy, string, plinth } = gothicKit(hi)
  const P = { wall: stone, bars: stone, glass }, PD = { wall: stone, bars: stone, glass: dark }
  const at = (f: Facet, s: number, d: number) => f.at(s, 0, d).slice(0, 2) as XY
  const poly = (l: XY[], z: number): V3[] => l.map(([x, y]) => [x, y, z])
  /** A wall that looks to the side e, at |x|, with s as a function of y. */
  const side = (e: number, x: number, y0: number, y1: number) => ({ f: e > 0 ? wall(x, y0, x, y1) : wall(-x, y1, -x, y0), s: (y: number) => (e > 0 ? y - y0 : y1 - y) })
  /** The same looking along the nave: south (to the tower) or north. */
  const across = (e: number, south: boolean, x0: number, x1: number, y: number) => { const a = e > 0 ? x0 : -x1, b = e > 0 ? x1 : -x0; return { f: south ? wall(a, y, b, y) : wall(b, y, a, y), s: (x: number) => (south ? e * x - a : b - e * x) } }
  const box = (p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) => pierced(p, f, K.rect(Math.min(s0, s1), Math.max(s0, s1), z0, z1), [], d0, d1)
  /** Drip courses and copings of the weathered steps. */
  const course = (z: number, o = 0.16): [number, number][] => (hi ? [[0, z - 0.2], [o, z - 0.05], [o, z + 0.06], [0, z + 0.2]] : [[0, z - 0.2], [o, z], [0, z + 0.2]])

  // ==================================================================== the tower
  const sq = (h: number): XY[] => [[TX - h, TY - h], [TX + h, TY - h], [TX + h, TY + h], [TX - h, TY + h]]
  const A = K.walls(sq(5), true), GAL = 21.3 // 0 the front (south-west), 1, 2, 3 round to the left
  A.forEach((f, k) => {
    const c = 5, H: Contour[] = []
    if (k !== 2) {
      H.push(win(P, f, 0, { c, w: k ? 1.9 : 3.2, z0: k ? 11.4 : 11.9, zs: k ? 16.6 : 16.5, rise: k ? 1.9 : 2.9, n: k ? 2 : 3, splay: 0.4, depth: S(0.55, 0.35) }))
      if (k && hi) H.push(win(P, f, 0, { c, w: 0.75, z0: 5.0, zs: 6.4, rise: 0.75, splay: 0.2 }))
      if (hi) for (const z of [3.9, 9.3]) for (const [a, b] of k ? [[1.4, 8.6]] : [[1.4, 1.5]]) if (b - a > 1) K.moulding(stone, [at(f, a, 0), at(f, b, 0)], false, course(z))
      if (k) K.moulding(dark, [at(f, 1.4, 0), at(f, 8.6, 0)], false, plinth(0.16, 1.3))
    }
    K.plate(stone, f, K.whole(f, 0, GAL), H)
    // the two buttresses at the ends of each side
    for (const [a, b] of [[-0.95, 1.45], [8.55, 10.95]] as XY[]) {
      buttress(stone, f, a, b, hi ? [[1.4, 0], [1.4, 9.2], [1.15, 10.3], [1.15, 16.8], [0.98, 17.8], [0.98, GAL - 0.1], [0, GAL - 0.1]] : [[1.4, 0], [1.4, 9.2], [1.1, 10.3], [0.98, GAL - 0.1], [0, GAL - 0.1]])
      pierced(dark, f, K.rect(a - 0.1, b + 0.1, 0, 1.35), [], 0, 1.52)
      if (hi) for (const [z, o] of [[3.9, 1.4], [9.2, 1.4], [16.8, 1.15]]) pierced(stone, f, K.rect(a - 0.09, b + 0.09, z - 0.1, z + 0.09), [], 0, o + 0.1)
      if (k !== 2) { const [x, y] = at(f, (a + b) / 2, 0.62); pinnacle(stone, x, y, S(0.34, 0.36), GAL - 0.15, 27.6, { share: 0.42, rings: 4 }) }
    }
    if (k !== 2) { // the lower gallery on its corbels
      K.moulding(stone, [at(f, 1.4, 0), at(f, 8.6, 0)], false, hi ? [[0, GAL - 0.45], [0.42, GAL - 0.1], [0.42, GAL + 0.12], [0, GAL + 0.12]] : [[0, GAL - 0.45], [0.42, GAL], [0.42, GAL + 0.12], [0, GAL + 0.12]])
      rail(stone, f, 1.42, 8.58, GAL + 0.12, 22.8, 11, { arches: true, d: 0.36, t: 0.2 })
    }
  })
  if (hi) for (const s of [2.35, 7.65]) pierced(stone, A[0], [[s - 0.42, 18.2], [s, 17.75], [s + 0.42, 18.2], [s + 0.42, 19.2], [s - 0.42, 19.2]], [], -0.02, 0.14) // two shields
  const B = K.walls(sq(4.75), true), UG = 33.2
  K.roofSlab(stone, poly(sq(5.35), GAL + 0.02), 0.2)
  B.forEach((f, k) => {
    const c = 4.75, z = 31.35, H: Contour[] = hi && k !== 2 ? [K.sink(stone, f, K.rect(c - 0.13, c + 0.13, 25.9, 28), 0, 0.3, [], dark), K.sink(stone, f, K.rect(c - 0.4, c + 0.4, 22.85, 23.8), 0, 0.3, [], dark)] : []
    K.plate(stone, f, K.whole(f, GAL, UG + 0.6), H)
    for (const [a, b] of [[-0.45, 1.6], [7.9, 9.95]] as XY[]) {
      buttress(stone, f, a, b, hi ? [[0.8, GAL], [0.8, 28.8], [0.45, 29.9], [0.45, 34.2], [0, 34.2]] : [[0.8, GAL], [0.8, 28.8], [0.45, 29.9], [0.45, 34.2], [0, 34.2]])
      if (hi) { pierced(stone, f, K.rect(a - 0.08, b + 0.08, 28.72, 28.9), [], 0, 0.89); pierced(stone, f, [[a, 34.1], [b, 34.1], [(a + b) / 2, 35.6]], [], -0.4, 0.45); const [x, y] = at(f, (a + b) / 2, 0.2); flower(stone, x, y, 35.4, 0.8, 0.2) }
    }
    if (k !== 2) {
      if (hi) K.moulding(stone, [at(f, 1.6, 0), at(f, 7.9, 0)], false, course(29.4))
      annulus(dark, f, c, z, 0, 1.5, -0.02, 0.1, S(24, 10)); annulus(white, f, c, z, 0, 0.62, -0.02, 0.2, S(16, 8))
      if (hi) { // numerals and hands
        for (let i = 0; i < 12; i++) { const a = i * 30 * DEG, u = [Math.cos(a), Math.sin(a)], v = 0.055; K.bar(white, f, [c + u[0] * 0.86 + u[1] * v, z + u[1] * 0.86 - u[0] * v], [c + u[0] * 1.36 + u[1] * v, z + u[1] * 1.36 - u[0] * v], 2 * v, 0.08, 0.18) }
        for (const [a, l, h] of [[84, 1.2, 0.09], [58, 0.8, 0.13]]) { const u = [Math.cos(a * DEG), Math.sin(a * DEG)]; K.bar(dark, f, [c - u[0] * 0.2 + (u[1] * h) / 2, z - u[1] * 0.2 - (u[0] * h) / 2], [c + u[0] * l + (u[1] * h) / 2, z + u[1] * l - (u[0] * h) / 2], h, 0.15, a > 60 ? 0.27 : 0.35) }
      }
    }
    // the upper gallery, canted back to the buttresses
    const g: XY[] = [at(f, 1.55, 0.4), at(f, 2.3, 1.0), at(f, 7.2, 1.0), at(f, 7.95, 0.4)], G = K.walls(g)
    K.roofSlab(stone, [...poly([at(f, 1.55, -0.3), ...g, at(f, 7.95, -0.3)], UG + 0.55)], S(0.4, 0.5))
    if (hi) { K.moulding(stone, g, false, [[-0.5, UG - 0.35], [0.02, UG + 0.15], [0.14, UG + 0.3], [0.14, UG + 0.58], [-0.1, UG + 0.6]]); G.forEach((q, i) => { const n = i === 1 ? 5 : 1; for (let j = 0; j < n; j++) K.bar(stone, q, [q.w * ((j + 0.5) / n) - 0.13, UG - 0.45], [q.w * ((j + 0.5) / n) + 0.13, UG - 0.45], 0.55, -0.55, 0.0, 't') }) }
    G.forEach((q, i) => rail(stone, q, 0, q.w, UG + 0.6, 35.1, i === 1 ? 5 : 1, { t: 0.2 }))
  })

  K.roofSlab(stone, poly(sq(4.7), UG + 0.4), 0.2)
  // ---- the octagon
  const R = 4.65, OT = 53.9, oct = (r: number) => K.ngon(TX, TY, r)
  K.walls(oct(R), true).forEach((f, k) => {
    const c = f.w / 2, w = 1.95, zg = 49.4, AP = 53.6, H: Contour[] = []
    const lights = (z0: number, zs: number, rise: number, head: boolean) => {
      const O = K.pointed(c, w + 0.7, z0 - 0.2, zs, rise + 0.75, S(4, 2)), I = K.pointed(c, w, z0, zs, rise, S(4, 2)), lw = (w - 0.42) / 2
      if (!hi) { K.reveal(stone, f, O, 0, I, -0.4); K.fill(dark, f, I, -0.4); K.bar(stone, f, [c + 0.09, z0], [c + 0.09, zs + rise * 0.6], 0.18, -0.42, -0.28, 'e'); H.push(O); return }
      H.push(tracery(PD, f, 0, O, I, [...[-1, 1].map((e) => K.pointed(c + (e * (lw + 0.14)) / 2, lw, z0 + 0.12, zs - 0.35, 0.65, 2)), ...(head ? [K.roundel(c, zs + rise * 0.42, 0.42, 12, 4)] : [])], 0.45, 0.08))
      for (let i = 0, n = Math.floor((zs - z0 - 0.6) / 0.62); i < n; i++) K.bar(stone, f, [c - w / 2, z0 + 0.5 + i * 0.62], [c + w / 2, z0 + 0.5 + i * 0.62], 0.08, -0.52, -0.4, 'e')
    }
    if (!(k % 2)) lights(35.6, 42.0, 1.05, false); lights(43.9, 48.4, 1.75, true)
    if (hi) { K.bar(stone, f, [0.02, 43.2], [f.w - 0.02, 43.2], 0.2, 0, 0.1) }
    const foil = K.roundel(c, 51.9, 0.42, 8)
    if (hi) K.sink(stone, f, foil, 0, 0.14, [], dark)
    K.plate(stone, f, [[0, UG], [f.w, UG], [f.w, zg], [c + 1.7, zg], [c, AP], [c - 1.7, zg], [0, zg]], hi ? [...H, foil] : H)
    { const g = f.at(c, 50.95, -0.34), h = f.at(c, AP + 0.28, -0.34), a = f.at(c + 1.72, zg + 0.1, -0.34), b = f.at(c - 1.72, zg + 0.1, -0.34); K.tri(stone, a, g, h); K.tri(stone, g, b, h) }
    if (hi) { coping(stone, f, c, 1.76, zg + 0.1, AP + 0.32, 0.22, -0.4, 0.16, 4, 0.3) } else chevron(stone, f, c, 1.76, zg + 0.15, AP + 0.32, 0.6, -0.35, 0.12)
    const [x, y] = at(f, c, -0.12); flower(dark, x, y, AP, S(2, 1.8), 0.32)
  })
  K.walls(oct(4.05), true).forEach((f) => { K.plate(stone, f, K.whole(f, 48.6, OT)); rail(stone, f, 0, f.w, OT + 0.05, 55.1, 3, { d: 0.12, t: 0.18 }) })
  K.roofSlab(stone, poly(oct(R - 0.02), 51.05), 0.2); K.roofSlab(stone, poly(oct(4.15), OT + 0.03), 0.2)
  for (let k = 0; k < 8; k++) { // the corners of the octagon: strips, pinnacles and gargoyles
    const a = (k - 0.5) * 45 * DEG, u = [Math.cos(a), Math.sin(a)], r = R / Math.cos(22.5 * DEG), o = (d: number): XY => [TX + u[0] * d, TY + u[1] * d]
    const g = wall(...[o(r)[0] + u[1] * 0.45, o(r)[1] - u[0] * 0.45, o(r)[0] - u[1] * 0.45, o(r)[1] + u[0] * 0.45] as [number, number, number, number])
    buttress(stone, g, 0, 0.9, hi ? [[0.62, UG], [0.62, 42.9], [0.36, 43.7], [0.36, 49.6], [-0.25, 49.6]] : [[0.62, UG], [0.62, 42.9], [0.36, 43.7], [0.36, 49.6], [-0.2, 49.6]], -0.25)
    pinnacle(dark, ...o(r - 0.12), S(0.33, 0.36), 49.5, 57.6, { share: 0.42, rings: 3, turn: a })
    if (hi) { const q = wall(...o(r), ...o(r + 1)); pierced(dark, q, [[-0.3, 49.15], [0.85, 49.4], [1.15, 49.6], [0.85, 49.8], [-0.3, 49.6]], [], -0.15, 0.15) }
  }
  // ---- the stacks on the corners, with their dark tabernacles
  for (const [sx, sy] of [[1, -1], [1, 1], [-1, 1], [-1, -1]]) {
    const x = TX + sx * 4.2, y = TY + sy * 4.2, h = 0.95; K.block(stone, x - h, x + h, y - h, y + h, 33.3, S(41.5, 43.6))
    K.walls([[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]], true).forEach((f) => { if (!hi) return; K.bar(dark, f, [-0.08, 41.42], [f.w + 0.08, 41.42], 0.2, -0.02, 0.1); pierced(stone, f, [[0.08, 41.6], [f.w - 0.08, 41.6], [f.w - 0.08, 42.6], [h, 44.1], [0.08, 42.6]], [], -0.2, -0.04) })
    if (hi) for (const [f, k] of [[wall(x + sx * h, y - h, x + sx * h, y + h), sx], [wall(x - h, y + sy * h, x + h, y + sy * h), -sy]] as [Facet, number][]) { // gablets with a small pinnacle half way up, on the outer sides
      const q = k > 0 ? f : wall(...(f.at(f.w, 0, 0).slice(0, 2) as [number, number]), ...(f.at(0, 0, 0).slice(0, 2) as [number, number])); pierced(stone, q, [[0.25, 35.6], [1.65, 35.6], [1.65, 37.4], [h, 39], [0.25, 37.4]], [], -0.02, 0.24); coping(stone, q, h, 0.76, 37.35, 39.15, 0.16, 0, 0.34, 3, 0.2); const [a, b] = at(q, h, 0.16); flower(stone, a, b, 38.9, 1.0, 0.2)
    }
    if (hi) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) pinnacle(dark, x + a * 0.83, y + b * 0.83, 0.17, 41.6, 44.9, { share: 0.4, rings: 1 })
    pinnacle(dark, x, y, S(0.5, 0.52), S(41.5, 43.5), 47.6, { share: S(0.45, 0.12), rings: 3 })
  }
  // ---- the spire
  {
    const z0 = 53.9, z1 = 77.5, r0 = 3.75, r1 = 0.42, rr = (z: number) => r0 + ((r1 - r0) * (z - z0)) / (z1 - z0), lo = poly(oct(r0), z0), up = poly(oct(r1), z1)
    const cut = [62.2, 67.6, 72.9]
    for (let k = 0; k < 8; k++) {
      const j = (k + 1) % 8; K.quad(stone, lo[k], lo[j], up[j], up[k])
      if (hi) for (const z of cut.slice(0, 2)) { // the small openings under the rings
        const zz = z - 1.1, a = k * 45 * DEG, rz = rr(zz) + 0.02, q = 0.34, t = [-Math.sin(a), Math.cos(a)], n = [Math.cos(a), Math.sin(a)], tl = -(r0 - r1) / (z1 - z0)
        const p = (s: number, v: number, d = 0.05): V3 => [TX + n[0] * (rz + tl * v + d) + t[0] * s, TY + n[1] * (rz + tl * v + d) + t[1] * s, zz + v], m = 8, w = (i: number) => (i % 2 ? 0.62 : 1) * q
        for (let i = 0; i < m; i++) { const A1 = i * 45 * DEG, A2 = (i + 1) * 45 * DEG, u = p(Math.cos(A1) * w(i), Math.sin(A1) * w(i)), v = p(Math.cos(A2) * w(i + 1), Math.sin(A2) * w(i + 1)); K.tri(dark, p(0, 0), u, v); K.quad(dark, p(Math.cos(A1) * w(i), Math.sin(A1) * w(i), -0.1), p(Math.cos(A2) * w(i + 1), Math.sin(A2) * w(i + 1), -0.1), v, u) }
      }
      if (hi) { // crockets up every edge
        const a = (k - 0.5) * 45 * DEG, c = Math.cos(22.5 * DEG), f = wall(TX, TY, TX + Math.cos(a), TY + Math.sin(a))
        for (let i = 0; i < 17; i++) { const z = 55.6 + i * 1.28, r = rr(z) / c, s = 0.34 - i * 0.008; pierced(stone, f, [[r - 0.12, z - 0.12], [r + s, z + 0.16], [r + s * 0.8, z + 0.36], [r - 0.12, z + 0.14]], [], -0.09, 0.09) }
      }
    }
    if (hi) for (const z of cut) K.moulding(stone, oct(rr(z)), true, [[-0.03, z - 0.2], [0.13, z - 0.05], [0.12, z + 0.1], [-0.05, z + 0.25]])
    post(dark, TX, TY, hi ? [[0.44, 77.3], [0.38, 78.4], [0.72, 78.8], [0.72, 79.1], [0.3, 79.4], [0.24, 80.0], [0.75, 80.5], [0.3, 80.8], [0.38, 81.3], [0, 81.8]] : [[0.44, 77.3], [0.7, 79], [0.25, 79.6], [0.7, 80.6], [0, 81.8]], 0, S(8, 4))
  }

  // ---- the great portal: a gabled porch in front of the tower
  {
    const f = wall(TX - 4.2, TY - 6.5, TX + 4.2, TY - 6.5), c = 4.2, D = 1.5, AP = 13.6, zs = 4.6, n = S(8, 3)
    const O = K.pointed(c, 6.3, 0.85, zs, 4.6, n), I1 = K.pointed(c, 5.5, 0.85, zs, 4.1, n), I2 = K.pointed(c, 4.7, 0.85, zs, 3.6, n)
    const relief = hi ? [K.sink(stone, f, K.pointed(c, 1.5, 10.2, 11.2, 0.9, 4), 0, 0.3)] : []
    K.plate(stone, f, [[0.75, 0], [7.65, 0], [7.65, 6.1], [8.2, 6.1], [c, AP], [0.2, 6.1], [0.75, 6.1]], [O, ...relief]); K.reveal(stone, f, O, 0, I1, -0.5); if (hi) { K.plate(stone, f, I1, [I2], -0.5); K.reveal(stone, f, I2, -0.5, K.pointed(c, 4.2, 0.85, zs, 3.25, n), -1.3) } else K.reveal(stone, f, I1, -0.5, K.pointed(c, 4.2, 0.85, zs, 3.25, n), -1.3)
    const I3 = K.pointed(c, 4.2, 0.85, zs, 3.25, n), doors = [-1.02, 1.02].map((e) => { const r = K.rect(c + e - 0.82, c + e + 0.82, 1.02, 4.4); if (hi) K.sink(stone, f, r, -1.3, 0.12, [], brick); else K.fill(brick, f, r, -1.3); return r })
    K.plate(stone, f, I3, doors, -1.3)
    for (const [a, b] of [[0.75, 0.75], [7.65, 7.65]]) K.quad(stone, ...((a < c ? [f.at(a, 0, -D), f.at(b, 0, 0), f.at(b, 6.1, 0), f.at(a, 6.1, -D)] : [f.at(a, 0, 0), f.at(b, 0, -D), f.at(b, 6.1, -D), f.at(a, 6.1, 0)]) as [V3, V3, V3, V3]))
    const L = f.at(0.2, 6.1, 0), T = f.at(c, AP, 0), U = f.at(8.2, 6.1, 0), l = f.at(0.2, 6.1, -D), t = f.at(c, AP - 0.4, -D), u = f.at(8.2, 6.1, -D)
    K.quad(concrete, U, u, t, T); K.quad(concrete, T, t, l, L); K.quad(stone, l, f.at(0.75, 6.1, -D), f.at(0.75, 6.1, 0), L); K.quad(stone, f.at(7.65, 6.1, -D), u, U, f.at(7.65, 6.1, 0))
    coping(stone, f, c, 4.12, 6.15, AP + 0.35, 0.26, -0.35, 0.2, 10, 0.5)
    { const [x, y] = at(f, c, -0.08); flower(stone, x, y, AP, 2.6, 0.5) }
    pierced(dark, f, K.rect(0.5, 7.9, 0, 0.95), [], -D, 0.35)
    if (hi) {
      { const [x, y] = at(f, c, -0.12); statue(stone, x, y, 10.2, 1.5); for (const e of [-1.1, 0, 1.1]) { const [a, b] = at(f, c + e, -1.18); post(stone, a, b, [[0.03, 4.5], [0.28, 4.75], [0.28, 4.9]], 0, 5); statue(stone, a, b, 4.85, e ? 1.5 : 2.2) } }
      for (const e of [-1, 1]) { const x = c + e * 3.0; K.bar(dark, f, [x - 0.55, 2.9], [x + 0.55, 2.9], 0.07, 0.1, 0.18); K.bar(dark, f, [x - 0.55, 1.2], [x + 0.55, 1.2], 0.07, 0.1, 0.18); for (let i = 0; i < 5; i++) K.bar(dark, f, [x - 0.46 + i * 0.23, 0.95], [x - 0.46 + i * 0.23, 3.3], 0.06, 0.11, 0.17) }
      const [x, y] = at(f, c, -1.2); K.column(stone, x, y, 0.95, 4.4, 0.16, 6); for (const e of [-1, 1]) for (const [s, d] of [[2.95, -0.28], [2.55, -0.62], [2.3, -0.95]]) { const [x, y] = at(f, c + e * s, d); K.column(stone, x, y, 0.95, 4.7, 0.13, 6) }
      for (const e of [-1, 1]) { const [x, y] = at(f, c + e * 3.8, 0.1), q = wall(x, y, x + e * 0.8, y - 0.6); pierced(stone, q, [[-0.2, 5.75], [0.6, 5.9], [0.8, 6.1], [0.6, 6.25], [-0.2, 6.2]], [], -0.16, 0.16) }
    }
  }

  // ==================================================================== between tower and nave: the neck, two round-stair turrets, two porches
  const NW = 11.5, Y0 = -24.2, HY0 = 0, HY1 = 14.4, EV = roofAt(12.4), EL = 0.45
  for (const e of [-1, 1]) {
    const w = side(e, 5.5, -31.5, Y0); K.plain(stone, w.f, 0, roofAt(5.5) - 0.17)
    const x = e * 5.0, y = -26.4, l = K.ngon(x, y, 1.45); K.walls(l, true).forEach((f, k) => { const h = hi && (k % 2 === 0) ? [8.3, 13.6, 17.9, 24.6].map((z) => K.sink(stone, f, K.rect(f.w / 2 - 0.1, f.w / 2 + 0.1, z, z + 1), 0, 0.2, [], dark)) : []; K.plate(stone, f, K.whole(f, 0, 26.2), h) })
    if (hi) for (const z of [9.3, 20.9]) K.moulding(stone, l, true, course(z, 0.14))
    K.coneRoof(concrete, poly(K.ngon(x, y, 1.65), 26.15), [x, y, 27.1], { closed: true, floor: true })
    // the porch: a gabled doorway under a lean-to
    const p = across(e, true, 6.2, 10.9, -27), c = p.s(8.1), z = 0.9, f = p.f, O = K.pointed(c, 3.1, z - 0.1, 3.9, 2.3, S(6, 2)), I = K.pointed(c, 2.1, z - 0.1, 3.9, 1.6, S(6, 2))
    K.reveal(stone, f, O, 0.4, I, 0.15); { const r = K.rect(c - 0.85, c + 0.85, z + 0.12, 3.8); K.sink(stone, f, r, 0.15, 0.04, [], brick); K.plate(stone, f, I, [r], 0.15) }
    K.plate(stone, f, K.whole(f, 0, 5.1)); { const g: Contour = [[c - 1.95, 0.5], [c + 1.95, 0.5], [c + 1.95, 5.1], [c, 8.1], [c - 1.95, 5.1]]; pierced(stone, f, g, [], -0.02, 0.05); pierced(stone, f, g, [O], 0.03, 0.4) }; pierced(dark, f, K.rect(c - 2.03, c + 2.03, 0, 0.92), [], 0, 0.95)
    coping(stone, f, c, 2.0, 5.15, 8.4, 0.2, 0.0, 0.52, 5, 0.3); { const [a, b] = at(f, c, 0.2); flower(stone, a, b, 8.2, 1.9, 0.32) }
    const o = side(e, 10.9, -27, Y0); K.plain(stone, o.f, 0, 5.1);
    const E: V3[] = [[e * 5.6, -27.08, 5.05], [e * 11.1, -27.08, 5.05], [e * 11.1, Y0 + 0.05, 8.2], [e * 5.6, Y0 + 0.05, 8.2]]; K.roofSlab(dark, e > 0 ? E : [E[1], E[0], E[3], E[2]], 0.22)
    { const a = o.f; K.tri(stone, ...((e > 0 ? [a.at(0, 5.0, 0), a.at(a.w, 5.0, 0), a.at(a.w, 8.0, 0)] : [a.at(0, 5.0, 0), a.at(a.w, 5.0, 0), a.at(0, 8.0, 0)]) as [V3, V3, V3])) }
    // the west wall of the nave beside the tower
    const s = across(e, true, 5.3, NW, Y0), sc = s.s(8.2), top = (x0: number) => naveAt(x0) - 0.15
    const a0 = s.s(5.3), a1 = s.s(NW), line: Contour = a0 < a1 ? [[a0, 0], [a1, 0], [a1, top(NW)], [a0, top(5.3)]] : [[a1, 0], [a0, 0], [a0, top(5.3)], [a1, top(NW)]]
    K.plate(stone, s.f, line, [win(P, s.f, 0, { c: sc, w: 2.0, z0: 11.3, zs: 17.3, rise: 1.8, n: 2, splay: 0.35 })])
  }

  // ==================================================================== the nave
  const bays = [-20.4, -14.2, -8.0], piers = [-23.5, -17.3, -11.1, -4.9], eave = (z: number): [number, number][] => (hi ? [[0, z - 0.75], [0.16, z - 0.6], [0.16, z - 0.25], [0.02, z - 0.1]] : [[0, z - 0.75], [0.16, z - 0.5], [0, z - 0.1]])
  for (const e of [-1, 1]) {
    const y1 = e < 0 ? -1.2 : HY0, w = side(e, NW, Y0, y1), f = w.f, zt = naveAt(NW) - 0.12
    K.plate(stone, f, K.whole(f, 0, zt), bays.map((y) => {
      const c = w.s(y), W = 2.9, z0 = 11.2, zs = 16.6, ri = 2.6; if (!hi) return win(P, f, 0, { c, w: W, z0, zs, rise: ri, n: 3, splay: 0.35 })
      const b = 0.13, lw = (W - 4 * b) / 3, h: Contour[] = [-1, 0, 1].map((i) => K.pointed(c + i * (lw + b), lw, z0 + b, 15.4, 0.6, 2)); h.push(K.roundel(c - 0.66, 16.98, 0.53, 20, 5), K.roundel(c + 0.66, 16.98, 0.53, 20, 5), K.roundel(c, 17.98, 0.44, 16, 4))
      return tracery(P, f, 0, K.pointed(c, W + 0.75, z0 - 0.3, zs, ri + 0.55, 5), K.pointed(c, W, z0, zs, ri, 5), h, 0.45, 0.08)
    }))
    K.moulding(stone, [at(f, 0, 0), at(f, f.w, 0)], false, eave(zt))
    for (const y of piers) buttress(stone, f, w.s(y) - 0.45, w.s(y) + 0.45, hi ? [[1.75, 0], [1.75, 9.2], [1.2, 10.5], [1.2, 14.6], [0.55, 16.2], [0.55, 20.2], [0, 20.2]] : [[1.75, 0], [1.75, 9.2], [1.2, 10.5], [1.2, 14.6], [0.55, 16.2], [0.55, 20.2], [0, 20.2]])
    if (hi) for (const y of piers) { const s0 = w.s(y) - 0.53, s1 = w.s(y) + 0.53; box(stone, f, s0, s1, 9.12, 9.3, 0, 1.84); box(stone, f, s0, s1, 14.52, 14.7, 0, 1.29); box(stone, f, s0, s1, 3.8, 3.98, 0, 1.84); pierced(stone, f, [[s0 + 0.08, 14.6], [s1 - 0.08, 14.6], [(s0 + s1) / 2, 16.2]], [], 0.3, 1.2) }
    for (const y of piers) box(dark, f, w.s(y) - 0.55, w.s(y) + 0.55, 0, 1.35, 0, 1.9)
    // the low chapels between the buttresses
    piers.forEach((y, i) => {
      const y2 = i < 3 ? piers[i + 1] - 0.45 : y1; if (i === 3) return; const q = side(e, 12.7, y + 0.45, y2), g = q.f, m = g.w / 2
      K.plate(stone, g, K.whole(g, 0, 7.8), [-1.15, 1.15].map((o) => win(P, g, 0, { c: m + o, w: 0.95, z0: 4.8, zs: 6.0, rise: 0.8, splay: 0.18, depth: 0.25 })))
      if (hi) K.moulding(stone, [at(g, 0, 0), at(g, g.w, 0)], false, course(3.9, 0.12)); K.moulding(dark, [at(g, 0, 0), at(g, g.w, 0)], false, plinth(0.14, 1.3))
      const E: V3[] = [[e * 12.95, y + 0.45, 7.7], [e * 12.95, y2, 7.7], [e * (NW - 0.05), y2, 9.6], [e * (NW - 0.05), y + 0.45, 9.6]]; K.roofSlab(dark, e > 0 ? E : [E[1], E[0], E[3], E[2]], 0.2)
    })
  }
  { // where the old transept was cut off on the south-east side the wall is raw brick
    const w = side(1, NW, -4.45, HY0), g = side(1, 12.7, -4.45, -1.0); pierced(brick, w.f, K.rect(0, w.f.w - 0.02, 0, 20.6), [], -0.1, 0.06)
    K.plate(brick, g.f, K.whole(g.f, 0, 7.8)); K.moulding(dark, [at(g.f, 0, 0), at(g.f, g.f.w, 0)], false, plinth(0.14, 1.3)); { const a = across(1, false, NW, 12.7, -1.0); K.plate(brick, a.f, [[0, 0], [a.f.w, 0], [a.f.w, 9.3], [0, 7.6]]) }
    K.roofSlab(dark, [[12.95, -4.38, 7.7], [12.95, -0.9, 7.7], [NW - 0.05, -0.9, 9.6], [NW - 0.05, -4.38, 9.6]], 0.2)
  }
  // ---- the great roof over nave and hall
  {
    const t = 0.3, yB = -31.2, y1 = HY1 + 0.48, yW = Y0 - 0.4
    for (const e of [-1, 1]) {
      const y0h = e < 0 ? -1.4 : HY0 - 0.3, q = (x: number, y: number, z = 0): V3 => [e * x, y, roofAt(x) + z], face = (l: V3[]) => K.roofSlab(dark, e > 0 ? l : l.slice().reverse(), t)
      face([q(0, yB), q(6.0, yB), q(6.0, yW), q(0, yW)])
      const z = (x: number) => RIDGE - SLOPE * x, r = (x: number, y: number): V3 => [e * x, y, z(x)]
      face([r(0, yW), r(12.5, yW), r(12.5, y0h + 0.33), r(0, y0h + 0.33)])
      face([q(0, y0h), q(VX, y0h), q(VX, y1), q(0, y1)])
      face([q(VX, y0h), q(SX, y0h), q(SX, y1), q(VX, y1)]); face([q(SX, y0h), q(15.25, y0h), q(15.25, y1), q(SX, y1)])
      // the front of the side gable where it stands over the roof of the nave
      const a = across(e, true, VX, 14.6, y0h + 0.3), s = (x: number, zz: number): XY => [a.s(x), zz], c: Contour = [s(VX, z(VX) - 0.3), s(12.4, z(12.4) - 0.3), s(14.6, z(12.4) - 0.3), s(14.6, roofAt(14.6) - 0.1), s(SX, roofAt(SX) - 0.1), s(VX, roofAt(VX) - 0.1)]
      K.plate(e > 0 ? concrete : dark, a.f, e > 0 ? c : c.slice().reverse())
      if (hi) for (const y of [-19, -11, -3, 6]) { const g = r(6.6, y); K.block(concrete, g[0] - 0.35, g[0] + 0.35, y - 0.35, y + 0.35, g[2] - 0.3, g[2] + 0.35) }
    }
    if (hi) K.block(concrete, 10.2, 12.6, -1.5, -0.35, 20.5, 25.2)
  }

  // ==================================================================== the hall that took the place of transept and choir after the war
  const post3 = (f: Facet, s: number, z1: number, h: number, d: number) => K.bar(concrete, f, [s - h, 0], [s + h, 0], z1, -0.02, d, 't')
  const rows = [1.9, 4.6, 7.35, 10.1, 12.8, 15.55, 18.3, 21]
  { // ---- north-east: thirteen brick panels in a concrete frame under three gables
    const f = wall(15, HY1, -15, HY1), s = (x: number) => 15 - x, xs = [-15, -14.7, -12.6, -10.35, -8.05, -5.75, -3.45, -1.15, 1.15, 3.45, 5.75, 8.05, 10.35, 12.6, 14.7, 15]
    K.plate(brick, f, [[0, 0], [30, 0], [30, roofAt(15) - 0.2], [s(-SX), roofAt(SX) - 0.2], [s(-VX), roofAt(VX) - 0.2], [15, RIDGE - 0.2], [s(VX), roofAt(VX) - 0.2], [s(SX), roofAt(SX) - 0.2], [0, roofAt(15) - 0.2]])
    for (const x of xs.slice(1, -1)) post3(f, s(x), roofAt(x) - 0.35, Math.abs(Math.abs(x) - 8.05) < 0.01 ? 0.32 : 0.23, 0.32)
    for (const z of hi ? rows : rows.filter((_, i) => i % 2)) K.bar(concrete, f, [0, z - 0.17], [30, z - 0.17], 0.34, -0.02, 0.12, 'e')
    const lim = [15.06, SX, VX, 0, -VX, -SX, -15.06]; for (let i = 0; i < 6; i++) { const a = lim[i], b = lim[i + 1], za = roofAt(a) - 0.2, zb = roofAt(b) - 0.2; pierced(concrete, f, [[s(a), za - 0.65], [s(b), zb - 0.65], [s(b), zb], [s(a), za]], [], -0.02, 0.38) }
  }
  { // ---- north-west: two panels between the corner and the old transept
    const w = side(-1, 15, 9.4, HY1), f = w.f, z = roofAt(15) - 0.2; K.plate(brick, f, K.whole(f, 0, z)); for (const y of [HY1 - 0.25, 11.95, 9.65]) post3(f, w.s(y), z - 0.3, y > 14 ? 0.18 : 0.23, 0.3)
    for (const v of hi ? rows.slice(0, 7) : rows.filter((_, i) => i % 2 && i < 7)) K.bar(concrete, f, [0, v - 0.17], [f.w, v - 0.17], 0.34, -0.02, 0.12, 'e'); K.bar(concrete, f, [0, z - 1.1], [f.w, z - 1.1], 1.1, 0.03, 0.36)
  }
  { // ---- south-east: six bays of glass over two doors and four screens
    const w = side(1, 15, HY0, HY1), f = w.f, W = f.w, z = roofAt(15) - 0.2, bay = (W - 1.0) / 6, H: Contour[] = [], lines = [4.85, 7.3, 9.75, 12.2, 14.65, 17.1]
    for (let i = 0; i < 6; i++) {
      const a = 0.5 + i * bay + 0.24, b = 0.5 + (i + 1) * bay - 0.24, m = (a + b) / 2, peak = i % 3 === 1
      const t = (x: number) => 20.95 - Math.abs(x - (0.5 + (Math.floor(i / 3) * 3 + 1.5) * bay)) * 0.42
      if (hi) {
        lines.forEach((q, j) => { const lo = q + 0.17, up = j < 5 ? lines[j + 1] - 0.17 : 0, c: Contour = up ? K.rect(a, b, lo, up) : peak ? [[a, lo], [b, lo], [b, t(b)], [m, t(m)], [a, t(a)]] : [[a, lo], [b, lo], [b, t(b)], [a, t(a)]]; K.reveal(concrete, f, c, 0, c, -0.35); K.plate(glass, f, c, [], -0.35); H.push(c); K.bar(dark, f, [m + 0.03, lo], [m + 0.03, up || Math.min(t(m - 0.03), t(m + 0.03))], 0.06, -0.37, -0.27, 'e'); for (const v of up ? [0.68, 1.38] : [0.72, 1.44]) K.bar(dark, f, [a, lo + v], [b, lo + v], 0.06, -0.37, -0.26, 'e') })
      } else { const c: Contour = peak ? [[a, 5.02], [b, 5.02], [b, t(b)], [m, t(m)], [a, t(a)]] : [[a, 5.02], [b, 5.02], [b, t(b)], [a, t(a)]]; K.reveal(concrete, f, c, 0, c, -0.35); K.plate(glass, f, c, [], -0.35); H.push(c) }
      const g = K.rect(a, b, 1.53, 4.65); H.push(g); if (i === 1 || i === 2) { K.sink(concrete, f, g, 0, 0.25, [], brick); if (hi) K.bar(dark, f, [m + 0.03, 1.57], [m + 0.03, 4.6], 0.06, -0.27, -0.17, 'e') } else {
        K.reveal(concrete, f, g, 0, g, -0.3); K.fill(dark, f, g, -0.3)
        const h: Contour[] = []; if (hi) for (let u = 0; u < 4; u++) for (let v = 0; v < 7; v++) h.push(K.roundel(a + ((u + 0.5 + (v % 2 ? 0.04 : -0.04)) * (b - a)) / 4, 1.53 + ((v + 0.5) * 3.12) / 7, u % 2 === v % 2 ? 0.18 : 0.13, 5)); if (hi) K.plate(white, f, g, h, -0.2); else K.fill(white, f, K.rect(a + 0.25, b - 0.25, 1.65, 4.5), -0.2)
      }
    }
    if (!hi) for (const q of lines.slice(1)) K.bar(concrete, f, [0.5, q - 0.17], [W - 0.5, q - 0.17], 0.34, -0.36, -0.04, 'e')
    K.plate(concrete, f, K.whole(f, 0, z), H); pierced(concrete, f, K.rect(0.4, W - 0.4, 0, 1.45), [], 0, 1.1)
    const l = across(1, true, NW, 15, HY0); K.plain(concrete, l.f, 0, z)
  }
  { // ---- the old north-west transept: blocked window, porch without its gable, stair turret
    const X = 14.7, w = side(-1, X, -1.2, 9.4), f = w.f, zt = roofAt(X) - 0.15, c = w.s(4.6), n = S(6, 2)
    const O = K.pointed(c, 4.9, 11.2, 17.0, 3.9, n), I = K.pointed(c, 4.0, 11.5, 17.0, 3.3, n), hole = K.rect(c - 2.9, c + 2.9, 0.85, 9.7)
    if (hi) tracery({ wall: stone, bars: stone, glass: brick }, f, 0, O, I, [...[-1.5, -0.5, 0.5, 1.5].map((i) => K.pointed(c + i * 0.95, 0.83, 11.65, 16.0, 0.6, 2)), K.roundel(c - 0.95, 17.5, 0.78, 20, 5), K.roundel(c + 0.95, 17.5, 0.78, 20, 5), K.roundel(c, 18.85, 0.66, 20, 5)], 0.5, 0.08); else { K.reveal(stone, f, O, 0, I, -0.4); K.fill(brick, f, I, -0.4); K.bar(stone, f, [c + 0.09, 11.5], [c + 0.09, 18.4], 0.18, -0.42, -0.3, 'e') }
    K.plate(stone, f, K.whole(f, 0, zt), [O, hole]); K.moulding(stone, [at(f, 0.1, 0), at(f, f.w - 1.3, 0)], false, eave(zt))
    K.reveal(stone, f, hole, 0, hole, -1.6) // the porch: raw brick over the doors, a dark roof
    { const d = K.rect(c + 0.35, c + 2.55, 1.0, 5.2), b = K.pointed(c - 1.35, 2.3, 1.0, 4.6, 1.7, S(5, 2)); K.sink(stone, f, d, -1.6, 0.3, [], dark); K.reveal(stone, f, b, -1.6, b, -1.75); K.fill(stone, f, b, -1.75); K.plate(brick, f, hole, [d, b], -1.6); if (hi) { K.bar(stone, f, [c + 1.53, 1], [c + 1.53, 5.2], 0.16, -1.9, -1.55, 'e'); K.bar(stone, f, [c + 0.2, 5.2], [c + 2.7, 5.2], 0.35, -1.62, -1.45) } }
    pierced(dark, f, K.rect(c - 2.9, c + 2.9, 0, 0.95), [], -1.6, 0.5); if (hi) { for (let i = 0; i < 17; i++) K.bar(dark, f, [c - 2.8 + i * 0.35, 0.9], [c - 2.8 + i * 0.35, 3.6], 0.06, 0.2, 0.26, 'e'); for (const z of [1.2, 3.2]) K.bar(dark, f, [c - 2.88, z], [c + 2.88, z], 0.08, 0.17, 0.29) }
    { const a = c - 3.1, b = c + 3.1; K.roofSlab(dark, [f.at(a, 9.95, 1.95), f.at(b, 9.95, 1.95), f.at(b, 10.5, -0.02), f.at(a, 10.5, -0.02)], 0.3) }
    for (const s of [c - 3.75, c + 3.75]) {
      buttress(stone, f, s - 0.8, s + 0.8, hi ? [[1.75, 0], [1.75, 9.9], [1.05, 11.2], [1.05, 15.2], [0.4, 16.8], [0.4, 21.9], [0, 21.9]] : [[1.75, 0], [1.75, 9.9], [1.05, 11.2], [1.05, 15.2], [0.4, 16.8], [0.4, 21.9], [0, 21.9]]); box(dark, f, s - 0.9, s + 0.9, 0, 1.35, 0, 1.88)
      if (hi) { for (const [z, o] of [[3.9, 1.75], [9.8, 1.75], [15.1, 1.05]]) box(stone, f, s - 0.89, s + 0.89, z, z + 0.18, 0, o + 0.09); pierced(stone, f, [[s - 0.8, 15.2], [s + 0.8, 15.2], [s, 17.1]], [], 0.3, 1.05); const [x, y] = at(f, s, 0.75); flower(stone, x, y, 16.6, 1.2, 0.25) }
    }
    const b = across(-1, true, NW, X, -1.2); K.plain(stone, b.f, 0, zt); const g = across(-1, true, X - 0.05, 15, 9.4); K.plain(concrete, g.f, 0, roofAt(15) - 0.2)
    // the turret: slits, an open top with gablets, a pointed roof
    const tx = -13.3, ty = -0.9, l = K.ngon(tx, ty, 1.45), F = K.walls(l, true)
    F.forEach((q, k) => { const m = q.w / 2, h: Contour[] = hi && k > 1 && k < 7 ? [10.6, 14.2, 18].map((z) => K.sink(stone, q, K.rect(m - 0.11, m + 0.11, z + (k % 2), z + 1.1 + (k % 2)), 0, 0.2, [], dark)) : []; const o = K.pointed(m, 0.7, 23.9, 25.2, 0.6, S(3, 1)); if (hi) K.sink(stone, q, o, 0, 0.35, [], dark); else K.fill(dark, q, o, 0); K.plate(stone, q, K.whole(q, 0, 26.15), [...h, o]); pierced(stone, q, [[0.04, 26], [q.w - 0.04, 26], [m, 27.4]], [], -0.45, 0.02); const [x, y] = at(q, 0, 0.08); if (hi) { const d = q.n(0), z = 25.7, r = wall(x, y, x + d[0], y + d[1]); pierced(dark, r, [[-0.2, z], [0.34, z + 0.12], [0.42, z + 0.24], [0.3, z + 0.34], [-0.2, z + 0.28]], [], -0.09, 0.09) } })
    if (hi) { K.moulding(stone, l, true, course(23.3, 0.14)); K.moulding(stone, l, true, course(16.6, 0.12)) }
    K.coneRoof(concrete, poly(K.ngon(tx, ty, 1.58), 26.1), [tx, ty, 31.6], { closed: true }); K.moulding(concrete, l, true, [[-0.05, 25.98], [0.13, 26.1]]); post(dark, tx, ty, [[0.09, 31.3], [0.09, 31.7], [0.2, 31.95], [0, 32.2]])
  }

  // ==================================================================== the chapel of 1957 on the old arches of the choir
  {
    const l: XY[] = [[6.07, 14.4], [6.07, 18.0], [6.05, 22.2], [4.8, 25.36], [1.9, 27.7], [-2.0, 27.7], [-4.87, 25.4], [-6.05, 22.4], [-6.07, 18.0], [-6.07, 14.4]], F = K.walls(l), ZW = 10.7
    F.forEach((f, i) => {
      if (i === 0 || i === 8) { K.plain(white, f, 0, ZW); return }
      const c = f.w / 2, w = Math.min(2.55, f.w - 1.15), zs = 6.1, ri = 2.0, z0 = 1.8, n = S(6, 2)
      const O = K.pointed(c, w + 1.0, z0 - 0.15, zs, ri + 0.65, n), I = K.pointed(c, w, z0, zs, ri, n), rim = K.pointed(c, w + 0.7, z0 - 0.1, zs, ri + 0.45, n)
      { const q = O.slice().reverse(); K.reveal(stone, f, q, 0.1, q, -0.02) } if (hi) { K.plate(stone, f, O, [rim], 0.1); K.reveal(stone, f, rim, 0.1, I, -0.45) } else { K.reveal(stone, f, O, 0.1, I, -0.35) }
      if (hi) { // concrete bars in a lattice of lozenges, clipped by the arch
        const u = w / 2, v = 1.575, inside = (s: number, z: number) => z > z0 + 0.01 && z < archTop(c, w, zs, ri, s), th = 0.11
        for (const d of [1, -1]) for (let k = -2; k < 5; k++) { // lines from the left (d = 1) or the right edge, rising v per half width
          const s0 = c - d * u, za = z0 + k * v; let a = -1, b = -1; for (let q = 0; q <= 60; q++) { const t = q / 60, s = s0 + d * 2 * u * t, z = za + 2 * v * t; if (inside(s, z)) { if (a < 0) a = t; b = t } }
          if (b - a < 0.12) continue; const p = (t: number): XY => [s0 + d * 2 * u * t, za + 2 * v * t], x = d > 0 ? p(a) : p(b), y = d > 0 ? p(b) : p(a)
          K.bar(concrete, f, x, y, th, -0.47, d > 0 ? -0.3 : -0.36)
        }
        K.fill(glass, f, I, -0.45)
      } else { K.fill(glass, f, I, -0.35); for (const d of [1, -1]) for (const k of [0, 1]) { const a: XY = [c - w / 2, z0 + (d > 0 ? k * 1.575 : k * 1.575 + 3.15)], b: XY = [c + w / 2, z0 + (d > 0 ? k * 1.575 + 3.15 : k * 1.575)]; K.bar(concrete, f, a, b, 0.14, -0.36, d > 0 ? -0.2 : -0.27, 'e') } }
      K.plate(white, f, K.whole(f, 0, ZW), [O]); K.moulding(stone, [at(f, 0, 0), at(f, f.w, 0)], false, plinth(0.1, 1.75).slice(0, 2) as [number, number][])
      if (hi) for (let q = 0, m = Math.round(f.w / 0.95); q < m; q++) { const s = ((q + 0.5) * f.w) / m; K.bar(dark, f, [s - 0.07, 10.05], [s + 0.07, 10.05], 0.55, -0.02, 0.5, 't') }
    })
    for (let i = 1; i < 9; i++) { // the old clustered piers
      const [x, y] = l[i], a = F[i - 1].n(0), b = F[Math.min(8, i)].n(0), t = Math.atan2(a[1] + b[1], a[0] + b[0])
      post(stone, x, y, hi ? [[0.62, 0], [0.62, 1.8], [0.5, 2.05], [0.5, 5.3], [0.7, 5.75], [0.7, 6.0], [0.42, 6.1], [0.5, 7.35], [0, 7.45]] : [[0.56, 0], [0.56, 5.4], [0.7, 6.0], [0.5, 7.3], [0, 7.4]], t, S(8, 6))
    }
    const E: V3[] = poly([[6.65, 14.42], [6.65, 18], [6.65, 22.35], [5.3, 25.8], [2.12, 28.35], [-2.22, 28.35], [-5.38, 25.8], [-6.6, 22.5], [-6.6, 18], [-6.6, 14.42]], 10.75), a: V3 = [0, 20.3, 14.3], b: V3 = [0, 14.42, 14.3], low = E.map(([x, y, z]): V3 => [x, y, z - 0.22])
    K.quad(dark, E[0], E[1], a, b); for (let i = 1; i < 8; i++) K.tri(dark, E[i], E[i + 1], a); K.quad(dark, E[8], E[9], b, a)
    for (let i = 0; i < 9; i++) { K.quad(dark, low[i], low[i + 1], E[i + 1], E[i]); const q: V3 = [l[i][0], l[i][1], 10.53], r: V3 = [l[i + 1][0], l[i + 1][1], 10.53]; K.quad(dark, low[i + 1], low[i], q, r) }
  }

  // ==================================================================== the low sacristy wing round the garden
  {
    const EA = 4.1, RI = 5.9
    // a gabled wing with a bend: outer wall, end, inner wall
    const o: XY[] = [[14.3, 14.42], [14.2, 39.17], [2.7, 45.27], [0.34, 40.91], [9.5, 36.09], [9.65, 14.42]]
    const F = K.walls(o, true), n = (i: number, r: Contour[]) => K.plate(brick, F[i], K.whole(F[i], 0, EA), r)
    const strip = (i: number, a: number, b: number, m: number): Contour => { const r = K.rect(a, b, 2.75, 3.85); K.sink(concrete, F[i], r, 0, 0.15, [], glass); if (hi) for (let q = 1; q < m; q++) { const s = a + ((b - a) * q) / m; K.bar(concrete, F[i], [s + 0.09, 2.75], [s + 0.09, 3.85], 0.18, -0.17, -0.01, 'e') } return r }
    const w0 = F[0].w, w1 = F[1].w, door = K.rect(9.2, 10.3, 0, 3.7); K.sink(concrete, F[0], door, 0, 0.12, [], brick)
    n(0, [strip(0, 1.2, 8.9, 6), door, strip(0, 10.7, w0 - 0.8, 10)]); n(1, [strip(1, 0.8, w1 - 0.8, 8)]); { const f = F[2]; K.plate(brick, f, [[0, 0], [f.w, 0], [f.w, 4.16], [f.w / 2, RI], [0, 4.16]]) } n(3, []); n(4, [])
    // roofs: two ridges that meet over the bend
    const m = (a: XY, b: XY): V3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, RI], ov = 0.4, r0: V3 = [11.97, 14.42, RI], r1 = m([14.2, 39.17], [9.5, 36.09]), r2 = m(o[2], o[3])
    const off = (p: XY, i: number, j: number): V3 => { const a = F[i].n(0), b = F[j].n(0), k = ov / (1 + a[0] * b[0] + a[1] * b[1]); return [p[0] + (a[0] + b[0]) * k, p[1] + (a[1] + b[1]) * k, 3.88] }
    const e0 = off(o[0], 0, 0), e1 = off(o[1], 0, 1), e2 = off(o[2], 1, 1), e3 = off(o[3], 3, 3), e4 = off(o[4], 3, 4), e5 = off(o[5], 4, 4), dn = (v: V3): V3 => [v[0], v[1], 3.7], on = (p: XY, z: number): V3 => [p[0], p[1], z]
    K.quad(dark, e0, e1, r1, r0); K.quad(dark, e1, e2, r2, r1); K.quad(dark, e3, e4, r1, r2); K.quad(dark, e4, e5, r0, r1)
    for (const [a, b, p, q] of [[e0, e1, o[0], o[1]], [e1, e2, o[1], o[2]], [e3, e4, o[3], o[4]], [e4, e5, o[4], o[5]]] as [V3, V3, XY, XY][]) { K.quad(dark, dn(a), dn(b), b, a); K.quad(dark, dn(b), dn(a), on(p, 3.7), on(q, 3.7)) }
    K.quad(dark, dn(e2), on(o[2], 3.7), on(o[2], 4.14), e2); K.quad(dark, on(o[3], 3.7), dn(e3), e3, on(o[3], 4.14))
    // the flat-roofed rooms between it and the chapel
    const g: XY[] = [[9.6, 14.42], [9.5, 36.09], [2.46, 39.8], [0.68, 36.45], [2.9, 35.25], [1.13, 31.99], [3.4, 30.8], [1.79, 27.77], [4.8, 25.36], [6.0, 22.19], [6.0, 18.04], [5.9, 14.42]], Q = K.walls(g, true), ZF = 3.7
    for (const i of [2, 3, 4, 5, 6]) { const f = Q[i], c = f.w > 2 ? [K.rect(0.5, f.w - 0.35, 1.75, 3.4)] : []; for (const r of c) { K.sink(concrete, f, r, 0, 0.12, [], glass); if (hi) for (const [a, b] of [[[0.02, 0], [0.35, 1]], [[0.35, 1], [0.65, 0]], [[0.65, 0], [0.98, 1]]] as [XY, XY][]) { const s = r[1][0] - r[0][0], p = (v: XY): XY => [r[0][0] + v[0] * s, 1.8 + v[1] * 1.5]; K.bar(white, f, ...(a[1] < b[1] ? [p(a), p(b)] : [p(a), p(b)]) as [XY, XY], 0.07, -0.14, -0.04, 'e') } } K.plate(brick, f, K.whole(f, 0, ZF), c) }
    const G: XY[] = [[9.7, 14.42], [9.6, 36.3], [2.3, 40.1], [0.25, 36.35], [2.4, 35.1], [0.65, 31.9], [2.9, 30.65], [1.4, 27.9], [4.6, 25.2], [5.8, 22.19], [5.8, 18.04], [5.8, 14.42]]
    K.plate(dark, LEVEL, G, [], ZF + 0.25); K.moulding(concrete, G.slice(1, 9), false, [[-0.5, ZF - 0.12], [0, ZF - 0.12], [0, ZF + 0.25]])
  }

  return [
    { part: stone, material: finish('sandstone-ashlar', 0xc9b799) },
    { part: dark, material: finish('roof-tile-and-openings', 0x5f5855) },
    { part: concrete, material: finish('concrete-frame', 0x9da1a6) },
    { part: brick, material: finish('brick-infill', 0xa06a5a) },
    { part: white, material: finish('white-plaster', 0xe9e7e1) },
    { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-herz-jesu.glb', 6400, 247e3], [true, 'cologne-herz-jesu.detail.glb', 38600, 1.49e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), gone = drop(parts, (z, m) => (m === 'roof-tile-and-openings' && z > 35 && z < 51) || (m === 'sandstone-ashlar' && z > 32.5 && z < 42)), size = () => writeGlb('Herz Jesu', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing,', gone, 'hidden dropped )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
