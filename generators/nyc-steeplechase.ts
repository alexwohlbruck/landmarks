/**
 * Steeplechase, Luna Park (Scream Zone), Coney Island, New York: procedural,
 * CC0-1.0.
 * bun generators/nyc-steeplechase.ts
 * Writes models/nyc-steeplechase.glb and models/nyc-steeplechase.detail.glb.
 *
 * Zamperla Motocoaster of 2011, ridden on horses. In ride order: station under
 * the red roof, a right turn, the launch north up the west side, the climbing
 * north turn, the long top run south-west, the south turn, up the east side,
 * the second oval, the west side and its own oval, the low figure of eight, the
 * last turn at the north end and the brakes down the east side.
 *
 * Frame: x east, y north, z up, metres; bearing 0; origin at the anchor
 * (40.5737376 N, 73.9799239 W), as before. z = 0 here is the ride's own ground;
 * the written model stands LOW higher, its feet run down to y = 0.
 *
 * Measured. The lidar of 2014 (USGS 3DEP, NY_NewYorkCity, public domain) holds
 * the whole track at about seven returns a square metre, in every class. One
 * closed curve was fitted to it. The aerials of 2016 to 2024 (New York State ITS
 * orthoimagery, public) show the same plan, and two photos (*), through fitted
 * cameras, the same heights. Track drawn 366 m (published 1,194 ft, 364 m).
 * Rails at 13.3 m at the top, 12 on the south turn. The published 65 ft
 * (19.8 m) is not borne out: nothing in the lidar is over 16.5 m.
 *
 * Against the old model: it launched up the east side and drew one lap of
 * 201 m; the ride launches up the west side and has three more ovals inside. The
 * crest is 13.3 m, not 16.5.
 *
 * Also measured: the station's and the two sheds' roofs, the frame round the
 * south turn, the heights of the cross beams, the walkways, four of the signs.
 * Estimated: which column stands under which beam, the posts under the rest of
 * the track, the lean in the bends (30 to 40 degrees in the lidar).
 *
 * Signs: four STEEPLECHASE boards, over the south turn, on the station's east
 * gable and on both sides, lettered beyond STYLE.md's "Famous signs"; the racing
 * horses on their crowns are bold shapes. Night: the boards and their spotlights
 * glow. No night photo with an open licence was found.
 *
 * Published: Coasterpedia, "Steeplechase (Luna Park)". Plan checked against
 * OpenStreetMap (ODbL), way/952516012 and way/355345474.
 * Photos, Wikimedia Commons, all evidence
 * - "Luna Park - Steeplechase - side view" *, "- underneath", "- train closeup",
 *   Larry Syverson, CC BY-SA 2.0
 * - "Steeplechase Amusement Park" *, Kidfly182, CC BY-SA 4.0
 * - "Steeplechase Scream Zone Luna Park Coney Island", Eliedion, CC BY-SA 3.0
 *
 * The close-up model moves (STYLE.md, "Animation"): one train of six cars, two
 * horses abreast in each, runs the measured track in a loop, without riders. It
 * is launched to the published 40 mph; after that the energy check gives its
 * speed, and station and brakes are paced by estimate. Frame 0 stands in the
 * station. The train is from "Luna Park - Steeplechase - train closeup" and
 * "- side view" and "Steeplechase Scream Zone Luna Park Coney Island"; which car
 * has the grey horses is partly guessed.
 *
 * Left out: fences, the launch wheels, the queue's striped awnings.
 */
import { train, type CarParts } from './coaster-train'
import { add, mul, slab, tube, type P2 } from './heidepark-krake'
import type { Pt } from './lettering'
import { Part, type V3 } from './mesh'
import { alongKeys, band, bead, board, box, Frame, gable, handrail, hut, ladder, oval, rod, shape, spot, write } from './nyc-luna-plan'
import { hang, loft, raise, save, type Hang } from './nyc-soarin-eagle'
import { report, type Ride } from './nyc-tonys-express'
import { FLOODLIGHT, finish } from './palette'

/** The ride's ground over the lowest map ground under it (tools/terrain.ts check). */
const LOW = 0.3
/** The rails' top about every 3.5 m in ride order: x, y and height over the ground, from the lidar. */
const KEYS: number[][] = [
  [3, -13.19, 1.69], [-0.74, -13.24, 1.7], [-4.44, -12.78, 1.7], [-6.81, -11.04, 1.72], [-7.97, -8.34, 1.77], [-8.08, -4.6, 1.94], [-8.05, -0.86, 2.06], [-8.05, 2.89, 2.15],
  [-8.05, 6.63, 2.24], [-8.05, 10.38, 2.33], [-8.05, 14.12, 2.42], [-8.04, 17.87, 2.52], [-7.95, 21.65, 2.62], [-7.87, 25.29, 3.5], [-7.28, 28.71, 5], [-5.51, 31.49, 6.36],
  [-2.91, 33.33, 8.04], [0.05, 34.13, 9.9], [3.35, 33.26, 11.4], [5.97, 30.52, 12.38], [6.97, 26.91, 13.06], [6.04, 23.29, 13.25], [4.58, 19.75, 13.08], [3.26, 16.29, 12.89],
  [2.06, 12.77, 12.76], [0.81, 9.22, 12.63], [-0.41, 5.68, 12.5], [-1.68, 2.14, 12.31], [-2.9, -1.33, 12.19], [-2.76, -4.73, 12], [-1.24, -7, 11.81], [1.92, -8.56, 11.74],
  [5.59, -7.87, 11.39], [7.89, -6.05, 11.26], [8.87, -3.38, 11.26], [8.48, 0.31, 11.09], [7.11, 3.86, 10.37], [6.35, 7.47, 9.91], [6.95, 11.11, 10.2], [8.23, 14.79, 10.5],
  [8.21, 18.43, 10.2], [6.22, 21.24, 9.72], [3.09, 22.61, 9.6], [0.3, 22.23, 9.72], [-2.6, 20.08, 9.97], [-3.52, 17.52, 9.74], [-2.98, 13.87, 9.52], [-1.43, 10.42, 9.38],
  [0.12, 7.06, 9.18], [1.75, 3.74, 9.06], [3.47, 0.38, 8.89], [4.14, -3.27, 8.9], [3.05, -6.03, 8.94], [0.72, -7.81, 8.58], [-2.24, -8.17, 8.1], [-5.96, -6.96, 7.88],
  [-7.84, -4.95, 7.69], [-8.13, -1.25, 7.83], [-7.2, 2.5, 7.61], [-6.13, 6.07, 6.87], [-5.55, 9.74, 6.58], [-6, 13.43, 6.95], [-6.82, 17.1, 7.15], [-6.53, 20.66, 6.81],
  [-4.66, 23.75, 6.74], [-2.3, 25.16, 6.95], [1.3, 24.91, 6.92], [3.52, 23.44, 6.45], [4.82, 20.25, 5.99], [4.47, 16.72, 6.04], [2.52, 13.66, 5.95], [-0.23, 11.1, 5.88],
  [-3.06, 8.67, 5.66], [-4.92, 5.56, 4.98], [-5.31, 1.96, 4.38], [-3.72, -1.41, 4.34], [-1.3, -3.02, 4.37], [1.63, -2.94, 4.19], [4.9, -0.98, 4.54], [6.42, 1.6, 4.94],
  [6.48, 4.52, 4.71], [4.97, 7.9, 3.75], [2.99, 10.94, 2.46], [0.96, 13.98, 2.01], [-1.19, 17.18, 2.85], [-3.24, 20.33, 4.02], [-3.95, 23.02, 3.93], [-3.02, 26.63, 3.47],
  [-1.25, 28.83, 3.68], [1.46, 29.62, 3.26], [5.11, 29.03, 2.94], [7.13, 27.06, 2.83], [8.45, 23.57, 2.8], [8.67, 19.79, 2.68], [8.71, 16.05, 2.55], [8.7, 12.3, 2.46],
  [8.7, 8.56, 2.37], [8.7, 4.81, 2.26], [8.7, 1.07, 2.14], [8.73, -2.67, 1.99], [8.61, -6.41, 1.86], [7.83, -10.08, 1.81], [5.83, -12.25, 1.71],
]
const WAY: Ride = { half: 0.6, high: 1.7, wide: 0.55, deep: 0.3 }, LOST = 0.018
const S = alongKeys(KEYS), BRAKE = S[92], LAUNCH = S[13]
/** The lean through the climbing turn, which the launch and not the crest gives its speed. */
const turn = (s: number) => (s > 44 && s < 78 ? -30 * Math.sin((Math.PI * (s - 44)) / 34) ** 2 : 0)

interface Parts { cream: Part; roof: Part; maroon: Part; face: Part; orange: Part; green: Part; dark: Part; lamp: Part; bulb: Part }

/** The frame round the south turn: its posts and the beams between them, tops from the lidar. */
const CORNERS: P2[] = [[-4.1, -9.6], [5.2, -9.6], [10.5, -3.5], [5.2, -3.6], [0.5, -3.6], [-4.1, -3.6]]
/** Cross beams, read off the lidar: y, from x, to x, height of the top. */
const ROWS: [number, number, number, number][] = [
  [0.7, -10.5, 10.4, 7.2], [-3.6, -10.5, 5.2, 7.3], [-9.6, -4.1, 5.2, 7.35], [4.6, -2.6, 7.4, 8.6], [9.1, 1.2, 7.4, 7.3], [13.2, 2.6, 7.8, 9.5], [13.2, -5.8, 2.6, 5.35],
  [17.4, 3.4, 9.2, 9.5], [17.4, -7.2, -0.6, 6.15], [21.2, -7.2, -4.2, 6.2], [21.2, 0.4, 5.2, 5.5], [25, -5, 1, 6.25], [25, 0, 6.6, 5.5],
]
function frame(P: Parts, F: Hang[], fine: boolean) {
  const R = new Frame(P.cream, F, fine, WAY, fine ? 7 : 3, P.cream), r = fine ? 0.2 : 0.24
  // Every beam ends on a column where that column really stands.
  const cols: { want: P2; at: P2 }[] = []
  const col = (x: number, y: number, top: number, k: number): P2 | undefined => {
    const old = cols.find((c) => Math.hypot(c.want[0] - x, c.want[1] - y) < 0.85)
    if (old) return old.at
    const at = R.stand(x, y, top, r * k)
    if (at) cols.push({ want: [x, y], at })
    return at
  }
  const tie = (a: P2 | undefined, za: number, b: P2 | undefined, zb: number, k: number, stubs = true) => { if (a && b) R.beam([...a, za], [...b, zb], r * k, stubs) }
  const at = CORNERS.map(([x, y]) => col(x, y, 11, 1.1)), top = (k: number) => (k === 2 || k === 3 ? 10.45 : 10.75)
  for (const [i, j] of [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4], [0, 4], [0, 5], [4, 5]]) tie(at[i], top(i), at[j], top(j), 0.85)
  // The west side's lower half of it, which carries that side's sign.
  const w0 = col(-10.5, -3.6, 7.5, 1), w1 = col(-10.5, 0.7, 7.5, 1)
  tie(w0, 7.3, w1, 7.3, 0.85, false); tie(w0, 7.3, at[0], 7.3, 0.85)
  col(10.4, 0.7, 7.5, 1)
  for (const [y, x0, x1, z] of ROWS) tie(col(x0, y, z, 0.9), z - 0.2, col(x1, y, z, 0.9), z - 0.2, 0.8)
  // The launch and brake straights and the way through the station stand on short bents.
  const low = (f: Hang) => f.p[2] < 2.75 && (Math.abs(f.p[0]) > 7 || f.p[1] < -9)
  F.forEach((f, i) => {
    if (!low(f)) return
    R.held.push(f.s)
    if (i % (fine ? 6 : 12) === 0) for (const s of [1, -1]) { const q = add(f.p, mul(f.left, s * 0.47)); rod(P.cream, [q[0], q[1], 0], [q[0], q[1], q[2] - 0.12], fine ? 0.08 : 0.12, fine ? 4 : 3) }
  })
  R.posts(fine ? 3.6 : 4.6, r * 0.85, 1.9, fine)
  R.done()
}

/** A STEEPLECHASE board, its foot's middle at `c`, read along `d`: 2.9 m wide, 1.4 m to the top of its crown. */
function sign(P: Parts, c: V3, d: P2, fine: boolean) {
  const q = board(c, d), ring = (e: number): Pt[] => [[-1.45 + e, e], [1.45 - e, e], [1.45 - e, 0.86 - e], [1.12 - e, 0.86 - e], ...oval([0, 0.86 - e], 1.02 - e * 0.5, 0.56, 8, 0.12, Math.PI - 0.12), [-1.12 + e, 0.86 - e], [-1.45 + e, 0.86 - e]]
  shape(P.maroon, q, ring(0), [0, 0.5], 0.06, 0.12); shape(P.face, q, ring(0.09), [0, 0.5], 0.08)
  write(P.orange, 'STEEPLECHASE', -1.29, 1.29, 0.14, 0.62, (u, v, w) => q(u, v, 0.09 + w), !fine, 0.2)
  // The race on the crown: a strip of turf and three horses.
  shape(P.green, q, oval([0, 0.9], 0.8, 0.34, 8, 0, Math.PI), [0, 0.95], 0.1)
  if (!fine) return
  for (const u of [-0.42, 0, 0.42]) {
    shape(P.maroon, q, [[u - 0.15, 1], [u + 0.1, 1], [u + 0.18, 1.1], [u + 0.1, 1.09], [u - 0.15, 1.08]], [u, 1.04], 0.12)
    for (const s of [-0.13, 0.08]) shape(P.maroon, q, [[u + s, 1.01], [u + s + 0.04, 1.01], [u + s * 1.7, 0.93]], [u + s, 0.99], 0.12)
    shape(P.orange, q, oval([u - 0.02, 1.12], 0.045, 0.06, 5), [u - 0.02, 1.12], 0.12)
  }
  for (let k = 0; k <= 10; k++) for (const v of [0.045, ...(k === 0 || k === 10 ? [0.32, 0.6] : [])]) bead(P.bulb, q(-1.4 + 0.28 * k, v, 0.08), 0.04)
  for (const u of [-0.8, 0.8]) spot(P.dark, P.lamp, q, u, 1.75)
}
function signs(P: Parts, fine: boolean) {
  const e = 1 / Math.hypot(5.3, 6.1)
  sign(P, [8.25, -6.82, 10.72], [5.3 * e, 6.1 * e], fine)
  sign(P, [7.12, -13.8, 4.85], [0, 1], fine)
  sign(P, [-10.75, -1.45, 7.5], [0, -1], fine)
  sign(P, [10.75, -1.4, 7.5], [0, 1], fine)
}
function buildings(P: Parts, fine: boolean) {
  // The station: roof corners and ridge from the lidar, on cream posts.
  gable(P.roof, P.cream, -5.6, 6.95, -15.5, -9.9, 4.95, 5.85)
  const n = fine ? 5 : 3, t = fine ? 0.11 : 0.15
  for (const y of [-15.1, -10.3]) for (let k = 0; k < n; k++) { const x = -5.1 + (11.5 * k) / (n - 1); box(P.cream, x - t, x + t, y - t, y + t, 0, 4.85, 'dD'); if (fine) for (const s of k === 0 ? [1] : k === n - 1 ? [-1] : [1, -1]) rod(P.cream, [x, y, 3.9], [x + s * 0.8, y, 4.7], 0.06, 3) }
  for (const [y0, y1] of [[-15.4, -13.95], [-12.35, -10]]) box(P.cream, -3.2, 3.6, y0, y1, 0, 1.75, 'd')
  if (fine) { handrail(P.cream, [[-3.2, -15.3, 1.75], [3.6, -15.3, 1.75]]); handrail(P.cream, [[-3.2, -10.1, 1.75], [3.6, -10.1, 1.75]]) }
  // The two sheds at the north end, under the same red roofs.
  gable(P.roof, P.cream, -10.9, -2.7, 31.1, 35.1, 2.75, 3.85); hut(P.cream, -10.6, -3, 31.4, 34.8, 2.65)
  gable(P.roof, P.cream, 5.6, 10.2, 31.3, 36.1, 2.55, 3.25); hut(P.cream, 5.9, 9.9, 31.6, 35.8, 2.45)
  // Walkways beside the launch and the brakes.
  for (const [x0, x1, y0, y1, z, o] of [[-6.95, -6.05, -7, 9.4, 1.85, -6.1], [9.65, 10.75, -3, 18, 1.95, 10.7]]) {
    box(P.cream, x0, x1, y0, y1, z - 0.15, z)
    for (let k = 0; k <= 5; k++) rod(P.cream, [(x0 + x1) / 2, y0 + 0.3 + ((y1 - y0 - 0.6) * k) / 5, 0], [(x0 + x1) / 2, y0 + 0.3 + ((y1 - y0 - 0.6) * k) / 5, z - 0.1], 0.09, 3)
    if (fine) handrail(P.cream, [[o, y0, z], [o, y1, z]])
  }
}

const CREAM = finish('steeplechase-cream', 0xe6dfca)
const COLOURS = {
  cream: CREAM, roof: finish('steeplechase-roof', 0xa3474a), maroon: finish('steeplechase-maroon', 0x4f2a30), face: finish('neon-steeplechase-face', 0xf1e9d8), orange: finish('neon-steeplechase-orange', 0xd0612f),
  green: finish('neon-steeplechase-turf', 0x9fb95a), dark: finish('steeplechase-dark', 0x3a3d40), lamp: FLOODLIGHT, bulb: finish('lamp-steeplechase', 0xffe2a8),
}
const BLACK = finish('steeplechase-black', 0x33292a), BROWN = finish('steeplechase-bay', 0x7a4132), GREY = finish('steeplechase-grey', 0xd9d6cf), SADDLE = COLOURS.roof
/** A car: a black platform on its wheels, and two leaping horses with their tack. x forward, y left, z up from the rails. */
function car(left: 'bay' | 'black' | 'grey', right: 'bay' | 'black' | 'grey', last = false): CarParts {
  const coat = { bay: new Part(), black: new Part(), grey: new Part() }, frame = new Part(), tack = new Part()
  for (const x of [0.5, -0.5]) for (const s of [1, -1]) slab(frame, [x, s * 0.53, 0.09], [0.27, 0, 0], [0, 0.08, 0], [0, 0, 0.17], 'D')
  slab(frame, [0, 0, 0.27], [0.62, 0, 0], [0, 0.36, 0], [0, 0, 0.09], 'dD')
  slab(frame, [0, 0, 0.4], [0.82, 0, 0], [0, 0.6, 0], [0, 0, 0.045])
  for (const [y, c] of [[0.3, left], [-0.3, right]] as const) {
    const p = coat[c], ring = (x: number, z: number, w: number, h: number): V3[] => Array.from({ length: 6 }, (_, k): V3 => [x, y + w * Math.cos((k * Math.PI) / 3), z + h * Math.sin((k * Math.PI) / 3)])
    // Barrel, neck, head and both raised forelegs.
    loft(p, [ring(-0.62, 0.86, 0.1, 0.12), ring(-0.34, 0.86, 0.2, 0.25), ring(0.12, 0.92, 0.19, 0.22), ring(0.4, 1.02, 0.13, 0.2)])
    slab(p, [0.43, y, 1.26], [0.12, 0, -0.05], [0, 0.07, 0], [0.09, 0, 0.17], 'd')
    slab(p, [0.62, y, 1.36], [0.15, 0, -0.13], [0, 0.065, 0], [0.05, 0, 0.065])
    for (const e of [0.09, -0.09]) slab(p, [0.5, y + e, 0.76], [0.045, 0, 0.02], [0, 0.04, 0], [0.07, 0, 0.17], 'D')
    slab(frame, [-0.18, y, 0.56], [0.26, 0, 0], [0, 0.11, 0], [0, 0, 0.12], 'dD')
    // The mane, the roll in front of the rider, the saddle and its skirts, the back rest.
    slab(coat.black, [0.24, y, 1.38], [0.15, 0, 0.05], [0, 0.05, 0], [0.02, 0, 0.055])
    slab(coat.black, [0.12, y, 1.2], [0.07, 0, 0], [0, 0.17, 0], [0, 0, 0.08], 'd')
    slab(tack, [-0.2, y, 1.02], [0.2, 0, -0.01], [0, 0.215, 0], [0, 0, 0.14], 'd')
    slab(coat.black, [-0.5, y, 1.18], [0.05, 0, 0], [0, 0.13, 0], [-0.05, 0, 0.14], 'd')
  }
  // The railing behind the last horses.
  if (last) {
    for (const z of [0.5, 1.25]) tube(frame, [[-0.45, 0.58, z], [-0.8, 0.5, z], [-0.8, -0.5, z], [-0.45, -0.58, z]], [0.03, 0.03, 0.03, 0.03], 3)
    for (const y of [-0.5, -0.25, 0, 0.25, 0.5]) tube(frame, [[-0.8, y, 0.42], [-0.8, y, 1.27]], [0.025, 0.025], 3)
    slab(coat.bay, [-0.83, 0, 1.14], [0.015, 0, 0], [0, 0.24, 0], [0, 0, 0.09])
  }
  return [{ part: frame, material: COLOURS.dark }, { part: coat.black, material: BLACK }, { part: coat.bay, material: BROWN }, { part: coat.grey, material: GREY }, { part: tack, material: SADDLE }].filter((q) => q.part.triangles)
}
async function build(file: string, fine: boolean, tris: number, bytes: number, F: Hang[]) {
  const P = Object.fromEntries(Object.keys(COLOURS).map((k) => [k, new Part()])) as unknown as Parts
  if (fine) ladder(P.cream, F, { gauge: 0.95, r: 0.075, tie: 1, deg: 11 }); else band(P.cream, F, 17)
  frame(P, F, fine); buildings(P, fine); signs(P, fine)
  const parts = (Object.keys(COLOURS) as (keyof Parts)[]).filter((k) => P[k].triangles).map((k) => ({ part: P[k], material: COLOURS[k] }))
  raise(parts.map((q) => q.part), LOW)
  const dark = car('black', 'bay'), bay = car('bay', 'black'), grey = car('grey', 'grey')
  const run = fine ? train(F, [dark, bay, grey, dark, grey, car('bay', 'black', true)], { start: 3, lift: 20, crest: 20, brake: BRAKE, creep: 2.5, chain: 2.5, losses: [LOST, 0], dwell: 10, drives: [{ from: 20, to: LAUNCH, speed: 17.9 }] }, { pitch: 1.7, base: 1, off: 0.05, twist: 1.5, raise: LOW }) : undefined
  await save('Steeplechase', file, parts, tris, bytes, { height: 13.3 + LOW, trackLength: 366 }, run)
}
const F = hang(KEYS, { slow: [[BRAKE, LAUNCH]], ease: 0.75, most: 40, lost: LOST, turn })
if (process.env.DUMP) await Bun.write(process.env.DUMP, JSON.stringify(F))
report(F, WAY, LOST, BRAKE, 25)
await build('nyc-steeplechase.glb', false, 5000, 250_000, F)
await build('nyc-steeplechase.detail.glb', true, 20_000, 1_000_000, F)
