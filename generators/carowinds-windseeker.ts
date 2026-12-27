/**
 * WindSeeker, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-windseeker.ts
 * writes models/carowinds-windseeker.glb and models/carowinds-windseeker.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * tower's axis. A Mondial Wind Seeker (opened March 2012): a slim painted
 * tower, a red cap, and a carriage that climbs it with 32 pairs of seats on
 * long hangers. y = 0 is the lowest map terrain under the model; the ride's
 * floor is G above it, and heights below are above that floor.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024, public domain), with
 *   the carriage up, and USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019 (2016,
 *   public domain), with it down and loading: the shaft (radius 1.75 m, no
 *   taper); the cap (3.6 m, 90.8 to 92.5 m) and beacon (94 m); the platform
 *   (88.3 m); 32 trusses with their chords, posts and rings; the rim (10.2 m
 *   out, 3.8 m above the carriage's foot); the seats (8.0 m below the rim,
 *   9.4 to 11 m out); both ends of the travel; the six shade sails and the
 *   booth's roof.
 * - The paint bands: from the nearly level 2023 photo "RipCord (Carowinds) 1"
 *   with its camera fitted to the lidar (about 0.5 m).
 * - OSM (ODbL): the sails' and booth's outlines (way/892430023,
 *   way/895691983). NC OneMap orthoimagery: the sails' colours, the booth's
 *   blue roof.
 * - Published (Wikipedia "WindSeeker"): 301 ft (91.7 m), 64 seats. The cap's
 *   crest measures 92.5 m.
 *
 * Photos (evidence; all on Wikimedia Commons, links in the catalog)
 * - Martin Lewison, "WindSeeker (Carowinds) 01", "02", "03", 2012, CC BY-SA
 *   2.0: the whole ride, the seats and hangers close up.
 * - mliu92, "Carolina Cobra 0522", "Windseeker 0680", "Shading 0696", "Light
 *   Show 0692", 2012, CC BY-SA 2.0: the carriage from below; the lights.
 * - Jeremy Thompson, "RipCord (Carowinds) 1", 2023, CC BY 2.0, and ThrillZing,
 *   "A Vortex train on the lift ...", October 2024, CC BY 4.0: today's paint.
 * - The identical ride elsewhere: Jonathan Goble, "WindSeeker upper structure
 *   with annotations", "WindSeeker stationary at Kings Island ...", "Kings
 *   Island WindSeeker at Night 2", CC BY-SA 3.0; Jeremy Thompson, "WindSeeker
 *   loading", CC BY 2.0; Chris Robart, "WindSeeker at Night Light Design 1",
 *   CC BY-SA 2.0.
 *
 * Estimated from photos: seat shells, S-bend, drive drum, railings, cabinets,
 * sheaves, the racks' places round the shaft (two seen in the 2023 photo, one
 * in lidar), the feeder channel's place. Invented: the booth's walls and window.
 *
 * It moves (see "Animation" in STYLE.md): the carriage is one node, and each
 * swing hangs from its own hinge. Frame 0 is up and flying, the way the ride
 * is known and seen from afar; at rest it is a bare pole with a low skirt.
 *
 * Night: LED tubes under the arms and along the hangers change colour all
 * evening (red, magenta, cyan, green and amber in the photos). They are drawn
 * in the paint they lie on, red arms and amber hangers, which is also one of
 * the ride's own schemes ("Light Design 1") and leaves the day look alone.
 * White lamps under the seats and on the sails' masts; floodlights on the
 * platform wash the shaft from above.
 *
 * Left out: the hoist cables, fences and queue rails, and the ride's sign,
 * which no open photo of Carowinds shows. No bare metal: everything is painted.
 *
 * Doubt: the lidar puts the axis 1 m east of the anchor, OSM's circle; the
 * anchor was kept.
 *
 * Shared with other rides: `bar`, `box`, `prism`, `poly`, `lathe`, `hoop`,
 * `sail`, `runUp`, `setRotations` and `swingAngle`. Importing writes nothing.
 */
import { Part, axisAngle, cross, sub, writeGlb, type ChannelSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { finish } from './palette'

export const TAU = Math.PI * 2
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))
/** Degrees counter-clockwise from east, as radians. */
export const deg = (d: number) => (d * Math.PI) / 180
/** A point at radius r, angle a (counter-clockwise from east), height z. */
export const P = (r: number, a: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]

/** A flat convex polygon turned to face `out`. */
export function poly(p: Part, pts: V3[], out: V3) {
  p.cap(pts, dot(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])), out) >= 0)
}

/** A flat-shaded convex solid between two matching polygons; `skip` ('a', 'b') drops end caps nobody sees. */
export function prism(p: Part, a: V3[], b: V3[], skip = '') {
  const all = [...a, ...b], c = mul(all.reduce(add, [0, 0, 0] as V3), 1 / all.length)
  const flat = (pts: V3[]) => poly(p, pts, sub(mul(pts.reduce(add, [0, 0, 0] as V3), 1 / pts.length), c))
  if (!skip.includes('a')) flat(a)
  if (!skip.includes('b')) flat(b)
  a.forEach((_, i) => { const j = (i + 1) % a.length; flat([a[i], a[j], b[j], b[i]]) })
}

/** A bar of radius w from a to b with 3 or 4 sides; open-ended unless `ends`. */
export function bar(p: Part, a: V3, b: V3, w: number, sides = 4, ends = false) {
  const d = unit(sub(b, a)), s = unit(Math.abs(d[2]) > 0.95 ? cross(d, [1, 0, 0]) : cross(d, [0, 0, 1])), u = cross(s, d)
  const k = sides === 4 ? w * Math.SQRT2 : w * 1.3
  const ring = (c: V3) => Array.from({ length: sides }, (_, i) => {
    const t = (i / sides) * TAU + (sides === 4 ? Math.PI / 4 : Math.PI / 2)
    return add(c, add(mul(s, k * Math.cos(t)), mul(u, k * Math.sin(t))))
  })
  prism(p, ring(a), ring(b), ends ? '' : 'ab')
}

/** An axis-aligned box; `skip` as in `prism` (a = bottom, b = top). */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
  prism(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], skip)
}

/**
 * A surface of revolution from [radius, z] points; the left of the profile is
 * the outside, so outer walls go up and roofs go inward. Smooth round the
 * axis, or faceted when `flat`. `pick(band, seg)` chooses the part, or none.
 */
export function lathe(prof: [number, number][], pick: (b: number, s: number) => Part | null, k: number, flat = false, a0 = 0) {
  for (let b = 0; b < prof.length - 1; b++) {
    const [r0, z0] = prof[b], [r1, z1] = prof[b + 1], l = Math.hypot(r1 - r0, z1 - z0) || 1
    const nr = (z1 - z0) / l, nz = -(r1 - r0) / l
    for (let s = 0; s < k; s++) {
      const part = pick(b, s)
      if (!part) continue
      const a = a0 + (s / k) * TAU, c = a0 + ((s + 1) / k) * TAU, m = (a + c) / 2
      const N = (x: number): V3 => { const t = flat ? m : x; return [nr * Math.cos(t), nr * Math.sin(t), nz] }
      const q = [P(r0, a, z0), P(r0, c, z0), P(r1, c, z1), P(r1, a, z1)]
      if (r0 > 0) part.tri(q[0], q[1], q[2], undefined, undefined, undefined, [N(a), N(c), N(c)])
      if (r1 > 0) part.tri(q[0], q[2], q[3], undefined, undefined, undefined, [N(a), N(c), N(a)])
    }
  }
}

/** A ring of `k` straight bars round the axis: a rim, a handrail, a gondola's hoop. */
export function hoop(p: Part, r: number, z: number, w: number, k: number, sides = 3, a0 = 0) {
  for (let i = 0; i < k; i++) bar(p, P(r, a0 + (i / k) * TAU, z), P(r, a0 + ((i + 1) / k) * TAU, z), w, sides)
}

/**
 * A stretched shade sail over four corners (in order round it), whose corners
 * alternate high and low so that the cloth is a saddle: `n` x `n` cells, both
 * sides drawn.
 */
export function sail(p: Part, c: [V3, V3, V3, V3], n: number) {
  const at = (u: number, v: number): V3 => add(add(mul(c[0], (1 - u) * (1 - v)), mul(c[1], u * (1 - v))), add(mul(c[2], u * v), mul(c[3], (1 - u) * v)))
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const q = [at(i / n, j / n), at((i + 1) / n, j / n), at((i + 1) / n, (j + 1) / n), at(i / n, (j + 1) / n)]
    for (const t of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) { poly(p, t, [0, 0, 1]); poly(p, t, [0, 0, -1]) }
  }
}

/** Progress (0 to 1) through a run of length T at time t, on a trapezoidal speed profile with ramps of `ramp` seconds. */
export function runUp(t: number, T: number, ramp: number) {
  const v = 1 / (T - ramp)
  if (t < ramp) return (v * t * t) / (2 * ramp)
  if (t > T - ramp) return 1 - (v * (T - t) ** 2) / (2 * ramp)
  return v * (t - ramp / 2)
}

/**
 * mesh.ts places a node but cannot turn it. This writes rotations into a
 * GLB's JSON, by node name (map frame (x, y, z) is glTF (x, z, -y)): a hinge
 * turned to face out from its place on a rim, or a swing hanging at an angle.
 */
export function setRotations(glb: Uint8Array, rotations: Map<string, Quat>): Uint8Array {
  const view = new DataView(glb.buffer, glb.byteOffset, glb.byteLength)
  const jsonLen = view.getUint32(12, true)
  const json = JSON.parse(new TextDecoder().decode(glb.subarray(20, 20 + jsonLen)))
  for (const node of json.nodes) {
    const q = rotations.get(node.name)
    if (q) node.rotation = [q[0], q[2], -q[1], q[3]]
  }
  let text = JSON.stringify(json)
  while (new TextEncoder().encode(text).length % 4) text += ' '
  const jsonBytes = new TextEncoder().encode(text), bin = glb.subarray(20 + jsonLen)
  const out = new Uint8Array(20 + jsonBytes.length + bin.length), o = new DataView(out.buffer)
  o.setUint32(0, 0x46546c67, true); o.setUint32(4, 2, true); o.setUint32(8, out.length, true)
  o.setUint32(12, jsonBytes.length, true); o.setUint32(16, 0x4e4f534a, true)
  out.set(jsonBytes, 20)
  out.set(bin, 20 + jsonBytes.length)
  return out
}

/** The tilt of a swing of length `l` hung at radius `r`, turning at `w` rad/s: tan(phi) = w^2 (r + l sin phi) / g. */
export function swingAngle(w: number, r: number, l: number) {
  let phi = 0
  for (let i = 0; i < 60; i++) phi = Math.atan((w * w * (r + l * Math.sin(phi))) / 9.81)
  return phi
}

// ------------------------------------------------------------ measured ----
/** The ride's floor above y = 0, the lowest map terrain under the model. */
const G = 0.7
const R = 1.75                                  // the shaft, the same from foot to head
const RIM_R = 10.2, RIM_Z = 3.8                 // the hinges, above the carriage's lowest ring
const TOP = 80.8, BOTTOM = 4.9                  // that ring's height, up (2024) and loading (2016)
const SWING_L = 7.4                             // hinge to the pair of seats' centre of mass
const ARMS = 32
const DECK = 88.3                               // the service platform under the cap

const M = {
  red: finish('ride-red', 0xc9443c),            // frame, cap, seat shells
  navy: finish('ride-blue', 0x3d4f96),          // the shaft's foot and head, seat cushions, booth
  sky: finish('ride-sky', 0x5fb0dd),            // light-blue bands and sails
  yellow: finish('ride-yellow', 0xdcd040),      // the yellow bands
  pale: finish('tower-silver', 0xd2d6da),       // the pale grey shaft, white sails, masts, platform
  rack: finish('rack-grey', 0x626c78),          // the guide racks
  neonArm: finish('neon-arm-red', 0xd9483d),    // light tubes under the arms, in the arms' red
  neonHanger: finish('neon-hanger-amber', 0xe6a043), // light tubes on the hangers, in their amber
  lamp: finish('lamp-seat', 0xd2d6da),          // the white lamp under each seat, and the sails' lamps
}
type K = keyof typeof M
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Record<K, Part>

// --------------------------------------------------------------- motion ----
/**
 * A 140 s loop, sampled every half second. The real cycle is about three
 * minutes; this is shortened mainly by trimming the waits.
 *
 * From frame 0, at the top spinning at full speed:
 *   0-10    held at the top, spinning, swings out
 *   10-50   down the tower, the spin dying away and the swings falling in
 *   50-75   stopped at the bottom, loading
 *   75-120  up the tower, starting to spin, the swings lifting partway
 *   120-128 at the top, spinning up to full speed; the swings fly out
 *   128-140 held at the top, back to frame 0
 *
 * Full speed is set for a 45 degree swing, then nudged so that a loop is an
 * even number of turns and the carriage comes back to frame 0.
 */
const LOOP = 140, DT = 0.5, RAMP = 6
const smooth = (x: number) => { const s = Math.min(1, Math.max(0, x)); return s * s * (3 - 2 * s) }
function lift(t: number) {
  if (t <= 10 || t >= 120) return TOP
  if (t < 50) return TOP + (BOTTOM - TOP) * runUp(t - 10, 40, RAMP)
  if (t <= 75) return BOTTOM
  return BOTTOM + (TOP - BOTTOM) * runUp(t - 75, 45, RAMP)
}
/** Spin speed as a fraction of full speed. */
function spin(t: number) {
  if (t <= 10) return 1
  if (t < 50) return 1 - smooth((t - 10) / 40)
  if (t <= 75) return 0
  if (t < 120) return 0.7 * smooth((t - 75) / 45)
  if (t < 128) return 0.7 + 0.3 * smooth((t - 120) / 8)
  return 1
}
const times = Array.from({ length: LOOP / DT + 1 }, (_, i) => i * DT)
const W45 = Math.sqrt(9.81 / (RIM_R + SWING_L * Math.SQRT1_2))
const steps = times.slice(1).map((t, i) => ((spin(times[i]) + spin(t)) / 2) * DT)
const area = steps.reduce((a, b) => a + b, 0)
const TURNS = Math.max(2, 2 * Math.round((W45 * area) / TAU / 2)), W_MAX = (TURNS * TAU) / area
const angles = [0]
for (const s of steps) angles.push(angles[angles.length - 1] + s * W_MAX)
const lifts: V3[] = times.map((t) => [0, 0, G + lift(t)])
const turn: Quat[] = angles.map((a) => axisAngle([0, 0, 1], a)) // counter-clockwise from above, the way the seats face
const tilt: Quat[] = times.map((t) => axisAngle([0, 1, 0], -swingAngle(W_MAX * spin(t), RIM_R, SWING_L)))

// ---------------------------------------------------------------- build ----
function build(detail: boolean) {
  const S = newSet(), C = newSet(), W = newSet()
  const z = (h: number) => h + G

  // ------------------------------------------------------------- tower ----
  // [top of band, paint]: the bands under the head mirror those over the foot.
  const bands: [number, K][] = [
    [12.9, 'navy'], [16.3, 'sky'], [17.9, 'yellow'], [19.2, 'sky'], [73.8, 'pale'],
    [75, 'sky'], [76.8, 'yellow'], [80.3, 'sky'], [DECK, 'navy'],
  ]
  const KS = detail ? 20 : 12
  lathe([[R, 0], ...bands.map(([h]): [number, number] => [R, z(h)])], (b) => S[bands[b][1]], KS)
  if (detail) {
    for (const h of [16.3, 17.9, 75, 76.8]) lathe([[R + 0.02, z(h - 0.09)], [R + 0.02, z(h + 0.09)]], () => S.navy, KS)
    lathe([[2.35, 0], [2.35, z(0.3)], [R, z(0.3)]], () => S.navy, KS) // the foot's flange
    // Three guide racks, and the pale channel that feeds the carriage power.
    for (const d of [35, 124, 305]) {
      const a = deg(d), o = P(1, a, 0), t: V3 = [-o[1], o[0], 0]
      const at = (s: number, r: number, h: number) => add(add(mul(o, r), mul(t, s)), [0, 0, z(h)])
      for (const s of [-0.2, 0.2]) bar(S.rack, at(s, R + 0.1, 0.3), at(s, R + 0.1, DECK), 0.05, 3)
      for (let h = 1.5; h < DECK; h += 2.2) bar(S.rack, at(-0.2, R + 0.12, h), at(0.2, R + 0.12, h), 0.07, 3)
    }
    const a = deg(215), o = P(1, a, 0), t: V3 = [-o[1], o[0], 0]
    const c = [[-0.2, R - 0.05], [0.2, R - 0.05], [0.2, R + 0.25], [-0.2, R + 0.25]].map(([s, r]) => add(mul(o, r), mul(t, s)))
    prism(S.pale, c.map((q) => add(q, [0, 0, z(0.3)])), c.map((q) => add(q, [0, 0, z(DECK)])), 'ab')
  }

  // ------------------------------------------- platform, cap and beacon ----
  const KC = detail ? 16 : 12, A0 = TAU / 32
  lathe([[R - 0.1, z(DECK)], [3.1, z(DECK)], [3.1, z(DECK + 0.3)], [0.85, z(DECK + 0.3)]], () => S.pale, KC, true, A0)
  lathe([[0.9, z(DECK + 0.3)], [0.9, z(89.7)], [3.55, z(90.65)], [3.6, z(91.2)], [0.95, z(92)], [0.8, z(92.4)], [0, z(92.4)]], () => S.red, KC, true, A0)
  if (detail) {
    for (const h of [0.75, 1.3]) hoop(S.pale, 3.02, z(DECK + h), 0.035, KC, 3, A0)
    for (let i = 0; i < KC; i++) bar(S.pale, P(3.02, A0 + (i / KC) * TAU, z(DECK + 0.3)), P(3.02, A0 + (i / KC) * TAU, z(DECK + 1.3)), 0.035, 3)
    for (let i = 0; i < 4; i++) { // the hoist's yellow sheaves, and the floodlights between them
      const a = deg(80 + i * 90), o = P(1, a, 0), t: V3 = [-o[1], o[0], 0], c = P(2.75, a, z(DECK - 0.35))
      const disc = (d: number) => Array.from({ length: 8 }, (_, k) => add(add(c, mul(o, d)), add(mul(t, 0.42 * Math.cos((k / 8) * TAU)), [0, 0, 0.42 * Math.sin((k / 8) * TAU)])))
      prism(S.yellow, disc(-0.08), disc(0.08))
      for (const d of [-28, 28]) {
        const f = P(3.2, a + deg(d), z(DECK - 0.02))
        box(S.rack, f[0] - 0.22, f[0] + 0.22, f[1] - 0.22, f[1] + 0.22, f[2] - 0.25, f[2] + 0.15)
        box(S.lamp, f[0] - 0.18, f[0] + 0.18, f[1] - 0.18, f[1] + 0.18, f[2] - 0.32, f[2] - 0.2, 'b')
      }
    }
    for (const h of [92.85, 93.3]) hoop(S.pale, 0.65, z(h), 0.035, 6)
    for (let i = 0; i < 6; i++) bar(S.pale, P(0.65, (i / 6) * TAU, z(92.4)), P(0.65, (i / 6) * TAU, z(93.3)), 0.035, 3)
  }
  bar(S.pale, [0.3, 0, z(92.4)], [0.3, 0, z(93.6)], detail ? 0.07 : 0.14, detail ? 4 : 3)
  if (detail) box(S.rack, 0.14, 0.46, -0.16, 0.16, z(93.55), z(94))

  // ---------------------------------------------------------- carriage ----
  // Authored about its pivot: the axis, at the underside of the lowest ring.
  // 32 trusses run out to the rim, one to each pair of seats.
  const KD = detail ? 32 : 16
  lathe([[2.1, 0], [3.5, 0], [3.5, 0.22], [2.1, 0.22]], () => C.red, KD)                 // the walkway
  lathe([[2.1, 1.65], [3.05, 1.65], [3.05, 2.85], [2.45, 2.85], [2.45, 4.3], [2.05, 4.3]], () => C.red, KD) // drive drum and neck
  if (detail) {
    lathe([[2.1, 0.22], [2.1, 1.65]], () => C.rack, 16)
    for (const h of [0.75, 1.25]) hoop(C.pale, 3.35, h, 0.035, 16)
    for (let i = 0; i < 16; i++) { // the drive's tyres in their openings
      const a = ((i + 0.5) / 16) * TAU, o = P(1, a, 0), t: V3 = [-o[1], o[0], 0]
      poly(C.rack, Array.from({ length: 8 }, (_, k) => add(add(mul(o, 3.08), [0, 0, 2.25]), add(mul(t, 0.4 * Math.cos((k / 8) * TAU)), [0, 0, 0.4 * Math.sin((k / 8) * TAU)]))), o)
    }
    lathe([[2.05, 4.35], [2.85, 4.35], [2.85, 4.5], [2.05, 4.5]], () => C.pale, 16)       // upper service deck
    hoop(C.pale, 2.8, 5.4, 0.035, 16)
    for (let i = 0; i < 8; i++) bar(C.pale, P(2.8, (i / 8) * TAU, 4.5), P(2.8, (i / 8) * TAU, 5.4), 0.035, 3)
    for (const d of [20, 45]) { // two control cabinets
      const a = deg(d), o = P(1, a, 0), t: V3 = [-o[1], o[0], 0]
      const q = [[2.85, -0.45], [3.35, -0.45], [3.35, 0.45], [2.85, 0.45]].map(([r, s]) => add(mul(o, r), mul(t, s)))
      prism(C.pale, q.map((v) => add(v, [0, 0, 4.1])), q.map((v) => add(v, [0, 0, 5.15])))
    }
  } else lathe([[2.05, 4.3], [2.75, 4.3], [2.75, 5.0], [2.05, 5.0]], () => C.pale, KD)
  for (let i = 0; i < ARMS; i++) {
    const a = (i / ARMS) * TAU, at = (r: number, h: number) => P(r, a, h), sides = detail ? 4 : 3
    bar(C.red, at(3.4, 0.12), at(RIM_R, RIM_Z - 0.03), detail ? 0.055 : 0.09, sides)
    bar(C.red, at(3, 2.7), at(6.5, 3.05), detail ? 0.045 : 0.08, 3)
    bar(C.red, at(6.5, 3.05), at(RIM_R, RIM_Z), detail ? 0.045 : 0.08, 3)
    bar(C.neonArm, at(3.75, 0.2), at(9.85, 3.48), detail ? 0.055 : 0.1, 3)                // the tube under the lower chord
    if (detail) {
      bar(C.red, at(6.5, 1.85), at(6.5, 3.05), 0.05, 3)
      bar(C.red, at(3.1, 2.75), at(6.5, 1.85), 0.05, 3)
      const b = ((i + (i % 2 ? -1 : 1)) / ARMS) * TAU
      bar(C.red, at(6.5, 3.05), P(RIM_R, b, RIM_Z), 0.04, 3)                              // bracing in alternate bays
    }
  }
  if (detail) for (const h of [1.85, 3.05]) hoop(C.red, 6.5, h, 0.05, ARMS)
  hoop(C.red, RIM_R, RIM_Z, detail ? 0.07 : 0.11, ARMS, detail ? 4 : 3)

  // ------------------------------------------------------------- swing ----
  // Authored about its hinge, hanging plumb: +x out from the tower, +y the
  // way it flies, which is the way the two seats face, side by side.
  const X = detail ? [-0.41, 0.41] : [0]
  bar(W.neonHanger, [0, 0, 0], [0, 0, -5.2], detail ? 0.085 : 0.12, detail ? 4 : 3)
  if (detail) {
    box(W.red, -0.13, 0.13, -0.13, 0.13, -0.15, 0.2)
    const bend: V3[] = [[0, 0, -5.2], [0, -0.05, -5.55], [0, -0.42, -6.15], [0, -0.48, -6.45], [0, -0.48, -7.2]]
    for (let i = 0; i < 4; i++) bar(W.red, bend[i], bend[i + 1], 0.095)
    for (const s of [-1, 1]) bar(W.pale, [0, 0, -2.4], [-0.115, s * 1.17, -2.4], 0.035, 3)  // the dampers that tie the hangers
  } else bar(W.red, [0, 0, -5.2], [0, -0.48, -6.9], 0.13, 3)
  for (const x of X) {
    const w = detail ? 0.36 : 0.8
    const side = (pts: [number, number][], q: number): V3[] => pts.map(([y, h]) => [x + q, y, h])
    const solid = (p: Part, pts: [number, number][], v: number) => prism(p, side(pts, -v), side(pts, v))
    if (detail) {
      solid(W.red, [[-0.66, -7.7], [-0.45, -7.7], [-0.45, -6.85], [-0.58, -6.8]], w)        // back shell
      solid(W.navy, [[-0.45, -7.45], [-0.3, -7.45], [-0.35, -6.72], [-0.45, -6.72]], w - 0.05) // cushion and headrest
      solid(W.red, [[-0.66, -7.7], [-0.3, -7.92], [0.3, -7.85], [0.62, -7.55], [0.6, -7.45], [-0.45, -7.45]], w) // tub
      poly(W.navy, [[x - w + 0.05, -0.32, -7.44], [x + w - 0.05, -0.32, -7.44], [x + w - 0.05, 0.56, -7.44], [x - w + 0.05, 0.56, -7.44]], [0, 0, 1])
      const e = x + Math.sign(x) * 0.42
      bar(W.red, [e, -0.5, -7.05], [e, 0.2, -7.12], 0.03, 3)                                // the arm loop
      bar(W.red, [e, 0.2, -7.12], [e, 0.28, -7.5], 0.03, 3)
      box(W.lamp, x - 0.09, x + 0.09, -0.12, 0.06, -7.97, -7.86, 'b')
    } else {
      solid(W.red, [[-0.66, -7.6], [-0.3, -7.95], [0.62, -7.6], [0.6, -7.4], [-0.45, -7.4], [-0.58, -7.4]], w)
      solid(W.red, [[-0.66, -7.45], [-0.45, -7.45], [-0.45, -6.8], [-0.6, -6.8]], w)
      solid(W.navy, [[-0.45, -7.41], [0.3, -7.41], [-0.28, -7.1], [-0.4, -6.75]], w - 0.08)
    }
  }

  // ------------------------------------------------- sails and booth ----
  // Six shade sails over the queue, on masts: corners as [radius, degrees, height].
  const inner: [number, number, number][] = [[12.96, 95.5, 4], [12.5, 76.5, 2.72], [12.64, 54.7, 3.95], [12.47, 38.8, 2.78], [11.94, 16.3, 4], [11.85, -2, 2.65], [11.76, -21.7, 3.95]]
  const outer: [number, number, number][] = [[20.6, 94.4, 2.58], [20.1, 76.6, 3.85], [20.24, 55.7, 2.65], [19.9, 36.5, 3.92], [19.33, 16.5, 2.75], [15.62, -0.9, 3.2], [15.37, -23.6, 3.5]]
  const pt = ([r, d, h]: [number, number, number]) => P(r, deg(d), z(h))
  for (let i = 0; i < 6; i++) {
    const o0: [number, number, number] = i === 4 ? [15.66, 17.6, 3.4] : outer[i]
    sail(i % 2 ? S.pale : S.sky, [pt(inner[i]), pt(inner[i + 1]), pt(outer[i + 1]), pt(o0)], detail ? 4 : 2)
  }
  for (const [i, c] of [...inner, ...outer].entries()) {
    if (!detail && i % 2) continue
    const p = pt(c)
    bar(S.pale, [p[0], p[1], 0], [p[0], p[1], p[2] + 0.45], detail ? 0.12 : 0.16, detail ? 4 : 3, true)
    if (detail && i > 6) box(S.lamp, p[0] - 0.16, p[0] + 0.16, p[1] - 0.16, p[1] + 0.16, p[2] - 0.75, p[2] - 0.45)
  }
  // The operator's booth.
  const foot = [[-13.21, -8.31], [-11.78, -10.09], [-9.9, -8.59], [-11.32, -6.8]]
  const m = [-11.55, -8.45], ring = (k: number, h: number): V3[] => foot.map(([x, y]) => [m[0] + (x - m[0]) * k, m[1] + (y - m[1]) * k, h])
  prism(S.pale, ring(0.86, 0), ring(0.86, z(3)), 'ab')
  prism(S.navy, ring(1, z(3)), ring(1, z(3.35)))
  if (detail) prism(S.rack, ring(0.875, z(1.15)), ring(0.875, z(2.5)), 'ab')
  return { S, C, W }
}

// ----------------------------------------------------------------- output ---
/** The shaft's wash from the floodlights on the platform: brightest at the head, gone by the foot. */
const shaftLit = (p: V3, n: V3) =>
  Math.hypot(p[0], p[1]) > 2.4 || p[2] > G + DECK + 0.01 || Math.abs(n[2]) > 0.7 ? 0 : 0.9 * Math.min(1, Math.max(0, (p[2] - G - 15) / (DECK - 15))) ** 1.5

async function write(detail: boolean) {
  const { S, C, W } = build(detail)
  const list = (s: Record<K, Part>, lit = false) => (Object.keys(M) as K[]).filter((k) => s[k].triangles)
    .map((k) => ({ part: s[k], material: lit && !/^(neon|lamp)/.test(M[k].name) ? { ...M[k], floodlight: shaftLit } : M[k] }))
  // Node 0 is the carriage. Each swing is two nodes: a hinge turned to face
  // out at its place on the rim, and the swing under it, tilting outward.
  const nodes: NodeSpec[] = [{ name: 'carriage', translation: lifts[0], parts: list(C) }], swing = list(W)
  const channels: ChannelSpec[] = [{ node: 0, path: 'translation', values: lifts }, { node: 0, path: 'rotation', values: turn }]
  const rotations = new Map<string, Quat>()
  for (let i = 0; i < ARMS; i++) {
    rotations.set(`hinge-${i}`, axisAngle([0, 0, 1], (i / ARMS) * TAU)).set(`swing-${i}`, tilt[0])
    nodes.push({ name: `hinge-${i}`, parent: 0, parts: [] })
    nodes.push({ name: `swing-${i}`, parent: nodes.length - 1, translation: [RIM_R, 0, RIM_Z - 0.05], parts: swing })
    channels.push({ node: nodes.length - 1, path: 'rotation', values: tilt })
  }
  const root = list(S, true)
  const glb = setRotations(writeGlb('WindSeeker', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 94 + G,
  }, { nodes, animation: { name: 'ride', times, channels } }), rotations)
  const count = [...root, ...nodes.flatMap((n) => n.parts)].reduce((s, { part }) => s + part.triangles, 0)
  if (count > (detail ? 40_000 : 5000) || glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`Over budget: ${count} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/carowinds-windseeker${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes, ${TURNS} turns a loop, top speed ${((W_MAX * 60) / TAU).toFixed(1)} rpm, swings out ${((swingAngle(W_MAX, RIM_R, SWING_L) * 180) / Math.PI).toFixed(1)} degrees`)
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
