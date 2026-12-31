/**
 * Soarin' Eagle, Luna Park, Coney Island, New York: procedural, CC0-1.0.
 * bun generators/nyc-soarin-eagle.ts
 * Writes models/nyc-soarin-eagle.glb and models/nyc-soarin-eagle.detail.glb.
 *
 * Zamperla's first Volare flying coaster (Denver, 2002; here since April 2011):
 * the riders lie under the track. In ride order: station, two and a half turns of spiral
 * lift, a swoop to the north end, a heartline roll on the way back, the block
 * brakes high on the west side, a second roll, and falling runs to and fro.
 *
 * Frame: x east, y north, z up, metres; bearing 0; origin at the anchor
 * (40.5737903 N, 73.9805793 W). z = 0 here is the street, 2.4 m NAVD88; the
 * written model stands LOW higher, its bases run down to y = 0.
 *
 * Measured from lidar (USGS NY_NewYorkCity, 2014, public domain, all classes):
 * the whole track, every run of it, to about 0.1 to 0.2 m; the station roof
 * and floor, the decks' heights, the sign posts and boards, and most columns.
 * Two photos' cameras fitted to that track (* below, 6 to 8 pixels of 1920)
 * confirm it and gave the remaining columns, the decks' ends and the braces.
 * The drawn track is 387 m (published 391), 53 km/h (41 published).
 * The spine tops out 20 m over the street; the published 50 ft (15 m) is
 * close to the lift's own rise, station track to crest (4.0 to 19.9 m).
 *
 * Against the old model: its layout was invented, and is replaced. It said
 * the ride had moved here after 2019; aerials of 2014 to 2024 (New York State
 * ITS orthoimagery, public) and the lidar show it on this spot throughout.
 * Its lift stood at the north end; the real one is at the south. Its crest
 * was at 15.5 m, its station roof 27 m long and flat (25 m, ridged).
 *
 * Estimated: the lean of the track in the bends, the rolls' rate between
 * their measured quarter points (each turns against the bend before it), the
 * rails' section, the small columns under the lowest runs, where a column
 * steps round the track, footings. The speed is an upper bound: the block
 * and trim brakes on the way are left out of the sum.
 *
 * Signs. The three SOARIN' EAGLE boards on the lift and the small one on the
 * station carry the name in its own fat roman capitals, beyond STYLE.md's
 * "Famous signs". Letters and edge are set with bulbs, so both are neon; no
 * open night photo was found, so their colour lit is a guess (the day colour).
 *
 * Photos (Wikimedia Commons), all evidence
 * - "Soaring Eagle Scream Zone Luna Park Coney Island.JPG" *, "Scream Zone Luna
 *   Park Coney Island.JPG", "Lift Soaring Eagle ....JPG" and "... 2.JPG",
 *   Eliedion, CC BY-SA 3.0
 * - "Coney Island Brooklyn Sep 2019 06" *, "03", "04", "05", "10", "Jul 2019
 *   55", "59", "60", "62", "63", "64", Epicgenius, CC BY-SA 4.0
 * - "Кони-Айленд Аттракционы.jpg", Multiplicitous, CC BY-SA 3.0
 * - "Soarin' Eagle 1.jpg" (2022), Eden, Janine and Jim, CC BY 2.0
 *
 * The close-up model moves (STYLE.md, "Animation"): one car of four riders
 * abreast, lying face down under the track, runs the measured track in a loop,
 * empty. The energy check gives its speed; station, lift and the block and trim
 * brakes are paced by estimate. Frame 0 stands in the station. Its form and
 * colours are from "Soaring Eagle Scream Zone Luna Park Coney Island.JPG"; the
 * clear visor over the heads is drawn as its ribs, its sizes are estimated.
 *
 * Left out: fences, ladders, the back of the sign lights, the red shed
 * to the north (another building).
 */
import { train, type CarParts, type Place } from './coaster-train'
import { add, dot, mul, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { Pen, strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type GlbOptions, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'

// ------------------------------------------- track that hangs its train ----
// Shared with nyc-phoenix-coaster.ts.
/** A place on the track: the spine's centre, the way of travel, the riders' left, and up from the rails to the spine. */
export interface Hang { p: V3; t: V3; left: V3; up: V3; s: number }
/** The track's section: spine radius, rail gauge, how far the rails hang under the spine, and the train's half width and depth under the spine. */
export interface Section { r: number; gauge: number; drop: number; half: number; deep: number }

/** A closed cubic spline through the keys, by chord length. */
function spline(v: number[], h: number[]) {
  const n = v.length, M = new Array<number>(n).fill(0), y = (i: number) => v[(i + n) % n]
  for (let k = 0; k < 60; k++) for (let i = 0; i < n; i++) {
    const a = h[(i + n - 1) % n], b = h[i]
    M[i] = (6 * ((y(i + 1) - y(i)) / b - (y(i) - y(i - 1)) / a) - a * M[(i + n - 1) % n] - b * M[(i + 1) % n]) / (2 * (a + b))
  }
  return (i: number, u: number) => { const w = 1 - u, b = h[i]; return w * y(i) + u * y(i + 1) + ((w ** 3 - w) * M[i] + (u ** 3 - u) * M[(i + 1) % n]) * b * b / 6 }
}
/**
 * Frames every 0.5 m along the closed spine through `keys`. The track leans as
 * the train swings: by `ease` of the angle its speed asks for in each bend, at
 * most `most` degrees, and level on the lift, the brakes and in the station
 * (`slow`, spans of s). `turn` adds the roll of an inversion, in degrees to the
 * riders' left. `lost` is the head lost to friction, m for every m of track.
 */
export function hang(keys: number[][], o: { slow: [number, number][]; ease: number; most: number; lost: number; turn?: (s: number) => number }): Hang[] {
  const n = keys.length, h = keys.map((k, i) => Math.hypot(...[0, 1, 2].map((c) => keys[(i + 1) % n][c] - k[c]))), f = [0, 1, 2].map((c) => spline(keys.map((k) => k[c]), h))
  const raw = keys.flatMap((_, i) => Array.from({ length: 12 }, (_, k): V3 => [f[0](i, k / 12), f[1](i, k / 12), f[2](i, k / 12)]))
  const S = [0]
  for (let i = 0; i < raw.length; i++) S.push(S[i] + Math.hypot(...sub(raw[(i + 1) % raw.length], raw[i])))
  const T = S[raw.length], N = Math.round(T / 0.5), P: V3[] = []
  for (let i = 0, j = 0; i < N; i++) { const s = (i * T) / N; while (S[j + 1] <= s) j++; const u = (s - S[j]) / (S[j + 1] - S[j]); P.push(add(raw[j], mul(sub(raw[(j + 1) % raw.length], raw[j]), u))) }
  const at = (i: number) => P[((i % N) + N) % N], tan = (i: number) => unit(sub(at(i + 1), at(i - 1)))
  const crest = P.reduce((m, p, i) => (p[2] > P[m][2] ? i : m), 0), still = (s: number) => o.slow.some(([a, b]) => (a < b ? s > a && s < b : s > a || s < b))
  const lean = new Array<number>(N).fill(0)
  for (let k = 0; k < N; k++) {
    const i = (crest + k) % N
    if (still((i * T) / N)) continue
    const v2 = 19.62 * Math.max(0.4, at(crest)[2] + 0.3 - k * 0.5 * o.lost - at(i)[2]), t = tan(i), l = unit([-t[1], t[0], 0]), bend = dot(mul(sub(tan(i + 2), tan(i - 2)), 1 / 2), l)
    lean[i] = Math.max(-o.most, Math.min(o.most, (o.ease * Math.atan((v2 * bend) / 9.81) * 180) / Math.PI))
  }
  const blur = (a: number[], r: number) => a.map((_, i) => { let q = 0, w = 0; for (let k = -r; k <= r; k++) { const m = r + 1 - Math.abs(k); q += a[(i + k + N) % N] * m; w += m } return q / w })
  const roll = blur(blur(lean, 7), 5)
  return P.map((p, i) => {
    const t = tan(i), l0 = unit([-t[1], t[0], 0]), u0 = cross(t, l0), a = ((roll[i] + (o.turn?.((i * T) / N) ?? 0)) * Math.PI) / 180
    return { p, t, up: add(mul(u0, Math.cos(a)), mul(l0, Math.sin(a))), left: add(mul(l0, Math.cos(a)), mul(u0, -Math.sin(a))), s: (i * T) / N }
  })
}
export const off = (f: Hang, l: number, u: number) => add(f.p, add(mul(f.left, l), mul(f.up, u)))
/** Frames worth a cross-section: every `deg` of bend or 1.6 `deg` of roll, `far` m at most; the first again at the end. */
export function sections(F: Hang[], deg: number, far: number) {
  const keep = [F[0]], c = Math.cos((deg * Math.PI) / 180), r = Math.cos((1.6 * deg * Math.PI) / 180)
  for (const f of F) { const a = keep[keep.length - 1]; if (f.s - a.s >= far || dot(a.t, f.t) < c || dot(a.up, f.up) < r) keep.push(f) }
  return [...keep, F[0]]
}
/** Two rails under a round spine, with a plate out to each rail every `tie` m. */
export function fineRails(p: Part, F: Hang[], c: Section, tie: number, deg = 11) {
  const keep = sections(F, deg, 3.5)
  const pipe = (l: number, u: number, r: number, n: number) => {
    for (let i = 0; i + 1 < keep.length; i++) {
      const q = (f: Hang, k: number): [V3, V3] => { const g = ((k + 0.5) / n) * 2 * Math.PI, m = add(mul(f.left, Math.cos(g)), mul(f.up, Math.sin(g))); return [add(off(f, l, u), mul(m, r)), m] }
      for (let k = 0; k < n; k++) {
        const [A, a] = q(keep[i], k), [B, b] = q(keep[i], k + 1), [C, d] = q(keep[i + 1], k + 1), [D, e] = q(keep[i + 1], k)
        p.tri(A, B, C, undefined, undefined, undefined, [a, b, d]); p.tri(A, C, D, undefined, undefined, undefined, [a, d, e])
      }
    }
  }
  pipe(0, 0, c.r, 6); pipe(c.gauge / 2, -c.drop, 0.07, 4); pipe(-c.gauge / 2, -c.drop, 0.07, 4)
  for (let k = 0; k < Math.floor((F.length * 0.5) / tie); k++) {
    const f = F[Math.floor(k * tie * 2)]
    for (const s of [1, -1]) {
      const q = [off(f, s * c.r * 0.7, c.r * 0.3), off(f, s * (c.gauge / 2 + 0.03), -c.drop), off(f, 0, -c.r - 0.12)], X = q.map((v) => add(v, mul(f.t, 0.06))), Y = q.map((v) => add(v, mul(f.t, -0.06)))
      poly(p, X, f.t); poly(p, Y, mul(f.t, -1)); poly(p, [X[0], X[1], Y[1], Y[0]], add(f.up, mul(f.left, s))); poly(p, [X[1], X[2], Y[2], Y[1]], mul(f.up, -1))
    }
  }
}
/** The low model's track: one broad three-sided ribbon, its flat side where the rails are. */
export function broadRails(p: Part, F: Hang[], c: Section, deg = 17) {
  const keep = sections(F, deg, 5), w = c.gauge / 2 + 0.2
  const sec = (f: Hang) => [off(f, 0, c.r + 0.12), off(f, w, -c.drop - 0.1), off(f, -w, -c.drop - 0.1)], nor = (f: Hang) => [unit(add(f.left, f.up)), mul(f.up, -1), unit(add(mul(f.left, -1), f.up))]
  for (let i = 0; i + 1 < keep.length; i++) {
    const A = sec(keep[i]), B = sec(keep[i + 1]), n = nor(keep[i]), m = nor(keep[i + 1])
    for (let k = 0; k < 3; k++) { const j = (k + 1) % 3; p.tri(A[k], A[j], B[j], undefined, undefined, undefined, [n[k], n[k], m[k]]); p.tri(A[k], B[j], B[k], undefined, undefined, undefined, [n[k], m[k], m[k]]) }
  }
}
/** Whether a tube from a to b keeps out of the trains' way and off the track; `own` is the frame it holds, whose spine it may meet. */
export type Free = (a: V3, b: V3, r: number, own?: Hang) => boolean
export function clearance(F: Hang[], c: Section): Free {
  const T = F[F.length - 1].s + 0.5
  return (a, b, r, own) => {
    const L = Math.hypot(...sub(b, a)), n = Math.max(1, Math.ceil(L / 0.3))
    for (let k = 0; k <= n; k++) {
      const q = add(a, mul(sub(b, a), k / n))
      for (const f of F) {
        const v = sub(q, f.p)
        if (Math.abs(v[0]) > 4 || Math.abs(v[1]) > 4 || Math.abs(v[2]) > 4 || Math.abs(dot(v, f.t)) > 0.3) continue
        const u = dot(v, f.up), l = Math.abs(dot(v, f.left)), d = own ? Math.abs(f.s - own.s) : 9, mine = Math.min(d, T - d) < 2.5
        if (l < c.half + r && u < (mine ? -c.r : -c.r + r) && u > -c.deep - r) return false
        if (!mine && Math.hypot(l, u) < c.r + r + 0.05) return false
      }
    }
    return true
  }
}

// --------------------------------------------------------------- the ride ---
/** The street over the lowest map ground under the ride (tools/terrain.ts check). */
const LOW = 0.4
/** The spine's centre about every 3 m in ride order: x, y and height over the street, from the lidar. */
const KEYS: number[][] = [
  [8.09, 9, 4.04], [8.27, 6, 4.03], [8.4, 3, 4.03], [8.55, -0, 4.03], [8.7, -3, 4.03], [8.85, -6, 4.03], [9.02, -9, 4.01],
  [9.12, -12.01, 4.06], [9.29, -15, 4.11], [9.7, -17.97, 4.13], [9.92, -21.03, 4.32], [8.54, -23.62, 4.6], [5.87, -23.95, 5.43], [4.32, -21.62, 6.56],
  [5.15, -18.95, 7.47], [7.82, -18.37, 8.5], [9.94, -20.2, 9.59], [9.68, -22.94, 10.63], [7.24, -24.32, 11.59], [4.77, -23.2, 12.83], [4.33, -20.44, 13.76],
  [6.32, -18.46, 14.56], [9.01, -18.98, 15.66], [10.14, -21.5, 16.83], [8.69, -23.84, 17.87], [5.91, -23.89, 18.8], [4.53, -21.54, 19.64], [4.75, -18.48, 19.99],
  [5.03, -15.51, 19.76], [4.99, -12.54, 19.29], [4.92, -9.74, 18.32], [4.77, -7.21, 16.69], [4.57, -4.71, 15.02], [4.54, -2.08, 13.57], [4.52, 0.78, 12.66],
  [4.49, 3.77, 12.3], [4.46, 6.75, 12.63], [4.32, 9.59, 13.58], [4.06, 12.4, 14.62], [3.68, 15.35, 15.09], [2.66, 18.17, 14.57], [0.22, 19.55, 13.84],
  [-2.32, 18.27, 13.65], [-3.48, 15.45, 13.68], [-4, 12.48, 13.5], [-4.38, 9.57, 12.95], [-4.14, 6.68, 12.21], [-3.49, 3.78, 11.7], [-2.76, 0.87, 11.6],
  [-2.36, -2.07, 12.01], [-2.44, -5.03, 12.61], [-2.74, -7.99, 12.85], [-3.13, -10.98, 12.64], [-4.05, -13.87, 12.57], [-6.26, -15.66, 13.34], [-8.91, -15.04, 14.34],
  [-10.33, -12.46, 14.77], [-10.65, -9.43, 14.7], [-10.69, -6.43, 14.66], [-10.85, -3.45, 14.44], [-10.97, -0.54, 13.72], [-11.06, 2.28, 12.63], [-11.15, 5.21, 12.14],
  [-11.29, 8.18, 12.61], [-11.35, 11.15, 12.99], [-11.22, 14.1, 12.55], [-10.65, 17.01, 11.7], [-8.7, 19.1, 11.08], [-5.92, 18.71, 10.73], [-4.28, 16.21, 10.69],
  [-3.49, 13.3, 10.35], [-2.89, 10.45, 9.67], [-2.73, 7.55, 8.93], [-3.02, 4.61, 8.34], [-3.5, 1.65, 8.2], [-3.89, -1.31, 8.53], [-3.89, -4.28, 9.04],
  [-3.34, -7.2, 9.32], [-2.65, -10.1, 9.38], [-1.81, -13.1, 9.28], [0.23, -15.11, 9.3], [2.92, -14.33, 9.31], [4.41, -11.7, 8.79], [4.73, -8.77, 8.03],
  [4.63, -5.82, 7.78], [4.48, -2.83, 8.13], [4.47, 0.13, 8.63], [4.5, 3.04, 9.37], [4.5, 6, 9.82], [4.45, 9.01, 9.89], [4.27, 12, 9.91],
  [4.01, 14.99, 9.77], [3.2, 17.86, 9.2], [1.03, 19.65, 8.35], [-1.72, 19.06, 7.63], [-3.16, 16.5, 7.31], [-3.01, 13.48, 7.06], [-2.23, 10.6, 6.65],
  [-1.27, 7.82, 6.05], [-0.4, 5.01, 5.44], [0.04, 2.06, 5.08], [-0.04, -0.94, 5.15], [-0.53, -3.89, 5.44], [-1.33, -6.78, 5.64], [-2.18, -9.64, 5.8],
  [-3.1, -12.54, 6], [-4.86, -14.97, 6.21], [-7.7, -15.33, 6.2], [-9.73, -13.24, 5.87], [-10.19, -10.25, 5.39], [-9.81, -7.32, 4.86], [-9.04, -4.48, 4.3],
  [-8.27, -1.63, 3.7], [-7.82, 1.32, 3.35], [-8.07, 4.29, 3.51], [-8.92, 7.14, 4.02], [-9.89, 9.93, 4.55], [-10.57, 12.82, 4.97], [-10.84, 15.87, 4.9],
  [-9.83, 18.6, 4.68], [-7.25, 20, 4.74], [-4.21, 20.33, 4.8], [-1.23, 20.56, 4.68], [1.76, 20.6, 4.6], [4.8, 20.16, 4.76], [7.22, 18.63, 4.43],
  [7.87, 15.81, 4.04], [7.87, 12.73, 4.01], [8.04, 9.75, 4.04],]
const SEC: Section = { r: 0.17, gauge: 0.95, drop: 0.45, half: 1.15, deep: 1.75 }
/** Where the train is hauled or held: station and spiral lift, and the last brakes. */
const LIFT_END = 97, BRAKE = 340, LOST = 0.022
/** The two heartline rolls: [s, degrees], to the riders' right and then to their left. */
const ROLLS: number[][][] = [[[126, 0], [134, -90], [143.5, -180], [150.5, -270], [158.5, -360]], [[206, 0], [215, 90], [222.7, 180], [229, 270], [236.5, 360]]]
function turn(s: number) {
  let a = 0
  for (const R of ROLLS) {
    if (s >= R[4][0]) a += R[4][1]
    else if (s > R[0][0]) {
      // Monotone cubic through the five marks, still at both ends.
      const k = R.findIndex((q) => q[0] > s) - 1, d = (i: number) => (i <= 0 || i >= 4 ? 0 : (R[i + 1][1] - R[i - 1][1]) / (R[i + 1][0] - R[i - 1][0])), h = R[k + 1][0] - R[k][0], u = (s - R[k][0]) / h
      a += (2 * u ** 3 - 3 * u * u + 1) * R[k][1] + (u ** 3 - 2 * u * u + u) * h * d(k) + (3 * u * u - 2 * u ** 3) * R[k + 1][1] + (u ** 3 - u * u) * h * d(k + 1)
    }
  }
  return a
}
interface Parts { red: Part; blue: Part; white: Part; roof: Part; navy: Part; edge: Part }

/** A tube; one that stands on the street (z = 0) is run down to the map's lowest ground when the model is raised. */
const rod = (p: Part, a: V3, b: V3, r: number, n: number, cap: boolean | 'both' = false) => tube(p, [a, b], [r, r], n, cap)
const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') => slab(p, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [(x1 - x0) / 2, 0, 0], [0, (y1 - y0) / 2, 0], [0, 0, (z1 - z0) / 2], skip)

/** The columns, plan position and top, from the lidar's stacked returns and two fitted photos. */
const COLS: [number, number, number][] = [
  [-8.8, -11.6, 14.7], [-5.6, -11.7, 14.6], [-6.7, -14.5, 14.6], [-0.3, -11.4, 14.6], [2.7, -11, 19.6], [1.3, -14, 14.8],
  [-9, -4.7, 15.4], [-5.4, -4.7, 14.7], [-1.4, -4.7, 14.7], [2.8, -4.7, 15.6], [-9, 2, 14.7], [-5.4, 2, 14.7], [-0.9, 2, 14.7], [2.7, 2, 14.7],
  [-9, 8.7, 14.7], [-5.8, 8.6, 14.6], [-1, 8.9, 14.6], [2.4, 8.9, 14.5], [-9.1, 15.2, 14.8], [-6.3, 15.6, 14.4], [-7.5, 17.8, 14.8], [-0.9, 15.4, 14.6], [2.3, 15.5, 15.6], [0.4, 17.6, 14.6],
]
/** The three-legged towers at the ends of the frame, as indices into COLS, and the ties across it. */
const TOWERS = [[0, 1, 2], [3, 4, 5], [18, 19, 20], [21, 22, 23]], ROWS = [[0, 1, 3, 4], [6, 7, 8, 9], [10, 11, 12, 13], [14, 15, 16, 17], [18, 19, 21, 22]]
/** Beams that carry the lowest track: from, to, and height. */
const BEAMS: [P2, P2, number][] = [[[-12, -4.7], [-5.4, -4.7], 5.5], [[-12.8, 8.6], [-5.8, 8.6], 5.4], [[-12.6, 15.2], [-9.1, 15.2], 5.7]]
const SIGN: P2[] = [[3, -24], [11.7, -23.8], [7, -15.8]], MAST: P2 = [7.4, -21.4], SIGNTOP = 22.5

function structure(P: Parts, F: Hang[], free: Free, fine: boolean) {
  const p = P.blue, n = fine ? 7 : 4, bad: string[] = []
  const pad = (x: number, y: number) => { if (fine) box(P.white, x - 0.45, x + 0.45, y - 0.45, y + 0.45, 0, 0.3, 'd') }
  /** An upright, stepped round the track on a portal where the trains pass through its foot. */
  const stand = (x: number, y: number, top: number, r: number): P2 => {
    // First a nudge of up to 0.7 m, about what the lidar leaves open.
    for (const d of [0, 0.2, 0.4, 0.55, 0.7]) for (let k = 0; k < (d ? 12 : 1); k++) { const u = x + d * Math.cos(k * 0.5236), v = y + d * Math.sin(k * 0.5236); if (free([u, v, 0], [u, v, top], r)) { rod(p, [u, v, 0], [u, v, top], r, n, true); pad(u, v); return [u, v] } }
    let z = top
    while (z > 0.5 && free([x, y, z - 0.3], [x, y, top], r)) z -= 0.3
    z += 0.3
    const legs = [1, -1].map((sg) => { for (let d = 0; d < 4.5; d += 0.3) for (const e of [0, 0.8, -0.8, 1.6, -1.6]) if (d + Math.abs(e) > 0.2 && free([x + sg * d, y + e, 0], [x + sg * d, y + e, z], r) && free([x, y, z], [x + sg * d, y + e, z], r)) return [x + sg * d, y + e] as P2; return undefined })
    if (!legs.some(Boolean)) throw new Error(`no clear foot for the column at ${x}, ${y}, under ${z.toFixed(1)} m`)
    rod(p, [x, y, z], [x, y, top], r, n, true)
    for (const l of legs) if (l) { rod(p, [...l, 0] as V3, [...l, z + r] as V3, r, n, true); rod(p, [...l, z] as V3, [x, y, z], r, n); pad(...l) }
    return [x, y]
  }
  const held: number[] = []
  /** Arms from an upright to every stretch of track it passes, over the spine and down to it. */
  const arms = (x: number, y: number, top: number, far: number) => {
    const d = (f: Hang) => Math.hypot(f.p[0] - x, f.p[1] - y)
    F.forEach((f, i) => {
      if (d(f) > far || f.p[2] > top + 0.2 || d(f) > d(F[(i + 1) % F.length]) || d(f) >= d(F[(i + F.length - 1) % F.length]) || held.some((s) => Math.abs(s - f.s) < 2.5)) return
      const e = off(f, 0, SEC.r * 0.6), over = f.up[2] > 0.3, q: V3 = over ? [e[0], e[1], e[2] + 0.5] : add(f.p, mul(f.up, 0.6)), a: V3 = [x, y, q[2]]
      if (!free(a, q, 0.2, f) || !free(q, e, 0.12, f)) return
      rod(p, a, add(q, mul(unit(sub(q, a)), 0.25)), fine ? 0.2 : 0.24, n, true)
      if (fine) rod(P.red, q, e, 0.13, 5)
      held.push(f.s)
    })
  }
  const at = COLS.map(([x, y, top]) => { const q = stand(x, y, top, 0.26); arms(...q, top, 3.6); return q })
  for (const R of ROWS) for (let k = 0; k + 1 < R.length; k++) { const a = at[R[k]], b = at[R[k + 1]]; if (free([a[0], a[1], 14.3], [b[0], b[1], 14.3], 0.1)) rod(p, [a[0], a[1], 14.3], [b[0], b[1], 14.3], fine ? 0.1 : 0.14, 4) }
  // Crossed braces in the end towers.
  for (const t of TOWERS) for (let k = 0; k < 3; k++) {
    const a = at[t[k]], b = at[t[(k + 1) % 3]], H = fine ? [0.4, 5, 9.6, 14] : [5, 14]
    for (let i = 0; i + 1 < H.length; i++) for (const [u, v] of fine ? [[a, b], [b, a]] : [i % 2 ? [a, b] : [b, a]]) { const A: V3 = [u[0], u[1], H[i]], B: V3 = [v[0], v[1], H[i + 1]]; if (free(A, B, 0.09)) rod(p, A, B, fine ? 0.09 : 0.13, 4) }
    if (free([a[0], a[1], 14.1], [b[0], b[1], 14.1], 0.1)) rod(p, [a[0], a[1], 14.1], [b[0], b[1], 14.1], 0.1, 4)
  }
  for (const [a, b, z] of BEAMS) { if (!free([...a, z] as V3, [...b, z] as V3, 0.22)) { bad.push(`beam ${a}`); continue } rod(p, [...a, z] as V3, [...b, z] as V3, 0.22, n); stand(a[0], a[1], z + 0.2, 0.24); const f = F.filter((f) => f.p[2] < z && f.p[2] > z - 1.6).reduce((m, f) => (Math.abs(f.p[1] - a[1]) + (f.p[0] < b[0] && f.p[0] > a[0] ? 0 : 9) < Math.abs(m.p[1] - a[1]) + (m.p[0] < b[0] && m.p[0] > a[0] ? 0 : 9) ? f : m)); rod(P.red, [f.p[0], f.p[1], z], f.p, 0.13, 5); held.push(f.s) }
  // The lift: a heavy mast and a lighter one with rungs between, and the three tall posts under the signs.
  const M2: P2 = [7.3, -19.9], top = 20.6
  rod(p, [...MAST, 0], [...MAST, top], 0.38, fine ? 9 : 5, true); rod(p, [...M2, 0], [...M2, top], 0.2, n, true)
  if (fine) for (let z = 2; z < top; z += 2.1) rod(p, [...MAST, z], [...M2, z], 0.12, 4)
  for (const q of SIGN) {
    stand(q[0], q[1], SIGNTOP, 0.28); arms(q[0], q[1], 20.4, 4.4)
    if (free([...MAST, top - 0.2], [...q, 20.6] as V3, 0.16)) rod(p, [...MAST, top - 0.2], [...q, 20.6] as V3, 0.16, fine ? 5 : 4)
  }
  SIGN.forEach((a, k) => { const b = SIGN[(k + 1) % 3]; rod(p, [...a, 21] as V3, [...b, 21] as V3, 0.13, 4) })
  // Low track nobody holds yet: a hanger from a small portal every 7 m or so.
  let bare = 0
  F.forEach((f, i) => {
    if (held.some((s) => Math.min(Math.abs(s - f.s), F.length * 0.5 - Math.abs(s - f.s)) < 5) || f.up[2] < 0.6 || (f.p[0] > 5.5 && f.p[1] < 9 && f.p[1] > -16 && f.p[2] < 5)) { bare = 0; return }
    if ((bare += 0.5) < 1) return
    const l = unit([f.left[0], f.left[1], 0]), z = f.p[2] + 0.55
    const cand = [1.7, 2.2, 2.8, 3.4].flatMap((d) => [d, -d]).filter((d) => { const g = add(f.p, mul(l, d)); return free([g[0], g[1], 0], [g[0], g[1], z], 0.2) && free([g[0], g[1], z], [f.p[0], f.p[1], z], 0.18, F[i]) })
    if (!cand.length) return
    const use = [cand[0], ...cand.filter((d) => d * cand[0] < 0).slice(0, 1)]
    for (const d of use) { const g = add(f.p, mul(l, d)); rod(p, [g[0], g[1], 0], [g[0], g[1], z + 0.15], 0.2, n, true); rod(p, [g[0], g[1], z], [f.p[0], f.p[1], z], 0.18, n, true); pad(g[0], g[1]) }
    if (fine) rod(P.red, [f.p[0], f.p[1], z], f.p, 0.12, 5)
    held.push(f.s); bare = 0
  })
  if (bad.length) console.log('in the way:', bad.join(' | '))
  const S = [...held].sort((a, b) => a - b); console.log(`${held.length} places held, widest gap ${Math.max(...S.map((s, i) => (i ? s - S[i - 1] : 0))).toFixed(1)} m`)
}

/** A steel service deck with its railing on the listed sides (w, e, s, n), on brackets. */
function deck(P: Parts, x0: number, x1: number, y0: number, y1: number, z: number, sides: string, fine: boolean) {
  box(P.blue, x0, x1, y0, y1, z - (fine ? 0.22 : 0.3), z)
  if (!fine) return
  const E: Record<string, [P2, P2]> = { w: [[x0, y0], [x0, y1]], e: [[x1, y0], [x1, y1]], s: [[x0, y0], [x1, y0]], n: [[x0, y1], [x1, y1]] }
  for (const k of sides) {
    const [a, b] = E[k], m = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.4))
    for (const h of [0.55, 1.1]) rod(P.blue, [...a, z + h] as V3, [...b, z + h] as V3, 0.05, 3)
    for (let i = 0; i <= m; i++) { const q: P2 = [a[0] + ((b[0] - a[0]) * i) / m, a[1] + ((b[1] - a[1]) * i) / m]; rod(P.blue, [...q, z] as V3, [...q, z + 1.1] as V3, 0.05, 3) }
  }
}
function buildings(P: Parts, fine: boolean) {
  // Under the block brakes on the west side, beside the lift's crest with its
  // stairs, on the crest itself, and under the trim brakes at the north end.
  deck(P, -12.7, -9.4, -13, -3, 12.0, 'we', fine)
  deck(P, 2.6, 7.4, -19, -13.4, 16.7, 'wse', fine); deck(P, 3, 7.2, -11.6, -9.6, 14.9, 'wen', fine)
  slab(P.blue, [5.1, -12.5, 15.75], [1.0, 0, 0], [0, 0.92, -0.92], [0, 0.07, 0.07])
  if (fine) for (const x of [4.1, 6.1]) { rod(P.blue, [x, -13.4, 17.3], [x, -11.6, 15.5], 0.05, 3); rod(P.blue, [x, -12.5, 15.8], [x, -12.5, 16.4], 0.05, 3) }
  deck(P, 6.1, 7.7, -18.6, -14.9, 19.6, 'en', fine)
  deck(P, 2, 6.8, 6.2, 16.4, 6.9, 'we', fine)
  // The station: a floor on a red and white striped wall, a blue ridged roof on white posts.
  const floor = 1.2, roof: P2[] = [[4.7, -15.8], [13.4, -15.8], [12.3, 9], [3.5, 9]], hall: P2[] = [[7.2, -21.6], [13.6, -21.2], [13.2, -15.8], [12.2, 9], [12, 15.6], [6.4, 15.6], [6.6, 9]]
  poly(P.white, hall.map(([x, y]): V3 => [x, y, floor]), [0, 0, 1])
  hall.forEach((a, i) => {
    const b = hall[(i + 1) % hall.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = a[0] > 11 ? Math.max(1, Math.round(L / (fine ? 0.9 : 2.2))) : 1, o: V3 = [b[1] - a[1], a[0] - b[0], 0]
    for (let k = 0; k < m; k++) { const q = (u: number, z: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, z]; poly(k % 2 ? P.red : P.white, [q(k / m, 0), q((k + 1) / m, 0), q((k + 1) / m, floor), q(k / m, floor)], o) }
  })
  const at = (u: number, v: number, z: number): V3 => { const w = (a: P2, b: P2) => [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v], A = w(roof[0], roof[3]), B = w(roof[1], roof[2]); return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, z] }
  // The roof's ridge stands over the track, which hangs from it inside.
  const eave = 4.55, ridge = 6.5
  for (const s of [0, 1]) {
    const q = [at(s, 0, eave), at(s, 1, eave), at(0.5, 1, ridge), at(0.5, 0, ridge)], o: V3 = [s ? 1 : -1, 0, 2.2]
    poly(P.roof, q, o); poly(P.white, q.map((v) => sub(v, [0, 0, 0.15])), mul(o, -1)); poly(P.white, [q[0], q[1], sub(q[1], [0, 0, 0.15]), sub(q[0], [0, 0, 0.15])], [o[0], 0, 0])
    for (const v of [0, 1]) poly(P.white, [at(s, v, eave), at(0.5, v, ridge), at(0.5, v, ridge - 0.15), at(s, v, eave - 0.15)], [0, v ? 1 : -1, 0])
    const m = fine ? 8 : 3
    for (let k = 0; k < m; k++) { const [x, y] = at(s ? 0.95 : 0.05, 0.03 + (0.94 * k) / (m - 1), 0); rod(P.white, [x, y, s ? floor : 0], [x, y, eave + 0.05], fine ? 0.09 : 0.14, 4) }
  }
  if (fine) for (let k = 0; k < 8; k++) { const v = 0.03 + (0.94 * k) / 7; rod(P.white, at(0.05, v, eave - 0.05), at(0.5, v, ridge - 0.6), 0.07, 3); rod(P.white, at(0.95, v, eave - 0.05), at(0.5, v, ridge - 0.6), 0.07, 3) }
  if (fine) { // The railing along the platform's street side.
    const a: P2 = [13.1, -15.8], b: P2 = [12.1, 9]
    for (const h of [0.55, 1.05]) rod(P.blue, [...a, floor + h], [...b, floor + h], 0.05, 3)
    for (let i = 0; i <= 14; i++) { const q: P2 = [a[0] + ((b[0] - a[0]) * i) / 14, a[1] + ((b[1] - a[1]) * i) / 14]; rod(P.blue, [...q, floor], [...q, floor + 1.05], 0.05, 3) }
  }
  // The white hoods over the track at both ends, and the operator's striped booth.
  for (const [y0, y1, x] of [[9.9, 15.2, 7.95], [-19.2, -16.4, 9.5]]) box(P.white, x - 0.75, x + 0.75, y0, y1, 4.85, 5.0)
  { const [x0, x1, y0, y1] = [13.4, 14.8, -14, -12.2]
    if (fine) for (let k = 0; k < 4; k++) box(k % 2 ? P.red : P.white, x1 - 0.01, x1, y0 + 0.45 * k, y0 + 0.45 * (k + 1), 0, 2.7, 'aBbDd')
    walls(P.white, [[x0, y0], [x1 - 0.01, y0], [x1 - 0.01, y1], [x0, y1]], 0, 2.7); slab(P.roof, [(x0 + x1) / 2, (y0 + y1) / 2, 2.95], [0.95, 0, -0.3], [0, 1.15, 0], [0.02, 0, 0.07]) }
}

// ------------------------------------------------------------------ signs ---
/** The sign's fat roman capitals, for a cap height of 1: [heavy strokes, hairlines and serifs, width]. */
function glyph(c: string): [Pt[][], Pt[][], number] {
  const a = new Pen(), b = new Pen(), T = 0.945, B = 0.055, serif = (x: number, z: number, w = 0.19) => b.moveTo([x - w, z]).lineTo([x + w, z])
  let w = 0.8
  if (c === 'S') { a.moveTo([0.6, 0.72]).cubicTo([0.52, 0.93], [0.13, 0.93], [0.17, 0.68], 4).cubicTo([0.2, 0.5], [0.62, 0.52], [0.6, 0.3], 4).cubicTo([0.58, 0.07], [0.2, 0.06], [0.14, 0.3], 4); b.moveTo([0.69, 1]).lineTo([0.69, 0.64]); b.moveTo([0.06, 0]).lineTo([0.06, 0.38]); w = 0.76 }
  if (c === 'O' || c === 'G') {
    const full = c === 'O'
    if (full) { a.circle([0.48, 0.5], 0.345, 0.39, 14); w = 0.96 } else { a.moveTo([0.74, 0.74]).cubicTo([0.6, 0.98], [0.14, 0.94], [0.135, 0.5], 5).cubicTo([0.14, 0.06], [0.6, 0.02], [0.72, 0.2], 5).lineTo([0.72, 0.4]); b.moveTo([0.8, 1]).lineTo([0.8, 0.62]); b.moveTo([0.5, 0.44]).lineTo([0.92, 0.44]); w = 0.92 }
  }
  if (c === 'A') { a.moveTo([0.42, 0.97]).lineTo([0.72, 0.06]); b.moveTo([0.4, 0.95]).lineTo([0.14, 0.05]); b.moveTo([0.22, 0.32]).lineTo([0.62, 0.32]); serif(0.14, B, 0.15); serif(0.74, B, 0.2); w = 0.94 }
  if (c === 'R') { a.moveTo([0.25, 0]).lineTo([0.25, 1]); a.moveTo([0.66, 0.64]).lineTo([0.66, 0.84]); b.moveTo([0.3, T]).lineTo([0.62, T]).lineTo([0.7, 0.88]); b.moveTo([0.3, 0.52]).lineTo([0.62, 0.52]).lineTo([0.7, 0.6]); a.moveTo([0.5, 0.48]).lineTo([0.76, 0.06]); serif(0.22, T, 0.2); serif(0.24, B, 0.22); serif(0.84, B, 0.1); w = 0.94 }
  if (c === 'I') { a.moveTo([0.24, 0]).lineTo([0.24, 1]); serif(0.24, T, 0.23); serif(0.24, B, 0.23); w = 0.48 }
  if (c === 'N') { a.moveTo([0.18, 0.96]).lineTo([0.72, 0.05]); b.moveTo([0.17, 0]).lineTo([0.17, 0.95]); b.moveTo([0.76, 0.02]).lineTo([0.76, 1]); serif(0.12, T, 0.13); serif(0.17, B, 0.16); serif(0.76, T, 0.16); w = 0.92 }
  if (c === "'") { a.moveTo([0.2, 0.96]).lineTo([0.1, 0.7]); w = 0.3 }
  if (c === 'E' || c === 'L') { a.moveTo([0.25, 0]).lineTo([0.25, 1]); serif(0.22, T, 0.21); b.moveTo([0.02, B]).lineTo([0.76, B]); b.moveTo([0.71, 0]).lineTo([0.71, 0.36]); if (c === 'E') { b.moveTo([0.3, T]).lineTo([0.72, T]); b.moveTo([0.67, 1]).lineTo([0.67, 0.68]); b.moveTo([0.3, 0.52]).lineTo([0.56, 0.52]); b.moveTo([0.54, 0.66]).lineTo([0.54, 0.38]) } w = 0.8 }
  return [a.paths, b.paths, w]
}
const WORD = "SOARIN'EAGLE", GLYPHS = WORD.split('').map(glyph), LONG = GLYPHS.reduce((s, g) => s + g[2] + 0.03, 0)
/** The board's outline for a half length of 1, height against the same: the swept ends, the breast below and the eagle's head on top. */
const BOARD: P2[] = [[-1, -0.165], [-0.13, -0.15], [0.02, -0.255], [0.15, -0.15], [1, -0.165], [0.94, 0.215], [0.86, 0.165], [0.2, 0.165], [0.1, 0.22], [0.06, 0.29], [-0.06, 0.29], [-0.09, 0.22], [-0.17, 0.165], [-0.86, 0.165], [-0.94, 0.215]]
const HEAD: P2[] = [[-0.05, 0.285], [0.0, 0.255], [0.03, 0.285], [0.065, 0.25], [0.085, 0.29], [0.05, 0.37], [0.0, 0.405], [-0.06, 0.4], [-0.12, 0.36], [-0.13, 0.315], [-0.09, 0.335]]
/** One SOARIN' EAGLE board, centred at `c`, reading along `d`, its half length `k` m. */
function sign(P: Parts, c: V3, d: V3, k: number, fine: boolean) {
  const out: V3 = [d[1], -d[0], 0], q = (u: number, v: number, w: number): V3 => add(c, [d[0] * u * k + out[0] * w, d[1] * u * k + out[1] * w, v * k])
  // The outline is not convex: a fan from the middle of the board covers it.
  const face = (R: P2[], m: P2, w: number, p: Part, o: V3) => R.forEach((a, i) => { const b = R[(i + 1) % R.length]; poly(p, [q(...m, w), q(...a, w), q(...b, w)], o) })
  face(BOARD, [0, 0], 0, P.white, out); face(BOARD, [0, 0], -0.12, P.blue, mul(out, -1)); face(HEAD, [-0.01, 0.325], 0.03, P.edge, out); face(HEAD, [-0.01, 0.325], -0.1, P.blue, mul(out, -1))
  // Red bulbs all round its edge.
  BOARD.forEach((a, i) => { const b = BOARD[(i + 1) % BOARD.length], w = 0.022; const s = (z: P2): P2 => [z[0] * (1 - w), z[1] * (1 - w * 4)]; poly(P.edge, [q(...a, 0.05), q(...b, 0.05), q(...s(b), 0.05), q(...s(a), 0.05)], out); poly(P.edge, [q(...a, 0.05), q(...b, 0.05), q(...b, -0.12), q(...a, -0.12)], add(mul(d, b[1] - a[1]), [0, 0, a[0] - b[0]])) })
  const cap = 0.215, wide = 1.8 / LONG
  let u = -0.9
  GLYPHS.forEach(([a, b, w]) => {
    const place = (x: number, y: number, z: number): V3 => q(u + x * wide, -0.115 + y * cap, 0.02 + z * 0.12)
    strokes(P.navy, a, { lines: [0.125, 0.875], width: 0.25, depth: 1, flat: !fine, place }); strokes(P.navy, b, { lines: [0.055, 0.945], width: 0.11, depth: 0.9, flat: !fine, place })
    u += (w + 0.03) * wide
  })
}
function signs(P: Parts, fine: boolean) {
  SIGN.forEach((a, i) => {
    const b = SIGN[(i + 1) % 3], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], c: V3 = [(a[0] + b[0]) / 2 + d[1] * 0.15, (a[1] + b[1]) / 2 - d[0] * 0.15, 21.75]
    sign(P, c, d, L / 2 - 0.4, fine)
  })
  if (fine) sign(P, [13.15, -5, 4.75], [-0.044, 0.999, 0], 1.9, false)
}

// ------------------------------------------------------------------ train ---
/** The places of the rails, for the train: `drop` m under the spine's centre. */
export const railsOf = (F: Hang[], drop: number): Place[] => F.map((f) => ({ p: off(f, 0, -drop), t: f.t, up: f.up, s: f.s }))
/** A closed skin through rings of as many points each, flat shaded, its ends closed. */
export function loft(p: Part, R: V3[][]) {
  const mid = (q: V3[]) => mul(q.reduce((a, b) => add(a, b), [0, 0, 0] as V3), 1 / q.length), m = R.map(mid), n = R.length - 1
  for (let i = 0; i < n; i++) R[i].forEach((a, j) => { const k = (j + 1) % R[i].length, q = [a, R[i][k], R[i + 1][k], R[i + 1][j]]; poly(p, q, sub(mid(q), mul(add(m[i], m[i + 1]), 0.5))) })
  poly(p, R[0], sub(m[0], m[1])); poly(p, R[n], sub(m[n], m[n - 1]))
}
/** The one car: chassis on the rails, a white bed under four riders with their heads out in front, and a cage behind for each one's legs. x forward, y left, z up to the rails. */
function car(): CarParts {
  const navy = new Part(), white = new Part()
  for (const x of [0.62, -0.62]) for (const s of [1, -1]) slab(navy, [x, s * 0.52, -0.02], [0.22, 0, 0], [0, 0.08, 0], [0, 0, 0.17])
  slab(navy, [0, 0, -0.27], [0.8, 0, 0], [0, 0.56, 0], [0, 0, 0.08])
  slab(navy, [-0.05, 0, -0.66], [0.34, 0, 0], [0, 0.17, 0], [0, 0, 0.31], 'dD')
  // The bed: a shallow shell, deepest in the middle, its front edge rounded in plan.
  const ring = (y: number, x0: number, x1: number, z: number): V3[] => [[x1, y, -0.98], [x1 + 0.06, y, -1.06], [x1 - 0.12, y, z], [x0 + 0.1, y, z], [x0, y, -1.02], [x0 + 0.06, y, -0.95]]
  loft(white, [ring(-1.1, -0.4, 0.38, -1.14), ring(-0.62, -0.55, 0.56, -1.24), ring(0, -0.6, 0.62, -1.28), ring(0.62, -0.55, 0.56, -1.24), ring(1.1, -0.4, 0.38, -1.14)])
  for (const s of [1, -1]) poly(navy, [[0.36, s * 0.12, -1.283], [0.3, s * 0.6, -1.246], [-0.3, s * 0.6, -1.246], [-0.4, s * 0.12, -1.283]], [0, 0, -1])
  for (const y of [-0.81, -0.27, 0.27, 0.81]) {
    const e = Math.abs(y) > 0.5 ? 0 : 0.1
    // The pads under the chest and over the back, the visor's rib, and the leg cage.
    slab(navy, [0.02, y, -0.9], [0.42, 0, 0], [0, 0.2, 0], [0, 0, 0.07], 'd')
    slab(navy, [0, y, -0.56], [0.36, 0, 0], [0, 0.17, 0], [0, 0, 0.05])
    tube(white, [[0.5 + e, y, -1.04], [0.86 + e, y, -0.98], [0.94 + e, y, -0.74], [0.72 + e, y, -0.44]], [0.03, 0.03, 0.03, 0.03], 3)
    for (const z of [-1.1, -0.82]) tube(white, [[-0.4, y + 0.21, z], [-1.12, y + 0.21, z + 0.04], [-1.12, y - 0.21, z + 0.04], [-0.4, y - 0.21, z]], [0.03, 0.03, 0.03, 0.03], 3)
    tube(white, [[-1.12, y, -1.06], [-1.12, y, -0.78]], [0.03, 0.03], 3)
  }
  tube(white, [[0.84, -1.05, -0.74], [0.96, -0.4, -0.74], [0.96, 0.4, -0.74], [0.84, 1.05, -0.74]], [0.03, 0.03, 0.03, 0.03], 3)
  tube(white, [[0.72, -1.05, -0.44], [0.82, -0.4, -0.44], [0.82, 0.4, -0.44], [0.72, 1.05, -0.44]], [0.03, 0.03, 0.03, 0.03], 3)
  for (const s of [1, -1]) tube(navy, [[0.74, s * 0.6, -0.44], [0.3, s * 0.5, -0.3]], [0.035, 0.035], 3)
  return [{ part: navy, material: COLOURS.blue }, { part: white, material: COLOURS.white }]
}

// ------------------------------------------------------------------ build ---
const COLOURS = {
  red: finish('soarin-red', 0xcb414b), blue: finish('soarin-blue', 0x476aa9), white: PALETTE.trim, roof: finish('soarin-roof', 0x5f96be),
  navy: finish('neon-soarin-navy', 0x2f4185), edge: finish('neon-soarin-red', 0xd63a35),
}
async function build(file: string, fine: boolean, tris: number, bytes: number, F: Hang[]) {
  const P = Object.fromEntries(Object.keys(COLOURS).map((k) => [k, new Part()])) as unknown as Parts
  if (fine) fineRails(P.red, F, SEC, 1.5, 12)
  else broadRails(P.red, F, SEC, 15)
  structure(P, F, clearance(F, SEC), fine); buildings(P, fine); signs(P, fine)
  const parts = (Object.keys(COLOURS) as (keyof Parts)[]).map((k) => ({ part: P[k], material: COLOURS[k] }))
  raise(parts.map((q) => q.part), LOW)
  // The block brakes high on the west side, and the trim brakes over the deck at the north end.
  const run = fine ? train(railsOf(F, SEC.drop), [car()], { start: 11, lift: 28, crest: 82, brake: BRAKE, creep: 2.5, chain: 2, losses: [LOST, 0], dwell: 10, drives: [{ from: 168, to: 180, speed: 3.5 }] }, { pitch: 2.2, base: 1.25, off: 0.05, twist: 1.5, raise: LOW }) : undefined
  await save("Soarin' Eagle", file, parts, tris, bytes, { height: 22.5 + LOW, trackLength: 391 }, run)
}
/** Lift the model from the street to the map's lowest ground, running down to y = 0 whatever stood on the street. */
export function raise(parts: Part[], by: number) { for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.abs(p.pos[i]) < 1e-6 ? 0 : p.pos[i] + by }
export async function save(name: string, file: string, parts: { part: Part; material: Swatch }[], tris: number, bytes: number, extra: { height: number; trackLength: number }, run?: GlbOptions & { report: string }) {
  if (run) console.log(run.report)
  const n = [parts, ...(run?.nodes ?? []).map((q) => q.parts)].flat().reduce((s, q) => s + q.part.triangles, 0), glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, ...extra }, run)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')); console.log(`${out}: ${n} triangles, ${glb.length} bytes`)
  if (n > tris || glb.length > bytes) throw new Error(`${file}: over budget`)
  await Bun.write(out, glb)
}
/** Length, speed, bend and roll rate, as coaster-kit.ts checks them; the train must reach the brakes. */
export function check(F: Hang[], c: Section, lost: number, brake: number) {
  const top = F.reduce((m, f, i) => (f.p[2] > F[m].p[2] ? i : m), 0), ang = (a: V3, b: V3) => (Math.acos(Math.min(1, dot(a, b))) * 180) / Math.PI * 2
  let fast = 0, slow = 99, where = 0, bend = 0, twist = 0, bs = 0, ts = 0, close = 99, cs = ''
  for (let k = 0; (F[(top + k) % F.length].s + 1e-6 < brake) || F[(top + k) % F.length].s >= F[top].s; k++) { const f = F[(top + k) % F.length]; if (f.s < F[top].s) break; if (f.s > brake) break; const v = Math.sqrt(Math.max(0, 19.62 * (F[top].p[2] + 0.3 - f.p[2] - k * 0.5 * lost))); fast = Math.max(fast, v); if (k > 16 && v < slow) { slow = v; where = f.s } }
  F.forEach((f, i) => { const g = F[(i + 1) % F.length], b = ang(f.t, g.t), r = ang(f.up, unit(sub(g.up, mul(f.t, dot(g.up, f.t))))); if (b > bend) { bend = b; bs = f.s } if (r > twist) { twist = r; ts = f.s } })
  // Trains against other track: the way under one spine must miss every other.
  for (const f of F) for (const g of F) { const d = Math.abs(f.s - g.s); if (Math.min(d, F.length * 0.5 - d) < 6) continue; const v = sub(g.p, f.p); if (Math.abs(dot(v, f.t)) > 0.3) continue; const l = Math.max(0, Math.abs(dot(v, f.left)) - c.half), u = dot(v, f.up), e = Math.hypot(l, Math.max(0, u, -c.deep - u)) - c.r; if (e < close) { close = e; cs = `s ${f.s.toFixed(0)} (${f.p.map((q) => q.toFixed(1))}) and s ${g.s.toFixed(0)} (${g.p.map((q) => q.toFixed(1))})` } }
  console.log(`track ${(F.length * 0.5).toFixed(0)} m, crest ${F[top].p[2].toFixed(1)} m at s ${F[top].s.toFixed(0)}, top speed ${(fast * 3.6).toFixed(0)} km/h, slowest ${(slow * 3.6).toFixed(0)} at s ${where.toFixed(0)}; tightest bend ${bend.toFixed(0)} deg/m at s ${bs.toFixed(0)}, fastest roll ${twist.toFixed(0)} deg/m at s ${ts.toFixed(0)}; train to other track ${close.toFixed(2)} m, ${cs}`)
  if (slow < 1.5) throw new Error('the train would stall')
}
if (import.meta.main) {
  const F = hang(KEYS, { slow: [[BRAKE, LIFT_END]], ease: 0.75, most: 52, lost: LOST, turn })
  if (process.env.DUMP) await Bun.write(process.env.DUMP, JSON.stringify(F))
  check(F, SEC, LOST, BRAKE)
  await build('nyc-soarin-eagle.glb', false, 6500, 250_000, F)
  await build('nyc-soarin-eagle.detail.glb', true, 40_000, 1_500_000, F)
}
