/**
 * Coney Island Cyclone, Brooklyn, New York: procedural, CC0-1.0.
 * bun generators/coney-island-cyclone.ts   (REPORT=1 for the energy table)
 * Writes models/coney-island-cyclone.glb and models/coney-island-cyclone.detail.glb.
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin and the
 * placement are the first model's. Heights here are over the street, 2.4 m
 * NAVD88; the GLB stands LOW higher, on the lowest ground inside the ride.
 *
 * What it is: a wooden track on a riveted steel frame painted white, designed
 * by Vernon Keenan and opened on 26 June 1927 (New York City and National
 * Register landmark); three out-and-back laps with six fan turns.
 *
 * MEASURED, lidar: USGS 3DEP NY_NewYorkCity (public domain, flown 2014),
 * every class kept, 5.5 returns a square metre. The plan and height of the
 * track come from cross sections every 5 m (track points to about 0.1 m), and so do
 * the banking of the turns, the station and tunnel roofs, the crest gantry,
 * the blade sign's place and size, and the 3.3 m step between ties.
 * MEASURED, aerials: NYS ITS orthoimagery 2012 to 2024 (orthos.its.ny.gov,
 * public) for the plan, the braced trusses and the roofs. The 2013-16 retracking by Great
 * Coasters International, after the flight, changed neither plan nor hills:
 * the 2014, 2016 and 2024 aerials and later photos agree.
 *
 * The ride in order, rail height over the street: station, a flat right turn
 * (0.7), the lift south, crest 23.3, first drop to 0.6, left turn 20.3, under the lift, hill
 * 17.4, big north turn 16.7, hill 13.5, lower south turn 12.7, hill 10.4,
 * lower north turn 9.2, a hop under the lift 6, small south turn 6.3, and up
 * into the covered brake run, 5.6 falling to the station at 1.1.
 *
 * PUBLISHED (RCDB 222; Wikipedia): 75 ft (22.9 m) to the track, 58.1 degree
 * first drop, 2,640 ft (805 m), 60 mph. The model has 23.3 m and 56 degrees. Its track is
 * 937 m long, and the published length cannot be right for this plan: the
 * three laps alone run some 790 m north and south before any turn or hill. Nor can
 * a 23 m drop give more than about 76 km/h.
 *
 * ESTIMATED: the track under other track, which the lidar does not see: the
 * low points, the lower north turn's two legs, the hop under the lift, and
 * the run inside the tunnel and station (taken from their roofs). Where posts
 * would stand in a train's way they are set aside, so in the crowded waist
 * they are near, not at, their real places. One diagonal is drawn to each panel of the
 * frame, for the real X. The offices east of the station, the workshop's
 * windows and the ticket booth's exact spot are from one photo or aerial each.
 *
 * SIGNS (beyond STYLE.md "Famous signs", as the coaster rework asks): the red
 * CYCLONE on both faces of the crest, the CYCLONE blade on Surf Avenue, one
 * word down each face, the LUNA PARK board on the gantry (on it in the 2024 and
 * 2025 photos) and the ticket booth's CYCLONE are traced from photos 119, 99, 104
 * and 120 below. The souvenir booth's and the shop's own signs are left
 * plain. The 90th and 95th birthday boards and the flags are temporary.
 *
 * NIGHT: the crest letters glow red with their bulbs (dusk photo, 2009). The
 * blade's neon burnt red-orange then; its glass is white by day, so its tubes are
 * lamps here and light warm white, in the detail model only. The frame is softly floodlit from heads
 * along West 10th Street (2015 night photo).
 *
 * The close-up model moves (STYLE.md, "Animation"): one of the ride's three
 * trains, three cars of four benches for two, runs the measured track, empty. Its
 * speed is the energy check's; lift, station and brakes are paced by estimate.
 * Frame 0 has it standing in the station. Its form and colours are from photo 71
 * (the red train of today on the first drop), its side from photo 38.
 *
 * Photos (Wikimedia Commons; the numbers are this work's own):
 *   28  "Cyclone Roller Coaster.jpg", Uri Baruchin, 2005, CC BY 2.0
 *   34  "Coney Island (3547651076).jpg", dave_7, 2009, CC BY 2.0
 *   38  "Coney Island Cyclone in 1986 (1).jpg", Mark Landon, 1986, CC BY 4.0
 *   48  "Cyclone Roller Coaster (Coney Island, New York) 001.jpg", Leonard J. DeFrancisci, 2013, CC BY-SA 3.0
 *   52  "Coney Island Cyclone Roller Coaster.jpg", Derick.k.chan, 2018, CC BY-SA 4.0
 *   61, 69 "Coney Island Brooklyn Jul 2019 89.jpg", "... 100.jpg", Epicgenius, 2019, CC BY-SA 4.0
 *   71  "NYC 6-25 (7445544776).jpg", KimonBerlin, 2012, CC BY-SA 2.0
 *   99, 104 "The Cyclone Rollercoaster 001.jpg", "... 006.jpg", Kidfly182, 2024, CC BY 4.0
 *   107 "West Eighth Street NY Aquarium View 028.jpg", Kidfly182, 2025, CC BY 4.0
 *   112 "Cyclone - panoramio (1).jpg", TomasEE, CC BY 3.0
 *   114 "Coney Island Amusement Area.jpg", Bogframe, CC BY-SA 4.0
 *   119, 120, 121 "Coney Island Cyclone New York September 2016 001.jpg" to "003.jpg", King of Hearts, CC BY-SA 4.0
 */
import type { TrackFrame } from './coaster-kit'
import { add, clearOf, dot, mul, poly, unit, type P2 } from './heidepark-krake'
import { Pen, strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { train, type CarParts } from './coaster-train'

const ANCHOR: P2 = [-73.9777072, 40.5745994] // lon, lat of the origin, unchanged from the first model

// The circuit in ride order from the middle of the station: x east, y north,
// height of the running surface over the street; a key every 4 m of track.
const PATH: V3[] = [
  [2.74, 53.03, 1.15], [1.95, 57.09, 1.12], [1.66, 60.97, 1.02], [2.89, 64.37, 0.88], [6.22, 66.32, 0.73], [10.21, 65.41, 0.71], [12.45, 62.26, 0.8],
  [12.88, 58.3, 0.87], [12.75, 54.17, 1.46], [12.59, 50.31, 2.77], [12.47, 46.76, 4.03], [12.35, 43.14, 5.5], [12.12, 39.45, 7.27], [11.72, 35.92, 8.88],
  [11.29, 32.23, 10.55], [10.92, 28.57, 12.19], [10.55, 25.02, 13.76], [10.13, 21.31, 15.49], [9.78, 17.69, 17.08], [9.48, 14.09, 18.69], [9.12, 10.38, 20.53],
  [8.77, 6.88, 22.03], [8.47, 3.26, 23.03], [8.12, -0.75, 23.33], [7.43, -4.76, 22.67], [6.26, -8.3, 21.23], [5.02, -11.24, 19.08], [4.06, -13.67, 16.25],
  [3.21, -15.78, 13.05], [2.29, -17.85, 9.8], [1.27, -20.2, 6.8], [0.07, -23.11, 4.19], [-1.49, -26.65, 2.11], [-3.24, -30.37, 0.86], [-4.77, -33.8, 0.49],
  [-6.11, -37.17, 0.46], [-7.57, -40.88, 1.07], [-9.15, -44.74, 2.77], [-10.49, -47.96, 4.94], [-11.56, -50.43, 7.26], [-12.61, -52.71, 9.83], [-13.79, -55.35, 12.64],
  [-14.77, -58.56, 15.36], [-14.87, -62.05, 17.39], [-13.59, -65.52, 18.86], [-11.08, -68.51, 19.95], [-7.62, -70.28, 20.34], [-3.65, -70.51, 20.21], [-0.01, -69.19, 19.63],
  [2.71, -66.57, 18.54], [4.34, -63.19, 16.88], [4.92, -59.67, 14.91], [4.9, -56.3, 12.69], [4.65, -53.29, 10.25], [4.36, -50.57, 7.46], [4.07, -47.88, 4.64],
  [3.75, -44.76, 2.34], [3.39, -40.97, 0.97], [3.08, -36.88, 0.52], [2.91, -32.8, 0.46], [2.95, -28.8, 0.5], [3.23, -24.96, 1.16], [3.61, -21.48, 3.05],
  [3.92, -18.41, 5.78], [4.11, -15.66, 8.58], [4.33, -12.97, 11.1], [4.61, -9.85, 13.53], [4.92, -6.04, 15.79], [5.24, -1.93, 17.14], [5.61, 2.09, 17.44],
  [5.98, 5.78, 17.17], [6.24, 9.28, 16.27], [6.27, 13, 14.32], [6.05, 16.49, 11.79], [5.64, 19.38, 9.24], [5.13, 22.1, 6.59], [4.49, 25.01, 3.94],
  [3.64, 28.22, 1.81], [2.6, 31.9, 0.76], [1.47, 35.91, 0.52], [0.39, 39.78, 0.6], [-0.51, 43.29, 1.33], [-1.26, 46.61, 3.01], [-1.97, 49.93, 5.49],
  [-2.65, 53.24, 8.26], [-3.21, 56.54, 10.84], [-3.42, 59.82, 12.98], [-2.92, 63.04, 14.65], [-1.23, 66.19, 15.89], [1.87, 68.98, 16.57], [5.73, 70.54, 16.73],
  [9.48, 70.2, 16.7], [12.66, 67.97, 16.58], [14.9, 64.63, 16.48], [15.85, 61.11, 16.42], [15.88, 57.39, 16.31], [15.59, 53.38, 15.59], [15.21, 49.49, 13.89],
  [14.76, 46.1, 11.55], [14.37, 43.16, 8.8], [14.12, 40.28, 5.88], [13.98, 37.13, 3.22], [13.83, 33.81, 1.42], [13.55, 30.38, 0.64], [13.09, 26.62, 0.42],
  [12.53, 22.55, 0.35], [12.03, 18.42, 1.17], [11.75, 14.72, 3.16], [11.68, 11.74, 5.48], [11.6, 8.89, 7.9], [11.35, 5.54, 10.32], [10.94, 1.67, 12.22],
  [10.53, -2.41, 13.3], [10.19, -6.45, 13.51], [9.87, -10.26, 13], [9.51, -13.69, 11.97], [9.12, -16.97, 10.25], [8.78, -20.28, 7.75], [8.53, -24.39, 4.16],
  [8.45, -27.7, 1.81], [8.34, -31.28, 0.61], [8.08, -35.22, 0.4], [7.65, -39.31, 0.43], [7.14, -43.29, 0.66], [6.69, -46.93, 1.57], [6.32, -50.25, 3.57],
  [5.94, -53.42, 6.2], [5.52, -56.63, 8.25], [5.09, -60.24, 9.77], [4.27, -64.12, 10.94], [2.34, -67.52, 11.75], [-0.97, -70, 12.42], [-4.89, -71.03, 12.75],
  [-8.57, -70.29, 12.56], [-11.79, -67.95, 11.95], [-14.04, -64.75, 11.19], [-14.98, -60.99, 10.22], [-14.99, -57, 9.11], [-14.72, -53.29, 7.56], [-14.36, -49.97, 5.41],
  [-13.71, -46.73, 3.12], [-12.67, -43.39, 1.49], [-11.19, -39.86, 0.74], [-9.3, -36.18, 0.45], [-7.32, -32.59, 0.47], [-5.56, -29.21, 1.3], [-4.1, -26.03, 3.23],
  [-2.81, -23.1, 5.61], [-1.56, -20.25, 7.79], [-0.33, -17.1, 9.42], [0.85, -13.36, 10.29], [1.87, -9.22, 10.27], [2.58, -5.25, 9.49], [2.99, -1.78, 8.27],
  [3.13, 1.44, 6.47], [3.11, 4.87, 4.05], [3.03, 8.63, 1.75], [2.95, 12.32, 0.59], [2.76, 15.9, 0.39], [2.32, 19.72, 0.55], [1.6, 23.77, 1.16],
  [0.74, 27.82, 1.74], [-0.17, 31.8, 1.66], [-1.26, 35.78, 1.11], [-2.51, 39.74, 0.71], [-3.61, 43.58, 0.8], [-4.33, 47.18, 1.36], [-4.64, 50.77, 2.3],
  [-4.63, 54.64, 3.46], [-4.29, 58.71, 4.64], [-3.52, 62.56, 5.92], [-2.06, 65.82, 7.12], [0.44, 68.49, 8.2], [3.97, 70.37, 9.02], [7.92, 70.69, 9.23],
  [11.49, 69.12, 8.63], [14.04, 66.13, 7.41], [15.43, 62.52, 6.08], [15.86, 58.88, 4.95], [15.7, 55.31, 3.99], [15.25, 51.57, 2.94], [14.6, 47.61, 1.96],
  [13.68, 43.58, 1.28], [12.5, 39.55, 0.86], [11.33, 35.53, 0.62], [10.52, 31.49, 0.51], [10.16, 27.57, 0.56], [10.01, 23.92, 0.81], [9.79, 20.37, 1.37],
  [9.46, 16.6, 2.45], [9.19, 12.62, 4], [9.11, 8.57, 5.4], [9.06, 4.55, 6.04], [8.85, 0.71, 5.82], [8.39, -2.87, 4.68], [7.79, -6.47, 2.75],
  [7.17, -10.18, 1.03], [6.65, -13.74, 0.44], [6.25, -17.39, 0.45], [5.98, -21.28, 0.73], [5.76, -25.3, 1.76], [5.48, -29.3, 3.42], [5.12, -33.31, 4.62],
  [4.56, -37.36, 5.39], [3.36, -41.13, 5.97], [1.13, -43.97, 6.25], [-2.28, -45.38, 6.37], [-6.52, -45.15, 6.16], [-10.17, -43.21, 5.59], [-12.27, -40.06, 4.68],
  [-12.78, -36.59, 3.51], [-12.02, -32.99, 2.07], [-10.47, -29.31, 0.91], [-8.56, -25.83, 0.66], [-6.6, -22.58, 1.18], [-4.78, -19.38, 2.38], [-3.05, -16, 3.94],
  [-1.17, -12.43, 5.12], [1.01, -9, 5.58], [3.24, -5.74, 5.59], [5.04, -2.14, 5.38], [6, 1.92, 4.94], [6.26, 6.06, 4.36], [6.33, 10.03, 3.83],
  [6.46, 13.7, 3.4], [6.68, 17.22, 3.01], [6.94, 20.93, 2.59], [7.07, 24.9, 2.1], [6.91, 28.95, 1.61], [6.46, 32.96, 1.3], [5.8, 36.94, 1.2],
  [5.02, 40.92, 1.17], [4.26, 44.93, 1.15], [3.53, 48.96, 1.15],
]

// ----------------------------------------------------------- the track -----
const HALF = 1.35 // centre line to handrail
const STEP = 0.5

/** Second derivatives of the closed cubic spline through `v` at parameters `t` (period `T`): C2, so the track has no kinks. */
function spline(t: number[], v: number[], T: number) {
  const n = v.length, h = t.map((a, i) => (i + 1 < n ? t[i + 1] : T) - a)
  const rows = v.map((_, i) => {
    const p = (i - 1 + n) % n, q = (i + 1) % n, r = new Array<number>(n + 1).fill(0)
    r[p] += h[p]; r[i] += 2 * (h[p] + h[i]); r[q] += h[i]
    r[n] = 6 * ((v[q] - v[i]) / h[i] - (v[i] - v[p]) / h[p])
    return r
  })
  for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) {
    const f = rows[k][i] / rows[i][i]
    if (f) for (let j = i; j <= n; j++) rows[k][j] -= f * rows[i][j]
  }
  const m = new Array<number>(n).fill(0)
  for (let i = n - 1; i >= 0; i--) { let s = rows[i][n]; for (let j = i + 1; j < n; j++) s -= rows[i][j] * m[j]; m[i] = s / rows[i][i] }
  return (u: number) => {
    let i = 0
    while (i < n - 1 && t[i + 1] <= u) i++
    const q = (i + 1) % n, a = (t[i] + h[i] - u) / h[i], b = 1 - a
    return a * v[i] + b * v[q] + (((a ** 3 - a) * m[i] + (b ** 3 - b) * m[q]) * h[i] ** 2) / 6
  }
}

/** Frames every half metre of track, banked by the turn. */
function trackFrames(): TrackFrame[] {
  const t = [0]
  PATH.forEach((p, i) => t.push(t[i] + Math.hypot(...sub(PATH[(i + 1) % PATH.length], p))))
  const T = t.pop()!, curve = [0, 1, 2].map((c) => spline(t, PATH.map((p) => p[c]), T))
  const dense: V3[] = Array.from({ length: 6000 }, (_, i) => curve.map((f) => f((i / 6000) * T)) as V3)
  const S = [0]
  dense.forEach((p, i) => S.push(S[i] + Math.hypot(...sub(dense[(i + 1) % 6000], p))))
  const N = Math.round(S[6000] / STEP), pts: V3[] = []
  for (let k = 0, i = 0; k < N; k++) {
    const s = (k / N) * S[6000]
    while (S[i + 1] < s) i++
    pts.push(add(dense[i], mul(sub(dense[(i + 1) % 6000], dense[i]), (s - S[i]) / (S[i + 1] - S[i]))))
  }
  const at = (i: number) => pts[(i + N) % N]
  const turn = pts.map((_, i) => {
    const a = sub(at(i), at(i - 2)), b = sub(at(i + 2), at(i))
    return Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]) / (2 * STEP)
  })
  // Bank: 2.6 rad for a turn of 1 rad/m, which gives the 12 to 20 degrees the
  // lidar shows on the fan turns; the slow turn out of the station lies flat.
  const bank = pts.map((_, i) => {
    let sum = 0, w = 0
    for (let k = -10; k <= 10; k++) { const c = 11 - Math.abs(k); sum += turn[(i + k + N) % N] * c; w += c }
    const s = i * STEP, slow = Math.max(0, Math.min(1, (s - 42) / 12), Math.min(1, (6 - s) / 6))
    return Math.max(-0.36, Math.min(0.36, (sum / w) * 2.6)) * slow
  })
  return pts.map((p, i) => {
    const t = unit(sub(at(i + 1), at(i - 1))), up0 = unit(sub([0, 0, 1], mul(t, t[2]))), left0 = cross(up0, t)
    const c = Math.cos(bank[i]), s = Math.sin(bank[i])
    return { p, t, left: sub(mul(left0, c), mul(up0, s)), up: add(mul(up0, c), mul(left0, s)), s: i * STEP }
  })
}
const F = trackFrames(), N = F.length
const ring = (i: number) => ((Math.round(i) % N) + N) % N
const on = (f: TrackFrame, l: number, u: number): V3 => add(f.p, add(mul(f.left, l), mul(f.up, u)))
const near = (x: number, y: number, z: number) => F.reduce((a, b) => (Math.hypot(...sub(b.p, [x, y, z])) < Math.hypot(...sub(a.p, [x, y, z])) ? b : a))
const flat = (v: V3): V3 => unit([v[0], v[1], 0])

/** Where the brake tunnel starts and ends, and the station: frame numbers. */
const TUNNEL = [F.indexOf(near(-1.3, -12.2, 5.3)), F.indexOf(near(6.9, 29.5, 1.6))]
const inTunnel = (i: number) => i >= TUNNEL[0] && i <= TUNNEL[1]
/** The two lower turns, hung inside the big ones: plain dark track, no rails. */
const lower = (f: TrackFrame) => (f.p[1] > 56 && f.p[2] < 10) || (f.p[1] < -53 && f.p[2] < 13)

/**
 * Half the width of the deck on each side. Where two tracks run side by side
 * at one height they share a frame and have no walkway between them.
 */
const WIDTH = [1, -1].map((sg) => {
  const raw = F.map((f, i) => {
    let w = HALF
    for (let j = 0; j < N; j += 2) {
      if (Math.min(Math.abs(i - j), N - Math.abs(i - j)) < 40) continue
      const d = sub(F[j].p, f.p)
      if (Math.abs(d[2]) > 2.6 || Math.abs(dot(d, f.t)) > 1) continue
      const l = dot(d, f.left) * sg
      if (l > 0) w = Math.min(w, Math.max(0.95, l / 2 - 0.03))
    }
    return w
  })
  return raw.map((_, i) => { let m = HALF; for (let k = -6; k <= 6; k++) m = Math.min(m, raw[ring(i + k)]); return m })
})
const half = (i: number, sg: number) => WIDTH[sg > 0 ? 0 : 1][ring(i)]

// ------------------------------------------------------------- shapes ------
/** A bar from a to b, `w` across `side` and `h` the other way, open at the ends, edges shaded soft. */
function bar(p: Part, a: V3, b: V3, side: V3, w: number, h = w, ends = false) {
  const ax = unit(sub(b, a)), u = unit(sub(side, mul(ax, dot(side, ax)))), v = cross(ax, u)
  const n = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => ({ o: add(mul(u, (i * w) / 2), mul(v, (j * h) / 2)), n: unit(add(mul(u, i), mul(v, j))) }))
  for (let k = 0; k < 4; k++) {
    const x = n[k], y = n[(k + 1) % 4], A = add(a, x.o), B = add(a, y.o), C = add(b, y.o), D = add(b, x.o)
    p.tri(A, B, C, undefined, undefined, undefined, [x.n, y.n, y.n]); p.tri(A, C, D, undefined, undefined, undefined, [x.n, y.n, x.n])
  }
  if (ends) for (const [q, s] of [[a, -1], [b, 1]] as const) poly(p, n.map((c) => add(q, c.o)), mul(ax, s))
}
/** A thin three-sided bar, for the bracing. */
function rod(p: Part, a: V3, b: V3, r: number) {
  const ax = unit(sub(b, a)), u = unit(cross(ax, Math.abs(ax[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), v = cross(ax, u)
  const n = [0, 1, 2].map((k) => add(mul(u, Math.cos((k * 2 * Math.PI) / 3 + 0.5)), mul(v, Math.sin((k * 2 * Math.PI) / 3 + 0.5))))
  for (let k = 0; k < 3; k++) {
    const x = n[k], y = n[(k + 1) % 3], A = add(a, mul(x, r)), B = add(a, mul(y, r)), C = add(b, mul(y, r)), D = add(b, mul(x, r))
    p.tri(A, B, C, undefined, undefined, undefined, [x, y, y]); p.tri(A, C, D, undefined, undefined, undefined, [x, y, x])
  }
}
/** A closed box on a plan ring (any winding). */
function prism(p: Part, plan: P2[], z0: number, z1: number, top: Part | null = p, bottom = false) {
  const area = plan.reduce((s, q, i) => s + q[0] * plan[(i + 1) % plan.length][1] - plan[(i + 1) % plan.length][0] * q[1], 0)
  plan.forEach((a, i) => { const b = plan[(i + 1) % plan.length]; poly(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], mul([b[1] - a[1], a[0] - b[0], 0], Math.sign(area))) })
  if (top) poly(top, plan.map((q) => [...q, z1] as V3), [0, 0, 1])
  if (bottom) poly(p, plan.map((q) => [...q, z0] as V3), [0, 0, -1])
}
const rect = (x0: number, y0: number, x1: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** Frames where the track has turned, pitched or rolled by `deg`, or run `far` metres. */
function sections(deg: number, far: number, from = 0, to = N) {
  const out = [from], c = Math.cos((deg * Math.PI) / 180)
  for (let i = from + 1; i < to; i++) {
    const a = F[ring(out[out.length - 1])], b = F[ring(i)]
    if ((i - out[out.length - 1]) * STEP >= far || dot(a.t, b.t) < c || dot(a.up, b.up) < c) out.push(i)
  }
  if (out[out.length - 1] !== to) out.push(to)
  return out
}
/** A strip swept along the track: section corners [offset in half widths or metres, up] with a facing. */
type Edge = { a: (i: number) => P2; b: (i: number) => P2; n: P2 }
function sweep(p: Part, keep: number[], edges: Edge[], skip: (i: number) => boolean = () => false) {
  for (let k = 0; k + 1 < keep.length; k++) {
    const i = keep[k], j = keep[k + 1], f = F[ring(i)], g = F[ring(j)]
    if (skip(i) || skip(j)) continue
    for (const e of edges) {
      const m = (q: TrackFrame) => unit(add(mul(q.left, e.n[0]), mul(q.up, e.n[1])))
      const A = on(f, ...e.a(i)), B = on(f, ...e.b(i)), C = on(g, ...e.b(j)), D = on(g, ...e.a(j))
      p.tri(A, B, C, undefined, undefined, undefined, [m(f), m(f), m(g)]); p.tri(A, C, D, undefined, undefined, undefined, [m(f), m(g), m(g)])
    }
  }
}
const edge = (a: (i: number) => P2, b: (i: number) => P2, n: P2): Edge => ({ a, b, n })
const fixed = (l: number, u: number) => () => [l, u] as P2

type Parts = { deck: Part; red: Part; white: Part; roof: Part; letters: Part; yellow: Part; navy: Part; lamp: Part }

// ----------------------------------------------------- the ribbon, close ---
const GAUGE = 1.07, RAIL = 0.98
/** Two laminated rails on ties, plank walkways either side, and the red handrail on its posts. */
function fineTrack({ deck, red, white }: Parts) {
  const keep = sections(8.5, 7)
  for (const sg of [1, -1]) {
    const x0 = sg * (GAUGE / 2 - 0.13), x1 = sg * (GAUGE / 2 + 0.17), w = (i: number) => sg * half(i, sg)
    sweep(deck, keep, [
      edge(fixed(x0, 0), fixed(x1, 0), [0, 1]), edge(fixed(x0, 0), fixed(x0, -0.32), [-sg, 0]),
      edge(fixed(x1, 0), fixed(x1, -0.2), [sg, 0]), edge(fixed(x1, -0.2), (i) => [w(i), -0.2], [0, 1]),
      edge(fixed(x0, -0.32), (i) => [w(i), -0.45], [0, -1]),
    ])
    // The steel stringer the ties sit on shows as a white line under the track.
    sweep(white, keep, [edge((i) => [w(i), -0.17], (i) => [w(i), -0.45], [sg, 0])])
    const open = (i: number) => half(i, sg) < 1 || lower(F[ring(i)]) || inTunnel(ring(i)) || F[ring(i)].s < 58 || F[ring(i)].s > F[TUNNEL[1]].s
    // The big north turn has white rails, the rest of the ride red ones.
    const north = (f: TrackFrame) => f.p[1] > 57
    const rail = (u: number, h: number, t: number) => [
      edge((i) => [w(i), u], (i) => [w(i), u - h], [sg, 0]), edge((i) => [w(i) - sg * t, u], (i) => [w(i), u - h], [-sg, -0.4]), edge((i) => [w(i) - sg * t, u], (i) => [w(i), u], [0, 1]),
    ]
    sweep(red, keep, rail(1.15, 0.2, 0.17), (i) => open(i) || north(F[ring(i)]))
    sweep(white, keep, rail(1.15, 0.2, 0.17), (i) => open(i) || !north(F[ring(i)]))
    sweep(white, keep, rail(0.62, 0.1, 0.08), open)
  }
  for (let i = 0; i < N; i += 4) {
    if (i > TUNNEL[0] + 4 && i < N - 30) continue
    const f = F[i], g = GAUGE / 2 - 0.1
    const c = (l: number, u: number, a: number) => add(on(f, l, u), mul(f.t, a))
    poly(deck, [c(-g, -0.18, -0.13), c(g, -0.18, -0.13), c(g, -0.18, 0.13), c(-g, -0.18, 0.13)], f.up)
    if (f.p[2] > 1.2) poly(deck, [c(-g, -0.34, -0.13), c(g, -0.34, -0.13), c(g, -0.34, 0.13), c(-g, -0.34, 0.13)], mul(f.up, -1))
  }
}
/** The low model's track: one broad deck between red edges. */
function broadTrack({ deck, red, white }: Parts) {
  const keep = sections(15, 12), w = (sg: number) => (i: number) => sg * half(i, sg)
  const ground = (i: number, u: number) => Math.max(u, 0.02 - F[ring(i)].p[2])
  sweep(deck, keep, [
    edge((i) => [w(1)(i), 0], (i) => [w(-1)(i), 0], [0, 1]),
    edge((i) => [w(1)(i), ground(i, -0.4)], (i) => [w(-1)(i), ground(i, -0.4)], [0, -1]),
  ])
  for (const sg of [1, -1]) {
    const e = [edge((i) => [w(sg)(i), 0.3], (i) => [w(sg)(i), ground(i, -0.4)], [sg, 0]), edge((i) => [w(sg)(i), 0.3], (i) => [w(sg)(i) - sg * 0.3, 0], [-sg, 0.5])]
    const plain = (i: number) => lower(F[ring(i)]) || inTunnel(ring(i)), north = (i: number) => F[ring(i)].p[1] > 57
    sweep(red, keep, e, (i) => plain(i) || north(i))
    sweep(white, keep, e, (i) => plain(i) || !north(i))
    sweep(deck, keep, e, (i) => !plain(i))
  }
}

// --------------------------------------------------------- the station -----
// Roof outline, from the lidar and the 2024 aerial: north-west, north-east,
// south-east, south-west; the pale southern bay follows on.
const ROOF: P2[] = [[-1.9, 60.3], [5.5, 60.9], [9.9, 38], [2.7, 37]]
const BAY: P2[] = [[2.7, 37], [9.9, 38], [9.2, 30.9], [4.6, 30]]
const EAVE = 4.9, RIDGE = 6
const OFFICES: [P2[], number][] = [[[[6.3, 51.2], [10.9, 51], [10.9, 58.9], [6, 57.8]], 2.6], [[[8.6, 44.2], [10.6, 44.4], [10.9, 51], [8, 51]], 2.9]]
const HOUSE = rect(4.75, -4, 7.45, 12.5) // the workshop under the tunnel
const STORE: P2[] = [[-2.1, -67.5], [-10, -66.5], [-9.1, -59.7], [-1.2, -60.6]]
const SHOP: P2[] = [[12.9, 66], [9.3, 69.2], [8.8, 73.8], [18.5, 72.8], [17.7, 61], [14.4, 61.3]] // from its inner corner
const inside = (q: P2[], x: number, y: number) => q.reduce((c, [xi, yi], i) => { const [xj, yj] = q[(i + q.length - 1) % q.length]; return yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi ? !c : c }, false)
const mixP = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

const TW = 1.75
/** How far something from z0 to z1 may reach out beside frame i, up to `most`, before it meets a train on another track. */
function room(i: number, sg: number, most: number, z0: number, z1: number) {
  let w = most
  for (let m = -10; m <= 10; m += 5) for (let j = 0; j < N; j += 2) {
    const f = F[ring(i + m)], d = sub(F[j].p, f.p), l = dot(d, flat(f.left)) * sg, z = F[j].p[2]
    if (Math.min(Math.abs(i + m - j), N - Math.abs(i + m - j)) < 30 || l <= 0 || Math.abs(dot(d, flat(f.t))) > 1 || z - 0.45 > z1 || z + 2.1 < z0) continue
    w = Math.min(w, Math.max(1.2, l - 1.05))
  }
  return w
}
/** The tunnel's roof line, over the track at frame i. */
const tunnelTop = (i: number) => { const u = (i - TUNNEL[0]) / (TUNNEL[1] - TUNNEL[0]); return u < 0.12 ? 7.7 + u * 4 : u < 0.4 ? 8.18 : 8.18 - ((u - 0.4) / 0.6) * 3.1 }

function buildings(P: Parts, detail: boolean) {
  const { white, roof, red, navy, deck } = P
  // Station roof: two pitches, gable ends, and arcades of posts and fascia.
  const [nw, ne, se, sw] = ROOF, up = (q: P2, z: number): V3 => [q[0], q[1], z]
  // The southern bay's western pitch is white in every aerial since 2012.
  const bays: [P2, P2, P2, P2, Part][] = [[nw, ne, se, sw, roof], [BAY[0], BAY[1], BAY[2], BAY[3], white]]
  for (const [a, b, c, d, west] of bays) {
    const r0 = mixP(a, b, 0.5), r1 = mixP(d, c, 0.5)
    for (const [e0, e1] of [[a, d], [b, c]]) {
      const out: V3 = [e0[0] - r0[0], e0[1] - r0[1], 6]
      poly(e0 === a ? west : roof, [up(e0, EAVE), up(e1, EAVE), up(r1, RIDGE), up(r0, RIDGE)], out)
      poly(white, [up(e0, EAVE - 0.12), up(e1, EAVE - 0.12), up(r1, RIDGE - 0.12), up(r0, RIDGE - 0.12)], mul(out, -1))
      const n: V3 = [e0[0] - r0[0], e0[1] - r0[1], 0]
      poly(white, [up(e0, EAVE - 0.55), up(e1, EAVE - 0.55), up(e1, EAVE), up(e0, EAVE)], n)
      poly(white, [up(e0, EAVE - 0.55), up(e1, EAVE - 0.55), up(e1, EAVE), up(e0, EAVE)], mul(n, -1))
    }
  }
  for (const [a, b, out] of [[nw, ne, [0, 1, 0]], [BAY[3], BAY[2], [0, -1, 0]]] as [P2, P2, V3][]) {
    const g = [up(a, EAVE - 0.12), up(b, EAVE - 0.12), up(mixP(a, b, 0.5), RIDGE)]
    poly(white, g, out); poly(white, g, mul(out, -1))
  }
  // Posts, and the platforms either side of the track with their red front.
  const west = [nw, sw, BAY[3]], east = [ne, se, BAY[2]]
  for (const [side, sg] of [[west, 1], [east, -1]] as const) for (let k = 0; k < 2; k++) {
    const a = side[k], b = side[k + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / (detail ? 4.6 : 11)))
    const d = unit([b[0] - a[0], b[1] - a[1], 0])
    for (let j = 0; j <= n; j++) {
      if (k && !j) continue
      const q = mixP(a, b, 0.01 + (0.98 * j) / n), inn: V3 = mul([d[1], -d[0], 0], -sg * 0.25)
      const foot: V3 = [q[0] + inn[0], q[1] + inn[1], 0]
      bar(white, foot, [foot[0], foot[1], EAVE - 0.2], d, detail ? 0.22 : 0.4)
      if (detail && j < n) { // the segmental arch of the arcade
        const q1 = mixP(a, b, 0.01 + (0.98 * (j + 1)) / n), A = (t: number, z: number): V3 => [...mixP([foot[0], foot[1]], [q1[0] + inn[0], q1[1] + inn[1]], t), z]
        const z = (t: number) => EAVE - 1.15 + 0.62 * (1 - (2 * t - 1) ** 2)
        for (let m = 0; m < 4; m++) for (const s of [1, -1]) poly(white, [A(m / 4, z(m / 4)), A((m + 1) / 4, z((m + 1) / 4)), A((m + 1) / 4, EAVE - 0.5), A(m / 4, EAVE - 0.5)], [-d[1] * s, d[0] * s, 0])
      }
    }
  }
  const st = sections(9, 9, TUNNEL[1], N + 26).map((i) => F[ring(i)])
  for (const sg of [1, -1]) for (let k = 0; k + 1 < st.length; k++) {
    const e = (f: TrackFrame, l: number, z: number): V3 => { const q = add(f.p, mul(flat(f.left), sg * l)); return [q[0], q[1], z] }
    const a = st[k], b = st[k + 1], h = 1.45, wide = (f: TrackFrame) => room(F.indexOf(f), sg, sg > 0 ? 3.1 : 2.9, 0, 2.6), wa = wide(a), wb = wide(b)
    poly(deck, [e(a, 1.15, h), e(b, 1.15, h), e(b, wb, h), e(a, wa, h)], [0, 0, 1])
    poly(red, [e(a, wa, 0), e(b, wb, 0), e(b, wb, h), e(a, wa, h)], mul(flat(a.left), sg))
    poly(red, [e(a, 1.15, 0), e(b, 1.15, 0), e(b, 1.15, h), e(a, 1.15, h)], mul(flat(a.left), -sg))
    if (!k || k + 2 === st.length) { const f = k ? b : a, w = wide(f); poly(red, [e(f, 1.15, 0), e(f, w, 0), e(f, w, h), e(f, 1.15, h)], mul(f.t, k ? 1 : -1)) }
    if (detail) for (const u of [2.1, 2.55]) bar(u > 2.3 ? red : white, e(a, wa - 0.06, u), e(b, wb - 0.06, u), [0, 0, 1], 0.12)
  }

  // The brake tunnel: white boarded walls and a flat grey roof over the track.
  const tk = sections(detail ? 7 : 12, detail ? 4 : 9, TUNNEL[0], TUNNEL[1])
  const tp = (i: number, l: number, z: number): V3 => { const q = add(F[i].p, mul(flat(F[i].left), l)); return [q[0], q[1], z] }
  // Half its width on each side, and the eave's 0.15 m beyond.
  const zb = (m: number) => Math.max(0, F[m].p[2] - 0.65)
  const side = [1, -1].map((sg) => new Map(tk.map((i) => [i, sg * (room(i, sg, TW + 0.2, zb(i), tunnelTop(i)) - 0.15)] as const)))
  const wall = (i: number, sg: number) => side[sg > 0 ? 0 : 1].get(i)!, eave = (i: number, sg: number) => wall(i, sg) + 0.15 * sg
  for (let k = 0; k + 1 < tk.length; k++) {
    const i = tk[k], j = tk[k + 1]
    for (const sg of [1, -1]) {
      const n = mul(flat(F[i].left), sg), v = -0.1 * sg, [wi, wj, ei, ej] = [wall(i, sg), wall(j, sg), eave(i, sg), eave(j, sg)]
      poly(white, [tp(i, wi, zb(i)), tp(j, wj, zb(j)), tp(j, wj, tunnelTop(j)), tp(i, wi, tunnelTop(i))], n)
      poly(deck, [tp(i, wi + v, zb(i)), tp(j, wj + v, zb(j)), tp(j, wj + v, tunnelTop(j)), tp(i, wi + v, tunnelTop(i))], mul(n, -1))
      poly(white, [tp(i, ei, tunnelTop(i) - 0.15), tp(j, ej, tunnelTop(j) - 0.15), tp(j, ej, tunnelTop(j) + 0.08), tp(i, ei, tunnelTop(i) + 0.08)], n)
    }
    const across = (dz: number, f: (i: number, sg: number) => number) => [tp(i, f(i, 1), tunnelTop(i) + dz), tp(j, f(j, 1), tunnelTop(j) + dz), tp(j, f(j, -1), tunnelTop(j) + dz), tp(i, f(i, -1), tunnelTop(i) + dz)]
    poly(roof, across(0.08, eave), [0, 0, 1])
    poly(white, across(-0.15, eave), [0, 0, -1])
    poly(white, [tp(i, wall(i, 1), zb(i)), tp(j, wall(j, 1), zb(j)), tp(j, wall(j, -1), zb(j)), tp(i, wall(i, -1), zb(i))], [0, 0, -1])
  }
  for (const [i, s] of [[TUNNEL[0], -1], [TUNNEL[1], 1]] as const) {
    const t = tunnelTop(i), n = mul(F[i].t, s)
    for (const sg of [1, -1]) { const w = wall(i, sg), v = w - 0.1 * sg; poly(white, [tp(i, w, zb(i)), tp(i, v, zb(i)), tp(i, v, t), tp(i, w, t)], n) }
    poly(white, [tp(i, eave(i, 1), t - 0.15), tp(i, eave(i, -1), t - 0.15), tp(i, eave(i, -1), t + 0.08), tp(i, eave(i, 1), t + 0.08)], n)
  }

  // Offices beside the station, the workshop under the tunnel.
  for (const [q, h] of OFFICES) prism(white, q, 0, h, roof)
  prism(white, HOUSE, 0, 2.55, roof)
  // The store inside the south turn (way/248496460): a low gable, ridge east to west.
  const [q0, q1, q2, q3] = STORE, e0 = mixP(q0, q3, 0.5), e1 = mixP(q1, q2, 0.5)
  prism(white, [q0, q1, q2, q3], 0, 3, null)
  poly(roof, [up(q0, 3), up(q1, 3), up(e1, 4.5), up(e0, 4.5)], [0, -1, 3]); poly(roof, [up(q3, 3), up(q2, 3), up(e1, 4.5), up(e0, 4.5)], [0, 1, 3])
  poly(white, [up(q0, 3), up(q3, 3), up(e0, 4.5)], [1, 0, 0]); poly(white, [up(q1, 3), up(q2, 3), up(e1, 4.5)], [-1, 0, 0])
  if (detail) for (const [y, w] of [[1.2, 1.1], [5.2, 0.9], [9.2, 1.3]] as P2[]) {
    const x = HOUSE[0][0], pane = (o: number, g: number, p: Part) => poly(p, [[x - o, y - w / 2 - g, 1.1 - g], [x - o, y + w / 2 + g, 1.1 - g], [x - o, y + w / 2 + g, 2 + g], [x - o, y - w / 2 - g, 2 + g]], [-1, 0, 0])
    if (y < 3) pane(0.02, 0.14, red)
    pane(0.04, 0, navy)
  }

  // The Surf Avenue corner: the shop with its grey shutter, plain; the deep
  // white beam that carries on round the entrance yard; the two booths.
  prism(white, SHOP, 0, 3.5, roof)
  const S0 = SHOP[2], S1 = SHOP[3], sd = unit([S1[0] - S0[0], S1[1] - S0[1], 0]), sn: V3 = [-sd[1], sd[0], 0]
  const front = (x: number, z: number, o: number): V3 => [S0[0] + sd[0] * x + sn[0] * o, S0[1] + sd[1] * x + sn[1] * o, z]
  poly(roof, [front(1.7, 0.1, 0.05), front(9.3, 0.1, 0.05), front(9.3, 2.55, 0.05), front(1.7, 2.55, 0.05)], sn)
  if (detail) poly(roof, [front(0.3, 0.05, 0.05), front(1.25, 0.05, 0.05), front(1.25, 2.2, 0.05), front(0.3, 2.2, 0.05)], sn)
  const yard: P2[] = [[18.6, 72.9], S0, [0.4, 73.8], [-5.9, 68.3], [-5.9, 59.6]]
  for (let k = 0; k + 1 < yard.length; k++) {
    const a = yard[k], b = yard[k + 1], d = unit([b[0] - a[0], b[1] - a[1], 0])
    bar(white, [a[0] - d[0] * 0.12, a[1] - d[1] * 0.12, 3.6], [b[0] + d[0] * 0.12, b[1] + d[1] * 0.12, 3.6], [0, 0, 1], 0.75, 0.35, true)
    if (k) { const n = detail ? 2 : 1; for (let j = 1; j <= n; j++) { const q = mixP(a, b, j / n); bar(white, [...q, 0], [...q, 3.3], d, 0.3) } }
  }
  prism(red, rect(-7.3, 61, -5.2, 65.4), 0, 2.75)
  if (detail) { // the serving hatch and the sign board, plain
    prism(white, rect(-7.42, 60.9, -5.1, 65.5), 2.75, 3.25, red)
    poly(navy, [[-7.32, 62, 1.1], [-7.32, 64.6, 1.1], [-7.32, 64.6, 2.2], [-7.32, 62, 2.2]], [-1, 0, 0])
  }
  // The ticket booth, blue under a red CYCLONE board.
  const bx: P2 = [-5.6, 71.2], bd: V3 = unit([-0.75, 0.66, 0]), bs: V3 = [-bd[1], bd[0], 0]
  const booth = (r: number, o = 0): P2[] => [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([i, j]) => [bx[0] + bd[0] * r * i + bs[0] * (r + o) * j, bx[1] + bd[1] * r * i + bs[1] * (r + o) * j])
  prism(navy, booth(1.05), 0, 2.2, null)
  prism(red, booth(1.15), 2.2, 2.95, navy, true)
  if (detail) for (const s of [1, -1]) word(white, null, (u, v, w) => { const o = mul(bd, s * (1.16 + w)), r = mul(bs, s * (u - 0.86)); return [bx[0] + o[0] + r[0], bx[1] + o[1] + r[1], 2.38 + v] }, 0.22, 0.03)
}

// ------------------------------------------------------- the structure -----
/**
 * The frame's members are drawn about half as thick again as the real ones, a
 * little stylised so that they read and do not shimmer (the user's wish).
 * The steel frame: a bent every bay (two posts that run on up past the deck
 * to carry the handrail, a beam under the track), ties at common levels along
 * and across, and the riveted diagonal bracing. A lower track takes the posts
 * of the one above where they stand beside it, as on the real ride.
 */
const SPOTS: P2[] = []
for (let o = -0.6; o < 5; o += 0.2) for (const m of [0, 0.5, -0.5, 1, -1, 1.5, -1.5]) SPOTS.push([Math.abs(o) < 0.01 ? 0 : o, m])
SPOTS.sort((a, b) => Math.abs(a[0]) + 0.8 * Math.abs(a[1]) - Math.abs(b[0]) - 0.8 * Math.abs(b[1]))
function structure(p: Part, detail: boolean) {
  const free = clearOf(F, { hw: 0.9, hi: 2, w: 1.8, depth: 0.45 }), LV = detail ? 3.3 : 6.6
  const T = F.slice(TUNNEL[0], TUNNEL[1] + 1)
  const roofed = (q: V3) => (q[2] < 6 && (inside(ROOF, q[0], q[1]) || inside(BAY, q[0], q[1]) || inside(STORE, q[0], q[1]))) ||
    T.some((f, k) => k % 3 === 0 && Math.abs(dot(sub(q, f.p), f.t)) < 0.9 && Math.abs(dot(sub(q, f.p), flat(f.left))) < 2 && q[2] < tunnelTop(TUNNEL[0] + k) + 0.15 && q[2] > f.p[2] - 0.8)
  const clear = (a: V3, b: V3, own: number, r = 0.08) => {
    if (!free([a, b], r, own, 3)) return false
    const n = Math.ceil(Math.hypot(...sub(b, a)) / 0.7)
    for (let k = 0; k <= n; k++) if (roofed(add(a, mul(sub(b, a), k / n)))) return false
    return true
  }
  type Post = { x: number; y: number; top: number }
  type Bent = { i: number; z: number; d: V3; post: (Post | null)[] }
  const posts: Post[] = [], bents: Bent[] = [], lost: string[] = []
  // Bays of 3 m on the straights and 3.7 m round the turns, as photographed.
  for (let s = 58 / STEP; s < TUNNEL[1]; ) {
    const i = ring(s), f = F[i], a = flat(f.t), b = flat(F[ring(i + 8)].t)
    bents.push({ i, z: f.p[2], d: a, post: [null, null] })
    s += (dot(a, b) < 0.95 ? 3.7 : 3) * (detail ? 1 : 2.1) / STEP
  }
  const order = [...bents].sort((a, b) => b.z - a.z), W = detail ? 0.3 : 0.46
  for (const b of order) {
    if (b.z < 1.3) continue
    const f = F[b.i], l = flat(f.left), tun = inTunnel(b.i)
    for (const [k, sg] of [[0, 1], [1, -1]]) {
      const w = tun ? 1.9 : half(b.i, sg) + 0.06, edgeZ = f.p[2] + dot(f.left, [0, 0, 1]) * sg * w
      const spot = (o: number): P2 => [f.p[0] + l[0] * sg * o, f.p[1] + l[1] * sg * o]
      const under = edgeZ - (tun ? 0.75 : 0.5), rail = tun || lower(f) || w < 1.06 ? under : edgeZ + 1.12
      // A post already standing for a higher track.
      const c = spot(w), reach = lower(f) ? 2 : detail ? 1.2 : 2, across = detail ? 0.75 : 1.2
      const share = posts.find((q) => { const d: V3 = [q.x - c[0], q.y - c[1], 0]; return q.top > under && Math.abs(dot(d, b.d)) < reach && Math.abs(dot(d, l)) < across })
      let at: Post | null = share ?? null
      for (const [o, m] of SPOTS) {
        if (at) break
        const q = spot(o + w), x = q[0] + b.d[0] * m, y = q[1] + b.d[1] * m, own = !o && !m
        if (!clear([x, y, 0], [x, y, under], b.i) || (!own && !clear([x, y, under], [...c, under], b.i))) continue
        at = { x, y, top: under }
        bar(p, [x, y, 0], [x, y, own && rail > under && free([[x, y, under], [x, y, rail]], 0.08, b.i, 3) ? rail : under], b.d, W)
        posts.push(at)
      }
      if (!at) { lost.push(`${c.map((v) => v.toFixed(0)).join(',')}@${f.p[2].toFixed(0)}`); continue }
      b.post[k] = at
      const away = Math.hypot(at.x - c[0], at.y - c[1])
      if (detail && away > 0.3 && rail > under && free([[...c, under], [...c, rail]], 0.07, b.i, 3)) bar(p, [...c, under - 0.1], [...c, rail], b.d, 0.13)
    }
    // The beam under the deck, out to whatever carries it.
    const [A, B] = b.post, e = (k: number, sg: number): V3 => { const q = b.post[k], low = q && Math.hypot(q.x - f.p[0], q.y - f.p[1]) > 2.2 ? 0.6 : 0; return q ? [q.x, q.y, f.p[2] + f.left[2] * sg * 1.4 - (tun ? 0.75 : 0.5) - low] : on(f, sg * half(b.i, sg), -0.5) }
    if ((A || B) && (detail || tun)) {
      const own = (sg: number) => on(f, sg * (half(b.i, sg) - 0.03), tun ? -0.75 : -0.5), end = (k: number, sg: number) => (free([own(sg), e(k, sg)], 0.1, b.i, 3) ? e(k, sg) : own(sg))
      const line = detail && !tun ? [end(0, 1), own(1), own(-1), end(1, -1)] : [], A1 = end(0, 1), B1 = end(1, -1)
      // Between posts that stand well out a straight beam would rise through the banked deck: there it is bent to lie under it.
      const over = line.length && Array.from({ length: 21 }, (_, m) => add(A1, mul(sub(B1, A1), m / 20))).some((c) => { const v = sub(c, f.p); return Math.abs(dot(v, f.left)) < 0.95 && dot(v, f.up) > -0.4 })
      if (over) line.forEach((c, m) => { if (m && Math.hypot(...sub(c, line[m - 1])) > 0.05) bar(p, line[m - 1], c, [0, 0, 1], 0.34, 0.28) })
      else bar(p, A1, B1, [0, 0, 1], detail ? 0.34 : 0.46, detail ? 0.28 : 0.4)
    }
  }
  const done = new Set<string>(), id = (q: Post) => posts.indexOf(q)
  const once = (a: Post, b: Post, kind: string) => { const k = [id(a), id(b)].sort((x, y) => x - y).join('-') + kind; if (done.has(k)) return false; done.add(k); return true }
  const P = (q: Post, z: number): V3 => [q.x, q.y, z]
  bents.forEach((b, k) => {
    const c = bents[k + 1], [A, B] = b.post
    // Ties across the bent.
    if (A && B && A !== B) for (let z = LV; z < Math.min(A.top, B.top) - 1; z += LV) if (detail && once(A, B, `x${z}`) && clear(P(A, z), P(B, z), b.i, 0.13)) rod(p, P(A, z), P(B, z), 0.13)
    if (!c) return
    for (const s of [0, 1]) {
      const a = b.post[s], e = c.post[s]
      if (!a || !e || a === e || Math.hypot(a.x - e.x, a.y - e.y) > (detail ? 5.5 : 11)) continue
      const top = Math.min(a.top, e.top)
      for (let z = LV; z < top - 0.9; z += LV) if (once(a, e, `y${z}`) && clear(P(a, z), P(e, z), b.i, 0.14)) (detail ? rod(p, P(a, z), P(e, z), 0.14) : bar(p, P(a, z), P(e, z), [0, 0, 1], 0.42, 0.28))
      // One diagonal to a panel, turned about from bay to bay and storey to storey.
      if (!detail && top < 7) continue
      for (let z = 0, m = 0; z < top - 1.4; z += LV, m++) {
        const hi = [Math.min(z + LV, a.top), Math.min(z + LV, e.top)], q = (k + m) % 2 ? [P(a, z), P(e, hi[1])] : [P(a, hi[0]), P(e, z)]
        if (once(a, e, `d${m}`) && clear(q[0] as V3, q[1] as V3, b.i, 0.13)) rod(p, q[0] as V3, q[1] as V3, detail ? 0.12 : 0.19)
      }
    }
  })
  const bare = bents.filter((b) => b.z > 2 && !b.post[0] && !b.post[1]).map((b) => F[b.i].p.map((v) => v.toFixed(0)).join(','))
  if (bare.length) console.log('bents without any post at', bare.join(' '))
  if (lost.length) console.log('no clear footing for posts at', lost.join(' '))
  console.log(`${detail ? 'detail' : 'low'}: ${bents.length} bents, ${posts.length} posts`)

  // The flat braced trusses across the two big turns, 13.3 m up.
  const truss = (a0: P2, a1: P2, b0: P2, b1: P2, n: number, struts: [P2, P2][]) => {
    const z = 13.3, r = detail ? 0.15 : 0.26, q = (v: P2): V3 => [...v, z]
    rod(p, q(a0), q(a1), r); rod(p, q(b0), q(b1), r)
    for (let k = 0; k <= n; k++) {
      rod(p, q(mixP(a0, a1, k / n)), q(mixP(b0, b1, k / n)), r * 0.8)
      if (detail && k < n) { rod(p, q(mixP(a0, a1, k / n)), q(mixP(b0, b1, (k + 1) / n)), 0.07); rod(p, q(mixP(b0, b1, k / n)), q(mixP(a0, a1, (k + 1) / n)), 0.07) }
    }
    if (detail) for (const [u, v] of struts) rod(p, q(u), q(v), 0.09)
  }
  truss([-2, 64], [14, 62], [-2.2, 61.6], [14.4, 60], detail ? 7 : 4, [[[0.5, 63.7], [0.6, 66.9]], [[3, 63.4], [3.1, 68.4]], [[5.6, 63], [5.7, 69.1]], [[8.2, 62.7], [8.4, 69]], [[10.8, 62.4], [11.2, 67.6]]])
  truss([-13.4, -61], [3.4, -61], [-12.8, -63.4], [3, -63.4], detail ? 7 : 4, [[[-9.6, -63.4], [-10, -67.8]], [[-6.4, -63.4], [-6.4, -69.2]], [[-3.4, -63.4], [-3.2, -69]], [[-0.4, -63.4], [0, -67.8]]])
}

// ------------------------------------------------------------- signs -------
// The crest letters, traced from photo 119 (see the header): a heavy, wide
// gothic, stroke about a quarter of the height, the C's and the O round, the
// letters set well apart. Units are cap heights; paths are the centre lines.
const ST = 0.235, h = ST / 2
function glyph(c: string): Pt[][] {
  const pen = new Pen(), y1 = 1 - h
  if (c === 'C') pen.moveTo([0.83, 0.76]).cubicTo([0.7, 0.93], [0.52, 0.9], [0.45, y1 - 0.005], 3).cubicTo([0.02, 0.86], [0.02, 0.14], [0.45, h], 6).cubicTo([0.58, 0.1], [0.72, 0.09], [0.83, 0.25], 3)
  if (c === 'Y') { pen.moveTo([0.13, 1]).lineTo([0.47, 0.46]).lineTo([0.81, 1]); pen.moveTo([0.47, 0.5]).lineTo([0.47, 0]) }
  if (c === 'L') pen.moveTo([h, 1]).lineTo([h, h]).lineTo([0.74, h])
  if (c === 'O') pen.circle([0.465, 0.5], 0.465 - h, 0.5 - h, 12)
  if (c === 'N') { pen.moveTo([h, 0]).lineTo([h, 1]); pen.moveTo([0.725, 0]).lineTo([0.725, 1]); pen.moveTo([h + 0.01, 0.93]).lineTo([0.715, 0.07]) }
  if (c === 'E') { pen.moveTo([0.77, y1]).lineTo([h, y1]).lineTo([h, h]).lineTo([0.77, h]); pen.moveTo([h, 0.5]).lineTo([0.68, 0.5]) }
  return pen.paths
}
const WORD: [string, number][] = [['C', 0], ['Y', 1.18], ['C', 2.2], ['L', 3.52], ['O', 4.57], ['N', 5.89], ['E', 7.18]]
type Place = (u: number, v: number, w: number) => V3
/** Strokes; `depth` under 0.04 draws only their faces, for the low model and small signs. */
const letter = (p: Part, paths: Pt[][], width: number, depth: number, place: Place) => strokes(p, paths, { lines: [], width, depth, place, flat: depth < 0.04 })
/** CYCLONE in the crest's letters, `cap` tall, from u = 0; bulbs along the strokes when given a part for them. */
function word(p: Part, bulbs: Part | null, place: Place, cap: number, depth: number, back = p) {
  for (const [c, x] of WORD) {
    const paths = glyph(c).map((q) => q.map(([u, v]) => [(u + x) * cap, v * cap] as Pt))
    letter(p, paths, ST * cap, depth, place)
    if (bulbs) letter(back, paths, ST * cap, 0.001, (u, v, w) => place(u, v, -w)) // the letters' backs are white
    if (bulbs) for (const q of paths) for (let i = 0, d = 0.16; i + 1 < q.length; i++) {
      const L = Math.hypot(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1]), a = (t: number): Pt => [q[i][0] + ((q[i + 1][0] - q[i][0]) * t) / L, q[i][1] + ((q[i + 1][1] - q[i][1]) * t) / L]
      for (; d < L; d += 0.34) { const [u, v] = a(d), r = 0.06, z = depth + 0.02; poly(bulbs, [place(u - r, v, z), place(u, v - r, z), place(u + r, v, z), place(u, v + r, z)], sub(place(0, 0, 1), place(0, 0, 0))) }
      d -= L
    }
  }
}

// The blade's letters, from photo 99: narrow, square-shouldered, a triple
// neon tube down every stroke. Units are cap heights, 0.86 wide.
const BS = 0.27
function bladeGlyph(c: string, inset = 0): Pt[][] {
  const pen = new Pen(), b = BS / 2 + inset, w = 0.86, x0 = b, x1 = w - b, y0 = b, y1 = 1 - b, r = 0.3 - inset, k = 3
  if (c === 'C') pen.moveTo([w - 0.03, y1]).lineTo([x0 + r, y1]).quadTo([x0, y1], [x0, y1 - r], k).lineTo([x0, y0 + r]).quadTo([x0, y0], [x0 + r, y0], k).lineTo([w, y0])
  if (c === 'Y') { pen.moveTo([0.07 + inset, 1]).lineTo([w / 2, 0.46 + inset * 1.5]).lineTo([w - 0.07 - inset, 1]); pen.moveTo([w / 2 + inset, 0.5]).lineTo([w / 2 + inset, 0]) }
  if (c === 'L') pen.moveTo([x0, 1]).lineTo([x0, y0]).lineTo([w, y0])
  if (c === 'O') pen.moveTo([x0 + r, y1]).lineTo([x1 - r, y1]).quadTo([x1, y1], [x1, y1 - r], k).lineTo([x1, y0 + r]).quadTo([x1, y0], [x1 - r, y0], k).lineTo([x0 + r, y0]).quadTo([x0, y0], [x0, y0 + r], k).lineTo([x0, y1 - r]).quadTo([x0, y1], [x0 + r, y1], k)
  if (c === 'N') { pen.moveTo([x0, 0]).lineTo([x0, 1]); pen.moveTo([x1, 0]).lineTo([x1, 1]); pen.moveTo([x0, 0.94 + inset]).lineTo([x1, 0.06 + inset]) }
  if (c === 'E') { pen.moveTo([w, y1]).lineTo([x0, y1]).lineTo([x0, y0]).lineTo([w, y0]); pen.moveTo([x0, 0.5 + inset]).lineTo([w - 0.13, 0.5 + inset]) }
  return pen.paths
}
/** Upright block letters for the Luna Park board, leaning like the originals. */
function lunaGlyph(c: string): [Pt[][], number] {
  const p = new Pen(), w = 0.62, b = 0.11
  if (c === 'L') p.moveTo([b, 1]).lineTo([b, b]).lineTo([w, b])
  if (c === 'U') p.moveTo([b, 1]).lineTo([b, 0.3]).quadTo([b, b], [w / 2, b], 3).quadTo([w - b, b], [w - b, 0.3], 3).lineTo([w - b, 1])
  if (c === 'N') p.moveTo([b, 0]).lineTo([b, 0.92]).lineTo([w - b, 0.08]).lineTo([w - b, 1])
  if (c === 'A') { p.moveTo([0.05, 0]).lineTo([w / 2 + 0.02, 0.95]).lineTo([w + 0.02, 0]); p.moveTo([0.16, 0.32]).lineTo([w - 0.1, 0.32]) }
  if (c === 'P' || c === 'R') p.moveTo([b, 0]).lineTo([b, 1 - b]).lineTo([0.36, 1 - b]).quadTo([w - b + 0.03, 1 - b], [w - b + 0.03, 0.69], 3).quadTo([w - b + 0.03, 0.46], [0.36, 0.46], 3).lineTo([b, 0.46])
  if (c === 'R') p.moveTo([0.36, 0.46]).lineTo([w - 0.04, 0])
  if (c === 'K') { p.moveTo([b, 0]).lineTo([b, 1]); p.moveTo([w, 1]).lineTo([b + 0.06, 0.46]).lineTo([w + 0.03, 0]) }
  return [p.paths, c === ' ' ? 0.34 : w + 0.12]
}

const WORD_W = 7.95, CAP = 1.74
function signs(P: Parts, detail: boolean) {
  const { white, letters, yellow, navy, lamp, red, deck } = P
  // CYCLONE on the crest, both faces, standing on a plank ledge just under
  // the track. The top of the letters is 1.2 m below the rails at the crest.
  const top = F.reduce((a, b) => (b.p[2] > a.p[2] ? b : a)), along = flat(sub(near(7.3, -5, 22.6).p, near(8.7, 5.5, 22.3).p)), C: V3 = [8.05, 0.1, 0], base = top.p[2] - 1.2 - CAP
  for (const sg of [1, -1]) { // 1: west face, read looking east, so it runs south, the way the train goes
    const n: V3 = mul([along[1], -along[0], 0], sg), r = mul(along, sg)
    const q: Place = (u, v, w) => add(add(C, mul(r, u - (WORD_W * CAP) / 2)), add(mul(n, 1.75 + w), [0, 0, base + v]))
    word(letters, detail ? lamp : null, q, CAP, detail ? 0.22 : 0.02, white)
    const L = WORD_W * CAP
    if (detail) {
      bar(white, q(-0.4, -0.12, 0), q(L + 0.4, -0.12, 0), n, 0.5, 0.16, true)
      for (const v of [0.35, 1.3]) bar(white, q(-0.3, v, -0.16), q(L + 0.3, v, -0.16), n, 0.08)
      for (let k = 0; k <= 5; k++) rod(white, q(-0.2 + ((L + 0.4) * k) / 5, -0.1, -0.2), q(-0.2 + ((L + 0.4) * k) / 5, 1.5, -0.2), 0.05)
      poly(deck, [q(-0.4, -0.22, -0.1), q(L + 0.4, -0.22, -0.1), q(L + 0.4, -0.22, -1.7), q(-0.4, -0.22, -1.7)], [0, 0, -1])
    } else bar(white, q(-0.3, -0.12, -0.05), q(L + 0.3, -0.12, -0.05), n, 0.4, 0.2, true)
    // The gantry over the crest, and its LUNA PARK board.
    const g: Place = (u, v, w) => add(add(C, mul(r, u)), add(mul(n, 1.45 + w), [0, 0, top.p[2] + v]))
    for (const u of [-1.5, 1.5]) bar(white, g(u, -0.6, 0), g(u, 3.1, 0), n, detail ? 0.16 : 0.3)
    bar(white, g(-1.5, 3.05, 0), g(1.5, 3.05, 0), n, detail ? 0.14 : 0.26)
    const box = (u0: number, u1: number, v0: number, v1: number, w0: number, w1: number, p: Part) => {
      poly(p, [g(u0, v0, w1), g(u1, v0, w1), g(u1, v1, w1), g(u0, v1, w1)], n); poly(navy, [g(u0, v0, w0), g(u1, v0, w0), g(u1, v1, w0), g(u0, v1, w0)], mul(n, -1))
      for (const [u, s] of [[u0, -1], [u1, 1]]) poly(p, [g(u, v0, w0), g(u, v0, w1), g(u, v1, w1), g(u, v1, w0)], mul(r, s))
      for (const [v, s] of [[v0, -1], [v1, 1]]) poly(p, [g(u0, v, w0), g(u1, v, w0), g(u1, v, w1), g(u0, v, w1)], [0, 0, s])
    }
    box(-2.4, 2.4, 1.35, 2.35, 0.1, 0.28, detail ? red : navy)
    if (detail) {
      poly(navy, [g(-2.33, 1.42, 0.3), g(2.33, 1.42, 0.3), g(2.33, 2.28, 0.3), g(-2.33, 2.28, 0.3)], n)
      const cap = 0.56, text = 'LUNA PARK', W = [...text].reduce((s, c) => s + lunaGlyph(c)[1], 0) * cap
      let u = -W / 2 - 0.05
      for (const c of text) { const [paths, adv] = lunaGlyph(c), u0 = u; letter(white, paths.map((q) => q.map(([a, b]) => [a * cap, b * cap] as Pt)), 0.2 * cap, 0.02, (a, b, w) => g(u0 + a + b * 0.16, 1.57 + b, 0.3 + w)); u += adv * cap }
    }
  }
  if (detail) for (const s of [-1.5, 1.5]) bar(white, add(add(C, mul(along, s)), add(mul([along[1], -along[0], 0], 1.45), [0, 0, top.p[2] + 3.05])), add(add(C, mul(along, s)), add(mul([along[1], -along[0], 0], -1.45), [0, 0, top.p[2] + 3.05])), [0, 0, 1], 0.12)

  // The blade on Surf Avenue: yellow, rounded at the outer corners, navy
  // edges and letters, one word down each face.
  const X = 8.1, Y0 = 72.25, Y1 = 74.25, Z0 = 5.35, Z1 = 15.45, T = 0.24, R = 0.38
  const outline: P2[] = [[Y0, Z0]]
  for (const [cy, cz, a0] of [[Y1 - R, Z0 + R, -90], [Y1 - R, Z1 - R, 0]]) for (let k = 0; k <= (detail ? 4 : 2); k++) { const a = ((a0 + (90 * k) / (detail ? 4 : 2)) * Math.PI) / 180; outline.push([cy + R * Math.cos(a), cz + R * Math.sin(a)]) }
  outline.push([Y0, Z1])
  outline.forEach((a, i) => { const b = outline[(i + 1) % outline.length]; poly(navy, [[X - T, ...a], [X - T, ...b], [X + T, ...b], [X + T, ...a]], [0, b[1] - a[1], a[0] - b[0]]) })
  const cap = 0.98, pitch = 1.285, wide = 0.86 * 1.55
  for (const sg of [1, -1]) {
    poly(yellow, outline.map(([y, z]) => [X + sg * T, y, z] as V3), [sg, 0, 0])
    const at = (c: number): Place => (u, v, w) => [X + sg * (T + 0.01 + w), (Y0 + Y1) / 2 + sg * (u * 1.55 - wide / 2), Z1 - 1.95 - c * pitch + v]
    ;[...'CYCLONE'].forEach((c, k) => {
      const put = at(k)
      letter(navy, bladeGlyph(c).map((q) => q.map(([a, b]) => [a * cap, b * cap] as Pt)), BS * cap, 0.02, put)
      // The tubes: lit at night, bare glass lines on the navy by day.
      const lit = (inset: number, w: number, p: Part, o: number) => letter(p, bladeGlyph(c, inset).map((q) => q.map(([a, b]) => [a * cap, b * cap] as Pt)), w, 0.02, (u, v, z) => put(u, v, z + o))
      if (detail) { for (const i of [-0.065, 0.065]) lit(i, 0.026, white, 0.015); lit(0, 0.17, lamp, 0.03) }
    })
    // The gilt spiral at the head: a ring and a dot.
    if (detail) { const pen = new Pen().circle([0, 0], 0.37, 0.37, 14).circle([0, 0], 0.21, 0.21, 10).circle([0, 0], 0.05, 0.05, 6); letter(white, pen.paths, 0.06, 0.02, (u, v, w) => [X + sg * (T + 0.01 + w), (Y0 + Y1) / 2 + sg * u, Z1 - 0.47 + v]) }
  }
  // Its foot beam and stays back to the frame.
  bar(white, [X, 70.9, 5.15], [X, 74.4, 5.15], [0, 0, 1], 0.36, 0.3, true)
  if (detail) for (const z of [7.6, 10.4, 13.2, 15.2]) rod(white, [X, 71.6, z], [X, Y0, z], 0.07)
}

// -------------------------------------------------------------- build -----
const COLOURS = {
  deck: finish('cyclone-deck', 0x72655a), red: finish('cyclone-red', 0xb94a42), white: PALETTE.trim, roof: PALETTE.roof,
  letters: finish('neon-cyclone-red', 0xc8372f), yellow: finish('cyclone-yellow', 0xd0b838), navy: finish('cyclone-navy', 0x34426f), lamp: finish('lamp-cyclone', 0xffe9cc),
}
/**
 * The train: three red cars of four padded benches, each for two, a yellow line
 * along the sill; the first with a rounded red front. x forward, y left, z up
 * from the rails.
 */
function trainCars(): CarParts[] {
  const seat = finish('cyclone-seat', 0x8f3a3d)
  const make = (nose: boolean): CarParts => {
    const red = new Part(), dark = new Part(), pad = new Part(), yellow = new Part(), W = 0.66
    const box = (p: Part, x: number, y: number, z: number, a: number, b: number, h: number, skip = '', lean = 0) => {
      const faces: [string, V3, V3[]][] = [], c = (i: number, j: number, k: number): V3 => [x + i * a + k * lean, y + j * b, z + k * h]
      for (const k of [1, -1]) faces.push([k > 0 ? 'F' : 'R', [k, 0, 0], [c(k, 1, 1), c(k, -1, 1), c(k, -1, -1), c(k, 1, -1)]], [k > 0 ? 'L' : 'S', [0, k, 0], [c(1, k, 1), c(-1, k, 1), c(-1, k, -1), c(1, k, -1)]], [k > 0 ? 'T' : 'B', [0, 0, k], [c(1, 1, k), c(-1, 1, k), c(-1, -1, k), c(1, -1, k)]])
      for (const [n, o, q] of faces) if (!skip.includes(n)) poly(p, q, o)
    }
    box(dark, 0, 0, 0.26, 1.68, W - 0.04, 0.09)
    for (const s of [1, -1]) {
      box(red, 0, s * W, 0.44, 1.68, 0.04, 0.2, 'B'); box(yellow, 0, s * (W + 0.045), 0.6, 1.66, 0.012, 0.03, s > 0 ? 'S' : 'L')
      for (const x of [1.15, -1.15]) box(dark, x, s * (GAUGE / 2 + 0.02), 0.09, 0.2, 0.06, 0.12, 'TB')
    }
    for (const x of [0.98, 0.15, -0.68, -1.5]) {
      box(pad, x + 0.24, 0, 0.56, 0.22, W - 0.05, 0.08, 'BLSR')
      box(pad, x - 0.05, 0, 0.86, 0.07, W + 0.02, 0.36, 'B', -0.06)
      // The bolsters that wrap round the riders.
      for (const s of [1, -1]) box(pad, x + 0.13, s * (W - 0.03), 0.92, 0.14, 0.06, 0.2, 'BR')
    }
    // The front: a panel leaning back, bowed forward on the first car.
    const f = nose ? 0.2 : 0.06, z0 = 0.2, z1 = 0.95, R = [-1, -0.5, 0, 0.5, 1].map((u) => ({ y: u * (W + 0.03), x: 1.68 + f * (1 - u * u) }))
    R.slice(1).forEach((b, i) => {
      const a = R[i], o: V3 = [1, (a.y + b.y) * 0.5, 0.1]
      poly(red, [[a.x, a.y, z0], [b.x, b.y, z0], [b.x - 0.08, b.y, z1], [a.x - 0.08, a.y, z1]], o, true)
    })
    poly(red, [...R.map((q): V3 => [q.x - 0.08, q.y, z1]), [1.5, W + 0.03, z1 - 0.05], [1.5, -W - 0.03, z1 - 0.05]], [0, 0, 1])
    return [{ part: red, material: COLOURS.red }, { part: dark, material: COLOURS.deck }, { part: pad, material: seat }, { part: yellow, material: COLOURS.yellow }]
  }
  const first = make(true), rest = make(false)
  return Array.from({ length: 3 }, (_, i) => (i ? rest : first))
}
const LOW = 0.65 // from the map's terrain (tools/terrain.ts check)
async function build(file: string, detail: boolean, tris: number, bytes: number) {
  const P = Object.fromEntries(Object.keys(COLOURS).map((k) => [k, new Part()])) as Parts
  if (detail) fineTrack(P)
  else broadTrack(P)
  structure(P.white, detail)
  buildings(P, detail)
  signs(P, detail)
  const parts = (Object.keys(COLOURS) as (keyof Parts)[]).map((k) => ({ part: P[k], material: k === 'white' ? { ...COLOURS[k], floodlight: ([, , z]: V3) => 0.3 - 0.15 * Math.min(1, z / 24) } : COLOURS[k] }))
  // Nothing under the street. The ground inside the ride lies up to LOW under
  // it, so everything is raised by that much and what stood on it runs down to y = 0.
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = part.pos[i] === 0 ? 0 : Math.max(0, part.pos[i] + LOW)
  const crest = F.reduce((m, f, i) => (f.p[2] > F[m].p[2] ? i : m), 0)
  const run = detail ? train(F, trainCars(), { start: 0, lift: 34, crest: F[crest].s, brake: F[TUNNEL[0]].s, creep: 3, chain: 2.7, losses: [LOSS, 0], dwell: 10 }, { pitch: 3.6, base: 2.3, off: 0.05, twist: 1.5, raise: LOW }) : undefined
  if (run) console.log(run.report)
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0) + (run?.nodes ?? []).reduce((s, q) => s + q.parts.reduce((k, c) => k + c.part.triangles, 0), 0)
  console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  const glb = writeGlb('Coney Island Cyclone', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, crest: +(Math.max(...F.map((f) => f.p[2])) + LOW).toFixed(1), trackLength: Math.round(N * STEP),
  }, run)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; anchor ${ANCHOR.join(', ')}`)
  if (triangles > tris || glb.length > bytes) throw new Error(`${file}: over budget`)
  await Bun.write(out, glb)
}

/** Head lost per metre of track. */
const LOSS = 0.016
/** Energy and smoothness, as coaster-kit.ts checks them. */
function check() {
  const crest = F.reduce((m, f, i) => (f.p[2] > F[m].p[2] ? i : m), 0)
  let slow = Infinity, at = '', fast = 0, drops = 0, steep = 0, bend = 0, roll = 0
  let hi = F[crest].p[2], falling = true
  for (let k = 0; crest + k < TUNNEL[0]; k++) {
    const f = F[crest + k], head = F[crest].p[2] + 0.4 - LOSS * k * STEP - f.p[2], v = Math.sqrt(Math.max(0, 19.62 * head))
    if (k > 20 && v < slow) { slow = v; at = f.p.map((c) => c.toFixed(0)).join(', ') }
    fast = Math.max(fast, v)
    if (falling) { if (f.p[2] > hi + 1) { falling = false; hi = f.p[2]; drops++ } else hi = Math.min(hi, f.p[2]) }
    else if (f.p[2] < hi - 1) { falling = true; hi = f.p[2] } else hi = Math.max(hi, f.p[2])
    if (process.env.REPORT && k % 40 === 0) console.log(`s ${f.s} at ${f.p.map((c) => c.toFixed(1)).join(', ')}  ${(v * 3.6).toFixed(0)} km/h`)
  }
  F.forEach((f, i) => {
    const g = F[ring(i + 2)]
    steep = Math.max(steep, -Math.asin(f.t[2])); bend = Math.max(bend, Math.acos(Math.min(1, dot(f.t, g.t)))); roll = Math.max(roll, Math.abs(Math.asin(f.left[2]) - Math.asin(g.left[2])))
  })
  const deg = (a: number) => ((a * 180) / Math.PI).toFixed(1)
  console.log(`track ${(N * STEP).toFixed(0)} m, crest ${F[crest].p[2].toFixed(1)} m, steepest ${deg(steep)}°, top speed ${(fast * 3.6).toFixed(0)} km/h, slowest ${(slow * 3.6).toFixed(0)} km/h at ${at}, ${drops} drops; bends ${deg(bend)}° and rolls ${deg(roll)}° per m at most`)
  if (slow < 3) throw new Error('the train would stall')
}
check()
await build('coney-island-cyclone.glb', false, 6500, 250_000)
await build('coney-island-cyclone.detail.glb', true, 40_000, 1_500_000)
