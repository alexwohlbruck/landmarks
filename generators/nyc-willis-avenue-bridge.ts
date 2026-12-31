/**
 * Willis Avenue Bridge (2010) - procedural, CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-willis-avenue-bridge.ts
 *
 * The whole of its OSM outline as one placement: the swing span, its pivot and the long platform it swings over, both
 * rest piers on platforms of their own, and the approaches: west to the bank, where the ramp from the Harlem River
 * Drive has parted from the road from First Avenue, east to the Bronx bulkhead. The outline is cut on the skew at both
 * ends and the map goes on from there. Closed to the river. The Triborough's Harlem River lift bridge stands 199 m
 * away and its viaduct 117 m.
 *
 * Which bridge this is: the bridge of 1901 stood just upstream; this span came up the river on 26 July 2010 and opened
 * on 2 October 2010 (https://en.wikipedia.org/wiki/Willis_Avenue_Bridge). Photos of the old one (before 2010) were set
 * aside; where both stand in a photo, the beige one is this. The lidar is of 2014.
 *
 * What makes it itself, beside its neighbours: heavy, close-set trusses in warm beige with no footway outside them,
 * the walk being inside, upstream; a top chord that rises in one straight line to a short flat; two posts at the
 * middle that run on down below the deck to the bearing; a plated box under the span; big concrete platforms with
 * ribbed faces and yellow rails; rest piers with two arches.
 *
 * Frame: x across (+x downstream, south-east), y along it towards the Bronx, z up, metres; origin over the pivot, on
 * the water. Bearing 56.16, the line of both top chords in the lidar, in the map's own mercator frame.
 *
 * Heights: z = NAVD88 + 1.55 (`nav`). The map owns the road, the model the footway's surface. Roadway built to
 * (NAVD88, lidar): `road`, 11.34 at midspan, 10.9 at the ends of the span, 10.5 at both ends of the outline; the
 * ramp's lower edge, 9.75 to 10.55.
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014): the trusses 11.46 m either side; panels of 6.27
 * m and 6 m over the pivot; the top chord at each point; the bottom chord's top; the cabin's deck, 17.35, and roof,
 * 21.2; deck edges, barriers, ramp; piers' tops, 7.4; platforms' height; gates and lamps. From OSM: the plans of the
 * rest piers' platforms (way/1016647235, 1016647236). From the aerial (USGS NAIP): the pivot's platform and its
 * openings. Published (the same article): the span 350 ft (107 m) long and 77 ft (23.5 m) wide. Scaled from photos:
 * members, the bracing over the pivot, the box, girders, arches.
 *
 * OSM: outline way/576005107; piers way/1016647235 to 1016647242.
 *
 * Night: no open photo shows it after dark. Its lamps and windows are lit; nothing is floodlit.
 *
 * Left out: the green name signs and other signs, the stripes of the gates' arms, the gates of the footway. Doubts:
 * the pier on the Bronx bulkhead, which no photo shows, and how far the Manhattan pier reaches; the stair's exact
 * turns; the end walls of the arches (drawn as dark panels, not cut through).
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence:
 * - "Willis Avenue Bridge 20160917-jag9889.jpg", Jag9889, CC BY-SA 4.0 (2016-09-17): the downstream flank: truss,
 *   posts over the pivot, platforms;
 * - "Willis Avenue Bridge NY1.jpg", Acroterion, CC BY-SA 4.0 (2017-07-21): the same, further off: both rest piers, the
 *   approaches;
 * - "Willis Av Bridge from HRLB late PM jeh.jpg", Jim.henderson, CC0 (7 September): from the Triborough Bridge:
 *   platforms, arches, gate bays, the Manhattan pier;
 * - "WAB turntable TdB jeh.jpg", Jim.henderson, CC0 (2010-10-24): the end of the span, the plated box over the pivot,
 *   a rest pier, a month after opening;
 * - "הכניסה לגשר וויליס ממנהטן.jpg", Ronavni, CC BY-SA 4.0 (2024-09-16): the portal, footway and lamps from Manhattan;
 * - "גשר וויליס.jpg", יאיר הנווט, CC0 (2024-11-03): the portal from the road;
 * - "Willis Av Bridge reflecting jeh.jpg", Jim.henderson, CC0 (2011-02-17): from the Triborough Bridge, before the old
 *   bridge was gone;
 * - "Willis avenue bridge 2011.jpg", Rennbootarchiv, CC BY-SA 3.0 (2011-11-05): the whole swing span;
 * - "Willis Av Br new fr HRLB jeh.jpg", Jim.henderson, CC0 (26 July 201): the new span on its barges, end on.
 * No look-only source was used.
 */
import { type V3 } from './mesh'
import { finish } from './palette'
import { beam } from './nyc-manhattan-bridge'
import { bead, piecewise, stations, strip } from './bridge-kit'
import { block, poly, solid } from './nyc-triborough-bridge'
import { member, save, type Kit } from './nyc-roosevelt-island-bridge'
import { crossBeams, drum, floor, LANTERN, rail, rib, straightWay, UP, type P2, type Way } from './nyc-madison-avenue-bridge'
import { flight, lamp, lateral, warren, type Warren } from './nyc-third-avenue-bridge'

// ---- Measured ----------------------------------------------------------------------------------------------------

const NAV = 1.55, nav = (h: number) => h + NAV
/** The roadway's crown along the bridge, NAVD88. */
const road = piecewise(([[-110, 10.2], [-102, 10.4], [-94, 10.55], [-86, 10.63], [-70, 10.76], [-54, 10.92], [-35, 11.09], [-20, 11.23], [-5, 11.33], [0, 11.34], [10, 11.31], [25, 11.16], [40, 11.02], [55, 10.89], [70, 10.73], [85, 10.6], [100, 10.52], [115, 10.58], [130, 10.78]] as P2[]).map(([y, z]) => [y, nav(z)]))
const way = straightWay(road)
/** The lower edge of the ramp from the Harlem River Drive, where it leaves the road's crossfall. */
const rampWay = straightWay(piecewise(([[-102, 9.75], [-94, 9.88], [-86, 10], [-78, 10.12], [-70, 10.32], [-65, 10.45], [-60, 10.86]] as P2[]).map(([y, z]) => [y, nav(z)])))

const TX = 11.46, END = 53.2, LOW0 = 8.2, LOW1 = 9.15
const SPAN: Warren = {
  nodes: ([[3, 25.33], [9.27, 24.2], [15.6, 23.08], [21.9, 21.95], [28.2, 20.84], [34.45, 19.68], [40.7, 18.58], [46.98, 17.52]] as P2[]).map(([y, z]) => [y, nav(z)] as P2),
  apex: (i) => i % 2 === 1, foot: 52.2, low: () => nav((LOW0 + LOW1) / 2), chord: 0.75, web: 0.78, post: 0.62, end: 0.85, plate: [1.55, 1.25],
}
/** The barrier between the footway, upstream inside the truss, and the road; the one along the road's other side. */
const WALK = -6.55, KERB = 10.55
/** The approaches' edges. */
const L = piecewise([[-101, -14.3], [-94, -13.4], [-86, -11.9], [-54, -11.8]]), R = piecewise([[-101, 20.4], [-94, 17.6], [-86, 14.7], [-78, 12.9], [-62, 12], [-54, 11.8]])
/** Where the outline ends, on the skew at both banks. */
const endM = (x: number) => -97 - 0.17 * x, endB = (x: number) => 113.4 + 1.17 * x

// ---- The swing span ----------------------------------------------------------------------------------------------

function span(k: Kit) {
  const side: V3 = [1, 0, 0], mid = nav(17), c = nav((LOW0 + LOW1) / 2), foot = nav(5.35), top = SPAN.nodes[0][1]
  for (const e of [-1, 1]) {
    const x = e * TX
    warren(k, SPAN, x)
    beam(k.steel, [x, -END, c], [x, END, c], LOW1 - LOW0, 0.62, side)
    // The two posts over the pivot, which run on down to the bearing, and the bracing between them.
    for (const s of [-1, 1]) beam(k.steel, [x, s * 3, top - 0.4], [x, s * 3, foot], 0.95, 0.66, side)
    for (const z of [mid, foot + 0.25]) member(k, k.steel, [x, -3, z], [x, 3, z], 0.6, side, 0.5)
    for (const [z0, z1] of [[mid, top - 0.6], [mid, c + 0.4], [foot + 0.3, c - 0.3]]) for (const s of [-1, 1]) member(k, k.steel, [x, s * 2.7, z0], [x, 0, z1], 0.5, side, 0.42)
    // The plates where the bottom chord meets its diagonals.
    if (k.detail) for (const s of [-1, 1]) for (const i of [0, 2, 4, 6]) for (const f of [-1, 1]) { const y = s * SPAN.nodes[i][0], q = (d: number, z: number): V3 => [x + f * 0.34, y + d, nav(z)]; poly(k.steel, [q(-1.35, LOW1 - 0.1), q(1.35, LOW1 - 0.1), q(0.95, LOW1 + 1), q(-0.95, LOW1 + 1)], [f, 0, 0]) }
  }
  lateral(k, SPAN, -TX, TX, 0.45)
  for (const s of [-1, 1]) {
    // The end portals: a deep box strut, and brackets in its corners.
    const [y, z] = [s * SPAN.nodes[7][0], SPAN.nodes[7][1]]
    block(k.steel, 0, y, z - 1.35, z, TX, 0.42, TX, 0.42, [1, 0], { bottom: true })
    // Knees under the struts over the road.
    for (const i of k.detail ? [1, 2, 3, 4, 5, 6] : [1]) for (const e of [-1, 1]) { const [Y, Z] = SPAN.nodes[i]; member(k, k.steel, [e * TX, s * Y, Z - 2.4], [e * (TX - 2.2), s * Y, Z - 0.5], 0.36, [0, 1, 0], 0.3) }
    // The braced frame either side of the cabin.
    const [Y, Z] = SPAN.nodes[1], low = nav(21.6)
    member(k, k.steel, [-TX, s * Y, low], [TX, s * Y, low], 0.45, k.detail ? UP : [0, 1, 0], 0.4)
    for (const e of [-1, 1]) for (const [a, b] of [[0, 5.6], [TX, 5.6]]) member(k, k.steel, [e * a, s * Y, low], [e * b, s * Y, Z - 0.5], 0.32, [0, 1, 0], 0.28)
  }
  const ys = stations(-END, END, k.detail ? 6.3 : 14)
  floor(k, way, ys, -TX + 0.3, TX - 0.3, k.detail ? [-8, -4, 0, 4, 8] : [], 2, -0.5)
  for (const e of [-1, 1]) {
    // The plate along the deck's edge, between the trusses' chord and the railing, over the shaded girder.
    for (const d of [0.34, -0.34]) rib(k.steel, way, ys, [e * (TX + d * 0.6), -1.15], [e * (TX + d * 0.6), 0.55], [e * Math.sign(d), 0])
    rib(k.steel, way, ys, [e * (TX - 0.22), 0.55], [e * (TX + 0.22), 0.55], [0, 1])
    rib(k.shade, way, ys, [e * (TX - 0.3), -0.8], [e * (TX - 0.3), -2.6], [e, 0])
    for (const h of [0.95, 1.3]) rib(k.steel, way, ys, [e * (TX - 0.5), h - 0.14], [e * (TX - 0.5), h], [e, 0])
    for (const s of stations(-END, END, k.detail ? 3.15 : 6.3)) strip(k.steel, way.q(s, e * (TX - 0.5), 0.3), way.q(s, e * (TX - 0.5), 1.3), 0.16, side)
  }
  walk(k, way, ys, () => -TX + 0.35)
  barrier(k, k.steel, ys)
  if (k.detail) crossBeams(k.shade, way, stations(-50.3, 50.3, 6.28), -TX + 0.3, TX - 0.3, -0.9, -2.2)
  if (k.detail) for (const i of [2, 4, 6]) for (const s of [-1, 1]) for (const e of [-1, 1]) { const y = s * SPAN.nodes[i][0]; beam(k.steel, [e * TX, y, nav(16.4)], [e * (TX - 1.1), y, nav(16.6)], 0.12, 0.12); bead(k.lamp, [e * (TX - 1.1), y, nav(16.3)], 0.28) }
  cabin(k)
}

/** The footway's surface, on the upstream side. */
function walk(k: Kit, w: Way, ss: number[], out: (s: number) => number) {
  rib(k.walk, w, ss, [out, 0.06], [WALK - 0.2, 0.06], [0, 1]); rib(k.shade, w, ss, [out, -0.35], [WALK - 0.2, -0.35], [0, -1])
}
/** The barrier between footway and road, and the one on the road's far side. */
function barrier(k: Kit, p: Kit['steel'], ss: number[], both = true) {
  for (const [o, e] of both ? [[WALK, -1], [KERB, 1]] : [[WALK, -1]]) {
    rib(p, way, ss, [o, -0.1], [o + e * 0.12, 0.65], [-e, 0]); rib(p, way, ss, [o + e * 0.12, 0.65], [o + e * 0.4, 0.65], [0, 1]); rib(p, way, ss, [o + e * 0.4, 0.65], [o + e * 0.4, 0], [e, 0])
    if (!k.detail) continue
    rib(k.steel, way, ss, [o + e * 0.26, 0.85], [o + e * 0.26, 1.05], [-e, 0])
    for (const s of stations(ss[0], ss[ss.length - 1], 2.6)) strip(k.steel, way.q(s, o + e * 0.26, 0.6), way.q(s, o + e * 0.26, 1.05), 0.16, [1, 0, 0])
  }
}

/** The operator's cabin in the middle of a deck from truss to truss, over the pivot, and the stair down to the footway. */
function cabin(k: Kit) {
  const z = nav(17.35), box = (x: number, y: number, h: number): V3[] => [[-x, -y, h], [x, -y, h], [x, y, h], [-x, y, h]]
  solid(k.steel, box(TX - 0.3, 3.9, z - 0.8), box(TX - 0.3, 3.9, z))
  solid(k.steel, box(4.9, 2.85, z), box(4.9, 2.85, nav(20.7)), [false, false])
  solid(k.steel, box(5.6, 3.5, nav(20.7)), box(5.6, 3.5, nav(21.25)))
  for (const d of [-1, 1]) {
    const pane = (a: number, b: number) => poly(k.window, [[a, d * 2.89, nav(18.6)], [b, d * 2.89, nav(18.6)], [b, d * 2.89, nav(20.2)], [a, d * 2.89, nav(20.2)]], [0, d, 0])
    if (k.detail) for (const x of [-3.6, -1.2, 1.2, 3.6]) pane(x - 1.05, x + 1.05); else pane(-4.5, 4.5)
    if (k.detail) for (const y of [-1.35, 1.35]) poly(k.window, [[d * 4.94, y - 1.15, nav(18.6)], [d * 4.94, y + 1.15, nav(18.6)], [d * 4.94, y + 1.15, nav(20.2)], [d * 4.94, y - 1.15, nav(20.2)]], [d, 0, 0])
    else poly(k.window, [[d * 4.94, -2.5, nav(18.6)], [d * 4.94, 2.5, nav(18.6)], [d * 4.94, 2.5, nav(20.2)], [d * 4.94, -2.5, nav(20.2)]], [d, 0, 0])
    if (!k.detail) continue
    for (const h of [0.55, 1.1]) strip(k.steel, [-TX + 0.6, d * 3.85, z + h], [TX - 0.6, d * 3.85, z + h], 0.12, [0, 1, 0])
    for (const x of stations(-TX + 0.6, TX - 0.6, 1.8)) strip(k.steel, [x, d * 3.85, z], [x, d * 3.85, z + 1.1], 0.12, [0, 1, 0])
  }
  const l = nav(14.3), x = -10.65
  flight(k, x, -3.9, z, -8.4, l, 0.45); block(k.steel, x, -9, l - 0.25, l, 0.5, 0.65, 0.5, 0.65, [1, 0], { bottom: true }); flight(k, x, -9.6, l, -14.2, road(-14) + 0.06, 0.45)
  if (k.detail) { beam(k.steel, [0, 0, SPAN.nodes[0][1] - 0.4], [0, 0, SPAN.nodes[0][1] + 1.4], 0.12, 0.12) }
}

// ---- Piers -------------------------------------------------------------------------------------------------------

/** A concrete platform in the water, its face hung with ribbed panels over dark walers, and a yellow rail round it. `open` leaves the middle to `inside`. */
function platform(k: Kit, ring: P2[], top: number, inner?: P2[]) {
  const c: P2 = [ring.reduce((s, p) => s + p[0], 0) / ring.length, ring.reduce((s, p) => s + p[1], 0) / ring.length], at = (p: P2, z: number): V3 => [p[0], p[1], z]
  ring.forEach((a, i) => {
    const j = (i + 1) % ring.length, b = ring[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: V3 = [(b[1] - a[1]) / l, (a[0] - b[0]) / l, 0], u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    const q = (t: number, z: number, o = 0): V3 => [a[0] + u[0] * t + n[0] * o, a[1] + u[1] * t + n[1] * o, z]
    poly(k.shade, [at(a, 0), at(b, 0), at(b, nav(0.5)), at(a, nav(0.5))], n); poly(k.stone, [at(a, nav(0.5)), at(b, nav(0.5)), at(b, top), at(a, top)], n)
    if (inner) {
      const [d, e] = [inner[i], inner[j]]
      poly(k.stone, [at(a, top), at(b, top), at(e, top), at(d, top)], UP); poly(k.stone, [at(d, 0), at(e, 0), at(e, top), at(d, top)], [-n[0], -n[1], 0])
    }
    if (!k.detail) { strip(k.second, q(0.3, top + 0.8, -0.3), q(l - 0.3, top + 0.8, -0.3), 0.3, n); return }
    for (const z of [0.55, 1.1]) strip(k.second, q(0.3, top + z, -0.3), q(l - 0.3, top + z, -0.3), 0.14, n)
    for (const t of stations(0.3, l - 0.3, 2.4)) strip(k.second, q(t, top, -0.3), q(t, top + 1.1, -0.3), 0.14, n)
    // The ribs of the panels, and the timbers under them.
    for (const t of stations(0.8, l - 0.8, 1.6)) poly(k.shade, [q(t - 0.24, nav(0.6), 0.03), q(t + 0.24, nav(0.6), 0.03), q(t + 0.24, top - 0.2, 0.03), q(t - 0.24, top - 0.2, 0.03)], n)
    for (const z of [-0.9, 0.1]) { poly(k.shade, [q(0, nav(z), 0.35), q(l, nav(z), 0.35), q(l, nav(z + 0.4), 0.35), q(0, nav(z + 0.4), 0.35)], n); poly(k.shade, [q(0, nav(z + 0.4), 0.35), q(l, nav(z + 0.4), 0.35), q(l, nav(z + 0.4)), q(0, nav(z + 0.4))], UP) }
  })
  if (!inner) ring.forEach((a, i) => poly(k.stone, [at(c, top), at(a, top), at(ring[(i + 1) % ring.length], top)], UP))
}

/** The long island the bridge swings over when it opens. */
const CRIB: P2[] = [[-68, 10.5], [-61, -1.5], [53.7, -22.5], [66.5, -10.5], [52.2, 6.8], [-55.5, 21.5]]
const near = (x: number) => -1.5 - ((x + 61) * 21) / 114.7, far = (x: number) => 21.5 - ((x + 55.5) * 14.7) / 107.7

function pivot(k: Kit) {
  const w = 1.9, inner: P2[] = [[-65.2, 10.2], [-59.8, near(-59.8) + w], [53, near(53) + w], [63.6, -10.3], [51.3, far(51.3) - w], [-54.8, far(-54.8) - w]], top = nav(3.25)
  platform(k, CRIB, top, inner)
  // What bridges the open middle: the ends, a tie near each, and the deck round the pivot.
  const deck = (x0: number, x1: number) => { const s = (z: number): V3[] => [[x0, near(x0) + 0.5, z], [x1, near(x1) + 0.5, z], [x1, far(x1) - 0.5, z], [x0, far(x0) - 0.5, z]]; solid(k.stone, s(nav(2)), s(top)) }
  deck(-20, 14); deck(-50, -46); deck(46, 49.5)
  poly(k.stone, [[-65.5, 10.2, top], [-60, near(-60) + 1.5, top], [-56, near(-56) + 1.5, top], [-56, far(-55.5) - 1.5, top]], UP); poly(k.stone, [[63.8, -10.3, top], [51.6, far(51.6) - 1.5, top], [54, near(53.5) + 1.5, top]], UP)
  drum(k.stone, 9.4, 9.4, 0, nav(4.3), k.detail ? 28 : 14, [false, true]); drum(k.shade, 8.3, 8.3, nav(4.3), nav(5.1), k.detail ? 28 : 14, [false, true])
  // The plated box that carries both trusses onto the bearing.
  block(k.steel, 0, 0, nav(5.1), nav(8.7), 11.1, 2.7, 11.1, 2.7, [1, 0], { bottom: true })
  for (const x of [-6, 6]) block(k.steel, x, 0, nav(5.1), nav(8.7), 0.5, 6.5, 0.5, 6.5, [1, 0], { bottom: true })
  if (k.detail) for (const e of [-1, 1]) for (const x of stations(-10, 10, 2)) block(k.steel, x, e * 2.78, nav(5.2), nav(8.6), 0.08, 0.1)
}

/** One rest pier: a stone wall with two arches in it, on its own platform. `s` is its side. */
function rest(k: Kit, s: number) {
  // The platforms as OSM draws them, counter-clockwise.
  platform(k, (s < 0
    ? [[-23.1, -57.7], [19.9, -64.2], [27.5, -62.2], [29.8, -59], [28.4, -54.9], [21.8, -50.4], [-20.9, -43.3], [-28.1, -46.4], [-30, -49.3], [-28.9, -52.7]]
    : [[-23.5, 50.5], [19.5, 44], [27, 46], [29.4, 49.2], [28, 53.3], [21.4, 57.7], [-21.4, 64.9], [-28.5, 61.7], [-30.4, 58.8], [-29.4, 55.4]]) as P2[], nav(2.95))
  const y0 = s < 0 ? -54.6 : 54.8, slope = -0.08, u: P2 = [Math.cos(slope), Math.sin(slope)], at = (o: number, d: number, z: number): V3 => [u[0] * o - u[1] * d, y0 + u[1] * o + u[0] * d, z]
  const ring = (o: number, d: number, z: number): V3[] => [at(-o, -d, z), at(o, -d, z), at(o, d, z), at(-o, d, z)]
  solid(k.stone, ring(13.9, 3, 0), ring(13.5, 2.7, nav(6.9)), [false, false]); solid(k.stone, ring(13.7, 2.9, nav(6.9)), ring(13.7, 2.9, nav(7.4)))
  // The bearings and the back wall the approach rests on.
  solid(k.stone, [at(-11.3, s * 0.9, nav(7.4)), at(11.3, s * 0.9, nav(7.4)), at(11.3, s * 2.4, nav(7.4)), at(-11.3, s * 2.4, nav(7.4))], [at(-11.3, s * 0.9, nav(8.6)), at(11.3, s * 0.9, nav(8.6)), at(11.3, s * 2.4, nav(8.6)), at(-11.3, s * 2.4, nav(8.6))])
  for (const d of [-1, 1]) {
    for (const m of [-5.2, 5.2]) {
      const n = k.detail ? 14 : 8, f = (o: number, z: number): V3 => at(o, d * (2.98 - 0.05 * (z - 2.95)), nav(z))
      poly(k.shade, [f(m - 2.9, 2.95), ...Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return f(m + 2.9 * Math.cos(a), 3.3 + 2.9 * Math.sin(a)) }), f(m + 2.9, 2.95)], at(0, d, 0).map((v, i) => v - at(0, 0, 0)[i]) as V3)
    }
    if (k.detail) for (const h of [4.1, 5.2, 6.1]) for (const [a, b] of [[-13.6, -8.4], [8.4, 13.6], ...(h > 6.2 ? [[-8, 8]] : [])]) strip(k.shade, at(a, d * (3.02 - 0.05 * (h - 2.95)), nav(h)), at(b, d * (3.02 - 0.05 * (h - 2.95)), nav(h)), 0.07, [0, d, 0])
  }
}

// ---- Approaches --------------------------------------------------------------------------------------------------

/** Outside girder, footpath of concrete parapet and railing along one edge of an approach. */
function edge(k: Kit, w: Way, ss: number[], o: (s: number) => number, e: number, depth: (s: number) => number, fence: boolean) {
  const g = (s: number) => o(s) - e * 0.8
  rib(k.steel, w, ss, [g, -0.5], [g, (s) => -depth(s)], [e, 0]); rib(k.shade, w, ss, [g, (s) => -depth(s)], [(s) => g(s) - e * 0.5, (s) => -depth(s)], [0, -1])
  rib(k.stone, w, ss, [o, -0.55], [o, 0.85], [e, 0]); rib(k.stone, w, ss, [(s) => o(s) - e * 0.4, 0.85], [o, 0.85], [0, 1]); rib(k.stone, w, ss, [(s) => o(s) - e * 0.4, -0.3], [(s) => o(s) - e * 0.4, 0.85], [-e, 0]); rib(k.stone, w, ss, [o, -0.55], [g, -0.55], [0, -1])
  if (!fence) return
  // The footway's railing, close-set beige bars, drawn as a band in the low model.
  const p = (s: number) => o(s) - e * 0.2
  if (!k.detail) { rib(k.steel, w, ss, [p, 1.35], [p, 1.8], [e, 0]); for (const s of stations(ss[0], ss[ss.length - 1], 6)) strip(k.steel, w.q(s, p(s), 0.8), w.q(s, p(s), 1.8), 0.24, [1, 0, 0]); return }
  for (const h of [1.05, 1.85]) rib(k.steel, w, ss, [p, h - 0.13], [p, h], [e, 0])
  for (const s of stations(ss[0], ss[ss.length - 1], 0.95)) strip(k.steel, w.q(s, p(s), 0.8), w.q(s, p(s), 1.8), 0.12, [1, 0, 0])
}

/** The bay a traffic gate stands on, on brackets off the deck's edge, its arm raised. */
function bay(k: Kit, w: Way, x: number, y: number) {
  const e = Math.sign(x), z = w.road(y)
  block(k.stone, x + e * 1.1, y, z - 0.55, z + 0.85, 1.45, 2.1, 1.45, 2.1, [1, 0], { bottom: true })
  for (const d of [-1.7, 1.7]) poly(k.steel, [[x - e * 0.9, y + d, z - 0.55], [x + e * 2.4, y + d, z - 0.55], [x + e * 2.4, y + d, z - 0.8], [x - e * 0.9, y + d, z - 1.6]], [0, d, 0])
  if (!k.detail) return
  block(k.steel, x + e * 0.8, y, z + 0.85, z + 2.1, 0.45, 0.45); beam(k.steel, [x + e * 0.8, y, z + 2], [x + e * 0.6, y, nav(25)], 0.18, 0.18)
}

function approaches(k: Kit) {
  const step = k.detail ? 6 : 14
  // The Bronx: one span to a pier on the bulkhead, cut on the skew where the outline ends.
  const east = (o: number) => stations(END + 0.4, endB(o), step), EL = () => -11.85, ER = () => 11.85, haunch = (s: number) => 1.7 + 0.75 * Math.max(0, 1 - Math.abs(s - 54) / 14) ** 2
  const slab = (w: Way, a: (o: number) => number, b: (o: number) => number, o0: (s: number) => number, o1: (s: number) => number) => {
    // A plate in strips along the way, each cut to its own length.
    const n = 4
    for (let i = 0; i < n; i++) {
      const f = (t: number) => (s: number) => o0(s) + (o1(s) - o0(s)) * t, [f0, f1] = [f(i / n), f((i + 1) / n)], m = 5
      const solve = (g: (o: number) => number, o: (s: number) => number) => { let s = g(o(0) || 0); for (let j = 0; j < 8; j++) s = g(o(s)); return s }
      const [a0, a1, b0, b1] = [solve(a, f0), solve(a, f1), solve(b, f0), solve(b, f1)]
      for (let j = 0; j < m; j++) {
        const [p, q, r, t] = [a0 + ((b0 - a0) * j) / m, a0 + ((b0 - a0) * (j + 1)) / m, a1 + ((b1 - a1) * (j + 1)) / m, a1 + ((b1 - a1) * j) / m]
        for (const [z, d] of [[-0.45, 1], [-0.85, -1]]) poly(k.shade, [w.q(p, f0(p), z), w.q(q, f0(q), z), w.q(r, f1(r), z), w.q(t, f1(t), z)], [0, 0, d])
      }
    }
  }
  slab(way, () => END + 0.4, endB, EL, ER)
  for (const o of k.detail ? [-8.5, -5, -1.7, 1.7, 5, 8.5] : [-5, 0, 5]) rib(k.shade, way, stations(END + 3, endB(o), step), [o, -0.85], [o, (s) => -haunch(s) + 0.1], [1, 0])
  edge(k, way, east(-11.85), EL, -1, haunch, true); edge(k, way, east(11.85), ER, 1, haunch, false)
  walk(k, way, stations(END + 0.4, endB(-9), step), () => -11.45)
  barrier(k, k.stone, stations(END + 0.4, endB(WALK), step), false)
  // Manhattan: the ramp from the Harlem River Drive joins from the south, on a deck that lies lower and parts from the road's.
  const split = piecewise([[-101, 4.3], [-90, 4], [-60, 4]]), part = piecewise([[-101, 8.2], [-94, 5.6], [-89, 4], [-60, 4]])
  slab(way, endM, () => -60, L, split); slab(rampWay, endM, () => -60, part, R); slab(way, () => -60, () => -END - 0.4, () => -11.85, () => 11.85)
  for (const o of k.detail ? [-9, -5.5, -2, 1.5] : [-6, 0]) rib(k.shade, way, stations(endM(o), -END - 3, step), [o, -0.85], [o, (s) => -haunch(-s) + 0.1], [1, 0])
  for (const o of k.detail ? [6.5, 9.5] : [8]) rib(k.shade, rampWay, stations(-90, -END - 3, step), [o, -0.85], [o, (s) => -haunch(-s) + 0.1], [1, 0])
  const west = (o: number, b = -END - 0.4) => stations(endM(o), b, step)
  edge(k, way, west(-14), L, -1, (s) => haunch(-s), true); edge(k, rampWay, west(20, -60), R, 1, (s) => haunch(-s), false); edge(k, way, stations(-60, -END - 0.4, 7), () => 11.85, 1, (s) => haunch(-s), false)
  walk(k, way, west(-12), (s) => L(s) + 0.4)
  barrier(k, k.stone, west(WALK), false)
  // The parapets that face each other where the two decks part.
  const nose = stations(endM(5), -89, 4)
  for (const [w, o, e] of [[way, split, 1], [rampWay, part, -1]] as [Way, (s: number) => number, number][]) { rib(k.stone, w, nose, [o, -0.9], [o, 0.85], [e, 0]); rib(k.stone, w, nose, [(s) => o(s) - e * 0.4, 0.85], [o, 0.85], [0, 1]); rib(k.stone, w, nose, [(s) => o(s) - e * 0.4, 0], [(s) => o(s) - e * 0.4, 0.85], [-e, 0]) }
  // The pier on each bank.
  pier(k, (x) => -90.3 - 0.12 * x, -12.6, 17.5, 1.9, (y, x) => (x > 4 ? rampWay : way).road(y) - 1.75, () => 0)
  pier(k, (x) => 103.5 + 0.75 * x, -11.6, 11.6, 1.2, (y) => way.road(y) - 1.75, () => 0)
  // The platform in front of the Manhattan pier.
  platform(k, [[-13.8, -88.2], [17.2, -91.6], [21.4, -90], [19.6, -84.8], [14, -83.4], [-13, -84.2]], nav(2.6))
  for (const [x, y] of [[-11.9, 69], [11.9, 69], [-11.9, 93], [11.9, 93], [-11.9, -69], [-13.2, -92.6]]) bay(k, way, x, y)
  bay(k, rampWay, 12.4, -69); bay(k, rampWay, 18.3, -95.6)
  if (!k.detail) return
  crossBeams(k.shade, way, stations(57, 95, 5.4), -10.5, 10.5, -0.85, -1.4, 0.3); crossBeams(k.shade, way, stations(-86, -57, 5.8), -10.5, 3.8, -0.85, -1.4, 0.3)
  for (const y of [-60, 60, 105]) { lamp(k, WALK - 0.25, y, road(y) + 0.6, road(y) + 8.9, [-1, 1]); if (y < 100) lamp(k, 11.65, y, road(y) + 0.85, road(y) + 8.9, [-1]) }
  lamp(k, WALK - 0.25, -92, road(-92) + 0.6, road(-92) + 8.9, [-1, 1])
}

/** A stone pier across the way along `line`, from x0 to x1. */
function pier(k: Kit, line: (x: number) => number, x0: number, x1: number, h: number, top: (y: number, x: number) => number, foot: (x: number) => number) {
  const n = 6
  for (let i = 0; i < n; i++) {
    const [a, b] = [x0 + ((x1 - x0) * i) / n, x0 + ((x1 - x0) * (i + 1)) / n], m = (a + b) / 2, z = Math.min(top(line(a), m), top(line(b), m))
    const r = (g: (x: number) => number): V3[] => [[a, line(a) - h, g(a)], [b, line(b) - h, g(b)], [b, line(b) + h, g(b)], [a, line(a) + h, g(a)]]
    solid(k.stone, r(foot), r(() => z), [false, true], [...(i ? [3] : []), ...(i < n - 1 ? [1] : [])])
  }
}

function make(k: Kit) {
  span(k)
  pivot(k)
  for (const s of [-1, 1]) rest(k, s)
  approaches(k)
}

if (import.meta.main) await save('nyc-willis-avenue-bridge', 'Willis Avenue Bridge',
  { steel: finish('willis-beige', 0xd0bf9f), second: finish('rail-yellow', 0xdcbf55), shade: finish('dark-steel', 0x59564f), stone: finish('pier-concrete', 0xc5c1b8), lamp: LANTERN }, make, {
    frame: 'Y up, -Z north, +X east, metres; origin over the pivot pier, on the water', bearing: 56.16, elevation: 0, datum: `z = NAVD88 + ${NAV}`, roadMidspan: road(0),
  })
