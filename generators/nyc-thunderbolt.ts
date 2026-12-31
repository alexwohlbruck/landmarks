/**
 * Thunderbolt, Luna Park, Coney Island, New York: procedural, CC0-1.0.
 * bun generators/nyc-thunderbolt.ts   (REPORT=1 for the speeds)
 * Writes models/nyc-thunderbolt.glb and models/nyc-thunderbolt.detail.glb.
 *
 * Zamperla's steel coaster of June 2014, not the wooden one of 1925. The ride
 * in order: station, U-turn by the boardwalk, vertical chain lift, 90 degree
 * drop, loop, zero-g roll to the left, Stengel dive, the high banked north
 * turn at Surf Avenue, two hills, a corkscrew to the right, a last hill, brakes.
 *
 * Frame: x east, y north, z up, metres; bearing 0; origin at the anchor
 * (40.5741951 N, 73.9822942 W). z = 0 here is the street, 2.4 m NAVD88; the
 * written model stands LOW higher, its bases run down to y = 0.
 *
 * How the track was measured. No height model shows this ride: NYC's lidar
 * (USGS NY_NewYorkCity, spring 2014) was flown while it was being built and
 * holds nothing of it above 12 m. So one closed curve of 109 points was fitted
 * at once to
 * - the track AND its shadow in two aerials (New York State ITS orthoimagery,
 *   2018 and 2024, public), with each year's sun and lean as unknowns: to
 *   0.1 to 0.3 m, in places 0.7 m along a shadow;
 * - the track in nine photos (4, 12, 11, 3, 25, 19, 20, 27, 49 in the working
 *   notes: marked * below), whose focal lengths come from their EXIF data: to
 *   2 to 4 pixels of 1920, about 0.1 to 0.2 m.
 * Nothing published went into the fit. It gives a track of 684 m (published
 * 681), a crest of 35.5 m at the spine and 36.2 m at the rails (35 m), 92 km/h
 * (90) and a 90 degree drop. The loop's top is 28.6 m over the street
 * (published 98.4 ft, 30.0 m) and the zero-g roll's 23 m (82 ft, 25 m).
 *
 * Against the old model: its zero-g roll was a spin in line and is now a
 * 23 m hill rolled over its top; its north turn was a hump at 24.5 m and is now the
 * leaning turn whose track tops out at 17 m; its "dive loop" after that turn
 * does not exist (the track runs back low from there over two hills); its
 * corkscrew was near the ground and tops out at 9.6 m. In plan its nodes were
 * up to 2.8 m off, half of them more than 0.7 m.
 *
 * Place. OSM's (ODbL) track nodes lie within 1.6 m of the fit, half of them
 * within 0.35 m, apart from a scribble at the lift. On two free-standing
 * buildings near by the lidar agrees with OSM to 0.4 m, and roofs in the
 * aerials lie about 0.5 m further south, part of it their lean. That is too
 * little and too unsure to move the ride by. Used from OSM: the station
 * way/405891529 and the ticket booth way/1017690947.
 *
 * Measured from the aerials' footings and by projection into the photos: the
 * frames of the loop, zero-g roll, Stengel dive and north turn, most columns,
 * the tower's corners, both pairs of blades, the platform, station and gate.
 * Four feet are moved up to 1.6 m so that every leg clears the trains.
 * Estimated: the roll through the zero-g roll and corkscrew (drawn to match
 * the photos' spine and rails), the short columns under low track, the
 * tower's rungs, the rails' and spine's section (rail gauge 1.15 m).
 *
 * Signs. The name is the best-known thing about the ride, so all of it is
 * lettered in the sign's own capitals, square-shouldered with cut corners,
 * beyond STYLE.md's "Famous signs": the two 23 m lightning-bolt blades on the
 * tower, the pair in a V at Surf Avenue, the pair on the gate, and the arched
 * name over it. In reality every letter is filled with red bulbs.
 * Night: no openly licensed night photo of this ride was found. The letters
 * are bulb signs and glow red; the white tower and gate are washed by the
 * floodlights the photos show on the tower's rungs and the gate's truss. The
 * strength of that light is a guess; the track is left dark.
 *
 * Photos (Wikimedia Commons), all evidence
 * - "Thunderbolt 2014-08-11 view from west.JPG" *, "... view from east.JPG" *,
 *   Qaswed, CC BY-SA 4.0
 * - "Thunderbolt roller coaster, Coney Island (June 2016).jpg" *, MusikAnimal,
 *   CC BY-SA 4.0
 * - "Thunderbolt Coney Island.jpg" *, "Thunderbolt Coney Island 2.jpg",
 *   Rhododendrites, CC BY-SA 4.0
 * - "Thunderbolt rollercoaster 2014 Coney Island.JPG", Steven Lek, CC BY-SA 4.0
 * - "Coney Island, old and new.jpg", Zeb Martin, CC BY-SA 4.0
 * - "Coney Island Brooklyn Jul 2019 06" *, "07" *, "17" *, "18", "19" *, "21",
 *   "26", "52", Epicgenius, CC BY-SA 4.0
 * - "Thunderbolt Coney Island August 2021 002", "003", Kidfly182, CC BY-SA 4.0;
 *   "Coney Island Brooklyn July 2024 027.jpg", Kidfly182, CC BY 4.0: still
 *   standing, the same name and colours
 * - "Coney Is Thunderbolt 01", "03" *, "04", Tdorante10, CC BY-SA 4.0
 *
 * The close-up model moves (STYLE.md, "Animation"): one car of nine seats runs the measured track
 * in a loop of about 75 s, empty, at the speed the energy check gives; lift,
 * station and brakes are paced by estimate. Frame 0 stands in the station.
 * Its form is from "Thunderbolt Coney Island.jpg" and
 * "TheUpsideDownCycloneRollerCoaster HopeLourieKillcoyne.jpg", CC BY-SA 4.0.
 *
 * Left out: fences along the street, the containers in the yard, the
 * header board's small print, the bulbs one by one, the lifeguard chair.
 * Doubts: the shed under the zero-g roll is seen from the street only; the
 * station's south end and the queue behind the gate are partly hidden.
 */
import type { TrackFrame } from './coaster-kit'
import { add, clearOf, dot, mul, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { Pen, strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { train, type CarParts } from './coaster-train'

/** Rail gauge, m. */
const GAUGE = 1.15
/** The street over the lowest map ground under the ride (tools/terrain.ts check). */
const LOW = 1.3
/** Where the chain runs, m along the track. */
const LIFT = [38, 80]
/**
 * The track, about every 3.5 m in ride order from the station: x, y and height
 * over the street of the middle of the track (half way between spine and rails),
 * then the roll in degrees (positive to the riders' left) and 1 where the lift,
 * drop and loop set it instead. From the fit described above.
 */
const PATH: number[][] = [
  [9.8, -104.07, 2.61, 0, 0], [10.06, -107.06, 2.61, 0, 0], [10.44, -111.04, 2.61, 0, 0], [10.75, -114.01, 2.6, 0, 0], [11.26, -118, 2.59, 0, 0], [12.01, -120.98, 2.59, 0, 0],
  [14.54, -123.8, 2.59, 0, 0], [17.36, -123.92, 2.61, 0, 0], [20.1, -121.34, 2.59, 0, 0], [20.57, -118.39, 2.46, 0, 0], [20.05, -114.39, 2.15, 0, 0], [19.5, -111.42, 1.9, 0, 0],
  [18.83, -107.45, 2.15, 0, 1], [18.39, -105.07, 3.57, 0, 1], [17.97, -103.68, 7.13, 0, 1], [17.81, -103.55, 10.19, 0, 1], [17.73, -103.58, 14.2, 0, 1], [17.71, -103.59, 17.19, 0, 1],
  [17.7, -103.54, 21.19, 0, 1], [17.63, -103.49, 24.18, 0, 1], [17.43, -103.43, 28.18, 0, 1], [17.41, -103.19, 31.23, 0, 1], [17.63, -101.44, 34.68, 0, 1], [17.67, -98.8, 35.71, 0, 1],
  [17.43, -95.57, 34.04, 0, 1], [17.24, -94.57, 31.24, 0, 1], [17.21, -94.56, 27.16, 0, 1], [17.28, -94.74, 24.17, 0, 1], [17.22, -94.68, 20.19, 0, 1], [17.1, -94.29, 17.22, 0, 1],
  [16.93, -93.12, 13.41, 0, 1], [16.78, -91.72, 10.76, 0, 1], [16.41, -89.23, 7.67, 0, 1], [16.05, -86.96, 5.74, 0, 1], [15.5, -83.54, 3.75, 0, 1], [15.08, -80.75, 2.73, 0, 1],
  [14.57, -76.85, 2.07, 0, 1], [14.21, -73.87, 2.1, 0, 1], [13.67, -69.99, 2.85, 0, 1], [13.22, -67.2, 3.87, 0, 1], [12.58, -63.65, 5.6, 0, 1], [12.09, -61.15, 7.2, 0, 1],
  [11.49, -58.41, 10, 0, 1], [11.16, -57, 12.62, 0, 1], [10.94, -56.03, 16.49, 0, 1], [10.89, -56.06, 19.48, 0, 1], [10.81, -57.28, 23.26, 0, 1], [10.8, -58.99, 25.72, 0, 1],
  [10.91, -62.17, 28.1, 0, 1], [10.99, -65.03, 28.95, 0, 1], [11.01, -68.99, 28.6, 0, 1], [11.01, -71.64, 27.25, 0, 1], [11.14, -74.3, 24.31, 0, 1], [11.25, -75.56, 21.59, 0, 1],
  [11.11, -76.28, 17.68, 0, 1], [10.76, -76.19, 14.7, 0, 1], [10.09, -75.29, 10.85, 0, 1], [9.62, -73.92, 8.25, 0, 1], [9.2, -71.12, 5.48, 0, 1], [8.91, -68.54, 3.97, 0, 1],
  [8.5, -64.82, 2.55, 0, 1], [8.27, -61.92, 1.82, 0, 1], [8.13, -57.95, 1.33, 0, 1], [8.15, -54.97, 1.47, 0, 1], [8.33, -51.08, 2.35, 0, 1], [8.56, -48.25, 3.35, 2, 0],
  [8.97, -44.62, 4.97, 10, 0], [9.26, -41.99, 6.39, 17, 0], [9.51, -38.67, 8.6, 28, 0], [9.57, -36.3, 10.44, 38, 0], [9.48, -33.22, 12.99, 52, 0], [9.25, -30.94, 14.92, 65, 0],
  [8.66, -27.93, 17.49, 84, 0], [7.93, -25.72, 19.39, 101, 0], [6.42, -22.83, 21.69, 128, 0], [4.83, -20.61, 22.91, 150, 0], [2.28, -17.6, 23.39, 182, 0], [0.43, -15.39, 22.7, 205, 0],
  [-1.58, -12.62, 20.65, 232, 0], [-2.7, -10.64, 18.67, 250, 0], [-3.78, -8.08, 15.8, 269, 0], [-4.44, -6.14, 13.61, 282, 0], [-5.24, -3.45, 10.76, 299, 0], [-5.75, -1.32, 8.7, 311, 0],
  [-6.19, 1.81, 6.27, 327, 0], [-6.31, 4.42, 4.8, 338, 0], [-6.25, 8.15, 3.38, 350, 0], [-6.07, 11.08, 2.74, 356, 0], [-5.62, 15.04, 2.41, 360, 0], [-5.18, 18, 2.52, 360, 0],
  [-4.57, 21.9, 3.18, 361, 0], [-4.17, 24.71, 4.13, 365, 0], [-3.7, 28.23, 5.96, 375, 0], [-3.28, 30.66, 7.66, 387, 0], [-2.67, 33.71, 10.18, 406, 0], [-2.28, 35.94, 12.15, 420, 0],
  [-1.93, 38.92, 14.8, 440, 0], [-1.84, 41.36, 16.54, 453, 0], [-1.96, 44.08, 17.77, 462, 0], [-2.5, 47.98, 18.26, 467, 0], [-3.15, 50.82, 17.65, 465, 0], [-4.29, 54.19, 15.84, 456, 0],
  [-5.29, 56.36, 14.03, 443, 0], [-6.79, 59.04, 11.47, 424, 0], [-8.01, 61.07, 9.63, 410, 0], [-9.66, 63.98, 7.44, 393, 0], [-10.84, 66.4, 6.13, 384, 0], [-12.32, 69.88, 4.83, 374, 0],
  [-13.34, 72.63, 4.19, 370, 0], [-14.56, 76.42, 3.83, 367, 0], [-15.3, 79.32, 4.02, 368, 0], [-15.99, 83.15, 4.89, 372, 0], [-16.29, 85.97, 5.88, 376, 0], [-16.4, 89.59, 7.57, 386, 0],
  [-16.22, 92.12, 9.16, 396, 0], [-15.55, 95.19, 11.63, 412, 0], [-14.7, 97.39, 13.48, 426, 0], [-13.13, 100.42, 15.58, 445, 0], [-11.97, 102.94, 16.67, 459, 0], [-10.84, 106.7, 17.25, 474, 0],
  [-10.3, 109.66, 17.22, 483, 0], [-9.97, 113.62, 16.79, 493, 0], [-10.18, 116.55, 16.17, 496, 0], [-11.41, 120.09, 14.82, 493, 0], [-13.07, 122, 13.27, 484, 0], [-15.75, 122.9, 10.53, 468, 0],
  [-17.66, 122.19, 8.35, 455, 0], [-19.54, 119.74, 5.88, 436, 0], [-20.24, 117.19, 4.47, 422, 0], [-20.27, 113.42, 3.15, 406, 0], [-19.69, 110.55, 2.54, 395, 0], [-18.18, 106.89, 2.06, 382, 0],
  [-16.62, 104.34, 1.86, 375, 0], [-14.36, 101.04, 1.75, 367, 0], [-12.64, 98.58, 1.73, 363, 0], [-10.46, 95.22, 1.77, 361, 0], [-9.07, 92.58, 1.98, 360, 0], [-7.59, 88.95, 2.75, 360, 0],
  [-6.72, 86.24, 3.7, 360, 0], [-5.9, 82.67, 5.29, 360, 0], [-5.51, 80.02, 6.65, 360, 0], [-5.11, 76.42, 8.35, 360, 0], [-4.73, 73.55, 9, 360, 0], [-4.11, 69.63, 8.66, 360, 0],
  [-3.7, 66.85, 7.64, 360, 0], [-3.22, 63.34, 5.78, 360, 0], [-2.87, 60.66, 4.47, 360, 0], [-2.38, 56.94, 3.08, 360, 0], [-2.01, 54.06, 2.33, 360, 0], [-1.53, 50.13, 1.85, 360, 0],
  [-1.17, 47.15, 1.91, 360, 0], [-0.66, 43.23, 2.52, 360, 0], [-0.29, 40.38, 3.35, 360, 0], [0.11, 36.68, 4.83, 360, 0], [0.41, 33.86, 5.82, 360, 0], [0.94, 29.96, 6.06, 360, 0],
  [1.39, 27.12, 5.27, 360, 0], [1.98, 23.55, 3.53, 360, 0], [2.4, 20.83, 2.32, 360, 0], [2.89, 16.99, 1.45, 357, 0], [3.19, 14.01, 1.56, 352, 0], [3.53, 10.17, 2.59, 335, 0],
  [3.69, 7.44, 3.82, 314, 0], [3.59, 3.98, 5.83, 279, 0], [3.09, 1.51, 7.47, 246, 0], [1.61, -1.7, 9.31, 195, 0], [0, -4.13, 9.8, 154, 0], [-2.02, -7.41, 8.9, 102, 0],
  [-2.84, -9.9, 7.47, 70, 0], [-2.88, -13.3, 5.38, 38, 0], [-2.6, -15.97, 4.01, 21, 0], [-2.23, -19.73, 2.7, 7, 0], [-1.88, -22.66, 2.31, 4, 0], [-1.29, -26.59, 2.68, 5, 0],
  [-0.89, -29.46, 3.47, 7, 0], [-0.41, -33.16, 4.9, 7, 0], [0.02, -35.93, 5.98, 5, 0], [0.72, -39.75, 6.9, 0, 0], [1.2, -42.68, 6.77, -5, 0], [1.74, -46.42, 5.51, -9, 0],
  [2.14, -49.1, 4.2, -8, 0], [2.74, -52.72, 2.6, -4, 0], [3.19, -55.57, 1.83, -1, 0], [3.71, -59.52, 1.64, 0, 0], [4.05, -62.5, 1.88, 0, 0], [4.51, -66.45, 2.28, 0, 0],
  [4.91, -69.42, 2.44, 0, 0], [5.53, -73.37, 2.41, 0, 0], [6.03, -76.33, 2.35, 0, 0], [6.72, -80.27, 2.35, 0, 0], [7.23, -83.23, 2.38, 0, 0], [7.86, -87.18, 2.43, 0, 0],
  [8.3, -90.15, 2.48, 0, 0], [8.82, -94.11, 2.55, 0, 0], [9.15, -97.09, 2.58, 0, 0], [9.53, -101.08, 2.6, 0, 0],
]

const STEP = 0.5
/** A smooth closed curve through the keys, by chord length (periodic cubic spline). */
function closed(v: number[], t: number[], T: number, wrap = 0) {
  const n = v.length, h = t.map((a, i) => (i + 1 < n ? t[i + 1] : T) - a), y = (i: number) => v[((i % n) + n) % n] + wrap * Math.floor(i / n), M = new Array(n).fill(0)
  for (let k = 0; k < 80; k++) for (let i = 0; i < n; i++) {
    const a = h[(i + n - 1) % n], b = h[i]
    M[i] = ((6 * ((y(i + 1) - y(i)) / b - (y(i) - y(i - 1)) / a)) - a * M[(i + n - 1) % n] - b * M[(i + 1) % n]) / (2 * (a + b))
  }
  return (s: number) => {
    let i = t.length - 1
    while (i > 0 && t[i] > s) i--
    const b = h[i], u = (s - t[i]) / b, w = 1 - u
    return w * y(i) + u * y(i + 1) + ((w ** 3 - w) * M[i] + (u ** 3 - u) * M[(i + 1) % n]) * b * b / 6
  }
}
/** From the measured middle of the track (half way between spine and rails) up to the rail heads, and down to the spine's axis. */
const RAIL = 0.5, SPINE = 0.33, RS = 0.24
function trackFrames(): TrackFrame[] {
  const t = [0]
  for (let i = 1; i < PATH.length; i++) t.push(t[i - 1] + Math.hypot(...[0, 1, 2].map((c) => PATH[i][c] - PATH[i - 1][c])))
  const T = t[t.length - 1] + Math.hypot(...[0, 1, 2].map((c) => PATH[0][c] - PATH[PATH.length - 1][c]))
  const f = [0, 1, 2].map((c) => closed(PATH.map((q) => q[c]), t, T)), n = Math.round(T / STEP), at = (i: number): V3 => { const s = ((((i % n) + n) % n) * T) / n; return [f[0](s), f[1](s), f[2](s)] }
  const roll = (s: number) => { let i = t.length - 1; while (i > 0 && t[i] > s) i--; const j = Math.min(i + 1, PATH.length - 1), u = i === j ? 0 : (s - t[i]) / (t[j] - t[i]), a = PATH[i][3], b = PATH[j][3]; return a + (b - a) * u * u * (3 - 2 * u) }
  return Array.from({ length: n }, (_, i) => {
    const s = (i * T) / n, c = at(i), dir = unit(sub(at(i + 1), at(i - 1)))
    let k = t.length - 1
    while (k > 0 && t[k] > s) k--
    let left: V3, up: V3
    // The lift, the drop and the loop lie in one upright plane, so the riders'
    // left never turns; everywhere else the roll is measured from level track.
    if (PATH[k][4]) { left = unit(sub(PLANE, mul(dir, dot(PLANE, dir)))); up = cross(dir, left) }
    else {
      const l0 = unit([-dir[1], dir[0], 0]), u0 = cross(dir, l0), a = (roll(s) * Math.PI) / 180
      up = add(mul(u0, Math.cos(a)), mul(l0, Math.sin(a))); left = add(mul(l0, Math.cos(a)), mul(u0, -Math.sin(a)))
    }
    return { p: add(c, mul(up, RAIL)), t: dir, left, up, s: i * STEP }
  })
}
/** The riders' left along the lift, drop and loop: west, turned 6 degrees with the plan. */
const PLANE: V3 = unit([-1, -0.1, 0])
const F = trackFrames(), N = F.length
const ring = (i: number) => ((i % N) + N) % N
const on = (f: TrackFrame, l: number, u: number) => add(f.p, add(mul(f.left, l), mul(f.up, u)))
const spine = (f: TrackFrame) => on(f, 0, -RAIL - SPINE)
const near = (x: number, y: number, z: number) => F.reduce((m, f, i) => (Math.hypot(...sub(f.p, [x, y, z])) < Math.hypot(...sub(F[m].p, [x, y, z])) ? i : m), 0)
const free = clearOf(F, { hw: 0.75, hi: 1.75, w: 1.3, depth: 1.05 })

/** Frames worth a cross-section: every `deg` of turn or 1.4 `deg` of roll, `far` m at most. */
function sections(deg: number, far: number) {
  const keep = [0], c = Math.cos((deg * Math.PI) / 180), r = Math.cos((1.4 * deg * Math.PI) / 180)
  for (let i = 1; i < N; i++) { const a = F[keep[keep.length - 1]], f = F[i]; if (f.s - a.s >= far || dot(a.t, f.t) < c || dot(a.up, f.up) < r) keep.push(i) }
  return [...keep, 0]
}

interface Parts { orange: Part; white: Part; red: Part; neon: Part; blue: Part; dark: Part }

/** Two rails on tapered plates over the big round spine, as Zamperla builds it. */
function fineTrack(P: Parts) {
  const keep = sections(8, 7)
  const pipe = (l: number, u: number, r: number, n: number) => {
    for (let i = 0; i + 1 < keep.length; i++) {
      const a = F[keep[i]], b = F[keep[i + 1]]
      const q = (f: TrackFrame, k: number): [V3, V3] => { const g = ((k + 0.5) / n) * 2 * Math.PI, m = add(mul(f.left, Math.cos(g)), mul(f.up, Math.sin(g))); return [add(on(f, l, u), mul(m, r)), m] }
      for (let k = 0; k < n; k++) {
        const [A, na] = q(a, k), [B, nb] = q(a, k + 1), [C, nc] = q(b, k + 1), [D, nd] = q(b, k)
        P.orange.tri(A, B, C, undefined, undefined, undefined, [na, nb, nc]); P.orange.tri(A, C, D, undefined, undefined, undefined, [na, nc, nd])
      }
    }
  }
  pipe(GAUGE / 2, -0.07, 0.075, 4); pipe(-GAUGE / 2, -0.07, 0.075, 4); pipe(0, -RAIL - SPINE, RS, 7)
  for (let k = 0; k * 2.5 < N; k++) {
    const f = F[Math.floor(k * 2.5)]
    for (const s of [1, -1]) {
      const q = [on(f, 0, -0.62), on(f, s * (GAUGE / 2), -0.1), on(f, s * 0.2, -0.95)]
      const w = [0.24, 0.07, 0.24], X = q.map((v, k) => add(v, mul(f.t, w[k]))), Y = q.map((v, k) => add(v, mul(f.t, -w[k])))
      poly(P.orange, X, f.t); poly(P.orange, Y, mul(f.t, -1))
      poly(P.orange, [X[0], X[1], Y[1], Y[0]], add(f.up, mul(f.left, -s))); poly(P.orange, [X[2], X[1], Y[1], Y[2]], add(mul(f.up, -1), mul(f.left, s)))
    }
  }
  // The lift chain in its dark guide, up the tower and over the crest.
  const lift = F.filter((f) => f.s > LIFT[0] && f.s < LIFT[1]).filter((_, i) => i % 6 === 0)
  for (let i = 0; i + 1 < lift.length; i++) {
    const a = lift[i], b = lift[i + 1]
    for (const [l0, u0, l1, u1, n] of [[0.17, -0.16, -0.17, -0.16, a.up], [0.17, -0.45, 0.17, -0.16, a.left], [-0.17, -0.16, -0.17, -0.45, mul(a.left, -1)]] as [number, number, number, number, V3][]) poly(P.dark, [on(a, l0, u0), on(b, l0, u0), on(b, l1, u1), on(a, l1, u1)], n)
  }
}
/** The low model's track: one broad ribbon on a keel, a little wider than the rails so that it reads. */
function broadTrack(P: Parts) {
  const keep = sections(11, 8), sec = (f: TrackFrame) => [on(f, 0.95, 0), on(f, -0.95, 0), on(f, -0.32, -1.1), on(f, 0.32, -1.1)]
  for (let i = 0; i + 1 < keep.length; i++) {
    const a = F[keep[i]], b = F[keep[i + 1]], A = sec(a), B = sec(b), nor = (f: TrackFrame): V3[] => [f.up, unit(add(mul(f.left, -1), mul(f.up, -0.5))), mul(f.up, -1), unit(add(f.left, mul(f.up, -0.5)))], n = nor(a), m = nor(b)
    for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; P.orange.tri(A[k], A[j], B[j], undefined, undefined, undefined, [n[k], n[k], m[k]]); P.orange.tri(A[k], B[j], B[k], undefined, undefined, undefined, [n[k], m[k], m[k]]) }
  }
}

const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'd') => slab(p, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [(x1 - x0) / 2, 0, 0], [0, (y1 - y0) / 2, 0], [0, 0, (z1 - z0) / 2], skip)
/** A tube from a to b. One that stands on the street (z = 0) runs on along its own line to the lowest map ground. */
const rod = (p: Part, a: V3, b: V3, r: number, n = 4, cap: boolean | 'both' = false) => tube(p, [a[2] === 0 ? add(a, mul(sub(a, b), LOW / b[2])) : a, b], [r, r], n, cap)

/**
 * A support of tubes: its feet (plan) all run to one head, and an arm ends on
 * the spine. `at` is the head; `hold` where on the track the arm ends (the
 * nearest point to the head when left out).
 */
interface Prop { feet: P2[]; at: V3; hold?: V3; r: number; tie?: number; join?: number }
const PROPS: Prop[] = [
  // The zero-g roll's two pairs, over the storage yard, and the frame on its far side.
  { feet: [[9.2, -25.8], [0.4, -30.2]], at: [9.1, -25.5, 20.4], hold: [7, -24.5, 20.5], r: 0.3 },
  { feet: [[10.5, -31.7], [4, -34.2]], at: [10.5, -31.8, 11.2], hold: [9.5, -33.6, 12.7], r: 0.3 },
  { feet: [[-4.7, -13.6], [5.2, -9.2]], at: [-4.5, -12.2, 19.6], hold: [-2.9, -10.5, 18.4], r: 0.28, tie: 8.7 },
  // The Stengel dive.
  { feet: [[-8.3, 32.6], [-1.2, 35.6]], at: [-1.7, 34.4, 10.4], r: 0.26 },
  { feet: [[-11.6, 60], [-5.7, 57.6]], at: [-6.3, 59.4, 11.4], r: 0.26 },
  { feet: [[-9, 61], [-8.1, 64.2]], at: [-8.6, 62.4, 8.2], r: 0.22 },
  // The climb to the north turn.
  { feet: [[-17.5, 82.2], [-14.9, 80.9]], at: [-16, 81.6, 3.7], r: 0.22 },
  { feet: [[-18.3, 89.5], [-15.1, 86]], at: [-16.1, 88.6, 6.4], r: 0.22 },
  { feet: [[-19.5, 96.8], [-13.2, 94.7]], at: [-14.3, 97.3, 12.2], r: 0.26 },
  // The north turn: every head stands outside the track, on its spine.
  { feet: [[-8.4, 111.5], [-16, 110.8]], at: [-8.6, 111.5, 18.4], hold: [-10.2, 110.2, 17.4], r: 0.28, join: 0.86 },
  { feet: [[-10.8, 121.3], [-16, 115.6]], at: [-10.8, 121.3, 15.4], hold: [-11.6, 120.4, 14.8], r: 0.28, join: 0.88 },
  { feet: [[-11, 127], [-15.6, 116]], at: [-13, 123.9, 13.4], r: 0.3 },
  { feet: [[-15.1, 125.6], [-16.2, 116]], at: [-16, 124, 9.9], r: 0.3 },
  { feet: [[-18, 125.4], [-16.6, 115.6]], at: [-18.3, 123.8, 8.6], r: 0.3 },
  { feet: [[-22.8, 122.4], [-18.3, 119.2]], at: [-20.4, 120.5, 5.9], r: 0.26 },
  { feet: [[-22.3, 116.6], [-18.8, 117.4]], at: [-20.9, 117.2, 4.0], r: 0.24 },
  // The hills and the corkscrew on the way back.
  { feet: [[-8, 79.3], [-3.7, 78]], at: [-5.3, 78.4, 6.2], r: 0.24 },
  { feet: [[-4.7, 67], [-4, 64.2]], at: [-3.7, 65.8, 5.9], r: 0.22 },
  { feet: [[0.6, 5], [4.8, 2.8]], at: [3.5, 2.8, 5.4], r: 0.24 },
  { feet: [[-4.6, -9.9], [0, -11.2]], at: [-2.9, -11.5, 5.3], r: 0.22 },
  { feet: [[-5.1, 5.3], [-7.6, 4.2]], at: [-6.3, 5, 3.4], r: 0.22 },
  { feet: [[-4.6, -1.8], [-7.8, -2.7]], at: [-5.8, -2.2, 7.6], r: 0.24 },
  // Under the pull-out.
  { feet: [[14.5, -89], [18.6, -88.4]], at: [16.3, -89, 6.7], r: 0.24 },
  { feet: [[13.8, -84.4], [17.6, -83.6]], at: [15.5, -84, 3.2], r: 0.22 },
]
/** Single columns, plan positions; each runs up to the spine over it. */
const POSTS: P2[] = [[-20.4, 112.6], [-19, 108.2], [-9.7, 94.6], [-7.1, 88.4], [3.9, 9.2], [-15.2, 75.7], [-12.9, 69.2], [0.5, 37.2], [0.9, 26.2], [-0.5, -32], [-1, -27.6]]

/** The dive's frame has its tie so much higher in the close-up model, over the car's shoulder bars. */
const TIE_UP = 0.5
function structure(P: Parts, fine: boolean) {
  const p = P.white, sides = fine ? 7 : 4, tops: V3[] = [], bad: string[] = []
  const pad = (x: number, y: number, r: number) => { if (fine) box(P.white, x - r, x + r, y - r, y + r, 0, 0.55) }
  const under = (f: TrackFrame) => on(f, 0, -RAIL - SPINE - RS * 0.6)
  const test = (a: V3, b: V3, r: number, i: number, what: string) => { if (!free([a, b], r, i, 5)) bad.push(what) }
  for (const s of PROPS) {
    const i = near(...(s.hold ?? s.at)), end = under(F[i]), head = s.at
    s.feet.forEach(([x, y], k) => {
      // The second leg of a tall frame joins the upright below its head.
      const to = k && s.join ? add([s.feet[0][0], s.feet[0][1], 0], mul(sub(head, [s.feet[0][0], s.feet[0][1], 0]), s.join)) : head
      rod(p, [x, y, 0], k ? to : add(to, mul(unit(sub(to, [x, y, 0])), s.r)), s.r, sides, !k); pad(x, y, s.r * 1.9); test([x, y, 0], to, s.r, i, `leg ${x},${y}`)
    })
    if (Math.hypot(...sub(end, head)) > 0.15) { rod(p, head, end, s.r * 0.85, sides, true); test(head, end, s.r * 0.85, i, `arm ${s.at}`) }
    if (s.tie) { const q = s.feet.map(([x, y]): V3 => add([x, y, 0], mul(sub(head, [x, y, 0]), (s.tie! + (fine ? TIE_UP : 0)) / head[2]))); rod(p, q[0], q[1], 0.15, sides) }
    tops.push(end)
  }
  // The level tie between the two uprights of the zero-g roll's pairs.
  rod(p, [9.2, -25.8, 7.6], [10.5, -31.7, 7.6], 0.16, sides)
  for (const [x, y] of POSTS) {
    const i = F.reduce((m, f, j) => { const q = under(f), w = under(F[m]); return Math.hypot(q[0] - x, q[1] - y) < Math.hypot(w[0] - x, w[1] - y) ? j : m }, 0), e = under(F[i])
    rod(p, [x, y, 0], e, 0.24, sides); pad(x, y, 0.45); test([x, y, 0], e, 0.24, i, `post ${x},${y}`); tops.push(e)
  }
  // The loop: at each end two raking legs to one head, and two more that
  // rise the other way to meet them, tied together and to the spine.
  const L: { out: P2[]; inn: P2[]; at: V3; hold: V3 }[] = [
    { out: [[12, -50], [3.6, -50.7]], inn: [[13.6, -60.3], [5.4, -61.4]], at: [10.9, -55, 22.8], hold: [10.9, -56.6, 22.4] },
    { out: [[13.2, -82.6], [9.7, -83.4]], inn: [[13, -72], [7.9, -73.2]], at: [11.1, -77.3, 21.9], hold: [11.2, -75.7, 21.4] },
  ]
  L.forEach(({ out, inn, at, hold }, e) => {
    const i = near(...hold)
    rod(p, at, under(F[i]), 0.22, sides, true); tops.push(under(F[i]))
    out.forEach((o, k) => {
      const foot: V3 = [o[0], o[1], 0], J = add(foot, mul(sub(at, foot), 0.76)), low: V3 = [inn[k][0], inn[k][1], 0]
      rod(p, foot, add(at, [k ? -0.25 : 0.25, 0, 0.3]), 0.27, sides, true); rod(p, low, J, 0.25, sides); pad(o[0], o[1], 0.55); pad(low[0], low[1], 0.5)
      test(foot, at, 0.27, i, `loop ${e} leg ${k}`); test(low, J, 0.25, i, `loop ${e} inner leg ${k}`)
      const a = (h: number) => add(foot, mul(sub(at, foot), h / at[2])), b = (h: number) => add(low, mul(sub(J, low), h / J[2]))
      for (const h of fine ? [5.5, 9.6] : [7.5]) rod(p, a(h), b(h), 0.16, sides)
      if (fine) { rod(p, a(2.2), b(5.5), 0.16, sides); rod(p, a(6.8), b(9.6), 0.16, sides); rod(p, a(10.6), b(13), 0.16, sides) }
      // Arms from the inner legs to the spine, on the nearer of the two strands.
      if (fine) for (const h of [5.5, 9.6, 13]) {
        const q = b(h), j = F.reduce((m, f, n) => (Math.abs(f.p[2] - h) < 2 && Math.hypot(...sub(under(f), q)) < Math.hypot(...sub(under(F[m]), q)) ? n : m), i), t = under(F[j])
        if (Math.hypot(...sub(t, q)) < 4 && free([q, t], 0.16, j, 5)) rod(p, q, t, 0.17, sides, true)
      }
    })
    if (fine) for (const h of [6, 12, 17]) { const [a, b] = out.map((o) => add([o[0], o[1], 0], mul(sub(at, [o[0], o[1], 0]), h / at[2]))); if (free([a, b], 0.14, i, 2)) rod(p, a, b, 0.14, sides) }
  })
  // Low track nobody holds yet: a short column, or a pair astride it, every 8 m or so.
  let bare = 0
  F.forEach((f, i) => {
    const q = under(f), h = q[2]
    if (tops.some((t) => Math.hypot(...sub(t, q)) < 5) || f.up[2] < 0.75 || h < 0.35 || h > 9 || inStation(q)) { bare = 0; return }
    bare += STEP
    if (bare < (fine ? 3 : 5)) return
    const w = h > 2.6 ? h * 0.28 : 0, l = unit([f.left[0], f.left[1], 0]), feet = w ? [add(q, mul(l, w)), add(q, mul(l, -w))] : [q]
    const legs = feet.map((g): V3 => [g[0], g[1], 0]), up = legs.map((g): [V3, V3] => [g, q])
    if (!up.every((g) => free(g, 0.2, i, 5))) return
    for (const g of up) { rod(p, g[0], g[1], 0.2, sides); pad(g[0][0], g[0][1], 0.4) }
    tops.push(q); bare = 0
  })
  tower(P, fine, sides)
  if (bad.length) console.log('in the way:', bad.join(' | '))
}

// The lift tower's four columns (model frame), and the levels of its rungs.
const TX = [15.9, 18.8], TY = [-103, -98.1], RUNGS = [3.8, 9.4, 15.4, 21.4, 27.3, 32.6]
function tower(P: Parts, fine: boolean, sides: number) {
  const p = P.white, c: P2[] = [[TX[0], TY[0]], [TX[1], TY[0]], [TX[1], TY[1]], [TX[0], TY[1]]]
  for (const [x, y] of c) { rod(p, [x, y, 0], [x, y, 32.9], fine ? 0.23 : 0.3, sides, true); if (fine) box(P.white, x - 0.5, x + 0.5, y - 0.5, y + 0.5, 0, 0.5) }
  c.forEach((a, k) => {
    const b = c[(k + 1) % 4]
    // The lift leans over the south side at the top: there the close-up model's rung lies lower, clear of the car's wheels.
    RUNGS.map((z, i) => (fine && !k && i === RUNGS.length - 1 ? z - 1.2 : z)).forEach((z, i, all) => {
      rod(p, [...a, z] as V3, [...b, z] as V3, fine ? 0.15 : 0.22, fine ? 5 : 4)
      const z0 = i ? all[i - 1] : 0.2, [u, v] = k % 2 ? [a, b] : [b, a]
      rod(p, [...u, z0] as V3, [...v, z] as V3, fine ? 0.13 : 0.2, fine ? 5 : 4)
    })
  })
  // Arms out to the lift's spine on the south side and the drop's on the north.
  for (const [y, zs] of [[TY[0], fine ? RUNGS.slice(1) : [9.4, 21.4]], [TY[1], fine ? [10.5, 14.5, 17.4, 20, 22.6, 25.2, 27.8, 30.4] : [13, 21.4]]] as [number, number[]][]) for (const z of zs) {
    const f = F[near(17.4, y + (y < -100 ? -0.5 : 3.5), z)], e = spine(f)
    for (const x of TX) rod(p, [x, y, z], [e[0], e[1], e[2]], 0.13, fine ? 5 : 4)
  }
  // Struts from the tower's foot to the pull-out, and the raking legs on its west side.
  for (const [x, z0, y1, z1] of [[TX[0], 0.6, -90.6, 7.6], [TX[1], 0.6, -90.6, 7.6], [TX[0], 4, -88, 4.9], [TX[1], 4, -88, 4.9]]) { const f = F[near(16.4, y1, z1 + 1)], e = spine(f); rod(p, [x, TY[1], z0], add(e, mul(f.up, -0.15)), 0.18, sides) }
  for (const [x, y, z] of [[12.6, -99.2, 14.4], [13.6, -102.3, 16.2]]) { rod(p, [x, y, 0], [TX[0], y > -100 ? TY[1] : TY[0], z], 0.17, sides); if (fine) box(P.white, x - 0.45, x + 0.45, y - 0.45, y + 0.45, 0, 0.5) }
  // The service platform on the north side of the head, with its railing.
  const [x0, x1, y0, y1, z] = [15, 19.6, -99.8, -95.9, 33.4]
  // The drop runs through the platform: two halves with the track's way between them.
  for (const [a, b] of [[x0, 16.3], [18.3, x1]]) {
    box(p, a, b, y0, y1, z, z + 0.25, '')
    if (fine) for (const h of [0.6, 1.15]) for (const [u, v] of [[[a, y0], [a, y1]], [[a, y1], [b, y1]], [[b, y1], [b, y0]]] as [P2, P2][]) rod(p, [...u, z + 0.25 + h] as V3, [...v, z + 0.25 + h] as V3, 0.05, 3)
    if (fine) for (const [x, y] of [[a, y0], [a, y1], [b, y1], [b, y0]]) rod(p, [x, y, z + 0.2], [x, y, z + 1.4], 0.05, 3)
  }
  // The box mast up the middle of the shaft, its ladder, and a floodlight at every rung.
  box(p, 16.95, 17.45, -101.6, -101.1, 0, 32.6)
  if (fine) {
    for (const x of [17.65, 18.1]) rod(p, [x, -100.9, 0], [x, -100.9, 33.4], 0.05, 3)
    for (let h = 1; h < 33; h += 1) rod(p, [17.65, -100.9, h], [18.1, -100.9, h], 0.05, 3)
  }
  for (const h of fine ? RUNGS.slice(0, 5) : [9.4, 21.4]) slab(P.dark, [17.2, -100.8, h + 0.4], [0.3, 0, 0], [0, 0.2, 0], [0, 0, 0.2])
}

// ------------------------------------------------------------- buildings ---
// The station (roof corners, ridge north to south); its floor stands on a concrete base.
const ROOF: P2[] = [[8.6, -119.6], [15.8, -118.2], [13.7, -103.5], [6.4, -104.5]], FLOOR = 2.15, EAVE = 5.8, RIDGE = 7.9
/** A point in the station: u 0..1 west to east, v 0..1 south to north. */
const inn = (u: number, v: number): P2 => { const s = (a: P2, b: P2, k: number): P2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; return s(s(ROOF[0], ROOF[3], v), s(ROOF[1], ROOF[2], v), u) }
const inStation = (q: V3) => q[1] < -103.3 && q[1] > -119.8 && q[0] < 15
/** An upright wall from a to b, faces both ways. */
function wall(p: Part, a: P2, b: P2, z0: number, z1: number, t = 0.12) {
  const d = unit([b[0] - a[0], b[1] - a[1], 0]), L = Math.hypot(b[0] - a[0], b[1] - a[1])
  slab(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (z0 + z1) / 2], mul(d, L / 2), [-d[1] * t, d[0] * t, 0], [0, 0, (z1 - z0) / 2])
}
function buildings(P: Parts, fine: boolean) {
  // Base either side of the train's trench.
  const f0 = F.filter((f) => f.p[1] < -103 && f.p[1] > -120 && f.p[0] < 13), un = (v: number) => { const y = inn(0.5, v)[1], f = f0.reduce((a, b) => (Math.abs(b.p[1] - y) < Math.abs(a.p[1] - y) ? b : a)); const w = inn(0, v), e = inn(1, v); return (f.p[0] - w[0]) / (e[0] - w[0]) }
  const u0 = un(0), u1 = un(1), g = 0.15
  const pier = (q: P2[]) => { walls(P.white, q, 0, FLOOR); poly(P.white, q.map(([x, y]): V3 => [x, y, FLOOR]), [0, 0, 1]) }
  pier([inn(0.03, 0.02), inn(u0 - g, 0.02), inn(u1 - g, 0.98), inn(0.03, 0.98)]); pier([inn(u0 + g, 0.02), inn(0.97, 0.02), inn(0.97, 0.98), inn(u1 + g, 0.98)])
  // Roof: two slopes with their soffits, orange gables.
  const at = (u: number, v: number, z: number): V3 => [...inn(u, v), z]
  for (const s of [0, 1]) {
    const q = [at(s, 0, EAVE), at(s, 1, EAVE), at(0.5, 1, RIDGE), at(0.5, 0, RIDGE)], n: V3 = [s ? 1 : -1, 0, 1.7]
    poly(P.blue, q, n); poly(P.white, q.map((v) => sub(v, [0, 0, 0.2])), mul(n, -1))
    poly(P.white, [at(s, 0, EAVE), at(s, 1, EAVE), at(s, 1, EAVE - 0.2), at(s, 0, EAVE - 0.2)], [n[0], 0, 0])
  }
  for (const v of [0, 1]) { const o: V3 = [0, v ? 1 : -1, 0]; poly(P.orange, [at(0.08, v ? 0.97 : 0.03, EAVE - 0.05), at(0.92, v ? 0.97 : 0.03, EAVE - 0.05), at(0.5, v ? 0.97 : 0.03, RIDGE - 0.25)], o, true); poly(P.white, [at(0, v, EAVE - 0.2), at(0.5, v, RIDGE - 0.2), at(0.5, v, RIDGE), at(0, v, EAVE)], o); poly(P.white, [at(0.5, v, RIDGE - 0.2), at(1, v, EAVE - 0.2), at(1, v, EAVE), at(0.5, v, RIDGE)], o) }
  // White posts on the open west side, beams over them, and the boarded east wall.
  for (const v of [0.05, 0.34, 0.63, 0.92]) { const [x, y] = inn(0.1, v); box(P.white, x - 0.2, x + 0.2, y - 0.2, y + 0.2, FLOOR, EAVE + 0.2) }
  for (const v of [0.05, 0.32]) { const [x, y] = inn(0.9, v); box(P.white, x - 0.2, x + 0.2, y - 0.2, y + 0.2, FLOOR, EAVE + 0.2) }
  wall(P.orange, inn(0.9, 0.36), inn(0.9, 0.95), FLOOR + 0.95, EAVE + 0.1); wall(P.blue, inn(0.9, 0.36), inn(0.9, 0.95), FLOOR, FLOOR + 0.95)
  if (fine) {
    for (const v of [0.36, 0.95]) { const [x, y] = inn(0.9, v); box(P.white, x - 0.17, x + 0.17, y - 0.17, y + 0.17, FLOOR, EAVE + 0.1) }
    // The black railing round the platform.
    for (const [a, b] of [[inn(0.04, 0.02), inn(0.04, 0.98)], [inn(0.04, 0.98), inn(u1 - g, 0.98)]] as [P2, P2][]) {
      const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.2)
      for (const h of [0.25, 1.1]) rod(P.dark, [...a, FLOOR + h] as V3, [...b, FLOOR + h] as V3, 0.05, 3)
      for (let i = 0; i <= n; i++) { const q: P2 = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]; rod(P.dark, [...q, FLOOR] as V3, [...q, FLOOR + 1.1] as V3, 0.05, 3) }
    }
    // The orange lattice along the brakes, between the station and the yard.
    const B = F.filter((f) => f.p[1] < -72 && f.p[1] > -103 && f.p[0] < 10 && f.p[2] < 5 && f.t[1] < 0)
    for (const s of [1, -1]) for (let i = 0; i + 3 < B.length; i += 3) { const a = B[i], b = B[i + 3], q = (f: TrackFrame, u: number) => on(f, s * 0.95, u); for (const u of [-0.35, -1.55]) rod(P.orange, q(a, u), q(b, u), 0.06, 3); rod(P.orange, q(a, -0.35), q(a, -1.55), 0.06, 3) }
  }
  // The storage track, askew under the drop.
  { const a: V3 = [11.1, -96.4, 2.3], b: V3 = [16.9, -90.6, 2.3], d = unit(sub(b, a)), n: V3 = [-d[1], d[0], 0]
    if (fine) { for (const s of [1, -1]) rod(P.orange, add(a, mul(n, s * GAUGE / 2)), add(b, mul(n, s * GAUGE / 2)), 0.08, 4, 'both'); rod(P.orange, sub(a, [0, 0, 0.75]), sub(b, [0, 0, 0.75]), RS, 6, 'both'); for (let i = 0; i < 9; i++) { const c = add(a, mul(d, 0.2 + i * 0.97)); slab(P.orange, sub(c, [0, 0, 0.3]), mul(n, GAUGE / 2), mul(d, 0.12), [0, 0, 0.2]) } }
    else slab(P.orange, sub(add(a, mul(sub(b, a), 0.5)), [0, 0, 0.45]), mul(d, 4.1), mul(n, 0.8), [0, 0, 0.45])
    for (const k of [0.15, 0.85]) { const c = add(a, mul(sub(b, a), k)); rod(P.white, [c[0], c[1], 0], sub(c, [0, 0, 0.8]), 0.2, fine ? 6 : 4) } }
  // The workshop shed under the zero-g roll: blue walls, a low hipped roof.
  { const [x0, x1, y0, y1] = [3.6, 8.3, -33.2, -28], q: P2[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], e = 0.3, c: V3 = [5.95, -30.6, 4.1]
    walls(P.blue, q, 0, 2.9); const r: V3[] = [[x0 - e, y0 - e, 2.8], [x1 + e, y0 - e, 2.8], [x1 + e, y1 + e, 2.8], [x0 - e, y1 + e, 2.8]]
    r.forEach((v, i) => { const w = r[(i + 1) % 4], m = sub(mul(add(v, w), 0.5), c); poly(P.dark, [v, w, c], [m[0], m[1], 4]) }); poly(P.dark, r, [0, 0, -1]) }
}

// ----------------------------------------------------------------- signs ---
/** The sign's own capitals: heavy, square-shouldered, corners cut; `w` is the letter's width for a cap height of 1, `s` its stroke. */
function glyph(c: string, w: number, s: number): Pt[][] {
  const h = s / 2, L = h, R = w - h, B = h, T = 1 - h, M = 0.5, k = Math.min(0.16, (w - s) * 0.26), p = new Pen()
  if (c === 'T') { p.moveTo([0, T]).lineTo([w, T]); p.moveTo([w / 2, T - h]).lineTo([w / 2, 0]) }
  if (c === 'H') { p.moveTo([L, 0]).lineTo([L, 1]); p.moveTo([R, 0]).lineTo([R, 1]); p.moveTo([L + h, M]).lineTo([R - h, M]) }
  if (c === 'U') p.moveTo([L, 1]).lineTo([L, B + k]).lineTo([L + k, B]).lineTo([R - k, B]).lineTo([R, B + k]).lineTo([R, 1])
  if (c === 'N') { p.moveTo([L, 0]).lineTo([L, 1]); p.moveTo([R, 0]).lineTo([R, 1]); p.moveTo([L, 1 - h * 0.8]).lineTo([R, h * 0.8]) }
  if (c === 'D') p.moveTo([L, B]).lineTo([L, T]).lineTo([R - k, T]).lineTo([R, T - k]).lineTo([R, B + k]).lineTo([R - k, B]).lineTo([L, B])
  if (c === 'E') { p.moveTo([w, T]).lineTo([L, T]).lineTo([L, B]).lineTo([w, B]); p.moveTo([L + h, M]).lineTo([w * 0.86, M]) }
  if (c === 'R') { p.moveTo([L, 0]).lineTo([L, T]).lineTo([R - k, T]).lineTo([R, T - k * 0.8]).lineTo([R, M + k * 0.55]).lineTo([R - k, M - 0.03]).lineTo([L + h, M - 0.03]); p.moveTo([w * 0.5, M - 0.03 - h]).lineTo([R, 0]) }
  if (c === 'B') { p.moveTo([L, B]).lineTo([L, T]).lineTo([R - k, T]).lineTo([R, T - k * 0.7]).lineTo([R, M + k * 0.7]).lineTo([R - k * 0.7, M]).lineTo([R, M - k * 0.7]).lineTo([R, B + k * 0.7]).lineTo([R - k, B]).lineTo([L, B]); p.moveTo([L + h, M]).lineTo([R - k, M]) }
  if (c === 'O') p.moveTo([L, B + k]).lineTo([L, T - k]).lineTo([L + k, T]).lineTo([R - k, T]).lineTo([R, T - k]).lineTo([R, B + k]).lineTo([R - k, B]).lineTo([L + k, B]).lineTo([L, B + k])
  if (c === 'L') p.moveTo([L, 1]).lineTo([L, B]).lineTo([w, B])
  return p.paths
}
const WORD = 'THUNDERBOLT'
// The blades' jagged outline: pieces [from, to, edge at the top, edge at the bottom] in letter pitches down from the top, left and right of the letters' axis.
const LEFT = [[0, 2.65, -0.68, -0.6], [2.65, 5.7, -0.52, -0.6], [5.7, 8.7, -0.5, -0.54], [8.7, 11.4, -0.47, -0.45], [11.4, 13.3, -0.34, -0.02]]
const RIGHT = [[0, 1.1, 0.78, 0.6], [1.1, 4.3, 0.72, 0.46], [4.3, 7.4, 0.58, 0.46], [7.4, 11.4, 0.56, 0.42], [11.4, 13.3, 0.42, 0.02]]
/** A lightning-bolt blade sign: white face with THUNDERBOLT stacked in red, red edges and back. `n` is the way it faces, `top` its head, `pitch` one letter's room, `slim` its width against that. */
function blade(P: Parts, at: P2, n: P2, top: number, pitch: number, thick: number, slim: number, fine: boolean) {
  const nn = unit([n[0], n[1], 0]), r: V3 = [-nn[1], nn[0], 0]
  const Q = (u: number, v: number, w: number): V3 => [at[0] + r[0] * u * slim * pitch + nn[0] * w, at[1] + r[1] * u * slim * pitch + nn[1] * w, top - v * pitch]
  const edge = (E: number[][], v: number, below: boolean) => { const e = E.find(([a, b]) => (below ? v >= a - 1e-6 && v < b - 1e-6 : v > a + 1e-6 && v <= b + 1e-6))!; return e[2] + ((e[3] - e[2]) * (v - e[0])) / (e[1] - e[0]) }
  const cuts = [...new Set([...LEFT, ...RIGHT].flatMap(([a, b]) => [a, b]))].sort((a, b) => a - b), down: V3 = [0, 0, -1]
  for (let i = 0; i + 1 < cuts.length; i++) {
    const a = cuts[i], b = cuts[i + 1], l0 = edge(LEFT, a, true), l1 = edge(LEFT, b, false), r0 = edge(RIGHT, a, true), r1 = edge(RIGHT, b, false), q: [number, number][] = [[l0, a], [r0, a], [r1, b], [l1, b]]
    poly(P.white, q.map(([u, v]) => Q(u, v, 0)), nn); poly(P.red, q.map(([u, v]) => Q(u, v, -thick)), mul(nn, -1))
    const side = (s: [number, number], e: [number, number], o: V3) => poly(P.red, [Q(...s, 0), Q(...e, 0), Q(...e, -thick), Q(...s, -thick)], o)
    side(q[0], q[3], mul(r, -1)); side(q[1], q[2], r)
    if (fine) { side(q[0], q[1], mul(down, -1)); side(q[3], q[2], down) }
  }
  const cap = 0.86, w = 0.78 * slim, wt = slim < 0.8 ? 0.17 : 0.2
  WORD.split('').forEach((c, i) => {
    const ww = c === 'L' || c === 'E' ? w * 0.92 : w
    strokes(P.neon, glyph(c, ww, wt), { lines: [wt / 2, 1 - wt / 2], width: wt, depth: 1, flat: !fine, place: (u, v, d) => Q(((u - ww / 2) * cap) / slim, 0.3 + i + (1 - v) * cap, 0.02 + d * 0.13 * Math.min(1.3, pitch)) })
  })
}

// The boardwalk gate: from its west post to its east post, facing the beach.
const GW: V3 = [10.0, -131.4, 0], GE: V3 = [24.1, -129.7, 0], BW = 1.9
function signs(P: Parts, fine: boolean) {
  const p = P.white, sides = 4
  // The tower's two blades, facing west and east from its north corners.
  blade(P, [TX[0] - 0.95, -99.3], [-1, 0], 33.6, 1.75, 0.22, 0.72, fine); blade(P, [TX[1] + 0.75, -98.9], [1, 0], 33.6, 1.75, 0.22, 0.72, fine)
  for (const s of [0, 1]) for (const z of fine ? RUNGS.slice(2) : [15.4, 27.3]) rod(p, [TX[s], TY[1], z], [TX[s] + (s ? 0.6 : -0.6), TY[1] - 0.4, z], 0.12, 4)
  // Surf Avenue: two blades back to back in a V, their box-steel stays running down to the south.
  {
    const c: P2 = [-21.4, 126.2], top = 12.7, a = 0.33, stays = [[-23.3, 122.6], [-18.7, 123.6]]
    for (const s of [-1, 1]) {
      const n: P2 = [s * Math.cos(a), Math.sin(a)], o: P2 = [c[0] + s * 0.32 , c[1] - 0.1]
      blade(P, o, n, top, 0.81, 0.16, 0.9, fine)
      const [x, y] = stays[s > 0 ? 1 : 0]
      rod(p, [x, y, 0], [x, y, 4.3], 0.16, 4, true); rod(p, [x, y, 4.2], [o[0], o[1], 4.2], 0.14, 4); rod(p, [x, y, 4.3], [o[0] - n[0] * 0.2, o[1], 8], 0.15, 4)
      const m: V3 = [x + (o[0] - x) * 0.45, y + (o[1] - y) * 0.45, 6]; rod(p, m, [o[0] - n[0] * 0.2, o[1], 11], 0.13, 4)
    }
    rod(p, [c[0], c[1], 0], [c[0], c[1], 11.8], 0.24, fine ? 6 : 4); if (fine) box(P.white, c[0] - 0.6, c[0] + 0.6, c[1] - 0.6, c[1] + 0.6, 0, 0.5)
  }
  // The gate.
  const d = unit(sub(GE, GW)), L = Math.hypot(...sub(GE, GW)), out: V3 = [d[1], -d[0], 0]
  const G = (u: number, z: number, w = 0): V3 => add(GW, [d[0] * u + out[0] * w, d[1] * u + out[1] * w, BW + z])
  const bar = (a: V3, b: V3, r: number) => rod(p, a, b, fine ? r : r * 1.3, sides)
  for (const [u, s] of [[0, -1], [L, 1]]) {
    slab(p, [...G(u, 0).slice(0, 2), (BW + 12.6) / 2] as V3, mul(d, 0.2), mul(out, 0.2), [0, 0, (BW + 12.6) / 2])
    const q = G(u + s * 0.45, 0); blade(P, [q[0], q[1]], [d[0] * s, d[1] * s], BW + 13.3, 0.81, 0.2, 0.9, fine)
    // Its rear frame: a post 4.5 m back, a beam and two stays.
    bar(G(u, -BW, -4.5), G(u, 4.1, -4.5), 0.14); bar(G(u, 4, -4.5), G(u, 4, 0), 0.13); bar(G(u, 4.1, -4.5), G(u, 9.2, 0), 0.14); bar(G(u, 6.3, -2.6), G(u, 12.2, 0), 0.12)
  }
  const mid = L / 2, CH = 6.75, rise = (u: number) => CH + 1.2 * (1 - ((u - mid) / 6.2) ** 2)
  slab(p, G(mid, 4.05), mul(d, mid), mul(out, 0.12), [0, 0, 0.14])
  const bays = 7
  for (let i = 0; i < bays; i++) {
    const a = (L * i) / bays, b = (L * (i + 1)) / bays
    bar(G(a, CH), G(b, CH), 0.09); bar(G(a, 4.1), G(b, CH), 0.08); bar(G(b, 4.1), G(a, CH), 0.08)
    if (i) bar(G(a, 4.1), G(a, rise(a)), 0.09)
    if (fine && i && i + 1 < bays) { const m = (a + b) / 2; bar(G(a, CH), G(m, rise(m)), 0.07); bar(G(b, CH), G(m, rise(m)), 0.07) }
  }
  const A = fine ? 12 : 8
  for (let i = 0; i < A; i++) { const a = mid - 6.2 + (12.4 * i) / A, b = mid - 6.2 + (12.4 * (i + 1)) / A; bar(G(a, rise(a), 0.1), G(b, rise(b), 0.1), 0.1) }
  // The arched name: red letters on a white panel cut round them. Their feet
  // follow the arch and their heads a flatter curve, so the end letters are taller.
  const step = 1.115, ww = 0.96
  const foot = (u: number) => rise(u) + 0.3, head = (u: number) => 9.95 - 0.5 * ((u - mid) / 5.6) ** 2
  WORD.split('').forEach((c, i) => {
    const u = mid + (i - 5) * step, place = (x: number, y: number, w: number): V3 => G(u + x, foot(u + x) + y * (head(u + x) - foot(u + x)), 0.3 + w)
    const q: P2[] = [[-step / 2, -0.13], [step / 2, -0.13], [step / 2, 1.08], [step / 2 - 0.14, 1.15], [-step / 2 + 0.14, 1.15], [-step / 2, 1.08]]
    poly(p, q.map(([x, y]) => place(x, y, 0)), out); poly(P.red, q.map(([x, y]) => place(x, y, -0.25)), mul(out, -1))
    q.forEach((a, k) => { const b = q[(k + 1) % 6]; if ((k === 1 && i < 10) || (k === 5 && i > 0) || (!fine && k !== 3)) return; const o = [b[1] - a[1], -(b[0] - a[0])]; poly(P.red, [place(...a, 0), place(...b, 0), place(...b, -0.25), place(...a, -0.25)], add(mul(d, o[0]), [0, 0, o[1]])) })
    // Drawn at a cap height of 1.7 m, so that the strokes keep an even weight.
    strokes(P.neon, glyph(c, ww / 1.7, 0.155), { lines: [0.0775, 0.9225], width: 0.155, depth: 0.14, flat: !fine, place: (x, y, w) => place(x * 1.7 - ww / 2, y, w + 0.02) })
  })
  // Header board, the ticket booth behind it with its door and window, the way in on the right.
  slab(P.orange, G(mid, 3.45, 0.12), mul(d, mid - 0.2), mul(out, 0.08), [0, 0, 0.42])
  slab(p, [...G(mid + 1.2, 0).slice(0, 2), (BW + 3.1) / 2] as V3, mul(d, 0.16), mul(out, 0.16), [0, 0, (BW + 3.1) / 2])
  const bx = 4.1, hw = 3.7
  slab(P.orange, G(bx, 2, -1.7), mul(d, hw), mul(out, 1.45), [0, 0, 1.1]); slab(P.blue, G(bx, 0.45, -1.7), mul(d, hw), mul(out, 1.45), [0, 0, 0.45], 'D'); slab(P.white, G(bx, -BW / 2, -1.7), mul(d, hw), mul(out, 1.45), [0, 0, BW / 2], 'Dd'); slab(p, G(bx, 3.15, -1.7), mul(d, hw + 0.12), mul(out, 1.57), [0, 0, 0.08])
  slab(P.dark, G(2.9, 1.1, -0.24), mul(d, 1), mul(out, 0.03), [0, 0, 1.1]); slab(P.dark, G(6.3, 1.75, -0.24), mul(d, 0.9), mul(out, 0.03), [0, 0, 0.7])
  if (fine) for (const [u, z, a, b] of [[2.9, 2.28, 1.15, 0.08], [6.3, 2.53, 1.05, 0.08], [6.3, 0.97, 1.05, 0.08]]) slab(p, G(u, z, -0.2), mul(d, a), mul(out, 0.08), [0, 0, b])
  // The four floodlights on the truss, aimed up at the name.
  for (const u of [1.1, 4.8, 8.7, 12.8]) slab(P.dark, G(u, 4.5, 0.75), mul(d, 0.24), mul(out, 0.14), [0, 0, 0.17])
  if (fine) for (const u of [1.1, 4.8, 8.7, 12.8]) rod(P.dark, G(u, 4.2, 0.1), G(u, 4.5, 0.7), 0.06, 3)
}

// ----------------------------------------------------------------- build ---
const COLOURS = {
  orange: finish('thunderbolt-orange', 0xe27a3c), white: PALETTE.trim, red: finish('thunderbolt-red', 0xb93a3c), neon: finish('neon-thunderbolt-red', 0xc7393f),
  blue: finish('thunderbolt-blue', 0x5b7fbf), dark: finish('thunderbolt-dark', 0x4a4f57),
}
/** What the floodlights reach: the tower from its own shaft, the gate from its truss, the rest barely. */
const lit = ([x, y, z]: V3) => (y < -126 ? 0.4 : x > 14.5 && y < -94 && y > -103.5 ? 0.35 : 0.08 * Math.max(0, 1 - z / 20))
/**
 * The train: one car, three rows of three, black with red seats edged in white
 * (Thunderbolt Coney Island.jpg, Rhododendrites). x forward, y left, z up from the rails.
 */
function car(): CarParts {
  const dark = new Part(), red = new Part(), white = new Part(), S = GAUGE / 2
  slab(dark, [0, 0, 0.42], [1.65, 0, 0], [0, 0.62, 0], [0, 0, 0.17])
  slab(dark, [1.72, 0, 0.62], [0.12, 0, 0], [0, 0.8, 0], [0, 0, 0.32])
  for (const s of [1, -1]) for (const x of [1.15, -1.15]) slab(dark, [x, s * (S + 0.06), 0.02], [0.3, 0, 0], [0, 0.1, 0], [0, 0, 0.24], s > 0 ? 'b' : 'B')
  for (const x of [0.95, -0.1, -1.15]) for (const y of [0.62, 0, -0.62]) {
    const w = 0.27, lean: V3 = [-0.14, 0, 0.42], front: V3 = [0.09, 0, 0.03]
    slab(red, [x + 0.12, y, 0.72], [0.3, 0, 0], [0, w, 0], [0, 0, 0.1], 'd')
    slab(red, [x - 0.3, y, 1.08], front, [0, w, 0], lean, 'd')
    slab(white, [x - 0.47, y, 1.6], front, [0, w * 0.75, 0], [-0.04, 0, 0.11], 'd')
    for (const s of [1, -1]) slab(dark, [x - 0.02, y + s * 0.16, 1.2], [0.26, 0, -0.1], [0, 0.04, 0], [0.02, 0, 0.05])
  }
  return [{ part: dark, material: COLOURS.dark }, { part: red, material: COLOURS.red }, { part: white, material: COLOURS.white }]
}
async function build(file: string, fine: boolean, tris: number, bytes: number) {
  const P = Object.fromEntries(Object.keys(COLOURS).map((k) => [k, new Part()])) as unknown as Parts
  if (fine) fineTrack(P)
  else broadTrack(P)
  structure(P, fine); buildings(P, fine); signs(P, fine)
  const parts = (Object.keys(COLOURS) as (keyof Parts)[]).map((k) => ({ part: P[k], material: k === 'white' ? { ...COLOURS[k], floodlight: lit } : COLOURS[k] }))
  // The street stands LOW over the lowest map ground under the ride: raise the
  // model by that and run whatever stood on the street down to y = 0.
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = part.pos[i] === 0 ? 0 : Math.max(0, part.pos[i] + LOW)
  const crest = F.reduce((m, f, i) => (f.p[2] > F[m].p[2] ? i : m), 0)
  const run = fine ? train(F, [car()], { start: 7.5, lift: LIFT[0], crest: F[crest].s, brake: F[near(4.3, -64, 2)].s, creep: 2, chain: 3, losses: [0.012, 0.0004], dwell: 8 }, { pitch: 3.4, base: 2.3, off: 0.05, twist: 1.5, raise: LOW }) : undefined
  if (run) console.log(run.report)
  const n = parts.reduce((s, { part }) => s + part.triangles, 0) + (run?.nodes ?? []).reduce((s, q) => s + q.parts.reduce((k, c) => k + c.part.triangles, 0), 0)
  console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  const glb = writeGlb('Thunderbolt', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 35, trackLength: 681 }, run)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  console.log(`${out}: ${n} triangles, ${glb.length} bytes`)
  if (n > tris || glb.length > bytes) throw new Error(`${file}: over budget`)
  await Bun.write(out, glb)
}

/** Energy and smoothness, as coaster-kit.ts checks them. */
function check() {
  const crest = F.reduce((m, f, i) => (f.p[2] > F[m].p[2] ? i : m), 0), brake = near(4.3, -64, 2)
  let head = F[crest].p[2] + 0.3, slow = Infinity, at = '', fast = 0, bend = 0, roll = 0, length = 0
  for (let k = 0; ring(crest + k) !== brake; k++) {
    const f = F[ring(crest + k)], e = head - f.p[2], v = Math.sqrt(Math.max(0, 19.62 * e))
    head -= STEP * (0.012 + 0.0004 * e)
    if (k > 16 && v < slow) { slow = v; at = f.p.map((c) => c.toFixed(0)).join(', ') }
    fast = Math.max(fast, v)
    if (process.env.REPORT && k % 20 === 0) console.log(`at ${f.p.map((c) => c.toFixed(1)).join(', ')}  ${(v * 3.6).toFixed(0)} km/h`)
  }
  F.forEach((f, i) => {
    const g = F[ring(i + 1)], up = unit(sub(g.up, mul(f.t, dot(g.up, f.t))))
    length += Math.hypot(...sub(sub(g.p, mul(g.up, RAIL)), sub(f.p, mul(f.up, RAIL))))
    bend = Math.max(bend, Math.acos(Math.min(1, dot(f.t, g.t))) / STEP); roll = Math.max(roll, Math.acos(Math.min(1, dot(f.up, up))) / STEP)
  })
  const deg = (a: number) => ((a * 180) / Math.PI).toFixed(1)
  console.log(`track ${length.toFixed(0)} m, crest ${F[crest].p[2].toFixed(1)} m, top speed ${(fast * 3.6).toFixed(0)} km/h, slowest ${(slow * 3.6).toFixed(0)} km/h at ${at}; tightest bend ${deg(bend)}°/m, fastest roll ${deg(roll)}°/m`)
  if (slow < 3) throw new Error('the train would stall')
}
check()
await build('nyc-thunderbolt.glb', false, 6500, 250_000)
await build('nyc-thunderbolt.detail.glb', true, 40_000, 1_500_000)
