/**
 * Do-Si-Do, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-do-si-do.ts
 * writes models/carowinds-do-si-do.glb and models/carowinds-do-si-do.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * ride's axis. An Arrow HUSS Troika (County Fair, 2017, bought second-hand;
 * it ran as Octopus at Ocean Park, Hong Kong, from 1984): three cranked arms
 * on one pillar, and at the end of each a seven-pointed star with seven
 * two-seat cars slung between its points. Drawn parked for loading, with the
 * arms down, which is how the lidar and the 2023 photos caught it.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024, public domain): the axis;
 *   the three arms (77, 196 and 314.7 degrees, 5.81 m out), their slopes,
 *   widths and tops (5.0 m); the stars, tip by tip (radius 3.4 m, 1.25 m up,
 *   inner corners at 1.75 m, each star's own turn); the cars' place, size and
 *   clearance; the pillar; both queue roofs, the shed and the booth.
 * - Two 2023 photos with their cameras fitted to those roofs and arms (about 4
 *   px): the motors' tops (3.6 m), hubs, the entrance sign's posts, beams and
 *   board (0.3 m), the oval sign, the queue roofs' valances. The ride stands
 *   at another angle in the second one.
 * - OSM (ODbL): the queue roofs (way/893214202, way/893214203), shed
 *   (way/890899147) and booth (way/894101113). NC OneMap orthoimagery: roof
 *   colours and stripes, the round grating under the pillar.
 * - Counts: 3 arms, 7 cars each, 2 seats: 42 riders, as Coasterpedia gives.
 * - The sign's letters are traced from photo 53006097687 and squared up on
 *   its plane.
 *
 * Photos (evidence): Jeremy Thompson, Carowinds, 14 June 2023, CC BY 2.0,
 *   Flickr 53006097687 (from the west, the sign), 53007068635 (from the
 *   south-west) and 53006685116 (a car close up). Stills of Annalisa's Awesome
 *   Adventures' videos, CC BY 3.0: youtube.com/watch?v=abyVuQbaoL4 (night, the
 *   sign), I6DvBazmlAQ (the star from below, the pillar), qYuF347oSp4 (the
 *   cranks and rams).
 *
 * Estimated from photos: the cars' shell, the yokes, tie rods, rams, the
 * pillar's three yellow covers and their turn, valance shapes. On no photo and
 * kept plain: the backs of shed and booth, the low annexe behind the booth,
 * the board's back.
 *
 * Night: strips of bulbs along the arms' edges and on the stars change colour
 * from green to deep blue; they are white by day, so they are `neon` in a pale
 * icy blue that suits both. Every car has four red tail lamps and two
 * headlights, lit. The sign is not lit in any photo.
 *
 * It moves (see "Animation" in STYLE.md), in the close-up model only: a 64 s
 * loop from the loading pose and back. The column turns clockwise and the three
 * stars counter-clockwise, the way the cars face; once they turn, a ram lifts
 * the outer leg of every arm about its elbow by 40 degrees, until it lies level,
 * and the star leans with it. All that is published (Wikipedia, "Troika") and
 * plain in the stills of I6DvBazmlAQ. The ram is a cylinder and a rod that
 * slides in it. Estimated: 7.6 turns a minute for the column, 16 for the stars on
 * their arms, and how far the cars rock between their points, at most 6
 * degrees ("slightly"), toward where gravity and the ride pull them.
 *
 * In the low model the arms are one node on the axis, each star a node on its
 * hub, and each car a node hung between two points, all still. No bare metal: the
 * cars' grab rails shine but are too thin. Left out: fences, gates, the park's
 * lamps, planting, riders.
 */
import { Part, axisAngle, writeGlb, type ChannelSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { P, TAU, add, bar, deg, lathe, mul, poly, prism, setRotations, unit } from './carowinds-windseeker'
import { both, keyTimes, pace, smooth, topRate, turned, type Run } from './ride-motion'

const O = [-13.73, -57.2]                       // the axis in the lidar's park frame; OSM is 0.55 m north of it
const G = 0.5                                   // the pad above y = 0; the map sinks y = 0 by 0.3 m, so the pad lies at its ground
const ARMS = [77, 196, 314.7].map(deg)
const HUB = 5.81                                // axis to star
const TIPS = 7, STEP = TAU / TIPS
const PHASE = [10.3, 3, -2.8].map(deg)          // each star's first point, counter-clockwise from east
const TIP_R = 3.4, IN_R = 1.75, STAR_Z = 1.25
const TOP = 5
/** The elbow each outer leg lifts about, and the ram's two pins, as [radius, height] over the pad. */
const ELBOW: [number, number] = [2.93, 4.72], RAM_LO: [number, number] = [1.95, 2.95], RAM_HI: [number, number] = [3.72, 3.95]

const M = {
  red: finish('ride-red', 0xb0262b),            // arms, stars, hulls
  white: finish('car-white', 0xf1efea),         // bonnets, stripes, strip housings, sign beams
  gold: finish('yoke-gold', 0xd9a83a),          // yokes, pillar covers, collars
  coral: finish('sign-coral', 0xcf5548),        // letters, roof stripes, shed, posts
  yellow: finish('sign-yellow', 0xf0d782),      // sign faces, gingham valances
  blue: finish('drape-blue', 0x2c6fb0),
  timber: finish('booth-timber', 0xc58c45),
  plum: finish('post-plum', 0x6a2f45),
  dark: finish('grate-dark', 0x4c4f52),         // grating, car floors, shed roof
  window: PALETTE.window,
  neon: finish('neon-strip', 0xa9e3f2),
  tail: finish('neon-tail', 0xe2382c),
}
type K = keyof typeof M
type Set = Record<K, Part>
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Set
/** The low model keeps six. */
const LOW: Partial<Record<K, K>> = { yellow: 'gold', timber: 'gold', plum: 'red', dark: 'red', window: 'blue', tail: 'red' }

type Pt = [number, number]
const mix = (a: V3, b: V3, t: number): V3 => add(mul(a, 1 - t), mul(b, t))

// ----------------------------------------------------------------- arms ----
/** Pillar cap, three cranked arms with rams and hubs; authored about the axis at the pad's height. */
function arms(S: Set, detail: boolean, split?: { leg: Set[]; body: Set[]; rod: Set[] }) {
  for (const [i, a] of ARMS.entries()) {
    const L = split?.leg[i] ?? S                  // what lifts about the elbow
    const c = Math.cos(a), s = Math.sin(a)
    const at = ([t, h]: Pt, w: number): V3 => [t * c - w * s, t * s + w * c, h]
    const plate = (p: Part, ring: Pt[], w: number, skip = '') => prism(p, ring.map((q) => at(q, -w)), ring.map((q) => at(q, w)), skip)
    // the two legs, from their measured upper edges
    const inner: Pt[] = [[0.35, 2.15], [2.66, 4.86], [2.92, TOP], [3.2, 4.5], [1.35, 2.15]]
    const outer: Pt[] = [[2.8, 4.97], [3.02, 4.95], [5.45, 2.95], [5.45, 2.45], [5.2, 2.45], [2.72, 4.42]]
    plate(S.red, inner, 0.47)
    plate(L.red, outer, 0.4)
    // light strips along both edges of both faces
    const strip = (p: Pt, q: Pt, w: number, S0 = S) => {
      const d = unit([q[0] - p[0], q[1] - p[1], 0]), n: Pt = [-d[1] * 0.055, d[0] * 0.055]
      for (const e of [1, -1]) {
        const o: V3 = [-s * e, c * e, 0], quad = (k: number, out: number): V3[] => [at([p[0] + n[0] * k, p[1] + n[1] * k], e * (w + out)), at([q[0] + n[0] * k, q[1] + n[1] * k], e * (w + out)), at([q[0] - n[0] * k, q[1] - n[1] * k], e * (w + out)), at([p[0] - n[0] * k, p[1] - n[1] * k], e * (w + out))]
        if (detail) { poly(S0.white, quad(1.25, 0.012), o); poly(S0.neon, quad(0.6, 0.03), o) } else poly(S0.neon, quad(1.3, 0.02), o)
      }
    }
    strip([0.78, 2.52], [2.68, 4.75], 0.47)
    strip([3.14, 4.72], [5.3, 2.95], 0.4, L)
    if (detail) { strip([1.45, 2.42], [3.05, 4.4], 0.47); strip([2.95, 4.35], [5.12, 2.6], 0.4, L) }
    if (detail) {
      // pivot, ram and its lugs
      bar(S.red, at([2.93, 4.72], -0.52), at([2.93, 4.72], 0.52), 0.13, 4, true)
      const lo = RAM_LO, hi = RAM_HI, to = (f: number): Pt => [lo[0] + (hi[0] - lo[0]) * f, lo[1] + (hi[1] - lo[1]) * f]
      bar((split?.body[i] ?? S).red, at(lo, 0), at(to(0.68), 0), 0.11, 4, true)
      bar((split?.rod[i] ?? S).white, at(to(split ? 0.02 : 0.68), 0), at(hi, 0), 0.055, 4)        // most of it inside the cylinder
      plate(S.red, [[1.6, 2.75], [2.05, 2.85], [2.1, 3.15], [1.85, 3.25]], 0.14)
      plate(L.red, [[3.55, 4.0], [3.72, 3.82], [3.95, 3.8]], 0.14)
    }
    // the hub: head, slewing ring, drum, and the motor on top
    const hub = at([HUB, 0], 0), ring = (p: Part, prof: Pt[], k: number) => {
      const q = new Part(); lathe(prof, () => q, k)
      for (let i = 0; i < q.pos.length; i += 3) { p.pos.push(q.pos[i] + hub[0], q.pos[i + 1], q.pos[i + 2] - hub[1]); p.nrm.push(q.nrm[i], q.nrm[i + 1], q.nrm[i + 2]) }
      p.uv.push(...q.uv)
    }
    if (detail) {
      ring(L.red, [[0, 2.42], [0.47, 2.42], [0.47, 2.56], [0.41, 2.6], [0.41, 2.9], [0.25, 2.92], [0.25, 3.08], [0.3, 3.08], [0.3, 3.16], [0.19, 3.18], [0.19, 3.52], [0.15, 3.6], [0, 3.6]], 14)
      plate(L.red, [[5.35, 2.95], [5.75, 2.95], [5.75, 2.45], [5.35, 2.45]], 0.4)
    } else ring(L.red, [[0.45, 2.42], [0.45, 2.9], [0.23, 2.9], [0.2, 3.6], [0, 3.6]], 7)
  }
  // the slewing collar the arms stand on
  lathe(detail ? [[0.86, 1.86], [1, 1.9], [1, 2.02], [0.9, 2.05], [0.9, 2.2], [0, 2.32]] : [[0.95, 1.86], [0.95, 2.2], [0, 2.3]], () => S.red, detail ? 20 : 8)
}

/** The pillar: a red drum in three yellow covers, on its round grating. Stands still. */
function pillar(S: Set, detail: boolean) {
  const z = (h: number) => h + G, k = detail ? 24 : 9
  lathe(detail ? [[1.12, 0], [1.12, z(0.1)], [0.86, z(0.12)], [0.86, z(1.86)]] : [[0.9, 0], [0.9, z(1.9)]], () => S.red, k)
  if (detail) lathe([[2.05, 0], [2.05, z(0.02)], [1.1, z(0.02)]], () => S.dark, 32)
  for (let i = 0; i < 3; i++) {
    const m = ARMS[i] + TAU / 6, n = detail ? 5 : 2, w = deg(84)
    for (let j = 0; j < n; j++) {
      const a = m - w / 2 + (w * j) / n, b = m - w / 2 + (w * (j + 1)) / n, mid = P(1, (a + b) / 2, 0)
      poly(S.gold, [P(1, a, z(0.12)), P(1, b, z(0.12)), P(1, b, z(1.8)), P(1, a, z(1.8))], mid)
      if (detail) poly(S.gold, [P(1, a, z(1.8)), P(1, b, z(1.8)), P(0.85, b, z(1.8)), P(0.85, a, z(1.8))], [0, 0, 1])
    }
    if (detail) for (const e of [-1, 1]) { const a = m + (e * w) / 2; poly(S.gold, [P(0.85, a, z(0.12)), P(1, a, z(0.12)), P(1, a, z(1.8)), P(0.85, a, z(1.8))], mul([-Math.sin(a), Math.cos(a), 0], e)) }
  }
  if (detail) {   // the control cabinet between two covers, the white box in the 2017 video
    const a = ARMS[1], u: V3 = [Math.cos(a), Math.sin(a), 0], v: V3 = [-u[1], u[0], 0], q = (r: number, w: number, h: number): V3 => add(add(mul(u, r), mul(v, w)), [0, 0, z(h)])
    prism(S.white, [q(0.8, -0.3, 0.45), q(1.14, -0.3, 0.45), q(1.14, 0.3, 0.45), q(0.8, 0.3, 0.45)], [q(0.8, -0.3, 1.3), q(1.14, -0.3, 1.3), q(1.14, 0.3, 1.3), q(0.8, 0.3, 1.3)])
  }
}

// ----------------------------------------------------------------- star ----
/** One star, about its hub at the pad's height, its first point toward +x. */
function star(S: Set, detail: boolean) {
  const w = detail ? 0.045 : 0.06, sides = detail ? 4 : 3
  lathe(detail ? [[0, 1.12], [0.46, 1.12], [0.46, 1.32], [0.38, 1.34], [0.38, 2.42]] : [[0, 1.12], [0.41, 1.12], [0.41, 2.42]], () => S.red, detail ? 14 : 7)
  const lit = (a: V3, b: V3) => {
    const d = unit([b[0] - a[0], b[1] - a[1], 0]), n: V3 = [-d[1], d[0], 0], z: V3 = [0, 0, w + 0.012]
    const q = (k: number, h: number): V3[] => [add(add(a, mul(n, k)), [0, 0, h]), add(add(b, mul(n, k)), [0, 0, h]), add(add(b, mul(n, -k)), [0, 0, h]), add(add(a, mul(n, -k)), [0, 0, h])]
    if (detail) poly(S.white, q(0.065, z[2]), [0, 0, 1])
    poly(S.neon, q(detail ? 0.035 : 0.06, z[2] + 0.012), [0, 0, 1])
  }
  for (let i = 0; i < TIPS; i++) {
    const a = i * STEP, tip = P(TIP_R, a, STAR_Z), n0 = P(IN_R, a - STEP / 2, STAR_Z), n1 = P(IN_R, a + STEP / 2, STAR_Z)
    for (const n of [n0, n1]) { bar(S.red, n, tip, w, sides); lit(mix(n, tip, 0.03), mix(n, tip, 0.93)) }
    const foot = P(0.46, a + STEP / 2, STAR_Z)
    if (detail) { bar(S.red, foot, n1, w, 4); lit(mix(foot, n1, 0.05), mix(foot, n1, 0.97)) }
    bar(S.red, P(0.37, a, 2.36), add(tip, [0, 0, 0.05]), detail ? 0.032 : 0.04, 3)
    if (detail) {   // the bracket the yokes turn in
      const u = P(1, a, 0), v: V3 = [-u[1], u[0], 0], q = (r: number, k: number, z: number): V3 => add(add(mul(u, TIP_R + r), mul(v, k)), [0, 0, STAR_Z + z])
      prism(S.gold, [q(-0.1, -0.13, -0.12), q(0.1, -0.13, -0.12), q(0.1, 0.13, -0.12), q(-0.1, 0.13, -0.12)], [q(-0.1, -0.13, 0.07), q(0.1, -0.13, 0.07), q(0.1, 0.13, 0.07), q(-0.1, 0.13, 0.07)])
    }
  }
  if (detail) {   // the red switch box on the drum
    prism(S.red, [[0.3, -0.2, 1.5], [0.5, -0.2, 1.5], [0.5, 0.2, 1.5], [0.3, 0.2, 1.5]], [[0.3, -0.2, 2.2], [0.5, -0.2, 2.2], [0.5, 0.2, 2.2], [0.3, 0.2, 2.2]])
  }
}

// ------------------------------------------------------------------ car ----
const CHORD = TIP_R * Math.cos(STEP / 2), HALF = TIP_R * Math.sin(STEP / 2)
/**
 * A car, hung from the line between two points of the star: x out from the
 * hub, y the way it travels (counter-clockwise, nose first), z from that line.
 */
function car(S: Set, detail: boolean) {
  const X = 0.1, z = (h: number) => h - STAR_Z
  // stations: y, half width, keel, sill (the shell's upper edge)
  const st = detail
    ? [[-0.9, 0.36, 0.56, 0.93], [-0.74, 0.5, 0.38, 1], [-0.4, 0.56, 0.24, 0.96], [0.02, 0.57, 0.22, 0.82], [0.34, 0.55, 0.24, 0.98], [0.66, 0.43, 0.34, 0.86], [0.95, 0.2, 0.5, 0.62]]
    : [[-0.88, 0.45, 0.46, 0.98], [0.3, 0.57, 0.22, 0.94], [0.95, 0.22, 0.48, 0.62]]
  // the hull's bands from the keel up: red, white line, red sweeping up to the tail, white side
  const cut = detail ? [0, 0.28, 0.4, 0.55, 1] : [0, 0.5, 1], tone: K[] = detail ? ['red', 'white', 'red', 'white'] : ['red', 'white']
  const sweep = [0.8, 0.84, 0.8, 0.72, 0.6, 0.55, 0.55], top = (i: number, b: number) => (detail && b === 3 ? sweep[i] : cut[b])
  const p = (i: number, f: number, e: number): V3 => { const [y, w, k, s] = st[i]; return [X + e * w * (0.72 + 0.28 * Math.min(1, f / 0.4)), y, z(k + (s - k) * f)] }
  for (let i = 0; i < st.length - 1; i++) {
    for (const e of [1, -1]) for (let b = 0; b < tone.length; b++) poly(S[tone[b]], [p(i, top(i, b), e), p(i + 1, top(i + 1, b), e), p(i + 1, top(i + 1, b + 1), e), p(i, top(i, b + 1), e)], [e, 0, 0])
    poly(S.red, [p(i, 0, -1), p(i + 1, 0, -1), p(i + 1, 0, 1), p(i, 0, 1)], [0, 0, -1])
  }
  const n = st.length - 1
  for (let b = 0; b < tone.length; b++) {
    poly(S[tone[b]], [p(n, cut[b], 1), p(n, cut[b], -1), p(n, cut[b + 1], -1), p(n, cut[b + 1], 1)], [0, 1, 0])
    poly(b === 1 && detail ? S.white : S.red, [p(0, cut[b], 1), p(0, cut[b], -1), p(0, cut[b + 1], -1), p(0, cut[b + 1], 1)], [0, -1, 0])
  }
  const lift = (q: V3, h: number): V3 => [q[0], q[1], q[2] + h]
  if (!detail) {
    poly(S.red, [p(0, 1, -1), p(0, 1, 1), p(1, 1, 1), p(1, 1, -1)], [0, 0, 1])
    poly(S.white, [p(1, 1, -1), p(1, 1, 1), p(2, 1, 1), p(2, 1, -1)], [0, 0.3, 1])
    for (const e of [1, -1]) bar(S.gold, [0, e * HALF, 0], [X, e * 0.78, z(0.42)], 0.05, 3)
    return
  }
  // bonnet, rising to a cowl; padded rear deck; the cockpit between them
  const cowl = [-1, 1].map((e): V3 => [X + e * 0.4, 0.3, z(1.05)])
  poly(S.white, [cowl[0], cowl[1], lift(p(5, 1, 1), 0), lift(p(5, 1, -1), 0)], [0, 0.5, 1])
  poly(S.white, [p(5, 1, -1), p(5, 1, 1), p(6, 1, 1), p(6, 1, -1)], [0, 0.5, 1])
  for (const [e, i] of [[-1, 0], [1, 1]]) { poly(S.white, [cowl[i], p(4, 1, e), p(5, 1, e)], [e, 0, 1]) }
  poly(S.dark, [p(4, 1, -1), p(4, 1, 1), cowl[1], cowl[0]], [0, -1, 0])
  poly(S.white, [p(0, 1, -1), p(0, 1, 1), p(1, 1, 1), p(1, 1, -1)], [0, -0.3, 1])
  const back = [-1, 1].map((e): V3 => [X + e * 0.44, -0.5, z(1.02)])
  poly(S.red, [p(1, 1, -1), p(1, 1, 1), back[1], back[0]], [0, 0, 1])
  const f = 0.42, floor: V3[] = [[X - 0.46, -0.42, z(f)], [X + 0.46, -0.42, z(f)], [X + 0.46, 0.34, z(f)], [X - 0.46, 0.34, z(f)]]
  poly(S.dark, floor, [0, 0, 1])
  poly(S.red, [floor[0], floor[1], back[1], back[0]], [0, 1, 0])
  poly(S.dark, [floor[2], floor[3], p(4, 1, -1), p(4, 1, 1)], [0, -1, 0])
  for (const e of [1, -1]) {
    const lo0: V3 = [X + e * 0.46, -0.42, z(f)], lo1: V3 = [X + e * 0.46, 0.34, z(f)]
    poly(S.red, [lo0, lo1, p(4, 1, e), p(3, 1, e), p(2, 1, e)], [-e, 0, 0])
    poly(S.red, [p(1, 1, e), p(2, 1, e), back[e > 0 ? 1 : 0]], [0, 0, 1])
  }
  poly(S.red, [[X - 0.44, -0.42, z(0.68)], [X + 0.44, -0.42, z(0.68)], [X + 0.44, -0.08, z(0.68)], [X - 0.44, -0.08, z(0.68)]], [0, 0, 1])   // the bench
  poly(S.red, [[X - 0.44, -0.08, z(0.68)], [X + 0.44, -0.08, z(0.68)], [X + 0.44, -0.08, z(f)], [X - 0.44, -0.08, z(f)]], [0, 1, 0])
  bar(S.white, [X - 0.4, 0.12, z(1.02)], [X + 0.4, 0.12, z(1.02)], 0.022, 3)   // lap rail
  // four round tail lamps in black rims, two headlights
  const disc = (part: Part, c: V3, r: number, out: V3, k: number) => { const u = unit([out[1], -out[0], 0]), v = unit([-out[2] * out[0], -out[2] * out[1], out[0] ** 2 + out[1] ** 2]); poly(part, Array.from({ length: k }, (_, j) => add(c, add(mul(u, r * Math.cos((j / k) * TAU)), mul(v, r * Math.sin((j / k) * TAU))))), out) }
  for (const [x, h] of [[-0.24, 0.74], [-0.09, 0.81], [0.09, 0.81], [0.24, 0.74]] as Pt[]) { disc(S.dark, [X + x, -0.912, z(h)], 0.082, [0, -1, 0], 7); disc(S.tail, [X + x, -0.925, z(h)], 0.06, [0, -1, 0], 6) }
  for (const e of [-1, 1]) disc(S.neon, [X + e * 0.335, 0.83, z(0.73)], 0.06, unit([e * 0.65, 0.75, 0.25]), 6)
  // the yoke: from both points down to the ends of the hull and round under it
  const path: V3[] = [[0, -HALF, 0], [X, -1, z(0.66)], [X, -0.84, z(0.34)], [X, -0.42, z(0.19)], [X, 0.42, z(0.19)], [X, 0.9, z(0.36)], [X, 1.03, z(0.6)], [0, HALF, 0]]
  for (let i = 0; i < path.length - 1; i++) bar(S.gold, path[i], path[i + 1], 0.045, i === 0 || i === path.length - 2 ? 4 : 3)
}

// ---------------------------------------------------------------- signs ----
/** Outer and inner edge of a letter as matching points, traced in photo pixels (x8). */
const D1: [Pt, Pt][] = [[[345, 255], [545, 335]], [[640, 300], [640, 340]], [[745, 325], [672, 352]], [[800, 380], [684, 375]], [[805, 455], [685, 440]], [[778, 512], [672, 470]], [[715, 538], [655, 480]], [[435, 520], [548, 477]], [[415, 500], [543, 470]], [[403, 320], [540, 340]], [[338, 305], [540, 337]], [[326, 280], [541, 335]]]
const O1: [Pt, Pt][] = [[[815, 410], [922, 420]], [[850, 355], [928, 402]], [[900, 345], [945, 400]], [[1075, 365], [1045, 408]], [[1140, 390], [1065, 415]], [[1168, 450], [1070, 440]], [[1165, 525], [1068, 510]], [[1135, 575], [1060, 528]], [[1080, 585], [1040, 530]], [[930, 575], [945, 520]], [[860, 545], [930, 512]], [[815, 480], [922, 490]]]
const D2: [Pt, Pt][] = [[[355, 848], [552, 905]], [[670, 855], [650, 905]], [[760, 872], [680, 915]], [[815, 930], [697, 940]], [[820, 1010], [697, 1010]], [[790, 1075], [685, 1040]], [[725, 1110], [665, 1055]], [[450, 1110], [562, 1055]], [[430, 1095], [555, 1045]], [[415, 905], [550, 915]], [[355, 893], [550, 910]], [[342, 870], [551, 906]]]
const O2: [Pt, Pt][] = [[[825, 950], [937, 935]], [[860, 885], [945, 918]], [[930, 865], [960, 915]], [[1095, 870], [1055, 918]], [[1160, 895], [1075, 925]], [[1190, 955], [1083, 950]], [[1185, 1040], [1080, 1020]], [[1150, 1085], [1070, 1040]], [[1085, 1095], [1050, 1042]], [[940, 1090], [960, 1037]], [[865, 1060], [945, 1028]], [[825, 1010], [937, 1010]]]
const SS: [Pt, Pt][] = [[[892, 676], [772, 674]], [[874, 622], [752, 652]], [[802, 593], [738, 644]], [[663, 585], [690, 642]], [[582, 602], [664, 650]], [[543, 652], [662, 668]], [[550, 700], [680, 682]], [[605, 730], [780, 684]], [[738, 728], [858, 698]], [[762, 742], [893, 745]], [[756, 758], [880, 802]], [[700, 766], [818, 829]], [[672, 760], [636, 823]], [[658, 748], [565, 792]], [[655, 734], [537, 728]]]
const BLOCKS: Pt[][] = [[[893, 606], [1024, 613], [1021, 833], [902, 826]], [[272, 645], [490, 650], [485, 712], [283, 718]], [[1055, 692], [1236, 697], [1230, 770], [1065, 752]]]
const BOARD: Pt[] = [[88, 150], [110, 95], [165, 75], [1280, 288], [1330, 315], [1343, 365], [1252, 1120], [1235, 1165], [1185, 1190], [370, 1275], [310, 1255], [275, 1205]]
/** Photo pixels to metres on the board's plane: along it from the right-hand post, and up from the pad. */
function trace([X, Y]: Pt): Pt {
  const x = X / 1000, y = Y / 1000, k = 1 - 0.14062 * x + 0.0167 * y
  const u = (1.38783 * x + 0.06782 * y - 2.2705) / k, h = (-0.2405 * x - 1.08404 * y + 3.83611) / k
  return [u, h - 0.115 * (u + 1.3)]             // the camera's last 6 degrees of roll, taken out so that the rows are level
}
/** The word, on any plane: `at(u, h, w)` takes board metres. */
function word(S: Set, at: (u: number, h: number, w: number) => V3, out: V3, outline: boolean) {
  const grow = (a: Pt, b: Pt, d: number): Pt => { const l = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; return [a[0] + ((a[0] - b[0]) / l) * d, a[1] + ((a[1] - b[1]) / l) * d] }
  for (const [L, closed] of [[D1, true], [O1, true], [D2, true], [O2, true], [SS, false]] as [[Pt, Pt][], boolean][]) {
    const E = L.map(([a, b]): [Pt, Pt] => [trace(a), trace(b)])
    for (let i = 0; i < E.length - (closed ? 0 : 1); i++) {
      const [a, b] = E[i], [c, d] = E[(i + 1) % E.length]
      const face = (p: Part, g: number, w: number) => { const q = [grow(a, b, g), grow(c, d, g), grow(d, c, g), grow(b, a, g)].map(([u, h]) => at(u, h, w)); poly(p, [q[0], q[1], q[2]], out); poly(p, [q[0], q[2], q[3]], out) }
      if (outline) face(S.white, closed ? 0.006 : 0, 0.05)
      face(S.coral, outline ? (closed ? -0.02 : -0.014) : 0, outline ? 0.065 : 0.05)
    }
  }
  for (const B of BLOCKS) {
    const q = B.map(trace), c: Pt = [q.reduce((s, p) => s + p[0], 0) / 4, q.reduce((s, p) => s + p[1], 0) / 4]
    if (outline) poly(S.white, q.map((p) => at(p[0], p[1], 0.05)), out)
    poly(S.coral, q.map(([u, h]) => at(u - Math.sign(u - c[0]) * (outline ? 0.022 : 0), h - Math.sign(h - c[1]) * (outline ? 0.022 : 0), outline ? 0.065 : 0.05)), out)
  }
}

function signs(S: Set, detail: boolean) {
  // the entrance: two posts, two beams, the board between them, facing the midway to the south-west
  const R: Pt = [-24.3 - O[0], -51 - O[1]], T: Pt = [2.1 / 2.419, -1.2 / 2.419], N: V3 = [T[1], -T[0], 0]
  const at = (u: number, h: number, w: number): V3 => [R[0] + T[0] * u + N[0] * w, R[1] + T[1] * u + N[1] * w, h + G]
  const block = (p: Part, u: number, r: number, h0: number, h1: number, skip = '') => prism(p, [at(u - r, h0, -r), at(u + r, h0, -r), at(u + r, h0, r), at(u - r, h0, r)], [at(u - r, h1, -r), at(u + r, h1, -r), at(u + r, h1, r), at(u - r, h1, r)], skip)
  for (const u of [0, -2.42]) {
    block(S.plum, u, 0.1, -G, 2.72, 'ab')
    if (detail) block(S.red, u, 0.14, 1.27, 1.33)
    block(S.white, u, 0.1, 2.72, 3.85, 'ab')
    for (const h of [2.72, 3.42]) { block(S.gold, u, 0.115, h, h + 0.17, detail ? 'ab' : ''); if (detail) for (const d of [-0.05, 0.17]) block(S.red, u, 0.15, h + d, h + d + 0.05) }
    block(S.red, u, 0.15, 3.8, 3.93)
    if (detail) bar(S.white, at(u, 3.93, 0), at(u, 4.68, 0), 0.018, 3)
    for (const e of [1, -1]) { const q = (a: number, h: number) => at(u - a, h, 0.01 * e); poly(S.red, [q(0, 4.62), q(0, 4.28), q(0.3, 4.42), q(0.66, 4.5), q(0.3, 4.58)], mul(N, e)) }
  }
  for (const h of [2.8, 3.55]) prism(S.white, [at(-2.32, h, -0.04), at(-0.1, h, -0.04), at(-0.1, h, 0.04), at(-2.32, h, 0.04)], [at(-2.32, h + 0.1, -0.04), at(-0.1, h + 0.1, -0.04), at(-0.1, h + 0.1, 0.04), at(-2.32, h + 0.1, 0.04)])
  if (detail) for (const u of [-2.22, -0.25]) bar(S.white, at(u, 2.9, 0), at(u, 3.55, 0), 0.02, 3)
  const rim = BOARD.map(trace), c: Pt = [rim.reduce((s, p) => s + p[0], 0) / 12, rim.reduce((s, p) => s + p[1], 0) / 12]
  prism(S.coral, rim.map(([u, h]) => at(u, h, 0.05)), rim.map(([u, h]) => at(u, h, 0.13)))
  poly(S.yellow, rim.map(([u, h]) => at(c[0] + (u - c[0]) * 0.94, c[1] + (h - c[1]) * 0.94, 0.14)), N)
  word(S, (u, h, w) => at(u, h, w + 0.1), N, detail)
  if (detail) {   // the dance steps painted round the word
    const sole = (X: number, Y: number, r: number, a: number) => { const [u, h] = trace([X, Y]), p = (x: number, y: number) => at(u + x * Math.cos(a) - y * Math.sin(a), h + x * Math.sin(a) + y * Math.cos(a), 0.145); poly(S.gold, [p(-r * 0.4, -r * 0.7), p(r * 0.35, -r * 0.7), p(r * 0.5, r * 0.3), p(r * 0.25, r), p(-r * 0.25, r), p(-r * 0.5, r * 0.3)], N) }
    for (const [X, Y, a] of [[300, 285, 0.05], [975, 300, 0], [1130, 320, 0], [355, 990, 0], [1175, 1010, 3.1], [545, 1130, 3.1]]) sole(X, Y, 0.11, a)
  }
  // the oval sign and its rules board, by the fence; it faces the same way as photo 1's camera
  const Q: Pt = [-22.7 - O[0], -51.9 - O[1]], n: V3 = unit([-0.97, -0.24, 0]), t: V3 = [-n[1], n[0], 0]
  const ov = (u: number, h: number, w: number): V3 => [Q[0] + t[0] * u + n[0] * w, Q[1] + t[1] * u + n[1] * w, h + G]
  const k = detail ? 16 : 8
  bar(S.plum, ov(0, -G, 0), ov(0, 2.4, 0), 0.05, 4)
  const oval = (rx: number, ry: number, w: number) => Array.from({ length: k }, (_, i) => ov(rx * Math.cos((i / k) * TAU), 2.32 + ry * Math.sin((i / k) * TAU), w))
  prism(S.coral, oval(0.3, 0.44, 0.05), oval(0.3, 0.44, 0.1))
  poly(S.yellow, oval(0.22, 0.35, 0.11), n)
  for (const w of [1, -1]) poly(S.white, [ov(-0.23, 1.93, 0.075 + 0.02 * w), ov(0.23, 1.93, 0.075 + 0.02 * w), ov(0.23, 0.62, 0.075 + 0.02 * w), ov(-0.23, 0.62, 0.075 + 0.02 * w)], mul(n, w))
  if (detail) {
    for (const e of [-1, 1]) poly(S.coral, [ov(e * 0.23, 0.62, 0.1), ov(0, 0.62, 0.1), ov(e * 0.23, 0.42, 0.1)], n)
    poly(S.coral, [ov(-0.21, 0.98, 0.1), ov(0.21, 0.98, 0.1), ov(0.21, 0.9, 0.1), ov(-0.21, 0.9, 0.1)], n)
    poly(S.blue, [ov(-0.15, 1.84, 0.1), ov(0.15, 1.84, 0.1), ov(0.15, 1.72, 0.1), ov(-0.15, 1.72, 0.1)], n)
    word({ ...S, white: S.coral } as Set, (u, h, w) => ov((u + 1.29) * 0.31, 2.32 + (h - 3.17) * 0.44, 0.075 + w), n, false)
  }
}

// ------------------------------------------------- queue roofs and huts ----
function site(S: Set, detail: boolean) {
  const at = ([x, y]: Pt, h: number): V3 => [x - O[0], y - O[1], h + G]
  /** A roof bay from its edge on the ride's side (a, b) to the edge behind (d, c). */
  const bay = (a: V3, b: V3, c: V3, d: V3, n: number) => {
    poly(S.white, [a, b, c, d], [0, 0, 1])
    poly(S.coral, [a, b, c, d].map((p) => add(p, [0, 0, -0.1])), [0, 0, -1])
    for (let j = 0; j < n; j++) { const q = (u: number, v: number) => add(mix(mix(a, b, u), mix(d, c, u), v), [0, 0, 0.02]); poly(S.coral, [q((j + 0.25) / n, 0), q((j + 0.75) / n, 0), q((j + 0.75) / n, 1), q((j + 0.25) / n, 1)], [0, 0, 1]) }
  }
  /** The valance: gingham cut in an arch, under a blue swag tied up at both ends. */
  const valance = (a: V3, b: V3, away: V3) => {
    const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]), nn: V3 = [d[1] / l, -d[0] / l, 0], N = nn[0] * (a[0] - away[0]) + nn[1] * (a[1] - away[1]) > 0 ? nn : mul(nn, -1), n = detail ? 8 : 3
    const q = (u: number, h: number, w: number): V3 => add([a[0] + d[0] * u, a[1] + d[1] * u, h + G], mul(N, w)), arch = (u: number) => 1 - (2 * u - 1) ** 2
    for (let j = 0; j < n; j++) {
      const u = j / n, v = (j + 1) / n, top = (x: number) => 3.27 - 0.1 * arch(x), swag = (x: number) => 3.08 - 0.38 * arch(x), foot = (x: number) => 2.2 + 0.18 * arch(x)
      for (const e of [1, -1]) poly(S.yellow, [q(u, foot(u), 0.05), q(v, foot(v), 0.05), q(v, top(v), 0.05), q(u, top(u), 0.05)], mul(N, e))
      poly(S.blue, [q(u, swag(u), 0.11), q(v, swag(v), 0.11), q(v, top(v), 0.08), q(u, top(u), 0.08)], N)
      if (detail) poly(S.blue, [q(u, swag(u), 0.11), q(v, swag(v), 0.11), q(v, swag(v), 0.05), q(u, swag(u), 0.05)], [0, 0, -1])
    }
    if (detail) for (const u of [0, 1]) bar(S.blue, q(u, 2.05, 0.1), q(u, 3.42, 0.1), 0.055, 4, true)
  }
  const post = (p: V3, h = p[2]) => bar(S.coral, [p[0], p[1], 0], [p[0], p[1], h - 0.1], 0.07, detail ? 4 : 3)
  // the entrance roof, north
  const a = at([-16.91, -46.49], 2.98), b = at([-13.03, -46.07], 2.97), c = at([-12.99, -42.22], 2.5), d = at([-18.04, -42.9], 2.55)
  bay(a, b, c, d, detail ? 7 : 4)
  const mid1 = mul([a, b, c, d].reduce(add, [0, 0, 0] as V3), 0.25)
  valance(a, b, mid1); valance(a, d, mid1)
  for (const p of [a, b, c, d]) post(mix(p, mid1, 0.04))
  // the exit roof, north-east, in two bays
  const f = [at([-9.09, -47.59], 3), at([-6.95, -48.64], 2.9), at([-4.57, -51.9], 3)], r = [at([-8.09, -43.93], 2.5), at([-4.24, -45.89], 2.31), at([-1.06, -50.59], 2.49)]
  bay(f[0], f[1], r[1], r[0], detail ? 5 : 3)
  bay(f[1], f[2], r[2], r[1], detail ? 7 : 4)
  const mid2 = mul([...f, ...r].reduce(add, [0, 0, 0] as V3), 1 / 6)
  valance(f[0], f[1], mid2); valance(f[1], f[2], mid2)
  for (const p of [...f, ...r]) post(mix(p, mid2, 0.03))
  // its open ends are framed in red
  if (detail) for (const [p, q] of [[f[0], r[0]], [f[2], r[2]]]) { bar(S.coral, add(p, [0, 0, 0.1]), add(q, [0, 0, 0.02]), 0.07, 4, true); bar(S.coral, add(p, [0, 0, -0.55]), add(q, [0, 0, -0.12]), 0.05, 4, true) }

  // the shed between them: red boards, timber trim, a flat brown roof falling to the back
  const plan: Pt[] = [[-12.6, -42.16], [-11.54, -39.04], [-5.36, -41.68], [-6.66, -44.7], [-8.09, -43.93]]
  const eave = plan.map((p) => at(p, 3.076 - 0.094 * (p[0] + 10.97) - 0.234 * (p[1] + 42.85))), m = mul(eave.reduce(add, [0, 0, 0] as V3), 1 / eave.length)
  const wall = eave.map((p): V3 => [m[0] + (p[0] - m[0]) * 0.93, m[1] + (p[1] - m[1]) * 0.93, p[2] - 0.14])
  prism(S.coral, wall.map(([x, y]): V3 => [x, y, 0]), wall, 'ab')
  prism(S.timber, eave.map((p) => add(p, [0, 0, -0.16])), eave.map((p) => add(p, [0, 0, -0.02])))
  poly(detail ? S.dark : S.coral, eave.map((p) => m[2] ? mix(p, m, 0.02) : p), [0, 0, 1])
  if (detail) for (const p of wall) bar(S.timber, [p[0], p[1], 0], p, 0.1, 4)

  // the operator's booth: timber and windows, a shed roof falling to the east
  const top = [[-1.8, -53.63], [-1.38, -55.83], [1.37, -55.31], [1.16, -53.07]].map((p, i) => at(p as Pt, i < 2 ? 3.52 : 2.78)), k = mul(top.reduce(add, [0, 0, 0] as V3), 0.25)
  const body = top.map((p): V3 => [k[0] + (p[0] - k[0]) * 0.86, k[1] + (p[1] - k[1]) * 0.86, p[2] - 0.12])
  prism(S.timber, body.map(([x, y]): V3 => [x, y, 0]), body, 'ab')
  prism(S.timber, top.map((p) => add(p, [0, 0, -0.14])), top)
  for (const [i, j, h1] of [[0, 1, 2.85], [1, 2, 2.45], [3, 0, 2.45]]) {
    const p = body[i], q = body[j], n0: V3 = unit([q[1] - p[1], p[0] - q[0], 0]), n = n0[0] * (p[0] - k[0]) + n0[1] * (p[1] - k[1]) > 0 ? n0 : mul(n0, -1)
    const g = (u: number, h: number, w: number): V3 => add([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, h + G], mul(n, w)), pane = (s: Part, e: number, w: number) => poly(s, [g(0.17 - e, 1.15 - e, w), g(0.83 + e, 1.15 - e, w), g(0.83 + e, h1 + e, w), g(0.17 - e, h1 + e, w)], n)
    if (detail) { pane(S.white, 0.045, 0.015); poly(S.white, [g(0.17, (1.15 + h1) / 2 - 0.03, 0.045), g(0.83, (1.15 + h1) / 2 - 0.03, 0.045), g(0.83, (1.15 + h1) / 2 + 0.03, 0.045), g(0.17, (1.15 + h1) / 2 + 0.03, 0.045)], n) }
    pane(S.window, 0, 0.03)
  }
  // and the low annexe behind it, seen from above only
  const an = [[1.1, -53.09], [1.32, -55.32], [2.84, -55.03], [2.42, -52.83]].map((p, i) => at(p as Pt, i < 2 ? 2.12 : 1.88))
  prism(S.timber, an.map(([x, y]): V3 => [x, y, 0]), an.map((p) => add(p, [0, 0, -0.08])), 'ab')
  prism(S.white, an.map((p) => add(p, [0, 0, -0.08])), an)
}

// --------------------------------------------------------------- motion ----
const LOOP = 64, RISE = deg(40), ROCK = deg(6)
const COLUMN: Run = { start: 4, up: 9, down: 10, end: 61 }, COLUMNS = -6        // clockwise
const STARS: Run = { start: 6, up: 8, down: 9, end: 60 }, STAR_TURNS = 12       // on their arms, counter-clockwise
const column = (t: number) => turned(COLUMN, COLUMNS, t), starred = (t: number) => turned(STARS, STAR_TURNS, t)
const rise = (t: number) => RISE * Math.min(smooth((t - 12.5) / 7), smooth((56.5 - t) / 7))   // timed so that no car passes a roof or the oval sign at their height
/** The ram at a lift of `up`: its angle from where it rests, and how far its rod is out. */
function ram(up: number) {
  const c = Math.cos(up), s = Math.sin(up), x = RAM_HI[0] - ELBOW[0], y = RAM_HI[1] - ELBOW[1]
  const at = (u: number, v: number): Pt => [ELBOW[0] + u - RAM_LO[0], ELBOW[1] + v - RAM_LO[1]], a = at(x, y), b = at(x * c - y * s, x * s + y * c)
  return { turn: Math.atan2(b[1], b[0]) - Math.atan2(a[1], a[0]), out: Math.hypot(...b) - Math.hypot(...a) }
}
/**
 * How far a car, at angle `a` on its star, rocks out about the line it hangs
 * from: toward plumb in what the riders feel (gravity, the column's turn, the
 * star's), held to ROCK by its yoke.
 */
const rock = (arm: number, a: number) => (t: number) => {
  const up = rise(t), b = a + PHASE[arm] - ARMS[arm] + starred(t), w = topRate(COLUMN, COLUMNS) * pace(COLUMN, t), v = topRate(STARS, STAR_TURNS) * pace(STARS, t)
  const r = ELBOW[0] + (HUB - ELBOW[0]) * Math.cos(up) + (ELBOW[1] - STAR_Z) * Math.sin(up) + CHORD * Math.cos(b) * Math.cos(up)
  const flat = w * w * r, x = flat * Math.cos(up) - 9.81 * Math.sin(up), down = flat * Math.sin(up) + 9.81 * Math.cos(up)     // in the star's own plane, and square to it
  return ROCK * Math.tanh(Math.atan2(x * Math.cos(b) + v * v * CHORD, down) / ROCK / 2)
}

// ---------------------------------------------------------------- output ----
async function write(detail: boolean) {
  const S = newSet(), A = newSet(), T = newSet(), C = newSet()
  pillar(S, detail)
  signs(S, detail)
  site(S, detail)
  const three = () => ARMS.map(newSet), split = detail ? { leg: three(), body: three(), rod: three() } : undefined
  arms(A, detail, split)
  star(T, detail)
  car(C, detail)
  const list = (s: Set) => {
    if (detail) return (Object.keys(M) as K[]).filter((k) => s[k].triangles).map((k) => ({ part: s[k], material: M[k] }))
    const out = new Map<K, Part>()
    for (const k of Object.keys(M) as K[]) if (s[k].triangles) {
      const to = LOW[k] ?? k, p = out.get(to) ?? new Part()
      p.pos.push(...s[k].pos); p.nrm.push(...s[k].nrm)
      out.set(to, p)
    }
    return [...out].map(([k, part]) => ({ part, material: M[k] }))
  }
  // Node 0 is the three arms, on the axis at the pad; the stars turn on their ends, and the cars hang from the stars.
  const nodes: NodeSpec[] = [{ name: 'arms', translation: [0, 0, G], parts: list(A) }], rotations = new Map<string, Quat>()
  const starParts = list(T), carParts = list(C)
  const times = keyTimes(LOOP, 0.1, 0.012, [column, starred], [rise, rock(0, 0.5 * STEP), rock(1, 2.5 * STEP), rock(2, 4.5 * STEP)])
  const channels: ChannelSpec[] = [{ node: 0, path: 'rotation', values: times.map((t) => axisAngle([0, 0, 1], column(t))) }]
  /** A part of an arm, moved to stand about its own pivot. */
  const about = (s: Set, c: V3) => { for (const p of Object.values(s)) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= c[0]; p.pos[i + 1] -= c[2]; p.pos[i + 2] += c[1] } return list(s) }
  ARMS.forEach((a, i) => {
    if (split) {   // close up: the lifting leg, which carries the star, and the two halves of its ram
      const axis: V3 = [Math.sin(a), -Math.cos(a), 0], elbow = P(ELBOW[0], a, ELBOW[1]), lo = P(RAM_LO[0], a, RAM_LO[1]), hi = P(RAM_HI[0], a, RAM_HI[1]), way = unit([hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]]), n = nodes.length
      nodes.push({ name: `leg-${i}`, parent: 0, translation: elbow, parts: about(split.leg[i], elbow) })
      nodes.push({ name: `ram-${i}`, parent: 0, translation: lo, parts: about(split.body[i], lo) })
      nodes.push({ name: `rod-${i}`, parent: n + 1, translation: [0, 0, 0], parts: about(split.rod[i], lo) })
      channels.push({ node: n, path: 'rotation', values: times.map((t) => axisAngle(axis, rise(t))) })
      channels.push({ node: n + 1, path: 'rotation', values: times.map((t) => axisAngle(axis, ram(rise(t)).turn)) })
      channels.push({ node: n + 2, path: 'translation', values: times.map((t) => mul(way, ram(rise(t)).out)) })
    }
    const parent = nodes.length
    rotations.set(`star-${i}`, axisAngle([0, 0, 1], PHASE[i]))
    nodes.push({ name: `star-${i}`, parent: split ? parent - 3 : 0, translation: split ? P(HUB - ELBOW[0], a, -ELBOW[1]) : P(HUB, a, 0), parts: starParts })
    channels.push({ node: parent, path: 'rotation', values: times.map((t) => axisAngle([0, 0, 1], PHASE[i] + starred(t))) })
    for (let j = 0; j < TIPS; j++) {
      const b = (j + 0.5) * STEP, name = `car-${i}-${j}`
      rotations.set(name, axisAngle([0, 0, 1], b))
      const out = rock(i, b)
      channels.push({ node: nodes.length, path: 'rotation', values: times.map((t) => both(axisAngle([0, 0, 1], b), axisAngle([0, 1, 0], -out(t)))) })
      nodes.push({ name, parent, translation: P(CHORD, b, STAR_Z), parts: carParts })
    }
  })
  const root = list(S)
  const glb = setRotations(writeGlb('Do-Si-Do', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: TOP + G,
  }, { nodes, ...(detail ? { animation: { name: 'ride', times, channels } } : {}) }), rotations)
  const all = [...root, ...nodes.flatMap((n) => n.parts)], count = all.reduce((s, { part }) => s + part.triangles, 0), by: Record<string, number> = {}
  for (const { part, material } of all) by[material.name] = (by[material.name] ?? 0) + part.triangles
  const out = new URL(`../models/carowinds-do-si-do${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  console.log(`${out}: ${count} triangles, ${glb.length} bytes, ${detail ? times.length : 0} keys`, JSON.stringify(by))
  if (count > (detail ? 14_000 : 2500)) throw new Error('Over budget')
  await Bun.write(out, glb)
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
