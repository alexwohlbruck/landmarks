/**
 * Zephyr, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-zephyr.ts
 * writes models/carowinds-zephyr.glb and models/carowinds-zephyr.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * tower's axis. A Zierer Wave Swinger (County Fair, 2017, bought
 * second-hand): a painted fairground tower under a tilting canopy, from which
 * 48 single chairs hang on chains. Drawn at rest, loading, with the canopy
 * down and level, as the lidar caught it.
 *
 * Measured
 * - Lidar USGS_LPC_SC_Northern_D24 (9 December 2024, public domain): the axis,
 *   the canopy's radius (5.9 m), its whole roof profile (9.8 m over the floor at
 *   the cap, 6.8 m at the rim), the tops of the boards; the queue roof's and the
 *   booth's heights and slopes; the flat floor at 195.45 m.
 * - 16 sections: the roof's stripes in the aerial, and all 16 corners of the
 *   ceiling, countable in photo 53007068595. That photo's camera was fitted to
 *   the ceiling's corners (about 4 px); it gives the tower's tiers (radius and
 *   height), its 8 sides, and the boards' height. The ride is running in it,
 *   with the canopy 1.8 m up: at rest the latticed upper cylinder is inside the
 *   tower, so it is not seen here.
 * - OSM (ODbL): the queue roof (way/859068760) and booth (way/894099153). NC
 *   OneMap orthoimagery: colours of the roofs, the queue roof's four bays.
 *
 * Photos (evidence)
 * - Jeremy Thompson, Carowinds, 14 June 2023, Flickr 53007068595, CC BY 2.0:
 *   the only open photo of the ride found, from the north-east.
 * - The same kind of ride elsewhere: Slamforeman, "Celtic Dreamer.jpg", 2026,
 *   CC BY 4.0 (boards, chairs, cap); Stig Nygaard, "The Swing Carousel"
 *   (Tivoli), 2009, CC BY 2.0 (its lights at night).
 *
 * Estimated: three chairs to a section (two hooks on its rib and one in the
 * middle of its panel, as far as the chains can be told apart), which makes the
 * 48 of Zierer's series; the hooks' radii; chair height over the floor (0.5 m);
 * which picture is on which board; the booth's walls. The south-west side of the
 * tower is on no photo and repeats the north-east one.
 *
 * Night: the park's page tells of "thousands of shimmering lights" on tower and
 * canopy; the photo shows their bulbs: two rows down every rib, along the lower
 * edge and between the boards, and up the tower. They are `neon` in warm white.
 *
 * It moves (see "Animation" in STYLE.md), in the close-up model only: a 66 s
 * loop from the loading pose and back. The mast lifts the canopy 2.4 m (a
 * 1989 Wave Swinger of the same 48 seats is sold as 10.9 m high at rest and
 * 13.3 m running), the canopy turns counter-clockwise, the way the chairs face,
 * and once it is up it leans and the mast turns slowly the other way, so that
 * the lean, and the wave, travels round. Known: that order of things, the lift,
 * and from photo 53007068595 the canopy still level at 1.8 m with the chains
 * some 22 degrees out. Estimated: 7.3 turns a minute, which hangs the chains
 * at 19 to 24 degrees (5 and 10 are published for rides of this kind), the lean (7
 * degrees), the mast's 3.5 turns a minute, and the short ride. Each chair hangs
 * where gravity and its own circle put it, at every moment. The mast's green
 * lattice, seen in the photo, is inside the tower at rest.
 *
 * In the low model the canopy and chairs are nodes too, but still. No bare metal: the scrolls are silver paint,
 * the chains and chair frames too thin. Left out: fences, gates, riders.
 */
import { Part, axisAngle, writeGlb, type ChannelSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { P, TAU, add, bar, box, deg, hoop, lathe, mul, poly, prism, setRotations, unit } from './carowinds-windseeker'
import { both, flungOut, keyTimes, pace, smooth, topRate, turned, type Run } from './ride-motion'

/** Height (NAVD88) of y = 0, 0.3 m under the lowest map terrain below the model, and the floor above it. */
const DATUM = 192.83, G = 195.45 - DATUM
const O = [-8.4, -102.2]                        // the axis in the lidar's park frame; OSM is 0.55 m north of it
const N = 16, STEP = TAU / N
const RIM = 5.62, RIM_Z = 5.75                  // the ceiling's corners
const OUT = 5.92, TOP = 6.8                     // the boards' upper corners: they lean out

const M = {
  gold: finish('fair-gold', 0xf0ad32),          // boards, ribs, tower
  white: finish('canopy-white', 0xf0eee6),      // roof, marble panels, posts, clouds
  mint: finish('canopy-mint', 0xbcd8d2),        // the roof's stripes and cap
  silver: finish('scroll-silver', 0xb4bac2),    // scrollwork, cornices, chains
  blue: finish('panel-blue', 0x4f7fc0),         // painted surrounds, the pictures' skies
  green: finish('field-green', 0x6f9f4c),
  coral: finish('panel-coral', 0xd8694f),       // ceiling panels, chairs, the booth's roof
  plum: finish('lattice-plum', 0x9c4f7c),
  lemon: finish('queue-lemon', 0xdfe09c),       // the queue roof's stripes
  timber: finish('booth-timber', 0xa9825f),
  window: PALETTE.window,
  neon: finish('neon-bulbs', 0xffe2a0),
}
type K = keyof typeof M
type Set = Record<K, Part>
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Set
const LOW: Partial<Record<K, K>> = { mint: 'silver', lemon: 'silver', plum: 'coral', timber: 'gold', window: 'blue' }
/** The low model keeps six: silver turns white, and coral stays for chairs and roof. */
const low = (k: K): K => { const q = LOW[k] ?? k; return q === 'silver' ? 'white' : q }

type Pt = [number, number]
const face = (p: Part, ring: Pt[], at: (u: number, v: number) => V3, out: V3) => poly(p, ring.map(([u, v]) => at(u, v)), out)
const mix = (a: V3, b: V3, t: number): V3 => add(mul(a, 1 - t), mul(b, t))
/** Bulbs along a line: flat diamonds facing `out`, `side` across them. */
function bulbs(p: Part, a: V3, b: V3, out: V3, n: number, r: number) {
  const d = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), s = unit([d[1] * out[2] - d[2] * out[1], d[2] * out[0] - d[0] * out[2], d[0] * out[1] - d[1] * out[0]])
  for (let i = 0; i < n; i++) { const c = add(mix(a, b, (i + 0.5) / n), mul(out, 0.02)); poly(p, [add(c, mul(d, r)), add(c, mul(s, r)), add(c, mul(d, -r)), add(c, mul(s, -r))], out) }
}

// --------------------------------------------------------------- canopy ----
/** Authored about the axis at the floor's height. */
function canopy(S: Set, detail: boolean) {
  const CEIL = 5.2, IN = 1.3                                          // the ceiling falls inward to the collar
  // roof: the lidar's profile, white with a mint stripe in every section
  const prof: Pt[] = detail ? [[OUT - 0.12, TOP - 0.06], [5, 6.8], [4, 7.27], [3, 7.82], [2, 8.44], [1.3, 8.92], [0.92, 9.3], [0.75, 9.5], [0.5, 9.66], [0, 9.76]] : [[OUT - 0.1, TOP - 0.08], [4, 7.27], [2, 8.44], [0.92, 9.3], [0, 9.76]]
  const cap = prof.length - (detail ? 4 : 2)
  lathe(prof, (b, s) => (b >= cap ? S.mint : S[s % 2 ? 'mint' : 'white']), N * 2, false, -STEP / 4)
  if (detail) hoop(S.silver, 0.8, 9.5, 0.04, 12)
  const CH = Math.cos(STEP / 2)
  for (let i = 0; i < N; i++) {
    const a = i * STEP, b = a + STEP, m = a + STEP / 2, o = P(1, m, 0), t: V3 = [-o[1], o[0], 0]
    const L = P(RIM, a, RIM_Z), R = P(RIM, b, RIM_Z), LT = P(OUT, a, TOP), RT = P(OUT, b, TOP)
    // the board, leaning out: gold ground, silver scrollwork, a landscape
    const out = unit([o[0], o[1], -0.27])
    const at = (u: number, v: number, w = 0): V3 => add(mix(mix(L, R, (u + 1) / 2), mix(LT, RT, (u + 1) / 2), v), mul(out, w))
    poly(S.gold, [L, R, RT, LT], out)
    poly(S.gold, [L, R, RT, LT].map((q) => add(q, mul(out, -0.05))), mul(out, -1))
    const fr: Pt[] = detail
      ? [[-0.84, 0.1], [-0.4, 0.04], [0, 0.1], [0.4, 0.04], [0.84, 0.1], [0.78, 0.5], [0.86, 0.95], [0.5, 1.08], [0.2, 1.12], [0, 1.36], [-0.2, 1.12], [-0.5, 1.08], [-0.86, 0.95], [-0.78, 0.5]]
      : [[-0.82, 0.08], [0.82, 0.08], [0.82, 1], [0, 1.34], [-0.82, 1]]
    const c: Pt = [0, 0.55]
    for (let j = 0; j < fr.length; j++) { const e = fr[(j + 1) % fr.length]; for (const w of [1, -1]) if (w > 0 || fr[j][1] + e[1] > 1.9) poly(S.silver, [at(...c, 0.05 * w), at(...fr[j], 0.05 * w), at(...e, 0.05 * w)], mul(out, w)) }
    const field: K = (['green', 'gold', 'white', 'green'] as K[])[i % 4]
    const hz = 0.48, pic = (p: Part, ring: Pt[], w = 0.08) => face(p, ring, (u, v) => at(u, v, w), out)
    pic(S.blue, [[-0.58, hz], [0.58, hz], [0.6, 0.8], [0.4, 0.92], [-0.4, 0.92], [-0.6, 0.8]])
    pic(S[field], [[-0.52, 0.22], [0.52, 0.22], [0.58, hz], [-0.58, hz]])
    if (detail) {
      if (field !== 'white') for (const u of [-0.32, -0.1, 0.12, 0.34]) pic(S[field === 'green' ? 'gold' : 'timber'], [[u * 1.5 - 0.035, 0.22], [u * 1.5 + 0.035, 0.22], [u * 0.3 + 0.01, hz], [u * 0.3 - 0.01, hz]], 0.09)
      if (i % 2) pic(S.white, [[-0.35, 0.66], [0, 0.62], [0.3, 0.68], [0.1, 0.78], [-0.2, 0.78]], 0.09)
      for (const [u, v] of [[-0.7, 0.5], [0.7, 0.5]]) pic(S.plum, [[u - 0.05, v], [u, v - 0.12], [u + 0.05, v], [u, v + 0.12]], 0.07)
    }
    // the white light strips: between the boards and along their lower edge
    const lo = add(L, mul(P(1, a, 0), 0.05)), hi = add(LT, mul(P(1, a, 0), 0.05)), q = unit([P(1, a, 0)[0], P(1, a, 0)[1], -0.27]), sd: V3 = [-Math.sin(a) * 0.075, Math.cos(a) * 0.075, 0]
    poly(detail ? S.white : S.neon, [add(lo, sd), add(lo, mul(sd, -1)), add(hi, mul(sd, -1)), add(hi, sd)], q)
    if (detail) bulbs(S.neon, lo, hi, q, 6, 0.045)
    const e0 = at(-0.97, 0.02, 0.03), e1 = at(0.97, 0.02, 0.03), up: V3 = [0, 0, 0.07]
    poly(detail ? S.white : S.neon, [add(e0, mul(up, -1)), add(e1, mul(up, -1)), add(e1, up), add(e0, up)], out)
    if (detail) bulbs(S.neon, e0, e1, out, 11, 0.045)
    // the ceiling: a gold section with two painted panels, and the ribs with their bulbs
    const cz = (r: number) => CEIL + ((RIM_Z - CEIL) * (r - IN)) / (RIM - IN), under = unit([-o[0] * 0.127, -o[1] * 0.127, -1])
    const cl = (r: number, f: number, d = 0): V3 => { const h = r * CH * Math.tan(STEP / 2) * f; return [o[0] * r * CH + t[0] * h, o[1] * r * CH + t[1] * h, cz(r) - d] }
    poly(S.gold, [cl(IN, -1), cl(IN, 1), cl(RIM, 1), cl(RIM, -1)], under)
    const tone: K = (['coral', 'green', 'gold', 'plum'] as K[])[i % 4]
    if (detail) {
      poly(S.blue, [cl(3.35, -0.5, 0.02), cl(3.35, 0.5, 0.02), cl(4.2, 0.62, 0.02), cl(5.45, 0.84, 0.02), cl(5.45, -0.84, 0.02), cl(4.2, -0.62, 0.02)], under)
      poly(S[tone], [cl(3.6, -0.3, 0.035), cl(3.6, 0.3, 0.035), cl(4.9, 0.45, 0.035), cl(5.2, 0.3, 0.035), cl(5.2, -0.3, 0.035), cl(4.9, -0.45, 0.035)], under)
      poly(S.silver, [cl(1.75, -0.6, 0.02), cl(1.75, 0.6, 0.02), cl(3, 0.6, 0.02), cl(3, -0.6, 0.02)], under)
      poly(S[tone], [cl(1.95, -0.34, 0.035), cl(1.95, 0.34, 0.035), cl(2.85, 0.4, 0.035), cl(2.85, -0.4, 0.035)], under)
    } else poly(S.blue, [cl(3.3, -0.55, 0.03), cl(3.3, 0.55, 0.03), cl(5.35, 0.75, 0.03), cl(5.35, -0.75, 0.03)], under)
    const rib = (r: number, w: number, d: number): V3 => { const c0 = P(r, a, cz(r) - d); return [c0[0] - Math.sin(a) * w, c0[1] + Math.cos(a) * w, c0[2]] }
    if (detail) {
      prism(S.gold, [rib(IN, -0.1, 0), rib(IN, 0.1, 0), rib(IN, 0.1, 0.1), rib(IN, -0.1, 0.1)], [rib(RIM, -0.1, 0), rib(RIM, 0.1, 0), rib(RIM, 0.1, 0.1), rib(RIM, -0.1, 0.1)], 'ab')
      poly(S.white, [rib(IN, -0.085, 0.11), rib(IN, 0.085, 0.11), rib(RIM, 0.085, 0.11), rib(RIM, -0.085, 0.11)], [0, 0, -1])
      for (const w of [-0.045, 0.045]) bulbs(S.neon, rib(IN + 0.1, w, 0.11), rib(RIM - 0.05, w, 0.11), [0, 0, -1], 15, 0.036)
    } else poly(S.neon, [rib(IN, -0.07, 0.06), rib(IN, 0.07, 0.06), rib(RIM, 0.07, 0.06), rib(RIM, -0.07, 0.06)], [0, 0, -1])
  }
}

/** Hooks as [section fraction, radius]: two on every rib, one in the middle of every panel. */
const HOOKS: Pt[] = [[0, 5.2], [0.5, 4.95], [0, 4.05]]
const HANG = 5.1                                                      // chains from hook to seat
/** A chair hanging plumb from its hook, facing +y, the way the ride turns. */
function chair(S: Set, shell: K, detail: boolean, z: number) {
  const b = -(z - 0.52)                                               // the seat pan, half a metre over the floor
  if (!detail) {
    bar(S.silver, [0, 0, 0], [0, -0.05, b + 0.4], 0.028, 3)
    prism(S[shell], [[-0.22, -0.24, b], [0.22, -0.24, b], [0.22, 0.22, b], [-0.22, 0.22, b]], [[-0.24, -0.3, b + 0.42], [0.24, -0.3, b + 0.42], [0.24, 0.1, b + 0.1], [-0.24, 0.1, b + 0.1]])
    return
  }
  bar(S.silver, [0, 0, 0], [0, 0, -0.5], 0.018, 3)
  bar(S.silver, [-0.27, 0, -0.5], [0.27, 0, -0.5], 0.025, 3, true)    // the spreader bar
  for (const s of [-0.26, 0.26]) {
    bar(S.silver, [s, 0, -0.5], [s, -0.2, b + 0.42], 0.013, 3)
    bar(S.silver, [s, 0, -0.5], [s, 0.18, b + 0.3], 0.013, 3)
    bar(S.silver, [s, -0.24, b + 0.42], [s, 0.2, b + 0.3], 0.02, 3)   // arm rail, front post
    bar(S.silver, [s, 0.2, b + 0.3], [s, 0.2, b], 0.02, 3)
  }
  bar(S.silver, [-0.26, 0.2, b + 0.3], [0.26, 0.2, b + 0.3], 0.02, 3)
  prism(S[shell], [[-0.22, -0.2, b], [0.22, -0.2, b], [0.22, 0.2, b + 0.02], [-0.22, 0.2, b + 0.02]], [[-0.22, -0.2, b + 0.05], [0.22, -0.2, b + 0.05], [0.22, 0.2, b + 0.07], [-0.22, 0.2, b + 0.07]])
  prism(S[shell], [[-0.22, -0.2, b], [0.22, -0.2, b], [0.22, -0.25, b], [-0.22, -0.25, b]], [[-0.22, -0.27, b + 0.45], [0.22, -0.27, b + 0.45], [0.22, -0.32, b + 0.45], [-0.22, -0.32, b + 0.45]], 'a')
}

// ---------------------------------------------------------------- tower ----
function tower(S: Set, detail: boolean, mast?: Set) {
  const z = (h: number) => h + G, K8 = 8, A0 = deg(15.7), C8 = Math.cos(Math.PI / 8)
  const oct = (p: Part, prof: Pt[]) => lathe(prof.map(([r, h]) => [r, z(h)]), () => p, K8, true, A0)
  oct(S.gold, [[2.02, -G], [2.02, 2.12]])
  oct(S.silver, [[2.02, 2.12], [2.12, 2.2], [2.12, 2.42], [1.98, 2.5]])
  oct(S.gold, [[1.98, 2.5], [1.62, 3.5], [1.44, 3.5]])
  lathe([[1.44, z(3.5)], [1.44, z(4.58)], [1.25, z(4.58)]], () => S.gold, detail ? 24 : 8, !detail, A0)
  if (!mast) oct(S.white, [[1.2, 4.58], [1.36, 5.25]])                // the marble collar under the ceiling; it rises with the mast
  for (let i = 0; i < K8; i++) {
    const a = A0 + ((i + 0.5) / K8) * TAU, o = P(1, a, 0), t: V3 = [-o[1], o[0], 0]
    const at = (r0: number, z0: number, r1: number, z1: number, d: number) => (u: number, v: number): V3 => {   // u in half-widths, v from z0 to z1
      const r = (r0 + (r1 - r0) * v) * C8, w = r * Math.tan(Math.PI / 8) * u
      return add(add(mul(o, r + d), mul(t, w)), [0, 0, z(z0 + (z1 - z0) * v)])
    }
    const low1 = (d: number) => at(2.02, 0, 2.02, 2.12, d), mid = (d: number) => at(1.98, 2.5, 1.62, 3.5, d)
    const slope = unit([o[0], o[1], 0.34])
    // blue scrolls round a marble panel, on the base and the sloping tier
    const frame: Pt[] = detail ? [[-0.68, 0.37], [0, 0.31], [0.68, 0.37], [0.6, 0.62], [0.7, 0.9], [0.3, 0.94], [0, 0.9], [-0.3, 0.94], [-0.7, 0.9], [-0.6, 0.62]] : [[-0.66, 0.34], [0.66, 0.34], [0.66, 0.92], [-0.66, 0.92]]
    const fan = (p: Part, ring: Pt[], f: (u: number, v: number) => V3, out: V3) => { for (let j = 0; j < ring.length; j++) poly(p, [f(0, 0.62), f(...ring[j]), f(...ring[(j + 1) % ring.length])], out) }
    fan(S.blue, frame, low1(0.02), o)
    face(S.white, [[-0.48, 0.45], [0.48, 0.45], [0.48, 0.78], [0.22, 0.85], [-0.22, 0.85], [-0.48, 0.78]], low1(0.035), o)
    if (detail) { face(S.blue, [[-0.68, 0.06], [0.68, 0.06], [0.68, 0.25], [-0.68, 0.25]], low1(0.02), o); face(S.white, [[-0.5, 0.1], [0.5, 0.1], [0.5, 0.2], [-0.5, 0.2]], low1(0.035), o) }
    fan(S.blue, detail ? frame.map(([u, v]): Pt => [u * 1.05, v]) : frame, mid(0.02), slope)
    face(S.white, [[-0.48, 0.34], [0.48, 0.34], [0.48, 0.78], [-0.48, 0.78]], mid(0.035), slope)
    if (detail) face(S.green, [[-0.24, 0.42], [0, 0.34], [0.24, 0.42], [0.2, 0.62], [0, 0.72], [-0.2, 0.62]], mid(0.05), slope)
    // the plum lattice of the upper tier
    const cyl = (u: number, h: number, d: number): V3 => P(1.44 + d, a + u * (Math.PI / 8), z(h))
    const n = detail ? 3 : 1
    if (!detail) { const f = 1.44 * C8 + 0.03; face(S.plum, [[-0.36, 3.6], [0.36, 3.6], [0.36, 4.3], [-0.36, 4.3]], (u, v) => add(add(mul(o, f), mul(t, u)), [0, 0, z(v)]), o) }
    else for (let j = 0; j < n; j++) {
      const u0 = -0.66 + (1.32 * j) / n, u1 = u0 + 1.32 / n
      poly(S.plum, [cyl(u0, 3.6, 0.015), cyl(u1, 3.6, 0.015), cyl(u1, 4.2, 0.015), cyl(u0, 4.2, 0.015)], o)
      poly(S.blue, [cyl(u0, 4.2, 0.025), cyl(u1, 4.2, 0.025), cyl(u1, j === 1 ? 4.42 : 4.34, 0.025), cyl(u0, j === 1 ? 4.42 : 4.34, 0.025)], o)
      for (const s of [0, 1]) { const w = 0.05, p0 = s ? u1 : u0, p1 = s ? u0 : u1; for (const [h0, h1] of [[3.6, 3.9], [3.9, 4.2]]) { const q0 = h0 === 3.6 ? p0 : p1, q1 = h0 === 3.6 ? p1 : p0; poly(S.white, [cyl(q0 - w, h0, 0.03), cyl(q0 + w, h0, 0.03), cyl(q1 + w, h1, 0.03), cyl(q1 - w, h1, 0.03)], o) } }
    }
    // strips of bulbs up the corners, and the cornice's row
    const c = A0 + (i / K8) * TAU, q = P(1, c, 0), v2: V3 = [-q[1], q[0], 0]
    const strip = (r0: number, h0: number, r1: number, h1: number, m: number) => {
      const p0 = P(r0 + 0.03, c, z(h0)), p1 = P(r1 + 0.03, c, z(h1)), w = mul(v2, 0.07), out = unit([q[0], q[1], (r0 - r1) / (h1 - h0)])
      poly(detail ? S.silver : S.neon, [add(p0, w), add(p0, mul(w, -1)), add(p1, mul(w, -1)), add(p1, w)], out)
      if (detail) bulbs(S.neon, p0, p1, out, m, 0.04)
    }
    if (detail) strip(2.02, 0.05, 2.02, 2.1, 10)
    strip(1.98, 2.55, 1.62, 3.48, 6)
    strip(1.44, 3.52, 1.44, 4.55, 6)
    if (detail) bulbs(S.neon, add(mul(P(2.12, c, z(2.31)), 1), [0, 0, 0]), P(2.12, c + TAU / 8, z(2.31)), o, 9, 0.045)
  }
  if (detail) hoop(S.silver, 1.46, z(4.55), 0.04, 16)
}

/**
 * What rises out of the tower with the canopy, about the axis at the floor's
 * height: the marble collar, the latticed cylinder under it, inside the tower
 * at rest, and the neck the canopy leans on.
 */
function mast(S: Set) {
  const A0 = deg(15.7), K8 = 8, FOOT = 4.5 - LIFT, R1 = 1.17
  const oct = (p: Part, prof: Pt[]) => lathe(prof, () => p, K8, true, A0)
  oct(S.white, [[1.2, 4.58], [1.36, 5.25], [1.12, 5.25], [1.12, 6.1]])
  lathe([[R1, FOOT], [R1, 4.58], [1.2, 4.58]], () => S.gold, 24, false, A0)
  const at = (a: number, h: number, d: number) => P(R1 + d, a, h)
  for (let i = 0; i < K8; i++) for (let j = 0; j < 2; j++) {
    const a = A0 + ((i + 0.14 + 0.36 * j) / K8) * TAU, b = a + (0.36 / K8) * TAU, o = P(1, (a + b) / 2, 0), lo = FOOT + 0.15, hi = 4.36, n = 5, w = 0.03
    const quad = (p: Part, a0: number, z0: number, a1: number, z1: number, d: number) => poly(p, [at(a0, z0, d), at(a1, z0, d), at(a1, z1, d), at(a0, z1, d)], o)
    quad(S.green, a, lo, b, hi, 0.015)
    quad(S.blue, a, hi, b, hi + 0.12, 0.02)
    for (let k = 0; k < n; k++) {
      const z0 = lo + ((hi - lo) * k) / n, z1 = lo + ((hi - lo) * (k + 1)) / n, [p, q] = (k + j) % 2 ? [a, b] : [b, a]
      poly(S.white, [at(p - w, z0, 0.03), at(p + w, z0, 0.03), at(q + w, z1, 0.03), at(q - w, z1, 0.03)], o)
    }
  }
  for (let i = 0; i < K8; i++) { const a = A0 + (i / K8) * TAU; bulbs(S.neon, at(a, FOOT + 0.1, 0.01), at(a, 4.5, 0.01), P(1, a, 0), 12, 0.04) }
}

// ------------------------------------------------------- queue and booth ----
function site(S: Set, detail: boolean) {
  const at = ([x, y]: Pt, h: number): V3 => [x + 0.5 - O[0], y - 0.55 - O[1], h - DATUM]         // the lidar has the roof 0.5 m east of OSM
  const inn: Pt[] = [[-8.91, -111.54], [-11.97, -111.23], [-15.97, -108.88], [-18.72, -104.54], [-19.15, -100.13], [-18.62, -97.82]]
  const out: Pt[] = [[-8.97, -117.19], [-12.4, -116.45], [-20.11, -113.37], [-23.23, -109.17], [-24.89, -102.34], [-24.21, -96.08]]
  const zi = 197.9, zo = 198.3
  for (let i = 0; i < 5; i++) {
    const a = at(inn[i], zi), b = at(inn[i + 1], zi), c = at(out[i + 1], zo), d = at(out[i], zo), q = (u: number, v: number, dz = 0): V3 => add(mix(mix(a, b, u), mix(d, c, u), v), [0, 0, dz])
    poly(S.white, [a, b, c, d], [0, 0, 1])
    poly(S.white, [a, b, c, d].map((p) => add(p, [0, 0, -0.12])), [0, 0, -1])
    const n = Math.max(2, Math.round(Math.hypot(c[0] - d[0], c[1] - d[1]) / (detail ? 0.75 : 1.8)))
    for (let j = 0; j < n; j++) poly(S.lemon, [q((j + 0.25) / n, 0.02, 0.02), q((j + 0.7) / n, 0.02, 0.02), q((j + 0.7) / n, 0.98, 0.02), q((j + 0.25) / n, 0.98, 0.02)], [0, 0, 1])
    // the gold fascia toward the ride, with its clouds along the top
    const e = unit([b[0] - a[0], b[1] - a[1], 0]), f = [-a[0], -a[1]], nrm: V3 = (-e[1] * f[0] + e[0] * f[1] > 0 ? [-e[1], e[0], 0] : [e[1], -e[0], 0]), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const fa = (s: number, h: number, w = 0): V3 => [a[0] + e[0] * s + nrm[0] * (0.05 + w), a[1] + e[1] * s + nrm[1] * (0.05 + w), h - DATUM]
    for (const w of [1, -1]) poly(S.gold, [fa(0, 197.55), fa(L, 197.55), fa(L, 198.25), fa(0, 198.25)], mul(nrm, w))
    const hump = (s: number, r: number, h: number, p: Part, w: number) => { const k = detail ? 7 : 4, ring = Array.from({ length: k + 1 }, (_, j) => fa(s + r * Math.cos((j / k) * Math.PI), h + r * (r > 0.9 ? 0.5 : 0.75) * Math.sin((j / k) * Math.PI), w)); poly(p, ring, nrm); poly(p, ring, mul(nrm, -1)) }
    if (L > 3.5) { const m = L * (i % 2 ? 0.4 : 0.6); hump(m, 0.95, 198.22, S.gold, 0); if (detail) hump(m + 0.5, 0.36, 198.32, S.white, 0.02) }
    if (detail) for (let s = 0.7; s < L - 0.5; s += 1.5) { hump(s, 0.36, 197.6 + (Math.round(s / 1.5) % 2) * 0.22, S.white, 0.015); hump(s + 0.35, 0.24, 197.6 + (Math.round(s / 1.5) % 2) * 0.22, S.white, 0.02) }
    for (const [u, v] of (i === 0 ? [[0.03, 0.06], [0.03, 0.94], [0.97, 0.06], [0.97, 0.94]] : [[0.97, 0.06], [0.97, 0.94], ...(detail ? [[0.5, 0.06], [0.5, 0.94]] : [])]) as Pt[]) { const p = q(u, v, -0.12); bar(S.white, [p[0], p[1], 0], p, 0.07, detail ? 4 : 3) }
  }
  // end fascias
  for (const i of [0, 5]) { const a = at(inn[i], 197.55), b = at(out[i], 197.9), n = unit([b[1] - a[1], a[0] - b[0], 0]); for (const w of [1, -1]) poly(S.gold, [a, b, add(b, [0, 0, 0.7]), add(a, [0, 0, 0.7])], mul(n, w)) }
  // the booth: timber walls, a red shed roof that rises to the south-east
  const bt: Pt[] = [[-21.17, -93.81], [-18.96, -95.41], [-17.58, -93.5], [-19.79, -91.89]]
  const top = bt.map((p) => at(p, 198.35 + 0.171 * (p[0] + 21.17) - 0.132 * (p[1] + 93.81))), m = mul(top.reduce(add, [0, 0, 0] as V3), 0.25)
  const ins = top.map((p): V3 => [m[0] + (p[0] - m[0]) * 0.86, m[1] + (p[1] - m[1]) * 0.86, p[2] - 0.1])
  prism(S.timber, ins.map(([x, y]): V3 => [x, y, 0]), ins, 'ab')
  prism(S.coral, top.map((p) => add(p, [0, 0, -0.1])), top)
  for (const [i, j] of detail ? [[1, 2], [2, 3]] : [[1, 2]]) {   // windows toward the ride and the midway
    const a = ins[i], b = ins[j], n = unit([b[1] - a[1], a[0] - b[0], 0]), g = (u: number, h: number, w: number): V3 => add([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, h + G], mul(n, w))
    if (detail) poly(S.white, [g(0.2, 0.95, 0.015), g(0.8, 0.95, 0.015), g(0.8, 2.15, 0.015), g(0.2, 2.15, 0.015)], n)
    poly(S.window, [g(0.24, 1.02, 0.03), g(0.76, 1.02, 0.03), g(0.76, 2.08, 0.03), g(0.24, 2.08, 0.03)], n)
  }
}

// --------------------------------------------------------------- motion ----
const LOOP = 66, LIFT = 2.4, LEAN = deg(7), PIVOT = 5.2               // the canopy leans about a point on the axis at its ceiling
const SPIN: Run = { start: 4, up: 10, down: 12, end: 64 }, SPINS = 6  // over the ground, counter-clockwise
const BACK: Run = { start: 16, up: 6, down: 6, end: 56 }, BACKS = -2  // the mast, the other way
const lift = (t: number) => LIFT * Math.min(smooth((t - 7) / 14), smooth((60 - t) / 14))
const lean = (t: number) => LEAN * Math.min(smooth((t - 19) / 9), smooth((51 - t) / 9))
const spun = (t: number) => turned(SPIN, SPINS, t), back = (t: number) => turned(BACK, BACKS, t)
const rate = (t: number) => topRate(SPIN, SPINS) * pace(SPIN, t)
const Z: V3 = [0, 0, 1], Y: V3 = [0, 1, 0]
/** The canopy in the mast's frame: leaning one way there, and turning about its own leaning axis. */
const canopyTurn = (t: number) => both(axisAngle(Y, lean(t)), axisAngle(Z, spun(t) - back(t)))
const inverse = ([x, y, z, w]: Quat): Quat => [-x, -y, -z, w]
const turn = ([x, y, z, w]: Quat, v: V3): V3 => {
  const u: V3 = [y * v[2] - z * v[1], z * v[0] - x * v[2], x * v[1] - y * v[0]], k: V3 = [y * u[2] - z * u[1], z * u[0] - x * u[2], x * u[1] - y * u[0]]
  return [v[0] + 2 * (w * u[0] + k[0]), v[1] + 2 * (w * u[1] + k[1]), v[2] + 2 * (w * u[2] + k[2])]
}
/** The same turns with no change of sign between keys, so that every player goes the short way. */
const steady = (q: Quat[]) => q.reduce<Quat[]>((s, k) => { const l = s[s.length - 1]; s.push(l && l[0] * k[0] + l[1] * k[1] + l[2] * k[2] + l[3] * k[3] < 0 ? [-k[0], -k[1], -k[2], -k[3]] : k); return s }, [])
/** A chair in the canopy's frame: plumb but for the angle its circle flings it to, whichever way the canopy leans. */
function hang(t: number, a: number, r: number, z: number): Quat {
  const q = both(axisAngle(Z, back(t)), canopyTurn(t)), hook = turn(q, P(r, a, z - PIVOT)), out = Math.atan2(hook[1], hook[0])
  return both(inverse(q), both(axisAngle(Z, out), axisAngle(Y, -flungOut(rate(t), Math.hypot(hook[0], hook[1]), HANG - 0.2))))
}

// ---------------------------------------------------------------- output ----
async function write(detail: boolean) {
  const S = newSet(), C = newSet(), B = newSet()
  tower(S, detail, detail ? B : undefined)
  site(S, detail)
  canopy(C, detail)
  if (detail) { mast(B); for (const p of Object.values(C)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= PIVOT }   // the canopy about its pivot
  const list = (s: Set) => {
    if (detail) return (Object.keys(M) as K[]).filter((k) => s[k].triangles).map((k) => ({ part: s[k], material: M[k] }))
    const out = new Map<K, Part>()
    for (const k of Object.keys(M) as K[]) if (s[k].triangles) {
      const to = low(k), p = out.get(to) ?? new Part()
      p.pos.push(...s[k].pos); p.nrm.push(...s[k].nrm)
      out.set(to, p)
    }
    return [...out].map(([k, part]) => ({ part, material: M[k] }))
  }
  // The canopy, about the axis at the floor (close up, on its mast and about its pivot); each chair hangs from its hook, turned to face the way it goes.
  const nodes: NodeSpec[] = detail ? [{ name: 'mast', translation: [0, 0, G], parts: list(B) }, { name: 'canopy', parent: 0, translation: [0, 0, PIVOT], parts: list(C) }] : [{ name: 'canopy', translation: [0, 0, G], parts: list(C) }]
  const carrier = nodes.length - 1, drop = detail ? PIVOT : 0
  const times = keyTimes(LOOP, 0.1, 0.012, [spun, back, (t) => spun(t) - back(t)], [lift, (t) => flungOut(rate(t), 5, HANG), (t) => 1.6 * lean(t) * Math.cos(spun(t) - back(t)), (t) => 1.6 * lean(t) * Math.sin(spun(t) - back(t))])
  const channels: ChannelSpec[] = [
    { node: 0, path: 'translation', values: times.map((t): V3 => [0, 0, G + lift(t)]) },
    { node: 0, path: 'rotation', values: steady(times.map((t) => axisAngle(Z, back(t)))) },
    { node: 1, path: 'rotation', values: steady(times.map(canopyTurn)) },
  ]
  const rotations = new Map<string, Quat>()
  const cz = (r: number) => 5.2 + (0.55 * (r - 1.3)) / (RIM - 1.3) - 0.1
  const shells: K[] = ['coral', 'green'], kinds = HOOKS.map(([, r]) => shells.map((k) => { const s = newSet(); chair(s, k, detail, cz(r)); return list(s) }))
  for (let i = 0; i < N; i++) HOOKS.forEach(([f, r], j) => {
    const a = (i + f) * STEP, name = `chair-${i * 3 + j}`
    rotations.set(name, axisAngle([0, 0, 1], a))
    nodes.push({ name, parent: carrier, translation: P(r, a, cz(r) - drop), parts: kinds[j][(i + j) % 2] })
    if (detail) channels.push({ node: nodes.length - 1, path: 'rotation', values: steady(times.map((t) => hang(t, a, r, cz(r)))) })
  })
  const root = list(S)
  const glb = setRotations(writeGlb('Zephyr', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 9.76 + G,
  }, { nodes, ...(detail ? { animation: { name: 'ride', times, channels } } : {}) }), rotations)
  const all = [...root, ...nodes.flatMap((n) => n.parts)], count = all.reduce((s, { part }) => s + part.triangles, 0), by: Record<string, number> = {}
  for (const { part, material } of all) by[material.name] = (by[material.name] ?? 0) + part.triangles
  if (count > (detail ? 14_000 : 2500)) throw new Error(`Over budget: ${count} triangles ${JSON.stringify(by)}`)
  const out = new URL(`../models/carowinds-zephyr${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes, ${detail ? times.length : 0} keys`, JSON.stringify(by))
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
