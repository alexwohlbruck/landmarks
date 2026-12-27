/**
 * Circus Coaster, Luna Park, Coney Island, New York: procedural, CC0-1.0.
 * bun generators/nyc-circus-coaster.ts
 * Writes models/nyc-circus-coaster.glb and models/nyc-circus-coaster.detail.glb.
 *
 * Zamperla family coaster of 2010. In ride order: station on the east side, the
 * low south turn, the lift north up the west side under its hoops, the crest,
 * the north turn, the diagonal south-west, the south helix one and a half times
 * round and down, the low diagonal back north under the first, and the low north
 * turn home.
 *
 * Frame: x east, y north, z up, metres; bearing 0; origin at the anchor
 * (40.5739101 N, 73.9788216 W), as before. z = 0 here is the ride's own ground;
 * the written model stands LOW higher, its feet run down to y = 0.
 *
 * Measured. The lidar of 2014 (USGS 3DEP, NY_NewYorkCity, public domain) holds
 * the lift, the upper turns, the diagonal and the helix, in every class; one
 * closed curve was fitted to it. The lowest track, under 1 m, is read off the
 * aerials of 2016 to 2024 (New York State ITS orthoimagery, public); its heights
 * are estimated. Track drawn 177 m (published 574.2 ft, 175 m). Rails at 6.9 m on the crest; the published
 * 29.5 ft (9 m) is about the height of the hoops over it, 10 m.
 *
 * Against the old model: it drew one figure of eight of 88 m with the station in
 * the middle. The helix goes round twice, the station is a straight along the
 * east side, and the low loops under the lift and the north turn were missing.
 *
 * Also measured: the hoops' height, the platform, the operator's booth.
 * Estimated: the posts (goal posts where one track runs under another, as in the
 * photo), the lean in the bends (15 to 30 degrees in the lidar).
 *
 * Night: the bulbs on the lift's hoops glow. No name sign of the ride's own is
 * known beyond the rules panel by the queue; it is left out.
 *
 * Published: rcdb.com/9254. Plan checked against OpenStreetMap (ODbL),
 * way/952516015.
 * Photos (Flickr), all evidence: "Circus Coaster at Luna Park Coney Island"
 * (4860625078) and "... 2010" (4860004489), milst1, CC BY-SA 2.0.
 *
 * Left out: the train of circus wagons, fences, panels.
 */
import { add, mul, slab, unit } from './heidepark-krake'
import { Part, sub, type V3 } from './mesh'
import { alongKeys, band, box, Frame, handrail, hoop, ladder, rod } from './nyc-luna-plan'
import { hang, off, raise, save, sections, type Hang } from './nyc-soarin-eagle'
import { report, type Ride } from './nyc-tonys-express'
import { finish } from './palette'

/** The ride's ground over the lowest map ground under it (tools/terrain.ts check). */
const LOW = 0.3
/** The rails' top about every 3.3 m in ride order: x, y and height over the ground, from the lidar and, below 1 m, the aerials. */
const KEYS: number[][] = [
  [6.21, 2, 0.9], [6.2, -1.74, 0.81], [6.14, -5.48, 0.71], [5.61, -9.19, 0.62], [4.35, -13, 0.59], [1.9, -15.15, 0.6], [-1.3, -15.4, 0.6], [-4.15, -13.6, 0.59],
  [-5.32, -9.77, 0.61], [-5.55, -6.07, 1.18], [-4.9, -2.55, 2.21], [-4.06, 0.8, 3.66], [-4.05, 4.25, 5.22], [-3.7, 7.63, 6.61], [-2.9, 11.06, 6.71], [-1.29, 13.27, 5.92],
  [1.4, 14.18, 5.45], [4.32, 13.33, 5.23], [6.41, 11.02, 4.88], [6.78, 8.04, 4.46], [5.37, 5.52, 3.72], [2.74, 2.85, 2.46], [0.81, 0.7, 2.58], [-1.59, -1.97, 4.09],
  [-4.16, -4.68, 4.61], [-5.71, -7.95, 4.47], [-5.48, -11.88, 4.34], [-3.9, -14.49, 4.26], [-1.06, -15.73, 4.17], [2.04, -15.33, 4.07], [4.22, -13.14, 3.95], [4.86, -10.23, 3.81],
  [3.53, -6.81, 3.66], [1.35, -5.22, 3.68], [-1.54, -5.38, 3.45], [-3.41, -6.6, 3.35], [-4.35, -8.64, 3.31], [-3.87, -11.74, 3.02], [-2.22, -13.31, 2.55], [0.04, -13.67, 1.94],
  [2.03, -12.7, 1.37], [3.03, -10.75, 1.04], [2.73, -7.02, 0.81], [1.35, -3.55, 0.8], [-0.14, -0.11, 0.8], [-1.55, 3.35, 0.8], [-2.85, 6.87, 0.86], [-2.76, 10.44, 1.23],
  [-1.04, 12.71, 1.63], [1.68, 13.59, 1.84], [3.82, 13, 1.83], [5.96, 10.92, 1.37], [6.5, 8.06, 1.04], [6.25, 4.24, 0.96],
]
const WAY: Ride = { half: 0.5, high: 1.2, wide: 0.52, deep: 0.3 }, LOST = 0.02
const S = alongKeys(KEYS), LIFT = S[10], CREST = S[13] + 1.5, BRAKE = S[43]

interface Parts { red: Part; cream: Part; blue: Part; deck: Part; bulb: Part }

function frame(P: Parts, F: Hang[], fine: boolean) {
  const R = new Frame(P.cream, F, fine, WAY, fine ? 4 : 3, P.cream)
  R.posts(fine ? 2.9 : 4, fine ? 0.14 : 0.18, 0.75, false, 0.6)
  R.done()
  // The frame on the ground: spokes from the middle of both loops.
  for (const [x, y, r, n, t] of [[1.9, 9.1, 4.7, 12, 0], [-0.4, -10.7, 4.2, 12, 0.13]]) {
    if (fine) box(P.cream, x - 0.35, x + 0.35, y - 0.35, y + 0.35, 0, 0.3, 'd')
    for (let k = 0; k < n; k++) { const a = ((k + t) / n) * 2 * Math.PI, d: V3 = [Math.cos(a), Math.sin(a), 0]; slab(P.cream, [x + (d[0] * r) / 2, y + (d[1] * r) / 2, 0.08], mul(d, r / 2), [-d[1] * 0.08, d[0] * 0.08, 0], [0, 0, 0.08], 'daA') }
  }
}
function lift(P: Parts, F: Hang[], fine: boolean) {
  const L = F.filter((f) => f.s > LIFT && f.s < CREST), flat = (f: Hang): V3 => unit([f.left[0], f.left[1], 0]), K = sections(L, 12, 4).slice(0, -1)
  K.push(L[L.length - 1])
  // The stair on the riders' left, up to a landing at the crest.
  const at = (f: Hang, l: number, u: number) => add(f.p, add(mul(flat(f), l), [0, 0, u]))
  for (let i = 0; i + 1 < K.length; i++) { const a = at(K[i], 1.15, -0.1), b = at(K[i + 1], 1.15, -0.1); slab(P.cream, mul(add(a, b), 0.5), mul(sub(b, a), 0.5), mul(flat(K[i]), 0.32), [0, 0, 0.06]) }
  if (fine) handrail(P.blue, K.map((f) => at(f, 1.44, -0.04)))
  // Five hoops of bulbs over the track and the stair.
  const n = fine ? 5 : 4
  for (let k = 0; k < n; k++) {
    const f = L[Math.round(((L.length - 1) * (k + 0.35)) / n)], r = fine ? 0.06 : 0.1, a = at(f, 1.6, 0), b = at(f, -0.95, 0), h = 2.1
    for (const q of [a, b]) rod(P.cream, [q[0], q[1], f.p[2] - 0.35], add(q, [0, 0, h]), r, 3)
    rod(P.cream, at(f, 1.6, -0.35), at(f, -0.95, -0.35), r, 3)
    hoop(P.cream, fine ? P.bulb : undefined, add(a, [0, 0, h]), add(b, [0, 0, h]), 1.05, r, fine ? 9 : 5)
  }
}
function station(P: Parts, fine: boolean) {
  // The checkered-plate platform east of the train, a strip on its west side, and steps at the south end.
  box(P.deck, 6.95, 8.4, -6.6, 5.8, 0, 0.95, 'd'); box(P.deck, 2.6, 5.45, -2.6, 1.4, 0, 0.95, 'd')
  for (const k of [0, 1]) box(P.deck, 7.1, 8.3, -6.95 - k * 0.35, -6.6 - k * 0.35, 0, 0.63 - k * 0.32, 'd')
  if (fine) { handrail(P.blue, [[8.32, -6.5, 0.95], [8.32, 5.7, 0.95]]); handrail(P.blue, [[2.7, 1.3, 0.95], [2.7, -2.5, 0.95]]) }
  // The operator's booth: navy posts and panels under a flat blue roof.
  const [x0, x1, y0, y1] = [2.85, 4.75, -2.2, 1], t = fine ? 0.07 : 0.1
  slab(P.blue, [(x0 + x1) / 2, (y0 + y1) / 2, 2.86], [(x1 - x0) / 2, 0, 0], [0, (y1 - y0) / 2, 0], [0, 0, 0.12])
  for (const x of [x0 + 0.2, x1 - 0.2]) for (const y of [y0 + 0.2, y1 - 0.2]) box(P.blue, x - t, x + t, y - t, y + t, 0.95, 2.75, 'dD')
  for (const y of [y0 + 0.2, y1 - 0.2]) box(P.blue, x0 + 0.2, x1 - 0.2, y - 0.03, y + 0.03, 1, 2, 'aA')
}

const COLOURS = { red: finish('circus-red', 0xd63f38), cream: finish('circus-cream', 0xe9e2d2), blue: finish('circus-blue', 0x35618c), deck: finish('circus-plate', 0xc4c7c6), bulb: finish('lamp-circus', 0xffe2a8) }
async function build(file: string, fine: boolean, tris: number, bytes: number, F: Hang[]) {
  const P = Object.fromEntries(Object.keys(COLOURS).map((k) => [k, new Part()])) as unknown as Parts
  if (fine) ladder(P.red, F, { gauge: 0.9, r: 0.07, tie: 0.8, deg: 8, zigzag: true }); else band(P.red, F, 15)
  frame(P, F, fine); lift(P, F, fine); station(P, fine)
  const parts = (Object.keys(COLOURS) as (keyof Parts)[]).filter((k) => P[k].triangles).map((k) => ({ part: P[k], material: COLOURS[k] }))
  raise(parts.map((q) => q.part), LOW)
  await save('Circus Coaster', file, parts, tris, bytes, { height: 10 + LOW, trackLength: 177 })
}
const F = hang(KEYS, { slow: [[BRAKE, CREST]], ease: 0.7, most: 28, lost: LOST })
if (process.env.DUMP) await Bun.write(process.env.DUMP, JSON.stringify(F))
report(F, WAY, LOST, BRAKE, 28)
await build('nyc-circus-coaster.glb', false, 3000, 150_000, F)
await build('nyc-circus-coaster.detail.glb', true, 9000, 450_000, F)
