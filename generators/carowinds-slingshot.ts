/**
 * Slingshot, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-slingshot.ts
 * writes models/carowinds-slingshot.glb and models/carowinds-slingshot.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * middle of the launch pad, halfway between the two towers. A Funtime reverse
 * bungee (opened March 2015): two leaning lattice towers and a two-seat
 * capsule slung between their heads.
 * y = 0 is the lowest map terrain under the model; the pad is G above it.
 *
 * It stands today: both towers and the pad are in the NAIP aerials of 28 April
 * and 23 June 2025, and Six Flags lists the ride under this name (December 2026).
 *
 * Measured
 * - Lidar USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019 (2016, public domain):
 *   both towers' three chords, fitted every 6 m (triangle side 4.2 m at the
 *   foot, 1.2 m at the head), their lean (9.7 degrees outward), their heads
 *   (60.2 m), eight lamp posts (6.2 to 7.2 m), the capsule on the pad, the
 *   roofs and the machinery's boxes. USGS_LPC_SC_Northern_D24 (9 December
 *   2024) has the east tower at 59.9 m with the same chords; its tile ends
 *   before the west one. The flanges, every 5.9 m, show in the 2024 cloud.
 * - FAA Digital Obstacle File (22 December 2026): no entry, as fits a
 *   structure under 200 ft (60.2 m is 197.5 ft).
 * - OSM (ODbL): the booth (way/668700357) and control booth (way/893953138).
 * - Published: riders reach 300 ft (91 m); that is the flight, not the towers.
 * - Paint, blue then one green section then yellow: NAIP and NC OneMap
 *   orthoimagery, and "Carowinds aerial view, September 2017".
 *
 * Photos (evidence; Wikimedia Commons, links in the catalog)
 * - Pi.1415926535, "Carowinds aerial view, September 2017", CC BY-SA 3.0.
 * - The same ride elsewhere: Gregory Varnum, "Cedar Point SlingShot tower
 *   (1586)" and "towers (1590)", CC BY-SA 3.0 (bracing, ladder, flanges, head,
 *   cables, bell floodlights on posts); Jason Zhang, "SlingShot at Canada's
 *   Wonderland (2)", "August 2018" and "support tower", CC BY-SA 3.0 (the
 *   capsule from below and in front, its lamps, the tower heads).
 *
 * Estimated: the capsule's size (from its riders), cable sag, the lamps' aim.
 * Invented: which way the capsule faces, the booths' walls and openings, the
 * sides of the spring tower (measured as a box 2 x 2 x 6.7 m), the
 * blocks where the cables turn at the towers' feet.
 *
 * Look-only, nothing drawn from it: C. E. Beavers, "SlingShot at night"
 * (2015, CC BY-NC-SA), which shows the towers floodlit from the ground.
 *
 * Night: the ring of bell floodlights washes the towers (`_FLOODLIGHT`), and
 * the capsule has its lamp strips. No bare metal: the steel is painted, the
 * cables too thin to shine.
 * Left out: the ride's sign (no open photo of it at Carowinds), fences, steps.
 *
 * It moves (see "Animation" in STYLE.md), in the close-up model only: a 52 s
 * loop. Frame 0 stands on the pad, the cords slack as drawn. They draw tight,
 * the capsule is let go, reaches 91 m, bounces, and is let down to its pad.
 * - Known: 300 ft (91 m) and 60 mph (the park, Wikipedia); it flips head over
 *   heels on the way down and bounces until it rests at the launch point.
 * - Worked out: the flight, from two spring-pulled cords over the measured
 *   heads with drag, tuned to the 91 m. That takes 42 m/s (94 mph); no spring
 *   that lifts a capsule from the pad to 91 m keeps it to the published 60 mph.
 * - Estimated: the spring's give, the drag, five backward flips, the let-down
 *   (quicker than the real one), an empty capsule.
 * A cord cannot shorten here, so each is eight rigid lengths that slide along
 * one another as it draws in over the sheave; the fall down the tower stays.
 *
 * Shared with carowinds-ripcord: `lattice`, `cable`, `line`, `rope`. Importing writes nothing.
 */
import { axisAngle, cross, lerp, Part, sub, writeGlb, type ChannelSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { add, bar, box, mul, poly, prism, TAU, unit } from './carowinds-windseeker'
import { finish } from './palette'
import { keyTimes, smooth, turned } from './ride-motion'

/** The point a fraction t along a to b. */
export const line = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]

/**
 * Bracing between the chords of a mast. `chords(t)` gives the chords' points at
 * station t; each bay between two stations gets, on every face, a rung at its
 * foot and either one diagonal, alternating, or a crossed pair.
 */
export function lattice(chords: (t: number) => V3[], stations: number[], pick: (bay: number) => Part, w: number, cross = false, inset = 0) {
  for (let b = 0; b < stations.length - 1; b++) {
    const l = stations[b + 1] - stations[b], lo = chords(stations[b] + l * inset), hi = chords(stations[b + 1] - l * inset), n = lo.length, p = pick(b)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      bar(p, lo[i], lo[j], w, 3)
      if (inset) bar(p, hi[i], hi[j], w, 3)
      if (cross || b % 2 === 0) bar(p, lo[i], hi[j], w, 3)
      if (cross || b % 2) bar(p, lo[j], hi[i], w, 3)
    }
  }
}

/** A hanging cable of `n` straight pieces that sags `sag` metres under the straight line. */
export function cable(p: Part, a: V3, b: V3, w: number, n: number, sag: number) {
  const at = (t: number): V3 => add(line(a, b, t), [0, 0, -4 * sag * t * (1 - t)])
  for (let i = 0; i < n; i++) bar(p, at(i / n), at((i + 1) / n), w, 3)
}

/** The shortest turn that takes direction `a` to `b`. */
const swing = (a: V3, b: V3): Quat => { const c = cross(a, b), s = Math.hypot(...c); return s < 1e-9 ? [0, 0, 0, 1] : axisAngle(mul(c, 1 / s), Math.atan2(s, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])) }

/**
 * A cable that can shorten, for an animation: the `n` straight pieces `cable`
 * draws from `a` to `b`, each a node of its own at its upper end. Drawn in,
 * the pieces keep their length and slide over one another, the first held at
 * `a` and the last at `b`. `at(a, b, sag)` gives where each piece stands and
 * how it is turned from rest; nothing shorter than one piece can be posed.
 */
export function rope(a0: V3, b0: V3, n: number, sag0: number) {
  const N = n * 20
  const curve = (a: V3, b: V3, sag: number) => {
    const p = Array.from({ length: N + 1 }, (_, i) => add(line(a, b, i / N), [0, 0, -4 * sag * (i / N) * (1 - i / N)])), s = [0]
    for (let i = 0; i < N; i++) s.push(s[i] + Math.hypot(...sub(p[i + 1], p[i])))
    let i = 0
    const on = (x: number): V3 => { while (i > 0 && s[i] > x) i--; while (i < N - 1 && s[i + 1] < x) i++; return line(p[i], p[i + 1], (x - s[i]) / (s[i + 1] - s[i])) }
    return { p, s, on }
  }
  const rest = curve(a0, b0, sag0), whole = rest.s[N]
  const starts = Array.from({ length: n }, (_, i) => rest.p[i * 20]), ends = starts.map((_, i) => rest.p[i * 20 + 20])
  const from = starts.map((_, i) => rest.s[i * 20]), long = starts.map((_, i) => rest.s[i * 20 + 20] - rest.s[i * 20])
  const dirs = starts.map((p, i) => unit(sub(ends[i], p)))
  const at = (a: V3, b: V3, sag: number) => {
    const c = curve(a, b, sag), L = c.s[N]
    if (L < Math.max(...long)) throw new Error(`the rope is drawn in to ${L.toFixed(1)} m, shorter than one piece`)
    return starts.map((_, i) => {
      const x = (from[i] * (L - long[i])) / (whole - long[i]), p = c.on(x), q = c.on(x + long[i])
      return { p, turn: swing(dirs[i], unit(sub(q, p))) }
    })
  }
  return { starts, ends, at }
}

/** The channels of one node per piece of a rope, `first` being the first of them. */
export function ropeChannels(first: number, poses: { p: V3; turn: Quat }[][]): ChannelSpec[] {
  return poses[0].flatMap((_, i): ChannelSpec[] => [
    { node: first + i, path: 'translation', values: poses.map((k) => k[i].p) },
    { node: first + i, path: 'rotation', values: poses.map((k) => k[i].turn) },
  ])
}

const G = 0.4
const z = (h: number) => h + G
const TOP = 59.95, STEP = 5.92, FIRST = 0.35       // section joints: ten sections of 5.92 m
const GREEN = FIRST + 3 * STEP, YELLOW = FIRST + 4 * STEP
/** Chords as [x, y] at 6 m and at 54 m over the pad, the inner one first. */
const TOWERS: [number, number, number, number][][] = [
  [[8.92, 1.35, 18.84, 2.87], [12.15, 3.87, 20.06, 3.68], [12.72, -0.04, 20.33, 2.4]],
  [[-8.84, -1.31, -18.68, -2.69], [-12.67, 0.14, -20.14, -2.26], [-12.02, -3.8, -19.96, -3.62]],
]
/** Lamp posts [x, y, height], and the tower each lights. */
const LAMPS: [number, number, number, number][] = [
  [-15.1, 0.6, 6.2, 1], [-15.4, -2.8, 6.9, 1], [-7.8, 2.3, 7, 1], [-13.1, -6.5, 6.2, 1], [-7.4, -6, 7, 1],
  [8.9, -2.5, 6.8, 0], [9.2, -5.5, 6.2, 0], [14.9, 3, 7.1, 0],
]

const M = {
  blue: finish('ride-blue', 0x2f64ab),
  green: finish('ride-green', 0x5ba04a),
  yellow: finish('ride-yellow', 0xe6bd3a),
  steel: finish('steel-grey', 0x7d858c),          // cables, ladder, machinery
  pale: finish('booth-pale', 0xd9dad6),           // walls and roofs
  neonFlood: finish('neon-floodlight', 0xeef0e6), // the bell floodlights' faces
  red: finish('seat-red', 0xb23a3f),              // detail only from here on
  dark: finish('seat-dark', 0x3f444b),
  lamp: finish('lamp-capsule', 0xe6bd3a),
}
type K = keyof typeof M

// --------------------------------------------------------------- motion ----
const REST = z(1.75)                              // the capsule's pivot on the pad
const LOOP = 52, GO = 5, STEP_T = 0.004
/** The flight from the pad: height of the pivot every STEP_T s, two springs of `K` per kg that give out at a cord of `SLACK` m, and drag. */
const FLIGHT = (() => {
  const K = 0.7044, SLACK = 15, DRAG = 0.1, head = z(TOP + 0.1), side = 17.77, out = [REST]
  let h = REST, v = 0
  for (let i = 0; i < 42 / STEP_T; i++) {
    const L = Math.hypot(head - h, side)
    v += (2 * K * Math.max(0, L - SLACK) * (head - h) / L - 9.81 - DRAG * v) * STEP_T
    h += v * STEP_T
    out.push(h)
  }
  return out
})()
/** Height of the pivot: thrown, bouncing, and let down from 32 s to 47 s. */
const height = (t: number) => {
  if (t <= GO || t >= 47) return REST
  const i = (t - GO) / STEP_T, k = Math.floor(i)
  return REST + (lerp(FLIGHT[k], FLIGHT[k + 1], i - k) - REST) * (1 - smooth((t - 32) / 15))
}
/** The cords' sag: slack at rest, drawn tight before the launch. */
const slack = (t: number) => 4 * (t < 25 ? 1 - smooth((t - 3) / 1.8) : smooth((t - 47) / 3))
const flips = (t: number) => turned({ start: GO + 2.6, up: 2, down: 14, end: 42 }, 5, t) // backward: feet up first

function build(detail: boolean) {
  const cords: [V3, V3][] = []
  const S = Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Record<K, Part>
  const C = Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Record<K, Part>
  const paint = (h: number) => (h < GREEN ? S.blue : h < YELLOW ? S.green : S.yellow)
  const joints = Array.from({ length: 11 }, (_, i) => FIRST + i * STEP)

  // ------------------------------------------------------------ towers ----
  for (const [side, tower] of TOWERS.entries()) {
    const chords = (h: number) => tower.map(([x0, y0, x1, y1]): V3 => [lerp(x0, x1, (h - 6) / 48), lerp(y0, y1, (h - 6) / 48), z(h)])
    const r = detail ? 0.13 : 0.19
    for (const [h0, h1] of [[-G, 5], [5, GREEN], [GREEN, YELLOW], [YELLOW, TOP]]) {
      const a = chords(h0), b = chords(h1)
      for (let i = 0; i < 3; i++) bar(paint(h0 + 1), a[i], b[i], r, detail ? 4 : 3)
    }
    lattice(chords, joints, (b) => paint(joints[b] + 1), detail ? 0.065 : 0.1, detail, detail ? 0.07 : 0)
    const inner = side ? 1 : -1, top = chords(TOP), mid = mul(top.reduce(add), 1 / 3), foot = chords(0)
    if (detail) {
      for (const h of joints) for (const q of chords(h)) prism(paint(h - 0.1), hex(q, 0.25, -0.07), hex(q, 0.25, 0.07))
      // The ladder inside, against the outer face.
      const at = (h: number, s: number): V3 => { const c = chords(h), m = line(c[1], c[2], 0.5), o = line(c[0], m, 0.72), d = unit(sub(c[2], c[1])); return add(o, mul(d, s * 0.2)) }
      for (const s of [-1, 1]) bar(S.steel, at(0, s), at(TOP, s), 0.03, 3)
      for (let h = 1; h < TOP; h += 1.5) bar(S.steel, at(h, -1), at(h, 1), 0.025, 3)
    }
    // Head: a cap plate, and the bracket that carries the sheaves over the pad.
    prism(S.yellow, top.map((q) => add(mid, mul(sub(q, mid), 1.25))), top.map((q) => add(add(mid, mul(sub(q, mid), 1.25)), [0, 0, 0.25])))
    const sheave: V3 = [top[0][0] + inner * 0.75, top[0][1] + inner * 0.05, z(TOP + 0.1)]
    prism(S.steel, slabAt(top[0], 0.3, 0.45), slabAt(sheave, 0.22, 0.4))

    // -------------------------------------------------------- cables ----
    // From the capsule's arm up to the sheave, then down the tower's inner side.
    const arm: V3 = [-inner * 1.55, 0, z(1.75)]
    for (const s of detail ? [-0.12, 0.12] : [0]) {
      if (!detail) cable(S.steel, sheave, arm, 0.075, 4, 4)
      bar(S.steel, add(sheave, [0, s, 0]), add(foot[0], [inner * 0.6, s, 0.45]), detail ? 0.035 : 0.06, 3)
    }
    if (detail) cords.push([sheave, arm])         // drawn in lengths that slide, see `write`
    // The block at the foot that turns them towards the machinery.
    const bx = foot[0][0] + inner * 0.6, by = foot[0][1]
    box(S.steel, bx - 0.3, bx + 0.3, by - 0.25, by + 0.25, 0, z(0.6), 'a')
  }

  // ------------------------------------------------------- floodlights ----
  for (const [x, y, h, t] of LAMPS) {
    const c = TOWERS[t], aim: V3 = unit([lerp(c[0][2], c[1][2], 0.4) - x, lerp(c[0][3], c[2][3], 0.4) - y, 34])
    bar(S.blue, [x, y, 0], [x, y, z(h - 0.45)], detail ? 0.07 : 0.1, 3)
    const n = detail ? 8 : 4, e = unit([aim[2], 0, -aim[0]]), f: V3 = [aim[1] * e[2] - aim[2] * e[1], aim[2] * e[0] - aim[0] * e[2], aim[0] * e[1] - aim[1] * e[0]]
    const ring = (r: number, d: number) => Array.from({ length: n }, (_, i) => add(add([x, y, z(h - 0.5)], mul(aim, d)), add(mul(e, r * Math.cos((i / n) * TAU)), mul(f, r * Math.sin((i / n) * TAU)))))
    prism(S.steel, ring(0.13, 0), ring(0.38, 0.5), 'b')
    poly(S.neonFlood, ring(0.38, 0.5), aim)
  }

  // ----------------------------------------------- machinery and booths ----
  const W = 0.05
  box(S.blue, 0, 2.05, -7.25, -5.2, 0, z(6.35), 'ab')                       // the spring tower
  box(S.steel, -0.08, 2.13, -7.33, -5.12, z(6.35), z(6.7))
  if (detail) for (const [x0, x1, y0, y1] of [[0.25, 1.8, -7.25 - W, -7.2], [0.25, 1.8, -5.25, -5.2 + W], [-W, 0.05, -7, -5.45], [2, 2.05 + W, -7, -5.45]])
    for (const h of [0.5, 2.5, 4.5]) box(S.dark, x0, x1, y0, y1, z(h), z(h + 1.6))
  box(S.steel, -4.4, -2.55, -8.1, -4.6, 0, z(2.8), 'a')
  box(S.pale, 2.65, 4.55, -7.2, -4.95, 0, z(2.6), 'a')
  const quad = (q: number[][], k: number, h: number): V3[] => { const cx = q.reduce((s, p) => s + p[0], 0) / 4, cy = q.reduce((s, p) => s + p[1], 0) / 4; return q.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k, h]) }
  // The control booth: a low hipped roof over plain walls.
  const ctl = [[4.3, -3.1], [4.6, -5.5], [8, -5.1], [7.8, -2.7]]
  prism(S.pale, quad(ctl, 0.86, 0), quad(ctl, 0.86, z(2.8)), 'ab')
  prism(S.steel, quad(ctl, 1, z(2.8)), quad(ctl, 1, z(3)), 'b')
  prism(S.steel, quad(ctl, 1, z(3)), quad(ctl, 0.25, z(4.1)), 'a')
  // The ticket booth: a gable along its length, lower eaves to the north.
  const [sw, se, ne, nw] = [[5.4, 4.2], [12.7, 5], [12.1, 9.6], [5, 8.7]]
  const mix = (a: number[], b: number[], t: number) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]
  const rw = mix(sw, nw, 0.55), re = mix(se, ne, 0.55), p3 = (q: number[], h: number): V3 => [q[0], q[1], z(h)]
  prism(S.pale, quad([sw, se, ne, nw], 0.86, 0), quad([sw, se, ne, nw], 0.86, 0).map(([x, y], i): V3 => [x, y, z(i < 2 ? 3.65 : 2.95)]), 'ab')
  for (const [a, b, d, c, h] of [[sw, se, re, rw, 3.7], [nw, ne, re, rw, 2.85]] as [number[], number[], number[], number[], number][]) {
    const top = [p3(a, h), p3(b, h), p3(d, 4.85), p3(c, 4.85)]
    prism(h > 3 ? S.pale : S.steel, top.map((q) => add(q, [0, 0, -0.2])), top)
  }
  for (const [a, b, r, n] of [[sw, nw, rw, -1], [se, ne, re, 1]] as [number[], number[], number[], number][]) {
    const i = (q: number[]) => mix(q, r, 0.12).map((v, k) => (k ? v : v - n * 0.5)) // the gable walls under the roof
    poly(S.pale, [p3(i(a), 3.35), p3(i(b), 2.85), p3([r[0] - n * 0.5, r[1]], 4.7)], [n, 0, 0])
  }

  // ----------------------------------------------------------- capsule ----
  // Authored about its pivot, the line between the cable ends; it faces north.
  const Y = C.yellow
  if (detail) {
    bar(Y, [-1, 0, -1.05], [1, 0, -1.05], 0.13)
    for (const s of [-1, 1]) {
      bar(Y, [s * 0.95, 0, -1.1], [s * 1.2, 0, 0.05], 0.12, 4, true)
      bar(C.steel, [s * 1.2, 0, 0], [s * 1.6, 0, 0.02], 0.06, 4, true)
      for (let i = 0; i < 4; i++) box(C.lamp, s * (1.12 + i * 0.05) - 0.06, s * (1.12 + i * 0.05) + 0.06, 0.13, 0.2, -0.85 + i * 0.21, -0.72 + i * 0.21)
      bar(Y, [s * 0.45, 0, -1.05], [s * 0.45, 0.55, -0.6], 0.06)
      const x = s * 0.45
      box(C.dark, x - 0.3, x + 0.3, -0.3, -0.12, -0.6, 0.55)                 // back and headrest
      box(C.dark, x - 0.3, x + 0.3, -0.12, 0.45, -0.62, -0.42)               // seat
      for (const e of [-0.19, 0.19]) {
        bar(C.red, [x + e, -0.2, 0.62], [x + e, 0.18, 0.3], 0.06, 4, true)   // shoulder harness
        bar(C.red, [x + e, 0.18, 0.34], [x + e, 0.2, -0.3], 0.06, 4, true)
      }
      box(C.red, x - 0.2, x + 0.2, 0.12, 0.26, -0.4, -0.1)
    }
    box(Y, -0.14, 0.14, -0.42, -0.12, -0.95, 0.6)
    for (const s of [-1, 1]) bar(C.steel, [s * 0.8, 0, -1.1], [s * 0.8, 0, -1.45], 0.06)
  } else {
    box(Y, -1.15, 1.15, -0.25, 0.25, -1.36, -0.7)
    for (const s of [-1, 1]) box(Y, s * 1.2 - 0.18, s * 1.2 + 0.18, -0.2, 0.2, -1.1, 0.15)
    box(C.steel, -0.8, 0.8, -0.35, -0.05, -0.7, 0.65)
    box(C.steel, -0.8, 0.8, -0.05, 0.5, -0.7, -0.35)
  }
  // The stand the capsule rests on.
  box(S.steel, -0.9, 0.9, -0.6, 0.6, 0, z(0.4), 'a')
  return { S, C, cords }
}

const hex = (c: V3, r: number, dz: number): V3[] => Array.from({ length: 6 }, (_, i) => [c[0] + r * Math.cos((i / 6) * TAU), c[1] + r * Math.sin((i / 6) * TAU), c[2] + dz])
/** A small upright rectangle across the pull of the cables, for the head's bracket. */
const slabAt = (c: V3, y: number, h: number): V3[] => [[c[0], c[1] - y, c[2] - h / 2], [c[0], c[1] + y, c[2] - h / 2], [c[0], c[1] + y, c[2] + h / 2], [c[0], c[1] - y, c[2] + h / 2]]

/** The wash on the towers: full from lamp height, fading upwards, faint below it; none on the lamp posts and the spring tower. */
const towerLit = (p: V3) => {
  const h = p[2] - G
  const off = (t: number[][]) => Math.hypot(...[0, 1].map((k) => p[k] - t.reduce((s, c) => s + lerp(c[k], c[k + 2], (h - 6) / 48), 0) / 3))
  return !TOWERS.some((t) => off(t) < 2.95) ? 0 : h < 4.9 ? 0.35 : 0.85 - 0.5 * Math.min(1, (h - 5) / 55)
}

async function write(detail: boolean) {
  const { S, C, cords } = build(detail)
  const list = (s: Record<K, Part>, lit = false) => (Object.keys(M) as K[]).filter((k) => s[k].triangles)
    .map((k) => ({ part: s[k], material: lit && /^(blue|green|yellow)$/.test(k) ? { ...M[k], floodlight: towerLit } : M[k] }))
  const root = list(S, true), nodes: NodeSpec[] = [{ name: 'capsule', translation: [0, 0, z(1.75)], parts: list(C) }]
  const channels: ChannelSpec[] = [], ropes = cords.map(([a, b]) => ({ a, b, r: rope(a, b, 8, 4) }))
  const end = (b: V3, t: number): V3 => [b[0], b[1], b[2] + height(t) - REST]
  let times: number[] = []
  if (detail) {
    const { a, b, r } = ropes[0], mid = (t: number) => r.at(a, end(b, t), slack(t))[4].p
    times = keyTimes(LOOP, 0.05, 0.08, [flips], [height, (t) => mid(t)[0], (t) => mid(t)[2]])
    channels.push({ node: 0, path: 'translation', values: times.map((t) => [0, 0, height(t)]) }, { node: 0, path: 'rotation', values: times.map((t) => axisAngle([1, 0, 0], flips(t))) })
    for (const [k, { a, b, r }] of ropes.entries()) {
      channels.push(...ropeChannels(nodes.length, times.map((t) => r.at(a, end(b, t), slack(t)))))
      r.starts.forEach((p, i) => {
        const part = new Part()
        for (const s of [-0.12, 0.12]) bar(part, [0, s, 0], add(sub(r.ends[i], p), [0, s, 0]), 0.035, 3)
        nodes.push({ name: `cord-${k ? 'west' : 'east'}-${i + 1}`, translation: p, parts: [{ part, material: M.steel }] })
      })
    }
  }
  const glb = writeGlb('Slingshot', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 60.2 + G,
  }, detail ? { nodes, animation: { name: 'launch', times, channels } } : { nodes })
  const count = [...root, ...nodes.flatMap((n) => n.parts)].reduce((s, { part }) => s + part.triangles, 0)
  if (count > (detail ? 40_000 : 5000) || glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`Over budget: ${count} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/carowinds-slingshot${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes${detail ? `, ${times.length} keys, peak ${Math.max(...FLIGHT).toFixed(1)} m` : ''}`)
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
