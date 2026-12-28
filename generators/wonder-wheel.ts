/**
 * Deno's Wonder Wheel, Coney Island — procedural, CC0-1.0, no textures.
 * bun generators/wonder-wheel.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east along the wheel, y north through it, z up, metres; origin
 * on the ground under the axle. Placed at bearing 6° (lidar fits 5.3°).
 *
 * An eccentric wheel of 1918–20: two faces of riveted steel, each a sixteen-
 * sided ladder rim on sixteen spokes, between two blue A-frame towers. Eight
 * white cars hang from the middle of every other rim side. Sixteen red or blue
 * cars roll on closed two-rail tracks, one per spoke, from a hairpin over a
 * rim corner to a hairpin just past the next spoke.
 *
 * Its name signs are lettered, as an exception to "famous signs only"
 * (STYLE.md): the user asked for this sweep, and the signs are named in the
 * landmark designation.
 *
 * Measured
 * - Lidar (NY_NewYorkCity, 2014, public domain), heights over the street:
 *   axle 21.75 m, rim corners at 20.0 m radius, so the rim tops out at 41.8 m.
 *   The published 150 ft (45.7 m) is not the height over the street; the
 *   designation report's wheel stood over a pit. The older model followed the
 *   published figure and stood 4 m too tall.
 *   Rings at 5.9, 9.5 and 12.2 m. The faces lean in, from 2.6 m off the middle
 *   at 6 m radius to 1.3 m at the rim. Tower legs 9.4 m either side of the
 *   axle at the ground, 5.5 m at 10.4 m, 3.0 m at 15.7 m, with cross-beams at
 *   those heights and at 5 m. Name signs: south 5.5 m wide, north 8.2 m. The
 *   street sign's boxes top out at 7.95 m.
 * - Photos, rectified on the rim's corners: braces, tracks, the cars' places
 *   on their tracks by angle, letters.
 *     "Wonder Wheel off-season 1a", Rhododendrites, CC BY-SA 4.0 (2016; south)
 *     "Wonder Wheel, Coney Island (June 2016)", MusikAnimal, CC BY-SA 4.0 (south)
 *     "Wonder Wheel - Coney Island ... October 3, 2023", Giorgio Galeotti, CC BY-SA 4.0 (south)
 *     "Wonder Wheel Coney Island July 2024", Kidfly182, CC BY 4.0 (south)
 *     "Wonder Wheel Coney Island July 2024 007", Kidfly182, CC BY 4.0 (north)
 *     "Wonder Wheel Coney Island 016", Kidfly182, CC BY-SA 4.0 (2022; from the west)
 *     "Coney Island Womder Wheel March 2025", Kidfly182, CC BY 4.0 (south)
 *     "Coney Island May 2026 07", Kidfly182, CC BY 4.0 (still standing, same colours)
 *     "Wonder Wheel sign (84111p)" and "Wonder Wheel (84116)", Rhododendrites,
 *       CC BY-SA 4.0 (2021; the street sign, square-on and at an angle)
 * - Published: "The Wonder Wheel", Landmarks Preservation Commission, LP-1708,
 *   1989 (counts, colours, the street sign's 7 ft wheel and 2 ft panels).
 *
 * Night, from "Wonder Wheel and Thunderbolt at night" (Amaury Laporte, CC BY
 * 4.0, 2025) and two of June 2016 (MusikAnimal, CC BY-SA 4.0): the north side
 * has red-pink neon round the rim, on every other spoke and in its letters.
 * The south side has warm white bulbs round the rim and in its letters. The
 * street sign has red letters and white tubes. The low model has no colour to
 * spare for bulbs, so all its coral steel glows, and it leaves out the street
 * sign, which is a few pixels wide at that distance.
 *
 * It turns in the detail model only (STYLE.md, "Animation"): the wheel is a
 * node at the axle and each car a child at its pivot that turns back to hang
 * plumb. Sliding cars also run along their tracks. A turn takes 90 s, against
 * the real ten minutes. At the foot of a turn a car's floor passes 0.4 m under
 * the street, as the real ones do in their pit; the map's ground and the
 * station building cover it. Clockwise seen from the south: photos show the cars on
 * the west side still out at the rim (rising) and those on the east side still
 * in at the hub (falling). Frame 0 is the low model's pose.
 *
 * Estimated: member widths, the towers' depth at the ground, the car's shape
 * under its roof, the street sign's box depth and the spacing of its frame.
 * Left out: the wire mesh on the cars, the thin rods inside the inner ring,
 * the floodlights, and a second bulb sign that stands on a building's roof by
 * the south underpass. The station building under the wheel
 * (way/248496318) stays drawn by the map. It replaces nothing: OSM maps the
 * wheel as a node.
 */
import { Part, axisAngle, cross, sub, writeGlb, type ChannelSpec, type MaterialSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { finish } from './palette'
import { arc, outlines, type Glyph, type Pt } from './outline-letters'

const TAU = Math.PI * 2, RAD = Math.PI / 180
const H = 21.75                       // axle height over the street
const R = 20                          // rim corners
const RINGS = [12.2, 9.5, 5.9]
const LOOP = 90                       // seconds a turn
/** Distance of a face's outer side from the mid-plane, at radius r. */
const lean = (r: number) => 3.15 - 0.095 * r

const M = {
  green: finish('wheel-green', 0x479f80, 0.6),
  coral: finish('wheel-coral', 0xee8068, 0.6),
  neon: finish('neon-wheel-coral', 0xea6456, 0.6),
  blue: finish('wheel-blue', 0x2064ae, 0.6),
  red: finish('car-red', 0xb3262d, 0.5),
  yellow: finish('car-yellow', 0xf0cb35, 0.5),
  cream: finish('car-cream', 0xe7e1d2, 0.5),
  letter: finish('letter-red', 0xcf3a40, 0.6),
  bulb: finish('lamp-bulb', 0xf0e2b8, 0.5),
  grey: finish('sign-grey', 0xb4b2aa, 0.6),
  signRed: finish('neon-sign-red', 0xcb3039, 0.6),
  tube: finish('neon-sign-white', 0xeef0e6, 0.5),
}
type Key = keyof typeof M
type Bag = Partial<Record<Key, Part>>
const into = (b: Bag, k: Key) => (b[k] ??= new Part())
const listed = (b: Bag): { part: Part; material: MaterialSpec }[] =>
  (Object.keys(M) as Key[]).filter((k) => b[k]?.triangles).map((k) => ({ part: b[k]!, material: M[k] }))

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))
const mix = (a: V3, b: V3, t: number): V3 => add(mul(a, 1 - t), mul(b, t))

/** A convex flat face, wound to look along `want`. */
function face(p: Part, pts: V3[], want: V3) {
  const q = dot(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])), want) >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}

/**
 * A straight steel member from a to b. `out` is roughly the way its front
 * looks; w is its width across, d its depth behind the line a–b.
 */
function bar(rest: Part, a: V3, b: V3, w: number, d: number, out: V3, o: { front?: Part; ends?: boolean; back?: boolean; w1?: number } = {}) {
  const T = unit(sub(b, a)), O = unit(sub(out, mul(T, dot(out, T)))), S = cross(T, O)
  const at = (p: V3, s: number, k: number, ww: number) => add(p, add(mul(S, s * ww / 2), mul(O, -k * d)))
  const w1 = o.w1 ?? w
  const A = [at(a, -1, 0, w), at(a, 1, 0, w), at(a, 1, 1, w), at(a, -1, 1, w)]
  const B = [at(b, -1, 0, w1), at(b, 1, 0, w1), at(b, 1, 1, w1), at(b, -1, 1, w1)]
  const N = [O, S, mul(O, -1), mul(S, -1)]
  for (let i = 0; i < 4; i++) {
    if (i === 2 && o.back === false) continue
    const j = (i + 1) % 4
    face(i === 0 ? o.front ?? rest : rest, [A[i], A[j], B[j], B[i]], N[i])
  }
  if (o.ends) { face(rest, A, mul(T, -1)); face(rest, B, T) }
}
/** A leaning post cut level at both ends: half-widths x and y at the foot and at the top. */
function post(p: Part, a: V3, b: V3, x0: number, y0: number, x1 = x0, y1 = y0) {
  const ring = (c: V3, x: number, y: number): V3[] => [[-x, -y], [x, -y], [x, y], [-x, y]].map(([u, v]) => [c[0] + u, c[1] + v, c[2]])
  const A = ring(a, x0, y0), B = ring(b, x1, y1), N: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
  for (let i = 0; i < 4; i++) face(p, [A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]], N[i])
}
/** A thin flat bar seen from both sides. */
function strap(p: Part, a: V3, b: V3, w: number, out: V3) {
  const S = mul(unit(cross(sub(b, a), out)), w / 2)
  const q = [add(a, S), add(b, S), sub(b, S), sub(a, S)]
  face(p, q, out); face(p, q, mul(out, -1))
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
  const c = (i: number, j: number, k: number): V3 => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0]
  if (!skip.includes('w')) face(p, [c(0, 0, 0), c(0, 1, 0), c(0, 1, 1), c(0, 0, 1)], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [c(1, 0, 0), c(1, 1, 0), c(1, 1, 1), c(1, 0, 1)], [1, 0, 0])
  if (!skip.includes('s')) face(p, [c(0, 0, 0), c(1, 0, 0), c(1, 0, 1), c(0, 0, 1)], [0, -1, 0])
  if (!skip.includes('n')) face(p, [c(0, 1, 0), c(1, 1, 0), c(1, 1, 1), c(0, 1, 1)], [0, 1, 0])
  if (!skip.includes('b')) face(p, [c(0, 0, 0), c(1, 0, 0), c(1, 1, 0), c(0, 1, 0)], [0, 0, -1])
  if (!skip.includes('t')) face(p, [c(0, 0, 1), c(1, 0, 1), c(1, 1, 1), c(0, 1, 1)], [0, 0, 1])
}
/** A drum about the y axis (radius r0 at y0, r1 at y1), closed at the ends asked for. */
function drum(p: Part, c: V3, r0: number, y0: number, r1: number, y1: number, n: number, ends = '') {
  const ring = (r: number, y: number) => Array.from({ length: n }, (_, i): V3 =>
    [c[0] + r * Math.cos(i / n * TAU), c[1] + y, c[2] + r * Math.sin(i / n * TAU)])
  const A = ring(r0, y0), B = ring(r1, y1), sy = Math.sign(y1 - y0)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, m = (i + 0.5) / n * TAU
    face(p, [A[i], A[j], B[j], B[i]], [Math.cos(m), 0, Math.sin(m)])
  }
  if (ends.includes('0')) face(p, A, [0, -sy, 0])
  if (ends.includes('1')) face(p, B, [0, sy, 0])
}
/** A light bulb: a small four-sided bead standing on a face that looks along `out`. */
function bead(p: Part, c: V3, r: number, out: V3) {
  const S = unit(cross(out, Math.abs(out[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), U = cross(S, out)
  const q = [add(c, mul(S, r)), add(c, mul(U, r)), add(c, mul(S, -r)), add(c, mul(U, -r))], tip = add(c, mul(out, r * 1.3))
  for (let i = 0; i < 4; i++) face(p, [q[i], q[(i + 1) % 4], tip], add(out, unit(sub(mix(q[i], q[(i + 1) % 4], 0.5), c))))
}

// --- Lettering ----------------------------------------------------------------
const meet = (a: Pt, b: Pt, c: Pt, d: Pt): Pt => {
  const k = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / ((b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]))
  return [a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1])]
}
/**
 * One sans-serif capital, w wide and 1 tall, of stroke t. `cut` draws bowls
 * with cut corners, as in the south sign's bulb letters; otherwise they are
 * round. `mid` is the height of the W's middle point.
 */
function capital(ch: string, w: number, t: number, o: { cut?: boolean; mid?: number; n?: number }): Glyph {
  const n = o.n ?? 6
  /** Right half of a bowl from (x, y0) round to (x, y1), reaching out to x1. */
  const bowl = (x: number, x1: number, y0: number, y1: number): Pt[] => {
    const r = Math.min((y1 - y0) / 2, o.cut ? 0.17 : 1), rx = Math.min(x1 - x, o.cut ? 0.17 : 1)
    if (o.cut) return [[x, y0], [x1 - rx, y0], [x1, y0 + r], [x1, y1 - r], [x1 - rx, y1], [x, y1]]
    const k = Math.min(x1 - x, (y1 - y0) / 2 * 0.9)
    return [[x, y0], ...arc([x1 - k, (y0 + y1) / 2], k, (y1 - y0) / 2, -90, 90, n), [x, y1]]
  }
  switch (ch) {
    case 'W': {
      const b1 = w * 0.29, b2 = w - b1, m = o.mid ?? 1, h = t / 2, c = w / 2
      return { ring: [[b1 - h, 0], [b1 + h, 0], meet([b1 + h, 0], [c + h, m], [b2 - h, 0], [c - h, m]), [b2 - h, 0], [b2 + h, 0], [w, 1], [w - t, 1],
        meet([w - t, 1], [b2 - h, 0], [b2 + h, 0], [c + h, m]), [c + h, m], [c - h, m], meet([t, 1], [b1 + h, 0], [b1 - h, 0], [c - h, m]), [t, 1], [0, 1]] }
    }
    case 'N': {
      const s = t * 1.15, k = t / (w - s)
      return { ring: [[0, 0], [t, 0], [t, 1 - k], [w - s, 0], [w, 0], [w, 1], [w - t, 1], [w - t, k], [s, 1], [0, 1]] }
    }
    case 'E': return { ring: [[0, 0], [w, 0], [w, t], [t, t], [t, 0.5 - t * 0.45], [w * 0.9, 0.5 - t * 0.45], [w * 0.9, 0.5 + t * 0.45], [t, 0.5 + t * 0.45], [t, 1 - t], [w, 1 - t], [w, 1], [0, 1]] }
    case 'H': return { ring: [[0, 0], [t, 0], [t, 0.5 - t * 0.45], [w - t, 0.5 - t * 0.45], [w - t, 0], [w, 0], [w, 1], [w - t, 1], [w - t, 0.5 + t * 0.45], [t, 0.5 + t * 0.45], [t, 1], [0, 1]] }
    case 'L': return { ring: [[0, 0], [w, 0], [w, t], [t, t], [t, 1], [0, 1]] }
    case 'T': return { ring: [[w / 2 - t / 2, 0], [w / 2 + t / 2, 0], [w / 2 + t / 2, 1 - t * 0.85], [w, 1 - t * 0.85], [w, 1], [0, 1], [0, 1 - t * 0.85], [w / 2 - t / 2, 1 - t * 0.85]] }
    case 'A': return { ring: [[0, 0], [t, 0], [t + 0.08, 0.2], [w - t - 0.08, 0.2], [w - t, 0], [w, 0], [w / 2 + t * 0.6, 1], [w / 2 - t * 0.6, 1]], holes: [[[t + 0.15, 0.38], [w - t - 0.15, 0.38], [w / 2, 0.8]]] }
    case 'C': return { ring: [...arc([w / 2, 0.5], w / 2, 0.5, 38, 322, 2 * n), ...arc([w / 2, 0.5], w / 2 - t, 0.5 - t * 0.9, 322, 38, 2 * n)] }
    case 'O': {
      const oval = (i: number): Pt[] => o.cut
        ? [[i, 0.17 + i * 0.35], [0.17 + i * 0.35, i], [w - 0.17 - i * 0.35, i], [w - i, 0.17 + i * 0.35], [w - i, 0.83 - i * 0.35], [w - 0.17 - i * 0.35, 1 - i], [0.17 + i * 0.35, 1 - i], [i, 0.83 - i * 0.35]]
        : arc([w / 2, 0.5], w / 2 - i, 0.5 - i * 0.92, 0, 360, 3 * n).slice(0, -1)
      return { ring: oval(0), holes: [oval(t)] }
    }
    case 'D': return { ring: bowl(0, w, 0, 1), holes: [bowl(t, w - t, t * 0.92, 1 - t * 0.92)] }
    case 'R': {
      const y = 0.42, by = bowl(0, w, y, 1)
      return { ring: [[0, 0], [t, 0], [t, y], [w * 0.52, y], [w - t * 1.05, 0], [w, 0], [w * 0.52 + t, y + 0.015], ...by.slice(o.cut ? 1 : 2)], holes: [bowl(t, w - t, y + t * 0.85, 1 - t * 0.85)] }
    }
  }
  throw new Error(ch)
}
type Placed = [string, number, number]   // letter, left and right edge in metres
type SignSpec = { rows: { y: number; letters: Placed[] }[]; h: number; t: number; cut?: boolean; mid?: number }
function letters(p: Part, s: SignSpec, place: (u: number, v: number, w: number) => V3, depth: number, flat: boolean, n: number, side?: Part) {
  for (const { y, letters } of s.rows) for (const [ch, u0, u1] of letters) {
    const g = capital(ch, (u1 - u0) / s.h, s.t / s.h, { ...s, n })
    outlines(p, [g], { depth, flat, side, place: (u, v, w) => place(u0 + u * s.h, y + v * s.h, w) })
  }
}
// Letter edges read from the photos, in metres from each sign's middle.
const SOUTH: SignSpec = { h: 1.25, t: 0.21, cut: true, mid: 0.78, rows: [
  { y: 21.2, letters: [['W', -2.75, -1.57], ['O', -1.44, -0.73], ['N', -0.54, 0.18], ['D', 0.38, 1.07], ['E', 1.28, 1.96], ['R', 2.07, 2.76]] },
  { y: 19.45, letters: [['W', -2.28, -1.11], ['H', -0.91, -0.22], ['E', -0.02, 0.67], ['E', 0.88, 1.55], ['L', 1.74, 2.42]] }] }
const NORTH: SignSpec = { h: 1.3, t: 0.23, mid: 0.97, rows: [
  { y: 21.2, letters: [['W', -4.05, -2.81], ['O', -2.45, -1.39], ['N', -1.02, -0.05], ['D', 0.34, 1.34], ['E', 1.72, 2.64], ['R', 3.03, 4.05]] },
  { y: 19.4, letters: [['W', -3.15, -1.93], ['H', -1.59, -0.61], ['E', -0.27, 0.64], ['E', 0.98, 1.89], ['L', 2.19, 3.07]] }] }

// --- The wheel ------------------------------------------------------------------
/** A point on the wheel, relative to the axle: a is the angle clockwise from the top, seen from the south. */
const at = (r: number, a: number, y: number): V3 => [r * Math.sin(a), y, r * Math.cos(a)]
const STEP = TAU / 16
/** Rim corners and spokes. At rest a rim side without a car is lowest, so the white cars clear the ground. */
const corner = (k: number) => (k + 0.5) * STEP

/**
 * Middle of a track, from the hairpin over its own rim corner to the one past
 * the next spoke: across (clockwise) and out from the axle, in metres, traced
 * from two rectified photos of the south face.
 */
const TRACK: Pt[] = [[0.07, 19.85], [-0.1, 19.1], [-0.08, 18.2], [0.35, 17.15], [1.1, 16.05], [2.2, 14.8], [3.25, 13.65], [4.15, 12.65], [4.9, 11.75], [5.35, 11.15]]
const GAUGE = 0.63                     // half the distance between a track's rails
const TRACK_Y = 0.99
const onTrack = ([u, r]: Pt, a: number, y: number): V3 => at(Math.hypot(u, r), a + Math.atan2(u, r), y)
/** The place on a track at radius r. */
function track(r: number): Pt {
  const q = TRACK.map((p) => Math.hypot(...p))
  for (let i = 1; i < q.length; i++) if (r >= q[i] || i === q.length - 1) {
    const t = Math.min(1, Math.max(0, (q[i - 1] - r) / (q[i - 1] - q[i])))
    return [TRACK[i - 1][0] + t * (TRACK[i][0] - TRACK[i - 1][0]), TRACK[i - 1][1] + t * (TRACK[i][1] - TRACK[i - 1][1])]
  }
  return TRACK[0]
}
/**
 * How far out a sliding car sits when its place is a degrees clockwise from
 * the top, read off photos of July 2024 and June 2016. It falls outward past
 * the east side and rolls back in as it climbs past the west side.
 */
const PLACE: Pt[] = [[-8, 12.4], [66, 12.5], [90, 13.2], [109, 14.2], [125, 16], [145, 18.6], [160, 19.7], [180, 19.85], [255, 19.85], [283, 18.2], [309, 16.2], [343, 13.2], [352, 12.4]]
function slideRadius(v: number) {
  let r = 16
  for (let k = 0; k < 40; k++) {
    const [u, q] = track(r)
    let d = (v + Math.atan2(u, q)) / RAD % 360
    if (d < 0) d += 360
    if (d > 352) d -= 360
    const i = Math.max(1, PLACE.findIndex((p) => p[0] >= d)), [a0, r0] = PLACE[i - 1], [a1, r1] = PLACE[i]
    r = (r + r0 + (r1 - r0) * (d - a0) / (a1 - a0)) / 2
  }
  return r
}

function wheel(b: Bag, low: boolean) {
  const green = into(b, 'green'), coral = low ? into(b, 'neon') : into(b, 'coral'), neon = into(b, 'neon')
  for (const s of [-1, 1]) {
    const out: V3 = [0, s, 0], north = s > 0
    const P = (r: number, a: number, back = 0) => at(r, a, s * (lean(r) - back))
    for (let k = 0; k < 16; k++) {
      const a = corner(k), z = corner(k + 1), tip = R - 0.15
      const side = (t: number, r: number, back = 0) => mix(P(r, a, back), P(r, z, back), t)
      // The rim: a ladder of two flanges and rungs, coral outside and green within.
      if (low) bar(green, P(R - 0.35, a), P(R - 0.35, z), 0.75, 0.35, out, { front: coral })
      else {
        for (const r of [R - 0.09, R - 0.62]) bar(green, P(r, a), P(r, z), 0.17, 0.3, out, { front: coral })
        for (let i = 1; i < 8; i++) strap(coral, side(i / 8, R - 0.6, 0.04), side(i / 8, R - 0.1, 0.04), i % 4 === 0 ? 0.5 : 0.22, out)
      }
      // Spokes, coral outside; on the north face every other one carries neon.
      bar(green, P(low ? 1.2 : 1.4, a), P(tip, a), low ? 0.42 : 0.27, low ? 0.3 : 0.2, out, { front: coral })
      if (!low && north) {
        for (let i = 0; i < 3; i++) bar(neon, side((i + 0.06) / 3, R - 0.09, -0.07), side((i + 0.94) / 3, R - 0.09, -0.07), 0.13, 0.09, out, { back: false, ends: true })
        if (k % 2 === 0) for (let i = 0; i < 4; i++) bar(neon, P(3.4 + i * 4.1, a, -0.07), P(7.2 + i * 4.1, a, -0.07), 0.13, 0.09, out, { back: false, ends: true })
      }
      if (!low && !north) for (let i = 0; i < 6; i++) bead(into(b, 'bulb'), side((i + 0.5) / 6, R - 0.35, -0.02), 0.13, out)
      // Rings, and the braces between the outer ring and the rim.
      for (const r of low ? [RINGS[0]] : RINGS) bar(green, P(r, a, 0.06), P(r, z, 0.06), low ? 0.32 : r > 12 ? 0.22 : 0.15, low ? 0.2 : 0.14, out)
      const N = (i: number) => P(RINGS[0], corner(k + i), 0.12)
      const mid = side(0.5, R - 0.6, 0.12)
      if (low) { strap(green, P(tip, a, 0.12), N(1), 0.3, out); strap(green, P(tip, a, 0.12), N(-1), 0.3, out) }
      else {
        for (const i of [1, -1]) bar(green, P(tip, a, 0.1), N(i), 0.15, 0.1, out)
        for (const i of [2, -1]) bar(green, mid, N(i), 0.12, 0.08, out)
        for (const [r, g] of [[tip - 0.12, 0.62], ...RINGS.map((r) => [r, 0.5])]) {
          const c = P(r, a, -0.02), u = mul(at(1, a, 0), g / 2), v = mul(at(1, a + Math.PI / 2, 0), g / 2)
          face(coral, [add(c, add(u, v)), add(c, sub(u, v)), sub(c, add(u, v)), sub(c, sub(u, v))], out)
        }
      }
      // The track over this corner.
      const y = s * TRACK_Y
      if (low) {
        const q = [0, 2, 4, 6, 9].map((i) => onTrack(TRACK[i], a, y))
        for (let i = 1; i < q.length; i++) strap(green, q[i - 1], q[i], 0.36, out)
      } else {
        const rail = (g: number) => TRACK.map(([u, r], i): Pt => {
          const p = TRACK[Math.max(0, i - 1)], n = TRACK[Math.min(TRACK.length - 1, i + 1)], l = Math.hypot(n[0] - p[0], n[1] - p[1])
          return [u - (n[1] - p[1]) / l * g, r + (n[0] - p[0]) / l * g]
        })
        const left = rail(-GAUGE), right = rail(GAUGE)
        const cap = (c: Pt, from: Pt): Pt[] => [1, 2, 3].map((i) => {
          const t = -i / 4 * Math.PI, x = from[0] - c[0], w = from[1] - c[1]
          return [c[0] + x * Math.cos(t) - w * Math.sin(t), c[1] + x * Math.sin(t) + w * Math.cos(t)]
        })
        const loop = [...right, ...cap(TRACK[TRACK.length - 1], right[right.length - 1]), ...left.reverse(), ...cap(TRACK[0], left[left.length - 1])]
        for (let i = 0; i < loop.length; i++) strap(green, onTrack(loop[i], a, y), onTrack(loop[(i + 1) % loop.length], a, y), 0.15, out)
      }
    }
    // Hub plate the spokes run into.
    drum(green, [0, 0, 0], 1.55, s * (lean(1) - 0.45), 1.55, s * (lean(1) - 0.05), low ? 10 : 16, '01')
  }
  drum(green, [0, 0, 0], 0.55, -2.7, 0.55, 2.7, low ? 6 : 10)
  if (low) return
  // Struts between the faces, and the drive's rack ring inside the south rim.
  for (let k = 0; k < 16; k++) {
    for (const r of [R - 0.35, RINGS[0], RINGS[2]]) bar(green, at(r, corner(k), -lean(r) + 0.25), at(r, corner(k), lean(r) - 0.25), 0.2, 0.16, at(1, corner(k), 0))
  }
  for (let i = 0; i < 64; i++) bar(green, at(R + 0.2, i / 64 * TAU, -0.8), at(R + 0.2, (i + 1) / 64 * TAU, -0.8), 0.12, 0.12, [0, -1, 0])
}

// --- The cars --------------------------------------------------------------------
/** A car hanging from its pivot at c: 2.1 m along the wheel, 1.7 m through it. */
function car(b: Bag, kind: 'red' | 'blue' | 'cream', low: boolean, c: V3 = [0, 0, 0]) {
  const p = into(b, kind), w = 1.06, d = 0.86, top = -0.12, bot = -2.2, sill = -1.18
  const ring = (z: number, ix: number, iy: number): V3[] =>
    [[-w + ix, -d + iy], [w - ix, -d + iy], [w - ix, d - iy], [-w + ix, d - iy]].map(([x, y]) => [c[0] + x, c[1] + y, c[2] + z])
  const wrap = (r: V3[][]) => r.slice(1).forEach((q, i) => q.forEach((_, k) => {
    const l = (k + 1) % 4
    face(p, [r[i][k], r[i][l], q[l], q[k]], [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][k] as V3)
  }))
  const tub = [ring(bot, 0.32, 0.12), ring(bot + 0.5, 0.05, 0), ring(sill, 0, 0)]
  if (low) {
    const roof = ring(top, 0.12, 0.12)
    wrap([...tub, roof]); face(p, roof, [0, 0, 1]); face(p, tub[0], [0, 0, -1])
  } else {
    wrap(tub); face(p, tub[0], [0, 0, -1]); face(p, tub[2].map((q) => sub(q, [0, 0, 0.4])), [0, 0, 1])
    const roof = [ring(top - 0.18, 0, 0), ring(top - 0.06, 0, 0), ring(top, 0.3, 0.25)]
    wrap(roof); face(p, roof[2], [0, 0, 1]); face(p, roof[0], [0, 0, -1])
    // Open sides between posts, where the real cars have wire mesh.
    for (const sy of [-1, 1]) for (const x of [-w + 0.05, -0.34, 0.34, w - 0.05])
      bar(p, [c[0] + x, c[1] + sy * d, c[2] + sill], [c[0] + x, c[1] + sy * d, c[2] + top - 0.18], 0.1, 0.1, [0, sy, 0])
    const hung = into(b, kind === 'cream' ? 'green' : kind)
    bar(hung, [c[0], c[1] - 1.02, c[2] + 0.1], [c[0], c[1] + 1.02, c[2] + 0.1], 0.5, 0.24, [0, 0, 1], { ends: true })
  }
  // Two yellow panels on each side of the coloured cars.
  if (kind !== 'cream') for (const sy of [-1, 1]) for (const x of [-0.56, 0.32]) {
    const X = c[0] + sy * -x, y = c[1] + sy * (d + 0.02)
    face(into(b, 'yellow'), [[X - 0.18, y, c[2] - 1.86], [X + 0.18, y, c[2] - 1.86], [X + 0.18, y, c[2] + sill - 0.03], [X - 0.18, y, c[2] + sill - 0.03]], [0, sy, 0])
  }
}

// --- The towers, their signs and the axle's gear wheels ---------------------------
function towers(b: Bag, low: boolean) {
  const blue = into(b, 'blue')
  // Outer edge of a leg at height z: along the wheel, and its near and far sides through it.
  const LEG: [number, number, number, number][] = [[0, 9.4, 4.3, 6.9], [5, 7.7, 4.15, 6.5], [10.4, 5.5, 4.0, 6.05], [15.7, 3.05, 3.85, 5.65], [19.3, 1.75, 3.75, 5.35]]
  const wide = [1.5, 1.4, 1.3, 1.15, 0.85]
  for (const s of [-1, 1]) {
    for (const e of [-1, 1]) for (let i = 1; i < LEG.length; i++) {
      const [z0, x0, n0, f0] = LEG[i - 1], [z1, x1, n1, f1] = LEG[i]
      if (low) {
        // Two broad posts a leg, so that sky shows through the tower.
        if (i % 2 === 0) continue
        const [zt, xt, nt, ft] = LEG[i + 1]
        for (const [q0, q1] of [[n0 + 0.35, nt + 0.35], [f0 - 0.35, ft - 0.35]]) {
          const taper = (z: number) => 0.55 - 0.008 * z
          post(blue, [e * (x0 - 0.55), s * q0, z0], [e * (xt - (i === 3 ? 0.4 : 0.55)), s * q1, zt], taper(z0), 0.35, taper(zt), 0.35)
        }
        continue
      }
      const w0 = wide[i - 1], w1 = wide[i]
      const c = (o: number, f: number, t: number): V3 => {
        const [x, w, n, g, z] = [x0 + (x1 - x0) * t, w0 + (w1 - w0) * t, n0 + (n1 - n0) * t, f0 + (f1 - f0) * t, z0 + (z1 - z0) * t]
        return [e * (o ? x : x - w), s * (f ? g : n), z]
      }
      for (const o of [0, 1]) for (const f of [0, 1]) post(blue, c(o, f, 0), c(o, f, 1), 0.11, 0.1)
      // Lacing: a zigzag on all four sides.
      const n = i === 4 ? 3 : 5
      for (let j = 0; j < n; j++) {
        const t = j / n, u = (j + 1) / n, flip = j % 2
        for (const f of [0, 1]) strap(blue, c(flip, f, t), c(1 - flip, f, u), 0.13, [0, s, 0])
        for (const o of [0, 1]) strap(blue, c(o, flip, t), c(o, 1 - flip, u), 0.13, [1, 0, 0])
      }
      // Gusset boxes where the cross-beams meet the legs.
      if (i < 4) {
        const x = [e * (x1 - w1 - 0.12), e * (x1 + 0.12)].sort((p, q) => p - q), y = [s * (n1 - 0.06), s * (f1 + 0.06)].sort((p, q) => p - q)
        box(blue, x[0], x[1], y[0], y[1], z1 - 0.5, z1 + 0.45)
      }
    }
    for (const i of low ? [2, 3] : [1, 2, 3]) {
      const [z, x, n, f] = LEG[i]
      if (low) bar(blue, [-x + 0.5, s * f, z], [x - 0.5, s * f, z], 0.7, 1.6, [0, s, 0])
      else for (const q of [f, n + 0.25]) bar(blue, [-x + 1, s * q, z], [x - 1, s * q, z], 0.42, 0.25, [0, s, 0])
      // Cross-bracing between the legs, below each beam.
      if (!low && i > 1) {
        const [zb, xb, , fb] = LEG[i - 1]
        for (const e of [-1, 1]) strap(blue, [e * (xb - 1.2), s * (fb - 0.1), zb + 0.4], [-e * (x - 1), s * (f - 0.1), z - 0.4], 0.16, [0, s, 0])
      }
    }
    // The housing under the axle's bearing, and the big gear wheel on the axle.
    const y = [s * 3.75, s * 5.35].sort((p, q) => p - q)
    box(blue, -1.75, 1.75, y[0], y[1], 19.1, 20.7, low ? 'b' : '')
    if (low) drum(blue, [0, 0, H], 1.25, s * 3.2, 1.25, s * 4.9, 10, '01')
    else {
      drum(blue, [0, 0, H], 0.5, s * 2.9, 0.5, s * 5.2, 8, '1')
      const g = 1.28, c: V3 = [0, 0, H]
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * TAU, z = (i + 1) / 16 * TAU, q = (r: number, t: number, yy: number) => add(c, at(r, t, s * yy))
        bar(blue, q(g - 0.12, a, 4.2), q(g - 0.12, z, 4.2), 0.26, 0.4, [0, s, 0])
        if (i % 2 === 0) bar(blue, q(0.4, a, 4.15), q(g - 0.2, a, 4.15), 0.12, 0.2, [0, s, 0])
      }
      box(blue, -0.6, 0.6, y[0], y[1], 20.7, 21.4, 'b')
    }
    // The name sign, on a light blue frame in front of the tower.
    const sign = s > 0 ? NORTH : SOUTH, Y = 5.75
    const place = (u: number, v: number, w: number): V3 => [-s * u, s * (Y + w), v]
    const paint = into(b, s > 0 || low ? 'neon' : 'letter')
    letters(paint, low ? { ...sign, t: sign.t * 1.25 } : sign, place, low ? 0.05 : 0.22, low, low ? 3 : 6)
    // Their blue backs, seen through the wheel from the other side.
    letters(blue, sign, (u, v, w) => place(u, v, -w), 0, true, low ? 3 : 6)
    for (const { y: v, letters: row } of sign.rows) {
      const x0 = row[0][1] - 0.12, x1 = row[row.length - 1][2] + 0.12, w = low ? 0.2 : 0.11
      for (const q of low ? [v - 0.12] : [v - 0.08, v + sign.h + 0.08]) bar(blue, place(x0, q, 0), place(x1, q, 0), w, w, [0, s, 0], { ends: true })
      if (low) continue
      for (const x of [x0, x1]) bar(blue, place(x, v - 0.1, 0), place(x, v + sign.h + 0.1, 0), 0.09, 0.09, [0, s, 0])
      // Arms back to the tower.
      for (const x of [-1.2, 1.2]) bar(blue, place(x, v - 0.08, -0.05), [-s * x, s * 5.1, v - 0.08], 0.14, 0.14, [0, 0, 1])
      if (s < 0) for (const [ch, u0, u1] of row) for (const [u, k] of bulbs(ch, (u1 - u0) / sign.h, sign.t / sign.h)) bead(into(b, 'bulb'), place(u0 + u * sign.h, v + k * sign.h, 0.23), 0.06, [0, s, 0])
    }
    if (low) continue
    // The flag under the letters: seven bands stand for the stripes.
    const flag = (u0: number, u1: number, v0: number, v1: number, w: number, k: Key) =>
      face(into(b, k), [place(u0, v0, w), place(u1, v0, w), place(u1, v1, w), place(u0, v1, w)], [0, s, 0])
    const fy = 17.8, fh = 1.3
    box(blue, -1.15, 1.15, Math.min(s * 5.45, s * 5.6), Math.max(s * 5.45, s * 5.6), fy - 0.06, fy + fh + 0.06)
    for (let i = 0; i < 7; i++) flag(-0.95, 0.95, fy + i * fh / 7, fy + (i + 1) * fh / 7, -0.13, i % 2 ? 'cream' : 'red')
    flag(-0.95, -0.15, fy + fh * 3 / 7, fy + fh, -0.11, 'blue')
  }
}
/** Bulbs along a letter's strokes. */
function bulbs(ch: string, w: number, t: number): Pt[] {
  const h = t / 2, l = h, r = w - h, b1 = w * 0.29, c = w / 2
  const S: Record<string, Pt[][]> = {
    W: [[[l, 1 - h], [b1, h], [c, 0.72], [w - b1, h], [r, 1 - h]]], N: [[[l, h], [l, 1 - h], [r, h], [r, 1 - h]]],
    O: [[[l, 0.2], [0.2, h], [w - 0.2, h], [r, 0.2], [r, 0.8], [w - 0.2, 1 - h], [0.2, 1 - h], [l, 0.8], [l, 0.21]]],
    D: [[[l, h], [w - 0.2, h], [r, 0.2], [r, 0.8], [w - 0.2, 1 - h], [l, 1 - h], [l, 0.12]]],
    E: [[[r, h], [l, h], [l, 1 - h], [r, 1 - h]], [[c, 0.5], [r - 0.04, 0.5]]], L: [[[r, h], [l, h], [l, 1 - h]]],
    H: [[[l, h], [l, 1 - h]], [[r, h], [r, 1 - h]], [[c, 0.5], [c + 0.01, 0.5]]],
    R: [[[l, h], [l, 1 - h], [w - 0.2, 1 - h], [r, 0.82], [r, 0.6], [c, 0.5], [r, h]]],
  }
  const out: Pt[] = []
  for (const path of S[ch]) for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.22))
    for (let j = i === 1 ? 0 : 1; j <= n; j++) out.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n])
  }
  return out
}

// --- The neon street sign on West 12th Street, of 1950 --------------------------------
/** Letter edges and heights in metres, from the square-on photo at 443 px to the metre (the wheel is 7 ft across). */
const STREET: SignSpec = { h: 0.58, t: 0.082, rows: [
  { y: 7.35, letters: [['W', -1.15, -0.72], ['O', -0.71, -0.31], ['N', -0.28, 0.04], ['D', 0.08, 0.44], ['E', 0.47, 0.75], ['R', 0.79, 1.16]] },
  { y: 4.56, letters: [['W', -1.06, -0.63], ['H', -0.55, -0.2], ['E', -0.11, 0.24], ['E', 0.32, 0.67], ['L', 0.75, 1.1]] }] }
const ENTRANCE: SignSpec = { h: 0.155, t: 0.042, rows: [{ y: 4.105, letters:
  [['E', -0.65, -0.52], ['N', -0.48, -0.32], ['T', -0.3, -0.15], ['R', -0.12, 0.03], ['A', 0.05, 0.22], ['N', 0.25, 0.41], ['C', 0.44, 0.61], ['E', 0.65, 0.78]] }] }
function streetSign(b: Bag) {
  const X = -35.8, Y = -14.1, D = 0.28, zc = 6.25, rd = 1.07
  const blue = into(b, 'blue'), shell = into(b, 'grey')
  for (const [z0, z1] of [[7.33, 7.95], [4.54, 5.15]]) {
    box(shell, X - 1.18, X + 1.18, Y - D, Y + D, z0, z1, 'sn')
    for (const s of [-1, 1]) face(blue, [[X - 1.18, Y + s * D, z0], [X + 1.18, Y + s * D, z0], [X + 1.18, Y + s * D, z1], [X - 1.18, Y + s * D, z1]], [0, s, 0])
  }
  drum(shell, [X, Y, zc], rd, -D, rd, D, 28, '01')
  box(shell, X - 0.93, X + 0.93, Y - 0.12, Y + 0.12, 4.0, 4.36, 'sn')
  for (const x of [-0.6, 0.6]) box(shell, X + x - 0.05, X + x + 0.05, Y - 0.1, Y + 0.1, 5.1, 7.4, 'tb')
  for (const s of [-1, 1]) {
    const place = (q: number) => (u: number, v: number, w: number): V3 => [X - s * u, Y + s * (q + w), v]
    face(into(b, 'cream'), [[X - 0.93, Y + s * 0.12, 4.0], [X + 0.93, Y + s * 0.12, 4.0], [X + 0.93, Y + s * 0.12, 4.36], [X - 0.93, Y + s * 0.12, 4.36]], [0, s, 0])
    letters(into(b, 'signRed'), STREET, place(D), 0.07, false, 7, shell)
    letters(into(b, 'signRed'), ENTRANCE, place(0.12), 0.015, true, 5)
    // The wheel: two ring tubes, a hub, twelve spokes and twelve little cars.
    const F = place(D), P = (r: number, a: number, w: number) => F(r * Math.sin(a), zc + r * Math.cos(a), w), tube = into(b, 'tube')
    const hoop = (r0: number, r1: number, n: number, w: number) => {
      for (let i = 0; i < n; i++) {
        const a = i / n * TAU, z = (i + 1) / n * TAU
        face(tube, [P(r0, a, w), P(r1, a, w), P(r1, z, w), P(r0, z, w)], [0, s, 0])
      }
    }
    hoop(rd - 0.055, rd - 0.025, 28, 0.03); hoop(0.51, 0.54, 20, 0.03); hoop(0.1, 0.13, 12, 0.03)
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * TAU, cu = 0.815 * Math.sin(a), cv = zc + 0.815 * Math.cos(a), k = (['blue', 'cream', 'red'] as const)[i % 3]
      const q = (x: number, y: number, w: number) => F(cu + x, cv + y, w)
      face(tube, [P(0.17, a - 0.06, 0.05), P(0.17, a + 0.06, 0.05), P(0.46, a + 0.022, 0.05), P(0.46, a - 0.022, 0.05)], [0, s, 0])
      const shape: Pt[] = [[-0.13, -0.18], [0.13, -0.18], [0.205, 0.05], [0.185, 0.095], [0.13, 0.12], [0.05, 0.13], [0.05, 0.17], [0.025, 0.2], [-0.025, 0.2], [-0.05, 0.17], [-0.05, 0.13], [-0.13, 0.12], [-0.185, 0.095], [-0.205, 0.05]]
      outlines(into(b, k), [{ ring: shape }], { depth: 0.04, side: shell, place: q })
      // Its outline, its post and its bench are tubes.
      const lines: [Pt, Pt][] = [[[-0.11, -0.15], [0.11, -0.15]], [[0.11, -0.15], [0.17, 0.04]], [[0.17, 0.04], [0.1, 0.095]], [[0.1, 0.095], [-0.1, 0.095]], [[-0.1, 0.095], [-0.17, 0.04]], [[-0.17, 0.04], [-0.11, -0.15]], [[0, 0.1], [0, -0.13]], [[-0.12, -0.08], [0.12, -0.08]]]
      for (const [m, n] of lines) {
        const l = Math.hypot(n[0] - m[0], n[1] - m[1]), x = (n[1] - m[1]) / l * 0.011, y = -(n[0] - m[0]) / l * 0.011
        face(tube, [q(m[0] + x, m[1] + y, 0.06), q(n[0] + x, n[1] + y, 0.06), q(n[0] - x, n[1] - y, 0.06), q(m[0] - x, m[1] - y, 0.06)], [0, s, 0])
      }
    }
  }
  // The blue frame it hangs from, running toward the wheel, with arrows on top.
  const g = 0.2, x0 = X + 1.45, xs = [x0, x0 + 4, x0 + 7]
  xs.forEach((x, i) => box(blue, x - g / 2, x + g / 2, Y - g / 2, Y + g / 2, 0, i ? 6 : 7.7, 'b'))
  for (const z of [5.9, 4.9, 2.9]) bar(blue, [x0, Y, z], [xs[2], Y, z], g, g * 0.8, [0, 0, 1])
  for (const z of [7.6, 4.95]) bar(blue, [X + 1.1, Y, z], [x0, Y, z], g, g * 0.8, [0, 0, 1])
  for (let i = 1; i < 3; i++) for (const [p, q] of [[2.9, 4.8], [4.8, 2.9]]) strap(blue, [xs[i - 1], Y, p], [xs[i], Y, q], 0.13, [0, 1, 0])
  for (let i = 0; i < 5; i++) {
    const u = x0 + 0.35 + i * 1.3, shape: Pt[] = [[0, 0.08], [0.6, 0.08], [0.6, 0], [0.9, 0.16], [0.6, 0.32], [0.6, 0.24], [0, 0.24]]
    for (const s of [-1, 1]) outlines(into(b, 'signRed'), [{ ring: shape }], { depth: 0.16, side: shell, place: (x, z, w) => [u + x, Y + s * w, 5.98 + z] })
  }
}

// --- Put together -----------------------------------------------------------------------
/** Where each car hangs, relative to the axle, when the wheel has turned by a. */
const FIXED = Array.from({ length: 8 }, (_, i) => corner(i * 2) + STEP / 2)
const kindOf = (k: number) => (k % 2 ? 'blue' as const : 'red' as const)
const slidePlace = (k: number, turn: number): V3 => {
  const p = track(slideRadius(corner(k) + turn))
  return onTrack(p, corner(k), 0)
}
const PIVOT = R * Math.cos(STEP / 2) + 0.35

const meta = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres, origin at ground', height: 41.8, bearing: 6 }
function report(name: string, glb: Uint8Array, drawn: Map<string, number>, limit: number) {
  const total = [...drawn.values()].reduce((a, b) => a + b, 0)
  console.log(`${name}: ${total} triangles, ${(glb.length / 1024).toFixed(0)} KB  (${[...drawn].map(([k, n]) => `${k} ${n}`).join(', ')})`)
  if (total > limit) throw new Error(`Triangle budget exceeded: ${total}`)
}
const count = (lists: { part: Part; material: MaterialSpec }[][]) => {
  const m = new Map<string, number>()
  for (const { part, material } of lists.flat()) m.set(material.name, (m.get(material.name) ?? 0) + part.triangles)
  return m
}

{ // The low model: one still mesh.
  const b: Bag = {}, turning: Bag = {}
  towers(b, true); wheel(turning, true)
  for (const a of FIXED) car(turning, 'cream', true, at(PIVOT, a, 0))
  for (let k = 0; k < 16; k++) car(turning, kindOf(k), true, slidePlace(k, 0))
  const parts = [...listed(b), ...listed(turning)]
  // Merge the turning parts into the still ones, lifted to the axle.
  const all: Bag = {}
  for (const [bag, dz] of [[b, 0], [turning, H]] as const) for (const k of Object.keys(bag) as Key[]) lift(bag[k]!, into(all, k), dz)
  const glb = writeGlb('Wonder Wheel', listed(all), meta)
  await Bun.write(new URL('../models/wonder-wheel.glb', import.meta.url), glb)
  report('low', glb, count([parts]), 5000)
}
{ // The close-up model: the wheel and its cars are nodes, and turn.
  const b: Bag = {}, w: Bag = {}
  towers(b, false); streetSign(b); wheel(w, false)
  const KEYS = 72, times = Array.from({ length: KEYS + 1 }, (_, i) => i / KEYS * LOOP), turn = times.map((_, i) => i / KEYS * TAU)
  // A right-handed turn about north carries the top toward the east: clockwise from the south.
  const spin: Quat[] = turn.map((a) => axisAngle([0, 1, 0], a)), plumb: Quat[] = turn.map((a) => axisAngle([0, 1, 0], -a))
  const nodes: NodeSpec[] = [{ name: 'wheel', translation: [0, 0, H], parts: listed(w) }]
  const channels: ChannelSpec[] = [{ node: 0, path: 'rotation', values: spin }]
  const kinds = Object.fromEntries((['red', 'blue', 'cream'] as const).map((k) => { const q: Bag = {}; car(q, k, false); return [k, listed(q)] }))
  FIXED.forEach((a, i) => {
    nodes.push({ name: `fixed-car-${i + 1}`, parent: 0, translation: at(PIVOT, a, 0), parts: kinds.cream })
    channels.push({ node: nodes.length - 1, path: 'rotation', values: plumb })
  })
  for (let k = 0; k < 16; k++) {
    const path = turn.map((a) => slidePlace(k, a))
    path[KEYS] = path[0]
    nodes.push({ name: `sliding-car-${k + 1}`, parent: 0, translation: path[0], parts: kinds[kindOf(k)] })
    channels.push({ node: nodes.length - 1, path: 'rotation', values: plumb }, { node: nodes.length - 1, path: 'translation', values: path })
  }
  const glb = writeGlb('Wonder Wheel', listed(b), meta, { nodes, animation: { name: 'turn', times, channels } })
  await Bun.write(new URL('../models/wonder-wheel.detail.glb', import.meta.url), glb)
  report('detail', glb, count([listed(b), ...nodes.map((n) => n.parts)]), 25000)
}

/** Copy a part's triangles into another, raised by dz. */
function lift(from: Part, to: Part, dz: number) {
  for (let i = 0; i < from.pos.length; i += 9) {
    // Parts hold glTF axes (x, up, south); back to the map frame to copy.
    const v = [0, 3, 6].map((o): V3 => [from.pos[i + o], -from.pos[i + o + 2], from.pos[i + o + 1] + dz])
    to.tri(v[0], v[1], v[2])
  }
}
