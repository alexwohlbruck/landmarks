/**
 * Air Racers, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-air-racers.ts
 * writes models/carowinds-air-racers.glb and models/carowinds-air-racers.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * ride's axis. A Zamperla Air Race 6.4 (Aeronautica Landing, 7 April 2023): six
 * arms round a tower dressed as a racing plane's nose, and on each a long
 * swinging arm with a four-seat plane. At rest, loading, every swinging arm is
 * upright, its plane just over the floor.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024, public domain), ride
 *   parked: axis; six arms at 28.4 + 60k degrees, tops 4.22 m, 7.1 m out;
 *   swinging arms 6.4 m out, up to 7.45 m; planes 3.5 m across the wings, 3.5 m
 *   nose to arm, seats to 1.95 m; the pylon (1.45 m radius to 0.42 m, 8.53 m);
 *   the roofs of the control house and of the queue; the gate's place.
 *   The tower's cone was off that winter: nothing stands over the collar.
 * - The camera of photo 53006089097, fitted to the pylon, tower, control house
 *   and gate (about 10 px of 1024). It gives the arm tops at 4.25 m, as the lidar
 *   does, and the cone: propeller 11.9 m, tip 12.3 m, its bands and exhausts;
 *   and the gate with its sign.
 * - Published (Coasterpedia): 40.3 ft (12.28 m), 24 riders, 6 planes.
 * - OSM (ODbL): control house way/1205508832, queue roof way/1205508833.
 *
 * Photos (evidence): Jeremy Thompson, Carowinds, 14 June 2023, CC BY 2.0
 * - Commons "Air Racers (Carowinds) 1" (= Flickr 53007059980; tower, arms, planes);
 *   Flickr 53006089097 (the whole ride and its gate, from the north), 53007167453
 *   (planes parked).
 *
 * Estimated: which plane stands on which arm (their order, yellow, orange, blue
 * going clockwise, is from the photos); the depth of the gate and its awning;
 * walls no photo shows (plain). The sign's outlines are read by hand from a
 * 1024 px photo.
 * Left out: the red and grey chequered floor (paving), fences, the small roof
 * north-west of the ride (in the lidar, but no photo shows what it is), and the
 * lettering on wings and tower.
 *
 * Night: no open night photo. The planes' wings carry small round lights, lit
 * in the day photos; a shaded lamp hangs over the sign.
 *
 * No bare metal: tower and arms are painted silver, shaded with a brush at every
 * seam, and shine no more than paint.
 *
 * It moves, close up only (see "Animation" in STYLE.md). A 78 s loop: it stands
 * loading, the rotor makes six turns, nose first (clockwise from above), and each
 * arm swings its plane out and in, rolls it over four times, swings again and
 * hangs still before the stop. Known: 6 turns a minute, riders up to 7.6 m, planes
 * that go upside down, each arm on its own drive (Zamperla's page for the
 * Air Race 6.4; the 120 s ride is shortened). In the photo of the same ride at
 * Lagoon the arms stand at different angles while it runs. The chequered band the
 * braces stand on turns with them. Estimated: the order of swings and rolls, the
 * way they roll (outward first), a roll in 3.5 s, and the 1.2 s by which one arm
 * follows the next.
 */
import { Part, axisAngle, sub, writeGlb, type ChannelSpec, type MaterialSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { FLOODLIGHT, finish } from './palette'
import { P, TAU, add, bar, deg, lathe, mul, poly, prism, setRotations } from './carowinds-windseeker'
import { cutout } from './carowinds-fury-325'
import { about, both, keyTimes, smooth, turned, type Run } from './ride-motion'

/**
 * The ride's floor (196.15 m NAVD88 in the lidar) over y = 0, the lowest map
 * terrain under the model: that ground is older than the ride's level pad and
 * rises about 2 m to the north-east. Everything that stands runs down to y = 0.
 */
const G = 0.85
const FIRST = deg(28.4), R = 6.4, PIVOT = 3.87

const M = {
  steel: finish('airframe-silver', 0x9ea3a7),
  shade: finish('airframe-shade', 0x7f858a),        // the arms' recesses and end caps
  dark: finish('engine-dark', 0x3f434a),
  red: finish('race-red', 0xc4333a),
  white: finish('race-white', 0xebebe8),
  yellow: finish('plane-yellow', 0xeeb02e),
  orange: finish('plane-orange', 0xe9622a),
  blue: finish('plane-blue', 0x2c56a3),
  teal: finish('sign-teal', 0x23889a),
  window: finish('window', 0x4f6470),
  neon: FLOODLIGHT,
}
type K = keyof typeof M
type Set = Record<K, Part>
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Set
/** The low model keeps six and the lamps. */
const LOW: Partial<Record<K, K>> = { shade: 'steel', dark: 'steel', teal: 'blue', window: 'blue' }

export type Pt = [number, number]
export const disc = (cx: number, cy: number, r: number, n: number, a0 = 0): Pt[] => Array.from({ length: n }, (_, i): Pt => [cx + r * Math.cos(a0 + (i / n) * TAU), cy + r * Math.sin(a0 + (i / n) * TAU)])
/** A faceted turned part from [along, radius] points; `at(along, across, up)` places it. */
export function spin(prof: Pt[], pick: (band: number, seg: number) => Part, k: number, at: (t: number, u: number, w: number) => V3) {
  const o = at(0, 0, 0), dir = (t: number, u: number, w: number) => sub(at(t, u, w), o), flow = Math.sign(prof[prof.length - 1][0] - prof[0][0]) || 1
  prof.slice(1).forEach((q, b) => {
    const p = prof[b], on = ([t, r]: Pt, a: number) => at(t, r * Math.cos(a), r * Math.sin(a)), dt = Math.abs(q[0] - p[0]), dr = q[1] - p[1]
    for (let i = 0; i < k; i++) {
      const a = (i / k) * TAU, c = ((i + 1) / k) * TAU, m = (a + c) / 2, n = dir(-dr * flow, dt * Math.cos(m), dt * Math.sin(m))
      poly(pick(b, i), q[1] < 1e-6 ? [on(p, a), on(p, c), on(q, a)] : p[1] < 1e-6 ? [on(p, a), on(q, c), on(q, a)] : [on(p, a), on(p, c), on(q, c), on(q, a)], n)
    }
  })
}

// --------------------------------------------------------------- tower ----
function tower(S: Set, detail: boolean) {
  const z = (h: number) => h + G, k = detail ? 24 : 12, flat = !detail
  const check = (r0: number, z0: number, r1: number, z1: number, row: number) => lathe([[r0, z(z0)], [r1, z(z1)]], (_, s) => ((s + row) % 2 ? S.red : S.white), 12, true)
  check(1.38, -G, 1.26, 1.25, 0); check(1.26, 1.25, 1.16, 2.45, 1)
  lathe([[1.16, z(2.45)], [1.08, z(2.45)]], () => S.steel, 12, true)
  if (!detail) check(1.08, 2.45, 1.0, 3.6, 0)           // close up it turns with the arms it carries
  // the cone: brushed panels, two dark bands, a cowl with its exhausts
  lathe([[1.05, z(4.5)], [0.87, z(6)], [0.63, z(8)], [0.49, z(9.2)]], () => S.steel, k, flat)
  if (detail) {
    lathe([[0.49, z(9.2)], [0.475, z(9.32)], [0.465, z(9.42)], [0.45, z(9.54)], [0.44, z(9.64)]], (b) => (b % 2 ? S.steel : S.dark), k)
    lathe([[0.44, z(9.64)], [0.47, z(9.64)], [0.47, z(9.7)], [0.42, z(10.4)], [0.3, z(11.42)], [0.25, z(11.42)]], () => S.steel, k)
    lathe([[0.25, z(11.42)], [0.25, z(11.55)]], () => S.dark, 12, true)
    // the seams of its panels
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; for (const [z0, r0, z1, r1] of [[4.55, 1.05, 9.15, 0.503]]) bar(S.dark, P(r0, a, z(z0)), P(r1, a, z(z1)), 0.008, 3) }
  } else lathe([[0.49, z(9.2)], [0.46, z(9.7)], [0.42, z(10.4)], [0.26, z(11.5)]], (b) => (b ? S.steel : S.blue), k, true)
  for (const s of [-1, 1]) {
    // a fairing either side, and a dark slot of six exhausts on the faces between
    const f = (y: number, h: number): V3 => [0, s * y, z(h)]
    const sec = (h: number, r: number, w: number): V3[] => [[0.3, -w], [r * 0.93, -w * 0.6], [r, 0], [r * 0.93, w * 0.6], [0.3, w]].map(([a, b]): V3 => add(f(a, h), [b, 0, 0]))
    prism(S.steel, sec(9.85, 0.47, 0.1), sec(10.7, 0.52, 0.26), 'b'); prism(S.steel, sec(10.7, 0.52, 0.26), sec(11.25, 0.42, 0.2), 'a')
    const slope = (h: number) => 0.42 + ((h - 10.4) / 1.02) * -0.12
    const e = (x: number, h: number, w: number): V3 => [s * (slope(h) + w), x, z(h)]
    poly(S.dark, [e(-0.12, 10.0, 0.012), e(0.12, 10.0, 0.012), e(0.11, 11.25, 0.012), e(-0.11, 11.25, 0.012)], [s, 0, 0])
    if (detail) for (let i = 0; i < 6; i++) bar(S.dark, e(0, 10.1 + i * 0.2, -0.02), e(0, 10.08 + i * 0.2, 0.17), 0.05, 4, true)
    else prism(S.dark, [e(-0.06, 10.05, 0), e(0.06, 10.05, 0), e(0.06, 10.05, 0.14), e(-0.06, 10.05, 0.14)], [e(-0.06, 11.15, 0), e(0.06, 11.15, 0), e(0.06, 11.15, 0.14), e(-0.06, 11.15, 0.14)])
  }
  lathe(detail ? [[0.27, z(11.55)], [0.27, z(11.85)], [0.24, z(12.0)], [0.15, z(12.2)], [0, z(12.3)]] : [[0.27, z(11.5)], [0.25, z(11.95)], [0, z(12.3)]], () => S.yellow, detail ? 12 : 6)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.3, d: V3 = [Math.cos(a), Math.sin(a), 0], t: V3 = [-d[1], d[0], 0], w = detail ? 1 : 1.35
    const sec = (r: number, h: number): V3[] => [[-1, -0.35], [1, 0.35], [1, 0.55], [-1, -0.15]].map(([u, v]) => add(add(mul(d, r), mul(t, u * h * w)), [0, 0, z(11.82) + v * h]))
    prism(S.dark, sec(0.22, 0.06), sec(1.0, 0.1), 'ab'); prism(S.yellow, sec(1.0, 0.1), sec(1.25, 0.065), 'a')
  }
  if (detail) {
    // the blue winged badge, toward the gate
    const a = deg(98), rr = (h: number) => 1.05 - (h - 4.5) * 0.121
    const at = (u: number, h: number, w: number): V3 => { const r = rr(h) + w, b = a + u / r; return P(r, b, z(h)) }
    for (let i = 0; i < 12; i++) { const q = (r: number, j: number) => { const b = (j / 12) * TAU; return at(r * Math.cos(b), 8.2 + r * Math.sin(b), 0.02) }; poly(S.blue, [q(0.42, i), q(0.42, i + 1), q(0.32, i + 1), q(0.32, i)], P(1, a, 0.1)) }
    for (const p of [[[-0.2, 7.27], [-0.13, 7.27], [0.2, 7.6], [0.16, 7.66]], [[-0.3, 7.1], [0.0, 7.1], [0.05, 7.17], [-0.25, 7.2]], [[0.12, 7.2], [0.42, 7.5], [0.46, 7.74], [0.3, 7.62]]] as Pt[][]) poly(S.blue, p.map(([u, h]) => at(u * 1.2, 8.2 + (h - 7.42) * 1.2, 0.035)), P(1, a, 0.1))
  }
}

/** Collar and six arms, about the axis at the floor; the first arm points along +x. */
function rotor(S: Set, detail: boolean) {
  const k = detail ? 24 : 12
  if (detail) lathe([[1.08, 2.45], [1.0, 3.6]], (_, s) => (s % 2 ? S.red : S.white), 12, true, -FIRST)
  lathe([[0.9, 3.55], [1.45, 3.55], [1.45, 4.3], [1.0, 4.52]], () => S.steel, k, !detail)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU, c = Math.cos(a), s = Math.sin(a), at = (r: number, h: number, w: number): V3 => [r * c - w * s, r * s + w * c, h]
    const plate = (q: Pt[], w: number) => prism(S.steel, q.map(([r, h]) => at(r, h, -w)), q.map(([r, h]) => at(r, h, w)))
    plate([[1.2, 3.75], [4.4, 3.72], [7.05, 3.78], [7.05, 4.1], [6.9, 4.22], [1.2, 4.22]], 0.35)
    plate([[0.98, 2.45], [1.3, 2.5], [4.3, 3.55], [4.3, 3.8], [3.5, 3.8], [0.98, 2.95]], 0.27)
    if (detail) for (const w of [-1, 1]) {
      const face = (q: Pt[], o: number, p: Part) => poly(p, q.map(([r, h]) => at(r, h, w * o)), [-s * w, c * w, 0])
      const slot = (r: number): Pt[] => [[r - 0.26, 3.94], [r - 0.18, 3.86], [r + 0.18, 3.86], [r + 0.26, 3.94], [r + 0.26, 4.0], [r + 0.18, 4.08], [r - 0.18, 4.08], [r - 0.26, 4.0]]
      for (const r of [3.0, 3.75, 4.5]) face(slot(r), 0.356, S.shade)
      face([[3.0, 3.42], [3.75, 3.62], [3.72, 3.7], [3.0, 3.52]], 0.276, S.shade)
    }
    // the drive behind the pivot: a blue motor and the orange cone of a drop tank
    const m = (t: number, u: number, w: number): V3 => add(at(6.72, 3.93, t), [c * u, s * u, w])
    spin(detail ? [[0.3, 0.26], [0.52, 0.26]] : [[0.3, 0.27], [0.52, 0.27]], () => S.blue, detail ? 10 : 5, m)
    spin(detail ? [[0.52, 0.3], [0.9, 0.29], [1.25, 0.17], [1.6, 0]] : [[0.52, 0.3], [0.95, 0.27], [1.6, 0]], () => S.orange, detail ? 10 : 5, m)
  }
}

type Livery = { body: K; shell: K; tip: K; wing: K }
const PLANES: Livery[] = [
  { body: 'yellow', shell: 'yellow', tip: 'orange', wing: 'yellow' },
  { body: 'blue', shell: 'white', tip: 'blue', wing: 'white' },
  { body: 'orange', shell: 'white', tip: 'orange', wing: 'orange' },
]
/** A swinging arm about its pivot, plane down: +x points out from the tower, the plane flies toward -y. */
function racer(S: Set, L: Livery, detail: boolean) {
  const y0 = -0.92, y1 = -0.56
  const sec = (h: number, w: number, e = 0): V3[] => [[-w, y0 - e, h], [w, y0 - e, h], [w, y1 + e, h], [-w, y1 + e, h]]
  const prof: Pt[] = detail ? [[-1.95, 0.31], [-0.9, 0.29], [0, 0.36], [0.9, 0.25], [3.1, 0.21]] : [[-1.95, 0.31], [0, 0.36], [3.1, 0.22]]
  prof.slice(1).forEach(([h, w], i) => prism(S.steel, sec(...prof[i]), sec(h, w), 'ab'))
  if (detail) { prism(S.shade, sec(3.1, 0.27, 0.04), sec(3.32, 0.28, 0.06)); prism(S.shade, sec(3.32, 0.25, 0.04), sec(3.58, 0.23, 0.02), 'a') } else prism(S.steel, sec(3.1, 0.28, 0.06), sec(3.58, 0.25, 0.03))
  // the radial engine on the pivot, its rim chequered
  const ax = (t: number, u: number, w: number): V3 => [u, -t, w]
  const n = detail ? 16 : 6
  spin([[0.5, 0.4], [1.3, 0.43]], () => S.steel, n, ax)
  spin(detail ? [[1.3, 0.45], [1.42, 0.45], [1.56, 0.4]] : [[1.3, 0.45], [1.56, 0.42]], (b, i) => ((b + i) % 2 ? S.white : S.dark), n, ax)
  if (detail) spin([[1.56, 0.4], [1.56, 0.27]], (_, i) => (i % 2 ? S.white : S.dark), n, ax)
  poly(S.dark, disc(0, 0, detail ? 0.28 : 0.42, detail ? 8 : 6).map(([x, z]): V3 => [x, -1.55, z]), [0, -1, 0])
  if (detail) { for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; bar(S.steel, [0.08 * Math.cos(a), -1.56, 0.08 * Math.sin(a)], [0.26 * Math.cos(a), -1.56, 0.26 * Math.sin(a)], 0.022, 3) } spin([[1.5, 0.09], [1.66, 0.07], [1.68, 0]], () => S.steel, 6, ax) }
  // the plane: tail shell up to the arm, belly, wings, nose
  const body: Pt[] = detail
    ? [[-0.52, -1.95], [-0.98, -1.95], [-1.05, -2.85], [-1.35, -3.12], [-2.9, -3.12], [-3.2, -3.2], [-3.2, -3.5], [-2.7, -3.68], [-1.4, -3.72], [-0.85, -3.55], [-0.6, -3.0]]
    : [[-0.52, -1.95], [-0.98, -1.95], [-1.15, -3.1], [-3.2, -3.18], [-3.2, -3.5], [-2.6, -3.7], [-1.2, -3.7], [-0.62, -3.2]]
  cutout(S[L.body], body, (y, z, w): V3 => [w - 0.29, y, z], 0.58, 0)
  const nose = (t: number, u: number, w: number): V3 => [u, -t, w - 3.36]
  spin(detail ? [[3.1, 0.28], [3.28, 0.23]] : [[3.1, 0.27], [3.25, 0.24]], () => S[L.body], detail ? 12 : 5, nose)
  spin(detail ? [[3.28, 0.23], [3.42, 0.19], [3.52, 0.1], [3.56, 0]] : [[3.25, 0.24], [3.56, 0]], () => S.steel, detail ? 12 : 5, nose)
  for (let i = 0; i < 3; i++) {
    const a = deg(90) + (i / 3) * TAU, d: V3 = [Math.cos(a), 0, Math.sin(a)], t: V3 = [-d[2], 0, d[0]]
    // the lowest blades stop short of the floor
    const len = Math.min(0.62, 0.42 / Math.max(0.01, -d[2])), b = (r: number, h: number): V3[] => [[-h, -0.02], [h, 0.02], [h, 0.05], [-h, 0.01]].map(([u, v]) => add(add([0, -3.38 + v, -3.36], mul(d, r)), mul(t, u)))
    if (!detail) { poly(S.white, [...b(0.15, 0.06).slice(0, 2), ...b(len, 0.075).slice(0, 2).reverse()], [0, -1, 0]); continue }
    prism(S.white, b(0.15, 0.05), b(len * 0.75, 0.065), 'ab'); prism(S[L.tip], b(len * 0.75, 0.065), b(len, 0.045), 'a')
  }
  for (const s of [-1, 1]) {
    const plan: Pt[] = detail ? [[0.27, -1.75], [0.95, -1.78], [1.45, -1.95], [1.7, -2.2], [1.72, -2.35], [1.55, -2.6], [1.05, -2.85], [0.27, -2.98]] : [[0.27, -1.75], [1.2, -1.82], [1.72, -2.25], [1.2, -2.8], [0.27, -2.98]]
    const lift = (x: number) => -3.5 + 0.1 * x
    prism(S[L.wing], plan.map(([x, y]): V3 => [s * x, y, lift(x) - 0.09]), plan.map(([x, y]): V3 => [s * x, y, lift(x)]))
    // round lights, over and under the wing
    for (const [x, y] of detail ? [[1.6, -2.2], [1.3, -2.55], [0.85, -2.75], [1.0, -1.95]] : [[1.45, -2.25]]) for (const u of detail ? [1, -1] : [1]) { const h = detail ? 0.04 : 0.09, z = lift(x) + (u > 0 ? 0.012 : -0.102); poly(S.neon, [[-h, 0], [0, -h], [h, 0], [0, h]].map(([a, b]): V3 => [s * (x + a), y + b, z + 0.1 * a]), [0, 0, u]) }
    if (detail) {
      // dark ailerons and the steel foot plates
      poly(S.dark, [[1.1, -1.84], [1.42, -1.97], [1.36, -2.12], [1.05, -2.0]].map(([x, y]): V3 => [s * x, y, lift(x) + 0.01]), [0, 0, 1])
      prism(S.steel, [[0.38, -2.5], [0.8, -2.5], [0.8, -2.95], [0.38, -2.95]].map(([x, y]): V3 => [s * x, y, -3.4]), [[0.38, -2.5], [0.8, -2.5], [0.8, -2.95], [0.38, -2.95]].map(([x, y]): V3 => [s * x, y, -3.36]), 'a')
    }
    for (const y of [-1.0, -1.85]) {
      const slab = (p: Part, x0: number, x1: number, q: Pt[], skip = '') => prism(p, q.map(([v, z]): V3 => [s * x0, y - v, z]), q.map(([v, z]): V3 => [s * x1, y - v, z]), skip)
      if (!detail) { slab(S[L.shell], 0.29, 0.74, [[0, -3.05], [0.5, -3.05], [0.5, -2.88], [0.1, -1.95], [0, -1.95]]); continue }
      slab(S[L.shell], 0.31, 0.75, [[0.0, -2.95], [0.2, -2.9], [0.16, -2.2], [0.02, -2.2]])
      slab(S[L.shell], 0.35, 0.71, [[0.02, -2.2], [0.16, -2.2], [0.14, -2.0], [0.05, -2.0]], 'a')
      slab(S[L.body], 0.33, 0.73, [[0.1, -3.05], [0.6, -3.08], [0.66, -2.9], [0.2, -2.82]])
      cutout(S.dark, [[0.17, -2.86], [0.56, -2.9], [0.54, -2.84], [0.24, -2.78], [0.2, -2.25], [0.165, -2.25]], (v, z, w): V3 => [s * w, y - v, z], 0.68, 0.38)
      slab(S.dark, 0.44, 0.62, [[0.5, -3.08], [0.6, -3.08], [0.68, -3.38], [0.58, -3.38]], 'ab')
      for (const o of [0.4, 0.66]) {                       // the shoulder bars
        bar(S.dark, [s * o, y - 0.08, -2.02], [s * o, y - 0.3, -1.95], 0.05, 4, true)
        bar(S.dark, [s * o, y - 0.3, -1.95], [s * o, y - 0.42, -2.3], 0.045, 4, true)
        bar(S.white, [s * o, y - 0.42, -2.3], [s * 0.53, y - 0.44, -2.52], 0.016, 3)
      }
    }
  }
  if (detail) prism(S.white, [[-0.03, -0.62, -2.6], [0.03, -0.62, -2.6], [0.05, -0.75, -3.62], [-0.05, -0.75, -3.62]], [[-0.02, -0.6, -2.6], [0.02, -0.6, -2.6], [0.03, -0.38, -3.66], [-0.03, -0.38, -3.66]])
}

// --------------------------------------------------------------- pylon ----
function pylon(S: Set, detail: boolean) {
  const c: V3 = [9.71, -9.72, G], T = newSet(), k = 16
  const r = (h: number) => (h < 4.2 ? 1.47 - h * 0.083 : 1.12 - (h - 4.2) * 0.165)
  lathe([[r(0), -G], [r(4.15), 4.15]], () => T.steel, k, true)
  if (detail) for (let i = 0; i < k; i++) { const a = (i / k) * TAU; bar(T.white, P(r(0), a, 0), P(r(4.15), a, 4.15), 0.012, 3) }
  lathe([[r(4.15), 4.15], [1.15, 4.17], [1.13, 4.4], [r(4.4), 4.4]], () => T.yellow, k, true)
  const rows = detail ? 9 : 3, q = detail ? 1 : 2
  for (let j = 0; j < rows; j++) { const z0 = 4.4 + (2.75 * j) / rows, z1 = 4.4 + (2.75 * (j + 1)) / rows; lathe([[r(z0), z0], [r(z1), z1]], (_, s) => ((s + j) % 2 ? T.red : T.white), k / q, true) }
  lathe(detail ? [[r(7.15), 7.15], [0.44, 8.3], [0.36, 8.47], [0.18, 8.53], [0, 8.54]] : [[r(7.15), 7.15], [0.43, 8.35], [0, 8.54]], () => T.blue, k / q)
  for (const m of Object.keys(M) as K[]) for (let i = 0; i < T[m].pos.length; i += 3) { S[m].pos.push(T[m].pos[i] + c[0], T[m].pos[i + 1] + c[2], T[m].pos[i + 2] - c[1]); S[m].nrm.push(T[m].nrm[i], T[m].nrm[i + 1], T[m].nrm[i + 2]) }
}

// ----------------------------------------------- control house and queue ----
const HOUSE: Pt[] = [[10.97, -1.34], [14.94, -1.9], [13.87, -9.1], [9.78, -8.45], [10.42, -5.08]]
const QUEUE: Pt[] = [[8.26, 7.74], [9.37, 6.62], [11.07, 2.96], [11.02, 1.01], [14.73, 1.25], [14.53, 3.46], [13.75, 5.95], [11.71, 9.34], [11.03, 10.2]]
function buildings(S: Set, detail: boolean) {
  const top = (x: number, y: number) => 4.745 - 0.051 * x + 0.006 * y + G
  prism(S.yellow, HOUSE.map(([x, y]): V3 => [x, y, 0]), HOUSE.map(([x, y]): V3 => [x, y, top(x, y) - 0.1]), 'ab')
  cutout(S.white, HOUSE.map(([x, y]): Pt => [12.2 + (x - 12.2) * 1.03, -5.2 + (y + 5.2) * 1.02]), (x, y, w): V3 => [x, y, top(x, y) + w], 0.02, -0.12)
  // toward the ride: one long wall, bent a little, with its window; toward the gate a door and a round badge
  const wall = (a: Pt, b: Pt) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), d: Pt = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return (s: number, z: number, w: number): V3 => [a[0] + d[0] * s + d[1] * w, a[1] + d[1] * s - d[0] * w, z + G] }
  const west = wall([10.97, -1.34], [10.42, -5.08]), bend = wall([10.42, -5.08], [9.78, -8.45]), north = wall([14.94, -1.9], [10.97, -1.34])
  const W = (at: typeof west, p: Part, q: Pt[], w: number) => poly(p, q.map(([s, z]) => at(s, z, w)), sub(at(0, 0, 1), at(0, 0, 0)))
  const rect = (a: number, b: number, c: number, d: number): Pt[] => [[a, c], [b, c], [b, d], [a, d]]
  W(west, S.white, rect(0.0, 1.2, 1.05, 3.35), 0.02); W(west, S.window, rect(0.1, 1.1, 1.15, 3.25), 0.035)
  W(north, S.white, rect(1.0, 2.0, 0, 2.25), 0.02); W(north, S.window, rect(1.12, 1.88, 0.15, 2.1), 0.035)
  W(north, S.red, disc(3.0, 2.7, 0.48, detail ? 14 : 8), 0.03)
  if (detail) {
    W(north, S.blue, disc(3.0, 2.7, 0.33, 14), 0.045)
    // the chequered flag, four rows, blown to the right
    for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) {
      const at = (u: number, v: number): Pt => [1.45 + u * 0.22, 2.35 + v * 0.17 + 0.5 * (u / 10) + 0.1 * Math.sin(u * 0.75)]
      W(west, S.dark, [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], 0.02)
    }
    // the plane in plan, nose down
    const X = 0.95
    for (const q of [[[X - 0.05, 2.45], [X + 0.05, 2.45], [X + 0.13, 1.7], [X + 0.1, 0.9], [X - 0.1, 0.9], [X - 0.13, 1.7]], [[X - 0.85, 1.72], [X + 0.85, 1.72], [X + 0.8, 1.5], [X, 1.32], [X - 0.8, 1.5]], [[X - 0.3, 0.72], [X + 0.3, 0.72], [X + 0.1, 0.95], [X - 0.1, 0.95]]] as Pt[][]) W(bend, S.steel, q, 0.02)
  }
  // the queue's roof on black posts
  const h = (x: number, y: number) => 6.519 - 0.196 * x - 0.09 * y + G
  cutout(S.white, QUEUE, (x, y, w): V3 => [x, y, h(x, y) + w], 0.03, -0.08, S.dark)
  for (const [x, y] of [[8.7, 7.6], [9.6, 6.6], [11.25, 3.0], [11.2, 1.2], [14.5, 1.45], [14.3, 3.4], [13.5, 5.9], [11.0, 9.8]] as Pt[]) bar(S.dark, [x, y, 0], [x, y, h(x, y) - 0.06], detail ? 0.07 : 0.08, detail ? 4 : 3)
}

// ---------------------------------------------------------------- gate ----
// Outlines read from photo 53006089097 through its fitted camera, millimetres: (right of the gate's middle, height).
const SIGN = {
  board: [[[-625,3126],[-629,3763],[-501,3868],[745,3914],[887,3808],[911,3168]]],
  wing: [[[-1393,2857],[-1355,2936],[106,3380],[1596,2969],[1616,2827],[1551,2725],[-1332,2704],[-1380,2767]]],
  bars: [[[-1187,3008],[-1089,3039],[-1079,2717],[-1177,2717]],[[-1039,3054],[-935,3085],[-926,2717],[-1027,2719]],[[1161,3071],[1258,3055],[1261,2739],[1165,2739]],[[1313,3043],[1411,3027],[1412,2741],[1315,2741]]],
  air: [[[-279,3759],[-140,3768],[-31,3331],[-167,3289],[-197,3419],[-327,3406],[-388,3231],[-522,3217]],[[79,3769],[221,3773],[211,3358],[68,3372]],[[431,3778],[672,3780],[756,3728],[754,3528],[691,3468],[787,3204],[646,3254],[559,3446],[526,3459],[521,3304],[364,3332]]],
  airh: [[[-321,3494],[-221,3505],[-245,3650]],[[531,3671],[620,3668],[614,3548],[526,3543]]],
  racers: [[[-871,3035],[-657,3071],[-643,2965],[-678,2897],[-628,2727],[-700,2724],[-748,2868],[-788,2858],[-795,2721],[-874,2719]],[[-419,3162],[-346,3171],[-242,2739],[-331,2736],[-353,2829],[-417,2826],[-439,2733],[-507,2730]],[[-126,3252],[62,3281],[66,3124],[-20,3112],[-26,3194],[-70,3178],[-64,2825],[-13,2822],[-4,2895],[57,2897],[55,2789],[13,2733],[-112,2730],[-154,2782],[-159,3188]],[[203,3288],[409,3242],[408,3145],[289,3167],[286,3062],[375,3055],[376,2964],[287,2966],[286,2832],[390,2825],[391,2732],[195,2739]],[[536,3193],[758,3161],[772,3021],[735,2964],[763,2738],[678,2735],[658,2934],[623,2938],[626,2733],[547,2737]],[[929,3084],[1107,3049],[1107,2964],[975,2987],[970,2931],[1087,2921],[1125,2881],[1115,2768],[1078,2747],[895,2747],[895,2831],[1025,2830],[1028,2858],[928,2865],[885,2914],[891,3040]]],
  racersh: [[[-794,2985],[-718,2993],[-723,2935],[-789,2927]],[[-403,2894],[-363,2895],[-377,3008]],[[621,3104],[682,3096],[681,3023],[620,3026]]],} as Record<'board' | 'wing' | 'bars' | 'air' | 'airh' | 'racers' | 'racersh', number[][][]>
function gate(S: Set, detail: boolean) {
  const a = deg(-143.2), e: V3 = [Math.cos(a), Math.sin(a), 0], n: V3 = [e[1], -e[0], 0]          // right, and out to the visitors
  const at = (s: number, z: number, w: number): V3 => [6.44 + e[0] * s + n[0] * w, 13.54 + e[1] * s + n[1] * w, z + G]
  const q = 0.16, t = detail ? 0.035 : 0.05
  if (detail) {
    for (const c of [-1.8, 1.8]) {
      for (const s of [-q, q]) for (const w of [-q, q]) bar(S.steel, at(c + s, -G, w), at(c + s, 3.96, w), t, 4)
      for (let i = 0; i < 6; i++) for (const w of [-q, q]) { const z = i * 0.66; bar(S.steel, at(c - q, z, w), at(c + q, z, w), 0.025, 3); bar(S.steel, at(c + (i % 2 ? q : -q), z, w), at(c + (i % 2 ? -q : q), z + 0.66, w), 0.02, 3); bar(S.steel, at(c + w, z, -q), at(c + w, z + 0.66, q), 0.02, 3) }
    }
    for (const z of [3.56, 3.93]) for (const w of [-q, q]) bar(S.steel, at(-1.64, z, w), at(1.64, z, w), t, 4)
    for (let i = 0; i < 8; i++) for (const w of [-q, q]) bar(S.steel, at(-1.64 + i * 0.41, i % 2 ? 3.93 : 3.56, w), at(-1.23 + i * 0.41, i % 2 ? 3.56 : 3.93, w), 0.02, 3)
  } else {
    for (const c of [-1.8, 1.8]) prism(S.steel, [at(c - q, -G, -q), at(c + q, -G, -q), at(c + q, -G, q), at(c - q, -G, q)], [at(c - q, 3.96, -q), at(c + q, 3.96, -q), at(c + q, 3.96, q), at(c - q, 3.96, q)], 'a')
    for (const z of [3.58, 3.9]) bar(S.steel, at(-1.64, z, 0), at(1.64, z, 0), 0.07, 4)
  }
  // the bar under the sign and the awning behind
  prism(S.steel, [at(-1.64, 2.56, 0.05), at(1.64, 2.56, 0.05), at(1.64, 2.56, 0.2), at(-1.64, 2.56, 0.2)], [at(-1.64, 2.68, 0.05), at(1.64, 2.68, 0.05), at(1.64, 2.68, 0.2), at(-1.64, 2.68, 0.2)])
  prism(S.dark, [at(-1.75, 2.85, -0.2), at(1.75, 2.85, -0.2), at(1.75, 3.2, -1.2), at(-1.75, 3.2, -1.2)], [at(-1.75, 2.91, -0.2), at(1.75, 2.91, -0.2), at(1.75, 3.26, -1.2), at(-1.75, 3.26, -1.2)])
  const cut = (p: Part, r: number[][], w1: number, w0?: number, back?: Part) => cutout(p, r.map(([x, y]): Pt => [x / 1000, y / 1000]), (x, y, w) => at(x, y, w), w1, w0, back)
  const inset = (r: number[][], k: number) => { const cx = (Math.min(...r.map((v) => v[0])) + Math.max(...r.map((v) => v[0]))) / 2, cy = (Math.min(...r.map((v) => v[1])) + Math.max(...r.map((v) => v[1]))) / 2; return r.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * (k - 0.03)]) }
  cut(S.teal, SIGN.board[0], 0.24, 0.18); cut(S.yellow, inset(SIGN.board[0], 0.95), 0.25)
  cut(S.dark, SIGN.wing[0], 0.3, 0.2); cut(S.steel, inset(SIGN.wing[0], 0.975), 0.312)
  for (const r of SIGN.bars) cut(S.teal, r, 0.322)
  if (detail) SIGN.air.forEach((r) => cut(S.white, r.map(([x, y]) => [x - 28, y + 6]), 0.262))
  SIGN.air.forEach((r) => cut(S.teal, r, 0.29, detail ? 0.25 : undefined)); SIGN.airh.forEach((r) => cut(S.yellow, r, 0.295))
  SIGN.racers.forEach((r) => cut(S.red, r, 0.36, detail ? 0.31 : undefined)); SIGN.racersh.forEach((r) => cut(S.steel, r, 0.365))
  // the lamp over it
  const L = (r: number, z: number, m: number): V3[] => Array.from({ length: m }, (_, i) => at(0.2 + r * Math.cos((i / m) * TAU), z, 0.36 + r * Math.sin((i / m) * TAU))), m = detail ? 10 : 5
  prism(S.dark, L(0.24, 3.98, m), L(0.1, 4.08, m)); poly(S.neon, L(0.13, 3.965, m), [0, 0, -1])
  bar(S.dark, at(0.2, 4.04, 0.1), at(0.2, 4.06, 0.34), 0.025, 3)
  if (detail) prism(S.neon, L(0.07, 3.88, 6), L(0.08, 3.96, 6), 'b')
}

// ---------------------------------------------------------------- motion ----
const LOOP = 78, RIDE: Run = { start: 5, up: 9, down: 9, end: 74 }, ROLLS: Run = { start: 26, up: 4, down: 4, end: 44 }
const spun = (t: number) => turned(RIDE, -6, t)
/** How far arm i has swung out from hanging, in radians; four whole rolls bring it back to where it hung. */
function rolled(i: number, t: number) {
  const s = t - 1.2 * (i % 3), swing = (from: number, to: number, high: number) => deg(high) * Math.min(smooth((s - from) / 6), smooth((to - s) / 6)) * Math.sin(((s - from) / 6) * TAU)
  return swing(8, 26, 65) + turned(ROLLS, 4, s) + swing(45, 69, 50)
}
function motion() {
  const arms = [0, 1, 2, 3, 4, 5], times = keyTimes(LOOP, 0.05, 0.015, [spun, ...arms.slice(0, 3).map((i) => (t: number) => rolled(i, t))])
  const channels: ChannelSpec[] = [{ node: 0, path: 'rotation', values: times.map((t) => about([0, 0, 1], FIRST + spun(t))) }]
  // about the tangent; the plane under the pivot swings out when the turn is negative
  for (const i of arms) channels.push({ node: i + 1, path: 'rotation', values: times.map((t) => both(about([0, 0, 1], (i / 6) * TAU), about([0, 1, 0], -rolled(i, t)))) })
  return { name: 'ride', times, channels }
}

// ---------------------------------------------------------------- output ----
async function write(detail: boolean) {
  const S = newSet(), C = newSet(), cars = PLANES.map((L) => { const s = newSet(); racer(s, L, detail); return s })
  tower(S, detail); pylon(S, detail); buildings(S, detail); gate(S, detail); rotor(C, detail)
  const lit = (k: K): MaterialSpec => (k === 'neon' || k === 'window' ? M[k] : { ...M[k], floodlight: (_, n) => 0.35 - 0.12 * n[2] })
  const list = (s: Set) => {
    if (detail) return (Object.keys(M) as K[]).filter((k) => s[k].triangles).map((k) => ({ part: s[k], material: lit(k) }))
    const out = new Map<K, Part>()
    for (const k of Object.keys(M) as K[]) if (s[k].triangles) {
      const to = LOW[k] ?? k, p = out.get(to) ?? new Part()
      p.pos.push(...s[k].pos); p.nrm.push(...s[k].nrm)
      out.set(to, p)
    }
    return [...out].map(([k, part]) => ({ part, material: lit(k) }))
  }
  const nodes: NodeSpec[] = [{ name: 'rotor', translation: [0, 0, G], parts: list(C) }], turns = new Map<string, Quat>([['rotor', axisAngle([0, 0, 1], FIRST)]])
  const carParts = cars.map(list)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU
    turns.set(`racer-${i + 1}`, axisAngle([0, 0, 1], a))
    nodes.push({ name: `racer-${i + 1}`, parent: 0, translation: P(R, a, PIVOT), parts: carParts[i % 3] })
  }
  const root = list(S)
  const glb = setRotations(writeGlb('Air Racers', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 12.3 + G,
  }, detail ? { nodes, animation: motion() } : { nodes }), turns)
  const all = [...root, ...nodes.flatMap((n) => n.parts)], count = all.reduce((s, { part }) => s + part.triangles, 0), by: Record<string, number> = {}
  for (const { part, material } of all) by[material.name] = (by[material.name] ?? 0) + part.triangles
  if (count > (detail ? 14_000 : 3000)) throw new Error(`Over budget: ${count} triangles ${JSON.stringify(by)}`)
  const out = new URL(`../models/carowinds-air-racers${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes`, JSON.stringify(by))
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
