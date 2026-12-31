/**
 * Giant Dipper, Belmont Park, Mission Beach, San Diego: procedural, CC0-1.0.
 * bun generators/sd-giant-dipper.ts
 * Writes models/sd-giant-dipper.glb and models/sd-giant-dipper.detail.glb.
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * catalog's anchor, unchanged from the first model.
 *
 * What it is: a wooden twister by Frank Prior and Frederick Church, opened on
 * 4 July 1925, restored in 1989-90; a National Historic Landmark. Two laps of
 * a dumbbell plan, a dark tunnel before the lift, covered brakes, and a striped,
 * hipped station. It stands under its own name and layout today.
 *
 * MEASURED, lidar: USGS 3DEP CA_SanDiegoCo_D24 (public domain, flown 17 November
 * 2024, 16 returns a square metre, everything off the ground in class 1). The
 * track's centre, height and bank come from fitting its section (deck between
 * two rows of posts) to the returns every metre; the spacing of the bents; the
 * raking legs; the station, brake, tunnel and engine house roofs; the gap in the
 * trestle over the park's east path. The lidar lies 1.4 m east and 1.0 m south of the OSM trace (0.3 m rms),
 * and the USGS NAIP aerial says the same to 0.3 m, so the data is shifted back (SHIFT).
 *
 * The ride in order, rails over the ground: the lift south, 21.7; a right turn
 * and the first drop, 37 degrees, to 3.1; west side hill 17; a long level 7.8
 * past the station; a dip to 3; north turn 14.8; hill 11.3; a dip to 1.6 beside
 * the station; hill 10.9; south outer turn 10.5; low under the lift, 1; hill 8.9
 * over the east path; hill 8.1; a dip to 0.6; north outer turn 6.7; a last rise into the
 * covered brakes, 4.9; station 1.6; a trench, the tunnel, and the lift again.
 * PUBLISHED: 2,600 ft (792 m), 73 ft (22.3 m), 55 mph (RCDB 203); 75 ft, 60 ft
 * drop, 2,800 ft, 48 mph, 40 degrees (Wikipedia). The model has 788 m, 21.7 m,
 * a drop of 18.6 m (61 ft) and 68 km/h (42 mph) from the energy it has.
 *
 * WRONG in the first model: the first drop ran down to 2 m and the later hills
 * were up to 5 m out; the tunnel left out its turn under the track; the station was
 * a flat box; there was no gap over the path and no sign.
 *
 * ESTIMATED: the track where other track, a roof or the tunnel hides it: under the lift,
 * the dip by the station, the north-west corner before the brakes, inside the
 * brakes, the station and the tunnel (its plan from the tunnel's own roof). The
 * trench floor is 0.5 m below the ground outside; the rails are drawn just above ground,
 * since the map's ground has no trench. Heights of the platform; the two signs' sizes.
 * SIMPLIFIED: timber is drawn about half as thick again as it is, so that it reads as beams
 * (the user's wish); about every second ledger, one diagonal to every second panel.
 * Left out: flags, fences, planting, the workshops inside the two loops.
 *
 * The close-up model moves (STYLE.md, "Animation"): one train, six cars of two rows of two by
 * Morgan, runs the measured track in a loop of about 2 min, empty, at the speed the energy
 * check gives; tunnel, lift, station and brakes are paced by estimate. Frame 0 has it standing in the
 * station. Red shells with gold panels and black pads are from photos 34 (2024), T1 and T2; until
 * about 2018 the cars were white and teal. BELMONT PARK on the first car's black front is left out.
 *
 * COLOURS: from the 2023 and 2024 photos. The track is dark red with black rails, ties and
 * caps, the handrails white; until about 2018 they were coral and teal.
 *
 * SIGNS (beyond STYLE.md "Famous signs", as the coaster rework asks): BELMONT
 * PARK over the east path, new since 2018, from F1; the older BELMONT PARK
 * board on the street corner from F2; the GIANT DIPPER board by the station ramp from
 * F3. ATHLETIC CLUB on the corner board, half its letters gone, is left out, and
 * PARK, really lilac, is red. The Giant Dipper board's exact spot is estimated.
 *
 * NIGHT: strings of warm bulbs between the masts of the first lap; the corner sign's bulbs and
 * lit red letters (2014); bulbs under the station roof. The trestle is lit from
 * below in blue and violet (2023); the map can only wash it in white. No night
 * photo shows the east sign, so it is unlit.
 *
 * Photos (Wikimedia Commons, then Flickr; the numbers are this work's own):
 *   01 "Belmont Park at Night.jpg", 06, 09, 10, 11, 15, 16 "Giant Dipper Roller Coaster-10", "-3", "-4", "-5", "-9" and ".jpg", Visitor7, 2014, CC BY-SA 3.0
 *   28, 30 "Mission Beach, San Diego, CA 92109, USA - panoramio (21).jpg", "... (24).jpg", Roman Eugeniusz, CC BY-SA 3.0
 *   34 "Mission-Beach-Roller-Coaster.jpg", Rsamples, 2024, CC BY-SA 4.0
 *   V  "Giant Dipper (San Diego) 2019.webm", Sebastian Wallroth, 2019, public domain
 *   F1, F2, F3 "Belmont Park", flickr.com/photos/rollercoasterphilosophy/52792240550, 52791292792, 52792296708, Jeremy Thompson, 2023, CC BY 2.0
 *   F4, F5 the same, 52883004025, 52883057243 (night), Jeremy Thompson, 2023, CC BY 2.0
 *   T1, T2 "Belmont Park", flickr.com/photos/rollercoasterphilosophy/52792295158, 52791289452, Jeremy Thompson, 2023, CC BY 2.0
 *   F6 "Belmont Park - Mission Beach", flickr.com/photos/chrisinphilly5448/44668430804, chrisinphilly5448, 2018, CC BY-SA 2.0
 */
import type { TrackFrame } from './coaster-kit'
import { shell } from './carowinds-vortex'
import { train, type CarParts } from './coaster-train'
import { add, clearOf, dot, mul, poly, slab, unit, type P2 } from './heidepark-krake'
import { Pen, strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** The catalog's anchor is unchanged. The data below is in the lidar's frame, whose anchor lies this much east and north of the map's (see the header). */
const SHIFT: P2 = [1.4, -1]
/** NAVD88 height of the model's y = 0, and of the ground round the ride. */
const DATUM = 2.1
const GROUND = 2.45
const Z = (navd: number) => navd - DATUM
const M = (x: number, y: number, navd: number): V3 => [x - SHIFT[0], y - SHIFT[1], navd - DATUM]
const G0 = Z(GROUND)

// The rail tops every 4 m from the foot of the lift, in the direction of travel: x, y, height (NAVD88), bank in degrees (left rail up is positive).
const ROWS = [
  -0.48,-1.33,5.66,-0, -0.35,-5.09,7.03,-0, -0.23,-8.84,8.41,-0, -0.03,-12.59,9.79,-0, 0.23,-16.34,11.15,-0, 0.41,-20.09,12.53,-0, 0.51,-23.83,13.94,-0,
  0.65,-27.6,15.29,-0, 0.84,-31.35,16.66,-0, 0.97,-35.1,18.04,-0, 1.22,-38.84,19.43,-0, 1.4,-42.59,20.81,0, 1.58,-46.34,22.19,0, 1.76,-50.12,23.47,0.1,
  1.86,-54.03,24.1,2.2, 1.87,-57.94,23.51,7.4, 1.73,-61.54,21.87,8.1, 1.57,-64.91,19.73,3.7, 0.76,-68.12,17.57,0.7, -1.18,-70.82,15.45,0, -4.08,-72.4,13.37,0,
  -7.39,-72.53,11.23,0, -10.56,-71.44,9.18,0, -12.97,-68.95,7.43,0.2, -13.9,-65.38,6.17,2.9, -13.89,-61.48,5.53,8.8, -12.83,-57.7,5.75,11.7, -11.33,-54.18,6.83,10.5,
  -9.77,-50.84,8.38,3.4, -8.22,-47.61,10.14,-8.4, -6.57,-44.54,12.1,-18.2, -4.94,-41.5,14.13,-23, -3.56,-38.34,16.14,-23.6, -2.58,-34.89,17.89,-20.6, -2.03,-31.14,19.09,-11.9,
  -1.92,-27.2,19.58,-3, -2.02,-23.23,19.3,-0.2, -2.14,-19.36,18.34,0.5, -2.25,-15.73,16.7,4.3, -2.41,-12.37,14.56,11.1, -2.56,-8.99,12.44,17, -2.83,-5.25,11.16,21.8,
  -2.86,-1.31,10.6,22.4, -2.29,2.62,10.3,16.3, -1.03,6.4,10.16,9.7, 0.7,10,10.11,8.1, 2.6,13.5,9.83,7.9, 4.52,16.95,9.2,6.1, 6.26,20.4,8.17,1.3,
  7.98,23.82,7.02,-1.1, 9.79,27.22,5.99,-0.3, 11.5,30.76,5.48,-0, 13.18,34.34,5.91,-0.6, 14.98,37.66,7.13,-5.6, 16.72,40.63,9.14,-15.9, 18.22,43.53,11.44,-22.6,
  19.6,46.55,13.67,-23.7, 20.7,49.88,15.55,-22.5, 21.15,53.6,16.81,-20.6, 20.63,57.48,17.27,-19.9, 18.96,61,17.02,-18.1, 16.17,63.44,15.85,-10.6, 12.9,64.51,13.95,-2.6,
  9.68,64.44,11.66,-0.6, 6.73,63.23,9.32,-3.1, 4.16,60.97,7.37,-6.8, 2.65,57.64,6.06,-7.9, 2.33,53.75,5.62,-8, 2.96,49.87,6.03,-7.3, 4.05,46.2,7.15,-2.2,
  5.34,42.74,8.68,7.9, 6.56,39.36,10.43,16, 7.26,35.83,12.11,19.4, 7.26,32.04,13.28,19.9, 6.5,28.18,13.8,18.9, 5.18,24.42,13.72,16.6, 3.57,20.86,12.97,13.1,
  1.7,17.54,11.8,6.2, -0.23,14.38,10.34,1.1, -1.87,11.33,8.37,0, -3.08,8.35,6.04,-0, -4.1,4.9,4.5,-0, -4.92,1.05,4.01,0, -5.38,-2.83,4.5,-0,
  -5.57,-6.44,6.15,-0, -5.63,-9.9,8.14,0, -5.36,-13.31,10.2,-0.2, -4.85,-16.74,12.12,1.2, -4.57,-20.55,13.19,5.8, -4.45,-24.51,13.28,11.2, -4.42,-28.39,12.49,13,
  -4.75,-31.96,10.8,9.8, -5.39,-35.22,8.59,6.4, -6.31,-38.43,6.43,0.6, -8.02,-41.72,5.05,-5.7, -10.02,-45.06,4.33,-7.8, -11.93,-48.54,4.52,-8.1, -13.63,-52.04,5.32,-9.6,
  -15.26,-55.37,6.81,-15.7, -16.42,-58.93,8.14,-24, -16.99,-62.57,9.58,-26.7, -16.91,-66.15,11.3,-23.6, -15.79,-69.72,12.49,-20.6, -13.47,-72.85,12.93,-20.3, -10.19,-74.91,12.48,-21.6,
  -6.58,-75.72,11.2,-20.1, -3.15,-75.2,9.34,-12.8, -0.15,-73.6,7.28,-6.1, 2.29,-71.09,5.5,-4.4, 3.68,-67.49,4.62,-4.5, 4.42,-63.57,4.13,-2.9, 4.49,-59.55,3.82,-0.6,
  4.48,-55.58,3.68,0.1, 4.46,-51.58,3.58,-0, 4.32,-47.57,3.49,-0, 4.13,-43.56,3.47,0, 3.88,-39.57,3.75,-0, 3.57,-35.78,4.68,0, 3.55,-32.16,6.27,-0,
  3.2,-28.58,8.04,-0, 2.91,-24.91,9.57,-0, 2.77,-21.12,10.81,-0, 2.63,-17.19,11.37,0, 2.4,-13.22,11.12,0.1, 2.26,-9.36,10.17,1.6, 2.16,-5.64,8.71,6,
  2,-1.88,7.37,10.5, 2.14,2.02,6.71,11.9, 2.72,5.91,7.16,12, 3.78,9.56,8.34,11.4, 5.17,13.06,9.67,8.5, 6.91,16.55,10.48,3.9, 8.73,20.08,10.51,0.8,
  10.57,23.54,9.82,0, 12.24,26.86,8.37,0, 13.87,29.95,6.44,-0, 15.51,33,4.46,-0.1, 17.31,36.3,3.21,-1.4, 19.24,39.76,3.09,-5.7, 21,43.25,3.88,-10.9,
  22.45,46.6,5.5,-15.9, 23.49,49.97,7.37,-19.2, 23.96,53.7,8.7,-20, 23.64,57.59,9.18,-20.2, 22.26,61.26,8.77,-21.7, 20.02,64.46,8.09,-22.4, 17.27,67.19,7.43,-18.9,
  13.65,68.34,6.77,-16.3, 9.75,68,6.22,-14.9, 6.08,66.67,5.52,-13.1, 2.91,64.48,4.6,-10.5, 0.49,61.44,3.97,-7.2, -0.67,57.78,4.31,-3.5, -0.42,54.09,5.68,-0.6,
  0.37,50.41,6.92,0, 1.5,46.62,7.32,0, 2.76,42.83,7.18,-0, 4.07,39.07,6.89,-0, 4.64,35.16,6.51,0, 4.12,31.26,6.11,-0, 2.56,27.63,5.71,-0,
  0.46,24.25,5.3,-0, -1.85,21.02,4.87,0, -4.36,17.93,4.5,-0, -7.04,14.97,4.22,-0, -9.78,12.06,4.06,0, -12.49,9.12,4.01,0, -15.19,6.17,4,-0,
  -17.92,3.26,3.82,0, -20.15,0.02,3.52,0, -20.58,-3.72,3.29,0, -18.46,-6.81,3.16,0, -14.85,-8.19,3.15,0, -10.87,-8.46,3.15,-0, -6.88,-8.26,3.15,0,
  -3,-7.46,3.15,-0, 0.17,-5.29,3.15,0, 1.69,-1.74,3.15,-0, 2.14,2.22,3.15,0, 2.75,6.17,3.15,-0, 3.77,10.03,3.15,0, 5.12,13.8,3.15,-0,
  6.74,17.45,3.15,-0, 8.57,21.01,3.15,0, 10.35,24.59,3.15,-0, 11.46,28.38,3.15,-0, 10.89,32.16,3.15,-0, 8.18,34.77,3.15,0, 4.39,35.34,3.15,-0,
  0.85,33.84,3.15,0, -1.33,30.69,3.15,-0, -1.88,26.79,3.15,0, -1.75,22.8,3.15,0, -1.53,18.8,3.16,-0, -1.29,14.81,3.16,-0, -0.99,10.82,3.14,0,
  -0.74,6.85,3.42,0, -0.58,2.95,4.29,-0, -0.5,-0.86,5.49,-0,
]
const STEP = 0.5

/** The closed cubic spline through `v` at parameters `t` (period `T`): smooth to the second derivative, so the track has no kinks. */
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
function trackFrames(): TrackFrame[] {
  const K = Array.from({ length: ROWS.length / 4 }, (_, i) => [...M(ROWS[i * 4], ROWS[i * 4 + 1], ROWS[i * 4 + 2]), (ROWS[i * 4 + 3] * Math.PI) / 180])
  const t = [0]
  K.forEach((p, i) => { const q = K[(i + 1) % K.length]; t.push(t[i] + Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])) })
  const T = t.pop()!, curve = [0, 1, 2, 3].map((c) => spline(t, K.map((p) => p[c]), T)), D = 6400
  const dense = Array.from({ length: D }, (_, i) => curve.map((f) => f((i / D) * T))), S = [0]
  dense.forEach((p, i) => { const q = dense[(i + 1) % D]; S.push(S[i] + Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])) })
  const N = Math.round(S[D] / STEP), pts: number[][] = []
  for (let k = 0, i = 0; k < N; k++) {
    const s = (k / N) * S[D]
    while (S[i + 1] < s) i++
    const u = (s - S[i]) / (S[i + 1] - S[i])
    pts.push(dense[i].map((v, c) => v + (dense[(i + 1) % D][c] - v) * u))
  }
  const P = (i: number) => pts[(i + N) % N].slice(0, 3) as V3
  return pts.map((p, i) => {
    const t = unit(sub(P(i + 1), P(i - 1))), up0 = unit(sub([0, 0, 1], mul(t, t[2]))), left0 = cross(up0, t), c = Math.cos(p[3]), s = Math.sin(p[3])
    return { p: P(i), t, left: add(mul(left0, c), mul(up0, s)), up: sub(mul(up0, c), mul(left0, s)), s: i * STEP }
  })
}
const F = trackFrames(), N = F.length
const wrap = (i: number) => ((Math.round(i) % N) + N) % N
/** The frame `s` metres from the foot of the lift. */
const fr = (s: number) => wrap(s / STEP)
const on = (i: number, l: number, u: number): V3 => add(F[i].p, add(mul(F[i].left, l), mul(F[i].up, u)))
const level = F.map((f): V3 => unit([f.left[0], f.left[1], 0]))
/** A point `l` m to the left of frame i, level, at height z over the datum. */
const beside = (i: number, l: number, z: number): V3 => [F[i].p[0] + level[i][0] * l, F[i].p[1] + level[i][1] * l, z]

/** Where things begin and end, metres from the foot of the lift. */
const LIFT: P2 = [1, 54], COVER: P2 = [614, 650], STATION: P2 = [650, 673], TUNNEL: P2 = [694.5, 777]
const within = (s: number, [a, b]: P2) => s >= a && s <= b
const indoors = (s: number) => within(s, TUNNEL)
/** Track carried by the trestle, from the lift to the covered brakes. */
const trestle = (s: number) => s > 1.5 && s < COVER[0] - 2

// ------------------------------------------------------------- shapes ------
type Corner = { o: V3; n: V3 }
function prismBar(p: Part, a: V3, b: V3, c: Corner[]) {
  for (let k = 0; k < c.length; k++) {
    const x = c[k], y = c[(k + 1) % c.length], A = add(a, x.o), B = add(a, y.o), C = add(b, y.o), D = add(b, x.o)
    p.tri(A, B, C, undefined, undefined, undefined, [x.n, y.n, y.n]); p.tri(A, C, D, undefined, undefined, undefined, [x.n, y.n, x.n])
  }
}
/** A square beam, `w` across `side`, `h` the other way, its edges shaded soft. */
function beam(p: Part, a: V3, b: V3, side: V3, w: number, h = w, ends = false) {
  const ax = unit(sub(b, a)), u = unit(sub(side, mul(ax, dot(side, ax)))), v = cross(ax, u)
  const c = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => ({ o: add(mul(u, (i * w) / 2), mul(v, (j * h) / 2)), n: unit(add(mul(u, i), mul(v, j))) }))
  prismBar(p, a, b, c)
  if (ends) for (const [q, s] of [[a, -1], [b, 1]] as const) poly(p, c.map((k) => add(q, k.o)), mul(ax, s))
}
/** A three-sided beam, for thin timber and for all timber in the low model. */
function rod(p: Part, a: V3, b: V3, w: number) {
  const ax = unit(sub(b, a)), u = unit(cross(ax, Math.abs(ax[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), v = cross(ax, u)
  prismBar(p, a, b, [0, 1, 2].map((k) => { const g = (k * 2 * Math.PI) / 3 + Math.PI / 6, n = add(mul(u, Math.cos(g)), mul(v, Math.sin(g))); return { o: mul(n, w * 0.58), n } }))
}
/** A box on a plan ring, with a flat or sloping top. */
function box(p: Part, ring: P2[], z0: number, z1: number | number[], top: Part | null = p, under = false) {
  const zt = (i: number) => (typeof z1 === 'number' ? z1 : z1[i]), area = ring.reduce((s, q, i) => { const r = ring[(i + 1) % ring.length]; return s + q[0] * r[1] - r[0] * q[1] }, 0)
  ring.forEach((a, i) => { const j = (i + 1) % ring.length, b = ring[j]; poly(p, [[...a, z0], [...b, z0], [...b, zt(j)], [...a, zt(i)]], mul([b[1] - a[1], a[0] - b[0], 0], Math.sign(area))) })
  if (top) poly(top, ring.map((q, i) => [...q, zt(i)] as V3), [0, 0, 1])
  if (under) poly(p, ring.map((q) => [...q, z0] as V3), [0, 0, -1])
}
/** Frames where the track has turned, pitched or rolled by `deg`, or run `far` m, from s = a to b. */
function sections(deg: number, far: number, a: number, b: number) {
  const i0 = Math.round(a / STEP), i1 = Math.round(b / STEP), out = [i0], c = Math.cos((deg * Math.PI) / 180)
  for (let i = i0 + 1; i < i1; i++) { const k = out[out.length - 1], f = F[wrap(k)], g = F[wrap(i)]; if ((i - k) * STEP >= far || dot(f.t, g.t) < c || dot(f.up, g.up) < c) out.push(i) }
  return [...out, i1].map(wrap)
}
/** Sweeps section edges along the track, each into its own part; the section runs left over the top to the right and back underneath. */
function sweep(keep: number[], ring: (i: number) => P2[], parts: (Part | null)[], place: (i: number, q: P2) => V3 = (i, q) => on(i, ...q)) {
  for (let k = 0; k + 1 < keep.length; k++) {
    const i = keep[k], j = keep[k + 1], a = ring(i), b = ring(j)
    parts.forEach((p, e) => {
      if (!p) return
      const g = (e + 1) % a.length
      const nrm = (m: number, q: P2[]) => { const w = sub(place(m, q[g]), place(m, q[e])); return unit(cross(w, F[m].t)) }
      const [A, B, C, D] = [place(i, a[e]), place(i, a[g]), place(j, b[g]), place(j, b[e])], n = nrm(i, a), m = nrm(j, b)
      p.tri(A, B, C, undefined, undefined, undefined, [n, n, m]); p.tri(A, C, D, undefined, undefined, undefined, [n, m, m])
    })
  }
}

type Key = 'white' | 'black' | 'red' | 'navy' | 'neon' | 'lamp' | 'teal' | 'wood' | 'grey'
type Parts = Record<Key, Part>

// ----------------------------------------------------------- the track -----
const POST = 1.42 // centre line to post
/** Centre line to post on each side: neighbouring tracks share the posts between them, so where they run closer the posts stand midway. */
const [HALF_L, HALF_R] = [1, -1].map((sg) => {
  const raw = F.map((f, i) => {
    let w = POST
    for (let j = 0; j < N; j += 2) {
      if (Math.min(Math.abs(i - j), N - Math.abs(i - j)) < 40 || !trestle(j * STEP)) continue
      const d = sub(F[j].p, f.p), l = dot(d, level[i]) * sg
      if (l > 1.9 && l < 2 * POST && Math.abs(d[0] * -level[i][1] + d[1] * level[i][0]) < 1) w = Math.min(w, l / 2)
    }
    return w
  })
  return raw.map((_, i) => { let s = 0; for (let k = -6; k <= 6; k++) s += raw[wrap(i + k)]; return s / 13 })
})
const half = (i: number, sg: number) => (sg > 0 ? HALF_L : HALF_R)[i]
const edge = (i: number, sg: number) => sg * (half(i, sg) - 0.18)
function track(P: Parts, fine: boolean) {
  const { black: k, red: r, white: w } = P
  // The open round, from the tunnel's mouth to where it goes in.
  const keep = sections(fine ? 7 : 12, fine ? 5 : 9, TUNNEL[1] - 1 - N * STEP, TUNNEL[0] + 1)
  if (fine) {
    // Thinner boards where the brakes cross the tunnel: the train below just passes under them.
    const deep = (i: number) => (within(i * STEP, [638, 652]) ? 0.34 : 0.48)
    // Black laminated rails on black ties, with red boards outside them, red sides and a red underside.
    sweep(keep, (i) => [[edge(i, 1), -0.08], [0.7, -0.08], [0.7, 0], [0.38, 0], [0.38, -0.2], [-0.38, -0.2], [-0.38, 0], [-0.7, 0], [-0.7, -0.08], [edge(i, -1), -0.08], [edge(i, -1), -deep(i)], [-0.36, -deep(i)], [0.36, -deep(i)], [edge(i, 1), -deep(i)]],
      [r, k, k, k, r, k, k, k, r, r, r, k, r, r])
    for (let i = 0; i < N; i += 3) if (!indoors(i * STEP) && !(within(i * STEP, [COVER[0] + 3, STATION[1] - 2]))) {
      const c = (l: number, d: number) => add(on(i, l, -0.17), mul(F[i].t, d))
      poly(k, [c(-0.38, -0.17), c(0.38, -0.17), c(0.38, 0.17), c(-0.38, 0.17)], F[i].up)
    }
    // Handrails: a flat white board on the posts, level across.
    for (const sg of [1, -1]) sweep(sections(8, 6, 3, COVER[0]), (i) => { const a = sg * (half(i, sg) - 0.14), b = sg * (half(i, sg) + 0.12); return sg > 0 ? [[b, 1.02], [a, 1.02], [b, 0.84]] : [[a, 1.02], [b, 1.02], [b, 0.84]] }, [w, w, w], (i, q) => beside(i, q[0], F[i].p[2] + F[i].left[2] * q[0] * 0.85 + q[1]))
  } else {
    sweep(keep, (i) => [[edge(i, 1), 0.02], [0.75, 0.02], [-0.75, 0.02], [edge(i, -1), 0.02], [edge(i, -1), -0.5], [edge(i, 1), -0.5]], [r, k, r, r, r, r])
    for (const sg of [1, -1]) sweep(sections(15, 12, 3, COVER[0]), (i) => { const a = sg * (half(i, sg) - 0.18), b = sg * (half(i, sg) + 0.16); return sg > 0 ? [[b, 0.8], [a, 1.12]] : [[a, 1.12], [b, 0.8]] }, [w], (i, q) => beside(i, q[0], F[i].p[2] + F[i].left[2] * q[0] * 0.85 + q[1]))
  }
}

// ----------------------------------------------------------- the timber ----
/** The gap in the trestle on the park's east path: nothing stands on the ground between these (y in the lidar's frame), and the frame rests on girders `z` high. */
const GAP = { y: [-23.4, -11] as P2, z: Z(4.35) }
const inGap = (y: number) => y + SHIFT[1] > GAP.y[0] && y + SHIFT[1] < GAP.y[1]
/** Raking legs: the two high turns lean on posts 2.5 m further out, on the side given. */
const RAKED: [P2, number][] = [[[36, 82], 1], [[214, 252], -1]]
/** The tall masts with the strings of bulbs: the outer side of the first lap. */
const mast = (s: number) => (s > 8 && s < 192 ? 1 : s > 200 && s < 306 ? -1 : 0)

interface Column { x: number; y: number; lo: number; hi: number }
interface Bent { i: number; s: number; d: V3; cols: { o: number; c: Column }[] }
function timber(P: Parts, fine: boolean) {
  const p = P.white, LV = fine ? 2.7 : 5.2, W = fine ? { post: 0.3, ledger: 0.27, brace: 0.24 } : { post: 0.45, ledger: 0.42, brace: 0.38 }
  const free = clearOf(F, { hw: 0.72, hi: 1.7, w: 1.8, depth: 0.4 })
  const post = (a: V3, b: V3, side: V3) => (fine ? beam(p, a, b, side, W.post) : rod(p, a, b, W.post))
  const roofed = (q: V3) => ROOFS.some((g) => g(q)), clear = (a: V3, b: V3, own: number, r = 0.1) => {
    if (!free([a, b], r, own, 4)) return false
    const n = Math.ceil(Math.hypot(...sub(b, a)) / 0.8)
    for (let k = 0; k <= n; k++) if (roofed(add(a, mul(sub(b, a), k / n)))) return false
    return true
  }
  // Bents about 3 m apart on the straights and 2.4 m round the turns, as the lidar shows.
  const spots: number[] = []
  for (let s = 3.5; trestle(s); ) { spots.push(s); const a = level[fr(s)], b = level[fr(s + 5)]; s += (dot(a, b) < 0.94 ? 2.6 : 3.1) * (fine ? 1 : 2.05) }
  const order = spots.map((s) => ({ s, i: fr(s) })).sort((a, b) => F[b.i].p[2] - F[a.i].p[2])
  const cols: Column[] = [], bents: Bent[] = [], lost: string[] = []
  for (const { s, i } of order) {
    const f = F[i], l = level[i], d: V3 = [-l[1], l[0], 0], b: Bent = { i, s, d, cols: [] }, h = f.p[2]
    if (h - G0 < 0.7) continue
    /** A column at offset o up to z, as low as it can go: to the ground, or to the track or roof below. */
    const column = (o: number, z: number, top = z) => {
      const q = beside(i, o, 0), have = cols.filter((c) => c.hi > z - 0.4 && c.lo < 0.01 + (inGap(c.y) ? GAP.z : 0) && Math.abs((c.x - q[0]) * l[0] + (c.y - q[1]) * l[1]) < 0.62 && Math.abs((c.x - q[0]) * d[0] + (c.y - q[1]) * d[1]) < (fine ? 1.35 : 2.6))[0]
      if (have) {
        b.cols.push({ o, c: have })
        if (fine && top > z + 0.2 && free([beside(i, o, z), beside(i, o, top)], 0.08, i, 4)) rod(p, beside(i, o, z - 0.3), beside(i, o, top), 0.17)
        return have
      }
      const floor = inGap(q[1]) ? GAP.z - 0.15 : 0
      let lo = z
      while (lo > floor && clear([q[0], q[1], lo], [q[0], q[1], Math.max(floor, lo - 0.4)], i)) lo = Math.max(floor, lo - 0.4)
      if (z - lo < 0.5) return null
      const c = { x: q[0], y: q[1], lo, hi: z }
      post([q[0], q[1], lo], [q[0], q[1], top > z && free([[q[0], q[1], z], [q[0], q[1], top]], 0.1, i, 4) ? top : z], d)
      cols.push(c); b.cols.push({ o, c })
      return c
    }
    const under = (o: number) => h + f.left[2] * o * 0.85 - 0.5
    const m = mast(s)
    for (const sg of [1, -1]) {
      const o = sg * half(i, sg), z = under(o), c = column(o, z, fine ? z + 1.4 : z + 1.2)
      if (!c || c.lo > (inGap(c.y) ? GAP.z : 0.01)) {
        // Cut short over another track or a roof: a beam carries it out to the nearest clear footing.
        const y = c ? c.lo : z - 0.1
        let ok = false
        for (const e of [0.7, 1.3, 1.9, 2.5, 3.1, 3.8, 4.5]) {
          const a = beside(i, o + sg * e, 0), fl = inGap(a[1]) ? GAP.z - 0.15 : 0
          if (y - fl < 0.6 || !clear([a[0], a[1], fl], [a[0], a[1], y], i) || !clear(beside(i, o, y), [a[0], a[1], y], i)) continue
          if (!cols.some((g) => g.lo < 0.01 && g.hi > y - 0.2 && Math.hypot(g.x - a[0], g.y - a[1]) < 0.7)) { post([a[0], a[1], fl], [a[0], a[1], y + 0.1], d); cols.push({ x: a[0], y: a[1], lo: fl, hi: y }) }
          beam(p, beside(i, o - sg * 0.1, y), [a[0], a[1], y], [0, 0, 1], W.post); ok = true
          break
        }
        if (!ok) lost.push(`${s.toFixed(0)}${sg > 0 ? 'L' : 'R'}@${h.toFixed(0)}`)
      }
      if (m === sg && fine) rod(p, beside(i, o, z + 1.2), beside(i, o, h + 3.3), 0.17)
    }
    // The raking legs of the high turns, and the posts they stand on.
    for (const [r, sg] of RAKED) if (within(s, r) && h > 11.5) {
      const top = h - 6.6, a = beside(i, sg * 3.92, top), e = beside(i, sg * half(i, sg), h - 2.2)
      if (clear(a, e, i, 0.12) && column(sg * 3.92, top)) post(a, e, d)
    }
    // The black cap under the track, its ends standing out past the posts.
    if (fine) beam(P.black, on(i, half(i, 1) + 0.3, -0.6), on(i, -half(i, -1) - 0.3, -0.6), f.up, 0.3, 0.26, true)
    b.cols.sort((x, y) => x.o - y.o); bents.push(b)
  }
  bents.sort((a, b) => a.s - b.s)
  // Ledgers and diagonals: every pair of columns is tied once.
  const id = new Map(cols.map((c, k) => [c, k])), done = new Set<string>()
  const pair = (a: Column, b: Column, own: number, flip: boolean, across: boolean) => {
    if (a === b) return
    const key = [id.get(a)!, id.get(b)!].sort((x, y) => x - y).join('-')
    if (done.has(key)) return
    done.add(key)
    const lo = Math.max(a.lo, b.lo), hi = Math.min(a.hi, b.hi), at = (c: Column, z: number): V3 => [c.x, c.y, z], tie = (z: number, w: number) => { if (clear(at(a, z), at(b, z), own, w / 2)) rod(p, at(a, z), at(b, z), w) }
    if (inGap(a.y) && inGap(b.y)) { if (lo < GAP.z) tie(GAP.z, fine ? 0.4 : 0.6) }
    if (across && !fine) return
    const marks = [lo]
    for (let z = G0 + LV; z < hi - 0.6; z += LV) if (z > lo + 0.5) { tie(z, W.ledger); marks.push(z) }
    marks.push(hi)
    for (let k = 0; k + 1 < marks.length; k++) {
      const [z0, z1] = [marks[k], marks[k + 1]]
      if (z1 - z0 < 1.3 || (k % 2 === 0) !== flip) continue
      const [q, r] = k % 4 < 2 ? [at(a, z0), at(b, z1)] : [at(a, z1), at(b, z0)]
      if (clear(q, r, own, 0.12)) rod(p, q, r, W.brace)
    }
  }
  bents.forEach((b, k) => {
    for (let j = 0; j + 1 < b.cols.length; j++) pair(b.cols[j].c, b.cols[j + 1].c, b.i, k % 2 === 0, true)
    const n = bents[k + 1]
    if (!n || n.s - b.s > 9) return
    for (const x of b.cols) { const y = n.cols.find((e) => Math.abs(e.o - x.o) < 0.7); if (y) pair(x.c, y.c, b.i, k % 2 === 0, false) }
  })
  if (lost.length) console.log('no footing found for', lost.join(' '))
  console.log(`${fine ? 'detail' : 'low'}: ${bents.length} bents, ${cols.length} columns`)
}

/** The bulbs on their string between the mast tops, and round the corner sign. */
function lamps(P: Parts, fine: boolean) {
  const bead = (c: V3, r: number) => { const v = [[r, r, r], [r, -r, -r], [-r, r, -r], [-r, -r, r]] as V3[]; for (const [i, j, k] of [[0, 1, 2], [0, 3, 1], [0, 2, 3], [1, 3, 2]]) poly(P.lamp, [add(c, v[i]), add(c, v[j]), add(c, v[k])], add(add(v[i], v[j]), v[k])) }
  const gap = fine ? 1.5 : 5
  let last: V3 | null = null
  for (let s = 9; s < 306; s += gap) {
    const m = mast(s)
    if (!m) { last = null; continue }
    const i = fr(s), c = beside(i, m * half(i, m), F[i].p[2] + 2.7)
    bead(c, fine ? 0.13 : 0.26)
    // The string itself, a span to every second bulb.
    if (fine && Math.round((s - 9) / gap) % 2 === 0) { if (last) rod(P.black, last, c, 0.07); last = c }
  }
  return bead
}

// ---------------------------------------------------------- the station ----
// Eaves and ridge from the lidar (its frame): the hipped roof, open at the north-east end where the covered brakes come in.
const EAVE: P2[] = [[-9.4, 21.9], [-24.6, 5], [-24.7, -0.7], [-21.9, -3.6], [-18.1, -3.2], [-1.9, 13.6]]
const RIDGE: [P2, P2] = [[-6, 17.4], [-21, 1.6]]
const EZ = Z(8.05), RZ = Z(10.3), FLOOR = Z(4.45)
const m2 = (q: P2, z: number): V3 => [q[0] - SHIFT[0], q[1] - SHIFT[1], z]
const mixP = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const inside = (q: P2[], x: number, y: number) => q.reduce((c, [xi, yi], i) => { const [xj, yj] = q[(i + q.length - 1) % q.length]; return yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi ? !c : c }, false)
/** The boarded engine house beside the station, and its lower annexe. */
const HOUSE: P2[] = [[-9.7, -6.8], [-6.3, -6.8], [-6.3, 6.6], [-9.7, 6.6]], ANNEXE: P2[] = [[-12.4, -4], [-9.7, -4], [-9.7, 2.6], [-12.4, 2.6]]
const HOUSE_Z = [Z(7.4), Z(7.4), Z(5.75), Z(5.75)]
/** Volumes that no timber may stand in. */
const coverTop = (i: number) => F[i].p[2] + 3.25
const ROOFS: ((q: V3) => boolean)[] = [
  (q) => q[2] < Z(9) && inside(EAVE, q[0] + SHIFT[0], q[1] + SHIFT[1]),
  (q) => q[2] < Z(7) && inside(HOUSE, q[0] + SHIFT[0], q[1] + SHIFT[1]),
  (q) => F.some((f, i) => i % 3 === 0 && within(i * STEP, COVER) && Math.abs(dot(sub(q, f.p), f.t)) < 0.8 && Math.abs(dot(sub(q, f.p), level[i])) < 2.1 && q[2] < coverTop(i) + 0.3 && q[2] > f.p[2] - 0.6),
  (q) => q[2] < Z(4.9) && F.some((f, i) => i % 3 === 0 && indoors(i * STEP) && Math.abs(dot(sub(q, f.p), f.t)) < 0.8 && Math.abs(dot(sub(q, f.p), level[i])) < 1.35),
]

function buildings(P: Parts, fine: boolean, bead: (c: V3, r: number) => void) {
  const { white: w, red: r } = P
  // The station roof: red and white stripes running down from the ridge, easing out towards the eaves.
  const face = (a: P2, b: P2, ra: P2, rb: P2, n: number, out: V3, k0 = 0) => {
    for (let k = 0; k < n; k++) {
      const p = (k + k0) % 2 ? w : r, t0 = k / n, t1 = (k + 1) / n, e = [mixP(a, b, t0), mixP(a, b, t1)], g = [mixP(ra, rb, t0), mixP(ra, rb, t1)], c = [mixP(e[0], g[0], 0.55), mixP(e[1], g[1], 0.55)]
      const zc = EZ + (RZ - EZ) * 0.42, up = (q: V3[]) => { if (Math.hypot(...sub(q[2], q[3])) < 0.01) poly(p, q.slice(0, 3), out); else poly(p, q, out) }
      up([m2(e[0], EZ), m2(e[1], EZ), m2(c[1], zc), m2(c[0], zc)]); up([m2(c[0], zc), m2(c[1], zc), m2(g[1], RZ), m2(g[0], RZ)])
    }
  }
  const [E0, E1, E2, E3, E4, E5] = EAVE, [R0, R1] = RIDGE, n = fine ? 20 : 9
  face(E0, E1, R0, R1, n, [-1, 1, 3]); face(E5, E4, R0, R1, n, [1, -1, 3])
  face(E1, E2, R1, R1, 2, [-1, 0, 3]); face(E2, E3, R1, R1, 2, [-1, -1, 3]); face(E3, E4, R1, R1, 2, [0, -1, 3])
  // The end over the brakes, the soffit and the fascia.
  const mid = (a: P2) => mixP(a, R0, 0.55), zc = EZ + (RZ - EZ) * 0.42, ne: V3 = [1, 1, 0]
  poly(w, [m2(E0, EZ), m2(mid(E0), zc), m2(R0, RZ)], ne); poly(w, [m2(E0, EZ), m2(R0, RZ), m2(E5, EZ)], ne); poly(w, [m2(E5, EZ), m2(mid(E5), zc), m2(R0, RZ)], ne)
  poly(w, EAVE.map((q) => m2(q, EZ - 0.2)), [0, 0, -1])
  EAVE.forEach((a, i) => { const b = EAVE[(i + 1) % 6], o: V3 = [b[1] - a[1], a[0] - b[0], 0]; if (i < 5) poly(w, [m2(a, EZ - 0.2), m2(b, EZ - 0.2), m2(b, EZ + 0.02), m2(a, EZ + 0.02)], mul(o, -1)); else poly(w, [m2(a, EZ - 0.2), m2(b, EZ - 0.2), m2(b, EZ), m2(a, EZ)], ne) })
  // Posts, 1.3 m in from the eaves, with the lattice frieze and flat arches between them.
  const C: P2 = [-13.4, 8.4], inn = EAVE.map((q) => { const d = Math.hypot(C[0] - q[0], C[1] - q[1]); return mixP(q, C, 1.9 / d) }), top = EZ - 0.2
  const free = clearOf(F, { hw: 0.95, hi: 2, w: 2.3, depth: 0.45 })
  for (let e = 0; e < 5; e++) {
    const a = inn[e], b = inn[e + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / (fine ? 3.8 : 7.6))), d: V3 = unit([b[0] - a[0], b[1] - a[1], 0]), o: V3 = [-d[1], d[0], 0]
    for (let j = 0; j < k + (e === 4 ? 1 : 0); j++) {
      const q = mixP(a, b, j / k), foot = m2(q, 0), head = m2(q, top)
      if (free([foot, head], 0.12, 0, 0)) (fine ? beam(w, foot, head, d, 0.26) : rod(w, foot, head, 0.42))
      if (!fine || j === k) continue
      const q1 = mixP(a, b, (j + 1) / k), at = (t: number, z: number): V3 => m2(mixP(q, q1, t), z), arch = (t: number) => top - 1.45 + 0.6 * (1 - (2 * t - 1) ** 2)
      for (let m = 0; m < 6; m++) for (const s of [1, -1]) poly(w, [at(m / 6, arch(m / 6)), at((m + 1) / 6, arch((m + 1) / 6)), at((m + 1) / 6, arch((m + 1) / 6) + 0.2), at(m / 6, arch(m / 6) + 0.2)], mul(o, s))
      const c = Math.max(2, Math.round((L / k) / 0.8))
      for (let m = 0; m < c; m++) { rod(w, at(m / c, arch(m / c) + 0.15), at((m + 1) / c, top), 0.09); rod(w, at((m + 1) / c, arch((m + 1) / c) + 0.15), at(m / c, top), 0.09) }
      bead(add(at(0.5, arch(0.5) - 0.15), mul(o, 0)), 0.13)
    }
  }
  // The white spires along the eaves.
  const spires = fine ? [[0, 1, 0.12], [0, 1, 0.45], [0, 1, 0.8], [2, 3, 0.5], [5, 4, 0.12], [5, 4, 0.45], [5, 4, 0.8]] : [[0, 1, 0.15], [0, 1, 0.75], [5, 4, 0.75]]
  for (const [a, b, t] of spires) { const q = mixP(mixP(EAVE[a], EAVE[b], t), C, 0.09); rod(w, m2(q, EZ - 0.1), m2(q, EZ + 1.4), fine ? 0.34 : 0.5); if (fine) rod(w, m2(q, EZ + 1.4), m2(q, EZ + 4), 0.17) }
  // Platforms either side of the track.
  const st = sections(fine ? 8 : 14, 9, STATION[0] - 1, STATION[1] - 1)
  for (const [sg, far] of [[1, 2.5], [-1, 4.3]] as const) for (let k = 0; k + 1 < st.length; k++) {
    const [i, j] = [st[k], st[k + 1]], a = sg * 1.3, b = sg * far, top2 = fine ? P.wood : r
    poly(top2, [beside(i, a, FLOOR), beside(j, a, FLOOR), beside(j, b, FLOOR), beside(i, b, FLOOR)], [0, 0, 1])
    poly(w, [beside(i, b, 0), beside(j, b, 0), beside(j, b, FLOOR), beside(i, b, FLOOR)], mul(level[i], sg)); poly(w, [beside(i, a, 0), beside(j, a, 0), beside(j, a, FLOOR), beside(i, a, FLOOR)], mul(level[i], -sg))
    if (!k || k + 2 === st.length) { const m = k ? j : i; poly(w, [beside(m, a, 0), beside(m, b, 0), beside(m, b, FLOOR), beside(m, a, FLOOR)], mul(F[m].t, k ? 1 : -1)) }
    if (fine) { beam(r, beside(i, b, FLOOR + 1.05), beside(j, b, FLOOR + 1.05), [0, 0, 1], 0.12, 0.14); beam(w, beside(i, b, FLOOR + 0.55), beside(j, b, FLOOR + 0.55), [0, 0, 1], 0.6, 0.06) }
  }
  // The engine house, its annexe, and the low deck between.
  const at = (q: P2[]) => q.map((v): P2 => [v[0] - SHIFT[0], v[1] - SHIFT[1]])
  box(w, at(HOUSE), 0, HOUSE_Z); box(w, at(ANNEXE), 0, Z(5.05), r)
  if (fine) for (const [x, y, z, ww, hh] of [[-9.72, 5, 4.6, 0.9, 1], [-12.42, -0.5, 3.6, 1, 2]] as number[][]) poly(z < 4 ? P.wood : P.black, [M(x, y - ww / 2, z - hh / 2), M(x, y + ww / 2, z - hh / 2), M(x, y + ww / 2, z + hh / 2), M(x, y - ww / 2, z + hh / 2)], [-1, 0, 0])

  // The dark tunnel: a low white box round the first loop, open at both ends.
  const tz = Z(5), BRAKES = F.filter((_, i) => within(i * STEP, [636, 656])), IN = F.filter((_, i) => indoors(i * STEP))
  const nearby = (T: typeof F, x: number, y: number) => T.reduce((m, f) => (Math.hypot(f.p[0] - x, f.p[1] - y) < Math.hypot(m.p[0] - x, m.p[1] - y) ? f : m))
  if (fine) {
    // The close-up model's train runs through: dark boards line it and nothing closes its ends. Under the brakes'
    // track the roof dips, between the rails above and the seats below.
    const across = [1.65, 1.5, 0.75, 0, -0.75, -1.5, -1.65], top = (i: number, o: number) => {
      const q = beside(i, o, 0), f = nearby(BRAKES, q[0], q[1]), d = Math.hypot(f.p[0] - q[0], f.p[1] - q[1])
      return d < 2.3 ? Math.min(tz, Math.max(F[i].p[2] + 1.24, f.p[2] - 0.4)) : tz
    }
    const tk = [...new Set([...sections(9, 9, TUNNEL[0], 758), ...sections(9, 1, 758, 772), ...sections(9, 9, 772, TUNNEL[1])])]
    for (let k = 0; k + 1 < tk.length; k++) {
      const [i, j] = [tk[k], tk[k + 1]], flatRoof = across.every((o) => top(i, o) === tz && top(j, o) === tz), O = flatRoof ? [1.65, -1.65] : across
      for (const s of [1.5, -1.5]) for (const [part, o, g] of [[w, s, 1], [P.black, s * 0.985, -1]] as const) poly(part, [beside(i, o, 0), beside(j, o, 0), beside(j, o, top(j, s)), beside(i, o, top(i, s))], mul(level[i], s * g))
      for (let m = 0; m + 1 < O.length; m++) for (const [part, d, g] of [[w, 0, 1], [P.black, -0.02, -1]] as const) poly(part, [beside(i, O[m], top(i, O[m]) + d), beside(j, O[m], top(j, O[m]) + d), beside(j, O[m + 1], top(j, O[m + 1]) + d), beside(i, O[m + 1], top(i, O[m + 1]) + d)], [0, 0, g])
      poly(P.black, [beside(i, 1.5, 0.45), beside(j, 1.5, 0.45), beside(j, -1.5, 0.45), beside(i, -1.5, 0.45)], [0, 0, 1])
    }
    for (const [i, s] of [[tk[0], -1], [tk[tk.length - 1], 1]] as const) {
      const n = mul(unit([F[i].t[0], F[i].t[1], 0]), s), f = (o: number, z: number) => add(beside(i, o, z), mul(n, 0.03))
      for (const [a, b, z0, z1] of [[1.5, 1.2, 0, tz], [-1.2, -1.5, 0, tz], [1.2, -1.2, tz - 0.3, tz]]) poly(w, [f(a, z0), f(b, z0), f(b, z1), f(a, z1)], n)
    }
  } else {
  const tk = sections(16, 9, ...TUNNEL)
    for (let k = 0; k + 1 < tk.length; k++) {
      const [i, j] = [tk[k], tk[k + 1]]
      for (const s of [1.5, -1.5]) poly(w, [beside(i, s, 0), beside(j, s, 0), beside(j, s, tz), beside(i, s, tz)], mul(level[i], s))
      poly(w, [beside(i, 1.65, tz), beside(j, 1.65, tz), beside(j, -1.65, tz), beside(i, -1.65, tz)], [0, 0, 1])
    }
    for (const [i, s] of [[tk[0], -1], [tk[tk.length - 1], 1]] as const) {
      const n = mul(unit([F[i].t[0], F[i].t[1], 0]), s), f = (o: number, z: number, d = 0) => add(beside(i, o, z), mul(n, d))
      poly(P.black, [f(1.5, 0, -0.02), f(-1.5, 0, -0.02), f(-1.5, tz, -0.02), f(1.5, tz, -0.02)], n)
      for (const [a, b, z0, z1] of [[1.5, 1.2, 0, tz], [-1.2, -1.5, 0, tz], [1.2, -1.2, tz - 0.3, tz]]) poly(w, [f(a, z0, 0.03), f(b, z0, 0.03), f(b, z1, 0.03), f(a, z1, 0.03)], n)
    }
  }

  // The covered brakes: a striped gable on posts, sloping down to the station.
  const ck = sections(fine ? 8 : 15, fine ? 1.6 : 4, COVER[0], COVER[1]), ez = (i: number) => coverTop(i) - 0.5
  // The next track climbs past its left side 2.3 m off: the close-up model's eave is short there, clear of that train.
  const eave = (i: number, s: number) => (fine && s > 0 ? 1.5 + 0.5 * Math.max(0, Math.min(1, (i * STEP - 628) / 4)) : 2) * Math.sign(s)
  /** Whether a skirt board at frame i would come down through the tunnel. */
  const over = (i: number, s: number) => { const q = beside(i, s * 1.26, 0), f = nearby(IN, q[0], q[1]); return Math.hypot(f.p[0] - q[0], f.p[1] - q[1]) < 1.7 }
  for (let k = 0; k + 1 < ck.length; k++) {
    const [i, j] = [ck[k], ck[k + 1]], p = k % 2 ? w : r
    for (const s of [2, -2]) {
      poly(p, [beside(i, 0, coverTop(i)), beside(j, 0, coverTop(j)), beside(j, eave(j, s), ez(j)), beside(i, eave(i, s), ez(i))], add(mul(level[i], s), [0, 0, 6]))
      poly(w, [beside(i, eave(i, s), ez(i) - 0.18), beside(j, eave(j, s), ez(j) - 0.18), beside(j, eave(j, s), ez(j)), beside(i, eave(i, s), ez(i))], mul(level[i], s))
      if (k % (fine ? 2 : 3) === 0) {
        const o = eave(i, s) * 0.85, foot = beside(i, o, 0), head = beside(i, o, ez(i))
        if (clearOf(F, { hw: 0.95, hi: 2, w: 2.3, depth: 0.45 })([foot, head], 0.12, i, 4)) (fine ? beam(w, foot, head, level[i], 0.26) : rod(w, foot, head, 0.42))
      }
    }
    poly(w, [beside(i, eave(i, 1), ez(i) - 0.18), beside(j, eave(j, 1), ez(j) - 0.18), beside(j, -2, ez(j) - 0.18), beside(i, -2, ez(i) - 0.18)], [0, 0, -1])
    if (fine) for (const s of [1, -1]) beam(r, beside(i, eave(i, s) * 0.85, F[i].p[2] + 1), beside(j, eave(j, s) * 0.85, F[j].p[2] + 1), [0, 0, 1], 0.12)
    // What carries it: a boarded skirt under the track.
    for (const s of [1, -1]) {
      const cut = fine && Array.from({ length: j - i + 1 }, (_, m) => i + m).some((m) => over(m, s)), at = cut ? Array.from({ length: j - i + 1 }, (_, m) => i + m) : [i, j]
      for (let m = 0; m + 1 < at.length; m++) {
        const [a, b] = [at[m], at[m + 1]], z = cut && (over(a, s) || over(b, s)) ? tz : 0
        if (Math.min(F[a].p[2], F[b].p[2]) - 0.45 > z) poly(w, [beside(a, s * 1.26, z), beside(b, s * 1.26, z), beside(b, s * 1.26, F[b].p[2] - 0.45), beside(a, s * 1.26, F[a].p[2] - 0.45)], mul(level[a], s))
      }
    }
  }
  const i0 = ck[0], f0 = mul(F[i0].t, -1)
  poly(w, [beside(i0, eave(i0, 1), ez(i0) - 0.18), beside(i0, eave(i0, 1), ez(i0)), beside(i0, 0, coverTop(i0)), beside(i0, -2, ez(i0)), beside(i0, -2, ez(i0) - 0.18)], f0)
}

// ------------------------------------------------------------- signs -------
type Place = (u: number, v: number, w: number) => V3
const lay = (paths: Pt[][], x: number, sx: number, sy = sx, y = 0) => paths.map((q) => q.map(([u, v]) => [x + u * sx, y + v * sy] as Pt))
const panel = (p: Part, put: Place, u0: number, u1: number, v0: number, v1: number, w: number) => poly(p, [put(u0, v0, w), put(u1, v0, w), put(u1, v1, w), put(u0, v1, w)], sub(put(0, 0, 1), put(0, 0, 0)))

/**
 * The east sign's letters (photo F1): a heavy rounded grotesque. The L's foot runs on under the
 * M, whose arches are round and whose first leg stops short above it. Cap height 1.
 */
function eastGlyph(c: string, plain = false): [Pt[][], number] {
  const p = new Pen(), b = 0.13
  // The corner board's small words have an ordinary L and M.
  if (plain && c === 'L') return [p.moveTo([b, 1]).lineTo([b, b]).lineTo([0.52, b]).paths, 0.58]
  if (plain && c === 'M') return [p.moveTo([b, 0]).lineTo([b, 1]).moveTo([b, 0.95]).lineTo([0.44, 0.2]).lineTo([0.75, 0.95]).moveTo([0.75, 1]).lineTo([0.75, 0]).paths, 0.92]
  if (c === 'B') p.moveTo([b, b]).lineTo([b, 1 - b]).lineTo([0.32, 1 - b]).cubicTo([0.53, 1 - b], [0.53, 0.54], [0.32, 0.54], 4).lineTo([b, 0.54]).moveTo([0.32, 0.54]).cubicTo([0.6, 0.54], [0.6, b], [0.32, b], 4).lineTo([b, b])
  if (c === 'E') p.moveTo([0.52, 1 - b]).lineTo([b, 1 - b]).lineTo([b, b]).lineTo([0.52, b]).moveTo([b, 0.5]).lineTo([0.48, 0.5])
  if (c === 'L') p.moveTo([b, 1]).lineTo([b, b]).lineTo([0.56, b])
  if (c === 'M') { p.moveTo([b, 0.34]).lineTo([b, 0.66]).quadTo([b, 1 - b], [0.3, 1 - b], 3).quadTo([0.46, 1 - b], [0.46, 0.66], 3).lineTo([0.46, 0]); p.moveTo([0.46, 0.66]).quadTo([0.46, 1 - b], [0.63, 1 - b], 3).quadTo([0.79, 1 - b], [0.79, 0.66], 3).lineTo([0.79, 0]) }
  if (c === 'O') p.circle([0.46, 0.5], 0.33, 0.37, 12)
  if (c === 'N') { p.moveTo([b, 0]).lineTo([b, 1]); p.moveTo([0.6, 0]).lineTo([0.6, 1]); p.moveTo([b, 0.92]).lineTo([0.6, 0.08]) }
  if (c === 'T') { p.moveTo([0, 1 - b]).lineTo([0.6, 1 - b]); p.moveTo([0.3, 1 - b]).lineTo([0.3, 0]) }
  if (c === 'P' || c === 'R') p.moveTo([b, 0]).lineTo([b, 1 - b]).lineTo([0.32, 1 - b]).cubicTo([0.58, 1 - b], [0.58, 0.42], [0.32, 0.42], 5).lineTo([b, 0.42])
  if (c === 'R') p.moveTo([0.34, 0.42]).lineTo([0.54, 0])
  if (c === 'A') { p.moveTo([0.05, 0]).lineTo([0.33, 0.94]).lineTo([0.61, 0]); p.moveTo([0.15, 0.27]).lineTo([0.51, 0.27]) }
  if (c === 'K') { p.moveTo([b, 0]).lineTo([b, 1]); p.moveTo([0.56, 1]).lineTo([b + 0.08, 0.47]).lineTo([0.58, 0]) }
  if (c === 'S') p.moveTo([0.5, 0.8]).cubicTo([0.4, 0.98], [0.1, 0.9], [0.14, 0.68], 3).cubicTo([0.18, 0.46], [0.54, 0.54], [0.52, 0.28], 3).cubicTo([0.5, 0.02], [0.16, 0.06], [0.08, 0.22], 3)
  if (c === 'D') p.moveTo([b, b]).lineTo([b, 1 - b]).lineTo([0.28, 1 - b]).cubicTo([0.66, 1 - b], [0.66, b], [0.28, b], 5).lineTo([b, b])
  if (c === 'F') p.moveTo([0.52, 1 - b]).lineTo([b, 1 - b]).lineTo([b, 0]).moveTo([b, 0.5]).lineTo([0.46, 0.5])
  if (c === 'I') p.moveTo([b, 0]).lineTo([b, 1])
  if (c === 'U') p.moveTo([b, 1]).lineTo([b, 0.36]).cubicTo([b, 0.02], [0.56, 0.02], [0.56, 0.36], 5).lineTo([0.56, 1])
  if (c === 'G') p.moveTo([0.58, 0.76]).cubicTo([0.46, 0.96], [0.1, 0.92], [0.1, 0.5], 4).cubicTo([0.1, 0.06], [0.58, 0.04], [0.6, 0.44], 4).lineTo([0.38, 0.44])
  if (c === 'C') p.moveTo([0.58, 0.76]).cubicTo([0.46, 0.96], [0.1, 0.92], [0.1, 0.5], 4).cubicTo([0.1, 0.08], [0.46, 0.04], [0.58, 0.24], 4)
  return [p.paths, ({ B: 0.63, E: 0.58, L: 0.28, M: 0.96, O: 0.94, N: 0.78, T: 0.6, P: 0.6, A: 0.67, R: 0.64, K: 0.6, S: 0.7, D: 0.66, C: 0.62, F: 0.56, I: 0.28, U: 0.72, G: 0.74, ' ': 0.28 } as Record<string, number>)[c]]
}
/** The corner sign's BELMONT (photo F2): tall, narrow and even, the M's middle dropping below the line. Cap height 1. */
function cornerGlyph(c: string): Pt[][] {
  const p = new Pen(), b = 0.055, w = 0.32
  if (c === 'B') p.moveTo([b, b]).lineTo([b, 1 - b]).lineTo([0.14, 1 - b]).cubicTo([w - 0.03, 1 - b], [w - 0.03, 0.53], [0.14, 0.53], 4).lineTo([b, 0.53]).moveTo([0.14, 0.53]).cubicTo([w + 0.01, 0.53], [w + 0.01, b], [0.14, b], 4).lineTo([b, b])
  if (c === 'E') p.moveTo([0.27, 1 - b]).lineTo([b, 1 - b]).lineTo([b, b]).lineTo([0.27, b]).moveTo([b, 0.52]).lineTo([0.24, 0.52])
  if (c === 'L') p.moveTo([b, 1]).lineTo([b, b]).lineTo([0.27, b])
  if (c === 'M') { p.moveTo([b, -0.5]).lineTo([b, 1]).moveTo([b, 0.96]).lineTo([0.25, 0.02]).lineTo([0.45, 0.96]).moveTo([0.45, 1]).lineTo([0.45, -0.5]) }
  if (c === 'O') p.moveTo([b, 0.75]).cubicTo([b, 1.02], [0.27, 1.02], [0.27, 0.75], 5).lineTo([0.27, 0.25]).cubicTo([0.27, -0.02], [b, -0.02], [b, 0.25], 5).lineTo([b, 0.75])
  if (c === 'N') { p.moveTo([b, 0]).lineTo([b, 1]); p.moveTo([0.31, 0]).lineTo([0.31, 1]); p.moveTo([b, 0.96]).lineTo([0.31, 0.04]) }
  if (c === 'T') { p.moveTo([0, 1 - b]).lineTo([0.32, 1 - b]); p.moveTo([0.16, 1 - b]).lineTo([0.16, 0]) }
  return p.paths
}

function signs(P: Parts, fine: boolean, bead: (c: V3, r: number) => void) {
  const { white, navy, red, neon, teal, black } = P
  // BELMONT PARK over the path through the trestle, facing the car park to the east.
  const W = 11.8, H = 2.75, z0 = Z(4.65), east: Place = (u, v, w) => M(5.05 + w, -17.2 + u, v + z0 + DATUM)
  panel(navy, east, -W / 2, W / 2, 0, H, 0)
  poly(white, [east(-W / 2, 0, -0.15), east(W / 2, 0, -0.15), east(W / 2, H, -0.15), east(-W / 2, H, -0.15)], [-1, 0, 0])
  for (const [u, s] of [[-W / 2, -1], [W / 2, 1]]) poly(white, [east(u, 0, -0.15), east(u, 0, 0), east(u, H, 0), east(u, H, -0.15)], [0, s, 0])
  poly(white, [east(-W / 2, H, -0.15), east(W / 2, H, -0.15), east(W / 2, H, 0), east(-W / 2, H, 0)], [0, 0, 1])
  beam(white, east(-W / 2 - 0.4, -0.12, -0.05), east(W / 2 + 0.4, -0.12, -0.05), [0, 0, 1], 0.26, 0.4, true)
  for (const u of [-W / 2 - 0.15, W / 2 + 0.15]) { const q = east(u, 0, -0.1); const a: V3 = [q[0], q[1], 0], b: V3 = [q[0], q[1], z0 + H]; if (fine) beam(white, a, b, [0, 1, 0], 0.34); else rod(white, a, b, 0.45) }
  const cap = 1.2, word = [...'BELMONT PARK'], full = word.reduce((s, c) => s + eastGlyph(c)[1], 0) * cap
  let x = -full / 2
  for (const c of word) { const [g, a] = eastGlyph(c); strokes(white, lay(g, x, cap, cap, 0.78), { lines: [], width: 0.25 * cap, depth: 0.03, place: east, flat: true }); x += a * cap }
  if (fine) {
    for (const [t, c] of [['SD', -5.45], ['CA', 4.8]] as [string, number][]) { let u = c; for (const l of t) { const [g, a] = eastGlyph(l); strokes(teal, lay(g, u, 0.5, 0.5, 1.25), { lines: [], width: 0.1, depth: 0.03, place: east, flat: true }); u += a * 0.5 } panel(teal, east, c, c + 0.65, 1, 1.09, 0.03) }
    for (const v of [0.22, H - 0.3]) panel(white, east, -W / 2 + 0.75, W / 2 - 0.75, v, v + 0.07, 0.02)
    for (const [u, s] of [[-W / 2, 1], [W / 2, -1]]) for (const [v, t] of [[0, 1], [H, -1]]) poly(teal, [east(u, v, 0.02), east(u + s * 0.8, v, 0.02), east(u, v + t * 0.8, 0.02)], [1, 0, 0])
  }

  // The park's name board on the street corner, two humps like the ride's hills.
  const n: V3 = unit([0.66, 0.75, 0]), right: V3 = [-n[1], n[0], 0], C = M(24, 66.9, 0), base = Z(3.85)
  const put: Place = (u, v, w) => { const q = add(C, add(mul(right, u), mul(n, w))); return [q[0], q[1], base + v] }
  // Pixels of the rectified photo: 255 to the metre, u from the board's middle, v up from its foot.
  const px = (a: number, b: number): Pt => [(a - 573) / 255, (762 - b) / 255], hump: Pt[] = []
  const K = fine ? 8 : 4
  for (const [a, b, c] of [[135, 620, 66], [620, 1010, 100]]) for (let k = 0; k <= K; k++) { const t = k / K; hump.push(px(a + (b - a) * t, (a < 200 ? 238 + (150 - 238) * t : 150 + (215 - 150) * t) - (a < 200 ? 194 - c + 6 : 182 - c) * 4 * t * (1 - t) * 0.98)) }
  for (const [w, s, p] of [[0, 1, white], [-0.25, -1, white]] as [number, number, Part][]) for (let k = 0; k + 1 < hump.length; k++) { const [a, b] = [hump[k], hump[k + 1]]; if (b[0] - a[0] > 0.01) poly(p, [put(a[0], 0, w), put(b[0], 0, w), put(b[0], b[1], w), put(a[0], a[1], w)], mul(n, s)) }
  for (let k = 0; k + 1 < hump.length; k++) { const [a, b] = [hump[k], hump[k + 1]]; if (b[0] - a[0] > 0.01) poly(red, [put(...a, -0.27), put(...b, -0.27), put(...b, 0.08), put(...a, 0.08)], [0, 0, 1]) }
  strokes(red, [hump.slice(0, K + 1), hump.slice(K + 1)], { width: 0.12, depth: 0.03, place: put, flat: true })
  for (const u of [-1.85, 1.85]) { const a = put(u, -base, -0.12), b = put(u, 2, -0.12); if (fine) beam(red, a, b, n, 0.36, 0.24, true); else rod(red, a, b, 0.4) }
  poly(white, [put(-1.72, 0, 0), put(1.72, 0, 0), put(1.72, 0, -0.25), put(-1.72, 0, -0.25)], [0, 0, -1])
  const letters: [string, number][] = [['B', 275], ['E', 365], ['L', 450], ['M', 520], ['O', 640], ['N', 730], ['T', 822]]
  for (const [c, a] of letters) { const [u, v] = px(a, 411), sc = 150 / 255; strokes(neon, lay(cornerGlyph(c), u, sc, sc, v), { lines: [], width: 0.115 * sc * (fine ? 1.05 : 1.35), depth: 0.05, place: put, flat: !fine }) }
  // The bulbs along the humps.
  for (let k = 0; k < hump.length; k += fine ? 1 : 2) bead(add(put(hump[k][0], hump[k][1], 0.1), [0, 0, 0.03]), fine ? 0.06 : 0.12)
  if (fine) {
    for (let k = 0; k + 1 < hump.length; k++) if (hump[k + 1][0] - hump[k][0] > 0.01) bead(put((hump[k][0] + hump[k + 1][0]) / 2, (hump[k][1] + hump[k + 1][1]) / 2, 0.12), 0.06)
    // The half ring that carries PARK, its band, and the line under the word.
    const [cu, cv] = px(571, 432), arc = (r: number, m = 14): Pt[] => Array.from({ length: m + 1 }, (_, k) => [cu + r * Math.cos(Math.PI + (k / m) * Math.PI), cv + r * 1.04 * Math.sin(Math.PI + (k / m) * Math.PI)])
    strokes(teal, [arc(0.81), arc(0.39), [px(272, 432), px(465, 432)], [px(668, 432), px(872, 432)]], { width: 0.05, depth: 0.04, place: put, flat: true })
    // PARK, set round the ring in spurred letters.
    const park: Record<string, () => Pen> = {
      P: () => new Pen().moveTo([0.1, 0]).lineTo([0.1, 1]).lineTo([0.35, 1]).cubicTo([0.72, 1], [0.72, 0.45], [0.35, 0.45], 4).lineTo([0.1, 0.45]), A: () => new Pen().moveTo([0, 0]).lineTo([0.38, 1]).lineTo([0.76, 0]).moveTo([0.16, 0.36]).lineTo([0.6, 0.36]),
      R: () => new Pen().moveTo([0.1, 0]).lineTo([0.1, 1]).lineTo([0.35, 1]).cubicTo([0.72, 1], [0.72, 0.5], [0.35, 0.5], 4).lineTo([0.1, 0.5]).moveTo([0.35, 0.5]).lineTo([0.76, 0]), K: () => new Pen().moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.7, 1]).lineTo([0.14, 0.48]).lineTo([0.74, 0]),
    }
    ;[...'PARK'].forEach((c, k) => {
      const g = Math.PI * (1.13 + k * 0.247), e = [-Math.sin(g), Math.cos(g)], o = [-Math.cos(g), -Math.sin(g)], h = 0.26, m = [cu + 0.6 * Math.cos(g), cv + 0.62 * Math.sin(g)]
      strokes(red, park[c]().paths.map((q) => q.map(([a, b]) => [m[0] + ((a - 0.38) * e[0] + (b - 0.5) * o[0]) * h, m[1] + ((a - 0.38) * e[1] + (b - 0.5) * o[1]) * h] as Pt)), { width: 0.045, depth: 0.03, place: put, flat: true })
    })
    // What the park offers, in thin capitals. ATHLETIC CLUB, its letters half gone by 2023, is left out.
    for (const [text, a, b, c, h] of [['FOOD', 150, 312, 608, 40], ['PLUNGE', 142, 360, 735, 44], ['RETAIL', 803, 1002, 614, 42], ['AMUSEMENTS', 595, 1010, 742, 46]] as [string, number, number, number, number][]) {
      const wide = [...text].reduce((s, l) => s + eastGlyph(l, true)[1], 0), [u0, v] = px(a, c), k = (b - a) / 255 / wide
      let u = u0
      for (const l of text) { const [g, adv] = eastGlyph(l, true); strokes(teal, lay(g, u, k, h / 255, v), { lines: [], width: 0.034, depth: 0.02, place: put, flat: true }); u += adv * k }
    }
    // The trellis behind the humps.
    for (let k = 0; k < 14; k++) { const a = 165 + k * 62, [u] = px(a, 0), i = hump.findIndex((q) => q[0] >= u); if (i > 0 && a < 1000) { const top = Math.min(hump[i][1], hump[i - 1][1]) - 0.06, low = a < 270 || a > 885 ? px(0, 392)[1] : px(0, 200)[1]; if (top > low) panel(P.grey, put, u - 0.09, u + 0.09, low, top, 0.012) } }
    for (const v of [140, 180, 220, 262, 305, 348]) for (const [a, b] of v < 200 ? [[140, 1005]] : [[140, 265], [882, 1005]]) { const [u0, y] = px(a, v), [u1] = px(b, v), seen = hump.filter((q) => q[1] > y + 0.05 && q[0] >= u0 - 0.1 && q[0] <= u1 + 0.1); if (seen.length > 1) panel(white, put, Math.max(u0, seen[0][0]), Math.min(u1, seen[seen.length - 1][0]), y - 0.02, y + 0.02, 0.02) }

    // GIANT DIPPER on the board by the station ramp (photo F3): GIANT level, DIPPER climbing beside a pennant.
    const gn: V3 = unit([-0.8, -0.6, 0]), gr: V3 = [-gn[1], gn[0], 0], gc = M(-26.6, -2.6, 0), gd: Place = (u, v, w) => { const q = add(gc, add(mul(gr, u), mul(gn, w))); return [q[0], q[1], Z(3.75) + v] }
    const q = (a: number, b: number): Pt => [(a - 478) / 440, (640 - b) / 440]
    panel(red, gd, -0.72, 0.72, 0, 1.5, 0); panel(white, gd, -0.63, 0.63, 0.09, 1.41, 0.015); poly(white, [gd(-0.72, 0, -0.06), gd(0.72, 0, -0.06), gd(0.72, 1.5, -0.06), gd(-0.72, 1.5, -0.06)], mul(gn, -1))
    for (const u of [-0.6, 0.6]) rod(black, gd(u, -Z(3.75), -0.1), gd(u, 1.4, -0.1), 0.1)
    const ink = (paths: Pt[][], width: number, figure = false) => strokes(black, paths, { lines: [], figure, width, depth: 0.03, place: gd, flat: true })
    let gx = q(330, 0)[0]
    for (const c of 'GIANT') {
      const g = c === 'G' ? new Pen().moveTo([0.6, 0.78]).cubicTo([0.46, 0.98], [0.1, 0.9], [0.1, 0.5], 4).cubicTo([0.1, 0.06], [0.6, 0.04], [0.62, 0.46], 4).lineTo([0.38, 0.46]).paths : c === 'I' ? new Pen().moveTo([0.1, 0]).lineTo([0.1, 1]).paths : eastGlyph(c)[0]
      ink(lay(g, gx, 0.17, 0.165, q(0, 134)[1]), 0.036); gx += ({ G: 0.76, I: 0.26, A: 0.7, N: 0.8, T: 0.6 } as Record<string, number>)[c] * 0.17
    }
    const rise = (a: number) => 0.33 * a // the baseline climbs to the right
    let dx = 0
    for (const c of 'DIPPER') {
      const w = c === 'I' ? 0.2 : 0.58, tall = 0.36 - dx * 0.02, g = c === 'I' ? new Pen().moveTo([0.1, 0]).lineTo([0.1, 1]).paths : c === 'R' ? new Pen().moveTo([0.13, 0]).lineTo([0.13, 0.9]).lineTo([0.3, 0.9]).cubicTo([0.56, 0.9], [0.56, 0.45], [0.3, 0.45], 4).lineTo([0.13, 0.45]).moveTo([0.3, 0.45]).cubicTo([0.5, 0.2], [0.7, -0.1], [1.25, -0.02], 5).paths : eastGlyph(c)[0]
      const [u0, v0] = q(232, 424)
      ink(g.map((r) => r.map(([a, b]) => { const u = u0 + dx + a * 0.3; return [u, v0 + rise(u - u0) + b * tall] as Pt })), 0.052, true); dx += w * 0.33
    }
    ink([[q(230, 252), q(230, 130)]], 0.02); poly(black, [gd(...q(240, 135), 0.03), gd(...q(240, 208), 0.03), gd(...q(310, 175), 0.03), gd(...q(375, 172), 0.03), gd(...q(310, 150), 0.03)], gn)
    panel(red, gd, ...([q(466, 0)[0], q(698, 0)[0], q(0, 458)[1], q(0, 358)[1]] as [number, number, number, number]), 0.03)
  }
}

// --------------------------------------------------------------- build -----
// The timber takes soft floodlight from below, strongest near the ground (2014 and 2023 night photos); the map has only white light for the real blue and violet.
const MATS = {
  white: { ...PALETTE.trim, name: 'dipper-white', color: 0xf4f1ea, floodlight: ([, y]: V3) => 0.34 - 0.2 * Math.min(1, Math.max(0, y) / 22) },
  black: finish('dipper-black', 0x4a464a), red: finish('dipper-red', 0xa23a40), navy: finish('dipper-navy', 0x28445f), neon: finish('neon-belmont-red', 0xc02c3a), lamp: finish('lamp-dipper', 0xf3e6c4),
  teal: finish('dipper-teal', 0x5aa5a0), wood: finish('dipper-boards', 0xb98f66), grey: finish('dipper-trellis', 0xa39e98),
}
/** Metres from one car to the next. */
const PITCH = 2.45
/**
 * The train: six Morgan cars of two rows of two, red shells with a gold panel beside each row,
 * black pads on the seats, a red cowl leaning forward at the front, and on the first car a rounded
 * front with a black plate. x forward, y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const CAR = finish('dipper-car-red', 0xc02a30), GOLD = finish('dipper-car-gold', 0xc9a04c)
  const make = (nose: boolean): CarParts => {
    const red = new Part(), gold = new Part(), dark = new Part(), w = 0.62
    slab(dark, [0, 0, 0.2], [1.05, 0, 0], [0, 0.5, 0], [0, 0, 0.06])
    slab(red, [-0.1, 0, 0.32], [1.04, 0, 0], [0, w - 0.01, 0], [0, 0, 0.07])
    for (const s of [1, -1]) for (const x of [0.72, -0.72]) slab(dark, [x, s * 0.55, 0.13], [0.16, 0, 0], [0, 0.06, 0], [0, 0, 0.13], 'dD')
    for (const x of [0.2, -0.72]) {
      // One row: the seat's shell, its side panels, its padded back and cushion.
      shell(red, [[x - 0.4, 0.28], [x + 0.25, 0.28], [x + 0.22, 0.58], [x - 0.43, 0.58]], w, [0])
      for (const s of [1, -1]) {
        poly(red, [[x - 0.43, s * w, 0.58], [x + 0.22, s * w, 0.58], [x + 0.19, s * w, 0.92], [x - 0.47, s * w, 0.97]], [0, s, 0], true)
        poly(gold, [[x - 0.35, s * (w + 0.012), 0.37], [x + 0.16, s * (w + 0.012), 0.37], [x + 0.12, s * (w + 0.012), 0.82], [x - 0.38, s * (w + 0.012), 0.86]], [0, s, 0])
      }
      slab(red, [x - 0.45, 0, 0.84], [0.03, 0, 0], [0, w - 0.01, 0], [-0.035, 0, 0.28], 'd')
      slab(dark, [x - 0.4, 0, 0.92], [0.045, 0, 0], [0, w - 0.05, 0], [-0.06, 0, 0.26], 'd')
      slab(dark, [x - 0.12, 0, 0.6], [0.22, 0, 0.02], [0, w - 0.05, 0], [0, 0, 0.05], 'dbB')
    }
    // The cowl in front of the first row, with a padded rim.
    const cowl: P2[] = nose ? [[0.66, 0.24], [1.3, 0.24], [1.27, 0.5], [1.12, 0.78], [0.84, 0.99], [0.66, 0.99]] : [[0.62, 0.26], [1, 0.26], [1.18, 0.95], [0.86, 1], [0.66, 0.98]]
    shell(red, cowl, w)
    slab(dark, [nose ? 0.72 : 0.94, 0, 1.0], [0.1, 0, 0], [0, w - 0.02, 0], [0, 0, 0.04], 'd')
    if (nose) {
      // The plate and its gold edge, lifted off the shell along normals shared at the folds.
      const n = [1, 2, 3].map((i) => unit([cowl[i + 1][1] - cowl[i][1], 0, cowl[i][0] - cowl[i + 1][0]])), at = (i: number, y: number, h: number): V3 => add([cowl[i][0], y, cowl[i][1]], mul(unit(add(n[Math.max(0, i - 2)], n[Math.min(2, i - 1)])), h))
      for (let i = 1; i < 4; i++) for (const [p, y, h] of [[gold, 0.54, 0.012], [dark, 0.49, 0.026]] as [Part, number, number][]) poly(p, [at(i, y, h), at(i, -y, h), at(i + 1, -y, h), at(i + 1, y, h)], n[i - 1])
      for (const s of [1, -1]) poly(gold, [[0.74, s * (w + 0.012), 0.36], [1.18, s * (w + 0.012), 0.36], [1.14, s * (w + 0.012), 0.52], [1.02, s * (w + 0.012), 0.72], [0.74, s * (w + 0.012), 0.88]], [0, s, 0])
    }
    return [{ part: red, material: CAR }, { part: gold, material: GOLD }, { part: dark, material: MATS.black }]
  }
  const first = make(true), rest = make(false)
  return Array.from({ length: 6 }, (_, i) => (i ? rest : first))
}
async function build(file: string, fine: boolean, tris: number, bytes: number) {
  const keys = Object.keys(MATS) as Key[], P = Object.fromEntries(keys.map((k) => [k, new Part()])) as Parts
  track(P, fine); timber(P, fine)
  const bead = lamps(P, fine)
  buildings(P, fine, bead); signs(P, fine, bead)
  if (keys.some((k) => P[k].pos.some((v) => !Number.isFinite(v)))) throw new Error(`${file}: a vertex is not a number`)
  for (const k of keys) for (let i = 1; i < P[k].pos.length; i += 3) P[k].pos[i] = Math.max(0, P[k].pos[i])
  const parts = keys.filter((k) => P[k].triangles).map((k) => ({ part: P[k], material: MATS[k] })), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  const crest = F.reduce((a, b) => (b.p[2] > a.p[2] ? b : a)).s
  const run = fine ? train(F, trainCars(), { start: (STATION[0] + STATION[1]) / 2, lift: LIFT[0], crest, brake: COVER[0], creep: 4, chain: 2.6, losses: [0.016, 0], dwell: 10 }, { pitch: PITCH, base: 1.44, off: 0.05, twist: 1.5 }) : undefined
  if (run) console.log(run.report)
  const glb = writeGlb('Giant Dipper', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 21.7, trackLength: Math.round(N * STEP) }, run)
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
  if (triangles > tris || glb.length > bytes) throw new Error(`${file}: over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
}

/** Energy and smoothness, as coaster-kit.ts checks them. */
function check() {
  const top = F.reduce((m, f, i) => (f.p[2] > F[m].p[2] ? i : m), 0), deg = (a: number) => ((a * 180) / Math.PI).toFixed(1)
  let slow = Infinity, where = 0, fast = 0, steep = 0, bend = 0, roll = 0
  for (let k = 20; top + k < COVER[0] / STEP; k++) { const v = Math.sqrt(Math.max(0, 19.62 * (F[top].p[2] + 0.4 - 0.016 * k * STEP - F[top + k].p[2]))); if (v < slow) { slow = v; where = top + k } fast = Math.max(fast, v) }
  F.forEach((f, i) => { const g = F[wrap(i + 2)]; steep = Math.max(steep, -Math.asin(f.t[2])); bend = Math.max(bend, Math.acos(Math.min(1, dot(f.t, g.t)))); roll = Math.max(roll, Math.abs(Math.asin(f.left[2]) - Math.asin(g.left[2]))) })
  console.log(`track ${(N * STEP).toFixed(0)} m, crest ${(F[top].p[2] - G0).toFixed(1)} m over the ground, steepest ${deg(steep)}°, top speed ${(fast * 3.6).toFixed(0)} km/h, slowest ${(slow * 3.6).toFixed(0)} at s ${where * STEP}; bends ${deg(bend)}° and rolls ${deg(roll)}° per m at most`)
  if (slow < 3) throw new Error('the train would stall')
}
check()
await build('sd-giant-dipper.glb', false, 6500, 250_000)
await build('sd-giant-dipper.detail.glb', true, 40_000, 1_500_000)
