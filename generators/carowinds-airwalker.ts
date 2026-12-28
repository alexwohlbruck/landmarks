/**
 * The Airwalker, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-airwalker.ts
 * writes models/carowinds-airwalker.glb and models/carowinds-airwalker.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * middle of the track. A Zamperla Disk'O (Aeronautica Landing, 7 April 2023)
 * dressed as a wing-walker's biplane: a half-pipe of two box rails, and on it a
 * turning red wing with six rows of seats, a steel engine house, a propeller and
 * a twin tail; behind it a billboard that carries the ride's name. At rest,
 * loading, the wing lies along the track, the nose toward the billboard.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024, public domain), ride
 *   parked: the track's line (9.5 degrees east of north) and arc (radius 13.03
 *   m, 184 returns within 0.07 m, lowest 0.73 m over the floor); the wing (9.4 x
 *   2.95 m), its seats (2.3 m), tail (3.0 m) and engine (4.15 m); the billboard's
 *   face and top (9.7 m, about 10 m long); platform, control booth, four shade
 *   sails.
 * - The track's ends: the lidar thins out where the rails steepen. They stand
 *   23.7 m apart in the NC OneMap orthophoto (65 degrees up the arc, 8.25 m); two
 *   photos' cameras, fitted together to the billboard and the rails (within 6
 *   px of 1024), say 64 to 67 degrees.
 * - The same cameras give the billboard's lower edge (4.87 m) and the legs.
 *
 * Photos (evidence): Jeremy Thompson, Carowinds, 14 June 2023, CC BY 2.0
 * - Commons "Air Walker (Carowinds) 1" (= Flickr 53007060500; from the
 *   north-west; the billboard is traced from it), Flickr 53007167758 (from the
 *   south-west), 53006844804 (running, along the track: bulbs, engine, seats),
 *   53006676131 (the billboard).
 *
 * Estimated: the legs' feet; the undercarriage; the posts behind the billboard;
 * the booth's back. The biplane on the billboard is redrawn in a few flat
 * shapes, and its clouds and rays are left out.
 * Left out: fences, the queue, the dune and its grass, the roadside signs.
 *
 * Night: no open night photo. Photo 53006844804 shows two rows of round bulbs
 * along the underside of both rails; others show the billboard's gooseneck lamps
 * and two floodlights under it, lit by day.
 *
 * No bare metal: rails, engine house and engine are painted silver and
 * shaded with a brush, as the area's other rides are.
 *
 * It moves, close up only (see "Animation" in STYLE.md). There are no arms: a black
 * cart rides the rails and the wing turns on top of it, as photo 53006844804
 * shows, so the cart is one node that travels the arc and the wing a second on it.
 * A 64 s loop: it stands loading, swings up both ends in turn, higher each time,
 * to 52 degrees (the cart's wheels then stop 2 m short of the rails' ends), dies
 * down and stops, while the wing makes eight turns. Known: 12 to 13 turns a
 * minute (Zamperla, for the Disk'O 24, the plain form of the ride; 12 here), 120 s
 * a ride (shortened). The swing keeps the time of a pendulum on this arc, about 7
 * to 7.5 s there and back, 9 m/s at the bottom. Estimated: the height of the
 * swing, the way the wing turns, the number of swings.
 */
import { Part, sub, writeGlb, type AnimationSpec, type MaterialSpec, type NodeSpec, type V3 } from './mesh'
import { FLOODLIGHT, finish } from './palette'
import { TAU, add, bar, deg, mul, poly, prism } from './carowinds-windseeker'
import { cutout } from './carowinds-fury-325'
import { disc, spin, type Pt } from './carowinds-air-racers'
import { about, keyTimes, smooth, turned, type Run } from './ride-motion'

/**
 * The ride's floor (196.13 m NAVD88 in the lidar) over y = 0, the lowest map
 * terrain under the model: that ground falls 1.8 m to the north-east, and is
 * older than the ride's level pad. Everything that stands runs down to y = 0.
 */
const G = 1.9
/** Along the track (about north) and across it (about east), from the track's middle. */
const AZ = deg(9.5), U: V3 = [Math.sin(AZ), Math.cos(AZ), 0], V: V3 = [Math.cos(AZ), -Math.sin(AZ), 0]
const at = (u: number, v: number, z: number): V3 => [U[0] * u + V[0] * v, U[1] * u + V[1] * v, z + G]
const WEST = mul(V, -1)

const M = {
  steel: finish('rail-silver', 0xa9aeb1),
  wood: finish('rail-orange', 0xb5562f),
  red: finish('wing-red', 0xd63a33),
  sky: finish('board-sky', 0x79bfe6),
  navy: finish('board-navy', 0x3f4760),
  white: finish('board-white', 0xecebe5),
  dark: finish('cart-dark', 0x3f4247),
  brown: finish('post-brown', 0x50392f),
  tan: finish('sail-tan', 0xcdb692),
  shingle: finish('booth-shingle', 0xcfae7f),
  window: finish('window', 0x4f6470),
  neon: FLOODLIGHT,
}
type K = keyof typeof M
type Set = Record<K, Part>
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Set
/** The low model keeps six and the lamps. */
const LOW: Partial<Record<K, K>> = { dark: 'navy', brown: 'navy', tan: 'white', shingle: 'white', window: 'navy' }

type At = (a: number, b: number, z: number) => V3
/** A box in any of the frames here; `skip` as in `prism` (a = bottom, b = top). */
const block = (p: Part, f: At, a0: number, a1: number, b0: number, b1: number, z0: number, z1: number, skip = '') =>
  prism(p, [f(a0, b0, z0), f(a1, b0, z0), f(a1, b1, z0), f(a0, b1, z0)], [f(a0, b0, z1), f(a1, b0, z1), f(a1, b1, z1), f(a0, b1, z1)], skip)

// --------------------------------------------------------------- track ----
const RAD = 13.03, MID = 13.76, END = deg(65)
/** A point on the arc, `d` below the running surface, `v` across. */
const arc = (t: number, v: number, d: number): V3 => at((RAD + d) * Math.sin(t), v, MID - (RAD + d) * Math.cos(t))
function track(S: Set, detail: boolean) {
  const n = detail ? 30 : 14, D = 0.46, step = (2 * END) / n
  const inward = (t: number): V3 => sub(arc(t, 0, 0), arc(t, 0, 1))
  for (const s of [-1, 1]) {
    const v0 = s * 0.92, v1 = s * 1.22, out = mul(V, s)
    for (let i = 0; i < n; i++) {
      const a = -END + i * step, b = a + step, m = (a + b) / 2, q = (v: number, d: number, w: number, e: number) => [arc(a, v, d), arc(b, v, d), arc(b, w, e), arc(a, w, e)]
      poly(S.steel, q(v0, 0, v1, 0), inward(m)); poly(S.wood, q(v0, D, v1, D), mul(inward(m), -1)); poly(S.steel, q(v0, 0, v0, D), mul(out, -1))
      if (detail) { poly(S.steel, q(v1, 0, v1, 0.06), out); poly(S.wood, q(v1, 0.06, v1, D), out) } else poly(S.wood, q(v1, 0, v1, D), out)
    }
    for (const e of [-END, END]) {
      const end = mul(sub(arc(e + 0.01, 0, 0), arc(e, 0, 0)), Math.sign(e))
      poly(S.steel, [arc(e, v0, 0), arc(e, v1, 0), arc(e, v1, D), arc(e, v0, D)], end)
      const c = 0.012 * Math.sign(e)                        // the red cap
      prism(S.red, [arc(e, v0, -0.02), arc(e, v1, -0.02), arc(e, v1, 0.18), arc(e, v0, 0.18)], [arc(e + c, v0, -0.02), arc(e + c, v1, -0.02), arc(e + c, v1, 0.18), arc(e + c, v0, 0.18)], 'a')
    }
    // the bulbs, two rows along the underside
    const k = detail ? 100 : 22, h = detail ? 0.045 : 0.08
    for (const c of detail ? [v0 + s * 0.07, v1 - s * 0.07] : [(v0 + v1) / 2]) for (let i = 0; i < k; i++) {
      const t = -END + ((i + 0.5) / k) * 2 * END, r = h / RAD
      poly(S.neon, [arc(t - r, c, D + 0.012), arc(t, c - h, D + 0.012), arc(t + r, c, D + 0.012), arc(t, c + h, D + 0.012)], mul(inward(t), -1))
    }
  }
  // ties, the drive's bright strip and the green cable tray
  const ties = detail ? 26 : 10
  for (let i = 0; i <= ties; i++) { const t = -END + (i / ties) * 2 * END; bar(S.steel, arc(t, -0.92, 0.3), arc(t, 0.92, 0.3), detail ? 0.05 : 0.07, detail ? 4 : 3) }
  const m = detail ? 24 : 8
  for (let i = 0; i < m; i++) {
    const a = -END + (i / m) * 2 * END, b = -END + ((i + 1) / m) * 2 * END
    const strip = (p: Part, v0: number, v1: number, d: number) => { const q = [arc(a, v0, d), arc(b, v0, d), arc(b, v1, d), arc(a, v1, d)]; poly(p, q, inward((a + b) / 2)); poly(p, q.map((x) => add(x, mul(inward((a + b) / 2), -0.03))), mul(inward((a + b) / 2), -1)) }
    strip(S.steel, -0.2, 0.2, 0.18)
    if (detail) strip(S.sky, 0.42, 0.5, 0.2)
  }
  // legs: an A under each rail at either end, braced across
  for (const s of [-1, 1]) {
    const j = deg(51) * s
    for (const v of [-1.07, 1.07]) {
      const top = arc(j, v, D - 0.1), w = 0.12, k = detail ? 4 : 3
      bar(S.steel, top, at(s * 11.3, v * 1.15, -G), w, k); bar(S.steel, top, at(s * 7.2, v, -G), w, k)
      if (detail) block(S.steel, at, s * 11.3 - 0.25, s * 11.3 + 0.25, v * 1.15 - 0.25, v * 1.15 + 0.25, -G, 0.06, 'a')
    }
    bar(S.steel, at(s * 10.72, -1.12, 2.6), at(s * 10.72, 1.12, 2.6), 0.08, detail ? 4 : 3)
  }
  for (const v of [-1.07, 1.07]) block(S.steel, at, -3.6, 3.6, v - 0.18, v + 0.18, -G, 0.36, 'a')
}

// ---------------------------------------------------------------- wing ----
const DECK = 1.5
/** The wing about its pivot: a along it, b toward the nose, z over its underside. */
function wing(S: Set, cart: Set, detail: boolean) {
  const f: At = (a, b, z) => add(mul(U, a), add(mul(V, b), [0, 0, z]))
  // the plate, its tips cut back and turned up a little
  for (const s of [-1, 1]) {
    const rise = (a: number) => Math.max(0, a - 3.6) * 0.17
    const slab = (q: Pt[]) => prism(S.red, q.map(([a, b]) => f(s * a, b, rise(a))), q.map(([a, b]) => f(s * a, b, rise(a) + 0.16)))
    slab([[0, -1.42], [3.6, -1.42], [3.6, 1.5], [0, 1.5]]); slab([[3.6, -1.42], [4.35, -1.36], [4.72, -0.85], [4.72, 0.95], [4.35, 1.44], [3.6, 1.5]])
    // three rows of seats either side, facing the engine house
    for (const a of [1.45, 2.3, 3.15]) {
      const bench = (b0: number, b1: number) => cutout(S.red, [[a, 0.16], [a + 0.5, 0.16], [a + 0.66, 0.78], [a + 0.52, 0.8], [a + 0.4, 0.46], [a, 0.5]], (x, z, w) => f(s * x, w, z), b1, b0)
      if (!detail) { prism(S.red, [-1.2, 1.3].map((b) => f(s * a, b, 0.16)).concat([1.3, -1.2].map((b) => f(s * (a + 0.55), b, 0.16))), [-1.2, 1.3].map((b) => f(s * (a + 0.3), b, 0.8)).concat([1.3, -1.2].map((b) => f(s * (a + 0.62), b, 0.8))), 'a'); continue }
      bench(-1.2, 0.03); bench(0.07, 1.3)
      poly(S.dark, [f(s * (a + 0.02), -1.15, 0.51), f(s * (a + 0.38), -1.15, 0.47), f(s * (a + 0.38), 1.25, 0.47), f(s * (a + 0.02), 1.25, 0.51)], [0, 0, 1])
      for (const b of [-1.24, 1.34]) { const h: V3[] = [f(s * a, b, 0.16), f(s * (a + 0.08), b, 0.76), f(s * (a + 0.3), b, 0.92), f(s * (a + 0.62), b, 0.86), f(s * (a + 0.66), b, 0.16)]; h.slice(1).forEach((p, i) => bar(S.white, h[i], p, 0.02, 3)) }
      bar(S.white, f(s * (a + 0.12), -1.24, 0.82), f(s * (a + 0.12), 1.34, 0.82), 0.022, 3)
    }
  }
  // the engine house
  block(S.steel, f, -0.88, 0.88, -1.05, 1.45, 0.16, 1.06, 'a')
  for (const a of [-0.36, 0.36]) poly(S.dark, disc(a, 0.74, 0.17, detail ? 12 : 6).map(([x, z]) => f(x, -1.062, z)), WEST)
  if (detail) {
    for (const a of [-0.36, 0.36]) poly(S.steel, disc(a, 0.74, 0.06, 6).map(([x, z]) => f(x, -1.072, z)), WEST)
    poly(S.dark, [f(-0.02, 1.462, 0.2), f(0.02, 1.462, 0.2), f(0.02, 1.462, 1.0), f(-0.02, 1.462, 1.0)], V)
    for (const a of [-0.45, 0.45]) for (const z of [0.42, 0.8]) poly(S.white, [[-0.13, -0.09], [0.13, -0.09], [0.13, 0.09], [-0.13, 0.09]].map(([x, y]) => f(a + x, 1.462, z + y)), V)
    for (const a of [-0.88, 0.88]) bar(S.white, f(a, -0.95, 1.12), f(a, 1.35, 1.12), 0.025, 3)
  }
  // the engine and its propeller, over the house on four struts
  const Z = 2.2, k = detail ? 16 : 8, eng = (t: number, u: number, w: number) => f(u, t, Z + w)
  spin(detail ? [[-0.95, 0], [-0.9, 0.1], [-0.55, 0.27], [0, 0.36], [0.6, 0.39]] : [[-0.95, 0], [-0.5, 0.28], [0.6, 0.39]], () => S.steel, k, eng)
  spin(detail ? [[0.6, 0.39], [0.62, 0.43], [1.2, 0.42], [1.34, 0.36], [1.34, 0.28]] : [[0.6, 0.43], [1.34, 0.4]], () => S.steel, k, eng)
  poly(S.dark, disc(0, Z, detail ? 0.28 : 0.4, k).map(([x, z]) => f(x, detail ? 1.33 : 1.34, z)), V)
  spin(detail ? [[1.3, 0.15], [1.5, 0.14], [1.7, 0.08], [1.78, 0]] : [[1.34, 0.15], [1.78, 0]], () => S.steel, detail ? 10 : 5, eng)
  for (const [a, b] of [[-1, -0.3], [1, -0.3], [-1, 0.9], [1, 0.9]]) bar(S.steel, f(a * 0.5, b, 1.05), f(a * 0.2, b - 0.1, Z - 0.28), 0.035, detail ? 4 : 3)
  if (detail) for (const s of [-1, 1]) { bar(S.white, f(s * 0.46, -0.45, Z - 0.05), f(s * 0.5, 0.6, Z - 0.05), 0.03, 4, true); for (let i = 0; i < 6; i++) bar(S.white, f(s * 0.34, -0.35 + i * 0.17, Z - 0.05), f(s * 0.47, -0.4 + i * 0.17, Z - 0.05), 0.025, 3) }
  for (const s of [-1, 1]) {                                // two broad wooden blades, stopped aslant
    const d: Pt = [s * Math.cos(deg(48)), -s * Math.sin(deg(48))], b = (r: number, h: number) => [[-h, 0], [h, 0.05], [h, 0.09], [-h, 0.04]].map(([w, y]) => f(d[0] * r - d[1] * w, 1.42 + y, Z + d[1] * r + d[0] * w))
    if (detail) prism(S.wood, b(0.1, 0.06), b(0.45, 0.1), 'ab')
    prism(S.wood, b(detail ? 0.45 : 0.1, 0.1), b(1.08, 0.08), 'a')
  }
  // the tail: a long plane on two struts, with two scalloped fins
  const plan: Pt[] = [[-1.32, -2.42], [1.32, -2.42], [1.32, -1.95], [1.1, -1.62], [-1.1, -1.62], [-1.32, -1.95]]
  prism(S.red, plan.map(([a, b]) => f(a, b, 1.46)), plan.map(([a, b]) => f(a, b, 1.54)))
  for (const s of [-1, 1]) {
    const fin: Pt[] = detail ? [[-2.38, 1.54], [-1.68, 1.54], [-1.78, 1.95], [-1.92, 2.3], [-2.12, 2.4], [-2.4, 2.4], [-2.34, 2.2], [-2.42, 2.0], [-2.34, 1.8]] : [[-2.4, 1.54], [-1.68, 1.54], [-1.92, 2.35], [-2.4, 2.4]]
    cutout(S.red, fin, (b, z, w) => f(s * 0.47 + w, b, z), 0.04, -0.04)
    bar(S.steel, f(s * 0.6, -1.02, 0.5), f(s * 0.6, -2.0, 1.45), 0.04, detail ? 4 : 3); bar(S.steel, f(s * 0.6, -1.02, 1.0), f(s * 0.6, -1.75, 1.45), 0.03, 3)
  }
  // the undercarriage, down to the rails
  block(cart.dark, f, -1.3, 1.3, -0.75, 0.75, -0.42, 0, detail ? '' : 'b')
  for (const a of [-1.2, 1.2]) for (const b of [-1, 1]) block(cart.dark, f, a - 0.3, a + 0.3, b * 1.07 - 0.2, b * 1.07 + 0.2, -0.68 + 0.045 * 1.4, -0.18)
}

// ----------------------------------------------------------- billboard ----
// Traced from "Air Walker (Carowinds) 1", squared up at about 200 px a metre: letters, each an outline and its counters.
const NAME: Pt[][][] = [
  [[[321,17],[331,18],[334,24],[329,31],[320,32],[327,27],[327,22],[322,19],[313,27],[316,33],[306,38],[308,42],[317,41],[320,44],[314,66],[322,64],[333,45],[345,40],[352,45],[350,53],[334,59],[332,64],[342,67],[356,58],[352,66],[337,72],[324,67],[313,72],[307,71],[305,62],[310,49],[306,47],[300,53],[294,68],[286,71],[288,60],[300,37],[299,32],[293,31],[272,67],[266,73],[262,71],[258,64],[266,58],[285,29],[274,26],[257,27],[252,33],[253,38],[257,41],[266,39],[267,42],[261,47],[253,47],[246,40],[246,33],[252,25],[260,20],[275,18],[304,28],[312,20]],[[340,45],[344,45],[345,50],[336,55],[335,51]]],
  [[[250,84],[359,85],[362,89],[362,106],[360,109],[250,108]]],
  [[[446,13],[460,15],[493,135],[461,135],[459,123],[454,117],[430,118],[426,135],[395,135],[393,132],[426,15]],[[441,75],[446,77],[449,87],[447,93],[439,93],[437,90]]],
  [[[577,14],[587,16],[584,28],[587,135],[556,136],[557,40],[554,16]]],
  [[[646,15],[724,16],[732,22],[734,66],[725,77],[734,87],[735,137],[703,136],[706,130],[706,91],[701,87],[679,87],[675,90],[676,137],[645,136]],[[680,38],[705,39],[706,62],[702,65],[678,64],[675,42]]],
  [[[789,17],[821,19],[821,31],[832,69],[836,66],[845,18],[877,19],[887,66],[892,62],[900,18],[932,20],[903,138],[872,138],[872,126],[862,89],[859,90],[855,103],[849,137],[815,137],[816,128]]],
  [[[1003,18],[1034,21],[1065,134],[1064,139],[1035,140],[1032,125],[1027,121],[1004,122],[999,139],[967,137],[979,103],[1000,20]],[[1015,80],[1019,80],[1023,92],[1023,96],[1019,98],[1012,96]]],
  [[[1121,19],[1151,21],[1149,113],[1163,117],[1189,115],[1189,140],[1119,139]]],
  [[[1251,20],[1280,22],[1279,50],[1284,49],[1301,21],[1335,22],[1297,76],[1297,81],[1334,136],[1334,142],[1301,141],[1283,109],[1278,111],[1279,141],[1248,140]]],
  [[[1396,22],[1466,25],[1465,47],[1431,45],[1424,48],[1426,70],[1455,71],[1454,95],[1426,94],[1424,118],[1465,119],[1464,143],[1394,141]]],
  [[[1523,24],[1596,24],[1609,33],[1609,74],[1601,82],[1601,87],[1609,94],[1609,145],[1579,143],[1579,95],[1553,96],[1552,144],[1522,142]],[[1554,47],[1579,47],[1581,70],[1553,71]]],
  [[[1693,95],[1750,95],[1752,117],[1729,120],[1643,119],[1643,96]]],
]
const NAME_LOW: Pt[][][] = [
  [[[250,84],[359,85],[362,106],[250,108]]],
  [[[446,13],[460,15],[493,135],[461,135],[454,117],[430,118],[426,135],[395,135],[426,15]],[[441,75],[447,93],[437,90]]],
  [[[577,14],[587,16],[587,135],[556,136],[554,16]]],
  [[[646,15],[724,16],[732,22],[734,66],[725,77],[734,87],[735,137],[703,136],[701,87],[675,90],[676,137],[645,136]],[[680,38],[705,39],[706,62],[678,64]]],
  [[[789,17],[821,19],[832,69],[845,18],[877,19],[887,66],[900,18],[932,20],[903,138],[872,138],[862,89],[849,137],[815,137]]],
  [[[1003,18],[1034,21],[1064,139],[1035,140],[1027,121],[1004,122],[999,139],[967,137]],[[1015,80],[1023,92],[1019,98],[1012,96]]],
  [[[1121,19],[1151,21],[1149,113],[1189,115],[1189,140],[1119,139]]],
  [[[1251,20],[1280,22],[1279,50],[1301,21],[1335,22],[1297,76],[1334,142],[1301,141],[1283,109],[1279,141],[1248,140]]],
  [[[1396,22],[1466,25],[1465,47],[1424,48],[1426,70],[1455,71],[1454,95],[1426,94],[1424,118],[1465,119],[1464,143],[1394,141]]],
  [[[1523,24],[1596,24],[1609,33],[1609,74],[1601,82],[1609,94],[1609,145],[1579,143],[1579,95],[1553,96],[1552,144],[1522,142]],[[1554,47],[1579,47],[1581,70],[1553,71]]],
  [[[1693,95],[1750,95],[1752,117],[1643,119],[1643,96]]],
]
const TAG: Pt[][][] = [
  [[[508,209],[512,209],[512,217],[503,308],[514,312],[506,319],[497,319],[494,302],[503,213]]],
  [[[536,246],[534,293],[537,300],[546,301],[530,309],[522,297],[529,273],[529,251]]],
  [[[573,187],[576,192],[568,267],[580,264],[588,280],[603,283],[596,289],[585,289],[570,271],[564,297],[556,300],[551,292],[559,271],[566,192]]],
  [[[628,217],[623,253],[626,265],[642,269],[653,263],[636,276],[612,269],[616,238]]],
  [[[247,293],[250,294],[237,312],[238,328],[272,355],[277,376],[271,391],[256,405],[236,412],[221,411],[208,396],[208,384],[219,370],[225,368],[221,390],[232,401],[251,397],[265,381],[262,363],[238,347],[227,332],[230,308]]],
  [[[319,318],[326,319],[332,327],[332,356],[339,359],[328,366],[316,383],[299,386],[290,375],[291,347],[302,327],[311,321],[300,342],[299,372],[306,381],[317,375],[320,365],[312,354],[323,359],[327,342],[326,329]]],
  [[[371,299],[376,301],[366,308],[358,341],[360,357],[371,361],[357,369],[348,357],[339,357],[348,347],[359,310]]],
  [[[391,294],[394,306],[390,344],[402,349],[396,356],[385,358],[378,342],[382,311]]],
  [[[442,278],[446,281],[440,326],[443,331],[454,332],[439,341],[431,334],[430,315],[436,291],[432,283]]],
  [[[523,348],[506,373],[505,386],[512,396],[524,391],[526,395],[519,404],[504,406],[496,398],[495,383],[505,363]]],
  [[[555,345],[542,434],[535,458],[531,459],[518,444],[528,431],[546,363]]],
  [[[569,335],[583,338],[592,349],[592,366],[580,386],[595,396],[600,415],[586,438],[566,444],[556,440],[555,425],[572,434],[585,425],[590,414],[588,397],[580,388],[562,391],[580,380],[585,366],[581,345]]],
  [[[623,362],[626,372],[622,411],[633,418],[620,425],[614,420],[614,400],[617,366]]],
  [[[675,345],[679,347],[672,392],[676,398],[687,398],[679,406],[670,407],[663,398],[663,379],[669,357],[666,349]]],
  [[[719,327],[722,329],[709,344],[704,366],[706,385],[717,388],[711,395],[701,396],[692,391],[699,352],[708,335]]],
  [[[743,275],[735,370],[739,378],[746,380],[731,386],[724,367],[729,350],[728,332],[733,326],[736,279]]],
  [[[437,422],[441,425],[432,430],[424,451],[424,475],[412,475],[419,442]]],
  [[[455,418],[459,418],[459,427],[454,468],[459,473],[466,471],[465,475],[446,475],[442,470],[447,433]]],
]
// The biplane and its wing walker, redrawn over the same picture: [colour, outline], back to front.
const ART: ['navy' | 'white' | 'steel', Pt[]][] = [
  ['navy', [[525, 630], [524, 545], [552, 498], [590, 498], [622, 530], [665, 588]]], ['white', [[552, 612], [546, 552], [568, 514], [595, 520], [636, 588]]],
  ['navy', [[650, 645], [890, 590], [1100, 530], [1240, 500], [1390, 482], [1420, 560], [1400, 670], [1310, 745], [1180, 750], [1050, 800], [900, 765], [740, 705]]],
  ['white', [[745, 668], [880, 622], [1000, 600], [1190, 528], [1196, 600], [900, 668]]], ['white', [[820, 712], [1190, 640], [1192, 672], [860, 738]]], ['white', [[900, 758], [1186, 700], [1184, 726], [1040, 775]]],
  ['navy', [[960, 830], [1060, 775], [1180, 745], [1176, 890], [1150, 890], [1090, 800], [1000, 850]]], ['navy', disc(1335, 815, 56, 12)], ['white', disc(1335, 812, 28, 8)],
  ['white', disc(0, 0, 1, 14).map(([x, y]): Pt => [1364 + x * 62, 602 + y * 90])], ['navy', disc(0, 0, 1, 14).map(([x, y]): Pt => [1374 + x * 47, 600 + y * 72])], ['white', disc(0, 0, 1, 8).map(([x, y]): Pt => [1370 + x * 20, 598 + y * 38])],
  ['navy', [[337, 712], [352, 726], [430, 706], [900, 588], [1300, 398], [1494, 252], [1502, 234], [1470, 230], [1000, 440], [700, 568], [390, 688]]], ['white', [[490, 652], [880, 536], [1400, 284], [1440, 262], [1120, 420], [700, 600]]],
  ['navy', [[862, 248], [900, 257], [965, 248], [975, 218], [990, 211], [1006, 222], [1008, 247], [1080, 242], [1080, 260], [1022, 284], [1018, 325], [1046, 355], [1062, 430], [1040, 437], [1022, 378], [985, 372], [978, 400], [995, 460], [972, 467], [950, 385], [958, 310], [955, 286], [905, 280], [862, 268]]],
]
/** Its struts and the ring the propeller draws. */
const LINES: [Pt, Pt][] = [[[1422, 296], [1358, 484]], [[1322, 350], [1334, 484]], [[1312, 364], [1254, 490]], [[1230, 406], [1230, 500]], [[1145, 448], [1160, 512]], [[1040, 498], [1060, 612]], [[540, 672], [578, 805]], [[620, 656], [648, 822]], [[716, 616], [742, 830]], [[632, 660], [716, 830]]]
const LEFT = 4.95, TOP = 9.7, FACE = 6.35
function billboard(S: Set, detail: boolean) {
  const KX = 10 / 1980, KY = 4.83 / 965
  // seen from the west, right is south
  const f = (x: number, y: number, w: number): V3 => at(LEFT + 0.57 - x * KX, FACE - w, TOP + y * KY)
  const cut = (p: Part, r: Pt[], w1: number, w0?: number) => cutout(p, r.map(([x, y]): Pt => [x, -y]), f, w1, w0)
  const rect = (x0: number, x1: number, y0: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  cut(S.white, rect(0, 1980, 0, 965), 0, -0.28)
  cut(S.sky, rect(14, 1966, 158, 951), 0.015); cut(S.navy, rect(14, 1966, 14, 158), 0.015)
  poly(S.navy, rect(8, 1972, 8, 957).map(([x, y]) => f(x, -y, -0.29)), V)                          // its back
  ART.forEach(([k, r], i) => { if (detail || k === 'navy' || i === 9 || i === 13) cut(S[k], r, 0.022 + i * 0.004) })
  if (detail) {
    const line = (a: Pt, b: Pt, h: number, p: Part, w: number) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: Pt = [(-(b[1] - a[1]) / l) * h, ((b[0] - a[0]) / l) * h]; cut(p, [[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]], w) }
    LINES.forEach(([a, b], i) => line(a, b, 5, i > 5 ? S.white : S.navy, 0.03))
    const ring = (i: number): Pt => { const t = (i / 24) * TAU, x = 118 * Math.cos(t), y = 186 * Math.sin(t); return [1376 + x * 0.995 + y * 0.1, 598 + y * 0.995 - x * 0.1] }
    for (let i = 0; i < 24; i++) line(ring(i), ring(i + 1), 5, S.white, 0.09)
    // the tagline: dark script on a pale edge
    for (const [r] of TAG) cut(S.navy, r, 0.03)
  }
  for (const [r, ...holes] of detail ? NAME : NAME_LOW) { cut(S.white, r, 0.06, detail ? 0.016 : undefined); for (const h of holes) cut(S.navy, h, 0.065) }
  // posts and rails behind, and a cross brace
  const X = [-3.4, 3.4], B = FACE + 0.5
  for (const u of X) block(S.navy, at, u + 0.41, u + 0.75, B - 0.17, B + 0.17, -G, 9.3, 'a')
  for (const z of [5.1, 7.4]) block(S.navy, at, -4.2, 5.3, B - 0.2, B - 0.08, z - 0.08, z + 0.08)
  // goosenecks along its foot, two floodlights on the ride
  for (const u of detail ? [-4.3, 0.55, 5.4] : [-4.3, 5.4]) {
    const c = at(u, FACE - 0.62, TOP - 4.62), d: V3 = [V[0] * 0.55, V[1] * 0.55, 0.83], x = detail ? 0.16 : 0.2
    const ring = (r: number, w: number, m: number) => disc(0, 0, r, m).map(([p, q]) => add(add(c, mul(d, w)), add(mul(U, p), mul([-V[0] * 0.83, -V[1] * 0.83, 0.55], q))))
    if (detail) { prism(S.sky, ring(0.06, -0.16, 8), ring(x + 0.03, 0, 8)); bar(S.sky, at(u, FACE - 0.62, TOP - 4.78), at(u, FACE - 0.05, TOP - 4.86), 0.02, 3) }
    poly(S.neon, ring(x, 0.01, detail ? 8 : 4), d)
  }
  for (const u of [-0.9, 2.0]) {
    const c = at(u, FACE - 0.05, 4.55), d: V3 = [-V[0] * 0.85, -V[1] * 0.85, -0.53], up: V3 = [-V[0] * 0.53, -V[1] * 0.53, 0.85]
    const q = (h: number, k: number, w: number) => [[-h, -k], [h, -k], [h, k], [-h, k]].map(([a, b]) => add(add(c, mul(d, w)), add(mul(U, a), mul(up, b))))
    prism(S.dark, q(0.16, 0.1, -0.12), q(0.24, 0.16, 0)); poly(S.neon, q(0.21, 0.13, 0.012), d)
  }
}

// ------------------------------------------------------ booth and sails ----
function site(S: Set, detail: boolean) {
  block(S.steel, at, -3.28, 3.05, 1.8, 6.1, -G, 0.8, 'a')                                              // the loading platform
  // the control booth: shingles, white boards, a big window to the ride
  const u0 = -1.18, u1 = 1.02, v0 = 7.0, v1 = 10.1, roof = (v: number) => 4.33 - 0.28 * (v - v0)
  prism(S.shingle, [at(u0, v0, -G), at(u1, v0, -G), at(u1, v1, -G), at(u0, v1, -G)], [at(u0, v0, roof(v0)), at(u1, v0, roof(v0)), at(u1, v1, roof(v1)), at(u0, v1, roof(v1))], 'ab')
  const e = 0.14, r = (z: number) => [[u0 - e, v0 - e], [u1 + e, v0 - e], [u1 + e, v1 + e], [u0 - e, v1 + e]].map(([u, v]) => at(u, v, roof(v) + z))
  prism(S.white, r(0), r(0.14))
  const west = (p: Part, a: number, b: number, c: number, d: number, w: number) => poly(p, [at(a, v0 - w, c), at(b, v0 - w, c), at(b, v0 - w, d), at(a, v0 - w, d)], WEST)
  west(S.white, u0, u1, 0.9, roof(v0), 0.015); west(S.shingle, u0 + 0.2, u1 - 0.2, 3.75, 4.12, 0.03); west(S.window, u0 + 0.2, u1 - 0.2, 1.9, 3.6, 0.03)
  for (const [u, s] of [[u1, 1], [u0, -1]]) {
    const side = (p: Part, q: Pt[], w: number) => poly(p, q.map(([v, z]) => at(u + s * w, v, z)), mul(U, s))
    side(S.white, [[v0 + 0.5, 1.7], [v0 + 1.7, 1.7], [v0 + 1.7, 3.3], [v0 + 0.5, 3.3]], 0.015); side(S.window, [[v0 + 0.6, 1.8], [v0 + 1.6, 1.8], [v0 + 1.6, 3.2], [v0 + 0.6, 3.2]], 0.03)
    if (detail) for (const v of [v0 + 0.06, v1 - 0.06]) prism(S.white, [at(u, v - 0.08, -G), at(u, v + 0.08, -G), at(u + s * 0.05, v + 0.08, -G), at(u + s * 0.05, v - 0.08, -G)], [at(u, v - 0.08, roof(v)), at(u, v + 0.08, roof(v)), at(u + s * 0.05, v + 0.08, roof(v)), at(u + s * 0.05, v - 0.08, roof(v))], 'ab')
  }
  // the queue's four sails: middle, turn, size, and its fall across, all from the lidar
  for (const [cu, cv, turn, l, w, sl, sw] of [[6.7, -6.71, 82, 3.88, 3.11, 0, -0.09], [10.78, -2.17, 29, 6.43, 3.21, 0.01, -0.1], [13.38, 2.77, 1, 3.08, 4.23, 0.083, 0], [9.91, 7.49, 56, 3.18, 6.22, 0.095, 0]]) {
    const c = Math.cos(deg(turn)), s = Math.sin(deg(turn)), h = (a: number, b: number) => 3.29 + sl * a + sw * b
    const q: At = (a, b, z) => at(cu + 0.57 + c * a - s * b, cv - 1.85 + s * a + c * b, z), x = l / 2, y = w / 2
    const ring = [[-x, -y], [x, -y], [x, y], [-x, y]], cloth = (z: number, k: number) => ring.map(([a, b]) => q(a * k, b * k, h(a * k, b * k) + z))
    poly(S.tan, cloth(0, 0.98), [0, 0, 1]); poly(S.tan, cloth(-0.03, 0.98), [0, 0, -1])
    ring.forEach(([a, b], i) => {
      const [a2, b2] = ring[(i + 1) % 4]
      bar(S.brown, q(a, b, h(a, b)), q(a2, b2, h(a2, b2)), detail ? 0.07 : 0.09, detail ? 4 : 3)
      // the corner toward the path hangs free of a post
      if (turn !== 82 || i !== 1) bar(S.brown, q(a, b, -G), q(a, b, h(a, b) + 0.3), detail ? 0.08 : 0.09, detail ? 4 : 3, detail)
      if (detail) { const m = q(a * 0.86, b * 0.86, 2.55), k = (r: number, z: number) => disc(0, 0, r, 6).map(([x2, y2]): V3 => [m[0] + x2, m[1] + y2, m[2] + z]); if (i % 2 === 0) { prism(S.dark, k(0.2, 0), k(0.06, 0.16), 'a'); poly(S.neon, k(0.17, 0.005), [0, 0, -1]); bar(S.dark, q(a * 0.86, b * 0.86, 2.7), q(a, b, 2.85), 0.02, 3) } }
    })
  }
}

// ---------------------------------------------------------------- motion ----
const LOOP = 64, SPIN: Run = { start: 6, up: 8, down: 8, end: 54 }, PIVOT = MID - DECK
/** The cart's place on the arc, radians from the bottom, north positive: a pendulum whose swing grows and dies. */
const swings = (() => {
  const from = 4, to = 60, dt = 0.01, high = (t: number) => deg(52) * Math.min(smooth((t - from) / 20), smooth((to - t) / 18)), at = [0]
  for (let t = 0, p = 0; t < LOOP; t += dt) { const a = high(t); if (t > from) p += (dt * Math.sqrt(9.81 / PIVOT)) / (1 + a ** 2 / 16 + (11 * a ** 4) / 3072); at.push(high(t + dt) * Math.sin(p)) }
  return (t: number) => at[Math.min(at.length - 1, Math.round(t / dt))]
})()
function motion(): AnimationSpec {
  const place = (t: number): V3 => at(PIVOT * Math.sin(swings(t)), 0, MID - PIVOT * Math.cos(swings(t))), yaw = (t: number) => turned(SPIN, 8, t)
  const times = keyTimes(LOOP, 0.02, 0.025, [yaw], [(t) => PIVOT * Math.sin(swings(t)), (t) => PIVOT * Math.cos(swings(t))])
  return { name: 'ride', times, channels: [
    { node: 0, path: 'translation', values: times.map(place) },
    { node: 0, path: 'rotation', values: times.map((t) => about(V, swings(t))) },
    { node: 1, path: 'rotation', values: times.map((t) => about([0, 0, 1], yaw(t))) },
  ] }
}

// ---------------------------------------------------------------- output ----
async function write(detail: boolean) {
  const S = newSet(), C = newSet(), cart = detail ? newSet() : C
  track(S, detail); billboard(S, detail); site(S, detail); wing(C, cart, detail)
  // the goosenecks light the billboard from its foot, floodlights and bulbs the ride
  const lit = (k: K, moving: boolean): MaterialSpec => (k === 'neon' || k === 'window' ? M[k] : {
    ...M[k], floodlight: (p, n) => {
      if (moving) return 0.4 - 0.12 * n[2]
      const v = p[0] * V[0] + p[1] * V[1]
      return v > FACE - 0.2 && v < FACE + 0.01 && p[2] - G > 4.6 && n[0] * WEST[0] + n[1] * WEST[1] > 0.9 ? 0.85 - 0.06 * (p[2] - G - 4.8) : Math.abs(v) < 1.6 ? 0.25 : 0
    },
  })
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
  const root = list(S, false), car = list(C, true), under = detail ? list(cart, true) : []
  const nodes: NodeSpec[] = detail
    ? [{ name: 'cart', translation: at(0, 0, DECK), parts: under }, { name: 'wing', parent: 0, translation: [0, 0, 0], parts: car }]
    : [{ name: 'wing', translation: at(0, 0, DECK), parts: car }]
  const glb = writeGlb('The Airwalker', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: TOP + G,
  }, detail ? { nodes, animation: motion() } : { nodes })
  const all = [...root, ...under, ...car], count = all.reduce((s, { part }) => s + part.triangles, 0), by: Record<string, number> = {}
  for (const { part, material } of all) by[material.name] = (by[material.name] ?? 0) + part.triangles
  if (count > (detail ? 14_000 : 3000)) throw new Error(`Over budget: ${count} triangles ${JSON.stringify(by)}`)
  const out = new URL(`../models/carowinds-airwalker${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes`, JSON.stringify(by))
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
