/**
 * Slingshot (Sling Shot), Luna Park's reverse-bungee ride, Scream Zone,
 * Coney Island: procedural, CC0-1.0.
 * bun generators/nyc-slingshot.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the OSM
 * node node/8816101426 (attraction=amusement_ride, name=Slingshot), taken as
 * the midpoint between the two masts, on the ground. Luna Park is level
 * here, so elevation 0.
 *
 * The ride: two tall, thin lattice masts with bungee cords from their heads
 * down to an open ball capsule held on a launch pad between them; released,
 * the ball is flung up between the masts. Luna Park's ride page
 * (lunaparknyc.com/rides/sling-shot/) gives "over 150 feet into the sky"
 * (46 m) for the riders.
 *
 * Evidence and what rests on it:
 *   masts' spacing, about 18 m, on an east-west line: Commons "Coney Island
 *     Brooklyn Sep 2019 17" (from the beach, due south: the masts stand well
 *     apart, side by side) and "Jul 2019 75" (from the boardwalk at West
 *     12th Street), scaled against the Wonder Wheel (46 m) beside them; the
 *     NAIP orthophoto shows two long mast shadows about 16 m apart. Estimated;
 *   mast height 46 m: the Sep 2019 17 photo against the Wonder Wheel at a
 *     similar distance (estimated, ±4 m), consistent with the published
 *     150 ft ride height;
 *   the masts' colour bands (teal-green foot, a long red shaft, an orange
 *     head), the small square head, the cords: "Sep 2019 02" (close crop)
 *     and "Jul 2019 75";
 *   the launch pad and the capsule's size (about 3 m): estimated from the
 *     ride type; no open photo shows the pad close up.
 * Lidar (USGS NY_NewYorkCity, 2017) would show the masts, but thin lattice
 * masts give too few returns to measure; not used.
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 *   "Coney Island Brooklyn Sep 2019 02", "Sep 2019 17", "Jul 2019 75",
 *     Epicgenius, CC BY-SA 4.0
 * Look-only: none.
 *
 * It moves (see "Animation" in STYLE.md), one shot in 48 s: the ball stands
 * on its pad for 4 s, is let go, flies to 46.5 m (published: a little over
 * 150 ft, 45.7 m), bounces between the masts with each swing smaller, and is
 * let down to the pad again. It moves as a weight on springs does: 4.2 s a
 * bounce, thrown up at 5.5 g and at most 119 km/h, against the 90 mph
 * (145 km/h) the park claims, which over the same height would take 8 g. The
 * cords are telescopes: each is six rigid pieces that slide over one another
 * as it shortens, pinned at the mast head and at the ball, always straight
 * and taut. Left out: the ball's tumbling, which nothing on a plain ball
 * would show. Estimated: the bounce's period, how fast it dies away, and the
 * lowering.
 *
 * Style: each lattice mast is a solid, slightly tapered square shaft in its
 * three paint bands (lattice would shimmer); the bungee cords are drawn
 * as two bold 0.3 m cords a side, far thicker than real, so the V reads.
 *
 * Doubts: the masts' exact height and spacing (from photos only); which way
 * the pad and the operator's booth face; whether the west mast is taller
 * (it looks so in both photos, which may be perspective; drawn equal, as
 * the ride type has equal masts); the capsule's colours.
 */
import { Part, cross, sub, writeGlb, type ChannelSpec, type NodeSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { about, keyTimes, smooth } from './ride-motion'

const foot = new Part(), shaft = new Part(), head = new Part(), ball = new Part(), pad = new Part()

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

/** A square ring centred on (cx, cy) at height z, half-width h, chamfered by c, CCW from above. */
function ring(cx: number, cy: number, z: number, h: number, c = 0): V3[] {
  if (c <= 0) return [[cx - h, cy - h, z], [cx + h, cy - h, z], [cx + h, cy + h, z], [cx - h, cy + h, z]]
  const k = h - c
  return [[cx - k, cy - h, z], [cx + k, cy - h, z], [cx + h, cy - k, z], [cx + h, cy + k, z], [cx + k, cy + h, z], [cx - k, cy + h, z], [cx - h, cy + k, z], [cx - h, cy - k, z]]
}
/** A closed prism between rings (same corner count), capped top and bottom. */
function prism(p: Part, rings: V3[][]) {
  p.loft(rings)
  p.cap(rings[rings.length - 1], true)
  p.cap(rings[0], false)
}
/** A box from (x0, y0, z0) to (x1, y1, z1). */
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  prism(p, [r(z0), r(z1)])
}
/** A round rod from a to b, smooth-shaded. */
function rod(p: Part, a: V3, b: V3, r: number, sides = 6) {
  const ax = unit(sub(b, a)), ref: V3 = Math.abs(ax[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
  const u = unit(cross(ax, ref)), v = cross(ax, u)
  for (let k = 0; k < sides; k++) {
    const t0 = (k / sides) * 2 * Math.PI, t1 = ((k + 1) / sides) * 2 * Math.PI
    const d0 = add(mul(u, Math.cos(t0)), mul(v, Math.sin(t0))), d1 = add(mul(u, Math.cos(t1)), mul(v, Math.sin(t1)))
    const a0 = add(a, mul(d0, r)), a1 = add(a, mul(d1, r)), b0 = add(b, mul(d0, r)), b1 = add(b, mul(d1, r))
    p.tri(a0, a1, b1, undefined, undefined, undefined, [d0, d1, d1])
    p.tri(a0, b1, b0, undefined, undefined, undefined, [d0, d1, d0])
  }
}
/** A UV sphere, smooth-shaded. */
function sphere(p: Part, c: V3, r: number, seg = 12, rings = 8) {
  const at = (i: number, j: number): V3 => {
    const th = (j / rings) * Math.PI, ph = (i / seg) * 2 * Math.PI
    return [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)]
  }
  for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) {
    const n00 = at(i, j), n10 = at(i + 1, j), n01 = at(i, j + 1), n11 = at(i + 1, j + 1)
    const P = (n: V3) => add(c, mul(n, r))
    if (j > 0) p.tri(P(n00), P(n01), P(n10), undefined, undefined, undefined, [n00, n01, n10])
    if (j < rings - 1) p.tri(P(n10), P(n01), P(n11), undefined, undefined, undefined, [n10, n01, n11])
  }
}

// ------------------------------------------------------------- the masts ---
const SPAN = 18, H = 46
const FOOT_TOP = 14, SHAFT_TOP = 33 // bands at about 30% and 71% of the height, as in Sep 2019 02
const halfAt = (z: number) => 0.75 - (0.3 * z) / H // 1.5 m wide at the foot, 0.9 m at the head
for (const x of [-SPAN / 2, SPAN / 2]) {
  const r = (z: number) => ring(x, 0, z, halfAt(z), 0.18)
  // A concrete footing, then the three paint bands.
  box(pad, x - 1.6, -1.6, 0, x + 1.6, 1.6, 0.6)
  foot.loft([r(0.6), r(FOOT_TOP)])
  shaft.loft([r(FOOT_TOP), r(SHAFT_TOP)])
  head.loft([r(SHAFT_TOP), r(H - 1.4)])
  // The head: a square block the cords hang from, a little wider than the mast.
  prism(head, [ring(x, 0, H - 1.4, 0.85, 0.15), ring(x, 0, H, 0.85, 0.15)])
}

// ----------------------------------------------- the pad and the capsule ---
// The launch pad between the masts, with the ball held on it.
box(pad, -3.2, -2.4, 0, 3.2, 2.4, 0.8)
const BR = 1.5, BC: V3 = [0, 0, 0.8 + BR + 0.2]
sphere(ball, [0, 0, 0], BR) // about its centre, its node's origin
// The cradle under the ball.
box(pad, -0.9, -0.9, 0.8, 0.9, 0.9, 1.15)

// --------------------------------------------------------- bungee cords ---
// Two cords a side, from the mast head down to the ball's sides: the V.
// A side's two cords are cut into pieces, each its own node on the straight
// line from the mast head to the ball: the first stays at the head, the last
// at the ball, the others spread evenly. A piece is no longer than the cord at
// its shortest, with the ball level with the head.
const PIECES = 6, HEAD: V3 = [SPAN / 2 - 0.4, 0, H - 0.8], END: V3 = [BR * 0.8, 0, BC[2] + 0.3]
const reach = (rise: number): V3 => [END[0] - HEAD[0], 0, END[2] + rise - HEAD[2]] // the east cord, head to ball
const REST = Math.hypot(...reach(0))

// The shot: a weight on springs, let go from the pad and dying away about
// MIDDLE, which sinks to the pad again as the ball is let down.
const LOOP = 48, GO = 4, MIDDLE = 23.8, RATE = 1.5, LOSS = 0.0776
const rise = (t: number) => {
  const s = Math.max(0, t - GO), down = 1 - smooth((t - 27) / 18)
  return MIDDLE * down * (1 - Math.exp(-LOSS * s) * (Math.cos(RATE * s) + (LOSS / RATE) * Math.sin(RATE * s)))
}
const lean = (t: number) => { const r = reach(rise(t)), r0 = reach(0); return Math.atan2(r[2], -r[0]) - Math.atan2(r0[2], -r0[0]) }
const long = (t: number) => Math.hypot(...reach(rise(t)))
const times = keyTimes(LOOP, 0.05, 0.05, [(t) => lean(t) * 10], [rise, long])
const CORD = finish('slingshot-cord', 0x4a4f57)
const nodes: NodeSpec[] = [{ name: 'capsule', translation: BC, parts: [{ part: ball, material: finish('slingshot-capsule', 0x4f6fa8) }] }]
const channels: ChannelSpec[] = [{ node: 0, path: 'translation', values: times.map((t): V3 => [0, 0, BC[2] + rise(t)]) }]
for (const s of [-1, 1]) for (let i = 0; i < PIECES; i++) {
  // Each piece is authored about its middle, as it lies at rest.
  const way = (t: number): V3 => { const r = reach(rise(t)); return mul([s * r[0], 0, r[2]], 1 / long(t)) }
  const middle = (t: number): V3 => add([s * HEAD[0], 0, HEAD[2]], mul(way(t), REST / PIECES / 2 + (i * (long(t) - REST / PIECES)) / (PIECES - 1)))
  const p = new Part(), half = mul(way(0), REST / PIECES / 2)
  for (const dy of [-0.55, 0.55]) {
    const y = (k: number) => dy * (1 - (0.2 * k) / PIECES)
    rod(p, add(mul(half, -1), [0, y(i), 0]), add(half, [0, y(i + 1), 0]), 0.16, 5)
  }
  const node = nodes.push({ name: `cords-${s < 0 ? 'west' : 'east'}-${i + 1}`, translation: middle(0), parts: [{ part: p, material: CORD }] }) - 1
  channels.push({ node, path: 'translation', values: times.map(middle) }, { node, path: 'rotation', values: times.map((t) => about([0, 1, 0], s * lean(t))) })
}
if (Math.min(...times.map(long)) < REST / PIECES) throw new Error('a piece of cord is longer than the cord')

// ---------------------------------------------------------------- output ---
const parts = [
  { part: foot, material: finish('slingshot-teal', 0x4f9a93) },
  { part: shaft, material: finish('slingshot-red', 0xc8453d) },
  { part: head, material: finish('slingshot-orange', 0xe39a3b) },
  { part: pad, material: PALETTE.roof },
]
const triangles = [...parts, ...nodes.flatMap((n) => n.parts)].reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Slingshot', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
  bearing: 0, elevation: 0, height: H, osm: 'node/8816101426',
}, { nodes, animation: { name: 'shot', times, channels } })
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/nyc-slingshot.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes, ${times.length} keys, ball centre up to ${(BC[2] + Math.max(...times.map(rise))).toFixed(1)} m`)
