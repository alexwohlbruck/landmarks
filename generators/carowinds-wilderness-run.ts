/**
 * Wilderness Run, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-wilderness-run.ts
 * Writes models/carowinds-wilderness-run.glb and .detail.glb.
 *
 * An E&F Miler children's coaster, "16 ft oval with helix on left": a chain
 * lift out of the station, a falling left turn, a camelback, a rise into a
 * left helix that dives under itself, and a low lap back to the station. It
 * opened in 1998 as Taxi Jam and was later Hey Arnold! Taxi Chase and Lucy's
 * Crabbie Cabbie. The track is a ladder of two channels without a spine, and
 * stands on light A-frames with a tie across their feet. It is not built from
 * a list of elements but from its measured path (ROWS).
 *
 * Frame: x east, y north, z up, metres; bearing 0. Park frame and helpers from
 * ./carowinds-fury-325.ts and ./carowinds-vortex.ts; model origin at ANCHOR;
 * heights in the data are NAVD88 metres, DATUM is the model's y = 0.
 *
 * Sources
 * - NC OneMap orthoimagery of 2012-2015, NC OneMap terms: free and unrestricted
 *   use: the plan of the track, tie by tie, and the feet of its supports.
 *   Later years (latest, 2016): the same layout, today's roof.
 * - USGS 3DEP lidar, public domain. SC_YorkCo_2011: the height of the rails
 *   (93 returns; they scatter 0.15 m about the drawn path) and the aerial's
 *   place. USGS_LPC_SC_Northern_D24 (December 2024): station roof, platform,
 *   catwalk. The track itself was away that winter; the photos of August 2026
 *   show it back in the same shape, in green.
 * - OpenStreetMap (ODbL): order and direction of the track, the station.
 * - Published (RCDB 498): 16 ft (4.9 m) high, 416 ft (127 m) long. Measured:
 *   4.7 m from the grass to the rails, 126 m.
 *
 * Photos
 * - Time93, August 2026, CC BY-SA 4.0, Coasterpedia: "Wilderness Run
 *   (Carowinds) 2026 01" (low lap, helix, A-frames) and "2026 02" (crest,
 *   catwalk, first turn): today's colours.
 * - Martin Lewison, July 2009, CC BY-SA 2.0, Flickr: "Hey Arnold's Taxi Chase
 *   at Carowinds" (the helix, its two portals, the bank) and "Hey Arnold! Taxi
 *   Chase at Carowinds" (the lift); July 2012, Wikimedia Commons: "Lucy's
 *   Crabbie Cabbie 1" (station, posts, ties).
 *
 * Estimated: the height of the low runs under 0.6 m, which the lidar cannot
 * tell from grass, and the last hump (s 91), set from the 2026 photo; the bank, from speed and curve, checked against the photos;
 * the A-frames under the lift and the first turn; the station's posts.
 *
 * The close-up model moves (STYLE.md, "Animation"): the train of six cars, one
 * bench for two each, runs the measured track, empty, at the speed the energy
 * check gives; lift, station and brakes are paced by estimate. Frame 0 stands in
 * the station. Its colours and the bogies between the cars are from "2026 02",
 * its form from that and "Lucy's Crabbie Cabbie 1"; six cars are published
 * (Coasterpedia), and IMG_5386 by Jarrett Campbell, 2008, CC BY 2.0, shows five
 * of them one behind another. The cars' length is estimated.
 *
 * Left out: fences, planting, bracing cables. No openly licensed photo
 * shows a name sign of today, so there is none.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import type { TrackFrame } from './coaster-kit'
import { add, clearOf, dot, mul, poly, slab, tube, unit, type P2 } from './heidepark-krake'
import { train, type CarParts } from './coaster-train'
import { broadTrack, cutout, measured, report, toPark } from './carowinds-fury-325'
import { on, walkway } from './carowinds-vortex'

/** The catalog's anchor in the lidar's frame; the 2024 flight lies 0.55 m south of OSM. */
const ANCHOR = add([...toPark([-80.9387836, 35.1010827]), 0], [0, -0.55, 0])
/** How far the legs run on under their ground: the map's terrain is smoother than the lidar's. */
const SUNK = 0.4
const GROUND = 195.5, DATUM = GROUND - SUNK
const O: V3 = [ANCHOR[0], ANCHOR[1], DATUM]
const M = (x: number, y: number, z: number): V3 => sub([x, y, z], O)

// The middle of the rail tops, every 1.5 m from the lift in the direction of travel: x, y, z, bank in degrees (positive leans left).
const ROWS = [
  393.84,-211.04,198.06,0, 394.65,-209.88,198.54,0.01, 395.47,-208.76,199.1,0.06, 396.31,-207.64,199.64,0.26, 397.16,-206.48,200.03,0.91, 397.9,-205.19,200.2,2.66,
  398.24,-203.75,200.13,6.18, 398.12,-202.32,199.73,11.03, 397.69,-201.05,199.06,15.79, 397.05,-199.93,198.31,19.53, 396.19,-198.94,197.59,22, 395.09,-198.18,196.94,23.3,
  393.78,-197.71,196.4,23.81, 392.34,-197.54,196.03,23.91, 390.86,-197.72,195.99,23.6, 389.52,-198.23,196.39,22.27, 388.39,-198.99,197,18.95, 387.49,-199.99,197.64,13.5,
  386.72,-201.09,198.31,7.37, 385.92,-202.23,198.84,2.38, 385.05,-203.42,199.07,-0.39, 384.13,-204.6,198.96,-1.19, 383.23,-205.73,198.58,-0.61, 382.34,-206.76,197.96,1.01,
  381.47,-207.74,197.25,3.25, 380.58,-208.78,196.63,5.48, 379.68,-209.9,196.21,6.4, 378.81,-211.1,196.07,4.67, 378,-212.34,196.3,0.93, 377.23,-213.51,196.79,-2.12,
  376.42,-214.61,197.4,-2.63, 375.56,-215.69,197.99,-0.59, 374.66,-216.79,198.46,3.08, 373.77,-217.97,198.69,7.59, 372.98,-219.23,198.63,12.42, 372.43,-220.57,198.28,16.9,
  372.13,-221.89,197.64,20.26, 372.12,-223.22,196.97,22.45, 372.56,-224.56,196.49,23.56, 373.53,-225.64,196.19,23.92, 374.86,-226.31,196.09,23.99, 376.31,-226.59,196.27,24,
  377.75,-226.51,196.65,24, 379.1,-226.02,197.06,24, 380.24,-225.11,197.36,24, 381.09,-223.89,197.5,24, 381.48,-222.46,197.45,24, 381.38,-220.99,197.26,24,
  380.83,-219.63,196.99,24, 379.91,-218.49,196.7,24, 378.72,-217.63,196.42,24, 377.33,-217.12,196.21,24, 375.85,-217,196.16,24, 374.38,-217.22,196.31,24,
  373,-217.73,196.59,24, 371.74,-218.49,196.85,24, 370.64,-219.49,196.95,24, 369.82,-220.73,196.83,24, 369.39,-222.13,196.56,24, 369.31,-223.6,196.26,24,
  369.54,-225.06,196.1,24, 370.07,-226.46,196.14,23.99, 370.87,-227.71,196.29,23.91, 371.93,-228.76,196.41,23.55, 373.18,-229.57,196.34,22.43, 374.58,-230.05,196.16,19.94,
  376.06,-230.16,196.01,15.94, 377.53,-229.93,195.96,11.1, 378.9,-229.34,196,6.49, 380.06,-228.4,196.07,3.05, 381.06,-227.29,196.14,1.1, 382,-226.13,196.18,0.29,
  382.91,-224.94,196.2,0.05, 383.82,-223.75,196.21,0.01, 384.73,-222.56,196.22,0, 385.64,-221.37,196.22,0, 386.54,-220.18,196.2,0, 387.44,-218.98,196.17,0,
  388.33,-217.78,196.16,0, 389.23,-216.59,196.2,0, 390.15,-215.42,196.38,0, 391.08,-214.34,196.83,0, 392.02,-213.31,197.36,0, 392.96,-212.21,197.73,0,
]
/**
 * The A-frames: metres along the track, and how far out the raking leg stands
 * (positive on the left of travel). Those from s 25 on are read off the aerial.
 */
const FRAMES: P2[] = [
  [1.2, -1.2], [4.6, -1.4], [8.4, -1.5], [10.8, -1.4], [13.2, -1.2], [15.4, -0.9], [17.5, -0.9], [19.7, -0.8], [22.8, 0.8], [25.5, 1.1], [28.5, 1.1], [31.1, 1.1], [33.7, 1.1], [36.7, 0.9], [39.7, 0.8], [42.1, 0.9],
  [53.8, -1.7], [56.3, -1.45], [58.6, -1.15], [61, -1.25], [63.6, -1.25], [66.5, -1], [69.2, 0.9], [71.8, 0.9], [74.4, 0.8],
  [83.6, -0.9], [86.9, -0.85], [89.4, -0.9], [92, -1.05], [94.6, -0.95], [97.1, -0.9], [99.7, -0.85], [102, -1.1], [105.1, -0.85],
]
/** Where the helix crosses over its own low lap it hangs in portals: metres along the track, and how far out their posts stand on the left and right. */
const PORTALS: [number, number, number][] = [[46, 1.25, 1.35], [52.6, 0.8, 0.95]]

const GREEN = finish('wilderness-sage', 0x7f8869), RUST = finish('wilderness-rust', 0xb5644f), ROOF = finish('wilderness-roof', 0xc97a60), GRATE = finish('wilderness-grating', 0xa3aba6), DECK = finish('wilderness-platform', 0xc4beb1), LAMP = finish('lamp-station', 0xffe9bd)
type Parts = Record<'green' | 'rust' | 'roof' | 'grate' | 'deck' | 'lamp', Part>
const MATS: [keyof Parts, Swatch][] = [['green', GREEN], ['rust', RUST], ['roof', ROOF], ['grate', GRATE], ['deck', DECK], ['lamp', LAMP]]
const parts = () => Object.fromEntries(MATS.map(([k]) => [k, new Part()])) as Parts
const Z: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
/** Half the distance between the rails, a channel's width and height. */
const HALF = 0.44, WIDE = 0.1, DEEP = 0.17
const FEET = GROUND - SUNK - DATUM, FLOOR = GROUND - DATUM

const frameAt = (F: TrackFrame[], s: number) => F.reduce((m, f, i) => (Math.abs(f.s - s) < Math.abs(F[m].s - s) ? i : m), 0)

/** Miler's track: two steel channels with flat ties between them. */
function ladder(p: Part, F: TrackFrame[]) {
  const keep = [F[0]]
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > 8 || dot(f.t, l.t) < Math.cos(0.15) || dot(f.up, l.up) < Math.cos(0.2)) keep.push(f) }
  keep.push(F[0])
  const w = WIDE / 2, ring: [P2, P2, P2][] = [[[-w, 0], [w, 0], [0, 1]], [[w, 0], [w, -DEEP], [1, 0]], [[w, -DEEP], [-w, -DEEP], [0, -1]], [[-w, -DEEP], [-w, 0], [-1, 0]]]
  for (const g of [HALF, -HALF]) for (let i = 0; i + 1 < keep.length; i++) for (const [a, b, n] of ring) {
    const f = keep[i], h = keep[i + 1], N = (q: TrackFrame): V3 => add(mul(q.left, n[0]), mul(q.up, n[1])), A = on(f, g + a[0], a[1]), B = on(f, g + b[0], b[1]), C = on(h, g + b[0], b[1]), D = on(h, g + a[0], a[1])
    p.tri(A, B, C, undefined, undefined, undefined, [N(f), N(f), N(h)]); p.tri(A, C, D, undefined, undefined, undefined, [N(f), N(h), N(h)])
  }
  F.forEach((f, i) => { if (i % 2 === 0) tube(p, [on(f, HALF - w, -0.1), on(f, w - HALF, -0.1)], [0.055, 0.055], 3) })
}

function supports(P: Parts, F: TrackFrame[], fine: boolean) {
  const free = clearOf(F, { hw: 0.6, hi: 1.6, w: 1, depth: DEEP }), met: string[] = [], r = fine ? 0.065 : 0.11, n = fine ? 4 : 3, bar = (a: V3, b: V3, k = 1) => tube(P.rust, [a, b], [r * k, r * k], n)
  const test = (what: string, own: number, ...legs: [V3, V3][]) => { if (!legs.every(([a, b]) => free([[a[0], a[1], Math.max(a[2], FLOOR)], add(b, [0, 0, -0.25])], r, own, 3))) met.push(what) }
  for (const [s, out] of FRAMES) {
    const i = frameAt(F, s), f = F[i], l = unit([f.left[0], f.left[1], 0]), g = Math.sign(out), c: V3 = [f.p[0], f.p[1], FEET], u = -DEEP - 0.04
    const near = on(f, g * HALF, u), far = on(f, -g * HALF, u), h = near[2] - FLOOR, a = add(c, mul(l, out)), b = add(c, mul(l, -g * (HALF + 0.07 * Math.max(0, h)))), up = (q: V3): V3 => [q[0], q[1], FLOOR + 0.1]
    test(`frame at ${s}`, i, [a, near], [b, far])
    bar(a, near); bar(b, far)
    if (!fine) continue
    // The cap under the rails, the tie across the feet, the long brace from the far rail to the outer foot, and the footings.
    bar(on(f, HALF + 0.08, u), on(f, -HALF - 0.08, u)); bar(up(a), up(b), 0.85)
    if (h > 0.55) bar(up(a), add(far, [0, 0, -0.02]), 0.85)
    for (const q of [a, b]) tube(P.deck, [[q[0], q[1], FEET], [q[0], q[1], FLOOR + 0.05]], [0.24, 0.24], 5, true)
  }
  for (const [s, left, right] of PORTALS) {
    const i = frameAt(F, s), f = F[i], l = unit([f.left[0], f.left[1], 0]), z = f.p[2] - DEEP - 0.1 - Math.abs(f.left[2]) * HALF, q = (d: number, h: number): V3 => [f.p[0] + l[0] * d, f.p[1] + l[1] * d, h]
    test(`portal at ${s}, left`, i, [q(left, FEET), q(left, z)]); test(`portal at ${s}, right`, i, [q(-right, FEET), q(-right, z)])
    bar(q(left, FEET), q(left, z)); bar(q(-right, FEET), q(-right, z)); bar(q(left + 0.06, z), q(-right - 0.06, z))
    if (fine) for (const [d, e] of [[left, HALF], [-right, -HALF]]) { tube(P.deck, [q(d, FEET), q(d, FLOOR + 0.05)], [0.24, 0.24], 5, true); const top = on(f, e, -DEEP); if (top[2] - z > 0.12) bar([top[0], top[1], z], top) }
  }
  console.log(`${FRAMES.length} frames, ${PORTALS.length} portals${met.length ? `; in the train's way: ${met.join(' | ')}` : ''}`)
}

/** The service walk outside the lift, up to the crest: grating between green beams, with a picket rail. */
function lift(P: Parts, F: TrackFrame[], fine: boolean) {
  const L = [...F.slice(frameAt(F, 122.6)), ...F.slice(0, frameAt(F, 8.6) + 1)], a = L[0], b = L[L.length - 1], off = 0.53, w = 0.85, dz = -0.04
  walkway(P.grate, L, -1, { off, w, dz, rail: false })
  // Three treads from the platform.
  for (let k = 0; k < 3; k++) { const c = on(a, -off - w / 2, 0), t = unit([a.t[0], a.t[1], 0]), z = a.p[2] - 0.32 * (k + 1); if (z > 196.15 - DATUM) slab(P.grate, add([c[0], c[1], z], mul(t, -0.3 * (k + 0.5))), mul(t, 0.16), mul(a.left, w / 2), [0, 0, 0.05]) }
  const e = (f: TrackFrame, h: number): V3 => add(on(f, -off - w + 0.04, dz), [0, 0, h])
  if (!fine) { for (let i = 0; i + 1 < L.length; i += 5) { const g = L[i], h = L[Math.min(L.length - 1, i + 5)]; poly(P.green, [e(g, 0.85), e(h, 0.85), e(h, 1.1), e(g, 1.1)], mul(g.left, -1), true) } return }
  const pick = L.filter((_, i) => i % 3 === 0 || i === L.length - 1)
  for (const h of [0.14, 1.1]) for (let i = 0; i + 1 < pick.length; i++) tube(P.green, [e(pick[i], h), e(pick[i + 1], h)], [0.05, 0.05], 3)
  for (let i = 0; i + 1 < L.length; i++) for (const k of [0, 0.5]) { const q = add(mul(e(L[i], 0), 1 - k), mul(e(L[i + 1], 0), k)); tube(P.green, [add(q, [0, 0, -0.1]), add(q, [0, 0, 1.1])], [i % 3 || k ? 0.03 : 0.055, i % 3 || k ? 0.03 : 0.055], 3) }
  // The gate across its upper end, and the beam under its edge.
  const x = (d: number, h: number): V3 => add(on(b, -off - d, dz), [0, 0, h]); for (const h of [0.14, 1.1]) tube(P.green, [x(0, h), x(w, h)], [0.05, 0.05], 3)
  for (let d = 0; d < w; d += 0.2) tube(P.green, [x(d, 0), x(d, 1.1)], [0.03, 0.03], 3)
}

/** The station: `t` along the track to the north-east, `u` across it to the north-west, from the middle of the track. */
function station(P: Parts, fine: boolean) {
  const e: V3 = [0.6089, 0.7932, 0], n: V3 = [-0.7932, 0.6089, 0], S = (t: number, u: number, z: number): V3 => add(M(387.96, -218.28, z), add(mul(e, t), mul(n, u)))
  const box = (p: Part, t0: number, t1: number, u0: number, u1: number, z0: number, z1: number, skip = '') => slab(p, S((t0 + t1) / 2, (u0 + u1) / 2, (z0 + z1) / 2), mul(e, (t1 - t0) / 2), mul(n, (u1 - u0) / 2), [0, 0, (z1 - z0) / 2], skip)
  const T0 = -6.85, T1 = 6.95, U0 = -5.62, U1 = 2.18, R = -1.72, RIDGE = 200.02, EAVE = 198.84, TH = 0.16, TOP = 196.08
  for (const u of [U0, U1]) {
    const q = [S(T0, u, EAVE), S(T1, u, EAVE), S(T1, R, RIDGE), S(T0, R, RIDGE)], d = q.map((c) => add(c, [0, 0, -TH])), g = Math.sign(u - R)
    poly(P.roof, q, Z); poly(P.deck, d, DOWN); poly(P.roof, [q[0], q[1], d[1], d[0]], mul(n, g))
    poly(P.roof, [q[1], q[2], d[2], d[1]], e); poly(P.roof, [q[3], q[0], d[0], d[3]], mul(e, -1))
  }
  // Two platforms, the pit between them for the track.
  for (const [u0, u1] of [[-5.1, -0.72], [0.72, 2.5]]) box(P.deck, T0 + 0.3, T1 - 0.2, u0, u1, DATUM, TOP, 'd')
  const under = (u: number) => EAVE + ((RIDGE - EAVE) * (u < R ? u - U0 : U1 - u)) / (u < R ? R - U0 : U1 - R) - TH, ts = fine ? [-6.2, 0, 6.3] : [-6.2, 6.3]
  for (const u of [-4.9, 1.85]) {
    for (const t of ts) box(P.rust, t - 0.11, t + 0.11, u - 0.11, u + 0.11, TOP, under(u) + 0.03, 'dD')
    if (fine) box(P.rust, T0 + 0.2, T1 - 0.2, u - 0.07, u + 0.07, under(u) - 0.22, under(u) - 0.02, 'D')
  }
  if (fine) for (const t of ts) box(P.rust, t - 0.07, t + 0.07, -4.85, 1.8, under(1.85) - 0.2, under(1.85) - 0.02)
  // Pendant lamps over the platforms.
  for (const t of fine ? [-4, 0, 4] : [-3, 3]) for (const u of [-2.6, 1]) {
    if (fine) { tube(P.rust, [S(t, u, under(u)), S(t, u, 198.05)], [0.05, 0.05], 3); tube(P.rust, [S(t, u, 198.12), S(t, u, 197.98)], [0.06, 0.2], 6) }
    tube(P.lamp, [S(t, u, 198), S(t, u, 197.92)], [0.18, 0.18], 5, true)
  }
}

/** A closed body: a side view (forward, up) drawn out to `hw` either side. */
export const body = (p: Part, side: P2[], hw: number) => cutout(p, side, (u, v, w) => [u, w, v], hw, -hw)
/** Three little wheels on a dark plate at either rail, and the axle between them. */
function bogie(p: Part, x: number) {
  slab(p, [x, 0, 0.08], [0.06, 0, 0], [0, HALF + 0.1, 0], [0, 0, 0.05], 'bB')
  for (const s of [1, -1]) {
    cutout(p, [[x - 0.16, 0.13], [x - 0.05, -0.16], [x + 0.05, -0.16], [x + 0.16, 0.13]], (u, v, w) => [u, s * w, v], HALF + 0.12)
    for (const d of [0.12, -0.12]) tube(p, [[x + d, s * (HALF - 0.04), 0.09], [x + d, s * (HALF + 0.11), 0.09]], [0.09, 0.09], 6, true)
  }
}
/** Miler's family car: one bench for two in a tub between the rails, its bogie behind it. x forward, y left, z up from the rails. */
export const PITCH = 1.42
export function tub(upper: Part, stripe: Part, lower: Part, black: Part, lead: boolean) {
  body(lower, [[-0.6, 0.3], [-0.12, 0.28], [0, 0.12], [0.5, 0.12], [0.62, 0.3], [0.64, 0.5], [-0.62, 0.5]], 0.42)
  slab(stripe, [0.01, 0, 0.53], [0.65, 0, 0], [0, 0.44, 0], [0, 0, 0.035])
  // The seat's block with its wings, and the cowl over the knees.
  body(upper, [[-0.62, 0.56], [-0.18, 0.56], [-0.24, 0.94], [-0.32, 1], [-0.58, 0.96], [-0.64, 0.86]], 0.42)
  body(upper, [[0.2, 0.56], [0.64, 0.56], [0.6, 0.76], [0.46, 0.9], [0.26, 0.94], [0.18, 0.88]], 0.42)
  slab(black, [0, 0, 0.6], [0.19, 0, 0], [0, 0.36, 0], [0, 0, 0.04], 'dbBA'); slab(black, [-0.19, 0, 0.78], [0.03, 0, 0], [0, 0.34, 0], [-0.03, 0, 0.17], 'dbBa')
  tube(black, [[0.17, 0.36, 0.9], [0.17, -0.36, 0.9]], [0.035, 0.035], 4, 'both')
  slab(black, [-0.45, 0, 0.2], [0.42, 0, 0], [0, 0.1, 0], [0, 0, 0.07], 'aAD')
  bogie(black, -PITCH / 2); if (lead) bogie(black, PITCH / 2)
}
const GOLD = finish('wilderness-car', 0xe0b04c), CRIMSON = finish('wilderness-stripe', 0xc23a44), ORANGE = finish('wilderness-orange', 0xdd7f38), BLACK = finish('wilderness-black', 0x2b2c2e)
function car(lead: boolean): CarParts {
  const [upper, stripe, lower, black] = Array.from({ length: 4 }, () => new Part())
  tub(upper, stripe, lower, black, lead)
  return [{ part: upper, material: GOLD }, { part: stripe, material: CRIMSON }, { part: lower, material: ORANGE }, { part: black, material: BLACK }]
}

if (import.meta.main) {
  const F = measured(ROWS, O, 6), C = F.filter((_, i) => i % 2 === 0), top = F.reduce((b, f, i) => (f.p[2] > F[b].p[2] ? i : b), 0)
  report(F, top, frameAt(F, 104), [0.015, 0.001])
  for (const fine of [false, true]) {
    const P = parts()
    if (fine) ladder(P.green, F); else broadTrack(P.green, P.green, C, { W: 1, keel: 0.86, depth: 0.2, deg: 16 })
    supports(P, C, fine); lift(P, C, fine); station(P, fine)
    for (const [k] of MATS) { const q = P[k].pos; for (let i = 1; i < q.length; i += 3) q[i] = Math.max(0, q[i]) }
    const used = MATS.filter(([k]) => P[k].triangles), out = new URL(`../models/carowinds-wilderness-run${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    const rest = car(false), run = fine ? train(F, [car(true), ...Array(5).fill(rest)], { start: 115.2, lift: 119.5, crest: F[top].s, brake: 104, creep: 1.5, chain: 1.6, losses: [0.015, 0.001], dwell: 8 }, { pitch: PITCH, base: 1, off: 0.05, twist: 1.5 }) : undefined
    if (run) console.log(run.report)
    const glb = writeGlb('Wilderness Run', used.map(([k, material]) => ({ part: P[k], material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, height: 4.9, trackLength: 127 }, run)
    await Bun.write(out, glb)
    console.log(`${fine ? 'detail' : 'low'}: ${MATS.reduce((s, [k]) => s + P[k].triangles, 0)} triangles, ${glb.length} bytes; ${used.map(([k, m]) => `${m.name} ${P[k].triangles}`).join(', ')}`)
  }
}
