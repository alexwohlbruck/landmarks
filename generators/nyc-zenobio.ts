/**
 * Zenobio, Luna Park's two-armed booster ride, Scream Zone, Coney Island:
 * procedural, CC0-1.0.
 * bun generators/nyc-zenobio.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the OSM
 * node node/8816101425 (attraction=amusement_ride, name=Zenobio), taken as
 * the foot of the tower, on the ground. Luna Park is level here, so
 * elevation 0.
 *
 * The ride: a single tall column carrying, at its head, a long arm that
 * turns end over end in a vertical plane, a gondola of seats at each end
 * that spins about its own axle. Luna Park's ride page
 * (lunaparknyc.com/rides/zenobio/) calls it "the towering, two-armed
 * Zenobio" and gives "130 feet in the air" (40 m) at the top of the swing;
 * Wikipedia ("Luna Park (Coney Island, 2010)") lists it as "a booster-type
 * ride".
 *
 * Evidence and what rests on it:
 *   the reach, 40 m at the top of the swing: published (above); the pivot at
 *     21 m and the arm at 2 x 18.5 m: estimated from that and from the
 *     proportions in "Sep 2019 02", where the arm's half-length is a little
 *     under the column's height;
 *   the slender lavender column with a box head, the long red truss arm
 *     with a round hub at the pivot, the yellow gondola cages at the ends:
 *     "Coney Island Brooklyn Sep 2019 02" (close crop, from the north-west)
 *     and "Sep 2019 17" (from the beach, due south, the arm broadside);
 *   the plane of the swing, east-west: both photos show the arm broadside
 *     from the south and from the north-west; estimated;
 *   the pose, the arm tilted 20 degrees (east end up): as in Sep 2019 02,
 *     chosen because it reads as a moving arm; the ride also parks level.
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 *   "Coney Island Brooklyn Sep 2019 02", "Sep 2019 17", Epicgenius,
 *     CC BY-SA 4.0
 * Look-only: none.
 *
 * Style: the truss arm is a solid tapered beam (a lattice would shimmer);
 * each gondola is a plain drum.
 * Night: the arm carries running lights in the photos, but no open night
 * photo shows how it is lit, so nothing glows.
 *
 * It moves (see "Animation" in STYLE.md), one ride in 50 s: it stands 4 s,
 * the arm turns end over end, 7 turns at 13 rpm, and stops in the same pose.
 * That is 25 m/s at the gondolas' axles and 27 m/s (61 mph) at their outer
 * edge; Luna Park says over 60 mph and Coaster.cloud 96 km/h, and Fabbri's
 * 40 m Booster, the same type, runs at 11 rpm. The gondolas are not driven:
 * they hang heavy side down and somersault as the arm throws them (the park
 * promises somersaults). Estimated: the ride's length, the way it turns
 * (the high east end goes over to the west), and how freely the gondolas swing.
 *
 * Doubts: the pivot height and arm length (from the published reach and
 * photo proportions); the swing plane; the loading deck at the foot, which
 * no open photo shows (left out).
 */
import { Part, cross, sub, writeGlb, type ChannelSpec, type NodeSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { about, keyTimes, smooth, topRate, turned } from './ride-motion'

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

/** A square ring centred on (cx, cy) at height z, half-width h, chamfered by c, CCW from above. */
function ring(cx: number, cy: number, z: number, h: number, c = 0): V3[] {
  if (c <= 0) return [[cx - h, cy - h, z], [cx + h, cy - h, z], [cx + h, cy + h, z], [cx - h, cy + h, z]]
  const k = h - c
  return [[cx - k, cy - h, z], [cx + k, cy - h, z], [cx + h, cy - k, z], [cx + h, cy + k, z], [cx + k, cy + h, z], [cx - k, cy + h, z], [cx - h, cy + k, z], [cx - h, cy - k, z]]
}
function prism(p: Part, rings: V3[][]) {
  p.loft(rings)
  p.cap(rings[rings.length - 1], true)
  p.cap(rings[0], false)
}
/**
 * A closed solid from a list of cross-sections along an axis: each section
 * is a ring of points in the same order; the ends are capped. The winding is
 * set by the face normals pointing away from the section's centre.
 */
function tube(p: Part, secs: V3[][]) {
  const n = secs[0].length
  const centre = (s: V3[]) => mul(s.reduce((a, b) => add(a, b), [0, 0, 0] as V3), 1 / s.length)
  for (let k = 0; k < secs.length - 1; k++) {
    const c = centre([...secs[k], ...secs[k + 1]])
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = secs[k][i], b = secs[k][j], d = secs[k + 1][i], e = secs[k + 1][j]
      const f = cross(sub(b, a), sub(d, a)), out = sub(a, c)
      if (f[0] * out[0] + f[1] * out[1] + f[2] * out[2] >= 0) { p.tri(a, b, d); p.tri(b, e, d) }
      else { p.tri(a, d, b); p.tri(b, d, e) }
    }
  }
  for (const [s, other] of [[secs[0], secs[1]], [secs[secs.length - 1], secs[secs.length - 2]]]) {
    const c = centre(s), away = sub(c, centre(other))
    for (let i = 0; i < n; i++) {
      const a = s[i], b = s[(i + 1) % n], f = cross(sub(a, c), sub(b, c))
      if (f[0] * away[0] + f[1] * away[1] + f[2] * away[2] >= 0) p.tri(c, a, b)
      else p.tri(c, b, a)
    }
  }
}
/** A drum (short cylinder) centred on c with its axle along unit `ax`. */
function drum(p: Part, c: V3, ax: V3, r: number, w: number, seg = 14) {
  const ref: V3 = Math.abs(ax[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
  const u = unit(cross(ax, ref)), v = cross(ax, u)
  const circle = (o: number) => Array.from({ length: seg }, (_, i) => {
    const t = (i / seg) * 2 * Math.PI
    return add(add(c, mul(ax, o)), add(mul(u, r * Math.cos(t)), mul(v, r * Math.sin(t))))
  })
  tube(p, [circle(-w / 2), circle(w / 2)])
}

// ------------------------------------------------------------- the tower ---
const PIVOT = 21
const base = new Part(), column = new Part()
// The footing is 0.5 m high: the gondolas pass 0.8 m over the ground beside it.
prism(base, [ring(0, 0, 0, 2.2, 0.3), ring(0, 0, 0.5, 2.2, 0.3)])
prism(column, [ring(0, 0, 0.5, 1.1, 0.25), ring(0, 0, PIVOT - 1.6, 0.8, 0.2)])
// The head: the drive housing the arm turns on, its axle to the south.
prism(column, [ring(0, -0.2, PIVOT - 1.6, 1.25, 0.25), ring(0, -0.2, PIVOT + 1.4, 1.25, 0.25)])

// --------------------------------------------------------------- the arm ---
// Authored about the pivot (the node's origin), on the south face of the head.
// The arm's plane stands 2.9 m south of the column's axis, so the 3 m
// gondolas clear the 2.2 m column as the arm turns through vertical.
const ARM = 18.5, TILT = (20 * Math.PI) / 180, Y0 = -2.9
const arm = new Part(), gondolas = [new Part(), new Part()]
const along: V3 = [Math.cos(TILT), 0, Math.sin(TILT)], across: V3 = [-Math.sin(TILT), 0, Math.cos(TILT)]
const pt = (s: number, y: number, h: number): V3 => add(add(mul(along, s), mul(across, h)), [0, Y0 + y, 0])
// A box beam, 1.3 m deep at the hub tapering to 0.7 m at the ends, 0.8 m wide.
const sec = (s: number) => {
  const h = 0.65 - (0.3 * Math.abs(s)) / ARM
  return [pt(s, -0.4, -h), pt(s, 0.4, -h), pt(s, 0.4, h), pt(s, -0.4, h)]
}
tube(arm, [sec(-ARM), sec(-ARM / 2), sec(0), sec(ARM / 2), sec(ARM)])
// The round hub on the pivot.
drum(arm, [0, Y0 + 0.1, 0], [0, 1, 0], 2.1, 1.0, 16)
// The gondolas: a drum of seats across each end, spinning on an axle along y.
// Each is authored about its axle.
for (const p of gondolas) drum(p, [0, 0, 0], [0, 1, 0], 1.7, 3.0, 14)
// The axle from the head through the hub.
drum(column, [0, -1.9, PIVOT], [0, 1, 0], 0.45, 1.6, 8)

// ---------------------------------------------------------------- output ---
const parts = [
  { part: column, material: finish('zenobio-lavender', 0x9a88c4) },
  { part: base, material: PALETTE.roof },
]
const nodes: NodeSpec[] = [{
  name: 'arm',
  translation: [0, 0, PIVOT],
  parts: [{ part: arm, material: finish('zenobio-red', 0xbf4546) }],
}, ...[-ARM, ARM].map((s, k): NodeSpec => ({
  name: `gondola-${k + 1}`, parent: 0, translation: pt(s, 0, 0), parts: [{ part: gondolas[k], material: finish('zenobio-yellow', 0xe2b13f) }],
}))]
// The ride. A gondola is a pendulum on the arm's end, its weight OFF from the
// axle: gravity and the arm's own turning pull it, its bearing drags a little.
const LOOP = 50, TURNS = 7, STEP = 0.05, SUB = 20
const run = { start: 4, up: 9, down: 9, end: 45 }
const swung = (t: number) => turned(run, TURNS, t) // anticlockwise seen from the south
const tumble = (side: number) => {
  const OFF = 0.35, GYR2 = 1.1, DRAG = 0.5, dt = STEP / SUB, e = 1e-3
  const x = (t: number) => side * ARM * Math.cos(TILT + swung(t)), z = (t: number) => side * ARM * Math.sin(TILT + swung(t))
  const second = (f: (t: number) => number, t: number) => (f(t + e) - 2 * f(t) + f(t - e)) / (e * e)
  const out = [0]
  let a = 0, w = 0
  for (let i = 1; i <= LOOP / STEP; i++) {
    for (let k = 0; k < SUB; k++) {
      const t = (i - 1) * STEP + k * dt, rate = (swung(t + e) - swung(t - e)) / (2 * e)
      // The weight hangs at (sin a, -cos a) OFF from the axle.
      w += dt * ((-OFF * (Math.cos(a) * second(x, t) + Math.sin(a) * (9.81 + second(z, t)))) / GYR2 - DRAG * (w - rate))
      a += w * dt
    }
    out.push(a)
  }
  // It ends hanging as it began; the last of its swing is braked away.
  const whole = Math.round(a / (2 * Math.PI)) * 2 * Math.PI
  return out.map((v, i) => { const k = smooth((i * STEP - (LOOP - 5)) / 4.5); return v + (whole - v) * k })
}
const tumbles = [-1, 1].map(tumble), own = tumbles.map((v) => (t: number) => v[Math.round(t / STEP)] - swung(t))
const times = keyTimes(LOOP, STEP, 0.03, [swung, ...own])
const channels: ChannelSpec[] = [
  { node: 0, path: 'rotation', values: times.map((t) => about([0, -1, 0], swung(t))) },
  ...own.map((f, k): ChannelSpec => ({ node: k + 1, path: 'rotation', values: times.map((t) => about([0, -1, 0], f(t))) })),
]
const triangles = [...parts, ...nodes.flatMap((n) => n.parts)].reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Zenobio', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
  bearing: 0, elevation: 0, height: Math.round((PIVOT + ARM * Math.sin(TILT) + 1.7) * 10) / 10, reach: 40, osm: 'node/8816101425',
}, { nodes, animation: { name: 'ride', times, channels } })
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/nyc-zenobio.glb', import.meta.url).pathname
await Bun.write(out, glb)
const top = PIVOT + ARM * Math.sin(TILT) + 1.7
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; top of the posed arm ${top.toFixed(1)} m, full reach ${(PIVOT + ARM + 1.7).toFixed(1)} m; ${times.length} keys, ${((topRate(run, TURNS) * 30) / Math.PI).toFixed(1)} rpm, somersaults ${tumbles.map((v) => (v[v.length - 1] / 2 / Math.PI).toFixed(0)).join(' and ')}`)
