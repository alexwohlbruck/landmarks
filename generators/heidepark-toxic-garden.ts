/**
 * Toxic Garden (until 2022 Limit), Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-toxic-garden.ts   (REPORT=1 for the element table)
 * Writes models/heidepark-toxic-garden.glb and its .detail.glb.
 *
 * Vekoma Suspended Looping Coaster (689 m Standard), 1999, renamed and rethemed
 * in 2023. Built with ./coaster-kit.ts (`inverted`; station, lift and brakes
 * from the profile, the ride between as one `path`) and helpers from
 * ./heidepark-krake.ts, which must be merged with or before this file. The
 * track, its roll and every support are then drawn here.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at ANCHOR. Track heights are the rails', over
 * the plaza at 73.5 m NHN; the riders hang 2.5 m under them and the spine runs
 * 0.95 m over them. The kit's datum is 73.2 m NHN, and feet run on 0.4 m under
 * the ground, so y = 0 is 72.8 m NHN.
 *
 * Ride order: station, lift south-east, falling right turn, roll over (half
 * loop, two half rolls, half loop), hill, sidewinder in front of the station,
 * right-hand helix, two in-line twists, right turn round the south end, brakes,
 * right turn into the station. Five inversions.
 *
 * Sources
 * - OpenStreetMap (ODbL): station way/129108254; track way/39363118,
 *   58202269, 58202270, 58202272 to 58202274, 129217687, 129217688, 504973983.
 *   Tagged very_inaccurate: right in order, 3 to 6 m off in place, so only the
 *   ride order is taken from it.
 * - LGLN (2017), DOM1 and DGM1, flown 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : plan and height of the track
 *   every 3 m, both ends of the half loops, station roof, the bracing 13.2 m up
 *   the lift columns, ground.
 * - LGLN (2026), DOP20 aerial, 2026-05-02, and the 2024-09-06 one, CC BY 4.0:
 *   plan, lift bents, walkways, station roofs, and today's colours: white
 *   track and violet columns (Big Loop's still read green in the same images).
 * - Published (en.wikipedia.org "Toxic Garden", de.wikipedia.org "Heide Park
 *   Resort"): 33.3 m high, 689 m long, 80 km/h, five inversions, element order.
 *
 * Photos (Wikimedia Commons), all from before the 2023 repaint, used for shape
 * - "Limitheidepark.jpg", mathias.apitz, CC BY 2.0, 2010: half loop, columns
 *   with their arms, lift, stairs, platform, from the south.
 * - "Limit Sidewinder.JPG", YanCoasterman, CC BY-SA 3.0, 2012: sidewinder,
 *   helix, plinths, station front.
 * - "Rollercoaster limit heide park germany.jpg", Boris23, public domain, 2003:
 *   lift head, drop.
 * - "Heidepark, Soltau - panoramio.jpg", frankenwagen, CC BY 3.0, 2006: the
 *   whole outline from across the lake.
 * Look-only: "Heide Park Limit.jpg", Stefan Scheer, GFDL 1.2.
 *
 * Measured: plan and rail heights, lift bents, station outline and roof height.
 * Published: height, length. Estimated: the far side of the half loops between
 * measured points; roll through the elements (from their type, eased); the
 * other columns' feet, placed beside the measured track where they clear the
 * trains; the storage track's shed (6.5 m, it is newer than the height model);
 * the violet's exact shade, off a few aerial pixels a column.
 * Drawn length is 655 m against 689 m published: the plan and heights are the
 * survey's, so the ride isn't stretched to fit.
 *
 * The close-up model moves (see "Animation" in STYLE.md): one of the ride's two
 * trains, ten cars of two seats side by side (published: rcdb.com/987.htm,
 * heide-park-world.de), runs round the track, empty. Its form is from
 * "Limitheidepark.jpg", "Limit Sidewinder.JPG" and "Heide Park Limit.jpg": a
 * yellow hood over and behind each pair of black seats, and a yellow beam back
 * to the next car. The same trains run today with new stickers, which no open
 * photo shows, so they are the plain yellow of the photos. Published: 80 km/h,
 * 1:36 to 1:50 a ride. Three columns' arms, which ran straight through a rail,
 * are bent round behind the track in that model. Estimated: the cars' spacing and sizes, scaled off the
 * photos against the track's gauge; the chain's pace.
 *
 * Left out: the second train, fences, the queue's pavilion, and the 2023 plant figures,
 * which no open photo shows. No open night photo: nothing is lit.
 * Doubts: which way the in-line twists turn (drawn to the right, from the
 * track's sideways swing in the aerials); the station's north side is not
 * photographed and is plain.
 */
import { buildCoaster, type CoasterKit, type TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import {
  FOOTING, ORIGIN, add, allFrames, along, catwalk, clear, cutAtDatum, dot, measured, mul, nearest, poly, report, ribbon, slab, terrain, toLonLat, tube, unit, walls,
  type P2,
} from './heidepark-krake'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'

/** DGM1, m NHN: rows south to north from y 115, columns west to east from x 180. */
const GROUND = {
  x0: 180, y0: 115, step: 10, base: 0,
  rows: [
    [73.3, 73.2, 73.3, 73.2, 73.5, 73.8, 73.3, 73.0, 73.2, 73.2, 73.1, 72.9, 73.0],
    [73.3, 73.2, 73.3, 73.3, 73.5, 73.6, 73.6, 73.5, 73.5, 73.4, 73.4, 73.1, 73.2],
    [73.2, 73.2, 73.0, 73.3, 73.5, 73.6, 73.5, 73.5, 73.5, 73.5, 73.5, 73.2, 73.4],
    [73.1, 72.9, 73.0, 73.3, 73.5, 73.5, 73.5, 73.5, 73.5, 73.5, 73.5, 73.3, 75.1],
    [73.1, 72.8, 73.4, 73.4, 73.6, 73.5, 73.6, 73.5, 73.6, 73.5, 73.5, 73.5, 74.6],
    [73.0, 73.4, 73.5, 73.5, 73.5, 73.5, 73.6, 73.6, 73.5, 73.6, 73.5, 73.6, 73.7],
    [73.1, 73.3, 73.5, 73.5, 73.5, 73.5, 73.6, 73.6, 73.6, 73.5, 73.6, 73.7, 73.8],
    [73.3, 73.5, 73.5, 73.3, 73.2, 73.4, 73.6, 73.6, 73.5, 73.8, 73.9, 73.9, 73.9],
    [73.5, 73.7, 73.7, 73.2, 73.2, 73.2, 73.3, 73.5, 74.0, 74.2, 74.1, 74.1, 74.0],
    [73.9, 74.1, 74.2, 73.3, 73.2, 73.0, 73.0, 74.4, 74.3, 74.3, 74.3, 74.2, 74.3],
    [74.6, 74.8, 74.6, 73.6, 74.7, 74.7, 74.7, 74.6, 74.6, 74.6, 74.4, 74.5, 74.5],
  ],
}
const gnd = terrain(GROUND)
/** The plaza under the ride, m NHN; every height below is over it. */
const PLAZA = 73.5

/** Park x, y and height of the rails over the plaza (the riders hang about 2.5 m under them). */
const HEAD: V3[] = [
  [216, 202.8, 4.7], [221, 199.2, 4.7], [227, 194.8, 4.7], [232.4, 190.9, 4.7], [235.4, 188.7, 5.1], [238.8, 186.2, 6.8], [248, 179.5, 13.3], [258, 172.2, 20.4], [268, 164.9, 27.5], [273.2, 161.1, 31.2], [276, 159.1, 32.3], [278.6, 157.2, 32.6],
]
const RIDE: V3[] = [
  // first drop, a falling right turn
  [280.6, 155.6, 32.4], [282.1, 153.8, 31.6], [283.4, 151.4, 29.9], [284.3, 148.6, 27.7], [284.8, 145.6, 25.6], [284.8, 142.4, 23.2], [284.4, 139.2, 20.4], [283.3, 136.2, 17.7], [281.6, 133.2, 15], [279.4, 130.5, 12.4], [276.7, 128.3, 10],
  [273.5, 126.6, 7.7], [270, 125.5, 5.9], [266.4, 125.2, 4.7], [262.8, 125.7, 3.8], [259.6, 126.9, 3.4], [256.6, 128.6, 3.2], [254.1, 130.6, 3.1], [252.2, 133, 3.1], [250.9, 135.7, 3.1], [249.7, 138.6, 3.2], [248.3, 141.4, 3.4], [246.7, 144.1, 3.8],
  // roll over: half loop, half roll, half roll, half loop
  [245, 146.6, 4.4], [243.3, 149.3, 5.3], [241.8, 152.3, 6.9], [240.7, 155.3, 9.4], [240.1, 157.8, 12.7], [240, 159.3, 16.2], [240.4, 159.1, 19.5], [241.3, 157.2, 21.9], [242.3, 154.4, 22.9], [243.6, 151.4, 22.6], [245.8, 148.7, 21.1],
  [249, 146.4, 19.4], [252, 144.7, 19.4], [254.8, 142.7, 21.0], [257.1, 140.2, 22.4], [258.7, 137.3, 22.9], [259.9, 134.6, 22.3], [260.7, 132.2, 20.2], [260.9, 130.7, 16.8], [260.4, 130.4, 13], [259.3, 131.2, 9.4], [257.8, 133.4, 6.3], [256.3, 136.6, 4.5], [255, 140, 4],
  // over the hill to the station
  [253.9, 143.3, 4.3], [252.9, 146.9, 5.2], [251.9, 150.6, 6.6], [251, 154, 8.4], [250, 156.9, 10.1], [248.7, 159.6, 11.4], [247.3, 162.3, 12.6], [245.9, 164.8, 13.6], [244.4, 167.4, 14.2], [242.8, 169.8, 14.4], [241, 172.1, 14], [239.3, 174.4, 13.5], [237.4, 176.6, 12.7], [235.2, 178.7, 11.5], [232.8, 180.6, 9.9], [230.5, 182.5, 8.1], [228.5, 184.2, 6.2], [226.4, 186.1, 4.4],
  // sidewinder: half loop, half corkscrew
  [224, 188.1, 3.2], [221.7, 189.9, 2.7], [219.3, 191.8, 3.1], [216.9, 193.6, 4.5], [214.6, 195.4, 7], [212.9, 196.9, 10.2], [212.1, 197.7, 13.5], [212.4, 197.6, 16.3], [213.9, 196.4, 18.3], [215.9, 194.6, 18.9], [217.8, 192.6, 18.6], [219.6, 190, 17.3], [220.6, 187.2, 15.2], [221.1, 184.2, 12.2], [220.9, 181.3, 9.2], [220.1, 178.6, 7.3], [218.4, 175.9, 6.9],
  // helix to the right
  [215.9, 173.5, 7.6], [212.9, 171.4, 8.8], [209.2, 169.5, 10.2], [205.4, 168.6, 11.3], [202, 169.3, 12], [199.3, 171.2, 12.3], [197.6, 174.3, 12.1], [196.9, 178, 11.2], [197.9, 181.2, 10.2], [199.9, 183.7, 9.1], [202.9, 185.3, 8.2], [206.5, 186, 7.9], [210.5, 185.4, 8.5], [214, 184.1, 9.5], [217.2, 182.2, 10.4],
  // two in-line twists
  [220.6, 179.6, 10.7], [223.4, 177.5, 10.5], [226.3, 175.7, 10], [229, 174.3, 9.7], [231.5, 173.3, 9.6], [234.2, 172.4, 9.6], [237, 171.1, 9.6], [239.9, 168.9, 9.5], [242.4, 166.5, 9.3], [245.2, 164.4, 8.9], [248, 163, 8.6], [251, 162, 8.5], [254, 161.2, 8.5], [257, 160.3, 8.7], [260.3, 159, 9.2],
  // carousel turn back past the lift hill
  [263.2, 157.6, 9.9], [266, 156.3, 10.2], [268.6, 154.6, 10.1], [270.9, 152.3, 9.6], [272.8, 149.6, 8.5], [274, 146.5, 7.2], [274.5, 143, 6], [274.5, 139.5, 5], [273.8, 136, 4.6], [272.3, 132.8, 5.2], [270, 130, 6.2], [267, 127.8, 7.6], [263.7, 126.6, 8.7], [260.3, 126.2, 9.4], [257, 126.6, 9.7], [253.9, 127.8, 9.6], [251.2, 129.8, 9], [248.7, 132.2, 7.8], [246.3, 134.7, 6.6], [243.6, 137.4, 5.6], [240.7, 140.2, 5], [237.8, 142.8, 5], [234.6, 145.2, 5.6], [231, 147.6, 6.7], [227.4, 149.8, 7.5],
]
const TAIL: V3[] = [
  [223.5, 152, 7.8], [219, 154.8, 7.8], [212, 159.6, 7.7], [205, 164.6, 7.6], [199, 169.1, 7.3], [194.8, 172.8, 6.9], [192.2, 176.4, 6.4], [191.4, 180.4, 6], [192.4, 184.2, 5.6], [195.5, 188.4, 5.5], [199.4, 193.3, 5.5], [203.6, 199.4, 5.3], [205.6, 202.4, 5], [208.4, 204.6, 4.8], [212, 204.9, 4.7],
]
/**
 * RIDE pushed out against its own curve: the kit smooths a path over a few
 * metres, which would cut every bend by 2.5 m² of curvature.
 */
const EASED: V3[] = RIDE.map((p, i) => {
  const all = [HEAD[HEAD.length - 1], ...RIDE, TAIL[0]], a = all[i], b = all[i + 2], u = Math.hypot(...sub(p, a)), v = Math.hypot(...sub(b, p))
  return [0, 1, 2].map((c) => p[c] - (2.5 * 2 * ((b[c] - p[c]) / v - (p[c] - a[c]) / u)) / (u + v)) as V3
})
const CHAIN: P2[] = [...HEAD, ...RIDE, ...TAIL].map(([x, y]) => [x, y])
const line = along(CHAIN)
const sOf = (i: number) => line.S[i]
const iRide = HEAD.length, iTail = HEAD.length + RIDE.length
const rel = (s: number, h: number) => { const [x, y] = line.at(s); return h + PLAZA - gnd(x, y) }

/**
 * Bank at points along the ride, degrees, + to the riders' left, 180 on their
 * heads; between them the roll follows the curve and is eased.
 */
const BANK: [number, number, number, number][] = [
  [278.6, 157.2, 32.6, 0], [283.4, 151.4, 29.9, -28], [284.8, 142.4, 23.2, -48], [279.4, 130.5, 12.4, -62], [270, 125.5, 5.9, -62], [259.6, 126.9, 3.4, -55], [252.2, 133, 3.1, -28], [246.7, 144.1, 3.8, 0],
  [242.3, 154.4, 22.9, 180], [245.8, 148.7, 21.2, 90], [250.5, 145.5, 19.6, 0], [254.8, 142.7, 21, -90], [258.7, 137.3, 22.9, 180], [255, 140, 4, 0],
  [250, 156.9, 10.1, 8], [242.8, 169.8, 14.4, 12], [232.8, 180.6, 9.9, 0], [221.7, 189.9, 2.7, 0],
  [215.9, 194.6, 18.9, 180], [220.2, 188.6, 16.4, -90], [220.1, 178.6, 7.3, -62], [209.2, 169.5, 10.2, -58], [199.3, 171.2, 12.3, -55], [197.9, 181.2, 10.2, -60], [206.5, 186, 7.9, -52], [214, 184.1, 9.5, -25],
  [220.6, 179.6, 10.7, 0], [225.8, 176, 10.1, -90], [230.8, 173.6, 9.6, 180], [235.6, 171.8, 9.6, 90], [239.9, 168.9, 9.5, 0], [244.6, 164.8, 9, -90], [249.6, 162.4, 8.5, 180], [254.8, 161, 8.6, 90], [260.3, 159, 9.2, 0],
  [268.6, 154.6, 10.1, -48], [274, 146.5, 7.2, -62], [273.8, 136, 4.6, -64], [263.7, 126.6, 8.7, -55], [253.9, 127.8, 9.6, -48], [246.3, 134.7, 6.6, -20], [237.8, 142.8, 5, 6], [227.4, 149.8, 7.5, 0],
]

const WHITE = finish('toxic-white', 0xe9e8e3, 0.6)
const VIOLET = finish('toxic-violet', 0x86799f, 0.6)
const GRATE = finish('grating-grey', 0xa3aaad)
const DARK = finish('station-dark', 0x5a5c60)
const WALL = finish('station-wall', 0xdcdcd4)
const TRACK = { W: 1.7, RAIL: 0.3, DEPTH: 1.25, SPINE: 0.6 }
/** Middle of the spine over the rails. */
const TUBE = 0.95

/** Roll set from BANK: at each point the angle past a twist-free frame, eased between them by a monotone cubic. */
function rolled(k: CoasterKit) {
  const F = allFrames(k, line.total), n = F.length
  const flat = (t: V3) => unit(sub([0, 0, 1], mul(t, t[2])))
  const near = (q: V3, from: number) => { let b = from; for (let i = from; i < Math.min(n, from + 160); i++) if (Math.hypot(...sub(F[i].p, q)) < Math.hypot(...sub(F[b].p, q))) b = i; return b }
  const I: number[] = [], A: number[] = []
  const at = (q: number[]): V3 => { const [x, y] = k.toModel([q[0], q[1]]); return [x, y, q[2] + PLAZA - DATUM(k)] }
  for (const q of BANK) I.push(I.length ? near(at(q), I[I.length - 1] + 1) : F.reduce((m, f, i) => (Math.hypot(...sub(f.p, at(q))) < Math.hypot(...sub(F[m].p, at(q))) ? i : m), 0))
  const i0 = I[0], i1 = I[I.length - 1], S = [0]
  const free: V3[] = [flat(F[i0].t)]
  for (let i = i0 + 1; i <= i1; i++) { const u = free[free.length - 1], t = F[i].t; free.push(unit(sub(u, mul(t, dot(u, t))))); S.push(S[S.length - 1] + Math.hypot(...sub(F[i].p, F[i - 1].p))) }
  BANK.forEach(([, , , deg], j) => {
    const t = F[I[j]].t, u0 = flat(t), a = (deg * Math.PI) / 180, goal = add(mul(u0, Math.cos(a)), mul(cross(u0, t), Math.sin(a))), f = free[I[j] - i0]
    let th = Math.atan2(dot(goal, cross(f, t)), dot(goal, f))
    if (j) { while (th - A[j - 1] > Math.PI) th -= 2 * Math.PI; while (th - A[j - 1] < -Math.PI) th += 2 * Math.PI }
    A.push(th)
  })
  const X = I.map((i) => S[i - i0]), d = X.slice(1).map((x, j) => (A[j + 1] - A[j]) / (x - X[j]))
  const m = X.map((_, j) => (j === 0 || j === X.length - 1 ? 0 : d[j - 1] * d[j] <= 0 ? 0 : (2 * d[j - 1] * d[j]) / (d[j - 1] + d[j])))
  let worst = 0
  for (let j = 0; j + 1 < X.length; j++) {
    const h = X[j + 1] - X[j]
    worst = Math.max(worst, Math.abs(d[j]) * 57.3)
    for (let i = I[j]; i <= I[j + 1]; i++) {
      const u = (S[i - i0] - X[j]) / h, a = (2 * u ** 3 - 3 * u * u + 1) * A[j] + (u ** 3 - 2 * u * u + u) * h * m[j] + (3 * u * u - 2 * u ** 3) * A[j + 1] + (u ** 3 - u * u) * h * m[j + 1]
      const t = F[i].t, f = free[i - i0], up = unit(add(mul(f, Math.cos(a)), mul(cross(f, t), Math.sin(a))))
      F[i] = { ...F[i], up, left: cross(up, t) }
    }
  }
  console.log(`roll: ${I.map((i, j) => (j ? Math.hypot(...sub(F[i].p, at(BANK[j]))).toFixed(1) : '')).join(' ')} m off the set points; mean rate at most ${worst.toFixed(0)}° per m`)
  // The lift, brakes and station ride level.
  for (let i = 0; i < n; i++) if (i < i0 || i > i1) { const up = flat(F[i].t); F[i] = { ...F[i], up, left: cross(up, F[i].t) } }
  return F
}
/** The kit's datum, m NHN. */
const DATUM = (k: CoasterKit) => { const [x, y] = k.toModel(ANCHOR); return gnd(...ANCHOR) - k.ground(x, y) }
/** An inverted track: the spine is over the rails. */
const flip = (f: TrackFrame): TrackFrame => ({ ...f, up: mul(f.up, -1), left: mul(f.left, -1) })

/** Vekoma track, frames already turned over: two rails, the round spine, and a bent arm to each rail every `tie` m. */
function vekoma(p: Part, F: TrackFrame[], tie: number) {
  const keep = [F[0]]
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > 6 || dot(f.t, l.t) < Math.cos(0.13) || dot(f.up, l.up) < Math.cos(0.17)) keep.push(f) }
  if (Math.hypot(...sub(F[F.length - 1].p, keep[keep.length - 1].p)) > 0.05) keep.push(F[F.length - 1])
  const at = (f: TrackFrame, l: number, u: number) => add(f.p, add(mul(f.left, l), mul(f.up, u)))
  const bar = (l: number, u: number, r: number, n: number) => {
    for (let i = 0; i + 1 < keep.length; i++) {
      const a = keep[i], b = keep[i + 1]
      for (let k = 0; k < n; k++) {
        const N = (f: TrackFrame, j: number) => { const g = ((j + 0.5) / n) * 2 * Math.PI; return add(mul(f.left, Math.cos(g)), mul(f.up, Math.sin(g))) }
        const P = (f: TrackFrame, j: number) => add(at(f, l, u), mul(N(f, j), r))
        p.tri(P(a, k), P(a, k + 1), P(b, k + 1), undefined, undefined, undefined, [N(a, k), N(a, k + 1), N(b, k + 1)])
        p.tri(P(a, k), P(b, k + 1), P(b, k), undefined, undefined, undefined, [N(a, k), N(b, k + 1), N(b, k)])
      }
    }
    for (const [f, s] of [[keep[0], -1], [keep[keep.length - 1], 1]] as const) poly(p, Array.from({ length: n }, (_, j) => { const g = ((j + 0.5) / n) * 2 * Math.PI; return add(at(f, l, u), add(mul(f.left, r * Math.cos(g)), mul(f.up, r * Math.sin(g)))) }), mul(f.t, s))
  }
  bar(0.62, 0, 0.1, 5); bar(-0.62, 0, 0.1, 5); bar(0, -TUBE, 0.26, 8)
  let d = 0
  for (let i = 1; i < F.length; i++) {
    d += Math.hypot(...sub(F[i].p, F[i - 1].p))
    if (d < tie) continue
    d = 0
    const f = F[i]
    for (const sg of [1, -1]) {
      // Out from the spine to a shoulder wide of the rail, and down to it.
      const T = [at(f, sg * 0.15, -TUBE + 0.12), at(f, sg * 0.15, -TUBE - 0.12), at(f, sg * 0.86, -0.62), at(f, sg * 0.86, -0.05), at(f, sg * 0.62, -0.05), at(f, sg * 0.62, -0.5)]
      const s = (v: number) => T.map((q) => add(q, mul(f.t, v))), X = s(0.11), Y = s(-0.11)
      for (const q of [[0, 1, 2, 5], [5, 2, 3, 4]]) { poly(p, q.map((j) => X[j]), f.t); poly(p, q.map((j) => Y[j]), mul(f.t, -1)) }
      const out = [[1, 2, add(mul(f.left, sg * 0.5), mul(f.up, -1))], [2, 3, mul(f.left, sg)], [3, 4, f.up], [4, 5, mul(f.left, -sg)], [5, 0, add(mul(f.left, -sg * 0.5), f.up)]] as [number, number, V3][]
      for (const [a, b, o] of out) poly(p, [X[a], X[b], Y[b], Y[a]], o)
    }
  }
}

type Parts = Record<'white' | 'violet' | 'grate' | 'dark' | 'wall', Part>
const ANCHOR: P2 = [238, 170]

/** Low columns under the ride: a point on the track, and what stands there. */
type Post = [x: number, y: number, h: number, strut?: boolean]
const POSTS: Post[] = [
  [284.7, 144.6, 25, true], [283.4, 136.4, 18, true], [279.4, 130.5, 12.4, true], [272.6, 126.3, 7.2], [263.6, 125.6, 4], [252.6, 132.4, 3.1], [249.2, 139.8, 3.3],
  [251.2, 153.2, 8], [246.4, 163.9, 13.3, true], [240.4, 172.9, 13.8, true], [234, 179.7, 10.8], [227.6, 185, 5.5],
  [220.9, 182, 10], [214.6, 172.6, 8], [207.4, 169, 10.7], [199.8, 170.8, 12.2], [197, 177.4, 11.4], [200.4, 184, 9], [208.6, 185.8, 8.2], [215.6, 183.2, 10],
  [240, 168.8, 9.5], [260.3, 159, 9.2], [268.8, 154.4, 10], [273.9, 146.8, 7.4], [274.2, 137.6, 4.7], [268.6, 128.8, 6.9], [260.3, 126.2, 9.4], [251.4, 129.6, 9], [244.4, 136.6, 5.9], [235.4, 144.6, 5.4], [227.6, 149.7, 7.4],
  [221, 153.6, 7.8], [214, 158.2, 7.7], [206.6, 163.5, 7.6], [199.4, 168.8, 7.3], [192.4, 176, 6.5], [192.6, 184.6, 5.6], [198.4, 192, 5.5], [203.4, 199, 5.3],
]

function theme(k: CoasterKit, F: TrackFrame[], P: Parts, fine: boolean) {
  const D = DATUM(k), Z = (h: number) => h + PLAZA - D, sides = fine ? 10 : 6
  const M = (x: number, y: number, h: number): V3 => { const [a, b] = k.toModel([x, y]); return [a, b, Z(h)] }
  const near = (x: number, y: number, h: number) => { const q = M(x, y, h); return F.reduce((m, f, i) => (Math.hypot(...sub(f.p, q)) < Math.hypot(...sub(F[m].p, q)) ? i : m), 0) }
  const spine = (f: TrackFrame) => add(f.p, mul(f.up, TUBE))
  /** Clear of the track and of the trains that hang from it, but for `skip` m either side of frame i. */
  const free = (a: V3, b: V3, i: number, r: number, skip = 5) => {
    const L = Math.hypot(...sub(b, a))
    for (let d = 0; d <= L; d += 0.7) {
      const c = add(a, mul(sub(b, a), d / L))
      for (let j = 0; j < F.length; j += 2) {
        const f = F[j]
        if (Math.abs(c[0] - f.p[0]) > 4 || Math.abs(c[1] - f.p[1]) > 4) continue
        const v = sub(c, f.p), u = dot(v, f.up), l = Math.abs(dot(v, f.left)), t = Math.abs(dot(v, f.t))
        const own = Math.min(Math.abs(j - i), F.length - Math.abs(j - i)) * 0.5 < skip
        if (t < 0.6 && l < (own ? 0.8 : 1.05) + r && u < (own ? 0.5 : 1.3 + r) && u > -2.4 - r) return false
      }
    }
    return true
  }
  /** A tube from the ground at (x, y) up to `top`, with its plinth and flanges in the detail model. */
  const leg = (x: number, y: number, top: V3, r: number, cap = false) => {
    const g = k.ground(x, y), z = Math.max(0, g - 0.4), foot: V3 = [x, y, z]
    tube(P.violet, [foot, top], [r, r], sides, cap)
    if (!fine) return
    const s = r * 1.9, u = g + 0.35, q: P2[] = [[x - s, y - s], [x + s, y - s], [x + s, y + s], [x - s, y + s]]
    walls(P.wall, q, z, u); poly(P.wall, q.map(([a, b]): V3 => [a, b, u]), [0, 0, 1])
    const L = Math.hypot(...sub(top, foot)), d = unit(sub(top, foot))
    for (let v = 7; v < L - 3; v += 9) { const c = add(foot, mul(d, v)); tube(P.violet, [c, add(c, mul(d, 0.25))], [r * 1.25, r * 1.25], sides, 'both') }
  }
  const beam = (a: V3, b: V3, r: number) => tube(P.violet, [a, b], [r, r], fine ? 8 : 4, fine ? 'both' : false)
  const lost: string[] = [], bent: string[] = []
  /** An arm from a column to the spine at frame f; in the detail model, whose train runs there, it is bent round behind the track where a straight one would cross a rail. */
  const arm = (c: V3, f: TrackFrame, r: number) => {
    const s = spine(f), v = sub(c, f.p), l = dot(v, f.left), u = dot(v, f.up), sg = Math.sign(l)
    const crosses = Array.from({ length: 40 }, (_, i) => i / 40).some((t) => { const a = l * (1 - t), b = u + (TUBE - u) * t; return Math.abs(a) < 0.72 + r && Math.abs(a) > 0.3 && b < 0.12 + r && b > -1.6 })
    if (!fine || !crosses) return beam(c, s, r)
    const w = add(f.p, add(mul(f.left, sg * 1.5), mul(f.up, 1.35)))
    beam(c, w, r); beam(w, s, r)
    bent.push(`${l.toFixed(1)},${u.toFixed(1)} at ${c.map((q) => q.toFixed(0))}`)
  }

  // Columns beside the track with a short arm to the spine, on the side the track leans to if a train clears it.
  for (const [x, y, h, strut] of POSTS) {
    const i = near(x, y, h), f = F[i], s = spine(f), o = unit([f.left[0], f.left[1], 0]), al = unit([f.t[0], f.t[1], 0])
    const lean = Math.sign(dot(f.up, o)) || 1, r = h > 11 ? 0.46 : 0.38, tz = s[2] + 0.35
    let done = false
    for (const off of [1.5, 1.9, 2.4, 3, 3.6, 4.4, 5.2]) for (const sg of [lean, -lean]) {
      if (done) continue
      const c = add(s, mul(o, off * sg)), top: V3 = [c[0], c[1], tz], foot: V3 = [c[0], c[1], 0.2]
      if (!free(foot, top, i, r)) continue
      leg(c[0], c[1], top, r, true)
      arm([c[0], c[1], s[2]], f, r * 0.8)
      done = true
      if (!strut) continue
      const from: V3 = [c[0], c[1], s[2] * 0.93]
      for (const dir of [mul(o, sg), add(mul(o, sg), al), sub(mul(o, sg), al), al, mul(al, -1)]) {
        const e = add(c, mul(unit(dir), 0.3 * s[2]))
        if (free([e[0], e[1], 0.2], from, i, r)) { leg(e[0], e[1], from, r * 0.85, true); break }
      }
    }
    if (!done) lost.push(`${x},${y}`)
  }

  // Lift: tall pairs of columns with a beam over the spine, tied 13 m up by a frame all along the hill.
  const ax = unit([0.808, -0.589, 0]), nl: V3 = [-ax[1], ax[0], 0]
  const TIE = 13.2, ties: [V3, V3][] = []
  for (const [x, y] of [[238.4, 186.5], [244.6, 182], [252.2, 176.4], [259.8, 170.9], [267.4, 165.3], [275, 159.8]] as P2[]) {
    const f = F[near(x, y, 6.8 + (x - 238.8) * 0.71)], s = spine(f), zt = s[2] + 0.45, w = 2.35, splay = Math.min(1.7, s[2] * 0.055)
    const T = [1, -1].map((sg) => add([s[0], s[1], zt], mul(nl, sg * w))), B = [1, -1].map((sg) => add([s[0], s[1], 0], mul(nl, sg * (w + splay))))
    T.forEach((t, j) => leg(B[j][0], B[j][1], t, s[2] > 16 ? 0.42 : 0.34, true))
    beam(sub(T[0], [0, 0, 0.25]), sub(T[1], [0, 0, 0.25]), 0.3)
    // The beam that carries the stairs, under the trains' feet.
    if (s[2] > 9) { const u = (f.p[2] - 3.45) / zt, [a, b] = [0, 1].map((j) => add(B[j], mul(sub(T[j], B[j]), u))); beam(a, b, 0.16) }
    if (s[2] > Z(TIE) + 1) { const u = Z(TIE) / zt; ties.push([add(B[0], mul(sub(T[0], B[0]), u)), add(B[1], mul(sub(T[1], B[1]), u))]) }
  }
  // The crest: a frame of four round the drive, carrying the motor platform over the spine.
  {
    const c = M(281.3, 155.6, 0), hd = Z(33.7), u = Z(TIE) / hd
    const q = [[-1.5, 3.4], [-1.5, -2.6], [2.2, 3.4]].map(([a, b]) => add(c, add(mul(ax, a), mul(nl, b))))
    for (const t of q) leg(t[0], t[1], [t[0], t[1], hd], 0.4, true)
    beam([q[0][0], q[0][1], hd - 0.25], [q[1][0], q[1][1], hd - 0.25], 0.3); beam([q[0][0], q[0][1], hd - 0.25], [q[2][0], q[2][1], hd - 0.25], 0.3)
    ties.push([add([q[0][0], q[0][1], 0], [0, 0, hd * u]), add([q[1][0], q[1][1], 0], [0, 0, hd * u])])
    // Long struts from the platform to the first column of the drop.
    const e = M(287.4, 147.6, 0)
    leg(e[0], e[1], [e[0], e[1], Z(31.6)], 0.4, true)
    beam([q[2][0], q[2][1], hd - 0.4], [e[0], e[1], Z(31.3)], 0.22)
    const j = F[near(284.5, 147.6, 27)]; arm([e[0], e[1], Z(27.2)], j, 0.28)
    // Platform, motor and handrail.
    const o = add([c[0], c[1], hd + 0.12], mul(nl, 1.3))
    slab(P.white, o, mul(ax, 1.9), mul(nl, 2.6), [0, 0, 0.12])
    slab(P.grate, add(o, add(mul(nl, 0.6), [0, 0, 0.6])), mul(ax, 0.6), mul(nl, 1.3), [0, 0, 0.5])
    if (fine) {
      const R = [[-1.9, -2.6], [1.9, -2.6], [1.9, 2.6], [-1.9, 2.6]].map(([a, b]) => add(o, add(mul(ax, a), mul(nl, b))))
      R.forEach((a, i) => { const b = R[(i + 1) % 4]; for (const z of [0.65, 1.2]) tube(P.white, [add(a, [0, 0, z]), add(b, [0, 0, z])], [0.05, 0.05], 3); for (const t of [0, 0.5]) { const m = add(a, mul(sub(b, a), t)); tube(P.white, [m, add(m, [0, 0, 1.2])], [0.05, 0.05], 3) } })
    }
  }
  ties.forEach(([a, b], i) => {
    beam(a, b, 0.17)
    const n = ties[i + 1]
    if (!n) return
    beam(a, n[0], 0.17); beam(b, n[1], 0.17)
    if (fine) beam(i % 2 ? a : b, i % 2 ? n[1] : n[0], 0.12)
  })

  // Half loops: a pair of raked legs either side, tied by a beam behind the spine, and an A-frame under each top.
  const loops: { side: V3; back: V3; w: number; splay: number; lean: number }[] = [
    { side: [240, 159.3, 15], back: [0.37, -0.93, 0], w: 2.1, splay: 3.2, lean: 2.6 },
    { side: [260.9, 130.6, 15.4], back: [-0.33, 0.94, 0], w: 2.1, splay: 3.2, lean: 2.6 },
    { side: [212.1, 197.7, 12.6], back: [0.79, -0.61, 0], w: 2.1, splay: 2.6, lean: 2.2 },
  ]
  for (const l of loops) {
    const i = near(...l.side), f = F[i], s = spine(f), b = unit(l.back), n: V3 = [-b[1], b[0], 0], c = add(s, mul(b, 0.75))
    const H = [1, -1].map((sg) => add(c, mul(n, sg * l.w)))
    beam(H[0], H[1], 0.34); beam(c, s, 0.4)
    H.forEach((h, j) => {
      const sg = j ? -1 : 1
      const tries = [[l.splay, l.lean], [l.splay, 0], [1.4, l.lean], [l.splay + 1.4, l.lean * 1.6], [0.5, 0], [l.splay, -2], [l.splay + 2, 0], [0.5, l.lean * 1.6], [0.5, -2], [1.4, -2.6], [-0.6, l.lean], [-0.6, 0], [l.splay + 3, 4]]
      const ok = tries.find(([a, q]) => { const e = add(h, add(mul(n, sg * a), mul(b, q))); return free([e[0], e[1], 0.2], h, i, 0.42, 3) })
      if (!ok) lost.push(`loop leg ${l.side} ${sg}`)
      const [a, q] = ok ?? tries[0], e = add(h, add(mul(n, sg * a), mul(b, q)))
      leg(e[0], e[1], add(h, [0, 0, 0.6]), 0.5, true)
    })
  }
  // A-frames up to the spine where the riders are on their heads, and either side of the roll between.
  const AF: [number, number, number, number][] = [[241.6, 156.4, 22.4, 0.2], [244.6, 150, 22, 0.2], [249.4, 146.2, 19.7, 0], [254.4, 143, 20.8, 0.2], [258.3, 138, 22.8, 0.2], [214.8, 195.6, 18.7, 0.2], [219, 191, 17.9, 0.22], [230.8, 173.6, 9.6, 0], [249.6, 162.4, 8.5, 0], [225.6, 176.1, 10, 0]]
  for (const [x, y, h, sp] of AF) {
    const i = near(x, y, h), f = F[i], s = spine(f), o = unit([f.left[0], f.left[1], 0]), al = unit([f.t[0], f.t[1], 0])
    let done = false
    if (!sp) {
      // One column under or beside the spine.
      const under = f.up[2] < 0
      for (const off of under ? [0, 1, -1, 2, -2] : [1.8, -1.8, 2.4, -2.4, 3, -3]) {
        const c = add(s, mul(o, off)), top: V3 = [c[0], c[1], s[2] + (under ? -0.1 : 0.35)]
        if (done || !free([c[0], c[1], 0.2], top, i, 0.36, under ? 2 : 5)) continue
        leg(c[0], c[1], top, 0.38, !under); if (off) arm([c[0], c[1], s[2]], f, 0.3); done = true
      }
    } else for (const w of [sp, sp * 1.4, sp * 0.6]) for (const rot of [0, 0.5, -0.5, 1, -1, 1.57]) {
      if (done) continue
      const d = add(mul(o, Math.cos(rot)), mul(al, Math.sin(rot))), E = [1, -1].map((sg) => add(s, mul(d, sg * w * s[2])))
      if (!E.every((e) => free([e[0], e[1], 0.2], s, i, 0.4, 3))) continue
      for (const e of E) leg(e[0], e[1], s, 0.48, true)
      const c = 0.55, A = E.map((e): V3 => add([e[0], e[1], 0], mul(sub(s, [e[0], e[1], 0]), c)))
      beam(A[0], A[1], 0.2)
      done = true
    }
    if (!done) lost.push(`A ${x},${y}`)
  }
  if (lost.length) console.log('no clear footing:', lost.join(' | '))
  if (bent.length) console.log('arms bent round the rails:', bent.join(' | '))

  // Stairs beside the lift and walkways beside the brakes, at the riders' feet.
  const level = (a: number, b: number) => F.slice(a, b + 1).map((f) => { const up = unit(sub([0, 0, 1], mul(f.t, f.t[2]))); return { ...f, up, left: cross(up, f.t) } })
  catwalk(P.grate, level(near(237, 187.5, 5.8), near(279.6, 156.4, 32.6)), { off: 1.05, w: 0.95, dz: -2.8, sides: [1], rail: fine ? P.white : undefined })
  catwalk(P.grate, level(near(221.5, 153.3, 7.8), near(196, 171.7, 7)), { off: 1.05, w: 1, dz: -2.3, sides: [1], rail: fine ? P.white : undefined })
  catwalk(P.grate, level(near(195.5, 188.4, 5.5), near(203.8, 199.7, 5.3)), { off: 1.05, w: 0.9, dz: -2.3, rail: fine ? P.white : undefined })
  // Their own thin posts.
  const props = (a: number, b: number, sides: number[]) => {
    for (let d = 6; d < b - a; d += 12) for (const sg of sides) {
      const f = F[a + d], q = add(f.p, mul(unit([f.left[0], f.left[1], 0]), sg * 1.55)), g = k.ground(q[0], q[1])
      tube(P.violet, [[q[0], q[1], Math.max(0, g - 0.4)], [q[0], q[1], f.p[2] - 2.6]], [0.14, 0.14], fine ? 6 : 4)
    }
  }
  props(near(221.5, 153.3, 7.8), near(196, 171.7, 7), [1]); props(near(195.5, 188.4, 5.5), near(203.8, 199.7, 5.3), [1, -1])
  // The brakes: fins along the rails.
  for (const [a, b] of [[near(220, 154.2, 7.8), near(203, 166, 7.5)], [near(196.6, 189.8, 5.5), near(202.6, 198, 5.3)]]) {
    const p = F[a], q = F[b], d = sub(q.p, p.p), m = add(p.p, mul(d, 0.5)), l = cross([0, 0, 1], unit(d))
    slab(P.dark, add(m, [0, 0, 0.35]), mul(d, 0.5), mul(l, 0.3), [0, 0, 0.12])
  }

  station(P, fine, M, k)
}

/** The station (way/129108254): a low hall, open above a white plinth, under two flat white roofs; the storage track runs through its back half. */
function station(P: Parts, fine: boolean, M: (x: number, y: number, h: number) => V3, k: CoasterKit) {
  // u from the north-west end along the track, v from the front (south-west) wall back.
  const E: P2 = [0.806, -0.592], N: P2 = [0.592, 0.806], O: P2 = [211.4, 201.5], L = 24.2, B = 15.8
  const Q = (u: number, v: number, h: number) => M(O[0] + E[0] * u + N[0] * v, O[1] + E[1] * u + N[1] * v, h)
  const eu: V3 = [E[0], E[1], 0], nv: V3 = [N[0], N[1], 0]
  const box = (p: Part, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, skip = '') => slab(p, Q((u0 + u1) / 2, (v0 + v1) / 2, (z0 + z1) / 2), mul(eu, (u1 - u0) / 2), mul(nv, (v1 - v0) / 2), [0, 0, (z1 - z0) / 2], skip)
  // Rails cross the hall at v = 3.7 and 12.
  const FL = 2.15, T1 = 3.75, T2 = 12.1, base = -1
  for (const [a, b] of [[0.5, T1 - 1.15], [T1 + 1.15, T2 - 1.15], [T2 + 1.15, B - 0.4]]) box(P.wall, 0.6, L - 0.6, a, b, base, FL, 'd')
  for (const t of [T1, T2]) box(P.wall, 0.6, L - 0.6, t - 1.15, t + 1.15, base, 0.5, 'd')
  // Back and side walls behind the open front, in the shade of the roof.
  box(P.dark, 0.6, L - 0.6, B - 0.65, B - 0.4, FL, 6.4)
  box(P.dark, 6, L - 4, 8.2, 8.45, FL, 6.4)
  // Roofs: two sheets, the back one stopping short, on a dark steel edge.
  box(P.dark, -0.05, L + 0.05, 0, 7.9, 6.25, 6.6); box(P.dark, -0.05, L - 1.6, 7.9, B, 6.25, 6.6)
  box(P.white, -0.2, L + 0.2, -0.15, 7.9, 6.6, 6.85, 'd'); box(P.white, -0.2, L - 1.45, 7.95, B + 0.15, 6.6, 7.05, 'd')
  // Posts, and in the detail model the rails, gates and beams between them.
  const us = fine ? [0.9, 5.4, 9.9, 14.4, 18.9, L - 0.9] : [0.9, 8.4, 15.8, L - 0.9]
  for (const u of us) for (const v of [0.8, 6.4]) box(P.violet, u - 0.15, u + 0.15, v - 0.15, v + 0.15, v < 1 ? base : FL, 6.3, 'dD')
  if (fine) {
    for (const z of [0.6, 1.1]) box(P.dark, 0.7, L - 4.6, 0.75, 0.85, FL + z - 0.04, FL + z + 0.04)
    for (let u = 1.5; u < L - 5; u += 1.5) box(P.dark, u - 0.04, u + 0.04, 0.76, 0.84, FL, FL + 1.1, 'dD')
    for (let i = 0; i < 10; i++) box(P.dark, 4 + i * 1.6, 5 + i * 1.6, 5.2, 5.28, FL, FL + 1.1)
    for (let u = 1; u < L; u += 2.2) box(P.dark, u - 0.1, u + 0.1, 0.1, 7.8, 6.0, 6.25)
  }
  // The operator's cabin at the lift end, and the steps down from the exit.
  box(P.wall, L - 3.6, L - 1, 0.5, 2.3, FL, 4.7)
  box(P.dark, L - 3.62, L - 0.98, 0.48, 2.32, 3.2, 4.1)
  for (let i = 0; i < (fine ? 7 : 3); i++) { const n = fine ? 7 : 3, d = 2.8 / n, z = (FL * (n - i)) / (n + 1); box(P.wall, L - 0.6 + i * d, L - 0.6 + (i + 1) * d, 0.7, 2.2, base, z, 'd') }
  // The storage track's shed behind the hall, roofed in grey since 2025.
  {
    const c = [[239.4, 199.4], [249.6, 191.7], [247.4, 188.2], [237, 196]].map(([x, y]) => M(x, y, 0)) as V3[]
    const ring = c.map((q) => [q[0], q[1]] as P2), z0 = c[0][2] + 6.15
    walls(P.grate, ring, z0, z0 + 0.4); poly(P.grate, ring.map(([x, y]): V3 => [x, y, z0 + 0.4]), [0, 0, 1]); poly(P.dark, ring.map(([x, y]): V3 => [x, y, z0]), [0, 0, -1])
    const mid = mul(c.reduce(add), 0.25)
    for (const q of c) { const t = add(q, mul(unit(sub(mid, q)), 0.5)), g = k.ground(t[0], t[1]); tube(P.violet, [[t[0], t[1], Math.max(0, g - 0.4)], [t[0], t[1], z0]], [0.17, 0.17], fine ? 8 : 4) }
  }
}

/** The storage track: from the switch before the station round through the back of the hall. */
const SPUR: V3[] = [[203.6, 199.4, 5.3], [204.2, 202.2, 5.2], [204.6, 205.2, 5], [206.4, 208.6, 4.9], [208.7, 211.8, 4.8], [211.4, 213.8, 4.7], [214.6, 214.2, 4.7], [217.6, 212.8, 4.7], [224, 208.1, 4.7], [236, 199.3, 4.7], [246.6, 191.5, 4.7]]
function spur(k: CoasterKit): TrackFrame[] {
  const D = DATUM(k), P = SPUR.map(([x, y, h]): V3 => { const [a, b] = k.toModel([x, y]); return [a, b, h + PLAZA - D] })
  const out: V3[] = [], n = P.length
  for (let i = 0; i + 1 < n; i++) {
    const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n - 1, i + 2)], K = Math.ceil(Math.hypot(...sub(c, b)) / 0.5)
    for (let j = 0; j < K; j++) { const u = j / K; out.push([0, 1, 2].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * u + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * u * u + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * u ** 3)) as V3) }
  }
  out.push(P[n - 1])
  return out.map((p, i) => { const t = unit(sub(out[Math.min(out.length - 1, i + 1)], out[Math.max(0, i - 1)])), up = unit(sub([0, 0, 1], mul(t, t[2]))); return { p, t, up, left: cross(up, t), s: i * 0.5 } })
}
/** `ribbon` closes its path; an open stretch goes there and stops by dropping the closing span. */
function openRibbon(p: Part, F: TrackFrame[], deg: number) {
  const q = new Part()
  ribbon(q, F, TRACK, deg)
  const last = q.pos.length - 12 * 9
  for (let i = 0; i < last; i += 9) {
    const v = [0, 3, 6].map((j) => [q.pos[i + j], q.pos[i + j + 1], q.pos[i + j + 2]] as V3), m = [0, 3, 6].map((j) => [q.nrm[i + j], q.nrm[i + j + 1], q.nrm[i + j + 2]] as V3)
    p.pos.push(...v.flat()); p.nrm.push(...m.flat()); p.uv.push(0, 0, 0, 0, 0, 0)
  }
}

const HOOD = finish('toxic-train-yellow', 0xe3bf2c), SEAT = finish('toxic-train-black', 0x34363a)
/** Metres from one car to the next. */
const PITCH = 1.45
/**
 * The train: ten cars of two seats under a yellow hood that comes down behind
 * them, the first one's drawn out into a nose. x forward, y left, z up from the
 * rails' middle, so everything but the wheels hangs below.
 */
function trainCars(): CarParts[] {
  const make = (first: boolean, last: boolean): CarParts => {
    const hood = new Part(), black = new Part()
    // The hood's section from its front lip over the top and down the back, outside and inside.
    const W = 0.66, out: [number, number][] = [first ? [0.78, -0.72] : [0.46, -0.5], first ? [0.62, -0.36] : [0.34, -0.29], [-0.2, -0.22], [-0.5, -0.36], [-0.64, -0.8], [-0.6, -1.36]]
    const inn: [number, number][] = [first ? [0.68, -0.72] : [0.38, -0.5], first ? [0.5, -0.47] : [0.28, -0.4], [-0.18, -0.34], [-0.4, -0.46], [-0.52, -0.84], [-0.5, -1.36]]
    for (let i = 0; i + 1 < out.length; i++) {
      const [a, b, c, d] = [out[i], out[i + 1], inn[i + 1], inn[i]], at = ([x, z]: [number, number], y: number): V3 => [x, y, z]
      // Rounded off to the sides by a chamfer.
      const n: V3 = [a[1] - b[1], 0, b[0] - a[0]], up: V3 = n[2] < 0 || (n[2] === 0 && n[0] > 0) ? mul(n, -1) : n
      poly(hood, [at(a, 0.5), at(b, 0.5), at(b, -0.5), at(a, -0.5)], up)
      poly(hood, [at(d, W), at(c, W), at(c, -W), at(d, -W)], mul(up, -1))
      for (const s of [1, -1]) poly(hood, [at(a, s * 0.5), at(b, s * 0.5), at(c, s * W), at(d, s * W)], add(mul(unit(up), 0.6), [0, s, 0]))
    }
    if (first) poly(hood, [[0.78, 0.5, -0.72], [0.78, -0.5, -0.72], [0.68, -W, -0.72], [0.68, W, -0.72]], [0, 0, -1])
    if (!last) slab(hood, [-0.92, 0, -0.46], [0.4, 0, 0], [0, 0.17, 0], [0, 0, 0.12], 'aA')
    // The bogie, its wheels against the rails' inner sides.
    slab(black, [-0.05, 0, -0.1], [0.3, 0, 0], [0, 0.38, 0], [0, 0, 0.13], 'd')
    for (const s of [1, -1]) {
      slab(black, [-0.05, s * 0.45, 0], [0.24, 0, 0], [0, 0.07, 0], [0, 0, 0.14], s > 0 ? 'b' : 'B')
      const y = s * 0.31
      slab(black, [-0.4, y, -0.98], [0.09, 0, 0], [0, 0.26, 0], [-0.05, 0, 0.46], 'd')
      slab(black, [-0.13, y, -1.46], [0.3, 0, 0.04], [0, 0.26, 0], [0, 0, 0.09])
      // The shoulder bar: over from the back, and the pad down the rider's chest.
      slab(black, [-0.18, y, -0.7], [0.17, 0, 0.02], [0, 0.19, 0], [0, 0, 0.05], 'a')
      slab(black, [-0.02, y, -0.92], [0.06, 0, 0], [0, 0.19, 0], [0.05, 0, 0.26])
    }
    return [{ part: hood, material: HOOD }, { part: black, material: SEAT }]
  }
  const first = make(true, false), mid = make(false, false), last = make(false, true)
  return Array.from({ length: 10 }, (_, i) => (i === 0 ? first : i === 9 ? last : mid))
}

const MATS: [keyof Parts, Swatch][] = [['white', WHITE], ['violet', VIOLET], ['grate', GRATE], ['dark', DARK], ['wall', WALL]]
const META = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 33, trackLength: 689 }

if (import.meta.main) {
  const sCrest = sOf(iRide - 1), sEnd = sOf(iTail), hd = (i: number) => ({ s: sOf(i), z: rel(sOf(i), [...HEAD, ...RIDE, ...TAIL][i][2]) })
  await buildCoaster({
    name: 'Toxic Garden', out: '../models/heidepark-toxic-garden.glb', chain: CHAIN, anchor: ANCHOR, ground: GROUND, origin: ORIGIN,
    inverted: { clear: 2.4 },
    profile: [
      { name: 'station', ...hd(0) }, { name: 'lift foot', ...hd(3), r: 14 }, { name: 'lift crest', ...hd(iRide - 2), r: 12 },
      { name: '(window)', ...hd(iRide - 1) }, { name: '(window)', ...hd(iTail - 1) },
      { name: 'brakes', ...hd(iTail + 1), r: 60 }, { name: 'brakes, end', ...hd(iTail + 3), r: 80 }, { name: 'last turn', ...hd(iTail + 8), r: 60 }, { name: 'holding brakes', ...hd(iTail + 10), r: 60 }, { name: 'platform', ...hd(iTail + 13), r: 60 },
    ],
    lift: [1, sCrest], brakes: [{ from: sEnd, to: line.total - 1, z: rel(line.total - 1, 4.7), head: 0.6 }],
    inversions: [{ kind: 'path', name: 'drop to brakes', from: sCrest, to: sOf(iTail - 1), points: EASED.slice(0, -1).map(([x, y, h]) => [x, y, h + PLAZA - gnd(x, y)]) }],
    bents: [{ from: 0, to: line.total - 0.5, at: [] }], // every support is placed in `theme`
    losses: [0.012, 0.0005], track: TRACK,
    station: { ring: [[212, 203], [214, 203], [214, 205], [212, 205]], posts: [], roofZ: 3 },
    colours: { deck: [WHITE.name, WHITE.color], spine: 'deck', supports: [VIOLET.name, VIOLET.color], station: [WALL.name, WALL.color], stationRoof: [GRATE.name, GRATE.color] },
    supportR: [0.35, 0.42, 0.42], meta: { height: 33, trackLength: 689 },
    extras: (k) => {
      const F = rolled(k)
      report(F)
      const make = (): Parts => ({ white: new Part(), violet: new Part(), grate: new Part(), dark: new Part(), wall: new Part() })
      const fine = make(), T = F.map(flip), U = spur(k).map(flip)
      vekoma(fine.white, [...T, T[0]], 1.6)
      vekoma(fine.white, U, 1.6)
      theme(k, F, fine, true)
      cutAtDatum(Object.values(fine))
      const L = measured(F), at = (x: number, y: number, h: number) => { const [a, b] = k.toModel([x, y]); return nearest(L, [a, b, h + PLAZA - DATUM(k)]).s }
      const run = train(L, trainCars(), {
        start: at(223.3, 197.5, 4.7), lift: at(235.4, 188.7, 5.1), crest: at(278.6, 157.2, 32.6), brake: at(219, 154.8, 7.8),
        creep: 3, chain: 2.2, losses: [0.012, 0.0005], dwell: 10,
      }, { pitch: PITCH, base: 1, off: 0.05, twist: 1.5, raise: FOOTING })
      console.log(run.report)
      const glb = writeGlb('Toxic Garden', MATS.map(([n, m]) => ({ part: fine[n], material: m })), META, run)
      Bun.write(new URL('../models/heidepark-toxic-garden.detail.glb', import.meta.url).pathname, glb)
      console.log(`detail: ${Object.values(fine).reduce((s, p) => s + p.triangles, 0)} triangles, ${glb.length} bytes; datum ${DATUM(k).toFixed(1)} m NHN`)
      // The kit's own track, columns and canopy are replaced.
      for (const p of Object.values(k.parts)) clear(p)
      const low = make()
      low.white = k.parts.deck; low.violet = k.parts.supports; low.wall = k.parts.stone; low.grate = k.parts.roof
      ribbon(low.white, T, TRACK, 13)
      openRibbon(low.white, U, 16)
      theme(k, F, low, false)
      cutAtDatum(Object.values(low))
      return [{ part: low.dark, material: DARK }]
    },
  })
  console.log('anchor', toLonLat(ANCHOR).map((v) => v.toFixed(7)).join(', '))
}
