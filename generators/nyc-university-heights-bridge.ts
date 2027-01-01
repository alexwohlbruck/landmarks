/**
 * University Heights Bridge (1895 as the Harlem Ship Canal Bridge, moved here in 1908;
 * William H. Burr, Alfred P. Boller, George W. Birdsall; rebuilt 1989-92) - procedural,
 * CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-university-heights-bridge.ts
 *
 * The whole of its OSM outline as one placement: the swing span, its pivot pier and the
 * long fender with its raised timber walk, both rest piers with a stone gatehouse each,
 * the four curved pile walks, the fixed truss span to the Bronx abutment, the two to
 * the Manhattan one and the walled ramp behind it down to Ninth Avenue. It uses helpers
 * of nyc-spuyten-duyvil-bridge.ts and nyc-madison-avenue-bridge.ts, so merge those first.
 *
 * The span is drawn CLOSED to the river: 33 CFR 117.789(b)(1) has the 207 Street bridge
 * open on signal with four hours' notice and not at rush hours
 * (https://www.law.cornell.edu/cfr/text/33/117.789), and it opened 114 times in 2000 to
 * 2014, about 8 a year (Wikipedia). Closed in the lidar and in every photo but HAER's.
 *
 * What makes it itself: a pale mint truss whose top chord sweeps up in a hollow curve to
 * a square tower with four spiky finials; dark green decks and railings; four cast-iron
 * waiting shelters on slim arched columns along the one footway, on the south side; two
 * stone gatehouses under red tile pyramids, set diagonally, the footway passing through
 * the one on the Manhattan bank; latticed deck trusses under the approaches.
 *
 * Frame: x across (+x south-west, the footway's side), y along it towards the Bronx, z
 * up, metres; origin over the pivot, on the water. Bearing 119.2, the line of both top
 * chords in the lidar, in the map's own mercator frame.
 *
 * Heights: z = NAVD88 + 0.88 (`nav`), the river as the map lays it. The map owns the
 * road, the model the footway's surface. Roadway built to (NAVD88, lidar): `road`, 9.93
 * at midspan, 9.92 at the outline's Bronx end, 8.52 at the Manhattan abutment, 5.88 at
 * the foot of the ramp. Feet on land run down to the map's terrain (`bank`).
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014): the trusses, 7.8
 * either side; the top chord at every node, 16.2 to 23.85; the platform, 16.2, and the
 * cabin's roof, 19.3; finials to 25.7; shelters' and gatehouses' plans, eaves and tips;
 * the footway; the gates' platforms and masts; the fender, 2.3, its raised walk, 7.2;
 * pile walks, 3.4. From the aerial (USGS NAIP): the fender's plan and cribs.
 * Published (https://en.wikipedia.org/wiki/University_Heights_Bridge): swing span 264 to
 * 270 ft; approach spans 100 ft each, the westernmost added in 1908; turning drum about
 * 50 ft across; footway 8 ft; each shelter on six cast-iron columns. Scaled from photos:
 * members, deck trusses, the drum, windows. Estimated: the place of the bent between the
 * two Manhattan spans, from the 100 ft.
 *
 * OSM: outline way/393646027; piers way/1016657432 to 1016657434.
 *
 * Night: no open photo shows it after dark, so only the cabin's and gatehouses' windows
 * light up; nothing is floodlit.
 *
 * Left out: the scrollwork inside the shelters' arches and the railings' wheels (too
 * fine; the railings are posts, rails and a mid band), the gates' stripes, signs, the
 * Metro-North station beside the Bronx approach. Doubts: the trusses read white in 2014
 * and mint in 2024; the colour is the later one, pulled light.
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence, seen from the title's own page:
 * - "2014 University Heights Bridge from north.jpg", Beyond My Ken, CC BY-SA 4.0: the
 *   north flank, a gatehouse, a pile walk;
 * - "2014 University Heights Bridge from West 206th Street in Manhattan.jpg", Beyond My
 *   Ken, CC BY-SA 4.0: the south flank, the raised timber walk;
 * - "University Heights Bridge 20060916-jag9889.jpg", Jag9889, CC BY-SA 4.0: from the
 *   river, the approaches;
 * - "2014 University Heights Bridge sidewalk shelters 1.jpg", "... 2.jpg", "... 3.jpg",
 *   Beyond My Ken, CC BY-SA 4.0: shelters, the gatehouse, railings;
 * - "Pivot pier of University Heights Bridge viewed from boat passing under bridge
 *   (2020).jpg", Felton Davis, CC BY 2.0: the drum, the undersides;
 * - "University Heights Bridge Looking from Manhattan.jpg", Ronavni, CC BY-SA 4.0: the
 *   portal, the colour in 2024;
 * - HAER NY-199 (Peter Neumann, 1988, public domain), sheets 6 and 17: rest pier,
 *   gatehouse and shelter.
 * No look-only source was used.
 */
import { type V3 } from './mesh'
import { finish } from './palette'
import { beam } from './nyc-manhattan-bridge'
import { bead, piecewise, stations, strip } from './bridge-kit'
import { block, poly, solid } from './nyc-triborough-bridge'
import { member, save, type Kit } from './nyc-roosevelt-island-bridge'
import { crossBeams, dolphin, drum, floor, footway, hip, panes, rail, rib, straightWay, UP, type P2 } from './nyc-madison-avenue-bridge'
import { EAST, fender, lattice, mix, NORTH, slab } from './nyc-spuyten-duyvil-bridge'

// ---- Measured --------------------------------------------------------------------------------------------------

const NAV = 0.88, nav = (h: number) => h + NAV
const road = piecewise(([[-150, 5.88], [-131.4, 6.81], [-112.8, 7.7], [-94.3, 8.52], [-76.5, 9.15], [-58.6, 9.67], [-40.7, 9.88], [0, 9.93], [40, 9.93], [56, 9.94], [73, 9.92]] as P2[]).map(([y, z]) => [y, nav(z)]))
const way = straightWay(road)
/** The top chord from the middle out: y, height of the chord's top. */
const NODES: P2[] = ([[3.3, 23.85], [10.05, 20.75], [16.2, 18.95], [22.3, 18.2], [28.3, 17.65], [34, 16.25]] as P2[]).map(([y, z]) => [y, nav(z)])
const X = 7.78, FOOT = 38.9, LOW = nav(8.55), END = 40.2
/** The deck's edges, north and south, and the footway's inner line. */
const N = -8.35, S = 9.95, WALK = 8.2
const REST = 42.35, EAST_END = 72.2, BENT = -72.4, ABUT = -94.2, OUT = -149.9
/** The map's terrain beside both landings, NAVD88 (Mapterhorn). */
const bank = piecewise(([[-150, 2.8], [-140, 2.65], [-124, 2.5], [-100, 2.25], [-92, 2.1], [-76, 1.9], [-68, 1.6], [-62, -0.88], [58, -0.88], [61, -0.6], [64, 1.2], [68, 2.4], [73, 2.9]] as P2[]).map(([y, z]) => [y, Math.max(0, nav(z))]))

// ---- The swing span ------------------------------------------------------------------------------------------------

function span(k: Kit) {
  const up = k.detail ? UP : NORTH, c = 0.6
  for (const x of [-X, X]) {
    const t = (i: number, s: number): V3 => [x, s * NODES[i][0], NODES[i][1] - c / 2], b = (y: number): V3 => [x, y, LOW], g = (p: V3, q: V3, w: number) => member(k, k.steel, p, q, w, EAST, 0.42)
    beam(k.steel, t(0, -1), t(0, 1), 0.6, c, EAST)
    slab(k.second, x - 0.32, x + 0.32, -FOOT, FOOT, LOW - 0.35, LOW + 0.3)
    // The tower: crossed above and below a deep strut.
    member(k, k.steel, [x, -3.3, nav(16.1)], [x, 3.3, nav(16.1)], 0.7, EAST, 0.4)
    for (const s of [-1, 1]) { g([x, -s * 3.3, nav(23.4)], [x, s * 3.3, nav(16.4)], 0.42); g([x, -s * 3.3, nav(15.8)], [x, s * 3.3, LOW], 0.42) }
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) beam(k.steel, t(i, s), t(i + 1, s), 0.6, c, EAST)
      NODES.forEach(([y], i) => g(t(i, s), b(s * y), i ? 0.44 : 0.6))
      // From the first node out a strut falls back to the tower's foot; from there on they fall outward.
      g(t(1, s), b(s * 3.3), 0.5)
      for (let i = 1; i < 5; i++) g(t(i, s), b(s * NODES[i + 1][0]), 0.5)
      beam(k.steel, t(5, s), b(s * FOOT), 0.72, 0.6, EAST)
      if (k.detail) for (let i = 0; i < 6; i++) {
        // Broad gusset plates at the nodes, green ones at the foot of each post.
        const e = Math.sign(x), [y, z] = NODES[i], q = (p: typeof k.steel, y0: number, z0: number, a: number, h: number, w: number) => poly(p, [[x + e * w, y0 - a, z0], [x + e * w, y0 + a, z0], [x + e * w, y0 + a * 0.45, z0 + h], [x + e * w, y0 - a * 0.45, z0 + h]], [e, 0, 0])
        q(k.steel, s * y, z - 0.35, 0.85, -1.15, 0.32); q(k.second, s * y, LOW + 0.2, 0.95, 1.5, 0.34)
      }
      // The finial.
      const f: V3 = [x, s * 3.3, NODES[0][1]], n = k.detail ? 6 : 4
      drum(k.steel, 0.34, 0.12, f[2] - 0.05, f[2] + 1.35, n, [false, true], f[0], f[1])
      for (const [h, r] of k.detail ? [[0.5, 0.42], [1.2, 0.32]] : [[1, 0.36]]) for (const n2 of [EAST, NORTH]) { const d: V3 = [n2[1] * r, n2[0] * r, 0]; for (const j of [-1, 1]) strip(k.steel, [f[0], f[1], f[2] + h - 0.2], [f[0] + j * d[0], f[1] + j * d[1], f[2] + h + 0.3], 0.16, n2) }
      drum(k.steel, 0.12, 0.02, f[2] + 1.3, f[2] + 2, n, [false, false], f[0], f[1])
    }
  }
  for (const s of [-1, 1]) NODES.forEach(([Y, z], i) => {
    const y = s * Y, zt = z - 0.35, low = nav([16.1, 15.1, 15.05, 15.05, 15.05, 14.95][i]), n = k.detail ? [5, 6, 6, 7, 7, 9][i] : 3
    member(k, k.steel, [-X, y, zt], [X, y, zt], 0.45, up, 0.42); member(k, k.steel, [-X, y, low], [X, y, low], 0.4, up, 0.34)
    lattice(k.steel, [-X, y, zt - 0.2], [X, y, zt - 0.2], [-X, y, low + 0.15], [X, y, low + 0.15], n, k.detail ? 0.2 : 0.3, NORTH, k.detail || i === 5)
    // Knees at the trusses, long ones at the portals.
    for (const e of [-1, 1]) member(k, k.steel, [e * X, y, low - 1.7], [e * (X - (i === 5 ? 1.7 : 1.3)), y, low], 0.28, NORTH, 0.24)
    if (i === 5) return
    const [Y2, z2] = NODES[i + 1]
    for (const e of [-1, 1]) if (k.detail || (i + (e > 0 ? 1 : 0)) % 2) member(k, k.steel, [e * X, y, zt], [-e * X, s * Y2, z2 - 0.35], 0.28, UP, 0.22)
  })
  for (const e of [-1, 1]) member(k, k.steel, [e * X, -3.3, NODES[0][1] - 0.35], [-e * X, 3.3, NODES[0][1] - 0.35], 0.28, UP, 0.22)
  // The deck: slab and stringers between the trusses, brackets out to the footway, barriers along the road.
  const ys = stations(-END, END, k.detail ? 6.7 : 16)
  floor(k, way, ys, -X, X, k.detail ? [-5, -2.5, 0, 2.5, 5] : [], 1.2)
  for (const x of [-7.35, 7.35]) { const e = Math.sign(x); rib(k.stone, way, ys, [x - e * 0.15, -0.2], [x - e * 0.15, 0.72], [-e, 0]); rib(k.stone, way, ys, [x - e * 0.15, 0.72], [x + e * 0.1, 0.72], [0, 1]); rib(k.stone, way, ys, [x + e * 0.1, 0.72], [x + e * 0.1, -0.55], [e, 0]) }
  footway(k, way, ys, WALK, S, -0.13, k.second, 0.62)
  railing(k, -END, END, S - 0.08, true)
  crossBeams(k.shade, way, [-FOOT + 0.3, ...NODES.map(([y]) => -y).reverse(), ...NODES.map(([y]) => y), FOOT - 0.3], -X, X, -0.85, -1.7, 0.35)
  for (const s of [-1, 1]) for (const [y] of NODES) poly(k.second, [way.q(s * y, X, -0.6), way.q(s * y, S - 0.1, -0.6), way.q(s * y, S - 0.1, -0.85), way.q(s * y, X, -1.7)], NORTH)
  // The operator's cabin on its platform in the tower.
  slab(k.steel, -X, X, -3.6, 3.6, nav(15.95), nav(16.2))
  slab(k.steel, -2.4, 2.4, -1.95, 1.95, nav(16.2), nav(19.1), [false, false]); slab(k.steel, -2.7, 2.7, -2.25, 2.25, nav(19.1), nav(19.35))
  for (const e of [-1, 1]) {
    for (const [a, b] of k.detail ? [[-2, -0.8], [-0.6, 0.6], [0.8, 2]] : [[-1.9, 1.9]]) poly(k.window, [[a, e * 1.99, nav(17.4)], [b, e * 1.99, nav(17.4)], [b, e * 1.99, nav(18.7)], [a, e * 1.99, nav(18.7)]], [0, e, 0])
    poly(k.window, [[e * 2.44, -1.4, nav(17.4)], [e * 2.44, 1.4, nav(17.4)], [e * 2.44, 1.4, nav(18.7)], [e * 2.44, -1.4, nav(18.7)]], [e, 0, 0])
    if (k.detail) { for (const h of [0.55, 1.05]) strip(k.steel, [-X, e * 3.55, nav(16.2) + h], [X, e * 3.55, nav(16.2) + h], 0.1, NORTH); for (const x of stations(-X, X, 2.2)) strip(k.steel, [x, e * 3.55, nav(16.2)], [x, e * 3.55, nav(17.25)], 0.1, NORTH) }
  }
}

/** The green railing: panelled posts, a round top rail and a broad band half way; over the river a screen's posts bend in above it. */
function railing(k: Kit, y0: number, y1: number, x: number, screen = false) {
  const base = x > 0 ? -0.13 : 0.15, z = (y: number, d: number) => road(y) + base + d, ys = stations(y0, y1, k.detail ? 8 : 18), run = (a: number, b: number) => rib(k.second, way, ys, [x, base + a], [x, base + b], [Math.sign(x), 0])
  if (!k.detail) { run(0.45, 1.15); for (const y of stations(y0, y1, 8)) strip(k.second, [x, y, z(y, 0)], [x, y, z(y, screen ? 2.5 : 1.2)], 0.24, EAST); return }
  run(1.02, 1.16); run(0.42, 0.62); run(0.1, 0.2)
  for (const y of stations(y0, y1, 2.1)) beam(k.second, [x, y, z(y, -0.1)], [x, y, z(y, 1.28)], 0.2, 0.2)
  for (const y of stations(y0, y1, 0.7)) strip(k.second, [x, y, z(y, 0.6)], [x, y, z(y, 1.05)], 0.09, EAST)
  if (!screen) return
  for (const y of stations(y0, y1, 2.1)) { strip(k.steel, [x, y, z(y, 1.2)], [x, y, z(y, 1.95)], 0.1, EAST); strip(k.steel, [x, y, z(y, 1.95)], [x - 0.5, y, z(y, 2.65)], 0.1, [1, 0, 0.7]) }
  strip(k.steel, [x - 0.5, y0, z(y0, 2.62)], [x - 0.5, y1, z(y1, 2.62)], 0.12, [1, 0, 0.7])
}

// ---- Piers and fenders ------------------------------------------------------------------------------------------------

function piers(k: Kit) {
  const n = k.detail ? 32 : 16
  drum(k.stone, 7.7, 7.5, 0, nav(3), n, [false, true])
  drum(k.shade, 6.6, 6.6, nav(3), nav(6.2), n, [false, false]); drum(k.shade, 6.95, 6.95, nav(5.7), nav(6.2), n, [true, true])
  if (k.detail) { for (let i = 0; i < 32; i++) { const a = (i * Math.PI) / 16; strip(k.steel, [6.66 * Math.cos(a), 6.66 * Math.sin(a), nav(3.5)], [6.66 * Math.cos(a), 6.66 * Math.sin(a), nav(5.7)], 0.14, [Math.cos(a), Math.sin(a), 0]) } drum(k.shade, 7, 7, nav(3), nav(3.4), n, [false, true]) }
  for (const x of [-X, X]) block(k.shade, x * 0.86, 0, nav(6.2), LOW, 0.9, 6.4, 0.9, 6.4, [1, 0], { bottom: true, top: false })
  for (const y of [-5, 0, 5]) block(k.shade, 0, y, nav(6.2), LOW - 0.1, 7, 0.5, 7, 0.5, [1, 0], { bottom: true, top: false })
  for (const s of [-1, 1]) {
    // A rest pier, longer on the side its gatehouse stands.
    const y = s * REST, [x0, x1] = s < 0 ? [-9.2, 11.1] : [-11.4, 12.2]
    block(k.stone, (x0 + x1) / 2, y, 0, nav(5.7), (x1 - x0) / 2 + 0.15, 2.3, (x1 - x0) / 2, 2.05, [1, 0], { top: false })
    block(k.stone, (x0 + x1) / 2, y, nav(5.7), nav(6.15), (x1 - x0) / 2 + 0.25, 2.3, (x1 - x0) / 2 + 0.25, 2.3, [1, 0], { bottom: true })
    for (const x of [-X, -2.6, 2.6, X]) block(k.shade, x, y - s * 1.1, nav(6.15), road(y) - 0.85, 0.35, 0.5, 0.35, 0.5, [1, 0], { top: false })
    gatehouse(k, s < 0 ? 9.05 : -9.55, y, s < 0)
  }
  const wood: Kit = { ...k, shade: k.stone }
  fender(wood, k.stone, [[-49.6, 5.7], [-39.5, -8.3], [33.8, -17], [47.3, -6.6], [40.8, 3], [-41, 12.7]], 1, nav(2.3), { rails: k.detail })
  // Cribs inside it, and the raised walk on its trestles along the middle.
  const mid = (x: number) => -0.125 * x
  for (const x of stations(-37, 37, k.detail ? 3.1 : 9.2)) if (Math.abs(x) > 8.5) beam(k.stone, [x, mid(x) - 9.6, nav(1.95)], [x, mid(x) + 9.6, nav(1.95)], 0.42, 0.36, UP)
  for (const s of [-1, 1]) {
    const [a, b] = [s * 11.5, s * 39], at = (x: number, o: number, z: number): V3 => [x, mid(x) + o, z]
    solid(k.stone, [at(a, -0.75, nav(6.85)), at(a, 0.75, nav(6.85)), at(a, 0.75, nav(7.15)), at(a, -0.75, nav(7.15))], [at(b, -0.75, nav(6.85)), at(b, 0.75, nav(6.85)), at(b, 0.75, nav(7.15)), at(b, -0.75, nav(7.15))])
    const xs = stations(a, b, k.detail ? 5.5 : 9.2)
    xs.forEach((x, i) => {
      for (const o of [-1, 1]) { beam(k.stone, at(x, o * 1.7, nav(1.9)), at(x, o * 0.7, nav(6.9)), 0.3, 0.3); if (k.detail && i + 1 < xs.length) for (const [z0, z1] of [[2.4, 6.6], [6.6, 2.4]]) strip(k.stone, at(x, o * 1.15, nav(z0)), at(xs[i + 1], o * 1.15, nav(z1)), 0.22, NORTH) }
      beam(k.stone, at(x, -1.4, nav(4.4)), at(x, 1.4, nav(4.4)), 0.25, 0.25)
    })
    if (k.detail) for (const o of [-0.7, 0.7]) { for (const h of [0.5, 1]) strip(k.stone, at(a, o, nav(7.15) + h), at(b, o, nav(7.15) + h), 0.12, NORTH); for (const x of stations(a, b, 2.75)) strip(k.stone, at(x, o, nav(7.15)), at(x, o, nav(8.2)), 0.14, NORTH) }
  }
  // The four curved walks on piles that guide boats into the draws.
  for (const line of [[[-10.6, -38.3], [-18.7, -37.6], [-28.6, -41.6]], [[12, -40.8], [19.5, -41.8], [26.8, -48.2]], [[-12.2, 40.3], [-21.8, 41.3], [-30.6, 47.2]], [[13, 37.4], [16.5, 37.8], [25, 41.3]]] as P2[][]) {
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, b] = [line[i], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: V3 = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l, 0]
      beam(k.stone, [...a, nav(3.25)], [...b, nav(3.25)], 1.5, 0.3, UP)
      for (const t of stations(0, 1, 4 / l)) if (i || t) dolphin({ ...k, shade: k.stone }, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.75, nav(3.12))
      if (k.detail) for (const h of [0.55, 1.05]) strip(k.stone, [a[0] + n[0] * 0.7, a[1] + n[1] * 0.7, nav(3.4) + h], [b[0] + n[0] * 0.7, b[1] + n[1] * 0.7, nav(3.4) + h], 0.12, n)
      if (k.detail) for (const t of stations(0, 1, 2 / l)) strip(k.stone, [a[0] + (b[0] - a[0]) * t + n[0] * 0.7, a[1] + (b[1] - a[1]) * t + n[1] * 0.7, nav(3.4)], [a[0] + (b[0] - a[0]) * t + n[0] * 0.7, a[1] + (b[1] - a[1]) * t + n[1] * 0.7, nav(4.45)], 0.14, n)
    }
  }
}

/** A gatehouse: rock-faced walls on the pier, a moulded cornice, a red tile pyramid with a copper cap. The footway goes through the one in the south. */
function gatehouse(k: Kit, x: number, y: number, open: boolean) {
  const deck = road(y) - 0.13, r = 1.72, eaves = nav(13.35)
  block(k.stone, x, y, nav(6), deck, 1.95, 1.95, r, r, [1, 0], { top: open })
  if (open) {
    for (const u of [-1, 1]) for (const v of [-1, 1]) block(k.stone, x + u * (r - 0.29), y + v * (r - 0.29), deck, eaves - 1.05, 0.29, 0.29)
    block(k.stone, x, y, eaves - 1.05, eaves - 0.45, r, r, r, r, [1, 0], { bottom: true, top: false })
    // Low walls and sashes in the two sides beside the footway.
    for (const u of [-1, 1]) { slab(k.stone, x + u * (r - 0.29) - 0.2, x + u * (r - 0.29) + 0.2, y - r + 0.5, y + r - 0.5, deck, deck + 1.1); poly(k.window, [[x + u * (r - 0.1), y - r + 0.58, deck + 1.1], [x + u * (r - 0.1), y + r - 0.58, deck + 1.1], [x + u * (r - 0.1), y + r - 0.58, eaves - 1.05], [x + u * (r - 0.1), y - r + 0.58, eaves - 1.05]], [u, 0, 0]) }
  } else {
    block(k.stone, x, y, deck, eaves - 0.45, r, r, r, r, [1, 0], { top: false })
    panes(k.window, x, y, r, r, k.detail ? 0.55 : 0.75, deck + 1, eaves - 0.95, ['n', 'e', 'w'])
    if (k.detail) panes(k.second, x, y, r, r, 0.45, deck, deck + 2.1, ['s'])
  }
  block(k.stone, x, y, eaves - 0.45, eaves - 0.12, r + 0.05, r + 0.05, r + 0.25, r + 0.25, [1, 0], { top: false })
  if (k.detail) block(k.second, x, y, eaves - 0.12, eaves, r + 0.3, r + 0.3, r + 0.3, r + 0.3, [1, 0], { bottom: true, top: false })
  hip(k.lamp, x, y, eaves, nav(15.25), r + 0.36, r + 0.36)
  drum(k.second, 0.36, 0.22, nav(14.85), nav(15.35), k.detail ? 8 : 4, [false, true], x, y)
  if (k.detail) { drum(k.second, 0.36, 0.05, nav(15.35), nav(15.7), 8, [true, true], x, y); bead(k.second, [x, y, nav(15.78)], 0.1) }
  else hip(k.second, x, y, nav(15.35), nav(15.7), 0.3, 0.3)
}

// ---- Approaches ------------------------------------------------------------------------------------------------------

/** A fixed span: three deck trusses of crossed lattice under the slab. */
function fixed(k: Kit, y0: number, y1: number) {
  const ys = stations(y0, y1, k.detail ? 7.6 : 15.3), d = 3.35
  floor(k, way, ys, N + 0.5, S - 0.5)
  for (const x of k.detail ? [-7.3, 0, 7.3] : [-7.3, 7.3]) {
    const n = Math.round((y1 - y0) / (k.detail ? 3.05 : 5.1)), at = (t: number, z: number): V3 => { const y = y0 + (y1 - y0) * t; return [x, y, road(y) + z] }
    for (const z of [-1.05, -d]) beam(k.second, at(0, z), at(1, z), 0.4, 0.36, EAST)
    for (let i = 0; i < n; i++) for (const [a, b] of [[-1.05, -d], [-d, -1.05]]) member(k, k.second, at(i / n, a), at((i + 1) / n, b), 0.3, EAST, 0.2)
    for (let i = 0; i <= n; i += k.detail ? 2 : n) member(k, k.second, at(i / n, -1.05), at(i / n, -d), 0.36, EAST, 0.26)
  }
  // Cross-frames, and brackets carrying the edges.
  for (const y of stations(y0 + 0.2, y1 - 0.2, k.detail ? 6.1 : 30)) {
    for (const s of [-1, 1]) strip(k.shade, [-7.3 * s, y, road(y) - 1], [7.3 * s, y, road(y) - d], 0.26, NORTH)
    for (const [a, b] of [[7.4, S - 0.1], [-7.4, N + 0.1]]) poly(k.second, [way.q(y, a, -0.65), way.q(y, b, -0.65), way.q(y, b, -0.85), way.q(y, a, -1.9)], NORTH)
  }
}

/** A cast-iron waiting shelter over the footway: six slim columns on green pedestals, flat arches, a hipped roof. */
function shelter(k: Kit, y: number) {
  const z = road(y) - 0.13, eaves = z + 3.15, [x0, x1] = [8.02, 9.98], xm = (x0 + x1) / 2, half = 1.75
  for (const x of [x0, x1]) for (const v of k.detail ? [-1, 0, 1] : [-1, 1]) {
    const c = y + v * half
    if (!k.detail) { strip(k.steel, [x, c, z + 1.1], [x, c, eaves - 0.3], 0.26, EAST); strip(k.second, [x, c, z], [x, c, z + 1.1], 0.34, EAST); continue }
    block(k.second, x, c, z - 0.1, z + 1.15, 0.13, 0.13); beam(k.steel, [x, c, z + 1.15], [x, c, eaves - 0.3], 0.15, 0.15); block(k.steel, x, c, eaves - 0.5, eaves - 0.3, 0.13, 0.13)
  }
  // Arches: one over each end, two along each side.
  const arch = (a: V3, b: V3, n: V3, m: number) => { for (let i = 0; i < m; i++) { const q = (t: number): V3 => { const p = mix(a, b, t); return [p[0], p[1], p[2] - 0.8 * (1 - Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)))] }; strip(k.steel, q(i / m), q((i + 1) / m), 0.13, n) } }
  if (k.detail) {
    for (const v of [-1, 1]) arch([x0, y + v * half, eaves - 0.38], [x1, y + v * half, eaves - 0.38], NORTH, 10)
    for (const x of [x0, x1]) for (const v of [-1, 0]) arch([x, y + v * half, eaves - 0.38], [x, y + (v + 1) * half, eaves - 0.38], EAST, 8)
  }
  block(k.second, xm, y, eaves - 0.32, eaves - 0.12, 1.12, half + 0.14, 1.12, half + 0.14, [1, 0], { bottom: true, top: false })
  // The roof's ridge runs along the footway.
  const c = (u: number, v: number, h: number): V3 => [xm + u, y + v, h], [hx, hy, ap, r] = [1.42, 2.3, eaves + 0.62, 0.95]
  slab(k.second, xm - hx, xm + hx, y - hy, y + hy, eaves - 0.14, eaves + 0.03)
  for (const e of [-1, 1]) { poly(k.second, [c(e * hx, -hy, eaves), c(e * hx, hy, eaves), c(0, r, ap), c(0, -r, ap)], [e, 0, 1]); poly(k.second, [c(-hx, e * hy, eaves), c(hx, e * hy, eaves), c(0, e * r, ap)], [0, e, 1]) }
  if (k.detail) for (const v of [-r, r]) bead(k.second, c(0, v, ap + 0.1), 0.12)
}

function approaches(k: Kit) {
  fixed(k, REST + 0.8, EAST_END - 0.4); fixed(k, BENT, -REST - 0.8); fixed(k, ABUT, BENT)
  const s1 = k.detail ? 7.8 : 16
  for (const [y0, y1] of [[OUT, -REST - 1.9], [REST + 1.9, EAST_END], [-REST + 1.9, -END], [END, REST - 1.9]] as P2[]) if (y1 - y0 > 3) {
    const ys = stations(y0, y1, s1)
    footway(k, way, ys, WALK, S, -0.13, k.second, 0.62)
    rib(k.second, way, ys, [N, 0.25], [N, -0.75], [-1, 0]); rib(k.stone, way, ys, [N, 0.15], [N + 0.6, 0.15], [0, 1]); rib(k.stone, way, ys, [N + 0.6, 0.15], [N + 0.6, -0.5], [1, 0])
    railing(k, y0, y1, S - 0.08); railing(k, y0, y1, N + 0.08)
    // The steel barrier between road and footway.
    for (const e of [-1, 1]) rib(k.stone, way, ys, [7.7 + e * 0.12, 0.3], [7.7 + e * 0.12, 0.78], [e, 0])
    rib(k.stone, way, ys, [7.58, 0.78], [7.82, 0.78], [0, 1])
    for (const y of stations(y0, y1, k.detail ? 3 : 12)) strip(k.stone, way.q(y, 7.7, -0.3), way.q(y, 7.7, 0.4), 0.22, EAST)
  }
  // Decks over the rest piers, between the swing span and the fixed ones.
  for (const s of [-1, 1]) {
    const ys = [s * END, s * (REST + 1.9)]
    floor(k, way, ys, N + 0.4, 7.9); footway(k, way, ys, WALK, S, -0.13, k.second, 0.5)
  }
  // The bent between the two Manhattan spans: four steel columns under a cap.
  const zc = road(BENT) - 3.5
  slab(k.second, -8, 8, BENT - 0.4, BENT + 0.4, zc - 0.75, zc)
  for (const x of [-7.3, 7.3]) { block(k.second, x, BENT, bank(BENT) + 0.5, zc - 0.7, 0.36, 0.36); block(k.stone, x, BENT, bank(BENT) - 0.1, bank(BENT) + 0.7, 0.9, 0.9) }
  for (const s of [-1, 1]) member(k, k.second, [-7.3 * s, BENT, bank(BENT) + 0.8], [7.3 * s, BENT, zc - 0.7], 0.3, NORTH, 0.26)
  // Abutments, and the ramp's walls of granite.
  const face = (y: number, d: number) => poly(k.stone, [[N + 0.1, y, bank(y) - 0.4], [S - 0.1, y, bank(y) - 0.4], [S - 0.1, y, road(y) - 0.45], [N + 0.1, y, road(y) - 0.45]], [0, d, 0])
  face(ABUT, 1); slab(k.stone, N + 0.1, S - 0.1, EAST_END - 1.2, EAST_END, bank(EAST_END - 1.2) - 0.9, road(EAST_END) - 0.5)
  const ys = stations(OUT, ABUT, 4)
  for (const [x, e] of [[N + 0.1, -1], [S - 0.1, 1]]) for (let i = 0; i + 1 < ys.length; i++) { const [a, b] = [ys[i], ys[i + 1]]; poly(k.stone, [[x, a, bank(a)], [x, b, bank(b)], [x, b, road(b) - 0.3], [x, a, road(a) - 0.3]], [e, 0, 0]) }
  rib(k.stone, way, stations(-140, ABUT, 8), [N + 0.1, -0.5], [S - 0.1, -0.5], [0, 1])

  for (const y of [-65.75, -53.6, 51.6, 63.9]) shelter(k, y)
  // The platforms the traffic gates stand on, outside the railings, and the gates' tall raised arms.
  for (const [x0, x1, y0, y1, g, h] of [[-11.4, N, -51.3, -47, -49.4, 17.4], [-11.4, N, -61.2, -56.5, -58.6, 16], [-11.4, N, 44.8, 48.8, 46.3, 19.2], [-11.4, N, 53.5, 57.8, 55.4, 16], [S, 12.5, -51, -46.6, -49.2, 18.5], [S, 12.5, -60.8, -56.6, -58.2, 17], [S, 12.5, 44.4, 48.6, 46.5, 21.5], [S, 12.5, 53.4, 57.8, 55.7, 18]]) {
    const z = road(y0) - 0.15, e = Math.sign(x0 + x1), x = e < 0 ? x0 + 1.4 : x1 - 1.3
    slab(k.second, x0, x1, y0, y1, z - 0.4, z)
    for (const y of [y0 + 0.4, y1 - 0.4]) member(k, k.second, [e < 0 ? x0 + 0.2 : x1 - 0.2, y, z - 0.4], [e * 7.6, y, z - 2.7], 0.24, NORTH, 0.2)
    slab(k.second, x - 0.4, x + 0.4, g - 0.4, g + 0.4, z, z + 1.8)
    beam(k.steel, [x, g, z + 1.5], [x, g, nav(h)], 0.2, 0.16)
    if (!k.detail) continue
    const X1 = e < 0 ? x0 + 0.05 : x1 - 0.05, inner = e < 0 ? x1 : x0
    for (const d of [0.55, 1.05]) { strip(k.second, [X1, y0, z + d], [X1, y1, z + d], 0.11, EAST); for (const y of [y0 + 0.05, y1 - 0.05]) strip(k.second, [inner, y, z + d], [X1, y, z + d], 0.11, NORTH) }
    for (const y of [y0 + 0.05, g, y1 - 0.05]) strip(k.second, [X1, y, z], [X1, y, z + 1.1], 0.14, EAST)
  }
}

function make(kit: Kit) {
  // The undersides are the same dark green as the railings, so they share its material.
  const k: Kit = { ...kit, shade: kit.second }
  span(k)
  piers(k)
  approaches(k)
}

if (import.meta.main) await save('nyc-university-heights-bridge', 'University Heights Bridge',
  { steel: finish('university-heights-mint', 0xc3d8c7), second: finish('railing-green', 0x5b8272), shade: finish('unused', 0x5b8272), stone: finish('pier-granite', 0xb9b0a1), lamp: finish('red-tile', 0xc4694f) }, make, {
    frame: 'Y up, -Z north, +X east, metres; origin over the pivot pier, on the water', bearing: 119.2, elevation: 0, datum: `z = NAVD88 + ${NAV}`, roadMidspan: road(0),
  })
