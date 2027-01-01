/**
 * Wards Island Bridge (1951; Othmar Ammann, engineer), the 103rd Street Footbridge -
 * procedural, CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-wards-island-bridge.ts
 *
 * The foot and cycle lift bridge over the Harlem River, its whole OSM outline as
 * one placement: the lift span between two towers, the girder spans either side,
 * the pier off Wards Island and the abutment on it, and the pier on the Manhattan
 * bank. The span is down. The ramps that lead on from the Manhattan pier over the
 * FDR Drive are an outline of their own (way/1016498840) and stay with the map.
 *
 * What makes it itself: two slim plated towers, each a pair of legs joined at the
 * head, grey faces with sea-green fins; one long arc of ribbed green plate girders;
 * the round glazed operator's cab on each tower's south flank.
 *
 * Frame: x across (+x north-east), y along it towards Manhattan, z up, metres;
 * origin midway between the towers, on the water. Bearing 301.03, the line between
 * the towers' tops in the lidar, in the map's own mercator frame (src/roadways.ts,
 * planFrame).
 *
 * Heights: z = NAVD88 + 1.63 (`nav`): the map lays the river at -1.63, and the
 * model's feet follow its terrain (Mapterhorn). It is a footbridge, so the path's
 * surface is the model's, all the way across, in the map-painted `path` material.
 * Path (NAVD88, lidar): `PATH`, 20.01 at midspan, 19.07 in the towers, 10.12 at the
 * Wards Island end, 13.55 at the Manhattan pier.
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014, every return
 * within 14 m of the outline): tower tops, 56.55, 7.8 x 4.3 m; hoods; cabs' roofs,
 * 23.2, and plan; the path; the girders, 1.0 m over it to 2.05 under, 5.4 m over
 * the flanges; the fence's top, 2.3 over it; the work platforms; pier tops, 3.55;
 * the feet's flare, up to 6.7; fenders, 2.45 high; lamps, every 26.5 m, 6.35 over.
 * Scaled from photos against those: the head's lower edge 48.1, the counterweight
 * 44.8, the strut under the deck 12.9 to 16.2, the cabs' floor 19.55 and glazing.
 * Estimated: the legs' faces and the opening between them (1.8 m either side); ribs
 * at every 2.4 m, counted on one photo; the bank pier's place, hidden by trees in
 * the lidar; the abutment's face, under the deck.
 * Published (https://en.wikipedia.org/wiki/Wards_Island_Bridge): opened 18 May 1951;
 * designed by Othmar Ammann; 1,247 ft (380 m) long with the ramps; lift span 312 ft
 * (95 m; 95.8 m between bearings here). The girder is lettered "clearance 55 ft".
 *
 * Colour: first painted red, yellow and blue, and in 1986 sapphire blue and emerald
 * green (same source). Photos from 2007 to 2026 show weathered sea green and a
 * pale lavender grey, and that is what is drawn.
 *
 * OSM: outline way/859118861; towers way/1016498832 and way/1016498833 (buildings,
 * bridge:support); piers and fenders way/1016498829, 1016498834, 1016498835,
 * 1016498839. OSM's towers lie 0.7 m north-east of the lidar's; the lidar is kept.
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence:
 * - "Wards Island Bridge (49091).jpg" and "... (20240).jpg", Superraptor123, CC BY-SA
 *   4.0, August 2026: both towers, piers and abutment today; the deck between fences;
 * - "Wards Island Bridge 20070902-jag9889.jpg", Jag9889, CC BY-SA 4.0: from the river;
 * - "Wards Island Bridge 20111202-jag9889.jpg", Jag9889, CC BY-SA 4.0: the span up;
 * - "Wards Island Bridge NY1.jpg", Acroterion, CC BY-SA 4.0: the cab, bearings and
 *   work platform close up;
 * - "Wards Island Bridge (Northwest View).jpg" and "... (Southwest View).jpg", Jeff,
 *   CC BY 4.0, 2018: the Manhattan bank pier, the Wards Island pier, the lamps;
 * - "Wards Island Bridge from South East.jpg", Ronavni, CC BY-SA 4.0, 2024.
 * No look-only source was used.
 *
 * Night: no open photo shows it lit; its street lamps glow, nothing is floodlit.
 * Left out: signs, the clearance lettering, the gangways on the fenders, handrails.
 */
import { type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'
import { beam } from './nyc-manhattan-bridge'
import { bead, groundAt, piecewise, stations, strip, type GroundGrid } from './bridge-kit'
import { block, poly, solid } from './nyc-triborough-bridge'
import { footed, save, type Kit } from './nyc-roosevelt-island-bridge'

type P2 = [number, number]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
const nav = (h: number) => h + 1.63

/** The path's surface, [y, NAVD88]. */
const PATH: P2[] = [[-163.2, 10.12], [-154, 11.05], [-142, 12.27], [-130, 13.47], [-118, 14.6], [-106, 15.63], [-94, 16.54], [-82, 17.36], [-70, 18.09], [-58, 18.73], [-46, 19.23], [-34, 19.58],
  [-22, 19.84], [-10, 19.98], [0, 20.01], [10, 19.98], [22, 19.84], [34, 19.6], [46, 19.23], [58, 18.73], [70, 18.13], [82, 17.41], [94, 16.58], [106, 15.66], [118, 14.64], [130, 13.55], [133.7, 13.5]]
const path = piecewise(PATH.map(([y, z]) => [y, nav(z)]))
const BENDS = PATH.map(([y]) => y)
/** The map's terrain, NAVD88: under the Wards Island abutment, which stands across a slope, and along the Manhattan bank. */
const ABUTMENT: GroundGrid = { y0: -165, x0: -4.5, step: 1.5, z: [[2.8, 2.9, 3.3, 3.9, 4.4, 4.8, 5.0], [2.6, 2.7, 3.0, 3.6, 4.1, 4.5, 4.7], [2.5, 2.6, 2.8, 3.2, 3.5, 3.9, 4.2], [2.3, 2.4, 2.5, 2.7, 3.0, 3.2, 3.6], [2.2, 2.3, 2.4, 2.5, 2.7, 2.9, 3.2]] }
const bank = piecewise([[121, -1.63], [124, -0.5], [127, 2.4], [130, 2.8], [142, 3]])
const land = (x: number, y: number) => Math.max(0, nav(y < 0 ? groundAt(ABUTMENT, x, y) : bank(y)))

const C = 0.1                       // the deck's middle
const T0 = 47.9, T1 = 52.3          // a tower's river and landward faces, |y|
const WEB = 2.45, IN = 1.68         // girder webs and the path's edges, from the middle
const RIB = 2.4
const END: P2 = [-163.2, 133.7], TURN = 130.1

const between = (a: number, b: number, detail: boolean) => [a, ...BENDS.filter((y, i) => y > a + 1 && y < b - 1 && (detail || i % 2 === 0)), b]

/** A stretch of the deck: two plate girders with the path hung between them, and the fences on top. */
function deck(k: Kit, a: number, b: number, sides = [-1, 1]) {
  const ys = between(a, b, k.detail), q = (y: number, x: number, dz: number): V3 => [C + x, y, path(y) + dz]
  for (let i = 0; i + 1 < ys.length; i++) {
    const [u, v] = [ys[i], ys[i + 1]], f = (x0: number, z0: number, x1: number, z1: number): V3[] => [q(u, x0, z0), q(v, x0, z0), q(v, x1, z1), q(u, x1, z1)]
    poly(k.walk, f(-IN, 0, IN, 0), UP)
    poly(k.shade, f(-WEB, -0.45, WEB, -0.45), DOWN)
    for (const s of sides) {
      const o = s * WEB, e = s * 2.72
      poly(k.steel, f(o, 1, o, -2.05), [s, 0, 0])
      poly(k.shade, f(o - s * 0.05, -0.4, o - s * 0.05, -2.05), [-s, 0, 0])
      poly(k.steel, f(s * IN, 0, o, 1), [-s, 0, 1])
      poly(k.steel, f(s * 2.1, 1, e, 1), UP)
      poly(k.steel, f(s * 2.1, -2.05, e, -2.05), DOWN)
      for (const z of [0.9, -2.05]) poly(k.steel, f(e, z, e, z + 0.1), [s, 0, 0])
      if (k.detail) poly(k.steel, f(o, -1.93, e, -1.93), UP)
      // The mesh fence: its rails.
      for (const [z, w] of k.detail ? [[1.12, 0.1], [1.68, 0.08], [2.25, 0.12]] : [[2.18, 0.28]]) strip(k.second, q(u, s * 2.15, z), q(v, s * 2.15, z), w, [1, 0, 0])
    }
  }
  for (const s of sides) {
    for (const y of stations(a + 0.15, b - 0.15, k.detail ? 2.4 : 9.6)) strip(k.second, q(y, s * 2.15, 1), q(y, s * 2.15, 2.3), k.detail ? 0.1 : 0.22, [1, 0, 0])
    for (const y of stations(a + 0.05, b - 0.05, k.detail ? RIB : RIB * 3)) {
      if (k.detail) { poly(k.steel, [q(y, s * WEB, 0.9), q(y, s * 2.7, 0.9), q(y, s * 2.7, -1.93), q(y, s * WEB, -1.93)], [0, 1, 0]); poly(k.steel, [q(y, s * WEB, -0.4), q(y, s * 1.95, -0.4), q(y, s * WEB, -2)], [0, 1, 0]) }
      else poly(k.steel, [q(y, s * WEB, 0.9), q(y, s * 2.7, 0.9), q(y, s * 2.7, -1.93), q(y, s * WEB, -1.93)], [0, 1, 0])
    }
  }
  if (k.detail) for (const y of stations(a + 0.3, b - 0.3, RIB * 2)) {
    // Floor beams under the path.
    for (const e of [-0.12, 0.12]) poly(k.shade, [q(y + e, -WEB, -0.45), q(y + e, WEB, -0.45), q(y + e, WEB, -0.95), q(y + e, -WEB, -0.95)], [0, e, 0])
  }
  for (const y of [a, b]) poly(k.shade, [q(y, -WEB, -0.02), q(y, WEB, -0.02), q(y, WEB, -0.95), q(y, -WEB, -0.95)], [0, y === a ? -1 : 1, 0])
}

/** One tower, s = -1 on the Wards Island side, 1 towards Manhattan. `Y` measures away from midspan. */
function tower(k: Kit, s: number) {
  const det = k.detail, p = (x: number, Y: number, z: number): V3 => [C + x, s * Y, nav(z)]
  const ring = (x0: number, x1: number, a: number, b: number, z: number): V3[] => [p(x0, a, z), p(x1, a, z), p(x1, b, z), p(x0, b, z)]
  const TOP = 56.55, FLARE = 6.7, FOOT = 3.55, out = (d: number): V3 => [0, s * d, 0]
  for (const e of [-1, 1]) {
    // A leg: the grey box that faces the river and the road, and the green fin down its flank.
    solid(k.second, ring(e * 1.85, e * 3.05, T0, T1, FLARE), ring(e * 1.85, e * 3.05, T0 + 0.05, T1 - 0.05, TOP), [false, true])
    solid(k.second, ring(e * 1.75, e * 3.35, T0 - 0.55, T1 + 0.55, FOOT), ring(e * 1.8, e * 3.12, T0 - 0.15, T1 + 0.15, FLARE), [false, true])
    solid(k.steel, ring(e * 3, e * 3.9, 48.85, 51.35, FLARE), ring(e * 3, e * 3.85, 48.9, 51.3, TOP), [false, true])
    solid(k.steel, ring(e * 3, e * 4.75, 48.5, 51.7, FOOT), ring(e * 3, e * 4, 48.8, 51.4, FLARE), [false, true])
    // The hoods over the sheaves on the river face, and the ropes from them to the span.
    const n = det ? 5 : 2, prof: P2[] = [[T0, 52.2], [46.95, 52.2], ...Array.from({ length: n + 1 }, (_, i): P2 => { const t = (Math.PI / 2) * (i / n); return [T0 - 0.95 * Math.cos(t), 53.9 + 1.6 * Math.sin(t)] })]
    const [x0, x1] = [e * 1.15, e * 3]
    for (const x of [x0, x1]) poly(k.steel, prof.map(([Y, z]) => p(x, Y, z)), [x === x1 ? e : -e, 0, 0])
    for (let i = 0; i + 1 < prof.length; i++) poly(k.steel, [p(x0, ...prof[i]), p(x1, ...prof[i]), p(x1, ...prof[i + 1]), p(x0, ...prof[i + 1])], i === 0 ? DOWN : [0, -s, (i - 1) * 0.5])
    for (const x of det ? [2.1, 2.35, 2.6, 2.85] : [2.45]) strip(k.shade, p(e * x, 47.5, 20.1), p(e * x, 47.5, 52.3), det ? 0.09 : 0.3, [0, 1, 0])
    // The bearings either side of the strut that the spans rest on.
    for (const Y of [47.6, 52.6]) solid(k.steel, ring(e * 2.1, e * 2.85, Y - 0.35, Y + 0.35, 15.3), ring(e * 2.1, e * 2.85, Y - 0.35, Y + 0.35, 17.05), [true, true])
    if (det) {
      poly(k.shade, [p(e * 3.9, 49.8, 53.4), p(e * 3.9, 50.4, 53.4), p(e * 3.88, 50.4, 54.6), p(e * 3.88, 49.8, 54.6)], [e, 0, 0])
      // Guide rails inside the legs, for the counterweight.
      poly(k.shade, [p(e * 1.8, 49.7, 20.5), p(e * 1.8, 50.6, 20.5), p(e * 1.8, 50.6, 48.1), p(e * 1.8, 49.7, 48.1)], [-e, 0, 0])
    }
    poly(k.steel, [p(e * 1.84, T0, 19.1), p(e * 1.84, T1, 19.1), p(e * 1.84, T1, 20.2), p(e * 1.84, T0, 20.2)], [-e, 0, 0])
  }
  // The plated head between the legs, its ribs and louvres, and the counterweight under it.
  solid(k.second, ring(-1.86, 1.86, T0 + 0.15, T1 - 0.15, 48.1), ring(-1.86, 1.86, T0 + 0.15, T1 - 0.15, TOP), [true, true])
  for (const [Y, d] of [[T0 + 0.1, -1], [T1 - 0.1, 1]]) {
    if (det) for (const x of [-1.1, -0.4, 0.4, 1.1]) solid(k.second, ring(x - 0.05, x + 0.05, Y, Y + d * 0.14, 48.1), ring(x - 0.05, x + 0.05, Y, Y + d * 0.14, TOP), [true, true])
    poly(k.shade, [p(-0.27, Y, 53.4), p(0.27, Y, 53.4), p(0.27, Y, 54.7), p(-0.27, Y, 54.7)], out(d))
  }
  solid(k.second, ring(-1.7, 1.7, 48.8, 51.6, 44.8), ring(-1.7, 1.7, 48.8, 51.6, 48.1), [true, false])
  if (det) for (const z of [45.9, 47]) for (const [Y, d] of [[48.76, -1], [51.64, 1]]) strip(k.shade, p(-1.7, Y, z), p(1.7, Y, z), 0.1, out(d))
  // The strut under the deck, and the path through the tower.
  solid(k.second, ring(-1.86, 1.86, T0 + 0.3, T1 - 0.3, 12.9), ring(-1.86, 1.86, T0 + 0.3, T1 - 0.3, 16.2), [true, true])
  const w = (x: number, Y: number, dz: number): V3 => [C + x, s * Y, path(s * Y) + dz]
  poly(k.walk, [w(-1.84, T0, 0), w(1.84, T0, 0), w(1.84, T1, 0), w(-1.84, T1, 0)], UP)
  poly(k.shade, [w(-1.84, T0, -0.5), w(1.84, T0, -0.5), w(1.84, T1, -0.5), w(-1.84, T1, -0.5)], DOWN)
  // The operator's cab: a drum round the south fin, solid below and glazed above.
  const m = det ? 14 : 8, hy = 3.05, cy = 50.25
  const drum = (g: number, z: number): V3[] => [p(-2.95, cy + hy + g, z), ...Array.from({ length: m + 1 }, (_, i) => { const t = Math.PI / 2 + (Math.PI * i) / m; return p(-3.75 + (2.5 + g) * Math.cos(t), cy + (hy + g) * Math.sin(t), z) }), p(-2.95, cy - hy - g, z)]
  solid(k.steel, drum(0, 19.55), drum(0, 20.95), [true, false])
  solid(k.window, drum(-0.04, 20.95), drum(-0.04, 22.7), [false, false])
  solid(k.steel, drum(0, 22.7), drum(0, 23.1), [false, false]); solid(k.steel, drum(0.12, 23.05), drum(0.12, 23.25), [true, true])
  const rim = drum(0.01, 0), at = (v: V3, z: number): V3 => [v[0], v[1], nav(z)]
  for (const i of det ? rim.map((_, j) => j).filter((j) => j % 2 === 0 || j === rim.length - 1) : [0, rim.length - 1]) {
    const c = rim[i], n: V3 = [c[0] - (C - 3.75), c[1] - s * cy, 0], t: V3 = i === 0 || i === rim.length - 1 ? [0, 1, 0] : n
    strip(k.steel, at(c, 20.95), at(c, 22.7), i === 0 || i === rim.length - 1 ? 0.7 : 0.18, t)
  }
  if (det) {
    // The work platform hung round the river face under the span.
    const [a, b, hx] = [45.9, 47.6, 4.2]
    solid(k.shade, ring(-hx, hx, a, b, 15.55), ring(-hx, hx, a, b, 15.8), [true, true])
    for (const z of [16.3, 16.8]) { strip(k.second, p(-hx, a, z), p(hx, a, z), 0.09, [0, 1, 0]); for (const e of [-1, 1]) strip(k.second, p(e * hx, a, z), p(e * hx, b, z), 0.09, [1, 0, 0]) }
    for (const x of stations(-hx, hx, 1.4)) strip(k.second, p(x, a, 15.8), p(x, a, 16.8), 0.09, [0, 1, 0])
    for (const e of [-1, 1]) beam(k.second, p(e * 2.6, a + 0.1, 15.6), p(e * 2.6, T0, 13), 0.18, 0.18, [1, 0, 0])
  }
  // The pier, cut at its corners.
  const pier = (g: number): P2[] => { const [x, a, b, c] = [5.6 + g, 46.3 - g, 53.9 + g, 1.4], r: P2[] = [[-x + c, a], [x - c, a], [x, a + c], [x, b - c], [x - c, b], [-x + c, b], [-x, b - c], [-x, a + c]]; return r.map(([u, v]) => [C + u, s * v]) }
  footed(k.stone, pier(0.3), () => 0, nav(1.4)); footed(k.stone, pier(0), () => nav(1.3), nav(FOOT))
}

/** A timber fender beside a pier, x running outward. Its face shows the piles in the detail model. */
function fender(k: Kit, ring: P2[], top = 2.45) {
  footed(k.shade, ring, () => 0, nav(top))
  if (!k.detail) return
  const c = ring.reduce((a, q) => [a[0] + q[0] / ring.length, a[1] + q[1] / ring.length], [0, 0])
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = (q: P2): P2 => { const [x, y] = [q[0] - c[0], q[1] - c[1]], d = Math.hypot(x, y); return [q[0] + (x / d) * 0.12, q[1] + (y / d) * 0.12] }
    const [u, v] = [g(a), g(b)]
    for (const t of stations(0.5 / l, 1 - 0.5 / l, 1.3 / l)) { const x = u[0] + (v[0] - u[0]) * t, y = u[1] + (v[1] - u[1]) * t; block(k.shade, x, y, 0, nav(top + 0.25), 0.2, 0.2) }
  })
}

/** A concrete pier on land or in the shallows: two columns, and the beam between them near the top. */
function bankPier(k: Kit, y: number, foot: (x: number, y: number) => number, base: number, hy: number) {
  const top = path(y) - 2.05
  if (base) footed(k.stone, [[-3.6, y - hy - 0.4], [3.9, y - hy - 0.4], [3.9, y + hy + 0.4], [-3.6, y + hy + 0.4]], foot, base)
  for (const e of [-1, 1]) {
    const r = ([[e * 1.45, y - hy], [e * 3.05, y - hy], [e * 3.05, y + hy], [e * 1.45, y + hy]] as P2[]).map(([x, v]) => [C + x, v] as P2)
    footed(k.stone, r, base ? () => base - 0.1 : foot, top)
  }
  block(k.stone, C, y, top - 2.4, top - 0.35, 1.5, hy * 0.6, 1.5, hy * 0.6, [1, 0], { bottom: true })
}

function make(k: Kit) {
  for (const [a, b] of [[END[0], -T1], [-T0, T0], [T1, TURN]]) deck(k, a, b)
  // Past the last pier the south side is open: there the path turns off onto the ramps, which are the map's.
  deck(k, TURN, END[1], [1])
  const q = (x: number, dz: number): V3 => [C + x, END[1], path(END[1]) + dz]
  poly(k.steel, [q(-WEB, 1), q(WEB, 1), q(WEB, -2.05), q(-WEB, -2.05)].map(([x, y, z]) => [x, y + 0.04, z] as V3), [0, 1, 0])
  poly(k.walk, [[C - WEB, TURN, path(TURN)], [C - IN, TURN, path(TURN)], [C - IN, END[1], path(END[1])], [C - WEB, END[1], path(END[1])]], UP)
  for (const [z, w] of k.detail ? [[1.12, 0.1], [1.68, 0.08], [2.25, 0.12]] : [[2.18, 0.28]]) strip(k.second, q(-2.15, z), q(2.15, z), w, [0, 1, 0])
  for (const x of [-2.15, 0, 2.15]) strip(k.second, q(x, 1), q(x, 2.3), k.detail ? 0.1 : 0.22, [0, 1, 0])
  for (const s of [-1, 1]) tower(k, s)
  // The fenders up and down the river; what is left of the south one at Manhattan is OSM's.
  fender(k, [[5.6, -53.4], [8, -53], [17.8, -49.9], [17.2, -46.2], [5.6, -45.8]].reverse() as P2[])
  fender(k, [[-5.4, -45.8], [-14.8, -45.9], [-15.4, -49.9], [-13.6, -50.4], [-5.4, -53.4]].reverse() as P2[])
  fender(k, [[5.6, 46.8], [16.6, 47.4], [17.4, 49.7], [16.2, 51.2], [5.6, 53.4]])
  fender(k, [[-5.6, 53.4], [-15.4, 50.5], [-14.9, 46.8], [-5.6, 46.8]])
  bankPier(k, -129.7, () => 0, nav(1.5), 1.35)
  bankPier(k, 130.2, land, 0, 0.95)
  // The Wards Island abutment: a wall between two buttresses that rise to the girders' tops.
  const [y0, y1] = [END[0] - 0.02, -161.2]
  footed(k.stone, [[C - 2.7, y0], [C + 2.7, y0], [C + 2.7, y1 - 0.5], [C - 2.7, y1 - 0.5]], land, path(y1) - 2.05)
  for (const e of [-1, 1]) {
    footed(k.stone, ([[2.7, y0], [3.4, y0], [3.4, y1 + 0.3], [2.7, y1 + 0.3]] as P2[]).map(([x, y]) => [C + e * x, y] as P2), land, path(y0) + 1.15)
    footed(k.stone, ([[1.7, y1 - 0.6], [2.7, y1 - 0.6], [2.7, y1 + 0.3], [1.7, y1 + 0.3]] as P2[]).map(([x, y]) => [C + e * x, y] as P2), land, path(y1) - 2.05)
  }
  // Street lamps on the north girder, their arms over the path.
  for (const y of [-161.8, -132, -104.2, -79.4, -54.3, -26.8, -0.2, 26.8, 54.3, 79.6, 104.1, 131]) {
    const z = path(y), x = C + 2.35
    if (k.detail) {
      beam(k.second, [x, y, z + 1], [x, y, z + 5.4], 0.18, 0.18, [1, 0, 0])
      beam(k.second, [x, y, z + 5.35], [C + 1.5, y, z + 6.15], 0.13, 0.13, [0, 1, 0]); beam(k.second, [C + 1.5, y, z + 6.1], [C + 0.2, y, z + 6.3], 0.13, 0.13, [0, 1, 0])
    }
    bead(k.lamp, [C + 0.3, y, z + 6.2], k.detail ? 0.28 : 0.4, !k.detail)
    if (!k.detail) strip(k.second, [x, y, z + 1], [C + 0.4, y, z + 6.2], 0.22, [0, 1, 0])
  }
}

if (import.meta.main) await save('nyc-wards-island-bridge', 'Wards Island Bridge',
  { steel: finish('wards-island-green', 0x9bc0b3), second: finish('tower-grey', 0xc3c7cd), shade: finish('timber-shade', 0x606a66), stone: finish('pier-concrete', 0xcdc0aa), lamp: FLOODLIGHT }, make, {
    frame: 'Y up, -Z north, +X east, metres; origin midway between the lift towers, on the water', bearing: 301.03, elevation: 0, datum: 'z = NAVD88 + 1.63', pathMidspan: path(0),
  })
