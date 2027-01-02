/**
 * 145th Street Bridge (1905, Alfred P. Boller; swing span renewed 2007) -
 * procedural, CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-145th-street-bridge.ts
 *
 * The whole of its OSM outline as one placement: the swing span, its pivot pier and
 * fender, the two rest piers with their four stone houses, and both approaches: east
 * over the Oak Point Link on two concrete piers to a walled ramp, west over a yard and
 * a short walled block and then over the Harlem River Drive to its far kerb, where the
 * outline ends. The drive's carriageways run clear underneath. Closed to the river.
 *
 * Which bridge this is: Alfred P. Boller's bridge opened in 1905. Its swing span was
 * replaced whole in 2006-07 (barged down in November 2006, in place in February 2007,
 * https://en.wikipedia.org/wiki/145th_Street_Bridge). Every photo used shows the new
 * span, dated 2008 to 2025, and the plaque on its portal says 2007; the lidar is of
 * 2014. The granite towers and piers are the old ones.
 *
 * What makes it itself, beside its two neighbours: two trusses with a top chord that
 * climbs in a straight line to a flat middle, never sagging; broad gusset plates; plain
 * level portals with a dark plaque; a stair tower on the south side that climbs to the
 * operator's deck and goes on down to the pier; the zigzag of brackets under the
 * footways; four alike granite houses with sheet-metal pyramids; blue-grey paint.
 *
 * Frame: x across (+x south), y along it towards the Bronx, z up, metres; origin over
 * the pivot, on the water. Bearing 87.89, the line of both top chords in the lidar, in
 * the map's own mercator frame (src/roadways.ts, planFrame). The approaches curve, so
 * they are drawn along OSM's line of the road (`LINE`).
 *
 * Heights: z = NAVD88 + 1.55 (`nav`), the river as the map lays it. The map owns the
 * road, the model the footways' surfaces. Roadway built to (NAVD88, lidar): `LINE`,
 * 10.68 at midspan, 10.61 at the rest piers, 9.0 at the outline's Bronx end, 9.35 at
 * its Manhattan end. Feet on land run down to the map's terrain (`ground`).
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014): the top chord at
 * every panel point; the trusses at 8.6 m either side; sway struts, 17; the cabin, its
 * deck, 17.5, and the stair's landings, 14.25 and 6.6; deck edges; the houses' plans,
 * eaves and tips; the fender's height; the ground and the walls beside the approaches.
 * From the aerial (USGS NAIP): the fender's plan. Published (same article): main span
 * 300 ft. Scaled from photos: members, brackets, girders' depths, the drum, the
 * houses' stages, the two east piers' places (60.8 and 68.6, by the projective scale
 * of the span in the 2017 photo). Two lamp posts are measured at 88, one either side
 * at -89 and one at 117; the rest of them are placed to match.
 *
 * OSM: outline way/395349673; piers way/1016648983 to 1016648991.
 *
 * Night: no open photo shows it lit. Its lamps are lit; nothing is floodlit.
 *
 * Left out: lettering of the plaque, signs, the chain-link itself (its posts and rails
 * are drawn). Doubts: no photo shows the west approach's flank, so its single span to
 * the walled block, the block's faces and the span over the drive (drawn without a pier
 * in the drive's median) rest on lidar, OSM's outline and the aerial. OSM draws the south
 * footway 0.2 m from the south truss, so the path there runs along the truss's posts.
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence, seen from the title's own page:
 * - "145th Street Bridge NY1.jpg", Acroterion, CC BY-SA 4.0: the south flank;
 * - "145 Street Bridge 20090525-jag9889.jpg", Jag9889, CC BY-SA 4.0: from the south-
 *   west: the stair, the drum;
 * - "NYC 145th Street Bridge.jpg", Arnoldius, CC BY-SA 3.0: from the north;
 * - "145th Bridge 2025.jpg", Sashimi-b, CC BY 4.0: from the Bronx bank;
 * - "145 Bridge below jeh.jpg", Jim.henderson, CC0: a house and the east piers;
 * - "145th Street Bridge View from West.jpg", Ronavni, CC BY-SA 4.0: the portal from the
 *   road;
 * - "Crossing 145 St Bridge jeh.JPG", Jim.henderson, CC BY 3.0: the trusses from the
 *   footway;
 * - "145th St Bridge Harlem west rain jeh.jpg", Jim.henderson, CC0: the west approach's
 *   road.
 * No look-only source was used.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { beam } from './nyc-manhattan-bridge'
import { bead, piecewise, stations, strip } from './bridge-kit'
import { block, poly, solid } from './nyc-triborough-bridge'
import { member, save, type Kit } from './nyc-roosevelt-island-bridge'
import { crossBeams, dolphin, drum, fender, floor, footway, hip, LANTERN, lattice, panes, rail, rib, straightWay, swingTruss, UP, type P2, type Swing, type Way } from './nyc-madison-avenue-bridge'

// ---- Measured ---------------------------------------------------------------------------------------------

const NAV = 1.55, nav = (h: number) => h + NAV
/** The roadway's middle as OSM draws it and its crown as surveyed: x, y, NAVD88. */
const LINE: V3[] = [[-39.6, -135, 8.75], [-30.8, -120.4, 9.35], [-26, -112.5, 9.6], [-16.3, -96.6, 10.07], [-13.4, -91.7, 10.17], [-11, -87.2, 10.25], [-8.6, -82.2, 10.31], [-6.6, -77.3, 10.36], [-4.9, -72, 10.42],
  [-3.5, -66.7, 10.47], [-2.4, -61.5, 10.52], [-1.7, -56.8, 10.55], [-1.3, -52, 10.59], [-1.1, -47.5, 10.61], [-1, -28.6, 10.66], [-0.9, -9.6, 10.68], [-0.9, 9.3, 10.67], [-0.8, 28.3, 10.65], [-0.7, 47.3, 10.61],
  [-0.4, 51.7, 10.59], [0.1, 56.2, 10.57], [0.9, 61.3, 10.53], [4, 81, 10.25], [7.2, 100.7, 9.66], [10.3, 120.4, 9]]
/** The road beyond the swing span, by its length from the middle: s = y on the span. */
const S: number[] = LINE.map(() => 0)
const HOME = LINE.findIndex(([, y]) => y > -47.6)
S[HOME] = -47.5
for (let i = HOME + 1; i < LINE.length; i++) S[i] = S[i - 1] + Math.hypot(LINE[i][0] - LINE[i - 1][0], LINE[i][1] - LINE[i - 1][1])
for (let i = HOME - 1; i >= 0; i--) S[i] = S[i + 1] - Math.hypot(LINE[i][0] - LINE[i + 1][0], LINE[i][1] - LINE[i + 1][1])
const X = piecewise(LINE.map(([x], i) => [S[i], x])), Y = piecewise(LINE.map(([, y], i) => [S[i], y]))
const road = piecewise(LINE.map(([, , z], i) => [S[i], nav(z)]))
const heading = (s: number): V3 => { const a = Math.max(S[0], s - 5), b = Math.min(S[S.length - 1], s + 5), [dx, dy] = [X(b) - X(a), Y(b) - Y(a)], l = Math.hypot(dx, dy); return [dy / l, -dx / l, 0] }
const curve: Way = { q: (s, o, dz) => { const n = heading(s); return [X(s) + n[0] * o, Y(s) + n[1] * o, road(s) + dz] }, n: heading, road }
const way = straightWay(road)

const SPAN: Swing = {
  xs: [-8.6, 8.6], nodes: ([[3.7, 25.1], [10.6, 23.9], [17.6, 22.72], [24.6, 21.55], [31.6, 20.36], [38.8, 19.15]] as P2[]).map(([y, z]) => [y, nav(z)]),
  foot: 43.1, low: nav(10.2), web: 0.46, chord: 0.66, end: 0.72,
}
const END = 44.6, WIDE = 12.2
/** The map's ground at both landings, NAVD88, over the length of the road. */
const ground = (s: number) => Math.max(0, nav(piecewise(s < 0 ? [[-135, 2.6], [-112, 2.2], [-96, 2.2], [-90, 2.5], [-80, 2.3], [-70, 1.9], [-64, 0], [-61, -1.55]] : [[60, -1.55], [66, -0.7], [71, 1.5], [78, 2], [92, 2.1], [106, 2.3], [125, 2.7]])(s)))

// ---- The swing span -----------------------------------------------------------------------------------------

function span(k: Kit) {
  const { xs: [A, B], nodes } = SPAN, up = k.detail ? UP : ([0, 1, 0] as V3)
  for (const x of [A, B]) {
    swingTruss(k, SPAN, x)
    // A crossed panel over the pivot, a post in its middle.
    for (const s of [-1, 1]) member(k, k.steel, [x, s * 3.7, nodes[0][1] - 0.5], [x, -s * 3.7, nav(10.6)], 0.42, [1, 0, 0], 0.36)
    if (k.detail) for (const s of [-1, 1]) for (const [Y, z] of nodes) {
      // The broad gusset plates at the panel points.
      const g = (dy: number, dz: number): V3 => [x + Math.sign(x) * 0.36, s * Y + dy, z + dz]
      poly(k.steel, [g(-0.85, -0.05), g(0.85, -0.05), g(0.55, -1.15), g(-0.55, -1.15)], [x, 0, 0])
    }
  }
  const low = nav(17.05)
  for (const s of [-1, 1]) nodes.forEach(([Y, z], i) => {
    const y = s * Y, t = z - 0.33, last = i === nodes.length - 1
    member(k, k.steel, [A, y, t], [B, y, t], 0.46, UP, 0.46)
    if (!last) member(k, k.steel, [A, y, low], [B, y, low], 0.4, up, 0.36)
    if (last) return
    if (k.detail) lattice(k.steel, [A, y, t - 0.2], [B, y, t - 0.2], [A, y, low + 0.15], [B, y, low + 0.15], [4, 4, 5, 6, 8][i], 0.2, [0, 1, 0])
    else if (i % 2 === 0) for (const e of [-1, 1]) { strip(k.steel, [e * B, y, low], [e * 4.3, y, t], 0.3, [0, 1, 0]); strip(k.steel, [0, y, low], [e * 4.3, y, t], 0.3, [0, 1, 0]) }
    const [Y2, z2] = nodes[i + 1], m: V3 = [0, s * Y2, z2 - 0.33]
    // Top laterals: from each corner of a panel to the middle of the next strut, and back.
    for (const e of [-1, 1]) { member(k, k.steel, [e * B, y, t], m, 0.3, UP, 0.26); if (k.detail) member(k, k.steel, [e * B, s * Y2, z2 - 0.33], [0, y, t], 0.3, UP, 0.26) }
  })
  for (const e of [-1, 1]) member(k, k.steel, [e * A, -3.7, nodes[0][1] - 0.33], [e * B, 3.7, nodes[0][1] - 0.33], 0.3, UP, 0.26)
  for (const s of [-1, 1]) {
    // The portal in the plane of the end posts: two level struts, crossed between, and the bronze plaque.
    const zt = nodes[5][1] - 0.35, at = (t: number): [number, number] => [s * (38.8 + (43.1 - 38.8) * t), zt + (SPAN.low - zt) * t], [y1, z1] = at(0.24)
    member(k, k.steel, [A, y1, z1], [B, y1, z1], 0.62, up, 0.42)
    lattice(k.steel, [A, s * 38.8, zt], [B, s * 38.8, zt], [A, y1, z1], [B, y1, z1], k.detail ? 4 : 2, k.detail ? 0.24 : 0.32, [0, s, 0])
    const y = s * 39.25, plate = (d: number, g: number): V3[] => [[-1.35 - g, 18.75], [-0.9 - g, 18.35 - g], [0.9 + g, 18.35 - g], [1.35 + g, 18.75], [1.35 + g, 19.65], [0.9 + g, 19.95 + g], [-0.9 - g, 19.95 + g], [-1.35 - g, 19.65]].map(([x, z]) => [x, y + s * d, nav(z)] as V3)
    solid(k.shade, plate(-0.1, 0), plate(0.1, 0))
    if (k.detail) bead(k.lamp, [0, s * 38.9, nav(20.3)], 0.22)
  }
  const ys = stations(-END, END, k.detail ? 7.4 : 15)
  floor(k, way, ys, A, B, k.detail ? [-5.8, -2.9, 0, 2.9, 5.8] : [], 1.7)
  for (const x of [A, B]) {
    const e = Math.sign(x)
    for (const f of k.detail ? [-1, 1] : [e]) rib(k.shade, way, ys, [x + f * 0.32, 0.1], [x + f * 0.32, -2.3], [f, 0])
    rib(k.shade, way, ys, [x - 0.32, -2.3], [x + 0.32, -2.3], [0, -1])
    // Low steel barriers inside the trusses.
    rib(k.steel, way, ys, [x - e * 0.85, -0.1], [x - e * 0.55, 0.85], [-e, 0]); rib(k.steel, way, ys, [x - e * 0.55, 0.85], [x - e * 0.2, 0.85], [0, 1]); rib(k.steel, way, ys, [x - e * 0.2, 0.85], [x - e * 0.2, 0.1], [e, 0])
    footway(k, way, ys, e * 8.95, e * WIDE, 0.14, k.steel, 0.4)
    rail(k, k.steel, way, -END, END, e * (WIDE - 0.06), { base: 0.14, screen: 2.5 })
    if (k.detail) rail(k, k.steel, way, -END, END, e * 9.05, { base: 0.14, h: 0.95, post: 3.5 })
    // The brackets under the footway: a sloping strut, and stays to the next ones, which draw the zigzag along the deck.
    const step = k.detail ? 6.97 : 13.94
    for (const s of stations(-41.8, 41.8, step)) {
      const tip = way.q(s, e * (WIDE - 0.3), -0.35), root = way.q(s, e * 8.95, -2)
      member(k, k.steel, root, tip, 0.34, [0, 1, 0], 0.3)
      if (k.detail) { beam(k.steel, way.q(s, e * 8.9, -0.4), tip, 0.26, 0.26); for (const d of [-1, 1]) if (Math.abs(s + d * 3.5) < 44) beam(k.steel, tip, way.q(s + d * 3.48, e * 9, -2), 0.16, 0.16) }
      else for (const d of [-1, 1]) if (Math.abs(s + d * 6.9) < 44) strip(k.steel, tip, way.q(s + d * 6.97, e * 9, -2), 0.3, [e, 0, 0])
    }
  }
  if (k.detail) {
    crossBeams(k.shade, way, stations(-41.8, 41.8, 6.97), A, B, -0.85, -1.9)
    // The lamps that hang inside the trusses.
    for (const [x, y] of [[A, -34], [B, -34], [A, -20], [B, -20], [A, 20], [B, 20], [A, 34], [B, 34]]) { const e = Math.sign(x); beam(k.steel, [x, y, nav(16.6)], [x - e * 1.1, y, nav(16.7)], 0.12, 0.12); bead(k.lamp, [x - e * 1.1, y, nav(16.35)], 0.28) }
  }
  house(k)
}

/** The operator's cabin on its deck over the pivot, and the stair tower that climbs to it from the south footway and goes on down to the pier. */
function house(k: Kit) {
  const z = nav(17.5), box = (x0: number, x1: number, y0: number, y1: number, h: number): V3[] => [[x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]]
  solid(k.steel, box(-4.4, 12.5, -3.7, 3.7, z - 0.35), box(-4.4, 12.5, -3.7, 3.7, z))
  for (const s of [-1, 1]) member(k, k.steel, [-8.6, s * 3.7, z - 0.25], [-4.4, s * 3.7, z - 0.25], 0.4, k.detail ? UP : [0, 1, 0], 0.4)
  solid(k.second, box(-3.2, 3.3, -2.1, 2.1, z), box(-3.2, 3.3, -2.1, 2.1, nav(20.5)), [false, false])
  hip(k.second, 0.05, 0, nav(20.45), nav(21.25), 3.6, 2.5, 2)
  for (const d of [-1, 1]) for (const [a, b] of k.detail ? [[-2.8, -1.2], [-0.8, 0.9], [1.3, 2.9]] : [[-2.8, 2.9]]) poly(k.window, [[a, d * 2.14, nav(18.7)], [b, d * 2.14, nav(18.7)], [b, d * 2.14, nav(20)], [a, d * 2.14, nav(20)]], [0, d, 0])
  for (const [x, d] of [[-3.24, -1], [3.34, 1]]) poly(k.window, [[x, -1.5, nav(18.7)], [x, 1.5, nav(18.7)], [x, 1.5, nav(20)], [x, -1.5, nav(20)]], [d, 0, 0])
  // Four posts from the deck's edge to the platform.
  for (const y of [-3.7, 3.7]) { beam(k.steel, [12.5, y, road(0) - 0.4], [12.5, y, z], 0.34, 0.34); beam(k.steel, [9.9, y, road(0) - 0.4], [9.9, y, z], 0.28, 0.28) }
  const flight = (x: number, ya: number, za: number, yb: number, zb: number) => {
    const w = 0.55, q = (dx: number, dz: number): V3[] => [[x + dx, ya, za + dz], [x + dx, yb, zb + dz]]
    poly(k.steel, [...q(-w, 0), ...q(w, 0).reverse()], UP)
    for (const e of [-1, 1]) { const [a, b] = q(e * w, -0.12); strip(k.steel, a, b, 0.4, [1, 0, 0]); if (k.detail) for (const h of [0.5, 1]) { const [c, d] = q(e * w, h); strip(k.steel, c, d, 0.1, [1, 0, 0]) } }
    if (k.detail) for (let i = 0; i <= 4; i++) for (const e of [-1, 1]) { const t = i / 4; strip(k.steel, [x + e * w, ya + (yb - ya) * t, za + (zb - za) * t], [x + e * w, ya + (yb - ya) * t, za + (zb - za) * t + 1], 0.1, [1, 0, 0]) }
  }
  const mid = nav(14.25)
  solid(k.steel, box(9.8, 12.6, -3.9, -2.6, mid - 0.2), box(9.8, 12.6, -3.9, -2.6, mid))
  flight(10.6, 3.2, z, -2.6, mid); flight(11.8, -2.6, mid, 3.2, nav(10.85))
  // Below the deck: out past the footway's edge, down to a landing, then away from the bridge onto the pier.
  solid(k.steel, box(12.2, 13.9, -4.4, -3.1, nav(10.65)), box(12.2, 13.9, -4.4, -3.1, nav(10.85)))
  flight(13.2, -3.1, nav(10.85), 2.6, nav(6.6))
  solid(k.steel, box(12.5, 14.1, 2.6, 4.1, nav(6.4)), box(12.5, 14.1, 2.6, 4.1, nav(6.6)))
  poly(k.steel, [[14.1, 2.8, nav(6.6)], [14.1, 3.9, nav(6.6)], [18, 3.9, nav(3)], [18, 2.8, nav(3)]], UP)
  for (const y of [2.8, 3.9]) for (const h of k.detail ? [-0.1, 0.5, 1] : [-0.1]) strip(k.steel, [14.1, y, nav(6.6) + h], [18, y, nav(3) + h], h < 0 ? 0.4 : 0.1, [0, 1, 0])
  if (!k.detail) return
  for (const h of [0.55, 1.1]) { for (const y of [-3.65, 3.65]) strip(k.steel, [-4.4, y, z + h], [12.5, y, z + h], 0.12, [0, 1, 0]); for (const x of [-4.35, 12.45]) strip(k.steel, [x, -3.65, z + h], [x, 3.65, z + h], 0.12, [1, 0, 0]) }
  for (const y of [-3.65, 3.65]) for (const x of stations(-4.4, 12.5, 1.9)) strip(k.steel, [x, y, z], [x, y, z + 1.1], 0.12, [0, 1, 0])
  for (const y of [-3.7, 3.7]) beam(k.steel, [12.5, -y, nav(14.2)], [12.5, y, z - 0.3], 0.16, 0.16, [1, 0, 0])
}

// ---- Piers ------------------------------------------------------------------------------------------------------

function pivot(k: Kit) {
  const n = k.detail ? 32 : 16
  drum(k.stone, 9.9, 9.7, 0, nav(3.9), n, [false, true])
  drum(k.shade, 8.4, 8.4, nav(3.9), nav(6.2), n, [false, false])
  // The square gallery round the drum's head and the plated machinery room over it.
  block(k.shade, 0, 0, nav(6.2), nav(6.5), 10.6, 10.6, 10.6, 10.6, [1, 0], { bottom: true })
  block(k.shade, 0, 0, nav(6.5), nav(8.5), 8.2, 8.9, 8.2, 8.9, [1, 0], { top: false })
  for (const [x, y, n0] of [[10.55, 0, [1, 0, 0]], [-10.55, 0, [1, 0, 0]], [0, 10.55, [0, 1, 0]], [0, -10.55, [0, 1, 0]]] as [number, number, V3][]) {
    const u: P2 = x ? [0, 10.55] : [10.55, 0]
    for (const z of k.detail ? [6.95, 7.55] : [7.45]) strip(k.steel, [x - u[0], y - u[1], nav(z)], [x + u[0], y + u[1], nav(z)], k.detail ? 0.16 : 0.32, n0)
    if (k.detail) for (const t of stations(-1, 1, 0.2)) strip(k.steel, [x + u[0] * t, y + u[1] * t, nav(6.5)], [x + u[0] * t, y + u[1] * t, nav(7.55)], 0.14, n0)
  }
  // Pale panels on the machinery room, facing the river either way.
  for (const e of [-1, 1]) poly(k.second, [[e * 8.25, -4.6, nav(6.7)], [e * 8.25, 3.6, nav(6.7)], [e * 8.25, 3.6, nav(8.3)], [e * 8.25, -4.6, nav(8.3)]], [e, 0, 0])
  if (k.detail) for (let i = 0; i < 32; i++) { const a = (i * Math.PI) / 16, c = Math.cos(a), s = Math.sin(a); strip(k.steel, [8.46 * c, 8.46 * s, nav(4)], [8.46 * c, 8.46 * s, nav(6.1)], 0.2, [c, s, 0]) }
}

/** One rest pier: a wall of concrete between two rock-faced granite towers, each with a dressed house on top. */
function rest(k: Kit, s: number) {
  const y = s * 47.2
  block(k.stone, 0, y, 0, road(y) - 2.7, 12.6, 2, 12.4, 1.8)
  block(k.stone, 0, y + s * 0.6, road(y) - 2.7, road(y) - 0.5, 12.2, 0.9)
  for (const e of [-1, 1]) {
    const x = e * 13.9, z = nav(10.45)
    block(k.stone, x, y, 0, z - 0.5, 2.1, 2.3, 1.72, 1.9, [1, 0], { top: false })
    block(k.stone, x, y, z - 0.5, z - 0.1, 1.72, 1.9, 2.02, 2.2, [1, 0], { top: false }); block(k.stone, x, y, z - 0.1, z + 0.15, 2.02, 2.2)
    // The sloping skirt that carries the house.
    block(k.stone, x, y, z + 0.15, z + 0.75, 1.8, 1.95, 1.4, 1.4, [1, 0], { top: false })
    block(k.stone, x, y, z + 0.75, nav(14.15), 1.4, 1.4, 1.36, 1.36, [1, 0], { top: false })
    block(k.stone, x, y, nav(14.05), nav(14.35), 1.52, 1.52, 1.52, 1.52, [1, 0], { bottom: true })
    hip(k.second, x, y, nav(14.35), nav(16.55), 1.66, 1.66)
    panes(k.window, x, y, 1.38, 1.38, 0.4, nav(12.25), nav(13.6), e > 0 ? ['s', 'e', 'w'] : ['n', 'e', 'w'])
    if (k.detail) { panes(k.shade, x, y, 1.39, 1.39, 0.42, road(y) + 0.3, nav(13), [e > 0 ? 'n' : 's']); beam(k.steel, [x, y, nav(16.5)], [x, y, nav(17.3)], 0.1, 0.1); bead(k.steel, [x, y, nav(16.85)], 0.17) }
    dolphin(k, e * 20.3, y, 1.4, nav(3.9))
  }
}

// ---- Approaches ------------------------------------------------------------------------------------------------

const EAST = [60.8, 68.6], ABUT_E = 84.5, OUT_E = S[S.length - 1], ABUT_W = -81.5, OUT_W = -120.2, DRIVE = -95.6
const L = -12.35, R = 11.45, LW = -12.2, RW = 11.15

/** Where the line `o` beside the road crosses y in plan: the west approach meets the Harlem River Drive on the skew. */
function skew(o: number, y: number) {
  let [a, b] = [S[0], 0]
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (curve.q(m, o, 0)[1] < y) a = m; else b = m }
  return (a + b) / 2
}

/** A concrete pier across the way: a hammerhead on two broad columns. */
function hammer(k: Kit, s: number, l: number, r: number, depth: number) {
  const top = -depth, foot = Math.min(ground(s - 1), ground(s + 1)), n = curve.n(s), t: P2 = [-n[1], n[0]]
  const at = (o: number, d: number, z: number): V3 => { const q = curve.q(s, o, 0); return [q[0] + t[0] * d, q[1] + t[1] * d, z] }
  const zc = road(s) + top, mid = (l + r) / 2, half = (r - l) / 2 - 0.3
  const face = (d: number): V3[] => ([[-half, 0], [half, 0], [half, -0.95], [half * 0.72, -2.1], [-half * 0.72, -2.1], [-half, -0.95]] as P2[]).map(([o, z]) => at(mid + o, d, zc + z))
  solid(k.stone, face(-0.75), face(0.75))
  for (const e of [-1, 1]) {
    const o = mid + e * half * 0.52, ring = (z: number): V3[] => [at(o - half * 0.2, -0.7, z), at(o + half * 0.2, -0.7, z), at(o + half * 0.2, 0.7, z), at(o - half * 0.2, 0.7, z)]
    solid(k.stone, ring(foot), ring(zc - 2.05), [false, false])
  }
}

function approach(k: Kit) {
  const step = k.detail ? 5 : 10
  // The stretches of girder: where a line `o` starts and ends, the edges, the girders' depth, and whether it rests on a swing pier.
  type Run = [(o: number) => number, (o: number) => number, number, number, number]
  const runs: Run[] = [[() => END + 0.2, () => ABUT_E, L, R, 1.55], [() => ABUT_W, () => -END - 0.2, LW, RW, 2.1], [(o) => skew(o, OUT_W), (o) => skew(o, DRIVE), LW, RW, 1.7]]
  for (const [a, b, l, r, d] of runs) {
    const [i0, i1] = [l + 1, r - 1], [s0, s1] = [Math.max(a(i0), a(i1)), Math.min(b(i0), b(i1))]
    floor(k, curve, stations(s0, s1, step), i0, i1)
    // The three-cornered ends where it is cut on the skew.
    for (const [e, s] of [[a, s0], [b, s1]] as const) for (const [z, u] of [[-0.45, 1], [-0.85, -1]]) poly(k.shade, [curve.q(s, i0, z), curve.q(s, i1, z), curve.q(e(e(i0) === s ? i1 : i0), e(i0) === s ? i1 : i0, z)], [0, 0, u])
    const hang = (o: number) => stations(Math.max(a(o), a(o) > 0 ? 48.9 : -1e3), Math.min(b(o), b(o) > -50 && b(o) < 0 ? -48.9 : 1e3), step)
    for (const o of k.detail ? [-7.5, -3.8, 0, 3.8, 7.5] : [-5, 0, 5]) rib(k.shade, curve, hang(o), [o, -0.85], [o, -d], [1, 0])
    for (const [o, e] of [[l + 0.75, -1], [r - 0.75, 1]]) { rib(k.steel, curve, hang(o), [o, -0.3], [o, -d], [e, 0]); rib(k.shade, curve, hang(o), [o, -d], [o - e * 0.5, -d], [0, -1]) }
  }
  // Footways, kerbs and railings over the whole of both approaches.
  for (const [east, l, r] of [[true, L, R], [false, LW, RW]] as [boolean, number, number][]) for (const [o, e] of [[l, -1], [r, 1]]) {
    const inner = e < 0 ? -8.6 : 7.7, [a, b] = east ? [END + 0.2, OUT_E] : [skew((o + inner) / 2, OUT_W), -END - 0.2], ss = stations(a, b, step)
    footway(k, curve, ss, inner + e * 0.25, o, 0.12, k.stone, 0.42)
    rib(k.stone, curve, ss, [inner - e * 0.2, -0.1], [inner, 0.75], [-e, 0]); rib(k.stone, curve, ss, [inner, 0.75], [inner + e * 0.25, 0.75], [0, 1]); rib(k.stone, curve, ss, [inner + e * 0.25, 0.75], [inner + e * 0.25, 0.1], [e, 0])
    rail(k, k.steel, curve, east ? 49.8 : a, east ? b : -49.8, o - e * 0.1, { base: 0.12, screen: 2.5, step })
  }
  for (const s of EAST) hammer(k, s, L, R, 1.55)
  // The abutments and the walled ramps: solid from their faces on. The one in the west ends along the drive.
  for (const [a, b, l, r] of [[() => ABUT_E, () => OUT_E, L, R], [(o) => skew(o, DRIVE), () => ABUT_W, LW, RW]] as [Run[0], Run[1], number, number][]) {
    const [i0, i1] = [l + 0.15, r - 0.15]
    for (const [o, e] of [[i0, -1], [i1, 1]]) {
      const ss = stations(a(o), b(o), 5)
      for (let i = 0; i + 1 < ss.length; i++) {
        const [s, t] = [ss[i], ss[i + 1]], q = (u: number, z: number): V3 => { const p = curve.q(u, o, 0); return [p[0], p[1], z] }, n = curve.n(s)
        poly(k.stone, [q(s, ground(s)), q(t, ground(t)), q(t, road(t) - 0.25), q(s, road(s) - 0.25)], [n[0] * e, n[1] * e, 0])
      }
    }
    const s0 = Math.max(a(i0), a(i1)), low = a(i0) < a(i1) ? i0 : i1
    rib(k.stone, curve, stations(s0, b(0), 5), [i0, -0.5], [i1, -0.5], [0, 1])
    poly(k.stone, [curve.q(s0, i0, -0.5), curve.q(s0, i1, -0.5), curve.q(a(low), low, -0.5)], UP)
    end(k, a, -1, i0, i1); end(k, b, 1, i0, i1)
  }
  // The far side of the Harlem River Drive, where the outline ends.
  for (const d of [-1, 1]) end(k, (o) => skew(o, OUT_W + 0.4 + d * 0.2), d, LW + 0.15, RW - 0.15)
  if (!k.detail) return
  crossBeams(k.shade, curve, [...stations(50.5, 83, 5.4), ...stations(-80, -50.5, 5.4), ...stations(-119, -108, 5.4)], -10.5, 9.8, -0.85, -1.4, 0.3)
  // The tall lamp posts, on brackets off the deck's edge.
  for (const [s, o] of LAMPS) {
    const e = Math.sign(o), b = curve.q(s, o, 0.1), n = curve.n(s), at = (d: number, z: number): V3 => [b[0] - n[0] * e * d, b[1] - n[1] * e * d, b[2] + z]
    beam(k.shade, at(0, -0.8), at(0, 9.2), 0.2, 0.2); drum(k.shade, 0.32, 0.16, b[2] - 0.1, b[2] + 1.3, 6, [true, false], b[0], b[1])
    beam(k.shade, at(-0.2, 9.1), at(2.6, 9.1), 0.13, 0.13); strip(k.shade, at(0.1, 7.7), at(1.2, 9), 0.1, [n[1], -n[0], 0])
    beam(k.shade, at(2.5, 9.05), at(2.5, 8.6), 0.3, 0.3); bead(k.lamp, at(2.5, 8.4), 0.3)
  }
}
const LAMPS: P2[] = [[53.5, 11.9], [53.5, -12.8], [87.8, 11.8], [87.8, -12.7], [117, 11.8], [117, -12.7], [-53.5, 11.6], [-53.5, -12.6], [-93, 11], [-88, -12.1]]

/** A wall across the way, where each line beside the road reaches `at`, facing along it by `d`. */
function end(k: Kit, at: (o: number) => number, d: number, l: number, r: number) {
  const q = (o: number, top: boolean): V3 => { const s = at(o), p = curve.q(s, o, -0.5); return top ? p : [p[0], p[1], ground(s)] }, n = curve.n(at(0))
  poly(k.stone, [q(l, false), q(r, false), q(r, true), q(l, true)], [-n[1] * d, n[0] * d, 0])
}

function make(k: Kit) {
  span(k)
  pivot(k)
  for (const s of [-1, 1]) rest(k, s)
  approach(k)
  // The concrete fender, pointed at both ends, and the crib of beams inside it.
  fender(k, [[-63.3, 0], [-48.7, -12.9], [46.4, -13.2], [61.7, 0], [46.4, 12.9], [-48.7, 13.4]], 1.4, nav(3))
  poly(k.stone, [[-13, -11.9, nav(2.95)], [13, -11.9, nav(2.95)], [13, 11.9, nav(2.95)], [-13, 11.9, nav(2.95)]], UP)
  for (const x of [-13, 13]) poly(k.stone, [[x, -11.9, 0], [x, 11.9, 0], [x, 11.9, nav(2.95)], [x, -11.9, nav(2.95)]], [x, 0, 0])
  for (const [a, b] of [[-60, -13], [13, 58]]) {
    block(k.stone, (a + b) / 2, 0, nav(2.5), nav(3), (b - a) / 2, 0.6, (b - a) / 2, 0.6, [1, 0], { bottom: true })
    if (k.detail) for (const x of stations(a < 0 ? -47 : 18, a < 0 ? -18 : 45, 4.8)) beam(k.stone, [x, -12, nav(2.4)], [x, 12, nav(2.4)], 0.4, 0.4)
  }
}

if (import.meta.main) await save('nyc-145th-street-bridge', '145th Street Bridge',
  { steel: finish('lenox-steel', 0x99a5b1), second: finish('sheet-metal', 0xb4bcc2), shade: finish('steel-shade', 0x596370), stone: finish('pier-granite', 0xc0bdb6), lamp: LANTERN }, make, {
    frame: 'Y up, -Z north, +X east, metres; origin over the pivot pier, on the water', bearing: 87.89, elevation: 0, datum: `z = NAVD88 + ${NAV}`, roadMidspan: road(0),
  })
