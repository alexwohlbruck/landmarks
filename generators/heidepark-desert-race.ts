/**
 * Desert Race, Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-desert-race.ts   (REPORT=1 for the element table)
 * Writes models/heidepark-desert-race.glb and models/heidepark-desert-race.detail.glb.
 *
 * Intamin accelerator coaster, opened 15 May 2007. Built with
 * ./coaster-kit.ts (plan, profile, energy, banking) and helpers from
 * heidepark-krake.ts; the track is swept here, and the supports are set out
 * from its frames. Ride order: station, hydraulic launch, a climbing right
 * turn, the 19 m airtime curve, a left turn down to the ground, the second
 * airtime curve crossing under the first, a low right turn inside the first
 * one, a hop, a dip, the brake hill beside the station, a last drop, a small
 * hop and the turn back.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at ANCHOR. y = 0 is 70.6 m NHN, the lowest
 * ground under the ride; the site is nearly flat.
 *
 * Sources
 * - OpenStreetMap (ODbL): track way/225700717 and way/249669832, station
 *   way/129220893, helicopter way/279248579, engine house way/225700716,
 *   train hall way/129220896. The trace runs up to 4 m off the real track and
 *   was redrawn. Its "tunnel" (way/249669832) is only the crossing under the
 *   first hill; there is no tunnel.
 * - LGLN (2017), DOM1 and DGM1, flown 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : plan and rail heights of the
 *   whole track, roofs, the helicopter's height.
 * - LGLN (2026), DOP20 aerial of 2026-05-02, and the one of 2024-09-06, CC BY
 *   4.0: that all of this still stands, the helicopter's plan and blades, the
 *   roofs, and the supports' footings and struts.
 * - Published (de.wikipedia.org/wiki/Desert_Race, rcdb.com/3617.htm): 19 m
 *   high, 650 m long, 0 to 100 km/h in 2.3 s, no inversions.
 *
 * Photos (Wikimedia Commons, category "Desert Race"), all evidence
 * - "Desert Race Luftbild.JPG", YanCoasterman, CC BY-SA 3.0, 2011: the whole
 *   ride from the tower in the north-west.
 * - "Desert Race Airtimecurve.JPG", "Desert Race in break.JPG", "Desert Race
 *   Launch.JPG", YanCoasterman, CC BY-SA 3.0, 2010 to 2012: truss track,
 *   struts, the hall's stucco, buttresses and door, the launch.
 * - "Desert Race at Heide Park.jpg", Martin Lewison, CC BY-SA 2.0, 2010: the
 *   station inside, and the ride behind it.
 * - "Desert Race Heide-Park Soltau.jpg", TBloemink, CC BY-SA 3.0, 2011: the
 *   helicopter on its platform.
 * - "Heide Park Resort , Soltau. - panoramio (15).jpg", "(16)", "(18)", Sami
 *   The Jaguar, CC BY 3.0, 2011. "(16)" shows the helicopter from the
 *   north; "Heidepark desert race.webm", pedder63, CC BY 3.0, 2011.
 *
 * Measured: the plan, rail heights, roof heights and outlines.
 * Estimated: banking (from speed and curvature, held to 60 degrees), the
 * supports' exact spots between the footings seen, the helicopter's body
 * (a Mil Mi-8: 18 m long, scaled to the aerial), the station's inside.
 *
 * The train hall belongs to the ride: the 2017 height model has a deck 1.9 m
 * up from the main track to its north door, and a track 1.7 m up running 7 m
 * out of its south end; both are in the 2026 aerial, the first also in
 * "Desert Race in break.JPG". The south door is inferred from that track.
 *
 * Left out: rocks and planting, fences, the queue's sail roof
 * (way/279248580), the photo shop and the snack bar (separate buildings),
 * and the old off-road cars, not to be made out in the 2026 aerial.
 * The helicopter's "Race control" lettering is too small for the map.
 * Night: no night photo, so nothing is lit.
 * Doubts: the close photos are from 2010 to 2012; the 2026 aerial shows the
 * same layout, roofs and helicopter, but not whether anything was repainted.
 * The hall's east side is taken to match its west side.
 *
 * Clearance (estimated): The helicopter deck's columns stand clear of the launch track.
 *
 * The close-up model moves (STYLE.md, "Animation"): the red one of the ride's
 * two trains, five cars of two rows of two, rolls out of the station, is
 * launched to 100 km/h in the published 2.3 s and runs round the track, empty,
 * at the speed the energy check gives; the brakes' paces are estimates. Frame 0
 * stands in the station. Form and colours are from "Desert Race in break.JPG"
 * (2010) and "Desert Race Airtimecurve.JPG" (2012); the other train is blue
 * ("Desert Race Launch.JPG"). The cars' length is scaled off the photos, and
 * the number boards are blank. Where the track crosses close over itself east
 * of the launch, the close-up model's truss is up to 0.6 m shallower, clear of
 * the seats, and one buttress of the train hall stands 0.15 m nearer its wall.
 */
import { buildCoaster, type CoasterKit, type CoasterSpec, type TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { FOOTING, ORIGIN, add, along, allFrames, catwalk, clear, clearOf, cutAtDatum, dot, measured, mul, nearest, poly, report, ribbon, slab, terrain, toLonLat, tube, unit, walls, type P2 } from './heidepark-krake'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'

// Park frame: x east, y north of 53.0244 N, 9.8785 E. From the station's
// south-west end, in ride direction.
const CHAIN: P2[] = [
  [122.7, -320.6], [133, -312.4], [146, -302.3], [158, -292.9], [170, -283.7], [182, -274.7], [190.1, -268.8], [198.2, -262.6], [206, -256.5], [214, -250.2], [220.4, -244.9],
  // the climbing right turn
  [225.3, -241.2], [229.7, -238.6], [234.1, -236.8], [238.8, -236.1], [243.6, -236.3], [248.2, -237.6], [252.6, -239.8], [256.5, -242.7], [259.8, -246.6], [262.4, -251], [264.2, -255.8], [264.9, -260.9], [264.6, -266], [263.3, -271], [261.1, -275.6], [258, -279.6], [254.1, -282.9], [249.5, -285.1], [244.4, -286.2], [239.3, -286.5],
  // over the top, and the left turn down and round
  [234.2, -286.5], [229.2, -286.4], [224.2, -286.6], [219.4, -287.3], [214.7, -288.5], [210.2, -290.6], [206.4, -293.4], [203.6, -297], [202, -301.3], [201.4, -306.1], [202.2, -311], [204.5, -315.3], [208.2, -318.7], [212.6, -320.6], [217.6, -320.9], [222.5, -320], [227, -317.8], [230.6, -314.2], [232.8, -309.6], [233.7, -304.7],
  // the second hill
  [233.5, -299.7], [232.3, -294.9], [230.3, -290], [228.2, -285.6], [226, -281.3], [223.9, -277], [221.9, -272.3], [220.2, -267.5], [219.2, -262.6], [219.3, -257.7], [220.4, -252.8],
  // the low right turn inside the first
  [222.5, -248.5], [225.6, -244.6], [229.7, -241.5], [234.4, -239.5], [239.3, -238.6], [244.5, -238.7], [249.5, -240.1], [254, -242.9], [257.8, -246.8], [260.6, -251.3], [262, -256], [262.3, -261], [261.8, -266], [260.4, -271], [257.9, -275.2], [254.3, -279], [249.9, -281.7], [244.9, -283.3], [239.9, -283.9],
  // the hop, the dip and the brake hill
  [234.8, -283.5], [229.8, -282.2], [225.2, -280.5], [220.6, -278.8], [215.7, -277.4], [210.8, -276.3], [206, -275.4], [201.1, -275], [196.1, -275.3], [191.2, -276.3], [186.7, -278], [182.6, -280.4], [178.6, -283.2], [174.6, -286.2], [170.5, -289.2], [166.3, -292.2], [162, -295.2], [158, -298.2],
  // the last drop and the turn home
  [154.2, -301.2], [150.9, -304.7], [148.7, -308.8], [147.6, -313.3], [147.1, -318], [146.8, -323], [145.8, -328], [143.5, -332.7], [140, -336.6], [135.8, -339.4], [131, -340.8], [126, -340.9], [121.4, -339.3], [118.2, -336], [116.9, -331.5], [117.4, -327], [119.4, -323.4],
]
const GROUND: CoasterSpec['ground'] = {
  x0: 90, y0: -350, step: 10, base: 0,
  rows: [
    [70.8, 74.3, 75.7, 75.6, 74.0, 72.9, 71.8, 70.9, 70.6, 70.5, 70.5, 70.4, 70.1, 75.3, 75.5, 75.5, 75.4, 75.4, 74.1, 73.8],
    [70.9, 71.2, 71.2, 71.3, 71.3, 71.3, 71.1, 70.7, 70.5, 70.6, 70.3, 70.4, 70.5, 71.5, 71.8, 71.6, 71.0, 70.3, 70.0, 69.7],
    [71.0, 71.0, 71.2, 71.4, 71.5, 71.6, 71.2, 70.7, 70.4, 70.5, 70.5, 71.0, 71.0, 71.0, 70.6, 69.9, 69.7, 69.3, 69.0, 68.9],
    [71.0, 71.0, 71.0, 71.3, 71.4, 71.6, 71.2, 70.9, 70.6, 70.6, 70.8, 71.1, 71.1, 71.1, 71.0, 70.9, 69.4, 69.1, 68.9, 68.9],
    [71.0, 71.1, 70.9, 71.1, 71.2, 71.3, 71.3, 71.2, 70.9, 70.6, 70.8, 71.1, 71.0, 71.3, 71.1, 71.0, 70.4, 69.2, 68.7, 68.8],
    [71.1, 71.0, 70.9, 70.7, 71.8, 71.9, 71.9, 71.3, 71.1, 70.7, 70.8, 71.1, 71.1, 71.2, 71.1, 71.1, 70.9, 70.1, 69.0, 68.7],
    [70.9, 71.0, 71.0, 70.7, 70.6, 71.6, 71.6, 71.6, 71.3, 70.9, 70.8, 71.0, 71.1, 71.1, 71.1, 71.1, 71.1, 71.0, 70.0, 69.0],
    [70.7, 70.7, 70.7, 70.6, 70.5, 70.5, 71.3, 71.4, 71.3, 71.2, 71.0, 71.1, 71.1, 71.1, 71.0, 71.0, 71.1, 71.1, 70.8, 69.5],
    [70.9, 70.5, 70.3, 70.1, 70.0, 70.3, 70.4, 70.8, 71.0, 71.1, 71.2, 71.2, 71.2, 71.1, 70.9, 70.8, 71.0, 71.2, 71.0, 69.9],
    [69.5, 69.8, 69.7, 69.8, 70.6, 69.3, 70.3, 70.6, 71.1, 70.9, 70.9, 71.2, 71.2, 70.9, 70.8, 70.8, 71.2, 71.1, 71.0, 71.8],
    [69.6, 69.6, 69.5, 69.6, 69.7, 69.7, 68.9, 70.6, 70.6, 70.8, 70.8, 70.9, 70.9, 70.9, 70.9, 70.9, 70.8, 71.1, 71.0, 71.8],
    [69.6, 69.6, 69.8, 71.0, 71.5, 70.8, 71.7, 71.3, 70.7, 70.8, 70.8, 70.8, 70.6, 70.6, 70.9, 70.9, 71.1, 71.0, 70.9, 71.9],
    [69.6, 69.6, 69.6, 70.9, 71.5, 71.6, 70.8, 71.7, 71.1, 70.8, 70.8, 70.7, 70.5, 70.5, 71.0, 70.9, 71.0, 70.7, 70.1, 71.3],
    [69.6, 69.6, 69.8, 71.5, 71.6, 71.7, 71.6, 72.1, 72.6, 70.9, 70.8, 70.7, 70.4, 70.3, 70.2, 70.2, 70.1, 70.1, 69.8, 69.5],
  ],
}
/** The lowest map ground under the track, m NHN: the model's y = 0. */
const BASE = 70.6
for (const r of GROUND.rows) r.forEach((v, i) => { r[i] = Math.max(BASE, v) })
const line = along(CHAIN), gnd = terrain(GROUND)
const S = (x: number, y: number, after = 0, before = Infinity) => line.near(x, y, after, before)
const TOP1 = S(229.2, -286.4, 0, 260), LOW1 = S(220, -320.6), RING = S(262.3, -261, LOW1), HOP = S(220.6, -278.8, RING), BRK = S(170.5, -289.2, HOP)

// Rail heights over 71.1 m NHN, the ground round the ride, off the 2017 height model.
const FLOOR = 71.1
const EL: { name: string; s: number; h: number; r?: number }[] = [
  { name: 'station', s: 0, h: 1.9 },
  { name: 'launch', s: S(172, -282.2), h: 2.0, r: 200 },
  { name: 'first turn', s: S(264.9, -261, 0, 260), h: 6.4, r: 200 },
  { name: 'foot of the hill', s: S(263.3, -271, 0, 260), h: 6.6, r: 26 },
  { name: 'airtime curve 1 (19 m)', s: TOP1, h: 19.2, r: 33 },
  { name: 'valley', s: LOW1, h: 2.2, r: 46 },
  { name: 'airtime curve 2', s: S(224.4, -278, LOW1), h: 15.5, r: 22 },
  { name: 'shoulder', s: S(225, -245.3, LOW1), h: 5.6, r: 30 },
  { name: 'low turn', s: S(259, -248.6, LOW1), h: 3.0, r: 160 },
  { name: 'low turn, out', s: S(257.9, -275.2, LOW1), h: 3.0, r: 60 },
  { name: 'hop', s: HOP, h: 9.5, r: 24 },
  { name: 'dip', s: S(196, -275.3, HOP), h: 3.0, r: 24 },
  { name: 'brake hill', s: BRK, h: 10.2, r: 26 },
  { name: 'last dip', s: S(147.3, -316, BRK), h: 2.0, r: 26 },
  { name: 'small hop', s: S(141, -335.6, BRK), h: 4.9, r: 26 },
  { name: 'into the station', s: line.total - 4, h: 1.9, r: 60 },
]

const TRUSS = finish('track-charcoal', 0x4a4f58, 0.7)
const YELLOW = finish('support-yellow', 0xe2c46e)
const RED = finish('rescue-red', 0xb54e42)
const SAND = finish('desert-sand', 0xdfc9a8)
const STUCCO = finish('stucco-orange', 0xc6977a)
const METAL = finish('sheet-metal', 0xc3c8c8, 0.6)
const TRACK = { W: 1.9, RAIL: 0.3, DEPTH: 1.1, SPINE: 0.4 }
const ANCHOR: P2 = [190, -290]
const M = ([x, y]: P2): P2 => [x - ANCHOR[0], y - ANCHOR[1]]
interface Parts { track: Part; yellow: Part; red: Part; sand: Part; stucco: Part; roof: Part }

/** A bar of three sides, cheap enough for the truss's web. */
const bar = (p: Part, a: V3, b: V3, r: number, n = 3, cap: boolean | 'both' = false) => tube(p, [a, b], [r, r], n, cap)

/** Intamin's three-chord truss: two rails, a chord under them, a sleeper at each node and the web between. */
function truss(p: Part, F: TrackFrame[], bay: number) {
  const keep = [F[0]]
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > 6 || dot(f.t, l.t) < Math.cos(0.11) || dot(f.up, l.up) < Math.cos(0.16)) keep.push(f) }
  keep.push(F[0])
  // The chord hangs 1 m under the rails, less where the seats of a train on another stretch pass 1.84 m over theirs.
  const low = new Map<TrackFrame, number>(), chord = (f: TrackFrame) => low.get(f) ?? 1
  for (const f of F) {
    const c = add(f.p, mul(f.up, -1)), g = F.reduce((m, q) => { const v = sub(c, q.p), h = dot(v, q.up); return h > 0.5 && h < 2.6 && Math.abs(dot(v, q.t)) < 0.6 && Math.abs(dot(v, q.left)) < 0.88 ? Math.min(m, h) : m }, 9)
    if (g < 2.03) low.set(f, 1 - (2.03 - g))
  }
  // The dip eases in and out over 5 m.
  if (low.size) { const D = [...low]; for (const f of F) { const d = Math.min(1, ...D.map(([q, h]) => h + 0.05 * Math.hypot(...sub(q.p, f.p)))); if (d < 1) low.set(f, d) } console.log(`truss chord raised at a crossing by up to ${(1 - Math.min(...D.map(([, h]) => h))).toFixed(2)} m`) }
  const at = (f: TrackFrame, l: number, u: number) => add(f.p, add(mul(f.left, l), mul(f.up, u === -1 ? -chord(f) : u)))
  for (const [l, u, r, n] of [[0.62, -0.1, 0.12, 5], [-0.62, -0.1, 0.12, 5], [0, -1, 0.13, 5]]) for (let i = 0; i + 1 < keep.length; i++) {
    const a = keep[i], b = keep[i + 1], N = (f: TrackFrame, j: number) => { const g = ((j + 0.5) / n) * 2 * Math.PI; return add(mul(f.left, Math.cos(g)), mul(f.up, Math.sin(g))) }
    const P = (f: TrackFrame, j: number) => add(at(f, l, u), mul(N(f, j), r))
    for (let k = 0; k < n; k++) {
      p.tri(P(a, k), P(a, k + 1), P(b, k + 1), undefined, undefined, undefined, [N(a, k), N(a, k + 1), N(b, k + 1)])
      p.tri(P(a, k), P(b, k + 1), P(b, k), undefined, undefined, undefined, [N(a, k), N(b, k + 1), N(b, k)])
    }
  }
  const nodes = [F[0]]
  let d = 0
  for (let i = 1; i < F.length; i++) { d += Math.hypot(...sub(F[i].p, F[i - 1].p)); if (d >= bay) { nodes.push(F[i]); d = 0 } }
  nodes.forEach((f, i) => {
    slab(p, at(f, 0, -0.16), mul(f.left, 0.62), mul(f.t, 0.09), mul(f.up, 0.07), 'aA')
    const g = nodes[(i + 1) % nodes.length]
    for (const s of [1, -1]) {
      // Down to the chord at every other node and up again.
      if (i % 2) bar(p, at(f, s * 0.6, -0.15), at(g, 0, -1), 0.075)
      else bar(p, at(f, 0, -1), at(g, s * 0.6, -0.15), 0.075)
    }
  })
}

/** Yellow columns under the track, every so often, with a raking strut outside the bend where it is high. */
function supports(P: Parts, k: CoasterKit, F: TrackFrame[], fine: boolean) {
  const sides = fine ? 10 : 6, L = [0]
  for (let i = 1; i < F.length; i++) L.push(L[i - 1] + Math.hypot(...sub(F[i].p, F[i - 1].p)))
  const total = L[L.length - 1]
  /** Clear of every other stretch of track. */
  const free = (a: V3, b: V3, i: number) => {
    const D = Math.hypot(...sub(b, a))
    for (let t = 0; t <= D; t += 1) {
      const c = add(a, mul(sub(b, a), t / D))
      for (let j = 0; j < F.length; j += 2) {
        const ds = Math.abs(L[j] - L[i])
        if (Math.min(ds, total - ds) < 9) continue
        if (Math.hypot(...sub(add(F[j].p, mul(F[j].up, 0.4)), c)) < 1.75) return false
      }
    }
    return true
  }
  const plinth = (x: number, y: number, r: number) => {
    const g = k.ground(x, y), s = r * 1.7, z0 = Math.max(0, g - 0.6), R: P2[] = [[x - s, y - s], [x + s, y - s], [x + s, y + s], [x - s, y + s]]
    walls(P.sand, R, z0, g + 0.3); poly(P.sand, R.map(([a, b]) => [a, b, g + 0.3] as V3), [0, 0, 1])
  }
  const launchEnd = k.at(S(220.4, -244.9, 0, 200)).s, stationEnd = k.at(S(163, -289, 0, 200)).s
  let next = 0
  for (let i = 0; i < F.length; i++) {
    if (L[i] < next) continue
    const f = F[i], h = f.p[2] - k.ground(f.p[0], f.p[1])
    const launch = f.s < launchEnd
    if (f.s < stationEnd) { next = L[i] + 4; continue }
    const top = add(f.p, mul(f.up, -1.02))
    let placed = false
    for (const o of [0, 5, -5, 9]) {
      const q = F[Math.max(0, Math.min(F.length - 1, i + o))], t = add(q.p, mul(q.up, -1.02)), z = Math.max(0, k.ground(t[0], t[1]) - 0.6), foot: V3 = [t[0], t[1], z]
      if (!free(foot, add(t, [0, 0, -0.4]), Math.max(0, Math.min(F.length - 1, i + o)))) continue
      const r = h > 9 ? 0.42 : 0.33
      if (launch) {
        // The launch stands on short twin posts.
        for (const s of [1, -1]) { const c = add(t, mul(q.left, s * 0.62)); tube(P.yellow, [[c[0], c[1], z], [c[0], c[1], t[2] + 0.72]], [0.24, 0.24], sides, true) }
      } else {
        tube(P.yellow, [foot, t], [r, r], sides, true)
        if (fine) { plinth(t[0], t[1], r); tube(P.yellow, [add(t, [0, 0, -0.75]), add(t, [0, 0, -0.45])], [r * 1.35, r * 1.35], sides, 'both') }
      }
      if (h > 5.5 && !launch) {
        // Towards the outside of the bend: away from where the riders lean.
        const lean = unit([q.up[0], q.up[1], 0]), dirs = Math.hypot(q.up[0], q.up[1]) > 0.12 ? [mul(lean, -1), lean] : [q.left, mul(q.left, -1)].map((v) => unit([v[0], v[1], 0]))
        for (const d of dirs) {
          const sp = Math.min(5.5, h * 0.42), head = add(t, [0, 0, -0.9]), x = t[0] + d[0] * sp, y = t[1] + d[1] * sp, sf: V3 = [x, y, Math.max(0, k.ground(x, y) - 0.6)]
          if (!free(sf, head, Math.max(0, Math.min(F.length - 1, i + o)))) continue
          tube(P.yellow, [sf, head], [r * 0.72, r * 0.72], sides)
          // The tall pairs are tied by a level pipe a good third of the way up.
          if (h > 8.5) { const w = 0.38, a = add(foot, mul(sub(t, foot), w)), b = add(sf, mul(sub(head, sf), (a[2] - sf[2]) / (head[2] - sf[2]))); if (free(a, b, Math.max(0, Math.min(F.length - 1, i + o)))) tube(P.yellow, [a, b], [0.2, 0.2], fine ? 8 : 4) }
          if (fine) plinth(x, y, r * 0.72)
          break
        }
      }
      placed = true
      break
    }
    next = L[i] + (placed ? (launch ? 9 : 8.2) : 2)
    void top
  }
}

/** Unit vectors along the station and launch (north-east) and to its left. */
const A: V3 = unit([24, 18.6, 0]), B: V3 = [-A[1], A[0], 0]

function station(P: Parts, k: CoasterKit, fine: boolean) {
  const [cx, cy] = M([152.3, -294.3]), z = (h: number) => h + FLOOR - BASE
  const at = (t: number, w: number, h: number): V3 => [cx + A[0] * t + B[0] * w, cy + A[1] * t + B[1] * w, h]
  const box = (p: Part, t0: number, t1: number, w0: number, w1: number, z0: number, z1: number, skip = '') => slab(p, at((t0 + t1) / 2, (w0 + w1) / 2, (z0 + z1) / 2), mul(A, (t1 - t0) / 2), mul(B, (w1 - w0) / 2), [0, 0, (z1 - z0) / 2], skip)
  // Where the launch line runs through it, from the axis of the roof.
  const f = k.at(S(152.3, -297.4, 0, 100)), w0 = dot(sub(f.p, at(0, 0, 0)), B)
  const L = 14.8
  // Platforms either side of the track, rendered walls.
  box(P.sand, -L, L, w0 + 1.2, 4.7, 0, z(2)); box(P.sand, -L, L, -4.7, w0 - 1.2, 0, z(2))
  box(P.sand, -L, L, 4.35, 4.7, z(2), z(3.2)); box(P.sand, -L, L - 5, -4.7, -4.4, z(2), z(3.1))
  // Two shallow gables, the north-east one higher; corrugated sheet on timber.
  for (const [t0, t1, e] of [[-L - 0.4, -4.5, 7.2], [-4.6, L + 0.4, 8.3]]) {
    const H = 5.05, R = 0.65, T = 0.28
    for (const s of [1, -1]) {
      const q = [at(t0, 0, z(e + R)), at(t1, 0, z(e + R)), at(t1, s * H, z(e)), at(t0, s * H, z(e))]
      poly(P.roof, q, add(mul(B, s * 0.1), [0, 0, 1])); poly(P.stucco, q.map((v) => add(v, [0, 0, -T])), [0, 0, -1])
      poly(P.roof, [q[2], q[3], add(q[3], [0, 0, -T]), add(q[2], [0, 0, -T])], mul(B, s))
      for (const t of fine ? [t0 + 0.8, (t0 + t1) / 2 - (t1 - t0) / 5, (t0 + t1) / 2 + (t1 - t0) / 5, t1 - 0.8] : [t0 + 0.9, t1 - 0.9]) if (s < 0) bar(P.track, at(t, s * 4.5, z(2)), at(t, s * 4.5, z(e)), fine ? 0.16 : 0.22, 4)
      if (fine) for (let i = 0; i < 4; i++) { const w = s * (0.7 + i * 1.2); bar(P.stucco, at(t0 - 0.2, w, z(e + R - (Math.abs(w) / H) * R - T - 0.1)), at(t1 + 0.2, w, z(e + R - (Math.abs(w) / H) * R - T - 0.1)), 0.13, 5, 'both') }
    }
    for (const [t, d] of [[t0, -1], [t1, 1]]) poly(P.stucco, [at(t, -H, z(e - T)), at(t, H, z(e - T)), at(t, H, z(e)), at(t, 0, z(e + R)), at(t, -H, z(e))], mul(A, d), true)
    if (fine) for (const t of [t0 + 0.8, (t0 + t1) / 2, t1 - 0.8]) bar(P.track, at(t, -4.6, z(e - 0.45)), at(t, 4.6, z(e - 0.45)), 0.15, 4, 'both')
  }
  // The block-built piers that carry the roof on the side of the paths.
  for (const [t, e] of [[L - 1, 8.1], [L - 7, 8.1], [L - 13, 8.1], [-6, 7], [-L + 0.8, 7]]) box(P.sand, t - 0.55, t + 0.55, 3.85, 4.95, 0, z(e), 'd')
  if (fine) {
    // Queue gates on the loading side, and the railing over the exit.
    for (let i = 0; i < 10; i++) for (const u of [0, 1]) bar(P.roof, at(-9 + i * 1.75, w0 + 1.7 + u * 1.3, z(2)), at(-9 + i * 1.75, w0 + 1.7 + u * 1.3, z(3.1)), 0.05)
    for (let i = 0; i < 10; i++) bar(P.roof, at(-9 + i * 1.75, w0 + 1.7, z(3.1)), at(-9 + i * 1.75, w0 + 3, z(3.1)), 0.05)
  }
}

/** A convex polygon cut in two where `f` is zero: the side where it is positive, then the rest. */
function cut(q: V3[], f: (v: V3) => number): [V3[], V3[]] {
  const a: V3[] = [], b: V3[] = []
  q.forEach((v, i) => {
    const w = q[(i + 1) % q.length], x = f(v), y = f(w)
    ;(x >= 0 ? a : b).push(v)
    if (x >= 0 !== y >= 0) { const m = add(v, mul(sub(w, v), x / (x - y))); a.push(m); b.push(m) }
  })
  return [a, b]
}

/** The "Race control" helicopter, a Mil Mi-8 in red and yellow, on its round platform over the launch. */
function helicopter(P: Parts, k: CoasterKit, F: TrackFrame[], fine: boolean) {
  const DECK = 5.9 + FLOOR - BASE, [mx, my] = M([169, -281.6]), d = unit([-13.6, -10.6, 0]), n: V3 = [-d[1], d[0], 0]
  // x ahead of the mast towards the nose, y to the machine's left, z over the platform.
  const at = (x: number, y: number, z: number): V3 => [mx + d[0] * x + n[0] * y, my + d[1] * x + n[1] * y, DECK + z]
  // Platform: a round steel deck on five yellow columns.
  const N = fine ? 28 : 14, R = 5.1, c = 1.6
  const ring = (r: number, z: number) => Array.from({ length: N }, (_, i) => at(c + r * Math.cos((i / N) * 2 * Math.PI), r * Math.sin((i / N) * 2 * Math.PI), z))
  poly(P.roof, ring(R, 0), [0, 0, 1]); poly(P.roof, ring(R, -0.35), [0, 0, -1])
  walls(P.roof, ring(R, 0).map((q) => [q[0], q[1]] as P2), DECK - 0.35, DECK)
  // Each column steps aside, still under the deck, where the launch track runs through its place.
  const free = clearOf(F, { hw: 0.85, hi: 1.9, w: TRACK.W, depth: TRACK.DEPTH })
  const spots: P2[] = []
  for (const [x, y] of [[-1.9, 2.4], [-1.9, -2.6], [4.9, 2.4], [4.6, -3.2]]) {
    const tries = [0, 0.4, 0.8, 1.2, 1.6, 2, 2.5].flatMap((m) => [0, 1, 2, 3, 4, 5, 6, 7].map((a): P2 => [x + m * Math.cos((a * Math.PI) / 4), y + m * Math.sin((a * Math.PI) / 4)]))
    const spot = tries.find(([a, b]) => Math.hypot(a - c, b) < R - 0.4 && spots.every((s) => Math.hypot(s[0] - a, s[1] - b) > 2) && free([[...at(a, b, 0).slice(0, 2), 0] as V3, at(a, b, -0.35)], 0.34, -1))
    if (spot) spots.push(spot); else console.log('no clear footing for the helicopter deck at', x, y)
  }
  for (const [x, y] of spots) { const t = at(x, y, -0.3), g = Math.max(0, k.ground(t[0], t[1]) - 0.6); tube(P.yellow, [[t[0], t[1], g], t], [0.34, 0.34], fine ? 12 : 6) }
  if (fine) {
    const rl = ring(R - 0.1, 1.05), md = ring(R - 0.1, 0.55), ft = ring(R - 0.1, 0)
    for (let i = 0; i < N; i++) { const j = (i + 1) % N; if (i > N * 0.4 && i < N * 0.6) continue; bar(P.roof, rl[i], rl[j], 0.05); bar(P.roof, md[i], md[j], 0.04); bar(P.roof, ft[i], rl[i], 0.05) }
    // The spiral stair on the station side.
    const s: V3 = at(5.4, 4.9, 0); bar(P.roof, [s[0], s[1], k.ground(s[0], s[1])], add(s, [0, 0, 1.2]), 0.16, 8)
    for (let i = 0; i < 16; i++) { const a = i * 0.42, z = (DECK - k.ground(s[0], s[1])) * ((i + 1) / 16) + k.ground(s[0], s[1]) - 0.1, o: V3 = [Math.cos(a), Math.sin(a), 0]; slab(P.roof, [s[0] + o[0] * 0.75, s[1] + o[1] * 0.75, z], mul(o, 0.65), [-o[1] * 0.24, o[0] * 0.24, 0], [0, 0, 0.05]) }
  }
  // Fuselage: rings from nose to tail; [x, centre height, half width, half height].
  const SEC: [number, number, number, number][] = [[5.35, 1.45, 0.25, 0.3], [5.0, 1.55, 0.85, 0.8], [4.2, 1.72, 1.2, 1.12], [3, 1.8, 1.27, 1.25], [1.9, 1.8, 1.27, 1.25], [0.2, 1.8, 1.27, 1.25], [-2.2, 1.85, 1.25, 1.2], [-4.4, 2.2, 0.95, 0.95], [-5.8, 2.6, 0.5, 0.52], [-9.2, 3.05, 0.34, 0.36], [-12.4, 3.45, 0.24, 0.26]]
  const K = fine ? 16 : 8
  const nose = (v: V3) => dot(sub(v, [mx, my, 0]), d), up = (v: V3) => v[2] - DECK
  const rear = (v: V3) => up(v) - 3 + 0.64 * (nose(v) + 4), front = (v: V3) => 3.4 - 0.45 * (nose(v) + 0.9) - up(v)
  const pt = (s: typeof SEC[0], j: number) => { const a = ((j + 0.5) / K) * 2 * Math.PI, sq = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) ** 0.35; return at(s[0], s[2] * Math.cos(a) * sq, s[1] + s[3] * Math.sin(a) * sq) }
  for (let i = 0; i + 1 < SEC.length; i++) for (let j = 0; j < K; j++) {
    const U = SEC[i], V = SEC[i + 1], q = [pt(U, j), pt(U, j + 1), pt(V, j + 1), pt(V, j)], out = sub(mul(add(add(q[0], q[1]), add(q[2], q[3])), 0.25), at((U[0] + V[0]) / 2, 0, (U[1] + V[1]) / 2))
    // A yellow band across the cabin between two slanting lines, both falling towards the nose; red before and behind.
    for (const t of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) {
      const [mid, tail] = cut(t, rear), [yel, nose] = cut(mid, front)
      for (const [part, w] of [[P.red, tail], [P.yellow, yel], [P.red, nose]] as [Part, V3[]][]) if (w.length > 2) poly(part, w, out)
    }
  }
  poly(P.red, Array.from({ length: K }, (_, j) => pt(SEC[0], j)), d)
  // Engine housing, exhausts, rotor head.
  for (const s of [1, -1]) tube(P.red, [at(3.8, s * 0.42, 3.4), at(3.4, s * 0.42, 3.4), at(-0.9, s * 0.42, 3.4)], [0.34, 0.45, 0.45], fine ? 12 : 6, 'both')
  for (const s of [1, -1]) tube(P.yellow, [at(-0.9, s * 0.42, 3.4), at(-3.4, s * 0.2, 2.9)], [0.45, 0.15], fine ? 12 : 6)
  for (const s of [1, -1]) {
    poly(P.red, [at(3.3, s * 0.8, 3.3), at(-0.9, s * 0.8, 3.3), at(-0.9, s * 1, 2.85), at(3.3, s * 1, 2.85)], mul(n, s))
    if (fine) { tube(P.track, [at(3.8, s * 0.42, 3.4), at(3.86, s * 0.42, 3.4)], [0.28, 0.28], 10, true); tube(P.track, [at(-0.4, s * 0.7, 3.35), at(-0.6, s * 1.25, 3.5)], [0.27, 0.3], 10, true) }
  }
  tube(P.track, [at(0, 0, 3.7), at(0, 0, 4.45)], [0.32, 0.24], fine ? 10 : 6, true)
  // Three blades, as in the aerials.
  for (const deg of [177, 60, -60]) {
    const a = (deg * Math.PI) / 180, o: V3 = [Math.cos(a), Math.sin(a), 0], u: V3 = [-o[1], o[0], 0], h = at(0, 0, 4.3), L = 9.6
    const droop = (r: number): V3 => add(add(h, mul(o, r)), [0, 0, -0.012 * r * r])
    for (const [r0, r1] of fine ? [[0.2, 3.4], [3.4, 6.6], [6.6, L]] : [[0.2, L]]) { const p0 = droop(r0), p1 = droop(r1); slab(P.track, mul(add(p0, p1), 0.5), mul(sub(p1, p0), 0.5), mul(u, fine ? 0.24 : 0.32), [0, 0, 0.06]) }
  }
  // Fin, stabiliser, tail rotor, wheels and struts.
  const fin = (y: number) => [at(-11.7, y, 3.4), at(-12.5, y, 3.2), at(-14, y, 5), at(-13.2, y, 5.15)]
  poly(P.red, fin(0.13), n); poly(P.red, fin(-0.13), mul(n, -1))
  for (let i = 0; i < 4; i++) { const a = fin(0.13), b = fin(-0.13), j = (i + 1) % 4, m = sub(mul(add(a[i], a[j]), 0.5), at(-12.9, 0.13, 4.2)); poly(P.red, [a[i], a[j], b[j], b[i]], m) }
  slab(P.red, at(-10.9, 0, 3.3), mul(d, 0.35), mul(n, 1.35), [0, 0, 0.06])
  for (const a of [0.5, 0.5 + 2.094, 0.5 + 4.189]) { const o = add(mul(d, Math.cos(a)), [0, 0, Math.sin(a)]), h = at(-13.6, 0.35, 5); slab(P.track, add(h, mul(o, 0.85)), mul(o, 0.85), mul(cross(o, n), 0.13), mul(n, 0.05)) }
  for (const s of [1, -1]) {
    tube(P.track, [at(-1.9, s * 2.05, 0.5), at(-1.9, s * 2.35, 0.5)], [0.48, 0.48], fine ? 14 : 8, 'both'); if (fine) tube(P.yellow, [at(-1.9, s * 2.2, 0.5), at(-1.9, s * 2.38, 0.5)], [0.26, 0.26], 10, true)
    bar(P.yellow, at(-1.9, s * 2.1, 0.5), at(-1.6, s * 1.2, 2.2), 0.09, 4)
    // The long side tank, the cockpit glass and the cabin's portholes.
    tube(P.yellow, [at(3.1, s * 1.35, 1), at(2.7, s * 1.4, 1), at(-1, s * 1.4, 1), at(-1.4, s * 1.35, 1)], [0.12, 0.42, 0.42, 0.12], fine ? 10 : 6)
    slab(P.track, at(4.12, s * 1.13, 2.1), mul(d, 0.5), mul(n, 0.12), [0, 0, 0.42])
    if (fine) for (let i = 0; i < 5; i++) tube(P.track, [at(2.4 - i * 1.05, s * 1.2, 2.15), at(2.4 - i * 1.05, s * 1.4, 2.15)], [0.23, 0.23], 10, true)
  }
  poly(P.track, [at(5.12, 0.7, 1.95), at(5.12, -0.7, 1.95), at(4.35, -0.85, 2.78), at(4.35, 0.85, 2.78)], add(d, [0, 0, 0.6]))
}

/** The rendered "ruin" that hides the launch machinery, and the train hall by the last drop. */
function buildings(P: Parts, k: CoasterKit, fine: boolean) {
  const z = (h: number) => h + FLOOR - BASE
  const ruin: P2[] = ([[212.6, -253.4], [219.9, -247.9], [217.9, -245.2], [223.2, -241.4], [225, -243.5], [232.6, -237.8], [242.7, -251.5], [237.7, -255.2], [233.3, -249.4], [226.9, -254.2], [224.5, -256.3], [223.3, -257.2], [221.3, -254.6], [216.3, -258.4]] as P2[]).map(M)
  const top = z(2.9)
  walls(P.sand, ruin, 0, top)
  // The roof, gravelled like the desert round it.
  for (const t of earcut(ruin)) poly(P.sand, t.map(([x, y]) => [x, y, top] as V3), [0, 0, 1])
  // Weathered merlons on the walls facing the paths, away from the launch.
  for (const [i, j] of [[6, 7], [7, 8], [8, 9], [5, 6], [12, 13]]) {
    const a = ruin[i], b = ruin[j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(L / (fine ? 1.3 : 2.6))), d = unit([b[0] - a[0], b[1] - a[1], 0]), o: V3 = [-d[1], d[0], 0]
    for (let q = 0; q < n; q++) { const h = [0.75, 0.4, 0.95, 0.55, 0.3][(q * 3 + i) % 5], t = ((q + 0.5) / n) * L, s = Math.sign(1) * -0.22; slab(P.sand, [a[0] + d[0] * t + o[0] * s, a[1] + d[1] * t + o[1] * s, top + h / 2], mul(d, L / n / 2), mul(o, 0.2), [0, 0, h / 2], 'd') }
  }
  if (fine) { // Arrow slits in the wall under the launch.
    const a = ruin[4], b = ruin[5], e = unit([b[0] - a[0], b[1] - a[1], 0])
    for (const t of [0.35, 0.58, 0.81]) slab(P.track, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z(1.7)], mul(e, 0.13), mul([-e[1], e[0], 0], 0.03), [0, 0, 0.65])
  }
  { // The cooling unit beside it, six fans in a white case.
    const [x, y] = M([227.7, -255.6]), g = k.ground(x, y), a: V3 = [0.95, 0.3, 0], b: V3 = [-0.3, 0.95, 0]
    slab(P.roof, [x, y, g + 1], mul(a, 1.5), mul(b, 1.9), [0, 0, 1.4])
    if (fine) for (const i of [-1, 1]) for (const j of [-1, 0, 1]) { const c = add([x, y, g + 2.4], add(mul(a, i * 0.72), mul(b, j * 1.2))); tube(P.track, [c, add(c, [0, 0, 0.12])], [0.5, 0.5], 12, true) }
  }
  // Train hall: orange stucco, sand buttresses rising over the eaves, a red-brown roof in a pale parapet.
  const h: P2[] = ([[142.9, -312.1], [141, -330.6], [133.9, -330], [135.9, -311.3]] as P2[]).map(M), H = z(6)
  walls(P.stucco, h, 0, H - 0.25); walls(P.sand, h, H - 0.25, H + 0.15)
  const c: P2 = [h.reduce((s, q) => s + q[0], 0) / 4, h.reduce((s, q) => s + q[1], 0) / 4], inn = h.map(([x, y]) => [c[0] + (x - c[0]) * 0.91, c[1] + (y - c[1]) * 0.965] as P2)
  h.forEach((a, i) => { const j = (i + 1) % 4; poly(P.sand, [[...a, H + 0.15], [...h[j], H + 0.15], [...inn[j], H + 0.15], [...inn[i], H + 0.15]] as V3[], [0, 0, 1]) })
  walls(P.sand, inn, H - 0.1, H + 0.15, false); poly(P.stucco, inn.map(([x, y]) => [x, y, H - 0.1] as V3), [0, 0, 1])
  const u = unit([h[1][0] - h[0][0], h[1][1] - h[0][1], 0]), v: V3 = [-u[1], u[0], 0] // u south along the hall, v east
  for (const t of [-6, 0, 6]) slab(P.roof, [c[0] + u[0] * t, c[1] + u[1] * t, H + 0.15], mul(u, 0.6), mul(v, 0.6), [0, 0, 0.25], 'd')
  for (const s of [1, -1]) for (let i = 0; i < 4; i++) {
    // The north-west one stands 0.15 m nearer the wall in the close-up model, clear of the cars.
    const t = -9 + i * 6, q = add([c[0], c[1], 0], add(mul(u, t), mul(v, fine && s < 0 && !i ? -3.25 : s * 3.4))), g = [1.5, 0.9, 1.3, 0.7][i]
    tube(P.sand, [q, add(q, [0, 0, H + g - 0.5]), add(q, [0, 0, H + g])], [0.62, 0.48, 0.2], fine ? 10 : 6, true)
  }
  // Roller doors at both ends, on the transfer track.
  for (const e of [-1, 1]) {
    const q = add([c[0], c[1], 0], mul(u, e * 9.42)), hh = 2.2
    slab(P.roof, add(q, [0, 0, z(1.2) + hh]), mul(v, 2.3), mul(u, 0.12), [0, 0, hh]); slab(P.track, add(q, [0, 0, z(1.2) + 1.4]), mul(v, 2.1), mul(u, 0.16), [0, 0, 0.5])
  }
  { // The transfer deck from the main track to the north door, and the track through the hall and out of its south end.
    const deck: P2[] = ([[132.6, -313.9], [142.6, -306.1], [142, -309.5], [141.4, -311.9], [136.3, -311.3], [134.6, -312.2]] as P2[]).map(M), t = z(1.72)
    for (const tri of earcut(deck)) { poly(P.roof, tri.map(([x, y]) => [x, y, t] as V3), [0, 0, 1]); poly(P.track, tri.map(([x, y]) => [x, y, t - 0.3] as V3), [0, 0, -1]) }
    walls(P.track, deck, t - 0.3, t); walls(P.track, deck, t - 0.3, t, false)
    for (const [x, y] of ([[134.6, -312.2], [138.3, -310.6], [141.4, -309.6]] as P2[]).map(M)) tube(P.yellow, [[x, y, Math.max(0, k.ground(x, y) - 0.6)], [x, y, t - 0.3]], [0.24, 0.24], fine ? 10 : 6, true)
    const ax = (d: number): V3 => add([c[0], c[1], z(1.95)], mul(u, d))
    stub(P.track, ax(-13.4), ax(-9.3), v, fine, false); stub(P.track, ax(9.3), ax(15.7), v, fine, true)
    { const [x, y, h] = add(ax(15), [0, 0, -1.05]); tube(P.yellow, [[x, y, Math.max(0, k.ground(x, y) - 0.6)], [x, y, h]], [0.28, 0.28], fine ? 10 : 6, true) }
  }
}

/** A straight piece of transfer track: rails and ties, and the truss under them where it stands clear of the deck. */
function stub(p: Part, a: V3, b: V3, v: V3, fine: boolean, deep: boolean) {
  const L = Math.hypot(...sub(b, a)), t = unit(sub(b, a)), at = (d: number, l: number, h: number) => add(add(a, mul(t, d)), add(mul(v, l), [0, 0, h]))
  if (!fine) { slab(p, at(L / 2, 0, deep ? -0.55 : -0.12), mul(t, L / 2), mul(v, 0.75), [0, 0, deep ? 0.55 : 0.12]); return }
  for (const s of [1, -1]) tube(p, [at(0, s * 0.62, -0.1), at(L, s * 0.62, -0.1)], [0.12, 0.12], 5, true)
  if (deep) tube(p, [at(0, 0, -1), at(L, 0, -1)], [0.13, 0.13], 5, true)
  const n = Math.round(L / 1.25)
  for (let i = 0; i <= n; i++) {
    const d = (i / n) * L
    slab(p, at(d, 0, -0.16), mul(v, 0.62), mul(t, 0.09), [0, 0, 0.07])
    if (deep && i < n) for (const s of [1, -1]) bar(p, at(d, i % 2 ? s * 0.6 : 0, i % 2 ? -0.15 : -1), at(((i + 1) / n) * L, i % 2 ? 0 : s * 0.6, i % 2 ? -1 : -0.15), 0.075)
  }
}

/** Triangles of a simple plan ring, by ear clipping. */
function earcut(ring: P2[]): P2[][] {
  const cr = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const area = ring.reduce((s, q, i) => s + q[0] * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * q[1], 0)
  const p = area > 0 ? [...ring] : [...ring].reverse(), out: P2[][] = []
  while (p.length > 3) {
    const i = p.findIndex((b, i) => {
      const a = p[(i - 1 + p.length) % p.length], c = p[(i + 1) % p.length]
      return cr(a, b, c) > 0 && !p.some((q) => q !== a && q !== b && q !== c && cr(a, b, q) >= 0 && cr(b, c, q) >= 0 && cr(c, a, q) >= 0)
    })
    if (i < 0) break
    out.push([p[(i - 1 + p.length) % p.length], p[i], p[(i + 1) % p.length]]); p.splice(i, 1)
  }
  return [...out, p]
}

function theme(k: CoasterKit, F: TrackFrame[], P: Parts, fine: boolean) {
  supports(P, k, F, fine)
  const part = (a: number, b: number) => F.filter((f) => f.s >= k.at(a).s && f.s <= k.at(b).s)
  // Grated walkways either side of the launch, and along the brake hill.
  const o = { off: 1.05, w: 0.8, dz: -0.35, rail: fine ? P.track : undefined }
  catwalk(P.track, part(S(167.5, -285.6, 0, 200), S(222.5, -243.2, 0, 200)), o)
  catwalk(P.track, part(S(176.6, -284.7, HOP), S(163, -294.5, HOP)), { ...o, sides: [1] })
  station(P, k, fine)
  helicopter(P, k, F, fine)
  buildings(P, k, fine)
}

const RACE = finish('race-red', 0xc2262c), SEAT = finish('race-seat', 0x26282c)
/** Metres from one car to the next. */
const PITCH = 2.5
/**
 * The red train: five cars of two rows of two, a tub with a white number board
 * on each side, tall seats with red backs; the first has the long, low nose.
 * x forward, y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const make = (nose: boolean): CarParts => {
    const red = new Part(), dark = new Part(), white = new Part()
    slab(red, [0, 0, 0.55], [1.17, 0, 0], [0, 0.7, 0], [0, 0, 0.22], 'D')
    slab(dark, [0, 0, 0.68], [1.14, 0, 0], [0, 0.67, 0], [0, 0, 0.02], 'abdAB')
    for (const x of nose ? [1.5, -0.95] : [-0.95]) for (const s of [1, -1]) slab(dark, [x, s * 0.7, 0.06], [0.34, 0, 0], [0, 0.09, 0], [0, 0, 0.25], s > 0 ? 'b' : 'B')
    for (const s of [1, -1]) poly(white, [[0.95, s * 0.71, 0.42], [0.95, s * 0.71, 0.68], [0.1, s * 0.71, 0.68], [0.1, s * 0.71, 0.42]], [0, s, 0])
    for (const x of [0.5, -0.62]) for (const y of [0.34, -0.34]) {
      slab(dark, [x + 0.12, y, 0.84], [0.26, 0, 0.03], [0, 0.25, 0], [0, 0, 0.1], 'da')
      slab(dark, [x - 0.22, y, 1.3], [0.06, 0, 0], [0, 0.2, 0], [-0.08, 0, 0.42], 'da')
      slab(red, [x - 0.36, y, 1.36], [0.09, 0, 0], [0, 0.27, 0], [-0.08, 0, 0.48], 'd')
      // The bar over the shoulders.
      for (const k of [1, -1]) poly(red, [[x - 0.3, y + k * 0.2, 1.72], [x + 0.16, y + k * 0.2, 1.4], [x + 0.2, y + k * 0.2, 1.02], [x + 0.1, y + k * 0.2, 1.02], [x + 0.06, y + k * 0.2, 1.34]], [0, k, 0], true)
    }
    if (nose) {
      const q = (x: number, y: number, z: number): V3 => [x, y, z]
      poly(red, [q(1.17, 0.7, 0.98), q(1.17, -0.7, 0.98), q(2.6, -0.42, 0.5), q(2.6, 0.42, 0.5)], [0.35, 0, 1]); poly(red, [q(2.6, 0.42, 0.5), q(2.6, -0.42, 0.5), q(2.5, -0.42, 0.36), q(2.5, 0.42, 0.36)], [1, 0, 0]); poly(dark, [q(2.5, 0.42, 0.36), q(2.5, -0.42, 0.36), q(1.17, -0.7, 0.42), q(1.17, 0.7, 0.42)], [0, 0, -1]); poly(red, [q(1.17, 0.7, 0.98), q(1.17, -0.7, 0.98), q(1.17, -0.7, 0.6), q(1.17, 0.7, 0.6)], [-1, 0, 0])
      for (const s of [1, -1]) poly(red, [q(1.17, s * 0.7, 0.98), q(2.6, s * 0.42, 0.5), q(2.5, s * 0.42, 0.36), q(1.17, s * 0.7, 0.42)], [0.2, s, 0])
    }
    return [{ part: red, material: RACE }, { part: dark, material: SEAT }, { part: white, material: METAL }]
  }
  const first = make(true), rest = make(false)
  return Array.from({ length: 5 }, (_, i) => (i ? rest : first))
}

const MATS: [keyof Parts, Swatch][] = [['track', TRUSS], ['yellow', YELLOW], ['red', RED], ['sand', SAND], ['stucco', STUCCO], ['roof', METAL]]

if (import.meta.main) {
  const rel = (s: number, h: number) => { const [x, y] = line.at(s); return h + FLOOR - gnd(x, y) }
  const l0 = S(168, -285.2, 0, 200), l1 = S(214, -250.2, 0, 200)
  const lz = 2 + ((l1 - l0) / (S(264.9, -261, 0, 260) - l0)) * 4.4
  await buildCoaster({
    name: 'Desert Race', out: '../models/heidepark-desert-race.glb', chain: CHAIN, anchor: ANCHOR, ground: GROUND, origin: ORIGIN,
    profile: EL.map((e) => ({ name: e.name, s: e.s, z: rel(e.s, e.h), r: e.r })),
    lift: [1, l0], launches: [{ from: l0 + 1, to: l1, z: rel(l1, lz), head: 39.5, name: 'hydraulic launch' }],
    brakes: [
      { from: S(174.6, -286.2, HOP), to: S(166.3, -292.2, HOP), z: rel(BRK, 10.2), head: 1.5 },
      { from: S(117.4, -327, BRK), to: line.total - 1, z: rel(line.total - 4, 1.9), head: 0.8 },
    ],
    banks: [
      { from: S(240, -236.1, 0, 260), to: S(258, -279.6, 0, 260), deg: 60, name: 'first turn' },
      { from: S(203.6, -297, TOP1), to: S(230.6, -314.2, TOP1), deg: 62, name: 'left turn' },
      { from: S(244.5, -238.7, LOW1), to: S(249.9, -281.7, LOW1), deg: 60, name: 'low turn' },
    ],
    bents: [{ from: 0, to: line.total - 0.5, at: [] }], // supports stand in `supports`
    losses: [0.012, 0.0009], track: TRACK,
    station: { ring: [[150, -296], [152, -296], [152, -294], [150, -294]], posts: [], roofZ: 3 },
    colours: { deck: [TRUSS.name, TRUSS.color], spine: 'deck', supports: [YELLOW.name, YELLOW.color], station: [SAND.name, SAND.color], stationRoof: [METAL.name, METAL.color] },
    supportR: [0.33, 0.4, 0.4], meta: { height: 19, trackLength: 650 },
    extras: (k) => {
      const F = allFrames(k, line.total)
      report(F)
      const make = (): Parts => ({ track: new Part(), yellow: new Part(), red: new Part(), sand: new Part(), stucco: new Part(), roof: new Part() })
      const fine = make()
      truss(fine.track, F, 1.25)
      theme(k, F, fine, true)
      cutAtDatum(Object.values(fine))
      const L = measured(F), at = (x: number, y: number, z: number) => nearest(L, [x, y, z]).s, go = at(-22, 4.8, 2.4)
      // 0 to 100 km/h in the published 2.3 s takes 32 m; the kit spreads the launch over its whole straight.
      const run = train(L, trainCars(), {
        start: 38, lift: go, crest: go, brake: at(-72.6, -37, 2.6), creep: 3, chain: 3, losses: [0.012, 0.0009], dwell: 10,
        drives: [{ from: go, to: go + 34, speed: 27.8 }, { from: at(-9.9, 7.9, 8), to: at(-28, -5.2, 8.8), speed: 6.5 }],
      }, { pitch: PITCH, base: 1.8, off: 0.05, twist: 1.5, raise: FOOTING })
      console.log(run.report)
      const glb = writeGlb('Desert Race', MATS.map(([n, m]) => ({ part: fine[n], material: m })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 19, trackLength: 650 }, run)
      Bun.write(new URL('../models/heidepark-desert-race.detail.glb', import.meta.url).pathname, glb)
      console.log(`detail: ${Object.values(fine).reduce((s, p) => s + p.triangles, 0)} triangles, ${glb.length} bytes`)
      for (const p of Object.values(k.parts)) clear(p)
      const low: Parts = { ...make(), track: k.parts.deck, yellow: k.parts.supports, sand: k.parts.stone, roof: k.parts.roof }
      ribbon(low.track, F, TRACK, 12)
      theme(k, F, low, false)
      cutAtDatum(Object.values(low))
      return [{ part: low.red, material: RED }, { part: low.stucco, material: STUCCO }]
    },
  })
  console.log('anchor', toLonLat(ANCHOR).map((v) => v.toFixed(7)).join(', '))
}
