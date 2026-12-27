/**
 * Big Loop, Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-big-loop.ts   (REPORT=1 for the element table)
 * Writes models/heidepark-big-loop.glb and models/heidepark-big-loop.detail.glb.
 *
 * Vekoma MK-1200, 1983. Built with ./coaster-kit.ts (plan, profile, energy,
 * loops) and helpers from heidepark-krake.ts; the track is then swept here,
 * with the roll through the corkscrews set by hand, and every support placed
 * where it stands. Ride order (Wikipedia, RCDB 986, "Layout Big Loop.svg"):
 * station, west turn, chain lift, first drop, a long level straight, two
 * vertical loops, the east turn, two corkscrews, a climb and straight, a
 * full helix, brakes.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at ANCHOR. y = 0 is 72.3 m NHN, the lake's
 * edge under the corkscrews; the station stands up to 5 m higher.
 *
 * Sources
 * - OpenStreetMap (ODbL): track way/58202275, 39363117, 58202271, 58202276
 *   (tagged inaccurate; redrawn), station way/129220891. The station outline
 *   is about 2.5 m west of the roof in the aerial and height model; moved.
 * - LGLN (2017), DOM1 and DGM1, flown 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : plan and rail heights of the
 *   whole track, station roof.
 * - LGLN (2026), DOP20 aerial of 2026-05-02, and the one of 2024-09-06, CC BY
 *   4.0: plan, footings and shadows of the supports, dormers, red brakes.
 * - Published (de.wikipedia.org/wiki/Big_Loop, rcdb.com/986.htm): 30 m high,
 *   704 to 706 m long, four inversions, 63 to 70 km/h.
 *
 * Photos (Wikimedia Commons, category "Big Loop"), all evidence
 * - "Big Loop (April 2026).jpg", "Big Loop April 2026.jpg", Yasca95, CC0:
 *   today's colours, both loops, their legs, heads and columns.
 * - "BigLoop.JPG", "BigLoop Corkscrew.JPG", "BigLoopLooping.JPG",
 *   YanCoasterman, CC BY-SA 3.0; "Big Loop.jpg", "Big Loop 7.jpg",
 *   YanCoasterman, CC0; "HePaBigLooploop.jpg", Stefan Scheer, CC BY-SA 3.0.
 * - "Big Loop station.JPG", Christophe95, CC BY-SA 3.0, 2013: the vault,
 *   gables, dormers and brick parapet from inside.
 * - "Big Loop Ausschnitt, Heide-Park.jpg", "Big Loop und Scream im
 *   Hintergrund, Heide-Park.jpg", "Blick auf Big Loop und Limit im
 *   Heide-Park.jpg", joydealer (Sven Hunzinger), public domain, 2004;
 *   "Heide Park Resort , Soltau. - panoramio (38).jpg", Sami The Jaguar, CC BY
 *   3.0; "Heidepark, Soltau - panoramio.jpg", frankenwagen, CC BY 3.0: the
 *   ride from the tower and over the lake, the lift's A-frames and platform.
 * - "Layout Big Loop.svg", Fritz Spitzkohl, CC BY-SA 3.0: the order.
 *
 * Measured: the plan, the rail heights, the loops' tops (20 and 18 m over the
 * ground), the station's roof, lift feet.
 * Height: published 30 m, kept at the measured 25 m. The highest raw cells of
 * the height model along the lift are 98.8 m NHN (one of 99.1 m at a
 * handrail) over ground at 73.3 m, so 25.4 m; over the lake 26.5 m, over the
 * lowest ground in the whole area 27.8 m. The crest's shadow agrees. In the
 * 2024 aerial Scream's shadow gives the sun's bearing, so with the date its
 * height, 35 degrees: a crest of 25 m falls on the shadow's edge, one of 30 m
 * about 4 m beyond it. The 2026 aerial agrees less exactly (its sun is known
 * to 3 degrees of bearing). Why 30 m is published is not known.
 * Length: published 704 to 706 m, drawn 664 m: 475 m of open track along the
 * measured plan, about 56 m in each loop and 78 m in the corkscrews. The plan
 * and the loops' tops are measured, so 40 m more would not fit.
 * Estimated: the loops' curve between its measured extremes, the corkscrews'
 * roll, banking, the columns under trees, the brick base under the station's
 * platforms (only the parapet is photographed).
 *
 * Left out: the plant in and beside the lake; the photo shop
 * (way/279477284) and the two sheds under the first drop, separate buildings.
 * Night: no night photo; the station's strings of bulbs hang inside. Unlit.
 *
 * Clearance (estimated): Legs and columns stand clear of every train's way, so some are moved;
 * the low turns' columns are placed every 9 m or so. The loops' exits lie
 * 2.3 m beside their entries, or the two would run through each other.
 *
 * The close-up model moves (STYLE.md, "Animation"): one of the two trains of 2026, six cars of
 * two rows of two, runs the measured track in a loop of about 110 s (108 s published), empty, at
 * the speed the energy check gives, 72 km/h at most (70 published); lift, station and brakes are
 * paced by estimate. Frame 0 has it standing in the station. Its form and colours are from "Big
 * Loop (April 2026).jpg" and "Big Loop April 2026.jpg": red wedge and blue band over a black
 * underframe, white hip shells with red and blue panels, red backs, long red nose. The
 * lettering on the nose is too small to draw and is a white patch.
 */
import { buildCoaster, type CoasterKit, type CoasterSpec, type TrackFrame } from './coaster-kit'
import { FOOTING, ORIGIN, add, along, catwalk, clear, clearOf, cutAtDatum, dot, mul, poly, report, ribbon, slab, terrain, toLonLat, tube, unit, walls, type P2 } from './heidepark-krake'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { train, type CarParts, type Place } from './coaster-train'
import { PALETTE, finish, type Swatch } from './palette'

// Park frame: x east, y north of 53.0244 N, 9.8785 E.
const CHAIN: P2[] = [
  // station (westbound), the dip and the west turn, the lift
  [94, 105.6], [78, 109.6], [61.5, 113.7], [55, 115.2], [49.5, 116.3], [45.6, 118.1], [42.3, 121.2], [40.5, 125.4], [40.9, 130], [43.6, 133.6], [48.2, 135], [53.8, 134.3], [61, 132.4], [78, 128.1], [97, 123.1], [111.9, 119.1], [126.5, 115.4], [140, 112], [155.5, 107.9], [170, 104.2],
  // first loop: in at 180, out at 203.6; second: out at 227
  [180, 101.6], [186, 100.1], [197.6, 99.2], [203.6, 97.7], [209, 96.4], [221, 95.3], [227, 93.7],
  // the east turn
  [233.6, 91.8], [239, 90.4], [244, 89.1], [248.6, 87.3], [252.4, 84.6], [255.9, 81], [258.6, 77.2], [260.2, 72.6], [260.6, 67.7], [260.1, 62.8], [258.1, 58.4], [254.8, 54.5], [250.5, 51.6], [246.4, 50.5],
  // corkscrews (drawn from CORK), then the climb over the lake path
  [241.4, 51], [235, 56], [228.5, 61], [217, 58], [208, 63], [200.5, 68], [192.8, 65.4], [187.5, 63.9], [182, 64.4], [177, 66.2], [172.6, 69], [168.8, 72.2], [165.1, 75.6], [157.7, 82.4], [150.4, 89.1], [146.6, 92.4],
  // the helix: down under the brakes, round and up
  [142.6, 95.7], [138, 97.9], [133, 98.8], [128, 98.4], [123, 96.6], [119, 93.2], [116.8, 88.9], [116.4, 84.2], [117.6, 79.8], [120.4, 76.4], [125.1, 74.6], [130.3, 75], [134.4, 77.8], [136.9, 82.3], [137.1, 87.1], [135.2, 91.5], [131.6, 94.6], [127, 96.6], [118, 99.4], [108.4, 101.9], [98, 104.6],
]
const GROUND: CoasterSpec['ground'] = {
  x0: 30, y0: 40, step: 10, base: 0,
  rows: [
    [72.0, 71.7, 71.6, 71.7, 72.1, 72.5, 73.0, 73.0, 73.1, 73.1, 72.9, 73.0, 72.3, 72.3, 72.3, 72.3, 72.3, 72.3, 72.3, 72.3, 72.9, 73.0, 72.9, 72.9, 73.1],
    [72.7, 72.0, 71.6, 71.5, 71.7, 72.1, 73.0, 72.9, 72.9, 72.9, 73.0, 73.0, 72.9, 72.3, 72.3, 72.3, 72.3, 72.3, 72.3, 72.3, 72.9, 73.1, 73.1, 73.0, 73.1],
    [75.5, 72.5, 72.1, 71.6, 71.5, 72.3, 73.3, 73.1, 73.0, 73.0, 73.0, 73.2, 73.1, 72.9, 73.0, 72.3, 72.4, 72.3, 72.3, 73.4, 73.3, 72.9, 73.1, 73.1, 73.0],
    [77.1, 76.8, 74.7, 72.0, 71.9, 73.2, 74.3, 73.8, 73.1, 73.2, 73.2, 73.4, 73.1, 73.0, 72.6, 72.3, 72.3, 72.5, 72.3, 72.3, 72.3, 72.3, 73.0, 73.1, 72.9],
    [77.3, 76.8, 75.0, 72.9, 73.4, 75.4, 75.7, 74.3, 73.5, 73.3, 73.2, 73.4, 73.2, 73.0, 73.0, 72.9, 72.8, 72.9, 73.0, 73.1, 73.0, 73.0, 73.1, 73.1, 72.9],
    [76.1, 76.8, 76.6, 76.4, 76.2, 76.1, 76.8, 74.8, 73.5, 73.1, 73.1, 73.3, 73.2, 73.1, 73.1, 73.1, 73.1, 73.2, 73.3, 73.3, 73.1, 73.1, 73.1, 72.9, 72.7],
    [74.8, 74.7, 76.4, 76.5, 76.8, 77.5, 77.5, 75.5, 73.6, 73.5, 73.0, 73.4, 73.4, 73.2, 73.2, 73.3, 73.4, 73.3, 73.3, 73.2, 73.1, 73.1, 73.0, 72.9, 72.9],
    [75.6, 73.2, 73.4, 75.0, 76.0, 77.1, 76.6, 75.0, 73.5, 73.3, 73.3, 73.4, 73.4, 73.5, 73.5, 73.3, 73.2, 73.2, 73.2, 73.5, 73.5, 73.0, 72.9, 72.9, 73.0],
    [73.8, 73.1, 72.9, 73.2, 73.6, 73.2, 73.2, 73.3, 73.4, 73.5, 73.7, 74.0, 74.0, 73.8, 73.6, 73.4, 73.2, 73.3, 73.4, 73.4, 73.9, 73.4, 73.4, 73.4, 73.3],
    [75.6, 73.0, 72.6, 72.8, 73.3, 73.5, 73.8, 74.0, 74.6, 74.8, 74.6, 74.3, 74.0, 73.8, 73.4, 73.3, 73.2, 73.2, 73.3, 73.5, 73.6, 73.5, 73.5, 73.5, 73.5],
    [76.9, 74.0, 73.8, 74.3, 74.9, 75.4, 75.5, 75.3, 75.2, 75.0, 74.5, 74.1, 73.8, 73.7, 73.4, 73.1, 73.0, 73.0, 73.3, 73.4, 73.5, 73.5, 73.5, 73.5, 73.5],
  ],
}
/** The lowest map ground under the track, m NHN: the model's y = 0. */
const LAKE = 72.3
for (const r of GROUND.rows) r.forEach((v, i) => { r[i] = Math.max(LAKE, v) })
const line = along(CHAIN), gnd = terrain(GROUND)
const S = (x: number, y: number, after = 0, before = Infinity) => line.near(x, y, after, before)
const EAST = S(260.6, 67.7), HX = S(116.4, 84.2, EAST)

// Rail heights in m NHN, off the 2017 height model (handrails and ties taken off).
const EL: { name: string; s: number; h: number; r?: number; pitch?: number }[] = [
  { name: 'station', s: 0, h: 78.2 },
  { name: 'station, end', s: S(64, 113), h: 78.2, r: 10 },
  { name: 'west turn', s: S(49.5, 116.3), h: 74.5, r: 14 },
  { name: 'foot of the lift', s: S(62, 132.2), h: 74.6, r: 16 },
  { name: 'lift crest', s: S(118.4, 117.4), h: 98.0, r: 16, pitch: 48 },
  { name: 'first drop, foot', s: S(153, 108.6), h: 77.1, r: 15 },
  { name: 'first loop, in', s: S(180, 101.6), h: 77.0 },
  { name: 'first loop, out', s: S(203.6, 97.7), h: 75.0 },
  { name: 'second loop, out', s: S(227, 93.7), h: 75.2 },
  { name: 'east turn, top', s: S(254, 83), h: 81.4, r: 30 },
  { name: 'corkscrews, in', s: S(250.5, 51.6, EAST), h: 74.8, r: 30 },
  { name: 'corkscrews, out', s: S(187.5, 63.9, EAST), h: 75.3, r: 24 },
  { name: 'climb, top', s: S(170.6, 70.6, EAST), h: 81.2, r: 24 },
  { name: 'straight, end', s: S(150.4, 89.1, EAST), h: 80.6, r: 40 },
  { name: 'helix, low', s: S(121, 95, EAST, HX), h: 75.4, r: 45 },
  { name: 'helix, low, out', s: S(117.6, 79.8, EAST), h: 75.7, r: 45 },
  { name: 'helix, high', s: S(134.4, 77.8, HX), h: 78.9, r: 45 },
  { name: 'brakes', s: S(127, 96.6, HX), h: 78.2, r: 60 },
  { name: 'brakes, end', s: line.total - 6, h: 78.2 },
]
/** The two corkscrews, park x, y and rail height over the lake, with the riders' up (east, north, up) at each. */
const CORK: { p: V3; up: V3 }[] = [
  { p: [245.6, 50.4, 3.3], up: [-0.1, 0.55, 0.8] },
  { p: [241.4, 51.0, 5.9], up: [0.1, 0.98, 0.1] },
  { p: [238.2, 52.9, 8.5], up: [0.1, 0.72, -0.7] },
  { p: [234.9, 56.0, 9.7], up: [0, 0, -1] },
  { p: [231.8, 59.2, 8.6], up: [0, -0.72, -0.7] },
  { p: [228.4, 61.1, 6.0], up: [-0.1, -1, 0] },
  { p: [224.4, 61.1, 3.2], up: [-0.1, -0.72, 0.7] },
  { p: [220.3, 59.5, 2.0], up: [0, 0, 1] },
  { p: [216.7, 57.9, 3.3], up: [0.1, 0.72, 0.7] },
  { p: [213.4, 57.8, 5.9], up: [0.2, 1, 0] },
  { p: [210.8, 59.8, 8.4], up: [0.1, 0.72, -0.7] },
  { p: [208.1, 63.1, 9.5], up: [0, 0, -1] },
  { p: [205.3, 66.4, 8.3], up: [0, -0.72, -0.7] },
  { p: [201.8, 68.2, 5.6], up: [-0.2, -1, 0] },
  { p: [197.6, 67.7, 2.9], up: [-0.1, -0.72, 0.7] },
  { p: [192.8, 65.6, 1.9], up: [0, 0, 1] },
]

const WHITE = finish('big-loop-white', 0xe8e7e1, 0.6)
const GREEN = finish('big-loop-green', 0x8a9768)
const BRICK = finish('station-brick', 0xbb8a74)
const GLASS: Swatch = { name: 'glass', color: 0x9fb6bb, roughness: 0.24 }
const RED = finish('brake-red', 0xb0524a)
const TRACK = { W: 1.75, RAIL: 0.3, DEPTH: 1.15, SPINE: 0.6 }
const ANCHOR: P2 = [150, 92]
const M = ([x, y]: P2): P2 => [x - ANCHOR[0], y - ANCHOR[1]]

/** Vekoma track: two running rails, the big round tube under them, and the bent plates between, every `tie` m. */
function vekoma(p: Part, F: TrackFrame[], tie: number) {
  const keep = [F[0]]
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > 6 || dot(f.t, l.t) < Math.cos(0.13) || dot(f.up, l.up) < Math.cos(0.17)) keep.push(f) }
  keep.push(F[0])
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
  }
  bar(0.6, -0.11, 0.11, 5); bar(-0.6, -0.11, 0.11, 5); bar(0, -0.92, 0.27, 8)
  let d = 0
  for (let i = 1; i < F.length; i++) {
    d += Math.hypot(...sub(F[i].p, F[i - 1].p))
    if (d < tie) continue
    d = 0
    // Up from the tube to an arm that reaches out past each rail.
    const f = F[i]
    for (const sg of [1, -1]) {
      const T = [at(f, sg * 0.18, -0.75), at(f, sg * 0.86, -0.34), at(f, sg * 0.86, -0.14), at(f, sg * 0.6, -0.14)]
      const s = (v: number) => T.map((q) => add(q, mul(f.t, v))), X = s(0.15), Y = s(-0.15)
      poly(p, X, f.t); poly(p, Y, mul(f.t, -1))
      poly(p, [X[0], X[1], Y[1], Y[0]], add(mul(f.left, sg), mul(f.up, -1))); poly(p, [X[1], X[2], Y[2], Y[1]], mul(f.left, sg)); poly(p, [X[2], X[3], Y[3], Y[2]], f.up); poly(p, [X[3], X[0], Y[0], Y[3]], add(mul(f.left, -sg), f.up))
    }
  }
}

interface Parts { white: Part; green: Part; glass: Part; brick: Part; red: Part; stone: Part }

/** The station: a glazed barrel vault with four round dormers a side, on brick walls. */
function station(P: Parts, fine: boolean, g: (x: number, y: number) => number) {
  const a = unit([32.6, -7.95, 0]), n: V3 = [-a[1], a[0], 0], [cx, cy] = M([78.4, 109.5]), Z = (h: number) => h - LAKE
  const at = (t: number, w: number, z: number): V3 => [cx + a[0] * t + n[0] * w, cy + a[1] * t + n[1] * w, z]
  const L = 16.7, HW = 5.9, EAVE = Z(80.7), RISE = 4.4, FLOOR = Z(78), N = fine ? 10 : 8
  const arch = (k: number, hw = HW, rise = RISE): [number, number] => { const th = (k / N) * Math.PI; return [hw * Math.cos(th), EAVE + rise * Math.sin(th)] }
  // Base: brick walls up to a parapet either side of the platforms.
  const low = Math.max(0, Math.min(...[-L, 0, L].flatMap((t) => [-7, 7].map((w) => { const q = at(t, w, 0); return g(q[0], q[1]) }))) - 0.6)
  const box = (p: Part, t0: number, t1: number, w0: number, w1: number, z0: number, z1: number) => slab(p, at((t0 + t1) / 2, (w0 + w1) / 2, (z0 + z1) / 2), mul(a, (t1 - t0) / 2), mul(n, (w1 - w0) / 2), [0, 0, (z1 - z0) / 2])
  const TOP = FLOOR + 1.25
  for (const s of [-1, 1]) {
    box(P.brick, -L, L, s > 0 ? 6.5 : -6.9, s > 0 ? 6.9 : -6.5, low, TOP)
    if (fine) box(P.stone, -L - 0.05, L + 0.05, s > 0 ? 6.42 : -6.98, s > 0 ? 6.98 : -6.42, TOP, TOP + 0.12)
    // Platforms, the track's trench between them.
    box(P.stone, -L, L, s > 0 ? 1.15 : -6.5, s > 0 ? 6.5 : -1.15, FLOOR - 0.4, FLOOR + 0.25)
    for (const e of [-1, 1]) box(P.brick, e > 0 ? L - 0.4 : -L, e > 0 ? L : -L + 0.4, s > 0 ? 1.15 : -6.5, s > 0 ? 6.5 : -1.15, low, FLOOR - 0.4)
  }
  // Vault, inside and out.
  const ribs = [-L, -8, 0, 8, L]
  for (let i = 0; i + 1 < ribs.length; i++) for (let k = 0; k < N; k++) {
    const A = arch(k), B = arch(k + 1), q = [at(ribs[i], ...A), at(ribs[i + 1], ...A), at(ribs[i + 1], ...B), at(ribs[i], ...B)]
    const m: V3 = add(mul(n, (A[0] + B[0]) / 2), [0, 0, ((A[1] + B[1]) / 2 - EAVE) * 1.5])
    poly(P.glass, q, m); poly(P.glass, q.map((v) => sub(v, mul(unit(m), 0.06))), mul(m, -1))
  }
  const strut = (p: V3, q: V3, r: number) => tube(P.green, [p, q], [r, r], 4, fine && r > 0.1 ? 'both' : false)
  // Arched ribs over the glass, purlins, eaves beams and posts down to the parapet.
  for (const t of fine ? [-L, -12.4, -8, -4, 0, 4, 8, 12.4, L] : [-L, 0, L]) {
    for (let k = 0; k < N; k++) strut(at(t, ...arch(k, HW + 0.05, RISE + 0.05)), at(t, ...arch(k + 1, HW + 0.05, RISE + 0.05)), fine ? 0.13 : 0.2)
    for (const s of [-1, 1]) strut(at(t, s * HW, EAVE), at(t, s * 6.65, TOP - 0.1), fine ? 0.13 : 0.2)
  }
  for (let k = 0; k <= N; k++) if (fine || k % N === 0) strut(at(-L, ...arch(k, HW + 0.03, RISE + 0.03)), at(L, ...arch(k, HW + 0.03, RISE + 0.03)), k % N ? 0.07 : 0.16)
  // Fan-glazed gables round a smaller arch the track runs through.
  for (const e of [-1, 1]) for (let k = 0; k < N; k++) {
    const A = arch(k), B = arch(k + 1), a1 = arch(k, 2.3, 1.75), b1 = arch(k + 1, 2.3, 1.75), q = [at(e * L, ...A), at(e * L, ...B), at(e * L, ...b1), at(e * L, ...a1)]
    poly(P.glass, q, mul(a, e)); poly(P.glass, q.map((v) => add(v, mul(a, -e * 0.06))), mul(a, -e))
    strut(q[3], q[2], 0.1)
    if (fine) { strut(q[0], q[3], 0.05); const m = arch(k, 4.1, 3.1), o = arch(k + 1, 4.1, 3.1); strut(at(e * L, ...m), at(e * L, ...o), 0.05) }
  }
  // Round dormers: short barrels across the vault, their fronts glazed as fans.
  const K = fine ? 8 : 6, R = 2.55
  for (const s of [-1, 1]) for (const t of [-12.2, -4.1, 4.1, 12.2]) {
    const pt = (k: number, w: number, r = R): V3 => { const th = (k / K) * Math.PI; return at(t + r * Math.cos(th), s * w, EAVE - 0.35 + r * 1.12 * Math.sin(th)) }
    const F = 7.35, c = at(t, s * F, EAVE - 0.35)
    for (let k = 0; k < K; k++) {
      const m = sub(mul(add(pt(k, 0), pt(k + 1, 0)), 0.5), at(t, 0, EAVE - 0.35)), q = [pt(k, F), pt(k + 1, F), pt(k + 1, 3.4), pt(k, 3.4)]
      poly(P.glass, q, m, true); poly(P.glass, [c, pt(k, F), pt(k + 1, F)], mul(n, s)); poly(P.glass, [c, pt(k, F), pt(k + 1, F)].map((v) => add(v, mul(n, -s * 0.06))), mul(n, -s))
      strut(pt(k, F + 0.03), pt(k + 1, F + 0.03), fine ? 0.09 : 0.15)
      if (fine && k) { strut(c, pt(k, F + 0.03), 0.045); strut(pt(k, F, R + 0.03), pt(k, 4.2, R + 0.03), 0.045) }
      if (fine) strut(pt(k, F + 0.03, R * 0.55), pt(k + 1, F + 0.03, R * 0.55), 0.045)
    }
    strut(pt(0, F), pt(K, F), 0.1)
  }
}

/** Supports, walkways, brakes and the station. */
function theme(k: CoasterKit, F: TrackFrame[], P: Parts, fine: boolean) {
  const sides = fine ? 10 : 6, D = 1.1
  const g = k.ground
  const near = (x: number, y: number, z: number) => { const [a, b] = M([x, y]), q: V3 = [a, b, z]; return F.reduce((u, v) => (Math.hypot(...sub(v.p, q)) < Math.hypot(...sub(u.p, q)) ? v : u)) }
  /** A column from the ground at a park point to `top`, with a flange or two in the detail model. */
  const free = clearOf(F, { hw: 0.85, hi: 1.8, w: TRACK.W, depth: TRACK.DEPTH }), lost: string[] = [], tops: V3[] = []
  const column = (foot: P2, top: V3, r: number, cap = true) => {
    tops.push(top)
    const [x, y] = M(foot), z = Math.max(0, g(x, y) - 0.5), f: V3 = [x, y, z], L = Math.hypot(...sub(top, f)), d = unit(sub(top, f))
    tube(P.green, [f, top], [r, r], sides, cap)
    if (!fine) return
    const u = g(x, y) + 0.25 // the foot's plate on its plinth
    walls(P.stone, [[x - r * 1.9, y - r * 1.9], [x + r * 1.9, y - r * 1.9], [x + r * 1.9, y + r * 1.9], [x - r * 1.9, y + r * 1.9]], z, u)
    poly(P.stone, [[x - r * 1.9, y - r * 1.9, u], [x + r * 1.9, y - r * 1.9, u], [x + r * 1.9, y + r * 1.9, u], [x - r * 1.9, y + r * 1.9, u]], [0, 0, 1])
    if (L > 9) for (const t of [L * 0.5]) { const c = add(f, mul(d, t)); tube(P.green, [c, add(c, mul(d, 0.28))], [r * 1.25, r * 1.25], sides, 'both') }
  }
  /** A column that stops `drop` short of a sloping tube at `t` and runs up into it as a tapered saddle. */
  const saddle = (t: V3, r: number, drop: number) => {
    const head = add(t, [0, 0, -drop])
    column([t[0] + ANCHOR[0], t[1] + ANCHOR[1]], head, r)
    if (fine) tube(P.green, [add(head, [0, 0, -0.02]), add(head, [0, 0, 0.12]), t], [r * 1.18, r * 1.1, 0.2], sides)
    else tube(P.green, [head, t], [r, 0.2], sides)
  }
  // Single columns under the track: x, y, rail height over the lake there.
  const SINGLE: [number, number, number][] = [
    [108.4, 101.9, 6], [118, 99.4, 6], [162, 106.2, 5], [169, 104.4, 5], [176, 102.6, 5], [183, 100.9, 5],
    [234.5, 91.5, 4], [241.5, 89.9, 6], [248, 87.5, 8], [253.6, 83.4, 9], [258.4, 77.6, 8.5], [260.5, 70, 7], [260.2, 63, 5], [256.8, 56.6, 4],
    [193, 65.6, 2], [187, 63.9, 3], [181, 64.7, 5], [175.4, 67.1, 8], [168.8, 72.2, 9], [162.4, 78.1, 9], [156, 84, 8.5], [149.6, 89.9, 8], [143.4, 95.2, 6], [136, 98.5, 5],
    [120.4, 76.4, 4], [128, 74.6, 5.5], [134.4, 77.8, 6.6], [137.2, 85, 6.6], [133.6, 93.1, 6],
  ]
  for (const [x, y, z] of SINGLE) { const f = near(x, y, z), top = add(f.p, mul(f.up, -D)); column([top[0] + ANCHOR[0], top[1] + ANCHOR[1]], top, 0.33) }
  // Lift and drop: A-frames across the track.
  const axis = unit([32.6, -7.95, 0]), across: V3 = [-axis[1], axis[0], 0]
  const crest = [113.6, 119.6, 125.6]
  const lifty = (x: number): P2 => line.at(S(x, 132.4 - (x - 61) * 0.2587, S(56, 133.7), S(180, 101.6)))
  const BEAM = 22.0
  for (const x of [72, 78, 84, 90, 96, 102, 108, ...crest, 133.6, 141]) {
    const c = lifty(x), isC = crest.includes(x)
    const q = F.filter((v) => Math.abs(v.p[0] - M(c)[0]) < 0.7 && Math.abs(v.p[1] - M(c)[1]) < 1.2).reduce((u, v) => (Math.abs(v.p[0] - M(c)[0]) < Math.abs(u.p[0] - M(c)[0]) ? v : u))
    const h = isC ? BEAM : q.p[2] - 1.15, sp = Math.min(2.9, 0.9 + h * 0.09)
    for (const s of [1, -1]) {
      const top = add([M(c)[0], M(c)[1], h], mul(across, s * (isC ? 0.95 : 0.4)))
      column([c[0] + across[0] * s * sp, c[1] + across[1] * s * sp], top, isC ? 0.3 : 0.26)
      if (isC && q.p[2] - 1.2 > BEAM + 0.4) tube(P.green, [top, [top[0], top[1], q.p[2] - 0.95]], [0.24, 0.24], 4, true)
    }
    // The cross-head the track's tube rests on.
    { const z = isC ? q.p[2] - 1.15 : h - 0.1, c0: V3 = [M(c)[0], M(c)[1], z], w = isC ? 1.15 : 0.75; if (!isC || q.p[2] - 1.2 > BEAM + 0.4) tube(P.green, [add(c0, mul(across, w)), add(c0, mul(across, -w))], [0.2, 0.2], fine ? 8 : 4, 'both') }
    if (h > 9 && fine) tube(P.green, [add([M(c)[0], M(c)[1], h * 0.86], mul(across, 0.8)), add([M(c)[0], M(c)[1], h * 0.86], mul(across, -0.8))], [0.16, 0.16], 4, 'both')
  }
  // The green platform that ties the three crest frames, below the lift motor.
  {
    const A = lifty(112.6), B = lifty(127), A2 = lifty(112.4), B2 = lifty(119.8)
    for (const s of [1, -1]) {
      const o = mul(across, s * 1.0), v = (q: P2, z: number): V3 => add([M(q)[0], M(q)[1], z], o)
      tube(P.green, [v(A, BEAM), v(B, BEAM)], [0.26, 0.26], 4, 'both')
      if (fine) { tube(P.green, [v(A2, 23.6), v(B2, 24.1)], [0.17, 0.17], 4, 'both'); tube(P.green, [v(B2, 24.1), v(lifty(123.4), BEAM)], [0.12, 0.12], 4) }
    }
    const c = lifty(125.4), z = BEAM + 0.75
    slab(P.stone, [M(c)[0], M(c)[1], z], mul(axis, 1.1), mul(across, 0.85), [0, 0, 0.55])
    slab(P.green, add([M(lifty(125.9))[0], M(lifty(125.9))[1], BEAM + 0.05], [0, 0, 0]), mul(axis, 0.35), mul(across, 3), [0, 0, 0.22])
  }
  // Loops: from a head on each flank of the loop a pair of legs down and out, and columns under the crossing.
  k.inversions.filter((v) => v.inv.kind === 'loop').forEach(({ pts }, i) => {
    const top = pts.reduce((a, b) => (b.p[2] > a.p[2] ? b : a)), it = pts.indexOf(top)
    const up = pts.slice(0, it), dn = pts.slice(it)
    const at = (a: TrackFrame[], z: number) => a.filter((q) => Math.abs(q.p[0] - top.p[0]) < 9).reduce((u, v) => (Math.abs(v.p[2] - z) < Math.abs(u.p[2] - z) ? v : u))
    for (const [q, dir, reach] of [[at(up, i ? 13 : 14), 1, 4.6], [at(dn, i ? 11.5 : 12.5), -1, 4.2]] as [TrackFrame, number, number][]) {
      const head = add(q.p, mul(q.up, -1.0)), o = mul(axis, dir)
      // A tapered steel head welded to the tube.
      const low = add(add(head, mul(o, 0.75)), [0, 0, -2.6])
      tube(P.green, [add(head, [0, 0, 0.45]), add(add(head, mul(o, 0.3)), [0, 0, -0.8]), low], [0.16, 0.45, 0.8], fine ? 6 : 4, true)
      for (const s of [1, -1]) {
        // Out and across, wherever the leg clears the tracks that cross at the loop's foot.
        const top_ = add(low, add(mul(across, s * 0.45), [0, 0, 0.35])), own = F.reduce((m, f, j) => (Math.hypot(...sub(f.p, q.p)) < Math.hypot(...sub(F[m].p, q.p)) ? j : m), 0)
        const at_ = (a: number, b: number): V3 => { const w = add(add(head, mul(o, a)), mul(across, s * b)); return [w[0], w[1], 0.1] }
        const spots = Array.from({ length: 23 * 15 }, (_, j) => [-3 + (j % 23) * 0.5, 1.2 + Math.floor(j / 23) * 0.5]).sort((u, v) => Math.hypot(u[0] - reach, u[1] - 3) - Math.hypot(v[0] - reach, v[1] - 3))
        const high = add(low, add(mul(across, s * 0.35), [0, 0, 1.7])), way = [top_, high].flatMap((t) => spots.map(([a, b]) => [at_(a, b), t])).find((v) => free(v, 0.42, own, 4)), foot = way?.[0]
        if (!foot) { lost.push(`loop ${i} leg ${dir}/${s}`); continue }
        column([foot[0] + ANCHOR[0], foot[1] + ANCHOR[1]], way![1], 0.42)
      }
      if (fine) { const u = add(add(head, mul(o, 1.45)), [0, 0, -4.4]); tube(P.green, [add(u, mul(across, 0.8)), add(u, mul(across, -0.8))], [0.15, 0.15], 5) }
    }
    const [x0] = [top.p[0]]
    for (const [a, xs] of [[up, [-7.4, -2.8, 1.7]], [dn, [-1.7, 2.8, 7.4]]] as [TrackFrame[], number[]][]) for (const dx of xs) {
      const lowHalf = a.filter((q) => q.p[2] < 9)
      const q = lowHalf.reduce((u, v) => (Math.abs(v.p[0] - x0 - dx) < Math.abs(u.p[0] - x0 - dx) ? v : u))
      // Where the other branch passes under or beside it, the column moves along.
      const near_ = lowHalf.filter((v) => v.p[2] > 1.6 && Math.abs(v.p[0] - q.p[0]) < 3).sort((u, v) => Math.abs(u.p[0] - q.p[0]) - Math.abs(v.p[0] - q.p[0]))
      const ok = near_.map((v) => add(v.p, mul(v.up, -0.92))).find((t) => { const own = F.reduce((m, f, j) => (Math.hypot(...sub(f.p, t)) < Math.hypot(...sub(F[m].p, t)) ? j : m), 0); return free([[t[0], t[1], 0.1], add(t, [0, 0, -0.3])], 0.45, own, 4) })
      if (ok) saddle(ok, 0.42, 1.1); else lost.push(`loop ${i} column ${dx}`)
    }
  })
  // Corkscrews: a stout column where the track stands on its side, one either way out.
  for (const [x, y, z] of [[241.4, 51, 5.9], [228.4, 61.1, 6], [213.4, 57.8, 5.9], [201.8, 68.2, 5.6]] as V3[]) { const f = near(x, y, z); saddle(add(f.p, mul(f.up, -0.92)), 0.46, 1.5) }
  { const f = near(220.3, 59.5, 2), t = add(f.p, mul(f.up, -D)); column([t[0] + ANCHOR[0], t[1] + ANCHOR[1]], t, 0.42) }

  // Level stretches still without a column within reach get one about every 9 m,
  // clear of the station, whose platform carries the track.
  const inStation = ([x, y]: V3) => { const [cx, cy] = M([78.4, 109.5]), d = Math.hypot(32.6, 7.95), u = (32.6 * (x - cx) - 7.95 * (y - cy)) / d, w = (7.95 * (x - cx) + 32.6 * (y - cy)) / d; return Math.abs(u) < 17.5 && Math.abs(w) < 7 }
  let bare = 0
  F.forEach((f, i) => {
    const t = add(f.p, mul(f.up, -D))
    bare = tops.some((q) => Math.hypot(...sub(q, t)) < 4.5) || f.up[2] < 0.8 || t[2] - g(t[0], t[1]) < 0.25 || inStation(f.p) ? 0 : bare + (i ? Math.hypot(...sub(f.p, F[i - 1].p)) : 0)
    if (bare > 4 && free([[t[0], t[1], 0], t], 0.33, i)) { column([t[0] + ANCHOR[0], t[1] + ANCHOR[1]], t, 0.33); bare = 0 }
  })
  if (lost.length) console.log('no clear footing:', lost.join(' | '))

  // Walkways up both sides of the lift and beside the brakes.
  const part = (a: number, b: number) => F.filter((f) => f.s >= k.at(a).s && f.s <= k.at(b).s)
  catwalk(P.white, part(S(63, 131.9), S(124.6, 115.9)), { off: 0.9, w: 0.75, dz: -0.3, rail: fine ? P.white : undefined })
  catwalk(P.stone, part(S(113, 100.7, HX), line.total - 1), { off: 0.95, w: 0.8, dz: -0.35, rail: fine ? P.green : undefined })
  // The brakes' red magnet beams, fitted before the 2026 season, between and over the rails.
  {
    const B = part(S(111.5, 101, HX), S(97, 104.8, HX)), a = B[0], b = B[B.length - 1]
    const d = sub(b.p, a.p), L = Math.hypot(...d), t = unit(d), c = add(a.p, mul(d, 0.5))
    if (!fine) slab(P.red, add(c, [0, 0, 0.12]), mul(t, L / 2), mul(across, 0.62), [0, 0, 0.12])
    else for (let i = 0; i < 14; i++) slab(P.red, add(add(a.p, mul(d, (i + 0.5) / 14)), [0, 0, 0.02]), mul(t, 0.33), mul(across, 0.8), [0, 0, 0.13])
    if (fine) for (const s of [1, -1]) slab(P.red, add(c, add(mul(across, s * 0.25), [0, 0, 0.12])), mul(t, L / 2), mul(across, 0.05), [0, 0, 0.16])
  }
  station(P, fine, g)
}

const MATS: [keyof Parts, Swatch][] = [['white', WHITE], ['green', GREEN], ['glass', GLASS], ['brick', BRICK], ['red', RED], ['stone', PALETTE.stone]]

const CORAL = finish('train-red', 0xc43c38, 0.6), AZURE = finish('train-blue', 0x4388c2, 0.6), BLACK = finish('train-black', 0x2d2e33)
/** Metres from one car to the next. */
const PITCH = 2.4
/**
 * The train of 2026: six cars of two rows of two. A black underframe with a pair of
 * wheels at the front of each side; over it a red wedge and a blue band; a white hip
 * shell with a red and blue panel beside every seat, red seat backs and vest bars;
 * a long red nose with a white line. x forward, y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const make = (nose: boolean): CarParts => {
    const red = new Part(), blue = new Part(), white = new Part(), black = new Part(), w = 0.66
    slab(black, [-0.05, 0, 0.41], [1.08, 0, 0], [0, 0.56, 0], [0, 0, 0.08])
    slab(black, [-0.1, 0, 0.6], [1.0, 0, 0], [0, w - 0.03, 0], [0, 0, 0.08], 'd')
    for (const s of [1, -1]) {
      const y = s * w, side = (p: Part, q: P2[]) => poly(p, q.map(([x, z]) => [x, y, z]), [0, s, 0])
      side(red, [[-1.12, 0.52], [1.12, 0.3], [1.12, 0.52], [-1.12, 0.62]]); side(blue, [[-1.12, 0.62], [1.12, 0.52], [1.12, 0.66], [-1.12, 0.78]])
      poly(blue, [[-1.12, y, 0.78], [1.12, y, 0.66], [1.12, y - s * 0.1, 0.66], [-1.12, y - s * 0.1, 0.78]], [0, 0, 1])
      // Hip shells.
      for (const x of [0.1, -0.95]) {
        const q: P2[] = [[x - 0.12, 0.7], [x + 0.3, 0.7], [x + 0.46, 0.92], [x + 0.3, 1.1], [x - 0.12, 1.16]], c: P2[] = [[x - 0.02, 0.8], [x + 0.26, 0.78], [x + 0.36, 0.92], [x + 0.25, 1.02], [x - 0.02, 1.06]]
        side(white, q); poly(red, q.map(([u, z]) => [u, y - s * 0.09, z]), [0, -s, 0]); poly(red, [[q[2][0], y, q[2][1]], [q[3][0], y, q[3][1]], [q[3][0], y - s * 0.09, q[3][1]], [q[2][0], y - s * 0.09, q[2][1]]], [1, 0, 1]); poly(red, [[q[3][0], y, q[3][1]], [q[4][0], y, q[4][1]], [q[4][0], y - s * 0.09, q[4][1]], [q[3][0], y - s * 0.09, q[3][1]]], [0, 0, 1])
        poly(red, c.map(([u, z]) => [u, y + s * 0.012, z]), [0, s, 0]); poly(blue, c.map(([u, z]) => [x + 0.15 + (u - x - 0.15) * 0.68, y + s * 0.02, 0.92 + (z - 0.92) * 0.62]), [0, s, 0])
      }
      // Wheels on the rail, on their black carrier.
      slab(black, [0.92, s * 0.72, 0.1], [0.3, 0, 0], [0, 0.045, 0], [0, 0, 0.2], 'dD')
      for (const x of [0.77, 1.07]) tube(black, [[x, s * 0.54, 0.14], [x, s * 0.67, 0.14]], [0.14, 0.14], 6, true)
    }
    for (const x of [0.02, -1.03]) for (const y of [0.31, -0.31]) {
      slab(red, [x - 0.03, y, 1.11], [0.06, 0, 0], [0, 0.26, 0], [-0.09, 0, 0.35], 'd')
      slab(black, [x + 0.05, y, 1.13], [0.025, 0, 0], [0, 0.17, 0], [-0.075, 0, 0.28], 'dDA')
      tube(red, [[x + 0.02, y, 1.4], [x + 0.32, y, 1.22], [x + 0.4, y, 0.98]], [0.05, 0.06, 0.05], 3)
    }
    for (const x of [0.02, -1.03]) slab(black, [x + 0.24, 0, 0.82], [0.24, 0, 0], [0, 0.54, 0], [0, 0, 0.09], 'dbB')
    if (nose) {
      // From the first row's knees down to a blunt lip.
      const A = (s: number): V3[] => [[1.1, s * w, 0.3], [1.1, s * w, 0.98], [1.5, s * 0.6, 0.94], [1.86, s * 0.5, 0.62], [1.84, s * 0.5, 0.42]], L = A(1), Q = A(-1)
      for (const [a, s] of [[L, 1], [Q, -1]] as [V3[], number][]) { poly(red, [a[0], a[1], a[2], a[3], a[4]], [0.2, s, 0]); poly(blue, [add(a[0], [0, s * 0.012, 0.22]), add(a[0], [0, s * 0.012, 0.36]), add(a[4], [0.01, s * 0.014, 0.09]), add(a[4], [0.01, s * 0.014, 0])], [0.2, s, 0]) }
      for (const [i, n] of [[1, [0, 0, 1]], [2, [1, 0, 1]], [3, [1, 0, 0]]] as [number, V3][]) poly(red, [L[i], Q[i], Q[i + 1], L[i + 1]], n)
      poly(red, [L[0], Q[0], Q[4], L[4]], [0, 0, -1]); poly(red, [L[0], L[1], Q[1], Q[0]], [-1, 0, 0])
      const k = (u: number, y: number): V3 => [1.5 + 0.36 * u + 0.012, y, 0.94 - 0.32 * u + 0.012], n: V3 = [0.66, 0, 0.75]
      for (const s of [1, -1]) poly(white, [k(0, s * 0.44), k(0, s * 0.4), k(0.92, s * 0.27), k(0.92, s * 0.31)], n)
      poly(white, [k(0.84, 0.31), k(0.84, -0.31), k(0.92, -0.31), k(0.92, 0.31)], n); poly(white, [k(0.3, 0.17), k(0.3, -0.17), k(0.55, -0.15), k(0.55, 0.15)], n)
    }
    return [{ part: red, material: CORAL }, { part: blue, material: AZURE }, { part: white, material: WHITE }, { part: black, material: BLACK }]
  }
  const first = make(true), rest = make(false)
  return Array.from({ length: 6 }, (_, i) => (i ? rest : first))
}
/** The train on its way round. The kit's `s` runs along the plan, so the loops' own length is measured here. */
function run(frames: TrackFrame[]) {
  let s = 0
  const F: Place[] = frames.map((f, i) => ({ p: f.p, t: f.t, up: f.up, s: (s += i ? Math.hypot(...sub(f.p, frames[i - 1].p)) : 0) }))
  const near = (x: number, y: number, from: number, to: number) => { const q = M([x, y]); return F.filter((f) => f.s >= from && f.s <= to).reduce((a, b) => (Math.hypot(b.p[0] - q[0], b.p[1] - q[1]) < Math.hypot(a.p[0] - q[0], a.p[1] - q[1]) ? b : a)).s }
  const crest = F.reduce((a, b) => (b.p[2] > a.p[2] ? b : a)).s
  return train(F, trainCars(), { start: near(78.4, 109.5, 0, 40), lift: near(65, 131.4, 60, 130), crest, brake: near(113.5, 100.5, 610, Infinity), creep: 2.5, chain: 2.2, losses: [0.01, 0.0005], dwell: 10 }, { pitch: PITCH, base: 1.6, off: 0.05, twist: 1.5, raise: FOOTING })
}

if (import.meta.main) {
  const c0 = S(250.5, 51.6, EAST), c1 = S(187.5, 63.9, EAST)
  const rel = (s: number, h: number) => { const [x, y] = line.at(s); return h - gnd(x, y) }
  await buildCoaster({
    name: 'Big Loop', out: '../models/heidepark-big-loop.glb', chain: CHAIN, anchor: ANCHOR, ground: GROUND, origin: ORIGIN,
    profile: EL.map((e) => ({ name: e.name, s: e.s, z: rel(e.s, e.h), r: e.r })),
    lift: [1, S(118.4, 117.4)],
    brakes: [{ from: S(127, 96.6, HX), to: line.total - 1, z: rel(line.total - 6, 78.2), head: 0.5 }],
    inversions: [
      { kind: 'loop', name: 'first loop', from: S(180, 101.6), to: S(203.6, 97.7), height: 16, rTop: 3.6, offset: 2.3 },
      { kind: 'loop', name: 'second loop', from: S(203.6, 97.7) + 0.5, to: S(227, 93.7), height: 14.9, rTop: 3.4, offset: 2.3 },
      { kind: 'path', name: 'corkscrews', from: c0, to: c1, points: CORK.map(({ p }) => [p[0], p[1], p[2] + LAKE - gnd(p[0], p[1])]) },
    ],
    banks: [{ from: S(119, 93.2, EAST, HX), to: S(135.2, 91.5, HX), deg: 40, name: 'helix' }],
    bents: [{ from: 0, to: line.total - 0.5, at: [] }], // every support is placed in `theme`
    losses: [0.01, 0.0005], track: TRACK,
    station: { ring: [[70, 110], [72, 110], [72, 112], [70, 112]], posts: [], roofZ: 3 },
    colours: { deck: [WHITE.name, WHITE.color], spine: 'deck', supports: [GREEN.name, GREEN.color], station: [BRICK.name, BRICK.color], stationRoof: [RED.name, RED.color] },
    supportR: [0.35, 0.4, 0.4], meta: { height: 30, trackLength: 706 },
    extras: (k) => {
      // Frames every half metre of track, loops included.
      const F: TrackFrame[] = []
      for (let s = 0; s < line.total; s += 0.15) { const f = k.at(s); if (!F.length || Math.hypot(...sub(f.p, F[F.length - 1].p)) > 0.3) F.push(f) }
      fatten(F, k)
      // Roll through the corkscrews: from the set ups, evenly between them.
      const i0 = F.findIndex((f) => f.s >= k.at(c0).s), i1 = F.findIndex((f) => f.s >= k.at(c1).s)
      let i = i0
      for (const { p, up } of CORK) {
        const q: V3 = [...M([p[0], p[1]]), p[2]]
        let j = i + 1
        for (let m = i + 1; m < i1; m++) if (Math.hypot(...sub(F[m].p, q)) < Math.hypot(...sub(F[j].p, q))) j = m
        rollTo(F, i, j, up); i = j
      }
      rollTo(F, i, i1 + 4, [0, 0, 1])
      report(F)
      const make = (): Parts => ({ white: new Part(), green: new Part(), glass: new Part(), brick: new Part(), red: new Part(), stone: new Part() })
      const fine = make()
      vekoma(fine.white, F, 1.2)
      theme(k, F, fine, true)
      cutAtDatum(Object.values(fine))
      const meta = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 30, trackLength: 706 }
      const ride = run(F), glb = writeGlb('Big Loop', MATS.map(([n, m]) => ({ part: fine[n], material: m })), meta, ride)
      console.log(ride.report)
      Bun.write(new URL('../models/heidepark-big-loop.detail.glb', import.meta.url).pathname, glb)
      console.log(`detail: ${Object.values(fine).reduce((s, p) => s + p.triangles, 0)} triangles, ${glb.length} bytes`)
      const low = make()
      for (const p of Object.values(k.parts)) clear(p)
      low.white = k.parts.deck; low.green = k.parts.supports; low.brick = k.parts.stone; low.red = k.parts.roof
      ribbon(low.white, F, TRACK, 12)
      theme(k, F, low, false)
      cutAtDatum(Object.values(low))
      return [{ part: low.glass, material: GLASS }, { part: low.stone, material: PALETTE.stone }]
    },
  })
  console.log('anchor', toLonLat(ANCHOR).map((v) => v.toFixed(7)).join(', '))
}

/** Frames i0..i1 rolled linearly from the first one's up to `end`, with the twist carried along the curve. */
function rollTo(F: TrackFrame[], i0: number, i1: number, end: V3) {
  const ups: V3[] = [F[i0].up]
  for (let i = i0 + 1; i <= i1; i++) { const u = ups[ups.length - 1]; ups.push(unit(sub(u, mul(F[i].t, dot(u, F[i].t))))) }
  const last = ups[ups.length - 1], t1 = F[i1].t, goal = unit(sub(end, mul(t1, dot(end, t1)))), ang = Math.atan2(dot(goal, cross(t1, last)), dot(goal, last))
  for (let i = i0; i <= i1; i++) {
    const a = (ang * (i - i0)) / (i1 - i0), t = F[i].t, b = ups[i - i0], up = unit(add(mul(b, Math.cos(a)), mul(cross(t, b), Math.sin(a))))
    F[i] = { ...F[i], up, left: cross(up, t) }
  }
}

/** The real loops are rounder than the kit's teardrop: widen them along the ride from just over the crossing up. */
function fatten(F: TrackFrame[], k: CoasterKit) {
  for (const { pts } of k.inversions.filter((v) => v.inv.kind === 'loop')) {
    const top = pts.reduce((a, b) => (b.p[2] > a.p[2] ? b : a)).p, e = sub(pts[pts.length - 1].p, pts[0].p), d = unit([e[0], e[1], 0])
    const i0 = F.findIndex((f) => f.s >= pts[0].s), i1 = F.findIndex((f) => f.s >= pts[pts.length - 1].s)
    for (let i = i0; i <= i1; i++) {
      const p = F[i].p, u = Math.max(0, Math.min(1, (p[2] - top[2] + 14) / 6)), x = dot(sub(p, top), d)
      if (Math.abs(x) < 7) F[i] = { ...F[i], p: add(p, mul(d, x * 0.19 * u * u * (3 - 2 * u))) }
    }
    for (let i = i0 + 1; i < i1; i++) {
      const t = unit(sub(F[i + 1].p, F[i - 1].p)), up = unit(sub(F[i].up, mul(t, dot(F[i].up, t))))
      F[i] = { ...F[i], t, up, left: cross(up, t) }
    }
  }
}
