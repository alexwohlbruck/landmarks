/**
 * Marine Parkway-Gil Hodges Memorial Bridge (1937; David B. Steinman), Rockaway
 * Inlet - procedural, CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-marine-parkway-bridge.ts
 *
 * One placement for all of OSM's man_made=bridge outline, way/614126776: the lift
 * span, the two towers, a truss span either side, and both approaches to the
 * shore, 1224 m. The lift span is down, as it nearly always is. The road surfaces
 * are the map's; the walk on the west side is the model's. The toll gantry and
 * the overpass beyond the south end (way/1119076151) lie outside the outline.
 *
 * Map frame: x across, y along the bridge toward Brooklyn, z up, metres; origin
 * at mid-span on the axis, on the water. Bearing 335.318, fitted to the outer
 * edges of both trusses in the map's mercator frame. At -73.8849161, 40.5734781.
 * Heights are NAVD88 plus 1.93 m, which puts y = 0 where the map stands it.
 *
 * Measured, NOAA Digital Coast 9306 (2017 NYC Topobathy Lidar, GPS times here 16
 * May to 22 July 2017), with USGS NY_NewYorkCity (flown March-April 2014) beside it:
 * - the road, 19.4 m at mid-span, every 20 m to both ends; the deck's edges;
 * - top chords at every panel point; panels 11.78 m; trusses 16.8 m apart;
 * - the towers' swept backs and curled tops (68.1 m), fronts, piers and dolphins;
 * - approach trusses' undersides, the water piers at 328.6 and 394.3 m, lamp posts
 *   and gantries.
 * Published (Wikipedia, citing Structurae and NYSDOT): lift span 540 ft (164.6 m),
 * three spans 1500 ft, 55 ft clear over mean high water, 4022 ft (1225.9 m) in all.
 * Worked out from two aerial photos: the outer approach piers at 453.5, 509 and
 * 560 m, projected from the piers the lidar fixes; three views agree within 2 m, and
 * stray lidar returns stand at 453 m (both sides) and 561 m (north).
 * The Rockaway end: deck joints in the state's orthophotos (orthos.its.ny.gov, 2012 to
 * 2024) at 586.5 m, where the trusses end on a pier, and 612.7, the abutment; between
 * them the lidar sees ground at 1.7 m beside the deck, and the Beach Channel Drive
 * Greenway passes under (3.1 m clear here). That pier's form is taken from its neighbours'
 * and the span's depth, 1.6 m, is estimated.
 * Estimated: truss panel counts, from photos; member sizes; the counterweight; lamps
 * on the truss spans; the tops of the outer piers.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...), evidence:
 * - Marine5_(7448170608).jpg, B&T_3800_(7337567620).jpg, B&T_3804_(7337567094).jpg,
 *   B&T_3826_(7337566744).jpg, Marine6_(7448167384).jpg, MarineParkwayBridgeOfficial.jpg,
 *   Metropolitan Transportation Authority of the State of New York, CC BY 2.0: towers, trusses, piers;
 * - Marine_Parkway_Bridge_Lights_(15812772345).jpg, the same, CC BY 2.0: at night;
 * - Marine_Parkway_Bridge.JPG, Jim.henderson, public domain: the whole bridge;
 * - Marine_Pkwy_Bridge_lift_span_sunset_jeh.jpg, Jim.henderson, CC0: from the west;
 * - Marine_Parkway-Gil_Hodges_Memorial_Bridge_01.JPG and _03.JPG, Ad Meskens,
 *   CC BY-SA 3.0; Marine_Parkway_Bridge_-_5_(3478130430).jpg, Kai Brinker, CC BY-SA 2.0;
 *   GilHOdgesQNS.jpg, GK tramrunner229, CC BY-SA 3.0: approach trusses and gantries;
 * - NY_Rockaway_Marine_Parkway_Bridge_Coney_Island_IMG_1978.JPG and
 *   NY_Rockaway_Jacob_Riis_Park_and_Marine_Parkway_Bridge_Brooklyn_IMG_1972.JPG,
 *   Bjoertvedt, CC BY-SA 3.0: both approaches from the air;
 * - Marine_Parkway_Bridge_td_(2021-05-31)_06.jpg, Tdorante10, CC BY-SA 4.0: the deck;
 * - Marine_Parkway_Gil_Hodges_Memorial_Bridge_-_Queens,_NY_(51477374233).jpg,
 *   яіску ѕнояе, CC BY 2.0: from the south-east.
 *
 * Night: white floodlights on the fenders wash the towers, as the 2014 photo shows.
 *
 * Doubts:
 * - OSM's path runs along the walk's outer rail near the north end, so the check
 *   finds the railing beside it; the walk itself follows the lidar.
 * - Left out: hoses, tower stairs and lifts, latticing (members are solid).
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { bead, groundAt, piecewise, stations, type GroundGrid } from './bridge-kit'
import { block, poly, solid } from './nyc-triborough-bridge'
import { ACROSS, ALONG, DOWN, UP, add, bar, member, plate, unit, writeLevel } from './nyc-henry-hudson-bridge'

// ---- Materials and members --------------------------------------------------------

const STEEL = finish('steel', 0xaebfc4), SHADE = finish('steel-shade', 0x7f9096), CONCRETE = finish('concrete', 0xcdc2ad)
const TIMBER = finish('fender', 0x85796c), PATH = finish('path', 0xc4c2ba), LAMP = { name: 'lamp', color: 0xc3ccce }
/** Only in the detail model: the glare screens on the median, the sign boards, and the red lights on the towers. */
const SCREEN = finish('screen-green', 0x6f9a7b), SIGN = finish('sign-yellow', 0xdcae4a), RED = finish('neon-red', 0xd0523f)

type Kit = { steel: Part; shade: Part; stone: Part; timber: Part; path: Part; lamp: Part; screen: Part; sign: Part; red: Part; detail: boolean }
/** A chord: a full bar in the detail model; in the low one its top and outer faces, or, if light, one plate. */
function chord(k: Kit, a: V3, b: V3, w: number, t: number, light = false) {
  if (k.detail) return bar(k.steel, a, b, w, t, ACROSS)
  const e = Math.sign(a[0]) * t / 2, q = (o: V3, x: number, z: number): V3 => [o[0] + x, o[1], o[2] + z]
  poly(k.steel, [q(a, e, w / 2), q(b, e, w / 2), q(b, e, -w / 2), q(a, e, -w / 2)], [e, 0, 0])
  if (!light) poly(k.steel, [q(a, -e, w / 2), q(b, -e, w / 2), q(b, e, w / 2), q(a, e, w / 2)], UP)
}

// ---- Heights ------------------------------------------------------------------------

/** The map stands y = 0 at -1.93 m NAVD88: 0.3 m under Rockaway Inlet as its terrain draws it. */
const W = 1.93
const half = (pts: [number, number][], up = W) => { const f = piecewise(pts.map(([y, z]) => [y, z + up])); return (y: number) => f(Math.abs(y)) }
/** The roadway, the same both ways from mid-span (NAVD88, lidar 2017). */
const road = half([[0, 19.38], [40, 19.34], [70, 19.25], [100, 19.08], [120, 18.94], [147, 18.82], [167, 18.63], [187, 18.45], [207, 18.24], [227, 17.98], [247, 17.74], [267, 17.53],
  [287, 17.2], [307, 16.8], [327, 16.32], [347, 15.78], [367, 15.19], [387, 14.52], [407, 13.83], [427, 13.13], [447, 12.45], [487, 11.06], [527, 9.66], [567, 8.22], [607, 6.8], [630, 6.0]])
const walk = (y: number) => road(y) + 0.37

/** The deck's edges, the kerbs, and the walk's inner edge. */
const X_W = -10.95, X_E = 8.75, WALK = -9.15, KERB_W = -8.05, KERB_E = 7.75, TRUSS = 8.4
const P = 11.78                   // panel length of the three truss spans
const TWR = [82.6, 97.7], PIER = 261.5, END = 612

// ---- The through trusses ---------------------------------------------------------------

/** Tops of the top chords at every panel point (NAVD88, lidar): the lift span from mid-span, a side span from its tower. */
const LIFT_TOP = [36.5, 36.35, 36.05, 35.35, 34.5, 33.15, 31.9, 30.7]
const SIDE_TOP = [30.3, 31.8, 32.9, 34.05, 34.85, 35.4, 35.55, 35.7, 35.4, 34.95, 34.15, 33.05, 31.75, 30.2]

/** Panel points of a span: y, the chord's top, and whether the diagonals meet there at the top. */
type Node = { y: number; z: number; top: boolean }
const LIFT: Node[] = Array.from({ length: 15 }, (_, i) => ({ y: (i - 7) * P, z: LIFT_TOP[Math.abs(i - 7)] + W, top: (i - 7) % 2 === 0 }))
const side = (s: number): Node[] => SIDE_TOP.map((z, i) => ({ y: s * (TWR[1] + i * P), z: z + W, top: i % 2 === 1 }))

function throughSpan(k: Kit, nodes: Node[], ends: [number, number], portal: number) {
  const s = k.steel, D = 0.95, low = (y: number) => road(y) - 1.15
  for (const x of [-TRUSS, TRUSS]) {
    for (let i = 0; i + 1 < nodes.length; i++) {
      const [a, b] = [nodes[i], nodes[i + 1]], A: V3 = [x, a.y, a.z - D / 2], B: V3 = [x, b.y, b.z - D / 2]
      // The top chord; its far length in the lift span runs on level to the tower's guides.
      chord(k, A, B, D, 1.15)
      if (k.detail) for (const e of [-0.5, 0.5]) plate(s, add(A, [e, 0, 1.45]), add(B, [e, 0, 1.45]), 0.12, ACROSS)
      const [t, f] = a.top ? [a, b] : [b, a]
      member(k, s, [x, t.y, t.z - D], [x, f.y, low(f.y) + 0.5], 0.72, ACROSS, 0.62)
    }
    for (const n of nodes) {
      if (Math.abs(n.y - ends[0]) < 1 || Math.abs(n.y - ends[1]) < 1) continue
      member(k, s, [x, n.y, low(n.y) + 0.5], [x, n.y, n.z - D], 0.42, ACROSS, 0.5)
      if (k.detail) { plate(s, [x + 0.5, n.y, n.z], [x + 0.5, n.y, n.z + 1.45], 0.12, ACROSS); if (n.top) for (const e of [-0.6, 0.6]) poly(s, [[x + e, n.y - 1.1, n.z - D], [x + e, n.y + 1.1, n.z - D], [x + e, n.y + 0.5, n.z - D - 1.2], [x + e, n.y - 0.5, n.z - D - 1.2]], [e, 0, 0]) }
    }
    // The bottom chord.
    const ys = stations(ends[0], ends[1], k.detail ? P + 0.1 : 40)
    for (let i = 0; i + 1 < ys.length; i++) chord(k, [x, ys[i], low(ys[i])], [x, ys[i + 1], low(ys[i + 1])], 1.35, 1.1, true)
  }
  // Between the chords: a strut at each panel point, the laterals, and the sway frames over the road.
  nodes.forEach((n, i) => {
    const z = n.z - 0.5
    if (n.top || k.detail) member(k, s, [-TRUSS, n.y, z], [TRUSS, n.y, z], 0.7, UP, 0.75)
    if (n.top) for (const j of k.detail ? [i - 1, i + 1] : [i + 1]) { const o = nodes[j]; if (o) for (const e of [-1, 1]) member(k, s, [0, o.y, o.z - 0.5], [e * TRUSS, n.y, z], 0.5, UP, 0.4) }
    
    if (!n.top) return
    const g = road(n.y) + (Math.abs(n.y - portal) < 1 ? 5.4 : 6.1), end = Math.abs(n.y - portal) < 1
    if (!k.detail) member(k, s, [-TRUSS, n.y, g + 0.4], [TRUSS, n.y, g + 0.4], end ? 0.95 : 0.6, ALONG)
    for (const e of [-1, 1]) {
      if (k.detail) member(k, s, [e * TRUSS, n.y, g], [0, n.y, g + 0.9], end ? 0.95 : 0.55, ALONG, 0.5)
      member(k, s, [0, n.y, g + 0.9], [e * TRUSS, n.y, z - 0.4], 0.5, ALONG, 0.45)
    }
  })
}

// ---- The floor, the walk and the barriers ------------------------------------------------

function floorOf(k: Kit, y0: number, y1: number, every: number, trussed: boolean) {
  const ys = stations(y0, y1, k.detail ? every : 56), d = k.detail ? 0.95 : trussed ? 2.1 : 1.5
  const at = (x: number, y: number, z: number): V3 => [x, y, road(y) + z]
  for (let i = 0; i + 1 < ys.length; i++) {
    const [a, b] = [ys[i], ys[i + 1]]
    const sheet = (p: Part, x0: number, z0: number, x1: number, z1: number, n: V3) => poly(p, [at(x0, a, z0), at(x1, a, z1), at(x1, b, z1), at(x0, b, z0)], n)
    // The deck under the map's roadways, and the walk with its own surface.
    sheet(k.shade, WALK, -0.4, X_E, -0.4, UP)
    sheet(k.shade, X_W, -d, X_E, -d, DOWN)
    sheet(k.path, X_W, 0.37, WALK, 0.37, UP)
    const edge = k.detail ? -0.95 : -d
    sheet(k.steel, X_W, 0.45, X_W, edge, [-1, 0, 0]); sheet(k.steel, X_E, 0.35, X_E, edge, ACROSS)
    // Railings and barriers.
    sheet(k.steel, X_W, 1.72, X_W, k.detail ? 1.56 : 1.4, [-1, 0, 0])
    const wall = (x: number, w: number, h: number, base: number) => {
      sheet(k.stone, x - w / 2, h, x + w / 2, h, UP); sheet(k.stone, x - w / 2, base, x - w / 2, h, [-1, 0, 0]); sheet(k.stone, x + w / 2, base, x + w / 2, h, ACROSS)
    }
    if (k.detail) {
      wall(-0.1, 0.5, 0.95, -0.4); wall(KERB_E + 0.25, 0.4, 0.9, -0.4); wall(KERB_W - 0.25, 0.4, 0.95, -0.4)
      sheet(k.steel, X_W, 1.1, X_W, 1, [-1, 0, 0]); sheet(k.steel, WALK, 1.72, WALK, 1.6, [-1, 0, 0]); sheet(k.steel, X_E, 1.25, X_E, 1.1, ACROSS)
      if (!trussed) sheet(k.screen, -0.1, 0.95, -0.1, 1.65, ACROSS)
      for (const x of [-7, -3.5, 0, 3.5, 7]) sheet(k.shade, x, -d, x, -1.6, ACROSS)
    } else for (const x of [-0.1, KERB_E + 0.4]) sheet(k.stone, x, -0.4, x, 0.95, ACROSS)
  }
  if (!k.detail) return
  for (const y of stations(y0, y1, every)) {
    // Floor beams, cut up toward their ends.
    const X0 = X_W + 0.15, X1 = X_E - 0.15, t = trussed ? TRUSS : 6, z = trussed ? -2.3 : y < -PIERS[6][0] ? -1.6 : -2.55 // the last span to the Rockaways has no trusses to reach down to
    for (const e of [-0.22, 0.22]) poly(k.shade, [at(X0, y + e, -0.95), at(X1, y + e, -0.95), at(X1, y + e, -1.35), at(t, y + e, z), at(-t, y + e, z), at(X0, y + e, -1.35)], [0, e, 0])
    poly(k.shade, [at(-t, y - 0.22, z), at(t, y - 0.22, z), at(t, y + 0.22, z), at(-t, y + 0.22, z)], DOWN)
  }
  for (const y of stations(y0, y1, 3.6)) plate(k.steel, at(X_W, y, 0.37), at(X_W, y, 1.7), 0.13, ACROSS)
}

// ---- The towers ----------------------------------------------------------------------------

/** The back of a tower, sweeping up and over into its curled top: [|y|, height NAVD88] from the pier (lidar). */
const BACK: [number, number][] = [[98.4, 4.1], [97.9, 17.4], [97.1, 29.9], [96.8, 35.7], [96.3, 41.5], [95.7, 46.7], [95.0, 51.9], [94.2, 56.3], [93.4, 60.4]]
const CURL: [number, number][] = [[93.4, 60.4], [92.4, 63.3], [90.9, 65.8], [88.7, 67.4], [85.9, 68.1], [83.7, 67.7], [82.1, 66.6], [81.4, 65.1], [81.1, 62.8]]
const back = piecewise(BACK.map(([y, z]) => [z, y]))
/** The front legs lean out a little below the road. */
const front = piecewise([[4.1, 83.3], [17.4, 84.2], [62, 84.2]])
const LEVELS = [4.1, 17.4, 29.9, 41.5, 51.9, 60.4], MIDS = [10.9, 24, 35.7, 46.7, 56.3]

function tower(k: Kit, s: number) {
  const st = k.steel, X = 8.35, q = (x: number, v: number, z: number): V3 => [x, s * v, z + W], N: V3 = ALONG
  const cut = (v: number, z: number) => Math.min(v, back(z))
  // Four legs: straight in front, the swept ones behind.
  for (const e of [-1, 1]) {
    const x = e * X
    bar(st, q(x, front(4.1), 4.1), q(x, front(17.4), 17.4), 1.3, 1.1, ACROSS)
    bar(st, q(x, front(17.4), 17.4), q(x, 84.2, 61.6), 1.25, 1.1, ACROSS)
    for (let i = 0; i + 1 < BACK.length; i++) { const [a, b] = [BACK[i], BACK[i + 1]]; bar(st, q(x, a[0] - 0.65, a[1]), q(x, b[0] - 0.65, b[1]), 1.3, 1.1, ACROSS) }
    // Each side is five stars: a cross, an upright and a level strut in every panel.
    for (let i = 0; i < 5; i++) {
      const [a, b, m] = [LEVELS[i], LEVELS[i + 1], MIDS[i]], F = (z: number) => front(z) + 0.4, B = (z: number) => back(z) - 1.1, c = (F(m) + B(m)) / 2
      member(k, st, q(x, F(b), b), q(x, B(b), b), 0.8, ACROSS, 0.7)
      member(k, st, q(x, F(m), m), q(x, B(m), m), 0.6, ACROSS, 0.6)
      for (const [v, z] of [[F(a), a], [B(a), a], [F(b), b], [B(b), b]]) member(k, st, q(x, v, z), q(x, c, m), 0.62, ACROSS, 0.6)
      member(k, st, q(x, (F(a) + B(a)) / 2, a), q(x, (F(b) + B(b)) / 2, b), 0.5, ACROSS, 0.5)
      if (k.detail) for (const o of [-0.36, 0.36]) poly(st, Array.from({ length: 8 }, (_, j) => { const t = (Math.PI * j) / 4; return add(q(x + o, c, m), [0, 1.15 * Math.cos(t), 1.15 * Math.sin(t)]) }), [o, 0, 0])
    }
  }
  // Across the road, front and back: struts at every level, a cross above each, a portal clear of the traffic.
  for (const [f, isBack] of [[front, false], [(z: number) => back(z) - 0.65, true]] as [(z: number) => number, boolean][]) {
    const bx = X - 0.4, C = (e: number, z: number) => q(e * bx, cut(f(z), z), z), O = (z: number) => q(0, cut(f(z), z), z)
    for (const z of k.detail ? [15.2, 17.2, 29.9, 35.7, 41.5, 46.7, 51.9, 56.3, 60] : [16, 29.9, 41.5, 51.9]) member(k, st, C(-1, z), C(1, z), z === 29.9 || z === 41.5 || z === 51.9 ? 0.9 : 0.6, N, 0.55)
    for (const [a, m, b] of [[4.6, 9.9, 15.2], [29.9, 35.7, 41.5], [41.5, 46.7, 51.9], [51.9, 56.3, 60]]) for (const e of [-1, 1]) { member(k, st, C(e, a), O(m), 0.6, N, 0.5); member(k, st, O(m), C(e, b), 0.6, N, 0.5) }
    for (const e of [-1, 1]) { member(k, st, C(e, 24.9), O(25.6), 0.9, N, 0.55); member(k, st, O(25.6), C(e, 29.9), 0.6, N, 0.5) }
    if (k.detail && !isBack) for (const e of [-1, 1]) for (const x of [5.4, 6.2, 7]) plate(k.shade, q(e * x, 82.8, 32), q(e * x, 82.8, 61.5), 0.22, N)
  }
  // The counterweight, up in the head while the span is down, and the machinery floor's house.
  solid(st, [q(-7.2, 86.6, 47), q(7.2, 86.6, 47), q(7.2, 91.8, 47), q(-7.2, 91.8, 47)], [q(-7.2, 86.6, 57), q(7.2, 86.6, 57), q(7.2, 91.8, 57), q(-7.2, 91.8, 57)])
  solid(st, [q(2.3, 89.6, 30.2), q(7.7, 89.6, 30.2), q(7.7, 95.4, 30.2), q(2.3, 95.4, 30.2)], [q(2.3, 89.6, 33.2), q(7.7, 89.6, 33.2), q(7.7, 95.4, 33.2), q(2.3, 95.4, 33.2)])
  hood(k, s, q)
  // The pier, its fenders and the timber dolphins at their ends.
  const c = k.detail ? 0.7 : 0, y0 = s * 90.8
  block(k.stone, 0, y0, 0, 4.1 + W, 10.9, 9, 10.3, 8.6, [1, 0], { cut: c })
  for (const e of [-1, 1]) {
    for (const v of [82, 97]) dolphin(k, e * 21.3, s * v, 5.4, 5.2, 2.7 + W)
    for (const v of [78.6, 100.4]) block(k.timber, e * 14, s * v, 0, 2.7 + W, 4, 0.7)
    if (k.detail) block(k.timber, e * 25, y0, 0, 2.7 + W, 0.6, 3)
    if (k.detail) for (const x of [11.4, 14, 16.4]) block(k.timber, e * x, y0, 0, 1.6 + W, 0.35, 9.4)
  }
}

/** An oval cell of timber piles. */
function dolphin(k: Kit, x: number, y: number, rx: number, ry: number, z: number) {
  const n = k.detail ? 18 : 8, ring = (g: number, h: number): V3[] => Array.from({ length: n }, (_, i) => { const t = (2 * Math.PI * i) / n; return [x + rx * g * Math.cos(t), y + ry * g * Math.sin(t), h] })
  solid(k.timber, ring(1, 0), ring(1, z), [false, true])
  if (k.detail) solid(k.timber, ring(1.03, z - 1), ring(1.03, z - 0.4), [true, true])
}

/** The curled top: a sheet-steel hood rolled over the sheaves, with a spoked wheel showing in each side. */
function hood(k: Kit, s: number, q: (x: number, v: number, z: number) => V3) {
  const st = k.steel, X = 8.9, C: [number, number] = [84.75, 63.2]
  const curl = k.detail ? smooth(CURL, 3) : CURL, sheet = [...curl, [81.3, 61.7], [82.3, 60.8], [83.7, 60.4]] as [number, number][]
  for (let i = 0; i + 1 < sheet.length; i++) {
    const [a, b] = [sheet[i], sheet[i + 1]], nrm = (j: number): V3 => { const [p, r] = [sheet[Math.max(j - 1, 0)], sheet[Math.min(j + 1, sheet.length - 1)]]; return unit([0, s * -(r[1] - p[1]) * -1, (r[0] - p[0]) * -1]) }
    const [A, B, D, E] = [q(-X, ...a), q(X, ...a), q(X, ...b), q(-X, ...b)], [m, n] = [nrm(i), nrm(i + 1)]
    st.tri(A, B, D, undefined, undefined, undefined, [m, m, n]); st.tri(A, D, E, undefined, undefined, undefined, [m, n, n])
  }
  poly(k.shade, [q(-X, 83.7, 60.4), q(X, 83.7, 60.4), q(X, 93.4, 60.4), q(-X, 93.4, 60.4)], DOWN)
  const seg = k.detail ? 24 : 8, on = (x: number, r: number, t: number): V3 => q(x, C[0] + r * Math.cos(t), C[1] + r * Math.sin(t))
  for (const e of [-1, 1]) {
    const n: V3 = [e, 0, 0], rim = [...curl, [81.3, 61.7], [82.3, 60.8], [83.7, 60.4]] as [number, number][]
    // The dark inside, set back, and the plate that runs round its edge.
    const inside = (g: number) => rim.map(([v, z]) => { const m: [number, number] = [87.2, 63.4], d = Math.hypot(v - m[0], z - m[1]); return [v + ((m[0] - v) * g) / d, z + ((m[1] - z) * g) / d] as [number, number] })
    const inner = inside(1.15)
    poly(k.shade, rim.map(([v, z]) => q(e * (X - 0.45), v, z)), n)
    for (let i = 0; i < rim.length; i++) { const j = (i + 1) % rim.length; poly(st, [q(e * X, ...rim[i]), q(e * X, ...rim[j]), q(e * X, ...inner[j]), q(e * X, ...inner[i])], n) }
    // The wheel.
    for (let i = 0; i < seg; i++) { const [t, u] = [(2 * Math.PI * i) / seg, (2 * Math.PI * (i + 1)) / seg]; poly(st, [on(e * (X - 0.1), 2.55, t), on(e * (X - 0.1), 2.55, u), on(e * (X - 0.1), 1.95, u), on(e * (X - 0.1), 1.95, t)], n) }
    for (let i = 0; i < (k.detail ? 8 : 4); i++) { const t = (Math.PI * i) / (k.detail ? 4 : 2) + 0.39; plate(st, on(e * (X - 0.12), 0.2, t), on(e * (X - 0.12), 2, t), 0.34, n) }
    poly(st, Array.from({ length: 8 }, (_, i) => on(e * (X - 0.05), 0.65, (Math.PI * i) / 4)), n)
    // The web that ties the wheel's frame to the swept leg.
    plate(st, q(e * (X - 0.15), 87.2, 64.5), q(e * (X - 0.15), 92.2, 61.2), 0.55, n); plate(st, q(e * (X - 0.15), 87.3, 61.4), q(e * (X - 0.15), 91.8, 64.2), 0.55, n)
  }
  // Three small windows each way.
  if (k.detail) for (const x of [-4.4, 0, 4.4]) for (const [a, b] of [[[92.62, 63.0], [91.83, 64.5]], [[81.12, 63.4], [81.32, 64.8]]] as [number, number][][])
    poly(k.shade, [q(x - 0.65, a[0] + (a[0] > 85 ? 0.07 : -0.07), a[1]), q(x + 0.65, a[0] + (a[0] > 85 ? 0.07 : -0.07), a[1]), q(x + 0.65, b[0] + (a[0] > 85 ? 0.07 : -0.07), b[1]), q(x - 0.65, b[0] + (a[0] > 85 ? 0.07 : -0.07), b[1])], [0, s * (a[0] > 85 ? 1 : -1), 0.2])
  if (!k.detail) return
  for (const x of [-6.7, -2.2, 2.2, 6.7]) for (let i = 0; i + 1 < curl.length; i++) {
    const f = ([v, z]: [number, number]): [number, number] => { const d = Math.hypot(v - 87, z - 62.5); return [v + ((v - 87) * 0.16) / d, z + ((z - 62.5) * 0.16) / d] }
    const [a, b] = [f(curl[i]), f(curl[i + 1])]
    plate(st, q(x, ...a), q(x, ...b), 0.22, [0, s * (a[0] + b[0] - 174), a[1] + b[1] - 125])
    for (const o of [-0.11, 0.11]) poly(st, [q(x + o, ...a), q(x + o, ...b), q(x + o, ...curl[i + 1]), q(x + o, ...curl[i])], [o, 0, 0])
  }
  // The railed platform on the crown, with its red light.
  for (const h of [0.9, 1.6]) for (const [a, b] of [[[-1.2, 84.8], [1.2, 84.8]], [[1.2, 84.8], [1.2, 87]], [[1.2, 87], [-1.2, 87]], [[-1.2, 87], [-1.2, 84.8]]]) plate(st, q(a[0], a[1], 68 + h), q(b[0], b[1], 68 + h), 0.13, UP)
  for (const x of [-1.2, 1.2]) for (const v of [84.8, 87]) plate(st, q(x, v, 67.8), q(x, v, 69.6), 0.14, ALONG)
  bead(k.red, q(0, 85.9, 69.1), 0.45)
  for (const e of [-1, 1]) bead(k.red, q(e * 9.2, 84.2, 30.5), 0.32)
}

/** Rounds a line of points, `n` steps to a segment (Catmull-Rom). */
function smooth(pts: [number, number][], n: number): [number, number][] {
  const out: [number, number][] = []
  for (let i = 0; i + 1 < pts.length; i++) {
    const [p0, p1, p2, p3] = [pts[Math.max(i - 1, 0)], pts[i], pts[i + 1], pts[Math.min(i + 2, pts.length - 1)]]
    for (let j = 0; j < n; j++) {
      const t = j / n, f = (c: 0 | 1) => 0.5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t * t + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t ** 3)
      out.push([f(0), f(1)])
    }
  }
  return [...out, pts[pts.length - 1]]
}

// ---- The approaches: deck trusses on two-legged piers -----------------------------------------

/** Piers, |y|, and how far the trusses' undersides lie below the road there. */
const PIERS: [number, number][] = [[PIER, 9.9], [328.6, 9.9], [394.3, 9.9], [453.5, 8.9], [509, 6.8], [560, 5.2], [586.5, 4.5]]
const PANELS = [10, 10, 8, 8, 8, 4]
const deep = half(PIERS, 0), T2 = 6

function approach(k: Kit, s: number) {
  const st = k.steel, top = (v: number) => road(v) - 2.95, low = (v: number) => road(v) - deep(v) + 0.4
  for (const x of [-T2, T2]) for (let i = 0; i < PANELS.length; i++) {
    const [a, b] = [PIERS[i][0] + (i ? 0 : 1.7), PIERS[i + 1][0]], n = PANELS[i], v = (j: number) => a + ((b - a) * j) / n, q = (j: number, z: (v: number) => number): V3 => [x, s * v(j), z(v(j))]
    for (const z of [top, low]) for (let j = 0; j < (k.detail ? 2 : 1); j++) { const c = k.detail ? n / 2 : n; chord(k, q(j * c, z), q((j + 1) * c, z), 0.8, 0.7, true) }
    for (let j = 0; j < n; j++) {
      // The diagonals start from the foot over each pier.
      const [f, g] = j % 2 ? [top, low] : [low, top]
      member(k, st, q(j, f), q(j + 1, g), 0.6, ACROSS, 0.55)
      if (j && k.detail) member(k, st, q(j, top), q(j, low), 0.42, ACROSS, 0.45)
    }
    member(k, st, q(0, top), q(0, low), 0.7, ACROSS, 0.6)
    if (k.detail && x > 0) for (let j = 0; j <= n; j++) {
      // Cross frames between the trusses, and the laterals along their feet.
      const [y, zt, zl] = [s * v(j), top(v(j)), low(v(j))]
      bar(k.shade, [-T2, y, zl], [T2, y, zl], 0.4, 0.4, ALONG)
      if (j % 2 === 0) for (const e of [-1, 1]) plate(k.shade, [e * T2, y, zl], [-e * T2, y, zt], 0.35, ALONG)
      if (j < n) plate(k.shade, [j % 2 ? -T2 : T2, y, zl], [j % 2 ? T2 : -T2, s * v(j + 1), low(v(j + 1))], 0.4, DOWN)
    }
    if (i) {
      const z = low(b0(i)) - 0.75, y = s * b0(i)
      if (x > 0) pier(k, y, z)
      block(k.shade, x, y, z, z + 0.4, 0.6, 0.6)
    }
  }
  function b0(i: number) { return PIERS[i][0] }
  if (s < 0) {
    // On the Rockaway shore the trusses end on a pier of their own, and one more span of girders crosses the greenway.
    const z = low(b0(6)) - 0.75, y = -b0(6)
    pier(k, y, k.detail ? z : z + 0.4)
    if (k.detail) for (const x of [-T2, T2]) block(k.shade, x, y, z, z + 0.4, 0.6, 0.6)
  }
  // The tall pier under the end of the side span, with its braced steel bent.
  const P0 = 8 + W, y = s * PIER
  for (const e of [-1, 1]) solid(k.stone, foot(e, 3.4, 10.9, y, 2.9, 0), foot(e, 3.7, 9.7, y, 2.1, P0), [false, true])
  solid(k.stone, foot(0, -3.8, 3.8, y, 1.9, P0 - 3.4), foot(0, -3.8, 3.8, y, 1.9, P0), [true, true])
  for (const v of [-1.6, 1.6]) {
    const Y = y + v, z1 = road(PIER) - 2
    for (const x of [-TRUSS, -T2, T2, TRUSS]) if (k.detail || Math.abs(x) === TRUSS) member(k, st, [x, Y, P0], [x, Y, z1], 0.95, ALONG, 0.9)
    if (!k.detail && v < 0) continue
    for (const e of [-1, 1]) { member(k, st, [e * TRUSS, Y, P0 + 0.3], [0, Y, (P0 + z1) / 2], 0.6, ALONG, 0.5); member(k, st, [0, Y, (P0 + z1) / 2], [e * TRUSS, Y, z1 - 0.3], 0.6, ALONG, 0.5) }
    member(k, st, [-TRUSS, Y, z1], [TRUSS, Y, z1], 0.9, ALONG, 0.8)
    member(k, st, [-TRUSS, Y, (P0 + z1) / 2], [TRUSS, Y, (P0 + z1) / 2], 0.5, ALONG, 0.5)
  }
  for (const e of [-1, 1]) {
    dolphin(k, e * 22.3, s * 259.8, 5.4, 5.4, 2.9 + W)
    for (const v of k.detail ? [255.8, 263.8] : [259.8]) block(k.timber, e * 14, s * v, 0, 2.5 + W, 3.4, 0.5)
  }
}
const foot = (e: number, x0: number, x1: number, y: number, h: number, z: number): V3[] => {
  const [a, b] = e ? [Math.min(e * x0, e * x1), Math.max(e * x0, e * x1)] : [x0, x1]
  return [[a, y - h, z], [b, y - h, z], [b, y + h, z], [a, y + h, z]]
}

/** A water pier: two battered legs, a web between them with a squared opening. */
function pier(k: Kit, y: number, z: number) {
  for (const e of [-1, 1]) solid(k.stone, foot(e, 2.6, 8.1, y, 2.2, 0), foot(e, 2.8, 7.6, y, 1.6, z), [false, true])
  const h = Math.max(0.9, z * 0.3)
  solid(k.stone, foot(0, -2.9, 2.9, y, 1.45, z - h), foot(0, -2.9, 2.9, y, 1.45, z), [true, k.detail])
  if (Math.abs(y) < 550) block(k.stone, 0, y, 0, Math.min(1.2, z * 0.25), 2.8, 1.5)
}

// ---- The landings ---------------------------------------------------------------------------

/** The map's terrain at the landings, metres over y = 0. Columns are x = -20, -16, ... 20. */
const GROUND: Record<string, GroundGrid> = {
  south: { y0: -624, x0: -20, step: 4, z: [
    [6.8, 7.2, 7.7, 7.5, 7.7, 7.8, 7.9, 7.8, 7.6, 7.7, 7.4],
    [6.2, 6.5, 7.3, 7.6, 7.8, 8, 8, 7.9, 7.8, 7.8, 7.3],
    [5.4, 5.7, 6.1, 6.7, 7.2, 7.4, 7.6, 7.4, 7.3, 7.3, 6.9],
    [4.8, 5, 5.2, 5.6, 6.1, 6.3, 6.4, 6.4, 6, 5.9, 5.4],
    [4.1, 4.2, 4.4, 4.7, 4.9, 5.1, 5.2, 5.4, 5, 4.5, 4.2],
    [3.7, 3.7, 3.7, 3.9, 3.9, 3.9, 3.8, 3.9, 3.8, 3.7, 3.6],
    [3.8, 3.7, 3.7, 3.7, 3.6, 3.6, 3.6, 3.6, 3.6, 3.4, 3.3],
    [3.4, 3.5, 3.4, 3.5, 3.5, 3.7, 3.7, 3.8, 3.6, 3.6, 4],
    [2.4, 2.5, 2.6, 2.4, 2.5, 2.5, 2.5, 3.1, 3.6, 3.2, 3],
    [1.3, 1.3, 1.2, 1.1, 0.9, 0.9, 1, 1.2, 1.3, 0.9, 0.6],
    [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
    [0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3],
  ] },
  north: { y0: 580, x0: -20, step: 4, z: [
    [3.3, 3.4, 3.4, 3.6, 3.7, 3.8, 3.9, 4, 4.2, 4.1, 4.2],
    [3.6, 3.8, 4, 8.1, 8.9, 8.6, 8.2, 4.5, 4.3, 4.3, 4.3],
    [3.9, 4.2, 4.6, 8.9, 9.3, 9.3, 9.1, 5.1, 4.7, 4.5, 4.5],
    [4.3, 4.7, 5.2, 8.9, 9.2, 9.2, 9, 5.3, 4.9, 4.8, 4.7],
    [4.8, 5, 5.7, 8.8, 9.1, 9, 8.9, 5.9, 5.4, 5.1, 5],
    [5.2, 5.5, 7.8, 8.9, 8.9, 8.9, 8.9, 6.9, 6.2, 5.9, 5.3],
    [5.7, 6.4, 8.8, 8.7, 8.7, 8.7, 8.7, 8.4, 7.3, 6.6, 5.8],
    [6.1, 6.9, 8.8, 8.5, 8.6, 8.6, 8.6, 8.5, 7.8, 6.9, 6.1],
    [6.6, 7.5, 8.7, 8.4, 8.4, 8.4, 8.4, 8.4, 8, 7.3, 6.4],
    [7.2, 7.9, 8.5, 8.2, 8.3, 8.3, 8.2, 8.3, 8, 7.5, 6.6],
    [7.5, 8.1, 8.3, 8.1, 8.2, 8.2, 8.1, 8.2, 7.9, 7.5, 6.8],
    [7.7, 8.1, 8.2, 8, 8.1, 8.1, 8.1, 8.1, 7.8, 7.4, 6.9],
  ] },
}

/** The Rockaway abutment's face, at the last deck joint. The greenway passes under the span before it. */
const ABUTMENT_S = 611.4

/** An abutment and the walls that hold the fill up to the road's edges, their feet on the ground. */
function landing(k: Kit, s: number) {
  const g = GROUND[s < 0 ? 'south' : 'north'], ground = (x: number, y: number) => Math.max(0, groundAt(g, x, y)), y0 = s < 0 ? ABUTMENT_S : 586
  const foot = (x: number, y: number): V3 => [x, s * y, ground(x, s * y)], head = (x: number, y: number, dz: number): V3 => [x, s * y, road(y) + dz]
  // The face, down to the shore.
  const plain = s < 0 && !k.detail, xs = plain ? [X_W, X_E] : stations(-8.9, X_E, k.detail ? 2 : 9), ys = stations(y0, END, k.detail ? 3 : 13)
  for (let i = 0; i + 1 < xs.length; i++) poly(k.stone, [foot(xs[i], y0), foot(xs[i + 1], y0), head(xs[i + 1], y0, -0.95), head(xs[i], y0, -0.95)], [0, -s, 0])
  for (const [x, n] of [[X_W - 0.1, -1], [X_E + 0.1, 1]]) for (let i = 0; i + 1 < ys.length; i++) {
    const [a, b] = [ys[i], ys[i + 1]], dz = x < 0 ? 0.37 : 0.3
    if (road(b) + dz > ground(x, s * b)) poly(k.stone, [foot(x, a), foot(x, b), head(x, b, dz), head(x, a, dz)], [n, 0, 0])
  }
  if (!plain) for (const [x0, x1] of [[X_W, -8.9]]) poly(k.stone, [foot(x0, y0), foot(x1, y0), head(x1, y0, -0.95), head(x0, y0, -0.95)], [0, -s, 0])
}

/** The walk, the railings and the barriers where the road runs on the fill, whose top is the map's. */
function onFill(k: Kit, s: number, from: number) {
  const ys = stations(from, END, k.detail ? 6 : 24).map((v) => s * v), at = (x: number, y: number, z: number): V3 => [x, y, road(y) + z]
  for (let i = 0; i + 1 < ys.length; i++) {
    const [a, b] = [ys[i], ys[i + 1]], sheet = (p: Part, x0: number, z0: number, x1: number, z1: number, n: V3) => poly(p, [at(x0, a, z0), at(x1, a, z1), at(x1, b, z1), at(x0, b, z0)], n)
    sheet(k.path, X_W, 0.37, WALK, 0.37, UP)
    sheet(k.steel, X_W, 1.72, X_W, k.detail ? 1.56 : 1.4, [-1, 0, 0]); if (k.detail) sheet(k.steel, X_W, 1.1, X_W, 1, [-1, 0, 0])
    for (const [x, w] of [[-0.1, 0.5], [KERB_E + 0.25, 0.4], [KERB_W - 0.25, 0.4]]) {
      if (!k.detail) { sheet(k.stone, x, -0.3, x, 0.95, ACROSS); continue }
      sheet(k.stone, x - w / 2, 0.95, x + w / 2, 0.95, UP); sheet(k.stone, x - w / 2, -0.3, x - w / 2, 0.95, [-1, 0, 0]); sheet(k.stone, x + w / 2, -0.3, x + w / 2, 0.95, ACROSS)
    }
  }
  if (k.detail) for (const y of ys) plate(k.steel, at(X_W, y, 0.37), at(X_W, y, 1.7), 0.13, ACROSS)
}

// ---- Lamps and signs ----------------------------------------------------------------------------

/** Lamp posts on the approaches, |y|: single arms on the east side, double ones by the walk (lidar). */
const EAST = [289.9, 342.1, 395, 453.4, 507.4, 556.2], WEST = [318.8, 365, 421.8, 477.9, 534.8, 577]
function lights(k: Kit) {
  const post = (x: number, y: number, arms: number[]) => {
    const z = road(y), p = k.detail ? (a: V3, b: V3, w: number) => bar(k.steel, a, b, w, w, ALONG) : (a: V3, b: V3, w: number) => plate(k.steel, a, b, w * 1.5, ALONG)
    p([x, y, z + 0.4], [x, y, z + 8.9], 0.2)
    for (const a of arms) { p([x, y, z + 8.6], [x + a, y, z + 9.15], 0.14); bead(k.lamp, [x + a, y, z + 9.05], k.detail ? 0.36 : 0.5, !k.detail) }
  }
  for (const s of [-1, 1]) { for (const v of EAST) post(KERB_E + 0.4, s * v, [-1.9]); for (const v of WEST) post(KERB_W - 0.4, s * v, [2, -1.6]) }
  // On the truss spans the lamps hang from the posts.
  if (k.detail) for (const n of [...LIFT, ...side(-1), ...side(1)]) {
    const v = Math.abs(n.y); if (n.top || v < 1 || (v > 80 && v < 100) || v > 245) continue
    const e = Math.round(n.y / P) % 4 ? 1 : -1, z = road(n.y) + 7.3
    bar(k.steel, [e * TRUSS, n.y, z - 0.5], [e * 6.4, n.y, z], 0.14, 0.14, ALONG); bead(k.lamp, [e * 6.3, n.y, z - 0.1], 0.36)
  }
  // The gantries that warn of the lift span, and the signs at the shore ends.
  if (k.detail) for (const s of [-1, 1]) for (const [v, h0, h1] of [[378, 6.7, 8.6], [582, 6.6, 8]]) {
    const y = s * v, z = road(y), [x0, x1] = [-8.45, 8.3]
    for (const x of [x0, x1]) member(k, k.steel, [x, y, z + 0.3], [x, y, z + h1], 0.4, ALONG)
    for (const h of [h0, h1]) member(k, k.steel, [x0, y, z + h], [x1, y, z + h], 0.26, ALONG)
    const n = 10
    for (let i = 0; i < n; i++) { const [a, b] = [x0 + ((x1 - x0) * i) / n, x0 + ((x1 - x0) * (i + 1)) / n]; member(k, k.steel, [a, y, z + (i % 2 ? h1 : h0)], [b, y, z + (i % 2 ? h0 : h1)], 0.18, ALONG) }
    if (v < 400) for (const x of s < 0 ? [2.6, 5.8] : [-6, -2.8]) for (const e of [-1, 1]) poly(e === s ? k.sign : k.shade, [[x - 1, y + e * 0.3, z + 7.6], [x, y + e * 0.3, z + 8.6], [x + 1, y + e * 0.3, z + 7.6], [x, y + e * 0.3, z + 6.6]], [0, e, 0])
    if (v > 400) poly(k.shade, [[-1.5, y + s * 0.3, z + 6.4], [6, y + s * 0.3, z + 6.4], [6, y + s * 0.3, z + 8.2], [-1.5, y + s * 0.3, z + 8.2]], [0, s, 0])
  }
}

// ---- Night -----------------------------------------------------------------------------------------

/** White floodlights on the pier fenders wash the towers, strongest over the road, and catch the ends of the trusses. */
function flood([, y, z]: V3, n: V3): number {
  const v = Math.abs(y), h = z - W, up = n[2] > 0.7 ? 0.3 : 1
  if (v > 80.5 && v < 99) return up * (h < 45 ? 0.95 : 0.95 - ((h - 45) / 24) * 0.45)
  const d = Math.min(Math.abs(v - 82), Math.abs(v - 98))
  return h > 15 && d < 48 ? up * 0.6 * (1 - d / 48) : 0
}

// ---- Build ------------------------------------------------------------------------------------------

if (import.meta.main) for (const detail of [false, true]) {
  const k: Kit = { steel: new Part(), shade: new Part(), stone: new Part(), timber: new Part(), path: new Part(), lamp: new Part(), screen: new Part(), sign: new Part(), red: new Part(), detail }
  throughSpan(k, LIFT, [-TWR[0], TWR[0]], 6 * P)
  for (const s of [-1, 1]) {
    const nodes = side(s), e = s * (TWR[1] + 13 * P)
    // The outer end post slopes from the last top panel point down to the pier.
    throughSpan(k, nodes, [s * TWR[1], s * PIER], e)
    for (const x of [-TRUSS, TRUSS]) bar(k.steel, [x, e, nodes[13].z - 0.5], [x, s * PIER, road(PIER) - 0.6], 1.1, 1.1, ACROSS)
    for (const [y0, y1, every, t] of [[TWR[0], PIER, P, true], [PIER, s < 0 ? END : 588, 6.6, false]] as [number, number, number, boolean][]) floorOf(k, Math.min(s * y0, s * y1), Math.max(s * y0, s * y1), every, t)
    if (s > 0) onFill(k, s, 588)
    tower(k, s); approach(k, s); landing(k, s)
  }
  floorOf(k, -TWR[0], TWR[0], P, true)
  lights(k)
  await writeLevel('nyc-marine-parkway-bridge', 'Marine Parkway-Gil Hodges Memorial Bridge', detail, [
    { part: k.steel, material: { ...STEEL, doubleSided: true, floodlight: flood } }, { part: k.shade, material: { ...SHADE, doubleSided: true } }, { part: k.stone, material: { ...CONCRETE, doubleSided: true } },
    { part: k.timber, material: TIMBER }, { part: k.path, material: PATH }, { part: k.lamp, material: LAMP },
    { part: k.screen, material: { ...SCREEN, doubleSided: true } }, { part: k.sign, material: { ...SIGN, doubleSided: true } }, { part: k.red, material: RED },
  ], { frame: 'Y up, -Z north, +X east, metres; origin at mid-span on the axis of the lift span, at the level of the water', bearing: 335.318, elevation: 0 })
}
