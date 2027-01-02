/**
 * Wind Star, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-wind-star.ts
 * writes models/carowinds-wind-star.glb and models/carowinds-wind-star.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the ride's
 * axis. A Zamperla WindstarZ (2023; its sign says WINDSTAR, the park's page Wind
 * Star): twelve arms round a turning tower, a hang glider with two seats behind
 * each, and a compass globe on top. At rest, loading, all arms are down.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024, public domain; the gliders
 *   were off): the axis; twelve arms, their fins (2.35 m out, 4.95 m up) and ends
 *   (5.5 m out); the skirt's cone; the globe's tip (8.7 m); the roofs of the booth
 *   (5.5 x 2.6 m, 3.8 to 3.95 m), of three canopies (3.16 to 3.45 m) and of the shed
 *   (4.8 x 3.2 m, 3.5 m); the sign's place and the tops of its posts,
 *   1.86 m apart, which give its scale (2.6 m wide).
 * - The camera of photo 53006845814, fitted to those within 2.4 px of 1024: hinges
 *   (3.38 m out, 3.7 m up), arm ends (5.4 m, 2.07 m), the globe tier by tier, the
 *   skirt's bands, the gliders' height and seats.
 * - OSM (ODbL): booth (way/1205508841), canopies (way/1205508840). NAIP, June 2025:
 *   the gliders' span (3.6 m, along the arm) and colours.
 *
 * Photos (evidence): Jeremy Thompson, 14 June 2023, CC BY 2.0
 * - Flickr 53006845814 (from the north-west, parked), 53006857869 (from the
 *   north, parked), 53006101892 (the sign, from which the letters are traced),
 *   53007179858 and the video 53006673116 (from the south-east, running).
 * - The same model elsewhere, for the mast and globe: Rhododendrites, "WindstarZ at
 *   Luna Park 1", 2016, CC BY-SA 4.0.
 *
 * Estimated: the machinery in the ring, the gliders' tubes, the back walls of booth
 * and shed. Left out: fences, planting, the safety board, the compass painted
 * on the shed, and the "Aeronautica Landing" sign, which is the area's.
 *
 * Night: no open night photo. The white band's round lamps, seen by day, glow; the
 * rest has a low wash from the area's floodlights.
 * No bare metal: arms and fins are silver paint, as the painted arms of the same
 * ride elsewhere show.
 *
 * It moves, close up only (see "Animation" in STYLE.md). A 60 s loop: the head
 * makes six turns counter-clockwise, the way the seats face; the arms rise from
 * 39 degrees below level to at most 43 above it, each to its own height, as the
 * riders steer them; and the gliders hang from their arms' ends, swung out by the
 * turn, 24 degrees at full speed. Known: 8 turns a minute, a control bar for the
 * riders, a 120 s ride (Zamperla's page for the WindstarZ 12; the ride is
 * shortened). Photo 53007179858 and the video show one arm at about its top while
 * others stay low, and the wings tipped up on the outside. Estimated: the top of
 * the travel, the rhythm of the arms. Each ram is two nodes, a barrel that tilts
 * on its foot and a rod that slides out of it, pinned to the arm's fins.
 */
import { Part, axisAngle, writeGlb, type ChannelSpec, type MaterialSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { FLOODLIGHT, finish } from './palette'
import { TAU, P, add, bar, box, deg, lathe, mul, poly, prism, setRotations } from './carowinds-windseeker'
import { cutout } from './carowinds-fury-325'
import { disc, spin, type Pt } from './carowinds-air-racers'
import { about, both, keyTimes, pace, smooth, topRate, turned, type Run } from './ride-motion'

/** Height (NAVD88) of y = 0, under the lowest map terrain here, and the ride's floor above it. */
const DATUM = 196.2, G = 196.7 - DATUM
const O = [130.45, -226.32]                     // the axis in the lidar's frame; OSM is 0.55 m north of it
const W = (x: number, y: number, z: number): V3 => [x - O[0], y - O[1], z + G]
const ARMS = 12, FIRST = deg(126.2 - 120)       // the arms as parked in photo 53006845814
const HX = 3, HZ = 4.02, EX = 5.42, EZ = 2.07   // hinge and end of an arm
/** The ram that lifts an arm: its foot on the head and its pin between the arm's fins, [out, up] with the arm down. */
const FOOT: Pt = [1.66, 2.68], PIN: Pt = [2.58, 4.57], BARREL = 1.12, ROD = 1.1

const M = {
  blue: finish('tower-blue', 0x2f62a3),
  navy: finish('bowl-navy', 0x3f4e6e),          // the bowl, roofs' edges, canopy posts
  orange: finish('globe-orange', 0xee8b36),     // arches, scale ring, letters
  red: finish('paddle-red', 0xe6513a),
  silver: finish('arm-silver', 0x9fa5ab),
  white: finish('band-white', 0xe8ebee),
  rust: finish('rib-copper', 0xcf8258),         // skirt ribs, corner boards, light planks
  cream: finish('siding-cream', 0xecd5a4),
  brown: finish('plank-brown', 0x9d5f4c),
  tan: finish('canopy-tan', 0xd9c9ad),
  window: finish('window', 0x5a6d78),
  lamp: finish('lamp-globe', 0xe8ebee),        // the band's round lamps: dark lenses by day
}
type K = keyof typeof M
type Set = Record<K, Part>
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Set
const LOW: Partial<Record<K, K>> = { navy: 'blue', rust: 'orange', brown: 'orange', tan: 'cream', window: 'blue' }

// ---------------------------------------------------------------- tower ----
/** The fixed skirt: a banded cone with twelve copper ribs. */
function skirt(S: Set, detail: boolean) {
  const k = 12, a0 = FIRST + TAU / 24, r = (z: number) => (z > 2 ? 1.88 - (z - 2) * 0.35 : 2.92 - 0.52 * z)
  const z = detail ? [-G, 0.95, 1.28, 1.42, 1.86, 2.32] : [-G, 0.95, 1.86, 2.32], paint: K[] = detail ? ['blue', 'white', 'blue', 'white', 'blue'] : ['blue', 'white', 'blue']
  lathe([...z.map((h): Pt => [r(Math.max(h, 0)), h + G]), [1.2, 2.36 + G]], (b) => S[paint[b] ?? 'blue'], k, true, a0)
  for (let i = 0; i < k; i++) {
    const a = a0 + ((i + 0.5) / k) * TAU, c = Math.cos(Math.PI / k), at = (h: number, w: number, out: number): V3 => { const q = P(r(h) * c + out, a, h + G); return [q[0] - w * Math.sin(a), q[1] + w * Math.cos(a), q[2]] }
    const lo = 0.42, hi = 2.22, w0 = 0.2, w1 = 0.13
    if (detail) prism(S.rust, [at(lo, -w0, -0.02), at(lo, w0, -0.02), at(lo, w0, 0.05), at(lo, -w0, 0.05)], [at(hi, -w1, -0.02), at(hi, w1, -0.02), at(hi, w1, 0.05), at(hi, -w1, 0.05)])
    else poly(S.rust, [at(lo, -w0, 0.03), at(lo, w0, 0.03), at(hi, w1, 0.03), at(hi, -w1, 0.03)], P(1, a, 0.5))
  }
}
/** The turning head, about the axis at the floor's height: ring of machinery, mast and globe. */
function head(S: Set, detail: boolean) {
  const k = detail ? 24 : 12
  lathe([[1.05, 2.3], [1.05, 3.8]], () => S.navy, detail ? 12 : 6, true)
  lathe(detail ? [[1.42, 3.98], [1.56, 3.92], [1.68, 4.04], [1.6, 4.18], [1.42, 4.18], [0.45, 4.18]] : [[1.4, 3.9], [1.66, 3.9], [1.66, 4.18], [0.45, 4.18]], () => S.blue, 12, true, TAU / 24)
  lathe([[1.4, 2.42], [1.62, 2.42], [1.62, 2.6], [1, 2.6]], () => S.blue, 12, true, TAU / 24)
  for (let i = 0; i < ARMS; i++) {
    const a = (i / ARMS) * TAU, at = (r: number, h: number, w = 0): V3 => { const q = P(r, a, h); return [q[0] - w * Math.sin(a), q[1] + w * Math.cos(a), h] }
    if (!detail) { if (i % 2 === 0) bar(S.blue, at(1.3, 2.7), at(2.9, 3.9), 0.09, 3); bar(S.blue, at(1.5, 4.05), at(3, 4.02), 0.1, 3); continue }
    // the brackets stand outside the fins and paddles, which swing between them
    for (const w of [-1, 1]) { bar(S.blue, at(1.5, 4.05, w * 0.3), at(3.05, 4.02, w * 0.43), 0.05, 4); bar(S.blue, at(1.35, 2.6, w * 0.28), at(2.95, 3.95, w * 0.43), 0.05, 3) }
    bar(S.blue, at(3, 4.02, -0.47), at(3, 4.02, 0.47), 0.08, 6, true)
    bar(S.blue, at(1.5, 2.55), at(1.5, 3.95), 0.07, 4)
    bar(S.blue, at(FOOT[0], FOOT[1], -0.1), at(FOOT[0], FOOT[1], 0.1), 0.05, 4, true)   // the ram's foot
    const b = P(1.75, a + TAU / 24, 0); spin([[4.05, 0.13], [4.5, 0.13], [4.5, 0.17], [4.62, 0.17]], () => S.blue, 8, (t, u, w) => [b[0] + u, b[1] + w, t]); poly(S.blue, disc(b[0], b[1], 0.17, 8).map(([x, y]): V3 => [x, y, 4.62]), [0, 0, 1])
  }
  const rings: Pt[] = [[0.46, 3.8]]
  if (detail) for (let i = 0; i < 9; i++) rings.push([0.5, 3.89 + i * 0.17], [0.45, 3.97 + i * 0.17])
  lathe([...rings, [0.46, 5.45]], () => S.orange, detail ? 14 : 8)
  // the globe's bowl, white lamp band, orange scale, dome
  const t: [Pt, K][] = [[[0.45, 5.4], 'navy'], [[1.12, 5.36], 'navy'], [[1.66, 5.82], 'navy'], [[1.68, 5.92], 'white'], [[1.76, 5.92], 'white'], [[1.76, 6.08], 'white'], [[1.7, 6.08], 'navy'], [[1.7, 6.2], 'orange'], [[1.62, 6.5], 'navy'], [[1.66, 6.5], 'navy'], [[1.66, 6.57], 'navy'], [[0.95, 6.57], 'blue']]
  const low = t.filter((_, i) => detail || ![3, 9].includes(i))
  lathe(low.map(([p]) => p), (b) => S[low[b][1]], k, true)
  const n = detail ? 7 : 4, dome: Pt[] = Array.from({ length: n + 1 }, (_, i) => [0.95 * Math.cos((i / n) * (Math.PI / 2)), 6.75 + 0.95 * Math.sin((i / n) * (Math.PI / 2))])
  lathe([[0.95, 6.57], ...dome.slice(0, n), [0, 7.7]], () => S.blue, detail ? 20 : 12)
  for (let i = 0; i < (detail ? 24 : 12); i++) {                                 // the band's lamps
    const m = detail ? 24 : 12, a = ((i + 0.5) / m) * TAU, c = P(1.76 * Math.cos(Math.PI / k) + 0.012, a, 6), s = detail ? 0.045 : 0.07
    const dot = (p: Part, f: number, out: number) => poly(p, Array.from({ length: detail ? 6 : 4 }, (_, j): V3 => { const b = (j / (detail ? 6 : 4)) * TAU, q = P(1, a, 0); return [c[0] + q[0] * out - s * f * Math.cos(b) * q[1], c[1] + q[1] * out + s * f * Math.cos(b) * q[0], 6 + s * f * Math.sin(b)] }), P(1, a, 0))
    if (detail) dot(S.navy, 1, 0)
    dot(S.lamp, 1.3, 0.015)
  }
  // four half arches to the point, and the letters over them
  for (let q = 0; q < 4; q++) {
    const a = deg(89) + (q * Math.PI) / 2, m = detail ? 8 : 4, h = 0.11, o = P(1, a, 0), s: V3 = [-o[1], o[0], 0]
    const at = (i: number, d: number): V3[] => { const b = (i / m) * deg(82), p: V3 = add(mul(o, (1.36 - d) * Math.cos(b)), [0, 0, 6.55 + (1.72 - d) * Math.sin(b)]); return [add(p, mul(s, -h)), add(p, mul(s, h))] }
    for (let i = 0; i < m; i++) { const A = [...at(i, 0), ...at(i, 0.2).reverse()], B = [...at(i + 1, 0), ...at(i + 1, 0.2).reverse()]; prism(S.orange, A, B, 'ab') }
    // the letters W, S, E, N, counter-clockwise; u runs to a reader's right
    const COMPASS: Pt[][] = [
      [[-.27,.5],[-.16,.5],[-.12,.18],[-.05,.42],[.05,.42],[.12,.18],[.16,.5],[.27,.5],[.19,0],[.07,0],[0,.24],[-.07,0],[-.19,0]],
      [[-.12,0],[.12,0],[.2,.07],[.2,.23],[.12,.3],[-.08,.32],[-.08,.4],[.18,.4],[.18,.5],[-.12,.5],[-.2,.43],[-.2,.28],[-.12,.21],[.08,.19],[.08,.1],[-.2,.1],[-.2,0]],
      [[-.18,0],[.18,0],[.18,.1],[-.06,.1],[-.06,.2],[.14,.2],[.14,.3],[-.06,.3],[-.06,.4],[.18,.4],[.18,.5],[-.18,.5]],
      [[-.2,0],[-.08,0],[-.08,.3],[.08,0],[.2,0],[.2,.5],[.08,.5],[.08,.2],[-.08,.5],[-.2,.5]],
    ]
    if (detail) cutout(S.white, COMPASS[q], (u, v, w) => add(add(mul(o, 0.92 + w), mul(s, u)), [0, 0, 7.95 + v]), 0.05, -0.05)
  }
  const cone = detail ? 10 : 6
  lathe([[0, 7.8], [0.27, 7.86], [0, 8.72]], () => S.orange, cone, true)
}

// ------------------------------------------------------- arm and glider ----
/** About the hinge, parked: x out from the axis, y the way it flies, z up. */
function arm(S: Set, detail: boolean) {
  const X = (r: number) => r - HX, Z = (z: number) => z - HZ
  const side = (p: Part, r: Pt[], y0: number, y1: number) => cutout(p, r.map(([a, b]): Pt => [X(a), Z(b)]), (u, v, w) => [u, w, v], Math.max(y0, y1), Math.min(y0, y1))
  const a: V3 = [X(2.7), 0, Z(4.28)], e: V3 = [X(EX), 0, Z(EZ)], L = Math.hypot(e[0] - a[0], e[2] - a[2]), d: V3 = [(e[0] - a[0]) / L, 0, (e[2] - a[2]) / L], u: V3 = [-d[2], 0, d[0]]
  const sec = (c: V3, w: number, h: number): V3[] => [[-w, -h], [w, -h], [w, h], [-w, h]].map(([y, z]) => add(add(c, [0, y, 0]), mul(u, z)))
  prism(S.silver, sec(a, 0.165, 0.14), sec(e, 0.165, 0.14), detail ? '' : 'a')
  if (detail) for (const y of [-0.17, 0.17]) for (const z of [-0.045, 0.045]) bar(S.white, add(add(add(a, mul(d, 1.35)), mul(u, z)), [0, y, 0]), add(add(add(e, mul(d, -0.25)), mul(u, z)), [0, y, 0]), 0.012, 3)
  const fin: Pt[] = detail ? [[2.32, 4.93], [2.55, 4.97], [2.85, 4.85], [3.1, 4.6], [3.26, 4.25], [3.28, 3.95], [2.98, 3.85], [2.72, 4.2], [2.5, 4.5], [2.42, 4.72]] : [[2.32, 4.95], [2.85, 4.85], [3.28, 4.2], [2.98, 3.85], [2.6, 4.35]]
  for (const s of detail ? [-1, 1] : [0]) side(S.silver, fin, s * 0.2 - (detail ? 0.03 : 0.17), s * 0.2 + (detail ? 0.03 : 0.17))
  if (detail) { bar(S.silver, [0, -0.3, 0], [0, 0.3, 0], 0.11, 6, true); bar(S.navy, [X(PIN[0]), -0.2, Z(PIN[1])], [X(PIN[0]), 0.2, Z(PIN[1])], 0.04, 6) }
  // the red paddles either side
  const pad: Pt[] = detail ? [[2.86, 3.72], [2.98, 4.1], [3.2, 4.2], [3.55, 4.1], [3.84, 3.82], [3.92, 3.5], [3.8, 3.22], [3.55, 3.12], [3.2, 3.18], [2.98, 3.38]] : [[2.88, 3.8], [3.2, 4.2], [3.7, 4], [3.92, 3.5], [3.6, 3.12], [3, 3.3]]
  for (const s of [-1, 1]) side(S.red, pad, s * 0.3, s * (detail ? 0.36 : 0.42))
  // the drive at its end: a silver knuckle, and the white drum on its leading side
  const n = detail ? 14 : 6, y = (t: number, b: number, c: number): V3 => [e[0] + b, t, e[2] + c]
  spin(detail ? [[-0.3, 0.2], [0.12, 0.2], [0.14, 0.27], [0.58, 0.27], [0.62, 0.23]] : [[-0.25, 0.22], [0.6, 0.26]], (b) => (detail && b < 1 ? S.silver : S.white), n, y)
  poly(S.white, disc(0, 0, detail ? 0.23 : 0.26, n).map(([b, c]) => y(detail ? 0.62 : 0.6, b, c)), [0, 1, 0])
}
/** About the arm's end, level: it hangs on the trailing side (-y). */
function glider(S: Set, colour: K, detail: boolean) {
  const cx = 0.33, T = -1.15, z0 = 0.62                                        // the keel: 5.75 m out, 2.7 m over the floor
  const nose: V3 = [cx, -0.3, z0 + 0.1], tail: V3 = [cx, -1.55, z0 + 0.12]
  for (const s of [-1, 1]) {
    const lead: V3 = [cx + s * 1.78, -1.2, z0 - 0.1], trail: V3 = [cx + s * 1.8, -1.86, z0 - 0.04], ml: V3 = [cx + s * 0.95, -0.72, z0 + 0.07], mt: V3 = [cx + s * 0.95, -1.8, z0 + 0.05]
    const quads: V3[][] = detail ? [[nose, ml, mt, tail], [ml, lead, trail, mt]] : [[nose, lead, trail, tail]]
    for (const q of quads) for (const t of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) { poly(S[colour], t, [0, 0, 1]); poly(S[colour], t.map((v) => add(v, [0, 0, -0.03])), [0, 0, -1]) }
    if (detail) { bar(S.silver, add(nose, [0, 0, -0.04]), add(ml, [0, 0, -0.04]), 0.025, 3); bar(S.silver, add(ml, [0, 0, -0.04]), add(lead, [0, 0, -0.04]), 0.025, 3) }
    // an A-frame down to the seats, which stand side by side and face ahead
    const x = cx + s * 0.32
    bar(S.white, [cx + s * 0.06, T, z0], [cx + s * 0.62, T + 0.08, -1.25], detail ? 0.022 : 0.035, 3)
    const shell: Pt[] = detail ? [[-0.42, -0.95], [-0.3, -0.92], [-0.22, -1.32], [0.12, -1.36], [0.3, -1.5], [0.24, -1.6], [-0.2, -1.6], [-0.4, -1.46], [-0.5, -1.2]] : [[-0.46, -0.95], [-0.25, -0.98], [-0.18, -1.36], [0.28, -1.44], [0.2, -1.6], [-0.36, -1.55]]
    if (detail) cutout(S.white, shell, (u, v, w) => [x + w, T + u, v], 0.26, -0.26)
    else if (s > 0) cutout(S.white, shell, (u, v, w) => [cx + w, T + u, v], 0.58, -0.58)      // both seats as one
    if (detail) {
      const back: Pt[] = [[-0.29, -0.98], [-0.2, -1.31], [-0.17, -1.31], [-0.26, -0.98]]
      cutout(S.silver, back, (u, v, w) => [x + w, T + u, v], 0.2, -0.2)
      bar(S.silver, [x - 0.24, T - 0.2, -1.12], [x - 0.24, T + 0.24, -1.14], 0.02, 3); bar(S.silver, [x + 0.24, T - 0.2, -1.12], [x + 0.24, T + 0.24, -1.14], 0.02, 3)
    }
  }
  if (detail) { bar(S.silver, [cx, T, z0], [cx, T - 0.08, -1.2], 0.025, 3); bar(S.white, [cx - 0.6, T + 0.27, -1.14], [cx + 0.6, T + 0.27, -1.14], 0.022, 3); bar(S.silver, add(nose, [0, 0, -0.06]), add(tail, [0, 0, -0.06]), 0.03, 3) }
  // the bent pipe that carries it
  const pipe: V3[] = detail ? [[0, -0.25, 0], [0.08, -0.42, 0.28], [0.2, -0.68, 0.5], [cx, T, z0 - 0.06]] : [[0, -0.2, 0], [cx, T, z0 - 0.04]]
  pipe.slice(1).forEach((q, i) => bar(S.silver, pipe[i], q, detail ? 0.06 : 0.07, detail ? 5 : 3))
}

// ------------------------------------------------------------ buildings ----
function buildings(S: Set, detail: boolean) {
  const rect = (o: Pt, a: number) => { const d: V3 = [Math.cos(a), Math.sin(a), 0], n: V3 = [d[1], -d[0], 0], b = W(...o, 0); return (s: number, c: number, z: number): V3 => add(add(b, add(mul(d, s), mul(n, c))), [0, 0, z]) }
  type At = ReturnType<typeof rect>
  const slab = (p: Part, at: At, s0: number, s1: number, c0: number, c1: number, z0: number, z1: number | ((s: number, c: number) => number), skip = '') => { const q: Pt[] = [[s0, c0], [s1, c0], [s1, c1], [s0, c1]], t = typeof z1 === 'number' ? () => z1 : z1; prism(p, q.map(([s, c]) => at(s, c, z0)), q.map(([s, c]) => at(s, c, t(s, c))), skip) }
  // the booth: s from its west end, c from the ride's side
  const b = rect([116.31, -232.27], deg(29)), top = (s: number) => 3.83 + 0.026 * s
  slab(S.cream, b, 0.75, 5.25, 0.25, 2.33, -G, 1.95, 'ab'); slab(S.silver, b, 0.75, 5.25, 0.25, 2.33, 1.95, 3.55, 'ab')
  const roof = (p: Part, e: number, lo: number, hi: number) => prism(p, ([[-e, -e], [5.5 + e, -e], [5.5 + e, 2.58 + e], [-e, 2.58 + e]] as Pt[]).map(([s, c]) => b(s, c, top(s) - lo)), ([[-e, -e], [5.5 + e, -e], [5.5 + e, 2.58 + e], [-e, 2.58 + e]] as Pt[]).map(([s, c]) => b(s, c, top(s) + hi)))
  roof(S.navy, 0, 0.34, 0); roof(S.white, -0.12, -0.005, 0.02)
  for (const s of [0.75, 5.25]) for (const c of [0.25, 2.33]) { if (detail || c < 1) slab(S.rust, b, s - 0.11, s + 0.11, c - 0.11, c + 0.11, -G, 3.55, 'ab'); if (detail && s < 1) bar(S.rust, b(s, c, 2.2), b(0.1, c, 3.52), 0.08, 4) }
  // its big windows look on the ride and at the plaza
  const north = (s0: number, s1: number, z0: number, z1: number, p: Part, w: number) => poly(p, [b(s0, 0.25 - w, z0), b(s1, 0.25 - w, z0), b(s1, 0.25 - w, z1), b(s0, 0.25 - w, z1)], [-0.4848, 0.8746, 0])
  const east = (c0: number, c1: number, z0: number, z1: number, p: Part, w: number) => poly(p, [b(5.25 + w, c0, z0), b(5.25 + w, c1, z0), b(5.25 + w, c1, z1), b(5.25 + w, c0, z1)], [0.8746, 0.4848, 0])
  if (detail) { north(3.5, 5.1, 0.85, 3.3, S.white, 0.015); east(0.42, 2.16, 0.85, 3.3, S.white, 0.015) }
  north(3.62, 4.98, 0.97, 3.18, S.window, 0.03); east(0.54, 2.04, 0.97, 3.18, S.window, 0.03)
  // the three canopies over the queue, falling away from the ride
  for (const q of [[[125.25, -237.5], [127.06, -234.92], [122.66, -231.84], [120.85, -234.42]], [[131.06, -238.84], [131.56, -235.83], [127.68, -235.18], [127.18, -238.19]], [[133.24, -238.38], [138.19, -236.08], [136.87, -233.25], [131.93, -235.56]]] as Pt[][]) {
    const hi = (i: number) => (Math.hypot(q[i][0] - O[0], q[i][1] - O[1]) < 10.6 ? 3.45 : 3.16), c = q.map(([x, y], i) => W(x, y, hi(i)))
    poly(S.tan, c, [0, 0, 1]); poly(S.tan, c.map((v) => add(v, [0, 0, -0.05])), [0, 0, -1])
    const mid = mul(c.reduce(add, [0, 0, 0] as V3), 0.25)
    c.forEach((v, i) => {
      const z: V3 = [0, 0, -0.13], w = c[(i + 1) % 4], p = add(mul(v, 0.93), mul(mid, 0.07)); bar(S.brown, add(v, z), add(w, z), detail ? 0.08 : 0.11, 4)
      box(S.brown, p[0] - 0.09, p[0] + 0.09, p[1] - 0.09, p[1] + 0.09, 0, v[2] - 0.1, 'ab')
    })
  }
  // the shed to the south-east
  const s = rect([138.78, -237.28], deg(36))
  const over = (_: number, c: number) => 3.56 - 0.07 * c                        // it falls to the south
  slab(S.cream, s, 0.15, 4.65, 0.12, 3.08, -G, 3.12, 'ab')
  slab(S.navy, s, 0, 4.8, 0, 3.2, 3.08, over); slab(S.white, s, 0.12, 4.68, 0.12, 3.08, 3.3, (_, c) => over(0, c) + 0.02, 'a')
  if (detail) for (const x of [0.15, 4.65]) for (const c of [0.12, 3.08]) slab(S.rust, s, x - 0.08, x + 0.08, c - 0.08, c + 0.08, -G, 3.08, 'ab')
}

// ----------------------------------------------------------------- sign ----
// Traced from photo 53006101892, squared up: units of 1/688 m, y down.
const LETTERS: Pt[][][] = [
  [[[60,95],[150,95],[150,215],[178,165],[178,95],[245,95],[240,215],[300,95],[362,95],[285,288],[190,288],[192,215],[155,288],[72,288]]],
  [[[390,95],[475,95],[440,288],[365,288]]],
  [[[505,95],[595,95],[645,200],[662,95],[710,95],[678,288],[600,288],[540,165],[525,288],[478,288]]],
  [[[745,95],[905,95],[940,120],[910,262],[880,288],[715,288]],[[822,122],[858,122],[828,262],[792,262]]],
  [[[990,95],[1180,95],[1172,118],[1045,118],[1035,165],[1120,165],[1150,185],[1130,265],[1100,290],[945,290],[950,272],[1060,272],[1070,212],[985,212],[962,190],[972,115]]],
  [[[1180,95],[1370,95],[1355,118],[1310,118],[1280,288],[1200,288],[1235,118],[1172,118]]],
  [[[1590,95],[1775,95],[1800,120],[1785,190],[1755,212],[1725,215],[1765,288],[1695,288],[1660,215],[1645,215],[1635,288],[1570,288]],[[1675,122],[1715,122],[1700,188],[1662,188]]],
]
const STAR: Pt[] = [[1470,0],[1488,180],[1550,315],[1437,245],[1300,315],[1400,180]]
function sign(S: Set, detail: boolean) {
  const c = W(114.77, -235.5, 0), r: V3 = [0.481, -0.877, 0], n: V3 = [-0.877, -0.481, 0], K1 = 1 / 688
  /** x, y in the traced units (930, 450 is the foot of the board's middle, 1.26 m up); w out toward the plaza. */
  const at = (x: number, y: number, w: number): V3 => add(add(add(c, mul(r, (x - 930) * K1)), mul(n, w)), [0, 0, 1.26 + (450 - y) * K1])
  const cut = (p: Part, q: Pt[], w1: number, w0?: number, back?: Part) => cutout(p, q.map(([x, y]): Pt => [x, -y]), (x, y, w) => at(x, -y, w), w1, w0, back)
  const FOOT = 450 + (1.26 + G) / K1
  // a gable of planks with a tray below it, and two splayed posts
  const roofY = (x: number) => -410 + Math.abs(x - 910) * 0.84
  cut(S.navy, [[30, 310], [390, 60], [390, 40], [910, -410], [1430, 40], [1430, 60], [1840, 310], [1800, 450], [80, 450]], 0, -0.08)
  const planks = [70, 250, 450, 640, 840, 1040, 1240, 1430, 1630, 1800]
  planks.slice(1).forEach((b, i) => { const a = planks[i] + 12, e = b - 12, p = i % 2 ? S.rust : S.brown, up = i > 1 && i < 7; cut(p, up ? [[a, roofY(a) + 34], ...(a < 910 && e > 910 ? [[910, -372] as Pt] : []), [e, roofY(e) + 34], [e, 432], [a, 432]] : [[a, 300], [e, 300], [e, 432], [a, 432]], 0.012) })
  for (const s of [-1, 1]) {
    const x = (y: number) => 930 + s * (640 - ((y + 260) / 1190) * 350), q = (y: number, w: number): V3[] => [at(x(y) - 45, y, w), at(x(y) + 45, y, w), at(x(y) + 45, y, w - 0.09), at(x(y) - 45, y, w - 0.09)]
    prism(S.rust, q(-260, -0.08), q(1450, -0.08), 'b')
  }
  prism(S.brown, [at(400, FOOT, -0.35), at(1460, FOOT, -0.35), at(1460, FOOT, 0.12), at(400, FOOT, 0.12)], [at(400, 890, -0.35), at(1460, 890, -0.35), at(1460, 890, 0.12), at(400, 890, 0.12)], 'a')
  if (detail) for (let i = 0; i < 4; i++) cut(S.navy, [[400, 945 + i * 62], [1460, 945 + i * 62], [1460, 960 + i * 62], [400, 960 + i * 62]], 0.125)
  cut(S.silver, [[32, 58], [1840, 58], [1830, 200], [1800, 325], [36, 325]], 0.04, 0); cut(S.navy, [[48, 72], [1824, 72], [1812, 200], [1784, 311], [52, 311]], 0.05)
  cut(S.blue, detail ? disc(1437, 185, 165, 16) : disc(1437, 185, 165, 8), 0.06, 0.04); cut(S.blue, [[1375, 320], [1495, 320], [1410, 430]], 0.06, detail ? 0 : undefined)
  for (const [q, ...holes] of LETTERS) { cut(S.orange, q, 0.09, detail ? 0.05 : undefined); for (const h of holes) cut(S.navy, h, 0.094) }
  cut(S.orange, STAR, 0.1, detail ? 0.06 : undefined)
}

// ---------------------------------------------------------------- motion ----
const LOOP = 60, RIDE: Run = { start: 4, up: 8, down: 8, end: 57 }, UP = deg(82)
const spun = (t: number) => turned(RIDE, 6, t)
/** How far arm i has risen from rest: all go up together, then each floats at its rider's own pace. */
function risen(i: number, t: number) {
  const free = Math.sin((t / (7.5 + (i % 5) * 0.8)) * TAU + i * 2.4)
  return UP * Math.min(smooth((t - 9 - (i % 4) * 0.5) / 10), smooth((54 - (i % 3) * 0.7 - t) / 11)) * (0.68 + 0.32 * free)
}
/** The glider hangs from the arm's end and swings out until its weight and the turn balance. */
function swung(i: number, t: number) {
  const up = risen(i, t) - Math.atan2(HZ - EZ, EX - HX), r = HX + Math.hypot(EX - HX, HZ - EZ) * Math.cos(up) + 0.33
  return Math.atan(((topRate(RIDE, 6) * pace(RIDE, t)) ** 2 * r) / 9.81)
}
/** The ram with the arm up by `a`: its lean out from plumb and its length. */
function ram(a: number): [number, number] {
  const x = PIN[0] - HX, z = PIN[1] - HZ, u = HX + x * Math.cos(a) - z * Math.sin(a) - FOOT[0], v = HZ + z * Math.cos(a) + x * Math.sin(a) - FOOT[1]
  return [Math.atan2(u, v), Math.hypot(u, v)]
}
function motion(at: (kind: 'arm' | 'glider' | 'ram' | 'rod', i: number) => number) {
  const all = Array.from({ length: ARMS }, (_, i) => i), up: V3 = [0, 0, 1], y: V3 = [0, 1, 0]
  const times = keyTimes(LOOP, 0.1, 0.02, [spun, ...all.map((i) => (t: number) => risen(i, t)), ...all.map((i) => (t: number) => swung(i, t))])
  const channels: ChannelSpec[] = [{ node: 0, path: 'rotation', values: times.map((t) => about(up, FIRST + spun(t))) }]
  for (const i of all) {
    const out = about(up, (i / ARMS) * TAU)
    channels.push({ node: at('arm', i), path: 'rotation', values: times.map((t) => both(out, about(y, -risen(i, t)))) })
    channels.push({ node: at('glider', i), path: 'rotation', values: times.map((t) => about(y, risen(i, t) - swung(i, t))) })
    channels.push({ node: at('ram', i), path: 'rotation', values: times.map((t) => both(out, about(y, ram(risen(i, t))[0]))) })
    channels.push({ node: at('rod', i), path: 'translation', values: times.map((t): V3 => [0, 0, ram(risen(i, t))[1]]) })
  }
  return { name: 'ride', times, channels }
}

// ---------------------------------------------------------------- output ----
async function write(detail: boolean) {
  const S = newSet(), H = newSet(), A = newSet()
  skirt(S, detail); buildings(S, detail); sign(S, detail); head(H, detail); arm(A, detail)
  const lit = (k: K): MaterialSpec => (k === 'lamp' || k === 'window' ? M[k] : { ...M[k], floodlight: (_, n) => 0.35 - 0.12 * n[2] })
  const list = (s: Set) => {
    const out = new Map<K, Part>()
    for (const k of Object.keys(M) as K[]) if (s[k].triangles) {
      const to = detail ? k : LOW[k] ?? k, p = out.get(to) ?? new Part()
      p.pos.push(...s[k].pos); p.nrm.push(...s[k].nrm)
      out.set(to, p)
    }
    return [...out].map(([k, part]) => ({ part, material: k === 'lamp' && !detail ? FLOODLIGHT : lit(k) }))
  }
  // round the ride, counter-clockwise: silver, orange, cream, red, as parked in the photos
  const wings = (['orange', 'cream', 'red', 'white'] as K[]).map((c) => { const s = newSet(); glider(s, c, detail); return list(s) }), arms = list(A)
  const nodes: NodeSpec[] = [{ name: 'head', translation: [0, 0, G], parts: list(H) }], turns = new Map<string, Quat>([['head', axisAngle([0, 0, 1], FIRST)]])
  for (let i = 0; i < ARMS; i++) {
    const a = (i / ARMS) * TAU
    turns.set(`arm-${i + 1}`, axisAngle([0, 0, 1], a))
    nodes.push({ name: `arm-${i + 1}`, parent: 0, translation: P(HX, a, HZ), parts: arms })
    nodes.push({ name: `glider-${i + 1}`, parent: nodes.length - 1, translation: [EX - HX, 0, EZ - HZ], parts: wings[i % 4] })
  }
  if (detail) {
    // the rams come after the arms and gliders: barrel and rod, along z from the foot
    const B = newSet(), D = newSet()
    bar(B.navy, [0, 0, -0.06], [0, 0, BARREL], 0.06, 4, true); bar(D.silver, [0, 0, -ROD], [0, 0, 0], 0.032, 4, true)
    const barrel = list(B), rod = list(D)
    for (let i = 0; i < ARMS; i++) {
      const a = (i / ARMS) * TAU, [lean, long] = ram(0)
      turns.set(`ram-${i + 1}`, both(axisAngle([0, 0, 1], a), axisAngle([0, 1, 0], lean)))
      nodes.push({ name: `ram-${i + 1}`, parent: 0, translation: P(FOOT[0], a, FOOT[1]), parts: barrel })
      nodes.push({ name: `rod-${i + 1}`, parent: nodes.length - 1, translation: [0, 0, long], parts: rod })
    }
  }
  const place = { arm: 1, glider: 2, ram: 1 + 2 * ARMS, rod: 2 + 2 * ARMS }
  const root = list(S)
  const glb = setRotations(writeGlb('Wind Star', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 8.72 + G,
  }, detail ? { nodes, animation: motion((kind, i) => place[kind] + 2 * i) } : { nodes }), turns)
  const all = [...root, ...nodes.flatMap((n) => n.parts)], count = all.reduce((s, { part }) => s + part.triangles, 0), by: Record<string, number> = {}
  for (const { part, material } of all) by[material.name] = (by[material.name] ?? 0) + part.triangles
  if (count > (detail ? 16_000 : 4000)) throw new Error(`Over budget: ${count} triangles ${JSON.stringify(by)}`)
  const out = new URL(`../models/carowinds-wind-star${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes`, JSON.stringify(by))
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
