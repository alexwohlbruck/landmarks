/**
 * Gyro Force, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-gyro-force.ts
 * writes models/carowinds-gyro-force.glb and models/carowinds-gyro-force.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the middle
 * of the ride's round pad. A Chance Trabant of 1974 (Lady Luck at Adventureland,
 * Iowa, until 2021), here since 2023: a shallow cone with 20 two-seat cars round
 * its rim, which spins and tilts.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024, public domain): the wheel's
 *   rim without its cars (4.05 m), the cone's slope and top (2.05 m); the gauge wall (an arc of 6.6 m radius, 3.9 m
 *   high); the three-bay canopy (3.05 falling to 2.88 m); the booth's roof
 *   (3.8 m); the entrance gate's place and width (3.65 m).
 * - Cameras of photos 53006845094 and "2026 01", fitted to those: where the
 *   wheel loads, the cars' height, the gate (posts 3.79 and 4.01 m, rail
 *   4.22 m, panel, sign, barrier), the gauge wall's black face.
 *   The wheel rides an eccentric boom, so it does not always stop in one place: the
 *   lidar has it 3 m further west, the photos where it is drawn, 2 m off its base.
 * - OSM (ODbL): the pad (way/1205508836), the canopy (way/1205508837). NAIP, June
 *   2025: the canopy's teal, white and teal bays.
 * - Published (Coasterpedia): Chance Trabant, 40 riders. The cars are numbered to 20.
 *
 * Photos (evidence): Jeremy Thompson, 14 June 2023, CC BY 2.0, Flickr 53006845094
 * (the gate, from which the letters are traced; the wheel tilted); Time93, "Gyro
 * Force (Carowinds) 2026 01", 3 August 2026, CC BY-SA 4.0 (the wheel loading, the
 * gauge wall, the gate from the side).
 *
 * Estimated: the seats inside the cars, the wall's legs. Invented: the booth's
 * walls (no photo shows them). Left out: fences, warning boards, the floodlight
 * masts (their places are not measured), the gauges' small words.
 *
 * Night: no open night photo. The sign has lamps under it and floodlight masts
 * stand by the ride, so all is washed; the gate's two blue beacons glow.
 * No bare metal: every surface is paint.
 *
 * It moves (see "Animation" in STYLE.md), in the close-up model only: a 60 s
 * loop. Frame 0 lies flat, as it loads. The wheel spins up flat, the boom tilts
 * it, then the turret under it turns the other way, so that the tilt runs round
 * like a coin settling on a table; all is undone in the opposite order.
 * - Known: that order and the opposed turns (thedod3.com); 30 degrees of tilt and
 *   counterclockwise, for its sister at Kings Island (KICentral), which is also
 *   the way the cars face; the wheel sits about 2 m off the turret's axis (lidar
 *   and photos, above). Photo 53006845094 catches it at about 15 degrees.
 * - Estimated: the speeds, 12 turns a minute for the wheel and 7 for the turret.
 *   Chance gives 20 and 10 for the faster Wipeout that followed it.
 * - Invented: what is under the wheel, which no photo shows: a low deck, a drum
 *   that lifts as the boom tilts, the boom, and the wheel's plain underside.
 */
import { Part, axisAngle, writeGlb, type ChannelSpec, type MaterialSpec, type NodeSpec, type V3 } from './mesh'
import { finish } from './palette'
import { TAU, P, add, bar, box, deg, lathe, mul, poly, prism } from './carowinds-windseeker'
import { cutout } from './carowinds-fury-325'
import { keyTimes, smooth, turned, type Run } from './ride-motion'

/** Height (NAVD88) of y = 0, and the pad above it. The map's terrain predates the 2023 pad and falls 1.2 m to the west, so posts and walls run on down. */
const DATUM = 194.8, G = 196.02 - DATUM
const O = [66.75, -291.9]                       // in the lidar's frame; OSM is 0.55 m north of it
const W = (x: number, y: number, z: number): V3 => [x - O[0], y - O[1], z + G]
const HUB: V3 = W(68.33, -290.9, 0)

const M = {
  yellow: finish('car-yellow', 0xf0a22e),       // cars, cap, sign's letters, barrier
  white: finish('panel-white', 0xe9ebed),
  grey: finish('gate-grey', 0xaaa7ab),          // gate, canopy frame
  dark: finish('engine-dark', 0x454b57),        // cone's upper half, gauge face, skirt
  red: finish('barrier-red', 0xcc3a35),
  teal: finish('canopy-teal', 0x35a0b2),
  green: finish('gauge-green', 0x3f9a62),
  navy: finish('sign-navy', 0x35397a),
  shell: finish('wall-shell', 0xc9c9d0),        // the gauge wall's casing
  slate: finish('sign-slate', 0x7f8782),        // the panel behind the sign
  beacon: finish('neon-lantern', 0x2f49d1),
}
type K = keyof typeof M
type Set = Record<K, Part>
type Pt = [number, number]
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Set
const LOW: Partial<Record<K, K>> = { green: 'teal', navy: 'dark', shell: 'grey', slate: 'grey' }

// ---------------------------------------------------------------- wheel ----
const CARS = 20, R = 4.05
/** About the wheel's axis, at the pad's height. */
function wheel(S: Set, detail: boolean) {
  const step = TAU / CARS, k = detail ? 40 : 20
  lathe([[0.58, 1.86], [0.58, 1.94], [0.43, 2.08], [0, 2.08]], () => S.yellow, detail ? 16 : 8, true)
  lathe([[2.04, 1.21], [1.2, 1.46], [0.55, 1.88]], () => S.dark, CARS)
  lathe([[3, 0.97], [2.04, 1.21]], () => S.white, CARS)
  lathe([[R, 0.4], [3, 0.44], [3, 0.97]], () => S.white, CARS)
  lathe([[3.85, 0.28], [R, 0.28], [R, 0.4]], () => S.grey, k)
  for (let i = 0; i < CARS; i++) {
    const a = i * step, at = (r: number, f: number, z: number): V3 => P(r, a + f * step, z)
    if (detail) {
      bar(S.dark, at(2.96, 0, 1), at(2.04, 0, 1.23), 0.035, 3)             // the seams between the panels
      bar(S.white, at(2, 0, 1.23), at(1.2, 0, 1.47), 0.014, 3); bar(S.white, at(1.2, 0, 1.47), at(0.56, 0, 1.88), 0.014, 3)
    }
    // the side: upright at the back, raked at the front
    const side: Pt[] = [[0.02, 0.4], [0.6, 0.4], [0.4, 1], [0, 1]]
    prism(S.yellow, side.map(([f, z]) => at(R + 0.03, f, z)), side.map(([f, z]) => at(R - 0.05, f, z)), detail ? '' : 'b')
    if (!detail) { poly(S.yellow, side.map(([f, z]) => at(R - 0.05, f, z)), mul(at(1, 0.2, 0), -1)); prism(S.white, [at(3, 0.02, 0.4), at(R - 0.05, 0.02, 0.4), at(R - 0.05, 0.02, 0.92), at(3, 0.02, 0.98)], [at(3, 0.2, 0.4), at(R - 0.05, 0.16, 0.4), at(R - 0.05, 0.1, 0.92), at(3, 0.1, 0.98)], 'b'); continue }
    // seat back, cushion, the raked panel in front, two grab bars
    prism(S.white, [at(2.97, 0.02, 0.4), at(R - 0.05, 0.02, 0.4), at(R - 0.05, 0.02, 0.96), at(2.97, 0.02, 1)], [at(2.97, 0.12, 0.4), at(R - 0.05, 0.1, 0.4), at(R - 0.05, 0.06, 0.96), at(2.97, 0.07, 1)])
    prism(S.dark, [at(3.05, 0.1, 0.4), at(R - 0.08, 0.09, 0.4), at(R - 0.08, 0.08, 0.6), at(3.05, 0.09, 0.6)], [at(3.05, 0.42, 0.4), at(R - 0.08, 0.38, 0.4), at(R - 0.08, 0.36, 0.6), at(3.05, 0.4, 0.6)])
    prism(S.white, [at(2.97, 0.66, 0.4), at(R - 0.05, 0.6, 0.4), at(R - 0.05, 0.42, 0.9), at(2.97, 0.46, 0.96)], [at(2.97, 0.74, 0.4), at(R - 0.05, 0.66, 0.4), at(R - 0.05, 0.46, 0.9), at(2.97, 0.52, 0.96)])
    bar(S.dark, at(3.05, 0.34, 0.98), at(R - 0.02, 0.3, 1.02), 0.022, 3); bar(S.dark, at(R - 0.02, 0.3, 1.02), at(R - 0.02, 0.4, 0.84), 0.022, 3)
    bar(S.grey, at(3.05, 0.8, 0.98), at(R, 0.62, 0.42), 0.02, 3)
  }
}

// --------------------------------------------------------------- motion ----
const LOOP = 60, TILT = deg(30), PIN = 0.65, PIN_Z = 0.75 // the boom is pinned PIN behind the turret's axis
const AXIS = W(67.4, -292.7, 0), OFF = Math.hypot(HUB[0] - AXIS[0], HUB[1] - AXIS[1]), LEAD = Math.atan2(HUB[1] - AXIS[1], HUB[0] - AXIS[0])
const WHEEL: Run = { start: 4, up: 8, down: 8, end: 56 }, TURRET: Run = { start: 15, up: 6, down: 6, end: 46 }
const tilt = (t: number) => TILT * Math.min(smooth((t - 10) / 8), smooth((53 - t) / 8))
const spun = (t: number) => turned(WHEEL, 9, t), swung = (t: number) => turned(TURRET, -3, t)
/** The drum's lift, which keeps the wheel's low side off the deck. */
const lift = (t: number) => 1.45 * Math.sin(tilt(t))

/** What carries the wheel: the turret about its axis, the boom about its pin (+x toward the wheel), the wheel's underside. */
function works(turret: Part, boom: Part, under: Part) {
  lathe([[0.5, 0.27], [0.5, 0.72], [0, 0.72]], () => turret, 16, true)
  box(turret, -PIN - 0.05, 0, -0.48, 0.48, 0.56, 0.7)
  for (const s of [-1, 1]) box(turret, -PIN - 0.05, -PIN + 0.12, s * 0.42 - 0.06, s * 0.42 + 0.06, 0.7, 0.84)
  box(boom, -0.1, PIN + OFF + 0.25, -0.34, 0.34, -0.02, 0.13)
  const ring = (h: number) => Array.from({ length: 10 }, (_, i) => add([PIN + OFF, 0, 0], P(0.3, (i / 10) * TAU, h)))
  prism(boom, ring(0.1), ring(1.02), 'ab')                                 // the axle the wheel turns on
  lathe([[0.3, 1.78], [0.55, 1.78], [1.2, 1.4], [2.04, 1.15], [2.94, 0.93], [2.98, 0.38], [3.85, 0.28]], () => under, CARS)
}

// ----------------------------------------------------------- gauge wall ----
function gauges(S: Set, detail: boolean) {
  const c = W(65.4, -289.1, 0), from = deg(154), to = deg(78), k = detail ? 16 : 8, r0 = 6.42, r1 = 6.78
  /** u from the left end (0) to the right (1) as seen from the ride. */
  const at = (u: number, r: number, z: number): V3 => { const a = from + (to - from) * u; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z + G] }
  const inward = (u: number) => { const a = from + (to - from) * u; return [-Math.cos(a), -Math.sin(a), 0] as V3 }
  const top = (u: number) => 3.93 - 0.22 * Math.max(0, 1 - Math.min(u, 1 - u) / 0.03), us = [0, 0.03, ...Array.from({ length: k - 1 }, (_, i) => 0.03 + (0.94 * (i + 1)) / k), 0.97, 1]
  us.slice(1).forEach((b, i) => {
    const a = us[i], q = (u: number): V3[] => [at(u, r0, 1.92), at(u, r1, 1.92), at(u, r1, top(u)), at(u, r0, top(u))], A = q(a), B = q(b), m = inward((a + b) / 2)
    poly(S.shell, [A[0], B[0], B[3], A[3]], m); poly(S.shell, [A[1], B[1], B[2], A[2]], mul(m, -1)); poly(S.shell, [A[3], B[3], B[2], A[2]], [0, 0, 1]); poly(S.shell, [A[0], B[0], B[1], A[1]], [0, 0, -1])
  })
  for (const [u, s] of [[0, -1], [1, 1]]) poly(S.shell, [at(u, r0, 1.92), at(u, r1, 1.92), at(u, r1, top(u)), at(u, r0, top(u))], mul([inward(u)[1], -inward(u)[0], 0], -s))
  const face = (p: Part, a: number, b: number, z0: number, z1: number, out: number, n = 1) => { for (let i = 0; i < n; i++) { const x = a + ((b - a) * i) / n, y = a + ((b - a) * (i + 1)) / n; poly(p, [at(x, r0 - out, z0), at(y, r0 - out, z0), at(y, r0 - out, z1), at(x, r0 - out, z1)], inward((x + y) / 2)) } }
  face(S.dark, 0.045, 0.955, 2.22, 3.72, 0.015, k)
  // the gauges: a red scale over three bars of green, amber and red, and one long pointer
  const X = (u: number) => 0.045 + 0.91 * u, row = (p: Part, a: number, b: number, z: number, h: number, seg: number) => { if (!detail) return face(p, X(a), X(b), z - h, z + h, 0.05, Math.max(1, Math.round((b - a) * 6))); const n = Math.max(1, Math.round((b - a) / seg)), d = (b - a) / n; for (let i = 0; i < n; i++) face(p, X(a + i * d), X(a + (i + 0.82) * d), z - h, z + h, 0.05) }
  row(S.yellow, 0.12, 0.165, 3.49, 0.055, 0.03); row(S.red, 0.17, 0.96, 3.49, 0.055, 0.03)
  for (const [z, g, y] of [[3.12, 0.58, 0.72], [2.97, 0.56, 0.65], [2.82, 0.96, 0.96]]) { row(S.green, 0.28, g, z, 0.05, 0.03); if (y > g) row(S.yellow, g, y, z, 0.05, 0.03); if (y < 0.96) row(S.red, y, 0.96, z, 0.05, 0.03) }
  row(S.red, 0.14, 0.34, 2.51, 0.03, 1); row(S.yellow, 0.34, 0.375, 2.51, 0.03, 1); row(S.green, 0.375, 0.72, 2.51, 0.03, 1)
  for (let i = 0; i < 9; i++) { const t = i / 8, u = 0.105 - 0.05 * Math.min(1, t * 2.2), z = t < 0.4 ? 3.47 - t * 0.5 : 3.27 - (t - 0.4) * 1.1; if (detail || i % 2 === 0) row(i < 3 ? S.yellow : S.green, u - 0.012, u + 0.012, z, detail ? 0.045 : 0.08, 1) }
  for (const u of [0.13, 0.87]) {
    const leg = (z: number, w: number): V3[] => [at(u - w, r0 + 0.04, z), at(u + w, r0 + 0.04, z), at(u + w, r1 - 0.04, z), at(u - w, r1 - 0.04, z)]
    prism(S.shell, leg(-G, 0.045), leg(1.92, 0.08), 'ab')
  }
}

// ------------------------------------------------------ canopy and booth ----
function buildings(S: Set, detail: boolean) {
  const I: Pt[] = [[60.2, -289.25], [59.95, -290.6], [59.95, -293.8], [60, -295.15]], E: Pt[] = [[57, -287.75], [55.45, -290.4], [55.4, -293.9], [56.4, -296.4]]
  for (let b = 0; b < 3; b++) {
    const q: V3[] = [[...I[b], 3.05], [...I[b + 1], 3.05], [...E[b + 1], 2.88], [...E[b], 2.88]].map(([x, y, z]) => W(x, y, z))
    poly(b === 1 ? S.white : S.teal, q, [0, 0, 1]); poly(b === 1 ? S.grey : S.teal, q.map((v) => add(v, [0, 0, -0.06])), [0, 0, -1])
    for (const [a, c] of [[0, 1], [2, 3], [1, 2], [3, 0]]) if (b === 2 || a !== 1) bar(S.grey, add(q[a], [0, 0, -0.12]), add(q[c], [0, 0, -0.12]), detail ? 0.1 : 0.13, 4)
  }
  for (const p of [...I, ...E]) box(S.grey, W(...p, 0)[0] - 0.09, W(...p, 0)[0] + 0.09, W(...p, 0)[1] - 0.09, W(...p, 0)[1] + 0.09, 0, 2.86 + G, 'ab')
  const roof: Pt[] = [[59.77, -300.17], [62.29, -298.3], [60.98, -296.52], [58.45, -298.39]], c = [60.37, -298.35]
  const ring = (k: number, z: number) => roof.map(([x, y]) => W(c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k, z))
  prism(S.shell, ring(0.88, -G), ring(0.88, 3.6), 'ab'); prism(S.white, ring(1, 3.6), ring(1, 3.82))
}

// ----------------------------------------------------------------- gate ----
// Traced from photo 53006845094, squared up: units of 0.95 mm, y down.
const LETTERS: Pt[][][] = [
  [[[262,108],[540,108],[595,160],[595,205],[515,205],[500,180],[318,180],[318,335],[510,335],[510,285],[412,285],[412,235],[597,235],[597,405],[275,405],[235,365],[235,140]]],
  [[[622,110],[705,110],[800,205],[895,110],[975,110],[965,155],[838,270],[838,405],[755,405],[755,270],[640,160]]],
  [[[1000,110],[1330,110],[1365,145],[1365,250],[1330,290],[1280,295],[1305,330],[1360,345],[1355,408],[1270,408],[1235,380],[1180,292],[1080,292],[1080,405],[998,405]],[[1085,180],[1270,180],[1280,195],[1280,215],[1270,222],[1085,222]]],
  [[[1440,110],[1720,110],[1760,150],[1760,365],[1720,408],[1435,408],[1395,365],[1395,150]],[[1480,180],[1675,180],[1675,340],[1480,340]]],
  [[[243,562],[470,562],[470,612],[308,612],[308,655],[455,655],[455,700],[308,700],[308,792],[243,792]]],
  [[[540,562],[765,562],[795,592],[795,765],[765,795],[545,795],[510,765],[510,595]],[[578,618],[728,618],[728,738],[578,738]]],
  [[[835,562],[1090,562],[1120,592],[1120,675],[1092,705],[1060,708],[1075,735],[1118,742],[1115,792],[1050,792],[1020,770],[975,705],[895,705],[895,792],[833,792]],[[898,618],[1050,618],[1050,648],[898,648]]],
  [[[1195,562],[1420,562],[1450,592],[1450,640],[1390,640],[1385,615],[1228,615],[1228,738],[1445,738],[1445,795],[1195,795],[1163,765],[1163,595]]],
  [[[1483,562],[1733,562],[1733,615],[1550,615],[1550,655],[1715,655],[1715,705],[1550,705],[1550,742],[1728,742],[1728,795],[1483,795]]],
]
const HEX: Pt[] = [[150,42],[1860,42],[1945,455],[1845,855],[145,855],[55,460]], FIELD: Pt[] = [[170,72],[1835,72],[1915,440],[1810,828],[165,828],[80,440]]
function gate(S: Set, detail: boolean) {
  const o = W(76.8, -292.365, 0), q = Math.SQRT1_2
  /** s along the gate, left to right from outside; z over the pad; w out toward the path. */
  const at = (s: number, z: number, w: number): V3 => [o[0] + (s + w) * q, o[1] + (s - w) * q, z + G]
  const slab = (p: Part, s0: number, s1: number, z0: number, z1: number, w0: number, w1: number, skip = '') => prism(p, [at(s0, z0, w0), at(s1, z0, w0), at(s1, z0, w1), at(s0, z0, w1)], [at(s0, z1, w0), at(s1, z1, w0), at(s1, z1, w1), at(s0, z1, w1)], skip)
  const flat = (p: Part, r: Pt[], w1: number, w0?: number) => cutout(p, r, (u, v, w) => at(u, v, w), w1, w0)
  for (const e of [-1, 1]) {
    for (const [x, t] of [[1.65, 3.79], [1.29, 4.01]]) {
      if (detail) for (const w of [-0.17, 0.08]) slab(S.grey, e * x - 0.075, e * x + 0.075, -G, t, w, w + 0.09, 'a')
      else slab(S.grey, e * x - 0.075, e * x + 0.075, -G, t, -0.17, 0.17, 'a')
    }
    if (detail) {
      slab(S.grey, e * 1.65 - 0.075, e * 1.65 + 0.075, 2.95, 3.07, -0.08, 0.08); slab(S.grey, e * 1.65 - 0.075, e * 1.65 + 0.075, 0, 0.25, -0.08, 0.08)
      for (const x of [1.65, 1.29]) prism(S.white, [at(e * x - 0.07, -0.05, 0.17), at(e * x + 0.07, -0.05, 0.17), at(e * x + 0.07, 0.3, 0.17), at(e * x - 0.07, 0.3, 0.17)], [at(e * x - 0.07, -0.05, 0.72), at(e * x + 0.07, -0.05, 0.72), at(e * x + 0.07, 0.04, 0.72), at(e * x - 0.07, 0.04, 0.72)])
    }
    const n = detail ? 13 : 7, z = (i: number) => 0.2 + (3.5 * i) / n
    for (let i = 0; i < n; i++) for (const w of detail ? [-0.12, 0.12] : [0]) bar(S.grey, at(e * (i % 2 ? 1.36 : 1.58), z(i), w), at(e * (i % 2 ? 1.58 : 1.36), z(i + 1), w), detail ? 0.028 : 0.05, 3)
    bar(S.grey, at(e * 1.6, 3.74, 0), at(e * 1.29, 3.97, 0), 0.05, 4)
    const b = at(e * 1.65, 0, 0), up = (r: number, z0: number, r2: number, z1: number, p: Part, m: number) => { const g = (rr: number, zz: number) => Array.from({ length: m }, (_, i): V3 => add([b[0], b[1], zz + G], P(rr, (i / m) * TAU, 0))); prism(p, g(r, z0), g(r2, z1), 'a') }
    if (detail) { up(0.025, 3.79, 0.025, 4, S.yellow, 5); up(0.04, 3.98, 0.075, 4.05, S.yellow, 8) } else up(0.04, 3.79, 0.07, 4.05, S.yellow, 4)
    up(0.065, 4.05, 0.05, 4.24, S.beacon, detail ? 8 : 5)
  }
  slab(S.grey, -1.22, 1.22, 3.88, 4.01, -0.17, 0.17)
  slab(S.slate, -1.21, 1.21, 2.75, 3.71, -0.05, 0.05)
  bar(S.dark, at(-1.21, 2.66, 0.16), at(1.21, 2.66, 0.16), 0.035, detail ? 4 : 3)
  if (detail) for (const s of [-0.75, 0, 0.75]) { bar(S.grey, at(s, 2.62, 0.16), at(s, 2.55, 0.6), 0.02, 3); slab(S.dark, s - 0.09, s + 0.09, 2.52, 2.6, 0.56, 0.68) }
  // the red maintenance rail
  const rail: Pt[] = [[-1.1, 3.7], [-0.99, 4.14], [-0.9, 4.22], [0.9, 4.22], [0.99, 4.14], [1.1, 3.7]]
  rail.slice(1).forEach((b, i) => bar(S.red, at(...rail[i], 0.2), at(...b, 0.2), 0.03, 3))
  for (const s of detail ? [-0.65, -0.26, 0.13, 0.52, 0.85] : [-0.5, 0, 0.5]) bar(S.red, at(s, 3.7, 0.2), at(s, 4.22, 0.2), 0.022, 3)
  // the sign
  const K1 = 0.00095, U = ([x, y]: Pt): Pt => [(x - 1000) * K1 + 0.02, 3.68 - 0.44 - (y - 450) * K1], sheet = (p: Part, r: Pt[], w1: number, w0?: number) => flat(p, r.map(U), w1, w0)
  for (const e of [-1, 1]) flat(S.yellow, [[e * 0.88 + 0.02, 2.88], [e * 0.99 + 0.02, 2.88], [e * 0.99 + 0.02, 3.6], [e * 0.88 + 0.02, 3.6]], 0.06)
  sheet(S.slate, [[95,-15],[1915,-15],[2005,455],[1900,912],[90,912],[-5,460]], 0.2, 0.05)
  sheet(S.yellow, HEX, 0.215); sheet(S.navy, FIELD, 0.225)
  const put = (r: Pt[]) => sheet(S.yellow, r, 0.26, detail ? 0.225 : undefined)
  for (const [r, ...holes] of LETTERS) { put(r); for (const h of holes) sheet(S.navy, h, 0.265) }
  put([[595,445],[1395,445],[1310,520],[675,520]])
  for (let i = 0; i < 3; i++) { const l = 143 * i; sheet(S.yellow, [[160+l,445],[228+l,445],[312+l,520],[242+l,520]], 0.24); sheet(S.yellow, [[1465+l,445],[1535+l,445],[1450+l,520],[1380+l,520]], 0.24) }
  if (detail) { // the propeller sight in the last O
    const c: Pt = [1575, 262], ln = (a: Pt, b: Pt, h: number) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: Pt = [(-(b[1] - a[1]) / l) * h, ((b[0] - a[0]) / l) * h]; sheet(S.yellow, [[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]], 0.27) }
    for (let i = 0; i < 12; i++) { const p = (j: number): Pt => [c[0] + 66 * Math.cos((j / 12) * TAU), c[1] + 66 * Math.sin((j / 12) * TAU)]; ln(p(i), p(i + 1), 7) }
    ln([1485, 340], [1670, 182], 8); ln([1485, 182], [1670, 340], 8)
  }
  // the barrier, always up
  slab(S.yellow, -1.02, -0.6, -G, 1.05, 1.68, 2.03, 'a')
  if (detail) { slab(S.yellow, -1.1, -0.52, -0.05, 0.02, 1.6, 2.13); poly(S.dark, [at(-0.88, 0.62, 2.04), at(-0.74, 0.62, 2.04), at(-0.74, 0.84, 2.04), at(-0.88, 0.84, 2.04)], [q, -q, 0]) }
  const n = detail ? 9 : 5, tip = (t: number): Pt => [-0.81 - 0.36 * t, 1.05 + 2.59 * t]
  for (let i = 0; i < n; i++) { const [s0, z0] = tip(i / n), [s1, z1] = tip((i + 1) / n), h = 0.075, b = (s: number, z: number): V3[] => [at(s - h, z, 1.82), at(s + h, z, 1.82), at(s + h, z, 1.89), at(s - h, z, 1.89)]; prism(i % 2 ? S.white : S.red, b(s0, z0), b(s1, z1), i === n - 1 ? 'a' : 'ab') }
}

// ---------------------------------------------------------------- output ----
async function write(detail: boolean) {
  const S = newSet(), C = newSet()
  wheel(C, detail); gauges(S, detail); buildings(S, detail); gate(S, detail)
  // the dark skirt that hides the boom, standing on the pad under the wheel
  const k = detail ? 32 : 16, rim = (r: number, i: number, z: number): V3 => { const p = P(r, (i / k) * TAU, z); return [HUB[0] + p[0], HUB[1] + p[1], z] }
  for (let i = 0; i < k; i++) {
    const n = P(1, ((i + 0.5) / k) * TAU, 0), ring = (p: Part, r: number, z0: number, z1: number) => poly(p, [rim(r, i, z0), rim(r, i + 1, z0), rim(r, i + 1, z1), rim(r, i, z1)], n)
    ring(S.dark, 3.88, G, G + 0.3); ring(S.shell, 3.88, 0, G)                      // and a plinth in the pad's place, where the map's ground is too low
  }
  if (detail) poly(S.dark, Array.from({ length: k }, (_, i) => rim(3.88, i, G + 0.26)), [0, 0, 1]) // the deck, under the wheel
  const lit = (k: K): MaterialSpec => (k === 'beacon' ? M[k] : { ...M[k], floodlight: (_, n) => 0.35 - 0.12 * n[2] })
  const list = (s: Set) => {
    const out = new Map<K, Part>()
    for (const k of Object.keys(M) as K[]) if (s[k].triangles) {
      const to = detail ? k : LOW[k] ?? k, p = out.get(to) ?? new Part()
      p.pos.push(...s[k].pos); p.nrm.push(...s[k].nrm)
      out.set(to, p)
    }
    return [...out].map(([k, part]) => ({ part, material: lit(k) }))
  }
  const root = list(S), nodes: NodeSpec[] = [], channels: ChannelSpec[] = []
  let times: number[] = []
  if (detail) {
    const T = new Part(), B = new Part()
    works(T, B, C.dark)
    const Z: V3 = [0, 0, 1], keys = (times = keyTimes(LOOP, 0.1, 0.02, [spun, swung, (t) => spun(t) - swung(t), (t) => tilt(t) * 2]))
    nodes.push({ name: 'turret', translation: AXIS, rotation: axisAngle(Z, LEAD), parts: [{ part: T, material: lit('dark') }] })
    nodes.push({ name: 'boom', parent: 0, translation: [-PIN, 0, PIN_Z], parts: [{ part: B, material: lit('dark') }] })
    nodes.push({ name: 'wheel', parent: 1, translation: [PIN + OFF, 0, -PIN_Z], rotation: axisAngle(Z, -LEAD), parts: list(C) })
    channels.push({ node: 0, path: 'translation', values: keys.map((t) => add(AXIS, [0, 0, lift(t)])) }, { node: 0, path: 'rotation', values: keys.map((t) => axisAngle(Z, LEAD + swung(t))) })
    channels.push({ node: 1, path: 'rotation', values: keys.map((t) => axisAngle([0, 1, 0], -tilt(t))) }, { node: 2, path: 'rotation', values: keys.map((t) => axisAngle(Z, spun(t) - swung(t) - LEAD)) })
  } else nodes.push({ name: 'wheel', translation: HUB, parts: list(C) })
  const glb = writeGlb('Gyro Force', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 4.24 + G,
  }, detail ? { nodes, animation: { name: 'ride', times, channels } } : { nodes })
  const all = [...root, ...nodes.flatMap((n) => n.parts)], count = all.reduce((s, { part }) => s + part.triangles, 0), by: Record<string, number> = {}
  for (const { part, material } of all) by[material.name] = (by[material.name] ?? 0) + part.triangles
  if (count > (detail ? 9000 : 2500)) throw new Error(`Over budget: ${count} triangles ${JSON.stringify(by)}`)
  const out = new URL(`../models/carowinds-gyro-force${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes`, JSON.stringify(by))
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
