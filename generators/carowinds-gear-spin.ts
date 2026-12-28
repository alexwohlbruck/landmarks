/**
 * Gear Spin, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-gear-spin.ts
 * writes models/carowinds-gear-spin.glb and models/carowinds-gear-spin.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * ride's axis. A Zamperla NebulaZ (Aeronautica Landing, 7 April 2023) dressed
 * as an aircraft engine: a turning column with four arms that sweep past each
 * other, eight gondolas of four seats, radial engines on the arms' hubs.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024, public domain), with the
 *   ride parked: axis; column top 7.35 m; upper gondolas up to 6.9 m, lower ones
 *   from the floor; how far the column was turned (-21 degrees); the canopy (five
 *   bays of 32.5 degrees, 6.6 to 9.6 m out, 3.5 m falling to 3.27 m); the
 *   training station (8.35 x 4.2 m, roof 4.6 falling to 4.05 m) and its three
 *   portals (5.5 m).
 * - The camera of photo 53006857644, taken with the ride parked, fitted to the
 *   canopy's posts, the column and the building (2.5 px of 1024). It agrees with
 *   the lidar and gives the hub (3.57 m), the arms (3.78 m to each pivot, 0.77 m
 *   deep), the gears, the drum and, with "Gear Spin (Carowinds) 1", the sign.
 * - The column rises about 2 m to run, so photos of it running show it higher.
 * - OSM (ODbL): the training station (way/1205508834) and the canopy
 *   (way/1205508835, which stops short of its two eastern bays).
 * - Published (Coasterpedia): 32 riders, 38.7 x 38.7 ft.
 *
 * Photos (evidence): Jeremy Thompson, Carowinds, 14 June 2023, CC BY 2.0
 * - Flickr 53006857644 (parked, from the south-east), 53006857589 (arms and
 *   gondolas from below), 53007168113 (the sign, from which the letters are
 *   traced), 53006677101 (from the north-west); Commons "Gear Spin (Carowinds)
 *   1" (from the south-east, running).
 * - NAIP (28 April and 23 June 2025, public domain) and NC OneMap: the canopy's
 *   colours by bay, the white roof, and that it stands.
 *
 * Estimated: the lower third of the column, hidden by the sign when parked,
 * from the photo of it raised; the station's north and east walls (plain).
 * Left out: the words on the station's black band, "... T TRAINING STATION",
 * whose start no photo shows; the queue's information board, fences and gates.
 *
 * Night: no open night photo. Floodlights that the day photos show lit (on the
 * canopy's posts, on masts toward the ride, at the foot of the sign) wash the
 * ride and the sign; one lamp by the station's door.
 *
 * No bare metal: the "steel" is paint, brushed on in patches as a stage set is.
 *
 * It moves (see "Animation" in STYLE.md), in the close-up model only: a 62 s
 * loop. Frame 0 is the loading pose: arms at 45 degrees, four gondolas down and
 * four up. The column rises, turns once while the arms go round eight times,
 * and comes down again.
 * - Known: the arms' 12.5 and the tower's 1.5 turns a minute, 10.2 m to the top
 *   of the highest gondola (Zamperla), gondolas always upright (Coasterpedia).
 *   Neighbouring arms turn opposite ways: in "Gear Spin (Carowinds) 1" one is
 *   upright while those beside it lie level, and any other way they would meet.
 * - Worked out: the 1.95 m rise, which gives those 10.2 m and is what the photos
 *   show. Without it the gondolas would strike the floor.
 * - Estimated: which way the column turns, the ramps. At full speed ours turn at
 *   12.3 and 1.4 a minute; the real ride runs 158 s.
 * The column is a node on the axis, each arm a node on its hub and each gondola
 * a node on its pivot. A plain mast stands inside the column, seen as it rises.
 */
import { Part, axisAngle, sub, writeGlb, type ChannelSpec, type MaterialSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { FLOODLIGHT, PALETTE, finish } from './palette'
import { TAU, add, bar, box, deg, dot, lathe, mul, poly, prism, setRotations, unit } from './carowinds-windseeker'
import { cutout } from './carowinds-fury-325'
import { both, keyTimes, smooth, turned as wayRound, type Run } from './ride-motion'

/** Height (NAVD88) of y = 0, just under the lowest map terrain here, and the ride's floor above it. */
const DATUM = 195.85, G = 196.12 - DATUM
const O = [95.2, -253.38]                       // the axis in the lidar's park frame; OSM is 0.55 m north of it
const W = (x: number, y: number, z: number): V3 => [x - O[0], y - O[1], z + G]
const TURN = deg(-21)                           // the first arm's hub points this way
const HUB = 3.57, REACH = 3.78, D = 1.15        // hub height over the floor, hub to pivot, arm's middle from the axis
const E = REACH * Math.SQRT1_2                  // a parked pivot's offset, along and up

const M = {
  steel: finish('engine-steel', 0x969ba0),      // arms, shields, frames
  dark: finish('engine-dark', 0x50545a),        // column, engines, sign's gear
  copper: finish('seat-copper', 0xb4593c),      // seats, riveted rings
  orange: finish('gear-orange', 0xec6f2e),      // hub caps, letters, sails
  gold: finish('portal-gold', 0xe3a63a),        // portals, sign's inner panel
  white: finish('panel-white', 0xeceeec),       // roof, sign's panel
  wall: finish('station-orange', 0xe89560),
  bronze: finish('post-bronze', 0xb07432),      // canopy posts and beams
  tan: finish('sail-tan', 0xb79c7b),
  glass: PALETTE.glass,                         // the gondolas' clear shields
  window: finish('window', 0x4f5f6b),
  neon: FLOODLIGHT,
}
type K = keyof typeof M

// --------------------------------------------------------------- motion ----
const LOOP = 62, RISE = 1.95
const ARMS: Run = { start: 8, up: 7, down: 7, end: 54 }, TOWER: Run = { start: 6, up: 6, down: 6, end: 56 }
const rise = (t: number) => RISE * Math.min(smooth((t - 4) / 7), smooth((59 - t) / 7))
const swept = (t: number) => wayRound(ARMS, 8, t), round = (t: number) => wayRound(TOWER, 1, t)
type Set = Record<K, Part>
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Set
/** The low model keeps six and the lamps. */
const LOW: Partial<Record<K, K>> = { wall: 'orange', bronze: 'gold', tan: 'gold', glass: 'white', window: 'dark' }

type Pt = [number, number]
const mix = (a: V3, b: V3, t: number): V3 => add(mul(a, 1 - t), mul(b, t))
/** A faceted turned part along +x, from [x, radius] points; `y`, `z` place its axis. */
function turned(prof: Pt[], pick: (band: number) => Part, k: number, y = 0, z = 0, cap?: Part) {
  const at = ([x, r]: Pt, a: number): V3 => [x, y + r * Math.cos(a), z + r * Math.sin(a)]
  prof.slice(1).forEach((q, b) => {
    const p = prof[b]
    for (let i = 0; i < k; i++) {
      const a = (i / k) * TAU, c = ((i + 1) / k) * TAU, m = (a + c) / 2, dx = q[0] - p[0], dr = q[1] - p[1], s = Math.sign(dx) || 1
      const n: V3 = dx ? [-dr * s, Math.abs(dx) * Math.cos(m), Math.abs(dx) * Math.sin(m)] : [Math.sign(p[1] - q[1]), 0, 0]
      poly(pick(b), q[1] > 1e-6 ? [at(p, a), at(p, c), at(q, c), at(q, a)] : [at(p, a), at(p, c), at(q, a)], n)
    }
  })
  if (cap) { const q = prof[prof.length - 1]; poly(cap, Array.from({ length: k }, (_, i) => at(q, (i / k) * TAU)), [Math.sign(q[0] - prof[0][0]), 0, 0]) }
}
/** A cog in a plane, as its outline. */
const cog = (cx: number, cy: number, r0: number, r1: number, n: number): Pt[] => Array.from({ length: n * 4 }, (_, i): Pt => { const a = ((i + [0.1, 0.1, -0.1, -0.1][i % 4]) / (n * 4)) * TAU, r = i % 4 < 2 ? r1 : r0; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })
const disc = (cx: number, cy: number, r: number, n: number, a0 = 0): Pt[] => Array.from({ length: n }, (_, i): Pt => [cx + r * Math.cos(a0 + (i / n) * TAU), cy + r * Math.sin(a0 + (i / n) * TAU)])

// --------------------------------------------------------------- column ----
/** Authored about the axis at the floor's height, its first face toward +x. */
function column(S: Set, detail: boolean) {
  const k = detail ? 16 : 8, h = 0.8
  box(S.dark, -h, h, -h, h, 0.62, 4.75, 'b')
  prism(S.dark, [[-h, -h, 4.75], [h, -h, 4.75], [h, h, 4.75], [-h, h, 4.75]], [[-0.55, -0.55, 4.95], [0.55, -0.55, 4.95], [0.55, 0.55, 4.95], [-0.55, 0.55, 4.95]], 'a')
  lathe([[0.68, 4.8], [0.68, 5.5], [0.6, 5.55]], () => S.steel, 8, true, Math.PI / 8)
  if (detail) {
    lathe([[0.6, 5.55], [0.71, 5.55], [0.71, 5.63], [0.6, 5.63]], () => S.copper, k)
    lathe([[0.6, 5.63], [0.66, 5.72], [0.6, 5.8], [0.66, 5.88], [0.6, 5.98]], () => S.dark, k)
    lathe([[0.6, 5.98], [0.7, 5.98], [0.7, 6.06], [0.58, 6.08]], () => S.copper, k)
    lathe([[0.58, 6.08], [0.5, 6.32], [0.36, 6.45]], () => S.steel, k)
    const fin: Pt[] = [[0.36, 6.45]]
    for (let i = 0; i < 5; i++) fin.push([0.42, 6.5 + i * 0.155], [0.42, 6.55 + i * 0.155], [0.33, 6.6 + i * 0.155])
    lathe([...fin, [0.2, 7.35], [0, 7.35]], (b) => (b % 3 === 1 ? S.steel : S.dark), 10, true)
  } else lathe([[0.72, 5.52], [0.72, 6.08], [0.42, 6.45], [0.4, 7.3], [0, 7.35]], (b) => (b === 0 ? S.copper : S.dark), k, true)
  for (let f = 0; f < 4; f++) {
    const a = (f * Math.PI) / 2, c = Math.round(Math.cos(a)), s = Math.round(Math.sin(a)), n: V3 = [c, s, 0]
    /** (u across the face, z, w out from the axis) */
    const at = (u: number, z: number, w: number): V3 => [w * c - u * s, w * s + u * c, z]
    const flat = (p: Part, r: Pt[], w: number) => poly(p, r.map(([u, z]) => at(u, z, w)), n)
    const clip = (r: Pt[]): Pt[] => r.map(([u, z]) => [Math.max(-0.92, Math.min(0.92, u)), z]) // short of the next arm, which sweeps past at 0.94
    cutout(S.steel, detail ? clip(cog(0, HUB, 0.98, 1.1, 22)) : disc(0, HUB, 1.06, 10), at, 0.9)
    if (detail) {
      poly(S.dark, clip(disc(0, HUB, 0.99, 22)).map(([u, z]) => at(u, z, 0.84)), mul(n, -1))
      for (let i = 0; i < 16; i++) flat(S.dark, disc(0.82 * Math.cos((i / 16) * TAU), HUB + 0.82 * Math.sin((i / 16) * TAU), 0.09, 6), 0.905)
      flat(S.dark, disc(0, HUB, 0.62, 14), 0.905)
      cutout(S.steel, cog(0, HUB, 0.46, 0.54, 14), at, 0.92)
      for (const u of [-0.7, -0.5, 0.5, 0.7]) for (const [z0, z1] of [[2.2, 2.75], [4.25, 4.7]]) prism(S.steel, [at(u - 0.03, z0, 0.8), at(u + 0.03, z0, 0.8), at(u + 0.03, z0, 0.84), at(u - 0.03, z0, 0.84)], [at(u - 0.03, z1, 0.8), at(u + 0.03, z1, 0.8), at(u + 0.03, z1, 0.84), at(u - 0.03, z1, 0.84)], 'a')
    }
    // copper grille, ledge, orange exhausts
    flat(S.copper, [[-0.55, 1.3], [0.55, 1.3], [0.55, 2.05], [-0.55, 2.05]], 0.82)
    if (detail) {
      for (let i = 0; i < 5; i++) flat(S.dark, [[-0.55, 1.4 + i * 0.13], [0.55, 1.4 + i * 0.13], [0.55, 1.44 + i * 0.13], [-0.55, 1.44 + i * 0.13]], 0.83)
      prism(S.steel, [at(-0.84, 1.14, 0.8), at(0.84, 1.14, 0.8), at(0.84, 1.14, 0.9), at(-0.84, 1.14, 0.9)], [at(-0.84, 1.22, 0.8), at(0.84, 1.22, 0.8), at(0.84, 1.22, 0.9), at(-0.84, 1.22, 0.9)])
      for (const u of [-0.45, -0.3, -0.15, 0.15, 0.3, 0.45]) { bar(S.orange, at(u, 1.14, 0.83), at(u * 0.7, 0.82, 0.86), 0.045, 4); bar(S.orange, at(u * 0.7, 0.82, 0.86), at(u * 0.35, 0.68, 0.83), 0.045, 4) } // clear of the arms' inner face at 0.94
    } else flat(S.orange, [[-0.4, 0.75], [0.4, 0.75], [0.5, 1.1], [-0.5, 1.1]], 0.82)
  }
}

// ----------------------------------------------------------------- arms ----
/** An arm about its hub, parked: +x points out from the column, its raised end lies toward +y. */
function arm(S: Set, detail: boolean) {
  const q = Math.SQRT1_2, x0 = 0.95 - D, x1 = 1.38 - D
  /** (along the arm, across it, out) */
  const at = (s: number, v: number, x: number): V3 => [x, (s - v) * q, (s + v) * q]
  const w = 0.385, L = REACH + 0.12
  const plan: Pt[] = detail ? [[-L - 0.2, -0.2], [-L, -w], [L, -w], [L + 0.2, -0.2], [L + 0.2, 0.2], [L, w], [-L, w], [-L - 0.2, 0.2]] : [[-L, -w], [L, -w], [L, w], [-L, w]]
  prism(S.steel, plan.map(([s, v]) => at(s, v, x0)), plan.map(([s, v]) => at(s, v, x1)))
  if (detail) for (const s of [-1, 1]) {
    const run = (x: number, v0: number, v1: number, p: Part, out: number) => poly(p, [at(s * 0.75, v0, x), at(s * (REACH - 0.4), v0, x), at(s * (REACH - 0.4), v1, x), at(s * 0.75, v1, x)], [out, 0, 0])
    run(x0 - 0.01, -0.25, 0.25, S.dark, -1)                              // the channel on its inner side
    for (const v of [-0.3, 0.27]) run(x1 + 0.01, v, v + 0.03, S.dark, 1)      // its lines of rivets
  }
  // the shaft, and the drives behind the pivots
  turned([[-0.35, 0.36], [0.85, 0.36]], () => S.steel, detail ? 12 : 6)
  for (const s of [-1, 1]) turned(detail ? [[x0, 0.3], [-0.52, 0.3], [-0.62, 0.22]] : [[x0, 0.3], [-0.6, 0.28]], () => S.steel, detail ? 12 : 6, s * E, s * E, S.steel)
  // the radial engine: six finned cylinders round an orange cap
  for (let i = 0; i < 6; i++) {
    const a = deg(15) + (i / 6) * TAU, d: V3 = [0, Math.cos(a), Math.sin(a)], t: V3 = [0, -d[2], d[1]], m = detail ? 6 : 4
    const ring = (r: number, h: number): V3[] => Array.from({ length: m }, (_, j) => { const b = ((j + 0.5) / m) * TAU; return add(add([1.1, 0, 0], mul(d, r)), add(mul(t, h * Math.cos(b)), [h * 0.95 * Math.sin(b), 0, 0])) })
    const st: Pt[] = detail ? [[0.24, 0.13], [0.42, 0.21], [0.47, 0.25], [0.55, 0.23], [0.6, 0.26], [0.78, 0.15]] : [[0.22, 0.13], [0.77, 0.24]]
    for (let j = 0; j < st.length - 1; j++) prism(detail && j % 2 ? S.steel : S.dark, ring(...st[j]), ring(...st[j + 1]), j === st.length - 2 ? 'a' : 'ab')
  }
  turned(detail ? [[0.85, 0.34], [1.24, 0.3], [1.28, 0.27]] : [[0.85, 0.32], [1.24, 0.3]], () => S.dark, detail ? 14 : 8)
  turned(detail ? [[1.24, 0.29], [1.34, 0.27], [1.39, 0.2]] : [[1.24, 0.3], [1.36, 0.24]], () => S.orange, detail ? 14 : 8, 0, 0, S.orange)
}

/** A gondola about its pivot, level: the shield, then two pairs of seats back to back. */
function gondola(S: Set, detail: boolean) {
  const x = 0.27, R = 0.93, base = -0.62, k = detail ? 18 : 10, a0 = Math.asin(base / R)
  const rim: Pt[] = Array.from({ length: k + 1 }, (_, i): Pt => { const a = a0 + (i / k) * (Math.PI - 2 * a0); return [R * Math.cos(a), R * Math.sin(a)] })
  prism(S.steel, rim.map(([y, z]): V3 => [x, y, z]), rim.map(([y, z]): V3 => [x + 0.06, y, z]))
  // three panes: over the pivot and to either side
  const pane = (from: number, to: number, r0: number, r1: number, n: number): Pt[] => [...Array.from({ length: n + 1 }, (_, i): Pt => { const a = deg(from + ((to - from) * i) / n); return [r1 * Math.cos(a), r1 * Math.sin(a)] }), ...Array.from({ length: 2 }, (_, i): Pt => { const a = deg(to + (from - to) * (0.2 + 0.6 * i)); return [r0 * Math.cos(a), r0 * Math.sin(a)] })]
  for (const [f, t] of [[42, 138], [-34, 28], [152, 214]]) for (const [w, o] of [[x - 0.012, -1], [x + 0.072, 1]]) poly(S.glass, pane(f, t, 0.46, 0.82, detail ? 6 : 3).map(([y, z]): V3 => [w, y, z]), [o, 0, 0])
  if (detail) {
    turned([[0.23, 0.26], [0.42, 0.22]], () => S.steel, 10)
    for (const s of [-1, 1]) for (const xx of [0.42]) { const h: V3[] = [[x, s * 0.9, 0.35], [xx, s * 1.12, 0.2], [xx, s * 1.12, -0.35], [x, s * 0.85, -0.5]]; h.slice(1).forEach((p, i) => bar(S.white, h[i], p, 0.018, 3)) }
  }
  box(S.dark, x + 0.12, 1.46, -0.15, 0.15, -0.55, detail ? 0.5 : 0.62)
  box(S.steel, x + 0.06, 1.46, -0.52, 0.52, base, base + 0.08)
  if (detail) prism(S.steel, [[0.55, -0.12, 0.5], [1.4, -0.12, 0.5], [1.4, 0.12, 0.5], [0.55, 0.12, 0.5]], [[0.6, -0.08, 0.64], [1.35, -0.08, 0.64], [1.35, 0.08, 0.64], [0.6, 0.08, 0.64]], 'a')
  for (const s of [-1, 1]) {
    const slab = (p: Part, x0: number, x1: number, r: Pt[], skip = '') => prism(p, r.map(([y, z]): V3 => [x0, s * y, z]), r.map(([y, z]): V3 => [x1, s * y, z]), skip)
    if (!detail) {
      slab(S.copper, 0.45, 1.42, [[0.15, -0.38], [0.76, -0.38], [0.8, -0.16], [0.34, -0.2], [0.3, 0.6], [0.15, 0.68]])
      continue
    }
    for (const c of [0.66, 1.2]) {
      slab(S.copper, c - 0.2, c + 0.2, [[0.16, -0.3], [0.38, -0.3], [0.32, 0.4], [0.16, 0.4]])
      slab(S.copper, c - 0.12, c + 0.12, [[0.16, 0.4], [0.32, 0.4], [0.28, 0.66], [0.18, 0.68]], '')
      slab(S.copper, c - 0.21, c + 0.21, [[0.3, -0.42], [0.72, -0.4], [0.82, -0.2], [0.72, -0.2], [0.36, -0.28]])
      slab(S.steel, c - 0.08, c + 0.08, [[0.62, -0.42], [0.74, -0.4], [0.68, -0.78], [0.58, -0.78]])
      for (const o of [-0.19, 0.19]) {                        // the shoulder bars
        bar(S.dark, [c + o * 0.8, s * 0.22, 0.52], [c + o, s * 0.5, 0.42], 0.05, 3)
        bar(S.dark, [c + o, s * 0.5, 0.42], [c + o, s * 0.58, -0.02], 0.05, 3)
        bar(S.white, [c + o, s * 0.58, 0.02], [c + o * 0.3, s * 0.6, -0.16], 0.02, 3)
      }
    }
  }
}

// --------------------------------------------------------------- canopy ----
const BAY = deg(32.5), FROM = deg(186)
function canopy(S: Set, detail: boolean) {
  const at = (r: number, i: number, z: number): V3 => [r * Math.cos(FROM + i * BAY), r * Math.sin(FROM + i * BAY), z + G]
  const zi = 3.5, zo = 3.27
  for (let i = 0; i < 5; i++) {
    const r = [at(6.75, i, zi), at(6.75, i + 1, zi), at(9.55, i + 1, zo), at(9.55, i, zo)], p = S[i % 2 ? 'tan' : 'orange']
    poly(p, r, [0, 0, 1]); poly(p, r.map((q) => add(q, [0, 0, -0.03])), [0, 0, -1])
    const beam = (a: V3, b: V3) => detail ? bar(S.bronze, a, b, 0.09, 4) : bar(S.bronze, a, b, 0.11, 3)
    beam(at(9.6, i, zo - 0.06), at(9.6, i + 1, zo - 0.06)); beam(at(6.7, i, zi - 0.06), at(6.7, i + 1, zi - 0.06))
  }
  for (let i = 0; i < 6; i++) {
    bar(S.bronze, at(6.6, i, zi - 0.1), at(9.6, i, zo - 0.1), detail ? 0.09 : 0.11, detail ? 4 : 3, detail)
    const b = at(9.62, i, 0), a = FROM + i * BAY, o: V3 = [Math.cos(a), Math.sin(a), 0], t: V3 = [-o[1], o[0], 0], h = 0.13
    const sq = (z: number) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]): V3 => add([b[0], b[1], z], add(mul(o, u * h), mul(t, v * h))))
    prism(S.bronze, sq(0), sq(3.62 + G), 'a')
    if (i > 2) {                                    // the floodlight on the post, turned in and down
      const c = add([b[0], b[1], 2.92 + G], mul(o, -0.24)), out = unit([-o[0], -o[1], -0.9]), up = unit([-o[0] * 0.9, -o[1] * 0.9, 1])
      const f = (w: number, e: number) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => add(add(c, mul(out, w)), add(mul(t, u * 0.17 * e), mul(up, v * 0.11 * e))))
      if (detail) prism(S.dark, f(-0.09, 0.8), f(0, 1.1))
      poly(S.neon, f(0.012, 1), out)
    }
  }
}

// -------------------------------------------------------------- station ----
function station(S: Set, detail: boolean) {
  const a = deg(-75.6), u: V3 = [Math.cos(a), Math.sin(a), 0], v: V3 = [-u[1], u[0], 0], o = W(99.85, -244.91, 0)
  /** s along the building from its north end, b across from the ride's side, z over the floor. */
  const at = (s: number, b: number, z: number): V3 => add(add(o, mul(u, s)), add(mul(v, b), [0, 0, z]))
  const L = 8.3, B = 4.2, roof = (b: number) => 4.62 - 0.136 * b
  const ring: Pt[] = [[0, 0], [L, 0], [L, B], [0, B]]
  prism(S.wall, ring.map(([s, b]) => at(s, b, -G)), ring.map(([s, b]) => at(s, b, roof(b))), 'ab')
  poly(S.steel, ring.map(([s, b]) => at(s, b, roof(b))), [0, 0, 1])
  poly(S.white, [[0.15, 0.2], [L - 0.15, 0.2], [L - 0.15, B - 0.15], [0.15, B - 0.15]].map(([s, b]) => at(s, b, roof(b) + 0.015)), [0, 0, 1])
  const west = (p: Part, r: Pt[], w: number) => poly(p, r.map(([s, z]) => at(s, -w, z)), mul(v, -1))
  const south = (p: Part, r: Pt[], w: number) => poly(p, r.map(([b, z]) => at(L + w, b, z)), u)
  const rect = (x0: number, x1: number, z0: number, z1: number): Pt[] => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]
  // toward the ride: an orange girder, the black band, the big window
  prism(S.wall, [at(0, 0, 4.12), at(L, 0, 4.12), at(L, -0.2, 4.12), at(0, -0.2, 4.12)], [at(0, 0, 4.66), at(L, 0, 4.66), at(L, -0.2, 4.66), at(0, -0.2, 4.66)])
  if (detail) for (const z of [4.12, 4.6]) prism(S.wall, [at(0, -0.2, z), at(L, -0.2, z), at(L, -0.32, z), at(0, -0.32, z)], [at(0, -0.2, z + 0.06), at(L, -0.2, z + 0.06), at(L, -0.32, z + 0.06), at(0, -0.32, z + 0.06)])
  west(S.dark, rect(0.05, L - 0.1, 3.52, 4.12), 0.03)
  west(S.dark, [[2.6, 3.52], [3.0, 3.22], [5.0, 3.22], [5.4, 3.52]], 0.03)
  west(S.steel, rect(5.95, 8.15, 0.85, 3.42), 0.03)
  if (detail) { west(S.window, rect(6.12, 7.98, 1.02, 2.72), 0.045); west(S.window, rect(6.12, 7.98, 2.8, 3.28), 0.045) } else west(S.window, rect(6.12, 7.98, 1.02, 3.28), 0.045)
  // the south end: window at the corner, door, steel kick plate
  south(S.steel, rect(0.3, 1.2, 0.45, 3.42), 0.03); south(S.window, rect(0.36, 1.02, 0.6, 3.3), 0.045)
  south(S.white, rect(1.88, 2.92, -G, 2.12), 0.03); south(S.window, rect(2.0, 2.8, 0.12, 2.0), 0.045)
  south(S.steel, [[3.42, 0], [B, 0], [B, 0.85], [3.42, 1.3]], 0.03)
  if (detail) { prism(S.dark, [at(L, 2.12, 2.72), at(L, 2.36, 2.72), at(L + 0.16, 2.36, 2.72), at(L + 0.16, 2.12, 2.72)], [at(L, 2.12, 2.98), at(L, 2.36, 2.98), at(L + 0.12, 2.36, 2.98), at(L + 0.12, 2.12, 2.98)]); poly(S.neon, [at(L + 0.02, 2.14, 2.71), at(L + 0.02, 2.34, 2.71), at(L + 0.14, 2.34, 2.71), at(L + 0.14, 2.14, 2.71)], [0, 0, -1]) }
  // the three yellow portals over the roof
  const T = 5.48
  for (const s of [0.02, 4.15, L + 0.02]) {
    const end = s > L, h = 0.08, face = (r: Pt[]) => prism(S.gold, r.map(([b, z]) => at(s - h, b, z)), r.map(([b, z]) => at(s + h, b, z)))
    const foot = end || s < 1 ? 3.95 : 4.6
    face([[-0.42, foot], [0.32, foot - (end ? 0.3 : 0)], [0.32, T], [-0.24, T], [-0.42, T - 0.18]])
    const f2 = end ? 3.72 : roof(4) - 0.05
    face([[3.72, end ? f2 - 0.2 : f2], [4.42, f2 + 0.12], [4.42, T - 0.18], [4.24, T], [3.72, T]])
    if (end) { face([[0.17, 0], [0.32, 0], [0.32, 3.66], [0.17, 3.7]]); face([[3.72, 1.15], [3.87, 1.05], [3.87, 3.6], [3.72, 3.53]]) }
    face([[0.32, 4.98], [3.72, 4.98], [3.72, 5.07], [0.32, 5.07]]); face([[0.32, T - 0.09], [3.72, T - 0.09], [3.72, T], [0.32, T]])
    const n = detail ? 10 : 6
    for (let i = 0; i < n; i++) { const b0 = 0.4 + (3.24 * i) / n, b1 = 0.4 + (3.24 * (i + 1)) / n, z0 = i % 2 ? 5.38 : 5.06, z1 = i % 2 ? 5.06 : 5.38; bar(S.gold, at(s, b0, z0), at(s, b1, z1), 0.045, detail ? 4 : 3) }
    if (detail) for (const b of [0, 4.1]) for (const w of [1, -1]) poly(S.dark, disc(b, 5.2, 0.13, 10).map(([x, z]) => at(s + w * (h + 0.006), x, z)), mul(u, w))
  }
  bar(S.gold, at(0, -0.26, T - 0.07), at(L, -0.26, T - 0.07), 0.04, detail ? 4 : 3)
}

// ----------------------------------------------------------------- sign ----
// Traced from photo 53007168113, squared up at 600 px a metre: letters, each an outline and its counters.
const FINE: Pt[][][] = [
  [[[310,180],[492,184],[485,192],[476,227],[458,243],[340,244],[328,256],[309,351],[312,362],[309,371],[306,366],[300,389],[301,397],[318,406],[381,408],[391,401],[398,360],[356,359],[354,355],[367,299],[469,300],[462,308],[436,437],[417,464],[262,461],[246,458],[239,449],[235,435],[274,258],[290,198],[298,186]]],
  [[[535,184],[704,186],[713,191],[708,193],[696,238],[584,243],[570,251],[566,262],[562,297],[642,290],[660,290],[660,294],[654,298],[643,343],[549,354],[539,394],[558,402],[665,388],[652,438],[586,451],[487,461],[478,453],[478,438]]],
  [[[771,187],[927,189],[940,196],[885,401],[832,411],[851,340],[850,324],[754,385],[746,427],[696,435],[748,207],[756,193]],[[859,230],[871,231],[877,238],[870,267],[769,326],[790,240],[804,233]]],
  [[[990,189],[1136,190],[1162,197],[1165,224],[1151,262],[1134,276],[1083,296],[1097,340],[1129,349],[1120,387],[1069,388],[1059,384],[1050,369],[1038,318],[1033,317],[991,337],[976,392],[927,398],[955,289]],[[1026,226],[1102,227],[1108,238],[1095,249],[1009,283]]],
  [[[691,492],[707,492],[715,501],[696,582],[641,588],[645,558],[638,552],[564,559],[553,568],[553,575],[561,581],[672,640],[675,657],[655,711],[646,722],[634,727],[465,726],[454,719],[470,663],[478,653],[531,654],[523,662],[520,679],[536,685],[604,684],[613,677],[609,665],[506,610],[495,597],[494,583],[518,520],[533,512]]],
  [[[936,452],[950,456],[954,470],[933,553],[922,571],[828,636],[764,671],[746,726],[699,728],[697,719],[762,482]],[[874,517],[885,523],[885,532],[875,545],[798,595],[788,595],[803,529]]],
  [[[1048,440],[1056,443],[990,717],[979,729],[934,730],[1000,448]]],
  [[[1115,435],[1274,441],[1291,446],[1298,456],[1298,475],[1243,711],[1238,728],[1231,733],[1181,733],[1231,515],[1226,498],[1187,495],[1140,497],[1091,724],[1079,731],[1034,730],[1100,442],[1104,436]]],
]
const COARSE: Pt[][][] = [
  [[[310,180],[492,184],[476,227],[458,243],[340,244],[328,256],[300,389],[318,406],[391,401],[398,360],[354,355],[367,299],[469,300],[436,437],[417,464],[262,461],[239,449],[274,258],[290,198]]],
  [[[535,184],[713,191],[696,238],[584,243],[566,262],[562,297],[660,294],[643,343],[549,354],[539,394],[558,402],[665,388],[652,438],[487,461],[478,438]]],
  [[[771,187],[940,196],[885,401],[832,411],[850,324],[754,385],[746,427],[696,435],[748,207]],[[859,230],[877,238],[870,267],[769,326],[790,240]]],
  [[[990,189],[1162,197],[1165,224],[1151,262],[1083,296],[1097,340],[1129,349],[1120,387],[1059,384],[1033,317],[991,337],[976,392],[927,398]],[[1026,226],[1102,227],[1108,238],[1009,283]]],
  [[[691,492],[715,501],[696,582],[641,588],[638,552],[553,568],[672,640],[675,657],[646,722],[454,719],[478,653],[531,654],[520,679],[536,685],[613,677],[609,665],[495,597],[518,520]]],
  [[[936,452],[950,456],[954,470],[922,571],[764,671],[746,726],[699,728],[762,482]],[[874,517],[885,523],[875,545],[788,595],[803,529]]],
  [[[1048,440],[1056,443],[990,717],[979,729],[934,730],[1000,448]]],
  [[[1115,435],[1274,441],[1298,456],[1231,733],[1181,733],[1231,515],[1226,498],[1187,495],[1140,497],[1091,724],[1034,730],[1100,442]]],
]
const SIGN = W(103.42, -258.87, 1.72)
/** Moves every edge of an outline out by d: the black backing round a letter. */
function grow(r: Pt[], d: number): Pt[] {
  const s = r.reduce((t, p, i) => t + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0) > 0 ? 1 : -1
  return r.map((p, i) => {
    const a = r[(i - 1 + r.length) % r.length], b = r[(i + 1) % r.length], e = unit([p[0] - a[0], p[1] - a[1], 0]), f = unit([b[0] - p[0], b[1] - p[1], 0])
    const n: Pt = [(e[1] + f[1]) * s, -(e[0] + f[0]) * s], k = d / Math.max(0.5, (n[0] ** 2 + n[1] ** 2) / 2)
    return [p[0] + n[0] * k, p[1] + n[1] * k]
  })
}
function sign(S: Set, detail: boolean) {
  const right = unit([1.36, 2.23, 0]), n: V3 = [right[1], -right[0], 0], K1 = 1 / 600
  const at = (x: number, y: number, w: number): V3 => add(add(add(SIGN, mul(right, x * K1)), [0, 0, (180 - y) * K1]), mul(n, w))
  const cut = (p: Part, r: Pt[], w1: number, w0?: number, back?: Part) => cutout(p, r.map(([x, y]): Pt => [x, -y]), (x, y, w) => at(x, -y, w), w1, w0, back)
  const rect = (x0: number, x1: number, y0: number, y1: number, c = 24): Pt[] => [[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]]
  for (const x of [210, 1370]) { const q = (h: number) => [[-55, 0], [55, 0], [55, -0.18], [-55, -0.18]].map(([dx, w]): V3 => { const p = at(x + dx, 0, w); return [p[0], p[1], h] }); prism(S.dark, q(0), q(1.2 + G), 'ab') }
  cut(S.white, rect(0, 1580, 180, 740), 0.09, 0)
  if (detail) {
    cut(S.steel, rect(160, 1440, 205, 715), 0.095)
    for (const x of [88, 1510]) for (let i = 0; i < 6; i++) cut(S.dark, disc(x, 245 + i * 81, 21, 8), 0.095)
  }
  cut(S.gold, rect(215, 1385, 250, 655), 0.1)
  cut(S.dark, detail ? cog(807, 457, 385, 452, 24) : cog(807, 457, 370, 452, 11), 0.13, -0.06)      // right through the panel
  const L = detail ? FINE : COARSE
  COARSE.forEach(([r]) => cut(S.dark, grow(r, 15), 0.15, detail ? 0.09 : undefined))
  for (const [r, ...holes] of L) { cut(S.orange, r, 0.19, detail ? 0.15 : undefined); for (const h of holes) cut(S.dark, h, 0.195) }
  for (const [x, y, r, teeth, spokes] of [[1275, 316, 140, 26, 6], [325, 600, 180, 28, 3]]) {
    cut(S.dark, disc(x, y, r + 8, detail ? 20 : 10), 0.17, detail ? 0.09 : undefined)
    cut(S.orange, detail ? cog(x, y, r * 0.88, r, teeth) : disc(x, y, r * 0.95, 12), 0.2)
    for (let i = 0; i < spokes; i++) {
      const g = (0.24 * 6) / spokes, a = ((i + 0.5) / spokes) * TAU + 0.5, h = Math.PI / spokes - g * 0.55, m = detail ? 5 : 2
      const arc = (rr: number, e: number) => Array.from({ length: m + 1 }, (_, j): Pt => { const t = a + (e * h * (2 * j - m)) / m; return [x + rr * Math.cos(t), y + rr * Math.sin(t)] })
      const o = arc(r * 0.7, 1), ii = arc(r * 0.38, -0.8)
      for (let j = 0; j < m; j++) cut(S.dark, [o[j], o[j + 1], ii[m - 1 - j], ii[m - j]], 0.205)
    }
    if (detail) cut(S.dark, disc(x, y, r * 0.17, 8), 0.205)
  }
  if (detail) { const c = at(700, 740, 0.75), f = (h: number, e: number) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add([c[0], c[1], h], add(mul(right, i * e), mul(n, j * e * 0.7)))); prism(S.dark, f(0, 0.09), f(0.2 + G, 0.12), 'a'); poly(S.neon, f(0.21 + G, 0.1), [0, 0, 1]) }
}

// ---------------------------------------------------------------- output ----
async function write(detail: boolean) {
  const S = newSet(), C = newSet(), A = newSet(), B = newSet()
  lathe([[1.12, 0], [1.12, G], [1.02, 0.35 + G], [0.95, 0.62 + G], [0, 0.62 + G]], () => S.dark, detail ? 20 : 8, !detail)
  if (detail) lathe([[0.48, 0.62 + G], [0.48, 2.75 + G]], () => S.dark, 12) // the mast the column climbs, inside it at rest
  canopy(S, detail)
  station(S, detail)
  sign(S, detail)
  column(C, detail)
  arm(A, detail)
  gondola(B, detail)
  // the floodlighting: the sign from its foot, the ride evenly from the masts round it
  const near = (p: V3) => Math.max(0, 1 - Math.hypot(p[0] - SIGN[0] - 0.68, p[1] - SIGN[1] - 1.12) / 1.7)
  const lit = (k: K, moving: boolean): MaterialSpec => (k === 'neon' || k === 'glass' || k === 'window' ? M[k] : { ...M[k], floodlight: moving ? (_, n) => 0.45 - 0.15 * n[2] : (p, n) => (near(p) > 0 ? 0.75 * Math.max(0, dot(n, [0.854, -0.52, 0])) * Math.min(1, near(p) * 3) : 0) })
  const list = (s: Set, moving: boolean) => {
    if (detail) return (Object.keys(M) as K[]).filter((k) => s[k].triangles).map((k) => ({ part: s[k], material: lit(k, moving) }))
    const out = new Map<K, Part>()
    for (const k of Object.keys(M) as K[]) if (s[k].triangles) {
      const to = LOW[k] ?? k, p = out.get(to) ?? new Part()
      p.pos.push(...s[k].pos); p.nrm.push(...s[k].nrm)
      out.set(to, p)
    }
    return [...out].map(([k, part]) => ({ part, material: lit(k, moving) }))
  }
  const nodes: NodeSpec[] = [{ name: 'column', translation: [0, 0, G], parts: list(C, true) }], turns = new Map<string, Quat>([['column', axisAngle([0, 0, 1], TURN)]])
  const times = detail ? keyTimes(LOOP, 0.1, 0.02, [swept, round], [rise]) : []
  const channels: ChannelSpec[] = [{ node: 0, path: 'translation', values: times.map((t) => [0, 0, G + rise(t)]) }, { node: 0, path: 'rotation', values: times.map((t) => axisAngle([0, 0, 1], TURN + round(t))) }]
  const level = [1, -1].map((s) => times.map((t) => axisAngle([1, 0, 0], -s * swept(t)))) // the gondolas, turned back as far as their arm turns
  const armParts = list(A, true), carParts = list(B, true)
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2, id = nodes.length
    turns.set(`arm-${i + 1}`, axisAngle([0, 0, 1], a))
    nodes.push({ name: `arm-${i + 1}`, parent: 0, translation: [D * Math.cos(a), D * Math.sin(a), HUB], parts: armParts })
    channels.push({ node: id, path: 'rotation', values: times.map((t) => both(axisAngle([0, 0, 1], a), axisAngle([1, 0, 0], (i % 2 ? -1 : 1) * swept(t)))) })
    for (const s of [1, -1]) channels.push({ node: nodes.push({ name: `gondola-${i + 1}${s > 0 ? 'a' : 'b'}`, parent: id, translation: [0, s * E, s * E], parts: carParts }) - 1, path: 'rotation', values: level[i % 2] })
  }
  const root = list(S, false)
  const glb = setRotations(writeGlb('Gear Spin', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 7.35 + G,
  }, detail ? { nodes, animation: { name: 'ride', times, channels } } : { nodes }), turns)
  const all = [...root, ...nodes.flatMap((n) => n.parts)], count = all.reduce((s, { part }) => s + part.triangles, 0), by: Record<string, number> = {}
  for (const { part, material } of all) by[material.name] = (by[material.name] ?? 0) + part.triangles
  if (count > (detail ? 14_000 : 3000)) throw new Error(`Over budget: ${count} triangles ${JSON.stringify(by)}`)
  const out = new URL(`../models/carowinds-gear-spin${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes`, JSON.stringify(by))
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
