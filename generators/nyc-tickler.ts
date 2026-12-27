/**
 * The Tickler, Luna Park, Coney Island, New York: procedural, CC0-1.0.
 * bun generators/nyc-tickler.ts
 * Writes models/nyc-tickler.glb and models/nyc-tickler.detail.glb.
 *
 * Zamperla spinning wild mouse (Twister Coaster) of 2010. In ride order: station
 * on the west side under a shelter, round the south end, the lift north up the
 * east side beside its catwalk, five switchback rows, a dip down the west side,
 * the portal across the south end, the drop inside the lift and the climb back
 * north, seven more rows below the first five, round the south end again and
 * back under everything to the station.
 *
 * Frame: x east, y north, z up, metres; bearing 0; origin at the anchor
 * (40.5748823 N, 73.9786354 W), as before. z = 0 here is the ride's own ground;
 * the written model stands LOW higher, its feet run down to y = 0.
 *
 * Measured. The lidar of 2014 (USGS 3DEP, NY_NewYorkCity, public domain) holds
 * the track at about ten returns a square metre, in every class; one closed
 * curve was fitted to it. The aerials of 2016 to 2024 (New York State ITS
 * orthoimagery, public) and the photo from the Wonder Wheel (*) show the same
 * rows. The way back under the rows and the station are too low for the lidar
 * and are read off the aerials, their heights estimated. Track drawn 395 m (published 1,377.9 ft, 420 m).
 * Rails at 12 m at the head of the lift (published height 42.7 ft, 13 m).
 *
 * Against the old model: it drew 219 m with five rows and some loops, and put
 * the station on the lift's side. The ride has twelve rows on two storeys, a
 * second drop and climb beside the lift, and its station on the west side.
 *
 * Also measured: the columns between the rows, the big sign (lidar and
 * two photos agree within 0.3 m), the portal, the shelter's and the booth's
 * roofs. Estimated: the legs' feet, the arms, the posts under the low track.
 *
 * Signs: THE TICKLER with the grinning face over the north end, which reads from
 * both sides, a second on the portal and a third face on its east leg, lettered
 * beyond STYLE.md's "Famous signs". Night: the boards, the sign lamps and the
 * bulbs on the lift's hoops glow. No openly licensed night photo was found.
 *
 * Published: Coasterpedia, "The Tickler (Luna Park; opened 2010)". Plan checked
 * against OpenStreetMap (ODbL), way/631706787.
 * Photos, Wikimedia Commons, all evidence
 * - "The Tickler Luna Park Coney Island" and "... 2" *, Eliedion, CC BY-SA 3.0
 * - "Tickler (Coney Island, New York) 001" *, Leonard J. DeFrancisci, CC BY-SA 3.0
 * - "Coney Island Brooklyn Jul 2019 97" *, Epicgenius, CC BY-SA 4.0
 *
 * The close-up model moves (STYLE.md, "Animation"): one car for four, back to
 * back, runs the measured track in a loop, empty; the real one also spins, which
 * is left out. The energy check gives its speed; station, lift and the block
 * brakes on the portal are paced by estimate. Frame 0 stands in the station. The
 * car is from "The Tickler Luna Park Coney Island" and "... 2" (the red one; there
 * are yellow ones too), its sizes and seats estimated.
 *
 * Left out: fences, ladders, flags, and the ropes course of 2024 beside it.
 */
import { train, type CarParts } from './coaster-train'
import { add, mul, poly, slab, tube, type P2 } from './heidepark-krake'
import type { Pt } from './lettering'
import { Part, type V3 } from './mesh'
import { alongKeys, band, board, box, Frame, handrail, hoop, hut, ladder, oval, rod, shape, spot, write } from './nyc-luna-plan'
import { hang, loft, off, raise, save, sections, type Hang } from './nyc-soarin-eagle'
import { report, type Ride } from './nyc-tonys-express'
import { FLOODLIGHT, finish } from './palette'

/** The ride's ground over the lowest map ground under it (tools/terrain.ts check). */
const LOW = 0.3
/** The rails' top about every 3.5 m in ride order: x, y and height over the ground, from the lidar and, below 1 m, the aerials. */
const KEYS: number[][] = [
  [-9.5, -6, 0.98], [-9.78, -9.74, 0.98], [-9.97, -13.48, 0.98], [-10.21, -17.21, 0.98], [-9.2, -20.76, 0.98], [-6.72, -22.38, 0.98], [-3.02, -22.82, 0.98], [0.72, -22.75, 0.98],
  [4.31, -21.77, 0.98], [5.59, -20.01, 0.97], [6.17, -16.31, 1.1], [6.44, -12.81, 2.36], [6.71, -9.37, 3.86], [6.97, -5.93, 5.35], [7.23, -2.51, 6.82], [7.5, 0.94, 8.26],
  [7.76, 4.37, 9.73], [8.02, 7.76, 11.26], [8.3, 11.4, 11.9], [7.8, 15.27, 11.92], [6.13, 16.07, 12], [2.1, 16.23, 11.78], [-1.61, 16.44, 11.69], [-5.56, 16.85, 11.55],
  [-6.9, 16.39, 11.47], [-7.77, 14.76, 11.41], [-6.75, 13.2, 11.37], [-2.9, 12.19, 11.13], [0.93, 12.17, 11.01], [4.23, 11.66, 10.94], [5.12, 10.56, 10.92], [4.51, 8.85, 10.83],
  [2.13, 8.14, 10.71], [-1.2, 8.24, 10.52], [-5, 8.66, 10.46], [-6.9, 8.4, 10.42], [-8.1, 7.9, 10.4], [-8.55, 6.8, 10.36], [-8.05, 5.75, 10.28], [-6.9, 5.15, 10.2],
  [-4.22, 4.27, 10.09], [-0.49, 3.73, 9.96], [2.7, 3.4, 9.88], [3.95, 2.95, 9.85], [4.45, 1.85, 9.82], [3.95, 0.8, 9.8], [2.7, 0.3, 9.76], [-0.15, 0.22, 9.58],
  [-4, 0.08, 9.39], [-7.31, 0.23, 9.3], [-8.97, -0.66, 9.3], [-9.34, -2.99, 9.01], [-9.62, -5.77, 7.15], [-9.82, -9.06, 5.04], [-10.17, -12.83, 4.93], [-10.49, -16.18, 6.77],
  [-11, -19.2, 8.33], [-10.88, -21.53, 8.43], [-9.23, -22.45, 8.11], [-5.67, -22.49, 7.99], [-2.21, -23.38, 7.92], [-0.3, -23.21, 7.86], [0.45, -22.02, 7.92], [1.5, -18.95, 6.9],
  [2.32, -15.85, 4.67], [3.23, -12.9, 2.47], [4.24, -9.61, 0.96], [5.35, -6.02, 0.9], [6.22, -2.45, 1.32], [6.87, 0.74, 3.06], [7.18, 4.39, 4.26], [7.85, 7.84, 5.24],
  [7.44, 11.58, 6.42], [7.21, 14.99, 6.39], [6.22, 16.24, 6.27], [2.21, 15.79, 6.07], [-1.55, 15.93, 5.95], [-4.84, 16.73, 5.83], [-7.19, 16.27, 5.74], [-7.76, 14.73, 5.7],
  [-6.26, 13.31, 5.62], [-2.47, 12.86, 5.36], [1.39, 12.38, 5.33], [4.5, 11.26, 5.22], [5.09, 9.89, 5.17], [4.05, 8.25, 5.12], [2.43, 8.18, 5.05], [-0.99, 8.85, 4.91],
  [-4.92, 8.93, 4.77], [-8.02, 7.97, 4.66], [-8.4, 6.21, 4.61], [-7.43, 5.19, 4.54], [-5.06, 4.75, 4.38], [-1.2, 4.4, 4.18], [2.6, 3.85, 4.2], [3.95, 3.3, 4.17],
  [4.45, 2.1, 4.14], [3.9, 0.95, 4.08], [2.5, 0.4, 3.98], [-1.46, 0.74, 3.83], [-5.35, 0.69, 3.68], [-8.56, -0.11, 3.57], [-9.16, -1.88, 3.48], [-8.26, -2.96, 3.43],
  [-5.79, -3.56, 3.39], [-1.9, -3.92, 3.21], [2.16, -4.71, 3.03], [3.41, -5.62, 3], [3.42, -7.35, 3], [2.17, -8.11, 2.96], [-1.42, -8.03, 2.78], [-4.71, -7.76, 2.68],
  [-6.33, -8.52, 2.63], [-6.79, -10.41, 2.52], [-7.15, -14.48, 2.51], [-7.2, -18.16, 2.37], [-5.53, -19.75, 2.29], [-3.27, -20.38, 2.13], [-1.99, -19.77, 2.03], [-0.87, -17.77, 2.08],
  [-0.91, -15.5, 1.87], [-1.47, -11.86, 0.95], [-2.19, -8.19, 0.75], [-2.94, -4.52, 0.75], [-3.5, -0.82, 0.8], [-3.9, 2.91, 0.98], [-4.25, 6.64, 0.98], [-4.7, 9.3, 0.98],
  [-5.5, 10.8, 0.98], [-6.65, 11.2, 0.98], [-7.8, 10.7, 0.98], [-8.45, 9.2, 0.98], [-8.7, 5.96, 0.98], [-8.89, 2.22, 0.98], [-9.16, -1.51, 0.98],
]
const WAY: Ride = { half: 0.75, high: 1.45, wide: 0.55, deep: 0.36 }, LOST = 0.014
const S = alongKeys(KEYS), FOOT = S[10], CREST = S[18], BRAKE = S[115]

interface Parts { red: Part; cream: Part; blue: Part; board: Part; gold: Part; skin: Part; hair: Part; purple: Part; white: Part; glass: Part; lamp: Part; bulb: Part }

/** The tall columns in the bends of the rows, from the lidar: x, y, top. */
const COLS: [number, number, number][] = [
  [-5.6, 14.4, 13.4], [3.5, 14.3, 13.4], [-5.9, 10.4, 11], [3.1, 10, 11.2], [-6.2, 6.7, 10.2], [2.5, 5.9, 10], [-6.9, 2.3, 9.5], [2.4, 1.9, 9.9], [-7.3, -1.4, 9], [1.9, -1.4, 9.2], [1.6, -6.1, 3.2],
]
/** Decks between two columns, with a railing: columns and heights. */
const DECKS: [number, number, number][] = [[0, 1, 10.7], [2, 3, 10], [6, 7, 9.1], [0, 1, 5], [6, 7, 3.4]]
function frame(P: Parts, F: Hang[], fine: boolean) {
  const R = new Frame(P.cream, F, fine, WAY, fine ? 4 : 3, undefined), r = fine ? 0.2 : 0.24
  const at = COLS.map(([x, y, top]) => R.stand(x, y, top, r))
  COLS.forEach(([, , top], k) => { const a = at[k]; if (a) R.arms(...a, top, 4.6, fine ? 0.09 : 0.13) })
  for (const [i, j, z] of DECKS) {
    const a = at[i], b = at[j]
    if (!a || !b || !R.beam([a[0], a[1], z], [b[0], b[1], z], fine ? 0.12 : 0.16, false) || !fine) continue
    slab(P.cream, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.2, z + 0.16], [(b[0] - a[0]) / 2 - 0.4, (b[1] - a[1]) / 2, 0], [0, 0.3, 0], [0, 0, 0.04])
    handrail(P.blue, [[a[0] + 0.4, a[1] - 0.47, z + 0.2], [b[0] - 0.4, b[1] - 0.47, z + 0.2]], 0.9)
  }
  // Raked braces from each column's foot towards its partner across the ride.
  for (let k = 0; k + 1 < 10; k += 2) for (const [i, j] of [[k, k + 1], [k + 1, k]]) { const a = at[i], b = at[j]; if (!a || !b) continue; const m = add(mul([...a, 0], 0.45), mul([...b, 0], 0.55)); if (fine && R.free([[...a, 4.4], [m[0], m[1], 0.05]], 0.09, 0, 0)) rod(P.cream, [...a, 4.4], [m[0], m[1], 0], 0.09, 4) }
  portal(P, F, R, fine)
  // Posts under the lift's stair.
  for (const c of [12.6, 14.4, 16.2, 18]) { const f = F.reduce((m, q) => (Math.abs(q.s - at2(c)) < Math.abs(m.s - at2(c)) ? q : m)); if (R.stand(f.p[0] + 1.25, f.p[1], f.p[2] - 0.3, r * 0.55)) R.held.push(f.s) }
  R.posts(fine ? 4.6 : 6, fine ? 0.13 : 0.17, 0.75, false, 0.5)
  R.done()
}
const at2 = (c: number) => { const i = Math.floor(c); return S[i] + (S[i + 1] - S[i]) * (c - i) }

/** The portal across the south end: a trussed beam on two three-legged trestles, with the block brakes on top. */
const PY = -22.9, PZ = 7.2, PX: P2 = [-9.2, 2.9]
function portal(P: Parts, F: Hang[], R: Frame, fine: boolean) {
  const w = 0.55, h = 1.25, r = fine ? 0.08 : 0.13, m = fine ? 9 : 5, X = (k: number) => PX[0] + ((PX[1] - PX[0]) * k) / m
  for (const y of [PY - w, PY + w]) {
    for (const z of [PZ, PZ - h]) rod(P.cream, [PX[0], y, z], [PX[1], y, z], r, 4, 'both')
    for (let k = 0; k < m; k++) rod(P.cream, [X(k), y, k % 2 ? PZ : PZ - h], [X(k + 1), y, k % 2 ? PZ - h : PZ], r * 0.8, 3)
  }
  if (fine) for (let k = 0; k <= m; k++) for (const z of [PZ, PZ - h]) rod(P.cream, [X(k), PY - w, z], [X(k), PY + w, z], r * 0.8, 3)
  for (const f of F) if (f.p[2] > 7 && f.p[1] < -21.5) R.held.push(f.s)
  // The brakes' deck beside the track, with its railing.
  box(P.cream, -8.4, -2.4, -21.7, -21.1, 7.5, 7.62); if (fine) handrail(P.blue, [[-8.4, -21.12, 7.62], [-2.4, -21.12, 7.62]])
  for (const [x, s] of [[PX[0], -1], [PX[1], 1]]) for (const [dx, dy] of [[0.1, -1.6], [0.1, 1.6], [1.5, 0]]) {
    let g: V3 | undefined
    const top: V3 = [x - s * 0.1, PY + Math.sign(dy) * w, PZ - h]
    const want: P2 = [x + s * dx, PY + dy], near = Array.from({ length: 81 }, (_, k): P2 => [want[0] + ((k % 9) - 4) * 0.35, want[1] + (Math.floor(k / 9) - 4) * 0.35]).sort((a, b) => Math.hypot(a[0] - want[0], a[1] - want[1]) - Math.hypot(b[0] - want[0], b[1] - want[1]))
    for (const n of near) if (R.free([[...n, 0], top], fine ? 0.2 : 0.24, 0, 0)) { g = [...n, 0]; break }
    if (!g) { R.lost.push(`portal leg ${x}`); continue }
    rod(P.cream, g, top, fine ? 0.2 : 0.24, 4)
  }
}
/** The stair beside the lift, from and to so far from the middle of the track. */
const IN = 0.68, OUT = 1.6
function lift(P: Parts, F: Hang[], fine: boolean) {
  const L = F.filter((f) => f.s > FOOT + 1 && f.s < CREST - 1.5), K = sections(L, 12, 4).slice(0, -1), end = F.filter((f) => f.s < CREST).at(-1)!
  if (K[K.length - 1] !== end) K.push(end)
  // The pale stair up its east side, on a deep raked beam.
  for (let i = 0; i + 1 < K.length; i++) {
    const q = (f: Hang, l: number, u: number) => off(f, -l, u), a = K[i], b = K[i + 1]
    for (const [l0, u0, l1, u1, n] of [[IN, 0.02, OUT, 0.02, a.up], [OUT, 0.02, OUT, -0.4, mul(a.left, -1)], [OUT, -0.4, IN, -0.4, mul(a.up, -1)], [IN, -0.4, IN, 0.02, a.left]] as [number, number, number, number, V3][]) poly(P.cream, [q(a, l0, u0), q(a, l1, u1), q(b, l1, u1), q(b, l0, u0)], n)
  }
  poly(P.cream, [[IN, 0.02], [OUT, 0.02], [OUT, -0.4], [IN, -0.4]].map(([l, u]) => off(K[0], -l, u)), mul(K[0].t, -1)); poly(P.cream, [[IN, 0.02], [OUT, 0.02], [OUT, -0.4], [IN, -0.4]].map(([l, u]) => off(end, -l, u)), end.t)
  if (fine) handrail(P.blue, K.map((f) => off(f, 0.05 - OUT, 0.02)))
  // The hoops' inner posts stand on the stair, clear of the car, 0.78 m wide to either side.
  const n = fine ? 7 : 4
  for (let k = 0; k < n; k++) {
    const s = FOOT + 3 + ((CREST - FOOT - 4.5) * k) / (n - 1), f = L.reduce((m, q) => (Math.abs(q.s - s) < Math.abs(m.s - s) ? q : m)), z = f.p[2], a: V3 = [f.p[0] + (fine ? 0.92 : IN), f.p[1], z], b: V3 = [f.p[0] + OUT + 0.03, f.p[1], z], r = fine ? 0.05 : 0.09
    for (const q of [a, b]) rod(P.cream, q, add(q, [0, 0, 2]), r, 3)
    hoop(P.cream, fine ? P.bulb : undefined, add(a, [0, 0, 2]), add(b, [0, 0, 2]), 0.35, r, fine ? 6 : 3)
  }
}

/** The grinning face with its gilt scrolls, `k` m from the middle to the top of the frame. */
function face(P: Parts, q: (u: number, v: number, w: number) => V3, k: number, fine: boolean) {
  const at = (R: Pt[]): Pt[] => R.map(([u, v]) => [u * k, v * k]), S = (p: Part, R: Pt[], m: Pt, w: number, e = 0) => shape(p, q, at(R), [m[0] * k, m[1] * k], w, e)
  // The frame: a flat ring of scrolls, with two rays up and two curls down.
  const out: Pt[] = [[0, 1], [0.4, 0.9], [0.62, 0.72], [1.12, 0.92], [0.86, 0.5], [0.92, 0.1], [0.8, -0.25], [1.05, -0.62], [0.7, -0.95], [0.3, -0.8], [0, -0.98]]
  const all = [...out, ...out.slice(1, -1).reverse().map(([u, v]): Pt => [-u, v])]
  S(P.board, all, [0, 0], 0.05, 0.1); S(P.gold, all.map(([u, v]): Pt => [u * 0.9, v * 0.9]), [0, 0], 0.07)
  if (fine) S(P.purple, oval([0, 0.05], 0.7, 0.78, 14), [0, 0.05], 0.09)
  S(P.skin, [[0, -0.76], [0.26, -0.62], [0.46, -0.25], [0.5, 0.15], [0.42, 0.55], [0, 0.66], [-0.42, 0.55], [-0.5, 0.15], [-0.46, -0.25], [-0.26, -0.62]], [0, 0], 0.11)
  S(fine ? P.hair : P.board, [[0.5, 0.3], [0.53, 0.62], [0.3, 0.8], [0.04, 0.72], [-0.04, 0.72], [-0.3, 0.8], [-0.53, 0.62], [-0.5, 0.3], [-0.38, 0.5], [0, 0.6], [0.38, 0.5]], [0, 0.66], 0.13)
  // The grin, from ear to ear.
  const grin = (o: number): Pt[] => [[-0.42 + o, -0.12 - o * 0.3], [-0.2, -0.24 - o], [0.2, -0.24 - o], [0.42 - o, -0.12 - o * 0.3], [0.22, -0.48 + o], [0, -0.55 + o], [-0.22, -0.48 + o]]
  S(P.board, grin(0), [0, -0.36], 0.13)
  if (!fine) return
  S(P.white, grin(0.05), [0, -0.36], 0.145)
  for (const s of [-1, 1]) {
    S(P.white, oval([s * 0.2, 0.2], 0.11, 0.07, 7), [s * 0.2, 0.2], 0.13); S(P.blue, oval([s * 0.2, 0.2], 0.05, 0.06, 6), [s * 0.2, 0.2], 0.145)
    S(P.hair, [[s * 0.07, 0.32], [s * 0.2, 0.4], [s * 0.36, 0.34], [s * 0.2, 0.35]], [s * 0.2, 0.37], 0.13)
  }
  S(P.board, [[-0.05, 0.02], [0.05, 0.02], [0.07, -0.08], [-0.07, -0.08]], [0, -0.04], 0.13)
}
function signs(P: Parts, fine: boolean) {
  // The long board on the two northern columns, the same on both sides; the face is at its west end.
  const z = 13.4
  box(P.board, -4.1, 4.2, 14.24, 14.36, z, z + 1.35)
  rod(P.cream, [-5.6, 14.3, 13.3], [3.7, 14.3, 13.3], fine ? 0.09 : 0.13, 4, 'both')
  for (const s of [1, -1]) {
    const q = board([0.05, 14.3 - s * 0.07, z], [s, 0]), t = (u: number, v: number, w: number) => q(u, v, w)
    write(P.gold, 'THE TICKLER', -3.95 - (s < 0 ? 0.05 : 0), 3.95, 0.22, 0.92, t, !fine, 0.2)
    face(P, board([-4.95, 14.3 - s * 0.02, z + 0.75], [s, 0]), 0.98, fine)
    if (fine) for (const u of [-2.4, 2.4]) spot(P.hair, P.lamp, q, u, 1.75)
  }
  // The portal's sign, in a ring under its beam, and the face on its east leg.
  const c: V3 = [-3.9, PY - 0.75, 6], q = board(c, [1, 0]), n = fine ? 20 : 10
  for (let k = 0; k < n; k++) { const a = (2 * Math.PI * k) / n, b = (2 * Math.PI * (k + 1)) / n; rod(P.cream, q(1.95 * Math.cos(a), 1.95 * Math.sin(a), 0), q(1.95 * Math.cos(b), 1.95 * Math.sin(b), 0), fine ? 0.07 : 0.11, 3) }
  face(P, board([c[0], c[1], 6.5], [1, 0]), 1.35, fine)
  shape(P.board, q, [[-1.95, -1.55], [1.95, -1.55], [1.95, -0.75], [-1.95, -0.75]], [0, -1.15], 0.05, 0.1)
  write(P.gold, 'THE TICKLER', -1.8, 1.8, -1.45, 0.6, (u, v, w) => q(u, v, 0.06 + w), !fine, 0.2)
  face(P, board([3.3, PY - 1.6, 3.8], [1, 0]), 1.05, fine)
}
function buildings(P: Parts, fine: boolean) {
  // The shelter over the station: pale sheets on yellow frames, its corners from the lidar.
  for (const [y0, y1] of fine ? [[-20, -14.3], [-13.7, -7.4]] : [[-20, -7.4]]) box(P.glass, -13.9, -8.5, y0, y1, 3.3, 3.42)
  const m = fine ? 5 : 3, r = fine ? 0.09 : 0.13
  for (let k = 0; k < m; k++) { const y = -19.8 + (12.2 * k) / (m - 1); rod(P.cream, [-13.7, y, 3.22], [-8.7, y, 3.22], r, 4, 'both'); for (const x of [-13.7, -8.7]) rod(P.cream, [x, y, 0], [x, y, 3.22], r, 4) }
  box(P.cream, -13.6, -10.85, -19, -8, 0, 0.95, 'd'); if (fine) handrail(P.blue, [[-13.5, -19, 0.95], [-13.5, -8, 0.95]])
  // The operators' booth at the north-east corner: cream walls framed in red under a hipped blue roof.
  hut(P.cream, 4.5, 6.3, 12.9, 14.6, 2.5)
  const e = 0.35, c: V3 = [5.4, 13.75, 3.15], R: V3[] = [[4.5 - e, 12.9 - e, 2.45], [6.3 + e, 12.9 - e, 2.45], [6.3 + e, 14.6 + e, 2.45], [4.5 - e, 14.6 + e, 2.45]]
  R.forEach((a, i) => { const b = R[(i + 1) % 4]; poly(P.blue, [a, b, c], [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 1]) }); poly(P.blue, R, [0, 0, -1])
}

const COLOURS = {
  red: finish('tickler-red', 0xb0303f), cream: finish('tickler-yellow', 0xe0dba4), blue: finish('tickler-blue', 0x3f6ea8), board: finish('neon-tickler-red', 0x8e2430), gold: finish('neon-tickler-gold', 0xf0b83e),
  skin: finish('neon-tickler-skin', 0xf0cdb4), hair: finish('tickler-black', 0x2c2628), purple: finish('neon-tickler-purple', 0x8a62ae), white: finish('neon-tickler-white', 0xf5f2ea), glass: finish('tickler-sheet', 0xc6cbc6),
  lamp: FLOODLIGHT, bulb: finish('lamp-tickler', 0xffe2a8),
}
/** The car: a round tub on a low truck, padded round its rim, with the ride's face on it. x forward, y left, z up from the rails. */
function car(): CarParts {
  const red = new Part(), black = new Part(), face = new Part(), n = 12
  const at = (a: number, z: number, x: number, y: number): V3 => { const c = Math.cos(a), s = Math.sin(a), e = 0.75; return [x * Math.sign(c) * Math.abs(c) ** e, y * Math.sign(s) * Math.abs(s) ** e, z] }
  const ring = (z: number, x: number, y: number) => Array.from({ length: n }, (_, k) => at(((k + 0.5) / n) * 2 * Math.PI, z, x, y))
  for (const x of [0.55, -0.55]) for (const s of [1, -1]) slab(black, [x, s * 0.47, 0.06], [0.15, 0, 0], [0, 0.07, 0], [0, 0, 0.11])
  slab(black, [0, 0, 0.2], [0.66, 0, 0], [0, 0.4, 0], [0, 0, 0.06])
  loft(red, [ring(0.27, 0.6, 0.52), ring(0.48, 0.8, 0.67), ring(0.62, 0.86, 0.72)])
  // The open upper wall, in and out, and the floor of the tub is the loft's lid.
  const lo = ring(0.62, 0.86, 0.72), hi = ring(0.98, 0.9, 0.75), li = ring(0.62, 0.8, 0.66), top = ring(0.98, 0.84, 0.69)
  for (let k = 0; k < n; k++) { const j = (k + 1) % n, o: V3 = [hi[k][0] + hi[j][0], hi[k][1] + hi[j][1], 0]; poly(red, [lo[k], lo[j], hi[j], hi[k]], o); poly(red, [li[k], li[j], top[j], top[k]], mul(o, -1)); poly(red, [hi[k], hi[j], top[j], top[k]], [0, 0, 1]) }
  for (const z of [1.04, 1.17]) { const R = ring(z, 0.87, 0.71); tube(black, [...R, R[0]], Array(n + 1).fill(0.055), 4) }
  // Two benches back to back.
  slab(black, [0, 0, 0.92], [0.09, 0, 0], [0, 0.56, 0], [0, 0, 0.3], 'd')
  for (const s of [1, -1]) {
    slab(black, [s * 0.3, 0, 0.7], [0.22, 0, 0], [0, 0.5, 0], [0, 0, 0.08], 'd')
    // Two faces on each side.
    for (const x of [0.42, -0.42]) {
      const q = (u: number, v: number, w: number): V3 => [x + u, s * (0.735 + w + v * 0.05 - Math.abs(x + u) * 0.03), 0.7 + v]
      poly(face, Array.from({ length: 8 }, (_, k) => q(0.12 * Math.cos((k * Math.PI) / 4), 0.17 * Math.sin((k * Math.PI) / 4), 0.02)), [0, s, 0])
      poly(black, [q(-0.125, 0.06, 0.03), q(0.125, 0.06, 0.03), q(0.09, 0.18, 0.03), q(-0.09, 0.18, 0.03)], [0, s, 0]); poly(black, [q(-0.07, -0.06, 0.03), q(0.07, -0.06, 0.03), q(0, -0.11, 0.03)], [0, s, 0])
    }
  }
  return [{ part: red, material: COLOURS.red }, { part: black, material: COLOURS.hair }, { part: face, material: COLOURS.cream }]
}
async function build(file: string, fine: boolean, tris: number, bytes: number, F: Hang[]) {
  const P = Object.fromEntries(Object.keys(COLOURS).map((k) => [k, new Part()])) as unknown as Parts
  if (!fine) P.glass = P.cream
  // The rows' rails stand on deep plates along the brakes.
  if (fine) ladder(P.red, F, { gauge: 0.9, r: 0.075, tie: 0.9, deg: 10, deep: [[34, 66], [74, 81], [91, 97], [107, 113], [122, 128], [136, 142], [230, 238], [262, 268], [291, 297]] }); else band(P.red, F, 24)
  frame(P, F, fine); lift(P, F, fine); signs(P, fine); buildings(P, fine)
  const parts = (Object.keys(COLOURS) as (keyof Parts)[]).filter((k) => P[k].triangles && (fine || k !== 'glass')).map((k) => ({ part: P[k], material: COLOURS[k] }))
  raise(parts.map((q) => q.part), LOW)
  const run = fine ? train(F, [car()], { start: 7.5, lift: FOOT, crest: 71, brake: BRAKE, creep: 2, chain: 2, losses: [LOST, 0], dwell: 8, drives: [{ from: 172, to: 181, speed: 2.5 }] }, { pitch: 1.8, base: 1.1, off: 0.05, twist: 1.5, raise: LOW }) : undefined
  await save('The Tickler', file, parts, tris, bytes, { height: 15.1 + LOW, trackLength: 395 }, run)
}
const F = hang(KEYS, { slow: [[BRAKE, CREST]], ease: 0.12, most: 12, lost: LOST })
if (process.env.DUMP) await Bun.write(process.env.DUMP, JSON.stringify(F))
report(F, WAY, LOST, BRAKE, 45)
await build('nyc-tickler.glb', false, 5000, 250_000, F)
await build('nyc-tickler.detail.glb', true, 20_000, 1_000_000, F)
